/**
 * buckyQuotes.js
 * Fuller's philosophies organised by theme for the Bucky Agent advisor.
 * All quotes are authentic or closely paraphrased from Fuller's writings.
 */

export const BUCKY_THEMES = {
  spaceship_earth: [
    "There are no passengers on Spaceship Earth. We are all crew.",
    "We are not going to be able to operate our Spaceship Earth successfully nor for much longer unless we see it as a whole spaceship.",
    "Spaceship Earth was so ingeniously designed that no one has a clue that we are on one.",
  ],
  ephemeralization: [
    "Do more with less until you can do everything with nothing.",
    "Ephemeralization: the ability of technological advancement to do more and more with less and less.",
    "We must do away with the absolutely specious notion that everybody has to earn a living.",
    "The most important fact about Spaceship Earth: an instruction book didn't come with it.",
  ],
  synergetics: [
    "Synergy means behavior of whole systems unpredicted by the behavior of their parts.",
    "Unity is plural and at minimum two.",
    "You never change things by fighting the existing reality. Build a new model that makes the old model obsolete.",
    "The truth is that nature is entirely synergetic.",
  ],
  integrity: [
    "Integrity is the essence of everything successful.",
    "I am a verb, not a noun.",
    "Either war is obsolete or men are.",
    "There is no energy crisis, food crisis, or environmental crisis. There is only a crisis of ignorance.",
  ],
  design_science: [
    "The question is whether it is to be 'utopia or oblivion'. The answer depends on what we choose to do.",
    "We are called to be architects of the future, not its victims.",
    "Design Science is the application of the principles of science to the conscious design of our social and physical environment.",
    "Whether humanity is to continue and comprehensively prosper on Spaceship Earth depends entirely on the integrity of the human individuals.",
  ],
  legacy_thinking: [
    "We are prisoners of our thoughts — unless we choose to think anew.",
    "I'm not trying to counsel any of you to do anything really special except dare to think.",
    "Each one of us can make a difference. Together we make change.",
    "The minute you begin to do what you really want to do, it's really a different kind of life.",
  ],
  resources: [
    "There is no energy crisis. There is only a crisis of ignorance.",
    "Pollution is nothing but resources we're not harvesting.",
    "Nature is not just complicated — it is overwhelmingly complex yet it is governed by very simple principles.",
  ],
};

/**
 * State-triggered advice rules.
 * Each rule returns { message, theme, type } when its condition is met.
 * type: 'warning' | 'opportunity' | 'wisdom' | 'discovery'
 */
export const ADVICE_RULES = [
  {
    id: "low_energy",
    condition: (vitals) => vitals.energy < 40,
    type: "warning",
    headline: "Legacy Energy Thinking Detected",
    message:
      "We are still running on fossil inheritance. Ephemeralization demands we achieve more with less — not simply extract more. Redirect allocations toward renewable infrastructure.",
    cta: "Increase Renewable Energy allocation",
  },
  {
    id: "very_low_energy",
    condition: (vitals) => vitals.energy < 25,
    type: "warning",
    headline: "Critical: Spaceship Earth Running on Fumes",
    message:
      "Only " + "{{energy}}% of energy needs are met by clean sources. We cannot sustain crew welfare on a ship that is burning its own hull.",
    cta: "Urgent: prioritise Energy allocation",
  },
  {
    id: "high_education",
    condition: (vitals) => vitals.education >= 88,
    type: "opportunity",
    headline: "The Mind: Our Ultimate Renewable Resource",
    message:
      "Global literacy has reached {{education}}%. Fuller knew the educated mind compounds. Synergetic multipliers are now 20% more likely to cascade. Invest in Health to unlock the next revolution.",
    cta: "Explore the Synergy Engine",
  },
  {
    id: "low_biodiversity",
    condition: (vitals) => vitals.biodiversity < 45,
    type: "warning",
    headline: "Ecosystem Collapse Warning",
    message:
      "Biodiversity at {{biodiversity}}% signals a failing life-support system. We cannot engineer prosperity on a dead planet. Reduce extraction, restore natural capital.",
    cta: "Reduce resource extraction via Discovery",
  },
  {
    id: "low_water",
    condition: (vitals) => vitals.water < 65,
    type: "warning",
    headline: "Water: The Most Critical Resource",
    message:
      "Only {{water}}% of crew have clean water access. Fuller saw water as infrastructure, not a commodity. No civilisation has ever survived a water crisis by ignoring it.",
    cta: "Increase Water Infrastructure allocation",
  },
  {
    id: "low_health",
    condition: (vitals) => vitals.health < 60,
    type: "warning",
    headline: "Crew Health Is Falling Behind",
    message:
      "A health index of {{health}}% means preventable death is outpacing innovation. Open-source medical protocols can change this at near-zero extraction cost.",
    cta: "Prioritise Healthcare allocation",
  },
  {
    id: "balanced_vitals",
    condition: (vitals) =>
      vitals.energy > 60 &&
      vitals.food > 75 &&
      vitals.water > 75 &&
      vitals.education > 85,
    type: "opportunity",
    headline: "Synergetic Threshold Approaching",
    message:
      "Four vital systems above their threshold. This is the edge of Fuller's 'comprehensive anticipatory design' — where improvements in one system spontaneously amplify all others.",
    cta: "Open the Research Lab — discoveries are within reach",
  },
  {
    id: "high_food",
    condition: (vitals) => vitals.food > 85,
    type: "opportunity",
    headline: "Food Security Achieved — Now Ephemeralize",
    message:
      "Feeding {{food}}% of humanity is a milestone. The next step is Agri-Ephemeralization: grow 10× the food on 10% of the land, freeing resources for education and health.",
    cta: "Unlock Agri-Ephemeralization in the Lab",
  },
  {
    id: "near_perfect",
    condition: (vitals) =>
      vitals.energy > 80 &&
      vitals.biodiversity > 70,
    type: "wisdom",
    headline: "Approaching Fuller's Vision",
    message:
      "High energy and biodiversity together mean the crew is thriving without burning the ship. This is Design Science in practice — not utopia, but engineering.",
    cta: "You are winning the World Game",
  },
];

/**
 * Per-revolution recommendations shown when a discovery is made.
 */
export const REVOLUTION_INSIGHTS = {
  reflective_cooling_paint: {
    headline: "Ephemeralization in Action",
    message:
      "Reflecting 98% of solar radiation using paint — no new power plants, no mining, no grid upgrades. Fuller called this 'doing more with less.' Cooling is now a materials problem, not an energy problem.",
  },
  global_energy_grid: {
    headline: "The World Game Masterstroke",
    message:
      "Fuller's 1969 proposal: a unified global grid so that day-side solar always powers the night-side. No energy is wasted. This is the original World Game solution.",
  },
  bilingual_health_literacy_app: {
    headline: "Knowledge as Infrastructure",
    message:
      "Every health insight available in two languages, offline, everywhere. The mind is the only resource that multiplies when shared. This discovery embodies Fuller's belief in education over extraction.",
  },
  agri_ephemeralization: {
    headline: "10× Output, 10% of the Land",
    message:
      "Fuller's ephemeralization applied to food. Vertical agriculture severs the link between caloric output and land exploitation. 80% less water, 90% less land — same result.",
  },
  open_source_medical_protocols: {
    headline: "WHO-Grade Knowledge, Zero Cost",
    message:
      "Prevention through shared knowledge is the highest-leverage intervention in medicine. Fuller would call this 'anticipatory design' — solving illness before it extracts from the system.",
  },
  living_building_standard: {
    headline: "Buildings That Give More Than They Take",
    message:
      "The ultimate ephemeralization: a building that is a net energy producer, not a consumer. 60% less embodied carbon, 80% less operational energy. The built environment becomes a renewable resource.",
  },
};

/**
 * Random quote picker by theme.
 */
export function getQuote(theme) {
  const pool = BUCKY_THEMES[theme] ?? BUCKY_THEMES.design_science;
  return pool[Math.floor(Math.random() * pool.length)];
}
