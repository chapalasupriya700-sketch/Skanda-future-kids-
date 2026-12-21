import type { AcademyLevel, SubjectOrCourse, Topic } from './types.ts';

function vocPending(
  id: string,
  title: string,
  titleTe: string,
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced',
  printableType: 'pattern' | 'recipe' | 'diagram' | 'lesson' = 'lesson',
): Topic {
  return {
    id,
    title,
    titleTe,
    durationMinutes: 25,
    contentStatus: 'syllabus',
    syllabusSource: 'Supplementary Enrichment',
    difficulty,
    printableType,
    summary: {
      en: `Included in the complete course syllabus. Use Print Syllabus to get the full topic roadmap or ask the AI Teacher to explain "${title}" step-by-step in Telugu and English.`,
      te: `ఈ అంశం పూర్తి కోర్సు సిలబస్‌లో ఉంది. AI టీచర్ ద్వారా ఈ పాఠాన్ని తెలుగు మరియు ఇంగ్లీష్‌లో వెంటనే నేర్చుకోవచ్చు.`,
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
