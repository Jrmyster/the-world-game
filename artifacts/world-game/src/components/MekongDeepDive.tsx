/**
 * MekongDeepDive — Local deep-dive view for the Mekong River Basin / Cambodia.
 * Displays MRC-style river gauges, Tonle Sap state, rice production correlation,
 * Kampong Chhnang local stats, and policy interventions.
 * Supports bilingual display (English / Khmer).
 */

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { ArrowLeft, Droplets, Wheat, Filter, Globe, BookOpen, Languages } from "lucide-react";
import MekongMap from "@/components/MekongMap";
import {
  getStationReadings, getTonleSapState, correlateRiceProduction,
  getAnnualHydrograph, KAMPONG_CHHNANG_BASELINE, KH,
  type StationReading,
} from "@/data/mekongData";

// ── River Health Gauge ────────────────────────────────────────────────────────
function RiverHealthGauge({ reading }: { reading: StationReading }) {
  const fillPct = Math.min(100, (reading.currentLevel / reading.station.dangerLevel) * 100);
  const alertPct = (reading.station.alertLevel / reading.station.dangerLevel) * 100;

  return (
    <div
      className="rounded-lg p-2.5 flex flex-col gap-1.5"
      style={{ background: "hsl(220, 20%, 9%)", border: `1px solid ${reading.riskColor}33` }}
    >
      {/* Station name */}
      <div className="flex items-center justify-between">
        <span className="hud-text text-[0.65rem] font-bold" style={{ color: reading.riskColor }}>
          {reading.station.name.toUpperCase()}
        </span>
        <span
          className="hud-text text-[0.5rem] px-1 py-0.5 rounded"
          style={{ background: `${reading.riskColor}22`, color: reading.riskColor }}
        >
          {reading.riskLabel}
        </span>
      </div>

      {/* Level gauge bar */}
      <div>
        <div className="flex justify-between items-center mb-0.5">
          <span className="hud-text text-[0.55rem] text-muted-foreground">WATER LEVEL</span>
          <span className="hud-text text-sm font-bold" style={{ color: reading.riskColor }}>
            {reading.currentLevel.toFixed(1)}<span className="text-[0.6rem] ml-0.5">m</span>
          </span>
        </div>
        <div className="relative h-3 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
          {/* Alert threshold marker */}
          <div
            className="absolute top-0 bottom-0 w-px"
            style={{ left: `${alertPct}%`, background: "hsl(38, 95%, 55%)", opacity: 0.8, zIndex: 2 }}
          />
          {/* Fill */}
          <motion.div
            className="absolute left-0 top-0 h-full rounded-full"
            style={{ background: reading.riskColor, opacity: 0.85 }}
            initial={{ width: 0 }}
            animate={{ width: `${fillPct}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between mt-0.5">
          <span className="hud-text text-[0.48rem] text-muted-foreground">0m</span>
          <span className="hud-text text-[0.48rem]" style={{ color: "hsl(38, 95%, 55%)" }}>
            ALERT {reading.station.alertLevel}m
          </span>
          <span className="hud-text text-[0.48rem] text-muted-foreground">
            MAX {reading.station.dangerLevel}m
          </span>
        </div>
      </div>

      {/* Risk bars */}
      <div className="grid grid-cols-2 gap-1">
        {[
          { label: "FLOOD RISK", pct: reading.floodRiskPct,   color: "hsl(0, 80%, 55%)" },
          { label: "DROUGHT",    pct: reading.droughtRiskPct, color: "hsl(38, 95%, 55%)" },
        ].map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between">
              <span className="hud-text text-[0.48rem] text-muted-foreground">{bar.label}</span>
              <span className="hud-text text-[0.5rem]" style={{ color: bar.color }}>{bar.pct}%</span>
            </div>
            <div className="h-1 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: bar.color }}
                initial={{ width: 0 }}
                animate={{ width: `${bar.pct}%` }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Trend */}
      <div className="flex items-center gap-1">
        <span className="hud-text text-[0.5rem] text-muted-foreground">TREND:</span>
        <span
          className="hud-text text-[0.55rem]"
          style={{
            color: reading.trend === "rising" ? "hsl(0, 70%, 60%)"
              : reading.trend === "falling" ? "hsl(140, 70%, 55%)"
              : "hsl(185, 40%, 55%)",
          }}
        >
          {reading.trend === "rising" ? "▲ RISING" : reading.trend === "falling" ? "▼ FALLING" : "▬ STABLE"}
        </span>
      </div>
    </div>
  );
}

// ── Kampong Chhnang Local Stats ───────────────────────────────────────────────
interface LocalStatsProps {
  bioSandApplied: boolean;
  bilingual: boolean;
}

function KampongChhnangStats({ bioSandApplied, bilingual }: LocalStatsProps) {
  const stats = {
    ...KAMPONG_CHHNANG_BASELINE,
    potableWaterPct: KAMPONG_CHHNANG_BASELINE.potableWaterPct + (bioSandApplied ? 8 : 0),
    waterborneIllnessPct: KAMPONG_CHHNANG_BASELINE.waterborneIllnessPct - (bioSandApplied ? 12 : 0),
  };

  const rows = [
    { en: "Water Level (Tonle Sap R.)", kh: KH.waterLevel,   value: `${stats.waterLevelM.toFixed(1)}m`, color: "hsl(185, 90%, 55%)" },
    { en: "Estimated Soil Moisture",    kh: KH.soilMoisture,  value: `${stats.soilMoisturePct}%`,        color: "hsl(140, 70%, 55%)" },
    { en: "Local Literacy",             kh: KH.literacy,      value: `${stats.literacyPct}%`,            color: "hsl(270, 70%, 65%)" },
    { en: "Potable Water Access",       kh: KH.waterAccess,   value: `${stats.potableWaterPct}%`, color: bioSandApplied ? "hsl(140, 80%, 55%)" : "hsl(38, 95%, 55%)", delta: bioSandApplied ? "+8%" : null },
    { en: "Waterborne Illness",         kh: "ជំងឺពីទឹក",      value: `${Math.max(0, stats.waterborneIllnessPct).toFixed(1)}%`, color: bioSandApplied ? "hsl(140, 80%, 55%)" : "hsl(0, 75%, 55%)", delta: bioSandApplied ? "-12%" : null },
    { en: "School Attendance",          kh: "ការចូលរៀន",       value: `${stats.schoolAttendancePct}%`,   color: "hsl(38, 80%, 55%)" },
  ];

  return (
    <div className="rounded-lg p-2.5 space-y-1.5" style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(38, 95%, 20%)" }}>
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-2 h-2 rounded-full" style={{ background: "hsl(38, 95%, 55%)" }} />
        <span className="hud-text text-[0.65rem] font-bold" style={{ color: "hsl(38, 95%, 65%)" }}>
          {bilingual ? `${KH.kampongChhnang} / Kampong Chhnang` : "KAMPONG CHHNANG"}
        </span>
      </div>
      {rows.map((row) => (
        <div key={row.en} className="flex items-center justify-between gap-2">
          <span className="hud-text text-[0.55rem] text-muted-foreground flex-1">
            {bilingual ? row.kh : row.en}
            {bilingual && <span className="ml-1 opacity-50 text-[0.48rem]">{row.en}</span>}
          </span>
          <div className="flex items-center gap-1.5">
            {row.delta && (
              <span
                className="hud-text text-[0.5rem] px-1 rounded"
                style={{ background: "hsl(140, 70%, 8%)", color: "hsl(140, 80%, 55%)", border: "1px solid hsl(140, 70%, 20%)" }}
              >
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

// ── Bio-Sand Filter Intervention ──────────────────────────────────────────────
function BiologicalFilterButton({ applied, onApply, bilingual }: {
  applied: boolean; onApply: () => void; bilingual: boolean;
}) {
  return (
    <motion.button
      onClick={applied ? undefined : onApply}
      whileTap={applied ? {} : { scale: 0.96 }}
      className="w-full rounded-lg p-3 flex items-center gap-3 transition-all duration-500"
      style={{
        background: applied ? "hsl(140, 70%, 7%)" : "hsl(185, 90%, 50%, 0.08)",
        border: applied ? "1px solid hsl(140, 70%, 28%)" : "1px solid hsl(185, 90%, 50%, 0.3)",
        cursor: applied ? "default" : "pointer",
        minHeight: 56,
      }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
        style={{
          background: applied ? "hsl(140, 70%, 14%)" : "hsl(185, 90%, 50%, 0.12)",
          border: applied ? "1px solid hsl(140, 70%, 35%)" : "1px solid hsl(185, 90%, 50%, 0.4)",
        }}
      >
        <Filter size={16} style={{ color: applied ? "hsl(140, 80%, 55%)" : "hsl(185, 90%, 60%)" }} />
      </div>
      <div className="flex-1 text-left">
        <div className="hud-text text-[0.68rem] font-bold" style={{ color: applied ? "hsl(140, 80%, 65%)" : "hsl(185, 90%, 65%)" }}>
          {applied
            ? (bilingual ? `${KH.applied} — ${KH.bioSandFilter}` : "BIO-SAND FILTERS DEPLOYED")
            : (bilingual ? KH.bioSandFilter : "IMPLEMENT BIO-SAND WATER FILTERS")}
        </div>
        <div className="hud-text text-[0.55rem]" style={{ color: "hsl(185, 30%, 50%)" }}>
          {applied
            ? "+8% potable water access · -12% waterborne illness · ACTIVE"
            : "Deploy community bio-sand filtration → +8% potable water, -12% illness"}
        </div>
      </div>
      {applied && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
          style={{ background: "hsl(140, 70%, 14%)" }}
        >
          <span style={{ color: "hsl(140, 80%, 55%)", fontSize: 14 }}>✓</span>
        </motion.div>
      )}
    </motion.button>
  );
}

// ── Custom tooltip for hydrograph ─────────────────────────────────────────────
function HydroTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded p-2" style={{ background: "hsl(220, 22%, 8%)", border: "1px solid hsl(185, 40%, 18%)" }}>
      <div className="hud-text text-cyan text-[0.62rem] mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-4">
          <span className="hud-text text-[0.58rem]" style={{ color: p.color }}>{p.name}</span>
          <span className="hud-text text-[0.58rem] text-foreground">{p.value.toFixed(1)}m</span>
        </div>
      ))}
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
interface Props {
  currentYear: number;
  onBack: () => void;
}

export default function MekongDeepDive({ currentYear, onBack }: Props) {
  const [bilingual, setBilingual] = useState(false);
  const [bioSandApplied, setBioSandApplied] = useState(false);
  const [selectedStation, setSelectedStation] = useState<string | null>("kompong_cham");

  const yearOffset = currentYear - 2026;
  const month = 4; // April — current dry season

  const readings = useMemo(() => getStationReadings(month, yearOffset), [month, yearOffset]);
  const tonleSap = useMemo(() => getTonleSapState(month, yearOffset), [month, yearOffset]);
  const kompongChamLevel = readings.find((r) => r.station.id === "kompong_cham")?.currentLevel ?? 2.1;
  const rice = useMemo(() => correlateRiceProduction(kompongChamLevel, tonleSap, month, bioSandApplied), [kompongChamLevel, tonleSap, month, bioSandApplied]);
  const hydroData = useMemo(() => getAnnualHydrograph(yearOffset), [yearOffset]);

  const overallRiskColor = readings.some((r) => r.riskLevel === "critical") ? "hsl(0, 80%, 55%)"
    : readings.some((r) => r.riskLevel === "high") ? "hsl(15, 85%, 55%)"
    : readings.some((r) => r.riskLevel === "moderate") ? "hsl(38, 95%, 55%)"
    : "hsl(140, 80%, 50%)";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.02, y: -12 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="flex flex-col gap-2 h-full"
    >
      {/* Deep-Dive Header */}
      <div
        className="panel-border rounded-lg p-2.5 flex items-center justify-between gap-3 flex-wrap shrink-0"
        style={{ borderColor: overallRiskColor + "55" }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded transition-all"
            style={{
              background: "hsl(220, 20%, 12%)",
              border: "1px solid hsl(185, 40%, 18%)",
              color: "hsl(185, 40%, 55%)",
              minHeight: 36,
            }}
          >
            <ArrowLeft size={12} />
            <span className="hud-text text-[0.58rem]">
              {bilingual ? KH.backToGlobal : "GLOBAL VIEW"}
            </span>
          </button>

          <div>
            <div className="flex items-center gap-2">
              <Globe size={13} style={{ color: overallRiskColor }} />
              <h2 className="hud-text text-sm font-bold" style={{ color: overallRiskColor }}>
                {bilingual ? `${KH.mekongRiver} — ${KH.deepDive}` : "MEKONG RIVER BASIN — DEEP DIVE"}
              </h2>
            </div>
            <p className="hud-text text-[0.55rem] text-muted-foreground">
              CAMBODIA · YEAR {currentYear} · MRC STATION NETWORK · {bilingual ? "ភាសាខ្មែរ / EN" : "EN / KH"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Bilingual toggle */}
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

          {/* Overall river health badge */}
          <div
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded"
            style={{ background: `${overallRiskColor}15`, border: `1px solid ${overallRiskColor}44` }}
          >
            <Droplets size={12} style={{ color: overallRiskColor }} />
            <span className="hud-text text-[0.6rem] font-bold" style={{ color: overallRiskColor }}>
              {bilingual ? KH.riverHealth : "RIVER HEALTH"}:&nbsp;
              {readings.every((r) => r.riskLevel === "optimal" || r.riskLevel === "low_risk") ? "GOOD" : "MONITOR"}
            </span>
          </div>
        </div>
      </div>

      {/* Main 3-column grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_280px_280px] gap-2 min-h-0 overflow-y-auto lg:overflow-hidden" style={{ scrollbarWidth: "none" }}>

        {/* ── Left: Map + Hydrograph ──────────────────────────── */}
        <div className="flex flex-col gap-2 min-h-0">
          {/* Mekong Map */}
          <div className="panel-border rounded-lg overflow-hidden shrink-0">
            <div className="px-2.5 py-1.5 border-b border-border flex items-center justify-between">
              <span className="hud-text text-cyan text-[0.62rem]">
                {bilingual ? `${KH.mekongRiver} — ${KH.tonleSap}` : "MEKONG / TONLE SAP BASIN"}
              </span>
              <span className="hud-text text-[0.55rem] text-muted-foreground">
                TONLE SAP: {Math.round(tonleSap.areaKm2).toLocaleString()} km² · DEPTH {tonleSap.depthM}m
              </span>
            </div>
            <MekongMap
              stations={readings}
              tonleSap={tonleSap}
              bilingualMode={bilingual}
              onStationClick={setSelectedStation}
              selectedStation={selectedStation}
            />
          </div>

          {/* Hydrograph chart */}
          <div className="panel-border rounded-lg p-2.5 flex-1 flex flex-col min-h-0" style={{ minHeight: 200 }}>
            <div className="flex items-center justify-between mb-1.5 shrink-0">
              <span className="hud-text text-cyan text-[0.6rem]">ANNUAL HYDROGRAPH — {currentYear}</span>
              <div className="flex gap-3">
                {[
                  { label: "Stung Treng", color: "hsl(0, 75%, 55%)" },
                  { label: "Kratie", color: "hsl(38, 95%, 55%)" },
                  { label: "K. Cham", color: "hsl(185, 90%, 55%)" },
                ].map((l) => (
                  <div key={l.label} className="flex items-center gap-1">
                    <div className="w-3 h-0.5 rounded-full" style={{ background: l.color }} />
                    <span className="hud-text text-[0.5rem]" style={{ color: l.color }}>{l.label}</span>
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
                  <ReferenceLine x="Apr" stroke="hsl(270, 70%, 65%)" strokeWidth={1.5} strokeDasharray="4 2" label={{ value: "NOW", fill: "hsl(270, 70%, 65%)", fontSize: 7, fontFamily: "monospace" }} />
                  <Area dataKey="stungTreng" name="Stung Treng" stroke="hsl(0, 75%, 55%)" fill="hsl(0, 75%, 55%, 0.08)" strokeWidth={1.5} dot={false} />
                  <Area dataKey="kratie"      name="Kratie"      stroke="hsl(38, 95%, 55%)" fill="hsl(38, 95%, 55%, 0.08)" strokeWidth={1.5} dot={false} />
                  <Area dataKey="kompongCham" name="Kompong Cham" stroke="hsl(185, 90%, 55%)" fill="hsl(185, 90%, 55%, 0.08)" strokeWidth={1.5} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ── Center: Station Gauges + Rice ──────────────────── */}
        <div className="flex flex-col gap-2 overflow-y-auto min-h-0" style={{ scrollbarWidth: "none" }}>
          <div className="panel-border rounded-lg p-2.5 shrink-0">
            <h3 className="hud-text text-cyan text-[0.62rem] mb-2">
              {bilingual ? KH.riverHealth : "MRC GAUGE STATIONS"}
            </h3>
            <div className="space-y-2">
              {readings.map((r) => <RiverHealthGauge key={r.station.id} reading={r} />)}
            </div>
          </div>

          {/* Rice Production */}
          <div className="panel-border rounded-lg p-2.5 shrink-0">
            <div className="flex items-center gap-1.5 mb-2">
              <Wheat size={11} className="text-amber" />
              <h3 className="hud-text text-amber text-[0.62rem]">
                {bilingual ? KH.riceProduction : "RICE PRODUCTION CORRELATION"}
              </h3>
            </div>

            {[
              { label: "Wet Season Rice",    labelKh: "ស្រូវវស្សា", value: rice.wetSeasonYieldPct,     color: "hsl(185, 90%, 55%)" },
              { label: "Dry Season Rice",    labelKh: "ស្រូវវស្ស",  value: rice.drySeasonYieldPct,     color: "hsl(38, 95%, 55%)" },
              { label: "Floating Rice",      labelKh: "ស្រូវអណ្ដែត",value: rice.floatingRiceYieldPct,  color: "hsl(140, 80%, 50%)" },
              { label: "Food Security",      labelKh: "សន្តិសុខស្បៀង",value: rice.overallFoodSecurityPct, color: "hsl(270, 70%, 65%)" },
            ].map((item) => (
              <div key={item.label} className="mb-1.5">
                <div className="flex justify-between mb-0.5">
                  <span className="hud-text text-[0.55rem] text-muted-foreground">
                    {bilingual ? item.labelKh : item.label}
                  </span>
                  <span className="hud-text text-[0.6rem] font-bold" style={{ color: item.color }}>
                    {item.value.toFixed(0)}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: item.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 1.0, ease: "easeOut", delay: 0.2 }}
                  />
                </div>
              </div>
            ))}

            <div
              className="mt-2 p-1.5 rounded"
              style={{ background: "hsl(220, 20%, 12%)", border: "1px solid hsl(185, 40%, 14%)" }}
            >
              <span className="hud-text text-[0.52rem] text-muted-foreground">KEY RISK: </span>
              <span className="hud-text text-[0.55rem]" style={{ color: "hsl(38, 95%, 60%)" }}>
                {bilingual ? rice.keyRiskKh : rice.keyRisk}
              </span>
            </div>
          </div>

          {/* Tonle Sap status */}
          <div className="panel-border rounded-lg p-2.5 shrink-0">
            <h3 className="hud-text text-[0.6rem] mb-2" style={{ color: "hsl(210, 80%, 65%)" }}>
              {bilingual ? KH.tonleSap : "TONLE SAP LAKE STATUS"}
            </h3>
            {[
              { label: "Surface Area",    value: `${Math.round(tonleSap.areaKm2).toLocaleString()} km²`,  color: "hsl(210, 80%, 55%)" },
              { label: "Max Depth",       value: `${tonleSap.depthM}m`,                                   color: "hsl(185, 90%, 55%)" },
              { label: "Fish Biomass",    value: `${tonleSap.fishBiomass}%`,                               color: "hsl(140, 80%, 50%)" },
              { label: "Flood Extent",    value: `${tonleSap.floodExtentPct}% of peak`,                   color: "hsl(38, 90%, 55%)" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center py-0.5">
                <span className="hud-text text-[0.55rem] text-muted-foreground">{item.label}</span>
                <span className="hud-text text-[0.62rem]" style={{ color: item.color }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Local Stats + Intervention ─────────────── */}
        <div className="flex flex-col gap-2 overflow-y-auto min-h-0" style={{ scrollbarWidth: "none" }}>
          <KampongChhnangStats bioSandApplied={bioSandApplied} bilingual={bilingual} />

          <div className="panel-border rounded-lg p-2.5 shrink-0">
            <div className="flex items-center gap-1.5 mb-2">
              <BookOpen size={11} style={{ color: "hsl(270, 70%, 65%)" }} />
              <h3 className="hud-text text-[0.6rem]" style={{ color: "hsl(270, 70%, 65%)" }}>
                SCHOOL CONNECT LINK
              </h3>
            </div>
            <div
              className="p-2 rounded text-center"
              style={{ background: "hsl(270, 60%, 7%)", border: "1px solid hsl(270, 60%, 22%)" }}
            >
              <div className="hud-text text-[0.55rem]" style={{ color: "hsl(270, 40%, 55%)" }}>
                LOCAL LITERACY RATE
              </div>
              <div className="hud-text text-2xl font-bold" style={{ color: "hsl(270, 70%, 70%)" }}>
                74%
              </div>
              <div className="hud-text text-[0.52rem] text-muted-foreground mt-0.5">
                {bilingual ? "អក្ខរកម្ម — Kampong Chhnang Province" : "Kampong Chhnang Province"}
              </div>
              <div className="hud-text text-[0.5rem] mt-1.5" style={{ color: "hsl(270, 40%, 50%)" }}>
                Correlates with water security: clean water → fewer sick days → better attendance
              </div>
            </div>
          </div>

          {/* Intervention Button */}
          <div className="panel-border rounded-lg p-2.5 shrink-0">
            <h3 className="hud-text text-[0.6rem] text-cyan mb-2">
              {bilingual ? KH.intervention : "DIY POLICY INTERVENTION"}
            </h3>
            <BiologicalFilterButton
              applied={bioSandApplied}
              onApply={() => setBioSandApplied(true)}
              bilingual={bilingual}
            />
            {bioSandApplied && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 p-2 rounded"
                style={{ background: "hsl(140, 70%, 6%)", border: "1px solid hsl(140, 70%, 20%)" }}
              >
                <p className="hud-text text-[0.55rem]" style={{ color: "hsl(140, 70%, 55%)" }}>
                  IMPACT: +8% potable water access ·&nbsp;
                  {bilingual ? "ការទទួលបានទឹកស្អាត" : "clean water access"}
                  &nbsp;· -12% waterborne illness reduces school absenteeism · rice yield +5% via improved irrigation quality
                </p>
              </motion.div>
            )}
          </div>

          {/* Data source note */}
          <div className="panel-border rounded-lg p-2 shrink-0">
            <p className="hud-text text-[0.5rem] text-muted-foreground leading-relaxed">
              DATA: MRC HYDROLOGICAL YEARBOOK 2022 · FAO GIEWS CAMBODIA · IRRI RICE PRODUCTION ESTIMATES ·
              SIMULATION INCLUDES UPSTREAM DAM EFFECTS ON TONLE SAP FLOOD PULSE (−0.12m/yr)
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
