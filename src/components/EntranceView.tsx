import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  FileText,
  Lightbulb,
  MessageSquare,
  Printer,
  Share2,
  Shield,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ACADEMY_IMAGES } from '../data/academies.ts';
import {
  AISSEE_CLASS6_PATTERN,
  AISSEE_CLASS9_PATTERN,
  ENTRANCE_ACTIVITY_QUESTIONS,
  ENTRANCE_FULL_LESSONS,
  ENTRANCE_PAPERS,
  ENTRANCE_SYLLABUS_GROUPS,
  JNVST_CLASS6_PATTERN,
  JNVST_CLASS9_PATTERN,
  type EntranceExamId,
  type EntrancePaper,
} from '../data/entranceData.ts';
import type { SubjectOrCourse, Topic, VisualKind } from '../data/types.ts';
import { buildGeneratedTopicKey } from '../utils/generatedLessons.ts';
import { SafeImage } from './SafeImage.tsx';

interface EntranceGeneratedRequest {
  board: string;
  levelName: string;
  subject: SubjectOrCourse;
  chapterTitle: string;
  chapterTitleTe?: string;
  bookGroup?: string;
}

interface EntranceViewProps {
  cachedLessonKeys?: Set<string>;
  onBackHome: () => void;
  onOpenLesson: (topic: Topic) => void;
  onOpenGeneratedLesson?: (req: EntranceGeneratedRequest) => void;
  onOpenAI: (level: string, subject: string, topic: string) => void;
  onShare: () => void;
}

type EntranceTab = 'syllabus' | 'lessons' | 'activity' | 'practice' | 'previous';

function visualKindToImage(kind?: VisualKind): string {
  switch (kind) {
    case 'image-languages':
      return ACADEMY_IMAGES.booksLanguages;
    case 'image-light-prism':
      return ACADEMY_IMAGES.lightPrism;
    case 'image-geography':
      return ACADEMY_IMAGES.geographyEarth;
    case 'image-geometry':
      return ACADEMY_IMAGES.geometryMath;
    case 'image-robotics-sensors':
    case 'svg-ai-patterns':
      return ACADEMY_IMAGES.roboticsSensors;
    case 'image-ohms-circuit':
      return ACADEMY_IMAGES.ohmsCircuit;
    default:
      return ACADEMY_IMAGES.navodayaSainik;
  }
}

export function EntranceView({
  cachedLessonKeys,
  onBackHome,
  onOpenLesson,
  onOpenGeneratedLesson,
  onOpenAI,
  onShare,
}: EntranceViewProps) {
  const [tab, setTab] = useState<EntranceTab>('syllabus');
  const [examFilter, setExamFilter] = useState<EntranceExamId>('JNVST');
  const [levelFilter, setLevelFilter] = useState<'Class 6' | 'Class 9'>('Class 6');
  const [activePaper, setActivePaper] = useState<EntrancePaper | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [revealedActivities, setRevealedActivities] = useState<Record<string, boolean>>({});

  const activePattern =
    examFilter === 'JNVST'
      ? levelFilter === 'Class 6' ? JNVST_CLASS6_PATTERN : JNVST_CLASS9_PATTERN
      : levelFilter === 'Class 6' ? AISSEE_CLASS6_PATTERN : AISSEE_CLASS9_PATTERN;

  const totalQs = activePattern.reduce((sum, r) => sum + r.questions, 0);
  const totalMarks = activePattern.reduce((sum, r) => sum + r.marks, 0);

  const filteredSyllabus = ENTRANCE_SYLLABUS_GROUPS.filter(
    (g) => g.exam === examFilter && g.level === levelFilter,
  );

  const totalSyllabusTopics = ENTRANCE_SYLLABUS_GROUPS.reduce((sum, g) => sum + g.topics.length, 0);
  const practicePapers = ENTRANCE_PAPERS.filter((p) => p.category === 'practice');
  const previousPapers = ENTRANCE_PAPERS.filter((p) => p.category === 'previous_pattern');

  const startPaper = (paper: EntrancePaper) => {
    setActivePaper(paper);
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const paperScore = activePaper
    ? activePaper.questions.filter((q) => answers[q.id] === q.correctIndex).length
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 animate-gentle-rise">
      {/* Top Back & Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={() => {
            if (activePaper) {
              setActivePaper(null);
            } else {
              onBackHome();
            }
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> {activePaper ? 'Back to Papers' : 'All Academies'}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenAI(`${examFilter} ${levelFilter}`, 'Navodaya & Sainik Mentor', 'Ask any question or study tip')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 hover:bg-slate-800 text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" /> Ask AI Mentor
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print / PDF
          </button>
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" /> WhatsApp Share
          </button>
        </div>
      </div>

      {/* Active Interactive Paper Runner */}
      {activePaper ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 pb-4 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
              <span>{activePaper.exam} · {activePaper.targetClass} · {activePaper.yearLabel}</span>
              <span className="font-mono tabular-nums">{activePaper.questions.length} Questions · {activePaper.durationMinutes} min</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900">{activePaper.title}</h1>
            <p className="text-sm font-telugu text-slate-700">{activePaper.titleTe}</p>
            <p className="text-xs text-amber-800 pt-1">{activePaper.disclaimerNote}</p>
          </div>

          {submitted && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-emerald-900">
                <Trophy className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <div className="text-sm font-bold">
                    Score: {paperScore} / {activePaper.questions.length} (
                    {Math.round((paperScore / activePaper.questions.length) * 100)}%)
                  </div>
                  <div className="text-xs font-telugu">
                    మీ స్కోర్: {paperScore}/{activePaper.questions.length} — ప్రతి ప్రశ్నకు వివరణ కింద చూడండి.
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 cursor-pointer"
              >
                Retake Paper
              </button>
            </div>
          )}

          <div className="space-y-5">
            {activePaper.questions.map((q, idx) => {
              const chosen = answers[q.id];
              const isCorrect = submitted && chosen === q.correctIndex;
              const isWrong = submitted && chosen !== undefined && chosen !== q.correctIndex;
              return (
                <div key={q.id} className="rounded-xl border border-slate-200 p-4 space-y-3 print-avoid-break">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-mono text-slate-500">
                        Q{idx + 1} · {q.section}
                      </div>
                      <div className="text-sm font-semibold text-slate-900">{q.question.en}</div>
                      <div className="text-xs font-telugu text-slate-600">{q.question.te}</div>
                    </div>
                    {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                    {isWrong && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => {
                      const selected = chosen === oi;
                      const showRight = submitted && oi === q.correctIndex;
                      const showWrong = submitted && selected && oi !== q.correctIndex;
                      return (
                        <button
                          key={opt.en}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                          className={`text-left px-3 py-2 rounded-lg border text-xs sm:text-sm transition-colors ${
                            showRight
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                              : showWrong
                                ? 'border-rose-400 bg-rose-50 text-rose-900'
                                : selected
                                  ? 'border-slate-900 bg-slate-900 text-white'
                                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                          }`}
                        >
                          <span className="font-mono font-semibold mr-2">{String.fromCharCode(65 + oi)}.</span>
                          <span>{opt.en}</span>
                          {opt.te !== opt.en && (
                            <span className="font-telugu opacity-80 ml-1.5">({opt.te})</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-700 space-y-0.5">
                      <div>
                        <strong className="text-slate-900">Solution:</strong> {q.explanation.en}
                      </div>
                      <div className="font-telugu text-slate-600">{q.explanation.te}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
              <span className="text-xs text-slate-500">
                Answered: {Object.keys(answers).length} / {activePaper.questions.length}
              </span>
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
              >
                Submit &amp; Check Answers
              </button>
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Hero Banner */}
          <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden grid lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                  <Shield className="w-4 h-4" /> Dedicated Competitive Entrance Academy
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 text-balance">
                  Navodaya (JNVST) &amp; Sainik School (AISSEE)
                </h1>
                <p className="text-base font-telugu text-slate-700">
                  నవోదయ &amp; సైనిక్ స్కూల్ — పూర్తి సిలబస్, చిత్రాలు, కార్యాచరణ ప్రశ్నలు, పాఠాలు &amp; మోడల్ పేపర్లు
                </p>
                <p className="text-sm text-slate-600 leading-relaxed max-w-[60ch]">
                  Complete subject-wise Class 6 &amp; Class 9 syllabus with pictures, worked examples, activity-based questions, bilingual interactive lessons (every topic opens a full lesson!), mock tests, and previous-year pattern papers.
                </p>
              </div>
              <div className="grid grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-xs">
                <div>
                  <div className="text-slate-500">Full Topics</div>
                  <div className="text-lg font-mono tabular-nums font-bold text-slate-900">{totalSyllabusTopics}</div>
                </div>
                <div>
                  <div className="text-slate-500">Illustrated</div>
                  <div className="text-lg font-mono tabular-nums font-bold text-emerald-700">{ENTRANCE_FULL_LESSONS.length}</div>
                </div>
                <div>
                  <div className="text-slate-500">Activity Qs</div>
                  <div className="text-lg font-mono tabular-nums font-bold text-amber-700">{ENTRANCE_ACTIVITY_QUESTIONS.length}</div>
                </div>
                <div>
                  <div className="text-slate-500">Papers</div>
                  <div className="text-lg font-mono tabular-nums font-bold text-indigo-700">{ENTRANCE_PAPERS.length}</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 min-h-[240px] bg-slate-100">
              <SafeImage
                src={ACADEMY_IMAGES.navodayaSainik}
                alt="Two proud smiling Indian students in blue blazers beside books, geometry tools, clock, and gold merit trophy."
                className="w-full h-full object-cover object-[center_20%]"
                fallbackTitle="Navodaya & Sainik School"
              />
            </div>
          </section>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 no-print">
            {[
              { id: 'syllabus' as const, label: 'Full Syllabus', te: 'సిలబస్', Icon: Shield },
              { id: 'lessons' as const, label: 'Illustrated Lessons', te: 'పాఠాలు', Icon: BookOpen },
              { id: 'activity' as const, label: 'Activity-Based Qs', te: 'కార్యాచరణ ప్రశ్నలు', Icon: Lightbulb },
              { id: 'practice' as const, label: 'Practice Papers', te: 'ప్రాక్టీస్', Icon: ClipboardCheck },
              { id: 'previous' as const, label: 'Pattern Papers', te: 'పాత సరళి', Icon: FileText },
            ].map(({ id, label, te, Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                  <span className="hidden lg:inline font-telugu opacity-75">({te})</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Syllabus & Pattern with Pictures */}
          {tab === 'syllabus' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {(['JNVST', 'AISSEE'] as const).map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => setExamFilter(ex)}
                      className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer ${
                        examFilter === ex
                          ? ex === 'JNVST'
                            ? 'bg-indigo-700 text-white border-transparent'
                            : 'bg-amber-700 text-white border-transparent'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {ex === 'JNVST' ? 'Navodaya (JNVST)' : 'Sainik School (AISSEE)'}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {(['Class 6', 'Class 9'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevelFilter(lvl)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                        levelFilter === lvl
                          ? 'bg-slate-900 text-white border-transparent'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {lvl} Entry
                    </button>
                  ))}
                </div>
              </div>

              {/* Exam Pattern Table */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto">
                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900">
                    {examFilter === 'JNVST' ? 'Navodaya JNVST' : 'Sainik School AISSEE'} · {levelFilter} Exam Pattern
                  </h2>
                  <span className="font-mono text-xs text-slate-600">
                    Total: {totalQs} Qs · {totalMarks} Marks
                  </span>
                </div>
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Section</th>
                      <th className="px-4 py-2.5 font-semibold">Questions</th>
                      <th className="px-4 py-2.5 font-semibold">Marks</th>
                      <th className="px-4 py-2.5 font-semibold hidden md:table-cell">Focus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activePattern.map((row) => (
                      <tr key={row.section}>
                        <td className="px-4 py-2.5">
                          <div className="font-semibold text-slate-900">{row.section}</div>
                          <div className="text-xs font-telugu text-slate-600">{row.sectionTe}</div>
                        </td>
                        <td className="px-4 py-2.5 font-mono tabular-nums">{row.questions}</td>
                        <td className="px-4 py-2.5 font-mono tabular-nums font-semibold">{row.marks}</td>
                        <td className="px-4 py-2.5 text-slate-600 hidden md:table-cell">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Subject-Wise Picture Cards with Full Lesson Buttons */}
              <div className="grid md:grid-cols-2 gap-5">
                {filteredSyllabus.map((group) => {
                  const boardLabel = `${group.exam} ${group.level}`;
                  const pseudoSubject: SubjectOrCourse = {
                    id: group.id,
                    name: group.sectionTitle,
                    nameTe: group.sectionTitleTe,
                    shortDesc: `${group.exam} ${group.level} subject syllabus with full bilingual lessons, examples, activity questions & MCQs.`,
                    shortDescTe: group.sectionTitleTe,
                    chapters: [],
                  };
                  return (
                    <div key={group.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                      <div className="relative h-40 bg-slate-100 border-b border-slate-200 overflow-hidden">
                        <SafeImage
                          src={group.image}
                          alt={group.imageAlt}
                          className="w-full h-full object-cover object-[center_25%]"
                          fallbackTitle={group.sectionTitle}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-3.5 text-white flex items-end justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm sm:text-base font-bold leading-snug">{group.sectionTitle}</h3>
                            <p className="text-xs font-telugu text-white/90 truncate">{group.sectionTitleTe}</p>
                          </div>
                          <span className="font-mono text-[11px] bg-white/20 backdrop-blur px-2 py-0.5 rounded shrink-0">
                            {group.topics.length} topics
                          </span>
                        </div>
                      </div>

                      <ul className="divide-y divide-slate-100">
                        {group.topics.map((t, idx) => {
                          const cacheKey = buildGeneratedTopicKey(boardLabel, group.level, group.sectionTitle, t.en);
                          const isSaved = Boolean(cachedLessonKeys?.has(cacheKey));
                          return (
                            <li key={t.en} className="px-3.5 py-2.5 flex items-center justify-between gap-2 hover:bg-slate-50">
                              <div className="flex items-start gap-2 min-w-0">
                                <span className="font-mono text-[11px] font-semibold text-slate-400 pt-0.5 shrink-0">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <div className="min-w-0">
                                  <div className="text-xs sm:text-sm font-medium text-slate-900">{t.en}</div>
                                  <div className="text-[11px] font-telugu text-slate-600">{t.te}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                {onOpenGeneratedLesson && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onOpenGeneratedLesson({
                                        board: boardLabel,
                                        levelName: group.level,
                                        subject: pseudoSubject,
                                        chapterTitle: t.en,
                                        chapterTitleTe: t.te,
                                        bookGroup: `${group.exam} ${group.level} — ${group.sectionTitle}`,
                                      })
                                    }
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                                      isSaved
                                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                                        : 'bg-slate-900 text-white hover:bg-slate-800'
                                    }`}
                                  >
                                    {isSaved ? (
                                      <>
                                        <BookOpen className="w-3 h-3" /> Open
                                      </>
                                    ) : (
                                      <>
                                        <Sparkles className="w-3 h-3" /> Full Lesson
                                      </>
                                    )}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => onOpenAI(boardLabel, group.sectionTitle, t.en)}
                                  title="Ask AI Teacher"
                                  aria-label={`Ask AI about ${t.en}`}
                                  className="p-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                                >
                                  <MessageSquare className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Full Illustrated Lessons (6 Complete Lessons with Pictures) */}
          {tab === 'lessons' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ENTRANCE_FULL_LESSONS.map((topic) => (
                <article
                  key={topic.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:shadow-sm transition-shadow"
                >
                  <div className="relative h-44 bg-slate-100 border-b border-slate-200 overflow-hidden">
                    <SafeImage
                      src={visualKindToImage(topic.lesson?.visual.kind)}
                      alt={topic.title}
                      className="w-full h-full object-cover object-[center_25%]"
                      fallbackTitle={topic.title}
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-semibold">
                      Full Lesson · {topic.durationMinutes} min
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">{topic.title}</h3>
                      <p className="text-xs font-telugu text-slate-600">{topic.titleTe}</p>
                      <p className="text-xs text-slate-600 pt-1 line-clamp-3">{topic.lesson?.introduction.en}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(topic)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Start Complete Lesson
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* TAB 3: Activity-Based Questions (Hands-On Scenarios + Reveal Solutions) */}
          {tab === 'activity' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950">
                <strong>Hands-On Activity-Based Questions (కార్యాచరణ ఆధారిత ప్రశ్నలు):</strong>{' '}
                Do each mini observation or paper test first, then tap <strong>Reveal Answer &amp; Tip</strong> to verify!
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {ENTRANCE_ACTIVITY_QUESTIONS.map((act) => {
                  const revealed = Boolean(revealedActivities[act.id]);
                  return (
                    <article
                      key={act.id}
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
                    >
                      <div className="relative h-44 bg-slate-100 border-b border-slate-200 overflow-hidden">
                        <SafeImage
                          src={act.image}
                          alt={act.imageAlt}
                          className="w-full h-full object-cover object-[center_25%]"
                          fallbackTitle={act.title.en}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                          <div className="text-[10px] font-semibold text-white/85">
                            {act.exam} · {act.subject}
                          </div>
                          <h3 className="text-sm font-bold leading-snug">{act.title.en}</h3>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3 text-xs">
                        <div className="space-y-2">
                          <div className="font-telugu font-semibold text-slate-700">{act.title.te}</div>
                          <div className="text-slate-500">
                            <strong className="text-slate-700">Materials:</strong> {act.materials}
                          </div>
                          <p className="text-slate-700 leading-relaxed">{act.scenario.en}</p>
                          <p className="font-telugu text-slate-600 leading-relaxed">{act.scenario.te}</p>
                          <ul className="space-y-1 pl-3 border-l-2 border-slate-200 text-slate-600">
                            {act.taskSteps.map((s) => (
                              <li key={s.en}>
                                <div>{s.en}</div>
                                <div className="font-telugu text-[11px]">{s.te}</div>
                              </li>
                            ))}
                          </ul>
                          <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                            <div className="font-bold text-slate-900">Q: {act.question.en}</div>
                            <div className="font-telugu text-slate-700">{act.question.te}</div>
                          </div>

                          {revealed && (
                            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 space-y-1 text-emerald-950">
                              <div className="font-bold">Answer: {act.solution.en}</div>
                              <div className="font-telugu">{act.solution.te}</div>
                              <div className="text-[11px] pt-1 border-t border-emerald-200">
                                <strong>Exam Tip:</strong> {act.examTip.en} ({act.examTip.te})
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedActivities((prev) => ({ ...prev, [act.id]: !prev[act.id] }))
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            {revealed ? 'Hide Answer' : 'Reveal Answer & Tip'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenAI(act.exam, act.subject, act.title.en)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold hover:bg-slate-50 cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> Ask AI
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4 & TAB 5: Practice Papers & Previous-Year Pattern Papers */}
          {(tab === 'practice' || tab === 'previous') && (
            <div className="space-y-4">
              {tab === 'previous' && (
                <p className="text-xs text-slate-600 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5">
                  These are original bilingual question papers modeled faithfully on official 2024–2025 JNVST &amp; AISSEE exam patterns and syllabus weights (not copyrighted scanned board PDFs).
                </p>
              )}
              <div className="grid md:grid-cols-2 gap-4">
                {(tab === 'practice' ? practicePapers : previousPapers).map((paper) => (
                  <article
                    key={paper.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4 hover:shadow-sm"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">
                          {paper.exam} · {paper.targetClass} · {paper.yearLabel}
                        </span>
                        <span className="font-mono tabular-nums">{paper.questions.length} Qs · {paper.durationMinutes}m</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{paper.title}</h3>
                      <p className="text-xs font-telugu text-slate-600">{paper.titleTe}</p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => startPaper(paper)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg text-white cursor-pointer ${
                          paper.exam === 'JNVST' ? 'bg-indigo-700 hover:bg-indigo-800' : 'bg-amber-700 hover:bg-amber-800'
                        }`}
                      >
                        <ClipboardCheck className="w-3.5 h-3.5" /> Start Paper
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenAI(`${paper.exam} ${paper.targetClass}`, 'Exam Paper Review', paper.title)}
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> Ask AI Tips
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
