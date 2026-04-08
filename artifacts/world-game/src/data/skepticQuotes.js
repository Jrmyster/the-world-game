/**
 * skepticQuotes.js
 * Reality-check challenges for "The Skeptic" advisor.
 * Every entry is bilingual { en, km }.
 */

/**
 * Per-revolution challenges shown when a discovery is made or debated.
 */
export const REVOLUTION_CHALLENGES = {
  reflective_cooling_paint: {
    headline: {
      en: "Who Pays for the Paint?",
      km: "តើអ្នកណាបង់ថ្លៃថ្នាំ?",
    },
    challenge: {
      en: "Reflective paint sounds elegant — but rural provinces need labour, transport, and local contractors. Supply chains for specialist coatings barely reach Phnom Penh, let alone remote villages. Who funds the last mile?",
      km: "ថ្នាំឆ្លុះស្តាប់ទៅល្អ — ប៉ុន្តែខេត្តជនបទត្រូវការកម្លាំងពលកម្ម ការដឹកជញ្ជូន និងអ្នកម៉ៅការក្នុងស្រុក។ ខ្សែច្រវ៉ាក់ផ្គត់ផ្គង់ ដល់ភ្នំពេញហើយ ចុះភូមិឆ្ងាយ? តើអ្នកណាផ្គត់ផ្គង់ទីចុងក្រោយ?",
    },
    inertia_source: {
      en: "Import dependency, rural logistics gap, no local manufacturing",
      km: "ការពឹងផ្អែកលើការនាំចូល គម្លាតចរន្តជនបទ គ្មានការផលិតក្នុងស្រុក",
    },
  },
  global_energy_grid: {
    headline: {
      en: "Nations Don't Share Power",
      km: "ប្រទេសមិនចែករំលែកថាមពល",
    },
    challenge: {
      en: "A global grid requires sovereign governments to hand physical infrastructure to an international body. Energy is geopolitical leverage — no government gives that up easily. The ASEAN power grid has been 'in progress' for 30 years.",
      km: "បណ្ដាញថាមពលពិភពលោក ទាមទារឱ្យរដ្ឋាភិបាលធ្វើសន្ទស្សន៍ហេដ្ឋារចនាសម្ព័ន្ធដល់ស្ថាប័នអន្តរជាតិ។ ថាមពលជាអំណាចភូមិសាស្ត្រ — គ្មានរដ្ឋាភិបាលណាក្រលែងវាបានយ៉ាងងាយ។",
    },
    inertia_source: {
      en: "Sovereignty conflicts, geopolitical energy leverage, treaty delays",
      km: "ជម្លោះអធិបតេយ្យ ការជ្រុងជ្រោយថាមពលភូមិសាស្ត្រ ការពន្យារពេលសន្ធិសញ្ញា",
    },
  },
  bilingual_health_literacy_app: {
    headline: {
      en: "Apps Don't Reach the Poorest",
      km: "កម្មវិធីមិនទៅដល់អ្នកក្រ",
    },
    challenge: {
      en: "A health literacy app assumes smartphone ownership, reliable internet, and digital literacy. In Cambodia's most vulnerable communities, none of those exist. Teachers need tablets; tablets need electricity; electricity needs infrastructure. The app solves the easy part last.",
      km: "កម្មវិធីការអប់រំសុខភាព ត្រូវការទូរស័ព្ទ អ៊ីនធឺណិតគ្រប់គ្រាន់ និងចំណេះដឹងឌីជីថល។ នៅក្នុងសហគមន៍ងាយរងគ្រោះបំផុតរបស់កម្ពុជា គ្មានអ្វីក្នុងចំណោមនោះ។",
    },
    inertia_source: {
      en: "Digital divide, device cost, last-mile connectivity gap",
      km: "គម្លាតឌីជីថល ថ្លៃឧបករណ៍ គម្លាតការតភ្ជាប់ចុងក្រោយ",
    },
  },
  agri_ephemeralization: {
    headline: {
      en: "Farmers Trust Soil, Not Sensors",
      km: "កសិករជឿដី មិនជឿឧបករណ៍",
    },
    challenge: {
      en: "Vertical farming requires capital investment that smallholder Cambodian farmers simply don't have. It also demands consistent electricity — a luxury in many rural areas. Culturally, generations of rice farmers will not abandon land-based cultivation for a warehouse system overnight.",
      km: "ការដាំដំណាំបញ្ឈរ ត្រូវការការវិនិយោគដើមទុនដែលកសិករខ្នាតតូចកម្ពុជាគ្មានសោះ។ វាក៏ត្រូវការអគ្គិសនីស្ថិតស្ថេរ — ដែលជាការ贅奢ในjungle ជនបទ។",
    },
    inertia_source: {
      en: "Capital barrier, cultural resistance, rural electricity unreliability",
      km: "របាំងដើមទុន ការប្រឆាំងវប្បធម៌ ភាពមិនអាចទុកចិត្តអគ្គិសនីជនបទ",
    },
  },
  open_source_medical_protocols: {
    headline: {
      en: "Free Protocols Need Trained Practitioners",
      km: "ពិធីការឥតគិតថ្លៃ ត្រូវការអ្នកអនុវត្ត",
    },
    challenge: {
      en: "Open-source protocols are only as good as the clinicians who use them. Cambodia has a severe shortage of doctors — one per 1,500 people in rural areas. Publishing a protocol online does nothing for a village with no health worker. Training takes years; your simulation skips that.",
      km: "ពិធីការប្រភពបើកចំហ ល្អដូចអ្នកគ្លីនិចដែលប្រើវា។ កម្ពុជាខ្វះខាតវេជ្ជបណ្ឌិតធ្ងន់ធ្ងរ — ម្នាក់ក្នុង ១,៥០០ នាក់ ក្នុងតំបន់ជនបទ។",
    },
    inertia_source: {
      en: "Healthcare worker shortage, training pipeline lag, rural access",
      km: "ការខ្វះខាតបុគ្គលិកសុខាភិបាល ការពន្យារពេលបណ្ដុះបណ្ដាល ការទទួលជនបទ",
    },
  },
  living_building_standard: {
    headline: {
      en: "Net-Zero Buildings Cost 40% More Upfront",
      km: "អគារ Net-Zero ថ្លៃ ៤០% ជាងលើ",
    },
    challenge: {
      en: "Living Building Standard construction costs 30–50% more than conventional build. Developers need loan guarantees and long payback periods governments rarely offer. And who trains the local construction workforce in passive design in a region where building codes are rarely enforced?",
      km: "ការសាងសង់ Living Building Standard ថ្លៃ ៣០-៥០% ច្រើនជាការសាងសង់ធម្មតា។ អ្នកអភិវឌ្ឍន៍ត្រូវការការធានាប្រាក់កម្ចី និងរយៈពេលសងត្រលប់ដែលរដ្ឋាភិបាលដូចជាមិនផ្ដល់។",
    },
    inertia_source: {
      en: "High upfront cost, no green finance market, enforcement gap",
      km: "ចំណាយខ្ពស់ជាមុន គ្មានទីផ្សារហិរញ្ញវត្ថុបៃតង គម្លាតការអនុវត្ត",
    },
  },
};

/**
 * General "friction" rules that fire based on game state — not tied to specific revolutions.
 */
export const FRICTION_RULES = [
  {
    id: "high_education_bureaucracy",
    condition: (vitals) => vitals.education > 85,
    type: "political",
    headline: {
      en: "Educated Populations Are Harder to Govern",
      km: "ប្រជាជនមានការអប់រំ ដឹងនិងតឹងរ៉ឹងបន្ថែម",
    },
    message: {
      en: "Higher literacy raises awareness — and demands. Citizens start questioning why their energy bill is still high, why the clinic is still understaffed. Political inertia drops, but public expectations rise faster.",
      km: "ការចេះអក្សរខ្ពស់ ជំរុញការយល់ដឹង — និងការទាមទារ។ ពលរដ្ឋចាប់ផ្ដើមសួររកអំពីហេតុថ្លៃអគ្គិសនី ឬមន្ទីរពហុសេវា។",
    },
  },
  {
    id: "low_energy_fossil_lobby",
    condition: (vitals) => vitals.energy < 40,
    type: "economic",
    headline: {
      en: "Fossil Fuel Interests Block Transition",
      km: "ផលប្រយោជន៍ឥន្ធនៈហ្វូស៊ីល ស្ទះការផ្លាស់ប្ដូរ",
    },
    message: {
      en: "At {{energy}}% clean energy, the fossil sector still controls most of the economy. Utility companies lobby against renewables. Subsidies for coal and oil exceed renewable budgets by 4:1 globally.",
      km: "ក្នុង {{energy}}% ថាមពលស្អាត វិស័យហ្វូស៊ីលនៅតែគ្រប់គ្រងភាគច្រើននៃសេដ្ឋកិច្ច។ ក្រុមហ៊ុនឧបករណ៍ ធ្វើលូប្ប្ដូរប្រឆាំងនឹងថាមពលបន្ត។",
    },
  },
  {
    id: "high_discoveries_coordination",
    condition: (_vitals, discoveries) => discoveries.length >= 3,
    type: "coordination",
    headline: {
      en: "Implementation Overload",
      km: "ការអនុវត្តហួសប្រមាណ",
    },
    message: {
      en: "Implementing {{discoveries}} simultaneous revolutions requires coordination across ministries, NGOs, and local governments. In practice, this triggers turf wars, duplicated mandates, and budget fragmentation. Each new initiative adds administrative friction.",
      km: "ការអនុវត្ត {{discoveries}} ការបដិវត្ត ក្នុងពេលតែមួយ ត្រូវការការសម្របសម្រួលជាច្រើន ។ ក្នុងការអនុវត្ត វាបង្ករឱ្យមានការប្រកួតប្រជែង ។",
    },
  },
  {
    id: "time_lag",
    condition: (_vitals, discoveries) => discoveries.length >= 1,
    type: "timing",
    headline: {
      en: "Scientific Reality: Breakthroughs Take Decades",
      km: "ការពិតវិទ្យាសាស្ត្រ: ការរកឃើញត្រូវការទសវត្ស",
    },
    message: {
      en: "The World Game compresses 25 years into minutes. In reality, scaling a new technology from pilot to national deployment takes 10–20 years. Your students need cooling today, not in 2035.",
      km: "World Game បង្ហាប់ ២៥ ឆ្នាំ ក្នុងរយៈពេលប៉ុន្មាននាទី ។ ក្នុងការពិត ការរីកលូតលាស់បច្ចេកវិទ្យាថ្មី ពីអ្នកបំផ្លិចទៅការប្រើប្រាស់ជាតិ ត្រូវការ ១០-២០ ឆ្នាំ ។",
    },
  },
  {
    id: "water_political",
    condition: (vitals) => vitals.water < 70,
    type: "political",
    headline: {
      en: "Water Rights Are Contested Everywhere",
      km: "សិទ្ធិទឹក ជំទាស់គ្រប់ទីកន្លែង",
    },
    message: {
      en: "Clean water access at {{water}}% sounds like an engineering problem. It is actually a legal and political one. Upstream nations control river flows. Local elites control wells. International water treaties take longer to negotiate than the simulation allows.",
      km: "ការទទួលបានទឹកស្អាត {{water}}% ស្ដាប់ទៅជាបញ្ហាវិស្វកម្ម ។ ការពិតគឺជាបញ្ហានីតិ និងនយោបាយ ។ ប្រទេសខ្ពង់ថ្ពាល់ គ្រប់គ្រងបណ្ដោះអាកាសទន្លេ ។",
    },
  },
];

/**
 * Quotes representing political/bureaucratic inertia — used as rotating ambient text.
 */
export const INERTIA_QUOTES = [
  {
    en: "The reasonable man adapts himself to the world; the unreasonable one persists. All progress depends on the unreasonable man.",
    km: "មនុស្សសមហេតុផល សម្របខ្លួនទៅពិភពលោក; អ្នកមិនសមហេតុផល បន្ត។ ការរីកចម្រើនទាំងអស់ ពឹងផ្អែកលើអ្នកមិនសមហេតុផល។",
    attribution: "— George Bernard Shaw",
  },
  {
    en: "The greatest obstacle to discovery is not ignorance — it is the illusion of knowledge.",
    km: "របាំងធំបំផុតចំពោះការរកឃើញ មិនមែនភាពល្ងង់ខ្លៅ — វាជាការបំភ្លាំងនៃចំណេះដឹង។",
    attribution: "— Daniel J. Boorstin",
  },
  {
    en: "Every system is perfectly designed to get the results it gets.",
    km: "ប្រព័ន្ធគ្រប់ ត្រូវបានរចនាដោយល្អឥតខ្ចោះ ដើម្បីទទួលបានលទ្ធផលដែលវាទទួល។",
    attribution: "— W. Edwards Deming",
  },
  {
    en: "Good intentions are not enough. You have to know what you're doing.",
    km: "បំណងល្អ មិនគ្រប់គ្រាន់ ។ អ្នកត្រូវដឹងថាអ្នកកំពុងធ្វើអ្វី ។",
    attribution: "— Margaret Thatcher",
  },
  {
    en: "In theory, theory and practice are the same. In practice, they are not.",
    km: "ក្នុងទ្រឹស្ដី ទ្រឹស្ដី និងការអនុវត្ត ដូចគ្នា ។ ក្នុងការអនុវត្ត វាមិនដូចគ្នា ។",
    attribution: "— Yogi Berra",
  },
];

/**
 * Compute Political Inertia score (0–100, lower is better).
 * Factors: education allocation, literacy vital, bilingual investments, discoveries.
 */
export function computeInertia(vitals, allocation, activeInvestments, discoveredRevolutions) {
  let inertia = 80;

  // Education allocation reduces inertia
  if (allocation?.education) inertia -= allocation.education * 0.25;

  // High literacy vital reduces inertia
  if (vitals?.education > 85) inertia -= 12;
  if (vitals?.education > 92) inertia -= 8;

  // Bilingual literacy investment reduces inertia significantly
  const hasBilingual = activeInvestments?.some((i) => i.definitionId === "bilingual_literacy");
  if (hasBilingual) inertia -= 18;

  // Bilingual health app discovery reduces inertia
  const hasBilingualApp = discoveredRevolutions?.some((d) => d.id === "bilingual_health_literacy_app");
  if (hasBilingualApp) inertia -= 10;

  // Open source R&D investment reduces inertia
  const hasOpenRD = activeInvestments?.some((i) => i.definitionId === "open_source_rd");
  if (hasOpenRD) inertia -= 8;

  return Math.max(5, Math.min(95, Math.round(inertia)));
}
