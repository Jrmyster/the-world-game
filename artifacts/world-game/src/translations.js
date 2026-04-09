/**
 * translations.js
 * Central UI string dictionary for the World Game.
 * Keys map to { en, km, fr, de } locale objects.
 * Usage: uiStrings.clean_energy[language] ?? uiStrings.clean_energy.en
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
  unmet_needs:          { en: "UNMET NEEDS",             km: "តម្រូវការមិនបានបំពេញ",  fr: "BESOINS NON COUVERTS",     de: "UNGEDECKTER BEDARF" },

  /* ── Section Headers ──────────────────────────────────────────────────── */
  planetary_vital_signs: { en: "PLANETARY VITAL SIGNS", km: "សញ្ញាសំខាន់នៃបរិស្ថាន",  fr: "SIGNES VITAUX PLANÉTAIRES", de: "PLANETARE VITALZEICHEN" },

  /* ── GaugeCard footer ──────────────────────────────────────────────────── */
  critical:   { en: "CRITICAL",   km: "វិបត្តិ",     fr: "CRITIQUE",    de: "KRITISCH" },
  target:     { en: "TARGET",     km: "គោលដៅ",       fr: "OBJECTIF",    de: "ZIEL" },
  pts:        { en: "pts",        km: "ពិន្ទុ",       fr: "pts",         de: "Pkt" },
  year_label: { en: "YEAR",       km: "ឆ្នាំ",        fr: "ANNÉE",       de: "JAHR" },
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
