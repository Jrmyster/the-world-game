import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ChevronUp, ShieldAlert, AlertTriangle, Clock, DollarSign, Users, TrendingUp } from "lucide-react";
import {
  FRICTION_RULES,
  REVOLUTION_CHALLENGES,
  INERTIA_QUOTES,
  computeInertia,
} from "../data/skepticQuotes.js";
import { REVOLUTION_CATALOG } from "@/data/revolutions";

// ── Language helper ───────────────────────────────────────────────────────────

function t(obj, isKhmer) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  if (isKhmer === 'km') return obj.km ?? obj.en;
  // zh / hi / es — fall back to English
  if (isKhmer === 'fr') return obj.fr ?? obj.en;
  return obj.en;
}

function interpolate(str, vitals, discoveries) {
  return str
    .replace("{{energy}}", Math.round(vitals?.energy ?? 0))
    .replace("{{water}}", Math.round(vitals?.water ?? 0))
    .replace("{{discoveries}}", discoveries?.length ?? 0);
}

// ── Friction type meta ────────────────────────────────────────────────────────

function frictionMeta(type) {
  switch (type) {
    case "political":     return { icon: Users,        color: "hsl(16, 80%, 55%)",  border: "hsl(16, 60%, 28%)",  bg: "hsl(16, 60%, 7%)" };
    case "economic":      return { icon: DollarSign,   color: "hsl(45, 90%, 55%)",  border: "hsl(45, 70%, 28%)",  bg: "hsl(45, 70%, 6%)" };
    case "coordination":  return { icon: AlertTriangle, color: "hsl(200, 60%, 60%)", border: "hsl(200, 40%, 28%)", bg: "hsl(200, 50%, 6%)" };
    case "timing":        return { icon: Clock,         color: "hsl(270, 50%, 65%)", border: "hsl(270, 35%, 28%)", bg: "hsl(270, 40%, 6%)" };
    default:              return { icon: ShieldAlert,   color: "hsl(0, 60%, 60%)",   border: "hsl(0, 40%, 28%)",   bg: "hsl(0, 50%, 6%)" };
  }
}

// ── Language toggle ───────────────────────────────────────────────────────────

function LangToggle({ isKhmer, onChange }) {
  return (
    <div className="flex items-center gap-1">
      {[{ value: 'en', label: "EN" }, { value: 'km', label: "ខ្មែរ" }, { value: 'fr', label: "FR" }, { value: 'de', label: "DE" }, { value: 'zh', label: "中文" }, { value: 'es', label: "ES" }].map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className="px-2 py-0.5 rounded text-[0.5rem] font-mono transition-colors"
          style={{
            background: isKhmer === value ? "hsl(16, 50%, 14%)" : "transparent",
            border: `1px solid ${isKhmer === value ? "hsl(16, 60%, 35%)" : "hsl(200, 10%, 22%)"}`,
            color: isKhmer === value ? "hsl(16, 80%, 65%)" : "hsl(200, 10%, 38%)",
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// ── Political Inertia Meter ───────────────────────────────────────────────────

function InertiaМeter({ inertia, isKhmer }) {
  const label    = isKhmer === 'km' ? "ការស្ទះនយោបាយ" : "Political Inertia";
  const subLabel = isKhmer === 'km' ? "ការអប់រំ និងការចុះឈ្មោះ ជួយកាត់បន្ថយ" : "Education & Literacy investments reduce this";

  const color = inertia > 65
    ? "hsl(0, 70%, 55%)"
    : inertia > 40
      ? "hsl(38, 90%, 55%)"
      : "hsl(140, 70%, 50%)";

  return (
    <div className="rounded-lg p-3" style={{ background: "hsl(210, 12%, 7%)", border: "1px solid hsl(210, 10%, 18%)" }}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <TrendingUp size={11} style={{ color: "hsl(16, 70%, 55%)" }} />
          <span className="font-mono text-[0.55rem] uppercase tracking-widest" style={{ color: "hsl(200, 10%, 50%)" }}>
            {label}
          </span>
        </div>
        <span className="font-mono text-[0.65rem] font-bold" style={{ color }}>
          {inertia}%
        </span>
      </div>

      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(210, 12%, 12%)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, hsl(0, 60%, 45%))` }}
          initial={{ width: 0 }}
          animate={{ width: `${inertia}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>

      <p className="font-mono text-[0.48rem] mt-1.5 leading-snug" style={{ color: "hsl(200, 10%, 35%)" }}>
        {subLabel}
      </p>
    </div>
  );
}

// ── Revolution challenge card ─────────────────────────────────────────────────

function RevChallengeCard({ revolutionId, onDismiss, isKhmer }) {
  const data = REVOLUTION_CHALLENGES[revolutionId];
  const rev  = REVOLUTION_CATALOG.find((r) => r.id === revolutionId);
  if (!data || !rev) return null;

  const label = isKhmer === 'km' ? "ការផ្ទៀងផ្ទាត់ប្រចាំថ្ងៃ" : "Reality Check";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      className="rounded-lg p-3 relative"
      style={{ background: "hsl(16, 60%, 7%)", border: "1px solid hsl(16, 50%, 22%)" }}
    >
      <button onClick={onDismiss} className="absolute top-2 right-2" style={{ color: "hsl(200, 10%, 30%)" }}>
        <X size={10} />
      </button>
      <div className="flex items-center gap-1.5 mb-1.5">
        <ShieldAlert size={10} style={{ color: "hsl(16, 80%, 60%)" }} />
        <span className="font-mono text-[0.5rem] uppercase tracking-widest" style={{ color: "hsl(16, 70%, 55%)" }}>
          {label}
        </span>
      </div>
      <p className="font-mono text-[0.6rem] font-bold uppercase tracking-widest mb-1" style={{ color: rev.color }}>
        {rev.shortName}
      </p>
      <p className="font-mono text-[0.58rem] font-bold uppercase tracking-widest mb-1.5" style={{ color: "hsl(16, 80%, 60%)" }}>
        {t(data.headline, isKhmer)}
      </p>
      <p className={`leading-relaxed mb-1.5 ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-sm" : "font-mono text-[0.55rem]"}`} style={{ color: "hsl(200, 8%, 55%)" }}>
        {t(data.challenge, isKhmer)}
      </p>
      <div className="rounded px-2 py-1" style={{ background: "hsl(210, 12%, 8%)", border: "1px solid hsl(210, 10%, 16%)" }}>
        <p className="font-mono text-[0.48rem] uppercase tracking-widest" style={{ color: "hsl(200, 10%, 38%)" }}>
          {isKhmer === 'km' ? "ប្រភពការស្ទះ" : "Friction Source"}:&nbsp;
          <span style={{ color: "hsl(16, 70%, 50%)" }}>{t(data.inertia_source, isKhmer)}</span>
        </p>
      </div>
    </motion.div>
  );
}

// ── Friction rule card ────────────────────────────────────────────────────────

function FrictionCard({ rule, vitals, discoveries, isKhmer }) {
  const meta = frictionMeta(rule.type);
  const Icon = meta.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.22 }}
      className="rounded-lg p-3"
      style={{ background: meta.bg, border: `1px solid ${meta.border}` }}
    >
      <div className="flex items-start gap-2 mb-1.5">
        <span style={{ color: meta.color, marginTop: 1 }}>
          <Icon size={11} />
        </span>
        <span className="font-mono text-[0.57rem] font-bold uppercase tracking-widest leading-tight" style={{ color: meta.color }}>
          {t(rule.headline, isKhmer)}
        </span>
      </div>
      <p className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-sm" : "font-mono text-[0.55rem]"}`} style={{ color: "hsl(200, 8%, 55%)" }}>
        {interpolate(t(rule.message, isKhmer), vitals, discoveries)}
      </p>
    </motion.div>
  );
}

// ── Main SkepticAgent ─────────────────────────────────────────────────────────

export default function SkepticAgent({
  vitals,
  discoveredRevolutions = [],
  activeInvestments = [],
  allocation,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isKhmer, setIsKhmer] = useState(false);
  const [dismissedChallenge, setDismissedChallenge] = useState(null);
  const [lastRevCount, setLastRevCount] = useState(0);
  const [newRevId, setNewRevId] = useState(null);
  const [quoteIdx, setQuoteIdx] = useState(0);

  // Detect new discovery → show challenge card and auto-open
  useEffect(() => {
    if (discoveredRevolutions.length > lastRevCount) {
      const latest = discoveredRevolutions[discoveredRevolutions.length - 1];
      if (latest && REVOLUTION_CHALLENGES[latest.id]) {
        setNewRevId(latest.id);
        setDismissedChallenge(null);
        setIsOpen(true);
      }
      setLastRevCount(discoveredRevolutions.length);
    }
  }, [discoveredRevolutions.length]);

  // Rotate ambient quote every 20 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIdx((i) => (i + 1) % INERTIA_QUOTES.length);
    }, 20000);
    return () => clearInterval(timer);
  }, []);

  const inertia = useMemo(
    () => computeInertia(vitals, allocation, activeInvestments, discoveredRevolutions),
    [vitals?.education, allocation?.education, activeInvestments?.length, discoveredRevolutions?.length]
  );

  const activeFriction = useMemo(() => {
    if (!vitals) return [];
    return FRICTION_RULES.filter((r) => r.condition(vitals, discoveredRevolutions)).slice(0, 2);
  }, [vitals?.energy, vitals?.water, vitals?.education, discoveredRevolutions?.length]);

  const hasPendingChallenge = newRevId && dismissedChallenge !== newRevId;
  const notificationCount   = activeFriction.length + (hasPendingChallenge ? 1 : 0);

  const currentQuote = INERTIA_QUOTES[quoteIdx];

  return (
    <>
      {/* FAB — bottom-left */}
      <motion.button
        onClick={() => setIsOpen((o) => !o)}
        className="fixed bottom-5 left-5 z-50 flex items-center gap-2 px-3 py-2.5 rounded-full"
        style={{
          background: "linear-gradient(135deg, hsl(210 15% 10% / 0.93), hsl(210 12% 7% / 0.95))",
          border: "1px solid hsl(16, 50%, 38%)",
          boxShadow: isOpen
            ? "0 0 20px hsl(16 60% 40% / 0.45), 0 0 40px hsl(16 60% 30% / 0.1)"
            : "0 0 10px hsl(16 60% 35% / 0.2)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <ShieldAlert size={14} style={{ color: "hsl(16, 80%, 60%)" }} className={isOpen ? "" : "animate-pulse"} />
        <span className="font-mono text-[0.6rem] uppercase tracking-widest" style={{ color: "hsl(16, 70%, 60%)" }}>
          The Skeptic
        </span>
        {notificationCount > 0 && !isOpen && (
          <span
            className="w-4 h-4 rounded-full font-mono text-[0.5rem] flex items-center justify-center"
            style={{ background: "hsl(16, 80%, 50%)", color: "hsl(210, 15%, 6%)", fontWeight: 700 }}
          >
            {notificationCount}
          </span>
        )}
        {isOpen
          ? <ChevronDown size={12} style={{ color: "hsl(16, 40%, 45%)" }} />
          : <ChevronUp   size={12} style={{ color: "hsl(16, 40%, 45%)" }} />
        }
      </motion.button>

      {/* Panel — bottom-left, above FAB */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="skeptic-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-20 left-5 z-50 w-80 max-h-[72vh] overflow-y-auto rounded-xl flex flex-col gap-3 p-4"
            style={{
              background: "linear-gradient(160deg, hsl(210 15% 8% / 0.95), hsl(210 12% 6% / 0.97))",
              border: "1px solid hsl(16, 40%, 25%)",
              boxShadow: "0 0 40px hsl(16 50% 35% / 0.1), 0 8px 32px rgba(0,0,0,0.65)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              scrollbarWidth: "none",
            }}
          >
            {/* Industrial grid texture overlay */}
            <div
              className="absolute inset-0 rounded-xl pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(hsl(200 10% 50% / 0.03) 1px, transparent 1px), linear-gradient(90deg, hsl(200 10% 50% / 0.03) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            {/* Header */}
            <div className="relative shrink-0">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <ShieldAlert size={13} style={{ color: "hsl(16, 80%, 60%)" }} />
                  <span className="font-mono text-[0.65rem] font-bold uppercase tracking-widest" style={{ color: "hsl(16, 70%, 65%)" }}>
                    The Skeptic
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <LangToggle isKhmer={isKhmer} onChange={setIsKhmer} />
                  <button onClick={() => setIsOpen(false)} style={{ color: "hsl(200, 10%, 30%)" }}>
                    <X size={12} />
                  </button>
                </div>
              </div>
              <p className="font-mono text-[0.5rem] uppercase tracking-widest" style={{ color: "hsl(200, 10%, 32%)" }}>
                {isKhmer
                  ? "ការផ្ទៀងផ្ទាត់ប្រចាំថ្ងៃ — ការស្ទះនយោបាយ & វប្បធម៌"
                  : "Reality Check — Political & Cultural Inertia"}
              </p>
            </div>

            {/* Ambient quote */}
            <div
              className="relative rounded-lg px-3 py-2.5 shrink-0"
              style={{ background: "hsl(210, 12%, 7%)", border: "1px solid hsl(210, 10%, 16%)" }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${quoteIdx}-${isKhmer}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`italic leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-sm" : "font-mono text-[0.55rem]"}`}
                  style={{ color: "hsl(200, 8%, 52%)" }}
                >
                  "{t(currentQuote, isKhmer)}"
                </motion.p>
              </AnimatePresence>
              <p className="font-mono text-[0.46rem] mt-1 uppercase tracking-widest" style={{ color: "hsl(200, 8%, 30%)" }}>
                {currentQuote.attribution}
              </p>
            </div>

            {/* Revolution challenge (dismissable) */}
            <AnimatePresence>
              {hasPendingChallenge && (
                <RevChallengeCard
                  key={newRevId}
                  revolutionId={newRevId}
                  onDismiss={() => setDismissedChallenge(newRevId)}
                  isKhmer={isKhmer}
                />
              )}
            </AnimatePresence>

            {/* Active friction rules */}
            {activeFriction.length > 0 && (
              <div className="flex flex-col gap-2 relative">
                <span className="font-mono text-[0.52rem] uppercase tracking-widest" style={{ color: "hsl(200, 10%, 30%)" }}>
                  {isKhmer === 'km' ? "ចំណុចកកិត" : "Friction Points"}
                </span>
                <AnimatePresence>
                  {activeFriction.map((rule) => (
                    <FrictionCard
                      key={rule.id}
                      rule={rule}
                      vitals={vitals}
                      discoveries={discoveredRevolutions}
                      isKhmer={isKhmer}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* Quiet state */}
            {activeFriction.length === 0 && !hasPendingChallenge && (
              <div className="rounded-lg px-3 py-2.5" style={{ background: "hsl(210, 12%, 7%)", border: "1px solid hsl(210, 10%, 15%)" }}>
                <p className={`leading-relaxed ${(isKhmer === 'km' || isKhmer === 'zh' || isKhmer === 'hi') ? "text-sm" : "font-mono text-[0.55rem]"}`} style={{ color: "hsl(200, 8%, 40%)" }}>
                  {isKhmer
                    ? "ដ្រាស់ ។ ការអនុវត្តគ្មានការប្រឆាំងភ្លាមៗ — ប៉ុន្តែកុំបន្ទោបង់។ ការស្ទះ ត្រូវបានបង្ក hidden ក្នុងប្រព័ន្ធ ។"
                    : "Quiet for now. No immediate friction — but don't be fooled. Political inertia hides inside every system that appears to be working."}
                </p>
              </div>
            )}

            {/* Political Inertia meter */}
            <InertiaМeter inertia={inertia} isKhmer={isKhmer} />

            {/* Footer */}
            <p className="font-mono text-[0.46rem] text-center shrink-0" style={{ color: "hsl(200, 10%, 24%)" }}>
              {isKhmer
                ? "ភ្នាក់ងារ WORLD GAME — ការពិតនយោបាយ & វប្បធម៌"
                : "WORLD GAME REALITY AGENT — POLITICAL & CULTURAL FRICTION"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
