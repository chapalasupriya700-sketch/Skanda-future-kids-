export type AcademyId = 'school' | 'tech' | 'vocational' | 'montessori';

export type LanguageMode = 'both' | 'english' | 'telugu';

export type VisualKind =
  | 'image-school'
  | 'image-robotics'
  | 'image-vocational'
  | 'image-montessori'
  | 'image-plant'
  | 'image-solar'
  | 'image-human-body'
  | 'image-water-cycle'
  | 'image-drone'
  | 'image-robotics-sensors'
  | 'image-ohms-circuit'
  | 'image-nutrition'
  | 'image-tailoring'
  | 'image-welding'
  | 'image-geography'
  | 'image-geometry'
  | 'image-coding'
  | 'image-light-prism'
  | 'image-languages'
  | 'svg-telugu-vowels'
  | 'svg-place-value'
  | 'svg-fractions'
  | 'svg-water-cycle'
  | 'svg-human-body'
  | 'svg-india-directions'
  | 'svg-computer-parts'
  | 'svg-grammar-tree'
  | 'svg-robot-anatomy'
  | 'svg-drone-sim'
  | 'svg-circuit-sim'
  | 'svg-ai-patterns'
  | 'svg-coding-flow'
  | 'svg-engineering-bridges'
  | 'svg-tailoring-shirt-pattern'
  | 'svg-tailoring-collar-sleeve'
  | 'svg-welding-joints'
  | 'svg-nutrition-plate'
  | 'svg-baking-science'
  | 'svg-montessori-counting'
  | 'svg-montessori-shapes'
  | 'svg-montessori-alphabet'
  | 'svg-montessori-seasons'
  | 'svg-montessori-pouring'
  | 'svg-hindi-varnamala'
  | 'svg-geometry-angles'
  | 'svg-photosynthesis';

export interface BilingualText {
  en: string;
  te: string;
}

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface FillBlankItem {
  id: string;
  sentence: BilingualText;
  answer: string;
  hint?: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface WrittenQuestion {
  id: string;
  question: BilingualText;
  sampleAnswer: BilingualText;
  type: 'short' | 'long';
}

export interface LessonSection {
  heading: BilingualText;
  body: BilingualText;
  bullets?: BilingualText[];
}

export interface LessonActivity {
  title: BilingualText;
  adultSupervisionRequired: boolean;
  supervisionLabel: string;
  objective?: BilingualText;
  materials: string[];
  howToIntroduce: BilingualText;
  childParticipation: BilingualText;
  whatChildLearns: BilingualText;
  parentGuidance: BilingualText;
}

export interface LessonContent {
  objectives: BilingualText[];
  introduction: BilingualText;
  visual: {
    kind: VisualKind;
    caption: BilingualText;
    labels?: string[];
    scaleCm?: number;
  };
  steps: LessonSection[];
  realLifeExamples: BilingualText[];
  activity: LessonActivity;
  thinkPrompt: BilingualText;
  fillBlanks: FillBlankItem[];
  matchPairs: MatchPair[];
  writtenQuestions: WrittenQuestion[];
  quiz: QuizQuestion[];
  revisionNotes: BilingualText[];
  safetyNote?: BilingualText;
}

export interface Topic {
  id: string;
  title: string;
  titleTe: string;
  durationMinutes: number;
  contentStatus: 'complete' | 'syllabus';
  syllabusSource: 'Core Curriculum' | 'Supplementary Enrichment';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  printableType: 'lesson' | 'worksheet' | 'pattern' | 'recipe' | 'montessori_card' | 'diagram';
  summary?: BilingualText;
  lesson?: LessonContent;
}

export interface Chapter {
  id: string;
  unitNumber: number;
  title: string;
  titleTe: string;
  topics: Topic[];
}

export interface SubjectOrCourse {
  id: string;
  name: string;
  nameTe: string;
  shortDesc: string;
  shortDescTe: string;
  category?: string;
  levelTag?: string;
  chapters: Chapter[];
  modelExamTitle?: string;
}

export interface AcademyLevel {
  id: string;
  name: string;
  nameTe: string;
  subtitle: string;
  subjects: SubjectOrCourse[];
}

export interface Academy {
  id: AcademyId;
  orderNumber: string;
  title: string;
  titleTe: string;
  shortExplanation: string;
  shortExplanationTe: string;
  image: string;
  imageAlt: string;
  accentHex: string;
  accentBgClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  accentButtonClass: string;
  scopeSummary: string;
  levels: AcademyLevel[];
}

export interface TopicProgress {
  topicId: string;
  bestScore: number;
  totalQuestions: number;
  percent: number;
  mastered: boolean;
  attempts: number;
  lastAttemptAt: string;
}

export interface StudentProgressState {
  learnerName: string;
  preferredLanguage: LanguageMode;
  topicProgress: Record<string, TopicProgress>;
  completedActivities: Record<string, boolean>;
  visitedTopics: Record<string, string>;
}
