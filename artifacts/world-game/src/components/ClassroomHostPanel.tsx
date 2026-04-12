import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Zap, Copy, CheckCheck, X } from "lucide-react";
import { executeSession, subscribeToEvents, type ClassroomAllocation, type SSEMessage } from "@/services/classroomApi";
import { ui } from "@/translations";
import type { Lang } from "@/context/LanguageContext";

interface Props {
  sessionId: string;
  hostToken: string;
  lang: Lang;
  onExecute: (result: ClassroomAllocation) => void;
  onEnd: () => void;
}

export default function ClassroomHostPanel({ sessionId, hostToken, lang, onExecute, onEnd }: Props) {
  const [voteCount, setVoteCount] = useState(0);
  const [executing, setExecuting] = useState(false);
  const [executed, setExecuted] = useState(false);
  const [copied, setCopied] = useState(false);

  const joinUrl = typeof window !== "undefined"
    ? `${window.location.origin}${window.location.pathname}?session=${sessionId}`
    : "";

  // SSE subscription for live vote count
  useEffect(() => {
    const unsub = subscribeToEvents(sessionId, (msg: SSEMessage) => {
      if (msg.type === "init" || msg.type === "vote_update") {
        setVoteCount(msg.voteCount);
      }
      if (msg.type === "executed") {
        setExecuted(true);
        if (msg.result) onExecute(msg.result);
      }
    });
    return unsub;
  }, [sessionId, onExecute]);

  const handleExecute = useCallback(async () => {
    if (executing || executed) return;
    setExecuting(true);
    try {
      const { result } = await executeSession(sessionId, hostToken);
      if (result) onExecute(result);
      setExecuted(true);
    } catch {
      // ignore
    } finally {
      setExecuting(false);
    }
  }, [sessionId, hostToken, executing, executed, onExecute]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(joinUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [joinUrl]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="rounded-2xl p-6 flex flex-col gap-5"
      style={{
        background: "linear-gradient(135deg, hsl(220 22% 8%), hsl(185 30% 7%))",
        border: "1px solid hsl(185, 45%, 18%)",
        boxShadow: "0 4px 32px hsl(185 90% 45% / 0.08)",
      }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "hsl(185, 60%, 10%)", border: "1px solid hsl(185, 50%, 20%)" }}>
            <Users size={14} style={{ color: "hsl(185, 90%, 60%)" }} />
          </div>
          <div>
            <p className="font-mono text-[0.44rem] uppercase tracking-widest" style={{ color: "hsl(185, 30%, 38%)" }}>
              {ui("classroom_mode", lang)}
            </p>
            <p className="font-mono text-[0.58rem] font-bold uppercase tracking-widest" style={{ color: "hsl(185, 80%, 65%)" }}>
              HOST — LIVE SESSION
            </p>
          </div>
        </div>
        <button
          onClick={onEnd}
          className="font-mono text-[0.44rem] uppercase tracking-widest flex items-center gap-1 px-2 py-1 rounded transition-colors"
          style={{ color: "hsl(220, 10%, 38%)", border: "1px solid hsl(220, 15%, 18%)" }}
        >
          <X size={11} />
          {ui("end_session", lang)}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Session code block */}
        <div className="rounded-xl p-4 flex flex-col gap-2" style={{ background: "hsl(220, 20%, 6%)", border: "1px solid hsl(185, 40%, 14%)" }}>
          <p className="font-mono text-[0.44rem] uppercase tracking-widest" style={{ color: "hsl(185, 25%, 40%)" }}>
            {ui("session_code", lang)}
          </p>
          <p
            className="font-mono font-black tracking-[0.35em] select-all"
            style={{ fontSize: "2.5rem", lineHeight: 1, color: "hsl(185, 90%, 65%)", textShadow: "0 0 24px hsl(185 90% 60% / 0.4)" }}
          >
            {sessionId}
          </p>
          <div className="mt-1 flex flex-col gap-1">
            <p className="font-mono text-[0.42rem] uppercase tracking-widest" style={{ color: "hsl(185, 20%, 35%)" }}>
              {ui("join_at", lang)}
            </p>
            <div className="flex items-center gap-2">
              <p
                className="font-mono text-[0.46rem] flex-1 truncate rounded px-2 py-1"
                style={{ color: "hsl(185, 50%, 55%)", background: "hsl(220, 18%, 9%)", border: "1px solid hsl(185, 30%, 14%)" }}
              >
                {joinUrl}
              </p>
              <button
                onClick={handleCopy}
                className="shrink-0 rounded p-1.5 transition-colors"
                style={{ background: "hsl(185, 40%, 10%)", border: "1px solid hsl(185, 40%, 18%)" }}
                title="Copy link"
              >
                {copied ? <CheckCheck size={12} style={{ color: "hsl(140, 80%, 55%)" }} /> : <Copy size={12} style={{ color: "hsl(185, 60%, 50%)" }} />}
              </button>
            </div>
          </div>
        </div>

        {/* Vote counter + execute */}
        <div className="rounded-xl p-4 flex flex-col gap-3" style={{ background: "hsl(220, 20%, 6%)", border: "1px solid hsl(185, 40%, 14%)" }}>
          <p className="font-mono text-[0.44rem] uppercase tracking-widest" style={{ color: "hsl(185, 25%, 40%)" }}>
            {ui("awaiting_votes", lang)}
          </p>

          {/* Vote count display */}
          <div className="flex items-end gap-2">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={voteCount}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="font-mono font-black"
                style={{ fontSize: "2rem", lineHeight: 1, color: "hsl(38, 95%, 65%)" }}
              >
                {voteCount}
              </motion.span>
            </AnimatePresence>
            <span className="font-mono text-[0.52rem] pb-1" style={{ color: "hsl(38, 40%, 45%)" }}>
              {ui("students_voted", lang)}
            </span>
          </div>

          {/* Progress dots — animate as votes come in */}
          <div className="flex gap-1 flex-wrap">
            {Array.from({ length: Math.max(voteCount, 1) }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-2 h-2 rounded-full"
                style={{ background: i < voteCount ? "hsl(38, 90%, 60%)" : "hsl(220, 18%, 14%)" }}
              />
            ))}
          </div>

          {/* Execute button */}
          <button
            onClick={handleExecute}
            disabled={voteCount === 0 || executing || executed}
            className="mt-auto w-full py-2.5 rounded-lg font-mono text-[0.56rem] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
            style={{
              background: executed
                ? "hsl(140, 50%, 10%)"
                : voteCount > 0
                ? "hsl(38, 60%, 12%)"
                : "hsl(220, 18%, 10%)",
              border: `1px solid ${executed ? "hsl(140, 50%, 22%)" : voteCount > 0 ? "hsl(38, 55%, 28%)" : "hsl(220, 15%, 18%)"}`,
              color: executed
                ? "hsl(140, 80%, 55%)"
                : voteCount > 0
                ? "hsl(38, 95%, 65%)"
                : "hsl(220, 10%, 32%)",
              cursor: voteCount > 0 && !executing && !executed ? "pointer" : "not-allowed",
              opacity: voteCount === 0 ? 0.5 : 1,
            }}
          >
            {executed ? (
              <><CheckCheck size={12} /><span>{ui("collective_will_applied", lang)}</span></>
            ) : executing ? (
              <span className="animate-pulse">{ui("execute_collective_will", lang)}</span>
            ) : (
              <><Zap size={12} /><span>{ui("execute_collective_will", lang)}</span></>
            )}
          </button>
        </div>
      </div>

      {/* Instruction strip */}
      <p className="font-mono text-[0.44rem] leading-relaxed" style={{ color: "hsl(185, 15%, 35%)" }}>
        Students enter code <span style={{ color: "hsl(185, 90%, 65%)" }}>{sessionId}</span> → adjust sliders → submit. When ready, press EXECUTE to apply the group average to the live simulation.
      </p>
    </motion.div>
  );
}
