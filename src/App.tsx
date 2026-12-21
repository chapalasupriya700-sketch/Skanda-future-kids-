import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Printer,
  Award,
  User,
  Share2,
  Mic,
  GraduationCap,
  Bot,
  Wrench,
  Blocks,
  Shield,
  Camera,
  Loader2,
  X,
} from 'lucide-react';
import { ACADEMIES, ACADEMY_IMAGES, getAcademyById, getAcademyStats, getAllTopicsInAcademy } from './data/academies.ts';
import type { AcademyId, Chapter, LanguageMode, StudentProgressState, SubjectOrCourse, Topic } from './data/types.ts';
import { loadProgress, markTopicVisited, recordQuizResult, saveProgress, toggleActivityDone } from './data/storage.ts';
import {
  buildGeneratedTopicKey,
  fetchOrGenerateFullLesson,
  getCachedLessonKeys,
} from './utils/generatedLessons.ts';
import { SafeImage } from './components/SafeImage.tsx';
import { AcademyView } from './components/AcademyView.tsx';
import { EntranceView } from './components/EntranceView.tsx';
import { LessonView } from './components/LessonView.tsx';
import { PrintModal, type PaperFormat, type PrintScope } from './components/PrintModal.tsx';
import { ShareModal } from './components/ShareModal.tsx';
import { AITeacherDrawer } from './components/AITeacherDrawer.tsx';
import { CertificateModal } from './components/CertificateModal.tsx';

interface SelectedLessonRef {
  levelName: string;
  subject: SubjectOrCourse;
  chapter: Chapter;
  topic: Topic;
}

const HOME_CARD_META: Record<
  AcademyId,
  {
    Icon: typeof GraduationCap;
    shortTitle: string;
    topicsLineEn: string;
    topicsLineTe: string;
    badgeNote: string;
  }
> = {
  school: {
    Icon: GraduationCap,
    shortTitle: 'AP & TS School',
    topicsLineEn: 'AP & TS State Syllabus (1–10) · Spoken English · Vedic Maths · Abacus · Sanskrit · Olympiad · Art · Yoga · Safety',
    topicsLineTe: 'AP & TS రాష్ట్ర సిలబస్ (1–10) + బయట నేర్పే 12 సబ్జెక్టులు, పూర్తి పటాలు & పాఠాలు',
    badgeNote: 'State 1–10 + 12 Extra',
  },
  tech: {
    Icon: Bot,
    shortTitle: 'Robo & Drone',
    topicsLineEn: 'Robotics · Drones · Electronics · AI · Coding (Scratch, Python, Web) · Engineering',
    topicsLineTe: 'రోబోటిక్స్, డ్రోన్లు, ఎలక్ట్రానిక్స్, AI, కోడింగ్ & సురక్షిత సిమ్యులేటర్లు',
    badgeNote: '6 Courses',
  },
  vocational: {
    Icon: Wrench,
    shortTitle: 'Skills Academy',
    topicsLineEn: 'Tailoring & Patterns · Welding Science · Cooking & Nutrition · Electrical · Plumbing · Gardening',
    topicsLineTe: 'టైలరింగ్, వెల్డింగ్, వంట, ఎలక్ట్రికల్ భద్రత, ప్లంబింగ్, కార్పెంట్రీ & తోటపని',
    badgeNote: '5 Courses',
  },
  montessori: {
    Icon: Blocks,
    shortTitle: 'Montessori',
    topicsLineEn: 'Practical Life · Sensorial · Language · Maths · Culture · Art · Music · Yoga · Parent Guides',
    topicsLineTe: 'టాడ్లర్ నుండి UKG వరకు 10 విభాగాలు, కార్డులు & తల్లిదండ్రుల మార్గదర్శకాలు',
    badgeNote: '10 Areas',
  },
};

export default function App() {
  const [progress, setProgress] = useState<StudentProgressState>(() => loadProgress());
  const [activeAcademyId, setActiveAcademyId] = useState<AcademyId | null>(null);
  const [entranceOpen, setEntranceOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<SelectedLessonRef | null>(null);

  const [printOpen, setPrintOpen] = useState(false);
  const [printScope, setPrintScope] = useState<PrintScope>('syllabus');
  const [printPaper, setPrintPaper] = useState<PaperFormat>('A4');
  const [printSubject, setPrintSubject] = useState<SubjectOrCourse | undefined>(undefined);
  const [printLevelName, setPrintLevelName] = useState('');
  const [shareOpen, setShareOpen] = useState(false);

  const [aiOpen, setAiOpen] = useState(false);
  const [aiOverrideContext, setAiOverrideContext] = useState<{ level: string; subject: string; topic?: string } | null>(null);
  const [certOpen, setCertOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.learnerName);
  const [cachedLessonKeys, setCachedLessonKeys] = useState<Set<string>>(() => getCachedLessonKeys());
  const [generatingChapter, setGeneratingChapter] = useState<{ title: string; titleTe?: string; subject: string } | null>(null);
  const [generateError, setGenerateError] = useState('');

  useEffect(() => {
    setNameDraft(progress.learnerName);
  }, [progress.learnerName]);

  const activeAcademy = activeAcademyId ? getAcademyById(activeAcademyId) : null;

  const handleLanguageChange = (lang: LanguageMode) => {
    const next = { ...progress, preferredLanguage: lang };
    setProgress(next);
    saveProgress(next);
  };

  const handleSaveLearnerName = () => {
    const clean = nameDraft.trim() || 'Young Scholar';
    const next = { ...progress, learnerName: clean };
    setProgress(next);
    saveProgress(next);
    setEditingName(false);
  };

  const handleOpenAcademy = (id: AcademyId) => {
    setEntranceOpen(false);
    setActiveAcademyId(id);
    setSelectedLesson(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEntrance = () => {
    setActiveAcademyId(null);
    setSelectedLesson(null);
    setEntranceOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEntranceLesson = (topic: Topic) => {
    const pseudoSubject: SubjectOrCourse = {
      id: 'entrance-prep',
      name: 'Navodaya & Sainik Exam Prep',
      nameTe: 'నవోదయ & సైనిక్ పరీక్షా సిద్ధత',
      shortDesc: 'Competitive school entrance lessons for JNVST & AISSEE.',
      shortDescTe: 'నవోదయ & సైనిక్ ప్రవేశ పరీక్షల పాఠాలు.',
      chapters: [],
    };
    const pseudoChapter: Chapter = {
      id: 'entrance-unit',
      unitNumber: 1,
      title: 'Core Exam Mastery',
      titleTe: 'పరీక్షా నైపుణ్యం',
      topics: [topic],
    };
    setSelectedLesson({
      levelName: 'JNVST & AISSEE (Class 6 & 9)',
      subject: pseudoSubject,
      chapter: pseudoChapter,
      topic,
    });
    setProgress((prev) => markTopicVisited(prev, topic.id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTopic = (levelName: string, subject: SubjectOrCourse, chapter: Chapter, topic: Topic) => {
    setSelectedLesson({ levelName, subject, chapter, topic });
    setProgress((prev) => markTopicVisited(prev, topic.id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGeneratedLesson = async (req: {
    board: string;
    levelName: string;
    subject: SubjectOrCourse;
    chapterTitle: string;
    chapterTitleTe?: string;
    bookGroup?: string;
  }) => {
    const cacheKey = buildGeneratedTopicKey(req.board, req.levelName, req.subject.name, req.chapterTitle);
    setGenerateError('');
    setGeneratingChapter({ title: req.chapterTitle, titleTe: req.chapterTitleTe, subject: req.subject.name });
    try {
      const topic = await fetchOrGenerateFullLesson({
        cacheKey,
        board: req.board,
        levelName: req.levelName,
        subjectName: req.subject.name,
        chapterTitle: req.chapterTitle,
        chapterTitleTe: req.chapterTitleTe,
        bookGroup: req.bookGroup,
      });
      setCachedLessonKeys(getCachedLessonKeys());
      const pseudoChapter: Chapter = {
        id: `ch-${cacheKey}`,
        unitNumber: 1,
        title: req.bookGroup || req.board,
        titleTe: req.chapterTitleTe || req.subject.nameTe,
        topics: [topic],
      };
      setGeneratingChapter(null);
      setSelectedLesson({
        levelName: req.levelName,
        subject: req.subject,
        chapter: pseudoChapter,
        topic,
      });
      setProgress((prev) => markTopicVisited(prev, topic.id));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      setGenerateError(err instanceof Error ? err.message : 'Unable to prepare this chapter lesson right now.');
    }
  };

  const totalMasteredAll = Object.values(progress.topicProgress).filter((t) => t.mastered).length;

  const aiContext = selectedLesson && (activeAcademy || entranceOpen)
    ? {
        academy: activeAcademy?.title || 'Navodaya & Sainik School Entrance Academy',
        level: selectedLesson.levelName,
        subject: selectedLesson.subject.name,
        chapter: selectedLesson.chapter.title,
        topic: selectedLesson.topic.title,
        objectives: selectedLesson.topic.lesson?.objectives.map((o) => o.en),
        language: progress.preferredLanguage,
      }
    : {
        academy: entranceOpen ? 'Navodaya & Sainik School Entrance Academy' : activeAcademy?.title || 'Future Genius Kids',
        level: aiOverrideContext?.level || activeAcademy?.levels[0]?.name || 'Class 6 & Class 9',
        subject: aiOverrideContext?.subject || 'General Guidance',
        chapter: aiOverrideContext?.topic ? 'Syllabus Unit' : 'Academy Overview',
        topic: aiOverrideContext?.topic || (entranceOpen ? 'JNVST & AISSEE Exam Prep' : activeAcademy?.title || 'Choosing an Academy'),
        language: progress.preferredLanguage,
      };

  const activeMasteredCount = activeAcademy
    ? getAllTopicsInAcademy(activeAcademy).filter((t) => progress.topicProgress[t.id]?.mastered).length
    : 0;
  const activeCompleteCount = activeAcademy ? getAcademyStats(activeAcademy).completeLessons : 0;

  const isHomeScreen = !activeAcademy && !entranceOpen;

  return (
    <div className={`${isHomeScreen ? 'h-[100dvh] overflow-y-auto' : 'min-h-screen'} flex flex-col bg-slate-50 text-slate-900`}>
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 no-print shrink-0">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-13 sm:h-14 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveAcademyId(null);
              setEntranceOpen(false);
              setSelectedLesson(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Future Genius Kids
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => {
                setActiveAcademyId(null);
                setEntranceOpen(false);
                setSelectedLesson(null);
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                isHomeScreen ? 'text-slate-900 underline underline-offset-4' : ''
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleOpenAcademy('school')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeAcademyId === 'school' ? 'text-sky-700 underline underline-offset-4' : ''
              }`}
            >
              School
            </button>
            <button
              type="button"
              onClick={() => handleOpenAcademy('tech')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeAcademyId === 'tech' ? 'text-indigo-700 underline underline-offset-4' : ''
              }`}
            >
              Robotics
            </button>
            <button
              type="button"
              onClick={() => handleOpenAcademy('vocational')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeAcademyId === 'vocational' ? 'text-amber-700 underline underline-offset-4' : ''
              }`}
            >
              Skills
            </button>
            <button
              type="button"
              onClick={() => handleOpenAcademy('montessori')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeAcademyId === 'montessori' ? 'text-emerald-700 underline underline-offset-4' : ''
              }`}
            >
              Montessori
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setAiOverrideContext(null);
                setAiOpen(true);
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              AI Teacher
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={isHomeScreen ? 'flex-1 min-h-0 flex flex-col' : 'flex-1'}>
        {isHomeScreen ? (
          <div className="max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex-1 min-h-0 flex flex-col gap-2.5 sm:gap-3 animate-gentle-rise">
            {/* Compact Single-Screen Lead & Quick Tools */}
            <section className="shrink-0 flex flex-col lg:flex-row lg:items-center justify-between gap-2 sm:gap-4">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
                <h1 className="text-lg sm:text-2xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                  Four Complete Learning Academies
                </h1>
                <span className="text-xs sm:text-sm font-telugu text-slate-600">
                  ఒకే స్క్రీన్‌పై నాలుగు అకాడమీలు
                </span>
                <span className="hidden xl:inline text-slate-300" aria-hidden="true">|</span>
                <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-600">
                  {editingName ? (
                    <span className="inline-flex items-center gap-1.5">
                      <input
                        type="text"
                        value={nameDraft}
                        onChange={(e) => setNameDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveLearnerName();
                        }}
                        className="rounded border border-slate-300 px-2 py-0.5 text-xs bg-white w-28"
                        placeholder="Student name"
                      />
                      <button
                        type="button"
                        onClick={handleSaveLearnerName}
                        className="px-2 py-0.5 rounded bg-slate-900 text-white font-semibold"
                      >
                        Save
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingName(true)}
                      className="inline-flex items-center gap-1 hover:text-slate-900"
                    >
                      <User className="w-3.5 h-3.5" /> <strong className="text-slate-800">{progress.learnerName}</strong>
                    </button>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-emerald-700" />
                    <strong className="font-mono tabular-nums text-slate-900">{totalMasteredAll}</strong> Mastered
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 sm:flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setAiOverrideContext(null);
                    setAiOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[11px] sm:text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Mic className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span className="sm:hidden">Voice</span>
                  <span className="hidden sm:inline">AI Voice</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAiOverrideContext({ level: 'Class 1–10 / All', subject: 'Book Scan', topic: 'Scan Textbook Page' });
                    setAiOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800 text-[11px] sm:text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">Scan</span>
                  <span className="hidden sm:inline">Scan Book</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPrintLevelName('All Academies');
                    setPrintSubject(undefined);
                    setPrintScope('all_syllabus');
                    setPrintPaper('POS80');
                    setPrintOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[11px] sm:text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                  <span className="sm:hidden">Print</span>
                  <span className="hidden sm:inline">PDF / POS Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShareOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] sm:text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">Share</span>
                  <span className="hidden sm:inline">WhatsApp Share</span>
                </button>
              </div>
            </section>

            {/* EXACTLY FOUR MAIN LEARNING BOXES — Single-Screen 2x2 Grid (No Scroll) */}
            <section
              aria-label="Four Main Learning Academies"
              className="flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-2.5 sm:gap-4"
            >
              {ACADEMIES.map((academy) => {
                const stats = getAcademyStats(academy);
                const mastered = getAllTopicsInAcademy(academy).filter(
                  (t) => progress.topicProgress[t.id]?.mastered,
                ).length;
                const meta = HOME_CARD_META[academy.id];
                const Icon = meta.Icon;

                return (
                  <article
                    key={academy.id}
                    className="group h-full min-h-0 rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col lg:grid lg:grid-cols-12 shadow-sm hover:shadow-md hover:border-slate-300 transition-all"
                  >
                    {/* Visual App Icon / Hero Kids Illustration */}
                    <button
                      type="button"
                      onClick={() => handleOpenAcademy(academy.id)}
                      className="relative flex-1 min-h-[104px] lg:min-h-0 lg:h-full lg:col-span-6 overflow-hidden bg-slate-100 text-left block cursor-pointer"
                    >
                      <SafeImage
                        src={academy.image}
                        alt={academy.imageAlt}
                        className="w-full h-full object-cover object-[center_25%] transition-transform duration-300 group-hover:scale-[1.04]"
                        fallbackTitle={academy.title}
                      />
                      <span
                        className="absolute top-2 left-2 w-8 h-8 sm:w-9 sm:h-9 rounded-lg shadow-sm flex items-center justify-center text-white border border-white/80"
                        style={{ backgroundColor: academy.accentHex }}
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                    </button>

                    {/* Rich Bilingual Academy Content */}
                    <div className="lg:col-span-6 p-2.5 sm:p-4 lg:p-4 flex flex-col justify-between gap-1.5 sm:gap-2 min-h-0 bg-white">
                      <div className="space-y-1 sm:space-y-1.5 min-h-0 overflow-hidden">
                        <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs font-medium text-slate-500">
                          <span className="truncate">
                            Box {academy.orderNumber} · {meta.badgeNote}
                          </span>
                          <span className="hidden sm:inline font-mono tabular-nums text-slate-600 shrink-0">
                            {stats.completeLessons} full · {stats.totalTopics} topics
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOpenAcademy(academy.id)}
                          className="text-left block w-full cursor-pointer"
                        >
                          <h2 className="text-sm sm:text-lg lg:text-xl font-display font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-slate-700">
                            <span className="sm:hidden">{meta.shortTitle}</span>
                            <span className="hidden sm:inline">{academy.title}</span>
                          </h2>
                        </button>

                        <p className="text-[11px] sm:text-xs lg:text-sm font-telugu font-medium text-slate-700 leading-snug line-clamp-1 sm:line-clamp-2">
                          {academy.titleTe}
                        </p>

                        <p className="hidden sm:block text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {meta.topicsLineEn}
                        </p>

                        <p className="hidden md:block text-[11px] font-telugu text-slate-500 leading-snug line-clamp-2">
                          {meta.topicsLineTe}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1.5 sm:pt-2.5 border-t border-slate-100 shrink-0">
                        <div className="text-[10px] sm:text-xs text-slate-500 truncate">
                          <span className="sm:hidden font-mono tabular-nums font-semibold text-slate-800">
                            {stats.totalTopics} topics
                          </span>
                          <span className="hidden sm:inline">
                            {mastered > 0 ? (
                              <span className="font-semibold text-emerald-700">{mastered} mastered</span>
                            ) : (
                              <span>Bilingual · Print · Quiz</span>
                            )}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOpenAcademy(academy.id)}
                          className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${academy.accentButtonClass}`}
                        >
                          <span className="sm:hidden">Open</span>
                          <span className="hidden sm:inline">Enter Academy</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            {/* Separate Dedicated Icon Launcher: Navodaya & Sainik School (fits on same single screen!) */}
            <button
              type="button"
              onClick={handleOpenEntrance}
              className="shrink-0 w-full text-left rounded-xl border border-amber-300 bg-white hover:bg-amber-50/60 hover:border-amber-400 transition-colors shadow-sm px-3 py-2 sm:px-4 sm:py-2 flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-16 h-10 sm:w-20 sm:h-12 rounded-lg overflow-hidden border border-amber-200 bg-amber-50 shrink-0">
                  <SafeImage
                    src={ACADEMY_IMAGES.navodayaSainik}
                    alt="Proud smiling Indian students preparing for Navodaya and Sainik School exams"
                    className="w-full h-full object-cover object-[center_20%]"
                    fallbackTitle="Navodaya & Sainik"
                  />
                </div>
                <span
                  className="hidden sm:flex w-8 h-8 rounded-lg bg-amber-700 text-white items-center justify-center shadow-xs shrink-0"
                  aria-hidden="true"
                >
                  <Shield className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-display font-bold text-slate-900 truncate">
                    Navodaya (JNVST) &amp; Sainik School (AISSEE)
                    <span className="hidden md:inline font-normal text-slate-600">
                      {' '}· Syllabus · Lessons · Practice &amp; Previous-Year Pattern Papers
                    </span>
                  </div>
                  <div className="text-[11px] font-telugu text-amber-900 truncate">
                    నవోదయ &amp; సైనిక్ స్కూల్ — పూర్తి సిలబస్, పాఠాలు, ప్రాక్టీస్ &amp; పాత సరళి ప్రశ్నాపత్రాలు
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0">
                <span className="sm:hidden">Open</span>
                <span className="hidden sm:inline">Open Papers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        ) : entranceOpen && !selectedLesson ? (
          <EntranceView
            cachedLessonKeys={cachedLessonKeys}
            onBackHome={() => {
              setEntranceOpen(false);
              setSelectedLesson(null);
            }}
            onOpenLesson={handleOpenEntranceLesson}
            onOpenGeneratedLesson={handleOpenGeneratedLesson}
            onOpenAI={(lvl, sub, topic) => {
              setAiOverrideContext({ level: lvl, subject: sub, topic });
              setAiOpen(true);
            }}
            onShare={() => setShareOpen(true)}
          />
        ) : selectedLesson ? (
          <LessonView
            academy={activeAcademy || ACADEMIES[0]}
            levelName={selectedLesson.levelName}
            subject={selectedLesson.subject}
            chapter={selectedLesson.chapter}
            topic={selectedLesson.topic}
            language={progress.preferredLanguage}
            onLanguageChange={handleLanguageChange}
            progress={progress.topicProgress[selectedLesson.topic.id]}
            activityDone={Boolean(progress.completedActivities[selectedLesson.topic.id])}
            onToggleActivityDone={() =>
              setProgress((prev) => toggleActivityDone(prev, selectedLesson.topic.id))
            }
            onQuizSubmitted={(score, total) =>
              setProgress((prev) => recordQuizResult(prev, selectedLesson.topic.id, score, total))
            }
            onBack={() => setSelectedLesson(null)}
            onOpenPrint={(scope) => {
              setPrintLevelName(selectedLesson.levelName);
              setPrintSubject(selectedLesson.subject);
              setPrintScope(scope);
              setPrintOpen(true);
            }}
            onOpenAI={() => {
              setAiOverrideContext(null);
              setAiOpen(true);
            }}
          />
        ) : activeAcademy ? (
          <AcademyView
            academy={activeAcademy}
            progress={progress}
            cachedLessonKeys={cachedLessonKeys}
            onBackHome={() => {
              setActiveAcademyId(null);
              setSelectedLesson(null);
            }}
            onOpenTopic={handleOpenTopic}
            onOpenGeneratedLesson={handleOpenGeneratedLesson}
            onPrintSyllabus={(lvlName, sub) => {
              setPrintLevelName(lvlName);
              setPrintSubject(sub);
              setPrintScope('syllabus');
              setPrintOpen(true);
            }}
            onOpenCertificate={() => setCertOpen(true)}
            onOpenAI={(lvlName, sub, topicHint) => {
              setAiOverrideContext({ level: lvlName, subject: sub.name, topic: topicHint });
              setAiOpen(true);
            }}
            onShare={() => setShareOpen(true)}
          />
        ) : null}
      </main>

      {/* Full Chapter Lesson Preparing / Error Overlay */}
      {generatingChapter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 no-print">
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <h3 className="text-base font-display font-bold text-slate-900">
                  {generateError ? 'Could Not Prepare Lesson' : 'Preparing Complete Chapter Lesson'}
                </h3>
                <p className="text-xs text-slate-600 truncate">
                  {generatingChapter.subject} · {generatingChapter.title}
                </p>
                {generatingChapter.titleTe && (
                  <p className="text-xs font-telugu text-slate-500 truncate">{generatingChapter.titleTe}</p>
                )}
              </div>
              {generateError && (
                <button
                  type="button"
                  onClick={() => {
                    setGeneratingChapter(null);
                    setGenerateError('');
                  }}
                  aria-label="Close"
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {generateError ? (
              <div className="space-y-3">
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3 leading-relaxed">
                  {generateError}
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setGeneratingChapter(null);
                      setGenerateError('');
                    }}
                    className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 rounded-xl bg-sky-50 border border-sky-200 p-4 text-xs text-sky-900">
                <Loader2 className="w-5 h-5 animate-spin shrink-0 text-sky-700" />
                <div className="space-y-0.5">
                  <div className="font-semibold">Building bilingual lesson, examples, MCQs, Q&amp;A &amp; worksheet...</div>
                  <div className="font-telugu text-sky-800">
                    ఇంగ్లీష్ + తెలుగు పూర్తి పాఠం, ఉదాహరణలు, ప్రశ్నలు &amp; రివిజన్ నోట్స్ సిద్ధమవుతున్నాయి...
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quiet Footer (shown on Academy & Lesson views; home stays single-screen) */}
      {activeAcademy && (
        <footer className="border-t border-slate-200 bg-white mt-12 no-print">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span>Future Genius Kids · Class 1–10 Study, Robotics &amp; Drone, Skills &amp; Montessori</span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="inline-flex items-center gap-1.5 font-medium text-emerald-700 hover:text-emerald-800"
              >
                <Share2 className="w-3.5 h-3.5" /> WhatsApp Full Syllabus
              </button>
              <button
                type="button"
                onClick={() => {
                  setPrintLevelName(activeAcademy.levels[0]?.name || 'All Academies');
                  setPrintSubject(undefined);
                  setPrintScope('syllabus');
                  setPrintPaper('A4');
                  setPrintOpen(true);
                }}
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-slate-900"
              >
                <Printer className="w-3.5 h-3.5" /> Print / POS / PDF
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Global Print, POS & PDF Preview Modal */}
      <PrintModal
        open={printOpen}
        onClose={() => setPrintOpen(false)}
        academy={activeAcademy || ACADEMIES[0]}
        levelName={printLevelName || activeAcademy?.levels[0]?.name || 'All Academies'}
        subject={printSubject}
        topic={selectedLesson?.topic}
        initialScope={printScope}
        initialPaper={printPaper}
        language={progress.preferredLanguage}
        learnerName={progress.learnerName}
      />

      {/* Full Syllabus WhatsApp Share Hub */}
      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        defaultAcademy={activeAcademy}
        onOpenPrintAll={() => {
          setPrintLevelName('All Academies');
          setPrintSubject(undefined);
          setPrintScope('all_syllabus');
          setPrintPaper('A4');
          setPrintOpen(true);
        }}
      />

      {/* Context-Aware Voice & AI Teacher Drawer */}
      <AITeacherDrawer
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        context={aiContext}
        onVoiceNavigate={(cmd) => {
          setAiOpen(false);
          if (cmd === 'home') {
            setActiveAcademyId(null);
            setEntranceOpen(false);
            setSelectedLesson(null);
          } else if (cmd === 'entrance') {
            handleOpenEntrance();
          } else if (cmd === 'print') {
            setPrintScope(selectedLesson?.topic.lesson ? 'lesson' : 'all_syllabus');
            setPrintPaper('POS80');
            setPrintOpen(true);
          } else if (cmd === 'share') {
            setShareOpen(true);
          } else {
            handleOpenAcademy(cmd);
          }
        }}
      />

      {/* Progress Certificate Modal */}
      {activeAcademy && (
        <CertificateModal
          open={certOpen}
          onClose={() => setCertOpen(false)}
          academy={activeAcademy}
          learnerName={progress.learnerName}
          masteredCount={activeMasteredCount}
          totalCompleteCount={activeCompleteCount}
        />
      )}
    </div>
  );
}
