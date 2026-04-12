import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Droplets, Leaf, Trophy, Globe } from "lucide-react";
import { campaignT, CAMPAIGN_WIN } from "@/data/campaignMode";

type Lang = 'en' | 'km' | 'fr' | 'de' | 'zh' | 'es' | 'hi';

interface CampaignVictoryModalProps {
  open: boolean;
  lang: Lang;
  waterValue: number;
  bioValue: number;
  onUnlock: () => void;
}

function StarCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const stars: { x: number; y: number; r: number; alpha: number; vx: number; vy: number; color: string }[] = [];
    const colors = ["hsl(210,90%,70%)", "hsl(185,90%,65%)", "hsl(140,80%,60%)", "hsl(38,90%,65%)", "hsl(270,80%,70%)"];
    for (let i = 0; i < 70; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.5 + 0.5,
        alpha: Math.random(),
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    let raf: number;
    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        s.x += s.vx;
        s.y += s.vy;
        s.alpha = 0.3 + 0.7 * Math.abs(Math.sin(Date.now() / 1000 + s.x));
        if (s.x < 0) s.x = canvas.width;
        if (s.x > canvas.width) s.x = 0;
        if (s.y < 0) s.y = canvas.height;
        if (s.y > canvas.height) s.y = 0;
      }
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl" />;
}

function StatBar({ icon, label, value, target, color }: {
  icon: React.ReactNode; label: string; value: number; target: number; color: string;
}) {
  return (
    <div className="rounded-xl p-3" style={{ background: "hsl(220,22%,9%)", border: `1px solid ${color}44` }}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <span style={{ color }}>{icon}</span>
          <span className="font-mono text-[0.52rem] font-bold tracking-widest" style={{ color }}>
            {label}
          </span>
        </div>
        <span className="font-mono text-[0.58rem] font-bold" style={{ color }}>
          {value.toFixed(0)}%
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "hsl(220,20%,14%)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(value, 100)}%` }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="font-mono text-[0.44rem]" style={{ color: "hsl(220,10%,35%)" }}>0%</span>
        <span className="font-mono text-[0.44rem]" style={{ color: "hsl(220,10%,35%)" }}>
          target: {target}%
        </span>
        <span className="font-mono text-[0.44rem]" style={{ color: "hsl(220,10%,35%)" }}>100%</span>
      </div>
    </div>
  );
}

export default function CampaignVictoryModal({ open, lang, waterValue, bioValue, onUnlock }: CampaignVictoryModalProps) {
  const t = (key: string) => campaignT(key, lang);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50"
            style={{ background: "rgba(0,0,0,0.9)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          />
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 240, delay: 0.1 }}
              className="relative w-full max-w-md rounded-2xl overflow-hidden"
              style={{
                background: "hsl(220,22%,6%)",
                border: "1px solid hsl(210,70%,30%)",
                boxShadow: "0 0 80px hsl(210,80%,20%,0.6), 0 0 120px hsl(140,60%,10%,0.4)",
              }}
            >
              <StarCanvas />

              <div className="relative z-10 px-6 py-8">
                {/* Icon */}
                <motion.div
                  className="flex justify-center mb-4"
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 14, stiffness: 200, delay: 0.3 }}
                >
                  <div className="p-4 rounded-2xl" style={{ background: "hsl(210,60%,14%)", border: "1px solid hsl(210,60%,28%)" }}>
                    <Trophy size={32} style={{ color: "hsl(210,90%,68%)" }} />
                  </div>
                </motion.div>

                {/* Title */}
                <motion.div
                  className="text-center mb-1"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                >
                  <h2 className="font-mono font-bold tracking-widest"
                    style={{ color: "hsl(210,90%,72%)", fontSize: lang === 'km' ? "0.9rem" : "1rem" }}>
                    {t("victory_title")}
                  </h2>
                </motion.div>

                <motion.p
                  className={`text-center leading-relaxed mb-6 ${lang === 'km' ? "text-sm" : "font-mono text-[0.54rem]"}`}
                  style={{ color: "hsl(210,20%,55%)" }}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
                >
                  {t("victory_subtitle")}
                </motion.p>

                {/* Stats */}
                <motion.div
                  className="space-y-3 mb-6"
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65 }}
                >
                  <StatBar
                    icon={<Droplets size={11} />}
                    label="WATER INFRASTRUCTURE"
                    value={waterValue}
                    target={CAMPAIGN_WIN.water}
                    color="hsl(200,90%,60%)"
                  />
                  <StatBar
                    icon={<Leaf size={11} />}
                    label="BIODIVERSITY"
                    value={bioValue}
                    target={CAMPAIGN_WIN.biodiversity}
                    color="hsl(140,80%,55%)"
                  />
                </motion.div>

                {/* Unlock button */}
                <motion.button
                  onClick={onUnlock}
                  className="w-full py-3 rounded-xl font-mono text-[0.64rem] font-bold tracking-widest flex items-center justify-center gap-2 transition-all"
                  style={{
                    background: "hsl(210,80%,22%)",
                    border: "1px solid hsl(210,70%,38%)",
                    color: "hsl(210,90%,75%)",
                    boxShadow: "0 0 24px hsl(210,80%,20%,0.5)",
                  }}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Globe size={13} />
                  {t("unlock_btn")}
                </motion.button>

                <motion.p
                  className="text-center font-mono text-[0.44rem] mt-3"
                  style={{ color: "hsl(220,10%,28%)" }}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                >
                  Attributed to Jared Wright — Peace Corps volunteer, Cambodia
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
