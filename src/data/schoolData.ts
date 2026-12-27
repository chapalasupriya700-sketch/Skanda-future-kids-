import type { AcademyLevel, SubjectOrCourse, Topic } from './types.ts';
import { highSchoolLevels } from './highSchoolData.ts';
import { EXTRA_REAL_WORLD_LEVEL } from './extraSubjectsCatalog.ts';

function starterLessonTopic(
  id: string,
  title: string,
  titleTe: string,
  focusEn: string,
  focusTe: string,
  examples: { en: string; te: string }[],
  practiceEn: string,
  practiceTe: string,
): Topic {
  return {
    id, title, titleTe, durationMinutes: 25,
    contentStatus: 'complete',
    syllabusSource: 'Core Curriculum',
    difficulty: 'Beginner',
    printableType: 'lesson',
    summary: { en: focusEn, te: focusTe },
    lesson: {
      objectives: [
        { en: focusEn, te: focusTe },
        { en: 'Read the examples aloud and use them in a simple activity.', te: 'ఉదాహరణలను గట్టిగా చదివి, సరళమైన అభ్యాసంలో ఉపయోగించడం.' },
      ],
      introduction: { en: focusEn, te: focusTe },
      visual: {
        kind: 'image-school',
        caption: { en: 'Picture-supported word and sound practice.', te: 'బొమ్మల సహాయంతో పదాలు మరియు ధ్వనుల అభ్యాసం.' },
        labels: examples.map((item) => item.en),
      },
      steps: [
        { heading: { en: 'Step 1: Look and listen', te: 'మెట్టు 1: చూడండి, వినండి' }, body: { en: 'Look carefully at each example. Say it slowly, listen to its beginning sound, and repeat it clearly.', te: 'ప్రతి ఉదాహరణను జాగ్రత్తగా చూడండి. నెమ్మదిగా పలికి, మొదటి ధ్వనిని విని, స్పష్టంగా మళ్లీ పలకండి.' }, bullets: examples.slice(0, 3).map((item) => ({ en: item.en, te: item.te })) },
        { heading: { en: 'Step 2: Read and connect', te: 'మెట్టు 2: చదివి జత చేయండి' }, body: { en: 'Point to the written word while saying it. Connect the sound or word with its meaning or picture.', te: 'పదాన్ని పలుకుతూ దానిపై వేలు చూపండి. ధ్వని లేదా పదాన్ని దాని అర్థం లేదా బొమ్మతో జత చేయండి.' }, bullets: examples.slice(3).map((item) => ({ en: item.en, te: item.te })) },
        { heading: { en: 'Step 3: Try it yourself', te: 'మెట్టు 3: మీరే ప్రయత్నించండి' }, body: { en: practiceEn, te: practiceTe } },
      ],
      realLifeExamples: examples,
      activity: {
        title: { en: 'Read, point and draw', te: 'చదవండి, చూపండి, బొమ్మ వేయండి' },
        adultSupervisionRequired: false,
        supervisionLabel: 'Independent or parent-guided',
        materials: ['Paper', 'Pencil or crayons', 'Picture cards or a storybook'],
        howToIntroduce: { en: 'Write or show the examples one at a time and read each one together.', te: 'ఉదాహరణలను ఒక్కొక్కటిగా రాసి లేదా చూపించి కలిసి చదవండి.' },
        childParticipation: { en: 'The child reads each example, points to its first sound or key word, and draws one example.', te: 'పిల్లలు ప్రతి ఉదాహరణను చదివి, మొదటి ధ్వని లేదా ముఖ్య పదాన్ని చూపించి, ఒక బొమ్మ వేస్తారు.' },
        whatChildLearns: { en: 'Sound recognition, vocabulary, careful observation and early writing.', te: 'ధ్వనుల గుర్తింపు, పదజాలం, పరిశీలన మరియు ప్రాథమిక రచనా నైపుణ్యం.' },
        parentGuidance: { en: 'Keep practice short and encouraging. Let the child try before giving the answer.', te: 'అభ్యాసాన్ని చిన్నదిగా, ప్రోత్సాహకరంగా ఉంచండి. సమాధానం చెప్పే ముందు పిల్లలను ప్రయత్నించనివ్వండి.' },
      },
      thinkPrompt: { en: practiceEn, te: practiceTe },
      fillBlanks: [
        { id: id + '-fb1', sentence: { en: 'Say and write one example from this lesson: ___.', te: 'ఈ పాఠంలోని ఒక ఉదాహరణను చెప్పి రాయండి: ___.' }, answer: examples[0]?.en ?? '' },
        { id: id + '-fb2', sentence: { en: 'The lesson helps me learn ___.', te: 'ఈ పాఠం ద్వారా నేను ___ నేర్చుకుంటాను.' }, answer: title },
      ],
      matchPairs: examples.slice(0, 4).map((item, index) => ({ id: id + '-m' + index, left: item.en, right: item.te })),
      writtenQuestions: [
        { id: id + '-w1', type: 'short', question: { en: 'Write any two examples from this lesson.', te: 'ఈ పాఠం నుండి ఏవైనా రెండు ఉదాహరణలు రాయండి.' }, sampleAnswer: { en: examples.slice(0, 2).map((item) => item.en).join(', '), te: examples.slice(0, 2).map((item) => item.te).join(', ') } },
      ],
      quiz: [
        { id: id + '-q1', question: { en: 'Which of these is an example from the lesson?', te: 'వీటిలో ఈ పాఠానికి చెందిన ఉదాహరణ ఏది?' }, options: [{ en: examples[0]?.en ?? 'Example', te: examples[0]?.te ?? 'ఉదాహరణ' }, { en: 'Not in this lesson', te: 'ఈ పాఠంలో లేదు' }, { en: 'Not in this lesson', te: 'ఈ పాఠంలో లేదు' }, { en: 'Not in this lesson', te: 'ఈ పాఠంలో లేదు' }], correctIndex: 0, explanation: { en: examples[0]?.en ?? 'This is an example.', te: examples[0]?.te ?? 'ఇది ఒక ఉదాహరణ.' } },
        { id: id + '-q2', question: { en: 'What should you do when practising?', te: 'అభ్యాసం చేసేటప్పుడు ఏమి చేయాలి?' }, options: [{ en: 'Rush', te: 'తొందరపడాలి' }, { en: 'Look, listen and practise carefully', te: 'జాగ్రత్తగా చూసి, విని అభ్యసించాలి' }, { en: 'Skip every example', te: 'అన్ని ఉదాహరణలు వదిలేయాలి' }, { en: 'Guess without reading', te: 'చదవకుండా ఊహించాలి' }], correctIndex: 1, explanation: { en: 'Careful reading and practice help learning.', te: 'శ్రద్ధగా చదివి అభ్యసించడం వల్ల నేర్చుకోవడం సులభం.' } },
      ],
      revisionNotes: [
        { en: focusEn, te: focusTe },
        ...examples.slice(0, 4).map((item) => ({ en: item.en, te: item.te })),
        { en: 'Read slowly, repeat clearly and practise a little every day.', te: 'నెమ్మదిగా చదవండి, స్పష్టంగా పలకండి, ప్రతిరోజూ కొద్దిసేపు అభ్యసించండి.' },
      ],
    },
  };
}

function pendingTopic(
  id: string,
  title: string,
  titleTe: string,
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' = 'Beginner',
  durationMinutes = 20,
  syllabusSource: 'Core Curriculum' | 'Supplementary Enrichment' = 'Core Curriculum',
): Topic {
  return {
    id,
    title,
    titleTe,
    durationMinutes,
    contentStatus: 'syllabus',
    syllabusSource,
    difficulty,
    printableType: 'worksheet',
    summary: {
      en: `Syllabus unit queued for full lesson expansion. Print the syllabus outline or ask the AI Teacher to teach "${title}" live in Telugu and English.`,
      te: `ఈ పాఠం సిలబస్‌లో చేర్చబడింది. సిలబస్ ప్రింట్ తీసుకోవచ్చు లేదా AI టీచర్‌ను "${titleTe}" గురించి తెలుగులో మరియు ఇంగ్లీష్‌లో వివరించమని అడగవచ్చు.`,
    },
  };
}

const class1Subjects: SubjectOrCourse[] = [
  {
    id: 'c1-telugu',
    name: 'Telugu',
    nameTe: 'తెలుగు',
    shortDesc: 'Vowels (అచ్చులు), simple words, rhymes, and joyful picture reading.',
    shortDescTe: 'అచ్చులు, సరళమైన పదాలు, బొమ్మల కథలు మరియు గేయాలు.',
    modelExamTitle: 'Class 1 Telugu Model Examination (25 Marks)',
    chapters: [
      {
        id: 'c1-tel-u1',
        unitNumber: 1,
        title: 'Telugu Vowels — అచ్చులు (అ నుండి అః వరకు)',
        titleTe: 'అచ్చులు — అ నుండి అః వరకు',
        topics: [
          {
            id: 'c1-tel-u1-t1',
            title: 'Short & Long Vowels (అ–ఊ)',
            titleTe: 'హ్రస్వ, దీర్ఘ అచ్చులు (అ–ఊ)',
            durationMinutes: 25,
            contentStatus: 'complete',
            syllabusSource: 'Core Curriculum',
            difficulty: 'Beginner',
            printableType: 'lesson',
            lesson: {
              objectives: [
                {
                  en: 'Recognize and pronounce the first six Telugu vowels: అ, ఆ, ఇ, ఈ, ఉ, ఊ.',
                  te: 'తెలుగులోని మొదటి ఆరు అచ్చులను (అ, ఆ, ఇ, ఈ, ఉ, ఊ) గుర్తించి సరిగ్గా పలకడం.',
                },
                {
                  en: 'Distinguish short sound (హ్రస్వం) and long sound (దీర్ఘం) pairs using picture words.',
                  te: 'హ్రస్వ మరియు దీర్ఘ స్వరాల మధ్య తేడాను బొమ్మల పదాల ద్వారా తెలుసుకోవడం.',
                },
              ],
              introduction: {
                en: 'Every language starts with sweet sounds we speak easily. In Telugu, these opening sounds are called అచ్చులు (Achulu — Vowels). Notice how they come in friendly pairs: a short sound followed by a stretched long sound!',
                te: 'ప్రతి భాషకూ మనం సులభంగా పలికే అందమైన ధ్వనులు మూలం. తెలుగులో వీటిని అచ్చులు అంటారు. అవి చిన్నగా పలికే హ్రస్వం, సాగదీసి పలికే దీర్ఘం జతలుగా ఉంటాయి!',
              },
              visual: {
                kind: 'svg-telugu-vowels',
                caption: {
                  en: 'Visual Sound Chart: Short (1 beat) vs Long (2 beats) Telugu vowel pairs with picture cues.',
                  te: 'చిత్ర ధ్వని పట్టిక: హ్రస్వ (1 మాత్ర) మరియు దీర్ఘ (2 మాత్రలు) అచ్చుల జతలు.',
                },
              },
              steps: [
                {
                  heading: { en: 'Step 1: The "A" Pair — అ and ఆ', te: 'మెట్టు 1: అ మరియు ఆ జత' },
                  body: {
                    en: 'Say "అ" quickly like the "a" in "about". Now open your mouth wider and stretch it twice as long for "ఆ". Clap once for అ, clap twice for ఆ.',
                    te: '"అ" అని చిన్నగా పలకండి (అమ్మ). నోరు ఇంకాస్త తెరిచి రెండింతలు సాగదీసి "ఆ" అనండి (ఆవు). "అ" కు ఒక చప్పట్టు, "ఆ" కు రెండు చప్పట్లు కొట్టండి.',
                  },
                  bullets: [
                    { en: 'అ — అమ్మ (Amma / Mother)', te: 'అ — అమ్మ (మనల్ని ప్రేమతో పెంచేవారు)' },
                    { en: 'ఆ — ఆవు (Aavu / Cow)', te: 'ఆ — ఆవు (పాలను ఇచ్చే సాధు జంతువు)' },
                  ],
                },
                {
                  heading: { en: 'Step 2: The "I" Pair — ఇ and ఈ', te: 'మెట్టు 2: ఇ మరియు ఈ జత' },
                  body: {
                    en: 'Smile gently to say "ఇ" quickly, as in ఇల్లు (house). Stretch the smile sound to say "ఈ", as in ఈగ (fly) or ఈక (feather).',
                    te: 'చిరునవ్వుతో చిన్నగా "ఇ" అనండి (ఇల్లు). అదే ధ్వనిని సాగదీసి "ఈ" అనండి (ఈక, ఈగ).',
                  },
                  bullets: [
                    { en: 'ఇ — ఇల్లు (Illu / House)', te: 'ఇ — ఇల్లు (మనం నివసించే స్థలం)' },
                    { en: 'ఈ — ఈక (Eeka / Feather)', te: 'ఈ — ఈక (పక్షికి ఉండే తేలికైన రెక్క భాగం)' },
                  ],
                },
                {
                  heading: { en: 'Step 3: The "U" Pair — ఉ and ఊ', te: 'మెట్టు 3: ఉ మరియు ఊ జత' },
                  body: {
                    en: 'Round your lips like blowing a tiny bubble for "ఉ" (ఉడుత — squirrel). Hold your rounded lips longer for "ఊ" (ఊయల — swing).',
                    te: 'పెదాలను గుండ్రంగా చేసి చిన్నగా "ఉ" అనండి (ఉడుత). అలాగే సాగదీసి "ఊ" అనండి (ఊయల).',
                  },
                  bullets: [
                    { en: 'ఉ — ఉడుత (Udutha / Squirrel)', te: 'ఉ — ఉడుత (చెట్లపై గంతులేసే చిన్న జంతువు)' },
                    { en: 'ఊ — ఊయల (Ooyala / Swing)', te: 'ఊ — ఊయల (పిల్లలు ఆడుకునే ఉయ్యాల)' },
                  ],
                },
              ],
              realLifeExamples: [
                {
                  en: 'When calling out "అమ్మా!" (Ammaa!), notice the final sound stretches — that is a దీర్ఘం (long vowel).',
                  te: 'మనం "అమ్మా!" అని పిలిచినప్పుడు చివరి ధ్వని సాగుతుంది — అదే దీర్ఘం.',
                },
                {
                  en: 'Look at home signboards or Telugu storybooks and circle every అ, ఆ, ఇ, ఈ you spot.',
                  te: 'ఇంటి దగ్గర ఉన్న తెలుగు బోర్డులు లేదా కథల పుస్తకాలలో అ, ఆ, ఇ, ఈ అక్షరాలను గుర్తించండి.',
                },
              ],
              activity: {
                title: { en: 'Clap & Stretch Vowel Game', te: 'చప్పట్లు కొడుతూ అచ్చుల ఆట' },
                adultSupervisionRequired: false,
                supervisionLabel: 'Independent or parent-guided',
                materials: ['Blank drawing paper', 'Crayons', 'Sand tray or flour tray (optional)'],
                howToIntroduce: {
                  en: 'Write అ and ఆ big on paper. Show the child how to trace the round curl slowly with their index finger.',
                  te: 'కాగితంపై పెద్దగా అ, ఆ రాయండి. చూపుడు వేలితో అక్షరాన్ని మెల్లగా దిద్దమని చూపించండి.',
                },
                childParticipation: {
                  en: 'Child says each vowel aloud: 1 clap for short (అ, ఇ, ఉ), 2 claps for long (ఆ, ఈ, ఊ), then traces it in sand or with crayons.',
                  te: 'పిల్లలు హ్రస్వ అక్షరానికి 1 చప్పట్టు, దీర్ఘ అక్షరానికి 2 చప్పట్లు కొట్టి, ఆపై అక్షరాన్ని దిద్దుతారు.',
                },
                whatChildLearns: {
                  en: 'Auditory discrimination between short and long vowel length plus pre-writing circular hand motion.',
                  te: 'హ్రస్వ, దీర్ఘ ధ్వనుల మధ్య తేడా మరియు అక్షరాల గుండ్రని ఆకృతిని రాసే నైపుణ్యం.',
                },
                parentGuidance: {
                  en: 'Praise effort warmly. Keep each tracing session to 10 joyful minutes so writing stays fun.',
                  te: 'ప్రతి ప్రయత్నాన్ని అభినందించండి. రోజుకు 10 నిమిషాల చొప్పున సరదాగా అభ్యసింపజేయండి.',
                },
              },
              thinkPrompt: {
                en: 'Can you name one food, fruit, or toy at home that begins with అ, ఆ, ఇ, or ఉ?',
                te: 'మీ ఇంట్లో అ, ఆ, ఇ లేదా ఉ తో మొదలయ్యే ఏదైనా ఒక పండు, తినుబండారం లేదా ఆటబొమ్మ పేరు చెప్పండి?',
              },
              fillBlanks: [
                {
                  id: 'fb-c1t1',
                  sentence: { en: 'The long partner of అ is ___.', te: 'అ కు దీర్ఘ అక్షరం ___.' },
                  answer: 'ఆ',
                  hint: 'Stretched A sound',
                },
                {
                  id: 'fb-c1t2',
                  sentence: { en: '___ల్లు means house in Telugu.', te: '___ల్లు అంటే మనం ఉండే చోటు.' },
                  answer: 'ఇ',
                  hint: 'Short I sound',
                },
              ],
              matchPairs: [
                { id: 'm1', left: 'అ', right: 'అమ్మ (Mother)' },
                { id: 'm2', left: 'ఆ', right: 'ఆవు (Cow)' },
                { id: 'm3', left: 'ఇ', right: 'ఇల్లు (House)' },
                { id: 'm4', left: 'ఉ', right: 'ఉడుత (Squirrel)' },
                { id: 'm5', left: 'ఊ', right: 'ఊయల (Swing)' },
              ],
              writtenQuestions: [
                {
                  id: 'wq1',
                  type: 'short',
                  question: {
                    en: 'Write the three short vowels and three long vowels from అ to ఊ.',
                    te: 'అ నుండి ఊ వరకు ఉన్న మూడు హ్రస్వ అచ్చులు, మూడు దీర్ఘ అచ్చులు రాయండి.',
                  },
                  sampleAnswer: {
                    en: 'Short vowels (హ్రస్వాలు): అ, ఇ, ఉ. Long vowels (దీర్ఘాలు): ఆ, ఈ, ఊ.',
                    te: 'హ్రస్వ అచ్చులు: అ, ఇ, ఉ. దీర్ఘ అచ్చులు: ఆ, ఈ, ఊ.',
                  },
                },
              ],
              quiz: [
                {
                  id: 'q1',
                  question: { en: 'Which vowel starts the word ఆవు (cow)?', te: '"ఆవు" అనే పదం ఏ అక్షరంతో మొదలవుతుంది?' },
                  options: [
                    { en: 'అ', te: 'అ' },
                    { en: 'ఆ', te: 'ఆ' },
                    { en: 'ఇ', te: 'ఇ' },
                    { en: 'ఉ', te: 'ఉ' },
                  ],
                  correctIndex: 1,
                  explanation: {
                    en: 'ఆవు begins with the long vowel ఆ (aa).',
                    te: 'ఆవు అనే పదం దీర్ఘ అక్షరం "ఆ" తో మొదలవుతుంది.',
                  },
                },
                {
                  id: 'q2',
                  question: { en: 'Which of these is a SHORT vowel (1 clap)?', te: 'వీటిలో హ్రస్వ అచ్చు (1 చప్పట్టు) ఏది?' },
                  options: [
                    { en: 'ఈ', te: 'ఈ' },
                    { en: 'ఊ', te: 'ఊ' },
                    { en: 'ఉ', te: 'ఉ' },
                    { en: 'ఆ', te: 'ఆ' },
                  ],
                  correctIndex: 2,
                  explanation: {
                    en: 'ఉ is pronounced quickly with one short beat, as in ఉడుత.',
                    te: '"ఉ" ఒక్క మాత్ర కాలంలో చిన్నగా పలికే హ్రస్వ అచ్చు.',
                  },
                },
                {
                  id: 'q3',
                  question: { en: 'What does "ఊయల" mean?', te: '"ఊయల" అంటే ఇంగ్లీష్‌లో ఏమిటి?' },
                  options: [
                    { en: 'House', te: 'ఇల్లు' },
                    { en: 'Feather', te: 'ఈక' },
                    { en: 'Swing', te: 'ఊగడానికి వాడేది (Swing)' },
                    { en: 'Mother', te: 'అమ్మ' },
                  ],
                  correctIndex: 2,
                  explanation: {
                    en: 'ఊయల means a swing that gently moves back and forth.',
                    te: 'ఊయల అంటే ఉయ్యాల (Swing).',
                  },
                },
              ],
              revisionNotes: [
                { en: 'Short vowels (1 beat): అ, ఇ, ఉ', te: 'హ్రస్వ అచ్చులు (1 మాత్ర): అ, ఇ, ఉ' },
                { en: 'Long vowels (2 beats): ఆ, ఈ, ఊ', te: 'దీర్ఘ అచ్చులు (2 మాత్రలు): ఆ, ఈ, ఊ' },
                { en: 'Key words: అమ్మ, ఆవు, ఇల్లు, ఈక, ఉడుత, ఊయల', te: 'ముఖ్య పదాలు: అమ్మ, ఆవు, ఇల్లు, ఈక, ఉడుత, ఊయల' },
              ],
            },
          },
          {
            id: 'c1-tel-u1-t2',
            title: 'Remaining Telugu Vowels (ఋ–అః)',
            titleTe: 'మిగిలిన తెలుగు అచ్చులు (ఋ–అః)',
            durationMinutes: 25,
            contentStatus: 'complete',
            syllabusSource: 'Core Curriculum',
            difficulty: 'Beginner',
            printableType: 'lesson',
            lesson: {
              objectives: [
                { en: 'Recognize the remaining traditional Telugu vowels: ఋ, ౠ, ఌ, ౡ, ఎ, ఏ, ఐ, ఒ, ఓ, ఔ, అం, అః.', te: 'మిగిలిన సంప్రదాయ తెలుగు అచ్చులు ఋ, ౠ, ఌ, ౡ, ఎ, ఏ, ఐ, ఒ, ఓ, ఔ, అం, అః లను గుర్తించడం.' },
                { en: 'Read familiar words that begin with ఎ, ఏ, ఐ, ఒ, ఓ and ఔ.', te: 'ఎ, ఏ, ఐ, ఒ, ఓ, ఔ అక్షరాలతో మొదలయ్యే పరిచయమైన పదాలను చదవడం.' },
                { en: 'Understand that ఋ, ౠ, ఌ and ౡ are rare in everyday modern Telugu words.', te: 'ఋ, ౠ, ఌ, ౡ అక్షరాలు నేటి సాధారణ తెలుగు పదాల్లో చాలా అరుదుగా కనిపిస్తాయని తెలుసుకోవడం.' }
              ],
              introduction: {
                en: 'We have already learned అ, ఆ, ఇ, ఈ, ఉ and ఊ. Now let us explore the other vowel signs. Some are heard in everyday words, while a few are mostly seen in traditional spelling and Sanskrit-based words.',
                te: 'ఇప్పటికే అ, ఆ, ఇ, ఈ, ఉ, ఊ నేర్చుకున్నాం. ఇప్పుడు మిగిలిన అచ్చులను చూద్దాం. కొన్ని మన రోజువారీ మాటల్లో వినిపిస్తాయి; మరికొన్ని సంప్రదాయ పదాల్లో ఎక్కువగా కనిపిస్తాయి.'
              },
              visual: {
                kind: 'svg-telugu-vowels',
                caption: { en: 'Telugu vowel reference chart: traditional order with familiar example words.', te: 'తెలుగు అచ్చుల సూచిక పట్టిక: సంప్రదాయ క్రమం మరియు సులభమైన ఉదాహరణ పదాలు.' },
                labels: ['ఋ','ౠ','ఌ','ౡ','ఎ','ఏ','ఐ','ఒ','ఓ','ఔ','అం','అః']
              },
              steps: [
                {
                  heading: { en: 'Step 1: Rare traditional vowels', te: 'మెట్టు 1: అరుదుగా కనిపించే సంప్రదాయ అచ్చులు' },
                  body: { en: 'Read ఋ, ౠ, ఌ and ౡ slowly. These letters are part of the traditional vowel list, but children will rarely meet ౠ, ఌ and ౡ in ordinary Telugu reading. Do not worry if they feel unfamiliar.', te: 'ఋ, ౠ, ఌ, ౡ అక్షరాలను నెమ్మదిగా చదవండి. ఇవి సంప్రదాయ అచ్చుల జాబితాలో ఉంటాయి. అయితే ౠ, ఌ, ౡ సాధారణ తెలుగు చదువులో చాలా అరుదుగా కనిపిస్తాయి. వెంటనే గుర్తుపట్టకపోయినా పరవాలేదు.' },
                  bullets: [
                    { en: 'ఋ — seen in words such as ఋషి (sage).', te: 'ఋ — ఋషి అనే పదంలో కనిపిస్తుంది.' },
                    { en: 'ౠ, ఌ, ౡ — rare letters; learn to recognize their shapes.', te: 'ౠ, ఌ, ౡ — అరుదైన అక్షరాలు; వాటి ఆకారాలను గుర్తించండి.' }
                  ]
                },
                {
                  heading: { en: 'Step 2: Everyday vowel sounds', te: 'మెట్టు 2: రోజువారీ అచ్చు ధ్వనులు' },
                  body: { en: 'Say each sound and read the example: ఎలుక, ఏనుగు, ఐదు, ఒంటె, ఓడ and ఔషధం. Notice how the first letter guides the sound of the word.', te: 'ప్రతి అక్షరాన్ని పలికి ఉదాహరణ పదాన్ని చదవండి: ఎలుక, ఏనుగు, ఐదు, ఒంటె, ఓడ, ఔషధం. మొదటి అక్షరం పదం పలుకుబడికి ఎలా సహాయపడుతుందో గమనించండి.' },
                  bullets: [
                    { en: 'ఎ — ఎలుక (mouse); ఏ — ఏనుగు (elephant).', te: 'ఎ — ఎలుక; ఏ — ఏనుగు.' },
                    { en: 'ఐ — ఐదు (five); ఒ — ఒంటె (camel).', te: 'ఐ — ఐదు; ఒ — ఒంటె.' },
                    { en: 'ఓ — ఓడ (ship); ఔ — ఔషధం (medicine).', te: 'ఓ — ఓడ; ఔ — ఔషధం.' }
                  ]
                },
                {
                  heading: { en: 'Step 3: Anusvara and visarga signs', te: 'మెట్టు 3: అనుస్వారం మరియు విసర్గ గుర్తులు' },
                  body: { en: 'అం is called anusvara and అః is called visarga. You may see them in traditional spelling and Sanskrit-derived words. Practice recognizing the signs without rushing.', te: 'అం ను అనుస్వారం, అః ను విసర్గ అంటారు. ఇవి సంప్రదాయ అక్షరరూపాల్లో మరియు సంస్కృత మూల పదాల్లో కనిపిస్తాయి. తొందరపడకుండా వాటిని గుర్తించడం అభ్యసించండి.' },
                  bullets: [
                    { en: 'అం — the dot above the letter is important.', te: 'అం — అక్షరం పైన ఉండే బిందువును గమనించండి.' },
                    { en: 'అః — the two small marks after the letter identify visarga.', te: 'అః — అక్షరం తరువాత ఉండే రెండు చిన్న గుర్తులు విసర్గను సూచిస్తాయి.' }
                  ]
                }
              ],
              realLifeExamples: [
                { en: 'Find the words ఏనుగు, ఐదు or ఓడ in a Telugu picture book and point to the first vowel.', te: 'తెలుగు బొమ్మల పుస్తకంలో ఏనుగు, ఐదు లేదా ఓడ పదాలను చూసి మొదటి అచ్చును చూపండి.' },
                { en: 'Make a small word-and-picture card for ఎలుక, ఒంటె and ఔషధం.', te: 'ఎలుక, ఒంటె, ఔషధం పదాలకు చిన్న బొమ్మల కార్డులు తయారు చేయండి.' }
              ],
              activity: {
                title: { en: 'Vowel Picture Match', te: 'అచ్చు–బొమ్మ జత ఆట' },
                adultSupervisionRequired: false,
                supervisionLabel: 'Independent or parent-guided',
                materials: ['Paper cards', 'Pencil or crayons', 'A Telugu picture book'],
                howToIntroduce: { en: 'Write ఎ, ఏ, ఐ, ఒ, ఓ and ఔ on separate cards. Draw or write one example word beside each.', te: 'ఎ, ఏ, ఐ, ఒ, ఓ, ఔ అక్షరాలను వేర్వేరు కార్డులపై రాసి, ఒక్కో అక్షరానికి ఒక ఉదాహరణ పదం లేదా బొమ్మ వేయండి.' },
                childParticipation: { en: 'The child reads the vowel, says its example word and matches it to the correct card.', te: 'పిల్లలు అచ్చును చదివి, ఉదాహరణ పదాన్ని పలికి, సరైన కార్డుతో జత చేస్తారు.' },
                whatChildLearns: { en: 'Vowel recognition, sound-letter connection and early vocabulary.', te: 'అచ్చుల గుర్తింపు, ధ్వని–అక్షర సంబంధం మరియు కొత్త పదాలు.' },
                parentGuidance: { en: 'Practice a few cards at a time. Celebrate careful reading rather than speed.', te: 'ఒక్కసారి కొన్ని కార్డులనే అభ్యసించండి. వేగం కంటే శ్రద్ధగా చదవడాన్ని ప్రోత్సహించండి.' }
              },
              thinkPrompt: { en: 'Which vowel begins the word ఏనుగు? Can you find another word that starts with the same vowel?', te: 'ఏనుగు అనే పదం ఏ అచ్చుతో మొదలవుతుంది? అదే అచ్చుతో మొదలయ్యే మరో పదం చెప్పగలరా?' },
              fillBlanks: [
                { id: 'c1telv-f1', sentence: { en: '___నుగు means elephant.', te: '___నుగు అంటే ఏనుగు.' }, answer: 'ఏ', hint: 'Long E sound' },
                { id: 'c1telv-f2', sentence: { en: 'ఐదు means the number ___.', te: 'ఐదు అంటే సంఖ్య ___.' }, answer: '5', hint: 'Count one, two, three, four…' }
              ],
              matchPairs: [
                { id: 'c1telv-m1', left: 'ఎ', right: 'ఎలుక (Mouse)' },
                { id: 'c1telv-m2', left: 'ఏ', right: 'ఏనుగు (Elephant)' },
                { id: 'c1telv-m3', left: 'ఐ', right: 'ఐదు (Five)' },
                { id: 'c1telv-m4', left: 'ఒ', right: 'ఒంటె (Camel)' },
                { id: 'c1telv-m5', left: 'ఓ', right: 'ఓడ (Ship)' }
              ],
              writtenQuestions: [
                { id: 'c1telv-w1', type: 'short', question: { en: 'Write any four vowels from ఎ to ఔ and one example word for each.', te: 'ఎ నుండి ఔ వరకు ఉన్న ఏవైనా నాలుగు అచ్చులు, ఒక్కో అచ్చుకు ఒక ఉదాహరణ పదం రాయండి.' }, sampleAnswer: { en: 'ఎ–ఎలుక, ఏ–ఏనుగు, ఐ–ఐదు, ఒ–ఒంటె.', te: 'ఎ–ఎలుక, ఏ–ఏనుగు, ఐ–ఐదు, ఒ–ఒంటె.' } }
              ],
              quiz: [
                { id: 'c1telv-q1', question: { en: 'Which vowel begins ఏనుగు?', te: 'ఏనుగు ఏ అచ్చుతో మొదలవుతుంది?' }, options: [{ en: 'ఎ', te: 'ఎ' }, { en: 'ఏ', te: 'ఏ' }, { en: 'ఐ', te: 'ఐ' }, { en: 'ఒ', te: 'ఒ' }], correctIndex: 1, explanation: { en: 'ఏనుగు begins with ఏ.', te: 'ఏనుగు అనే పదం ఏ అచ్చుతో మొదలవుతుంది.' } },
                { id: 'c1telv-q2', question: { en: 'What does ఐదు mean?', te: 'ఐదు అంటే ఏమిటి?' }, options: [{ en: 'Four', te: 'నాలుగు' }, { en: 'Five', te: 'ఐదు' }, { en: 'Six', te: 'ఆరు' }, { en: 'Seven', te: 'ఏడు' }], correctIndex: 1, explanation: { en: 'ఐదు means five.', te: 'ఐదు అంటే Five.' } },
                { id: 'c1telv-q3', question: { en: 'Which word starts with ఓ?', te: 'ఓ అచ్చుతో మొదలయ్యే పదం ఏది?' }, options: [{ en: 'ఓడ', te: 'ఓడ' }, { en: 'ఎలుక', te: 'ఎలుక' }, { en: 'ఒంటె', te: 'ఒంటె' }, { en: 'ఏనుగు', te: 'ఏనుగు' }], correctIndex: 0, explanation: { en: 'ఓడ starts with ఓ.', te: 'ఓడ అనే పదం ఓ తో మొదలవుతుంది.' } }
              ],
              revisionNotes: [
                { en: 'Everyday examples: ఎలుక, ఏనుగు, ఐదు, ఒంటె, ఓడ, ఔషధం.', te: 'రోజువారీ ఉదాహరణలు: ఎలుక, ఏనుగు, ఐదు, ఒంటె, ఓడ, ఔషధం.' },
                { en: 'ఋ, ౠ, ఌ and ౡ are traditional and mostly rare in modern everyday Telugu.', te: 'ఋ, ౠ, ఌ, ౡ సంప్రదాయ అచ్చులు; నేటి సాధారణ తెలుగు వాడుకలో అరుదు.' },
                { en: 'అం is anusvara; అః is visarga.', te: 'అం అనుస్వారం; అః విసర్గ.' }
              ]
            }
          },
        ],
      },
      {
        id: 'c1-tel-u2',
        unitNumber: 2,
        title: 'Consonants & Simple Words',
        titleTe: 'హల్లులు మరియు సరళమైన పదాలు',
        topics: [
          starterLessonTopic('c1-tel-u2-t1', 'First Telugu Consonants (క–ఞ)', 'మొదటి తెలుగు హల్లులు (క–ఞ)', 'Learn the first Telugu consonants క, ఖ, గ, ఘ and ఙ. Notice the consonant sound at the beginning of each example word.', 'క, ఖ, గ, ఘ, ఙ మొదటి తెలుగు హల్లులను నేర్చుకోండి. ప్రతి ఉదాహరణ పదం మొదట వచ్చే హల్లు ధ్వనిని గమనించండి.', [{en:'క — కలం (pen)',te:'క — కలం'}, {en:'ఖ — ఖడ్గం (sword; recognition word)',te:'ఖ — ఖడ్గం (గుర్తింపు కోసం ఉదాహరణ)'}, {en:'గ — గది (room)',te:'గ — గది'}, {en:'ఘ — ఘంట (bell; traditional word)',te:'ఘ — ఘంట'}, {en:'ఙ — a nasal consonant used in written letter groups',te:'ఙ — అక్షర సమూహాల్లో కనిపించే నాసిక్య హల్లు'}], 'Point to క, ఖ, గ, ఘ and ఙ. Say each sound and find a familiar word or letter group containing it.', 'క, ఖ, గ, ఘ, ఙ అక్షరాలను చూపుతూ పలకండి. ప్రతి అక్షరంతో వచ్చే పరిచయమైన పదం లేదా అక్షర సమూహాన్ని గుర్తించండి.'),
          starterLessonTopic('c1-tel-u2-t2', 'Simple Telugu Words', 'సరళమైన తెలుగు పదాలు', 'Read short familiar Telugu words by joining their sounds. Start with clear two-syllable words and understand their meanings.', 'ధ్వనులను కలిపి చిన్న తెలుగు పదాలను చదవండి. సులభమైన పదాలతో మొదలుపెట్టి వాటి అర్థాలను తెలుసుకోండి.', [{en:'అమ్మ — mother',te:'అమ్మ — తల్లి'}, {en:'అక్క — elder sister',te:'అక్క — అక్క'}, {en:'ఇల్లు — house',te:'ఇల్లు — నివాసం'}, {en:'కల — dream',te:'కల — స్వప్నం'}, {en:'పలక — slate',te:'పలక — రాయడానికి ఉపయోగించే పలక'}], 'Read each word aloud, clap its spoken parts, and use one word in a short sentence.', 'ప్రతి పదాన్ని గట్టిగా చదివి, పలికే భాగాలకు చప్పట్లు కొట్టి, ఒక పదంతో చిన్న వాక్యం చెప్పండి.'),
        ],
      },
    ],
  },
  {
    id: 'c1-english',
    name: 'English',
    nameTe: 'ఇంగ్లీష్',
    shortDesc: 'Phonics sounds, greeting words, naming words, and picture stories.',
    shortDescTe: 'అక్షర ధ్వనులు, పరిచయ వాక్యాలు, నామవాచకాలు మరియు చిత్ర కథలు.',
    modelExamTitle: 'Class 1 English Model Paper (25 Marks)',
    chapters: [
      {
        id: 'c1-eng-u1',
        unitNumber: 1,
        title: 'Alphabet Sounds & Naming Words',
        titleTe: 'అక్షర ధ్వనులు మరియు పేర్లు',
        topics: [
          starterLessonTopic('c1-eng-u1-t1', 'English Short Vowel Sounds', 'ఇంగ్లీష్ చిన్న అచ్చు ధ్వనులు', 'Recognize the five short vowel sounds in simple English words: a, e, i, o and u.', 'సులభమైన ఇంగ్లీష్ పదాల్లో a, e, i, o, u అనే ఐదు చిన్న అచ్చు ధ్వనులను గుర్తించండి.', [{en:'a — apple',te:'a — ఆపిల్'}, {en:'e — egg',te:'e — గుడ్డు'}, {en:'i — ink',te:'i — సిరా'}, {en:'o — orange',te:'o — నారింజ'}, {en:'u — umbrella',te:'u — గొడుగు'}], 'Say the vowel sound, read its example word, and circle the vowel letter in each word.', 'అచ్చు ధ్వనిని పలికి, ఉదాహరణ పదాన్ని చదివి, ప్రతి పదంలోని అచ్చు అక్షరానికి వృత్తం వేయండి.'),
          starterLessonTopic('c1-eng-u1-t2', 'Polite Words and Greetings', 'మర్యాద పదాలు మరియు పలకరింపులు', 'Use friendly everyday English greetings and polite words when speaking with family, teachers and friends.', 'కుటుంబ సభ్యులు, ఉపాధ్యాయులు, స్నేహితులతో మాట్లాడేటప్పుడు మర్యాదపూర్వకమైన ఇంగ్లీష్ పలకరింపులు మరియు పదాలను ఉపయోగించండి.', [{en:'Hello — నమస్కారం',te:'Hello — నమస్కారం'}, {en:'Please — దయచేసి',te:'Please — దయచేసి'}, {en:'Thank you — ధన్యవాదాలు',te:'Thank you — ధన్యవాదాలు'}, {en:'Sorry — క్షమించండి',te:'Sorry — క్షమించండి'}, {en:'Good morning — శుభోదయం',te:'Good morning — శుభోదయం'}], 'Choose a greeting for the morning and use please or thank you in a short role-play with a family member.', 'ఉదయం చెప్పే పలకరింపును ఎంచుకుని, కుటుంబ సభ్యునితో చిన్న సంభాషణలో please లేదా thank you ఉపయోగించండి.'),
        ],
      },
    ],
  },
  {
    id: 'c1-math',
    name: 'Mathematics',
    nameTe: 'గణితం',
    shortDesc: 'Numbers 1–100, counting objects, shapes, and simple addition/subtraction.',
    shortDescTe: '1–100 సంఖ్యలు, లెక్కింపు, ఆకారాలు మరియు కూడిక–తీసివేత.',
    modelExamTitle: 'Class 1 Mathematics Worksheet Test',
    chapters: [
      {
        id: 'c1-math-u1',
        unitNumber: 1,
        title: 'Counting & Bundling Tens',
        titleTe: 'లెక్కింపు మరియు పదుల కట్టలు',
        topics: [
          {
            id: 'c1-math-u1-t1',
            title: 'Counting 1 to 20 with Tens & Ones',
            titleTe: 'పదులు మరియు ఒకట్లతో 1 నుండి 20 లెక్కింపు',
            durationMinutes: 25,
            contentStatus: 'complete',
            syllabusSource: 'Core Curriculum',
            difficulty: 'Beginner',
            printableType: 'worksheet',
            lesson: {
              objectives: [
                { en: 'Count concrete objects accurately from 1 to 20.', te: 'వస్తువులను 1 నుండి 20 వరకు సరిగ్గా లెక్కించడం.' },
                { en: 'Group 10 loose sticks into 1 bundle of Ten to build numbers 11–20.', te: '10 విడి పుల్లలను 1 పది కట్టగా కట్టి 11–20 సంఖ్యలను అర్థం చేసుకోవడం.' },
              ],
              introduction: {
                en: 'When we have too many loose objects, counting becomes easy if we tie every 10 objects into one neat bundle! That bundle is called a TEN (పది).',
                te: 'చాలా విడి వస్తువులు ఉన్నప్పుడు, ప్రతి 10 వస్తువులను ఒక కట్టగా కడితే లెక్కించడం చాలా సులభం! ఆ కట్టను "పది" (TEN) అంటాము.',
              },
              visual: {
                kind: 'svg-place-value',
                caption: {
                  en: 'Interactive Place-Value Builder: Slide or click to add Tens bundles and Ones cubes.',
                  te: 'స్థాన విలువ బిల్డర్: పదుల కట్టలు మరియు ఒకట్ల గడులను చేర్చి సంఖ్యను చూడండి.',
                },
              },
              steps: [
                {
                  heading: { en: 'Step 1: Count One to Nine', te: 'మెట్టు 1: ఒకటి నుండి తొమ్మిది వరకు' },
                  body: {
                    en: 'Single loose beads or sticks are called ONES (ఒకట్లు). 1, 2, 3, 4, 5, 6, 7, 8, 9 are all single ones.',
                    te: 'విడిగా ఉండే పూసలు లేదా పుల్లలను ఒకట్లు (Ones) అంటాము.',
                  },
                },
                {
                  heading: { en: 'Step 2: Tie Ten Together!', te: 'మెట్టు 2: పది కలిపి కట్ట కట్టండి!' },
                  body: {
                    en: 'When you add 1 more stick to 9, you get 10. Tie them with a rubber band — now you have 1 TEN and 0 ONES (written 10).',
                    te: '9 కు ఇంకో 1 కలిపితే 10 అవుతుంది. దాన్ని ఒక కట్ట కడితే 1 పది, 0 ఒకట్లు = 10.',
                  },
                },
                {
                  heading: { en: 'Step 3: Build Teen Numbers (11–19)', te: 'మెట్టు 3: 11 నుండి 19 సంఖ్యలు' },
                  body: {
                    en: 'Keep 1 bundle of ten and place extra loose ones beside it. 1 ten + 3 ones = 13! 1 ten + 7 ones = 17!',
                    te: '1 పది కట్ట పక్కన విడి ఒకట్లు ఉంచండి. 1 పది + 3 ఒకట్లు = 13! 1 పది + 7 ఒకట్లు = 17!',
                  },
                },
              ],
              realLifeExamples: [
                { en: '10 fingers on both hands equal 1 full Ten.', te: 'మన రెండు చేతుల 10 వేళ్లు ఒక పూర్తి పది కట్ట లాంటివి.' },
                { en: 'A box of 10 crayons plus 4 loose crayons equals 14 crayons.', te: '10 క్రేయాన్ల డబ్బా + 4 విడి క్రేయాన్లు = 14 క్రేయాన్లు.' },
              ],
              activity: {
                title: { en: 'Kitchen Stick Bundling', te: 'పుల్లలతో పదుల కట్టల ఆట' },
                adultSupervisionRequired: false,
                supervisionLabel: 'Independent or parent-guided',
                materials: ['20 popsicle sticks or safe drinking straws', '2 soft rubber bands', 'Number cards 10–20'],
                howToIntroduce: {
                  en: 'Place 14 loose sticks on the mat and challenge the child to count out 10 first.',
                  te: '14 విడి పుల్లలను ఉంచి ముందుగా 10 లెక్కించమని చెప్పండి.',
                },
                childParticipation: {
                  en: 'Child ties 10 sticks together into 1 Ten bundle, places the 4 remaining sticks beside it, and reads "14".',
                  te: 'పిల్లలు 10 పుల్లలను కట్టగా కట్టి, పక్కన 4 విడి పుల్లలు ఉంచి "14" అని చదువుతారు.',
                },
                whatChildLearns: {
                  en: 'Deep concrete understanding of base-10 place value instead of rote memorization.',
                  te: 'వట్టి కంఠస్థం కాకుండా సంఖ్యల స్థాన విలువను స్పష్టంగా అర్థం చేసుకుంటారు.',
                },
                parentGuidance: {
                  en: 'Try 12, 15, 18, and finally tie two bundles of ten to celebrate discovering 20!',
                  te: '12, 15, 18 అభ్యసించిన తర్వాత రెండు పదుల కట్టలతో 20 ను చూపించండి.',
                },
              },
              thinkPrompt: {
                en: 'If you have 1 bundle of ten and 6 loose pebbles, how many pebbles do you have? What if you tie 1 more full bundle of ten?',
                te: 'మీ దగ్గర 1 పది కట్ట, 6 విడి గులకరాళ్లు ఉంటే మొత్తం ఎన్ని? ఇంకో 10 గులకరాళ్ల కట్ట కలిపితే ఎన్ని?',
              },
              fillBlanks: [
                { id: 'c1m-f1', sentence: { en: '1 ten + 5 ones = ___', te: '1 పది + 5 ఒకట్లు = ___' }, answer: '15' },
                { id: 'c1m-f2', sentence: { en: '2 tens + 0 ones = ___', te: '2 పదులు + 0 ఒకట్లు = ___' }, answer: '20' },
              ],
              matchPairs: [
                { id: 'cm1', left: '1 Ten + 2 Ones', right: '12' },
                { id: 'cm2', left: '1 Ten + 6 Ones', right: '16' },
                { id: 'cm3', left: '1 Ten + 9 Ones', right: '19' },
                { id: 'cm4', left: '2 Tens + 0 Ones', right: '20' },
              ],
              writtenQuestions: [
                {
                  id: 'c1m-w1',
                  type: 'short',
                  question: { en: 'Explain how 17 is built from Tens and Ones.', te: '17 ను పదులు మరియు ఒకట్లలో ఎలా విడదీసి చూపుతారు?' },
                  sampleAnswer: { en: '17 has 1 bundle of Ten (10) and 7 single Ones (7).', te: '17 లో 1 పది (10) మరియు 7 ఒకట్లు (7) ఉంటాయి.' },
                },
              ],
              quiz: [
                {
                  id: 'c1m-q1',
                  question: { en: 'How many ones are in one bundle of TEN?', te: 'ఒక "పది" కట్టలో ఎన్ని ఒకట్లు ఉంటాయి?' },
                  options: [
                    { en: '5', te: '5' },
                    { en: '9', te: '9' },
                    { en: '10', te: '10' },
                    { en: '12', te: '12' },
                  ],
                  correctIndex: 2,
                  explanation: { en: '10 single ones grouped together make 1 bundle of Ten.', te: '10 ఒకట్లను కలిపితే 1 పది కట్ట అవుతుంది.' },
                },
                {
                  id: 'c1m-q2',
                  question: { en: 'What number is 1 Ten and 8 Ones?', te: '1 పది మరియు 8 ఒకట్లు కలిపితే ఏ సంఖ్య?' },
                  options: [
                    { en: '16', te: '16' },
                    { en: '18', te: '18' },
                    { en: '81', te: '81' },
                    { en: '10', te: '10' },
                  ],
                  correctIndex: 1,
                  explanation: { en: '10 + 8 = 18.', te: '10 + 8 = 18.' },
                },
                {
                  id: 'c1m-q3',
                  question: { en: 'In the number 14, which digit shows the Ones place?', te: '14 అనే సంఖ్యలో ఒకట్ల స్థానంలో ఉన్న అంకె ఏది?' },
                  options: [
                    { en: '1', te: '1' },
                    { en: '4', te: '4' },
                    { en: '10', te: '10' },
                    { en: '0', te: '0' },
                  ],
                  correctIndex: 1,
                  explanation: { en: 'The right-side digit 4 stands for 4 Ones; the left digit 1 stands for 1 Ten.', te: 'కుడివైపు ఉన్న 4 ఒకట్లను, ఎడమవైపు ఉన్న 1 ఒక పదిని సూచిస్తుంది.' },
                },
              ],
              revisionNotes: [
                { en: '10 single Ones = 1 bundle of Ten.', te: '10 విడి ఒకట్లు = 1 పది కట్ట.' },
                { en: 'Left digit = Tens, Right digit = Ones.', te: 'ఎడమ అంకె = పదులు, కుడి అంకె = ఒకట్లు.' },
                { en: '2 Tens = 20.', te: '2 పదులు = 20.' },
              ],
            },
          },
          starterLessonTopic('c1-math-u1-t2', 'Addition Within 20', '20 లోపు కూడికలు', 'Add two small groups by counting all objects or counting on. Learn that the plus sign (+) means put groups together.', 'రెండు చిన్న సమూహాలను కలిపి లెక్కించడం లేదా ముందుకు లెక్కించడం ద్వారా కూడిక చేయండి. + గుర్తు కలపడం అని తెలుసుకోండి.', [{en:'2 + 3 = 5',te:'2 + 3 = 5'}, {en:'4 + 2 = 6',te:'4 + 2 = 6'}, {en:'7 + 1 = 8',te:'7 + 1 = 8'}, {en:'10 + 5 = 15',te:'10 + 5 = 15'}], 'Use buttons or pencils to show 6 + 3. Count all the objects and write the total.', '6 + 3 చూపడానికి బటన్లు లేదా పెన్సిళ్లు వాడండి. అన్నింటినీ లెక్కించి మొత్తాన్ని రాయండి.'),
          starterLessonTopic('c1-math-u1-t3', 'Shapes Around Us', 'మన చుట్టూ ఉన్న ఆకారాలు', 'Identify common flat shapes: circle, square, triangle and rectangle. Compare their sides and corners.', 'వృత్తం, చతురస్రం, త్రిభుజం, దీర్ఘచతురస్రం వంటి సాధారణ ఆకారాలను గుర్తించి వాటి భుజాలు, మూలలను పోల్చండి.', [{en:'Circle — coin',te:'వృత్తం — నాణెం'}, {en:'Square — chessboard tile',te:'చతురస్రం — చదరపు పలక'}, {en:'Triangle — road sign',te:'త్రిభుజం — రహదారి సూచిక'}, {en:'Rectangle — book cover',te:'దీర్ఘచతురస్రం — పుస్తకం అట్ట'}], 'Find one object at home for each shape and draw its outline.', 'ప్రతి ఆకారానికి ఇంట్లో ఒక వస్తువును కనుగొని దాని అంచులను గీయండి.'),
        ],
      },
    ],
  },
  {
    id: 'c1-evs',
    name: 'Environmental Studies',
    nameTe: 'పరిసరాల విజ్ఞానం',
    shortDesc: 'My family, good habits, clean surroundings, and neighborhood helpers.',
    shortDescTe: 'నా కుటుంబం, మంచి అలవాట్లు, పరిశుభ్రత మరియు సహాయకులు.',
    chapters: [{ id: 'c1-evs-u1', unitNumber: 1, title: 'Myself & My Family', titleTe: 'నేను మరియు నా కుటుంబం', topics: [starterLessonTopic('c1-evs-t1', 'Healthy Daily Habits', 'ఆరోగ్యకరమైన రోజువారీ అలవాట్లు', 'Learn simple habits that support health: washing hands, brushing teeth, bathing, eating varied food, drinking safe water and sleeping well.', 'ఆరోగ్యానికి తోడ్పడే అలవాట్లు నేర్చుకోండి: చేతులు కడుక్కోవడం, పళ్లు తోముకోవడం, స్నానం, వివిధ ఆహారాలు తినడం, శుభ్రమైన నీరు తాగడం, సమయానికి నిద్రపోవడం.', [{en:'Wash hands before eating',te:'తినే ముందు చేతులు కడుక్కోవాలి'}, {en:'Brush teeth morning and night',te:'ఉదయం, రాత్రి పళ్లు తోముకోవాలి'}, {en:'Drink clean water',te:'శుభ్రమైన నీరు తాగాలి'}, {en:'Sleep at a regular time',te:'సరైన సమయంలో నిద్రపోవాలి'}], 'Put the healthy habits in the order you follow during a normal day.', 'రోజూ పాటించే ఆరోగ్య అలవాట్లను సరైన క్రమంలో చెప్పండి.'), starterLessonTopic('c1-evs-t2', 'My Home and Community Helpers', 'నా ఇల్లు మరియు సమాజ సహాయకులు', 'Recognize different kinds of homes and understand how community helpers support people.', 'వివిధ రకాల ఇళ్లను గుర్తించి, సమాజంలో వివిధ వృత్తుల వారు మనకు ఎలా సహాయం చేస్తారో తెలుసుకోండి.', [{en:'House — a place where a family lives',te:'ఇల్లు — కుటుంబం నివసించే స్థలం'}, {en:'Teacher — helps children learn',te:'ఉపాధ్యాయుడు — పిల్లలకు చదువు నేర్పుతారు'}, {en:'Nurse — cares for people',te:'నర్సు — రోగులను చూసుకుంటారు'}, {en:'Farmer — grows food',te:'రైతు — ఆహారం పండిస్తారు'}], 'Name one helper you meet in your community and explain how that person helps.', 'మీ పరిసరాల్లో కనిపించే ఒక సహాయక వృత్తి వ్యక్తి పేరు చెప్పి, వారు చేసే సహాయాన్ని వివరించండి.')] }],
  },
  {
    id: 'c1-science',
    name: 'Science',
    nameTe: 'సైన్స్',
    shortDesc: 'Living vs non-living things, senses, plants, and gentle animals.',
    shortDescTe: 'సజీవ–నిర్జీవ వస్తువులు, జ్ఞానేంద్రియాలు, మొక్కలు మరియు జంతువులు.',
    chapters: [{ id: 'c1-sci-u1', unitNumber: 1, title: 'Our Five Senses', titleTe: 'మన పంచేంద్రియాలు', topics: [starterLessonTopic('c1-sci-t1', 'Our Five Sense Organs', 'మన ఐదు జ్ఞానేంద్రియాలు', 'Learn how eyes, ears, nose, tongue and skin help us see, hear, smell, taste and feel.', 'కళ్లు, చెవులు, ముక్కు, నాలుక, చర్మం మనకు చూడటం, వినటం, వాసన చూడటం, రుచి తెలుసుకోవటం, స్పర్శను గుర్తించటం ఎలా సహాయపడతాయో తెలుసుకోండి.', [{en:'Eyes — seeing colours',te:'కళ్లు — రంగులు చూడటం'}, {en:'Ears — hearing sounds',te:'చెవులు — శబ్దాలు వినటం'}, {en:'Nose — smelling a flower',te:'ముక్కు — పువ్వు వాసన చూడటం'}, {en:'Tongue — tasting food',te:'నాలుక — ఆహారం రుచి చూడటం'}, {en:'Skin — feeling warm or cool',te:'చర్మం — వేడి లేదా చల్లదనం తెలుసుకోవటం'}], 'Match each sense organ to the action it helps us do. Never taste or touch unknown substances.', 'ప్రతి జ్ఞానేంద్రియాన్ని అది చేసే పనితో జత చేయండి. తెలియని పదార్థాలను రుచి చూడకండి లేదా తాకకండి.'), starterLessonTopic('c1-sci-t2', 'Living and Non-Living Things', 'సజీవ మరియు నిర్జీవ వస్తువులు', 'Compare living things, which grow and need air, water or food, with non-living things such as a stone or chair.', 'పెరిగి, గాలి, నీరు లేదా ఆహారం అవసరమయ్యే సజీవాలను రాయి, కుర్చీ వంటి నిర్జీవ వస్తువులతో పోల్చండి.', [{en:'Tree — living thing',te:'చెట్టు — సజీవం'}, {en:'Bird — living thing',te:'పక్షి — సజీవం'}, {en:'Stone — non-living thing',te:'రాయి — నిర్జీవం'}, {en:'Chair — non-living thing',te:'కుర్చీ — నిర్జీవం'}], 'Look at five things around you and sort them into living and non-living groups.', 'మీ చుట్టూ ఉన్న ఐదు వస్తువులను సజీవాలు, నిర్జీవాలుగా వర్గీకరించండి.')] }],
  },
  {
    id: 'c1-social',
    name: 'Social Studies',
    nameTe: 'సాంఘిక శాస్త్రం',
    shortDesc: 'School rules, sharing, festivals of India, and community kindness.',
    shortDescTe: 'పాఠశాల నియమాలు, పండుగలు మరియు సమాజంలో సహకారం.',
    chapters: [{ id: 'c1-soc-u1', unitNumber: 1, title: 'Our School & Festivals', titleTe: 'మన పాఠశాల మరియు పండుగలు', topics: [starterLessonTopic('c1-soc-t1', 'People Who Help at School', 'పాఠశాలలో మనకు సహాయపడేవారు', 'Identify school community members and learn to speak respectfully with them.', 'పాఠశాల సమాజంలోని సభ్యులను గుర్తించి వారితో గౌరవంగా మాట్లాడటం నేర్చుకోండి.', [{en:'Teacher — teaches lessons',te:'ఉపాధ్యాయుడు — పాఠాలు చెబుతారు'}, {en:'Librarian — helps find books',te:'గ్రంథపాలకుడు — పుస్తకాలు అందిస్తారు'}, {en:'Principal — guides the school',te:'ప్రధానోపాధ్యాయుడు — పాఠశాలను నడిపిస్తారు'}, {en:'Cleaner — keeps spaces tidy',te:'పరిశుభ్రత సిబ్బంది — పరిసరాలను శుభ్రంగా ఉంచుతారు'}], 'Draw your school and label two people who help there.', 'మీ పాఠశాల బొమ్మ గీసి, అక్కడ సహాయపడే ఇద్దరి పేర్లు రాయండి.')] }],
  },
  {
    id: 'c1-gk',
    name: 'General Knowledge',
    nameTe: 'సాధారణ జ్ఞానం',
    shortDesc: 'National symbols, rainbow colors, fruits, and days of the week.',
    shortDescTe: 'జాతీయ చిహ్నాలు, ఇంద్రధనస్సు రంగులు మరియు వారంలోని రోజులు.',
    chapters: [{ id: 'c1-gk-u1', unitNumber: 1, title: 'Colors, Days & National Symbols', titleTe: 'రంగులు, రోజులు మరియు జాతీయ చిహ్నాలు', topics: [starterLessonTopic('c1-gk-t1', 'National Symbols of India', 'భారతదేశ జాతీయ చిహ్నాలు', 'Recognize important national symbols of India and understand that they represent the country.', 'భారతదేశ ముఖ్య జాతీయ చిహ్నాలను గుర్తించి, అవి దేశాన్ని సూచిస్తాయని తెలుసుకోండి.', [{en:'National flag — Tiranga',te:'జాతీయ జెండా — త్రివర్ణ పతాకం'}, {en:'National anthem — Jana Gana Mana',te:'జాతీయ గీతం — జనగణమన'}, {en:'National animal — Bengal tiger',te:'జాతీయ జంతువు — బెంగాల్ పులి'}, {en:'National bird — Indian peafowl',te:'జాతీయ పక్షి — నెమలి'}], 'Name two national symbols and explain why we treat them with respect.', 'రెండు జాతీయ చిహ్నాల పేర్లు చెప్పి, వాటిని ఎందుకు గౌరవించాలో వివరించండి.')] }],
  },
  {
    id: 'c1-comp',
    name: 'Computer Education',
    nameTe: 'కంప్యూటర్ విద్య',
    shortDesc: 'Recognizing monitor, keyboard, mouse, and safe screen habits.',
    shortDescTe: 'మానిటర్, కీబోర్డ్, మౌస్ గుర్తింపు మరియు సురక్షిత వినియోగం.',
    chapters: [
      {
        id: 'c1-comp-u1',
        unitNumber: 1,
        title: 'Meet the Computer Friends',
        titleTe: 'కంప్యూటర్ భాగాల పరిచయం',
        topics: [
          {
            id: 'c1-comp-t1',
            title: 'Basic Parts of a Computer',
            titleTe: 'కంప్యూటర్ ముఖ్య భాగాలు',
            durationMinutes: 20,
            contentStatus: 'complete',
            syllabusSource: 'Supplementary Enrichment',
            difficulty: 'Beginner',
            printableType: 'diagram',
            lesson: {
              objectives: [
                { en: 'Identify Monitor, Keyboard, Mouse, CPU, and Speakers.', te: 'మానిటర్, కీబోర్డ్, మౌస్, CPU మరియు స్పీకర్లను గుర్తించడం.' },
                { en: 'Match each computer part with its simple job.', te: 'ప్రతి కంప్యూటర్ భాగం యొక్క పనిని తెలుసుకోవడం.' },
              ],
              introduction: {
                en: 'Just like your body has eyes, hands, and a brain, a desktop computer works as a team of friendly parts!',
                te: 'మన శరీరానికి కళ్లు, చేతులు, మెదడు ఉన్నట్టే, కంప్యూటర్‌లో కూడా కలిసి పనిచేసే ముఖ్య భాగాలు ఉంటాయి!',
              },
              visual: {
                kind: 'svg-computer-parts',
                caption: {
                  en: 'Labelled Desktop Diagram: Monitor, CPU ("Brain"), Keyboard, Mouse, and Speakers.',
                  te: 'లేబుల్ చేయబడిన కంప్యూటర్ చిత్రం: మానిటర్, CPU, కీబోర్డ్, మౌస్ మరియు స్పీకర్లు.',
                },
              },
              steps: [
                { heading: { en: 'Monitor & Speakers', te: 'మానిటర్ మరియు స్పీకర్లు' }, body: { en: 'The Monitor looks like a TV screen and shows pictures. Speakers let you hear gentle music and lessons.', te: 'మానిటర్ టీవీ తెర లాగా చిత్రాలు చూపిస్తుంది. స్పీకర్లు శబ్దాలు, పాటలు వినిపిస్తాయి.' } },
                { heading: { en: 'Keyboard & Mouse', te: 'కీబోర్డ్ మరియు మౌస్' }, body: { en: 'The Keyboard has letter and number keys to type. The Mouse moves the little pointer arrow on the screen.', te: 'కీబోర్డ్‌తో అక్షరాలు, సంఖ్యలు టైప్ చేస్తాము. మౌస్‌తో తెరపై బాణాన్ని కదుపుతాము.' } },
                { heading: { en: 'CPU — The Thinking Brain', te: 'CPU — కంప్యూటర్ మెదడు' }, body: { en: 'The CPU stands for Central Processing Unit. It solves sums and follows all your clicks.', te: 'CPU అనేది కంప్యూటర్ మెదడు లాంటిది. లెక్కలు చేసి అన్ని ఆదేశాలను పాటిస్తుంది.' } },
              ],
              realLifeExamples: [
                { en: 'Typing your name on a keyboard is like writing with a pencil on a notebook.', te: 'కీబోర్డ్‌పై పేరు టైప్ చేయడం పుస్తకంలో పెన్సిల్‌తో రాయడం లాంటిది.' },
                { en: 'Always sit straight and take eye breaks every 20 minutes.', te: 'ఎప్పుడూ నిటారుగా కూర్చుని, 20 నిమిషాలకు ఒకసారి కళ్లకు విశ్రాంతి ఇవ్వాలి.' },
              ],
              activity: {
                title: { en: 'Paper Computer Cut-Out Labels', te: 'కాగితపు కంప్యూటర్ లేబుల్ ఆట' },
                adultSupervisionRequired: false,
                supervisionLabel: 'Independent or parent-guided',
                materials: ['Printed diagram', 'Blunt-tip safety scissors (adult help if young)', 'Pencil'],
                howToIntroduce: { en: 'Point to your own head, eyes, and hands, then match them to CPU, Monitor, and Mouse.', te: 'మన తల, కళ్లు, చేతులను చూపిస్తూ కంప్యూటర్ భాగాలతో పోల్చండి.' },
                childParticipation: { en: 'Point to each part on the diagram and say its job out loud.', te: 'చిత్రంలోని ప్రతి భాగాన్ని చూపుతూ దాని పనిని చెప్పండి.' },
                whatChildLearns: { en: 'Clear mental model of Input (Keyboard/Mouse), Processing (CPU), and Output (Monitor/Speakers).', te: 'ఇన్‌పుట్, ప్రాసెసింగ్ మరియు అవుట్‌పుట్ యొక్క ప్రాథమిక అవగాహన.' },
                parentGuidance: { en: 'Teach children never to touch power sockets or cables behind the desk.', te: 'విద్యుత్ సాకెట్లు లేదా వైర్లను తాకకూడదని పిల్లలకు నేర్పించండి.' },
              },
              thinkPrompt: { en: 'Which computer part works most like your brain?', te: 'ఏ కంప్యూటర్ భాగం మీ మెదడు లాగా పనిచేస్తుంది?' },
              fillBlanks: [
                { id: 'c1c-f1', sentence: { en: 'The ___ is called the brain of the computer.', te: '___ ను కంప్యూటర్ మెదడు అంటారు.' }, answer: 'CPU' },
              ],
              matchPairs: [
                { id: 'cc1', left: 'Monitor', right: 'Shows pictures and text' },
                { id: 'cc2', left: 'Keyboard', right: 'Types letters and numbers' },
                { id: 'cc3', left: 'Mouse', right: 'Clicks and points' },
                { id: 'cc4', left: 'CPU', right: 'Thinks and processes' },
              ],
              writtenQuestions: [
                { id: 'c1c-w1', type: 'short', question: { en: 'Name two parts we use to give instructions to a computer.', te: 'కంప్యూటర్‌కు ఆదేశాలు ఇవ్వడానికి వాడే రెండు భాగాలు రాయండి.' }, sampleAnswer: { en: 'Keyboard and Mouse.', te: 'కీబోర్డ్ మరియు మౌస్.' } },
              ],
              quiz: [
                {
                  id: 'c1c-q1',
                  question: { en: 'Which part lets us hear sounds?', te: 'శబ్దాలు వినడానికి ఉపయోగపడే భాగం ఏది?' },
                  options: [{ en: 'Keyboard', te: 'కీబోర్డ్' }, { en: 'Speakers', te: 'స్పీకర్లు' }, { en: 'Mouse', te: 'మౌస్' }, { en: 'Cable', te: 'వైరు' }],
                  correctIndex: 1,
                  explanation: { en: 'Speakers turn computer signals into sound waves we can hear.', te: 'స్పీకర్ల ద్వారా మనం పాటలు మరియు శబ్దాలను వినగలము.' },
                },
                {
                  id: 'c1c-q2',
                  question: { en: 'What is the full name of CPU?', te: 'CPU పూర్తి రూపం ఏమిటి?' },
                  options: [{ en: 'Color Picture Unit', te: 'కలర్ పిక్చర్ యూనిట్' }, { en: 'Central Processing Unit', te: 'సెంట్రల్ ప్రాసెసింగ్ యూనిట్' }, { en: 'Computer Power USB', te: 'కంప్యూటర్ పవర్ USB' }, { en: 'Clean Print Unit', te: 'క్లీన్ ప్రింట్ యూనిట్' }],
                  correctIndex: 1,
                  explanation: { en: 'Central Processing Unit is the thinking heart of a computer.', te: 'సెంట్రల్ ప్రాసెసింగ్ యూనిట్ కంప్యూటర్ యొక్క ముఖ్య మెదడు భాగం.' },
                },
              ],
              revisionNotes: [
                { en: 'Monitor = screen, Speakers = sound.', te: 'మానిటర్ = తెర, స్పీకర్లు = శబ్దం.' },
                { en: 'Keyboard & Mouse = input tools.', te: 'కీబోర్డ్, మౌస్ = ఆదేశాలు ఇచ్చే సాధనాలు.' },
                { en: 'CPU = brain of the computer.', te: 'CPU = కంప్యూటర్ మెదడు.' },
              ],
            },
          },
        ],
      },
    ],
  },
];

const class2Subjects: SubjectOrCourse[] = [
  {
    id: 'c2-telugu',
    name: 'Telugu',
    nameTe: 'తెలుగు',
    shortDesc: 'Guninthalu (గుణింతాలు), short stories, nature poems, and reading fluency.',
    shortDescTe: 'గుణింతాలు, చిన్న కథలు, ప్రకృతి గేయాలు మరియు చదవడం.',
    chapters: [{ id: 'c2-tel-u1', unitNumber: 1, title: 'Guninthalu Foundations', titleTe: 'గుణింతాల పరిచయం', topics: [starterLessonTopic('c2-tel-t1', 'Telugu Guninthalu', 'తెలుగు గుణింతాలు', 'Learn how a consonant combines with vowel signs to form guninthalu. Read a small set with క as the example base consonant.', 'హల్లుకు అచ్చు గుర్తులు కలిసినప్పుడు గుణింతాలు ఏర్పడతాయని తెలుసుకోండి. క అనే హల్లుతో కొన్ని గుణింతాలను చదవండి.', [{en:'క — ka',te:'క — క'}, {en:'కా — kaa',te:'కా — కా'}, {en:'కి — ki',te:'కి — కి'}, {en:'కీ — kee',te:'కీ — కీ'}, {en:'కు — ku; కూ — koo',te:'కు — కు; కూ — కూ'}], 'Read the క గుణింతాలు in order and write each one two times.', 'క గుణింతాలను వరుసగా చదివి, ఒక్కొక్కటి రెండుసార్లు రాయండి.')] }],
  },
  {
    id: 'c2-english',
    name: 'English',
    nameTe: 'ఇంగ్లీష్',
    shortDesc: 'Nouns, verbs, simple sentences, reading comprehension, and rhyming.',
    shortDescTe: 'నామవాచకాలు, క్రియలు, చిన్న వాక్యాలు మరియు చదివి అర్థం చేసుకోవడం.',
    chapters: [
      {
        id: 'c2-eng-u1',
        unitNumber: 1,
        title: 'Naming Words & Action Words',
        titleTe: 'నామవాచకాలు మరియు క్రియలు',
        topics: [
          {
            id: 'c2-eng-t1',
            title: 'Nouns vs Verbs in Everyday Sentences',
            titleTe: 'రోజువారీ వాక్యాల్లో నామవాచకాలు, క్రియలు',
            durationMinutes: 25,
            contentStatus: 'complete',
            syllabusSource: 'Core Curriculum',
            difficulty: 'Beginner',
            printableType: 'worksheet',
            lesson: {
              objectives: [
                { en: 'Identify naming words (nouns: person, place, animal, thing).', te: 'నామవాచకాలను (మనిషి, స్థలం, జంతువు, వస్తువు పేర్లు) గుర్తించడం.' },
                { en: 'Spot action words (verbs) that tell what someone does.', te: 'పనిని తెలియజేసే క్రియా పదాలను (Verbs) గుర్తించడం.' },
              ],
              introduction: {
                en: 'Every great sentence has two superstars: a Noun (who or what?) and a Verb (what action are they doing?).',
                te: 'ప్రతి మంచి వాక్యంలో రెండు ముఖ్యమైనవి ఉంటాయి: నామవాచకం (ఎవరు/ఏమిటి?) మరియు క్రియ (ఏ పని చేస్తున్నారు?).',
              },
              visual: {
                kind: 'svg-grammar-tree',
                caption: { en: 'Grammar Tree showing Nouns (names) branching into Person, Place, Animal, Thing alongside Action Verbs.', te: 'నామవాచకాలు మరియు క్రియల వ్యాకరణ వృక్షం.' },
              },
              steps: [
                { heading: { en: 'Nouns — Name Everything!', te: 'నామవాచకాలు — అన్ని పేర్లు' }, body: { en: 'Teacher, Hyderabad, parrot, and bicycle are all Nouns because they name something.', te: 'టీచర్, హైదరాబాద్, చిలుక, సైకిల్ — ఇవన్నీ పేర్లు కాబట్టి నామవాచకాలు.' } },
                { heading: { en: 'Verbs — Show the Action!', te: 'క్రియలు — పనిని చూపే పదాలు' }, body: { en: 'Read, jump, sing, cook, and smile are Verbs because you can act them out!', te: 'చదవడం, దూకడం, పాడటం, వండటం, నవ్వడం — ఇవన్నీ పనులు కాబట్టి క్రియలు.' } },
              ],
              realLifeExamples: [
                { en: '"The parrot flies." → parrot = Noun, flies = Verb.', te: '"చిలుక ఎగురుతోంది." → చిలుక = నామవాచకం, ఎగురుతోంది = క్రియ.' },
                { en: '"Meera writes neatly." → Meera = Noun, writes = Verb.', te: '"మీరా అందంగా రాస్తోంది." → మీరా = నామవాచకం, రాస్తోంది = క్రియ.' },
              ],
              activity: {
                title: { en: 'Act Out the Verb Charades', te: 'క్రియల అభినయ ఆట' },
                adultSupervisionRequired: false,
                supervisionLabel: 'Independent or group game',
                materials: ['Paper slips with simple nouns and verbs'],
                howToIntroduce: { en: 'Pick one slip (e.g., "Rabbit hops"). Say the noun aloud and act the verb silently.', te: 'ఒక చిట్టీ తీసి పేరును చెప్పి, పనిని అభినయించండి.' },
                childParticipation: { en: 'Child acts out jump, write, swim, or clap while guessing which word is the Noun and which is the Verb.', te: 'పిల్లలు అభినయిస్తూ ఏది నామవాచకం, ఏది క్రియ అని చెప్తారు.' },
                whatChildLearns: { en: 'Fast sentence parsing through movement and humor.', te: 'ఆట ద్వారా వాక్య నిర్మాణాన్ని సులభంగా గ్రహిస్తారు.' },
                parentGuidance: { en: 'Build silly combos like "Elephant dances" to spark laughter and recall.', te: '"ఏనుగు నృత్యం చేస్తోంది" లాంటి సరదా వాక్యాలతో ప్రాక్టీస్ చేయించండి.' },
              },
              thinkPrompt: { en: 'Make one sentence about your kitchen using 1 Noun and 1 Verb.', te: 'మీ వంటగది గురించి ఒక నామవాచకం, ఒక క్రియతో ఒక వాక్యం రాయండి.' },
              fillBlanks: [
                { id: 'c2e-f1', sentence: { en: 'In "The dog runs fast", the verb is ___.', te: '"The dog runs fast" లో క్రియా పదం ___.' }, answer: 'runs' },
              ],
              matchPairs: [
                { id: 'ce1', left: 'Mango', right: 'Noun (Thing / Fruit)' },
                { id: 'ce2', left: 'School', right: 'Noun (Place)' },
                { id: 'ce3', left: 'Swim', right: 'Verb (Action)' },
                { id: 'ce4', left: 'Laugh', right: 'Verb (Action)' },
              ],
              writtenQuestions: [
                { id: 'c2e-w1', type: 'short', question: { en: 'Write two nouns from your classroom and two verbs you do at school.', te: 'మీ తరగతిలోని రెండు నామవాచకాలు మరియు రెండు క్రియలు రాయండి.' }, sampleAnswer: { en: 'Nouns: desk, book. Verbs: read, listen.', te: 'నామవాచకాలు: బల్ల, పుస్తకం. క్రియలు: చదవడం, వినడం.' } },
              ],
              quiz: [
                { id: 'c2e-q1', question: { en: 'Which word is a VERB (action word)?', te: 'కింది వాటిలో క్రియ (Verb) ఏది?' }, options: [{ en: 'Pencil', te: 'పెన్సిల్' }, { en: 'Garden', te: 'తోట' }, { en: 'Dance', te: 'నృత్యం చేయడం (Dance)' }, { en: 'Cloud', te: 'మేఘం' }], correctIndex: 2, explanation: { en: 'Dance is something you do — an action word!', te: 'Dance అనేది ఒక పని కాబట్టి అది క్రియ.' } },
                { id: 'c2e-q2', question: { en: 'Which word is a NOUN (place)?', te: 'కింది వాటిలో స్థలం పేరు (Noun) ఏది?' }, options: [{ en: 'Sing', te: 'పాడటం' }, { en: 'Library', te: 'గ్రంథాలయం' }, { en: 'Quickly', te: 'త్వరగా' }, { en: 'Happy', te: 'సంతోషం' }], correctIndex: 1, explanation: { en: 'Library names a place full of books.', te: 'Library అనేది పుస్తకాలు ఉండే స్థలం పేరు.' } },
              ],
              revisionNotes: [
                { en: 'Noun = Person, Place, Animal, or Thing.', te: 'నామవాచకం = మనిషి, స్థలం, జంతువు, వస్తువు పేరు.' },
                { en: 'Verb = Doing / Action word.', te: 'క్రియ = పనిని తెలియజేసే పదం.' },
              ],
            },
          },
        ],
      },
    ],
  },
  { id: 'c2-math', name: 'Mathematics', nameTe: 'గణితం', shortDesc: 'Numbers up to 1000, regrouping, tables 2–5, and time reading.', shortDescTe: '1000 వరకు సంఖ్యలు, ఎక్కాలు 2–5 మరియు సమయం చూడటం.', chapters: [{ id: 'c2-m-u1', unitNumber: 1, title: '3-Digit Numbers & Tables', titleTe: 'మూడంకెల సంఖ్యలు మరియు ఎక్కాలు', topics: [starterLessonTopic('c2-m-t1', 'Hundreds, Tens and Ones', 'వందలు, పదులు మరియు ఒకట్లు', 'Build three-digit numbers using hundreds, tens and ones. Understand that 245 means 2 hundreds, 4 tens and 5 ones.', 'వందలు, పదులు, ఒకట్లతో మూడంకెల సంఖ్యలను నిర్మించండి. 245 అంటే 2 వందలు, 4 పదులు, 5 ఒకట్లు అని తెలుసుకోండి.', [{en:'100 = 1 hundred',te:'100 = 1 వంద'}, {en:'40 = 4 tens',te:'40 = 4 పదులు'}, {en:'5 = 5 ones',te:'5 = 5 ఒకట్లు'}, {en:'245 = 200 + 40 + 5',te:'245 = 200 + 40 + 5'}], 'Show 326 using place-value groups and write its expanded form.', '326 ను స్థాన విలువల సమూహాలతో చూపించి విస్తరించిన రూపంలో రాయండి.'), starterLessonTopic('c2-m-t2', 'Multiplication as Equal Groups', 'సమాన సమూహాల గుణకారం', 'Understand multiplication as repeated addition of equal groups. For example, 3 groups of 2 make 2 + 2 + 2 = 6.', 'సమాన సమూహాలను పదేపదే కూడడమే గుణకారం అని తెలుసుకోండి. ఉదాహరణకు 2 చొప్పున 3 సమూహాలు అంటే 2 + 2 + 2 = 6.', [{en:'2 groups of 3 = 6',te:'3 చొప్పున 2 సమూహాలు = 6'}, {en:'3 groups of 2 = 6',te:'2 చొప్పున 3 సమూహాలు = 6'}, {en:'4 groups of 2 = 8',te:'2 చొప్పున 4 సమూహాలు = 8'}], 'Draw 4 circles with 3 dots in each circle. Count the total and write the repeated addition.', '4 వృత్తాలు గీసి ప్రతి వృత్తంలో 3 చుక్కలు పెట్టండి. మొత్తం లెక్కించి పదేపదే కూడికగా రాయండి.')] }] },
  { id: 'c2-evs', name: 'Environmental Studies', nameTe: 'పరిసరాల విజ్ఞానం', shortDesc: 'Water sources, seasons, food we eat, and shelter types.', shortDescTe: 'నీటి వనరులు, ఋతువులు, ఆహారం మరియు నివాసాలు.', chapters: [{ id: 'c2-evs-u1', unitNumber: 1, title: 'Food, Water & Shelter', titleTe: 'ఆహారం, నీరు మరియు ఇల్లు', topics: [starterLessonTopic('c2-evs-t1', 'Sources and Safe Use of Water', 'నీటి వనరులు మరియు సురక్షిత వినియోగం', 'Identify common water sources and learn simple ways to keep drinking water safe and avoid wasting it.', 'సాధారణ నీటి వనరులను గుర్తించి, తాగే నీటిని సురక్షితంగా ఉంచే మరియు నీటిని వృథా చేయకుండా ఉండే మార్గాలను తెలుసుకోండి.', [{en:'Rain — natural source',te:'వర్షం — సహజ వనరు'}, {en:'River and lake — surface water',te:'నది, సరస్సు — ఉపరితల నీరు'}, {en:'Well — groundwater',te:'బావి — భూగర్భ జలం'}, {en:'Boil or filter water as advised by adults',te:'పెద్దల సూచన ప్రకారం నీటిని మరిగించాలి లేదా వడకట్టాలి'}], 'List two ways your family can save water at home.', 'ఇంట్లో మీ కుటుంబం నీటిని ఆదా చేసే రెండు మార్గాలు రాయండి.')] }] },
  { id: 'c2-science', name: 'Science', nameTe: 'సైన్స్', shortDesc: 'Plant types (trees, shrubs, herbs), animal homes, and air.', shortDescTe: 'మొక్కల రకాలు, జంతువుల నివాసాలు మరియు గాలి.', chapters: [{ id: 'c2-sci-u1', unitNumber: 1, title: 'World of Plants', titleTe: 'మొక్కల ప్రపంచం', topics: [starterLessonTopic('c2-sci-t1', 'Types of Plants', 'మొక్కల రకాలు', 'Compare trees, shrubs, herbs and climbers by their size and stems. Learn one familiar example of each type.', 'చెట్లు, పొదలు, చిన్న మొక్కలు, తీగలను వాటి పరిమాణం మరియు కాండం ఆధారంగా పోల్చండి. ఒక్కో రకానికి ఒక ఉదాహరణ తెలుసుకోండి.', [{en:'Tree — mango',te:'చెట్టు — మామిడి'}, {en:'Shrub — hibiscus',te:'పొద — మందారం'}, {en:'Herb — coriander',te:'చిన్న మొక్క — కొత్తిమీర'}, {en:'Climber — grapevine',te:'తీగ — ద్రాక్ష తీగ'}], 'Look at plants near your home and classify them as tree, shrub, herb or climber with an adult.', 'పెద్దవారి సహాయంతో ఇంటి దగ్గర మొక్కలను చెట్టు, పొద, చిన్న మొక్క లేదా తీగగా వర్గీకరించండి.')] }] },
  { id: 'c2-social', name: 'Social Studies', nameTe: 'సాంఘిక శాస్త్రం', shortDesc: 'Directions, village vs city life, and helpful community jobs.', shortDescTe: 'దిక్కులు, గ్రామం–నగరం మరియు సమాజ సేవకులు.', chapters: [{ id: 'c2-soc-u1', unitNumber: 1, title: 'Neighborhood & Maps', titleTe: 'మన పరిసరాలు మరియు పటాలు', topics: [starterLessonTopic('c2-soc-t1', 'Community Helpers Around Us', 'మన చుట్టూ ఉన్న సమాజ సహాయకులు', 'Learn how doctors, farmers, drivers, postal workers and firefighters help a community.', 'వైద్యులు, రైతులు, డ్రైవర్లు, తపాలా సిబ్బంది, అగ్నిమాపక సిబ్బంది సమాజానికి ఎలా సహాయపడతారో తెలుసుకోండి.', [{en:'Doctor — treats sick people',te:'వైద్యుడు — అనారోగ్యంతో ఉన్నవారికి చికిత్స చేస్తారు'}, {en:'Farmer — grows crops',te:'రైతు — పంటలు పండిస్తారు'}, {en:'Driver — takes people safely to places',te:'డ్రైవర్ — ప్రయాణికులను సురక్షితంగా తీసుకెళ్తారు'}, {en:'Firefighter — responds to fires',te:'అగ్నిమాపక సిబ్బంది — అగ్ని ప్రమాదాల సమయంలో సహాయం చేస్తారు'}], 'Choose one community helper and describe how their work helps you.', 'ఒక సమాజ సహాయక వృత్తిని ఎంచుకుని, వారి పని మీకు ఎలా ఉపయోగపడుతుందో చెప్పండి.')] }] },
  { id: 'c2-gk', name: 'General Knowledge', nameTe: 'సాధారణ జ్ఞానం', shortDesc: 'Months, seasons, animal babies, and traffic light safety.', shortDescTe: 'నెలలు, ఋతువులు, జంతువుల పిల్లలు మరియు ట్రాఫిక్ నియమాలు.', chapters: [{ id: 'c2-gk-u1', unitNumber: 1, title: 'Safety & Calendar Facts', titleTe: 'భద్రత మరియు క్యాలెండర్', topics: [starterLessonTopic('c2-gk-t1', 'Road and Traffic Light Safety', 'రోడ్డు మరియు ట్రాఫిక్ సిగ్నల్ భద్రత', 'Recognize traffic light colours and practise basic pedestrian safety with a trusted adult.', 'ట్రాఫిక్ లైట్ల రంగులను గుర్తించి, నమ్మకమైన పెద్దవారి సహాయంతో పాదచారుల భద్రతా నియమాలను నేర్చుకోండి.', [{en:'Red — stop',te:'ఎరుపు — ఆగండి'}, {en:'Amber — wait and be alert',te:'పసుపు — వేచి జాగ్రత్తగా ఉండండి'}, {en:'Green — go when the way is clear',te:'ఆకుపచ్చ — దారి సురక్షితంగా ఉన్నప్పుడు వెళ్లండి'}, {en:'Cross at a marked crossing with an adult',te:'పెద్దవారితో కలిసి జీబ్రా క్రాసింగ్ వద్ద దాటండి'}], 'Explain what each traffic light colour means. Always cross roads with an adult.', 'ప్రతి ట్రాఫిక్ లైట్ రంగు అర్థం చెప్పండి. రహదారిని ఎప్పుడూ పెద్దవారితో కలిసి దాటండి.')] }] },
  { id: 'c2-comp', name: 'Computer Education', nameTe: 'కంప్యూటర్ విద్య', shortDesc: 'Typing keys, spacebar, enter, mouse click & drag drawing.', shortDescTe: 'కీబోర్డ్ కీలు మరియు బొమ్మలు గీయడం.', chapters: [{ id: 'c2-comp-u1', unitNumber: 1, title: 'Drawing & Typing Basics', titleTe: 'డ్రాయింగ్ మరియు టైపింగ్', topics: [starterLessonTopic('c2-comp-t1', 'Special Keys: Enter, Space, Backspace', 'ప్రత్యేక కీలు: Enter, Space, Backspace', 'Use Enter to begin a new line, Spacebar to leave a gap between words, and Backspace to remove an unwanted character.', 'కొత్త పంక్తి ప్రారంభించడానికి Enter, పదాల మధ్య ఖాళీకి Spacebar, తప్పుగా టైప్ చేసిన అక్షరాన్ని తొలగించడానికి Backspace ఉపయోగిస్తారు.', [{en:'Enter — new line',te:'Enter — కొత్త పంక్తి'}, {en:'Spacebar — gap between words',te:'Spacebar — పదాల మధ్య ఖాళీ'}, {en:'Backspace — erase the character before the cursor',te:'Backspace — కర్సర్‌కు ముందు అక్షరాన్ని తొలగిస్తుంది'}, {en:'Practice — type “I love my school.”',te:'అభ్యాసం — “I love my school.” టైప్ చేయండి'}], 'Type your name, press Spacebar, type your class, then press Enter and type your school name.', 'మీ పేరు టైప్ చేసి Spacebar నొక్కి తరగతి టైప్ చేయండి. తర్వాత Enter నొక్కి పాఠశాల పేరు టైప్ చేయండి.')] }] },
];

const class3Subjects: SubjectOrCourse[] = [
  {
    id: 'c3-science',
    name: 'Science',
    nameTe: 'సైన్స్',
    shortDesc: 'Parts of a plant, food chains, rocks & soil, matter states, and light.',
    shortDescTe: 'మొక్క భాగాలు, ఆహార గొలుసులు, నేల, పదార్థ స్థితులు మరియు కాంతి.',
    modelExamTitle: 'Class 3 Science Unit Assessment',
    chapters: [
      {
        id: 'c3-sci-u1',
        unitNumber: 1,
        title: 'Parts of a Plant & Their Jobs',
        titleTe: 'మొక్క భాగాలు మరియు వాటి పనులు',
        topics: [
          {
            id: 'c3-sci-t1',
            title: 'Roots, Stem, Leaves, Flowers & Fruits',
            titleTe: 'వేర్లు, కాండం, ఆకులు, పువ్వులు మరియు పండ్లు',
            durationMinutes: 30,
            contentStatus: 'complete',
            syllabusSource: 'Core Curriculum',
            difficulty: 'Beginner',
            printableType: 'diagram',
            lesson: {
              objectives: [
                { en: 'Label the five main parts of a flowering plant accurately.', te: 'పుష్పించే మొక్కలోని ఐదు ముఖ్య భాగాలను గుర్తించి లేబుల్ చేయడం.' },
                { en: 'Explain how roots absorb water and leaves make food using sunlight.', te: 'వేర్లు నీటిని ఎలా పీల్చుకుంటాయో, ఆకులు సూర్యరశ్మితో ఆహారాన్ని ఎలా తయారు చేస్తాయో వివరించడం.' },
              ],
              introduction: {
                en: 'A plant is like a living green factory! Every single part — from hidden roots underground to colorful flowers above — has an important teamwork job.',
                te: 'మొక్క ఒక సజీవ ఆకుపచ్చ కర్మాగారం లాంటిది! నేల లోపల ఉండే వేర్ల నుండి రంగురంగుల పువ్వుల వరకు ప్రతి భాగం ఒక ప్రత్యేక పని చేస్తుంది.',
              },
              visual: {
                kind: 'image-plant',
                caption: {
                  en: 'Botanical Cross-Section: Root system underground absorbs water; stem lifts leaves to sunlight; flowers form fruits and seeds.',
                  te: 'మొక్క భాగాల శాస్త్రీయ చిత్రం: వేర్లు, కాండం, ఆకులు, పువ్వు మరియు పండు.',
                },
                labels: ['Flower (పువ్వు)', 'Leaf (ఆకు)', 'Fruit (పండు)', 'Stem (కాండం)', 'Roots (వేర్లు)'],
              },
              steps: [
                { heading: { en: '1. Roots (వేర్లు) — Anchors & Straws', te: '1. వేర్లు — ఆధారం మరియు నీటి పీల్చివేత' }, body: { en: 'Roots stay underground to hold the plant firmly during winds and drink up water and minerals from the soil.', te: 'వేర్లు నేలలో ఉండి మొక్కను గట్టిగా పట్టి ఉంచుతాయి మరియు మట్టిలోని నీరు, ఖనిజాలను పీల్చుకుంటాయి.' } },
                { heading: { en: '2. Stem (కాండం) — Highway & Support', te: '2. కాండం — మద్దతు మరియు రవాణా మార్గం' }, body: { en: 'The stem carries water upward from the roots to leaves and carries prepared food downward to the rest of the plant.', te: 'కాండం వేర్ల నుండి నీటిని ఆకులకు, ఆకులు తయారు చేసిన ఆహారాన్ని మిగిలిన భాగాలకు చేరవేస్తుంది.' } },
                { heading: { en: '3. Leaves (ఆకులు) — The Green Kitchen', te: '3. ఆకులు — మొక్క వంటగది' }, body: { en: 'Using sunlight, air (carbon dioxide), and water, green leaves cook food (glucose) for the whole plant. This process is called Photosynthesis.', te: 'సూర్యరశ్మి, గాలి మరియు నీటి సహాయంతో ఆకులు ఆహారాన్ని తయారు చేస్తాయి. దీనిని కిరణజన్య సంయోగక్రియ అంటారు.' } },
                { heading: { en: '4. Flowers & Fruits (పువ్వులు, పండ్లు)', te: '4. పువ్వులు మరియు పండ్లు' }, body: { en: 'Flowers attract bees and butterflies and grow into fruits. Inside each fruit hide seeds that sprout into baby plants!', te: 'పువ్వులు తుమ్మెదలు, సీతాకోకచిలుకలను ఆకర్షించి పండ్లుగా మారుతాయి. పండ్లలోని విత్తనాల నుండి కొత్త మొక్కలు పుడతాయి.' } },
              ],
              realLifeExamples: [
                { en: 'Carrots and radishes are actually roots we eat!', te: 'క్యారెట్, ముల్లంగి మనం తినే మొక్క వేర్లు!' },
                { en: 'Spinach and coriander are nutritious leaves we cook.', te: 'పాలకూర, కొత్తిమీర మనం తినే ఆకులు.' },
                { en: 'Sugarcane and potato are stems that store food.', te: 'చెరకు, బంగాళాదుంప ఆహారాన్ని నిల్వ చేసే కాండాలు.' },
              ],
              activity: {
                title: { en: 'Window-Sill Seed Sprout Diary', te: 'విత్తనం మొలకెత్తే డైరీ' },
                adultSupervisionRequired: false,
                supervisionLabel: 'Independent or parent-guided',
                materials: ['3 soaked green gram (pesalu) seeds', 'Wet cotton pad', 'Transparent plastic cup', 'Ruler'],
                howToIntroduce: { en: 'Place wet cotton in a cup near soft window light and lay 3 soaked seeds on top.', te: 'కప్పులో తడి పత్తి ఉంచి దానిపై నానబెట్టిన 3 పెసలను ఉంచండి.' },
                childParticipation: { en: 'Water gently every morning, measure growth for 7 days, and sketch tiny roots and leaves.', te: 'ప్రతి ఉదయం కొద్దిగా నీరు పోసి, 7 రోజులు వేర్లు మరియు ఆకుల పెరుగుదలను గీయండి.' },
                whatChildLearns: { en: 'First-hand observation of root emergence, stem direction, and sunlight dependence.', te: 'వేర్లు కిందికి, కాండం సూర్యరశ్మి వైపు పైకి పెరగడాన్ని ప్రత్యక్షంగా చూస్తారు.' },
                parentGuidance: { en: 'Keep the cotton moist, not flooded, so the seeds breathe fresh air.', te: 'పత్తి తడిగా ఉండాలి కానీ నీరు ఎక్కువ నిల్వ ఉండకుండా చూడండి.' },
              },
              thinkPrompt: { en: 'If all leaves were accidentally plucked off a small plant, why would it struggle to grow?', te: 'ఒక మొక్క ఆకులన్నీ తీసేస్తే అది పెరగడానికి ఎందుకు కష్టపడుతుంది?' },
              fillBlanks: [
                { id: 'c3s-f1', sentence: { en: 'The ___ is called the kitchen of the plant.', te: '___ ను మొక్క యొక్క వంటగది అంటారు.' }, answer: 'leaf' },
                { id: 'c3s-f2', sentence: { en: 'Seeds are safely protected inside the ___.', te: 'విత్తనాలు ___ లోపల భద్రంగా ఉంటాయి.' }, answer: 'fruit' },
              ],
              matchPairs: [
                { id: 'cs1', left: 'Roots', right: 'Absorb water and minerals' },
                { id: 'cs2', left: 'Stem', right: 'Carries water up to leaves' },
                { id: 'cs3', left: 'Leaf', right: 'Makes food using sunlight' },
                { id: 'cs4', left: 'Flower', right: 'Grows into a fruit with seeds' },
              ],
              writtenQuestions: [
                { id: 'c3s-w1', type: 'short', question: { en: 'Why are roots important during heavy wind and rain?', te: 'బలమైన గాలులు, వర్షం వచ్చినప్పుడు వేర్లు ఎందుకు అవసరం?' }, sampleAnswer: { en: 'Roots grip the soil tightly like anchors so the plant does not fall down.', te: 'వేర్లు మట్టిని గట్టిగా పట్టుకుని మొక్క పడిపోకుండా కాపాడుతాయి.' } },
                { id: 'c3s-w2', type: 'long', question: { en: 'Describe the three ingredients a green leaf needs for photosynthesis.', te: 'ఆకులు ఆహారం తయారు చేయడానికి కావలసిన మూడు పదార్థాలను వివరించండి.' }, sampleAnswer: { en: 'Green leaves combine sunlight (energy), water from roots, and carbon dioxide from air to produce food and release oxygen.', te: 'ఆకులు సూర్యరశ్మి, వేర్ల ద్వారా వచ్చిన నీరు, గాలిలోని కార్బన్ డయాక్సైడ్‌ను ఉపయోగించి ఆహారాన్ని తయారు చేస్తాయి.' } },
              ],
              quiz: [
                { id: 'c3s-q1', question: { en: 'Which part of the plant absorbs water from soil?', te: 'మట్టి నుండి నీటిని పీల్చుకునే మొక్క భాగం ఏది?' }, options: [{ en: 'Flower', te: 'పువ్వు' }, { en: 'Roots', te: 'వేర్లు' }, { en: 'Fruit', te: 'పండు' }, { en: 'Seed', te: 'విత్తనం' }], correctIndex: 1, explanation: { en: 'Roots spread underground and soak up water and nutrients.', te: 'వేర్లు నేల లోపలి నుండి నీరు, పోషకాలను పీల్చుకుంటాయి.' } },
                { id: 'c3s-q2', question: { en: 'Carrot is an example of an edible:', te: 'క్యారెట్ అనేది మనం తినే ఏ మొక్క భాగం?' }, options: [{ en: 'Root', te: 'వేరు' }, { en: 'Flower', te: 'పువ్వు' }, { en: 'Leaf', te: 'ఆకు' }, { en: 'Seed', te: 'విత్తనం' }], correctIndex: 0, explanation: { en: 'Carrots store food underground as thick taproots.', te: 'క్యారెట్ ఒక ఆహారాన్ని నిల్వ చేసే వేరు.' } },
                { id: 'c3s-q3', question: { en: 'What grows inside a fruit to make new plants?', te: 'కొత్త మొక్కల కోసం పండు లోపల ఏముంటాయి?' }, options: [{ en: 'Stones', te: 'రాళ్లు' }, { en: 'Seeds', te: 'విత్తనాలు' }, { en: 'Leaves', te: 'ఆకులు' }, { en: 'Soil', te: 'మట్టి' }], correctIndex: 1, explanation: { en: 'Fruits protect seeds and help animals spread them.', te: 'పండ్ల లోపల ఉండే విత్తనాల నుండి కొత్త మొక్కలు పెరుగుతాయి.' } },
              ],
              revisionNotes: [
                { en: 'Roots hold soil & drink water; Stem lifts & carries.', te: 'వేర్లు నీటిని పీలుస్తాయి; కాండం మోసి రవాణా చేస్తుంది.' },
                { en: 'Leaves cook food using sunlight (Photosynthesis).', te: 'ఆకులు సూర్యరశ్మితో ఆహారం తయారు చేస్తాయి.' },
                { en: 'Flowers → Fruits → Seeds → New Plants.', te: 'పువ్వు → పండు → విత్తనం → కొత్త మొక్క.' },
              ],
            },
          },
        ],
      },
    ],
  },
  { id: 'c3-telugu', name: 'Telugu', nameTe: 'తెలుగు', shortDesc: 'Vattulu (ఒత్తులు), Telugu moral stories, and short paragraph writing.', shortDescTe: 'ఒత్తులు, నీతి కథలు మరియు చిన్న పేరా రాయడం.', chapters: [{ id: 'c3-tel-u1', unitNumber: 1, title: 'Double Consonants (ఒత్తులు)', titleTe: 'ద్విత్వ, సంయుక్తాక్షరాలు', topics: [starterLessonTopic('c3-tel-t1', 'Kha to Rha Vattulu Guide', 'క నుండి ర వరకు ఒత్తుల పరిచయం', 'Recognize common Telugu consonant forms and read simple words containing ఒత్తులు with correct pronunciation.', 'తెలుగు హల్లుల ఒత్తులను గుర్తించి, ఒత్తులు ఉన్న సరళమైన పదాలను సరిగ్గా చదవడం నేర్చుకోండి.', [{en:'క్క — అక్క',te:'క్క — అక్క'}, {en:'చ్చ — పచ్చ',te:'చ్చ — పచ్చ'}, {en:'ట్ట — బుట్ట',te:'ట్ట — బుట్ట'}, {en:'న్న — అన్న',te:'న్న — అన్న'}], 'Read each word aloud, circle the doubled consonant, and write two more words with help from your textbook.', 'ప్రతి పదాన్ని గట్టిగా చదివి, ఒత్తు ఉన్న అక్షరాన్ని చుట్టండి. పాఠ్యపుస్తకం సహాయంతో మరో రెండు పదాలు రాయండి.')] }] },
  { id: 'c3-english', name: 'English', nameTe: 'ఇంగ్లీష్', shortDesc: 'Pronouns, adjectives, reading passages, and letter writing intro.', shortDescTe: 'సర్వనామాలు, విశేషణాలు మరియు చదవడంలో నైపుణ్యం.', chapters: [{ id: 'c3-eng-u1', unitNumber: 1, title: 'Describing Words', titleTe: 'విశేషణాలు', topics: [starterLessonTopic('c3-eng-t1', 'Adjectives That Paint Pictures', 'బొమ్మలా వివరించే విశేషణాలు', 'Understand adjectives as describing words for people, places, animals and things.', 'వ్యక్తులు, ప్రదేశాలు, జంతువులు, వస్తువుల లక్షణాలను తెలిపే పదాలే విశేషణాలని తెలుసుకోండి.', [{en:'a red flower',te:'ఎరుపు పువ్వు'}, {en:'a tall tree',te:'ఎత్తైన చెట్టు'}, {en:'a sweet mango',te:'తీపి మామిడి'}, {en:'a happy child',te:'సంతోషంగా ఉన్న పిల్లవాడు'}], 'Choose an object in your classroom and describe it using two adjectives.', 'తరగతి గదిలోని ఒక వస్తువును ఎంచుకుని రెండు విశేషణాలతో వివరించండి.')] }] },
  { id: 'c3-math', name: 'Mathematics', nameTe: 'గణితం', shortDesc: '4-digit numbers, division basics, money, and calendar math.', shortDescTe: 'నాలుగంకెల సంఖ్యలు, భాగహారం, డబ్బు మరియు క్యాలెండర్.', chapters: [{ id: 'c3-m-u1', unitNumber: 1, title: 'Division & Sharing Equally', titleTe: 'భాగహారం — సమానంగా పంచడం', topics: [starterLessonTopic('c3-m-t1', 'Equal Sharing into Groups', 'సమూహాలుగా సమాన విభజన', 'Understand division as sharing a number of objects equally among groups.', 'కొన్ని వస్తువులను సమాన సమూహాలుగా పంచడమే భాగహారం అని అర్థం చేసుకోండి.', [{en:'12 ÷ 3 = 4',te:'12 ÷ 3 = 4'}, {en:'12 mangoes shared by 3 children gives 4 each',te:'12 మామిడిపండ్లను 3 మందికి పంచితే ఒక్కొక్కరికి 4'}, {en:'15 ÷ 5 = 3',te:'15 ÷ 5 = 3'}, {en:'Division checks multiplication',te:'భాగహారాన్ని గుణకారంతో తనిఖీ చేయవచ్చు'}], 'Draw 12 dots and share them equally into 3 circles. Write the division sentence.', '12 చుక్కలు గీసి 3 వృత్తాల్లో సమానంగా పంచండి. భాగహార వాక్యాన్ని రాయండి.')] }] },
  { id: 'c3-evs', name: 'Environmental Studies', nameTe: 'పరిసరాల విజ్ఞానం', shortDesc: 'Water conservation, recycling, and animal habitats.', shortDescTe: 'నీటి సంరక్షణ, రీసైక్లింగ్ మరియు జంతు ఆవాసాలు.', chapters: [{ id: 'c3-evs-u1', unitNumber: 1, title: 'Saving Water & Earth', titleTe: 'నీరు మరియు భూమి రక్షణ', topics: [starterLessonTopic('c3-evs-t1', 'Reuse, Reduce, Recycle', 'మళ్లీ వాడటం, తగ్గించడం, రీసైకిల్ చేయడం', 'Explain the three Rs and identify simple ways to reduce waste and care for the environment.', 'మూడు Rల అర్థం తెలుసుకుని, వ్యర్థాలను తగ్గించి పర్యావరణాన్ని కాపాడే మార్గాలను గుర్తించండి.', [{en:'Reduce — use less',te:'Reduce — తక్కువగా వాడటం'}, {en:'Reuse — use again',te:'Reuse — మళ్లీ వాడటం'}, {en:'Recycle — make useful material from waste',te:'Recycle — వ్యర్థాల నుంచి ఉపయోగకరమైన వస్తువులు తయారు చేయడం'}, {en:'Carry a reusable water bottle',te:'మళ్లీ వాడగల నీటి సీసా తీసుకెళ్లండి'}], 'Sort clean household waste with an adult into paper, metal, plastic and wet waste groups.', 'పెద్దవారి సహాయంతో శుభ్రమైన ఇంటి వ్యర్థాలను కాగితం, లోహం, ప్లాస్టిక్, తడి చెత్తగా వేరు చేయండి.')] }] },
  { id: 'c3-social', name: 'Social Studies', nameTe: 'సాంఘిక శాస్త్రం', shortDesc: 'Early humans, transport, communication, and our states.', shortDescTe: 'ఆదిమానవులు, రవాణా, సమాచారం మరియు రాష్ట్రాలు.', chapters: [{ id: 'c3-soc-u1', unitNumber: 1, title: 'Transport & Communication', titleTe: 'రవాణా మరియు సమాచారం', topics: [starterLessonTopic('c3-soc-t1', 'Land, Water & Air Transport', 'భూమి, నీరు, వాయు రవాణా సాధనాలు', 'Classify transport by where it travels and compare how people and goods move.', 'రవాణా సాధనాలు భూమి, నీరు, గాలిలో ప్రయాణించే విధంగా వర్గీకరించి, ప్రయాణికులు మరియు వస్తువుల రవాణాను పోల్చండి.', [{en:'Land — bus, train, bicycle',te:'భూమి — బస్సు, రైలు, సైకిల్'}, {en:'Water — boat, ship',te:'నీరు — పడవ, నౌక'}, {en:'Air — aeroplane, helicopter',te:'గాలి — విమానం, హెలికాప్టర్'}, {en:'Ambulance — emergency service vehicle',te:'అంబులెన్స్ — అత్యవసర సేవా వాహనం'}], 'Draw one vehicle for each type and write where it travels.', 'ప్రతి రవాణా రకానికి ఒక వాహనం గీసి అది ఎక్కడ ప్రయాణిస్తుందో రాయండి.')] }] },
  { id: 'c3-gk', name: 'General Knowledge', nameTe: 'సాధారణ జ్ఞానం', shortDesc: 'Indian festivals, inventors, sports, and world wonders.', shortDescTe: 'పండుగలు, శాస్త్రవేత్తలు, క్రీడలు మరియు ప్రపంచ వింతలు.', chapters: [{ id: 'c3-gk-u1', unitNumber: 1, title: 'Great Inventors & Sports', titleTe: 'గొప్ప ఆవిష్కర్తలు మరియు క్రీడలు', topics: [starterLessonTopic('c3-gk-t1', 'Indian Classical Games & Sports', 'భారతదేశ సంప్రదాయ క్రీడలు', 'Learn about traditional Indian games and the values of teamwork, practice and fair play.', 'భారతీయ సంప్రదాయ ఆటలను, జట్టుగా ఆడటం, సాధన, న్యాయమైన ఆట విలువలను తెలుసుకోండి.', [{en:'Kabaddi — team tag sport',te:'కబడ్డీ — జట్టు ఆట'}, {en:'Kho-kho — chasing game',te:'ఖో-ఖో — వెంటాడే ఆట'}, {en:'Chess — strategy game',te:'చదరంగం — వ్యూహాత్మక ఆట'}, {en:'Mallakhamb — traditional physical sport',te:'మల్లఖంబ్ — సంప్రదాయ శారీరక క్రీడ'}], 'Name one traditional game played in your area and explain one rule.', 'మీ ప్రాంతంలో ఆడే ఒక సంప్రదాయ ఆట పేరు చెప్పి దాని ఒక నియమాన్ని వివరించండి.')] }] },
  { id: 'c3-comp', name: 'Computer Education', nameTe: 'కంప్యూటర్ విద్య', shortDesc: 'Files & folders, word typing, and safe internet awareness.', shortDescTe: 'ఫైళ్లు–ఫోల్డర్లు మరియు సురక్షిత ఇంటర్నెట్ అవగాహన.', chapters: [{ id: 'c3-comp-u1', unitNumber: 1, title: 'Files, Folders & Text', titleTe: 'ఫైళ్లు, ఫోల్డర్లు మరియు టెక్స్ట్', topics: [starterLessonTopic('c3-comp-t1', 'Organizing Homework Folders', 'హోమ్‌వర్క్ ఫోల్డర్ల నిర్వహణ', 'Understand files and folders and practise giving digital schoolwork clear names.', 'ఫైళ్లు, ఫోల్డర్లను అర్థం చేసుకుని డిజిటల్ పాఠశాల పనులకు స్పష్టమైన పేర్లు పెట్టడం నేర్చుకోండి.', [{en:'Folder — keeps related files together',te:'Folder — సంబంధిత ఫైళ్లను ఒకచోట ఉంచుతుంది'}, {en:'File — a saved document or picture',te:'File — భద్రపరిచిన పత్రం లేదా చిత్రం'}, {en:'Name — Class3_Science_Project',te:'పేరు — Class3_Science_Project'}, {en:'Save — store your work',te:'Save — మీ పనిని భద్రపరచడం'}], 'With an adult, create a practice folder and save one sample document with a clear name.', 'పెద్దవారి సహాయంతో అభ్యాస ఫోల్డర్ సృష్టించి, ఒక నమూనా పత్రాన్ని స్పష్టమైన పేరుతో భద్రపరచండి.')] }] },
];

const class4Subjects: SubjectOrCourse[] = [
  {
    id: 'c4-evs',
    name: 'Environmental Studies',
    nameTe: 'పరిసరాల విజ్ఞానం',
    shortDesc: 'The water cycle, soil erosion, forests, and eco-friendly living.',
    shortDescTe: 'నీటి చక్రం, మట్టి సంరక్షణ, అడవులు మరియు పర్యావరణ పరిరక్షణ.',
    chapters: [
      {
        id: 'c4-evs-u1',
        unitNumber: 1,
        title: 'Nature’s Water Journey',
        titleTe: 'ప్రకృతిలో నీటి ప్రయాణం',
        topics: [
          {
            id: 'c4-evs-t1',
            title: 'The Water Cycle: Evaporation to Rainfall',
            titleTe: 'నీటి చక్రం: ఆవిరి నుండి వర్షం వరకు',
            durationMinutes: 30,
            contentStatus: 'complete',
            syllabusSource: 'Core Curriculum',
            difficulty: 'Intermediate',
            printableType: 'diagram',
            lesson: {
              objectives: [
                { en: 'Explain evaporation, condensation, precipitation, and collection.', te: 'బాష్పీభవనం, ద్రవీభవనం, వర్షపాతం మరియు సేకరణ దశలను వివరించడం.' },
                { en: 'Connect sunshine and cooling air to cloud and rain formation.', te: 'సూర్యరశ్మి మరియు చల్లని గాలి వల్ల మేఘాలు, వర్షం ఎలా ఏర్పడతాయో తెలుసుకోవడం.' },
              ],
              introduction: {
                en: 'The water you drink today has travelled around Earth for millions of years! It rises as invisible vapor, forms fluffy clouds, falls as rain, and returns to rivers and oceans in one endless loop called the Water Cycle.',
                te: 'మనం ఈరోజు తాగే నీరు కోట్ల సంవత్సరాలుగా భూమిపై తిరుగుతూనే ఉంది! అది ఆవిరిగా పైకి వెళ్లి, మేఘంగా మారి, వర్షంగా కురిసి మళ్లీ నదులు–సముద్రాల్లోకి చేరుతుంది. దీనినే నీటి చక్రం అంటారు.',
              },
              visual: {
                kind: 'svg-water-cycle',
                caption: { en: 'Interactive Water Cycle Diagram: Click each stage (Evaporation, Condensation, Precipitation, Collection) to trace water movement.', te: 'నీటి చక్రం చిత్రం: ప్రతి దశపై క్లిక్ చేసి నీటి ప్రయాణాన్ని చూడండి.' },
              },
              steps: [
                { heading: { en: '1. Evaporation (బాష్పీభవనం)', te: '1. బాష్పీభవనం (నీరు ఆవిరి అవ్వడం)' }, body: { en: 'Warm sunlight heats lakes, ponds, and oceans. Liquid water turns into invisible water vapor and floats upward.', te: 'సూర్యుడి వేడికి చెరువులు, సముద్రాలలోని నీరు ఆవిరిగా మారి పైకి ఎగురుతుంది.' } },
                { heading: { en: '2. Condensation (ద్రవీభవనం)', te: '2. ద్రవీభవనం (మేఘాలు ఏర్పడటం)' }, body: { en: 'High in the cool sky, water vapor cools down into tiny droplets that join together to make clouds.', te: 'పైకి వెళ్లిన నీటి ఆవిరి చల్లబడి చిన్న నీటి బిందువులుగా మారి మేఘాలుగా ఏర్పడుతుంది.' } },
                { heading: { en: '3. Precipitation (వర్షపాతం)', te: '3. వర్షపాతం (వర్షం కురవడం)' }, body: { en: 'When cloud droplets grow heavy, gravity pulls them down as rain, hail, or snow!', te: 'మేఘంలోని బిందువులు బరువెక్కినప్పుడు వర్షం, మంచు లేదా వడగండ్ల రూపంలో కిందికి కురుస్తాయి.' } },
                { heading: { en: '4. Collection (నీటి సేకరణ)', te: '4. సేకరణ (మళ్లీ నదుల్లోకి)' }, body: { en: 'Rain collects in streams, lakes, underground wells, and oceans — ready to start the journey all over again.', te: 'వర్షపు నీరు చెరువులు, నదులు, భూగర్భ జలాలు మరియు సముద్రాలలో చేరుతుంది.' } },
              ],
              realLifeExamples: [
                { en: 'Wet clothes drying on a sunny balcony happen because of evaporation!', te: 'తడి బట్టలు ఎండలో ఆరడం బాష్పీభవనం వల్లే జరుగుతుంది.' },
                { en: 'Tiny water droplets on the outside of a cold glass show condensation.', te: 'చల్లని గ్లాసు బయట కనిపించే నీటి బిందువులు ద్రవీభవనానికి ఉదాహరణ.' },
              ],
              activity: {
                title: { en: 'Mini Cloud in a Covered Glass Jar (Adult Help)', te: 'గాజు జారులో చిన్న మేఘం (పెద్దల సహాయంతో)' },
                adultSupervisionRequired: true,
                supervisionLabel: 'Adult supervision required (warm water)',
                materials: ['Clear glass jar', 'Warm (not boiling) tap water', 'Small steel plate', '4 ice cubes'],
                howToIntroduce: { en: 'Adult pours warm water into the jar (about 3 cm deep) and places the cold plate with ice cubes on top.', te: 'పెద్దలు గోరువెచ్చని నీటిని జారులో పోసి, పైన ఐస్ క్యూబ్‌లు ఉన్న ప్లేట్ ఉంచుతారు.' },
                childParticipation: { en: 'Observe tiny fog rising inside the jar and droplets dripping down from the cold underside of the plate.', te: 'లోపల పొగ లాంటి ఆవిరి పైకి వెళ్లి, చల్లని ప్లేట్ కింద నీటి బిందువులుగా మారి రాలడాన్ని గమనించండి.' },
                whatChildLearns: { en: 'Direct proof of how warm evaporation meets cold air to make condensation and rain.', te: 'వేడి ఆవిరి చల్లని గాలిని తాకినప్పుడు మేఘాలు, వర్షం ఏర్పడటాన్ని ప్రత్యక్షంగా అర్థం చేసుకుంటారు.' },
                parentGuidance: { en: 'Keep water safely warm, never boiling. Let the child watch without touching the glass if warm.', te: 'మరిగే నీరు వాడకూడదు; కేవలం గోరువెచ్చని నీటిని మాత్రమే పెద్దల పర్యవేక్షణలో వాడాలి.' },
              },
              thinkPrompt: { en: 'Why do puddles disappear much faster on a hot afternoon than on a cloudy morning?', te: 'వర్షపు నీటి గుంటలు మబ్బుగా ఉన్న ఉదయం కంటే ఎండ ఉన్న మధ్యాహ్నం ఎందుకు త్వరగా ఎండిపోతాయి?' },
              fillBlanks: [
                { id: 'c4e-f1', sentence: { en: 'Liquid water changing into vapor due to sunlight is called ___.', te: 'సూర్యరశ్మి వల్ల నీరు ఆవిరిగా మారడాన్ని ___ అంటారు.' }, answer: 'evaporation' },
              ],
              matchPairs: [
                { id: 'c4p1', left: 'Evaporation', right: 'Water turns into vapor' },
                { id: 'c4p2', left: 'Condensation', right: 'Vapor cools into clouds' },
                { id: 'c4p3', left: 'Precipitation', right: 'Rain falls down' },
                { id: 'c4p4', left: 'Collection', right: 'Rivers refill oceans' },
              ],
              writtenQuestions: [
                { id: 'c4e-w1', type: 'short', question: { en: 'Name two everyday examples of evaporation at home.', te: 'ఇంట్లో కనిపించే బాష్పీభవనానికి రెండు ఉదాహరణలు రాయండి.' }, sampleAnswer: { en: 'Wet clothes drying on a line and wet floors drying under a fan.', te: 'బట్టలు ఎండలో ఆరడం, ఫ్యాన్ గాలికి నేల ఆరడం.' } },
              ],
              quiz: [
                { id: 'c4e-q1', question: { en: 'Which step creates clouds in the sky?', te: 'ఆకాశంలో మేఘాలు ఏ దశలో ఏర్పడతాయి?' }, options: [{ en: 'Evaporation', te: 'బాష్పీభవనం' }, { en: 'Condensation', te: 'ద్రవీభవనం' }, { en: 'Collection', te: 'సేకరణ' }, { en: 'Freezing', te: 'గడ్డకట్టడం' }], correctIndex: 1, explanation: { en: 'Condensation cools rising vapor into visible cloud droplets.', te: 'నీటి ఆవిరి చల్లబడి మేఘాలుగా మారే ప్రక్రియను ద్రవీభవనం అంటారు.' } },
                { id: 'c4e-q2', question: { en: 'What energy source drives the entire Water Cycle?', te: 'మొత్తం నీటి చక్రానికి శక్తిని ఇచ్చేది ఏది?' }, options: [{ en: 'Moonlight', te: 'చంద్రకాంతి' }, { en: 'The Sun', te: 'సూర్యుడు' }, { en: 'Wind turbines', te: 'గాలి యంత్రాలు' }, { en: 'Waves', te: 'అలలు' }], correctIndex: 1, explanation: { en: 'Heat from the Sun warms water and starts evaporation.', te: 'సూర్యుని వేడి నీటిని ఆవిరిగా మార్చి నీటి చక్రాన్ని నడిపిస్తుంది.' } },
              ],
              revisionNotes: [
                { en: 'Evaporation: liquid → vapor (Sun heat).', te: 'బాష్పీభవనం: నీరు → ఆవిరి.' },
                { en: 'Condensation: vapor → clouds (cooling).', te: 'ద్రవీభవనం: ఆవిరి → మేఘాలు.' },
                { en: 'Precipitation: clouds → rain/snow.', te: 'వర్షపాతం: మేఘాలు → వర్షం/మంచు.' },
              ],
            },
          },
        ],
      },
    ],
  },
  { id: 'c4-telugu', name: 'Telugu', nameTe: 'తెలుగు', shortDesc: 'Telugu poems (పద్యాలు), idioms, biography reading, and essays.', shortDescTe: 'తెలుగు పద్యాలు, జాతీయాలు, జీవనీ పాఠాలు మరియు వ్యాసాలు.', chapters: [{ id: 'c4-tel-u1', unitNumber: 1, title: 'Moral Poems & Vemana', titleTe: 'నీతి పద్యాలు — వేమన శతకం', topics: [starterLessonTopic('c4-tel-t1', 'Three Famous Vemana Poems with Meaning', 'వేమన పద్యాల భావాలు', 'Read selected Vemana poems from the prescribed textbook, explain their central ideas and identify the moral lesson.', 'నిర్దేశించిన పాఠ్యపుస్తకంలోని వేమన పద్యాలను చదివి, భావాన్ని మరియు నీతిని అర్థం చేసుకోండి.', [{en:'Read the poem aloud with correct pauses',te:'పద్యాన్ని సరైన విరామాలతో చదవండి'}, {en:'Identify difficult words',te:'కష్టమైన పదాలను గుర్తించండి'}, {en:'Explain the central idea in your own words',te:'ప్రధాన భావాన్ని మీ మాటల్లో చెప్పండి'}, {en:'Connect the moral to daily life',te:'నీతి భావాన్ని రోజువారీ జీవితంతో అనుసంధానించండి'}], 'Choose a poem from your textbook and write its meaning in four simple sentences.', 'మీ పాఠ్యపుస్తకంలోని ఒక పద్యాన్ని ఎంచుకుని దాని భావాన్ని నాలుగు సరళమైన వాక్యాల్లో రాయండి.')] }] },
  { id: 'c4-english', name: 'English', nameTe: 'ఇంగ్లీష్', shortDesc: 'Tenses (past, present, future), conjunctions, and creative writing.', shortDescTe: 'కాలాలు, సంయోజకాలు మరియు సృజనాత్మక రచన.', chapters: [{ id: 'c4-eng-u1', unitNumber: 1, title: 'Tenses Made Simple', titleTe: 'కాలాల పరిచయం', topics: [starterLessonTopic('c4-eng-t1', 'Simple Past, Present & Future', 'భూత, వర్తమాన, భవిష్యత్ కాలాలు', 'Identify whether an action happens now, happened before or will happen later.', 'ఒక పని ఇప్పుడు జరుగుతుందా, గతంలో జరిగిందా, భవిష్యత్తులో జరుగుతుందా గుర్తించండి.', [{en:'Past — I played.',te:'గతం — నేను ఆడాను.'}, {en:'Present — I play.',te:'వర్తమానం — నేను ఆడుతాను.'}, {en:'Future — I will play.',te:'భవిష్యత్తు — నేను ఆడుతాను / ఆడబోతున్నాను.'}, {en:'Yesterday, today, tomorrow',te:'నిన్న, ఈ రోజు, రేపు'}], 'Write one sentence about yesterday, one about today and one about tomorrow.', 'నిన్నటి గురించి ఒకటి, ఈ రోజు గురించి ఒకటి, రేపటి గురించి ఒకటి వాక్యాలు రాయండి.')] }] },
  { id: 'c4-math', name: 'Mathematics', nameTe: 'గణితం', shortDesc: 'Fractions, factors & multiples, perimeter, and data bar graphs.', shortDescTe: 'భిన్నాలు, కారణాంకాలు, చుట్టుకొలత మరియు గ్రాఫ్‌లు.', chapters: [{ id: 'c4-m-u1', unitNumber: 1, title: 'Perimeter & Area Intro', titleTe: 'చుట్టుకొలత మరియు వైశాల్యం', topics: [starterLessonTopic('c4-m-t1', 'Measuring Boundary of Shapes', 'ఆకారాల చుట్టుకొలత కొలవడం', 'Find perimeter by adding the lengths of all sides of a simple shape.', 'ఒక ఆకారంలోని అన్ని భుజాల పొడవులను కలిపి చుట్టుకొలత కనుగొనండి.', [{en:'Perimeter = sum of all side lengths',te:'చుట్టుకొలత = అన్ని భుజాల పొడవుల మొత్తం'}, {en:'Square with side 4 cm: 16 cm',te:'4 సెం.మీ. భుజం ఉన్న చతురస్రం: 16 సెం.మీ.'}, {en:'Rectangle 5 cm by 3 cm: 16 cm',te:'5 సెం.మీ. × 3 సెం.మీ. దీర్ఘచతురస్రం: 16 సెం.మీ.'}, {en:'Use the same unit for every side',te:'ప్రతి భుజానికి ఒకే కొలత ప్రమాణం వాడండి'}], 'Draw a rectangle, label its sides and add all four lengths to find its perimeter.', 'ఒక దీర్ఘచతురస్రం గీసి భుజాల కొలతలు రాసి నాలుగింటినీ కలిపి చుట్టుకొలత కనుగొనండి.')] }] },
  { id: 'c4-science', name: 'Science', nameTe: 'సైన్స్', shortDesc: 'Human digestive system, teeth care, force, and simple machines.', shortDescTe: 'జీర్ణ వ్యవస్థ, దంతాల సంరక్షణ, బలం మరియు సాధారణ యంత్రాలు.', chapters: [{ id: 'c4-sci-u1', unitNumber: 1, title: 'Force & Simple Machines', titleTe: 'బలం మరియు సాధారణ యంత్రాలు', topics: [starterLessonTopic('c4-sci-t1', 'Lever, Pulley, Wheel & Inclined Plane', 'తులాదండం, కప్పి, చక్రం మరియు వాలుతలం', 'Recognize simple machines and explain how they make some tasks easier.', 'సరళ యంత్రాలను గుర్తించి, కొన్ని పనులను సులభం చేయడంలో అవి ఎలా సహాయపడతాయో తెలుసుకోండి.', [{en:'Lever — seesaw',te:'లివర్ — ఊయల బల్ల / సీసా'}, {en:'Pulley — flagpole rope system',te:'కప్పి — జెండా ఎగరేసే తాడు వ్యవస్థ'}, {en:'Wheel and axle — bicycle wheel',te:'చక్రం మరియు అక్షం — సైకిల్ చక్రం'}, {en:'Inclined plane — ramp',te:'వాలుతలం — ర్యాంప్'}], 'Find examples of simple machines in pictures or around your home; do not lift heavy objects.', 'చిత్రాల్లో లేదా ఇంటి చుట్టూ సరళ యంత్రాల ఉదాహరణలు గుర్తించండి; బరువైన వస్తువులను ఎత్తవద్దు.')] }] },
  { id: 'c4-social', name: 'Social Studies', nameTe: 'సాంఘిక శాస్త్రం', shortDesc: 'Directions, landforms of India, rivers, and democratic civics.', shortDescTe: 'దిక్కులు, భారతదేశ భౌగోళిక రూపాలు మరియు నదులు.', chapters: [{ id: 'c4-soc-u1', unitNumber: 1, title: 'Maps & Directions of India', titleTe: 'భారతదేశ పటం మరియు దిక్కులు', topics: [starterLessonTopic('c4-soc-t1', 'Cardinal Directions & Landforms', 'నాలుగు ప్రధాన దిక్కులు మరియు భూస్వరూపాలు', 'Use north, south, east and west and identify common landforms.', 'ఉత్తరం, దక్షిణం, తూర్పు, పడమర దిక్కులను ఉపయోగించి సాధారణ భూస్వరూపాలను గుర్తించండి.', [{en:'North, South, East, West',te:'ఉత్తరం, దక్షిణం, తూర్పు, పడమర'}, {en:'Mountain — high land',te:'పర్వతం — ఎత్తైన భూమి'}, {en:'Plain — broad, mostly level land',te:'మైదానం — విశాలమైన సమతల భూమి'}, {en:'Plateau — raised flat land',te:'పీఠభూమి — ఎత్తులో ఉన్న సమతల భూమి'}], 'Draw a compass rose and label the four main directions.', 'దిక్సూచి బొమ్మ గీసి నాలుగు ప్రధాన దిక్కుల పేర్లు రాయండి.')] }] },
  { id: 'c4-gk', name: 'General Knowledge', nameTe: 'సాధారణ జ్ఞానం', shortDesc: 'Space missions of India, continents, oceans, and famous books.', shortDescTe: 'భారత అంతరిక్ష ప్రయోగాలు, ఖండాలు మరియు మహాసముద్రాలు.', chapters: [{ id: 'c4-gk-u1', unitNumber: 1, title: 'Continents & ISRO Pride', titleTe: 'ఖండాలు మరియు ఇస్రో విజయాలు', topics: [starterLessonTopic('c4-gk-t1', 'Chandrayaan & Mangalyaan Journey', 'చంద్రయాన్ మరియు మంగళయాన్ ప్రయాణం', 'Learn the broad goals of India’s lunar and Mars exploration missions and the role of scientists.', 'భారతదేశ చంద్ర, అంగారక అన్వేషణ మిషన్ల ప్రధాన లక్ష్యాలు మరియు శాస్త్రవేత్తల పాత్ర తెలుసుకోండి.', [{en:'Chandrayaan — Moon exploration',te:'చంద్రయాన్ — చంద్రుని అన్వేషణ'}, {en:'Mangalyaan — Mars orbiter mission',te:'మంగళయాన్ — అంగారక కక్ష్య మిషన్'}, {en:'ISRO — India’s space agency',te:'ఇస్రో — భారత అంతరిక్ష సంస్థ'}, {en:'Science uses observation and evidence',te:'సైన్స్ పరిశీలన మరియు ఆధారాలను ఉపయోగిస్తుంది'}], 'Make a two-column chart comparing the Moon and Mars missions using your textbook.', 'పాఠ్యపుస్తకం సహాయంతో చంద్ర, మంగళ మిషన్లను పోల్చే రెండు నిలువు వరుసల పట్టిక తయారు చేయండి.')] }] },
  { id: 'c4-comp', name: 'Computer Education', nameTe: 'కంప్యూటర్ విద్య', shortDesc: 'Document formatting, presentation slides, and block logic intro.', shortDescTe: 'డాక్యుమెంట్ ఫార్మాటింగ్, ప్రెజెంటేషన్ మరియు బ్లాక్ లాజిక్.', chapters: [{ id: 'c4-comp-u1', unitNumber: 1, title: 'Slide Presentations', titleTe: 'స్లైడ్ ప్రెజెంటేషన్లు', topics: [starterLessonTopic('c4-comp-t1', 'Creating a 4-Slide School Project', '4 స్లైడ్ల స్కూల్ ప్రాజెక్ట్ తయారీ', 'Plan a short presentation with a title, key facts, a picture and a summary.', 'శీర్షిక, ముఖ్య విషయాలు, ఒక చిత్రం, ముగింపుతో చిన్న ప్రెజెంటేషన్ రూపొందించండి.', [{en:'Slide 1 — Title and name',te:'స్లైడ్ 1 — శీర్షిక, పేరు'}, {en:'Slide 2 — Three key facts',te:'స్లైడ్ 2 — మూడు ముఖ్య విషయాలు'}, {en:'Slide 3 — Picture with caption',te:'స్లైడ్ 3 — వివరణతో బొమ్మ'}, {en:'Slide 4 — Summary and sources',te:'స్లైడ్ 4 — సారాంశం, ఆధారాలు'}], 'Prepare a four-slide outline on a school topic and ask a teacher or adult to review it.', 'పాఠశాల అంశంపై నాలుగు స్లైడ్ల ప్రణాళిక తయారు చేసి ఉపాధ్యాయుడు లేదా పెద్దవారితో పరిశీలింపజేయండి.')] }] },
];

const class5Subjects: SubjectOrCourse[] = [
  {
    id: 'c5-math',
    name: 'Mathematics',
    nameTe: 'గణితం',
    shortDesc: 'Fractions & decimals, percentage, angles, volume, and profit/loss.',
    shortDescTe: 'భిన్నాలు, దశాంశాలు, శాతాలు, కోణాలు మరియు ఘనపరిమాణం.',
    chapters: [
      {
        id: 'c5-math-u1',
        unitNumber: 1,
        title: 'Understanding Fractions & Equivalents',
        titleTe: 'భిన్నాలు మరియు సమాన భిన్నాలు',
        topics: [
          {
            id: 'c5-math-t1',
            title: 'Fractions: Numerator, Denominator & Equivalent Parts',
            titleTe: 'భిన్నాలు: లవం, హారం మరియు సమాన భాగాలు',
            durationMinutes: 30,
            contentStatus: 'complete',
            syllabusSource: 'Core Curriculum',
            difficulty: 'Intermediate',
            printableType: 'worksheet',
            lesson: {
              objectives: [
                { en: 'Explain numerator (top) and denominator (bottom) visually.', te: 'లవం (పైన) మరియు హారం (కింద) ను చిత్రాల ద్వారా వివరించడం.' },
                { en: 'Show why 1/2, 2/4, and 4/8 represent the exact same amount.', te: '1/2, 2/4 మరియు 4/8 సమాన భిన్నాలని చూపించడం.' },
              ],
              introduction: {
                en: 'A fraction describes equal parts of ONE whole thing — like sharing a roti, dosa, or chocolate bar fairly with friends!',
                te: 'ఒక పూర్తి వస్తువును సమాన భాగాలుగా చేసినప్పుడు వచ్చే భాగాన్ని భిన్నం అంటారు — రొట్టె లేదా చాక్లెట్‌ను స్నేహితులతో సమానంగా పంచుకోవడం లాంటిది!',
              },
              visual: {
                kind: 'svg-fractions',
                caption: { en: 'Interactive Fraction Bar Explorer: Compare 1/2, 2/4, 3/6, and 4/8 side-by-side to see equal shaded lengths.', te: 'సమాన భిన్నాల పట్టీ చిత్రం: 1/2, 2/4, 3/6 మరియు 4/8 పోలిక.' },
              },
              steps: [
                { heading: { en: 'Denominator (హారం) — Bottom Number', te: 'హారం — కింది సంఖ్య' }, body: { en: 'Tells how many EQUAL pieces the whole was cut into. If a bar has 4 equal squares, the denominator is 4.', te: 'మొత్తం వస్తువును ఎన్ని సమాన ముక్కలుగా కోశారో చెప్తుంది.' } },
                { heading: { en: 'Numerator (లవం) — Top Number', te: 'లవం — పై సంఖ్య' }, body: { en: 'Tells how many pieces you selected or ate. If you ate 3 out of 4 squares, the fraction is 3/4.', te: 'అందులో మీరు తీసుకున్న భాగాలను చెప్తుంది (ఉదా: 4 లో 3 భాగాలు = 3/4).' } },
                { heading: { en: 'Equivalent Fractions (సమాన భిన్నాలు)', te: 'సమాన భిన్నాలు' }, body: { en: 'Multiply BOTH numerator and denominator by the same number: (1×2)/(2×2) = 2/4. Different numbers, exact same share!', te: 'లవం, హారం రెండింటినీ ఒకే సంఖ్యతో గుణిస్తే సమాన భిన్నం వస్తుంది.' } },
              ],
              realLifeExamples: [
                { en: 'Half an hour = 1/2 hour = 30/60 minutes.', te: 'అరగంట = 1/2 గంట = 30/60 నిమిషాలు.' },
                { en: 'Quarter cup of sugar in cooking = 1/4 cup.', te: 'వంటలో పావు కప్పు చక్కెర = 1/4 కప్పు.' },
              ],
              activity: {
                title: { en: 'Paper Folding Fraction Strips', te: 'కాగితపు మడతల భిన్న పట్టీలు' },
                adultSupervisionRequired: false,
                supervisionLabel: 'Independent or parent-guided',
                materials: ['3 equal rectangular strips of paper', 'Colored pencils', 'Ruler'],
                howToIntroduce: { en: 'Fold Strip 1 in half (2 parts), Strip 2 twice (4 parts), Strip 3 three times (8 parts).', te: 'మొదటి కాగితాన్ని సగానికి, రెండోదాన్ని 4 భాగాలకు, మూడోదాన్ని 8 భాగాలకు మడవండి.' },
                childParticipation: { en: 'Shade 1/2 on Strip 1, 2/4 on Strip 2, and 4/8 on Strip 3, then stack them vertically to verify they match!', te: '1/2, 2/4, 4/8 భాగాలకు రంగు వేసి, ఒకదాని కింద ఒకటి పెట్టి సమానమని చూడండి.' },
                whatChildLearns: { en: 'Visual intuition that bigger denominators mean smaller individual slices.', te: 'హారం పెద్దదయ్యే కొద్దీ ప్రతి ముక్క చిన్నదవుతుందని స్పష్టంగా గ్రహిస్తారు.' },
                parentGuidance: { en: 'Try sharing real fruit slices (orange segments) at snack time for extra fun.', te: 'కమలాపండు తొనలతో భిన్నాలను చూపిస్తే ఇంకా బాగా గుర్తుంటుంది.' },
              },
              thinkPrompt: { en: 'Which gives you a BIGGER slice of the same cake: 1/3 or 1/6? Why?', te: 'ఒకే కేక్‌లో 1/3 పెద్దదా లేక 1/6 పెద్దదా? ఎందుకు?' },
              fillBlanks: [
                { id: 'c5m-f1', sentence: { en: 'In 5/8, the denominator is ___.', te: '5/8 భిన్నంలో హారం ___.' }, answer: '8' },
                { id: 'c5m-f2', sentence: { en: '1/2 = ___ / 6', te: '1/2 = ___ / 6' }, answer: '3' },
              ],
              matchPairs: [
                { id: 'cf1', left: '1/2', right: '2/4 and 4/8' },
                { id: 'cf2', left: '1/3', right: '2/6 and 3/9' },
                { id: 'cf3', left: '3/4', right: '6/8' },
              ],
              writtenQuestions: [
                { id: 'c5m-w1', type: 'short', question: { en: 'Find two equivalent fractions for 2/3.', te: '2/3 కు రెండు సమాన భిన్నాలను కనుగొనండి.' }, sampleAnswer: { en: 'Multiply top and bottom by 2 → 4/6; multiply by 3 → 6/9.', te: '2 తో గుణిస్తే 4/6; 3 తో గుణిస్తే 6/9.' } },
              ],
              quiz: [
                { id: 'c5m-q1', question: { en: 'Which fraction is equivalent to 1/2?', te: '1/2 కు సమానమైన భిన్నం ఏది?' }, options: [{ en: '2/5', te: '2/5' }, { en: '3/6', te: '3/6' }, { en: '1/4', te: '1/4' }, { en: '4/6', te: '4/6' }], correctIndex: 1, explanation: { en: '3 is half of 6, so 3/6 = 1/2.', te: '6 లో సగం 3 కాబట్టి 3/6 = 1/2.' } },
                { id: 'c5m-q2', question: { en: 'In the fraction 3/7, what is the NUMERATOR?', te: '3/7 లో లవం (Numerator) ఏది?' }, options: [{ en: '7', te: '7' }, { en: '10', te: '10' }, { en: '3', te: '3' }, { en: '4', te: '4' }], correctIndex: 2, explanation: { en: 'The top number (3) is the numerator.', te: 'పైన ఉండే సంఖ్య (3) లవం.' } },
              ],
              revisionNotes: [
                { en: 'Numerator (top) = selected parts; Denominator (bottom) = total equal parts.', te: 'లవం (పైన) = తీసుకున్నవి; హారం (కింద) = మొత్తం సమాన భాగాలు.' },
                { en: 'Multiply top & bottom by the same number for equivalent fractions.', te: 'ఒకే సంఖ్యతో గుణిస్తే సమాన భిన్నాలు వస్తాయి.' },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'c5-science',
    name: 'Science',
    nameTe: 'సైన్స్',
    shortDesc: 'Solar system, human body systems, ecosystems, and renewable energy.',
    shortDescTe: 'సౌర కుటుంబం, మానవ శరీర వ్యవస్థలు మరియు పునరుత్పాదక శక్తి.',
    chapters: [
      {
        id: 'c5-sci-u1',
        unitNumber: 1,
        title: 'Our Solar System & Planets',
        titleTe: 'మన సౌర కుటుంబం మరియు గ్రహాలు',
        topics: [
          {
            id: 'c5-sci-t1',
            title: 'The Sun & Eight Planets in Order',
            titleTe: 'సూర్యుడు మరియు ఎనిమిది గ్రహాలు',
            durationMinutes: 30,
            contentStatus: 'complete',
            syllabusSource: 'Core Curriculum',
            difficulty: 'Intermediate',
            printableType: 'diagram',
            lesson: {
              objectives: [
                { en: 'List all eight planets in order from the Sun.', te: 'సూర్యుని నుండి దూరం ప్రకారం ఎనిమిది గ్రహాలను వరుసగా చెప్పడం.' },
                { en: 'Distinguish rocky inner planets from gas/ice outer giants.', te: 'రాతి అంతర్గత గ్రహాలను మరియు వాయు/మంచు బాహ్య గ్రహాలను వేరు చేయడం.' },
              ],
              introduction: {
                en: 'Our Sun is a giant glowing star at the center of a cosmic family of eight planets orbiting smoothly in curved paths called orbits.',
                te: 'మన సౌర కుటుంబం మధ్యలో సూర్యుడు ఒక భారీ నక్షత్రం. దాని చుట్టూ ఎనిమిది గ్రహాలు కక్ష్యలలో తిరుగుతున్నాయి.',
              },
              visual: {
                kind: 'image-solar',
                caption: { en: 'Solar System Order: Sun → Mercury, Venus, Earth, Mars (Rocky Inner) → Jupiter, Saturn, Uranus, Neptune (Giant Outer).', te: 'సౌర కుటుంబ వరుస: సూర్యుడు → బుధుడు, శుక్రుడు, భూమి, కుజుడు → బృహస్పతి, శని, యురేనస్, నెప్ట్యూన్.' },
                labels: ['Sun (సూర్యుడు)', 'Mercury (బుధుడు)', 'Venus (శుక్రుడు)', 'Earth (భూమి)', 'Mars (కుజుడు)', 'Jupiter (బృహస్పతి)', 'Saturn (శని)', 'Uranus (యురేనస్)', 'Neptune (నెప్ట్యూన్)'],
              },
              steps: [
                { heading: { en: 'Inner Rocky Planets (1–4)', te: 'అంతర్గత రాతి గ్రహాలు (1–4)' }, body: { en: 'Mercury (smallest, fastest), Venus (hottest cloud blanket), Earth (our living blue home), and Mars (the dusty Red Planet).', te: 'బుధుడు (చిన్నది), శుక్రుడు (అత్యంత వేడి), భూమి (జీవం ఉన్న గ్రహం), కుజుడు (ఎరుపు గ్రహం).' } },
                { heading: { en: 'Outer Giant Planets (5–8)', te: 'బాహ్య భారీ గ్రహాలు (5–8)' }, body: { en: 'Jupiter (largest planet), Saturn (bright icy rings), Uranus (tilted cyan planet), and Neptune (windy deep-blue giant).', te: 'బృహస్పతి (అతి పెద్దది), శని (అందమైన వలయాలు), యురేనస్ (వంగి తిరిగే గ్రహం), నెప్ట్యూన్ (గాలుల నీలి గ్రహం).' } },
              ],
              realLifeExamples: [
                { en: 'Memory sentence: "My Very Educated Mother Just Served Us Noodles!"', te: 'గుర్తుపెట్టుకునే క్రమం: బుధ, శుక్ర, భూ, కుజ, బృహ, శని, యురే, నెప్ట్యూన్.' },
                { en: 'One full trip of Earth around the Sun equals 1 year (365¼ days).', te: 'భూమి సూర్యుని చుట్టూ ఒకసారి తిరిగితే 1 సంవత్సరం (365¼ రోజులు).' },
              ],
              activity: {
                title: { en: 'Planet Order Floor Walk', te: 'గ్రహాల వరుస కక్ష్య ఆట' },
                adultSupervisionRequired: false,
                supervisionLabel: 'Independent or group game',
                materials: ['9 paper labels (Sun + 8 planets)', 'Chalk or tape circles'],
                howToIntroduce: { en: 'Stand the "Sun" in the center and draw 8 wide rings around.', te: 'మధ్యలో సూర్యుడిని ఉంచి చుట్టూ 8 వలయాలు గీయండి.' },
                childParticipation: { en: 'Walk slowly around each orbit naming each planet in English and Telugu and one special fact.', te: 'ప్రతి కక్ష్యలో నడుస్తూ ఆ గ్రహం పేరు మరియు ఒక ప్రత్యేకతను చెప్పండి.' },
                whatChildLearns: { en: 'Kinesthetic memory of orbital order and why outer planets take longer years.', te: 'గ్రహాల వరుస క్రమాన్ని, దూరమైన గ్రహాలకు సంవత్సరం ఎక్కువని తెలుసుకుంటారు.' },
                parentGuidance: { en: 'Note that Pluto is classified as a dwarf planet since 2006.', te: 'ప్లూటో ఇప్పుడు మరగుజ్జు గ్రహంగా వర్గీకరించబడిందని తెలపండి.' },
              },
              thinkPrompt: { en: 'Why is Earth able to hold liquid water and life while Mercury is far too hot and Neptune far too cold?', te: 'బుధుడు చాలా వేడిగా, నెప్ట్యూన్ చాలా చల్లగా ఉన్నప్పుడు భూమిపైనే జీవం ఎందుకు సాధ్యమైంది?' },
              fillBlanks: [
                { id: 'c5s-f1', sentence: { en: '___ is the largest planet in our solar system.', te: 'మన సౌర కుటుంబంలో అతి పెద్ద గ్రహం ___.' }, answer: 'Jupiter' },
              ],
              matchPairs: [
                { id: 'cs5-1', left: 'Venus', right: 'Hottest planet' },
                { id: 'cs5-2', left: 'Mars', right: 'Red Planet' },
                { id: 'cs5-3', left: 'Saturn', right: 'Bright icy rings' },
                { id: 'cs5-4', left: 'Earth', right: 'Liquid water & life' },
              ],
              writtenQuestions: [
                { id: 'c5s-w1', type: 'short', question: { en: 'Name the four rocky inner planets in order.', te: 'నాలుగు అంతర్గత రాతి గ్రహాల పేర్లు వరుసగా రాయండి.' }, sampleAnswer: { en: 'Mercury, Venus, Earth, Mars.', te: 'బుధుడు, శుక్రుడు, భూమి, కుజుడు.' } },
              ],
              quiz: [
                { id: 'c5s-q1', question: { en: 'Which planet is famous for its bright rings?', te: 'అందమైన వలయాలు కలిగిన గ్రహం ఏది?' }, options: [{ en: 'Mars', te: 'కుజుడు' }, { en: 'Saturn', te: 'శని' }, { en: 'Venus', te: 'శుక్రుడు' }, { en: 'Mercury', te: 'బుధుడు' }], correctIndex: 1, explanation: { en: 'Saturn’s wide rings are made of billions of ice and rock pieces.', te: 'శని గ్రహం చుట్టూ మంచు, రాళ్ల ముక్కలతో కూడిన వలయాలు ఉంటాయి.' } },
                { id: 'c5s-q2', question: { en: 'Earth is the ___ planet from the Sun.', te: 'సూర్యుని నుండి భూమి ఎన్నోవ గ్రహం?' }, options: [{ en: 'Second', te: 'రెండోవ' }, { en: 'Third', te: 'మూడోవ' }, { en: 'Fourth', te: 'నాలుగోవ' }, { en: 'Fifth', te: 'ఐదోవ' }], correctIndex: 1, explanation: { en: 'Mercury (1), Venus (2), Earth (3).', te: 'బుధుడు (1), శుక్రుడు (2), భూమి (3).' } },
              ],
              revisionNotes: [
                { en: 'Order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.', te: 'క్రమం: బుధుడు, శుక్రుడు, భూమి, కుజుడు, బృహస్పతి, శని, యురేనస్, నెప్ట్యూన్.' },
                { en: 'Largest = Jupiter; Ringed = Saturn; Living home = Earth.', te: 'పెద్దది = బృహస్పతి; వలయాలు = శని; జీవగ్రహం = భూమి.' },
              ],
            },
          },
        ],
      },
    ],
  },
  { id: 'c5-telugu', name: 'Telugu', nameTe: 'తెలుగు', shortDesc: 'Sandhi basics, formal letter writing, grammar, and literature.', shortDescTe: 'సంధులు, లేఖా రచన, వ్యాకరణం మరియు సాహిత్యం.', chapters: [{ id: 'c5-tel-u1', unitNumber: 1, title: 'Letters & Grammar Essentials', titleTe: 'లేఖా రచన మరియు వ్యాకరణం', topics: [starterLessonTopic('c5-tel-t1', 'Writing a Friendly Letter in Telugu', 'స్నేహితునికి తెలుగులో లేఖ రాయడం', 'Learn the usual parts of an informal Telugu letter and arrange them in a clear order.', 'వ్యక్తిగత తెలుగు లేఖలోని భాగాలను తెలుసుకుని సరైన క్రమంలో రాయండి.', [{en:'Place and date',te:'స్థలం, తేదీ'}, {en:'Greeting — ప్రియమైన స్నేహితుడా',te:'సంబోధన — ప్రియమైన స్నేహితుడా'}, {en:'Main message in paragraphs',te:'విషయాన్ని పేరాలుగా రాయడం'}, {en:'Closing and sender name',te:'ముగింపు, రాసినవారి పేరు'}], 'Write a short friendly letter inviting a friend to a school event.', 'పాఠశాల కార్యక్రమానికి స్నేహితుడిని ఆహ్వానిస్తూ చిన్న లేఖ రాయండి.')] }] },
  { id: 'c5-english', name: 'English', nameTe: 'ఇంగ్లీష్', shortDesc: 'Prepositions, active voice intro, comprehension, and essays.', shortDescTe: 'విభక్తి ప్రత్యయాలు, వ్యాస రచన మరియు అవగాహన.', chapters: [{ id: 'c5-eng-u1', unitNumber: 1, title: 'Prepositions & Paragraphs', titleTe: 'ప్రిపోజిషన్లు మరియు పేరా రచన', topics: [starterLessonTopic('c5-eng-t1', 'Place & Time Prepositions', 'స్థలం మరియు సమయ ప్రిపోజిషన్లు', 'Use common prepositions to show where something is and when an event happens.', 'ఒక వస్తువు ఎక్కడ ఉందో, ఒక సంఘటన ఎప్పుడు జరుగుతుందో తెలిపే ప్రిపోజిషన్లను ఉపయోగించండి.', [{en:'The book is on the table.',te:'పుస్తకం బల్ల మీద ఉంది.'}, {en:'The cat is under the chair.',te:'పిల్లి కుర్చీ కింద ఉంది.'}, {en:'School starts at 9 o’clock.',te:'పాఠశాల 9 గంటలకు ప్రారంభమవుతుంది.'}, {en:'We play in the evening.',te:'మేము సాయంత్రం ఆడుతాము.'}], 'Write four sentences using in, on, under and at.', 'in, on, under, at ఉపయోగించి నాలుగు వాక్యాలు రాయండి.')] }] },
  { id: 'c5-evs', name: 'Environmental Studies', nameTe: 'పరిసరాల విజ్ఞానం', shortDesc: 'Biodiversity, climate awareness, and sustainable villages.', shortDescTe: 'జీవవైవిధ్యం, వాతావరణ అవగాహన మరియు పర్యావరణం.', chapters: [{ id: 'c5-evs-u1', unitNumber: 1, title: 'Clean Energy & Nature', titleTe: 'స్వచ్ఛమైన శక్తి మరియు ప్రకృతి', topics: [starterLessonTopic('c5-evs-t1', 'Solar & Wind Energy for Tomorrow', 'సౌర మరియు పవన శక్తి', 'Compare solar and wind as renewable energy sources and identify their uses.', 'సౌర, పవన శక్తులను పునరుత్పాదక శక్తి వనరులుగా పోల్చి వాటి ఉపయోగాలు తెలుసుకోండి.', [{en:'Solar panels convert sunlight to electricity',te:'సౌర పలకలు సూర్యకాంతిని విద్యుత్తుగా మారుస్తాయి'}, {en:'Wind turbines use moving air',te:'గాలి టర్బైన్లు వీచే గాలిని ఉపయోగిస్తాయి'}, {en:'Both are renewable sources',te:'ఇవి రెండూ పునరుత్పాదక వనరులు'}, {en:'Sunlight and wind are naturally replenished',te:'సూర్యకాంతి, గాలి ప్రకృతిలో మళ్లీ లభిస్తాయి'}], 'Make a table showing one advantage and one limitation of solar and wind energy.', 'సౌర, పవన శక్తులకు ఒక్కో ప్రయోజనం, ఒక్కో పరిమితి చూపే పట్టిక తయారు చేయండి.')] }] },
  { id: 'c5-social', name: 'Social Studies', nameTe: 'సాంఘిక శాస్త్రం', shortDesc: 'Indian Constitution values, freedom fighters, and world climate.', shortDescTe: 'భారత రాజ్యాంగ విలువలు, స్వాతంత్ర్య సమరయోధులు మరియు వాతావరణం.', chapters: [{ id: 'c5-soc-u1', unitNumber: 1, title: 'Constitution & Rights', titleTe: 'రాజ్యాంగం మరియు హక్కులు', topics: [starterLessonTopic('c5-soc-t1', 'Fundamental Duties of Good Citizens', 'మంచి పౌరుల ప్రాథమిక విధులు', 'Understand that citizens have responsibilities such as respecting the Constitution, protecting public property and the environment.', 'రాజ్యాంగాన్ని గౌరవించడం, ప్రజా ఆస్తిని మరియు పర్యావరణాన్ని కాపాడడం వంటి పౌర బాధ్యతలను అర్థం చేసుకోండి.', [{en:'Respect the Constitution and national symbols',te:'రాజ్యాంగం, జాతీయ చిహ్నాలను గౌరవించండి'}, {en:'Protect public property',te:'ప్రజా ఆస్తిని కాపాడండి'}, {en:'Care for the natural environment',te:'ప్రకృతి పర్యావరణాన్ని సంరక్షించండి'}, {en:'Promote harmony and respect others',te:'సామరస్యాన్ని పెంపొందించి ఇతరులను గౌరవించండి'}], 'Write three duties you can practise at school and at home.', 'పాఠశాలలో, ఇంట్లో మీరు పాటించగల మూడు బాధ్యతలు రాయండి.')] }] },
  { id: 'c5-gk', name: 'General Knowledge', nameTe: 'సాధారణ జ్ఞానం', shortDesc: 'UN organizations, currencies, Indian monuments, and science awards.', shortDescTe: 'ఐక్యరాజ్యసమితి, కరెన్సీలు మరియు శాస్త్ర పురస్కారాలు.', chapters: [{ id: 'c5-gk-u1', unitNumber: 1, title: 'World Heritage & Science', titleTe: 'ప్రపంచ వారసత్వం మరియు సైన్స్', topics: [starterLessonTopic('c5-gk-t1', 'UNESCO Sites Across India', 'భారతదేశంలోని యునెస్కో ప్రదేశాలు', 'Understand why important cultural and natural places are protected as World Heritage Sites.', 'ముఖ్యమైన సాంస్కృతిక, సహజ ప్రదేశాలను ప్రపంచ వారసత్వ ప్రదేశాలుగా ఎందుకు సంరక్షిస్తారో తెలుసుకోండి.', [{en:'Taj Mahal — cultural heritage',te:'తాజ్ మహల్ — సాంస్కృతిక వారసత్వం'}, {en:'Ajanta Caves — historic art and architecture',te:'అజంతా గుహలు — చారిత్రక కళ, నిర్మాణం'}, {en:'Kaziranga — natural heritage',te:'కాజిరంగా — సహజ వారసత్వం'}, {en:'Heritage protection preserves history and nature',te:'వారసత్వ సంరక్షణ చరిత్రను, ప్రకృతిని కాపాడుతుంది'}], 'Choose one Indian heritage site and write where it is and why it should be protected.', 'ఒక భారతీయ వారసత్వ ప్రదేశాన్ని ఎంచుకుని అది ఎక్కడ ఉందో, ఎందుకు కాపాడాలో రాయండి.')] }] },
  { id: 'c5-comp', name: 'Computer Education', nameTe: 'కంప్యూటర్ విద్య', shortDesc: 'Spreadsheets, algorithms, cyber safety, and digital citizenship.', shortDescTe: 'స్ప్రెడ్‌షీట్లు, అల్గారిథమ్స్ మరియు సైబర్ భద్రత.', chapters: [{ id: 'c5-comp-u1', unitNumber: 1, title: 'Tables & Online Safety', titleTe: 'పట్టికలు మరియు ఆన్‌లైన్ భద్రత', topics: [starterLessonTopic('c5-comp-t1', 'Safe Passwords & Privacy Habits', 'సురక్షిత పాస్‌వర్డ్లు మరియు గోప్యత', 'Learn age-appropriate digital privacy habits and why passwords must remain private.', 'డిజిటల్ గోప్యతా అలవాట్లు, పాస్‌వర్డ్లను రహస్యంగా ఉంచాల్సిన కారణం తెలుసుకోండి.', [{en:'Never share a password with friends',te:'పాస్‌వర్డ్‌ను స్నేహితులతో పంచుకోకండి'}, {en:'Use long, unique passphrases with adult guidance',te:'పెద్దల సహాయంతో పొడవైన, ప్రత్యేక పాస్‌ఫ్రేజ్ వాడండి'}, {en:'Do not post personal details publicly',te:'వ్యక్తిగత వివరాలను బహిరంగంగా పోస్ట్ చేయకండి'}, {en:'Tell a trusted adult about suspicious messages',te:'అనుమానాస్పద సందేశాల గురించి నమ్మకమైన పెద్దవారికి చెప్పండి'}], 'Discuss with a parent or teacher what information should never be shared online.', 'ఆన్‌లైన్‌లో ఎలాంటి వివరాలు పంచుకోకూడదో తల్లిదండ్రులు లేదా ఉపాధ్యాయులతో చర్చించండి.')] }] },
];

export const schoolLevels: AcademyLevel[] = [
  { id: 'class-1', name: 'Class 1', nameTe: '1వ తరగతి', subtitle: 'Foundation literacy, joyful counting & senses', subjects: class1Subjects },
  { id: 'class-2', name: 'Class 2', nameTe: '2వ తరగతి', subtitle: 'Reading fluency, tables, grammar & habitats', subjects: class2Subjects },
  { id: 'class-3', name: 'Class 3', nameTe: '3వ తరగతి', subtitle: 'Plant science, division, vattulu & community', subjects: class3Subjects },
  { id: 'class-4', name: 'Class 4', nameTe: '4వ తరగతి', subtitle: 'Water cycle, tenses, landforms & machines', subjects: class4Subjects },
  { id: 'class-5', name: 'Class 5', nameTe: '5వ తరగతి', subtitle: 'Fractions, solar system, civics & readiness', subjects: class5Subjects },
  ...highSchoolLevels,
  EXTRA_REAL_WORLD_LEVEL,
];
