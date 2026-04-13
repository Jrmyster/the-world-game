import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Globe, FlaskConical, FileText, Users, BookOpen, Code2 } from "lucide-react";
import buckyPortrait from "@/assets/buckminster-fuller.webp";
import { useTrans } from "@/context/LanguageContext";
import type { VitalSigns } from "@/data/worldGameData";
import type { DiscoveredRevolution } from "@/data/revolutions";
import ReportCardTemplate from "@/components/ReportCardTemplate";
import { generatePDF } from "@/utils/generatePDF";

import type { ThemeMode, SolarPhase } from "@/hooks/useSolarPhase";

type Lang = 'en' | 'km' | 'fr' | 'de' | 'zh' | 'es' | 'hi';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onGoResearchLab: () => void;
  onGoMap: () => void;
  onHostClassroom?: () => void;
  language?: Lang;
  onLanguageChange?: (l: Lang) => void;
  themeMode?: ThemeMode;
  onThemeModeChange?: (v: ThemeMode) => void;
  solarPhase?: SolarPhase;
  workshopMode?: boolean;
  onWorkshopModeChange?: (v: boolean) => void;
  sandboxMode?: boolean;
  onSandboxModeChange?: (v: boolean) => void;
  sandboxAvailable?: boolean;
  vitals?: VitalSigns;
  finalYear?: number;
  discoveredRevolutions?: DiscoveredRevolution[];
  gameResult?: "victory" | "defeat" | null;
}


const LINEAGE_THINKERS = [
  { name: "Jacque Fresco",           role: "Resource-Based Economy",  href: "https://www.thevenusproject.com/" },
  { name: "Alfred Korzybski",        role: "General Semantics",       href: "https://en.wikipedia.org/wiki/Alfred_Korzybski" },
  { name: "Jack Catran",             role: "Systems Thinking",        href: "https://en.wikipedia.org/wiki/Jack_Catran" },
  { name: "George Santayana",        role: "Philosophy & Naturalism", href: "https://en.wikipedia.org/wiki/George_Santayana" },
  { name: "Cassius J. Keyser",       role: "Mathematical Philosophy", href: "https://en.wikipedia.org/wiki/Cassius_Jackson_Keyser" },
  { name: "Adolf Meyer",             role: "Psychobiology & Systems", href: "https://en.wikipedia.org/wiki/Adolf_Meyer_(psychiatrist)" },
  { name: "Alfred North Whitehead",  role: "Process Philosophy",      href: "https://en.wikipedia.org/wiki/Alfred_North_Whitehead" },
];

const DATA_SOURCES = [
  {
    label: "NASA POWER API",
    url: "https://power.larc.nasa.gov/",
    desc: "Surface meteorology & solar energy · Free, no key required",
  },
  {
    label: "Open-Meteo Air Quality API",
    url: "https://open-meteo.com/",
    desc: "Live AQI & atmospheric data · Free, open-source",
  },
  {
    label: "Open-Meteo Geocoding API",
    url: "https://open-meteo.com/en/docs/geocoding-api",
    desc: "City & location lookup · Free, no key required",
  },
  {
    label: "Operating Manual for Spaceship Earth — R. Buckminster Fuller (1969)",
    url: "https://archive.org/details/OperatingManualForSpaceshipEarth",
    desc: "Source for advisor quotes & Design Science philosophy",
  },
  {
    label: "Critical Path — R. Buckminster Fuller (1981)",
    url: "https://archive.org/details/criticalpath00full",
    desc: "World Game concept, resource allocation principles",
  },
  {
    label: "Synergetics — R. Buckminster Fuller (1975)",
    url: "https://archive.org/details/synergetics00full",
    desc: "Trim Tab metaphor & comprehensive anticipatory design",
  },
];

const PHASE_ICON: Record<string, string> = {
  day:      "☀",
  twilight: "🌅",
  night:    "🌙",
  dawn:     "🌄",
};

const PHASE_COLOR: Record<string, string> = {
  day:      "hsl(38, 90%, 55%)",
  twilight: "hsl(25, 90%, 55%)",
  night:    "hsl(185, 80%, 50%)",
  dawn:     "hsl(195, 60%, 55%)",
};

export default function MenuOverlay({
  open, onClose, onGoResearchLab, onGoMap, onHostClassroom,
  language = 'en', onLanguageChange,
  themeMode = 'dark', onThemeModeChange, solarPhase,
  workshopMode = false, onWorkshopModeChange,
  sandboxMode = false, onSandboxModeChange, sandboxAvailable = false,
  vitals, finalYear = 2026, discoveredRevolutions = [], gameResult = null,
}: MenuOverlayProps) {
  const t = useTrans();
  const [commanderName, setCommanderName] = useState("");
  const [exporting, setExporting] = useState(false);
  const [activeTab, setActiveTab] = useState<"credits" | "docs">("credits");

  async function handleExport() {
    setExporting(true);
    try {
      await generatePDF("report-card-template-menu", "Spaceship_Earth_Debrief.pdf");
    } catch (e) {
      console.error("PDF export failed:", e);
    } finally {
      setExporting(false);
    }
  }

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9000,
              background: "hsla(220, 30%, 4%, 0.82)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          />

          {/* Panel */}
          <motion.div
            key="menu-panel"
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -16 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9001,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                pointerEvents: "auto",
                width: "100%",
                maxWidth: 640,
                maxHeight: "92vh",
                overflowY: "auto",
                background: "hsl(220, 28%, 6%)",
                border: "1px solid hsl(185, 50%, 22%)",
                borderRadius: 16,
                boxShadow: "0 0 60px hsla(185, 80%, 30%, 0.25), 0 24px 80px rgba(0,0,0,0.6)",
                padding: "2.5rem 2rem",
                position: "relative",
              }}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close menu"
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  background: "transparent",
                  border: "1px solid hsl(185, 40%, 22%)",
                  borderRadius: 8,
                  color: "hsl(185, 40%, 50%)",
                  cursor: "pointer",
                  width: 36,
                  height: 36,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(185, 80%, 50%)";
                  (e.currentTarget as HTMLButtonElement).style.color = "hsl(185, 90%, 65%)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(185, 40%, 22%)";
                  (e.currentTarget as HTMLButtonElement).style.color = "hsl(185, 40%, 50%)";
                }}
              >
                <X size={15} />
              </button>

              {/* Header label */}
              <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
                <p
                  className="font-mono tracking-[0.3em]"
                  style={{ fontSize: "0.55rem", color: "hsl(185, 40%, 35%)", marginBottom: 6 }}
                >
                  MISSION CONTROL / បញ្ជី
                </p>
                <div style={{ width: 48, height: 1, background: "hsl(185, 60%, 30%)", margin: "0 auto" }} />
              </div>

              {/* ── Tab Bar ─────────────────────────────────────────── */}
              <div
                style={{
                  display: "flex",
                  gap: 4,
                  marginBottom: "1.75rem",
                  padding: "4px",
                  background: "hsl(220, 22%, 8%)",
                  border: "1px solid hsl(220, 20%, 14%)",
                  borderRadius: 10,
                }}
              >
                {([ 
                  { id: "credits" as const, icon: <Globe size={11} />, label: "CREDITS & PHILOSOPHY" },
                  { id: "docs"    as const, icon: <BookOpen size={11} />, label: "DOCUMENTATION" },
                ] as const).map(({ id, icon, label }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className="font-mono transition-all"
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 5,
                      padding: "7px 10px",
                      borderRadius: 7,
                      cursor: "pointer",
                      fontSize: "0.5rem",
                      letterSpacing: "0.12em",
                      border: "none",
                      background: activeTab === id ? "hsl(185, 60%, 12%)" : "transparent",
                      color: activeTab === id ? "hsl(185, 90%, 65%)" : "hsl(185, 20%, 35%)",
                      boxShadow: activeTab === id ? "0 0 10px hsl(185, 80%, 20%, 0.3)" : "none",
                      transition: "all 0.18s",
                    }}
                  >
                    {icon}
                    {label}
                  </button>
                ))}
              </div>

              {/* ── Portrait ─────────────────────────────────────────── */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginBottom: "2rem" }}>
                <img
                  src={buckyPortrait}
                  alt="R. Buckminster Fuller"
                  style={{
                    width: 180,
                    height: 180,
                    objectFit: "cover",
                    objectPosition: "center top",
                    borderRadius: "50%",
                    filter: "grayscale(100%) contrast(1.1)",
                    boxShadow:
                      "0 0 0 2px hsl(185, 80%, 35%), 0 0 18px 4px hsl(185, 85%, 25%), 0 0 50px 8px hsl(185, 70%, 12%)",
                    flexShrink: 0,
                  }}
                />
                <div className="font-mono text-center" style={{ color: "hsl(185, 65%, 52%)" }}>
                  <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em" }}>{t("author_name")}</div>
                  <div style={{ fontSize: "0.55rem", color: "hsl(185, 25%, 35%)", marginTop: 2 }}>
                    (1895 – 1983)
                  </div>
                </div>
              </div>

              {/* ── Game title ─────────────────────────────────────── */}
              <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                <h2
                  className="font-mono tracking-[0.2em]"
                  style={{ fontSize: "0.95rem", color: "hsl(185, 75%, 58%)", marginBottom: 4 }}
                >
                  SPACESHIP EARTH: THE WORLD GAME
                </h2>
                <p
                  className="font-mono"
                  style={{ fontSize: "0.55rem", color: "hsl(185, 25%, 35%)", letterSpacing: "0.1em" }}
                >
                  DESIGN SCIENCE REVOLUTION · 2026 – 2050
                </p>
              </div>

              {/* ── Divider ─────────────────────────────────────────── */}
              <div style={{ height: 1, background: "hsl(220, 20%, 12%)", marginBottom: "1.5rem" }} />

              {/* ── Language Toggle ──────────────────────────────────── */}
              {onLanguageChange && (
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
                  <span className="font-mono" style={{ fontSize: "0.46rem", color: "hsl(185, 25%, 30%)", letterSpacing: "0.1em" }}>LANGUAGE</span>
                  {([
                    { value: 'en' as const, label: "EN" },
                    { value: 'km' as const, label: "ខ្មែរ" },
                    { value: 'fr' as const, label: "FR" },
                    { value: 'de' as const, label: "DE" },
                    { value: 'zh' as const, label: "中文" },
                    { value: 'es' as const, label: "ES" },
                    { value: 'hi' as const, label: "हिन्दी" },
                  ] as const).map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => onLanguageChange(value)}
                      className="font-mono transition-all"
                      style={{
                        fontSize: "0.52rem",
                        padding: "2px 10px",
                        borderRadius: 4,
                        background: language === value ? "hsl(185, 60%, 12%)" : "transparent",
                        border: `1px solid ${language === value ? "hsl(185, 60%, 30%)" : "hsl(220, 15%, 18%)"}`,
                        color: language === value ? "hsl(185, 90%, 65%)" : "hsl(220, 10%, 32%)",
                        cursor: "pointer",
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}

              {/* ── Circadian Theme Selector ─────────────────────── */}
              <div style={{ marginBottom: "1.5rem" }}>
                {/* Row: label + pills */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span
                    className="font-mono"
                    style={{ fontSize: "0.46rem", color: "hsl(185, 25%, 30%)", letterSpacing: "0.1em", flexShrink: 0 }}
                  >
                    {t("theme_label")}
                  </span>
                  {(["dark", "auto", "light"] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => onThemeModeChange?.(mode)}
                      className="font-mono transition-all"
                      style={{
                        fontSize: "0.52rem",
                        padding: "2px 12px",
                        borderRadius: 4,
                        cursor: "pointer",
                        background:
                          themeMode === mode
                            ? mode === "auto"  ? "hsl(38, 60%, 12%)"
                            : mode === "light" ? "hsl(40, 40%, 88%)"
                            :                   "hsl(220, 40%, 10%)"
                            : "transparent",
                        border:
                          themeMode === mode
                            ? mode === "auto"  ? "1px solid hsl(38, 70%, 35%)"
                            : mode === "light" ? "1px solid hsl(38, 60%, 60%)"
                            :                   "1px solid hsl(185, 50%, 28%)"
                            : "1px solid hsl(220, 15%, 18%)",
                        color:
                          themeMode === mode
                            ? mode === "auto"  ? "hsl(38, 95%, 62%)"
                            : mode === "light" ? "hsl(220, 50%, 15%)"
                            :                   "hsl(185, 85%, 62%)"
                            : "hsl(220, 10%, 32%)",
                      }}
                    >
                      {t(`theme_${mode}` as "theme_dark" | "theme_auto" | "theme_light")}
                    </button>
                  ))}
                </div>

                {/* Solar Sync status — only when AUTO is selected */}
                {themeMode === "auto" && (
                  <div
                    style={{
                      marginTop: "0.6rem",
                      padding: "0.55rem 0.75rem",
                      borderRadius: 8,
                      background: "hsl(38, 35%, 6%)",
                      border: "1px solid hsl(38, 40%, 16%)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.6rem",
                    }}
                  >
                    {/* Pulsing sun indicator */}
                    <span
                      className="animate-pulse"
                      style={{ fontSize: "0.75rem", flexShrink: 0 }}
                    >
                      {PHASE_ICON[solarPhase ?? "night"] ?? "◉"}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: "0.52rem",
                          letterSpacing: "0.12em",
                          color: PHASE_COLOR[solarPhase ?? "night"],
                          marginBottom: 1,
                        }}
                      >
                        {t("solar_sync_active")}
                      </div>
                      <div
                        className="font-mono"
                        style={{ fontSize: "0.44rem", color: "hsl(38, 30%, 38%)", letterSpacing: "0.08em" }}
                      >
                        {solarPhase
                          ? t(`solar_phase_${solarPhase}` as "solar_phase_day" | "solar_phase_twilight" | "solar_phase_night" | "solar_phase_dawn")
                          : ""}
                        {" · "}
                        {t("solar_sync_hint")}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ── Workshop Mode Toggle ──────────────────────────── */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.75rem 1rem",
                  marginBottom: "1.5rem",
                  borderRadius: 10,
                  background: workshopMode ? "hsl(38, 80%, 6%)" : "hsl(220, 22%, 8%)",
                  border: `1px solid ${workshopMode ? "hsl(38, 70%, 22%)" : "hsl(220, 20%, 14%)"}`,
                  transition: "all 0.25s",
                }}
              >
                <div>
                  <span
                    className="font-mono"
                    style={{ fontSize: "0.62rem", letterSpacing: "0.14em", color: workshopMode ? "hsl(38, 95%, 62%)" : "hsl(185, 25%, 45%)" }}
                  >
                    {t("workshop_mode_label")}
                  </span>
                  <p
                    className="font-mono"
                    style={{ fontSize: "0.48rem", marginTop: 2, color: workshopMode ? "hsl(38, 60%, 42%)" : "hsl(185, 15%, 28%)" }}
                  >
                    {workshopMode ? t("workshop_active") : t("workshop_inactive")}
                  </p>
                </div>
                <button
                  onClick={() => onWorkshopModeChange?.(!workshopMode)}
                  aria-label="Toggle workshop mode"
                  style={{
                    position: "relative",
                    width: 42,
                    height: 24,
                    borderRadius: 12,
                    flexShrink: 0,
                    cursor: "pointer",
                    background: workshopMode ? "hsl(38, 90%, 52%)" : "hsl(220, 20%, 22%)",
                    border: `1px solid ${workshopMode ? "hsl(38, 80%, 40%)" : "hsl(220, 20%, 30%)"}`,
                    transition: "all 0.2s",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 3,
                      left: workshopMode ? 21 : 3,
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: workshopMode ? "hsl(220, 20%, 10%)" : "hsl(220, 10%, 50%)",
                      transition: "left 0.2s",
                    }}
                  />
                </button>
              </div>

              {/* ── Post-Scarcity Sandbox Toggle ──────────────────── */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.75rem 1rem",
                  marginBottom: "1.5rem",
                  borderRadius: 10,
                  background: sandboxMode
                    ? "linear-gradient(135deg, hsl(45,50%,7%), hsl(270,30%,7%))"
                    : "hsl(220, 22%, 8%)",
                  border: `1px solid ${sandboxMode ? "hsl(45, 70%, 25%)" : "hsl(220, 20%, 14%)"}`,
                  boxShadow: sandboxMode ? "0 0 24px hsl(45, 80%, 40%, 0.12)" : "none",
                  transition: "all 0.35s",
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: "0.62rem",
                        letterSpacing: "0.14em",
                        color: sandboxMode ? "hsl(45, 95%, 65%)" : "hsl(185, 25%, 45%)",
                      }}
                    >
                      {t("sandbox_mode_label")}
                    </span>
                    {sandboxAvailable && !sandboxMode && (
                      <span
                        className="font-mono animate-pulse"
                        style={{
                          fontSize: "0.42rem",
                          padding: "1px 5px",
                          borderRadius: 4,
                          background: "hsl(45, 80%, 50%, 0.12)",
                          border: "1px solid hsl(45, 70%, 35%, 0.4)",
                          color: "hsl(45, 90%, 65%)",
                          letterSpacing: "0.1em",
                        }}
                      >
                        UNLOCKED
                      </span>
                    )}
                  </div>
                  <p
                    className="font-mono"
                    style={{
                      fontSize: "0.48rem",
                      color: sandboxMode
                        ? "hsl(45, 60%, 42%)"
                        : sandboxAvailable
                        ? "hsl(45, 40%, 32%)"
                        : "hsl(185, 15%, 28%)",
                    }}
                  >
                    {sandboxMode
                      ? t("sandbox_era_sub")
                      : sandboxAvailable
                      ? t("sandbox_unlocked_msg")
                      : t("sandbox_locked_hint")}
                  </p>
                </div>
                <button
                  role="switch"
                  aria-checked={sandboxMode}
                  aria-label="Toggle post-scarcity sandbox mode"
                  onClick={() => onSandboxModeChange?.(!sandboxMode)}
                  style={{
                    position: "relative",
                    width: 42,
                    height: 24,
                    borderRadius: 12,
                    flexShrink: 0,
                    cursor: "pointer",
                    background: sandboxMode
                      ? "linear-gradient(135deg, hsl(45, 90%, 52%), hsl(270, 70%, 55%))"
                      : "hsl(220, 20%, 22%)",
                    border: `1px solid ${sandboxMode ? "hsl(45, 80%, 40%)" : "hsl(220, 20%, 30%)"}`,
                    transition: "all 0.25s",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 3,
                      left: sandboxMode ? 21 : 3,
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: sandboxMode ? "hsl(45, 30%, 10%)" : "hsl(220, 10%, 50%)",
                      transition: "left 0.2s",
                    }}
                  />
                </button>
              </div>

              {activeTab === "credits" ? (<>

              {/* ── Philosophy ─────────────────────────────────────── */}
              <div style={{ marginBottom: "1.75rem" }}>
                <p
                  className="font-mono tracking-widest"
                  style={{ fontSize: "0.52rem", color: "hsl(185, 40%, 35%)", marginBottom: "0.75rem" }}
                >
                  {t("world_game_mission_label")}
                </p>

                <blockquote
                  className="font-mono leading-relaxed"
                  style={{
                    fontSize: "0.72rem",
                    color: "hsl(185, 60%, 70%)",
                    borderLeft: "2px solid hsl(185, 70%, 30%)",
                    paddingLeft: "1rem",
                    fontStyle: "italic",
                  }}
                >
                  {t("world_game_mission")}
                </blockquote>
              </div>

              {/* ── Intellectual Lineage ─────────────────────────── */}
              <div style={{ marginBottom: "1.75rem" }}>
                <div style={{ height: 1, background: "hsl(220, 20%, 12%)", marginBottom: "1.25rem" }} />
                <p
                  className="font-mono tracking-widest"
                  style={{ fontSize: "0.52rem", color: "hsl(185, 40%, 35%)", marginBottom: "0.75rem" }}
                >
                  {t("intellectual_lineage")} · {t("further_reading")}
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                    gap: "0.35rem 1rem",
                  }}
                >
                  {LINEAGE_THINKERS.map(({ name, role, href }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono group"
                      style={{ textDecoration: "none" }}
                    >
                      <span
                        className="group-hover:underline transition-all"
                        style={{
                          fontSize: "0.62rem",
                          color: "hsl(185, 45%, 40%)",
                          letterSpacing: "0.06em",
                          display: "block",
                          lineHeight: 1.3,
                        }}
                        onMouseEnter={e => (e.currentTarget.style.color = "hsl(185, 70%, 60%)")}
                        onMouseLeave={e => (e.currentTarget.style.color = "hsl(185, 45%, 40%)")}
                      >
                        {name}
                      </span>
                      <span
                        style={{
                          fontSize: "0.5rem",
                          color: "hsl(185, 20%, 28%)",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {role}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* ── Real World Application Bridge ─────────────────── */}
              <div
                style={{
                  marginBottom: "1.75rem",
                  border: "1px solid rgba(0,255,255,0.2)",
                  borderRadius: 10,
                  boxShadow: "0 0 10px rgba(0,255,255,0.2)",
                  padding: "1.25rem",
                  background: "hsl(185, 30%, 5%)",
                }}
              >
                <p
                  className="font-mono tracking-widest"
                  style={{ fontSize: "0.52rem", color: "hsl(185, 80%, 50%)", marginBottom: "0.75rem", letterSpacing: "0.2em" }}
                >
                  {t("real_world_bridge")}
                </p>
                <p
                  className="font-mono tracking-wider"
                  style={{ fontSize: "0.78rem", color: "hsl(185, 70%, 65%)", marginBottom: "0.5rem", fontWeight: 700 }}
                >
                  {t("scc_title")}
                </p>
                <p
                  className="leading-relaxed"
                  style={{ fontSize: "0.68rem", color: "hsl(185, 30%, 52%)", marginBottom: "1rem", lineHeight: 1.6 }}
                >
                  {t("scc_description")}
                </p>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 16px",
                    background: "rgba(0,255,255,0.08)",
                    border: "1px solid rgba(0,255,255,0.35)",
                    borderRadius: 6,
                    color: "hsl(185, 90%, 65%)",
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    textDecoration: "none",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,255,255,0.15)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(0,255,255,0.65)";
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 10px rgba(0,255,255,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,255,255,0.08)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(0,255,255,0.35)";
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
                  }}
                >
                  ↗ {t("visit_project")}
                </a>
              </div>

              {/* ── Data Sources & References ────────────────────── */}
              <div style={{ marginBottom: "1.75rem" }}>
                <div style={{ height: 1, background: "hsl(220, 20%, 12%)", marginBottom: "1.25rem" }} />
                <p
                  className="font-mono tracking-widest"
                  style={{ fontSize: "0.52rem", color: "hsl(185, 40%, 35%)", marginBottom: "0.75rem" }}
                >
                  DATA SOURCES &amp; REFERENCES
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  {DATA_SOURCES.map(({ label, url, desc }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: "none" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "hsl(185, 60%, 8%)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
                    >
                      <div
                        style={{
                          padding: "0.5rem 0.6rem",
                          borderRadius: 6,
                          border: "1px solid hsl(185, 30%, 12%)",
                          background: "transparent",
                          transition: "background 0.15s",
                        }}
                      >
                        <div
                          className="font-mono"
                          style={{ fontSize: "0.6rem", color: "hsl(185, 65%, 55%)", marginBottom: 2 }}
                        >
                          ↗ {label}
                        </div>
                        <div style={{ fontSize: "0.5rem", color: "hsl(185, 20%, 35%)" }}>
                          {desc}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* ── Divider ─────────────────────────────────────────── */}
              <div style={{ height: 1, background: "hsl(220, 20%, 12%)", marginBottom: "1.75rem" }} />

              {/* ── Author attribution ──────────────────────────────── */}
              <div style={{ marginBottom: "2rem" }}>
                <p
                  className="font-mono tracking-widest"
                  style={{ fontSize: "0.52rem", color: "hsl(185, 40%, 35%)", marginBottom: "0.75rem" }}
                >
                  {language === 'km' ? "DESIGNED BY / រចនាដោយ" : language === 'fr' ? "CONÇU PAR" : "DESIGNED BY"}
                </p>

                <div
                  style={{
                    background: "hsl(220, 25%, 8%)",
                    border: "1px solid hsl(185, 30%, 14%)",
                    borderRadius: 10,
                    padding: "1rem 1.25rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  {/* Initials avatar */}
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: "hsl(185, 60%, 15%)",
                      border: "1px solid hsl(185, 60%, 30%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      boxShadow: "0 0 12px hsl(185, 80%, 20%)",
                    }}
                  >
                    <span
                      className="font-mono font-bold"
                      style={{ fontSize: "0.85rem", color: "hsl(185, 80%, 60%)" }}
                    >
                      JW
                    </span>
                  </div>

                  <div>
                    <div
                      className="font-mono tracking-wider"
                      style={{ fontSize: "0.78rem", color: "hsl(185, 70%, 60%)", marginBottom: 2 }}
                    >
                      JARED WRIGHT
                    </div>
                    <div
                      className="font-mono"
                      style={{ fontSize: "0.6rem", color: "hsl(185, 35%, 45%)", lineHeight: 1.5 }}
                    >
                      Peace Corps Volunteer · Cambodia
                    </div>
                    <div
                      style={{ fontSize: "0.6rem", color: "hsl(185, 25%, 35%)", lineHeight: 1.5 }}
                    >
                      អ្នកស្ម័គ្រចិត្ត Peace Corps · កម្ពុជា
                    </div>
                    <div style={{ marginTop: 8 }}>
                      <a
                        href="https://github.com/jaredwright/spaceship-earth-world-game"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          fontSize: "0.52rem",
                          color: "hsl(185, 55%, 50%)",
                          textDecoration: "none",
                          border: "1px solid hsl(185, 40%, 18%)",
                          borderRadius: 4,
                          padding: "3px 8px",
                          letterSpacing: "0.08em",
                          transition: "all 0.15s",
                        }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLAnchorElement).style.color = "hsl(185, 90%, 70%)";
                          (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(185, 60%, 30%)";
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLAnchorElement).style.color = "hsl(185, 55%, 50%)";
                          (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(185, 40%, 18%)";
                        }}
                      >
                        <Code2 size={10} />
                        SOURCE CODE
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              </>) : (<>

              <div style={{ marginBottom: "1.75rem" }}>

                {/* Intro blurb */}
                <p style={{ fontSize: "0.62rem", color: "hsl(185, 30%, 50%)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                  Each slider in the World Game represents a category of real-world intervention. Below is the
                  science that connects your choices to the numbers — drawn from thermodynamics, atmospheric
                  chemistry, and ecology.
                </p>

                {/* ── Section helper styles */}
                {[
                  {
                    color: "hsl(38, 90%, 62%)",
                    bg: "hsl(38, 40%, 5%)",
                    border: "hsl(38, 60%, 18%)",
                    icon: "⚡",
                    title: "CLEAN ENERGY SLIDER",
                    subtitle: "Photovoltaics, Wind & the Carnot Limit",
                    items: [
                      {
                        term: "Solar Irradiance (AM1.5)",
                        body: "At Earth's surface the sun delivers ~1 000 W/m². A standard commercial silicon panel converts ~22 % of that to electricity (η ≈ 0.22) via the photovoltaic effect — photons excite electrons across a semiconductor band-gap (E_g ≈ 1.1 eV for Si). The theoretical Shockley-Queisser limit is ~33 %.",
                      },
                      {
                        term: "Wind — the Betz Limit",
                        body: "A wind turbine can capture at most 59.3 % of the kinetic energy in the air stream (P = ½ρAv³ × C_p, max C_p = 16/27). Modern blades operate at C_p ≈ 0.45. Doubling wind speed increases power eightfold — site selection is the single biggest lever.",
                      },
                      {
                        term: "Carnot Efficiency & Fossil Fuels",
                        body: "Thermal power plants (coal, gas) are heat engines bounded by η_max = 1 − T_cold / T_hot. A plant running at 600 °C (~873 K) exhausting to 25 °C (~298 K) tops out at 66 % — real-world losses push efficiency down to 35–45 %. Every percentage point of clean-energy share you gain avoids ~0.85 kg CO₂ per kWh replaced.",
                      },
                      {
                        term: "Green Hydrogen",
                        body: "Electrolysis splits water: 2H₂O → 2H₂ + O₂ using electricity. Current electrolysers are ~70 % efficient (LHV basis). The resulting H₂ is stored and burned or run through fuel cells (reverse: H₂ + ½O₂ → H₂O + electricity, ~60 % efficient). Net round-trip: ~42 % of the original electricity — making cheap renewables the prerequisite.",
                      },
                    ],
                  },
                  {
                    color: "hsl(185, 90%, 62%)",
                    bg: "hsl(185, 40%, 4%)",
                    border: "hsl(185, 60%, 16%)",
                    icon: "🌡",
                    title: "TEMPERATURE / COOLING SLIDER",
                    subtitle: "Albedo, Urban Heat Islands & Radiative Cooling",
                    items: [
                      {
                        term: "Stefan-Boltzmann Law",
                        body: "Every surface emits thermal radiation: P = εσT⁴, where σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴. A black roof at 60 °C (333 K) radiates ~700 W/m²; a white cool roof at 35 °C (308 K) radiates ~500 W/m² — and it reflects most incoming solar rather than absorbing it.",
                      },
                      {
                        term: "Albedo & Cool Roofs",
                        body: "Albedo is the fraction of sunlight reflected (0 = perfect absorber, 1 = perfect mirror). Urban asphalt/dark roofs: α ≈ 0.05–0.10. Cool-white coatings: α ≈ 0.65–0.85. Switching a 1 m² roof from dark to white reflects ~650 W of solar power — the equivalent of switching off a bright lamp — per square metre of summer sun.",
                      },
                      {
                        term: "Urban Heat Island (UHI)",
                        body: "Dense cities can be 1–3 °C hotter than surrounding rural areas due to absorbed solar heat, reduced evapotranspiration, and waste heat from buildings. Green roofs, urban forests, and reflective surfaces collectively address UHI by maximising latent heat flux (water evaporation, which consumes ~2 500 J/g) instead of sensible heat.",
                      },
                      {
                        term: "Sub-Ambient Radiative Cooling",
                        body: "Specially engineered surfaces can emit in the 8–13 µm atmospheric window — where Earth's atmosphere is nearly transparent — effectively radiating heat directly to the cold of outer space (~3 K). Achieved with nanophotonic coatings, this can cool surfaces 5–10 °C below ambient air temperature, with zero electricity consumption.",
                      },
                    ],
                  },
                  {
                    color: "hsl(120, 70%, 52%)",
                    bg: "hsl(120, 30%, 4%)",
                    border: "hsl(120, 40%, 14%)",
                    icon: "🌾",
                    title: "FOOD SECURITY SLIDER",
                    subtitle: "Soil Chemistry, the Nitrogen Cycle & Photosynthesis",
                    items: [
                      {
                        term: "Photosynthesis Efficiency",
                        body: "Plants convert solar energy into chemical energy (sugars) via 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. The theoretical maximum is ~11 % of solar energy; real crops achieve 1–3 %. Precision breeding, LED grow-lights tuned to 450 nm (blue) and 660 nm (red) peaks, and CO₂ enrichment can push yields significantly higher in controlled environments.",
                      },
                      {
                        term: "Haber-Bosch & Reactive Nitrogen",
                        body: "Synthetic fertiliser — produced by N₂ + 3H₂ → 2NH₃ at 150–300 atm and 400–500 °C — feeds roughly half of humanity. It also consumes ~1–2 % of world energy and drives nitrogen-cycle disruption. Precision application (variable-rate dosing, soil sensors) can cut N₂O emissions (a GHG 265× more potent than CO₂) by 30–50 % with no yield loss.",
                      },
                      {
                        term: "Regenerative Agriculture",
                        body: "Cover crops and no-till farming build soil organic matter (SOM). Each 1 % increase in SOM allows soil to hold ~167 000 litres of water per hectare and sequesters ~10–30 tonnes CO₂-equivalent. Healthy soil aggregates also suppress erosion, which globally degrades 24 billion tonnes of topsoil annually.",
                      },
                    ],
                  },
                  {
                    color: "hsl(200, 90%, 60%)",
                    bg: "hsl(200, 40%, 4%)",
                    border: "hsl(200, 55%, 15%)",
                    icon: "💧",
                    title: "CLEAN WATER SLIDER",
                    subtitle: "Thermodynamics of Purification & the Water Cycle",
                    items: [
                      {
                        term: "Reverse Osmosis (RO)",
                        body: "RO forces water across a semipermeable membrane against osmotic pressure (Δπ ≈ 27 bar for seawater). Modern RO plants use ~3–4 kWh per m³ of fresh water produced — roughly 10× the thermodynamic minimum (~0.7 kWh/m³). Energy recovery devices recapture 95 % of the high-pressure reject stream, halving energy use versus older designs.",
                      },
                      {
                        term: "Solar Distillation",
                        body: "Heating water to vapour requires ~2 260 kJ/kg (latent heat of vaporisation). Passive solar stills achieve 3–5 L/m²/day. Multi-effect distillation (MED) reuses the latent heat 6–12 times, cutting energy to ~5 kWh/m³. Coupled with waste industrial heat, MED becomes nearly energy-free.",
                      },
                      {
                        term: "Atmospheric Water Generation",
                        body: "At 25 °C and 60 % relative humidity, air holds ~13.8 g/m³ of vapour. Cooling air below its dew point (14 °C in this case) condenses that water. Newer desiccant-based systems use MOF (metal-organic framework) materials to adsorb water even at 20–30 % humidity, enabling water harvesting in arid environments using solar heat to regenerate the desiccant.",
                      },
                    ],
                  },
                ].map(({ color, bg, border, icon, title, subtitle, items }) => (
                  <div key={title} style={{ marginBottom: "1.5rem", borderRadius: 10, background: bg, border: `1px solid ${border}`, overflow: "hidden" }}>
                    <div style={{ padding: "0.75rem 1rem", borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: "0.9rem" }}>{icon}</span>
                      <div>
                        <div className="font-mono" style={{ fontSize: "0.6rem", color, letterSpacing: "0.14em" }}>{title}</div>
                        <div className="font-mono" style={{ fontSize: "0.48rem", color: "hsl(185, 20%, 38%)", marginTop: 1 }}>{subtitle}</div>
                      </div>
                    </div>
                    <div style={{ padding: "0.85rem 1rem", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                      {items.map(({ term, body }) => (
                        <div key={term}>
                          <div className="font-mono" style={{ fontSize: "0.55rem", color, letterSpacing: "0.1em", marginBottom: 3 }}>{term}</div>
                          <p style={{ fontSize: "0.58rem", color: "hsl(185, 20%, 48%)", lineHeight: 1.75, margin: 0 }}>{body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Fuller principle footer */}
                <div
                  style={{
                    padding: "0.85rem 1rem",
                    borderRadius: 8,
                    background: "hsl(185, 30%, 5%)",
                    border: "1px solid hsl(185, 40%, 12%)",
                    marginTop: "0.5rem",
                  }}
                >
                  <p className="font-mono" style={{ fontSize: "0.5rem", color: "hsl(185, 40%, 35%)", letterSpacing: "0.1em", marginBottom: 6 }}>
                    FULLER'S PRINCIPLE
                  </p>
                  <p style={{ fontSize: "0.6rem", color: "hsl(185, 50%, 55%)", lineHeight: 1.7, fontStyle: "italic", margin: 0 }}>
                    "We are not going to be able to operate our Spaceship Earth successfully nor for much longer
                    unless we see it as a whole spaceship and our fate as common." — <em>R. Buckminster Fuller</em>
                  </p>
                  <p style={{ fontSize: "0.52rem", color: "hsl(185, 20%, 32%)", marginTop: 8, lineHeight: 1.6, margin: "8px 0 0" }}>
                    Every slider you move is a hypothesis. The simulation models the compounding interactions
                    Fuller described as <strong style={{ color: "hsl(185, 50%, 45%)" }}>synergetics</strong> — where the whole-system behaviour
                    is always greater than the sum of its parts.
                  </p>
                </div>
              </div>

              </>)}

              {/* ── Navigation buttons ─────────────────────────────── */}
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button
                  onClick={() => { onGoMap(); onClose(); }}
                  style={{
                    flex: 1,
                    minWidth: 140,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                    padding: "10px 16px",
                    background: "hsl(185, 70%, 50%, 0.1)",
                    border: "1px solid hsl(185, 70%, 40%, 0.5)",
                    borderRadius: 8,
                    color: "hsl(185, 80%, 60%)",
                    cursor: "pointer",
                    fontFamily: "monospace",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "hsl(185, 70%, 50%, 0.18)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(185, 80%, 50%)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "hsl(185, 70%, 50%, 0.1)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(185, 70%, 40%, 0.5)";
                  }}
                >
                  <Globe size={13} />
                  DYMAXION MAP / ផែនទី
                </button>

                <button
                  onClick={() => { onGoResearchLab(); onClose(); }}
                  style={{
                    flex: 1,
                    minWidth: 140,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                    padding: "10px 16px",
                    background: "hsl(185, 70%, 50%, 0.1)",
                    border: "1px solid hsl(185, 70%, 40%, 0.5)",
                    borderRadius: 8,
                    color: "hsl(185, 80%, 60%)",
                    cursor: "pointer",
                    fontFamily: "monospace",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "hsl(185, 70%, 50%, 0.18)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(185, 80%, 50%)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "hsl(185, 70%, 50%, 0.1)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(185, 70%, 40%, 0.5)";
                  }}
                >
                  <FlaskConical size={13} />
                  RESEARCH LAB / ស្រាវជ្រាវ
                </button>

                {onHostClassroom && (
                  <button
                    onClick={() => { onHostClassroom(); onClose(); }}
                    style={{
                      flex: 1,
                      minWidth: 140,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 7,
                      padding: "10px 16px",
                      background: "hsl(38, 70%, 50%, 0.1)",
                      border: "1px solid hsl(38, 70%, 35%, 0.6)",
                      borderRadius: 8,
                      color: "hsl(38, 90%, 65%)",
                      cursor: "pointer",
                      fontFamily: "monospace",
                      fontSize: "0.65rem",
                      letterSpacing: "0.1em",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "hsl(38, 70%, 50%, 0.18)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(38, 80%, 45%)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "hsl(38, 70%, 50%, 0.1)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(38, 70%, 35%, 0.6)";
                    }}
                  >
                    <Users size={13} />
                    {t("host_classroom") || "HOST CLASSROOM"}
                  </button>
                )}

                <button
                  onClick={onClose}
                  style={{
                    flex: 1,
                    minWidth: 140,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                    padding: "10px 16px",
                    background: "transparent",
                    border: "1px solid hsl(185, 30%, 22%)",
                    borderRadius: 8,
                    color: "hsl(185, 30%, 50%)",
                    cursor: "pointer",
                    fontFamily: "monospace",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(185, 50%, 35%)";
                    (e.currentTarget as HTMLButtonElement).style.color = "hsl(185, 50%, 60%)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(185, 30%, 22%)";
                    (e.currentTarget as HTMLButtonElement).style.color = "hsl(185, 30%, 50%)";
                  }}
                >
                  <X size={13} />
                  CLOSE / បិទ
                </button>
              </div>

              {/* ── Export Report Card ─────────────────────────────── */}
              <div style={{ marginTop: "1.5rem", borderTop: "1px solid hsl(220, 20%, 12%)", paddingTop: "1.25rem" }}>
                <p className="font-mono tracking-widest" style={{ fontSize: "0.52rem", color: "hsl(185, 40%, 35%)", marginBottom: "0.6rem" }}>
                  {t("commander_name_label")}
                </p>
                <input
                  type="text"
                  value={commanderName}
                  onChange={(e) => setCommanderName(e.target.value)}
                  placeholder={t("commander_placeholder")}
                  maxLength={48}
                  style={{
                    width: "100%",
                    background: "hsl(185, 20%, 7%)",
                    border: "1px solid hsl(185, 40%, 16%)",
                    borderRadius: 6,
                    padding: "8px 12px",
                    color: "hsl(185, 70%, 65%)",
                    fontFamily: "monospace",
                    fontSize: "0.72rem",
                    letterSpacing: "0.06em",
                    outline: "none",
                    marginBottom: "0.75rem",
                    boxSizing: "border-box",
                  }}
                />
                <button
                  onClick={handleExport}
                  disabled={exporting || !vitals}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    padding: "11px 16px",
                    background: "hsl(50, 80%, 50%, 0.1)",
                    border: "1px solid hsl(50, 70%, 40%, 0.5)",
                    borderRadius: 8,
                    color: (exporting || !vitals) ? "hsl(50, 40%, 36%)" : "hsl(50, 90%, 65%)",
                    cursor: (exporting || !vitals) ? "not-allowed" : "pointer",
                    fontFamily: "monospace",
                    fontSize: "0.65rem",
                    letterSpacing: "0.12em",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    if (!exporting && vitals) {
                      (e.currentTarget as HTMLButtonElement).style.background = "hsl(50, 80%, 50%, 0.18)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(50, 80%, 55%)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "hsl(50, 80%, 50%, 0.1)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(50, 70%, 40%, 0.5)";
                  }}
                >
                  <FileText size={13} />
                  {exporting ? t("generating_pdf") : t("export_report")}
                  {!vitals && <span style={{ fontSize: "0.52rem", color: "hsl(50, 30%, 40%)", marginLeft: 4 }}>· {language === 'km' ? "ត្រូវការលទ្ធផល" : "play first"}</span>}
                </button>
              </div>

              {/* Version label */}
              <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
                <p
                  className="font-mono tracking-widest"
                  style={{ fontSize: "0.48rem", color: "hsl(185, 20%, 28%)" }}
                >
                  VERSION 1.0 — SPACESHIP EARTH
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* Off-screen PDF template — rendered when vitals are available */}
      {vitals && (
        <ReportCardTemplate
          vitals={vitals}
          finalYear={finalYear}
          result={gameResult}
          discoveredRevolutions={discoveredRevolutions}
          commanderName={commanderName}
          lang={language}
          idOverride="report-card-template-menu"
        />
      )}
    </AnimatePresence>
  );
}
