import type { BilingualText, Topic } from './types.ts';
import { ENTRANCE_EXTRA_LESSONS } from './entranceExtraLessons.ts';
export { ENTRANCE_ACTIVITY_QUESTIONS, type EntranceActivityQuestion } from './entranceExtraLessons.ts';

export type EntranceExamId = 'JNVST' | 'AISSEE';

export interface ExamPatternRow {
  section: string;
  sectionTe: string;
  questions: number;
  marks: number;
  notes: string;
}

export interface EntranceSyllabusGroup {
  id: string;
  exam: EntranceExamId;
  level: 'Class 6' | 'Class 9';
  sectionTitle: string;
  sectionTitleTe: string;
  image: string;
  imageAlt: string;
  topics: BilingualText[];
}

export interface EntrancePaperQuestion {
  id: string;
  section: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface EntrancePaper {
  id: string;
  exam: EntranceExamId;
  category: 'practice' | 'previous_pattern';
  yearLabel: string;
  title: string;
  titleTe: string;
  durationMinutes: number;
  targetClass: 'Class 6' | 'Class 9';
  disclaimerNote: string;
  questions: EntrancePaperQuestion[];
}

export const JNVST_CLASS6_PATTERN: ExamPatternRow[] = [
  { section: 'Mental Ability Test (MAT)', sectionTe: 'మానసిక సామర్థ్య పరీక్ష', questions: 40, marks: 50, notes: 'Non-verbal puzzles, patterns & mirrors (10 types × 4 Qs)' },
  { section: 'Arithmetic Test', sectionTe: 'అంకగణితం (మ్యాథ్స్)', questions: 20, marks: 25, notes: 'Class 5 level word problems & speed math' },
  { section: 'Language Test (English / Telugu)', sectionTe: 'భాషా పరీక్ష (ఇంగ్లీష్ / తెలుగు)', questions: 20, marks: 25, notes: '4 unseen passages × 5 comprehension questions' },
];

export const AISSEE_CLASS6_PATTERN: ExamPatternRow[] = [
  { section: 'Mathematics', sectionTe: 'గణితం', questions: 50, marks: 150, notes: '3 marks each — highest weightage in Sainik exam' },
  { section: 'General Knowledge (GK)', sectionTe: 'సాధారణ జ్ఞానం', questions: 25, marks: 50, notes: '2 marks each — Science, Defence, India & Sports' },
  { section: 'Language (English / Telugu)', sectionTe: 'భాష (ఇంగ్లీష్ / తెలుగు)', questions: 25, marks: 50, notes: '2 marks each — grammar, vocab & reading' },
  { section: 'Intelligence (Reasoning)', sectionTe: 'తెలివితేటలు / రీజనింగ్', questions: 25, marks: 50, notes: '2 marks each — series, coding & analogies' },
];

export const JNVST_CLASS9_PATTERN: ExamPatternRow[] = [
  { section: 'English', sectionTe: 'ఇంగ్లీష్', questions: 15, marks: 15, notes: 'Comprehension, grammar & vocabulary' },
  { section: 'Hindi', sectionTe: 'హిందీ', questions: 15, marks: 15, notes: 'Reading, synonyms, idioms & grammar' },
  { section: 'Mathematics', sectionTe: 'గణితం', questions: 35, marks: 35, notes: 'Class 8 algebra, geometry & mensuration' },
  { section: 'General Science', sectionTe: 'సాధారణ సైన్స్', questions: 35, marks: 35, notes: 'Force, light, coal/petroleum, cells & crops' },
];

export const AISSEE_CLASS9_PATTERN: ExamPatternRow[] = [
  { section: 'Mathematics', sectionTe: 'గణితం', questions: 50, marks: 200, notes: '4 marks each — highest weightage' },
  { section: 'Intelligence', sectionTe: 'రీజనింగ్', questions: 25, marks: 50, notes: '2 marks each — advanced coding & puzzles' },
  { section: 'English', sectionTe: 'ఇంగ్లీష్', questions: 25, marks: 50, notes: '2 marks each — passages & syntax' },
  { section: 'General Science', sectionTe: 'సాధారణ సైన్స్', questions: 25, marks: 50, notes: '2 marks each — Physics, Chemistry & Biology' },
  { section: 'Social Studies', sectionTe: 'సాంఘిక శాస్త్రం', questions: 25, marks: 50, notes: '2 marks each — History, Civics & Geography' },
];

export const ENTRANCE_SYLLABUS_GROUPS: EntranceSyllabusGroup[] = [
  {
    id: 'jnv-6-mat',
    exam: 'JNVST',
    level: 'Class 6',
    sectionTitle: 'Mental Ability Test (MAT — 10 Core Figure Types)',
    sectionTitleTe: 'మానసిక సామర్థ్య పరీక్ష (10 ముఖ్య రకాలు)',
    image: '/src/assets/images/diagram_robotics_sensors_1797780571452.jpg',
    imageAlt: 'Pattern recognition visual thinking diagram',
    topics: [
      { en: '1. Odd-Man Out (Spot the different shape)', te: '1. భిన్న చిత్రాన్ని గుర్తించడం' },
      { en: '2. Figure Matching (Find the exact twin)', te: '2. సమాన చిత్రాన్ని గుర్తించడం' },
      { en: '3. Pattern Completion (Missing quarter)', te: '3. నమూనాను పూర్తి చేయడం' },
      { en: '4. Figure Series Completion (Next step)', te: '4. చిత్ర శ్రేణిని పూర్తి చేయడం' },
      { en: '5. Analogy (A is to B as C is to ?)', te: '5. సారూప్యత సంబంధం' },
      { en: '6. Geometrical Figure Completion (Triangle/Square/Circle)', te: '6. జ్యామితీయ ఆకార పూర్తి' },
      { en: '7. Mirror Imaging (Left-Right flip)', te: '7. దర్పణ ప్రతిబింబం' },
      { en: '8. Punched Hold Pattern (Paper Folding & Unfolding)', te: '8. కాగితం మడత & రంధ్రాల గుర్తింపు' },
      { en: '9. Space Visualization (Join cut pieces)', te: '9. విడిభాగాలను కలిపి ఆకారం చేయడం' },
      { en: '10. Embedded Figure (Hidden shape inside grid)', te: '10. దాగి ఉన్న చిత్రాన్ని గుర్తించడం' },
    ],
  },
  {
    id: 'jnv-6-math',
    exam: 'JNVST',
    level: 'Class 6',
    sectionTitle: 'Arithmetic / Mathematics (Class 6 Entry)',
    sectionTitleTe: 'అంకగణితం — నవోదయ 6వ తరగతి',
    image: '/src/assets/images/diagram_geometry_math_1797780618313.jpg',
    imageAlt: 'Geometry and arithmetic learning tools',
    topics: [
      { en: 'Number System, Place Value & Rounding Off', te: 'సంఖ్యా వ్యవస్థ & స్థాన విలువ' },
      { en: 'Four Fundamental Operations (+, −, ×, ÷) & BODMAS', te: 'నాలుగు ప్రాథమిక ప్రక్రియలు & BODMAS' },
      { en: 'Fractions, Decimals & Conversions', te: 'భిన్నాలు & దశాంశ భిన్నాలు' },
      { en: 'Factors, Multiples, HCF & LCM', te: 'కారణాంకాలు, గుణిజాలు, గ.సా.భా & క.సా.గు' },
      { en: 'Measurement: Length, Mass, Capacity, Time & Money', te: 'కొలతలు: పొడవు, బరువు, సామర్థ్యం, సమయం & డబ్బు' },
      { en: 'Percentage & Simple Applications', te: 'శాతాలు & అనువర్తనాలు' },
      { en: 'Profit, Loss & Simple Interest', te: 'లాభం, నష్టం & సాధారణ వడ్డీ' },
      { en: 'Perimeter, Area & Volume (Square, Rectangle, Cube)', te: 'చుట్టుకొలత, వైశాల్యం & ఘనపరిమాణం' },
      { en: 'Speed, Distance, Time & Unitary Method', te: 'వేగం, దూరం, కాలం & ఏకవస్తు పద్ధతి' },
      { en: 'Data Interpretation (Pictographs & Bar Charts)', te: 'చిత్ర గ్రాఫ్‌లు & బార్ గ్రాఫ్‌ల విశ్లేషణ' },
      { en: 'Patterns, Number Sequences & Approximation', te: 'నమూనాలు, శ్రేణులు & సుమారు లెక్కలు' },
      { en: 'Lines, Angles & Basic Triangles', te: 'రేఖలు, కోణాలు & త్రిభుజాలు' },
    ],
  },
  {
    id: 'jnv-6-lang',
    exam: 'JNVST',
    level: 'Class 6',
    sectionTitle: 'Language Comprehension (Telugu / English)',
    sectionTitleTe: 'భాషా అవగాహన (తెలుగు / ఇంగ్లీష్)',
    image: '/src/assets/images/diagram_books_languages_1797780641170.jpg',
    imageAlt: 'Storybooks and language grammar tools',
    topics: [
      { en: 'Unseen Reading Passages & Central Theme', te: 'అపరిచిత పేరాగ్రాఫ్‌లు & ముఖ్య భావం' },
      { en: 'Synonyms, Antonyms & Contextual Meaning', te: 'పర్యాయపదాలు & వ్యతిరేక పదాలు' },
      { en: 'Basic Grammar: Tenses, Articles, Prepositions', te: 'వ్యాకరణం: కాలాలు, ఆర్టికల్స్ & విభక్తులు' },
      { en: 'Fact vs Inference Questions', te: 'నిజం vs ఊహా ఆధారిత ప్రశ్నలు' },
      { en: 'Idioms, Proverbs & Sentence Ordering', te: 'జాతీయాలు, సామెతలు & వాక్య క్రమం' },
      { en: 'Spelling, Singular/Plural & Gender', te: 'స్పెల్లింగ్, ఏకవచన–బహువచనాలు & లింగాలు' },
    ],
  },
  {
    id: 'ais-6-math',
    exam: 'AISSEE',
    level: 'Class 6',
    sectionTitle: 'Sainik School Mathematics (50 Questions · 150 Marks)',
    sectionTitleTe: 'సైనిక్ స్కూల్ గణితం (150 మార్కులు)',
    image: '/src/assets/images/diagram_geometry_math_1797780618313.jpg',
    imageAlt: 'Mathematics shapes and measurement instruments',
    topics: [
      { en: 'Natural Numbers, Roman Numerals & Place Value', te: 'సహజ సంఖ్యలు, రోమన్ అంకెలు & స్థాన విలువ' },
      { en: 'LCM, HCF, Fractions, Decimals & Simplification', te: 'క.సా.గు, గ.సా.భా, భిన్నాలు & దశాంశాలు' },
      { en: 'Unitary Method, Ratio & Proportion', te: 'ఏకవస్తు పద్ధతి, నిష్పత్తి & అనుపాతం' },
      { en: 'Average, Percentage, Profit & Loss, Simple Interest', te: 'సగటు, శాతం, లాభ-నష్టం & వడ్డీ' },
      { en: 'Lines, Angles, Complementary/Supplementary & Triangles', te: 'రేఖలు, కోణాలు & త్రిభుజాల రకాలు' },
      { en: 'Circles, Area, Perimeter & Volume of Cube/Cuboid', te: 'వృత్తం, చుట్టుకొలత, వైశాల్యం & ఘనపరిమాణం' },
      { en: 'Temperature (°C ↔ °F), Time, Speed & Distance', te: 'ఉష్ణోగ్రత, కాలం, వేగం & దూరం' },
      { en: 'Prime/Composite Numbers & Divisibility Rules (2–11)', te: 'ప్రధాన సంఖ్యలు & భాజనీయత సూత్రాలు' },
      { en: 'Conversion of Units (km, m, cm, kg, g, L, mL)', te: 'ప్రమాణాల మార్పిడి (కొలతలు)' },
    ],
  },
  {
    id: 'ais-6-int',
    exam: 'AISSEE',
    level: 'Class 6',
    sectionTitle: 'Intelligence / Reasoning (25 Questions · 50 Marks)',
    sectionTitleTe: 'రీజనింగ్ / తెలివితేటలు (50 మార్కులు)',
    image: '/src/assets/images/diagram_robotics_sensors_1797780571452.jpg',
    imageAlt: 'Logical reasoning and visual puzzle diagram',
    topics: [
      { en: 'Number Series & Missing Term Puzzles', te: 'సంఖ్యా శ్రేణి & లోపించిన సంఖ్యలు' },
      { en: 'Alphabet Coding-Decoding (A=1..Z=26)', te: 'అక్షర కోడింగ్–డీకోడింగ్' },
      { en: 'Direction Sense (N, S, E, W, NE, SW)', te: 'దిక్కుల అవగాహన ప్రశ్నలు' },
      { en: 'Blood Relations & Family Trees', te: 'రక్త సంబంధాల ప్రశ్నలు' },
      { en: 'Analogies, Odd-One Out & Ranking Order', te: 'సారూప్యత, భిన్న పదం & ర్యాంకింగ్ క్రమం' },
      { en: 'Mirror Images, Water Images & Cube Counting', te: 'దర్పణ/నీటి ప్రతిబింబాలు & ఘనాల లెక్కింపు' },
      { en: 'Mathematical Operations & Venn Diagrams', te: 'గణిత గుర్తుల మార్పిడి & వెన్ చిత్రాలు' },
      { en: 'Calendar, Clock Angles & Word Arrangement', te: 'క్యాలెండర్, గడియార కోణాలు & పదాల క్రమం' },
    ],
  },
  {
    id: 'ais-6-gk',
    exam: 'AISSEE',
    level: 'Class 6',
    sectionTitle: 'General Knowledge & Defence Awareness (25 Qs)',
    sectionTitleTe: 'సాధారణ జ్ఞానం & రక్షణ రంగ అవగాహన',
    image: '/src/assets/images/diagram_geography_earth_1797780640403.jpg',
    imageAlt: 'Globe, maps, and general knowledge study tools',
    topics: [
      { en: 'Indian Armed Forces: Army, Navy, Air Force Ranks & Commands', te: 'భారత త్రివిధ దళాల ర్యాంకులు & ప్రధాన కార్యాలయాలు' },
      { en: 'National Symbols, Flag, Anthem & Awards (Param Vir Chakra, Bharat Ratna)', te: 'జాతీయ చిహ్నాలు & పురస్కారాలు' },
      { en: 'Human Body, Diseases, Deficiency Vitamins & Plants', te: 'మానవ శరీరం, విటమిన్లు & మొక్కల శాస్త్రం' },
      { en: 'Solar System, ISRO Missions & Scientific Inventions', te: 'సౌర కుటుంబం, ISRO & ఆవిష్కరణలు' },
      { en: 'Indian Rivers, States, Capitals, Dances & Freedom Struggle', te: 'నదులు, రాష్ట్రాలు, రాజధానులు & స్వాతంత్ర్యోద్యమం' },
      { en: 'Food, Nutrition, Germination & Seed Dispersal', te: 'ఆహారం, పోషణ & విత్తనాల వ్యాప్తి' },
      { en: 'Water Cycle, Evaporation, Rain & Natural Calamities', te: 'నీటి చక్రం, వర్షం & ప్రకృతి వైపరీత్యాలు' },
      { en: 'Traditional Games, Olympics & World Monuments', te: 'క్రీడలు, ఒలింపిక్స్ & ప్రపంచ కట్టడాలు' },
    ],
  },
  {
    id: 'ais-6-lang',
    exam: 'AISSEE',
    level: 'Class 6',
    sectionTitle: 'Language (English / Telugu — 25 Questions · 50 Marks)',
    sectionTitleTe: 'భాష (ఇంగ్లీష్ / తెలుగు — 50 మార్కులు)',
    image: '/src/assets/images/diagram_books_languages_1797780641170.jpg',
    imageAlt: 'Reading books and grammar cards',
    topics: [
      { en: 'Comprehension Passages & Inference', te: 'అపరిచిత పేరాగ్రాఫ్ అవగాహన' },
      { en: 'Parts of Speech: Noun, Pronoun, Verb, Adjective, Adverb', te: 'భాషా భాగాలు' },
      { en: 'Articles (a/an/the), Prepositions & Conjunctions', te: 'ఆర్టికల్స్, విభక్తులు & సముచ్చయాలు' },
      { en: 'Tenses, Active/Passive Intro & Question Tags', te: 'కాలాలు & క్వశ్చన్ ట్యాగ్స్' },
      { en: 'Synonyms, Antonyms, One-Word Substitutes & Idioms', te: 'పర్యాయపదాలు, వ్యతిరేకాలు & జాతీయాలు' },
      { en: 'Jumbled Words, Sentence Formation & Spelling', te: 'పదాల అమరిక & వాక్య నిర్మాణం' },
    ],
  },
  // ---- CLASS 9 NAVODAYA (JNVST) — SEPARATE SUBJECT-WISE CARDS ----
  {
    id: 'jnv-9-math',
    exam: 'JNVST',
    level: 'Class 9',
    sectionTitle: 'Mathematics (35 Questions · 35 Marks)',
    sectionTitleTe: 'నవోదయ 9వ తరగతి గణితం',
    image: '/src/assets/images/diagram_geometry_math_1797780618313.jpg',
    imageAlt: 'Class 9 algebra and geometry textbook tools',
    topics: [
      { en: 'Rational Numbers & Properties', te: 'అకరణీయ సంఖ్యలు & ధర్మాలు' },
      { en: 'Squares, Square Roots, Cubes & Cube Roots', te: 'వర్గాలు, వర్గమూలాలు, ఘనాలు & ఘనమూలాలు' },
      { en: 'Exponents and Powers (Laws of Indices)', te: 'ఘాతాలు & ఘాతాంకాలు' },
      { en: 'Direct and Inverse Proportions', te: 'అనులోమ & విలోమ అనుపాతం' },
      { en: 'Comparing Quantities: %, Profit/Loss, Discount & CI', te: 'శాతం, లాభ-నష్టం, తగ్గింపు & చక్రవడ్డీ' },
      { en: 'Algebraic Expressions, Identities & Factorisation', te: 'బీజగణిత సమాసాలు, సర్వసమీకరణాలు & కారణాంకాలు' },
      { en: 'Linear Equations in One Variable', te: 'ఏకచరరాశి రేఖీయ సమీకరణాలు' },
      { en: 'Understanding Quadrilaterals & Polygons', te: 'చతుర్భుజాలు & బహుభుజాలు' },
      { en: 'Mensuration: Area, Surface Area & Volume', te: 'క్షేత్రమితి: వైశాల్యం & ఘనపరిమాణం' },
      { en: 'Data Handling, Pie Charts & Probability', te: 'దత్తాంశ నిర్వహణ & సంభావ్యత' },
    ],
  },
  {
    id: 'jnv-9-sci',
    exam: 'JNVST',
    level: 'Class 9',
    sectionTitle: 'General Science (35 Questions · 35 Marks)',
    sectionTitleTe: 'నవోదయ 9వ తరగతి సాధారణ సైన్స్',
    image: '/src/assets/images/diagram_light_prism_1797780620044.jpg',
    imageAlt: 'Optics prism and science experiment visuals',
    topics: [
      { en: 'Crop Production & Management', te: 'పంట ఉత్పత్తి & యాజమాన్యం' },
      { en: 'Microorganisms: Friend and Foe', te: 'సూక్ష్మజీవులు: మిత్రుడు & శత్రువు' },
      { en: 'Coal, Petroleum & Fossil Fuels', te: 'బొగ్గు, పెట్రోలియం & శిలాజ ఇంధనాలు' },
      { en: 'Combustion, Flame & Ignition Temperature', te: 'దహనం & మంట' },
      { en: 'Conservation of Plants & Animals', te: 'మొక్కలు & జంతువుల సంరక్షణ' },
      { en: 'Reproduction in Animals & Adolescence', te: 'జంతువులలో ప్రత్యుత్పత్తి & కౌమారదశ' },
      { en: 'Force, Friction & Pressure (P = F/A)', te: 'బలం, ఘర్షణ & పీడనం' },
      { en: 'Sound, Vibration, Amplitude & Frequency', te: 'ధ్వని, కంపనాలు & పౌనఃపున్యం' },
      { en: 'Chemical Effects of Electric Current', te: 'విద్యుత్ ప్రవాహ రసాయన ఫలితాలు' },
      { en: 'Some Natural Phenomena (Lightning & Earthquakes)', te: 'మెరుపులు & భూకంపాలు' },
      { en: 'Light, Reflection, Mirrors & Human Eye', te: 'కాంతి, పరావర్తనం & మానవ నేత్రం' },
    ],
  },
  {
    id: 'jnv-9-eng',
    exam: 'JNVST',
    level: 'Class 9',
    sectionTitle: 'English (15 Questions · 15 Marks)',
    sectionTitleTe: 'నవోదయ 9వ తరగతి ఇంగ్లీష్',
    image: '/src/assets/images/diagram_books_languages_1797780641170.jpg',
    imageAlt: 'English grammar and comprehension books',
    topics: [
      { en: 'Unseen Comprehension Passages', te: 'అపరిచిత పేరాగ్రాఫ్ అవగాహన' },
      { en: 'Tenses, Modals & Conditionals', te: 'కాలాలు & మోడల్ వర్బ్స్' },
      { en: 'Active & Passive Voice', te: 'కర్తరి–కర్మణి వాక్యాలు' },
      { en: 'Direct & Indirect (Reported) Speech', te: 'ప్రత్యక్ష–పరోక్ష కథనం' },
      { en: 'Prepositions, Conjunctions & Clauses', te: 'విభక్తులు & సముచ్చయాలు' },
      { en: 'Synonyms, Antonyms, Idioms & Error Spotting', te: 'పదజాలం & తప్పుల సవరణ' },
    ],
  },
  {
    id: 'jnv-9-hin',
    exam: 'JNVST',
    level: 'Class 9',
    sectionTitle: 'Hindi (15 Questions · 15 Marks)',
    sectionTitleTe: 'నవోదయ 9వ తరగతి హిందీ',
    image: '/src/assets/images/academy_school_education_1797779522648.jpg',
    imageAlt: 'School language textbooks and notebooks',
    topics: [
      { en: 'वर्ण विचार, वर्तनी एवं उच्चारण (Phonetics & Spelling)', te: 'వర్ణ విచారం & స్పెల్లింగ్' },
      { en: 'शब्द भेद: तत्सम, तद्भव, देशज, विदेशी', te: 'శబ్ద భేదాలు' },
      { en: 'पर्यायवाची, विलोम एवं अनेक शब्दों के लिए एक शब्द', te: 'పర్యాయపదాలు & వ్యతిరేక పదాలు' },
      { en: 'संधि, समास एवं उपसर्ग–प्रत्यय', te: 'సంధులు, సమాసాలు & ఉపసర్గ–ప్రత్యయం' },
      { en: 'मुहावरे, लोकोक्तियाँ एवं वाक्य रचना', te: 'ముహావరే (జాతీయాలు) & వాక్య రచన' },
      { en: 'अपठित गद्यांश (Unseen Hindi Passage)', te: 'అపరిచిత హిందీ పేరాగ్రాఫ్' },
    ],
  },
  // ---- CLASS 9 SAINIK SCHOOL (AISSEE) — SEPARATE SUBJECT-WISE CARDS ----
  {
    id: 'ais-9-math',
    exam: 'AISSEE',
    level: 'Class 9',
    sectionTitle: 'Mathematics (50 Questions · 200 Marks)',
    sectionTitleTe: 'సైనిక్ 9వ తరగతి గణితం (200 మార్కులు)',
    image: '/src/assets/images/diagram_geometry_math_1797780618313.jpg',
    imageAlt: 'Geometry and algebra tools for Sainik Class 9',
    topics: [
      { en: 'Rational Numbers & Number Properties', te: 'అకరణీయ సంఖ్యలు' },
      { en: 'Linear Equations in One Variable', te: 'రేఖీయ సమీకరణాలు' },
      { en: 'Understanding Quadrilaterals & Angles', te: 'చతుర్భుజాలు & కోణాలు' },
      { en: 'Squares, Cubes, Roots & Exponents', te: 'వర్గాలు, ఘనాలు & ఘాతాంకాలు' },
      { en: 'Percentage, Profit/Loss, Discount, Tax & CI', te: 'లాభ-నష్టం, తగ్గింపు & చక్రవడ్డీ' },
      { en: 'Algebraic Expressions, Identities & Factorisation', te: 'బీజగణితం & కారణాంకాలు' },
      { en: 'Mensuration: Cube, Cuboid, Cylinder & Trapezium', te: 'క్షేత్రమితి (ఘనం, స్థూపం, ట్రాపీజియం)' },
      { en: 'Direct/Inverse Proportion & Time-Work', te: 'అనుపాతం & కాలం–పని' },
      { en: 'Triangles, Parallel Lines & Data/Graphs', te: 'త్రిభుజాలు, సమాంతర రేఖలు & గ్రాఫ్‌లు' },
      { en: 'Playing with Numbers, Divisibility & Probability', te: 'సంఖ్యలతో ఆట & సంభావ్యత' },
    ],
  },
  {
    id: 'ais-9-int',
    exam: 'AISSEE',
    level: 'Class 9',
    sectionTitle: 'Intelligence / Reasoning (25 Questions · 50 Marks)',
    sectionTitleTe: 'సైనిక్ 9వ తరగతి రీజనింగ్',
    image: '/src/assets/images/diagram_robotics_sensors_1797780571452.jpg',
    imageAlt: 'Logic patterns and coding reasoning diagram',
    topics: [
      { en: 'Number & Alphabet Series (Advanced)', te: 'అధునాతన సంఖ్య & అక్షర శ్రేణులు' },
      { en: 'Coding–Decoding & Letter Shifting', te: 'కోడింగ్–డీకోడింగ్' },
      { en: 'Analogies & Classification (Odd One Out)', te: 'సారూప్యత & వర్గీకరణ' },
      { en: 'Blood Relations, Directions & Ranking', te: 'రక్త సంబంధాలు, దిక్కులు & ర్యాంకింగ్' },
      { en: 'Dice, Cubes, Mirror & Water Images', te: 'పాచికలు, ఘనాలు & ప్రతిబింబాలు' },
      { en: 'Missing Matrix, Syllogism & Venn Diagrams', te: 'మ్యాట్రిక్స్ & వెన్ చిత్రాలు' },
    ],
  },
  {
    id: 'ais-9-eng',
    exam: 'AISSEE',
    level: 'Class 9',
    sectionTitle: 'English (25 Questions · 50 Marks)',
    sectionTitleTe: 'సైనిక్ 9వ తరగతి ఇంగ్లీష్',
    image: '/src/assets/images/diagram_books_languages_1797780641170.jpg',
    imageAlt: 'English literature and grammar guide',
    topics: [
      { en: 'Comprehension Passages & Tone', te: 'పఠన అవగాహన' },
      { en: 'Active/Passive Voice & Reported Speech', te: 'వాయిస్ & రిపోర్టెడ్ స్పీచ్' },
      { en: 'Tenses, Subject–Verb Agreement & Modals', te: 'కాలాలు & కర్త–క్రియ నియమాలు' },
      { en: 'Clauses, Phrases, Prepositions & Determiners', te: 'క్లాజులు, విభక్తులు & డిటర్మినర్స్' },
      { en: 'Idioms, One-Word Substitutes, Synonyms & Antonyms', te: 'జాతీయాలు & పదజాలం' },
      { en: 'Spot the Error & Sentence Reordering', te: 'వాక్య సవరణ & క్రమబద్ధీకరణ' },
    ],
  },
  {
    id: 'ais-9-sci',
    exam: 'AISSEE',
    level: 'Class 9',
    sectionTitle: 'General Science (25 Questions · 50 Marks)',
    sectionTitleTe: 'సైనిక్ 9వ తరగతి సైన్స్',
    image: '/src/assets/images/diagram_ohms_circuit_1797780591360.jpg',
    imageAlt: 'Science circuit and electricity apparatus',
    topics: [
      { en: 'Fossil Fuels: Coal & Petroleum', te: 'బొగ్గు & పెట్రోలియం' },
      { en: 'Combustion, Flame & Metals/Non-Metals', te: 'దహనం, లోహాలు & అలోహాలు' },
      { en: 'Cell Structure & Function', te: 'కణ నిర్మాణం & విధులు' },
      { en: 'Reproduction, Adolescence & Microorganisms', te: 'ప్రత్యుత్పత్తి & సూక్ష్మజీవులు' },
      { en: 'Force, Pressure, Friction & Sound', te: 'బలం, పీడనం, ఘర్షణ & ధ్వని' },
      { en: 'Chemical Effects of Current, Light & Eye', te: 'విద్యుత్ ఫలితాలు, కాంతి & నేత్రం' },
      { en: 'Crop Production, Conservation & Stars/Solar System', te: 'పంట ఉత్పత్తి, సంరక్షణ & సౌర కుటుంబం' },
    ],
  },
  {
    id: 'ais-9-soc',
    exam: 'AISSEE',
    level: 'Class 9',
    sectionTitle: 'Social Studies (25 Questions · 50 Marks)',
    sectionTitleTe: 'సైనిక్ 9వ తరగతి సాంఘిక శాస్త్రం',
    image: '/src/assets/images/diagram_geography_earth_1797780640403.jpg',
    imageAlt: 'History, civics, and geography globe diagram',
    topics: [
      { en: 'Modern History: Colonial Rule & Revolt of 1857', te: 'ఆధునిక చరిత్ర & 1857 తిరుగుబాటు' },
      { en: 'Indian National Movement (1885–1947)', te: 'భారత జాతీయోద్యమం (1885–1947)' },
      { en: 'Indian Constitution, Secularism & Fundamental Rights', te: 'భారత రాజ్యాంగం & ప్రాథమిక హక్కులు' },
      { en: 'Parliament, Laws, Judiciary & Social Justice', te: 'పార్లమెంట్, చట్టాలు & న్యాయవ్యవస్థ' },
      { en: 'Resources: Land, Soil, Water, Minerals & Wildlife', te: 'భూమి, నేల, నీరు & ఖనిజ వనరులు' },
      { en: 'Agriculture, Industries & Human Resources', te: 'వ్యవసాయం, పరిశ్రమలు & మానవ వనరులు' },
    ],
  },
];

export const ENTRANCE_FULL_LESSONS: Topic[] = [
  {
    id: 'ent-mat-mirror',
    title: 'MAT Mastery: Mirror Images, Odd-Man Out & Number Series',
    titleTe: 'మానసిక సామర్థ్యం: దర్పణ ప్రతిబింబం, భిన్న చిత్రం & శ్రేణులు',
    durationMinutes: 25,
    contentStatus: 'complete',
    syllabusSource: 'Core Curriculum',
    difficulty: 'Intermediate',
    printableType: 'lesson',
    lesson: {
      objectives: [
        { en: 'Solve Mirror Image questions reliably using the Left↔Right flip rule.', te: 'ఎడమ↔కుడి తిప్పే సూత్రంతో దర్పణ ప్రతిబింబాలను సులభంగా సాధించడం.' },
        { en: 'Spot arithmetic differences (+d), squares, and alternating patterns in Number Series.', te: 'సంఖ్యా శ్రేణులలో తేడాలు, వర్గాలు & నమూనాలను గుర్తించడం.' },
      ],
      introduction: {
        en: 'Half of the Navodaya Class 6 exam (50/100 marks!) comes from Mental Ability puzzles. With three calm visual tricks, you can score near-perfect marks quickly!',
        te: 'నవోదయ 6వ తరగతి పరీక్షలో సగం మార్కులు (50/100) మానసిక సామర్థ్య ప్రశ్నల నుండే వస్తాయి! మూడు సులభ చిట్కాలతో పూర్తి మార్కులు సాధించవచ్చు.',
      },
      visual: {
        kind: 'svg-ai-patterns',
        caption: {
          en: 'Practice spotting repeating visual sequences and symmetry flips before jumping to options.',
          te: 'జవాబులు చూసే ముందే నమూనా మరియు సౌష్ఠవాన్ని జాగ్రత్తగా పరిశీలించండి.',
        },
        labels: ['Odd-Man Out', 'Left ↔ Right Flip', 'Number Differences', 'Double-Check Shape Count'],
      },
      steps: [
        { heading: { en: 'Trick 1: Mirror Image = Left ↔ Right ONLY', te: 'చిట్కా 1: దర్పణ ప్రతిబింబం (ఎడమ ↔ కుడి మాత్రమే)' }, body: { en: 'Top stays on Top! Bottom stays on Bottom! Only Left flips to Right. Check letters like B, D, P, R and clock hands carefully.', te: 'పై భాగం పైనే ఉంటుంది, కింది భాగం కిందే ఉంటుంది — ఎడమ, కుడి మాత్రమే మారుతాయి.' } },
        { heading: { en: 'Trick 2: Difference Ladder for Number Series', te: 'చిట్కా 2: సంఖ్యా శ్రేణిలో తేడాల పద్ధతి' }, body: { en: 'For 2, 5, 10, 17, ?, write gaps: +3, +5, +7. Next gap is +9 → 17 + 9 = 26! (Also check squares + 1: 1²+1, 2²+1, 3²+1...)', te: '2, 5, 10, 17, ? — తేడాలు +3, +5, +7, తదుపరి +9 = 26!' } },
        { heading: { en: 'Trick 3: Eliminate 3 Wrong Options First', te: 'చిట్కా 3: తప్పు జవాబులను తొలగించడం' }, body: { en: 'In figure matching and odd-man out, count lines, dots, shaded corners, and arrow directions one feature at a time.', te: 'రేఖలు, చుక్కలు, నీడ భాగాలు, బాణపు దిశలను ఒక్కొక్కటిగా పోల్చండి.' } },
      ],
      realLifeExamples: [
        { en: 'Notice why "AMBULANCE" is printed reversed on the front of an ambulance — drivers see it properly in their rear-view mirror!', te: 'అంబులెన్స్ ముందు పేరు తిరగేసి రాయడం వల్ల కారు అద్దంలో సరిగ్గా కనిపిస్తుంది.' },
      ],
      activity: {
        title: { en: 'Write Your Name in Mirror Letters', te: 'మీ పేరును దర్పణ అక్షరాలలో రాయండి' },
        adultSupervisionRequired: false,
        supervisionLabel: 'Paper & mirror',
        materials: ['White paper', 'Pencil', 'Small hand mirror'],
        howToIntroduce: { en: 'Write block letters A–H and test them in front of a mirror to discover symmetric letters (A, H, I, M, O, T, U, V, W, X, Y).', te: 'అద్దం ముందు అక్షరాలను పెట్టి ఏవి మారవో గమనించండి.' },
        childParticipation: { en: 'Circle all 11 English letters that look identical in a vertical mirror.', te: 'అద్దంలో మారని 11 ఆంగ్ల అక్షరాలను గుర్తించండి.' },
        whatChildLearns: { en: 'Instant mental flipping speed for JNVST & AISSEE.', te: 'పరీక్షలో వేగంగా దర్పణ ప్రశ్నలను సాధించే నైపుణ్యం.' },
        parentGuidance: { en: 'Time 5 quick puzzles gently for exam confidence.', te: '5 చిన్న పజిల్స్‌ను సరదాగా ప్రాక్టీస్ చేయించండి.' },
      },
      thinkPrompt: { en: 'What time does a mirror show if a real wall clock reads 3:00?', te: 'అసలు గడియారంలో 3:00 అయితే అద్దంలో ఎంత సమయం కనిపిస్తుంది?' },
      fillBlanks: [
        { id: 'ent-f1', sentence: { en: 'In a vertical mirror, 3:00 appears as ___:00.', te: 'నిలువు అద్దంలో 3:00 గడియారం ___:00 గా కనిపిస్తుంది.' }, answer: '9' },
      ],
      matchPairs: [
        { id: 'entm1', left: 'Vertical Mirror Rule', right: 'Left ↔ Right flips' },
        { id: 'entm2', left: '2, 5, 10, 17, ?', right: '26' },
        { id: 'entm3', left: '1, 4, 9, 16, ?', right: '25' },
      ],
      writtenQuestions: [
        { id: 'entw1', type: 'short', question: { en: 'Find the next number in: 4, 9, 19, 39, ?', te: '4, 9, 19, 39, ? — తదుపరి సంఖ్య ఏది?' }, sampleAnswer: { en: 'Rule is ×2 + 1: 39 × 2 + 1 = 79.', te: 'సూత్రం ×2 + 1: 39 × 2 + 1 = 79.' } },
      ],
      quiz: [
        { id: 'entq1', question: { en: 'Find the next number: 3, 6, 12, 24, ?', te: '3, 6, 12, 24, ? తదుపరి సంఖ్య?' }, options: [{ en: '36', te: '36' }, { en: '48', te: '48' }, { en: '30', te: '30' }, { en: '42', te: '42' }], correctIndex: 1, explanation: { en: 'Each term doubles (×2): 24 × 2 = 48.', te: 'ప్రతి సంఖ్య రెట్టింపు అవుతుంది: 24 × 2 = 48.' } },
        { id: 'entq2', question: { en: 'In a mirror image of the clock, 4:00 looks like:', te: 'అద్దంలో 4:00 గంటలు ఎలా కనిపిస్తుంది?' }, options: [{ en: '8:00', te: '8:00' }, { en: '6:00', te: '6:00' }, { en: '10:00', te: '10:00' }, { en: '2:00', te: '2:00' }], correctIndex: 0, explanation: { en: 'Mirror clock shortcut: 12:00 − 4:00 = 8:00!', te: '12:00 − 4:00 = 8:00!' } },
      ],
      revisionNotes: [
        { en: 'Mirror Clock Shortcut: subtract time from 12:00 (or 11:60 for minutes).', te: 'అద్దం గడియార చిట్కా: 12:00 నుండి సమయాన్ని తీసివేయండి.' },
        { en: 'Check gaps, ×2, squares, and alternating patterns on every series question.', te: 'ప్రతి శ్రేణిలో తేడాలు, రెట్టింపు & వర్గాలను పరీక్షించండి.' },
      ],
    },
  },
  {
    id: 'ent-math-speed',
    title: 'Speed Maths: Percentage, Profit-Loss, Speed & LCM/HCF',
    titleTe: 'స్పీడ్ మ్యాథ్స్: శాతం, లాభ-నష్టం, వేగం & క.సా.గు/గ.సా.భా',
    durationMinutes: 30,
    contentStatus: 'complete',
    syllabusSource: 'Core Curriculum',
    difficulty: 'Intermediate',
    printableType: 'lesson',
    lesson: {
      objectives: [
        { en: 'Apply golden formulas for Profit/Loss, Simple Interest, and Speed-Distance-Time.', te: 'లాభ-నష్టం, సాధారణ వడ్డీ & వేగం-దూరం-కాలం సూత్రాలను సాధించడం.' },
        { en: 'Use HCF × LCM = Product of Two Numbers.', te: 'గ.సా.భా × క.సా.గు = రెండు సంఖ్యల లబ్ధం సూత్రాన్ని ఉపయోగించడం.' },
      ],
      introduction: {
        en: 'Sainik School gives 150 out of 300 marks (half the entire paper!) to Mathematics. Mastering these 5 core formulas unlocks fast, accurate calculations!',
        te: 'సైనిక్ స్కూల్ పరీక్షలో 300 మార్కులకు 150 మార్కులు గణితానికే ఉంటాయి! ఈ 5 సూత్రాలు నేర్చుకుంటే వేగంగా సమాధానాలు చేయవచ్చు.',
      },
      visual: {
        kind: 'image-geometry',
        caption: {
          en: 'Fractions, 3D solids, angles, and compass constructions form the backbone of JNVST & AISSEE geometry.',
          te: 'భిన్నాలు, ఘన ఆకారాలు మరియు కోణాల జ్యామితి నవోదయ, సైనిక్ పరీక్షలకు కీలకం.',
        },
        labels: ['SI = (P×R×T)/100', 'Speed = Distance / Time', 'Profit = SP − CP', 'HCF × LCM = A × B'],
      },
      steps: [
        { heading: { en: '1. Simple Interest & Profit/Loss', te: '1. వడ్డీ & లాభ-నష్టం' }, body: { en: 'SI = (P × R × T) / 100. Profit % = (Profit / CP) × 100. Loss % = (Loss / CP) × 100.', te: 'వడ్డీ = (P × R × T) / 100. లాభ శాతం = (లాభం / కొన్న వెల) × 100.' } },
        { heading: { en: '2. Speed, Distance & Time', te: '2. వేగం, దూరం & కాలం' }, body: { en: 'Distance = Speed × Time. To convert km/h → m/s multiply by 5/18. To convert m/s → km/h multiply by 18/5!', te: 'km/h నుండి m/s కు 5/18 తో గుణించండి.' } },
      ],
      realLifeExamples: [
        { en: 'A bus going 72 km/h travels at 72 × (5/18) = 20 metres every second!', te: '72 km/h వేగం గల బస్సు సెకనుకు 20 మీటర్లు వెళుతుంది.' },
      ],
      activity: {
        title: { en: 'Flashcard Formula Drill', te: 'సూత్రాల ఫ్లాష్‌కార్డ్ అభ్యాసం' },
        adultSupervisionRequired: false,
        supervisionLabel: 'Paper flashcards',
        materials: ['Index cards or cut paper', 'Pen'],
        howToIntroduce: { en: 'Write formula names on the front and equations on the back.', te: 'ముందు పేరు, వెనుక సూత్రం రాసి అభ్యసించండి.' },
        childParticipation: { en: 'Quiz yourself on all 5 core formulas in under 60 seconds.', te: '60 సెకన్లలో 5 సూత్రాలను గుర్తుకు తెచ్చుకోండి.' },
        whatChildLearns: { en: 'Zero-hesitation formula recall during timed OMR exams.', te: 'పరీక్షా సమయంలో తక్షణ సూత్ర గుర్తింపు.' },
        parentGuidance: { en: 'Test unit conversions (cm↔m, km/h↔m/s) regularly.', te: 'ప్రమాణాల మార్పిడిని తరచుగా అడగండి.' },
      },
      thinkPrompt: { en: 'If two bells ring every 6 and 8 minutes together now, when will they ring together next?', te: '6, 8 నిమిషాలకు మోగే రెండు గంటలు మళ్లీ ఎప్పుడు కలిసి మోగుతాయి?' },
      fillBlanks: [
        { id: 'entmf1', sentence: { en: 'To convert km/h into m/s, multiply by ___.', te: 'km/h ను m/s లోకి మార్చడానికి ___ తో గుణించాలి.' }, answer: '5/18' },
      ],
      matchPairs: [
        { id: 'entmm1', left: 'LCM(6, 8)', right: '24 minutes' },
        { id: 'entmm2', left: '36 km/h in m/s', right: '10 m/s' },
        { id: 'entmm3', left: 'Average of 10, 20, 30', right: '20' },
      ],
      writtenQuestions: [
        { id: 'entmw1', type: 'short', question: { en: 'Find Simple Interest on ₹2000 at 5% per year for 3 years.', te: '₹2000 పై 5% వడ్డీ రేటుతో 3 ఏళ్లకు సాధారణ వడ్డీ ఎంత?' }, sampleAnswer: { en: 'SI = (2000 × 5 × 3) / 100 = ₹300.', te: 'SI = (2000 × 5 × 3) / 100 = ₹300.' } },
      ],
      quiz: [
        { id: 'entmq1', question: { en: 'Two numbers have HCF = 4 and LCM = 48. If one number is 12, find the other.', te: 'గ.సా.భా = 4, క.సా.గు = 48. ఒక సంఖ్య 12 అయితే రెండవ సంఖ్య?' }, options: [{ en: '16', te: '16' }, { en: '12', te: '12' }, { en: '24', te: '24' }, { en: '32', te: '32' }], correctIndex: 0, explanation: { en: 'Other number = (HCF × LCM) / 12 = (4 × 48) / 12 = 16.', te: '(4 × 48) / 12 = 16.' } },
      ],
      revisionNotes: [
        { en: 'LCM finds "together again" times; HCF finds "largest equal piece" sizes.', te: 'కలిసి వచ్చే సమయానికి క.సా.గు; పెద్ద సమాన భాగానికి గ.సా.భా.' },
      ],
    },
  },
  {
    id: 'ent-gk-defence',
    title: 'Sainik GK: Indian Armed Forces, Awards, ISRO & Rivers',
    titleTe: 'సైనిక్ GK: త్రివిధ దళాలు, పురస్కారాలు, ISRO & నదులు',
    durationMinutes: 20,
    contentStatus: 'complete',
    syllabusSource: 'Core Curriculum',
    difficulty: 'Intermediate',
    printableType: 'lesson',
    lesson: {
      objectives: [
        { en: 'Know the Supreme Commander, three armed forces, and key defence academies.', te: 'భారత త్రివిధ దళాలు & సైనిక శిక్షణా సంస్థలను తెలుసుకోవడం.' },
        { en: 'Recall India’s highest gallantry and civilian awards plus ISRO milestones.', te: 'భారతదేశ అత్యున్నత పురస్కారాలు & ISRO విజయాలను గుర్తుంచుకోవడం.' },
      ],
      introduction: {
        en: 'Sainik School GK loves testing pride and knowledge of India: Armed Forces, national symbols, geography, human body vitamins, and space exploration!',
        te: 'సైనిక్ స్కూల్ GKలో భారత త్రివిధ దళాలు, జాతీయ చిహ్నాలు, భూగోళం, విటమిన్లు & అంతరిక్ష విజ్ఞానంపై ప్రశ్నలు వస్తాయి.',
      },
      visual: {
        kind: 'image-geography',
        caption: {
          en: 'Indian geography, oceans, rivers, and global awareness form high-scoring GK questions.',
          te: 'భారత భూగోళం, నదులు, సముద్రాలు & ప్రపంచ అవగాహన ముఖ్య GK అంశాలు.',
        },
        labels: ['Army · Navy · Air Force', 'President = Supreme Commander', 'Param Vir Chakra', 'ISRO (Bengaluru)'],
      },
      steps: [
        { heading: { en: '1. Armed Forces & Leadership', te: '1. భారత త్రివిధ దళాలు' }, body: { en: 'The President of India is the Supreme Commander. Army Day: Jan 15 · Air Force Day: Oct 8 · Navy Day: Dec 4.', te: 'రాష్ట్రపతి సర్వసైన్యాధ్యక్షుడు. ఆర్మీ డే: జనవరి 15 · ఎయిర్‌ఫోర్స్ డే: అక్టోబర్ 8 · నేవీ డే: డిసెంబర్ 4.' } },
        { heading: { en: '2. Awards & National Symbols', te: '2. అత్యున్నత పురస్కారాలు' }, body: { en: 'Highest civilian award: Bharat Ratna. Highest wartime gallantry award: Param Vir Chakra. ISRO HQ is in Bengaluru.', te: 'అత్యున్నత పౌర పురస్కారం: భారతరత్న. శౌర్య పురస్కారం: పరమవీర చక్ర.' } },
      ],
      realLifeExamples: [
        { en: 'National Defence Academy (NDA) is located at Khadakwasla, Pune.', te: 'నేషనల్ డిఫెన్స్ అకాడమీ (NDA) పూణేలోని ఖడక్‌వాస్లాలో ఉంది.' },
      ],
      activity: {
        title: { en: 'Defence Days Calendar Chart', te: 'రక్షణ దినోత్సవాల పట్టిక' },
        adultSupervisionRequired: false,
        supervisionLabel: 'Notebook chart',
        materials: ['Chart paper', 'Color pens'],
        howToIntroduce: { en: 'List Army Day, Navy Day, Air Force Day, Republic Day, and Independence Day in calendar order.', te: 'ఆర్మీ, నేవీ, ఎయిర్‌ఫోర్స్, గణతంత్ర, స్వాతంత్ర్య దినోత్సవాలను క్రమంగా రాయండి.' },
        childParticipation: { en: 'Add the emblem/color of each force beside its date.', te: 'తేదీ పక్కన ఆ దళం ప్రత్యేకతను రాయండి.' },
        whatChildLearns: { en: 'Instant recall for high-frequency AISSEE GK questions.', te: 'సైనిక్ పరీక్షలో తరచూ వచ్చే GK ప్రశ్నలపై పట్టు.' },
        parentGuidance: { en: 'Read one news headline together each evening.', te: 'ప్రతిరోజూ ఒక మంచి వార్తా ముఖ్యాంశాన్ని చదవండి.' },
      },
      thinkPrompt: { en: 'Why is the Vikram Sarabhai Space Centre named after Dr. Vikram Sarabhai?', te: 'విక్రమ్ సారాభాయ్ అంతరిక్ష కేంద్రానికి ఆ పేరు ఎందుకు పెట్టారు?' },
      fillBlanks: [
        { id: 'entgf1', sentence: { en: 'The highest wartime gallantry award of India is ___.', te: 'భారతదేశ అత్యున్నత యుద్ధ శౌర్య పురస్కారం ___.' }, answer: 'Param Vir Chakra' },
      ],
      matchPairs: [
        { id: 'entgm1', left: 'Army Day', right: 'January 15' },
        { id: 'entgm2', left: 'Air Force Day', right: 'October 8' },
        { id: 'entgm3', left: 'Navy Day', right: 'December 4' },
      ],
      writtenQuestions: [
        { id: 'entgw1', type: 'short', question: { en: 'Who is the Supreme Commander of the Indian Armed Forces?', te: 'భారత త్రివిధ దళాలకు సర్వసైన్యాధ్యక్షుడు ఎవరు?' }, sampleAnswer: { en: 'The President of India.', te: 'భారత రాష్ట్రపతి.' } },
      ],
      quiz: [
        { id: 'entgq1', question: { en: 'Which date is celebrated as Indian Navy Day?', te: 'భారత నావికాదళ దినోత్సవం ఎప్పుడు?' }, options: [{ en: 'December 4', te: 'డిసెంబర్ 4' }, { en: 'January 15', te: 'జనవరి 15' }, { en: 'October 8', te: 'అక్టోబర్ 8' }, { en: 'August 15', te: 'ఆగస్టు 15' }], correctIndex: 0, explanation: { en: 'Navy Day is observed every year on December 4.', te: 'డిసెంబర్ 4న నావికాదళ దినోత్సవం జరుపుకుంటాము.' } },
      ],
      revisionNotes: [
        { en: 'Jan 15 = Army · Oct 8 = Air Force · Dec 4 = Navy · NDA = Pune.', te: 'జన 15=ఆర్మీ · అక్టో 8=ఎయిర్‌ఫోర్స్ · డిసెం 4=నేవీ.' },
      ],
    },
  },
  ...ENTRANCE_EXTRA_LESSONS,
];

export const ENTRANCE_PAPERS: EntrancePaper[] = [
  {
    id: 'jnvst-prac-1',
    exam: 'JNVST',
    category: 'practice',
    yearLabel: 'Practice Paper 1',
    title: 'Navodaya (JNVST) Class 6 Full Pattern Mock Test',
    titleTe: 'నవోదయ 6వ తరగతి ప్రాక్టీస్ మాడల్ పేపర్ - 1',
    durationMinutes: 20,
    targetClass: 'Class 6',
    disclaimerNote: 'Original practice questions crafted to match the JNVST Class 6 exam structure (MAT + Arithmetic + Language).',
    questions: [
      {
        id: 'jp1-1',
        section: 'Mental Ability',
        question: { en: 'Find the odd one out: 16, 25, 36, 48, 64', te: 'భిన్న సంఖ్యను గుర్తించండి: 16, 25, 36, 48, 64' },
        options: [{ en: '25', te: '25' }, { en: '36', te: '36' }, { en: '48', te: '48' }, { en: '64', te: '64' }],
        correctIndex: 2,
        explanation: { en: 'All others are perfect squares (4², 5², 6², 8²). Only 48 is not a square.', te: '48 తప్ప మిగిలినవన్నీ పరిపూర్ణ వర్గ సంఖ్యలు.' },
      },
      {
        id: 'jp1-2',
        section: 'Mental Ability',
        question: { en: 'Complete the series: 5, 10, 20, 40, ?', te: 'శ్రేణిని పూర్తి చేయండి: 5, 10, 20, 40, ?' },
        options: [{ en: '60', te: '60' }, { en: '70', te: '70' }, { en: '80', te: '80' }, { en: '100', te: '100' }],
        correctIndex: 2,
        explanation: { en: 'Each term doubles (×2): 40 × 2 = 80.', te: 'ప్రతి సంఖ్య 2 తో గుణించబడుతుంది: 40 × 2 = 80.' },
      },
      {
        id: 'jp1-3',
        section: 'Arithmetic',
        question: { en: 'What is the LCM of 12 and 18?', te: '12 మరియు 18 ల క.సా.గు (LCM) ఎంత?' },
        options: [{ en: '24', te: '24' }, { en: '36', te: '36' }, { en: '48', te: '48' }, { en: '72', te: '72' }],
        correctIndex: 1,
        explanation: { en: 'Multiples of 18: 18, 36. 36 is also divisible by 12, so LCM = 36.', te: '12, 18 ల కనిష్ట సామాన్య గుణిజం 36.' },
      },
      {
        id: 'jp1-4',
        section: 'Arithmetic',
        question: { en: 'A boy buys a bag for ₹400 and sells it for ₹460. Find his profit percentage.', te: '₹400 కు కొన్న బ్యాగ్‌ను ₹460 కు అమ్మితే లాభ శాతం ఎంత?' },
        options: [{ en: '10%', te: '10%' }, { en: '12%', te: '12%' }, { en: '15%', te: '15%' }, { en: '20%', te: '20%' }],
        correctIndex: 2,
        explanation: { en: 'Profit = 60. Profit % = (60 / 400) × 100 = 15%.', te: 'లాభం = 60. (60 / 400) × 100 = 15%.' },
      },
      {
        id: 'jp1-5',
        section: 'Language',
        question: { en: 'Choose the antonym (opposite) of "BRAVE":', te: '"BRAVE" (ధైర్యం) కు వ్యతిరేక పదం?' },
        options: [{ en: 'Bold', te: 'Bold' }, { en: 'Cowardly', te: 'Cowardly (పిరికి)' }, { en: 'Strong', te: 'Strong' }, { en: 'Kind', te: 'Kind' }],
        correctIndex: 1,
        explanation: { en: 'The opposite of brave is cowardly.', te: 'ధైర్యం కు వ్యతిరేకం పిరికితనం (cowardly).' },
      },
    ],
  },
  {
    id: 'jnvst-prev-2025',
    exam: 'JNVST',
    category: 'previous_pattern',
    yearLabel: '2025 Pattern',
    title: 'Navodaya (JNVST) 2025 Exam-Pattern Model Paper',
    titleTe: 'నవోదయ 2025 పరీక్షా సరళి ప్రశ్నాపత్రం',
    durationMinutes: 20,
    targetClass: 'Class 6',
    disclaimerNote: 'Original questions modeled on the 2025 JNVST exam pattern (not an official scanned board PDF).',
    questions: [
      {
        id: 'j25-1',
        section: 'Mental Ability',
        question: { en: 'What is the mirror image time of 2:00 on a standard analog clock?', te: 'గడియారంలో 2:00 అయితే నిలువు అద్దంలో సమయం ఎంత?' },
        options: [{ en: '10:00', te: '10:00' }, { en: '8:00', te: '8:00' }, { en: '11:00', te: '11:00' }, { en: '4:00', te: '4:00' }],
        correctIndex: 0,
        explanation: { en: '12:00 − 2:00 = 10:00.', te: '12:00 − 2:00 = 10:00.' },
      },
      {
        id: 'j25-2',
        section: 'Arithmetic',
        question: { en: 'Find the area of a square whose perimeter is 36 cm.', te: 'చుట్టుకొలత 36 సెం.మీ గల చతురస్రం వైశాల్యం ఎంత?' },
        options: [{ en: '36 sq cm', te: '36 చ.సెం.మీ' }, { en: '64 sq cm', te: '64 చ.సెం.మీ' }, { en: '81 sq cm', te: '81 చ.సెం.మీ' }, { en: '72 sq cm', te: '72 చ.సెం.మీ' }],
        correctIndex: 2,
        explanation: { en: 'Side = 36 ÷ 4 = 9 cm. Area = 9 × 9 = 81 sq cm.', te: 'భుజం = 9 సెం.మీ. వైశాల్యం = 9 × 9 = 81 చ.సెం.మీ.' },
      },
      {
        id: 'j25-3',
        section: 'Arithmetic',
        question: { en: 'Simplify: 25 + 15 ÷ 5 × 2', te: 'సూక్ష్మీకరించండి: 25 + 15 ÷ 5 × 2' },
        options: [{ en: '31', te: '31' }, { en: '16', te: '16' }, { en: '28', te: '28' }, { en: '40', te: '40' }],
        correctIndex: 0,
        explanation: { en: 'By BODMAS: 15 ÷ 5 = 3; 3 × 2 = 6; 25 + 6 = 31.', te: 'BODMAS ప్రకారం: 15÷5=3; 3×2=6; 25+6=31.' },
      },
      {
        id: 'j25-4',
        section: 'Arithmetic',
        question: { en: 'How many seconds are there in 15 minutes?', te: '15 నిమిషాలలో ఎన్ని సెకన్లు ఉంటాయి?' },
        options: [{ en: '600', te: '600' }, { en: '900', te: '900' }, { en: '750', te: '750' }, { en: '1200', te: '1200' }],
        correctIndex: 1,
        explanation: { en: '15 × 60 = 900 seconds.', te: '15 × 60 = 900 సెకన్లు.' },
      },
      {
        id: 'j25-5',
        section: 'Language',
        question: { en: 'Choose the synonym (similar meaning) of "RAPID":', te: '"RAPID" కు సమానార్థక పదం?' },
        options: [{ en: 'Slow', te: 'Slow' }, { en: 'Fast', te: 'Fast (వేగమైన)' }, { en: 'Heavy', te: 'Heavy' }, { en: 'Tiny', te: 'Tiny' }],
        correctIndex: 1,
        explanation: { en: 'Rapid means very quick or fast.', te: 'Rapid అంటే వేగమైన.' },
      },
    ],
  },
  {
    id: 'jnvst-prev-2024',
    exam: 'JNVST',
    category: 'previous_pattern',
    yearLabel: '2024 Pattern',
    title: 'Navodaya (JNVST) 2024 Exam-Pattern Model Paper',
    titleTe: 'నవోదయ 2024 పరీక్షా సరళి ప్రశ్నాపత్రం',
    durationMinutes: 20,
    targetClass: 'Class 6',
    disclaimerNote: 'Original questions modeled on the 2024 JNVST exam pattern (not an official scanned board PDF).',
    questions: [
      {
        id: 'j24-1',
        section: 'Arithmetic',
        question: { en: 'What is 3/4 expressed as a percentage?', te: '3/4 భిన్నాన్ని శాతంగా మార్చితే?' },
        options: [{ en: '25%', te: '25%' }, { en: '50%', te: '50%' }, { en: '75%', te: '75%' }, { en: '80%', te: '80%' }],
        correctIndex: 2,
        explanation: { en: '(3/4) × 100 = 75%.', te: '(3/4) × 100 = 75%.' },
      },
      {
        id: 'j24-2',
        section: 'Arithmetic',
        question: { en: 'The average of 12, 16, 20 and 24 is:', te: '12, 16, 20, 24 ల సగటు ఎంత?' },
        options: [{ en: '16', te: '16' }, { en: '18', te: '18' }, { en: '20', te: '20' }, { en: '22', te: '22' }],
        correctIndex: 1,
        explanation: { en: '(12+16+20+24) ÷ 4 = 72 ÷ 4 = 18.', te: '72 ÷ 4 = 18.' },
      },
      {
        id: 'j24-3',
        section: 'Mental Ability',
        question: { en: 'Complete the pattern: A, C, F, J, ?', te: 'నమూనాను పూర్తి చేయండి: A, C, F, J, ?' },
        options: [{ en: 'M', te: 'M' }, { en: 'N', te: 'N' }, { en: 'O', te: 'O' }, { en: 'P', te: 'P' }],
        correctIndex: 2,
        explanation: { en: 'Gaps increase: +2 (C), +3 (F), +4 (J), +5 (O).', te: '+2, +3, +4, +5 ప్రకారం O వస్తుంది.' },
      },
      {
        id: 'j24-4',
        section: 'Arithmetic',
        question: { en: 'What is the greatest 4-digit number formed using digits 5, 0, 9, 2?', te: '5, 0, 9, 2 అంకెలతో ఏర్పడే అతి పెద్ద 4-అంకెల సంఖ్య?' },
        options: [{ en: '9520', te: '9520' }, { en: '9502', te: '9502' }, { en: '9250', te: '9250' }, { en: '5920', te: '5920' }],
        correctIndex: 0,
        explanation: { en: 'Arrange digits from largest to smallest: 9, 5, 2, 0 → 9520.', te: 'పెద్ద నుండి చిన్న క్రమంలో అమర్చితే 9520.' },
      },
    ],
  },
  {
    id: 'aissee-prac-1',
    exam: 'AISSEE',
    category: 'practice',
    yearLabel: 'Practice Paper 1',
    title: 'Sainik School (AISSEE) Class 6 Full Pattern Mock Test',
    titleTe: 'సైనిక్ స్కూల్ 6వ తరగతి ప్రాక్టీస్ మాడల్ పేపర్ - 1',
    durationMinutes: 25,
    targetClass: 'Class 6',
    disclaimerNote: 'Original practice paper modeled on the AISSEE Class 6 format (Maths + Reasoning + GK + Language).',
    questions: [
      {
        id: 'ap1-1',
        section: 'Mathematics',
        question: { en: 'Convert 54 km/h into metres per second (m/s).', te: '54 km/h ను m/s లోకి మార్చండి.' },
        options: [{ en: '10 m/s', te: '10 m/s' }, { en: '15 m/s', te: '15 m/s' }, { en: '20 m/s', te: '20 m/s' }, { en: '25 m/s', te: '25 m/s' }],
        correctIndex: 1,
        explanation: { en: '54 × (5/18) = 3 × 5 = 15 m/s.', te: '54 × 5/18 = 15 m/s.' },
      },
      {
        id: 'ap1-2',
        section: 'Mathematics',
        question: { en: 'What is the Roman numeral for 49?', te: '49 కు రోమన్ సంఖ్య రూపం ఏది?' },
        options: [{ en: 'XLIX', te: 'XLIX' }, { en: 'IL', te: 'IL' }, { en: 'XXXXIX', te: 'XXXXIX' }, { en: 'LIX', te: 'LIX' }],
        correctIndex: 0,
        explanation: { en: '40 = XL and 9 = IX → XLIX.', te: '40 = XL, 9 = IX → XLIX.' },
      },
      {
        id: 'ap1-3',
        section: 'Intelligence',
        question: { en: 'If CAT = 24 (3+1+20), then DOG = ?', te: 'CAT = 24 అయితే DOG = ?' },
        options: [{ en: '24', te: '24' }, { en: '26', te: '26' }, { en: '28', te: '28' }, { en: '30', te: '30' }],
        correctIndex: 1,
        explanation: { en: 'D(4) + O(15) + G(7) = 26.', te: 'D(4) + O(15) + G(7) = 26.' },
      },
      {
        id: 'ap1-4',
        section: 'General Knowledge',
        question: { en: 'Which organ purifies blood to remove liquid waste in humans?', te: 'మానవ శరీరంలో రక్తాన్ని శుద్ధి చేసి వ్యర్థాలను వడపోసే అవయవం?' },
        options: [{ en: 'Heart', te: 'గుండె' }, { en: 'Kidneys', te: 'మూత్రపిండాలు' }, { en: 'Lungs', te: 'ఊపిరితిత్తులు' }, { en: 'Stomach', te: 'జీర్ణాశయం' }],
        correctIndex: 1,
        explanation: { en: 'Kidneys filter blood and produce urine.', te: 'మూత్రపిండాలు రక్తాన్ని శుద్ధి చేస్తాయి.' },
      },
      {
        id: 'ap1-5',
        section: 'General Knowledge',
        question: { en: 'Where is the National Defence Academy (NDA) situated?', te: 'నేషనల్ డిఫెన్స్ అకాడమీ (NDA) ఎక్కడ ఉంది?' },
        options: [{ en: 'Dehradun', te: 'డెహ్రాడూన్' }, { en: 'Khadakwasla, Pune', te: 'ఖడక్‌వాస్లా, పూణే' }, { en: 'Hyderabad', te: 'హైదరాబాద్' }, { en: 'Chennai', te: 'చెన్నై' }],
        correctIndex: 1,
        explanation: { en: 'NDA is located at Khadakwasla near Pune, Maharashtra.', te: 'NDA పూణేలోని ఖడక్‌వాస్లాలో ఉంది.' },
      },
    ],
  },
  {
    id: 'aissee-prev-2025',
    exam: 'AISSEE',
    category: 'previous_pattern',
    yearLabel: '2025 Pattern',
    title: 'Sainik School (AISSEE) 2025 Exam-Pattern Model Paper',
    titleTe: 'సైనిక్ స్కూల్ 2025 పరీక్షా సరళి ప్రశ్నాపత్రం',
    durationMinutes: 25,
    targetClass: 'Class 6',
    disclaimerNote: 'Original questions modeled on the 2025 AISSEE exam pattern (not an official scanned board PDF).',
    questions: [
      {
        id: 'a25-1',
        section: 'Mathematics',
        question: { en: 'The supplementary angle of 65° is:', te: '65° కోణానికి సంపూరక కోణం ఎంత?' },
        options: [{ en: '25°', te: '25°' }, { en: '115°', te: '115°' }, { en: '105°', te: '105°' }, { en: '125°', te: '125°' }],
        correctIndex: 1,
        explanation: { en: 'Supplementary angles add up to 180°: 180 − 65 = 115°.', te: 'సంపూరక కోణాల మొత్తం 180°: 180 − 65 = 115°.' },
      },
      {
        id: 'a25-2',
        section: 'Intelligence',
        question: { en: 'Ravi faces North, turns right, walks 10 m, then turns right again. Which direction does he face now?', te: 'రవి ఉత్తరం వైపు చూసి కుడికి తిరిగి మళ్లీ కుడికి తిరిగితే ఏ దిక్కుకు చూస్తాడు?' },
        options: [{ en: 'East', te: 'తూర్పు' }, { en: 'West', te: 'పశ్చిమం' }, { en: 'South', te: 'దక్షిణం' }, { en: 'North', te: 'ఉత్తరం' }],
        correctIndex: 2,
        explanation: { en: 'North → right (East) → right again (South).', te: 'ఉత్తరం → తూర్పు → దక్షిణం.' },
      },
      {
        id: 'a25-3',
        section: 'General Knowledge',
        question: { en: 'Deficiency of Vitamin C causes which disease?', te: 'విటమిన్-C లోపం వల్ల వచ్చే వ్యాధి?' },
        options: [{ en: 'Rickets', te: 'రికెట్స్' }, { en: 'Scurvy', te: 'స్కర్వీ' }, { en: 'Night blindness', te: 'రేచీకటి' }, { en: 'Goitre', te: 'గాయిటర్' }],
        correctIndex: 1,
        explanation: { en: 'Vitamin C deficiency leads to scurvy (bleeding gums).', te: 'విటమిన్-C లోపంతో స్కర్వీ వస్తుంది.' },
      },
      {
        id: 'a25-4',
        section: 'Mathematics',
        question: { en: 'Find the volume of a cube of edge 5 cm.', te: '5 సెం.మీ భుజం గల ఘనం ఘనపరిమాణం ఎంత?' },
        options: [{ en: '25 cu cm', te: '25 ఘ.సెం.మీ' }, { en: '100 cu cm', te: '100 ఘ.సెం.మీ' }, { en: '125 cu cm', te: '125 ఘ.సెం.మీ' }, { en: '150 cu cm', te: '150 ఘ.సెం.మీ' }],
        correctIndex: 2,
        explanation: { en: 'Volume of cube = side³ = 5 × 5 × 5 = 125 cu cm.', te: 'ఘనపరిమాణం = 5³ = 125 ఘ.సెం.మీ.' },
      },
    ],
  },
  {
    id: 'aissee-prev-2024',
    exam: 'AISSEE',
    category: 'previous_pattern',
    yearLabel: '2024 Pattern',
    title: 'Sainik School (AISSEE) 2024 Exam-Pattern Model Paper',
    titleTe: 'సైనిక్ స్కూల్ 2024 పరీక్షా సరళి ప్రశ్నాపత్రం',
    durationMinutes: 25,
    targetClass: 'Class 6',
    disclaimerNote: 'Original questions modeled on the 2024 AISSEE exam pattern (not an official scanned board PDF).',
    questions: [
      {
        id: 'a24-1',
        section: 'General Knowledge',
        question: { en: 'Who was the first Indian to win the Nobel Prize?', te: 'నోబెల్ బహుమతి పొందిన మొదటి భారతీయుడు ఎవరు?' },
        options: [{ en: 'C.V. Raman', te: 'సి.వి. రామన్' }, { en: 'Rabindranath Tagore', te: 'రవీంద్రనాథ్ ఠాగూర్' }, { en: 'H.G. Khorana', te: 'హెచ్.జి. ఖోరానా' }, { en: 'Mother Teresa', te: 'మదర్ తెరెసా' }],
        correctIndex: 1,
        explanation: { en: 'Rabindranath Tagore won the Nobel Prize in Literature in 1913.', te: '1913లో రవీంద్రనాథ్ ఠాగూర్ సాహిత్య నోబెల్ గెలుచుకున్నారు.' },
      },
      {
        id: 'a24-2',
        section: 'Mathematics',
        question: { en: 'What is the temperature of boiling water in Celsius?', te: 'నీరు మరిగే ఉష్ణోగ్రత సెల్సియస్‌లో ఎంత?' },
        options: [{ en: '0°C', te: '0°C' }, { en: '50°C', te: '50°C' }, { en: '100°C', te: '100°C' }, { en: '212°C', te: '212°C' }],
        correctIndex: 2,
        explanation: { en: 'Water boils at 100°C (212°F) at normal atmospheric pressure.', te: 'సాధారణ పీడనం వద్ద నీరు 100°C వద్ద మరుగుతుంది.' },
      },
      {
        id: 'a24-3',
        section: 'Intelligence',
        question: { en: 'Pick the odd one out: Doctor, Nurse, Hospital, Teacher', te: 'భిన్న పదాన్ని గుర్తించండి: డాక్టర్, నర్స్, ఆసుపత్రి, ఉపాధ్యాయుడు' },
        options: [{ en: 'Doctor', te: 'డాక్టర్' }, { en: 'Nurse', te: 'నర్స్' }, { en: 'Hospital', te: 'ఆసుపత్రి' }, { en: 'Teacher', te: 'ఉపాధ్యాయుడు' }],
        correctIndex: 2,
        explanation: { en: 'Doctor, Nurse, and Teacher are people/professions. Hospital is a place/building.', te: 'మిగిలినవి వ్యక్తులు/వృత్తులు; ఆసుపత్రి అనేది ప్రదేశం.' },
      },
      {
        id: 'a24-4',
        section: 'Mathematics',
        question: { en: 'If 8 pens cost ₹96, what is the cost of 5 pens?', te: '8 పెన్నుల ధర ₹96 అయితే 5 పెన్నుల ధర ఎంత?' },
        options: [{ en: '₹50', te: '₹50' }, { en: '₹60', te: '₹60' }, { en: '₹64', te: '₹64' }, { en: '₹72', te: '₹72' }],
        correctIndex: 1,
        explanation: { en: '1 pen = 96 ÷ 8 = ₹12. So 5 pens = 5 × 12 = ₹60.', te: '1 పెన్ను = ₹12. 5 పెన్నులు = ₹60.' },
      },
    ],
  },
];
