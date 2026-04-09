import { Play, Pause, RotateCcw, Globe, Upload, Menu } from "lucide-react";
import type { OverlayType } from "@/components/WorldMap";
import type { VitalSigns } from "@/data/worldGameData";
import { useTrans } from "@/context/LanguageContext";

interface HUDHeaderProps {
  year: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  overlay: OverlayType;
  onOverlayChange: (o: OverlayType) => void;
  simulationSpeed: number;
  onSpeedChange: (s: number) => void;
  population: number;
  hdi: number;
  hasImportedData: boolean;
  onImportClick: () => void;
  vitals?: VitalSigns;
  gameOver?: boolean;
  onMenuOpen?: () => void;
}

const BTN_BASE: React.CSSProperties = {
  minHeight: 44,
  minWidth: 44,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const WIN_THRESHOLD = 95;
const START_YEAR = 2026;
const END_YEAR = 2050;
const TOTAL_YEARS = END_YEAR - START_YEAR;

const OVERLAY_KEYS: { key: OverlayType; labelKey: string; live?: boolean }[] = [
  { key: "none",        labelKey: "overlay_terrain" },
  { key: "population",  labelKey: "overlay_population" },
  { key: "energy",      labelKey: "overlay_energy" },
  { key: "water",       labelKey: "overlay_water" },
  { key: "food",        labelKey: "overlay_food" },
  { key: "temperature", labelKey: "overlay_temperature", live: true },
  { key: "airquality",  labelKey: "overlay_airquality",  live: true },
];

export default function HUDHeader({
  year,
  isPlaying,
  onTogglePlay,
  onReset,
  overlay,
  onOverlayChange,
  simulationSpeed,
  onSpeedChange,
  population,
  hdi,
  hasImportedData,
  onImportClick,
  vitals,
  gameOver = false,
  onMenuOpen,
}: HUDHeaderProps) {
  const t = useTrans();
  const timeProgress = Math.min(1, (year - START_YEAR) / TOTAL_YEARS);
  const yearsLeft = Math.max(0, END_YEAR - year);

  const avgVitals = vitals
    ? Object.values(vitals).reduce((s, v) => s + v, 0) / Object.keys(vitals).length / 100
    : 0;

  const onTrackRatio = timeProgress > 0.02 ? avgVitals / (timeProgress * 0.8) : 1;

  const timeBarColor =
    yearsLeft <= 4
      ? "hsl(0, 80%, 55%)"
      : yearsLeft <= 10
        ? "hsl(38, 90%, 55%)"
        : "hsl(185, 90%, 55%)";

  const vitalsBarColor =
    avgVitals >= WIN_THRESHOLD / 100
      ? "hsl(140, 75%, 50%)"
      : onTrackRatio >= 0.85
        ? "hsl(185, 85%, 52%)"
        : onTrackRatio >= 0.6
          ? "hsl(38, 90%, 52%)"
          : "hsl(0, 70%, 52%)";

  const vitalsBarPct = Math.round(avgVitals * 100);

  const yearsRemainingText = yearsLeft > 0
    ? `${yearsLeft} ${yearsLeft === 1 ? t("year_remaining") : t("years_remaining")}`
    : t("simulation_complete");

  return (
    <header className="panel-border rounded-lg p-2 sm:p-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">

        {/* Title + year */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2">
            <Globe size={18} className="text-cyan" />
            <div>
              <h1 className="hud-text text-cyan text-sm sm:text-base font-bold tracking-widest">
                {t("world_game_title")}
              </h1>
              <p className="hud-text text-muted-foreground text-[0.5rem] sm:text-[0.55rem] hidden sm:block">
                {t("bucky_subtitle")}
              </p>
            </div>
          </div>

          <div className="panel-border rounded px-2 sm:px-3 py-1 text-center">
            <div className="hud-text text-[0.5rem] text-muted-foreground">{t("sim_year")}</div>
            <div
              className="font-mono text-lg sm:text-xl font-bold text-cyan"
              style={{ textShadow: "0 0 12px hsl(185, 90%, 50%, 0.6)" }}
            >
              {year}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="hidden md:flex items-center gap-4">
          <div className="text-center">
            <div className="hud-text text-[0.55rem] text-muted-foreground">{t("population_hud")}</div>
            <div className="hud-text text-amber text-sm font-bold">{population.toFixed(1)}B</div>
          </div>
          <div className="text-center">
            <div className="hud-text text-[0.55rem] text-muted-foreground">{t("global_hdi")}</div>
            <div className="hud-text text-cyan text-sm font-bold">{hdi.toFixed(3)}</div>
          </div>
        </div>

        {/* Overlay toggles */}
        <div
          className="flex items-center gap-1 overflow-x-auto"
          style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none" } as React.CSSProperties}
        >
          {OVERLAY_KEYS.map((o) => (
            <button
              key={o.key}
              onClick={() => onOverlayChange(o.key)}
              className="hud-text text-[0.58rem] rounded transition-all duration-200 shrink-0 flex items-center gap-1"
              style={{
                ...BTN_BASE,
                minWidth: "auto",
                paddingLeft: 10,
                paddingRight: 10,
                background: overlay === o.key ? "hsl(185, 90%, 50%, 0.15)" : "transparent",
                color: overlay === o.key ? "hsl(185, 90%, 60%)" : "hsl(185, 30%, 45%)",
                border: overlay === o.key
                  ? "1px solid hsl(185, 90%, 50%, 0.4)"
                  : "1px solid transparent",
              }}
            >
              {o.live && (
                <span
                  className="inline-block w-1 h-1 rounded-full shrink-0"
                  style={{ background: overlay === o.key ? "hsl(185, 90%, 55%)" : "hsl(185, 30%, 35%)" }}
                />
              )}
              {t(o.labelKey)}
            </button>
          ))}
        </div>

        {/* Action controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={onImportClick}
            className="flex items-center gap-1.5 rounded transition-all duration-200"
            style={{
              ...BTN_BASE,
              minWidth: "auto",
              paddingLeft: 10,
              paddingRight: 10,
              background: hasImportedData ? "hsl(140, 80%, 50%, 0.12)" : "hsl(220, 20%, 14%)",
              border: `1px solid ${hasImportedData ? "hsl(140, 80%, 50%, 0.5)" : "hsl(185, 40%, 20%)"}`,
              color: hasImportedData ? "hsl(140, 80%, 60%)" : "hsl(185, 30%, 55%)",
            }}
            title="Import real-world CSV data"
          >
            <Upload size={13} />
            <span className="hud-text text-[0.6rem] hidden sm:inline">
              {hasImportedData ? t("btn_data_loaded") : t("btn_import_csv")}
            </span>
          </button>

          <select
            value={simulationSpeed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="hud-text text-[0.6rem] bg-secondary border border-border rounded text-cyan"
            style={{ ...BTN_BASE, minWidth: 56, paddingLeft: 6, paddingRight: 6 }}
          >
            <option value={500}>0.5×</option>
            <option value={250}>1×</option>
            <option value={100}>2×</option>
            <option value={50}>4×</option>
          </select>

          <button
            onClick={onTogglePlay}
            disabled={gameOver}
            className="flex items-center gap-1.5 rounded transition-all duration-200 glow-cyan"
            style={{
              ...BTN_BASE,
              minWidth: "auto",
              paddingLeft: 14,
              paddingRight: 14,
              background: gameOver ? "hsl(220, 20%, 12%)" : "hsl(185, 90%, 50%, 0.15)",
              border: `1px solid ${gameOver ? "hsl(185, 20%, 18%)" : "hsl(185, 90%, 50%, 0.4)"}`,
              color: gameOver ? "hsl(185, 20%, 32%)" : "hsl(185, 90%, 60%)",
              cursor: gameOver ? "not-allowed" : "pointer",
              opacity: gameOver ? 0.5 : 1,
            }}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span className="hud-text text-[0.7rem]">{isPlaying ? t("btn_pause") : t("btn_play")}</span>
          </button>

          <button
            onClick={onReset}
            className="flex items-center gap-1.5 rounded transition-all duration-200"
            style={{
              ...BTN_BASE,
              minWidth: "auto",
              paddingLeft: 10,
              paddingRight: 10,
              background: "hsl(220, 20%, 14%)",
              border: "1px solid hsl(185, 40%, 18%)",
              color: "hsl(185, 30%, 55%)",
            }}
          >
            <RotateCcw size={13} />
            <span className="hud-text text-[0.65rem] hidden sm:inline">{t("btn_reset")}</span>
          </button>

          {onMenuOpen && (
            <button
              onClick={onMenuOpen}
              className="flex items-center gap-1.5 rounded transition-all duration-200"
              style={{
                ...BTN_BASE,
                minWidth: "auto",
                paddingLeft: 12,
                paddingRight: 12,
                background: "transparent",
                border: "1px solid hsl(185, 60%, 32%)",
                color: "hsl(185, 60%, 55%)",
              }}
              title="Credits & Philosophy"
            >
              <Menu size={13} />
              <span className="hud-text text-[0.6rem] hidden sm:inline">{t("btn_menu")}</span>
            </button>
          )}
        </div>
      </div>

      {/* ── Dual-track progress bar ─────────────────────────────────────── */}
      <div className="mt-2.5 space-y-1.5">

        {/* Track 1: Time deadline */}
        <div>
          <div className="flex justify-between items-center mb-0.5">
            <span className="hud-text text-[0.52rem]" style={{ color: "hsl(185, 30%, 40%)" }}>
              {t("deadline")}
            </span>
            <span className="hud-text text-[0.52rem] font-bold" style={{ color: timeBarColor }}>
              {yearsRemainingText}
            </span>
          </div>
          <div className="relative h-1.5 rounded-full overflow-hidden"
            style={{ background: "hsl(220, 18%, 11%)", border: "1px solid hsl(220, 15%, 14%)" }}>
            <div
              className="absolute left-0 top-0 h-full rounded-full transition-all duration-300"
              style={{
                width: `${timeProgress * 100}%`,
                background: `linear-gradient(90deg, ${timeBarColor}88, ${timeBarColor})`,
                boxShadow: `0 0 6px ${timeBarColor}60`,
              }}
            />
          </div>
          <div className="flex justify-between mt-0.5">
            <span className="hud-text text-[0.48rem]" style={{ color: "hsl(185, 20%, 32%)" }}>2026</span>
            <span className="hud-text text-[0.48rem]" style={{ color: "hsl(185, 20%, 32%)" }}>2050</span>
          </div>
        </div>

        {/* Track 2: Vital signs average vs 95% target */}
        <div>
          <div className="flex justify-between items-center mb-0.5">
            <span className="hud-text text-[0.52rem]" style={{ color: "hsl(185, 30%, 40%)" }}>
              {t("planetary_vitals_avg")}
            </span>
            <span className="hud-text text-[0.52rem] font-bold" style={{ color: vitalsBarColor }}>
              {vitalsBarPct}%
              <span className="font-normal ml-1" style={{ color: "hsl(185, 20%, 35%)" }}>{t("pct_target")}</span>
            </span>
          </div>
          <div className="relative h-1.5 rounded-full overflow-hidden"
            style={{ background: "hsl(220, 18%, 11%)", border: "1px solid hsl(220, 15%, 14%)" }}>
            <div
              className="absolute left-0 top-0 h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(100, vitalsBarPct)}%`,
                background: `linear-gradient(90deg, ${vitalsBarColor}70, ${vitalsBarColor})`,
                boxShadow: `0 0 6px ${vitalsBarColor}55`,
              }}
            />
            <div
              className="absolute top-0 bottom-0 w-px"
              style={{
                left: "95%",
                background: "hsl(38, 90%, 60%)",
                opacity: 0.8,
                boxShadow: "0 0 4px hsl(38, 90%, 55%)",
              }}
            />
          </div>
          <div className="flex justify-between mt-0.5">
            <span className="hud-text text-[0.48rem]" style={{ color: "hsl(185, 20%, 32%)" }}>0%</span>
            <span className="hud-text text-[0.48rem]" style={{ color: "hsl(38, 70%, 48%)" }}>{t("win_marker")}</span>
            <span className="hud-text text-[0.48rem]" style={{ color: "hsl(185, 20%, 32%)" }}>100%</span>
          </div>
        </div>

      </div>
    </header>
  );
}
