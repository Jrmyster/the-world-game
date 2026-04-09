export interface VitalSigns {
  energy: number;       // 0-100: % of global energy needs met by clean sources
  food: number;         // 0-100: % of population with adequate calories
  water: number;        // 0-100: % with access to clean water
  education: number;    // 0-100: global literacy/education index
  health: number;       // 0-100: global health index
  biodiversity: number; // 0-100: ecosystem health index
}

export interface ResourceAllocation {
  renewableEnergy: number;    // 0-100: % of energy budget to renewables
  foodDistribution: number;   // 0-100: % of food budget to global distribution
  waterInfrastructure: number; // 0-100
  education: number;           // 0-100
  healthcare: number;          // 0-100
  militaryDisarmament: number; // 0-100: % of military budget redirected
  researchAndDev: number;      // 0-100: % to R&D / ephemeralization
}

export interface SimulationYear {
  year: number;
  vitals: VitalSigns;
  population: number; // billions
  co2ppm: number;
  humanDevelopmentIndex: number; // 0-1
  ephemeralScore: number; // Fuller's "more with less" score
}

export const BASE_VITALS_2026: VitalSigns = {
  energy: 29,
  food: 71,
  water: 74,
  education: 87,
  health: 68,
  biodiversity: 54,
};

export const BASE_ALLOCATION: ResourceAllocation = {
  renewableEnergy: 22,
  foodDistribution: 18,
  waterInfrastructure: 12,
  education: 15,
  healthcare: 14,
  militaryDisarmament: 6,
  researchAndDev: 13,
};

export const BASE_SIMULATION_2026: SimulationYear = {
  year: 2026,
  vitals: BASE_VITALS_2026,
  population: 8.2,
  co2ppm: 424,
  humanDevelopmentIndex: 0.74,
  ephemeralScore: 0.31,
};

export function runSimulation(
  allocation: ResourceAllocation,
  startYear: number,
  endYear: number,
  baselineOverride?: Partial<VitalSigns>
): SimulationYear[] {
  const baseline: VitalSigns = { ...BASE_VITALS_2026, ...baselineOverride };
  const results: SimulationYear[] = [];
  let vitals = { ...baseline };
  let population = 8.2;
  let co2ppm = 424;
  let hdi = 0.74;

  for (let year = startYear; year <= endYear; year++) {
    const dt = year - startYear;

    // Renewable energy: direct effect with synergy from R&D
    const rndBonus = allocation.researchAndDev / 100 * 0.4;
    const energyGrowth = (allocation.renewableEnergy / 100) * (1 + rndBonus) * 2.8;
    vitals.energy = Math.min(100, baseline.energy + energyGrowth * dt * 0.6);

    // Food: direct + education synergy (educated farmers) + water synergy
    const eduFoodSynergy = (vitals.education - baseline.education) * 0.08;
    const waterFoodSynergy = (vitals.water - baseline.water) * 0.06;
    const foodGrowth = (allocation.foodDistribution / 100) * 2.5 + eduFoodSynergy + waterFoodSynergy;
    vitals.food = Math.min(100, baseline.food + foodGrowth * dt * 0.5);

    // Water: direct + energy synergy (desalination etc.)
    const energyWaterSynergy = (vitals.energy - baseline.energy) * 0.05;
    const waterGrowth = (allocation.waterInfrastructure / 100) * 2.2 + energyWaterSynergy;
    vitals.water = Math.min(100, baseline.water + waterGrowth * dt * 0.5);

    // Education: direct + broad synergies
    const eduGrowth = (allocation.education / 100) * 2.0;
    vitals.education = Math.min(100, baseline.education + eduGrowth * dt * 0.4);

    // Health: education + water + food synergies (Fuller synergy principle)
    const healthSynergy =
      (vitals.education - baseline.education) * 0.15 +
      (vitals.water - baseline.water) * 0.12 +
      (vitals.food - baseline.food) * 0.1;
    const healthGrowth = (allocation.healthcare / 100) * 2.3 + healthSynergy * 0.1;
    vitals.health = Math.min(100, baseline.health + healthGrowth * dt * 0.5);

    // Biodiversity: energy transition + disarmament
    const disarmamentBonus = allocation.militaryDisarmament / 100 * 1.5;
    const energyBioBonus = (vitals.energy - baseline.energy) * 0.05;
    const bioGrowth = disarmamentBonus + energyBioBonus;
    vitals.biodiversity = Math.min(
      100,
      Math.max(0, baseline.biodiversity + (bioGrowth - 0.3) * dt * 0.6)
    );

    // Population: inverse correlation with education & health (demographic transition)
    const educationEffect = (vitals.education - baseline.education) * 0.015;
    const healthEffect = (vitals.health - baseline.health) * 0.01;
    const populationGrowthRate = 0.8 - educationEffect - healthEffect;
    population = 8.2 * Math.pow(1 + populationGrowthRate / 100, dt);
    population = Math.max(7.5, Math.min(12, population));

    // CO2: energy transition is the key driver
    const co2Reduction = (vitals.energy - baseline.energy) * 0.8 + disarmamentBonus * 0.5;
    co2ppm = Math.max(280, 424 - co2Reduction * dt * 0.05);

    // HDI: composite of health, education, water, food
    hdi = 0.74 +
      (vitals.health - baseline.health) * 0.002 +
      (vitals.education - baseline.education) * 0.003 +
      (vitals.food - baseline.food) * 0.001 +
      (vitals.water - baseline.water) * 0.001;
    hdi = Math.min(1, Math.max(0, hdi));

    // Ephemeralization score: doing more with less — peaks when energy is clean + R&D high
    const ephemeralScore = Math.min(1,
      (allocation.researchAndDev / 100) * 0.5 +
      (vitals.energy / 100) * 0.3 +
      (vitals.food / population * 8.2) / 100 * 0.2
    );

    results.push({
      year,
      vitals: { ...vitals },
      population,
      co2ppm,
      humanDevelopmentIndex: hdi,
      ephemeralScore,
    });
  }

  return results;
}

export interface RegionData {
  id: string;
  name: string;
  population: number; // millions
  energyAccess: number; // %
  foodSecurity: number; // %
  waterAccess: number; // %
  lat: number;
  lon: number;
}

export const REGIONS: RegionData[] = [
  { id: "na", name: "North America", population: 502, energyAccess: 99, foodSecurity: 95, waterAccess: 98, lat: 40, lon: -100 },
  { id: "sa", name: "South America", population: 440, energyAccess: 87, foodSecurity: 78, waterAccess: 84, lat: -15, lon: -60 },
  { id: "eu", name: "Europe", population: 748, energyAccess: 99, foodSecurity: 97, waterAccess: 99, lat: 54, lon: 15 },
  { id: "af", name: "Africa", population: 1450, energyAccess: 56, foodSecurity: 51, waterAccess: 60, lat: 0, lon: 22 },
  { id: "me", name: "Middle East", population: 370, energyAccess: 91, foodSecurity: 75, waterAccess: 87, lat: 29, lon: 45 },
  { id: "sa2", name: "South Asia", population: 1950, energyAccess: 76, foodSecurity: 64, waterAccess: 71, lat: 20, lon: 77 },
  { id: "ea", name: "East Asia", population: 1680, energyAccess: 96, foodSecurity: 88, waterAccess: 93, lat: 35, lon: 108 },
  { id: "sea", name: "Southeast Asia", population: 680, energyAccess: 89, foodSecurity: 82, waterAccess: 85, lat: 10, lon: 110 },
  { id: "oc", name: "Oceania", population: 44, energyAccess: 99, foodSecurity: 96, waterAccess: 99, lat: -25, lon: 135 },
];

export const FULLER_PRINCIPLES = [
  {
    id: "spaceship-earth",
    title: "Spaceship Earth",
    titleKey: "fp_spaceship_title",
    description: "Earth is a closed system. Every resource used is finite. Design with the whole system in mind.",
    descKey: "fp_spaceship_desc",
    icon: "Globe",
  },
  {
    id: "ephemeralization",
    title: "Ephemeralization",
    titleKey: "fp_ephem_title",
    description: "Do more and more with less and less until eventually doing everything with nothing.",
    descKey: "fp_ephem_desc",
    icon: "Zap",
  },
  {
    id: "synergy",
    title: "Synergy",
    titleKey: "fp_synergy_title",
    description: "The behavior of a whole system unpredicted by any of its parts. Improving education improves health, food security, and energy efficiency.",
    descKey: "fp_synergy_desc",
    icon: "Network",
  },
  {
    id: "design-science",
    title: "Design Science",
    titleKey: "fp_design_title",
    description: "Use design thinking and technology — not politics — to solve global problems. Make the world work for 100% of humanity.",
    descKey: "fp_design_desc",
    icon: "Compass",
  },
];
