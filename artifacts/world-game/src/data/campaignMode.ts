/**
 * campaignMode.ts
 * "Mekong Delta" Campaign Mode — introductory localised mission.
 * Players stabilise Water Infrastructure and Biodiversity in Southeast Asia
 * before unlocking the full Global Dymaxion Dashboard.
 *
 * Attributed to Jared Wright — Peace Corps volunteer, Cambodia.
 */

import type { VitalSigns, ResourceAllocation } from "./worldGameData";

export const CAMPAIGN_VITALS_2026: VitalSigns = {
  energy:      24,
  food:        64,
  water:       34,
  education:   70,
  health:      56,
  biodiversity: 26,
};

export const CAMPAIGN_INITIAL_ALLOCATION: ResourceAllocation = {
  renewableEnergy:      18,
  foodDistribution:     22,
  waterInfrastructure:  30,
  education:            18,
  healthcare:           20,
  militaryDisarmament:   5,
  researchAndDev:       10,
};

export const CAMPAIGN_BUDGET_CAP = 60;

export const CAMPAIGN_WIN = {
  water:       70,
  biodiversity: 60,
};

export type LangMap = {
  en: string; km: string; fr: string;
  de: string; zh: string; es: string; hi: string;
};

export const CAMPAIGN_INFO: Record<string, LangMap> = {
  mission_title: {
    en: "MEKONG DELTA MISSION",
    km: "បេសកកម្មតំបន់ទន្លេមេគង្គ",
    fr: "MISSION DELTA DU MÉKONG",
    de: "MEKONG-DELTA-MISSION",
    zh: "湄公河三角洲任务",
    es: "MISIÓN DELTA DEL MEKONG",
    hi: "मेकांग डेल्टा मिशन",
  },
  mission_subtitle: {
    en: "Southeast Asia Regional Stabilisation — Stage 1",
    km: "ស្ថិរភាពតំបន់អាស៊ីអាគ្នេយ៍ — ដំណាក់កាលទី ១",
    fr: "Stabilisation Régionale Asie du Sud-Est — Étape 1",
    de: "Stabilisierung Südostasien — Stufe 1",
    zh: "东南亚地区稳定化 — 第一阶段",
    es: "Estabilización Regional Sudeste Asiático — Etapa 1",
    hi: "दक्षिण-पूर्व एशिया क्षेत्रीय स्थिरीकरण — चरण 1",
  },
  briefing_body: {
    en: "The Tonle Sap lake — Southeast Asia's largest freshwater reservoir — is collapsing. Upstream dams have disrupted the seasonal flood pulse that feeds 60 million people. Deforestation advances at 0.6% annually. Fishery yields are down 40% in a decade.\n\nAs Fuller's World Game operative, stabilise this region's critical systems before the tipping point. Master the local design challenge — and you hold the blueprint to solve it everywhere.",
    km: "ទន្លេសាប — ស្ទឹងទឹកសាបធំបំផុតនៅអាស៊ីអាគ្នេយ៍ — កំពុងដួលរលំ។ ទំនប់ខ្ពស់ក្នុងចំណោមនៃទន្លេបានរំខានដល់ដំណើរការជំនន់រដូវ ដែលផ្គត់ផ្គង់ប្រជាជន ៦០ លាននាក់។",
    fr: "Le lac Tonlé Sap — le plus grand réservoir d'eau douce d'Asie du Sud-Est — s'effondre. Les barrages en amont ont perturbé le pouls saisonnier qui nourrit 60 millions de personnes.",
    de: "Der Tonle Sap See — Südostasiens größtes Süßwasserreservoir — kollabiert. Staudämme flussaufwärts haben den Überschwemmungszyklus unterbrochen, der 60 Millionen Menschen ernährt.",
    zh: "洞里萨湖——东南亚最大的淡水水库——正在崩溃。上游大坝破坏了养活6000万人的季节性洪水脉冲。",
    es: "El lago Tonle Sap — el mayor depósito de agua dulce del Sudeste Asiático — está colapsando. Las represas aguas arriba han interrumpido el pulso de inundaciones que alimenta a 60 millones de personas.",
    hi: "टोनले सैप झील — दक्षिण-पूर्व एशिया का सबसे बड़ा मीठे पानी का जलाशय — ढह रहा है। ऊपरी धारा के बांधों ने 6 करोड़ लोगों को भोजन देने वाले मौसमी बाढ़ चक्र को बाधित किया है।",
  },
  challenge_1: {
    en: "Rapid upstream dam construction has severed the Tonle Sap's flood cycle — the region's ancient biological calendar.",
    km: "ការសាងសង់ទំនប់លឿនលើស្ទឹងបានកាត់ដំណើរការជំនន់ Tonle Sap — ប្រតិទិនជីវសាស្ត្របុរាណ។",
    fr: "La construction rapide de barrages en amont a interrompu le cycle de crues du Tonlé Sap.",
    de: "Der rasche Bau von Staudämmen flussaufwärts hat den Überschwemmungszyklus des Tonle Sap unterbrochen.",
    zh: "快速的上游大坝建设切断了洞里萨的洪水周期——该地区古老的生物历法。",
    es: "La rápida construcción de represas aguas arriba ha interrumpido el ciclo de inundaciones del Tonle Sap.",
    hi: "तेजी से बनाए गए बांधों ने टोनले सैप के बाढ़ चक्र को काट दिया है — यह क्षेत्र का सदियों पुराना जैविक कैलेंडर है।",
  },
  challenge_2: {
    en: "Urbanisation is accelerating faster than infrastructure investment. 2.4 million people lack access to safe drinking water.",
    km: "ការដើររឹតចាប់ហ្វ្រីហ្វ្រីលើសពីការវិនិយោគហេដ្ឋារចនាសម្ព័ន្ធ។ ២.៤ លាននាក់ខ្វះទឹកស្អាត។",
    fr: "L'urbanisation s'accélère plus vite que les investissements en infrastructure. 2,4 millions de personnes n'ont pas accès à l'eau potable.",
    de: "Die Urbanisierung beschleunigt sich schneller als Infrastrukturinvestitionen. 2,4 Millionen Menschen fehlt sauberes Trinkwasser.",
    zh: "城镇化速度超过基础设施投资。240万人缺乏安全饮用水。",
    es: "La urbanización se acelera más rápido que la inversión en infraestructura. 2,4 millones de personas carecen de agua potable.",
    hi: "शहरीकरण बुनियादी ढांचे से तेज़ है। 24 लाख लोगों को सुरक्षित पेयजल नहीं मिलता।",
  },
  objective_water: {
    en: "Raise Water Infrastructure to 70%",
    km: "លើកហេដ្ឋារចនាសម្ព័ន្ធទឹកដល់ ៧០%",
    fr: "Porter l'infrastructure hydraulique à 70 %",
    de: "Wasserinfrastruktur auf 70 % anheben",
    zh: "将水利基础设施提高至70%",
    es: "Elevar la infraestructura hídrica al 70%",
    hi: "जल अवसंरचना को 70% तक बढ़ाएं",
  },
  objective_bio: {
    en: "Restore Biodiversity to 60%",
    km: "ស្ដារជីវចម្រុះដល់ ៦០%",
    fr: "Rétablir la biodiversité à 60 %",
    de: "Biodiversität auf 60 % wiederherstellen",
    zh: "将生物多样性恢复至60%",
    es: "Restaurar la biodiversidad al 60%",
    hi: "जैव विविधता को 60% तक पुनर्स्थापित करें",
  },
  budget_note: {
    en: "Budget constraint — each slider capped at 60 (developing-nation capital)",
    km: "ដែនកំណត់ថវិការ — ឧបករណ៍ស្ករស្ករ ≤ ៦០",
    fr: "Contrainte budgétaire — chaque curseur limité à 60",
    de: "Budgetbeschränkung — jeder Regler auf 60 begrenzt",
    zh: "预算约束 — 每个滑块上限60",
    es: "Restricción presupuestaria — cada control limitado a 60",
    hi: "बजट सीमा — प्रत्येक स्लाइडर 60 तक सीमित",
  },
  victory_title: {
    en: "REGIONAL STABILITY ACHIEVED",
    km: "សម្រេចបាននូវស្ថិរភាពតំបន់",
    fr: "STABILITÉ RÉGIONALE ATTEINTE",
    de: "REGIONALE STABILITÄT ERREICHT",
    zh: "区域稳定目标达成",
    es: "ESTABILIDAD REGIONAL LOGRADA",
    hi: "क्षेत्रीय स्थिरता प्राप्त",
  },
  victory_subtitle: {
    en: "The Mekong Delta is recovering. You have proven the blueprint works — now apply it to Spaceship Earth.",
    km: "ដីដីតំបន់ទន្លេមេគង្គកំពុងស្ដារ។ ឥឡូវអ្នកបានបង្ហាញថាគំរូដំណើរការ — ចូរអនុវត្តវាលើផែនដីយានអវកាស។",
    fr: "Le delta du Mékong se remet. Vous avez prouvé que le plan fonctionne — appliquez-le maintenant à la Terre-vaisseau.",
    de: "Das Mekong-Delta erholt sich. Sie haben bewiesen, dass der Plan funktioniert — jetzt auf Raumschiff Erde anwenden.",
    zh: "湄公河三角洲正在恢复。你证明了蓝图有效——现在将其应用于地球号太空船。",
    es: "El delta del Mekong se está recuperando. Has probado que el plan funciona — ahora aplícalo a la Nave Espacial Tierra.",
    hi: "मेकांग डेल्टा ठीक हो रहा है। आपने साबित किया कि योजना काम करती है — अब इसे स्पेसशिप अर्थ पर लागू करें।",
  },
  unlock_btn: {
    en: "UNLOCK GLOBAL DASHBOARD",
    km: "ដោះសោផ្ទាំងគ្រប់គ្រងពិភពលោក",
    fr: "DÉBLOQUER LE TABLEAU DE BORD MONDIAL",
    de: "GLOBALES DASHBOARD FREISCHALTEN",
    zh: "解锁全球仪表板",
    es: "DESBLOQUEAR PANEL GLOBAL",
    hi: "वैश्विक डैशबोर्ड अनलॉक करें",
  },
  start_btn: {
    en: "START SCENARIO",
    km: "ចាប់ផ្តើមសេណារីយ៉ូ",
    fr: "DÉMARRER LE SCÉNARIO",
    de: "SZENARIO STARTEN",
    zh: "开始任务",
    es: "INICIAR ESCENARIO",
    hi: "परिदृश्य शुरू करें",
  },
  cancel_btn: {
    en: "CANCEL",
    km: "បោះបង់",
    fr: "ANNULER",
    de: "ABBRECHEN",
    zh: "取消",
    es: "CANCELAR",
    hi: "रद्द करें",
  },
  exit_btn: {
    en: "EXIT CAMPAIGN",
    km: "ចេញពីយុទ្ធនាការ",
    fr: "QUITTER LA CAMPAGNE",
    de: "KAMPAGNE VERLASSEN",
    zh: "退出战役",
    es: "SALIR DE LA CAMPAÑA",
    hi: "अभियान छोड़ें",
  },
  nav_badge: {
    en: "START SCENARIO",
    km: "ចាប់ផ្តើមសេណារីយ៉ូ",
    fr: "SCÉNARIO",
    de: "SZENARIO",
    zh: "任务",
    es: "ESCENARIO",
    hi: "परिदृश्य",
  },
  active_badge: {
    en: "MEKONG MISSION",
    km: "បេសកកម្មមេគង្គ",
    fr: "MISSION MÉKONG",
    de: "MEKONG-MISSION",
    zh: "湄公河任务",
    es: "MISIÓN MEKONG",
    hi: "मेकांग मिशन",
  },
  objectives_header: {
    en: "MISSION OBJECTIVES",
    km: "គោលបំណងបេសកកម្ម",
    fr: "OBJECTIFS DE MISSION",
    de: "MISSIONSZIELE",
    zh: "任务目标",
    es: "OBJETIVOS DE MISIÓN",
    hi: "मिशन उद्देश्य",
  },
  bucky_quote_1: {
    en: "Teacher, the river pulse is changing — what do we do to protect our farmers?",
    km: "គ្រូ ការប្រែប្រួលចង្វាក់ទន្លេ — យើងធ្វើអ្វីដើម្បីការពារកសិករ?",
    fr: "Professeur, le pouls du fleuve change — que faisons-nous pour protéger nos agriculteurs ?",
    de: "Lehrer, der Flusshythmus ändert sich — was tun wir zum Schutz unserer Bauern?",
    zh: "老师，河流的节律正在改变——我们如何保护我们的农民？",
    es: "Maestro, el pulso del río está cambiando — ¿qué hacemos para proteger a nuestros agricultores?",
    hi: "शिक्षक, नदी की लय बदल रही है — हम अपने किसानों की रक्षा के लिए क्या करें?",
  },
  bucky_quote_2: {
    en: "The Tonle Sap basin has supported civilisation for 2,000 years. The design flaw is recent — and therefore fixable.",
    km: "អាងទន្លេសាបបានគាំទ្រអរិយធម៌ ២,០០០ ឆ្នាំ។ ភាពខ្វះខាតនៃការរចនានោះថ្មី — ហើយដូច្នេះអាចជួសជុលបាន។",
    fr: "Le bassin du Tonlé Sap soutient la civilisation depuis 2 000 ans. Le défaut de conception est récent — donc réparable.",
    de: "Das Tonle Sap-Becken hat 2.000 Jahre lang die Zivilisation unterstützt. Der Konstruktionsfehler ist neu — und daher behebbar.",
    zh: "洞里萨湖流域支撑文明已有2000年。设计缺陷是近来的——因此是可以修复的。",
    es: "La cuenca del Tonle Sap ha sostenido la civilización durante 2.000 años. El defecto de diseño es reciente — y por tanto solucionable.",
    hi: "टोनले सैप बेसिन 2,000 साल से सभ्यता का आधार रहा है। डिज़ाइन दोष हाल का है — इसलिए ठीक किया जा सकता है।",
  },
  skeptic_quote_1: {
    en: "Regional fixes are expensive. Are you sure this is the best use of limited capital?",
    km: "ការជួសជុលតំបន់ថ្លៃ។ តើអ្នកប្រាកដថានេះជាការប្រើប្រាស់ដើមទុនដ៏ល្អបំផុត?",
    fr: "Les corrections régionales sont coûteuses. Êtes-vous sûr que c'est la meilleure utilisation du capital limité ?",
    de: "Regionale Lösungen sind teuer. Sind Sie sicher, dass dies die beste Nutzung des begrenzten Kapitals ist?",
    zh: "区域性修复代价高昂。你确定这是有限资本的最佳利用方式吗？",
    es: "Los arreglos regionales son costosos. ¿Estás seguro de que es el mejor uso del capital limitado?",
    hi: "क्षेत्रीय समाधान महंगे हैं। क्या आप सुनिश्चित हैं कि यह सीमित पूंजी का सबसे अच्छा उपयोग है?",
  },
  tonle_sap_note: {
    en: "Viewing the Tonle Sap basin — home to 1.2 million people whose lives are shaped by seasonal floods, fisheries, and floating schools.",
    km: "មើលអាងទន្លេសាប — ទីលំនៅរបស់មនុស្ស ១.២ លាននាក់ ដែលជីវភាពត្រូវបានកំណត់ដោយទឹកជំនន់ ត្រី និងសាលារៀនអណ្ដែត។",
    fr: "Vue du bassin du Tonlé Sap — foyer de 1,2 million de personnes dont la vie est rythmée par les crues saisonnières, la pêche et les écoles flottantes.",
    de: "Blick auf das Tonle Sap-Becken — Heimat von 1,2 Millionen Menschen, deren Leben durch saisonale Überschwemmungen, Fischerei und schwimmende Schulen geprägt ist.",
    zh: "正在查看洞里萨湖流域——120万人的家园，他们的生活由季节性洪水、渔业和漂浮学校塑造。",
    es: "Vista de la cuenca del Tonle Sap — hogar de 1,2 millones de personas cuyas vidas están marcadas por las inundaciones estacionales, la pesca y las escuelas flotantes.",
    hi: "टोनले सैप बेसिन देख रहे हैं — 12 लाख लोगों का घर जिनका जीवन मौसमी बाढ़, मछली पालन और तैरते स्कूलों से आकार लेता है।",
  },
};

export function campaignT(key: string, lang: string): string {
  const entry = CAMPAIGN_INFO[key];
  if (!entry) return key;
  return (entry as Record<string, string>)[lang] ?? entry.en ?? key;
}
