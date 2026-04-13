/**
 * translations.js
 * Central UI string dictionary for the World Game.
 * Keys map to { en, km, fr, de, zh, es, hi } locale objects.
 * Usage:  ui("key", language)   — always returns a string
 */

export const uiStrings = {

  /* ── Vital Sign Names ─────────────────────────────────────────────────── */
  clean_energy:    { en: "CLEAN ENERGY",        km: "ថាមពលស្អាត",          fr: "ÉNERGIE PROPRE",         de: "SAUBERE ENERGIE",          zh: "清洁能源",         es: "ENERGÍA LIMPIA",                hi: "स्वच्छ ऊर्जा" },
  food_security:   { en: "FOOD SECURITY",        km: "សន្តិសុខស្បៀង",       fr: "SÉCURITÉ ALIMENTAIRE",   de: "ERNÄHRUNGSSICHERHEIT",     zh: "粮食安全",         es: "SEGURIDAD ALIMENTARIA",         hi: "खाद्य सुरक्षा" },
  clean_water:     { en: "CLEAN WATER",          km: "ទឹកស្អាត",             fr: "EAU PROPRE",             de: "SAUBERES WASSER",          zh: "清洁水源",         es: "AGUA LIMPIA",                   hi: "स्वच्छ जल" },
  education:       { en: "EDUCATION",            km: "ការអប់រំ",              fr: "ÉDUCATION",              de: "BILDUNG",                  zh: "教育",             es: "EDUCACIÓN",                     hi: "शिक्षा" },
  global_health:   { en: "GLOBAL HEALTH",        km: "សុខភាពសកល",           fr: "SANTÉ MONDIALE",         de: "GLOBALE GESUNDHEIT",       zh: "全球健康",         es: "SALUD GLOBAL",                  hi: "वैश्विक स्वास्थ्य" },
  biodiversity:    { en: "BIODIVERSITY",         km: "ជីវចម្រុះ",             fr: "BIODIVERSITÉ",           de: "BIODIVERSITÄT",            zh: "生物多样性",       es: "BIODIVERSIDAD",                 hi: "जैव विविधता" },

  /* ── Vital Sign Sub-labels (units) ────────────────────────────────────── */
  of_needs:        { en: "% OF NEEDS",           km: "% នៃតម្រូវការ",        fr: "% DES BESOINS",          de: "% DES BEDARFS",            zh: "% 需求满足",       es: "% DE NECESIDADES",              hi: "% आवश्यकताएं" },
  pop_fed:         { en: "% POP. FED",           km: "% ប្រជាជន",             fr: "% POP. NOURRIE",         de: "% BEVÖLK. ERNÄHRT",        zh: "% 人口饱食",       es: "% POB. ALIMENTADA",             hi: "% जनसंख्या पोषित" },
  pct_access:      { en: "% ACCESS",             km: "% ការចូលប្រើ",          fr: "% D'ACCÈS",              de: "% ZUGANG",                 zh: "% 获取率",         es: "% ACCESO",                      hi: "% पहुंच" },
  pct_literate:    { en: "% LITERATE",           km: "% អ្នកចេះអក្សរ",       fr: "% ALPHABÉTISÉ",          de: "% ALPHABETISIERT",         zh: "% 识字率",         es: "% ALFABETIZADO",                hi: "% साक्षर" },
  hdi_health:      { en: "HDI HEALTH",           km: "សន្ទស្សន៍ HDI",        fr: "SANTÉ IDH",              de: "HDI GESUNDHEIT",           zh: "HDI 健康",         es: "SALUD IDH",                     hi: "HDI स्वास्थ्य" },
  ecosystem:       { en: "ECOSYSTEM INDEX",      km: "សន្ទស្សន៍បរិស្ថាន",    fr: "INDICE ÉCOSYSTÈME",      de: "ÖKOSYSTEM-INDEX",          zh: "生态系统指数",     es: "ÍNDICE ECOSISTÉMICO",           hi: "पारिस्थितिकी सूचकांक" },

  /* ── VitalSignsPanel UI ────────────────────────────────────────────────── */
  global_vital_signs:   { en: "GLOBAL VITAL SIGNS",    km: "សញ្ញាសំខាន់សកល",       fr: "SIGNES VITAUX MONDIAUX",   de: "GLOBALE VITALDATEN",      zh: "全球生命体征",     es: "SIGNOS VITALES GLOBALES",   hi: "वैश्विक महत्वपूर्ण संकेत" },
  spaceship_earth:      { en: "SPACESHIP EARTH",        km: "យានអវកាសផែនដី",        fr: "VAISSEAU TERRE",           de: "RAUMSCHIFF ERDE",         zh: "地球号太空船",     es: "NAVE ESPACIAL TIERRA",      hi: "अंतरिक्ष यान पृथ्वी" },
  overall:              { en: "OVERALL",                km: "សរុប",                  fr: "GLOBAL",                   de: "GESAMT",                  zh: "总体",             es: "GENERAL",                   hi: "समग्र" },
  base:                 { en: "BASE",                   km: "មូលដ្ឋាន",               fr: "BASE",                     de: "BASIS",                   zh: "基础",             es: "BASE",                      hi: "आधार" },
  population_met:       { en: "POPULATION MET",         km: "ប្រជាជនដែលទទួលបាន",    fr: "POP. COUVERTE",            de: "BEVÖLKERUNG GEDECKT",     zh: "人口覆盖",         es: "POBLACIÓN ATENDIDA",        hi: "जनसंख्या कवर" },
  unmet_needs:          { en: "UNMET NEEDS",            km: "តម្រូវការមិនបានបំពេញ",  fr: "BESOINS NON COUVERTS",     de: "UNGEDECKTER BEDARF",      zh: "未满足需求",       es: "NECESIDADES NO CUBIERTAS",  hi: "अपूर्ण आवश्यकताएं" },

  /* ── Section Headers ──────────────────────────────────────────────────── */
  planetary_vital_signs: { en: "PLANETARY VITAL SIGNS", km: "សញ្ញាសំខាន់នៃបរិស្ថាន", fr: "SIGNES VITAUX PLANÉTAIRES", de: "PLANETARE VITALZEICHEN", zh: "行星生命体征",     es: "SIGNOS VITALES PLANETARIOS", hi: "ग्रहीय महत्वपूर्ण संकेत" },

  /* ── GaugeCard footer ──────────────────────────────────────────────────── */
  critical:   { en: "CRITICAL",   km: "វិបត្តិ",   fr: "CRITIQUE",    de: "KRITISCH",          zh: "危急",   es: "CRÍTICO",    hi: "गंभीर" },
  target:     { en: "TARGET",     km: "គោលដៅ",     fr: "OBJECTIF",    de: "ZIEL",              zh: "目标",   es: "OBJETIVO",   hi: "लक्ष्य" },
  pts:        { en: "pts",        km: "ពិន្ទុ",     fr: "pts",         de: "Pkt",               zh: "分",     es: "pts",        hi: "अंक" },
  year_label: { en: "YEAR",       km: "ឆ្នាំ",      fr: "ANNÉE",       de: "JAHR",              zh: "年份",   es: "AÑO",        hi: "वर्ष" },

  /* ── Resource Allocator panel ─────────────────────────────────────────── */
  resource_allocation:    { en: "RESOURCE ALLOCATION",    km: "ការបែងចែកធនធាន",          fr: "ALLOCATION DES RESSOURCES",        de: "RESSOURCENZUWEISUNG",               zh: "资源分配",           es: "ASIGNACIÓN DE RECURSOS",                    hi: "संसाधन आवंटन" },
  design_science_engine:  { en: "DESIGN SCIENCE ENGINE",  km: "ម៉ាស៊ីនវិទ្យាសាស្ត្ររចនា", fr: "MOTEUR DE SCIENCE DE CONCEPTION",  de: "DESIGN-WISSENSCHAFTS-ENGINE",       zh: "设计科学引擎",       es: "MOTOR DE CIENCIA DEL DISEÑO",               hi: "डिज़ाइन विज्ञान इंजन" },
  budget:                 { en: "BUDGET",                  km: "ថវិការ",                   fr: "BUDGET",                           de: "BUDGET",                            zh: "预算",               es: "PRESUPUESTO",                               hi: "बजट" },
  simulation_running:     { en: "SIMULATION RUNNING — PAUSE TO ADJUST", km: "ការក្លែងបន្លំដំណើរការ — ផ្អាកដើម្បីកែ", fr: "SIMULATION EN COURS — PAUSEZ POUR AJUSTER", de: "SIMULATION LÄUFT — PAUSIEREN ZUM ANPASSEN", zh: "模拟运行中 — 暂停以调整", es: "SIMULACIÓN EN CURSO — PAUSA PARA AJUSTAR", hi: "सिमुलेशन चल रहा है — समायोजन के लिए रोकें" },
  fuller_principle:       { en: "FULLER PRINCIPLE",        km: "គោលការណ៍ Fuller",         fr: "PRINCIPE FULLER",                  de: "FULLER-PRINZIP",                    zh: "富勒原则",           es: "PRINCIPIO DE FULLER",                       hi: "फुलर सिद्धांत" },
  mult_badge:             { en: "MULT",                    km: "ចំណែក",                   fr: "MULT",                             de: "MULT",                              zh: "倍数",               es: "MULT",                                      hi: "गुणक" },

  /* ── Slider labels ────────────────────────────────────────────────────── */
  renewable_energy:       { en: "Renewable Energy",        km: "ថាមពលកកើតឡើងវិញ",        fr: "Énergie renouvelable",             de: "Erneuerbare Energie",               zh: "可再生能源",         es: "Energía renovable",                         hi: "नवीकरणीय ऊर्जा" },
  food_distribution:      { en: "Food Distribution",       km: "ការចែកចាយអាហារ",          fr: "Distribution alimentaire",         de: "Lebensmittelverteilung",            zh: "食品分配",           es: "Distribución alimentaria",                  hi: "खाद्य वितरण" },
  water_infrastructure:   { en: "Water Infrastructure",    km: "ហេដ្ឋារចនាសម្ព័ន្ធទឹក",   fr: "Infrastructure hydraulique",       de: "Wasserinfrastruktur",               zh: "水利基础设施",       es: "Infraestructura hídrica",                   hi: "जल अवसंरचना" },
  education_slider:       { en: "Education",               km: "ការអប់រំ",                 fr: "Éducation",                        de: "Bildung",                           zh: "教育",               es: "Educación",                                 hi: "शिक्षा" },
  healthcare:             { en: "Healthcare",              km: "សុខាភិបាល",                fr: "Soins de santé",                   de: "Gesundheitspflege",                 zh: "医疗保健",           es: "Atención médica",                           hi: "स्वास्थ्य सेवा" },
  disarmament_fund:       { en: "Disarmament Fund",        km: "មូលនិធិរំសាយអាវុធ",       fr: "Fonds de désarmement",             de: "Abrüstungsfonds",                   zh: "裁军基金",           es: "Fondo de desarme",                          hi: "निरस्त्रीकरण कोष" },
  rd_ephemeralization:    { en: "R&D / Ephemeralization",  km: "ស.ស / ការប្រើប្រាស់ល្អ",  fr: "R&D / Éphéméralisation",           de: "F&E / Ephemeralisierung",           zh: "研发 / 非物质化",   es: "I+D / Efemerización",                       hi: "अनुसंधान / एफेमेरलाइज़ेशन" },

  /* ── Slider synergy lines ─────────────────────────────────────────────── */
  syn_energy:   { en: "↑ Water access, ↓ CO₂, ↑ Biodiversity", km: "↑ ទឹក, ↓ CO₂, ↑ ជីវចម្រុះ",   fr: "↑ Eau, ↓ CO₂, ↑ Biodiversité",   de: "↑ Wasser, ↓ CO₂, ↑ Biodiversität",  zh: "↑ 水资源, ↓ CO₂, ↑ 生物多样性",  es: "↑ Acceso agua, ↓ CO₂, ↑ Biodiversidad", hi: "↑ जल पहुंच, ↓ CO₂, ↑ जैव विविधता" },
  syn_food:     { en: "↑ Health, ↑ Education outcomes",          km: "↑ សុខភាព, ↑ ការអប់រំ",          fr: "↑ Santé, ↑ Résultats éducatifs",  de: "↑ Gesundheit, ↑ Bildung",            zh: "↑ 健康, ↑ 教育成果",             es: "↑ Salud, ↑ Resultados educativos",       hi: "↑ स्वास्थ्य, ↑ शिक्षा परिणाम" },
  syn_water:    { en: "↑ Health, ↑ Food security",               km: "↑ សុខភាព, ↑ ស្បៀង",             fr: "↑ Santé, ↑ Sécurité alimentaire", de: "↑ Gesundheit, ↑ Nahrungssicherheit", zh: "↑ 健康, ↑ 粮食安全",             es: "↑ Salud, ↑ Seguridad alimentaria",       hi: "↑ स्वास्थ्य, ↑ खाद्य सुरक्षा" },
  syn_edu:      { en: "↑ Birth rates stabilize, ↑ Efficiency",   km: "↑ ចំនួនកំណើតស្ថិតថេរ, ↑ ប្រសិទ្ធភាព", fr: "↑ Natalité stabilisée, ↑ Efficacité", de: "↑ Geburtenrate stabil, ↑ Effizienz", zh: "↑ 出生率稳定, ↑ 效率",           es: "↑ Tasas natalidad estables, ↑ Eficiencia", hi: "↑ जन्म दर स्थिर, ↑ दक्षता" },
  syn_health:   { en: "↑ Productivity, ↑ Education capacity",    km: "↑ ផលិតភាព, ↑ សមត្ថភាពការអប់រំ",  fr: "↑ Productivité, ↑ Capacité éduc.", de: "↑ Produktivität, ↑ Bildungskapazität", zh: "↑ 生产力, ↑ 教育能力",           es: "↑ Productividad, ↑ Capacidad educativa", hi: "↑ उत्पादकता, ↑ शिक्षा क्षमता" },
  syn_disarm:   { en: "↑ All sectors, ↑ Biodiversity",           km: "↑ គ្រប់វិស័យ, ↑ ជីវចម្រុះ",      fr: "↑ Tous secteurs, ↑ Biodiversité",  de: "↑ Alle Sektoren, ↑ Biodiversität",   zh: "↑ 所有部门, ↑ 生物多样性",       es: "↑ Todos los sectores, ↑ Biodiversidad",  hi: "↑ सभी क्षेत्र, ↑ जैव विविधता" },
  syn_rd:       { en: "✕ Multiplier on all other investments",    km: "✕ ចំណែកទៅលើការវិនិយោគទាំងអស់",  fr: "✕ Multiplicateur sur tout invest.", de: "✕ Multiplikator auf alle Investitionen", zh: "✕ 所有投资的倍增器",             es: "✕ Multiplicador en todas las inversiones", hi: "✕ सभी निवेशों पर गुणक" },

  /* ── Fuller quotes ─────────────────────────────────────────────────────── */
  fuller_quote: {
    en: '"We are called to be architects of the future, not its victims."',
    km: '"យើងត្រូវបានអំពាវនាវឱ្យក្លាយជាស្ថបតិករនៃអនាគត មិនមែនជាជនរងគ្រោះរបស់វាទេ។"',
    fr: '"Nous sommes appelés à être les architectes de l\'avenir, pas ses victimes."',
    de: '"Wir sind berufen, Architekten der Zukunft zu sein, nicht ihre Opfer."',
    zh: '"我们被召唤成为未来的建筑师，而非其受害者。"',
    es: '"Estamos llamados a ser arquitectos del futuro, no sus víctimas."',
    hi: '"हम भविष्य के वास्तुकार बनने के लिए बुलाए गए हैं, इसके शिकार नहीं।"',
  },
  fuller_quote_2: {
    en: '"There is no energy crisis, only a crisis of ignorance."',
    km: '"គ្មានវិបត្តិថាមពលទេ មានតែវិបត្តិនៃភាពល្ងង់ខ្លៅ។"',
    fr: '"Il n\'y a pas de crise énergétique, seulement une crise de l\'ignorance."',
    de: '"Es gibt keine Energiekrise, nur eine Krise der Unwissenheit."',
    zh: '"没有能源危机，只有无知的危机。"',
    es: '"No hay crisis energética, solo una crisis de ignorancia."',
    hi: '"कोई ऊर्जा संकट नहीं है, केवल अज्ञानता का संकट है।"',
  },
  fuller_quote_3: {
    en: '"You never change things by fighting the existing reality. Build a new model that makes the old model obsolete."',
    km: '"អ្នកមិនអាចផ្លាស់ប្តូរអ្វីៗបានដោយប្រឆាំងនឹងការពិតដែលមានស្រាប់ទេ — សាងសង់គំរូថ្មីដែលធ្វើឱ្យគំរូចាស់ហួសសម័យ។"',
    fr: '"On ne change jamais les choses en combattant la réalité existante. Construisez un nouveau modèle qui rend l\'ancien obsolète."',
    de: '"Man verändert Dinge nie, indem man gegen die bestehende Realität kämpft. Baue ein neues Modell, das das alte obsolet macht."',
    zh: '"你永远无法通过对抗现实来改变事物。构建一个让旧模式过时的新模式。"',
    es: '"Nunca cambias las cosas luchando contra la realidad existente. Construye un nuevo modelo que haga obsoleto el antiguo."',
    hi: '"आप मौजूदा वास्तविकता से लड़कर चीजों को नहीं बदलते। एक नया मॉडल बनाएं जो पुराने को अप्रचलित बना दे।"',
  },

  /* ── Ticker bar facts ──────────────────────────────────────────────────── */
  ticker_co2: {
    en:  "Atmospheric CO₂: 426 ppm (2024) — highest in 3 million years",
    km:  "CO₂ ក្នុងបរិយាកាស: 426 ppm (2024) — ខ្ពស់បំផុតក្នុង ៣ លានឆ្នាំ",
    fr:  "CO₂ atmosphérique : 426 ppm (2024) — plus élevé depuis 3 millions d'années",
    de:  "Atmosphärisches CO₂: 426 ppm (2024) — höchster Wert seit 3 Millionen Jahren",
    zh:  "大气CO₂：426 ppm（2024年）— 300万年来最高水平",
    es:  "CO₂ atmosférico: 426 ppm (2024) — el más alto en 3 millones de años",
    hi:  "वायुमंडलीय CO₂: 426 ppm (2024) — 30 लाख वर्षों में सर्वोच्च स्तर",
  },
  ticker_solar: {
    en:  "Sunlight hitting Earth in 1 hour equals the world's total energy demand for an entire year",
    km:  "ពន្លឺព្រះអាទិត្យដែលធ្លាក់ចូលផែនដីក្នុង ១ ម៉ោង ស្មើនឹងតម្រូវការថាមពលពិភពលោកក្នុង ១ ឆ្នាំ",
    fr:  "La lumière solaire frappant la Terre en 1 heure équivaut à la demande énergétique mondiale annuelle",
    de:  "Sonnenenergie, die die Erde in 1 Stunde trifft, deckt den weltweiten Energiebedarf für ein ganzes Jahr",
    zh:  "1小时内照射到地球的阳光，等于全球全年的总能源需求",
    es:  "La luz solar que llega a la Tierra en 1 hora equivale a la demanda energética mundial de todo un año",
    hi:  "1 घंटे में पृथ्वी पर पड़ने वाली धूप पूरे वर्ष की वैश्विक ऊर्जा मांग के बराबर है",
  },
  ticker_water: {
    en:  "2.2 billion people still lack safely managed drinking water — World Health Organization, 2023",
    km:  "មនុស្ស ២.២ ពាន់លាននាក់នៅខ្វះទឹកផឹកដែលមានសុវត្ថិភាព — អង្គការសុខភាពពិភពលោក ២០២៣",
    fr:  "2,2 milliards de personnes manquent encore d'eau potable sûre — OMS, 2023",
    de:  "2,2 Milliarden Menschen fehlt noch sicher verwaltetes Trinkwasser — WHO, 2023",
    zh:  "仍有22亿人缺乏安全管理的饮用水 — 世界卫生组织，2023年",
    es:  "2.200 millones de personas aún carecen de agua potable segura — OMS, 2023",
    hi:  "अभी भी 2.2 अरब लोग सुरक्षित प्रबंधित पेयजल से वंचित हैं — WHO, 2023",
  },
  ticker_food: {
    en:  "Humanity produces enough food for 10 billion people — distribution, not scarcity, is the challenge",
    km:  "មនុស្សជាតិផ្គត់ផ្គង់អាហារគ្រប់គ្រាន់សម្រាប់ ១០ ពាន់លាននាក់ — ការចែកចាយ មិនមែនការខ្វះខាត ជាបញ្ហា",
    fr:  "L'humanité produit assez pour 10 milliards — la distribution, pas la rareté, est le défi",
    de:  "Die Menschheit produziert genug für 10 Milliarden — Verteilung, nicht Knappheit, ist die Herausforderung",
    zh:  "人类生产的粮食足够100亿人食用 — 挑战在于分配，而非匮乏",
    es:  "La humanidad produce alimentos suficientes para 10 mil millones — la distribución, no la escasez, es el reto",
    hi:  "मानवता 10 अरब लोगों के लिए पर्याप्त भोजन उत्पादित करती है — चुनौती वितरण में है, कमी में नहीं",
  },
  ticker_mekong: {
    en:  "The Mekong River sustains 60 million people across 6 nations — climate stress now threatens this lifeline",
    km:  "ទន្លេមេគង្គចិញ្ចឹមមនុស្ស ៦០ លាននាក់ក្នុង ៦ ប្រទេស — ការប្រែប្រួលអាកាសធាតុកំពុងគំរាមកំហែងមូលដ្ឋានរស់នៅ",
    fr:  "Le Mékong fait vivre 60 millions de personnes dans 6 nations — le stress climatique menace cette artère vitale",
    de:  "Der Mekong ernährt 60 Millionen Menschen in 6 Nationen — Klimastress bedroht diese Lebensader",
    zh:  "湄公河养育着6个国家的6000万人 — 气候压力正在威胁这条生命线",
    es:  "El Mekong sustenta a 60 millones de personas en 6 naciones — el estrés climático amenaza esta arteria vital",
    hi:  "मेकांग नदी 6 देशों में 6 करोड़ लोगों को जीवन देती है — जलवायु तनाव इस जीवन रेखा को खतरे में डाल रहा है",
  },
  ticker_nasa_temp: {
    en:  "NASA POWER · Global surface temp anomaly",
    km:  "NASA POWER · សីតុណ្ហភាពផ្ទៃពិភពលោក",
    fr:  "NASA POWER · Anomalie thermique mondiale",
    de:  "NASA POWER · Globale Temperaturanomalie",
    zh:  "NASA POWER · 全球地表温度异常",
    es:  "NASA POWER · Anomalía temperatura global",
    hi:  "NASA POWER · वैश्विक सतह तापमान विसंगति",
  },
  ticker_nasa_sea: {
    en:  "NASA POWER · SE Asia climate reading",
    km:  "NASA POWER · ទិន្នន័យអាកាសធាតុអាស៊ីអាគ្នេយ៍",
    fr:  "NASA POWER · Données climatiques Asie du SE",
    de:  "NASA POWER · Klimadaten Südostasien",
    zh:  "NASA POWER · 东南亚气候读数",
    es:  "NASA POWER · Lectura climática del SE de Asia",
    hi:  "NASA POWER · दक्षिण-पूर्व एशिया जलवायु रीडिंग",
  },

  /* ── Tab navigation ────────────────────────────────────────────────────── */
  vital_trends:    { en: "VITAL TRENDS",     km: "និន្នាការសំខាន់ៗ",            fr: "TENDANCES VITALES",                de: "VITALE TRENDS",           zh: "关键趋势",         es: "TENDENCIAS VITALES",                hi: "महत्वपूर्ण प्रवृत्तियां" },
  energy_economics:{ en: "ENERGY ECONOMICS", km: "សេដ្ឋកិច្ចថាមពល",             fr: "ÉCONOMIE DE L'ÉNERGIE",            de: "ENERGIEWIRTSCHAFT",       zh: "能源经济学",       es: "ECONOMÍA ENERGÉTICA",               hi: "ऊर्जा अर्थशास्त्र" },
  synergy_engine:  { en: "SYNERGY ENGINE",   km: "ម៉ាស៊ីនសមកាលកម្ម",           fr: "MOTEUR DE SYNERGIE",               de: "SYNERGIE-ENGINE",         zh: "协同引擎",         es: "MOTOR DE SINERGIA",                 hi: "सहयोग इंजन" },
  research_lab:    { en: "RESEARCH LAB",     km: "មន្ទីរពិសោធន៍ស្រាវជ្រាវ",    fr: "LABORATOIRE DE RECHERCHE",         de: "FORSCHUNGSLABOR",         zh: "研究实验室",       es: "LABORATORIO DE INVESTIGACIÓN",      hi: "अनुसंधान प्रयोगशाला" },
  ephemeralization:{ en: "EPHEMERALIZATION", km: "អេហ្វីមេរ៉ាល់ឡាយហ្សេសិន",   fr: "ÉPHÉMÉRALISATION",                 de: "EPHEMERALISIERUNG",       zh: "非物质化",         es: "EFEMERIZACIÓN",                     hi: "एफेमेरलाइज़ेशन" },

  /* ── TrendsEngine UI ────────────────────────────────────────────────────── */
  trends_engine:          { en: "TRENDS ENGINE",              km: "ម៉ាស៊ីននិន្នាការ",          fr: "MOTEUR DE TENDANCES",             de: "TREND-ENGINE",            zh: "趋势引擎",               es: "MOTOR DE TENDENCIAS",           hi: "प्रवृत्ति इंजन" },
  simulation_period:      { en: "SIMULATION 2026–2050",       km: "ការក្លែងបន្លំ ២០២៦–២០៥០",   fr: "SIMULATION 2026–2050",            de: "SIMULATION 2026–2050",    zh: "模拟 2026–2050",         es: "SIMULACIÓN 2026–2050",          hi: "सिमुलेशन 2026–2050" },
  scenario_active:        { en: "SCENARIO COMPARISON ACTIVE", km: "ការប្រៀបធៀបសេណារីយ៉ូ",      fr: "COMPARAISON DE SCÉNARIOS ACTIVE", de: "SZENARIOVERGLEICH AKTIV", zh: "情景对比已激活",         es: "COMPARACIÓN DE ESCENARIOS ACTIVA", hi: "परिदृश्य तुलना सक्रिय" },
  all_vitals:             { en: "ALL",                        km: "ទាំងអស់",                   fr: "TOUT",                            de: "ALLE",                    zh: "全部",                   es: "TODO",                          hi: "सभी" },
  vital_signs_chart:      { en: "VITAL SIGNS (% scale)",      km: "សញ្ញាសំខាន់ (ជ្រើស%)",     fr: "SIGNES VITAUX (% échelle)",       de: "VITALZEICHEN (% Skala)",  zh: "生命体征（% 刻度）",     es: "SIGNOS VITALES (escala %)",     hi: "महत्वपूर्ण संकेत (% पैमाना)" },
  dashed_scenario:        { en: "DASHED = SCENARIO TRAJECTORIES", km: "ដាច់ = ផ្លូវសេណារីយ៉ូ", fr: "TIRETS = TRAJECTOIRES SCÉNARIO",  de: "GESTRICHELT = SZENARIOTRAJEKTORIEN", zh: "虚线 = 情景轨迹",        es: "DISCONTINUO = TRAYECTORIAS ESCENARIO", hi: "धराशायी = परिदृश्य पथ" },
  breakthrough_timeline:  { en: "BREAKTHROUGH TIMELINE",      km: "ការរកឃើញ",                 fr: "CHRONOLOGIE DES PERCÉES",         de: "DURCHBRUCH-ZEITLINIE",    zh: "突破时间线",             es: "LÍNEA DE TIEMPO DE AVANCES",    hi: "सफलता समयरेखा" },
  co2_hdi_trend:          { en: "CO₂ + HDI TREND",           km: "CO₂ + HDI",                 fr: "CO₂ + TENDANCE HDI",              de: "CO₂ + HDI-TREND",         zh: "CO₂ + HDI 趋势",         es: "CO₂ + TENDENCIA IDH",           hi: "CO₂ + HDI प्रवृत्ति" },
  ephemeral_label:        { en: "EPHEMERAL",                  km: "ប្រើប្រាស់ល្អ",             fr: "ÉPHÉMÈRE",                        de: "EPHEMERAL",               zh: "非物质化",               es: "EFÉMERO",                       hi: "एफेमेरल" },
  custom_theory:          { en: "Custom Theory",              km: "ទ្រឹស្ដីផ្ទាល់",            fr: "Théorie personnalisée",            de: "Benutzerdefinierte Theorie", zh: "自定义理论",             es: "Teoría personalizada",          hi: "कस्टम सिद्धांत" },
  year_chart:             { en: "YEAR",                       km: "ឆ្នាំ",                     fr: "ANNÉE",                           de: "JAHR",                    zh: "年份",                   es: "AÑO",                           hi: "वर्ष" },

  /* ── TrendsEngine vital-filter pill labels ────────────────────────────── */
  vital_energy:      { en: "Energy",       km: "ថាមពល",     fr: "Énergie",       de: "Energie",       zh: "能源",       es: "Energía",       hi: "ऊर्जा" },
  vital_food:        { en: "Food",         km: "អាហារ",     fr: "Alimentation",  de: "Nahrung",       zh: "食品",       es: "Alimentos",     hi: "भोजन" },
  vital_water:       { en: "Water",        km: "ទឹក",       fr: "Eau",           de: "Wasser",        zh: "水",         es: "Agua",           hi: "जल" },
  vital_education:   { en: "Education",    km: "ការអប់រំ",  fr: "Éducation",     de: "Bildung",       zh: "教育",       es: "Educación",     hi: "शिक्षा" },
  vital_health:      { en: "Health",       km: "សុខភាព",    fr: "Santé",         de: "Gesundheit",    zh: "健康",       es: "Salud",         hi: "स्वास्थ्य" },
  vital_biodiversity:{ en: "Biodiversity", km: "ជីវចម្រុះ", fr: "Biodiversité",  de: "Biodiversität", zh: "生物多样性", es: "Biodiversidad", hi: "जैव विविधता" },

  /* ── Vital labels (used by SynergyPanel, ResearchLab, ScenarioBuilder) ── */
  vital_clean_energy:   { en: "Clean Energy",   km: "ថាមពលស្អាត",       fr: "Énergie propre",       de: "Saubere Energie",        zh: "清洁能源",   es: "Energía limpia",             hi: "स्वच्छ ऊर्जा" },
  vital_food_security:  { en: "Food Security",  km: "សន្តិសុខស្បៀង",   fr: "Sécurité alimentaire", de: "Ernährungssicherheit",   zh: "粮食安全",   es: "Seguridad alimentaria",      hi: "खाद्य सुरक्षा" },
  vital_clean_water:    { en: "Clean Water",    km: "ទឹកស្អាត",          fr: "Eau propre",           de: "Sauberes Wasser",        zh: "清洁水源",   es: "Agua limpia",                hi: "स्वच्छ जल" },
  vital_education_long: { en: "Education",      km: "ការអប់រំ",           fr: "Éducation",            de: "Bildung",                zh: "教育",       es: "Educación",                  hi: "शिक्षा" },
  vital_global_health:  { en: "Global Health",  km: "សុខភាពសកល",        fr: "Santé mondiale",       de: "Globale Gesundheit",     zh: "全球健康",   es: "Salud global",               hi: "वैश्विक स्वास्थ्य" },
  vital_biodiversity_l: { en: "Biodiversity",   km: "ជីវចម្រុះ",          fr: "Biodiversité",         de: "Biodiversität",          zh: "生物多样性", es: "Biodiversidad",              hi: "जैव विविधता" },

  /* ── HUDHeader title + labels ─────────────────────────────────────────── */
  world_game_title: { en: "WORLD GAME",                                  km: "ល្បែងពិភពលោក",                   fr: "JEU MONDIAL",                                    de: "WELTSPIEL",                                zh: "世界游戏",                    es: "JUEGO MUNDIAL",                               hi: "विश्व खेल" },
  bucky_subtitle:   { en: "BUCKMINSTER FULLER — SPACESHIP EARTH OPS.",   km: "ហ្វូឡ័រ — ប្រតិបត្តិការ",         fr: "BUCKMINSTER FULLER — OPS. VAISSEAU TERRE",       de: "BUCKMINSTER FULLER — RAUMSCHIFF ERDE OPS.",    zh: "巴克敏斯特·富勒 — 地球号太空船行动", es: "BUCKMINSTER FULLER — OPS. NAVE ESPACIAL TIERRA", hi: "बकमिंस्टर फुलर — स्पेसशिप अर्थ ऑप्स." },
  sim_year:         { en: "SIM YEAR",                                    km: "ឆ្នាំក្លែងបន្លំ",                  fr: "ANNÉE SIM",                                      de: "SIM-JAHR",                                 zh: "模拟年份",                    es: "AÑO SIM",                                     hi: "सिम वर्ष" },
  population_hud:   { en: "POPULATION",                                  km: "ប្រជាជន",                         fr: "POPULATION",                                     de: "BEVÖLKERUNG",                              zh: "人口",                        es: "POBLACIÓN",                                   hi: "जनसंख्या" },
  global_hdi:       { en: "GLOBAL HDI",                                  km: "HDI សកល",                         fr: "IDH MONDIAL",                                    de: "GLOBALER HDI",                             zh: "全球 HDI",                    es: "IDH GLOBAL",                                  hi: "वैश्विक HDI" },

  /* ── Map overlay labels ───────────────────────────────────────────────── */
  overlay_terrain:     { en: "TERRAIN",      km: "ភូមិភាគ",       fr: "TERRAIN",         de: "GELÄNDE",        zh: "地形",       es: "TERRENO",           hi: "भूभाग" },
  overlay_population:  { en: "POPULATION",   km: "ប្រជាជន",       fr: "POPULATION",      de: "BEVÖLKERUNG",    zh: "人口",       es: "POBLACIÓN",         hi: "जनसंख्या" },
  overlay_energy:      { en: "ENERGY",       km: "ថាមពល",         fr: "ÉNERGIE",         de: "ENERGIE",        zh: "能源",       es: "ENERGÍA",           hi: "ऊर्जा" },
  overlay_water:       { en: "WATER",        km: "ទឹក",           fr: "EAU",             de: "WASSER",         zh: "水",         es: "AGUA",              hi: "जल" },
  overlay_food:        { en: "FOOD",         km: "អាហារ",         fr: "ALIMENTATION",    de: "NAHRUNG",        zh: "食品",       es: "ALIMENTOS",         hi: "भोजन" },
  overlay_temperature: { en: "TEMPERATURE",  km: "សីតុណ្ហភាព",   fr: "TEMPÉRATURE",     de: "TEMPERATUR",     zh: "气温",       es: "TEMPERATURA",       hi: "तापमान" },
  overlay_airquality:  { en: "AIR QUALITY",  km: "គុណភាពខ្យល់",  fr: "QUALITÉ DE L'AIR",de: "LUFTQUALITÄT",   zh: "空气质量",   es: "CALIDAD DEL AIRE",  hi: "वायु गुणवत्ता" },

  /* ── Control buttons ─────────────────────────────────────────────────── */
  btn_play:       { en: "PLAY",       km: "ចាក់",             fr: "DÉMARRER",         de: "STARTEN",             zh: "开始",       es: "INICIAR",        hi: "चलाएं" },
  btn_pause:      { en: "PAUSE",      km: "ផ្អាក",            fr: "PAUSE",            de: "PAUSE",               zh: "暂停",       es: "PAUSA",          hi: "रोकें" },
  btn_reset:      { en: "RESET",      km: "កំណត់ឡើងវិញ",     fr: "RÉINIT.",          de: "ZURÜCKSETZEN",        zh: "重置",       es: "REINICIAR",      hi: "रीसेट" },
  btn_menu:       { en: "MENU",       km: "ម៉ឺនុយ",           fr: "MENU",             de: "MENÜ",                zh: "菜单",       es: "MENÚ",           hi: "मेनू" },
  btn_import_csv: { en: "IMPORT CSV", km: "នាំចូល CSV",        fr: "IMPORTER CSV",     de: "CSV IMPORTIEREN",     zh: "导入 CSV",   es: "IMPORTAR CSV",   hi: "CSV आयात" },
  btn_data_loaded:{ en: "DATA LOADED",km: "ទិន្នន័យផ្ទុក",      fr: "DONNÉES CHARGÉES", de: "DATEN GELADEN",       zh: "数据已加载", es: "DATOS CARGADOS", hi: "डेटा लोड" },

  /* ── HUD progress bar labels ─────────────────────────────────────────── */
  deadline:            { en: "DEADLINE",                km: "ថ្ងៃកំណត់",                 fr: "ÉCHÉANCE",                   de: "FRIST",                    zh: "截止日期",         es: "FECHA LÍMITE",                    hi: "अंतिम तिथि" },
  years_remaining:     { en: "YEARS REMAINING",         km: "ឆ្នាំដែលនៅ",               fr: "ANNÉES RESTANTES",           de: "JAHRE VERBLEIBEND",        zh: "剩余年数",         es: "AÑOS RESTANTES",                  hi: "वर्ष शेष" },
  year_remaining:      { en: "YEAR REMAINING",          km: "ឆ្នាំដែលនៅ",               fr: "ANNÉE RESTANTE",             de: "JAHR VERBLEIBEND",         zh: "剩余年份",         es: "AÑO RESTANTE",                    hi: "वर्ष शेष" },
  simulation_complete: { en: "SIMULATION COMPLETE",     km: "ក្លែងបន្លំបានបញ្ចប់",        fr: "SIMULATION TERMINÉE",        de: "SIMULATION ABGESCHLOSSEN", zh: "模拟完成",         es: "SIMULACIÓN COMPLETA",             hi: "सिमुलेशन पूर्ण" },
  planetary_vitals_avg:{ en: "PLANETARY VITALS AVG",    km: "មធ្យមភាគសញ្ញា",             fr: "MOY. VITAUX PLANÉTAIRES",    de: "VITALWERTE Ø",             zh: "星球生命体征均值", es: "PROMEDIO VITALES PLANETARIOS",    hi: "ग्रहीय महत्वपूर्ण औसत" },
  pct_target:          { en: "/ 95% TARGET",            km: "/ គោលដៅ ៩៥%",              fr: "/ OBJECTIF 95%",             de: "/ ZIEL 95%",               zh: "/ 95% 目标",       es: "/ 95% OBJETIVO",                  hi: "/ 95% लक्ष्य" },
  win_marker:          { en: "▲ 95% WIN",               km: "▲ ៩៥% ជ័យ",               fr: "▲ 95% VICTOIRE",             de: "▲ 95% SIEG",               zh: "▲ 95% 胜利",       es: "▲ 95% VICTORIA",                  hi: "▲ 95% जीत" },

  /* ── WorldGamePage status bar badges ─────────────────────────────────── */
  nasa_live_badge:     { en: "NASA POWER LIVE",         km: "NASA ផ្ទាល់",              fr: "NASA POWER LIVE",            de: "NASA POWER LIVE",          zh: "NASA POWER 实时",   es: "NASA POWER EN VIVO",       hi: "NASA POWER लाइव" },
  api_suffix:          { en: "· API",                   km: "· API",                    fr: "· API",                      de: "· API",                    zh: "· API",             es: "· API",                    hi: "· API" },
  fallback_suffix:     { en: "· FALLBACK",              km: "· ទំនាប",                   fr: "· SUBSTITUT",                de: "· FALLBACK",               zh: "· 备用",            es: "· ALTERNATIVO",            hi: "· वैकल्पिक" },
  regions_of:          { en: "REGIONS",                 km: "តំបន់",                    fr: "RÉGIONS",                    de: "REGIONEN",                 zh: "地区",              es: "REGIONES",                 hi: "क्षेत्र" },
  data_loaded_badge:   { en: "REAL-WORLD DATA LOADED",  km: "ទិន្នន័យពិតបានផ្ទុក",       fr: "DONNÉES RÉELLES CHARGÉES",   de: "REALDATEN GELADEN",        zh: "真实世界数据已加载", es: "DATOS REALES CARGADOS",    hi: "वास्तविक डेटा लोड" },
  mekong_deepdive:     { en: "MEKONG DEEP-DIVE",        km: "វិភាគស៊ីជម្រៅ",             fr: "PLONGÉE MÉKONG",             de: "MEKONG-ANALYSE",           zh: "湄公河深度分析",    es: "ANÁLISIS PROFUNDO MEKONG", hi: "मेकांग गहन विश्लेषण" },
  mekong_exit:         { en: "MEKONG — EXIT DEEP-DIVE", km: "មេគង្គ — ចេញ",              fr: "MÉKONG — QUITTER",           de: "MEKONG — BEENDEN",         zh: "湄公河 — 退出分析", es: "MEKONG — SALIR ANÁLISIS",  hi: "मेकांग — बाहर निकलें" },
  research_lab_badge:  { en: "RESEARCH LAB",            km: "មន្ទីរពិសោធន៍",             fr: "LABORATOIRE",                de: "FORSCHUNGSLABOR",          zh: "研究实验室",         es: "LABORATORIO DE INVESTIGACIÓN", hi: "अनुसंधान प्रयोगशाला" },
  discovered_count:    { en: "DISCOVERED",              km: "រកឃើញ",                   fr: "DÉCOUVERT",                  de: "ENTDECKT",                 zh: "已发现",            es: "DESCUBIERTO",              hi: "खोजा" },
  ready_badge:         { en: "READY",                   km: "ត្រៀម",                    fr: "PRÊT",                       de: "BEREIT",                   zh: "就绪",              es: "LISTO",                    hi: "तैयार" },
  synergy_badge:       { en: "SYNERGY ENGINE",          km: "ម៉ាស៊ីនសមកាល",             fr: "MOTEUR DE SYNERGIE",         de: "SYNERGIE-ENGINE",          zh: "协同引擎",          es: "MOTOR DE SINERGIA",        hi: "सहयोग इंजन" },
  synergy_active:      { en: "SYNERGY",                 km: "សមកាល",                   fr: "SYNERGIE",                   de: "SYNERGIE",                 zh: "协同",              es: "SINERGIA",                 hi: "सहयोग" },
  active_suffix:       { en: "ACTIVE",                  km: "សកម្ម",                   fr: "ACTIF",                      de: "AKTIV",                    zh: "活跃",              es: "ACTIVO",                   hi: "सक्रिय" },
  cascade_badge:       { en: "CASCADE",                 km: "ការជ្រោះ",                 fr: "CASCADE",                    de: "KASKADE",                  zh: "级联",              es: "CASCADA",                  hi: "कैस्केड" },
  what_if_badge:       { en: "WHAT-IF SCENARIOS",       km: "សេណារីយ៉ូ",               fr: "SCÉNARIOS SI",               de: "WAS-WÄRE-WENN",            zh: "假设情景",          es: "ESCENARIOS ¿QUÉ PASARÍA SI?", hi: "क्या-अगर परिदृश्य" },
  what_if_active:      { en: "WHAT-IF",                 km: "តើ-បើ",                   fr: "SI",                         de: "WAS-WENN",                 zh: "假设",              es: "¿QUÉ SI?",                 hi: "क्या-अगर" },

  /* ── GameOverModal ────────────────────────────────────────────────────── */
  victory_title:       { en: "WORLD SUFFICIENCY ACHIEVED",            km: "សម្រេចភាពគ្រប់គ្រាន់",       fr: "SUFFISANCE MONDIALE ATTEINTE",           de: "WELTVERSORGUNG ERREICHT",     zh: "实现世界充足性",           es: "SUFICIENCIA MUNDIAL ALCANZADA",                      hi: "विश्व पर्याप्तता प्राप्त" },
  defeat_title:        { en: "INERTIA PREVAILED",                     km: "ភាពអសកម្មឈ្នះ",              fr: "L'INERTIE A PRÉVALU",                    de: "TRÄGHEIT HAT GESIEGT",        zh: "惰性占主导",               es: "PREVALECIÓ LA INERCIA",                              hi: "जड़ता जीत गई" },
  sim_year_engine:     { en: "SIMULATION YEAR",                       km: "ឆ្នាំក្លែងបន្លំ",             fr: "ANNÉE DE SIMULATION",                    de: "SIMULATIONSJAHR",             zh: "模拟年份",                 es: "AÑO DE SIMULACIÓN",                                  hi: "सिमुलेशन वर्ष" },
  world_game_engine:   { en: "WORLD GAME ENGINE",                     km: "ម៉ាស៊ីន",                    fr: "MOTEUR JEU MONDIAL",                     de: "WELTSPIEL-ENGINE",            zh: "世界游戏引擎",             es: "MOTOR JUEGO MUNDIAL",                                hi: "विश्व खेल इंजन" },
  planetary_avg:       { en: "PLANETARY AVG",                         km: "មធ្យមភាគ",                   fr: "MOYENNE PLANÉTAIRE",                     de: "PLANET. DURCHSCHN.",          zh: "星球均值",                 es: "PROMEDIO PLANETARIO",                                hi: "ग्रहीय औसत" },
  final_vitals_report: { en: "FINAL VITAL SIGNS REPORT",              km: "របាយការណ៍ចុងក្រោយ",          fr: "RAPPORT FINAL DES SIGNES VITAUX",         de: "ABSCHLUSSBERICHT VITALZEICHEN", zh: "最终生命体征报告",         es: "INFORME FINAL DE SIGNOS VITALES",                    hi: "अंतिम महत्वपूर्ण संकेत रिपोर्ट" },
  revolutions_deployed:{ en: "DESIGN SCIENCE REVOLUTIONS DEPLOYED",   km: "បដិវត្តដំណើរការ",             fr: "RÉVOLUTIONS SCIENTIFIQUES DÉPLOYÉES",     de: "WISSENSCHAFTSREVOLUTIONEN EINGESETZT", zh: "已部署设计科学革命",     es: "REVOLUCIONES DE CIENCIA DEL DISEÑO DESPLEGADAS",     hi: "डिज़ाइन विज्ञान क्रांतियां तैनात" },
  skeptics_verdict:    { en: "THE SKEPTIC'S VERDICT",                 km: "សាលក្រមអ្នករិះគន់",          fr: "LE VERDICT DU SCEPTIQUE",                de: "URTEIL DES SKEPTIKERS",       zh: "怀疑者的裁决",             es: "VEREDICTO DEL ESCÉPTICO",                            hi: "संशयवादी का फैसला" },
  play_again:          { en: "PLAY AGAIN — NEW THEORY",               km: "លេងម្ដងទៀត",                fr: "REJOUER — NOUVELLE THÉORIE",              de: "NOCHMAL — NEUE THEORIE",      zh: "再玩一次 — 新理论",        es: "JUGAR DE NUEVO — NUEVA TEORÍA",                      hi: "फिर खेलें — नया सिद्धांत" },
  try_again:           { en: "TRY AGAIN",                             km: "ព្យាយាមម្ដងទៀត",            fr: "RÉESSAYER",                              de: "NOCHMAL VERSUCHEN",           zh: "再试一次",                 es: "INTENTAR DE NUEVO",                                  hi: "पुनः प्रयास" },
  above_target:        { en: "% ABOVE TARGET",                        km: "% លើសគោលដៅ",               fr: "% AU-DESSUS OBJECTIF",                   de: "% ÜBER ZIEL",                 zh: "% 超过目标",               es: "% POR ENCIMA DEL OBJETIVO",                          hi: "% लक्ष्य से ऊपर" },
  short_of:            { en: "% SHORT",                               km: "% ខ្វះ",                    fr: "% EN DESSOUS",                           de: "% UNTER ZIEL",                zh: "% 不足",                   es: "% POR DEBAJO",                                       hi: "% कम" },

  /* ── SynergyPanel ────────────────────────────────────────────────────── */
  investment_catalog:  { en: "INVESTMENT CATALOG",        km: "បញ្ជីការវិនិយោគ",          fr: "CATALOGUE D'INVESTISSEMENT",       de: "INVESTITIONSKATALOG",            zh: "投资目录",           es: "CATÁLOGO DE INVERSIONES",               hi: "निवेश सूची" },
  programs_active_lbl: { en: "PROGRAMS ACTIVE",           km: "កម្មវិធីសកម្ម",            fr: "PROGRAMMES ACTIFS",               de: "PROGRAMME AKTIV",                zh: "活跃项目",           es: "PROGRAMAS ACTIVOS",                     hi: "कार्यक्रम सक्रिय" },
  innovation_budget:   { en: "INNOVATION BUDGET",         km: "ថវិកាច្នៃប្រតិដ្ឋ",         fr: "BUDGET D'INNOVATION",             de: "INNOVATIONSBUDGET",              zh: "创新预算",           es: "PRESUPUESTO DE INNOVACIÓN",             hi: "नवाचार बजट" },
  tipping_point:       { en: "TIPPING POINT",             km: "ចំណុចផ្លាស់ប្ដូរ",          fr: "POINT DE BASCULEMENT",            de: "KIPPPUNKT",                      zh: "临界点",             es: "PUNTO DE INFLEXIÓN",                    hi: "टिपिंग पॉइंट" },
  cascade_active_lbl:  { en: "CASCADE ACTIVE",            km: "ការជ្រោះសកម្ម",            fr: "CASCADE ACTIVE",                  de: "KASKADE AKTIV",                  zh: "级联已激活",         es: "CASCADA ACTIVA",                        hi: "कैस्केड सक्रिय" },
  effects_timeline:    { en: "EFFECTS TIMELINE",           km: "ពេលវេលាផលប៉ះពាល់",         fr: "CALENDRIER DES EFFETS",           de: "EFFEKTZEITLINIE",                zh: "效果时间线",         es: "CRONOGRAMA DE EFECTOS",                 hi: "प्रभाव समयरेखा" },
  cross_sector_combos: { en: "CROSS-SECTOR COMBOS",       km: "ការរួមផ្សំអន្តរវិស័យ",       fr: "COMBINAISONS INTERSECTORIELLES",  de: "SEKTOR-KOMBOS",                  zh: "跨行业组合",         es: "COMBINACIONES INTERSECTORIALES",        hi: "क्रॉस-सेक्टर संयोजन" },
  active_boosts_lbl:   { en: "ACTIVE BOOSTS",             km: "ការជំរុញសកម្ម",            fr: "AMPLIFICATIONS ACTIVES",          de: "AKTIVE VERSTÄRKUNGEN",           zh: "活跃加速",           es: "IMPULSOS ACTIVOS",                      hi: "सक्रिय बूस्ट" },
  queued_effects_lbl:  { en: "QUEUED EFFECTS",            km: "ផលប៉ះពាល់រង់ចាំ",           fr: "EFFETS EN ATTENTE",               de: "WARTENDE EFFEKTE",               zh: "排队效果",           es: "EFECTOS EN COLA",                       hi: "कतारबद्ध प्रभाव" },
  invest_now:          { en: "INVEST",                    km: "វិនិយោគ",                  fr: "INVESTIR",                        de: "INVESTIEREN",                    zh: "投资",               es: "INVERTIR",                              hi: "निवेश करें" },
  insufficient_budget: { en: "INSUFFICIENT BUDGET",       km: "ថវិកាមិនគ្រប់",             fr: "BUDGET INSUFFISANT",              de: "BUDGET UNZUREICHEND",            zh: "预算不足",           es: "PRESUPUESTO INSUFICIENTE",              hi: "अपर्याप्त बजट" },
  awaiting_investment: { en: "awaiting first investment", km: "រង់ចាំការវិនិយោគ",          fr: "en attente d'investissement",     de: "auf Investition wartend",        zh: "等待首笔投资",       es: "esperando primera inversión",           hi: "पहले निवेश की प्रतीक्षा" },
  all_effects_fired:   { en: "All delayed effects have fired.", km: "ផលប៉ះពាល់ទាំងអស់បានដំណើរការ", fr: "Tous les effets différés déclenchés.", de: "Alle verzögerten Effekte ausgelöst.", zh: "所有延迟效果已触发。", es: "Todos los efectos diferidos han actuado.", hi: "सभी विलंबित प्रभाव क्रियान्वित हुए।" },
  invest_to_start:     { en: "Invest in a program to start the queue. Delayed effects fire as simulation advances.", km: "វិនិយោគដើម្បីចាប់ផ្ដើម", fr: "Investissez pour démarrer la file.", de: "In ein Programm investieren, um zu starten.", zh: "投资项目以启动队列。随着模拟推进，延迟效果将触发。", es: "Invierte en un programa para iniciar la cola. Los efectos diferidos se activan a medida que avanza la simulación.", hi: "कतार शुरू करने के लिए किसी कार्यक्रम में निवेश करें। सिमुलेशन आगे बढ़ने पर विलंबित प्रभाव क्रियान्वित होते हैं।" },
  active_invested_lbl: { en: "ACTIVE · INVESTED",         km: "សកម្ម · បានវិនិយោគ",       fr: "ACTIF · INVESTI",                 de: "AKTIV · INVESTIERT",             zh: "活跃 · 已投资",      es: "ACTIVO · INVERTIDO",                    hi: "सक्रिय · निवेश किया" },
  ephem_tipping_lbl:   { en: "EPHEMERALIZATION TIPPING POINT", km: "ចំណុចផ្លាស់ប្ដូរ",   fr: "POINT DE BASCULEMENT ÉPHÉMÉRALISATION", de: "EPHEMERALISIERUNGS-KIPPPUNKT", zh: "非物质化临界点",      es: "PUNTO DE INFLEXIÓN DE EFEMERIZACIÓN",   hi: "एफेमेरलाइज़ेशन टिपिंग पॉइंट" },
  ephem_cascade_lbl:   { en: "EPHEMERALIZATION CASCADE ACTIVE — ALL VITALS +8%", km: "ការជ្រោះ — សញ្ញាទាំងអស់ +8%", fr: "CASCADE ACTIVE — TOUS VITAUX +8%", de: "KASKADE AKTIV — ALLE VITALWERTE +8%", zh: "非物质化级联已激活 — 所有生命体征 +8%", es: "CASCADA DE EFEMERIZACIÓN ACTIVA — TODOS LOS VITALES +8%", hi: "एफेमेरलाइज़ेशन कैस्केड सक्रिय — सभी महत्वपूर्ण संकेत +8%" },
  ephem_desc_lbl:      { en: "Invest across sectors to unlock compounding cross-sector bonuses. When score reaches 100, a global tipping point fires.", km: "វិនិយោគដើម្បីបើកការរួមផ្សំ", fr: "Investissez dans tous les secteurs pour débloquer des bonus croisés.", de: "Sektorübergreifend investieren, um Boni freizuschalten.", zh: "跨行业投资以解锁复合跨行业奖励。得分达到100时，全球临界点触发。", es: "Invierte en todos los sectores para desbloquear bonificaciones compuestas intersectoriales. Cuando la puntuación alcance 100, se activará un punto de inflexión global.", hi: "क्रॉस-सेक्टर बोनस अनलॉक करने के लिए सभी क्षेत्रों में निवेश करें। जब स्कोर 100 पहुंचे, वैश्विक टिपिंग पॉइंट क्रियान्वित होगा।" },
  pts_suffix:          { en: "pts",                       km: "ពិន្ទុ",                   fr: "pts",                             de: "Pkt",                            zh: "分",                 es: "pts",                                   hi: "अंक" },
  left_label:          { en: "left",                      km: "នៅ",                       fr: "restant",                         de: "übrig",                          zh: "剩余",               es: "restante",                              hi: "शेष" },
  fires_label:         { en: "fires",                     km: "ចេញ",                      fr: "déclenche",                      de: "löst aus",                        zh: "触发",               es: "activa",                                hi: "क्रियान्वित" },
  fired_label:         { en: "FIRED",                     km: "ដំណើរការ",                 fr: "DÉCLENCHÉ",                      de: "AUSGELÖST",                      zh: "已触发",             es: "ACTIVADO",                              hi: "क्रियान्वित" },
  fires_tilde:         { en: "FIRES ~",                   km: "ចេញ~",                     fr: "DÉCLENCHE ~",                    de: "LÖST AUS ~",                     zh: "触发 ~",             es: "ACTIVA ~",                              hi: "क्रियान्वित ~" },

  /* ── ResearchLab ─────────────────────────────────────────────────────── */
  unlock_criteria:     { en: "UNLOCK CRITERIA",           km: "លក្ខណៈបើក",               fr: "CRITÈRES DE DÉVERROUILLAGE",     de: "FREISCHALTKRITER.",              zh: "解锁条件",           es: "CRITERIOS DE DESBLOQUEO",               hi: "अनलॉक मानदंड" },
  global_impact:       { en: "GLOBAL IMPACT",             km: "ផលប៉ះពាល់សកល",            fr: "IMPACT MONDIAL",                 de: "GLOBALE AUSWIRKUNG",             zh: "全球影响",           es: "IMPACTO GLOBAL",                        hi: "वैश्विक प्रभाव" },
  efficiency_label:    { en: "EFFICIENCY",                km: "ប្រសិទ្ធភាព",              fr: "EFFICACITÉ",                     de: "EFFIZIENZ",                      zh: "效率",               es: "EFICIENCIA",                            hi: "दक्षता" },
  extraction_label:    { en: "EXTRACTION",                km: "ការទាញ",                  fr: "EXTRACTION",                     de: "EXTRAKTION",                     zh: "提取",               es: "EXTRACCIÓN",                            hi: "निष्कर्षण" },
  ephem_badge:         { en: "EPHEMERALIZATION",          km: "ប្រើប្រាស់ល្អ",            fr: "ÉPHÉMÉRALISATION",               de: "EPHEMERALISIERUNG",              zh: "非物质化",           es: "EFEMERIZACIÓN",                         hi: "एफेमेरलाइज़ेशन" },
  legacy_blocked:      { en: "LEGACY TECH — BLOCKED",     km: "បច្ចេកវិទ្យាចាស់ — ទប់ស្កាត់", fr: "TECH HÉRITÉE — BLOQUÉ",        de: "ALTTECHNOLOGIE — GESPERRT",      zh: "传统技术 — 已锁定",  es: "TECNOLOGÍA HEREDADA — BLOQUEADA",       hi: "विरासत प्रौद्योगिकी — अवरुद्ध" },
  origin_label:        { en: "ORIGIN",                    km: "ប្រភព",                   fr: "ORIGINE",                        de: "URSPRUNG",                       zh: "起源",               es: "ORIGEN",                                hi: "उत्पत्ति" },
  discover_now:        { en: "DISCOVER NOW",              km: "រកឃើញឥឡូវ",              fr: "DÉCOUVRIR MAINTENANT",           de: "JETZT ENTDECKEN",                zh: "立即发现",           es: "DESCUBRIR AHORA",                       hi: "अभी खोजें" },
  criteria_not_met:    { en: "CRITERIA NOT MET",          km: "លក្ខណៈមិនបំពេញ",           fr: "CRITÈRES NON ATTEINTS",          de: "KRITERIEN NICHT ERFÜLLT",        zh: "条件未达到",         es: "CRITERIOS NO CUMPLIDOS",                hi: "मानदंड पूर्ण नहीं" },
  learn_more_btn:      { en: "LEARN MORE",                km: "ស្វែងយល់ទៀត",             fr: "EN SAVOIR PLUS",                 de: "MEHR ERFAHREN",                  zh: "了解更多",           es: "SABER MÁS",                             hi: "और जानें" },
  discovered_badge:    { en: "DISCOVERED",               km: "រកឃើញ",                   fr: "DÉCOUVERT",                      de: "ENTDECKT",                       zh: "已发现",             es: "DESCUBIERTO",                           hi: "खोजा" },
  ready_discover:      { en: "READY",                     km: "ត្រៀម",                    fr: "PRÊT",                           de: "BEREIT",                         zh: "就绪",               es: "LISTO",                                 hi: "तैयार" },

  /* ── ScenarioBuilder ────────────────────────────────────────────────────*/
  deployed_label:      { en: "DEPLOYED",  km: "ដំណើរការ",  fr: "DÉPLOYÉ",    de: "EINGESETZT",   zh: "已部署",   es: "DESPLEGADO",            hi: "तैनात" },
  pending_label:       { en: "PENDING",   km: "រង់ចាំ",    fr: "EN ATTENTE", de: "AUSSTEHEND",   zh: "待定",     es: "PENDIENTE",             hi: "प्रतीक्षित" },
  add_btn:             { en: "+ ADD",     km: "+ បន្ថែម",   fr: "+ AJOUTER",  de: "+ HINZUFÜGEN", zh: "+ 添加",   es: "+ AÑADIR",              hi: "+ जोड़ें" },
  scenario_active_btn: { en: "ACTIVE ✓", km: "សកម្ម ✓",   fr: "ACTIF ✓",   de: "AKTIV ✓",      zh: "活跃 ✓",   es: "ACTIVO ✓",              hi: "सक्रिय ✓" },
  hide_details:        { en: "HIDE DETAILS",          km: "លាក់",         fr: "MASQUER",                de: "AUSBLENDEN",     zh: "隐藏详情",   es: "OCULTAR DETALLES",      hi: "विवरण छुपाएं" },
  view_breakthroughs:  { en: "VIEW BREAKTHROUGHS",    km: "មើលដំណឹង",    fr: "VOIR LES PERCÉES",       de: "DURCHBRÜCHE ANZEIGEN", zh: "查看突破",   es: "VER AVANCES",           hi: "सफलताएं देखें" },
  custom_theory_lbl:   { en: "CUSTOM THEORY",         km: "ទ្រឹស្ដីផ្ទាល់", fr: "THÉORIE PERSONNALISÉE", de: "EIGENE THEORIE", zh: "自定义理论",  es: "TEORÍA PERSONALIZADA",  hi: "कस्टम सिद्धांत" },
  add_breakthrough:    { en: "ADD BREAKTHROUGH",      km: "បន្ថែមការរកឃើញ", fr: "AJOUTER PERCÉE",      de: "DURCHBRUCH HINZUFÜGEN", zh: "添加突破",   es: "AÑADIR AVANCE",         hi: "सफलता जोड़ें" },
  no_custom_bts:       { en: "No custom breakthroughs yet. Add one to build your theory.", km: "គ្មានការរកឃើញផ្ទាល់ខ្លួន", fr: "Aucune percée personnalisée. Ajoutez-en une.", de: "Keine eigenen Durchbrüche. Einen hinzufügen.", zh: "暂无自定义突破。添加一个以构建您的理论。", es: "Aún no hay avances personalizados. Añade uno para construir tu teoría.", hi: "अभी तक कोई कस्टम सफलता नहीं। अपना सिद्धांत बनाने के लिए एक जोड़ें।" },

  /* ── ResearchLab main panel ──────────────────────────────────────────────*/
  research_lab_section:   { en: "DESIGN SCIENCE RESEARCH LAB", km: "មន្ទីរពិសោធន៍", fr: "LABORATOIRE DES SCIENCES DE CONCEPTION", de: "DESIGNWISSENSCHAFTSLABOR",        zh: "设计科学研究实验室",   es: "LABORATORIO DE CIENCIAS DEL DISEÑO",   hi: "डिज़ाइन विज्ञान अनुसंधान प्रयोगशाला" },
  cumulative_extraction:  { en: "CUMULATIVE EXTRACTION REDUCTION", km: "ការកាត់បន្ថយការទាញ", fr: "RÉDUCTION CUMULATIVE D'EXTRACTION", de: "KUMULAT. EXTRAKTIONSREDUZIERUNG", zh: "累计提取量减少",       es: "REDUCCIÓN ACUMULATIVA DE EXTRACCIÓN",  hi: "संचयी निष्कर्षण में कमी" },

  /* ── Section Headers ─────────────────────────────────────────────────── */
  advisory_council: { en: "ADVISORY COUNCIL DEBATE", km: "ក្រុមប្រឹក្សាផ្តល់យោបល់", fr: "DÉBAT DU CONSEIL CONSULTATIF", de: "BERATENDER AUSSCHUSS",   zh: "顾问委员会辩论",   es: "DEBATE DEL CONSEJO ASESOR",             hi: "सलाहकार परिषद बहस" },
  author_name:           { en: "R. BUCKMINSTER FULLER",      km: "រ. បាក់មិនស្ទឺ ហ្វុលល័រ",       fr: "R. BUCKMINSTER FULLER",                de: "R. BUCKMINSTER FULLER",    zh: "R. 巴克敏斯特·富勒",   es: "R. BUCKMINSTER FULLER",                 hi: "आर. बकमिंस्टर फुलर" },
  intellectual_lineage:  { en: "INTELLECTUAL LINEAGE",       km: "បណ្តាញបញ្ញវន្ត",                fr: "LIGNÉE INTELLECTUELLE",                de: "INTELLEKTUELLE LINIE",     zh: "思想传承",             es: "LINAJE INTELECTUAL",                    hi: "बौद्धिक वंशावली" },
  further_reading:       { en: "FURTHER READING — DESIGN SCIENCE TRADITION", km: "ការអានបន្ថែម — ប្រពៃណីវិទ្យាសាស្ត្ររចនា", fr: "LECTURES COMPLÉMENTAIRES — TRADITION SCIENCE DU DESIGN", de: "WEITERE LEKTÜRE — DESIGN-WISSENSCHAFTS-TRADITION", zh: "延伸阅读 — 设计科学传统", es: "LECTURAS COMPLEMENTARIAS — TRADICIÓN DE CIENCIA DEL DISEÑO", hi: "आगे पढ़ें — डिज़ाइन विज्ञान परंपरा" },

  /* ── FullerPrinciplesPanel ────────────────────────────────────────────── */
  fuller_principles:        { en: "FULLER PRINCIPLES",         km: "គោលការណ៍ហ្វុលល័រ",              fr: "PRINCIPES DE FULLER",                   de: "FULLER-PRINZIPIEN",        zh: "富勒原则",             es: "PRINCIPIOS DE FULLER",                  hi: "फुलर सिद्धांत" },
  design_science_doctrine:  { en: "DESIGN SCIENCE DOCTRINE",  km: "គោលលទ្ធិវិទ្យាសាស្ត្ររចនា",     fr: "DOCTRINE DE LA SCIENCE DU DESIGN",      de: "DESIGN-WISSENSCHAFTS-DOKTRIN", zh: "设计科学教义",         es: "DOCTRINA DE CIENCIA DEL DISEÑO",        hi: "डिज़ाइन विज्ञान सिद्धांत" },
  fp_spaceship_title:       { en: "SPACESHIP EARTH",          km: "ផែនដីជាយានអវកាស",               fr: "VAISSEAU SPATIAL TERRE",                de: "RAUMSCHIFF ERDE",          zh: "地球号太空船",         es: "NAVE ESPACIAL TIERRA",                  hi: "अंतरिक्ष यान पृथ्वी" },
  fp_spaceship_desc:        { en: "Earth is a closed system. Every resource used is finite. Design with the whole system in mind.", km: "ផែនដីគឺជាប្រព័ន្ធបិទ។ ធនធានទាំងអស់មានកម្រិត។ រចនាដោយគិតដល់ប្រព័ន្ធទាំងមូល។", fr: "La Terre est un système fermé. Chaque ressource est finie. Concevez en gardant le système entier à l'esprit.", de: "Die Erde ist ein geschlossenes System. Jede Ressource ist endlich. Designen Sie mit dem Gesamtsystem im Hinterkopf.", zh: "地球是一个封闭系统。每种使用的资源都是有限的。以整体系统为出发点进行设计。", es: "La Tierra es un sistema cerrado. Cada recurso utilizado es finito. Diseña con todo el sistema en mente.", hi: "पृथ्वी एक बंद प्रणाली है। उपयोग किया गया प्रत्येक संसाधन सीमित है। पूरी प्रणाली को ध्यान में रखकर डिज़ाइन करें।" },
  fp_ephem_title:           { en: "EPHEMERALIZATION",         km: "ការប្រើប្រាស់ល្អ",               fr: "ÉPHÉMÉRALISATION",                      de: "EPHEMERALISIERUNG",        zh: "非物质化",             es: "EFEMERIZACIÓN",                         hi: "एफेमेरलाइज़ेशन" },
  fp_ephem_desc:            { en: "Do more and more with less and less until eventually doing everything with nothing.", km: "ធ្វើកាន់តែច្រើនជាមួយនឹងតិចរហូតដល់ធ្វើអ្វីៗដោយមិនមានអ្វី។", fr: "Faire de plus en plus avec de moins en moins jusqu'à tout faire avec rien.", de: "Mit immer weniger immer mehr erreichen, bis alles mit nichts getan wird.", zh: "用越来越少的资源做越来越多的事，最终用什么都没有的东西做所有事。", es: "Hacer más y más con menos y menos hasta eventualmente hacer todo con nada.", hi: "कम से कम के साथ अधिक से अधिक करें, जब तक कि अंततः कुछ भी नहीं के साथ सब कुछ करें।" },
  fp_synergy_title:         { en: "SYNERGY",                  km: "សម្ព័ន្ធភាព",                    fr: "SYNERGIE",                              de: "SYNERGIE",                 zh: "协同效应",             es: "SINERGIA",                              hi: "सहयोग" },
  fp_synergy_desc:          { en: "The behavior of a whole system unpredicted by any of its parts. Improving education improves health, food security, and energy efficiency.", km: "ឥរិយាបទរបស់ប្រព័ន្ធទាំងមូលដែលផ្នែកណាមួយមិនអាចទស្សន៍ទាយបាន។ ការអប់រំបង្កើនសុខភាព ស្បៀង និងថាមពល។", fr: "Le comportement d'un système entier imprévisible par ses parties. Améliorer l'éducation améliore la santé, la sécurité alimentaire et l'efficacité énergétique.", de: "Das Verhalten eines Gesamtsystems, das durch keinen seiner Teile vorhergesagt werden kann. Bildungsverbesserungen verbessern Gesundheit, Ernährungssicherheit und Energieeffizienz.", zh: "整体系统的行为无法由其任何部分预测。改善教育可以改善健康、粮食安全和能源效率。", es: "El comportamiento de un sistema completo que ninguna de sus partes puede predecir. Mejorar la educación mejora la salud, la seguridad alimentaria y la eficiencia energética.", hi: "एक पूर्ण प्रणाली का व्यवहार जो इसके किसी भी भाग द्वारा अप्रत्याशित है। शिक्षा में सुधार स्वास्थ्य, खाद्य सुरक्षा और ऊर्जा दक्षता में सुधार करता है।" },
  fp_design_title:          { en: "DESIGN SCIENCE",           km: "វិទ្យាសាស្ត្ររចនា",               fr: "SCIENCE DU DESIGN",                     de: "DESIGN-WISSENSCHAFT",      zh: "设计科学",             es: "CIENCIA DEL DISEÑO",                    hi: "डिज़ाइन विज्ञान" },
  fp_design_desc:           { en: "Use design thinking and technology — not politics — to solve global problems. Make the world work for 100% of humanity.", km: "ប្រើការគិតរចនា និងបច្ចេកវិទ្យា — មិនមែននយោបាយ — ដើម្បីដោះស្រាយបញ្ហាសកល។ ធ្វើឱ្យពិភពលោកដំណើរការសម្រាប់ ១០០% នៃមនុស្សជាតិ។", fr: "Utilisez la pensée design et la technologie — pas la politique — pour résoudre les problèmes mondiaux. Faites fonctionner le monde pour 100% de l'humanité.", de: "Design-Denken und Technologie — nicht Politik — um globale Probleme zu lösen. Lassen Sie die Welt für 100% der Menschheit funktionieren.", zh: "利用设计思维和技术——而非政治——解决全球问题。让世界为100%的人类服务。", es: "Usar el pensamiento de diseño y la tecnología — no la política — para resolver problemas globales. Hacer que el mundo funcione para el 100% de la humanidad.", hi: "वैश्विक समस्याओं को हल करने के लिए डिज़ाइन सोच और प्रौद्योगिकी का उपयोग करें — राजनीति नहीं। दुनिया को 100% मानवता के लिए काम करने दें।" },
  design_science_manifesto: { en: "DESIGN SCIENCE MANIFESTO", km: "ប្រកាសវិទ្យាសាស្ត្ររចនា",         fr: "MANIFESTE DE LA SCIENCE DU DESIGN",      de: "DESIGN-WISSENSCHAFTS-MANIFEST", zh: "设计科学宣言",         es: "MANIFIESTO DE CIENCIA DEL DISEÑO",      hi: "डिज़ाइन विज्ञान घोषणापत्र" },
  utopia_oblivion:          { en: '"Whether it is to be Utopia or Oblivion will be a touch-and-go relay race right up to the final moment."', km: '"ថាតើវាជាយូតូបៀ ឬការអន្ត:ធានរ វានឹងជាការប្រណាំងដ៏ស្វែងតឹងតែងរហូតដល់វិនាទីចុងក្រោយ។"', fr: '"Que ce soit l\'utopie ou l\'oubli sera une course de relais incertaine jusqu\'au dernier moment."', de: '"Ob es Utopie oder Oblivion sein wird, wird ein Kopf-an-Kopf-Rennen bis zum letzten Moment sein."', zh: '"无论是乌托邦还是遗忘，都将是直到最后一刻的紧张接力赛。"', es: '"Si será Utopía o el Olvido, será una carrera de relevos incierta hasta el último momento."', hi: '"चाहे यूटोपिया हो या विस्मरण, यह अंतिम क्षण तक एक रोमांचक रिले दौड़ होगी।"' },
  synergy_threshold:        { en: "SYNERGY THRESHOLD REACHED — Education improvements are cascading across health, food, and energy efficiency sectors.", km: "ដល់កម្រិតសម្ព័ន្ធ — ការអប់រំកំពុងផ្សាភ្ជាប់ទៅសុខភាព ស្បៀង និងថាមពល។", fr: "SEUIL DE SYNERGIE ATTEINT — Les améliorations éducatives se propagent à la santé, à l'alimentation et à l'efficacité énergétique.", de: "SYNERGIE-SCHWELLENWERT ERREICHT — Bildungsverbesserungen kaskadieren durch Gesundheit, Ernährung und Energieeffizienz.", zh: "协同阈值已达到 — 教育改善正向健康、粮食和能源效率部门级联蔓延。", es: "UMBRAL DE SINERGIA ALCANZADO — Las mejoras educativas se están propagando en cascada por los sectores de salud, alimentación y eficiencia energética.", hi: "सहयोग सीमा पहुंची — शिक्षा सुधार स्वास्थ्य, भोजन और ऊर्जा दक्षता क्षेत्रों में फैल रहे हैं।" },
  ephem_active_prefix:      { en: "EPHEMERALIZATION ACTIVE — Technology multiplier is accelerating all resource allocation efficiency by", km: "ការប្រើប្រាស់ល្អ សកម្ម — ប្រព័ន្ធពង្រីកបច្ចេកវិទ្យាកំពុងបង្កើនប្រសិទ្ធភាពគ្រប់ធនធានដោយ", fr: "ÉPHÉMÉRALISATION ACTIVE — Le multiplicateur technologique accélère toutes les ressources de", de: "EPHEMERALISIERUNG AKTIV — Technologie-Multiplikator beschleunigt alle Ressourceneffizienz um", zh: "非物质化已激活 — 技术倍增器正在加速所有资源分配效率，提升了", es: "EFEMERIZACIÓN ACTIVA — El multiplicador tecnológico está acelerando toda la eficiencia de asignación de recursos en", hi: "एफेमेरलाइज़ेशन सक्रिय — प्रौद्योगिकी गुणक सभी संसाधन आवंटन दक्षता को तेज कर रहा है" },

  /* ── LocationSearch ───────────────────────────────────────────────────── */
  location_search:          { en: "LOCATION SEARCH",          km: "ស្វែងរកទីតាំង",                  fr: "RECHERCHE D'EMPLACEMENT",               de: "STANDORTSUCHE",            zh: "位置搜索",             es: "BÚSQUEDA DE UBICACIÓN",                 hi: "स्थान खोज" },
  live_climate_data:        { en: "LIVE CLIMATE DATA",        km: "ទិន្នន័យអាកាសធាតុផ្ទាល់",         fr: "DONNÉES CLIMATIQUES EN DIRECT",         de: "LIVE-KLIMADATEN",          zh: "实时气候数据",         es: "DATOS CLIMÁTICOS EN VIVO",              hi: "लाइव जलवायु डेटा" },
  look_up_city:             { en: "LOOK UP ANY CITY'S CLIMATE VITAL SIGNS", km: "ស្វែងរកទិន្នន័យអាកាសធាតុ", fr: "RECHERCHER LES SIGNES VITAUX CLIMATIQUES", de: "KLIMAVITALZEICHEN EINER STADT SUCHEN", zh: "查询任意城市的气候生命体征", es: "CONSULTAR LOS SIGNOS VITALES CLIMÁTICOS DE CUALQUIER CIUDAD", hi: "किसी भी शहर के जलवायु महत्वपूर्ण संकेत देखें" },
  demo_mode_suffix:         { en: "· DEMO MODE",              km: "· គំរូ",                         fr: "· MODE DÉMO",                           de: "· DEMO-MODUS",             zh: "· 演示模式",           es: "· MODO DEMO",                           hi: "· डेमो मोड" },
  no_api_key:               { en: "NO API KEY",               km: "គ្មាន API KEY",                  fr: "PAS DE CLÉ API",                        de: "KEIN API-SCHLÜSSEL",       zh: "无 API 密钥",          es: "SIN CLAVE API",                         hi: "कोई API कुंजी नहीं" },
  go_btn:                   { en: "GO",                       km: "ទៅ",                             fr: "ALLER",                                 de: "LOS",                      zh: "前往",                 es: "IR",                                    hi: "जाएं" },
  city_not_found:           { en: "City not found.",          km: "រករកទីក្រុងមិនឃើញ។",             fr: "Ville introuvable.",                    de: "Stadt nicht gefunden.",    zh: "城市未找到。",         es: "Ciudad no encontrada.",                 hi: "शहर नहीं मिला।" },
  city_not_found_demo:      { en: "Without an API key, try one of the examples below.", km: "ដោយគ្មានកូន API សូមសាកល្បងឧទាហរណ៍ខាងក្រោម។", fr: "Sans clé API, essayez l'un des exemples ci-dessous.", de: "Ohne API-Schlüssel versuchen Sie eines der Beispiele unten.", zh: "没有 API 密钥，请尝试以下示例。", es: "Sin clave API, prueba uno de los ejemplos a continuación.", hi: "API कुंजी के बिना, नीचे दिए उदाहरणों में से एक आज़माएं।" },
  city_not_found_live:      { en: "Check spelling or try a nearby city.", km: "ពិនិត្យអក្ខរាវិរុទ្ធ ឬសាកល្បងទីក្រុងនៅជិត។", fr: "Vérifiez l'orthographe ou essayez une ville voisine.", de: "Überprüfen Sie die Schreibweise oder versuchen Sie eine nahegelegene Stadt.", zh: "检查拼写或尝试附近的城市。", es: "Revisa la ortografía o prueba una ciudad cercana.", hi: "वर्तनी जांचें या पास के शहर का प्रयास करें।" },
  example_cities:           { en: "EXAMPLE CITIES (DEMO)",   km: "ទីក្រុងគំរូ (ការធ្វើតាម)",        fr: "VILLES EXEMPLES (DÉMO)",                de: "BEISPIELSTÄDTE (DEMO)",    zh: "示例城市（演示）",     es: "CIUDADES DE EJEMPLO (DEMO)",            hi: "उदाहरण शहर (डेमो)" },
  search_placeholder_live:  { en: "Search any city...",       km: "ស្វែងរកទីក្រុង...",               fr: "Rechercher une ville...",               de: "Stadt suchen...",          zh: "搜索任意城市...",      es: "Buscar cualquier ciudad...",            hi: "कोई भी शहर खोजें..." },
  search_placeholder_demo:  { en: "Search city (e.g. Kampong Chhnang)", km: "ស្វែងរក (ឧ. កំពង់ឆ្នាំង)", fr: "Chercher ville (ex: Phnom Penh)", de: "Stadt suchen (z.B. Phnom Penh)", zh: "搜索城市（例如：Kampong Chhnang）", es: "Buscar ciudad (ej. Kampong Chhnang)", hi: "शहर खोजें (जैसे मुंबई)" },
  searching_btn:            { en: "Searching...",        km: "កំពុងស្វែងរក...",          fr: "Recherche...",                    de: "Suche läuft...",           zh: "搜索中...",             es: "Buscando...",                           hi: "खोज रहे हैं..." },
  workshop_mode_label:      { en: "WORKSHOP MODE",       km: "របៀបសិក្ខាសាលា",            fr: "MODE ATELIER",                    de: "WORKSHOP-MODUS",           zh: "工作坊模式",           es: "MODO TALLER",                           hi: "कार्यशाला मोड" },
  workshop_active:          { en: "Infinite budget · No game-over · Educator mode", km: "ថវិកាគ្មានដែន · គ្មានការបរាជ័យ · សម្រាប់គ្រូ", fr: "Budget infini · Pas de défaite · Mode éducateur", de: "Unbegrenzt Budget · Kein Spielende · Lehrermodus", zh: "无限预算 · 无游戏结束 · 教育者模式", es: "Presupuesto ilimitado · Sin fin de juego · Modo educador", hi: "असीमित बजट · कोई गेम-ओवर नहीं · शिक्षक मोड" },
  workshop_inactive:        { en: "Standard play · Budget limits apply", km: "លែងធម្មតា · ដែនថវិកា", fr: "Jeu standard · Limites de budget", de: "Standard-Spiel · Budgetlimits gelten", zh: "标准游戏 · 预算限制适用", es: "Juego estándar · Se aplican límites de presupuesto", hi: "मानक खेल · बजट सीमाएं लागू" },
  open_meteo_aqi:           { en: "Open-Meteo AQI",      km: "Open-Meteo AQI",           fr: "Open-Meteo AQI",                  de: "Open-Meteo AQI",           zh: "Open-Meteo AQI",       es: "Open-Meteo AQI",                        hi: "Open-Meteo AQI" },
  fetching_nasa:            { en: "Loading climate data...", km: "កំពុងទាញទិន្នន័យ...",   fr: "Chargement des données...",       de: "Klimadaten werden geladen...", zh: "加载气候数据...",      es: "Cargando datos climáticos...",          hi: "जलवायु डेटा लोड हो रहा है..." },
  fetching_climate:         { en: "Fetching live data...", km: "ទាញទិន្នន័យផ្ទាល់...",     fr: "Récupération des données...",     de: "Live-Daten werden abgerufen...", zh: "获取实时数据...",      es: "Obteniendo datos en vivo...",           hi: "लाइव डेटा प्राप्त हो रहा है..." },
  global_averages_label:    { en: "GLOBAL AVERAGES",      km: "មធ្យមភាគសកល",              fr: "MOYENNES MONDIALES",              de: "GLOBALE DURCHSCHNITTE",    zh: "全球平均值",           es: "PROMEDIOS GLOBALES",                    hi: "वैश्विक औसत" },
  mean_temperature:         { en: "MEAN TEMPERATURE",     km: "សីតុណ្ហភាពមធ្យម",          fr: "TEMPÉRATURE MOYENNE",             de: "MITTELTEMPERATUR",         zh: "平均气温",             es: "TEMPERATURA MEDIA",                     hi: "औसत तापमान" },
  anomaly_label:            { en: "vs baseline",          km: "ធៀបនឹងមូលដ្ឋាន",           fr: "vs référence",                    de: "vs. Basis",                zh: "vs 基线",              es: "vs línea base",                         hi: "बेसलाइन के सापेक्ष" },
  solar_insolation:         { en: "SOLAR INSOLATION",     km: "កម្លាំងព្រះអាទិត្យ",        fr: "INSOLATION SOLAIRE",              de: "SONNENEINSTRAHLUNG",       zh: "太阳辐照度",           es: "INSOLACIÓN SOLAR",                      hi: "सौर विकिरण" },
  solar_sub:                { en: "daily avg kWh/m²",     km: "មធ្យមថ្ងៃ kWh/m²",         fr: "moy. journalière kWh/m²",         de: "Tagesdurchschnitt kWh/m²", zh: "日均 kWh/m²",          es: "prom. diario kWh/m²",                   hi: "दैनिक औसत kWh/m²" },
  precipitation:            { en: "PRECIPITATION",        km: "ភ្លៀង",                     fr: "PRÉCIPITATIONS",                  de: "NIEDERSCHLAG",             zh: "降水量",               es: "PRECIPITACIONES",                       hi: "वर्षा" },
  temp_anomaly:             { en: "TEMP ANOMALY",         km: "សីតុណ្ហភាពខ្ញែ",            fr: "ANOMALIE DE TEMP.",               de: "TEMPERATURANOMALIE",       zh: "气温异常",             es: "ANOMALÍA DE TEMPERATURA",               hi: "तापमान विसंगति" },
  exceeds_paris:            { en: "Exceeds Paris +1.5°C", km: "លើសសម្ព័ន្ធប៉ារីស +1.5°C",  fr: "Dépasse Paris +1,5°C",            de: "Überschreitet Paris +1,5°C", zh: "超过巴黎 +1.5°C",    es: "Supera París +1.5°C",                   hi: "पेरिस +1.5°C से अधिक" },
  within_paris:             { en: "Within Paris target",  km: "ក្នុងគោលដៅប៉ារីស",          fr: "Dans la cible de Paris",          de: "Im Pariser Ziel",          zh: "在巴黎目标范围内",     es: "Dentro del objetivo de París",          hi: "पेरिस लक्ष्य के भीतर" },
  click_map_prompt:         { en: "Click any country on the map or search a city above to see live data.", km: "ចុចប្រទេសណាមួយនៅលើផែនទី ឬស្វែងរកទីក្រុង ដើម្បីមើលទិន្នន័យផ្ទាល់។", fr: "Cliquez sur un pays de la carte ou cherchez une ville pour voir les données en direct.", de: "Klicken Sie auf ein Land oder suchen Sie eine Stadt für Live-Daten.", zh: "点击地图上的任意国家或在上方搜索城市以查看实时数据。", es: "Haz clic en cualquier país del mapa o busca una ciudad arriba para ver datos en vivo.", hi: "लाइव डेटा देखने के लिए मानचित्र पर किसी भी देश पर क्लिक करें या ऊपर शहर खोजें।" },
  surface_conditions:       { en: "SURFACE CONDITIONS",   km: "លក្ខខណ្ឌផ្ទៃ",              fr: "CONDITIONS DE SURFACE",           de: "OBERFLÄCHENBEDINGUNGEN",   zh: "地面状况",             es: "CONDICIONES SUPERFICIALES",             hi: "सतह की स्थितियां" },
  fallback_label:           { en: "ESTIMATE",             km: "ប្រមាណ",                   fr: "ESTIMATION",                      de: "SCHÄTZWERT",               zh: "估算",                 es: "ESTIMACIÓN",                            hi: "अनुमान" },
  high_solar:               { en: "high solar potential", km: "សក្តានុពលព្រះអាទិត្យខ្ពស់",  fr: "fort potentiel solaire",          de: "hohes Solarpotenzial",     zh: "高太阳能潜力",         es: "alto potencial solar",                  hi: "उच्च सौर क्षमता" },
  moderate_solar:           { en: "moderate solar",       km: "ព្រះអាទិត្យមធ្យម",           fr: "solaire modéré",                  de: "mäßige Sonne",             zh: "中等太阳能",           es: "solar moderado",                        hi: "मध्यम सौर" },
  us_aqi_label:             { en: "US AQI",               km: "US AQI",                   fr: "IQA US",                          de: "US-Luftqualität",          zh: "美国 AQI",             es: "ICA EE.UU.",                            hi: "US AQI" },
  air_quality_index:        { en: "AIR QUALITY INDEX",    km: "សន្ទស្សន៍គុណភាពខ្យល់",      fr: "INDICE DE QUALITÉ DE L'AIR",      de: "LUFTQUALITÄTSINDEX",       zh: "空气质量指数",         es: "ÍNDICE DE CALIDAD DEL AIRE",            hi: "वायु गुणवत्ता सूचकांक" },

  /* ── Vital Synergy Combos ──────────────────────────────────────────────── */
  synergy_unlocked_hdr:      { en: "SYNERGY UNLOCKED",          km: "ទំនាក់ទំនងបានដោះសោ",           fr: "SYNERGIE DÉBLOQUÉE",              de: "SYNERGIE FREIGESCHALTET",  zh: "协同效应已解锁",     es: "SINERGIA DESBLOQUEADA",          hi: "सहयोग अनलॉक" },
  synergy_effect_lbl:        { en: "PERMANENT EFFECT",          km: "ផលប៉ះពាល់អចិន្ត្រៃយ៍",           fr: "EFFET PERMANENT",                 de: "DAUERHAFTER EFFEKT",       zh: "永久效果",           es: "EFECTO PERMANENTE",              hi: "स्थायी प्रभाव" },
  synergy_bucky_lbl:         { en: "BUCKY'S REACTION",          km: "ប្រតិកម្ម Bucky",                fr: "RÉACTION DE BUCKY",               de: "BUCKY'S REAKTION",         zh: "巴基的反应",         es: "REACCIÓN DE BUCKY",              hi: "बकी की प्रतिक्रिया" },
  synergy_continue:          { en: "CONTINUE MISSION",          km: "បន្តបេសកម្ម",                   fr: "CONTINUER LA MISSION",            de: "MISSION FORTSETZEN",       zh: "继续任务",           es: "CONTINUAR MISIÓN",               hi: "मिशन जारी रखें" },

  /* Combo names */
  syn_livingry_name:         { en: "LIVINGRY MULTIPLIER",       km: "មេគុណការរស់នៅ",                 fr: "MULTIPLICATEUR DE MODE DE VIE",   de: "LEBENSGRUNDLAGEN-MULTIPLIKATOR", zh: "生计倍增器",         es: "MULTIPLICADOR DE MEDIOS DE VIDA", hi: "जीवन-यापन गुणक" },
  syn_spaceship_grid_name:   { en: "SPACESHIP GRID",            km: "ក្រឡាចត្រង្គយានអវកាស",           fr: "GRILLE DU VAISSEAU SPATIAL",       de: "RAUMSCHIFF-NETZWERK",      zh: "太空船网格",         es: "RED DE LA NAVE ESPACIAL",         hi: "अंतरिक्ष यान ग्रिड" },
  syn_edu_cascade_name:      { en: "EDUCATION CASCADE",         km: "滝ខ្សែបណ្ដោះ​ការអប់រំ",           fr: "CASCADE ÉDUCATIVE",               de: "BILDUNGS-KASKADE",         zh: "教育级联",           es: "CASCADA EDUCATIVA",               hi: "शिक्षा कैस्केड" },
  syn_blue_green_name:       { en: "BLUE-GREEN ALLIANCE",       km: "សម្ព័ន្ធ​ខៀវ-បៃតង",               fr: "ALLIANCE BLEUE-VERTE",            de: "BLAU-GRÜNE ALLIANZ",       zh: "蓝绿联盟",           es: "ALIANZA AZUL-VERDE",              hi: "नीले-हरे गठबंधन" },
  syn_ephem_nexus_name:      { en: "EPHEMERALIZATION NEXUS",    km: "ចំណុចប្រសព្វ​អេហ្វីមើរ",           fr: "NEXUS D'ÉPHÉMÉRALISATION",        de: "EPHEMERALISIERUNGS-NEXUS", zh: "非物质化枢纽",       es: "NEXO DE EFEMERIZACIÓN",           hi: "एफेमेरलाइज़ेशन नेक्सस" },
  syn_design_synthesis_name: { en: "DESIGN SCIENCE SYNTHESIS",  km: "ការសំយោគ​វិទ្យាសាស្ត្ររចនា",       fr: "SYNTHÈSE DE SCIENCE DU DESIGN",   de: "DESIGN-WISSENSCHAFTS-SYNTHESE", zh: "设计科学综合",       es: "SÍNTESIS DE CIENCIA DEL DISEÑO",  hi: "डिज़ाइन विज्ञान संश्लेषण" },
  syn_trim_tab_name:         { en: "TRIM TAB BREAKTHROUGH",     km: "ការរីកចម្រើន​ Trim Tab",           fr: "PERCÉE DU GOUVERNAIL",            de: "TRIM-TAB-DURCHBRUCH",      zh: "调节片突破",         es: "AVANCE DE LA ALETA COMPENSADORA", hi: "ट्रिम टैब सफलता" },

  /* Combo descriptions */
  syn_livingry_desc:         { en: "Clean water infrastructure has educated communities to become health innovators. Sanitation knowledge multiplied through literacy networks — Global Health surges permanently.", km: "ហេដ្ឋារចនាសម្ព័ន្ធទឹកស្អាតបានអប់រំសហគមន៍ឱ្យក្លាយជាអ្នកបង្កើតថ្មីខាងសុខភាព។ ចំណេះដឹង​អនាម័យ​ត្រូវ​ពង្រីក​តាម​បណ្តាញ​សំណេរ។", fr: "L'infrastructure d'eau potable a éduqué les communautés à devenir des innovateurs de santé. Le savoir sanitaire se multiplie à travers les réseaux d'alphabétisation.", de: "Saubere Wasserinfrastruktur hat Gemeinschaften zu Gesundheitsinnovatoren ausgebildet. Sanitärwissen multipliziert sich durch Alphabetisierungsnetzwerke.", zh: "清洁水利基础设施教育社区成为健康创新者。卫生知识通过识字网络倍增——全球健康永久飙升。", es: "La infraestructura de agua potable ha educado a las comunidades para convertirse en innovadores de la salud. El conocimiento sanitario se multiplicó a través de redes de alfabetización — la Salud Global aumenta permanentemente.", hi: "स्वच्छ जल अवसंरचना ने समुदायों को स्वास्थ्य नवोन्मेषकों के रूप में शिक्षित किया। स्वच्छता ज्ञान साक्षरता नेटवर्क के माध्यम से गुणा हुआ — वैश्विक स्वास्थ्य स्थायी रूप से बढ़ा।" },
  syn_spaceship_grid_desc:   { en: "Renewable energy at scale, backed by political unity, has created a self-reinforcing planetary grid. Energy scarcity becomes a memory — output multiplies across every sector.", km: "ថាមពលកកើតឡើងវិញក្នុងទំហំធំ ដែលគាំទ្រដោយឯកភាពនយោបាយ បានបង្កើតក្រឡាចត្រង្គផែនដីដែលពង្រីកខ្លួន។", fr: "Les énergies renouvelables à grande échelle, soutenues par l'unité politique, ont créé un réseau planétaire autorenforcé.", de: "Erneuerbare Energien im großen Maßstab, unterstützt durch politische Einheit, haben ein sich selbst verstärkendes Planetennetz geschaffen.", zh: "规模化可再生能源在政治统一的支持下创造了自我强化的星球网格。能源匮乏成为历史——各行各业的产出倍增。", es: "Las energías renovables a escala, respaldadas por la unidad política, han creado una red planetaria auto-reforzante. La escasez energética se convierte en un recuerdo — la producción se multiplica en todos los sectores.", hi: "राजनीतिक एकता द्वारा समर्थित बड़े पैमाने पर नवीकरणीय ऊर्जा ने एक स्व-प्रवर्धक ग्रहीय ग्रिड बनाया। ऊर्जा की कमी एक स्मृति बन जाती है — हर क्षेत्र में उत्पादन गुणा होता है।" },
  syn_edu_cascade_desc:      { en: "Educated populations become precision farmers. Literacy drives food system efficiency — fewer inputs, higher yields, lower waste. A virtuous cycle now accelerates food and health simultaneously.", km: "ប្រជាជនដែលមានការអប់រំក្លាយជាអ្នកធ្វើកសិកម្មប្រកបដោយភាពច្បាស់លាស់។ ការអក្ខរកម្មមានឥទ្ធិពលជំរុញប្រសិទ្ធភាព​ប្រព័ន្ធ​ស្បៀង។", fr: "Les populations éduquées deviennent des agriculteurs de précision. L'alphabétisation améliore l'efficacité du système alimentaire.", de: "Gebildete Bevölkerungen werden zu Präzisionsbauern. Alphabetisierung treibt die Effizienz des Lebensmittelsystems an.", zh: "受过教育的人口成为精准农民。识字率推动粮食系统效率——更少投入、更高产量、更低浪费。", es: "Las poblaciones educadas se convierten en agricultores de precisión. La alfabetización impulsa la eficiencia del sistema alimentario — menos insumos, mayores rendimientos, menor desperdicio. Un ciclo virtuoso acelera la alimentación y la salud simultáneamente.", hi: "शिक्षित जनसंख्या सटीक किसान बन जाती है। साक्षरता खाद्य प्रणाली की दक्षता बढ़ाती है — कम निवेश, अधिक उपज, कम बर्बादी। एक सद्गुण चक्र अब भोजन और स्वास्थ्य दोनों को एक साथ तेज करता है।" },
  syn_blue_green_desc:       { en: "Healthy watersheds feed healthy ecosystems. Water security and biodiversity have entered a co-evolutionary spiral — each reinforces the other in ways no single policy could predict.", km: "អាងទឹកដែលមានសុខភាពល្អផ្គត់ផ្គង់អេកូប្រព័ន្ធដែលមានសុខភាពល្អ។ សន្តិសុខទឹក​និង​ជីវវិទ្យ​ចម្រុះ​បានចូលក្នុង​ម្លិះ​វិវัฒนEvolution​ទៅវិញ​ទៅ​មក​។", fr: "Des bassins versants sains alimentent des écosystèmes sains. La sécurité de l'eau et la biodiversité ont entamé une spirale co-évolutive.", de: "Gesunde Einzugsgebiete ernähren gesunde Ökosysteme. Wassersicherheit und Biodiversität haben eine ko-evolutionäre Spirale betreten.", zh: "健康的分水岭滋养健康的生态系统。水资源安全和生物多样性进入协同演化的螺旋——彼此相互强化，非单一政策能预测。", es: "Las cuencas hidrográficas saludables alimentan ecosistemas saludables. La seguridad hídrica y la biodiversidad han entrado en una espiral co-evolutiva — cada una refuerza a la otra de formas que ninguna política por sí sola podría predecir.", hi: "स्वस्थ जलग्रहण क्षेत्र स्वस्थ पारिस्थितिकी तंत्र को पोषित करते हैं। जल सुरक्षा और जैव विविधता एक सह-विकासवादी सर्पिल में प्रवेश कर चुकी हैं।" },
  syn_ephem_nexus_desc:      { en: "Abundant clean energy powers research infrastructure. Doing more with less — Fuller's ephemeralization — is now operational at civilizational scale. Technology multiplies its own gains.", km: "ថាមពល​ស្អាតដ៏ច្រើន​ជំរុញ​ហេដ្ឋារចនាសម្ព័ន្ធ​ស្រាវជ្រាវ។ ការ​ធ្វើ​ច្រើន​ជាមួយ​តិច — Ephemeralization របស់ Fuller — ឥឡូវ​ដំណើរការ​ក្នុង​ទំហំ​អារ្យធម៌​។", fr: "Une énergie propre abondante alimente l'infrastructure de recherche. Faire plus avec moins — l'éphéméralisation de Fuller — est maintenant opérationnelle à l'échelle civilisationnelle.", de: "Reichlich saubere Energie versorgt die Forschungsinfrastruktur. Mehr mit weniger tun — Fullers Ephemeralisierung — ist jetzt auf zivilisatorischer Ebene operativ.", zh: "丰富的清洁能源驱动研究基础设施。用更少做更多——富勒的非物质化——现已在文明尺度上运行。技术倍增自身的收益。", es: "La abundante energía limpia impulsa la infraestructura de investigación. Hacer más con menos — la efemerización de Fuller — está ahora operativa a escala civilizacional. La tecnología multiplica sus propias ganancias.", hi: "प्रचुर स्वच्छ ऊर्जा अनुसंधान अवसंरचना को शक्ति प्रदान करती है। कम से अधिक करना — फुलर का एफेमेरलाइज़ेशन — अब सभ्यतागत पैमाने पर परिचालित है।" },
  syn_design_synthesis_desc: { en: "When all planetary vital signs rise together, a threshold is crossed where progress becomes self-sustaining. Fuller called this the moment humanity stops being a problem and starts being the solution.", km: "នៅពេលសញ្ញាជីវិតនៃភពធ្លោ ត្រូវឡើងទៅជាមួយគ្នា ចំណុចកំណត់ ត្រូវឆ្លងកាត់ ដែលការវឌ្ឍនភាពក្លាយជាខ្ថខ្លួនឯង។ Fuller ហៅនេះថាជាពេលដែលមនុស្សជាតិឈប់ជាបញ្ហាហើយចាប់ផ្ដើមជាដំណោះស្រាយ។", fr: "Lorsque tous les signes vitaux planétaires s'élèvent ensemble, un seuil est franchi où le progrès devient auto-entretenu. Fuller a appelé cela le moment où l'humanité cesse d'être un problème et commence à être la solution.", de: "Wenn alle planetaren Lebenszeichen gemeinsam steigen, wird eine Schwelle überschritten, ab der Fortschritt selbsttragend wird. Fuller nannte dies den Moment, in dem die Menschheit aufhört, ein Problem zu sein und beginnt, die Lösung zu sein.", zh: "当所有星球生命体征共同提升时，进步跨越了自我维持的阈值。富勒称这是人类停止成为问题而开始成为解决方案的时刻。", es: "Cuando todos los signos vitales planetarios suben juntos, se cruza un umbral donde el progreso se vuelve autosostenible. Fuller llamó a esto el momento en que la humanidad deja de ser un problema y comienza a ser la solución.", hi: "जब सभी ग्रहीय महत्वपूर्ण संकेत एक साथ उठते हैं, तो एक सीमा पार होती है जहां प्रगति स्व-संधारणीय हो जाती है। फुलर ने इसे वह क्षण कहा जब मानवता एक समस्या होना बंद कर देती है और समाधान बनना शुरू करती है।" },

  /* ── Export / Report Card ─────────────────────────────────────────────── */
  export_report:            { en: "EXPORT REPORT CARD",     km: "ទាញយករបាយការណ៍",              fr: "EXPORTER LE RAPPORT",           de: "BERICHT EXPORTIEREN",      zh: "导出成绩单",           es: "EXPORTAR TARJETA DE INFORME",     hi: "रिपोर्ट कार्ड निर्यात करें" },
  export_report_short:      { en: "EXPORT PDF",             km: "ទាញយក PDF",                   fr: "EXPORT PDF",                    de: "PDF EXPORTIEREN",          zh: "导出 PDF",             es: "EXPORTAR PDF",                    hi: "PDF निर्यात करें" },
  generating_pdf:           { en: "GENERATING…",            km: "កំពុងបង្កើត…",                fr: "GÉNÉRATION…",                   de: "WIRD ERSTELLT…",           zh: "生成中…",              es: "GENERANDO…",                      hi: "बन रहा है…" },
  commander_name_label:     { en: "YOUR NAME (OPTIONAL)",   km: "ឈ្មោះរបស់អ្នក (ជាជម្រើស)",    fr: "VOTRE NOM (FACULTATIF)",        de: "IHR NAME (OPTIONAL)",      zh: "您的姓名（可选）",     es: "TU NOMBRE (OPCIONAL)",            hi: "आपका नाम (वैकल्पिक)" },
  commander_placeholder:    { en: "Commander name…",        km: "ឈ្មោះអ្នកបញ្ជា…",             fr: "Nom du commandant…",            de: "Kommandant Name…",         zh: "指挥官名称…",          es: "Nombre del comandante…",          hi: "कमांडर का नाम…" },

  /* ── World Game Mission Quote ─────────────────────────────────────────── */
  world_game_mission_label: {
    en: "WORLD GAME MISSION",
    km: "WORLD GAME MISSION / បេសកម្ម",
    fr: "MISSION / WORLD GAME",
    de: "WORLD GAME MISSION / AUFTRAG",
    zh: "世界游戏使命",
    es: "MISIÓN DEL JUEGO MUNDIAL",
    hi: "विश्व खेल मिशन",
  },
  world_game_mission: {
    en: "\"To make the world work for 100% of humanity in the shortest possible time through spontaneous cooperation — without ecological offense or the disadvantage of anyone.\"",
    km: "«ធ្វើឲ្យពិភពលោកដំណើរការសម្រាប់មនុស្ស ១០០% ក្នុងរយៈពេលខ្លីបំផុតដោយការសហប្រតិបត្តិការដោយឯកឯង — ដោយគ្មានការប៉ះពាល់ដល់បរិស្ថាន ឬការចាញ់បង្ខំរបស់នរណាម្នាក់ឡើយ។»",
    fr: "\"Faire fonctionner le monde pour 100 % de l'humanité dans les plus brefs délais par une coopération spontanée — sans dommage écologique ni désavantage pour quiconque.\"",
    de: "\"Die Welt für 100 % der Menschheit in kürzester Zeit durch spontane Zusammenarbeit zum Funktionieren zu bringen — ohne ökologischen Schaden oder den Nachteil von irgendjemandem.\"",
    zh: "\"让世界在最短的时间内通过自发合作为100%的人类服务——无生态冒犯或任何人的不利。\"",
    es: "\"Hacer que el mundo funcione para el 100% de la humanidad en el menor tiempo posible mediante la cooperación espontánea — sin ofensa ecológica ni desventaja para nadie.\"",
    hi: "\"स्वतःस्फूर्त सहयोग के माध्यम से यथाशीघ्र 100% मानवता के लिए दुनिया को काम करने योग्य बनाना — बिना किसी पारिस्थितिक अपराध या किसी के नुकसान के।\"",
  },

  /* ── Real World Application Bridge ───────────────────────────────────── */
  real_world_bridge: {
    en: "REAL WORLD APPLICATION",
    km: "ការអនុវត្តក្នុងពិភពពិត",
    fr: "APPLICATION DANS LE MONDE RÉEL",
    de: "ANWENDUNG IN DER REALEN WELT",
    zh: "现实世界应用",
    es: "APLICACIÓN EN EL MUNDO REAL",
    hi: "वास्तविक विश्व अनुप्रयोग",
  },
  scc_title: {
    en: "School Connect Cambodia",
    km: "School Connect Cambodia",
    fr: "School Connect Cambodia",
    de: "School Connect Cambodia",
    zh: "School Connect Cambodia",
    es: "School Connect Cambodia",
    hi: "School Connect Cambodia",
  },
  scc_description: {
    en: "A live bilingual platform improving health and medical literacy for students in the Mekong Delta. See Design Science in action.",
    km: "វេទិកាពីរភាសាដែលធ្វើអោយប្រសើរឡើងនូវអក្ខរកម្មសុខភាព និងវេជ្ជសាស្ត្រសម្រាប់សិស្ស។ សូមមើលវិទ្យាសាស្ត្ររចនាក្នុងសកម្មភាពជាក់ស្តែង។",
    fr: "Une plateforme bilingue en direct améliorant la littératie en santé et en médecine pour les étudiants. Découvrez la Science du Design en action.",
    de: "Eine zweisprachige Live-Plattform zur Verbesserung der Gesundheits- und Medizinkompetenz von Schülern. Erleben Sie Design-Wissenschaft in Aktion.",
    zh: "一个实时双语平台，改善湄公河三角洲学生的健康和医学素养。看设计科学在行动。",
    es: "Una plataforma bilingüe en vivo que mejora la alfabetización en salud y medicina para estudiantes en el Delta del Mekong. Observa la Ciencia del Diseño en acción.",
    hi: "मेकांग डेल्टा के छात्रों के लिए स्वास्थ्य और चिकित्सा साक्षरता में सुधार करने वाला एक लाइव द्विभाषी प्लेटफ़ॉर्म। डिज़ाइन विज्ञान को क्रिया में देखें।",
  },
  visit_project: {
    en: "VISIT PROJECT",
    km: "ចូលមើលគម្រោង",
    fr: "VISITER LE PROJET",
    de: "PROJEKT BESUCHEN",
    zh: "访问项目",
    es: "VISITAR PROYECTO",
    hi: "प्रोजेक्ट देखें",
  },

  /* ── Post-Scarcity Sandbox Mode ──────────────────────────────────────── */
  sandbox_mode_label:        { en: "POST-SCARCITY SANDBOX MODE",               km: "របៀបសំណែន ក្រោយកង្វះខាត",                fr: "MODE SANDBOX POST-PÉNURIE",             de: "POST-SCARCITY-SANDBOX-MODUS",           zh: "后匮乏沙盒模式",     es: "MODO SANDBOX POST-ESCASEZ",             hi: "पोस्ट-स्कार्सिटी सैंडबॉक्स मोड" },
  sandbox_era_header:        { en: "POST-SCARCITY ERA",                        km: "យុគសម័យក្រោយកង្វះខាត",                   fr: "ÈRE POST-PÉNURIE",                      de: "POST-SCARCITY-ÄRA",                     zh: "后匮乏时代",         es: "ERA POST-ESCASEZ",                      hi: "उत्तर-अभाव युग" },
  sandbox_era_sub:           { en: "Resource constraints dissolved — design freely", km: "រឹតបន្តឹងធនធានត្រូវបានដោះស្រាយ",        fr: "Contraintes de ressources dissoutes",    de: "Ressourcenbeschränkungen aufgehoben",    zh: "资源约束已消除",     es: "Restricciones de recursos disueltas",   hi: "संसाधन बाधाएं समाप्त" },
  sandbox_unlocked_msg:      { en: "Vitals avg ≥ 95% — Sandbox unlocked",     km: "សញ្ញាសំខាន់ ≥ ៩៥% — ដោះសោរបៀបសំណែន",   fr: "Vit. moy. ≥ 95% — Sandbox débloqué",    de: "Vitaldaten ≥ 95% — Sandbox freigeschaltet", zh: "体征均值 ≥ 95% — 沙盒解锁", es: "Prom. signos ≥ 95% — Sandbox desbloqueado", hi: "औसत ≥ 95% — सैंडबॉक्स अनलॉक" },
  sandbox_locked_hint:       { en: "Reach 95% planetary vitals to unlock",    km: "ឈានដល់ ៩៥% ដើម្បីដោះសោ",                fr: "Atteignez 95% des signes planétaires",  de: "95% der Planetenwerte erreichen",       zh: "达到95%星球指标解锁", es: "Alcanza 95% de vitales planetarios",    hi: "95% ग्रहीय संकेत प्राप्त करें" },
  sandbox_toggle_hint:       { en: "Remove all resource conflicts",            km: "លុបបំបាត់ការប្រឈមមុខគ្នាធនធានទាំងអស់",   fr: "Supprimer tous les conflits de ressources", de: "Alle Ressourcenkonflikte entfernen",    zh: "消除所有资源冲突",   es: "Eliminar todos los conflictos de recursos", hi: "सभी संसाधन संघर्ष हटाएं" },
  sandbox_future_tech:       { en: "FUTURE TECH SLIDERS",                     km: "ឧបករណ៍បញ្ជាបច្ចេកទេសសម័យអនាគត",          fr: "CURSEURS TECH FUTUR",                   de: "ZUKUNFTS-TECH-REGLER",                  zh: "未来技术滑块",       es: "CONTROLES DE TECNOLOGÍA FUTURA",        hi: "भविष्य तकनीक स्लाइडर" },
  sandbox_future_tech_desc:  { en: "Speculative Design Science beyond current physical limits", km: "វិទ្យាសាស្ត្ររចនាលើសដែនកំណត់ 2050", fr: "Science du Design spéculative au-delà des limites actuelles", de: "Spekulative Designwissenschaft jenseits physikalischer Grenzen", zh: "超越当前物理限制的推测性设计科学", es: "Ciencia del Diseño especulativa más allá de los límites actuales", hi: "वर्तमान भौतिक सीमाओं से परे सट्टा डिज़ाइन विज्ञान" },
  sandbox_orbital_energy:    { en: "Orbital Energy Rings",                    km: "ចិញ្ចៀនថាមពលក្នុងគន្លង",                  fr: "Anneaux d'Énergie Orbitaux",            de: "Orbitale Energieringe",                 zh: "轨道能量环",         es: "Anillos de Energía Orbital",            hi: "ऑर्बिटल एनर्जी रिंग्स" },
  sandbox_orbital_energy_desc:{ en: "Solar satellite arrays beam limitless clean energy to every city", km: "ផ្កាយរណបព្រះអាទិត្យចាំងផ្ទុំថាមពលស្អាតគ្មានកំណត់", fr: "Satellites solaires transmettent de l'énergie propre illimitée", de: "Solar-Satellitenarrays senden saubere Energie in jede Stadt", zh: "太阳能卫星阵列向每座城市传输无限清洁能源", es: "Arreglos de satélites solares transmiten energía limpia ilimitada", hi: "सौर उपग्रह सरणियाँ हर शहर को असीमित स्वच्छ ऊर्जा प्रदान करती हैं" },
  sandbox_orbital_synergy:   { en: "↑ Energy → max, ↓ CO₂ → zero, ↑ Biodiversity", km: "↑ ថាមពល → អតិបរមា, ↓ CO₂ → សូន្យ, ↑ ជីវចម្រុះ", fr: "↑ Énergie → max, ↓ CO₂ → zéro, ↑ Biodiversité", de: "↑ Energie → max, ↓ CO₂ → null, ↑ Biodiversität", zh: "↑ 能源 → 最大, ↓ CO₂ → 零, ↑ 生物多样性", es: "↑ Energía → máx, ↓ CO₂ → cero, ↑ Biodiversidad", hi: "↑ ऊर्जा → अधिकतम, ↓ CO₂ → शून्य, ↑ जैव विविधता" },
  sandbox_molecular_reassembly:{ en: "Molecular Reassembly",                  km: "ការផ្គំម្ហ័ករម៉ូលេគុល",                   fr: "Réassemblage Moléculaire",              de: "Molekulare Wiederzusammensetzung",       zh: "分子重组",           es: "Reensemblaje Molecular",                hi: "आण्विक पुनर्संयोजन" },
  sandbox_molecular_desc:    { en: "Nanotechnology converts all waste streams to usable resources", km: "ណាណូបច្ចេកវិទ្យាបំប្លែងសំណល់ទៅជាធនធានប្រើប្រាស់", fr: "Nanotechnologie convertit les déchets en ressources", de: "Nanotechnologie wandelt alle Abfallströme in nutzbare Ressourcen um", zh: "纳米技术将所有废物转化为可用资源", es: "Nanotecnología convierte residuos en recursos utilizables", hi: "नैनोतकनीक सभी अपशिष्ट धाराओं को उपयोगी संसाधनों में परिवर्तित करती है" },
  sandbox_molecular_synergy: { en: "↑ Food → 100%, ↑ Water → 100%, zero waste", km: "↑ ស្បៀង → ១០០%, ↑ ទឹក → ១០០%, គ្មានសំណល់", fr: "↑ Alimentation → 100%, ↑ Eau → 100%, zéro déchet", de: "↑ Nahrung → 100%, ↑ Wasser → 100%, null Abfall", zh: "↑ 食物 → 100%, ↑ 水 → 100%, 零废物", es: "↑ Alimentos → 100%, ↑ Agua → 100%, cero residuos", hi: "↑ भोजन → 100%, ↑ जल → 100%, शून्य अपशिष्ट" },
  sandbox_telepathic_edu:    { en: "Global Telepathic Education",             km: "ការអប់រំអូសូរសកល",                       fr: "Éducation Télépathique Mondiale",        de: "Globale Telepathische Bildung",          zh: "全球心灵感应教育",   es: "Educación Telepática Global",           hi: "वैश्विक टेलीपैथिक शिक्षा" },
  sandbox_telepathic_desc:   { en: "Korzybski's semantic revolution: knowledge transfers instantaneously, barriers dissolve", km: "បដិវត្តន៍ន័យសំដីរបស់ Korzybski — ចំណេះដឹងផ្ទេរភ្លាម", fr: "Révolution sémantique de Korzybski: le savoir se transfère instantanément", de: "Korzybskis semantische Revolution: Wissen überträgt sich sofort, Barrieren lösen sich auf", zh: "科日布斯基语义革命：知识瞬间传递，壁垒消融", es: "La revolución semántica de Korzybski: el conocimiento se transfiere instantáneamente", hi: "कोर्जीब्स्की की शब्दार्थ क्रांति: ज्ञान तुरंत स्थानांतरित होता है" },
  sandbox_telepathic_synergy:{ en: "↑ Education → 100%, ↑ Health, ↑ Global cooperation", km: "↑ ការអប់រំ → ១០០%, ↑ សុខភាព, ↑ កិច្ចសហប្រតិបត្តិការ", fr: "↑ Éducation → 100%, ↑ Santé, ↑ Coopération mondiale", de: "↑ Bildung → 100%, ↑ Gesundheit, ↑ Globale Kooperation", zh: "↑ 教育 → 100%, ↑ 健康, ↑ 全球合作", es: "↑ Educación → 100%, ↑ Salud, ↑ Cooperación global", hi: "↑ शिक्षा → 100%, ↑ स्वास्थ्य, ↑ वैश्विक सहयोग" },
  sandbox_note:              { en: "Fuller's vision realized. All of humanity's needs are met.", km: "ការមើលឃើញរបស់ Fuller ត្រូវបានសម្រេច — តម្រូវការរបស់មនុស្សជាតិទាំងអស់ត្រូវបានបំពេញ", fr: "La vision de Fuller réalisée. Tous les besoins de l'humanité sont satisfaits.", de: "Fullers Vision verwirklicht. Alle Bedürfnisse der Menschheit sind erfüllt.", zh: "富勒的愿景实现了。全人类的需求都得到满足。", es: "La visión de Fuller realizada. Todas las necesidades de la humanidad están cubiertas.", hi: "फुलर का दृष्टिकोण साकार। मानवता की सभी आवश्यकताएं पूरी हुईं।" },
  sandbox_enter:             { en: "ENTER POST-SCARCITY ERA",                 km: "ចូលយុគសម័យក្រោយកង្វះខាត",                fr: "ENTRER DANS L'ÈRE POST-PÉNURIE",        de: "POST-SCARCITY-ÄRA BETRETEN",            zh: "进入后匮乏时代",     es: "ENTRAR A LA ERA POST-ESCASEZ",          hi: "उत्तर-अभाव युग में प्रवेश करें" },
  sandbox_exit:              { en: "EXIT SANDBOX",                            km: "ចេញពីរបៀបសំណែន",                          fr: "QUITTER LE SANDBOX",                    de: "SANDBOX VERLASSEN",                     zh: "退出沙盒",           es: "SALIR DEL SANDBOX",                     hi: "सैंडबॉक्स से बाहर निकलें" },

  /* ── Geolocation Scenario Scan ───────────────────────────────────────── */
  scan_local_vitals:     { en: "SCAN LOCAL VITALS",                  km: "ស្កែនទិន្នន័យក្នុងតំបន់",           fr: "ANALYSER VITAUX LOCAUX",          de: "LOKALE VITALZEICHEN SCANNEN",    zh: "扫描本地数据",     es: "ESCANEAR DATOS LOCALES",         hi: "स्थानीय डेटा स्कैन करें" },
  scanning_location:     { en: "Finding local scenarios…",           km: "កំពុងស្វែងរកសេណារីយ៉ូក្នុងតំបន់…",  fr: "Recherche de scénarios locaux…",  de: "Lokale Szenarien suchen…",       zh: "查找本地情景…",   es: "Buscando escenarios locales…",   hi: "स्थानीय परिदृश्य खोज रहे हैं…" },
  your_region:           { en: "YOUR REGION",                        km: "តំបន់របស់អ្នក",                    fr: "VOTRE RÉGION",                    de: "IHRE REGION",                    zh: "您的地区",        es: "TU REGIÓN",                      hi: "आपका क्षेत्र" },
  suggested_for_region:  { en: "SUGGESTED FOR YOUR REGION",          km: "ស្នើឱ្យសម្រាប់តំបន់របស់អ្នក",       fr: "SUGGÉRÉ POUR VOTRE RÉGION",       de: "FÜR IHRE REGION EMPFOHLEN",      zh: "为您的地区推荐",   es: "SUGERIDO PARA TU REGIÓN",        hi: "आपके क्षेत्र के लिए सुझाया गया" },
  no_regional_match:     { en: "Connecting local coordinates to global systems…", km: "កំពុងភ្ជាប់កូអរដោណេក្នុងតំបន់ទៅប្រព័ន្ធសកល…", fr: "Connexion des coordonnées locales aux systèmes mondiaux…", de: "Lokale Koordinaten mit globalen Systemen verbinden…", zh: "正在将本地坐标连接到全球系统…", es: "Conectando coordenadas locales a sistemas globales…", hi: "स्थानीय निर्देशांक को वैश्विक प्रणालियों से जोड़ रहे हैं…" },
  location_denied:       { en: "Location access denied",             km: "ការចូលប្រើទីតាំងត្រូវបានបដិសេធ",    fr: "Accès à la position refusé",      de: "Standortzugriff verweigert",     zh: "位置访问被拒绝",   es: "Acceso a ubicación denegado",    hi: "स्थान पहुंच अस्वीकृत" },
  location_error:        { en: "Unable to detect location",          km: "មិនអាចរកឃើញទីតាំង",                fr: "Impossible de détecter la position", de: "Standort nicht erkennbar",      zh: "无法检测位置",     es: "No se puede detectar la ubicación", hi: "स्थान का पता नहीं चला" },
  geo_privacy_note:      { en: "Coordinates used locally only — never stored or shared", km: "កូអរដោណេប្រើតែក្នុងតំបន់ — មិនដែលរក្សាទុក ឬចែករំលែកទេ", fr: "Coordonnées utilisées localement uniquement — jamais stockées", de: "Koordinaten nur lokal verwendet — niemals gespeichert", zh: "坐标仅在本地使用 — 从不存储或共享", es: "Coordenadas usadas solo localmente — nunca almacenadas", hi: "निर्देशांक केवल स्थानीय रूप से उपयोग किए जाते हैं — कभी संग्रहीत नहीं" },
  scan_again:            { en: "SCAN AGAIN",                         km: "ស្កែនម្ដងទៀត",                     fr: "SCANNER À NOUVEAU",               de: "ERNEUT SCANNEN",                 zh: "重新扫描",        es: "VOLVER A ESCANEAR",              hi: "फिर से स्कैन करें" },
  km_away:               { en: "km away",                            km: "គម ឆ្ងាយ",                          fr: "km de distance",                  de: "km entfernt",                    zh: "公里外",          es: "km de distancia",                hi: "किमी दूर" },

  /* ── Circadian / Solar Theme Engine ──────────────────────────────────── */
  theme_label:           { en: "DISPLAY THEME",                      km: "ស្បែករូបភាព",                        fr: "THÈME D'AFFICHAGE",                de: "ANZEIGETHEMA",                   zh: "显示主题",        es: "TEMA DE PANTALLA",               hi: "प्रदर्शन थीम" },
  theme_dark:            { en: "DARK",                               km: "ងងឹត",                              fr: "SOMBRE",                           de: "DUNKEL",                         zh: "深色",            es: "OSCURO",                         hi: "अंधेरा" },
  theme_light:           { en: "LIGHT",                              km: "ភ្លឺ",                               fr: "CLAIR",                            de: "HELL",                           zh: "浅色",            es: "CLARO",                          hi: "उजला" },
  theme_auto:            { en: "AUTO",                               km: "ដោយស្វ័យប្រវត្តិ",                   fr: "AUTO",                             de: "AUTO",                           zh: "自动",            es: "AUTO",                           hi: "ऑटो" },
  solar_sync_active:     { en: "SOLAR SYNC ACTIVE · ធ្វើសមកាលកម្មព្រះអាទិត្យ", km: "ធ្វើសមកាលកម្មព្រះអាទិត្យ ACTIVE",    fr: "SYNC SOLAIRE ACTIVE",             de: "SOLAR-SYNC AKTIV",               zh: "太阳同步已激活",   es: "SINCRONIZACIÓN SOLAR ACTIVA",    hi: "सौर सिंक सक्रिय" },
  solar_phase_day:       { en: "DAYTIME",                            km: "ពេលថ្ងៃ",                           fr: "JOURNÉE",                          de: "TAGESZEIT",                      zh: "白天",            es: "DÍA",                            hi: "दिन" },
  solar_phase_twilight:  { en: "TWILIGHT",                           km: "ពេលល្ងាច",                          fr: "CRÉPUSCULE",                       de: "DÄMMERUNG",                      zh: "黄昏",            es: "CREPÚSCULO",                     hi: "संध्याकाल" },
  solar_phase_night:     { en: "NIGHT",                              km: "ពេលយប់",                            fr: "NUIT",                             de: "NACHT",                          zh: "夜晚",            es: "NOCHE",                          hi: "रात" },
  solar_phase_dawn:      { en: "DAWN",                               km: "ពេលព្រឹក",                           fr: "AUBE",                             de: "MORGENDÄMMERUNG",                zh: "黎明",            es: "AMANECER",                       hi: "भोर" },
  solar_sync_hint:       { en: "Syncs with your local solar cycle — 60 s update", km: "ធ្វើសមកាលកម្មជាមួយវដ្តព្រះអាទិត្យ ៦០ វិ", fr: "Synchronisé avec votre cycle solaire local — mise à jour 60 s", de: "Synchronisiert mit Ihrem lokalen Sonnenzyklus — 60 s Aktualisierung", zh: "与本地太阳周期同步 — 每60秒更新", es: "Sincronizado con tu ciclo solar local — actualización cada 60 s", hi: "आपके स्थानीय सौर चक्र से सिंक — 60 सेकंड अपडेट" },

  /* ── Classroom Mode ───────────────────────────────────────────────────── */
  classroom_mode:          { en: "CLASSROOM MODE",              km: "របៀបថ្នាក់រៀន",               fr: "MODE CLASSE",                    de: "KLASSENZIMMER-MODUS",           zh: "课堂模式",         es: "MODO AULA",                     hi: "कक्षा मोड" },
  host_classroom:          { en: "HOST CLASSROOM",              km: "ផ្ទះបណ្ដុះបណ្ដាល",            fr: "HÉBERGER UNE CLASSE",             de: "KLASSE HOSTEN",                 zh: "主持课堂",         es: "INICIAR AULA",                  hi: "कक्षा होस्ट करें" },
  join_session:            { en: "JOIN SESSION",                km: "ចូលរួមសម័យប្រជុំ",           fr: "REJOINDRE LA SESSION",            de: "SITZUNG BEITRETEN",             zh: "加入会话",         es: "UNIRSE A SESIÓN",               hi: "सत्र में जुड़ें" },
  session_code:            { en: "SESSION CODE",                km: "កូដសម័យប្រជុំ",               fr: "CODE DE SESSION",                 de: "SITZUNGSCODE",                  zh: "会话代码",         es: "CÓDIGO DE SESIÓN",              hi: "सत्र कोड" },
  join_at:                 { en: "JOIN AT",                     km: "ចូលរួមតាម",                  fr: "REJOINDRE SUR",                   de: "BEITRETEN AUF",                 zh: "加入链接",         es: "UNIRSE EN",                     hi: "यहाँ जुड़ें" },
  students_voted:          { en: "STUDENTS VOTED",              km: "សិស្សបានបោះឆ្នោត",            fr: "ÉLÈVES ONT VOTÉ",                 de: "SCHÜLER ABGESTIMMT",            zh: "学生已投票",       es: "ALUMNOS VOTARON",               hi: "छात्रों ने मतदान किया" },
  execute_collective_will: { en: "EXECUTE COLLECTIVE WILL",     km: "អនុវត្តឆន្ទៈរួម",            fr: "EXÉCUTER LA VOLONTÉ COLLECTIVE",  de: "KOLLEKTIVEN WILLEN AUSFÜHREN",  zh: "执行集体意志",     es: "EJECUTAR VOLUNTAD COLECTIVA",   hi: "सामूहिक इच्छा लागू करें" },
  enter_session_id:        { en: "ENTER SESSION CODE",          km: "បញ្ចូលលេខកូដ",                fr: "ENTREZ LE CODE DE SESSION",       de: "SITZUNGSCODE EINGEBEN",         zh: "输入会话代码",     es: "INGRESE CÓDIGO DE SESIÓN",      hi: "सत्र कोड दर्ज करें" },
  waiting_for_teacher:     { en: "WAITING FOR TEACHER…",        km: "រង់ចាំគ្រូ…",                 fr: "EN ATTENTE DU PROFESSEUR…",       de: "WARTEN AUF DEN LEHRER…",        zh: "等待老师…",         es: "ESPERANDO AL PROFESOR…",        hi: "शिक्षक की प्रतीक्षा में…" },
  submit_vote:             { en: "SUBMIT YOUR ALLOCATION",      km: "ដាក់ស្នើការបែងចែករបស់អ្នក",  fr: "SOUMETTRE VOTRE ALLOCATION",      de: "ZUWEISUNG EINREICHEN",          zh: "提交分配方案",     es: "ENVIAR SU ASIGNACIÓN",          hi: "अपना आवंटन जमा करें" },
  vote_submitted:          { en: "ALLOCATION SUBMITTED",        km: "ការបែងចែកត្រូវបានដាក់ស្នើ",  fr: "ALLOCATION SOUMISE",              de: "ZUWEISUNG EINGEREICHT",         zh: "分配方案已提交",   es: "ASIGNACIÓN ENVIADA",            hi: "आवंटन जमा हो गया" },
  collective_will_applied: { en: "COLLECTIVE WILL APPLIED",     km: "ឆន្ទៈរួមត្រូវបានអនុវត្ត",    fr: "VOLONTÉ COLLECTIVE APPLIQUÉE",    de: "KOLLEKTIVER WILLE ANGEWENDET",  zh: "集体意志已应用",   es: "VOLUNTAD COLECTIVA APLICADA",   hi: "सामूहिक इच्छा लागू हुई" },
  session_not_found:       { en: "SESSION NOT FOUND",           km: "រកមិនឃើញសម័យប្រជុំ",         fr: "SESSION INTROUVABLE",             de: "SITZUNG NICHT GEFUNDEN",        zh: "未找到会话",       es: "SESIÓN NO ENCONTRADA",          hi: "सत्र नहीं मिला" },
  end_session:             { en: "END SESSION",                 km: "បញ្ចប់សម័យប្រជុំ",            fr: "TERMINER LA SESSION",             de: "SITZUNG BEENDEN",               zh: "结束会话",         es: "FINALIZAR SESIÓN",              hi: "सत्र समाप्त करें" },
  awaiting_votes:          { en: "AWAITING STUDENT VOTES",      km: "រង់ចាំការបោះឆ្នោតរបស់សិស្ស",  fr: "EN ATTENTE DES VOTES D'ÉLÈVES",   de: "WARTEN AUF SCHÜLERSTIMMEN",     zh: "等待学生投票",     es: "ESPERANDO VOTOS DE ALUMNOS",    hi: "छात्रों के मतों की प्रतीक्षा" },
  your_proposed_world:     { en: "YOUR PROPOSED WORLD",         km: "ពិភពលោករបស់អ្នក",             fr: "VOTRE MONDE PROPOSÉ",             de: "IHRE VORGESCHLAGENE WELT",      zh: "你提议的世界",     es: "TU MUNDO PROPUESTO",            hi: "आपकी प्रस्तावित दुनिया" },
  join_world_game:         { en: "JOIN WORLD GAME SESSION",     km: "ចូលរួម World Game",           fr: "REJOINDRE WORLD GAME",            de: "WORLD GAME BEITRETEN",          zh: "加入世界游戏",     es: "UNIRSE AL JUEGO MUNDIAL",       hi: "वर्ल्ड गेम में शामिल हों" },
  leave_session:           { en: "LEAVE SESSION",               km: "ចាកចេញពីសម័យប្រជុំ",          fr: "QUITTER LA SESSION",              de: "SITZUNG VERLASSEN",             zh: "离开会话",         es: "SALIR DE LA SESIÓN",            hi: "सत्र छोड़ें" },

  /* ── Time-aware advisor greetings ─────────────────────────────────────────── */
  greeting_morning: {
    en: "Good morning, Commander. The sun is rising over the Mekong. Let's begin our allocations.",
    km: "អរុណសួស្ដី មេបញ្ជាការ។ ព្រះអាទិត្យកំពុងរះលើទន្លេមេគង្គ។ តោះចាប់ផ្តើមការបែងចែករបស់យើង។",
    fr: "Bonjour, Commandant. Le soleil se lève sur le Mékong. Commençons nos allocations.",
    de: "Guten Morgen, Kommandant. Die Sonne geht über dem Mekong auf. Beginnen wir mit unseren Zuteilungen.",
    zh: "早上好，指挥官。太阳正在湄公河上空升起。让我们开始分配资源吧。",
    es: "Buenos días, Comandante. El sol está amaneciendo sobre el Mekong. Comencemos nuestras asignaciones.",
    hi: "सुप्रभात, कमांडर। मेकांग पर सूरज उग रहा है। आइए अपना आवंटन शुरू करें।",
  },
  greeting_afternoon: {
    en: "Good afternoon, Commander. The sun is high. Let's optimize our global resources.",
    km: "សួស្ដីពេលរសៀល មេបញ្ជាការ។ ព្រះអាទិត្យស្ថិតនៅខ្ពស់។ តោះបង្កើនប្រសិទ្ធភាពធនធានរបស់យើង។",
    fr: "Bonjour, Commandant. Le soleil est haut. Optimisons nos ressources mondiales.",
    de: "Guten Tag, Kommandant. Die Sonne steht hoch. Optimieren wir unsere globalen Ressourcen.",
    zh: "下午好，指挥官。太阳当空照耀。让我们优化全球资源吧。",
    es: "Buenas tardes, Comandante. El sol está en su cénit. Optimicemos nuestros recursos globales.",
    hi: "नमस्ते, कमांडर। सूरज ऊंचाई पर है। आइए वैश्विक संसाधनों को अनुकूलित करें।",
  },
  greeting_evening: {
    en: "Good evening, Commander. Twilight falls over the Mekong. Time to review our progress.",
    km: "សាយណ្ហសួស្ដី មេបញ្ជាការ។ ថ្ងៃលិចលើទន្លេមេគង្គ។ ពេលវេលាត្រួតពិនិត្យវឌ្ឍនភាពរបស់យើង។",
    fr: "Bonsoir, Commandant. Le crépuscule tombe sur le Mékong. Il est temps de revoir nos progrès.",
    de: "Guten Abend, Kommandant. Die Dämmerung fällt über den Mekong. Zeit, unsere Fortschritte zu überprüfen.",
    zh: "晚上好，指挥官。黄昏降临湄公河。是时候回顾我们的进展了。",
    es: "Buenas tardes, Comandante. El crepúsculo cae sobre el Mekong. Revisemos nuestros avances.",
    hi: "शुभ संध्या, कमांडर। मेकांग पर संध्या छा रही है। हमारी प्रगति की समीक्षा का समय आ गया है।",
  },
  greeting_night: {
    en: "Good night, Commander. The planet rests, but our systems keep watch. Prepare for tomorrow.",
    km: "រាត្រីសួស្ដី មេបញ្ជាការ។ ភពផែនដីកំពុងសម្រាក ប៉ុន្តែប្រព័ន្ធរបស់យើងភ្ញាក់ជានិច្ច។ រៀបចំសម្រាប់ថ្ងៃស្អែក។",
    fr: "Bonne nuit, Commandant. La planète se repose, mais nos systèmes veillent. Préparez-vous pour demain.",
    de: "Gute Nacht, Kommandant. Der Planet ruht, aber unsere Systeme wachen. Bereiten Sie sich auf morgen vor.",
    zh: "晚安，指挥官。星球在休息，但我们的系统保持警惕。为明天做好准备。",
    es: "Buenas noches, Comandante. El planeta descansa, pero nuestros sistemas vigilan. Prepárese para mañana.",
    hi: "शुभ रात्रि, कमांडर। धरती विश्राम कर रही है, लेकिन हमारी प्रणालियाँ जागती हैं। कल के लिए तैयारी करें।",
  },

  /* ── Milestone achievement titles ─────────────────────────────────────────── */
  ms_earth_observer_title:        { en: "Earth Observer",           km: "អ្នកសង្កេតការណ៍ផែនដី",          fr: "Observateur de la Terre",          de: "Erdbeobachter",               zh: "地球观察者",       es: "Observador de la Tierra",          hi: "पृथ्वी प्रेक्षक" },
  ms_design_scientist_title:      { en: "Design Scientist",         km: "អ្នកវិទ្យាសាស្ត្ររចនា",           fr: "Scientifique en Design",           de: "Design-Wissenschaftler",      zh: "设计科学家",       es: "Científico del Diseño",            hi: "डिज़ाइन वैज्ञानिक" },
  ms_systems_thinker_title:       { en: "Systems Thinker",          km: "អ្នកគិតប្រព័ន្ធ",                 fr: "Penseur des Systèmes",             de: "Systemdenker",                zh: "系统思考者",       es: "Pensador de Sistemas",             hi: "सिस्टम विचारक" },
  ms_planetary_guardian_title:    { en: "Planetary Guardian",       km: "អ្នកការពារភព",                   fr: "Gardien Planétaire",               de: "Planetarer Wächter",          zh: "星球守护者",       es: "Guardián Planetario",              hi: "ग्रहीय संरक्षक" },
  ms_breakthrough_architect_title:{ en: "Breakthrough Architect",   km: "ស្ថបតិករនៃការរកឃើញ",              fr: "Architecte Pionnier",              de: "Durchbruchs-Architekt",       zh: "突破建筑师",       es: "Arquitecto del Avance",            hi: "सफलता वास्तुकार" },
  ms_world_game_operative_title:  { en: "World Game Operative",     km: "ប្រតិបត្តិករល្បែងពិភពលោក",       fr: "Opératif du Jeu Mondial",          de: "Weltspiel-Operateur",         zh: "世界游戏特工",     es: "Operativo del Juego Mundial",      hi: "विश्व खेल संचालक" },
  ms_master_of_cooperation_title: { en: "Master of Cooperation",    km: "ម្ចាស់នៃការសហប្រតិបត្តិការ",      fr: "Maître de la Coopération",         de: "Meister der Kooperation",     zh: "合作大师",         es: "Maestro de la Cooperación",        hi: "सहयोग के गुरु" },

  /* ── Milestone achievement descriptions ────────────────────────────────────── */
  ms_earth_observer_desc:         { en: "Planetary average reached 50% — you have begun to see Spaceship Earth as a unified living system.", km: "មធ្យមភាគភព ៥០% — អ្នកបានចាប់ផ្ដើមមើលឃើញផែនដីថ្នាក់ជាប្រព័ន្ធរស់ដ៏រួបរួម", fr: "Moyenne planétaire à 50% — vous commencez à voir la Terre-vaisseau comme un système vivant unifié.", de: "Planetarer Durchschnitt bei 50% — Sie beginnen, Raumschiff Erde als einheitliches Lebenssystem zu sehen.", zh: "星球平均值达到50% — 你已开始将地球号太空船视为一个统一的生命系统。", es: "Promedio planetario al 50% — ha comenzado a ver la Nave Espacial Tierra como un sistema vivo unificado.", hi: "ग्रहीय औसत 50% — आपने स्पेसशिप अर्थ को एक एकीकृत जीवन प्रणाली के रूप में देखना शुरू किया।" },
  ms_design_scientist_desc:       { en: "Three vital signs elevated above 70% — the design science revolution is taking hold.", km: "សញ្ញាសំខាន់ ៣ ខ្ពស់ជាង ៧០% — បដិវត្តវិទ្យាសាស្ត្ររចនាកំពុងចាប់ផ្ដើម", fr: "Trois signes vitaux au-dessus de 70% — la révolution de la science du design prend racine.", de: "Drei Vitalzeichen über 70% — die Design-Wissenschafts-Revolution greift Fuß.", zh: "三项生命体征超过70% — 设计科学革命正在扎根。", es: "Tres signos vitales por encima del 70% — la revolución de la ciencia del diseño está arraigando.", hi: "तीन महत्वपूर्ण संकेत 70% से ऊपर — डिज़ाइन विज्ञान क्रांति पकड़ ले रही है।" },
  ms_systems_thinker_desc:        { en: "Planetary average reached 70% — every resource decision ripples across all interconnected systems.", km: "មធ្យមភាគភព ៧០% — ការសម្រេចចំណីករ ប៉ះពាល់ប្រព័ន្ធទាំងអស់", fr: "Moyenne planétaire à 70% — chaque décision sur les ressources se répercute sur tous les systèmes.", de: "Planetarer Durchschnitt bei 70% — jede Ressourcenentscheidung beeinflusst alle vernetzten Systeme.", zh: "星球平均值达到70% — 每一个资源决策都在所有相互连接的系统中产生涟漪。", es: "Promedio planetario al 70% — cada decisión de recursos repercute en todos los sistemas interconectados.", hi: "ग्रहीय औसत 70% — हर संसाधन निर्णय सभी परस्पर जुड़ी प्रणालियों में लहरें पैदा करता है।" },
  ms_planetary_guardian_desc:     { en: "All six vital signs above 60% — a baseline of dignity established for every human being on Earth.", km: "សញ្ញាសំខាន់ ៦ ខ្ពស់ជាង ៦០% — បង្ហាញសេចក្ដីថ្លៃថ្នូរជូនមនុស្សគ្រប់រូប", fr: "Les six signes vitaux au-dessus de 60% — une dignité de base établie pour chaque être humain.", de: "Alle sechs Vitalzeichen über 60% — eine Würdebasis für jeden Menschen auf der Erde.", zh: "所有六项生命体征超过60% — 为地球上每一个人建立了尊严基线。", es: "Los seis signos vitales por encima del 60% — una base de dignidad establecida para cada ser humano.", hi: "सभी छह महत्वपूर्ण संकेत 60% से ऊपर — पृथ्वी पर हर इंसान के लिए सम्मान की बुनियाद स्थापित।" },
  ms_breakthrough_architect_desc: { en: "A vital sign exceeded 90% — proof that humanity can achieve abundance when given the right design tools.", km: "សញ្ញាសំខាន់មួយលើស ៩០% — ភស្តុតាងថាមនុស្សជាតិអាចសម្រេចភាពសម្បូរ", fr: "Un signe vital dépasse 90% — la preuve que l'humanité peut atteindre l'abondance avec les bons outils.", de: "Ein Vitalzeichen über 90% — Beweis, dass die Menschheit mit den richtigen Werkzeugen Wohlstand erreichen kann.", zh: "一项生命体征超过90% — 证明人类拥有正确工具时能够实现丰盈。", es: "Un signo vital superó el 90% — prueba de que la humanidad puede lograr abundancia con las herramientas de diseño correctas.", hi: "एक महत्वपूर्ण संकेत 90% से अधिक — प्रमाण कि सही डिज़ाइन उपकरण मिलने पर मानवता प्रचुरता प्राप्त कर सकती है।" },
  ms_world_game_operative_desc:   { en: "Planetary average reached 85% — Fuller's comprehensive anticipatory design science is working.", km: "មធ្យមភាគភព ៨៥% — វិទ្យាសាស្ត្ររចនារបស់ ហ្វូឡ័រ ដំណើរការ", fr: "Moyenne planétaire à 85% — la science du design anticipatoire de Fuller fonctionne.", de: "Planetarer Durchschnitt bei 85% — Fullers antizipatorische Designwissenschaft funktioniert.", zh: "星球平均值达到85% — 富勒的综合预见性设计科学正在发挥作用。", es: "Promedio planetario al 85% — la ciencia del diseño anticipatorio de Fuller está funcionando.", hi: "ग्रहीय औसत 85% — फुलर की व्यापक पूर्वानुमानात्मक डिज़ाइन विज्ञान काम कर रही है।" },
  ms_master_of_cooperation_desc:  { en: "All six vital signs above 80% — making the world work for 100% of humanity is no longer a dream.", km: "សញ្ញាសំខាន់ ៦ ខ្ពស់ជាង ៨០% — ធ្វើឱ្យពិភពលោកដំណើរការសម្រាប់មនុស្ស ១០០% មិនមែនជាសុបិន្ត", fr: "Les six signes vitaux au-dessus de 80% — faire fonctionner le monde pour 100% de l'humanité n'est plus un rêve.", de: "Alle sechs Vitalzeichen über 80% — die Welt für 100% der Menschheit zu gestalten ist kein Traum mehr.", zh: "所有六项生命体征超过80% — 让世界为100%的人类运转不再是梦想。", es: "Los seis signos vitales por encima del 80% — hacer que el mundo funcione para el 100% de la humanidad ya no es un sueño.", hi: "सभी छह महत्वपूर्ण संकेत 80% से ऊपर — दुनिया को 100% मानवता के लिए काम में लाना अब सपना नहीं।" },

  /* ── Certificate of Cooperation strings ────────────────────────────────────── */
  cert_heading:        { en: "CERTIFICATE OF COOPERATION",               km: "វិញ្ញាបនបត្រនៃការសហប្រតិបត្តិការ", fr: "CERTIFICAT DE COOPÉRATION",               de: "KOOPERATIONSZERTIFIKAT",              zh: "合作证书",                   es: "CERTIFICADO DE COOPERACIÓN",              hi: "सहयोग प्रमाण पत्र" },
  cert_subheading:     { en: "SPACESHIP EARTH — WORLD GAME",             km: "ផែនដីយានអវកាស — ល្បែងពិភពលោក",    fr: "VAISSEAU TERRE — JEU MONDIAL",            de: "RAUMSCHIFF ERDE — WELTSPIEL",         zh: "地球号太空船 — 世界游戏",     es: "NAVE ESPACIAL TIERRA — JUEGO MUNDIAL",    hi: "स्पेसशिप अर्थ — विश्व खेल" },
  cert_certifies:      { en: "THIS CERTIFIES THAT",                      km: "វិញ្ញាបនបត្រនេះបញ្ជាក់ថា",          fr: "LE PRÉSENT CERTIFIE QUE",                 de: "HIERMIT WIRD BESTÄTIGT, DASS",        zh: "兹证明",                     es: "ESTO CERTIFICA QUE",                      hi: "यह प्रमाणित करता है कि" },
  cert_has_achieved:   { en: "HAS ACHIEVED THE DISTINCTION OF",          km: "បានសម្រេចអ្វីពិសេស",                 fr: "A OBTENU LA DISTINCTION DE",              de: "DIE AUSZEICHNUNG ERWORBEN HAT",       zh: "已荣获",                     es: "HA OBTENIDO LA DISTINCIÓN DE",            hi: "ने यह विशिष्टता अर्जित की है" },
  cert_vitals_label:   { en: "PLANETARY VITALS AT TIME OF ACHIEVEMENT",  km: "សញ្ញាភពខណៈពេលសម្រេចផល",            fr: "VITAUX PLANÉTAIRES AU MOMENT DE L'EXPLOIT", de: "VITALZEICHEN ZUM ZEITPUNKT",       zh: "成就时刻的星球生命体征",       es: "VITALES PLANETARIOS EN EL LOGRO",         hi: "उपलब्धि के समय ग्रहीय संकेत" },
  cert_authorized:     { en: "AUTHORIZED BY THE WORLD GAME INSTITUTE",   km: "អនុញ្ញាតដោយវិទ្យាស្ថានល្បែង",      fr: "AUTORISÉ PAR L'INSTITUT DU JEU MONDIAL",  de: "AUTORISIERT VOM WELTSPIEL-INSTITUT",  zh: "由世界游戏研究所授权",         es: "AUTORIZADO POR EL INSTITUTO DEL JUEGO",   hi: "विश्व खेल संस्थान द्वारा अधिकृत" },

  /* ── Achievement modal UI strings ──────────────────────────────────────────── */
  achievement_unlocked: { en: "ACHIEVEMENT UNLOCKED",                    km: "ជោគជ័យថ្មី",                      fr: "EXPLOIT DÉVERROUILLÉ",                de: "LEISTUNG FREIGESCHALTET",           zh: "成就解锁",         es: "LOGRO DESBLOQUEADO",                      hi: "उपलब्धि अनलॉक" },
  cert_name_label:      { en: "ENTER YOUR NAME FOR THE CERTIFICATE",     km: "បំពេញឈ្មោះរបស់អ្នក",              fr: "ENTREZ VOTRE NOM POUR LE CERTIFICAT", de: "GEBEN SIE IHREN NAMEN EIN",         zh: "输入您的证书姓名", es: "INGRESE SU NOMBRE PARA EL CERTIFICADO",   hi: "प्रमाण पत्र के लिए नाम दर्ज करें" },
  cert_name_placeholder:{ en: "Your Full Name",                          km: "ឈ្មោះពេញរបស់អ្នក",                fr: "Votre Nom Complet",                   de: "Ihr vollständiger Name",            zh: "您的全名",         es: "Su Nombre Completo",                      hi: "आपका पूरा नाम" },
  cert_download_btn:    { en: "DOWNLOAD CERTIFICATE",                    km: "ទាញយកវិញ្ញាបនបត្រ",                fr: "TÉLÉCHARGER LE CERTIFICAT",           de: "ZERTIFIKAT HERUNTERLADEN",          zh: "下载证书",         es: "DESCARGAR CERTIFICADO",                   hi: "प्रमाण पत्र डाउनलोड करें" },
  cert_continue_btn:    { en: "CONTINUE MISSION",                        km: "បន្តបេសកម្ម",                      fr: "CONTINUER LA MISSION",                de: "MISSION FORTSETZEN",                zh: "继续任务",         es: "CONTINUAR MISIÓN",                        hi: "मिशन जारी रखें" },
};

/**
 * Returns the greeting key based on the user's local clock hour.
 *   05:00–11:59 → "greeting_morning"
 *   12:00–16:59 → "greeting_afternoon"
 *   17:00–20:59 → "greeting_evening"
 *   21:00–04:59 → "greeting_night"
 */
export function getTimedGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12)  return "greeting_morning";
  if (hour >= 12 && hour < 17) return "greeting_afternoon";
  if (hour >= 17 && hour < 21) return "greeting_evening";
  return "greeting_night";
}

/**
 * Convenience helper — always returns a string.
 * Falls back: requested lang → English → key itself.
 *
 * @param {string} key   - key from uiStrings
 * @param {string} [lang] - 'en' | 'km' | 'fr' | 'de' | 'zh' | 'es' | 'hi'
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
