/**
 * How two records compare, in plain words: Matched, Partly matches, Differs and Not compared. Used wherever the Leader reviews a
 * possible match (Related Report Review, Possible Pet Owners), so every screen reads the same way. No scores or percentages.
 */
export type CompareKind = 'matched' | 'partial' | 'differs' | 'not_compared';
export type CompareLine = { kind: CompareKind; text: string };

const GROUPS: Array<{ kind: CompareKind; label: string; cls: string }> = [
  { kind: 'matched', label: 'Matched', cls: 'text-[#3f6212]' },
  { kind: 'partial', label: 'Partly matches', cls: 'text-[#b45309]' },
  { kind: 'differs', label: 'Differs', cls: 'text-[#b91c1c]' },
  { kind: 'not_compared', label: 'Not compared', cls: 'text-[var(--sa-ink-3,#78716c)]' },
];

export function ComparisonLines({ lines, title, note }: { lines: CompareLine[]; title?: string; note?: string }) {
  if (lines.length === 0) return null;
  return (
    <div className="rounded-lg border border-[var(--sa-line)] bg-[var(--sa-sand)]/50 p-3">
      {title ? <p className="mb-1.5 mt-0 text-xs font-semibold text-[var(--sa-ink,#1c1917)]">{title}</p> : null}
      <dl className="m-0 space-y-1 text-xs leading-relaxed">
        {GROUPS.map((g) => {
          const items = lines.filter((l) => l.kind === g.kind);
          if (items.length === 0) return null;
          return (
            <div key={g.kind}>
              <dt className={`inline font-semibold ${g.cls}`}>{g.label}: </dt>
              <dd className="inline m-0 text-[var(--sa-ink-2,#44403c)]">{items.map((l) => l.text).join(' · ')}</dd>
            </div>
          );
        })}
      </dl>
      {note ? <p className="mb-0 mt-1.5 text-[11px] text-[var(--sa-ink-3,#78716c)]">{note}</p> : null}
    </div>
  );
}
