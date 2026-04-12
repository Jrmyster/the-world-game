import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, X, ArrowRight, AlertTriangle } from "lucide-react";
import { getSession } from "@/services/classroomApi";
import { ui } from "@/translations";
import type { Lang } from "@/context/LanguageContext";

interface Props {
  open: boolean;
  lang: Lang;
  onJoin: (sessionId: string) => void;
  onClose: () => void;
  initialCode?: string;
}

export default function ClassroomJoinModal({ open, lang, onJoin, onClose, initialCode = "" }: Props) {
  const [code, setCode] = useState(initialCode.toUpperCase());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setCode(initialCode.toUpperCase());
      setError("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open, initialCode]);

  async function handleJoin() {
    const trimmed = code.trim().toUpperCase();
    if (trimmed.length !== 4) { setError(ui("enter_session_id", lang)); return; }
    setLoading(true);
    setError("");
    try {
      await getSession(trimmed);
      onJoin(trimmed);
    } catch {
      setError(ui("session_not_found", lang));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[80]"
            style={{ background: "hsl(220 20% 4% / 0.85)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-[81] flex items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-sm rounded-2xl p-8 flex flex-col gap-6"
              style={{
                background: "linear-gradient(160deg, hsl(220 20% 9% / 0.99), hsl(220 18% 7% / 0.99))",
                border: "1px solid hsl(185, 40%, 18%)",
                boxShadow: "0 0 60px hsl(185 90% 40% / 0.15), 0 16px 48px rgba(0,0,0,0.8)",
              }}
              initial={{ scale: 0.92, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "hsl(185, 60%, 10%)", border: "1px solid hsl(185, 50%, 22%)" }}>
                    <Users size={16} style={{ color: "hsl(185, 90%, 60%)" }} />
                  </div>
                  <div>
                    <p className="font-mono text-[0.48rem] uppercase tracking-widest mb-0.5" style={{ color: "hsl(185, 30%, 40%)" }}>
                      {ui("classroom_mode", lang)}
                    </p>
                    <p className="font-mono text-sm font-bold uppercase tracking-widest" style={{ color: "hsl(185, 90%, 70%)" }}>
                      {ui("join_world_game", lang)}
                    </p>
                  </div>
                </div>
                <button onClick={onClose} style={{ color: "hsl(220, 10%, 35%)" }}>
                  <X size={16} />
                </button>
              </div>

              {/* Code input */}
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[0.48rem] uppercase tracking-widest" style={{ color: "hsl(185, 20%, 45%)" }}>
                  {ui("enter_session_id", lang)}
                </label>
                <input
                  ref={inputRef}
                  type="text"
                  value={code}
                  maxLength={4}
                  autoCapitalize="characters"
                  spellCheck={false}
                  onChange={(e) => { setCode(e.target.value.toUpperCase()); setError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleJoin()}
                  className="w-full rounded-lg text-center font-mono text-3xl font-bold tracking-[0.3em] uppercase outline-none transition-all"
                  style={{
                    background: "hsl(220, 18%, 11%)",
                    border: `1px solid ${error ? "hsl(16, 60%, 40%)" : "hsl(185, 40%, 20%)"}`,
                    color: "hsl(185, 90%, 70%)",
                    padding: "0.75rem",
                    letterSpacing: "0.4em",
                  }}
                  placeholder="BKY7"
                />
                {error && (
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle size={11} style={{ color: "hsl(16, 80%, 55%)" }} />
                    <span className="font-mono text-[0.48rem] uppercase tracking-widest" style={{ color: "hsl(16, 70%, 55%)" }}>
                      {error}
                    </span>
                  </div>
                )}
              </div>

              {/* Submit */}
              <button
                onClick={handleJoin}
                disabled={loading || code.length !== 4}
                className="w-full py-3 rounded-lg font-mono text-[0.62rem] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
                style={{
                  background: code.length === 4 && !loading ? "hsl(185, 60%, 15%)" : "hsl(220, 18%, 10%)",
                  border: `1px solid ${code.length === 4 && !loading ? "hsl(185, 55%, 30%)" : "hsl(220, 15%, 20%)"}`,
                  color: code.length === 4 && !loading ? "hsl(185, 90%, 65%)" : "hsl(220, 10%, 35%)",
                  cursor: code.length === 4 && !loading ? "pointer" : "not-allowed",
                }}
              >
                {loading ? (
                  <span className="animate-pulse">{ui("join_session", lang)}</span>
                ) : (
                  <><span>{ui("join_session", lang)}</span><ArrowRight size={13} /></>
                )}
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
