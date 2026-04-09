/**
 * vitalSynergyCombos.ts — Vital-Sign & Allocation Synergy Combo Engine
 *
 * These combos watch live game state (vital signs + sliders + political cohesion)
 * and fire exactly once per playthrough when their threshold conditions are met.
 * Each unlocked combo applies a permanent mathematical boost for the remainder
 * of that session, implementing Fuller's "synergy" principle: the whole exceeds
 * the predictable behaviour of its parts.
 */

import type { VitalSigns, ResourceAllocation } from "@/data/worldGameData";

export interface VitalSynergyCombo {
  id: string;
  nameKey: string;           // translation key → combo display name
  descKey: string;           // translation key → description of the combined effect
  conditionDesc: string;     // human-readable EN condition (for debug/tooltips)
  color: string;             // accent hsl for the modal
  buckyQuoteKey: string;     // translation key → the Bucky reaction quote
  /** Returns true if this combo should trigger */
  condition: (
    vitals: VitalSigns,
    allocation: ResourceAllocation,
    politicalCohesion: number
  ) => boolean;
  /** Permanent vital-sign delta applied for the rest of the session */
  effects: Partial<VitalSigns>;
}

export const VITAL_SYNERGY_COMBOS: VitalSynergyCombo[] = [
  // ── 1. Livingry Multiplier ─────────────────────────────────────────────────
  {
    id: "livingry_multiplier",
    nameKey: "syn_livingry_name",
    descKey: "syn_livingry_desc",
    conditionDesc: "Water Vital ≥ 70% AND Education Vital ≥ 80%",
    color: "hsl(185, 90%, 52%)",
    buckyQuoteKey: "bucky_dont_fight",
    condition: (v) => v.water >= 70 && v.education >= 80,
    effects: { health: 15 },
  },

  // ── 2. Spaceship Grid ──────────────────────────────────────────────────────
  {
    id: "spaceship_grid",
    nameKey: "syn_spaceship_grid_name",
    descKey: "syn_spaceship_grid_desc",
    conditionDesc: "Renewable Energy allocation ≥ 80% AND Political Cohesion ≥ 75",
    color: "hsl(48, 100%, 55%)",
    buckyQuoteKey: "bucky_trim_tab",
    condition: (_v, alloc, cohesion) => alloc.renewableEnergy >= 80 && cohesion >= 75,
    effects: { energy: 20, biodiversity: 8 },
  },

  // ── 3. Education Cascade ───────────────────────────────────────────────────
  {
    id: "education_cascade",
    nameKey: "syn_edu_cascade_name",
    descKey: "syn_edu_cascade_desc",
    conditionDesc: "Education Vital ≥ 75% AND Food Vital ≥ 70%",
    color: "hsl(270, 75%, 65%)",
    buckyQuoteKey: "bucky_comprehensive",
    condition: (v) => v.education >= 75 && v.food >= 70,
    effects: { food: 10, health: 8 },
  },

  // ── 4. Blue-Green Alliance ─────────────────────────────────────────────────
  {
    id: "blue_green_alliance",
    nameKey: "syn_blue_green_name",
    descKey: "syn_blue_green_desc",
    conditionDesc: "Water Vital ≥ 80% AND Biodiversity Vital ≥ 60%",
    color: "hsl(140, 80%, 50%)",
    buckyQuoteKey: "bucky_universe",
    condition: (v) => v.water >= 80 && v.biodiversity >= 60,
    effects: { biodiversity: 12, food: 8 },
  },

  // ── 5. Ephemeralization Nexus ──────────────────────────────────────────────
  {
    id: "ephemeralization_nexus",
    nameKey: "syn_ephem_nexus_name",
    descKey: "syn_ephem_nexus_desc",
    conditionDesc: "Energy Vital ≥ 85% AND R&D allocation ≥ 70%",
    color: "hsl(38, 100%, 58%)",
    buckyQuoteKey: "bucky_dont_fight",
    condition: (v, alloc) => v.energy >= 85 && alloc.researchAndDev >= 70,
    effects: { education: 10, energy: 8 },
  },

  // ── 6. Design Science Synthesis ───────────────────────────────────────────
  {
    id: "design_science_synthesis",
    nameKey: "syn_design_synthesis_name",
    descKey: "syn_design_synthesis_desc",
    conditionDesc: "All 6 Vital Signs ≥ 65%",
    color: "hsl(185, 100%, 60%)",
    buckyQuoteKey: "bucky_comprehensive",
    condition: (v) => Object.values(v).every((val) => val >= 65),
    effects: { energy: 5, food: 5, water: 5, education: 5, health: 5, biodiversity: 5 },
  },

  // ── 7. Trim Tab Breakthrough ───────────────────────────────────────────────
  {
    id: "trim_tab_breakthrough",
    nameKey: "syn_trim_tab_name",
    descKey: "syn_trim_tab_desc",
    conditionDesc: "Political Cohesion ≥ 85 AND Education Vital ≥ 80%",
    color: "hsl(310, 75%, 60%)",
    buckyQuoteKey: "bucky_trim_tab",
    condition: (v, _alloc, cohesion) => cohesion >= 85 && v.education >= 80,
    effects: { health: 8, biodiversity: 8, food: 6 },
  },
];

/** Compute which synergy IDs are newly triggered given current state and already-unlocked IDs */
export function detectNewSynergies(
  vitals: VitalSigns,
  allocation: ResourceAllocation,
  politicalCohesion: number,
  unlockedIds: string[]
): VitalSynergyCombo[] {
  return VITAL_SYNERGY_COMBOS.filter(
    (combo) => !unlockedIds.includes(combo.id) && combo.condition(vitals, allocation, politicalCohesion)
  );
}

/** Sum all effects from a list of unlocked combo IDs into a Partial<VitalSigns> */
export function computeSynergyComboBoosts(unlockedIds: string[]): Partial<VitalSigns> {
  const out: Partial<VitalSigns> = {};
  for (const id of unlockedIds) {
    const combo = VITAL_SYNERGY_COMBOS.find((c) => c.id === id);
    if (!combo) continue;
    for (const [key, boost] of Object.entries(combo.effects) as [keyof VitalSigns, number][]) {
      out[key] = (out[key] ?? 0) + boost;
    }
  }
  return out;
}
