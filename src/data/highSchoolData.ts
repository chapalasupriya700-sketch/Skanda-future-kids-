import type { AcademyLevel, SubjectOrCourse, Topic } from './types.ts';
import { RICH_HS_LESSONS } from './richHighSchoolLessons.ts';

function hsPending(
  id: string,
  title: string,
  titleTe: string,
  difficulty: 'Intermediate' | 'Advanced' = 'Intermediate',
  syllabusSource: 'Core Curriculum' | 'Supplementary Enrichment' = 'Core Curriculum',
): Topic {
  return {
    id,
    title,
    titleTe,
    durationMinutes: 30,
    contentStatus: 'syllabus',
    syllabusSource,
    difficulty,
    printableType: 'worksheet',
    summary: {
      en: `Full high-school syllabus unit registered. Print the syllabus, share on WhatsApp, or ask the AI Teacher to teach "${title}" step-by-step in Telugu and English.`,
      te: `ఈ ఉన్నత పాఠశాల సిలబస్ అంశం చేర్చబడింది. సిలబస్ ప్రింట్/WhatsApp షేర్ చేయవచ్చు లేదా AI టీచర్ ద్వారా నేర్చుకోవచ్చు.`,
    },
  };
}

function buildStandardHighSchoolSubjects(
  prefix: string,
  classNum: number,
  topics: {
    telugu: [string, string][];
    hindi: [string, string][];
    english: [string, string][];
    math: [string, string][];
    physics: [string, string][];
    biology: [string, string][];
    social: [string, string][];
    gk: [string, string][];
    comp: [string, string][];
  },
): SubjectOrCourse[] {
  const diff: 'Intermediate' | 'Advanced' = classNum >= 9 ? 'Advanced' : 'Intermediate';
  const wrap = (
    id: string,
    name: string,
    nameTe: string,
    desc: string,
    descTe: string,
    items: [string, string][],
    source: 'Core Curriculum' | 'Supplementary Enrichment' = 'Core Curriculum',
  ): SubjectOrCourse => ({
    id: `${prefix}-${id}`,
    name,
    nameTe,
    shortDesc: desc,
    shortDescTe: descTe,
    modelExamTitle: `Class ${classNum} ${name} Model Paper`,
    chapters: [
      {
        id: `${prefix}-${id}-u1`,
        unitNumber: 1,
        title: `Class ${classNum} ${name} Full Syllabus`,
        titleTe: `${classNum}వ తరగతి ${nameTe} సిలబస్`,
        topics: items.map(([en, te], idx) => hsPending(`${prefix}-${id}-t${idx + 1}`, en, te, diff, source)),
      },
    ],
  });

  return [
    wrap('tel', 'Telugu', 'తెలుగు', 'Poetry, prose, grammar (సంధులు, సమాసాలు, అలంకారాలు) & composition.', 'పద్యాలు, గద్యం, వ్యాకరణం & రచన.', topics.telugu),
    wrap('hin', 'Hindi', 'హిందీ', 'Hindi literature, grammar, comprehension & letter writing.', 'హిందీ పాఠాలు, వ్యాకరణం & లేఖా రచన.', topics.hindi),
    wrap('eng', 'English', 'ఇంగ్లీష్', 'Reading passages, grammar, writing discourses & vocabulary.', 'రీడింగ్, వ్యాకరణం & వ్యాస రచన.', topics.english),
    wrap('mat', 'Mathematics', 'గణితం', 'Number systems, algebra, geometry, mensuration & statistics.', 'సంఖ్యా వ్యవస్థ, బీజగణితం, జ్యామితి & సాంఖ్యకశాస్త్రం.', topics.math),
    wrap('phy', 'Physical Science', 'భౌతిక రసాయన శాస్త్రం', 'Motion, force, light, electricity, acids/bases & atomic structure.', 'గమనం, బలం, కాంతి, విద్యుత్ & రసాయనశాస్త్రం.', topics.physics),
    wrap('bio', 'Biological Science', 'జీవ శాస్త్రం', 'Cells, human systems, nutrition, ecosystems & genetics.', 'కణం, శరీర వ్యవస్థలు, పోషణ & పర్యావరణం.', topics.biology),
    wrap('soc', 'Social Studies', 'సాంఘిక శాస్త్రం', 'History, geography, civics, constitution & economics.', 'చరిత్ర, భూగోళం, పౌరశాస్త్రం & ఆర్థికశాస్త్రం.', topics.social),
    wrap('gk', 'General Knowledge', 'సాధారణ జ్ఞానం', 'Current affairs, science awards, national & world awareness.', 'సమకాలీన విషయాలు & శాస్త్ర విజ్ఞానం.', topics.gk, 'Supplementary Enrichment'),
    wrap('cmp', 'Computer Education', 'కంప్యూటర్ విద్య', 'Programming foundations, spreadsheets, web & cyber safety.', 'ప్రోగ్రామింగ్, వెబ్ & సైబర్ భద్రత.', topics.comp, 'Supplementary Enrichment'),
  ];
}

const class6Subjects = buildStandardHighSchoolSubjects('c6', 6, {
  telugu: [['Telugu Prose & Moral Poems (పద్యాలు)', 'తెలుగు గద్యం మరియు నీతి పద్యాలు'], ['Varna Mala, Sandhi Intro & Letter Writing', 'సంధుల పరిచయం మరియు లేఖా రచన']],
  hindi: [['Basic Hindi Sentences & Vocabulary', 'ప్రాథమిక హిందీ వాక్యాలు'], ['Reading Short Stories in Hindi', 'హిందీ చిన్న కథలు']],
  english: [['Parts of Speech & Paragraph Writing', 'భాషా భాగాలు మరియు పేరా రచన'], ['Active Reading & Diary Entry', 'అవగాహన పఠనం మరియు డైరీ']],
  math: [['Knowing Our Numbers & Integers', 'సంఖ్యలు మరియు పూర్ణ సంఖ్యలు'], ['Basic Geometry, Perimeter & Area', 'ప్రాథమిక జ్యామితి, చుట్టుకొలత & వైశాల్యం'], ['Ratio & Proportion Basics', 'నిష్పత్తి మరియు అనుపాతం']],
  physics: [['Playing with Magnets & Light Shadows', 'అయస్కాంతాలు మరియు కాంతి నీడలు'], ['Simple Circuits & Materials Around Us', 'సరళ సర్క్యూట్లు మరియు పదార్థాలు']],
  biology: [['Our Food & Components of Nutrition', 'ఆహారం మరియు పోషక పదార్థాలు'], ['Habitats, Plants & Living Organisms', 'ఆవాసాలు మరియు మొక్కల నిర్మాణం']],
  social: [['Globe, Maps & Reading Coordinates', 'గ్లోబ్ మరియు పటాల అధ్యయనం'], ['Early Civilizations & Local Governance', 'ప్రాచీన నాగరికతలు మరియు స్థానిక సంస్థలు']],
  gk: [['Famous Indian Scientists & Discoveries', 'భారత శాస్త్రవేత్తలు మరియు ఆవిష్కరణలు']],
  comp: [['Flowcharts, Logic & Scratch Projects', 'ఫ్లోచార్ట్ మరియు స్క్రాచ్ కోడింగ్']],
});

const class7Subjects = buildStandardHighSchoolSubjects('c7', 7, {
  telugu: [['Classical Poems & Sataka Values', 'శతక పద్యాలు మరియు విలువలు'], ['Samasalu Intro & Essay Writing', 'సమాసాల పరిచయం మరియు వ్యాసాలు']],
  hindi: [['Tenses & Everyday Hindi Grammar', 'హిందీ కాలాలు మరియు వ్యాకరణం'], ['Hindi Poetry & Comprehension', 'హిందీ పద్యాలు']],
  english: [['Tenses, Clauses & Active/Passive Intro', 'కాలాలు మరియు యాక్టివ్/పాసివ్ వాయిస్'], ['Formal Letter & Story Writing', 'అధికారిక లేఖ మరియు కథా రచన']],
  math: [['Integers, Fractions & Decimals', 'పూర్ణ సంఖ్యలు, భిన్నాలు & దశాంశాలు'], ['Simple Equations & Triangles', 'సరళ సమీకరణాలు మరియు త్రిభుజాలు'], ['Algebraic Expressions & Exponents', 'బీజీయ సమాసాలు మరియు ఘాతాంకాలు']],
  physics: [['Heat, Temperature & Motion Time', 'ఉష్ణం, ఉష్ణోగ్రత మరియు గమనం'], ['Acids, Bases, Salts & Reflection of Light', 'ఆమ్లాలు, క్షారాలు, లవణాలు & కాంతి']],
  biology: [['Nutrition in Plants & Animals', 'మొక్కలు, జంతువులలో పోషణ'], ['Respiration & Circulation in Organisms', 'శ్వాసక్రియ మరియు రక్త ప్రసరణ']],
  social: [['Medieval India & Mughals/Kakatiyas', 'మధ్యయుగ భారతదేశం మరియు కాకతీయులు'], ['Weather, Climate & Democracy', 'వాతావరణం మరియు ప్రజాస్వామ్యం']],
  gk: [['World Continents, Currencies & Sports', 'ఖండాలు, కరెన్సీలు మరియు క్రీడలు']],
  comp: [['HTML Basics & Creating First Web Page', 'HTML ప్రాథమిక అంశాలు']],
});

const class8Subjects = buildStandardHighSchoolSubjects('c8', 8, {
  telugu: [['Modern Telugu Literature & Alankaras', 'ఆధునిక తెలుగు సాహిత్యం & అలంకారాలు'], ['Sandhulu, Samasalu & Editorial Essays', 'సంధులు, సమాసాలు & వ్యాస రచన']],
  hindi: [['Upasarg, Pratyay & Sandhi in Hindi', 'ఉపసర్గ, ప్రత్యయ మరియు సంధి'], ['Essays & Letter Writing in Hindi', 'హిందీ వ్యాసాలు & లేఖలు']],
  english: [['Reported Speech & Conditionals', 'రిపోర్టెడ్ స్పీచ్ & కండిషనల్స్'], ['Speech Writing & Comprehension', 'ప్రసంగ రచన & అవగాహన']],
  math: [['Rational Numbers & Linear Equations', 'అకరణీయ సంఖ్యలు & రేఖీయ సమీకరణాలు'], ['Squares, Cubes & Factorisation', 'వర్గాలు, ఘనాలు & కారణాంక విభజన'], ['Mensuration & Data Handling', 'క్షేత్రమితి & దత్తాంశ నిర్వహణ']],
  physics: [['Force, Pressure, Friction & Sound', 'బలం, పీడనం, ఘర్షణ & ధ్వని'], ['Metals, Non-Metals & Synthetic Fibres', 'లోహాలు, అలోహాలు & కృత్రిమ దారాలు']],
  biology: [['Cell Structure & Microorganisms', 'కణ నిర్మాణం & సూక్ష్మజీవులు'], ['Biodiversity, Conservation & Adolescence', 'జీవవైవిధ్యం & కౌమారదశ']],
  social: [['Indian Freedom Movement & Parliament', 'స్వాతంత్ర్యోద్యమం & పార్లమెంటు'], ['Resources, Agriculture & Industries', 'వనరులు, వ్యవసాయం & పరిశ్రమలు']],
  gk: [['Constitution, UN & Space Exploration', 'రాజ్యాంగం, ఐక్యరాజ్యసమితి & అంతరిక్షం']],
  comp: [['CSS Styling & Python Introduction', 'CSS మరియు Python పరిచయం']],
});

const class9Subjects = buildStandardHighSchoolSubjects('c9', 9, {
  telugu: [['Classic Telugu Kavya & Grammar', 'ప్రాచీన తెలుగు కావ్యాలు & వ్యాకరణం'], ['Vyakarana Practice & Formal Essays', 'వ్యాకరణ అభ్యాసం & వ్యాస రచన']],
  hindi: [['Hindi Literature & Board Grammar Prep', 'హిందీ సాహిత్యం & వ్యాకరణం']],
  english: [['Advanced Grammar, Editing & Debates', 'ఉన్నత వ్యాకరణం & డిబేట్'], ['Critical Reading & Report Writing', 'విమర్శనాత్మక పఠనం & నివేదిక']],
  math: [['Real Numbers & Polynomials', 'వాస్తవ సంఖ్యలు & బహుపదులు'], ['Coordinate Geometry & Circles', 'నిరూపక జ్యామితి & వృత్తాలు'], ['Linear Equations in Two Variables & Stats', 'రెండు చరరాశుల రేఖీయ సమీకరణాలు']],
  physics: [['Motion, Laws of Motion & Gravitation', 'గమన నియమాలు & గురుత్వాకర్షణ'], ['Atoms, Molecules & Work-Energy', 'పరమాణువులు, అణువులు & పని-శక్తి']],
  biology: [['Tissues, Animal Diversity & Sense Organs', 'కణజాలాలు & జ్ఞానేంద్రియాలు'], ['Biogeochemical Cycles & Soil Science', 'జీవ-భూ రసాయన చక్రాలు']],
  social: [['French & Industrial Revolutions', 'ఫ్రెంచ్ & పారిశ్రామిక విప్లవాలు'], ['Atmosphere, Biosphere & Human Rights', 'వాతావరణం & మానవ హక్కులు']],
  gk: [['Indian Economy, Banking & Innovation', 'భారత ఆర్థిక వ్యవస్థ & ఆవిష్కరణలు']],
  comp: [['JavaScript Logic & Python Loops/Functions', 'JavaScript & Python ఫంక్షన్స్']],
});

const class10Subjects = buildStandardHighSchoolSubjects('c10', 10, {
  telugu: [['SSC Board Poetry, Prose & Annotations', '10వ తరగతి పద్యాలు, గద్యం & సందర్భ సహిత వ్యాఖ్యలు'], ['Full Grammar: Sandhi, Samasa, Chandas, Alankara', 'సంపూర్ణ వ్యాకరణం: సంధులు, సమాసాలు, ఛందస్సు']],
  hindi: [['SSC Board Hindi Prose, Poetry & Grammar', '10వ తరగతి హిందీ పూర్తి సిలబస్']],
  english: [['Board Grammar, Discourses & Comprehension', '10వ తరగతి ఇంగ్లీష్ వ్యాకరణం & డిస్కోర్సెస్'], ['Essays, Letters, Invitations & Bio-Sketches', 'వ్యాసాలు, లేఖలు & జీవనచిత్రాలు']],
  math: [['Real Numbers, Sets, Polynomials & Quadratics', 'వాస్తవ సంఖ్యలు, సమితులు, వర్గ సమీకరణాలు'], ['Trigonometry & Applications', 'త్రికోణమితి మరియు అనువర్తనాలు'], ['Coordinate Geometry, Mensuration & Probability', 'నిరూపక జ్యామితి, క్షేత్రమితి & సంభావ్యత']],
  physics: [['Reflection & Refraction of Light (Curved Mirrors/Lenses)', 'గోళాకార దర్పణాలు & కటకాల కాంతి పరావర్తనం'], ['Chemical Bonding, Carbon Compounds & Metallurgy', 'రసాయన బంధం, కార్బన్ సమ్మేళనాలు & లోహ సంగ్రహణం']],
  biology: [['Nutrition, Respiration, Transportation & Excretion', 'పోషణ, శ్వాసక్రియ, రవాణా & విసర్జన'], ['Control/Coordination, Reproduction & Heredity', 'నియంత్రణ, ప్రత్యుత్పత్తి & అనువంశికత']],
  social: [['India: Relief Features, Climate & Rivers', 'భారతదేశం: భూస్వరూపాలు, వాతావరణం & నదులు'], ['World Wars, Indian Constitution & Development', 'ప్రపంచ యుద్ధాలు, రాజ్యాంగం & అభివృద్ధి']],
  gk: [['Career Paths, Exams & Science Awareness', 'కెరీర్ మార్గాలు & సైన్స్ అవగాహన']],
  comp: [['Full-Stack Web Basics, Python & AI Ethics', 'వెబ్, Python & AI నైతికత']],
});

// Insert a complete interactive Class 10 Board Physics lesson on Ohm's Law & Circuits!
const c10Physics = class10Subjects.find((s) => s.id === 'c10-phy');
if (c10Physics) {
  c10Physics.chapters.unshift({
    id: 'c10-phy-u0',
    unitNumber: 0,
    title: 'Electric Current & Ohm’s Law (Board Core)',
    titleTe: 'విద్యుత్ ప్రవాహం & ఓమ్ నియమం',
    topics: [
      {
        id: 'c10-phy-ohm',
        title: 'Ohm’s Law (V = I × R) & Series/Parallel Circuits',
        titleTe: 'ఓమ్ నియమం (V = I × R) & శ్రేణి/సమాంతర సర్క్యూట్లు',
        durationMinutes: 35,
        contentStatus: 'complete',
        syllabusSource: 'Core Curriculum',
        difficulty: 'Advanced',
        printableType: 'lesson',
        lesson: {
          objectives: [
            { en: 'State and apply Ohm’s Law (V = I × R) with correct SI units.', te: 'ఓమ్ నియమం (V = I × R) మరియు SI ప్రమాణాలను అన్వయించడం.' },
            { en: 'Contrast equivalent resistance in Series vs Parallel connections.', te: 'శ్రేణి మరియు సమాంతర కలయికలో నిరోధం తేడాను అర్థం చేసుకోవడం.' },
          ],
          introduction: {
            en: 'Electric current flows through a metallic conductor in direct proportion to the potential difference across its ends — at constant temperature! This foundational relationship is Ohm’s Law.',
            te: 'స్థిర ఉష్ణోగ్రత వద్ద వాహకం గుండా ప్రవహించే విద్యుత్ ప్రవాహం (I), దాని చివరల మధ్య పొటెన్షియల్ తేడాకు (V) అనులోమానుపాతంలో ఉంటుంది.',
          },
          visual: {
            kind: 'svg-circuit-sim',
            caption: { en: 'Interactive Circuit Lab: Toggle Switch, Series vs Parallel, and test a disconnected bulb branch safely!', te: 'ఇంటరాక్టివ్ సర్క్యూట్ ల్యాబ్: శ్రేణి, సమాంతర కలయికలను పరీక్షించండి.' },
          },
          steps: [
            { heading: { en: '1. Ohm’s Law Formula & SI Units', te: '1. ఓమ్ నియమం సూత్రం' }, body: { en: 'V = I × R, where V = Voltage (Volts, V), I = Current (Amperes, A), and R = Resistance (Ohms, Ω).', te: 'V = I × R. వోల్టేజ్ (V), కరెంట్ (A), నిరోధం (Ω).' } },
            { heading: { en: '2. Series vs Parallel Resistors', te: '2. శ్రేణి మరియు సమాంతర నిరోధాలు' }, body: { en: 'Series: R_total = R1 + R2 (same current everywhere). Parallel: 1/R_total = 1/R1 + 1/R2 (same voltage across each branch).', te: 'శ్రేణిలో R = R1 + R2. సమాంతరంలో 1/R = 1/R1 + 1/R2.' } },
          ],
          realLifeExamples: [
            { en: 'Example: If V = 12V and R = 4Ω, then current I = V / R = 12 / 4 = 3 A.', te: 'ఉదా: V = 12V, R = 4Ω అయితే I = 12 / 4 = 3 ఆంపియర్లు.' },
          ],
          activity: {
            title: { en: 'Safe Virtual Circuit Calculation Sheet', te: 'వర్చువల్ సర్క్యూట్ లెక్కల అభ్యాసం' },
            adultSupervisionRequired: false,
            supervisionLabel: 'Simulator & notebook only',
            materials: ['Notebook', 'Pen', 'Virtual Circuit Lab above'],
            howToIntroduce: { en: 'Test both Series and Parallel modes in the simulator, then calculate I for 3 resistor values.', te: 'సిమ్యులేటర్‌లో రెండు కలయికలను చూసి 3 లెక్కలు సాధించండి.' },
            childParticipation: { en: 'Compute current when R = 2Ω, 4Ω, 6Ω at constant 12V battery.', te: '12V వద్ద R = 2, 4, 6 ఓమ్స్ అయితే I విలువలు లెక్కించండి.' },
            whatChildLearns: { en: 'Inverse relationship between resistance and current.', te: 'నిరోధం పెరిగితే విద్యుత్ ప్రవాహం తగ్గుతుందని తెలుసుకుంటారు.' },
            parentGuidance: { en: 'Never perform experiments using household 230V mains.', te: 'ఎప్పుడూ ఇంటి 230V విద్యుత్‌తో ప్రయోగాలు చేయకూడదు.' },
          },
          thinkPrompt: { en: 'Why are household appliances connected in parallel instead of series?', te: 'ఇంట్లోని విద్యుత్ పరికరాలను సమాంతరంగానే ఎందుకు కలుపుతారు?' },
          fillBlanks: [{ id: 'c10-f1', sentence: { en: 'The SI unit of electrical resistance is the ___.', te: 'విద్యుత్ నిరోధం యొక్క SI ప్రమాణం ___.' }, answer: 'ohm' }],
          matchPairs: [
            { id: 'c10m1', left: 'Voltage (V)', right: 'Volt' },
            { id: 'c10m2', left: 'Current (I)', right: 'Ampere' },
            { id: 'c10m3', left: 'Resistance (R)', right: 'Ohm (Ω)' },
          ],
          writtenQuestions: [{ id: 'c10-w1', type: 'short', question: { en: 'Calculate the current through a 6Ω resistor connected to an 18V battery.', te: '18V బ్యాటరీకి 6Ω నిరోధం కలిపితే ప్రవహించే కరెంట్ ఎంత?' }, sampleAnswer: { en: 'I = V / R = 18 / 6 = 3 A.', te: 'I = V / R = 18 / 6 = 3 A.' } }],
          quiz: [
            { id: 'c10-q1', question: { en: 'If Voltage = 10V and Resistance = 5Ω, what is Current (I)?', te: 'V = 10V, R = 5Ω అయితే I ఎంత?' }, options: [{ en: '2 A', te: '2 A' }, { en: '5 A', te: '5 A' }, { en: '15 A', te: '15 A' }, { en: '50 A', te: '50 A' }], correctIndex: 0, explanation: { en: 'By Ohm’s Law, I = V / R = 10 / 5 = 2 A.', te: 'I = 10 / 5 = 2 A.' } },
          ],
          revisionNotes: [
            { en: 'Ohm’s Law: V = I × R, I = V/R, R = V/I.', te: 'ఓమ్ నియమం: V = I × R.' },
            { en: 'Series adds resistance; Parallel reduces total resistance.', te: 'శ్రేణిలో నిరోధం పెరుగుతుంది; సమాంతరంలో తగ్గుతుంది.' },
          ],
          safetyNote: {
            en: 'Conceptual & virtual simulator study only. Never touch household mains wiring or exposed sockets.',
            te: 'కేవలం సైన్స్ అవగాహన & వర్చువల్ సిమ్యులేటర్ మాత్రమే. ఇంటి విద్యుత్ వైర్లను తాకకూడదు.',
          },
        },
      },
    ],
  });
}

// Inject all rich picture-backed bilingual lessons for Classes 6, 8, and 10!
function injectRichLessons(subjects: SubjectOrCourse[], classKey: string) {
  const entries = RICH_HS_LESSONS[classKey] || [];
  for (const entry of entries) {
    const target = subjects.find((s) => s.id === entry.subjectId);
    if (target) {
      target.chapters.unshift({
        id: `${entry.topic.id}-unit`,
        unitNumber: 0,
        title: entry.unitTitle,
        titleTe: entry.unitTitleTe,
        topics: [entry.topic],
      });
    }
  }
}

injectRichLessons(class6Subjects, 'c6');
injectRichLessons(class8Subjects, 'c8');
injectRichLessons(class10Subjects, 'c10');

export const highSchoolLevels: AcademyLevel[] = [
  { id: 'class-6', name: 'Class 6', nameTe: '6వ తరగతి', subtitle: 'Middle school transition — Telugu, Hindi, Maths, Science & Social', subjects: class6Subjects },
  { id: 'class-7', name: 'Class 7', nameTe: '7వ తరగతి', subtitle: 'Equations, acids/bases, history & HTML intro', subjects: class7Subjects },
  { id: 'class-8', name: 'Class 8', nameTe: '8వ తరగతి', subtitle: 'Linear equations, force, cell biology & Python basics', subjects: class8Subjects },
  { id: 'class-9', name: 'Class 9', nameTe: '9వ తరగతి', subtitle: 'Board foundation — laws of motion, polynomials & tissues', subjects: class9Subjects },
  { id: 'class-10', name: 'Class 10', nameTe: '10వ తరగతి (SSC)', subtitle: 'Full board syllabus — Trigonometry, Ohm’s Law, Biology & Social', subjects: class10Subjects },
];
