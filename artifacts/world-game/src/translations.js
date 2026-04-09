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

  /* ── Vital labels (used by SynergyPanel, ResearchLab, ScenarioBuilder) ── */
  vital_clean_energy:   { en: "Clean Energy",   km: "ថាមពលស្អាត",       fr: "Énergie propre",       de: "Saubere Energie" },
  vital_food_security:  { en: "Food Security",  km: "សន្តិសុខស្បៀង",   fr: "Sécurité alimentaire", de: "Ernährungssicherheit" },
  vital_clean_water:    { en: "Clean Water",    km: "ទឹកស្អាត",          fr: "Eau propre",           de: "Sauberes Wasser" },
  vital_education_long: { en: "Education",      km: "ការអប់រំ",           fr: "Éducation",            de: "Bildung" },
  vital_global_health:  { en: "Global Health",  km: "សុខភាពសកល",        fr: "Santé mondiale",       de: "Globale Gesundheit" },
  vital_biodiversity_l: { en: "Biodiversity",   km: "ជីវចម្រុះ",          fr: "Biodiversité",         de: "Biodiversität" },

  /* ── HUDHeader title + labels ─────────────────────────────────────────── */
  world_game_title: { en: "WORLD GAME",                                  km: "ល្បែងពិភពលោក",                   fr: "JEU MONDIAL",                                    de: "WELTSPIEL" },
  bucky_subtitle:   { en: "BUCKMINSTER FULLER — SPACESHIP EARTH OPS.",   km: "ហ្វូឡ័រ — ប្រតិបត្តិការ",         fr: "BUCKMINSTER FULLER — OPS. VAISSEAU TERRE",       de: "BUCKMINSTER FULLER — RAUMSCHIFF ERDE OPS." },
  sim_year:         { en: "SIM YEAR",                                    km: "ឆ្នាំក្លែងបន្លំ",                  fr: "ANNÉE SIM",                                      de: "SIM-JAHR" },
  population_hud:   { en: "POPULATION",                                  km: "ប្រជាជន",                         fr: "POPULATION",                                     de: "BEVÖLKERUNG" },
  global_hdi:       { en: "GLOBAL HDI",                                  km: "HDI សកល",                         fr: "IDH MONDIAL",                                    de: "GLOBALER HDI" },

  /* ── Map overlay labels ───────────────────────────────────────────────── */
  overlay_terrain:     { en: "TERRAIN",      km: "ភូមិភាគ",       fr: "TERRAIN",         de: "GELÄNDE" },
  overlay_population:  { en: "POPULATION",   km: "ប្រជាជន",       fr: "POPULATION",      de: "BEVÖLKERUNG" },
  overlay_energy:      { en: "ENERGY",       km: "ថាមពល",         fr: "ÉNERGIE",         de: "ENERGIE" },
  overlay_water:       { en: "WATER",        km: "ទឹក",           fr: "EAU",             de: "WASSER" },
  overlay_food:        { en: "FOOD",         km: "អាហារ",         fr: "ALIMENTATION",    de: "NAHRUNG" },
  overlay_temperature: { en: "TEMPERATURE",  km: "សីតុណ្ហភាព",   fr: "TEMPÉRATURE",     de: "TEMPERATUR" },
  overlay_airquality:  { en: "AIR QUALITY",  km: "គុណភាពខ្យល់",  fr: "QUALITÉ DE L'AIR",de: "LUFTQUALITÄT" },

  /* ── Control buttons ─────────────────────────────────────────────────── */
  btn_play:       { en: "PLAY",       km: "ចាក់",             fr: "DÉMARRER",         de: "STARTEN" },
  btn_pause:      { en: "PAUSE",      km: "ផ្អាក",            fr: "PAUSE",            de: "PAUSE" },
  btn_reset:      { en: "RESET",      km: "កំណត់ឡើងវិញ",     fr: "RÉINIT.",          de: "ZURÜCKSETZEN" },
  btn_menu:       { en: "MENU",       km: "ម៉ឺនុយ",           fr: "MENU",             de: "MENÜ" },
  btn_import_csv: { en: "IMPORT CSV", km: "នាំចូល CSV",        fr: "IMPORTER CSV",     de: "CSV IMPORTIEREN" },
  btn_data_loaded:{ en: "DATA LOADED",km: "ទិន្នន័យផ្ទុក",      fr: "DONNÉES CHARGÉES", de: "DATEN GELADEN" },

  /* ── HUD progress bar labels ─────────────────────────────────────────── */
  deadline:            { en: "DEADLINE",                km: "ថ្ងៃកំណត់",                 fr: "ÉCHÉANCE",                   de: "FRIST" },
  years_remaining:     { en: "YEARS REMAINING",         km: "ឆ្នាំដែលនៅ",               fr: "ANNÉES RESTANTES",           de: "JAHRE VERBLEIBEND" },
  year_remaining:      { en: "YEAR REMAINING",          km: "ឆ្នាំដែលនៅ",               fr: "ANNÉE RESTANTE",             de: "JAHR VERBLEIBEND" },
  simulation_complete: { en: "SIMULATION COMPLETE",     km: "ក្លែងបន្លំបានបញ្ចប់",        fr: "SIMULATION TERMINÉE",        de: "SIMULATION ABGESCHLOSSEN" },
  planetary_vitals_avg:{ en: "PLANETARY VITALS AVG",    km: "មធ្យមភាគសញ្ញា",             fr: "MOY. VITAUX PLANÉTAIRES",    de: "VITALWERTE Ø" },
  pct_target:          { en: "/ 95% TARGET",            km: "/ គោលដៅ ៩៥%",              fr: "/ OBJECTIF 95%",             de: "/ ZIEL 95%" },
  win_marker:          { en: "▲ 95% WIN",               km: "▲ ៩៥% ជ័យ",               fr: "▲ 95% VICTOIRE",             de: "▲ 95% SIEG" },

  /* ── WorldGamePage status bar badges ─────────────────────────────────── */
  nasa_live_badge:     { en: "NASA POWER LIVE",         km: "NASA ផ្ទាល់",              fr: "NASA POWER LIVE",            de: "NASA POWER LIVE" },
  api_suffix:          { en: "· API",                   km: "· API",                    fr: "· API",                      de: "· API" },
  fallback_suffix:     { en: "· FALLBACK",              km: "· ទំនាប",                   fr: "· SUBSTITUT",                de: "· FALLBACK" },
  regions_of:          { en: "REGIONS",                 km: "តំបន់",                    fr: "RÉGIONS",                    de: "REGIONEN" },
  data_loaded_badge:   { en: "REAL-WORLD DATA LOADED",  km: "ទិន្នន័យពិតបានផ្ទុក",       fr: "DONNÉES RÉELLES CHARGÉES",   de: "REALDATEN GELADEN" },
  mekong_deepdive:     { en: "MEKONG DEEP-DIVE",        km: "វិភាគស៊ីជម្រៅ",             fr: "PLONGÉE MÉKONG",             de: "MEKONG-ANALYSE" },
  mekong_exit:         { en: "MEKONG — EXIT DEEP-DIVE", km: "មេគង្គ — ចេញ",              fr: "MÉKONG — QUITTER",           de: "MEKONG — BEENDEN" },
  research_lab_badge:  { en: "RESEARCH LAB",            km: "មន្ទីរពិសោធន៍",             fr: "LABORATOIRE",                de: "FORSCHUNGSLABOR" },
  discovered_count:    { en: "DISCOVERED",              km: "រកឃើញ",                   fr: "DÉCOUVERT",                  de: "ENTDECKT" },
  ready_badge:         { en: "READY",                   km: "ត្រៀម",                    fr: "PRÊT",                       de: "BEREIT" },
  synergy_badge:       { en: "SYNERGY ENGINE",          km: "ម៉ាស៊ីនសមកាល",             fr: "MOTEUR DE SYNERGIE",         de: "SYNERGIE-ENGINE" },
  synergy_active:      { en: "SYNERGY",                 km: "សមកាល",                   fr: "SYNERGIE",                   de: "SYNERGIE" },
  active_suffix:       { en: "ACTIVE",                  km: "សកម្ម",                   fr: "ACTIF",                      de: "AKTIV" },
  cascade_badge:       { en: "CASCADE",                 km: "ការជ្រោះ",                 fr: "CASCADE",                    de: "KASKADE" },
  what_if_badge:       { en: "WHAT-IF SCENARIOS",       km: "សេណារីយ៉ូ",               fr: "SCÉNARIOS SI",               de: "WAS-WÄRE-WENN" },
  what_if_active:      { en: "WHAT-IF",                 km: "តើ-បើ",                   fr: "SI",                         de: "WAS-WENN" },

  /* ── GameOverModal ────────────────────────────────────────────────────── */
  victory_title:       { en: "WORLD SUFFICIENCY ACHIEVED",            km: "សម្រេចភាពគ្រប់គ្រាន់",       fr: "SUFFISANCE MONDIALE ATTEINTE",           de: "WELTVERSORGUNG ERREICHT" },
  defeat_title:        { en: "INERTIA PREVAILED",                     km: "ភាពអសកម្មឈ្នះ",              fr: "L'INERTIE A PRÉVALU",                    de: "TRÄGHEIT HAT GESIEGT" },
  sim_year_engine:     { en: "SIMULATION YEAR",                       km: "ឆ្នាំក្លែងបន្លំ",             fr: "ANNÉE DE SIMULATION",                    de: "SIMULATIONSJAHR" },
  world_game_engine:   { en: "WORLD GAME ENGINE",                     km: "ម៉ាស៊ីន",                    fr: "MOTEUR JEU MONDIAL",                     de: "WELTSPIEL-ENGINE" },
  planetary_avg:       { en: "PLANETARY AVG",                         km: "មធ្យមភាគ",                   fr: "MOYENNE PLANÉTAIRE",                     de: "PLANET. DURCHSCHN." },
  final_vitals_report: { en: "FINAL VITAL SIGNS REPORT",              km: "របាយការណ៍ចុងក្រោយ",          fr: "RAPPORT FINAL DES SIGNES VITAUX",         de: "ABSCHLUSSBERICHT VITALZEICHEN" },
  revolutions_deployed:{ en: "DESIGN SCIENCE REVOLUTIONS DEPLOYED",   km: "បដិវត្តដំណើរការ",             fr: "RÉVOLUTIONS SCIENTIFIQUES DÉPLOYÉES",     de: "WISSENSCHAFTSREVOLUTIONEN EINGESETZT" },
  skeptics_verdict:    { en: "THE SKEPTIC'S VERDICT",                 km: "សាលក្រមអ្នករិះគន់",          fr: "LE VERDICT DU SCEPTIQUE",                de: "URTEIL DES SKEPTIKERS" },
  play_again:          { en: "PLAY AGAIN — NEW THEORY",               km: "លេងម្ដងទៀត",                fr: "REJOUER — NOUVELLE THÉORIE",              de: "NOCHMAL — NEUE THEORIE" },
  try_again:           { en: "TRY AGAIN",                             km: "ព្យាយាមម្ដងទៀត",            fr: "RÉESSAYER",                              de: "NOCHMAL VERSUCHEN" },
  above_target:        { en: "% ABOVE TARGET",                        km: "% លើសគោលដៅ",               fr: "% AU-DESSUS OBJECTIF",                   de: "% ÜBER ZIEL" },
  short_of:            { en: "% SHORT",                               km: "% ខ្វះ",                    fr: "% EN DESSOUS",                           de: "% UNTER ZIEL" },

  /* ── SynergyPanel ────────────────────────────────────────────────────── */
  investment_catalog:  { en: "INVESTMENT CATALOG",        km: "បញ្ជីការវិនិយោគ",          fr: "CATALOGUE D'INVESTISSEMENT",       de: "INVESTITIONSKATALOG" },
  programs_active_lbl: { en: "PROGRAMS ACTIVE",           km: "កម្មវិធីសកម្ម",            fr: "PROGRAMMES ACTIFS",               de: "PROGRAMME AKTIV" },
  innovation_budget:   { en: "INNOVATION BUDGET",         km: "ថវិកាច្នៃប្រតិដ្ឋ",         fr: "BUDGET D'INNOVATION",             de: "INNOVATIONSBUDGET" },
  tipping_point:       { en: "TIPPING POINT",             km: "ចំណុចផ្លាស់ប្ដូរ",          fr: "POINT DE BASCULEMENT",            de: "KIPPPUNKT" },
  cascade_active_lbl:  { en: "CASCADE ACTIVE",            km: "ការជ្រោះសកម្ម",            fr: "CASCADE ACTIVE",                  de: "KASKADE AKTIV" },
  effects_timeline:    { en: "EFFECTS TIMELINE",           km: "ពេលវេលាផលប៉ះពាល់",         fr: "CALENDRIER DES EFFETS",           de: "EFFEKTZEITLINIE" },
  cross_sector_combos: { en: "CROSS-SECTOR COMBOS",       km: "ការរួមផ្សំអន្តរវិស័យ",       fr: "COMBINAISONS INTERSECTORIELLES",  de: "SEKTOR-KOMBOS" },
  active_boosts_lbl:   { en: "ACTIVE BOOSTS",             km: "ការជំរុញសកម្ម",            fr: "AMPLIFICATIONS ACTIVES",          de: "AKTIVE VERSTÄRKUNGEN" },
  queued_effects_lbl:  { en: "QUEUED EFFECTS",            km: "ផលប៉ះពាល់រង់ចាំ",           fr: "EFFETS EN ATTENTE",               de: "WARTENDE EFFEKTE" },
  invest_now:          { en: "INVEST",                    km: "វិនិយោគ",                  fr: "INVESTIR",                        de: "INVESTIEREN" },
  insufficient_budget: { en: "INSUFFICIENT BUDGET",       km: "ថវិកាមិនគ្រប់",             fr: "BUDGET INSUFFISANT",              de: "BUDGET UNZUREICHEND" },
  awaiting_investment: { en: "awaiting first investment", km: "រង់ចាំការវិនិយោគ",          fr: "en attente d'investissement",     de: "auf Investition wartend" },
  all_effects_fired:   { en: "All delayed effects have fired.", km: "ផលប៉ះពាល់ទាំងអស់បានដំណើរការ", fr: "Tous les effets différés déclenchés.", de: "Alle verzögerten Effekte ausgelöst." },
  invest_to_start:     { en: "Invest in a program to start the queue. Delayed effects fire as simulation advances.", km: "វិនិយោគដើម្បីចាប់ផ្ដើម", fr: "Investissez pour démarrer la file.", de: "In ein Programm investieren, um zu starten." },
  active_invested_lbl: { en: "ACTIVE · INVESTED",         km: "សកម្ម · បានវិនិយោគ",       fr: "ACTIF · INVESTI",                 de: "AKTIV · INVESTIERT" },
  ephem_tipping_lbl:   { en: "EPHEMERALIZATION TIPPING POINT", km: "ចំណុចផ្លាស់ប្ដូរ",   fr: "POINT DE BASCULEMENT ÉPHÉMÉRALISATION", de: "EPHEMERALISIERUNGS-KIPPPUNKT" },
  ephem_cascade_lbl:   { en: "EPHEMERALIZATION CASCADE ACTIVE — ALL VITALS +8%", km: "ការជ្រោះ — សញ្ញាទាំងអស់ +8%", fr: "CASCADE ACTIVE — TOUS VITAUX +8%", de: "KASKADE AKTIV — ALLE VITALWERTE +8%" },
  ephem_desc_lbl:      { en: "Invest across sectors to unlock compounding cross-sector bonuses. When score reaches 100, a global tipping point fires.", km: "វិនិយោគដើម្បីបើកការរួមផ្សំ", fr: "Investissez dans tous les secteurs pour débloquer des bonus croisés.", de: "Sektorübergreifend investieren, um Boni freizuschalten." },
  pts_suffix:          { en: "pts",                       km: "ពិន្ទុ",                   fr: "pts",                             de: "Pkt" },
  left_label:          { en: "left",                      km: "នៅ",                       fr: "restant",                         de: "übrig" },
  fires_label:         { en: "fires",                     km: "ចេញ",                      fr: "déclenche",                      de: "löst aus" },
  fired_label:         { en: "FIRED",                     km: "ដំណើរការ",                 fr: "DÉCLENCHÉ",                      de: "AUSGELÖST" },
  fires_tilde:         { en: "FIRES ~",                   km: "ចេញ~",                     fr: "DÉCLENCHE ~",                    de: "LÖST AUS ~" },

  /* ── ResearchLab ─────────────────────────────────────────────────────── */
  unlock_criteria:     { en: "UNLOCK CRITERIA",           km: "លក្ខណៈបើក",               fr: "CRITÈRES DE DÉVERROUILLAGE",     de: "FREISCHALTKRITER." },
  global_impact:       { en: "GLOBAL IMPACT",             km: "ផលប៉ះពាល់សកល",            fr: "IMPACT MONDIAL",                 de: "GLOBALE AUSWIRKUNG" },
  efficiency_label:    { en: "EFFICIENCY",                km: "ប្រសិទ្ធភាព",              fr: "EFFICACITÉ",                     de: "EFFIZIENZ" },
  extraction_label:    { en: "EXTRACTION",                km: "ការទាញ",                  fr: "EXTRACTION",                     de: "EXTRAKTION" },
  ephem_badge:         { en: "EPHEMERALIZATION",          km: "ប្រើប្រាស់ល្អ",            fr: "ÉPHÉMÉRALISATION",               de: "EPHEMERALISIERUNG" },
  legacy_blocked:      { en: "LEGACY TECH — BLOCKED",     km: "បច្ចេកវិទ្យាចាស់ — ទប់ស្កាត់", fr: "TECH HÉRITÉE — BLOQUÉ",        de: "ALTTECHNOLOGIE — GESPERRT" },
  origin_label:        { en: "ORIGIN",                    km: "ប្រភព",                   fr: "ORIGINE",                        de: "URSPRUNG" },
  discover_now:        { en: "DISCOVER NOW",              km: "រកឃើញឥឡូវ",              fr: "DÉCOUVRIR MAINTENANT",           de: "JETZT ENTDECKEN" },
  criteria_not_met:    { en: "CRITERIA NOT MET",          km: "លក្ខណៈមិនបំពេញ",           fr: "CRITÈRES NON ATTEINTS",          de: "KRITERIEN NICHT ERFÜLLT" },
  learn_more_btn:      { en: "LEARN MORE",                km: "ស្វែងយល់ទៀត",             fr: "EN SAVOIR PLUS",                 de: "MEHR ERFAHREN" },
  discovered_badge:    { en: "DISCOVERED",               km: "រកឃើញ",                   fr: "DÉCOUVERT",                      de: "ENTDECKT" },
  ready_discover:      { en: "READY",                     km: "ត្រៀម",                    fr: "PRÊT",                           de: "BEREIT" },

  /* ── ScenarioBuilder ────────────────────────────────────────────────────*/
  deployed_label:      { en: "DEPLOYED",  km: "ដំណើរការ",  fr: "DÉPLOYÉ",  de: "EINGESETZT" },
  pending_label:       { en: "PENDING",   km: "រង់ចាំ",    fr: "EN ATTENTE", de: "AUSSTEHEND" },
  add_btn:             { en: "+ ADD",     km: "+ បន្ថែម",   fr: "+ AJOUTER",  de: "+ HINZUFÜGEN" },
  scenario_active_btn: { en: "ACTIVE ✓", km: "សកម្ម ✓",   fr: "ACTIF ✓",   de: "AKTIV ✓" },
  hide_details:        { en: "HIDE DETAILS",          km: "លាក់",         fr: "MASQUER",                de: "AUSBLENDEN" },
  view_breakthroughs:  { en: "VIEW BREAKTHROUGHS",    km: "មើលដំណឹង",    fr: "VOIR LES PERCÉES",       de: "DURCHBRÜCHE ANZEIGEN" },
  custom_theory_lbl:   { en: "CUSTOM THEORY",         km: "ទ្រឹស្ដីផ្ទាល់", fr: "THÉORIE PERSONNALISÉE", de: "EIGENE THEORIE" },
  add_breakthrough:    { en: "ADD BREAKTHROUGH",      km: "បន្ថែមការរកឃើញ", fr: "AJOUTER PERCÉE",      de: "DURCHBRUCH HINZUFÜGEN" },
  no_custom_bts:          { en: "No custom breakthroughs yet. Add one to build your theory.", km: "គ្មានការរកឃើញផ្ទាល់ខ្លួន", fr: "Aucune percée personnalisée. Ajoutez-en une.", de: "Keine eigenen Durchbrüche. Einen hinzufügen." },

  /* ── ResearchLab main panel ──────────────────────────────────────────────*/
  research_lab_section:   { en: "DESIGN SCIENCE RESEARCH LAB", km: "មន្ទីរពិសោធន៍", fr: "LABORATOIRE DES SCIENCES DE CONCEPTION", de: "DESIGNWISSENSCHAFTSLABOR" },
  cumulative_extraction:  { en: "CUMULATIVE EXTRACTION REDUCTION", km: "ការកាត់បន្ថយការទាញ", fr: "RÉDUCTION CUMULATIVE D'EXTRACTION", de: "KUMULAT. EXTRAKTIONSREDUZIERUNG" },

  /* ── Section Headers ─────────────────────────────────────────────────── */
  advisory_council: { en: "ADVISORY COUNCIL DEBATE", km: "ក្រុមប្រឹក្សាផ្តល់យោបល់", fr: "DÉBAT DU CONSEIL CONSULTATIF", de: "BERATENDER AUSSCHUSS" },
  author_name:           { en: "R. BUCKMINSTER FULLER",      km: "រ. បាក់មិនស្ទឺ ហ្វុលល័រ",       fr: "R. BUCKMINSTER FULLER",                de: "R. BUCKMINSTER FULLER" },
  intellectual_lineage:  { en: "INTELLECTUAL LINEAGE",       km: "បណ្តាញបញ្ញវន្ត",                fr: "LIGNÉE INTELLECTUELLE",                de: "INTELLEKTUELLE LINIE" },
  further_reading:       { en: "FURTHER READING — DESIGN SCIENCE TRADITION", km: "ការអានបន្ថែម — ប្រពៃណីវិទ្យាសាស្ត្ររចនា", fr: "LECTURES COMPLÉMENTAIRES — TRADITION SCIENCE DU DESIGN", de: "WEITERE LEKTÜRE — DESIGN-WISSENSCHAFTS-TRADITION" },

  /* ── FullerPrinciplesPanel ────────────────────────────────────────────── */
  fuller_principles:        { en: "FULLER PRINCIPLES",         km: "គោលការណ៍ហ្វុលល័រ",              fr: "PRINCIPES DE FULLER",                   de: "FULLER-PRINZIPIEN" },
  design_science_doctrine:  { en: "DESIGN SCIENCE DOCTRINE",  km: "គោលលទ្ធិវិទ្យាសាស្ត្ររចនា",     fr: "DOCTRINE DE LA SCIENCE DU DESIGN",      de: "DESIGN-WISSENSCHAFTS-DOKTRIN" },
  fp_spaceship_title:       { en: "SPACESHIP EARTH",          km: "ផែនដីជាយានអវកាស",               fr: "VAISSEAU SPATIAL TERRE",                de: "RAUMSCHIFF ERDE" },
  fp_spaceship_desc:        { en: "Earth is a closed system. Every resource used is finite. Design with the whole system in mind.", km: "ផែនដីគឺជាប្រព័ន្ធបិទ។ ធនធានទាំងអស់មានកម្រិត។ រចនាដោយគិតដល់ប្រព័ន្ធទាំងមូល។", fr: "La Terre est un système fermé. Chaque ressource est finie. Concevez en gardant le système entier à l'esprit.", de: "Die Erde ist ein geschlossenes System. Jede Ressource ist endlich. Designen Sie mit dem Gesamtsystem im Hinterkopf." },
  fp_ephem_title:           { en: "EPHEMERALIZATION",         km: "ការប្រើប្រាស់ល្អ",               fr: "ÉPHÉMÉRALISATION",                      de: "EPHEMERALISIERUNG" },
  fp_ephem_desc:            { en: "Do more and more with less and less until eventually doing everything with nothing.", km: "ធ្វើកាន់តែច្រើនជាមួយនឹងតិចរហូតដល់ធ្វើអ្វីៗដោយមិនមានអ្វី។", fr: "Faire de plus en plus avec de moins en moins jusqu'à tout faire avec rien.", de: "Mit immer weniger immer mehr erreichen, bis alles mit nichts getan wird." },
  fp_synergy_title:         { en: "SYNERGY",                  km: "សម្ព័ន្ធភាព",                    fr: "SYNERGIE",                              de: "SYNERGIE" },
  fp_synergy_desc:          { en: "The behavior of a whole system unpredicted by any of its parts. Improving education improves health, food security, and energy efficiency.", km: "ឥរិយាបទរបស់ប្រព័ន្ធទាំងមូលដែលផ្នែកណាមួយមិនអាចទស្សន៍ទាយបាន។ ការអប់រំបង្កើនសុខភាព ស្បៀង និងថាមពល។", fr: "Le comportement d'un système entier imprévisible par ses parties. Améliorer l'éducation améliore la santé, la sécurité alimentaire et l'efficacité énergétique.", de: "Das Verhalten eines Gesamtsystems, das durch keinen seiner Teile vorhergesagt werden kann. Bildungsverbesserungen verbessern Gesundheit, Ernährungssicherheit und Energieeffizienz." },
  fp_design_title:          { en: "DESIGN SCIENCE",           km: "វិទ្យាសាស្ត្ររចនា",               fr: "SCIENCE DU DESIGN",                     de: "DESIGN-WISSENSCHAFT" },
  fp_design_desc:           { en: "Use design thinking and technology — not politics — to solve global problems. Make the world work for 100% of humanity.", km: "ប្រើការគិតរចនា និងបច្ចេកវិទ្យា — មិនមែននយោបាយ — ដើម្បីដោះស្រាយបញ្ហាសកល។ ធ្វើឱ្យពិភពលោកដំណើរការសម្រាប់ ១០០% នៃមនុស្សជាតិ។", fr: "Utilisez la pensée design et la technologie — pas la politique — pour résoudre les problèmes mondiaux. Faites fonctionner le monde pour 100% de l'humanité.", de: "Design-Denken und Technologie — nicht Politik — um globale Probleme zu lösen. Lassen Sie die Welt für 100% der Menschheit funktionieren." },
  design_science_manifesto: { en: "DESIGN SCIENCE MANIFESTO", km: "ប្រកាសវិទ្យាសាស្ត្ររចនា",         fr: "MANIFESTE DE LA SCIENCE DU DESIGN",      de: "DESIGN-WISSENSCHAFTS-MANIFEST" },
  utopia_oblivion:          { en: '"Whether it is to be Utopia or Oblivion will be a touch-and-go relay race right up to the final moment."', km: '"ថាតើវាជាយូតូបៀ ឬការអន្ត:ធានរ វានឹងជាការប្រណាំងដ៏ស្វែងតឹងតែងរហូតដល់វិនាទីចុងក្រោយ។"', fr: '"Que ce soit l\'utopie ou l\'oubli sera une course de relais incertaine jusqu\'au dernier moment."', de: '"Ob es Utopie oder Oblivion sein wird, wird ein Kopf-an-Kopf-Rennen bis zum letzten Moment sein."' },
  synergy_threshold:        { en: "SYNERGY THRESHOLD REACHED — Education improvements are cascading across health, food, and energy efficiency sectors.", km: "ដល់កម្រិតសម្ព័ន្ធ — ការអប់រំកំពុងផ្សាភ្ជាប់ទៅសុខភាព ស្បៀង និងថាមពល។", fr: "SEUIL DE SYNERGIE ATTEINT — Les améliorations éducatives se propagent à la santé, à l'alimentation et à l'efficacité énergétique.", de: "SYNERGIE-SCHWELLENWERT ERREICHT — Bildungsverbesserungen kaskadieren durch Gesundheit, Ernährung und Energieeffizienz." },
  ephem_active_prefix:      { en: "EPHEMERALIZATION ACTIVE — Technology multiplier is accelerating all resource allocation efficiency by", km: "ការប្រើប្រាស់ល្អ សកម្ម — ប្រព័ន្ធពង្រីកបច្ចេកវិទ្យាកំពុងបង្កើនប្រសិទ្ធភាពគ្រប់ធនធានដោយ", fr: "ÉPHÉMÉRALISATION ACTIVE — Le multiplicateur technologique accélère toutes les ressources de", de: "EPHEMERALISIERUNG AKTIV — Technologie-Multiplikator beschleunigt alle Ressourceneffizienz um" },

  /* ── LocationSearch ───────────────────────────────────────────────────── */
  location_search:          { en: "LOCATION SEARCH",          km: "ស្វែងរកទីតាំង",                  fr: "RECHERCHE D'EMPLACEMENT",               de: "STANDORTSUCHE" },
  live_climate_data:        { en: "LIVE CLIMATE DATA",        km: "ទិន្នន័យអាកាសធាតុផ្ទាល់",         fr: "DONNÉES CLIMATIQUES EN DIRECT",         de: "LIVE-KLIMADATEN" },
  look_up_city:             { en: "LOOK UP ANY CITY'S CLIMATE VITAL SIGNS", km: "ស្វែងរកទិន្នន័យអាកាសធាតុ", fr: "RECHERCHER LES SIGNES VITAUX CLIMATIQUES", de: "KLIMAVITALZEICHEN EINER STADT SUCHEN" },
  demo_mode_suffix:         { en: "· DEMO MODE",              km: "· គំរូ",                         fr: "· MODE DÉMO",                           de: "· DEMO-MODUS" },
  no_api_key:               { en: "NO API KEY",               km: "គ្មាន API KEY",                  fr: "PAS DE CLÉ API",                        de: "KEIN API-SCHLÜSSEL" },
  go_btn:                   { en: "GO",                       km: "ទៅ",                             fr: "ALLER",                                 de: "LOS" },
  city_not_found:           { en: "City not found.",          km: "រករកទីក្រុងមិនឃើញ។",             fr: "Ville introuvable.",                    de: "Stadt nicht gefunden." },
  city_not_found_demo:      { en: "Without an API key, try one of the examples below.", km: "ដោយគ្មានកូន API សូមសាកល្បងឧទាហរណ៍ខាងក្រោម។", fr: "Sans clé API, essayez l'un des exemples ci-dessous.", de: "Ohne API-Schlüssel versuchen Sie eines der Beispiele unten." },
  city_not_found_live:      { en: "Check spelling or try a nearby city.", km: "ពិនិត្យអក្ខរាវិរុទ្ធ ឬសាកល្បងទីក្រុងនៅជិត។", fr: "Vérifiez l'orthographe ou essayez une ville voisine.", de: "Überprüfen Sie die Schreibweise oder versuchen Sie eine nahegelegene Stadt." },
  example_cities:           { en: "EXAMPLE CITIES (DEMO)",   km: "ទីក្រុងគំរូ (ការធ្វើតាម)",        fr: "VILLES EXEMPLES (DÉMO)",                de: "BEISPIELSTÄDTE (DEMO)" },
  search_placeholder_live:  { en: "Search any city...",       km: "ស្វែងរកទីក្រុង...",               fr: "Rechercher une ville...",               de: "Stadt suchen..." },
  search_placeholder_demo:  { en: "Search city (e.g. Kampong Chhnang)", km: "ស្វែងរក (ឧ. កំពង់ឆ្នាំង)", fr: "Chercher ville (ex: Phnom Penh)", de: "Stadt suchen (z.B. Phnom Penh)" },
  searching_btn:            { en: "Searching...",        km: "កំពុងស្វែងរក...",          fr: "Recherche...",                    de: "Suche läuft..." },
  workshop_mode_label:      { en: "WORKSHOP MODE",       km: "របៀបសិក្ខាសាលា",            fr: "MODE ATELIER",                    de: "WORKSHOP-MODUS" },
  workshop_active:          { en: "Infinite budget · No game-over · Educator mode", km: "ថវិកាគ្មានដែន · គ្មានការបរាជ័យ · សម្រាប់គ្រូ", fr: "Budget infini · Pas de défaite · Mode éducateur", de: "Unbegrenzt Budget · Kein Spielende · Lehrermodus" },
  workshop_inactive:        { en: "Standard play · Budget limits apply", km: "លែងធម្មតា · ដែនថវិកា", fr: "Jeu standard · Limites de budget", de: "Standard-Spiel · Budgetlimits gelten" },
  open_meteo_aqi:           { en: "Open-Meteo AQI",      km: "Open-Meteo AQI",           fr: "Open-Meteo AQI",                  de: "Open-Meteo AQI" },
  fetching_nasa:            { en: "Loading climate data...", km: "កំពុងទាញទិន្នន័យ...",   fr: "Chargement des données...",       de: "Klimadaten werden geladen..." },
  fetching_climate:         { en: "Fetching live data...", km: "ទាញទិន្នន័យផ្ទាល់...",     fr: "Récupération des données...",     de: "Live-Daten werden abgerufen..." },
  global_averages_label:    { en: "GLOBAL AVERAGES",      km: "មធ្យមភាគសកល",              fr: "MOYENNES MONDIALES",              de: "GLOBALE DURCHSCHNITTE" },
  mean_temperature:         { en: "MEAN TEMPERATURE",     km: "សីតុណ្ហភាពមធ្យម",          fr: "TEMPÉRATURE MOYENNE",             de: "MITTELTEMPERATUR" },
  anomaly_label:            { en: "vs baseline",          km: "ធៀបនឹងមូលដ្ឋាន",           fr: "vs référence",                    de: "vs. Basis" },
  solar_insolation:         { en: "SOLAR INSOLATION",     km: "កម្លាំងព្រះអាទិត្យ",        fr: "INSOLATION SOLAIRE",              de: "SONNENEINSTRAHLUNG" },
  solar_sub:                { en: "daily avg kWh/m²",     km: "មធ្យមថ្ងៃ kWh/m²",         fr: "moy. journalière kWh/m²",         de: "Tagesdurchschnitt kWh/m²" },
  precipitation:            { en: "PRECIPITATION",        km: "ភ្លៀង",                     fr: "PRÉCIPITATIONS",                  de: "NIEDERSCHLAG" },
  temp_anomaly:             { en: "TEMP ANOMALY",         km: "សីតុណ្ហភាពខ្ញែ",            fr: "ANOMALIE DE TEMP.",               de: "TEMPERATURANOMALIE" },
  exceeds_paris:            { en: "Exceeds Paris +1.5°C", km: "លើសសម្ព័ន្ធប៉ារីស +1.5°C",  fr: "Dépasse Paris +1,5°C",            de: "Überschreitet Paris +1,5°C" },
  within_paris:             { en: "Within Paris target",  km: "ក្នុងគោលដៅប៉ារីស",          fr: "Dans la cible de Paris",          de: "Im Pariser Ziel" },
  click_map_prompt:         { en: "Click any country on the map or search a city above to see live data.", km: "ចុចប្រទេសណាមួយនៅលើផែនទី ឬស្វែងរកទីក្រុង ដើម្បីមើលទិន្នន័យផ្ទាល់។", fr: "Cliquez sur un pays de la carte ou cherchez une ville pour voir les données en direct.", de: "Klicken Sie auf ein Land oder suchen Sie eine Stadt für Live-Daten." },
  surface_conditions:       { en: "SURFACE CONDITIONS",   km: "លក្ខខណ្ឌផ្ទៃ",              fr: "CONDITIONS DE SURFACE",           de: "OBERFLÄCHENBEDINGUNGEN" },
  fallback_label:           { en: "ESTIMATE",             km: "ប្រមាណ",                   fr: "ESTIMATION",                      de: "SCHÄTZWERT" },
  high_solar:               { en: "high solar potential", km: "សក្តានុពលព្រះអាទិត្យខ្ពស់",  fr: "fort potentiel solaire",          de: "hohes Solarpotenzial" },
  moderate_solar:           { en: "moderate solar",       km: "ព្រះអាទិត្យមធ្យម",           fr: "solaire modéré",                  de: "mäßige Sonne" },
  us_aqi_label:             { en: "US AQI",               km: "US AQI",                   fr: "IQA US",                          de: "US-Luftqualität" },
  air_quality_index:        { en: "AIR QUALITY INDEX",    km: "សន្ទស្សន៍គុណភាពខ្យល់",      fr: "INDICE DE QUALITÉ DE L'AIR",      de: "LUFTQUALITÄTSINDEX" },

  /* ── Vital Synergy Combos ──────────────────────────────────────────────── */
  synergy_unlocked_hdr:      { en: "SYNERGY UNLOCKED",          km: "ទំនាក់ទំនងបានដោះសោ",           fr: "SYNERGIE DÉBLOQUÉE",              de: "SYNERGIE FREIGESCHALTET" },
  synergy_effect_lbl:        { en: "PERMANENT EFFECT",          km: "ផលប៉ះពាល់អចិន្ត្រៃយ៍",           fr: "EFFET PERMANENT",                 de: "DAUERHAFTER EFFEKT" },
  synergy_bucky_lbl:         { en: "BUCKY'S REACTION",          km: "ប្រតិកម្ម Bucky",                fr: "RÉACTION DE BUCKY",               de: "BUCKY'S REAKTION" },
  synergy_continue:          { en: "CONTINUE MISSION",          km: "បន្តបេសកម្ម",                   fr: "CONTINUER LA MISSION",            de: "MISSION FORTSETZEN" },

  /* Combo names */
  syn_livingry_name:         { en: "LIVINGRY MULTIPLIER",       km: "មេគុណការរស់នៅ",                 fr: "MULTIPLICATEUR DE MODE DE VIE",   de: "LEBENSGRUNDLAGEN-MULTIPLIKATOR" },
  syn_spaceship_grid_name:   { en: "SPACESHIP GRID",            km: "ក្រឡាចត្រង្គយានអវកាស",           fr: "GRILLE DU VAISSEAU SPATIAL",       de: "RAUMSCHIFF-NETZWERK" },
  syn_edu_cascade_name:      { en: "EDUCATION CASCADE",         km: "滝ខ្សែបណ្ដោះ​ការអប់រំ",           fr: "CASCADE ÉDUCATIVE",               de: "BILDUNGS-KASKADE" },
  syn_blue_green_name:       { en: "BLUE-GREEN ALLIANCE",       km: "សម្ព័ន្ធ​ខៀវ-បៃតង",               fr: "ALLIANCE BLEUE-VERTE",            de: "BLAU-GRÜNE ALLIANZ" },
  syn_ephem_nexus_name:      { en: "EPHEMERALIZATION NEXUS",    km: "ចំណុចប្រសព្វ​អេហ្វីមើរ",           fr: "NEXUS D'ÉPHÉMÉRALISATION",        de: "EPHEMERALISIERUNGS-NEXUS" },
  syn_design_synthesis_name: { en: "DESIGN SCIENCE SYNTHESIS",  km: "ការសំយោគ​វិទ្យាសាស្ត្ររចនា",       fr: "SYNTHÈSE DE SCIENCE DU DESIGN",   de: "DESIGN-WISSENSCHAFTS-SYNTHESE" },
  syn_trim_tab_name:         { en: "TRIM TAB BREAKTHROUGH",     km: "ការរីកចម្រើន​ Trim Tab",           fr: "PERCÉE DU GOUVERNAIL",            de: "TRIM-TAB-DURCHBRUCH" },

  /* Combo descriptions */
  syn_livingry_desc:         { en: "Clean water infrastructure has educated communities to become health innovators. Sanitation knowledge multiplied through literacy networks — Global Health surges permanently.", km: "ហេដ្ឋារចនាសម្ព័ន្ធទឹកស្អាតបានអប់រំសហគមន៍ឱ្យក្លាយជាអ្នកបង្កើតថ្មីខាងសុខភាព។ ចំណេះដឹង​អនាម័យ​ត្រូវ​ពង្រីក​តាម​បណ្ដាញ​សំណេរ។", fr: "L'infrastructure d'eau potable a éduqué les communautés à devenir des innovateurs de santé. Le savoir sanitaire se multiplie à travers les réseaux d'alphabétisation.", de: "Saubere Wasserinfrastruktur hat Gemeinschaften zu Gesundheitsinnovatoren ausgebildet. Sanitärwissen multipliziert sich durch Alphabetisierungsnetzwerke." },
  syn_spaceship_grid_desc:   { en: "Renewable energy at scale, backed by political unity, has created a self-reinforcing planetary grid. Energy scarcity becomes a memory — output multiplies across every sector.", km: "ថាមពលកកើតឡើងវិញក្នុងទំហំធំ ដែលគាំទ្រដោយឯកភាពនយោបាយ បានបង្កើតក្រឡាចត្រង្គផែនដីដែលពង្រីកខ្លួន។", fr: "Les énergies renouvelables à grande échelle, soutenues par l'unité politique, ont créé un réseau planétaire autorenforcé.", de: "Erneuerbare Energien im großen Maßstab, unterstützt durch politische Einheit, haben ein sich selbst verstärkendes Planetennetz geschaffen." },
  syn_edu_cascade_desc:      { en: "Educated populations become precision farmers. Literacy drives food system efficiency — fewer inputs, higher yields, lower waste. A virtuous cycle now accelerates food and health simultaneously.", km: "ប្រជាជនដែលមានការអប់រំក្លាយជាអ្នកធ្វើកសិកម្មប្រកបដោយភាពច្បាស់លាស់។ ការអក្ខរកម្មមានឥទ្ធិពលជំរុញប្រសិទ្ធភាព​ប្រព័ន្ធ​ស្បៀង។", fr: "Les populations éduquées deviennent des agriculteurs de précision. L'alphabétisation améliore l'efficacité du système alimentaire.", de: "Gebildete Bevölkerungen werden zu Präzisionsbauern. Alphabetisierung treibt die Effizienz des Lebensmittelsystems an." },
  syn_blue_green_desc:       { en: "Healthy watersheds feed healthy ecosystems. Water security and biodiversity have entered a co-evolutionary spiral — each reinforces the other in ways no single policy could predict.", km: "អាងទឹកដែលមានសុខភាពល្អផ្គត់ផ្គង់អេកូប្រព័ន្ធដែលមានសុខភាពល្អ។ សន្តិសុខទឹក​និង​ជីវវិទ្យ​ចម្រុះ​បានចូលក្នុង​ម្លិះ​វិវัฒนEvolution​ទៅវិញ​ទៅ​មក​។", fr: "Des bassins versants sains alimentent des écosystèmes sains. La sécurité de l'eau et la biodiversité ont entamé une spirale co-évolutive.", de: "Gesunde Einzugsgebiete ernähren gesunde Ökosysteme. Wassersicherheit und Biodiversität haben eine ko-evolutionäre Spirale betreten." },
  syn_ephem_nexus_desc:      { en: "Abundant clean energy powers research infrastructure. Doing more with less — Fuller's ephemeralization — is now operational at civilizational scale. Technology multiplies its own gains.", km: "ថាមពល​ស្អាតដ៏ច្រើន​ជំរុញ​ហេដ្ឋារចនាសម្ព័ន្ធ​ស្រាវជ្រាវ។ ការ​ធ្វើ​ច្រើន​ជាមួយ​តិច — Ephemeralization របស់ Fuller — ឥឡូវ​ដំណើរការ​ក្នុង​ទំហំ​អារ្យធម៌​។", fr: "Une énergie propre abondante alimente l'infrastructure de recherche. Faire plus avec moins — l'éphéméralisation de Fuller — est maintenant opérationnelle à l'échelle civilisationnelle.", de: "Reichlich saubere Energie versorgt die Forschungsinfrastruktur. Mehr mit weniger tun — Fullers Ephemeralisierung — ist jetzt auf zivilisatorischer Ebene operativ." },
  syn_design_synthesis_desc: { en: "When all planetary vital signs rise together, a threshold is crossed where progress becomes self-sustaining. Fuller called this the moment humanity stops being a problem and starts being the solution.", km: "នៅពេលសញ្ញាជីវិតនៃភពធ្លោ ត្រូវឡើងទៅជាមួយគ្នា ចំណុចកំណត់ ត្រូវឆ្លងកាត់ ដែលការវឌ្ឍនភាពក្លាយជាខ្ថខ្លួនឯង។ Fuller ហៅនេះថាជាពេលដែលមនុស្សជាតិឈប់ជាបញ្ហាហើយចាប់ផ្ដើមជាដំណោះស្រាយ។", fr: "Lorsque tous les signes vitaux planétaires s'élèvent ensemble, un seuil est franchi où le progrès devient auto-entretenu. Fuller a appelé cela le moment où l'humanité cesse d'être un problème et commence à être la solution.", de: "Wenn alle planetaren Lebenszeichen gemeinsam steigen, wird eine Schwelle überschritten, ab der Fortschritt selbsttragend wird. Fuller nannte dies den Moment, in dem die Menschheit aufhört, ein Problem zu sein und beginnt, die Lösung zu sein." },
  export_report:            { en: "EXPORT REPORT CARD",     km: "ទាញយករបាយការណ៍",              fr: "EXPORTER LE RAPPORT",           de: "BERICHT EXPORTIEREN" },
  export_report_short:      { en: "EXPORT PDF",             km: "ទាញយក PDF",                   fr: "EXPORT PDF",                    de: "PDF EXPORTIEREN" },
  generating_pdf:           { en: "GENERATING…",            km: "កំពុងបង្កើត…",                fr: "GÉNÉRATION…",                   de: "WIRD ERSTELLT…" },
  commander_name_label:     { en: "YOUR NAME (OPTIONAL)",   km: "ឈ្មោះរបស់អ្នក (ជាជម្រើស)",    fr: "VOTRE NOM (FACULTATIF)",        de: "IHR NAME (OPTIONAL)" },
  commander_placeholder:    { en: "Commander name…",        km: "ឈ្មោះអ្នកបញ្ជា…",             fr: "Nom du commandant…",            de: "Kommandant Name…" },

  /* ── World Game Mission Quote ─────────────────────────────────────────── */
  world_game_mission_label: {
    en: "WORLD GAME MISSION",
    km: "WORLD GAME MISSION / បេសកម្ម",
    fr: "MISSION / WORLD GAME",
    de: "WORLD GAME MISSION / AUFTRAG",
  },
  world_game_mission: {
    en: "\"To make the world work for 100% of humanity in the shortest possible time through spontaneous cooperation — without ecological offense or the disadvantage of anyone.\"",
    km: "«ធ្វើឲ្យពិភពលោកដំណើរការសម្រាប់មនុស្ស ១០០% ក្នុងរយៈពេលខ្លីបំផុតដោយការសហប្រតិបត្តិការដោយឯកឯង — ដោយគ្មានការប៉ះពាល់ដល់បរិស្ថាន ឬការចាញ់បង្ខំរបស់នរណាម្នាក់ឡើយ។»",
    fr: "\"Faire fonctionner le monde pour 100 % de l'humanité dans les plus brefs délais par une coopération spontanée — sans dommage écologique ni désavantage pour quiconque.\"",
    de: "\"Die Welt für 100 % der Menschheit in kürzester Zeit durch spontane Zusammenarbeit zum Funktionieren zu bringen — ohne ökologischen Schaden oder den Nachteil von irgendjemandem.\"",
  },

  /* ── Real World Application Bridge ───────────────────────────────────── */
  real_world_bridge: {
    en: "REAL WORLD APPLICATION",
    km: "ការអនុវត្តក្នុងពិភពពិត",
    fr: "APPLICATION DANS LE MONDE RÉEL",
    de: "ANWENDUNG IN DER REALEN WELT",
  },
  scc_title: {
    en: "School Connect Cambodia",
    km: "School Connect Cambodia",
    fr: "School Connect Cambodia",
    de: "School Connect Cambodia",
  },
  scc_description: {
    en: "A live bilingual platform improving health and medical literacy for students in the Mekong Delta. See Design Science in action.",
    km: "វេទិកាពីរភាសាដែលធ្វើអោយប្រសើរឡើងនូវអក្ខរកម្មសុខភាព និងវេជ្ជសាស្ត្រសម្រាប់សិស្ស។ សូមមើលវិទ្យាសាស្ត្ររចនាក្នុងសកម្មភាពជាក់ស្តែង។",
    fr: "Une plateforme bilingue en direct améliorant la littératie en santé et en médecine pour les étudiants. Découvrez la Science du Design en action.",
    de: "Eine zweisprachige Live-Plattform zur Verbesserung der Gesundheits- und Medizinkompetenz von Schülern. Erleben Sie Design-Wissenschaft in Aktion.",
  },
  visit_project: {
    en: "VISIT PROJECT",
    km: "ចូលមើលគម្រោង",
    fr: "VISITER LE PROJET",
    de: "PROJEKT BESUCHEN",
  },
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

/**
 * Returns the localised label for a vital sign key
 * (energy | food | water | education | health | biodiversity).
 */
const VITAL_KEY_MAP = {
  energy:      "vital_clean_energy",
  food:        "vital_food_security",
  water:       "vital_clean_water",
  education:   "vital_education_long",
  health:      "vital_global_health",
  biodiversity:"vital_biodiversity_l",
};
export function vitalLabel(vital, lang = "en") {
  const key = VITAL_KEY_MAP[vital];
  if (!key) return vital;
  return ui(key, lang);
}
