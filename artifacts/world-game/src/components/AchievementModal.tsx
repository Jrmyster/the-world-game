/**
 * AchievementModal — Triggers when a player hits a Planetary Vital Signs milestone.
 * Shows the achievement, collects the cooperator's name, and exports a
 * "Certificate of Cooperation" PDF via the existing html2canvas/jsPDF pipeline.
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, FileText, ArrowRight } from "lucide-react";
import { ui } from "@/translations";
import { generateCertificatePDF } from "@/utils/generateCertificatePDF";
import CertificateTemplate from "@/components/CertificateTemplate";
import type { Milestone } from "@/data/milestones";
import type { VitalSigns } from "@/data/worldGameData";

interface Props {
  milestone: Milestone | null;
  vitals: VitalSigns;
  currentYear: number;
  lang: string;
  onClose: () => void;
}

function Particles({ hue }: { hue: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const particles = Array.from({ length: 60 }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 4 - 2,
      r: Math.random() * 3 + 1,
      life: Math.random() * 0.6 + 0.4,
      decay: Math.random() * 0.01 + 0.006,
    }));
    let frame: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.life -= p.decay;
        if (p.life <= 0) {
          p.x = canvas.width * Math.random();
          p.y = canvas.height;
          p.vx = (Math.random() - 0.5) * 2;
          p.vy = -(Math.random() * 3 + 1.5);
          p.life = Math.random() * 0.6 + 0.4;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 80%, 65%, ${p.life})`;
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [hue]);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export default function AchievementModal({ milestone, vitals, currentYear, lang, onClose }: Props) {
  const [name, setName] = useState("");
  const [exporting, setExporting] = useState(false);

  const accentColor = milestone ? `hsl(${milestone.hue}, 85%, 62%)` : "hsl(185,85%,62%)";
  const borderColor = milestone ? `hsl(${milestone.hue}, 80%, 40%, 0.55)` : "hsl(185,80%,40%,0.55)";
  const glowColor   = milestone ? `hsl(${milestone.hue}, 85%, 45%, 0.3)` : "hsl(185,85%,45%,0.3)";
  const bgColor     = milestone ? `hsl(${milestone.hue}, 25%, 5%)` : "hsl(185,25%,5%)";

  async function handleDownload() {
    setExporting(true);
    try {
      await generateCertificatePDF(
        "certificate-of-cooperation",
        `Certificate_${milestone?.id ?? "achievement"}_${currentYear}.pdf`,
      );
    } catch (err) {
      console.error("Certificate export failed:", err);
    } finally {
      setExporting(false);
    }
  }

  return (
    <AnimatePresence>
      {milestone && (
        <motion.div
          key="achievement"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ zIndex: 9000, background: "rgba(2, 8, 10, 0.92)" }}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
            className="relative w-full max-w-lg rounded-2xl overflow-hidden"
            style={{
              background: bgColor,
              border: `1px solid ${borderColor}`,
              boxShadow: `0 0 60px ${glowColor}, 0 0 120px ${glowColor.replace("0.3", "0.1")}`,
            }}
          >
            <Particles hue={milestone.hue} />

            {/* ── Header ────────────────────────────────────────────────── */}
            <div className="relative z-10 text-center px-8 pt-8 pb-6"
              style={{ borderBottom: `1px solid ${borderColor.replace("0.55", "0.2")}` }}
            >
              <div style={{ fontSize: "0.5rem", letterSpacing: "0.28em", color: accentColor, marginBottom: 16, fontFamily: "monospace" }}>
                {ui("achievement_unlocked", lang)}
              </div>

              <motion.div
                animate={{ rotate: [0, -6, 6, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4 }}
                className="flex justify-center mb-5"
              >
                <Award
                  size={56}
                  style={{
                    color: accentColor,
                    filter: `drop-shadow(0 0 18px ${accentColor})`,
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-mono font-black tracking-widest"
                style={{
                  fontSize: "1.3rem",
                  color: accentColor,
                  textShadow: `0 0 24px ${accentColor}80`,
                  marginBottom: 6,
                }}
              >
                {ui(milestone.titleKey, lang).toUpperCase()}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-mono text-[0.68rem] leading-relaxed"
                style={{ color: `hsl(${milestone.hue}, 30%, 58%)`, maxWidth: 380, margin: "0 auto" }}
              >
                {ui(milestone.descKey, lang)}
              </motion.div>
            </div>

            {/* ── Name input ─────────────────────────────────────────────── */}
            <div className="relative z-10 px-8 py-5">
              <div className="font-mono text-[0.54rem] tracking-widest mb-2"
                style={{ color: `hsl(${milestone.hue}, 40%, 40%)` }}>
                {ui("cert_name_label", lang)}
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={ui("cert_name_placeholder", lang)}
                maxLength={52}
                className="w-full font-mono text-[0.78rem] px-4 py-2.5 rounded-lg outline-none"
                style={{
                  background: `hsl(${milestone.hue}, 20%, 8%)`,
                  border: `1px solid hsl(${milestone.hue}, 40%, 18%)`,
                  color: accentColor,
                  letterSpacing: "0.06em",
                }}
              />
            </div>

            {/* ── Action buttons ─────────────────────────────────────────── */}
            <div className="relative z-10 px-8 pb-8 flex items-center justify-center gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-[0.68rem] tracking-widest"
                style={{
                  background: `hsl(${milestone.hue}, 15%, 10%)`,
                  border: `1px solid hsl(${milestone.hue}, 30%, 20%)`,
                  color: `hsl(${milestone.hue}, 30%, 52%)`,
                }}
              >
                <ArrowRight size={13} />
                {ui("cert_continue_btn", lang)}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleDownload}
                disabled={exporting}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-[0.68rem] tracking-widest"
                style={{
                  background: `hsl(${milestone.hue}, 70%, 50%, 0.14)`,
                  border: `1px solid hsl(${milestone.hue}, 70%, 45%, 0.55)`,
                  color: exporting ? `hsl(${milestone.hue}, 40%, 42%)` : accentColor,
                  cursor: exporting ? "wait" : "pointer",
                }}
              >
                <FileText size={13} />
                {exporting ? ui("generating_pdf", lang) : ui("cert_download_btn", lang)}
              </motion.button>
            </div>
          </motion.div>

          {/* Off-screen certificate — always in DOM while modal is open */}
          <CertificateTemplate
            milestone={milestone}
            vitals={vitals}
            currentYear={currentYear}
            cooperatorName={name}
            lang={lang}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
