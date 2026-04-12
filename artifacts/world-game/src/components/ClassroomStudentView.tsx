import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, CheckCircle2, Clock, Zap, X, Wifi, WifiOff } from "lucide-react";
import { submitVote, subscribeToEvents, type ClassroomAllocation, type SSEMessage } from "@/services/classroomApi";
import { ui } from "@/translations";
import type { Lang } from "@/context/LanguageContext";
import type { ResourceAllocation } from "@/data/worldGameData";

// ── Slider definitions ────────────────────────────────────────────────────────

const SLIDERS: Array<{
  key: keyof ResourceAllocation;
  en: string;
  km: string;
  fr: string;
  de: string;
  zh: string;
  es: string;
  hi: string;
  color: string;
  emoji: string;
}> = [
  { key: "renewableEnergy",      en: "CLEAN ENERGY",  km: "ថាមពលស្អាត",   fr: "ÉNERGIE PROPRE",   de: "SAUBERE ENERGIE",  zh: "清洁能源",   es: "ENERGÍA LIMPIA",   hi: "स्वच्छ ऊर्जा",   color: "hsl(38, 95%, 60%)",  emoji: "⚡" },
  { key: "foodDistribution",     en: "FOOD SECURITY", km: "សន្តិសុខស្បៀង", fr: "SÉCURITÉ ALIM.",   de: "ERNÄHRUNG",        zh: "粮食安全",   es: "SEGURIDAD ALIM.",  hi: "खाद्य सुरक्षा",   color: "hsl(140, 70%, 55%)", emoji: "🌾" },
  { key: "waterInfrastructure",  en: "CLEAN WATER",   km: "ទឹកស្អាត",      fr: "EAU PROPRE",       de: "SAUBERES WASSER",  zh: "清洁用水",   es: "AGUA LIMPIA",      hi: "स्वच्छ जल",      color: "hsl(200, 90%, 60%)", emoji: "💧" },
  { key: "education",            en: "EDUCATION",     km: "ការអប់រំ",      fr: "ÉDUCATION",        de: "BILDUNG",          zh: "教育",       es: "EDUCACIÓN",        hi: "शिक्षा",         color: "hsl(270, 70%, 70%)", emoji: "📚" },
  { key: "healthcare",           en: "HEALTHCARE",    km: "សុខភាព",        fr: "SANTÉ",            de: "GESUNDHEIT",       zh: "医疗保健",   es: "SALUD",            hi: "स्वास्थ्य",       color: "hsl(0, 70%, 65%)",   emoji: "❤️" },
  { key: "militaryDisarmament",  en: "DISARMAMENT",   km: "ការចុះអាវុធ",   fr: "DÉSARMEMENT",      de: "ABRÜSTUNG",        zh: "裁军",       es: "DESARME",          hi: "निरस्त्रीकरण",    color: "hsl(185, 80%, 55%)", emoji: "☮️" },
  { key: "researchAndDev",       en: "RESEARCH",      km: "ស្រាវជ្រាវ",     fr: "RECHERCHE",        de: "FORSCHUNG",        zh: "科研",       es: "INVESTIGACIÓN",    hi: "अनुसंधान",        color: "hsl(320, 70%, 65%)", emoji: "🔬" },
];

const BASE_ALLOCATION: ResourceAllocation = {
  renewableEnergy: 50, foodDistribution: 50, waterInfrastructure: 50,
  education: 50, healthcare: 50, militaryDisarmament: 50, researchAndDev: 50,
};

function getLabel(s: typeof SLIDERS[0], lang: Lang): string {
  return s[lang] ?? s.en;
}

// ── Touch Slider ──────────────────────────────────────────────────────────────

interface TouchSliderProps {
  sliderDef: typeof SLIDERS[0];
  value: number;
  onChange: (v: number) => void;
  disabled: boolean;
  lang: Lang;
}

function TouchSlider({ sliderDef, value, onChange, disabled, lang }: TouchSliderProps) {
  const isKhmer = lang === "km";
  const isNonLatin = lang === "km" || lang === "zh" || lang === "hi";

  return (
    <div className="flex flex-col gap-1.5">
      {/* Label row */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span style={{ fontSize: "1.1rem", lineHeight: 1, flexShrink: 0 }}>{sliderDef.emoji}</span>
          <span
            className="font-mono uppercase tracking-wide font-bold truncate"
            style={{
              fontSize: isKhmer ? "0.85rem" : isNonLatin ? "0.78rem" : "0.62rem",
              letterSpacing: isNonLatin ? "0.02em" : "0.08em",
              color: disabled ? "hsl(220, 8%, 42%)" : "hsl(220, 10%, 82%)",
              fontFamily: isKhmer
                ? "'Noto Sans Khmer', sans-serif"
                : lang === "hi"
                ? "'Noto Sans Devanagari', sans-serif"
                : undefined,
            }}
          >
            {getLabel(sliderDef, lang)}
          </span>
        </div>
        <span
          className="font-mono font-black tabular-nums shrink-0"
          style={{ fontSize: "1.25rem", color: disabled ? "hsl(220, 8%, 38%)" : sliderDef.color, minWidth: "3.2ch", textAlign: "right" }}
        >
          {value}
        </span>
      </div>

      {/* Touch-optimized range input — 44 px hit area min */}
      <div
        style={{
          position: "relative",
          height: 44,
          display: "flex",
          alignItems: "center",
        }}
      >
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value))}
          className="student-touch-slider"
          style={{
            "--slider-fill": sliderDef.color,
            "--slider-pct": `${value}%`,
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

interface Props {
  sessionId: string;
  studentId: string;
  lang: Lang;
  onResult: (result: ClassroomAllocation) => void;
  onLeave: () => void;
}

export default function ClassroomStudentView({ sessionId, studentId, lang, onResult, onLeave }: Props) {
  const [allocation, setAllocation] = useState<ResourceAllocation>(BASE_ALLOCATION);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [executed, setExecuted] = useState(false);
  const [result, setResult] = useState<ClassroomAllocation | null>(null);
  const [voteCount, setVoteCount] = useState(0);
  const [connected, setConnected] = useState(false);
  const resultRef = useRef<ClassroomAllocation | null>(null);

  // WebSocket subscription with auto-reconnect
  useEffect(() => {
    const unsub = subscribeToEvents(
      sessionId,
      (msg: SSEMessage) => {
        setConnected(true);
        if (msg.type === "init") {
          setVoteCount(msg.voteCount);
          if (msg.status === "executed" && msg.result) {
            setExecuted(true);
            setResult(msg.result);
            resultRef.current = msg.result;
            onResult(msg.result);
          }
        }
        if (msg.type === "vote_update") setVoteCount(msg.voteCount);
        if (msg.type === "executed" && msg.result) {
          setExecuted(true);
          setResult(msg.result);
          resultRef.current = msg.result;
          onResult(msg.result);
        }
      },
      () => setConnected(false)
    );
    // Mark connected once subscription is set up
    const t = setTimeout(() => setConnected(true), 200);
    return () => { unsub(); clearTimeout(t); };
  }, [sessionId, onResult]);

  const handleChange = useCallback((key: keyof ResourceAllocation, val: number) => {
    setAllocation((prev) => ({ ...prev, [key]: val }));
  }, []);

  const handleSubmit = useCallback(async () => {
    if (submitting || submitted) return;
    setSubmitting(true);
    try {
      await submitVote(sessionId, studentId, allocation as unknown as ClassroomAllocation);
      setSubmitted(true);
    } catch {
      setSubmitted(true); // optimistic
    } finally {
      setSubmitting(false);
    }
  }, [sessionId, studentId, allocation, submitting, submitted]);

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto"
      style={{ background: "hsl(220, 20%, 5%)" }}
    >
      {/* ── Top bar ── */}
      <div
        className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 gap-3"
        style={{ background: "hsl(220, 22%, 7%)", borderBottom: "1px solid hsl(185, 40%, 12%)" }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "hsl(185, 60%, 10%)", border: "1px solid hsl(185, 50%, 18%)" }}
          >
            <Users size={13} style={{ color: "hsl(185, 90%, 60%)" }} />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[0.42rem] uppercase tracking-widest" style={{ color: "hsl(185, 30%, 38%)" }}>
              {ui("classroom_mode", lang)} — {ui("join_session", lang)}
            </p>
            <p className="font-mono text-[0.62rem] font-bold uppercase tracking-widest" style={{ color: "hsl(185, 80%, 65%)" }}>
              {ui("session_code", lang)}:{" "}
              <span style={{ color: "hsl(185, 90%, 72%)", letterSpacing: "0.2em" }}>{sessionId}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Connection indicator */}
          <div
            className="flex items-center gap-1 px-2 py-1 rounded-full"
            style={{
              background: connected ? "hsl(140, 50%, 8%)" : "hsl(38, 50%, 8%)",
              border: `1px solid ${connected ? "hsl(140, 50%, 18%)" : "hsl(38, 50%, 20%)"}`,
            }}
          >
            {connected
              ? <Wifi size={9} style={{ color: "hsl(140, 80%, 55%)" }} />
              : <WifiOff size={9} className="animate-pulse" style={{ color: "hsl(38, 80%, 55%)" }} />
            }
            <span className="font-mono text-[0.38rem] uppercase tracking-widest" style={{ color: connected ? "hsl(140, 60%, 48%)" : "hsl(38, 60%, 48%)" }}>
              {connected ? "LIVE" : "..."}
            </span>
          </div>

          <button
            onClick={onLeave}
            className="font-mono text-[0.44rem] uppercase tracking-widest flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-colors"
            style={{ color: "hsl(220, 10%, 38%)", border: "1px solid hsl(220, 15%, 18%)", minHeight: 36 }}
          >
            <X size={11} />
            {ui("leave_session", lang)}
          </button>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="flex-1 max-w-2xl mx-auto w-full px-4 pt-6 pb-10 flex flex-col gap-5">

        {/* Title */}
        <div>
          <p className="font-mono text-[0.44rem] uppercase tracking-widest mb-1" style={{ color: "hsl(185, 30%, 38%)" }}>
            WORLD GAME — DESIGN SCIENCE ENGINE
          </p>
          <h1
            className="font-mono font-black uppercase tracking-widest"
            style={{ fontSize: "clamp(1.1rem, 5vw, 1.5rem)", color: "hsl(220, 10%, 88%)", lineHeight: 1.1 }}
          >
            {ui("your_proposed_world", lang)}
          </h1>
          <p className="font-mono text-[0.5rem] mt-2 leading-relaxed" style={{ color: "hsl(220, 8%, 48%)", maxWidth: "42ch" }}>
            Allocate the world's resources (0–100). Your proposal is averaged with your classmates' to form the Collective Will.
          </p>
        </div>

        {/* ── Touch sliders ── */}
        <div
          className="rounded-2xl flex flex-col"
          style={{ background: "hsl(220, 22%, 7%)", border: "1px solid hsl(185, 40%, 14%)", overflow: "hidden" }}
        >
          {SLIDERS.map((s, i) => (
            <div
              key={s.key}
              className="px-5 py-4"
              style={{
                borderBottom: i < SLIDERS.length - 1 ? "1px solid hsl(220, 18%, 10%)" : undefined,
                opacity: submitted ? 0.55 : 1,
                transition: "opacity 0.3s",
              }}
            >
              <TouchSlider
                sliderDef={s}
                value={allocation[s.key]}
                onChange={(v) => handleChange(s.key, v)}
                disabled={submitted}
                lang={lang}
              />
            </div>
          ))}
        </div>

        {/* ── Submit / Waiting / Result ── */}
        <AnimatePresence mode="wait">
          {!submitted && (
            <motion.button
              key="submit"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full rounded-xl font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
              style={{
                minHeight: 56,
                fontSize: "0.72rem",
                background: "hsl(185, 60%, 12%)",
                border: "1px solid hsl(185, 55%, 26%)",
                color: "hsl(185, 90%, 65%)",
                boxShadow: "0 0 24px hsl(185 90% 40% / 0.12)",
                cursor: submitting ? "not-allowed" : "pointer",
              }}
            >
              {submitting
                ? <span className="animate-pulse">{ui("submit_vote", lang)}</span>
                : <><Zap size={15} /><span>{ui("submit_vote", lang)}</span></>
              }
            </motion.button>
          )}

          {submitted && !executed && (
            <motion.div
              key="waiting"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-xl p-5 flex flex-col items-center gap-3 text-center"
              style={{ background: "hsl(38, 40%, 7%)", border: "1px solid hsl(38, 40%, 16%)" }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} style={{ color: "hsl(140, 80%, 55%)" }} />
                <p className="font-mono text-[0.65rem] font-bold uppercase tracking-widest" style={{ color: "hsl(140, 80%, 60%)" }}>
                  {ui("vote_submitted", lang)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="animate-pulse" style={{ color: "hsl(38, 80%, 55%)" }} />
                <p className="font-mono text-[0.52rem] uppercase tracking-widest" style={{ color: "hsl(38, 60%, 55%)" }}>
                  {ui("waiting_for_teacher", lang)}
                </p>
              </div>
              <p className="font-mono text-[0.46rem]" style={{ color: "hsl(38, 30%, 42%)" }}>
                {voteCount} {ui("students_voted", lang).toLowerCase()}
              </p>
            </motion.div>
          )}

          {executed && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-xl p-5 flex flex-col gap-3"
              style={{ background: "hsl(185, 40%, 6%)", border: "1px solid hsl(185, 50%, 18%)" }}
            >
              <div className="flex items-center gap-2">
                <Zap size={16} style={{ color: "hsl(185, 90%, 60%)" }} />
                <p className="font-mono text-[0.65rem] font-bold uppercase tracking-widest" style={{ color: "hsl(185, 90%, 65%)" }}>
                  {ui("collective_will_applied", lang)}
                </p>
              </div>
              <p className="font-mono text-[0.5rem] leading-relaxed" style={{ color: "hsl(185, 20%, 50%)" }}>
                The teacher has executed the class vote. Check the main simulation screen to see your world.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
