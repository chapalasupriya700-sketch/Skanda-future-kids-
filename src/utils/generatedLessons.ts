import type { LessonContent, Topic, VisualKind } from '../data/types.ts';
import { buildInstantStandaloneLesson } from './offlineLessonBuilder.ts';

const STORAGE_KEY = 'fgk_generated_lessons_v1';
const MAX_CACHED_LESSONS = 30;

export function pickVisualKind(subjectName: string, chapterTitle: string): VisualKind {
  const s = `${subjectName} ${chapterTitle}`.toLowerCase();
  if (s.includes('photosynthesis') || s.includes('food in plant') || s.includes('nutrition in plant')) return 'svg-photosynthesis';
  if (s.includes('water cycle') || s.includes('evaporation') || s.includes('rain') || s.includes('condensation')) return 'svg-water-cycle';
  if (s.includes('human') || s.includes('body') || s.includes('organ') || s.includes('life process') || s.includes('blood') || s.includes('respir') || s.includes('digest')) return 'svg-human-body';
  if (s.includes('angle') || s.includes('line and angle') || s.includes('protractor') || s.includes('triangle')) return 'svg-geometry-angles';
  if (s.includes('fraction') || s.includes('decimal') || s.includes('ratio')) return 'svg-fractions';
  if (s.includes('place value') || s.includes('counting') || s.includes('tens and ones')) return 'svg-place-value';
  if (s.includes('telugu') && (s.includes('vowel') || s.includes('అచ్చు') || s.includes('అక్షర') || s.includes('alphabet'))) return 'svg-telugu-vowels';
  if (s.includes('hindi') && (s.includes('vowel') || s.includes('varn') || s.includes('स्वर') || s.includes('वर्ण') || s.includes('matra'))) return 'svg-hindi-varnamala';
  if (s.includes('noun') || s.includes('verb') || s.includes('grammar') || s.includes('parts of speech') || s.includes('tense')) return 'svg-grammar-tree';
  if (s.includes('direction') || s.includes('compass') || s.includes('map') || s.includes('himalaya') || s.includes('plateau') || s.includes('india')) return 'svg-india-directions';
  if (s.includes('computer part') || s.includes('keyboard') || s.includes('hardware') || s.includes('monitor') || s.includes('cpu')) return 'svg-computer-parts';
  if (s.includes('drone') || s.includes('aerodynamic') || s.includes('flight')) return 'svg-drone-sim';
  if (s.includes('robot') || s.includes('sensor') || s.includes('automation')) return 'svg-robot-anatomy';
  if (s.includes('electric') || s.includes('ohm') || s.includes('circuit') || s.includes('current') || s.includes('magnet')) return 'svg-circuit-sim';
  if (s.includes('light') || s.includes('mirror') || s.includes('lens') || s.includes('prism') || s.includes('eye') || s.includes('colour')) return 'image-light-prism';
  if (s.includes('solar') || s.includes('space') || s.includes('planet') || s.includes('chandrayaan')) return 'image-solar';
  if (s.includes('plant') || s.includes('forest') || s.includes('crop') || s.includes('seed') || s.includes('flower') || s.includes('farm')) return 'image-plant';
  if (s.includes('food') || s.includes('cook') || s.includes('diet') || s.includes('nutrition')) return 'svg-nutrition-plate';
  if (s.includes('baking') || s.includes('ferment') || s.includes('cake') || s.includes('bread')) return 'svg-baking-science';
  if (s.includes('shirt') || s.includes('bodice') || s.includes('pattern') || s.includes('tailor') || s.includes('sewing')) return 'svg-tailoring-shirt-pattern';
  if (s.includes('collar') || s.includes('sleeve') || s.includes('pocket')) return 'svg-tailoring-collar-sleeve';
  if (s.includes('weld') || s.includes('joint') || s.includes('metal')) return 'svg-welding-joints';
  if (s.includes('coding') || s.includes('python') || s.includes('html') || s.includes('javascript') || s.includes('algorithm')) return 'svg-coding-flow';
  if (s.includes('artificial') || s.includes('machine learning') || s.includes(' ai')) return 'svg-ai-patterns';
  if (s.includes('math') || s.includes('circle') || s.includes('polygon') || s.includes('area') || s.includes('number') || s.includes('algebra') || s.includes('geometry') || s.includes('trigon')) return 'image-geometry';
  if (s.includes('social') || s.includes('history') || s.includes('geography') || s.includes('civics') || s.includes('econom') || s.includes('continent') || s.includes('constitution') || s.includes('river')) return 'image-geography';
  if (s.includes('telugu') || s.includes('hindi') || s.includes('english') || s.includes('poem') || s.includes('story')) return 'image-languages';
  if (s.includes('season')) return 'svg-montessori-seasons';
  if (s.includes('montessori') || s.includes('nursery') || s.includes('toddler')) return 'svg-montessori-counting';
  return 'image-school';
}

export function buildGeneratedTopicKey(
  board: string,
  levelName: string,
  subjectName: string,
  chapterTitle: string,
): string {
  const clean = (v: string) =>
    v
      .toLowerCase()
      .replace(/[^a-z0-9\u0c00-\u0c7f\u0900-\u097f]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40);
  return `gen-${clean(board)}-${clean(levelName)}-${clean(subjectName)}-${clean(chapterTitle)}`;
}

function readCache(): Record<string, Topic> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeCache(map: Record<string, Topic>): void {
  try {
    const keys = Object.keys(map);
    if (keys.length > MAX_CACHED_LESSONS) {
      const toRemove = keys.slice(0, keys.length - MAX_CACHED_LESSONS);
      for (const k of toRemove) delete map[k];
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors so lesson still displays
  }
}

export function getCachedLessonTopic(key: string): Topic | null {
  const map = readCache();
  return map[key] || null;
}

export function getCachedLessonKeys(): Set<string> {
  return new Set(Object.keys(readCache()));
}

export interface GenerateChapterLessonParams {
  cacheKey: string;
  board: string;
  levelName: string;
  subjectName: string;
  chapterTitle: string;
  chapterTitleTe?: string;
  bookGroup?: string;
}

export async function fetchOrGenerateFullLesson(params: GenerateChapterLessonParams): Promise<Topic> {
  const cached = getCachedLessonTopic(params.cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch('/api/ai/generate-lesson', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        board: params.board,
        levelName: params.levelName,
        subjectName: params.subjectName,
        chapterTitle: params.chapterTitle,
        chapterTitleTe: params.chapterTitleTe || '',
        bookGroup: params.bookGroup || '',
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Fallback to built-in lesson');
    }

    const visualKind = pickVisualKind(params.subjectName, params.chapterTitle);

    const safeQuiz = Array.isArray(data.quiz)
      ? data.quiz.map((q: Record<string, unknown>, idx: number) => ({
          id: String(q.id || `q-${idx + 1}`),
          question: q.question as { en: string; te: string },
          options: Array.isArray(q.options) ? (q.options as { en: string; te: string }[]) : [],
          correctIndex:
            typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex <= 3
              ? q.correctIndex
              : 0,
          explanation: q.explanation as { en: string; te: string },
        }))
      : [];

    if (!Array.isArray(data.steps) || data.steps.length === 0 || safeQuiz.length === 0) {
      throw new Error('Incomplete lesson payload — using built-in lesson');
    }

    const lesson: LessonContent = {
      objectives: Array.isArray(data.objectives) ? data.objectives : [],
      introduction: data.introduction || { en: '', te: '' },
      visual: {
        kind: visualKind,
        caption: data.visualCaption || { en: params.chapterTitle, te: params.chapterTitleTe || params.chapterTitle },
      },
      steps: Array.isArray(data.steps) ? data.steps : [],
      realLifeExamples: Array.isArray(data.realLifeExamples) ? data.realLifeExamples : [],
      activity: data.activity,
      thinkPrompt: data.thinkPrompt || { en: '', te: '' },
      fillBlanks: Array.isArray(data.fillBlanks) ? data.fillBlanks : [],
      matchPairs: Array.isArray(data.matchPairs) ? data.matchPairs : [],
      writtenQuestions: Array.isArray(data.writtenQuestions) ? data.writtenQuestions : [],
      quiz: safeQuiz,
      revisionNotes: Array.isArray(data.revisionNotes) ? data.revisionNotes : [],
      safetyNote: data.safetyNote,
    };

    const topic: Topic = {
      id: params.cacheKey,
      title: params.chapterTitle,
      titleTe: params.chapterTitleTe || data.titleTe || params.chapterTitle,
      durationMinutes: 25,
      contentStatus: 'complete',
      syllabusSource: 'Core Curriculum',
      difficulty: params.levelName.includes('9') || params.levelName.includes('10') ? 'Advanced' : params.levelName.includes('6') || params.levelName.includes('7') || params.levelName.includes('8') ? 'Intermediate' : 'Beginner',
      printableType: 'lesson',
      summary: data.introduction,
      lesson,
    };

    const cache = readCache();
    cache[params.cacheKey] = topic;
    writeCache(cache);
    return topic;
  } catch {
    // Seamless standalone fallback: build a complete self-contained bilingual lesson inside the app
    const standalone = buildInstantStandaloneLesson(params);
    const cache = readCache();
    cache[params.cacheKey] = standalone;
    writeCache(cache);
    return standalone;
  }
}
