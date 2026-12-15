import type { ReactNode } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight, Inbox, RefreshCw } from 'lucide-react';

export type BadgeTone = 'healthy' | 'slow' | 'danger' | 'brand' | 'neutral';

export function StatusBadge({
  tone,
  children,
  dot = false,
}: {
  tone: BadgeTone;
  children: ReactNode;
  dot?: boolean;
}) {
  const styles: Record<BadgeTone, string> = {
    healthy: 'bg-[#3D8B68]/12 text-[#255C43] border-[#3D8B68]/25',
    slow: 'bg-[#F5C65D]/30 text-[#7A5908] border-[#D99B1F]/35',
    danger: 'bg-[#DC4545]/12 text-[#A62828] border-[#DC4545]/25',
    brand: 'bg-[#C65A17]/12 text-[#9F4410] border-[#C65A17]/25',
    neutral: 'bg-[#F3F0EB] text-[#57514C] border-[#DCD6CE]',
  };
  const dotColors: Record<BadgeTone, string> = {
    healthy: 'bg-[#3D8B68]',
    slow: 'bg-[#D99B1F]',
    danger: 'bg-[#DC4545]',
    brand: 'bg-[#C65A17]',
    neutral: 'bg-[#6B645F]',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${styles[tone]}`}
    >
      {dot ? <span className={`h-1.5 w-1.5 rounded-full ${dotColors[tone]}`} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export function SectionCard({
  title,
  subtitle,
  action,
  children,
  className = '',
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-[#DCD6CE] bg-white shadow-[0_1px_2px_rgba(41,37,36,0.04)] ${className}`}
    >
      {title || action ? (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DCD6CE]/70 px-5 py-4">
          <div>
            {title ? (
              <h2
                className="text-base font-bold text-[#292524]"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                {title}
              </h2>
            ) : null}
            {subtitle ? <p className="mt-0.5 text-xs text-[#6B645F]">{subtitle}</p> : null}
          </div>
          {action ? <div className="flex items-center gap-2">{action}</div> : null}
        </div>
      ) : null}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div
      className="animate-pulse rounded-xl border border-[#DCD6CE] bg-white p-5"
      aria-busy="true"
      aria-label="Loading content"
    >
      <div className="h-3.5 w-28 rounded bg-[#F3F0EB]" />
      <div className="mt-3 h-7 w-24 rounded bg-[#F3F0EB]" />
      {lines > 2 ? <div className="mt-3 h-3 w-40 rounded bg-[#F3F0EB]" /> : null}
    </div>
  );
}

export function SkeletonTable({ rows = 5, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="animate-pulse space-y-2.5" aria-busy="true" aria-label="Loading table">
      <div className="grid gap-3 border-b border-[#DCD6CE]/60 pb-2.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: cols }).map((_, idx) => (
          <div key={idx} className="h-3 rounded bg-[#F3F0EB]" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div
          key={r}
          className="grid gap-3 py-2"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: cols }).map((__, c) => (
            <div key={c} className="h-4 rounded bg-[#F3F0EB]/80" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#DCD6CE] bg-[#FAFAF9] px-6 py-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3F0EB] text-[#6B645F]">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3
        className="mt-3 text-sm font-bold text-[#292524]"
        style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
      >
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-xs text-[#6B645F]">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function ErrorBanner({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DC4545]/30 bg-[#DC4545]/8 px-4 py-3 text-sm text-[#A62828]"
    >
      <div className="flex items-center gap-2.5">
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </div>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DC4545]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#A62828] hover:bg-[#DC4545]/5"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      ) : null}
    </div>
  );
}

export function PaginationBar({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (next: number) => void;
}) {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(totalItems, page * pageSize);

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD6CE]/70 pt-3.5 text-xs text-[#6B645F]">
      <span className="tabular-nums">
        Showing <strong className="font-semibold text-[#292524]">{start}–{end}</strong> of{' '}
        <strong className="font-semibold text-[#292524]">{totalItems}</strong>
      </span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="inline-flex items-center gap-1 rounded-lg border border-[#DCD6CE] bg-white px-2.5 py-1.5 font-medium text-[#292524] hover:bg-[#F3F0EB] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </button>
        <span className="px-2 tabular-nums font-medium text-[#292524]">
          Page {page} of {Math.max(1, totalPages)}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="inline-flex items-center gap-1 rounded-lg border border-[#DCD6CE] bg-white px-2.5 py-1.5 font-medium text-[#292524] hover:bg-[#F3F0EB] disabled:cursor-not-allowed disabled:opacity-45"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
