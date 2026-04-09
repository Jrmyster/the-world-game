/**
 * translations.js
 * Central UI string dictionary for the World Game.
 * Keys map to { en, km, fr, de } locale objects.
 * Usage:  ui("key", language)   — always returns a string
 */

export const uiStrings = {

  /* ── Vital Sign Names ─────────────────────────────────────────────────── */
  clean_energy:    { en: "CLEAN ENERGY",        km: "ថាមពលស្អាត",          fr: "ÉNERGIE PROPRE",         de: "SAUBERE ENERGIE" },
  food_security:   { en: "FOOD SECURITY",        km: "សន្តិសុខស្បៀង",       fr: "SÉCURITÉ ALIMENTAIRE",   de: "ERNÄHRUNGSSICHERHEIT" },
  clean_water:     { en: "CLEAN WATER",          km: "ទឹកស្អាត",             fr: "EAU PROPRE",             de: "SAUBERES WASSER" },
  education:       { en: "EDUCATION",            km: "ការអប់រំ",              fr: "ÉDUCATION",              de: "BILDUNG" },
  global_health:   { en: "GLOBAL HEALTH",        km: "សុខភាពសកល",           fr: "SANTÉ MONDIALE",         de: "GLOBALE GESUNDHEIT" },
  biodiversity:    { en: "BIODIVERSITY",         km: "ជីវចម្រុះ",             fr: "BIODIVERSITÉ",           de: "BIODIVERSITÄT" },

  /* ── Vital Sign Sub-labels (units) ────────────────────────────────────── */
  of_needs:        { en: "% OF NEEDS",           km: "% នៃតម្រូវការ",        fr: "% DES BESOINS",          de: "% DES BEDARFS" },
  pop_fed:         { en: "% POP. FED",           km: "% ប្រជាជន",             fr: "% POP. NOURRIE",         de: "% BEVÖLK. ERNÄHRT" },
  pct_access:      { en: "% ACCESS",             km: "% ការចូលប្រើ",          fr: "% D'ACCÈS",              de: "% ZUGANG" },
  pct_literate:    { en: "% LITERATE",           km: "% អ្នកចេះអក្សរ",       fr: "% ALPHABÉTISÉ",          de: "% ALPHABETISIERT" },
  hdi_health:      { en: "HDI HEALTH",           km: "សន្ទស្សន៍ HDI",        fr: "SANTÉ IDH",              de: "HDI GESUNDHEIT" },
  ecosystem:       { en: "ECOSYSTEM INDEX",      km: "សន្ទស្សន៍បរិស្ថាន",    fr: "INDICE ÉCOSYSTÈME",      de: "ÖKOSYSTEM-INDEX" },

  /* ── VitalSignsPanel UI ────────────────────────────────────────────────── */
  global_vital_signs:   { en: "GLOBAL VITAL SIGNS",    km: "សញ្ញាសំខាន់សកល",       fr: "SIGNES VITAUX MONDIAUX",   de: "GLOBALE VITALDATEN" },
  spaceship_earth:      { en: "SPACESHIP EARTH",        km: "យានអវកាសផែនដី",        fr: "VAISSEAU TERRE",           de: "RAUMSCHIFF ERDE" },
  overall:              { en: "OVERALL",                km: "សរុប",                  fr: "GLOBAL",                   de: "GESAMT" },
  base:                 { en: "BASE",                   km: "មូលដ្ឋាន",               fr: "BASE",                     de: "BASIS" },
  population_met:       { en: "POPULATION MET",         km: "ប្រជាជនដែលទទួលបាន",    fr: "POP. COUVERTE",            de: "BEVÖLKERUNG GEDECKT" },
  unmet_needs:          { en: "UNMET NEEDS",            km: "តម្រូវការមិនបានបំពេញ",  fr: "BESOINS NON COUVERTS",     de: "UNGEDECKTER BEDARF" },

  /* ── Section Headers ──────────────────────────────────────────────────── */
  planetary_vital_signs: { en: "PLANETARY VITAL SIGNS", km: "សញ្ញាសំខាន់នៃបរិស្ថាន", fr: "SIGNES VITAUX PLANÉTAIRES", de: "PLANETARE VITALZEICHEN" },

  /* ── GaugeCard footer ──────────────────────────────────────────────────── */
  critical:   { en: "CRITICAL",   km: "វិបត្តិ",   fr: "CRITIQUE",    de: "KRITISCH" },
  target:     { en: "TARGET",     km: "គោលដៅ",     fr: "OBJECTIF",    de: "ZIEL" },
  pts:        { en: "pts",        km: "ពិន្ទុ",     fr: "pts",         de: "Pkt" },
  year_label: { en: "YEAR",       km: "ឆ្នាំ",      fr: "ANNÉE",       de: "JAHR" },

  /* ── Resource Allocator panel ─────────────────────────────────────────── */
  resource_allocation:    { en: "RESOURCE ALLOCATION",    km: "ការបែងចែកធនធាន",          fr: "ALLOCATION DES RESSOURCES",        de: "RESSOURCENZUWEISUNG" },
  design_science_engine:  { en: "DESIGN SCIENCE ENGINE",  km: "ម៉ាស៊ីនវិទ្យាសាស្ត្ររចនា", fr: "MOTEUR DE SCIENCE DE CONCEPTION",  de: "DESIGN-WISSENSCHAFTS-ENGINE" },
  budget:                 { en: "BUDGET",                  km: "ថវិការ",                   fr: "BUDGET",                           de: "BUDGET" },
  simulation_running:     { en: "SIMULATION RUNNING — PAUSE TO ADJUST", km: "ការក្លែងបន្លំដំណើរការ — ផ្អាកដើម្បីកែ", fr: "SIMULATION EN COURS — PAUSEZ POUR AJUSTER", de: "SIMULATION LÄUFT — PAUSIEREN ZUM ANPASSEN" },
  fuller_principle:       { en: "FULLER PRINCIPLE",        km: "គោលការណ៍ Fuller",         fr: "PRINCIPE FULLER",                  de: "FULLER-PRINZIP" },
  mult_badge:             { en: "MULT",                    km: "ចំណែក",                   fr: "MULT",                             de: "MULT" },

  /* ── Slider labels ────────────────────────────────────────────────────── */
  renewable_energy:       { en: "Renewable Energy",        km: "ថាមពលកកើតឡើងវិញ",        fr: "Énergie renouvelable",             de: "Erneuerbare Energie" },
  food_distribution:      { en: "Food Distribution",       km: "ការចែកចាយអាហារ",          fr: "Distribution alimentaire",         de: "Lebensmittelverteilung" },
  water_infrastructure:   { en: "Water Infrastructure",    km: "ហេដ្ឋារចនាសម្ព័ន្ធទឹក",   fr: "Infrastructure hydraulique",       de: "Wasserinfrastruktur" },
  education_slider:       { en: "Education",               km: "ការអប់រំ",                 fr: "Éducation",                        de: "Bildung" },
  healthcare:             { en: "Healthcare",              km: "សុខាភិបាល",                fr: "Soins de santé",                   de: "Gesundheitspflege" },
  disarmament_fund:       { en: "Disarmament Fund",        km: "មូលនិធិរំសាយអាវុធ",       fr: "Fonds de désarmement",             de: "Abrüstungsfonds" },
  rd_ephemeralization:    { en: "R&D / Ephemeralization",  km: "ស.ស / ការប្រើប្រាស់ល្អ",  fr: "R&D / Éphéméralisation",           de: "F&E / Ephemeralisierung" },

  /* ── Slider synergy lines ─────────────────────────────────────────────── */
  syn_energy:   { en: "↑ Water access, ↓ CO₂, ↑ Biodiversity", km: "↑ ទឹក, ↓ CO₂, ↑ ជីវចម្រុះ",   fr: "↑ Eau, ↓ CO₂, ↑ Biodiversité",   de: "↑ Wasser, ↓ CO₂, ↑ Biodiversität" },
  syn_food:     { en: "↑ Health, ↑ Education outcomes",          km: "↑ សុខភាព, ↑ ការអប់រំ",          fr: "↑ Santé, ↑ Résultats éducatifs",  de: "↑ Gesundheit, ↑ Bildung" },
  syn_water:    { en: "↑ Health, ↑ Food security",               km: "↑ សុខភាព, ↑ ស្បៀង",             fr: "↑ Santé, ↑ Sécurité alimentaire", de: "↑ Gesundheit, ↑ Nahrungssicherheit" },
  syn_edu:      { en: "↑ Birth rates stabilize, ↑ Efficiency",   km: "↑ ចំនួនកំណើតស្ថិតថេរ, ↑ ប្រសិទ្ធភាព", fr: "↑ Natalité stabilisée, ↑ Efficacité", de: "↑ Geburtenrate stabil, ↑ Effizienz" },
  syn_health:   { en: "↑ Productivity, ↑ Education capacity",    km: "↑ ផលិតភាព, ↑ សមត្ថភាពការអប់រំ",  fr: "↑ Productivité, ↑ Capacité éduc.", de: "↑ Produktivität, ↑ Bildungskapazität" },
  syn_disarm:   { en: "↑ All sectors, ↑ Biodiversity",           km: "↑ គ្រប់វិស័យ, ↑ ជីវចម្រុះ",      fr: "↑ Tous secteurs, ↑ Biodiversité",  de: "↑ Alle Sektoren, ↑ Biodiversität" },
  syn_rd:       { en: "✕ Multiplier on all other investments",    km: "✕ ចំណែកទៅលើការវិនិយោគទាំងអស់",  fr: "✕ Multiplicateur sur tout invest.", de: "✕ Multiplikator auf alle Investitionen" },

  /* ── Fuller quote ─────────────────────────────────────────────────────── */
  fuller_quote: {
    en: '"We are called to be architects of the future, not its victims."',
    km: '"យើងត្រូវបានអំពាវនាវឱ្យក្លាយជាស្ថបតិករនៃអនាគត មិនមែនជាជនរងគ្រោះរបស់វាទេ។"',
    fr: '"Nous sommes appelés à être les architectes de l\'avenir, pas ses victimes."',
    de: '"Wir sind berufen, Architekten der Zukunft zu sein, nicht ihre Opfer."',
  },

  /* ── Tab navigation ────────────────────────────────────────────────────── */
  vital_trends:    { en: "VITAL TRENDS",     km: "និន្នាការសំខាន់ៗ",            fr: "TENDANCES VITALES",                de: "VITALE TRENDS" },
  energy_economics:{ en: "ENERGY ECONOMICS", km: "សេដ្ឋកិច្ចថាមពល",             fr: "ÉCONOMIE DE L'ÉNERGIE",            de: "ENERGIEWIRTSCHAFT" },
  synergy_engine:  { en: "SYNERGY ENGINE",   km: "ម៉ាស៊ីនសមកាលកម្ម",           fr: "MOTEUR DE SYNERGIE",               de: "SYNERGIE-ENGINE" },
  research_lab:    { en: "RESEARCH LAB",     km: "មន្ទីរពិសោធន៍ស្រាវជ្រាវ",    fr: "LABORATOIRE DE RECHERCHE",         de: "FORSCHUNGSLABOR" },
  ephemeralization:{ en: "EPHEMERALIZATION", km: "អេហ្វីមេរ៉ាល់ឡាយហ្សេសិន",   fr: "ÉPHÉMÉRALISATION",                 de: "EPHEMERALISIERUNG" },

  /* ── TrendsEngine UI ────────────────────────────────────────────────────── */
  trends_engine:          { en: "TRENDS ENGINE",              km: "ម៉ាស៊ីននិន្នាការ",          fr: "MOTEUR DE TENDANCES",             de: "TREND-ENGINE" },
  simulation_period:      { en: "SIMULATION 2026–2050",       km: "ការក្លែងបន្លំ ២០២៦–២០៥០",   fr: "SIMULATION 2026–2050",            de: "SIMULATION 2026–2050" },
  scenario_active:        { en: "SCENARIO COMPARISON ACTIVE", km: "ការប្រៀបធៀបសេណារីយ៉ូ",      fr: "COMPARAISON DE SCÉNARIOS ACTIVE", de: "SZENARIOVERGLEICH AKTIV" },
  all_vitals:             { en: "ALL",                        km: "ទាំងអស់",                   fr: "TOUT",                            de: "ALLE" },
  vital_signs_chart:      { en: "VITAL SIGNS (% scale)",      km: "សញ្ញាសំខាន់ (ជ្រើស%)",     fr: "SIGNES VITAUX (% échelle)",       de: "VITALZEICHEN (% Skala)" },
  dashed_scenario:        { en: "DASHED = SCENARIO TRAJECTORIES", km: "ដាច់ = ផ្លូវសេណារីយ៉ូ", fr: "TIRETS = TRAJECTOIRES SCÉNARIO",  de: "GESTRICHELT = SZENARIOTRAJEKTORIEN" },
  breakthrough_timeline:  { en: "BREAKTHROUGH TIMELINE",      km: "ការរកឃើញ",                 fr: "CHRONOLOGIE DES PERCÉES",         de: "DURCHBRUCH-ZEITLINIE" },
  co2_hdi_trend:          { en: "CO₂ + HDI TREND",           km: "CO₂ + HDI",                 fr: "CO₂ + TENDANCE HDI",              de: "CO₂ + HDI-TREND" },
  ephemeral_label:        { en: "EPHEMERAL",                  km: "ប្រើប្រាស់ល្អ",             fr: "ÉPHÉMÈRE",                        de: "EPHEMERAL" },
  custom_theory:          { en: "Custom Theory",              km: "ទ្រឹស្ដីផ្ទាល់",            fr: "Théorie personnalisée",            de: "Benutzerdefinierte Theorie" },
  year_chart:             { en: "YEAR",                       km: "ឆ្នាំ",                     fr: "ANNÉE",                           de: "JAHR" },

  /* ── TrendsEngine vital-filter pill labels ────────────────────────────── */
  vital_energy:      { en: "Energy",       km: "ថាមពល",     fr: "Énergie",       de: "Energie" },
  vital_food:        { en: "Food",         km: "អាហារ",     fr: "Alimentation",  de: "Nahrung" },
  vital_water:       { en: "Water",        km: "ទឹក",       fr: "Eau",           de: "Wasser" },
  vital_education:   { en: "Education",    km: "ការអប់រំ",  fr: "Éducation",     de: "Bildung" },
  vital_health:      { en: "Health",       km: "សុខភាព",    fr: "Santé",         de: "Gesundheit" },
  vital_biodiversity:{ en: "Biodiversity", km: "ជីវចម្រុះ", fr: "Biodiversité",  de: "Biodiversität" },
};

/**
 * Convenience helper — always returns a string.
 * Falls back: requested lang → English → key itself.
 *
 * @param {string} key   - key from uiStrings
 * @param {string} [lang] - 'en' | 'km' | 'fr' | 'de'
 */
export function ui(key, lang = "en") {
  const entry = uiStrings[key];
  if (!entry) return key;
  return entry[lang] ?? entry.en ?? key;
}
