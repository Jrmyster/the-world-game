import { useEffect, useRef, useState, useCallback } from "react";
import * as d3 from "d3";
import { feature } from "topojson-client";
import type { FeatureCollection, Feature } from "geojson";
import type { RegionData } from "@/data/worldGameData";
import { REGIONS } from "@/data/worldGameData";
import type { RegionalClimate } from "@/services/nasaPower";
import type { AirQualityData } from "@/services/openWeatherAir";

export type OverlayType = "none" | "population" | "energy" | "water" | "food" | "temperature" | "airquality";

export interface RipplePoint {
  id: string;
  lat: number;
  lon: number;
  color: string;
  triggeredAt: number;
}

interface WorldMapProps {
  overlay: OverlayType;
  simulationProgress: number;
  vitalsImprovement: number;
  onRegionClick?: (region: RegionData) => void;
  onMapClick?: (lat: number, lon: number) => void;
  regionalClimate?: Record<string, RegionalClimate>;
  regionalAir?: Record<string, AirQualityData>;
  ripples?: RipplePoint[];
  localFocus?: boolean;
  onLocalFocusChange?: (val: boolean) => void;
}

// ── Kampong Chhnang focal coordinates ──────────────────────────────────────
const KK_LAT = 12.25;
const KK_LON = 104.66;
const LOCAL_ZOOM_SCALE = 6;

// Tonle Sap Lake approximate polygon (lon, lat order for D3)
const TONLE_SAP_POINTS: [number, number][] = [
  [103.55, 12.95], [103.65, 13.55], [104.0, 13.8], [104.5, 13.75],
  [104.85, 13.35], [104.9, 12.85], [104.6, 12.5], [104.1, 12.4],
  [103.65, 12.6], [103.55, 12.95],
];

// Local vital-signs markers near Kampong Chhnang
const LOCAL_MARKERS = [
  { lat: 12.25, lon: 104.66, label: { en: "KAMPONG CHHNANG", km: "កំពង់ឆ្នាំង" }, type: "city",    color: "hsl(185, 90%, 60%)" },
  { lat: 12.32, lon: 104.72, label: { en: "SCHOOL — GRADE 6 ENROLL: 94%", km: "សាលា — ចុះឈ្មោះ 94%" }, type: "school",  color: "hsl(88, 75%, 52%)" },
  { lat: 12.20, lon: 104.55, label: { en: "WATER QUALITY: MODERATE", km: "គុណភាពទឹក: មធ្យម" }, type: "water",   color: "hsl(210, 90%, 65%)" },
  { lat: 12.15, lon: 104.62, label: { en: "FLOATING VILLAGE — 1,200 FAMILIES", km: "ភូមិអណ្តែត — ១,២០០ គ្រួសារ" }, type: "village", color: "hsl(38, 95%, 60%)" },
  { lat: 12.30, lon: 104.50, label: { en: "SOLAR MICROGRID: ACTIVE", km: "ថ្នាំព្រះអាទិត្យ: សកម្ម" }, type: "energy",  color: "hsl(60, 90%, 55%)" },
];

// ── Color helpers ─────────────────────────────────────────────────────────────

const SIM_OVERLAY_COLORS: Record<string, (value: number) => string> = {
  none:       () => "hsl(185, 15%, 22%)",
  population: (v) => `hsl(185, ${40 + v * 50}%, ${8 + v * 28}%)`,
  energy:     (v) => `hsl(${180 + v * 40}, ${50 + v * 40}%, ${12 + v * 38}%)`,
  water:      (v) => `hsl(${200 + v * 20}, ${50 + v * 40}%, ${12 + v * 35}%)`,
  food:       (v) => `hsl(${90 + v * 55}, ${40 + v * 45}%, ${10 + v * 33}%)`,
};

function tempAnomalyColor(anomaly: number): string {
  const t = Math.max(-1, Math.min(3, anomaly));
  if (t < 0) return `hsl(210, 80%, ${20 + (t + 1) * 18}%)`;
  if (t < 1) return `hsl(${185 - t * 147}, 85%, ${30 + t * 8}%)`;
  if (t < 2) return `hsl(${38 + (t - 1) * 15}, 90%, ${38 + (t - 1) * 4}%)`;
  return `hsl(${22 - (t - 2) * 22}, 90%, ${36 - (t - 2) * 8}%)`;
}

const AQI_COUNTRY_COLORS: Record<number, string> = {
  1: "hsl(140, 65%, 22%)",
  2: "hsl(80, 65%, 24%)",
  3: "hsl(38, 88%, 28%)",
  4: "hsl(15, 88%, 28%)",
  5: "hsl(0, 78%, 26%)",
};

const POPULATION_DENSITY: Record<string, number> = {
  na: 0.35, sa: 0.4, eu: 0.65, af: 0.55,
  me: 0.45, sa2: 0.9, ea: 0.85, sea: 0.7, oc: 0.1,
};

const COUNTRY_REGION: Record<string, string> = {
  "840": "na", "124": "na", "484": "sa", "076": "sa", "032": "sa",
  "152": "sa", "604": "sa", "858": "sa", "600": "sa",
  "276": "eu", "250": "eu", "380": "eu", "724": "eu", "826": "eu",
  "56": "eu", "40": "eu", "528": "eu", "752": "eu", "578": "eu",
  "620": "eu", "300": "eu", "703": "eu", "616": "eu",
  "710": "af", "566": "af", "404": "af", "818": "af", "288": "af",
  "12": "af", "504": "af", "231": "af", "716": "af",
  "682": "me", "364": "me", "368": "me", "784": "me", "792": "me", "400": "me",
  "356": "sa2", "50": "sa2", "586": "sa2", "144": "sa2", "524": "sa2",
  "156": "ea", "392": "ea", "410": "ea", "496": "ea",
  "360": "sea", "764": "sea", "104": "sea", "704": "sea",
  "608": "sea", "458": "sea", "116": "sea",
  "36": "oc", "554": "oc",
};

const OVERLAY_LEGEND: Partial<Record<OverlayType, { label: string; scale: string }>> = {
  temperature: { label: "TEMP ANOMALY (°C)", scale: "-1 COOL → +3 HOT" },
  airquality:  { label: "AIR QUALITY INDEX", scale: "GOOD → VERY POOR" },
};

export default function WorldMap({
  overlay,
  simulationProgress,
  vitalsImprovement,
  onRegionClick,
  onMapClick,
  regionalClimate = {},
  regionalAir = {},
  ripples = [],
  localFocus = false,
  onLocalFocusChange,
}: WorldMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const projectionRef = useRef<d3.GeoProjection | null>(null);
  const zoomRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });
  const [worldData, setWorldData] = useState<FeatureCollection | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: string } | null>(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [isLocalActive, setIsLocalActive] = useState(false);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) setDimensions({ width, height: Math.max(320, height) });
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then((r) => r.json())
      .then((topo) => setWorldData(feature(topo, topo.objects.countries) as unknown as FeatureCollection))
      .catch(() => setWorldData({ type: "FeatureCollection", features: [] }));
  }, []);

  const getCountryFill = useCallback((countryId: string): string => {
    const regionId = COUNTRY_REGION[countryId];

    if (overlay === "temperature") {
      const data = regionId ? regionalClimate[regionId] : null;
      return tempAnomalyColor(data?.tempAnomaly ?? 1.4);
    }

    if (overlay === "airquality") {
      const data = regionId ? regionalAir[regionId] : null;
      const aqi = data?.aqi ?? 3;
      return AQI_COUNTRY_COLORS[aqi] ?? AQI_COUNTRY_COLORS[3];
    }

    if (overlay === "none") {
      return `hsl(185, 15%, ${12 + 0.3 * 14}%)`;
    }

    const region = regionId ? REGIONS.find((r) => r.id === regionId) : null;
    if (!region || !regionId) return SIM_OVERLAY_COLORS[overlay](0.2);

    let val: number;
    switch (overlay) {
      case "population": val = POPULATION_DENSITY[regionId] ?? 0.3; break;
      case "energy": val = Math.min(1, (region.energyAccess + vitalsImprovement * 0.4) / 100); break;
      case "water":  val = Math.min(1, (region.waterAccess  + vitalsImprovement * 0.3) / 100); break;
      case "food":   val = Math.min(1, (region.foodSecurity + vitalsImprovement * 0.25) / 100); break;
      default: val = 0.3;
    }
    return SIM_OVERLAY_COLORS[overlay](Math.max(0, Math.min(1, val)));
  }, [overlay, vitalsImprovement, regionalClimate, regionalAir]);

  // Rebuild map geometry
  useEffect(() => {
    if (!svgRef.current || !worldData) return;
    const { width, height } = dimensions;
    const svg = d3.select(svgRef.current);

    svg.selectAll(".map-bg").remove();
    const g = svg.select<SVGGElement>(".map-group");
    if (g.empty()) return;
    g.selectAll("*").remove();

    const projection = d3.geoNaturalEarth1()
      .scale(Math.min(width / 6.0, height / 3.5))
      .translate([width / 2, height / 2]);
    projectionRef.current = projection;
    const path = d3.geoPath().projection(projection);

    svg.insert("rect", ":first-child")
      .attr("class", "map-bg")
      .attr("width", width).attr("height", height)
      .attr("fill", "hsl(220, 25%, 5%)");

    g.append("path")
      .datum(d3.geoGraticule()())
      .attr("d", path as never)
      .attr("fill", "none")
      .attr("stroke", "hsl(185, 40%, 12%)")
      .attr("stroke-width", 0.4).attr("opacity", 0.7);

    if (worldData.features.length > 0) {
      g.selectAll(".country")
        .data(worldData.features)
        .enter().append("path")
        .attr("class", "country")
        .attr("d", path as never)
        .attr("fill", (d: Feature) => getCountryFill(String((d as { id?: string | number }).id ?? "")))
        .attr("stroke", "hsl(185, 30%, 18%)")
        .attr("stroke-width", 0.4)
        .attr("cursor", "pointer")
        .on("mouseenter", function (event: MouseEvent, d: Feature) {
          d3.select(this).attr("stroke", "hsl(185, 90%, 55%)").attr("stroke-width", 1.2);
          const name = (d.properties as { name?: string })?.name ?? "Unknown";
          setTooltip({ x: event.offsetX, y: event.offsetY, content: name });
        })
        .on("mousemove", function (event: MouseEvent) {
          setTooltip((prev) => prev ? { ...prev, x: event.offsetX, y: event.offsetY } : null);
        })
        .on("mouseleave", function () {
          d3.select(this).attr("stroke", "hsl(185, 30%, 18%)").attr("stroke-width", 0.4);
          setTooltip(null);
        })
        .on("click", function (_event: MouseEvent, d: Feature) {
          if (!projectionRef.current || !onMapClick) return;
          const centroid = d3.geoCentroid(d);
          onMapClick(centroid[1], centroid[0]);
        })
        .on("touchstart", function (event: TouchEvent, d: Feature) {
          event.stopPropagation();
          d3.select(this).attr("stroke", "hsl(185, 90%, 55%)").attr("stroke-width", 1.5);
          const touch = event.touches[0];
          const rect = (this as SVGElement).closest("svg")?.getBoundingClientRect();
          const x = rect ? touch.clientX - rect.left : touch.clientX;
          const y = rect ? touch.clientY - rect.top : touch.clientY;
          const name = (d.properties as { name?: string })?.name ?? "Unknown";
          setTooltip({ x, y, content: name });
        }, { passive: true })
        .on("touchend", function (_event: TouchEvent, d: Feature) {
          d3.select(this).attr("stroke", "hsl(185, 30%, 18%)").attr("stroke-width", 0.4);
          setTimeout(() => setTooltip(null), 1200);
          if (onMapClick) {
            const centroid = d3.geoCentroid(d);
            onMapClick(centroid[1], centroid[0]);
          }
        });
    }

    // ── Tonle Sap Lake overlay (always drawn, visible when zoomed in) ────────
    const lakePoints = TONLE_SAP_POINTS
      .map(([lon, lat]) => projection([lon, lat]))
      .filter((p): p is [number, number] => p !== null);

    if (lakePoints.length > 2) {
      g.append("polygon")
        .attr("class", "tonle-sap-lake")
        .attr("points", lakePoints.map(([x, y]) => `${x},${y}`).join(" "))
        .attr("fill", "hsl(210, 85%, 35%)")
        .attr("fill-opacity", 0.35)
        .attr("stroke", "hsl(210, 90%, 60%)")
        .attr("stroke-width", 0.8)
        .attr("stroke-opacity", 0.6)
        .attr("pointer-events", "none");
    }

    // ── Tonle Sap basin district grid (visible at high zoom only) ───────────
    // Grid lines over the basin area — spaced 0.5° apart
    const gridGroup = g.append("g").attr("class", "local-grid").attr("opacity", 0);
    const lonStart = 103.5, lonEnd = 105.2, latStart = 12.0, latEnd = 14.0;
    for (let lon = lonStart; lon <= lonEnd; lon += 0.5) {
      const p1 = projection([lon, latStart]);
      const p2 = projection([lon, latEnd]);
      if (p1 && p2) {
        gridGroup.append("line")
          .attr("x1", p1[0]).attr("y1", p1[1])
          .attr("x2", p2[0]).attr("y2", p2[1])
          .attr("stroke", "hsl(185, 80%, 40%)")
          .attr("stroke-width", 0.5)
          .attr("stroke-dasharray", "3,4")
          .attr("opacity", 0.5);
      }
    }
    for (let lat = latStart; lat <= latEnd; lat += 0.5) {
      const p1 = projection([lonStart, lat]);
      const p2 = projection([lonEnd, lat]);
      if (p1 && p2) {
        gridGroup.append("line")
          .attr("x1", p1[0]).attr("y1", p1[1])
          .attr("x2", p2[0]).attr("y2", p2[1])
          .attr("stroke", "hsl(185, 80%, 40%)")
          .attr("stroke-width", 0.5)
          .attr("stroke-dasharray", "3,4")
          .attr("opacity", 0.5);
      }
    }

    // District label overlay
    const districts = [
      { name: "Kampong Chhnang", lon: 104.66, lat: 12.25 },
      { name: "Pursat", lon: 103.92, lat: 12.54 },
      { name: "Battambang", lon: 103.2, lat: 13.1 },
      { name: "Siem Reap", lon: 103.86, lat: 13.36 },
    ];
    districts.forEach(({ name, lon, lat }) => {
      const pt = projection([lon, lat]);
      if (!pt) return;
      gridGroup.append("text")
        .attr("x", pt[0]).attr("y", pt[1] - 6)
        .attr("text-anchor", "middle")
        .attr("font-size", "5px")
        .attr("font-family", "monospace")
        .attr("fill", "hsl(185, 70%, 70%)")
        .attr("letter-spacing", "0.06em")
        .attr("pointer-events", "none")
        .text(name.toUpperCase());
    });

    // ── Local Vital Signs markers (visible at high zoom only) ────────────────
    const markersGroup = g.append("g").attr("class", "local-markers").attr("opacity", 0);
    LOCAL_MARKERS.forEach((m) => {
      const pt = projection([m.lon, m.lat]);
      if (!pt) return;
      const [x, y] = pt;
      const mg = markersGroup.append("g").attr("transform", `translate(${x},${y})`);

      if (m.type === "city") {
        // Larger pulsing ring for city
        mg.append("circle").attr("r", 5).attr("fill", m.color).attr("opacity", 0.9);
        mg.append("circle").attr("r", 9).attr("fill", "none").attr("stroke", m.color).attr("stroke-width", 1).attr("opacity", 0.5);
        mg.append("circle").attr("r", 14).attr("fill", "none").attr("stroke", m.color).attr("stroke-width", 0.6).attr("opacity", 0.25);
      } else if (m.type === "school") {
        // Square marker for school
        mg.append("rect").attr("x", -4).attr("y", -4).attr("width", 8).attr("height", 8)
          .attr("fill", m.color).attr("opacity", 0.85).attr("rx", 1);
        mg.append("rect").attr("x", -6).attr("y", -6).attr("width", 12).attr("height", 12)
          .attr("fill", "none").attr("stroke", m.color).attr("stroke-width", 0.8).attr("opacity", 0.4).attr("rx", 2);
      } else if (m.type === "water") {
        // Diamond marker for water quality
        mg.append("polygon")
          .attr("points", "0,-5 5,0 0,5 -5,0")
          .attr("fill", m.color).attr("opacity", 0.85);
        mg.append("polygon")
          .attr("points", "0,-8 8,0 0,8 -8,0")
          .attr("fill", "none").attr("stroke", m.color).attr("stroke-width", 0.8).attr("opacity", 0.4);
      } else if (m.type === "village") {
        // Triangle marker for floating village
        mg.append("polygon")
          .attr("points", "0,-6 5,4 -5,4")
          .attr("fill", m.color).attr("opacity", 0.8);
      } else {
        // Circle for energy
        mg.append("circle").attr("r", 4).attr("fill", m.color).attr("opacity", 0.85);
      }

      // Label
      mg.append("text")
        .attr("x", 0).attr("y", -10)
        .attr("text-anchor", "middle")
        .attr("font-size", "4.5px")
        .attr("font-family", "monospace")
        .attr("fill", m.color)
        .attr("letter-spacing", "0.05em")
        .attr("pointer-events", "none")
        .text(m.label.en);
    });

    // Region pulse dots (global view)
    REGIONS.forEach((region) => {
      const projected = projection([region.lon, region.lat]);
      if (!projected) return;
      const [x, y] = projected;
      const pulseColor =
        overlay === "energy" ? "hsl(185, 90%, 55%)"
        : overlay === "water" ? "hsl(210, 90%, 65%)"
        : overlay === "food"  ? "hsl(120, 80%, 50%)"
        : overlay === "population" ? "hsl(38, 95%, 55%)"
        : overlay === "temperature" ? "hsl(0, 80%, 55%)"
        : overlay === "airquality"  ? "hsl(38, 95%, 55%)"
        : "hsl(185, 90%, 55%)";

      const r = Math.max(2.5, region.population / 350);
      const rg = g.append("g").attr("class", "region-dot").attr("transform", `translate(${x},${y})`);
      rg.append("circle").attr("r", r).attr("fill", pulseColor).attr("opacity", 0.9);
      rg.append("circle").attr("r", r * 1.8).attr("fill", "none").attr("stroke", pulseColor).attr("stroke-width", 0.6).attr("opacity", 0.35);
      rg.append("circle").attr("r", r * 3).attr("fill", "none").attr("stroke", pulseColor).attr("stroke-width", 0.3).attr("opacity", 0.15);
    });
  }, [worldData, dimensions, overlay, getCountryFill, onMapClick]);

  // Zoom/pan behavior
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    if (svg.select(".map-group").empty()) svg.append("g").attr("class", "map-group");

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .translateExtent([[0, 0], [dimensions.width, dimensions.height]])
      .on("zoom", (event) => {
        const { transform } = event;
        svg.select(".map-group").attr("transform", transform);
        setZoomScale(transform.k);
        if (event.sourceEvent) setTooltip(null);

        // Fade in local grid + markers at high zoom
        const localOpacity = Math.max(0, Math.min(1, (transform.k - 3.0) / 1.5));
        svg.select(".local-grid").attr("opacity", localOpacity);
        svg.select(".local-markers").attr("opacity", localOpacity);
        // Fade out global region dots at high zoom
        const globalOpacity = Math.max(0, Math.min(1, 1 - (transform.k - 2.5) / 1.5));
        svg.selectAll(".region-dot").attr("opacity", globalOpacity);

        const isNowLocal = transform.k >= 4;
        setIsLocalActive(isNowLocal);
      });

    svg.call(zoom);
    zoomRef.current = zoom;
    return () => { svg.on(".zoom", null); };
  }, [dimensions]);

  // ── Respond to external localFocus prop ────────────────────────────────────
  useEffect(() => {
    if (!svgRef.current || !zoomRef.current || !projectionRef.current) return;
    const svg = d3.select(svgRef.current);

    if (localFocus) {
      const proj = projectionRef.current;
      const center = proj([KK_LON, KK_LAT]);
      if (!center) return;
      const [cx, cy] = center;
      const { width, height } = dimensions;
      const scale = LOCAL_ZOOM_SCALE;
      const tx = width / 2 - scale * cx;
      const ty = height / 2 - scale * cy;
      svg.transition().duration(900).ease(d3.easeCubicInOut)
        .call(zoomRef.current.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
    } else {
      svg.transition().duration(700).ease(d3.easeCubicInOut)
        .call(zoomRef.current.transform, d3.zoomIdentity);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localFocus]);

  const handleResetZoom = useCallback(() => {
    if (!svgRef.current || !zoomRef.current) return;
    d3.select(svgRef.current).transition().duration(500).ease(d3.easeCubicInOut)
      .call(zoomRef.current.transform, d3.zoomIdentity);
    onLocalFocusChange?.(false);
  }, [onLocalFocusChange]);

  const mapCursor = overlay === "temperature" || overlay === "airquality"
    ? "crosshair"
    : zoomScale > 1 ? "grab" : "default";

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full"
      style={{ touchAction: "none", userSelect: "none" } as React.CSSProperties}
    >
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        className="w-full h-full"
        style={{ cursor: mapCursor }}
      />

      {/* Ripple overlay */}
      {ripples.length > 0 && (
        <svg
          className="absolute inset-0 pointer-events-none w-full h-full"
          width={dimensions.width}
          height={dimensions.height}
          style={{ zIndex: 8 }}
        >
          {ripples.map((rp) => {
            const proj = projectionRef.current;
            if (!proj) return null;
            const coords = proj([rp.lon, rp.lat]);
            if (!coords) return null;
            const [cx, cy] = coords;
            return (
              <g key={`${rp.id}-${rp.triggeredAt}`}>
                <circle cx={cx} cy={cy} r={4} className="dsr-ring-1" fill="none" stroke={rp.color} strokeWidth={2} />
                <circle cx={cx} cy={cy} r={4} className="dsr-ring-2" fill="none" stroke={rp.color} strokeWidth={1.2} />
                <circle cx={cx} cy={cy} r={4} className="dsr-ring-3" fill="none" stroke={rp.color} strokeWidth={0.7} />
                <circle cx={cx} cy={cy} r={5} className="dsr-dot"    fill={rp.color} />
                <text
                  x={cx} y={cy - 14}
                  textAnchor="middle"
                  style={{
                    fontSize: "0.5rem", fontFamily: "monospace",
                    fill: rp.color, letterSpacing: "0.08em", opacity: 0.9,
                    animation: "dsr-ring-2 4s ease-out 0.5s forwards",
                  }}
                >
                  REVOLUTION DISCOVERED
                </text>
              </g>
            );
          })}
        </svg>
      )}

      {/* Tooltip */}
      {tooltip && (
        <div
          className="absolute pointer-events-none px-2.5 py-1.5 rounded"
          style={{
            left: Math.min(tooltip.x + 14, dimensions.width - 130),
            top: Math.max(8, tooltip.y - 36),
            background: "hsl(220, 22%, 9%)",
            border: "1px solid hsl(185, 90%, 50%, 0.4)",
            color: "hsl(185, 80%, 88%)",
            fontSize: "0.7rem", fontFamily: "monospace", letterSpacing: "0.06em",
            zIndex: 10,
          }}
        >
          {tooltip.content}
          {(overlay === "temperature" || overlay === "airquality") && (
            <span style={{ color: "hsl(185, 60%, 65%)", marginLeft: 6, fontSize: "0.6rem" }}>TAP FOR DATA</span>
          )}
        </div>
      )}

      {/* Local Focus badge — visible when zoomed into basin */}
      {isLocalActive && (
        <div
          className="absolute top-2 left-2 flex flex-col gap-1"
          style={{ zIndex: 12 }}
        >
          <div
            className="hud-text text-[0.58rem] px-2 py-1 rounded flex items-center gap-1.5 animate-pulse"
            style={{
              background: "hsl(210, 85%, 50%, 0.15)",
              border: "1px solid hsl(210, 85%, 55%, 0.5)",
              color: "hsl(210, 90%, 72%)",
            }}
          >
            <span style={{ fontSize: "0.65rem" }}>◉</span>
            TONLE SAP BASIN — LOCAL VIEW
          </div>
          <div
            className="hud-text text-[0.52rem] px-2 py-0.5 rounded"
            style={{
              background: "hsl(220, 22%, 9%, 0.85)",
              border: "1px solid hsl(185, 40%, 14%)",
              color: "hsl(185, 40%, 50%)",
            }}
          >
            ■ SCHOOL &nbsp; ◆ WATER &nbsp; ▲ VILLAGE &nbsp; ● SOLAR
          </div>
        </div>
      )}

      {/* Top-right controls */}
      <div className="absolute top-2 right-2 flex flex-col gap-1.5" style={{ zIndex: 10 }}>
        {(zoomScale > 1.05 || isLocalActive) && (
          <button
            onClick={handleResetZoom}
            className="hud-text text-[0.6rem] px-2 py-1.5 rounded flex items-center gap-1"
            style={{
              background: "hsl(220, 22%, 9%, 0.92)",
              border: "1px solid hsl(185, 90%, 50%, 0.4)",
              color: "hsl(185, 90%, 60%)",
              minWidth: 44, minHeight: 36,
            }}
          >
            <span style={{ fontSize: "0.9rem", lineHeight: 1 }}>⊙</span>
            <span>{isLocalActive ? "GLOBAL" : "RESET"}</span>
          </button>
        )}
        {zoomScale > 1.05 && (
          <div className="hud-text text-[0.58rem] px-2 py-1 rounded text-center"
            style={{ background: "hsl(220, 22%, 9%, 0.8)", border: "1px solid hsl(185, 40%, 14%)", color: "hsl(185, 30%, 45%)" }}>
            {zoomScale.toFixed(1)}×
          </div>
        )}
      </div>

      {/* Pinch/zoom hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{ zIndex: 5, opacity: zoomScale <= 1.05 ? 1 : 0, transition: "opacity 0.4s" }}>
        <span className="hud-text text-[0.58rem] px-2.5 py-1 rounded-full"
          style={{ background: "hsl(220, 22%, 9%, 0.75)", border: "1px solid hsl(185, 40%, 14%)", color: "hsl(185, 30%, 40%)" }}>
          {overlay === "temperature" || overlay === "airquality"
            ? "CLICK COUNTRY FOR LIVE DATA"
            : "PINCH TO ZOOM · DRAG TO PAN"}
        </span>
      </div>

      {/* Overlay legend */}
      {overlay !== "none" && (
        <div className="absolute bottom-2 right-2 rounded p-2"
          style={{ background: "hsl(220, 22%, 9%, 0.9)", border: "1px solid hsl(185, 90%, 50%, 0.2)" }}>
          <div style={{ fontSize: "0.6rem", fontFamily: "monospace", letterSpacing: "0.08em", textTransform: "uppercase", color: "hsl(185, 90%, 55%)", marginBottom: 4 }}>
            {OVERLAY_LEGEND[overlay]?.label ?? overlay}
          </div>
          {overlay === "temperature" ? (
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              <div style={{
                width: 56, height: 6, borderRadius: 3,
                background: `linear-gradient(to right, ${tempAnomalyColor(-1)}, ${tempAnomalyColor(0)}, ${tempAnomalyColor(1.5)}, ${tempAnomalyColor(3)})`,
              }} />
              <span style={{ fontSize: "0.55rem", fontFamily: "monospace", color: "hsl(185, 30%, 50%)" }}>-1→+3°C</span>
            </div>
          ) : overlay === "airquality" ? (
            <div style={{ display: "flex", gap: 2 }}>
              {[1, 2, 3, 4, 5].map((aqi) => (
                <div key={aqi} style={{ width: 10, height: 6, borderRadius: 2, background: AQI_COUNTRY_COLORS[aqi] }} />
              ))}
              <span style={{ fontSize: "0.55rem", fontFamily: "monospace", color: "hsl(185, 30%, 50%)", marginLeft: 2 }}>↑</span>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              <div style={{
                width: 56, height: 6, borderRadius: 3,
                background: `linear-gradient(to right, ${SIM_OVERLAY_COLORS[overlay]?.(0.1) ?? "#111"}, ${SIM_OVERLAY_COLORS[overlay]?.(1) ?? "#0ff"})`,
              }} />
              <span style={{ fontSize: "0.55rem", fontFamily: "monospace", color: "hsl(185, 30%, 50%)" }}>LOW→HIGH</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
