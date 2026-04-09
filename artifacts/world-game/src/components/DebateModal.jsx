import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Atom, ShieldAlert, CheckCircle2, XCircle, X } from "lucide-react";
import { REVOLUTION_INSIGHTS } from "../data/buckyQuotes.js";
import { REVOLUTION_CHALLENGES } from "../data/skepticQuotes.js";
import { REVOLUTION_CATALOG } from "@/data/revolutions";

// ── Language helper ───────────────────────────────────────────────────────────

function t(obj, isKhmer) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return isKhmer ? (obj.km ?? obj.en) : obj.en;
}

// ── Language toggle ───────────────────────────────────────────────────────────

function LangToggle({ isKhmer, onChange }) {
  return (
    <div className="flex items-center gap-1">
      {[{ value: false, label: "EN" }, { value: true, label: "ខ្មែរ" }].map(({ value, label }) => (
        <button
          key={label}
          onClick={() => onChange(value)}
          className="px-2 py-0.5 rounded text-[0.5rem] font-mono transition-colors"
          style={{
            background: isKhmer === value ? "hsl(220, 20%, 15%)" : "transparent",
            border: `1px solid ${isKhmer === value ? "hsl(185, 60%, 35%)" : "hsl(220, 15%, 22%)"}`,
            color: isKhmer === value ? "hsl(185, 90%, 65%)" : "hsl(220, 10%, 38%)",
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// ── Side panel (Bucky or Skeptic) ─────────────────────────────────────────────

function DebateSide({ side, isKhmer }) {
  const isBucky  = side === "bucky";
  const color    = isBucky ? "hsl(185, 90%, 55%)" : "hsl(16, 80%, 58%)";
  const dimColor = isBucky ? "hsl(185, 40%, 35%)" : "hsl(16, 40%, 35%)";
  const bg       = isBucky ? "hsl(185, 60%, 5%)"  : "hsl(16, 60%, 5%)";
  const border   = isBucky ? "hsl(185, 50%, 18%)" : "hsl(16, 50%, 20%)";

  return (
    <div
      className="flex-1 rounded-xl p-4 flex flex-col gap-3"
      style={{ background: bg, border: `1px solid ${border}` }}
    >
      {/* Side header */}
      <div className="flex items-center gap-2">
        {isBucky
          ? <Atom       size={14} style={{ color }} />
          : <ShieldAlert size={14} style={{ color }} />
        }
        <span className="font-mono text-[0.62rem] font-bold uppercase tracking-widest" style={{ color }}>
          {isBucky
            ? (isKhmer ? "ចក្ខុវិស័យ Fuller" : "Fuller's Vision")
            : (isKhmer ? "ការផ្ទៀងផ្ទាត់ប្រចាំថ្ងៃ" : "Reality Check")
          }
        </span>
      </div>

      {/* Divider */}
      <div className="h-px w-full" style={{ background: border }} />

      {/* Content slot (filled by parent) */}
      <slot-placeholder data-side={side} />
    </div>
  );
}

// ── DebateModal ───────────────────────────────────────────────────────────────

export default function DebateModal({ revolutionId, onConfirm, onCancel, language = 'en' }) {
  const [isKhmer, setIsKhmer] = useState(language === 'km');
  const isNonLatin = isKhmer || language === 'zh' || language === 'hi';

  const rev      = REVOLUTION_CATALOG.find((r) => r.id === revolutionId);
  const insight  = REVOLUTION_INSIGHTS[revolutionId];
  const challenge = REVOLUTION_CHALLENGES[revolutionId];

  if (!rev) return null;

  const hasInsight   = !!insight;
  const hasChallenge = !!challenge;

  const proceedLabel = isKhmer ? "ទៅមុខ — អនុវត្ត" : "Proceed — Implement";
  const cancelLabel  = isKhmer ? "មិនទាន់ — ពិចារណាបន្ថែម" : "Not Yet — Reconsider";
  const debateTitle  = isKhmer ? "ការជជែកដេញដោល — ការវិស្ជ្ជន" : "Implementation Debate";
  const subtitle     = isKhmer
    ? "ស្ដាប់ទាំងសំឡេងមុនពេលទៅ"
    : "Hear both voices before you commit";
  const contextLabel = isKhmer ? "ការរកឃើញ" : "Proposed Discovery";

  return (
    <AnimatePresence>
      {revolutionId && (
        <>
          {/* Backdrop */}
          <motion.div
            key="debate-backdrop"
            className="fixed inset-0 z-[60]"
            style={{ background: "hsl(220 20% 4% / 0.85)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
          />

          {/* Modal */}
          <motion.div
            key="debate-modal"
            className="fixed inset-0 z-[61] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-3xl rounded-2xl flex flex-col gap-4 p-6 max-h-[90vh] overflow-y-auto"
              style={{
                background: "linear-gradient(160deg, hsl(220 20% 8% / 0.98), hsl(220 18% 6% / 0.99))",
                border: "1px solid hsl(220, 15%, 20%)",
                boxShadow: "0 0 60px hsl(185 90% 40% / 0.12), 0 0 120px hsl(16 60% 35% / 0.08), 0 16px 48px rgba(0,0,0,0.7)",
                scrollbarWidth: "none",
              }}
              initial={{ scale: 0.94, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header row */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.5rem] uppercase tracking-widest mb-1" style={{ color: "hsl(220, 10%, 38%)" }}>
                    {contextLabel}
                  </p>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: rev.color }} />
                    <span className="font-mono text-[0.75rem] font-bold uppercase tracking-widest" style={{ color: rev.color }}>
                      {rev.shortName}
                    </span>
                  </div>
                  <p className="font-mono text-[0.65rem] font-bold uppercase tracking-widest" style={{ color: "hsl(220, 10%, 75%)" }}>
                    {debateTitle}
                  </p>
                  <p className="font-mono text-[0.52rem] mt-0.5" style={{ color: "hsl(220, 10%, 38%)" }}>
                    {subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <LangToggle isKhmer={isKhmer} onChange={setIsKhmer} />
                  <button onClick={onCancel} style={{ color: "hsl(220, 10%, 35%)" }}>
                    <X size={14} />
                  </button>
                </div>
              </div>

              {/* Divider with revolution name */}
              <div className="flex items-center gap-3">
                <div className="h-px flex-1" style={{ background: "hsl(220, 15%, 16%)" }} />
                <span className="font-mono text-[0.48rem] uppercase tracking-widest" style={{ color: "hsl(220, 10%, 30%)" }}>
                  {rev.name}
                </span>
                <div className="h-px flex-1" style={{ background: "hsl(220, 15%, 16%)" }} />
              </div>

              {/* Two-column debate */}
              <div className="flex flex-col md:flex-row gap-4">
                {/* Bucky side */}
                <div
                  className="flex-1 rounded-xl p-4 flex flex-col gap-3"
                  style={{ background: "hsl(185, 60%, 4%)", border: "1px solid hsl(185, 50%, 17%)" }}
                >
                  <div className="flex items-center gap-2">
                    <Atom size={13} style={{ color: "hsl(185, 90%, 55%)" }} />
                    <span className="font-mono text-[0.6rem] font-bold uppercase tracking-widest" style={{ color: "hsl(185, 90%, 60%)" }}>
                      {isKhmer ? "ចក្ខុវិស័យ Fuller" : "Fuller's Vision"}
                    </span>
                  </div>
                  <div className="h-px" style={{ background: "hsl(185, 50%, 16%)" }} />

                  {hasInsight ? (
                    <>
                      <p className="font-mono text-[0.58rem] font-bold uppercase tracking-widest" style={{ color: "hsl(185, 80%, 60%)" }}>
                        {t(insight.headline, isKhmer)}
                      </p>
                      <p className={`leading-relaxed ${isNonLatin ? "text-sm" : "font-mono text-[0.55rem]"}`} style={{ color: "hsl(185, 15%, 58%)" }}>
                        {t(insight.message, isKhmer)}
                      </p>
                    </>
                  ) : (
                    <p className="font-mono text-[0.55rem] italic" style={{ color: "hsl(185, 15%, 38%)" }}>
                      {isKhmer
                        ? "ទស្សនៈ Fuller ជាទូទៅ: ការបដិវត្ដពិតក្នុង Design Science ផ្ដួចផ្ដើមការចំណាយ ដើម្បីទទួលបានស៊ីណែជី ។"
                        : "Fuller's broader vision: every Design Science revolution front-loads cost to harvest long-term synergy across all vital signs."}
                    </p>
                  )}
                </div>

                {/* Vs divider (mobile: horizontal, md: vertical) */}
                <div className="flex md:flex-col items-center justify-center">
                  <div className="flex-1 h-px md:h-auto md:w-px md:flex-1" style={{ background: "hsl(220, 15%, 16%)" }} />
                  <div
                    className="mx-2 my-2 md:mx-0 md:my-2 w-8 h-8 rounded-full flex items-center justify-center font-mono text-[0.6rem] font-bold shrink-0"
                    style={{ background: "hsl(220, 18%, 11%)", border: "1px solid hsl(220, 15%, 20%)", color: "hsl(220, 10%, 45%)" }}
                  >
                    VS
                  </div>
                  <div className="flex-1 h-px md:h-auto md:w-px md:flex-1" style={{ background: "hsl(220, 15%, 16%)" }} />
                </div>

                {/* Skeptic side */}
                <div
                  className="flex-1 rounded-xl p-4 flex flex-col gap-3"
                  style={{ background: "hsl(16, 60%, 4%)", border: "1px solid hsl(16, 50%, 18%)" }}
                >
                  <div className="flex items-center gap-2">
                    <ShieldAlert size={13} style={{ color: "hsl(16, 80%, 58%)" }} />
                    <span className="font-mono text-[0.6rem] font-bold uppercase tracking-widest" style={{ color: "hsl(16, 70%, 60%)" }}>
                      {isKhmer ? "ការផ្ទៀងផ្ទាត់ប្រចាំថ្ងៃ" : "The Skeptic's Challenge"}
                    </span>
                  </div>
                  <div className="h-px" style={{ background: "hsl(16, 50%, 16%)" }} />

                  {hasChallenge ? (
                    <>
                      <p className="font-mono text-[0.58rem] font-bold uppercase tracking-widest" style={{ color: "hsl(16, 80%, 60%)" }}>
                        {t(challenge.headline, isKhmer)}
                      </p>
                      <p className={`leading-relaxed ${isNonLatin ? "text-sm" : "font-mono text-[0.55rem]"}`} style={{ color: "hsl(16, 10%, 58%)" }}>
                        {t(challenge.challenge, isKhmer)}
                      </p>
                      <div className="rounded px-2 py-1.5" style={{ background: "hsl(210, 12%, 7%)", border: "1px solid hsl(210, 10%, 15%)" }}>
                        <p className="font-mono text-[0.48rem] uppercase tracking-widest leading-relaxed" style={{ color: "hsl(200, 8%, 36%)" }}>
                          {isKhmer ? "ប្រភពការស្ទះ" : "Friction Source"}:&nbsp;
                          <span style={{ color: "hsl(16, 65%, 48%)" }}>
                            {t(challenge.inertia_source, isKhmer)}
                          </span>
                        </p>
                      </div>
                    </>
                  ) : (
                    <p className="font-mono text-[0.55rem] italic" style={{ color: "hsl(16, 10%, 38%)" }}>
                      {isKhmer
                        ? "គ្មានការប្រឆាំងជាក់លាក់ — ប៉ុន្តែ political inertia នៅស្ទះការអនុវត្ត ។"
                        : "No specific friction logged — but political inertia will still slow implementation."}
                    </p>
                  )}
                </div>
              </div>

              {/* Decision row */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={onConfirm}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-mono text-[0.58rem] font-bold uppercase tracking-widest transition-all"
                  style={{
                    background: "linear-gradient(135deg, hsl(185, 60%, 10%), hsl(185, 50%, 7%))",
                    border: "1px solid hsl(185, 70%, 35%)",
                    color: "hsl(185, 90%, 65%)",
                    boxShadow: "0 0 12px hsl(185 80% 40% / 0.2)",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 20px hsl(185 80% 45% / 0.4)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 0 12px hsl(185 80% 40% / 0.2)"; }}
                >
                  <CheckCircle2 size={12} />
                  {proceedLabel}
                </button>
                <button
                  onClick={onCancel}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-mono text-[0.58rem] font-bold uppercase tracking-widest transition-all"
                  style={{
                    background: "hsl(210, 12%, 8%)",
                    border: "1px solid hsl(210, 10%, 18%)",
                    color: "hsl(200, 10%, 45%)",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "hsl(16, 50%, 30%)"; e.currentTarget.style.color = "hsl(16, 60%, 55%)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "hsl(210, 10%, 18%)"; e.currentTarget.style.color = "hsl(200, 10%, 45%)"; }}
                >
                  <XCircle size={12} />
                  {cancelLabel}
                </button>
              </div>

              {/* Footer note */}
              <p className="font-mono text-[0.46rem] text-center" style={{ color: "hsl(220, 10%, 24%)" }}>
                {isKhmer
                  ? "ការទៅមុខ ជំរុញ discovery ប៉ុន្តែ political inertia នៅស្ទះ ។ ការពន្យារ ផ្ដល់ឱ្យអ្នកពេលភ្ញឹក ។"
                  : "Proceeding commits the discovery. Political inertia will still slow real-world rollout. Waiting lets you reconsider your allocation."}
              </p>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
