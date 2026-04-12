/**
 * AdvisorSidebar.jsx
 *
 * Persistent right-side panel that houses Bucky's Insights and The Skeptic's
 * Reality Check. On lg+ screens it is permanently visible. On smaller screens
 * it slides in as a drawer from the right.
 *
 * Layout: flex-col with Bucky on top (cyan theme) and Skeptic on the bottom
 * (steel/industrial theme). A shared bilingual toggle at the top applies to
 * all content.
 */
import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Atom, ShieldAlert, TrendingDown, TrendingUp, AlertTriangle,
  Lightbulb, Sparkles, Clock, DollarSign, Users, X, MapPin,
  Zap, AlertOctagon, Users2, Sunrise, Sun, Sunset, Moon,
} from "lucide-react";
import {
  SINGULARITY_BUCKY_QUOTE, FRICTION_CRISIS_QUOTE, COHESION_THRESHOLD,
} from "@/data/singularity";
import {
  ADVICE_RULES, REVOLUTION_INSIGHTS, BUCKY_THEMES, getQuote, CAMBODIA_LOCAL_FOCUS_QUOTE,
} from "../data/buckyQuotes.js";
import {
  FRICTION_RULES, REVOLUTION_CHALLENGES, INERTIA_QUOTES, computeInertia,
} from "../data/skepticQuotes.js";
import { REVOLUTION_CATALOG } from "@/data/revolutions";
import { getTimedGreeting, ui } from "../translations.js";

// ── Language helpers ──────────────────────────────────────────────────────────

function t(obj, isKhmer) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  if (isKhmer === 'km') return obj.km ?? obj.en;
  // zh / hi / es — fall back to English (content not yet translated)
  if (isKhmer === 'fr') return obj.fr ?? obj.en;
  if (isKhmer === 'de') return obj.de ?? obj.en;
  return obj.en;
}

function interpolate(str, vitals, discoveries) {
  return String(str ?? "")
    .replace("{{energy}}", Math.round(vitals?.energy ?? 0))
    .replace("{{water}}", Math.round(vitals?.water ?? 0))
    .replace("{{food}}", Math.round(vitals?.food ?? 0))
    .replace("{{education}}", Math.round(vitals?.education ?? 0))
    .replace("{{health}}", Math.round(vitals?.health ?? 0))
    .replace("{{biodiversity}}", Math.round(vitals?.biodiversity ?? 0))
    .replace("{{discoveries}}", discoveries?.length ?? 0);
}

// ── Time-aware greeting helpers ───────────────────────────────────────────────

/**
 * Resolves the greeting key. When Solar Sync (themeMode === 'auto') is active,
 * the solar phase drives the selection so the greeting matches the visual theme.
 * Otherwise the user's local clock is used.
 */
function resolveGreetingKey(themeMode, solarPhase) {
  if (themeMode === "auto" && solarPhase) {
    switch (solarPhase) {
      case "dawn":     return "greeting_morning";
      case "day":      return "greeting_afternoon";
      case "twilight": return "greeting_evening";
      case "night":    return "greeting_night";
    }
  }
  return getTimedGreeting();
}

function greetingIcon(key, size = 10) {
  switch (key) {
    case "greeting_morning":   return <Sunrise size={size} />;
    case "greeting_afternoon": return <Sun     size={size} />;
    case "greeting_evening":   return <Sunset  size={size} />;
    case "greeting_night":     return <Moon    size={size} />;
    default:                   return <Sun     size={size} />;
  }
}

function greetingColors(key) {
  switch (key) {
    case "greeting_morning":   return { text: "hsl(38, 90%, 60%)",  border: "hsl(38, 70%, 22%)",  bg: "hsl(38, 65%, 5%)" };
    case "greeting_afternoon": return { text: "hsl(55, 85%, 58%)",  border: "hsl(55, 60%, 20%)",  bg: "hsl(55, 60%, 5%)" };
    case "greeting_evening":   return { text: "hsl(270, 60%, 65%)", border: "hsl(270, 40%, 22%)", bg: "hsl(270, 45%, 5%)" };
    case "greeting_night":     return { text: "hsl(185, 80%, 55%)", border: "hsl(185, 50%, 18%)", bg: "hsl(185, 55%, 4%)" };
    default:                   return { text: "hsl(185, 80%, 55%)", border: "hsl(185, 50%, 18%)", bg: "hsl(185, 55%, 4%)" };
  }
}

function GreetingCard({ greetingKey, isKhmer }) {
  const c    = greetingColors(greetingKey);
  const text = ui(greetingKey, isKhmer);
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-lg px-3 py-2.5 shrink-0"
      style={{ background: c.bg, border: `1px solid ${c.border}` }}
    >
      <div className="flex items-center gap-1.5 mb-1.5">
        <span style={{ color: c.text }}>{greetingIcon(greetingKey, 10)}</span>
        <span className="font-mono text-[0.44rem] uppercase tracking-widest" style={{ color: c.text, opacity: 0.75 }}>
          Advisor Greeting
        </span>
      </div>
      <p
        className={`leading-relaxed ${(isKhmer === "km" || isKhmer === "zh" || isKhmer === "hi") ? "text-xs" : "font-mono text-[0.52rem]"}`}
        style={{ color: c.text, opacity: 0.9 }}
      >
        {text}
      </p>
    </motion.div>
  );
}

// ── Shared language toggle ────────────────────────────────────────────────────

function LangToggle({ isKhmer, onChange, small }) {
  return (
    <div className="flex items-center gap-1">
      {[{ value: 'en', label: "EN" }, { value: 'km', label: "ខ្មែរ" }, { value: 'fr', label: "FR" }, { value: 'de', label: "DE" }, { value: 'zh', label: "中文" }, { value: 'es', label: "ES" }].map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={`px-2 py-0.5 rounded font-mono transition-colors ${small ? "text-[0.46rem]" : "text-[0.5rem]"}`}
          style={{
            background: isKhmer === value ? "hsl(185, 60%, 12%)" : "transparent",
            border: `1px solid ${isKhmer === value ? "hsl(185, 60%, 32%)" : "hsl(220, 15%, 20%)"}`,
            color: isKhmer === value ? "hsl(185, 90%, 65%)" : "hsl(220, 10%, 36%)",
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// ── Type icon picker ──────────────────────────────────────────────────────────

function TypeIcon({ type, size = 11 }) {
  switch (type) {
    case "warning":     return <AlertTriangle size={size} />;
    case "opportunity": return <Lightbulb size={size} />;
    case "discovery":   return <Sparkles size={size} />;
    case "political":   return <Users size={size} />;
    case "economic":    return <DollarSign size={size} />;
    case "timing":      return <Clock size={size} />;
    default:            return <Atom size={size} />;
  }
}

// ── Bucky advice card ─────────────────────────────────────────────────────────

function buckyTypeColors(type) {
  switch (type) {
    case "warning":     return { text: "hsl(38,90%,60%)",  border: "hsl(38,70%,28%)",  bg: "hsl(38,70%,7%)" };
    case "opportunity": return { text: "hsl(185,90%,55%)", border: "hsl(185,60%,25%)", bg: "hsl(185,70%,6%)" };
    case "wisdom":      return { text: "hsl(270,65%,68%)", border: "hsl(270,45%,28%)", bg: "hsl(270,55%,7%)" };
    default:            return { text: "hsl(185,90%,55%)", border: "hsl(185,60%,25%)", bg: "hsl(185,70%,6%)" };
  }
}

function BuckyAdviceCard({ rule, vitals, isKhmer }) {
  const c = buckyTypeColors(rule.type);
  return (
    <div className="rounded-lg p-2.5" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
      <div className="flex items-start gap-1.5 mb-1">
        <span style={{ color: c.text, marginTop: 1 }}><TypeIcon type={rule.type} size={10} /></span>
        <span className="font-mono text-[0.54rem] font-bold uppercase tracking-widest leading-tight" style={{ color: c.text }}>
          {t(rule.headline, isKhmer)}
        </span>
      </div>
      <p className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.52rem]"}`} style={{ color: "hsl(185,15%,56%)" }}>
        {interpolate(t(rule.message, isKhmer), vitals, [])}
      </p>
      {rule.cta && (
        <p className={`mt-1 uppercase tracking-widest opacity-80 ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.48rem]"}`} style={{ color: c.text }}>
          &rarr; {t(rule.cta, isKhmer)}
        </p>
      )}
    </div>
  );
}

// ── Bucky revolution insight card ─────────────────────────────────────────────

function BuckyInsightCard({ revolutionId, onDismiss, isKhmer }) {
  const insight = REVOLUTION_INSIGHTS[revolutionId];
  const rev     = REVOLUTION_CATALOG.find((r) => r.id === revolutionId);
  if (!insight || !rev) return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
      className="rounded-lg p-2.5 relative"
      style={{ background: "hsl(140,60%,5%)", border: "1px solid hsl(140,50%,18%)" }}
    >
      <button onClick={onDismiss} className="absolute top-1.5 right-1.5" style={{ color: "hsl(185,20%,30%)" }}>
        <X size={9} />
      </button>
      <div className="flex items-center gap-1.5 mb-1">
        <Sparkles size={9} style={{ color: "hsl(140,80%,55%)" }} />
        <span className="font-mono text-[0.48rem] uppercase tracking-widest" style={{ color: "hsl(140,70%,55%)" }}>
          {isKhmer === 'km' ? "ការរកឃើញ — ការយល់ដឹង Fuller" : "Discovery — Fuller's Insight"}
        </span>
      </div>
      <p className="font-mono text-[0.52rem] font-bold uppercase tracking-widest mb-0.5" style={{ color: rev.color }}>
        {rev.shortName}
      </p>
      <p className="font-mono text-[0.52rem] font-bold uppercase tracking-widest mb-1" style={{ color: "hsl(140,80%,58%)" }}>
        {t(insight.headline, isKhmer)}
      </p>
      <p className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.5rem]"}`} style={{ color: "hsl(185,15%,54%)" }}>
        {t(insight.message, isKhmer)}
      </p>
    </motion.div>
  );
}

// ── Ephemeralization meter ────────────────────────────────────────────────────

function EphemeralizationMeter({ discoveredRevolutions, isKhmer }) {
  const totalPossible = REVOLUTION_CATALOG.reduce((s, r) => s + Math.abs(r.extractionDelta ?? 0), 0);
  const achieved = discoveredRevolutions.reduce((s, dr) => {
    const rev = REVOLUTION_CATALOG.find((r) => r.id === dr.id);
    return s + (rev ? Math.abs(rev.extractionDelta ?? 0) : 0);
  }, 0);
  const pct = totalPossible > 0 ? Math.round((achieved / totalPossible) * 100) : 0;
  const label      = isKhmer === 'km' ? "ធ្វើបានច្រើន ដោយប្រើតិច" : "Doing More With Less";
  const discovered = isKhmer === 'km' ? "ការរកឃើញ" : "discoveries";
  const reduced    = isKhmer === 'km' ? "% ការទាញយក↓" : "% extraction reduced";
  return (
    <div className="rounded-lg p-2.5" style={{ background: "hsl(140,50%,4%)", border: "1px solid hsl(140,40%,14%)" }}>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <TrendingDown size={10} style={{ color: "hsl(140,80%,50%)" }} />
          <span className="font-mono text-[0.5rem] uppercase tracking-widest" style={{ color: "hsl(140,55%,50%)" }}>
            {label}
          </span>
        </div>
        <span className="font-mono text-[0.58rem] font-bold" style={{ color: "hsl(140,90%,55%)" }}>
          −{achieved}%
        </span>
      </div>
      <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: "hsl(140,30%,9%)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, hsl(140,80%,38%), hsl(185,90%,50%))" }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="font-mono text-[0.44rem]" style={{ color: "hsl(140,35%,34%)" }}>
          {discoveredRevolutions.length}/{REVOLUTION_CATALOG.length} {discovered}
        </span>
        <span className="font-mono text-[0.44rem]" style={{ color: "hsl(140,45%,38%)" }}>
          {pct}{reduced}
        </span>
      </div>
    </div>
  );
}

// ── Political Inertia meter ───────────────────────────────────────────────────

function InertiaBar({ inertia, isKhmer }) {
  const label    = isKhmer === 'km' ? "ការស្ទះនយោបាយ" : "Political Inertia";
  const subLabel = isKhmer === 'km' ? "ការអប់រំ + ការចុះឈ្មោះ ជួយ↓" : "Education & Literacy reduce this";
  const color    = inertia > 65 ? "hsl(0,70%,52%)" : inertia > 40 ? "hsl(38,88%,52%)" : "hsl(140,70%,48%)";
  return (
    <div className="rounded-lg p-2.5" style={{ background: "hsl(210,12%,6%)", border: "1px solid hsl(210,10%,16%)" }}>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <TrendingUp size={10} style={{ color: "hsl(16,70%,52%)" }} />
          <span className="font-mono text-[0.5rem] uppercase tracking-widest" style={{ color: "hsl(200,10%,44%)" }}>
            {label}
          </span>
        </div>
        <span className="font-mono text-[0.58rem] font-bold" style={{ color }}>
          {inertia}%
        </span>
      </div>
      <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: "hsl(210,12%,11%)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, hsl(0,55%,40%))` }}
          initial={{ width: 0 }}
          animate={{ width: `${inertia}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <p className="font-mono text-[0.44rem] mt-1" style={{ color: "hsl(200,10%,30%)" }}>{subLabel}</p>
    </div>
  );
}

// ── Skeptic friction card ─────────────────────────────────────────────────────

function frictionMeta(type) {
  switch (type) {
    case "political":    return { color: "hsl(16,78%,54%)",  border: "hsl(16,58%,24%)",  bg: "hsl(16,58%,6%)" };
    case "economic":     return { color: "hsl(45,88%,52%)",  border: "hsl(45,65%,24%)",  bg: "hsl(45,65%,5%)" };
    case "coordination": return { color: "hsl(200,60%,56%)", border: "hsl(200,40%,24%)", bg: "hsl(200,50%,5%)" };
    case "timing":       return { color: "hsl(270,50%,62%)", border: "hsl(270,35%,25%)", bg: "hsl(270,40%,5%)" };
    default:             return { color: "hsl(16,70%,54%)",  border: "hsl(16,50%,22%)",  bg: "hsl(16,55%,5%)" };
  }
}

function FrictionCard({ rule, vitals, discoveries, isKhmer }) {
  const c = frictionMeta(rule.type);
  return (
    <div className="rounded-lg p-2.5" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
      <div className="flex items-start gap-1.5 mb-1">
        <span style={{ color: c.color, marginTop: 1 }}><TypeIcon type={rule.type} size={10} /></span>
        <span className="font-mono text-[0.54rem] font-bold uppercase tracking-widest leading-tight" style={{ color: c.color }}>
          {t(rule.headline, isKhmer)}
        </span>
      </div>
      <p className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.52rem]"}`} style={{ color: "hsl(200,8%,52%)" }}>
        {interpolate(t(rule.message, isKhmer), vitals, discoveries)}
      </p>
    </div>
  );
}

// ── Skeptic revolution challenge card ────────────────────────────────────────

function SkepticChallengeCard({ revolutionId, onDismiss, isKhmer }) {
  const data = REVOLUTION_CHALLENGES[revolutionId];
  const rev  = REVOLUTION_CATALOG.find((r) => r.id === revolutionId);
  if (!data || !rev) return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
      className="rounded-lg p-2.5 relative"
      style={{ background: "hsl(16,55%,5%)", border: "1px solid hsl(16,45%,18%)" }}
    >
      <button onClick={onDismiss} className="absolute top-1.5 right-1.5" style={{ color: "hsl(200,10%,28%)" }}>
        <X size={9} />
      </button>
      <div className="flex items-center gap-1.5 mb-1">
        <ShieldAlert size={9} style={{ color: "hsl(16,75%,56%)" }} />
        <span className="font-mono text-[0.48rem] uppercase tracking-widest" style={{ color: "hsl(16,65%,52%)" }}>
          {isKhmer === 'km' ? "ការផ្ទៀងផ្ទាត់ប្រចាំថ្ងៃ" : "Reality Check"}
        </span>
      </div>
      <p className="font-mono text-[0.52rem] font-bold uppercase tracking-widest mb-0.5" style={{ color: rev.color }}>
        {rev.shortName}
      </p>
      <p className="font-mono text-[0.52rem] font-bold uppercase tracking-widest mb-1" style={{ color: "hsl(16,75%,56%)" }}>
        {t(data.headline, isKhmer)}
      </p>
      <p className={`leading-relaxed mb-1.5 ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.5rem]"}`} style={{ color: "hsl(200,8%,52%)" }}>
        {t(data.challenge, isKhmer)}
      </p>
      <div className="rounded px-1.5 py-1" style={{ background: "hsl(210,12%,7%)", border: "1px solid hsl(210,10%,14%)" }}>
        <p className="font-mono text-[0.45rem] uppercase tracking-widest" style={{ color: "hsl(200,8%,34%)" }}>
          {isKhmer === 'km' ? "ប្រភព" : "Source"}:&nbsp;
          <span style={{ color: "hsl(16,62%,46%)" }}>{t(data.inertia_source, isKhmer)}</span>
        </p>
      </div>
    </motion.div>
  );
}

// ── Sidebar panel content ─────────────────────────────────────────────────────

function SidebarContent({
  vitals, discoveredRevolutions, activeInvestments, allocation, isKhmer,
  buckyInsightId, onDismissBucky,
  skepticChallengeId, onDismissSkeptic,
  localFocus,
  cohesion = 0,
  singularityState = "none",
  horizontal = false,
  themeMode,
  solarPhase,
}) {
  const greetingKey = resolveGreetingKey(themeMode, solarPhase);

  const [buckyQuote, setBuckyQuote] = useState(() => getQuote("design_science"));
  const [quoteThemeIdx, setQuoteThemeIdx] = useState(0);
  const [skepticQuoteIdx, setSkepticQuoteIdx] = useState(0);
  const themeKeys = Object.keys(BUCKY_THEMES);

  useEffect(() => {
    const timer = setInterval(() => {
      const next = (quoteThemeIdx + 1) % themeKeys.length;
      setQuoteThemeIdx(next);
      setBuckyQuote(getQuote(themeKeys[next]));
    }, 18000);
    return () => clearInterval(timer);
  }, [quoteThemeIdx]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSkepticQuoteIdx((i) => (i + 1) % INERTIA_QUOTES.length);
    }, 22000);
    return () => clearInterval(timer);
  }, []);

  const activeAdvice = useMemo(() => {
    if (!vitals) return [];
    return ADVICE_RULES.filter((r) => r.condition(vitals)).slice(0, 2);
  }, [vitals?.energy, vitals?.food, vitals?.water, vitals?.education, vitals?.health, vitals?.biodiversity]);

  const activeFriction = useMemo(() => {
    if (!vitals) return [];
    return FRICTION_RULES.filter((r) => r.condition(vitals, discoveredRevolutions)).slice(0, 2);
  }, [vitals?.energy, vitals?.water, vitals?.education, discoveredRevolutions?.length]);

  const inertia = useMemo(
    () => computeInertia(vitals, allocation, activeInvestments, discoveredRevolutions),
    [vitals?.education, allocation?.education, activeInvestments?.length, discoveredRevolutions?.length]
  );

  const skepticQuote = INERTIA_QUOTES[skepticQuoteIdx];

  return (
    <div className={horizontal
      ? "grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border min-h-full"
      : "flex flex-col h-full overflow-hidden"}>

      {/* ── Bucky Section ── */}
      <div className={horizontal
        ? "flex flex-col gap-3 p-6 overflow-y-auto"
        : "flex-[3] min-h-0 overflow-y-auto flex flex-col gap-2.5 p-3 pb-2"}
        style={{ scrollbarWidth: "none" }}>
        {/* Section header */}
        <div className="flex items-center gap-2 shrink-0">
          <Atom size={12} style={{ color: "hsl(185,90%,55%)" }} />
          <span className="font-mono text-[0.58rem] font-bold uppercase tracking-widest" style={{ color: "hsl(185,90%,62%)" }}>
            {isKhmer === 'km' ? "ចក្ខុវិស័យ Fuller" : "Bucky's Insights"}
          </span>
        </div>

        {/* Time-aware greeting */}
        <AnimatePresence mode="wait">
          <GreetingCard key={greetingKey} greetingKey={greetingKey} isKhmer={isKhmer} />
        </AnimatePresence>

        {/* Quote block — singularity override, Cambodia-specific, or rotating */}
        <AnimatePresence mode="wait">
          {singularityState === "great_transition" ? (
            <motion.div
              key="singularity-bucky"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.5 }}
              className="rounded-lg overflow-hidden shrink-0"
              style={{ border: "1.5px solid hsl(80, 65%, 42%, 0.7)", background: "hsl(80, 30%, 5%)" }}
            >
              <div
                className="flex items-center gap-2 px-3 py-1.5"
                style={{ background: "hsl(80, 55%, 40%, 0.15)", borderBottom: "1px solid hsl(80, 50%, 35%, 0.3)" }}
              >
                <Zap size={9} style={{ color: "hsl(80, 85%, 52%)" }} />
                <span className="font-mono text-[0.48rem] uppercase tracking-widest" style={{ color: "hsl(80, 75%, 55%)" }}>
                  {isKhmer === 'km' ? "ការផ្លាស់ប្ដូរធំ — ២០៤៥" : "The Great Transition — 2045"}
                </span>
              </div>
              <div className="px-3 py-2.5">
                <p className={`italic leading-relaxed mb-2 ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.52rem]"}`}
                  style={{ color: "hsl(80, 45%, 62%)" }}>
                  "{t(SINGULARITY_BUCKY_QUOTE.quote, isKhmer)}"
                </p>
                <p className="font-mono text-[0.44rem] uppercase tracking-widest"
                  style={{ color: "hsl(80, 30%, 35%)" }}>
                  — {SINGULARITY_BUCKY_QUOTE.attribution}
                </p>
              </div>
            </motion.div>
          ) : localFocus ? (
            <motion.div
              key="cambodia-focus"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.45 }}
              className="rounded-lg overflow-hidden shrink-0"
              style={{ border: "1px solid hsl(210, 80%, 35%, 0.6)", background: "hsl(210, 35%, 6%)" }}
            >
              {/* Local focus badge */}
              <div
                className="flex items-center gap-1.5 px-3 py-1.5"
                style={{ background: "hsl(210, 80%, 45%, 0.14)", borderBottom: "1px solid hsl(210, 70%, 30%, 0.35)" }}
              >
                <MapPin size={9} style={{ color: "hsl(210, 90%, 65%)" }} />
                <span className="font-mono text-[0.48rem] uppercase tracking-widest" style={{ color: "hsl(210, 80%, 60%)" }}>
                  {isKhmer === 'km' ? "ការផ្ដោតតំបន់ — កំពង់ឆ្នាំង" : "Local Focus — Kampong Chhnang"}
                </span>
              </div>
              <div className="px-3 py-2.5">
                {/* Headline */}
                <p className="font-mono text-[0.56rem] font-bold uppercase tracking-widest mb-2"
                  style={{ color: "hsl(210, 90%, 70%)" }}>
                  {t(CAMBODIA_LOCAL_FOCUS_QUOTE.headline, isKhmer)}
                </p>
                {/* Main quote */}
                <p className={`italic leading-relaxed mb-2 ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.52rem]"}`}
                  style={{ color: "hsl(210, 45%, 68%)" }}>
                  "{t(CAMBODIA_LOCAL_FOCUS_QUOTE.quote, isKhmer)}"
                </p>
                {/* Subtext */}
                <p className={`leading-relaxed mb-2 ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.48rem]"}`}
                  style={{ color: "hsl(185, 15%, 42%)" }}>
                  {t(CAMBODIA_LOCAL_FOCUS_QUOTE.subtext, isKhmer)}
                </p>
                <p className="font-mono text-[0.44rem] uppercase tracking-widest"
                  style={{ color: "hsl(210, 30%, 35%)" }}>
                  — {CAMBODIA_LOCAL_FOCUS_QUOTE.attribution}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="rotating-quote"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45 }}
              className="rounded-lg px-3 py-2.5 shrink-0"
              style={{ background: "hsl(270,35%,5%)", border: "1px solid hsl(270,35%,16%)" }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${buckyQuote.en}-${isKhmer}`}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`italic leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.52rem]"}`}
                  style={{ color: "hsl(270,45%,64%)" }}
                >
                  "{t(buckyQuote, isKhmer)}"
                </motion.p>
              </AnimatePresence>
              <p className="font-mono text-[0.44rem] mt-1 uppercase tracking-widest" style={{ color: "hsl(270,25%,34%)" }}>
                — R. Buckminster Fuller
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Revolution insight */}
        <AnimatePresence>
          {buckyInsightId && (
            <BuckyInsightCard key={buckyInsightId} revolutionId={buckyInsightId} onDismiss={onDismissBucky} isKhmer={isKhmer} />
          )}
        </AnimatePresence>

        {/* Active advice */}
        {activeAdvice.length > 0 ? (
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[0.48rem] uppercase tracking-widest shrink-0" style={{ color: "hsl(185,15%,30%)" }}>
              {isKhmer === 'km' ? "ការណែនាំយុទ្ធសាស្ត្រ" : "Strategic Guidance"}
            </span>
            <AnimatePresence>
              {activeAdvice.map((rule) => (
                <BuckyAdviceCard key={rule.id} rule={rule} vitals={vitals} isKhmer={isKhmer} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="rounded-lg px-2.5 py-2" style={{ background: "hsl(185,50%,4%)", border: "1px solid hsl(185,35%,10%)" }}>
            <p className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.5rem]"}`} style={{ color: "hsl(185,15%,42%)" }}>
              {isKhmer
                ? "ជីវសញ្ញាណស្ថិតក្នុងដែនអាចទទួលយកបាន ។ ចូររុករកការរកឃើញ ។"
                : "All vital signs within acceptable range. Explore Design Science discoveries."}
            </p>
          </div>
        )}

        {/* Doing More With Less */}
        <EphemeralizationMeter discoveredRevolutions={discoveredRevolutions} isKhmer={isKhmer} />
      </div>

      {/* ── Political Cohesion Meter ── */}
      <div
        className={horizontal ? "flex flex-col gap-3 p-6 justify-center" : "shrink-0 px-3 py-2.5"}
        style={horizontal ? { background: "hsl(220,20%,5.5%)" } : {
          borderTop: "1px solid hsl(220,15%,13%)",
          background: "hsl(220,20%,5.5%)",
        }}
      >
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <Users2 size={9} style={{ color: cohesion >= COHESION_THRESHOLD ? "hsl(80,70%,50%)" : "hsl(38,80%,52%)" }} />
            <span className="font-mono text-[0.48rem] uppercase tracking-widest"
              style={{ color: cohesion >= COHESION_THRESHOLD ? "hsl(80,55%,45%)" : "hsl(38,60%,45%)" }}>
              {isKhmer === 'km' ? "ភាពស្អិតរួម" : "Political Cohesion"}
            </span>
          </div>
          <span className="font-mono text-[0.6rem] font-bold tabular-nums"
            style={{ color: cohesion >= COHESION_THRESHOLD ? "hsl(80,75%,50%)" : "hsl(38,85%,58%)" }}>
            {cohesion}%
          </span>
        </div>
        {/* Track */}
        <div className="relative h-1.5 rounded-full overflow-hidden"
          style={{ background: "hsl(220,15%,14%)" }}>
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              background: cohesion >= COHESION_THRESHOLD
                ? "linear-gradient(90deg, hsl(80,65%,42%), hsl(100,70%,52%))"
                : "linear-gradient(90deg, hsl(38,75%,42%), hsl(30,80%,52%))",
            }}
            animate={{ width: `${cohesion}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          {/* 80% threshold marker */}
          <div
            className="absolute inset-y-0 w-px"
            style={{ left: "80%", background: "hsl(185,70%,50%)" }}
          />
        </div>
        <div className="flex justify-between mt-0.5">
          <span className="font-mono text-[0.38rem]" style={{ color: "hsl(220,10%,28%)" }}>0%</span>
          <span className="font-mono text-[0.38rem]" style={{ color: "hsl(185,50%,38%)" }}>
            {isKhmer === 'km' ? "ដំណាក់ ≥80% = ២០៤៥ ចូល" : "≥80% = 2045 Singularity"}
          </span>
          <span className="font-mono text-[0.38rem]" style={{ color: "hsl(220,10%,28%)" }}>100%</span>
        </div>
        {singularityState !== "none" && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 rounded px-2 py-1"
            style={{
              background: singularityState === "great_transition" ? "hsl(80,40%,8%)" : "hsl(12,40%,7%)",
              border: singularityState === "great_transition" ? "1px solid hsl(80,45%,22%)" : "1px solid hsl(12,45%,18%)",
            }}
          >
            <span className="font-mono text-[0.42rem] uppercase tracking-widest"
              style={{ color: singularityState === "great_transition" ? "hsl(80,60%,48%)" : "hsl(12,60%,52%)" }}>
              {singularityState === "great_transition"
                ? (isKhmer === 'km' ? "ការផ្លាស់ប្ដូរធំ សកម្ម" : "Great Transition Active")
                : (isKhmer === 'km' ? "វិបត្តិកកិត សកម្ម" : "Friction Crisis Active")}
            </span>
          </motion.div>
        )}
      </div>

      {/* Divider with label — hidden in horizontal mode (divider is the column border) */}
      {!horizontal && <div className="shrink-0 flex items-center gap-2 px-3 py-1.5" style={{ borderTop: "1px solid hsl(220,15%,13%)", borderBottom: "1px solid hsl(220,15%,13%)", background: "hsl(220,18%,6%)" }}>
        <div className="h-px flex-1" style={{ background: "hsl(220,15%,14%)" }} />
        <span className="font-mono text-[0.44rem] uppercase tracking-widest" style={{ color: "hsl(220,10%,28%)" }}>
          {isKhmer === 'km' ? "ការផ្ទៀងផ្ទាត់ប្រចាំថ្ងៃ" : "Reality Check"}
        </span>
        <div className="h-px flex-1" style={{ background: "hsl(220,15%,14%)" }} />
      </div>}

      {/* ── Skeptic Section ── */}
      <div
        className={horizontal
          ? "flex flex-col gap-3 p-6 overflow-y-auto"
          : "flex-[2] min-h-0 overflow-y-auto flex flex-col gap-2.5 p-3 pt-2"}
        style={{ scrollbarWidth: "none", background: "hsl(210,15%,5%)" }}
      >
        {/* Section header */}
        <div className="flex items-center gap-2 shrink-0">
          {singularityState === "friction_crisis"
            ? <AlertOctagon size={12} style={{ color: "hsl(12,80%,55%)" }} />
            : <ShieldAlert size={12} style={{ color: "hsl(16,78%,58%)" }} />}
          <span className="font-mono text-[0.58rem] font-bold uppercase tracking-widest"
            style={{ color: singularityState === "friction_crisis" ? "hsl(12,70%,60%)" : "hsl(16,68%,60%)" }}>
            {singularityState === "friction_crisis"
              ? (isKhmer === 'km' ? "វិបត្តិកកិត — ២០៤៥" : "The Friction Crisis — 2045")
              : (isKhmer === 'km' ? "ការស្ទះ & ភាពប្រឈមមុខ" : "The Skeptic's Friction")}
          </span>
        </div>

        {/* Rotating realist quote — overridden when friction crisis */}
        <AnimatePresence mode="wait">
          {singularityState === "friction_crisis" ? (
            <motion.div
              key="friction-crisis-quote"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg overflow-hidden shrink-0"
              style={{ border: "1.5px solid hsl(12, 60%, 30%, 0.7)", background: "hsl(12, 25%, 5%)" }}
            >
              <div className="px-3 py-2.5">
                <p className={`italic leading-relaxed mb-2 ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.52rem]"}`}
                  style={{ color: "hsl(12, 40%, 58%)" }}>
                  "{t(FRICTION_CRISIS_QUOTE.quote, isKhmer)}"
                </p>
                <p className="font-mono text-[0.44rem] uppercase tracking-widest"
                  style={{ color: "hsl(12, 25%, 32%)" }}>
                  — {FRICTION_CRISIS_QUOTE.attribution}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="normal-skeptic-quote"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-lg px-3 py-2.5 shrink-0"
              style={{ background: "hsl(210,12%,7%)", border: "1px solid hsl(210,10%,15%)" }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${skepticQuoteIdx}-${isKhmer}`}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`italic leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.52rem]"}`}
                  style={{ color: "hsl(200,8%,48%)" }}
                >
                  "{t(skepticQuote, isKhmer)}"
                </motion.p>
              </AnimatePresence>
              <p className="font-mono text-[0.44rem] mt-1 uppercase tracking-widest" style={{ color: "hsl(200,8%,28%)" }}>
                {skepticQuote.attribution}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Revolution challenge */}
        <AnimatePresence>
          {skepticChallengeId && (
            <SkepticChallengeCard
              key={skepticChallengeId}
              revolutionId={skepticChallengeId}
              onDismiss={onDismissSkeptic}
              isKhmer={isKhmer}
            />
          )}
        </AnimatePresence>

        {/* Active friction rules */}
        {activeFriction.length > 0 ? (
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[0.48rem] uppercase tracking-widest shrink-0" style={{ color: "hsl(200,10%,28%)" }}>
              {isKhmer === 'km' ? "ចំណុចកកិត" : "Friction Points"}
            </span>
            <AnimatePresence>
              {activeFriction.map((rule) => (
                <FrictionCard key={rule.id} rule={rule} vitals={vitals} discoveries={discoveredRevolutions} isKhmer={isKhmer} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="rounded-lg px-2.5 py-2" style={{ background: "hsl(210,12%,6%)", border: "1px solid hsl(210,10%,13%)" }}>
            <p className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-xs" : "font-mono text-[0.5rem]"}`} style={{ color: "hsl(200,8%,36%)" }}>
              {isKhmer
                ? "ដ្រាស់ ។ ការស្ទះ hidden ស្ថិតក្នុងប្រព័ន្ធ ។"
                : "Quiet. Political inertia hides inside every system that appears to be working."}
            </p>
          </div>
        )}

        {/* Political Inertia */}
        <InertiaBar inertia={inertia} isKhmer={isKhmer} />
      </div>
    </div>
  );
}

// ── AdvisorSidebar — main export ──────────────────────────────────────────────

export default function AdvisorSidebar({
  vitals,
  discoveredRevolutions = [],
  activeInvestments = [],
  allocation,
  mobileOpen,
  onMobileClose,
  localFocus = false,
  cohesion = 0,
  singularityState = "none",
  horizontal = false,
  isKhmer: isKhmerProp = undefined,
  onKhmerChange = undefined,
  themeMode = undefined,
  solarPhase = undefined,
}) {
  const [isKhmerInternal, setIsKhmerInternal] = useState('en');
  const isKhmer = isKhmerProp !== undefined ? isKhmerProp : isKhmerInternal;
  const setIsKhmer = onKhmerChange !== undefined ? onKhmerChange : setIsKhmerInternal;
  const [buckyInsightDismissed, setBuckyInsightDismissed] = useState(null);
  const [skepticChallengeDismissed, setSkepticChallengeDismissed] = useState(null);
  const [lastRevCount, setLastRevCount] = useState(0);
  const [latestRevId, setLatestRevId] = useState(null);

  // Track latest discovery
  useEffect(() => {
    if (discoveredRevolutions.length > lastRevCount) {
      const latest = discoveredRevolutions[discoveredRevolutions.length - 1];
      if (latest) {
        setLatestRevId(latest.id);
        setBuckyInsightDismissed(null);
        setSkepticChallengeDismissed(null);
      }
      setLastRevCount(discoveredRevolutions.length);
    }
  }, [discoveredRevolutions.length]);

  const buckyInsightId     = latestRevId && buckyInsightDismissed !== latestRevId ? latestRevId : null;
  const skepticChallengeId = latestRevId && skepticChallengeDismissed !== latestRevId ? latestRevId : null;

  const sharedProps = {
    vitals, discoveredRevolutions, activeInvestments, allocation, isKhmer,
    buckyInsightId,
    onDismissBucky: () => setBuckyInsightDismissed(latestRevId),
    skepticChallengeId,
    onDismissSkeptic: () => setSkepticChallengeDismissed(latestRevId),
    localFocus,
    cohesion,
    singularityState,
    horizontal,
    themeMode,
    solarPhase,
  };

  const sidebarInner = (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Sidebar header */}
      <div
        className="shrink-0 flex items-center justify-between px-3 py-2.5"
        style={{
          background: "hsl(220,20%,6%)",
          borderBottom: "1px solid hsl(220,15%,13%)",
        }}
      >
        <div className="flex items-center gap-2">
          <Atom   size={11} style={{ color: "hsl(185,90%,55%)" }} />
          <span  className="font-mono text-[0.5rem] uppercase tracking-widest" style={{ color: "hsl(185,40%,40%)" }}>
            Advisor HUD
          </span>
          <ShieldAlert size={10} style={{ color: "hsl(16,70%,52%)", marginLeft: 2 }} />
        </div>
        <div className="flex items-center gap-2">
          <LangToggle isKhmer={isKhmer} onChange={setIsKhmer} small />
          {/* Mobile close button */}
          <button
            onClick={onMobileClose}
            className="lg:hidden"
            style={{ color: "hsl(220,10%,35%)" }}
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Content */}
      <SidebarContent {...sharedProps} />
    </div>
  );

  /* ── Horizontal tri-panel mode ─────────────────────────────────────────── */
  if (horizontal) {
    return (
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: "hsl(220,20%,6%)",
          border: "1px solid hsl(220,15%,13%)",
          boxShadow: "0 4px 32px hsl(185 90% 45% / 0.06)",
        }}
      >
        {/* Panel header */}
        <div
          className="flex items-center justify-between px-6 py-3"
          style={{ borderBottom: "1px solid hsl(220,15%,13%)", background: "hsl(220,20%,5%)" }}
        >
          <div className="flex items-center gap-3">
            <Atom size={13} style={{ color: "hsl(185,90%,55%)" }} />
            <span className="font-mono text-[0.55rem] uppercase tracking-widest" style={{ color: "hsl(185,40%,40%)" }}>
              Advisor Council — Buckminster Fuller · The Student · The Skeptic
            </span>
          </div>
          <LangToggle isKhmer={isKhmer} onChange={setIsKhmer} small />
        </div>
        <SidebarContent {...sharedProps} />
      </div>
    );
  }

  return (
    <>
      {/* Desktop permanent sidebar */}
      <aside
        className="hidden lg:flex flex-col w-80 shrink-0 h-full overflow-hidden"
        style={{
          background: "hsl(220,20%,6%)",
          borderLeft: "1px solid hsl(220,15%,13%)",
          boxShadow: "-4px 0 24px hsl(185 90% 45% / 0.06)",
        }}
      >
        {sidebarInner}
      </aside>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="sidebar-backdrop"
            className="fixed inset-0 z-[70] lg:hidden"
            style={{ background: "hsl(220 20% 4% / 0.75)", backdropFilter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onMobileClose}
          />
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            key="sidebar-drawer"
            className="fixed inset-y-0 right-0 z-[71] w-80 flex flex-col lg:hidden"
            style={{
              background: "hsl(220,20%,6%)",
              borderLeft: "1px solid hsl(220,15%,13%)",
              boxShadow: "-8px 0 40px rgba(0,0,0,0.7)",
            }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
          >
            {sidebarInner}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
