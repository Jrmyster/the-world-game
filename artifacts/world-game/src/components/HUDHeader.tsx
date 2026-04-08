import { Play, Pause, RotateCcw, Globe, Upload } from "lucide-react";

type OverlayType = "none" | "population" | "energy" | "water" | "food";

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
}

const OVERLAYS: { key: OverlayType; label: string }[] = [
  { key: "none", label: "TERRAIN" },
  { key: "population", label: "POPULATION" },
  { key: "energy", label: "ENERGY" },
  { key: "water", label: "WATER" },
  { key: "food", label: "FOOD" },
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
}: HUDHeaderProps) {
  const progress = (year - 2026) / (2050 - 2026);

  return (
    <header className="panel-border rounded-lg p-3">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        {/* Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Globe size={18} className="text-cyan" />
            <div>
              <h1 className="hud-text text-cyan text-base font-bold tracking-widest">
                WORLD GAME
              </h1>
              <p className="hud-text text-muted-foreground text-[0.55rem]">
                BUCKMINSTER FULLER — SPACESHIP EARTH OPERATIONS
              </p>
            </div>
          </div>

          {/* Year display */}
          <div className="panel-border rounded px-3 py-1 text-center">
            <div className="hud-text text-[0.55rem] text-muted-foreground">SIM YEAR</div>
            <div className="font-mono text-xl font-bold text-cyan" style={{
              textShadow: "0 0 12px hsl(185, 90%, 50%, 0.6)"
            }}>
              {year}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="hidden md:flex items-center gap-4">
          <div className="text-center">
            <div className="hud-text text-[0.55rem] text-muted-foreground">POPULATION</div>
            <div className="hud-text text-amber text-sm font-bold">{population.toFixed(1)}B</div>
          </div>
          <div className="text-center">
            <div className="hud-text text-[0.55rem] text-muted-foreground">GLOBAL HDI</div>
            <div className="hud-text text-cyan text-sm font-bold">{hdi.toFixed(3)}</div>
          </div>
        </div>

        {/* Overlay toggles */}
        <div className="flex items-center gap-1">
          {OVERLAYS.map((o) => (
            <button
              key={o.key}
              onClick={() => onOverlayChange(o.key)}
              className="hud-text text-[0.6rem] px-2 py-1 rounded transition-all duration-200"
              style={{
                background: overlay === o.key
                  ? "hsl(185, 90%, 50%, 0.15)"
                  : "transparent",
                color: overlay === o.key
                  ? "hsl(185, 90%, 60%)"
                  : "hsl(185, 30%, 45%)",
                border: overlay === o.key
                  ? "1px solid hsl(185, 90%, 50%, 0.4)"
                  : "1px solid transparent",
              }}
            >
              {o.label}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onImportClick}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded transition-all duration-200"
            style={{
              background: hasImportedData
                ? "hsl(140, 80%, 50%, 0.12)"
                : "hsl(220, 20%, 14%)",
              border: `1px solid ${hasImportedData ? "hsl(140, 80%, 50%, 0.5)" : "hsl(185, 40%, 20%)"}`,
              color: hasImportedData
                ? "hsl(140, 80%, 60%)"
                : "hsl(185, 30%, 55%)",
            }}
            title="Import real-world CSV data (World Bank, UN, WHO, FAO)"
          >
            <Upload size={11} />
            <span className="hud-text text-[0.6rem] hidden sm:inline">
              {hasImportedData ? "DATA LOADED" : "IMPORT CSV"}
            </span>
          </button>

          <select
            value={simulationSpeed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="hud-text text-[0.6rem] bg-secondary border border-border rounded px-1 py-1 text-cyan"
          >
            <option value={500}>0.5×</option>
            <option value={250}>1×</option>
            <option value={100}>2×</option>
            <option value={50}>4×</option>
          </select>

          <button
            onClick={onTogglePlay}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded transition-all duration-200 glow-cyan"
            style={{
              background: "hsl(185, 90%, 50%, 0.15)",
              border: "1px solid hsl(185, 90%, 50%, 0.4)",
              color: "hsl(185, 90%, 60%)",
            }}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            <span className="hud-text text-[0.65rem]">{isPlaying ? "PAUSE" : "PLAY"}</span>
          </button>

          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded transition-all duration-200"
            style={{
              background: "hsl(220, 20%, 14%)",
              border: "1px solid hsl(185, 40%, 18%)",
              color: "hsl(185, 30%, 55%)",
            }}
          >
            <RotateCcw size={12} />
            <span className="hud-text text-[0.65rem]">RESET</span>
          </button>
        </div>
      </div>

      {/* Timeline progress bar */}
      <div className="mt-2">
        <div className="relative h-1 bg-secondary rounded-full overflow-hidden">
          <div
            className="absolute left-0 top-0 h-full rounded-full transition-all duration-300"
            style={{
              width: `${progress * 100}%`,
              background: "linear-gradient(90deg, hsl(185, 90%, 40%), hsl(185, 90%, 60%))",
              boxShadow: "0 0 8px hsl(185, 90%, 50%, 0.5)",
            }}
          />
          <div className="absolute right-0 top-0 h-full w-px bg-amber opacity-60" style={{ right: "0%" }} />
        </div>
        <div className="flex justify-between mt-0.5">
          <span className="hud-text text-[0.55rem] text-muted-foreground">2026</span>
          <span className="hud-text text-[0.55rem] text-muted-foreground">2050</span>
        </div>
      </div>
    </header>
  );
}
