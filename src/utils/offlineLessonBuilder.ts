import type { LessonContent, Topic } from '../data/types.ts';
import { getSubjectVisualPack } from '../data/subjectDiagrams.ts';
import { pickVisualKind } from './generatedLessons.ts';

export interface StandaloneLessonParams {
  cacheKey: string;
  board: string;
  levelName: string;
  subjectName: string;
  chapterTitle: string;
  chapterTitleTe?: string;
  bookGroup?: string;
}

export function buildInstantStandaloneLesson(params: StandaloneLessonParams): Topic {
  const { cacheKey, board, levelName, subjectName, chapterTitle, chapterTitleTe, bookGroup } = params;
  const titleTe = chapterTitleTe && chapterTitleTe.trim() ? chapterTitleTe.trim() : chapterTitle;
  const visualKind = pickVisualKind(subjectName, chapterTitle);
  const pack = getSubjectVisualPack(subjectName, levelName, 'school');
  const kc = pack.keyConcepts;
  const c0 = kc[0] || {
    labelEn: 'Core Principle',
    labelTe: 'మూల సూత్రం',
    detailEn: `Understand the central idea behind ${chapterTitle} step by step.`,
    detailTe: `${titleTe} యొక్క ప్రధాన భావనను దశలవారీగా అర్థం చేసుకోండి.`,
  };
  const c1 = kc[1] || {
    labelEn: 'Formula & Rules',
    labelTe: 'సూత్రాలు & నియమాలు',
    detailEn: `Write key definitions, rules, and examples from ${subjectName} in neat notes.`,
    detailTe: `${subjectName} లోని ముఖ్య నిర్వచనాలు, సూత్రాలు & ఉదాహరణలు రాసుకోండి.`,
  };
  const c2 = kc[2] || {
    labelEn: 'Exam Revision',
    labelTe: 'పరీక్షా రివిజన్',
    detailEn: `Practice short answers, diagrams, and daily real-life examples for mastery.`,
    detailTe: 'చిన్న ప్రశ్నలు, పటాలు మరియు రోజువారీ ఉదాహరణలను సాధన చేయండి.',
  };

  const keywords = chapterTitle
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !['with', 'from', 'that', 'this', 'into', 'your', 'about', 'class', 'part', 'unit', 'chapter'].includes(w.toLowerCase()))
    .slice(0, 4);
  const kwText = keywords.length > 0 ? keywords.join(', ') : chapterTitle;

  const lesson: LessonContent = {
    objectives: [
      {
        en: `Understand the complete core meaning and key concepts of "${chapterTitle}" in ${levelName} ${subjectName}.`,
        te: `${levelName} ${subjectName} లోని "${titleTe}" పాఠం యొక్క పూర్తి అర్థం మరియు ముఖ్య భావనలను అర్థం చేసుకోవడం.`,
      },
      {
        en: `Read and explain important terms (${kwText}) with simple Telugu & English meanings.`,
        te: `ముఖ్య పదాలకు (${kwText}) సులభమైన తెలుగు మరియు ఇంగ్లీష్ అర్థాలను వివరించడం.`,
      },
      {
        en: `Study the labeled diagram, solve practice exercises, and answer quiz questions confidently.`,
        te: 'చిత్రం/పటం ఆధారంగా అభ్యాసాలు పూర్తి చేసి క్విజ్ ప్రశ్నలకు ధైర్యంగా సమాధానం ఇవ్వడం.',
      },
    ],
    introduction: {
      en: `Welcome to this complete self-contained ${board} study guide for "${chapterTitle}" (${bookGroup || `${levelName} ${subjectName}`}). Read the step-by-step explanation below, study the interactive diagram, practice the activity, and test your understanding right inside this app—no external website or extra book needed.`,
      te: `${board} "${titleTe}" (${bookGroup || `${levelName} ${subjectName}`}) పూర్తి స్వయం-సమృద్ధి అధ్యయన పాఠానికి స్వాగతం. ఏ ఇతర యాప్ లేదా వెబ్‌సైట్ అవసరం లేకుండానే కింది వివరణ, ఇంటరాక్టివ్ పటం, ఉదాహరణలు, కార్యాచరణ మరియు క్విజ్‌ను ఇక్కడే నేర్చుకోండి.`,
    },
    visual: {
      kind: visualKind,
      caption: {
        en: `${subjectName} visual diagram & key concept guide for "${chapterTitle}".`,
        te: `"${titleTe}" కోసం ${subjectName} ఇంటరాక్టివ్ పటం మరియు ముఖ్య భావనల గైడ్.`,
      },
      labels: [chapterTitle, c0.labelEn, c1.labelEn, c2.labelEn],
    },
    steps: [
      {
        heading: { en: `1. Core Idea — ${c0.labelEn}`, te: `1. ముఖ్య భావన — ${c0.labelTe}` },
        body: {
          en: `${chapterTitle} builds directly on "${c0.labelEn}". ${c0.detailEn} Read the title carefully, connect it with what you learned in previous units, and break the topic into small easy parts.`,
          te: `"${titleTe}" పాఠం "${c0.labelTe}" పై ఆధారపడి ఉంటుంది. ${c0.detailTe} ముందుగా పాఠం పేరును జాగ్రత్తగా చదివి చిన్న చిన్న భాగాలుగా విభజించి అర్థం చేసుకోండి.`,
        },
        bullets: [
          { en: `Focus Term(s): ${kwText}`, te: `ముఖ్య పదాలు: ${kwText}` },
          { en: `Board / Level: ${board} · ${levelName}`, te: `బోర్డ్ / తరగతి: ${board} · ${levelName}` },
        ],
      },
      {
        heading: { en: `2. Key Rules & Terms — ${c1.labelEn}`, te: `2. నియమాలు & పదాల అర్థాలు — ${c1.labelTe}` },
        body: {
          en: `${c1.detailEn} While reading "${chapterTitle}", underline every new word, formula, or definition. Write its simple meaning in your own words in both English and Telugu so you remember it permanently.`,
          te: `${c1.detailTe} "${titleTe}" చదువుతున్నప్పుడు కొత్త పదాలు, సూత్రాలు & నిర్వచనాలను గీత గీసి తెలుగు–ఇంగ్లీష్ అర్థాలను మీ సొంత మాటల్లో రాసుకోండి.`,
        },
        bullets: [
          { en: `${c0.labelEn}: ${c0.detailEn}`, te: `${c0.labelTe}: ${c0.detailTe}` },
          { en: `${c1.labelEn}: ${c1.detailEn}`, te: `${c1.labelTe}: ${c1.detailTe}` },
        ],
      },
      {
        heading: { en: '3. Study Diagram & Visual Memory', te: '3. పటం ఆధారిత జ్ఞాపకశక్తి' },
        body: {
          en: `Use the interactive diagram above for "${chapterTitle}". Point to each labeled part aloud, trace how parts connect, and sketch a neat mini copy in your notebook to lock the concept into memory.`,
          te: `పై ఇంటరాక్టివ్ పటాన్ని ఉపయోగించి "${titleTe}" లోని ప్రతి భాగాన్ని బిగ్గరగా చదివి నోట్‌బుక్‌లో చిన్న పటం గీసుకోండి. ఇలా చేయడం వల్ల పరీక్షల్లో వెంటనే గుర్తుకు వస్తుంది.`,
        },
      },
      {
        heading: { en: `4. State Exam Prep — ${c2.labelEn}`, te: `4. పరీక్షా సిద్ధత — ${c2.labelTe}` },
        body: {
          en: `${c2.detailEn} For ${board} exams, write answers in 3 neat steps: (a) Direct Definition / Formula, (b) Labeled Example or Diagram, and (c) One-line Conclusion.`,
          te: `${c2.detailTe} ${board} పరీక్షల్లో సమాధానాలను 3 చక్కని దశల్లో రాయండి: (1) నిర్వచనం/సూత్రం, (2) ఉదాహరణ లేదా పటం, (3) ముగింపు వాక్యం.`,
        },
      },
    ],
    realLifeExamples: [
      {
        en: `Everyday Observation: Spot one place at home, school, or outdoors where ideas from "${chapterTitle}" appear in real life and explain it in two sentences.`,
        te: `నిత్యజీవిత పరిశీలన: ఇల్లు, స్కూల్ లేదా బయట "${titleTe}" భావన కనిపించే ఒక ఉదాహరణను గుర్తించి రెండు వాక్యాల్లో వివరించండి.`,
      },
      {
        en: `Teach-Back Method: Explain "${chapterTitle}" aloud to a parent, sibling, or friend using 3 key points (${c0.labelEn}, ${c1.labelEn}, ${c2.labelEn}).`,
        te: `ఇతరులకు చెప్పడం: తల్లిదండ్రులు లేదా స్నేహితుడికి "${titleTe}" గురించి 3 ముఖ్య పాయింట్లలో వివరించండి.`,
      },
    ],
    activity: {
      title: { en: `One-Page Visual Summary: ${chapterTitle}`, te: `ఒక పేజీ చిత్ర సారాంశం: ${titleTe}` },
      adultSupervisionRequired: false,
      supervisionLabel: 'Independent study activity',
      materials: ['Notebook sheet', 'Pencil / Sketch pens', 'Ruler'],
      howToIntroduce: {
        en: `Write "${chapterTitle}" in the center of a blank page and draw 4 branches: Meaning, Diagram, Example, and Formula/Tip.`,
        te: `ఖాళీ పేజీ మధ్యలో "${titleTe}" రాసి 4 శాఖలు గీయండి: అర్థం, పటం, ఉదాహరణ, సూత్రం/టిప్.`,
      },
      childParticipation: {
        en: 'Fill each branch with short bilingual points and one neat sketch, then tick this activity complete.',
        te: 'ప్రతి శాఖలో చిన్న తెలుగు–ఇంగ్లీష్ పాయింట్లు మరియు ఒక చక్కని చిత్రం గీసి పూర్తి చేయండి.',
      },
      whatChildLearns: {
        en: 'Visual mind-mapping turns full chapters into fast 2-minute exam revision sheets.',
        te: 'మైండ్ మ్యాపింగ్ ద్వారా పూర్తి పాఠాన్ని పరీక్షలకు ముందు 2 నిమిషాల్లో రివైజ్ చేయవచ్చు.',
      },
      parentGuidance: {
        en: 'Ask the child one "Why?" and one "Give an example!" question after they finish.',
        te: 'పూర్తయ్యాక "ఎందుకు?" మరియు "ఒక ఉదాహరణ చెప్పు!" అనే రెండు ప్రశ్నలు అడగండి.',
      },
    },
    thinkPrompt: {
      en: `If you had to teach "${chapterTitle}" to a younger student in just 60 seconds, which diagram and which real-life example would you show first? Why?`,
      te: `మీకంటే చిన్న తరగతి విద్యార్థికి "${titleTe}" పాఠాన్ని కేవలం 1 నిమిషంలో చెప్పాలంటే ఏ పటం & ఏ ఉదాహరణ మొదట చూపిస్తారు? ఎందుకు?`,
    },
    fillBlanks: [
      {
        id: `${cacheKey}-fb1`,
        sentence: {
          en: `In ${subjectName}, a key concept for "${chapterTitle}" is ___.`,
          te: `${subjectName} లో "${titleTe}" కు సంబంధించిన ముఖ్య భావన ___.`,
        },
        answer: c0.labelEn,
      },
      {
        id: `${cacheKey}-fb2`,
        sentence: {
          en: `This chapter belongs to the ___ state curriculum syllabus.`,
          te: `ఈ పాఠం ___ రాష్ట్ర సిలబస్‌కు చెందినది.`,
        },
        answer: board,
      },
    ],
    matchPairs: [
      { id: `${cacheKey}-mp1`, left: c0.labelEn, right: c0.labelTe },
      { id: `${cacheKey}-mp2`, left: c1.labelEn, right: c1.labelTe },
      { id: `${cacheKey}-mp3`, left: c2.labelEn, right: c2.labelTe },
      { id: `${cacheKey}-mp4`, left: chapterTitle, right: `${levelName} · ${subjectName}` },
    ],
    writtenQuestions: [
      {
        id: `${cacheKey}-wq1`,
        type: 'short',
        question: {
          en: `Write two main points you learned from "${chapterTitle}" in ${subjectName}.`,
          te: `${subjectName} లోని "${titleTe}" నుండి మీరు నేర్చుకున్న రెండు ముఖ్య అంశాలు రాయండి.`,
        },
        sampleAnswer: {
          en: `1) ${c0.labelEn}: ${c0.detailEn} 2) ${c1.labelEn}: ${c1.detailEn}`,
          te: `1) ${c0.labelTe}: ${c0.detailTe} 2) ${c1.labelTe}: ${c1.detailTe}`,
        },
      },
      {
        id: `${cacheKey}-wq2`,
        type: 'long',
        question: {
          en: `Explain "${chapterTitle}" with one real-life example and describe how to revise it for exams.`,
          te: `"${titleTe}" ను ఒక నిత్యజీవిత ఉదాహరణతో వివరించి, పరీక్షలకు ఎలా చదవాలో రాయండి.`,
        },
        sampleAnswer: {
          en: `Start with the definition of ${c0.labelEn}, review ${c1.labelEn}, draw the labeled diagram, and practice answering short & MCQ questions using ${c2.labelEn}.`,
          te: `${c0.labelTe} నిర్వచనంతో మొదలుపెట్టి, ${c1.labelTe} చదివి, పటం గీసి, ${c2.labelTe} ద్వారా ప్రశ్నలను సాధన చేయండి.`,
        },
      },
    ],
    quiz: [
      {
        id: `${cacheKey}-q1`,
        question: {
          en: `Which concept group is most closely linked to "${chapterTitle}"?`,
          te: `"${titleTe}" పాఠానికి అత్యంత దగ్గరగా ఉండే ముఖ్య భావన ఏది?`,
        },
        options: [
          { en: c0.labelEn, te: c0.labelTe },
          { en: 'Random guessing without notes', te: 'నోట్స్ లేకుండా ఊహించడం' },
          { en: 'Skipping diagrams completely', te: 'పటాలను వదిలివేయడం' },
          { en: 'Ignoring definitions', te: 'నిర్వచనాలను చదవకపోవడం' },
        ],
        correctIndex: 0,
        explanation: {
          en: `"${c0.labelEn}" is the core anchor for understanding ${subjectName} chapters cleanly.`,
          te: `${subjectName} పాఠాలను స్పష్టంగా అర్థం చేసుకోవడానికి "${c0.labelTe}" ముఖ్య ఆధారం.`,
        },
      },
      {
        id: `${cacheKey}-q2`,
        question: {
          en: `What is the best 3-step structure for writing ${board} exam answers?`,
          te: `${board} పరీక్షల్లో సమాధానాలు రాయడానికి ఉత్తమ 3-దశల విధానం ఏది?`,
        },
        options: [
          { en: 'Single word only', te: 'ఒక్క పదం మాత్రమే రాయడం' },
          { en: 'Definition + Example/Diagram + Conclusion', te: 'నిర్వచనం + ఉదాహరణ/పటం + ముగింపు' },
          { en: 'Leave blank lines', te: 'ఖాళీగా వదిలేయడం' },
          { en: 'Copy only the title', te: 'పాఠం పేరు మాత్రమే రాయడం' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Clear definition, labeled example/diagram, and a crisp conclusion earn full marks.',
          te: 'నిర్వచనం, ఉదాహరణ/పటం మరియు ముగింపు వాక్యం రాస్తే పూర్తి మార్కులు వస్తాయి.',
        },
      },
      {
        id: `${cacheKey}-q3`,
        question: {
          en: `Which habit helps you remember "${chapterTitle}" permanently?`,
          te: `"${titleTe}" పాఠం ఎప్పుడూ గుర్తుండాలంటే ఏ అలవాటు ఉత్తమం?`,
        },
        options: [
          { en: 'Reading once without thinking', te: 'ఆలోచించకుండా ఒకసారి చదవడం' },
          { en: 'Drawing a neat diagram & explaining aloud', te: 'పటం గీసి బిగ్గరగా వివరించడం' },
          { en: 'Memorizing blindly before the test', te: 'పరీక్షకు ముందే బట్టీ పట్టడం' },
          { en: 'Skipping practice questions', te: 'అభ్యాస ప్రశ్నలను వదిలేయడం' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Visual sketching plus explaining in your own words strengthens long-term memory.',
          te: 'పటం గీసి సొంత మాటల్లో వివరించడం వల్ల దీర్ఘకాలిక జ్ఞాపకశక్తి పెరుగుతుంది.',
        },
      },
      {
        id: `${cacheKey}-q4`,
        question: {
          en: `Which key rule belongs to ${subjectName} revision?`,
          te: `${subjectName} రివిజన్‌కు చెందిన ముఖ్య నియమం ఏది?`,
        },
        options: [
          { en: c1.labelEn, te: c1.labelTe },
          { en: 'Never check units or meanings', te: 'అర్థాలు & యూనిట్లు చూడకపోవడం' },
          { en: 'Study only one chapter per year', te: 'సంవత్సరానికి ఒక్క పాఠమే చదవడం' },
          { en: 'Avoid writing answers', te: 'సమాధానాలు రాయకుండా ఉండటం' },
        ],
        correctIndex: 0,
        explanation: {
          en: `${c1.labelEn}: ${c1.detailEn}`,
          te: `${c1.labelTe}: ${c1.detailTe}`,
        },
      },
    ],
    revisionNotes: [
      { en: `${c0.labelEn}: ${c0.detailEn}`, te: `${c0.labelTe}: ${c0.detailTe}` },
      { en: `${c1.labelEn}: ${c1.detailEn}`, te: `${c1.labelTe}: ${c1.detailTe}` },
      { en: `${c2.labelEn}: ${c2.detailEn}`, te: `${c2.labelTe}: ${c2.detailTe}` },
    ],
  };

  return {
    id: cacheKey,
    title: chapterTitle,
    titleTe,
    durationMinutes: 20,
    contentStatus: 'complete',
    syllabusSource: 'Core Curriculum',
    difficulty:
      levelName.includes('9') || levelName.includes('10')
        ? 'Advanced'
        : levelName.includes('6') || levelName.includes('7') || levelName.includes('8')
          ? 'Intermediate'
          : 'Beginner',
    printableType: 'lesson',
    summary: lesson.introduction,
    lesson,
  };
}
