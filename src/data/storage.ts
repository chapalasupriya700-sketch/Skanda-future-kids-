import type { StudentProgressState, TopicProgress } from './types.ts';

const STORAGE_KEY = 'fgk_learning_progress_v1';

const DEFAULT_STATE: StudentProgressState = {
  learnerName: 'Young Scholar',
  preferredLanguage: 'both',
  topicProgress: {},
  completedActivities: {},
  visitedTopics: {},
};

export function loadProgress(): StudentProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    return {
      learnerName: typeof parsed.learnerName === 'string' && parsed.learnerName.trim() ? parsed.learnerName : 'Young Scholar',
      preferredLanguage:
        parsed.preferredLanguage === 'english' || parsed.preferredLanguage === 'telugu' || parsed.preferredLanguage === 'both'
          ? parsed.preferredLanguage
          : 'both',
      topicProgress: parsed.topicProgress && typeof parsed.topicProgress === 'object' ? parsed.topicProgress : {},
      completedActivities:
        parsed.completedActivities && typeof parsed.completedActivities === 'object' ? parsed.completedActivities : {},
      visitedTopics: parsed.visitedTopics && typeof parsed.visitedTopics === 'object' ? parsed.visitedTopics : {},
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveProgress(state: StudentProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function recordQuizResult(
  state: StudentProgressState,
  topicId: string,
  score: number,
  totalQuestions: number,
): StudentProgressState {
  const safeTotal = Math.max(1, totalQuestions);
  const percent = Math.round((score / safeTotal) * 100);
  const prev: TopicProgress | undefined = state.topicProgress[topicId];
  const bestPercent = prev ? Math.max(prev.percent, percent) : percent;
  const bestScore = prev ? Math.max(prev.bestScore, score) : score;
  // Mastery strictly requires passing score (>= 70%), never merely opening the page
  const mastered = bestPercent >= 70;

  const next: StudentProgressState = {
    ...state,
    topicProgress: {
      ...state.topicProgress,
      [topicId]: {
        topicId,
        bestScore,
        totalQuestions: safeTotal,
        percent: bestPercent,
        mastered,
        attempts: (prev?.attempts ?? 0) + 1,
        lastAttemptAt: new Date().toISOString(),
      },
    },
  };
  saveProgress(next);
  return next;
}

export function toggleActivityDone(state: StudentProgressState, topicId: string): StudentProgressState {
  const next: StudentProgressState = {
    ...state,
    completedActivities: {
      ...state.completedActivities,
      [topicId]: !state.completedActivities[topicId],
    },
  };
  saveProgress(next);
  return next;
}

export function markTopicVisited(state: StudentProgressState, topicId: string): StudentProgressState {
  const next: StudentProgressState = {
    ...state,
    visitedTopics: {
      ...state.visitedTopics,
      [topicId]: new Date().toISOString(),
    },
  };
  saveProgress(next);
  return next;
}
