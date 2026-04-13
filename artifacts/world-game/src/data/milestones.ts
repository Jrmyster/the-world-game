/**
 * milestones.ts — Planetary Vital Signs achievement milestones.
 * Milestones trigger the AchievementModal when a condition is first met during simulation.
 * Ordered from easiest to hardest so the first unmet milestone is surfaced first.
 */

import type { VitalSigns } from "@/data/worldGameData";

export interface Milestone {
  id: string;
  hue: number;
  titleKey: string;
  descKey: string;
  condition: (vitals: VitalSigns, avg: number) => boolean;
}

export const MILESTONES: Milestone[] = [
  {
    id: "earth_observer",
    hue: 185,
    titleKey: "ms_earth_observer_title",
    descKey: "ms_earth_observer_desc",
    condition: (_, avg) => avg >= 50,
  },
  {
    id: "design_scientist",
    hue: 145,
    titleKey: "ms_design_scientist_title",
    descKey: "ms_design_scientist_desc",
    condition: (v) => Object.values(v).filter((x) => x >= 70).length >= 3,
  },
  {
    id: "systems_thinker",
    hue: 195,
    titleKey: "ms_systems_thinker_title",
    descKey: "ms_systems_thinker_desc",
    condition: (_, avg) => avg >= 70,
  },
  {
    id: "planetary_guardian",
    hue: 260,
    titleKey: "ms_planetary_guardian_title",
    descKey: "ms_planetary_guardian_desc",
    condition: (v) => Object.values(v).every((x) => x >= 60),
  },
  {
    id: "breakthrough_architect",
    hue: 38,
    titleKey: "ms_breakthrough_architect_title",
    descKey: "ms_breakthrough_architect_desc",
    condition: (v) => Object.values(v).some((x) => x >= 90),
  },
  {
    id: "world_game_operative",
    hue: 185,
    titleKey: "ms_world_game_operative_title",
    descKey: "ms_world_game_operative_desc",
    condition: (_, avg) => avg >= 85,
  },
  {
    id: "master_of_cooperation",
    hue: 50,
    titleKey: "ms_master_of_cooperation_title",
    descKey: "ms_master_of_cooperation_desc",
    condition: (v) => Object.values(v).every((x) => x >= 80),
  },
];
