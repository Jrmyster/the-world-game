/**
 * ResearchLab — Design Science Discovery Panel
 *
 * Players earn discoveries by meeting criteria (literacy + efficiency thresholds),
 * NOT by spending currency. Each revolution embodies Fuller's Ephemeralization.
 *
 * Layout:
 *  Left: Discovery Cards (criteria progress + DISCOVER button)
 *  Right: Active Discovery effects + Efficiency ledger
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock, Unlock, CheckCircle, XCircle, FlaskConical,
  Zap, Droplets, Wheat, BookOpen, Heart, Globe, Building2,
  TrendingDown, TrendingUp, Sparkles, BookOpenCheck,
} from "lucide-react";
import { ScienceModal } from "./ScienceModal";
import { contentLibrary } from "../contentLibrary.js";
import { useTrans } from "@/context/LanguageContext";
import {
  REVOLUTION_CATALOG,
  checkCriterion,
  isRevolutionUnlockable,
  type Revolution,
  type DiscoveredRevolution,
  type CheckInput,
} from "@/data/revolutions";
import type { VitalSigns } from "@/data/worldGameData";
import type { ActiveInvestment } from "@/data/synergyEngine";

// ── Icon map ────────────────────────────────────────────────────────────────────

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  materials: Building2,
  energy: Zap,
  health: Heart,
  knowledge: Globe,
  food: Wheat,
};


// ── Criterion row ───────────────────────────────────────────────────────────────

function CriterionRow({ criterion, met }: { criterion: Revolution["unlockCriteria"][0]; met: boolean }) {
  return (
    <div className="flex items-center gap-2 py-0.5">
      <div className="shrink-0">
        {met
          ? <CheckCircle size={10} style={{ color: "hsl(140, 75%, 55%)" }} />
          : <XCircle    size={10} style={{ color: "hsl(0, 70%, 50%)" }} />
        }
      </div>
      <span className="hud-text text-[0.58rem] leading-tight" style={{
        color: met ? "hsl(140, 60%, 65%)" : "hsl(185, 20%, 45%)",
      }}>
        {criterion.label}
      </span>
    </div>
  );
}

// ── Revolution Card ─────────────────────────────────────────────────────────────

function RevolutionCard({
  rev, checkInput, isDiscovered, discoveredYear, onDiscover, onLearnMore,
}: {
  rev: Revolution;
  checkInput: CheckInput;
  isDiscovered: boolean;
  discoveredYear?: number;
  onDiscover: (id: string) => void;
  onLearnMore: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const t = useTrans();
  const IconEl = CATEGORY_ICONS[rev.category] ?? FlaskConical;
  const hasContent = rev.id in contentLibrary;

  const criteriaResults = rev.unlockCriteria.map((c) => ({
    criterion: c,
    met: checkCriterion(c, checkInput),
  }));
  const metCount = criteriaResults.filter((r) => r.met).length;
  const allMet = metCount === criteriaResults.length;
  const canDiscover = allMet && !isDiscovered && !rev.isLegacyTech;

  const borderColor = isDiscovered
    ? `${rev.color}88`
    : canDiscover
      ? `${rev.color}66`
      : "hsl(185, 20%, 14%)";

  const bgColor = isDiscovered
    ? `${rev.color.replace("hsl(", "hsla(").replace(")", ", 0.12)")}`
    : canDiscover
      ? `${rev.color.replace("hsl(", "hsla(").replace(")", ", 0.06)")}`
      : "hsl(220, 20%, 8%)";

  return (
    <motion.div
      layout
      className="rounded-lg overflow-hidden"
      style={{ background: bgColor, border: `1px solid ${borderColor}` }}
    >
      {/* Header */}
      <div
        className="flex items-start gap-2.5 p-2.5 cursor-pointer"
        onClick={() => setExpanded((e) => !e)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setExpanded((x) => !x)}
      >
        {/* Icon */}
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
          style={{
            background: `${rev.color.replace("hsl(", "hsla(").replace(")", ", 0.15)")}`,
            border: `1px solid ${rev.color}44`,
          }}
        >
          <IconEl size={13} style={{ color: isDiscovered || canDiscover ? rev.color : "hsl(185, 20%, 35%)" }} />
        </div>

        {/* Name + state badge */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1 mb-0.5">
            <span
              className="hud-text text-[0.65rem] font-bold leading-tight truncate"
              style={{ color: isDiscovered ? rev.color : canDiscover ? rev.color : "hsl(185, 20%, 50%)" }}
            >
              {rev.shortName.toUpperCase()}
            </span>

            {isDiscovered ? (
              <span
                className="hud-text text-[0.5rem] px-1.5 py-0.5 rounded shrink-0 flex items-center gap-1"
                style={{ background: `${rev.color}1a`, color: rev.color, border: `1px solid ${rev.color}44` }}
              >
                <Sparkles size={7} />
                {t("discovered_badge")} {discoveredYear}
              </span>
            ) : canDiscover ? (
              <span
                className="hud-text text-[0.5rem] px-1.5 py-0.5 rounded shrink-0 animate-pulse"
                style={{ background: "hsl(140, 70%, 40%, 0.2)", color: "hsl(140, 80%, 60%)", border: "1px solid hsl(140, 70%, 40%, 0.5)" }}
              >
                {t("ready_discover")}
              </span>
            ) : (
              <span
                className="hud-text text-[0.5rem] px-1.5 py-0.5 rounded shrink-0"
                style={{ background: "hsl(220, 20%, 13%)", color: "hsl(185, 20%, 35%)", border: "1px solid hsl(185, 20%, 16%)" }}
              >
                {metCount}/{criteriaResults.length}
              </span>
            )}
          </div>

          <p className="hud-text text-[0.58rem] leading-snug" style={{ color: "hsl(185, 20%, 48%)" }}>
            {rev.tagline}
          </p>
        </div>
      </div>

      {/* Expanded detail */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3 space-y-2.5" style={{ borderTop: "1px solid hsl(185, 20%, 12%)" }}>
              {/* Description */}
              <p className="hud-text text-[0.6rem] leading-relaxed pt-2" style={{ color: "hsl(185, 20%, 55%)" }}>
                {rev.description}
              </p>

              {/* Unlock criteria */}
              <div>
                <div className="hud-text text-[0.55rem] mb-1" style={{ color: "hsl(185, 20%, 38%)", letterSpacing: "0.1em" }}>
                  {t("unlock_criteria")}
                </div>
                {criteriaResults.map((r, i) => (
                  <CriterionRow key={i} criterion={r.criterion} met={r.met} />
                ))}
              </div>

              {/* Vital impacts */}
              <div>
                <div className="hud-text text-[0.55rem] mb-1.5" style={{ color: "hsl(185, 20%, 38%)", letterSpacing: "0.1em" }}>
                  {t("global_impact")}
                </div>
                <div className="space-y-1">
                  {rev.vitalImpacts.map((impact, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <TrendingUp size={9} style={{ color: "hsl(140, 75%, 55%)", shrink: 0 }} />
                      <span className="hud-text text-[0.58rem]" style={{ color: "hsl(140, 60%, 65%)" }}>
                        {impact.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Efficiency */}
              <div
                className="rounded px-2 py-1.5 flex items-center gap-2"
                style={{
                  background: "hsl(140, 70%, 8%, 0.5)",
                  border: "1px solid hsl(140, 60%, 20%)",
                }}
              >
                <TrendingDown size={10} style={{ color: "hsl(140, 80%, 55%)" }} />
                <span className="hud-text text-[0.58rem]" style={{ color: "hsl(140, 70%, 65%)" }}>
                  {t("efficiency_label")}: {rev.efficiencyGain}
                </span>
              </div>

              {/* Extraction badge */}
              <div className="flex items-center gap-1.5">
                <div
                  className="hud-text text-[0.52rem] px-2 py-0.5 rounded"
                  style={{
                    background: rev.extractionDelta <= 0 ? "hsl(140, 60%, 8%)" : "hsl(0, 70%, 10%)",
                    color: rev.extractionDelta <= 0 ? "hsl(140, 70%, 55%)" : "hsl(0, 80%, 60%)",
                    border: `1px solid ${rev.extractionDelta <= 0 ? "hsl(140, 60%, 20%)" : "hsl(0, 70%, 25%)"}`,
                  }}
                >
                  {rev.extractionDelta <= 0
                    ? `${t("extraction_label")} ${rev.extractionDelta}% (${t("ephem_badge")})`
                    : `${t("extraction_label")} +${rev.extractionDelta}% (${t("legacy_blocked")})`}
                </div>
              </div>

              {/* Origin */}
              <div className="hud-text text-[0.55rem]" style={{ color: "hsl(185, 20%, 38%)" }}>
                {t("origin_label")}: {rev.originLabel.toUpperCase()}
              </div>

              {/* Discover button */}
              {!isDiscovered && (
                <button
                  onClick={(e) => { e.stopPropagation(); if (canDiscover) onDiscover(rev.id); }}
                  disabled={!canDiscover}
                  className="w-full py-2 rounded flex items-center justify-center gap-2 transition-all duration-200"
                  style={{
                    background: canDiscover
                      ? `${rev.color.replace("hsl(", "hsla(").replace(")", ", 0.18)")}`
                      : "hsl(220, 20%, 11%)",
                    border: `1px solid ${canDiscover ? rev.color + "66" : "hsl(185, 20%, 16%)"}`,
                    color: canDiscover ? rev.color : "hsl(185, 20%, 30%)",
                    cursor: canDiscover ? "pointer" : "not-allowed",
                    opacity: canDiscover ? 1 : 0.5,
                    boxShadow: canDiscover ? `0 0 12px ${rev.color}22` : "none",
                  }}
                >
                  {canDiscover
                    ? <><Unlock size={12} /> <span className="hud-text text-[0.65rem] font-bold">{t("discover_now")}</span></>
                    : <><Lock   size={12} /> <span className="hud-text text-[0.65rem]">{t("criteria_not_met")}</span></>
                  }
                </button>
              )}

              {/* Learn More button — visible when content library has an entry */}
              {hasContent && (
                <button
                  onClick={(e) => { e.stopPropagation(); onLearnMore(rev.id); }}
                  className="w-full py-1.5 rounded flex items-center justify-center gap-2 transition-all duration-200"
                  style={{
                    background: "hsl(185, 70%, 10%)",
                    border: "1px solid hsl(185, 90%, 40%)",
                    color: "hsl(185, 90%, 55%)",
                    cursor: "pointer",
                    boxShadow: "0 0 8px hsl(185, 90%, 40%, 0.35)",
                  }}
                >
                  <BookOpenCheck size={11} />
                  <span className="hud-text text-[0.6rem] font-bold">{t("learn_more_btn")}</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Research Lab Panel ──────────────────────────────────────────────────────────

interface ResearchLabProps {
  vitals: VitalSigns;
  activeInvestments: ActiveInvestment[];
  currentYear: number;
  discoveredRevolutions: DiscoveredRevolution[];
  onDiscover: (id: string) => void;
}

export default function ResearchLab({
  vitals,
  activeInvestments,
  currentYear,
  discoveredRevolutions,
  onDiscover,
}: ResearchLabProps) {
  const t = useTrans();
  const [selectedDiscovery, setSelectedDiscovery] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  function handleLearnMore(id: string) {
    setSelectedDiscovery(id);
    setModalOpen(true);
  }

  const discoveredIds = discoveredRevolutions.map((d) => d.id);

  const checkInput: CheckInput = {
    vitals,
    activeInvestments,
    currentYear,
    discoveredIds,
  };

  const readyCount = REVOLUTION_CATALOG.filter((r) =>
    !discoveredIds.includes(r.id) && isRevolutionUnlockable(r, checkInput)
  ).length;

  const totalExtractionReduction = discoveredRevolutions.reduce((sum, dr) => {
    const rev = REVOLUTION_CATALOG.find((r) => r.id === dr.id);
    return sum + (rev ? Math.abs(rev.extractionDelta) : 0);
  }, 0);

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Lab header */}
      <div className="flex items-start justify-between gap-3 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <FlaskConical size={13} style={{ color: "hsl(185, 90%, 55%)" }} />
            <span className="hud-text text-[0.7rem] font-bold" style={{ color: "hsl(185, 90%, 60%)", letterSpacing: "0.1em" }}>
              {t("research_lab_section")}
            </span>
          </div>
          <p className="hud-text text-[0.58rem] leading-snug" style={{ color: "hsl(185, 20%, 45%)" }}>
            Meet the criteria to unlock each discovery — no currency required.
            Every revolution reduces resource extraction while improving vital signs.
          </p>
        </div>
        <div className="shrink-0 flex flex-col items-end gap-1">
          {readyCount > 0 && (
            <div
              className="hud-text text-[0.55rem] px-2 py-1 rounded animate-pulse"
              style={{ background: "hsl(140, 70%, 10%)", color: "hsl(140, 80%, 60%)", border: "1px solid hsl(140, 60%, 22%)" }}
            >
              {readyCount} {t("ready_discover")}
            </div>
          )}
          <div
            className="hud-text text-[0.55rem] px-2 py-1 rounded"
            style={{ background: "hsl(220, 20%, 10%)", color: "hsl(185, 30%, 50%)", border: "1px solid hsl(185, 20%, 14%)" }}
          >
            {discoveredIds.length}/{REVOLUTION_CATALOG.length} {t("discovered_badge")}
          </div>
        </div>
      </div>

      {/* Efficiency ledger */}
      {discoveredIds.length > 0 && (
        <div
          className="rounded-lg px-3 py-2 shrink-0"
          style={{ background: "hsl(140, 60%, 6%)", border: "1px solid hsl(140, 50%, 14%)" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingDown size={11} style={{ color: "hsl(140, 80%, 55%)" }} />
              <span className="hud-text text-[0.6rem]" style={{ color: "hsl(140, 70%, 60%)" }}>
                {t("cumulative_extraction")}
              </span>
            </div>
            <span className="hud-text text-[0.7rem] font-bold" style={{ color: "hsl(140, 90%, 60%)" }}>
              −{totalExtractionReduction}%
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {discoveredRevolutions.map((dr) => {
              const rev = REVOLUTION_CATALOG.find((r) => r.id === dr.id);
              if (!rev) return null;
              return (
                <div
                  key={dr.id}
                  className="hud-text text-[0.5rem] px-1.5 py-0.5 rounded flex items-center gap-1"
                  style={{ background: `${rev.color}12`, color: rev.color, border: `1px solid ${rev.color}33` }}
                >
                  <Sparkles size={7} />
                  {rev.shortName} ({dr.discoveredYear})
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Fuller quote */}
      <div
        className="rounded px-3 py-2 shrink-0"
        style={{ background: "hsl(220, 20%, 8%)", border: "1px solid hsl(185, 20%, 12%)" }}
      >
        <p className="hud-text text-[0.58rem] leading-relaxed italic" style={{ color: "hsl(185, 30%, 50%)" }}>
          "We are called to be architects of the future, not its victims."
        </p>
        <p className="hud-text text-[0.52rem] mt-0.5" style={{ color: "hsl(185, 20%, 35%)" }}>
          — R. Buckminster Fuller
        </p>
      </div>

      {/* Two-column discovery grid */}
      <div className="grid grid-cols-1 gap-2 overflow-y-auto" style={{ scrollbarWidth: "none", minHeight: 0 }}>
        {REVOLUTION_CATALOG.map((rev) => {
          const dr = discoveredRevolutions.find((d) => d.id === rev.id);
          return (
            <RevolutionCard
              key={rev.id}
              rev={rev}
              checkInput={checkInput}
              isDiscovered={!!dr}
              discoveredYear={dr?.discoveredYear}
              onDiscover={onDiscover}
              onLearnMore={handleLearnMore}
            />
          );
        })}
      </div>

      {/* Science Modal */}
      {selectedDiscovery && (
        <ScienceModal
          discoveryId={selectedDiscovery}
          open={modalOpen}
          onOpenChange={(open) => {
            setModalOpen(open);
            if (!open) setSelectedDiscovery(null);
          }}
        />
      )}
    </div>
  );
}
