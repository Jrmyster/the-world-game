import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ChevronUp, Atom, Lightbulb, AlertTriangle, Sparkles, TrendingDown } from "lucide-react";
import {
  ADVICE_RULES,
  REVOLUTION_INSIGHTS,
  BUCKY_THEMES,
  getQuote,
} from "../data/buckyQuotes.js";
import { REVOLUTION_CATALOG } from "@/data/revolutions";

// ── Language helpers ──────────────────────────────────────────────────────────

function t(obj, isKhmer) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  if (isKhmer === 'km') return obj.km ?? obj.en;
  // zh / hi / es — fall back to English
  if (isKhmer === 'fr') return obj.fr ?? obj.en;
  return obj.en;
}

function interpolate(template, vitals) {
  return template
    .replace("{{energy}}", Math.round(vitals.energy))
    .replace("{{food}}", Math.round(vitals.food))
    .replace("{{water}}", Math.round(vitals.water))
    .replace("{{education}}", Math.round(vitals.education))
    .replace("{{health}}", Math.round(vitals.health))
    .replace("{{biodiversity}}", Math.round(vitals.biodiversity));
}

// ── Style helpers ─────────────────────────────────────────────────────────────

function typeColor(type) {
  switch (type) {
    case "warning":     return { text: "hsl(38, 95%, 60%)",  border: "hsl(38, 80%, 35%)",  bg: "hsl(38, 80%, 8%)" };
    case "opportunity": return { text: "hsl(185, 90%, 55%)", border: "hsl(185, 70%, 30%)", bg: "hsl(185, 80%, 7%)" };
    case "wisdom":      return { text: "hsl(270, 70%, 70%)", border: "hsl(270, 50%, 30%)", bg: "hsl(270, 60%, 7%)" };
    case "discovery":   return { text: "hsl(140, 80%, 55%)", border: "hsl(140, 60%, 25%)", bg: "hsl(140, 70%, 6%)" };
    default:            return { text: "hsl(185, 90%, 55%)", border: "hsl(185, 70%, 30%)", bg: "hsl(185, 80%, 7%)" };
  }
}

function TypeIcon({ type, size = 12 }) {
  switch (type) {
    case "warning":     return <AlertTriangle size={size} />;
    case "opportunity": return <Lightbulb size={size} />;
    case "discovery":   return <Sparkles size={size} />;
    default:            return <Atom size={size} />;
  }
}

// ── Language toggle button pair ───────────────────────────────────────────────

function LangToggle({ isKhmer, onChange }) {
  return (
    <div className="flex items-center gap-1">
      {[
        { value: 'en', label: "EN" },
        { value: 'km', label: "ខ្មែរ" },
        { value: 'fr', label: "FR" },
        { value: 'de', label: "DE" },
      ].map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className="px-2 py-0.5 rounded text-[0.5rem] font-mono transition-colors"
          style={{
            background: isKhmer === value ? "hsl(185, 80%, 15%)" : "transparent",
            border: `1px solid ${isKhmer === value ? "hsl(185, 80%, 40%)" : "hsl(185, 20%, 20%)"}`,
            color: isKhmer === value ? "hsl(185, 90%, 65%)" : "hsl(185, 20%, 38%)",
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// ── Doing More With Less tracker ──────────────────────────────────────────────

function EphemeralizationMeter({ discoveredRevolutions, isKhmer }) {
  const totalPossible = REVOLUTION_CATALOG.reduce((s, r) => s + Math.abs(r.extractionDelta), 0);
  const achieved = discoveredRevolutions.reduce((s, dr) => {
    const rev = REVOLUTION_CATALOG.find((r) => r.id === dr.id);
    return s + (rev ? Math.abs(rev.extractionDelta) : 0);
  }, 0);
  const pct = totalPossible > 0 ? Math.round((achieved / totalPossible) * 100) : 0;

  const label      = isKhmer === 'km' ? "ធ្វើបានច្រើន ដោយប្រើតិច" : "Doing More With Less";
  const discovered = isKhmer === 'km' ? "ការរកឃើញ" : "discoveries";
  const reduced    = isKhmer === 'km' ? "% ការទាញយកត្រូវបានកាត់បន្ថយ" : "% extraction reduced";

  return (
    <div className="rounded-lg p-3" style={{ background: "hsl(140, 60%, 5%)", border: "1px solid hsl(140, 50%, 18%)" }}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <TrendingDown size={11} style={{ color: "hsl(140, 80%, 55%)" }} />
          <span className="font-mono text-[0.55rem] uppercase tracking-widest" style={{ color: "hsl(140, 60%, 55%)" }}>
            {label}
          </span>
        </div>
        <span className="font-mono text-[0.65rem] font-bold" style={{ color: "hsl(140, 90%, 60%)" }}>
          −{achieved}%
        </span>
      </div>

      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(140, 40%, 10%)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, hsl(140,80%,40%), hsl(185,90%,55%))" }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>

      <div className="flex items-center justify-between mt-1.5">
        <span className="font-mono text-[0.5rem]" style={{ color: "hsl(140, 40%, 38%)" }}>
          {discoveredRevolutions.length} / {REVOLUTION_CATALOG.length} {discovered}
        </span>
        <span className="font-mono text-[0.5rem]" style={{ color: "hsl(140, 50%, 42%)" }}>
          {pct}{reduced}
        </span>
      </div>
    </div>
  );
}

// ── Advice card ───────────────────────────────────────────────────────────────

function AdviceCard({ rule, vitals, isKhmer }) {
  const colors = typeColor(rule.type);
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.25 }}
      className="rounded-lg p-3"
      style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
    >
      <div className="flex items-start gap-2 mb-1.5">
        <span style={{ color: colors.text, marginTop: 1 }}>
          <TypeIcon type={rule.type} size={11} />
        </span>
        <span className="font-mono text-[0.58rem] font-bold uppercase tracking-widest leading-tight" style={{ color: colors.text }}>
          {t(rule.headline, isKhmer)}
        </span>
      </div>
      <p
        className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-sm" : "font-mono text-[0.56rem]"}`}
        style={{ color: "hsl(185, 20%, 60%)" }}
      >
        {interpolate(t(rule.message, isKhmer), vitals)}
      </p>
      {rule.cta && (
        <p
          className={`mt-1.5 uppercase tracking-widest ${isKhmer === 'km' ? "text-xs" : "font-mono text-[0.52rem]"}`}
          style={{ color: colors.text, opacity: 0.85 }}
        >
          &rarr; {t(rule.cta, isKhmer)}
        </p>
      )}
    </motion.div>
  );
}

// ── Revolution insight card ───────────────────────────────────────────────────

function RevolutionInsightCard({ revolutionId, onDismiss, isKhmer }) {
  const insight = REVOLUTION_INSIGHTS[revolutionId];
  const rev = REVOLUTION_CATALOG.find((r) => r.id === revolutionId);
  if (!insight || !rev) return null;

  const colors = typeColor("discovery");
  const label  = isKhmer === 'km' ? "ការរកឃើញថ្មី — ការយល់ដឹងរបស់ Bucky" : "New Discovery — Bucky's Insight";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      className="rounded-lg p-3 relative"
      style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
    >
      <button onClick={onDismiss} className="absolute top-2 right-2" style={{ color: "hsl(185, 20%, 35%)" }}>
        <X size={10} />
      </button>

      <div className="flex items-center gap-1.5 mb-1.5">
        <Sparkles size={10} style={{ color: colors.text }} />
        <span className="font-mono text-[0.5rem] uppercase tracking-widest" style={{ color: colors.text }}>
          {label}
        </span>
      </div>

      <p className="font-mono text-[0.6rem] font-bold uppercase tracking-widest mb-1" style={{ color: rev.color }}>
        {rev.shortName}
      </p>
      <p className="font-mono text-[0.58rem] font-bold uppercase tracking-widest mb-1" style={{ color: colors.text }}>
        {t(insight.headline, isKhmer)}
      </p>
      <p
        className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-sm" : "font-mono text-[0.55rem]"}`}
        style={{ color: "hsl(185, 20%, 58%)" }}
      >
        {t(insight.message, isKhmer)}
      </p>
    </motion.div>
  );
}

// ── Main BuckyAgent Component ─────────────────────────────────────────────────

export default function BuckyAgent({ vitals, discoveredRevolutions = [], allocation }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isKhmer, setIsKhmer] = useState('en');
  const [dismissedInsight, setDismissedInsight] = useState(null);
  const [lastRevCount, setLastRevCount] = useState(0);
  const [newRevId, setNewRevId] = useState(null);
  const [rotatingQuote, setRotatingQuote] = useState(() => getQuote("design_science"));
  const [quoteThemeIdx, setQuoteThemeIdx] = useState(0);

  const themeKeys = Object.keys(BUCKY_THEMES);

  // Detect new revolution discovery
  useEffect(() => {
    if (discoveredRevolutions.length > lastRevCount) {
      const latest = discoveredRevolutions[discoveredRevolutions.length - 1];
      if (latest && REVOLUTION_INSIGHTS[latest.id]) {
        setNewRevId(latest.id);
        setDismissedInsight(null);
        setIsOpen(true);
      }
      setLastRevCount(discoveredRevolutions.length);
    }
  }, [discoveredRevolutions.length]);

  // Rotate ambient quote every 18 seconds
  useEffect(() => {
    const t = setInterval(() => {
      const nextIdx = (quoteThemeIdx + 1) % themeKeys.length;
      setQuoteThemeIdx(nextIdx);
      setRotatingQuote(getQuote(themeKeys[nextIdx]));
    }, 18000);
    return () => clearInterval(t);
  }, [quoteThemeIdx, themeKeys]);

  // Active advice rules
  const activeRules = useMemo(() => {
    if (!vitals) return [];
    return ADVICE_RULES.filter((r) => r.condition(vitals)).slice(0, 3);
  }, [vitals?.energy, vitals?.food, vitals?.water, vitals?.education, vitals?.health, vitals?.biodiversity]);

  const hasPendingInsight = newRevId && dismissedInsight !== newRevId;
  const notificationCount = activeRules.length + (hasPendingInsight ? 1 : 0);

  const noActiveState = activeRules.length === 0 && !hasPendingInsight;
  const noActiveMsg = isKhmer
    ? "ជីវសញ្ញាណទាំងអស់ស្ថិតក្នុងដែនអាចទទួលយកបាន ។ បន្តវិនិយោគក្នុងការរកឃើញ ដើម្បីសម្រេចចក្ខុវិស័យ Fuller ។"
    : "All vital signs within acceptable range. Continue investing in Design Science discoveries to achieve Fuller's vision of ephemeralization.";

  return (
    <>
      {/* FAB */}
      <motion.button
        onClick={() => setIsOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-3 py-2.5 rounded-full"
        style={{
          background: "linear-gradient(135deg, hsl(220 25% 10% / 0.92), hsl(185 60% 8% / 0.92))",
          border: "1px solid hsl(185, 90%, 45%)",
          boxShadow: isOpen
            ? "0 0 24px hsl(185 90% 45% / 0.5), 0 0 48px hsl(185 90% 45% / 0.15)"
            : "0 0 12px hsl(185 90% 45% / 0.25)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <Atom size={15} style={{ color: "hsl(185, 90%, 60%)" }} className={isOpen ? "" : "animate-pulse"} />
        <span className="font-mono text-[0.6rem] uppercase tracking-widest" style={{ color: "hsl(185, 90%, 65%)" }}>
          Bucky Agent
        </span>
        {notificationCount > 0 && !isOpen && (
          <span
            className="w-4 h-4 rounded-full font-mono text-[0.5rem] flex items-center justify-center"
            style={{ background: "hsl(38, 90%, 55%)", color: "hsl(220, 20%, 6%)", fontWeight: 700 }}
          >
            {notificationCount}
          </span>
        )}
        {isOpen
          ? <ChevronDown size={12} style={{ color: "hsl(185, 50%, 55%)" }} />
          : <ChevronUp   size={12} style={{ color: "hsl(185, 50%, 55%)" }} />
        }
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="bucky-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-20 right-5 z-50 w-80 max-h-[72vh] overflow-y-auto rounded-xl flex flex-col gap-3 p-4"
            style={{
              background: "linear-gradient(160deg, hsl(220 25% 8% / 0.95), hsl(185 40% 5% / 0.97))",
              border: "1px solid hsl(185 80% 35% / 0.5)",
              boxShadow: "0 0 40px hsl(185 90% 45% / 0.12), 0 8px 32px rgba(0,0,0,0.6)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              scrollbarWidth: "none",
            }}
          >
            {/* Holographic scan-line overlay */}
            <div
              className="absolute inset-0 rounded-xl pointer-events-none"
              style={{
                background:
                  "repeating-linear-gradient(0deg, transparent, transparent 3px, hsl(185 90% 50% / 0.022) 3px, hsl(185 90% 50% / 0.022) 4px)",
              }}
            />

            {/* Header row: title + close */}
            <div className="relative shrink-0">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Atom size={14} style={{ color: "hsl(185, 90%, 55%)" }} />
                  <span className="font-mono text-[0.65rem] font-bold uppercase tracking-widest" style={{ color: "hsl(185, 90%, 65%)" }}>
                    The Bucky Agent
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <LangToggle isKhmer={isKhmer} onChange={setIsKhmer} />
                  <button onClick={() => setIsOpen(false)} style={{ color: "hsl(185, 20%, 35%)" }}>
                    <X size={12} />
                  </button>
                </div>
              </div>
              <p className="font-mono text-[0.5rem] uppercase tracking-widest" style={{ color: "hsl(185, 30%, 35%)" }}>
                {isKhmer
                  ? "បញ្ញាវិទ្យាសាស្ត្ររចនា — R. Buckminster Fuller (1895–1983)"
                  : "Design Science Intelligence — R. Buckminster Fuller (1895–1983)"}
              </p>
            </div>

            {/* Rotating ambient quote */}
            <div
              className="relative rounded-lg px-3 py-2.5 shrink-0"
              style={{ background: "hsl(270, 40%, 6%)", border: "1px solid hsl(270, 40%, 20%)" }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${rotatingQuote.en}-${isKhmer}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`italic leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-sm" : "font-mono text-[0.56rem]"}`}
                  style={{ color: "hsl(270, 50%, 68%)" }}
                >
                  "{t(rotatingQuote, isKhmer)}"
                </motion.p>
              </AnimatePresence>
              <p className="font-mono text-[0.48rem] mt-1 uppercase tracking-widest" style={{ color: "hsl(270, 30%, 38%)" }}>
                — R. Buckminster Fuller
              </p>
            </div>

            {/* Revolution insight (dismissable) */}
            <AnimatePresence>
              {hasPendingInsight && (
                <RevolutionInsightCard
                  key={newRevId}
                  revolutionId={newRevId}
                  onDismiss={() => setDismissedInsight(newRevId)}
                  isKhmer={isKhmer}
                />
              )}
            </AnimatePresence>

            {/* Active advice rules */}
            {activeRules.length > 0 && (
              <div className="flex flex-col gap-2 relative">
                <span className="font-mono text-[0.52rem] uppercase tracking-widest" style={{ color: "hsl(185, 20%, 35%)" }}>
                  {isKhmer === 'km' ? "ការណែនាំយុទ្ធសាស្ត្រ" : "Strategic Guidance"}
                </span>
                <AnimatePresence>
                  {activeRules.map((rule) => (
                    <AdviceCard key={rule.id} rule={rule} vitals={vitals} isKhmer={isKhmer} />
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* No active warnings state */}
            {noActiveState && (
              <div className="rounded-lg px-3 py-2.5" style={{ background: "hsl(185, 60%, 5%)", border: "1px solid hsl(185, 40%, 12%)" }}>
                <p
                  className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-sm" : "font-mono text-[0.56rem]"}`}
                  style={{ color: "hsl(185, 20%, 50%)" }}
                >
                  {noActiveMsg}
                </p>
              </div>
            )}

            {/* Doing More with Less tracker */}
            <EphemeralizationMeter discoveredRevolutions={discoveredRevolutions} isKhmer={isKhmer} />

            {/* Footer */}
            <p className="font-mono text-[0.46rem] text-center shrink-0" style={{ color: "hsl(185, 20%, 26%)" }}>
              {isKhmer
                ? "ប្រព័ន្ធប្រឹក្សា WORLD GAME — បញ្ញាវិទ្យាសាស្ត្ររចនា"
                : "WORLD GAME ADVISORY SYSTEM — DESIGN SCIENCE INTELLIGENCE"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
