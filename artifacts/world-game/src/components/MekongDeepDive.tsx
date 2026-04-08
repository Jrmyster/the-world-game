/**
 * RiverDeepDive (MekongDeepDive.tsx) — Template-driven local deep-dive view.
 *
 * Uses a RiverTemplate for all data — defaults to the Mekong preset.
 * Users can switch to any built-in preset or a custom river via the
 * TEMPLATE button in the header, which opens TemplateSelector.
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { ArrowLeft, Droplets, Wheat, Filter, Globe, BookOpen, Languages, Settings2 } from "lucide-react";
import MekongMap from "@/components/MekongMap";
import TemplateSelector from "@/components/TemplateSelector";
import {
  MEKONG_TEMPLATE,
  getTemplateStationReadings,
  getTemplateWaterBodyState,
  getTemplateHydrograph,
  correlateYield,
  type RiverTemplate,
  type GenericStationReading,
  type LocalCommunity,
} from "@/data/riverTemplates";
import { KH } from "@/data/mekongData";

// ── River Health Gauge ────────────────────────────────────────────────────────
function RiverHealthGauge({ reading, bilingual }: { reading: GenericStationReading; bilingual: boolean }) {
  const fillPct = Math.min(100, (reading.currentLevel / reading.station.dangerLevel) * 100);
  const alertPct = (reading.station.alertLevel / reading.station.dangerLevel) * 100;
  const displayName = bilingual && reading.station.nameKh ? reading.station.nameKh : reading.station.name;

  return (
    <div className="rounded-lg p-2.5 flex flex-col gap-1.5"
      style={{ background: "hsl(220, 20%, 9%)", border: `1px solid ${reading.riskColor}33` }}>
      <div className="flex items-center justify-between">
        <span className="hud-text text-[0.65rem] font-bold" style={{ color: reading.riskColor }}>
          {displayName.toUpperCase()}
        </span>
        <span className="hud-text text-[0.5rem] px-1 py-0.5 rounded"
          style={{ background: `${reading.riskColor}22`, color: reading.riskColor }}>
          {reading.riskLabel}
        </span>
      </div>

      <div>
        <div className="flex justify-between items-center mb-0.5">
          <span className="hud-text text-[0.55rem] text-muted-foreground">
            {bilingual ? KH.waterLevel : "WATER LEVEL"}
          </span>
          <span className="hud-text text-sm font-bold" style={{ color: reading.riskColor }}>
            {reading.currentLevel.toFixed(1)}<span className="text-[0.6rem] ml-0.5">m</span>
          </span>
        </div>
        <div className="relative h-3 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
          <div className="absolute top-0 bottom-0 w-px z-10"
            style={{ left: `${alertPct}%`, background: "hsl(38, 95%, 55%)", opacity: 0.8 }} />
          <motion.div className="absolute left-0 top-0 h-full rounded-full"
            style={{ background: reading.riskColor, opacity: 0.85 }}
            initial={{ width: 0 }}
            animate={{ width: `${fillPct}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }} />
        </div>
        <div className="flex justify-between mt-0.5">
          <span className="hud-text text-[0.48rem] text-muted-foreground">0m</span>
          <span className="hud-text text-[0.48rem]" style={{ color: "hsl(38, 95%, 55%)" }}>
            ALERT {reading.station.alertLevel}m
          </span>
          <span className="hud-text text-[0.48rem] text-muted-foreground">MAX {reading.station.dangerLevel}m</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1">
        {[
          { label: bilingual ? KH.floodRisk : "FLOOD RISK", pct: reading.floodRiskPct, color: "hsl(0, 80%, 55%)" },
          { label: bilingual ? KH.droughtRisk : "DROUGHT", pct: reading.droughtRiskPct, color: "hsl(38, 95%, 55%)" },
        ].map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between">
              <span className="hud-text text-[0.48rem] text-muted-foreground">{bar.label}</span>
              <span className="hud-text text-[0.5rem]" style={{ color: bar.color }}>{bar.pct}%</span>
            </div>
            <div className="h-1 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
              <motion.div className="h-full rounded-full" style={{ background: bar.color }}
                initial={{ width: 0 }}
                animate={{ width: `${bar.pct}%` }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }} />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1">
        <span className="hud-text text-[0.5rem] text-muted-foreground">TREND:</span>
        <span className="hud-text text-[0.55rem]" style={{
          color: reading.trend === "rising" ? "hsl(0, 70%, 60%)"
            : reading.trend === "falling" ? "hsl(140, 70%, 55%)"
            : "hsl(185, 40%, 55%)",
        }}>
          {reading.trend === "rising" ? "▲ RISING" : reading.trend === "falling" ? "▼ FALLING" : "▬ STABLE"}
        </span>
      </div>
    </div>
  );
}

// ── Local Community Stats ──────────────────────────────────────────────────────
function LocalCommunityStats({ community, templateId, bioSandApplied, bilingual }: {
  community: LocalCommunity; templateId: string; bioSandApplied: boolean; bilingual: boolean;
}) {
  const potableWater = community.potableWaterPct + (bioSandApplied ? 8 : 0);
  const illness = Math.max(0, community.waterborneIllnessPct - (bioSandApplied ? 12 : 0));

  const isMekong = templateId === "mekong";
  const communityName = bilingual && isMekong ? KH.kampongChhnang : community.name;

  const rows = [
    { en: "Potable Water Access", kh: KH.waterAccess, value: `${potableWater.toFixed(0)}%`, color: bioSandApplied ? "hsl(140, 80%, 55%)" : "hsl(38, 95%, 55%)", delta: bioSandApplied ? "+8%" : null },
    { en: "Waterborne Illness",   kh: "ជំងឺពីទឹក",     value: `${illness.toFixed(1)}%`,    color: bioSandApplied ? "hsl(140, 80%, 55%)" : "hsl(0, 75%, 55%)",  delta: bioSandApplied ? "-12%" : null },
    { en: "Local Literacy",       kh: KH.literacy,      value: `${community.literacyPct}%`,       color: "hsl(270, 70%, 65%)"  },
    { en: "School Attendance",    kh: "ការចូលរៀន",       value: `${community.schoolAttendancePct}%`, color: "hsl(38, 80%, 55%)" },
  ];

  return (
    <div className="rounded-lg p-2.5 space-y-1.5"
      style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(38, 95%, 20%)" }}>
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-2 h-2 rounded-full" style={{ background: "hsl(38, 95%, 55%)" }} />
        <span className="hud-text text-[0.65rem] font-bold" style={{ color: "hsl(38, 95%, 65%)" }}>
          {communityName.toUpperCase()}
        </span>
      </div>
      {rows.map((row) => (
        <div key={row.en} className="flex items-center justify-between gap-2">
          <span className="hud-text text-[0.55rem] text-muted-foreground flex-1">
            {bilingual && isMekong ? row.kh : row.en}
          </span>
          <div className="flex items-center gap-1.5">
            {row.delta && (
              <span className="hud-text text-[0.5rem] px-1 rounded"
                style={{ background: "hsl(140, 70%, 8%)", color: "hsl(140, 80%, 55%)", border: "1px solid hsl(140, 70%, 20%)" }}>
                {row.delta}
              </span>
            )}
            <span className="hud-text text-[0.65rem] font-bold" style={{ color: row.color }}>{row.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Bio-Sand Filter Button ─────────────────────────────────────────────────────
function FilterButton({ applied, onApply, bilingual, templateId }: {
  applied: boolean; onApply: () => void; bilingual: boolean; templateId: string;
}) {
  const isMekong = templateId === "mekong";
  return (
    <motion.button
      onClick={applied ? undefined : onApply}
      whileTap={applied ? {} : { scale: 0.96 }}
      className="w-full rounded-lg p-3 flex items-center gap-3 transition-all duration-500"
      style={{
        background: applied ? "hsl(140, 70%, 7%)" : "hsl(185, 90%, 50%, 0.08)",
        border: applied ? "1px solid hsl(140, 70%, 28%)" : "1px solid hsl(185, 90%, 50%, 0.3)",
        cursor: applied ? "default" : "pointer",
        minHeight: 52,
      }}
    >
      <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
        style={{
          background: applied ? "hsl(140, 70%, 14%)" : "hsl(185, 90%, 50%, 0.12)",
          border: applied ? "1px solid hsl(140, 70%, 35%)" : "1px solid hsl(185, 90%, 50%, 0.4)",
        }}>
        <Filter size={14} style={{ color: applied ? "hsl(140, 80%, 55%)" : "hsl(185, 90%, 60%)" }} />
      </div>
      <div className="flex-1 text-left">
        <div className="hud-text text-[0.65rem] font-bold"
          style={{ color: applied ? "hsl(140, 80%, 65%)" : "hsl(185, 90%, 65%)" }}>
          {applied
            ? (bilingual && isMekong ? `${KH.applied} — ${KH.bioSandFilter}` : "BIO-SAND FILTERS DEPLOYED")
            : (bilingual && isMekong ? KH.bioSandFilter : "IMPLEMENT BIO-SAND WATER FILTERS")}
        </div>
        <div className="hud-text text-[0.52rem]" style={{ color: "hsl(185, 30%, 50%)" }}>
          {applied
            ? "+8% potable water · -12% illness · ACTIVE"
            : "Deploy community bio-sand filtration → +8% water access, -12% illness"}
        </div>
      </div>
      {applied && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
          style={{ background: "hsl(140, 70%, 14%)" }}>
          <span style={{ color: "hsl(140, 80%, 55%)", fontSize: 12 }}>✓</span>
        </motion.div>
      )}
    </motion.button>
  );
}

// ── Hydrograph tooltip ─────────────────────────────────────────────────────────
function HydroTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded p-2" style={{ background: "hsl(220, 22%, 8%)", border: "1px solid hsl(185, 40%, 18%)" }}>
      <div className="hud-text text-cyan text-[0.62rem] mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-4">
          <span className="hud-text text-[0.58rem]" style={{ color: p.color }}>{p.name}</span>
          <span className="hud-text text-[0.58rem] text-foreground">{typeof p.value === "number" ? p.value.toFixed(1) : p.value}m</span>
        </div>
      ))}
    </div>
  );
}

// ── Hydrograph area colours ────────────────────────────────────────────────────
const STATION_COLORS = [
  "hsl(0, 75%, 55%)", "hsl(38, 95%, 55%)", "hsl(185, 90%, 55%)", "hsl(270, 70%, 65%)"
];

// ── Main Component ─────────────────────────────────────────────────────────────
interface Props {
  currentYear: number;
  onBack: () => void;
}

export default function MekongDeepDive({ currentYear, onBack }: Props) {
  const [template, setTemplate] = useState<RiverTemplate>(MEKONG_TEMPLATE);
  const [bilingual, setBilingual] = useState(false);
  const [bioSandApplied, setBioSandApplied] = useState(false);
  const [selectedStation, setSelectedStation] = useState<string | null>(null);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);

  // Reset filter when template changes
  function handleTemplateChange(t: RiverTemplate) {
    setTemplate(t);
    setBioSandApplied(false);
    setSelectedStation(null);
    if (t.id !== "mekong") setBilingual(false);
  }

  const yearOffset = currentYear - 2026;
  const month = 4; // April

  const readings = useMemo(
    () => getTemplateStationReadings(template, month, yearOffset),
    [template, month, yearOffset]
  );
  const waterBodyState = useMemo(
    () => getTemplateWaterBodyState(template, month, yearOffset),
    [template, month, yearOffset]
  );
  const hydroData = useMemo(
    () => getTemplateHydrograph(template, yearOffset),
    [template, yearOffset]
  );

  // Downstream station for yield correlation
  const downstreamReading = readings[readings.length - 1];
  const yieldData = useMemo(() => downstreamReading
    ? correlateYield(downstreamReading.currentLevel, downstreamReading.station, waterBodyState, bioSandApplied)
    : null,
    [downstreamReading, waterBodyState, bioSandApplied]
  );

  const overallRiskColor = readings.some((r) => r.riskLevel === "critical") ? "hsl(0, 80%, 55%)"
    : readings.some((r) => r.riskLevel === "high") ? "hsl(15, 85%, 55%)"
    : readings.some((r) => r.riskLevel === "moderate") ? "hsl(38, 95%, 55%)"
    : "hsl(140, 80%, 50%)";

  const isMekong = template.id === "mekong";

  return (
    <>
      <AnimatePresence>
        {showTemplateSelector && (
          <TemplateSelector
            current={template}
            onSelect={handleTemplateChange}
            onClose={() => setShowTemplateSelector(false)}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 1.02, y: -12 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="flex flex-col gap-2 h-full"
      >
        {/* Deep-Dive Header */}
        <div className="panel-border rounded-lg p-2.5 flex items-center justify-between gap-3 flex-wrap shrink-0"
          style={{ borderColor: overallRiskColor + "55" }}>
          <div className="flex items-center gap-3">
            <button onClick={onBack}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded transition-all"
              style={{ background: "hsl(220, 20%, 12%)", border: "1px solid hsl(185, 40%, 18%)", color: "hsl(185, 40%, 55%)", minHeight: 36 }}>
              <ArrowLeft size={12} />
              <span className="hud-text text-[0.58rem]">
                {bilingual && isMekong ? KH.backToGlobal : "GLOBAL VIEW"}
              </span>
            </button>

            <div>
              <div className="flex items-center gap-2">
                <Globe size={13} style={{ color: overallRiskColor }} />
                <h2 className="hud-text text-sm font-bold" style={{ color: overallRiskColor }}>
                  {bilingual && isMekong ? `${KH.mekongRiver} — ${KH.deepDive}` : `${template.riverName.toUpperCase()} — DEEP DIVE`}
                </h2>
              </div>
              <p className="hud-text text-[0.55rem] text-muted-foreground">
                {template.country.toUpperCase()} · YEAR {currentYear} · {template.stations.length} GAUGE STATIONS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Template switcher */}
            <button
              onClick={() => setShowTemplateSelector(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded transition-all"
              style={{
                background: "hsl(220, 20%, 12%)",
                border: "1px solid hsl(185, 40%, 18%)",
                color: "hsl(185, 40%, 55%)",
                minHeight: 36,
              }}
            >
              <Settings2 size={11} />
              <span className="hud-text text-[0.58rem]">TEMPLATE</span>
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{
                background: template.id === "mekong" ? "hsl(185, 90%, 55%)"
                  : template.id === "nile" ? "hsl(38, 90%, 55%)"
                  : template.id === "ganges" ? "hsl(270, 70%, 60%)"
                  : template.id === "amazon" ? "hsl(140, 80%, 50%)"
                  : template.id === "rhine" ? "hsl(210, 80%, 55%)"
                  : "hsl(0, 70%, 60%)"
              }} />
            </button>

            {/* Bilingual toggle — only meaningful for Mekong */}
            {isMekong && (
              <button
                onClick={() => setBilingual((b) => !b)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded transition-all"
                style={{
                  background: bilingual ? "hsl(270, 60%, 9%)" : "hsl(220, 20%, 12%)",
                  border: bilingual ? "1px solid hsl(270, 60%, 30%)" : "1px solid hsl(185, 40%, 18%)",
                  color: bilingual ? "hsl(270, 70%, 65%)" : "hsl(185, 30%, 50%)",
                  minHeight: 36,
                }}
              >
                <Languages size={11} />
                <span className="hud-text text-[0.58rem]">EN | ខ្មែរ</span>
              </button>
            )}

            {/* River health badge */}
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded"
              style={{ background: `${overallRiskColor}15`, border: `1px solid ${overallRiskColor}44` }}>
              <Droplets size={12} style={{ color: overallRiskColor }} />
              <span className="hud-text text-[0.6rem] font-bold" style={{ color: overallRiskColor }}>
                {bilingual && isMekong ? KH.riverHealth : "RIVER HEALTH"}:&nbsp;
                {readings.every((r) => ["optimal","low_risk"].includes(r.riskLevel)) ? "GOOD" : "MONITOR"}
              </span>
            </div>
          </div>
        </div>

        {/* 3-column grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_280px_280px] gap-2 min-h-0 overflow-y-auto lg:overflow-hidden" style={{ scrollbarWidth: "none" }}>

          {/* ── Map + Hydrograph ──────────────────────────── */}
          <div className="flex flex-col gap-2 min-h-0">
            <div className="panel-border rounded-lg overflow-hidden shrink-0">
              <div className="px-2.5 py-1.5 border-b border-border flex items-center justify-between">
                <span className="hud-text text-cyan text-[0.62rem]">
                  {bilingual && isMekong ? `${KH.mekongRiver} — ${KH.tonleSap}` : `${template.riverName.toUpperCase()} BASIN`}
                </span>
                {waterBodyState && template.waterBody && (
                  <span className="hud-text text-[0.55rem] text-muted-foreground">
                    {template.waterBody.name.split(" ").slice(0,2).join(" ")}: {Math.round(waterBodyState.areaKm2).toLocaleString()} km²
                  </span>
                )}
              </div>
              <MekongMap
                template={template}
                stations={readings}
                waterBodyState={waterBodyState}
                bilingualMode={bilingual && isMekong}
                onStationClick={setSelectedStation}
                selectedStation={selectedStation}
              />
            </div>

            {/* Hydrograph */}
            <div className="panel-border rounded-lg p-2.5 flex-1 flex flex-col min-h-0" style={{ minHeight: 200 }}>
              <div className="flex items-center justify-between mb-1.5 shrink-0">
                <span className="hud-text text-cyan text-[0.6rem]">ANNUAL HYDROGRAPH — {currentYear}</span>
                <div className="flex flex-wrap gap-2">
                  {template.stations.map((st, i) => (
                    <div key={st.id} className="flex items-center gap-1">
                      <div className="w-3 h-0.5 rounded-full" style={{ background: STATION_COLORS[i % 4] }} />
                      <span className="hud-text text-[0.5rem]" style={{ color: STATION_COLORS[i % 4] }}>{st.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hydroData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                    <CartesianGrid stroke="hsl(185, 20%, 12%)" strokeDasharray="3 2" />
                    <XAxis dataKey="month" tick={{ fill: "hsl(185, 30%, 45%)", fontSize: 8, fontFamily: "monospace" }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fill: "hsl(185, 30%, 45%)", fontSize: 8, fontFamily: "monospace" }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}m`} />
                    <Tooltip content={<HydroTooltip />} />
                    <ReferenceLine x="Apr" stroke="hsl(270, 70%, 65%)" strokeWidth={1.5} strokeDasharray="4 2"
                      label={{ value: "NOW", fill: "hsl(270, 70%, 65%)", fontSize: 7, fontFamily: "monospace" }} />
                    {template.stations.map((st, i) => (
                      <Area key={st.id} dataKey={st.id} name={st.name}
                        stroke={STATION_COLORS[i % 4]}
                        fill={`${STATION_COLORS[i % 4].replace("hsl", "hsla").replace(")", ", 0.08)")}`}
                        strokeWidth={1.5} dot={false} />
                    ))}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* ── Station Gauges + Yield ────────────────────── */}
          <div className="flex flex-col gap-2 overflow-y-auto min-h-0" style={{ scrollbarWidth: "none" }}>
            <div className="panel-border rounded-lg p-2.5 shrink-0">
              <h3 className="hud-text text-cyan text-[0.62rem] mb-2">
                {bilingual && isMekong ? KH.riverHealth : "GAUGE STATION READINGS"}
              </h3>
              <div className="space-y-2">
                {readings.map((r) => <RiverHealthGauge key={r.station.id} reading={r} bilingual={bilingual && isMekong} />)}
              </div>
            </div>

            {/* Yield simulation */}
            {yieldData && (
              <div className="panel-border rounded-lg p-2.5 shrink-0">
                <div className="flex items-center gap-1.5 mb-2">
                  <Wheat size={11} className="text-amber" />
                  <h3 className="hud-text text-amber text-[0.62rem]">
                    {bilingual && isMekong ? KH.riceProduction : `${template.primaryCrop.toUpperCase()} YIELD SIMULATION`}
                  </h3>
                </div>
                {[
                  { label: "Primary Crop Yield",  value: yieldData.primaryPct,   color: "hsl(185, 90%, 55%)" },
                  { label: "Secondary / Flood",    value: yieldData.secondaryPct, color: "hsl(38, 95%, 55%)"  },
                  { label: "Overall Food Security",value: yieldData.overallPct,   color: "hsl(270, 70%, 65%)" },
                ].map((item) => (
                  <div key={item.label} className="mb-1.5">
                    <div className="flex justify-between mb-0.5">
                      <span className="hud-text text-[0.55rem] text-muted-foreground">{item.label}</span>
                      <span className="hud-text text-[0.6rem] font-bold" style={{ color: item.color }}>
                        {item.value.toFixed(0)}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
                      <motion.div className="h-full rounded-full" style={{ background: item.color }}
                        initial={{ width: 0 }} animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }} />
                    </div>
                  </div>
                ))}
                <div className="mt-2 p-1.5 rounded"
                  style={{ background: "hsl(220, 20%, 12%)", border: "1px solid hsl(185, 40%, 14%)" }}>
                  <span className="hud-text text-[0.52rem] text-muted-foreground">KEY RISK: </span>
                  <span className="hud-text text-[0.55rem]" style={{ color: "hsl(38, 95%, 60%)" }}>
                    {yieldData.riskNote}
                  </span>
                </div>
              </div>
            )}

            {/* Water body status */}
            {waterBodyState && template.waterBody && (
              <div className="panel-border rounded-lg p-2.5 shrink-0">
                <h3 className="hud-text text-[0.6rem] mb-2" style={{ color: "hsl(210, 80%, 65%)" }}>
                  {bilingual && isMekong ? KH.tonleSap : template.waterBody.name.toUpperCase()}
                </h3>
                {[
                  { label: "Surface Area",  value: `${Math.round(waterBodyState.areaKm2).toLocaleString()} km²`, color: "hsl(210, 80%, 55%)" },
                  { label: "Est. Depth",    value: `${waterBodyState.depthM}m`,                                 color: "hsl(185, 90%, 55%)" },
                  { label: "Fish Biomass",  value: `${waterBodyState.fishBiomass}%`,                            color: "hsl(140, 80%, 50%)" },
                  { label: "Flood Extent",  value: `${waterBodyState.floodExtentPct}% of peak`,                 color: "hsl(38, 90%, 55%)" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center py-0.5">
                    <span className="hud-text text-[0.55rem] text-muted-foreground">{item.label}</span>
                    <span className="hud-text text-[0.62rem]" style={{ color: item.color }}>{item.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Local Stats + Intervention ────────────────── */}
          <div className="flex flex-col gap-2 overflow-y-auto min-h-0" style={{ scrollbarWidth: "none" }}>
            {template.localCommunity ? (
              <LocalCommunityStats community={template.localCommunity} templateId={template.id} bioSandApplied={bioSandApplied} bilingual={bilingual} />
            ) : (
              <div className="panel-border rounded-lg p-3 shrink-0">
                <p className="hud-text text-[0.58rem] text-muted-foreground text-center">
                  No local community configured for this template.<br />
                  Add one via the TEMPLATE editor to track local water, health, and education metrics.
                </p>
              </div>
            )}

            {isMekong && template.localCommunity && (
              <div className="panel-border rounded-lg p-2.5 shrink-0">
                <div className="flex items-center gap-1.5 mb-2">
                  <BookOpen size={11} style={{ color: "hsl(270, 70%, 65%)" }} />
                  <h3 className="hud-text text-[0.6rem]" style={{ color: "hsl(270, 70%, 65%)" }}>SCHOOL CONNECT LINK</h3>
                </div>
                <div className="p-2 rounded text-center"
                  style={{ background: "hsl(270, 60%, 7%)", border: "1px solid hsl(270, 60%, 22%)" }}>
                  <div className="hud-text text-[0.55rem]" style={{ color: "hsl(270, 40%, 55%)" }}>LOCAL LITERACY RATE</div>
                  <div className="hud-text text-2xl font-bold" style={{ color: "hsl(270, 70%, 70%)" }}>
                    {template.localCommunity.literacyPct}%
                  </div>
                  <div className="hud-text text-[0.52rem] text-muted-foreground mt-0.5">
                    {bilingual ? `${KH.kampongChhnang} Province` : "Kampong Chhnang Province"}
                  </div>
                  <div className="hud-text text-[0.5rem] mt-1.5" style={{ color: "hsl(270, 40%, 50%)" }}>
                    Clean water → fewer sick days → better school attendance
                  </div>
                </div>
              </div>
            )}

            <div className="panel-border rounded-lg p-2.5 shrink-0">
              <h3 className="hud-text text-[0.6rem] text-cyan mb-2">
                {bilingual && isMekong ? KH.intervention : "DIY POLICY INTERVENTION"}
              </h3>
              <FilterButton
                applied={bioSandApplied}
                onApply={() => setBioSandApplied(true)}
                bilingual={bilingual}
                templateId={template.id}
              />
              {bioSandApplied && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  className="mt-2 p-2 rounded"
                  style={{ background: "hsl(140, 70%, 6%)", border: "1px solid hsl(140, 70%, 20%)" }}>
                  <p className="hud-text text-[0.55rem]" style={{ color: "hsl(140, 70%, 55%)" }}>
                    IMPACT: +8% potable water access · -12% waterborne illness
                    · reduced absenteeism · crop yield +5% via improved irrigation quality
                  </p>
                </motion.div>
              )}
            </div>

            {/* Template info + data source */}
            <div className="panel-border rounded-lg p-2 shrink-0">
              <p className="hud-text text-[0.5rem] text-muted-foreground leading-relaxed">
                <span className="text-foreground">TEMPLATE: </span>
                {template.riverName} — {template.country}<br />
                {template.description}<br />
                {template.notes && <><span style={{ color: "hsl(38, 80%, 55%)" }}>{template.notes}</span><br /></>}
                SIMULATION: Sinusoidal seasonal model · Peak month {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][template.wetPeakMonth - 1]}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
