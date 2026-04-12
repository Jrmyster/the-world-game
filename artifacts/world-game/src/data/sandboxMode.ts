/**
 * sandboxMode.ts
 * Post-Scarcity Sandbox Mode — types, defaults, and boost computation.
 *
 * The sandbox is unlocked when the Global Vitals average reaches 95%
 * or via the secret toggle in the Menu. Once active:
 *   • Budget constraints are removed (∞)
 *   • No resource-conflict penalties between sliders
 *   • Three speculative "Future Tech" sliders appear
 *   • UI shifts from cyan to gold / deep violet
 */

import type { VitalSigns } from "./worldGameData";

// ── Sandbox allocation (3 Future Tech sliders) ──────────────────────────────

export interface SandboxAllocation {
  orbitalEnergyRings: number;   // 0–100
  molecularReassembly: number;  // 0–100
  globalTelepathicEdu: number;  // 0–100
}

export const DEFAULT_SANDBOX_ALLOCATION: SandboxAllocation = {
  orbitalEnergyRings: 0,
  molecularReassembly: 0,
  globalTelepathicEdu: 0,
};

// ── Boost coefficients ───────────────────────────────────────────────────────

/**
 * Compute the additive vital-sign boosts from the three sandbox sliders.
 * Values are clamped to [0, 100] when merged with existing vitals in the caller.
 *
 * Maximum yields (slider at 100):
 *   Orbital Energy Rings  → Energy +40%,  Biodiversity +20%
 *   Molecular Reassembly  → Food   +40%,  Water        +40%
 *   Global Telepathic Edu → Edu    +45%,  Health       +30%
 */
export function computeSandboxBoosts(alloc: SandboxAllocation): Partial<VitalSigns> {
  return {
    energy:       alloc.orbitalEnergyRings  * 0.40,
    biodiversity: alloc.orbitalEnergyRings  * 0.20,
    food:         alloc.molecularReassembly * 0.40,
    water:        alloc.molecularReassembly * 0.40,
    education:    alloc.globalTelepathicEdu * 0.45,
    health:       alloc.globalTelepathicEdu * 0.30,
  };
}

// ── Theme palette for sandbox mode ───────────────────────────────────────────

export const SANDBOX_THEME = {
  gold:         "hsl(45, 95%, 60%)",
  goldDim:      "hsl(45, 80%, 45%)",
  goldGlow:     "hsl(45, 95%, 60%, 0.18)",
  goldBorder:   "hsl(45, 80%, 35%, 0.55)",
  violet:       "hsl(270, 80%, 70%)",
  violetDim:    "hsl(270, 60%, 55%)",
  violetGlow:   "hsl(270, 80%, 65%, 0.14)",
  violetBorder: "hsl(270, 60%, 40%, 0.45)",
  bg:           "hsl(255, 20%, 6%)",
  panelBorder:  "hsl(45, 60%, 25%, 0.5)",
} as const;

// ── Sandbox slider config ────────────────────────────────────────────────────

export const SANDBOX_SLIDER_CONFIG = [
  {
    key:         "orbitalEnergyRings"  as keyof SandboxAllocation,
    labelKey:    "sandbox_orbital_energy",
    descKey:     "sandbox_orbital_energy_desc",
    synergyKey:  "sandbox_orbital_synergy",
    colorFamily: "gold" as const,
  },
  {
    key:         "molecularReassembly" as keyof SandboxAllocation,
    labelKey:    "sandbox_molecular_reassembly",
    descKey:     "sandbox_molecular_desc",
    synergyKey:  "sandbox_molecular_synergy",
    colorFamily: "violet" as const,
  },
  {
    key:         "globalTelepathicEdu" as keyof SandboxAllocation,
    labelKey:    "sandbox_telepathic_edu",
    descKey:     "sandbox_telepathic_desc",
    synergyKey:  "sandbox_telepathic_synergy",
    colorFamily: "violet" as const,
  },
] as const;

// ── Unlock threshold ─────────────────────────────────────────────────────────

export const SANDBOX_UNLOCK_THRESHOLD = 95; // % vitals average
