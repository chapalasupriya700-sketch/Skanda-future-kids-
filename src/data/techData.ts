import type { AcademyLevel, SubjectOrCourse, Topic } from './types.ts';

function techPending(
  id: string,
  title: string,
  titleTe: string,
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced',
): Topic {
  return {
    id,
    title,
    titleTe,
    durationMinutes: 25,
    contentStatus: 'syllabus',
    syllabusSource: 'Supplementary Enrichment',
    difficulty,
    printableType: 'diagram',
    summary: {
      en: `Full syllabus module registered under ${difficulty} level. Ask the AI Teacher to walk through safe examples and build mini quizzes right now.`,
      te: `${difficulty} స్థాయి సిలబస్ అంశం. సురక్షిత ఉదాహరణలు మరియు ప్రశ్నల కోసం AI టీచర్‌ను అడగవచ్చు.`,
    },
  };
}

const roboticsCourse: SubjectOrCourse = {
  id: 'tech-robotics',
  name: 'A. Robotics',
  nameTe: 'రోబోటిక్స్',
  shortDesc: 'Sensors, motors, controllers, movement logic, automation, and safe simulations.',
  shortDescTe: 'సెన్సార్లు, మోటార్లు, కంట్రోలర్లు, కదలిక మరియు ఆటోమేషన్.',
  levelTag: 'Beginner → Advanced',
  modelExamTitle: 'Robotics Foundations Certificate Assessment',
  chapters: [
    {
      id: 'rob-u1',
      unitNumber: 1,
      title: 'How Robots Sense, Think & Act',
      titleTe: 'రోబోలు ఎలా గ్రహిస్తాయి, ఆలోచిస్తాయి, పనిచేస్తాయి',
      topics: [
        {
          id: 'rob-t1',
          title: 'Robot Anatomy: Sensors, Controller & Actuators',
          titleTe: 'రోబో నిర్మాణం: సెన్సార్లు, కంట్రోలర్ మరియు మోటార్లు',
          durationMinutes: 30,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'diagram',
          lesson: {
            objectives: [
              { en: 'Compare robot sensors, controller, and motors to human senses, brain, and muscles.', te: 'రోబో సెన్సార్లు, కంట్రోలర్, మోటార్లను మానవ ఇంద్రియాలు, మెదడు, కండరాలతో పోల్చడం.' },
              { en: 'Understand the Sense → Think → Act automation loop.', te: 'గ్రహించడం → ఆలోచించడం → పనిచేయడం అనే లూప్‌ను అర్థం చేసుకోవడం.' },
            ],
            introduction: {
              en: 'A robot is a smart helper machine that can sense the world around it, make a simple programmed decision, and move carefully to finish a job.',
              te: 'రోబో అంటే తన చుట్టూ ఉన్న పరిసరాలను గ్రహించి, ప్రోగ్రామ్ ప్రకారం ఆలోచించి, పనిచేసే తెలివైన యంత్రం.',
            },
            visual: {
              kind: 'svg-robot-anatomy',
              caption: { en: 'Interactive Robot Logic Stage: Adjust obstacle distance to watch the Ultrasonic Sensor → Controller → Motor loop react safely!', te: 'ఇంటరాక్టివ్ రోబో లూప్: అడ్డంకి దూరాన్ని మార్చి సెన్సార్, కంట్రోలర్, మోటార్ ప్రతిస్పందన చూడండి.' },
            },
            steps: [
              { heading: { en: '1. Sensors (Input / "Eyes & Ears")', te: '1. సెన్సార్లు (ఇంద్రియాలు)' }, body: { en: 'Ultrasonic sensors measure distance using silent sound echoes. Light sensors follow dark tape lines on the floor.', te: 'అల్ట్రాసోనిక్ సెన్సార్లు దూరాన్ని కొలుస్తాయి. లైట్ సెన్సార్లు నేలపై ఉన్న గీతను గుర్తిస్తాయి.' } },
              { heading: { en: '2. Controller (Processing / "Brain")', te: '2. కంట్రోలర్ (మెదడు)' }, body: { en: 'A tiny microcontroller board checks your rules: "IF wall is closer than 15 cm, STOP and turn right!"', te: 'మైక్రోకంట్రోలర్ నియమాలను తనిఖీ చేస్తుంది: "గోడ 15 సెం.మీ దగ్గరగా ఉంటే ఆగి కుడివైపు తిరుగు!"' } },
              { heading: { en: '3. Motors & Actuators (Output / "Muscles")', te: '3. మోటార్లు (కండరాలు)' }, body: { en: 'Battery-powered DC motors spin wheels, and servo motors turn robotic arms smoothly.', te: 'బ్యాటరీ మోటార్లు చక్రాలను తిప్పుతాయి; సర్వో మోటార్లు చేతులను కదుపుతాయి.' } },
            ],
            realLifeExamples: [
              { en: 'Automatic sliding mall doors use motion sensors to open gently for you.', te: 'మాల్‌లోని ఆటోమేటిక్ తలుపులు మోషన్ సెన్సార్లతో తెరుచుకుంటాయి.' },
              { en: 'Mars rovers roll safely across rocky terrain using cameras and programmed commands.', te: 'మార్స్ రోవర్లు కెమెరాలు, ప్రోగ్రామింగ్‌తో రాతి నేలపై తిరుగుతాయి.' },
            ],
            activity: {
              title: { en: 'Blindfold Obstacle-Bot Roleplay (Safe Floor Game)', te: 'రోబో మరియు కమాండర్ గేమ్' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Independent safe game',
              materials: ['Soft floor cushions', 'Masking tape path'],
              howToIntroduce: { en: 'One child plays the "Robot" (only obeys exact instructions); the other plays the "Programmer".', te: 'ఒకరు "రోబో", మరొకరు "ప్రోగ్రామర్"గా ఆడతారు.' },
              childParticipation: { en: 'Guide the Robot safely around cushions using only: FORWARD 2 steps, TURN LEFT, TURN RIGHT, STOP.', te: 'ముందుకు 2 అడుగులు, ఎడమవైపు తిరుగు, కుడివైపు తిరుగు, ఆగు అనే ఆదేశాలతో నడిపించండి.' },
              whatChildLearns: { en: 'Algorithms must be crystal clear, exact, and follow step-by-step order.', te: 'రోబోకు స్పష్టమైన, వరుస క్రమ ఆదేశాలు అవసరమని తెలుసుకుంటారు.' },
              parentGuidance: { en: 'Keep the play space clear of sharp corners or stairs.', te: 'ఆడే చోట పదునైన వస్తువులు, మెట్లు లేకుండా చూసుకోండి.' },
            },
            thinkPrompt: { en: 'If a robot vacuum only had wheels and no bump or distance sensor, what would happen inside a room?', te: 'రోబో వ్యాక్యూమ్‌కు చక్రాలు ఉండి సెన్సార్లు లేకపోతే గదిలో ఏమి జరుగుతుంది?' },
            fillBlanks: [
              { id: 'rob-f1', sentence: { en: 'A robot uses ___ to detect obstacles ahead.', te: 'అడ్డంకులను గుర్తించడానికి రోబో ___ ను వాడుతుంది.' }, answer: 'sensors' },
            ],
            matchPairs: [
              { id: 'rm1', left: 'Ultrasonic Sensor', right: 'Measures distance' },
              { id: 'rm2', left: 'Microcontroller', right: 'Robot brain / logic' },
              { id: 'rm3', left: 'Motor', right: 'Spins wheels or joints' },
              { id: 'rm4', left: 'Battery Pack', right: 'Safe portable power' },
            ],
            writtenQuestions: [
              { id: 'rob-w1', type: 'short', question: { en: 'Describe the 3 stages of the Sense → Think → Act loop.', te: 'గ్రహించడం → ఆలోచించడం → పనిచేయడం లూప్‌ను వివరించండి.' }, sampleAnswer: { en: 'First sensors collect data (Sense), then the controller applies rules (Think), then motors perform the movement (Act).', te: 'ముందు సెన్సార్లు సమాచారం సేకరిస్తాయి, కంట్రోలర్ ఆలోచిస్తుంది, మోటార్లు పని చేస్తాయి.' } },
            ],
            quiz: [
              { id: 'rob-q1', question: { en: 'Which part acts like the "brain" of a robot?', te: 'రోబోలో మెదడు లాగా పనిచేసే భాగం ఏది?' }, options: [{ en: 'Wheel', te: 'చక్రం' }, { en: 'Microcontroller', te: 'మైక్రోకంట్రోలర్' }, { en: 'Wire', te: 'వైరు' }, { en: 'Rubber grip', te: 'రబ్బరు గ్రిప్' }], correctIndex: 1, explanation: { en: 'The microcontroller runs the program and tells motors what to do.', te: 'మైక్రోకంట్రోలర్ ప్రోగ్రామ్‌ను నడిపి ఆదేశాలను ఇస్తుంది.' } },
              { id: 'rob-q2', question: { en: 'What does an Ultrasonic Sensor measure?', te: 'అల్ట్రాసోనిక్ సెన్సార్ దేనిని కొలుస్తుంది?' }, options: [{ en: 'Color', te: 'రంగు' }, { en: 'Distance', te: 'దూరం' }, { en: 'Temperature', te: 'ఉష్ణోగ్రత' }, { en: 'Music', te: 'సంగీతం' }], correctIndex: 1, explanation: { en: 'It bounces silent high-frequency sound waves to measure how far away an object is.', te: 'శబ్ద తరంగాలను పంపి తిరిగి వచ్చే సమయాన్ని బట్టి దూరాన్ని కొలుస్తుంది.' } },
            ],
            revisionNotes: [
              { en: 'Sense (Sensors) → Think (Controller) → Act (Motors).', te: 'సెన్సార్ → కంట్రోలర్ → మోటార్.' },
              { en: 'Always use low-voltage educational battery kits with adult supervision.', te: 'పిల్లల కోసం తక్కువ వోల్టేజ్ బ్యాటరీ కిట్లను మాత్రమే వాడాలి.' },
            ],
            safetyNote: {
              en: 'Educational kits for children should only use safe low-voltage batteries (AA/9V). Never connect motors or wires to household wall sockets.',
              te: 'పిల్లలు కేవలం తక్కువ వోల్టేజ్ బ్యాటరీ కిట్లను మాత్రమే వాడాలి. ఎప్పుడూ ఇంటి విద్యుత్ సాకెట్లకు వైర్లు కలపకూడదు.',
            },
          },
        },
        {
          id: 'rob-t2',
          title: 'History and Uses of Robots',
          titleTe: 'రోబోల చరిత్ర మరియు ఉపయోగాలు',
          durationMinutes: 30,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'lesson',
          lesson: {
            objectives: [
              { en: 'Describe how robots changed from simple automatic machines to programmable helpers.', te: 'సాధారణ ఆటోమేటిక్ యంత్రాల నుంచి ప్రోగ్రామ్ చేయగల సహాయక యంత్రాలుగా రోబోలు ఎలా మారాయో వివరించడం.' },
              { en: 'Identify useful and safe applications of robots in daily life, health, farming and space research.', te: 'దైనందిన జీవితం, వైద్యం, వ్యవసాయం, అంతరిక్ష పరిశోధనలో రోబోల ఉపయోగాలను గుర్తించడం.' },
            ],
            introduction: {
              en: 'People have imagined mechanical helpers for a long time. Modern robots combine sensors, controllers and actuators so they can repeat tasks accurately or work in places that are difficult for people.',
              te: 'యంత్ర సహాయకుల గురించి మనుషులు చాలా కాలంగా ఆలోచిస్తున్నారు. ఆధునిక రోబోలు సెన్సార్లు, కంట్రోలర్లు, కదిలించే భాగాలను కలిపి పనులను కచ్చితంగా మళ్లీ మళ్లీ చేయగలవు; మనుషులకు కష్టమైన ప్రదేశాల్లో కూడా పనిచేయగలవు.',
            },
            visual: {
              kind: 'image-robotics',
              caption: { en: 'Examples of robot roles: factory helper, hospital assistant, farm monitor and planetary rover.', te: 'రోబోల ఉదాహరణలు: ఫ్యాక్టరీ సహాయకుడు, ఆసుపత్రి సహాయకుడు, పొలం పర్యవేక్షణ, గ్రహాలపై పరిశోధనా వాహనం.' },
              labels: ['Factory', 'Healthcare', 'Farming', 'Space'],
            },
            steps: [
              { heading: { en: '1. Early ideas and automatic machines', te: '1. తొలి ఆలోచనలు మరియు ఆటోమేటిక్ యంత్రాలు' }, body: { en: 'Long before electronic computers, inventors made clocks and mechanical devices that repeated a fixed movement. These were important ideas, but they did not learn or think like people.', te: 'ఎలక్ట్రానిక్ కంప్యూటర్లకు ముందే ఆవిష్కర్తలు ఒకే కదలికను మళ్లీ చేసే గడియారాలు, యాంత్రిక పరికరాలు తయారు చేశారు. ఇవి ముఖ్యమైన ఆలోచనలు; కానీ మనుషుల్లా ఆలోచించేవి కావు.' } },
              { heading: { en: '2. Programmable industrial robots', te: '2. ప్రోగ్రామ్ చేయగల పారిశ్రామిక రోబోలు' }, body: { en: 'Factories began using programmable robot arms for repeated jobs such as moving parts, welding in controlled industrial settings and assembling products. Safety barriers and trained operators are essential around industrial robots.', te: 'ఫ్యాక్టరీల్లో భాగాలను తరలించడం, నియంత్రిత పారిశ్రామిక వాతావరణంలో వెల్డింగ్, వస్తువుల అమరిక వంటి పనులకు ప్రోగ్రామ్ చేయగల రోబో చేతులను ఉపయోగించడం మొదలైంది. వాటి దగ్గర భద్రతా కంచెలు, శిక్షణ పొందిన ఆపరేటర్లు అవసరం.' } },
              { heading: { en: '3. Robots that help people', te: '3. మనుషులకు సహాయపడే రోబోలు' }, body: { en: 'Hospitals use robotic systems under specialist control; farms use small robots and sensors to observe crops; homes may use robot vacuums. A robot is a tool: people remain responsible for decisions and safety.', te: 'నిపుణుల నియంత్రణలో ఆసుపత్రులు రోబోటిక్ వ్యవస్థలను ఉపయోగిస్తాయి; పొలాల్లో పంటలను గమనించడానికి చిన్న రోబోలు, సెన్సార్లు ఉపయోగపడతాయి; ఇళ్లలో రోబో వ్యాక్యూమ్‌లు ఉండవచ్చు. రోబో ఒక పరికరం మాత్రమే; నిర్ణయాలు, భద్రతకు మనుషులే బాధ్యత వహిస్తారు.' } },
              { heading: { en: '4. Space exploration', te: '4. అంతరిక్ష పరిశోధన' }, body: { en: 'Rovers and robotic spacecraft collect information in places where people cannot easily travel. They use cameras, scientific sensors and carefully planned commands to send observations back to Earth.', te: 'మనుషులు సులభంగా వెళ్లలేని ప్రదేశాల్లో రోవర్లు, రోబోటిక్ అంతరిక్ష నౌకలు సమాచారం సేకరిస్తాయి. కెమెరాలు, శాస్త్రీయ సెన్సార్లు, ముందుగా రూపొందించిన ఆదేశాలతో పరిశీలనలను భూమికి పంపిస్తాయి.' } },
            ],
            realLifeExamples: [
              { en: 'A robot vacuum follows a programmed cleaning pattern and uses sensors to avoid obstacles.', te: 'రోబో వ్యాక్యూమ్ ప్రోగ్రామ్ చేసిన విధంగా శుభ్రం చేస్తూ సెన్సార్లతో అడ్డంకులను తప్పిస్తుంది.' },
              { en: 'A space rover studies rocks and soil and sends pictures and measurements to scientists.', te: 'అంతరిక్ష రోవర్ రాళ్లు, మట్టిని పరిశీలించి చిత్రాలు, కొలతలను శాస్త్రవేత్తలకు పంపిస్తుంది.' },
            ],
            activity: {
              title: { en: 'Choose the right robot for a job', te: 'పనికి సరిపోయే రోబోను ఎంచుకోండి' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Paper-based classroom activity',
              materials: ['Paper', 'Pencil', 'Robot job cards'],
              howToIntroduce: { en: 'Write four jobs: inspect a crop, carry a small item in a factory, clean a floor, and study a distant planet.', te: 'నాలుగు పనులు రాయండి: పంటను పరిశీలించడం, ఫ్యాక్టరీలో చిన్న వస్తువును తరలించడం, నేలను శుభ్రం చేయడం, దూర గ్రహాన్ని పరిశీలించడం.' },
              childParticipation: { en: 'For each job, draw or name a suitable robot and list one sensor or tool it may need.', te: 'ప్రతి పనికి సరిపోయే రోబోను గీయండి లేదా పేరు రాయండి; దానికి అవసరమైన ఒక సెన్సార్ లేదా పరికరాన్ని పేర్కొనండి.' },
              whatChildLearns: { en: 'Different robots are designed for different tasks and environments.', te: 'వేర్వేరు పనులు, పరిసరాలకు వేర్వేరు రోబోలు రూపొందిస్తారని తెలుసుకుంటారు.' },
              parentGuidance: { en: 'Discuss how people supervise robots and check that their work is safe and useful.', te: 'రోబోల పనిని మనుషులు ఎలా పర్యవేక్షిస్తారో, అది సురక్షితంగా మరియు ఉపయోగకరంగా ఉందో ఎలా చూసుకుంటారో చర్చించండి.' },
            },
            thinkPrompt: { en: 'Why might a space rover be a better choice than sending a person to inspect a faraway planet?', te: 'దూర గ్రహాన్ని పరిశీలించడానికి మనిషిని పంపడం కంటే రోవర్‌ను పంపడం ఎందుకు అనుకూలంగా ఉండవచ్చు?' },
            fillBlanks: [
              { id: 'rob-f2a', sentence: { en: 'A robot rover can collect information on a distant ___.', te: 'రోబో రోవర్ దూరంలోని ___ పై సమాచారం సేకరించగలదు.' }, answer: 'planet' },
              { id: 'rob-f2b', sentence: { en: 'People must supervise robots and check their ___.', te: 'మనుషులు రోబోలను పర్యవేక్షించి వాటి ___ తనిఖీ చేయాలి.' }, answer: 'safety' },
            ],
            matchPairs: [
              { id: 'rob-m2a', left: 'Factory robot', right: 'Repeats controlled production tasks' },
              { id: 'rob-m2b', left: 'Farm robot', right: 'Observes crops' },
              { id: 'rob-m2c', left: 'Robot vacuum', right: 'Cleans floors' },
              { id: 'rob-m2d', left: 'Space rover', right: 'Studies a distant world' },
            ],
            writtenQuestions: [
              { id: 'rob-w2a', type: 'short', question: { en: 'Write two ways robots help people.', te: 'రోబోలు మనుషులకు సహాయపడే రెండు మార్గాలు రాయండి.' }, sampleAnswer: { en: 'They can repeat factory tasks and collect information in places that are difficult for people to visit.', te: 'ఫ్యాక్టరీ పనులను మళ్లీ మళ్లీ చేయగలవు; మనుషులు వెళ్లడం కష్టమైన ప్రదేశాల్లో సమాచారం సేకరించగలవు.' } },
              { id: 'rob-w2b', type: 'short', question: { en: 'Why is human supervision important when robots work?', te: 'రోబోలు పనిచేసేటప్పుడు మనుషుల పర్యవేక్షణ ఎందుకు ముఖ్యం?' }, sampleAnswer: { en: 'People check the robot, make decisions and help keep the work safe.', te: 'మనుషులు రోబో పనిని తనిఖీ చేసి, నిర్ణయాలు తీసుకుని, పని సురక్షితంగా ఉండేలా చూస్తారు.' } },
            ],
            quiz: [
              { id: 'rob-q2a', question: { en: 'Which robot is designed to study a distant planet?', te: 'దూర గ్రహాన్ని పరిశీలించడానికి రూపొందించిన రోబో ఏది?' }, options: [{ en: 'Space rover', te: 'అంతరిక్ష రోవర్' }, { en: 'Kitchen timer', te: 'వంటగది టైమర్' }, { en: 'Notebook', te: 'నోట్‌బుక్' }, { en: 'Desk lamp', te: 'టేబుల్ దీపం' }], correctIndex: 0, explanation: { en: 'A rover carries cameras and scientific sensors to explore a planetary surface.', te: 'రోవర్ కెమెరాలు, శాస్త్రీయ సెన్సార్లతో గ్రహ ఉపరితలాన్ని పరిశీలిస్తుంది.' } },
              { id: 'rob-q2b', question: { en: 'Who is responsible for checking that a robot is used safely?', te: 'రోబోను సురక్షితంగా వాడుతున్నారో ఎవరు చూసుకోవాలి?' }, options: [{ en: 'Nobody', te: 'ఎవరూ కాదు' }, { en: 'People operating and supervising it', te: 'దాన్ని నడిపి పర్యవేక్షించే మనుషులు' }, { en: 'The floor', te: 'నేల' }, { en: 'A toy only', te: 'బొమ్మ మాత్రమే' }], correctIndex: 1, explanation: { en: 'People remain responsible for safe operation and decisions.', te: 'సురక్షిత నిర్వహణ, నిర్ణయాలకు మనుషులే బాధ్యత వహిస్తారు.' } },
            ],
            revisionNotes: [
              { en: 'Robots are designed for specific tasks; they are not all alike.', te: 'రోబోలు నిర్దిష్ట పనుల కోసం రూపొందుతాయి; అన్నీ ఒకేలా ఉండవు.' },
              { en: 'Robots can help in factories, homes, hospitals, farms and space research.', te: 'ఫ్యాక్టరీలు, ఇళ్లు, ఆసుపత్రులు, పొలాలు, అంతరిక్ష పరిశోధనలో రోబోలు సహాయపడతాయి.' },
              { en: 'Human supervision and safety checks are important.', te: 'మనుషుల పర్యవేక్షణ, భద్రతా తనిఖీలు ముఖ్యం.' },
            ],
            safetyNote: { en: 'This lesson is for learning and discussion. Children should not approach industrial robots or operate real robots without trained adult supervision.', te: 'ఈ పాఠం అవగాహన కోసం మాత్రమే. శిక్షణ పొందిన పెద్దల పర్యవేక్షణ లేకుండా పిల్లలు పారిశ్రామిక రోబోల దగ్గరకు వెళ్లకూడదు లేదా నిజమైన రోబోలను నడపకూడదు.' },
          },
        },
        {
          id: 'rob-t3',
          title: 'Types of Robots (Industrial, Service, Space)',
          titleTe: 'రోబోల రకాలు (పారిశ్రామిక, సేవా, అంతరిక్ష)',
          durationMinutes: 30,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'diagram',
          lesson: {
            objectives: [
              { en: 'Classify robots by the environment and job they are designed for.', te: 'పని, పరిసరాల ఆధారంగా రోబోలను వర్గీకరించడం.' },
              { en: 'Compare industrial, service, medical, agricultural and space robots.', te: 'పారిశ్రామిక, సేవా, వైద్య, వ్యవసాయ, అంతరిక్ష రోబోలను పోల్చడం.' },
            ],
            introduction: {
              en: 'A robot is designed around a job. Some robots stay in factories, some move through homes or public buildings, and some explore places far away from Earth.',
              te: 'రోబోను ఒక నిర్దిష్ట పని కోసం రూపొందిస్తారు. కొన్ని ఫ్యాక్టరీల్లో ఉంటాయి, కొన్ని ఇళ్లు లేదా భవనాల్లో కదులుతాయి, మరికొన్ని భూమికి దూరంగా ఉన్న ప్రదేశాలను పరిశీలిస్తాయి.',
            },
            visual: {
              kind: 'image-robotics-sensors',
              caption: { en: 'Robot groups: industrial arms, service robots, medical systems, farm robots and space rovers.', te: 'రోబోల వర్గాలు: పారిశ్రామిక చేతులు, సేవా రోబోలు, వైద్య వ్యవస్థలు, వ్యవసాయ రోబోలు, అంతరిక్ష రోవర్లు.' },
              labels: ['Industrial', 'Service', 'Medical', 'Agriculture', 'Space'],
            },
            steps: [
              { heading: { en: '1. Industrial robots', te: '1. పారిశ్రామిక రోబోలు' }, body: { en: 'These are used in controlled workplaces for repeated and carefully programmed tasks such as moving components or assembling products. People design the work area and safety systems.', te: 'భాగాలను తరలించడం లేదా ఉత్పత్తులను అమర్చడం వంటి పునరావృత పనులకు నియంత్రిత పని ప్రదేశాల్లో వీటిని ఉపయోగిస్తారు. పని ప్రదేశం, భద్రతా వ్యవస్థలను మనుషులే రూపొందిస్తారు.' } },
              { heading: { en: '2. Service robots', te: '2. సేవా రోబోలు' }, body: { en: 'Service robots help with tasks outside factory production. Examples include floor-cleaning robots, delivery robots in supervised sites and information robots in public buildings.', te: 'ఫ్యాక్టరీ ఉత్పత్తి పనులకు బయట ఇతర పనుల్లో సేవా రోబోలు సహాయపడతాయి. నేల శుభ్రం చేసే రోబోలు, పర్యవేక్షణ ఉన్న ప్రదేశాల్లో వస్తువులు అందించే రోబోలు, భవనాల్లో సమాచారం ఇచ్చే రోబోలు ఉదాహరణలు.' } },
              { heading: { en: '3. Medical and assistive robots', te: '3. వైద్య మరియు సహాయక రోబోలు' }, body: { en: 'Some medical robotic systems help trained professionals perform carefully controlled tasks. Assistive robots may help people with movement or daily activities. Specialists remain in control.', te: 'కొన్ని వైద్య రోబోటిక్ వ్యవస్థలు శిక్షణ పొందిన నిపుణులకు నియంత్రిత పనుల్లో సహాయపడతాయి. సహాయక రోబోలు కదలిక లేదా రోజువారీ పనుల్లో వ్యక్తులకు తోడ్పడవచ్చు. నిపుణులే నియంత్రణలో ఉంటారు.' } },
              { heading: { en: '4. Agricultural and space robots', te: '4. వ్యవసాయ మరియు అంతరిక్ష రోబోలు' }, body: { en: 'Agricultural robots can observe plants or help with carefully planned farm tasks. Space rovers use cameras and scientific instruments to explore distant surfaces where people cannot easily go.', te: 'వ్యవసాయ రోబోలు మొక్కలను గమనించగలవు లేదా ముందుగా ప్రణాళిక చేసిన పొలం పనుల్లో సహాయపడగలవు. అంతరిక్ష రోవర్లు మనుషులు సులభంగా వెళ్లలేని దూర ప్రాంతాలను కెమెరాలు, శాస్త్రీయ పరికరాలతో పరిశీలిస్తాయి.' } },
            ],
            realLifeExamples: [
              { en: 'A robot arm may sort parts on a factory production line.', te: 'ఫ్యాక్టరీ ఉత్పత్తి వరుసలో రోబో చేయి భాగాలను వేరు చేయవచ్చు.' },
              { en: 'A service robot may guide visitors inside a large building.', te: 'పెద్ద భవనంలో సేవా రోబో సందర్శకులకు దారి చూపవచ్చు.' },
            ],
            activity: {
              title: { en: 'Sort the robot cards', te: 'రోబో కార్డులను వర్గీకరించండి' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Paper-based classroom activity',
              materials: ['Paper cards', 'Pencil', 'Five category headings'],
              howToIntroduce: { en: 'Make five headings: Industrial, Service, Medical, Agriculture and Space.', te: 'పారిశ్రామిక, సేవా, వైద్య, వ్యవసాయ, అంతరిక్షం అనే ఐదు శీర్షికలు రాయండి.' },
              childParticipation: { en: 'Write one robot example under each heading and explain the job it performs.', te: 'ప్రతి శీర్షిక కింద ఒక రోబో ఉదాహరణ రాసి, అది చేసే పనిని వివరించండి.' },
              whatChildLearns: { en: 'Robots can be grouped by purpose and working environment.', te: 'పని లక్ష్యం, పనిచేసే పరిసరాల ఆధారంగా రోబోలను వర్గీకరించవచ్చని తెలుసుకుంటారు.' },
              parentGuidance: { en: 'Ask the learner why a space rover and a floor-cleaning robot need different designs.', te: 'అంతరిక్ష రోవర్, నేల శుభ్రం చేసే రోబోలకు వేర్వేరు రూపకల్పనలు ఎందుకు అవసరమో అడగండి.' },
            },
            thinkPrompt: { en: 'Would a robot designed for a factory floor be suitable for exploring Mars? Explain one reason.', te: 'ఫ్యాక్టరీ కోసం రూపొందించిన రోబో అంగారక గ్రహాన్ని పరిశీలించడానికి సరిపోతుందా? ఒక కారణం చెప్పండి.' },
            fillBlanks: [
              { id: 'rob-f3a', sentence: { en: 'A robot used for repeated production work is an ___ robot.', te: 'పునరావృత ఉత్పత్తి పనులకు ఉపయోగించే రోబో ___ రోబో.' }, answer: 'industrial' },
              { id: 'rob-f3b', sentence: { en: 'A rover is a type of ___ exploration robot.', te: 'రోవర్ అనేది ___ పరిశోధనా రోబో.' }, answer: 'space' },
            ],
            matchPairs: [
              { id: 'rob-m3a', left: 'Industrial robot', right: 'Factory production task' },
              { id: 'rob-m3b', left: 'Service robot', right: 'Helps outside factory production' },
              { id: 'rob-m3c', left: 'Medical robot', right: 'Supports trained healthcare professionals' },
              { id: 'rob-m3d', left: 'Space rover', right: 'Explores a distant planetary surface' },
            ],
            writtenQuestions: [
              { id: 'rob-w3a', type: 'short', question: { en: 'Name three types of robots and give one use for each.', te: 'మూడు రకాల రోబోల పేర్లు, ఒక్కొక్కటి ఉపయోగం రాయండి.' }, sampleAnswer: { en: 'Industrial robots help assemble products; service robots may clean floors; space rovers study distant worlds.', te: 'పారిశ్రామిక రోబోలు వస్తువులను అమర్చడంలో, సేవా రోబోలు నేల శుభ్రం చేయడంలో, అంతరిక్ష రోవర్లు దూర ప్రపంచాలను పరిశీలించడంలో సహాయపడతాయి.' } },
              { id: 'rob-w3b', type: 'short', question: { en: 'Why are robots designed differently for different environments?', te: 'వేర్వేరు పరిసరాలకు రోబోలను వేర్వేరుగా ఎందుకు రూపొందిస్తారు?' }, sampleAnswer: { en: 'Each environment has different tasks, surfaces, safety needs and operating conditions.', te: 'ప్రతి పరిసరంలో పనులు, నేల, భద్రతా అవసరాలు, పని పరిస్థితులు వేరుగా ఉంటాయి.' } },
            ],
            quiz: [
              { id: 'rob-q3a', question: { en: 'Which robot is most likely to be used on a factory production line?', te: 'ఫ్యాక్టరీ ఉత్పత్తి వరుసలో ఎక్కువగా ఏ రోబోను ఉపయోగిస్తారు?' }, options: [{ en: 'Industrial robot arm', te: 'పారిశ్రామిక రోబో చేయి' }, { en: 'Space rover', te: 'అంతరిక్ష రోవర్' }, { en: 'Weather balloon', te: 'వాతావరణ బెలూన్' }, { en: 'Paper chart', te: 'కాగితపు చార్ట్' }], correctIndex: 0, explanation: { en: 'Industrial robot arms are designed for controlled production tasks.', te: 'పారిశ్రామిక రోబో చేతులు నియంత్రిత ఉత్పత్తి పనుల కోసం రూపొందుతాయి.' } },
              { id: 'rob-q3b', question: { en: 'What is a key purpose of a space rover?', te: 'అంతరిక్ష రోవర్ ప్రధాన ఉద్దేశం ఏమిటి?' }, options: [{ en: 'Explore and collect scientific data', te: 'పరిశీలించి శాస్త్రీయ సమాచారం సేకరించడం' }, { en: 'Cook meals at home', te: 'ఇంట్లో భోజనం వండడం' }, { en: 'Print school books', te: 'పాఠశాల పుస్తకాలు ముద్రించడం' }, { en: 'Replace every scientist', te: 'ప్రతి శాస్త్రవేత్త స్థానంలో ఉండడం' }], correctIndex: 0, explanation: { en: 'Rovers carry instruments to study places that are hard for people to reach.', te: 'మనుషులు చేరడం కష్టమైన ప్రదేశాలను పరిశీలించడానికి రోవర్లు పరికరాలను తీసుకెళ్తాయి.' } },
            ],
            revisionNotes: [
              { en: 'Industrial robots support controlled factory tasks.', te: 'పారిశ్రామిక రోబోలు నియంత్రిత ఫ్యాక్టరీ పనుల్లో సహాయపడతాయి.' },
              { en: 'Service and assistive robots help people in daily settings.', te: 'సేవా, సహాయక రోబోలు రోజువారీ పనుల్లో మనుషులకు తోడ్పడతాయి.' },
              { en: 'Agricultural and space robots work in special environments.', te: 'వ్యవసాయ, అంతరిక్ష రోబోలు ప్రత్యేక పరిసరాల్లో పనిచేస్తాయి.' },
            ],
            safetyNote: { en: 'Real industrial and medical robots are operated by trained professionals. Children should learn through pictures, videos and supervised classroom demonstrations only.', te: 'నిజమైన పారిశ్రామిక, వైద్య రోబోలను శిక్షణ పొందిన నిపుణులే నడపాలి. పిల్లలు చిత్రాలు, వీడియోలు, పర్యవేక్షణలో జరిగే తరగతి ప్రదర్శనల ద్వారా మాత్రమే నేర్చుకోవాలి.' },
          },
        },
        techPending('rob-t4', 'Motors, Gears & Robot Movement Concepts', 'మోటార్లు, గేర్లు మరియు కదలిక', 'Intermediate'),
        techPending('rob-t5', 'Basic Automation & IF–THEN Robot Logic', 'ఆటోమేషన్ మరియు IF–THEN లాజిక్', 'Intermediate'),
        techPending('rob-t6', 'Educational Robotics Mini-Projects (Safe Kits)', 'సురక్షిత రోబోటిక్స్ ప్రాజెక్టులు', 'Advanced'),
      ],
    },
  ],
};

const droneCourse: SubjectOrCourse = {
  id: 'tech-drone',
  name: 'B. Drone Technology',
  nameTe: 'డ్రోన్ టెక్నాలజీ',
  shortDesc: 'Quadcopter parts, safe aerodynamics, agriculture, mapping, and regulations awareness.',
  shortDescTe: 'డ్రోన్ భాగాలు, ఏరోడైనమిక్స్, వ్యవసాయం, మ్యాపింగ్ మరియు భద్రత.',
  levelTag: 'Beginner → Advanced',
  chapters: [
    {
      id: 'drn-u1',
      unitNumber: 1,
      title: 'How Quadcopters Fly Safely',
      titleTe: 'డ్రోన్లు సురక్షితంగా ఎలా ఎగురుతాయి',
      topics: [
        {
          id: 'drn-t1',
          title: 'Drone Anatomy, Lift & Balanced Flight (Simulator)',
          titleTe: 'డ్రోన్ భాగాలు, లిఫ్ట్ మరియు సమతుల్యత (సిమ్యులేటర్)',
          durationMinutes: 30,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'diagram',
          lesson: {
            objectives: [
              { en: 'Identify the frame, four rotors/propellers, flight controller, battery, and sensors.', te: 'ఫ్రేమ్, నాలుగు ప్రొపెల్లర్లు, ఫ్లైట్ కంట్రోలర్, బ్యాటరీ, సెన్సార్లను గుర్తించడం.' },
              { en: 'Understand how spinning propellers push air DOWN to create LIFT UP.', te: 'ప్రొపెల్లర్లు గాలిని కిందికి నెట్టి పైకి లేచే లిఫ్ట్‌ను ఎలా సృష్టిస్తాయో తెలుసుకోవడం.' },
            ],
            introduction: {
              en: 'A quadcopter drone has four spinning propellers placed symmetrically in an X-shape. By speeding up or slowing down pairs of propellers, the flight controller gently hovers, climbs, or glides forward!',
              te: 'క్వాడ్‌కాప్టర్ డ్రోన్‌కు X ఆకారంలో నాలుగు ప్రొపెల్లర్లు ఉంటాయి. వాటి వేగాన్ని సమతుల్యం చేయడం ద్వారా డ్రోన్ గాలిలో స్థిరంగా ఎగురుతుంది.',
            },
            visual: {
              kind: 'svg-drone-sim',
              caption: { en: 'Safe Virtual Drone Simulator: Slide Throttle to compare Lift vs Gravity (Hover, Climb, Descend).', te: 'సురక్షిత డ్రోన్ సిమ్యులేటర్: థ్రాటిల్ మార్చి లిఫ్ట్ మరియు గురుత్వాకర్షణ సమతుల్యత చూడండి.' },
            },
            steps: [
              { heading: { en: 'Lift vs Gravity', te: 'లిఫ్ట్ vs గురుత్వాకర్షణ' }, body: { en: 'Gravity always pulls the drone downward. When Lift = Gravity, the drone hovers smoothly in place! When Lift > Gravity, it climbs.', te: 'గురుత్వాకర్షణ కిందికి లాగుతుంది. లిఫ్ట్ = గురుత్వాకర్షణ అయితే స్థిరంగా ఉంటుంది.' } },
              { heading: { en: 'Real-World Positive Uses', te: 'మంచి ఉపయోగాలు' }, body: { en: 'Farmers check crop health from above, scientists map forests, and rescue teams spot stranded people quickly.', te: 'రైతులు పంటల ఆరోగ్యాన్ని, శాస్త్రవేత్తలు అడవులను మ్యాప్ చేయడానికి, రెస్క్యూ బృందాలు సహాయానికి వాడతారు.' } },
              { heading: { en: 'Safety & Regulations Awareness', te: 'భద్రత మరియు నియమాలు' }, body: { en: 'Real drones must NEVER fly near airports, crowds, power lines, or people’s faces. Kids learn strictly with simulators and adult-supervised toy-safe models.', te: 'విమానాశ్రయాలు, జనసమూహం, కరెంట్ తీగల దగ్గర ఎప్పుడూ ఎగరకూడదు. పిల్లలు కేవలం సిమ్యులేటర్ మరియు పెద్దల పర్యవేక్షణలోనే నేర్చుకోవాలి.' } },
            ],
            realLifeExamples: [
              { en: 'Hold a flat hand out and fan downward gently — you feel air pushing back up! That is Lift.', te: 'చేతితో గాలిని కిందికి విసిరితే పైకి వచ్చే ఒత్తిడే లిఫ్ట్.' },
            ],
            activity: {
              title: { en: 'Paper Helicopter Spin Observation', te: 'కాగితపు హెలికాప్టర్ తిరుగుడు ప్రయోగం' },
              adultSupervisionRequired: true,
              supervisionLabel: 'Adult help for scissor cuts',
              materials: ['1 rectangular strip of notebook paper', '1 paper clip', 'Safety scissors'],
              howToIntroduce: { en: 'Fold a simple T-shaped paper spinner and clip the bottom for gentle weight.', te: 'కాగితంతో చిన్న T ఆకారపు స్పిన్నర్ చేసి కింద పేపర్ క్లిప్ పెట్టండి.' },
              childParticipation: { en: 'Drop safely from standing height indoors and watch the two paper blades spin and slow down its fall.', te: 'గదిలో నిలబడి సురక్షితంగా వదిలి, రెక్కలు తిరుగుతూ నెమ్మదిగా దిగడాన్ని చూడండి.' },
              whatChildLearns: { en: 'Spinning blades push against air resistance, demonstrating gentle aerodynamic lift.', te: 'తిరిగే రెక్కలు గాలిని నెట్టి వేగాన్ని నియంత్రిస్తాయని తెలుసుకుంటారు.' },
              parentGuidance: { en: 'Never throw paper spinners near eyes or stand on furniture.', te: 'బల్లల పైకి ఎక్కకుండా నేల మీదే ఉండి ప్రయోగం చేయించండి.' },
            },
            thinkPrompt: { en: 'Why do quadcopters spin two propellers clockwise and two counter-clockwise?', te: 'క్వాడ్‌కాప్టర్‌లో రెండు ప్రొపెల్లర్లు ఒకవైపు, రెండు మరొకవైపు ఎందుకు తిరుగుతాయి?' },
            fillBlanks: [
              { id: 'drn-f1', sentence: { en: 'When Lift equals Gravity, a drone can ___ steadily.', te: 'లిఫ్ట్ మరియు గురుత్వాకర్షణ సమానమైతే డ్రోన్ స్థిరంగా ___.' }, answer: 'hover' },
            ],
            matchPairs: [
              { id: 'dm1', left: 'Flight Controller', right: 'Keeps the drone balanced' },
              { id: 'dm2', left: 'Propellers', right: 'Push air down for lift' },
              { id: 'dm3', left: 'GPS Sensor', right: 'Knows outdoor location' },
              { id: 'dm4', left: 'No-Fly Zone', right: 'Airports and dense crowds' },
            ],
            writtenQuestions: [
              { id: 'drn-w1', type: 'short', question: { en: 'Name two helpful uses of drones in agriculture or science.', te: 'వ్యవసాయం లేదా సైన్స్‌లో డ్రోన్ల రెండు ఉపయోగాలు రాయండి.' }, sampleAnswer: { en: 'Monitoring crop health/watering needs and mapping forests or disaster areas safely.', te: 'పంటల ఆరోగ్యాన్ని గమనించడం మరియు అడవులు, విపత్తు ప్రాంతాలను మ్యాప్ చేయడం.' } },
            ],
            quiz: [
              { id: 'drn-q1', question: { en: 'Where is it UNSAFE to fly a real drone?', te: 'డ్రోన్‌ను ఎక్కడ ఎగరవేయడం ప్రమాదకరం?' }, options: [{ en: 'Virtual Simulator', te: 'వర్చువల్ సిమ్యులేటర్' }, { en: 'Near an Airport', te: 'విమానాశ్రయం దగ్గర' }, { en: 'Approved open school field with adult', te: 'పెద్దలతో అనుమతి ఉన్న మైదానంలో' }, { en: 'On a poster', te: 'పోస్టర్‌పై' }], correctIndex: 1, explanation: { en: 'Airports are strict No-Fly Zones to keep passenger planes safe.', te: 'ప్రయాణీకుల విమానాల భద్రత కోసం విమానాశ్రయాల వద్ద డ్రోన్లు నిషేధం.' } },
              { id: 'drn-q2', question: { en: 'How many main propellers does a quadcopter have?', te: 'క్వాడ్‌కాప్టర్‌కు ఎన్ని ప్రొపెల్లర్లు ఉంటాయి?' }, options: [{ en: 'Two', te: 'రెండు' }, { en: 'Three', te: 'మూడు' }, { en: 'Four', te: 'నాలుగు' }, { en: 'Six', te: 'ఆరు' }], correctIndex: 2, explanation: { en: '"Quad" means four!', te: 'క్వాడ్ అంటే నాలుగు అని అర్థం.' } },
            ],
            revisionNotes: [
              { en: 'Lift > Gravity → Climb; Lift = Gravity → Hover; Lift < Gravity → Descend.', te: 'లిఫ్ట్ > గురుత్వాకర్షణ → పైకి; సమానం → నిశ్చలం; తక్కువ → కిందికి.' },
              { en: 'Always learn flight physics in simulators first — respect No-Fly Zones.', te: 'ముందు సిమ్యులేటర్‌లో నేర్చుకోవాలి — నో-ఫ్లై జోన్లను గౌరవించాలి.' },
            ],
            safetyNote: {
              en: 'Conceptual & simulator learning only for young students. Do not operate real drones without legal clearance, eye protection, propeller guards, and direct adult supervision.',
              te: 'చిన్న పిల్లలు సిమ్యులేటర్ మరియు అవగాహనకే పరిమితం కావాలి. పెద్దల పర్యవేక్షణ మరియు నియమాల అనుమతి లేకుండా నిజమైన డ్రోన్లను వాడకూడదు.',
            },
          },
        },
        techPending('drn-t2', 'History & Applications of Drones', 'డ్రోన్ల చరిత్ర మరియు ఉపయోగాలు', 'Beginner'),
        techPending('drn-t3', 'Agriculture, Photography & Mapping Drones', 'వ్యవసాయం, ఫోటోగ్రఫీ మరియు మ్యాపింగ్', 'Intermediate'),
        techPending('drn-t4', 'Drone Regulations Awareness & Future Tech', 'డ్రోన్ నియమాలు మరియు భవిష్యత్ సాంకేతికత', 'Advanced'),
      ],
    },
  ],
};

const electronicsCourse: SubjectOrCourse = {
  id: 'tech-electronics',
  name: 'C. Electronics & Electricity',
  nameTe: 'ఎలక్ట్రానిక్స్ మరియు విద్యుత్తు',
  shortDesc: 'Conductors, voltage/current, LEDs, switches, and virtual series/parallel circuits.',
  shortDescTe: 'వాహకాలు, బంధకాలు, వోల్టేజ్, LED, స్విచ్‌లు మరియు సర్క్యూట్లు.',
  levelTag: 'Beginner → Advanced',
  chapters: [
    {
      id: 'elc-u1',
      unitNumber: 1,
      title: 'Safe Low-Voltage Circuits',
      titleTe: 'సురక్షిత తక్కువ వోల్టేజ్ సర్క్యూట్లు',
      topics: [
        {
          id: 'elc-t1',
          title: 'Simple LED Circuit: Series vs Parallel (Interactive)',
          titleTe: 'సరళ LED సర్క్యూట్: శ్రేణి vs సమాంతర కలయిక',
          durationMinutes: 30,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'diagram',
          lesson: {
            objectives: [
              { en: 'Understand closed vs open circuits using a switch.', te: 'స్విచ్ ద్వారా ఓపెన్ మరియు క్లోజ్డ్ సర్క్యూట్‌ను అర్థం చేసుకోవడం.' },
              { en: 'Compare bulb brightness in Series vs Parallel virtual circuits.', te: 'శ్రేణి మరియు సమాంతర సర్క్యూట్లలో బల్బు కాంతిని పోల్చడం.' },
            ],
            introduction: {
              en: 'Electricity flows like gentle water inside a loop of copper wire. If there is a break (open switch), the flow stops. When the loop closes, the LED glows!',
              te: 'విద్యుత్ రాగి తీగల వలయంలో ప్రవహిస్తుంది. స్విచ్ ఆఫ్ చేస్తే ప్రవాహం ఆగిపోతుంది; ఆన్ చేస్తే LED వెలుగుతుంది!',
            },
            visual: {
              kind: 'svg-circuit-sim',
              caption: { en: 'Virtual Circuit Lab: Flip the Switch ON/OFF and toggle Series vs Parallel mode safely!', te: 'వర్చువల్ సర్క్యూట్ ల్యాబ్: స్విచ్ ఆన్/ఆఫ్ చేసి శ్రేణి, సమాంతర కలయికలను చూడండి.' },
            },
            steps: [
              { heading: { en: 'Basic Safe Parts', te: 'సురక్షిత భాగాలు' }, body: { en: 'A battery provides push (Voltage), wires guide flow (Current), a resistor controls speed (Resistance), and an LED glows softly.', te: 'బ్యాటరీ శక్తిని (వోల్టేజ్) ఇస్తుంది; తీగలు కరెంట్‌ను తీసుకెళ్తాయి; రెసిస్టర్ వేగాన్ని నియంత్రిస్తుంది.' } },
              { heading: { en: 'Series vs Parallel', te: 'శ్రేణి vs సమాంతర కలయిక' }, body: { en: 'In a Series loop, all bulbs share one path — if one disconnects, all turn off! In a Parallel loop, each bulb has its own lane and stays bright.', te: 'శ్రేణిలో ఒక బల్బ్ పోతే అన్నీ ఆరిపోతాయి. సమాంతరంలో ప్రతి బల్బ్ స్వతంత్రంగా వెలుగుతుంది.' } },
            ],
            realLifeExamples: [
              { en: 'Home room lights are wired in Parallel so turning off the kitchen light does not turn off the bedroom light.', te: 'ఇంట్లో లైట్లు సమాంతరంగా ఉండటం వల్ల ఒక గది ఆఫ్ చేసినా మిగిలినవి వెలుగుతాయి.' },
            ],
            activity: {
              title: { en: 'Conductors vs Insulators Sorting Sheet', te: 'వాహకాలు vs బంధకాలు వర్గీకరణ' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Paper-based safe activity',
              materials: ['Pencil', 'Worksheet table'],
              howToIntroduce: { en: 'Sort everyday household items into Conductors (metal) and Insulators (plastic, rubber, wood).', te: 'లోహ వస్తువులను వాహకాలుగా, ప్లాస్టిక్/రబ్బరు/చెక్కను బంధకాలుగా వేరు చేయండి.' },
              childParticipation: { en: 'Circle items that let electricity pass safely inside wires vs coatings that protect our hands.', te: 'విద్యుత్తు వెళ్లేవి మరియు మన చేతులను రక్షించే తొడుగులను గుర్తించండి.' },
              whatChildLearns: { en: 'Why electrical wires have copper inside and protective rubber/plastic outside.', te: 'వైర్లలోపల రాగి, బయట రబ్బరు/ప్లాస్టిక్ ఎందుకు ఉంటుందో తెలుసుకుంటారు.' },
              parentGuidance: { en: 'Never test items in wall outlets! Use only the virtual circuit simulator above.', te: 'గోడ సాకెట్లలో ఎప్పుడూ పరీక్షించకూడదు. కేవలం వర్చువల్ సిమ్యులేటర్ మాత్రమే వాడాలి.' },
            },
            thinkPrompt: { en: 'Why are electricians’ tool handles wrapped in thick rubber?', te: 'ఎలక్ట్రీషియన్ పనిముట్ల పిడులపై మందపాటి రబ్బరు ఎందుకు ఉంటుంది?' },
            fillBlanks: [{ id: 'elc-f1', sentence: { en: 'Materials that stop electricity flow are called ___.', te: 'విద్యుత్తు ప్రవాహాన్ని ఆపే పదార్థాలను ___ అంటారు.' }, answer: 'insulators' }],
            matchPairs: [
              { id: 'em1', left: 'Battery', right: 'Voltage source' },
              { id: 'em2', left: 'Resistor', right: 'Controls current flow' },
              { id: 'em3', left: 'Copper Wire', right: 'Good conductor' },
              { id: 'em4', left: 'Rubber Sleeve', right: 'Safe insulator' },
            ],
            writtenQuestions: [
              { id: 'elc-w1', type: 'short', question: { en: 'Why do homes use parallel circuits instead of series circuits?', te: 'ఇళ్లలో శ్రేణి కంటే సమాంతర సర్క్యూట్లను ఎందుకు వాడతారు?' }, sampleAnswer: { en: 'So each light or fan works independently at full brightness even if another one is turned off.', te: 'ఒక బల్బ్ ఆఫ్ చేసినా మిగిలినవి పూర్తి కాంతితో స్వతంత్రంగా పనిచేయడానికి.' } },
            ],
            quiz: [
              { id: 'elc-q1', question: { en: 'In a Series circuit with 2 bulbs, what happens if one bulb breaks?', te: 'శ్రేణి సర్క్యూట్‌లో ఒక బల్బ్ ఆరిపోతే రెండవది ఏమవుతుంది?' }, options: [{ en: 'Turns brighter', te: 'మరింత వెలుగుతుంది' }, { en: 'Turns off too', te: 'అదీ ఆరిపోతుంది' }, { en: 'Changes color', te: 'రంగు మారుతుంది' }, { en: 'Spins', te: 'తిరుగుతుంది' }], correctIndex: 1, explanation: { en: 'A break opens the single loop, stopping current everywhere.', te: 'ఒకే మార్గం విరిగిపోవడంతో విద్యుత్ ప్రవాహం ఆగిపోతుంది.' } },
              { id: 'elc-q2', question: { en: 'Which material is an INSULATOR?', te: 'వీటిలో విద్యుత్ బంధకం (Insulator) ఏది?' }, options: [{ en: 'Copper wire', te: 'రాగి తీగ' }, { en: 'Iron nail', te: 'ఇనుప మేకు' }, { en: 'Plastic ruler', te: 'ప్లాస్టిక్ స్కేల్' }, { en: 'Steel spoon', te: 'స్టీల్ స్పూన్' }], correctIndex: 2, explanation: { en: 'Plastic resists current flow and keeps us insulated.', te: 'ప్లాస్టిక్ విద్యుత్తును తన గుండా వెళ్లనివ్వదు.' } },
            ],
            revisionNotes: [
              { en: 'Conductors = Metals (copper, iron); Insulators = Rubber, plastic, dry wood.', te: 'వాహకాలు = లోహాలు; బంధకాలు = రబ్బరు, ప్లాస్టిక్, పొడి చెక్క.' },
              { en: 'Parallel circuits keep each device independent.', te: 'సమాంతర సర్క్యూట్‌లో ప్రతి పరికరం స్వతంత్రంగా పనిచేస్తుంది.' },
            ],
            safetyNote: {
              en: 'STRICT SAFETY: Never touch wall sockets, exposed plugs, or household electrical mains. All student circuit experiments must stay inside the virtual simulator or low-voltage AA battery snap-kits.',
              te: 'ముఖ్య భద్రతా సూచన: ఇంటి విద్యుత్ సాకెట్లు లేదా వైర్లను ఎప్పుడూ తాకకూడదు. కేవలం వర్చువల్ సిమ్యులేటర్ లేదా చిన్న AA బ్యాటరీ కిట్లను మాత్రమే వాడాలి.',
            },
          },
        },
        techPending('elc-t2', 'Introduction to Electricity & Basic Concepts', 'విద్యుత్తు పరిచయం & ప్రాథమిక భావనలు', 'Beginner'),
        techPending('elc-t3', 'Conductors and Insulators Identification', 'వాహకాలు మరియు బంధకాల గుర్తింపు', 'Beginner'),
        techPending('elc-t4', 'Voltage, Current & Resistance Analogies', 'వోల్టేజ్, కరెంట్ మరియు రెసిస్టెన్స్', 'Intermediate'),
        techPending('elc-t5', 'Electronic Components: Switches, Batteries, LEDs & Resistors', 'స్విచ్‌లు, బ్యాటరీలు, LEDలు మరియు రెసిస్టర్లు', 'Beginner'),
        techPending('elc-t6', 'Reading Simple Circuit Diagrams', 'సరళ సర్క్యూట్ చిత్రాలు చదవడం', 'Intermediate'),
        techPending('elc-t7', 'Home Electrical Safety & Fuse Protection', 'ఇంటి విద్యుత్ భద్రత & ఫ్యూజ్ అవగాహన', 'Beginner'),
        techPending('elc-t8', 'Solar Electricity & Renewable Power Concepts', 'సౌర విద్యుత్తు & పునరుత్పాదక శక్తి', 'Intermediate'),
        techPending('elc-t9', 'Digital Electronics: Logic Gates (AND, OR, NOT)', 'డిజిటల్ ఎలక్ట్రానిక్స్: లాజిక్ గేట్లు', 'Advanced'),
      ],
    },
  ],
};

const aiCourse: SubjectOrCourse = {
  id: 'tech-ai',
  name: 'D. Artificial Intelligence',
  nameTe: 'ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ (AI)',
  shortDesc: 'Data patterns, machine learning, computer vision, language AI, and AI ethics.',
  shortDescTe: 'డేటా, ప్యాటర్న్స్, మెషిన్ లెర్నింగ్, కంప్యూటర్ విజన్ మరియు AI నైతికత.',
  levelTag: 'Beginner → Advanced',
  chapters: [
    {
      id: 'ai-u1',
      unitNumber: 1,
      title: 'How Machines Learn from Examples',
      titleTe: 'యంత్రాలు ఉదాహరణల నుండి ఎలా నేర్చుకుంటాయి',
      topics: [
        {
          id: 'ai-t1',
          title: 'Patterns, Training Data & Responsible AI',
          titleTe: 'నమూనాలు, ట్రైనింగ్ డేటా మరియు బాధ్యతాయుత AI',
          durationMinutes: 25,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'lesson',
          lesson: {
            objectives: [
              { en: 'Explain how AI learns by spotting patterns inside many examples (data).', te: 'అనేక ఉదాహరణల నుండి AI ప్యాటర్న్‌లను ఎలా గుర్తిస్తుందో వివరించడం.' },
              { en: 'Practice responsible, fair, and human-checked AI habits.', te: 'బాధ్యతాయుతమైన మరియు సురక్షితమైన AI వినియోగ అలవాట్లను నేర్చుకోవడం.' },
            ],
            introduction: {
              en: 'Remember how you learned to tell a mango from an apple? Someone showed you many fruits! Artificial Intelligence learns in a similar way using labeled examples called Training Data.',
              te: 'మీరు మామిడిపండు, ఆపిల్ మధ్య తేడా ఎలా నేర్చుకున్నారు? చాలా ఉదాహరణలు చూశారు కదా! AI కూడా అలాగే డేటా నుండి ప్యాటర్న్‌లను నేర్చుకుంటుంది.',
            },
            visual: {
              kind: 'svg-ai-patterns',
              caption: { en: 'Interactive AI Pattern Demo: Train the classifier by clicking Fruit features (Color & Shape) and see why balanced data matters!', te: 'ఇంటరాక్టివ్ AI ప్యాటర్న్ డెమో: రంగు, ఆకారం ఎంచుకుని AI ఎలా వర్గీకరిస్తుందో చూడండి.' },
            },
            steps: [
              { heading: { en: '1. Data Collection', te: '1. డేటా సేకరణ' }, body: { en: 'AI needs fair, varied examples. If it only ever sees green apples, it might mistakenly think red apples are tomatoes!', te: 'AI కి రకరకాల నిష్పక్షపాత ఉదాహరణలు కావాలి.' } },
              { heading: { en: '2. Pattern Finding & Prediction', te: '2. ప్యాటర్న్ గుర్తింపు' }, body: { en: 'Computer Vision checks colors, edges, and shapes. Language AI spots helpful word patterns.', te: 'కంప్యూటర్ విజన్ రంగులు/ఆకారాలను, లాంగ్వేజ్ AI పదాల క్రమాన్ని గుర్తిస్తుంది.' } },
              { heading: { en: '3. Responsible AI & Ethics', te: '3. బాధ్యతాయుత AI' }, body: { en: 'AI can make mistakes! Always double-check important facts with teachers, parents, or reliable textbooks, and protect personal privacy.', te: 'AI కూడా తప్పులు చేయవచ్చు! ముఖ్యమైన విషయాలను ఉపాధ్యాయులు, తల్లిదండ్రులతో సరిచూసుకోవాలి.' } },
            ],
            realLifeExamples: [
              { en: 'Speech-to-text subtitles help deaf viewers read videos easily.', te: 'వాయిస్ సబ్‌టైటిల్స్ వినికిడి లోపం ఉన్నవారికి ఎంతో సహాయం చేస్తాయి.' },
              { en: 'Farmers use smartphone plant-photo tools to spot leaf disease early.', te: 'రైతులు మొబైల్ కెమెరాతో ఆకులపై తెగుళ్లను త్వరగా గుర్తించగలరు.' },
            ],
            activity: {
              title: { en: 'Train a Human Classifier Game', te: 'క్లాసిఫైయర్ వర్గీకరణ ఆట' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Independent game',
              materials: ['Leaf shapes or toy buttons'],
              howToIntroduce: { en: 'Sort objects silently by a secret rule (e.g., round vs pointy).', te: 'ఒక రహస్య నియమంతో వస్తువులను రెండు గ్రూపులుగా పెట్టండి.' },
              childParticipation: { en: 'Child observes the labeled groups and predicts where a brand-new object belongs!', te: 'కొత్త వస్తువు ఏ గ్రూప్‌లో ఉంటుందో ఊహించి చెప్పండి!' },
              whatChildLearns: { en: 'Core intuition of Supervised Machine Learning and why edge cases trick classifiers.', te: 'సూపర్‌వైజ్డ్ మెషిన్ లెర్నింగ్ ఎలా పనిచేస్తుందో సులభంగా తెలుసుకుంటారు.' },
              parentGuidance: { en: 'Discuss why never sharing home addresses or private photos online is essential.', te: 'వ్యక్తిగత ఫోటోలు, చిరునామాలు ఆన్‌లైన్‌లో పంచుకోకూడదని వివరించండి.' },
            },
            thinkPrompt: { en: 'What happens if a student asks AI to do all their homework without trying first?', te: 'ముందు తాము ప్రయత్నించకుండా హోమ్‌వర్క్ అంతా AI నే అడిగితే ఏమవుతుంది?' },
            fillBlanks: [{ id: 'ai-f1', sentence: { en: 'Examples used to teach an AI model are called ___ data.', te: 'AI కు నేర్పడానికి వాడే ఉదాహరణలను ___ డేటా అంటారు.' }, answer: 'training' }],
            matchPairs: [
              { id: 'am1', left: 'Computer Vision', right: 'Recognizes shapes & photos' },
              { id: 'am2', left: 'Language AI', right: 'Reads & writes text patterns' },
              { id: 'am3', left: 'Training Data', right: 'Examples AI learns from' },
              { id: 'am4', left: 'AI Ethics', right: 'Fairness, safety & honesty' },
            ],
            writtenQuestions: [
              { id: 'ai-w1', type: 'short', question: { en: 'Why should we always verify AI answers with a teacher or book?', te: 'AI చెప్పే సమాధానాలను ఎందుకు పుస్తకం లేదా టీచర్‌తో సరిచూసుకోవాలి?' }, sampleAnswer: { en: 'Because AI predicts patterns and can sometimes produce confident mistakes.', te: 'AI ప్యాటర్న్‌ల ఆధారంగా సమాధానం ఇస్తుంది కాబట్టి కొన్నిసార్లు తప్పులు జరగవచ్చు.' } },
            ],
            quiz: [
              { id: 'ai-q1', question: { en: 'What helps AI become fair and accurate?', te: 'AI సరిగ్గా మరియు నిష్పక్షపాతంగా పనిచేయడానికి ఏమి కావాలి?' }, options: [{ en: 'Only 1 example', te: 'ఒక్క ఉదాహరణ చాలు' }, { en: 'Diverse, accurate training data', te: 'వైవిధ్యమైన, ఖచ్చితమైన డేటా' }, { en: 'Guessing wildly', te: 'ఊహించడం' }, { en: 'Turning off the screen', te: 'స్క్రీన్ ఆఫ్ చేయడం' }], correctIndex: 1, explanation: { en: 'Varied, fair examples help AI learn patterns properly.', te: 'అనేక రకాల సరైన ఉదాహరణలతోనే AI సరిగ్గా నేర్చుకుంటుంది.' } },
            ],
            revisionNotes: [
              { en: 'AI learns patterns from examples (Training Data).', te: 'AI ఉదాహరణల (ట్రైనింగ్ డేటా) నుండి ప్యాటర్న్‌లు నేర్చుకుంటుంది.' },
              { en: 'Be a smart thinker: use AI as a tutor, verify facts, protect privacy.', te: 'AI ను సహాయకుడిగా వాడి, వాస్తవాలను సరిచూసి, గోప్యతను కాపాడుకోవాలి.' },
            ],
          },
        },
        techPending('ai-t2', 'History of AI & Everyday Smart Apps', 'AI చరిత్ర మరియు రోజువారీ యాప్స్', 'Beginner'),
        techPending('ai-t3', 'Computer Vision & Language AI Concepts', 'కంప్యూటర్ విజన్ మరియు లాంగ్వేజ్ AI', 'Intermediate'),
      ],
    },
  ],
};

const codingCourse: SubjectOrCourse = {
  id: 'tech-coding',
  name: 'E. Coding & Programming',
  nameTe: 'కోడింగ్ మరియు ప్రోగ్రామింగ్',
  shortDesc: 'Computational thinking, flowcharts, visual block coding, HTML/CSS, JS, and Python.',
  shortDescTe: 'అల్గారిథమ్స్, ఫ్లోచార్ట్, బ్లాక్ కోడింగ్, HTML, CSS, JS మరియు Python.',
  levelTag: 'Beginner → Advanced',
  chapters: [
    {
      id: 'cod-u1',
      unitNumber: 1,
      title: 'Thinking Like a Programmer',
      titleTe: 'ప్రోగ్రామర్ లాగా ఆలోచించడం',
      topics: [
        {
          id: 'cod-t1',
          title: 'Algorithms, Flowcharts & Interactive Block Sequence',
          titleTe: 'అల్గారిథమ్స్, ఫ్లోచార్ట్ మరియు బ్లాక్ కోడింగ్',
          durationMinutes: 25,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'worksheet',
          lesson: {
            objectives: [
              { en: 'Write step-by-step instructions (algorithms) for daily routines.', te: 'రోజువారీ పనులకు వరుస క్రమ సూచనలు (అల్గారిథమ్) రాయడం.' },
              { en: 'Sequence visual blocks in the interactive rover grid below.', te: 'కింది గ్రిడ్‌లో బ్లాక్ కమాండ్స్‌తో రోవర్‌ను లక్ష్యానికి నడిపించడం.' },
            ],
            introduction: {
              en: 'Coding is simply writing a very clear recipe for a computer! An algorithm is the ordered step list; a flowchart draws those steps with boxes and arrows.',
              te: 'కోడింగ్ అంటే కంప్యూటర్‌కు స్పష్టమైన వంట రెసిపీ లాంటి క్రమ సూచనలు రాయడం!',
            },
            visual: {
              kind: 'svg-coding-flow',
              caption: { en: 'Interactive Mini Block Coder: Click Forward, Turn Left, Turn Right blocks to guide the Star Bot home!', te: 'ఇంటరాక్టివ్ బ్లాక్ కోడర్: కమాండ్ బ్లాక్‌లను జోడించి స్టార్ బాట్‌ను నడిపించండి.' },
            },
            steps: [
              { heading: { en: '1. Sequence (వరుస క్రమం)', te: '1. వరుస క్రమం' }, body: { en: 'Computers read commands top to bottom, one step at a time.', te: 'కంప్యూటర్ ఆదేశాలను పై నుండి కిందికి ఒక్కొక్కటిగా చదువుతుంది.' } },
              { heading: { en: '2. Loops (పునరావృతం)', te: '2. లూప్స్ (మళ్లీ మళ్లీ)' }, body: { en: 'Instead of writing FORWARD four times, say: REPEAT 4 TIMES → FORWARD!', te: 'నాలుగుసార్లు రాయడానికి బదులు REPEAT 4 అని చెబితే చాలు.' } },
              { heading: { en: '3. Next Path: HTML, CSS, JavaScript & Python', te: '3. తదుపరి మార్గం' }, body: { en: 'HTML builds page structure, CSS adds color/layout, JavaScript brings interactivity, and Python teaches data & logic clearly.', te: 'HTML నిర్మాణం, CSS అందం, JavaScript చైతన్యం, Python డేటా లాజిక్ నేర్పిస్తాయి.' } },
            ],
            realLifeExamples: [
              { en: 'Brushing teeth follows an exact sequence: wet brush → add paste → scrub → rinse.', te: 'పళ్లు తోముకోవడం ఒక రోజువారీ అల్గారిథమ్.' },
            ],
            activity: {
              title: { en: 'Draw Your Morning Flowchart', te: 'ఉదయపు ఫ్లోచార్ట్ గీయండి' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Independent activity',
              materials: ['Notebook', 'Pencil'],
              howToIntroduce: { en: 'Use Oval for Start/End, Rectangle for Action, Diamond for Yes/No Choice.', te: 'మొదలు/ముగింపుకు అండాకారం, పనికి దీర్ఘచతురస్రం, నిర్ణయానికి వజ్రాకారం వాడండి.' },
              childParticipation: { en: 'Draw a 5-box chart showing "Is it raining? → Carry umbrella / Wear cap".', te: '"వర్షం పడుతోందా? → గొడుగు తీసుకో / టోపీ పెట్టు" ఫ్లోచార్ట్ గీయండి.' },
              whatChildLearns: { en: 'Visual branching logic (IF/ELSE) before touching typed code.', te: 'కోడింగ్‌కు ముందుగా నిర్ణయ లాజిక్ (IF/ELSE) తెలుసుకుంటారు.' },
              parentGuidance: { en: 'Celebrate debugging! Finding a mistaken step is what real engineers do every day.', te: 'తప్పును కనిపెట్టి సరిదిద్దడం (డిబగ్గింగ్) గొప్ప నైపుణ్యమని ప్రోత్సహించండి.' },
            },
            thinkPrompt: { en: 'Why is fixing a tiny mistake ("bug") in instructions like solving a fun puzzle?', te: 'కోడ్‌లో చిన్న తప్పును ("బగ్") సరిచేయడం పజిల్ లాగా ఎందుకు ఆసక్తికరంగా ఉంటుంది?' },
            fillBlanks: [{ id: 'cod-f1', sentence: { en: 'A mistake in a computer program is called a ___.', te: 'కంప్యూటర్ ప్రోగ్రామ్‌లోని తప్పును ___ అంటారు.' }, answer: 'bug' }],
            matchPairs: [
              { id: 'cm-1', left: 'Algorithm', right: 'Ordered step-by-step recipe' },
              { id: 'cm-2', left: 'Loop', right: 'Repeats steps automatically' },
              { id: 'cm-3', left: 'HTML', right: 'Webpage structure' },
              { id: 'cm-4', left: 'CSS', right: 'Colors & visual layout' },
            ],
            writtenQuestions: [
              { id: 'cod-w1', type: 'short', question: { en: 'Write a 4-step algorithm to make a glass of lemon juice (no-fire).', te: 'నిమ్మరసం చేయడానికి 4 మెట్లు గల అల్గారిథమ్ రాయండి.' }, sampleAnswer: { en: '1. Pour clean water in a glass. 2. Squeeze half a lemon. 3. Add sugar & pinch of salt. 4. Stir well and serve.', te: '1. గ్లాసులో నీరు పోయండి. 2. నిమ్మరసం పిండండి. 3. చక్కెర, చిటికెడు ఉప్పు కలపండి. 4. బాగా కలిపి ఇవ్వండి.' } },
            ],
            quiz: [
              { id: 'cod-q1', question: { en: 'Which shape in a Flowchart asks a Yes/No question?', te: 'ఫ్లోచార్ట్‌లో అవును/కాదు ప్రశ్న అడిగే ఆకారం ఏది?' }, options: [{ en: 'Oval', te: 'అండాకారం' }, { en: 'Diamond', te: 'వజ్రాకారం' }, { en: 'Triangle', te: 'త్రిభుజం' }, { en: 'Dot', te: 'చుక్క' }], correctIndex: 1, explanation: { en: 'Diamonds represent decisions (IF/ELSE branches).', te: 'వజ్రాకారం నిర్ణయం తీసుకునే దశను సూచిస్తుంది.' } },
            ],
            revisionNotes: [
              { en: 'Algorithm = steps; Flowchart = visual map; Bug = error to fix.', te: 'అల్గారిథమ్ = మెట్లు; ఫ్లోచార్ట్ = చిత్రం; బగ్ = తప్పు.' },
            ],
          },
        },
        techPending('cod-t2', 'Scratch-Style Visual Loops & Events', 'విజువల్ లూప్స్ మరియు ఈవెంట్లు', 'Beginner'),
        techPending('cod-t3', 'HTML & CSS Web Page Building', 'HTML మరియు CSS వెబ్ పేజీ నిర్మాణం', 'Intermediate'),
        techPending('cod-t4', 'JavaScript & Python Mini Projects', 'JavaScript మరియు Python మినీ ప్రాజెక్టులు', 'Advanced'),
      ],
    },
  ],
};

const engineeringCourse: SubjectOrCourse = {
  id: 'tech-engineering',
  name: 'F. Engineering Discovery',
  nameTe: 'ఇంజనీరింగ్ అన్వేషణ',
  shortDesc: 'Mechanical, electrical, civil, computer, aerospace engineering & bridge structures.',
  shortDescTe: 'మెకానికల్, ఎలక్ట్రికల్, సివిల్, కంప్యూటర్ మరియు ఏరోస్పేస్ ఇంజనీరింగ్.',
  levelTag: 'Beginner → Advanced',
  chapters: [
    {
      id: 'eng-u1',
      unitNumber: 1,
      title: 'Why Triangles Make Bridges Strong',
      titleTe: 'త్రిభుజాలు వంతెనలను ఎందుకు బలంగా చేస్తాయి',
      topics: [
        {
          id: 'eng-t1',
          title: 'Civil Structures & Truss Triangles',
          titleTe: 'సివిల్ నిర్మాణాలు మరియు త్రిభుజాకార బలం',
          durationMinutes: 25,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'diagram',
          lesson: {
            objectives: [
              { en: 'Compare the strength of a square frame vs a triangle frame.', te: 'చతురస్ర ఫ్రేమ్ మరియు త్రిభుజ ఫ్రేమ్ బలాన్ని పోల్చడం.' },
              { en: 'Recognize the six core branches of engineering.', te: 'ఆరు ప్రధాన ఇంజనీరింగ్ విభాగాలను గుర్తించడం.' },
            ],
            introduction: {
              en: 'Engineers solve real-world problems safely! From bridges that carry trains to satellites orbiting Earth, every great build starts with smart shapes and materials.',
              te: 'ఇంజనీర్లు నిజ జీవిత సమస్యలకు సురక్షిత పరిష్కారాలు కనిపెడతారు!',
            },
            visual: {
              kind: 'svg-engineering-bridges',
              caption: { en: 'Structural Force Comparison: Square frame skews sideways under push, while Truss Triangles spread weight steadily.', te: 'వంతెన బలం పోలిక: త్రిభుజాకార ట్రస్ బరువును సమానంగా పంచుతుంది.' },
            },
            steps: [
              { heading: { en: 'The Triangle Superpower', te: 'త్రిభుజం యొక్క శక్తి' }, body: { en: 'You cannot squish a triangle without bending or breaking a side. That is why railway bridges and tall towers are packed with triangles!', te: 'త్రిభుజం ఆకారాన్ని సులభంగా వంచలేము. అందుకే రైల్వే వంతెనలలో త్రిభుజాలు వాడతారు.' } },
              { heading: { en: 'Engineering Branches', te: 'ఇంజనీరింగ్ విభాగాలు' }, body: { en: 'Civil (bridges/roads), Mechanical (machines/gears), Electrical (power), Electronics (chips), Computer (software), Aerospace (planes/rockets).', te: 'సివిల్, మెకానికల్, ఎలక్ట్రికల్, ఎలక్ట్రానిక్స్, కంప్యూటర్ మరియు ఏరోస్పేస్ ఇంజనీరింగ్.' } },
            ],
            realLifeExamples: [
              { en: 'Look at bicycle frames, roof trusses, and Eiffel Tower — triangles everywhere!', te: 'సైకిల్ ఫ్రేమ్, ఈఫిల్ టవర్ అన్నీ త్రిభుజాకార బలాన్ని వాడతాయి!' },
            ],
            activity: {
              title: { en: 'Toothpick / Paper-Straw Bridge Challenge', te: 'కాగితపు పుల్లల వంతెన పోటీ' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Independent activity',
              materials: ['Paper straws or rolled paper tubes', 'Masking tape', 'Small coins as test weight'],
              howToIntroduce: { en: 'Build one square frame and one triangle frame from paper straws and press gently from above.', te: 'ఒక చతురస్రం, ఒక త్రిభుజం చేసి పై నుండి మెల్లగా నొక్కి తేడా చూడండి.' },
              childParticipation: { en: 'Add diagonal cross-beams to turn your wobbly square into two strong triangles!', te: 'చతురస్రంలో మధ్య ఒక మూల రేఖ చేర్చి రెండు బలమైన త్రిభుజాలు చేయండి!' },
              whatChildLearns: { en: 'Hands-on structural compression, tension, and iterative testing.', te: 'బరువు మరియు నిర్మాణ పరీక్షలను ప్రత్యక్షంగా నేర్చుకుంటారు.' },
              parentGuidance: { en: 'Celebrate redesigning when a first model bends — testing teaches faster than perfection.', te: 'మొదటి ప్రయత్నం వంగిపోతే మళ్లీ నిర్మించడాన్ని ప్రోత్సహించండి.' },
            },
            thinkPrompt: { en: 'If a bicycle frame were built only as a loose square, what might happen when you ride over a bump?', te: 'సైకిల్ ఫ్రేమ్ చతురస్రంగా ఉండి మధ్య త్రిభుజం లేకపోతే ఏమవుతుంది?' },
            fillBlanks: [{ id: 'eng-f1', sentence: { en: '___ engineers design safe bridges, dams, and buildings.', te: 'వంతెనలు, భవనాలు డిజైన్ చేసేవారు ___ ఇంజనీర్లు.' }, answer: 'Civil' }],
            matchPairs: [
              { id: 'engm1', left: 'Civil', right: 'Bridges & buildings' },
              { id: 'engm2', left: 'Aerospace', right: 'Airplanes & rockets' },
              { id: 'engm3', left: 'Mechanical', right: 'Gears & engines' },
              { id: 'engm4', left: 'Computer', right: 'Software & networks' },
            ],
            writtenQuestions: [
              { id: 'eng-w1', type: 'short', question: { en: 'Why are diagonal struts added inside square bridge frames?', te: 'వంతెన చతురస్రాకార చట్రాల్లో మధ్య వాలు కడ్డీలు ఎందుకు పెడతారు?' }, sampleAnswer: { en: 'They divide squares into strong triangles that spread weight evenly.', te: 'చతురస్రాన్ని బలమైన త్రిభుజాలుగా మార్చి బరువును సమానంగా పంచడానికి.' } },
            ],
            quiz: [
              { id: 'eng-q1', question: { en: 'Which polygon shape holds load best without wobbling?', te: 'బరువు మోయడానికి అత్యంత స్థిరమైన ఆకారం ఏది?' }, options: [{ en: 'Circle', te: 'వృత్తం' }, { en: 'Triangle', te: 'త్రిభుజం' }, { en: 'Square', te: 'చతురస్రం' }, { en: 'Hexagon', te: 'షడ్భుజి' }], correctIndex: 1, explanation: { en: 'Triangles lock their side angles rigidly under force.', te: 'త్రిభుజ కోణాలు ఒత్తిడిలో మారవు కాబట్టి చాలా బలంగా ఉంటుంది.' } },
            ],
            revisionNotes: [
              { en: 'Triangles distribute weight safely across bridges and towers.', te: 'త్రిభుజాలు బరువును సమానంగా పంచి నిర్మాణాన్ని బలంగా ఉంచుతాయి.' },
            ],
          },
        },
        techPending('eng-t2', 'Materials, Structures & Innovation Design Cycle', 'పదార్థాలు మరియు ఆవిష్కరణ ప్రక్రియ', 'Intermediate'),
      ],
    },
  ],
};

export const techLevels: AcademyLevel[] = [
  {
    id: 'tech-all-courses',
    name: 'All 6 Technology Courses',
    nameTe: '6 సాంకేతిక కోర్సులు',
    subtitle: 'Safe simulations, beginner-to-advanced labs & projects',
    subjects: [roboticsCourse, droneCourse, electronicsCourse, aiCourse, codingCourse, engineeringCourse],
  },
];
