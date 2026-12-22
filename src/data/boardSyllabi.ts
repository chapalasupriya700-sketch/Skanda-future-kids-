export type EducationBoardId = 'AP_SCERT' | 'TS_SCERT';

export interface BoardMeta {
  id: EducationBoardId;
  shortLabel: string;
  name: string;
  nameTe: string;
  badgeColor: string;
  sourceNote: string;
  sourceNoteTe: string;
}

export const EDUCATION_BOARDS: BoardMeta[] = [
  {
    id: 'AP_SCERT',
    shortLabel: 'AP State (SCERT)',
    name: 'Andhra Pradesh State Syllabus — Classes 1–10',
    nameTe: 'ఆంధ్రప్రదేశ్ రాష్ట్ర సిలబస్ — 1 నుండి 10వ తరగతి',
    badgeColor: 'bg-indigo-700 text-white',
    sourceNote: 'AP SCERT learning support for Classes 1–10. Chapter lists and practice material are supplementary; confirm the current textbook edition and official chapter order with the school before use.',
    sourceNoteTe: 'AP SCERT 1–10 తరగతుల అభ్యాస సహాయక సమాచారం. ఇక్కడి పాఠాలు, అభ్యాస పత్రాలు అనుబంధ మెటీరియల్ మాత్రమే; ప్రస్తుత పాఠ్యపుస్తక ఎడిషన్ మరియు పాఠాల క్రమాన్ని పాఠశాలతో నిర్ధారించండి.',
  },
  {
    id: 'TS_SCERT',
    shortLabel: 'TS State (SCERT)',
    name: 'Telangana State Syllabus — Classes 1–10',
    nameTe: 'తెలంగాణ రాష్ట్ర సిలబస్ — 1 నుండి 10వ తరగతి',
    badgeColor: 'bg-emerald-700 text-white',
    sourceNote: 'Telangana SCERT learning support for Classes 1–10. Chapter lists and practice material are supplementary; confirm the current textbook edition and official chapter order with the school before use.',
    sourceNoteTe: 'తెలంగాణ SCERT 1–10 తరగతుల అభ్యాస సహాయక సమాచారం. ఇక్కడి పాఠాలు, అభ్యాస పత్రాలు అనుబంధ మెటీరియల్ మాత్రమే; ప్రస్తుత పాఠ్యపుస్తక ఎడిషన్ మరియు పాఠాల క్రమాన్ని పాఠశాలతో నిర్ధారించండి.',
  },
];

type SubjectKey =
  | 'telugu'
  | 'hindi'
  | 'english'
  | 'math'
  | 'evs'
  | 'physics'
  | 'biology'
  | 'science'
  | 'social'
  | 'gk'
  | 'computer';

export interface BoardUnit {
  en: string;
  te: string;
  group?: string;
}

export interface BoardSubjectGuide {
  textbook: string;
  textbookTe: string;
  units: BoardUnit[];
}

function detectSubjectKey(subjectName: string): SubjectKey {
  const n = subjectName.toLowerCase();
  if (n.includes('telugu')) return 'telugu';
  if (n.includes('hindi')) return 'hindi';
  if (n.includes('english')) return 'english';
  if (n.includes('math')) return 'math';
  if (n.includes('environmental') || n.includes('evs')) return 'evs';
  if (n.includes('physical') || n.includes('physics')) return 'physics';
  if (n.includes('bio')) return 'biology';
  if (n.includes('science')) return 'science';
  if (n.includes('social')) return 'social';
  if (n.includes('computer') || n.includes('coding')) return 'computer';
  return 'gk';
}

function extractClassNumber(levelName: string): number {
  const m = levelName.match(/\d+/);
  return m ? Math.min(10, Math.max(1, Number(m[0]))) : 1;
}

const u = (en: string, te: string, group?: string): BoardUnit => ({ en, te, group });
const list = (items: string[], group?: string): BoardUnit[] => items.map((en) => u(en, '', group));

// ---- REFERENCE MATHEMATICS CHAPTER LISTS; VERIFY AGAINST CURRENT AP/TS TEXTBOOKS ----
const MATH_ALL: Record<number, BoardUnit[]> = {
  1: list([
    'Finding the Furry Cat! (Pre-number Concepts)',
    'What is Long? What is Round? (Shapes)',
    'Mango Treat (Numbers 1 to 9)',
    'Making 10 (Numbers 10 to 20)',
    'How Many? (Addition & Subtraction Single Digit)',
    'Vegetable Farm (Addition & Subtraction up to 20)',
    "Lina's Family (Measurement)",
    'Fun with Numbers (Numbers 21 to 99)',
    'Utsav (Patterns)',
    'How do I Spend My Day? (Time)',
    'How Many Times? (Multiplication Intro)',
    'How Much Can We Spend? (Money)',
    'So Many Toys (Data Handling)',
  ], 'Joyful Mathematics'),
  2: list([
    'What is Long, What is Round?',
    'Counting in Groups',
    'How Much Can You Carry?',
    'Counting in Tens',
    'Patterns',
    'Footprints',
    'Jugs and Mugs',
    'Tens and Ones',
    'My Funday',
    'Add our Points',
    'Lines and Lines',
    'Give and Take',
    'The Longest Step',
    'Birds Come, Birds Go',
    'How Many Ponytails?',
  ], 'Math-Magic / Joyful Maths'),
  3: list([
    'Where to Look From',
    'Fun with Numbers',
    'Give and Take',
    'Long and Short',
    'Shapes and Designs',
    'Fun with Give and Take',
    'Time Goes On…',
    'Who is Heavier?',
    'How Many Times?',
    'Play with Patterns',
    'Jugs and Mugs',
    'Can we Share?',
    'Smart Charts!',
    'Rupees and Paise',
  ], 'Math-Magic / Maths Mela'),
  4: list([
    'Building with Bricks',
    'Long and Short',
    'A Trip to Bhopal',
    'Tick-Tick-Tick',
    'The Way the World Looks',
    'The Junk Seller',
    'Jugs and Mugs',
    'Carts and Wheels',
    'Halves and Quarters',
    'Play with Patterns',
    'Tables and Shares',
    'How Heavy? How Light?',
    'Fields and Fences',
    'Smart Charts',
  ], 'Math-Magic'),
  5: list([
    'The Fish Tale',
    'Shapes and Angles',
    'How Many Squares?',
    'Parts and Wholes',
    'Does It Look the Same?',
    "Be My Multiple, I'll Be Your Factor",
    'Can You See the Pattern?',
    'Mapping Your Way',
    'Boxes and Sketches',
    'Tenths and Hundredths',
    'Area and Its Boundary',
    'Smart Charts',
    'Ways to Multiply and Divide',
    'How Big? How Heavy?',
  ], 'Math-Magic'),
  6: list([
    'Patterns in Mathematics',
    'Lines and Angles',
    'Number Play',
    'Data Handling and Presentation',
    'Prime Time',
    'Perimeter and Area',
    'Fractions',
    'Playing with Constructions',
    'Symmetry',
    'The Other Side of Zero',
  ], 'Ganita Prakash'),
  7: list([
    'Integers',
    'Fractions and Decimals',
    'Data Handling',
    'Simple Equations',
    'Lines and Angles',
    'The Triangle and its Properties',
    'Comparing Quantities',
    'Algebraic Expressions',
    'Exponents and Powers',
    'Symmetry',
    'Visualising Solid Shapes',
  ], 'Mathematics'),
  8: list([
    'Rational Numbers',
    'Linear Equations in One Variable',
    'Understanding Quadrilaterals',
    'Data Handling',
    'Squares and Square Roots',
    'Cubes and Cube Roots',
    'Comparing Quantities',
    'Algebraic Expressions and Identities',
    'Mensuration',
    'Exponents and Powers',
    'Direct and Inverse Proportions',
    'Factorisation',
    'Introduction to Graphs',
  ], 'Mathematics'),
  9: list([
    'Number Systems',
    'Polynomials',
    'Coordinate Geometry',
    'Linear Equations in Two Variables',
    "Introduction to Euclid's Geometry",
    'Lines and Angles',
    'Triangles',
    'Quadrilaterals',
    'Circles',
    "Heron's Formula",
    'Surface Areas and Volumes',
    'Statistics',
  ], 'Mathematics'),
  10: list([
    'Real Numbers',
    'Polynomials',
    'Pair of Linear Equations in Two Variables',
    'Quadratic Equations',
    'Arithmetic Progressions',
    'Triangles',
    'Coordinate Geometry',
    'Introduction to Trigonometry',
    'Some Applications of Trigonometry',
    'Circles',
    'Areas Related to Circles',
    'Surface Areas and Volumes',
    'Statistics',
    'Probability',
  ], 'Mathematics'),
};

// ---- REFERENCE EVS CHAPTER LISTS; VERIFY AGAINST CURRENT AP/TS TEXTBOOKS ----
const EVS_ALL: Record<number, BoardUnit[]> = {
  1: list([
    'My Body & Clean Habits',
    'My Family and Me',
    'My Home & School',
    'Food We Eat',
    'Water Around Us',
    'Plants & Trees',
    'Animals & Birds',
    'Weather & Four Seasons',
  ], 'Foundational EVS'),
  2: list([
    'Neighborhood & Community Helpers',
    'Healthy Food & Good Manners',
    'Types of Plants & Uses',
    'Domestic & Wild Animals',
    'Houses & Shelter',
    'Transport & Travel',
    'Seasons & Clothes',
    'Air, Water & Clean Earth',
    'Road Safety Rules',
  ], 'Foundational EVS'),
  3: list([
    "Poonam's Day Out",
    'The Plant Fairy',
    "Water O' Water!",
    'Our First School',
    "Chhotu's House",
    'Foods We Eat',
    'Saying without Speaking',
    'Flying High',
    "It's Raining",
    'What Is Cooking',
    'From Here to There',
    'Work We Do',
    'Sharing Our Feelings',
    'The Story of Food',
    'Making Pots',
    'Games We Play',
    'Here Comes a Letter',
    'A House Like This',
    'Our Friends – Animals',
    'Drop by Drop',
    'Families Can Be Different',
    'Left-Right',
    'A Beautiful Cloth',
    'Web of Life',
  ], 'Looking Around / Our Wondrous World'),
  4: list([
    'Going to School',
    'Ear to Ear',
    'A Day with Nandu',
    'The Story of Amrita',
    'Anita and the Honeybees',
    "Omana's Journey",
    'From the Window',
    "Reaching Grandmother's House",
    'Changing Families',
    'Hu Tu Tu, Hu Tu Tu',
    'Valley of Flowers',
    'Changing Times',
    "A River's Tale",
    "Basva's Farm",
    'From Market to Home',
    'A Busy Month',
    'Sharing Our Feelings',
    'Too Much Water, Too Little Water',
    'Abdul in the Garden',
    'Eating Together',
    'Food and Fun',
    'The World in My Home',
    'Pochampally',
    'Home and Abroad',
    'Spicy Riddles',
    'Defence Officer: Wahida',
    'Chuskit Goes to School',
  ], 'Looking Around'),
  5: list([
    'Super Senses',
    "A Snake Charmer's Story",
    'From Tasting to Digesting',
    'Mangoes Round the Year',
    'Seeds and Seeds',
    'Every Drop Counts',
    'Experiments with Water',
    'A Treat for Mosquitoes',
    'Up You Go!',
    'Walls Tell Stories',
    'Sunita in Space',
    'What if it Finishes...?',
    'A Shelter So High',
    'When the Earth Shook!',
    'Blow Hot, Blow Cold',
    'Who will do this Work?',
    'Across the Wall',
    'No Place for Us?',
    "A Seed Tells a Farmer's Story",
    'Whose Forests?',
    'Like Father, Like Daughter',
    'On the Move Again',
  ], 'Looking Around'),
};

// ---- REFERENCE SCIENCE CHAPTER LISTS; VERIFY AGAINST CURRENT AP/TS TEXTBOOKS ----
const SCIENCE_ALL: Record<number, { physics: string[]; biology: string[]; general: string[] }> = {
  6: {
    physics: [
      'The Wonderful World of Science',
      'Exploring Magnets',
      'Measurement of Length and Motion',
      'Materials Around Us',
      'Temperature and its Measurement',
      'Beyond Earth (Solar System & Universe)',
    ],
    biology: [
      'Diversity in the Living World',
      'Mindful Eating: A Path to a Healthy Body',
      'Water in Our Lives (A Journey Through States of Water)',
      'Living Creatures: Exploring Their Characteristics',
      "Nature's Treasures",
    ],
    general: [
      'The Wonderful World of Science',
      'Diversity in the Living World',
      'Mindful Eating: A Path to a Healthy Body',
      'Exploring Magnets',
      'Measurement of Length and Motion',
      'Materials Around Us',
      'Temperature and its Measurement',
      'A Journey Through States of Water',
      'Methods of Separation in Everyday Life',
      'Living Creatures: Exploring Their Characteristics',
      "Nature's Treasures",
      'Beyond Earth',
    ],
  },
  7: {
    physics: [
      'Heat',
      'Acids, Bases and Salts',
      'Physical and Chemical Changes',
      'Motion and Time',
      'Electric Current and its Effects',
      'Light',
    ],
    biology: [
      'Nutrition in Plants',
      'Nutrition in Animals',
      'Respiration in Organisms',
      'Transportation in Animals and Plants',
      'Reproduction in Plants',
      'Forests: Our Lifeline',
      'Wastewater Story',
    ],
    general: [],
  },
  8: {
    physics: [
      'Coal and Petroleum',
      'Combustion and Flame',
      'Force and Pressure',
      'Friction',
      'Sound',
      'Chemical Effects of Electric Current',
      'Some Natural Phenomena',
      'Light',
    ],
    biology: [
      'Crop Production and Management',
      'Microorganisms: Friend and Foe',
      'Conservation of Plants and Animals',
      'Reproduction in Animals',
      'Reaching the Age of Adolescence',
    ],
    general: [],
  },
  9: {
    physics: [
      'Matter in Our Surroundings',
      'Is Matter Around Us Pure?',
      'Atoms and Molecules',
      'Structure of the Atom',
      'Motion',
      'Force and Laws of Motion',
      'Gravitation',
      'Work and Energy',
      'Sound',
    ],
    biology: [
      'The Fundamental Unit of Life (Cell)',
      'Tissues',
      'Improvement in Food Resources',
    ],
    general: [],
  },
  10: {
    physics: [
      'Chemical Reactions and Equations',
      'Acids, Bases and Salts',
      'Metals and Non-metals',
      'Carbon and its Compounds',
      'Periodic Classification of Elements (Legacy/Ref)',
      'Light – Reflection and Refraction',
      'The Human Eye and the Colourful World',
      'Electricity (Ohm’s Law & Circuits)',
      'Magnetic Effects of Electric Current',
      'Sources of Energy (Legacy/Ref)',
    ],
    biology: [
      'Life Processes (Nutrition, Respiration, Transportation, Excretion)',
      'Control and Coordination',
      'How do Organisms Reproduce?',
      'Heredity and Evolution',
      'Our Environment',
      'Management of Natural Resources (Legacy/Ref)',
    ],
    general: [],
  },
};

// ---- REFERENCE SOCIAL SCIENCE CHAPTER LISTS; VERIFY AGAINST CURRENT AP/TS TEXTBOOKS ----
const SOCIAL_ALL: Record<number, BoardUnit[]> = {
  1: list(['My Home, Family & Neighborhood', 'Good Habits & Helpers', 'Festivals & Celebrations'], 'Primary Social'),
  2: list(['Community Helpers & Services', 'Local Places & Safety', 'Transport & National Symbols'], 'Primary Social'),
  3: list(['Early Humans & Settlements', 'Directions, Maps & Landmarks', 'Transport & Communication'], 'Primary Social'),
  4: list(['Landforms, Mountains & Rivers', 'Seasons, Climate & Farming', 'Indian Monuments & Heritage'], 'Primary Social'),
  5: list(['India: States, Capitals & Borders', 'Freedom Struggle & Leaders', 'Local Self-Government & Safety'], 'Primary Social'),
  6: list([
    'Why Social Science?',
    'Oceans and Continents',
    'Landforms and Life',
    'Timeline and Sources of History',
    'India, That Is Bharat',
    'The Beginnings of Indian Civilisation',
    "India's Cultural Roots",
    'Unity in Diversity, or "Many in the One"',
    'Family and Community',
    'Grassroots Democracy – Part 1: Governance',
    'Grassroots Democracy – Part 2: Local Government in Rural Areas',
    'Grassroots Democracy – Part 3: Local Government in Urban Areas',
    'The Value of Work',
    'Economic Activities Around Us',
  ], 'Exploring Society: India and Beyond'),
  7: list([
    'Geographical Diversity of India',
    'Understanding the Weather',
    'Climates of India',
    'New Beginnings: Cities and States',
    'The Rise of Empires',
    'The Age of Reorganisation',
    'The Gupta Era: An Age of Tireless Creativity',
    'How the Land Becomes Sacred',
    'From the Rulers to the Ruled: Types of Governments',
    'The Constitution of India — An Introduction',
    'From Barter to Money',
    'Understanding Markets',
  ], 'Exploring Society: India and Beyond (Part I)'),
  8: [
    ...list([
      'How, When and Where',
      'From Trade to Territory (The Company Establishes Power)',
      'Ruling the Countryside',
      'Tribals, Dikus and the Vision of a Golden Age',
      'When People Rebel (1857 and After)',
      'Civilising the "Native", Educating the Nation',
      'Women, Caste and Reform',
      'The Making of the National Movement: 1870s–1947',
    ], 'History: Our Pasts – III'),
    ...list([
      'Resources',
      'Land, Soil, Water, Natural Vegetation and Wildlife Resources',
      'Mineral and Power Resources',
      'Agriculture',
      'Industries',
      'Human Resources',
    ], 'Geography: Resources & Development'),
    ...list([
      'The Indian Constitution',
      'Understanding Secularism',
      'Why Do We Need a Parliament?',
      'Understanding Laws',
      'Judiciary',
      'Understanding Our Criminal Justice System',
      'Understanding Marginalisation',
      'Confronting Marginalisation',
      'Public Facilities',
      'Law and Social Justice',
    ], 'Civics: Social & Political Life – III'),
  ],
  9: [
    ...list([
      'The French Revolution',
      'Socialism in Europe and the Russian Revolution',
      'Nazism and the Rise of Hitler',
      'Forest Society and Colonialism',
      'Pastoralists in the Modern World',
    ], 'History: India & Contemporary World – I'),
    ...list([
      'India – Size and Location',
      'Physical Features of India',
      'Drainage',
      'Climate',
      'Natural Vegetation and Wildlife',
      'Population',
    ], 'Geography: Contemporary India – I'),
    ...list([
      'What is Democracy? Why Democracy?',
      'Constitutional Design',
      'Electoral Politics',
      'Working of Institutions',
      'Democratic Rights',
    ], 'Civics: Democratic Politics – I'),
    ...list([
      'The Story of Village Palampur',
      'People as Resource',
      'Poverty as a Challenge',
      'Food Security in India',
    ], 'Economics'),
  ],
  10: [
    ...list([
      'The Rise of Nationalism in Europe',
      'Nationalism in India',
      'The Making of a Global World',
      'The Age of Industrialisation',
      'Print Culture and the Modern World',
    ], 'History: India & Contemporary World – II'),
    ...list([
      'Resources and Development',
      'Forest and Wildlife Resources',
      'Water Resources',
      'Agriculture',
      'Minerals and Energy Resources',
      'Manufacturing Industries',
      'Lifelines of National Economy',
    ], 'Geography: Contemporary India – II'),
    ...list([
      'Power Sharing',
      'Federalism',
      'Gender, Religion and Caste',
      'Political Parties',
      'Outcomes of Democracy',
    ], 'Civics: Democratic Politics – II'),
    ...list([
      'Development',
      'Sectors of the Indian Economy',
      'Money and Credit',
      'Globalisation and the Indian Economy',
      'Consumer Rights (Project / Internal)',
    ], 'Economics: Understanding Economic Development'),
  ],
};

// ---- REFERENCE ENGLISH CHAPTER LISTS; VERIFY AGAINST CURRENT AP/TS TEXTBOOKS ----
const ENGLISH_ALL: Record<number, BoardUnit[]> = {
  1: list([
    'Unit 1: Two Little Hands (Poem)',
    'Unit 1: Greetings (Story)',
    'Unit 2: Picture Time',
    'Unit 2: The Cap-Seller and the Monkeys',
    'Unit 2: A Farm',
    'Unit 3: Fun with Pictures',
    'Unit 3: The Food We Eat',
    'Unit 4: The Four Seasons',
    "Unit 4: Anandi's Rainbow",
  ], 'Mridang'),
  2: list([
    'My Bicycle',
    'Picture Reading & Daily Conversation',
    'It is Fun (Poem)',
    'Seeing Without Seeing',
    'Come Back Soon',
    'Between Home and School',
    'This is My Town',
    'A Show of Clouds',
    'My Name & Our Friends',
    'The Crow & The Smart Monkey',
    'Little Drops of Water',
    'We Are All Indians',
  ], 'Mridang'),
  3: list([
    'Fun with Friends',
    'Badal and Moti',
    'Best Friends',
    'Out in the Garden',
    'Talking Toys',
    'Paper Boats',
    'The Big Laddoo',
    'Thank God!',
    "Madhu's Wish",
    'Night',
    'Chanda Mama Counts the Stars',
    'Chandrayaan',
  ], 'Santoor'),
  4: list([
    'Wake Up! / Neha’s Alarm Clock',
    'Noses / The Little Fir Tree',
    "Run! / Nasruddin's Aim",
    'Why? / Alice in Wonderland',
    "Don't be Afraid of the Dark / Helen Keller",
    'Hiawatha / The Scholar’s Mother Tongue',
    "A Watering Rhyme / The Giving Tree",
    'Books / Going to Buy a Book',
    'The Naughty Boy / Pinocchio',
  ], 'Marigold / Santoor'),
  5: list([
    'Ice-cream Man / Wonderful Waste!',
    'Teamwork / Flying Together',
    'My Shadow / Robinson Crusoe',
    'Crying / My Elder Brother',
    'The Lazy Frog / Rip Van Winkle',
    'Class Discussion / The Talkative Barber',
    'Topsy-turvy Land / Gulliver’s Travels',
    "Nobody's Friend / The Little Bully",
    'Sing a Song of People / Malu Bhalu',
    'Who Will be Ningthou?',
  ], 'Marigold'),
  6: [
    ...list([
      "Who Did Patrick's Homework? + A House, A Home",
      'How the Dog Found Himself a New Master! + The Kite',
      "Taro's Reward + Beauty",
      'An Indian-American Woman in Space: Kalpana Chawla + Where Do All the Teachers Go?',
      'A Different Kind of School + The Wonderful Words',
      'Who I Am',
      'Fair Play',
      'A Game of Chance + Vocation',
      'Desert Animals + Whatif',
      'The Banyan Tree',
    ], 'Honeysuckle (Main Reader)'),
    ...list([
      'A Tale of Two Birds',
      'The Friendly Mongoose',
      "The Shepherd's Treasure",
      'Tansen',
      'The Monkey and the Crocodile',
      'The Wonder Called Sleep',
      'A Pact with the Sun',
    ], 'A Pact with the Sun (Supplementary)'),
  ],
  7: [
    ...list([
      'Three Questions + The Squirrel',
      'A Gift of Chappals + The Rebel',
      'Gopal and the Hilsa Fish + The Shed',
      'The Ashes That Made Trees Bloom + Chivvy',
      'Quality + Trees',
      'Expert Detectives + Mystery of the Talking Fan',
      'The Invention of Vita-Wonk + Dad and the Cat & Garden Snake',
      'A Homage to Our Brave Soldiers + Meadow Surprises',
    ], 'Honeycomb (Main Reader)'),
    ...list([
      'The Tiny Teacher',
      'Bringing Up Kari',
      'Golu Grows a Nose',
      'Chandni',
      'The Bear Story',
      'A Tiger in the House',
      'An Alien Hand',
    ], 'An Alien Hand (Supplementary)'),
  ],
  8: [
    ...list([
      'The Best Christmas Present in the World + The Ant and the Cricket',
      'The Tsunami + Geography Lesson',
      'Glimpses of the Past + Macavity: The Mystery Cat',
      "Bepin Choudhury's Lapse of Memory + The Last Bargain",
      'The Summit Within + The School Boy',
      "This is Jody's Fawn + The Duck and the Kangaroo",
      'A Visit to Cambridge',
      'A Short Monsoon Diary + On the Grasshopper and Cricket',
    ], 'Honeydew (Main Reader)'),
    ...list([
      'How the Camel Got His Hump',
      'Children at Work',
      'The Selfish Giant',
      'The Treasure Within',
      'Princess September',
      'The Fight',
      'Jalebis',
      'The Ancient Education System of India',
    ], 'It So Happened (Supplementary)'),
  ],
  9: [
    ...list([
      'The Fun They Had + The Road Not Taken',
      'The Sound of Music + Wind',
      'The Little Girl + Rain on the Roof',
      'A Truly Beautiful Mind + The Lake Isle of Innisfree',
      'The Snake and the Mirror + A Legend of the Northland',
      'My Childhood + No Men Are Foreign',
      'Packing + On Killing a Tree',
      'Reach for the Top + The Snake Trying',
      'The Bond of Love + A Slumber Did My Spirit Seal',
      'Kathmandu',
      'If I Were You',
    ], 'Beehive (Main Reader)'),
    ...list([
      'The Lost Child',
      'The Adventures of Toto',
      'Iswaran the Storyteller',
      'In the Kingdom of Fools',
      'The Happy Prince',
      'The Last Leaf',
      'A House Is Not a Home',
      'The Beggar',
    ], 'Moments (Supplementary)'),
  ],
  10: [
    ...list([
      'A Letter to God',
      'Nelson Mandela: Long Walk to Freedom',
      'Two Stories about Flying',
      'From the Diary of Anne Frank',
      'Glimpses of India',
      'Mijbil the Otter',
      'Madam Rides the Bus',
      'The Sermon at Benares',
      'The Proposal',
    ], 'First Flight — Prose'),
    ...list([
      'Dust of Snow',
      'Fire and Ice',
      'A Tiger in the Zoo',
      'How to Tell Wild Animals',
      'The Ball Poem',
      'Amanda!',
      'The Trees',
      'Fog',
      'The Tale of Custard the Dragon',
      'For Anne Gregory',
    ], 'First Flight — Poems'),
    ...list([
      'A Triumph of Surgery',
      "The Thief's Story",
      'The Midnight Visitor',
      'A Question of Trust',
      'Footprints without Feet',
      'The Making of a Scientist',
      'The Necklace',
      'Bholi',
      'The Book That Saved the Earth',
    ], 'Footprints Without Feet (Supplementary)'),
  ],
};

// ---- REFERENCE HINDI CHAPTER LISTS; VERIFY AGAINST CURRENT AP/TS TEXTBOOKS ----
const HINDI_ALL: Record<number, BoardUnit[]> = {
  1: list([
    'मीना का परिवार / चंदा मामा दूर के', 'दादा-दादी', 'रीना का दिन', 'रसोई घर',
    'चुहिया और बिल्ली', 'बंदर और गिलहरी', 'हमारी नाव चली', 'तितली और कली',
    'चार चने', 'भगदड़', 'पतंग', 'फूली रोटी', 'मेला', 'बरखा और मेघा',
    'होली', 'जन्मदिवस पर पेड़ लगाओ', 'हवा', 'कितनी प्यारी है ये दुनिया', 'चाँद का बच्चा',
  ], 'Sarangi (Class 1)'),
  2: list([
    'नीमा की दादी', 'घर', 'माला की चाँदी की पायल', 'माँ', 'थाथू और मैं',
    'चींटा', 'टल्लू जी नटखट दिवाकर', 'तीन दोस्त', 'दुनिया रंग-बिरंगी', 'कौन',
    'बैंगनी मोज', 'तोतिया का सपना', 'तालाब', 'बीज', 'किसान', 'मूली',
    'बरसात और मेंढक', 'शेर और चूहे की दोस्ती', 'आउट', 'छुपन-छुपाई',
    'हाथी साइकिल चला रहा था', 'चार दिशाएँ', 'चंदा मामा', 'गिरे ताल में चंदा मामा',
    'सबसे बड़ा छाता', 'बादल',
  ], 'Sarangi (Class 2)'),
  3: list([
    'सीखो (कविता)', 'चींटी (कविता)', 'कितने पैर?', 'बया हमारी चिड़िया रानी!',
    'आम का पेड़', 'बीरबल की खिचड़ी', 'मित्र को पत्र', 'चतुर गीदड़',
    'प्रकृति पर्व – फूलदेई', 'रस्साकशी', 'एक जादुई पिटारा', 'अपना-अपना काम',
    'पेड़ों की अम्मा थिमक्का', 'किसान की होशियारी', 'भारत', 'चंद्रयान',
    'बोलने वाली मांड', 'हम अनेक किंतु एक',
  ], 'Veena (Class 3)'),
  4: list([
    'मन के भोले-भाले बादल', 'जैसा सवाल वैसा जवाब', 'किरमिच की गेंद', 'पापा जब बच्चे थे',
    'दोस्त की पोशाक', 'नाव बनाओ नाव बनाओ', 'दान का हिसाब', 'कौन?',
    'स्वतंत्रता की ओर', 'थप्प रोटी थप्प दाल', 'पढ़क्कू की सूझ', 'सुनीता की पहिया कुर्सी',
    'हुदहुद', 'मुफ्त ही मुफ्त',
  ], 'Rimjhim (Class 4)'),
  5: list([
    'राख की रस्सी', 'फसलों के त्योहार', 'खिलौनेवाला', 'नन्हा फनकार',
    'जहाँ चाह वहाँ राह', 'चिट्ठी का सफर', 'डाकिए की कहानी, कंवरसिंह की जुबानी',
    'वे दिन भी क्या दिन थे', 'एक माँ की बेबसी', 'एक दिन की बादशाहत', 'चावल की रोटियाँ',
    'गुरु और चेला', 'स्वामी की दादी', 'बाघ आया उस रात', 'बिशन की दिलेरी',
    'पानी रे पानी', 'छोटी-सी हमारी नदी', 'चुनौती हिमालय की',
  ], 'Rimjhim (Class 5)'),
  6: [
    ...list([
      'वह चिड़िया जो', 'बचपन', 'नादान दोस्त', 'चाँद से थोड़ी सी गप्पें', 'अक्षर का महत्व',
      'पार नज़र के', 'साथी हाथ बढ़ाना', 'ऐसे-ऐसे', 'टिकट एल्बम', 'झाँसी की रानी',
      'जो देखकर भी नहीं देखते', 'संसार पुस्तक है', 'मैं सबसे छोटी होऊँ', 'लोकगीत',
      'नौकर', 'वन के मार्ग में', 'साँस-साँस में बाँस',
    ], 'Vasant (Bhag 1)'),
    ...list([
      'अवधपुरी में राम', 'जंगल और जनकपुर', 'दो वरदान', 'राम का वन-गमन',
      'चित्रकूट में भरत', 'दंडक वन में दस वर्ष', 'सोने का हिरन', 'सीता की खोज',
      'राम और सुग्रीव', 'लंका में हनुमान', 'लंका विजय', 'राम का राज्याभिषेक',
    ], 'Bal Ram Katha (Supplementary)'),
  ],
  7: [
    ...list([
      'हम पंछी उन्मुक्त गगन के', 'दादी माँ', 'हिमालय की बेटियाँ', 'कठपुतली', 'मिठाईवाला',
      'रक्त और हमारा शरीर', 'पापा खो गए', 'शाम एक किसान', 'चिड़िया की बच्ची', 'अपूर्व अनुभव',
      'रहीम के दोहे', 'कंचा', 'एक तिनका', 'खानपान की बदलती तस्वीर', 'नीलकंठ',
      'भोर और बरखा', 'वीर कुँवर सिंह', 'संघर्ष के कारण मैं तुनुकमिजाज हो गया धनराज', 'आश्रम का अनुमानित व्यय', 'विप्लव गायन',
    ], 'Vasant (Bhag 2)'),
    ...list([
      'महाभारत कथा', 'देवव्रत', 'भीष्म-प्रतिज्ञा', 'अंबा और भीष्म', 'विदुर', 'कुंती',
      'भीम', 'कर्ण', 'द्रोणाचार्य', 'लाख का घर', 'पांडवों की रक्षा', 'द्रौपदी-स्वयंवर',
      'इंद्रप्रस्थ', 'जरासंध', 'शकुनि का प्रवेश', 'चौपड़ का खेल और द्रौपदी की व्यथा',
      'पांडव-वनवास', 'अर्जुन का इन्द्रलोक से लौटना', 'अभिमन्यु', 'कृष्ण की शांति-दूती',
      'महाभारत युद्ध (आरंभ)', 'भीष्म और द्रोण का अंत', 'कर्ण वध', 'दुर्योधन का वध', 'युधिष्ठिर की वेदना',
    ], 'Bal Mahabharat Katha (Supplementary)'),
  ],
  8: [
    ...list([
      'ध्वनि', 'लाख की चूड़ियाँ', 'बस की यात्रा', 'दीवानों की हस्ती', 'चिट्ठियों की अनूठी दुनिया',
      'भगवान के डाकिए', 'क्या निराश हुआ जाए', 'यह सबसे कठिन समय नहीं', 'कबीर की साखियाँ', 'कामचोर',
      'जब सिनेमा ने बोलना सीखा', 'सुदामा चरित', 'जहाँ पहिया है', 'अकबरी लोटा', 'सूरदास के पद',
      'पानी की कहानी', 'बाज और साँप', 'टोपी',
    ], 'Vasant (Bhag 3)'),
    ...list([
      'अहमदनगर का किला', 'तलाश', 'सिंधु घाटी सभ्यता', 'युगों का दौर',
      'नयी समस्याएँ', 'अंतिम दौर – एक', 'अंतिम दौर – दो', 'तनाव',
      'दो पृष्ठभूमियाँ – भारतीय और अंग्रेजी',
    ], 'Bharat Ki Khoj (Supplementary)'),
  ],
  9: [
    ...list([
      'दो बैलों की कथा (प्रेमचंद)', 'ल्हासा की ओर', 'उपभोक्तावाद की संस्कृति', 'साँवले सपनों की याद',
      'नाना साहब की पुत्री देवी मैना', 'प्रेमचंद के फटे जूते', 'मेरे बचपन के दिन', 'एक कुत्ता और एक मैना',
    ], 'Kshitij Bhag 1 — गद्य खंड'),
    ...list([
      'साखियाँ एवं सबद (कबीर)', 'वाख (ललद्यद)', 'सवैये (रसखान)', 'कैदी और कोकिला',
      'ग्राम श्री', 'चंद्र गहना से लौटती बेर', 'मेघ आए', 'यमराज की दिशा', 'बच्चे काम पर जा रहे हैं',
    ], 'Kshitij Bhag 1 — काव्य खंड'),
    ...list([
      'इस जल प्रलय में', 'मेरे संग की औरतें', 'रीढ़ की हड्डी',
      'माटी वाली', 'किस तरह आखिरकार मैं हिंदी में आया',
    ], 'Kritika Bhag 1 (Supplementary)'),
  ],
  10: [
    ...list([
      'पद (सूरदास)', 'राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)', 'सवैया और कवित्त (देव)',
      'आत्मकथ्य (जयशंकर प्रसाद)', 'उत्साह और अट नहीं रही है (निराला)',
      'यह दंतुरित मुस्कान और फसल (नागार्जुन)', 'छाया मत छूना', 'कन्यादान', 'संगतकार',
    ], 'Kshitij Bhag 2 — काव्य खंड'),
    ...list([
      'नेताजी का चश्मा', 'बालगोबिन भगत', 'लखनवी अंदाज़', 'मानवीय करुणा की दिव्य चमक',
      'एक कहानी यह भी', 'स्त्री शिक्षा के विरोधी कुतर्कों का खंडन', 'नौबतखाने में इबादत', 'संस्कृति',
    ], 'Kshitij Bhag 2 — गद्य खंड'),
    ...list([
      'माता का अँचल', 'जॉर्ज पंचम की नाक', 'साना-साना हाथ जोड़ि…',
      'एही ठैयाँ झुलनी हेरानी हो रामा!', 'मैं क्यों लिखता हूँ?',
    ], 'Kritika Bhag 2 (Supplementary)'),
  ],
};

// ---- AP/TS TELUGU REFERENCE LESSON LISTS; VERIFY CURRENT EDITION AND ORDER ----
const AP_CLASS10_TELUGU: BoardUnit[] = [
  u('1. Prathyaksha Daivaalu', 'ప్రత్యక్ష దైవాలు', 'అక్షరార్చన (AP SCERT)'),
  u('2. Batuku Gampa', 'బతుకు గంప', 'అక్షరార్చన (AP SCERT)'),
  u('3. Shathaka Maadhuryam', 'శతక మాధుర్యం', 'అక్షరార్చన (AP SCERT)'),
  u('4. Upanyaasa Kala', 'ఉపన్యాస కళ', 'అక్షరార్చన (AP SCERT)'),
  u('5. Jaliyan Wala Bagh', 'జలియన్ వాలా బాగ్', 'అక్షరార్చన (AP SCERT)'),
  u('6. Prakruthi Sandesham', 'ప్రకృతి సందేశం', 'అక్షరార్చన (AP SCERT)'),
  u('7. Chejaarina Baalyam', 'చేజారిన బాల్యం', 'అక్షరార్చన (AP SCERT)'),
  u('8. Jeevani', 'జీవని', 'అక్షరార్చన (AP SCERT)'),
  u('9. Raajadharmam', 'రాజధర్మం', 'అక్షరార్చన (AP SCERT)'),
  u('10. Kanyashulkam', 'కన్యాశుల్కం', 'అక్షరార్చన (AP SCERT)'),
  u('11. Yuddha Vijetha', 'యుద్ధ విజేత', 'అక్షరార్చన (AP SCERT)'),
  u('12. Sookti Sudha', 'సూక్తి సుధ', 'అక్షరార్చన (AP SCERT)'),
  u('Upavachakam: Ramayanam (6 Kandas)', 'రామాయణం — బాల, అయోధ్య, అరణ్య, కిష్కింధ, సుందర, యుద్ధకాండలు', 'ఉపవాచకం'),
];

const TS_CLASS10_TELUGU: BoardUnit[] = [
  u('1. Daanaasheelamu (Poetry)', 'దానశీలము', 'తెలుగు వాచకం (TS SCERT)'),
  u('2. Evari Bhaasha Vaallaku Vinasompu (Prose)', 'ఎవరి భాష వాళ్ళకు వినసొంపు', 'తెలుగు వాచకం (TS SCERT)'),
  u('3. Veera Telangana (Poetry)', 'వీర తెలంగాణ', 'తెలుగు వాచకం (TS SCERT)'),
  u('4. Kottha Baata (Prose)', 'కొత్తబాట', 'తెలుగు వాచకం (TS SCERT)'),
  u('5. Nagarageetham (Poetry)', 'నగరగీతం', 'తెలుగు వాచకం (TS SCERT)'),
  u('6. Bhaagyodhayam (Prose)', 'భాగ్యోదయం', 'తెలుగు వాచకం (TS SCERT)'),
  u('7. Shathaka Madhurima (Poetry)', 'శతక మధురిమ', 'తెలుగు వాచకం (TS SCERT)'),
  u('8. Lakshyasiddhi (Prose)', 'లక్ష్యసిద్ధి', 'తెలుగు వాచకం (TS SCERT)'),
  u('9. Jeevana Bhaashyam (Poetry)', 'జీవనభాష్యం', 'తెలుగు వాచకం (TS SCERT)'),
  u('10. Golkonda Pattanamu (Prose)', 'గోలకొండ పట్టణము', 'తెలుగు వాచకం (TS SCERT)'),
  u('11. Bhiksha (Poetry)', 'భిక్ష', 'తెలుగు వాచకం (TS SCERT)'),
  u('12. Bhoomika (Prose)', 'భూమిక', 'తెలుగు వాచకం (TS SCERT)'),
  u('Upavachakam: Ramayanam (6 Kandas)', 'రామాయణం — బాల, అయోధ్య, అరణ్య, కిష్కింధ, సుందర, యుద్ధకాండలు', 'ఉపవాచకం'),
];

const TELUGU_PRIMARY_AND_HIGH: Record<number, BoardUnit[]> = {
  1: [
    u('Rhymes & Picture Reading', 'బాల గేయాలు & బొమ్మల మాటలు'),
    u('Achulu (అ నుండి అః వరకు)', 'అచ్చులు — అ నుండి అః వరకు'),
    u('Hallulu (క నుండి ఱ వరకు)', 'హల్లులు — క నుండి ఱ వరకు'),
    u('Simple Two & Three Letter Words', 'సరళ పదాలు — రెండు, మూడు అక్షరాల పదాలు'),
    u('Short Moral Stories', 'చిన్న నీతి కథలు'),
  ],
  2: [
    u('Revision of Achulu & Hallulu', 'అచ్చులు, హల్లుల పునఃశ్చరణ'),
    u('Gunintapu Gurtulu', 'గుణింతపు గుర్తులు'),
    u('Full Gunintalu (క–ఱ)', 'గుణింతాలు (క నుండి ఱ వరకు)'),
    u('Words & Sentences with Gunintalu', 'గుణింత పదాలతో వాక్య రచన'),
    u('Festivals, Days & Months', 'పండుగలు, వారాలు & నెలలు'),
  ],
  3: [
    u('Dvitva Aksharalu (Vattulu)', 'ద్విత్వాక్షరాలు & ఒత్తులు'),
    u('Samyukta Aksharalu', 'సంయుక్తాక్షర పదాలు'),
    u('Folk Songs & Village Stories', 'జానపద గేయాలు & కథలు'),
    u('Moral Values & Good Habits', 'నీతి విలువలు & మంచి అలవాట్లు'),
    u('Picture Story & Simple Paragraph', 'చిత్ర కథ & చిన్న పేరా'),
  ],
  4: [
    u('Vemana & Sumathi Sataka Poems', 'వేమన & సుమతి శతక పద్యాలు'),
    u('Jaateeyalu & Saamethalu', 'తెలుగు జాతీయాలు & సామెతలు'),
    u('Bhaasha Bhaagaalu (Parts of Speech)', 'భాషా భాగాలు'),
    u('Biographies of Great Leaders', 'మహనీయుల జీవిత చరిత్రలు'),
    u('Informal Letter & Short Essay', 'వ్యక్తిగత లేఖ & చిన్న వ్యాసం'),
  ],
  5: [
    u('Patriotic & Ethical Poetry', 'దేశభక్తి & నీతి పద్యాలు'),
    u('Prose: Nature, Culture & Service', 'ప్రకృతి, సంస్కృతి & సేవ'),
    u('Kaalalu (Tenses) & Vachanalu', 'కాలాలు & ఏకవచన–బహువచనాలు'),
    u('Synonyms & Antonyms', 'పర్యాయపదాలు & వ్యతిరేక పదాలు'),
    u('Formal Leave Letter & Essay Writing', 'సెలవు లేఖ & వ్యాస రచన'),
  ],
  6: [
    u('Abhinandana & Heritage Poems', 'అభినందన & రాష్ట్ర వైభవ పద్యాలు'),
    u('Sataka Sudha', 'శతక సుధ (నీతి పద్యాలు)'),
    u('Prose: Village, Arts & Equality', 'గ్రామ జీవనం, కళలు & సమానత్వం'),
    u('Sandhi Introduction & Varnamala', 'సంధుల పరిచయం & వర్ణమాల'),
    u('Letters & Comprehension', 'లేఖా రచన & అవగాహన పఠనం'),
  ],
  7: [
    u('Classical & Folk Poetry', 'ప్రాచీన & జానపద పద్యాలు'),
    u('Rivers, Sculptures & Biographies', 'నదులు, శిల్పకళ & జీవన చిత్రాలు'),
    u('Telugu Sandhulu (Atva, Itva, Utva)', 'తెలుగు సంధులు: అత్వ, ఇత్వ, ఉత్వ'),
    u('Samasalu (Dvandva, Dvigu)', 'సమాసాలు: ద్వంద్వ, ద్విగు'),
    u('Essays, Letters & Posters', 'వ్యాసాలు, లేఖలు & పోస్టర్లు'),
  ],
  8: [
    u('Modern & Classical Literature', 'ఆధునిక & ప్రాచీన సాహిత్యం'),
    u('Sataka Ratnalu', 'శతక రత్నాలు'),
    u('Sanskrit Sandhulu (Savarna, Guna, Vriddhi, Yanadesha)', 'సంస్కృత సంధులు'),
    u('Tatpurusha Samasalu & Alankaras', 'తత్పురుష సమాసాలు & అలంకారాలు'),
    u('Editorial Essays & Creative Writing', 'వ్యాస రచన & సృజనాత్మక వ్యక్తీకరణ'),
  ],
  9: [
    u('Pracheena Kavya & Dharma Bodha', 'ప్రాచీన కావ్య ఖండికలు & ధర్మబోధ'),
    u('Modern Prose & Social Awareness', 'ఆధునిక గద్యం & సామాజిక అవగాహన'),
    u('Sandhulu, Samasalu & Chandassu Intro', 'సంధులు, సమాసాలు & ఛందస్సు'),
    u('Alankaras & Kartari/Karmani Vakyalu', 'అలంకారాలు & కర్తరి–కర్మణి వాక్యాలు'),
    u('Formal Letters, Reports & Essays', 'అధికారిక లేఖలు, నివేదికలు & వ్యాసాలు'),
  ],
};

const AP_TELUGU_6_TO_9: Record<number, BoardUnit[]> = {
  6: [
    u('1. Amma Odi (Poetry)', 'అమ్మ ఒడి', 'తెలుగు బాట – 6 (Sem 1)'),
    u('2. Trupti (Prose)', 'తృప్తి', 'తెలుగు బాట – 6 (Sem 1)'),
    u('3. Maakoddee Tella Doratanamu (Poetry)', 'మాకొద్దీ తెల్ల దొరతనము', 'తెలుగు బాట – 6 (Sem 1)'),
    u('4. Samayaspoorti (Prose)', 'సమయస్ఫూర్తి', 'తెలుగు బాట – 6 (Sem 1)'),
    u('5. Mana Mahaneeyulu (Supplementary)', 'మన మహనీయులు', 'ఉపవాచకం (Sem 1)'),
    u('6. Subhaashithaalu (Poetry)', 'సుభాషితాలు', 'తెలుగు బాట – 6 (Sem 1)'),
    u('7. Mamakaaram (Prose)', 'మమకారం', 'తెలుగు బాట – 6 (Sem 2)'),
    u('8. Melukolupu (Poetry)', 'మేలుకొలుపు', 'తెలుగు బాట – 6 (Sem 2)'),
    u('9. Dharma Nirnayam (Prose)', 'ధర్మ నిర్ణయం', 'తెలుగు బాట – 6 (Sem 2)'),
    u('10. Trijata Swapnam (Poetry)', 'త్రిజట స్వప్నం', 'తెలుగు బాట – 6 (Sem 2)'),
    u('11. Doodoo Basavanna (Prose)', 'డూడూ బసవన్న', 'తెలుగు బాట – 6 (Sem 2)'),
    u('12. Entha Manchivaarammaa…! (Supplementary)', 'ఎంత మంచివారమ్మా…!', 'ఉపవాచకం (Sem 2)'),
  ],
  7: [
    u('1. Aksharam (Poetry)', 'అక్షరం', 'తెలుగు బాట – 7 (Sem 1)'),
    u('2. Maayaakambali (Prose)', 'మాయాకంబళి', 'తెలుగు బాట – 7 (Sem 1)'),
    u('3. Chinni Shishuvu (Poetry)', 'చిన్ని శిశువు', 'తెలుగు బాట – 7 (Sem 1)'),
    u('4. Marrichettu (Prose)', 'మర్రిచెట్టు', 'తెలుగు బాట – 7 (Sem 1)'),
    u('5. Padya Parimalam (Poetry)', 'పద్య పరిమళం', 'తెలుగు బాట – 7 (Sem 1)'),
    u('6. Mana Vishishta Utsavaalu (Supplementary)', 'మన విశిష్ట ఉత్సవాలు — సిరిమానోత్సవం, కోటప్పకొండ, రొట్టెల పండుగ, అహోబిలం, లేపాక్షి', 'ఉపవాచకం (Sem 1)'),
    u('7. Kappatalli Pelli (Poetry)', 'కప్పతల్లి పెళ్ళి', 'తెలుగు బాట – 7 (Sem 2)'),
    u('8. Eda (Prose)', 'ఎద', 'తెలుగు బాట – 7 (Sem 2)'),
    u('9. Hithoktulu (Poetry)', 'హితోక్తులు', 'తెలుగు బాట – 7 (Sem 2)'),
    u('10. Priya Mitruniki… (Prose)', 'ప్రియ మిత్రునికి…', 'తెలుగు బాట – 7 (Sem 2)'),
    u('11. Baalachandruni Pratijna (Poetry)', 'బాలచంద్రుని ప్రతిజ్ఞ', 'తెలుగు బాట – 7 (Sem 2)'),
    u('12. Spoorti Pradaatalu (Supplementary)', 'స్ఫూర్తి ప్రదాతలు — డొక్కా సీతమ్మ, గాడిచర్ల, కోడిరామమూర్తి, ఉమర్ అలీషా, బాలు', 'ఉపవాచకం (Sem 2)'),
  ],
  8: [
    u('1. Andhra Vaibhavam (Poetry)', 'ఆంధ్రవైభవం', 'తెలుగు బాట – 8 (Sem 1)'),
    u('2. Maatrubhoomi (Prose)', 'మాతృభూమి', 'తెలుగు బాట – 8 (Sem 1)'),
    u('3. Shataka Saurabham (Poetry)', 'శతక సౌరభం', 'తెలుగు బాట – 8 (Sem 1)'),
    u('4. Naa Yaatra (Prose)', 'నా యాత్ర', 'తెలుగు బాట – 8 (Sem 1)'),
    u('5. Sandesham (Poetry)', 'సందేశం', 'తెలుగు బాట – 8 (Sem 1)'),
    u('6. Payanam (Prose)', 'పయనం', 'తెలుగు బాట – 8 (Sem 1)'),
    u('7. Melimalupu (Prose)', 'మేలిమలుపు', 'తెలుగు బాట – 8 (Sem 2)'),
    u('8. Chirumaalinyam (Poetry)', 'చిరుమాలిన్యం', 'తెలుగు బాట – 8 (Sem 2)'),
    u('9. Naati Chaduvu (Prose)', 'నాటి చదువు', 'తెలుగు బాట – 8 (Sem 2)'),
    u('10. Sama Drushti (Poetry)', 'సమ దృష్టి', 'తెలుగు బాట – 8 (Sem 2)'),
    u('11. Bhuvana Vijayam (Roopakam)', 'భువన విజయం', 'తెలుగు బాట – 8 (Sem 2)'),
    u('12. Aatithyam (Prose)', 'ఆతిథ్యం', 'తెలుగు బాట – 8 (Sem 2)'),
    u('Supplementary: Chaitanyamurtulu & Kalaa Vaarasatvam', 'చైతన్యమూర్తులు & కళా వారసత్వం (భరతనాట్యం, భాంగ్రా, కథాకళి, గుస్సాడి)', 'ఉపవాచకం'),
  ],
  9: [
    u('1. Dharmabodha (Poetry)', 'ధర్మబోధ', 'పద్యభాగం (AP SCERT – 9)'),
    u('2. Chaitanyam (Poetry)', 'చైతన్యం', 'పద్యభాగం (AP SCERT – 9)'),
    u('3. Harivillu (Poetry)', 'హరివిల్లు', 'పద్యభాగం (AP SCERT – 9)'),
    u('4. Aathmakatha (Poetry)', 'ఆత్మకథ', 'పద్యభాగం (AP SCERT – 9)'),
    u('5. Sneham (Poetry)', 'స్నేహం', 'పద్యభాగం (AP SCERT – 9)'),
    u('6. Teerpu (Poetry)', 'తీర్పు', 'పద్యభాగం (AP SCERT – 9)'),
    u('7. Maata Mahima (Poetry)', 'మాట మహిమ', 'పద్యభాగం (AP SCERT – 9)'),
    u('8. Illalaka Gaane (Prose)', 'ఇల్లలకగానే', 'గద్యభాగం (AP SCERT – 9)'),
    u('9. Rangasthalam (Prose)', 'రంగస్థలం', 'గద్యభాగం (AP SCERT – 9)'),
    u('10. Priyamaina Nannaku (Prose)', 'ప్రియమైన నాన్నకు', 'గద్యభాగం (AP SCERT – 9)'),
    u('11. Aashaavadi (Prose)', 'ఆశావాది', 'గద్యభాగం (AP SCERT – 9)'),
    u('12. E Desamegina (Prose)', 'ఏ దేశమేగినా', 'గద్యభాగం (AP SCERT – 9)'),
    u('13. Naa Chaduvu (Prose)', 'నా చదువు', 'గద్యభాగం (AP SCERT – 9)'),
    u('14. Aakupachcha Shokam (Prose)', 'ఆకుపచ్చ శోకం', 'గద్యభాగం (AP SCERT – 9)'),
  ],
};

const TS_TELUGU_6_TO_9: Record<number, BoardUnit[]> = {
  6: [
    u('1. Abhinandana', 'అభినందన (గేయం)', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('2. Snehabandham', 'స్నేహబంధం (కథ)', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('3. Varsham', 'వర్షం (గేయం)', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('4. Lekha', 'లేఖ', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('5. Satakasudha', 'శతకసుధ (పద్యాలు)', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('6. Pothana Balyam', 'పోతన బాల్యం', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('7. Udutha Sayam', 'ఉడుత సాయం', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('8. Cheruvu', 'చెరువు', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('9. Chemalabaru', 'చీమలబారు', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('10. Balanagamma', 'బాలనాగమ్మ (జానపద కథ)', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('11. Palleturi Pillagada!', 'పల్లెటూరి పిల్లగాడా!', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('12. Kapadukundam', 'కాపాడుకుందాం', 'తెలుగు వాచకం – 6 (TS SCERT)'),
    u('Upavachakam (Supplementary)', 'సోమనాద్రి, మన జాతర, ఎలుకమ్మ పెళ్ళి, తెలంగాణ పల్లెలు, వాగ్గేయకారుడు రామదాసు', 'ఉపవాచకం'),
  ],
  7: [
    u('1. Chaduvu', 'చదువు', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('2. Nayanamma', 'నాయనమ్మ', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('3. Sataka Sudha', 'శతక సుధ', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('4. Amma Jnapakalu', 'అమ్మ జ్ఞాపకాలు', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('5. Palle Andalu', 'పల్లె అందాలు', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('6. Prerana', 'ప్రేరణ', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('7. Shilpi', 'శిల్పి', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('8. Gramalalo Vedukalu Kreeda Vinodalu', 'గ్రామాలలోని వేడుకలు క్రీడావినోదాలు', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('9. Ye Kulam?', 'ఏ కులం?', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('10. Seetha Ishtalu', 'సీత ఇష్టాలు', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('11. Sreelu Pongina Jeevagadda', 'శ్రీలు పొంగిన జీవగడ్డ', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('12. Rani Shankaramma', 'రాణి శంకరమ్మ', 'తెలుగు వాచకం – 7 (TS SCERT)'),
    u('Upavachakam (Supplementary)', 'రుద్రమదేవి, మన పండుగలు, ఆరుట్ల కమలాదేవి, అద్భుతమైన సెలవులు', 'ఉపవాచకం'),
  ],
  8: [
    u('1. Thyaganirati', 'త్యాగనిరతి', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('2. Samudra Prayanam', 'సముద్ర ప్రయాణం', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('3. Bandari Basavanna', 'బండారి బసవన్న', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('4. Asamanyulu', 'అసామాన్యులు', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('5. Sataka Sudha', 'శతక సుధ', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('6. Telugu Janapada Geyalu', 'తెలుగు జానపద గేయాలు', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('7. Manjeera', 'మంజీర', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('8. Chinnappude', 'చిన్నప్పుడే', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('9. Amarulu', 'అమరులు', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('10. Singareni', 'సింగరేణి', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('11. Kapubidda', 'కాపుబిడ్డ', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('12. Matlade Nagali', 'మాట్లాడే నాగలి', 'తెలుగు వాచకం – 8 (TS SCERT)'),
    u('Upavachakam (Supplementary)', 'చిత్రగ్రీవం, షోయబుల్లాఖాన్, చిందు ఎల్లమ్మ, జానపద కళలు, పి.వి. నరసింహారావు', 'ఉపవాచకం'),
  ],
  9: [
    u('1. Dharmarjunulu', 'ధర్మార్జునులు', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('2. Nenerigina Burgula', 'నేనెరిగిన బూర్గుల', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('3. Valasa Kooli', 'వలస కూలీ', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('4. Rangacharyato Mukhamukhi', 'రంగాచార్యతో ముఖాముఖి', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('5. Sathaka Madhurima', 'శతక మధురిమ', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('6. Deekshaku Siddhamkandi', 'దీక్షకు సిద్ధంకండి', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('7. Chelimi', 'చెలిమి', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('8. Udyama Spoorti', 'ఉద్యమ స్ఫూర్తి', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('9. Chorus', 'కోరస్', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('10. Vagbhushanam', 'వాగ్భూషణం', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('11. Vayasam', 'వాయసం', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('12. Tiyani Palakarimpu', 'తీయని పలకరింపు', 'సింగిడి – 1 (TS SCERT – 9)'),
    u('Upavachakam (Biographies)', 'కుమ్రం భీం, సురవరం ప్రతాపరెడ్డి, కాళోజి, ఆచార్య జయశంకర్, వివేకానంద, సావిత్రిబాయి', 'ఉపవాచకం'),
  ],
};

export function getBoardSubjectGuide(
  board: EducationBoardId,
  levelName: string,
  subjectName: string,
): BoardSubjectGuide {
  const cls = extractClassNumber(levelName);
  const subKey = detectSubjectKey(subjectName);
  const boardTag = board === 'AP_SCERT' ? 'SCERT AP' : 'SCERT Telangana';

  if (subKey === 'telugu') {
    if (cls === 10) {
      return board === 'TS_SCERT'
        ? {
            textbook: 'TS SCERT Class 10 Telugu (తెలుగు వాచకం — 12 Lessons + Ramayanam)',
            textbookTe: 'తెలంగాణ SCERT 10వ తరగతి తెలుగు పూర్తి సిలబస్',
            units: TS_CLASS10_TELUGU,
          }
        : {
            textbook: 'AP SCERT Class 10 Telugu (అక్షరార్చన — 12 Lessons + Ramayanam)',
            textbookTe: 'ఆంధ్రప్రదేశ్ SCERT 10వ తరగతి తెలుగు పూర్తి సిలబస్',
            units: AP_CLASS10_TELUGU,
          };
    }
    if (cls >= 6 && cls <= 9) {
      return board === 'TS_SCERT'
        ? {
            textbook: cls === 9 ? 'TS SCERT Class 9 Telugu (సింగిడి – 1 + ఉపవాచకం)' : `TS SCERT Class ${cls} Telugu (తెలుగు వాచకం)`,
            textbookTe: `తెలంగాణ SCERT ${cls}వ తరగతి తెలుగు పూర్తి పాఠాలు`,
            units: TS_TELUGU_6_TO_9[cls],
          }
        : {
            textbook: cls === 9 ? 'AP SCERT Class 9 Telugu (పద్యభాగం + గద్యభాగం)' : `AP SCERT Class ${cls} Telugu (తెలుగు బాట)`,
            textbookTe: `ఆంధ్రప్రదేశ్ SCERT ${cls}వ తరగతి తెలుగు పూర్తి పాఠాలు`,
            units: AP_TELUGU_6_TO_9[cls],
          };
    }
    return {
      textbook: `${boardTag} Telugu — Class ${cls}`,
      textbookTe: `${boardTag} తెలుగు వాచకం — ${cls}వ తరగతి`,
      units: TELUGU_PRIMARY_AND_HIGH[cls] || TELUGU_PRIMARY_AND_HIGH[1],
    };
  }

  if (subKey === 'hindi') {
    const book =
      cls <= 5
        ? `${boardTag} Hindi Reader — Class ${cls}`
        : cls === 6
          ? `${boardTag} Hindi + Bal Ram Katha — Class 6`
          : cls === 7
            ? `${boardTag} Hindi + Bal Mahabharat Katha — Class 7`
            : cls === 8
              ? `${boardTag} Hindi + Bharat Ki Khoj — Class 8`
              : `${boardTag} Hindi Prose, Poetry & Supplementary — Class ${cls}`;
    return {
      textbook: book,
      textbookTe: `${boardTag} హిందీ పూర్తి పాఠాలు — ${cls}వ తరగతి`,
      units: HINDI_ALL[cls] || HINDI_ALL[10],
    };
  }

  if (subKey === 'english') {
    const book =
      cls <= 5
        ? `${boardTag} English Reader — Class ${cls}`
        : `${boardTag} English (Main Reader + Supplementary) — Class ${cls}`;
    return {
      textbook: book,
      textbookTe: `${boardTag} ఇంగ్లీష్ పూర్తి పాఠాలు — ${cls}వ తరగతి`,
      units: ENGLISH_ALL[cls] || ENGLISH_ALL[10],
    };
  }

  if (subKey === 'math') {
    return {
      textbook: `${boardTag} Mathematics — Class ${cls}`,
      textbookTe: `${boardTag} గణితం పూర్తి అధ్యాయాలు — ${cls}వ తరగతి`,
      units: MATH_ALL[cls] || MATH_ALL[10],
    };
  }

  if (subKey === 'evs') {
    return {
      textbook: `${boardTag} Environmental Studies (EVS) — Class ${cls}`,
      textbookTe: `${boardTag} పరిసరాల విజ్ఞానం పూర్తి అధ్యాయాలు — ${cls}వ తరగతి`,
      units: EVS_ALL[Math.min(5, cls)] || EVS_ALL[5],
    };
  }

  if (subKey === 'physics' || subKey === 'biology' || subKey === 'science') {
    if (cls <= 5) {
      return {
        textbook: `${boardTag} EVS / Primary Science — Class ${cls}`,
        textbookTe: `${boardTag} సైన్స్ / పరిసరాలు — ${cls}వ తరగతి`,
        units: EVS_ALL[cls] || EVS_ALL[5],
      };
    }
    const sc = SCIENCE_ALL[cls] || SCIENCE_ALL[10];
    const items =
      subKey === 'physics'
        ? sc.physics
        : subKey === 'biology'
          ? sc.biology
          : sc.general.length > 0
            ? sc.general
            : [...sc.physics, ...sc.biology];
    return {
      textbook: `${boardTag} ${subKey === 'physics' ? 'Physical Science' : subKey === 'biology' ? 'Biological Science' : 'Science'} — Class ${cls}`,
      textbookTe: `${boardTag} ${subKey === 'physics' ? 'భౌతిక రసాయన శాస్త్రం' : subKey === 'biology' ? 'జీవ శాస్త్రం' : 'సైన్స్'} పూర్తి అధ్యాయాలు — ${cls}వ తరగతి`,
      units: list(items, cls === 6 ? 'Curiosity' : 'Science'),
    };
  }

  if (subKey === 'social') {
    const base = [...(SOCIAL_ALL[cls] || SOCIAL_ALL[10])];
    if (board === 'AP_SCERT' && cls >= 6) {
      base.push(u('Andhra Pradesh: Rivers, Agriculture, Heritage & Coastal Economy', 'ఆంధ్రప్రదేశ్: నదులు, వ్యవసాయం, వారసత్వం & ఆర్థిక వ్యవస్థ', 'AP State Supplement'));
    } else if (board === 'TS_SCERT' && cls >= 6) {
      base.push(u('Telangana: Kakatiya Heritage, Rivers, Festivals & State Formation', 'తెలంగాణ: కాకతీయ వారసత్వం, నదులు, పండుగలు & రాష్ట్ర ఆవిర్భావం', 'TS State Supplement'));
    }
    return {
      textbook: `${boardTag} Social Studies — Class ${cls}`,
      textbookTe: `${boardTag} సాంఘిక శాస్త్రం పూర్తి అధ్యాయాలు — ${cls}వ తరగతి`,
      units: base,
    };
  }

  if (subKey === 'computer') {
    return {
      textbook: `ICT & Coding Enrichment (${boardTag}) — Class ${cls}`,
      textbookTe: `కంప్యూటర్ విద్య & కోడింగ్ — ${cls}వ తరగతి`,
      units:
        cls <= 5
          ? list(['Computer Parts & Safe Handling', 'Keyboard, Mouse & Paint Drawing', 'Word Typing & Homework Folders', 'Algorithm Puzzles & Scratch Blocks', 'Safe Internet Habits'])
          : list(['Algorithms & Flowcharts', 'Spreadsheets & Presentations', 'HTML5 Web Page Creation', 'CSS Styling Basics', 'JavaScript Interactivity Intro', 'Python Loops, Lists & Functions', 'Cyber Safety & AI Ethics']),
    };
  }

  return {
    textbook: `General Knowledge & Current Awareness (${boardTag}) — Class ${cls}`,
    textbookTe: `సాధారణ జ్ఞానం — ${cls}వ తరగతి`,
    units: list([
      'India: States, Union Territories & Capitals',
      'World Continents, Oceans & Famous Monuments',
      'ISRO Space Missions & Indian Scientists',
      'National Symbols, Constitution & Awards',
      'Sports, Olympics & Indian Champions',
      'Environment Days, Rivers & Wildlife Sanctuaries',
      'Good Habits, First Aid & Road Safety',
    ]),
  };
}

export function getBoardTotalChapters(board: EducationBoardId, levels: { name: string; subjects: { name: string }[] }[]): number {
  let total = 0;
  for (const lvl of levels) {
    for (const sub of lvl.subjects) {
      total += getBoardSubjectGuide(board, lvl.name, sub.name).units.length;
    }
  }
  return total;
}
