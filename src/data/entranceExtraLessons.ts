import type { BilingualText, Topic } from './types.ts';

export interface EntranceActivityQuestion {
  id: string;
  exam: 'JNVST & AISSEE' | 'JNVST' | 'AISSEE';
  subject: string;
  subjectTe: string;
  image: string;
  imageAlt: string;
  title: BilingualText;
  materials: string;
  scenario: BilingualText;
  taskSteps: BilingualText[];
  question: BilingualText;
  solution: BilingualText;
  examTip: BilingualText;
}

export const ENTRANCE_EXTRA_LESSONS: Topic[] = [
  {
    id: 'ent-lang-comp',
    title: 'Language Mastery: Unseen Passages, Grammar & Vocabulary',
    titleTe: 'భాషా నైపుణ్యం: అపరిచిత పేరాగ్రాఫ్‌లు, వ్యాకరణం & పదజాలం',
    durationMinutes: 25,
    contentStatus: 'complete',
    syllabusSource: 'Core Curriculum',
    difficulty: 'Intermediate',
    printableType: 'lesson',
    lesson: {
      objectives: [
        { en: 'Find main ideas, facts, and hidden clues inside unseen reading passages accurately.', te: 'అపరిచిత పేరాగ్రాఫ్‌లో ముఖ్య భావం, వాస్తవాలు & అర్థాలను సరిగ్గా గుర్తించడం.' },
        { en: 'Master high-frequency synonyms, antonyms, articles, prepositions, and tenses for JNVST & AISSEE.', te: 'పర్యాయపదాలు, వ్యతిరేక పదాలు, ఆర్టికల్స్, విభక్తులు & కాలాలను సాధించడం.' },
      ],
      introduction: {
        en: 'Language carries 25/100 marks in Navodaya Class 6, 50/300 marks in Sainik Class 6, and 30/100 marks (English + Hindi) in Navodaya Class 9! Calm, careful reading wins easy full marks.',
        te: 'నవోదయ 6వ తరగతిలో భాషా విభాగానికి 25 మార్కులు, సైనిక్‌లో 50 మార్కులు ఉంటాయి! జాగ్రత్తగా చదివితే పూర్తి మార్కులు సులభంగా పొందవచ్చు.',
      },
      visual: {
        kind: 'image-languages',
        caption: {
          en: 'Read the questions FIRST, then scan the passage line-by-line and underline matching keywords.',
          te: 'ముందుగా ప్రశ్నలు చదివి, ఆ తర్వాత పేరాగ్రాఫ్‌లో ముఖ్య పదాలను అండర్‌లైన్ చేయండి.',
        },
        labels: ['Read Qs First', 'Underline Keywords', 'Synonyms / Antonyms', 'Grammar Check'],
      },
      steps: [
        {
          heading: { en: '1. Worked Example — Mini Unseen Passage', te: '1. ఉదాహరణ — చిన్న పేరాగ్రాఫ్ విశ్లేషణ' },
          body: {
            en: 'Passage: "Ananya planted a neem sapling behind her school on Van Mahotsav. Every morning she watered it before assembly. Two years later, the sapling grew into a shady tree where sparrows built their nests." → Main idea: Consistent care helps nature grow.',
            te: 'అనన్య వన మహోత్సవంలో నాటిన వేప మొక్కకు ప్రతిరోజూ నీరు పోయడంతో రెండు ఏళ్లకు అది నీడనిచ్చే చెట్టుగా పెరిగి పిచ్చుకలకు ఆవాసమైంది. ముఖ్య భావం: క్రమమైన సంరక్షణతో ప్రకృతి ఎదుగుతుంది.',
          },
          bullets: [
            { en: 'Fact question: When did Ananya water the plant? → Every morning before assembly.', te: 'వాస్తవ ప్రశ్న: ఎప్పుడు నీరు పోసింది? → ప్రతి ఉదయం అసెంబ్లీకి ముందు.' },
            { en: 'Vocabulary: Synonym of "sapling" → young tree. Opposite of "behind" → in front of.', te: 'పదజాలం: sapling = చిన్న మొక్క. behind వ్యతిరేకం = ముందు.' },
          ],
        },
        {
          heading: { en: '2. High-Frequency Grammar Rules', te: '2. ముఖ్య వ్యాకరణ నియమాలు' },
          body: {
            en: 'Remember Articles (a/an/the by SOUND, e.g., an hour, a university), Prepositions (in/on/at for time & place), and Subject–Verb Agreement (singular subject takes singular verb: "She plays", "They play").',
            te: 'ఆర్టికల్స్ శబ్దం ఆధారంగా వాడాలి (an hour, a university). ఏకవచన కర్తకు ఏకవచన క్రియ వస్తుంది.',
          },
        },
      ],
      realLifeExamples: [
        { en: 'Reading one short newspaper story daily and summarizing it in 2 sentences builds instant JNVST passage speed.', te: 'ప్రతిరోజూ వార్తాపత్రికలో ఒక చిన్న కథ చదివి 2 వాక్యాల్లో చెప్పడం వల్ల పరీక్షా వేగం పెరుగుతుంది.' },
      ],
      activity: {
        title: { en: 'Passage Detective Activity', te: 'పేరాగ్రాఫ్ డిటెక్టివ్ కార్యాచరణ' },
        adultSupervisionRequired: false,
        supervisionLabel: 'Reading & pencil',
        materials: ['Short storybook paragraph', 'Pencil', 'Notebook'],
        howToIntroduce: { en: 'Pick any 5-line paragraph and circle 3 nouns, 2 verbs, and 1 adjective.', te: 'ఏదైనా 5 వరుసల పేరా ఎంచుకుని 3 నామవాచకాలు, 2 క్రియలు, 1 విశేషణం గుర్తించండి.' },
        childParticipation: { en: 'Write 1 "Why" question and 1 opposite-word question from the same paragraph.', te: 'అదే పేరా నుండి 1 "ఎందుకు" ప్రశ్న మరియు 1 వ్యతిరేక పద ప్రశ్న రాయండి.' },
        whatChildLearns: { en: 'How exam paper setters turn passages into MCQs.', te: 'పేరాగ్రాఫ్‌ల నుండి ప్రశ్నలు ఎలా తయారు చేస్తారో అర్థమవుతుంది.' },
        parentGuidance: { en: 'Ask your child to read aloud calmly once and answer without peeking.', te: 'ఒకసారి గట్టిగా చదివించి, చూడకుండా జవాబు చెప్పమని ప్రోత్సహించండి.' },
      },
      thinkPrompt: { en: 'Why do we write "an honest boy" instead of "a honest boy"?', te: '"a honest boy" బదులు "an honest boy" అని ఎందుకు రాస్తాము?' },
      fillBlanks: [
        { id: 'entlf1', sentence: { en: 'He waited for ___ hour outside the school gate.', te: 'అతను పాఠశాల గేటు బయట ___ గంట వేచి ఉన్నాడు.' }, answer: 'an' },
        { id: 'entlf2', sentence: { en: 'The opposite (antonym) of "ANCIENT" is ___.', te: '"ANCIENT" (ప్రాచీన) కు వ్యతిరేక పదం ___.' }, answer: 'modern' },
      ],
      matchPairs: [
        { id: 'entlm1', left: 'an honest / an hour', right: 'Silent h (vowel sound)' },
        { id: 'entlm2', left: 'a university', right: 'Starts with "yu" sound' },
        { id: 'entlm3', left: 'Synonym of Brave', right: 'Courageous' },
      ],
      writtenQuestions: [
        {
          id: 'entlw1',
          type: 'short',
          question: { en: 'Activity-Based Q: Read "The diligent ant saved grain all summer while the grasshopper sang." What moral does this sentence teach?', te: 'కార్యాచరణ ప్రశ్న: ఈ వాక్యం నుండి మీరు నేర్చుకున్న నీతి ఏమిటి?' },
          sampleAnswer: { en: 'Hard work and planning ahead protect us in difficult times.', te: 'కష్టపడి పనిచేయడం మరియు ముందుగానే ప్లాన్ చేసుకోవడం కష్ట సమయాల్లో కాపాడుతుంది.' },
        },
      ],
      quiz: [
        {
          id: 'entlq1',
          question: { en: 'Choose the correct article: "Rina is ___ honest student."', te: 'సరైన ఆర్టికల్: "Rina is ___ honest student."' },
          options: [{ en: 'a', te: 'a' }, { en: 'an', te: 'an' }, { en: 'the', te: 'the' }, { en: 'no article', te: 'లేకుండా' }],
          correctIndex: 1,
          explanation: { en: '"h" is silent in honest, so it begins with a vowel sound ("o") → an honest.', te: 'honest లో "h" ఉచ్చరించబడదు కాబట్టి "an" వాడాలి.' },
        },
        {
          id: 'entlq2',
          question: { en: 'Which word is a SYNONYM of "diligent"?', te: '"diligent" కు సమానార్థక పదం ఏది?' },
          options: [{ en: 'Lazy', te: 'సోమరి' }, { en: 'Hard-working', te: 'కష్టపడే' }, { en: 'Angry', te: 'కోపమైన' }, { en: 'Careless', te: 'అజాగ్రత్త' }],
          correctIndex: 1,
          explanation: { en: 'Diligent means showing steady, careful, hard-working effort.', te: 'Diligent అంటే శ్రద్ధగా కష్టపడి పనిచేసే.' },
        },
      ],
      revisionNotes: [
        { en: 'Articles depend on SOUND (an hour, an M.P., a European city).', te: 'ఆర్టికల్స్ అక్షరం మీద కాదు శబ్దం మీద ఆధారపడతాయి.' },
        { en: 'Always double-check whether a question asks for Synonym (similar) or Antonym (opposite)!', te: 'సమానార్థకం అడిగారా లేక వ్యతిరేకం అడిగారా జాగ్రత్తగా చదవండి.' },
      ],
    },
  },
  {
    id: 'ent-sci-c9',
    title: 'Class 9 Entrance Science: Force, Pressure, Light, Sound & Cell',
    titleTe: '9వ తరగతి సైన్స్: బలం, పీడనం, కాంతి, ధ్వని & కణం',
    durationMinutes: 30,
    contentStatus: 'complete',
    syllabusSource: 'Core Curriculum',
    difficulty: 'Advanced',
    printableType: 'lesson',
    lesson: {
      objectives: [
        { en: 'Apply Force & Pressure (P = F/A), Reflection law (∠i = ∠r), and Sound frequency concepts.', te: 'బలం–పీడనం (P = F/A), పరావర్తన సూత్రం & ధ్వని పౌనఃపున్యం అర్థం చేసుకోవడం.' },
        { en: 'Distinguish Plant vs Animal Cells and useful vs harmful Microorganisms.', te: 'మొక్క–జంతు కణాల తేడాలు మరియు సూక్ష్మజీవుల పాత్ర తెలుసుకోవడం.' },
      ],
      introduction: {
        en: 'General Science carries 35/100 marks in Navodaya Class 9 and 50/400 marks in Sainik Class 9! Visual concepts and everyday science experiments make scoring easy.',
        te: 'నవోదయ 9వ తరగతిలో సైన్స్‌కు 35 మార్కులు, సైనిక్‌లో 50 మార్కులు ఉంటాయి! చిన్న ప్రయోగాల ద్వారా ఈ సూత్రాలు చాలా సులభంగా గుర్తుంటాయి.',
      },
      visual: {
        kind: 'image-light-prism',
        caption: {
          en: 'Light travels straight, reflects cleanly (∠i = ∠r), and splits into 7 rainbow colours (VIBGYOR) through a prism.',
          te: 'కాంతి సరళరేఖలో ప్రయాణిస్తుంది, పరావర్తనం చెందుతుంది & పట్టకం ద్వారా 7 రంగులుగా (VIBGYOR) విడిపోతుంది.',
        },
        labels: ['Pressure P = F/A', '∠i = ∠r', 'Sound needs medium', 'Cell = Unit of Life'],
      },
      steps: [
        {
          heading: { en: '1. Force, Friction & Pressure', te: '1. బలం, ఘర్షణ & పీడనం' },
          body: {
            en: 'Pressure = Force ÷ Area (unit: Pascal, Pa). Smaller area = greater pressure (sharp knife cuts easily!). Wide school bag straps spread weight over larger area to reduce shoulder pressure.',
            te: 'పీడనం = బలం ÷ వైశాల్యం. వైశాల్యం తగ్గితే పీడనం పెరుగుతుంది (పదునైన కత్తి). స్కూల్ బ్యాగ్ పట్టీలు వెడల్పుగా ఉంటే భుజాలపై పీడనం తగ్గుతుంది.',
          },
        },
        {
          heading: { en: '2. Light, Sound & Cell Fundamentals', te: '2. కాంతి, ధ్వని & కణ ప్రాథమికాలు' },
          body: {
            en: 'Sound needs a medium (solid, liquid, gas) — it CANNOT travel in vacuum! Audible human range: 20 Hz to 20,000 Hz. Plant cells have a rigid cell wall & chloroplasts; animal cells do not.',
            te: 'ధ్వని శూన్యంలో ప్రయాణించలేదు. మానవ శ్రవణ పరిధి: 20 Hz – 20,000 Hz. మొక్క కణాలకు కణకవచం & హరితరేణువులు ఉంటాయి.',
          },
        },
      ],
      realLifeExamples: [
        { en: 'Astronauts on the Moon use radios to talk because there is no air medium for sound waves!', te: 'చంద్రునిపై గాలి లేదు కాబట్టి వ్యోమగాములు రేడియోల ద్వారా మాట్లాడుకుంటారు.' },
      ],
      activity: {
        title: { en: 'Sharp vs Flat Pressure Lab (Safe Home Test)', te: 'పీడనం ప్రయోగం (సురక్షిత గృహ కార్యాచరణ)' },
        adultSupervisionRequired: false,
        supervisionLabel: 'Pencil & clay',
        materials: ['Soft clay or dough', 'Blunt pencil end', 'Sharpened pencil tip (gently)'],
        howToIntroduce: { en: 'Press the blunt eraser end gently into clay, then press the tip with the same small push.', te: 'రబ్బర్ వైపు మరియు మొన వైపు ఒకే బలంతో క్లేపై మెల్లగా నొక్కి లోతును గమనించండి.' },
        childParticipation: { en: 'Compare the depth of both marks and explain using P = F/A.', te: 'రెండు గుర్తుల లోతును పోల్చి P = F/A సూత్రంతో వివరించండి.' },
        whatChildLearns: { en: 'Why smaller contact area creates much higher pressure for the same force.', te: 'వైశాల్యం తగ్గితే పీడనం ఎలా పెరుగుతుందో ప్రత్యక్షంగా తెలుస్తుంది.' },
        parentGuidance: { en: 'Keep pencil pressure gentle and never poke hands or hard surfaces.', te: 'మెల్లగా క్లేపై మాత్రమే ప్రయత్నించమని చెప్పండి.' },
      },
      thinkPrompt: { en: 'Why do camels walk comfortably on desert sand without sinking deeply?', te: 'ఒంటెలు ఎడారి ఇసుకలో దిగబడకుండా సులభంగా ఎలా నడవగలవు?' },
      fillBlanks: [
        { id: 'entsf1', sentence: { en: 'The SI unit of pressure is ___.', te: 'పీడనం యొక్క SI ప్రమాణం ___.' }, answer: 'Pascal' },
        { id: 'entsf2', sentence: { en: 'Human audible sound frequency ranges from 20 Hz to ___ Hz.', te: 'మానవుడు వినగల ధ్వని పరిధి 20 Hz నుండి ___ Hz వరకు.' }, answer: '20000' },
      ],
      matchPairs: [
        { id: 'entsm1', left: 'Powerhouse of the cell', right: 'Mitochondria' },
        { id: 'entsm2', left: 'Lactobacillus bacteria', right: 'Turns milk to curd' },
        { id: 'entsm3', left: 'SI Unit of Force', right: 'Newton (N)' },
      ],
      writtenQuestions: [
        {
          id: 'entsw1',
          type: 'short',
          question: { en: 'Activity-Based Q: Calculate the pressure if a 50 N box rests on an area of 2 m².', te: 'కార్యాచరణ ప్రశ్న: 50 N బలం 2 m² వైశాల్యంపై పడితే పీడనం ఎంత?' },
          sampleAnswer: { en: 'P = F / A = 50 / 2 = 25 Pa.', te: 'P = 50 / 2 = 25 Pa.' },
        },
      ],
      quiz: [
        {
          id: 'entsq1',
          question: { en: 'Which organelle is called the powerhouse of the cell?', te: 'కణం యొక్క శక్తి కేంద్రం ఏది?' },
          options: [{ en: 'Nucleus', te: 'కేంద్రకం' }, { en: 'Mitochondria', te: 'మైటోకాండ్రియా' }, { en: 'Ribosome', te: 'రైబోజోమ్' }, { en: 'Cell wall', te: 'కణకవచం' }],
          correctIndex: 1,
          explanation: { en: 'Mitochondria release energy (ATP) for cell activities.', te: 'మైటోకాండ్రియా కణానికి అవసరమైన శక్తిని (ATP) ఉత్పత్తి చేస్తుంది.' },
        },
        {
          id: 'entsq2',
          question: { en: 'Through which of these can sound NOT travel?', te: 'కింది వాటిలో ధ్వని దేని ద్వారా ప్రయాణించలేదు?' },
          options: [{ en: 'Iron rod', te: 'ఇనుము' }, { en: 'Water', te: 'నీరు' }, { en: 'Air', te: 'గాలి' }, { en: 'Vacuum', te: 'శూన్యం' }],
          correctIndex: 3,
          explanation: { en: 'Sound is a mechanical wave requiring particles; vacuum has none.', te: 'శూన్యంలో కణాలు ఉండవు కాబట్టి ధ్వని ప్రయాణించలేదు.' },
        },
      ],
      revisionNotes: [
        { en: 'P = F/A (Pa) · Speed of light > Speed of sound · Sound cannot travel in vacuum.', te: 'P = F/A · ధ్వనికి యానకం తప్పనిసరి.' },
        { en: 'Plant cell = Cell wall + Chloroplasts + Large vacuole.', te: 'మొక్క కణంలో కణకవచం, హరితరేణువులు ఉంటాయి.' },
      ],
    },
  },
  {
    id: 'ent-soc-c9',
    title: 'Class 9 Sainik Social Studies: History, Constitution & Resources',
    titleTe: '9వ తరగతి సాంఘిక శాస్త్రం: చరిత్ర, రాజ్యాంగం & వనరులు',
    durationMinutes: 25,
    contentStatus: 'complete',
    syllabusSource: 'Core Curriculum',
    difficulty: 'Advanced',
    printableType: 'lesson',
    lesson: {
      objectives: [
        { en: 'Trace key milestones from the 1857 Revolt to Indian Independence (1947).', te: '1857 తిరుగుబాటు నుండి 1947 స్వాతంత్ర్యం వరకు ముఖ్య మైలురాళ్లను గుర్తించడం.' },
        { en: 'Explain India’s Parliament, Fundamental Rights, and renewable vs non-renewable resources.', te: 'భారత పార్లమెంట్, ప్రాథమిక హక్కులు & వనరుల రకాలను వివరించడం.' },
      ],
      introduction: {
        en: 'Sainik School Class 9 Social Studies carries 50/400 marks directly from Class 8 History, Civics, and Geography.',
        te: 'సైనిక్ స్కూల్ 9వ తరగతిలో సాంఘిక శాస్త్రానికి 50 మార్కులు ఉంటాయి (చరిత్ర, పౌరశాస్త్రం & భూగోళం).',
      },
      visual: {
        kind: 'image-geography',
        caption: {
          en: 'India’s Constitution, democratic institutions, diverse landforms, and natural resources shape our nation.',
          te: 'భారత రాజ్యాంగం, ప్రజాస్వామ్యం, భూస్వరూపాలు & సహజ వనరులు మన దేశానికి పునాది.',
        },
        labels: ['Revolt of 1857', 'Constitution (1950)', '6 Fundamental Rights', 'Renewable Resources'],
      },
      steps: [
        {
          heading: { en: '1. Modern Indian History Timeline', te: '1. ఆధునిక భారత చరిత్ర ముఖ్య తేదీలు' },
          body: {
            en: '1857 First War of Independence → 1885 Indian National Congress → 1919 Jallianwala Bagh → 1930 Dandi March (Salt Satyagraha) → 1942 Quit India Movement → 15 Aug 1947 Independence.',
            te: '1857 ప్రథమ స్వాతంత్ర్య సంగ్రామం → 1930 దండి యాత్ర → 1942 క్విట్ ఇండియా → 1947 స్వాతంత్ర్యం.',
          },
        },
        {
          heading: { en: '2. Constitution, Parliament & Resources', te: '2. రాజ్యాంగం, పార్లమెంట్ & వనరులు' },
          body: {
            en: 'The Indian Constitution came into effect on 26 January 1950 (Dr. B.R. Ambedkar chaired the Drafting Committee). Parliament has President + Lok Sabha + Rajya Sabha. Coal & petroleum are non-renewable; sunlight & wind are renewable.',
            te: 'జనవరి 26, 1950న రాజ్యాంగం అమలులోకి వచ్చింది. పార్లమెంట్‌లో రాష్ట్రపతి, లోక్‌సభ, రాజ్యసభ ఉంటాయి.',
          },
        },
      ],
      realLifeExamples: [
        { en: 'Right to Education (Article 21A) guarantees free and compulsory education for children aged 6–14.', te: 'విద్యాహక్కు చట్టం 6–14 ఏళ్ల పిల్లలకు ఉచిత, నిర్బంధ విద్యను అందిస్తుంది.' },
      ],
      activity: {
        title: { en: 'Freedom Timeline Ribbon & Mini Parliament', te: 'స్వాతంత్ర్య కాలక్రమం & చిన్న పార్లమెంట్ కార్యాచరణ' },
        adultSupervisionRequired: false,
        supervisionLabel: 'Notebook activity',
        materials: ['Paper strip', 'Ruler', 'Color pencils'],
        howToIntroduce: { en: 'Draw a horizontal line and place 1857, 1919, 1930, 1942, 1947, and 1950 at equal gaps.', te: 'ఒక రేఖపై 1857, 1919, 1930, 1942, 1947, 1950 తేదీలను గుర్తించి ఒక్కో వాక్యం రాయండి.' },
        childParticipation: { en: 'Write one key leader next to each date (Rani Lakshmibai, Gandhiji, Dr. Ambedkar).', te: 'ప్రతి తేదీ దగ్గర ఒక ముఖ్య నాయకుని పేరు రాయండి.' },
        whatChildLearns: { en: 'Instant chronological accuracy for AISSEE History questions.', te: 'చరిత్ర తేదీలను వరుసగా గుర్తుంచుకోవడం సులభమవుతుంది.' },
        parentGuidance: { en: 'Discuss one Fundamental Right and one Fundamental Duty over dinner.', te: 'ఇంట్లో ఒక ప్రాథమిక హక్కు, ఒక ప్రాథమిక విధి గురించి చర్చించండి.' },
      },
      thinkPrompt: { en: 'Why is solar energy called a renewable resource while coal is non-renewable?', te: 'సౌరశక్తిని పునరుత్పాదక వనరు అనీ, బొగ్గును పునరుత్పాదకం కాని వనరు అనీ ఎందుకు అంటారు?' },
      fillBlanks: [
        { id: 'entsocf1', sentence: { en: 'The Drafting Committee Chairman of the Indian Constitution was Dr. ___.', te: 'భారత రాజ్యాంగ ముసాయిదా కమిటీ అధ్యక్షుడు డాక్టర్ ___.' }, answer: 'B.R. Ambedkar' },
      ],
      matchPairs: [
        { id: 'entsocm1', left: '1930 Dandi March', right: 'Salt Satyagraha' },
        { id: 'entsocm2', left: '1942', right: 'Quit India Movement' },
        { id: 'entsocm3', left: 'Solar & Wind', right: 'Renewable Resources' },
      ],
      writtenQuestions: [
        {
          id: 'entsocw1',
          type: 'short',
          question: { en: 'Activity-Based Q: Suppose your town wants to build a library and clean drinking water taps. Which level of government handles these local public facilities first?', te: 'కార్యాచరణ ప్రశ్న: మీ గ్రామంలో గ్రంథాలయం, తాగునీటి కొళాయిలు ఏర్పాటు చేయాలంటే ఏ స్థానిక సంస్థ బాధ్యత తీసుకుంటుంది?' },
          sampleAnswer: { en: 'Local Self-Government (Gram Panchayat in villages, Municipality / Municipal Corporation in towns & cities).', te: 'స్థానిక స్వపరిపాలన సంస్థలు (గ్రామ పంచాయతీ / మున్సిపాలిటీ).' },
        },
      ],
      quiz: [
        {
          id: 'entsocq1',
          question: { en: 'When did the Constitution of India come into effect?', te: 'భారత రాజ్యాంగం ఎప్పుడు అమలులోకి వచ్చింది?' },
          options: [{ en: '15 August 1947', te: '15 ఆగస్టు 1947' }, { en: '26 January 1950', te: '26 జనవరి 1950' }, { en: '2 October 1948', te: '2 అక్టోబర్ 1948' }, { en: '26 November 1947', te: '26 నవంబర్ 1947' }],
          correctIndex: 1,
          explanation: { en: 'It was adopted on 26 Nov 1949 and came into effect on 26 Jan 1950 (Republic Day).', te: '26 జనవరి 1950న గణతంత్ర దినోత్సవం రోజున అమలులోకి వచ్చింది.' },
        },
      ],
      revisionNotes: [
        { en: '1857 → 1919 → 1930 (Dandi) → 1942 (Quit India) → 1947 → 1950 (Republic).', te: '1857 → 1919 → 1930 → 1942 → 1947 → 1950.' },
        { en: 'Parliament = President + Lok Sabha (Lower House) + Rajya Sabha (Upper House).', te: 'పార్లమెంట్ = రాష్ట్రపతి + లోక్‌సభ + రాజ్యసభ.' },
      ],
    },
  },
];

export const ENTRANCE_ACTIVITY_QUESTIONS: EntranceActivityQuestion[] = [
  {
    id: 'act-paper-fold',
    exam: 'JNVST',
    subject: 'Mental Ability (MAT)',
    subjectTe: 'మానసిక సామర్థ్య పరీక్ష',
    image: '/src/assets/images/diagram_robotics_sensors_1797780571452.jpg',
    imageAlt: 'Pattern recognition and visual sensor diagram for logical thinking',
    title: { en: 'Activity 1: Paper Fold & Punched Hole Lab', te: 'కార్యాచరణ 1: కాగితం మడత & రంధ్రాల ప్రయోగం' },
    materials: 'Square paper + pencil dot (safe alternative to scissors)',
    scenario: {
      en: 'Take a square sheet. Fold it in half from right to left, then fold again from top to bottom. Now poke ONE dot near the folded center corner.',
      te: 'ఒక చతురస్రాకార కాగితాన్ని కుడి నుండి ఎడమకు సగానికి మడిచి, మళ్లీ పై నుండి కిందికి మడవండి. మడత కలిసిన మూలలో ఒక చుక్క పెట్టండి.',
    },
    taskSteps: [
      { en: '1. Predict how many dots will appear when unfolded.', te: '1. కాగితం విప్పినప్పుడు ఎన్ని చుక్కలు కనిపిస్తాయో ముందు ఊహించండి.' },
      { en: '2. Unfold completely and check whether the dots sit near the center or corners.', te: '2. విప్పి చుక్కలు మధ్యలో ఉన్నాయో మూలల్లో ఉన్నాయో చూడండి.' },
    ],
    question: { en: 'How many dots appear, and where?', te: 'మొత్తం ఎన్ని చుక్కలు ఎక్కడ కనిపిస్తాయి?' },
    solution: { en: '4 dots symmetrically around the CENTER! Every fold doubles the count (1 → 2 → 4).', te: 'మధ్యభాగం చుట్టూ 4 సమాన చుక్కలు కనిపిస్తాయి! ప్రతి మడతతో సంఖ్య రెట్టింపు అవుతుంది.' },
    examTip: { en: 'In JNVST Punched Hole Qs, trace backward one fold at a time like a mirror.', te: 'నవోదయ పేపర్ ఫోల్డింగ్ ప్రశ్నలలో ప్రతి మడతను అద్దంలా వెనక్కి ఊహించండి.' },
  },
  {
    id: 'act-shop-profit',
    exam: 'JNVST & AISSEE',
    subject: 'Mathematics',
    subjectTe: 'గణితం',
    image: '/src/assets/images/diagram_geometry_math_1797780618313.jpg',
    imageAlt: 'Geometry shapes, ruler, protractor, and math study tools',
    title: { en: 'Activity 2: Mini Shopkeeper Discount Challenge', te: 'కార్యాచరణ 2: దుకాణదారుడి తగ్గింపు లెక్క' },
    materials: 'Kitchen item price tags or notebook list',
    scenario: {
      en: 'You buy a notebook (₹80) and a geometry box (₹120). The shopkeeper gives a 10% festival discount on the total bill.',
      te: 'మీరు ₹80 నోట్‌బుక్ మరియు ₹120 జామెట్రీ బాక్స్ కొన్నారు. మొత్తం బిల్లుపై 10% తగ్గింపు ఇచ్చారు.',
    },
    taskSteps: [
      { en: '1. Add the original cost price (₹80 + ₹120).', te: '1. మొత్తం అసలు ధర కలపండి.' },
      { en: '2. Calculate 10% discount and subtract to find Final Bill.', te: '2. 10% తగ్గింపు లెక్కించి తీసివేయండి.' },
    ],
    question: { en: 'How much money do you pay after the 10% discount?', te: '10% తగ్గింపు తర్వాత ఎంత డబ్బు చెల్లించాలి?' },
    solution: { en: 'Total = ₹200. 10% of 200 = ₹20. Final Bill = ₹200 − ₹20 = ₹180!', te: 'మొత్తం = ₹200. 10% = ₹20. చెల్లించాల్సిన బిల్లు = ₹180!' },
    examTip: { en: 'Shortcut: 10% of any number just moves the decimal point one place left!', te: 'చిట్కా: ఏ సంఖ్యకైనా 10% అంటే చివర ఉన్న ఒక సున్నా తీసివేయడమే!' },
  },
  {
    id: 'act-clock-mirror',
    exam: 'JNVST & AISSEE',
    subject: 'Intelligence / Reasoning',
    subjectTe: 'రీజనింగ్',
    image: '/src/assets/images/diagram_navodaya_sainik_1797781113527.jpg',
    imageAlt: 'Exam preparation desk with analog clock and geometry tools',
    title: { en: 'Activity 3: Clock & Direction Spin Game', te: 'కార్యాచరణ 3: గడియారం & దిక్కుల ఆట' },
    materials: 'Small mirror + analog clock picture',
    scenario: {
      en: 'Stand facing North (the direction toward the top of a map). Make ONE 90° turn to your RIGHT, then walk straight, then make ONE 180° turn about-face.',
      te: 'ఉత్తరం వైపు తిరిగి నిలబడండి. ఒకసారి కుడివైపు 90° తిరిగి, ఆ తర్వాత వెనక్కి 180° తిరగండి.',
    },
    taskSteps: [
      { en: '1. Physically turn your body or spin a pencil arrow on paper.', te: '1. మీ శరీరాన్ని లేదా పెన్సిల్ బాణాన్ని తిప్పి చూడండి.' },
      { en: '2. Also check what 3:30 looks like in a mirror.', te: '2. అద్దంలో 3:30 గంటలు ఎంతలా కనిపిస్తుందో లెక్కించండి.' },
    ],
    question: { en: 'Which direction do you face now? And mirror time of 3:30?', te: 'ఇప్పుడు ఏ దిక్కుకు చూస్తున్నారు? అద్దంలో 3:30 సమయం?' },
    solution: { en: 'North → right (East) → 180° turn = WEST! Mirror time: 11:60 − 3:30 = 8:30!', te: 'ఉత్తరం → తూర్పు → 180° తిరిగితే పశ్చిమం! అద్దం సమయం: 8:30!' },
    examTip: { en: 'Always use 11:60 − given time whenever minutes are NOT 00!', te: 'నిమిషాలు ఉన్నప్పుడు ఎప్పుడూ 11:60 నుండి తీసివేయండి!' },
  },
  {
    id: 'act-water-filter',
    exam: 'JNVST & AISSEE',
    subject: 'Science (Class 6 & 9)',
    subjectTe: 'సైన్స్',
    image: '/src/assets/images/diagram_light_prism_1797780620044.jpg',
    imageAlt: 'Optics prism splitting light into rainbow spectrum',
    title: { en: 'Activity 4: Spoon Reflection & Prism Rainbow Check', te: 'కార్యాచరణ 4: చెంచా ప్రతిబింబం & ఇంద్రధనుస్సు పరీక్ష' },
    materials: 'Shiny steel spoon (clean)',
    scenario: {
      en: 'Look closely at your face on the INNER (hollow/curved-in) side of a steel spoon from far away, then look on the OUTER (bulging) side.',
      te: 'మెరిసే స్టీల్ చెంచా లోపలి వైపు (పుటాకార) మరియు బయటి వైపు (కుంభాకార) మీ ముఖాన్ని చూడండి.',
    },
    taskSteps: [
      { en: '1. Observe whether your face is upside-down or upright on each side.', te: '1. ఏ వైపు ముఖం తలకిందులుగా, ఏ వైపు నిటారుగా కనిపిస్తుందో గమనించండి.' },
      { en: '2. Connect each side to vehicle side mirrors vs dentist mirrors.', te: '2. వాహనాల సైడ్ మిర్రర్, దంత వైద్యుని అద్దంతో పోల్చండి.' },
    ],
    question: { en: 'Which mirror always shows a smaller, upright wide view for car drivers?', te: 'కార్ల డ్రైవర్లు వెనుక వాహనాలు చూడటానికి ఏ అద్దం వాడతారు?' },
    solution: { en: 'Convex Mirror (outer bulging side) — gives an upright, diminished, wide field of view!', te: 'కుంభాకార దర్పణం (చెంచా బయటి వైపు) — నిటారుగా మరియు విస్తృత దృశ్యాన్ని చూపిస్తుంది!' },
    examTip: { en: 'Remember: Concave = "Cave" (curves in, used in torches/dentists).', te: 'పుటాకార = గుహలా లోపలికి వంగి ఉంటుంది (టార్చ్ & దంత వైద్యుడు).' },
  },
  {
    id: 'act-food-plate',
    exam: 'AISSEE',
    subject: 'GK & Health Science',
    subjectTe: 'GK & ఆరోగ్య సైన్స్',
    image: '/src/assets/images/diagram_nutrition_plate_1797780591820.jpg',
    imageAlt: 'Balanced healthy food nutrition plate diagram',
    title: { en: 'Activity 5: Balanced Plate & Vitamin Detective', te: 'కార్యాచరణ 5: సమతుల్య ఆహారం & విటమిన్ల డిటెక్టివ్' },
    materials: 'Today’s lunch plate',
    scenario: {
      en: 'Check your lunch plate today: rice/roti (Carbohydrates), dal/egg (Proteins), leafy curry (Iron & Vitamin A), lemon/amla (Vitamin C).',
      te: 'ఈరోజు మీ భోజనంలో అన్నం/రొట్టె, పప్పు/గుడ్డు, ఆకుకూరలు, నిమ్మకాయ ఉన్నాయో పరిశీలించండి.',
    },
    taskSteps: [
      { en: '1. List which nutrient group protects your eyes from night blindness.', te: '1. రేచీకటి రాకుండా రక్షించే విటమిన్ ఏదో రాయండి.' },
      { en: '2. Match Vitamin C, Vitamin D, and Iron to their deficiency diseases.', te: '2. విటమిన్-C, D మరియు ఐరన్ లోప వ్యాధులను జతపరచండి.' },
    ],
    question: { en: 'Which disease happens from Vitamin D deficiency?', te: 'విటమిన్-D లోపం వల్ల ఏ వ్యాధి వస్తుంది?' },
    solution: { en: 'Rickets (weak, bent bones). Vit A = Night Blindness · Vit C = Scurvy · Iron = Anaemia.', te: 'రికెట్స్ (బలహీనమైన ఎముకలు). A=రేచీకటి · C=స్కర్వీ · ఐరన్=రక్తహీనత.' },
    examTip: { en: 'AISSEE asks 2–3 direct Vitamin & Deficiency Disease questions every year!', te: 'సైనిక్ పరీక్షలో ప్రతి ఏటా విటమిన్లు & లోప వ్యాధులపై 2–3 ప్రశ్నలు తప్పనిసరిగా వస్తాయి!' },
  },
  {
    id: 'act-map-defence',
    exam: 'AISSEE',
    subject: 'GK & Social Studies',
    subjectTe: 'GK & సాంఘిక శాస్త్రం',
    image: '/src/assets/images/diagram_geography_earth_1797780640403.jpg',
    imageAlt: 'World globe and geography map study tools',
    title: { en: 'Activity 6: India Rivers & Defence Academy Map Hunt', te: 'కార్యాచరణ 6: భారత నదులు & రక్షణ సంస్థల పట అన్వేషణ' },
    materials: 'Atlas or notebook sketch of India',
    scenario: {
      en: 'Point to the East coast (Bay of Bengal) and West coast (Arabian Sea). Most major South Indian rivers (Godavari, Krishna, Kaveri) flow into one of these seas.',
      te: 'భారత మ్యాప్‌లో తూర్పు తీరం (బంగాళాఖాతం) & పశ్చిమ తీరం (అరేబియా సముద్రం) గుర్తించండి.',
    },
    taskSteps: [
      { en: '1. Circle the sea where Godavari and Krishna drain.', te: '1. గోదావరి, కృష్ణా నదులు ఏ సముద్రంలో కలుస్తాయో గుర్తించండి.' },
      { en: '2. Mark Pune (NDA), Dehradun (IMA), and Bengaluru (ISRO HQ).', te: '2. పూణే (NDA), డెహ్రాడూన్ (IMA), బెంగళూరు (ISRO) గుర్తించండి.' },
    ],
    question: { en: 'Which river flows WESTWARD into the Arabian Sea: Godavari, Krishna, or Narmada?', te: 'పశ్చిమ దిశగా ప్రవహించి అరేబియా సముద్రంలో కలిసే నది ఏది?' },
    solution: { en: 'Narmada (along with Tapi) flows Westward into the Arabian Sea! Godavari & Krishna flow East into the Bay of Bengal.', te: 'నర్మద (మరియు తపతి) అరేబియా సముద్రంలో కలుస్తాయి! గోదావరి, కృష్ణ బంగాళాఖాతంలో కలుస్తాయి.' },
    examTip: { en: 'Mnemonic: "Narmada & Tapi Go West!" — favorite exam trap!', te: 'చిట్కా: నర్మద & తపతి పశ్చిమానికి ప్రవహిస్తాయి — తరచూ వచ్చే పరీక్ష ప్రశ్న!' },
  },
];
