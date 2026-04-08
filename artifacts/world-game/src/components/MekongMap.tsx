/**
 * MekongMap — Simplified SVG map of Cambodia / Mekong River Basin.
 * Shows the Mekong River, Tonle Sap Lake, monitoring stations, and Kampong Chhnang.
 * No external GeoJSON required — drawn from known geographic coordinates.
 */

import { useState } from "react";
import type { StationReading } from "@/data/mekongData";
import type { TonleSapState } from "@/data/mekongData";
import { KH } from "@/data/mekongData";

// ── Coordinate mapping ─────────────────────────────────────────────────────────
// Cambodia bounding box: lon 102.3–107.7, lat 10.4–14.7
const W = 400, H = 300;
const LON_MIN = 102.0, LON_RANGE = 6.5;
const LAT_MIN = 10.0,  LAT_RANGE = 5.2;

function toSVG(lon: number, lat: number): [number, number] {
  return [
    ((lon - LON_MIN) / LON_RANGE) * W,
    (1 - (lat - LAT_MIN) / LAT_RANGE) * H,
  ];
}

// ── Static geographic features ─────────────────────────────────────────────────

// Simplified Cambodia outline (lon, lat pairs, approximate)
const CAMBODIA_OUTLINE: [number, number][] = [
  [107.5, 14.7],[107.6, 13.8],[107.5, 12.8],[107.2, 12.2],
  [106.7, 11.5],[106.0, 11.0],[105.2, 10.4],[104.0, 10.4],
  [103.2, 10.6],[102.5, 11.0],[102.4, 11.8],[102.5, 12.6],
  [102.9, 13.2],[103.5, 14.0],[104.5, 14.7],[107.5, 14.7],
];

// Mekong River centerline through Cambodia
const MEKONG_PATH: [number, number][] = [
  [106.0, 14.7], // enters from Laos north
  [105.97, 13.53], // Stung Treng
  [106.02, 12.49], // Kratie
  [105.50, 12.10], // between Kratie-KC
  [105.46, 12.00], // Kompong Cham
  [105.0, 11.80],
  [104.93, 11.57], // Phnom Penh
  [105.2, 11.0],
  [105.6, 10.6], // Vietnam border
];

// Tonle Sap River (connects Tonle Sap Lake to Mekong at Phnom Penh)
const TONLE_SAP_RIVER: [number, number][] = [
  [104.0, 12.5],  // lake center
  [104.2, 12.3],
  [104.5, 12.1],
  [104.7, 11.9],
  [104.93, 11.57], // Phnom Penh / Mekong confluence
];

// Key locations
const PLACES = {
  stungTreng:    { lon: 105.97, lat: 13.53, label: "Stung Treng",    labelKh: KH.stungTreng },
  kratie:        { lon: 106.02, lat: 12.49, label: "Kratie",          labelKh: KH.kratie },
  kompongCham:   { lon: 105.46, lat: 12.00, label: "Kompong Cham",    labelKh: KH.kompongCham },
  kampongChhnang:{ lon: 104.60, lat: 12.30, label: "Kampong Chhnang", labelKh: KH.kampongChhnang },
  phnomPenh:     { lon: 104.93, lat: 11.57, label: "Phnom Penh",      labelKh: KH.phnomPenh },
};

function polylinePts(coords: [number, number][]): string {
  return coords.map(([lon, lat]) => toSVG(lon, lat).join(",")).join(" ");
}

function pathD(coords: [number, number][]): string {
  const pts = coords.map(([lon, lat]) => toSVG(lon, lat));
  return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + " Z";
}

// ── Component ─────────────────────────────────────────────────────────────────
interface MekongMapProps {
  stations: StationReading[];
  tonleSap: TonleSapState;
  bilingualMode: boolean;
  onStationClick?: (id: string) => void;
  selectedStation?: string | null;
}

export default function MekongMap({ stations, tonleSap, bilingualMode, onStationClick, selectedStation }: MekongMapProps) {
  const [hoveredPlace, setHoveredPlace] = useState<null | { x: number; y: number; content: React.ReactNode }>(null);

  // Tonle Sap lake ellipse — scales with flood extent
  const lakeFloodFactor = tonleSap.floodExtentPct / 100;
  const lakeCenter = toSVG(104.0, 12.5);
  const lakeRx = 28 + lakeFloodFactor * 52;
  const lakeRy = 16 + lakeFloodFactor * 32;
  const lakeOpacity = 0.55 + lakeFloodFactor * 0.35;

  function handlePlaceHover(placeName: string, event: React.MouseEvent<SVGElement>) {
    const svgEl = (event.currentTarget as SVGElement).closest("svg");
    const rect = svgEl?.getBoundingClientRect();
    const [px, py] = toSVG(
      PLACES[placeName as keyof typeof PLACES].lon,
      PLACES[placeName as keyof typeof PLACES].lat,
    );
    // Scale to actual rendered size
    const scaleX = rect ? rect.width / W : 1;
    const scaleY = rect ? rect.height / H : 1;
    const place = PLACES[placeName as keyof typeof PLACES];
    setHoveredPlace({
      x: px * scaleX,
      y: py * scaleY - 40,
      content: (
        <div>
          <div style={{ color: "hsl(185, 90%, 60%)", fontWeight: "bold" }}>
            {bilingualMode ? place.labelKh : place.label}
          </div>
          {bilingualMode && <div style={{ color: "hsl(185, 40%, 60%)", fontSize: "0.55rem" }}>{place.label}</div>}
        </div>
      ),
    });
  }

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        style={{ display: "block", background: "hsl(220, 25%, 5%)" }}
        className="rounded-lg"
      >
        {/* Ocean / background */}
        <rect width={W} height={H} fill="hsl(210, 50%, 8%)" />

        {/* Cambodia country fill */}
        <path
          d={pathD(CAMBODIA_OUTLINE)}
          fill="hsl(140, 20%, 12%)"
          stroke="hsl(140, 30%, 22%)"
          strokeWidth={1.2}
        />

        {/* Grid lines (graticule) */}
        {[103, 104, 105, 106, 107].map((lon) => {
          const [x] = toSVG(lon, 10.0);
          return <line key={lon} x1={x} y1={0} x2={x} y2={H} stroke="hsl(185, 20%, 12%)" strokeWidth={0.5} strokeDasharray="2 4" />;
        })}
        {[11, 12, 13, 14].map((lat) => {
          const [, y] = toSVG(102.0, lat);
          return <line key={lat} x1={0} y1={y} x2={W} y2={y} stroke="hsl(185, 20%, 12%)" strokeWidth={0.5} strokeDasharray="2 4" />;
        })}

        {/* Tonle Sap Lake — flood-scaled ellipse */}
        <ellipse
          cx={lakeCenter[0]}
          cy={lakeCenter[1]}
          rx={lakeRx}
          ry={lakeRy}
          fill={`hsla(210, 85%, 35%, ${lakeOpacity})`}
          stroke="hsl(210, 80%, 55%)"
          strokeWidth={1.2}
        />
        <text
          x={lakeCenter[0]}
          y={lakeCenter[1] + 5}
          textAnchor="middle"
          fill="hsl(210, 80%, 75%)"
          fontSize={7}
          fontFamily="monospace"
          style={{ userSelect: "none" }}
        >
          {bilingualMode ? KH.tonleSap : "Tonle Sap"}
        </text>

        {/* Tonle Sap River */}
        <polyline
          points={polylinePts(TONLE_SAP_RIVER)}
          fill="none"
          stroke="hsl(210, 80%, 50%)"
          strokeWidth={2}
          strokeOpacity={0.7}
        />

        {/* Mekong River */}
        <polyline
          points={polylinePts(MEKONG_PATH)}
          fill="none"
          stroke="hsl(205, 90%, 55%)"
          strokeWidth={3}
          strokeOpacity={0.85}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Mekong label */}
        <text
          x={toSVG(106.1, 13.0)[0]}
          y={toSVG(106.1, 13.0)[1]}
          fill="hsl(205, 80%, 65%)"
          fontSize={7}
          fontFamily="monospace"
          style={{ userSelect: "none" }}
        >
          {bilingualMode ? KH.mekongRiver : "Mekong R."}
        </text>

        {/* Monitoring station dots */}
        {stations.map((reading) => {
          const [sx, sy] = toSVG(reading.station.lon, reading.station.lat);
          const isSelected = selectedStation === reading.station.id;
          return (
            <g
              key={reading.station.id}
              style={{ cursor: "pointer" }}
              onClick={() => onStationClick?.(reading.station.id)}
              onMouseEnter={(e) => handlePlaceHover(
                reading.station.id === "stung_treng" ? "stungTreng"
                : reading.station.id === "kratie" ? "kratie"
                : "kompongCham",
                e,
              )}
              onMouseLeave={() => setHoveredPlace(null)}
            >
              {/* Pulse ring */}
              <circle
                cx={sx} cy={sy}
                r={isSelected ? 14 : 10}
                fill="none"
                stroke={reading.riskColor}
                strokeWidth={0.8}
                strokeOpacity={0.35}
              />
              {/* Station dot */}
              <circle
                cx={sx} cy={sy}
                r={isSelected ? 7 : 5}
                fill={reading.riskColor}
                stroke="hsl(220, 20%, 6%)"
                strokeWidth={1.5}
              />
              {/* Level text */}
              <text
                x={sx + 9} y={sy - 6}
                fill={reading.riskColor}
                fontSize={7}
                fontFamily="monospace"
                style={{ userSelect: "none" }}
              >
                {reading.currentLevel.toFixed(1)}m
              </text>
              <text
                x={sx + 9} y={sy + 4}
                fill="hsl(185, 30%, 55%)"
                fontSize={6}
                fontFamily="monospace"
                style={{ userSelect: "none" }}
              >
                {bilingualMode ? reading.station.nameKh : reading.station.name}
              </text>
            </g>
          );
        })}

        {/* Kampong Chhnang — special marker */}
        {(() => {
          const [kx, ky] = toSVG(PLACES.kampongChhnang.lon, PLACES.kampongChhnang.lat);
          return (
            <g
              style={{ cursor: "pointer" }}
              onMouseEnter={(e) => handlePlaceHover("kampongChhnang", e)}
              onMouseLeave={() => setHoveredPlace(null)}
            >
              <polygon
                points={`${kx},${ky - 7} ${kx - 5},${ky + 4} ${kx + 5},${ky + 4}`}
                fill="hsl(38, 95%, 55%)"
                stroke="hsl(220, 20%, 6%)"
                strokeWidth={1}
              />
              <text
                x={kx + 8} y={ky - 2}
                fill="hsl(38, 95%, 70%)"
                fontSize={6.5}
                fontFamily="monospace"
                style={{ userSelect: "none" }}
              >
                {bilingualMode ? PLACES.kampongChhnang.labelKh : PLACES.kampongChhnang.label}
              </text>
            </g>
          );
        })()}

        {/* Phnom Penh */}
        {(() => {
          const [px, py] = toSVG(PLACES.phnomPenh.lon, PLACES.phnomPenh.lat);
          return (
            <g onMouseEnter={(e) => handlePlaceHover("phnomPenh", e)} onMouseLeave={() => setHoveredPlace(null)}>
              <rect x={px - 4} y={py - 4} width={8} height={8} fill="hsl(270, 70%, 65%)" stroke="hsl(220, 20%, 6%)" strokeWidth={1} />
              <text x={px + 7} y={py + 4} fill="hsl(270, 50%, 75%)" fontSize={6.5} fontFamily="monospace" style={{ userSelect: "none" }}>
                {bilingualMode ? KH.phnomPenh : "Phnom Penh"}
              </text>
            </g>
          );
        })()}

        {/* Tonle Sap area label — flood extent annotation */}
        <text
          x={lakeCenter[0]}
          y={lakeCenter[1] + lakeRy + 10}
          textAnchor="middle"
          fill="hsl(210, 60%, 55%)"
          fontSize={5.5}
          fontFamily="monospace"
          style={{ userSelect: "none" }}
        >
          {Math.round(tonleSap.areaKm2).toLocaleString()} km²
        </text>

        {/* Border label */}
        <text x={5} y={14} fill="hsl(185, 20%, 30%)" fontSize={6} fontFamily="monospace" style={{ userSelect: "none" }}>
          CAMBODIA
        </text>
      </svg>

      {/* SVG hover tooltip */}
      {hoveredPlace && (
        <div
          className="absolute pointer-events-none rounded px-2 py-1.5 hud-text text-xs z-10"
          style={{
            left: hoveredPlace.x + 12,
            top: hoveredPlace.y,
            background: "hsl(220, 22%, 9%)",
            border: "1px solid hsl(185, 90%, 50%, 0.4)",
            transform: "translateY(-50%)",
          }}
        >
          {hoveredPlace.content}
        </div>
      )}

      {/* Scale bar */}
      <div
        className="absolute bottom-2 left-2 flex items-center gap-1.5"
        style={{ pointerEvents: "none" }}
      >
        <div className="h-0.5 w-10" style={{ background: "hsl(185, 30%, 40%)" }} />
        <span className="hud-text text-[0.5rem] text-muted-foreground">~100 km</span>
      </div>
    </div>
  );
}
