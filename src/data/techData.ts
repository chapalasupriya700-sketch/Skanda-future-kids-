import type { AcademyLevel, SubjectOrCourse, Topic } from './types.ts';

function techPending(
  id: string,
  title: string,
  titleTe: string,
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced',
): Topic {
  const roboticsLessons: Record<string, Topic['lesson']> = {
    'rob-t4': {
      objectives: [
        { en: 'Explain how an electric motor changes electrical energy into movement.', te: 'విద్యుత్ మోటార్ విద్యుత్ శక్తిని కదలికగా ఎలా మారుస్తుందో వివరించడం.' },
        { en: 'Describe how gears can change speed, turning force and direction.', te: 'గేర్లు వేగం, తిరిగే బలం, దిశను ఎలా మార్చగలవో తెలుసుకోవడం.' },
      ],
      introduction: { en: 'A robot needs a way to move. Motors provide movement, while gears transfer that movement between parts. The right design depends on the job: a robot arm, a small wheeled rover and a clockwork mechanism need different motion.', te: 'రోబో కదలడానికి మోటార్లు అవసరం. గేర్లు ఆ కదలికను ఒక భాగం నుంచి మరొక భాగానికి చేరుస్తాయి. రోబో చేయి, చక్రాల రోవర్, గడియార యంత్రాంగం వంటి వాటికి వేర్వేరు కదలికలు అవసరం.' },
      visual: { kind: 'image-robotics', caption: { en: 'Concept diagram: motor shaft → gear pair → wheel or robot joint.', te: 'భావ చిత్రం: మోటార్ అక్షం → గేర్ల జత → చక్రం లేదా రోబో జాయింట్.' }, labels: ['Motor', 'Gear', 'Wheel', 'Joint'] },
      steps: [
        { heading: { en: '1. What a motor does', te: '1. మోటార్ పని' }, body: { en: 'An electric motor uses electrical energy to produce rotary motion. A controller can switch the motor on or off and, with suitable electronics, control its speed and direction.', te: 'ఎలక్ట్రిక్ మోటార్ విద్యుత్ శక్తిని తిరిగే కదలికగా మారుస్తుంది. కంట్రోలర్ మోటార్‌ను ఆన్ లేదా ఆఫ్ చేయగలదు; తగిన ఎలక్ట్రానిక్స్‌తో వేగం, దిశను నియంత్రించవచ్చు.' } },
        { heading: { en: '2. Why gears are useful', te: '2. గేర్లు ఎందుకు ఉపయోగపడతాయి' }, body: { en: 'A small gear driving a larger gear usually makes the output turn more slowly with greater turning force. A larger gear driving a smaller one usually increases output speed while reducing turning force. The exact result depends on the gear ratio.', te: 'చిన్న గేర్ పెద్ద గేర్‌ను తిప్పితే సాధారణంగా వేగం తగ్గి తిరిగే బలం పెరుగుతుంది. పెద్ద గేర్ చిన్న గేర్‌ను తిప్పితే వేగం పెరిగి బలం తగ్గుతుంది. ఫలితం గేర్ నిష్పత్తిపై ఆధారపడి ఉంటుంది.' } },
        { heading: { en: '3. Match movement to the task', te: '3. పనికి తగిన కదలిక' }, body: { en: 'Wheels are useful for travelling across a floor. Hinges and geared joints help a robot arm bend. A conveyor uses rollers to move objects along a fixed path.', te: 'నేలపై ప్రయాణించడానికి చక్రాలు ఉపయోగపడతాయి. గేర్ జాయింట్లు రోబో చేతిని వంచడానికి సహాయపడతాయి. కన్వేయర్‌లో రోలర్లు వస్తువులను ఒక మార్గంలో కదిలిస్తాయి.' } },
      ],
      realLifeExamples: [
        { en: 'A toy car uses a motor to turn its wheels.', te: 'బొమ్మ కారులో మోటార్ చక్రాలను తిప్పుతుంది.' },
        { en: 'A bicycle gear system helps a rider choose an easier or faster pedalling ratio.', te: 'సైకిల్ గేర్లు తొక్కడం సులభంగా లేదా వేగంగా ఉండే నిష్పత్తిని ఎంచుకోవడానికి సహాయపడతాయి.' },
      ],
      activity: { title: { en: 'Paper gear-ratio reasoning', te: 'కాగితపు గేర్ల నిష్పత్తి ఆలోచన' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-only activity', materials: ['Paper', 'Pencil'], howToIntroduce: { en: 'Draw a small gear with 8 teeth touching a larger gear with 16 teeth.', te: '8 పళ్ల చిన్న గేర్ 16 పళ్ల పెద్ద గేర్‌ను తాకుతున్నట్లు గీయండి.' }, childParticipation: { en: 'Mark one tooth on each gear and reason which gear makes more turns when the small gear turns twice. Do not build a powered mechanism.', te: 'ప్రతి గేర్‌పై ఒక పన్నును గుర్తించి, చిన్న గేర్ రెండుసార్లు తిరిగితే ఏ గేర్ ఎన్ని సార్లు తిరుగుతుందో ఆలోచించండి. విద్యుత్‌తో నడిచే యంత్రాన్ని తయారు చేయవద్దు.' }, whatChildLearns: { en: 'Gear size and tooth count affect output speed and turning force.', te: 'గేర్ పరిమాణం, పళ్ల సంఖ్య అవుట్‌పుట్ వేగం మరియు బలాన్ని ప్రభావితం చేస్తాయి.' }, parentGuidance: { en: 'Use this as a drawing and reasoning exercise; real moving parts require a supervised classroom kit.', te: 'దీనిని చిత్రలేఖనం, ఆలోచనా వ్యాయామంగా చేయండి; కదిలే భాగాలున్న నిజమైన కిట్‌ను ఉపాధ్యాయ పర్యవేక్షణలో మాత్రమే వాడాలి.' } },
      thinkPrompt: { en: 'Why might a slow, strong gear arrangement be better for lifting a light robot arm than a very fast arrangement?', te: 'చిన్న రోబో చేతిని పైకి ఎత్తడానికి చాలా వేగంగా తిరిగే గేర్ కంటే నెమ్మదిగా బలంగా తిరిగే గేర్ ఎందుకు మంచిది?' },
      fillBlanks: [{ id: 'rob-f4a', sentence: { en: 'An electric motor changes electrical energy into ______.', te: 'ఎలక్ట్రిక్ మోటార్ విద్యుత్ శక్తిని ______ గా మారుస్తుంది.' }, answer: 'motion' }],
      matchPairs: [{ id: 'rob-m4a', left: 'Motor', right: 'Produces movement' }, { id: 'rob-m4b', left: 'Gear pair', right: 'Transfers and changes motion' }, { id: 'rob-m4c', left: 'Wheel', right: 'Helps a robot travel' }],
      writtenQuestions: [{ id: 'rob-w4a', type: 'short', question: { en: 'What can a gear pair change?', te: 'గేర్ల జత దేనిని మార్చగలదు?' }, sampleAnswer: { en: 'It can change rotational speed, turning force and direction.', te: 'ఇది తిరిగే వేగం, బలం మరియు దిశను మార్చగలదు.' } }],
      quiz: [{ id: 'rob-q4a', question: { en: 'Which part converts electrical energy into rotary movement?', te: 'విద్యుత్ శక్తిని తిరిగే కదలికగా మార్చేది ఏది?' }, options: [{ en: 'Motor', te: 'మోటార్' }, { en: 'Sticker', te: 'స్టిక్కర్' }, { en: 'Frame', te: 'ఫ్రేమ్' }, { en: 'Wheel cover', te: 'చక్రం కవర్' }], correctIndex: 0, explanation: { en: 'A motor produces movement from electrical energy.', te: 'మోటార్ విద్యుత్ శక్తి నుంచి కదలికను ఉత్పత్తి చేస్తుంది.' } }],
      revisionNotes: [{ en: 'Motors produce movement; gears transfer and modify it.', te: 'మోటార్లు కదలికను ఉత్పత్తి చేస్తాయి; గేర్లు దానిని మార్చి చేరుస్తాయి.' }, { en: 'Gear ratio affects speed and turning force.', te: 'గేర్ నిష్పత్తి వేగం, తిరిగే బలాన్ని ప్రభావితం చేస్తుంది.' }],
      safetyNote: { en: 'This is a concept lesson. Do not put fingers near moving gears or connect motors to mains electricity. Use only age-appropriate educational kits with a trained adult.', te: 'ఇది భావనాత్మక పాఠం. కదిలే గేర్ల దగ్గర వేళ్లు పెట్టకండి; మోటార్లను ఇంటి విద్యుత్‌కు కలపకండి. శిక్షణ పొందిన పెద్దల పర్యవేక్షణలో పిల్లలకు సరిపోయే విద్యా కిట్‌లనే వాడాలి.' },
    },
    'rob-t5': {
      objectives: [
        { en: 'Understand that automation follows a set of instructions.', te: 'ఆటోమేషన్ ఇచ్చిన సూచనలను అనుసరిస్తుందని అర్థం చేసుకోవడం.' },
        { en: 'Read simple IF–THEN rules and identify their condition and action.', te: 'సరళమైన IF–THEN నియమాల్లో పరిస్థితి, చర్యలను గుర్తించడం.' },
      ],
      introduction: { en: 'Automation means using a system to perform a task with limited repeated human input. A simple robot program checks a condition and chooses an action according to a rule.', te: 'ఆటోమేషన్ అంటే మనిషి ప్రతిసారి ఆదేశించకుండా ఒక వ్యవస్థతో పనిని చేయించడం. సరళమైన రోబో ప్రోగ్రామ్ ఒక పరిస్థితిని తనిఖీ చేసి నియమం ప్రకారం చర్యను ఎంచుకుంటుంది.' },
      visual: { kind: 'image-robotics', caption: { en: 'Flow: read sensor → check condition → choose a safe action → check again.', te: 'క్రమం: సెన్సార్ చదవడం → పరిస్థితి తనిఖీ → సురక్షిత చర్య → మళ్లీ తనిఖీ.' }, labels: ['Input', 'IF condition', 'THEN action', 'Repeat'] },
      steps: [
        { heading: { en: '1. Condition and action', te: '1. పరిస్థితి మరియు చర్య' }, body: { en: 'In “IF the light is low, THEN turn on the lamp”, the condition is “light is low” and the action is “turn on the lamp”.', te: '“వెలుతురు తక్కువగా ఉంటే, దీపాన్ని వెలిగించు” అనే వాక్యంలో వెలుతురు తక్కువగా ఉండటం పరిస్థితి; దీపాన్ని వెలిగించడం చర్య.' } },
        { heading: { en: '2. Sensors provide information', te: '2. సెన్సార్లు సమాచారం ఇస్తాయి' }, body: { en: 'A light sensor can report bright or dim conditions. A temperature sensor can report whether a measured value is above or below a chosen setting. The program uses these readings; sensors do not make decisions by themselves.', te: 'లైట్ సెన్సార్ వెలుతురు ఎక్కువగా ఉందా తక్కువగా ఉందా చెబుతుంది. ఉష్ణోగ్రత సెన్సార్ కొలిచిన విలువ నిర్ణయించిన స్థాయి కంటే ఎక్కువా తక్కువా చెబుతుంది. ప్రోగ్రామ్ ఈ సమాచారాన్ని ఉపయోగిస్తుంది; సెన్సార్లు స్వయంగా నిర్ణయాలు తీసుకోవు.' } },
        { heading: { en: '3. Test the rule safely', te: '3. నియమాన్ని సురక్షితంగా పరీక్షించండి' }, body: { en: 'Write the rule in plain language first. Check what should happen when the condition is true and when it is false. Consider what the system should do if a sensor gives no reading.', te: 'ముందుగా నియమాన్ని సాధారణ భాషలో రాయండి. పరిస్థితి నిజమైనప్పుడు, అబద్ధమైనప్పుడు ఏమి జరగాలో చూడండి. సెన్సార్ సమాచారం ఇవ్వకపోతే వ్యవస్థ ఏమి చేయాలో కూడా ఆలోచించండి.' } },
      ],
      realLifeExamples: [{ en: 'A thermostat may switch a heating or cooling system according to a set temperature.', te: 'థర్మోస్టాట్ నిర్ణయించిన ఉష్ణోగ్రత ఆధారంగా వేడి లేదా చల్లదన వ్యవస్థను ఆన్ చేయవచ్చు.' }, { en: 'A pedestrian crossing signal changes according to its programmed timing and control system.', te: 'పాదచారుల సిగ్నల్ ప్రోగ్రామ్ చేసిన సమయం, నియంత్రణ వ్యవస్థ ప్రకారం మారుతుంది.' }],
      activity: { title: { en: 'Write three IF–THEN rules', te: 'మూడు IF–THEN నియమాలు రాయండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-based activity', materials: ['Paper', 'Pencil'], howToIntroduce: { en: 'Discuss familiar examples such as a dark room, a rainy day and a full classroom bin.', te: 'చీకటి గది, వర్షపు రోజు, నిండిన తరగతి గది చెత్తబుట్ట వంటి ఉదాహరణలను చర్చించండి.' }, childParticipation: { en: 'Write one IF–THEN rule for each example and underline the condition once and the action twice.', te: 'ప్రతి ఉదాహరణకు ఒక IF–THEN నియమం రాసి పరిస్థితికి ఒక గీత, చర్యకు రెండు గీతలు వేయండి.' }, whatChildLearns: { en: 'A clear automation rule contains a condition and an action.', te: 'స్పష్టమైన ఆటోమేషన్ నియమంలో పరిస్థితి, చర్య ఉంటాయి.' }, parentGuidance: { en: 'Ask the learner to explain what happens when the condition is not met.', te: 'పరిస్థితి నెరవేరనప్పుడు ఏమవుతుందో విద్యార్థిని వివరించమని అడగండి.' } },
      thinkPrompt: { en: 'Why should a robot have a safe response when a sensor reading is missing or unreliable?', te: 'సెన్సార్ సమాచారం అందకపోయినా లేదా నమ్మదగినది కాకపోయినా రోబోకు సురక్షిత స్పందన ఎందుకు ఉండాలి?' },
      fillBlanks: [{ id: 'rob-f5a', sentence: { en: 'In an IF–THEN rule, IF introduces the ______.', te: 'IF–THEN నియమంలో IF ______ ను సూచిస్తుంది.' }, answer: 'condition' }],
      matchPairs: [{ id: 'rob-m5a', left: 'IF', right: 'Condition' }, { id: 'rob-m5b', left: 'THEN', right: 'Action' }, { id: 'rob-m5c', left: 'Sensor', right: 'Provides a reading' }],
      writtenQuestions: [{ id: 'rob-w5a', type: 'short', question: { en: 'Write an IF–THEN rule for switching on a lamp when a room is dark.', te: 'గది చీకటిగా ఉన్నప్పుడు దీపం వెలిగే IF–THEN నియమం రాయండి.' }, sampleAnswer: { en: 'IF the room is dark, THEN switch on the lamp.', te: 'గది చీకటిగా ఉంటే, దీపాన్ని వెలిగించు.' } }],
      quiz: [{ id: 'rob-q5a', question: { en: 'In “IF it rains, THEN take an umbrella”, what is the condition?', te: '“వర్షం పడితే గొడుగు తీసుకో” అనే నియమంలో పరిస్థితి ఏది?' }, options: [{ en: 'Take an umbrella', te: 'గొడుగు తీసుకోవడం' }, { en: 'It rains', te: 'వర్షం పడటం' }, { en: 'Walk quickly', te: 'త్వరగా నడవడం' }, { en: 'Close a book', te: 'పుస్తకం మూయడం' }], correctIndex: 1, explanation: { en: 'The condition is the part after IF.', te: 'IF తరువాత వచ్చే భాగమే పరిస్థితి.' } }],
      revisionNotes: [{ en: 'IF describes a condition; THEN describes the action.', te: 'IF పరిస్థితిని; THEN చర్యను సూచిస్తుంది.' }, { en: 'Always consider safe behaviour when inputs are missing.', te: 'సమాచారం అందనప్పుడు సురక్షిత ప్రవర్తనను ముందుగానే ఆలోచించాలి.' }],
      safetyNote: { en: 'Learn the logic with paper examples or an offline simulator. Do not connect student projects to household appliances or safety-critical equipment.', te: 'కాగితపు ఉదాహరణలు లేదా ఆఫ్‌లైన్ సిమ్యులేటర్‌తో లాజిక్ నేర్చుకోండి. విద్యార్థుల ప్రాజెక్టులను ఇంటి విద్యుత్ పరికరాలకు లేదా భద్రతకు కీలకమైన పరికరాలకు కలపకండి.' },
    },
    'rob-t6': {
      objectives: [
        { en: 'Plan a small robotics learning project by defining a problem, input, rule and output.', te: 'సమస్య, ఇన్‌పుట్, నియమం, అవుట్‌పుట్‌ను నిర్ణయించి చిన్న రోబోటిక్స్ అభ్యాస ప్రాజెక్టును రూపొందించడం.' },
        { en: 'Explain why testing, documentation and adult supervision matter.', te: 'పరీక్ష, నమోదు, పెద్దల పర్యవేక్షణ ఎందుకు ముఖ్యమో వివరించడం.' },
      ],
      introduction: { en: 'A good robotics project begins with a useful question, not with buying parts. Learners can first model the idea on paper or in a simulator, then discuss whether an age-appropriate classroom kit could demonstrate it safely.', te: 'మంచి రోబోటిక్స్ ప్రాజెక్టు వస్తువులు కొనడంతో కాకుండా ఉపయోగకరమైన ప్రశ్నతో మొదలవుతుంది. ముందుగా కాగితంపై లేదా సిమ్యులేటర్‌లో ఆలోచనను రూపొందించి, తరగతి గది విద్యా కిట్‌తో సురక్షితంగా చూపించగలమా అని పరిశీలించాలి.' },
      visual: { kind: 'image-robotics', caption: { en: 'Project planning board: problem → input → rule → output → test → improve.', te: 'ప్రాజెక్టు ప్రణాళిక: సమస్య → ఇన్‌పుట్ → నియమం → అవుట్‌పుట్ → పరీక్ష → మెరుగుదల.' }, labels: ['Problem', 'Input', 'Rule', 'Output', 'Test'] },
      steps: [
        { heading: { en: '1. Choose a small, safe problem', te: '1. చిన్న, సురక్షిత సమస్యను ఎంచుకోండి' }, body: { en: 'Examples include sorting picture cards, showing a light-level indicator in a simulator, or planning a pretend delivery route on a map. Avoid projects involving sharp tools, heat, high speed or heavy loads.', te: 'చిత్ర కార్డులను వర్గీకరించడం, సిమ్యులేటర్‌లో వెలుతురు సూచిక చూపించడం, మ్యాప్‌పై ఊహాత్మక సరుకు మార్గం రూపొందించడం వంటి ఉదాహరణలను ఎంచుకోండి. పదునైన పరికరాలు, వేడి, అధిక వేగం లేదా బరువైన లోడ్లున్న ప్రాజెక్టులను నివారించండి.' } },
        { heading: { en: '2. Draw the system', te: '2. వ్యవస్థను గీయండి' }, body: { en: 'Label the input, the rule or program, and the output. For example, a simulated plant monitor reads a pretend soil-moisture value and displays a message such as “check the plant”.', te: 'ఇన్‌పుట్, నియమం లేదా ప్రోగ్రామ్, అవుట్‌పుట్‌లకు పేర్లు పెట్టండి. ఉదాహరణకు, ఊహాత్మక మొక్క పర్యవేక్షణ సిమ్యులేటర్ మట్టి తేమ విలువను చదివి “మొక్కను పరిశీలించండి” అనే సందేశం చూపిస్తుంది.' } },
        { heading: { en: '3. Test and improve', te: '3. పరీక్షించి మెరుగుపరచండి' }, body: { en: 'Try several sample inputs, record the expected output and compare it with the result. If the result is confusing, make the rule clearer. Record limitations as well as successes.', te: 'కొన్ని నమూనా ఇన్‌పుట్‌లను ప్రయత్నించి, రావాల్సిన అవుట్‌పుట్‌ను రాసి ఫలితంతో పోల్చండి. ఫలితం స్పష్టంగా లేకపోతే నియమాన్ని మెరుగుపరచండి. విజయాలతో పాటు పరిమితులను కూడా నమోదు చేయండి.' } },
      ],
      realLifeExamples: [{ en: 'A classroom recycling sorter can be modelled with picture cards and category labels.', te: 'తరగతి గది రీసైక్లింగ్ వర్గీకరణను చిత్ర కార్డులు, వర్గాల పేర్లతో నమూనాగా చూపవచ్చు.' }, { en: 'A simulated greenhouse monitor can display a reminder when a sample value is low.', te: 'సిమ్యులేటెడ్ గ్రీన్‌హౌస్ పర్యవేక్షణలో నమూనా విలువ తక్కువగా ఉన్నప్పుడు గుర్తుచేసే సందేశం చూపవచ్చు.' }],
      activity: { title: { en: 'Design a paper robot helper', te: 'కాగితపు రోబో సహాయకుడిని రూపొందించండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper design activity', materials: ['Paper', 'Pencil', 'Colour pencils'], howToIntroduce: { en: 'Ask: what small classroom task could a robot help with safely?', te: 'తరగతి గదిలో రోబో సురక్షితంగా సహాయపడగల చిన్న పని ఏది అని అడగండి.' }, childParticipation: { en: 'Draw the robot, label one pretend input, write one IF–THEN rule and show its output. Present the design without building a powered machine.', te: 'రోబోను గీయండి, ఒక ఊహాత్మక ఇన్‌పుట్‌కు పేరు పెట్టండి, ఒక IF–THEN నియమం రాసి అవుట్‌పుట్ చూపండి. విద్యుత్‌తో నడిచే యంత్రాన్ని తయారు చేయకుండా నమూనాను వివరించండి.' }, whatChildLearns: { en: 'A project connects a real problem to inputs, logic and outputs.', te: 'ఒక ప్రాజెక్టు నిజమైన సమస్యను ఇన్‌పుట్‌లు, లాజిక్, అవుట్‌పుట్‌లతో కలుపుతుంది.' }, parentGuidance: { en: 'Review the design with the learner. Any physical kit activity must be selected and supervised by a trained adult.', te: 'విద్యార్థితో నమూనాను పరిశీలించండి. నిజమైన కిట్‌తో చేసే పని శిక్షణ పొందిన పెద్దలు ఎంచుకుని పర్యవేక్షించాలి.' } },
      thinkPrompt: { en: 'How could you tell whether your robot design actually solves the problem it was made for?', te: 'మీ రోబో నమూనా తాను రూపొందించిన సమస్యను నిజంగా పరిష్కరిస్తుందో ఎలా తెలుసుకుంటారు?' },
      fillBlanks: [{ id: 'rob-f6a', sentence: { en: 'A project should be tested with different sample ______.', te: 'ప్రాజెక్టును వేర్వేరు నమూనా ______ తో పరీక్షించాలి.' }, answer: 'inputs' }],
      matchPairs: [{ id: 'rob-m6a', left: 'Problem', right: 'What needs to be solved' }, { id: 'rob-m6b', left: 'Input', right: 'Information entering the system' }, { id: 'rob-m6c', left: 'Output', right: 'What the system produces' }],
      writtenQuestions: [{ id: 'rob-w6a', type: 'short', question: { en: 'Name four parts of a simple robotics project plan.', te: 'సరళమైన రోబోటిక్స్ ప్రాజెక్టు ప్రణాళికలోని నాలుగు భాగాలు రాయండి.' }, sampleAnswer: { en: 'Problem, input, rule or program, and output; then test and improve.', te: 'సమస్య, ఇన్‌పుట్, నియమం లేదా ప్రోగ్రామ్, అవుట్‌పుట్; తరువాత పరీక్షించి మెరుగుపరచాలి.' } }],
      quiz: [{ id: 'rob-q6a', question: { en: 'What should learners do before building a robotics project?', te: 'రోబోటిక్స్ ప్రాజెక్టు నిర్మించే ముందు విద్యార్థులు ఏమి చేయాలి?' }, options: [{ en: 'Define the problem and plan the system', te: 'సమస్యను నిర్వచించి వ్యవస్థను ప్రణాళిక చేయాలి' }, { en: 'Use household electricity', te: 'ఇంటి విద్యుత్తును వాడాలి' }, { en: 'Skip testing', te: 'పరీక్షను వదిలేయాలి' }, { en: 'Choose parts without a purpose', te: 'ఉద్దేశం లేకుండా భాగాలు ఎంచుకోవాలి' }], correctIndex: 0, explanation: { en: 'Planning helps make the project useful, testable and safer.', te: 'ప్రణాళిక ప్రాజెక్టును ఉపయోగకరంగా, పరీక్షించగలిగేలా, సురక్షితంగా చేస్తుంది.' } }],
      revisionNotes: [{ en: 'Start with a problem and draw the input–logic–output system.', te: 'సమస్యతో మొదలుపెట్టి ఇన్‌పుట్–లాజిక్–అవుట్‌పుట్ వ్యవస్థను గీయండి.' }, { en: 'Test different cases, record results and improve the design.', te: 'వేర్వేరు పరిస్థితుల్లో పరీక్షించి ఫలితాలు రాసి నమూనాను మెరుగుపరచండి.' }],
      safetyNote: { en: 'This activity is intentionally paper-based. Any real kit must be age-appropriate and handled only with trained adult supervision. Never use mains electricity, blades, soldering tools or flying devices as a child project.', te: 'ఈ కార్యకలాపం ఉద్దేశపూర్వకంగా కాగితంపై మాత్రమే ఉంటుంది. నిజమైన కిట్ వయసుకు తగినదై, శిక్షణ పొందిన పెద్దల పర్యవేక్షణలోనే వాడాలి. ఇంటి విద్యుత్, బ్లేడ్లు, సోల్డరింగ్ పరికరాలు లేదా ఎగిరే పరికరాలను పిల్లల ప్రాజెక్టుగా వాడకూడదు.' },
    },
  };

  const droneLessons: Record<string, Topic['lesson']> = {
    'drn-t2': {
      objectives: [
        { en: 'Describe the development of unmanned aircraft in broad historical terms.', te: 'మానవరహిత విమానాల అభివృద్ధిని సాధారణ చారిత్రక కోణంలో వివరించడం.' },
        { en: 'Identify beneficial civilian uses and explain why safe, lawful operation matters.', te: 'పౌర ఉపయోగాలను గుర్తించి, సురక్షితమైన చట్టబద్ధ వినియోగం ఎందుకు ముఖ్యమో వివరించడం.' },
      ],
      introduction: { en: 'A drone is an aircraft that can fly without a person sitting inside it. Some are remotely supervised, while others can follow pre-planned computer instructions. Over time, improvements in sensors, batteries, cameras and computing have made drones useful for carefully selected tasks.', te: 'డ్రోన్ అంటే అందులో మనిషి కూర్చోకుండా ఎగిరే విమానం. కొన్ని పరికరాలను దూరం నుంచి పర్యవేక్షిస్తారు; మరికొన్ని ముందుగా రూపొందించిన కంప్యూటర్ సూచనలను అనుసరిస్తాయి. సెన్సార్లు, బ్యాటరీలు, కెమెరాలు, కంప్యూటింగ్ అభివృద్ధితో డ్రోన్లు కొన్ని పనులకు ఉపయోగపడుతున్నాయి.' },
      visual: { kind: 'image-drone', caption: { en: 'Timeline concept: early unmanned aircraft → compact camera drones → specialised survey and research systems.', te: 'కాలక్రమ భావన: తొలి మానవరహిత విమానాలు → చిన్న కెమెరా డ్రోన్లు → ప్రత్యేక సర్వే, పరిశోధనా వ్యవస్థలు.' }, labels: ['History', 'Sensors', 'Camera', 'Research'] },
      steps: [
        { heading: { en: '1. Early development', te: '1. తొలి అభివృద్ధి' }, body: { en: 'Unmanned aircraft were first developed for specialised government and research purposes. Early systems were large and limited. Modern miniaturised electronics made smaller civilian systems possible.', te: 'మానవరహిత విమానాలు మొదట ప్రత్యేక ప్రభుత్వ, పరిశోధనా అవసరాల కోసం అభివృద్ధి చెందాయి. తొలి వ్యవస్థలు పెద్దవిగా, పరిమిత సామర్థ్యంతో ఉండేవి. చిన్న ఎలక్ట్రానిక్స్ అభివృద్ధితో పౌర అవసరాల డ్రోన్లు సాధ్యమయ్యాయి.' } },
        { heading: { en: '2. Helpful civilian applications', te: '2. ఉపయోగకరమైన పౌర వినియోగాలు' }, body: { en: 'Approved professional teams may use drones to survey land, inspect certain structures, document environmental change, support disaster assessment and capture images for approved media work.', te: 'అనుమతి పొందిన నిపుణుల బృందాలు భూమి సర్వే, కొన్ని నిర్మాణాల పరిశీలన, పర్యావరణ మార్పుల నమోదు, విపత్తు అంచనా, అనుమతితో మీడియా చిత్రీకరణకు డ్రోన్లను ఉపయోగించవచ్చు.' } },
        { heading: { en: '3. Limits and responsibility', te: '3. పరిమితులు మరియు బాధ్యత' }, body: { en: 'A drone is not a toy for every location. Privacy, airspace, weather, people nearby and local rules all matter. A trained, authorised adult must take responsibility for any real-world operation.', te: 'ప్రతి ప్రదేశంలో డ్రోన్‌ను బొమ్మలా వాడకూడదు. గోప్యత, గగనతల నియమాలు, వాతావరణం, సమీపంలోని ప్రజలు, స్థానిక నిబంధనలు ముఖ్యం. నిజ జీవిత వినియోగానికి శిక్షణ పొందిన, అనుమతి ఉన్న పెద్దలే బాధ్యత వహించాలి.' } },
      ],
      realLifeExamples: [{ en: 'Survey teams can create maps to help plan roads or study land changes.', te: 'సర్వే బృందాలు రహదారుల ప్రణాళికకు లేదా భూమి మార్పుల అధ్యయనానికి మ్యాప్‌లు రూపొందించవచ్చు.' }, { en: 'Disaster response teams may use approved aerial images to understand which areas need help.', te: 'విపత్తు సహాయక బృందాలు ఏ ప్రాంతాలకు సహాయం అవసరమో తెలుసుకోవడానికి అనుమతితో తీసిన వైమానిక చిత్రాలను ఉపయోగించవచ్చు.' }],
      activity: { title: { en: 'Drone history and uses timeline', te: 'డ్రోన్ చరిత్ర మరియు ఉపయోగాల కాలక్రమం' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-based learning', materials: ['Paper', 'Pencil', 'Colour pencils'], howToIntroduce: { en: 'Draw a three-part timeline: early unmanned aircraft, modern compact systems, and specialised civilian uses.', te: 'మూడు భాగాల కాలక్రమం గీయండి: తొలి మానవరహిత విమానాలు, ఆధునిక చిన్న వ్యవస్థలు, ప్రత్యేక పౌర వినియోగాలు.' }, childParticipation: { en: 'Add one sentence and one labelled drawing to each part. Mark which uses need trained professionals and permission.', te: 'ప్రతి భాగానికి ఒక వాక్యం, పేర్లు పెట్టిన చిత్రం జోడించండి. ఏ వినియోగాలకు నిపుణులు, అనుమతి అవసరమో గుర్తించండి.' }, whatChildLearns: { en: 'Technology changes over time and must be used responsibly.', te: 'సాంకేతికత కాలక్రమంలో మారుతుంది; బాధ్యతగా ఉపయోగించాలి.' }, parentGuidance: { en: 'Discuss helpful uses without attempting to operate a drone.', te: 'డ్రోన్ నడపకుండా దాని ఉపయోగాల గురించి చర్చించండి.' } },
      thinkPrompt: { en: 'Why might a drone be useful for observing a flood-affected area, and what privacy concerns should be considered?', te: 'వరద ప్రభావిత ప్రాంతాన్ని గమనించడానికి డ్రోన్ ఎందుకు ఉపయోగపడవచ్చు? గోప్యతకు సంబంధించిన ఏ జాగ్రత్తలు అవసరం?' },
      fillBlanks: [{ id: 'drn-f2a', sentence: { en: 'A drone is an aircraft with no pilot sitting ______ it.', te: 'డ్రోన్‌లో పైలట్ ______ కూర్చొని ఉండడు.' }, answer: 'inside' }],
      matchPairs: [{ id: 'drn-m2a', left: 'Survey', right: 'Land measurement and mapping' }, { id: 'drn-m2b', left: 'Disaster assessment', right: 'Observing affected areas' }, { id: 'drn-m2c', left: 'Privacy', right: 'Respecting people and their spaces' }],
      writtenQuestions: [{ id: 'drn-w2a', type: 'short', question: { en: 'Write two useful civilian applications of drones.', te: 'డ్రోన్ల రెండు ఉపయోగకరమైన పౌర వినియోగాలు రాయండి.' }, sampleAnswer: { en: 'Land surveying and approved disaster-area assessment are two examples.', te: 'భూమి సర్వే, అనుమతితో విపత్తు ప్రాంతాల అంచనా రెండు ఉదాహరణలు.' } }],
      quiz: [{ id: 'drn-q2a', question: { en: 'Who should be responsible for real-world drone operation?', te: 'నిజ జీవితంలో డ్రోన్ వినియోగానికి ఎవరు బాధ్యత వహించాలి?' }, options: [{ en: 'An authorised, trained adult', te: 'అనుమతి ఉన్న శిక్షణ పొందిన పెద్దలు' }, { en: 'Any young child alone', te: 'ఒంటరిగా ఉన్న చిన్నపిల్ల' }, { en: 'Nobody', te: 'ఎవరూ కాదు' }, { en: 'A passer-by', te: 'దారిన వెళ్లేవారు' }], correctIndex: 0, explanation: { en: 'Real operations require responsible, authorised supervision.', te: 'నిజమైన వినియోగానికి బాధ్యతగల అనుమతి పొందిన పర్యవేక్షణ అవసరం.' } }],
      revisionNotes: [{ en: 'Drones are unmanned aircraft used for selected tasks.', te: 'డ్రోన్లు కొన్ని ప్రత్యేక పనులకు ఉపయోగించే మానవరహిత విమానాలు.' }, { en: 'Privacy, airspace rules and trained supervision are essential.', te: 'గోప్యత, గగనతల నియమాలు, శిక్షణ పొందిన పర్యవేక్షణ తప్పనిసరి.' }],
      safetyNote: { en: 'This lesson is for classroom awareness only. Children should use diagrams or simulations, not operate real drones. Never fly near airports, crowds, roads, emergency scenes or private spaces.', te: 'ఈ పాఠం తరగతి గది అవగాహన కోసం మాత్రమే. పిల్లలు చిత్రాలు లేదా సిమ్యులేటర్లను మాత్రమే ఉపయోగించాలి; నిజమైన డ్రోన్లను నడపకూడదు. విమానాశ్రయాలు, జనసమూహాలు, రహదారులు, అత్యవసర ప్రాంతాలు లేదా వ్యక్తిగత ప్రదేశాల దగ్గర ఎగరవేయకూడదు.' },
    },
    'drn-t3': {
      objectives: [
        { en: 'Explain how aerial images can support farming, photography and mapping.', te: 'వైమానిక చిత్రాలు వ్యవసాయం, ఫోటోగ్రఫీ, మ్యాపింగ్‌కు ఎలా సహాయపడతాయో వివరించడం.' },
        { en: 'Recognise that image interpretation needs context and expert checks.', te: 'చిత్రాల అర్థాన్ని తెలుసుకోవడానికి సందర్భం, నిపుణుల తనిఖీ అవసరమని గుర్తించడం.' },
      ],
      introduction: { en: 'Aerial images provide a view from above. When collected by authorised teams and interpreted carefully, they can help people observe large areas that are difficult to inspect from the ground.', te: 'వైమానిక చిత్రాలు పై నుంచి ప్రాంతాన్ని చూపిస్తాయి. అనుమతి పొందిన బృందాలు వాటిని సేకరించి జాగ్రత్తగా విశ్లేషిస్తే, నేల నుంచి పరిశీలించడం కష్టమైన పెద్ద ప్రాంతాలను అర్థం చేసుకోవచ్చు.' },
      visual: { kind: 'image-drone', caption: { en: 'Three example image products: crop observation, approved photography and a labelled map.', te: 'మూడు చిత్రాల ఉదాహరణలు: పంట పరిశీలన, అనుమతితో ఫోటోగ్రఫీ, పేర్లు పెట్టిన మ్యాప్.' }, labels: ['Agriculture', 'Photography', 'Mapping'] },
      steps: [
        { heading: { en: '1. Agriculture', te: '1. వ్యవసాయం' }, body: { en: 'Aerial images may help trained agricultural teams notice differences in crop growth, water distribution or storm damage. Images are clues, not a diagnosis; field visits and expert advice are still needed.', te: 'వైమానిక చిత్రాలు పంట పెరుగుదల, నీటి పంపిణీ లేదా తుఫాను నష్టాల్లో తేడాలను గుర్తించడానికి వ్యవసాయ నిపుణులకు సహాయపడవచ్చు. చిత్రాలు సూచనలు మాత్రమే; పొలంలో పరిశీలన, నిపుణుల సలహా కూడా అవసరం.' } },
        { heading: { en: '2. Photography', te: '2. ఫోటోగ్రఫీ' }, body: { en: 'An aerial photograph can show the layout of a landscape or event. It must be collected with permission, respecting people’s privacy and any location restrictions.', te: 'వైమానిక ఫోటో ఒక ప్రదేశం లేదా కార్యక్రమం ఆకృతిని చూపగలదు. దాన్ని అనుమతితోనే తీసి, ప్రజల గోప్యతను మరియు ప్రదేశ పరిమితులను గౌరవించాలి.' } },
        { heading: { en: '3. Mapping', te: '3. మ్యాపింగ్' }, body: { en: 'Mapping specialists combine many correctly collected images with location information to make a map. They check scale, alignment and image quality before using it for planning.', te: 'మ్యాపింగ్ నిపుణులు సరిగ్గా సేకరించిన అనేక చిత్రాలను స్థాన సమాచారంతో కలిపి మ్యాప్ తయారు చేస్తారు. ప్రణాళికలో ఉపయోగించే ముందు పరిమాణ నిష్పత్తి, అమరిక, చిత్ర నాణ్యతను తనిఖీ చేస్తారు.' } },
      ],
      realLifeExamples: [{ en: 'A farming adviser may compare seasonal field images to discuss crop changes with a farmer.', te: 'వ్యవసాయ సలహాదారు వేర్వేరు కాలాల పొలాల చిత్రాలను పోల్చి రైతుతో పంట మార్పుల గురించి చర్చించవచ్చు.' }, { en: 'A city planner may use an approved map to study green spaces and road layouts.', te: 'నగర ప్రణాళిక నిపుణుడు పచ్చని ప్రదేశాలు, రహదారి అమరికలను అధ్యయనం చేయడానికి అనుమతితో రూపొందించిన మ్యాప్‌ను ఉపయోగించవచ్చు.' }],
      activity: { title: { en: 'Make a classroom map from a drawing', te: 'చిత్రంతో తరగతి గది మ్యాప్ తయారు చేయండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper drawing activity', materials: ['Paper', 'Pencil', 'Ruler'], howToIntroduce: { en: 'Draw a simple imaginary farm or school garden from a top-down view.', te: 'ఊహాత్మక పొలం లేదా పాఠశాల తోటను పై నుంచి చూసినట్లుగా గీయండి.' }, childParticipation: { en: 'Add a title, a north arrow, a simple legend and labels for paths, plants and water areas. Use no real location or personal information.', te: 'శీర్షిక, ఉత్తర దిశ బాణం, సూచిక, దారులు, మొక్కలు, నీటి ప్రాంతాలకు పేర్లు జోడించండి. నిజమైన ప్రదేశం లేదా వ్యక్తిగత సమాచారాన్ని ఉపయోగించవద్దు.' }, whatChildLearns: { en: 'Maps use symbols, labels and direction to communicate spatial information.', te: 'మ్యాప్‌లు ప్రదేశ సమాచారాన్ని తెలియజేయడానికి చిహ్నాలు, పేర్లు, దిశలను ఉపయోగిస్తాయి.' }, parentGuidance: { en: 'Keep the activity imaginary and discuss how maps can help planning.', te: 'కార్యకలాపాన్ని ఊహాత్మకంగా ఉంచి మ్యాప్‌లు ప్రణాళికకు ఎలా సహాయపడతాయో చర్చించండి.' } },
      thinkPrompt: { en: 'Why should a farmer check a field in person instead of relying only on an aerial image?', te: 'వైమానిక చిత్రంపై మాత్రమే ఆధారపడకుండా రైతు పొలాన్ని స్వయంగా ఎందుకు పరిశీలించాలి?' },
      fillBlanks: [{ id: 'drn-f3a', sentence: { en: 'A map uses symbols and ______ to explain places.', te: 'ప్రదేశాలను వివరించడానికి మ్యాప్ చిహ్నాలు, ______ ఉపయోగిస్తుంది.' }, answer: 'labels' }],
      matchPairs: [{ id: 'drn-m3a', left: 'Crop observation', right: 'Notice patterns in fields' }, { id: 'drn-m3b', left: 'Aerial photography', right: 'Images from above' }, { id: 'drn-m3c', left: 'Map legend', right: 'Explains symbols' }],
      writtenQuestions: [{ id: 'drn-w3a', type: 'short', question: { en: 'Why are aerial images not enough to make every farming decision?', te: 'వ్యవసాయ నిర్ణయాలన్నింటికీ వైమానిక చిత్రాలు మాత్రమే ఎందుకు సరిపోవు?' }, sampleAnswer: { en: 'Images provide clues, but field checks and expert knowledge are needed to confirm conditions.', te: 'చిత్రాలు సూచనలు మాత్రమే ఇస్తాయి; పరిస్థితిని నిర్ధారించడానికి పొల పరిశీలన, నిపుణుల జ్ఞానం అవసరం.' } }],
      quiz: [{ id: 'drn-q3a', question: { en: 'What does a map legend explain?', te: 'మ్యాప్‌లో లెజెండ్ దేనిని వివరిస్తుంది?' }, options: [{ en: 'The meaning of symbols', te: 'చిహ్నాల అర్థం' }, { en: 'The weather tomorrow', te: 'రేపటి వాతావరణం' }, { en: 'A camera battery', te: 'కెమెరా బ్యాటరీ' }, { en: 'A person’s password', te: 'వ్యక్తి పాస్‌వర్డ్' }], correctIndex: 0, explanation: { en: 'A legend tells readers what map symbols represent.', te: 'మ్యాప్ చిహ్నాలు దేనిని సూచిస్తాయో లెజెండ్ చెబుతుంది.' } }],
      revisionNotes: [{ en: 'Aerial images can support crop observation, approved photography and mapping.', te: 'వైమానిక చిత్రాలు పంట పరిశీలన, అనుమతితో ఫోటోగ్రఫీ, మ్యాపింగ్‌కు సహాయపడతాయి.' }, { en: 'Verify image-based observations with field checks and expert advice.', te: 'చిత్రాల ఆధారిత పరిశీలనలను ప్రత్యక్ష తనిఖీ, నిపుణుల సలహాతో నిర్ధారించాలి.' }],
      safetyNote: { en: 'Use sample images and imaginary maps for learning. Do not collect images of people, homes or private places. Real aerial data collection is for authorised adults following applicable rules.', te: 'అభ్యాసానికి నమూనా చిత్రాలు, ఊహాత్మక మ్యాప్‌లను వాడండి. వ్యక్తులు, ఇళ్లు లేదా వ్యక్తిగత ప్రదేశాల చిత్రాలు సేకరించవద్దు. నిజమైన వైమానిక సమాచార సేకరణ వర్తించే నియమాలను పాటించే అనుమతి పొందిన పెద్దల పని.' },
    },
    'drn-t4': {
      objectives: [
        { en: 'Understand that drone use is governed by aviation and privacy rules.', te: 'డ్రోన్ వినియోగం విమానయాన, గోప్యతా నియమాలకు లోబడి ఉంటుందని అర్థం చేసుకోవడం.' },
        { en: 'Identify broad future trends without attempting to operate a drone.', te: 'డ్రోన్ నడపడానికి ప్రయత్నించకుండా భవిష్యత్ సాంకేతిక ధోరణులను గుర్తించడం.' },
      ],
      introduction: { en: 'Drones share airspace with other aircraft and people on the ground. Rules help protect aviation, privacy and public safety. In India, operators must check current official requirements before any real operation; rules can change.', te: 'డ్రోన్లు ఇతర విమానాలు, నేలపై ఉన్న ప్రజలతో గగనతలాన్ని పంచుకుంటాయి. విమానయాన భద్రత, గోప్యత, ప్రజల రక్షణ కోసం నియమాలు ఉంటాయి. భారతదేశంలో నిజమైన వినియోగానికి ముందు ప్రస్తుత అధికారిక నిబంధనలను తనిఖీ చేయాలి; నియమాలు మారవచ్చు.' },
      visual: { kind: 'image-drone', caption: { en: 'Awareness poster: check permissions, protect privacy, respect restricted airspace and keep people safe.', te: 'అవగాహన పోస్టర్: అనుమతులు తనిఖీ చేయండి, గోప్యతను కాపాడండి, పరిమిత గగనతలాన్ని గౌరవించండి, ప్రజల భద్రతను చూడండి.' }, labels: ['Permission', 'Privacy', 'Airspace', 'Safety'] },
      steps: [
        { heading: { en: '1. Rules and airspace', te: '1. నియమాలు మరియు గగనతలం' }, body: { en: 'Different places may have different restrictions. Airports, protected sites, emergency areas and other restricted zones need special care. Never assume a place is suitable just because it looks open.', te: 'వేర్వేరు ప్రదేశాలకు వేర్వేరు పరిమితులు ఉండవచ్చు. విమానాశ్రయాలు, రక్షిత ప్రాంతాలు, అత్యవసర ప్రదేశాలు, ఇతర పరిమిత ప్రాంతాల్లో ప్రత్యేక జాగ్రత్త అవసరం. ప్రదేశం ఖాళీగా కనిపిస్తోందని అక్కడ వినియోగం అనుమతించబడిందని అనుకోకండి.' } },
        { heading: { en: '2. Privacy and public safety', te: '2. గోప్యత మరియు ప్రజా భద్రత' }, body: { en: 'Do not record people or private property without proper permission. Keep away from crowds, roads, power lines and emergency response work. A drone must never interfere with aircraft or rescue teams.', te: 'సరైన అనుమతి లేకుండా వ్యక్తులను లేదా వ్యక్తిగత ఆస్తిని చిత్రీకరించకండి. జనసమూహాలు, రహదారులు, విద్యుత్ తీగలు, అత్యవసర సహాయక చర్యలకు దూరంగా ఉండాలి. డ్రోన్ విమానాలకు లేదా రక్షణ బృందాలకు అడ్డంకి కాకూడదు.' } },
        { heading: { en: '3. Future technology', te: '3. భవిష్యత్ సాంకేతికత' }, body: { en: 'Research explores better batteries, quieter designs, improved sensing, safer navigation and coordinated systems for carefully approved tasks. These developments also need testing, cybersecurity, clear accountability and public discussion.', te: 'మెరుగైన బ్యాటరీలు, తక్కువ శబ్దం, మెరుగైన సెన్సింగ్, సురక్షిత మార్గదర్శనం, అనుమతితో చేసే పనుల కోసం సమన్వయ వ్యవస్థలపై పరిశోధనలు జరుగుతున్నాయి. వీటికి పరీక్షలు, సైబర్ భద్రత, స్పష్టమైన బాధ్యత, ప్రజా చర్చ కూడా అవసరం.' } },
      ],
      realLifeExamples: [{ en: 'A public safety team may use approved drone imagery during a planned search, while keeping clear of rescue aircraft.', te: 'ప్రణాళికాబద్ధమైన శోధనలో ప్రజా భద్రతా బృందం అనుమతితో డ్రోన్ చిత్రాలను ఉపయోగించవచ్చు; రక్షణ విమానాలకు అడ్డంకి కాకూడదు.' }, { en: 'Researchers study battery improvements to make future systems more efficient.', te: 'భవిష్యత్ వ్యవస్థలు సమర్థంగా ఉండేందుకు పరిశోధకులు బ్యాటరీ మెరుగుదలలను అధ్యయనం చేస్తారు.' }],
      activity: { title: { en: 'Create a drone safety awareness poster', te: 'డ్రోన్ భద్రతా అవగాహన పోస్టర్ తయారు చేయండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-based activity', materials: ['Paper', 'Pencil', 'Colour pencils'], howToIntroduce: { en: 'Discuss why aircraft, people and private spaces need protection.', te: 'విమానాలు, ప్రజలు, వ్యక్తిగత ప్రదేశాలకు రక్షణ ఎందుకు అవసరమో చర్చించండి.' }, childParticipation: { en: 'Make a poster with four reminders: check official rules, respect privacy, avoid restricted areas and leave real operation to authorised adults.', te: 'నాలుగు సూచనలతో పోస్టర్ చేయండి: అధికారిక నియమాలు తనిఖీ చేయండి, గోప్యత గౌరవించండి, పరిమిత ప్రాంతాలను నివారించండి, నిజమైన వినియోగాన్ని అనుమతి పొందిన పెద్దలకే వదిలేయండి.' }, whatChildLearns: { en: 'Technology use includes legal, ethical and safety responsibilities.', te: 'సాంకేతిక వినియోగంలో చట్టపరమైన, నైతిక, భద్రతా బాధ్యతలు ఉంటాయి.' }, parentGuidance: { en: 'For current Indian requirements, consult official government aviation sources with a qualified adult; do not rely on old summaries.', te: 'భారతదేశ ప్రస్తుత నిబంధనల కోసం అర్హత కలిగిన పెద్దలతో కలిసి అధికారిక ప్రభుత్వ విమానయాన వనరులను చూడండి; పాత సారాంశాలపై ఆధారపడవద్దు.' } },
      thinkPrompt: { en: 'Why can a drone that is useful for a survey still be unsafe or unlawful in a different location?', te: 'సర్వేకు ఉపయోగపడే డ్రోన్ వేరే ప్రదేశంలో ఎందుకు ప్రమాదకరంగా లేదా చట్టవిరుద్ధంగా ఉండవచ్చు?' },
      fillBlanks: [{ id: 'drn-f4a', sentence: { en: 'Always check current official ______ before real drone use.', te: 'నిజమైన డ్రోన్ వినియోగానికి ముందు ప్రస్తుత అధికారిక ______ తనిఖీ చేయాలి.' }, answer: 'rules' }],
      matchPairs: [{ id: 'drn-m4a', left: 'Airspace restriction', right: 'Protects aircraft and people' }, { id: 'drn-m4b', left: 'Privacy', right: 'Respecting personal spaces' }, { id: 'drn-m4c', left: 'Cybersecurity', right: 'Protecting digital systems' }],
      writtenQuestions: [{ id: 'drn-w4a', type: 'short', question: { en: 'List three responsibilities connected with drone use.', te: 'డ్రోన్ వినియోగానికి సంబంధించిన మూడు బాధ్యతలు రాయండి.' }, sampleAnswer: { en: 'Follow current rules, protect privacy and keep people and aircraft safe.', te: 'ప్రస్తుత నియమాలు పాటించడం, గోప్యత కాపాడడం, ప్రజలు మరియు విమానాల భద్రతను చూడడం.' } }],
      quiz: [{ id: 'drn-q4a', question: { en: 'What should someone do before any real drone operation in India?', te: 'భారతదేశంలో నిజమైన డ్రోన్ వినియోగానికి ముందు ఏమి చేయాలి?' }, options: [{ en: 'Check current official requirements with an authorised adult', te: 'అనుమతి ఉన్న పెద్దలతో ప్రస్తుత అధికారిక నిబంధనలు తనిఖీ చేయాలి' }, { en: 'Assume all places are allowed', te: 'అన్ని ప్రదేశాలకు అనుమతి ఉందని అనుకోవాలి' }, { en: 'Ignore privacy', te: 'గోప్యతను పట్టించుకోకూడదు' }, { en: 'Fly near aircraft', te: 'విమానాల దగ్గర ఎగరవేయాలి' }], correctIndex: 0, explanation: { en: 'Requirements and restrictions must be checked before operation.', te: 'వినియోగానికి ముందు నిబంధనలు, పరిమితులను తనిఖీ చేయాలి.' } }],
      revisionNotes: [{ en: 'Check current official rules and location restrictions.', te: 'ప్రస్తుత అధికారిక నియమాలు, ప్రదేశ పరిమితులు తనిఖీ చేయాలి.' }, { en: 'Protect privacy and never interfere with aircraft or emergency teams.', te: 'గోప్యత కాపాడాలి; విమానాలు లేదా అత్యవసర బృందాలకు అడ్డంకి కాకూడదు.' }, { en: 'Future systems need safety, cybersecurity and accountability.', te: 'భవిష్యత్ వ్యవస్థలకు భద్రత, సైబర్ రక్షణ, బాధ్యత అవసరం.' }],
      safetyNote: { en: 'Children should study drone rules using classroom materials only. Do not fly, test or modify real drones. Any lawful operation is the responsibility of a qualified, authorised adult.', te: 'పిల్లలు తరగతి గది పాఠ్యాంశాలతో మాత్రమే డ్రోన్ నియమాలు నేర్చుకోవాలి. నిజమైన డ్రోన్లను ఎగరవేయడం, పరీక్షించడం లేదా మార్చడం చేయకూడదు. చట్టబద్ధ వినియోగానికి అర్హత, అనుమతి ఉన్న పెద్దలే బాధ్యత వహించాలి.' },
    },
  };


  const electricityLessons: Record<string, Topic['lesson']> = {
    'elc-t2': {
      objectives: [{ en: 'Explain that electricity is a form of energy used by many devices.', te: 'విద్యుత్తు అనేక పరికరాలు ఉపయోగించే ఒక శక్తి రూపమని వివరించడం.' }, { en: 'Identify sources and everyday uses of electrical energy.', te: 'విద్యుత్ శక్తి వనరులు, రోజువారీ ఉపయోగాలను గుర్తించడం.' }],
      introduction: { en: 'Electricity helps lights, fans, computers and many machines work. It can be produced in different ways and delivered through carefully designed systems.', te: 'విద్యుత్తు దీపాలు, ఫ్యాన్లు, కంప్యూటర్లు వంటి పరికరాలు పనిచేయడానికి సహాయపడుతుంది. దీనిని వివిధ మార్గాల్లో ఉత్పత్తి చేసి, జాగ్రత్తగా రూపొందించిన వ్యవస్థల ద్వారా అందిస్తారు.' },
      visual: { kind: 'image-electricity', caption: { en: 'Energy source → generating station → distribution network → home or school device.', te: 'శక్తి వనరు → విద్యుత్ కేంద్రం → పంపిణీ వ్యవస్థ → ఇల్లు లేదా పాఠశాల పరికరం.' }, labels: ['Source', 'Generation', 'Distribution', 'Device'] },
      steps: [{ heading: { en: '1. What electricity does', te: '1. విద్యుత్తు చేసే పని' }, body: { en: 'Electrical energy can produce light, sound, heat or movement in suitable devices. A lamp produces light; a speaker produces sound; a motor produces movement.', te: 'విద్యుత్ శక్తి తగిన పరికరాల్లో వెలుగు, శబ్దం, వేడి లేదా కదలికను కలిగిస్తుంది. దీపం వెలుగును, స్పీకర్ శబ్దాన్ని, మోటార్ కదలికను ఇస్తాయి.' } }, { heading: { en: '2. Where it comes from', te: '2. విద్యుత్తు ఎక్కడి నుంచి వస్తుంది' }, body: { en: 'Power stations may use sunlight, wind, flowing water or fuels to generate electricity. Different sources have different costs and environmental effects.', te: 'విద్యుత్ కేంద్రాలు సూర్యకాంతి, గాలి, ప్రవహించే నీరు లేదా ఇంధనాలను ఉపయోగించి విద్యుత్తు ఉత్పత్తి చేయవచ్చు. ప్రతి వనరుకు వేర్వేరు ఖర్చులు, పర్యావరణ ప్రభావాలు ఉంటాయి.' } }, { heading: { en: '3. Use it wisely', te: '3. విద్యుత్తును పొదుపుగా వాడండి' }, body: { en: 'Switch off lights and devices when they are not needed, where safe to do so. Never touch sockets, damaged cords or electrical equipment to experiment.', te: 'అవసరం లేనప్పుడు సురక్షితంగా ఉంటే దీపాలు, పరికరాలను ఆఫ్ చేయండి. ప్రయోగం కోసం సాకెట్లు, దెబ్బతిన్న వైర్లు లేదా విద్యుత్ పరికరాలను తాకకండి.' } }],
      realLifeExamples: [{ en: 'A school uses electricity for lighting, computers and water pumps.', te: 'పాఠశాలలో లైట్లు, కంప్యూటర్లు, నీటి పంపుల కోసం విద్యుత్తు వాడతారు.' }],
      activity: { title: { en: 'Sort energy-use picture cards', te: 'శక్తి వినియోగ చిత్ర కార్డులను వర్గీకరించండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-only activity', materials: ['Paper cards', 'Pencil'], howToIntroduce: { en: 'Draw pictures of a lamp, fan, solar panel and wind turbine.', te: 'దీపం, ఫ్యాన్, సౌర ప్యానెల్, గాలి టర్బైన్ చిత్రాలు గీయండి.' }, childParticipation: { en: 'Sort them into devices that use electricity and systems that can generate it.', te: 'విద్యుత్తును ఉపయోగించే పరికరాలు, విద్యుత్తును ఉత్పత్తి చేయగల వ్యవస్థలుగా వేరు చేయండి.' }, whatChildLearns: { en: 'Devices use electricity while generators and power systems produce it.', te: 'పరికరాలు విద్యుత్తును ఉపయోగిస్తాయి; జనరేటర్లు, విద్యుత్ వ్యవస్థలు దానిని ఉత్పత్తి చేస్తాయి.' }, parentGuidance: { en: 'Discuss energy saving without opening or handling electrical equipment.', te: 'విద్యుత్ పరికరాలను తెరవకుండా లేదా తాకకుండా శక్తి పొదుపు గురించి చర్చించండి.' } },
      thinkPrompt: { en: 'Why is it useful to have more than one source of electricity?', te: 'విద్యుత్తుకు ఒకటి కంటే ఎక్కువ వనరులు ఉండటం ఎందుకు ఉపయోగకరం?' },
      fillBlanks: [{ id: 'elc-f2a', sentence: { en: 'A lamp changes electrical energy mainly into ______.', te: 'దీపం విద్యుత్ శక్తిని ప్రధానంగా ______ గా మారుస్తుంది.' }, answer: 'light' }],
      matchPairs: [{ id: 'elc-m2a', left: 'Lamp', right: 'Light' }, { id: 'elc-m2b', left: 'Speaker', right: 'Sound' }, { id: 'elc-m2c', left: 'Motor', right: 'Movement' }],
      writtenQuestions: [{ id: 'elc-w2a', type: 'short', question: { en: 'Name two sources that can generate electricity.', te: 'విద్యుత్తును ఉత్పత్తి చేయగల రెండు వనరులు చెప్పండి.' }, sampleAnswer: { en: 'Sunlight and wind are two sources.', te: 'సూర్యకాంతి, గాలి రెండు వనరులు.' } }],
      quiz: [{ id: 'elc-q2a', question: { en: 'Which device mainly changes electrical energy into sound?', te: 'విద్యుత్ శక్తిని ప్రధానంగా శబ్దంగా మార్చే పరికరం ఏది?' }, options: [{ en: 'Speaker', te: 'స్పీకర్' }, { en: 'Book', te: 'పుస్తకం' }, { en: 'Pencil', te: 'పెన్సిల్' }, { en: 'Chair', te: 'కుర్చీ' }], correctIndex: 0, explanation: { en: 'A speaker uses electrical energy to produce sound.', te: 'స్పీకర్ విద్యుత్ శక్తిని ఉపయోగించి శబ్దాన్ని ఉత్పత్తి చేస్తుంది.' } }],
      revisionNotes: [{ en: 'Electricity can produce light, sound, heat and movement.', te: 'విద్యుత్తు వెలుగు, శబ్దం, వేడి, కదలికను కలిగించగలదు.' }, { en: 'Sunlight, wind and flowing water can be energy sources.', te: 'సూర్యకాంతి, గాలి, ప్రవహించే నీరు శక్తి వనరులు.' }],
      safetyNote: { en: 'Never experiment with mains electricity, sockets, plugs, wires or opened devices. Learn with drawings and teacher-approved simulations only.', te: 'ఇంటి విద్యుత్, సాకెట్లు, ప్లగ్‌లు, వైర్లు లేదా తెరిచిన పరికరాలతో ప్రయోగాలు చేయకండి. చిత్రాలు, ఉపాధ్యాయుడు ఆమోదించిన సిమ్యులేటర్లతో మాత్రమే నేర్చుకోండి.' },
    },
    'elc-t3': {
      objectives: [{ en: 'Distinguish conductors from insulators.', te: 'వాహకాలు, అవాహకాలను వేరు చేయడం.' }, { en: 'Relate material properties to electrical safety.', te: 'పదార్థాల లక్షణాలను విద్యుత్ భద్రతతో అనుసంధానించడం.' }],
      introduction: { en: 'Materials behave differently around electric current. Conductors allow current to pass more easily; insulators resist its flow and are used as protective coverings in designed equipment.', te: 'విద్యుత్ ప్రవాహం విషయంలో పదార్థాలు వేర్వేరుగా ప్రవర్తిస్తాయి. వాహకాలు విద్యుత్ ప్రవాహాన్ని సులభంగా అనుమతిస్తాయి; అవాహకాలు ప్రవాహాన్ని నిరోధిస్తాయి, పరికరాల్లో రక్షణ కవర్లుగా ఉపయోగిస్తారు.' },
      visual: { kind: 'image-electricity', caption: { en: 'Examples: copper is a conductor; rubber and dry plastic are common insulating materials.', te: 'ఉదాహరణలు: రాగి వాహకం; రబ్బరు, పొడి ప్లాస్టిక్ సాధారణ అవాహక పదార్థాలు.' }, labels: ['Conductor', 'Insulator', 'Material', 'Safety'] },
      steps: [{ heading: { en: '1. Conductors', te: '1. వాహకాలు' }, body: { en: 'Many metals, including copper and aluminium, conduct electricity well. Copper is commonly used inside electrical cables because it conducts well.', te: 'రాగి, అల్యూమినియం వంటి అనేక లోహాలు విద్యుత్తును బాగా వహిస్తాయి. రాగి విద్యుత్తును బాగా వహించేందున కేబుళ్ల లోపల సాధారణంగా ఉపయోగిస్తారు.' } }, { heading: { en: '2. Insulators', te: '2. అవాహకాలు' }, body: { en: 'Rubber, glass and many plastics can act as insulators under suitable conditions. Insulating materials help separate conducting parts, but they do not make damaged equipment safe.', te: 'రబ్బరు, గాజు, అనేక ప్లాస్టిక్‌లు తగిన పరిస్థితుల్లో అవాహకాలుగా పనిచేస్తాయి. అవాహకాలు వాహక భాగాలను వేరు చేయడంలో సహాయపడతాయి; అయితే దెబ్బతిన్న పరికరాన్ని సురక్షితం చేయవు.' } }, { heading: { en: '3. Material is not a permission to test', te: '3. పదార్థాన్ని పరీక్షించకూడదు' }, body: { en: 'Do not test materials using a battery, socket or any powered circuit. Learn by studying labelled pictures and teacher-provided examples only.', te: 'బ్యాటరీ, సాకెట్ లేదా విద్యుత్ సర్క్యూట్‌తో పదార్థాలను పరీక్షించకండి. పేర్లు ఉన్న చిత్రాలు, ఉపాధ్యాయుడు ఇచ్చిన ఉదాహరణలతో మాత్రమే నేర్చుకోండి.' } }],
      realLifeExamples: [{ en: 'The metal inside a cable conducts; its outer insulation helps protect people from contact.', te: 'కేబుల్ లోపలి లోహం విద్యుత్తును వహిస్తుంది; బయటి అవాహక పొర మనుషులు తాకకుండా రక్షించడంలో సహాయపడుతుంది.' }],
      activity: { title: { en: 'Picture-based material sorting', te: 'చిత్రాల ఆధారంగా పదార్థాల వర్గీకరణ' }, adultSupervisionRequired: false, supervisionLabel: 'Picture-only activity', materials: ['Printed material pictures', 'Pencil'], howToIntroduce: { en: 'Use pictures of a copper coin, rubber eraser, glass cup and plastic ruler.', te: 'రాగి నాణెం, రబ్బరు, గాజు గ్లాసు, ప్లాస్టిక్ స్కేలు చిత్రాలు ఉపయోగించండి.' }, childParticipation: { en: 'Sort the pictures into likely conductors and insulators. Do not test real objects electrically.', te: 'చిత్రాలను సాధ్యమైన వాహకాలు, అవాహకాలుగా వేరు చేయండి. నిజమైన వస్తువులను విద్యుత్తుతో పరీక్షించకండి.' }, whatChildLearns: { en: 'Different materials have different electrical properties.', te: 'వేర్వేరు పదార్థాలకు వేర్వేరు విద్యుత్ లక్షణాలు ఉంటాయి.' }, parentGuidance: { en: 'Explain that this is a classroom classification, not a home experiment.', te: 'ఇది తరగతి గది వర్గీకరణ మాత్రమే, ఇంటి ప్రయోగం కాదని వివరించండి.' } },
      thinkPrompt: { en: 'Why are the conducting core and insulating cover both important in a cable?', te: 'కేబుల్‌లో వాహక లోపలి భాగం, అవాహక బయటి కవచం రెండూ ఎందుకు ముఖ్యమైనవి?' },
      fillBlanks: [{ id: 'elc-f3a', sentence: { en: 'Copper is a good electrical ______.', te: 'రాగి మంచి విద్యుత్ ______.' }, answer: 'conductor' }],
      matchPairs: [{ id: 'elc-m3a', left: 'Copper', right: 'Conductor' }, { id: 'elc-m3b', left: 'Rubber', right: 'Insulator' }, { id: 'elc-m3c', left: 'Cable cover', right: 'Protective insulation' }],
      writtenQuestions: [{ id: 'elc-w3a', type: 'short', question: { en: 'What is the difference between a conductor and an insulator?', te: 'వాహకం, అవాహకం మధ్య తేడా ఏమిటి?' }, sampleAnswer: { en: 'A conductor allows current to pass more easily; an insulator resists its flow.', te: 'వాహకం విద్యుత్ ప్రవాహాన్ని సులభంగా అనుమతిస్తుంది; అవాహకం దానిని నిరోధిస్తుంది.' } }],
      quiz: [{ id: 'elc-q3a', question: { en: 'Which is commonly used as a conductor inside cables?', te: 'కేబుళ్ల లోపల సాధారణంగా వాహకంగా ఏది వాడతారు?' }, options: [{ en: 'Copper', te: 'రాగి' }, { en: 'Rubber', te: 'రబ్బరు' }, { en: 'Dry wood', te: 'పొడి కలప' }, { en: 'Paper', te: 'కాగితం' }], correctIndex: 0, explanation: { en: 'Copper conducts electricity well.', te: 'రాగి విద్యుత్తును బాగా వహిస్తుంది.' } }],
      revisionNotes: [{ en: 'Metals such as copper are conductors.', te: 'రాగి వంటి లోహాలు వాహకాలు.' }, { en: 'Rubber and many plastics are common insulators.', te: 'రబ్బరు, అనేక ప్లాస్టిక్‌లు సాధారణ అవాహకాలు.' }],
      safetyNote: { en: 'Never touch or test electrical conductors, sockets, wires or appliances. Damaged insulation must be handled by a qualified adult electrician.', te: 'విద్యుత్ వాహకాలు, సాకెట్లు, వైర్లు లేదా పరికరాలను తాకకండి, పరీక్షించకండి. దెబ్బతిన్న అవాహక కవచాన్ని అర్హత కలిగిన పెద్ద ఎలక్ట్రీషియన్ మాత్రమే చూడాలి.' },
    },
    'elc-t4': {
      objectives: [{ en: 'Describe voltage, current and resistance using simple comparisons.', te: 'వోల్టేజ్, కరెంట్, రెసిస్టెన్స్‌ను సరళమైన పోలికలతో వివరించడం.' }],
      introduction: { en: 'Voltage, current and resistance describe different parts of an electrical circuit. A water-flow analogy can help introduce the ideas, although electricity is not literally water.', te: 'వోల్టేజ్, కరెంట్, రెసిస్టెన్స్ విద్యుత్ సర్క్యూట్‌లోని వేర్వేరు అంశాలను వివరిస్తాయి. నీటి ప్రవాహంతో పోలిక ఈ భావనలను పరిచయం చేయగలదు; అయితే విద్యుత్తు నిజంగా నీరు కాదు.' },
      visual: { kind: 'image-electricity', caption: { en: 'Concept analogy: pressure difference, flow rate and restriction.', te: 'భావ పోలిక: ఒత్తిడి తేడా, ప్రవాహ రేటు, అడ్డంకి.' }, labels: ['Voltage', 'Current', 'Resistance'] },
      steps: [{ heading: { en: '1. Voltage', te: '1. వోల్టేజ్' }, body: { en: 'Voltage is the electrical potential difference between two points. It is measured in volts (V). In the water analogy, it is loosely compared with a pressure difference.', te: 'రెండు బిందువుల మధ్య విద్యుత్ పొటెన్షియల్ తేడాను వోల్టేజ్ అంటారు. దీనిని వోల్ట్స్ (V)లో కొలుస్తారు. నీటి పోలికలో ఇది ఒత్తిడి తేడాతో కొంతవరకు పోలి ఉంటుంది.' } }, { heading: { en: '2. Current', te: '2. కరెంట్' }, body: { en: 'Current is the rate at which electric charge flows. It is measured in amperes (A). The analogy compares it with the rate of water flow.', te: 'విద్యుత్ ఆవేశం ప్రవహించే రేటును కరెంట్ అంటారు. దీనిని ఆంపియర్స్ (A)లో కొలుస్తారు. నీటి పోలికలో ఇది నీటి ప్రవాహ రేటుతో పోలి ఉంటుంది.' } }, { heading: { en: '3. Resistance', te: '3. రెసిస్టెన్స్' }, body: { en: 'Resistance describes how much a material or component opposes current. It is measured in ohms (Ω). In a simple analogy, a narrower passage represents greater resistance.', te: 'విద్యుత్ ప్రవాహాన్ని పదార్థం లేదా భాగం ఎంతవరకు వ్యతిరేకిస్తుందో రెసిస్టెన్స్ వివరిస్తుంది. దీనిని ఓమ్స్ (Ω)లో కొలుస్తారు. సరళమైన పోలికలో సన్నని మార్గం ఎక్కువ నిరోధాన్ని సూచిస్తుంది.' } }],
      realLifeExamples: [{ en: 'Circuit designers consider voltage, current limits and resistance when selecting components.', te: 'సర్క్యూట్ రూపకర్తలు భాగాలను ఎంచుకునేటప్పుడు వోల్టేజ్, కరెంట్ పరిమితులు, రెసిస్టెన్స్‌ను పరిగణిస్తారు.' }],
      activity: { title: { en: 'Draw the three-part analogy', te: 'మూడు భావాల పోలికను గీయండి' }, adultSupervisionRequired: false, supervisionLabel: 'Drawing activity', materials: ['Paper', 'Pencil'], howToIntroduce: { en: 'Draw a water tank, a pipe and a narrow section in the pipe.', te: 'నీటి ట్యాంక్, పైపు, పైపులో సన్నని భాగం గీయండి.' }, childParticipation: { en: 'Label the pressure difference as a voltage analogy, flow rate as current, and restriction as resistance.', te: 'ఒత్తిడి తేడాను వోల్టేజ్ పోలికగా, ప్రవాహ రేటును కరెంట్‌గా, అడ్డంకిని రెసిస్టెన్స్‌గా గుర్తించండి.' }, whatChildLearns: { en: 'The three terms describe related but different circuit properties.', te: 'ఈ మూడు పదాలు సంబంధం ఉన్నా వేర్వేరు సర్క్యూట్ లక్షణాలను వివరిస్తాయి.' }, parentGuidance: { en: 'Remind learners that analogies are simplified models.', te: 'పోలికలు సరళీకరించిన నమూనాలని గుర్తుచేయండి.' } },
      thinkPrompt: { en: 'Why should a designer check a component’s voltage and current ratings?', te: 'భాగం యొక్క వోల్టేజ్, కరెంట్ రేటింగ్‌లను రూపకర్త ఎందుకు తనిఖీ చేయాలి?' },
      fillBlanks: [{ id: 'elc-f4a', sentence: { en: 'Electric current is measured in ______.', te: 'విద్యుత్ కరెంట్‌ను ______ లో కొలుస్తారు.' }, answer: 'amperes' }],
      matchPairs: [{ id: 'elc-m4a', left: 'Voltage', right: 'Volt (V)' }, { id: 'elc-m4b', left: 'Current', right: 'Ampere (A)' }, { id: 'elc-m4c', left: 'Resistance', right: 'Ohm (Ω)' }],
      writtenQuestions: [{ id: 'elc-w4a', type: 'short', question: { en: 'Define electric current and name its unit.', te: 'విద్యుత్ కరెంట్‌ను నిర్వచించి దాని ప్రమాణం చెప్పండి.' }, sampleAnswer: { en: 'Current is the rate of flow of electric charge; its unit is the ampere.', te: 'విద్యుత్ ఆవేశం ప్రవహించే రేటు కరెంట్; దాని ప్రమాణం ఆంపియర్.' } }],
      quiz: [{ id: 'elc-q4a', question: { en: 'What is the unit of resistance?', te: 'రెసిస్టెన్స్ ప్రమాణం ఏమిటి?' }, options: [{ en: 'Ohm', te: 'ఓమ్' }, { en: 'Volt', te: 'వోల్ట్' }, { en: 'Ampere', te: 'ఆంపియర్' }, { en: 'Metre', te: 'మీటర్' }], correctIndex: 0, explanation: { en: 'Resistance is measured in ohms.', te: 'రెసిస్టెన్స్‌ను ఓమ్స్‌లో కొలుస్తారు.' } }],
      revisionNotes: [{ en: 'Voltage: volts; current: amperes; resistance: ohms.', te: 'వోల్టేజ్: వోల్ట్స్; కరెంట్: ఆంపియర్స్; రెసిస్టెన్స్: ఓమ్స్.' }],
      safetyNote: { en: 'These are theory concepts. Do not measure or build live circuits; use teacher-approved diagrams or simulations.', te: 'ఇవి సిద్ధాంత భావనలు. విద్యుత్ ఉన్న సర్క్యూట్లను కొలవకండి లేదా నిర్మించకండి; ఉపాధ్యాయుడు ఆమోదించిన చిత్రాలు లేదా సిమ్యులేటర్లను వాడండి.' },
    },
    'elc-t5': {
      objectives: [{ en: 'Identify common electronic components and describe their general roles.', te: 'సాధారణ ఎలక్ట్రానిక్ భాగాలను గుర్తించి వాటి పనులను వివరించడం.' }],
      introduction: { en: 'Electronic devices contain components that control, store or use electrical energy. A switch controls a path, a battery stores energy chemically, an LED emits light and a resistor limits current in a designed circuit.', te: 'ఎలక్ట్రానిక్ పరికరాల్లో విద్యుత్ శక్తిని నియంత్రించే, నిల్వ చేసే లేదా ఉపయోగించే భాగాలు ఉంటాయి. స్విచ్ మార్గాన్ని నియంత్రిస్తుంది, బ్యాటరీ శక్తిని రసాయన రూపంలో నిల్వ చేస్తుంది, LED వెలుగును ఇస్తుంది, రెసిస్టర్ రూపకల్పన చేసిన సర్క్యూట్‌లో కరెంట్‌ను పరిమితం చేస్తుంది.' },
      visual: { kind: 'image-electricity', caption: { en: 'Component identification chart; symbols are simplified classroom examples.', te: 'భాగాల గుర్తింపు చార్ట్; చిహ్నాలు తరగతి గది కోసం సరళీకరించినవి.' }, labels: ['Switch', 'Battery', 'LED', 'Resistor'] },
      steps: [{ heading: { en: '1. Switch and battery', te: '1. స్విచ్, బ్యాటరీ' }, body: { en: 'A switch opens or closes a circuit path. A battery stores energy chemically and can provide electrical energy within its rated limits.', te: 'స్విచ్ సర్క్యూట్ మార్గాన్ని తెరుస్తుంది లేదా మూసుతుంది. బ్యాటరీ శక్తిని రసాయన రూపంలో నిల్వ చేసి, తన రేటింగ్ పరిమితుల్లో విద్యుత్ శక్తిని అందిస్తుంది.' } }, { heading: { en: '2. LED', te: '2. LED' }, body: { en: 'A light-emitting diode (LED) produces light when used correctly in a suitable circuit. Polarity and current limits matter in circuit design.', te: 'లైట్ ఎమిటింగ్ డయోడ్ (LED) తగిన సర్క్యూట్‌లో సరిగ్గా ఉపయోగించినప్పుడు వెలుగును ఇస్తుంది. సర్క్యూట్ రూపకల్పనలో ధ్రువత, కరెంట్ పరిమితులు ముఖ్యం.' } }, { heading: { en: '3. Resistor', te: '3. రెసిస్టర్' }, body: { en: 'A resistor provides a chosen amount of resistance. Designers use it to set or limit current and to create useful voltage relationships.', te: 'రెసిస్టర్ నిర్ణీత నిరోధాన్ని అందిస్తుంది. కరెంట్‌ను పరిమితం చేయడానికి లేదా నియంత్రించడానికి, అవసరమైన వోల్టేజ్ సంబంధాలను ఏర్పరచడానికి రూపకర్తలు దీనిని వాడతారు.' } }],
      realLifeExamples: [{ en: 'A remote control, toy and household electronic device may contain several of these components.', te: 'రిమోట్ కంట్రోల్, బొమ్మ, ఇంటి ఎలక్ట్రానిక్ పరికరాల్లో ఈ భాగాల్లో కొన్ని ఉండవచ్చు.' }],
      activity: { title: { en: 'Label a component poster', te: 'భాగాల పోస్టర్‌కు పేర్లు పెట్టండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-only activity', materials: ['Paper', 'Pencil'], howToIntroduce: { en: 'Draw four boxes for a switch, battery, LED and resistor.', te: 'స్విచ్, బ్యాటరీ, LED, రెసిస్టర్ కోసం నాలుగు పెట్టెలు గీయండి.' }, childParticipation: { en: 'Draw a simple picture of each part and write its job. Do not connect or handle electrical parts.', te: 'ప్రతి భాగం చిత్రం గీసి దాని పనిని రాయండి. విద్యుత్ భాగాలను కలపకండి లేదా తాకకండి.' }, whatChildLearns: { en: 'Electronic components have different roles in a circuit.', te: 'సర్క్యూట్‌లో ఎలక్ట్రానిక్ భాగాలకు వేర్వేరు పనులు ఉంటాయి.' }, parentGuidance: { en: 'Use printed pictures rather than real batteries or components.', te: 'నిజమైన బ్యాటరీలు లేదా భాగాల బదులు ముద్రించిన చిత్రాలు వాడండి.' } },
      thinkPrompt: { en: 'Why might an LED need a resistor in a circuit designed for it?', te: 'LED కోసం రూపొందించిన సర్క్యూట్‌లో రెసిస్టర్ ఎందుకు అవసరమవచ్చు?' },
      fillBlanks: [{ id: 'elc-f5a', sentence: { en: 'An LED is a component that emits ______.', te: 'LED ______ విడుదల చేసే భాగం.' }, answer: 'light' }],
      matchPairs: [{ id: 'elc-m5a', left: 'Switch', right: 'Opens or closes a path' }, { id: 'elc-m5b', left: 'LED', right: 'Emits light' }, { id: 'elc-m5c', left: 'Resistor', right: 'Provides resistance' }],
      writtenQuestions: [{ id: 'elc-w5a', type: 'short', question: { en: 'What is the role of a switch?', te: 'స్విచ్ పని ఏమిటి?' }, sampleAnswer: { en: 'A switch opens or closes a circuit path.', te: 'స్విచ్ సర్క్యూట్ మార్గాన్ని తెరుస్తుంది లేదా మూసుతుంది.' } }],
      quiz: [{ id: 'elc-q5a', question: { en: 'Which component emits light?', te: 'వెలుగును విడుదల చేసే భాగం ఏది?' }, options: [{ en: 'LED', te: 'LED' }, { en: 'Resistor', te: 'రెసిస్టర్' }, { en: 'Switch', te: 'స్విచ్' }, { en: 'Wire label', te: 'వైర్ లేబుల్' }], correctIndex: 0, explanation: { en: 'LED stands for light-emitting diode.', te: 'LED అంటే వెలుగు విడుదల చేసే డయోడ్.' } }],
      revisionNotes: [{ en: 'Switch controls a path; battery stores energy; LED emits light; resistor provides resistance.', te: 'స్విచ్ మార్గాన్ని నియంత్రిస్తుంది; బ్యాటరీ శక్తిని నిల్వ చేస్తుంది; LED వెలుగును ఇస్తుంది; రెసిస్టర్ నిరోధాన్ని అందిస్తుంది.' }],
      safetyNote: { en: 'Do not wire, solder, open or test components. This lesson is for picture identification and theory only.', te: 'భాగాలకు వైర్లు కలపకండి, సోల్డరింగ్ చేయకండి, తెరవకండి లేదా పరీక్షించకండి. ఈ పాఠం చిత్రాల గుర్తింపు, సిద్ధాంతం కోసం మాత్రమే.' },
    },
    'elc-t6': {
      objectives: [{ en: 'Recognise common symbols in a simple circuit diagram.', te: 'సరళ సర్క్యూట్ చిత్రంలో సాధారణ చిహ్నాలను గుర్తించడం.' }, { en: 'Explain that a diagram represents connections rather than physical appearance.', te: 'చిత్రం నిజమైన ఆకారాన్ని కాకుండా అనుసంధానాలను సూచిస్తుందని వివరించడం.' }],
      introduction: { en: 'Circuit diagrams use agreed symbols to show components and how they are connected. They help people discuss and plan circuits without drawing every object realistically.', te: 'సర్క్యూట్ చిత్రాలు భాగాలు, వాటి అనుసంధానాలను చూపించడానికి అంగీకరించిన చిహ్నాలను ఉపయోగిస్తాయి. ప్రతి వస్తువును నిజమైన ఆకారంలో గీయకుండానే సర్క్యూట్‌ను చర్చించడానికి, ప్రణాళిక చేయడానికి ఇవి సహాయపడతాయి.' },
      visual: { kind: 'image-electricity', caption: { en: 'A classroom symbol chart: cell, battery, switch, lamp and connecting line.', te: 'తరగతి గది చిహ్నాల చార్ట్: సెల్, బ్యాటరీ, స్విచ్, దీపం, అనుసంధాన రేఖ.' }, labels: ['Cell', 'Battery', 'Switch', 'Lamp'] },
      steps: [{ heading: { en: '1. Symbols', te: '1. చిహ్నాలు' }, body: { en: 'A cell is commonly shown by two unequal parallel lines. A battery is represented by repeated cell symbols. A lamp and switch have their own standard diagram symbols.', te: 'సెల్‌ను సాధారణంగా అసమాన పొడవుల రెండు సమాంతర రేఖలతో చూపిస్తారు. బ్యాటరీని వరుస సెల్ చిహ్నాలతో చూపిస్తారు. దీపం, స్విచ్‌కు ప్రత్యేక చిహ్నాలు ఉంటాయి.' } }, { heading: { en: '2. Connecting lines', te: '2. అనుసంధాన రేఖలు' }, body: { en: 'Lines represent electrical connections in the diagram. A complete loop is often used to explain a closed circuit; a gap at a switch can represent an open circuit.', te: 'చిత్రంలో రేఖలు విద్యుత్ అనుసంధానాలను సూచిస్తాయి. మూసిన సర్క్యూట్‌ను వివరించడానికి పూర్తి లూప్ చూపిస్తారు; స్విచ్ దగ్గర ఖాళీ తెరిచిన సర్క్యూట్‌ను సూచించవచ్చు.' } }, { heading: { en: '3. Read before interpreting', te: '3. అర్థం చేసుకునే ముందు చదవండి' }, body: { en: 'Read the legend and identify each symbol first. Then trace the connection path on paper. A drawing alone does not prove that a real circuit is safe to build.', te: 'ముందుగా సూచికను చదివి ప్రతి చిహ్నాన్ని గుర్తించండి. తరువాత కాగితంపై అనుసంధాన మార్గాన్ని అనుసరించండి. చిత్రం ఉందని నిజమైన సర్క్యూట్ నిర్మించడం సురక్షితం అని అర్థం కాదు.' } }],
      realLifeExamples: [{ en: 'Textbooks use circuit diagrams to explain how a torch or simple electronic device is arranged.', te: 'టార్చ్ లేదా సరళ ఎలక్ట్రానిక్ పరికరం అమరికను వివరించడానికి పాఠ్యపుస్తకాలు సర్క్యూట్ చిత్రాలను ఉపయోగిస్తాయి.' }],
      activity: { title: { en: 'Symbol matching worksheet', te: 'చిహ్నాల జత చేసే వర్క్‌షీట్' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-only activity', materials: ['Printed symbols', 'Pencil'], howToIntroduce: { en: 'Prepare pictures of a cell, battery, lamp and switch with their names separately.', te: 'సెల్, బ్యాటరీ, దీపం, స్విచ్ చిత్రాలు మరియు పేర్లను వేరుగా సిద్ధం చేయండి.' }, childParticipation: { en: 'Match each symbol to its name and trace a sample path with a pencil only.', te: 'ప్రతి చిహ్నాన్ని పేరుతో జత చేసి, నమూనా మార్గాన్ని పెన్సిల్‌తో మాత్రమే అనుసరించండి.' }, whatChildLearns: { en: 'Circuit symbols communicate component and connection information.', te: 'సర్క్యూట్ చిహ్నాలు భాగాలు, అనుసంధానాల సమాచారాన్ని తెలియజేస్తాయి.' }, parentGuidance: { en: 'Keep all work on paper; do not construct the circuit.', te: 'పని అంతా కాగితంపైనే చేయండి; సర్క్యూట్ నిర్మించకండి.' } },
      thinkPrompt: { en: 'Why are standard symbols more useful than drawing every component as a realistic picture?', te: 'ప్రతి భాగాన్ని నిజమైన చిత్రంలా గీయడం కంటే ప్రామాణిక చిహ్నాలు ఎందుకు ఉపయోగకరం?' },
      fillBlanks: [{ id: 'elc-f6a', sentence: { en: 'A circuit diagram uses standard ______ for components.', te: 'సర్క్యూట్ చిత్రం భాగాల కోసం ప్రామాణిక ______ ఉపయోగిస్తుంది.' }, answer: 'symbols' }],
      matchPairs: [{ id: 'elc-m6a', left: 'Cell symbol', right: 'One electrical cell' }, { id: 'elc-m6b', left: 'Switch symbol', right: 'Control of connection' }, { id: 'elc-m6c', left: 'Line', right: 'Connection' }],
      writtenQuestions: [{ id: 'elc-w6a', type: 'short', question: { en: 'What does a circuit diagram show?', te: 'సర్క్యూట్ చిత్రం ఏమి చూపిస్తుంది?' }, sampleAnswer: { en: 'It shows components and how they are connected using standard symbols.', te: 'ప్రామాణిక చిహ్నాలతో భాగాలు, అవి ఎలా అనుసంధానమయ్యాయో చూపిస్తుంది.' } }],
      quiz: [{ id: 'elc-q6a', question: { en: 'What do connecting lines represent in a circuit diagram?', te: 'సర్క్యూట్ చిత్రంలో అనుసంధాన రేఖలు దేనిని సూచిస్తాయి?' }, options: [{ en: 'Connections', te: 'అనుసంధానాలు' }, { en: 'Component colour', te: 'భాగం రంగు' }, { en: 'Temperature', te: 'ఉష్ణోగ్రత' }, { en: 'Sound', te: 'శబ్దం' }], correctIndex: 0, explanation: { en: 'Lines show the connections between components.', te: 'రేఖలు భాగాల మధ్య అనుసంధానాలను చూపిస్తాయి.' } }],
      revisionNotes: [{ en: 'Symbols represent components; lines represent connections.', te: 'చిహ్నాలు భాగాలను; రేఖలు అనుసంధానాలను సూచిస్తాయి.' }],
      safetyNote: { en: 'Read and draw diagrams only. Do not build circuits or handle live electrical equipment.', te: 'చిత్రాలను చదవండి, గీయండి మాత్రమే. సర్క్యూట్లు నిర్మించకండి లేదా విద్యుత్ ఉన్న పరికరాలను తాకకండి.' },
    },
    'elc-t7': {
      objectives: [{ en: 'Identify common household electrical hazards.', te: 'ఇంట్లో సాధారణ విద్యుత్ ప్రమాదాలను గుర్తించడం.' }, { en: 'Explain the protective purpose of a fuse at a basic level.', te: 'ఫ్యూజ్ యొక్క రక్షణ ప్రయోజనాన్ని ప్రాథమికంగా వివరించడం.' }],
      introduction: { en: 'Household electricity can cause serious harm. Safety devices such as fuses and circuit breakers are selected and installed by qualified professionals to help protect wiring and equipment.', te: 'ఇంటి విద్యుత్తు తీవ్రమైన హాని కలిగించగలదు. వైర్లు, పరికరాలను రక్షించడానికి ఫ్యూజ్‌లు, సర్క్యూట్ బ్రేకర్లు వంటి పరికరాలను అర్హత కలిగిన నిపుణులు ఎంచుకుని అమర్చుతారు.' },
      visual: { kind: 'image-electricity', caption: { en: 'Safety awareness: keep away from sockets, damaged cords, wet areas and electrical panels.', te: 'భద్రత అవగాహన: సాకెట్లు, దెబ్బతిన్న వైర్లు, తడి ప్రదేశాలు, విద్యుత్ ప్యానెల్‌లకు దూరంగా ఉండండి.' }, labels: ['Fuse', 'Circuit breaker', 'Dry hands', 'Adult help'] },
      steps: [{ heading: { en: '1. Recognise hazards', te: '1. ప్రమాదాలను గుర్తించండి' }, body: { en: 'Damaged cords, exposed conductors, overloaded outlets, water near electrical equipment and unusual heat or burning smells are warning signs. Move away and tell an adult.', te: 'దెబ్బతిన్న వైర్లు, బయటపడిన లోహ భాగాలు, ఓవర్‌లోడ్ సాకెట్లు, విద్యుత్ పరికరాల దగ్గర నీరు, అసాధారణ వేడి లేదా కాలిన వాసన హెచ్చరికలు. దూరంగా వెళ్లి పెద్దలకు చెప్పండి.' } }, { heading: { en: '2. Fuse and circuit breaker', te: '2. ఫ్యూజ్, సర్క్యూట్ బ్రేకర్' }, body: { en: 'A fuse is designed to interrupt a circuit if current becomes too high. A circuit breaker can also disconnect a circuit under specified fault conditions. Correct ratings and installation are essential.', te: 'కరెంట్ చాలా ఎక్కువైతే సర్క్యూట్‌ను తెంచేలా ఫ్యూజ్ రూపొందించబడుతుంది. నిర్దిష్ట లోప పరిస్థితుల్లో సర్క్యూట్ బ్రేకర్ కూడా సరఫరాను నిలిపివేయగలదు. సరైన రేటింగ్, అమరిక చాలా ముఖ్యం.' } }, { heading: { en: '3. What children should do', te: '3. పిల్లలు చేయాల్సింది' }, body: { en: 'Never repair, reset, replace or open electrical safety devices. Do not touch a person or object in contact with electricity; alert an adult and emergency services immediately.', te: 'విద్యుత్ భద్రతా పరికరాలను మరమ్మతు చేయడం, రీసెట్ చేయడం, మార్చడం లేదా తెరవడం చేయకండి. విద్యుత్తుతో సంబంధంలో ఉన్న వ్యక్తిని లేదా వస్తువును తాకకండి; వెంటనే పెద్దలకు, అత్యవసర సేవలకు సమాచారం ఇవ్వండి.' } }],
      realLifeExamples: [{ en: 'A correctly selected fuse can disconnect a circuit during an excessive-current fault.', te: 'సరైన ఫ్యూజ్ అధిక కరెంట్ లోపం వచ్చినప్పుడు సర్క్యూట్‌ను నిలిపివేయగలదు.' }],
      activity: { title: { en: 'Make a home safety poster', te: 'ఇంటి భద్రత పోస్టర్ తయారు చేయండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-only activity', materials: ['Paper', 'Pencil', 'Colour pencils'], howToIntroduce: { en: 'Discuss safe actions around electricity without approaching any electrical equipment.', te: 'విద్యుత్ పరికరాల దగ్గరకు వెళ్లకుండా విద్యుత్ భద్రతా చర్యల గురించి చర్చించండి.' }, childParticipation: { en: 'Draw four rules: keep hands dry, stay away from sockets, report damaged cords and ask an adult for help.', te: 'నాలుగు నియమాలు గీయండి: చేతులు పొడిగా ఉంచండి, సాకెట్లకు దూరంగా ఉండండి, దెబ్బతిన్న వైర్లను తెలియజేయండి, పెద్దల సహాయం కోరండి.' }, whatChildLearns: { en: 'Recognising danger and seeking adult help are essential safety habits.', te: 'ప్రమాదాన్ని గుర్తించడం, పెద్దల సహాయం కోరడం ముఖ్యమైన భద్రతా అలవాట్లు.' }, parentGuidance: { en: 'Show safety signs from a distance; never demonstrate by touching equipment.', te: 'దూరం నుంచే భద్రతా సూచనలు చూపండి; పరికరాలను తాకి ప్రదర్శించకండి.' } },
      thinkPrompt: { en: 'Why should a child never replace a fuse or reset a breaker?', te: 'పిల్లలు ఫ్యూజ్ మార్చడం లేదా బ్రేకర్ రీసెట్ చేయడం ఎందుకు చేయకూడదు?' },
      fillBlanks: [{ id: 'elc-f7a', sentence: { en: 'A fuse helps protect a circuit from excessive ______.', te: 'ఫ్యూజ్ సర్క్యూట్‌ను అధిక ______ నుంచి రక్షించడంలో సహాయపడుతుంది.' }, answer: 'current' }],
      matchPairs: [{ id: 'elc-m7a', left: 'Fuse', right: 'Interrupts excessive current' }, { id: 'elc-m7b', left: 'Damaged cord', right: 'Warning sign' }, { id: 'elc-m7c', left: 'Child', right: 'Move away and tell an adult' }],
      writtenQuestions: [{ id: 'elc-w7a', type: 'short', question: { en: 'What should you do if you see a damaged electrical cord?', te: 'దెబ్బతిన్న విద్యుత్ వైర్ కనిపిస్తే ఏమి చేయాలి?' }, sampleAnswer: { en: 'Stay away, do not touch it and tell a responsible adult.', te: 'దూరంగా ఉండాలి, తాకకూడదు, బాధ్యతగల పెద్దలకు చెప్పాలి.' } }],
      quiz: [{ id: 'elc-q7a', question: { en: 'Who should repair household electrical wiring?', te: 'ఇంటి విద్యుత్ వైర్లను ఎవరు మరమ్మతు చేయాలి?' }, options: [{ en: 'A qualified electrician', te: 'అర్హత కలిగిన ఎలక్ట్రీషియన్' }, { en: 'A child', te: 'పిల్లవాడు' }, { en: 'Any visitor', te: 'ఎవరైనా సందర్శకుడు' }, { en: 'A younger sibling', te: 'చిన్న తోబుట్టువు' }], correctIndex: 0, explanation: { en: 'Electrical repairs require a qualified professional.', te: 'విద్యుత్ మరమ్మతులకు అర్హత కలిగిన నిపుణుడు అవసరం.' } }],
      revisionNotes: [{ en: 'Never touch sockets, exposed wires or damaged electrical equipment.', te: 'సాకెట్లు, బయటపడిన వైర్లు, దెబ్బతిన్న విద్యుత్ పరికరాలను తాకకండి.' }, { en: 'Fuses and breakers are protective devices installed by professionals.', te: 'ఫ్యూజ్‌లు, బ్రేకర్లు నిపుణులు అమర్చే రక్షణ పరికరాలు.' }],
      safetyNote: { en: 'Children must never open panels, replace fuses, reset breakers or attempt repairs. Move away from danger and tell an adult; in an emergency contact local emergency services.', te: 'పిల్లలు ప్యానెల్‌లు తెరవడం, ఫ్యూజ్‌లు మార్చడం, బ్రేకర్లు రీసెట్ చేయడం లేదా మరమ్మతులు చేయడం చేయకూడదు. ప్రమాదం నుంచి దూరంగా వెళ్లి పెద్దలకు చెప్పండి; అత్యవసర పరిస్థితిలో స్థానిక అత్యవసర సేవలను సంప్రదించండి.' },
    },
    'elc-t8': {
      objectives: [{ en: 'Explain how solar panels convert sunlight into electrical energy.', te: 'సౌర ప్యానెల్‌లు సూర్యకాంతిని విద్యుత్ శక్తిగా ఎలా మారుస్తాయో వివరించడం.' }, { en: 'Compare renewable energy sources at a basic level.', te: 'పునరుత్పాదక శక్తి వనరులను ప్రాథమికంగా పోల్చడం.' }],
      introduction: { en: 'Renewable energy comes from sources that are naturally replenished. Solar, wind and flowing water can generate electricity with different local conditions and environmental considerations.', te: 'సహజంగా తిరిగి లభించే వనరుల నుంచి పునరుత్పాదక శక్తి వస్తుంది. సౌరశక్తి, గాలి, ప్రవహించే నీరు వేర్వేరు స్థానిక పరిస్థితులు, పర్యావరణ అంశాలతో విద్యుత్తును ఉత్పత్తి చేయగలవు.' },
      visual: { kind: 'image-electricity', caption: { en: 'Sunlight → solar panel → electrical system → suitable load or grid.', te: 'సూర్యకాంతి → సౌర ప్యానెల్ → విద్యుత్ వ్యవస్థ → తగిన వినియోగ పరికరం లేదా గ్రిడ్.' }, labels: ['Sunlight', 'Solar panel', 'Inverter', 'Use'] },
      steps: [{ heading: { en: '1. Solar photovoltaic effect', te: '1. సౌర ఫోటోవోల్టాయిక్ ప్రభావం' }, body: { en: 'Photovoltaic cells in a solar panel convert part of the sunlight they receive into electrical energy. Output changes with sunlight, shade, panel direction and system design.', te: 'సౌర ప్యానెల్‌లోని ఫోటోవోల్టాయిక్ సెల్‌లు అందుకున్న సూర్యకాంతిలో కొంత భాగాన్ని విద్యుత్ శక్తిగా మారుస్తాయి. సూర్యకాంతి, నీడ, ప్యానెల్ దిశ, వ్యవస్థ రూపకల్పన ఆధారంగా ఉత్పత్తి మారుతుంది.' } }, { heading: { en: '2. Other renewable sources', te: '2. ఇతర పునరుత్పాదక వనరులు' }, body: { en: 'Wind turbines use moving air; hydropower systems use flowing or falling water. Each source needs suitable locations and careful environmental planning.', te: 'గాలి టర్బైన్‌లు కదిలే గాలిని ఉపయోగిస్తాయి; జలవిద్యుత్ వ్యవస్థలు ప్రవహించే లేదా పడే నీటిని ఉపయోగిస్తాయి. ప్రతి వనరుకు తగిన ప్రదేశం, పర్యావరణ ప్రణాళిక అవసరం.' } }, { heading: { en: '3. Limits and storage', te: '3. పరిమితులు, నిల్వ' }, body: { en: 'Sunlight and wind vary over time. Batteries and grid connections can help balance supply, but storage systems also need responsible design, recycling and safety.', te: 'సూర్యకాంతి, గాలి కాలానుగుణంగా మారుతాయి. బ్యాటరీలు, గ్రిడ్ అనుసంధానాలు సరఫరాను సమతుల్యం చేయడంలో సహాయపడతాయి; నిల్వ వ్యవస్థలకు కూడా బాధ్యతాయుత రూపకల్పన, రీసైక్లింగ్, భద్రత అవసరం.' } }],
      realLifeExamples: [{ en: 'Solar panels on a school roof may support daytime electricity use when installed and maintained by professionals.', te: 'నిపుణులు అమర్చి నిర్వహిస్తే పాఠశాల పైకప్పుపై సౌర ప్యానెల్‌లు పగటి విద్యుత్ వినియోగానికి సహాయపడవచ్చు.' }],
      activity: { title: { en: 'Compare renewable sources', te: 'పునరుత్పాదక వనరులను పోల్చండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-based activity', materials: ['Paper', 'Pencil'], howToIntroduce: { en: 'Create three columns for solar, wind and hydropower.', te: 'సౌర, గాలి, జలవిద్యుత్ కోసం మూడు కాలమ్‌లు రూపొందించండి.' }, childParticipation: { en: 'Write the natural source, one benefit and one limitation for each.', te: 'ప్రతి వనరుకు సహజ మూలం, ఒక ప్రయోజనం, ఒక పరిమితి రాయండి.' }, whatChildLearns: { en: 'Renewable sources have benefits and location-dependent limits.', te: 'పునరుత్పాదక వనరులకు ప్రయోజనాలు, ప్రదేశాన్ని బట్టి పరిమితులు ఉంటాయి.' }, parentGuidance: { en: 'Use diagrams or photographs; do not climb onto roofs or handle panels.', te: 'చిత్రాలు లేదా ఫోటోలు వాడండి; పైకప్పులపైకి ఎక్కకండి, ప్యానెల్‌లను తాకకండి.' } },
      thinkPrompt: { en: 'Why might a solar power system produce less electricity on a cloudy day?', te: 'మేఘావృతమైన రోజున సౌర వ్యవస్థ తక్కువ విద్యుత్తును ఎందుకు ఉత్పత్తి చేయవచ్చు?' },
      fillBlanks: [{ id: 'elc-f8a', sentence: { en: 'Solar panels use energy from ______.', te: 'సౌర ప్యానెల్‌లు ______ నుంచి శక్తిని ఉపయోగిస్తాయి.' }, answer: 'sunlight' }],
      matchPairs: [{ id: 'elc-m8a', left: 'Solar', right: 'Sunlight' }, { id: 'elc-m8b', left: 'Wind', right: 'Moving air' }, { id: 'elc-m8c', left: 'Hydropower', right: 'Flowing water' }],
      writtenQuestions: [{ id: 'elc-w8a', type: 'short', question: { en: 'Name two renewable sources used to generate electricity.', te: 'విద్యుత్తు ఉత్పత్తికి ఉపయోగించే రెండు పునరుత్పాదక వనరులు చెప్పండి.' }, sampleAnswer: { en: 'Solar energy and wind energy.', te: 'సౌరశక్తి, పవనశక్తి.' } }],
      quiz: [{ id: 'elc-q8a', question: { en: 'Which source is used by a solar photovoltaic panel?', te: 'సౌర ఫోటోవోల్టాయిక్ ప్యానెల్ ఏ వనరును ఉపయోగిస్తుంది?' }, options: [{ en: 'Sunlight', te: 'సూర్యకాంతి' }, { en: 'Coal only', te: 'బొగ్గు మాత్రమే' }, { en: 'Petrol', te: 'పెట్రోల్' }, { en: 'Plastic', te: 'ప్లాస్టిక్' }], correctIndex: 0, explanation: { en: 'Photovoltaic cells convert sunlight into electrical energy.', te: 'ఫోటోవోల్టాయిక్ సెల్‌లు సూర్యకాంతిని విద్యుత్ శక్తిగా మారుస్తాయి.' } }],
      revisionNotes: [{ en: 'Solar, wind and hydropower are renewable electricity sources.', te: 'సౌర, పవన, జలవిద్యుత్ పునరుత్పాదక విద్యుత్ వనరులు.' }, { en: 'Output depends on weather, location and system design.', te: 'ఉత్పత్తి వాతావరణం, ప్రదేశం, వ్యవస్థ రూపకల్పనపై ఆధారపడి ఉంటుంది.' }],
      safetyNote: { en: 'Do not climb roofs, touch panels, batteries or electrical connections. Real installations and maintenance are for qualified adults.', te: 'పైకప్పులపైకి ఎక్కకండి; ప్యానెల్‌లు, బ్యాటరీలు లేదా విద్యుత్ అనుసంధానాలను తాకకండి. నిజమైన అమరిక, నిర్వహణ అర్హత కలిగిన పెద్దల పని.' },
    },
    'elc-t9': {
      objectives: [{ en: 'Explain the basic idea of digital logic gates.', te: 'డిజిటల్ లాజిక్ గేట్ల ప్రాథమిక భావనను వివరించడం.' }, { en: 'Read simple AND, OR and NOT truth tables.', te: 'సరళమైన AND, OR, NOT ట్రూత్ టేబుళ్లను చదవడం.' }],
      introduction: { en: 'Digital systems use logic to make decisions from input values. In a simple model, inputs are represented as 0 or 1, often described as OFF and ON.', te: 'డిజిటల్ వ్యవస్థలు ఇన్‌పుట్ విలువల ఆధారంగా నిర్ణయాలు తీసుకోవడానికి లాజిక్‌ను ఉపయోగిస్తాయి. సరళ నమూనాలో ఇన్‌పుట్‌లను 0 లేదా 1గా, సాధారణంగా OFF లేదా ONగా సూచిస్తారు.' },
      visual: { kind: 'image-electricity', caption: { en: 'Truth-table overview for AND, OR and NOT logic.', te: 'AND, OR, NOT లాజిక్‌ల ట్రూత్ టేబుల్ అవలోకనం.' }, labels: ['AND', 'OR', 'NOT', 'Output'] },
      steps: [{ heading: { en: '1. AND gate', te: '1. AND గేట్' }, body: { en: 'An AND gate gives output 1 only when both inputs are 1. If either input is 0, the output is 0.', te: 'రెండు ఇన్‌పుట్‌లు 1గా ఉన్నప్పుడే AND గేట్ అవుట్‌పుట్ 1 ఇస్తుంది. ఏదైనా ఒక ఇన్‌పుట్ 0 అయితే అవుట్‌పుట్ 0.' } }, { heading: { en: '2. OR gate', te: '2. OR గేట్' }, body: { en: 'An OR gate gives output 1 when at least one input is 1. It gives 0 only when both inputs are 0.', te: 'కనీసం ఒక ఇన్‌పుట్ 1గా ఉన్నప్పుడు OR గేట్ అవుట్‌పుట్ 1 ఇస్తుంది. రెండు ఇన్‌పుట్‌లు 0గా ఉన్నప్పుడే అవుట్‌పుట్ 0.' } }, { heading: { en: '3. NOT gate', te: '3. NOT గేట్' }, body: { en: 'A NOT gate has one input and reverses it: 0 becomes 1 and 1 becomes 0. This is called inversion.', te: 'NOT గేట్‌కు ఒక ఇన్‌పుట్ ఉంటుంది; అది దానిని తారుమారు చేస్తుంది: 0 అనేది 1గా, 1 అనేది 0గా మారుతుంది. దీనిని ఇన్వర్షన్ అంటారు.' } }],
      realLifeExamples: [{ en: 'A digital system may combine several logic gates to process sensor or button signals.', te: 'డిజిటల్ వ్యవస్థ సెన్సార్ లేదా బటన్ సంకేతాలను ప్రాసెస్ చేయడానికి అనేక లాజిక్ గేట్లను కలపవచ్చు.' }],
      activity: { title: { en: 'Complete truth tables on paper', te: 'కాగితంపై ట్రూత్ టేబుళ్లు పూర్తి చేయండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-only activity', materials: ['Paper', 'Pencil'], howToIntroduce: { en: 'Write all possible input pairs: 00, 01, 10 and 11.', te: 'సాధ్యమైన ఇన్‌పుట్ జతలు 00, 01, 10, 11 రాయండి.' }, childParticipation: { en: 'Fill the outputs for AND and OR, then write the opposite value for NOT.', te: 'AND, OR అవుట్‌పుట్‌లను పూరించి, NOT కోసం వ్యతిరేక విలువ రాయండి.' }, whatChildLearns: { en: 'Logic gates follow consistent rules that can be represented in tables.', te: 'లాజిక్ గేట్లు పట్టికలతో చూపగల స్థిరమైన నియమాలను అనుసరిస్తాయి.' }, parentGuidance: { en: 'Use only pencil-and-paper truth tables or a teacher-approved simulator.', te: 'పెన్సిల్-కాగితం ట్రూత్ టేబుళ్లు లేదా ఉపాధ్యాయుడు ఆమోదించిన సిమ్యులేటర్ మాత్రమే వాడండి.' } },
      thinkPrompt: { en: 'Which gate would be suitable if an output should turn on only when two conditions are both true?', te: 'రెండు పరిస్థితులు నిజమైనప్పుడే అవుట్‌పుట్ ఆన్ కావాలంటే ఏ గేట్ సరిపోతుంది?' },
      fillBlanks: [{ id: 'elc-f9a', sentence: { en: 'An AND gate outputs 1 when ______ inputs are 1.', te: '______ ఇన్‌పుట్‌లు 1గా ఉన్నప్పుడు AND గేట్ 1 ఇస్తుంది.' }, answer: 'both' }],
      matchPairs: [{ id: 'elc-m9a', left: 'AND', right: 'Both inputs must be 1' }, { id: 'elc-m9b', left: 'OR', right: 'At least one input is 1' }, { id: 'elc-m9c', left: 'NOT', right: 'Reverses one input' }],
      writtenQuestions: [{ id: 'elc-w9a', type: 'short', question: { en: 'What output does an OR gate give for inputs 0 and 1?', te: '0, 1 ఇన్‌పుట్‌లకు OR గేట్ ఏ అవుట్‌పుట్ ఇస్తుంది?' }, sampleAnswer: { en: 'It gives output 1 because at least one input is 1.', te: 'కనీసం ఒక ఇన్‌పుట్ 1 కాబట్టి అవుట్‌పుట్ 1 ఇస్తుంది.' } }],
      quiz: [{ id: 'elc-q9a', question: { en: 'What does a NOT gate do?', te: 'NOT గేట్ ఏమి చేస్తుంది?' }, options: [{ en: 'Reverses its input', te: 'ఇన్‌పుట్‌ను తారుమారు చేస్తుంది' }, { en: 'Adds two inputs', te: 'రెండు ఇన్‌పుట్‌లను కలుపుతుంది' }, { en: 'Stores a file', te: 'ఫైల్ నిల్వ చేస్తుంది' }, { en: 'Measures temperature', te: 'ఉష్ణోగ్రత కొలుస్తుంది' }], correctIndex: 0, explanation: { en: 'NOT changes 0 to 1 and 1 to 0.', te: 'NOT, 0ను 1గా మరియు 1ను 0గా మారుస్తుంది.' } }],
      revisionNotes: [{ en: 'AND: both true; OR: at least one true; NOT: reverse the input.', te: 'AND: రెండూ నిజం; OR: కనీసం ఒకటి నిజం; NOT: ఇన్‌పుట్‌ను తారుమారు చేయడం.' }],
      safetyNote: { en: 'Learn logic using paper tables or simulations only. Do not build electronic logic circuits or connect them to appliances.', te: 'కాగితపు పట్టికలు లేదా సిమ్యులేటర్లతో మాత్రమే లాజిక్ నేర్చుకోండి. ఎలక్ట్రానిక్ లాజిక్ సర్క్యూట్లు నిర్మించకండి లేదా పరికరాలకు కలపకండి.' },
    },
  };

  const lesson = roboticsLessons[id] ?? droneLessons[id] ?? electricityLessons[id];
  if (lesson) {
    return {
      id, title, titleTe, durationMinutes: 30, contentStatus: 'complete',
      syllabusSource: 'Supplementary Enrichment', difficulty,
      printableType: 'lesson', lesson,
    };
  }

  return {
    id, title, titleTe, durationMinutes: 25, contentStatus: 'syllabus',
    syllabusSource: 'Supplementary Enrichment', difficulty,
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
