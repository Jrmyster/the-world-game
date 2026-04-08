/**
 * studentQuotes.js
 * "The Student" — lived reality of a Cambodian village student.
 * Reactions are bilingual { en, km } and context-aware (global vs Mekong mode).
 */

/**
 * Reactive quotes keyed by condition.
 * condition(vitals, discoveries, investments, isMekong) → boolean
 */
export const STUDENT_REACTIONS = [
  // ── Water ────────────────────────────────────────────────────────────────
  {
    id: "very_low_water",
    condition: (v) => v.water < 55,
    type: "worry",
    priority: 1,
    quote: {
      en: "My younger brother Rith is sick again from the water. I had to stay home to help Mum. I missed the science lesson I was most excited about this week.",
      km: "ប្អូនប្រុសខ្ញុំ រិទ្ធ ឈឺម្ដងទៀតពីទឹក ។ ខ្ញុំត្រូវស្នាក់នៅផ្ទះជួយម្ដាយ ។ ខ្ញុំខកក្រៅ មេរៀនវិទ្យាសាស្ត្រ ដែលខ្ញុំរំភើបបំផុតសប្ដាហ៍នេះ ។",
    },
  },
  {
    id: "low_water",
    condition: (v) => v.water >= 55 && v.water < 70,
    type: "concern",
    priority: 2,
    quote: {
      en: "We walk 40 minutes each morning to collect water. By the time I reach school I am already tired. It is hard to think clearly when you are thirsty.",
      km: "ពួកយើងដើរ ៤០ នាទីរៀងរាល់ព្រឹកដើម្បីយកទឹក ។ ពេលដល់សាលារៀន ខ្ញុំអស់កម្លាំងហើយ ។ ពិបាកគិតច្បាស់ ពេលស្រេក ។",
    },
  },
  {
    id: "good_water",
    condition: (v) => v.water >= 80,
    type: "joy",
    priority: 8,
    quote: {
      en: "The new water filter arrived at our village! The water tastes different — cleaner. Grandma says it is the best gift she has ever seen. I came to school on time today.",
      km: "ម៉ាស៊ីនច្រោះទឹកថ្មី បានមកដល់ភូមិ ។ រសជាតិទឹក ខុសគ្នា — ស្អាត ។ យាយថាវាជាអំណោយល្អបំផុតដែលយាយបានឃើញ ។",
    },
  },

  // ── Heat / Energy ────────────────────────────────────────────────────────
  {
    id: "very_hot",
    condition: (v) => v.energy < 30,
    type: "concern",
    priority: 1,
    quote: {
      en: "It was 38 degrees in our classroom again this afternoon. I tried to read but I kept falling asleep. My teacher says the reflective paint project might help — please can we do that?",
      km: "ថ្នាក់រៀនមាន ៣៨ ដឺក្រេម្ដងទៀត ។ ខ្ញុំព្យាយាមអាន ប៉ុន្តែបន្តដេក ។ គ្រូថា ការគម្របថ្នាំ ស ប្រហែលជួយ — សូមធ្វើចុះ?",
    },
  },
  {
    id: "reflective_paint",
    condition: (_v, discoveries) => discoveries.some((d) => d.id === "reflective_cooling_paint"),
    type: "joy",
    priority: 1,
    quote: {
      en: "The school roof has the new white paint! This afternoon was the coolest it has been in months. I finished three chapters. My teacher said my comprehension was the best in class today.",
      km: "ដំបូលសាលារៀន មានថ្នាំ ស ថ្មី ។ ម្រ□ ក្រោមមក ត្រជាក់ជាងគ្រប់ខែ ។ ខ្ញុំបានអានបីជំពូក ។ គ្រូថា ការយល់ដឹងរបស់ខ្ញុំ ល្អបំផុតក្នុងថ្នាក់ ។",
    },
  },

  // ── Education / Literacy ─────────────────────────────────────────────────
  {
    id: "bilingual_app",
    condition: (_v, discoveries) => discoveries.some((d) => d.id === "bilingual_health_literacy_app"),
    type: "joy",
    priority: 2,
    quote: {
      en: "The health app works on our teacher's tablet! We read about handwashing in Khmer and English. Even the 8th graders were asking questions. I feel like I can understand science now.",
      km: "កម្មវិធីសុខភាព ដំណើរការលើ tablet គ្រូ ។ ពួកយើងអានអំពីការលាងដៃ ជាភាសាខ្មែរ និង ភាសាអង់គ្លេស ។ សិស្សសម្ថភាព ទី ៨ ក៏សំណួរ ។",
    },
  },
  {
    id: "high_education",
    condition: (v) => v.education > 85,
    type: "hope",
    priority: 5,
    quote: {
      en: "I finally have a textbook that explains things in both Khmer and English. I understand so much more now. I showed Dad — he said he was proud of me for the first time in a long time.",
      km: "ខ្ញុំទទួលបានសៀវភៅ ដែលពន្យល់ ជាភាសាខ្មែរ និង ភាសាអង់គ្លេស ។ ខ្ញុំចំណេះ ច្រើនជាង ។ ខ្ញុំបង្ហាញ ប៉ា — គាត់ថា ជួបក ដ ខ្ញុំ ។",
    },
  },

  // ── Health ───────────────────────────────────────────────────────────────
  {
    id: "low_health",
    condition: (v) => v.health < 60,
    type: "worry",
    priority: 2,
    quote: {
      en: "Three children in my class have been absent for two weeks. The clinic is far and medicines cost too much. It is hard to concentrate when I worry about whether my friends are okay.",
      km: "មានកុមារ ៣ នាក់ ក្នុងថ្នាក់ខ្ញុំ មិនបានមកសាលា ពីរសប្ដាហ៍ ។ គ្លីនិក ឆ្ងាយ ហើយ ថ្នាំ ថ្លៃ ។",
    },
  },
  {
    id: "health_worker",
    condition: (v) => v.health > 75,
    type: "hope",
    priority: 6,
    quote: {
      en: "The health worker came to our school today. She checked everyone and gave us vitamins. I feel like we matter to someone beyond our village. That feeling makes me want to study harder.",
      km: "បុគ្គលិក​សុខភាព​មកសាលារៀន​ថ្ងៃ​នេះ ។ លោក​ស្រី​ពិនិត្យ​ទាំង​អស់​គ្នា ។ ខ្ញុំ​មាន​អារម្មណ៍​ថា​ ពួកយើង​សំខាន់ ។",
    },
  },

  // ── Mekong-specific ──────────────────────────────────────────────────────
  {
    id: "mekong_fish",
    condition: (_v, _d, _i, isMekong) => isMekong,
    type: "concern",
    priority: 3,
    quote: {
      en: "My uncle catches fish in the Mekong every morning. He says there are fewer every year. My teacher asked us to think about why. I want to understand — is it the dams? The temperature? Both?",
      km: "ពូ​ខ្ញុំ​នេសាទ​ត្រី​នៅ​ទន្លេ​មេគង្គ​រៀងរាល់​ព្រឹក ។ គាត់​ថា​ ត្រី​តិច​ចុះ​រៀងរាល់​ឆ្នាំ ។ ខ្ញុំ​ចង់​ដឹង​ហេតុ​ អ្វី ។",
    },
  },
  {
    id: "mekong_flood",
    condition: (_v, _d, _i, isMekong) => isMekong,
    type: "concern",
    priority: 4,
    quote: {
      en: "The river floods differently than before. Last rainy season the water came three weeks early. Our family garden was ruined. We need the kind of science that can help us understand the river.",
      km: "ទន្លេ​លិច​ខុស​ពី​មុន ។ រដូវវស្សា​មុន​ ទឹក​មក​ ៣ សប្ដាហ៍​ ។ ចំការ​គ្រួសារ​ខ្ញុំ​ខូច ។ ពួកយើង​ត្រូវ​ការ​វិទ្យាសាស្ត្រ​ ដែល​ជួយ​ ។",
    },
  },

  // ── Hopeful / Thriving ───────────────────────────────────────────────────
  {
    id: "high_hope",
    condition: (v) => v.health > 75 && v.education > 82 && v.water > 75,
    type: "joy",
    priority: 7,
    quote: {
      en: "I think I might become a scientist one day. If these systems can be fixed by people who cared enough to try, then maybe I am part of the generation that finishes the job.",
      km: "ខ្ញុំ​គិត​ថា​ ខ្ញុំ​ប្រហែល​ក្លាយ​ជា​អ្នក​វិទ្យាសាស្ត្រ​ ។ ប្រសិន​បើ​ប្រព័ន្ធ​ ទាំងនេះ​ អាច​ជួសជុល​បាន ​ ខ្ញុំ​ប្រហែល​ជា​ជំនាន់​ ដែល​បញ្ចប់​ ។",
    },
  },
  {
    id: "low_hope",
    condition: (v) => v.health < 55 && v.water < 60,
    type: "worry",
    priority: 2,
    quote: {
      en: "Sometimes it feels like the problems are too big for anyone to solve. But my teacher says even one person with a good idea can start something that changes everything. I am trying to believe that.",
      km: "ពេល​ខ្លះ​ មានអារម្មណ៍​ ថា​ បញ្ហា​ ធំ​ ពេក​ ។ ប៉ុន្តែ​ គ្រូ​ ថា​ ម្នាក់​ ដែល​ មាន​ គំនិត​ ល្អ​ អាច​ ផ្លាស់ប្ដូរ​ អ្វី​ ។",
    },
  },
];

/**
 * Community Hope score (0–100). Higher hope boosts synergy multipliers.
 */
export function computeHope(vitals, discoveredRevolutions, activeInvestments) {
  let hope = 25;

  if (vitals?.health > 70)  hope += 15;
  if (vitals?.health > 85)  hope += 8;
  if (vitals?.water > 75)   hope += 10;
  if (vitals?.water > 88)   hope += 5;
  if (vitals?.education > 82) hope += 10;
  if (vitals?.education > 90) hope += 8;
  if (vitals?.energy > 65)  hope += 6;

  // Discovery bonuses
  if (discoveredRevolutions?.some((d) => d.id === "bilingual_health_literacy_app")) hope += 12;
  if (discoveredRevolutions?.some((d) => d.id === "reflective_cooling_paint"))      hope += 10;
  if (discoveredRevolutions?.some((d) => d.id === "open_source_medical_protocols")) hope += 8;
  if (discoveredRevolutions?.some((d) => d.id === "living_building_standard"))      hope += 6;

  // Investment bonuses
  if (activeInvestments?.some((i) => i.definitionId === "bilingual_literacy"))    hope += 8;
  if (activeInvestments?.some((i) => i.definitionId === "universal_healthcare"))  hope += 8;
  if (activeInvestments?.some((i) => i.definitionId === "water_networks"))        hope += 6;

  return Math.max(5, Math.min(98, Math.round(hope)));
}
