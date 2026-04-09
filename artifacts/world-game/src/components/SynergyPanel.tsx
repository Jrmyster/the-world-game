/**
 * SynergyPanel — Synergetic Multiplier Effect Engine UI
 *
 * Three-column HUD layout:
 *  Left:   Investment Catalog — cards with cost, immediate/delayed effects, INVEST button
 *  Centre: Active Effects Timeline — unlocked boosts + pending countdown
 *  Right:  Cross-Sector Combos + Tipping Point meter
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Zap, Heart, Wheat, Droplets, Globe,
  Clock, CheckCircle, Hourglass, ChevronDown, ChevronUp, AlertTriangle,
} from "lucide-react";
import {
  INVESTMENT_CATALOG,
  CROSS_SECTOR_COMBOS,
  getRemainingBudget,
  type ActiveInvestment,
  type SynergyState,
} from "@/data/synergyEngine";
import { useTrans, useLanguage } from "@/context/LanguageContext";
import { vitalLabel } from "@/translations";

const ICON_MAP: Record<string, React.ElementType> = {
  BookOpen, Zap, Heart, Wheat, Droplets, Globe,
};

// ── Investment Card ──────────────────────────────────────────────────────────────
function InvestmentCard({
  def, isActive, canAfford, currentYear, onInvest, activeInvestments,
}: {
  def: typeof INVESTMENT_CATALOG[0];
  isActive: boolean;
  canAfford: boolean;
  currentYear: number;
  onInvest: () => void;
  activeInvestments: ActiveInvestment[];
}) {
  const [expanded, setExpanded] = useState(false);
  const t = useTrans();
  const lang = useLanguage();
  const IconEl = ICON_MAP[def.icon] ?? Globe;
  const inv = activeInvestments.find((i) => i.definitionId === def.id);

  return (
    <motion.div
      layout
      className="rounded-lg overflow-hidden transition-all duration-300"
      style={{
        background: isActive ? `${def.color.replace("hsl", "hsla").replace(")", ", 0.08)")}` : "hsl(220, 20%, 9%)",
        border: `1px solid ${isActive ? def.color + "55" : "hsl(185, 20%, 14%)"}`,
      }}
    >
      {/* Header row */}
      <div className="flex items-start gap-2.5 p-2.5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
          style={{ background: `${def.color}1a`, border: `1px solid ${def.color}44` }}
        >
          <IconEl size={13} style={{ color: def.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1 mb-0.5">
            <span className="hud-text text-[0.65rem] font-bold leading-tight" style={{ color: isActive ? def.color : "hsl(185, 30%, 70%)" }}>
              {def.shortName.toUpperCase()}
            </span>
            <span className="hud-text text-[0.52rem] shrink-0 px-1.5 py-0.5 rounded"
              style={{
                background: isActive ? `${def.color}18` : "hsl(220, 20%, 14%)",
                color: isActive ? def.color : "hsl(185, 30%, 50%)",
                border: `1px solid ${isActive ? def.color + "40" : "hsl(185, 20%, 18%)"}`,
              }}>
              {def.cost} {t("pts_suffix")}
            </span>
          </div>
          <p className="hud-text text-[0.5rem] text-muted-foreground leading-snug line-clamp-2">{def.tagline}</p>

          {/* Immediate effect pills */}
          <div className="flex flex-wrap gap-1 mt-1.5">
            {def.immediateEffects.map((eff) => (
              <span key={eff.vital} className="hud-text text-[0.48rem] px-1 py-0.5 rounded"
                style={{ background: `${def.color}12`, color: def.color, border: `1px solid ${def.color}30` }}>
                +{eff.boost} {vitalLabel(eff.vital, lang)}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Delayed bundles (expandable) */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-2.5 py-1 transition-colors"
        style={{ background: "hsl(220, 20%, 11%)", borderTop: "1px solid hsl(185, 20%, 12%)" }}
      >
        <span className="hud-text text-[0.52rem]" style={{ color: "hsl(185, 30%, 45%)" }}>
          <Clock size={8} className="inline mr-1" />
          {def.delayedBundles.map((b) => `+${b.delayYears}y: ${b.effects.length} effects`).join(", ")}
        </span>
        {expanded ? <ChevronUp size={10} className="text-muted-foreground" /> : <ChevronDown size={10} className="text-muted-foreground" />}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
            className="overflow-hidden">
            <div className="p-2.5 pt-2 space-y-1.5" style={{ borderTop: "1px solid hsl(185, 20%, 11%)" }}>
              {def.delayedBundles.map((bundle) => {
                const triggerYear = inv ? inv.investedYear + bundle.delayYears : currentYear + bundle.delayYears;
                const fired = isActive && currentYear >= triggerYear;
                return (
                  <div key={bundle.label}>
                    <div className="flex items-center gap-1.5 mb-1">
                      {fired
                        ? <CheckCircle size={9} style={{ color: "hsl(140, 80%, 55%)" }} />
                        : <Hourglass size={9} style={{ color: "hsl(38, 95%, 55%)" }} />}
                      <span className="hud-text text-[0.52rem] font-bold"
                        style={{ color: fired ? "hsl(140, 80%, 60%)" : "hsl(38, 80%, 60%)" }}>
                        {fired ? `${t("fired_label")} ${triggerYear}` : `${t("fires_tilde")}${triggerYear}`} · {bundle.label}
                      </span>
                    </div>
                    <div className="pl-3.5 space-y-0.5">
                      {bundle.effects.map((eff) => (
                        <div key={eff.vital} className="hud-text text-[0.5rem] text-muted-foreground">
                          +{eff.boost} {eff.label}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Invest / Active footer */}
      <div className="px-2.5 pb-2.5 pt-1">
        {isActive ? (
          <div className="flex items-center gap-1.5">
            <CheckCircle size={10} style={{ color: def.color }} />
            <span className="hud-text text-[0.55rem]" style={{ color: def.color }}>
              {t("active_invested_lbl")} {inv?.investedYear}
            </span>
          </div>
        ) : (
          <button
            onClick={onInvest}
            disabled={!canAfford}
            className="w-full py-1.5 rounded transition-all duration-200 hud-text text-[0.6rem] font-bold"
            style={{
              background: canAfford ? `${def.color}18` : "hsl(220, 20%, 11%)",
              border: `1px solid ${canAfford ? def.color + "55" : "hsl(185, 20%, 16%)"}`,
              color: canAfford ? def.color : "hsl(185, 20%, 30%)",
              cursor: canAfford ? "pointer" : "not-allowed",
            }}
          >
            {canAfford
              ? `${t("invest_now")} — ${def.cost} ${t("pts_suffix")}`
              : `${t("insufficient_budget")} (${def.cost} ${t("pts_suffix")})`}
          </button>
        )}
      </div>
    </motion.div>
  );
}

// ── Pending Effect row ──────────────────────────────────────────────────────────
function PendingRow({ p, color }: { p: { source: string; vital: string; boost: number; label: string; triggerYear: number; turnsUntil: number }; color?: string }) {
  const t = useTrans();
  const lang = useLanguage();
  const c = color ?? "hsl(38, 95%, 55%)";
  return (
    <div className="flex items-center gap-2 py-1" style={{ borderBottom: "1px solid hsl(185, 20%, 10%)" }}>
      <div className="shrink-0">
        <Hourglass size={10} style={{ color: c }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="hud-text text-[0.52rem] truncate" style={{ color: c }}>{p.source}</div>
        <div className="hud-text text-[0.48rem] text-muted-foreground">
          +{p.boost} {vitalLabel(p.vital, lang)} · {t("fires_label")} {p.triggerYear}
        </div>
      </div>
      <div className="shrink-0 text-right">
        <div className="hud-text text-[0.6rem] font-bold" style={{ color: c }}>{p.turnsUntil}y</div>
        <div className="hud-text text-[0.46rem] text-muted-foreground">{t("left_label")}</div>
      </div>
    </div>
  );
}

// ── Cross-Sector Combo card ─────────────────────────────────────────────────────
function ComboCard({
  combo, isActive, isPartial: _isPartial, missingIds, currentYear, activeInvestments,
}: {
  combo: typeof CROSS_SECTOR_COMBOS[0];
  isActive: boolean;
  isPartial: boolean;
  missingIds: string[];
  currentYear: number;
  activeInvestments: ActiveInvestment[];
}) {
  const t = useTrans();
  const lang = useLanguage();
  const allActiveInvIds = activeInvestments.map((i) => i.definitionId);
  const latestYear = isActive
    ? Math.max(...combo.requiredIds.map((id) => activeInvestments.find((i) => i.definitionId === id)?.investedYear ?? 0))
    : null;
  const firedYear = latestYear ? latestYear + combo.delayYears : null;
  const fired = firedYear !== null && currentYear >= firedYear;

  return (
    <div
      className="rounded-lg p-2.5 transition-all duration-500"
      style={{
        background: isActive ? `${combo.color}0f` : "hsl(220, 20%, 9%)",
        border: `1px solid ${isActive ? (fired ? combo.color + "66" : combo.color + "33") : "hsl(185, 20%, 13%)"}`,
      }}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="hud-text text-[0.62rem] font-bold leading-tight" style={{ color: isActive ? combo.color : "hsl(185, 20%, 35%)" }}>
          {combo.name.toUpperCase()}
        </span>
        {fired && (
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="hud-text text-[0.48rem] px-1 py-0.5 rounded"
            style={{ background: `${combo.color}22`, color: combo.color, border: `1px solid ${combo.color}55` }}>
            {t("active_suffix")}
          </motion.span>
        )}
        {isActive && !fired && firedYear && (
          <span className="hud-text text-[0.48rem]" style={{ color: "hsl(38, 80%, 55%)" }}>
            {firedYear - currentYear}y
          </span>
        )}
      </div>
      <p className="hud-text text-[0.5rem] text-muted-foreground mb-1.5">{combo.description}</p>

      {/* Required investments */}
      <div className="flex flex-wrap gap-1 mb-1.5">
        {combo.requiredIds.map((id) => {
          const def = INVESTMENT_CATALOG.find((d) => d.id === id);
          const has = allActiveInvIds.includes(id);
          return (
            <span key={id} className="hud-text text-[0.48rem] px-1 py-0.5 rounded flex items-center gap-0.5"
              style={{
                background: has ? `${def?.color ?? "hsl(185, 90%, 50%)"}1a` : "hsl(220, 20%, 12%)",
                color: has ? (def?.color ?? "hsl(185, 90%, 60%)") : "hsl(185, 20%, 30%)",
                border: `1px solid ${has ? (def?.color ?? "hsl(185, 90%, 50%)") + "44" : "hsl(185, 20%, 16%)"}`,
              }}>
              {has ? <CheckCircle size={7} /> : <AlertTriangle size={7} />}
              {def?.shortName ?? id}
            </span>
          );
        })}
      </div>

      {/* Bonus preview */}
      {fired && (
        <div className="flex flex-wrap gap-1">
          {combo.effects.map((eff) => (
            <span key={eff.vital} className="hud-text text-[0.48rem] px-1 py-0.5 rounded"
              style={{ background: `${combo.color}12`, color: combo.color, border: `1px solid ${combo.color}30` }}>
              +{eff.boost} {vitalLabel(eff.vital, lang)}
            </span>
          ))}
        </div>
      )}
      {!isActive && (
        <p className="hud-text text-[0.48rem]" style={{ color: "hsl(185, 20%, 30%)" }}>
          Requires: {missingIds.map((id) => INVESTMENT_CATALOG.find((d) => d.id === id)?.shortName).join(" + ")}
        </p>
      )}
    </div>
  );
}

// ── Tipping Point Meter ─────────────────────────────────────────────────────────
function TippingMeter({ score, triggered }: { score: number; triggered: boolean }) {
  const t = useTrans();
  const color = score >= 100 ? "hsl(185, 90%, 60%)"
    : score >= 75 ? "hsl(140, 80%, 55%)"
    : score >= 40 ? "hsl(38, 95%, 55%)"
    : "hsl(185, 30%, 45%)";

  return (
    <div className="rounded-lg p-2.5"
      style={{ background: triggered ? "hsl(185, 60%, 6%)" : "hsl(220, 20%, 9%)", border: `1px solid ${triggered ? "hsl(185, 90%, 40%)" : "hsl(185, 20%, 14%)"}` }}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="hud-text text-[0.62rem] font-bold text-cyan">{t("ephem_tipping_lbl")}</span>
        <span className="hud-text text-sm font-bold" style={{ color }}>{score}/100</span>
      </div>
      <div className="h-3 rounded-full overflow-hidden mb-1.5" style={{ background: "hsl(220, 20%, 14%)" }}>
        <motion.div className="h-full rounded-full" style={{ background: color }}
          animate={{ width: `${score}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
      </div>
      {triggered ? (
        <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
          className="text-center p-1.5 rounded"
          style={{ background: "hsl(185, 90%, 50%, 0.1)", border: "1px solid hsl(185, 90%, 50%, 0.4)" }}>
          <span className="hud-text text-[0.62rem] font-bold text-cyan">
            {t("ephem_cascade_lbl")}
          </span>
        </motion.div>
      ) : (
        <p className="hud-text text-[0.5rem] text-muted-foreground">
          {t("ephem_desc_lbl")}
        </p>
      )}
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
interface SynergyPanelProps {
  activeInvestments: ActiveInvestment[];
  currentYear: number;
  synergyState: SynergyState;
  onInvest: (definitionId: string) => void;
}

export default function SynergyPanel({ activeInvestments, currentYear, synergyState, onInvest }: SynergyPanelProps) {
  const t = useTrans();
  const remaining = getRemainingBudget(activeInvestments);
  const activeIds = activeInvestments.map((i) => i.definitionId);

  const budgetColor = remaining <= 25 ? "hsl(0, 75%, 55%)"
    : remaining <= 75 ? "hsl(38, 95%, 55%)"
    : "hsl(140, 80%, 55%)";

  return (
    <div className="flex flex-col gap-2 h-full">
      {/* Top: Budget + Tipping */}
      <div className="grid grid-cols-2 gap-2 shrink-0">
        {/* Innovation Budget */}
        <div className="rounded-lg p-2.5"
          style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(185, 20%, 14%)" }}>
          <div className="flex items-center justify-between mb-1">
            <span className="hud-text text-[0.6rem] text-cyan">{t("innovation_budget")}</span>
            <span className="hud-text text-sm font-bold" style={{ color: budgetColor }}>{remaining}/200 {t("pts_suffix")}</span>
          </div>
          <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
            <motion.div className="h-full rounded-full" style={{ background: budgetColor }}
              animate={{ width: `${(remaining / 200) * 100}%` }} transition={{ duration: 0.5 }} />
          </div>
          <p className="hud-text text-[0.48rem] text-muted-foreground mt-1">
            {activeInvestments.length}/{INVESTMENT_CATALOG.length} {t("programs_active_lbl").toLowerCase()}
            {remaining === 200 ? ` — ${t("awaiting_investment")}` : ""}
          </p>
        </div>

        {/* Tipping Point mini */}
        <div className="rounded-lg p-2.5"
          style={{
            background: synergyState.cascadeTriggered ? "hsl(185, 60%, 5%)" : "hsl(220, 20%, 9%)",
            border: `1px solid ${synergyState.cascadeTriggered ? "hsl(185, 90%, 40%)" : "hsl(185, 20%, 14%)"}`,
          }}>
          <div className="flex items-center justify-between mb-1">
            <span className="hud-text text-[0.6rem] text-cyan">{t("tipping_point")}</span>
            <span className="hud-text text-sm font-bold"
              style={{ color: synergyState.tippingPoint >= 100 ? "hsl(185, 90%, 60%)" : synergyState.tippingPoint >= 60 ? "hsl(140, 80%, 55%)" : "hsl(38, 95%, 55%)" }}>
              {synergyState.tippingPoint}/100
            </span>
          </div>
          <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "hsl(220, 20%, 14%)" }}>
            <motion.div className="h-full rounded-full"
              style={{ background: synergyState.cascadeTriggered ? "hsl(185, 90%, 55%)" : "hsl(38, 95%, 55%)" }}
              animate={{ width: `${synergyState.tippingPoint}%` }} transition={{ duration: 0.5 }} />
          </div>
          {synergyState.cascadeTriggered && (
            <p className="hud-text text-[0.52rem] font-bold mt-1" style={{ color: "hsl(185, 90%, 60%)" }}>
              {t("cascade_active_lbl")}
            </p>
          )}
        </div>
      </div>

      {/* Three-column grid */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-[1fr_220px_200px] gap-2 min-h-0 overflow-y-auto xl:overflow-hidden" style={{ scrollbarWidth: "none" }}>

        {/* ── Investment Catalog ──────────────────── */}
        <div className="space-y-2 overflow-y-auto min-h-0 pr-0.5" style={{ scrollbarWidth: "none" }}>
          <h3 className="hud-text text-cyan text-[0.6rem] shrink-0 sticky top-0 pb-1"
            style={{ background: "hsl(220, 20%, 6%)" }}>
            {t("investment_catalog")} · {INVESTMENT_CATALOG.length} {t("programs_active_lbl")}
          </h3>
          {INVESTMENT_CATALOG.map((def) => (
            <InvestmentCard
              key={def.id}
              def={def}
              isActive={activeIds.includes(def.id)}
              canAfford={!activeIds.includes(def.id) && remaining >= def.cost}
              currentYear={currentYear}
              onInvest={() => onInvest(def.id)}
              activeInvestments={activeInvestments}
            />
          ))}
        </div>

        {/* ── Effects Timeline ────────────────────── */}
        <div className="flex flex-col gap-2 overflow-y-auto min-h-0" style={{ scrollbarWidth: "none" }}>
          <h3 className="hud-text text-cyan text-[0.6rem] shrink-0 sticky top-0 pb-1"
            style={{ background: "hsl(220, 20%, 6%)" }}>
            {t("effects_timeline")}
          </h3>

          {synergyState.unlocked.length > 0 && (
            <div className="rounded-lg p-2.5 shrink-0"
              style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(140, 40%, 14%)" }}>
              <h4 className="hud-text text-[0.58rem] mb-1.5" style={{ color: "hsl(140, 80%, 55%)" }}>
                <CheckCircle size={9} className="inline mr-1" />
                {t("active_boosts_lbl")} ({synergyState.unlocked.length})
              </h4>
              {synergyState.unlocked.map((u, i) => (
                <div key={i} className="flex items-center gap-2 py-0.5" style={{ borderBottom: "1px solid hsl(140, 20%, 10%)" }}>
                  <CheckCircle size={8} style={{ color: "hsl(140, 80%, 55%)", shrink: 0 }} />
                  <div className="flex-1 min-w-0">
                    <div className="hud-text text-[0.5rem] truncate" style={{ color: "hsl(140, 60%, 60%)" }}>{u.source}</div>
                    <div className="hud-text text-[0.48rem] text-muted-foreground">
                      +{u.boost} {vitalLabel(u.vital)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {synergyState.pending.length > 0 ? (
            <div className="rounded-lg p-2.5 shrink-0"
              style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(38, 60%, 14%)" }}>
              <h4 className="hud-text text-[0.58rem] mb-1.5" style={{ color: "hsl(38, 95%, 55%)" }}>
                <Hourglass size={9} className="inline mr-1" />
                {t("queued_effects_lbl")} ({synergyState.pending.length})
              </h4>
              {synergyState.pending.map((p, i) => (
                <PendingRow key={i} p={p} />
              ))}
            </div>
          ) : activeInvestments.length > 0 ? (
            <div className="rounded-lg p-2.5 text-center" style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(185, 20%, 13%)" }}>
              <p className="hud-text text-[0.55rem] text-muted-foreground">{t("all_effects_fired")}</p>
            </div>
          ) : (
            <div className="rounded-lg p-2.5 text-center" style={{ background: "hsl(220, 20%, 9%)", border: "1px solid hsl(185, 20%, 13%)" }}>
              <p className="hud-text text-[0.55rem] text-muted-foreground">{t("invest_to_start")}</p>
            </div>
          )}
        </div>

        {/* ── Cross-Sector Combos + Tipping ──────── */}
        <div className="flex flex-col gap-2 overflow-y-auto min-h-0" style={{ scrollbarWidth: "none" }}>
          <h3 className="hud-text text-cyan text-[0.6rem] shrink-0 sticky top-0 pb-1"
            style={{ background: "hsl(220, 20%, 6%)" }}>
            {t("cross_sector_combos")}
          </h3>

          {CROSS_SECTOR_COMBOS.map((combo) => {
            const hasAll = combo.requiredIds.every((id) => activeIds.includes(id));
            const hasAny = combo.requiredIds.some((id) => activeIds.includes(id));
            const missingIds = combo.requiredIds.filter((id) => !activeIds.includes(id));
            return (
              <ComboCard
                key={combo.id}
                combo={combo}
                isActive={hasAll}
                isPartial={hasAny && !hasAll}
                missingIds={missingIds}
                currentYear={currentYear}
                activeInvestments={activeInvestments}
              />
            );
          })}

          <TippingMeter score={synergyState.tippingPoint} triggered={synergyState.cascadeTriggered} />
        </div>
      </div>
    </div>
  );
}
