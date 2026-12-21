import type { Topic } from './types.ts';

export interface StateCoreLessonEntry {
  subjectId: string;
  unitTitle: string;
  unitTitleTe: string;
  topic: Topic;
}

export const STATE_CORE_LESSONS: StateCoreLessonEntry[] = [
  // CLASS 1 — ENGLISH
  {
    subjectId: 'c1-english',
    unitTitle: 'Naming Words & Simple Sentences (Built-In Full Lesson)',
    unitTitleTe: 'నామవాచకాలు మరియు సరళ వాక్యాలు',
    topic: {
      id: 'sc-c1-eng-naming',
      title: 'Everyday Naming Words (Nouns) & Simple Sentences',
      titleTe: 'నిత్యజీవిత నామవాచకాలు మరియు సరళ వాక్యాలు',
      durationMinutes: 20,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Beginner',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Identify naming words (nouns) for people, places, animals, and things.', te: 'మనుషులు, ప్రదేశాలు, జంతువులు మరియు వస్తువుల పేర్లను (నామవాచకాలు) గుర్తించడం.' },
          { en: 'Form neat 3- to 5-word simple sentences starting with a capital letter and ending with a full stop.', te: 'పెద్ద అక్షరంతో మొదలై పుల్‌స్టాప్‌తో ముగిసే చిన్న వాక్యాలను రాయడం.' },
        ],
        introduction: {
          en: 'Everything around us has a name! Words that name a person, place, animal, or thing are called Naming Words (Nouns). When we put words together to share a complete idea, we make a sentence.',
          te: 'మన చుట్టూ ఉన్న ప్రతిదానికి ఒక పేరు ఉంటుంది. మనిషి, ప్రదేశం, జంతువు లేదా వస్తువు పేరును తెలిపే పదాన్ని నామవాచకం (Naming Word) అంటారు. పూర్తి అర్థం ఇచ్చే పదాల సమూహాన్ని వాక్యం అంటారు.',
        },
        visual: {
          kind: 'svg-grammar-tree',
          caption: { en: 'Interactive Grammar Tree: Tap each branch to explore Nouns, Verbs, Adjectives & Pronouns!', te: 'ఇంటరాక్టివ్ గ్రామర్ చెట్టు: ప్రతి కొమ్మపై క్లిక్ చేసి భాషా భాగాలను నేర్చుకోండి.' },
        },
        steps: [
          {
            heading: { en: '1. Four Groups of Naming Words', te: '1. నామవాచకాల నాలుగు రకాలు' },
            body: { en: 'Sort every word you see at home and school into four friendly groups.', te: 'ఇంటి మరియు స్కూల్‌లో కనిపించే పదాలను 4 రకాలుగా విభజించండి.' },
            bullets: [
              { en: 'Person: mother, father, teacher, boy, girl', te: 'మనిషి: అమ్మ, నాన్న, టీచర్, అబ్బాయి, అమ్మాయి' },
              { en: 'Place: school, park, home, market, temple', te: 'ప్రదేశం: బడి, పార్కు, ఇల్లు, సంత, గుడి' },
              { en: 'Animal: cow, dog, cat, parrot, elephant', te: 'జంతువు/పక్షి: ఆవు, కుక్క, పిల్లి, చిలుక, ఏనుగు' },
              { en: 'Thing: book, pencil, ball, mango, cup', te: 'వస్తువు: పుస్తకం, పెన్సిల్, బంతి, మామిడి, కప్పు' },
            ],
          },
          {
            heading: { en: '2. Build a Simple Sentence', te: '2. చిన్న వాక్యం ఎలా రాయాలి?' },
            body: { en: 'Start with a capital letter (A–Z), leave one finger space between words, and end with a full stop (.).', te: 'మొదట పెద్ద అక్షరంతో (Capital Letter) ప్రారంభించి, పదాల మధ్య వేలు అంత గ్యాప్ ఇచ్చి, చివర (.) పెట్టాలి.' },
            bullets: [
              { en: 'The dog runs fast.', te: 'కుక్క వేగంగా పరిగెత్తుతుంది.' },
              { en: 'Rani reads a book.', te: 'రాణి ఒక పుస్తకం చదువుతోంది.' },
              { en: 'This is a sweet mango.', te: 'ఇది ఒక తీపి మామిడి పండు.' },
            ],
          },
        ],
        realLifeExamples: [
          { en: 'In your school bag: pencil, eraser, notebook, bottle — all four are naming words for things.', te: 'మీ స్కూల్ బ్యాగులో ఉన్న పెన్సిల్, రబ్బరు, నోట్‌బుక్, బాటిల్ అన్నీ వస్తువుల పేర్లు.' },
          { en: 'Point to your classroom window and say: "The sun is bright."', te: 'కిటికీ వైపు చూపించి "సూర్యుడు ప్రకాశవంతంగా ఉన్నాడు." అని చెప్పండి.' },
        ],
        activity: {
          title: { en: 'Home Naming Word Treasure Hunt', te: 'ఇంటి వస్తువుల పేర్ల వేట' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Independent or parent-guided',
          materials: ['Notebook', 'Pencil', 'Crayons'],
          howToIntroduce: { en: 'Make 4 columns on a page: Person, Place, Animal, Thing.', te: 'పేజీలో మనిషి, ప్రదేశం, జంతువు, వస్తువు అని 4 గీతలు గీయండి.' },
          childParticipation: { en: 'Write or draw 3 naming words in each column and read one simple sentence aloud.', te: 'ప్రతి భాగంలో 3 పేర్లు రాసి లేదా బొమ్మ గీసి ఒక వాక్యం బిగ్గరగా చదవండి.' },
          whatChildLearns: { en: 'Clear grouping of nouns and confident beginner sentence formation.', te: 'నామవాచకాల గుర్తింపు మరియు సరళ వాక్య నిర్మాణం సులభంగా అలవడుతుంది.' },
          parentGuidance: { en: 'Praise correct finger spaces and full stops at the end of each sentence.', te: 'వాక్యం చివర పుల్‌స్టాప్ పెట్టినందుకు పిల్లలను మెచ్చుకోండి.' },
        },
        thinkPrompt: { en: 'Which single sentence can use a person, an animal, and a place all together?', te: 'మనిషి, జంతువు, ప్రదేశం మూడూ వచ్చే ఒక చిన్న వాక్యం చెప్పగలరా?' },
        fillBlanks: [
          { id: 'c1e-f1', sentence: { en: 'A naming word is also called a ___.', te: 'పేరును తెలిపే పదాన్ని ఇంగ్లీషులో ___ అంటారు.' }, answer: 'noun' },
          { id: 'c1e-f2', sentence: { en: 'Every simple sentence ends with a full ___.', te: 'ప్రతి సాధారణ వాక్యం ___ తో ముగుస్తుంది.' }, answer: 'stop' },
        ],
        matchPairs: [
          { id: 'c1e-m1', left: 'Teacher', right: 'Person (మనిషి)' },
          { id: 'c1e-m2', left: 'School', right: 'Place (ప్రదేశం)' },
          { id: 'c1e-m3', left: 'Parrot', right: 'Animal / Bird (పక్షి)' },
          { id: 'c1e-m4', left: 'Pencil', right: 'Thing (వస్తువు)' },
        ],
        writtenQuestions: [
          { id: 'c1e-w1', type: 'short', question: { en: 'Write two naming words for things in your classroom.', te: 'మీ తరగతి గదిలో ఉండే రెండు వస్తువుల పేర్లు రాయండి.' }, sampleAnswer: { en: 'Board, chalk, desk, book.', te: 'బోర్డు, చాక్ పీస్, బల్ల, పుస్తకం.' } },
          { id: 'c1e-w2', type: 'short', question: { en: 'Rewrite neatly: the cat sits on the mat', te: 'సరిగ్గా రాయండి: the cat sits on the mat' }, sampleAnswer: { en: 'The cat sits on the mat.', te: 'The cat sits on the mat.' } },
        ],
        quiz: [
          { id: 'c1e-q1', question: { en: 'Which word is a naming word for a PLACE?', te: 'వీటిలో ప్రదేశం పేరు ఏది?' }, options: [{ en: 'Park', te: 'పార్కు' }, { en: 'Run', te: 'పరిగెత్తు' }, { en: 'Happy', te: 'సంతోషం' }, { en: 'Blue', te: 'నీలం' }], correctIndex: 0, explanation: { en: 'Park is a place where children play.', te: 'పార్కు అనేది ఆడుకునే ప్రదేశం పేరు.' } },
          { id: 'c1e-q2', question: { en: 'How should a sentence always begin?', te: 'వాక్యం ఎల్లప్పుడూ ఎలా మొదలవ్వాలి?' }, options: [{ en: 'With a full stop', te: 'పుల్‌స్టాప్‌తో' }, { en: 'With a capital letter', te: 'పెద్ద అక్షరంతో' }, { en: 'With a number', te: 'సంఖ్యతో' }, { en: 'With a question mark', te: 'ప్రశ్నార్థకంతో' }], correctIndex: 1, explanation: { en: 'Every sentence starts with a capital letter.', te: 'ప్రతి ఇంగ్లీష్ వాక్యం పెద్ద అక్షరంతోనే మొదలవుతుంది.' } },
          { id: 'c1e-q3', question: { en: 'Which word names a THING?', te: 'వీటిలో వస్తువు పేరు ఏది?' }, options: [{ en: 'Cow', te: 'ఆవు' }, { en: 'Mother', te: 'అమ్మ' }, { en: 'Mango', te: 'మామిడి' }, { en: 'Jump', te: 'దూకు' }], correctIndex: 2, explanation: { en: 'Mango is a fruit (thing).', te: 'మామిడి అనేది ఒక పండు (వస్తువు).' } },
          { id: 'c1e-q4', question: { en: 'Which sentence is written correctly?', te: 'ఏ వాక్యం సరిగ్గా రాయబడింది?' }, options: [{ en: 'rani likes milk', te: 'rani likes milk' }, { en: 'Rani likes milk.', te: 'Rani likes milk.' }, { en: 'Rani likes milk', te: 'Rani likes milk' }, { en: 'rani Likes Milk', te: 'rani Likes Milk' }], correctIndex: 1, explanation: { en: 'It starts with capital R and ends with a full stop.', te: 'పెద్ద R తో మొదలై పుల్‌స్టాప్‌తో ముగిసింది.' } },
        ],
        revisionNotes: [
          { en: 'Noun = Name of a person, place, animal, or thing.', te: 'నామవాచకం = మనిషి, ప్రదేశం, జంతువు, వస్తువు పేరు.' },
          { en: 'Sentence rule: Capital letter + Finger spaces + Full stop (.).', te: 'వాక్యం నియమం: పెద్ద అక్షరం + ఖాళీ స్థలం + (.).' },
        ],
      },
    },
  },

  // CLASS 2 — MATHS
  {
    subjectId: 'c2-math',
    unitTitle: 'Multiplication Tables 2 to 5 (Built-In Full Lesson)',
    unitTitleTe: '2 నుండి 5 ఎక్కాలు (సమూహ పద్ధతి)',
    topic: {
      id: 'sc-c2-mat-tables',
      title: 'Multiplication as Equal Groups (Tables 2 to 5)',
      titleTe: 'సమాన సమూహాల ద్వారా గుణకారం (2–5 ఎక్కాలు)',
      durationMinutes: 25,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Beginner',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Understand multiplication as fast repeated addition of equal groups.', te: 'గుణకారం అనేది సమాన సమూహాల పునరావృత కూడిక అని అర్థం చేసుకోవడం.' },
          { en: 'Recall and apply Tables 2, 3, 4, and 5 for daily shopping and sharing.', te: 'రోజువారీ లెక్కల్లో 2, 3, 4, 5 ఎక్కాలను సులభంగా ఉపయోగించడం.' },
        ],
        introduction: {
          en: 'Instead of adding 3 + 3 + 3 + 3 slowly, multiplication gives us a quick shortcut: 4 groups of 3 = 4 × 3 = 12! Let us master Tables 2 to 5 with groups and skip counting.',
          te: '3 + 3 + 3 + 3 అని నెమ్మదిగా కూడే బదులు, గుణకారంతో 4 × 3 = 12 అని ఒక్క సెకనులో చెప్పవచ్చు! సమూహాల ద్వారా 2–5 ఎక్కాలను నేర్చుకుందాం.',
        },
        visual: {
          kind: 'svg-place-value',
          caption: { en: 'Interactive Place Value Blocks: Add tens & ones to visualize equal groups and products!', te: 'ఇంటరాక్టివ్ స్థాన విలువ బ్లాక్స్: పదులు, ఒకట్లతో గుణకారాన్ని చూడండి.' },
        },
        steps: [
          {
            heading: { en: '1. Equal Groups = Skip Counting', te: '1. సమాన సమూహాలు = ఎగిరి లెక్కించడం' },
            body: { en: 'Skip count by 2s, 3s, 4s, or 5s to build every multiplication table accurately.', te: '2, 3, 4, 5 చొప్పున గంతులు వేస్తూ లెక్కిస్తే ఎక్కాలు వెంటనే వస్తాయి.' },
            bullets: [
              { en: 'Table of 2: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20', te: '2వ ఎక్కం: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20' },
              { en: 'Table of 3: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30', te: '3వ ఎక్కం: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30' },
              { en: 'Table of 4: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40', te: '4వ ఎక్కం: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40' },
              { en: 'Table of 5: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50', te: '5వ ఎక్కం: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50' },
            ],
          },
          {
            heading: { en: '2. Zero & Order Rules', te: '2. సున్నా & క్రమ నియమాలు' },
            body: { en: 'Any number multiplied by 0 is 0. Any number multiplied by 1 stays the same. Order does not change the answer: 3 × 5 = 5 × 3 = 15.', te: 'ఏ సంఖ్యనైనా 0 తో గుణిస్తే 0. 1 తో గుణిస్తే అదే సంఖ్య వస్తుంది. 3 × 5 = 5 × 3 = 15.' },
          },
        ],
        realLifeExamples: [
          { en: '3 bicycles have 2 wheels each → 3 × 2 = 6 wheels.', te: '3 సైకిళ్లకు తలా 2 చక్రాలు → 3 × 2 = 6 చక్రాలు.' },
          { en: '4 packets with 5 biscuits each → 4 × 5 = 20 biscuits.', te: '4 ప్యాకెట్లలో తలా 5 బిస్కెట్లు → 4 × 5 = 20 బిస్కెట్లు.' },
        ],
        activity: {
          title: { en: 'Egg-Tray or Cup Grouping Game', te: 'కప్పులతో సమూహాల ఆట' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Independent study activity',
          materials: ['5 paper cups', '25 beans/buttons', 'Notebook'],
          howToIntroduce: { en: 'Place 4 cups on the table and put 3 beans in each cup.', te: 'టేబుల్‌పై 4 కప్పులు పెట్టి ప్రతి కప్పులో 3 గింజలు వేయండి.' },
          childParticipation: { en: 'Write both repeated addition (3+3+3+3) and multiplication (4 × 3 = 12).', te: 'కూడిక రూపం మరియు గుణకార రూపం రెండూ నోట్‌బుక్‌లో రాయండి.' },
          whatChildLearns: { en: 'Deep visual meaning behind every multiplication fact.', te: 'బట్టీ పట్టకుండా గుణకారం అసలు అర్థం తెలుసుకుంటారు.' },
          parentGuidance: { en: 'Swap to 3 cups of 4 beans to prove 4 × 3 equals 3 × 4.', te: '3 కప్పులలో 4 గింజలు వేసి జవాబు ఒకటేనని చూపించండి.' },
        },
        thinkPrompt: { en: 'If every answer in the 5-table ends in 0 or 5, what is 5 × 9?', te: '5వ ఎక్కంలో ప్రతి జవాబు 0 లేదా 5 తో ముగుస్తుంది — అయితే 5 × 9 ఎంత?' },
        fillBlanks: [
          { id: 'c2m-f1', sentence: { en: '4 + 4 + 4 = 3 × ___ = 12.', te: '4 + 4 + 4 = 3 × ___ = 12.' }, answer: '4' },
          { id: 'c2m-f2', sentence: { en: 'Any number multiplied by zero equals ___.', te: 'ఏ సంఖ్యనైనా సున్నాతో గుణిస్తే వచ్చే జవాబు ___.' }, answer: '0' },
        ],
        matchPairs: [
          { id: 'c2m-m1', left: '2 × 6', right: '12' },
          { id: 'c2m-m2', left: '3 × 5', right: '15' },
          { id: 'c2m-m3', left: '4 × 4', right: '16' },
          { id: 'c2m-m4', left: '5 × 7', right: '35' },
        ],
        writtenQuestions: [
          { id: 'c2m-w1', type: 'short', question: { en: 'A box has 4 pencils. How many pencils are in 5 such boxes?', te: 'ఒక పెట్టెలో 4 పెన్సిళ్లు ఉన్నాయి. అలాంటి 5 పెట్టెలలో మొత్తం ఎన్ని పెన్సిళ్లు?' }, sampleAnswer: { en: '5 × 4 = 20 pencils.', te: '5 × 4 = 20 పెన్సిళ్లు.' } },
        ],
        quiz: [
          { id: 'c2m-q1', question: { en: 'What is 3 × 7?', te: '3 × 7 విలువ ఎంత?' }, options: [{ en: '18', te: '18' }, { en: '21', te: '21' }, { en: '24', te: '24' }, { en: '27', te: '27' }], correctIndex: 1, explanation: { en: '7 + 7 + 7 = 21.', te: '7 + 7 + 7 = 21.' } },
          { id: 'c2m-q2', question: { en: 'Which number equals 4 × 6?', te: '4 × 6 దేనికి సమానం?' }, options: [{ en: '20', te: '20' }, { en: '22', te: '22' }, { en: '24', te: '24' }, { en: '28', te: '28' }], correctIndex: 2, explanation: { en: '4 groups of 6 = 24.', te: '4 × 6 = 24.' } },
          { id: 'c2m-q3', question: { en: 'What is 5 × 0?', te: '5 × 0 ఎంత?' }, options: [{ en: '5', te: '5' }, { en: '1', te: '1' }, { en: '0', te: '0' }, { en: '50', te: '50' }], correctIndex: 2, explanation: { en: 'Zero groups of 5 gives 0.', te: 'ఏ సంఖ్య × 0 = 0.' } },
          { id: 'c2m-q4', question: { en: '2 × 9 is the same as:', te: '2 × 9 దేనికి సమానం?' }, options: [{ en: '9 + 9', te: '9 + 9' }, { en: '9 + 2', te: '9 + 2' }, { en: '9 - 2', te: '9 - 2' }, { en: '2 + 2', te: '2 + 2' }], correctIndex: 0, explanation: { en: '2 × 9 means two 9s added together.', te: '2 × 9 అంటే రెండు తొమ్మిదులను కూడటం.' } },
        ],
        revisionNotes: [
          { en: 'Multiplication = Repeated addition of equal groups.', te: 'గుణకారం = సమాన సమూహాల పునరావృత కూడిక.' },
          { en: 'Order rule: a × b = b × a (example: 2 × 5 = 5 × 2 = 10).', te: 'క్రమ నియమం: 2 × 5 = 5 × 2 = 10.' },
        ],
      },
    },
  },

  // CLASS 3 — EVS
  {
    subjectId: 'c3-evs',
    unitTitle: 'Our Food, Balanced Diet & Water (Built-In Full Lesson)',
    unitTitleTe: 'మన ఆహారం, సమతుల్య పోషకాహారం & నీరు',
    topic: {
      id: 'sc-c3-evs-food',
      title: 'Food Groups, Balanced Diet & Clean Water',
      titleTe: 'ఆహార సమూహాలు, సమతుల్య ఆహారం & శుభ్రమైన నీరు',
      durationMinutes: 25,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Beginner',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Classify food into energy-giving, body-building, and protective foods.', te: 'ఆహారాన్ని శక్తినిచ్చే, శరీర నిర్మాణ మరియు రక్షణ ఆహారాలుగా వర్గీకరించడం.' },
          { en: 'Explain why clean drinking water and washing hands prevent diseases.', te: 'శుభ్రమైన నీరు, చేతులు కడుక్కోవడం వల్ల వ్యాధులు రాకుండా ఎలా కాపాడుకోవచ్చో వివరించడం.' },
        ],
        introduction: {
          en: 'Just like a scooter needs fuel to run, our body needs healthy food and clean water every day to play, grow tall, study well, and stay safe from sickness.',
          te: 'బండి నడవడానికి ఇంధనం ఎలా అవసరమో, మనం ఆరోగ్యంగా ఎదగడానికి, బాగా చదువుకోవడానికి ప్రతిరోజూ పోషకాహారం మరియు శుభ్రమైన నీరు అవసరం.',
        },
        visual: {
          kind: 'svg-nutrition-plate',
          caption: { en: 'Balanced Indian Food Plate: See how grains, dal, greens, vegetables & fruits work together!', te: 'సమతుల్య ఆహార పళ్లెం: చిరుధాన్యాలు, పప్పు, కూరగాయలు & పండ్ల నిష్పత్తిని చూడండి.' },
        },
        steps: [
          {
            heading: { en: '1. Three Magic Food Groups', te: '1. మూడు ముఖ్య ఆహార సమూహాలు' },
            body: { en: 'A balanced meal includes a little from every group every single day.', te: 'సమతుల్య ఆహారంలో ప్రతిరోజూ ఈ మూడు రకాలు ఉండాలి.' },
            bullets: [
              { en: 'Energy-giving (Carbs/Fats): Rice, ragi, jowar, wheat, potatoes, oil, jaggery.', te: 'శక్తినిచ్చేవి: అన్నం, రాగి, జొన్న, గోధుమ, బంగాళాదుంప, బెల్లం.' },
              { en: 'Body-building (Proteins): Dal, eggs, milk, curd, fish, paneer, sprouts.', te: 'శరీర నిర్మాణ ఆహారం: పప్పులు, గుడ్లు, పాలు, పెరుగు, మొలకలు.' },
              { en: 'Protective (Vitamins/Minerals): Spinach, drumstick leaves, carrots, guava, banana, citrus fruits.', te: 'రక్షణ ఆహారం: ఆకుకూరలు, క్యారెట్, జామ, అరటి, నిమ్మ/బత్తాయి.' },
            ],
          },
          {
            heading: { en: '2. Clean Water Habits', te: '2. శుభ్రమైన నీటి అలవాట్లు' },
            body: { en: 'Drink 6–8 glasses of boiled or filtered water daily. Always cover water pots with a clean lid and use a long-handled ladle.', te: 'రోజుకు 6–8 గ్లాసుల కాచి చల్లార్చిన లేదా ఫిల్టర్ చేసిన నీరు త్రాగాలి. నీటి కుండలపై ఎప్పుడూ మూత ఉంచాలి.' },
          },
        ],
        realLifeExamples: [
          { en: 'A lunch plate with rice/ragi mudde + dal + spinach curry + curd + guava is a perfect balanced meal.', te: 'అన్నం/రాగి ముద్ద + పప్పు + ఆకుకూర + పెరుగు + జామకాయ = సంపూర్ణ సమతుల్య భోజనం.' },
        ],
        activity: {
          title: { en: 'Draw My Balanced Lunch Plate', te: 'నా ఆరోగ్యకరమైన భోజన పళ్లెం గీయండి' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Independent activity',
          materials: ['Blank paper', 'Round plate to trace', 'Color pencils'],
          howToIntroduce: { en: 'Trace a big circle and divide it into 4 sections: Grains, Dal/Protein, Vegetables/Greens, and Fruit.', te: 'పెద్ద వృత్తం గీసి 4 భాగాలుగా విభజించి రంగులతో మీ భోజనం గీయండి.' },
          childParticipation: { en: 'Color items from today’s home lunch and label them in English and Telugu.', te: 'ఈరోజు ఇంట్లో తిన్న ఆహారాన్ని గీసి తెలుగు & ఇంగ్లీషులో పేర్లు రాయండి.' },
          whatChildLearns: { en: 'How to spot a healthy plate versus junk food.', te: 'మంచి ఆహారం మరియు జంక్ ఫుడ్ మధ్య తేడాను గుర్తించడం.' },
          parentGuidance: { en: 'Let the child pick one seasonal fruit during weekly grocery shopping.', te: 'కూరగాయలు/పండ్లు కొనేటప్పుడు పిల్లలతో ఒక ఆరోగ్యకరమైన పండు ఎంచుకోమనండి.' },
        },
        thinkPrompt: { en: 'What happens if someone eats only chips and noodles every day for a week?', te: 'ఎవరైనా వారం రోజులపాటు కేవలం చిప్స్, నూడుల్స్ మాత్రమే తింటే ఏమవుతుంది?' },
        fillBlanks: [
          { id: 'c3e-f1', sentence: { en: 'Dal, eggs, and milk are ___-building foods.', te: 'పప్పులు, గుడ్లు, పాలు ___ నిర్మాణ ఆహారాలు.' }, answer: 'body' },
          { id: 'c3e-f2', sentence: { en: 'Spinach and fruits protect us from falling ___.', te: 'ఆకుకూరలు, పండ్లు మనల్ని ___ బారిన పడకుండా కాపాడతాయి.' }, answer: 'sick' },
        ],
        matchPairs: [
          { id: 'c3e-m1', left: 'Rice & Ragi', right: 'Energy-giving (శక్తినిచ్చేవి)' },
          { id: 'c3e-m2', left: 'Dal & Eggs', right: 'Body-building (శరీర నిర్మాణం)' },
          { id: 'c3e-m3', left: 'Spinach & Guava', right: 'Protective (రక్షణ ఆహారం)' },
        ],
        writtenQuestions: [
          { id: 'c3e-w1', type: 'short', question: { en: 'Why should we cover drinking water pots?', te: 'త్రాగునీటి పాత్రలపై మూత ఎందుకు పెట్టాలి?' }, sampleAnswer: { en: 'Covering prevents dust, flies, and germs from entering our drinking water.', te: 'దుమ్ము, ఈగలు మరియు క్రిములు నీటిలో పడకుండా ఉండటానికి మూత పెట్టాలి.' } },
        ],
        quiz: [
          { id: 'c3e-q1', question: { en: 'Which food gives us quick energy to run and play?', te: 'ఆడుకోవడానికి శక్తినిచ్చే ఆహారం ఏది?' }, options: [{ en: 'Rice & millets', te: 'అన్నం & చిరుధాన్యాలు' }, { en: 'Water only', te: 'కేవలం నీరు' }, { en: 'Salt', te: 'ఉప్పు' }, { en: 'Soft drink', te: 'కూల్ డ్రింక్' }], correctIndex: 0, explanation: { en: 'Rice and millets are rich in carbohydrates for energy.', te: 'అన్నం, రాగి, జొన్నల్లో శక్తినిచ్చే పిండి పదార్థాలు ఉంటాయి.' } },
          { id: 'c3e-q2', question: { en: 'Dal and sprouts are rich in:', te: 'పప్పులు మరియు మొలకలలో ఎక్కువగా ఉండేవి:' }, options: [{ en: 'Proteins', te: 'ప్రోటీన్లు' }, { en: 'Plastic', te: 'ప్లాస్టిక్' }, { en: 'Sand', te: 'ఇసుక' }, { en: 'Chalk', te: 'చాక్' }], correctIndex: 0, explanation: { en: 'Proteins help build muscles and grow tall.', te: 'ప్రోటీన్లు కండరాల పెరుగుదలకు సహాయపడతాయి.' } },
          { id: 'c3e-q3', question: { en: 'How many glasses of clean water should kids drink roughly every day?', te: 'పిల్లలు రోజుకు సుమారు ఎన్ని గ్లాసుల శుభ్రమైన నీరు త్రాగాలి?' }, options: [{ en: '1 glass', te: '1 గ్లాసు' }, { en: '6–8 glasses', te: '6–8 గ్లాసులు' }, { en: 'Zero', te: 'సున్నా' }, { en: 'Only tea', te: 'టీ మాత్రమే' }], correctIndex: 1, explanation: { en: 'Drinking 6–8 glasses keeps the body fresh and hydrated.', te: 'రోజుకు 6–8 గ్లాసుల నీరు శరీరాన్ని ఆరోగ్యంగా ఉంచుతుంది.' } },
          { id: 'c3e-q4', question: { en: 'Which habit is best BEFORE eating food?', te: 'భోజనానికి ముందు చేయాల్సిన మంచి అలవాటు ఏది?' }, options: [{ en: 'Wash hands with soap', te: 'సబ్బుతో చేతులు కడుక్కోవడం' }, { en: 'Play in mud', te: 'మట్టిలో ఆడుకోవడం' }, { en: 'Skip water', te: 'నీళ్లు త్రాగకపోవడం' }, { en: 'Eat fast', te: 'త్వరగా మింగేయడం' }], correctIndex: 0, explanation: { en: 'Soap removes invisible germs from our hands.', te: 'సబ్బుతో చేతులు కడుక్కోవడం వల్ల క్రిములు తొలగిపోతాయి.' } },
        ],
        revisionNotes: [
          { en: 'Balanced Diet = Energy + Body-building + Protective foods + Clean water.', te: 'సమతుల్య ఆహారం = శక్తి + నిర్మాణం + రక్షణ ఆహారాలు + శుభ్రమైన నీరు.' },
        ],
      },
    },
  },

  // CLASS 4 — SOCIAL STUDIES
  {
    subjectId: 'c4-social',
    unitTitle: 'Directions, Compass & Maps of India (Built-In Full Lesson)',
    unitTitleTe: 'దిక్కులు, దిక్సూచి & భారతదేశ పటాలు',
    topic: {
      id: 'sc-c4-soc-directions',
      title: 'Four Main Directions, Compass Rose & Mapping India',
      titleTe: 'నాలుగు ప్రధాన దిక్కులు, దిక్సూచి & భారతదేశ పటం',
      durationMinutes: 25,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Beginner',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Locate North, South, East, West and the 4 sub-directions using the sunrise rule.', te: 'సూర్యోదయం ఆధారంగా 4 ప్రధాన దిక్కులు మరియు 4 మూలలను (ఉప దిక్కులు) గుర్తించడం.' },
          { en: 'Read direction cues on a map of India (AP, TS, Himalayas, Arabian Sea, Bay of Bengal).', te: 'భారతదేశ పటంలో ఉత్తరం, దక్షిణం, తూర్పు, పడమర వైపు ఏమున్నాయో చదవడం.' },
        ],
        introduction: {
          en: 'Stand facing the rising morning Sun — that is EAST! Behind you is WEST, to your left is NORTH, and to your right is SOUTH. Maps always keep North at the top.',
          te: 'ఉదయం సూర్యుడు ఉదయించే వైపు తిరిగి నిలబడితే అది తూర్పు! మీ వెనుక పడమర, ఎడమవైపు ఉత్తరం, కుడివైపు దక్షిణం. ప్రతి పటంలోనూ ఉత్తరం పైభాగంలో ఉంటుంది.',
        },
        visual: {
          kind: 'svg-india-directions',
          caption: { en: 'Interactive India Directions & Compass Lab: Tap N, S, E, W to explore Andhra Pradesh, Telangana & India!', te: 'ఇంటరాక్టివ్ భారతదేశ దిక్కుల పటం: N, S, E, W పై క్లిక్ చేసి చూడండి.' },
        },
        steps: [
          {
            heading: { en: '1. Main Directions & Sub-Directions', te: '1. దిక్కులు మరియు మూలలు' },
            body: { en: 'Between the 4 main directions sit 4 sub-directions.', te: '4 ప్రధాన దిక్కుల మధ్య 4 ఉప దిక్కులు (మూలలు) ఉంటాయి.' },
            bullets: [
              { en: 'Main: North (N / ఉత్తరం), South (S / దక్షిణం), East (E / తూర్పు), West (W / పడమర)', te: 'ప్రధాన దిక్కులు: ఉత్తరం, దక్షిణం, తూర్పు, పడమర' },
              { en: 'Sub: North-East (ఈశాన్యం), South-East (ఆగ్నేయం), South-West (నైరుతి), North-West (వాయవ్యం)', te: 'మూలలు: ఈశాన్యం, ఆగ్నేయం, నైరుతి, వాయవ్యం' },
            ],
          },
          {
            heading: { en: '2. Reading India on the Map', te: '2. భారతదేశ పటం చదవడం' },
            body: { en: 'Look at our interactive compass above: Himalayas in the North, Indian Ocean in the South, Bay of Bengal (AP coastline!) in the East, and Arabian Sea in the West.', te: 'ఉత్తరాన హిమాలయాలు, దక్షిణాన హిందూ మహాసముద్రం, తూర్పున బంగాళాఖాతం (ఆంధ్రప్రదేశ్ తీరం), పడమరన అరేబియా సముద్రం ఉన్నాయి.' },
          },
        ],
        realLifeExamples: [
          { en: 'Travelling from Hyderabad (Telangana) to Visakhapatnam (Andhra Pradesh) goes mostly South-East towards the Bay of Bengal.', te: 'హైదరాబాద్ నుండి విశాఖపట్నం ప్రయాణిస్తే మనం ఆగ్నేయం (తూర్పు తీరం) వైపు వెళ్తాము.' },
        ],
        activity: {
          title: { en: 'Draw a Classroom / Bedroom Direction Map', te: 'మీ గది దిక్కుల పటం గీయండి' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Independent activity',
          materials: ['Notebook', 'Pencil', 'Ruler'],
          howToIntroduce: { en: 'Ask a parent which window faces sunrise (East). Draw a small compass arrow pointing North at the top.', te: 'ఉదయం సూర్యరశ్మి వచ్చే కిటికీ (తూర్పు) గుర్తించి పైన ఉత్తరం ఉండేలా చిన్న పటం గీయండి.' },
          childParticipation: { en: 'Mark the door, bed, table, and window using N, S, E, W.', te: 'తలుపు, మంచం, టేబుల్ ఏ దిక్కున ఉన్నాయో గుర్తించండి.' },
          whatChildLearns: { en: 'Real-world map reading and spatial direction confidence.', te: 'పటాలను చదవడంలో స్పష్టమైన అవగాహన వస్తుంది.' },
          parentGuidance: { en: 'Quiz the child with "Walk 3 steps North, then 2 steps West!"', te: '"3 అడుగులు ఉత్తరం, 2 అడుగులు పడమర నడువు!" అని సరదా ఆట ఆడండి.' },
        },
        thinkPrompt: { en: 'If you stand facing South in the evening, on which side is the setting Sun?', te: 'సాయంత్రం మీరు దక్షిణం వైపు తిరిగి నిలబడితే సూర్యుడు అస్తమించే పడమర మీకు ఏ వైపు ఉంటుంది?' },
        fillBlanks: [
          { id: 'c4s-f1', sentence: { en: 'On almost every printed map, ___ is at the top.', te: 'దాదాపు ప్రతి పటంలోనూ పైభాగంలో ___ దిక్కు ఉంటుంది.' }, answer: 'North' },
          { id: 'c4s-f2', sentence: { en: 'Andhra Pradesh touches the Bay of ___ in the East.', te: 'ఆంధ్రప్రదేశ్ తూర్పున ___ ఖాతం తీరాన్ని కలిగి ఉంది.' }, answer: 'Bengal' },
        ],
        matchPairs: [
          { id: 'c4s-m1', left: 'North of India', right: 'Himalaya Mountains' },
          { id: 'c4s-m2', left: 'East of India', right: 'Bay of Bengal' },
          { id: 'c4s-m3', left: 'West of India', right: 'Arabian Sea' },
          { id: 'c4s-m4', left: 'South of India', right: 'Indian Ocean' },
        ],
        writtenQuestions: [
          { id: 'c4s-w1', type: 'short', question: { en: 'Name the four main directions and the four sub-directions.', te: 'నాలుగు ప్రధాన దిక్కులు మరియు నాలుగు ఉప దిక్కుల పేర్లు రాయండి.' }, sampleAnswer: { en: 'Main: North, South, East, West. Sub: NE, SE, SW, NW.', te: 'ప్రధాన: ఉత్తరం, దక్షిణం, తూర్పు, పడమర. ఉప: ఈశాన్యం, ఆగ్నేయం, నైరుతి, వాయవ్యం.' } },
        ],
        quiz: [
          { id: 'c4s-q1', question: { en: 'Which instrument always points North?', te: 'ఎల్లప్పుడూ ఉత్తరం వైపు చూపే పరికరం ఏది?' }, options: [{ en: 'Compass', te: 'దిక్సూచి' }, { en: 'Thermometer', te: 'థర్మామీటర్' }, { en: 'Scale', te: 'స్కేలు' }, { en: 'Clock', te: 'గడియారం' }], correctIndex: 0, explanation: { en: 'A magnetic compass needle always aligns North-South.', te: 'దిక్సూచి సూది ఎప్పుడూ ఉత్తర–దక్షిణ దిశల్లో ఉంటుంది.' } },
          { id: 'c4s-q2', question: { en: 'Which sea lies to the WEST of India?', te: 'భారతదేశానికి పడమర వైపు ఉన్న సముద్రం ఏది?' }, options: [{ en: 'Bay of Bengal', te: 'బంగాళాఖాతం' }, { en: 'Arabian Sea', te: 'అరేబియా సముద్రం' }, { en: 'Red Sea', te: 'ఎర్ర సముద్రం' }, { en: 'Black Sea', te: 'నల్ల సముద్రం' }], correctIndex: 1, explanation: { en: 'Arabian Sea borders the western coast of India.', te: 'భారతదేశ పశ్చిమ తీరంలో అరేబియా సముద్రం ఉంది.' } },
          { id: 'c4s-q3', question: { en: 'The direction between North and East is called:', te: 'ఉత్తరానికి, తూర్పుకు మధ్య ఉండే మూల పేరు:' }, options: [{ en: 'South-West', te: 'నైరుతి' }, { en: 'North-East', te: 'ఈశాన్యం' }, { en: 'South-East', te: 'ఆగ్నేయం' }, { en: 'North-West', te: 'వాయవ్యం' }], correctIndex: 1, explanation: { en: 'North + East = North-East (ఈశాన్యం).', te: 'ఉత్తరం + తూర్పు = ఈశాన్యం.' } },
          { id: 'c4s-q4', question: { en: 'If East is in front of you, which direction is behind you?', te: 'మీ ముందు తూర్పు ఉంటే వెనుక ఏ దిక్కు?' }, options: [{ en: 'North', te: 'ఉత్తరం' }, { en: 'South', te: 'దక్షిణం' }, { en: 'West', te: 'పడమర' }, { en: 'North-East', te: 'ఈశాన్యం' }], correctIndex: 2, explanation: { en: 'West is always directly opposite East.', te: 'తూర్పుకు సరిగ్గా ఎదురుగా పడమర ఉంటుంది.' } },
        ],
        revisionNotes: [
          { en: 'Rising Sun = East · Opposite = West · Left = North · Right = South.', te: 'సూర్యోదయం = తూర్పు · వెనుక = పడమర · ఎడమ = ఉత్తరం · కుడి = దక్షిణం.' },
        ],
      },
    },
  },

  // CLASS 5 — SCIENCE
  {
    subjectId: 'c5-science',
    unitTitle: 'How Plants Make Food (Built-In Full Lesson)',
    unitTitleTe: 'మొక్కలు ఆహారాన్ని ఎలా తయారు చేసుకుంటాయి?',
    topic: {
      id: 'sc-c5-sci-photo',
      title: 'Photosynthesis — How Green Leaves Cook Food',
      titleTe: 'కిరణజన్య సంయోగక్రియ — ఆకుపచ్చ ఆకులు ఆహారం తయారీ',
      durationMinutes: 25,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Intermediate',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'List the 4 ingredients needed for photosynthesis: sunlight, water, CO₂, and chlorophyll.', te: 'కిరణజన్య సంయోగక్రియకు అవసరమైన 4 అంశాలను (సూర్యకాంతి, నీరు, CO₂, క్లోరోఫిల్) గుర్తించడం.' },
          { en: 'Explain what plants produce: food (glucose/starch) and life-giving oxygen.', te: 'మొక్కలు తయారు చేసే ఆహారం (గ్లూకోజ్) మరియు విడుదల చేసే ఆక్సిజన్ గురించి వివరించడం.' },
        ],
        introduction: {
          en: 'Green leaves are nature’s solar kitchens! Using sunlight, water from roots, carbon dioxide from air, and green pigment chlorophyll, leaves prepare food for the entire plant and release fresh oxygen for us to breathe.',
          te: 'ఆకుపచ్చని ఆకులే ప్రకృతి యొక్క వంటశాలలు! సూర్యకాంతి, వేర్ల ద్వారా నీరు, గాలిలోని కార్బన్ డై ఆక్సైడ్, క్లోరోఫిల్ సహాయంతో మొక్కలు ఆహారం తయారు చేసుకుని మనకు ఆక్సిజన్ ఇస్తాయి.',
        },
        visual: {
          kind: 'svg-photosynthesis',
          caption: { en: 'Interactive Photosynthesis Lab: Toggle Sunlight ON/OFF to watch Oxygen bubbles & Starch production!', te: 'ఇంటరాక్టివ్ కిరణజన్య సంయోగక్రియ పటం: సూర్యకాంతి ON/OFF చేసి ఆక్సిజన్ ఉత్పత్తిని చూడండి.' },
        },
        steps: [
          {
            heading: { en: '1. The Photosynthesis Equation', te: '1. కిరణజన్య సంయోగక్రియ సమీకరణం' },
            body: { en: 'Carbon Dioxide (CO₂) + Water (H₂O) —[Sunlight + Chlorophyll]→ Glucose (Food) + Oxygen (O₂).', te: 'కార్బన్ డై ఆక్సైడ్ + నీరు —[సూర్యకాంతి + క్లోరోఫిల్]→ గ్లూకోజ్ (ఆహారం) + ఆక్సిజన్.' },
          },
          {
            heading: { en: '2. Role of Stomata & Roots', te: '2. పత్రరంధ్రాలు & వేర్ల పాత్ర' },
            body: { en: 'Tiny pores called stomata under leaves take in CO₂ and release O₂. Roots absorb water and minerals from soil.', te: 'ఆకు కింది భాగంలో ఉండే పత్రరంధ్రాలు CO₂ లోపలికి తీసుకుని O₂ వదులుతాయి. వేర్లు నేల నుండి నీటిని పీల్చుకుంటాయి.' },
          },
        ],
        realLifeExamples: [
          { en: 'A houseplant kept in a dark cupboard turns pale and weak because it cannot do photosynthesis without light.', te: 'చీకటి గదిలో పెట్టిన మొక్క సూర్యకాంతి లేక పాలిపోయి బలహీనమవుతుంది.' },
        ],
        activity: {
          title: { en: 'Window Leaf Sunlight Observation', te: 'కిటికీ దగ్గర మొక్క పరిశీలన' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Independent observation',
          materials: ['Small potted plant', 'Notebook', 'Pencil'],
          howToIntroduce: { en: 'Keep a healthy potted plant near a sunny window for 3 days.', te: 'ఒక చిన్న కుండీ మొక్కను 3 రోజులు సూర్యకాంతి వచ్చే కిటికీ దగ్గర ఉంచండి.' },
          childParticipation: { en: 'Notice which direction the leaves tilt toward sunlight and sketch one leaf showing veins.', te: 'ఆకులు ఏ వైపు తిరుగుతున్నాయో గమనించి ఈనెలతో ఆకు బొమ్మ గీయండి.' },
          whatChildLearns: { en: 'Plants actively seek sunlight to prepare food.', te: 'మొక్కలు ఆహారం కోసం సూర్యకాంతి వైపు మొగ్గు చూపుతాయని తెలుసుకుంటారు.' },
          parentGuidance: { en: 'Water the soil gently every morning together.', te: 'ప్రతిరోజూ ఉదయం మొక్కకు కొద్దిగా నీరు పోయడం అలవాటు చేయండి.' },
        },
        thinkPrompt: { en: 'Why do humans and animals depend completely on green plants to stay alive?', te: 'మనుషులు, జంతువులు బ్రతకడానికి ఆకుపచ్చని మొక్కలపై పూర్తిగా ఎందుకు ఆధారపడతాము?' },
        fillBlanks: [
          { id: 'c5s-f1', sentence: { en: 'The green pigment inside leaves is called ___.', te: 'ఆకుల్లోని ఆకుపచ్చని పదార్థాన్ని ___ అంటారు.' }, answer: 'chlorophyll' },
          { id: 'c5s-f2', sentence: { en: 'During photosynthesis, plants release ___ gas into the air.', te: 'కిరణజన్య సంయోగక్రియలో మొక్కలు గాలిలోకి ___ వాయువును విడుదల చేస్తాయి.' }, answer: 'oxygen' },
        ],
        matchPairs: [
          { id: 'c5s-m1', left: 'Roots', right: 'Absorb water & minerals' },
          { id: 'c5s-m2', left: 'Stomata', right: 'Exchange CO₂ and O₂' },
          { id: 'c5s-m3', left: 'Chlorophyll', right: 'Traps sunlight energy' },
        ],
        writtenQuestions: [
          { id: 'c5s-w1', type: 'short', question: { en: 'Write the word equation for photosynthesis.', te: 'కిరణజన్య సంయోగక్రియ పద సమీకరణం రాయండి.' }, sampleAnswer: { en: 'Carbon dioxide + Water --(Sunlight, Chlorophyll)--> Glucose + Oxygen.', te: 'CO₂ + నీరు --(సూర్యకాంతి, క్లోరోఫిల్)--> గ్లూకోజ్ + ఆక్సిజన్.' } },
        ],
        quiz: [
          { id: 'c5s-q1', question: { en: 'Which part of a plant is known as its "food factory"?', te: 'మొక్క యొక్క "ఆహార కర్మాగారం" అని దేనిని అంటారు?' }, options: [{ en: 'Leaf', te: 'ఆకు' }, { en: 'Flower', te: 'పువ్వు' }, { en: 'Bark', te: 'బెరడు' }, { en: 'Thorn', te: 'ముల్లు' }], correctIndex: 0, explanation: { en: 'Green leaves contain chlorophyll and make food.', te: 'ఆకుల్లో క్లోరోఫిల్ ఉండటం వల్ల అవి ఆహారం తయారు చేస్తాయి.' } },
          { id: 'c5s-q2', question: { en: 'Which gas do plants TAKE IN during photosynthesis?', te: 'కిరణజన్య సంయోగక్రియలో మొక్కలు లోపలికి తీసుకునే వాయువు:' }, options: [{ en: 'Carbon dioxide', te: 'కార్బన్ డై ఆక్సైడ్' }, { en: 'Nitrogen', te: 'నత్రజని' }, { en: 'Smoke', te: 'పొగ' }, { en: 'Argon', te: 'ఆర్గాన్' }], correctIndex: 0, explanation: { en: 'CO₂ enters through leaf stomata.', te: 'పత్రరంధ్రాల ద్వారా CO₂ లోపలికి వెళ్తుంది.' } },
          { id: 'c5s-q3', question: { en: 'Which gas is released by green plants in sunlight?', te: 'సూర్యకాంతిలో మొక్కలు విడుదల చేసే వాయువు:' }, options: [{ en: 'Oxygen', te: 'ఆక్సిజన్' }, { en: 'Carbon monoxide', te: 'కార్బన్ మోనాక్సైడ్' }, { en: 'Methane', te: 'మీథేన్' }, { en: 'Steam', te: 'నీటి ఆవిరి' }], correctIndex: 0, explanation: { en: 'Oxygen is released as a vital by-product.', te: 'మొక్కలు ప్రాణవాయువైన ఆక్సిజన్‌ను విడుదల చేస్తాయి.' } },
          { id: 'c5s-q4', question: { en: 'Tiny breathing pores under a leaf are called:', te: 'ఆకు కింద ఉండే సూక్ష్మ రంధ్రాల పేరు:' }, options: [{ en: 'Stomata', te: 'పత్రరంధ్రాలు' }, { en: 'Seeds', te: 'విత్తనాలు' }, { en: 'Petals', te: 'రేకులు' }, { en: 'Fibres', te: 'పీచు' }], correctIndex: 0, explanation: { en: 'Stomata control gas exchange.', te: 'పత్రరంధ్రాల ద్వారా వాయువుల మార్పిడి జరుగుతుంది.' } },
        ],
        revisionNotes: [
          { en: 'Inputs: Sunlight + Water + CO₂ + Chlorophyll. Outputs: Glucose + Oxygen.', te: 'అవసరమైనవి: కాంతి + నీరు + CO₂ + క్లోరోఫిల్. వచ్చేవి: ఆహారం + ఆక్సిజన్.' },
        ],
      },
    },
  },

  // CLASS 6 — HINDI
  {
    subjectId: 'c6-hin',
    unitTitle: 'Hindi Varnamala & Matras (Built-In Full Lesson)',
    unitTitleTe: 'హిందీ వర్ణమాల & మాత్రలు',
    topic: {
      id: 'sc-c6-hin-varnamala',
      title: 'Hindi Vowels (Swar), Consonants (Vyanjan) & Matras',
      titleTe: 'హిందీ స్వర్ (అచ్చులు), వ్యంజన్ (హల్లులు) & మాత్రలు',
      durationMinutes: 25,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Intermediate',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Read and pronounce Hindi vowels (अ–अः) and matra symbols accurately.', te: 'హిందీ అచ్చులను (अ–अः) మరియు వాటి మాత్రలను సరిగ్గా చదవడం.' },
          { en: 'Connect Hindi letters smoothly with their matching Telugu sound.', te: 'ప్రతి హిందీ అక్షరాన్ని దానికి సరిపోయే తెలుగు ధ్వనితో పోల్చి నేర్చుకోవడం.' },
        ],
        introduction: {
          en: 'Because Telugu and Hindi share the exact same ancient phonetic sound order (अ/అ, क/క, च/చ, त/త, प/ప), Telugu students can master Hindi reading super fast!',
          te: 'తెలుగు మరియు హిందీ అక్షరాల ధ్వని క్రమం ఒకేలా ఉంటుంది (अ/అ, क/క, च/చ, त/త, प/ప). అందుకే తెలుగు పిల్లలు హిందీని చాలా త్వరగా నేర్చుకోగలరు!',
        },
        visual: {
          kind: 'svg-hindi-varnamala',
          caption: { en: 'Interactive Hindi Varnamala Board: Tap vowels to hear/see Telugu sound equivalents & example words!', te: 'ఇంటరాక్టివ్ హిందీ వర్ణమాల బోర్డ్: అక్షరాలపై క్లిక్ చేసి తెలుగు అర్థాలు చూడండి.' },
        },
        steps: [
          {
            heading: { en: '1. Swar (Vowels) & Telugu Twins', te: '1. స్వర్ (అచ్చులు) — తెలుగు సమానాలు' },
            body: { en: 'अ (అ), आ (ఆ), इ (ఇ), ई (ఈ), उ (ఉ), ऊ (ఊ), ऋ (ఋ), ए (ఏ), ऐ (ఐ), ओ (ఒ/ఓ), औ (ఔ), अं (అం), अः (అః).', te: 'अ(అ), आ(ఆ), इ(ఇ), ई(ఈ), उ(ఉ), ऊ(ఊ), ऋ(ఋ), ए(ఏ), ऐ(ఐ), ओ(ఓ), औ(ఔ), अं(అం), अः(అః).' },
          },
          {
            heading: { en: '2. Matras (Vowel Signs)', te: '2. మాత్రలు (గుణింతాల గుర్తులు)' },
            body: { en: 'When vowels attach to consonants like क (క), they form Barakhadi: क का कि की कु कू के कै को कौ कं कः.', te: 'హల్లుకు అచ్చు గుర్తులు కలిస్తే హిందీ గుణింతాలు అవుతాయి: क(క), का(కా), कि(కి), की(కీ), कु(కు), कू(కూ).' },
          },
        ],
        realLifeExamples: [
          { en: 'क + म + ल = कमल (Lotus / తామరపువ్వు).', te: 'क + म + ल = कमल (కమలం / తామరపువ్వు).' },
          { en: 'घ + र = घर (Home / ఇల్లు), फ + ल = फल (Fruit / పండు).', te: 'घर = ఇల్లు, फल = పండు, जल = నీరు.' },
        ],
        activity: {
          title: { en: 'Build 5 Two-Letter Hindi Words', te: '5 రెండు అక్షరాల హిందీ పదాలు రాయండి' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Independent writing activity',
          materials: ['Ruled notebook', 'Pencil'],
          howToIntroduce: { en: 'Join consonants without matras first: घर, जल, फल, मन, बस.', te: 'మొదట గుణింతాలు లేని పదాలు రాయండి: घर, जल, फल, मन, बस.' },
          childParticipation: { en: 'Draw a tiny top line (Shirorekha) neatly over every word and write Telugu + English meaning.', te: 'ప్రతి పదం పైన చక్కని గీత (శిరోరేఖ) గీసి తెలుగు & ఇంగ్లీష్ అర్థం రాయండి.' },
          whatChildLearns: { en: 'Confident Devanagari reading and neat handwriting.', te: 'హిందీ చదవడం మరియు అందమైన దస్తూరి అలవడుతుంది.' },
          parentGuidance: { en: 'Practice reading 5 words aloud daily before homework.', te: 'రోజూ 5 హిందీ పదాలు బిగ్గరగా చదివించండి.' },
        },
        thinkPrompt: { en: 'Why is the horizontal top line (Shirorekha) drawn over Hindi words?', te: 'హిందీ పదాల పైన అడ్డంగా గీత (శిరోరేఖ) ఎందుకు గీస్తారు?' },
        fillBlanks: [
          { id: 'c6h-f1', sentence: { en: 'The Hindi word for "water" is ___ (जल).', te: 'హిందీలో "నీరు" ను ___ (जल) అంటారు.' }, answer: 'jal' },
          { id: 'c6h-f2', sentence: { en: 'Vowels in Hindi are called ___.', te: 'హిందీలో అచ్చులను ___ అంటారు.' }, answer: 'swar' },
        ],
        matchPairs: [
          { id: 'c6h-m1', left: 'घर (Ghar)', right: 'Home (ఇల్లు)' },
          { id: 'c6h-m2', left: 'जल (Jal)', right: 'Water (నీరు)' },
          { id: 'c6h-m3', left: 'फल (Phal)', right: 'Fruit (పండు)' },
          { id: 'c6h-m4', left: 'कमल (Kamal)', right: 'Lotus (తామర)' },
        ],
        writtenQuestions: [
          { id: 'c6h-w1', type: 'short', question: { en: 'Write the first 6 Barakhadi forms of क (क to कू).', te: 'क గుణింతంలోని మొదటి 6 రూపాలు (क నుండి कू వరకు) రాయండి.' }, sampleAnswer: { en: 'क, का, कि, की, कु, कू.', te: 'क, का, कि, की, कु, कू.' } },
        ],
        quiz: [
          { id: 'c6h-q1', question: { en: 'What does "फल" (Phal) mean?', te: '"फल" అర్థం ఏమిటి?' }, options: [{ en: 'Fruit', te: 'పండు' }, { en: 'Road', te: 'రోడ్డు' }, { en: 'Sky', te: 'ఆకాశం' }, { en: 'Book', te: 'పుస్తకం' }], correctIndex: 0, explanation: { en: 'फल means fruit.', te: 'फल అంటే పండు.' } },
          { id: 'c6h-q2', question: { en: 'Which Telugu letter matches the Hindi letter क?', te: 'హిందీ అక్షరం क ఏ తెలుగు అక్షరానికి సమానం?' }, options: [{ en: 'గ', te: 'గ' }, { en: 'క', te: 'క' }, { en: 'చ', te: 'చ' }, { en: 'ప', te: 'ప' }], correctIndex: 1, explanation: { en: 'क sounds like క (ka).', te: 'क ధ్వని క.' } },
          { id: 'c6h-q3', question: { en: 'What is the meaning of "घर" (Ghar)?', te: '"घर" అర్థం:' }, options: [{ en: 'School', te: 'బడి' }, { en: 'Home', te: 'ఇల్లు' }, { en: 'Tree', te: 'చెట్టు' }, { en: 'Sun', te: 'సూర్యుడు' }], correctIndex: 1, explanation: { en: 'घर means home / house.', te: 'घर అంటే ఇల్లు.' } },
          { id: 'c6h-q4', question: { en: 'Which symbol represents the "aa" matra (आ की मात्रा)?', te: 'आ మాత్ర గుర్తు ఏది?' }, options: [{ en: 'ा', te: 'ा' }, { en: 'ि', te: 'ि' }, { en: 'ु', te: 'ु' }, { en: 'े', te: 'े' }], correctIndex: 0, explanation: { en: 'क + ा = का (ka + aa = kaa).', te: 'क + ा = का.' } },
        ],
        revisionNotes: [
          { en: 'Swar (अ–अः) = Vowels · Vyanjan (क–ह) = Consonants.', te: 'స్వర్ = అచ్చులు · వ్యంజన్ = హల్లులు.' },
          { en: 'Two-letter starters: घर (Home), जल (Water), फल (Fruit), बस (Bus).', te: 'घर (ఇల్లు), जल (నీరు), फल (పండు), बस (బస్సు).' },
        ],
      },
    },
  },

  // CLASS 7 — MATHS
  {
    subjectId: 'c7-mat',
    unitTitle: 'Simple Linear Equations (Built-In Full Lesson)',
    unitTitleTe: 'సరళ సమీకరణాలు (త్రాసు పద్ధతి)',
    topic: {
      id: 'sc-c7-mat-eq',
      title: 'Simple Equations & Geometry Angles Lab',
      titleTe: 'సరళ సమీకరణాలు & కోణాల కొలత',
      durationMinutes: 30,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Intermediate',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Solve one-variable linear equations using the balance (transposition) method.', te: 'త్రాసు పద్ధతిలో ఒక చరరాశి గల సరళ సమీకరణాలను సాధించడం.' },
          { en: 'Identify acute, right, obtuse, and straight angles visually.', te: 'అల్ప, లంబ, అధిక మరియు సరళ కోణాలను గుర్తించడం.' },
        ],
        introduction: {
          en: 'An equation works exactly like a balanced weighing scale: Left Hand Side (LHS) = Right Hand Side (RHS). Whatever you add, subtract, multiply, or divide on one side, do the exact same on the other!',
          te: 'సమీకరణం ఒక సమతుల్యమైన త్రాసు లాంటిది: ఎడమ వైపు (LHS) = కుడి వైపు (RHS). ఒక వైపు ఏ మార్పు చేసినా రెండవ వైపు కూడా అదే చేయాలి!',
        },
        visual: {
          kind: 'svg-geometry-angles',
          caption: { en: 'Interactive Angles & Protractor Lab: Slide angle degrees to see Acute, Right, Obtuse & Straight!', te: 'ఇంటరాక్టివ్ కోణాల ల్యాబ్: డిగ్రీలు మార్చి కోణాల రకాలను చూడండి.' },
        },
        steps: [
          {
            heading: { en: '1. Transposition Shortcuts', te: '1. పక్షాంతరం (Transposition) నియమాలు' },
            body: { en: 'Moving a term across the equals (=) sign reverses its operation.', te: 'సమానం (=) గుర్తును దాటినప్పుడు గుర్తు వ్యతిరేకంగా మారుతుంది.' },
            bullets: [
              { en: '+ moves across as −   (x + 5 = 12 → x = 12 − 5 = 7)', te: '+ అటు వెళ్తే − అవుతుంది' },
              { en: '− moves across as +   (x − 4 = 9 → x = 9 + 4 = 13)', te: '− అటు వెళ్తే + అవుతుంది' },
              { en: '× moves across as ÷   (3x = 18 → x = 18 ÷ 3 = 6)', te: '× అటు వెళ్తే ÷ అవుతుంది' },
              { en: '÷ moves across as ×   (x/4 = 5 → x = 5 × 4 = 20)', te: '÷ అటు వెళ్తే × అవుతుంది' },
            ],
          },
          {
            heading: { en: '2. Angle Pairs Sum Equation', te: '2. కోణాల జతల సమీకరణాలు' },
            body: { en: 'Two angles on a straight line add up to 180° (linear pair): if one is 65°, then x + 65 = 180 → x = 115°.', te: 'సరళ రేఖపై కోణాల మొత్తం 180°. ఒకటి 65° అయితే x + 65 = 180 → x = 115°.' },
          },
        ],
        realLifeExamples: [
          { en: 'I bought 2 notebooks for ₹50 total. Equation: 2x = 50 → x = ₹25 per notebook.', te: '2 నోట్‌బుక్స్ ధర ₹50 అయితే 2x = 50 → ఒక్కోటి ₹25.' },
        ],
        activity: {
          title: { en: 'Verify Your Solution by Substitution', te: 'జవాబును తిరిగి ప్రతిక్షేపించి సరిచూసుకోండి' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Independent math drill',
          materials: ['Notebook', 'Pencil'],
          howToIntroduce: { en: 'Solve 3x + 4 = 19, then plug x back into the LHS.', te: '3x + 4 = 19 సాధించి, వచ్చిన x విలువను మళ్లీ ఎడమ వైపు ఉంచి 19 వస్తుందో చూడండి.' },
          childParticipation: { en: 'Check: 3(5) + 4 = 15 + 4 = 19 = RHS! Verified!', te: '3(5) + 4 = 19 — కుడి వైపుకు సమానం!' },
          whatChildLearns: { en: 'Zero careless errors in exams through self-checking.', te: 'పరీక్షల్లో తప్పులు లేకుండా సొంతంగా సరిచూసుకునే నైపుణ్యం.' },
          parentGuidance: { en: 'Encourage kids to write each step neatly on a new line.', te: 'ప్రతి స్టెప్ కొత్త లైన్‌లో నీట్‌గా రాయమని ప్రోత్సహించండి.' },
        },
        thinkPrompt: { en: 'If two complementary angles are equal (x + x = 90°), what is the size of each angle?', te: 'రెండు పూరక కోణాలు సమానమైతే (x + x = 90°), ఒక్కో కోణం ఎంత?' },
        fillBlanks: [
          { id: 'c7m-f1', sentence: { en: 'In 2x = 14, the value of x is ___.', te: '2x = 14 అయితే x విలువ ___.' }, answer: '7' },
          { id: 'c7m-f2', sentence: { en: 'A straight angle measures ___ degrees.', te: 'సరళ కోణం కొలత ___ డిగ్రీలు.' }, answer: '180' },
        ],
        matchPairs: [
          { id: 'c7m-m1', left: 'x + 6 = 15', right: 'x = 9' },
          { id: 'c7m-m2', left: '4x = 28', right: 'x = 7' },
          { id: 'c7m-m3', left: 'Right Angle', right: '90°' },
          { id: 'c7m-m4', left: 'Straight Angle', right: '180°' },
        ],
        writtenQuestions: [
          { id: 'c7m-w1', type: 'short', question: { en: 'Solve: 5x − 3 = 22 and check your answer.', te: 'సాధించండి: 5x − 3 = 22 మరియు సరిచూసుకోండి.' }, sampleAnswer: { en: '5x = 22 + 3 = 25 → x = 25 / 5 = 5. Check: 5(5) − 3 = 22.', te: '5x = 25 → x = 5. సరిచూపు: 25 − 3 = 22.' } },
        ],
        quiz: [
          { id: 'c7m-q1', question: { en: 'Solve: x + 9 = 17', te: 'x + 9 = 17 అయితే x ఎంత?' }, options: [{ en: '7', te: '7' }, { en: '8', te: '8' }, { en: '9', te: '9' }, { en: '26', te: '26' }], correctIndex: 1, explanation: { en: 'x = 17 − 9 = 8.', te: '17 − 9 = 8.' } },
          { id: 'c7m-q2', question: { en: 'Solve: 3x = 27', te: '3x = 27 అయితే x ఎంత?' }, options: [{ en: '6', te: '6' }, { en: '8', te: '8' }, { en: '9', te: '9' }, { en: '24', te: '24' }], correctIndex: 2, explanation: { en: 'x = 27 ÷ 3 = 9.', te: '27 ÷ 3 = 9.' } },
          { id: 'c7m-q3', question: { en: 'An angle measuring 120° is called:', te: '120° కోణాన్ని ఏమంటారు?' }, options: [{ en: 'Acute', te: 'అల్ప కోణం' }, { en: 'Right', te: 'లంబ కోణం' }, { en: 'Obtuse', te: 'అధిక కోణం' }, { en: 'Zero', te: 'శూన్య కోణం' }], correctIndex: 2, explanation: { en: 'Angles between 90° and 180° are obtuse.', te: '90° నుండి 180° మధ్య కోణం అధిక కోణం.' } },
          { id: 'c7m-q4', question: { en: 'When + shifts to the other side of =, it becomes:', te: '+ గుర్తు = అవతలికి వెళితే ఏమవుతుంది?' }, options: [{ en: '−', te: '−' }, { en: '×', te: '×' }, { en: '÷', te: '÷' }, { en: '=', te: '=' }], correctIndex: 0, explanation: { en: 'Addition reverses into subtraction.', te: 'కూడిక వ్యవకలనంగా మారుతుంది.' } },
        ],
        revisionNotes: [
          { en: 'Balance rule: Same operation on LHS and RHS keeps equality true.', te: 'త్రాసు నియమం: LHS & RHS రెండింటికీ ఒకే మార్పు చేయాలి.' },
          { en: 'Acute < 90° · Right = 90° · Obtuse 90°–180° · Straight = 180°.', te: 'అల్ప < 90° · లంబ = 90° · అధిక 90°–180° · సరళ = 180°.' },
        ],
      },
    },
  },

  // CLASS 7 — PHYSICAL SCIENCE
  {
    subjectId: 'c7-phy',
    unitTitle: 'Acids, Bases & Salts (Built-In Full Lesson)',
    unitTitleTe: 'ఆమ్లాలు, క్షారాలు & లవణాలు',
    topic: {
      id: 'sc-c7-phy-acids',
      title: 'Acids, Bases, Natural Indicators & Neutralization',
      titleTe: 'ఆమ్లాలు, క్షారాలు, సహజ సూచికలు & తటస్థీకరణ',
      durationMinutes: 25,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Intermediate',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Differentiate acidic and basic substances using taste clues and litmus/turmeric indicators.', te: 'లిట్మస్, పసుపు సూచికల ద్వారా ఆమ్లాలు మరియు క్షారాలను వేరుచేయడం.' },
          { en: 'Explain neutralization reaction: Acid + Base → Salt + Water + Heat.', te: 'తటస్థీకరణ చర్య (ఆమ్లం + క్షారం → లవణం + నీరు) వివరించడం.' },
        ],
        introduction: {
          en: 'Lemon juice tastes sour because of citric acid, while soap feels slippery because it is a base. Indicators like litmus paper and turmeric tell us whether a substance is acidic or basic — safely, without tasting!',
          te: 'నిమ్మరసం పుల్లగా ఉండటానికి కారణం సిట్రిక్ ఆమ్లం; సబ్బు జారుడుగా ఉండటానికి కారణం క్షారం. రుచి చూడకుండానే లిట్మస్ కాగితం, పసుపు ద్వారా వీటిని గుర్తించవచ్చు.',
        },
        visual: {
          kind: 'svg-baking-science',
          caption: { en: 'Kitchen Acid-Base Reaction Lab: Explore vinegar, baking soda & fizzing neutralization!', te: 'ఆమ్ల–క్షార చర్య ల్యాబ్: బేకింగ్ సోడా & తటస్థీకరణ చర్యను చూడండి.' },
        },
        steps: [
          {
            heading: { en: '1. Litmus & Turmeric Indicator Table', te: '1. లిట్మస్ & పసుపు పరీక్షలు' },
            body: { en: 'Memorize these two classic color flips for exams!', te: 'పరీక్షల కోసం ఈ రంగు మార్పులను గుర్తుంచుకోండి.' },
            bullets: [
              { en: 'Acid: Turns BLUE litmus → RED. Turmeric stays yellow.', te: 'ఆమ్లం: నీలి లిట్మస్‌ను ఎరుపుగా మారుస్తుంది.' },
              { en: 'Base: Turns RED litmus → BLUE. Turmeric turns reddish-brown.', te: 'క్షారం: ఎర్ర లిట్మస్‌ను నీలంగా, పసుపును ఎర్రగా మారుస్తుంది.' },
              { en: 'Neutral (water/salt): No color change.', te: 'తటస్థం (నీరు/ఉప్పు): రంగు మారదు.' },
            ],
          },
          {
            heading: { en: '2. Everyday Neutralization', te: '2. నిత్యజీవితంలో తటస్థీకరణ' },
            body: { en: 'Acid + Base → Salt + Water. Example: Antacids (milk of magnesia) neutralize excess stomach acid; baking soda soothes acidic ant bites.', te: 'కడుపులో ఆమ్లత్వం తగ్గడానికి యాంటాసిడ్లు, చీమ కుట్టినప్పుడు బేకింగ్ సోడా వాడతారు.' },
          },
        ],
        realLifeExamples: [
          { en: 'A yellow turmeric curry stain on a white shirt turns red when soap (a base) is rubbed on it!', te: 'తెల్ల చొక్కాపై పసుపు మరకకు సబ్బు (క్షారం) రాస్తే అది ఎర్రగా మారుతుంది!' },
        ],
        activity: {
          title: { en: 'Turmeric Paper Indicator Card', te: 'పసుపు కాగితపు సూచిక తయారీ' },
          adultSupervisionRequired: true,
          supervisionLabel: 'Parent supervision recommended',
          materials: ['Turmeric paste', 'White paper strip', 'Lemon drop', 'Soap water drop'],
          howToIntroduce: { en: 'Brush turmeric paste gently onto white paper and let it dry.', te: 'తెల్ల కాగితంపై పసుపు పేస్ట్ పూసి ఆరనివ్వండి.' },
          childParticipation: { en: 'Touch one drop of soap water (turns brick-red) and one drop of lemon juice (stays yellow).', te: 'సబ్బు నీటి చుక్క (ఎరుపు), నిమ్మరసం చుక్క (పసుపు) తేడా గమనించండి.' },
          whatChildLearns: { en: 'Hands-on natural indicator chemistry.', te: 'రసాయన సూచికల పనితీరును ప్రత్యక్షంగా చూస్తారు.' },
          parentGuidance: { en: 'Use only mild kitchen items; never test unknown chemicals.', te: 'వంటగదిలోని నిమ్మరసం, సబ్బు మాత్రమే వాడండి.' },
        },
        thinkPrompt: { en: 'Why does a farmer sometimes add quicklime (a base) to acidic soil?', te: 'రైతు ఆమ్ల స్వభావం ఉన్న నేలలో సున్నం (క్షారం) ఎందుకు కలుపుతాడు?' },
        fillBlanks: [
          { id: 'c7p-f1', sentence: { en: 'Acids turn blue litmus paper ___.', te: 'ఆమ్లాలు నీలి లిట్మస్ కాగితాన్ని ___ రంగులోకి మారుస్తాయి.' }, answer: 'red' },
          { id: 'c7p-f2', sentence: { en: 'Acid + Base produces Salt + ___.', te: 'ఆమ్లం + క్షారం → లవణం + ___.' }, answer: 'water' },
        ],
        matchPairs: [
          { id: 'c7p-m1', left: 'Lemon Juice', right: 'Citric Acid' },
          { id: 'c7p-m2', left: 'Curd', right: 'Lactic Acid' },
          { id: 'c7p-m3', left: 'Soap Solution', right: 'Base (క్షారం)' },
          { id: 'c7p-m4', left: 'Pure Water', right: 'Neutral (తటస్థం)' },
        ],
        writtenQuestions: [
          { id: 'c7p-w1', type: 'short', question: { en: 'Why is baking soda rubbed on an ant bite?', te: 'చీమ కుట్టిన చోట బేకింగ్ సోడా ఎందుకు రాస్తారు?' }, sampleAnswer: { en: 'Ant stings inject formic acid. Baking soda (a base) neutralizes the acid and relieves pain.', te: 'చీమ కుడితే ఫార్మిక్ ఆమ్లం శరీరంలోకి వెళ్తుంది. బేకింగ్ సోడా (క్షారం) దానిని తటస్థం చేసి మంట తగ్గిస్తుంది.' } },
        ],
        quiz: [
          { id: 'c7p-q1', question: { en: 'Which acid is present in curd?', te: 'పెరుగులో ఉండే ఆమ్లం ఏది?' }, options: [{ en: 'Lactic acid', te: 'లాక్టిక్ ఆమ్లం' }, { en: 'Hydrochloric acid', te: 'హైడ్రోక్లోరిక్' }, { en: 'Sulfuric acid', te: 'సల్ఫ్యూరిక్' }, { en: 'Nitric acid', te: 'నైట్రిక్' }], correctIndex: 0, explanation: { en: 'Curd contains gentle lactic acid.', te: 'పెరుగులో లాక్టిక్ ఆమ్లం ఉంటుంది.' } },
          { id: 'c7p-q2', question: { en: 'Soap water turns turmeric paper:', te: 'సబ్బు నీరు పసుపు కాగితాన్ని ఏ రంగులోకి మారుస్తుంది?' }, options: [{ en: 'Green', te: 'ఆకుపచ్చ' }, { en: 'Blue', te: 'నీలం' }, { en: 'Reddish-brown', te: 'ఎరుపు–గోధుమ' }, { en: 'Black', te: 'నలుపు' }], correctIndex: 2, explanation: { en: 'Bases turn yellow turmeric reddish-brown.', te: 'క్షారాలు పసుపును ఎరుపు రంగులోకి మారుస్తాయి.' } },
          { id: 'c7p-q3', question: { en: 'A substance that turns red litmus blue is a:', te: 'ఎర్ర లిట్మస్‌ను నీలంగా మార్చే పదార్థం:' }, options: [{ en: 'Acid', te: 'ఆమ్లం' }, { en: 'Base', te: 'క్షారం' }, { en: 'Salt', te: 'లవణం' }, { en: 'Pure water', te: 'శుద్ధ నీరు' }], correctIndex: 1, explanation: { en: 'Bases turn red litmus blue (Base → Blue).', te: 'క్షారం ఎర్ర లిట్మస్‌ను నీలంగా మారుస్తుంది.' } },
          { id: 'c7p-q4', question: { en: 'Neutralization gives:', te: 'తటస్థీకరణ చర్యలో ఏర్పడేవి:' }, options: [{ en: 'Salt + Water', te: 'లవణం + నీరు' }, { en: 'Gas only', te: 'వాయువు మాత్రమే' }, { en: 'Smoke', te: 'పొగ' }, { en: 'Metal', te: 'లోహం' }], correctIndex: 0, explanation: { en: 'Acid + Base → Salt + Water.', te: 'ఆమ్లం + క్షారం → లవణం + నీరు.' } },
        ],
        revisionNotes: [
          { en: 'Memory trick: Base → Blue litmus. Acid → Red litmus.', te: 'గుర్తుపెట్టుకోండి: క్షారం → నీలం · ఆమ్లం → ఎరుపు.' },
        ],
        safetyNote: {
          en: 'Never taste laboratory chemicals or strong cleaners. Use only indicators with adult guidance.',
          te: 'ప్రయోగశాల రసాయనాలను ఎప్పుడూ రుచి చూడకూడదు.',
        },
      },
    },
  },

  // CLASS 8 — SOCIAL STUDIES
  {
    subjectId: 'c8-soc',
    unitTitle: 'Indian Constitution & Fundamental Rights (Built-In Full Lesson)',
    unitTitleTe: 'భారత రాజ్యాంగం & ప్రాథమిక హక్కులు',
    topic: {
      id: 'sc-c8-soc-const',
      title: 'The Indian Constitution & Six Fundamental Rights',
      titleTe: 'భారత రాజ్యాంగం & ఆరు ప్రాథమిక హక్కులు',
      durationMinutes: 30,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Intermediate',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Know the role of Dr. B.R. Ambedkar and the Drafting Committee.', te: 'డా. బి.ఆర్. అంబేద్కర్ మరియు ముసాయిదా కమిటీ పాత్రను తెలుసుకోవడం.' },
          { en: 'List all 6 Fundamental Rights guaranteed to every Indian citizen.', te: 'భారత పౌరులందరికీ లభించే 6 ప్రాథమిక హక్కులను గుర్తుంచుకోవడం.' },
        ],
        introduction: {
          en: 'The Constitution of India is the supreme law book of our country. Adopted on 26 November 1949 and enforced on 26 January 1950 (Republic Day!), it protects equality, freedom, and justice for all.',
          te: 'భారత రాజ్యాంగం మన దేశపు అత్యున్నత చట్టాల పుస్తకం. 26 నవంబర్ 1949న ఆమోదించబడి, 26 జనవరి 1950 (గణతంత్ర దినోత్సవం) నుండి అమల్లోకి వచ్చింది.',
        },
        visual: {
          kind: 'svg-india-directions',
          caption: { en: 'India Civic Map: One Constitution uniting all 28 states & 8 Union Territories!', te: 'భారతదేశ పటం: 28 రాష్ట్రాలు, 8 కేంద్రపాలిత ప్రాంతాలను ఏకం చేసే రాజ్యాంగం.' },
        },
        steps: [
          {
            heading: { en: '1. Six Fundamental Rights', te: '1. ఆరు ప్రాథమిక హక్కులు' },
            body: { en: 'Every citizen enjoys these rights regardless of religion, caste, gender, or state.', te: 'కులం, మతం, లింగ భేదం లేకుండా ప్రతి ఒక్కరికీ ఈ హక్కులు వర్తిస్తాయి.' },
            bullets: [
              { en: '1. Right to Equality (సమానత్వ హక్కు)', te: 'చట్టం ముందు అందరూ సమానమే.' },
              { en: '2. Right to Freedom (స్వేచ్ఛా హక్కు)', te: 'మాట్లాడే, చదువుకునే, జీవించే స్వేచ్ఛ.' },
              { en: '3. Right against Exploitation (పీడన వ్యతిరేక హక్కు)', te: 'బాలకార్మిక వ్యవస్థ నిషేధం.' },
              { en: '4. Right to Freedom of Religion (మత స్వాతంత్ర్య హక్కు)', te: 'ఏ మతాన్నైనా స్వేచ్ఛగా ఆచరించే హక్కు.' },
              { en: '5. Cultural & Educational Rights (సాంస్కృతిక & విద్యా హక్కులు)', te: 'భాష, సంస్కృతి పరిరక్షణ హక్కు.' },
              { en: '6. Right to Constitutional Remedies (రాజ్యాంగ పరిహార హక్కు)', te: 'హక్కులు భంగం కలిగితే కోర్టును ఆశ్రయించే హక్కు.' },
            ],
          },
          {
            heading: { en: '2. Key Preamble Values', te: '2. ప్రవేశిక (Preamble) విలువలు' },
            body: { en: 'India is a Sovereign, Socialist, Secular, Democratic Republic committed to Justice, Liberty, Equality, and Fraternity.', te: 'భారతదేశం సార్వభౌమ, సామ్యవాద, లౌకిక, ప్రజాస్వామ్య గణతంత్ర రాజ్యం.' },
          },
        ],
        realLifeExamples: [
          { en: 'Free compulsory schooling for children aged 6–14 under the Right to Education (Article 21A).', te: '6–14 ఏళ్ల పిల్లలకు ఉచిత నిర్బంధ విద్య (విద్యా హక్కు చట్టం).' },
        ],
        activity: {
          title: { en: 'Class Charter: 5 Rights & 5 Duties', te: 'తరగతి నియమావళి: 5 హక్కులు & 5 బాధ్యతలు' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Independent civic activity',
          materials: ['Chart paper / notebook', 'Pen'],
          howToIntroduce: { en: 'Rights always travel with Duties! Write 5 rights you enjoy at school beside 5 duties you follow.', te: 'హక్కులతో పాటు బాధ్యతలు కూడా ముఖ్యం. స్కూల్‌లో మీ 5 హక్కులు, 5 బాధ్యతలు రాయండి.' },
          childParticipation: { en: 'Pair "Right to clean playground" with "Duty not to litter".', te: '"శుభ్రమైన మైదానం నా హక్కు" పక్కన "చెత్త వేయకపోవడం నా బాధ్యత" అని రాయండి.' },
          whatChildLearns: { en: 'Balanced democratic citizenship.', te: 'బాధ్యతాయుతమైన పౌరసత్వం అలవడుతుంది.' },
          parentGuidance: { en: 'Read the Preamble together on Independence or Republic Day.', te: 'గణతంత్ర దినోత్సవాన రాజ్యాంగ ప్రవేశికను కలిసి చదవండి.' },
        },
        thinkPrompt: { en: 'Why did Dr. B.R. Ambedkar call the Right to Constitutional Remedies the "heart and soul" of the Constitution?', te: 'రాజ్యాంగ పరిహార హక్కును డా. బి.ఆర్. అంబేద్కర్ రాజ్యాంగానికి "గుండె మరియు ఆత్మ" అని ఎందుకు అన్నారు?' },
        fillBlanks: [
          { id: 'c8s-f1', sentence: { en: 'India’s Constitution came into force on 26 January ___.', te: 'భారత రాజ్యాంగం 26 జనవరి ___ న అమల్లోకి వచ్చింది.' }, answer: '1950' },
          { id: 'c8s-f2', sentence: { en: 'India protects all religions equally because it is a ___ nation.', te: 'అన్ని మతాలను సమానంగా గౌరవించే దేశాన్ని ___ రాజ్యం అంటారు.' }, answer: 'secular' },
        ],
        matchPairs: [
          { id: 'c8s-m1', left: 'Dr. B.R. Ambedkar', right: 'Chairman, Drafting Committee' },
          { id: 'c8s-m2', left: '26 Nov 1949', right: 'Constitution Adopted' },
          { id: 'c8s-m3', left: '26 Jan 1950', right: 'Republic Day' },
        ],
        writtenQuestions: [
          { id: 'c8s-w1', type: 'short', question: { en: 'Why is the Right against Exploitation important for children?', te: 'పిల్లలకు పీడన వ్యతిరేక హక్కు ఎందుకు ముఖ్యం?' }, sampleAnswer: { en: 'It bans child labour below age 14 in hazardous jobs so every child can attend school safely.', te: '14 ఏళ్ల లోపు పిల్లలను ప్రమాదకర పనుల్లో పెట్టకుండా నిషేధించి వారి చదువును కాపాడుతుంది.' } },
        ],
        quiz: [
          { id: 'c8s-q1', question: { en: 'Who chaired the Drafting Committee of India’s Constitution?', te: 'రాజ్యాంగ ముసాయిదా కమిటీ అధ్యక్షులు ఎవరు?' }, options: [{ en: 'Dr. B.R. Ambedkar', te: 'డా. బి.ఆర్. అంబేద్కర్' }, { en: 'Mahatma Gandhi', te: 'మహాత్మా గాంధీ' }, { en: 'C.V. Raman', te: 'సి.వి. రామన్' }, { en: 'Subhas Bose', te: 'సుభాష్ బోస్' }], correctIndex: 0, explanation: { en: 'Dr. B.R. Ambedkar led the Drafting Committee.', te: 'డా. బి.ఆర్. అంబేద్కర్ ముసాయిదా కమిటీ చైర్మన్.' } },
          { id: 'c8s-q2', question: { en: 'How many Fundamental Rights do Indian citizens have?', te: 'భారత రాజ్యాంగం ఎన్ని ప్రాథమిక హక్కులను కల్పించింది?' }, options: [{ en: '4', te: '4' }, { en: '5', te: '5' }, { en: '6', te: '6' }, { en: '10', te: '10' }], correctIndex: 2, explanation: { en: 'There are 6 Fundamental Rights.', te: 'మొత్తం 6 ప్రాథమిక హక్కులు ఉన్నాయి.' } },
          { id: 'c8s-q3', question: { en: 'Which day celebrates the enforcement of the Constitution?', te: 'రాజ్యాంగం అమల్లోకి వచ్చిన రోజును ఏమంటారు?' }, options: [{ en: 'Teachers’ Day', te: 'ఉపాధ్యాయ దినోత్సవం' }, { en: 'Republic Day', te: 'గణతంత్ర దినోత్సవం' }, { en: 'Children’s Day', te: 'బాలల దినోత్సవం' }, { en: 'Science Day', te: 'సైన్స్ దినోత్సవం' }], correctIndex: 1, explanation: { en: '26 January is Republic Day.', te: 'జనవరి 26 గణతంత్ర దినోత్సవం.' } },
          { id: 'c8s-q4', question: { en: 'Secular means the government:', te: 'లౌకిక (Secular) అంటే:' }, options: [{ en: 'Favors one religion', te: 'ఒక మతానికి మద్దతు' }, { en: 'Respects all religions equally', te: 'అన్ని మతాలను సమానంగా గౌరవించడం' }, { en: 'Bans festivals', te: 'పండుగల నిషేధం' }, { en: 'Only one language', te: 'ఒకే భాష' }], correctIndex: 1, explanation: { en: 'A secular state treats every religion fairly.', te: 'అన్ని మతాలకు సమాన గౌరవం లౌకికవాదం.' } },
        ],
        revisionNotes: [
          { en: 'Adopted: 26 Nov 1949 · Republic Day: 26 Jan 1950 · 6 Fundamental Rights.', te: 'ఆమోదం: 26 నవంబర్ 1949 · అమలు: 26 జనవరి 1950 · 6 హక్కులు.' },
        ],
      },
    },
  },

  // CLASS 9 — PHYSICAL SCIENCE
  {
    subjectId: 'c9-phy',
    unitTitle: 'Newton’s Laws of Motion (Built-In Full Lesson)',
    unitTitleTe: 'న్యూటన్ గమన నియమాలు (F = ma)',
    topic: {
      id: 'sc-c9-phy-newton',
      title: 'Newton’s Three Laws of Motion, Force & Momentum',
      titleTe: 'న్యూటన్ మూడు గమన నియమాలు, బలం & ద్రవ్యవేగం',
      durationMinutes: 30,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Advanced',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'State and apply Newton’s 1st, 2nd (F = ma), and 3rd laws with real examples.', te: 'న్యూటన్ 1, 2 (F = ma), 3 గమన నియమాలను ఉదాహరణలతో వివరించడం.' },
          { en: 'Solve basic force problems in Newtons (N).', te: 'బలాన్ని న్యూటన్లలో (N) లెక్కించే లెక్కలను సాధించడం.' },
        ],
        introduction: {
          en: 'Why do passengers lurch forward when a bus brakes? Why does a rocket blast upward when exhaust shoots downward? Sir Isaac Newton explained every push, pull, and motion in just three powerful laws!',
          te: 'బస్సు బ్రేక్ వేసినప్పుడు మనం ముందుకు ఎందుకు పడతాము? రాకెట్ పైకి ఎలా ఎగురుతుంది? సర్ ఐజాక్ న్యూటన్ ఈ ప్రశ్నలన్నింటినీ కేవలం 3 నియమాలతో వివరించారు!',
        },
        visual: {
          kind: 'svg-engineering-bridges',
          caption: { en: 'Interactive Forces & Equilibrium Lab: See balanced vs unbalanced forces in real structures!', te: 'ఇంటరాక్టివ్ బలాల సమతుల్యత పటం: వంతెనపై బలాలు ఎలా పనిచేస్తాయో చూడండి.' },
        },
        steps: [
          {
            heading: { en: '1. Newton’s 1st Law (Inertia)', te: '1. మొదటి నియమం (జడత్వం)' },
            body: { en: 'An object stays at rest or uniform motion unless an unbalanced external force acts on it.', te: 'బాహ్య బలం పనిచేయకపోతే వస్తువు విరామ లేదా సమవేగ స్థితిలోనే ఉంటుంది.' },
          },
          {
            heading: { en: '2. Newton’s 2nd Law (F = m × a)', te: '2. రెండవ నియమం (F = m × a)' },
            body: { en: 'Force = Mass × Acceleration. SI unit of force is the Newton (1 N = 1 kg·m/s²).', te: 'బలం = ద్రవ్యరాశి × త్వరణం (F = ma). బలం SI ప్రమాణం న్యూటన్ (N).' },
          },
          {
            heading: { en: '3. Newton’s 3rd Law (Action–Reaction)', te: '3. మూడవ నియమం (చర్య–ప్రతిచర్య)' },
            body: { en: 'Every action has an equal and opposite reaction acting on two different bodies.', te: 'ప్రతి చర్యకు సమానమైన, వ్యతిరేక దిశలో ప్రతిచర్య ఉంటుంది.' },
          },
        ],
        realLifeExamples: [
          { en: 'Worked Example: What force accelerates a 5 kg cart by 4 m/s²? F = m × a = 5 × 4 = 20 N.', te: 'ఉదా: 5 kg బండికి 4 m/s² త్వరణం ఇవ్వాలంటే బలం F = 5 × 4 = 20 N.' },
          { en: 'Swimming: Hands push water backward (action) → body glides forward (reaction).', te: 'ఈత కొట్టేటప్పుడు నీటిని వెనక్కి తోస్తే మనం ముందుకు వెళ్తాము.' },
        ],
        activity: {
          title: { en: 'Coin-on-Card Inertia Trick', te: 'నాణెం–కార్డు జడత్వ ప్రయోగం' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Safe classroom experiment',
          materials: ['Plastic glass', 'Stiff playing card', '₹5 coin'],
          howToIntroduce: { en: 'Place the card over the glass rim and the coin centered on top.', te: 'గ్లాసుపై కార్డు ఉంచి మధ్యలో నాణెం పెట్టండి.' },
          childParticipation: { en: 'Flick the card sideways sharply — the card flies out while the coin drops straight inside!', te: 'కార్డును పక్కకు త్వరితంగా కొడితే నాణెం గ్లాసులో నిలువుగా పడుతుంది!' },
          whatChildLearns: { en: 'Inertia of rest keeps the coin in place until gravity drops it down.', te: 'నిశ్చల జడత్వం వల్ల నాణెం అక్కడే ఉండి గ్లాసులో పడుతుంది.' },
          parentGuidance: { en: 'Use an unbreakable plastic tumbler.', te: 'పగలని ప్లాస్టిక్ గ్లాసు ఉపయోగించండి.' },
        },
        thinkPrompt: { en: 'If a bicycle and a heavy truck move at the same speed, which has greater momentum and why?', te: 'ఒకే వేగంతో వెళ్తున్న సైకిల్, భారీ లారీలో దేనికి ద్రవ్యవేగం ఎక్కువ? ఎందుకు?' },
        fillBlanks: [
          { id: 'c9p-f1', sentence: { en: 'Newton’s second law gives the formula F = m × ___.', te: 'న్యూటన్ రెండవ నియమ సూత్రం F = m × ___.' }, answer: 'a' },
          { id: 'c9p-f2', sentence: { en: 'The SI unit of force is the ___.', te: 'బలం యొక్క SI ప్రమాణం ___.' }, answer: 'newton' },
        ],
        matchPairs: [
          { id: 'c9p-m1', left: '1st Law', right: 'Law of Inertia' },
          { id: 'c9p-m2', left: '2nd Law', right: 'F = m × a' },
          { id: 'c9p-m3', left: '3rd Law', right: 'Action = −Reaction' },
        ],
        writtenQuestions: [
          { id: 'c9p-w1', type: 'short', question: { en: 'Find the force needed to accelerate a 10 kg mass at 3 m/s².', te: '10 kg ద్రవ్యరాశికి 3 m/s² త్వరణం ఇవ్వడానికి కావలసిన బలం ఎంత?' }, sampleAnswer: { en: 'F = m × a = 10 × 3 = 30 N.', te: 'F = 10 × 3 = 30 న్యూటన్లు.' } },
        ],
        quiz: [
          { id: 'c9p-q1', question: { en: 'Force required for m = 4 kg and a = 5 m/s²:', te: 'm = 4 kg, a = 5 m/s² అయితే బలం F:' }, options: [{ en: '9 N', te: '9 N' }, { en: '20 N', te: '20 N' }, { en: '1.25 N', te: '1.25 N' }, { en: '45 N', te: '45 N' }], correctIndex: 1, explanation: { en: 'F = 4 × 5 = 20 N.', te: 'F = 4 × 5 = 20 N.' } },
          { id: 'c9p-q2', question: { en: 'Rocket launch is explained by Newton’s:', te: 'రాకెట్ ప్రయోగం ఏ నియమంపై ఆధారపడి ఉంది?' }, options: [{ en: 'First Law', te: 'మొదటి నియమం' }, { en: 'Second Law', te: 'రెండవ నియమం' }, { en: 'Third Law', te: 'మూడవ నియమం' }, { en: 'Ohm’s Law', te: 'ఓమ్ నియమం' }], correctIndex: 2, explanation: { en: 'Hot gases shoot down (action) pushing rocket up (reaction).', te: 'చర్య–ప్రతిచర్య (మూడవ నియమం).' } },
          { id: 'c9p-q3', question: { en: 'Inertia of a body depends directly on its:', te: 'ఒక వస్తువు యొక్క జడత్వం దేనిపై ఆధారపడి ఉంటుంది?' }, options: [{ en: 'Color', te: 'రంగు' }, { en: 'Mass', te: 'ద్రవ్యరాశి' }, { en: 'Temperature', te: 'ఉష్ణోగ్రత' }, { en: 'Smell', te: 'వాసన' }], correctIndex: 1, explanation: { en: 'Greater mass means greater inertia.', te: 'ద్రవ్యరాశి ఎక్కువైతే జడత్వం ఎక్కువ.' } },
          { id: 'c9p-q4', question: { en: 'Seatbelts protect passengers against sudden braking due to:', te: 'సీట్ బెల్ట్ ఏ జడత్వం నుండి మనల్ని కాపాడుతుంది?' }, options: [{ en: 'Inertia of motion', te: 'గమన జడత్వం' }, { en: 'Gravity only', te: 'గురుత్వాకర్షణ' }, { en: 'Friction only', te: 'ఘర్షణ' }, { en: 'Light', te: 'కాంతి' }], correctIndex: 0, explanation: { en: 'Our body keeps moving forward even when the car stops.', te: 'కారు ఆగినా శరీరం గమన జడత్వం వల్ల ముందుకు కదులుతుంది.' } },
        ],
        revisionNotes: [
          { en: '1st = Inertia · 2nd = F = ma (Newton) · 3rd = Action & Reaction.', te: '1వ = జడత్వం · 2వ = F = ma · 3వ = చర్య–ప్రతిచర్య.' },
        ],
      },
    },
  },

  // CLASS 9 — MATHS
  {
    subjectId: 'c9-mat',
    unitTitle: 'Polynomials & Algebraic Identities (Built-In Full Lesson)',
    unitTitleTe: 'బహుపదులు & బీజీయ సర్వసమీకరణాలు',
    topic: {
      id: 'sc-c9-mat-poly',
      title: 'Polynomials, Degrees, Zeroes & Key Identities',
      titleTe: 'బహుపదులు, పరిమాణం, శూన్య విలువలు & సూత్రాలు',
      durationMinutes: 30,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Advanced',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Find the degree and zeroes of linear and quadratic polynomials.', te: 'రేఖీయ, వర్గ బహుపదుల పరిమాణం మరియు శూన్య విలువలను కనుగొనడం.' },
          { en: 'Expand expressions using core algebraic identities accurately.', te: 'ముఖ్య బీజీయ సూత్రాలను ఉపయోగించి విస్తరించడం.' },
        ],
        introduction: {
          en: 'A polynomial combines variables and constants using only non-negative whole-number powers (like 3x² + 5x − 2). Mastering zeroes and identities builds a rock-solid bridge to Class 10 SSC Maths!',
          te: 'రుణేతర పూర్ణాంక ఘాతాలు ఉన్న చరరాశి పదాల సమాసాన్ని బహుపది (Polynomial) అంటారు (ఉదా: 3x² + 5x − 2). ఇవి 10వ తరగతి గణితానికి పునాది!',
        },
        visual: {
          kind: 'image-geometry',
          caption: { en: 'Visual Area & Identity Model: See how (a + b)² splits into a² + 2ab + b²!', te: 'బీజీయ సూత్రాల చిత్ర వివరణ: (a + b)² = a² + 2ab + b².' },
        },
        steps: [
          {
            heading: { en: '1. Four Must-Know Identities', te: '1. నాలుగు ముఖ్య సూత్రాలు' },
            body: { en: 'Practice expanding left-to-right and factorizing right-to-left.', te: 'ఈ నాలుగు సూత్రాలను ఎడమ నుండి కుడికి, కుడి నుండి ఎడమకు సాధన చేయండి.' },
            bullets: [
              { en: '(a + b)² = a² + 2ab + b²', te: '(a + b)² = a² + 2ab + b²' },
              { en: '(a − b)² = a² − 2ab + b²', te: '(a − b)² = a² − 2ab + b²' },
              { en: 'a² − b² = (a + b)(a − b)', te: 'a² − b² = (a + b)(a − b)' },
              { en: '(x + a)(x + b) = x² + (a + b)x + ab', te: '(x + a)(x + b) = x² + (a + b)x + ab' },
            ],
          },
          {
            heading: { en: '2. Finding Zero of p(x)', te: '2. బహుపది శూన్య విలువ' },
            body: { en: 'Set p(x) = 0 and solve for x! Example: For p(x) = 2x − 6 → 2x − 6 = 0 → x = 3.', te: 'p(x) = 0 అని రాసి x విలువ కనుగొనండి. ఉదా: 2x − 6 = 0 → x = 3.' },
          },
        ],
        realLifeExamples: [
          { en: 'Mental shortcut: 102² = (100 + 2)² = 10000 + 400 + 4 = 10404!', te: 'సులభ పద్ధతి: 102² = (100 + 2)² = 10404.' },
          { en: '99 × 101 = (100 − 1)(100 + 1) = 10000 − 1 = 9999!', te: '99 × 101 = 100² − 1² = 9999.' },
        ],
        activity: {
          title: { en: 'Speed-Calculate 3 Squares Using Identities', te: 'సూత్రాలతో 3 వర్గాలను వేగంగా లెక్కించండి' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Independent math challenge',
          materials: ['Notebook', 'Pen'],
          howToIntroduce: { en: 'Rewrite 51², 98², and 49 × 51 using (a±b)² and (a+b)(a−b).', te: '51², 98², 49 × 51 లను బీజీయ సూత్రాలతో చేయండి.' },
          childParticipation: { en: 'Solve each in under 15 seconds without long multiplication!', te: 'పొడవు గుణకారం లేకుండా 15 సెకన్లలో జవాబు కనుగొనండి.' },
          whatChildLearns: { en: 'Fast mental math for SSC, Navodaya & Olympiad exams.', te: 'పోటీ పరీక్షల్లో వేగంగా లెక్కలు చేసే నైపుణ్యం.' },
          parentGuidance: { en: 'Verify answers together using direct multiplication.', te: 'సాధారణ గుణకారంతో జవాబు సరిచూసుకోండి.' },
        },
        thinkPrompt: { en: 'Why is 1/x + 2 NOT a polynomial?', te: '1/x + 2 ఎందుకు బహుపది కాదు?' },
        fillBlanks: [
          { id: 'c9m-f1', sentence: { en: 'The degree of 5x³ + 2x + 7 is ___.', te: '5x³ + 2x + 7 బహుపది పరిమాణం ___.' }, answer: '3' },
          { id: 'c9m-f2', sentence: { en: 'The zero of p(x) = x − 5 is ___.', te: 'p(x) = x − 5 శూన్య విలువ ___.' }, answer: '5' },
        ],
        matchPairs: [
          { id: 'c9m-m1', left: 'Linear Polynomial', right: 'Degree 1' },
          { id: 'c9m-m2', left: 'Quadratic Polynomial', right: 'Degree 2' },
          { id: 'c9m-m3', left: 'Cubic Polynomial', right: 'Degree 3' },
        ],
        writtenQuestions: [
          { id: 'c9m-w1', type: 'short', question: { en: 'Evaluate 98² using an algebraic identity.', te: 'బీజీయ సర్వసమీకరణం ద్వారా 98² విలువ కనుగొనండి.' }, sampleAnswer: { en: '(100 − 2)² = 10000 − 400 + 4 = 9604.', te: '(100 − 2)² = 10000 − 400 + 4 = 9604.' } },
        ],
        quiz: [
          { id: 'c9m-q1', question: { en: 'What is the zero of p(x) = 3x − 12?', te: 'p(x) = 3x − 12 శూన్య విలువ ఎంత?' }, options: [{ en: '3', te: '3' }, { en: '4', te: '4' }, { en: '−4', te: '−4' }, { en: '12', te: '12' }], correctIndex: 1, explanation: { en: '3x − 12 = 0 → 3x = 12 → x = 4.', te: '3x = 12 → x = 4.' } },
          { id: 'c9m-q2', question: { en: 'Expand (x + 3)(x − 3):', te: '(x + 3)(x − 3) విస్తరణ:' }, options: [{ en: 'x² − 9', te: 'x² − 9' }, { en: 'x² + 9', te: 'x² + 9' }, { en: 'x² − 6x + 9', te: 'x² − 6x + 9' }, { en: '2x − 9', te: '2x − 9' }], correctIndex: 0, explanation: { en: 'Using a² − b² = (a+b)(a−b) gives x² − 9.', te: 'a² − b² సూత్రం ప్రకారం x² − 9.' } },
          { id: 'c9m-q3', question: { en: 'What is the degree of a constant non-zero polynomial like 7?', te: '7 అనే స్థిర బహుపది పరిమాణం:' }, options: [{ en: '0', te: '0' }, { en: '1', te: '1' }, { en: '7', te: '7' }, { en: 'Undefined', te: 'నిర్వచించలేం' }], correctIndex: 0, explanation: { en: '7 = 7x⁰, so its degree is 0.', te: '7 = 7x⁰ కాబట్టి పరిమాణం 0.' } },
          { id: 'c9m-q4', question: { en: 'Evaluate 103 × 97 using identities:', te: '103 × 97 విలువ:' }, options: [{ en: '9991', te: '9991' }, { en: '10009', te: '10009' }, { en: '9999', te: '9999' }, { en: '9901', te: '9901' }], correctIndex: 0, explanation: { en: '(100 + 3)(100 − 3) = 10000 − 9 = 9991.', te: '10000 − 9 = 9991.' } },
        ],
        revisionNotes: [
          { en: 'Degree = highest power of variable with non-zero coefficient.', te: 'పరిమాణం = చరరాశి యొక్క గరిష్ట ఘాతం.' },
          { en: 'a² − b² = (a + b)(a − b).', te: 'a² − b² = (a + b)(a − b).' },
        ],
      },
    },
  },

  // CLASS 10 — SOCIAL STUDIES (SSC)
  {
    subjectId: 'c10-soc',
    unitTitle: 'India: Relief Features & Rivers (Built-In Full Lesson)',
    unitTitleTe: 'భారతదేశం: భూస్వరూపాలు & నదులు (SSC)',
    topic: {
      id: 'sc-c10-soc-relief',
      title: 'India’s Six Relief Divisions, Rivers & Monsoon Climate',
      titleTe: 'భారతదేశ 6 ప్రధాన భూస్వరూపాలు, నదులు & ఋతుపవనాలు',
      durationMinutes: 35,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: 'Advanced',
      printableType: 'lesson',
      lesson: {
        objectives: [
          { en: 'Describe all 6 major relief divisions of India accurately for SSC Board exams.', te: 'SSC బోర్డు పరీక్షల కోసం భారతదేశ 6 భూస్వరూపాలను స్పష్టంగా వివరించడం.' },
          { en: 'Compare Himalayan perennial rivers vs Peninsular rain-fed rivers (Godavari, Krishna).', te: 'హిమాలయ జీవనదులు మరియు ద్వీపకల్ప నదుల (గోదావరి, కృష్ణ) మధ్య తేడాలు తెలుసుకోవడం.' },
        ],
        introduction: {
          en: 'From towering snowy Himalayas to fertile river plains and the ancient Deccan Plateau spanning Telangana and Andhra Pradesh, India’s landforms shape our monsoons, crops, rivers, and everyday life.',
          te: 'హిమాలయ పర్వతాల నుండి సారవంతమైన మైదానాలు, తెలంగాణ–ఆంధ్రప్రదేశ్‌లో విస్తరించిన దక్కన్ పీఠభూమి వరకు భారతదేశ భూస్వరూపాలు మన వర్షాలు, పంటలు, నదులను నిర్ణయిస్తాయి.',
        },
        visual: {
          kind: 'svg-india-directions',
          caption: { en: 'Interactive India Geography Map: Explore North (Himalayas), Center (Deccan), East & West Coasts!', te: 'ఇంటరాక్టివ్ భారతదేశ భూస్వరూపాల పటం: ఉత్తరం నుండి దక్షిణం వరకు చూడండి.' },
        },
        steps: [
          {
            heading: { en: '1. Six Major Relief Divisions', te: '1. ఆరు ప్రధాన భూస్వరూపాలు' },
            body: { en: 'Memorize in North-to-South order for easy map pointing.', te: 'పటం గుర్తింపు కోసం ఉత్తరం నుండి దక్షిణానికి వరుసగా నేర్చుకోండి.' },
            bullets: [
              { en: '1. The Himalayas (Himadri, Himachal, Shiwaliks)', te: '1. హిమాలయాలు (హిమాద్రి, హిమాచల్, శివాలిక్)' },
              { en: '2. Indo-Gangetic Plains (Punjab, Ganga, Brahmaputra)', te: '2. గంగా–సింధు మైదానాలు' },
              { en: '3. Peninsular Plateau (Central Highlands & Deccan Plateau)', te: '3. ద్వీపకల్ప పీఠభూమి (దక్కన్ పీఠభూమి — AP & TS)' },
              { en: '4. Coastal Plains (Western & Eastern Circar/Coromandel coasts)', te: '4. తీర మైదానాలు (తూర్పు తీరంలో AP)' },
              { en: '5. Thar Desert (Rajasthan)', te: '5. థార్ ఎడారి' },
              { en: '6. Islands (Lakshadweep & Andaman–Nicobar)', te: '6. దీవులు (లక్షద్వీప్, అండమాన్ నికోబార్)' },
            ],
          },
          {
            heading: { en: '2. Rivers of Andhra Pradesh & Telangana', te: '2. AP & TS ముఖ్య నదులు' },
            body: { en: 'Godavari (Dakshin Ganga) and Krishna flow eastward across Telangana and Andhra Pradesh into the Bay of Bengal, building fertile deltas for paddy and horticulture.', te: 'గోదావరి (దక్షిణ గంగ), కృష్ణా నదులు తెలంగాణ–ఆంధ్రప్రదేశ్ మీదుగా ప్రవహించి బంగాళాఖాతంలో కలుస్తాయి.' },
          },
        ],
        realLifeExamples: [
          { en: 'South-West Monsoon (June–Sept) brings heavy rain across Telangana and coastal AP agriculture.', te: 'నైరుతి ఋతుపవనాలు (జూన్–సెప్టెంబర్) మన రెండు తెలుగు రాష్ట్రాల్లో ఖరీఫ్ పంటలకు ఆధారం.' },
        ],
        activity: {
          title: { en: 'Map-Pointing Drill: 5 SSC Hotspots', te: 'SSC పటం గుర్తింపు అభ్యాసం' },
          adultSupervisionRequired: false,
          supervisionLabel: 'Board exam prep',
          materials: ['India outline map', 'Pencil / Sketch'],
          howToIntroduce: { en: 'Mark Himalayas, Thar Desert, Deccan Plateau, Godavari river, and Bay of Bengal.', te: 'హిమాలయాలు, థార్ ఎడారి, దక్కన్ పీఠభూమి, గోదావరి, బంగాళాఖాతం గుర్తించండి.' },
          childParticipation: { en: 'Shade coasts in light blue, mountains brown, and plateau yellow.', te: 'తీరాలు నీలం, పర్వతాలు గోధుమ, పీఠభూమి పసుపు రంగుతో గుర్తించండి.' },
          whatChildLearns: { en: 'Guaranteed full marks in SSC map-pointing questions.', te: 'SSC పరీక్షల్లో మ్యాప్ పాయింటింగ్ మార్కులు సులభంగా సాధిస్తారు.' },
          parentGuidance: { en: 'Time the child gently to locate all 5 points in 60 seconds.', te: '60 సెకన్లలో 5 ప్రదేశాలను గుర్తించే సరదా పరీక్ష పెట్టండి.' },
        },
        thinkPrompt: { en: 'Why are the Eastern Coastal Plains (like Godavari–Krishna delta) wider and flatter than the Western Coastal Plains?', te: 'తూర్పు తీర మైదానాలు పశ్చిమ తీర మైదానాల కంటే వెడల్పుగా ఎందుకు ఉన్నాయి?' },
        fillBlanks: [
          { id: 'c10s-f1', sentence: { en: 'River Godavari is fondly called the ___ Ganga.', te: 'గోదావరి నదిని ___ గంగ అని పిలుస్తారు.' }, answer: 'Dakshin' },
          { id: 'c10s-f2', sentence: { en: 'The southernmost range of the Himalayas is the ___.', te: 'హిమాలయాల్లో అత్యంత దక్షిణ శ్రేణి ___.' }, answer: 'Shiwaliks' },
        ],
        matchPairs: [
          { id: 'c10s-m1', left: 'Himadri', right: 'Greater Himalayas (Snow peaks)' },
          { id: 'c10s-m2', left: 'Deccan Plateau', right: 'Telangana & AP interior' },
          { id: 'c10s-m3', left: 'Luni River', right: 'Thar Desert' },
          { id: 'c10s-m4', left: 'Bay of Bengal', right: 'East Coast Delta' },
        ],
        writtenQuestions: [
          { id: 'c10s-w1', type: 'long', question: { en: 'List two key differences between Himalayan rivers and Peninsular rivers.', te: 'హిమాలయ నదులకు మరియు ద్వీపకల్ప నదులకు మధ్య రెండు ముఖ్య తేడాలు రాయండి.' }, sampleAnswer: { en: '1) Himalayan rivers are perennial (fed by snow + rain); Peninsular rivers are seasonal (rain-fed). 2) Himalayan rivers form deep gorges & vast plains; Peninsular rivers flow through older rocky plateau valleys.', te: '1) హిమాలయ నదులు జీవనదులు (మంచు+వర్షం); ద్వీపకల్ప నదులు వర్షాధార నదులు. 2) హిమాలయ నదులు పెద్ద మైదానాలు, ద్వీపకల్ప నదులు డెల్టాలు ఏర్పరుస్తాయి.' } },
        ],
        quiz: [
          { id: 'c10s-q1', question: { en: 'Which river is known as the "Dakshin Ganga"?', te: '"దక్షిణ గంగ" అని ఏ నదిని పిలుస్తారు?' }, options: [{ en: 'Krishna', te: 'కృష్ణ' }, { en: 'Godavari', te: 'గోదావరి' }, { en: 'Tungabhadra', te: 'తుంగభద్ర' }, { en: 'Penna', te: 'పెన్నా' }], correctIndex: 1, explanation: { en: 'Godavari is the largest peninsular river.', te: 'గోదావరి ద్వీపకల్ప భారతంలో అతి పెద్ద నది.' } },
          { id: 'c10s-q2', question: { en: 'Which plateau covers most of Telangana & Rayalaseema?', te: 'తెలంగాణ & రాయలసీమలో విస్తరించిన పీఠభూమి ఏది?' }, options: [{ en: 'Tibetan Plateau', te: 'టిబెట్ పీఠభూమి' }, { en: 'Deccan Plateau', te: 'దక్కన్ పీఠభూమి' }, { en: 'Ladakh Plateau', te: 'లడఖ్' }, { en: 'Shillong Plateau', te: 'షిల్లాంగ్' }], correctIndex: 1, explanation: { en: 'The triangular Deccan Plateau spans South-Central India.', te: 'దక్కన్ పీఠభూమి దక్షిణ–మధ్య భారతంలో ఉంది.' } },
          { id: 'c10s-q3', question: { en: 'Which sea receives both Godavari and Krishna?', te: 'గోదావరి, కృష్ణా నదులు ఏ సముద్రంలో కలుస్తాయి?' }, options: [{ en: 'Arabian Sea', te: 'అరేబియా సముద్రం' }, { en: 'Bay of Bengal', te: 'బంగాళాఖాతం' }, { en: 'Red Sea', te: 'ఎర్ర సముద్రం' }, { en: 'Pacific Ocean', te: 'పసిఫిక్' }], correctIndex: 1, explanation: { en: 'Both major East-flowing rivers drain into the Bay of Bengal.', te: 'రెండు నదులూ తూర్పు వైపు ప్రవహించి బంగాళాఖాతంలో కలుస్తాయి.' } },
          { id: 'c10s-q4', question: { en: 'Which mountain range acts as a shield against cold Central Asian winds?', te: 'చల్లని గాలులను ఆపే పర్వత శ్రేణి ఏది?' }, options: [{ en: 'Western Ghats', te: 'పశ్చిమ కనుమలు' }, { en: 'Aravalli', te: 'ఆరావళి' }, { en: 'Himalayas', te: 'హిమాలయాలు' }, { en: 'Vindhyas', te: 'వింధ్య' }], correctIndex: 2, explanation: { en: 'The Himalayas protect India from freezing northern winds.', te: 'హిమాలయాలు ఉత్తరం నుండి వచ్చే చల్లని గాలులను అడ్డుకుంటాయి.' } },
        ],
        revisionNotes: [
          { en: '6 Relief Divisions: Himalayas, Plains, Plateau, Coastal Plains, Thar, Islands.', te: '6 భూస్వరూపాలు: హిమాలయాలు, మైదానాలు, పీఠభూమి, తీరాలు, థార్, దీవులు.' },
          { en: 'Godavari & Krishna flow East → Bay of Bengal.', te: 'గోదావరి & కృష్ణ తూర్పు వైపు ప్రవహించి బంగాళాఖాతంలో కలుస్తాయి.' },
        ],
      },
    },
  },
];
