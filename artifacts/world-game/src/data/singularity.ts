/**
 * singularity.ts — 2045 Technological Singularity Engine
 *
 * Buckminster Fuller believed a "design science revolution" could produce a
 * sudden phase transition once enough systems aligned. This module models that
 * moment and its two possible outcomes:
 *   - "great_transition" : Political Cohesion ≥ 80 → exponential acceleration
 *   - "friction_crisis"  : Political Cohesion < 80 → backlash and social friction
 */

import type { VitalSigns, ResourceAllocation } from "@/data/worldGameData";
import type { DiscoveredRevolution } from "@/data/revolutions";
import type { ActiveInvestment } from "@/data/synergyEngine";

export const SINGULARITY_YEAR = 2045;
export const COHESION_THRESHOLD = 80;

export type SingularityState = "none" | "great_transition" | "friction_crisis";

// ── Political Cohesion ────────────────────────────────────────────────────────
/**
 * 0–100 metric measuring how well global society is coordinating.
 *
 * Increases when:
 *   - Education and health are high (informed, capable populations)
 *   - Military disarmament is high (resources redirected to cooperation)
 *   - Many revolutions discovered (proof of shared innovation culture)
 *   - Active investments are diversified (broad systemic thinking)
 *
 * Decreases when:
 *   - High inequality between vital signs (some thrive while others don't)
 *   - Clean energy is very low (energy poverty breeds political instability)
 */
export function computePoliticalCohesion(
  vitals: VitalSigns,
  allocation: ResourceAllocation,
  discoveredRevolutions: DiscoveredRevolution[],
  activeInvestments: ActiveInvestment[],
): number {
  // Education is the strongest predictor of democratic cohesion
  const eduScore    = vitals.education * 0.32;
  const healthScore = vitals.health    * 0.15;
  const waterScore  = vitals.water     * 0.08;

  // Military disarmament → cooperative institutions
  const disarmScore = (allocation.militaryDisarmament / 100) * 14;

  // Each discovered revolution proves societies CAN coordinate
  const revBonus  = Math.min(16, discoveredRevolutions.length * 2.7);

  // Diversified investments → systemic, non-siloed thinking
  const investBonus = Math.min(8, activeInvestments.length * 1.6);

  // Inequality penalty: large spread between best and worst vital signs
  const vitalValues = Object.values(vitals) as number[];
  const avg = vitalValues.reduce((s, v) => s + v, 0) / vitalValues.length;
  const variance = vitalValues.reduce((s, v) => s + (v - avg) ** 2, 0) / vitalValues.length;
  const inequalityPenalty = Math.min(22, Math.sqrt(variance) * 0.55);

  // Low clean energy → energy poverty drives political fragmentation
  const energyPenalty = vitals.energy < 40 ? (40 - vitals.energy) * 0.25 : 0;

  const raw = eduScore + healthScore + waterScore + disarmScore + revBonus + investBonus
            - inequalityPenalty - energyPenalty;

  return Math.round(Math.max(0, Math.min(100, raw)));
}

// ── Singularity trigger ───────────────────────────────────────────────────────
/**
 * Returns the appropriate singularity outcome when year first reaches 2045,
 * or null if the year hasn't arrived yet.
 */
export function checkSingularityTrigger(
  year: number,
  cohesion: number,
): SingularityState | null {
  if (year < SINGULARITY_YEAR) return null;
  return cohesion >= COHESION_THRESHOLD ? "great_transition" : "friction_crisis";
}

// ── Singularity boosts ────────────────────────────────────────────────────────
/**
 * Per-vital sign boosts applied every simulation year after the Great Transition.
 * Scales up over 5 years (ramp) then plateaus — the exponential "take-off".
 *
 * In friction_crisis mode no boosts are applied here; instead the political
 * inertia multiplier is doubled in the skeptic computation.
 */
export function computeSingularityBoosts(
  state: SingularityState,
  yearsActive: number, // years since 2045
): Partial<VitalSigns> {
  if (state !== "great_transition") return {};

  // Ramp factor: 0 → 1 over the first 5 years, then holds at 1
  const ramp = Math.min(1, yearsActive / 5);

  return {
    energy:       parseFloat((4  + ramp * 14).toFixed(1)),  // solar/fusion tipping point
    education:    parseFloat((3  + ramp * 9 ).toFixed(1)),  // AI tutors, universal access
    health:       parseFloat((2  + ramp * 7 ).toFixed(1)),  // precision medicine
    food:         parseFloat((1.5 + ramp * 5).toFixed(1)),  // vertical farm networks
    water:        parseFloat((1  + ramp * 4 ).toFixed(1)),  // atmospheric water gen
    biodiversity: parseFloat((ramp * 5      ).toFixed(1)),  // rewilding programmes
  };
}

// ── Friction crisis skeptic multiplier ───────────────────────────────────────
/**
 * When the singularity hits but cohesion is low, political inertia spikes.
 * Returns a multiplier for the skeptic inertia score.
 */
export function frictionCrisisInertiaMultiplier(state: SingularityState): number {
  return state === "friction_crisis" ? 1.55 : 1.0;
}

// ── Bucky's singularity announcement ─────────────────────────────────────────
export const SINGULARITY_BUCKY_QUOTE = {
  headline: {
    en: "THE GREAT TRANSITION — 2045",
    km: "ការផ្លាស់ប្ដូរធំ — ២០៤៥",
  },
  quote: {
    en: "We have finally reached the point where we can do everything with nothing. The transition to a successful world-island is complete. Every human being is now a success. The World Game has been won.",
    km: "យើងបានឈានដល់ចំណុចដែលអាចធ្វើបានអ្វីៗដោយគ្មានអ្វីទាំងអស់ ។ ការផ្លាស់ប្ដូរទៅកាន់ \u201cកោះពិភពលោក\u201d ដែលជោគជ័យ គឺបានបញ្ចប់ ។ មនុស្សគ្រប់រូបឥឡូវជោគជ័យ ។ ល្បែងពិភពលោកបានឈ្នះ ។",
  },
  attribution: "R. Buckminster Fuller — The Great Transition, 2045",
};

// ── Skeptic's friction crisis quote ──────────────────────────────────────────
export const FRICTION_CRISIS_QUOTE = {
  headline: {
    en: "THE FRICTION CRISIS — 2045",
    km: "វិបត្តិកកិត — ២០៤៥",
  },
  quote: {
    en: "The technology arrived before the institutions were ready. A century of promised disruption, and society wasn't prepared to absorb it. You cannot leapfrog political inertia — it finds you eventually.",
    km: "បច្ចេកវិទ្យាមកដល់មុនពេលស្ថាប័នត្រៀមខ្លួន ។ មួយសតវត្សនៃការរំខានដែលបានសន្យា ហើយសង្គមមិនបានត្រៀមខ្លួនទទួលវា ។ អ្នកមិនអាចលោតហួសការស្ទះនយោបាយ — វានឹងរកឃើញអ្នក ។",
  },
  attribution: "The Skeptic — Political Inertia Report, 2045",
};
