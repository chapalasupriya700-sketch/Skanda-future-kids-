import { useState } from 'react';
import { ArrowLeft, Printer, Award, CheckCircle2, BookOpen, Clock, MessageSquare, Share2, Search, Camera, Sparkles, Layers } from 'lucide-react';
import type { Academy, Chapter, StudentProgressState, SubjectOrCourse, Topic } from '../data/types.ts';
import { getAcademyStats, getAllTopicsInAcademy, getSubjectVisual } from '../data/academies.ts';
import { EDUCATION_BOARDS, getBoardSubjectGuide, getBoardTotalChapters, type EducationBoardId } from '../data/boardSyllabi.ts';
import { getSubjectVisualPack } from '../data/subjectDiagrams.ts';
import { buildGeneratedTopicKey } from '../utils/generatedLessons.ts';
import { SafeImage } from './SafeImage.tsx';
import { EducationalVisual } from './EducationalVisual.tsx';

interface GeneratedLessonRequest {
  board: string;
  levelName: string;
  subject: SubjectOrCourse;
  chapterTitle: string;
  chapterTitleTe?: string;
  bookGroup?: string;
}

interface AcademyViewProps {
  academy: Academy;
  progress: StudentProgressState;
  cachedLessonKeys?: Set<string>;
  onBackHome: () => void;
  onOpenTopic: (levelName: string, subject: SubjectOrCourse, chapter: Chapter, topic: Topic) => void;
  onOpenGeneratedLesson?: (req: GeneratedLessonRequest) => void;
  onPrintSyllabus: (levelName: string, subject?: SubjectOrCourse) => void;
  onOpenCertificate: () => void;
  onOpenAI: (levelName: string, subject: SubjectOrCourse, topicHint?: string) => void;
  onShare?: () => void;
}

export function AcademyView({
  academy,
  progress,
  cachedLessonKeys,
  onBackHome,
  onOpenTopic,
  onOpenGeneratedLesson,
  onPrintSyllabus,
  onOpenCertificate,
  onOpenAI,
  onShare,
}: AcademyViewProps) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [selectedBoard, setSelectedBoard] = useState<EducationBoardId>('AP_SCERT');
  const [boardSearch, setBoardSearch] = useState('');
  const [activeDiagramIdx, setActiveDiagramIdx] = useState(0);
  const activeLevel = academy.levels[levelIdx] || academy.levels[0];
  const [selectedSubjectId, setSelectedSubjectId] = useState(activeLevel.subjects[0]?.id || '');

  const isSchoolBoardLevel = academy.id === 'school' && activeLevel.id !== 'extra-all-subjects';

  const currentSubject =
    activeLevel.subjects.find((s) => s.id === selectedSubjectId) || activeLevel.subjects[0];

  const stats = getAcademyStats(academy);
  const allTopics = getAllTopicsInAcademy(academy);
  const masteredCount = allTopics.filter((t) => progress.topicProgress[t.id]?.mastered).length;
  const schoolBoardTotal =
    academy.id === 'school'
      ? getBoardTotalChapters(selectedBoard, academy.levels.filter((l) => l.id !== 'extra-all-subjects'))
      : 0;

  const handleLevelSwitch = (idx: number) => {
    setLevelIdx(idx);
    setBoardSearch('');
    setActiveDiagramIdx(0);
    const nextLevel = academy.levels[idx];
    if (nextLevel?.subjects[0]) {
      setSelectedSubjectId(nextLevel.subjects[0].id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 animate-gentle-rise">
      {/* Back & Utility Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> All Four Academies
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenAI(activeLevel.name, currentSubject, 'Scan textbook page or ask AI')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" /> Scan Book / AI
          </button>
          <button
            type="button"
            onClick={() => onPrintSyllabus(activeLevel.name, currentSubject)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" /> Print / POS / PDF
          </button>
          {onShare && (
            <button
              type="button"
              onClick={onShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white whitespace-nowrap shrink-0"
            >
              <Share2 className="w-3.5 h-3.5" /> WhatsApp Share
            </button>
          )}
          <button
            type="button"
            onClick={onOpenCertificate}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 whitespace-nowrap shrink-0"
          >
            <Award className="w-3.5 h-3.5" /> Certificate ({masteredCount}/{stats.completeLessons})
          </button>
        </div>
      </div>

      {/* Academy Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden grid lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-500">
              Academy {academy.orderNumber} · {academy.scopeSummary}
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 text-balance">
              {academy.title}
            </h1>
            <p className="text-base font-telugu text-slate-700">{academy.titleTe}</p>
            <p className="text-sm text-slate-600 max-w-[60ch] leading-relaxed pt-1">
              {academy.shortExplanation}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs sm:text-sm">
            <div>
              <div className="text-slate-500">
                {academy.id === 'school' ? 'Official Chapters' : 'Subjects / Courses'}
              </div>
              <div className="text-lg font-mono tabular-nums font-bold text-slate-900">
                {academy.id === 'school' ? schoolBoardTotal : stats.totalSubjects}
              </div>
            </div>
            <div>
              <div className="text-slate-500">
                {academy.id === 'school' ? 'Classes & Subjects' : 'Illustrated Lessons'}
              </div>
              <div className="text-lg font-mono tabular-nums font-bold" style={{ color: academy.accentHex }}>
                {academy.id === 'school' ? `10 · ${stats.totalSubjects}` : stats.completeLessons}
              </div>
            </div>
            <div>
              <div className="text-slate-500">Full Lessons</div>
              <div className="text-lg font-mono tabular-nums font-bold text-emerald-700">
                {academy.id === 'school' ? `${stats.completeLessons} + On-Demand` : `${stats.totalTopics} Topics`}
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 min-h-[260px]">
          <SafeImage
            src={academy.image}
            alt={academy.imageAlt}
            className="w-full h-full object-cover object-[center_25%]"
            fallbackTitle={academy.title}
          />
        </div>
      </section>

      {/* Level / Class Selector (prominent for School Classes 1–10) */}
      {academy.levels.length > 1 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {academy.levels.map((lvl, idx) => {
              const active = idx === levelIdx;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => handleLevelSwitch(idx)}
                  className={`px-4 py-2.5 rounded-xl border text-left transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? `${academy.accentButtonClass} border-transparent`
                      : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-sm font-semibold">{lvl.name}</div>
                  <div className={`text-[11px] font-telugu ${active ? 'text-white/85' : 'text-slate-500'}`}>{lvl.nameTe}</div>
                </button>
              );
            })}
          </div>

          {isSchoolBoardLevel && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5">
              <div className="text-xs text-slate-700">
                <strong className="text-slate-900">Select State Syllabus:</strong>{' '}
                <span className="font-telugu text-slate-600">ఆంధ్రప్రదేశ్ / తెలంగాణ రాష్ట్ర సిలబస్ ఎంచుకోండి</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {EDUCATION_BOARDS.map((b) => {
                  const active = b.id === selectedBoard;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedBoard(b.id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? b.badgeColor
                          : 'bg-slate-50 border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {b.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Split Curriculum Workspace */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Subject / Course Directory */}
        <aside className="lg:col-span-4 space-y-2">
          <div className="text-xs font-semibold text-slate-500 px-1 pb-1">
            {activeLevel.name} · {activeLevel.subjects.length} Modules
          </div>
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">
            {activeLevel.subjects.map((sub) => {
              const active = sub.id === currentSubject.id;
              const subComplete = sub.chapters.flatMap((c) => c.topics).filter((t) => t.contentStatus === 'complete').length;
              const subTotal = sub.chapters.flatMap((c) => c.topics).length;
              const boardCount =
                isSchoolBoardLevel
                  ? getBoardSubjectGuide(selectedBoard, activeLevel.name, sub.name).units.length
                  : subTotal;
              const subVisual = getSubjectVisual(sub, academy.id);
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => {
                    setSelectedSubjectId(sub.id);
                    setBoardSearch('');
                    setActiveDiagramIdx(0);
                  }}
                  className={`w-full text-left px-3 py-2.5 transition-colors flex items-center gap-3 ${
                    active ? `${academy.accentBgClass}` : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                    <SafeImage
                      src={subVisual.src}
                      alt={subVisual.alt}
                      className="w-full h-full object-cover object-center"
                      fallbackTitle={sub.name}
                    />
                  </div>
                  <div className="min-w-0 flex-1 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className={`text-sm font-semibold truncate ${active ? academy.accentTextClass : 'text-slate-900'}`}>
                        {sub.name}
                      </div>
                      <div className="text-xs font-telugu text-slate-600 truncate mt-0.5">{sub.nameTe}</div>
                    </div>
                    <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0 pt-0.5">
                      {isSchoolBoardLevel ? `${boardCount} ch` : `${subTotal} topics`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: Active Subject Chapters & Lessons */}
        <main className="lg:col-span-8 space-y-5">
          {currentSubject && (() => {
            const heroVisual = getSubjectVisual(currentSubject, academy.id);
            return (
              <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                {/* Rich Subject Picture Banner */}
                <div className="relative h-48 sm:h-60 bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <SafeImage
                    src={heroVisual.src}
                    alt={heroVisual.alt}
                    className="w-full h-full object-cover"
                    fallbackTitle={currentSubject.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-white space-y-1">
                    <div className="text-[11px] font-medium text-white/85">
                      {heroVisual.visualCaptionEn}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-display font-bold leading-tight">
                      {currentSubject.name}
                    </h2>
                    <p className="text-sm font-telugu text-white/90">{currentSubject.nameTe}</p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
                    <div className="space-y-1 max-w-xl">
                      <p className="text-sm text-slate-700 leading-relaxed">{currentSubject.shortDesc}</p>
                      <p className="text-xs font-telugu text-slate-500">{heroVisual.visualCaptionTe}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenAI(activeLevel.name, currentSubject)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> Ask AI
                      </button>
                      <button
                        type="button"
                        onClick={() => onPrintSyllabus(activeLevel.name, currentSubject)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        <Printer className="w-3.5 h-3.5" /> Print Course
                      </button>
                    </div>
                  </div>

                  {/* Subject Key Concepts & Interactive Diagrams Lab */}
                  {(() => {
                    const visualPack = getSubjectVisualPack(currentSubject.name, activeLevel.name, academy.id);
                    const safeIdx = Math.min(activeDiagramIdx, Math.max(0, visualPack.diagrams.length - 1));
                    const activeDiagram = visualPack.diagrams[safeIdx];
                    return (
                      <section className="space-y-4">
                        <div className="grid sm:grid-cols-3 gap-2.5">
                          {visualPack.keyConcepts.map((kc) => (
                            <div
                              key={kc.labelEn}
                              className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1"
                            >
                              <div className="text-xs font-bold text-slate-900">{kc.labelEn}</div>
                              <div className="text-[11px] font-telugu font-semibold text-sky-800">{kc.labelTe}</div>
                              <p className="text-[11px] text-slate-700 leading-relaxed">{kc.detailEn}</p>
                              <p className="text-[11px] font-telugu text-slate-600 leading-snug">{kc.detailTe}</p>
                            </div>
                          ))}
                        </div>

                        {activeDiagram && (
                          <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-3.5 sm:p-4 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900">
                                <Layers className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                                <span>Interactive Diagrams &amp; Visual Labs ({visualPack.diagrams.length})</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {visualPack.diagrams.map((d, i) => (
                                  <button
                                    key={d.id}
                                    type="button"
                                    onClick={() => setActiveDiagramIdx(i)}
                                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-colors cursor-pointer ${
                                      i === safeIdx
                                        ? 'bg-sky-700 text-white border-sky-700'
                                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                                    }`}
                                  >
                                    {i + 1}. {d.titleEn.split(' ')[0]} {d.titleEn.split(' ')[1] || ''}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-0.5">
                              <h3 className="text-sm font-bold text-slate-900">{activeDiagram.titleEn}</h3>
                              <p className="text-xs font-telugu text-slate-600">{activeDiagram.titleTe}</p>
                            </div>

                            <EducationalVisual
                              kind={activeDiagram.kind}
                              caption={activeDiagram.caption}
                              labels={activeDiagram.labels}
                              scaleCm={activeDiagram.scaleCm}
                              language={progress.preferredLanguage}
                              compact
                            />
                          </div>
                        )}
                      </section>
                    );
                  })()}

                  {/* Built-In Illustrated Lessons (Displayed FIRST for immediate learning!) */}
                  {(() => {
                    const displayChapters =
                      isSchoolBoardLevel
                        ? currentSubject.chapters
                            .map((ch) => ({
                              ...ch,
                              topics: ch.topics.filter((t) => t.contentStatus === 'complete'),
                            }))
                            .filter((ch) => ch.topics.length > 0)
                        : currentSubject.chapters;
                    if (displayChapters.length === 0) return null;
                    return (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <h3 className="text-sm font-display font-bold text-slate-900">
                            {isSchoolBoardLevel
                              ? 'Built-In Illustrated Lessons (Complete Content Inside App)'
                              : 'Complete Syllabus Topics & Full Lessons'}
                          </h3>
                          <span className="text-[11px] text-slate-500">Bilingual · Diagrams · Quizzes</span>
                        </div>
                        <div className="space-y-5">
                          {displayChapters.map((chapter) => (
                            <div key={chapter.id} className="space-y-2.5">
                              <div>
                                {chapter.unitNumber > 0 && (
                                  <div className="text-xs font-mono text-slate-500">Unit {chapter.unitNumber}</div>
                                )}
                                <h4 className="text-base font-bold text-slate-900">{chapter.title}</h4>
                                <p className="text-xs font-telugu text-slate-600">{chapter.titleTe}</p>
                              </div>

                              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden">
                                {chapter.topics.map((topic) => {
                                  const tp = progress.topicProgress[topic.id];
                                  const isComplete = topic.contentStatus === 'complete';
                                  const genKey = buildGeneratedTopicKey(
                                    academy.title,
                                    activeLevel.name,
                                    currentSubject.name,
                                    topic.title,
                                  );
                                  const isSavedGen = Boolean(cachedLessonKeys?.has(genKey));
                                  return (
                                    <div
                                      key={topic.id}
                                      className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                                    >
                                      <div className="space-y-1 min-w-0 flex-1">
                                        <div className="text-sm font-semibold text-slate-900">{topic.title}</div>
                                        <div className="text-xs font-telugu text-slate-600">{topic.titleTe}</div>
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 pt-0.5">
                                          <span className="inline-flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> {topic.durationMinutes} min
                                          </span>
                                          <span aria-hidden="true">·</span>
                                          <span>{topic.difficulty}</span>
                                          <span aria-hidden="true">·</span>
                                          <span>{topic.syllabusSource}</span>
                                          <span aria-hidden="true">·</span>
                                          {isComplete || isSavedGen ? (
                                            <span className="text-emerald-700 font-semibold">Full Lesson Ready</span>
                                          ) : (
                                            <span className="text-sky-700 font-medium">Instant Built-In Lesson</span>
                                          )}
                                          {tp?.mastered && (
                                            <>
                                              <span aria-hidden="true">·</span>
                                              <span className="inline-flex items-center gap-1 text-sky-700 font-semibold">
                                                <CheckCircle2 className="w-3 h-3" /> Mastered ({tp.percent}%)
                                              </span>
                                            </>
                                          )}
                                        </div>
                                      </div>

                                      {isComplete ? (
                                        <button
                                          type="button"
                                          onClick={() => onOpenTopic(activeLevel.name, currentSubject, chapter, topic)}
                                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${academy.accentButtonClass}`}
                                        >
                                          <BookOpen className="w-3.5 h-3.5" />
                                          Start Lesson
                                        </button>
                                      ) : onOpenGeneratedLesson ? (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            onOpenGeneratedLesson({
                                              board: academy.title,
                                              levelName: activeLevel.name,
                                              subject: currentSubject,
                                              chapterTitle: topic.title,
                                              chapterTitleTe: topic.titleTe,
                                              bookGroup: chapter.title,
                                            })
                                          }
                                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                            isSavedGen
                                              ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                                              : 'bg-slate-900 text-white hover:bg-slate-800'
                                          }`}
                                        >
                                          {isSavedGen ? (
                                            <>
                                              <BookOpen className="w-3.5 h-3.5" /> Open Saved
                                            </>
                                          ) : (
                                            <>
                                              <Sparkles className="w-3.5 h-3.5" /> Full Lesson
                                            </>
                                          )}
                                        </button>
                                      ) : (
                                        <button
                                          type="button"
                                          onClick={() => onOpenTopic(activeLevel.name, currentSubject, chapter, topic)}
                                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                                        >
                                          <BookOpen className="w-3.5 h-3.5" /> Open Lesson
                                        </button>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* AP State / TS State Full Chapter Syllabus */}
                  {isSchoolBoardLevel && (() => {
                    const boardMeta = EDUCATION_BOARDS.find((b) => b.id === selectedBoard) || EDUCATION_BOARDS[0];
                    const guide = getBoardSubjectGuide(selectedBoard, activeLevel.name, currentSubject.name);
                    const q = boardSearch.trim().toLowerCase();
                    const visibleUnits = q
                      ? guide.units.filter(
                          (unit) =>
                            unit.en.toLowerCase().includes(q) ||
                            unit.te.toLowerCase().includes(q) ||
                            (unit.group || '').toLowerCase().includes(q),
                        )
                      : guide.units;
                    return (
                      <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-4 space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b border-slate-200">
                          <div className="space-y-0.5">
                            <div className="text-xs font-semibold text-slate-600">
                              {boardMeta.shortLabel} · <strong className="text-slate-900">{guide.units.length} Official Chapters / Units</strong>
                            </div>
                            <div className="text-sm sm:text-base font-bold text-slate-900">{guide.textbook}</div>
                            <div className="text-xs font-telugu text-slate-700">{guide.textbookTe}</div>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onPrintSyllabus(activeLevel.name, currentSubject)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                            >
                              <Printer className="w-3 h-3" /> Print / POS
                            </button>
                            {onShare && (
                              <button
                                type="button"
                                onClick={onShare}
                                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800"
                              >
                                <Share2 className="w-3 h-3" /> WhatsApp
                              </button>
                            )}
                          </div>
                        </div>

                        <p className="text-[11px] text-slate-600 leading-relaxed">
                          {boardMeta.sourceNote} Tap <strong className="text-slate-900">Full Lesson</strong> on any chapter to open a complete self-contained lesson right inside this app—with interactive diagrams, Telugu &amp; English meanings, examples, activities, Q&amp;A, MCQs, revision notes &amp; print/PDF.
                        </p>

                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={boardSearch}
                            onChange={(e) => setBoardSearch(e.target.value)}
                            placeholder={`Search all ${guide.units.length} chapters in ${currentSubject.name}...`}
                            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                          />
                        </div>

                        <ol className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white overflow-hidden max-h-[520px] overflow-y-auto">
                          {visibleUnits.map((unit, idx) => {
                            const prevGroup = idx > 0 ? visibleUnits[idx - 1].group : undefined;
                            const showGroupHeader = Boolean(unit.group && unit.group !== prevGroup);
                            const cacheKey = buildGeneratedTopicKey(
                              boardMeta.shortLabel,
                              activeLevel.name,
                              currentSubject.name,
                              unit.en,
                            );
                            const isSaved = Boolean(cachedLessonKeys?.has(cacheKey));
                            const tp = progress.topicProgress[cacheKey];
                            return (
                              <li key={`${selectedBoard}-${idx}-${unit.en}`}>
                                {showGroupHeader && (
                                  <div className="px-3.5 py-1.5 bg-slate-100 border-b border-slate-200 text-[11px] font-bold text-slate-700 tracking-wide">
                                    {unit.group}
                                  </div>
                                )}
                                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2.5 hover:bg-slate-50 transition-colors">
                                  <div className="flex items-start gap-2.5 min-w-0">
                                    <span className="font-mono tabular-nums text-[11px] font-semibold text-sky-700 shrink-0 pt-0.5">
                                      {String(idx + 1).padStart(2, '0')}
                                    </span>
                                    <div className="min-w-0">
                                      <div className="text-xs sm:text-sm font-semibold text-slate-900">{unit.en}</div>
                                      {unit.te && (
                                        <div className="text-[11px] sm:text-xs font-telugu text-slate-600">{unit.te}</div>
                                      )}
                                      {tp?.mastered && (
                                        <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 mt-0.5">
                                          <CheckCircle2 className="w-3 h-3" /> Mastered ({tp.percent}%)
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    {onOpenGeneratedLesson && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onOpenGeneratedLesson({
                                            board: boardMeta.shortLabel,
                                            levelName: activeLevel.name,
                                            subject: currentSubject,
                                            chapterTitle: unit.en,
                                            chapterTitleTe: unit.te || undefined,
                                            bookGroup: unit.group || guide.textbook,
                                          })
                                        }
                                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                          isSaved
                                            ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                                            : 'bg-slate-900 text-white hover:bg-slate-800'
                                        }`}
                                      >
                                        {isSaved ? (
                                          <>
                                            <BookOpen className="w-3 h-3" /> Open Saved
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
                                      onClick={() => onOpenAI(activeLevel.name, currentSubject, `${boardMeta.shortLabel} (${unit.group || guide.textbook}): ${unit.en}`)}
                                      title="Ask AI Teacher"
                                      aria-label={`Ask AI about ${unit.en}`}
                                      className="p-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                                    >
                                      <MessageSquare className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                          {visibleUnits.length === 0 && (
                            <li className="px-4 py-4 text-xs text-slate-500 text-center">
                              No chapter matched &ldquo;{boardSearch}&rdquo;.
                            </li>
                          )}
                        </ol>
                      </div>
                    );
                  })()}
              </div>
              </div>
            );
          })()}
        </main>
      </div>
    </div>
  );
}
