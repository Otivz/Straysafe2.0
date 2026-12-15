import { useEffect, useId, useState, type ReactNode } from 'react';
import { AlertTriangle, ShieldAlert, X } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: 'danger' | 'warning' | 'brand';
  requirePhrase?: string;
  busy?: boolean;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancel',
  tone = 'danger',
  requirePhrase,
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const [typed, setTyped] = useState('');
  const titleId = useId();
  const inputId = useId();

  useEffect(() => {
    if (!open) {
      setTyped('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, busy, onCancel]);

  if (!open) return null;

  const phraseSatisfied = !requirePhrase || typed.trim() === requirePhrase;

  const iconStyles =
    tone === 'danger'
      ? 'bg-[#DC4545]/12 text-[#B83232]'
      : tone === 'warning'
        ? 'bg-[#F5C65D]/30 text-[#7A5908]'
        : 'bg-[#C65A17]/12 text-[#9F4410]';

  const confirmBtnStyles =
    tone === 'danger'
      ? 'bg-[#DC4545] hover:bg-[#B83232] text-white'
      : tone === 'warning'
        ? 'bg-[#C65A17] hover:bg-[#A94A12] text-white'
        : 'bg-[#C65A17] hover:bg-[#A94A12] text-white';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292524]/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={() => {
        if (!busy) onCancel();
      }}
    >
      <div
        className="w-full max-w-md rounded-xl border border-[#DCD6CE] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#DCD6CE]/70 px-5 py-4">
          <div className="flex items-start gap-3">
            <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconStyles}`}>
              {tone === 'danger' ? (
                <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              ) : (
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2
                id={titleId}
                className="text-base font-bold text-[#292524]"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                {title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-[#6B645F] hover:bg-[#F3F0EB] hover:text-[#292524] disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-5 py-4 text-sm leading-relaxed text-[#57514C]">
          <div>{description}</div>

          {requirePhrase ? (
            <div className="rounded-lg border border-[#DCD6CE] bg-[#FAFAF9] p-3.5">
              <label htmlFor={inputId} className="block text-xs font-semibold text-[#292524]">
                Type <code className="rounded bg-[#F3F0EB] px-1.5 py-0.5 font-mono text-[#9F4410]">{requirePhrase}</code> to confirm
              </label>
              <input
                id={inputId}
                type="text"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                disabled={busy}
                autoComplete="off"
                placeholder={requirePhrase}
                className="mt-2 w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 font-mono text-sm text-[#292524] placeholder:text-[#6B645F]/60 focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
              />
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#DCD6CE]/70 bg-[#FAFAF9] px-5 py-3.5 rounded-b-xl">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="rounded-lg border border-[#DCD6CE] bg-white px-4 py-2 text-sm font-medium text-[#292524] hover:bg-[#F3F0EB] disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => void onConfirm()}
            disabled={busy || !phraseSatisfied}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${confirmBtnStyles}`}
          >
            {busy ? 'Processing…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
