import type { AcademyId, BilingualText, VisualKind } from './types.ts';

export interface SubjectDiagramItem {
  id: string;
  titleEn: string;
  titleTe: string;
  kind: VisualKind;
  caption: BilingualText;
  labels?: string[];
  scaleCm?: number;
}

export interface SubjectConceptCard {
  labelEn: string;
  labelTe: string;
  detailEn: string;
  detailTe: string;
}

export interface SubjectVisualPack {
  diagrams: SubjectDiagramItem[];
  keyConcepts: SubjectConceptCard[];
}

export function getSubjectVisualPack(
  subjectName: string,
  levelName: string,
  academyId: AcademyId,
): SubjectVisualPack {
  const s = `${subjectName} ${levelName}`.toLowerCase();

  // --- SCHOOL: TELUGU ---
  if (s.includes('telugu')) {
    return {
      diagrams: [
        {
          id: 'tel-vowels',
          titleEn: 'Interactive Telugu Vowels (అచ్చులు)',
          titleTe: 'తెలుగు అచ్చులు — శబ్దంతో నేర్చుకోండి',
          kind: 'svg-telugu-vowels',
          caption: {
            en: 'Tap any Telugu vowel to hear pronunciation, see short (1 clap) vs long (2 claps) sound, and learn an example word.',
            te: 'ఏ అచ్చుపైనైనా నొక్కి ఉచ్చారణ, హ్రస్వం/దీర్ఘం తేడా మరియు ఉదాహరణ పదం నేర్చుకోండి.',
          },
        },
        {
          id: 'tel-grammar',
          titleEn: 'Parts of Speech Chart (భాషా భాగాలు)',
          titleTe: 'భాషా భాగాలు — నామవాచకం & క్రియ',
          kind: 'svg-grammar-tree',
          caption: {
            en: 'Quick comparison of Naming words (Nouns / నామవాచకాలు) and Action words (Verbs / క్రియలు) with daily examples.',
            te: 'రోజువారీ ఉదాహరణలతో నామవాచకాలు మరియు క్రియల సులభ పోలిక.',
          },
        },
        {
          id: 'tel-books',
          titleEn: 'Reading & Writing Desk',
          titleTe: 'చదవడం & రాయడం అభ్యాసం',
          kind: 'image-languages',
          caption: {
            en: 'Daily reading of poems (పద్యాలు), stories (కథలు), meanings (అర్థాలు), and neat handwriting builds strong language fluency.',
            te: 'ప్రతిరోజూ పద్యాలు, కథలు, అర్థాలు చదివి అందంగా రాయడం వల్ల భాషా నైపుణ్యం పెరుగుతుంది.',
          },
          labels: ['అచ్చులు (Vowels)', 'హల్లులు (Consonants)', 'గుణింతాలు', 'ఒత్తులు', 'వ్యాకరణం'],
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Vowels & Consonants',
          labelTe: 'అచ్చులు & హల్లులు',
          detailEn: '16 Vowels (అ–అః), 36 Consonants (క–ఱ), plus Gunintalu & Vattulu form every Telugu word.',
          detailTe: '16 అచ్చులు, 36 హల్లులు, గుణింతాలు & ఒత్తులతో అన్ని తెలుగు పదాలు ఏర్పడతాయి.',
        },
        {
          labelEn: 'Poems & Morals',
          labelTe: 'పద్యాలు & నీతులు',
          detailEn: 'Memorize poem meaning (భావం), difficult word meanings (ప్రతిపదార్థం), and poet name.',
          detailTe: 'పద్యం, ప్రతిపదార్థం, భావం మరియు కవి పరిచయం చక్కగా గుర్తుంచుకోవాలి.',
        },
        {
          labelEn: 'Core Grammar',
          labelTe: 'ముఖ్య వ్యాకరణం',
          detailEn: 'Master Sandhulu (సంధులు), Samasalu (సమాసాలు), Alankaralu (అలంకారాలు), and Letter writing.',
          detailTe: 'సంధులు, సమాసాలు, అలంకారాలు, పర్యాయపదాలు మరియు లేఖా రచన అభ్యాసం చేయండి.',
        },
      ],
    };
  }

  // --- SCHOOL: HINDI ---
  if (s.includes('hindi')) {
    return {
      diagrams: [
        {
          id: 'hin-varn',
          titleEn: 'Interactive Hindi Varnamala (स्वर)',
          titleTe: 'హిందీ అచ్చులు (స్వర్) — శబ్దంతో',
          kind: 'svg-hindi-varnamala',
          caption: {
            en: 'Tap any Hindi vowel (Swar) to see its pronunciation, example word, and Telugu meaning.',
            te: 'హిందీ అచ్చులను నొక్కి ఉచ్చారణ, హిందీ పదం మరియు తెలుగు అర్థం తెలుసుకోండి.',
          },
        },
        {
          id: 'hin-grammar',
          titleEn: 'Grammar Structure (व्याकरण)',
          titleTe: 'వ్యాకరణం — నామవాచకం & క్రియ',
          kind: 'svg-grammar-tree',
          caption: {
            en: 'Compare संज्ञा (Nouns) and क्रिया (Verbs) side by side with clear Telugu meanings.',
            te: 'సంజ్ఞ (నామవాచకం) మరియు క్రియల మధ్య తేడాను తెలుగు అర్థంతో సులభంగా అర్థం చేసుకోండి.',
          },
        },
        {
          id: 'hin-books',
          titleEn: 'Hindi Literature & Reading Guide',
          titleTe: 'హిందీ కథలు & పద్యాలు',
          kind: 'image-languages',
          caption: {
            en: 'Practice reading stories aloud, writing word meanings (शब्दार्थ), and answering short comprehension questions.',
            te: 'కథలను బిగ్గరగా చదవడం, శబ్దార్థాలు రాయడం మరియు చిన్న ప్రశ్నలకు జవాబులు ప్రాక్టీస్ చేయండి.',
          },
          labels: ['स्वर (Vowels)', 'व्यंजन (Consonants)', 'मात्राएँ', 'संज्ञा & सर्वनाम', 'शब्दार्थ'],
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Swar & Matra',
          labelTe: 'స్వర్ & మాత్రాయేఁ',
          detailEn: 'Learn all 11 Hindi vowels (अ–औ) and their joining matra symbols (ा, ि, ी, ु, ू, े, ै, ो, ौ).',
          detailTe: '11 హిందీ అచ్చులు మరియు వాటి మాత్రా గుర్తులను స్పష్టంగా నేర్చుకోండి.',
        },
        {
          labelEn: 'Word Meanings',
          labelTe: 'శబ్దార్థాలు',
          detailEn: 'Write each difficult Hindi word with its Telugu + English meaning before memorizing answers.',
          detailTe: 'ప్రతి పాఠంలోని కఠిన పదాలకు తెలుగు & ఇంగ్లీష్ అర్థాలు రాసుకోండి.',
        },
        {
          labelEn: 'Grammar Essentials',
          labelTe: 'ముఖ్య వ్యాకరణం',
          detailEn: 'Focus on संज्ञा, सर्वनाम, विशेषण, क्रिया, काल, विलोम शब्द, and पर्यायवाची शब्द.',
          detailTe: 'సంజ్ఞ, సర్వనామం, విశేషణం, క్రియ, విలోమ & పర్యాయవాచీ శబ్దాలు బాగా సాధన చేయండి.',
        },
      ],
    };
  }

  // --- SCHOOL: ENGLISH ---
  if (s.includes('english')) {
    return {
      diagrams: [
        {
          id: 'eng-grammar',
          titleEn: 'Interactive Parts of Speech Chart',
          titleTe: 'ఇంగ్లీష్ వ్యాకరణ పటం (Nouns & Verbs)',
          kind: 'svg-grammar-tree',
          caption: {
            en: 'Visual breakdown of Nouns (persons, places, animals, things) and Verbs (action words) with Telugu meanings.',
            te: 'నామవాచకాలు (Nouns) మరియు క్రియలు (Verbs) తెలుగు అర్థాలతో కూడిన పటం.',
          },
        },
        {
          id: 'eng-alpha',
          titleEn: 'Phonics Sound Cards (Early Reading)',
          titleTe: 'ఫోనిక్స్ శబ్ద కార్డులు',
          kind: 'svg-montessori-alphabet',
          caption: {
            en: 'Tap letter cards to hear phonetic sounds and practice blending simple English words.',
            te: 'అక్షరాలను నొక్కి వాటి ధ్వనులను విని పదాలు చదవడం నేర్చుకోండి.',
          },
        },
        {
          id: 'eng-books',
          titleEn: 'Storybooks, Poems & Writing Studio',
          titleTe: 'కథలు, పద్యాలు & వ్యాస రచన',
          kind: 'image-languages',
          caption: {
            en: 'Follow every lesson through reading comprehension, vocabulary meanings, grammar rules, and creative writing.',
            te: 'ప్రతి పాఠంలో రీడింగ్, కొత్త పదాల అర్థాలు, వ్యాకరణం మరియు రచన సాధన చేయండి.',
          },
          labels: ['Phonics / Reading', 'Vocabulary', 'Grammar Rules', 'Comprehension', 'Letter / Essay'],
        },
      ],
      keyConcepts: [
        {
          labelEn: '8 Parts of Speech',
          labelTe: '8 భాషా భాగాలు',
          detailEn: 'Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, and Interjection.',
          detailTe: 'ప్రతి వాక్యంలో పదాల పాత్రను గుర్తించడానికి 8 భాషా భాగాలు ముఖ్యం.',
        },
        {
          labelEn: 'Tenses Formula',
          labelTe: 'కాలాల సూత్రాలు (Tenses)',
          detailEn: 'Present (V1), Past (V2), and Future (will + V1) with Simple, Continuous, and Perfect forms.',
          detailTe: 'వర్తమాన, భూత మరియు భవిష్యత్ కాలాల వాక్య నిర్మాణాన్ని అర్థం చేసుకోండి.',
        },
        {
          labelEn: 'Reading & Writing',
          labelTe: 'పఠనం & రచన',
          detailEn: 'Underline new words, write simple meanings, and practice diary, letter, and story writing.',
          detailTe: 'కొత్త పదాల అర్థాలు రాసి డైరీ, లేఖ & కథా రచన అభ్యాసం చేయండి.',
        },
      ],
    };
  }

  // --- SCHOOL: MATHEMATICS ---
  if (s.includes('math') || s.includes('number') || s.includes('algebra') || s.includes('geometry')) {
    return {
      diagrams: [
        {
          id: 'math-angles',
          titleEn: 'Interactive Geometry Angles Lab',
          titleTe: 'జ్యామితి కోణాల ప్రయోగశాల',
          kind: 'svg-geometry-angles',
          caption: {
            en: 'Slide from 0° to 180° to see Acute, Right (90°), Obtuse, and Straight angles live with Telugu names.',
            te: 'స్లైడర్‌ను కదిపి అల్పకోణం, లంబకోణం (90°), అధికకోణం & సరళకోణం ప్రత్యక్షంగా చూడండి.',
          },
        },
        {
          id: 'math-frac',
          titleEn: 'Equivalent Fractions Bar Diagram',
          titleTe: 'సమాన భిన్నాల పటం',
          kind: 'svg-fractions',
          caption: {
            en: 'Visual proof that 1/2 = 2/4 = 3/6 = 4/8 by comparing shaded fraction bars side by side.',
            te: '1/2 = 2/4 = 3/6 = 4/8 అని రంగుల భిన్నాల పట్టీలతో సులభంగా అర్థం చేసుకోండి.',
          },
        },
        {
          id: 'math-pv',
          titleEn: 'Place Value Interactive Bundles',
          titleTe: 'స్థాన విలువ (పదులు & ఒకట్లు)',
          kind: 'svg-place-value',
          caption: {
            en: 'Adjust Tens bundles and Ones cubes to build and expand numbers step by step.',
            te: 'పదుల కట్టలు మరియు ఒకట్ల ఘనాలను మార్చి సంఖ్యల స్థాన విలువను నేర్చుకోండి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Number Operations',
          labelTe: 'సంఖ్యా గణితం',
          detailEn: 'BODMAS order: Brackets → Orders → Division → Multiplication → Addition → Subtraction.',
          detailTe: 'లెక్కలు చేసే క్రమం (BODMAS): బ్రాకెట్లు → ఘాతాలు → భాగహారం → గుణకారం → కూడిక → తీసివేత.',
        },
        {
          labelEn: 'Area & Perimeter',
          labelTe: 'వైశాల్యం & చుట్టుకొలత',
          detailEn: 'Rectangle: Area = l×b, Perimeter = 2(l+b). Triangle Area = ½×b×h. Circle Area = πr².',
          detailTe: 'దీర్ఘచతురస్రం, త్రిభుజం మరియు వృత్తం యొక్క వైశాల్యం & చుట్టుకొలత సూత్రాలు.',
        },
        {
          labelEn: 'Algebra & Equations',
          labelTe: 'బీజగణితం',
          detailEn: '(a+b)² = a² + 2ab + b²  |  (a−b)² = a² − 2ab + b²  |  Pythagoras: a² + b² = c².',
          detailTe: 'ముఖ్య బీజగణిత సూత్రాలు మరియు పైథాగరస్ సిద్ధాంతం.',
        },
      ],
    };
  }

  // --- SCHOOL: PHYSICAL SCIENCE / PHYSICS / CHEMISTRY ---
  if (s.includes('physical') || s.includes('physics') || s.includes('chemistry')) {
    return {
      diagrams: [
        {
          id: 'phy-prism',
          titleEn: 'Light Dispersion & Prism Spectrum',
          titleTe: 'కాంతి విక్షేపణం & ప్రిజం వర్ణపటం',
          kind: 'image-light-prism',
          caption: {
            en: 'White light splits into 7 VIBGYOR colors inside a glass prism because each color bends at a different angle.',
            te: 'తెల్లని కాంతి గాజు ప్రిజం గుండా వెళ్ళినప్పుడు 7 రంగులుగా (VIBGYOR) విడిపోతుంది.',
          },
          labels: ['Violet', 'Indigo', 'Blue', 'Green', 'Yellow', 'Orange', 'Red'],
        },
        {
          id: 'phy-circuit',
          titleEn: 'Interactive Series & Parallel Circuit Lab',
          titleTe: 'విద్యుత్ వలయం సిమ్యులేటర్ (శ్రేణి & సమాంతర)',
          kind: 'svg-circuit-sim',
          caption: {
            en: 'Toggle switch, switch between Series & Parallel paths, and disconnect Bulb 1 to observe live current flow.',
            te: 'స్విచ్ ఆన్/ఆఫ్ చేసి, శ్రేణి & సమాంతర వలయాలలో బల్బుల పనితీరును పరీక్షించండి.',
          },
        },
        {
          id: 'phy-angles',
          titleEn: 'Reflection & Incidence Angle Explorer',
          titleTe: 'పరావర్తన కోణాల ప్రయోగం',
          kind: 'svg-geometry-angles',
          caption: {
            en: 'Explore acute, right (90° normal), and obtuse angles used in ray optics and force diagrams.',
            te: 'కాంతి కిరణ పటాలలో ఉపయోగించే కోణాలను ప్రత్యక్షంగా పరిశీలించండి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Motion & Force',
          labelTe: 'చలనం & బలం',
          detailEn: 'Speed = Distance / Time  |  Force = Mass × Acceleration (F = m×a).',
          detailTe: 'వేగం = దూరం / కాలం  |  బలం = ద్రవ్యరాశి × త్వరణం.',
        },
        {
          labelEn: 'Electricity Formula',
          labelTe: 'విద్యుత్ సూత్రం',
          detailEn: "Ohm's Law: V = I × R  |  Power: P = V × I (SI units: Volt, Ampere, Ohm, Watt).",
          detailTe: 'ఓమ్ నియమం: V = I × R  |  శక్తి: P = V × I.',
        },
        {
          labelEn: 'Acids, Bases & Salts',
          labelTe: 'ఆమ్లాలు, క్షారాలు & లవణాలు',
          detailEn: 'pH < 7 is acidic (turns blue litmus red); pH = 7 neutral; pH > 7 basic (red litmus blue).',
          detailTe: 'pH < 7 ఆమ్లం, pH = 7 తటస్థం, pH > 7 క్షారం.',
        },
      ],
    };
  }

  // --- SCHOOL: BIOLOGY / LIFE SCIENCE ---
  if (s.includes('bio') || s.includes('life') || s.includes('health')) {
    return {
      diagrams: [
        {
          id: 'bio-body',
          titleEn: 'Interactive Human Organs Diagram',
          titleTe: 'మానవ అంతర్గత అవయవాల పటం',
          kind: 'svg-human-body',
          caption: {
            en: 'Tap any major organ (Brain, Lungs, Heart, Liver, Stomach, Kidneys) to read its exact job in English & Telugu.',
            te: 'మెదడు, ఊపిరితిత్తులు, గుండె, కాలేయం, జీర్ణాశయం & మూత్రపిండాలపై నొక్కి వాటి విధులు చూడండి.',
          },
        },
        {
          id: 'bio-photo',
          titleEn: 'Photosynthesis Interactive Diagram',
          titleTe: 'కిరణజన్య సంయోగక్రియ పటం',
          kind: 'svg-photosynthesis',
          caption: {
            en: 'Click each stage to see how Sunlight + CO₂ + Water turn into Glucose food and fresh Oxygen (O₂).',
            te: 'సూర్యకాంతి + CO₂ + నీరు కలిసి మొక్కలలో ఆహారం మరియు ఆక్సిజన్ ఎలా తయారవుతాయో చూడండి.',
          },
        },
        {
          id: 'bio-plant',
          titleEn: 'Flowering Plant Cross-Section',
          titleTe: 'పుష్పించే మొక్క భాగాలు',
          kind: 'image-plant',
          caption: {
            en: 'Complete labeled illustration of Root, Stem, Leaf, Flower, and Fruit working together as one plant system.',
            te: 'వేరు, కాండం, ఆకు, పువ్వు మరియు పండు భాగాలతో కూడిన పూర్తి మొక్క చిత్రం.',
          },
          labels: ['Roots (వేర్లు)', 'Stem (కాండం)', 'Leaves (ఆకులు)', 'Flower (పువ్వు)', 'Fruit (పండు)'],
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Cell — Unit of Life',
          labelTe: 'కణం — జీవ ప్రమాణం',
          detailEn: 'Nucleus controls cell; Mitochondria makes ATP energy; Chloroplasts make food in plants.',
          detailTe: 'కేంద్రకం నియంత్రణ కేంద్రం; మైటోకాండ్రియా శక్తి కేంద్రం; క్లోరోప్లాస్ట్ మొక్క ఆహార కేంద్రం.',
        },
        {
          labelEn: 'Photosynthesis Equation',
          labelTe: 'కిరణజన్య సంయోగక్రియ సమీకరణం',
          detailEn: '6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ (Glucose) + 6O₂ ↑.',
          detailTe: 'కార్బన్ డయాక్సైడ్ + నీరు + సూర్యకాంతి → గ్లూకోజ్ + ఆక్సిజన్.',
        },
        {
          labelEn: 'Balanced Nutrition',
          labelTe: 'సమతుల్య పోషణ',
          detailEn: 'Carbohydrates, Proteins, Fats, Vitamins, Minerals, Fiber & clean Water keep organs strong.',
          detailTe: 'పిండిపదార్థాలు, ప్రోటీన్లు, కొవ్వులు, విటమిన్లు, ఖనిజాలు & నీరు మన శరీరానికి అవసరం.',
        },
      ],
    };
  }

  // --- SCHOOL: EVS / GENERAL SCIENCE ---
  if (s.includes('science') || s.includes('evs') || s.includes('environment')) {
    return {
      diagrams: [
        {
          id: 'sci-water',
          titleEn: 'Interactive Water Cycle Diagram',
          titleTe: 'నీటి చక్రం — ఇంటరాక్టివ్ పటం',
          kind: 'svg-water-cycle',
          caption: {
            en: 'Click Evaporation, Condensation, Precipitation, or Collection to learn how rain forms in Telugu & English.',
            te: 'బాష్పీభవనం, ద్రవీభవనం, వర్షపాతం మరియు సేకరణ దశలపై నొక్కి నేర్చుకోండి.',
          },
        },
        {
          id: 'sci-photo',
          titleEn: 'Photosynthesis & Plant Parts Lab',
          titleTe: 'మొక్కలలో ఆహార తయారీ పటం',
          kind: 'svg-photosynthesis',
          caption: {
            en: 'Explore how leaves act as green food factories using sunlight, air, and root water.',
            te: 'సూర్యకాంతి, గాలి మరియు నీటితో ఆకులు ఆహారాన్ని ఎలా తయారు చేస్తాయో చూడండి.',
          },
        },
        {
          id: 'sci-body',
          titleEn: 'Human Body Organs Explorer',
          titleTe: 'మానవ అవయవాల పటం',
          kind: 'svg-human-body',
          caption: {
            en: 'Interactive labeled guide to Brain, Heart, Lungs, Liver, Stomach, and Kidneys.',
            te: 'మెదడు, గుండె, ఊపిరితిత్తులు & జీర్ణాశయం పనులను సులభంగా తెలుసుకోండి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'States of Matter',
          labelTe: 'పదార్థ స్థితులు',
          detailEn: 'Solid (fixed shape), Liquid (flows, takes container shape), Gas (spreads everywhere).',
          detailTe: 'ఘన (నిర్దిష్ట ఆకారం), ద్రవ (ప్రవహిస్తుంది), వాయు స్థితి (అంతటా వ్యాపిస్తుంది).',
        },
        {
          labelEn: 'Water Cycle Steps',
          labelTe: 'నీటి చక్రం దశలు',
          detailEn: 'Heat → Evaporation → Clouds (Condensation) → Rain (Precipitation) → Rivers (Collection).',
          detailTe: 'వేడి → బాష్పీభవనం → మేఘాలు → వర్షం → నదులలో సేకరణ.',
        },
        {
          labelEn: 'Solar System Order',
          labelTe: 'సౌర కుటుంబం గ్రహాలు',
          detailEn: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune orbit our Sun.',
          detailTe: 'బుధుడు, శుక్రుడు, భూమి, కుజుడు, బృహస్పతి, శని, యురేనస్, నెప్ట్యూన్.',
        },
      ],
    };
  }

  // --- SCHOOL: SOCIAL SCIENCE ---
  if (s.includes('social') || s.includes('history') || s.includes('geo') || s.includes('civics') || s.includes('econom')) {
    return {
      diagrams: [
        {
          id: 'soc-india',
          titleEn: 'Interactive India Directions & Regions Map',
          titleTe: 'భారతదేశ దిక్కులు & భౌగోళిక ప్రాంతాలు',
          kind: 'svg-india-directions',
          caption: {
            en: 'Explore North, South, East, West directions and India’s 5 major landforms (Himalayas, Plains, Deccan, Coast, Islands).',
            te: 'ఉత్తరం, దక్షిణం, తూర్పు, పడమర దిక్కులు మరియు భారతదేశ ప్రధాన భూస్వరూపాలను చూడండి.',
          },
        },
        {
          id: 'soc-globe',
          titleEn: 'Earth Globe, Compass & Atlas',
          titleTe: 'భూగోళం, దిక్సూచి & అట్లాస్',
          kind: 'image-geography',
          caption: {
            en: 'Read latitudes, longitudes, continents, oceans, and Indian states using maps and compass directions.',
            te: 'అక్షాంశాలు, రేఖాంశాలు, ఖండాలు, మహాసముద్రాలు & రాష్ట్రాలను అట్లాస్ ద్వారా చదవండి.',
          },
          labels: ['North (ఉత్తరం)', 'South (దక్షిణం)', 'East (తూర్పు)', 'West (పడమర)', 'Equator'],
        },
        {
          id: 'soc-solar',
          titleEn: 'Earth in Our Solar System',
          titleTe: 'సౌర కుటుంబంలో మన భూమి',
          kind: 'image-solar',
          caption: {
            en: 'Understand why Earth’s rotation causes Day & Night and revolution causes Seasons.',
            te: 'భూభ్రమణం వల్ల పగలు–రాత్రి, భూపరిభ్రమణం వల్ల రుతువులు ఏర్పడతాయి.',
          },
          labels: ['Sun', 'Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'],
        },
      ],
      keyConcepts: [
        {
          labelEn: '4 Main Directions',
          labelTe: '4 ప్రధాన దిక్కులు',
          detailEn: 'Top of map = North (N), Bottom = South (S), Right = East (E), Left = West (W).',
          detailTe: 'మ్యాప్ పైభాగం ఉత్తరం, కింద దక్షిణం, కుడివైపు తూర్పు, ఎడమవైపు పడమర.',
        },
        {
          labelEn: '3 Branches of Govt',
          labelTe: 'ప్రభుత్వ 3 అంగాలు',
          detailEn: 'Legislature makes laws, Executive implements laws, Judiciary protects justice & Constitution.',
          detailTe: 'శాసనసభ చట్టాలు చేస్తుంది, కార్యనిర్వాహక వర్గం అమలు చేస్తుంది, న్యాయవ్యవస్థ న్యాయం చేస్తుంది.',
        },
        {
          labelEn: 'Economy Sectors',
          labelTe: 'ఆర్థిక రంగాలు',
          detailEn: 'Primary (Farming), Secondary (Factories/Manufacturing), Tertiary (Schools, Banks, Services).',
          detailTe: 'ప్రాథమిక (వ్యవసాయం), ద్వితీయ (పరిశ్రమలు), తృతీయ (సేవలు).',
        },
      ],
    };
  }

  // --- SCHOOL: COMPUTER / CODING / AI ---
  if (s.includes('computer') || s.includes('coding') || s.includes('ai') || s.includes('artificial')) {
    return {
      diagrams: [
        {
          id: 'comp-parts',
          titleEn: 'Labeled Computer Parts Diagram',
          titleTe: 'కంప్యూటర్ భాగాల పటం',
          kind: 'svg-computer-parts',
          caption: {
            en: 'Input (Keyboard, Mouse) → Processing (CPU Brain) → Output (Monitor, Speakers).',
            te: 'ఇన్‌పుట్ (కీబోర్డ్, మౌస్) → ప్రాసెసింగ్ (CPU) → అవుట్‌పుట్ (మానిటర్, స్పీకర్లు).',
          },
        },
        {
          id: 'comp-code',
          titleEn: 'Interactive Coding Grid Simulator',
          titleTe: 'ఇంటరాక్టివ్ కోడింగ్ గ్రిడ్ గేమ్',
          kind: 'svg-coding-flow',
          caption: {
            en: 'Add Forward / Left / Right blocks and run your algorithm to guide the bot to the Star!',
            te: 'బ్లాక్ కమాండ్లు ఇచ్చి రోబోను స్టార్ దగ్గరకు చేర్చడం ద్వారా అల్గారిథమ్స్ నేర్చుకోండి.',
          },
        },
        {
          id: 'comp-ai',
          titleEn: 'How AI Learns Patterns Demo',
          titleTe: 'AI నమూనాలను ఎలా నేర్చుకుంటుంది?',
          kind: 'svg-ai-patterns',
          caption: {
            en: 'Change color & shape features to see how AI classifies fruits based on training data.',
            te: 'రంగు & ఆకారాన్ని మార్చి AI ఎలా గుర్తిస్తుందో ప్రత్యక్షంగా చూడండి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'IPO Cycle',
          labelTe: 'IPO చక్రం',
          detailEn: 'Every computer works in 3 steps: Input → Process → Output (+ Storage).',
          detailTe: 'ప్రతి కంప్యూటర్ 3 దశల్లో పనిచేస్తుంది: ఇన్‌పుట్ → ప్రాసెస్ → అవుట్‌పుట్.',
        },
        {
          labelEn: 'Algorithms & Loops',
          labelTe: 'అల్గారిథమ్స్ & లూప్స్',
          detailEn: 'An algorithm is a clear step-by-step recipe; loops repeat instructions cleanly.',
          detailTe: 'స్పష్టమైన వరుస దశలను అల్గారిథమ్ అంటారు; లూప్స్ ఒకే పనిని మళ్లీ చేస్తాయి.',
        },
        {
          labelEn: 'Digital Safety',
          labelTe: 'ఆన్‌లైన్ భద్రత',
          detailEn: 'Never share passwords, OTPs, phone numbers, or home addresses with strangers online.',
          detailTe: 'పాస్‌వర్డ్, OTP, ఫోన్ నంబర్ & ఇంటి చిరునామాను అపరిచితులతో పంచుకోవద్దు.',
        },
      ],
    };
  }

  // --- SCHOOL: GENERAL KNOWLEDGE ---
  if (s.includes('general') || s.includes('gk')) {
    return {
      diagrams: [
        {
          id: 'gk-solar',
          titleEn: 'Solar System Planets Order',
          titleTe: 'సౌర కుటుంబం గ్రహాలు',
          kind: 'image-solar',
          caption: {
            en: 'Remember all 8 planets orbiting the Sun plus India’s ISRO Chandrayaan & Aditya space missions.',
            te: 'సూర్యుని చుట్టూ తిరిగే 8 గ్రహాలు & భారత ISRO చంద్రయాన్ అంతరిక్ష యాత్రలు.',
          },
          labels: ['Sun', 'Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'],
        },
        {
          id: 'gk-india',
          titleEn: 'India Directions & Physical Features',
          titleTe: 'భారతదేశ దిక్కులు & భౌగోళిక విశేషాలు',
          kind: 'svg-india-directions',
          caption: {
            en: 'Key GK facts covering Indian geography, mountain peaks, rivers, and cardinal directions.',
            te: 'భారత భౌగోళికం, పర్వతాలు, నదులు మరియు ప్రధాన దిక్కుల ముఖ్య సమాచారం.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'National Symbols',
          labelTe: 'జాతీయ చిహ్నాలు',
          detailEn: 'Animal: Tiger · Bird: Peacock · Flower: Lotus · Tree: Banyan · Song: Vande Mataram.',
          detailTe: 'జంతువు: పులి · పక్షి: నెమలి · పువ్వు: తామర · వృక్షం: మర్రిచెట్టు.',
        },
        {
          labelEn: 'Important Days',
          labelTe: 'ముఖ్య దినోత్సవాలు',
          detailEn: 'Jan 26 Republic Day · Feb 28 Science Day · Aug 15 Independence Day · Sep 5 Teachers Day.',
          detailTe: 'జన 26 గణతంత్ర · ఫిబ్ర 28 సైన్స్ · ఆగ 15 స్వాతంత్ర్య · సెప్టె 5 ఉపాధ్యాయ దినోత్సవం.',
        },
        {
          labelEn: 'World Firsts & Space',
          labelTe: 'అంతరిక్ష & ప్రపంచ జ్ఞానం',
          detailEn: 'Largest ocean: Pacific · Highest peak: Mt. Everest · Chandrayaan-3 landed on Moon South Pole.',
          detailTe: 'పెద్ద మహాసముద్రం: పసిఫిక్ · ఎత్తైన శిఖరం: ఎవరెస్ట్ · చంద్రయాన్-3 దక్షిణ ధ్రువ విజయం.',
        },
      ],
    };
  }

  // --- TECH: DRONE ---
  if (s.includes('drone')) {
    return {
      diagrams: [
        {
          id: 'tech-drone-sim',
          titleEn: 'Interactive Drone Lift Simulator',
          titleTe: 'డ్రోన్ లిఫ్ట్ సిమ్యులేటర్',
          kind: 'svg-drone-sim',
          caption: {
            en: 'Move throttle slider to observe how Lift balances Gravity during Climbing, Hovering, and Descending.',
            te: 'థ్రాటిల్ స్లైడర్ మార్చి లిఫ్ట్ మరియు గురుత్వాకర్షణ సమతుల్యతను చూడండి.',
          },
        },
        {
          id: 'tech-drone-img',
          titleEn: 'Quadcopter Anatomy Cutaway',
          titleTe: 'క్వాడ్‌కాప్టర్ డ్రోన్ భాగాలు',
          kind: 'image-drone',
          caption: {
            en: 'Frame, 4 brushless motors, flight controller, LiPo battery, and camera gimbal working together.',
            te: 'ఫ్రేమ్, 4 మోటార్లు, ఫ్లైట్ కంట్రోలర్, బ్యాటరీ & కెమెరా గింబల్ భాగాలు.',
          },
          labels: ['Frame', 'Motors & Propellers', 'Flight Controller', 'Battery', 'Camera Gimbal'],
        },
      ],
      keyConcepts: [
        {
          labelEn: '4 Flight Forces',
          labelTe: '4 ఎగిరే శక్తులు',
          detailEn: 'Lift (up), Gravity/Weight (down), Thrust (forward), and Drag (air resistance).',
          detailTe: 'లిఫ్ట్ (పైకి), గురుత్వాకర్షణ (కిందకి), థ్రస్ట్ (ముందుకు), డ్రాగ్ (గాలి నిరోధం).',
        },
        {
          labelEn: 'Counter-Rotation',
          labelTe: 'వ్యతిరేక భ్రమణం',
          detailEn: 'Two propellers spin clockwise (CW) and two counter-clockwise (CCW) to stop body spinning.',
          detailTe: 'రెండు రెక్కలు సవ్యదిశలో, రెండు అపసవ్యదిశలో తిరిగి డ్రోన్‌ను స్థిరంగా ఉంచుతాయి.',
        },
        {
          labelEn: 'Safety First',
          labelTe: 'భద్రతా నియమాలు',
          detailEn: 'Always learn in open spaces with adult supervision and never fly near faces, crowds, or wires.',
          detailTe: 'పెద్దల పర్యవేక్షణలో విశాలమైన స్థలంలో మాత్రమే సురక్షితంగా డ్రోన్ అభ్యాసం చేయండి.',
        },
      ],
    };
  }

  // --- TECH: ROBOTICS / ENGINEERING / ELECTRONICS ---
  if (academyId === 'tech') {
    return {
      diagrams: [
        {
          id: 'tech-robot-sim',
          titleEn: 'Interactive Robot Sensor Logic Sim',
          titleTe: 'రోబో సెన్సార్ సిమ్యులేటర్',
          kind: 'svg-robot-anatomy',
          caption: {
            en: 'Slide the obstacle distance to test how Ultrasonic Sensor → Controller → Motors act in real time.',
            te: 'అడ్డంకి దూరాన్ని మార్చి సెన్సార్ → కంట్రోలర్ → మోటార్ పనితీరును చూడండి.',
          },
        },
        {
          id: 'tech-bridge',
          titleEn: 'Engineering Bridge Truss Lab',
          titleTe: 'ఇంజనీరింగ్ ట్రస్ బ్రిడ్జ్ ప్రయోగం',
          kind: 'svg-engineering-bridges',
          caption: {
            en: 'Apply load force to compare why triangle trusses stay rock-solid while squares wobble.',
            te: 'బరువు వేసి త్రిభుజాకార నిర్మాణం ఎందుకు బలంగా ఉంటుందో పరీక్షించండి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Sense → Think → Act',
          labelTe: 'గుర్తించు → ఆలోచించు → చేయు',
          detailEn: 'Sensors read the world, microcontrollers make decisions, and motors/actuators move.',
          detailTe: 'సెన్సార్లు సమాచారాన్ని తీసుకుంటాయి, కంట్రోలర్ ఆలోచిస్తుంది, మోటార్లు కదులుతాయి.',
        },
        {
          labelEn: 'Low-Voltage Safety',
          labelTe: 'తక్కువ వోల్టేజ్ భద్రత',
          detailEn: 'Student labs use safe 3V–9V batteries ONLY — never touch household AC wall sockets.',
          detailTe: 'విద్యార్థులు 3V–9V బ్యాటరీలు మాత్రమే వాడాలి; ఇంట్లో AC సాకెట్లను తాకకూడదు.',
        },
        {
          labelEn: 'Triangle Strength',
          labelTe: 'త్రిభుజ బలం',
          detailEn: 'Triangles distribute forces cleanly across three sides, powering bridges, towers, and frames.',
          detailTe: 'త్రిభుజాకార డిజైన్ వంతెనలు మరియు రోబో ఫ్రేమ్‌లకు అత్యధిక బలాన్ని ఇస్తుంది.',
        },
      ],
    };
  }

  // --- VOCATIONAL ---
  if (academyId === 'vocational') {
    if (s.includes('tailor')) {
      return {
        diagrams: [
          {
            id: 'voc-shirt',
            titleEn: 'Printable Shirt Bodice Block Pattern',
            titleTe: 'షర్ట్ పేపర్ ప్యాటర్న్ (కొలతల పటం)',
            kind: 'svg-tailoring-shirt-pattern',
            scaleCm: 10,
            caption: {
              en: 'Front bodice & sleeve pattern block with 1.5 cm dashed seam allowance and calibration scale bar.',
              te: '1.5 సెం.మీ. సీమ్ అలవెన్స్ మరియు స్కేల్ బార్‌తో కూడిన షర్ట్ పేపర్ ప్యాటర్న్.',
            },
          },
          {
            id: 'voc-collar',
            titleEn: 'Collar, Sleeve & Pocket Reference Chart',
            titleTe: 'కాలర్లు, స్లీవ్స్ & పాకెట్ల పటం',
            kind: 'svg-tailoring-collar-sleeve',
            caption: {
              en: 'Visual shape chart for Shirt Collar, Mandarin, Peter Pan, Set-in Sleeve, Raglan, and Patch Pocket.',
              te: 'వివిధ కాలర్లు, చేతులు మరియు పాకెట్ ఆకారాల చిత్ర పట్టిక.',
            },
          },
        ],
        keyConcepts: [
          {
            labelEn: 'Measure Twice',
            labelTe: 'రెండుసార్లు కొలవడం',
            detailEn: 'Always check Shoulder, Chest, Waist, Sleeve, and Length twice before cutting cloth.',
            detailTe: 'గుడ్డ కత్తిరించే ముందు భుజం, ఛాతీ, నడుము, చేయి పొడవును రెండుసార్లు కొలవండి.',
          },
          {
            labelEn: 'Seam Allowance',
            labelTe: 'సీమ్ అలవెన్స్',
            detailEn: 'Leave 1.5–2 cm extra margin outside cutting lines for strong, neat stitching.',
            detailTe: 'కుట్టు బలంగా ఉండటానికి కటింగ్ లైన్ బయట 1.5–2 సెం.మీ. అదనంగా వదలండి.',
          },
          {
            labelEn: 'Grainline Direction',
            labelTe: 'గ్రెయిన్‌లైన్ దిశ',
            detailEn: 'Align pattern arrow parallel to fabric selvedge so garments hang neatly without twisting.',
            detailTe: 'వస్త్రం వంకర పోకుండా ప్యాటర్న్ బాణం గుర్తును అంచుకు సమాంతరంగా ఉంచండి.',
          },
        ],
      };
    }
    if (s.includes('weld')) {
      return {
        diagrams: [
          {
            id: 'voc-joints',
            titleEn: '5 Basic Welding Joints Chart',
            titleTe: '5 ప్రధాన వెల్డింగ్ జాయింట్లు',
            kind: 'svg-welding-joints',
            caption: {
              en: 'Butt, Lap, Tee, Corner, and Edge joint geometry diagrams used in fabrication blueprints.',
              te: 'బట్, ల్యాప్, టి, కార్నర్ మరియు ఎడ్జ్ జాయింట్ల సాంకేతిక పటాలు.',
            },
          },
          {
            id: 'voc-ppe',
            titleEn: 'Safety Helmet & PPE Reference',
            titleTe: 'వెల్డింగ్ భద్రతా పరికరాలు',
            kind: 'image-welding',
            caption: {
              en: 'Always wear auto-darkening helmet, leather gloves, apron, and safety goggles under trained supervision.',
              te: 'హెల్మెట్, లెదర్ గ్లోవ్స్, ఏప్రాన్ & గ్లాసెస్ లేకుండా ఎప్పుడూ పనిచేయకూడదు.',
            },
            labels: ['Auto-Darkening Helmet', 'Leather Gloves', 'Safety Apron', 'Goggles', 'Steel Joints'],
          },
        ],
        keyConcepts: [
          {
            labelEn: 'Theory Only for Kids',
            labelTe: 'పిల్లలకు సిద్ధాంతం మాత్రమే',
            detailEn: 'Students learn blueprint symbols, metal types, and PPE safety strictly without hot welding equipment.',
            detailTe: 'పిల్లలు కేవలం డ్రాయింగ్ గుర్తులు మరియు భద్రతా నియమాలు మాత్రమే నేర్చుకుంటారు.',
          },
          {
            labelEn: '5 Core Joints',
            labelTe: '5 ముఖ్య జాయింట్లు',
            detailEn: 'Butt (edge-to-edge), Lap (overlap), Tee (90° middle), Corner (L-frame), Edge (parallel).',
            detailTe: 'బట్, ల్యాప్, టి, కార్నర్ మరియు ఎడ్జ్ జాయింట్ల నిర్మాణాన్ని గుర్తుంచుకోండి.',
          },
          {
            labelEn: 'Safety Gear (PPE)',
            labelTe: 'రక్షణ పరికరాలు',
            detailEn: 'UV sparks harm eyes and skin — full helmet, apron, gloves, boots & ventilation are mandatory.',
            detailTe: 'కళ్ళు & చర్మ రక్షణకు పూర్తి హెల్మెట్, ఏప్రాన్, గ్లోవ్స్ మరియు గాలి వెలుతురు తప్పనిసరి.',
          },
        ],
      };
    }
    return {
      diagrams: [
        {
          id: 'voc-plate',
          titleEn: 'Balanced Indian Food Plate Diagram',
          titleTe: 'సమతుల్య ఆహార పళ్లెం పటం',
          kind: 'svg-nutrition-plate',
          caption: {
            en: '1/2 Vegetables & Fruits + 1/4 Whole Grains & Millets + 1/4 Pulses, Dairy & Proteins.',
            te: 'సగం కూరగాయలు/పండ్లు + పావు వంతు ధాన్యాలు + పావు వంతు పప్పు/ప్రోటీన్లు.',
          },
        },
        {
          id: 'voc-bake',
          titleEn: 'Kitchen Science: Fluffy Batter Steps',
          titleTe: 'వంటగది సైన్స్: బేకింగ్ & ఫెర్మెంటేషన్',
          kind: 'svg-baking-science',
          caption: {
            en: 'See how safe mild acid + base reactions release CO₂ bubbles to make idli and cakes fluffy.',
            te: 'CO₂ బుడగలు ఇడ్లీ & కేక్‌లను ఎలా మెత్తగా చేస్తాయో సులభంగా చూడండి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Kitchen Hygiene',
          labelTe: 'వంటగది పరిశుభ్రత',
          detailEn: 'Wash hands for 20s, rinse vegetables cleanly, and keep knives/stoves supervised by adults.',
          detailTe: 'చేతులు 20 సెకన్లు శుభ్రంగా కడుక్కుని, కూరగాయలను కడిగి పెద్దల సహాయంతో వండండి.',
        },
        {
          labelEn: 'Daily Hydration',
          labelTe: 'నీటి ఆరోగ్యం',
          detailEn: 'Drink 6–8 glasses of clean water daily alongside rainbow fruits and leafy greens.',
          detailTe: 'ప్రతిరోజూ 6–8 గ్లాసుల శుభ్రమైన నీరు మరియు ఆకుకూరలు తీసుకోండి.',
        },
        {
          labelEn: 'Practical Safety',
          labelTe: 'గృహ భద్రత',
          detailEn: 'Turn off switches/gas after use and never touch wet electrical plugs.',
          detailTe: 'వాడిన తర్వాత స్విచ్/గ్యాస్ ఆఫ్ చేయండి; తడి చేతులతో ప్లగ్‌లను తాకవద్దు.',
        },
      ],
    };
  }

  // --- EXTRA REAL-WORLD SUBJECTS (School Outside Coaching) ---
  if (s.includes('olympiad') || s.includes('reasoning') || s.includes('chess') || s.includes('memory')) {
    return {
      diagrams: [
        {
          id: 'ext-logic-grid',
          titleEn: 'Logical Sequence & Coding Grid Lab',
          titleTe: 'లాజిక్ & కోడింగ్ గ్రిడ్ ప్రయోగశాల',
          kind: 'svg-coding-flow',
          caption: {
            en: 'Plan forward/left/right steps to train spatial reasoning, visualization, and strategy.',
            te: 'వరుస దిక్కుల ఆలోచనతో లాజికల్ రీజనింగ్ & చెస్ వ్యూహాలను పెంచుకోండి.',
          },
        },
        {
          id: 'ext-logic-dir',
          titleEn: 'Direction Sense Compass (N / S / E / W)',
          titleTe: 'దిక్కుల అవగాహన దిక్సూచి',
          kind: 'svg-india-directions',
          caption: {
            en: 'Master left/right turns and cardinal directions for Olympiad & Sainik/Navodaya reasoning tests.',
            te: 'ఒలింపియాడ్ & నవోదయ పరీక్షల కోసం దిక్కులు & మలుపుల సూత్రాలను నేర్చుకోండి.',
          },
        },
        {
          id: 'ext-logic-ang',
          titleEn: 'Clock & Turn Angles Explorer',
          titleTe: 'గడియారం & మలుపుల కోణాలు',
          kind: 'svg-geometry-angles',
          caption: {
            en: 'Practice 45°, 90° (quarter turn), and 180° (half turn) visually for mirror & direction questions.',
            te: '90° మరియు 180° మలుపులను ప్రత్యక్షంగా పరిశీలించి పజిల్స్ సులభంగా సాధించండి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Spot the Pattern',
          labelTe: 'నమూనాను గుర్తించడం',
          detailEn: 'Check +/− difference, ×/÷ ratio, squares, and alternating pairs on every series puzzle.',
          detailTe: 'ప్రతి సీరీస్‌లో తేడా, గుణకారం, వర్గాలు మరియు జంటల క్రమాన్ని పరిశీలించండి.',
        },
        {
          labelEn: 'Center Control (Chess)',
          labelTe: 'చదరంగం కేంద్ర నియంత్రణ',
          detailEn: 'Develop knights & bishops early, protect your King by castling, and check opponent threats.',
          detailTe: 'ముందుగా గుర్రాలు, శకటాలను బయటకు తెచ్చి రాజును క్యాస్లింగ్ ద్వారా రక్షించండి.',
        },
        {
          labelEn: 'Visual Memory Hacks',
          labelTe: 'జ్ఞాపకశక్తి టెక్నిక్స్',
          detailEn: 'Turn long lists into short stories, acronyms, or colorful mind maps for instant recall.',
          detailTe: 'పొడవైన విషయాలను కథలు లేదా మైండ్ మ్యాప్స్ రూపంలో గుర్తుంచుకోండి.',
        },
      ],
    };
  }

  if (s.includes('financial') || s.includes('money')) {
    return {
      diagrams: [
        {
          id: 'fin-frac',
          titleEn: 'Save / Spend / Share Money Bars',
          titleTe: 'పొదుపు / ఖర్చు / దానం నిష్పత్తి పటం',
          kind: 'svg-fractions',
          caption: {
            en: 'Visualize splitting pocket money into smart parts: Save first, spend wisely on needs, and share kindly.',
            te: 'మీ డబ్బును పొదుపు, అవసరమైన ఖర్చు & దానం భాగాలుగా విభజించడం చూడండి.',
          },
        },
        {
          id: 'fin-pv',
          titleEn: 'Currency Tens & Ones Counter',
          titleTe: 'డబ్బుల లెక్కింపు (పదులు & ఒకట్లు)',
          kind: 'svg-place-value',
          caption: {
            en: 'Practice counting ₹10 notes and ₹1 coins cleanly for shopping bills and correct change.',
            te: '₹10 నోట్లు మరియు ₹1 నాణేలతో బిల్లు & చిల్లర లెక్కింపు సాధన చేయండి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Needs vs Wants',
          labelTe: 'అవసరాలు vs కోరికలు',
          detailEn: 'Buy essentials (food, school books, health) first before spending on extra wants.',
          detailTe: 'అదనపు కోరికల కంటే ముందు ఆహారం, పుస్తకాలు వంటి అవసరాలకు ప్రాధాన్యం ఇవ్వండి.',
        },
        {
          labelEn: 'Simple Interest',
          labelTe: 'సాధారణ వడ్డీ సూత్రం',
          detailEn: 'SI = (Principal × Rate × Time) / 100  — understand how savings grow steadily in banks.',
          detailTe: 'SI = (P × R × T) / 100 — బ్యాంకులో పొదుపు ఎలా పెరుగుతుందో తెలుసుకోండి.',
        },
        {
          labelEn: 'Digital Payment Safety',
          labelTe: 'డిజిటల్ చెల్లింపు భద్రత',
          detailEn: 'Never share UPI PIN, ATM PIN, or OTP codes with anyone on phone or chat.',
          detailTe: 'UPI PIN, ATM PIN మరియు OTPలను ఎవరికీ ఎప్పుడూ చెప్పవద్దు.',
        },
      ],
    };
  }

  if (s.includes('safety') || s.includes('first aid') || s.includes('yoga') || s.includes('sports')) {
    return {
      diagrams: [
        {
          id: 'safe-body',
          titleEn: 'Human Body & Health Explorer',
          titleTe: 'మానవ శరీరం & ఆరోగ్య పటం',
          kind: 'svg-human-body',
          caption: {
            en: 'See how lungs, heart, brain, and muscles stay strong with yoga, outdoor play, and clean water.',
            te: 'యోగా, ఆటలు & మంచి నీటితో ఊపిరితిత్తులు, గుండె & మెదడు ఆరోగ్యంగా ఉంటాయి.',
          },
        },
        {
          id: 'safe-plate',
          titleEn: 'Healthy Sports Nutrition Plate',
          titleTe: 'క్రీడాకారుల ఆరోగ్య ఆహార పళ్లెం',
          kind: 'svg-nutrition-plate',
          caption: {
            en: 'Fuel study & sports with 1/2 fruits & veggies, 1/4 millets/grains, and 1/4 dal & protein.',
            te: 'సగం కూరగాయలు/పండ్లు, పావు ధాన్యాలు, పావు పప్పు/ప్రోటీన్లు బలాన్ని ఇస్తాయి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Emergency Helplines',
          labelTe: 'అత్యవసర నంబర్లు',
          detailEn: '112 All-in-One Emergency · 108 Ambulance · 100 Police · 101 Fire · 1098 Childline.',
          detailTe: '112 అత్యవసరం · 108 అంబులెన్స్ · 100 పోలీస్ · 101 అగ్నిమాపక · 1098 చైల్డ్‌లైన్.',
        },
        {
          labelEn: 'Daily Fitness Habit',
          labelTe: 'రోజువారీ వ్యాయామం',
          detailEn: '30 min outdoor play, calm breathing exercises, good sitting posture & 9–10 hrs sleep.',
          detailTe: '30 నిమిషాల ఆటలు, ప్రాణాయామం, సరైన భంగిమ & 9–10 గంటల మంచి నిద్ర.',
        },
        {
          labelEn: 'Say NO to Danger',
          labelTe: 'వ్యక్తిగత భద్రత',
          detailEn: 'Trust your feelings, stay clear of wet sockets/roads, and tell trusted parents immediately.',
          detailTe: 'ఏదైనా అసౌకర్యంగా అనిపిస్తే వెంటనే తల్లిదండ్రులు లేదా ఉపాధ్యాయులకు చెప్పండి.',
        },
      ],
    };
  }

  if (s.includes('art') || s.includes('calligraphy') || s.includes('music') || s.includes('dance')) {
    return {
      diagrams: [
        {
          id: 'art-shapes',
          titleEn: 'Basic Drawing Shapes & Symmetry Board',
          titleTe: 'డ్రాయింగ్ ప్రాథమిక ఆకారాల బోర్డ్',
          kind: 'svg-montessori-shapes',
          caption: {
            en: 'Every drawing—birds, houses, flowers, rangoli—starts with clean circles, squares, and triangles.',
            te: 'పక్షులు, ఇళ్లు, పువ్వులు & ముగ్గులు అన్నీ వృత్తం, చతురస్రం & త్రిభుజాలతోనే మొదలవుతాయి.',
          },
        },
        {
          id: 'art-angles',
          titleEn: 'Calligraphy Slant & Geometry Guide',
          titleTe: 'అందమైన రాత (కాలిగ్రఫీ) & కోణాల గైడ్',
          kind: 'svg-geometry-angles',
          caption: {
            en: 'Keep letters at one steady angle (75°–90°) and equal spacing for crisp, prize-winning handwriting.',
            te: 'అక్షరాలన్నీ ఒకే కోణంలో మరియు సమాన దూరంలో రాస్తే దస్తూరి అందంగా కనిపిస్తుంది.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: 'Color Wheel Basics',
          labelTe: 'రంగుల కలయిక',
          detailEn: 'Primary: Red, Yellow, Blue. Mix pairs to get Secondary: Orange, Green & Purple.',
          detailTe: 'ఎరుపు + పసుపు = నారింజ · పసుపు + నీలం = ఆకుపచ్చ · ఎరుపు + నీలం = ఊదా.',
        },
        {
          labelEn: 'Sapta Swaras',
          labelTe: 'సప్త స్వరాలు',
          detailEn: 'Sa · Re · Ga · Ma · Pa · Da · Ni form the foundation of Indian classical & folk songs.',
          detailTe: 'స, రి, గ, మ, ప, ద, ని — భారతీయ సంగీతానికి పునాది.',
        },
        {
          labelEn: 'Neat Craft Routine',
          labelTe: 'శుభ్రమైన కళా అభ్యాసం',
          detailEn: 'Sketch lightly with pencil first, outline neatly, and tidy colors & paper scraps after.',
          detailTe: 'ముందుగా తేలికగా పెన్సిల్‌తో గీసి, ఆపై రంగులు వేసి పరిసరాలు శుభ్రం చేయండి.',
        },
      ],
    };
  }

  if (s.includes('moral') || s.includes('speaking') || s.includes('story')) {
    return {
      diagrams: [
        {
          id: 'mor-books',
          titleEn: 'Storytelling, Reading & Expression Studio',
          titleTe: 'కథలు, వక్తృత్వం & విలువల అభ్యాసం',
          kind: 'image-languages',
          caption: {
            en: 'Practice clear voice, eye contact, kind words, and moral lessons from classic stories.',
            te: 'స్పష్టమైన గొంతు, మర్యాద పదాలు & నీతి కథలతో ఆత్మవిశ్వాసాన్ని పెంచుకోండి.',
          },
          labels: ['Posture', 'Smile & Eye Contact', 'Clear Voice', 'Kind Words', 'Moral Ending'],
        },
        {
          id: 'mor-seasons',
          titleEn: 'Life Habits & Seasons Awareness',
          titleTe: 'మంచి అలవాట్లు & ప్రకృతి గౌరవం',
          kind: 'svg-montessori-seasons',
          caption: {
            en: 'Respect nature, care for elders & classmates, and build steady daily habits across every season.',
            te: 'ప్రకృతిని, పెద్దలను, స్నేహితులను గౌరవిస్తూ మంచి అలవాట్లను పెంచుకోండి.',
          },
        },
      ],
      keyConcepts: [
        {
          labelEn: '3 Magic Polite Words',
          labelTe: '3 మర్యాద పదాలు',
          detailEn: 'Please (దయచేసి), Thank You (ధన్యవాదాలు), and Sorry (క్షమించండి) brighten every conversation.',
          detailTe: 'దయచేసి, ధన్యవాదాలు, క్షమించండి — ప్రతి సంభాషణను అందంగా మారుస్తాయి.',
        },
        {
          labelEn: '1-Minute Speech Plan',
          labelTe: '1 నిమిషం ప్రసంగ ఫార్ములా',
          detailEn: 'Greeting + Topic Hook → 3 Clear Points → Warm Thank-You Conclusion.',
          detailTe: 'పలకరింపు + అంశం → 3 ముఖ్య పాయింట్లు → ధన్యవాదాలతో ముగింపు.',
        },
        {
          labelEn: 'Character Strengths',
          labelTe: 'మంచి వ్యక్తిత్వం',
          detailEn: 'Honesty, kindness, punctuality, gratitude, and helping others without expecting praise.',
          detailTe: 'నిజాయితీ, దయ, సమయపాలన, కృతజ్ఞత మరియు నిస్వార్థ సహాయం.',
        },
      ],
    };
  }

  // --- MONTESSORI ---
  return {
    diagrams: [
      {
        id: 'mont-rods',
        titleEn: 'Interactive Montessori Counting Rods',
        titleTe: 'మాంటెస్సోరి కౌంటింగ్ రాడ్స్ (1–10)',
        kind: 'svg-montessori-counting',
        caption: {
          en: 'Tap numbers 1 to 10 to count red-and-blue wooden rod segments slowly with voice cues.',
          te: '1 నుండి 10 వరకు నొక్కి ఎరుపు–నీలం విభాగాలను లెక్కించడం నేర్చుకోండి.',
        },
      },
      {
        id: 'mont-shapes',
        titleEn: 'Interactive Geometric Shapes Board',
        titleTe: 'ఆకారాల బోర్డ్ (వృత్తం, చతురస్రం, త్రిభుజం)',
        kind: 'svg-montessori-shapes',
        caption: {
          en: 'Tap Circle, Square, or Triangle to hear the shape name and match it with real home objects.',
          te: 'ప్రతి ఆకారంపై నొక్కి పేరు విని ఇంట్లోని వస్తువులతో పోల్చి చూడండి.',
        },
      },
      {
        id: 'mont-seasons',
        titleEn: 'Four Seasons Discovery Wheel',
        titleTe: 'నాలుగు రుతువుల చక్రం',
        kind: 'svg-montessori-seasons',
        caption: {
          en: 'Explore Summer, Monsoon, Autumn, and Winter clothes, weather, and foods.',
          te: 'వేసవి, వర్షాకాలం, శరదృతువు & శీతాకాలం విశేషాలను సులభంగా తెలుసుకోండి.',
        },
      },
    ],
    keyConcepts: [
      {
        labelEn: 'Hands-On First',
        labelTe: 'చేతి పని ద్వారా అభ్యాసం',
        detailEn: 'Let toddlers touch, sort, pour, and stack real objects before abstract worksheets.',
        detailTe: 'పుస్తకాల కంటే ముందు వస్తువులను తాకి, అమర్చి, ఆడుతూ నేర్చుకునేలా ప్రోత్సహించండి.',
      },
      {
        labelEn: 'Calm Pace & Order',
        labelTe: 'శాంతమైన క్రమశిక్షణ',
        detailEn: 'Put every tray back in its shelf spot so children build focus and independence.',
        detailTe: 'ప్రతి ఆట తర్వాత ట్రేను తిరిగి దాని స్థానంలో ఉంచడం ద్వారా ఏకాగ్రత పెరుగుతుంది.',
      },
      {
        labelEn: 'Gentle Encouragement',
        labelTe: 'ప్రేమపూర్వక ప్రోత్సాహం',
        detailEn: 'Celebrate effort and curiosity instead of rushing right or wrong answers.',
        detailTe: 'సమాధానం కంటే ప్రయత్నాన్ని మరియు జిజ్ఞాసను ప్రోత్సహించండి.',
      },
    ],
  };
}
