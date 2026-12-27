import type { AcademyLevel, SubjectOrCourse, Topic } from './types.ts';

const montLessonSpecs: Record<string, { intro: { en: string; te: string }; steps: Array<{ heading: { en: string; te: string }; body: { en: string; te: string } }>; example: { en: string; te: string }; activity: { en: string; te: string }; learn: { en: string; te: string }; prompt: { en: string; te: string }; answer: { en: string; te: string }; quiz: { en: string; te: string }; options: Array<{ en: string; te: string }>; correct: number }> = {
  'ml-t2': {
    intro: { en: 'Picture-word matching connects a clear image with its spoken and written name. Begin with familiar objects and say the word slowly before inviting the learner to find the matching card.', te: 'బొమ్మ-పదం జతపరచడం స్పష్టమైన చిత్రాన్ని దాని పలికే, రాసే పేరుతో కలుపుతుంది. పరిచయమైన వస్తువులతో ప్రారంభించి, సరైన కార్డు వెతకముందు పదాన్ని నెమ్మదిగా పలకండి.' },
    steps: [{ heading: { en: '1. Observe the picture', te: '1. బొమ్మను గమనించండి' }, body: { en: 'Choose one clear picture card. Name the object and invite the child to look at its important features.', te: 'ఒక స్పష్టమైన బొమ్మ కార్డు ఎంచుకోండి. వస్తువు పేరు చెప్పి దాని ముఖ్య లక్షణాలను గమనించమని పిల్లలను ఆహ్వానించండి.' } }, { heading: { en: '2. Hear and say the word', te: '2. పదం వినండి, పలకండి' }, body: { en: 'Say the word clearly, listen to its beginning sound and repeat it together without rushing.', te: 'పదాన్ని స్పష్టంగా పలికి, మొదటి ధ్వనిని వినండి; తొందరపడకుండా కలిసి మళ్లీ పలకండి.' } }, { heading: { en: '3. Match the label', te: '3. పద కార్డును జతపరచండి' }, body: { en: 'Offer two or three word labels. Let the learner choose the matching label and explain the clue used.', te: 'రెండు లేదా మూడు పద కార్డులు ఇవ్వండి. సరైన కార్డును ఎంచుకుని ఏ సూచన ఆధారంగా ఎంచుకున్నారో చెప్పనివ్వండి.' } }],
    example: { en: 'Match a picture of a mango with the printed word “mango”.', te: 'మామిడి పండు బొమ్మను “మామిడి” అనే పదంతో జతపరచండి.' },
    activity: { en: 'Prepare three familiar picture cards and three matching word cards. Match them on a table.', te: 'మూడు పరిచయమైన బొమ్మ కార్డులు, వాటికి సరిపోయే మూడు పద కార్డులు సిద్ధం చేసి బల్లపై జతపరచండి.' },
    learn: { en: 'The learner practises vocabulary, visual discrimination and early reading.', te: 'పిల్లలు పదజాలం, దృశ్య భేద గుర్తింపు, ప్రారంభ పఠనాన్ని అభ్యసిస్తారు.' },
    prompt: { en: 'What sound do you hear at the beginning of the word?', te: 'ఆ పదం ప్రారంభంలో ఏ ధ్వని వినిపిస్తోంది?' },
    answer: { en: 'The first sound is the opening sound heard when the word is spoken.', te: 'పదాన్ని పలికినప్పుడు మొదట వినిపించే ధ్వనినే మొదటి ధ్వని అంటారు.' },
    quiz: { en: 'What should be matched to a picture card?', te: 'బొమ్మ కార్డుకు దేనిని జతపరచాలి?' },
    options: [{ en: 'Its correct word label', te: 'దానికి సరైన పద కార్డు' }, { en: 'An unrelated number', te: 'సంబంధం లేని సంఖ్య' }, { en: 'A random colour', te: 'యాదృచ్ఛిక రంగు' }, { en: 'An empty card', te: 'ఖాళీ కార్డు' }], correct: 0,
  },
  'mm-t2': {
    intro: { en: 'Sorting and pattern work help children notice attributes such as colour, shape, size and quantity. Begin with a small number of objects and invite the learner to explain the rule.', te: 'వర్గీకరణ, నమూనా అభ్యాసం ద్వారా రంగు, ఆకారం, పరిమాణం, సంఖ్య వంటి లక్షణాలను పిల్లలు గమనిస్తారు. కొద్దిపాటి వస్తువులతో ప్రారంభించి వర్గీకరణ నియమాన్ని వివరించమని అడగండి.' },
    steps: [{ heading: { en: '1. Sort by one attribute', te: '1. ఒక లక్షణం ఆధారంగా వర్గీకరించండి' }, body: { en: 'Group picture cards by colour or shape first. Keep the rule simple and consistent.', te: 'ముందుగా బొమ్మ కార్డులను రంగు లేదా ఆకారం ఆధారంగా వర్గీకరించండి. నియమం సరళంగా, స్థిరంగా ఉండాలి.' } }, { heading: { en: '2. Continue a pattern', te: '2. నమూనాను కొనసాగించండి' }, body: { en: 'Show a repeating sequence such as circle, square, circle, square. Ask what comes next and why.', te: 'వృత్తం, చతురస్రం, వృత్తం, చతురస్రం వంటి పునరావృత క్రమాన్ని చూపండి. తర్వాత ఏది వస్తుందో, ఎందుకో అడగండి.' } }, { heading: { en: '3. Introduce addition stories', te: '3. కూడిక కథలను పరిచయం చేయండి' }, body: { en: 'Use drawings or counters to show joining two small groups. Count all items to find the total; do not rush to memorise symbols.', te: 'రెండు చిన్న సమూహాలను కలపడానికి చిత్రాలు లేదా కౌంటర్లు వాడండి. మొత్తం తెలుసుకోవడానికి అన్నింటినీ లెక్కించండి; గుర్తులను కంఠస్థం చేయడానికి తొందరపడకండి.' } }],
    example: { en: 'Two red circles and one blue circle make three circles altogether.', te: 'రెండు ఎరుపు వృత్తాలు, ఒక నీలం వృత్తం కలిపితే మొత్తం మూడు వృత్తాలు.' },
    activity: { en: 'Sort paper shapes, continue a two-shape pattern and draw a picture showing 2 objects plus 1 object.', te: 'కాగితపు ఆకారాలను వర్గీకరించి, రెండు ఆకారాల నమూనాను కొనసాగించి, 2 వస్తువులు + 1 వస్తువు చూపే చిత్రం గీయండి.' },
    learn: { en: 'The learner practises classification, pattern prediction and the meaning of addition as joining.', te: 'వర్గీకరణ, నమూనా అంచనా, కూడిక అంటే కలపడం అనే భావన అభ్యసిస్తారు.' },
    prompt: { en: 'How did you decide which shape comes next in the pattern?', te: 'నమూనాలో తర్వాత ఏ ఆకారం రావాలో ఎలా నిర్ణయించారు?' },
    answer: { en: 'Look for the repeating order and continue the same rule.', te: 'పునరావృతమయ్యే క్రమాన్ని గమనించి అదే నియమాన్ని కొనసాగించాలి.' },
    quiz: { en: 'What does addition mean in a simple picture story?', te: 'సరళమైన చిత్ర కథలో కూడిక అంటే ఏమిటి?' },
    options: [{ en: 'Joining groups', te: 'సమూహాలను కలపడం' }, { en: 'Hiding objects', te: 'వస్తువులను దాచడం' }, { en: 'Changing colours', te: 'రంగులు మార్చడం' }, { en: 'Removing labels', te: 'పేర్లు తొలగించడం' }], correct: 0,
  },
  'ms-t2': {
    intro: { en: 'Montessori sensorial activities invite careful observation of size, order and sound. Use safe, lightweight classroom materials and let the child compare one quality at a time.', te: 'మాంటెస్సోరి ఇంద్రియ కార్యకలాపాలు పరిమాణం, క్రమం, ధ్వనిని జాగ్రత్తగా గమనించడానికి సహాయపడతాయి. సురక్షితమైన తేలికపాటి తరగతి గది వస్తువులు వాడి, ఒక్కో లక్షణాన్ని పోల్చనివ్వండి.' },
    steps: [{ heading: { en: '1. Grade by size', te: '1. పరిమాణం ప్రకారం క్రమపరచండి' }, body: { en: 'Arrange picture blocks from largest to smallest. Notice how each step changes gradually.', te: 'బొమ్మ బ్లాక్‌లను పెద్దది నుంచి చిన్నదిగా అమర్చండి. ప్రతి దశలో పరిమాణం ఎలా క్రమంగా మారుతుందో గమనించండి.' } }, { heading: { en: '2. Listen carefully', te: '2. జాగ్రత్తగా వినండి' }, body: { en: 'Use teacher-approved sound cards or recordings at a comfortable volume. Compare whether sounds are the same or different.', te: 'ఉపాధ్యాయుడు ఆమోదించిన ధ్వని కార్డులు లేదా రికార్డింగులను తగిన శబ్ద స్థాయిలో వినండి. ధ్వనులు ఒకేలా ఉన్నాయా, వేరుగా ఉన్నాయా పోల్చండి.' } }, { heading: { en: '3. Describe the order', te: '3. క్రమాన్ని వివరించండి' }, body: { en: 'Use words such as large, larger, largest, soft and loud. Encourage the child to explain the comparison.', te: 'పెద్ద, ఇంకా పెద్ద, అతి పెద్ద, మృదువైన, గట్టిగా వంటి పదాలు వాడండి. పోలికను వివరించమని ప్రోత్సహించండి.' } }],
    example: { en: 'Arrange three drawn cubes from small to medium to large.', te: 'చిన్నది, మధ్యస్థం, పెద్దది అనే క్రమంలో మూడు గీసిన ఘనాలను అమర్చండి.' },
    activity: { en: 'Use printed size cards and sound-symbol cards; match pairs and arrange the size cards in order.', te: 'ముద్రించిన పరిమాణ కార్డులు, ధ్వని-చిహ్న కార్డులు వాడి జతపరచి, పరిమాణ కార్డులను క్రమంలో అమర్చండి.' },
    learn: { en: 'The learner develops visual discrimination, sequencing and careful listening.', te: 'దృశ్య భేద గుర్తింపు, క్రమపరచడం, శ్రద్ధగా వినడం అభివృద్ధి చెందుతాయి.' },
    prompt: { en: 'Which feature helped you put the objects in order?', te: 'వస్తువులను క్రమంలో పెట్టడానికి ఏ లక్షణం సహాయపడింది?' },
    answer: { en: 'The size or the selected sound feature provided the clue.', te: 'పరిమాణం లేదా ఎంచుకున్న ధ్వని లక్షణం సూచన ఇచ్చింది.' },
    quiz: { en: 'What does grading mean in a size activity?', te: 'పరిమాణ కార్యకలాపంలో క్రమపరచడం అంటే ఏమిటి?' },
    options: [{ en: 'Arranging from one size to another in order', te: 'పరిమాణాలను ఒక క్రమంలో అమర్చడం' }, { en: 'Mixing all cards randomly', te: 'కార్డులను యాదృచ్ఛికంగా కలపడం' }, { en: 'Covering the pictures', te: 'బొమ్మలను కప్పడం' }, { en: 'Counting sounds as colours', te: 'ధ్వనులను రంగులుగా లెక్కించడం' }], correct: 0,
  },
  'mp-t2': {
    intro: { en: 'Practical-life activities build independence through simple, orderly routines. Folding and sorting are introduced slowly with light, clean materials and a clear workspace.', te: 'ప్రాక్టికల్ లైఫ్ కార్యకలాపాలు సరళమైన, క్రమబద్ధమైన అలవాట్ల ద్వారా స్వతంత్రతను పెంచుతాయి. తేలికపాటి శుభ్రమైన వస్తువులు, స్పష్టమైన పని ప్రదేశంతో మడత, సర్దడం నేర్పాలి.' },
    steps: [{ heading: { en: '1. Prepare the space', te: '1. ప్రదేశాన్ని సిద్ధం చేయండి' }, body: { en: 'Choose a clean, low table and a small clean cloth. Demonstrate slowly without rushing.', te: 'శుభ్రమైన తక్కువ ఎత్తు బల్ల, చిన్న శుభ్రమైన గుడ్డ ఎంచుకోండి. తొందరపడకుండా నెమ్మదిగా చూపండి.' } }, { heading: { en: '2. Fold in sequence', te: '2. క్రమంగా మడవండి' }, body: { en: 'Smooth the cloth, bring one side to the middle, then the other side, and fold once more if appropriate. Adapt the steps to the cloth size.', te: 'గుడ్డను సరిచేసి, ఒక వైపును మధ్యకు, తర్వాత మరో వైపును మడవండి; అవసరమైతే మరోసారి మడవండి. గుడ్డ పరిమాణానికి అనుగుణంగా దశలు మార్చండి.' } }, { heading: { en: '3. Sort and return', te: '3. వర్గీకరించి తిరిగి ఉంచండి' }, body: { en: 'Place folded items in a labelled basket. Keep clean items separate from used laundry and wash hands after handling soiled cloth.', te: 'మడిచిన వస్తువులను పేరున్న బుట్టలో ఉంచండి. శుభ్రమైన వస్తువులను వాడిన బట్టల నుంచి వేరుగా ఉంచి, మురికి బట్టలు తాకిన తర్వాత చేతులు కడగాలి.' } }],
    example: { en: 'Fold a clean napkin and place it in the correct labelled basket.', te: 'శుభ్రమైన న్యాప్‌కిన్‌ను మడిచి సరైన పేరు ఉన్న బుట్టలో ఉంచండి.' },
    activity: { en: 'Practise folding a clean paper square first, then sort printed clothing pictures into labelled groups.', te: 'ముందుగా శుభ్రమైన కాగితపు చతురస్రాన్ని మడిచి, తర్వాత దుస్తుల చిత్రాలను పేరున్న సమూహాలుగా వర్గీకరించండి.' },
    learn: { en: 'The learner practises sequence, coordination, order and responsibility for shared materials.', te: 'క్రమం, సమన్వయం, శుభ్రత, సామూహిక వస్తువుల బాధ్యత అభ్యసిస్తారు.' },
    prompt: { en: 'Why should clean and used clothes be stored separately?', te: 'శుభ్రమైన, వాడిన బట్టలను వేరుగా ఎందుకు ఉంచాలి?' },
    answer: { en: 'Separating them helps keep clean items hygienic.', te: 'వేరుగా ఉంచడం వల్ల శుభ్రమైన వస్తువులు పరిశుభ్రంగా ఉంటాయి.' },
    quiz: { en: 'What should be used for a folding activity?', te: 'మడత కార్యకలాపానికి ఏది వాడాలి?' },
    options: [{ en: 'A clean, light cloth or paper', te: 'శుభ్రమైన తేలికపాటి గుడ్డ లేదా కాగితం' }, { en: 'A sharp tool', te: 'పదునైన పరికరం' }, { en: 'A hot iron', te: 'వేడి ఇస్త్రీ' }, { en: 'A chemical cleaner', te: 'రసాయన శుభ్రపరిచే ద్రావకం' }], correct: 0,
  },
  'mc-t2': {
    intro: { en: 'Culture and nature cards help children connect animals, birds, places and community roles with the world around them. Use accurate pictures and respectful language.', te: 'సంస్కృతి, ప్రకృతి కార్డులు జంతువులు, పక్షులు, ప్రదేశాలు, సమాజంలోని పాత్రలను పరిసర ప్రపంచంతో అనుసంధానిస్తాయి. సరైన చిత్రాలు, గౌరవప్రదమైన భాష వాడండి.' },
    steps: [{ heading: { en: '1. Animals and birds', te: '1. జంతువులు, పక్షులు' }, body: { en: 'Match each animal or bird to its name and broad habitat. Explain that living things need food, water and suitable shelter.', te: 'ప్రతి జంతువు లేదా పక్షిని దాని పేరుతో, సాధారణ నివాస ప్రాంతంతో జతపరచండి. జీవులకు ఆహారం, నీరు, తగిన ఆశ్రయం అవసరమని వివరించండి.' } }, { heading: { en: '2. Continents and places', te: '2. ఖండాలు, ప్రదేశాలు' }, body: { en: 'Introduce the seven continent names using a child-friendly map. Explain that a continent contains many countries and communities.', te: 'పిల్లలకు అనుకూలమైన మ్యాప్‌తో ఏడు ఖండాల పేర్లు పరిచయం చేయండి. ఒక ఖండంలో అనేక దేశాలు, సమాజాలు ఉంటాయని వివరించండి.' } }, { heading: { en: '3. Community helpers', te: '3. సమాజ సహాయకులు' }, body: { en: 'Discuss how teachers, health workers, farmers, sanitation workers and many others contribute. Respect every job and avoid stereotypes about who can do it.', te: 'ఉపాధ్యాయులు, ఆరోగ్య సిబ్బంది, రైతులు, పారిశుద్ధ్య కార్మికులు తదితరులు ఎలా సేవలందిస్తారో చర్చించండి. ప్రతి పనిని గౌరవించండి; ఎవరు చేయగలరనే మూస అభిప్రాయాలు వద్దు.' } }],
    example: { en: 'A veterinarian helps care for animals; a farmer grows food.', te: 'పశువైద్యుడు జంతువుల సంరక్షణలో సహాయపడతారు; రైతు ఆహారం పండిస్తారు.' },
    activity: { en: 'Sort picture cards into animals, birds, continents and community helpers, then name one contribution from each group.', te: 'బొమ్మ కార్డులను జంతువులు, పక్షులు, ఖండాలు, సమాజ సహాయకులుగా వర్గీకరించి ప్రతి సమూహం నుంచి ఒక ఉపయోగం చెప్పండి.' },
    learn: { en: 'The learner builds vocabulary, world awareness and respect for living things and people.', te: 'పదజాలం, ప్రపంచ అవగాహన, జీవులు మరియు వ్యక్తుల పట్ల గౌరవం పెరుగుతాయి.' },
    prompt: { en: 'How do different community helpers make daily life better?', te: 'వేర్వేరు సమాజ సహాయకులు రోజువారీ జీవితాన్ని ఎలా మెరుగుపరుస్తారు?' },
    answer: { en: 'They provide useful services such as education, health, food and clean surroundings.', te: 'వారు విద్య, ఆరోగ్యం, ఆహారం, పరిశుభ్రమైన పరిసరాలు వంటి సేవలు అందిస్తారు.' },
    quiz: { en: 'How many continents are commonly taught in the seven-continent model?', te: 'ఏడు ఖండాల నమూనాలో సాధారణంగా ఎన్ని ఖండాలు బోధిస్తారు?' },
    options: [{ en: 'Seven', te: 'ఏడు' }, { en: 'Three', te: 'మూడు' }, { en: 'Five', te: 'ఐదు' }, { en: 'Ten', te: 'పది' }], correct: 0,
  },
};

function montPending(id: string, title: string, titleTe: string, difficulty: 'Beginner' | 'Intermediate' = 'Beginner'): Topic {
  const spec = montLessonSpecs[id];
  if (!spec) {
    return {
      id, title, titleTe, durationMinutes: 15, contentStatus: 'syllabus',
      syllabusSource: 'Core Curriculum', difficulty, printableType: 'montessori_card',
      summary: {
        en: 'Topic is listed in the Montessori roadmap; a reviewed full activity lesson is still to be authored.',
        te: 'ఈ అంశం మాంటెస్సోరి ప్రణాళికలో ఉంది; సమీక్షించిన పూర్తి కార్యాచరణ పాఠం ఇంకా తయారు చేయాలి.',
      },
    };
  }
  return {
    id, title, titleTe, durationMinutes: 15, contentStatus: 'complete',
    syllabusSource: 'Core Curriculum', difficulty, printableType: 'montessori_card',
    summary: { en: 'Bilingual Montessori activity with a guided sequence, examples and review.', te: 'మార్గదర్శక దశలు, ఉదాహరణలు, పునశ్చరణతో కూడిన ద్విభాషా మాంటెస్సోరి కార్యాచరణ.' },
    lesson: {
      objectives: [{ en: 'Practise observation, language and independent thinking.', te: 'పరిశీలన, భాష, స్వతంత్ర ఆలోచనను అభ్యసించడం.' }],
      introduction: spec.intro,
      visual: { kind: 'image-montessori', caption: { en: 'Observe, match, sort and explain using simple learning cards.', te: 'సరళమైన అభ్యాస కార్డులతో గమనించండి, జతపరచండి, వర్గీకరించండి, వివరించండి.' }, labels: ['Observe', 'Match', 'Sort', 'Explain'] },
      steps: spec.steps,
      realLifeExamples: [spec.example],
      activity: { title: { en: 'Guided Montessori card activity', te: 'మార్గదర్శక మాంటెస్సోరి కార్డు కార్యాచరణ' }, adultSupervisionRequired: true, supervisionLabel: 'Parent or teacher guidance', materials: ['Printed picture cards', 'Paper', 'Pencil'], howToIntroduce: { en: 'Present a small set of cards slowly and demonstrate one example.', te: 'కొన్ని కార్డులను నెమ్మదిగా చూపించి ఒక ఉదాహరణ చేయండి.' }, childParticipation: spec.activity, whatChildLearns: spec.learn, parentGuidance: { en: 'Follow the child’s pace, invite explanation and stop when the learner becomes tired.', te: 'పిల్లల వేగానికి అనుగుణంగా సాగి, వివరించమని ప్రోత్సహించి, అలసినప్పుడు ఆపండి.' } },
      thinkPrompt: spec.prompt,
      fillBlanks: [{ id: id + '-f1', sentence: { en: 'Learning begins with careful ______.', te: 'శ్రద్ధగా ______ చేయడంతో అభ్యాసం మొదలవుతుంది.' }, answer: 'observation' }],
      matchPairs: [{ id: id + '-m1', left: 'Observe', right: 'Look carefully' }, { id: id + '-m2', left: 'Sort', right: 'Group by a rule' }],
      writtenQuestions: [{ id: id + '-w1', type: 'short', question: spec.prompt, sampleAnswer: spec.answer }],
      quiz: [{ id: id + '-q1', question: spec.quiz, options: spec.options, correctIndex: spec.correct, explanation: spec.answer }],
      revisionNotes: [spec.learn, spec.answer],
      safetyNote: { en: 'Use clean, age-appropriate cards and materials. Small objects must be kept away from very young children; supervise all activities.', te: 'శుభ్రమైన, వయస్సుకు తగిన కార్డులు, వస్తువులనే వాడండి. చిన్న వస్తువులను చిన్న పిల్లలకు దూరంగా ఉంచి అన్ని కార్యక్రమాలను పర్యవేక్షించండి.' },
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
