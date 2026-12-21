import type { Academy, AcademyId, Chapter, SubjectOrCourse, Topic } from './types.ts';
import { schoolLevels } from './schoolData.ts';
import { techLevels } from './techData.ts';
import { vocationalLevels } from './vocationalData.ts';
import { montessoriLevels } from './montessoriData.ts';

import { STATE_CORE_LESSONS } from './stateCoreLessons.ts';

export const ACADEMY_IMAGES: Record<string, string> = {
  school: '/src/assets/images/school_campus_fresh_1797816500759.jpg',
  tech: '/src/assets/images/robotics_lab_fresh_1797816500310.jpg',
  vocational: '/src/assets/images/skills_studio_fresh_1797816499734.jpg',
  montessori: '/src/assets/images/montessori_room_fresh_1797816500690.jpg',
  plant: '/src/assets/images/diagram_plant_parts_1797779523800.jpg',
  solar: '/src/assets/images/diagram_solar_system_1797779522126.jpg',
  humanBody: '/src/assets/images/diagram_human_body_1797780569068.jpg',
  waterCycle: '/src/assets/images/diagram_water_cycle_1797780569598.jpg',
  drone: '/src/assets/images/diagram_drone_anatomy_1797780569915.jpg',
  roboticsSensors: '/src/assets/images/diagram_robotics_sensors_1797780571452.jpg',
  ohmsCircuit: '/src/assets/images/diagram_ohms_circuit_1797780591360.jpg',
  nutritionPlate: '/src/assets/images/diagram_nutrition_plate_1797780591820.jpg',
  tailoringTools: '/src/assets/images/diagram_tailoring_tools_1797780592352.jpg',
  weldingSafety: '/src/assets/images/diagram_welding_safety_1797780593892.jpg',
  geographyEarth: '/src/assets/images/diagram_geography_earth_1797780640403.jpg',
  geometryMath: '/src/assets/images/diagram_geometry_math_1797780618313.jpg',
  codingLaptop: '/src/assets/images/diagram_coding_laptop_1797780619494.jpg',
  lightPrism: '/src/assets/images/diagram_light_prism_1797780620044.jpg',
  booksLanguages: '/src/assets/images/diagram_books_languages_1797780641170.jpg',
  navodayaSainik: '/src/assets/images/navodaya_sainik_fresh_1797816501680.jpg',
};

function attachStateCoreLessons(levels: Academy['levels']): Academy['levels'] {
  const bySubject = new Map<string, typeof STATE_CORE_LESSONS>();
  for (const entry of STATE_CORE_LESSONS) {
    const list = bySubject.get(entry.subjectId) || [];
    list.push(entry);
    bySubject.set(entry.subjectId, list);
  }
  return levels.map((lvl) => ({
    ...lvl,
    subjects: lvl.subjects.map((sub) => {
      const additions = bySubject.get(sub.id);
      if (!additions || additions.length === 0) return sub;
      const existingTopicIds = new Set(sub.chapters.flatMap((c) => c.topics.map((t) => t.id)));
      const newChapters: Chapter[] = additions
        .filter((a) => !existingTopicIds.has(a.topic.id))
        .map((a) => ({
          id: `${a.topic.id}-ch`,
          unitNumber: 0,
          title: a.unitTitle,
          titleTe: a.unitTitleTe,
          topics: [a.topic],
        }));
      return {
        ...sub,
        chapters: [...newChapters, ...sub.chapters],
      };
    }),
  }));
}

const enrichedSchoolLevels = attachStateCoreLessons(schoolLevels);

export const ACADEMIES: Academy[] = [
  {
    id: 'school',
    orderNumber: '01',
    title: 'Class 1 to Class 10 School Education',
    titleTe: '1 నుండి 10వ తరగతి పూర్తి పాఠశాల విద్య',
    shortExplanation:
      'All ten classes (1st to 10th) with Telugu, Hindi, English, Maths, Science, Social, GK, and Computer Education — bilingual lessons, exams & printable PDFs.',
    shortExplanationTe:
      '1 నుండి 10వ తరగతి వరకు అన్ని సబ్జెక్టుల సిలబస్, తెలుగు–ఇంగ్లీష్ వివరణలు, చిత్రాలు మరియు మోడల్ పరీక్షలు.',
    image: ACADEMY_IMAGES.school,
    imageAlt: 'Two smiling Indian schoolchildren studying together with a globe, wooden shapes, magnifying glass, and illustrated science books.',
    accentHex: '#0284c7',
    accentBgClass: 'bg-sky-50',
    accentTextClass: 'text-sky-700',
    accentBorderClass: 'border-sky-200',
    accentButtonClass: 'bg-sky-700 hover:bg-sky-800 text-white',
    scopeSummary: '10 Classes · All Subjects · Telugu & English',
    levels: enrichedSchoolLevels,
  },
  {
    id: 'tech',
    orderNumber: '02',
    title: 'Robotics, Drone & Technology Academy',
    titleTe: 'రోబోటిక్స్, డ్రోన్ మరియు టెక్నాలజీ అకాడమీ',
    shortExplanation:
      'Six independent engineering courses from beginner to advanced featuring safe simulations in robotics, drones, circuits, AI, and coding.',
    shortExplanationTe:
      'రోబోటిక్స్, డ్రోన్లు, ఎలక్ట్రానిక్స్, AI, కోడింగ్ మరియు ఇంజనీరింగ్‌లో 6 సురక్షిత కోర్సులు.',
    image: ACADEMY_IMAGES.tech,
    imageAlt: 'Two excited Indian kids controlling a friendly wheeled sensor robot beside a hovering white mini drone and glowing LED circuit kit.',
    accentHex: '#4338ca',
    accentBgClass: 'bg-indigo-50',
    accentTextClass: 'text-indigo-700',
    accentBorderClass: 'border-indigo-200',
    accentButtonClass: 'bg-indigo-700 hover:bg-indigo-800 text-white',
    scopeSummary: '6 Courses · Interactive Simulators · Safety First',
    levels: techLevels,
  },
  {
    id: 'vocational',
    orderNumber: '03',
    title: 'Tailoring, Welding & Cooking Academy',
    titleTe: 'టైలరింగ్, వెల్డింగ్ మరియు వంట అకాడమీ',
    shortExplanation:
      'Practical vocational mastery with tailoring patterns, welding science symbols, cooking & nutrition, electrical safety, plumbing, carpentry, and gardening skills.',
    shortExplanationTe:
      'టైలరింగ్, వెల్డింగ్ సైన్స్, వంట, ఎలక్ట్రికల్ భద్రత, ప్లంబింగ్, కార్పెంట్రీ మరియు తోటపని నైపుణ్యాలు.',
    image: ACADEMY_IMAGES.vocational,
    imageAlt: 'Three cheerful Indian kids practicing tailoring fabrics, holding a healthy bowl of vegetables and grains, and wearing a yellow safety helmet with building blocks.',
    accentHex: '#b45309',
    accentBgClass: 'bg-amber-50',
    accentTextClass: 'text-amber-800',
    accentBorderClass: 'border-amber-200',
    accentButtonClass: 'bg-amber-700 hover:bg-amber-800 text-white',
    scopeSummary: '5 Courses · Patterns, POS Receipts & Safety',
    levels: vocationalLevels,
  },
  {
    id: 'montessori',
    orderNumber: '04',
    title: 'Complete Montessori Learning System',
    titleTe: 'సంపూర్ణ మాంటెస్సోరి అభ్యాస వ్యవస్థ',
    shortExplanation:
      'Ten early childhood learning areas from Toddler to School Readiness with hands-on guides, tracing cards, and interactive matching.',
    shortExplanationTe:
      'టాడ్లర్ నుండి స్కూల్ రెడీనెస్ వరకు 10 విభాగాలలో కార్డులు, కౌంటింగ్ మరియు తల్లిదండ్రుల మార్గదర్శకాలు.',
    image: ACADEMY_IMAGES.montessori,
    imageAlt: 'Two joyful young Indian children stacking the pink tower blocks and arranging red-and-blue counting rods and wooden shapes in a sunlit classroom.',
    accentHex: '#047857',
    accentBgClass: 'bg-emerald-50',
    accentTextClass: 'text-emerald-800',
    accentBorderClass: 'border-emerald-200',
    accentButtonClass: 'bg-emerald-700 hover:bg-emerald-800 text-white',
    scopeSummary: '10 Areas · 5 Early Years Levels · Parent Guides',
    levels: montessoriLevels,
  },
];

export function getAcademyById(id: AcademyId): Academy {
  return ACADEMIES.find((a) => a.id === id) ?? ACADEMIES[0];
}

export function getAcademyStats(academy: Academy): {
  totalSubjects: number;
  totalTopics: number;
  completeLessons: number;
  pendingTopics: number;
} {
  let totalSubjects = 0;
  let totalTopics = 0;
  let completeLessons = 0;

  for (const level of academy.levels) {
    totalSubjects += level.subjects.length;
    for (const sub of level.subjects) {
      for (const ch of sub.chapters) {
        totalTopics += ch.topics.length;
        for (const t of ch.topics) {
          if (t.contentStatus === 'complete') completeLessons += 1;
        }
      }
    }
  }

  return {
    totalSubjects,
    totalTopics,
    completeLessons,
    pendingTopics: totalTopics - completeLessons,
  };
}

export function findTopicLocation(topicId: string): {
  academy: Academy;
  levelName: string;
  subject: SubjectOrCourse;
  chapter: Chapter;
  topic: Topic;
} | null {
  for (const academy of ACADEMIES) {
    for (const level of academy.levels) {
      for (const subject of level.subjects) {
        for (const chapter of subject.chapters) {
          const topic = chapter.topics.find((t) => t.id === topicId);
          if (topic) {
            return { academy, levelName: level.name, subject, chapter, topic };
          }
        }
      }
    }
  }
  return null;
}

export function getAllTopicsInAcademy(academy: Academy): Topic[] {
  const list: Topic[] = [];
  for (const level of academy.levels) {
    for (const sub of level.subjects) {
      for (const ch of sub.chapters) {
        for (const t of ch.topics) {
          list.push(t);
        }
      }
    }
  }
  return list;
}

export function getSubjectVisual(
  subject: SubjectOrCourse,
  academyId: AcademyId,
): { src: string; alt: string; visualCaptionEn: string; visualCaptionTe: string } {
  const key = `${subject.id} ${subject.name}`.toLowerCase();

  if (key.includes('drone')) {
    return {
      src: ACADEMY_IMAGES.drone,
      alt: 'Cutaway educational diagram of a quadcopter drone showing frame, motors, flight controller, battery, and camera gimbal.',
      visualCaptionEn: 'Quadcopter Anatomy: Frame · Brushless Motors · Flight Controller · Battery · Lift',
      visualCaptionTe: 'డ్రోన్ భాగాలు: ఫ్రేమ్ · మోటార్లు · ఫ్లైట్ కంట్రోలర్ · బ్యాటరీ · లిఫ్ట్',
    };
  }
  if (key.includes('robot')) {
    return {
      src: ACADEMY_IMAGES.roboticsSensors,
      alt: 'Wheeled STEM educational robot with ultrasonic sensors, microcontroller board, motors, and servo gripper arm.',
      visualCaptionEn: 'Robot System: Ultrasonic Sensors · Brain Board · DC Motors · Gripper Arm',
      visualCaptionTe: 'రోబో నిర్మాణం: సెన్సార్లు · మైక్రోకంట్రోలర్ · మోటార్లు · గ్రిప్పర్ చేయి',
    };
  }
  if (key.includes('electric') || key.includes('circuit') || key.includes('electronics')) {
    return {
      src: ACADEMY_IMAGES.ohmsCircuit,
      alt: 'Educational low-voltage circuit board with AA battery pack, toggle switch, resistor, LED, and DC lamp.',
      visualCaptionEn: 'Safe Low-Voltage Circuit: Battery · Switch · Resistor · LED · Complete Loop',
      visualCaptionTe: 'సురక్షిత సర్క్యూట్: బ్యాటరీ · స్విచ్ · రెసిస్టర్ · LED · వలయం',
    };
  }
  if (key.includes('coding') || key.includes('computer') || key.includes('artificial') || key.includes(' ai')) {
    return {
      src: ACADEMY_IMAGES.codingLaptop,
      alt: 'STEM desk showing visual block coding laptop, wooden algorithm tiles, and flowchart notebook.',
      visualCaptionEn: 'Visual Logic & Coding: Algorithms · Flowcharts · Block Coding · Python & Web',
      visualCaptionTe: 'కోడింగ్ & AI: అల్గారిథమ్స్ · ఫ్లోచార్ట్‌లు · బ్లాక్ కోడింగ్ · పైథాన్',
    };
  }
  if (key.includes('engineer')) {
    return {
      src: ACADEMY_IMAGES.drone,
      alt: 'Engineering cutaway model illustrating aerospace and mechanical design principles.',
      visualCaptionEn: 'Engineering Design: Mechanical · Aerospace · Electrical · Civil · Problem Solving',
      visualCaptionTe: 'ఇంజనీరింగ్ విభాగాలు: మెకానికల్ · ఏరోస్పేస్ · ఎలక్ట్రికల్ · సివిల్',
    };
  }
  if (key.includes('tailor')) {
    return {
      src: ACADEMY_IMAGES.tailoringTools,
      alt: 'Tailoring flat-lay with cotton fabric, yellow measuring tape, shirt paper pattern, fabric shears, chalk, and thread spools.',
      visualCaptionEn: 'Tailoring Studio: Measurements · Shirt Paper Pattern · Cutting · Stitching',
      visualCaptionTe: 'టైలరింగ్: కొలతలు · షర్ట్ పేపర్ ప్యాటర్న్ · కటింగ్ · స్టిచింగ్',
    };
  }
  if (key.includes('weld')) {
    return {
      src: ACADEMY_IMAGES.weldingSafety,
      alt: 'Safe welding PPE equipment including auto-darkening helmet, leather gloves, apron, safety goggles, and steel butt and T-joint samples.',
      visualCaptionEn: 'Welding Safety & Joints: Helmet · Gloves · Apron · Butt Joint & T-Joint',
      visualCaptionTe: 'వెల్డింగ్ భద్రత & జాయింట్లు: హెల్మెట్ · గ్లోవ్స్ · ఏప్రాన్ · బట్/టి-జాయింట్',
    };
  }
  if (key.includes('cook') || key.includes('food') || key.includes('nutrition')) {
    return {
      src: ACADEMY_IMAGES.nutritionPlate,
      alt: 'Balanced Indian healthy meal plate featuring millets, rice, dal lentils, leafy greens, colorful vegetables, curd, and fresh fruits.',
      visualCaptionEn: 'Balanced Food Plate: Millets/Grains · Dal Protein · Vegetables · Greens · Fruits',
      visualCaptionTe: 'సమతుల్య ఆహారం: చిరుధాన్యాలు · పప్పు · కూరగాయలు · ఆకుకూరలు · పండ్లు',
    };
  }
  if (key.includes('plumb') || key.includes('garden') || key.includes('trades')) {
    return {
      src: ACADEMY_IMAGES.waterCycle,
      alt: 'Natural water cycle and lush green environment illustrating rainwater harvesting and gardening.',
      visualCaptionEn: 'Practical Home & Eco Skills: Water Saving · Gardening · Rainwater · First Aid',
      visualCaptionTe: 'గృహ & పర్యావరణ నైపుణ్యాలు: నీటి పొదుపు · తోటపని · ప్రథమ చికిత్స',
    };
  }
  if (key.includes('physical') || key.includes('physics')) {
    return {
      src: ACADEMY_IMAGES.lightPrism,
      alt: 'Optical glass prism splitting white light into a rainbow spectrum beside a magnifying lens.',
      visualCaptionEn: 'Physical Science: Light & Optics · Force & Motion · Electricity · Chemistry',
      visualCaptionTe: 'భౌతిక రసాయన శాస్త్రం: కాంతి · గమనం · విద్యుత్ · రసాయనశాస్త్రం',
    };
  }
  if (key.includes('bio') || key.includes('human') || key.includes('health')) {
    return {
      src: ACADEMY_IMAGES.humanBody,
      alt: 'Clean anatomical diagram of major human internal organs including brain, lungs, heart, liver, stomach, intestines, and kidneys.',
      visualCaptionEn: 'Biological Science: Human Organs · Cells · Nutrition · Plants & Ecosystems',
      visualCaptionTe: 'జీవ శాస్త్రం: మానవ అవయవాలు · కణం · పోషణ · మొక్కలు & ఆవాసాలు',
    };
  }
  if (key.includes('science') || key.includes('evs') || key.includes('environment')) {
    return {
      src: ACADEMY_IMAGES.plant,
      alt: 'Botanical illustration showing roots, stem, leaves, flower, and fruit of a flowering plant.',
      visualCaptionEn: 'Science & Nature: Plants · Living Systems · Water Cycle · Solar System',
      visualCaptionTe: 'సైన్స్ & ప్రకృతి: మొక్కలు · జీవరాశులు · నీటి చక్రం · సౌర కుటుంబం',
    };
  }
  if (key.includes('social') || key.includes('geo') || key.includes('history') || key.includes('culture')) {
    return {
      src: ACADEMY_IMAGES.geographyEarth,
      alt: 'Physical classroom globe turned toward India beside a brass compass, magnifying glass, and open atlas.',
      visualCaptionEn: 'Social & Geography: Globe · Landforms · History · Civics · Economics',
      visualCaptionTe: 'సాంఘిక శాస్త్రం: గ్లోబ్ · భూస్వరూపాలు · చరిత్ర · పౌరశాస్త్రం',
    };
  }
  if (key.includes('general') || key.includes('gk') || key.includes('space')) {
    return {
      src: ACADEMY_IMAGES.solar,
      alt: 'Solar system showing planets orbiting the Sun in sequence.',
      visualCaptionEn: 'General Knowledge: Space · World Geography · Science Awards · Awareness',
      visualCaptionTe: 'సాధారణ జ్ఞానం: అంతరిక్షం · ప్రపంచం · శాస్త్ర ఆవిష్కరణలు',
    };
  }
  if (key.includes('math') || key.includes('sensorial') || key.includes('number')) {
    return {
      src: ACADEMY_IMAGES.geometryMath,
      alt: 'Colorful wooden 3D geometric solids, fraction circle slices, protractor, set-square, and compass on grid notebook.',
      visualCaptionEn: 'Mathematics Visuals: Numbers · Fractions · Geometry · Mensuration · Algebra',
      visualCaptionTe: 'గణితం: సంఖ్యలు · భిన్నాలు · జ్యామితి · క్షేత్రమితి · బీజగణితం',
    };
  }
  if (key.includes('telugu') || key.includes('hindi') || key.includes('english') || key.includes('language') || key.includes('reading')) {
    return {
      src: ACADEMY_IMAGES.booksLanguages,
      alt: 'Illustrated storybooks, wooden blocks, fountain pen, and lined writing notebook on wooden study desk.',
      visualCaptionEn: 'Languages & Literature: Reading · Stories · Poems · Grammar · Writing',
      visualCaptionTe: 'భాషలు & సాహిత్యం: పఠనం · కథలు · పద్యాలు · వ్యాకరణం · రచన',
    };
  }
  if (academyId === 'montessori') {
    return {
      src: ACADEMY_IMAGES.montessori,
      alt: 'Wooden Montessori learning materials including pink tower, number rods, and geometric solids.',
      visualCaptionEn: 'Hands-On Montessori: Concrete Materials · Self-Correction · Parent Guides',
      visualCaptionTe: 'మాంటెస్సోరి: ఆటల ద్వారా అభ్యాసం · చేతి పని · తల్లిదండ్రుల మార్గదర్శకం',
    };
  }
  if (academyId === 'tech') {
    return {
      src: ACADEMY_IMAGES.tech,
      alt: 'Educational robotics, drone, and electronics STEM desk.',
      visualCaptionEn: 'STEM Technology Academy: Hands-On Safe Learning & Simulations',
      visualCaptionTe: 'టెక్నాలజీ అకాడమీ: సురక్షిత ప్రాక్టికల్ అభ్యాసం & సిమ్యులేటర్లు',
    };
  }
  if (academyId === 'vocational') {
    return {
      src: ACADEMY_IMAGES.vocational,
      alt: 'Vocational skills including tailoring, welding safety, and cooking.',
      visualCaptionEn: 'Vocational Life Skills: Practical Reference & Safety Guides',
      visualCaptionTe: 'వృత్తిపరమైన నైపుణ్యాలు: ప్రాక్టికల్ & భద్రతా మార్గదర్శకాలు',
    };
  }
  return {
    src: ACADEMY_IMAGES.school,
    alt: 'Students studying Class 1 to Class 10 school subjects.',
    visualCaptionEn: 'School Education: Bilingual Explanations · Diagrams · Practice & Exams',
    visualCaptionTe: 'పాఠశాల విద్య: తెలుగు–ఇంగ్లీష్ వివరణలు · చిత్రాలు · పరీక్షలు',
  };
}
