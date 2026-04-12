import { useState, useEffect, useCallback } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

export type SolarPhase = "dawn" | "day" | "twilight" | "night";
export type ThemeMode  = "dark" | "light" | "auto";

export interface SolarPhaseState {
  phase: SolarPhase;
  /** 0–1 progress through the current phase */
  progress: number;
  hour: number;
  minute: number;
}

// ── Phase boundaries (24-hr) ──────────────────────────────────────────────────
// Dawn:     05:00 – 07:00
// Day:      07:00 – 17:00
// Twilight: 17:00 – 19:00
// Night:    19:00 – 05:00  (wraps midnight)

function getPhaseState(): SolarPhaseState {
  const now    = new Date();
  const hour   = now.getHours();
  const minute = now.getMinutes();
  const frac   = hour + minute / 60; // fractional hour, 0.0 – 23.999

  if (frac >= 5 && frac < 7) {
    return { phase: "dawn",     progress: (frac - 5)  / 2,  hour, minute };
  }
  if (frac >= 7 && frac < 17) {
    return { phase: "day",      progress: (frac - 7)  / 10, hour, minute };
  }
  if (frac >= 17 && frac < 19) {
    return { phase: "twilight", progress: (frac - 17) / 2,  hour, minute };
  }
  // Night: 19:00–24:00 and 00:00–05:00
  const nightFrac = frac >= 19 ? frac - 19 : frac + 5;
  return { phase: "night", progress: nightFrac / 10, hour, minute };
}

// ── CSS variable maps per phase ───────────────────────────────────────────────

type VarMap = Record<string, string>;

const VARS_NIGHT: VarMap = {
  "--background":             "220 20% 6%",
  "--foreground":             "185 80% 88%",
  "--border":                 "185 40% 18%",
  "--input":                  "185 30% 15%",
  "--ring":                   "185 90% 50%",
  "--card":                   "220 22% 9%",
  "--card-foreground":        "185 80% 88%",
  "--primary":                "185 90% 50%",
  "--primary-foreground":     "220 20% 6%",
  "--secondary":              "220 20% 14%",
  "--secondary-foreground":   "185 60% 75%",
  "--muted":                  "220 20% 12%",
  "--muted-foreground":       "185 30% 55%",
  "--accent":                 "38 95% 55%",
  "--accent-foreground":      "220 20% 6%",
  "--cyan":                   "185 90% 50%",
  "--amber":                  "38 95% 55%",
  "--body-bg-radial-1":       "rgba(0,200,210,0.04)",
  "--body-bg-radial-2":       "rgba(255,170,0,0.03)",
};

const VARS_DAWN: VarMap = {
  "--background":             "225 18% 9%",
  "--foreground":             "195 55% 82%",
  "--border":                 "195 25% 20%",
  "--input":                  "195 20% 16%",
  "--ring":                   "195 75% 48%",
  "--card":                   "225 18% 13%",
  "--card-foreground":        "195 55% 82%",
  "--primary":                "195 75% 48%",
  "--primary-foreground":     "225 18% 9%",
  "--secondary":              "225 16% 16%",
  "--secondary-foreground":   "195 45% 68%",
  "--muted":                  "225 16% 14%",
  "--muted-foreground":       "195 22% 48%",
  "--accent":                 "30 80% 55%",
  "--accent-foreground":      "225 18% 9%",
  "--cyan":                   "195 70% 46%",
  "--amber":                  "30 82% 54%",
  "--body-bg-radial-1":       "rgba(30,160,180,0.06)",
  "--body-bg-radial-2":       "rgba(255,150,60,0.04)",
};

const VARS_DAY: VarMap = {
  "--background":             "210 35% 95%",
  "--foreground":             "220 50% 10%",
  "--border":                 "215 25% 74%",
  "--input":                  "215 20% 84%",
  "--ring":                   "185 70% 30%",
  "--card":                   "210 28% 90%",
  "--card-foreground":        "220 50% 10%",
  "--primary":                "185 65% 28%",
  "--primary-foreground":     "210 35% 95%",
  "--secondary":              "210 18% 84%",
  "--secondary-foreground":   "220 40% 18%",
  "--muted":                  "210 18% 86%",
  "--muted-foreground":       "220 28% 36%",
  "--accent":                 "38 90% 40%",
  "--accent-foreground":      "210 35% 95%",
  "--cyan":                   "185 75% 24%",
  "--amber":                  "38 88% 38%",
  "--body-bg-radial-1":       "rgba(0,100,120,0.05)",
  "--body-bg-radial-2":       "rgba(180,120,0,0.04)",
};

const VARS_TWILIGHT: VarMap = {
  "--background":             "258 28% 6%",
  "--foreground":             "30 75% 82%",
  "--border":                 "28 38% 18%",
  "--input":                  "28 28% 14%",
  "--ring":                   "40 88% 55%",
  "--card":                   "255 24% 9%",
  "--card-foreground":        "30 68% 78%",
  "--primary":                "40 88% 56%",
  "--primary-foreground":     "258 28% 6%",
  "--secondary":              "255 20% 14%",
  "--secondary-foreground":   "30 55% 65%",
  "--muted":                  "255 20% 12%",
  "--muted-foreground":       "28 28% 48%",
  "--accent":                 "270 65% 65%",
  "--accent-foreground":      "258 28% 6%",
  "--cyan":                   "40 88% 55%",
  "--amber":                  "40 92% 58%",
  "--body-bg-radial-1":       "rgba(255,140,30,0.06)",
  "--body-bg-radial-2":       "rgba(160,60,220,0.05)",
};

const PHASE_VARS: Record<SolarPhase, VarMap> = {
  night:    VARS_NIGHT,
  dawn:     VARS_DAWN,
  day:      VARS_DAY,
  twilight: VARS_TWILIGHT,
};

// ── Apply theme to DOM ────────────────────────────────────────────────────────

export function applyThemeToDom(mode: ThemeMode, phase: SolarPhase) {
  const root = document.documentElement;
  const vars = mode === "light" ? VARS_DAY
             : mode === "dark"  ? VARS_NIGHT
             : PHASE_VARS[phase];

  // Set data attribute for any CSS selectors that may use it
  root.setAttribute("data-solar-theme", mode === "auto" ? phase : mode);

  // Apply CSS custom properties
  Object.entries(vars).forEach(([prop, value]) => {
    if (!prop.startsWith("--body-bg")) {
      root.style.setProperty(prop, value);
    }
  });

  // Body background-image update
  const r1 = vars["--body-bg-radial-1"] ?? "rgba(0,200,210,0.04)";
  const r2 = vars["--body-bg-radial-2"] ?? "rgba(255,170,0,0.03)";
  document.body.style.backgroundImage =
    `radial-gradient(ellipse at 20% 50%, ${r1} 0%, transparent 60%), ` +
    `radial-gradient(ellipse at 80% 20%, ${r2} 0%, transparent 50%)`;
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useSolarPhase(mode: ThemeMode): SolarPhaseState {
  const [state, setState] = useState<SolarPhaseState>(getPhaseState);

  const tick = useCallback(() => {
    const next = getPhaseState();
    setState(next);
    applyThemeToDom(mode, next.phase);
  }, [mode]);

  // Apply immediately on mode change
  useEffect(() => {
    tick();
  }, [tick]);

  // Poll every 60 seconds
  useEffect(() => {
    const id = window.setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [tick]);

  return state;
}
