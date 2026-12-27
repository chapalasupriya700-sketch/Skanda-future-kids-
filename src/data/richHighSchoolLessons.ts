import type { Topic } from './types.ts';

export const RICH_HS_LESSONS: Record<string, { subjectId: string; unitTitle: string; unitTitleTe: string; topic: Topic }[]> = {
  c6: [
    {
      subjectId: 'c6-bio',
      unitTitle: 'Components of Food & Balanced Diet',
      unitTitleTe: 'ఆహార పదార్థాలు & సమతుల్య ఆహారం',
      topic: {
        id: 'c6-bio-food',
        title: 'Balanced Diet, Millets & Essential Nutrients',
        titleTe: 'సమతుల్య ఆహారం, చిరుధాన్యాలు & పోషకాలు',
        durationMinutes: 25,
        contentStatus: 'complete',
        syllabusSource: 'Core Curriculum',
        difficulty: 'Intermediate',
        printableType: 'lesson',
        lesson: {
          objectives: [
            { en: 'Identify the five main nutrient groups: carbohydrates, proteins, fats, vitamins, and minerals.', te: 'కార్బోహైడ్రేట్లు, ప్రోటీన్లు, కొవ్వులు, విటమిన్లు, ఖనిజాల గురించి తెలుసుకోవడం.' },
            { en: 'Understand why a colorful balanced Indian plate with millets keeps us strong.', te: 'చిరుధాన్యాలు, పప్పు, ఆకుకూరలతో సమతుల్య ఆహారం ఎందుకు ముఖ్యమో అర్థం చేసుకోవడం.' },
          ],
          introduction: {
            en: 'Food is fuel for our brain and muscles. Just like a robot needs the right battery, children need a balanced plate combining energy foods, body-building proteins, and protective vitamins every day.',
            te: 'మన మెదడుకు, కండరాలకు ఆహారమే ఇంధనం. ప్రతి రోజు శక్తి, ఎదుగుదల మరియు రక్షణనిచ్చే పోషకాలు అన్నీ కలిసిన సమతుల్య భోజనం తినాలి.',
          },
          visual: {
            kind: 'image-nutrition',
            caption: {
              en: 'A balanced Indian plate combining millets/rice, dal lentils, leafy greens, mixed vegetables, fresh salad, curd, and seasonal fruit.',
              te: 'చిరుధాన్యాలు, అన్నం, పప్పు, ఆకుకూరలు, కూరగాయలు, సలాడ్, పెరుగు మరియు పండ్లతో కూడిన సమతుల్య ఆహార పళ్లెం.',
            },
            labels: ['Millets & Rice (Energy)', 'Dal Lentils (Protein)', 'Leafy Greens (Iron)', 'Mixed Veggies (Fiber)', 'Curd (Calcium)', 'Fresh Fruits (Vitamins)'],
          },
          steps: [
            {
              heading: { en: '1. Energy-Giving Foods (Carbohydrates & Fats)', te: '1. శక్తినిచ్చే ఆహారం (కార్బోహైడ్రేట్లు)' },
              body: { en: 'Rice, jowar, ragi, foxtail millets, wheat, and potatoes give steady energy for studying and playing sports.', te: 'అన్నం, రాగులు, జొన్నలు, కొర్రలు, గోధుమలు చదువుకోవడానికి మరియు ఆడుకోవడానికి శక్తినిస్తాయి.' },
            },
            {
              heading: { en: '2. Body-Building Foods (Proteins)', te: '2. శరీర నిర్మాణ ఆహారం (ప్రోటీన్లు)' },
              body: { en: 'Dal (lentils), chickpeas, peanuts, milk, curd, and sprouts help build muscles, skin, and repair injuries.', te: 'పప్పులు, శనగలు, వేరుశనగ, పాలు, పెరుగు మరియు మొలకలు కండరాల ఎదుగుదలకు సహాయపడతాయి.' },
            },
            {
              heading: { en: '3. Protective Foods (Vitamins, Minerals & Water)', te: '3. రక్షణనిచ్చే ఆహారం (విటమిన్లు & ఖనిజాలు)' },
              body: { en: 'Spinach, carrots, oranges, apples, and clean drinking water protect us from infections and keep eyes and bones healthy.', te: 'పాలకూర, క్యారెట్, నారింజ, ఆపిల్ మరియు శుభ్రమైన నీరు రోగాల నుండి రక్షిస్తాయి.' },
            },
          ],
          realLifeExamples: [
            { en: 'Ragi malt or millet idli gives longer-lasting energy than sugary packaged snacks.', te: 'రాగి జావ లేదా చిరుధాన్యాల ఇడ్లీ స్కూల్‌కు ఎక్కువ సేపు శక్తిని ఇస్తుంది.' },
            { en: 'Vitamin C from lemon and orange helps our body absorb iron from spinach dal.', te: 'నిమ్మకాయ, నారింజలోని విటమిన్-C ఆకుకూరల్లోని ఐరన్ శరీరానికి చేరేలా చేస్తుంది.' },
          ],
          activity: {
            title: { en: 'My 1-Day Balanced Plate Log', te: 'నా రోజువారీ సమతుల్య ఆహార పట్టిక' },
            adultSupervisionRequired: false,
            supervisionLabel: 'Notebook activity only',
            materials: ['Notebook', 'Color pencils'],
            howToIntroduce: { en: 'Draw a circle divided into 4 sections and label what you ate for lunch today.', te: 'ఒక వృత్తాన్ని 4 భాగాలుగా గీసి ఈరోజు భోజనంలో తిన్నవి రాయండి.' },
            childParticipation: { en: 'Check whether your plate had grains, protein, vegetables, and fruit.', te: 'పళ్లెంలో ధాన్యాలు, ప్రోటీన్, కూరగాయలు, పండ్లు ఉన్నాయో లేదో చూడండి.' },
            whatChildLearns: { en: 'Spotting missing nutrients and choosing healthier food combinations.', te: 'ఆహారంలో తక్కువైన పోషకాలను గుర్తించి ఆరోగ్యంగా తినడం.' },
            parentGuidance: { en: 'Encourage drinking 6–8 glasses of clean water daily alongside meals.', te: 'రోజుకు 6–8 గ్లాసుల శుభ్రమైన నీరు తాగించండి.' },
          },
          thinkPrompt: { en: 'Why do growing school children need more protein than adults sitting at a desk?', te: 'పెరుగుతున్న పిల్లలకు ప్రోటీన్లు ఎందుకు ఎక్కువగా అవసరం?' },
          fillBlanks: [
            { id: 'c6bf-1', sentence: { en: 'Dal and sprouts are rich sources of ___.', te: 'పప్పులు మరియు మొలకలలో ___ ఎక్కువగా ఉంటుంది.' }, answer: 'protein' },
            { id: 'c6bf-2', sentence: { en: 'Millets and rice mainly supply ___ for energy.', te: 'చిరుధాన్యాలు మరియు అన్నం శక్తి కోసం ___ అందిస్తాయి.' }, answer: 'carbohydrates' },
          ],
          matchPairs: [
            { id: 'c6bm1', left: 'Ragi & Rice', right: 'Energy (Carbohydrates)' },
            { id: 'c6bm2', left: 'Yellow Dal', right: 'Growth (Protein)' },
            { id: 'c6bm3', left: 'Orange & Lemon', right: 'Immunity (Vitamin C)' },
            { id: 'c6bm4', left: 'Spinach', right: 'Healthy Blood (Iron)' },
          ],
          writtenQuestions: [
            { id: 'c6bw1', type: 'short', question: { en: 'What is a balanced diet? Give two examples of protective foods.', te: 'సమతుల్య ఆహారం అంటే ఏమిటి? రక్షణనిచ్చే ఆహారానికి రెండు ఉదాహరణలు ఇవ్వండి.' }, sampleAnswer: { en: 'A diet with all nutrients in the right amounts is a balanced diet. Examples: spinach and oranges.', te: 'అన్ని పోషకాలు సరైన మోతాదులో ఉండే భోజనాన్ని సమతుల్య ఆహారం అంటారు. ఉదా: పాలకూర, నారింజ.' } },
          ],
          quiz: [
            { id: 'c6bq1', question: { en: 'Which food group mainly helps build and repair muscles?', te: 'కండరాల ఎదుగుదలకు ఏ ఆహార సమూహం సహాయపడుతుంది?' }, options: [{ en: 'Proteins (Dal, sprouts, curd)', te: 'ప్రోటీన్లు (పప్పు, మొలకలు)' }, { en: 'Only sugar', te: 'చక్కెర మాత్రమే' }, { en: 'Soft drinks', te: 'కూల్ డ్రింక్స్' }, { en: 'Chips', te: 'చిప్స్' }], correctIndex: 0, explanation: { en: 'Proteins are body-building nutrients that grow and repair tissues.', te: 'ప్రోటీన్లు శరీర నిర్మాణానికి ఉపయోగపడతాయి.' } },
            { id: 'c6bq2', question: { en: 'Why are millets like ragi and jowar great for school lunches?', te: 'రాగులు, జొన్నలు ఆరోగ్యానికి ఎందుకు మంచివి?' }, options: [{ en: 'Steady energy, fiber & minerals', te: 'స్థిరమైన శక్తి, ఫైబర్ & ఖనిజాలు' }, { en: 'No nutrients at all', te: 'పోషకాలు ఉండవు' }, { en: 'Zero energy', te: 'శక్తి ఇవ్వవు' }, { en: 'They are plastics', te: 'ప్లాస్టిక్ పదార్థాలు' }], correctIndex: 0, explanation: { en: 'Millets provide slow-release energy plus fiber, calcium, and iron.', te: 'చిరుధాన్యాలు ఫైబర్, కాల్షియం, ఐరన్ మరియు స్థిరమైన శక్తిని ఇస్తాయి.' } },
          ],
          revisionNotes: [
            { en: 'Energy = Carbohydrates; Growth = Proteins; Protection = Vitamins & Minerals.', te: 'శక్తి = కార్బోహైడ్రేట్లు; ఎదుగుదల = ప్రోటీన్లు; రక్షణ = విటమిన్లు.' },
            { en: 'Always include water, colorful vegetables, and seasonal fruit.', te: 'ప్రతిరోజూ నీరు, రంగురంగుల కూరగాయలు మరియు పండ్లు తీసుకోండి.' },
          ],
        },
      },
    },
    {
      subjectId: 'c6-phy',
      unitTitle: 'Water Cycle & Conservation',
      unitTitleTe: 'నీటి చక్రం & నీటి సంరక్షణ',
      topic: {
        id: 'c6-phy-water',
        title: 'Evaporation, Condensation, Rain & River Runoff',
        titleTe: 'బాష్పీభవనం, ద్రవీభవనం, వర్షం & నదుల ప్రవాహం',
        durationMinutes: 25,
        contentStatus: 'complete',
        syllabusSource: 'Core Curriculum',
        difficulty: 'Intermediate',
        printableType: 'diagram',
        lesson: {
          objectives: [
            { en: 'Explain evaporation, condensation, precipitation, and collection.', te: 'బాష్పీభవనం, ద్రవీభవనం, వర్షపాతం మరియు నీటి సేకరణను వివరించడం.' },
            { en: 'Identify how rainwater harvesting recharges groundwater.', te: 'వర్షపు నీటి సంరక్షణ భూగర్భ జలాన్ని ఎలా పెంచుతుందో తెలుసుకోవడం.' },
          ],
          introduction: {
            en: 'The water you drink today has traveled around the Earth for millions of years! Powered by sunlight, the Water Cycle recycles water endlessly between oceans, skies, mountains, and rivers.',
            te: 'మనం ఈరోజు తాగే నీరు భూమిపై కోట్లాది సంవత్సరాలుగా చక్రంలా తిరుగుతోంది. సూర్యరశ్మి శక్తితో సముద్రం నుండి ఆకాశం, వర్షం, నదుల ద్వారా నీరు మళ్లీ సముద్రానికి చేరుతుంది.',
          },
          visual: {
            kind: 'image-water-cycle',
            caption: {
              en: 'Sunlight warms oceans causing evaporation (arrows up), clouds cool into condensation, rain falls over mountains, and rivers carry water back.',
              te: 'సూర్యవేడికి నీరు ఆవిరై మేఘాలుగా మారి వర్షం కురిసి నదుల ద్వారా తిరిగి సముద్రంలో కలుస్తుంది.',
            },
            labels: ['Sunlight Heating', 'Evaporation (Vapor Up)', 'Condensation (Clouds)', 'Precipitation (Rain)', 'Mountain Runoff', 'River to Ocean'],
          },
          steps: [
            { heading: { en: '1. Evaporation (Liquid → Gas)', te: '1. బాష్పీభవనం' }, body: { en: 'Heat from the Sun turns surface water in lakes, ponds, and oceans into invisible water vapor that rises into the air.', te: 'సూర్యరశ్మి వల్ల నదులు, సముద్రాలలోని నీరు ఆవిరిగా మారి పైకి ఎగుస్తుంది.' } },
            { heading: { en: '2. Condensation (Gas → Liquid)', te: '2. ద్రవీభవనం' }, body: { en: 'High in the cool sky, water vapor cools around tiny dust specks and forms millions of cloud droplets.', te: 'ఆకాశంలో చల్లబడిన నీటి ఆవిరి చిన్న నీటి బిందువులుగా మారి మేఘాలను ఏర్పరుస్తుంది.' } },
            { heading: { en: '3. Precipitation & Collection', te: '3. వర్షపాతం & సేకరణ' }, body: { en: 'When cloud droplets grow heavy, they fall as rain or snow, feeding rivers, farms, and underground water tables.', te: 'మేఘాలు బరువెక్కి వర్షం లేదా మంచుగా కురిసి నదులు, భూగర్భ జలాన్ని నింపుతాయి.' } },
          ],
          realLifeExamples: [
            { en: 'Wet school uniforms dry in the sun because water evaporates into vapor.', te: 'తడి బట్టలు ఎండలో ఆరడానికి బాష్పీభవనమే కారణం.' },
            { en: 'Water drops appear outside a cold steel glass due to condensation of air moisture.', te: 'చల్లని గ్లాసు బయట నీటి బిందువులు కనిపించడం ద్రవీభవనానికి ఉదాహరణ.' },
          ],
          activity: {
            title: { en: 'Observe Condensation with a Cold Glass', te: 'చల్లని గ్లాసుతో ద్రవీభవన ప్రయోగం' },
            adultSupervisionRequired: false,
            supervisionLabel: 'Safe kitchen observation',
            materials: ['Steel tumbler', 'Cool water from fridge', 'Dry cloth'],
            howToIntroduce: { en: 'Wipe the outside dry, pour cool water, and watch for 3 minutes.', te: 'గ్లాసు బయట పొడిగా తుడిచి చల్లని నీరు పోసి 3 నిమిషాలు గమనించండి.' },
            childParticipation: { en: 'Touch the tiny mist droplets forming outside and explain where they came from.', te: 'బయట ఏర్పడిన నీటి బిందువులు ఎక్కడి నుండి వచ్చాయో చెప్పండి.' },
            whatChildLearns: { en: 'Invisible air holds water vapor that turns back into liquid when cooled.', te: 'గాలిలో ఉండే నీటి ఆవిరి చల్లబడితే నీరుగా మారుతుందని తెలుసుకుంటారు.' },
            parentGuidance: { en: 'Ask your child why the outside is wet even though the glass has no leaks.', te: 'గ్లాసుకు రంధ్రం లేకపోయినా బయట ఎందుకు తడిసిందో చర్చించండి.' },
          },
          thinkPrompt: { en: 'What happens to groundwater if every inch of city land is covered by concrete?', te: 'నగరాలలో నేల అంతా సిమెంట్ అయితే భూగర్భ జలానికి ఏమవుతుంది?' },
          fillBlanks: [
            { id: 'c6pf-1', sentence: { en: 'Water turning into vapor due to sunlight is called ___.', te: 'సూర్యవేడికి నీరు ఆవిరిగా మారడాన్ని ___ అంటారు.' }, answer: 'evaporation' },
          ],
          matchPairs: [
            { id: 'c6pm1', left: 'Evaporation', right: 'Liquid water rises as vapor' },
            { id: 'c6pm2', left: 'Condensation', right: 'Vapor cools into clouds' },
            { id: 'c6pm3', left: 'Precipitation', right: 'Rain or snow falls down' },
          ],
          writtenQuestions: [
            { id: 'c6pw1', type: 'short', question: { en: 'State two simple ways your family can save water every day.', te: 'మీ ఇంట్లో నీటిని పొదుపు చేసే రెండు సులభమైన మార్గాలు రాయండి.' }, sampleAnswer: { en: 'Turn off the tap while brushing teeth, and reuse vegetable-washing water for plants.', te: 'పళ్లు తోముకునేటప్పుడు కుళాయి కట్టేయడం, కూరగాయలు కడిగిన నీటిని మొక్కలకు పోయడం.' } },
          ],
          quiz: [
            { id: 'c6pq1', question: { en: 'Which process forms clouds high in the cool sky?', te: 'ఆకాశంలో మేఘాలు ఏ ప్రక్రియ వల్ల ఏర్పడతాయి?' }, options: [{ en: 'Condensation', te: 'ద్రవీభవనం' }, { en: 'Melting', te: 'ద్రవీకరణ' }, { en: 'Freezing', te: 'ఘనీభవనం' }, { en: 'Burning', te: 'దహనం' }], correctIndex: 0, explanation: { en: 'Rising water vapor cools and condenses into cloud droplets.', te: 'నీటి ఆవిరి చల్లబడి మేఘాలుగా మారుతుంది.' } },
          ],
          revisionNotes: [
            { en: 'Cycle order: Evaporation → Condensation → Precipitation → Collection.', te: 'క్రమం: బాష్పీభవనం → ద్రవీభవనం → వర్షపాతం → సేకరణ.' },
          ],
        },
      },
    },

    {
      "subjectId": "c6-mat",
      "unitTitle": "Knowing Our Numbers & Integers",
      "unitTitleTe": "సంఖ్యల పరిచయం మరియు పూర్ణ సంఖ్యలు",
      "topic": {
        "id": "c6-mat-numberline",
        "title": "Place Value, Comparing Numbers & Number Line",
        "titleTe": "స్థాన విలువ, సంఖ్యల పోలిక మరియు సంఖ్యారేఖ",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Read and write whole numbers using place value.",
              "te": "స్థాన విలువ ఆధారంగా పూర్ణ సంఖ్యలను చదవడం, రాయడం."
            },
            {
              "en": "Compare whole numbers and locate positive and negative integers on a number line.",
              "te": "పూర్ణ సంఖ్యలను పోల్చి, ధన మరియు ఋణ పూర్ణ సంఖ్యలను సంఖ్యారేఖపై గుర్తించడం."
            }
          ],
          "introduction": {
            "en": "Place value tells us what each digit means. In 4,582, the digits represent 4,000, 500, 80 and 2. A number line helps compare numbers and understand integers.",
            "te": "ప్రతి అంకె విలువ అది ఉన్న స్థానంపై ఆధారపడి ఉంటుంది. 4,582లో అంకెల విలువలు 4,000, 500, 80, 2. సంఖ్యారేఖ సంఖ్యలను పోల్చడానికి, పూర్ణ సంఖ్యలను అర్థం చేసుకోవడానికి సహాయపడుతుంది."
          },
          "visual": {
            "kind": "image-math",
            "caption": {
              "en": "Place-value chart and number line with negative numbers, zero and positive numbers.",
              "te": "స్థాన విలువ పట్టిక, ఋణ సంఖ్యలు, సున్నా, ధన సంఖ్యల సంఖ్యారేఖ."
            },
            "labels": [
              "Thousands",
              "Hundreds",
              "Tens",
              "Ones",
              "Negative",
              "Zero",
              "Positive"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. Place value",
                "te": "1. స్థాన విలువ"
              },
              "body": {
                "en": "In 4,582: 4 means 4,000; 5 means 500; 8 means 80; 2 means 2. Expanded form is 4,000 + 500 + 80 + 2.",
                "te": "4,582లో 4 విలువ 4,000; 5 విలువ 500; 8 విలువ 80; 2 విలువ 2. విస్తరించిన రూపం 4,000 + 500 + 80 + 2."
              }
            },
            {
              "heading": {
                "en": "2. Compare whole numbers",
                "te": "2. పూర్ణ సంఖ్యలను పోల్చడం"
              },
              "body": {
                "en": "Compare digit counts first. If they match, compare from the leftmost place. 3,406 is greater than 3,289 because 4 hundreds is greater than 2 hundreds.",
                "te": "ముందుగా అంకెల సంఖ్యను చూడండి. సమానమైతే ఎడమవైపు నుంచి పోల్చండి. 3,406 అనేది 3,289 కంటే పెద్దది; 4 వందలు, 2 వందల కంటే ఎక్కువ."
              }
            },
            {
              "heading": {
                "en": "3. Integers on a number line",
                "te": "3. సంఖ్యారేఖపై పూర్ణ సంఖ్యలు"
              },
              "body": {
                "en": "Zero is the reference point. Positive integers are to the right; negative integers are to the left. Numbers increase from left to right.",
                "te": "సున్నా ఆధార బిందువు. ధన పూర్ణ సంఖ్యలు కుడివైపు, ఋణ పూర్ణ సంఖ్యలు ఎడమవైపు ఉంటాయి. ఎడమ నుంచి కుడికి సంఖ్యల విలువ పెరుగుతుంది."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A temperature of −2°C is lower than 3°C because −2 lies to the left of 3.",
              "te": "−2°C అనేది 3°C కంటే తక్కువ; సంఖ్యారేఖపై −2, 3కు ఎడమవైపు ఉంటుంది."
            }
          ],
          "activity": {
            "title": {
              "en": "Build a paper number line",
              "te": "కాగితంపై సంఖ్యారేఖ తయారు చేయండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil",
              "Ruler"
            ],
            "howToIntroduce": {
              "en": "Draw a line and mark equal steps from −5 to +5, with zero in the centre.",
              "te": "ఒక గీత గీసి మధ్యలో సున్నా ఉంచి −5 నుంచి +5 వరకు సమాన దూరాల్లో గుర్తులు పెట్టండి."
            },
            "childParticipation": {
              "en": "Place −3, 0, +2 and +5. Circle the greatest and underline the least.",
              "te": "−3, 0, +2, +5లను గుర్తించి పెద్ద సంఖ్యకు వృత్తం, చిన్న సంఖ్యకు గీత వేయండి."
            },
            "whatChildLearns": {
              "en": "Ordering integers and reading a number line.",
              "te": "పూర్ణ సంఖ్యల క్రమం, సంఖ్యారేఖ చదవడం."
            },
            "parentGuidance": {
              "en": "Ask the learner to explain why a number to the right is greater.",
              "te": "కుడివైపు ఉన్న సంఖ్య ఎందుకు పెద్దదో వివరించమని అడగండి."
            }
          },
          "thinkPrompt": {
            "en": "Why is −1 greater than −4 even though 4 is greater than 1?",
            "te": "4 అనేది 1 కంటే పెద్దదైనా −1 అనేది −4 కంటే ఎందుకు పెద్దది?"
          },
          "fillBlanks": [
            {
              "id": "c6mn-f1",
              "sentence": {
                "en": "The value of 7 in 3,742 is ___.",
                "te": "3,742లో 7 యొక్క స్థాన విలువ ___."
              },
              "answer": "700"
            },
            {
              "id": "c6mn-f2",
              "sentence": {
                "en": "Negative integers are shown to the ___ of zero.",
                "te": "ఋణ పూర్ణ సంఖ్యలు సున్నాకు ___ వైపు ఉంటాయి."
              },
              "answer": "left"
            }
          ],
          "matchPairs": [
            {
              "id": "c6mn-m1",
              "left": "Thousands place",
              "right": "4 in 4,582 = 4,000"
            },
            {
              "id": "c6mn-m2",
              "left": "Zero",
              "right": "Reference point"
            },
            {
              "id": "c6mn-m3",
              "left": "Negative integer",
              "right": "Left of zero"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6mn-w1",
              "type": "short",
              "question": {
                "en": "Write 5,306 in expanded form.",
                "te": "5,306ను విస్తరించిన రూపంలో రాయండి."
              },
              "sampleAnswer": {
                "en": "5,000 + 300 + 6.",
                "te": "5,000 + 300 + 6."
              }
            },
            {
              "id": "c6mn-w2",
              "type": "short",
              "question": {
                "en": "Which is greater: −2 or −6? Explain using a number line.",
                "te": "−2, −6లలో ఏది పెద్దది? సంఖ్యారేఖతో వివరించండి."
              },
              "sampleAnswer": {
                "en": "−2 is greater because it is to the right of −6.",
                "te": "−2 పెద్దది; ఎందుకంటే అది −6కు కుడివైపు ఉంటుంది."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6mn-q1",
              "question": {
                "en": "What is the value of 6 in 6,241?",
                "te": "6,241లో 6 విలువ ఎంత?"
              },
              "options": [
                {
                  "en": "6",
                  "te": "6"
                },
                {
                  "en": "60",
                  "te": "60"
                },
                {
                  "en": "600",
                  "te": "600"
                },
                {
                  "en": "6,000",
                  "te": "6,000"
                }
              ],
              "correctIndex": 3,
              "explanation": {
                "en": "The 6 is in the thousands place, so its value is 6,000.",
                "te": "6 వేల స్థానంలో ఉంది; అందువల్ల దాని విలువ 6,000."
              }
            },
            {
              "id": "c6mn-q2",
              "question": {
                "en": "Which integer is greatest?",
                "te": "వీటిలో పెద్ద పూర్ణ సంఖ్య ఏది?"
              },
              "options": [
                {
                  "en": "−5",
                  "te": "−5"
                },
                {
                  "en": "−1",
                  "te": "−1"
                },
                {
                  "en": "−3",
                  "te": "−3"
                },
                {
                  "en": "−8",
                  "te": "−8"
                }
              ],
              "correctIndex": 1,
              "explanation": {
                "en": "−1 is closest to zero on the right, so it is greatest.",
                "te": "−1 సున్నాకు కుడివైపు దగ్గరగా ఉంటుంది; కాబట్టి అదే పెద్దది."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "Expanded form shows the value contributed by each digit.",
              "te": "విస్తరించిన రూపం ప్రతి అంకె ఇచ్చే విలువను చూపుతుంది."
            },
            {
              "en": "Numbers increase from left to right on a number line.",
              "te": "సంఖ్యారేఖపై ఎడమ నుంచి కుడికి సంఖ్యల విలువ పెరుగుతుంది."
            },
            {
              "en": "Zero is neither positive nor negative.",
              "te": "సున్నా ధన సంఖ్య కాదు, ఋణ సంఖ్య కాదు."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Whole Numbers",
      "unitTitleTe": "పూర్ణ సంఖ్యలు",
      "topic": {
        "id": "c6-mat-whole-numbers",
        "title": "Whole Numbers, Successor, Predecessor & Number Patterns",
        "titleTe": "పూర్ణ సంఖ్యలు, తరువాతి సంఖ్య, ముందు సంఖ్య మరియు సంఖ్యా నమూనాలు",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Recognise whole numbers and explain the role of zero.",
              "te": "పూర్ణ సంఖ్యలను గుర్తించి సున్నా పాత్రను వివరించడం."
            },
            {
              "en": "Find successors, predecessors and simple number patterns.",
              "te": "తరువాతి సంఖ్య, ముందు సంఖ్య, సరళ సంఖ్యా నమూనాలను కనుగొనడం."
            }
          ],
          "introduction": {
            "en": "Whole numbers are 0, 1, 2, 3 and so on. They are used to count objects and describe quantities. Zero represents none, and every whole number has a successor.",
            "te": "పూర్ణ సంఖ్యలు 0, 1, 2, 3 ఇలా కొనసాగుతాయి. వస్తువులను లెక్కించడానికి వీటిని వాడుతాం. సున్నా ఏమీ లేనిదాన్ని సూచిస్తుంది. ప్రతి పూర్ణ సంఖ్యకు తరువాతి సంఖ్య ఉంటుంది."
          },
          "visual": {
            "kind": "image-math",
            "caption": {
              "en": "A number line beginning at zero and moving right through whole numbers.",
              "te": "సున్నా నుంచి కుడివైపు పూర్ణ సంఖ్యలు చూపే సంఖ్యారేఖ."
            },
            "labels": [
              "0",
              "1",
              "2",
              "3",
              "4",
              "5",
              "6"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. Whole numbers",
                "te": "1. పూర్ణ సంఖ్యలు"
              },
              "body": {
                "en": "The whole-number set begins at zero: 0, 1, 2, 3, 4, ... It does not include fractions or negative numbers.",
                "te": "పూర్ణ సంఖ్యల సమూహం సున్నాతో ప్రారంభమవుతుంది: 0, 1, 2, 3, 4, ... ఇందులో భిన్నాలు లేదా ఋణ సంఖ్యలు ఉండవు."
              }
            },
            {
              "heading": {
                "en": "2. Successor and predecessor",
                "te": "2. తరువాతి సంఖ్య, ముందు సంఖ్య"
              },
              "body": {
                "en": "The successor is one more than a number. The predecessor is one less, when the number is greater than zero. For 8, the successor is 9 and predecessor is 7.",
                "te": "ఒక సంఖ్యకు ఒకటి కలిపితే తరువాతి సంఖ్య వస్తుంది. సున్నా కంటే పెద్ద సంఖ్యకు ఒకటి తీసేస్తే ముందు సంఖ్య వస్తుంది. 8కు తరువాతి సంఖ్య 9, ముందు సంఖ్య 7."
              }
            },
            {
              "heading": {
                "en": "3. Number patterns",
                "te": "3. సంఖ్యా నమూనాలు"
              },
              "body": {
                "en": "Numbers can follow a rule. In 2, 4, 6, 8, each step adds 2. On a number line, numbers increase as we move right.",
                "te": "సంఖ్యలు ఒక నియమాన్ని అనుసరించవచ్చు. 2, 4, 6, 8లో ప్రతి దశలో 2 కలుస్తుంది. సంఖ్యారేఖపై కుడివైపు వెళ్తే సంఖ్యలు పెరుగుతాయి."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "If a box has 12 pencils and one more is added, it has 13 pencils — the successor of 12.",
              "te": "ఒక పెట్టెలో 12 పెన్సిళ్లు ఉండగా మరొకటి వేస్తే 13 అవుతాయి. 13 అనేది 12 తరువాతి సంఖ్య."
            }
          ],
          "activity": {
            "title": {
              "en": "Continue the number pattern",
              "te": "సంఖ్యా నమూనాను కొనసాగించండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil"
            ],
            "howToIntroduce": {
              "en": "Write 5, 10, 15, 20 and ask what changes each time.",
              "te": "5, 10, 15, 20 అని రాసి ప్రతిసారి ఏమి మారుతుందో చూడండి."
            },
            "childParticipation": {
              "en": "Write the next two numbers and explain the rule.",
              "te": "తరువాతి రెండు సంఖ్యలు రాసి నియమాన్ని వివరించండి."
            },
            "whatChildLearns": {
              "en": "Recognising and extending a number pattern.",
              "te": "సంఖ్యా నమూనాను గుర్తించి కొనసాగించడం."
            },
            "parentGuidance": {
              "en": "Ask the learner to describe the rule in their own words.",
              "te": "నియమాన్ని తమ మాటల్లో వివరించమని అడగండి."
            }
          },
          "thinkPrompt": {
            "en": "Why is zero a whole number even though it represents no objects?",
            "te": "ఏ వస్తువులూ లేవని సూచించినా సున్నా పూర్ణ సంఖ్య ఎందుకు?"
          },
          "fillBlanks": [
            {
              "id": "c6wn-f1",
              "sentence": {
                "en": "The successor of 19 is ___.",
                "te": "19 తరువాతి సంఖ్య ___."
              },
              "answer": "20"
            },
            {
              "id": "c6wn-f2",
              "sentence": {
                "en": "The predecessor of 30 is ___.",
                "te": "30 ముందు సంఖ్య ___."
              },
              "answer": "29"
            }
          ],
          "matchPairs": [
            {
              "id": "c6wn-m1",
              "left": "Successor of 6",
              "right": "7"
            },
            {
              "id": "c6wn-m2",
              "left": "Predecessor of 9",
              "right": "8"
            },
            {
              "id": "c6wn-m3",
              "left": "Smallest whole number",
              "right": "0"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6wn-w1",
              "type": "short",
              "question": {
                "en": "Write the first six whole numbers.",
                "te": "మొదటి ఆరు పూర్ణ సంఖ్యలు రాయండి."
              },
              "sampleAnswer": {
                "en": "0, 1, 2, 3, 4, 5.",
                "te": "0, 1, 2, 3, 4, 5."
              }
            },
            {
              "id": "c6wn-w2",
              "type": "short",
              "question": {
                "en": "Find the successor and predecessor of 25.",
                "te": "25కు తరువాతి సంఖ్య, ముందు సంఖ్య కనుగొనండి."
              },
              "sampleAnswer": {
                "en": "Successor 26; predecessor 24.",
                "te": "తరువాతి సంఖ్య 26; ముందు సంఖ్య 24."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6wn-q1",
              "question": {
                "en": "Which is the smallest whole number?",
                "te": "అతి చిన్న పూర్ణ సంఖ్య ఏది?"
              },
              "options": [
                {
                  "en": "0",
                  "te": "0"
                },
                {
                  "en": "1",
                  "te": "1"
                },
                {
                  "en": "−1",
                  "te": "−1"
                },
                {
                  "en": "1/2",
                  "te": "1/2"
                }
              ],
              "correctIndex": 0,
              "explanation": {
                "en": "Whole numbers begin at zero.",
                "te": "పూర్ణ సంఖ్యలు సున్నాతో ప్రారంభమవుతాయి."
              }
            },
            {
              "id": "c6wn-q2",
              "question": {
                "en": "What is the successor of 49?",
                "te": "49 తరువాతి సంఖ్య ఏది?"
              },
              "options": [
                {
                  "en": "48",
                  "te": "48"
                },
                {
                  "en": "50",
                  "te": "50"
                },
                {
                  "en": "51",
                  "te": "51"
                },
                {
                  "en": "40",
                  "te": "40"
                }
              ],
              "correctIndex": 1,
              "explanation": {
                "en": "Add one to find the successor: 49 + 1 = 50.",
                "te": "తరువాతి సంఖ్య కోసం ఒకటి కలపాలి: 49 + 1 = 50."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "Whole numbers are 0, 1, 2, 3, ...",
              "te": "పూర్ణ సంఖ్యలు 0, 1, 2, 3, ... ."
            },
            {
              "en": "Successor means one more; predecessor means one less for numbers above zero.",
              "te": "తరువాతి సంఖ్య అంటే ఒకటి ఎక్కువ; ముందు సంఖ్య అంటే సున్నా కంటే పెద్ద సంఖ్యకు ఒకటి తక్కువ."
            },
            {
              "en": "Number patterns follow a rule such as adding 2 each time.",
              "te": "ప్రతి దశలో 2 కలపడం వంటి నియమాన్ని సంఖ్యా నమూనాలు అనుసరిస్తాయి."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Playing with Numbers",
      "unitTitleTe": "సంఖ్యలతో ఆటలు",
      "topic": {
        "id": "c6-mat-playing-numbers",
        "title": "Factors, Multiples and Divisibility",
        "titleTe": "కారణాంకాలు, గుణిజాలు మరియు భాగహార నియమాలు",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Identify factors and multiples of whole numbers.",
              "te": "పూర్ణ సంఖ్యల కారణాంకాలు, గుణిజాలను గుర్తించడం."
            },
            {
              "en": "Use simple divisibility tests for 2, 5 and 10.",
              "te": "2, 5, 10లతో భాగించగలమో సరళ నియమాలతో తెలుసుకోవడం."
            }
          ],
          "introduction": {
            "en": "A factor divides a number exactly, with no remainder. A multiple is the result of multiplying a number by 1, 2, 3 and so on. These ideas help us organise numbers.",
            "te": "ఒక సంఖ్యను శేషం లేకుండా భాగించే సంఖ్య దాని కారణాంకం. ఒక సంఖ్యను 1, 2, 3 ఇలా గుణిస్తే వచ్చే ఫలితాలు దాని గుణిజాలు. ఇవి సంఖ్యలను క్రమబద్ధంగా అర్థం చేసుకోవడానికి సహాయపడతాయి."
          },
          "visual": {
            "kind": "image-math",
            "caption": {
              "en": "Factor pairs of 12 and the first multiples of 4.",
              "te": "12 యొక్క కారణాంక జంటలు, 4 యొక్క మొదటి గుణిజాలు."
            },
            "labels": [
              "1 × 12",
              "2 × 6",
              "3 × 4",
              "4",
              "8",
              "12",
              "16",
              "20"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. Factors",
                "te": "1. కారణాంకాలు"
              },
              "body": {
                "en": "The factors of 12 are 1, 2, 3, 4, 6 and 12 because each divides 12 exactly. Factors come in pairs: 1 × 12, 2 × 6 and 3 × 4.",
                "te": "12ను శేషం లేకుండా భాగించే 1, 2, 3, 4, 6, 12 దాని కారణాంకాలు. ఇవి జంటలుగా ఉంటాయి: 1 × 12, 2 × 6, 3 × 4."
              }
            },
            {
              "heading": {
                "en": "2. Multiples",
                "te": "2. గుణిజాలు"
              },
              "body": {
                "en": "Multiples of 4 are 4, 8, 12, 16, 20 and so on. Multiply 4 by whole numbers 1, 2, 3, 4, 5 to get them.",
                "te": "4 యొక్క గుణిజాలు 4, 8, 12, 16, 20 ఇలా ఉంటాయి. 4ను 1, 2, 3, 4, 5తో గుణిస్తే ఇవి వస్తాయి."
              }
            },
            {
              "heading": {
                "en": "3. Divisibility clues",
                "te": "3. భాగహార సూచనలు"
              },
              "body": {
                "en": "A number ending in 0, 2, 4, 6 or 8 is divisible by 2. A number ending in 0 or 5 is divisible by 5. A number ending in 0 is divisible by 10.",
                "te": "చివరి అంకె 0, 2, 4, 6, 8 అయితే ఆ సంఖ్య 2తో భాగించబడుతుంది. చివరి అంకె 0 లేదా 5 అయితే 5తో భాగించబడుతుంది. చివరి అంకె 0 అయితే 10తో భాగించబడుతుంది."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "12 crayons can be arranged equally into 2, 3, 4 or 6 groups because these are factors of 12.",
              "te": "12 క్రేయాన్లను 2, 3, 4 లేదా 6 సమాన సమూహాలుగా అమర్చవచ్చు; ఇవి 12 కారణాంకాలు."
            }
          ],
          "activity": {
            "title": {
              "en": "Make factor pairs",
              "te": "కారణాంక జంటలు తయారు చేయండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil"
            ],
            "howToIntroduce": {
              "en": "Choose 18 and list pairs of numbers whose product is 18.",
              "te": "18ను ఎంచుకుని, గుణిస్తే 18 వచ్చే సంఖ్యల జంటలను రాయండి."
            },
            "childParticipation": {
              "en": "Find all factor pairs of 18 and write the first five multiples of 3.",
              "te": "18 యొక్క అన్ని కారణాంక జంటలు, 3 యొక్క మొదటి ఐదు గుణిజాలు రాయండి."
            },
            "whatChildLearns": {
              "en": "How factors and multiples are related.",
              "te": "కారణాంకాలు, గుణిజాల మధ్య సంబంధం."
            },
            "parentGuidance": {
              "en": "Ask the learner to check each factor pair by multiplication.",
              "te": "ప్రతి కారణాంక జంటను గుణించి సరైనదో లేదో తనిఖీ చేయమని చెప్పండి."
            }
          },
          "thinkPrompt": {
            "en": "Can a number have more multiples than factors? Explain with an example.",
            "te": "ఒక సంఖ్యకు కారణాంకాల కంటే ఎక్కువ గుణిజాలు ఉండగలవా? ఉదాహరణతో వివరించండి."
          },
          "fillBlanks": [
            {
              "id": "c6pn-f1",
              "sentence": {
                "en": "The factors of 10 include 1, 2, 5 and ___.",
                "te": "10 యొక్క కారణాంకాలలో 1, 2, 5 మరియు ___ ఉంటాయి."
              },
              "answer": "10"
            },
            {
              "id": "c6pn-f2",
              "sentence": {
                "en": "The first three positive multiples of 3 are 3, 6 and ___.",
                "te": "3 యొక్క మొదటి మూడు ధన గుణిజాలు 3, 6 మరియు ___."
              },
              "answer": "9"
            }
          ],
          "matchPairs": [
            {
              "id": "c6pn-m1",
              "left": "Factor of 12",
              "right": "3"
            },
            {
              "id": "c6pn-m2",
              "left": "Multiple of 5",
              "right": "20"
            },
            {
              "id": "c6pn-m3",
              "left": "Divisible by 10",
              "right": "Ends in 0"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6pn-w1",
              "type": "short",
              "question": {
                "en": "Write all factors of 15.",
                "te": "15 యొక్క అన్ని కారణాంకాలు రాయండి."
              },
              "sampleAnswer": {
                "en": "1, 3, 5 and 15.",
                "te": "1, 3, 5, 15."
              }
            },
            {
              "id": "c6pn-w2",
              "type": "short",
              "question": {
                "en": "Write the first five multiples of 6.",
                "te": "6 యొక్క మొదటి ఐదు గుణిజాలు రాయండి."
              },
              "sampleAnswer": {
                "en": "6, 12, 18, 24 and 30.",
                "te": "6, 12, 18, 24, 30."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6pn-q1",
              "question": {
                "en": "Which is a factor of 18?",
                "te": "18 యొక్క కారణాంకం ఏది?"
              },
              "options": [
                {
                  "en": "5",
                  "te": "5"
                },
                {
                  "en": "7",
                  "te": "7"
                },
                {
                  "en": "6",
                  "te": "6"
                },
                {
                  "en": "8",
                  "te": "8"
                }
              ],
              "correctIndex": 2,
              "explanation": {
                "en": "18 ÷ 6 = 3 with no remainder.",
                "te": "18 ÷ 6 = 3; శేషం లేదు."
              }
            },
            {
              "id": "c6pn-q2",
              "question": {
                "en": "Which number is divisible by 10?",
                "te": "10తో భాగించబడే సంఖ్య ఏది?"
              },
              "options": [
                {
                  "en": "25",
                  "te": "25"
                },
                {
                  "en": "42",
                  "te": "42"
                },
                {
                  "en": "57",
                  "te": "57"
                },
                {
                  "en": "80",
                  "te": "80"
                }
              ],
              "correctIndex": 3,
              "explanation": {
                "en": "Numbers ending in zero are divisible by 10.",
                "te": "చివర సున్నా ఉన్న సంఖ్యలు 10తో భాగించబడతాయి."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "A factor divides a number exactly.",
              "te": "కారణాంకం ఒక సంఖ్యను శేషం లేకుండా భాగిస్తుంది."
            },
            {
              "en": "Multiples are found by multiplying a number by 1, 2, 3, ...",
              "te": "ఒక సంఖ్యను 1, 2, 3, ...తో గుణిస్తే గుణిజాలు వస్తాయి."
            },
            {
              "en": "Numbers ending in 0 are divisible by 10.",
              "te": "చివర 0 ఉన్న సంఖ్యలు 10తో భాగించబడతాయి."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Basic Geometrical Ideas",
      "unitTitleTe": "ప్రాథమిక రేఖాగణిత భావనలు",
      "topic": {
        "id": "c6-mat-basic-geometry",
        "title": "Points, Lines, Line Segments, Rays and Curves",
        "titleTe": "బిందువులు, రేఖలు, రేఖాఖండాలు, కిరణాలు మరియు వక్రరేఖలు",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Beginner",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Distinguish a point, line, line segment and ray.",
              "te": "బిందువు, రేఖ, రేఖాఖండం, కిరణం మధ్య తేడాను గుర్తించడం."
            },
            {
              "en": "Recognise simple open and closed curves in everyday shapes.",
              "te": "రోజువారీ ఆకారాల్లో తెరిచి ఉన్న, మూసి ఉన్న వక్రరేఖలను గుర్తించడం."
            }
          ],
          "introduction": {
            "en": "Geometry describes shapes, positions and space. A point marks an exact position. Lines and curves help us describe paths and boundaries.",
            "te": "ఆకారాలు, స్థానాలు, స్థలాన్ని వివరించే గణిత శాఖ రేఖాగణితం. బిందువు ఒక ఖచ్చితమైన స్థానాన్ని సూచిస్తుంది. రేఖలు, వక్రరేఖలు మార్గాలు మరియు సరిహద్దులను వివరించడంలో సహాయపడతాయి."
          },
          "visual": {
            "kind": "image-geometry",
            "caption": {
              "en": "A labelled point, straight line, line segment, ray, and open and closed curves.",
              "te": "పేర్లతో చూపిన బిందువు, సరళరేఖ, రేఖాఖండం, కిరణం, తెరిచి ఉన్న మరియు మూసి ఉన్న వక్రరేఖలు."
            },
            "labels": [
              "Point A",
              "Line AB",
              "Segment AB",
              "Ray AB",
              "Open curve",
              "Closed curve"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. Point and line",
                "te": "1. బిందువు మరియు రేఖ"
              },
              "body": {
                "en": "A point shows an exact location and is named with a capital letter, such as A. A straight line extends endlessly in both directions.",
                "te": "బిందువు ఖచ్చితమైన స్థానాన్ని చూపుతుంది; దానికి A వంటి పెద్ద అక్షరంతో పేరు పెడతారు. సరళరేఖ రెండు దిశల్లో అంతులేకుండా సాగుతుంది."
              }
            },
            {
              "heading": {
                "en": "2. Segment and ray",
                "te": "2. రేఖాఖండం మరియు కిరణం"
              },
              "body": {
                "en": "A line segment has two endpoints and a fixed length. A ray has one endpoint and continues endlessly in one direction.",
                "te": "రేఖాఖండానికి రెండు చివరి బిందువులు ఉండి నిర్దిష్ట పొడవు ఉంటుంది. కిరణానికి ఒక ప్రారంభ బిందువు ఉండి ఒక దిశలో అంతులేకుండా సాగుతుంది."
              }
            },
            {
              "heading": {
                "en": "3. Curves and boundaries",
                "te": "3. వక్రరేఖలు మరియు సరిహద్దులు"
              },
              "body": {
                "en": "A curve may be straight or bent. An open curve has separate ends; a closed curve joins back to its starting point and forms a boundary.",
                "te": "వక్రరేఖ నిటారుగా లేదా వంగి ఉండవచ్చు. తెరిచి ఉన్న వక్రరేఖ చివరలు కలవవు; మూసి ఉన్న వక్రరేఖ ప్రారంభ బిందువుతో కలసి సరిహద్దును ఏర్పరుస్తుంది."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A ruler edge is a useful model of a straight line segment; a torch beam is a simple model of a ray.",
              "te": "స్కేలు అంచు రేఖాఖండానికి ఉదాహరణ; టార్చ్ కాంతి ఒక కిరణానికి సరళమైన ఉదాహరణ."
            }
          ],
          "activity": {
            "title": {
              "en": "Draw and label geometry",
              "te": "రేఖాగణిత ఆకారాలు గీసి పేర్లు పెట్టండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil",
              "Ruler"
            ],
            "howToIntroduce": {
              "en": "Show a dot, a ruler edge and a curved path, then name each shape.",
              "te": "ఒక చుక్క, స్కేలు అంచు, వంగిన మార్గాన్ని చూపించి వాటి పేర్లు చెప్పండి."
            },
            "childParticipation": {
              "en": "Draw one point, one line segment, one ray and one closed curve. Label them.",
              "te": "ఒక బిందువు, ఒక రేఖాఖండం, ఒక కిరణం, ఒక మూసి ఉన్న వక్రరేఖ గీసి పేర్లు పెట్టండి."
            },
            "whatChildLearns": {
              "en": "Basic geometric objects and their properties.",
              "te": "ప్రాథమిక రేఖాగణిత ఆకారాలు, వాటి లక్షణాలు."
            },
            "parentGuidance": {
              "en": "Check that the segment has two endpoints and the ray has one.",
              "te": "రేఖాఖండానికి రెండు చివరలు, కిరణానికి ఒక ప్రారంభ బిందువు ఉన్నాయో చూడండి."
            }
          },
          "thinkPrompt": {
            "en": "Why is a line segment more suitable than a line when measuring the length of a notebook edge?",
            "te": "నోట్‌బుక్ అంచు పొడవు కొలవడానికి అంతులేని రేఖ కంటే రేఖాఖండం ఎందుకు సరైనది?"
          },
          "fillBlanks": [
            {
              "id": "c6bg-f1",
              "sentence": {
                "en": "A line segment has ___ endpoints.",
                "te": "రేఖాఖండానికి ___ చివరి బిందువులు ఉంటాయి."
              },
              "answer": "two"
            },
            {
              "id": "c6bg-f2",
              "sentence": {
                "en": "A ray has ___ endpoint.",
                "te": "కిరణానికి ___ ప్రారంభ బిందువు ఉంటుంది."
              },
              "answer": "one"
            }
          ],
          "matchPairs": [
            {
              "id": "c6bg-m1",
              "left": "Point",
              "right": "Exact position"
            },
            {
              "id": "c6bg-m2",
              "left": "Line segment",
              "right": "Two endpoints"
            },
            {
              "id": "c6bg-m3",
              "left": "Ray",
              "right": "One endpoint"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6bg-w1",
              "type": "short",
              "question": {
                "en": "What is the difference between a line and a line segment?",
                "te": "రేఖకు, రేఖాఖండానికి తేడా ఏమిటి?"
              },
              "sampleAnswer": {
                "en": "A line extends endlessly in both directions; a segment has two endpoints and a fixed length.",
                "te": "రేఖ రెండు దిశల్లో అంతులేకుండా సాగుతుంది; రేఖాఖండానికి రెండు చివరలు, నిర్దిష్ట పొడవు ఉంటాయి."
              }
            },
            {
              "id": "c6bg-w2",
              "type": "short",
              "question": {
                "en": "Give one example of a closed curve.",
                "te": "మూసి ఉన్న వక్రరేఖకు ఒక ఉదాహరణ ఇవ్వండి."
              },
              "sampleAnswer": {
                "en": "A circle or the outline of a rectangle.",
                "te": "వృత్తం లేదా దీర్ఘచతురస్రం యొక్క సరిహద్దు."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6bg-q1",
              "question": {
                "en": "Which object has two endpoints?",
                "te": "రెండు చివరి బిందువులు ఉండేది ఏది?"
              },
              "options": [
                {
                  "en": "Line",
                  "te": "రేఖ"
                },
                {
                  "en": "Ray",
                  "te": "కిరణం"
                },
                {
                  "en": "Line segment",
                  "te": "రేఖాఖండం"
                },
                {
                  "en": "Point",
                  "te": "బిందువు"
                }
              ],
              "correctIndex": 2,
              "explanation": {
                "en": "A line segment has two endpoints.",
                "te": "రేఖాఖండానికి రెండు చివరి బిందువులు ఉంటాయి."
              }
            },
            {
              "id": "c6bg-q2",
              "question": {
                "en": "Which curve forms a boundary?",
                "te": "సరిహద్దును ఏర్పరచేది ఏ వక్రరేఖ?"
              },
              "options": [
                {
                  "en": "Open curve",
                  "te": "తెరిచి ఉన్న వక్రరేఖ"
                },
                {
                  "en": "Closed curve",
                  "te": "మూసి ఉన్న వక్రరేఖ"
                },
                {
                  "en": "Broken line only",
                  "te": "విరిగిన రేఖ మాత్రమే"
                },
                {
                  "en": "Single point",
                  "te": "ఒక బిందువు"
                }
              ],
              "correctIndex": 1,
              "explanation": {
                "en": "A closed curve joins back to its starting point.",
                "te": "మూసి ఉన్న వక్రరేఖ ప్రారంభ బిందువుతో తిరిగి కలుస్తుంది."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "A point marks a position.",
              "te": "బిందువు ఒక స్థానాన్ని సూచిస్తుంది."
            },
            {
              "en": "A line extends endlessly in both directions; a segment has two endpoints.",
              "te": "రేఖ రెండు దిశల్లో అంతులేకుండా సాగుతుంది; రేఖాఖండానికి రెండు చివరలు ఉంటాయి."
            },
            {
              "en": "A ray has one endpoint and extends in one direction.",
              "te": "కిరణానికి ఒక ప్రారంభ బిందువు ఉండి ఒక దిశలో సాగుతుంది."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Understanding Elementary Shapes",
      "unitTitleTe": "ప్రాథమిక ఆకారాలను అర్థం చేసుకోవడం",
      "topic": {
        "id": "c6-mat-shapes",
        "title": "Angles, Triangles and Quadrilaterals",
        "titleTe": "కోణాలు, త్రిభుజాలు మరియు చతుర్భుజాలు",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Identify right, acute and obtuse angles.",
              "te": "లంబ, అల్ప, అధిక కోణాలను గుర్తించడం."
            },
            {
              "en": "Classify triangles and common quadrilaterals by their sides and angles.",
              "te": "భుజాలు, కోణాల ఆధారంగా త్రిభుజాలు, చతుర్భుజాలను వర్గీకరించడం."
            }
          ],
          "introduction": {
            "en": "Shapes can be described by their sides, corners and angles. An angle is formed when two rays meet at a common endpoint called the vertex.",
            "te": "ఆకారాలను వాటి భుజాలు, మూలలు, కోణాల ఆధారంగా వివరించవచ్చు. ఒకే ప్రారంభ బిందువు వద్ద రెండు కిరణాలు కలిసినప్పుడు కోణం ఏర్పడుతుంది."
          },
          "visual": {
            "kind": "image-geometry",
            "caption": {
              "en": "Angles, Triangles and Quadrilaterals",
              "te": "కోణాలు, త్రిభుజాలు మరియు చతుర్భుజాలు"
            },
            "labels": [
              "Acute angle",
              "Right angle",
              "Obtuse angle",
              "Triangle",
              "Square",
              "Rectangle"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. Types of angles",
                "te": "1. కోణాల రకాలు"
              },
              "body": {
                "en": "A right angle is 90°. An acute angle is smaller than 90°. An obtuse angle is greater than 90° but less than 180°.",
                "te": "లంబకోణం 90°. అల్పకోణం 90° కంటే తక్కువ. అధికకోణం 90° కంటే ఎక్కువ, 180° కంటే తక్కువ."
              }
            },
            {
              "heading": {
                "en": "2. Triangles",
                "te": "2. త్రిభుజాలు"
              },
              "body": {
                "en": "A triangle has three sides and three angles. It may be classified by sides as equilateral, isosceles or scalene.",
                "te": "త్రిభుజానికి మూడు భుజాలు, మూడు కోణాలు ఉంటాయి. భుజాల ఆధారంగా సమబాహు, సమద్విబాహు, విషమబాహు త్రిభుజాలుగా వర్గీకరిస్తారు."
              }
            },
            {
              "heading": {
                "en": "3. Quadrilaterals",
                "te": "3. చతుర్భుజాలు"
              },
              "body": {
                "en": "A quadrilateral has four sides. A square has four equal sides and four right angles; a rectangle has opposite sides equal and four right angles.",
                "te": "చతుర్భుజానికి నాలుగు భుజాలు ఉంటాయి. చతురస్రానికి నాలుగు సమాన భుజాలు, నాలుగు లంబకోణాలు ఉంటాయి. దీర్ఘచతురస్రానికి ఎదురెదురు భుజాలు సమానం, నాలుగు లంబకోణాలు ఉంటాయి."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A window frame is often rectangular, while a set square can show a right angle.",
              "te": "కిటికీ చట్రం సాధారణంగా దీర్ఘచతురస్రంగా ఉంటుంది; జ్యామితి స్కేలు లంబకోణాన్ని చూపుతుంది."
            }
          ],
          "activity": {
            "title": {
              "en": "Angle and shape sketchbook",
              "te": "కోణాలు, ఆకారాల చిత్ర పుస్తకం"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil",
              "Ruler"
            ],
            "howToIntroduce": {
              "en": "Read the examples and draw the model in your notebook.",
              "te": "ఉదాహరణలు చదివి నమూనాను మీ నోటుబుక్‌లో గీయండి."
            },
            "childParticipation": {
              "en": "Complete the drawing and write one example of your own.",
              "te": "బొమ్మను పూర్తి చేసి మీ స్వంత ఉదాహరణ ఒకటి రాయండి."
            },
            "whatChildLearns": {
              "en": "Recognising and applying the main idea.",
              "te": "ముఖ్య భావనను గుర్తించి ఉపయోగించడం."
            },
            "parentGuidance": {
              "en": "Ask the learner to explain each step in their own words.",
              "te": "ప్రతి దశను తమ మాటల్లో వివరించమని ప్రోత్సహించండి."
            }
          },
          "thinkPrompt": {
            "en": "Explain how this idea helps us describe objects around us.",
            "te": "మన చుట్టూ ఉన్న వస్తువులను వివరించడానికి ఈ భావన ఎలా సహాయపడుతుంది?"
          },
          "fillBlanks": [
            {
              "id": "c6-mat-shapes-f1",
              "sentence": {
                "en": "The sum of the angles in a triangle is ___.",
                "te": "త్రిభుజంలోని కోణాల మొత్తం ___ ."
              },
              "answer": "180 degrees"
            }
          ],
          "matchPairs": [
            {
              "id": "c6-mat-shapes-m1",
              "left": "Example 1",
              "right": "Key idea 1"
            },
            {
              "id": "c6-mat-shapes-m2",
              "left": "Example 2",
              "right": "Key idea 2"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6-mat-shapes-w1",
              "type": "short",
              "question": {
                "en": "Name two properties of a square.",
                "te": "చతురస్రం యొక్క రెండు లక్షణాలు రాయండి."
              },
              "sampleAnswer": {
                "en": "It has four equal sides and four right angles.",
                "te": "దీనికి నాలుగు సమాన భుజాలు, నాలుగు లంబకోణాలు ఉంటాయి."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6-mat-shapes-q1",
              "question": {
                "en": "Which angle measures exactly 90 degrees?",
                "te": "ఖచ్చితంగా 90 డిగ్రీల కోణం ఏది?"
              },
              "options": [
                {
                  "en": "Acute angle",
                  "te": "అల్పకోణం"
                },
                {
                  "en": "Right angle",
                  "te": "లంబకోణం"
                },
                {
                  "en": "Obtuse angle",
                  "te": "అధికకోణం"
                },
                {
                  "en": "Straight angle",
                  "te": "సరళకోణం"
                }
              ],
              "correctIndex": 1,
              "explanation": {
                "en": "A right angle measures 90 degrees.",
                "te": "లంబకోణం 90 డిగ్రీలు ఉంటుంది."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "Identify right, acute and obtuse angles.",
              "te": "లంబ, అల్ప, అధిక కోణాలను గుర్తించడం."
            },
            {
              "en": "A right angle is 90°. An acute angle is smaller than 90°. An obtuse angle is greater than 90° but less than 180°.",
              "te": "లంబకోణం 90°. అల్పకోణం 90° కంటే తక్కువ. అధికకోణం 90° కంటే ఎక్కువ, 180° కంటే తక్కువ."
            },
            {
              "en": "A triangle has three sides and three angles. It may be classified by sides as equilateral, isosceles or scalene.",
              "te": "త్రిభుజానికి మూడు భుజాలు, మూడు కోణాలు ఉంటాయి. భుజాల ఆధారంగా సమబాహు, సమద్విబాహు, విషమబాహు త్రిభుజాలుగా వర్గీకరిస్తారు."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Fractions",
      "unitTitleTe": "భిన్నాలు",
      "topic": {
        "id": "c6-mat-fractions",
        "title": "Understanding Fractions and Equivalent Fractions",
        "titleTe": "భిన్నాలు మరియు సమాన భిన్నాలు",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Understand a fraction as equal parts of a whole.",
              "te": "ఒక సంపూర్ణాన్ని సమాన భాగాలుగా విభజించినప్పుడు భిన్నాన్ని అర్థం చేసుకోవడం."
            },
            {
              "en": "Identify numerator, denominator and simple equivalent fractions.",
              "te": "లవం, హారం, సరళ సమాన భిన్నాలను గుర్తించడం."
            }
          ],
          "introduction": {
            "en": "A fraction names equal parts of one whole. In 3/4, the whole is divided into four equal parts and three parts are considered.",
            "te": "ఒక సంపూర్ణాన్ని సమాన భాగాలుగా విభజించినప్పుడు ప్రతి భాగాన్ని భిన్నంతో సూచిస్తాం. 3/4లో సంపూర్ణాన్ని నాలుగు సమాన భాగాలుగా చేసి వాటిలో మూడు భాగాలను తీసుకుంటాం."
          },
          "visual": {
            "kind": "svg-fractions",
            "caption": {
              "en": "Understanding Fractions and Equivalent Fractions",
              "te": "భిన్నాలు మరియు సమాన భిన్నాలు"
            },
            "labels": [
              "1/2",
              "2/4",
              "3/4",
              "Numerator",
              "Denominator"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. Numerator and denominator",
                "te": "1. లవం మరియు హారం"
              },
              "body": {
                "en": "The denominator tells how many equal parts make the whole. The numerator tells how many of those parts are taken.",
                "te": "హారం సంపూర్ణంలో మొత్తం ఎన్ని సమాన భాగాలు ఉన్నాయో చెబుతుంది. లవం తీసుకున్న భాగాల సంఖ్యను చెబుతుంది."
              }
            },
            {
              "heading": {
                "en": "2. Unit fractions",
                "te": "2. ఏక భిన్నాలు"
              },
              "body": {
                "en": "A unit fraction has 1 as its numerator, such as 1/2, 1/3 or 1/5.",
                "te": "లవం 1గా ఉన్న భిన్నాన్ని ఏక భిన్నం అంటారు. ఉదా: 1/2, 1/3, 1/5."
              }
            },
            {
              "heading": {
                "en": "3. Equivalent fractions",
                "te": "3. సమాన భిన్నాలు"
              },
              "body": {
                "en": "Fractions can look different but represent the same amount. For example, 1/2 and 2/4 are equivalent because both show half of a whole.",
                "te": "రూపం వేరుగా ఉన్నా ఒకే పరిమాణాన్ని చూపే భిన్నాలను సమాన భిన్నాలు అంటారు. ఉదా: 1/2, 2/4 రెండూ సగభాగాన్ని సూచిస్తాయి."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "If a paper strip is folded into four equal parts and two parts are shaded, the shaded part is 2/4, which is equal to 1/2.",
              "te": "కాగితపు పట్టీని నాలుగు సమాన భాగాలుగా చేసి రెండు భాగాలకు రంగు వేస్తే 2/4 వస్తుంది. ఇది 1/2కు సమానం."
            }
          ],
          "activity": {
            "title": {
              "en": "Fraction strip drawing",
              "te": "భిన్నాల పట్టీ చిత్రం"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil",
              "Ruler"
            ],
            "howToIntroduce": {
              "en": "Read the examples and draw the model in your notebook.",
              "te": "ఉదాహరణలు చదివి నమూనాను మీ నోటుబుక్‌లో గీయండి."
            },
            "childParticipation": {
              "en": "Complete the drawing and write one example of your own.",
              "te": "బొమ్మను పూర్తి చేసి మీ స్వంత ఉదాహరణ ఒకటి రాయండి."
            },
            "whatChildLearns": {
              "en": "Recognising and applying the main idea.",
              "te": "ముఖ్య భావనను గుర్తించి ఉపయోగించడం."
            },
            "parentGuidance": {
              "en": "Ask the learner to explain each step in their own words.",
              "te": "ప్రతి దశను తమ మాటల్లో వివరించమని ప్రోత్సహించండి."
            }
          },
          "thinkPrompt": {
            "en": "Explain how this idea helps us describe objects around us.",
            "te": "మన చుట్టూ ఉన్న వస్తువులను వివరించడానికి ఈ భావన ఎలా సహాయపడుతుంది?"
          },
          "fillBlanks": [
            {
              "id": "c6-mat-fractions-f1",
              "sentence": {
                "en": "In 3/7, the denominator is ___.",
                "te": "3/7లో హారం ___ ."
              },
              "answer": "7"
            }
          ],
          "matchPairs": [
            {
              "id": "c6-mat-fractions-m1",
              "left": "Example 1",
              "right": "Key idea 1"
            },
            {
              "id": "c6-mat-fractions-m2",
              "left": "Example 2",
              "right": "Key idea 2"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6-mat-fractions-w1",
              "type": "short",
              "question": {
                "en": "What do the numerator and denominator tell us?",
                "te": "లవం, హారం ఏమి తెలియజేస్తాయి?"
              },
              "sampleAnswer": {
                "en": "The numerator tells the selected parts; the denominator tells the total equal parts in the whole.",
                "te": "లవం తీసుకున్న భాగాలను, హారం మొత్తం సమాన భాగాలను తెలియజేస్తాయి."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6-mat-fractions-q1",
              "question": {
                "en": "Which fraction is equivalent to 1/2?",
                "te": "1/2కు సమానమైన భిన్నం ఏది?"
              },
              "options": [
                {
                  "en": "1/3",
                  "te": "1/3"
                },
                {
                  "en": "2/4",
                  "te": "2/4"
                },
                {
                  "en": "3/4",
                  "te": "3/4"
                },
                {
                  "en": "1/5",
                  "te": "1/5"
                }
              ],
              "correctIndex": 1,
              "explanation": {
                "en": "Two out of four equal parts represent one half.",
                "te": "నాలుగు సమాన భాగాల్లో రెండు భాగాలు ఒక సగాన్ని సూచిస్తాయి."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "Understand a fraction as equal parts of a whole.",
              "te": "ఒక సంపూర్ణాన్ని సమాన భాగాలుగా విభజించినప్పుడు భిన్నాన్ని అర్థం చేసుకోవడం."
            },
            {
              "en": "The denominator tells how many equal parts make the whole. The numerator tells how many of those parts are taken.",
              "te": "హారం సంపూర్ణంలో మొత్తం ఎన్ని సమాన భాగాలు ఉన్నాయో చెబుతుంది. లవం తీసుకున్న భాగాల సంఖ్యను చెబుతుంది."
            },
            {
              "en": "A unit fraction has 1 as its numerator, such as 1/2, 1/3 or 1/5.",
              "te": "లవం 1గా ఉన్న భిన్నాన్ని ఏక భిన్నం అంటారు. ఉదా: 1/2, 1/3, 1/5."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Data Handling",
      "unitTitleTe": "దత్తాంశ నిర్వహణ",
      "topic": {
        "id": "c6-mat-data",
        "title": "Collecting, Tallying and Reading Data",
        "titleTe": "దత్తాంశ సేకరణ, ట్యాలీ గుర్తులు మరియు పట్టిక చదవడం",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Collect and organise simple information.",
              "te": "సరళ సమాచారాన్ని సేకరించి క్రమబద్ధీకరించడం."
            },
            {
              "en": "Read tally marks and frequency tables.",
              "te": "ట్యాలీ గుర్తులు, పౌనఃపున్య పట్టికలను చదవడం."
            }
          ],
          "introduction": {
            "en": "Data is information collected to answer a question. We can organise counts in a table and compare categories.",
            "te": "ఒక ప్రశ్నకు సమాధానం తెలుసుకోవడానికి సేకరించే సమాచారాన్ని దత్తాంశం అంటారు. సంఖ్యలను పట్టికలో అమర్చి వర్గాలను పోల్చవచ్చు."
          },
          "visual": {
            "kind": "svg-place-value",
            "caption": {
              "en": "A simple tally and frequency table.",
              "te": "సరళమైన ట్యాలీ మరియు పౌనఃపున్య పట్టిక."
            },
            "labels": [
              "Category",
              "Tally",
              "Frequency",
              "Total"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. Tally marks",
                "te": "1. ట్యాలీ గుర్తులు"
              },
              "body": {
                "en": "A tally mark records one item. The fifth mark is drawn across the previous four to make counting easier.",
                "te": "ప్రతి అంశానికి ఒక ట్యాలీ గుర్తు వేస్తారు. ఐదవ గుర్తును ముందు నాలుగు గుర్తులపై అడ్డంగా వేస్తే లెక్కించడం సులభం."
              }
            },
            {
              "heading": {
                "en": "2. Frequency table",
                "te": "2. పౌనఃపున్య పట్టిక"
              },
              "body": {
                "en": "A frequency table lists each category and how many times it occurs. The frequency is the count for that category.",
                "te": "పౌనఃపున్య పట్టికలో ప్రతి వర్గం, అది ఎన్నిసార్లు వచ్చిందో చూపుతారు. ఆ సంఖ్యనే పౌనఃపున్యం అంటారు."
              }
            },
            {
              "heading": {
                "en": "3. Compare the results",
                "te": "3. ఫలితాలను పోల్చడం"
              },
              "body": {
                "en": "After counting each category, compare the frequencies to find the most common and least common responses.",
                "te": "ప్రతి వర్గాన్ని లెక్కించిన తర్వాత పౌనఃపున్యాలను పోల్చి ఎక్కువగా, తక్కువగా వచ్చిన సమాధానాలను గుర్తించండి."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A class can record how many learners prefer different library-book categories and compare the totals.",
              "te": "తరగతిలో విద్యార్థులు ఇష్టపడే పుస్తకాల రకాలను లెక్కించి మొత్తం సంఖ్యలను పోల్చవచ్చు."
            }
          ],
          "activity": {
            "title": {
              "en": "Make a class-preference tally table",
              "te": "తరగతి అభిరుచుల ట్యాలీ పట్టిక తయారు చేయండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil"
            ],
            "howToIntroduce": {
              "en": "Choose three favourite fruits and create a table with one row for each fruit.",
              "te": "మూడు ఇష్టమైన పండ్లను ఎంచుకుని ప్రతి పండుకు ఒక వరుసతో పట్టిక తయారు చేయండి."
            },
            "childParticipation": {
              "en": "Record sample counts using tally marks and write each frequency.",
              "te": "ట్యాలీ గుర్తులతో నమూనా లెక్కలు నమోదు చేసి పౌనఃపున్యాన్ని రాయండి."
            },
            "whatChildLearns": {
              "en": "Organising and comparing information.",
              "te": "సమాచారాన్ని క్రమబద్ధీకరించి పోల్చడం."
            },
            "parentGuidance": {
              "en": "Ask the learner which category has the highest count and how they know.",
              "te": "ఏ వర్గానికి ఎక్కువ లెక్క వచ్చిందో, ఎలా తెలుసుకున్నారో అడగండి."
            }
          },
          "thinkPrompt": {
            "en": "How could a school use a survey to decide which books to add to its library?",
            "te": "లైబ్రరీకి ఏ పుస్తకాలు కొనాలో నిర్ణయించడానికి పాఠశాల సర్వేను ఎలా ఉపయోగించవచ్చు?"
          },
          "fillBlanks": [
            {
              "id": "c6md-f1",
              "sentence": {
                "en": "The number of times a category occurs is its ___.",
                "te": "ఒక వర్గం ఎన్నిసార్లు వచ్చిందో తెలిపేది దాని ___."
              },
              "answer": "frequency"
            }
          ],
          "matchPairs": [
            {
              "id": "c6md-m1",
              "left": "Data",
              "right": "Collected information"
            },
            {
              "id": "c6md-m2",
              "left": "Tally marks",
              "right": "Counting symbols"
            },
            {
              "id": "c6md-m3",
              "left": "Frequency",
              "right": "Number of occurrences"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6md-w1",
              "type": "short",
              "question": {
                "en": "What is a frequency table?",
                "te": "పౌనఃపున్య పట్టిక అంటే ఏమిటి?"
              },
              "sampleAnswer": {
                "en": "A table that lists categories and the number of times each occurs.",
                "te": "ప్రతి వర్గం మరియు అది ఎన్నిసార్లు వచ్చిందో చూపే పట్టిక."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6md-q1",
              "question": {
                "en": "Which tool helps record counts in groups of five?",
                "te": "ఐదు చొప్పున లెక్కలను నమోదు చేయడానికి ఏది ఉపయోగపడుతుంది?"
              },
              "options": [
                {
                  "en": "Tally marks",
                  "te": "ట్యాలీ గుర్తులు"
                },
                {
                  "en": "Protractor",
                  "te": "కోణమాపకం"
                },
                {
                  "en": "Thermometer",
                  "te": "ఉష్ణమాపకం"
                },
                {
                  "en": "Calendar",
                  "te": "క్యాలెండర్"
                }
              ],
              "correctIndex": 0,
              "explanation": {
                "en": "Tally marks group counts in fives.",
                "te": "ట్యాలీ గుర్తులు ఐదు చొప్పున లెక్కలను సమూహాలుగా చూపుతాయి."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "Data is collected information.",
              "te": "దత్తాంశం అంటే సేకరించిన సమాచారం."
            },
            {
              "en": "Tally marks help count in groups of five.",
              "te": "ట్యాలీ గుర్తులు ఐదు చొప్పున లెక్కించడంలో సహాయపడతాయి."
            },
            {
              "en": "Frequency tells how often a category occurs.",
              "te": "పౌనఃపున్యం ఒక వర్గం ఎన్నిసార్లు వచ్చిందో చెబుతుంది."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Ratio and Proportion",
      "unitTitleTe": "నిష్పత్తి మరియు అనుపాతం",
      "topic": {
        "id": "c6-mat-ratio",
        "title": "Understanding Ratios",
        "titleTe": "నిష్పత్తులను అర్థం చేసుకోవడం",
        "durationMinutes": 30,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Compare two quantities of the same kind using a ratio.",
              "te": "ఒకే రకమైన రెండు పరిమాణాలను నిష్పత్తితో పోల్చడం."
            },
            {
              "en": "Write and simplify simple ratios.",
              "te": "సరళ నిష్పత్తులను రాసి సరళీకరించడం."
            }
          ],
          "introduction": {
            "en": "A ratio compares two quantities by division. The order matters: red counters to blue counters is not the same as blue to red.",
            "te": "భాగహారం ద్వారా రెండు పరిమాణాలను పోల్చడాన్ని నిష్పత్తి అంటారు. క్రమం ముఖ్యం: ఎరుపు గుళికలు : నీలం గుళికలు అనేది నీలం : ఎరుపు కంటే వేరు."
          },
          "visual": {
            "kind": "image-math",
            "caption": {
              "en": "Two groups of counters shown as a ratio.",
              "te": "రెండు గుళికల సమూహాలను నిష్పత్తిగా చూపడం."
            },
            "labels": [
              "Red counters",
              "Blue counters",
              "2:3",
              "Equivalent ratio 4:6"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. Writing a ratio",
                "te": "1. నిష్పత్తి రాయడం"
              },
              "body": {
                "en": "If there are 2 red counters and 3 blue counters, the ratio of red to blue is 2:3.",
                "te": "2 ఎరుపు గుళికలు, 3 నీలం గుళికలు ఉంటే ఎరుపు : నీలం నిష్పత్తి 2:3."
              }
            },
            {
              "heading": {
                "en": "2. Simplifying a ratio",
                "te": "2. నిష్పత్తి సరళీకరణ"
              },
              "body": {
                "en": "Divide both terms by the same common factor. The ratio 4:6 becomes 2:3 when both terms are divided by 2.",
                "te": "రెండు పదాలను ఒకే సాధారణ గుణకంతో భాగించాలి. 4:6లో రెండింటినీ 2తో భాగిస్తే 2:3 వస్తుంది."
              }
            },
            {
              "heading": {
                "en": "3. Equivalent ratios",
                "te": "3. సమాన నిష్పత్తులు"
              },
              "body": {
                "en": "Multiplying or dividing both terms by the same non-zero number gives an equivalent ratio, such as 2:3 and 4:6.",
                "te": "రెండు పదాలను ఒకే శూన్యం కాని సంఖ్యతో గుణించినా లేదా భాగించినా సమాన నిష్పత్తి వస్తుంది. ఉదా: 2:3, 4:6."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A picture recipe may show 2 cups of one ingredient for every 3 cups of another; the ratio is 2:3.",
              "te": "ఒక వంటకం చిత్రంలో ఒక పదార్థానికి 2 కప్పులు, మరొకదానికి 3 కప్పులు ఉంటే నిష్పత్తి 2:3."
            }
          ],
          "activity": {
            "title": {
              "en": "Draw and compare two groups of counters",
              "te": "రెండు గుళికల సమూహాలను గీసి పోల్చండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil"
            ],
            "howToIntroduce": {
              "en": "Draw two red counters and three blue counters.",
              "te": "రెండు ఎరుపు గుళికలు, మూడు నీలం గుళికలు గీయండి."
            },
            "childParticipation": {
              "en": "Write the ratio in both orders and explain the difference.",
              "te": "రెండు క్రమాల్లో నిష్పత్తి రాసి తేడాను వివరించండి."
            },
            "whatChildLearns": {
              "en": "Ratios compare quantities in a stated order.",
              "te": "నిర్దిష్ట క్రమంలో పరిమాణాలను నిష్పత్తులు పోలుస్తాయి."
            },
            "parentGuidance": {
              "en": "Use drawings rather than physical objects if needed.",
              "te": "అవసరమైతే నిజమైన వస్తువుల బదులు చిత్రాలు ఉపయోగించండి."
            }
          },
          "thinkPrompt": {
            "en": "Why must we state which quantity comes first in a ratio?",
            "te": "నిష్పత్తిలో ఏ పరిమాణం ముందుగా వస్తుందో ఎందుకు చెప్పాలి?"
          },
          "fillBlanks": [
            {
              "id": "c6mr-f1",
              "sentence": {
                "en": "The simplified form of 4:6 is ___.",
                "te": "4:6 యొక్క సరళ రూపం ___."
              },
              "answer": "2:3"
            }
          ],
          "matchPairs": [
            {
              "id": "c6mr-m1",
              "left": "2:3",
              "right": "Two to three"
            },
            {
              "id": "c6mr-m2",
              "left": "4:6",
              "right": "Equivalent to 2:3"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6mr-w1",
              "type": "short",
              "question": {
                "en": "Why does the order matter in a ratio?",
                "te": "నిష్పత్తిలో క్రమం ఎందుకు ముఖ్యం?"
              },
              "sampleAnswer": {
                "en": "Because 2:5 and 5:2 compare the quantities in different orders.",
                "te": "2:5, 5:2 వేర్వేరు క్రమాల్లో పరిమాణాలను పోలుస్తాయి."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6mr-q1",
              "question": {
                "en": "What is the simplified form of 4:6?",
                "te": "4:6 యొక్క సరళ రూపం ఏది?"
              },
              "options": [
                {
                  "en": "1:3",
                  "te": "1:3"
                },
                {
                  "en": "2:3",
                  "te": "2:3"
                },
                {
                  "en": "3:2",
                  "te": "3:2"
                },
                {
                  "en": "4:3",
                  "te": "4:3"
                }
              ],
              "correctIndex": 1,
              "explanation": {
                "en": "Divide both terms by 2 to get 2:3.",
                "te": "రెండు పదాలనూ 2తో భాగిస్తే 2:3 వస్తుంది."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "A ratio compares quantities in a stated order.",
              "te": "నిష్పత్తి పరిమాణాలను నిర్దిష్ట క్రమంలో పోలుస్తుంది."
            },
            {
              "en": "Divide both terms by the same common factor to simplify.",
              "te": "సరళీకరణకు రెండు పదాలనూ ఒకే సాధారణ గుణకంతో భాగించాలి."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Symmetry",
      "unitTitleTe": "సౌష్టవం",
      "topic": {
        "id": "c6-mat-symmetry",
        "title": "Line Symmetry in Everyday Shapes",
        "titleTe": "రోజువారీ ఆకారాలలో రేఖా సౌష్టవం",
        "durationMinutes": 30,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Recognise a line of symmetry in a plane shape.",
              "te": "సమతల ఆకారంలో సౌష్టవ రేఖను గుర్తించడం."
            },
            {
              "en": "Identify shapes that match when folded along a line.",
              "te": "ఒక రేఖ వెంట మడిచినప్పుడు రెండు భాగాలు సరిపడే ఆకారాలను గుర్తించడం."
            }
          ],
          "introduction": {
            "en": "A line of symmetry divides a shape into two matching halves. If the shape is folded along that line, the two halves fit exactly.",
            "te": "ఒక ఆకారాన్ని రెండు సరిపోలే భాగాలుగా విభజించే రేఖను సౌష్టవ రేఖ అంటారు. ఆ రేఖ వెంట మడిస్తే రెండు భాగాలు సరిగ్గా సరిపోతాయి."
          },
          "visual": {
            "kind": "image-geometry",
            "caption": {
              "en": "Symmetry lines in a square, rectangle and circle.",
              "te": "చతురస్రం, దీర్ఘచతురస్రం, వృత్తంలో సౌష్టవ రేఖలు."
            },
            "labels": [
              "Square: 4 lines",
              "Rectangle: 2 lines",
              "Circle: many lines",
              "Fold line"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. Square symmetry",
                "te": "1. చతురస్ర సౌష్టవం"
              },
              "body": {
                "en": "A square has four lines of symmetry: two through the midpoints of opposite sides and two along its diagonals.",
                "te": "చతురస్రానికి నాలుగు సౌష్టవ రేఖలు ఉంటాయి: ఎదురెదురు భుజాల మధ్యబిందువుల గుండా రెండు, కర్ణాల వెంట రెండు."
              }
            },
            {
              "heading": {
                "en": "2. Other shapes",
                "te": "2. ఇతర ఆకారాలు"
              },
              "body": {
                "en": "A rectangle has two lines of symmetry through its centre. A circle has many lines of symmetry through its centre.",
                "te": "దీర్ఘచతురస్రానికి కేంద్రం గుండా రెండు సౌష్టవ రేఖలు ఉంటాయి. వృత్తానికి కేంద్రం గుండా అనేక సౌష్టవ రేఖలు ఉంటాయి."
              }
            },
            {
              "heading": {
                "en": "3. Test by folding",
                "te": "3. మడిచి పరీక్షించడం"
              },
              "body": {
                "en": "If both sides of a shape match exactly after folding along a line, that fold is a line of symmetry.",
                "te": "ఒక రేఖ వెంట మడిచినప్పుడు రెండు వైపులూ సరిగ్గా సరిపోతే ఆ మడత రేఖ సౌష్టవ రేఖ."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A butterfly drawing often shows approximate left-right symmetry around its body.",
              "te": "సీతాకోకచిలుక చిత్రంలో శరీరం మధ్యగా ఎడమ, కుడి వైపులా సౌష్టవం కనిపిస్తుంది."
            }
          ],
          "activity": {
            "title": {
              "en": "Draw and mark symmetry lines",
              "te": "ఆకారాలు గీసి సౌష్టవ రేఖలు గుర్తించండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil"
            ],
            "howToIntroduce": {
              "en": "Draw a square, rectangle and circle.",
              "te": "ఒక చతురస్రం, దీర్ఘచతురస్రం, వృత్తం గీయండి."
            },
            "childParticipation": {
              "en": "Draw every line of symmetry you can identify.",
              "te": "గుర్తించగలిగిన ప్రతి సౌష్టవ రేఖను గీయండి."
            },
            "whatChildLearns": {
              "en": "Recognising symmetry in plane shapes.",
              "te": "సమతల ఆకారాలలో సౌష్టవాన్ని గుర్తించడం."
            },
            "parentGuidance": {
              "en": "Ask the learner to explain why each line makes matching halves.",
              "te": "ప్రతి రేఖ రెండు సరిపోలే భాగాలను ఎలా చేస్తుందో వివరించమని అడగండి."
            }
          },
          "thinkPrompt": {
            "en": "Can a circle have more than four lines of symmetry? Explain.",
            "te": "వృత్తానికి నాలుగు కంటే ఎక్కువ సౌష్టవ రేఖలు ఉండగలవా? వివరించండి."
          },
          "fillBlanks": [
            {
              "id": "c6ms-f1",
              "sentence": {
                "en": "A square has ___ lines of symmetry.",
                "te": "చతురస్రానికి ___ సౌష్టవ రేఖలు ఉంటాయి."
              },
              "answer": "4"
            }
          ],
          "matchPairs": [
            {
              "id": "c6ms-m1",
              "left": "Square",
              "right": "4 symmetry lines"
            },
            {
              "id": "c6ms-m2",
              "left": "Rectangle",
              "right": "2 symmetry lines"
            },
            {
              "id": "c6ms-m3",
              "left": "Circle",
              "right": "Many symmetry lines"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6ms-w1",
              "type": "short",
              "question": {
                "en": "How can folding help us test symmetry?",
                "te": "మడవడం ద్వారా సౌష్టవాన్ని ఎలా పరీక్షించవచ్చు?"
              },
              "sampleAnswer": {
                "en": "If both halves overlap exactly after folding, the fold is a line of symmetry.",
                "te": "మడిచినప్పుడు రెండు భాగాలు సరిగ్గా ఒకదానిపై మరొకటి పడితే ఆ మడత రేఖ సౌష్టవ రేఖ."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6ms-q1",
              "question": {
                "en": "How many lines of symmetry does a square have?",
                "te": "చతురస్రానికి ఎన్ని సౌష్టవ రేఖలు ఉంటాయి?"
              },
              "options": [
                {
                  "en": "1",
                  "te": "1"
                },
                {
                  "en": "2",
                  "te": "2"
                },
                {
                  "en": "3",
                  "te": "3"
                },
                {
                  "en": "4",
                  "te": "4"
                }
              ],
              "correctIndex": 3,
              "explanation": {
                "en": "A square has four lines of symmetry.",
                "te": "చతురస్రానికి నాలుగు సౌష్టవ రేఖలు ఉంటాయి."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "A symmetry line divides a shape into matching halves.",
              "te": "సౌష్టవ రేఖ ఆకారాన్ని సరిపోలే రెండు భాగాలుగా విభజిస్తుంది."
            },
            {
              "en": "A square has four symmetry lines; a rectangle has two.",
              "te": "చతురస్రానికి నాలుగు, దీర్ఘచతురస్రానికి రెండు సౌష్టవ రేఖలు ఉంటాయి."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Understanding 3D and 2D Shapes",
      "unitTitleTe": "త్రిమితీయ, ద్విమితీయ ఆకారాలు",
      "topic": {
        "id": "c6-mat-3d",
        "title": "Faces, Edges and Vertices of Solid Shapes",
        "titleTe": "ఘనాకారాల ముఖాలు, అంచులు మరియు శీర్షాలు",
        "durationMinutes": 30,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "diagram",
        "lesson": {
          "objectives": [
            {
              "en": "Distinguish flat 2D shapes from solid 3D objects.",
              "te": "సమతల 2D ఆకారాలు, ఘన 3D వస్తువుల మధ్య తేడా తెలుసుకోవడం."
            },
            {
              "en": "Identify faces, edges and vertices of common solids.",
              "te": "సాధారణ ఘనాకారాలలో ముఖాలు, అంచులు, శీర్షాలను గుర్తించడం."
            }
          ],
          "introduction": {
            "en": "Two-dimensional shapes have length and breadth. Three-dimensional solids have length, breadth and height and occupy space.",
            "te": "ద్విమితీయ ఆకారాలకు పొడవు, వెడల్పు ఉంటాయి. త్రిమితీయ ఘనాకారాలకు పొడవు, వెడల్పు, ఎత్తు ఉండి స్థలాన్ని ఆక్రమిస్తాయి."
          },
          "visual": {
            "kind": "image-geometry",
            "caption": {
              "en": "Common solid shapes with labelled faces, edges and vertices.",
              "te": "ముఖాలు, అంచులు, శీర్షాలు గుర్తించిన సాధారణ ఘనాకారాలు."
            },
            "labels": [
              "Cube",
              "Cuboid",
              "Cylinder",
              "Cone",
              "Sphere",
              "Face",
              "Edge",
              "Vertex"
            ]
          },
          "steps": [
            {
              "heading": {
                "en": "1. 2D shapes",
                "te": "1. 2D ఆకారాలు"
              },
              "body": {
                "en": "A square, triangle and circle are flat shapes. They can be drawn on a sheet of paper.",
                "te": "చతురస్రం, త్రిభుజం, వృత్తం సమతల ఆకారాలు. వీటిని కాగితంపై గీయవచ్చు."
              }
            },
            {
              "heading": {
                "en": "2. 3D solids",
                "te": "2. 3D ఘనాకారాలు"
              },
              "body": {
                "en": "A cube, cuboid, cylinder, cone and sphere are solid shapes. They occupy space.",
                "te": "ఘనం, దీర్ఘఘనం, స్థూపం, శంకువు, గోళం ఘనాకారాలు. ఇవి స్థలాన్ని ఆక్రమిస్తాయి."
              }
            },
            {
              "heading": {
                "en": "3. Faces, edges and vertices",
                "te": "3. ముఖాలు, అంచులు, శీర్షాలు"
              },
              "body": {
                "en": "A face is a flat surface, an edge is where two faces meet, and a vertex is a corner where edges meet. A cube has 6 faces, 12 edges and 8 vertices.",
                "te": "ముఖం అంటే సమతల ఉపరితలం; రెండు ముఖాలు కలిసే చోటు అంచు; అంచులు కలిసే మూల శీర్షం. ఘనానికి 6 ముఖాలు, 12 అంచులు, 8 శీర్షాలు ఉంటాయి."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A dice is shaped like a cube, while a ball is approximately a sphere.",
              "te": "పాచిక ఘనాకారంలో ఉంటుంది; బంతి సుమారు గోళాకారంలో ఉంటుంది."
            }
          ],
          "activity": {
            "title": {
              "en": "Sketch solids and label their parts",
              "te": "ఘనాకారాలు గీసి వాటి భాగాలను గుర్తించండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil"
            ],
            "howToIntroduce": {
              "en": "Draw a cube and a cuboid using simple 3D sketches.",
              "te": "సరళమైన 3D చిత్రాలతో ఘనం, దీర్ఘఘనం గీయండి."
            },
            "childParticipation": {
              "en": "Label one face, one edge and one vertex on each drawing.",
              "te": "ప్రతి చిత్రంలో ఒక ముఖం, ఒక అంచు, ఒక శీర్షాన్ని గుర్తించండి."
            },
            "whatChildLearns": {
              "en": "Recognising parts of solid shapes.",
              "te": "ఘనాకారాల భాగాలను గుర్తించడం."
            },
            "parentGuidance": {
              "en": "Use pictures of a dice and a box to connect the idea to objects.",
              "te": "భావనను వస్తువులతో అనుసంధానించడానికి పాచిక, పెట్టె చిత్రాలు చూపండి."
            }
          },
          "thinkPrompt": {
            "en": "Why can a drawing of a cube show a 3D object on a flat page?",
            "te": "సమతల కాగితంపై ఘనాకారపు చిత్రం 3D వస్తువును ఎలా చూపగలదు?"
          },
          "fillBlanks": [
            {
              "id": "c6m3d-f1",
              "sentence": {
                "en": "A cube has ___ faces.",
                "te": "ఘనానికి ___ ముఖాలు ఉంటాయి."
              },
              "answer": "6"
            }
          ],
          "matchPairs": [
            {
              "id": "c6m3d-m1",
              "left": "Face",
              "right": "Flat surface"
            },
            {
              "id": "c6m3d-m2",
              "left": "Edge",
              "right": "Where two faces meet"
            },
            {
              "id": "c6m3d-m3",
              "left": "Vertex",
              "right": "Corner where edges meet"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6m3d-w1",
              "type": "short",
              "question": {
                "en": "What is one difference between a 2D shape and a 3D solid?",
                "te": "2D ఆకారం, 3D ఘనాకారం మధ్య ఒక తేడా ఏమిటి?"
              },
              "sampleAnswer": {
                "en": "A 2D shape is flat; a 3D solid has length, breadth and height and occupies space.",
                "te": "2D ఆకారం సమతలంగా ఉంటుంది; 3D ఘనాకారానికి పొడవు, వెడల్పు, ఎత్తు ఉండి స్థలాన్ని ఆక్రమిస్తుంది."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6m3d-q1",
              "question": {
                "en": "How many faces does a cube have?",
                "te": "ఘనానికి ఎన్ని ముఖాలు ఉంటాయి?"
              },
              "options": [
                {
                  "en": "4",
                  "te": "4"
                },
                {
                  "en": "6",
                  "te": "6"
                },
                {
                  "en": "8",
                  "te": "8"
                },
                {
                  "en": "12",
                  "te": "12"
                }
              ],
              "correctIndex": 1,
              "explanation": {
                "en": "A cube has six equal square faces.",
                "te": "ఘనానికి ఆరు సమాన చతురస్ర ముఖాలు ఉంటాయి."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "2D shapes are flat; 3D solids occupy space.",
              "te": "2D ఆకారాలు సమతలంగా ఉంటాయి; 3D ఘనాకారాలు స్థలాన్ని ఆక్రమిస్తాయి."
            },
            {
              "en": "A cube has 6 faces, 12 edges and 8 vertices.",
              "te": "ఘనానికి 6 ముఖాలు, 12 అంచులు, 8 శీర్షాలు ఉంటాయి."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Integers",
      "unitTitleTe": "పూర్ణాంకాలు",
      "topic": {
        "id": "c6-mat-integers",
        "title": "Positive and Negative Integers",
        "titleTe": "ధన, ఋణ పూర్ణాంకాలు",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Recognise positive numbers, negative numbers and zero.",
              "te": "ధన సంఖ్యలు, ఋణ సంఖ్యలు, సున్నాను గుర్తించడం."
            },
            {
              "en": "Compare and order integers on a number line.",
              "te": "సంఖ్యారేఖపై పూర్ణాంకాలను పోల్చి క్రమంలో అమర్చడం."
            }
          ],
          "introduction": {
            "en": "Integers include positive whole numbers, negative whole numbers and zero. They are useful when a quantity can be above or below a reference point.",
            "te": "పూర్ణాంకాలలో ధన పూర్ణ సంఖ్యలు, ఋణ పూర్ణ సంఖ్యలు, సున్నా ఉంటాయి. ఒక పరిమాణం సూచిక స్థానం కంటే ఎక్కువగా లేదా తక్కువగా ఉన్నప్పుడు ఇవి ఉపయోగపడతాయి."
          },
          "visual": {
            "kind": "image-math",
            "caption": {
              "en": "Positive and Negative Integers",
              "te": "ధన, ఋణ పూర్ణాంకాలు"
            },
            "labels": "కుడివైపు ఎక్కువ దూరంలో ఉన్న పూర్ణాంకం పెద్దది."
          },
          "steps": [
            {
              "heading": {
                "en": "1. Positive and negative",
                "te": "1. ధన, ఋణ సంఖ్యలు"
              },
              "body": {
                "en": "Numbers greater than zero are positive. Numbers less than zero are negative. Zero is neither positive nor negative.",
                "te": "సున్నా కంటే పెద్ద సంఖ్యలు ధన సంఖ్యలు. సున్నా కంటే చిన్నవి ఋణ సంఖ్యలు. సున్నా ధనమూ కాదు, ఋణమూ కాదు."
              }
            },
            {
              "heading": {
                "en": "2. Number line",
                "te": "2. సంఖ్యారేఖ"
              },
              "body": {
                "en": "On a number line, numbers increase to the right and decrease to the left. Negative numbers lie to the left of zero.",
                "te": "సంఖ్యారేఖపై కుడివైపు వెళ్తే సంఖ్యలు పెరుగుతాయి; ఎడమవైపు వెళ్తే తగ్గుతాయి. ఋణ సంఖ్యలు సున్నాకు ఎడమవైపు ఉంటాయి."
              }
            },
            {
              "heading": {
                "en": "3. Compare integers",
                "te": "3. పూర్ణాంకాల పోలిక"
              },
              "body": {
                "en": "An integer farther to the right is greater. For example, −2 is greater than −5 because −2 lies to the right of −5.",
                "te": "సంఖ్యారేఖపై కుడివైపు ఉన్న పూర్ణాంకం పెద్దది. ఉదాహరణకు −2 అనేది −5 కంటే పెద్దది; ఎందుకంటే −2 కుడివైపు ఉంటుంది."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "Temperatures below zero can be shown with negative numbers; a temperature of −3°C is colder than 2°C.",
              "te": "సున్నా కంటే తక్కువ ఉష్ణోగ్రతలను ఋణ సంఖ్యలతో చూపుతారు. −3°C అనేది 2°C కంటే చల్లగా ఉంటుంది."
            }
          ],
          "activity": {
            "title": {
              "en": "Mark integers on a number line",
              "te": "సంఖ్యారేఖపై పూర్ణాంకాలను గుర్తించండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil",
              "Number line"
            ],
            "howToIntroduce": {
              "en": "Draw a model in your notebook and label each step.",
              "te": "మీ నోటుబుక్‌లో నమూనా గీసి ప్రతి దశకు పేరు పెట్టండి."
            },
            "childParticipation": {
              "en": "Complete the examples and explain your reasoning.",
              "te": "ఉదాహరణలు పూర్తి చేసి మీ ఆలోచనను వివరించండి."
            },
            "whatChildLearns": {
              "en": "Recognise positive numbers, negative numbers and zero.",
              "te": "ధన సంఖ్యలు, ఋణ సంఖ్యలు, సున్నాను గుర్తించడం."
            },
            "parentGuidance": {
              "en": "Ask the learner to explain the rule in their own words.",
              "te": "నియమాన్ని తమ మాటల్లో వివరించమని అడగండి."
            }
          },
          "thinkPrompt": {
            "en": "How does this mathematical idea help solve everyday problems?",
            "te": "రోజువారీ సమస్యలను పరిష్కరించడంలో ఈ గణిత భావన ఎలా సహాయపడుతుంది?"
          },
          "fillBlanks": [
            {
              "id": "c6-mat-integers-f1",
              "sentence": {
                "en": "An integer less than zero is called a ___ integer.",
                "te": "సున్నా కంటే తక్కువ పూర్ణాంకాన్ని ___ పూర్ణాంకం అంటారు."
              },
              "answer": "negative"
            }
          ],
          "matchPairs": [
            {
              "id": "c6-mat-integers-m1",
              "left": "Number",
              "right": "Value"
            },
            {
              "id": "c6-mat-integers-m2",
              "left": "Model",
              "right": "Visual representation"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6-mat-integers-w1",
              "type": "short",
              "question": {
                "en": "ఋణ",
                "te": "How does a number line help compare integers?"
              },
              "sampleAnswer": {
                "en": "పూర్ణాంకాలను పోల్చడంలో సంఖ్యారేఖ ఎలా సహాయపడుతుంది?",
                "te": "The integer farther to the right is greater."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6-mat-integers-q1",
              "question": {
                "en": "Which integer is greater: −2 or −5?",
                "te": "−2, −5లలో ఏ పూర్ణాంకం పెద్దది?"
              },
              "options": [
                {
                  "en": "−5",
                  "te": "−5"
                },
                {
                  "en": "−2",
                  "te": "−2"
                },
                {
                  "en": "Both are equal",
                  "te": "రెండూ సమానం"
                },
                {
                  "en": "0",
                  "te": "0"
                }
              ],
              "correctIndex": 1,
              "explanation": {
                "en": "−2 is to the right of −5 on the number line.",
                "te": "సంఖ్యారేఖపై −2 అనేది −5కు కుడివైపు ఉంటుంది."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "Recognise positive numbers, negative numbers and zero.",
              "te": "ధన సంఖ్యలు, ఋణ సంఖ్యలు, సున్నాను గుర్తించడం."
            },
            {
              "en": "Numbers greater than zero are positive. Numbers less than zero are negative. Zero is neither positive nor negative.",
              "te": "సున్నా కంటే పెద్ద సంఖ్యలు ధన సంఖ్యలు. సున్నా కంటే చిన్నవి ఋణ సంఖ్యలు. సున్నా ధనమూ కాదు, ఋణమూ కాదు."
            },
            {
              "en": "On a number line, numbers increase to the right and decrease to the left. Negative numbers lie to the left of zero.",
              "te": "సంఖ్యారేఖపై కుడివైపు వెళ్తే సంఖ్యలు పెరుగుతాయి; ఎడమవైపు వెళ్తే తగ్గుతాయి. ఋణ సంఖ్యలు సున్నాకు ఎడమవైపు ఉంటాయి."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Measures of Lines and Angles",
      "unitTitleTe": "రేఖలు, కోణాల కొలతలు",
      "topic": {
        "id": "c6-mat-angles",
        "title": "Measuring and Classifying Angles",
        "titleTe": "కోణాలను కొలవడం, వర్గీకరించడం",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Identify an angle as a turn between two rays.",
              "te": "రెండు కిరణాల మధ్య మలుపుగా కోణాన్ని గుర్తించడం."
            },
            {
              "en": "Measure and classify angles using degrees.",
              "te": "డిగ్రీలతో కోణాలను కొలిచి వర్గీకరించడం."
            }
          ],
          "introduction": {
            "en": "An angle is formed by two rays with a common endpoint. Angles are measured in degrees using a protractor.",
            "te": "ఒకే ప్రారంభ బిందువు ఉన్న రెండు కిరణాలతో కోణం ఏర్పడుతుంది. కోణాలను కోణమాపకంతో డిగ్రీలలో కొలుస్తారు."
          },
          "visual": {
            "kind": "image-math",
            "caption": {
              "en": "Measuring and Classifying Angles",
              "te": "కోణాలను కొలవడం, వర్గీకరించడం"
            },
            "labels": "కేంద్రాన్ని శీర్షంపై ఉంచి, ఆధార రేఖను ఒక భుజంతో సరిపోల్చి, మరో భుజం వద్ద స్కేల్ చదవాలి."
          },
          "steps": [
            {
              "heading": {
                "en": "1. Parts of an angle",
                "te": "1. కోణ భాగాలు"
              },
              "body": {
                "en": "The common endpoint is the vertex. The two rays are the arms of the angle.",
                "te": "రెండు కిరణాలకు ఉమ్మడి ప్రారంభ బిందువు శీర్షం. ఆ రెండు కిరణాలను కోణ భుజాలు అంటారు."
              }
            },
            {
              "heading": {
                "en": "2. Angle types",
                "te": "2. కోణాల రకాలు"
              },
              "body": {
                "en": "An acute angle is less than 90°. A right angle is 90°. An obtuse angle is between 90° and 180°. A straight angle is 180°.",
                "te": "అల్పకోణం 90° కంటే తక్కువ. లంబకోణం 90°. అధికకోణం 90° నుంచి 180° మధ్య. సరళకోణం 180°."
              }
            },
            {
              "heading": {
                "en": "3. Measure carefully",
                "te": "3. జాగ్రత్తగా కొలవడం"
              },
              "body": {
                "en": "Place the protractor centre at the vertex, align its baseline with one arm, and read where the other arm crosses the scale.",
                "te": "కోణమాపకం కేంద్రాన్ని శీర్షంపై ఉంచి, ఆధార రేఖను ఒక భుజంతో సరిపోల్చి, మరో భుజం స్కేల్‌ను దాటే చోట కొలత చదవాలి."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A square corner on a notebook page is a right angle of 90 degrees.",
              "te": "నోటుబుక్ పేజీలోని చతురస్ర మూల 90 డిగ్రీల లంబకోణం."
            }
          ],
          "activity": {
            "title": {
              "en": "Draw and label three different angles",
              "te": "మూడు రకాల కోణాలు గీసి పేర్లు రాయండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil",
              "Number line"
            ],
            "howToIntroduce": {
              "en": "Draw a model in your notebook and label each step.",
              "te": "మీ నోటుబుక్‌లో నమూనా గీసి ప్రతి దశకు పేరు పెట్టండి."
            },
            "childParticipation": {
              "en": "Complete the examples and explain your reasoning.",
              "te": "ఉదాహరణలు పూర్తి చేసి మీ ఆలోచనను వివరించండి."
            },
            "whatChildLearns": {
              "en": "Identify an angle as a turn between two rays.",
              "te": "రెండు కిరణాల మధ్య మలుపుగా కోణాన్ని గుర్తించడం."
            },
            "parentGuidance": {
              "en": "Ask the learner to explain the rule in their own words.",
              "te": "నియమాన్ని తమ మాటల్లో వివరించమని అడగండి."
            }
          },
          "thinkPrompt": {
            "en": "How does this mathematical idea help solve everyday problems?",
            "te": "రోజువారీ సమస్యలను పరిష్కరించడంలో ఈ గణిత భావన ఎలా సహాయపడుతుంది?"
          },
          "fillBlanks": [
            {
              "id": "c6-mat-angles-f1",
              "sentence": {
                "en": "A right angle measures ___ degrees.",
                "te": "లంబకోణం ___ డిగ్రీలు ఉంటుంది."
              },
              "answer": "90"
            }
          ],
          "matchPairs": [
            {
              "id": "c6-mat-angles-m1",
              "left": "Number",
              "right": "Value"
            },
            {
              "id": "c6-mat-angles-m2",
              "left": "Model",
              "right": "Visual representation"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6-mat-angles-w1",
              "type": "short",
              "question": {
                "en": "90",
                "te": "What are the steps to measure an angle with a protractor?"
              },
              "sampleAnswer": {
                "en": "కోణమాపకంతో కోణాన్ని కొలిచే దశలు ఏమిటి?",
                "te": "Place its centre at the vertex, align the baseline with one arm and read the scale at the other arm."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6-mat-angles-q1",
              "question": {
                "en": "An angle of 120° is which type?",
                "te": "120° కోణం ఏ రకం?"
              },
              "options": [
                {
                  "en": "Acute",
                  "te": "అల్పకోణం"
                },
                {
                  "en": "Right",
                  "te": "లంబకోణం"
                },
                {
                  "en": "Obtuse",
                  "te": "అధికకోణం"
                },
                {
                  "en": "Zero",
                  "te": "శూన్యకోణం"
                }
              ],
              "correctIndex": 2,
              "explanation": {
                "en": "120° is greater than 90° and less than 180°, so it is obtuse.",
                "te": "120° అనేది 90° కంటే ఎక్కువ, 180° కంటే తక్కువ కాబట్టి అధికకోణం."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "Identify an angle as a turn between two rays.",
              "te": "రెండు కిరణాల మధ్య మలుపుగా కోణాన్ని గుర్తించడం."
            },
            {
              "en": "The common endpoint is the vertex. The two rays are the arms of the angle.",
              "te": "రెండు కిరణాలకు ఉమ్మడి ప్రారంభ బిందువు శీర్షం. ఆ రెండు కిరణాలను కోణ భుజాలు అంటారు."
            },
            {
              "en": "An acute angle is less than 90°. A right angle is 90°. An obtuse angle is between 90° and 180°. A straight angle is 180°.",
              "te": "అల్పకోణం 90° కంటే తక్కువ. లంబకోణం 90°. అధికకోణం 90° నుంచి 180° మధ్య. సరళకోణం 180°."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Introduction to Algebra",
      "unitTitleTe": "బీజగణిత పరిచయం",
      "topic": {
        "id": "c6-mat-algebra",
        "title": "Variables and Simple Expressions",
        "titleTe": "చరరాశులు, సరళ బీజగణిత వ్యక్తీకరణలు",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Use a letter such as x to represent an unknown number.",
              "te": "తెలియని సంఖ్యను సూచించడానికి x వంటి అక్షరాన్ని ఉపయోగించండి."
            },
            {
              "en": "A term is a number, a variable or their product in an expression.",
              "te": "వ్యక్తీకరణలోని సంఖ్య, చరరాశి లేదా వాటి గుణితాన్ని పదం అంటారు."
            }
          ],
          "introduction": {
            "en": "Use a letter such as x to represent an unknown number.",
            "te": "తెలియని సంఖ్యను సూచించడానికి x వంటి అక్షరాన్ని ఉపయోగించండి."
          },
          "visual": {
            "kind": "image-math",
            "caption": {
              "en": "Variables and Simple Expressions",
              "te": "చరరాశులు, సరళ బీజగణిత వ్యక్తీకరణలు"
            },
            "labels": "సంఖ్యను సూచించే అక్షరం. ఉదా: x + 2లో x."
          },
          "steps": [
            {
              "heading": {
                "en": "1. A variable is a letter used to represent a number that may be unknown or changing.",
                "te": "1. తెలియని లేదా మారే సంఖ్యను సూచించడానికి ఉపయోగించే అక్షరాన్ని చరరాశి అంటారు."
              },
              "body": {
                "en": "Use a letter such as x to represent an unknown number.",
                "te": "తెలియని సంఖ్యను సూచించడానికి x వంటి అక్షరాన్ని ఉపయోగించండి."
              }
            },
            {
              "heading": {
                "en": "2. An expression combines numbers, variables and operations, such as x + 3 or 2 × y.",
                "te": "2. సంఖ్యలు, చరరాశులు, క్రియలను కలిపి x + 3 లేదా 2 × y వంటి వ్యక్తీకరణలు ఏర్పడతాయి."
              },
              "body": {
                "en": "A term is a number, a variable or their product in an expression.",
                "te": "వ్యక్తీకరణలోని సంఖ్య, చరరాశి లేదా వాటి గుణితాన్ని పదం అంటారు."
              }
            },
            {
              "heading": {
                "en": "3. If x = 5, then x + 3 = 5 + 3 = 8. A letter helps write a rule that works for many values.",
                "te": "3. x = 5 అయితే x + 3 = 5 + 3 = 8. ఒక అక్షరం అనేక విలువలకు వర్తించే నియమాన్ని రాయడంలో సహాయపడుతుంది."
              },
              "body": {
                "en": "A number pattern can be described using a rule such as n + 2.",
                "te": "సంఖ్యల క్రమాన్ని n + 2 వంటి నియమంతో వివరించవచ్చు."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A number pattern can be described using a rule such as n + 2.",
              "te": "సంఖ్యల క్రమాన్ని n + 2 వంటి నియమంతో వివరించవచ్చు."
            }
          ],
          "activity": {
            "title": {
              "en": "Practice in your notebook",
              "te": "మీ నోటుబుక్‌లో అభ్యాసం చేయండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil",
              "Ruler"
            ],
            "howToIntroduce": {
              "en": "Review the steps and copy the example.",
              "te": "దశలను చదివి ఉదాహరణను రాయండి."
            },
            "childParticipation": {
              "en": "Complete one new example independently.",
              "te": "కొత్త ఉదాహరణను స్వయంగా పూర్తి చేయండి."
            },
            "whatChildLearns": {
              "en": "Use a letter such as x to represent an unknown number.",
              "te": "తెలియని సంఖ్యను సూచించడానికి x వంటి అక్షరాన్ని ఉపయోగించండి."
            },
            "parentGuidance": {
              "en": "Ask the learner to describe the method.",
              "te": "విధానాన్ని వివరించమని అడగండి."
            }
          },
          "thinkPrompt": {
            "en": "Which step should you check first to avoid a mistake?",
            "te": "తప్పు జరగకుండా ముందుగా ఏ దశను తనిఖీ చేయాలి?"
          },
          "fillBlanks": [
            {
              "id": "c6-mat-algebra-f1",
              "sentence": {
                "en": "In x + 4, if x = 3, the value is ___.",
                "te": "x + 4లో x = 3 అయితే విలువ ___ ."
              },
              "answer": "7"
            }
          ],
          "matchPairs": [
            {
              "id": "c6-mat-algebra-m1",
              "left": "Rule",
              "right": "A mathematical instruction"
            },
            {
              "id": "c6-mat-algebra-m2",
              "left": "Example",
              "right": "A use of the rule"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6-mat-algebra-w1",
              "type": "short",
              "question": {
                "en": "7",
                "te": "What is a variable? Give one example."
              },
              "sampleAnswer": {
                "en": "చరరాశి అంటే ఏమిటి? ఒక ఉదాహరణ ఇవ్వండి.",
                "te": "A letter that represents a number, such as x in x + 2."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6-mat-algebra-q1",
              "question": {
                "en": "Which is a variable in the expression x + 7?",
                "te": "x + 7లో చరరాశి ఏది?"
              },
              "options": [
                {
                  "en": "7",
                  "te": "7"
                },
                {
                  "en": "+",
                  "te": "+"
                },
                {
                  "en": "x",
                  "te": "x"
                },
                {
                  "en": "Both 7 and +",
                  "te": "7 మరియు +"
                }
              ],
              "correctIndex": 2,
              "explanation": {
                "en": "The letter x represents a number and is the variable.",
                "te": "x ఒక సంఖ్యను సూచించే అక్షరం కాబట్టి చరరాశి."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "Use a letter such as x to represent an unknown number.",
              "te": "తెలియని సంఖ్యను సూచించడానికి x వంటి అక్షరాన్ని ఉపయోగించండి."
            },
            {
              "en": "A term is a number, a variable or their product in an expression.",
              "te": "వ్యక్తీకరణలోని సంఖ్య, చరరాశి లేదా వాటి గుణితాన్ని పదం అంటారు."
            }
          ]
        }
      }
    },
    {
      "subjectId": "c6-mat",
      "unitTitle": "Practical Geometry",
      "unitTitleTe": "ప్రయోగాత్మక జ్యామితి",
      "topic": {
        "id": "c6-mat-practical-geometry",
        "title": "Drawing Line Segments and Circles Accurately",
        "titleTe": "రేఖాఖండాలు, వృత్తాలను ఖచ్చితంగా గీయడం",
        "durationMinutes": 35,
        "contentStatus": "complete",
        "syllabusSource": "Core Curriculum",
        "difficulty": "Intermediate",
        "printableType": "lesson",
        "lesson": {
          "objectives": [
            {
              "en": "Recognise a circle's centre and radius.",
              "te": "వృత్త కేంద్రం, వ్యాసార్థాన్ని గుర్తించడం."
            },
            {
              "en": "A ruler is used to draw and measure a straight line segment.",
              "te": "నిటారు రేఖాఖండాన్ని గీయడానికి, కొలవడానికి స్కేల్ ఉపయోగిస్తారు."
            }
          ],
          "introduction": {
            "en": "Recognise a circle's centre and radius.",
            "te": "వృత్త కేంద్రం, వ్యాసార్థాన్ని గుర్తించడం."
          },
          "visual": {
            "kind": "image-math",
            "caption": {
              "en": "Drawing Line Segments and Circles Accurately",
              "te": "రేఖాఖండాలు, వృత్తాలను ఖచ్చితంగా గీయడం"
            },
            "labels": "వృత్త కేంద్రం నుంచి పరిధిపై ఉన్న ఏ బిందువుకైనా ఉన్న దూరం."
          },
          "steps": [
            {
              "heading": {
                "en": "1. Use a ruler to draw and measure a line segment.",
                "te": "1. స్కేల్‌తో రేఖాఖండాన్ని గీయడం, కొలవడం."
              },
              "body": {
                "en": "Recognise a circle's centre and radius.",
                "te": "వృత్త కేంద్రం, వ్యాసార్థాన్ని గుర్తించడం."
              }
            },
            {
              "heading": {
                "en": "2. A line segment has two endpoints and a fixed length.",
                "te": "2. రేఖాఖండానికి రెండు చివరి బిందువులు, నిర్ణీత పొడవు ఉంటాయి."
              },
              "body": {
                "en": "A ruler is used to draw and measure a straight line segment.",
                "te": "నిటారు రేఖాఖండాన్ని గీయడానికి, కొలవడానికి స్కేల్ ఉపయోగిస్తారు."
              }
            },
            {
              "heading": {
                "en": "3. A circle is the set of points at the same distance from its centre. That fixed distance is the radius.",
                "te": "3. కేంద్రం నుంచి సమాన దూరంలో ఉన్న బిందువుల సమితి వృత్తం. ఆ నిర్ణీత దూరాన్ని వ్యాసార్థం అంటారు."
              },
              "body": {
                "en": "A compass can be used in a supervised classroom activity to draw a circle of a chosen radius.",
                "te": "ఉపాధ్యాయుల పర్యవేక్షణలో కంపాస్‌తో ఎంచుకున్న వ్యాసార్థం గల వృత్తాన్ని గీయవచ్చు."
              }
            }
          ],
          "realLifeExamples": [
            {
              "en": "A compass can be used in a supervised classroom activity to draw a circle of a chosen radius.",
              "te": "ఉపాధ్యాయుల పర్యవేక్షణలో కంపాస్‌తో ఎంచుకున్న వ్యాసార్థం గల వృత్తాన్ని గీయవచ్చు."
            }
          ],
          "activity": {
            "title": {
              "en": "Practice in your notebook",
              "te": "మీ నోటుబుక్‌లో అభ్యాసం చేయండి"
            },
            "adultSupervisionRequired": false,
            "supervisionLabel": "Notebook activity",
            "materials": [
              "Notebook",
              "Pencil",
              "Ruler"
            ],
            "howToIntroduce": {
              "en": "Review the steps and copy the example.",
              "te": "దశలను చదివి ఉదాహరణను రాయండి."
            },
            "childParticipation": {
              "en": "Complete one new example independently.",
              "te": "కొత్త ఉదాహరణను స్వయంగా పూర్తి చేయండి."
            },
            "whatChildLearns": {
              "en": "Recognise a circle's centre and radius.",
              "te": "వృత్త కేంద్రం, వ్యాసార్థాన్ని గుర్తించడం."
            },
            "parentGuidance": {
              "en": "Ask the learner to describe the method.",
              "te": "విధానాన్ని వివరించమని అడగండి."
            }
          },
          "thinkPrompt": {
            "en": "Which step should you check first to avoid a mistake?",
            "te": "తప్పు జరగకుండా ముందుగా ఏ దశను తనిఖీ చేయాలి?"
          },
          "fillBlanks": [
            {
              "id": "c6-mat-practical-geometry-f1",
              "sentence": {
                "en": "The fixed distance from a circle's centre to its edge is the ___.",
                "te": "వృత్త కేంద్రం నుంచి అంచు వరకు ఉన్న నిర్ణీత దూరం ___ ."
              },
              "answer": "radius"
            }
          ],
          "matchPairs": [
            {
              "id": "c6-mat-practical-geometry-m1",
              "left": "Rule",
              "right": "A mathematical instruction"
            },
            {
              "id": "c6-mat-practical-geometry-m2",
              "left": "Example",
              "right": "A use of the rule"
            }
          ],
          "writtenQuestions": [
            {
              "id": "c6-mat-practical-geometry-w1",
              "type": "short",
              "question": {
                "en": "వ్యాసార్థం",
                "te": "What is the radius of a circle?"
              },
              "sampleAnswer": {
                "en": "వృత్త వ్యాసార్థం అంటే ఏమిటి?",
                "te": "The distance from the centre of a circle to any point on its circumference."
              }
            }
          ],
          "quiz": [
            {
              "id": "c6-mat-practical-geometry-q1",
              "question": {
                "en": "Which instrument is used to measure a straight line segment?",
                "te": "రేఖాఖండాన్ని కొలవడానికి ఏ పరికరం ఉపయోగిస్తారు?"
              },
              "options": [
                {
                  "en": "Ruler",
                  "te": "స్కేల్"
                },
                {
                  "en": "Thermometer",
                  "te": "ఉష్ణమాపకం"
                },
                {
                  "en": "Clock",
                  "te": "గడియారం"
                },
                {
                  "en": "Weighing scale",
                  "te": "తూకం కొలిచే త్రాసు"
                }
              ],
              "correctIndex": 0,
              "explanation": {
                "en": "A ruler measures straight lengths.",
                "te": "స్కేల్ నిటారు పొడవులను కొలుస్తుంది."
              }
            }
          ],
          "revisionNotes": [
            {
              "en": "Recognise a circle's centre and radius.",
              "te": "వృత్త కేంద్రం, వ్యాసార్థాన్ని గుర్తించడం."
            },
            {
              "en": "A ruler is used to draw and measure a straight line segment.",
              "te": "నిటారు రేఖాఖండాన్ని గీయడానికి, కొలవడానికి స్కేల్ ఉపయోగిస్తారు."
            }
          ]
        }
      }
    }
  ],
  c8: [
    {
      subjectId: 'c8-bio',
      unitTitle: 'Human Internal Organs & Body Systems',
      unitTitleTe: 'మానవ శరీర అంతర్గత అవయవాలు',
      topic: {
        id: 'c8-bio-organs',
        title: 'Major Internal Organs: Brain, Heart, Lungs, Liver & Kidneys',
        titleTe: 'ప్రధాన అవయవాలు: మెదడు, గుండె, ఊపిరితిత్తులు, కాలేయం, మూత్రపిండాలు',
        durationMinutes: 30,
        contentStatus: 'complete',
        syllabusSource: 'Core Curriculum',
        difficulty: 'Intermediate',
        printableType: 'diagram',
        lesson: {
          objectives: [
            { en: 'Locate the major internal organs and state each organ’s core job.', te: 'మెదడు, గుండె, ఊపిరితిత్తులు, జీర్ణాశయం, మూత్రపిండాల స్థానం మరియు పనిని గుర్తించడం.' },
            { en: 'Connect organs into systems: Nervous, Respiratory, Circulatory, Digestive & Excretory.', te: 'అవయవ వ్యవస్థల సమన్వయాన్ని అర్థం చేసుకోవడం.' },
          ],
          introduction: {
            en: 'Inside our body works a coordinated team of organs 24 hours a day. Even while you sleep, your brain directs dreams, your lungs exchange oxygen, your heart pumps blood, and your kidneys filter wastes.',
            te: 'మన శరీరంలోపల అనేక అవయవాలు 24 గంటలూ కలిసి పనిచేస్తాయి. మనం నిద్రపోతున్నా గుండె కొట్టుకుంటుంది, ఊపిరితిత్తులు ఆక్సిజన్ తీసుకుంటాయి.',
          },
          visual: {
            kind: 'image-human-body',
            caption: {
              en: 'Labelled anatomical reference showing major human internal organs from brain to bladder.',
              te: 'మెదడు నుండి మూత్రాశయం వరకు మానవ శరీరంలోని ప్రధాన అంతర్గత అవయవాల చిత్రం.',
            },
            labels: ['Brain', 'Lungs', 'Heart', 'Liver', 'Stomach', 'Kidneys', 'Small Intestine', 'Large Intestine'],
          },
          steps: [
            { heading: { en: '1. Control & Breathing (Brain & Lungs)', te: '1. మెదడు & ఊపిరితిత్తులు' }, body: { en: 'The brain sends electrical signals for thinking and movement. Lungs bring fresh oxygen (O₂) into the blood and release carbon dioxide (CO₂).', te: 'మెదడు ఆలోచనలను, కదలికలను నియంత్రిస్తుంది. ఊపిరితిత్తులు ఆక్సిజన్ తీసుకుని CO₂ విడుదల చేస్తాయి.' } },
            { heading: { en: '2. Circulation (Heart)', te: '2. గుండె (రక్త ప్రసరణ)' }, body: { en: 'The muscular heart pumps oxygen-rich blood through arteries to every cell and receives returning blood through veins.', te: 'గుండె రక్తాన్ని శరీరంలోని ప్రతి భాగానికి పంపిస్తుంది.' } },
            { heading: { en: '3. Digestion & Filtering (Stomach, Liver, Intestines & Kidneys)', te: '3. జీర్ణక్రియ & వ్యర్థాల తొలగింపు' }, body: { en: 'Stomach and small intestine digest food and absorb nutrients. The liver aids digestion and cleans toxins, while kidneys filter blood into urine.', te: 'జీర్ణాశయం, చిన్న ప్రేగులు పోషకాలను శోషిస్తాయి. మూత్రపిండాలు రక్తాన్ని శుభ్రపరుస్తాయి.' } },
          ],
          realLifeExamples: [
            { en: 'Your pulse speeds up while running because muscles need more oxygen-rich blood.', te: 'పరిగెత్తేటప్పుడు కండరాలకు ఎక్కువ ఆక్సిజన్ అవసరం కావడంతో గుండె వేగం పెరుగుతుంది.' },
          ],
          activity: {
            title: { en: 'Resting vs Post-Jump Pulse Check', te: 'నాడి వేగం (Pulse) గమనించండి' },
            adultSupervisionRequired: false,
            supervisionLabel: 'Safe self-observation',
            materials: ['Stopwatch / clock'],
            howToIntroduce: { en: 'Count heartbeat pulses on your wrist gently for 15 seconds while sitting, then multiply by 4.', te: 'కూర్చున్నప్పుడు 15 సెకన్ల పాటు నాడిని లెక్కించి 4తో గుణించండి.' },
            childParticipation: { en: 'Do 15 gentle jumping jacks and count again to compare beats per minute.', te: '15 జంపింగ్ జాక్స్ చేసి మళ్లీ నాడిని కొలిచి తేడాను చూడండి.' },
            whatChildLearns: { en: 'How heart and lungs respond together to increased activity.', te: 'వ్యాయామం చేసినప్పుడు గుండె, ఊపిరితిత్తులు ఎలా కలిసి పనిచేస్తాయో తెలుస్తారు.' },
            parentGuidance: { en: 'Keep exercises gentle and rest if feeling tired.', te: 'తేలికపాటి వ్యాయామమే చేయించండి.' },
          },
          thinkPrompt: { en: 'Why does the rib cage protect both the heart and lungs together?', te: 'పక్కటెముకల గూడు గుండె మరియు ఊపిరితిత్తులను ఎందుకు రక్షిస్తుంది?' },
          fillBlanks: [
            { id: 'c8bf-1', sentence: { en: 'The ___ filter wastes from our blood to produce urine.', te: 'రక్తం నుండి వ్యర్థాలను వడపోసే అవయవాలు ___.' }, answer: 'kidneys' },
          ],
          matchPairs: [
            { id: 'c8bm1', left: 'Heart', right: 'Pumps blood' },
            { id: 'c8bm2', left: 'Lungs', right: 'Exchange O₂ & CO₂' },
            { id: 'c8bm3', left: 'Stomach', right: 'Breaks down food' },
            { id: 'c8bm4', left: 'Brain', right: 'Controls thoughts & signals' },
          ],
          writtenQuestions: [
            { id: 'c8bw1', type: 'short', question: { en: 'Explain how the small intestine and kidneys serve different jobs.', te: 'చిన్న ప్రేగు మరియు మూత్రపిండాల పనుల మధ్య తేడాను రాయండి.' }, sampleAnswer: { en: 'The small intestine absorbs digested nutrients into blood, while kidneys filter excess water and waste from blood.', te: 'చిన్న ప్రేగు పోషకాలను గ్రహిస్తుంది; మూత్రపిండాలు రక్తం నుండి వ్యర్థాలను వేరు చేస్తాయి.' } },
          ],
          quiz: [
            { id: 'c8bq1', question: { en: 'Which organ absorbs most nutrients from digested food?', te: 'జీర్ణమైన ఆహారం నుండి పోషకాలను ఎక్కువగా గ్రహించే అవయవం?' }, options: [{ en: 'Small Intestine', te: 'చిన్న ప్రేగు' }, { en: 'Heart', te: 'గుండె' }, { en: 'Lungs', te: 'ఊపిరితిత్తులు' }, { en: 'Brain', te: 'మెదడు' }], correctIndex: 0, explanation: { en: 'Tiny villi inside the small intestine absorb digested nutrients into the bloodstream.', te: 'చిన్న ప్రేగులోని విల్లీలు పోషకాలను రక్తంలోకి గ్రహిస్తాయి.' } },
          ],
          revisionNotes: [
            { en: 'Brain = Control · Lungs = Breathing · Heart = Pumping · Liver = Detox/Bile · Kidneys = Filtering.', te: 'మెదడు=నియంత్రణ · ఊపిరితిత్తులు=శ్వాస · గుండె=రక్త సరఫరా · మూత్రపిండాలు=శుద్ధి.' },
          ],
        },
      },
    },
    {
      subjectId: 'c8-cmp',
      unitTitle: 'Algorithms, Flowcharts & Python Basics',
      unitTitleTe: 'అల్గారిథమ్స్, ఫ్లోచార్ట్‌లు & పైథాన్',
      topic: {
        id: 'c8-cmp-algo',
        title: 'Computational Thinking, Flowcharts & Visual Code Logic',
        titleTe: 'కంప్యూటేషనల్ థింకింగ్, ఫ్లోచార్ట్ & కోడింగ్ తర్కం',
        durationMinutes: 25,
        contentStatus: 'complete',
        syllabusSource: 'Supplementary Enrichment',
        difficulty: 'Intermediate',
        printableType: 'lesson',
        lesson: {
          objectives: [
            { en: 'Write step-by-step algorithms before coding.', te: 'కోడింగ్ ముందు దశలవారీగా అల్గారిథమ్ రాయడం.' },
            { en: 'Recognize Oval (Start/Stop), Rectangle (Process), and Diamond (Decision) flowchart shapes.', te: 'ఫ్లోచార్ట్ ఆకారాల అర్థాలను గుర్తించడం.' },
          ],
          introduction: {
            en: 'A computer cannot guess — it follows exact logical steps! Writing an algorithm and drawing a flowchart lets programmers design error-free solutions in Python, Scratch, or JavaScript.',
            te: 'కంప్యూటర్ ఊహించలేదు — మనం ఇచ్చిన స్పష్టమైన దశలనే అనుసరిస్తుంది. అల్గారిథమ్ మరియు ఫ్లోచార్ట్ కోడింగ్‌ను సులభం చేస్తాయి.',
          },
          visual: {
            kind: 'image-coding',
            caption: {
              en: 'Visual puzzle blocks linked by logic arrows alongside algorithm tiles and a drawn flowchart notebook.',
              te: 'దృశ్య కోడింగ్ బ్లాక్‌లు, అల్గారిథమ్ టైల్స్ మరియు ఫ్లోచార్ట్ నోట్‌బుక్.',
            },
            labels: ['Oval: Start/End', 'Rectangle: Action Step', 'Diamond: Yes/No Decision', 'Arrows: Logic Flow'],
          },
          steps: [
            { heading: { en: '1. Decompose Big Problems', te: '1. పెద్ద సమస్యను చిన్న భాగాలుగా చేయడం' }, body: { en: 'Break a big task (like building a quiz app) into small steps: Input → Check → Score → Display.', te: 'పెద్ద పనిని ఇన్‌పుట్ → పరిశీలన → స్కోర్ → ఫలితం అనే చిన్న దశలుగా విడగొట్టండి.' } },
            { heading: { en: '2. Decisions (IF / ELSE)', te: '2. నిర్ణయాలు (IF / ELSE)' }, body: { en: 'Example Python rule: if score >= 70: print("Mastered!") else: print("Try Again!").', te: 'ఉదా: మార్కులు >= 70 అయితే "పాస్!", లేకపోతే "మళ్లీ ప్రయత్నించండి!"' } },
          ],
          realLifeExamples: [
            { en: 'Automatic traffic lights follow a timed loop + sensor decision algorithm.', te: 'ట్రాఫిక్ సిగ్నల్ లైట్లు లూప్ & టైమర్ అల్గారిథమ్‌పై పనిచేస్తాయి.' },
          ],
          activity: {
            title: { en: 'Flowchart for Crossing a Road Safely', te: 'రోడ్డు దాటే ఫ్లోచార్ట్ గీయండి' },
            adultSupervisionRequired: false,
            supervisionLabel: 'Paper & pencil activity',
            materials: ['Notebook', 'Pencil'],
            howToIntroduce: { en: 'Draw boxes showing: Stop → Look Left & Right → Road Clear? (Diamond) → Cross / Wait.', te: 'ఆగు → ఇరువైపులా చూడు → ఖాళీగా ఉందా? (డైమండ్) → దాటు / ఆగు గీయండి.' },
            childParticipation: { en: 'Trace both Yes and No paths on your flowchart.', te: 'అవును మరియు కాదు అనే రెండు దారులను పరీక్షించండి.' },
            whatChildLearns: { en: 'How real safety decisions map directly to computer IF/ELSE logic.', te: 'రోజువారీ నిర్ణయాలు కంప్యూటర్ కోడ్ లాజిక్‌గా ఎలా మారుతాయో తెలుస్తారు.' },
            parentGuidance: { en: 'Praise clear arrows and neat start/stop ovals.', te: 'స్పష్టమైన బాణపు గుర్తులను ప్రశంసించండి.' },
          },
          thinkPrompt: { en: 'Why does a diamond shape always have at least two arrows leaving it?', te: 'ఫ్లోచార్ట్‌లో డైమండ్ ఆకారం నుండి కనీసం రెండు బాణాలు ఎందుకు బయటికి వస్తాయి?' },
          fillBlanks: [
            { id: 'c8cf-1', sentence: { en: 'A step-by-step recipe to solve a problem is called an ___.', te: 'సమస్యను పరిష్కరించే దశలవారీ పద్ధతిని ___ అంటారు.' }, answer: 'algorithm' },
          ],
          matchPairs: [
            { id: 'c8cm1', left: 'Oval', right: 'Start or Stop' },
            { id: 'c8cm2', left: 'Rectangle', right: 'Process / Calculation' },
            { id: 'c8cm3', left: 'Diamond', right: 'Decision (Yes/No)' },
          ],
          writtenQuestions: [
            { id: 'c8cw1', type: 'short', question: { en: 'Write a 4-step algorithm to find whether a number is even or odd.', te: 'ఒక సంఖ్య సరి సంఖ్యా లేదా బేసి సంఖ్యా కనుగొనే 4 దశల అల్గారిథమ్ రాయండి.' }, sampleAnswer: { en: '1. Start. 2. Read number N. 3. If N % 2 == 0 print Even, else print Odd. 4. Stop.', te: '1. ప్రారంభం. 2. N తీసుకోండి. 3. N % 2 == 0 అయితే సరి, లేకుంటే బేసి. 4. ముగింపు.' } },
          ],
          quiz: [
            { id: 'c8cq1', question: { en: 'Which flowchart symbol asks a Yes/No question?', te: 'అవును/కాదు ప్రశ్నను ఏ ఫ్లోచార్ట్ గుర్తు సూచిస్తుంది?' }, options: [{ en: 'Diamond', te: 'డైమండ్' }, { en: 'Oval', te: 'అండాకారం' }, { en: 'Rectangle', te: 'దీర్ఘచతురస్రం' }, { en: 'Circle', te: 'వృత్తం' }], correctIndex: 0, explanation: { en: 'Decision branches (if/else) use the diamond shape.', te: 'నిర్ణయ శాఖల కోసం డైమండ్ ఆకారం వాడతాము.' } },
          ],
          revisionNotes: [
            { en: 'Algorithm = Text steps; Flowchart = Diagram; Code = Computer language.', te: 'అల్గారిథమ్ = దశలు; ఫ్లోచార్ట్ = చిత్రం; కోడ్ = కంప్యూటర్ భాష.' },
          ],
        },
      },
    },
  ],
  c10: [
    {
      subjectId: 'c10-phy',
      unitTitle: 'Light, Dispersion & Lenses (Board Core)',
      unitTitleTe: 'కాంతి విక్షేపణం, ప్రిజం & కటకాలు',
      topic: {
        id: 'c10-phy-light',
        title: 'Refraction Through a Prism & Dispersion (VIBGYOR)',
        titleTe: 'ప్రిజం ద్వారా కాంతి వక్రీభవనం & విక్షేపణం (VIBGYOR)',
        durationMinutes: 30,
        contentStatus: 'complete',
        syllabusSource: 'Core Curriculum',
        difficulty: 'Advanced',
        printableType: 'diagram',
        lesson: {
          objectives: [
            { en: 'Explain why white light splits into seven colors through a glass prism.', te: 'తెల్లని కాంతి ప్రిజం ద్వారా ఏడు రంగులుగా ఎందుకు విడిపోతుందో వివరించడం.' },
            { en: 'Recall the VIBGYOR order and understand least vs most deviated colors.', te: 'VIBGYOR క్రమాన్ని మరియు అత్యధిక/అత్యల్ప విచలన రంగులను గుర్తుంచుకోవడం.' },
          ],
          introduction: {
            en: 'Sunlight looks white, yet it hides a rainbow! When white light enters a triangular glass prism, each color bends at a slightly different angle — a phenomenon called dispersion.',
            te: 'సూర్యరశ్మి తెల్లగా కనిపించినా అందులో 7 రంగులు దాగి ఉంటాయి. త్రిభుజాకార గాజు ప్రిజం గుండా వెళ్ళినప్పుడు ప్రతి రంగు వేర్వేరు కోణాలలో వంగుతుంది.',
          },
          visual: {
            kind: 'image-light-prism',
            caption: {
              en: 'White light beam entering a glass prism splits cleanly into Violet, Indigo, Blue, Green, Yellow, Orange, and Red.',
              te: 'గాజు ప్రిజం ద్వారా తెల్లని కాంతి ఏడు రంగుల వర్ణపటంగా విడిపోతున్న దృశ్యం.',
            },
            labels: ['Incident White Beam', 'Triangular Glass Prism', 'Refraction Inside Glass', 'VIBGYOR Spectrum', 'Convex Lens'],
          },
          steps: [
            { heading: { en: '1. Refraction (Bending of Light)', te: '1. కాంతి వక్రీభవనం' }, body: { en: 'Light slows down and bends when moving from air into denser glass, then bends again when exiting back into air.', te: 'గాలి నుండి గాజులోకి వెళ్ళేటప్పుడు కాంతి వేగం తగ్గి వంగుతుంది.' } },
            { heading: { en: '2. Red vs Violet Deviation', te: '2. ఎరుపు vs ఊదా రంగు' }, body: { en: 'Red has the longest wavelength, so it bends the LEAST. Violet has the shortest wavelength, so it bends the MOST.', te: 'ఎరుపు తరంగదైర్ఘ్యం ఎక్కువ కాబట్టి తక్కువ వంగుతుంది. ఊదా ఎక్కువ వంగుతుంది.' } },
          ],
          realLifeExamples: [
            { en: 'Rainbows form when millions of rain droplets act like tiny prisms after rainfall.', te: 'వర్షపు చినుకులు చిన్న ప్రిజంల వలె పనిచేసి ఇంద్రధనుస్సును ఏర్పరుస్తాయి.' },
          ],
          activity: {
            title: { en: 'Spectrum Sketch & Wavelength Ranking', te: 'వర్ణపట చిత్రం & రంగుల క్రమం' },
            adultSupervisionRequired: false,
            supervisionLabel: 'Drawing activity only',
            materials: ['Drawing sheet', '7 color pencils'],
            howToIntroduce: { en: 'Draw a triangle prism and color the emerging rays from top Red to bottom Violet.', te: 'ప్రిజం గీసి పై నుండి ఎరుపు, కిందకు ఊదా వరకు 7 రంగులు వేయండి.' },
            childParticipation: { en: 'Label wavelength trend (longest → shortest) along the colors.', te: 'ఎక్కువ నుండి తక్కువ తరంగదైర్ఘ్యం దిశను గుర్తించండి.' },
            whatChildLearns: { en: 'Visual mastery of SSC dispersion exam diagrams.', te: '10వ తరగతి పరీక్షా డయాగ్రామ్‌ను సులభంగా గుర్తుంచుకోవడం.' },
            parentGuidance: { en: 'Never stare directly into bright laser pointers or sunlight through a magnifying lens.', te: 'లెన్స్ ద్వారా ఎప్పుడూ సూర్యుని వైపు చూడకూడదు.' },
          },
          thinkPrompt: { en: 'If you place a second inverted glass prism in front of the rainbow band, what exits?', te: 'ఏడు రంగుల ముందు మరొక తలక్రిందుల ప్రిజం ఉంచితే ఏమి వస్తుంది?' },
          fillBlanks: [
            { id: 'c10lf-1', sentence: { en: 'The color that bends the MOST in a glass prism is ___.', te: 'ప్రిజంలో అత్యధికంగా వంగే రంగు ___.' }, answer: 'violet' },
          ],
          matchPairs: [
            { id: 'c10lm1', left: 'Red light', right: 'Least deviation' },
            { id: 'c10lm2', left: 'Violet light', right: 'Most deviation' },
            { id: 'c10lm3', left: 'Raindrops', right: 'Natural tiny prisms' },
          ],
          writtenQuestions: [
            { id: 'c10lw1', type: 'short', question: { en: 'Define dispersion of light and name one natural example.', te: 'కాంతి విక్షేపణం అంటే ఏమిటి? ఒక సహజ ఉదాహరణ ఇవ్వండి.' }, sampleAnswer: { en: 'Splitting of white light into seven constituent colors is dispersion. Example: rainbow formation.', te: 'తెల్లని కాంతి ఏడు రంగులుగా విడిపోవడాన్ని కాంతి విక్షేపణం అంటారు. ఉదా: ఇంద్రధనుస్సు.' } },
          ],
          quiz: [
            { id: 'c10lq1', question: { en: 'Which color has the longest wavelength in the visible spectrum?', te: 'ఏ రంగుకు అత్యధిక తరంగదైర్ఘ్యం ఉంటుంది?' }, options: [{ en: 'Red', te: 'ఎరుపు' }, { en: 'Violet', te: 'ఊదా' }, { en: 'Blue', te: 'నీలం' }, { en: 'Indigo', te: 'ఇండిగో' }], correctIndex: 0, explanation: { en: 'Red has the longest wavelength (~700 nm) and bends the least.', te: 'ఎరుపు రంగుకు అత్యధిక తరంగదైర్ఘ్యం ఉండి తక్కువగా వంగుతుంది.' } },
          ],
          revisionNotes: [
            { en: 'VIBGYOR order: Violet, Indigo, Blue, Green, Yellow, Orange, Red.', te: 'క్రమం: ఊదా, ఇండిగో, నీలం, ఆకుపచ్చ, పసుపు, నారింజ, ఎరుపు.' },
          ],
          safetyNote: {
            en: 'Never look at the Sun directly or point magnifying lenses at eyes or skin.',
            te: 'భూతద్దం ద్వారా సూర్యుడిని చూడకూడదు.',
          },
        },
      },
    },
    {
      subjectId: 'c10-mat',
      unitTitle: 'Geometry, Pythagoras & 3D Mensuration',
      unitTitleTe: 'జ్యామితి, పైథాగరస్ & 3D క్షేత్రమితి',
      topic: {
        id: 'c10-mat-geo',
        title: 'Right Triangles, Pythagoras Theorem & 3D Solids',
        titleTe: 'లంబకోణ త్రిభుజాలు, పైథాగరస్ & ఘన ఆకారాలు',
        durationMinutes: 30,
        contentStatus: 'complete',
        syllabusSource: 'Core Curriculum',
        difficulty: 'Advanced',
        printableType: 'lesson',
        lesson: {
          objectives: [
            { en: 'Apply Pythagoras theorem (a² + b² = c²) to solve right-triangle lengths.', te: 'లంబకోణ త్రిభుజంలో పైథాగరస్ సిద్ధాంతం (a² + b² = c²) ఉపయోగించడం.' },
            { en: 'Compare volumes of Cube, Cylinder, Cone, and Sphere.', te: 'ఘనం, స్తూపం, శంఖువు, గోళం ఘనపరిమాణాలను పోల్చడం.' },
          ],
          introduction: {
            en: 'From building sturdy bridges to measuring ladder heights, geometry connects algebra directly to real 3D objects around us.',
            te: 'వంతెనలు, భవనాల ఎత్తులు, భూమి కొలతల నుండి 3D వస్తువుల వరకు ప్రతిచోటా జ్యామితి ఉపయోగపడుతుంది.',
          },
          visual: {
            kind: 'image-geometry',
            caption: {
              en: '3D geometric solids (cube, cone, cylinder, sphere, pyramid), fraction disc, protractor, set-square, and compass.',
              te: '3D ఘన ఆకారాలు, భిన్నాల చక్రం, కోణమానిని, సెట్-స్క్వేర్ మరియు వృత్తలేఖిని.',
            },
            labels: ['Cube (a³)', 'Cone (⅓πr²h)', 'Cylinder (πr²h)', 'Sphere (4/3πr³)', 'Pyramid', 'Protractor & Compass'],
          },
          steps: [
            { heading: { en: '1. Pythagoras Theorem', te: '1. పైథాగరస్ సిద్ధాంతం' }, body: { en: 'In any right-angled triangle, Hypotenuse² = Base² + Height². Example: 3² + 4² = 9 + 16 = 25 = 5²!', te: 'కర్ణం² = భూమి² + ఎత్తు². ఉదా: 3² + 4² = 25 = 5².' } },
            { heading: { en: '2. Key 3D Volume Formulas', te: '2. ముఖ్య ఘనపరిమాణ సూత్రాలు' }, body: { en: 'Cylinder = πr²h · Cone = ⅓πr²h (exactly one-third of a cylinder!) · Sphere = (4/3)πr³.', te: 'స్తూపం = πr²h · శంఖువు = ⅓πr²h · గోళం = (4/3)πr³.' } },
          ],
          realLifeExamples: [
            { en: 'A 10m ladder placed 6m away from a wall reaches √(10² − 6²) = √64 = 8m high.', te: '10 మీటర్ల నిచ్చెన గోడ నుండి 6 మీటర్ల దూరంలో ఉంచితే 8 మీటర్ల ఎత్తుకు చేరుతుంది.' },
          ],
          activity: {
            title: { en: 'Find 3 Right-Triangle Triplets', te: 'పైథాగరస్ త్రికాలను కనుగొనండి' },
            adultSupervisionRequired: false,
            supervisionLabel: 'Notebook & ruler',
            materials: ['Grid notebook', 'Ruler', 'Compass'],
            howToIntroduce: { en: 'Draw a 3cm × 4cm right angle and measure the hypotenuse — verify it equals 5cm.', te: '3 సెం.మీ × 4 సెం.మీ లంబకోణం గీసి కర్ణాన్ని కొలవండి (5 సెం.మీ).' },
            childParticipation: { en: 'Check (6, 8, 10) and (5, 12, 13) using a² + b² = c².', te: '(6, 8, 10) మరియు (5, 12, 13) లెక్కలను పరీక్షించండి.' },
            whatChildLearns: { en: 'Visual verification of theorem proofs.', te: 'సిద్ధాంతాన్ని స్వయంగా నిరూపించడం.' },
            parentGuidance: { en: 'Encourage neat ruler alignment on graph squares.', te: 'గ్రాఫ్ పేపర్‌పై చక్కగా గీయమని ప్రోత్సహించండి.' },
          },
          thinkPrompt: { en: 'If a cone and cylinder share the same radius and height, how many cones of sand fill the cylinder?', te: 'ఒకే వ్యాసార్థం, ఎత్తు ఉన్న శంఖువు ఇసుకతో స్తూపాన్ని ఎన్ని సార్లలో నింపవచ్చు?' },
          fillBlanks: [
            { id: 'c10mf-1', sentence: { en: 'A cone holds exactly ___ of the volume of a cylinder with the same base and height.', te: 'శంఖువు ఘనపరిమాణం అదే స్తూపంలో ___ వంతు ఉంటుంది.' }, answer: 'one-third' },
          ],
          matchPairs: [
            { id: 'c10mm1', left: 'Cube Volume', right: 'a³' },
            { id: 'c10mm2', left: 'Cylinder Volume', right: 'πr²h' },
            { id: 'c10mm3', left: 'Pythagorean Triplet', right: '3, 4, 5' },
          ],
          writtenQuestions: [
            { id: 'c10mw1', type: 'short', question: { en: 'Find the hypotenuse of a right triangle with sides 5 cm and 12 cm.', te: '5 సెం.మీ మరియు 12 సెం.మీ భుజాలు గల లంబకోణ త్రిభుజం కర్ణం ఎంత?' }, sampleAnswer: { en: 'c = √(5² + 12²) = √(25 + 144) = √169 = 13 cm.', te: 'c = √(25 + 144) = √169 = 13 సెం.మీ.' } },
          ],
          quiz: [
            { id: 'c10mq1', question: { en: 'In a right triangle with legs 6 cm and 8 cm, what is the hypotenuse?', te: '6 సెం.మీ, 8 సెం.మీ భుజాల లంబకోణ త్రిభుజ కర్ణం?' }, options: [{ en: '10 cm', te: '10 సెం.మీ' }, { en: '12 cm', te: '12 సెం.మీ' }, { en: '14 cm', te: '14 సెం.మీ' }, { en: '9 cm', te: '9 సెం.మీ' }], correctIndex: 0, explanation: { en: '6² + 8² = 36 + 64 = 100 = 10².', te: '36 + 64 = 100 = 10².' } },
          ],
          revisionNotes: [
            { en: 'Remember triplets: (3,4,5), (5,12,13), (6,8,10), (8,15,17).', te: 'ముఖ్య త్రికాలు: (3,4,5), (5,12,13), (6,8,10).' },
          ],
        },
      },
    },
    {
      subjectId: 'c10-soc',
      unitTitle: 'India: Physical Geography & Globe Reading',
      unitTitleTe: 'భారతదేశం: భూస్వరూపాలు & గ్లోబ్ అధ్యయనం',
      topic: {
        id: 'c10-soc-geo',
        title: 'Himalayas, River Plains, Deccan Plateau & Coastal Lines',
        titleTe: 'హిమాలయాలు, నదీ మైదానాలు, దక్కన్ పీఠభూమి & తీర ప్రాంతాలు',
        durationMinutes: 30,
        contentStatus: 'complete',
        syllabusSource: 'Core Curriculum',
        difficulty: 'Advanced',
        printableType: 'diagram',
        lesson: {
          objectives: [
            { en: 'Identify the six major physiographic divisions of India on a globe/map.', te: 'భారతదేశ ప్రధాన భూస్వరూపాలను గుర్తించడం.' },
            { en: 'Explain how latitudes, longitudes, and compass directions locate any city.', te: 'అక్షాంశాలు, రేఖాంశాలు మరియు దిక్కులతో ప్రదేశాలను గుర్తించడం.' },
          ],
          introduction: {
            en: 'India’s geography spans towering snow-capped Himalayas, fertile northern plains, ancient Deccan plateaus, deserts, coastal plains, and lush islands — shaping climate, rivers, and agriculture.',
            te: 'భారతదేశంలో ఎత్తైన హిమాలయాలు, సారవంతమైన మైదానాలు, దక్కన్ పీఠభూమి, ఎడారులు మరియు సుదీర్ఘ తీర ప్రాంతం ఉన్నాయి.',
          },
          visual: {
            kind: 'image-geography',
            caption: {
              en: 'Physical globe showing Asia and the Indian peninsula surrounded by turquoise oceans beside a brass compass and atlas.',
              te: 'భారత ఉపఖండం, సముద్రాలు, దిక్సూచి మరియు అట్లాస్‌తో కూడిన గ్లోబ్ చిత్రం.',
            },
            labels: ['Himalayas (North)', 'Northern Plains', 'Deccan Plateau', 'Arabian Sea (West)', 'Bay of Bengal (East)', 'Compass Directions'],
          },
          steps: [
            { heading: { en: '1. Major Relief Divisions', te: '1. ప్రధాన భూస్వరూపాలు' }, body: { en: 'Himalayas shield India from cold northern winds and feed perennial rivers (Ganga, Brahmaputra). South of them lie fertile alluvial plains and the triangular Deccan Plateau.', te: 'హిమాలయాలు చల్లని గాలులను ఆపి నదులకు నీటిని ఇస్తాయి. దక్షిణాన దక్కన్ పీఠభూమి ఉంది.' } },
            { heading: { en: '2. Surrounding Seas & Rivers', te: '2. సముద్రాలు & నదులు' }, body: { en: 'Arabian Sea to the West, Bay of Bengal to the East, and Indian Ocean to the South. Major peninsular rivers like Godavari and Krishna flow east into the Bay of Bengal.', te: 'పశ్చిమాన అరేబియా సముద్రం, తూర్పున బంగాళాఖాతం, దక్షిణాన హిందూ మహాసముద్రం ఉన్నాయి.' } },
          ],
          realLifeExamples: [
            { en: 'Hyderabad and much of Telangana sit on the mineral-rich Deccan Plateau.', te: 'తెలంగాణ ప్రధానంగా దక్కన్ పీఠభూమి ప్రాంతంలో ఉంది.' },
          ],
          activity: {
            title: { en: 'Compass & Water-Body Locator', te: 'దిక్కులు & సముద్రాల గుర్తింపు' },
            adultSupervisionRequired: false,
            supervisionLabel: 'Atlas/globe observation',
            materials: ['Notebook', 'Color pencils'],
            howToIntroduce: { en: 'Sketch a simple triangle for peninsular India and label N, S, E, W and the 3 oceans/seas.', te: 'భారత దక్షిణ భాగాన్ని గీసి 4 దిక్కులు మరియు 3 సముద్రాలను గుర్తించండి.' },
            childParticipation: { en: 'Trace Godavari and Krishna flowing eastward toward the Bay of Bengal.', te: 'గోదావరి, కృష్ణా నదులు తూర్పున బంగాళాఖాతంలో కలిసే మార్గాన్ని చూపండి.' },
            whatChildLearns: { en: 'Spatial orientation for board map-pointing questions.', te: 'మ్యాప్ పాయింటింగ్ ప్రశ్నలకు పూర్తి అవగాహన.' },
            parentGuidance: { en: 'Use sunrise (East) at home to connect real compass directions.', te: 'సూర్యోదయం (తూర్పు) ద్వారా దిక్కులను చూపించండి.' },
          },
          thinkPrompt: { en: 'Why are the Indo-Gangetic Plains densely populated compared to high mountains?', te: 'పర్వత ప్రాంతాల కంటే నదీ మైదానాలలో జనాభా ఎందుకు ఎక్కువగా ఉంటుంది?' },
          fillBlanks: [
            { id: 'c10sf-1', sentence: { en: 'The ___ lies to the east of peninsular India.', te: 'భారతదేశానికి తూర్పున ఉన్న సముద్రం ___.' }, answer: 'Bay of Bengal' },
          ],
          matchPairs: [
            { id: 'c10sm1', left: 'West of India', right: 'Arabian Sea' },
            { id: 'c10sm2', left: 'East of India', right: 'Bay of Bengal' },
            { id: 'c10sm3', left: 'South of India', right: 'Indian Ocean' },
          ],
          writtenQuestions: [
            { id: 'c10sw1', type: 'short', question: { en: 'Mention two benefits of the Himalayas for India.', te: 'భారతదేశానికి హిమాలయాల వల్ల కలిగే రెండు ప్రయోజనాలు రాయండి.' }, sampleAnswer: { en: 'They block freezing Central Asian winds and act as the source of perennial rivers.', te: 'అవి చల్లని గాలులను ఆపుతాయి మరియు జీవనదులకు జన్మస్థానం.' } },
          ],
          quiz: [
            { id: 'c10sq1', question: { en: 'Into which water body do the Godavari and Krishna rivers drain?', te: 'గోదావరి, కృష్ణా నదులు ఏ సముద్రంలో కలుస్తాయి?' }, options: [{ en: 'Bay of Bengal', te: 'బంగాళాఖాతం' }, { en: 'Arabian Sea', te: 'అరేబియా సముద్రం' }, { en: 'Red Sea', te: 'ఎర్ర సముద్రం' }, { en: 'Dead Sea', te: 'మృత సముద్రం' }], correctIndex: 0, explanation: { en: 'Most Deccan peninsular rivers flow eastward into the Bay of Bengal.', te: 'ఇవి తూర్పుగా ప్రవహించి బంగాళాఖాతంలో కలుస్తాయి.' } },
          ],
          revisionNotes: [
            { en: 'North = Himalayas · Center = Deccan Plateau · East = Bay of Bengal · West = Arabian Sea.', te: 'ఉత్తరం=హిమాలయాలు · మధ్య=దక్కన్ పీఠభూమి · తూర్పు=బంగాళాఖాతం · పశ్చిమం=అరేబియా.' },
          ],
        },
      },
    },
    {
      subjectId: 'c10-eng',
      unitTitle: 'Reading Comprehension & Essay Writing',
      unitTitleTe: 'అవగాహన పఠనం & వ్యాస రచన',
      topic: {
        id: 'c10-eng-comp',
        title: 'PEEL Paragraphs, Active Reading & Formal Letters',
        titleTe: 'పేరా రచన, అవగాహన పఠనం & అధికారిక లేఖలు',
        durationMinutes: 25,
        contentStatus: 'complete',
        syllabusSource: 'Core Curriculum',
        difficulty: 'Advanced',
        printableType: 'worksheet',
        lesson: {
          objectives: [
            { en: 'Organize clear essays using Introduction, Body Paragraphs (PEEL), and Conclusion.', te: 'ఉపోద్ఘాతం, ప్రధాన భాగం, ముగింపుతో చక్కని వ్యాసం రాయడం.' },
            { en: 'Answer unseen reading passages accurately using evidence from the text.', te: 'పఠన పేరాలోని ఆధారాలతో సరైన సమాధానాలు రాయడం.' },
          ],
          introduction: {
            en: 'Great writing feels effortless to read! Whether writing an SSC board essay, speech, or formal letter, organizing ideas clearly earns full marks and builds lifelong confidence.',
            te: 'స్పష్టమైన నిర్మాణంతో రాసిన వ్యాసాలు, లేఖలు చదవడానికి సులభంగా ఉండి పరీక్షలలో పూర్తి మార్కులు తెస్తాయి.',
          },
          visual: {
            kind: 'image-languages',
            caption: {
              en: 'Storybooks, lined writing notebook, and fountain pen representing reading, grammar, and structured writing.',
              te: 'కథల పుస్తకాలు, నోట్‌బుక్ మరియు పెన్ — పఠనం, వ్యాకరణం & రచనా నైపుణ్యాలకు ప్రతీక.',
            },
            labels: ['Read for Main Idea', 'Find Keywords', 'Plan PEEL Paragraph', 'Revise Grammar & Punctuation'],
          },
          steps: [
            { heading: { en: '1. The PEEL Paragraph Formula', te: '1. PEEL పేరా సూత్రం' }, body: { en: 'P = Point (main idea) · E = Evidence (fact/example) · E = Explain (why it matters) · L = Link (connect back).', te: 'P=ముఖ్య అంశం · E=ఉదాహరణ · E=వివరణ · L=ముగింపు అనుసంధానం.' } },
            { heading: { en: '2. Formal Letter Checklist', te: '2. అధికారిక లేఖా క్రమం' }, body: { en: 'Sender Address → Date → Receiver Address → Subject → Salutation → Clear Body → Yours sincerely/faithfully.', te: 'చిరునామా → తేదీ → విషయం → సంబోధన → ప్రధాన విషయం → ముగింపు.' } },
          ],
          realLifeExamples: [
            { en: 'Writing a polite request letter to your school headmaster for a science club or library book.', te: 'పాఠశాల ప్రధానోపాధ్యాయునికి లైబ్రరీ పుస్తకాల కోసం లేఖ రాయడం.' },
          ],
          activity: {
            title: { en: 'Write a 4-Sentence PEEL Paragraph', te: '4 వాక్యాల PEEL పేరా రాయండి' },
            adultSupervisionRequired: false,
            supervisionLabel: 'Writing notebook',
            materials: ['Lined notebook', 'Pen'],
            howToIntroduce: { en: 'Topic: "Why reading 20 minutes a day helps every student." Write one sentence each for P, E, E, L.', te: '"రోజుకు 20 నిమిషాలు పుస్తకం చదవడం ఎందుకు మంచిది?" అనే అంశంపై 4 వాక్యాలు రాయండి.' },
            childParticipation: { en: 'Underline your Point sentence and circle your example.', te: 'ముఖ్య అంశానికి గీత గీసి ఉదాహరణను గుర్తించండి.' },
            whatChildLearns: { en: 'Writing focused, persuasive English paragraphs with clear logic.', te: 'స్పష్టమైన ఇంగ్లీష్ పేరాలు రాయడం.' },
            parentGuidance: { en: 'Check capitalization, full stops, and tense consistency.', te: 'పెద్ద అక్షరాలు, ఫుల్‌స్టాప్ మరియు కాలాలను సరిచూడండి.' },
          },
          thinkPrompt: { en: 'Why is reading the questions BEFORE reading an unseen passage helpful during exams?', te: 'పరీక్షలో పేరా చదివే ముందే ప్రశ్నలు చదవడం ఎందుకు ఉపయోగకరం?' },
          fillBlanks: [
            { id: 'c10ef-1', sentence: { en: 'In the PEEL method, the letter P stands for ___.', te: 'PEEL పద్ధతిలో P అంటే ___.' }, answer: 'Point' },
          ],
          matchPairs: [
            { id: 'c10em1', left: 'P — Point', right: 'Main idea of paragraph' },
            { id: 'c10em2', left: 'E — Evidence', right: 'Fact or real example' },
            { id: 'c10em3', left: 'L — Link', right: 'Connect to next idea' },
          ],
          writtenQuestions: [
            { id: 'c10ew1', type: 'short', question: { en: 'List the three main sections of a standard school essay.', te: 'వ్యాస రచనలోని మూడు ప్రధాన భాగాలను రాయండి.' }, sampleAnswer: { en: '1. Introduction, 2. Body Paragraphs, and 3. Conclusion.', te: '1. ఉపోద్ఘాతం, 2. ప్రధాన భాగం, 3. ముగింపు.' } },
          ],
          quiz: [
            { id: 'c10eq1', question: { en: 'Which part of a formal letter quickly tells the reader what the letter is about?', te: 'అధికారిక లేఖ దేని గురించో త్వరగా తెలిపే భాగం?' }, options: [{ en: 'Subject line', te: 'విషయం (Subject)' }, { en: 'Pin code', te: 'పిన్‌కోడ్' }, { en: 'Margin', te: 'మార్జిన్' }, { en: 'Date', te: 'తేదీ' }], correctIndex: 0, explanation: { en: 'The Subject line summarizes the letter’s purpose in one short phrase.', te: 'విషయం అనే లైన్ లేఖ ఉద్దేశ్యాన్ని ఒక్క వాక్యంలో చెబుతుంది.' } },
          ],
          revisionNotes: [
            { en: 'Always check Subject-Verb agreement, tense consistency, and punctuation.', te: 'వాక్య నిర్మాణం, కాలాలు మరియు విరామ చిహ్నాలను తప్పకుండా సరిచూడండి.' },
          ],
        },
      },
    },
  ],
};
