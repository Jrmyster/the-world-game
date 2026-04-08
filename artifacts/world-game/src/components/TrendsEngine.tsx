import { useMemo, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";
import type { SimulationYear, VitalSigns } from "@/data/worldGameData";
import type { ScenarioDefinition } from "@/data/scenarios";

const VITALS_KEYS: { key: keyof VitalSigns; label: string; color: string }[] = [
  { key: "energy", label: "Energy", color: "hsl(185, 90%, 50%)" },
  { key: "food", label: "Food", color: "hsl(38, 95%, 55%)" },
  { key: "water", label: "Water", color: "hsl(210, 90%, 65%)" },
  { key: "education", label: "Education", color: "hsl(280, 70%, 65%)" },
  { key: "health", label: "Health", color: "hsl(140, 80%, 50%)" },
  { key: "biodiversity", label: "Biodiversity", color: "hsl(100, 70%, 50%)" },
];

interface ScenarioOverlayData {
  definition: ScenarioDefinition;
  timeline: SimulationYear[];
}

interface TrendsEngineProps {
  timeline: SimulationYear[];
  currentYear: number;
  scenarioOverlays?: ScenarioOverlayData[];
  customScenarioTimeline?: SimulationYear[] | null;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="panel-border rounded p-2 text-xs" style={{ minWidth: 150, background: "hsl(220, 22%, 7%)" }}>
      <div className="hud-text text-cyan mb-1">YEAR {label}</div>
      {payload.slice(0, 8).map((item, i) => (
        <div key={i} className="flex justify-between gap-3">
          <span className="hud-text truncate max-w-[100px]" style={{ color: item.color }}>{item.name}</span>
          <span className="hud-text text-foreground">{typeof item.value === "number" ? item.value.toFixed(1) : item.value}</span>
        </div>
      ))}
    </div>
  );
}

type FocusVital = keyof VitalSigns | "all";

export default function TrendsEngine({
  timeline,
  currentYear,
  scenarioOverlays = [],
  customScenarioTimeline,
}: TrendsEngineProps) {
  const [focusVital, setFocusVital] = useState<FocusVital>("all");

  // Build primary chart data (one row per year, base + all scenario values)
  const chartData = useMemo(() => {
    return timeline.map((yr) => {
      const row: Record<string, number> = {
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
      };

      // Inject scenario vital values
      for (const overlay of scenarioOverlays) {
        const syr = overlay.timeline.find((y) => y.year === yr.year);
        if (syr) {
          for (const { key } of VITALS_KEYS) {
            row[`${overlay.definition.id}_${key}`] = Math.round(syr.vitals[key] * 10) / 10;
          }
        }
      }

      // Custom scenario
      if (customScenarioTimeline) {
        const cyr = customScenarioTimeline.find((y) => y.year === yr.year);
        if (cyr) {
          for (const { key } of VITALS_KEYS) {
            row[`custom_${key}`] = Math.round(cyr.vitals[key] * 10) / 10;
          }
        }
      }

      return row;
    });
  }, [timeline, scenarioOverlays, customScenarioTimeline]);

  const latest = timeline[timeline.length - 1] || timeline[0];

  // Which vitals to show in chart
  const activeVitals = focusVital === "all" ? VITALS_KEYS : VITALS_KEYS.filter((v) => v.key === focusVital);

  const hasScenarios = scenarioOverlays.length > 0 || customScenarioTimeline;

  return (
    <div className="flex flex-col h-full space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h2 className="hud-text text-cyan text-sm">TRENDS ENGINE</h2>
          <p className="hud-text text-muted-foreground text-[0.6rem]">
            SIMULATION 2026–2050{hasScenarios ? " · SCENARIO COMPARISON ACTIVE" : ""}
          </p>
        </div>
        <div className="flex gap-3">
          <div className="text-right">
            <div className="hud-text text-[0.6rem] text-muted-foreground">CO₂ PPM</div>
            <div
              className="hud-text text-sm font-bold"
              style={{ color: (latest?.co2ppm || 424) > 420 ? "hsl(0, 80%, 55%)" : "hsl(140, 80%, 50%)" }}
            >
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

      {/* Vital filter pills */}
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setFocusVital("all")}
          className="hud-text text-[0.6rem] px-2 py-0.5 rounded transition-all"
          style={{
            background: focusVital === "all" ? "hsl(185, 90%, 50%, 0.2)" : "hsl(220, 20%, 12%)",
            border: `1px solid ${focusVital === "all" ? "hsl(185, 90%, 50%, 0.5)" : "hsl(185, 40%, 18%)"}`,
            color: focusVital === "all" ? "hsl(185, 90%, 60%)" : "hsl(185, 30%, 45%)",
          }}
        >
          ALL
        </button>
        {VITALS_KEYS.map((v) => (
          <button
            key={v.key}
            onClick={() => setFocusVital(v.key)}
            className="hud-text text-[0.6rem] px-2 py-0.5 rounded transition-all"
            style={{
              background: focusVital === v.key ? `${v.color.replace(")", ", 0.2)").replace("hsl(", "hsla(")}` : "hsl(220, 20%, 12%)",
              border: `1px solid ${focusVital === v.key ? v.color : "hsl(185, 40%, 18%)"}`,
              color: focusVital === v.key ? v.color : "hsl(185, 30%, 45%)",
            }}
          >
            {v.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Main vital signs chart */}
      <div className="flex-1 min-h-[180px]">
        <div className="hud-text text-muted-foreground text-[0.6rem] mb-1">
          VITAL SIGNS (% scale){hasScenarios && " — DASHED = SCENARIO TRAJECTORIES"}
        </div>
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

            {/* Base allocation lines */}
            {activeVitals.map((v) => (
              <Line
                key={`base_${v.key}`}
                type="monotone"
                dataKey={v.key}
                name={v.label}
                stroke={v.color}
                strokeWidth={1.5}
                dot={false}
                activeDot={{ r: 3, fill: v.color }}
              />
            ))}

            {/* Scenario overlay lines — dashed, colored by scenario */}
            {scenarioOverlays.map((overlay) =>
              activeVitals.map((v) => (
                <Line
                  key={`${overlay.definition.id}_${v.key}`}
                  type="monotone"
                  dataKey={`${overlay.definition.id}_${v.key}`}
                  name={`${overlay.definition.shortName} · ${v.label}`}
                  stroke={overlay.definition.color}
                  strokeWidth={1.5}
                  strokeDasharray="5 3"
                  dot={false}
                  activeDot={{ r: 3, fill: overlay.definition.color }}
                  opacity={0.8}
                />
              ))
            )}

            {/* Custom scenario overlay — amber dashed */}
            {customScenarioTimeline &&
              activeVitals.map((v) => (
                <Line
                  key={`custom_${v.key}`}
                  type="monotone"
                  dataKey={`custom_${v.key}`}
                  name={`Custom · ${v.label}`}
                  stroke="hsl(38, 95%, 60%)"
                  strokeWidth={1.5}
                  strokeDasharray="8 3"
                  dot={false}
                  activeDot={{ r: 3, fill: "hsl(38, 95%, 60%)" }}
                  opacity={0.9}
                />
              ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        {activeVitals.map((v) => (
          <div key={v.key} className="flex items-center gap-1">
            <div className="w-3 h-0.5 rounded" style={{ background: v.color }} />
            <span className="hud-text text-[0.6rem]" style={{ color: v.color }}>{v.label}</span>
          </div>
        ))}
        {scenarioOverlays.map((overlay) => (
          <div key={overlay.definition.id} className="flex items-center gap-1">
            <div
              className="w-5 h-0.5 rounded"
              style={{
                background: `repeating-linear-gradient(90deg, ${overlay.definition.color} 0, ${overlay.definition.color} 4px, transparent 4px, transparent 7px)`,
              }}
            />
            <span className="hud-text text-[0.6rem]" style={{ color: overlay.definition.color }}>
              {overlay.definition.shortName}
            </span>
          </div>
        ))}
        {customScenarioTimeline && (
          <div className="flex items-center gap-1">
            <div
              className="w-5 h-0.5 rounded"
              style={{
                background: `repeating-linear-gradient(90deg, hsl(38,95%,60%) 0, hsl(38,95%,60%) 6px, transparent 6px, transparent 9px)`,
              }}
            />
            <span className="hud-text text-[0.6rem] text-amber">Custom Theory</span>
          </div>
        )}
      </div>

      {/* Scenario breakthrough markers */}
      {scenarioOverlays.length > 0 && (
        <div
          className="rounded p-2 space-y-1"
          style={{ background: "hsl(220, 22%, 7%)", border: "1px solid hsl(185, 40%, 12%)" }}
        >
          <div className="hud-text text-[0.58rem] text-muted-foreground">BREAKTHROUGH TIMELINE</div>
          <div className="flex flex-wrap gap-1.5">
            {scenarioOverlays.flatMap((overlay) =>
              overlay.definition.breakthroughs.map((bt) => {
                const deployed = currentYear >= bt.year;
                return (
                  <span
                    key={`${overlay.definition.id}_${bt.year}`}
                    className="hud-text text-[0.55rem] px-1.5 py-0.5 rounded"
                    style={{
                      background: deployed
                        ? overlay.definition.color.replace(")", ", 0.12)").replace("hsl(", "hsla(")
                        : "hsl(220, 20%, 12%)",
                      border: `1px solid ${deployed ? overlay.definition.color.replace(")", ", 0.4)").replace("hsl(", "hsla(") : "hsl(185, 40%, 16%)"}`,
                      color: deployed ? overlay.definition.color : "hsl(185, 30%, 40%)",
                    }}
                  >
                    {bt.year} {bt.shortLabel}
                  </span>
                );
              })
            )}
          </div>
        </div>
      )}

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
              <Line type="monotone" dataKey="co2ppm" name="CO₂ ppm" stroke="hsl(0, 80%, 55%)" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="hdi" name="HDI ×100" stroke="hsl(185, 90%, 65%)" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="ephemeral" name="Ephemeral" stroke="hsl(38, 95%, 65%)" strokeWidth={1} strokeDasharray="4 2" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
