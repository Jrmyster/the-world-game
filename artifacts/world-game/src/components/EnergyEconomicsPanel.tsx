/**
 * EnergyEconomicsPanel — Energy Tipping Point Tracker
 * Combines EIA commodity spot prices (live or curated) with IRENA/Ember LCOE data
 * to show the historical and projected convergence of renewable vs. fossil costs.
 */

import { useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend,
} from "recharts";
import { TrendingDown, TrendingUp, Zap, Loader2, ToggleLeft, ToggleRight, AlertTriangle } from "lucide-react";
import type { EnergyPriceState } from "@/hooks/useEnergyPrices";
import type { CommodityPrice } from "@/services/energyPrices";
import { ALL_LCOE, SOLAR_TIPPING_YEAR, WIND_TIPPING_YEAR } from "@/data/energyLCOE";

// ── Color palette ─────────────────────────────────────────────────────────────
const C = {
  solar:   "hsl(185, 90%, 55%)",
  wind:    "hsl(140, 80%, 50%)",
  fossil:  "hsl(0, 75%, 55%)",
  coal:    "hsl(15, 85%, 50%)",
  gas:     "hsl(30, 90%, 60%)",
  taxLine: "hsl(0, 60%, 40%)",
  grid:    "hsl(185, 20%, 14%)",
  bg:      "hsl(220, 22%, 7%)",
  text:    "hsl(185, 30%, 55%)",
  amber:   "hsl(38, 95%, 55%)",
  current: "hsl(270, 70%, 65%)",
};

// ── Sub-components ────────────────────────────────────────────────────────────

function PriceTicker({ price }: { price: CommodityPrice }) {
  const isRenewable = price.id === "solar" || price.id === "wind";
  const textColor = isRenewable ? C.solar : price.direction === "up" ? C.fossil : C.amber;
  const borderColor = isRenewable ? "hsl(185, 40%, 18%)" : "hsl(0, 40%, 18%)";
  const bgColor = isRenewable ? "hsl(185, 40%, 7%)" : "hsl(0, 30%, 7%)";
  const changeColor = price.direction === "up" && !isRenewable ? C.fossil
    : price.direction === "down" && isRenewable ? C.wind
    : price.direction === "up" && isRenewable ? "hsl(0, 60%, 50%)"
    : "hsl(140, 70%, 50%)";

  return (
    <div
      className="rounded p-2 flex flex-col gap-0.5 min-w-[90px]"
      style={{ background: bgColor, border: `1px solid ${borderColor}` }}
    >
      <div className="hud-text text-[0.58rem] font-bold tracking-widest" style={{ color: textColor }}>
        {price.symbol}
      </div>
      <div className="hud-text font-bold text-sm" style={{ color: textColor }}>
        {price.value < 10
          ? price.value.toFixed(2)
          : price.value < 100
          ? price.value.toFixed(1)
          : price.value.toFixed(0)}
      </div>
      <div className="hud-text text-[0.55rem] text-muted-foreground">{price.unit}</div>
      <div className="flex items-center gap-0.5 mt-0.5">
        {price.direction === "up"
          ? <TrendingUp size={8} style={{ color: changeColor }} />
          : <TrendingDown size={8} style={{ color: changeColor }} />
        }
        <span className="hud-text text-[0.55rem]" style={{ color: changeColor }}>
          {price.change24h >= 0 ? "+" : ""}{price.change24h.toFixed(2)}%
        </span>
      </div>
      {price.lcoeEquivalent !== undefined && (
        <div className="hud-text text-[0.5rem] text-muted-foreground mt-0.5">
          ≈ ${price.lcoeEquivalent.toFixed(0)}/MWh
        </div>
      )}
    </div>
  );
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string; dataKey: string }>;
  label?: string | number;
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded p-2"
      style={{ background: "hsl(220, 22%, 8%)", border: "1px solid hsl(185, 40%, 18%)", minWidth: 160 }}
    >
      <div className="hud-text text-cyan text-[0.65rem] mb-1.5">
        {label}{Number(label) >= 2025 ? " (PROJ)" : ""}
      </div>
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-4">
          <span className="hud-text text-[0.6rem]" style={{ color: p.color }}>{p.name}</span>
          <span className="hud-text text-[0.6rem] text-foreground">${p.value}/MWh</span>
        </div>
      ))}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

interface Props {
  energyState: EnergyPriceState;
}

export default function EnergyEconomicsPanel({ energyState }: Props) {
  const { snapshot, loading, carbonTaxEnabled, toggleCarbonTax, tippingPoint, hasLiveEIA } = energyState;

  // Build chart data — separate hist/proj keys so dashed styling works
  const chartData = useMemo(() =>
    ALL_LCOE.map((d) => {
      const isProj = d.isProjection ?? false;
      const taxFossil = parseFloat((d.fossilBlend * 1.30).toFixed(1));
      return {
        year: d.year,
        // Historical (2010-2024) — solid lines
        solar_h:   !isProj ? d.solarPV      : null,
        wind_h:    !isProj ? d.onshoreWind  : null,
        fossil_h:  !isProj ? d.fossilBlend  : null,
        coal_h:    !isProj ? d.coal         : null,
        gas_h:     !isProj ? d.gas          : null,
        // Projected (2024-2030) — dashed; include 2024 to bridge the gap
        solar_p:   isProj || d.year === 2024 ? d.solarPV      : null,
        wind_p:    isProj || d.year === 2024 ? d.onshoreWind  : null,
        fossil_p:  isProj || d.year === 2024 ? d.fossilBlend  : null,
        // Carbon tax line (full range when enabled)
        tax_h:     carbonTaxEnabled && !isProj ? taxFossil : null,
        tax_p:     carbonTaxEnabled && (isProj || d.year === 2024) ? taxFossil : null,
      };
    }),
  [carbonTaxEnabled]);

  if (loading && !snapshot) {
    return (
      <div className="flex items-center justify-center gap-2 p-6">
        <Loader2 size={14} className="text-amber animate-spin" />
        <span className="hud-text text-muted-foreground text-xs">LOADING ENERGY MARKET DATA...</span>
      </div>
    );
  }

  const tp = tippingPoint;
  const renewableAdvantage = tp && tp.delta > 0;

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Header row */}
      <div className="flex items-center justify-between flex-wrap gap-2 shrink-0">
        <div>
          <h3 className="hud-text text-amber text-xs tracking-widest">ENERGY TIPPING POINT ENGINE</h3>
          <p className="hud-text text-muted-foreground text-[0.58rem]">
            IRENA/EMBER LCOE · {hasLiveEIA ? "EIA LIVE PRICES" : "CURATED SPOT PRICES"} · 2010–2030
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!hasLiveEIA && (
            <span
              className="hud-text text-[0.55rem] px-1.5 py-0.5 rounded"
              style={{ background: "hsl(38, 95%, 8%)", border: "1px solid hsl(38, 95%, 25%)", color: "hsl(38, 95%, 65%)" }}
            >
              EIA DEMO
            </span>
          )}
          {/* Carbon Tax Toggle */}
          <button
            onClick={toggleCarbonTax}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded transition-all duration-300"
            style={{
              background: carbonTaxEnabled ? "hsl(140, 70%, 8%)" : "hsl(220, 20%, 11%)",
              border: carbonTaxEnabled
                ? "1px solid hsl(140, 70%, 35%)"
                : "1px solid hsl(185, 40%, 18%)",
              color: carbonTaxEnabled ? "hsl(140, 80%, 55%)" : "hsl(185, 30%, 50%)",
              minHeight: 36,
            }}
          >
            {carbonTaxEnabled
              ? <ToggleRight size={14} style={{ color: "hsl(140, 80%, 55%)" }} />
              : <ToggleLeft  size={14} style={{ color: "hsl(185, 30%, 45%)" }} />}
            <span className="hud-text text-[0.6rem] tracking-wider">CARBON TAX</span>
          </button>
        </div>
      </div>

      {/* Carbon tax active banner */}
      {carbonTaxEnabled && (
        <div
          className="flex items-center gap-2 px-3 py-2 rounded shrink-0"
          style={{ background: "hsl(140, 70%, 6%)", border: "1px solid hsl(140, 70%, 25%)" }}
        >
          <Zap size={11} style={{ color: "hsl(140, 80%, 55%)" }} />
          <span className="hud-text text-[0.62rem]" style={{ color: "hsl(140, 80%, 60%)" }}>
            POLICY INTERVENTION ACTIVE: +30% CARBON SURCHARGE ON FOSSIL FUELS —
            FOSSIL LCOE NOW ${tp?.fossilLCOE.toFixed(0)}/MWh (+${tp?.taxImpact.toFixed(0)}/MWh)
          </span>
        </div>
      )}

      {/* Tipping Point Status + Ticker row */}
      <div className="flex flex-wrap gap-2 shrink-0">
        {/* Status card */}
        {tp && (
          <div
            className="rounded p-3 flex-1"
            style={{
              minWidth: 200,
              background: renewableAdvantage ? "hsl(140, 70%, 5%)" : "hsl(0, 70%, 5%)",
              border: `1px solid ${renewableAdvantage ? "hsl(140, 70%, 22%)" : "hsl(0, 70%, 22%)"}`,
            }}
          >
            <div className="hud-text text-[0.58rem] text-muted-foreground mb-1">GLOBAL PRICE DELTA (LCOE)</div>
            <div className="flex items-baseline gap-2 mb-1">
              <span
                className="hud-text font-bold text-2xl"
                style={{ color: renewableAdvantage ? C.wind : C.fossil }}
              >
                {tp.delta > 0 ? "+" : ""}{tp.delta.toFixed(0)}
              </span>
              <span className="hud-text text-[0.65rem] text-muted-foreground">$/MWh</span>
            </div>
            <div className="flex items-center gap-1.5">
              {renewableAdvantage
                ? <TrendingDown size={11} style={{ color: C.wind }} />
                : <AlertTriangle size={11} style={{ color: C.fossil }} />}
              <span
                className="hud-text text-[0.65rem] font-bold"
                style={{ color: renewableAdvantage ? C.wind : C.fossil }}
              >
                {renewableAdvantage ? "RENEWABLES CHEAPER" : "FOSSIL CHEAPER"}
              </span>
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-1">
              <div>
                <div className="hud-text text-[0.52rem] text-muted-foreground">RENEWABLE AVG</div>
                <div className="hud-text text-[0.68rem]" style={{ color: C.solar }}>
                  ${tp.renewableAvgLCOE.toFixed(0)}/MWh
                </div>
              </div>
              <div>
                <div className="hud-text text-[0.52rem] text-muted-foreground">
                  {carbonTaxEnabled ? "FOSSIL + TAX" : "FOSSIL BLEND"}
                </div>
                <div className="hud-text text-[0.68rem]" style={{ color: carbonTaxEnabled ? "hsl(0, 60%, 60%)" : C.fossil }}>
                  ${tp.fossilLCOE.toFixed(0)}/MWh
                </div>
              </div>
            </div>
            {renewableAdvantage && (
              <div
                className="mt-2 hud-text text-[0.55rem] px-1.5 py-0.5 rounded text-center"
                style={{
                  background: "hsl(140, 70%, 10%)",
                  border: "1px solid hsl(140, 70%, 28%)",
                  color: "hsl(140, 80%, 60%)",
                }}
              >
                GLOBAL TRANSITION ACCELERATION ACTIVE
              </div>
            )}
          </div>
        )}

        {/* Price Ticker */}
        {snapshot && (
          <div className="flex flex-wrap gap-1.5">
            <PriceTicker price={snapshot.solarLCOE} />
            <PriceTicker price={snapshot.windLCOE} />
            <PriceTicker price={snapshot.coal} />
            <PriceTicker price={snapshot.naturalGas} />
            <PriceTicker price={snapshot.crudeOil} />
          </div>
        )}
      </div>

      {/* Fossil Fuel Cost Index */}
      {snapshot && (
        <div
          className="flex items-center gap-3 px-3 py-2 rounded shrink-0"
          style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(185, 40%, 14%)" }}
        >
          <div>
            <div className="hud-text text-[0.55rem] text-muted-foreground">FOSSIL FUEL COST INDEX</div>
            <div className="flex items-baseline gap-1.5">
              <span className="hud-text font-bold text-lg" style={{ color: snapshot.fossilFuelIndex > 120 ? C.fossil : C.amber }}>
                {snapshot.fossilFuelIndex.toFixed(0)}
              </span>
              <span className="hud-text text-[0.6rem] text-muted-foreground">/ 100 BASE (2020)</span>
            </div>
          </div>
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(100, snapshot.fossilFuelIndex / 2)}%`,
                background: snapshot.fossilFuelIndex > 120
                  ? `linear-gradient(90deg, ${C.amber}, ${C.fossil})`
                  : `linear-gradient(90deg, hsl(140,60%,35%), ${C.amber})`,
              }}
            />
          </div>
          <div className="hud-text text-[0.55rem] text-muted-foreground">
            {snapshot.isLive ? "LIVE EIA" : "EIA BASELINE"}
          </div>
        </div>
      )}

      {/* Convergence Chart */}
      <div className="flex-1 min-h-0" style={{ minHeight: 200 }}>
        <div className="mb-1 space-y-1">
          <span className="hud-text text-[0.6rem] text-muted-foreground">LCOE CONVERGENCE — $/MWh (IRENA/EMBER · IEA WEO)</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            {[
              { color: C.solar,   label: "Solar PV" },
              { color: C.wind,    label: "Onshore Wind" },
              { color: C.fossil,  label: "Fossil Blend" },
              { color: C.coal,    label: "Coal" },
              { color: C.gas,     label: "Gas CCGT" },
              ...(carbonTaxEnabled ? [{ color: C.taxLine, label: "Fossil + 30% Tax" }] : []),
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1">
                <div className="w-4 h-0.5 rounded-full" style={{ background: item.color }} />
                <span className="hud-text text-[0.55rem]" style={{ color: item.color }}>{item.label}</span>
              </div>
            ))}
            <span className="hud-text text-[0.5rem] text-muted-foreground ml-1">── HIST &nbsp; ╌ PROJ</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 4, right: 12, left: -12, bottom: 0 }}>
            <CartesianGrid stroke={C.grid} strokeDasharray="4 2" strokeOpacity={0.7} />
            <XAxis
              dataKey="year"
              tick={{ fill: C.text, fontSize: 9, fontFamily: "monospace" }}
              tickLine={false}
              axisLine={{ stroke: C.grid }}
              tickFormatter={(v) => `'${String(v).slice(2)}`}
            />
            <YAxis
              tick={{ fill: C.text, fontSize: 9, fontFamily: "monospace" }}
              tickLine={false}
              axisLine={{ stroke: C.grid }}
              tickFormatter={(v) => `$${v}`}
              domain={[0, "auto"]}
            />
            <Tooltip content={<ChartTooltip />} />

            {/* Tipping point reference lines */}
            <ReferenceLine
              x={SOLAR_TIPPING_YEAR}
              stroke={C.solar}
              strokeDasharray="3 3"
              strokeOpacity={0.5}
              label={{ value: "☀ SOLAR TIP", fill: C.solar, fontSize: 8, fontFamily: "monospace", position: "insideTopRight" }}
            />
            <ReferenceLine
              x={WIND_TIPPING_YEAR}
              stroke={C.wind}
              strokeDasharray="3 3"
              strokeOpacity={0.5}
              label={{ value: "⟳ WIND TIP", fill: C.wind, fontSize: 8, fontFamily: "monospace", position: "insideBottomRight" }}
            />

            {/* Current year marker */}
            <ReferenceLine
              x={2026}
              stroke={C.current}
              strokeOpacity={0.6}
              strokeWidth={1.5}
              label={{ value: "NOW", fill: C.current, fontSize: 8, fontFamily: "monospace", position: "top" }}
            />

            {/* Renewable — historical (solid) */}
            <Line dataKey="solar_h" stroke={C.solar}  strokeWidth={2.5} dot={false} name="Solar PV"      legendType="none" activeDot={{ r: 4, fill: C.solar, stroke: "none" }} connectNulls={false} />
            <Line dataKey="wind_h"  stroke={C.wind}   strokeWidth={2.5} dot={false} name="Onshore Wind"  legendType="none" activeDot={{ r: 4, fill: C.wind,  stroke: "none" }} connectNulls={false} />
            {/* Renewable — projected (dashed) */}
            <Line dataKey="solar_p" stroke={C.solar}  strokeWidth={1.5} strokeDasharray="5 3" dot={false} name="Solar PV (proj)"     legendType="none" activeDot={{ r: 3, fill: C.solar, stroke: "none" }} connectNulls={false} />
            <Line dataKey="wind_p"  stroke={C.wind}   strokeWidth={1.5} strokeDasharray="5 3" dot={false} name="Wind (proj)"          legendType="none" activeDot={{ r: 3, fill: C.wind,  stroke: "none" }} connectNulls={false} />

            {/* Fossil — historical (solid) */}
            <Line dataKey="fossil_h" stroke={C.fossil} strokeWidth={2.5} dot={false} name="Fossil Blend" legendType="none" activeDot={{ r: 4, fill: C.fossil, stroke: "none" }} connectNulls={false} />
            <Line dataKey="coal_h"   stroke={C.coal}   strokeWidth={1}   strokeDasharray="4 2" dot={false} name="Coal"       legendType="none" activeDot={{ r: 3, fill: C.coal, stroke: "none" }} connectNulls={false} />
            <Line dataKey="gas_h"    stroke={C.gas}    strokeWidth={1}   strokeDasharray="4 2" dot={false} name="Gas CCGT"   legendType="none" activeDot={{ r: 3, fill: C.gas,  stroke: "none" }} connectNulls={false} />
            {/* Fossil — projected (dashed) */}
            <Line dataKey="fossil_p" stroke={C.fossil} strokeWidth={1.5} strokeDasharray="5 3" dot={false} name="Fossil (proj)" legendType="none" activeDot={{ r: 3, fill: C.fossil, stroke: "none" }} connectNulls={false} />

            {/* Carbon tax lines */}
            {carbonTaxEnabled && <>
              <Line dataKey="tax_h" stroke={C.taxLine} strokeWidth={2} dot={false} name="Fossil + Tax" legendType="none" activeDot={{ r: 3, fill: C.taxLine, stroke: "none" }} connectNulls={false} />
              <Line dataKey="tax_p" stroke={C.taxLine} strokeWidth={2} strokeDasharray="5 3" dot={false} name="Fossil + Tax (proj)" legendType="none" activeDot={{ r: 3, fill: C.taxLine, stroke: "none" }} connectNulls={false} />
            </>}

          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Attribution footer */}
      <div className="shrink-0">
        <p className="hud-text text-muted-foreground text-[0.52rem]">
          DATA: IRENA RENEWABLE POWER GENERATION COSTS 2023 · EMBER GLOBAL ELECTRICITY REVIEW 2024 · IEA WEO 2023
          {hasLiveEIA ? " · EIA OPEN DATA API" : " · EIA STEO APRIL 2026 ESTIMATES"}
        </p>
      </div>
    </div>
  );
}
