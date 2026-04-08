import type { VitalSigns, ResourceAllocation, SimulationYear } from "./worldGameData";
import { BASE_VITALS_2026, BASE_ALLOCATION } from "./worldGameData";

export interface BreakthroughEffect {
  vital: keyof VitalSigns;
  instantBoost: number;        // immediate % add at deployment year
  ongoingBonus: number;        // extra % of growth rate per year after deployment
}

export interface Breakthrough {
  year: number;
  label: string;
  shortLabel: string;
  effects: BreakthroughEffect[];
}

export interface ScenarioDefinition {
  id: string;
  name: string;
  shortName: string;
  color: string;         // HSL string for chart line and UI
  icon: string;          // lucide icon name
  theory: string;        // the "what if" premise
  detail: string;        // longer description
  category: "energy" | "food" | "water" | "education" | "health" | "political" | "technology";
  allocationShift: Partial<ResourceAllocation>;  // how the world budget shifts
  breakthroughs: Breakthrough[];
}

// ── PRESET SCENARIOS ──────────────────────────────────────────────────────────

export const PRESET_SCENARIOS: ScenarioDefinition[] = [
  {
    id: "wireless-energy",
    name: "Global Wireless Energy Transmission",
    shortName: "Wireless Power",
    color: "hsl(185, 100%, 60%)",
    icon: "Zap",
    category: "energy",
    theory:
      "What if a Tesla-style global wireless energy transmission network — deployed via stratospheric relays and ground receivers — made clean electricity universally accessible by 2035?",
    detail:
      "Ionospheric transmission relays beam concentrated solar energy from orbital collectors to receiving stations worldwide. Grid infrastructure costs collapse. Energy access in sub-Saharan Africa and South Asia reaches 100% within a decade. Desalination becomes economically viable everywhere.",
    allocationShift: {
      renewableEnergy: 45,
      waterInfrastructure: 20,
      researchAndDev: 28,
    },
    breakthroughs: [
      {
        year: 2030,
        label: "Proof-of-concept relay network operational",
        shortLabel: "RELAY PROTOTYPE",
        effects: [
          { vital: "energy", instantBoost: 8, ongoingBonus: 1.2 },
          { vital: "water", instantBoost: 2, ongoingBonus: 0.3 },
        ],
      },
      {
        year: 2035,
        label: "Global wireless energy grid fully deployed",
        shortLabel: "GLOBAL GRID LIVE",
        effects: [
          { vital: "energy", instantBoost: 22, ongoingBonus: 2.0 },
          { vital: "water", instantBoost: 8, ongoingBonus: 0.8 },
          { vital: "food", instantBoost: 4, ongoingBonus: 0.4 },
          { vital: "biodiversity", instantBoost: 6, ongoingBonus: 0.5 },
        ],
      },
      {
        year: 2042,
        label: "Energy post-scarcity achieved in 80% of nations",
        shortLabel: "POST-SCARCITY",
        effects: [
          { vital: "energy", instantBoost: 12, ongoingBonus: 1.5 },
          { vital: "health", instantBoost: 5, ongoingBonus: 0.4 },
          { vital: "education", instantBoost: 4, ongoingBonus: 0.3 },
        ],
      },
    ],
  },

  {
    id: "fusion-breakthrough",
    name: "Commercial Fusion Energy",
    shortName: "Fusion Power",
    color: "hsl(38, 100%, 60%)",
    icon: "Sun",
    category: "energy",
    theory:
      "What if a commercially viable fusion reactor is deployed at scale starting 2032, providing unlimited clean energy at near-zero marginal cost?",
    detail:
      "Inertial confinement fusion reactors provide 10× the energy density of fission with no long-lived radioactive waste. Energy costs drop 95%. Every nation can afford full electrification, desalination, and vertical farming.",
    allocationShift: {
      renewableEnergy: 50,
      researchAndDev: 35,
      waterInfrastructure: 22,
    },
    breakthroughs: [
      {
        year: 2032,
        label: "First commercial fusion reactor goes online",
        shortLabel: "FUSION IGNITION",
        effects: [
          { vital: "energy", instantBoost: 15, ongoingBonus: 2.5 },
          { vital: "biodiversity", instantBoost: 4, ongoingBonus: 0.6 },
        ],
      },
      {
        year: 2038,
        label: "100 fusion plants worldwide — energy costs collapse",
        shortLabel: "ENERGY COSTS −95%",
        effects: [
          { vital: "energy", instantBoost: 25, ongoingBonus: 3.0 },
          { vital: "water", instantBoost: 12, ongoingBonus: 1.0 },
          { vital: "food", instantBoost: 8, ongoingBonus: 0.7 },
        ],
      },
      {
        year: 2045,
        label: "Global energy poverty eliminated",
        shortLabel: "ZERO ENERGY POVERTY",
        effects: [
          { vital: "energy", instantBoost: 10, ongoingBonus: 1.0 },
          { vital: "health", instantBoost: 7, ongoingBonus: 0.5 },
          { vital: "education", instantBoost: 5, ongoingBonus: 0.4 },
        ],
      },
    ],
  },

  {
    id: "global-disarmament",
    name: "Global Nuclear Disarmament Treaty",
    shortName: "Disarmament",
    color: "hsl(140, 90%, 55%)",
    icon: "Shield",
    category: "political",
    theory:
      "What if every nuclear-armed state signed a verified disarmament treaty by 2028, redirecting the $2.2 trillion annual global military budget entirely to human development?",
    detail:
      "The 'Peace Dividend' channeled into the World Game framework. Education, healthcare, food distribution, and clean water infrastructure receive a massive simultaneous funding increase. Fuller argued this single shift could solve most global problems within a generation.",
    allocationShift: {
      militaryDisarmament: 80,
      education: 35,
      healthcare: 30,
      foodDistribution: 28,
      waterInfrastructure: 22,
    },
    breakthroughs: [
      {
        year: 2028,
        label: "UN Global Disarmament Treaty ratified",
        shortLabel: "TREATY SIGNED",
        effects: [
          { vital: "biodiversity", instantBoost: 8, ongoingBonus: 0.8 },
          { vital: "health", instantBoost: 5, ongoingBonus: 0.6 },
          { vital: "education", instantBoost: 5, ongoingBonus: 0.7 },
        ],
      },
      {
        year: 2033,
        label: "Peace dividend fully redirected to development",
        shortLabel: "PEACE DIVIDEND",
        effects: [
          { vital: "food", instantBoost: 10, ongoingBonus: 1.0 },
          { vital: "water", instantBoost: 10, ongoingBonus: 0.9 },
          { vital: "health", instantBoost: 8, ongoingBonus: 0.8 },
          { vital: "education", instantBoost: 8, ongoingBonus: 0.9 },
        ],
      },
    ],
  },

  {
    id: "vertical-farming",
    name: "Global Vertical Farming Revolution",
    shortName: "Vertical Farms",
    color: "hsl(100, 85%, 55%)",
    icon: "Wheat",
    category: "food",
    theory:
      "What if LED-lit, AI-optimized vertical farms — using 95% less water and zero pesticides — replace 40% of conventional agriculture by 2036?",
    detail:
      "Climate-controlled vertical farms produce year-round harvests independent of weather, soil, or season. Food production moves indoors in dense urban centers, eliminating freight costs and spoilage. Farmland rewilded at scale restores biodiversity.",
    allocationShift: {
      foodDistribution: 40,
      waterInfrastructure: 20,
      researchAndDev: 30,
    },
    breakthroughs: [
      {
        year: 2030,
        label: "Vertical farm cost parity with conventional agriculture",
        shortLabel: "COST PARITY",
        effects: [
          { vital: "food", instantBoost: 8, ongoingBonus: 1.2 },
          { vital: "water", instantBoost: 5, ongoingBonus: 0.5 },
        ],
      },
      {
        year: 2036,
        label: "40% of global food from vertical farms",
        shortLabel: "40% VERTICAL",
        effects: [
          { vital: "food", instantBoost: 15, ongoingBonus: 2.0 },
          { vital: "water", instantBoost: 8, ongoingBonus: 0.8 },
          { vital: "biodiversity", instantBoost: 10, ongoingBonus: 1.2 },
        ],
      },
      {
        year: 2043,
        label: "Global food security achieved; farmland rewilded",
        shortLabel: "FOOD SECURITY",
        effects: [
          { vital: "food", instantBoost: 10, ongoingBonus: 1.0 },
          { vital: "biodiversity", instantBoost: 12, ongoingBonus: 1.5 },
        ],
      },
    ],
  },

  {
    id: "universal-connectivity",
    name: "Universal Internet Access",
    shortName: "Global Internet",
    color: "hsl(270, 80%, 65%)",
    icon: "Wifi",
    category: "education",
    theory:
      "What if low-earth-orbit satellite constellations provide free, high-speed internet to every human on Earth by 2029 — unlocking education, telemedicine, and economic opportunity for 3 billion offline people?",
    detail:
      "The 'knowledge dividend' — every student gains access to MIT OpenCourseWare, Khan Academy, and telemedicine. Remote doctors can diagnose via video. Subsistence farmers can access precision agriculture guidance. The synergy effects span every vital sign.",
    allocationShift: {
      education: 38,
      healthcare: 20,
      researchAndDev: 25,
    },
    breakthroughs: [
      {
        year: 2029,
        label: "Global satellite internet reaches 100% coverage",
        shortLabel: "GLOBAL COVERAGE",
        effects: [
          { vital: "education", instantBoost: 12, ongoingBonus: 1.8 },
          { vital: "health", instantBoost: 6, ongoingBonus: 0.7 },
        ],
      },
      {
        year: 2035,
        label: "Digital education transforms global literacy",
        shortLabel: "LITERACY SURGE",
        effects: [
          { vital: "education", instantBoost: 10, ongoingBonus: 1.5 },
          { vital: "food", instantBoost: 5, ongoingBonus: 0.5 },
          { vital: "health", instantBoost: 5, ongoingBonus: 0.5 },
        ],
      },
    ],
  },

  {
    id: "ocean-desalination",
    name: "Planetary Desalination Network",
    shortName: "Desalination",
    color: "hsl(210, 95%, 65%)",
    icon: "Droplets",
    category: "water",
    theory:
      "What if solar-powered mega-desalination plants on every coastline — combined with atmospheric water harvesting in inland regions — make clean water scarcity obsolete by 2034?",
    detail:
      "Next-generation graphene membranes reduce desalination energy costs by 80%. Combined with atmospheric water harvesters that extract up to 300 liters/day in arid regions, water scarcity becomes a solvable engineering problem rather than a political one.",
    allocationShift: {
      waterInfrastructure: 50,
      renewableEnergy: 30,
      researchAndDev: 25,
    },
    breakthroughs: [
      {
        year: 2030,
        label: "Next-gen graphene desalination membranes deployed",
        shortLabel: "GRAPHENE MEMBRANES",
        effects: [
          { vital: "water", instantBoost: 10, ongoingBonus: 1.5 },
          { vital: "food", instantBoost: 4, ongoingBonus: 0.4 },
        ],
      },
      {
        year: 2034,
        label: "Planetary desalination and water harvesting network complete",
        shortLabel: "WATER NETWORK",
        effects: [
          { vital: "water", instantBoost: 18, ongoingBonus: 2.0 },
          { vital: "food", instantBoost: 8, ongoingBonus: 0.8 },
          { vital: "health", instantBoost: 7, ongoingBonus: 0.6 },
          { vital: "biodiversity", instantBoost: 5, ongoingBonus: 0.4 },
        ],
      },
    ],
  },

  {
    id: "pandemic-prevention",
    name: "Global Pandemic Prevention System",
    shortName: "Pandemic Defense",
    color: "hsl(0, 80%, 65%)",
    icon: "Heart",
    category: "health",
    theory:
      "What if a real-time global biosurveillance network with mRNA vaccine factories in every region can neutralize any emerging pathogen within 60 days of detection — permanently ending pandemic risk?",
    detail:
      "AI-powered pathogen detection sensors in 10,000 locations worldwide feed a predictive model. Regional mRNA vaccine factories can produce 50 million doses in 30 days. The economic cost of pandemics — $10–16 trillion per event — is eliminated.",
    allocationShift: {
      healthcare: 40,
      researchAndDev: 30,
      education: 15,
    },
    breakthroughs: [
      {
        year: 2028,
        label: "Global biosurveillance network operational",
        shortLabel: "BIOSURVEILLANCE",
        effects: [
          { vital: "health", instantBoost: 8, ongoingBonus: 1.0 },
        ],
      },
      {
        year: 2032,
        label: "Regional mRNA factories + 60-day pandemic shield",
        shortLabel: "PANDEMIC SHIELD",
        effects: [
          { vital: "health", instantBoost: 14, ongoingBonus: 1.8 },
          { vital: "food", instantBoost: 4, ongoingBonus: 0.3 },
          { vital: "education", instantBoost: 4, ongoingBonus: 0.3 },
        ],
      },
    ],
  },
];

// ── SIMULATION WITH BREAKTHROUGHS ────────────────────────────────────────────

export interface ScenarioTimeline {
  scenarioId: string;
  color: string;
  name: string;
  years: SimulationYear[];
}

/**
 * Run a simulation for a scenario definition on top of the base simulation.
 * Applies instant boosts and ongoing growth bonuses from breakthroughs.
 */
export function runScenarioSimulation(
  scenario: ScenarioDefinition,
  baseTimeline: SimulationYear[],
  startYear = 2026,
  endYear = 2050
): SimulationYear[] {
  const results: SimulationYear[] = [];
  // Track accumulated boosts per vital per year
  const accBoosts: Partial<Record<keyof VitalSigns, number>> = {};
  const ongoingBonus: Partial<Record<keyof VitalSigns, number>> = {};

  for (let yi = 0; yi < baseTimeline.length; yi++) {
    const base = baseTimeline[yi];
    const year = base.year;

    // Apply any breakthroughs that fire this year
    for (const bt of scenario.breakthroughs) {
      if (bt.year === year) {
        for (const effect of bt.effects) {
          accBoosts[effect.vital] = (accBoosts[effect.vital] || 0) + effect.instantBoost;
          ongoingBonus[effect.vital] = (ongoingBonus[effect.vital] || 0) + effect.ongoingBonus;
        }
      }
    }

    // Apply ongoing bonus growth accumulated from previous years
    const dt = year - Math.min(...scenario.breakthroughs.map((b) => b.year).filter((y) => y <= year), year);

    const adjustedVitals = { ...base.vitals };
    const vitKeys: (keyof VitalSigns)[] = ["energy", "food", "water", "education", "health", "biodiversity"];

    for (const vital of vitKeys) {
      const boost = accBoosts[vital] || 0;
      const growth = ongoingBonus[vital] || 0;
      // The ongoing bonus compounds from each breakthrough year
      let totalOngoing = 0;
      for (const bt of scenario.breakthroughs) {
        if (bt.year <= year) {
          const yearsActive = year - bt.year;
          for (const effect of bt.effects) {
            if (effect.vital === vital) {
              totalOngoing += effect.ongoingBonus * yearsActive * 0.5;
            }
          }
        }
      }
      adjustedVitals[vital] = Math.min(100, Math.max(0, base.vitals[vital] + boost + totalOngoing));
    }

    // Synergy cascades from improved vitals (Fuller's synergy principle)
    // Education boosts → health and food
    const eduGain = adjustedVitals.education - base.vitals.education;
    if (eduGain > 0) {
      adjustedVitals.health = Math.min(100, adjustedVitals.health + eduGain * 0.15);
      adjustedVitals.food = Math.min(100, adjustedVitals.food + eduGain * 0.08);
    }
    // Energy gain → water and biodiversity
    const energyGain = adjustedVitals.energy - base.vitals.energy;
    if (energyGain > 0) {
      adjustedVitals.water = Math.min(100, adjustedVitals.water + energyGain * 0.06);
      adjustedVitals.biodiversity = Math.min(100, adjustedVitals.biodiversity + energyGain * 0.04);
    }

    // Recompute CO₂ (energy-driven)
    const energyImprovement = adjustedVitals.energy - BASE_VITALS_2026.energy;
    const co2 = Math.max(280, 424 - energyImprovement * 0.9 * ((year - startYear) * 0.08));

    // Recompute HDI
    const hdi = Math.min(1, 0.74
      + (adjustedVitals.health - BASE_VITALS_2026.health) * 0.002
      + (adjustedVitals.education - BASE_VITALS_2026.education) * 0.003
      + (adjustedVitals.food - BASE_VITALS_2026.food) * 0.001
      + (adjustedVitals.water - BASE_VITALS_2026.water) * 0.001
    );

    const ephemeralScore = Math.min(1,
      base.ephemeralScore + (energyGain / 100) * 0.2 + (eduGain / 100) * 0.1
    );

    results.push({
      ...base,
      vitals: adjustedVitals,
      co2ppm: co2,
      humanDevelopmentIndex: hdi,
      ephemeralScore,
    });
  }

  return results;
}

// ── CUSTOM SCENARIO ──────────────────────────────────────────────────────────

export interface CustomBreakthrough {
  id: string;
  year: number;
  label: string;
  targetVital: keyof VitalSigns;
  instantBoost: number;   // 0–50
  ongoingBonus: number;   // 0–5
}

export const BLANK_CUSTOM_BREAKTHROUGH: CustomBreakthrough = {
  id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
  year: 2030,
  label: "",
  targetVital: "energy",
  instantBoost: 10,
  ongoingBonus: 1,
};
