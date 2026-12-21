import { Award, Printer, X } from 'lucide-react';
import type { Academy } from '../data/types.ts';

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
  academy: Academy;
  learnerName: string;
  masteredCount: number;
  totalCompleteCount: number;
}

export function CertificateModal({
  open,
  onClose,
  academy,
  learnerName,
  masteredCount,
  totalCompleteCount,
}: CertificateModalProps) {
  if (!open) return null;

  const eligible = masteredCount > 0;
  const issuedDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="no-print px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-900">Academy Progress Certificate</span>
          <div className="flex items-center gap-2">
            {eligible && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Save PDF
              </button>
            )}
            <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="print-a4-sheet border-2 border-slate-300 rounded-xl p-8 text-center space-y-4 bg-slate-50/40">
            <Award className="w-12 h-12 mx-auto" style={{ color: academy.accentHex }} />
            <p className="text-xs font-semibold tracking-wider text-slate-500">FUTURE GENIUS KIDS</p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
              Certificate of Learning Progress
            </h2>
            <p className="text-sm text-slate-600">This certificate recognizes</p>
            <div className="text-2xl font-display font-bold text-slate-900 border-b border-slate-300 pb-2 max-w-sm mx-auto">
              {learnerName}
            </div>
            <p className="text-sm text-slate-700">
              for mastering{' '}
              <strong className="font-mono tabular-nums">
                {masteredCount} of {totalCompleteCount}
              </strong>{' '}
              complete interactive lessons inside
            </p>
            <p className="text-lg font-display font-bold" style={{ color: academy.accentHex }}>
              {academy.title}
            </p>
            {!eligible ? (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2 max-w-md mx-auto">
                Pass at least one lesson quiz with 70% or higher to officially earn and print this progress certificate.
              </p>
            ) : (
              <p className="text-xs text-slate-500 pt-2">Issued on {issuedDate}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
