/**
 * synergyEngine.ts — Synergetic Multiplier Effect Engine
 *
 * Implements Buckminster Fuller's synergy principle: investments in one domain
 * create delayed, compounding benefits in unrelated domains several turns later.
 *
 * Architecture:
 *  - INVESTMENT_CATALOG: static definitions (cost, immediate effects, delayed effects)
 *  - CROSS_SECTOR_COMBOS: unlocked only when specific investment pairs/triples coexist
 *  - ActiveInvestment: runtime state recording which investment was made and when
 *  - computeCurrentBoosts: aggregates all unlocked boosts for a given sim year
 *  - computeTippingPoint: 0-100 score; drives the "Ephemeralization Cascade" event
 */

import type { VitalSigns } from "@/data/worldGameData";

// ── Core types ──────────────────────────────────────────────────────────────────

export type VitalKey = keyof VitalSigns;

export interface VitalEffect {
  vital: VitalKey;
  boost: number;
  label: string;
}

export interface DelayedBundle {
  delayYears: number;          // years after investment before this fires
  label: string;               // "Workforce Participation", "Medical Literacy" etc.
  effects: VitalEffect[];
}

export interface InvestmentDefinition {
  id: string;
  name: string;
  shortName: string;
  tagline: string;             // one-line inspiration (School Connect etc.)
  cost: number;                // from the 200-pt innovation budget
  color: string;               // hsl accent
  icon: string;                // lucide icon name string
  immediateEffects: VitalEffect[];
  delayedBundles: DelayedBundle[];
}

export interface ActiveInvestment {
  definitionId: string;
  investedYear: number;
}

/** Cross-sector combo: fires additional boosts when a set of investments are all active */
export interface CrossSectorCombo {
  id: string;
  name: string;
  description: string;
  requiredIds: string[];       // all must be in active investments
  delayYears: number;          // after the LAST required investment is made
  tippingBonus: number;        // added to tipping point score
  effects: VitalEffect[];
  color: string;
}

// ── Investment Catalog ──────────────────────────────────────────────────────────

export const INVESTMENT_CATALOG: InvestmentDefinition[] = [
  {
    id: "bilingual_literacy",
    name: "Bilingual Literacy Program",
    shortName: "Bilingual Edu",
    tagline: "School Connect Cambodia — 2 languages × every door opened",
    cost: 30,
    color: "hsl(270, 70%, 65%)",
    icon: "BookOpen",
    immediateEffects: [
      { vital: "education", boost: 5, label: "+5% Global Literacy (direct)" },
    ],
    delayedBundles: [
      {
        delayYears: 5,
        label: "Literacy Multiplier Wave",
        effects: [
          { vital: "health",     boost: 10, label: "+10% Medical Literacy (Health)" },
          { vital: "education",  boost: 10, label: "+10% Workforce Participation (Education)" },
          // Technology adoption barrier (-15%) → modelled as +8 R&D proxy via energy efficiency
          { vital: "energy",     boost: 8,  label: "-15% Tech Adoption Barrier → +8% Energy Efficiency" },
        ],
      },
    ],
  },
  {
    id: "renewable_energy",
    name: "Renewable Energy Transition",
    shortName: "Renewables",
    tagline: "Solar + wind at LCOE parity — energy for everyone, forever",
    cost: 45,
    color: "hsl(38, 95%, 55%)",
    icon: "Zap",
    immediateEffects: [
      { vital: "energy", boost: 8, label: "+8% Clean Energy (direct grid build-out)" },
    ],
    delayedBundles: [
      {
        delayYears: 4,
        label: "Clean-Energy Ripple",
        effects: [
          { vital: "water",       boost: 6, label: "+6% Water (solar-powered desalination)" },
          { vital: "biodiversity",boost: 5, label: "+5% Biodiversity (fossil-fuel phase-out)" },
        ],
      },
    ],
  },
  {
    id: "universal_healthcare",
    name: "Universal Healthcare Access",
    shortName: "Healthcare",
    tagline: "Community clinics reach the last mile — no child left sick",
    cost: 35,
    color: "hsl(0, 75%, 58%)",
    icon: "Heart",
    immediateEffects: [
      { vital: "health", boost: 7, label: "+7% Global Health (direct clinic access)" },
    ],
    delayedBundles: [
      {
        delayYears: 6,
        label: "Healthy-Society Cascade",
        effects: [
          { vital: "education", boost: 8, label: "+8% Education (healthy children attend school)" },
          { vital: "food",      boost: 5, label: "+5% Food Security (healthy agricultural workers)" },
        ],
      },
    ],
  },
  {
    id: "precision_agriculture",
    name: "Precision Agriculture & Food Systems",
    shortName: "Precision Agri",
    tagline: "AI-guided irrigation + regional food hubs end chronic hunger",
    cost: 30,
    color: "hsl(140, 75%, 50%)",
    icon: "Wheat",
    immediateEffects: [
      { vital: "food", boost: 8, label: "+8% Food Security (precision crop yields)" },
    ],
    delayedBundles: [
      {
        delayYears: 3,
        label: "Agri-Ecosystem Synergy",
        effects: [
          { vital: "water",       boost: 6, label: "+6% Water (drip-irrigation efficiency)" },
          { vital: "biodiversity",boost: 4, label: "+4% Biodiversity (soil health restoration)" },
        ],
      },
    ],
  },
  {
    id: "water_networks",
    name: "Community Water Networks",
    shortName: "Water Infra",
    tagline: "Bio-sand filters + piped networks — clean water in every village",
    cost: 25,
    color: "hsl(205, 90%, 55%)",
    icon: "Droplets",
    immediateEffects: [
      { vital: "water", boost: 9, label: "+9% Water Access (direct infrastructure)" },
    ],
    delayedBundles: [
      {
        delayYears: 4,
        label: "Water-Sanitation Wave",
        effects: [
          { vital: "health", boost: 7, label: "+7% Health (sanitation → fewer waterborne diseases)" },
          { vital: "food",   boost: 4, label: "+4% Food Security (reliable irrigation)" },
        ],
      },
    ],
  },
  {
    id: "open_source_rd",
    name: "Open-Source R&D Network",
    shortName: "Open R&D",
    tagline: "Fuller's Ephemeralization — do more with less, share knowledge freely",
    cost: 50,
    color: "hsl(185, 90%, 55%)",
    icon: "Globe",
    immediateEffects: [
      { vital: "energy",    boost: 5, label: "+5% Energy (efficiency breakthroughs)" },
      { vital: "education", boost: 4, label: "+4% Education (open-access research)" },
    ],
    delayedBundles: [
      {
        delayYears: 5,
        label: "Knowledge Ephemeralization",
        effects: [
          { vital: "health",       boost: 7,  label: "+7% Health (open-source medical protocols)" },
          { vital: "food",         boost: 6,  label: "+6% Food Security (open agri-science)" },
          { vital: "biodiversity", boost: 5,  label: "+5% Biodiversity (decentralised conservation)" },
        ],
      },
    ],
  },
];

// ── Cross-Sector Combos ─────────────────────────────────────────────────────────

export const CROSS_SECTOR_COMBOS: CrossSectorCombo[] = [
  {
    id: "tech_leapfrog",
    name: "Tech Leapfrog Bonus",
    description: "Literate workforces adopt clean technology 3× faster. Tipping point accelerates.",
    requiredIds: ["bilingual_literacy", "renewable_energy"],
    delayYears: 3,
    tippingBonus: 20,
    effects: [
      { vital: "energy",    boost: 6, label: "+6% Energy (leapfrog adoption)" },
      { vital: "education", boost: 5, label: "+5% Education (STEM pipeline)" },
    ],
    color: "hsl(55, 95%, 55%)",
  },
  {
    id: "healthy_learning",
    name: "Healthy Learning Cascade",
    description: "Healthy communities invest in education; educated communities stay healthier.",
    requiredIds: ["bilingual_literacy", "universal_healthcare"],
    delayYears: 4,
    tippingBonus: 18,
    effects: [
      { vital: "education", boost: 12, label: "+12% Education (health × literacy compounding)" },
      { vital: "health",    boost: 8,  label: "+8% Health (education → preventive care)" },
    ],
    color: "hsl(0, 80%, 62%)",
  },
  {
    id: "water_energy_nexus",
    name: "Clean Water-Energy Nexus",
    description: "Renewable energy powers desalination; clean water enables energy production.",
    requiredIds: ["renewable_energy", "water_networks"],
    delayYears: 3,
    tippingBonus: 15,
    effects: [
      { vital: "water",  boost: 10, label: "+10% Water (solar desalination at scale)" },
      { vital: "energy", boost: 6,  label: "+6% Energy (hydro efficiency gains)" },
    ],
    color: "hsl(205, 90%, 60%)",
  },
  {
    id: "ephemeralization_cascade",
    name: "Ephemeralization Cascade",
    description: "Fuller's vision: literacy + clean energy + open knowledge = exponential civilisation upgrade.",
    requiredIds: ["bilingual_literacy", "renewable_energy", "open_source_rd"],
    delayYears: 5,
    tippingBonus: 40,
    effects: [
      { vital: "energy",       boost: 12, label: "+12% Energy (knowledge-enabled grid)" },
      { vital: "education",    boost: 15, label: "+15% Education (self-reinforcing knowledge)" },
      { vital: "health",       boost: 10, label: "+10% Health (systematic wellbeing)" },
      { vital: "biodiversity", boost: 8,  label: "+8% Biodiversity (post-scarcity stewardship)" },
    ],
    color: "hsl(185, 90%, 60%)",
  },
];

// ── Boost Computation ───────────────────────────────────────────────────────────

export interface UnlockedEffect {
  vital: VitalKey;
  boost: number;
  label: string;
  source: string;           // investment name or combo name
  firedYear: number;
}

export interface PendingEffect {
  vital: VitalKey;
  boost: number;
  label: string;
  source: string;
  triggerYear: number;      // the year it will fire
  turnsUntil: number;       // convenience: triggerYear - currentYear
}

export interface SynergyState {
  unlocked: UnlockedEffect[];
  pending: PendingEffect[];
  vitalBoosts: Partial<VitalSigns>;
  tippingPoint: number;     // 0–100; reaching 100 triggers the global cascade
  cascadeTriggered: boolean;
  activeComboIds: string[];
}

/**
 * Compute all boost effects, pending effects, and tipping point
 * for the given set of active investments at currentYear.
 */
export function computeSynergyState(
  activeInvestments: ActiveInvestment[],
  currentYear: number,
): SynergyState {
  const vitalBoosts: Partial<VitalSigns> = {};
  const unlocked: UnlockedEffect[] = [];
  const pending: PendingEffect[] = [];

  function addBoost(vital: VitalKey, boost: number) {
    vitalBoosts[vital] = Math.min(100, (vitalBoosts[vital] ?? 0) + boost);
  }

  // Process each active investment
  for (const inv of activeInvestments) {
    const def = INVESTMENT_CATALOG.find((d) => d.id === inv.definitionId);
    if (!def) continue;

    // Immediate effects (fired at investment year)
    for (const eff of def.immediateEffects) {
      addBoost(eff.vital, eff.boost);
      unlocked.push({ ...eff, source: def.shortName, firedYear: inv.investedYear });
    }

    // Delayed bundles
    for (const bundle of def.delayedBundles) {
      const triggerYear = inv.investedYear + bundle.delayYears;
      if (currentYear >= triggerYear) {
        for (const eff of bundle.effects) {
          addBoost(eff.vital, eff.boost);
          unlocked.push({ ...eff, source: `${def.shortName}: ${bundle.label}`, firedYear: triggerYear });
        }
      } else {
        for (const eff of bundle.effects) {
          pending.push({
            ...eff,
            source: `${def.shortName}: ${bundle.label}`,
            triggerYear,
            turnsUntil: triggerYear - currentYear,
          });
        }
      }
    }
  }

  // Process cross-sector combos
  const activeIds = activeInvestments.map((i) => i.definitionId);
  let tippingPoint = activeInvestments.length * 12; // base: 12 per investment
  const activeComboIds: string[] = [];

  for (const combo of CROSS_SECTOR_COMBOS) {
    if (!combo.requiredIds.every((id) => activeIds.includes(id))) continue;

    // Find the last investment year among required IDs
    const latestYear = Math.max(
      ...combo.requiredIds.map((id) => {
        const inv = activeInvestments.find((i) => i.definitionId === id);
        return inv?.investedYear ?? 9999;
      }),
    );
    const triggerYear = latestYear + combo.delayYears;

    if (currentYear >= triggerYear) {
      activeComboIds.push(combo.id);
      tippingPoint += combo.tippingBonus;
      for (const eff of combo.effects) {
        addBoost(eff.vital, eff.boost);
        unlocked.push({ ...eff, source: combo.name, firedYear: triggerYear });
      }
    } else {
      // Show combo in pending
      for (const eff of combo.effects) {
        pending.push({
          ...eff,
          source: combo.name,
          triggerYear,
          turnsUntil: triggerYear - currentYear,
        });
      }
    }
  }

  // Global cascade: when tipping >= 100, add final wave
  const cascadeTriggered = tippingPoint >= 100;
  if (cascadeTriggered) {
    const cascadeBoosts: [VitalKey, number][] = [
      ["energy", 8], ["food", 8], ["water", 8], ["education", 8], ["health", 8], ["biodiversity", 8],
    ];
    for (const [vital, boost] of cascadeBoosts) {
      addBoost(vital, boost);
      unlocked.push({ vital, boost, label: "+8% GLOBAL CASCADE", source: "Ephemeralization Cascade", firedYear: currentYear });
    }
  }

  return {
    unlocked,
    pending: pending.sort((a, b) => a.triggerYear - b.triggerYear),
    vitalBoosts,
    tippingPoint: Math.min(100, tippingPoint),
    cascadeTriggered,
    activeComboIds,
  };
}

// ── Budget ──────────────────────────────────────────────────────────────────────

export const INNOVATION_BUDGET = 200;

export function getRemainingBudget(activeInvestments: ActiveInvestment[]): number {
  const spent = activeInvestments.reduce((sum, inv) => {
    const def = INVESTMENT_CATALOG.find((d) => d.id === inv.definitionId);
    return sum + (def?.cost ?? 0);
  }, 0);
  return INNOVATION_BUDGET - spent;
}
