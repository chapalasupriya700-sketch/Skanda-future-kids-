import type { AcademyLevel, SubjectOrCourse, Topic } from './types.ts';

const vocLessonContent: Record<string, NonNullable<Topic['lesson']>> = {
  'tail-s2': {
    objectives: [{ en: 'Recognise common tailoring terms used in a garment pattern.', te: 'దుస్తుల ప్యాటర్న్‌లో వాడే సాధారణ టైలరింగ్ పదాలను గుర్తించడం.' }, { en: 'Distinguish stitching line, cutting line, seam, hem and grainline.', te: 'కుట్టు గీత, కటింగ్ గీత, సీమ్, హేమ్, గ్రెయిన్‌లైన్ మధ్య తేడా తెలుసుకోవడం.' }],
    introduction: { en: 'Tailoring uses a shared vocabulary so a design can be measured, cut, stitched and checked consistently. Learning the terms first makes pattern instructions easier to follow.', te: 'కొలవడం, కత్తిరించడం, కుట్టడం, తనిఖీ చేయడం ఒకే విధంగా జరగడానికి టైలరింగ్‌లో కొన్ని సాధారణ పదాలు వాడతారు. ముందుగా ఈ పదాలు నేర్చుకుంటే ప్యాటర్న్ సూచనలు సులభంగా అర్థమవుతాయి.' },
    visual: { kind: 'image-tailoring', caption: { en: 'Pattern vocabulary: seam, hem, fold, grainline and seam allowance.', te: 'ప్యాటర్న్ పదజాలం: సీమ్, హేమ్, మడత, గ్రెయిన్‌లైన్, సీమ్ అలవెన్స్.' }, labels: ['Seam', 'Hem', 'Fold', 'Grainline'] },
    steps: [{ heading: { en: '1. Seam and seam allowance', te: '1. సీమ్, సీమ్ అలవెన్స్' }, body: { en: 'A seam is the line where two fabric pieces are joined. Seam allowance is the extra fabric between the stitching line and the cut edge; its width is specified by the pattern.', te: 'రెండు బట్ట ముక్కలను కలిపే కుట్టు భాగాన్ని సీమ్ అంటారు. కుట్టు గీతకు కత్తిరించిన అంచుకు మధ్య ఉండే అదనపు బట్టను సీమ్ అలవెన్స్ అంటారు; దాని వెడల్పును ప్యాటర్న్ సూచిస్తుంది.' } }, { heading: { en: '2. Hem and fold', te: '2. హేమ్, మడత' }, body: { en: 'A hem is a finished edge, often made by folding the raw edge inward and stitching it. A fold line shows where fabric or paper is folded.', te: 'బట్ట అంచును లోపలికి మడిచి కుట్టి పూర్తి చేసే అంచును హేమ్ అంటారు. ఫోల్డ్ లైన్ అంటే బట్ట లేదా కాగితాన్ని ఎక్కడ మడవాలో చూపే గీత.' } }, { heading: { en: '3. Grainline and notches', te: '3. గ్రెయిన్‌లైన్, నాచెస్' }, body: { en: 'The grainline marks the direction the pattern should align with the fabric lengthwise threads. Notches are small matching marks that help align adjoining pieces.', te: 'బట్ట పొడవు దారాల దిశకు ప్యాటర్న్‌ను ఎలా అమర్చాలో గ్రెయిన్‌లైన్ చూపుతుంది. కలిసే ముక్కలను సరిపోల్చడానికి చిన్న గుర్తులు (నాచెస్) ఉపయోగపడతాయి.' } }],
    realLifeExamples: [{ en: 'A sleeve pattern may have notches that match the front and back armhole.', te: 'స్లీవ్ ప్యాటర్న్‌పై ముందు, వెనుక ఆర్మ్‌హోల్‌కు సరిపడే నాచెస్ ఉండవచ్చు.' }],
    activity: { title: { en: 'Label a paper pattern', te: 'కాగితపు ప్యాటర్న్‌పై పేర్లు గుర్తించండి' }, adultSupervisionRequired: false, supervisionLabel: 'Paper-only activity', materials: ['Paper pattern drawing', 'Pencil', 'Ruler'], howToIntroduce: { en: 'Draw a simple rectangle and mark a fold, seam line and hem.', te: 'ఒక సరళమైన దీర్ఘచతురస్రం గీసి ఫోల్డ్, సీమ్, హేమ్ గుర్తించండి.' }, childParticipation: { en: 'Add labels and explain what each line tells the tailor. Do not use scissors or a sewing machine for this activity.', te: 'ప్రతి గీత ఏమి చెబుతుందో పేర్లు రాసి వివరించండి. ఈ కార్యక్రమంలో కత్తెర లేదా కుట్టు యంత్రం వాడకండి.' }, whatChildLearns: { en: 'Pattern symbols communicate precise instructions.', te: 'ప్యాటర్న్ గుర్తులు ఖచ్చితమైన సూచనలు తెలియజేస్తాయి.' }, parentGuidance: { en: 'Keep this as a drawing and vocabulary exercise.', te: 'దీనిని చిత్రలేఖనం, పదజాల అభ్యాసంగా మాత్రమే ఉంచండి.' } },
    thinkPrompt: { en: 'Why should seam allowance be included when planning a pattern?', te: 'ప్యాటర్న్ తయారుచేసేటప్పుడు సీమ్ అలవెన్స్ ఎందుకు చేర్చాలి?' },
    fillBlanks: [{ id: 'tail-s2-f1', sentence: { en: 'The finished folded edge of a garment is called a ______.', te: 'దుస్తులో మడిచి పూర్తి చేసిన అంచును ______ అంటారు.' }, answer: 'hem' }],
    matchPairs: [{ id: 'tail-s2-m1', left: 'Seam', right: 'Joined line of fabric' }, { id: 'tail-s2-m2', left: 'Hem', right: 'Finished edge' }, { id: 'tail-s2-m3', left: 'Grainline', right: 'Fabric thread direction' }],
    writtenQuestions: [{ id: 'tail-s2-w1', type: 'short', question: { en: 'What is seam allowance?', te: 'సీమ్ అలవెన్స్ అంటే ఏమిటి?' }, sampleAnswer: { en: 'It is the extra fabric between the stitching line and cut edge.', te: 'కుట్టు గీతకు, కత్తిరించిన అంచుకు మధ్య ఉండే అదనపు బట్ట.' } }],
    quiz: [{ id: 'tail-s2-q1', question: { en: 'Which mark shows the direction of fabric threads?', te: 'బట్ట దారాల దిశను ఏ గుర్తు చూపుతుంది?' }, options: [{ en: 'Grainline', te: 'గ్రెయిన్‌లైన్' }, { en: 'Hem', te: 'హేమ్' }, { en: 'Button', te: 'బటన్' }, { en: 'Pocket', te: 'జేబు' }], correctIndex: 0, explanation: { en: 'The grainline aligns the pattern with the fabric thread direction.', te: 'గ్రెయిన్‌లైన్ ప్యాటర్న్‌ను బట్ట దారాల దిశకు సరిపోలుస్తుంది.' } }],
    revisionNotes: [{ en: 'A seam joins fabric; a hem finishes an edge; a grainline shows thread direction.', te: 'సీమ్ బట్టను కలుపుతుంది; హేమ్ అంచును పూర్తి చేస్తుంది; గ్రెయిన్‌లైన్ దారాల దిశను చూపుతుంది.' }],
    safetyNote: { en: 'This lesson uses paper diagrams only. Cutting tools, needles and sewing machines require adult instruction and supervision.', te: 'ఈ పాఠంలో కాగితపు చిత్రాలనే వాడాలి. కత్తిరింపు పరికరాలు, సూదులు, కుట్టు యంత్రాలకు పెద్దల శిక్షణ, పర్యవేక్షణ అవసరం.' },
  },
  'tail-s3': {
    objectives: [{ en: 'Identify fabric by appearance, feel and label information.', te: 'రూపం, స్పర్శ, లేబుల్ సమాచారం ఆధారంగా బట్టను గుర్తించడం.' }, { en: 'Explain why fabric choice affects garment comfort and care.', te: 'బట్ట ఎంపిక దుస్తుల సౌకర్యం, సంరక్షణపై ఎలా ప్రభావం చూపుతుందో వివరించడం.' }],
    introduction: { en: 'Fabric is made from fibres that are spun or formed into yarns and then made into cloth. A fabric label can tell us fibre content and care instructions.', te: 'ఫైబర్లను దారాలుగా తయారు చేసి, వాటితో బట్టను నేస్తారు లేదా తయారు చేస్తారు. బట్ట లేబుల్‌లో ఫైబర్ రకం, ఉతికే విధానం వంటి సమాచారం ఉంటుంది.' },
    visual: { kind: 'image-tailoring', caption: { en: 'Fabric study: woven, knitted and non-woven surfaces.', te: 'బట్టల అధ్యయనం: నేసినవి, అల్లినవి, నాన్-వోవెన్ ఉపరితలాలు.' }, labels: ['Woven', 'Knitted', 'Non-woven'] },
    steps: [{ heading: { en: '1. Fibre and fabric', te: '1. ఫైబర్, ఫ్యాబ్రిక్' }, body: { en: 'Cotton, wool, silk and polyester are examples of fibres. A fabric may contain one fibre or a blend. Read the label rather than guessing from appearance alone.', te: 'పత్తి, ఉన్ని, పట్టు, పాలిస్టర్ ఫైబర్లకు ఉదాహరణలు. బట్టలో ఒక ఫైబర్ లేదా మిశ్రమం ఉండవచ్చు. కేవలం రూపాన్ని బట్టి ఊహించకుండా లేబుల్ చదవాలి.' } }, { heading: { en: '2. Construction', te: '2. బట్ట నిర్మాణం' }, body: { en: 'Woven fabric has yarns crossing at right angles. Knitted fabric uses loops and often stretches. Non-woven fabric is made by bonding or pressing fibres together.', te: 'నేసిన బట్టలో దారాలు పరస్పరం అడ్డంగా ఉంటాయి. అల్లిన బట్టలో లూపులు ఉండి సాధారణంగా సాగుతుంది. నాన్-వోవెన్ బట్టలో ఫైబర్లను కలిపి లేదా ఒత్తి తయారు చేస్తారు.' } }, { heading: { en: '3. Care and suitability', te: '3. సంరక్షణ, అనుకూలత' }, body: { en: 'Consider breathability, warmth, drape, stretch, durability and washing needs. Follow the care label because heat or unsuitable washing can damage some fabrics.', te: 'గాలి ప్రసరణ, వెచ్చదనం, పడే తీరు, సాగుదల, మన్నిక, ఉతికే అవసరాలను పరిగణించాలి. వేడి లేదా సరిపోని ఉతకడం కొన్ని బట్టలను పాడుచేయవచ్చు కాబట్టి కేర్ లేబుల్ పాటించాలి.' } }],
    realLifeExamples: [{ en: 'A breathable cotton fabric may be comfortable in warm weather, while a wool fabric provides warmth in cold weather.', te: 'వేడిలో గాలి ప్రసరించే పత్తి బట్ట సౌకర్యంగా ఉండవచ్చు; చలిలో ఉన్ని వెచ్చదనాన్ని ఇస్తుంది.' }],
    activity: { title: { en: 'Fabric label detective', te: 'బట్ట లేబుల్‌ను పరిశీలించండి' }, adultSupervisionRequired: false, supervisionLabel: 'Observation activity', materials: ['Clean fabric labels or printed sample labels', 'Paper'], howToIntroduce: { en: 'Show printed sample labels with fibre content and care symbols.', te: 'ఫైబర్ వివరాలు, సంరక్షణ గుర్తులు ఉన్న నమూనా లేబుళ్లు చూపండి.' }, childParticipation: { en: 'Sort the labels by fibre type and list one care instruction from each.', te: 'ఫైబర్ రకం ప్రకారం లేబుళ్లను వర్గీకరించి, ఒక్కో దాని సంరక్షణ సూచన రాయండి.' }, whatChildLearns: { en: 'Labels provide more reliable information than guessing by touch.', te: 'స్పర్శ ఆధారంగా ఊహించడం కంటే లేబుళ్లు నమ్మదగిన సమాచారం ఇస్తాయి.' }, parentGuidance: { en: 'Use clean samples and avoid unknown fibres that may irritate skin.', te: 'శుభ్రమైన నమూనాలనే వాడండి; చర్మానికి ఇబ్బంది కలిగించే తెలియని ఫైబర్లను నివారించండి.' } },
    thinkPrompt: { en: 'Why is a care label important before washing a garment?', te: 'దుస్తులు ఉతకడానికి ముందు కేర్ లేబుల్ ఎందుకు ముఖ్యం?' },
    fillBlanks: [{ id: 'tail-s3-f1', sentence: { en: 'A fabric made with interlocking loops is usually ______.', te: 'పరస్పరం కలిసిన లూపులతో తయారైన బట్ట సాధారణంగా ______.' }, answer: 'knitted' }],
    matchPairs: [{ id: 'tail-s3-m1', left: 'Cotton', right: 'Plant-based fibre' }, { id: 'tail-s3-m2', left: 'Woven', right: 'Crossing yarns' }, { id: 'tail-s3-m3', left: 'Knitted', right: 'Interlocking loops' }],
    writtenQuestions: [{ id: 'tail-s3-w1', type: 'short', question: { en: 'Name two things to check on a fabric label.', te: 'బట్ట లేబుల్‌లో చూడాల్సిన రెండు విషయాలు చెప్పండి.' }, sampleAnswer: { en: 'Fibre content and washing/care instructions.', te: 'ఫైబర్ వివరాలు, ఉతికే లేదా సంరక్షణ సూచనలు.' } }],
    quiz: [{ id: 'tail-s3-q1', question: { en: 'Which fabric construction uses interlocking loops?', te: 'పరస్పరం కలిసిన లూపులు ఉండే బట్ట నిర్మాణం ఏది?' }, options: [{ en: 'Knitted', te: 'అల్లినది' }, { en: 'Woven', te: 'నేసినది' }, { en: 'Paper', te: 'కాగితం' }, { en: 'Metal sheet', te: 'లోహపు షీట్' }], correctIndex: 0, explanation: { en: 'Knitted fabrics are formed from interlocking loops.', te: 'అల్లిన బట్టలు పరస్పరం కలిసిన లూపులతో తయారవుతాయి.' } }],
    revisionNotes: [{ en: 'Check fibre content, fabric construction and care instructions.', te: 'ఫైబర్ వివరాలు, బట్ట నిర్మాణం, సంరక్షణ సూచనలు చూడాలి.' }],
  },
  'tail-s4': {
    objectives: [{ en: 'Compare natural, manufactured and blended fibres.', te: 'సహజ, తయారుచేసిన, మిశ్రమ ఫైబర్లను పోల్చడం.' }, { en: 'Relate fabric properties to suitable garment uses.', te: 'బట్ట లక్షణాలను తగిన దుస్తుల వినియోగంతో అనుసంధానించడం.' }],
    introduction: { en: 'Different fibres create fabrics with different properties. No single fabric is best for every purpose; the design, climate, comfort, durability and care needs all matter.', te: 'వేర్వేరు ఫైబర్లు వేర్వేరు లక్షణాలున్న బట్టలను తయారు చేస్తాయి. ప్రతి అవసరానికి ఒకే బట్ట ఉత్తమం కాదు; డిజైన్, వాతావరణం, సౌకర్యం, మన్నిక, సంరక్షణ అన్నీ ముఖ్యం.' },
    visual: { kind: 'image-tailoring', caption: { en: 'Compare fibre sources and properties before choosing a fabric.', te: 'బట్టను ఎంచుకునే ముందు ఫైబర్ మూలాలు, లక్షణాలను పోల్చండి.' }, labels: ['Natural', 'Manufactured', 'Blended'] },
    steps: [{ heading: { en: '1. Natural fibres', te: '1. సహజ ఫైబర్లు' }, body: { en: 'Cotton comes from a plant, wool from animal fleece and silk from silkworm cocoons. Natural fibres vary in softness, absorbency, warmth and care requirements.', te: 'పత్తి మొక్క నుంచి, ఉన్ని జంతువుల రోమాల నుంచి, పట్టు పట్టుపురుగు గూళ్ల నుంచి లభిస్తాయి. సహజ ఫైబర్లలో మృదుత్వం, తేమ పీల్చుకోవడం, వెచ్చదనం, సంరక్షణ అవసరాలు వేర్వేరుగా ఉంటాయి.' } }, { heading: { en: '2. Manufactured fibres', te: '2. తయారుచేసిన ఫైబర్లు' }, body: { en: 'Polyester and nylon are examples of manufactured fibres. They can offer strength, wrinkle resistance or quick drying, but their comfort and environmental impacts should also be considered.', te: 'పాలిస్టర్, నైలాన్ తయారుచేసిన ఫైబర్లకు ఉదాహరణలు. ఇవి బలం, ముడతలు తక్కువగా పడటం లేదా త్వరగా ఆరడం వంటి లక్షణాలు ఇవ్వవచ్చు; సౌకర్యం, పర్యావరణ ప్రభావం కూడా పరిగణించాలి.' } }, { heading: { en: '3. Blends and selection', te: '3. మిశ్రమాలు, ఎంపిక' }, body: { en: 'Blended fabrics combine fibres to balance properties. Compare the label, feel, stretch, drape, durability and care instructions before selecting fabric for a garment.', te: 'లక్షణాలను సమతుల్యం చేయడానికి మిశ్రమ బట్టల్లో ఫైబర్లను కలుపుతారు. దుస్తులకు బట్టను ఎంచుకునే ముందు లేబుల్, స్పర్శ, సాగుదల, పడే తీరు, మన్నిక, సంరక్షణ సూచనలు పోల్చాలి.' } }],
    realLifeExamples: [{ en: 'A school uniform may use a cotton-polyester blend to balance comfort and easy care.', te: 'సౌకర్యం, సులభ సంరక్షణ మధ్య సమతుల్యం కోసం స్కూల్ యూనిఫాంలో పత్తి-పాలిస్టర్ మిశ్రమం వాడవచ్చు.' }],
    activity: { title: { en: 'Choose a fabric for a purpose', te: 'అవసరానికి తగిన బట్టను ఎంచుకోండి' }, adultSupervisionRequired: false, supervisionLabel: 'Discussion activity', materials: ['Printed fabric samples or pictures', 'Paper'], howToIntroduce: { en: 'Present three fictional garment needs: warm layer, summer shirt and sportswear.', te: 'మూడు అవసరాలు చూపండి: వెచ్చని దుస్తులు, వేసవి షర్ట్, క్రీడా దుస్తులు.' }, childParticipation: { en: 'Choose a fabric type for each and justify the choice using properties, not brand names.', te: 'ప్రతి అవసరానికి బట్ట రకాన్ని ఎంచుకుని, బ్రాండ్ పేర్లతో కాకుండా లక్షణాల ఆధారంగా కారణం చెప్పండి.' }, whatChildLearns: { en: 'Fabric choice is a trade-off between comfort, performance, care and impact.', te: 'బట్ట ఎంపికలో సౌకర్యం, పనితీరు, సంరక్షణ, ప్రభావం మధ్య సమతుల్యం అవసరం.' }, parentGuidance: { en: 'Use pictures or labels; do not handle unknown or treated materials.', te: 'చిత్రాలు లేదా లేబుళ్లు వాడండి; తెలియని లేదా రసాయనాలతో చికిత్స చేసిన పదార్థాలను తాకనివ్వకండి.' } },
    thinkPrompt: { en: 'Why might a blended fabric be selected instead of a single-fibre fabric?', te: 'ఒకే ఫైబర్ బట్టకు బదులుగా మిశ్రమ బట్టను ఎందుకు ఎంచుకోవచ్చు?' },
    fillBlanks: [{ id: 'tail-s4-f1', sentence: { en: 'A fabric made by combining two or more fibre types is a ______.', te: 'రెండు లేదా అంతకంటే ఎక్కువ ఫైబర్లను కలిపి చేసిన బట్టను ______ అంటారు.' }, answer: 'blend' }],
    matchPairs: [{ id: 'tail-s4-m1', left: 'Cotton', right: 'Natural plant fibre' }, { id: 'tail-s4-m2', left: 'Wool', right: 'Natural animal fibre' }, { id: 'tail-s4-m3', left: 'Polyester', right: 'Manufactured fibre' }],
    writtenQuestions: [{ id: 'tail-s4-w1', type: 'short', question: { en: 'List three factors used when selecting fabric.', te: 'బట్టను ఎంచుకునేటప్పుడు చూసే మూడు అంశాలు రాయండి.' }, sampleAnswer: { en: 'Comfort, durability and care instructions.', te: 'సౌకర్యం, మన్నిక, సంరక్షణ సూచనలు.' } }],
    quiz: [{ id: 'tail-s4-q1', question: { en: 'Which is a manufactured fibre?', te: 'తయారుచేసిన ఫైబర్ ఏది?' }, options: [{ en: 'Polyester', te: 'పాలిస్టర్' }, { en: 'Cotton', te: 'పత్తి' }, { en: 'Wool', te: 'ఉన్ని' }, { en: 'Silk', te: 'పట్టు' }], correctIndex: 0, explanation: { en: 'Polyester is a manufactured fibre.', te: 'పాలిస్టర్ తయారుచేసిన ఫైబర్.' } }],
    revisionNotes: [{ en: 'Compare fibre source, comfort, durability, drape and care needs.', te: 'ఫైబర్ మూలం, సౌకర్యం, మన్నిక, పడే తీరు, సంరక్షణ అవసరాలు పోల్చాలి.' }],
  },
  'tail-s5': {
    objectives: [{ en: 'Name common body and garment measurements.', te: 'సాధారణ శరీర, దుస్తుల కొలతలను గుర్తించడం.' }, { en: 'Explain privacy, consent and accuracy in taking measurements.', te: 'కొలతలు తీసేటప్పుడు గోప్యత, అనుమతి, ఖచ్చితత్వాన్ని వివరించడం.' }],
    introduction: { en: 'Measurements help plan garment size and ease. A measurement is only useful when the person agrees, feels comfortable and the result is recorded clearly with units.', te: 'దుస్తుల పరిమాణం, సడలింపును ప్రణాళిక చేయడానికి కొలతలు సహాయపడతాయి. వ్యక్తి అంగీకరించి, సౌకర్యంగా ఉన్నప్పుడు, యూనిట్లతో స్పష్టంగా నమోదు చేసినప్పుడే కొలత ఉపయోగకరం.' },
    visual: { kind: 'image-tailoring', caption: { en: 'Measurement planning sheet: label, unit, date and fit preference.', te: 'కొలతల షీట్: పేరు, యూనిట్, తేదీ, ఫిట్ అభిరుచి.' }, labels: ['Chest', 'Shoulder', 'Length', 'Sleeve'] },
    steps: [{ heading: { en: '1. Measurement vocabulary', te: '1. కొలతల పదజాలం' }, body: { en: 'Common garment measurements include chest or bust circumference, waist, hip, shoulder width, sleeve length and garment length. Different garments need different measurements.', te: 'దుస్తుల కొలతల్లో ఛాతీ చుట్టుకొలత, నడుము, హిప్, భుజం వెడల్పు, చేతి పొడవు, దుస్తుల పొడవు ఉంటాయి. దుస్తుల రకాన్ని బట్టి అవసరమైన కొలతలు మారుతాయి.' } }, { heading: { en: '2. Units and recording', te: '2. యూనిట్లు, నమోదు' }, body: { en: 'Use one unit consistently, usually centimetres. Record the measurement name, value, date and intended garment. Recheck unclear entries instead of guessing.', te: 'ఒకే యూనిట్‌ను స్థిరంగా వాడాలి; సాధారణంగా సెంటీమీటర్లు వాడతారు. కొలత పేరు, విలువ, తేదీ, దుస్తుల రకాన్ని నమోదు చేయాలి. అర్థంకాని విలువను ఊహించకుండా మళ్లీ తనిఖీ చేయాలి.' } }, { heading: { en: '3. Consent and comfort', te: '3. అనుమతి, సౌకర్యం' }, body: { en: 'Ask permission before any measurement, explain what is being measured and allow the person to stop. For children, a parent or trusted adult should handle any real measurement; never publish personal measurements.', te: 'కొలతకు ముందు అనుమతి అడిగి, ఏది కొలుస్తున్నామో వివరించి, ఎప్పుడైనా ఆపే అవకాశం ఇవ్వాలి. పిల్లల నిజమైన కొలతలను తల్లిదండ్రులు లేదా నమ్మకమైన పెద్దలు మాత్రమే చూసుకోవాలి; వ్యక్తిగత కొలతలను ప్రచురించకూడదు.' } }],
    realLifeExamples: [{ en: 'A tailor may record a sample garment length in centimetres on a private order sheet.', te: 'టైలర్ ఒక నమూనా దుస్తుల పొడవును సెంటీమీటర్లలో వ్యక్తిగత ఆర్డర్ షీట్‌లో నమోదు చేయవచ్చు.' }],
    activity: { title: { en: 'Practise with a paper size chart', te: 'కాగితపు సైజ్ చార్ట్‌తో అభ్యాసం' }, adultSupervisionRequired: false, supervisionLabel: 'Fictional-data activity', materials: ['Printed fictional size chart', 'Pencil'], howToIntroduce: { en: 'Provide made-up sample sizes, not measurements of a real person.', te: 'నిజమైన వ్యక్తి కొలతలు కాకుండా ఊహాత్మక నమూనా సైజులు ఇవ్వండి.' }, childParticipation: { en: 'Read the sample values, check the centimetre unit and match them to a fictional garment chart.', te: 'నమూనా విలువలు చదివి, సెంటీమీటర్ యూనిట్ తనిఖీ చేసి, ఊహాత్మక దుస్తుల చార్ట్‌తో సరిపోల్చండి.' }, whatChildLearns: { en: 'Accurate records need clear labels, units and privacy.', te: 'ఖచ్చితమైన నమోదుకు స్పష్టమైన పేర్లు, యూనిట్లు, గోప్యత అవసరం.' }, parentGuidance: { en: 'Do not measure the child as part of this activity or share personal size information.', te: 'ఈ కార్యక్రమంలో పిల్లల కొలతలు తీసుకోకండి లేదా వ్యక్తిగత సైజ్ సమాచారాన్ని పంచుకోకండి.' } },
    thinkPrompt: { en: 'Why should a tailor ask permission and record measurements privately?', te: 'టైలర్ అనుమతి తీసుకుని కొలతలను గోప్యంగా ఎందుకు నమోదు చేయాలి?' },
    fillBlanks: [{ id: 'tail-s5-f1', sentence: { en: 'A measurement value should always include its ______.', te: 'కొలత విలువతో పాటు దాని ______ కూడా ఉండాలి.' }, answer: 'unit' }],
    matchPairs: [{ id: 'tail-s5-m1', left: 'Waist', right: 'Measurement around the middle torso' }, { id: 'tail-s5-m2', left: 'Sleeve length', right: 'Length along the sleeve' }, { id: 'tail-s5-m3', left: 'Centimetre', right: 'Unit of length' }],
    writtenQuestions: [{ id: 'tail-s5-w1', type: 'short', question: { en: 'Give two good practices when recording measurements.', te: 'కొలతలు నమోదు చేసేటప్పుడు పాటించాల్సిన రెండు మంచి పద్ధతులు చెప్పండి.' }, sampleAnswer: { en: 'Use clear labels and units, and keep the record private with consent.', te: 'స్పష్టమైన పేర్లు, యూనిట్లు వాడి, అనుమతితో గోప్యంగా నమోదు చేయాలి.' } }],
    quiz: [{ id: 'tail-s5-q1', question: { en: 'Which unit is commonly used for garment measurements?', te: 'దుస్తుల కొలతలకు సాధారణంగా ఏ యూనిట్ వాడతారు?' }, options: [{ en: 'Centimetre', te: 'సెంటీమీటర్' }, { en: 'Litre', te: 'లీటర్' }, { en: 'Kilowatt', te: 'కిలోవాట్' }, { en: 'Degree Celsius', te: 'డిగ్రీ సెల్సియస్' }], correctIndex: 0, explanation: { en: 'Centimetres are commonly used for garment measurements.', te: 'దుస్తుల కొలతలకు సెంటీమీటర్లు సాధారణంగా వాడతారు.' } }],
    revisionNotes: [{ en: 'Record the correct measurement, unit, garment and date; protect privacy.', te: 'సరైన కొలత, యూనిట్, దుస్తుల రకం, తేదీ నమోదు చేసి గోప్యత కాపాడాలి.' }],
    safetyNote: { en: 'This activity uses fictional sizes only. Real measurements require consent, privacy and an appropriate trusted adult.', te: 'ఈ కార్యక్రమంలో ఊహాత్మక సైజులనే వాడాలి. నిజమైన కొలతలకు అనుమతి, గోప్యత, నమ్మకమైన పెద్దల సహాయం అవసరం.' },
  },
  'ck-s6': {
    objectives: [{ en: 'Identify key food hygiene practices.', te: 'ఆహార పరిశుభ్రతకు అవసరమైన ముఖ్య పద్ధతులను గుర్తించడం.' }, { en: 'Recognise kitchen hazards and when to ask an adult for help.', te: 'వంటగది ప్రమాదాలను గుర్తించి ఎప్పుడు పెద్దల సహాయం అడగాలో తెలుసుకోవడం.' }],
    introduction: { en: 'Food hygiene helps prevent contamination and foodborne illness. Clean hands, safe water, clean surfaces and correct storage are important at every stage of food preparation.', te: 'ఆహార పరిశుభ్రత కలుషితాన్ని, ఆహారం వల్ల వచ్చే అనారోగ్యాన్ని నివారించడంలో సహాయపడుతుంది. శుభ్రమైన చేతులు, సురక్షిత నీరు, శుభ్రమైన ఉపరితలాలు, సరైన నిల్వ ప్రతి దశలో ముఖ్యం.' },
    visual: { kind: 'image-nutrition', caption: { en: 'Clean hands, clean surfaces, separate raw and ready-to-eat foods, and safe storage.', te: 'శుభ్రమైన చేతులు, ఉపరితలాలు, ముడి మరియు తినడానికి సిద్ధమైన ఆహారాన్ని వేరు చేయడం, సురక్షిత నిల్వ.' }, labels: ['Clean', 'Separate', 'Cook safely', 'Store safely'] },
    steps: [{ heading: { en: '1. Personal hygiene', te: '1. వ్యక్తిగత పరిశుభ్రత' }, body: { en: 'Wash hands with soap and clean water before handling food and after using the toilet, coughing or touching waste. Keep hair secured and cover cuts with a clean dressing.', te: 'ఆహారాన్ని తాకే ముందు, మరుగుదొడ్డి వాడిన తర్వాత, దగ్గిన తర్వాత లేదా చెత్తను తాకిన తర్వాత సబ్బు, శుభ్రమైన నీటితో చేతులు కడగాలి. జుట్టు కట్టుకుని, గాయాలను శుభ్రమైన కవర్‌తో కప్పాలి.' } }, { heading: { en: '2. Prevent cross-contamination', te: '2. కలుషితం కలవకుండా చూడండి' }, body: { en: 'Keep raw foods separate from cooked or ready-to-eat foods. Use clean utensils and surfaces. Wash fruits and vegetables with safe water; adults should handle raw meat and its preparation areas.', te: 'ముడి ఆహారాన్ని వండిన లేదా తినడానికి సిద్ధమైన ఆహారం నుంచి వేరుగా ఉంచాలి. శుభ్రమైన పాత్రలు, ఉపరితలాలు వాడాలి. పండ్లు, కూరగాయలను సురక్షిత నీటితో కడగాలి; ముడి మాంసం, దాని తయారీ ప్రాంతాలను పెద్దలే చూసుకోవాలి.' } }, { heading: { en: '3. Safe kitchen behaviour', te: '3. వంటగది భద్రత' }, body: { en: 'Children should stay away from hot stoves, boiling liquids, sharp knives, electrical appliances and chemicals. An adult should operate cooking equipment and decide whether food is safely cooked and stored.', te: 'పిల్లలు వేడి పొయ్యి, మరిగే ద్రవాలు, పదునైన కత్తులు, విద్యుత్ పరికరాలు, రసాయనాల దగ్గరకు వెళ్లకూడదు. వంట పరికరాలను పెద్దలే నడపాలి; ఆహారం సురక్షితంగా ఉడికిందా, నిల్వ చేశారా అనేది వారే నిర్ణయించాలి.' } }],
    realLifeExamples: [{ en: 'A clean serving spoon helps prevent germs from hands entering a shared dish.', te: 'శుభ్రమైన వడ్డించే చెంచా చేతుల నుంచి సూక్ష్మక్రిములు సామూహిక ఆహారంలోకి వెళ్లకుండా సహాయపడుతుంది.' }],
    activity: { title: { en: 'Food hygiene picture sort', te: 'ఆహార పరిశుభ్రత చిత్రాల వర్గీకరణ' }, adultSupervisionRequired: false, supervisionLabel: 'Picture-only activity', materials: ['Printed hygiene pictures', 'Paper'], howToIntroduce: { en: 'Show pictures of handwashing, covered food, separate raw food and a hot stove.', te: 'చేతులు కడగడం, మూతపెట్టిన ఆహారం, వేరు చేసిన ముడి ఆహారం, వేడి పొయ్యి చిత్రాలు చూపండి.' }, childParticipation: { en: 'Sort pictures into safe habits and hazards. Do not handle food, knives, heat or appliances.', te: 'చిత్రాలను సురక్షిత అలవాట్లు, ప్రమాదాలుగా వర్గీకరించండి. ఆహారం, కత్తులు, వేడి లేదా పరికరాలను తాకకండి.' }, whatChildLearns: { en: 'Hygiene and adult supervision reduce kitchen risks.', te: 'పరిశుభ్రత, పెద్దల పర్యవేక్షణ వంటగది ప్రమాదాలను తగ్గిస్తాయి.' }, parentGuidance: { en: 'Keep children away from active cooking areas and supervise all food preparation.', te: 'వంట జరుగుతున్న ప్రాంతానికి పిల్లలను దూరంగా ఉంచి, ఆహార తయారీని పెద్దలు పర్యవేక్షించాలి.' } },
    thinkPrompt: { en: 'Why should raw foods be kept separate from ready-to-eat foods?', te: 'ముడి ఆహారాన్ని తినడానికి సిద్ధమైన ఆహారం నుంచి ఎందుకు వేరుగా ఉంచాలి?' },
    fillBlanks: [{ id: 'ck-s6-f1', sentence: { en: 'Wash hands with soap and clean ______ before handling food.', te: 'ఆహారాన్ని తాకే ముందు సబ్బు, శుభ్రమైన ______ తో చేతులు కడగాలి.' }, answer: 'water' }],
    matchPairs: [{ id: 'ck-s6-m1', left: 'Handwashing', right: 'Removes dirt and germs' }, { id: 'ck-s6-m2', left: 'Separate storage', right: 'Prevents cross-contamination' }, { id: 'ck-s6-m3', left: 'Adult supervision', right: 'Keeps children away from hazards' }],
    writtenQuestions: [{ id: 'ck-s6-w1', type: 'short', question: { en: 'List three food hygiene habits.', te: 'ఆహార పరిశుభ్రతకు మూడు అలవాట్లు రాయండి.' }, sampleAnswer: { en: 'Wash hands, keep surfaces clean and separate raw foods.', te: 'చేతులు కడగడం, ఉపరితలాలు శుభ్రంగా ఉంచడం, ముడి ఆహారాన్ని వేరు చేయడం.' } }],
    quiz: [{ id: 'ck-s6-q1', question: { en: 'What helps prevent cross-contamination?', te: 'కలుషితం కలవకుండా ఏది సహాయపడుతుంది?' }, options: [{ en: 'Separating raw and ready-to-eat foods', te: 'ముడి, సిద్ధమైన ఆహారాన్ని వేరు చేయడం' }, { en: 'Using one unwashed board for everything', te: 'అన్నింటికీ ఒకే కడగని బోర్డు వాడడం' }, { en: 'Leaving food uncovered', te: 'ఆహారాన్ని మూత లేకుండా ఉంచడం' }, { en: 'Skipping handwashing', te: 'చేతులు కడగకపోవడం' }], correctIndex: 0, explanation: { en: 'Separation reduces the chance of germs moving between foods.', te: 'వేరు ఉంచడం వల్ల ఆహారాల మధ్య సూక్ష్మక్రిములు మారే అవకాశం తగ్గుతుంది.' } }],
    revisionNotes: [{ en: 'Clean hands and surfaces, separate raw foods and store food safely.', te: 'చేతులు, ఉపరితలాలు శుభ్రంగా ఉంచి, ముడి ఆహారాన్ని వేరు చేసి, సురక్షితంగా నిల్వ చేయాలి.' }],
    safetyNote: { en: 'Children must not use knives, stoves, hot liquids or electrical kitchen appliances. All cooking is for trained adults with appropriate supervision.', te: 'పిల్లలు కత్తులు, పొయ్యి, వేడి ద్రవాలు లేదా విద్యుత్ వంట పరికరాలు వాడకూడదు. వంట పనులు తగిన పర్యవేక్షణలో పెద్దలే చేయాలి.' },
  },
  'vel-t1': {
    objectives: [{ en: 'Recognise common household electrical hazards.', te: 'ఇంట్లో కనిపించే సాధారణ విద్యుత్ ప్రమాదాలను గుర్తించడం.' }, { en: 'Know safe actions and how to alert a trusted adult.', te: 'సురక్షిత చర్యలు, నమ్మకమైన పెద్దలకు ఎలా తెలియజేయాలో తెలుసుకోవడం.' }],
    introduction: { en: 'Electricity powers many home devices, but damaged cords, wet areas and overloaded outlets can be dangerous. Children should observe safety signs and never try to repair electrical equipment.', te: 'విద్యుత్తు అనేక గృహ పరికరాలకు శక్తినిస్తుంది. కానీ దెబ్బతిన్న వైర్లు, తడి ప్రదేశాలు, అధిక లోడ్ ఉన్న సాకెట్లు ప్రమాదకరం. పిల్లలు భద్రతా సూచనలు గమనించాలి; విద్యుత్ పరికరాలను మరమ్మతు చేయడానికి ప్రయత్నించకూడదు.' },
    visual: { kind: 'image-vocational', caption: { en: 'Safe habits: dry hands, intact equipment, clear access and adult help.', te: 'సురక్షిత అలవాట్లు: పొడి చేతులు, సరిగా ఉన్న పరికరాలు, ఖాళీ ప్రదేశం, పెద్దల సహాయం.' }, labels: ['Dry', 'Undamaged', 'Keep clear', 'Tell an adult'] },
    steps: [{ heading: { en: '1. Keep water away', te: '1. నీటికి దూరంగా ఉండండి' }, body: { en: 'Never touch plugs, switches or appliances with wet hands or while standing in water. Keep drinks away from electrical equipment.', te: 'తడి చేతులతో లేదా నీటిలో నిలబడి ప్లగ్‌లు, స్విచ్‌లు, పరికరాలను తాకకండి. విద్యుత్ పరికరాల దగ్గర పానీయాలు ఉంచకండి.' } }, { heading: { en: '2. Notice warning signs', te: '2. హెచ్చరిక సంకేతాలు గుర్తించండి' }, body: { en: 'Frayed cords, cracked plugs, unusual heat, sparks, buzzing or a burning smell are warning signs. Do not touch or investigate; move away and tell an adult immediately.', te: 'చిరిగిన వైర్లు, పగిలిన ప్లగ్‌లు, అసాధారణ వేడి, మెరుపులు, గుజ్జుమనే శబ్దం లేదా కాలిన వాసన హెచ్చరికలు. తాకకండి, పరిశీలించడానికి ప్రయత్నించకండి; దూరంగా వెళ్లి వెంటనే పెద్దలకు చెప్పండి.' } }, { heading: { en: '3. Safe response', te: '3. సురక్షిత స్పందన' }, body: { en: 'Do not insert objects into sockets, pull cords, open appliance covers or attempt repairs. Keep others away and let a qualified adult or electrician handle the problem.', te: 'సాకెట్లలో వస్తువులు పెట్టకండి, వైర్లను లాగకండి, పరికరాల కవర్లు తెరవకండి, మరమ్మతు చేయకండి. ఇతరులను దూరంగా ఉంచి అర్హత కలిగిన పెద్దలు లేదా ఎలక్ట్రీషియన్‌కు అప్పగించండి.' } }],
    realLifeExamples: [{ en: 'If a plug looks cracked, leave it alone and tell a parent or teacher.', te: 'ప్లగ్ పగిలినట్లు కనిపిస్తే దాన్ని తాకకుండా తల్లిదండ్రులు లేదా ఉపాధ్యాయులకు చెప్పండి.' }],
    activity: { title: { en: 'Spot the hazard in pictures', te: 'చిత్రాల్లో ప్రమాదాన్ని గుర్తించండి' }, adultSupervisionRequired: false, supervisionLabel: 'Picture-only activity', materials: ['Printed safety pictures', 'Pencil'], howToIntroduce: { en: 'Show drawings of a wet floor near a socket, a damaged cable and a clear dry area.', te: 'సాకెట్ దగ్గర తడి నేల, దెబ్బతిన్న వైరు, పొడి ఖాళీ ప్రదేశం చిత్రాలు చూపండి.' }, childParticipation: { en: 'Circle the hazards on paper and write “Tell an adult” beside each. Do not inspect real electrical items.', te: 'కాగితంపై ప్రమాదాలను వృత్తం చేసి, ప్రతి దాని పక్కన “పెద్దలకు చెప్పాలి” అని రాయండి. నిజమైన విద్యుత్ వస్తువులను పరిశీలించకండి.' }, whatChildLearns: { en: 'Recognising hazards and keeping distance is safer than trying to fix them.', te: 'ప్రమాదాలను గుర్తించి దూరంగా ఉండటం, వాటిని సరిచేయడానికి ప్రయత్నించడం కంటే సురక్షితం.' }, parentGuidance: { en: 'Keep sockets protected and arrange repairs through a qualified electrician.', te: 'సాకెట్లకు రక్షణ ఏర్పాటు చేసి, మరమ్మతులను అర్హత కలిగిన ఎలక్ట్రీషియన్‌తో చేయించండి.' } },
    thinkPrompt: { en: 'What should you do if you notice a damaged electrical cord?', te: 'దెబ్బతిన్న విద్యుత్ వైరు కనిపిస్తే ఏమి చేయాలి?' },
    fillBlanks: [{ id: 'vel-t1-f1', sentence: { en: 'If an electrical item looks damaged, move away and tell an ______.', te: 'విద్యుత్ వస్తువు దెబ్బతిన్నట్లు కనిపిస్తే దూరంగా వెళ్లి ______ కు చెప్పాలి.' }, answer: 'adult' }],
    matchPairs: [{ id: 'vel-t1-m1', left: 'Wet hands', right: 'Keep away from electrical devices' }, { id: 'vel-t1-m2', left: 'Frayed cord', right: 'Warning sign' }, { id: 'vel-t1-m3', left: 'Electrical repair', right: 'Qualified electrician' }],
    writtenQuestions: [{ id: 'vel-t1-w1', type: 'short', question: { en: 'Name two electrical warning signs.', te: 'విద్యుత్ ప్రమాదానికి రెండు హెచ్చరిక సంకేతాలు చెప్పండి.' }, sampleAnswer: { en: 'A damaged cord and a cracked plug are warning signs.', te: 'దెబ్బతిన్న వైరు, పగిలిన ప్లగ్ హెచ్చరిక సంకేతాలు.' } }],
    quiz: [{ id: 'vel-t1-q1', question: { en: 'What should a child do after noticing a damaged electrical cord?', te: 'దెబ్బతిన్న విద్యుత్ వైరు కనిపిస్తే పిల్లలు ఏమి చేయాలి?' }, options: [{ en: 'Move away and tell an adult', te: 'దూరంగా వెళ్లి పెద్దలకు చెప్పాలి' }, { en: 'Open the plug', te: 'ప్లగ్ తెరవాలి' }, { en: 'Touch it to test', te: 'పరీక్షించడానికి తాకాలి' }, { en: 'Pull the cord', te: 'వైరు లాగాలి' }], correctIndex: 0, explanation: { en: 'Children should keep away and let a qualified adult handle it.', te: 'పిల్లలు దూరంగా ఉండి అర్హత కలిగిన పెద్దలకు అప్పగించాలి.' } }],
    revisionNotes: [{ en: 'Keep electricity away from water; never touch damaged equipment; tell an adult.', te: 'విద్యుత్తును నీటికి దూరంగా ఉంచాలి; దెబ్బతిన్న పరికరాలను తాకకూడదు; పెద్దలకు చెప్పాలి.' }],
    safetyNote: { en: 'Never open sockets, plugs or appliances, handle exposed wires, or attempt electrical repairs. Only qualified adults should do electrical work.', te: 'సాకెట్లు, ప్లగ్‌లు, పరికరాలు తెరవకండి; బయటపడిన వైర్లను తాకకండి; విద్యుత్ మరమ్మతులు చేయకండి. అర్హత కలిగిన పెద్దలే విద్యుత్ పనులు చేయాలి.' },
  },
};

function vocPending(
  id: string,
  title: string,
  titleTe: string,
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced',
  printableType: 'pattern' | 'recipe' | 'diagram' | 'lesson' = 'lesson',
): Topic {
  const lesson = vocLessonContent[id];
  if (lesson) {
    return {
      id, title, titleTe, durationMinutes: 25, contentStatus: 'complete',
      syllabusSource: 'Supplementary Enrichment', difficulty, printableType, lesson,
      summary: {
        en: `Bilingual lesson with key concepts, examples, a safe learning activity, review and quiz: ${title}.`,
        te: `ముఖ్య భావనలు, ఉదాహరణలు, సురక్షిత అభ్యాసం, పునశ్చరణ, క్విజ్‌తో కూడిన ద్విభాషా పాఠం: ${titleTe}.`,
      },
    };
  }
  return {
    id, title, titleTe, durationMinutes: 25, contentStatus: 'syllabus',
    syllabusSource: 'Supplementary Enrichment', difficulty, printableType,
    summary: {
      en: `Included in the course roadmap; full lesson content is not yet authored: ${title}.`,
      te: `ఈ అంశం కోర్సు ప్రణాళికలో ఉంది; పూర్తి పాఠ్యాంశం ఇంకా తయారు కాలేదు: ${titleTe}.`,
    },
  };
}

const tailoringCourse: SubjectOrCourse = {
  id: 'voc-tailoring',
  name: 'A. Complete Tailoring & Fashion Design',
  nameTe: 'టైలరింగ్ మరియు ఫ్యాషన్ డిజైన్',
  shortDesc: 'Full 29-topic syllabus: fabrics, body measurement charts, patterns, collars, sleeves, stitches & boutique basics.',
  shortDescTe: '29 అంశాల పూర్తి సిలబస్: బట్టల రకాలు, కొలతలు, ప్యాటర్న్స్, కాలర్లు, స్లీవ్స్, కుట్లు మరియు బొటిక్.',
  levelTag: '29 Topics · Printable A4 Patterns',
  modelExamTitle: 'Tailoring & Pattern Reading Assessment',
  chapters: [
    {
      id: 'tail-u1',
      unitNumber: 1,
      title: 'Measurement Charts & Shirt Pattern Drafting',
      titleTe: 'కొలతల పట్టిక మరియు షర్ట్ ప్యాటర్న్ డ్రాఫ్టింగ్',
      topics: [
        {
          id: 'tail-t1',
          title: 'Body Measurements & Classic Kids Shirt Pattern (Scale Sheet)',
          titleTe: 'శరీర కొలతలు మరియు పిల్లల షర్ట్ ప్యాటర్న్ (స్కేల్ షీట్)',
          durationMinutes: 35,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'pattern',
          lesson: {
            objectives: [
              { en: 'Record chest, shoulder, sleeve, and garment length accurately using a measuring tape.', te: 'కొలత టేప్‌తో ఛాతీ, భుజం, చేతి పొడవు మరియు మొత్తం పొడవును సరిగ్గా కొలవడం.' },
              { en: 'Read a scaled shirt front/back pattern block with grainline, fold line, and seam allowance.', te: 'గ్రెయిన్‌లైన్, ఫోల్డ్ లైన్, సీమ్ అలవెన్స్‌తో కూడిన షర్ట్ ప్యాటర్న్‌ను చదవడం.' },
            ],
            introduction: {
              en: 'Great tailoring begins before anyone touches scissors! Accurate body measurements and a clean paper pattern ensure every shirt fits comfortably and neatly.',
              te: 'మంచి టైలరింగ్ కత్తెర ముట్టకముందే మొదలవుతుంది! ఖచ్చితమైన కొలతలు, స్పష్టమైన పేపర్ ప్యాటర్న్ దుస్తులు చక్కగా సరిపోయేలా చేస్తాయి.',
            },
            visual: {
              kind: 'svg-tailoring-shirt-pattern',
              scaleCm: 10,
              caption: { en: 'Printable Shirt Pattern Block & Cutting Layout (1 cm grid scale reference, seam allowance 1.5 cm marked with dashed line).', te: 'ప్రింటబుల్ షర్ట్ ప్యాటర్న్ మరియు కటింగ్ లేఅవుట్ (1.5 సెం.మీ సీమ్ అలవెన్స్ గీతలతో).' },
            },
            steps: [
              { heading: { en: '1. Four Essential Shirt Measurements', te: '1. నాలుగు ముఖ్య కొలతలు' }, body: { en: 'Chest (fullest part, add 6–8 cm ease for movement), Shoulder Width (bone to bone), Shirt Length (neck base to hip), Sleeve Length (shoulder edge to wrist/elbow).', te: 'ఛాతీ చుట్టుకొలత (కదలికకు 6–8 సెం.మీ అదనపు సడలింపు), భుజం వెడల్పు, షర్ట్ పొడవు, చేతి పొడవు.' } },
              { heading: { en: '2. Sample Kids Size Chart (Reference cm)', te: '2. పిల్లల కొలతల పట్టిక (సెం.మీలలో)' }, body: { en: 'Age 4–5: Chest 60 cm · Shoulder 27 cm · Length 42 cm. Age 6–7: Chest 64 cm · Shoulder 29 cm · Length 46 cm. Age 8–9: Chest 68 cm · Shoulder 31 cm · Length 50 cm.', te: '4–5 ఏళ్లు: ఛాతీ 60 · భుజం 27 · పొడవు 42 సెం.మీ. 6–7 ఏళ్లు: ఛాతీ 64 · భుజం 29 · పొడవు 46 సెం.మీ.' } },
              { heading: { en: '3. Pattern Symbols to Read', te: '3. ప్యాటర్న్ గుర్తులు' }, body: { en: 'Solid line = stitching line · Dashed outer line = cutting line (+1.5 cm seam allowance) · Fold bracket = place firmly on folded fabric edge · Grainline arrow = align parallel to fabric selvage.', te: 'నిండైన గీత = కుట్టు గీత · చుక్కల గీత = కటింగ్ గీత (+1.5 సెం.మీ) · బాణం గుర్తు = బట్ట పొడుగు వైపు.' } },
            ],
            realLifeExamples: [
              { en: 'Checking a printable A4 5 cm / 10 cm calibration square guarantees your home printer did not shrink the pattern!', te: 'A4 ప్రింట్‌లో 5 సెం.మీ / 10 సెం.మీ స్కేల్ బాక్స్‌ను స్కేల్‌తో చెక్ చేస్తే ప్యాటర్న్ పరిమాణం సరిగ్గా ఉంటుంది.' },
            ],
            activity: {
              title: { en: 'Measure a Ready-Made Shirt (Paper Practice)', te: 'రెడీమేడ్ షర్ట్ కొలతలు నమోదు చేయడం' },
              adultSupervisionRequired: true,
              supervisionLabel: 'Adult supervision for scissors & pins',
              materials: ['Soft cm/inch measuring tape', 'Flat folded shirt', 'Paper sheet & pencil', 'Ruler'],
              howToIntroduce: { en: 'Lay a comfortable shirt flat on a table — zero sharp tools needed for measuring.', te: 'బల్లపై ఒక చక్కటి షర్ట్‌ను సమతలంగా పరచి కొలతలు తీసుకోవడం నేర్పండి.' },
              childParticipation: { en: 'Record Chest width (×2 for circumference), Length, and Sleeve length in a neat measurement chart.', te: 'ఛాతీ వెడల్పు, పొడవు, చేతి పొడవును పట్టికలో నమోదు చేయండి.' },
              whatChildLearns: { en: 'How flat 2D measurements transform into a comfortable 3D garment.', te: '2D కొలతలు 3D దుస్తులుగా ఎలా మారతాయో అర్థమవుతుంది.' },
              parentGuidance: { en: 'Fabric shears, needles, and sewing machines must be handled only by adults or trained teens.', te: 'కత్తెర, సూదులు, కుట్టు యంత్రాలను కేవలం పెద్దల పర్యవేక్షణలోనే వాడాలి.' },
            },
            thinkPrompt: { en: 'Why do tailors always add "ease" (extra cm) on top of a tight body chest measurement?', te: 'టైలర్లు ఎప్పుడూ శరీర కొలత కంటే కొంచెం అదనపు సడలింపు (Ease) ఎందుకు కలుపుతారు?' },
            fillBlanks: [{ id: 'tail-f1', sentence: { en: 'The extra border kept between stitching line and cutting line is called seam ___.', te: 'కుట్టు గీతకు, కటింగ్ గీతకు మధ్య ఉంచే అదనపు అంచును సీమ్ ___ అంటారు.' }, answer: 'allowance' }],
            matchPairs: [
              { id: 'tm1', left: 'Grainline Arrow', right: 'Align with fabric selvage' },
              { id: 'tm2', left: 'Place on Fold', right: 'Zero seam down center' },
              { id: 'tm3', left: 'Seam Allowance', right: 'Extra 1.5 cm cutting margin' },
              { id: 'tm4', left: 'Ease', right: 'Comfort space to breathe/move' },
            ],
            writtenQuestions: [
              { id: 'tail-w1', type: 'short', question: { en: 'Why should you verify the printed calibration square before tracing a garment pattern?', te: 'ప్యాటర్న్ కట్ చేయడానికి ముందు ప్రింట్ స్కేల్ బాక్స్‌ను ఎందుకు కొలిచి చూడాలి?' }, sampleAnswer: { en: 'To confirm the printer used 100% actual scale and did not shrink or stretch the measurements.', te: 'ప్రింటర్ ప్యాటర్న్‌ను చిన్నదిగా లేదా పెద్దదిగా చేయకుండా 100% ఖచ్చితమైన పరిమాణంలో ప్రింట్ చేసిందని నిర్ధారించుకోవడానికి.' } },
            ],
            quiz: [
              { id: 'tail-q1', question: { en: 'If half-chest width on a flat shirt is 34 cm, what is the full chest measurement?', te: 'సమతలంగా ఉన్న షర్ట్ సగం ఛాతీ 34 సెం.మీ అయితే పూర్తి ఛాతీ చుట్టుకొలత ఎంత?' }, options: [{ en: '34 cm', te: '34 సెం.మీ' }, { en: '68 cm', te: '68 సెం.మీ' }, { en: '17 cm', te: '17 సెం.మీ' }, { en: '100 cm', te: '100 సెం.మీ' }], correctIndex: 1, explanation: { en: 'Full chest circumference = front half + back half = 34 × 2 = 68 cm.', te: '34 × 2 = 68 సెం.మీ.' } },
              { id: 'tail-q2', question: { en: 'What does "Place on Fold" mean on a pattern sheet?', te: 'ప్యాటర్న్‌పై "Place on Fold" అంటే ఏమిటి?' }, options: [{ en: 'Cut through the edge', te: 'అంచును కట్ చేయాలి' }, { en: 'Align straight edge along folded fabric', te: 'మడిచిన బట్ట అంచుపై ఉంచాలి' }, { en: 'Add buttons here', te: 'బటన్లు పెట్టాలి' }, { en: 'Iron first', te: 'ఇస్త్రీ చేయాలి' }], correctIndex: 1, explanation: { en: 'Keeping the center on a fold creates one smooth symmetrical piece with no center seam.', te: 'మడతపై పెట్టి కట్ చేస్తే మధ్య కుట్టు లేకుండా సమరూపమైన పూర్తి భాగం వస్తుంది.' } },
            ],
            revisionNotes: [
              { en: 'Always measure comfortably with ease added for breathing and movement.', te: 'ఎప్పుడూ కదలిక కోసం అదనపు సడలింపు కలపాలి.' },
              { en: 'Print patterns at 100% scale and check the calibration ruler box.', te: 'ప్యాటర్న్‌ను 100% స్కేల్‌లో ప్రింట్ చేసి రూలర్‌తో సరిచూడాలి.' },
            ],
            safetyNote: {
              en: 'Adult supervision required when handling sharp shears, needles, pins, or sewing machines. Young learners practice safely with paper patterns and measuring tapes.',
              te: 'పదునైన కత్తెరలు, సూదులు, పిన్నులు, కుట్టు యంత్రాల వద్ద పెద్దల పర్యవేక్షణ తప్పనిసరి.',
            },
          },
        },
        {
          id: 'tail-t2',
          title: 'Collar Styles, Sleeve Styles, Pocket & Neck Designs',
          titleTe: 'కాలర్, స్లీవ్, పాకెట్ మరియు నెక్ డిజైన్ల రకాలు',
          durationMinutes: 25,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Intermediate',
          printableType: 'diagram',
          lesson: {
            objectives: [
              { en: 'Distinguish Shirt, Mandarin, and Peter Pan collars visually.', te: 'షర్ట్ కాలర్, మాండరిన్ కాలర్ మరియు పీటర్ పాన్ కాలర్‌ను గుర్తించడం.' },
              { en: 'Compare Set-in, Raglan, and Puff sleeves plus common pocket types.', te: 'వివిధ స్లీవ్స్ మరియు పాకెట్ రకాల తేడాలను తెలుసుకోవడం.' },
            ],
            introduction: {
              en: 'Every garment gains its personality from small design details — the collar framing the neck, the sleeve shaping the arm, and the pocket finishing the front.',
              te: 'దుస్తుల అందం కాలర్, స్లీవ్, పాకెట్ మరియు నెక్ డిజైన్లపై ఆధారపడి ఉంటుంది!',
            },
            visual: {
              kind: 'svg-tailoring-collar-sleeve',
              caption: { en: 'Visual Fashion Reference Sheet: Collar, Sleeve, Pocket & Neckline profiles for sketching and pattern study.', te: 'ఫ్యాషన్ రిఫరెన్స్ షీట్: కాలర్, స్లీవ్, పాకెట్ మరియు నెక్ ఆకారాలు.' },
            },
            steps: [
              { heading: { en: 'Collar & Neckline Styles', te: 'కాలర్ మరియు నెక్ రకాలు' }, body: { en: 'Classic folded Shirt Collar, clean stand-up Mandarin/Chinese Collar, rounded Peter Pan Collar, Round/Crew Neck, V-Neck, and Boat Neck.', te: 'షర్ట్ కాలర్, మాండరిన్ కాలర్, పీటర్ పాన్ కాలర్, రౌండ్ నెక్, వి-నెక్, బోట్ నెక్.' } },
              { heading: { en: 'Sleeves & Pockets', te: 'స్లీవ్స్ మరియు పాకెట్లు' }, body: { en: 'Set-in straight sleeve, diagonal sporty Raglan sleeve, gathered Puff sleeve. Patch pocket (stitched outside), Welt pocket (slit inside), and Side-seam pocket.', te: 'సెట్-ఇన్ స్లీవ్, రాగ్లాన్ స్లీవ్, పఫ్ స్లీవ్; ప్యాచ్ పాకెట్, వెల్ట్ పాకెట్, సైడ్ పాకెట్.' } },
            ],
            realLifeExamples: [
              { en: 'Kurta shirts often feature a crisp Mandarin collar; sports jerseys frequently use Raglan sleeves.', te: 'కుర్తాలకు మాండరిన్ కాలర్, స్పోర్ట్స్ టీ-షర్టులకు రాగ్లాన్ స్లీవ్స్ ఎక్కువగా వాడతారు.' },
            ],
            activity: {
              title: { en: 'Design Your Signature Garment Sketch', te: 'మీ స్వంత డ్రెస్ స్కెచ్ గీయండి' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Independent sketching activity',
              materials: ['White drawing sheet', 'Pencil & colored pens'],
              howToIntroduce: { en: 'Mix 1 Collar + 1 Sleeve + 1 Pocket from the visual chart above.', te: 'పైన ఉన్న చిత్రం నుండి 1 కాలర్, 1 స్లీవ్, 1 పాకెట్ ఎంచుకుని గీయండి.' },
              childParticipation: { en: 'Sketch a front and back garment flat-drawing and label fabric color and stitch style.', te: 'ముందు, వెనుక భాగాలను గీసి రంగు, కుట్టు వివరాలను రాయండి.' },
              whatChildLearns: { en: 'Core fashion illustration and technical flat-sketch communication.', te: 'ఫ్యాషన్ ఇల్లస్ట్రేషన్ మరియు డిజైన్ ఆలోచనలు పెరుగుతాయి.' },
              parentGuidance: { en: 'Encourage checking comfort, climate suitability (cotton for summer), and durability.', te: 'వేసవికి కాటన్ బట్టలు ఎంత సౌకర్యమో చర్చించండి.' },
            },
            thinkPrompt: { en: 'Which sleeve style gives athletes the widest shoulder movement?', te: 'క్రీడాకారులకు భుజం కదలికకు ఏ స్లీవ్ రకం బాగా అనుకూలంగా ఉంటుంది?' },
            fillBlanks: [{ id: 'tc-f1', sentence: { en: 'A pocket sewn flat onto the outside of a shirt front is called a ___ pocket.', te: 'షర్ట్ బయట కుట్టే పాకెట్‌ను ___ పాకెట్ అంటారు.' }, answer: 'patch' }],
            matchPairs: [
              { id: 'tcm1', left: 'Mandarin Collar', right: 'Stand-up short collar' },
              { id: 'tcm2', left: 'Raglan Sleeve', right: 'Diagonal seam from neck' },
              { id: 'tcm3', left: 'Patch Pocket', right: 'Sewn on outer front' },
              { id: 'tcm4', left: 'Boat Neck', right: 'Wide horizontal neckline' },
            ],
            writtenQuestions: [{ id: 'tc-w1', type: 'short', question: { en: 'Name two fabrics suited for warm Indian summers.', te: 'వేసవికి అనువైన రెండు రకాల బట్టల పేర్లు రాయండి.' }, sampleAnswer: { en: 'Cotton and Linen — both breathe well and absorb moisture comfortably.', te: 'కాటన్ మరియు లినెన్ — ఇవి గాలిని బాగా ఆడనిచ్చి చల్లగా ఉంచుతాయి.' } }],
            quiz: [
              { id: 'tc-q1', question: { en: 'Which collar stands straight up without folding down?', te: 'మడవకుండా నిటారుగా ఉండే కాలర్ ఏది?' }, options: [{ en: 'Shirt collar', te: 'షర్ట్ కాలర్' }, { en: 'Mandarin collar', te: 'మాండరిన్ కాలర్' }, { en: 'Peter Pan collar', te: 'పీటర్ పాన్ కాలర్' }, { en: 'Shawl collar', te: 'షాల్ కాలర్' }], correctIndex: 1, explanation: { en: 'The Mandarin collar wraps cleanly around the neck standing upright.', te: 'మాండరిన్ కాలర్ మెడ చుట్టూ నిటారుగా ఉంటుంది.' } },
            ],
            revisionNotes: [
              { en: 'Collars: Shirt, Mandarin, Peter Pan. Sleeves: Set-in, Raglan, Puff.', te: 'కాలర్లు: షర్ట్, మాండరిన్, పీటర్ పాన్.' },
              { en: 'Pockets: Patch (outside), Welt (slit), Side-seam (hidden).', te: 'పాకెట్లు: ప్యాచ్, వెల్ట్, సైడ్-సీమ్.' },
            ],
          },
        },
      ],
    },
    {
      id: 'tail-u2',
      unitNumber: 2,
      title: 'Complete 29-Topic Tailoring Syllabus Roadmap',
      titleTe: '29 అంశాల పూర్తి టైలరింగ్ సిలబస్',
      topics: [
        vocPending('tail-s1', '1. Introduction to Tailoring', '1. టైలరింగ్ పరిచయం', 'Beginner'),
        vocPending('tail-s2', '2. Sewing Terminology', '2. కుట్టు పదజాలం', 'Beginner'),
        vocPending('tail-s3', '3. Fabric Identification', '3. బట్టల గుర్తింపు', 'Beginner'),
        vocPending('tail-s4', '4. Fabric Types and Properties', '4. బట్టల రకాలు మరియు లక్షణాలు', 'Beginner'),
        vocPending('tail-s5', '5. Measuring Concepts', '5. కొలతల ప్రాథమిక భావనలు', 'Beginner'),
        vocPending('tail-s7', '7. Measurement Charts (Kids & Adults)', '7. కొలతల పట్టికలు', 'Beginner', 'pattern'),
        vocPending('tail-s8', '8. Pattern-Making Fundamentals', '8. ప్యాటర్న్ మేకింగ్ మూలాలు', 'Intermediate', 'pattern'),
        vocPending('tail-s9', '9. Pattern Reading Symbols', '9. ప్యాటర్న్ గుర్తులు చదవడం', 'Intermediate', 'pattern'),
        vocPending('tail-s10', '10. Garment Design Basics', '10. గార్మెంట్ డిజైన్', 'Intermediate'),
        vocPending('tail-s11', '11. Shirt Design & Drafting', '11. షర్ట్ డిజైన్', 'Intermediate', 'pattern'),
        vocPending('tail-s12', '12. Trouser Design & Waistband', '12. ట్రౌజర్ డిజైన్', 'Intermediate', 'pattern'),
        vocPending('tail-s13', '13. Children’s Clothing Design', '13. పిల్లల దుస్తుల డిజైన్', 'Intermediate', 'pattern'),
        vocPending('tail-s14', '14. Shorts Design', '14. షార్ట్స్ డిజైన్', 'Intermediate', 'pattern'),
        vocPending('tail-s15', '15. T-Shirt Design', '15. టీ-షర్ట్ డిజైన్', 'Intermediate', 'pattern'),
        vocPending('tail-s16', '16. Nightwear Design', '16. నైట్‌వేర్ డిజైన్', 'Intermediate', 'pattern'),
        vocPending('tail-s21', '21. Stitch Types (Hand & Machine Concepts)', '21. కుట్ల రకాలు', 'Intermediate'),
        vocPending('tail-s22', '22. Seam Types & Finishes', '22. సీమ్ రకాలు', 'Intermediate'),
        vocPending('tail-s23', '23. Garment Finishing & Pressing', '23. గార్మెంట్ ఫినిషింగ్', 'Intermediate'),
        vocPending('tail-s24', '24. Fashion Illustration', '24. ఫ్యాషన్ ఇల్లస్ట్రేషన్', 'Advanced'),
        vocPending('tail-s25', '25. Fashion Design Concepts', '25. ఫ్యాషన్ డిజైన్ సూత్రాలు', 'Advanced'),
        vocPending('tail-s26', '26. Pattern Development & Grading', '26. ప్యాటర్న్ అభివృద్ధి', 'Advanced', 'pattern'),
        vocPending('tail-s27', '27. Garment Quality Checking', '27. నాణ్యత తనిఖీ', 'Advanced'),
        vocPending('tail-s28', '28. Boutique Fundamentals', '28. బొటిక్ నిర్వహణ', 'Advanced'),
        vocPending('tail-s29', '29. Tailoring Business Basics', '29. టైలరింగ్ వ్యాపార సూత్రాలు', 'Advanced'),
      ],
    },
  ],
};

const weldingCourse: SubjectOrCourse = {
  id: 'voc-welding',
  name: 'B. Welding Science (Conceptual & Safe)',
  nameTe: 'వెల్డింగ్ సైన్స్ (అవగాహన & భద్రత)',
  shortDesc: '13-topic engineering overview: metals, joint symbols, inspection, industrial tech & PPE safety (no hazardous operations).',
  shortDescTe: '13 అంశాల ఇంజనీరింగ్ అవగాహన: లోహాలు, జాయింట్ చిహ్నాలు, నాణ్యత తనిఖీ మరియు భద్రత.',
  levelTag: '13 Topics · Visual Recognition Only',
  chapters: [
    {
      id: 'wld-u1',
      unitNumber: 1,
      title: 'Metals, Joint Symbols & Safety Science',
      titleTe: 'లోహాలు, జాయింట్ చిహ్నాలు మరియు భద్రత',
      topics: [
        {
          id: 'wld-t1',
          title: 'Five Basic Welding Joints, Symbols & PPE Safety',
          titleTe: 'ఐదు ప్రధాన వెల్డింగ్ జాయింట్లు, చిహ్నాలు మరియు భద్రత',
          durationMinutes: 25,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'diagram',
          lesson: {
            objectives: [
              { en: 'Recognize the 5 standard engineering weld joints visually (Butt, Corner, Tee, Lap, Edge).', te: 'ఐదు ప్రాథమిక వెల్డింగ్ జాయింట్లను (బట్, కార్నర్, టీ, ల్యాప్, ఎడ్జ్) చిత్రాలలో గుర్తించడం.' },
              { en: 'Identify mandatory Personal Protective Equipment (PPE) used by trained adult engineers.', te: 'నిపుణులైన ఇంజనీర్లు వాడే రక్షణ పరికరాలను (PPE) తెలుసుకోవడం.' },
            ],
            introduction: {
              en: 'How do giant steel ships, bridges, and trains stay rock-solid? Engineers join metal parts permanently using controlled industrial science called Welding. Younger students learn ONLY visual science, symbols, and safety — never hands-on welding.',
              te: 'పెద్ద ఓడలు, వంతెనలు, రైళ్లు అంత బలంగా ఎలా ఉంటాయి? లోహ భాగాలను వెల్డింగ్ ద్వారా శాశ్వతంగా కలుపుతారు. పిల్లలకు ఇది కేవలం చిత్రాలు, చిహ్నాలు మరియు భద్రతా అవగాహన మాత్రమే.',
            },
            visual: {
              kind: 'svg-welding-joints',
              caption: { en: 'Educational Welding Joint & Blueprint Symbol Chart: Butt, Lap, Tee, Corner, and Edge joints.', te: 'వెల్డింగ్ జాయింట్లు మరియు బ్లూప్రింట్ చిహ్నాల చిత్రం: బట్, ల్యాప్, టీ, కార్నర్ మరియు ఎడ్జ్.' },
            },
            steps: [
              { heading: { en: 'The 5 Basic Joint Shapes', te: '5 ప్రాథమిక జాయింట్ ఆకారాలు' }, body: { en: 'Butt (two plates edge-to-edge), Lap (overlapping plates), Tee (one vertical on one flat like letter T), Corner (90° L-shape), Edge (parallel edges together).', te: 'బట్ (రెండు పక్కపక్కన), ల్యాప్ (ఒకదానిపై ఒకటి), టీ (T ఆకారం), కార్నర్ (మూల L ఆకారం), ఎడ్జ్ (సమాంతర అంచులు).' } },
              { heading: { en: 'Personal Protective Equipment (PPE)', te: 'వ్యక్తిగత రక్షణ పరికరాలు (PPE)' }, body: { en: 'Auto-darkening helmet protects eyes from bright UV light; flame-resistant gloves & apron guard skin; safety boots protect feet; proper ventilation clears fumes.', te: 'హెల్మెట్ కళ్లను కాపాడుతుంది; గ్లౌజులు, ఆప్రాన్ చర్మాన్ని రక్షిస్తాయి; మంచి గాలి ప్రసరణ అవసరం.' } },
              { heading: { en: 'Modern Innovations & Careers', te: 'ఆధునిక సాంకేతికత మరియు ఉద్యోగాలు' }, body: { en: 'Robotic laser welding builds clean electric cars and spacecraft parts, inspected safely with X-ray and ultrasonic imaging.', te: 'రోబోటిక్ లేజర్ వెల్డింగ్ ఎలక్ట్రిక్ కార్లు, అంతరిక్ష యంత్రాల తయారీలో ఉపయోగపడుతుంది.' } },
            ],
            realLifeExamples: [
              { en: 'Look at bicycle joints and metal park benches — you can often spot smooth Tee and Butt joints!', te: 'సైకిల్ ఫ్రేమ్ మరియు పార్క్ బెంచ్‌లపై టీ, బట్ జాయింట్లను గమనించవచ్చు.' },
            ],
            activity: {
              title: { en: 'Joint Shape Recognition with Wooden Popsicle Sticks', te: 'పుల్లలతో జాయింట్ ఆకారాల గుర్తింపు' },
              adultSupervisionRequired: false,
              supervisionLabel: 'Safe visual model only (no heat/tools)',
              materials: ['6 wooden ice-cream sticks', 'Small glue dot or sticky tape', 'Printed chart'],
              howToIntroduce: { en: 'Arrange pairs of dry wooden sticks flat on a desk to mimic Butt, Tee, Lap, and Corner shapes.', te: 'బల్లపై పొడి ఐస్‌క్రీమ్ పుల్లలను అమర్చి బట్, టీ, ల్యాప్, కార్నర్ ఆకారాలను చూపించండి.' },
              childParticipation: { en: 'Build each of the 5 joint shapes and write its engineering name beside it.', te: '5 ఆకారాలను తయారు చేసి వాటి పేర్లు పక్కన రాయండి.' },
              whatChildLearns: { en: 'Instant blueprint reading literacy without any heat, electricity, or hazard.', te: 'ఎలాంటి ప్రమాదం లేకుండానే ఇంజనీరింగ్ ఆకారాల అవగాహన పెరుగుతుంది.' },
              parentGuidance: { en: 'Emphasize that looking at real welding sparks without a rated helmet can harm eyes permanently.', te: 'హెల్మెట్ లేకుండా నిజమైన వెల్డింగ్ కాంతిని ఎప్పుడూ చూడకూడదని వివరించండి.' },
            },
            thinkPrompt: { en: 'Why do aircraft and bridge engineers inspect metal joints with ultrasound waves after joining?', te: 'విమానాలు, వంతెనల జాయింట్లను అల్ట్రాసౌండ్ తరంగాలతో ఎందుకు తనిఖీ చేస్తారు?' },
            fillBlanks: [{ id: 'wld-f1', sentence: { en: 'Two flat plates placed edge-to-edge form a ___ joint.', te: 'రెండు ప్లేట్లను పక్కపక్కన పెట్టి కలిపితే అది ___ జాయింట్.' }, answer: 'butt' }],
            matchPairs: [
              { id: 'wm1', left: 'Butt Joint', right: 'Placed side by side flat' },
              { id: 'wm2', left: 'Lap Joint', right: 'Overlapping like stairs' },
              { id: 'wm3', left: 'Tee Joint', right: 'Meets like letter T' },
              { id: 'wm4', left: 'Safety Helmet', right: 'Blocks UV light & sparks' },
            ],
            writtenQuestions: [{ id: 'wld-w1', type: 'short', question: { en: 'List three protective items trained welders wear for safety.', te: 'వెల్డింగ్ నిపుణులు ధరించే మూడు భద్రతా పరికరాల పేర్లు రాయండి.' }, sampleAnswer: { en: 'UV-rated welding helmet, flame-resistant gloves, and protective leather apron / safety boots.', te: 'వెల్డింగ్ హెల్మెట్, మంటను తట్టుకునే గ్లౌజులు మరియు ఆప్రాన్/సేఫ్టీ బూట్లు.' } }],
            quiz: [
              { id: 'wld-q1', question: { en: 'Which joint looks like the capital letter "T"?', te: 'ఇంగ్లీష్ "T" అక్షరం లాగా కనిపించే జాయింట్ ఏది?' }, options: [{ en: 'Lap', te: 'ల్యాప్' }, { en: 'Tee', te: 'టీ' }, { en: 'Butt', te: 'బట్' }, { en: 'Edge', te: 'ఎడ్జ్' }], correctIndex: 1, explanation: { en: 'In a Tee joint, one piece stands perpendicular on the center of another.', te: 'ఒక ప్లేట్ మరొకదానిపై నిట్టనిలువుగా ఉండి T ఆకారం ఏర్పరుస్తుంది.' } },
              { id: 'wld-q2', question: { en: 'Should children ever operate real welding machines?', te: 'పిల్లలు నిజమైన వెల్డింగ్ యంత్రాలను వాడవచ్చా?' }, options: [{ en: 'Yes, alone', te: 'అవును, ఒంటరిగా' }, { en: 'No — conceptual & visual study only', te: 'కాదు — కేవలం సైన్స్ అవగాహన మాత్రమే' }, { en: 'Only with sunglasses', te: 'సన్ గ్లాసెస్‌తో' }, { en: 'Indoors', te: 'ఇంట్లో' }], correctIndex: 1, explanation: { en: 'Welding produces intense UV light, fumes, and extreme heat; only certified adults operate it.', te: 'వెల్డింగ్ వద్ద తీవ్రమైన వేడి, UV కాంతి ఉంటాయి కాబట్టి పిల్లలు దూరంగా ఉండాలి.' } },
            ],
            revisionNotes: [
              { en: '5 Joints: Butt, Lap, Tee, Corner, Edge.', te: '5 జాయింట్లు: బట్, ల్యాప్, టీ, కార్నర్, ఎడ్జ్.' },
              { en: 'Safety First: Conceptual study only for young learners.', te: 'భద్రతే ప్రథమం: పిల్లలకు కేవలం దృశ్య మరియు సైన్స్ అవగాహన మాత్రమే.' },
            ],
            safetyNote: {
              en: 'IMPORTANT: No hazardous operational instructions are included. Never look directly at real welding arcs or touch hot industrial equipment.',
              te: 'ముఖ్య గమనిక: ప్రమాదకరమైన వెల్డింగ్ సూచనలు ఇవ్వబడలేదు. నిజమైన వెల్డింగ్ కాంతిని ఎప్పుడూ చూడకూడదు.',
            },
          },
        },
        vocPending('wld-s1', '1–4. History, Types (Arc/MIG/TIG Concepts) & Science', '1–4. వెల్డింగ్ చరిత్ర, రకాలు మరియు విజ్ఞానం', 'Beginner', 'diagram'),
        vocPending('wld-s5', '5–7. Metals, Terminology & Blueprint Symbols', '5–7. లోహాలు, పదజాలం మరియు చిహ్నాలు', 'Intermediate', 'diagram'),
        vocPending('wld-s8', '8–10. Industrial Applications, Inspection & Safety', '8–10. పారిశ్రామిక ఉపయోగాలు, తనిఖీ మరియు భద్రత', 'Intermediate', 'diagram'),
        vocPending('wld-s11', '11–13. Robotics, Modern Innovations & Careers', '11–13. ఆధునిక ఆవిష్కరణలు మరియు కెరీర్ అవకాశాలు', 'Advanced', 'lesson'),
      ],
    },
  ],
};

const cookingCourse: SubjectOrCourse = {
  id: 'voc-cooking',
  name: 'C. Cooking & Food Science',
  nameTe: 'వంట మరియు ఆహార విజ్ఞానం',
  shortDesc: '20-topic course: food groups, nutrition, hygiene, Indian regional culture, baking science & no-fire kids recipes.',
  shortDescTe: '20 అంశాలు: పోషకాలు, ఆహార సమూహాలు, పరిశుభ్రత, భారతీయ వంట సంస్కృతి మరియు ఆరోగ్యకరమైన రెసిపీలు.',
  levelTag: '20 Topics · Printable Recipe Cards',
  chapters: [
    {
      id: 'ck-u1',
      unitNumber: 1,
      title: 'Nutrition, Food Hygiene & Baking Science',
      titleTe: 'పోషకాహారం, పరిశుభ్రత మరియు బేకింగ్ సైన్స్',
      topics: [
        {
          id: 'ck-t1',
          title: 'Balanced Nutrition Plate & No-Fire Rainbow Sprout Bowl',
          titleTe: 'సమతుల్య పోషకాహార పళ్లెం & ఆరోగ్యకరమైన మొలకల సలాడ్',
          durationMinutes: 25,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Beginner',
          printableType: 'recipe',
          lesson: {
            objectives: [
              { en: 'Group everyday Indian foods into Carbohydrates, Proteins, Vitamins/Minerals, and Healthy Fats.', te: 'భారతీయ ఆహారాలను కార్బోహైడ్రేట్లు, ప్రోటీన్లు, విటమిన్లు/ఖనిజాలు, ఆరోగ్యకరమైన కొవ్వులుగా విభజించడం.' },
              { en: 'Follow the 4 essential food hygiene habits before preparing any meal.', te: 'ఆహారం తయారీకి ముందు 4 పరిశుభ్రత నియమాలను పాటించడం.' },
            ],
            introduction: {
              en: 'Food is fuel for growing brains, strong muscles, and bright smiles! When your plate holds a rainbow of grains, pulses, vegetables, and fruits, your body gets every nutrient it needs.',
              te: 'ఆహారం మన మెదడుకు, కండరాలకు శక్తిని ఇచ్చే ఇంధనం! మన పళ్లెంలో రంగురంగుల కూరగాయలు, ధాన్యాలు, పప్పులు, పండ్లు ఉంటే శరీరానికి అన్ని పోషకాలు అందుతాయి.',
            },
            visual: {
              kind: 'svg-nutrition-plate',
              caption: { en: 'Balanced Indian Nutrition Plate: 1/2 Vegetables & Fruits · 1/4 Whole Grains/Millets · 1/4 Pulses/Dairy/Proteins + Clean Water.', te: 'సమతుల్య పోషకాహార పళ్లెం: సగం కూరగాయలు & పండ్లు · పావు ధాన్యాలు/చిరుధాన్యాలు · పావు పప్పులు/పాలు.' },
            },
            steps: [
              { heading: { en: '1. Four Golden Hygiene Rules', te: '1. నాలుగు పరిశుభ్రత నియమాలు' }, body: { en: 'Wash hands with soap for 20 seconds · Rinse fruits and veggies under clean running water · Keep raw and cooked foods separate · Cover stored dishes cleanly.', te: '20 సెకన్లు సబ్బుతో చేతులు కడగడం · పండ్లు, కూరగాయలు శుభ్రంగా కడగడం · వండిన ఆహారాన్ని మూతతో ఉంచడం.' } },
              { heading: { en: '2. Printable No-Fire Recipe Card: Rainbow Sprout Chaat', te: '2. నో-ఫైర్ రెసిపీ: రంగురంగుల మొలకల చాట్' }, body: { en: 'Ingredients (Serves 2): 1 cup boiled or sprouted green gram (pesalu), 1/2 cup chopped cucumber & tomato (pre-cut by adult), 1/4 cup grated carrot, 1 tbsp lemon juice, pinch of roasted cumin & salt, fresh coriander leaves.', te: 'కావలసినవి: 1 కప్పు పెసర మొలకలు, ½ కప్పు దోసకాయ & టమాటా ముక్కలు (పెద్దలు కోసినవి), ¼ కప్పు క్యారెట్ తురుము, నిమ్మరసం, చిటికెడు జీలకర్ర పొడి, ఉప్పు, కొత్తిమీర.' } },
              { heading: { en: '3. Mixing Method (Child-Safe)', te: '3. కలిపే విధానం (పిల్లలకు సురక్షితం)' }, body: { en: 'Place all prepared ingredients in a clean bowl. Squeeze lemon juice gently, sprinkle spices, toss with a wooden spoon, and garnish neatly!', te: 'అన్నింటినీ ఒక గిన్నెలో వేసి, నిమ్మరసం, జీలకర్ర పొడి కలిపి చెంచాతో నెమ్మదిగా కలపండి!' } },
            ],
            realLifeExamples: [
              { en: 'Traditional idli with sambar combines fermented rice/urad (energy + gut health) with dal & vegetables (protein + vitamins)!', te: 'ఇడ్లీ-సాంబార్‌లో ధాన్యాలు, పప్పులు, కూరగాయలు అన్నీ చక్కగా సమతుల్యంగా ఉంటాయి!' },
            ],
            activity: {
              title: { en: 'Prepare a No-Fire Rainbow Bowl (Adult Prep)', te: 'నో-ఫైర్ సలాడ్ తయారీ (పెద్దల సహాయంతో)' },
              adultSupervisionRequired: true,
              supervisionLabel: 'Adult cuts vegetables (no fire/stove used)',
              materials: ['Pre-washed sprouts, cucumber, tomato, grated carrot', 'Lemon half', 'Mixing bowl & spoon'],
              howToIntroduce: { en: 'Adult washes and chops vegetables ahead of time; child washes hands and inspects each ingredient’s food group.', te: 'పెద్దలు కూరగాయలను కోసి ఇస్తారు; పిల్లలు చేతులు కడుక్కుని ప్రతి పదార్థం యొక్క పోషకాలను గుర్తిస్తారు.' },
              childParticipation: { en: 'Measure with spoons, combine ingredients, squeeze lemon, and arrange nicely on a serving plate.', te: 'చెంచాలతో కొలిచి గిన్నెలో కలిపి అందంగా ప్లేట్‌లో అలంకరిస్తారు.' },
              whatChildLearns: { en: 'Practical nutrition balance, spoon measurement, kitchen hygiene, and joyful presentation.', te: 'పోషకాహార సమతుల్యత, కొలతలు మరియు పరిశుభ్రత అలవాట్లు నేర్చుకుంటారు.' },
              parentGuidance: { en: 'Keep all knives, peelers, and hot stoves strictly away from young learners.', te: 'కత్తులు, పీలర్లు, వేడి స్టవ్ పిల్లలకు అందకుండా దూరంగా ఉంచండి.' },
            },
            thinkPrompt: { en: 'Why is lemon juice added at the end of a sprout salad besides giving a tangy taste?', te: 'మొలకల సలాడ్‌లో రుచితో పాటు నిమ్మరసం ఎందుకు పిండుతారు?' },
            fillBlanks: [{ id: 'ck-f1', sentence: { en: 'Pulses, dal, eggs, and paneer are rich in body-building ___.', te: 'పప్పులు, శనగలు, పన్నీర్ వంటివి శరీర నిర్మాణానికి కావలసిన ___ ఇస్తాయి.' }, answer: 'protein' }],
            matchPairs: [
              { id: 'ckm1', left: 'Rice, Ragi & Wheat', right: 'Energy Carbohydrates' },
              { id: 'ckm2', left: 'Dal, Sprouts & Paneer', right: 'Growth Proteins' },
              { id: 'ckm3', left: 'Fruits & Leafy Greens', right: 'Vitamins & Minerals' },
              { id: 'ckm4', left: 'Nuts & Sesame Seeds', right: 'Healthy Fats' },
            ],
            writtenQuestions: [{ id: 'ck-w1', type: 'short', question: { en: 'Write two hygiene steps you must follow before handling food.', te: 'వంట లేదా సలాడ్ చేయడానికి ముందు పాటించాల్సిన రెండు పరిశుభ్రత నియమాలు రాయండి.' }, sampleAnswer: { en: 'Wash hands thoroughly with soap for 20 seconds and rinse all fruits/vegetables under clean water.', te: '20 సెకన్లు సబ్బుతో చేతులు కడగాలి మరియు కూరగాయలను శుభ్రమైన నీటితో కడగాలి.' } }],
            quiz: [
              { id: 'ck-q1', question: { en: 'Which half of a balanced plate should hold vegetables and fruits?', te: 'సమతుల్య పళ్లెంలో సగం భాగం ఏవి ఉండాలి?' }, options: [{ en: 'Sweets & oil', te: 'స్వీట్లు' }, { en: 'Vegetables & Fruits', te: 'కూరగాయలు & పండ్లు' }, { en: 'Only salt', te: 'ఉప్పు మాత్రమే' }, { en: 'Only rice', te: 'అన్నం మాత్రమే' }], correctIndex: 1, explanation: { en: 'Half your plate in colorful vegetables and fruits gives vital vitamins, fiber, and minerals.', te: 'పళ్లెంలో సగం భాగం రంగురంగుల కూరగాయలు, పండ్లు ఉంటే విటమిన్లు, ఫైబర్ అందుతాయి.' } },
              { id: 'ck-q2', question: { en: 'In the Rainbow Sprout Bowl, which nutrient are green gram sprouts famous for?', te: 'పెసర మొలకల్లో ఎక్కువగా ఉండే పోషకం ఏది?' }, options: [{ en: 'Protein & Fiber', te: 'ప్రోటీన్ & ఫైబర్' }, { en: 'Plastic', te: 'ప్లాస్టిక్' }, { en: 'White sugar', te: 'చక్కెర' }, { en: 'Heavy oil', te: 'నూనె' }], correctIndex: 0, explanation: { en: 'Sprouted pulses pack plant protein, fiber, and boosted vitamins.', te: 'మొలకెత్తిన పప్పులలో ప్రోటీన్లు, ఫైబర్ పుష్కలంగా ఉంటాయి.' } },
            ],
            revisionNotes: [
              { en: 'Balanced plate: 1/2 Veg & Fruit · 1/4 Grains · 1/4 Proteins.', te: 'సగం కూరగాయలు/పండ్లు · పావు ధాన్యాలు · పావు ప్రోటీన్లు.' },
              { en: 'Children should do no-fire prep only; adults handle knives and heat.', te: 'పిల్లలకు నో-ఫైర్ వంటలే సురక్షితం; కత్తులు, మంట వద్ద పెద్దలు ఉండాలి.' },
            ],
            safetyNote: {
              en: 'No-fire activity! An adult must wash and chop ingredients in advance. Children must never touch hot stoves, boiling liquids, or sharp knives unsupervised.',
              te: 'నో-ఫైర్ రెసిపీ! కూరగాయలను పెద్దలే ముందే కోయాలి. పిల్లలు స్టవ్, వేడి నీరు, పదునైన కత్తులను తాకకూడదు.',
            },
          },
        },
        {
          id: 'ck-t2',
          title: 'Baking Science: Why Cakes Rise (Acid + Base Bubbles)',
          titleTe: 'బేకింగ్ సైన్స్: కేక్ ఎందుకు పొంగుతుంది?',
          durationMinutes: 20,
          contentStatus: 'complete',
          syllabusSource: 'Supplementary Enrichment',
          difficulty: 'Intermediate',
          printableType: 'diagram',
          lesson: {
            objectives: [
              { en: 'Understand how baking soda reacts with curd/lemon to release gentle carbon dioxide bubbles.', te: 'బేకింగ్ సోడా, పెరుగు/నిమ్మరసం కలిసినప్పుడు కార్బన్ డయాక్సైడ్ బుడగలు ఎలా వస్తాయో తెలుసుకోవడం.' },
            ],
            introduction: {
              en: 'Baking is delicious chemistry! Inside a soft sponge cake or fluffy idli, millions of tiny trapped air bubbles turn a heavy batter light and airy.',
              te: 'బేకింగ్ అనేది రుచికరమైన కెమిస్ట్రీ! మృదువైన కేక్ లేదా మెత్తని ఇడ్లీలో ఉండే చిన్న గాలి బుడగలే వాటిని పొంగేలా చేస్తాయి.',
            },
            visual: {
              kind: 'svg-baking-science',
              caption: { en: 'Baking Chemistry Diagram: Baking Soda (Base) + Curd/Lemon (Acid) → CO₂ Gas Bubbles trapped in Flour Network.', te: 'బేకింగ్ కెమిస్ట్రీ: బేకింగ్ సోడా + పెరుగు/నిమ్మ → CO₂ గాలి బుడగలు → మెత్తని కేక్.' },
            },
            steps: [
              { heading: { en: 'Acid + Base Reaction', te: 'ఆమ్లం + క్షారం చర్య' }, body: { en: 'Mild edible acids (curd, buttermilk, lemon) mixed with baking soda release harmless CO₂ gas bubbles — the exact same gas found in sparkling water!', te: 'పెరుగు/నిమ్మరసం బేకింగ్ సోడాతో కలిసినప్పుడు హానికరము కాని CO₂ బుడగలు విడుదల అవుతాయి.' } },
              { heading: { en: 'Natural Fermentation in India', te: 'భారతీయ సహజ పులియబెట్టడం' }, body: { en: 'Idli and dosa batter rises overnight because friendly natural microbes create tiny bubbles gently!', te: 'ఇడ్లీ, దోశ పిండి రాత్రిపూట సహజంగా పులిసి చిన్న గాలి బుడగలను తయారు చేస్తుంది.' } },
            ],
            realLifeExamples: [
              { en: 'Slice open a piece of bread or idli and look at the tiny sponge holes — those were CO₂ bubbles!', te: 'బ్రెడ్ లేదా ఇడ్లీలోని చిన్న రంధ్రాలే ఆ CO₂ గాలి బుడగల గుర్తులు!' },
            ],
            activity: {
              title: { en: 'Observe Fizzy Bubbles in a Spoon (Cold Safe Demo)', te: 'చెంచాలో బుడగల ప్రయోగం' },
              adultSupervisionRequired: true,
              supervisionLabel: 'Adult guided kitchen demo',
              materials: ['1 pinch baking soda', '1 tsp lemon juice or vinegar', 'Small bowl'],
              howToIntroduce: { en: 'Drop a pinch of baking soda into a clear bowl and add a spoonful of lemon juice.', te: 'చిన్న గిన్నెలో చిటికెడు బేకింగ్ సోడా వేసి ఒక చెంచా నిమ్మరసం కలపండి.' },
              childParticipation: { en: 'Listen to the soft fizz and watch bubbles lift up immediately — that lifts cakes!', te: 'వచ్చే చిన్న శబ్దాన్ని విని బుడగలు పైకి రావడాన్ని చూడండి.' },
              whatChildLearns: { en: 'Cause-and-effect chemistry connecting everyday Indian kitchens to real science.', te: 'రోజువారీ వంటగదిలో ఉండే శాస్త్రీయ రహస్యాన్ని నేర్చుకుంటారు.' },
              parentGuidance: { en: 'Do not taste straight baking soda/vinegar; simply watch the reaction and rinse the bowl.', te: 'దీన్ని రుచి చూడవద్దు; కేవలం బుడగలను గమనించి గిన్నెను కడిగేయండి.' },
            },
            thinkPrompt: { en: 'What happens to a cake if someone forgets to add baking powder or baking soda?', te: 'కేక్‌లో బేకింగ్ పౌడర్ లేదా సోడా వేయడం మర్చిపోతే కేక్ ఎలా వస్తుంది?' },
            fillBlanks: [{ id: 'ckb-f1', sentence: { en: 'Baking soda plus lemon juice releases ___ dioxide bubbles.', te: 'బేకింగ్ సోడా మరియు నిమ్మరసం ___ డయాక్సైడ్ బుడగలను విడుదల చేస్తాయి.' }, answer: 'carbon' }],
            matchPairs: [
              { id: 'bm1', left: 'Acid ingredient', right: 'Lemon juice or curd' },
              { id: 'bm2', left: 'Base ingredient', right: 'Baking soda' },
              { id: 'bm3', left: 'Gas produced', right: 'Carbon dioxide (CO₂)' },
              { id: 'bm4', left: 'Result in cake', right: 'Soft spongy texture' },
            ],
            writtenQuestions: [{ id: 'ckb-w1', type: 'short', question: { en: 'Name two traditional Indian foods that become fluffy through fermentation bubbles.', te: 'పులియబెట్టడం వల్ల మెత్తగా పొంగే రెండు భారతీయ ఆహారాలు రాయండి.' }, sampleAnswer: { en: 'Idli and Dosa (also Dhokla or Appam).', te: 'ఇడ్లీ మరియు దోశ (డోక్లా, అప్పం కూడా).' } }],
            quiz: [
              { id: 'ckb-q1', question: { en: 'Which gas makes batter light and spongy?', te: 'పిండిని మెత్తగా పొంగించే వాయువు ఏది?' }, options: [{ en: 'Carbon dioxide (CO₂)', te: 'కార్బన్ డయాక్సైడ్ (CO₂)' }, { en: 'Helium', te: 'హీలియం' }, { en: 'Smoke', te: 'పొగ' }, { en: 'Steam only', te: 'ఆవిరి మాత్రమే' }], correctIndex: 0, explanation: { en: 'Trapped CO₂ gas bubbles expand and hold the fluffy sponge structure.', te: 'లోపల చిక్కుకున్న CO₂ బుడగలు కేక్‌ను మెత్తగా చేస్తాయి.' } },
            ],
            revisionNotes: [
              { en: 'Acid (curd/lemon) + Base (baking soda) → CO₂ bubbles.', te: 'ఆమ్లం + క్షారం → CO₂ బుడగలు.' },
            ],
          },
        },
        vocPending('ck-s1', '1. Introduction to Cooking', '1. వంట పరిచయం', 'Beginner', 'recipe'),
        vocPending('ck-s2', '2. Kitchen Equipment Identification', '2. వంటగది పరికరాల గుర్తింపు', 'Beginner', 'diagram'),
        vocPending('ck-s3', '3. Food Ingredients & Spices', '3. ఆహార పదార్థాలు & సుగంధ ద్రవ్యాలు', 'Beginner', 'recipe'),
        vocPending('ck-s4', '4. Food Groups & Balanced Diet', '4. ఆహార సమూహాలు', 'Beginner', 'diagram'),
        vocPending('ck-s5', '5. Nutrition & Vitamins Basics', '5. పోషకాహారం & విటమిన్లు', 'Beginner', 'lesson'),
        vocPending('ck-s6', '6. Food Hygiene & Kitchen Safety', '6. ఆహార పరిశుభ్రత & భద్రత', 'Beginner', 'lesson'),
        vocPending('ck-s7', '7. Fruits & Vegetables Identification', '7. పండ్లు మరియు కూరగాయలు', 'Beginner', 'lesson'),
        vocPending('ck-s8', '8. Grains, Millets & Pulses', '8. ధాన్యాలు, చిరుధాన్యాలు & పప్పులు', 'Beginner', 'lesson'),
        vocPending('ck-s9', '9. Basic Food Science', '9. ప్రాథమిక ఆహార విజ్ఞానం', 'Intermediate', 'lesson'),
        vocPending('ck-s11', '11. Indian Food Culture & Regional Dishes', '11. భారతీయ వంట సంస్కృతి', 'Intermediate', 'recipe'),
        vocPending('ck-s13', '13. Recipe Reading & Measuring', '13. రెసిపీ చదవడం & కొలతలు', 'Intermediate', 'recipe'),
        vocPending('ck-s16', '16. Food Storage & Shelf Life', '16. ఆహార నిల్వ విధానాలు', 'Intermediate', 'lesson'),
        vocPending('ck-s18', '18. Food Presentation & Menu Planning', '18. వంట అలంకరణ & మెనూ ప్లానింగ్', 'Advanced', 'lesson'),
        vocPending('ck-s20', '20. Food Business Fundamentals', '20. ఆహార వ్యాపార సూత్రాలు', 'Advanced', 'lesson'),
      ],
    },
  ],
};

const electricalSkillsCourse: SubjectOrCourse = {
  id: 'voc-electrical',
  name: 'D. Electrical & Appliance Awareness (Safe)',
  nameTe: 'ఎలక్ట్రికల్ మరియు గృహోపకరణాల అవగాహన',
  shortDesc: 'Home electrical safety, switches, MCB/fuse concepts, wiring diagrams, solar kits & energy saving (zero hazardous live-wire tasks).',
  shortDescTe: 'ఇంటి విద్యుత్ భద్రత, స్విచ్‌లు, ఫ్యూజ్, MCB, వైరింగ్ డయాగ్రామ్ మరియు విద్యుత్ పొదుపు.',
  levelTag: 'Conceptual & Low-Voltage Only',
  chapters: [
    {
      id: 'vel-u1',
      unitNumber: 1,
      title: 'Safe Electrical Science & Energy Conservation',
      titleTe: 'సురక్షిత విద్యుత్ అవగాహన & శక్తి పొదుపు',
      topics: [
        vocPending('vel-t1', '1. Home Electrical Safety Rules for Kids & Families', '1. ఇంటి విద్యుత్ భద్రతా నియమాలు', 'Beginner', 'diagram'),
        vocPending('vel-t2', '2. Understanding Switches, Plugs, Sockets & Earthing', '2. స్విచ్‌లు, ప్లగ్స్, సాకెట్లు & ఎర్తింగ్', 'Beginner', 'diagram'),
        vocPending('vel-t3', '3. Fuse & MCB Overload Protection Concepts', '3. ఫ్యూజ్ మరియు MCB రక్షణ విధానం', 'Intermediate', 'diagram'),
        vocPending('vel-t4', '4. Reading Wattage Labels & Saving Electricity Bills', '4. వాటేజ్ చదవడం & కరెంట్ బిల్లు పొదుపు', 'Beginner', 'lesson'),
        vocPending('vel-t5', '5. Home Appliance Basics (Fan, LED Bulb, Mixer, Solar Lamp)', '5. గృహోపకరణాల పనితీరు', 'Intermediate', 'diagram'),
      ],
    },
  ],
};

const practicalTradesCourse: SubjectOrCourse = {
  id: 'voc-trades',
  name: 'E. Plumbing, Carpentry & Gardening Skills',
  nameTe: 'ప్లంబింగ్, కార్పెంట్రీ మరియు తోటపని నైపుణ్యాలు',
  shortDesc: 'Everyday home skills: water conservation, pipe joints, woodworking geometry, kitchen gardening & composting.',
  shortDescTe: 'నీటి సంరక్షణ, పైపుల జాయింట్లు, చెక్క పనుల అవగాహన మరియు ఇంటి తోటపని.',
  levelTag: 'Practical Life Skills',
  chapters: [
    {
      id: 'vtr-u1',
      unitNumber: 1,
      title: 'Everyday Practical Home & Eco Skills',
      titleTe: 'రోజువారీ గృహ మరియు పర్యావరణ నైపుణ్యాలు',
      topics: [
        vocPending('vtr-t1', 'Plumbing Basics: Tap Washers, Pipe Joints & Water Saving', 'ప్లంబింగ్: పైపుల జాయింట్లు & నీటి పొదుపు', 'Beginner', 'diagram'),
        vocPending('vtr-t2', 'Carpentry Discovery: Wood Types, Measuring & Safe Joinery', 'కార్పెంట్రీ: చెక్క రకాలు & కొలతల అవగాహన', 'Beginner', 'diagram'),
        vocPending('vtr-t3', 'Home Kitchen Gardening & Soil Composting', 'ఇంటి కూరగాయల తోట & కంపోస్ట్ తయారీ', 'Beginner', 'lesson'),
        vocPending('vtr-t4', 'Rainwater Harvesting Model Concepts', 'వర్షపు నీటి సంరక్షణ నమూనా', 'Intermediate', 'diagram'),
        vocPending('vtr-t5', 'First Aid Kit Essentials & Emergency Numbers', 'ప్రథమ చికిత్స కిట్ & అత్యవసర నంబర్లు', 'Beginner', 'lesson'),
      ],
    },
  ],
};

export const vocationalLevels: AcademyLevel[] = [
  {
    id: 'voc-all-courses',
    name: 'All 5 Vocational & Skill Courses',
    nameTe: '5 వృత్తిపరమైన & నైపుణ్య కోర్సులు',
    subtitle: 'Tailoring · Welding Science · Cooking · Electrical · Home & Eco Skills',
    subjects: [tailoringCourse, weldingCourse, cookingCourse, electricalSkillsCourse, practicalTradesCourse],
  },
];
