import { useState } from 'react';
import { X, Share2, Copy, Check, Printer } from 'lucide-react';
import { ACADEMIES } from '../data/academies.ts';
import type { Academy } from '../data/types.ts';
import {
  buildAcademySyllabusText,
  buildFullCurriculumText,
  copyToClipboard,
  getWhatsAppShareUrl,
  shareViaDevice,
} from '../utils/shareUtils.ts';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  defaultAcademy?: Academy | null;
  onOpenPrintAll: () => void;
}

export function ShareModal({ open, onClose, defaultAcademy, onOpenPrintAll }: ShareModalProps) {
  const [selected, setSelected] = useState<string>(defaultAcademy?.id || 'all');
  const [includeTelugu, setIncludeTelugu] = useState(true);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const text =
    selected === 'all'
      ? buildFullCurriculumText(includeTelugu)
      : buildAcademySyllabusText(ACADEMIES.find((a) => a.id === selected) || ACADEMIES[0], includeTelugu);

  const handleCopy = async () => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 no-print">
      <div className="w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <h2 className="text-base font-display font-bold text-slate-900">Share Full Syllabus on WhatsApp</h2>
            <p className="text-xs text-slate-500">
              Study (1–5), Robotics, Drone, Electronics, Tailoring, Welding, Cooking, Skills &amp; Montessori
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-lg text-slate-500 hover:bg-slate-200">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelected('all')}
              className={`px-3 py-1.5 rounded-lg border font-medium ${selected === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-700'}`}
            >
              All 4 Academies
            </button>
            {ACADEMIES.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setSelected(a.id)}
                className={`px-3 py-1.5 rounded-lg border font-medium ${selected === a.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-700'}`}
              >
                {a.id === 'school' ? 'School 1–5' : a.id === 'tech' ? 'Robo/Drone/Tech' : a.id === 'vocational' ? 'Skills/Trades' : 'Montessori'}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-1.5 text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includeTelugu}
              onChange={(e) => setIncludeTelugu(e.target.checked)}
              className="rounded accent-emerald-700"
            />
            Include తెలుగు
          </label>
        </div>

        <div className="flex-1 overflow-y-auto p-5 bg-slate-50">
          <pre className="rounded-xl border border-slate-200 bg-white p-4 text-xs font-telugu whitespace-pre-wrap text-slate-800 leading-relaxed max-h-[45vh] overflow-y-auto">
            {text}
          </pre>
        </div>

        <div className="px-5 py-4 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPrintAll();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800"
          >
            <Printer className="w-3.5 h-3.5" /> Open Print / POS
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy Message'}
            </button>
            <button
              type="button"
              onClick={async () => {
                const res = await shareViaDevice('Future Genius Kids Syllabus', text);
                if (res === 'fallback') await handleCopy();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-800"
            >
              <Share2 className="w-3.5 h-3.5" /> Device Share
            </button>
            <a
              href={getWhatsAppShareUrl(text)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800"
            >
              <Share2 className="w-3.5 h-3.5" /> Share on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
