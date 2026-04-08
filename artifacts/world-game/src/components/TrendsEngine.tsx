import { useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";
import type { SimulationYear } from "@/data/worldGameData";

interface TrendsEngineProps {
  timeline: SimulationYear[];
  currentYear: number;
}

const CHART_LINES = [
  { key: "energy", label: "Energy", color: "hsl(185, 90%, 50%)" },
  { key: "food", label: "Food", color: "hsl(38, 95%, 55%)" },
  { key: "water", label: "Water", color: "hsl(210, 90%, 65%)" },
  { key: "education", label: "Education", color: "hsl(280, 70%, 65%)" },
  { key: "health", label: "Health", color: "hsl(140, 80%, 50%)" },
  { key: "biodiversity", label: "Biodiversity", color: "hsl(100, 70%, 50%)" },
];

const SECONDARY_LINES = [
  { key: "co2ppm", label: "CO₂ ppm", color: "hsl(0, 80%, 55%)", yKey: "co2ppm" },
  { key: "humanDevelopmentIndex", label: "HDI ×100", color: "hsl(185, 90%, 70%)", scale: 100 },
  { key: "ephemeralScore", label: "Ephemeral ×100", color: "hsl(38, 95%, 70%)", scale: 100 },
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="panel-border rounded p-2 text-xs" style={{ minWidth: 130 }}>
      <div className="hud-text text-cyan mb-1">YEAR {label}</div>
      {payload.map((item) => (
        <div key={item.name} className="flex justify-between gap-3">
          <span className="hud-text" style={{ color: item.color }}>{item.name}</span>
          <span className="hud-text text-foreground">{item.value.toFixed(1)}</span>
        </div>
      ))}
    </div>
  );
}

export default function TrendsEngine({ timeline, currentYear }: TrendsEngineProps) {
  const chartData = useMemo(() =>
    timeline.map((yr) => ({
      year: yr.year,
      energy: Math.round(yr.vitals.energy * 10) / 10,
      food: Math.round(yr.vitals.food * 10) / 10,
      water: Math.round(yr.vitals.water * 10) / 10,
      education: Math.round(yr.vitals.education * 10) / 10,
      health: Math.round(yr.vitals.health * 10) / 10,
      biodiversity: Math.round(yr.vitals.biodiversity * 10) / 10,
      co2ppm: Math.round(yr.co2ppm),
      hdi: Math.round(yr.humanDevelopmentIndex * 1000) / 10,
      ephemeral: Math.round(yr.ephemeralScore * 1000) / 10,
    })),
    [timeline]
  );

  const latest = timeline[timeline.length - 1] || timeline[0];

  return (
    <div className="flex flex-col h-full space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="hud-text text-cyan text-sm">TRENDS ENGINE</h2>
          <p className="hud-text text-muted-foreground text-[0.6rem]">SIMULATION 2026–2050</p>
        </div>
        <div className="flex gap-3">
          <div className="text-right">
            <div className="hud-text text-[0.6rem] text-muted-foreground">CO₂ PPM</div>
            <div className="hud-text text-sm font-bold" style={{
              color: latest?.co2ppm > 420 ? "hsl(0, 80%, 55%)" : "hsl(140, 80%, 50%)"
            }}>
              {latest?.co2ppm?.toFixed(0) || "424"}
            </div>
          </div>
          <div className="text-right">
            <div className="hud-text text-[0.6rem] text-muted-foreground">EPHEMERAL</div>
            <div className="hud-text text-sm font-bold text-amber">
              {((latest?.ephemeralScore || 0) * 100).toFixed(0)}%
            </div>
          </div>
        </div>
      </div>

      {/* Vital Signs Chart */}
      <div className="flex-1 min-h-[180px]">
        <div className="hud-text text-muted-foreground text-[0.6rem] mb-1">VITAL SIGNS (% scale)</div>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(185, 30%, 15%)" opacity={0.5} />
            <XAxis
              dataKey="year"
              tick={{ fill: "hsl(185, 30%, 55%)", fontSize: 9, fontFamily: "monospace" }}
              tickLine={false}
              axisLine={{ stroke: "hsl(185, 30%, 20%)" }}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: "hsl(185, 30%, 55%)", fontSize: 9, fontFamily: "monospace" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              x={currentYear}
              stroke="hsl(185, 90%, 50%)"
              strokeDasharray="4 4"
              strokeWidth={1}
              opacity={0.6}
            />
            <ReferenceLine y={100} stroke="hsl(140, 80%, 50%)" strokeDasharray="3 3" strokeWidth={0.5} opacity={0.4} />
            {CHART_LINES.map((line) => (
              <Line
                key={line.key}
                type="monotone"
                dataKey={line.key}
                name={line.label}
                stroke={line.color}
                strokeWidth={1.5}
                dot={false}
                activeDot={{ r: 3, fill: line.color }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        {CHART_LINES.map((line) => (
          <div key={line.key} className="flex items-center gap-1">
            <div className="w-3 h-0.5 rounded" style={{ background: line.color }} />
            <span className="hud-text text-[0.6rem]" style={{ color: line.color }}>{line.label}</span>
          </div>
        ))}
      </div>

      {/* Secondary metrics */}
      <div className="panel-border rounded p-2">
        <div className="hud-text text-[0.6rem] text-muted-foreground mb-2">CO₂ + HDI TREND</div>
        <div style={{ height: 80 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 2, right: 5, bottom: 2, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(185, 30%, 12%)" opacity={0.4} />
              <XAxis
                dataKey="year"
                tick={{ fill: "hsl(185, 30%, 45%)", fontSize: 8, fontFamily: "monospace" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fill: "hsl(185, 30%, 45%)", fontSize: 8, fontFamily: "monospace" }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="co2ppm"
                name="CO₂ ppm"
                stroke="hsl(0, 80%, 55%)"
                strokeWidth={1.5}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="hdi"
                name="HDI ×100"
                stroke="hsl(185, 90%, 65%)"
                strokeWidth={1.5}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="ephemeral"
                name="Ephemeral"
                stroke="hsl(38, 95%, 65%)"
                strokeWidth={1}
                strokeDasharray="4 2"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
