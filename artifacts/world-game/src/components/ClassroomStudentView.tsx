import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, CheckCircle2, Clock, Zap, X } from "lucide-react";
import { submitVote, subscribeToEvents, type ClassroomAllocation, type SSEMessage } from "@/services/classroomApi";
import ResourceAllocator from "@/components/ResourceAllocator";
import { ui } from "@/translations";
import type { Lang } from "@/context/LanguageContext";
import type { ResourceAllocation } from "@/data/worldGameData";

const BASE_STUDENT_ALLOCATION: ResourceAllocation = {
  renewableEnergy: 50,
  foodDistribution: 50,
  waterInfrastructure: 50,
  education: 50,
  healthcare: 50,
  militaryDisarmament: 50,
  researchAndDev: 50,
};

interface Props {
  sessionId: string;
  studentId: string;
  lang: Lang;
  onResult: (result: ClassroomAllocation) => void;
  onLeave: () => void;
}

export default function ClassroomStudentView({ sessionId, studentId, lang, onResult, onLeave }: Props) {
  const [allocation, setAllocation] = useState<ResourceAllocation>(BASE_STUDENT_ALLOCATION);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [executed, setExecuted] = useState(false);
  const [result, setResult] = useState<ClassroomAllocation | null>(null);
  const [voteCount, setVoteCount] = useState(0);

  useEffect(() => {
    const unsub = subscribeToEvents(sessionId, (msg: SSEMessage) => {
      if (msg.type === "init") {
        setVoteCount(msg.voteCount);
        if (msg.status === "executed" && msg.result) {
          setExecuted(true);
          setResult(msg.result);
          onResult(msg.result);
        }
      }
      if (msg.type === "vote_update") setVoteCount(msg.voteCount);
      if (msg.type === "executed" && msg.result) {
        setExecuted(true);
        setResult(msg.result);
        onResult(msg.result);
      }
    });
    return unsub;
  }, [sessionId, onResult]);

  const handleSubmit = useCallback(async () => {
    if (submitting || submitted) return;
    setSubmitting(true);
    try {
      await submitVote(sessionId, studentId, allocation as unknown as ClassroomAllocation);
      setSubmitted(true);
    } catch {
      // ignore — still mark as submitted optimistically
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }, [sessionId, studentId, allocation, submitting, submitted]);

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto"
      style={{ background: "hsl(220, 20%, 5%)" }}
    >
      {/* Top bar */}
      <div
        className="sticky top-0 z-10 flex items-center justify-between px-6 py-3"
        style={{ background: "hsl(220, 22%, 7%)", borderBottom: "1px solid hsl(185, 40%, 12%)" }}
      >
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: "hsl(185, 60%, 10%)", border: "1px solid hsl(185, 50%, 18%)" }}>
            <Users size={12} style={{ color: "hsl(185, 90%, 60%)" }} />
          </div>
          <div>
            <p className="font-mono text-[0.42rem] uppercase tracking-widest" style={{ color: "hsl(185, 30%, 38%)" }}>
              {ui("classroom_mode", lang)} — {ui("join_session", lang)}
            </p>
            <p className="font-mono text-[0.56rem] font-bold uppercase tracking-widest" style={{ color: "hsl(185, 80%, 65%)" }}>
              {ui("session_code", lang)}: <span style={{ color: "hsl(185, 90%, 72%)", letterSpacing: "0.15em" }}>{sessionId}</span>
            </p>
          </div>
        </div>
        <button
          onClick={onLeave}
          className="font-mono text-[0.44rem] uppercase tracking-widest flex items-center gap-1 px-2 py-1 rounded transition-colors"
          style={{ color: "hsl(220, 10%, 38%)", border: "1px solid hsl(220, 15%, 18%)" }}
        >
          <X size={11} />
          {ui("leave_session", lang)}
        </button>
      </div>

      <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-8 flex flex-col gap-6">
        {/* Title */}
        <div>
          <p className="font-mono text-[0.46rem] uppercase tracking-widest mb-1" style={{ color: "hsl(185, 30%, 38%)" }}>
            WORLD GAME — DESIGN SCIENCE ENGINE
          </p>
          <h1 className="font-mono font-black uppercase tracking-widest" style={{ fontSize: "1.4rem", color: "hsl(220, 10%, 85%)", lineHeight: 1.1 }}>
            {ui("your_proposed_world", lang)}
          </h1>
          <p className="font-mono text-[0.5rem] mt-2 leading-relaxed" style={{ color: "hsl(220, 8%, 48%)" }}>
            Allocate the world's resources to maximize humanity's well-being. Your proposal will be combined with your classmates' to form a Collective Will.
          </p>
        </div>

        {/* Sliders — locked after submit */}
        <div
          className="rounded-2xl p-6"
          style={{ background: "hsl(220, 22%, 7%)", border: "1px solid hsl(185, 40%, 14%)" }}
        >
          <ResourceAllocator
            allocation={allocation}
            onChange={(key, value) => setAllocation((prev) => ({ ...prev, [key]: value }))}
            locked={submitted}
            wide
            language={lang}
            workshopMode={true}
          />
        </div>

        {/* Submit / Waiting / Result states */}
        <AnimatePresence mode="wait">
          {!submitted && (
            <motion.button
              key="submit"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full py-4 rounded-xl font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
              style={{
                fontSize: "0.7rem",
                background: "hsl(185, 60%, 12%)",
                border: "1px solid hsl(185, 55%, 26%)",
                color: "hsl(185, 90%, 65%)",
                boxShadow: "0 0 24px hsl(185 90% 40% / 0.12)",
                cursor: submitting ? "not-allowed" : "pointer",
              }}
            >
              {submitting ? (
                <span className="animate-pulse">{ui("submit_vote", lang)}</span>
              ) : (
                <><Zap size={15} /><span>{ui("submit_vote", lang)}</span></>
              )}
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
                <CheckCircle2 size={16} style={{ color: "hsl(140, 80%, 55%)" }} />
                <p className="font-mono text-[0.6rem] font-bold uppercase tracking-widest" style={{ color: "hsl(140, 80%, 60%)" }}>
                  {ui("vote_submitted", lang)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={13} className="animate-pulse" style={{ color: "hsl(38, 80%, 55%)" }} />
                <p className="font-mono text-[0.5rem] uppercase tracking-widest" style={{ color: "hsl(38, 60%, 55%)" }}>
                  {ui("waiting_for_teacher", lang)}
                </p>
              </div>
              <p className="font-mono text-[0.44rem]" style={{ color: "hsl(38, 30%, 42%)" }}>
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
                <Zap size={15} style={{ color: "hsl(185, 90%, 60%)" }} />
                <p className="font-mono text-[0.6rem] font-bold uppercase tracking-widest" style={{ color: "hsl(185, 90%, 65%)" }}>
                  {ui("collective_will_applied", lang)}
                </p>
              </div>
              <p className="font-mono text-[0.48rem] leading-relaxed" style={{ color: "hsl(185, 20%, 50%)" }}>
                The teacher has executed the class vote. The simulation has been updated with the group's collective allocation. See the results on the main screen.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
