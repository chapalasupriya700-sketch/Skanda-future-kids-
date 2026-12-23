import { useState } from 'react';
import { Printer, X, FileDown, Check, Bluetooth, BluetoothOff, Share2, Copy, Download, Loader2 } from 'lucide-react';
import type { Academy, LanguageMode, SubjectOrCourse, Topic } from '../data/types.ts';
import { ACADEMIES } from '../data/academies.ts';
import { EducationalVisual } from './EducationalVisual.tsx';
import { printNativeReceipt, type NativePrintMode } from '../utils/nativeThermalPrinter.ts';
import {
  connectBluetoothPrinter,
  disconnectBluetoothPrinter,
  downloadReceiptTxt,
  isWebBluetoothSupported,
  sendEscPosReceipt,
  type ConnectedPrinter,
} from '../utils/bluetoothPrinter.ts';
import {
  buildAcademySyllabusText,
  buildFullCurriculumText,
  buildSubjectSyllabusText,
  buildTopicReceiptText,
  copyToClipboard,
  getWhatsAppShareUrl,
} from '../utils/shareUtils.ts';

export type PrintScope = 'lesson' | 'worksheet' | 'answers' | 'revision' | 'syllabus' | 'all_syllabus';
export type PaperFormat = 'A4' | 'A5' | 'POS80' | 'POS58';

interface PrintModalProps {
  open: boolean;
  onClose: () => void;
  academy: Academy;
  levelName: string;
  subject?: SubjectOrCourse;
  topic?: Topic;
  initialScope?: PrintScope;
  initialPaper?: PaperFormat;
  language: LanguageMode;
  learnerName: string;
}

export function PrintModal({
  open,
  onClose,
  academy,
  levelName,
  subject,
  topic,
  initialScope,
  initialPaper = 'A4',
  language: defaultLang,
  learnerName,
}: PrintModalProps) {
  const [scope, setScope] = useState<PrintScope>(initialScope || (topic?.lesson ? 'lesson' : 'syllabus'));
  const [paper, setPaper] = useState<PaperFormat>(initialPaper);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [colorMode, setColorMode] = useState<'color' | 'grayscale'>('color');
  const [lang, setLang] = useState<LanguageMode>(defaultLang);

  const [btPrinter, setBtPrinter] = useState<ConnectedPrinter | null>(null);
  const [btStatus, setBtStatus] = useState('');
  const [btBusy, setBtBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const isPos = paper === 'POS80' || paper === 'POS58';
  const lesson = topic?.lesson;
  const pageSizeCss =
    paper === 'POS58'
      ? '58mm auto'
      : paper === 'POS80'
      ? '80mm auto'
      : `${paper} ${orientation}`;

  const pageStyle = `
    @page {
      size: ${pageSizeCss};
      margin: ${isPos ? '3mm' : '12mm'};
    }
  `;

  const shareText = (() => {
    if (scope === 'all_syllabus') return buildFullCurriculumText(lang !== 'english');
    if (topic && (scope === 'lesson' || scope === 'revision' || scope === 'worksheet' || scope === 'answers')) {
      return buildTopicReceiptText(academy.title, levelName, subject?.name || academy.title, topic, learnerName);
    }
    if (subject) {
      return buildSubjectSyllabusText(academy.title, levelName, subject, lang !== 'english');
    }
    return buildAcademySyllabusText(academy, lang !== 'english');
  })();

  const [showPrinterOptions, setShowPrinterOptions] = useState(false);
  const [wifiHost, setWifiHost] = useState('');

  const handleUniversalPrint = () => {
    setShowPrinterOptions((visible) => !visible);
  };

  const handleNativePrint = async (mode: NativePrintMode | 'android') => {
    if (mode === 'android') {
      setShowPrinterOptions(false);
      window.print();
      return;
    }
    const host = mode === 'wifi' ? wifiHost.trim() : undefined;
    if (mode === 'wifi' && !host) {
      setBtStatus('Enter the Wi-Fi printer IP address first.');
      return;
    }
    setBtBusy(true);
    setBtStatus(mode === 'bluetooth' ? 'Finding paired Bluetooth printers...' : 'Connecting to printer...');
    try {
      const result = await printNativeReceipt(mode, shareText, paper === 'POS58' ? '58mm' : '80mm', host);
      setBtStatus(result);
      setShowPrinterOptions(false);
    } catch (err: unknown) {
      setBtStatus(err instanceof Error ? err.message : 'Printer connection failed.');
    } finally {
      setBtBusy(false);
    }
  };

  const handleBtConnect = async () => {
    setBtBusy(true);
    setBtStatus('');
    try {
      const connected = await connectBluetoothPrinter();
      setBtPrinter(connected);
      setBtStatus(`Connected to ${connected.name}`);
    } catch (err: unknown) {
      setBtStatus(err instanceof Error ? err.message : 'Unable to connect to Bluetooth printer.');
    } finally {
      setBtBusy(false);
    }
  };

  const handleBtDisconnect = () => {
    disconnectBluetoothPrinter(btPrinter);
    setBtPrinter(null);
    setBtStatus('Bluetooth printer disconnected.');
  };

  const handleBtPrint = async () => {
    if (!btPrinter) return;
    setBtBusy(true);
    setBtStatus('');
    try {
      await sendEscPosReceipt(btPrinter, shareText, paper === 'POS58' ? '58mm' : '80mm');
      setBtStatus(`Sent receipt to ${btPrinter.name}`);
    } catch (err: unknown) {
      setBtStatus(err instanceof Error ? err.message : 'Failed to send data to Bluetooth printer.');
    } finally {
      setBtBusy(false);
    }
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(shareText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="print-modal-root fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-2 sm:p-6">
      <style>{pageStyle}</style>
      <div className="w-full max-w-5xl max-h-[94vh] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="no-print px-4 sm:px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-display font-bold text-slate-900">Print, POS Machine &amp; Share</h2>
            <p className="text-xs text-slate-500">
              A4/A5 PDF · POS 58mm/80mm Thermal · Web Bluetooth · WhatsApp Share
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={getWhatsAppShareUrl(shareText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
            >
              <Share2 className="w-3.5 h-3.5" /> WhatsApp
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close print preview"
              className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Print & POS Format Bar */}
        <div className="no-print px-4 sm:px-5 py-2.5 border-b border-slate-200 bg-white flex flex-wrap items-center gap-3 text-xs">
          <label className="flex items-center gap-1.5">
            <span className="text-slate-500 font-medium">Content</span>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value as PrintScope)}
              className="rounded-lg border border-slate-300 px-2 py-1.5 bg-white text-slate-800"
            >
              <option value="all_syllabus">Full Syllabus (All 4 Academies)</option>
              <option value="syllabus">{subject ? `${subject.name} Syllabus` : `${academy.title} Syllabus`}</option>
              {lesson && <option value="lesson">Full Lesson + Diagram</option>}
              {lesson && <option value="worksheet">Practice Worksheet</option>}
              {lesson && <option value="answers">Answer Key</option>}
              {lesson && <option value="revision">Revision Sheet</option>}
            </select>
          </label>
          <label className="flex items-center gap-1.5">
            <span className="text-slate-500 font-medium">Paper / POS</span>
            <select
              value={paper}
              onChange={(e) => setPaper(e.target.value as PaperFormat)}
              className="rounded-lg border border-slate-300 px-2 py-1.5 bg-white text-slate-800"
            >
              <option value="A4">A4 (210 × 297 mm)</option>
              <option value="A5">A5 (148 × 210 mm)</option>
              <option value="POS80">POS Thermal 80mm</option>
              <option value="POS58">POS Thermal 58mm</option>
            </select>
          </label>
          {!isPos && (
            <label className="flex items-center gap-1.5">
              <span className="text-slate-500 font-medium">Orient</span>
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as 'portrait' | 'landscape')}
                className="rounded-lg border border-slate-300 px-2 py-1.5 bg-white text-slate-800"
              >
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </label>
          )}
          <label className="flex items-center gap-1.5">
            <span className="text-slate-500 font-medium">Ink</span>
            <select
              value={colorMode}
              onChange={(e) => setColorMode(e.target.value as 'color' | 'grayscale')}
              className="rounded-lg border border-slate-300 px-2 py-1.5 bg-white text-slate-800"
            >
              <option value="color">Color</option>
              <option value="grayscale">Grayscale / Thermal</option>
            </select>
          </label>
          <label className="flex items-center gap-1.5">
            <span className="text-slate-500 font-medium">Lang</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageMode)}
              className="rounded-lg border border-slate-300 px-2 py-1.5 bg-white text-slate-800"
            >
              <option value="both">English + తెలుగు</option>
              <option value="english">English</option>
              <option value="telugu">తెలుగు</option>
            </select>
          </label>
        </div>

        {/* Bluetooth POS Printer Strip */}
        <div className="no-print px-4 sm:px-5 py-2.5 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={btBusy}
              onClick={handleUniversalPrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-700 text-white font-semibold hover:bg-indigo-800 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {btBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Printer className="w-3.5 h-3.5" />}
              Choose Printer
            </button>
            <button
              type="button"
              disabled={btBusy}
              onClick={() => void handleNativePrint('bluetooth')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-700 text-white font-semibold hover:bg-sky-800 disabled:opacity-50 whitespace-nowrap shrink-0"
              title="Print using a printer already paired in Android Bluetooth settings"
            >
              {btBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Bluetooth className="w-3.5 h-3.5" />}
              Print Paired Bluetooth
            </button>
            {!btPrinter ? (
              <button
                type="button"
                disabled={btBusy}
                onClick={handleBtConnect}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sky-300 bg-sky-50 text-sky-900 font-semibold hover:bg-sky-100 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                {btBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Bluetooth className="w-3.5 h-3.5" />}
                Connect Bluetooth POS Printer
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={btBusy}
                  onClick={handleBtPrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-700 text-white font-semibold hover:bg-sky-800 disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  {btBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Printer className="w-3.5 h-3.5" />}
                  Print to {btPrinter.name}
                </button>
                <button
                  type="button"
                  onClick={handleBtDisconnect}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700"
                >
                  <BluetoothOff className="w-3.5 h-3.5" /> Disconnect
                </button>
              </>
            )}
            <span className="text-slate-600">
              {btStatus ||
                (isWebBluetoothSupported()
                  ? 'Supports ESC/POS 58mm & 80mm thermal Bluetooth printers'
                  : 'Bluetooth pairing requires Chrome/Edge; use Print / Save PDF on other browsers')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
            <button
              type="button"
              onClick={() => downloadReceiptTxt(`future-genius-${paper.toLowerCase()}.txt`, shareText)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            >
              <Download className="w-3.5 h-3.5" /> .TXT Receipt
            </button>
          </div>
        </div>

        {showPrinterOptions && (
          <div className="no-print mx-4 sm:mx-5 my-3 rounded-xl border border-indigo-200 bg-indigo-50 p-3">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Choose printer</h3>
                <p className="text-xs text-slate-600">Choose a connection method. Bluetooth Classic uses printers already paired in Android Settings. Telugu POS text printing needs printer-specific raster support; use Android Print / Save PDF for Telugu pages.</p>
              </div>
              <button type="button" onClick={() => setShowPrinterOptions(false)} className="rounded-lg border bg-white px-2 py-1 text-xs">Close</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button type="button" disabled={btBusy} onClick={() => void handleNativePrint('bluetooth')} className="rounded-lg border border-sky-300 bg-white p-3 text-left text-sm font-semibold text-slate-900 disabled:opacity-50">
                <Bluetooth className="inline w-4 h-4 mr-2" />Bluetooth Classic (Paired)
                <span className="block pl-6 text-xs font-normal text-slate-600">Niyama / other paired thermal printer</span>
              </button>
              <button type="button" disabled={btBusy} onClick={() => void handleNativePrint('ble')} className="rounded-lg border bg-white p-3 text-left text-sm font-semibold text-slate-900 disabled:opacity-50">
                Bluetooth BLE
                <span className="block text-xs font-normal text-slate-600">Scan for BLE printers</span>
              </button>
              <button type="button" disabled={btBusy} onClick={() => void handleNativePrint('usb')} className="rounded-lg border bg-white p-3 text-left text-sm font-semibold text-slate-900 disabled:opacity-50">
                USB OTG
                <span className="block text-xs font-normal text-slate-600">USB thermal printer with OTG adapter</span>
              </button>
              <div className="rounded-lg border bg-white p-3">
                <label className="block text-sm font-semibold text-slate-900" htmlFor="wifi-printer-host">Wi-Fi / LAN printer</label>
                <input id="wifi-printer-host" value={wifiHost} onChange={(event) => setWifiHost(event.target.value)} placeholder="192.168.1.50" className="mt-2 w-full rounded-md border px-2 py-1.5 text-sm" />
                <button type="button" disabled={btBusy} onClick={() => void handleNativePrint('wifi')} className="mt-2 rounded-md bg-indigo-700 px-3 py-2 text-xs font-semibold text-white disabled:opacity-50">Connect & Print</button>
              </div>
              <button type="button" onClick={() => void handleNativePrint('android')} className="rounded-lg border bg-white p-3 text-left text-sm font-semibold text-slate-900">
                <Printer className="inline w-4 h-4 mr-2" />Android Print / Save PDF
                <span className="block pl-6 text-xs font-normal text-slate-600">For A4 / A5 printers and PDF</span>
              </button>
            </div>
            {btBusy && <p className="mt-3 text-xs text-indigo-800">Please wait…</p>}
          </div>
        )}

        {/* Printable Document Preview */}
        <div className="flex-1 overflow-y-auto bg-slate-100 p-4 sm:p-6">
          {isPos ? (
            <article
              className={`print-a4-sheet mx-auto bg-white border border-dashed border-slate-400 shadow-sm p-4 font-mono text-slate-900 ${
                paper === 'POS58' ? 'w-[240px] text-[11px]' : 'w-[320px] text-xs'
              } leading-snug whitespace-pre-wrap`}
            >
              {shareText}
            </article>
          ) : (
            <article
              className={`print-a4-sheet mx-auto bg-white border border-slate-200 shadow-sm rounded-lg p-6 sm:p-8 space-y-6 ${
                colorMode === 'grayscale' ? 'print-grayscale grayscale' : ''
              } ${paper === 'A5' ? 'max-w-lg' : orientation === 'landscape' ? 'max-w-4xl' : 'max-w-3xl'}`}
            >
              <header className="border-b-2 border-slate-900 pb-4 flex flex-wrap justify-between items-end gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500">FUTURE GENIUS KIDS</p>
                  <h1 className="text-xl font-display font-bold text-slate-900 mt-0.5">
                    {scope === 'all_syllabus'
                      ? 'Complete Syllabus — All Four Academies'
                      : scope === 'syllabus'
                      ? `${academy.title} — ${subject ? subject.name : levelName}`
                      : topic?.title || academy.title}
                  </h1>
                  {lang !== 'english' && (
                    <p className="text-sm font-telugu text-slate-700 mt-0.5">
                      {scope === 'all_syllabus'
                        ? 'నాలుగు అకాడమీల సంపూర్ణ సిలబస్'
                        : scope === 'syllabus'
                        ? subject?.nameTe || academy.titleTe
                        : topic?.titleTe || academy.titleTe}
                    </p>
                  )}
                </div>
                <div className="text-right text-xs text-slate-600">
                  <div>{scope === 'all_syllabus' ? 'Study · Robo · Drone · Skills · Montessori' : `${levelName}${subject ? ` · ${subject.name}` : ''}`}</div>
                  <div>Learner: {learnerName}</div>
                  <div className="font-mono">{paper} · {orientation} · 100% Scale</div>
                </div>
              </header>

              {(scope === 'syllabus' || scope === 'all_syllabus') && (
                <div className="space-y-6">
                  {(scope === 'all_syllabus'
                    ? ACADEMIES.flatMap((ac) => ac.levels.flatMap((l) => l.subjects))
                    : subject
                    ? [subject]
                    : academy.levels.flatMap((l) => l.subjects)
                  ).map((sub) => (
                    <section key={sub.id} className="print-avoid-break space-y-2 border-b border-slate-200 pb-4">
                      <h2 className="text-sm font-bold text-slate-900">
                        {sub.name} {lang !== 'english' ? `— ${sub.nameTe}` : ''}
                      </h2>
                      <p className="text-xs text-slate-600">{sub.shortDesc}</p>
                      <table className="w-full text-xs border-collapse mt-1.5">
                        <thead>
                          <tr className="border-b border-slate-300 text-left text-slate-600">
                            <th className="py-1 pr-2">Topic</th>
                            <th className="py-1 pr-2">Level</th>
                            <th className="py-1">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sub.chapters.flatMap((ch) =>
                            ch.topics.map((t) => (
                              <tr key={t.id} className="border-b border-slate-100">
                                <td className="py-1 pr-2">
                                  <div className="font-medium text-slate-800">{t.title}</div>
                                  {lang !== 'english' && <div className="font-telugu text-slate-600">{t.titleTe}</div>}
                                </td>
                                <td className="py-1 pr-2 text-slate-600">{t.difficulty}</td>
                                <td className="py-1 text-slate-700">
                                  {t.contentStatus === 'complete' ? 'Full Lesson' : 'Syllabus Ready'}
                                </td>
                              </tr>
                            )),
                          )}
                        </tbody>
                      </table>
                    </section>
                  ))}
                </div>
              )}

              {scope === 'lesson' && lesson && (
                <div className="space-y-5 text-sm text-slate-800">
                  <section className="print-avoid-break">
                    <h2 className="text-sm font-bold text-slate-900 mb-2">Learning Objectives</h2>
                    <ul className="list-disc pl-5 space-y-1">
                      {lesson.objectives.map((o, i) => (
                        <li key={i}>
                          {lang !== 'telugu' && <span>{o.en}</span>}
                          {lang === 'both' && <span className="mx-1 text-slate-400">/</span>}
                          {lang !== 'english' && <span className="font-telugu text-slate-700">{o.te}</span>}
                        </li>
                      ))}
                    </ul>
                  </section>
                  <section className="print-avoid-break">
                    <h2 className="text-sm font-bold text-slate-900 mb-1">Introduction</h2>
                    {lang !== 'telugu' && <p>{lesson.introduction.en}</p>}
                    {lang !== 'english' && <p className="font-telugu text-slate-700 mt-1">{lesson.introduction.te}</p>}
                  </section>
                  <EducationalVisual
                    kind={lesson.visual.kind}
                    caption={lesson.visual.caption}
                    labels={lesson.visual.labels}
                    scaleCm={lesson.visual.scaleCm}
                    language={lang}
                    compact
                  />
                  <section className="space-y-3">
                    <h2 className="text-sm font-bold text-slate-900">Step-by-Step Teaching Lesson</h2>
                    {lesson.steps.map((st, idx) => (
                      <div key={idx} className="print-avoid-break border-b border-slate-100 pb-3">
                        <h3 className="font-semibold text-slate-900">
                          {lang !== 'telugu' ? st.heading.en : st.heading.te}
                        </h3>
                        {lang !== 'telugu' && <p className="text-slate-700 mt-1">{st.body.en}</p>}
                        {lang !== 'english' && <p className="font-telugu text-slate-600 mt-1">{st.body.te}</p>}
                      </div>
                    ))}
                  </section>
                </div>
              )}

              {scope === 'worksheet' && lesson && (
                <div className="space-y-5 text-sm text-slate-800">
                  <div className="flex justify-between text-xs border-b border-slate-200 pb-2 text-slate-600">
                    <span>Student Name: ________________________</span>
                    <span>Date: _______________</span>
                  </div>
                  <ol className="list-decimal pl-5 space-y-2">
                    {lesson.fillBlanks.map((fb) => (
                      <li key={fb.id}>
                        {lang !== 'telugu' && <div>{fb.sentence.en}</div>}
                        {lang !== 'english' && <div className="font-telugu text-slate-600">{fb.sentence.te}</div>}
                      </li>
                    ))}
                  </ol>
                  <div className="grid grid-cols-2 gap-3 text-xs border border-slate-200 rounded-lg p-3">
                    {lesson.matchPairs.map((m, i) => (
                      <div key={m.id} className="contents">
                        <div className="py-1 font-medium">{i + 1}. {m.left}</div>
                        <div className="py-1 text-slate-600">(___) {m.right}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {scope === 'answers' && lesson && (
                <div className="space-y-3 text-sm text-slate-800">
                  <h2 className="font-bold text-slate-900">Answer Key</h2>
                  {lesson.fillBlanks.map((fb, i) => (
                    <div key={fb.id} className="flex items-center gap-2 text-xs">
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{i + 1}. <strong>{fb.answer}</strong></span>
                    </div>
                  ))}
                  {lesson.quiz.map((q, i) => (
                    <div key={q.id} className="border-b border-slate-100 pb-2 text-xs">
                      <div className="font-medium">{i + 1}. {q.question.en}</div>
                      <div className="text-emerald-800 font-semibold">Answer: {q.options[q.correctIndex]?.en}</div>
                    </div>
                  ))}
                </div>
              )}

              {scope === 'revision' && lesson && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-800">
                  {lesson.revisionNotes.map((rn, i) => (
                    <li key={i}>
                      {lang !== 'telugu' && <span className="font-medium">{rn.en}</span>}
                      {lang !== 'english' && <div className="font-telugu text-slate-600">{rn.te}</div>}
                    </li>
                  ))}
                </ul>
              )}

              <footer className="pt-4 border-t border-slate-200 flex justify-between text-[11px] text-slate-500">
                <span>Future Genius Kids · Print / POS / PDF Ready</span>
                <span>Bluetooth ESC/POS &amp; Save as PDF supported</span>
              </footer>
            </article>
          )}
        </div>

        <div className="no-print px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <FileDown className="w-3.5 h-3.5" /> Select &ldquo;Save as PDF&rdquo; for PDF, or pair a Bluetooth thermal POS printer above.
          </span>
          <span className="font-mono">{paper}</span>
        </div>
      </div>
    </div>
  );
}
