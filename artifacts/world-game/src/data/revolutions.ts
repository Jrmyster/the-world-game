/**
 * revolutions.ts — Design Science Revolution Catalog
 *
 * Embodies Buckminster Fuller's Ephemeralization:
 *   "Do more and more with less and less until eventually you can do
 *    everything with nothing."
 *
 * Rules:
 *  - Every Revolution must IMPROVE a Vital Sign
 *  - Every Revolution must REDUCE or MAINTAIN resource extraction (extractionDelta <= 0)
 *  - extractionDelta > 0 → flagged as "Legacy Tech" and cannot be discovered
 *  - Unlock is earned by meeting criteria, NOT by spending currency
 */

import type { VitalSigns } from "@/data/worldGameData";
import type { ActiveInvestment } from "@/data/synergyEngine";

export type VitalKey = keyof VitalSigns;

// ── Core types ──────────────────────────────────────────────────────────────────

export interface VitalImpact {
  vital: VitalKey;
  delta: number;
  label: string;
}

export type CriterionType =
  | "vital_gte"         // a vital sign must be at or above threshold
  | "investment_active" // a synergy investment must be active
  | "year_gte"          // simulation year must be at or above value
  | "revolution_active"; // another revolution must already be discovered

export interface UnlockCriterion {
  type: CriterionType;
  vital?: VitalKey;
  threshold?: number;
  investmentId?: string;
  year?: number;
  revolutionId?: string;
  label: string;
}

export interface Revolution {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: "materials" | "energy" | "health" | "knowledge" | "food";
  originLat: number;
  originLon: number;
  originLabel: string;
  unlockCriteria: UnlockCriterion[];
  vitalImpacts: VitalImpact[];
  extractionDelta: number;   // <= 0 required; negative = less extraction (ephemeralization)
  efficiencyGain: string;    // human label like "15% more output with 20% less material"
  color: string;
  isLegacyTech: boolean;     // true if extractionDelta > 0 — blocked
}

export interface DiscoveredRevolution {
  id: string;
  discoveredYear: number;
}

// ── Revolution Catalog ───────────────────────────────────────────────────────────

export const REVOLUTION_CATALOG: Revolution[] = [
  {
    id: "reflective_cooling_paint",
    name: "Reflective Cooling Paint",
    shortName: "Cool Paint",
    tagline: "Lower albedo. Zero new infrastructure. Urban heat disappears.",
    description:
      "Titanium dioxide + infrared-reflective pigment applied to rooftops and pavements "
      + "reflects 85–95% of solar radiation. Reduces ambient urban temperature by 2–4°C, "
      + "cutting air-conditioning energy demand by 15% with no new materials, no grid "
      + "upgrades, and no fossil fuel input. Based on real cool-roof deployments.",
    category: "materials",
    originLat: 11.55,
    originLon: 104.92,
    originLabel: "Phnom Penh, Cambodia",
    unlockCriteria: [
      { type: "vital_gte", vital: "energy",    threshold: 35, label: "Clean Energy ≥ 35%" },
      { type: "vital_gte", vital: "education", threshold: 70, label: "Education ≥ 70%" },
    ],
    vitalImpacts: [
      { vital: "energy",       delta: 12, label: "+12% Clean Energy (−15% AC demand)" },
      { vital: "water",        delta: 5,  label: "+5% Water (lower evaporation loss)" },
      { vital: "biodiversity", delta: 4,  label: "+4% Biodiversity (urban heat island −2°C)" },
      { vital: "health",       delta: 6,  label: "+6% Health (heat-stroke reduction)" },
    ],
    extractionDelta: -15,
    efficiencyGain: "15% less energy consumption with zero new infrastructure",
    color: "hsl(185, 90%, 55%)",
    isLegacyTech: false,
  },
  {
    id: "global_energy_grid",
    name: "Global Energy Grid",
    shortName: "World Grid",
    tagline: "Day-side sun powers the night-side. No energy is ever wasted.",
    description:
      "An HVDC supergrid linking continental networks allows solar surplus on the day-side "
      + "of the planet to power the night-side in real time. Total energy waste falls by 22%. "
      + "Combined with renewable build-out, this makes 24/7 clean power achievable globally "
      + "without any fossil fuel backup.",
    category: "energy",
    originLat: 1.35,
    originLon: 103.82,
    originLabel: "Singapore (grid hub)",
    unlockCriteria: [
      { type: "vital_gte",        vital: "energy", threshold: 50, label: "Clean Energy ≥ 50%" },
      { type: "investment_active", investmentId: "renewable_energy",  label: "Renewable Energy Transition active" },
      { type: "investment_active", investmentId: "open_source_rd",    label: "Open-Source R&D active" },
    ],
    vitalImpacts: [
      { vital: "energy", delta: 18, label: "+18% Clean Energy (−22% waste via sharing)" },
      { vital: "food",   delta: 6,  label: "+6% Food Security (cold-chain reliability)" },
      { vital: "water",  delta: 5,  label: "+5% Water (electric pumps, no diesel)" },
    ],
    extractionDelta: -22,
    efficiencyGain: "22% less energy waste by sharing across hemispheres",
    color: "hsl(38, 95%, 55%)",
    isLegacyTech: false,
  },
  {
    id: "bilingual_health_literacy_app",
    name: "Bilingual Health Literacy App",
    shortName: "Health Literacy App",
    tagline: "School Connect Cambodia: 2 languages × every health door opened.",
    description:
      "A free, offline-capable mobile app delivering community health education in local "
      + "language + national language. Developed from the School Connect Cambodia model, "
      + "it trains village health workers, mothers, and adolescents in preventive care. "
      + "Lowers the cost of healthcare by 18% while raising community resilience and "
      + "child-development outcomes.",
    category: "health",
    originLat: 12.0,
    originLon: 105.0,
    originLabel: "Kampong Chhnang, Cambodia",
    unlockCriteria: [
      { type: "vital_gte",        vital: "education", threshold: 75, label: "Education ≥ 75%" },
      { type: "vital_gte",        vital: "health",    threshold: 55, label: "Global Health ≥ 55%" },
      { type: "investment_active", investmentId: "bilingual_literacy", label: "Bilingual Literacy Program active" },
    ],
    vitalImpacts: [
      { vital: "health",    delta: 14, label: "+14% Health (preventive care penetration)" },
      { vital: "education", delta: 10, label: "+10% Education (community resilience)" },
      { vital: "food",      delta: 5,  label: "+5% Food Security (nutrition literacy)" },
    ],
    extractionDelta: -18,
    efficiencyGain: "18% lower healthcare cost per outcome through knowledge",
    color: "hsl(270, 70%, 65%)",
    isLegacyTech: false,
  },
  {
    id: "agri_ephemeralization",
    name: "Agri-Ephemeralization",
    shortName: "Vertical Agri",
    tagline: "Grow 10× the food on 10% of the land with 80% less water.",
    description:
      "Combining vertical farming, aquaponics, and AI-driven precision irrigation to produce "
      + "10× the calories per hectare while using 80% less water and zero synthetic fertilisers. "
      + "Frees cropland for rewilding, sequesters carbon in restored soil, and eliminates "
      + "agricultural runoff entirely.",
    category: "food",
    originLat: 10.5,
    originLon: 106.0,
    originLabel: "Mekong Delta, Vietnam",
    unlockCriteria: [
      { type: "vital_gte", vital: "food",  threshold: 60, label: "Food Security ≥ 60%" },
      { type: "vital_gte", vital: "water", threshold: 55, label: "Clean Water ≥ 55%" },
      { type: "investment_active", investmentId: "precision_agriculture", label: "Precision Agriculture active" },
    ],
    vitalImpacts: [
      { vital: "food",         delta: 15, label: "+15% Food Security (10× yield per hectare)" },
      { vital: "water",        delta: 8,  label: "+8% Water (−80% irrigation demand)" },
      { vital: "biodiversity", delta: 10, label: "+10% Biodiversity (cropland → rewilding)" },
      { vital: "energy",       delta: 4,  label: "+4% Energy (lower transport chain)" },
    ],
    extractionDelta: -80,
    efficiencyGain: "80% less water, 90% less land for same caloric output",
    color: "hsl(140, 75%, 50%)",
    isLegacyTech: false,
  },
  {
    id: "open_source_medical_protocols",
    name: "Open-Source Medical Protocols",
    shortName: "Open Medicine",
    tagline: "WHO-grade clinical knowledge, free and offline, everywhere.",
    description:
      "A global commons of clinical decision-support algorithms, drug dosing guides, and "
      + "diagnostic protocols released as open-source software — licensed free forever. "
      + "Eliminates proprietary paywalls on essential medicine. Saves 2.4 million preventable "
      + "deaths per year by putting hospital-grade knowledge in the hands of every "
      + "community health worker.",
    category: "knowledge",
    originLat: 46.2,
    originLon: 6.15,
    originLabel: "Geneva, Switzerland (WHO HQ)",
    unlockCriteria: [
      { type: "vital_gte", vital: "health",    threshold: 60, label: "Global Health ≥ 60%" },
      { type: "vital_gte", vital: "education", threshold: 65, label: "Education ≥ 65%" },
      { type: "investment_active", investmentId: "open_source_rd", label: "Open-Source R&D active" },
    ],
    vitalImpacts: [
      { vital: "health",    delta: 16, label: "+16% Health (2.4M preventable deaths avoided)" },
      { vital: "education", delta: 8,  label: "+8% Education (clinical training reaches last mile)" },
      { vital: "food",      delta: 4,  label: "+4% Food Security (agricultural health)" },
    ],
    extractionDelta: -10,
    efficiencyGain: "10% lower pharmaceutical resource demand through prevention",
    color: "hsl(0, 75%, 58%)",
    isLegacyTech: false,
  },
  {
    id: "living_building_standard",
    name: "Living Building Standard",
    shortName: "Living Buildings",
    tagline: "Buildings that generate more energy than they consume.",
    description:
      "A construction standard requiring every new building to be net-positive: it must "
      + "produce more clean energy than it uses, capture and treat all its own water, "
      + "and sequester carbon in its materials. Embodied carbon drops 60%; operational "
      + "energy demand drops 80%. Buildings become power plants, water treatment facilities, "
      + "and food production units simultaneously.",
    category: "materials",
    originLat: 47.6,
    originLon: -122.3,
    originLabel: "Seattle, USA (Living Future Institute)",
    unlockCriteria: [
      { type: "vital_gte", vital: "energy",    threshold: 55, label: "Clean Energy ≥ 55%" },
      { type: "vital_gte", vital: "water",     threshold: 60, label: "Clean Water ≥ 60%" },
      { type: "revolution_active", revolutionId: "reflective_cooling_paint", label: "Cool Paint discovered" },
    ],
    vitalImpacts: [
      { vital: "energy",       delta: 14, label: "+14% Clean Energy (net-positive buildings)" },
      { vital: "water",        delta: 10, label: "+10% Water (on-site capture + treatment)" },
      { vital: "biodiversity", delta: 7,  label: "+7% Biodiversity (living roofs + walls)" },
      { vital: "health",       delta: 5,  label: "+5% Health (biophilic design benefits)" },
    ],
    extractionDelta: -60,
    efficiencyGain: "60% less embodied carbon, 80% less operational energy",
    color: "hsl(140, 75%, 50%)",
    isLegacyTech: false,
  },
];

// ── Check unlock criteria ────────────────────────────────────────────────────────

export interface CheckInput {
  vitals: VitalSigns;
  activeInvestments: ActiveInvestment[];
  currentYear: number;
  discoveredIds: string[];
}

export function checkCriterion(criterion: UnlockCriterion, input: CheckInput): boolean {
  switch (criterion.type) {
    case "vital_gte":
      return criterion.vital !== undefined
        && criterion.threshold !== undefined
        && input.vitals[criterion.vital] >= criterion.threshold;

    case "investment_active":
      return criterion.investmentId !== undefined
        && input.activeInvestments.some((i) => i.definitionId === criterion.investmentId);

    case "year_gte":
      return criterion.year !== undefined && input.currentYear >= criterion.year;

    case "revolution_active":
      return criterion.revolutionId !== undefined
        && input.discoveredIds.includes(criterion.revolutionId);

    default:
      return false;
  }
}

export function isRevolutionUnlockable(rev: Revolution, input: CheckInput): boolean {
  if (rev.isLegacyTech) return false;
  if (input.discoveredIds.includes(rev.id)) return false;
  return rev.unlockCriteria.every((c) => checkCriterion(c, input));
}

// ── Compute revolution vital boosts ─────────────────────────────────────────────

export function computeRevolutionBoosts(
  discovered: DiscoveredRevolution[],
): Partial<VitalSigns> {
  const boosts: Partial<VitalSigns> = {};
  for (const dr of discovered) {
    const rev = REVOLUTION_CATALOG.find((r) => r.id === dr.id);
    if (!rev) continue;
    for (const impact of rev.vitalImpacts) {
      boosts[impact.vital] = (boosts[impact.vital] ?? 0) + impact.delta;
    }
  }
  return boosts;
}
