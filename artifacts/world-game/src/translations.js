/**
 * translations.js
 * Central UI string dictionary for the World Game.
 * Keys map to { en, km, fr, de, zh } locale objects.
 * Usage:  ui("key", language)   — always returns a string
 */

export const uiStrings = {

  /* ── Vital Sign Names ─────────────────────────────────────────────────── */
  clean_energy:    { en: "CLEAN ENERGY",        km: "ថាមពលស្អាត",          fr: "ÉNERGIE PROPRE",         de: "SAUBERE ENERGIE",          zh: "清洁能源" },
  food_security:   { en: "FOOD SECURITY",        km: "សន្តិសុខស្បៀង",       fr: "SÉCURITÉ ALIMENTAIRE",   de: "ERNÄHRUNGSSICHERHEIT",     zh: "粮食安全" },
  clean_water:     { en: "CLEAN WATER",          km: "ទឹកស្អាត",             fr: "EAU PROPRE",             de: "SAUBERES WASSER",          zh: "清洁水源" },
  education:       { en: "EDUCATION",            km: "ការអប់រំ",              fr: "ÉDUCATION",              de: "BILDUNG",                  zh: "教育" },
  global_health:   { en: "GLOBAL HEALTH",        km: "សុខភាពសកល",           fr: "SANTÉ MONDIALE",         de: "GLOBALE GESUNDHEIT",       zh: "全球健康" },
  biodiversity:    { en: "BIODIVERSITY",         km: "ជីវចម្រុះ",             fr: "BIODIVERSITÉ",           de: "BIODIVERSITÄT",            zh: "生物多样性" },

  /* ── Vital Sign Sub-labels (units) ────────────────────────────────────── */
  of_needs:        { en: "% OF NEEDS",           km: "% នៃតម្រូវការ",        fr: "% DES BESOINS",          de: "% DES BEDARFS",            zh: "% 需求满足" },
  pop_fed:         { en: "% POP. FED",           km: "% ប្រជាជន",             fr: "% POP. NOURRIE",         de: "% BEVÖLK. ERNÄHRT",        zh: "% 人口饱食" },
  pct_access:      { en: "% ACCESS",             km: "% ការចូលប្រើ",          fr: "% D'ACCÈS",              de: "% ZUGANG",                 zh: "% 获取率" },
  pct_literate:    { en: "% LITERATE",           km: "% អ្នកចេះអក្សរ",       fr: "% ALPHABÉTISÉ",          de: "% ALPHABETISIERT",         zh: "% 识字率" },
  hdi_health:      { en: "HDI HEALTH",           km: "សន្ទស្សន៍ HDI",        fr: "SANTÉ IDH",              de: "HDI GESUNDHEIT",           zh: "HDI 健康" },
  ecosystem:       { en: "ECOSYSTEM INDEX",      km: "សន្ទស្សន៍បរិស្ថាន",    fr: "INDICE ÉCOSYSTÈME",      de: "ÖKOSYSTEM-INDEX",          zh: "生态系统指数" },

  /* ── VitalSignsPanel UI ────────────────────────────────────────────────── */
  global_vital_signs:   { en: "GLOBAL VITAL SIGNS",    km: "សញ្ញាសំខាន់សកល",       fr: "SIGNES VITAUX MONDIAUX",   de: "GLOBALE VITALDATEN",      zh: "全球生命体征" },
  spaceship_earth:      { en: "SPACESHIP EARTH",        km: "យានអវកាសផែនដី",        fr: "VAISSEAU TERRE",           de: "RAUMSCHIFF ERDE",         zh: "地球号太空船" },
  overall:              { en: "OVERALL",                km: "សរុប",                  fr: "GLOBAL",                   de: "GESAMT",                  zh: "总体" },
  base:                 { en: "BASE",                   km: "មូលដ្ឋាន",               fr: "BASE",                     de: "BASIS",                   zh: "基础" },
  population_met:       { en: "POPULATION MET",         km: "ប្រជាជនដែលទទួលបាន",    fr: "POP. COUVERTE",            de: "BEVÖLKERUNG GEDECKT",     zh: "人口覆盖" },
  unmet_needs:          { en: "UNMET NEEDS",            km: "តម្រូវការមិនបានបំពេញ",  fr: "BESOINS NON COUVERTS",     de: "UNGEDECKTER BEDARF",      zh: "未满足需求" },

  /* ── Section Headers ──────────────────────────────────────────────────── */
  planetary_vital_signs: { en: "PLANETARY VITAL SIGNS", km: "សញ្ញាសំខាន់នៃបរិស្ថាន", fr: "SIGNES VITAUX PLANÉTAIRES", de: "PLANETARE VITALZEICHEN", zh: "星球生命体征" },

  /* ── GaugeCard footer ──────────────────────────────────────────────────── */
  critical:   { en: "CRITICAL",   km: "វិបត្តិ",   fr: "CRITIQUE",    de: "KRITISCH",          zh: "危急" },
  target:     { en: "TARGET",     km: "គោលដៅ",     fr: "OBJECTIF",    de: "ZIEL",              zh: "目标" },
  pts:        { en: "pts",        km: "ពិន្ទុ",     fr: "pts",         de: "Pkt",               zh: "分" },
  year_label: { en: "YEAR",       km: "ឆ្នាំ",      fr: "ANNÉE",       de: "JAHR",              zh: "年份" },

  /* ── Resource Allocator panel ─────────────────────────────────────────── */
  resource_allocation:    { en: "RESOURCE ALLOCATION",    km: "ការបែងចែកធនធាន",          fr: "ALLOCATION DES RESSOURCES",        de: "RESSOURCENZUWEISUNG",               zh: "资源分配" },
  design_science_engine:  { en: "DESIGN SCIENCE ENGINE",  km: "ម៉ាស៊ីនវិទ្យាសាស្ត្ររចនា", fr: "MOTEUR DE SCIENCE DE CONCEPTION",  de: "DESIGN-WISSENSCHAFTS-ENGINE",       zh: "设计科学引擎" },
  budget:                 { en: "BUDGET",                  km: "ថវិការ",                   fr: "BUDGET",                           de: "BUDGET",                            zh: "预算" },
  simulation_running:     { en: "SIMULATION RUNNING — PAUSE TO ADJUST", km: "ការក្លែងបន្លំដំណើរការ — ផ្អាកដើម្បីកែ", fr: "SIMULATION EN COURS — PAUSEZ POUR AJUSTER", de: "SIMULATION LÄUFT — PAUSIEREN ZUM ANPASSEN", zh: "模拟运行中 — 暂停以调整" },
  fuller_principle:       { en: "FULLER PRINCIPLE",        km: "គោលការណ៍ Fuller",         fr: "PRINCIPE FULLER",                  de: "FULLER-PRINZIP",                    zh: "富勒原则" },
  mult_badge:             { en: "MULT",                    km: "ចំណែក",                   fr: "MULT",                             de: "MULT",                              zh: "倍数" },

  /* ── Slider labels ────────────────────────────────────────────────────── */
  renewable_energy:       { en: "Renewable Energy",        km: "ថាមពលកកើតឡើងវិញ",        fr: "Énergie renouvelable",             de: "Erneuerbare Energie",               zh: "可再生能源" },
  food_distribution:      { en: "Food Distribution",       km: "ការចែកចាយអាហារ",          fr: "Distribution alimentaire",         de: "Lebensmittelverteilung",            zh: "食品分配" },
  water_infrastructure:   { en: "Water Infrastructure",    km: "ហេដ្ឋារចនាសម្ព័ន្ធទឹក",   fr: "Infrastructure hydraulique",       de: "Wasserinfrastruktur",               zh: "水利基础设施" },
  education_slider:       { en: "Education",               km: "ការអប់រំ",                 fr: "Éducation",                        de: "Bildung",                           zh: "教育" },
  healthcare:             { en: "Healthcare",              km: "សុខាភិបាល",                fr: "Soins de santé",                   de: "Gesundheitspflege",                 zh: "医疗保健" },
  disarmament_fund:       { en: "Disarmament Fund",        km: "មូលនិធិរំសាយអាវុធ",       fr: "Fonds de désarmement",             de: "Abrüstungsfonds",                   zh: "裁军基金" },
  rd_ephemeralization:    { en: "R&D / Ephemeralization",  km: "ស.ស / ការប្រើប្រាស់ល្អ",  fr: "R&D / Éphéméralisation",           de: "F&E / Ephemeralisierung",           zh: "研发 / 非物质化" },

  /* ── Slider synergy lines ─────────────────────────────────────────────── */
  syn_energy:   { en: "↑ Water access, ↓ CO₂, ↑ Biodiversity", km: "↑ ទឹក, ↓ CO₂, ↑ ជីវចម្រុះ",   fr: "↑ Eau, ↓ CO₂, ↑ Biodiversité",   de: "↑ Wasser, ↓ CO₂, ↑ Biodiversität",  zh: "↑ 水资源, ↓ CO₂, ↑ 生物多样性" },
  syn_food:     { en: "↑ Health, ↑ Education outcomes",          km: "↑ សុខភាព, ↑ ការអប់រំ",          fr: "↑ Santé, ↑ Résultats éducatifs",  de: "↑ Gesundheit, ↑ Bildung",            zh: "↑ 健康, ↑ 教育成果" },
  syn_water:    { en: "↑ Health, ↑ Food security",               km: "↑ សុខភាព, ↑ ស្បៀង",             fr: "↑ Santé, ↑ Sécurité alimentaire", de: "↑ Gesundheit, ↑ Nahrungssicherheit", zh: "↑ 健康, ↑ 粮食安全" },
  syn_edu:      { en: "↑ Birth rates stabilize, ↑ Efficiency",   km: "↑ ចំនួនកំណើតស្ថិតថេរ, ↑ ប្រសិទ្ធភាព", fr: "↑ Natalité stabilisée, ↑ Efficacité", de: "↑ Geburtenrate stabil, ↑ Effizienz", zh: "↑ 出生率稳定, ↑ 效率" },
  syn_health:   { en: "↑ Productivity, ↑ Education capacity",    km: "↑ ផលិតភាព, ↑ សមត្ថភាពការអប់រំ",  fr: "↑ Productivité, ↑ Capacité éduc.", de: "↑ Produktivität, ↑ Bildungskapazität", zh: "↑ 生产力, ↑ 教育能力" },
  syn_disarm:   { en: "↑ All sectors, ↑ Biodiversity",           km: "↑ គ្រប់វិស័យ, ↑ ជីវចម្រុះ",      fr: "↑ Tous secteurs, ↑ Biodiversité",  de: "↑ Alle Sektoren, ↑ Biodiversität",   zh: "↑ 所有部门, ↑ 生物多样性" },
  syn_rd:       { en: "✕ Multiplier on all other investments",    km: "✕ ចំណែកទៅលើការវិនិយោគទាំងអស់",  fr: "✕ Multiplicateur sur tout invest.", de: "✕ Multiplikator auf alle Investitionen", zh: "✕ 所有投资的倍增器" },

  /* ── Fuller quote ─────────────────────────────────────────────────────── */
  fuller_quote: {
    en: '"We are called to be architects of the future, not its victims."',
    km: '"យើងត្រូវបានអំពាវនាវឱ្យក្លាយជាស្ថបតិករនៃអនាគត មិនមែនជាជនរងគ្រោះរបស់វាទេ។"',
    fr: '"Nous sommes appelés à être les architectes de l\'avenir, pas ses victimes."',
    de: '"Wir sind berufen, Architekten der Zukunft zu sein, nicht ihre Opfer."',
    zh: '"我们被召唤成为未来的建筑师，而非其受害者。"',
  },

  /* ── Tab navigation ────────────────────────────────────────────────────── */
  vital_trends:    { en: "VITAL TRENDS",     km: "និន្នាការសំខាន់ៗ",            fr: "TENDANCES VITALES",                de: "VITALE TRENDS",           zh: "关键趋势" },
  energy_economics:{ en: "ENERGY ECONOMICS", km: "សេដ្ឋកិច្ចថាមពល",             fr: "ÉCONOMIE DE L'ÉNERGIE",            de: "ENERGIEWIRTSCHAFT",       zh: "能源经济学" },
  synergy_engine:  { en: "SYNERGY ENGINE",   km: "ម៉ាស៊ីនសមកាលកម្ម",           fr: "MOTEUR DE SYNERGIE",               de: "SYNERGIE-ENGINE",         zh: "协同引擎" },
  research_lab:    { en: "RESEARCH LAB",     km: "មន្ទីរពិសោធន៍ស្រាវជ្រាវ",    fr: "LABORATOIRE DE RECHERCHE",         de: "FORSCHUNGSLABOR",         zh: "研究实验室" },
  ephemeralization:{ en: "EPHEMERALIZATION", km: "អេហ្វីមេរ៉ាល់ឡាយហ្សេសិន",   fr: "ÉPHÉMÉRALISATION",                 de: "EPHEMERALISIERUNG",       zh: "非物质化" },

  /* ── TrendsEngine UI ────────────────────────────────────────────────────── */
  trends_engine:          { en: "TRENDS ENGINE",              km: "ម៉ាស៊ីននិន្នាការ",          fr: "MOTEUR DE TENDANCES",             de: "TREND-ENGINE",            zh: "趋势引擎" },
  simulation_period:      { en: "SIMULATION 2026–2050",       km: "ការក្លែងបន្លំ ២០២៦–២០៥០",   fr: "SIMULATION 2026–2050",            de: "SIMULATION 2026–2050",    zh: "模拟 2026–2050" },
  scenario_active:        { en: "SCENARIO COMPARISON ACTIVE", km: "ការប្រៀបធៀបសេណារីយ៉ូ",      fr: "COMPARAISON DE SCÉNARIOS ACTIVE", de: "SZENARIOVERGLEICH AKTIV", zh: "情景对比已激活" },
  all_vitals:             { en: "ALL",                        km: "ទាំងអស់",                   fr: "TOUT",                            de: "ALLE",                    zh: "全部" },
  vital_signs_chart:      { en: "VITAL SIGNS (% scale)",      km: "សញ្ញាសំខាន់ (ជ្រើស%)",     fr: "SIGNES VITAUX (% échelle)",       de: "VITALZEICHEN (% Skala)",  zh: "生命体征（% 刻度）" },
  dashed_scenario:        { en: "DASHED = SCENARIO TRAJECTORIES", km: "ដាច់ = ផ្លូវសេណារីយ៉ូ", fr: "TIRETS = TRAJECTOIRES SCÉNARIO",  de: "GESTRICHELT = SZENARIOTRAJEKTORIEN", zh: "虚线 = 情景轨迹" },
  breakthrough_timeline:  { en: "BREAKTHROUGH TIMELINE",      km: "ការរកឃើញ",                 fr: "CHRONOLOGIE DES PERCÉES",         de: "DURCHBRUCH-ZEITLINIE",    zh: "突破时间线" },
  co2_hdi_trend:          { en: "CO₂ + HDI TREND",           km: "CO₂ + HDI",                 fr: "CO₂ + TENDANCE HDI",              de: "CO₂ + HDI-TREND",         zh: "CO₂ + HDI 趋势" },
  ephemeral_label:        { en: "EPHEMERAL",                  km: "ប្រើប្រាស់ល្អ",             fr: "ÉPHÉMÈRE",                        de: "EPHEMERAL",               zh: "非物质化" },
  custom_theory:          { en: "Custom Theory",              km: "ទ្រឹស្ដីផ្ទាល់",            fr: "Théorie personnalisée",            de: "Benutzerdefinierte Theorie", zh: "自定义理论" },
  year_chart:             { en: "YEAR",                       km: "ឆ្នាំ",                     fr: "ANNÉE",                           de: "JAHR",                    zh: "年份" },

  /* ── TrendsEngine vital-filter pill labels ────────────────────────────── */
  vital_energy:      { en: "Energy",       km: "ថាមពល",     fr: "Énergie",       de: "Energie",       zh: "能源" },
  vital_food:        { en: "Food",         km: "អាហារ",     fr: "Alimentation",  de: "Nahrung",       zh: "食品" },
  vital_water:       { en: "Water",        km: "ទឹក",       fr: "Eau",           de: "Wasser",        zh: "水" },
  vital_education:   { en: "Education",    km: "ការអប់រំ",  fr: "Éducation",     de: "Bildung",       zh: "教育" },
  vital_health:      { en: "Health",       km: "សុខភាព",    fr: "Santé",         de: "Gesundheit",    zh: "健康" },
  vital_biodiversity:{ en: "Biodiversity", km: "ជីវចម្រុះ", fr: "Biodiversité",  de: "Biodiversität", zh: "生物多样性" },

  /* ── Vital labels (used by SynergyPanel, ResearchLab, ScenarioBuilder) ── */
  vital_clean_energy:   { en: "Clean Energy",   km: "ថាមពលស្អាត",       fr: "Énergie propre",       de: "Saubere Energie",        zh: "清洁能源" },
  vital_food_security:  { en: "Food Security",  km: "សន្តិសុខស្បៀង",   fr: "Sécurité alimentaire", de: "Ernährungssicherheit",   zh: "粮食安全" },
  vital_clean_water:    { en: "Clean Water",    km: "ទឹកស្អាត",          fr: "Eau propre",           de: "Sauberes Wasser",        zh: "清洁水源" },
  vital_education_long: { en: "Education",      km: "ការអប់រំ",           fr: "Éducation",            de: "Bildung",                zh: "教育" },
  vital_global_health:  { en: "Global Health",  km: "សុខភាពសកល",        fr: "Santé mondiale",       de: "Globale Gesundheit",     zh: "全球健康" },
  vital_biodiversity_l: { en: "Biodiversity",   km: "ជីវចម្រុះ",          fr: "Biodiversité",         de: "Biodiversität",          zh: "生物多样性" },

  /* ── HUDHeader title + labels ─────────────────────────────────────────── */
  world_game_title: { en: "WORLD GAME",                                  km: "ល្បែងពិភពលោក",                   fr: "JEU MONDIAL",                                    de: "WELTSPIEL",                                zh: "世界游戏" },
  bucky_subtitle:   { en: "BUCKMINSTER FULLER — SPACESHIP EARTH OPS.",   km: "ហ្វូឡ័រ — ប្រតិបត្តិការ",         fr: "BUCKMINSTER FULLER — OPS. VAISSEAU TERRE",       de: "BUCKMINSTER FULLER — RAUMSCHIFF ERDE OPS.",    zh: "巴克敏斯特·富勒 — 地球号太空船行动" },
  sim_year:         { en: "SIM YEAR",                                    km: "ឆ្នាំក្លែងបន្លំ",                  fr: "ANNÉE SIM",                                      de: "SIM-JAHR",                                 zh: "模拟年份" },
  population_hud:   { en: "POPULATION",                                  km: "ប្រជាជន",                         fr: "POPULATION",                                     de: "BEVÖLKERUNG",                              zh: "人口" },
  global_hdi:       { en: "GLOBAL HDI",                                  km: "HDI សកល",                         fr: "IDH MONDIAL",                                    de: "GLOBALER HDI",                             zh: "全球 HDI" },

  /* ── Map overlay labels ───────────────────────────────────────────────── */
  overlay_terrain:     { en: "TERRAIN",      km: "ភូមិភាគ",       fr: "TERRAIN",         de: "GELÄNDE",        zh: "地形" },
  overlay_population:  { en: "POPULATION",   km: "ប្រជាជន",       fr: "POPULATION",      de: "BEVÖLKERUNG",    zh: "人口" },
  overlay_energy:      { en: "ENERGY",       km: "ថាមពល",         fr: "ÉNERGIE",         de: "ENERGIE",        zh: "能源" },
  overlay_water:       { en: "WATER",        km: "ទឹក",           fr: "EAU",             de: "WASSER",         zh: "水" },
  overlay_food:        { en: "FOOD",         km: "អាហារ",         fr: "ALIMENTATION",    de: "NAHRUNG",        zh: "食品" },
  overlay_temperature: { en: "TEMPERATURE",  km: "សីតុណ្ហភាព",   fr: "TEMPÉRATURE",     de: "TEMPERATUR",     zh: "气温" },
  overlay_airquality:  { en: "AIR QUALITY",  km: "គុណភាពខ្យល់",  fr: "QUALITÉ DE L'AIR",de: "LUFTQUALITÄT",   zh: "空气质量" },

  /* ── Control buttons ─────────────────────────────────────────────────── */
  btn_play:       { en: "PLAY",       km: "ចាក់",             fr: "DÉMARRER",         de: "STARTEN",             zh: "开始" },
  btn_pause:      { en: "PAUSE",      km: "ផ្អាក",            fr: "PAUSE",            de: "PAUSE",               zh: "暂停" },
  btn_reset:      { en: "RESET",      km: "កំណត់ឡើងវិញ",     fr: "RÉINIT.",          de: "ZURÜCKSETZEN",        zh: "重置" },
  btn_menu:       { en: "MENU",       km: "ម៉ឺនុយ",           fr: "MENU",             de: "MENÜ",                zh: "菜单" },
  btn_import_csv: { en: "IMPORT CSV", km: "នាំចូល CSV",        fr: "IMPORTER CSV",     de: "CSV IMPORTIEREN",     zh: "导入 CSV" },
  btn_data_loaded:{ en: "DATA LOADED",km: "ទិន្នន័យផ្ទុក",      fr: "DONNÉES CHARGÉES", de: "DATEN GELADEN",       zh: "数据已加载" },

  /* ── HUD progress bar labels ─────────────────────────────────────────── */
  deadline:            { en: "DEADLINE",                km: "ថ្ងៃកំណត់",                 fr: "ÉCHÉANCE",                   de: "FRIST",                    zh: "截止日期" },
  years_remaining:     { en: "YEARS REMAINING",         km: "ឆ្នាំដែលនៅ",               fr: "ANNÉES RESTANTES",           de: "JAHRE VERBLEIBEND",        zh: "剩余年数" },
  year_remaining:      { en: "YEAR REMAINING",          km: "ឆ្នាំដែលនៅ",               fr: "ANNÉE RESTANTE",             de: "JAHR VERBLEIBEND",         zh: "剩余年份" },
  simulation_complete: { en: "SIMULATION COMPLETE",     km: "ក្លែងបន្លំបានបញ្ចប់",        fr: "SIMULATION TERMINÉE",        de: "SIMULATION ABGESCHLOSSEN", zh: "模拟完成" },
  planetary_vitals_avg:{ en: "PLANETARY VITALS AVG",    km: "មធ្យមភាគសញ្ញា",             fr: "MOY. VITAUX PLANÉTAIRES",    de: "VITALWERTE Ø",             zh: "星球生命体征均值" },
  pct_target:          { en: "/ 95% TARGET",            km: "/ គោលដៅ ៩៥%",              fr: "/ OBJECTIF 95%",             de: "/ ZIEL 95%",               zh: "/ 95% 目标" },
  win_marker:          { en: "▲ 95% WIN",               km: "▲ ៩៥% ជ័យ",               fr: "▲ 95% VICTOIRE",             de: "▲ 95% SIEG",               zh: "▲ 95% 胜利" },

  /* ── WorldGamePage status bar badges ─────────────────────────────────── */
  nasa_live_badge:     { en: "NASA POWER LIVE",         km: "NASA ផ្ទាល់",              fr: "NASA POWER LIVE",            de: "NASA POWER LIVE",          zh: "NASA POWER 实时" },
  api_suffix:          { en: "· API",                   km: "· API",                    fr: "· API",                      de: "· API",                    zh: "· API" },
  fallback_suffix:     { en: "· FALLBACK",              km: "· ទំនាប",                   fr: "· SUBSTITUT",                de: "· FALLBACK",               zh: "· 备用" },
  regions_of:          { en: "REGIONS",                 km: "តំបន់",                    fr: "RÉGIONS",                    de: "REGIONEN",                 zh: "地区" },
  data_loaded_badge:   { en: "REAL-WORLD DATA LOADED",  km: "ទិន្នន័យពិតបានផ្ទុក",       fr: "DONNÉES RÉELLES CHARGÉES",   de: "REALDATEN GELADEN",        zh: "真实世界数据已加载" },
  mekong_deepdive:     { en: "MEKONG DEEP-DIVE",        km: "វិភាគស៊ីជម្រៅ",             fr: "PLONGÉE MÉKONG",             de: "MEKONG-ANALYSE",           zh: "湄公河深度分析" },
  mekong_exit:         { en: "MEKONG — EXIT DEEP-DIVE", km: "មេគង្គ — ចេញ",              fr: "MÉKONG — QUITTER",           de: "MEKONG — BEENDEN",         zh: "湄公河 — 退出分析" },
  research_lab_badge:  { en: "RESEARCH LAB",            km: "មន្ទីរពិសោធន៍",             fr: "LABORATOIRE",                de: "FORSCHUNGSLABOR",          zh: "研究实验室" },
  discovered_count:    { en: "DISCOVERED",              km: "រកឃើញ",                   fr: "DÉCOUVERT",                  de: "ENTDECKT",                 zh: "已发现" },
  ready_badge:         { en: "READY",                   km: "ត្រៀម",                    fr: "PRÊT",                       de: "BEREIT",                   zh: "就绪" },
  synergy_badge:       { en: "SYNERGY ENGINE",          km: "ម៉ាស៊ីនសមកាល",             fr: "MOTEUR DE SYNERGIE",         de: "SYNERGIE-ENGINE",          zh: "协同引擎" },
  synergy_active:      { en: "SYNERGY",                 km: "សមកាល",                   fr: "SYNERGIE",                   de: "SYNERGIE",                 zh: "协同" },
  active_suffix:       { en: "ACTIVE",                  km: "សកម្ម",                   fr: "ACTIF",                      de: "AKTIV",                    zh: "活跃" },
  cascade_badge:       { en: "CASCADE",                 km: "ការជ្រោះ",                 fr: "CASCADE",                    de: "KASKADE",                  zh: "级联" },
  what_if_badge:       { en: "WHAT-IF SCENARIOS",       km: "សេណារីយ៉ូ",               fr: "SCÉNARIOS SI",               de: "WAS-WÄRE-WENN",            zh: "假设情景" },
  what_if_active:      { en: "WHAT-IF",                 km: "តើ-បើ",                   fr: "SI",                         de: "WAS-WENN",                 zh: "假设" },

  /* ── GameOverModal ────────────────────────────────────────────────────── */
  victory_title:       { en: "WORLD SUFFICIENCY ACHIEVED",            km: "សម្រេចភាពគ្រប់គ្រាន់",       fr: "SUFFISANCE MONDIALE ATTEINTE",           de: "WELTVERSORGUNG ERREICHT",     zh: "实现世界充足性" },
  defeat_title:        { en: "INERTIA PREVAILED",                     km: "ភាពអសកម្មឈ្នះ",              fr: "L'INERTIE A PRÉVALU",                    de: "TRÄGHEIT HAT GESIEGT",        zh: "惰性占主导" },
  sim_year_engine:     { en: "SIMULATION YEAR",                       km: "ឆ្នាំក្លែងបន្លំ",             fr: "ANNÉE DE SIMULATION",                    de: "SIMULATIONSJAHR",             zh: "模拟年份" },
  world_game_engine:   { en: "WORLD GAME ENGINE",                     km: "ម៉ាស៊ីន",                    fr: "MOTEUR JEU MONDIAL",                     de: "WELTSPIEL-ENGINE",            zh: "世界游戏引擎" },
  planetary_avg:       { en: "PLANETARY AVG",                         km: "មធ្យមភាគ",                   fr: "MOYENNE PLANÉTAIRE",                     de: "PLANET. DURCHSCHN.",          zh: "星球均值" },
  final_vitals_report: { en: "FINAL VITAL SIGNS REPORT",              km: "របាយការណ៍ចុងក្រោយ",          fr: "RAPPORT FINAL DES SIGNES VITAUX",         de: "ABSCHLUSSBERICHT VITALZEICHEN", zh: "最终生命体征报告" },
  revolutions_deployed:{ en: "DESIGN SCIENCE REVOLUTIONS DEPLOYED",   km: "បដិវត្តដំណើរការ",             fr: "RÉVOLUTIONS SCIENTIFIQUES DÉPLOYÉES",     de: "WISSENSCHAFTSREVOLUTIONEN EINGESETZT", zh: "已部署设计科学革命" },
  skeptics_verdict:    { en: "THE SKEPTIC'S VERDICT",                 km: "សាលក្រមអ្នករិះគន់",          fr: "LE VERDICT DU SCEPTIQUE",                de: "URTEIL DES SKEPTIKERS",       zh: "怀疑者的裁决" },
  play_again:          { en: "PLAY AGAIN — NEW THEORY",               km: "លេងម្ដងទៀត",                fr: "REJOUER — NOUVELLE THÉORIE",              de: "NOCHMAL — NEUE THEORIE",      zh: "再玩一次 — 新理论" },
  try_again:           { en: "TRY AGAIN",                             km: "ព្យាយាមម្ដងទៀត",            fr: "RÉESSAYER",                              de: "NOCHMAL VERSUCHEN",           zh: "再试一次" },
  above_target:        { en: "% ABOVE TARGET",                        km: "% លើសគោលដៅ",               fr: "% AU-DESSUS OBJECTIF",                   de: "% ÜBER ZIEL",                 zh: "% 超过目标" },
  short_of:            { en: "% SHORT",                               km: "% ខ្វះ",                    fr: "% EN DESSOUS",                           de: "% UNTER ZIEL",                zh: "% 不足" },

  /* ── SynergyPanel ────────────────────────────────────────────────────── */
  investment_catalog:  { en: "INVESTMENT CATALOG",        km: "បញ្ជីការវិនិយោគ",          fr: "CATALOGUE D'INVESTISSEMENT",       de: "INVESTITIONSKATALOG",            zh: "投资目录" },
  programs_active_lbl: { en: "PROGRAMS ACTIVE",           km: "កម្មវិធីសកម្ម",            fr: "PROGRAMMES ACTIFS",               de: "PROGRAMME AKTIV",                zh: "活跃项目" },
  innovation_budget:   { en: "INNOVATION BUDGET",         km: "ថវិកាច្នៃប្រតិដ្ឋ",         fr: "BUDGET D'INNOVATION",             de: "INNOVATIONSBUDGET",              zh: "创新预算" },
  tipping_point:       { en: "TIPPING POINT",             km: "ចំណុចផ្លាស់ប្ដូរ",          fr: "POINT DE BASCULEMENT",            de: "KIPPPUNKT",                      zh: "临界点" },
  cascade_active_lbl:  { en: "CASCADE ACTIVE",            km: "ការជ្រោះសកម្ម",            fr: "CASCADE ACTIVE",                  de: "KASKADE AKTIV",                  zh: "级联已激活" },
  effects_timeline:    { en: "EFFECTS TIMELINE",           km: "ពេលវេលាផលប៉ះពាល់",         fr: "CALENDRIER DES EFFETS",           de: "EFFEKTZEITLINIE",                zh: "效果时间线" },
  cross_sector_combos: { en: "CROSS-SECTOR COMBOS",       km: "ការរួមផ្សំអន្តរវិស័យ",       fr: "COMBINAISONS INTERSECTORIELLES",  de: "SEKTOR-KOMBOS",                  zh: "跨行业组合" },
  active_boosts_lbl:   { en: "ACTIVE BOOSTS",             km: "ការជំរុញសកម្ម",            fr: "AMPLIFICATIONS ACTIVES",          de: "AKTIVE VERSTÄRKUNGEN",           zh: "活跃加速" },
  queued_effects_lbl:  { en: "QUEUED EFFECTS",            km: "ផលប៉ះពាល់រង់ចាំ",           fr: "EFFETS EN ATTENTE",               de: "WARTENDE EFFEKTE",               zh: "排队效果" },
  invest_now:          { en: "INVEST",                    km: "វិនិយោគ",                  fr: "INVESTIR",                        de: "INVESTIEREN",                    zh: "投资" },
  insufficient_budget: { en: "INSUFFICIENT BUDGET",       km: "ថវិកាមិនគ្រប់",             fr: "BUDGET INSUFFISANT",              de: "BUDGET UNZUREICHEND",            zh: "预算不足" },
  awaiting_investment: { en: "awaiting first investment", km: "រង់ចាំការវិនិយោគ",          fr: "en attente d'investissement",     de: "auf Investition wartend",        zh: "等待首笔投资" },
  all_effects_fired:   { en: "All delayed effects have fired.", km: "ផលប៉ះពាល់ទាំងអស់បានដំណើរការ", fr: "Tous les effets différés déclenchés.", de: "Alle verzögerten Effekte ausgelöst.", zh: "所有延迟效果已触发。" },
  invest_to_start:     { en: "Invest in a program to start the queue. Delayed effects fire as simulation advances.", km: "វិនិយោគដើម្បីចាប់ផ្ដើម", fr: "Investissez pour démarrer la file.", de: "In ein Programm investieren, um zu starten.", zh: "投资项目以启动队列。随着模拟推进，延迟效果将触发。" },
  active_invested_lbl: { en: "ACTIVE · INVESTED",         km: "សកម្ម · បានវិនិយោគ",       fr: "ACTIF · INVESTI",                 de: "AKTIV · INVESTIERT",             zh: "活跃 · 已投资" },
  ephem_tipping_lbl:   { en: "EPHEMERALIZATION TIPPING POINT", km: "ចំណុចផ្លាស់ប្ដូរ",   fr: "POINT DE BASCULEMENT ÉPHÉMÉRALISATION", de: "EPHEMERALISIERUNGS-KIPPPUNKT", zh: "非物质化临界点" },
  ephem_cascade_lbl:   { en: "EPHEMERALIZATION CASCADE ACTIVE — ALL VITALS +8%", km: "ការជ្រោះ — សញ្ញាទាំងអស់ +8%", fr: "CASCADE ACTIVE — TOUS VITAUX +8%", de: "KASKADE AKTIV — ALLE VITALWERTE +8%", zh: "非物质化级联已激活 — 所有生命体征 +8%" },
  ephem_desc_lbl:      { en: "Invest across sectors to unlock compounding cross-sector bonuses. When score reaches 100, a global tipping point fires.", km: "វិនិយោគដើម្បីបើកការរួមផ្សំ", fr: "Investissez dans tous les secteurs pour débloquer des bonus croisés.", de: "Sektorübergreifend investieren, um Boni freizuschalten.", zh: "跨行业投资以解锁复合跨行业奖励。得分达到100时，全球临界点触发。" },
  pts_suffix:          { en: "pts",                       km: "ពិន្ទុ",                   fr: "pts",                             de: "Pkt",                            zh: "分" },
  left_label:          { en: "left",                      km: "នៅ",                       fr: "restant",                         de: "übrig",                          zh: "剩余" },
  fires_label:         { en: "fires",                     km: "ចេញ",                      fr: "déclenche",                      de: "löst aus",                        zh: "触发" },
  fired_label:         { en: "FIRED",                     km: "ដំណើរការ",                 fr: "DÉCLENCHÉ",                      de: "AUSGELÖST",                      zh: "已触发" },
  fires_tilde:         { en: "FIRES ~",                   km: "ចេញ~",                     fr: "DÉCLENCHE ~",                    de: "LÖST AUS ~",                     zh: "触发 ~" },

  /* ── ResearchLab ─────────────────────────────────────────────────────── */
  unlock_criteria:     { en: "UNLOCK CRITERIA",           km: "លក្ខណៈបើក",               fr: "CRITÈRES DE DÉVERROUILLAGE",     de: "FREISCHALTKRITER.",              zh: "解锁条件" },
  global_impact:       { en: "GLOBAL IMPACT",             km: "ផលប៉ះពាល់សកល",            fr: "IMPACT MONDIAL",                 de: "GLOBALE AUSWIRKUNG",             zh: "全球影响" },
  efficiency_label:    { en: "EFFICIENCY",                km: "ប្រសិទ្ធភាព",              fr: "EFFICACITÉ",                     de: "EFFIZIENZ",                      zh: "效率" },
  extraction_label:    { en: "EXTRACTION",                km: "ការទាញ",                  fr: "EXTRACTION",                     de: "EXTRAKTION",                     zh: "提取" },
  ephem_badge:         { en: "EPHEMERALIZATION",          km: "ប្រើប្រាស់ល្អ",            fr: "ÉPHÉMÉRALISATION",               de: "EPHEMERALISIERUNG",              zh: "非物质化" },
  legacy_blocked:      { en: "LEGACY TECH — BLOCKED",     km: "បច្ចេកវិទ្យាចាស់ — ទប់ស្កាត់", fr: "TECH HÉRITÉE — BLOQUÉ",        de: "ALTTECHNOLOGIE — GESPERRT",      zh: "传统技术 — 已锁定" },
  origin_label:        { en: "ORIGIN",                    km: "ប្រភព",                   fr: "ORIGINE",                        de: "URSPRUNG",                       zh: "起源" },
  discover_now:        { en: "DISCOVER NOW",              km: "រកឃើញឥឡូវ",              fr: "DÉCOUVRIR MAINTENANT",           de: "JETZT ENTDECKEN",                zh: "立即发现" },
  criteria_not_met:    { en: "CRITERIA NOT MET",          km: "លក្ខណៈមិនបំពេញ",           fr: "CRITÈRES NON ATTEINTS",          de: "KRITERIEN NICHT ERFÜLLT",        zh: "条件未达到" },
  learn_more_btn:      { en: "LEARN MORE",                km: "ស្វែងយល់ទៀត",             fr: "EN SAVOIR PLUS",                 de: "MEHR ERFAHREN",                  zh: "了解更多" },
  discovered_badge:    { en: "DISCOVERED",               km: "រកឃើញ",                   fr: "DÉCOUVERT",                      de: "ENTDECKT",                       zh: "已发现" },
  ready_discover:      { en: "READY",                     km: "ត្រៀម",                    fr: "PRÊT",                           de: "BEREIT",                         zh: "就绪" },

  /* ── ScenarioBuilder ────────────────────────────────────────────────────*/
  deployed_label:      { en: "DEPLOYED",  km: "ដំណើរការ",  fr: "DÉPLOYÉ",    de: "EINGESETZT",   zh: "已部署" },
  pending_label:       { en: "PENDING",   km: "រង់ចាំ",    fr: "EN ATTENTE", de: "AUSSTEHEND",   zh: "待定" },
  add_btn:             { en: "+ ADD",     km: "+ បន្ថែម",   fr: "+ AJOUTER",  de: "+ HINZUFÜGEN", zh: "+ 添加" },
  scenario_active_btn: { en: "ACTIVE ✓", km: "សកម្ម ✓",   fr: "ACTIF ✓",   de: "AKTIV ✓",      zh: "活跃 ✓" },
  hide_details:        { en: "HIDE DETAILS",          km: "លាក់",         fr: "MASQUER",                de: "AUSBLENDEN",     zh: "隐藏详情" },
  view_breakthroughs:  { en: "VIEW BREAKTHROUGHS",    km: "មើលដំណឹង",    fr: "VOIR LES PERCÉES",       de: "DURCHBRÜCHE ANZEIGEN", zh: "查看突破" },
  custom_theory_lbl:   { en: "CUSTOM THEORY",         km: "ទ្រឹស្ដីផ្ទាល់", fr: "THÉORIE PERSONNALISÉE", de: "EIGENE THEORIE", zh: "自定义理论" },
  add_breakthrough:    { en: "ADD BREAKTHROUGH",      km: "បន្ថែមការរកឃើញ", fr: "AJOUTER PERCÉE",      de: "DURCHBRUCH HINZUFÜGEN", zh: "添加突破" },
  no_custom_bts:       { en: "No custom breakthroughs yet. Add one to build your theory.", km: "គ្មានការរកឃើញផ្ទាល់ខ្លួន", fr: "Aucune percée personnalisée. Ajoutez-en une.", de: "Keine eigenen Durchbrüche. Einen hinzufügen.", zh: "暂无自定义突破。添加一个以构建您的理论。" },

  /* ── ResearchLab main panel ──────────────────────────────────────────────*/
  research_lab_section:   { en: "DESIGN SCIENCE RESEARCH LAB", km: "មន្ទីរពិសោធន៍", fr: "LABORATOIRE DES SCIENCES DE CONCEPTION", de: "DESIGNWISSENSCHAFTSLABOR",        zh: "设计科学研究实验室" },
  cumulative_extraction:  { en: "CUMULATIVE EXTRACTION REDUCTION", km: "ការកាត់បន្ថយការទាញ", fr: "RÉDUCTION CUMULATIVE D'EXTRACTION", de: "KUMULAT. EXTRAKTIONSREDUZIERUNG", zh: "累计提取量减少" },

  /* ── Section Headers ─────────────────────────────────────────────────── */
  advisory_council: { en: "ADVISORY COUNCIL DEBATE", km: "ក្រុមប្រឹក្សាផ្តល់យោបល់", fr: "DÉBAT DU CONSEIL CONSULTATIF", de: "BERATENDER AUSSCHUSS",   zh: "顾问委员会辩论" },
  author_name:           { en: "R. BUCKMINSTER FULLER",      km: "រ. បាក់មិនស្ទឺ ហ្វុលល័រ",       fr: "R. BUCKMINSTER FULLER",                de: "R. BUCKMINSTER FULLER",    zh: "R. 巴克敏斯特·富勒" },
  intellectual_lineage:  { en: "INTELLECTUAL LINEAGE",       km: "បណ្តាញបញ្ញវន្ត",                fr: "LIGNÉE INTELLECTUELLE",                de: "INTELLEKTUELLE LINIE",     zh: "思想传承" },
  further_reading:       { en: "FURTHER READING — DESIGN SCIENCE TRADITION", km: "ការអានបន្ថែម — ប្រពៃណីវិទ្យាសាស្ត្ររចនា", fr: "LECTURES COMPLÉMENTAIRES — TRADITION SCIENCE DU DESIGN", de: "WEITERE LEKTÜRE — DESIGN-WISSENSCHAFTS-TRADITION", zh: "延伸阅读 — 设计科学传统" },

  /* ── FullerPrinciplesPanel ────────────────────────────────────────────── */
  fuller_principles:        { en: "FULLER PRINCIPLES",         km: "គោលការណ៍ហ្វុលល័រ",              fr: "PRINCIPES DE FULLER",                   de: "FULLER-PRINZIPIEN",        zh: "富勒原则" },
  design_science_doctrine:  { en: "DESIGN SCIENCE DOCTRINE",  km: "គោលលទ្ធិវិទ្យាសាស្ត្ររចនា",     fr: "DOCTRINE DE LA SCIENCE DU DESIGN",      de: "DESIGN-WISSENSCHAFTS-DOKTRIN", zh: "设计科学教义" },
  fp_spaceship_title:       { en: "SPACESHIP EARTH",          km: "ផែនដីជាយានអវកាស",               fr: "VAISSEAU SPATIAL TERRE",                de: "RAUMSCHIFF ERDE",          zh: "地球号太空船" },
  fp_spaceship_desc:        { en: "Earth is a closed system. Every resource used is finite. Design with the whole system in mind.", km: "ផែនដីគឺជាប្រព័ន្ធបិទ។ ធនធានទាំងអស់មានកម្រិត។ រចនាដោយគិតដល់ប្រព័ន្ធទាំងមូល។", fr: "La Terre est un système fermé. Chaque ressource est finie. Concevez en gardant le système entier à l'esprit.", de: "Die Erde ist ein geschlossenes System. Jede Ressource ist endlich. Designen Sie mit dem Gesamtsystem im Hinterkopf.", zh: "地球是一个封闭系统。每种使用的资源都是有限的。以整体系统为出发点进行设计。" },
  fp_ephem_title:           { en: "EPHEMERALIZATION",         km: "ការប្រើប្រាស់ល្អ",               fr: "ÉPHÉMÉRALISATION",                      de: "EPHEMERALISIERUNG",        zh: "非物质化" },
  fp_ephem_desc:            { en: "Do more and more with less and less until eventually doing everything with nothing.", km: "ធ្វើកាន់តែច្រើនជាមួយនឹងតិចរហូតដល់ធ្វើអ្វីៗដោយមិនមានអ្វី។", fr: "Faire de plus en plus avec de moins en moins jusqu'à tout faire avec rien.", de: "Mit immer weniger immer mehr erreichen, bis alles mit nichts getan wird.", zh: "用越来越少的资源做越来越多的事，最终用什么都没有的东西做所有事。" },
  fp_synergy_title:         { en: "SYNERGY",                  km: "សម្ព័ន្ធភាព",                    fr: "SYNERGIE",                              de: "SYNERGIE",                 zh: "协同效应" },
  fp_synergy_desc:          { en: "The behavior of a whole system unpredicted by any of its parts. Improving education improves health, food security, and energy efficiency.", km: "ឥរិយាបទរបស់ប្រព័ន្ធទាំងមូលដែលផ្នែកណាមួយមិនអាចទស្សន៍ទាយបាន។ ការអប់រំបង្កើនសុខភាព ស្បៀង និងថាមពល។", fr: "Le comportement d'un système entier imprévisible par ses parties. Améliorer l'éducation améliore la santé, la sécurité alimentaire et l'efficacité énergétique.", de: "Das Verhalten eines Gesamtsystems, das durch keinen seiner Teile vorhergesagt werden kann. Bildungsverbesserungen verbessern Gesundheit, Ernährungssicherheit und Energieeffizienz.", zh: "整体系统的行为无法由其任何部分预测。改善教育可以改善健康、粮食安全和能源效率。" },
  fp_design_title:          { en: "DESIGN SCIENCE",           km: "វិទ្យាសាស្ត្ររចនា",               fr: "SCIENCE DU DESIGN",                     de: "DESIGN-WISSENSCHAFT",      zh: "设计科学" },
  fp_design_desc:           { en: "Use design thinking and technology — not politics — to solve global problems. Make the world work for 100% of humanity.", km: "ប្រើការគិតរចនា និងបច្ចេកវិទ្យា — មិនមែននយោបាយ — ដើម្បីដោះស្រាយបញ្ហាសកល។ ធ្វើឱ្យពិភពលោកដំណើរការសម្រាប់ ១០០% នៃមនុស្សជាតិ។", fr: "Utilisez la pensée design et la technologie — pas la politique — pour résoudre les problèmes mondiaux. Faites fonctionner le monde pour 100% de l'humanité.", de: "Design-Denken und Technologie — nicht Politik — um globale Probleme zu lösen. Lassen Sie die Welt für 100% der Menschheit funktionieren.", zh: "利用设计思维和技术——而非政治——解决全球问题。让世界为100%的人类服务。" },
  design_science_manifesto: { en: "DESIGN SCIENCE MANIFESTO", km: "ប្រកាសវិទ្យាសាស្ត្ររចនា",         fr: "MANIFESTE DE LA SCIENCE DU DESIGN",      de: "DESIGN-WISSENSCHAFTS-MANIFEST", zh: "设计科学宣言" },
  utopia_oblivion:          { en: '"Whether it is to be Utopia or Oblivion will be a touch-and-go relay race right up to the final moment."', km: '"ថាតើវាជាយូតូបៀ ឬការអន្ត:ធានរ វានឹងជាការប្រណាំងដ៏ស្វែងតឹងតែងរហូតដល់វិនាទីចុងក្រោយ។"', fr: '"Que ce soit l\'utopie ou l\'oubli sera une course de relais incertaine jusqu\'au dernier moment."', de: '"Ob es Utopie oder Oblivion sein wird, wird ein Kopf-an-Kopf-Rennen bis zum letzten Moment sein."', zh: '"无论是乌托邦还是遗忘，都将是直到最后一刻的紧张接力赛。"' },
  synergy_threshold:        { en: "SYNERGY THRESHOLD REACHED — Education improvements are cascading across health, food, and energy efficiency sectors.", km: "ដល់កម្រិតសម្ព័ន្ធ — ការអប់រំកំពុងផ្សាភ្ជាប់ទៅសុខភាព ស្បៀង និងថាមពល។", fr: "SEUIL DE SYNERGIE ATTEINT — Les améliorations éducatives se propagent à la santé, à l'alimentation et à l'efficacité énergétique.", de: "SYNERGIE-SCHWELLENWERT ERREICHT — Bildungsverbesserungen kaskadieren durch Gesundheit, Ernährung und Energieeffizienz.", zh: "协同阈值已达到 — 教育改善正向健康、粮食和能源效率部门级联蔓延。" },
  ephem_active_prefix:      { en: "EPHEMERALIZATION ACTIVE — Technology multiplier is accelerating all resource allocation efficiency by", km: "ការប្រើប្រាស់ល្អ សកម្ម — ប្រព័ន្ធពង្រីកបច្ចេកវិទ្យាកំពុងបង្កើនប្រសិទ្ធភាពគ្រប់ធនធានដោយ", fr: "ÉPHÉMÉRALISATION ACTIVE — Le multiplicateur technologique accélère toutes les ressources de", de: "EPHEMERALISIERUNG AKTIV — Technologie-Multiplikator beschleunigt alle Ressourceneffizienz um", zh: "非物质化已激活 — 技术倍增器正在加速所有资源分配效率，提升了" },

  /* ── LocationSearch ───────────────────────────────────────────────────── */
  location_search:          { en: "LOCATION SEARCH",          km: "ស្វែងរកទីតាំង",                  fr: "RECHERCHE D'EMPLACEMENT",               de: "STANDORTSUCHE",            zh: "位置搜索" },
  live_climate_data:        { en: "LIVE CLIMATE DATA",        km: "ទិន្នន័យអាកាសធាតុផ្ទាល់",         fr: "DONNÉES CLIMATIQUES EN DIRECT",         de: "LIVE-KLIMADATEN",          zh: "实时气候数据" },
  look_up_city:             { en: "LOOK UP ANY CITY'S CLIMATE VITAL SIGNS", km: "ស្វែងរកទិន្នន័យអាកាសធាតុ", fr: "RECHERCHER LES SIGNES VITAUX CLIMATIQUES", de: "KLIMAVITALZEICHEN EINER STADT SUCHEN", zh: "查询任意城市的气候生命体征" },
  demo_mode_suffix:         { en: "· DEMO MODE",              km: "· គំរូ",                         fr: "· MODE DÉMO",                           de: "· DEMO-MODUS",             zh: "· 演示模式" },
  no_api_key:               { en: "NO API KEY",               km: "គ្មាន API KEY",                  fr: "PAS DE CLÉ API",                        de: "KEIN API-SCHLÜSSEL",       zh: "无 API 密钥" },
  go_btn:                   { en: "GO",                       km: "ទៅ",                             fr: "ALLER",                                 de: "LOS",                      zh: "前往" },
  city_not_found:           { en: "City not found.",          km: "រករកទីក្រុងមិនឃើញ។",             fr: "Ville introuvable.",                    de: "Stadt nicht gefunden.",    zh: "城市未找到。" },
  city_not_found_demo:      { en: "Without an API key, try one of the examples below.", km: "ដោយគ្មានកូន API សូមសាកល្បងឧទាហរណ៍ខាងក្រោម។", fr: "Sans clé API, essayez l'un des exemples ci-dessous.", de: "Ohne API-Schlüssel versuchen Sie eines der Beispiele unten.", zh: "没有 API 密钥，请尝试以下示例。" },
  city_not_found_live:      { en: "Check spelling or try a nearby city.", km: "ពិនិត្យអក្ខរាវិរុទ្ធ ឬសាកល្បងទីក្រុងនៅជិត។", fr: "Vérifiez l'orthographe ou essayez une ville voisine.", de: "Überprüfen Sie die Schreibweise oder versuchen Sie eine nahegelegene Stadt.", zh: "检查拼写或尝试附近的城市。" },
  example_cities:           { en: "EXAMPLE CITIES (DEMO)",   km: "ទីក្រុងគំរូ (ការធ្វើតាម)",        fr: "VILLES EXEMPLES (DÉMO)",                de: "BEISPIELSTÄDTE (DEMO)",    zh: "示例城市（演示）" },
  search_placeholder_live:  { en: "Search any city...",       km: "ស្វែងរកទីក្រុង...",               fr: "Rechercher une ville...",               de: "Stadt suchen...",          zh: "搜索任意城市..." },
  search_placeholder_demo:  { en: "Search city (e.g. Kampong Chhnang)", km: "ស្វែងរក (ឧ. កំពង់ឆ្នាំង)", fr: "Chercher ville (ex: Phnom Penh)", de: "Stadt suchen (z.B. Phnom Penh)", zh: "搜索城市（例如：Kampong Chhnang）" },
  searching_btn:            { en: "Searching...",        km: "កំពុងស្វែងរក...",          fr: "Recherche...",                    de: "Suche läuft...",           zh: "搜索中..." },
  workshop_mode_label:      { en: "WORKSHOP MODE",       km: "របៀបសិក្ខាសាលា",            fr: "MODE ATELIER",                    de: "WORKSHOP-MODUS",           zh: "工作坊模式" },
  workshop_active:          { en: "Infinite budget · No game-over · Educator mode", km: "ថវិកាគ្មានដែន · គ្មានការបរាជ័យ · សម្រាប់គ្រូ", fr: "Budget infini · Pas de défaite · Mode éducateur", de: "Unbegrenzt Budget · Kein Spielende · Lehrermodus", zh: "无限预算 · 无游戏结束 · 教育者模式" },
  workshop_inactive:        { en: "Standard play · Budget limits apply", km: "លែងធម្មតា · ដែនថវិកា", fr: "Jeu standard · Limites de budget", de: "Standard-Spiel · Budgetlimits gelten", zh: "标准游戏 · 预算限制适用" },
  open_meteo_aqi:           { en: "Open-Meteo AQI",      km: "Open-Meteo AQI",           fr: "Open-Meteo AQI",                  de: "Open-Meteo AQI",           zh: "Open-Meteo AQI" },
  fetching_nasa:            { en: "Loading climate data...", km: "កំពុងទាញទិន្នន័យ...",   fr: "Chargement des données...",       de: "Klimadaten werden geladen...", zh: "加载气候数据..." },
  fetching_climate:         { en: "Fetching live data...", km: "ទាញទិន្នន័យផ្ទាល់...",     fr: "Récupération des données...",     de: "Live-Daten werden abgerufen...", zh: "获取实时数据..." },
  global_averages_label:    { en: "GLOBAL AVERAGES",      km: "មធ្យមភាគសកល",              fr: "MOYENNES MONDIALES",              de: "GLOBALE DURCHSCHNITTE",    zh: "全球平均值" },
  mean_temperature:         { en: "MEAN TEMPERATURE",     km: "សីតុណ្ហភាពមធ្យម",          fr: "TEMPÉRATURE MOYENNE",             de: "MITTELTEMPERATUR",         zh: "平均气温" },
  anomaly_label:            { en: "vs baseline",          km: "ធៀបនឹងមូលដ្ឋាន",           fr: "vs référence",                    de: "vs. Basis",                zh: "vs 基线" },
  solar_insolation:         { en: "SOLAR INSOLATION",     km: "កម្លាំងព្រះអាទិត្យ",        fr: "INSOLATION SOLAIRE",              de: "SONNENEINSTRAHLUNG",       zh: "太阳辐照度" },
  solar_sub:                { en: "daily avg kWh/m²",     km: "មធ្យមថ្ងៃ kWh/m²",         fr: "moy. journalière kWh/m²",         de: "Tagesdurchschnitt kWh/m²", zh: "日均 kWh/m²" },
  precipitation:            { en: "PRECIPITATION",        km: "ភ្លៀង",                     fr: "PRÉCIPITATIONS",                  de: "NIEDERSCHLAG",             zh: "降水量" },
  temp_anomaly:             { en: "TEMP ANOMALY",         km: "សីតុណ្ហភាពខ្ញែ",            fr: "ANOMALIE DE TEMP.",               de: "TEMPERATURANOMALIE",       zh: "气温异常" },
  exceeds_paris:            { en: "Exceeds Paris +1.5°C", km: "លើសសម្ព័ន្ធប៉ារីស +1.5°C",  fr: "Dépasse Paris +1,5°C",            de: "Überschreitet Paris +1,5°C", zh: "超过巴黎 +1.5°C" },
  within_paris:             { en: "Within Paris target",  km: "ក្នុងគោលដៅប៉ារីស",          fr: "Dans la cible de Paris",          de: "Im Pariser Ziel",          zh: "在巴黎目标范围内" },
  click_map_prompt:         { en: "Click any country on the map or search a city above to see live data.", km: "ចុចប្រទេសណាមួយនៅលើផែនទី ឬស្វែងរកទីក្រុង ដើម្បីមើលទិន្នន័យផ្ទាល់។", fr: "Cliquez sur un pays de la carte ou cherchez une ville pour voir les données en direct.", de: "Klicken Sie auf ein Land oder suchen Sie eine Stadt für Live-Daten.", zh: "点击地图上的任意国家或在上方搜索城市以查看实时数据。" },
  surface_conditions:       { en: "SURFACE CONDITIONS",   km: "លក្ខខណ្ឌផ្ទៃ",              fr: "CONDITIONS DE SURFACE",           de: "OBERFLÄCHENBEDINGUNGEN",   zh: "地面状况" },
  fallback_label:           { en: "ESTIMATE",             km: "ប្រមាណ",                   fr: "ESTIMATION",                      de: "SCHÄTZWERT",               zh: "估算" },
  high_solar:               { en: "high solar potential", km: "សក្តានុពលព្រះអាទិត្យខ្ពស់",  fr: "fort potentiel solaire",          de: "hohes Solarpotenzial",     zh: "高太阳能潜力" },
  moderate_solar:           { en: "moderate solar",       km: "ព្រះអាទិត្យមធ្យម",           fr: "solaire modéré",                  de: "mäßige Sonne",             zh: "中等太阳能" },
  us_aqi_label:             { en: "US AQI",               km: "US AQI",                   fr: "IQA US",                          de: "US-Luftqualität",          zh: "美国 AQI" },
  air_quality_index:        { en: "AIR QUALITY INDEX",    km: "សន្ទស្សន៍គុណភាពខ្យល់",      fr: "INDICE DE QUALITÉ DE L'AIR",      de: "LUFTQUALITÄTSINDEX",       zh: "空气质量指数" },

  /* ── Vital Synergy Combos ──────────────────────────────────────────────── */
  synergy_unlocked_hdr:      { en: "SYNERGY UNLOCKED",          km: "ទំនាក់ទំនងបានដោះសោ",           fr: "SYNERGIE DÉBLOQUÉE",              de: "SYNERGIE FREIGESCHALTET",  zh: "协同效应已解锁" },
  synergy_effect_lbl:        { en: "PERMANENT EFFECT",          km: "ផលប៉ះពាល់អចិន្ត្រៃយ៍",           fr: "EFFET PERMANENT",                 de: "DAUERHAFTER EFFEKT",       zh: "永久效果" },
  synergy_bucky_lbl:         { en: "BUCKY'S REACTION",          km: "ប្រតិកម្ម Bucky",                fr: "RÉACTION DE BUCKY",               de: "BUCKY'S REAKTION",         zh: "巴基的反应" },
  synergy_continue:          { en: "CONTINUE MISSION",          km: "បន្តបេសកម្ម",                   fr: "CONTINUER LA MISSION",            de: "MISSION FORTSETZEN",       zh: "继续任务" },

  /* Combo names */
  syn_livingry_name:         { en: "LIVINGRY MULTIPLIER",       km: "មេគុណការរស់នៅ",                 fr: "MULTIPLICATEUR DE MODE DE VIE",   de: "LEBENSGRUNDLAGEN-MULTIPLIKATOR", zh: "生计倍增器" },
  syn_spaceship_grid_name:   { en: "SPACESHIP GRID",            km: "ក្រឡាចត្រង្គយានអវកាស",           fr: "GRILLE DU VAISSEAU SPATIAL",       de: "RAUMSCHIFF-NETZWERK",      zh: "太空船网格" },
  syn_edu_cascade_name:      { en: "EDUCATION CASCADE",         km: "滝ខ្សែបណ្ដោះ​ការអប់រំ",           fr: "CASCADE ÉDUCATIVE",               de: "BILDUNGS-KASKADE",         zh: "教育级联" },
  syn_blue_green_name:       { en: "BLUE-GREEN ALLIANCE",       km: "សម្ព័ន្ធ​ខៀវ-បៃតង",               fr: "ALLIANCE BLEUE-VERTE",            de: "BLAU-GRÜNE ALLIANZ",       zh: "蓝绿联盟" },
  syn_ephem_nexus_name:      { en: "EPHEMERALIZATION NEXUS",    km: "ចំណុចប្រសព្វ​អេហ្វីមើរ",           fr: "NEXUS D'ÉPHÉMÉRALISATION",        de: "EPHEMERALISIERUNGS-NEXUS", zh: "非物质化枢纽" },
  syn_design_synthesis_name: { en: "DESIGN SCIENCE SYNTHESIS",  km: "ការសំយោគ​វិទ្យាសាស្ត្ររចនា",       fr: "SYNTHÈSE DE SCIENCE DU DESIGN",   de: "DESIGN-WISSENSCHAFTS-SYNTHESE", zh: "设计科学综合" },
  syn_trim_tab_name:         { en: "TRIM TAB BREAKTHROUGH",     km: "ការរីកចម្រើន​ Trim Tab",           fr: "PERCÉE DU GOUVERNAIL",            de: "TRIM-TAB-DURCHBRUCH",      zh: "调节片突破" },

  /* Combo descriptions */
  syn_livingry_desc:         { en: "Clean water infrastructure has educated communities to become health innovators. Sanitation knowledge multiplied through literacy networks — Global Health surges permanently.", km: "ហេដ្ឋារចនាសម្ព័ន្ធទឹកស្អាតបានអប់រំសហគមន៍ឱ្យក្លាយជាអ្នកបង្កើតថ្មីខាងសុខភាព។ ចំណេះដឹង​អនាម័យ​ត្រូវ​ពង្រីក​តាម​បណ្ដាញ​សំណេរ។", fr: "L'infrastructure d'eau potable a éduqué les communautés à devenir des innovateurs de santé. Le savoir sanitaire se multiplie à travers les réseaux d'alphabétisation.", de: "Saubere Wasserinfrastruktur hat Gemeinschaften zu Gesundheitsinnovatoren ausgebildet. Sanitärwissen multipliziert sich durch Alphabetisierungsnetzwerke.", zh: "清洁水利基础设施教育社区成为健康创新者。卫生知识通过识字网络倍增——全球健康永久飙升。" },
  syn_spaceship_grid_desc:   { en: "Renewable energy at scale, backed by political unity, has created a self-reinforcing planetary grid. Energy scarcity becomes a memory — output multiplies across every sector.", km: "ថាមពលកកើតឡើងវិញក្នុងទំហំធំ ដែលគាំទ្រដោយឯកភាពនយោបាយ បានបង្កើតក្រឡាចត្រង្គផែនដីដែលពង្រីកខ្លួន។", fr: "Les énergies renouvelables à grande échelle, soutenues par l'unité politique, ont créé un réseau planétaire autorenforcé.", de: "Erneuerbare Energien im großen Maßstab, unterstützt durch politische Einheit, haben ein sich selbst verstärkendes Planetennetz geschaffen.", zh: "规模化可再生能源在政治统一的支持下创造了自我强化的星球网格。能源匮乏成为历史——各行各业的产出倍增。" },
  syn_edu_cascade_desc:      { en: "Educated populations become precision farmers. Literacy drives food system efficiency — fewer inputs, higher yields, lower waste. A virtuous cycle now accelerates food and health simultaneously.", km: "ប្រជាជនដែលមានការអប់រំក្លាយជាអ្នកធ្វើកសិកម្មប្រកបដោយភាពច្បាស់លាស់។ ការអក្ខរកម្មមានឥទ្ធិពលជំរុញប្រសិទ្ធភាព​ប្រព័ន្ធ​ស្បៀង។", fr: "Les populations éduquées deviennent des agriculteurs de précision. L'alphabétisation améliore l'efficacité du système alimentaire.", de: "Gebildete Bevölkerungen werden zu Präzisionsbauern. Alphabetisierung treibt die Effizienz des Lebensmittelsystems an.", zh: "受过教育的人口成为精准农民。识字率推动粮食系统效率——更少投入、更高产量、更低浪费。" },
  syn_blue_green_desc:       { en: "Healthy watersheds feed healthy ecosystems. Water security and biodiversity have entered a co-evolutionary spiral — each reinforces the other in ways no single policy could predict.", km: "អាងទឹកដែលមានសុខភាពល្អផ្គត់ផ្គង់អេកូប្រព័ន្ធដែលមានសុខភាពល្អ។ សន្តិសុខទឹក​និង​ជីវវិទ្យ​ចម្រុះ​បានចូលក្នុង​ម្លិះ​វិវัฒนEvolution​ទៅវិញ​ទៅ​មក​។", fr: "Des bassins versants sains alimentent des écosystèmes sains. La sécurité de l'eau et la biodiversité ont entamé une spirale co-évolutive.", de: "Gesunde Einzugsgebiete ernähren gesunde Ökosysteme. Wassersicherheit und Biodiversität haben eine ko-evolutionäre Spirale betreten.", zh: "健康的分水岭滋养健康的生态系统。水资源安全和生物多样性进入协同演化的螺旋——彼此相互强化，非单一政策能预测。" },
  syn_ephem_nexus_desc:      { en: "Abundant clean energy powers research infrastructure. Doing more with less — Fuller's ephemeralization — is now operational at civilizational scale. Technology multiplies its own gains.", km: "ថាមពល​ស្អាតដ៏ច្រើន​ជំរុញ​ហេដ្ឋារចនាសម្ព័ន្ធ​ស្រាវជ្រាវ។ ការ​ធ្វើ​ច្រើន​ជាមួយ​តិច — Ephemeralization របស់ Fuller — ឥឡូវ​ដំណើរការ​ក្នុង​ទំហំ​អារ្យធម៌​។", fr: "Une énergie propre abondante alimente l'infrastructure de recherche. Faire plus avec moins — l'éphéméralisation de Fuller — est maintenant opérationnelle à l'échelle civilisationnelle.", de: "Reichlich saubere Energie versorgt die Forschungsinfrastruktur. Mehr mit weniger tun — Fullers Ephemeralisierung — ist jetzt auf zivilisatorischer Ebene operativ.", zh: "丰富的清洁能源驱动研究基础设施。用更少做更多——富勒的非物质化——现已在文明尺度上运行。技术倍增自身的收益。" },
  syn_design_synthesis_desc: { en: "When all planetary vital signs rise together, a threshold is crossed where progress becomes self-sustaining. Fuller called this the moment humanity stops being a problem and starts being the solution.", km: "នៅពេលសញ្ញាជីវិតនៃភពធ្លោ ត្រូវឡើងទៅជាមួយគ្នា ចំណុចកំណត់ ត្រូវឆ្លងកាត់ ដែលការវឌ្ឍនភាពក្លាយជាខ្ថខ្លួនឯង។ Fuller ហៅនេះថាជាពេលដែលមនុស្សជាតិឈប់ជាបញ្ហាហើយចាប់ផ្ដើមជាដំណោះស្រាយ។", fr: "Lorsque tous les signes vitaux planétaires s'élèvent ensemble, un seuil est franchi où le progrès devient auto-entretenu. Fuller a appelé cela le moment où l'humanité cesse d'être un problème et commence à être la solution.", de: "Wenn alle planetaren Lebenszeichen gemeinsam steigen, wird eine Schwelle überschritten, ab der Fortschritt selbsttragend wird. Fuller nannte dies den Moment, in dem die Menschheit aufhört, ein Problem zu sein und beginnt, die Lösung zu sein.", zh: "当所有星球生命体征共同提升时，进步跨越了自我维持的阈值。富勒称这是人类停止成为问题而开始成为解决方案的时刻。" },
  export_report:            { en: "EXPORT REPORT CARD",     km: "ទាញយករបាយការណ៍",              fr: "EXPORTER LE RAPPORT",           de: "BERICHT EXPORTIEREN",      zh: "导出成绩单" },
  export_report_short:      { en: "EXPORT PDF",             km: "ទាញយក PDF",                   fr: "EXPORT PDF",                    de: "PDF EXPORTIEREN",          zh: "导出 PDF" },
  generating_pdf:           { en: "GENERATING…",            km: "កំពុងបង្កើត…",                fr: "GÉNÉRATION…",                   de: "WIRD ERSTELLT…",           zh: "生成中…" },
  commander_name_label:     { en: "YOUR NAME (OPTIONAL)",   km: "ឈ្មោះរបស់អ្នក (ជាជម្រើស)",    fr: "VOTRE NOM (FACULTATIF)",        de: "IHR NAME (OPTIONAL)",      zh: "您的姓名（可选）" },
  commander_placeholder:    { en: "Commander name…",        km: "ឈ្មោះអ្នកបញ្ជា…",             fr: "Nom du commandant…",            de: "Kommandant Name…",         zh: "指挥官名称…" },

  /* ── World Game Mission Quote ─────────────────────────────────────────── */
  world_game_mission_label: {
    en: "WORLD GAME MISSION",
    km: "WORLD GAME MISSION / បេសកម្ម",
    fr: "MISSION / WORLD GAME",
    de: "WORLD GAME MISSION / AUFTRAG",
    zh: "世界游戏使命",
  },
  world_game_mission: {
    en: "\"To make the world work for 100% of humanity in the shortest possible time through spontaneous cooperation — without ecological offense or the disadvantage of anyone.\"",
    km: "«ធ្វើឲ្យពិភពលោកដំណើរការសម្រាប់មនុស្ស ១០០% ក្នុងរយៈពេលខ្លីបំផុតដោយការសហប្រតិបត្តិការដោយឯកឯង — ដោយគ្មានការប៉ះពាល់ដល់បរិស្ថាន ឬការចាញ់បង្ខំរបស់នរណាម្នាក់ឡើយ។»",
    fr: "\"Faire fonctionner le monde pour 100 % de l'humanité dans les plus brefs délais par une coopération spontanée — sans dommage écologique ni désavantage pour quiconque.\"",
    de: "\"Die Welt für 100 % der Menschheit in kürzester Zeit durch spontane Zusammenarbeit zum Funktionieren zu bringen — ohne ökologischen Schaden oder den Nachteil von irgendjemandem.\"",
    zh: "\"让世界在最短的时间内通过自发合作为100%的人类服务——无生态冒犯或任何人的不利。\"",
  },

  /* ── Real World Application Bridge ───────────────────────────────────── */
  real_world_bridge: {
    en: "REAL WORLD APPLICATION",
    km: "ការអនុវត្តក្នុងពិភពពិត",
    fr: "APPLICATION DANS LE MONDE RÉEL",
    de: "ANWENDUNG IN DER REALEN WELT",
    zh: "现实世界应用",
  },
  scc_title: {
    en: "School Connect Cambodia",
    km: "School Connect Cambodia",
    fr: "School Connect Cambodia",
    de: "School Connect Cambodia",
    zh: "School Connect Cambodia",
  },
  scc_description: {
    en: "A live bilingual platform improving health and medical literacy for students in the Mekong Delta. See Design Science in action.",
    km: "វេទិកាពីរភាសាដែលធ្វើអោយប្រសើរឡើងនូវអក្ខរកម្មសុខភាព និងវេជ្ជសាស្ត្រសម្រាប់សិស្ស។ សូមមើលវិទ្យាសាស្ត្ររចនាក្នុងសកម្មភាពជាក់ស្តែង។",
    fr: "Une plateforme bilingue en direct améliorant la littératie en santé et en médecine pour les étudiants. Découvrez la Science du Design en action.",
    de: "Eine zweisprachige Live-Plattform zur Verbesserung der Gesundheits- und Medizinkompetenz von Schülern. Erleben Sie Design-Wissenschaft in Aktion.",
    zh: "一个实时双语平台，改善湄公河三角洲学生的健康和医学素养。看设计科学在行动。",
  },
  visit_project: {
    en: "VISIT PROJECT",
    km: "ចូលមើលគម្រោង",
    fr: "VISITER LE PROJET",
    de: "PROJEKT BESUCHEN",
    zh: "访问项目",
  },
};

/**
 * Convenience helper — always returns a string.
 * Falls back: requested lang → English → key itself.
 *
 * @param {string} key   - key from uiStrings
 * @param {string} [lang] - 'en' | 'km' | 'fr' | 'de' | 'zh'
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
