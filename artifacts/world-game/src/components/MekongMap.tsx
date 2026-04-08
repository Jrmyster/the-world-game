/**
 * RiverMap (MekongMap.tsx) — Generic SVG river basin map.
 * Renders any RiverTemplate's stations, river path, optional water body,
 * optional country outline, and optional local community marker.
 * Coordinate projection is dynamically computed from the template's bbox.
 */

import { useState, useCallback } from "react";
import type { RiverTemplate, GenericStationReading, WaterBodyState } from "@/data/riverTemplates";

const W = 400, H = 295;

function makeSVGProjector(bbox: RiverTemplate["bbox"]) {
  const lonRange = bbox.lonMax - bbox.lonMin;
  const latRange = bbox.latMax - bbox.latMin;
  return function toSVG(lon: number, lat: number): [number, number] {
    return [
      ((lon - bbox.lonMin) / lonRange) * W,
      (1 - (lat - bbox.latMin) / latRange) * H,
    ];
  };
}

function polylinePts(coords: [number, number][], toSVG: (lon: number, lat: number) => [number, number]): string {
  return coords.map(([lon, lat]) => toSVG(lon, lat).join(",")).join(" ");
}

function pathD(coords: [number, number][], toSVG: (lon: number, lat: number) => [number, number]): string {
  const pts = coords.map(([lon, lat]) => toSVG(lon, lat));
  return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + " Z";
}

/** Generate integer degree lines within the bbox for graticule rendering */
function graticuleLines(bbox: RiverTemplate["bbox"]): { lons: number[]; lats: number[] } {
  const lons: number[] = [];
  const lats: number[] = [];
  for (let lon = Math.ceil(bbox.lonMin); lon <= Math.floor(bbox.lonMax); lon++) lons.push(lon);
  for (let lat = Math.ceil(bbox.latMin); lat <= Math.floor(bbox.latMax); lat++) lats.push(lat);
  return { lons, lats };
}

/** Rough scale bar: compute ~100km in degrees longitude at mid-latitude */
function scaleBarDegrees(bbox: RiverTemplate["bbox"]): number {
  const midLat = (bbox.latMin + bbox.latMax) / 2;
  const kmPerDegLon = 111.32 * Math.cos((midLat * Math.PI) / 180);
  return 100 / kmPerDegLon; // degrees
}

interface RiverMapProps {
  template: RiverTemplate;
  stations: GenericStationReading[];
  waterBodyState: WaterBodyState | null;
  bilingualMode: boolean;
  onStationClick?: (id: string) => void;
  selectedStation?: string | null;
}

export default function MekongMap({
  template, stations, waterBodyState, bilingualMode, onStationClick, selectedStation
}: RiverMapProps) {
  const [hoveredContent, setHoveredContent] = useState<null | { x: number; y: number; node: React.ReactNode }>(null);

  const toSVG = useCallback(makeSVGProjector(template.bbox), [template.bbox]);
  const graticule = graticuleLines(template.bbox);

  // Water body ellipse sizing (proportional to bbox area)
  const bboxW = template.bbox.lonMax - template.bbox.lonMin;
  const bboxH = template.bbox.latMax - template.bbox.latMin;
  const bboxArea = bboxW * bboxH;
  const sizeFactor = Math.sqrt(bboxArea) / 8;  // normalise to map scale
  const floodFactor = waterBodyState ? waterBodyState.floodExtentPct / 100 : 0;

  function showTooltip(e: React.MouseEvent<SVGElement>, node: React.ReactNode) {
    const svgEl = (e.currentTarget as SVGElement).closest("svg");
    const rect = svgEl?.getBoundingClientRect();
    const svgX = e.clientX - (rect?.left ?? 0);
    const svgY = e.clientY - (rect?.top  ?? 0);
    setHoveredContent({ x: svgX, y: svgY, node });
  }

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        style={{ display: "block" }}
        className="rounded-lg"
      >
        {/* Background */}
        <rect width={W} height={H} fill="hsl(210, 50%, 7%)" />

        {/* Graticule */}
        {graticule.lons.map((lon) => {
          const [x] = toSVG(lon, template.bbox.latMin);
          return <line key={`lon${lon}`} x1={x} y1={0} x2={x} y2={H} stroke="hsl(185, 20%, 11%)" strokeWidth={0.5} strokeDasharray="2 4" />;
        })}
        {graticule.lats.map((lat) => {
          const [, y] = toSVG(template.bbox.lonMin, lat);
          return <line key={`lat${lat}`} x1={0} y1={y} x2={W} y2={y} stroke="hsl(185, 20%, 11%)" strokeWidth={0.5} strokeDasharray="2 4" />;
        })}

        {/* Country / basin outline (optional) */}
        {template.countryOutline && template.countryOutline.length > 2 && (
          <path
            d={pathD(template.countryOutline, toSVG)}
            fill="hsl(140, 18%, 11%)"
            stroke="hsl(140, 28%, 20%)"
            strokeWidth={1.1}
          />
        )}

        {/* Water body (lake / reservoir / floodplain) */}
        {template.waterBody && (() => {
          const [cx, cy] = toSVG(template.waterBody.centerLon, template.waterBody.centerLat);
          const rx = Math.max(12, sizeFactor * (6 + floodFactor * 14));
          const ry = Math.max(7,  sizeFactor * (3.5 + floodFactor * 8));
          const opacity = 0.5 + floodFactor * 0.35;
          return (
            <g>
              <ellipse
                cx={cx} cy={cy} rx={rx} ry={ry}
                fill={`hsla(210, 85%, 35%, ${opacity})`}
                stroke="hsl(210, 80%, 55%)"
                strokeWidth={1.2}
              />
              <text cx={cx} x={cx} y={cy + 4} textAnchor="middle" fill="hsl(210, 80%, 72%)"
                fontSize={6.5} fontFamily="monospace" style={{ userSelect: "none" }}>
                {template.waterBody.name.split(" ").slice(0,3).join(" ")}
              </text>
              {waterBodyState && (
                <text x={cx} y={cy + ry + 10} textAnchor="middle" fill="hsl(210, 60%, 50%)"
                  fontSize={5.5} fontFamily="monospace" style={{ userSelect: "none" }}>
                  {Math.round(waterBodyState.areaKm2).toLocaleString()} km²
                </text>
              )}
            </g>
          );
        })()}

        {/* Tributary / secondary watercourse (optional — e.g. Tonle Sap River) */}
        {template.tributaryPath && template.tributaryPath.length >= 2 && (
          <polyline
            points={polylinePts(template.tributaryPath, toSVG)}
            fill="none"
            stroke="hsl(210, 80%, 48%)"
            strokeWidth={1.8}
            strokeOpacity={0.7}
          />
        )}

        {/* Main river */}
        <polyline
          points={polylinePts(template.riverPath, toSVG)}
          fill="none"
          stroke="hsl(205, 90%, 55%)"
          strokeWidth={2.8}
          strokeOpacity={0.88}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* River name label — near the middle of the path */}
        {(() => {
          const mid = template.riverPath[Math.floor(template.riverPath.length / 2)];
          if (!mid) return null;
          const [lx, ly] = toSVG(mid[0], mid[1]);
          return (
            <text x={lx + 8} y={ly - 4} fill="hsl(205, 80%, 62%)" fontSize={6.5}
              fontFamily="monospace" style={{ userSelect: "none" }}>
              {template.riverName.split(" ").slice(0, 2).join(" ")}
            </text>
          );
        })()}

        {/* Monitoring station markers */}
        {stations.map((reading) => {
          const [sx, sy] = toSVG(reading.station.lon, reading.station.lat);
          const isSelected = selectedStation === reading.station.id;
          const displayName = bilingualMode && reading.station.nameKh
            ? reading.station.nameKh
            : reading.station.name;
          return (
            <g
              key={reading.station.id}
              style={{ cursor: "pointer" }}
              onClick={() => onStationClick?.(reading.station.id)}
              onMouseEnter={(e) => showTooltip(e, (
                <div>
                  <div className="hud-text text-[0.62rem] font-bold" style={{ color: reading.riskColor }}>
                    {displayName}
                  </div>
                  <div className="hud-text text-[0.55rem]" style={{ color: "hsl(185, 40%, 60%)" }}>
                    {reading.currentLevel.toFixed(1)}m · {reading.riskLabel}
                  </div>
                </div>
              ))}
              onMouseLeave={() => setHoveredContent(null)}
            >
              <circle cx={sx} cy={sy} r={isSelected ? 14 : 10} fill="none"
                stroke={reading.riskColor} strokeWidth={0.8} strokeOpacity={0.3} />
              <circle cx={sx} cy={sy} r={isSelected ? 7 : 5}
                fill={reading.riskColor} stroke="hsl(220, 20%, 5%)" strokeWidth={1.5} />
              <text x={sx + 8} y={sy - 5} fill={reading.riskColor} fontSize={6.5}
                fontFamily="monospace" style={{ userSelect: "none" }}>
                {reading.currentLevel.toFixed(1)}m
              </text>
              <text x={sx + 8} y={sy + 4} fill="hsl(185, 28%, 52%)" fontSize={5.8}
                fontFamily="monospace" style={{ userSelect: "none" }}>
                {displayName}
              </text>
            </g>
          );
        })}

        {/* Local community marker */}
        {template.localCommunity && (() => {
          const { lon, lat, name } = template.localCommunity;
          const [cx, cy] = toSVG(lon, lat);
          return (
            <g
              style={{ cursor: "pointer" }}
              onMouseEnter={(e) => showTooltip(e, (
                <div className="hud-text text-[0.62rem] font-bold" style={{ color: "hsl(38, 95%, 60%)" }}>
                  {name}
                </div>
              ))}
              onMouseLeave={() => setHoveredContent(null)}
            >
              <polygon
                points={`${cx},${cy - 7} ${cx - 5},${cy + 4} ${cx + 5},${cy + 4}`}
                fill="hsl(38, 95%, 55%)" stroke="hsl(220, 20%, 5%)" strokeWidth={1}
              />
              <text x={cx + 8} y={cy - 1} fill="hsl(38, 90%, 68%)" fontSize={6}
                fontFamily="monospace" style={{ userSelect: "none" }}>
                {name}
              </text>
            </g>
          );
        })()}

        {/* Country label */}
        <text x={6} y={13} fill="hsl(185, 18%, 28%)" fontSize={6}
          fontFamily="monospace" style={{ userSelect: "none" }}>
          {template.country.toUpperCase()}
        </text>
      </svg>

      {/* Hover tooltip */}
      {hoveredContent && (
        <div
          className="absolute pointer-events-none rounded px-2 py-1.5 z-10"
          style={{
            left: hoveredContent.x + 10,
            top: hoveredContent.y - 30,
            background: "hsl(220, 22%, 9%)",
            border: "1px solid hsl(185, 90%, 50%, 0.4)",
            whiteSpace: "nowrap",
          }}
        >
          {hoveredContent.node}
        </div>
      )}

      {/* Scale bar */}
      {(() => {
        const degW = scaleBarDegrees(template.bbox);
        const pxW = (degW / (template.bbox.lonMax - template.bbox.lonMin)) * 160; // rendered width in px (rough)
        return (
          <div className="absolute bottom-2 left-2 flex items-center gap-1.5" style={{ pointerEvents: "none" }}>
            <div className="h-0.5 rounded-full" style={{ width: Math.max(20, Math.min(48, pxW)), background: "hsl(185, 28%, 38%)" }} />
            <span className="hud-text text-[0.48rem] text-muted-foreground">~100 km</span>
          </div>
        );
      })()}
    </div>
  );
}
