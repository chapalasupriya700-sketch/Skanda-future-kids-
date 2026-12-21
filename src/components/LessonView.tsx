import { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  Printer,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Eye,
  Lightbulb,
  PenTool,
  Brain,
  Bookmark,
  ClipboardCheck,
  Loader2,
  Award,
  Sparkles,
} from 'lucide-react';
import type { Academy, Chapter, LanguageMode, SubjectOrCourse, Topic, TopicProgress } from '../data/types.ts';
import { buildGeneratedTopicKey, fetchOrGenerateFullLesson, pickVisualKind } from '../utils/generatedLessons.ts';
import { EducationalVisual } from './EducationalVisual.tsx';
import type { PrintScope } from './PrintModal.tsx';

type CycleStage = 'learn' | 'see' | 'understand' | 'practice' | 'think' | 'remember' | 'test';

interface LessonViewProps {
  academy: Academy;
  levelName: string;
  subject: SubjectOrCourse;
  chapter: Chapter;
  topic: Topic;
  language: LanguageMode;
  onLanguageChange: (lang: LanguageMode) => void;
  progress?: TopicProgress;
  activityDone: boolean;
  onToggleActivityDone: () => void;
  onQuizSubmitted: (score: number, total: number) => void;
  onBack: () => void;
  onOpenPrint: (scope: PrintScope) => void;
  onOpenAI: () => void;
}

const STAGES: { id: CycleStage; label: string; icon: typeof BookOpen }[] = [
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'see', label: 'See', icon: Eye },
  { id: 'understand', label: 'Understand', icon: Lightbulb },
  { id: 'practice', label: 'Practice', icon: PenTool },
  { id: 'think', label: 'Think', icon: Brain },
  { id: 'remember', label: 'Remember', icon: Bookmark },
  { id: 'test', label: 'Test', icon: ClipboardCheck },
];

export function LessonView({
  academy,
  levelName,
  subject,
  chapter,
  topic,
  language,
  onLanguageChange,
  progress,
  activityDone,
  onToggleActivityDone,
  onQuizSubmitted,
  onBack,
  onOpenPrint,
  onOpenAI,
}: LessonViewProps) {
  const [stage, setStage] = useState<CycleStage>('learn');
  const [blankInputs, setBlankInputs] = useState<Record<string, string>>({});
  const [blanksChecked, setBlanksChecked] = useState(false);
  const [writtenInputs, setWrittenInputs] = useState<Record<string, string>>({});
  const [writtenCheck, setWrittenCheck] = useState<Record<string, { status: string; score: number; feedbackEn: string; feedbackTe: string }>>({});
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [checkError, setCheckError] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [autoTopic, setAutoTopic] = useState<Topic | null>(null);
  const [autoLoading, setAutoLoading] = useState(false);
  const [autoError, setAutoError] = useState('');

  const loadFullLessonAutomatically = useCallback(async () => {
    if (topic.lesson) return;
    setAutoLoading(true);
    setAutoError('');
    try {
      const cacheKey = buildGeneratedTopicKey(academy.title, levelName, subject.name, topic.title);
      const generated = await fetchOrGenerateFullLesson({
        cacheKey,
        board: academy.title,
        levelName,
        subjectName: subject.name,
        chapterTitle: topic.title,
        chapterTitleTe: topic.titleTe,
        bookGroup: chapter.title,
      });
      setAutoTopic(generated);
    } catch (err: unknown) {
      setAutoError(err instanceof Error ? err.message : 'Unable to prepare this full lesson right now.');
    } finally {
      setAutoLoading(false);
    }
  }, [academy.title, chapter.title, levelName, subject.name, topic.lesson, topic.title, topic.titleTe]);

  useEffect(() => {
    setAutoTopic(null);
    setAutoError('');
    if (!topic.lesson) {
      void loadFullLessonAutomatically();
    }
  }, [topic.id, topic.lesson, loadFullLessonAutomatically]);

  const effectiveTopic = topic.lesson ? topic : autoTopic;
  const lesson = effectiveTopic?.lesson;

  const handleCheckWritten = async (qId: string, question: string, sampleAnswer: string) => {
    const studentAnswer = (writtenInputs[qId] || '').trim();
    if (!studentAnswer) return;
    setCheckingId(qId);
    setCheckError('');
    try {
      const res = await fetch('/api/ai/check-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          studentAnswer,
          sampleAnswer,
          context: {
            academy: academy.title,
            level: levelName,
            subject: subject.name,
            chapter: chapter.title,
            topic: topic.title,
            language,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to check answer.');
      setWrittenCheck((prev) => ({
        ...prev,
        [qId]: {
          status: data.status,
          score: data.scoreOutOfFive,
          feedbackEn: data.feedbackEn,
          feedbackTe: data.feedbackTe,
        },
      }));
    } catch (err: unknown) {
      setCheckError(err instanceof Error ? err.message : 'Error checking answer with AI Teacher.');
    } finally {
      setCheckingId(null);
    }
  };

  if (!lesson) {
    const previewKind = pickVisualKind(subject.name, topic.title);
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-gentle-rise">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to {subject.name}
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <EducationalVisual
            kind={previewKind}
            caption={{ en: topic.title, te: topic.titleTe }}
            language={language}
          />
          <div className="p-6 sm:p-8 space-y-5">
            <div className="text-xs text-slate-500">
              {levelName} · {subject.name} · {topic.difficulty}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">{topic.title}</h1>
              <p className="text-lg font-telugu text-slate-700 mt-1">{topic.titleTe}</p>
            </div>

            {autoLoading ? (
              <div className="flex items-center gap-3 rounded-xl bg-sky-50 border border-sky-200 p-4 text-sm text-sky-950">
                <Loader2 className="w-5 h-5 animate-spin shrink-0 text-sky-700" />
                <div className="space-y-0.5">
                  <div className="font-semibold">
                    Preparing full bilingual lesson, examples, activity questions, MCQs &amp; Q&amp;A...
                  </div>
                  <div className="text-xs font-telugu text-sky-800">
                    ఈ పాఠం కోసం పూర్తి వివరణ, ఉదాహరణలు, కార్యాచరణ ప్రశ్నలు, MCQలు &amp; జవాబులు సిద్ధమవుతున్నాయి...
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {autoError && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-xs sm:text-sm text-rose-900">
                    {autoError}
                  </div>
                )}
                {topic.summary?.en && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700 space-y-1">
                    <p>{topic.summary.en}</p>
                    <p className="font-telugu text-slate-600">{topic.summary.te}</p>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              {!autoLoading && (
                <button
                  type="button"
                  onClick={() => void loadFullLessonAutomatically()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-sky-700 text-white hover:bg-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" /> Prepare Full Lesson
                </button>
              )}
              <button
                type="button"
                onClick={onOpenAI}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" /> Ask AI Teacher
              </button>
              <button
                type="button"
                onClick={() => onOpenPrint('syllabus')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Print / PDF Syllabus
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalQuiz = lesson.quiz.length;
  const quizScore = lesson.quiz.reduce(
    (sum, q) => sum + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
    0,
  );
  const quizPercent = Math.round((quizScore / Math.max(1, totalQuiz)) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-gentle-rise">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> {subject.name}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {/* Language Toggle */}
          <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200 text-xs">
            {([
              { id: 'both', label: 'Both' },
              { id: 'english', label: 'English' },
              { id: 'telugu', label: 'తెలుగు' },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onLanguageChange(item.id)}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                  language === item.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenPrint(topic.printableType === 'worksheet' ? 'worksheet' : 'lesson')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" /> Print / PDF
          </button>

          <button
            type="button"
            onClick={onOpenAI}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 hover:bg-slate-800 text-white whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" /> Ask AI Teacher
          </button>
        </div>
      </div>

      {/* Lesson Title Header */}
      <header className="space-y-2 pb-5 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{levelName}</span>
          <span aria-hidden="true">·</span>
          <span>{chapter.title}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.syllabusSource}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.durationMinutes} min</span>
          {progress?.mastered && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <Award className="w-3.5 h-3.5" /> Mastered ({progress.percent}%)
              </span>
            </>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 text-balance">
          {topic.title}
        </h1>
        {language !== 'english' && (
          <p className="text-lg font-telugu text-slate-700">{topic.titleTe}</p>
        )}
      </header>

      {/* Safety Banner if applicable */}
      {lesson.safetyNote && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-sm text-amber-950">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-700" />
          <div className="space-y-1">
            {language !== 'telugu' && <p className="font-medium">{lesson.safetyNote.en}</p>}
            {language !== 'english' && <p className="font-telugu text-xs sm:text-sm">{lesson.safetyNote.te}</p>}
          </div>
        </div>
      )}

      {/* 7-Stage Learning Cycle Navigation */}
      <nav
        aria-label="Lesson learning cycle"
        className="flex items-center gap-1.5 overflow-x-auto pb-1 no-print"
      >
        {STAGES.map((st, idx) => {
          const Icon = st.icon;
          const active = stage === st.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setStage(st.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className="font-mono text-[10px] opacity-70">{idx + 1}</span>
              <Icon className="w-3.5 h-3.5" />
              {st.label}
            </button>
          );
        })}
      </nav>

      {/* Active Stage Content */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
        {stage === 'learn' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 mb-3">Learning Objectives</h2>
              <ul className="space-y-2 text-sm text-slate-700">
                {lesson.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <div>
                      {language !== 'telugu' && <p>{obj.en}</p>}
                      {language !== 'english' && <p className="font-telugu text-slate-600">{obj.te}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-100 space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900">Topic Introduction</h2>
              {language !== 'telugu' && <p className="text-base text-slate-700 leading-relaxed max-w-[70ch]">{lesson.introduction.en}</p>}
              {language !== 'english' && <p className="text-base font-telugu text-slate-700 max-w-[70ch]">{lesson.introduction.te}</p>}
            </div>

            <div className="pt-5 border-t border-slate-100 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base sm:text-lg font-display font-bold text-slate-900">
                  Interactive Lesson Diagram &amp; Picture
                </h2>
                <button
                  type="button"
                  onClick={() => setStage('see')}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-2 cursor-pointer"
                >
                  Open Full Screen View →
                </button>
              </div>
              <EducationalVisual
                kind={lesson.visual.kind}
                caption={lesson.visual.caption}
                labels={lesson.visual.labels}
                scaleCm={lesson.visual.scaleCm}
                language={language}
                compact
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStage('see')}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
              >
                Next: Understand Full Steps →
              </button>
            </div>
          </div>
        )}

        {stage === 'see' && (
          <div className="space-y-5">
            <h2 className="text-lg font-display font-bold text-slate-900">Visual Learning &amp; Interactive Diagram</h2>
            <EducationalVisual
              kind={lesson.visual.kind}
              caption={lesson.visual.caption}
              labels={lesson.visual.labels}
              scaleCm={lesson.visual.scaleCm}
              language={language}
            />
            <div className="flex flex-wrap justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => onOpenPrint('lesson')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700"
              >
                <Printer className="w-3.5 h-3.5" /> Print This Diagram / Sheet
              </button>
              <button
                type="button"
                onClick={() => setStage('understand')}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
              >
                Next: Understand Steps →
              </button>
            </div>
          </div>
        )}

        {stage === 'understand' && (
          <div className="space-y-6">
            <h2 className="text-lg font-display font-bold text-slate-900">Step-by-Step Teaching Lesson</h2>
            <div className="space-y-5 divide-y divide-slate-100">
              {lesson.steps.map((st, idx) => (
                <div key={idx} className={idx > 0 ? 'pt-5 space-y-2' : 'space-y-2'}>
                  <h3 className="text-base font-bold text-slate-900">
                    {language !== 'telugu' ? st.heading.en : st.heading.te}
                  </h3>
                  {language === 'both' && <p className="text-sm font-telugu text-slate-600">{st.heading.te}</p>}
                  {language !== 'telugu' && <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-[72ch]">{st.body.en}</p>}
                  {language !== 'english' && <p className="text-sm sm:text-base font-telugu text-slate-700 max-w-[72ch]">{st.body.te}</p>}
                  {st.bullets && (
                    <ul className="mt-2 space-y-1 pl-5 list-disc text-sm text-slate-700">
                      {st.bullets.map((b, bi) => (
                        <li key={bi}>
                          {language !== 'telugu' && <span>{b.en}</span>}
                          {language === 'both' && <span className="mx-1.5 text-slate-300">·</span>}
                          {language !== 'english' && <span className="font-telugu text-slate-600">{b.te}</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-slate-200 space-y-2">
              <h3 className="text-base font-bold text-slate-900">Real-Life Examples</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {lesson.realLifeExamples.map((ex, i) => (
                  <li key={i} className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    {language !== 'telugu' && <p>{ex.en}</p>}
                    {language !== 'english' && <p className="font-telugu text-slate-600 mt-1">{ex.te}</p>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStage('practice')}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
              >
                Next: Practice &amp; Activity →
              </button>
            </div>
          </div>
        )}

        {stage === 'practice' && (
          <div className="space-y-6">
            {/* Hands-on Activity / Montessori Guide */}
            <section className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-display font-bold text-emerald-950">
                  Activity: {language !== 'telugu' ? lesson.activity.title.en : lesson.activity.title.te}
                </h2>
                <span className="text-xs font-medium text-emerald-800">
                  {lesson.activity.supervisionLabel}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700">
                <div>
                  <strong className="text-slate-900 block mb-1">Materials Needed</strong>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {lesson.activity.materials.map((m) => <li key={m}>{m}</li>)}
                  </ul>
                </div>
                <div>
                  <strong className="text-slate-900 block mb-1">How to Introduce</strong>
                  <p>{language !== 'telugu' ? lesson.activity.howToIntroduce.en : lesson.activity.howToIntroduce.te}</p>
                </div>
                <div>
                  <strong className="text-slate-900 block mb-1">How the Child Participates</strong>
                  <p>{language !== 'telugu' ? lesson.activity.childParticipation.en : lesson.activity.childParticipation.te}</p>
                </div>
                <div>
                  <strong className="text-slate-900 block mb-1">What the Child Learns &amp; Parent Tip</strong>
                  <p>{language !== 'telugu' ? lesson.activity.whatChildLearns.en : lesson.activity.whatChildLearns.te}</p>
                  <p className="text-xs text-slate-600 mt-1">{language !== 'telugu' ? lesson.activity.parentGuidance.en : lesson.activity.parentGuidance.te}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleActivityDone}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border ${
                  activityDone ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white text-emerald-900 border-emerald-300'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {activityDone ? 'Activity Completed' : 'Mark Activity Done'}
              </button>
            </section>

            {/* Fill in the blanks */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">Fill in the Blanks</h3>
              {lesson.fillBlanks.map((fb) => {
                const val = (blankInputs[fb.id] || '').trim();
                const isCorrect = val.toLowerCase() === fb.answer.toLowerCase();
                return (
                  <div key={fb.id} className="rounded-lg border border-slate-200 p-4 space-y-2 text-sm">
                    {language !== 'telugu' && <p className="text-slate-800">{fb.sentence.en}</p>}
                    {language !== 'english' && <p className="font-telugu text-slate-600">{fb.sentence.te}</p>}
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={blankInputs[fb.id] || ''}
                        onChange={(e) => setBlankInputs((p) => ({ ...p, [fb.id]: e.target.value }))}
                        placeholder="Type your answer..."
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
                      />
                      {blanksChecked && (
                        <span className={`text-xs font-semibold ${isCorrect ? 'text-emerald-700' : 'text-amber-700'}`}>
                          {isCorrect ? 'Correct!' : `Answer: ${fb.answer}`}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
              <button
                type="button"
                onClick={() => setBlanksChecked(true)}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50"
              >
                Check Blanks
              </button>
            </section>

            {/* Match the following */}
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">Match Reference Table</h3>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden text-sm">
                {lesson.matchPairs.map((m) => (
                  <div key={m.id} className="grid grid-cols-2 bg-white">
                    <div className="px-4 py-2.5 font-medium text-slate-900 border-r border-slate-100">{m.left}</div>
                    <div className="px-4 py-2.5 text-slate-600">{m.right}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Written Q&A with optional AI Checker */}
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">Short / Long Answer Practice</h3>
              {checkError && <p className="text-xs text-red-700">{checkError}</p>}
              {lesson.writtenQuestions.map((wq) => {
                const evalResult = writtenCheck[wq.id];
                return (
                  <div key={wq.id} className="rounded-lg border border-slate-200 p-4 space-y-2 text-sm">
                    <p className="font-semibold text-slate-900">
                      {language !== 'telugu' ? wq.question.en : wq.question.te}
                    </p>
                    {language === 'both' && <p className="font-telugu text-slate-600">{wq.question.te}</p>}
                    <textarea
                      rows={wq.type === 'long' ? 3 : 2}
                      value={writtenInputs[wq.id] || ''}
                      onChange={(e) => setWrittenInputs((p) => ({ ...p, [wq.id]: e.target.value }))}
                      placeholder="Write your answer in English or Telugu..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={checkingId === wq.id || !(writtenInputs[wq.id] || '').trim()}
                        onClick={() => handleCheckWritten(wq.id, wq.question.en, wq.sampleAnswer.en)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white disabled:opacity-40"
                      >
                        {checkingId === wq.id && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        Check with AI Teacher
                      </button>
                      <details className="text-xs text-slate-600">
                        <summary className="cursor-pointer font-medium hover:text-slate-900">Show Sample Answer</summary>
                        <div className="mt-1 p-2 rounded bg-slate-50 border border-slate-200">
                          <p>{wq.sampleAnswer.en}</p>
                          <p className="font-telugu text-slate-600 mt-0.5">{wq.sampleAnswer.te}</p>
                        </div>
                      </details>
                    </div>
                    {evalResult && (
                      <div className="rounded-lg bg-sky-50 border border-sky-200 p-3 text-xs space-y-1">
                        <div className="font-bold text-sky-900">
                          {evalResult.status} · Score: {evalResult.score}/5
                        </div>
                        <p className="text-slate-700">{evalResult.feedbackEn}</p>
                        <p className="font-telugu text-slate-700">{evalResult.feedbackTe}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          </div>
        )}

        {stage === 'think' && (
          <div className="space-y-5">
            <h2 className="text-lg font-display font-bold text-slate-900">Think Deeper</h2>
            <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-6 space-y-2">
              {language !== 'telugu' && <p className="text-lg font-semibold text-indigo-950">{lesson.thinkPrompt.en}</p>}
              {language !== 'english' && <p className="text-base font-telugu text-indigo-900">{lesson.thinkPrompt.te}</p>}
            </div>
            <p className="text-sm text-slate-600">
              Discuss your reasoning aloud with a parent, classmate, or open the AI Teacher to explore your idea further!
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenAI}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50"
              >
                <MessageSquare className="w-4 h-4" /> Discuss with AI Teacher
              </button>
              <button
                type="button"
                onClick={() => setStage('remember')}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
              >
                Next: Revision Notes →
              </button>
            </div>
          </div>
        )}

        {stage === 'remember' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-display font-bold text-slate-900">Quick Revision Notes</h2>
              <button
                type="button"
                onClick={() => onOpenPrint('revision')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50"
              >
                <Printer className="w-3.5 h-3.5" /> Print Revision Sheet
              </button>
            </div>
            <ul className="space-y-3">
              {lesson.revisionNotes.map((rn, idx) => (
                <li key={idx} className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-sm">
                  {language !== 'telugu' && <p className="font-semibold text-slate-900">{rn.en}</p>}
                  {language !== 'english' && <p className="font-telugu text-slate-700 mt-1">{rn.te}</p>}
                </li>
              ))}
            </ul>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStage('test')}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
              >
                Ready for Quiz Test →
              </button>
            </div>
          </div>
        )}

        {stage === 'test' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-display font-bold text-slate-900">Chapter Mastery Test</h2>
                <p className="text-xs text-slate-500">Score 70% or higher to officially earn Mastery for this topic.</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenPrint('answers')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50"
              >
                <Printer className="w-3.5 h-3.5" /> Print Answer Key
              </button>
            </div>

            <div className="space-y-5">
              {lesson.quiz.map((q, qi) => (
                <div key={q.id} className="rounded-xl border border-slate-200 p-5 space-y-3">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {qi + 1}. {language !== 'telugu' ? q.question.en : q.question.te}
                    </p>
                    {language === 'both' && <p className="text-sm font-telugu text-slate-600 mt-0.5">{q.question.te}</p>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => {
                      const chosen = quizAnswers[q.id] === oi;
                      const isCorrect = oi === q.correctIndex;
                      let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';
                      if (quizSubmitted) {
                        if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (chosen) btnStyle = 'bg-red-50 border-red-400 text-red-900';
                      } else if (chosen) {
                        btnStyle = 'bg-sky-50 border-sky-600 text-sky-900 font-semibold';
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => setQuizAnswers((p) => ({ ...p, [q.id]: oi }))}
                          className={`text-left text-sm rounded-lg border px-3.5 py-2.5 transition-colors ${btnStyle}`}
                        >
                          {language !== 'telugu' ? opt.en : opt.te}
                          {language === 'both' && opt.te !== opt.en && (
                            <span className="block text-xs font-telugu opacity-80">{opt.te}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="text-xs rounded-lg bg-slate-50 border border-slate-200 p-3 text-slate-700">
                      <strong>Explanation:</strong>{' '}
                      {language !== 'telugu' && <span>{q.explanation.en}</span>}
                      {language !== 'english' && <p className="font-telugu mt-0.5">{q.explanation.te}</p>}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!quizSubmitted ? (
              <button
                type="button"
                disabled={Object.keys(quizAnswers).length < lesson.quiz.length}
                onClick={() => {
                  setQuizSubmitted(true);
                  onQuizSubmitted(quizScore, totalQuiz);
                }}
                className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40"
              >
                Submit Test &amp; Check Score
              </button>
            ) : (
              <div className={`rounded-xl border p-5 flex flex-wrap items-center justify-between gap-4 ${
                quizPercent >= 70 ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}>
                <div>
                  <div className="text-base font-display font-bold">
                    Score: {quizScore} / {totalQuiz} ({quizPercent}%) —{' '}
                    {quizPercent >= 70 ? 'Topic Mastered!' : 'Good try — review notes & retry!'}
                  </div>
                  <p className="text-xs mt-0.5">
                    {quizPercent >= 70
                      ? 'Your progress has been saved to this device toward your academy certificate.'
                      : 'Review the explanations above, then click Retake Test to reach 70%+.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuizSubmitted(false);
                    setQuizAnswers({});
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-current bg-white/80 hover:bg-white"
                >
                  Retake Test
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
