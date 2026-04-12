import { motion, AnimatePresence } from "framer-motion";
import { X, Droplets, Leaf, AlertTriangle, Target, ShieldAlert } from "lucide-react";
import { campaignT, CAMPAIGN_WIN, CAMPAIGN_BUDGET_CAP } from "@/data/campaignMode";

type Lang = 'en' | 'km' | 'fr' | 'de' | 'zh' | 'es' | 'hi';

interface MissionBriefingModalProps {
  open: boolean;
  lang: Lang;
  onStart: () => void;
  onCancel: () => void;
}

export default function MissionBriefingModal({ open, lang, onStart, onCancel }: MissionBriefingModalProps) {
  const t = (key: string) => campaignT(key, lang);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50"
            style={{ background: "rgba(0,0,0,0.85)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onCancel}
          />
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              transition={{ type: "spring", damping: 22, stiffness: 260 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl"
              style={{ background: "hsl(220,22%,7%)", border: "1px solid hsl(210,80%,30%)", boxShadow: "0 0 60px hsl(210,80%,20%,0.6)" }}
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 z-10 px-6 pt-6 pb-4 flex items-start justify-between"
                style={{ background: "hsl(220,22%,7%)", borderBottom: "1px solid hsl(220,20%,12%)" }}>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[0.48rem] tracking-widest px-2 py-0.5 rounded"
                      style={{ background: "hsl(210,80%,18%)", color: "hsl(210,90%,65%)", border: "1px solid hsl(210,60%,28%)" }}>
                      MEKONG · CAMBODIA
                    </span>
                    <span className="font-mono text-[0.48rem] tracking-widest px-2 py-0.5 rounded"
                      style={{ background: "hsl(38,70%,12%)", color: "hsl(38,90%,60%)", border: "1px solid hsl(38,60%,24%)" }}>
                      STAGE 1
                    </span>
                  </div>
                  <h2 className="font-mono font-bold tracking-widest" style={{ color: "hsl(210,90%,72%)", fontSize: "1rem" }}>
                    {t("mission_title")}
                  </h2>
                  <p className="font-mono text-[0.56rem] tracking-widest mt-0.5" style={{ color: "hsl(210,40%,50%)" }}>
                    {t("mission_subtitle")}
                  </p>
                </div>
                <button onClick={onCancel} className="p-1.5 rounded transition-colors ml-4 shrink-0"
                  style={{ color: "hsl(220,10%,40%)", background: "transparent" }}>
                  <X size={14} />
                </button>
              </div>

              <div className="px-6 py-5 space-y-5">
                {/* Briefing text */}
                <div className="rounded-xl p-4" style={{ background: "hsl(210,30%,6%)", border: "1px solid hsl(210,40%,14%)" }}>
                  {t("briefing_body").split("\n\n").map((para, i) => (
                    <p key={i} className={`leading-relaxed ${lang === 'km' ? "text-sm" : "font-mono text-[0.56rem]"} ${i > 0 ? "mt-3" : ""}`}
                      style={{ color: "hsl(210,15%,62%)" }}>
                      {para}
                    </p>
                  ))}
                </div>

                {/* Critical conditions */}
                <div>
                  <p className="font-mono text-[0.48rem] tracking-widest mb-2" style={{ color: "hsl(38,80%,55%)" }}>
                    — CRITICAL CONDITIONS —
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {[
                      { text: t("challenge_1"), icon: <AlertTriangle size={10} /> },
                      { text: t("challenge_2"), icon: <ShieldAlert size={10} /> },
                    ].map((c, i) => (
                      <div key={i} className="rounded-lg p-3" style={{ background: "hsl(38,50%,7%)", border: "1px solid hsl(38,60%,18%)" }}>
                        <div className="flex items-start gap-2">
                          <span className="shrink-0 mt-0.5" style={{ color: "hsl(38,90%,55%)" }}>{c.icon}</span>
                          <p className={`leading-relaxed ${lang === 'km' ? "text-xs" : "font-mono text-[0.52rem]"}`}
                            style={{ color: "hsl(38,15%,60%)" }}>
                            {c.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Win objectives */}
                <div>
                  <p className="font-mono text-[0.48rem] tracking-widest mb-2" style={{ color: "hsl(185,80%,55%)" }}>
                    — {t("objectives_header")} —
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-lg p-3" style={{ background: "hsl(200,60%,6%)", border: "1px solid hsl(200,60%,18%)" }}>
                      <div className="flex items-center gap-2 mb-1">
                        <Droplets size={11} style={{ color: "hsl(200,90%,60%)" }} />
                        <span className="font-mono text-[0.52rem] font-bold tracking-widest" style={{ color: "hsl(200,90%,65%)" }}>
                          WATER ≥ {CAMPAIGN_WIN.water}%
                        </span>
                      </div>
                      <p className={`leading-relaxed ${lang === 'km' ? "text-xs" : "font-mono text-[0.5rem]"}`}
                        style={{ color: "hsl(200,20%,55%)" }}>
                        {t("objective_water")}
                      </p>
                    </div>
                    <div className="rounded-lg p-3" style={{ background: "hsl(140,40%,6%)", border: "1px solid hsl(140,50%,16%)" }}>
                      <div className="flex items-center gap-2 mb-1">
                        <Leaf size={11} style={{ color: "hsl(140,80%,55%)" }} />
                        <span className="font-mono text-[0.52rem] font-bold tracking-widest" style={{ color: "hsl(140,80%,60%)" }}>
                          BIODIVERSITY ≥ {CAMPAIGN_WIN.biodiversity}%
                        </span>
                      </div>
                      <p className={`leading-relaxed ${lang === 'km' ? "text-xs" : "font-mono text-[0.5rem]"}`}
                        style={{ color: "hsl(140,15%,55%)" }}>
                        {t("objective_bio")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Budget constraint note */}
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
                  style={{ background: "hsl(270,40%,8%)", border: "1px solid hsl(270,40%,18%)" }}>
                  <Target size={10} style={{ color: "hsl(270,70%,65%)", flexShrink: 0 }} />
                  <p className="font-mono text-[0.5rem] leading-relaxed" style={{ color: "hsl(270,20%,55%)" }}>
                    {t("budget_note")} (max {CAMPAIGN_BUDGET_CAP})
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-1">
                  <button
                    onClick={onCancel}
                    className="flex-1 py-2.5 rounded-xl font-mono text-[0.6rem] tracking-widest transition-all"
                    style={{ background: "hsl(220,20%,10%)", border: "1px solid hsl(220,15%,18%)", color: "hsl(220,10%,45%)" }}>
                    {t("cancel_btn")}
                  </button>
                  <button
                    onClick={onStart}
                    className="flex-[2] py-2.5 rounded-xl font-mono text-[0.62rem] font-bold tracking-widest transition-all"
                    style={{ background: "hsl(210,80%,22%)", border: "1px solid hsl(210,70%,38%)", color: "hsl(210,90%,75%)", boxShadow: "0 0 20px hsl(210,80%,20%,0.4)" }}>
                    {t("start_btn")}
                  </button>
                </div>

                <p className="text-center font-mono text-[0.44rem]" style={{ color: "hsl(220,10%,28%)" }}>
                  Attributed to Jared Wright — Peace Corps volunteer, Cambodia
                </p>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
