import { useEffect, useRef, useState, useCallback } from "react";
import * as d3 from "d3";
import { feature } from "topojson-client";
import type { FeatureCollection, Feature } from "geojson";
import type { RegionData } from "@/data/worldGameData";
import { REGIONS } from "@/data/worldGameData";

type OverlayType = "none" | "population" | "energy" | "water" | "food";

interface WorldMapProps {
  overlay: OverlayType;
  simulationProgress: number;
  vitalsImprovement: number;
  onRegionClick?: (region: RegionData) => void;
}

const OVERLAY_COLORS: Record<OverlayType, (value: number) => string> = {
  none: () => "hsl(185, 15%, 22%)",
  population: (v) => `hsl(185, ${40 + v * 50}%, ${8 + v * 28}%)`,
  energy: (v) => `hsl(${180 + v * 40}, ${50 + v * 40}%, ${12 + v * 38}%)`,
  water: (v) => `hsl(${200 + v * 20}, ${50 + v * 40}%, ${12 + v * 35}%)`,
  food: (v) => `hsl(${90 + v * 55}, ${40 + v * 45}%, ${10 + v * 33}%)`,
};

const POPULATION_DENSITY: Record<string, number> = {
  na: 0.35, sa: 0.4, eu: 0.65, af: 0.55,
  me: 0.45, sa2: 0.9, ea: 0.85, sea: 0.7, oc: 0.1,
};

// Country ID to region mapping (ISO numeric)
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

export default function WorldMap({ overlay, simulationProgress, vitalsImprovement, onRegionClick }: WorldMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 420 });
  const [worldData, setWorldData] = useState<FeatureCollection | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: string } | null>(null);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setDimensions({ width, height: Math.max(280, height) });
        }
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then((r) => r.json())
      .then((topo) => {
        const countries = feature(topo, topo.objects.countries) as unknown as FeatureCollection;
        setWorldData(countries);
      })
      .catch(() => {
        setWorldData({ type: "FeatureCollection", features: [] });
      });
  }, []);

  const getOverlayValue = useCallback((countryId: string): number => {
    if (overlay === "none") return 0.3;
    const regionId = COUNTRY_REGION[countryId] || null;
    const region = regionId ? REGIONS.find((r) => r.id === regionId) : null;
    if (!region || !regionId) return 0.2;

    let val: number;
    switch (overlay) {
      case "population": val = POPULATION_DENSITY[regionId] || 0.3; break;
      case "energy": val = Math.min(1, (region.energyAccess + vitalsImprovement * 0.4) / 100); break;
      case "water": val = Math.min(1, (region.waterAccess + vitalsImprovement * 0.3) / 100); break;
      case "food": val = Math.min(1, (region.foodSecurity + vitalsImprovement * 0.25) / 100); break;
      default: val = 0.3;
    }
    return Math.max(0, Math.min(1, val));
  }, [overlay, vitalsImprovement]);

  useEffect(() => {
    if (!svgRef.current || !worldData) return;
    const { width, height } = dimensions;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const projection = d3
      .geoNaturalEarth1()
      .scale(width / 6.5)
      .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    // Ocean background
    svg.append("rect")
      .attr("width", width)
      .attr("height", height)
      .attr("fill", "hsl(220, 25%, 5%)");

    // Draw graticule
    const graticule = d3.geoGraticule()();
    svg.append("path")
      .datum(graticule)
      .attr("d", path as never)
      .attr("fill", "none")
      .attr("stroke", "hsl(185, 40%, 12%)")
      .attr("stroke-width", 0.4)
      .attr("opacity", 0.7);

    // Draw countries
    if (worldData.features.length > 0) {
      svg.selectAll(".country")
        .data(worldData.features)
        .enter()
        .append("path")
        .attr("class", "country")
        .attr("d", path as never)
        .attr("fill", (d: Feature) => {
          const id = String((d as { id?: string | number }).id || "");
          const val = getOverlayValue(id);
          if (overlay === "none") {
            return `hsl(185, 15%, ${12 + val * 14}%)`;
          }
          return OVERLAY_COLORS[overlay](val);
        })
        .attr("stroke", "hsl(185, 30%, 18%)")
        .attr("stroke-width", 0.4)
        .attr("cursor", "pointer")
        .on("mouseenter", function (event: MouseEvent, d: Feature) {
          d3.select(this).attr("stroke", "hsl(185, 90%, 55%)").attr("stroke-width", 1.2);
          const name = (d.properties as { name?: string })?.name || "Unknown";
          setTooltip({ x: event.offsetX, y: event.offsetY, content: name });
        })
        .on("mousemove", function (event: MouseEvent) {
          setTooltip((prev) => prev ? { ...prev, x: event.offsetX, y: event.offsetY } : null);
        })
        .on("mouseleave", function () {
          d3.select(this).attr("stroke", "hsl(185, 30%, 18%)").attr("stroke-width", 0.4);
          setTooltip(null);
        });
    }

    // Region data points
    REGIONS.forEach((region) => {
      const projected = projection([region.lon, region.lat]);
      if (!projected) return;
      const [x, y] = projected;

      const pulseColor =
        overlay === "energy" ? "hsl(185, 90%, 55%)"
        : overlay === "water" ? "hsl(210, 90%, 65%)"
        : overlay === "food" ? "hsl(120, 80%, 50%)"
        : overlay === "population" ? "hsl(38, 95%, 55%)"
        : "hsl(185, 90%, 55%)";

      const r = Math.max(2.5, region.population / 350);
      const g = svg.append("g").attr("transform", `translate(${x},${y})`);

      g.append("circle")
        .attr("r", r)
        .attr("fill", pulseColor)
        .attr("opacity", 0.9);

      g.append("circle")
        .attr("r", r * 1.8)
        .attr("fill", "none")
        .attr("stroke", pulseColor)
        .attr("stroke-width", 0.6)
        .attr("opacity", 0.35);

      g.append("circle")
        .attr("r", r * 3)
        .attr("fill", "none")
        .attr("stroke", pulseColor)
        .attr("stroke-width", 0.3)
        .attr("opacity", 0.15);
    });

  }, [worldData, dimensions, overlay, getOverlayValue]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        className="w-full h-full"
      />
      {tooltip && (
        <div
          className="absolute pointer-events-none px-2 py-1 rounded"
          style={{
            left: Math.min(tooltip.x + 12, dimensions.width - 120),
            top: Math.max(0, tooltip.y - 8),
            background: "hsl(220, 22%, 9%)",
            border: "1px solid hsl(185, 90%, 50%, 0.35)",
            color: "hsl(185, 80%, 88%)",
            fontSize: "0.65rem",
            fontFamily: "monospace",
            letterSpacing: "0.05em",
            zIndex: 10,
          }}
        >
          {tooltip.content}
        </div>
      )}
      {/* Overlay legend */}
      {overlay !== "none" && (
        <div
          className="absolute bottom-2 right-2 rounded p-2"
          style={{
            background: "hsl(220, 22%, 9%, 0.9)",
            border: "1px solid hsl(185, 90%, 50%, 0.2)",
          }}
        >
          <div style={{ fontSize: "0.6rem", fontFamily: "monospace", letterSpacing: "0.08em", textTransform: "uppercase", color: "hsl(185, 90%, 55%)", marginBottom: 4 }}>
            {overlay} overlay
          </div>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <div style={{
              width: 56, height: 6, borderRadius: 3,
              background: `linear-gradient(to right, ${OVERLAY_COLORS[overlay](0.1)}, ${OVERLAY_COLORS[overlay](1)})`
            }} />
            <span style={{ fontSize: "0.55rem", fontFamily: "monospace", color: "hsl(185, 30%, 50%)" }}>LOW→HIGH</span>
          </div>
        </div>
      )}
    </div>
  );
}
