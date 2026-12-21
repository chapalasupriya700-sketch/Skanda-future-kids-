import type { AcademyLevel, SubjectOrCourse, Topic } from './types.ts';

function montPending(id: string, title: string, titleTe: string, difficulty: 'Beginner' | 'Intermediate' = 'Beginner'): Topic {
  return {
    id,
    title,
    titleTe,
    durationMinutes: 15,
    contentStatus: 'syllabus',
    syllabusSource: 'Core Curriculum',
    difficulty,
    printableType: 'montessori_card',
    summary: {
      en: 'Montessori activity card scheduled in the full syllabus. Ask the AI Teacher for a step-by-step parent presentation guide in Telugu and English.',
      te: 'మాంటెస్సోరి యాక్టివిటీ కార్డ్ సిలబస్‌లో చేర్చబడింది. తల్లిదండ్రుల కోసం మార్గదర్శనం కోసం AI టీచర్‌ను అడగండి.',
    },
  };
}

const langArea: SubjectOrCourse = {
  id: 'mont-language',
  name: 'Language Development',
  nameTe: 'భాషా వికాసం',
  shortDesc: 'Alphabet recognition, letter sounds, picture-word matching & pre-writing.',
  shortDescTe: 'అక్షర గుర్తింపు, ధ్వనులు, బొమ్మ-పదం జతపరచడం & ప్రీ-రైటింగ్.',
  chapters: [
    {
      id: 'ml-u1',
      unitNumber: 1,
      title: 'Sandpaper Letters & First Sounds',
      titleTe: 'అక్షర ధ్వనులు మరియు మొదటి పదాలు',
      topics: [
        {
          id: 'ml-t1',
          title: 'Letter Sounds & Picture-Word Matching Cards',
          titleTe: 'అక్షర ధ్వనులు & బొమ్మ-పదం జతపరచే కార్డులు',
          durationMinutes: 15,
          contentStatus: 'complete',
          syllabusSource: 'Core Curriculum',
          difficulty: 'Beginner',
          printableType: 'montessori_card',
          lesson: {
            objectives: [
              { en: 'Hear and trace the beginning sound of simple objects (/a/, /b/, /c/, /m/, /s/).', te: 'పదాల మొదటి ధ్వనిని విని వేలితో అక్షరాన్ని దిద్దడం.' },
              { en: 'Match three-part picture cards independently.', te: 'బొమ్మ మరియు పద కార్డులను స్వతంత్రంగా జతపరచడం.' },
            ],
            introduction: {
              en: 'In Montessori learning, children discover letter SOUNDS before letter names — feeling shapes with their fingers so reading flows naturally and joyfully!',
              te: 'మాంటెస్సోరి పద్ధతిలో పిల్లలు ముందుగా అక్షరాల పేర్లకంటే వాటి ధ్వనులను నేర్చుకుంటారు. వేలితో అక్షరాన్ని తాకుతూ నేర్చుకుంటారు!',
            },
            visual: {
              kind: 'svg-montessori-alphabet',
              caption: { en: 'Printable 3-Part Montessori Alphabet Sound Cards: Trace the letter path and match to picture sound.', te: 'ప్రింటబుల్ మాంటెస్సోరి అక్షర ధ్వని కార్డులు: అక్షరాన్ని దిద్ది బొమ్మతో జతపరచండి.' },
            },
            steps: [
              { heading: { en: 'Three-Period Lesson (Montessori Method)', te: 'మూడు దశల మాంటెస్సోరి పద్ధతి' }, body: { en: 'Period 1 (Name): "This says /a/." · Period 2 (Recognize): "Show me /m/." · Period 3 (Recall): "What sound does this make?"', te: 'దశ 1: "ఇది /a/." · దశ 2: "/m/ చూపించు." · దశ 3: "ఇది ఏ ధ్వని?"' } },
            ],
            realLifeExamples: [{ en: 'Play "I Spy with my little eye something starting with /s/!" while walking outdoors.', te: 'బయట నడుస్తూ "/s/ తో మొదలయ్యే వస్తువు ఏది?" అని ఆడండి.' }],
            activity: {
              title: { en: 'Sand-Tray Letter Tracing', te: 'ఇసుక/పిండి ట్రేలో అక్షరాల దిద్దుబాటు' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Parent-guided calm activity',
              objective: { en: 'Build muscle memory for smooth curved letter writing before holding a pencil.', te: 'పెన్సిల్ పట్టుకునే ముందు చేతి కదలికలను సిద్ధం చేయడం.' },
              materials: ['Shallow wooden tray with fine semolina (rava) or clean sand', 'Printed Alphabet Cards'],
              howToIntroduce: { en: 'Shake the tray flat, trace the letter gently with two fingers while speaking the sound softly.', te: 'ట్రేను సమతలంగా చేసి రెండు వేళ్లతో ధ్వనిని చెబుతూ అక్షరాన్ని గీయండి.' },
              childParticipation: { en: 'Child traces /a/, /b/, /c/, /m/ in the tray, brushes smooth gently, and tries again at their own pace.', te: 'పిల్లలు తమ వేగంతో ట్రేలో అక్షరాలను దిద్దుతారు.' },
              whatChildLearns: { en: 'Tactile sound-symbol memory, focus, and fine finger control.', te: 'స్పర్శ ద్వారా అక్షరాల జ్ఞాపకశక్తి మరియు వేళ్ల నియంత్రణ.' },
              parentGuidance: { en: 'Let the child stop when satisfied — never force correction; simply re-demonstrate gently another day.', te: 'తప్పులను గట్టిగా సరిచేయకుండా మరో రోజు మృదువుగా మళ్లీ చూపించండి.' },
            },
            thinkPrompt: { en: 'Can you whisper 3 words that begin with the /m/ sound?', te: '/m/ (మ) ధ్వనితో మొదలయ్యే 3 పదాలు మెల్లగా చెప్పగలరా?' },
            fillBlanks: [{ id: 'ml-f1', sentence: { en: 'In Montessori, we introduce letter ___ first.', te: 'మాంటెస్సోరిలో ముందుగా అక్షర ___ నేర్పుతాము.' }, answer: 'sounds' }],
            matchPairs: [
              { id: 'mlm1', left: '/a/ sound', right: 'Apple (ఆపిల్)' },
              { id: 'mlm2', left: '/b/ sound', right: 'Ball (బంతి)' },
              { id: 'mlm3', left: '/m/ sound', right: 'Mango (మామిడి)' },
              { id: 'mlm4', left: '/s/ sound', right: 'Sun (సూర్యుడు)' },
            ],
            writtenQuestions: [{ id: 'ml-w1', type: 'short', question: { en: 'What are the 3 steps of a Montessori Three-Period Lesson?', te: 'మాంటెస్సోరి మూడు దశల పాఠంలోని మూడు మెట్లు ఏవి?' }, sampleAnswer: { en: '1. Naming ("This is…"), 2. Recognizing ("Show me…"), 3. Recalling ("What is this?").', te: '1. పేరు చెప్పడం, 2. గుర్తించడం, 3. గుర్తుకు తెచ్చుకోవడం.' } }],
            quiz: [{ id: 'ml-q1', question: { en: 'Which sound starts the word Mango?', te: 'మామిడి (Mango) ఏ ధ్వనితో మొదలవుతుంది?' }, options: [{ en: '/s/', te: '/s/' }, { en: '/m/', te: '/m/' }, { en: '/b/', te: '/b/' }, { en: '/a/', te: '/a/' }], correctIndex: 1, explanation: { en: 'Mango starts with the humming /m/ sound.', te: 'Mango /m/ ధ్వనితో మొదలవుతుంది.' } }],
            revisionNotes: [
              { en: 'Teach sounds (/a/, /m/, /s/) before letter names.', te: 'అక్షరాల పేర్ల కంటే ముందు ధ్వనులు నేర్పాలి.' },
              { en: 'Keep tracing tactile, joyful, and self-paced.', te: 'ఆటలా ఆనందంగా నేర్పించాలి.' },
            ],
          },
        },
        montPending('ml-t2', 'Picture-Word Matching & Beginning Reading', 'బొమ్మ-పదం జతపరచడం & పఠనం'),
      ],
    },
  ],
};

const mathArea: SubjectOrCourse = {
  id: 'mont-math',
  name: 'Mathematics',
  nameTe: 'మాంటెస్సోరి గణితం',
  shortDesc: 'Number rods, spindle box counting, quantities, shapes, patterns & sequencing.',
  shortDescTe: 'సంఖ్యా కడ్డీలు, లెక్కింపు, ఆకారాలు, నమూనాలు & వరుస క్రమం.',
  chapters: [
    {
      id: 'mm-u1',
      unitNumber: 1,
      title: 'Quantities & Counting Rods (1–10)',
      titleTe: 'పరిమాణాలు & సంఖ్యా కడ్డీలు (1–10)',
      topics: [
        {
          id: 'mm-t1',
          title: 'Interactive Counting Beads & Number Quantity Match',
          titleTe: 'ఇంటరాక్టివ్ పూసల లెక్కింపు & సంఖ్య జతపరచడం',
          durationMinutes: 15,
          contentStatus: 'complete',
          syllabusSource: 'Core Curriculum',
          difficulty: 'Beginner',
          printableType: 'montessori_card',
          lesson: {
            objectives: [
              { en: 'Connect each spoken number (1–10) to its exact physical bead count.', te: '1 నుండి 10 వరకు ప్రతి సంఖ్యను ఖచ్చితమైన పూసల సంఖ్యతో జతపరచడం.' },
              { en: 'Spot how each next number is simply ONE more.', te: 'తదుపరి సంఖ్య ఒకటి ఎక్కువ అనే భావనను గ్రహించడం.' },
            ],
            introduction: {
              en: 'Hands teach the mind! Counting smooth wooden beads or red-and-blue rods lets young learners truly FEEL the difference between 2 and 8.',
              te: 'చేతులు మనసుకు నేర్పుతాయి! పూసలను లెక్కించడం ద్వారా 2 కి, 8 కి మధ్య తేడాను పిల్లలు స్వయంగా అనుభవిస్తారు.',
            },
            visual: {
              kind: 'svg-montessori-counting',
              caption: { en: 'Interactive Montessori Number Rods & Bead Counter: Tap numbers 1–10 to see exact alternating segments.', te: 'ఇంటరాక్టివ్ మాంటెస్సోరి సంఖ్యా కడ్డీలు: 1–10 నొక్కి ఖచ్చితమైన పూసలను చూడండి.' },
            },
            steps: [
              { heading: { en: 'Hold, Count & Match', te: 'పట్టుకుని, లెక్కించి, జతపరచడం' }, body: { en: 'Tap each bead slowly from left to right saying "One… Two… Three…" and place the matching wooden numeral card beneath.', te: 'ఎడమ నుండి కుడికి ప్రతి పూసను మెల్లగా తాకుతూ లెక్కించి కింద సంఖ్య కార్డు పెట్టండి.' } },
            ],
            realLifeExamples: [{ en: 'Count 4 orange slices or 5 spoons while setting the dinner mat.', te: 'భోజనం పెట్టేటప్పుడు 4 లేదా 5 చెంచాలను లెక్కించండి.' }],
            activity: {
              title: { en: 'Natural Pebble Spindle Box', te: 'గులకరాళ్లు / బటన్ల కౌంటింగ్ బాక్స్' },
              adultSupervisionRequired: true,
              supervisionLabel: 'Watch small items with toddlers',
              objective: { en: 'Reinforce 0 (empty bowl!) through 5 or 10 accurately.', te: '0 (ఖాళీ గిన్నె!) నుండి 10 వరకు ఖచ్చితంగా లెక్కించడం.' },
              materials: ['Egg carton or 6 small bowls labeled 0–5', '15 large wooden beads or dry rajma beans'],
              howToIntroduce: { en: 'Point gently to bowl "0" and smile: "Zero means NOTHING goes inside."', te: '"0" గిన్నెను చూపిస్తూ "సున్నా అంటే ఏమీ లేదు!" అని చూపించండి.' },
              childParticipation: { en: 'Child places the exact number of large objects into each labeled bowl.', te: 'పిల్లలు ప్రతి గిన్నెలో ఆ సంఖ్యకు తగినన్ని వస్తువులు వేస్తారు.' },
              whatChildLearns: { en: 'Exact one-to-one correspondence and the joyful concept of zero.', te: 'ఒక్కొక్కటి లెక్కించే నైపుణ్యం మరియు సున్నా భావన.' },
              parentGuidance: { en: 'Use only large non-choking items for children under 3 years.', te: '3 ఏళ్ల లోపు పిల్లలకు పెద్ద వస్తువులను మాత్రమే ఇవ్వండి.' },
            },
            thinkPrompt: { en: 'If a bowl has 3 blocks and we place 1 more, how many blocks are inside?', te: 'గిన్నెలో 3 బ్లాక్‌లు ఉండి ఇంకో 1 వేస్తే మొత్తం ఎన్ని అవుతాయి?' },
            fillBlanks: [{ id: 'mm-f1', sentence: { en: 'Zero means the bowl is completely ___.', te: 'సున్నా అంటే గిన్నె పూర్తిగా ___ గా ఉంది.' }, answer: 'empty' }],
            matchPairs: [
              { id: 'mmm1', left: '0', right: 'Empty bowl' },
              { id: 'mmm2', left: '3', right: '●●●' },
              { id: 'mmm3', left: '5', right: '●●●●●' },
            ],
            writtenQuestions: [{ id: 'mm-w1', type: 'short', question: { en: 'How do Montessori rods help kids understand addition early?', te: 'మాంటెస్సోరి కడ్డీలు కూడికను సులభంగా ఎలా నేర్పుతాయి?' }, sampleAnswer: { en: 'Putting the 2-rod next to the 3-rod makes the exact same length as the 5-rod!', te: '2 కడ్డీ పక్కన 3 కడ్డీ పెడితే ఖచ్చితంగా 5 కడ్డీ పొడవుకు సమానమవుతుంది!' } }],
            quiz: [{ id: 'mm-q1', question: { en: 'What goes inside the bowl labeled "0"?', te: '"0" రాసి ఉన్న గిన్నెలో ఎన్ని వేయాలి?' }, options: [{ en: 'Nothing (Empty)', te: 'ఏమీ వేయకూడదు (ఖాళీ)' }, { en: 'One', te: 'ఒకటి' }, { en: 'Ten', te: 'పది' }, { en: 'Five', te: 'అయిదు' }], correctIndex: 0, explanation: { en: 'Zero represents no objects at all.', te: 'సున్నా అంటే ఏ వస్తువూ లేకపోవడం.' } }],
            revisionNotes: [{ en: 'Always touch one object per spoken number.', te: 'ప్రతి సంఖ్య చెప్పేటప్పుడు ఒకే వస్తువును తాకాలి.' }],
          },
        },
        montPending('mm-t2', 'Patterns, Sorting & Simple Addition Concepts', 'నమూనాలు, వర్గీకరణ & కూడిక భావనలు'),
      ],
    },
  ],
};

const sensorialArea: SubjectOrCourse = {
  id: 'mont-sensorial',
  name: 'Sensorial Education',
  nameTe: 'ఇంద్రియ వికాసం',
  shortDesc: 'Colors, shapes, sizes, textures, sounds & visual discrimination.',
  shortDescTe: 'రంగులు, ఆకారాలు, పరిమాణాలు, స్పర్శ మరియు ధ్వని గుర్తింపు.',
  chapters: [
    {
      id: 'ms-u1',
      unitNumber: 1,
      title: 'Colors, Geometric Solids & Sizes',
      titleTe: 'రంగులు, ఆకారాలు మరియు పరిమాణాలు',
      topics: [
        {
          id: 'ms-t1',
          title: 'Primary Colors & Geometric Shape Matching Board',
          titleTe: 'ప్రాథమిక రంగులు & ఆకారాల జతపరచే బోర్డు',
          durationMinutes: 15,
          contentStatus: 'complete',
          syllabusSource: 'Core Curriculum',
          difficulty: 'Beginner',
          printableType: 'montessori_card',
          lesson: {
            objectives: [
              { en: 'Match primary colors (Red, Yellow, Blue) and secondary blends.', te: 'ప్రాథమిక రంగులను (ఎరుపు, పసుపు, నీలం) జతపరచడం.' },
              { en: 'Sort geometric shapes (Circle, Square, Triangle, Rectangle, Oval).', te: 'వృత్తం, చతురస్రం, త్రిభుజం, దీర్ఘచతురస్రం ఆకారాలను వేరు చేయడం.' },
            ],
            introduction: {
              en: 'Children explore the world through sight, touch, and sound! Sensorial boards refine focus by isolating one quality — color OR shape — at a time.',
              te: 'పిల్లలు చూపు, స్పర్శ, శబ్దం ద్వారా ప్రపంచాన్ని తెలుసుకుంటారు!',
            },
            visual: {
              kind: 'svg-montessori-shapes',
              caption: { en: 'Interactive Color & Shape Matching Cards: Click shapes to hear visual hints and match pairs!', te: 'ఇంటరాక్టివ్ రంగు & ఆకారాల కార్డులు: క్లిక్ చేసి జతలు గుర్తించండి.' },
            },
            steps: [{ heading: { en: 'Isolate One Quality', te: 'ఒక్క గుణాన్ని వేరు చేసి చూపడం' }, body: { en: 'First match identical shapes in the same color, then mix colors so the child spots the true outline.', te: 'ముందు ఒకే రంగు ఆకారాలను, ఆ తర్వాత వేర్వేరు రంగుల ఆకారాలను జతపరచమని చెప్పండి.' } }],
            realLifeExamples: [{ en: 'Clock = Circle, Window = Square/Rectangle, Samosa = Triangle!', te: 'గడియారం = వృత్తం, కిటికీ = చతురస్రం, సమోసా = త్రిభుజం!' }],
            activity: {
              title: { en: 'Home Shape Treasure Hunt', te: 'ఇంట్లో ఆకారాల వేట' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Independent indoor game',
              objective: { en: 'Connect flat abstract shapes to real 3D home items.', te: 'ఆకారాలను ఇంట్లోని నిజమైన వస్తువులతో పోల్చడం.' },
              materials: ['3 cut-out shape cards (Circle, Square, Triangle)'],
              howToIntroduce: { en: 'Hold up the Circle card and walk around finding matching round lids or plates.', te: 'వృత్తం కార్డును చూపి ఇంట్లో గుండ్రని ప్లేట్లు/మూతలను వెతకండి.' },
              childParticipation: { en: 'Collect 2 real items for each shape and place beside its card.', te: 'ప్రతి ఆకారానికి 2 వస్తువులను తెచ్చి కార్డు పక్కన పెడతారు.' },
              whatChildLearns: { en: 'Visual discrimination and geometric observation skills.', te: 'దృశ్య వివేచన మరియు జ్యామితి పరిశీలన నైపుణ్యం.' },
              parentGuidance: { en: 'Try touching smooth vs rough textures next (cotton vs bark).', te: 'తదుపరి మృదువైన, గరుకైన స్పర్శ వస్తువులతో ఆడించండి.' },
            },
            thinkPrompt: { en: 'Which shape has NO sharp corners at all?', te: 'ఏ ఆకారానికి మూలలే ఉండవు?' },
            fillBlanks: [{ id: 'ms-f1', sentence: { en: 'A triangle has ___ straight sides.', te: 'త్రిభుజానికి ___ భుజాలు ఉంటాయి.' }, answer: 'three' }],
            matchPairs: [
              { id: 'msm1', left: 'Circle', right: 'Round plate / clock' },
              { id: 'msm2', left: 'Triangle', right: '3 sides / slice' },
              { id: 'msm3', left: 'Square', right: '4 equal sides' },
            ],
            writtenQuestions: [{ id: 'ms-w1', type: 'short', question: { en: 'Name the three primary colors.', te: 'మూడు ప్రాథమిక రంగుల పేర్లు రాయండి.' }, sampleAnswer: { en: 'Red, Blue, and Yellow.', te: 'ఎరుపు, నీలం మరియు పసుపు.' } }],
            quiz: [{ id: 'ms-q1', question: { en: 'How many corners does a square have?', te: 'చతురస్రానికి ఎన్ని మూలలు ఉంటాయి?' }, options: [{ en: '2', te: '2' }, { en: '3', te: '3' }, { en: '4', te: '4' }, { en: '5', te: '5' }], correctIndex: 2, explanation: { en: 'A square has 4 equal sides and 4 corners.', te: 'చతురస్రానికి 4 సమాన భుజాలు, 4 మూలలు ఉంటాయి.' } }],
            revisionNotes: [{ en: 'Primary colors: Red, Yellow, Blue.', te: 'ప్రాథమిక రంగులు: ఎరుపు, పసుపు, నీలం.' }],
          },
        },
        montPending('ms-t2', 'Pink Tower Size Grading & Sound Cylinders', 'పరిమాణ క్రమం & ధ్వని గుర్తింపు'),
      ],
    },
  ],
};

const practicalLifeArea: SubjectOrCourse = {
  id: 'mont-practical',
  name: 'Practical Life',
  nameTe: 'రోజువారీ జీవన నైపుణ్యాలు',
  shortDesc: 'Pouring, sorting, organizing materials, cleanliness & independence.',
  shortDescTe: 'పోయడం, సర్దడం, పరిశుభ్రత మరియు స్వతంత్ర అలవాట్లు.',
  chapters: [
    {
      id: 'mp-u1',
      unitNumber: 1,
      title: 'Care of Self & Environment',
      titleTe: 'స్వీయ సంరక్షణ మరియు పరిసరాల పరిశుభ్రత',
      topics: [
        {
          id: 'mp-t1',
          title: 'Two-Pitcher Dry Pouring & Clean-Up Independence',
          titleTe: 'ధాన్యాల మార్పిడి (పోయడం) & శుభ్రపరిచే నైపుణ్యం',
          durationMinutes: 15,
          contentStatus: 'complete',
          syllabusSource: 'Core Curriculum',
          difficulty: 'Beginner',
          printableType: 'montessori_card',
          lesson: {
            objectives: [
              { en: 'Build steady wrist control and left-to-right pouring coordination.', te: 'చేతి నియంత్రణ మరియు నెమ్మదిగా పోసే నైపుణ్యం పెంపొందించడం.' },
              { en: 'Practice cleaning up spilled grains proudly without shame.', te: 'పడిన గింజలను స్వయంగా ఏరి శుభ్రం చేసే అలవాటు.' },
            ],
            introduction: {
              en: 'Practical Life is the heart of Montessori! When a young child pours rice calmly, folds a towel, or returns a tray to its shelf, they build deep confidence and concentration.',
              te: 'మాంటెస్సోరిలో జీవన నైపుణ్యాలే ప్రధానం! పిల్లలు స్వయంగా పనులు చేసినప్పుడు ఆత్మవిశ్వాసం, ఏకాగ్రత పెరుగుతాయి.',
            },
            visual: {
              kind: 'svg-montessori-pouring',
              caption: { en: 'Step-by-Step Practical Life Tray: Lift → Tilt → Pour gently → Set down → Pick any stray grain.', te: 'దశలవారీగా పోయడం: ఎత్తడం → వంచడం → మెల్లగా పోయడం → పడినవి ఏరడం.' },
            },
            steps: [{ heading: { en: 'Slow, Calm & Purposeful', te: 'నెమ్మదిగా, ఏకాగ్రతతో' }, body: { en: 'Carry the tray with two hands. Pour slowly from left pitcher to right pitcher. Pick up any spilled grain carefully — mistakes are part of learning!', te: 'రెండు చేతులతో ట్రే మోయాలి. ఎడమ నుండి కుడివైపు నెమ్మదిగా పోసి, పడిన గింజలను చేతితో ఏరి వేయాలి.' } }],
            realLifeExamples: [{ en: 'Pouring your own glass of water from a small lightweight jug.', te: 'చిన్న కూజా నుండి గ్లాసులో స్వయంగా నీరు పోసుకోవడం.' }],
            activity: {
              title: { en: 'Dry Rice/Lentil Pouring Station', te: 'బియ్యం / పప్పు పోసే ట్రే' },
              adultSupervisionRequired: true,
              supervisionLabel: 'Parent nearby for toddlers',
              objective: { en: 'Strengthen pincer grip, focus, and self-reliance.', te: 'వేళ్ల పట్టు, ఏకాగ్రత మరియు స్వయం సమృద్ధి.' },
              materials: ['Low tray with rim', '2 small steel/ceramic pitchers', '½ cup dry rice or large rajma beans'],
              howToIntroduce: { en: 'Demonstrate silently first: slow movements let the child absorb every hand angle.', te: 'మొదట మాటల్లేకుండా నెమ్మదిగా చేసి చూపించండి.' },
              childParticipation: { en: 'Child repeats pouring back and forth, then returns the tray neatly to its shelf.', te: 'పిల్లలు మళ్లీ మళ్లీ ఆనందంగా పోసి, ట్రేను దాని స్థానంలో ఉంచుతారు.' },
              whatChildLearns: { en: 'Concentration, bilateral coordination, and pride in independent care.', te: 'ఏకాగ్రత, సమన్వయం మరియు స్వతంత్ర భావన.' },
              parentGuidance: { en: 'Keep a small cloth nearby for spills — encourage joyful tidy-up rather than rushing in to do it for them.', te: 'ఒలికిపోతే శుభ్రం చేయడానికి చిన్న గుడ్డ ఉంచి పిల్లలకే అవకాశం ఇవ్వండి.' },
            },
            thinkPrompt: { en: 'Why do we wipe our own tiny spills gently instead of feeling upset?', te: 'ఏదైనా ఒలికితే బాధపడకుండా నెమ్మదిగా తుడుచుకోవడం ఎందుకు మంచిది?' },
            fillBlanks: [{ id: 'mp-f1', sentence: { en: 'Always carry a Montessori tray with ___ hands.', te: 'ట్రేను ఎప్పుడూ ___ చేతులతో మోయాలి.' }, answer: 'two' }],
            matchPairs: [
              { id: 'mpm1', left: 'Dry pouring', right: 'Builds wrist control' },
              { id: 'mpm2', left: 'Small spill', right: 'Wipe with calm pride' },
              { id: 'mpm3', left: 'Return tray', right: 'Keeps room organized' },
            ],
            writtenQuestions: [{ id: 'mp-w1', type: 'short', question: { en: 'Name two everyday independence tasks a young child can practice at home.', te: 'చిన్న పిల్లలు ఇంట్లో నేర్చుకోగల రెండు స్వతంత్ర పనులు రాయండి.' }, sampleAnswer: { en: 'Putting shoes neatly on the rack and folding small hand towels.', te: 'చెప్పులను ర్యాక్‌లో సర్దడం మరియు చిన్న తువ్వాలు మడవడం.' } }],
            quiz: [{ id: 'mp-q1', question: { en: 'What builds a child’s confidence most during Practical Life?', te: 'పిల్లలలో ఆత్మవిశ్వాసం దేనివల్ల పెరుగుతుంది?' }, options: [{ en: 'Adults doing everything', te: 'పెద్దలే అన్నీ చేయడం' }, { en: 'Trying independently & finishing the cycle', te: 'స్వయంగా ప్రయత్నించి పూర్తి చేయడం' }, { en: 'Watching TV', te: 'టీవీ చూడటం' }, { en: 'Rushing fast', te: 'హడావిడిగా చేయడం' }], correctIndex: 1, explanation: { en: '"Help me to do it myself" is the core spirit of Montessori.', te: '"నేను స్వయంగా చేసుకోవడానికి సహాయం చేయండి" అనేదే మాంటెస్సోరి మూల సూత్రం.' } }],
            revisionNotes: [{ en: 'Help me to do it myself — slow modeling builds deep confidence.', te: 'నేను స్వయంగా చేసుకోగలననే నమ్మకాన్ని కలిగించాలి.' }],
          },
        },
        montPending('mp-t2', 'Folding Cloths, Sorting & Cleanliness Habits', 'బట్టలు మడవడం, సర్దడం & పరిశుభ్రత'),
      ],
    },
  ],
};

const culturalArea: SubjectOrCourse = {
  id: 'mont-cultural',
  name: 'Cultural & Nature Studies',
  nameTe: 'సంస్కృతి & ప్రకృతి అధ్యయనం',
  shortDesc: 'Animals, birds, plants, seasons, weather, Earth, continents & festivals.',
  shortDescTe: 'జంతువులు, పక్షులు, మొక్కలు, ఋతువులు, ఖండాలు & పండుగలు.',
  chapters: [
    {
      id: 'mc-u1',
      unitNumber: 1,
      title: 'Seasons, Weather & Our Earth',
      titleTe: 'ఋతువులు, వాతావరణం మరియు మన భూమి',
      topics: [
        {
          id: 'mc-t1',
          title: 'Four Seasons Wheel & Nature Calendar',
          titleTe: 'ఋతువుల చక్రం మరియు ప్రకృతి క్యాలెండర్',
          durationMinutes: 15,
          contentStatus: 'complete',
          syllabusSource: 'Core Curriculum',
          difficulty: 'Beginner',
          printableType: 'montessori_card',
          lesson: {
            objectives: [
              { en: 'Match clothes, fruits, and trees with Summer, Monsoon, Autumn, and Winter.', te: 'వేసవి, వర్షాకాలం, శరదృతువు, శీతాకాలం బట్టలు, పండ్లను జతపరచడం.' },
            ],
            introduction: {
              en: 'Our beautiful Earth gently changes its dress throughout the year! Watching leaves, clouds, and weather helps children love and respect nature.',
              te: 'మన భూమి ఏడాది పొడవునా తన రూపాన్ని మారుస్తూ ఉంటుంది! ప్రకృతిని గమనించడం వల్ల పిల్లలకు పర్యావరణ ప్రేమ పెరుగుతుంది.',
            },
            visual: {
              kind: 'svg-montessori-seasons',
              caption: { en: 'Interactive Seasons Wheel: Tap Summer, Monsoon, Autumn, or Winter to explore clothing & nature signs.', te: 'ఇంటరాక్టివ్ ఋతువుల చక్రం: ప్రతి ఋతువుపై క్లిక్ చేసి వివరాలను చూడండి.' },
            },
            steps: [{ heading: { en: 'Observe Today’s Sky', te: 'ఈరోజు ఆకాశాన్ని గమనించడం' }, body: { en: 'Every morning ask: Is it sunny, breezy, cloudy, or rainy? Place the matching weather picture on the home board!', te: 'ప్రతి ఉదయం ఎండగా, మేఘావృతంగా, వర్షంగా ఉందో గమనించండి!' } }],
            realLifeExamples: [{ en: 'Cotton clothes and sweet mangoes in Summer; warm sweaters in Winter; umbrellas in Monsoon!', te: 'వేసవిలో కాటన్ & మామిడిపండ్లు; వర్షాకాలంలో గొడుగు; చలికాలంలో స్వెటర్!' }],
            activity: {
              title: { en: 'Daily Weather & Leaf Basket', te: 'రోజువారీ వాతావరణ గమనిక' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Independent window check',
              objective: { en: 'Build daily awareness of weather cycles and gratitude for Earth.', te: 'వాతావరణ మార్పులపై రోజువారీ అవగాహన.' },
              materials: ['4 small weather drawings', 'Basket of fallen safe leaves'],
              howToIntroduce: { en: 'Look out the window together every morning after breakfast.', te: 'ప్రతి ఉదయం కిటికీలో నుండి బయట వాతావరణాన్ని చూడండి.' },
              childParticipation: { en: 'Pick the matching card and choose right clothing for the day.', te: 'సరిపోయే కార్డు ఎంచుకుని ఆ రోజు బట్టలను ఎంచుకుంటారు.' },
              whatChildLearns: { en: 'Temporal rhythm, nature vocabulary, and self-care planning.', te: 'కాలక్రమ అవగాహన మరియు ప్రకృతి పదజాలం.' },
              parentGuidance: { en: 'Include Indian regional festivals (Sankranti, Ugadi, Diwali) connected to seasons.', te: 'ఋతువులతో ముడిపడిన సంక్రాంతి, ఉగాది వంటి పండుగలను పరిచయం చేయండి.' },
            },
            thinkPrompt: { en: 'Which season brings fresh green grass, frogs singing, and rain clouds?', te: 'పచ్చని గడ్డి, వర్షపు మేఘాలు ఏ ఋతువులో వస్తాయి?' },
            fillBlanks: [{ id: 'mc-f1', sentence: { en: 'We carry an umbrella during the ___ season.', te: 'మనం ___ కాలంలో గొడుగు తీసుకెళ్తాము.' }, answer: 'monsoon' }],
            matchPairs: [
              { id: 'mcm1', left: 'Summer', right: 'Cotton clothes & mangoes' },
              { id: 'mcm2', left: 'Monsoon', right: 'Umbrella & rainbows' },
              { id: 'mcm3', left: 'Winter', right: 'Warm woollen sweater' },
            ],
            writtenQuestions: [{ id: 'mc-w1', type: 'short', question: { en: 'Why should we wear light cotton clothes during summer?', te: 'వేసవిలో తేలికైన కాటన్ బట్టలు ఎందుకు వేసుకోవాలి?' }, sampleAnswer: { en: 'Cotton lets air pass through and keeps our body cool and comfortable.', te: 'కాటన్ గాలిని ఆడనిచ్చి శరీరాన్ని చల్లగా ఉంచుతుంది.' } }],
            quiz: [{ id: 'mc-q1', question: { en: 'When do we wear a warm woollen sweater?', te: 'వెచ్చని ఉన్ని స్వెటర్ ఎప్పుడు వేసుకుంటాము?' }, options: [{ en: 'Winter', te: 'శీతాకాలం' }, { en: 'Hot summer noon', te: 'వేసవి మధ్యాహ్నం' }, { en: 'While swimming', te: 'ఈత కొట్టేటప్పుడు' }, { en: 'In a shower', te: 'స్నానం చేసేటప్పుడు' }], correctIndex: 0, explanation: { en: 'Woollen sweaters trap body heat safely during cool winter days.', te: 'చలికాలంలో శరీరం వెచ్చగా ఉండటానికి స్వెటర్ వాడతాము.' } }],
            revisionNotes: [{ en: 'Seasons flow in a gentle circle every year.', te: 'ఋతువులు ప్రతి ఏడాది ఒక చక్రంలా తిరుగుతాయి.' }],
          },
        },
        montPending('mc-t2', 'Animals, Birds, Continents & Community Helpers', 'జంతువులు, పక్షులు, ఖండాలు & సహాయకులు'),
      ],
    },
  ],
};

function simpleArea(id: string, name: string, nameTe: string, desc: string, descTe: string): SubjectOrCourse {
  return {
    id,
    name,
    nameTe,
    shortDesc: desc,
    shortDescTe: descTe,
    chapters: [{ id: `${id}-u1`, unitNumber: 1, title: `${name} Foundations`, titleTe: `${nameTe} ప్రాథమిక అంశాలు`, topics: [montPending(`${id}-t1`, `Core ${name} Activity Pack`, `${nameTe} యాక్టివిటీ కార్డులు`)] }],
  };
}

export const montessoriLevels: AcademyLevel[] = [
  {
    id: 'mont-all',
    name: 'All 10 Montessori Areas',
    nameTe: '10 మాంటెస్సోరి విభాగాలు',
    subtitle: 'Toddler · Nursery · LKG · UKG · School Readiness',
    subjects: [
      practicalLifeArea,
      sensorialArea,
      langArea,
      mathArea,
      culturalArea,
      simpleArea('mont-nature', 'Nature Learning', 'ప్రకృతి అభ్యాసం', 'Leaf rubbing, seed observation, gardening & caring for pets.', 'ఆకుల ముద్రలు, విత్తన పరిశీలన మరియు తోటపని.'),
      simpleArea('mont-art', 'Art & Creativity', 'కళ మరియు సృజనాత్మకత', 'Color mixing, clay modeling, leaf printing & calm collage.', 'రంగుల కలయిక, మట్టి బొమ్మలు మరియు కొల్లేజ్.'),
      simpleArea('mont-music', 'Music & Movement', 'సంగీతం మరియు కదలిక', 'Rhythm claps, nursery rhymes, balance walk & quiet listening.', 'తాళం, గేయాలు మరియు సమతుల్య నడక.'),
      simpleArea('mont-finemotor', 'Fine Motor Development', 'సూక్ష్మ కండరాల వికాసం', 'Threading beads, clothespin transfer, scribbling & pre-writing.', 'పూసలు గుచ్చడం మరియు ప్రీ-రైటింగ్.'),
      simpleArea('mont-science', 'Early Science Exploration', 'ప్రాథమిక సైన్స్ అన్వేషణ', 'Sink vs float, magnet discovery, shadows & ice melting.', 'తేలడం–మునిగిపోవడం, అయస్కాంతం మరియు నీడలు.'),
    ],
  },
];
