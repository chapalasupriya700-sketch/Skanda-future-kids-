import { useState, useRef, useEffect } from 'react';
import { X, Send, Mic, ImagePlus, Camera, Volume2, Loader2, Trash2 } from 'lucide-react';
import type { LanguageMode } from '../data/types.ts';

interface AITeacherContext {
  academy: string;
  level: string;
  subject: string;
  chapter: string;
  topic: string;
  objectives?: string[];
  language: LanguageMode;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  imagePreview?: string;
}

interface AITeacherDrawerProps {
  open: boolean;
  onClose: () => void;
  context: AITeacherContext;
  onVoiceNavigate?: (command: 'school' | 'tech' | 'vocational' | 'montessori' | 'entrance' | 'home' | 'print' | 'share') => void;
}

export function AITeacherDrawer({ open, onClose, context, onVoiceNavigate }: AITeacherDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [listening, setListening] = useState(false);
  const [voiceLang, setVoiceLang] = useState<'en-IN' | 'te-IN'>(context.language === 'telugu' ? 'te-IN' : 'en-IN');
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [imageBase64, setImageBase64] = useState('');
  const [imageMime, setImageMime] = useState('image/jpeg');
  const [imagePreview, setImagePreview] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!open) return null;

  const quickPrompts = [
    'Explain this topic simply with an example',
    'ఈ పాఠాన్ని సులభమైన తెలుగులో వివరించండి',
    'Give me 3 practice questions with answers',
    'What should I remember for revision?',
  ];

  const handleImagePick = (file: File | null) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setError('Please pick a PNG, JPG, or WebP picture.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError('Please choose an image smaller than 4 MB.');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.split(',')[1] || '';
      setImageBase64(base64);
      setImageMime(file.type);
      setImagePreview(result);
    };
    reader.readAsDataURL(file);
  };

  const tryVoiceNavigation = (spokenText: string): boolean => {
    if (!onVoiceNavigate) return false;
    const lower = spokenText.toLowerCase();
    if (lower.includes('open') || lower.includes('go to') || lower.includes('show')) {
      if (lower.includes('robot') || lower.includes('drone') || lower.includes('tech')) {
        onVoiceNavigate('tech');
        readAloud('Opening Robotics, Drone and Technology Academy.');
        return true;
      }
      if (lower.includes('tailor') || lower.includes('weld') || lower.includes('cook') || lower.includes('skill')) {
        onVoiceNavigate('vocational');
        readAloud('Opening Tailoring, Welding, Cooking and Skills Academy.');
        return true;
      }
      if (lower.includes('montessori') || lower.includes('preschool') || lower.includes('nursery')) {
        onVoiceNavigate('montessori');
        readAloud('Opening Montessori Learning System.');
        return true;
      }
      if (lower.includes('navodaya') || lower.includes('sainik') || lower.includes('entrance')) {
        onVoiceNavigate('entrance');
        readAloud('Opening Navodaya and Sainik School exam preparation.');
        return true;
      }
      if (lower.includes('school') || lower.includes('class') || lower.includes('study')) {
        onVoiceNavigate('school');
        readAloud('Opening Class 1 to 10 School Education.');
        return true;
      }
      if (lower.includes('home')) {
        onVoiceNavigate('home');
        readAloud('Returning to Home.');
        return true;
      }
    }
    if (lower.includes('whatsapp') || lower.includes('share syllabus')) {
      onVoiceNavigate('share');
      readAloud('Opening WhatsApp syllabus share hub.');
      return true;
    }
    if (lower.includes('print') || lower.includes('bluetooth') || lower.includes('pos machine')) {
      onVoiceNavigate('print');
      readAloud('Opening Print and Bluetooth POS printer panel.');
      return true;
    }
    return false;
  };

  const handleVoice = () => {
    const SpeechRec =
      (window as unknown as Record<string, new () => { lang: string; onresult: (e: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void; onend: () => void; onerror: () => void; start: () => void }>).SpeechRecognition ||
      (window as unknown as Record<string, new () => { lang: string; onresult: (e: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void; onend: () => void; onerror: () => void; start: () => void }>).webkitSpeechRecognition;

    if (!SpeechRec) {
      setError('Voice input is not supported in this browser. Try Chrome on Android or Desktop, or type your question.');
      return;
    }
    setError('');
    setListening(true);
    const recognition = new SpeechRec();
    recognition.lang = voiceLang;
    recognition.onresult = (e) => {
      const spoken = e.results?.[0]?.[0]?.transcript || '';
      if (!spoken) return;
      if (!tryVoiceNavigation(spoken)) {
        setInput((prev) => (prev ? `${prev} ${spoken}` : spoken));
      }
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognition.start();
  };

  const readAloud = (text: string) => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text.slice(0, 700));
        u.lang = voiceLang;
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      }
    } catch {
      // Ignore if speech synthesis unavailable
    }
  };

  const sendMessage = async (customText?: string) => {
    const text = (customText ?? input).trim();
    if (!text && !imageBase64) return;
    setError('');
    setLoading(true);

    const userMsg: ChatMessage = {
      role: 'user',
      text: text || 'Please explain this picture for my lesson.',
      imagePreview: imagePreview || undefined,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');

    const payloadImage = imageBase64;
    const payloadMime = imageMime;
    setImageBase64('');
    setImagePreview('');

    try {
      const res = await fetch('/api/ai/teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          imageBase64: payloadImage || undefined,
          imageMimeType: payloadMime,
          context,
          history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not reach the AI Teacher.');
      }
      setMessages([...nextHistory, { role: 'assistant', text: data.reply }]);
      if (autoSpeak) readAloud(data.reply);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI Teacher right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 no-print">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
          <div className="min-w-0">
            <h2 className="text-base font-display font-bold text-slate-900">AI Teacher</h2>
            <p className="text-xs text-slate-500 truncate">
              {context.subject} · {context.topic}
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => setMessages([])}
                title="Clear conversation"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-200/70"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI Teacher"
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-200/70"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Voice Assistant & Context Strip */}
        <div className="px-5 py-2.5 bg-white border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
          <div className="inline-flex items-center gap-1 p-0.5 rounded-md bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => setVoiceLang('en-IN')}
              className={`px-2 py-0.5 rounded font-medium ${voiceLang === 'en-IN' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
            >
              Voice: EN
            </button>
            <button
              type="button"
              onClick={() => setVoiceLang('te-IN')}
              className={`px-2 py-0.5 rounded font-medium ${voiceLang === 'te-IN' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
            >
              Voice: తెలుగు
            </button>
          </div>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={autoSpeak}
              onChange={(e) => setAutoSpeak(e.target.checked)}
              className="rounded accent-slate-900"
            />
            Auto-Read Aloud
          </label>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {messages.length === 0 && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Ask any doubt about <strong className="text-slate-900">{context.topic}</strong> by typing, tapping the <strong className="text-slate-900">Camera</strong> to scan a textbook page or homework photo, or using the Mic! You can also say voice commands like <em>&ldquo;Open Robotics&rdquo;</em>, <em>&ldquo;Open Navodaya&rdquo;</em>, <em>&ldquo;Print POS&rdquo;</em>, or <em>&ldquo;Share syllabus on WhatsApp&rdquo;</em>.
              </p>
              <div className="grid gap-2">
                {quickPrompts.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => sendMessage(qp)}
                    className="text-left text-xs font-medium px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-200 text-slate-800 transition-colors"
                  >
                    {qp}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 border border-slate-200 text-slate-800 font-telugu'
                }`}
              >
                {m.imagePreview && (
                  <img
                    src={m.imagePreview}
                    alt="Uploaded question"
                    className="max-h-40 rounded-lg mb-2 object-cover"
                  />
                )}
                {m.text}
                {m.role === 'assistant' && (
                  <div className="mt-2 pt-2 border-t border-slate-200 flex justify-end">
                    <button
                      type="button"
                      onClick={() => readAloud(m.text)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-800"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Listen
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin" /> Preparing explanation...
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
              {error}
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input Composer */}
        <div className="p-4 border-t border-slate-200 bg-white space-y-2">
          {imagePreview && (
            <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg p-2">
              <img src={imagePreview} alt="Ready to send" className="h-10 w-10 rounded object-cover" />
              <span className="text-xs text-slate-600 flex-1 mx-2 truncate">Picture attached</span>
              <button
                type="button"
                onClick={() => { setImageBase64(''); setImagePreview(''); }}
                className="text-xs text-red-600 font-medium px-2"
              >
                Remove
              </button>
            </div>
          )}
          <div className="flex items-end gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                handleImagePick(e.target.files?.[0] ?? null);
                e.target.value = '';
              }}
            />
            <input
              ref={cameraRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => {
                handleImagePick(e.target.files?.[0] ?? null);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => cameraRef.current?.click()}
              title="Scan textbook page or homework"
              aria-label="Scan textbook page or homework"
              className="p-2.5 rounded-lg border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 shrink-0"
            >
              <Camera className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              title="Attach picture question"
              aria-label="Attach picture question"
              className="p-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 shrink-0"
            >
              <ImagePlus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleVoice}
              title="Speak question"
              className={`p-2.5 rounded-lg border shrink-0 ${
                listening ? 'border-red-300 bg-red-50 text-red-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
            <textarea
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask in English or తెలుగు..."
              className="flex-1 resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
            <button
              type="button"
              disabled={loading || (!input.trim() && !imageBase64)}
              onClick={() => sendMessage()}
              aria-label="Send message"
              className="p-2.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
