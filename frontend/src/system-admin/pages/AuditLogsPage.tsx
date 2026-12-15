import { useEffect, useMemo, useState } from 'react';
import { Download, Search, X } from 'lucide-react';
import {
  EmptyState,
  ErrorBanner,
  PaginationBar,
  SectionCard,
  SkeletonTable,
  StatusBadge,
  type BadgeTone,
} from '../components/UiPrimitives';
import { useSystemAdmin } from '../context/SystemAdminContext';
import type { AuditLogEntry, AuditLogType } from '../types';
import { downloadCsv, formatDateTime } from '../utils/formatters';

const PAGE_SIZE = 8;

const TABS: { key: 'all' | AuditLogType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'security', label: 'Security' },
  { key: 'operation', label: 'Operation' },
  { key: 'system', label: 'System' },
];

export function AuditLogsPage() {
  const { auditLogs } = useSystemAdmin();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | AuditLogType>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedLog, setSelectedLog] = useState<AuditLogEntry | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 240);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!selectedLog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLog(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedLog]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return auditLogs.filter((log) => {
      if (activeTab !== 'all' && log.log_type !== activeTab) return false;
      if (!q) return true;
      return (
        log.action.toLowerCase().includes(q) ||
        log.actor_name.toLowerCase().includes(q) ||
        log.actor_email.toLowerCase().includes(q) ||
        log.description.toLowerCase().includes(q) ||
        log.target_table.toLowerCase().includes(q) ||
        log.ip_address.toLowerCase().includes(q)
      );
    });
  }, [auditLogs, activeTab, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleExportCsv = () => {
    try {
      setError(null);
      const stamp = new Date().toISOString().slice(0, 10);
      downloadCsv(
        `straysafe_audit_logs_${activeTab}_${stamp}.csv`,
        [
          'Log ID',
          'Timestamp',
          'Actor',
          'Actor Email',
          'Role',
          'Action',
          'Log Type',
          'Target Table',
          'Target ID',
          'IP Address',
          'Description',
          'Old Value',
          'New Value',
        ],
        filtered.map((l) => [
          l.log_id,
          l.created_at,
          l.actor_name,
          l.actor_email,
          l.actor_role,
          l.action,
          l.log_type,
          l.target_table,
          l.target_id ?? '',
          l.ip_address,
          l.description,
          l.old_value ? JSON.stringify(l.old_value) : '',
          l.new_value ? JSON.stringify(l.new_value) : '',
        ])
      );
    } catch {
      setError('Failed to generate CSV export.');
    }
  };

  const logTypeTone = (t: AuditLogType): BadgeTone =>
    t === 'security' ? 'danger' : t === 'system' ? 'brand' : 'neutral';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#57514C]">
          Immutable security, operational, and system event log. Click any row to inspect Old/New
          JSON values.
        </p>
        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filtered.length === 0}
          className="inline-flex items-center gap-2 rounded-lg bg-[#C65A17] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A94A12] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV ({filtered.length})
        </button>
      </div>

      {error ? <ErrorBanner message={error} onRetry={() => setError(null)} /> : null}

      <SectionCard>
        {/* Filter Tabs + Search */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter audit logs by type"
            className="inline-flex rounded-lg border border-[#DCD6CE] bg-[#FAFAF9] p-1"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.key);
                    setPage(1);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#9F4410] shadow-xs border border-[#DCD6CE]/80'
                      : 'text-[#57514C] hover:text-[#292524]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="w-full sm:w-72">
            <label htmlFor="audit-search" className="sr-only">
              Search audit logs
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B645F]" />
              <input
                id="audit-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search action, actor, table, IP…"
                className="w-full rounded-lg border border-[#DCD6CE] bg-white py-2 pl-9 pr-3 text-sm text-[#292524] placeholder:text-[#6B645F]/70 focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <SkeletonTable rows={7} cols={5} />
        ) : paginated.length === 0 ? (
          <EmptyState
            title="No audit log entries found"
            description="Try switching the log type tab or clearing your search term."
            action={
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setSearch('');
                  setPage(1);
                }}
                className="rounded-lg border border-[#DCD6CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#292524] hover:bg-[#F3F0EB]"
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#DCD6CE] text-xs font-semibold uppercase tracking-wider text-[#6B645F]">
                    <th className="py-2.5 pr-4">Time</th>
                    <th className="py-2.5 pr-4">Actor</th>
                    <th className="py-2.5 pr-4">Action &amp; Summary</th>
                    <th className="py-2.5 pr-4">Target</th>
                    <th className="py-2.5">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCD6CE]/60">
                  {paginated.map((log) => (
                    <tr
                      key={log.log_id}
                      tabIndex={0}
                      role="button"
                      onClick={() => setSelectedLog(log)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLog(log);
                        }
                      }}
                      className="cursor-pointer transition-colors hover:bg-[#F3F0EB]/65 focus:bg-[#F3F0EB]/80 focus:outline-none"
                    >
                      <td className="py-3 pr-4 text-xs text-[#57514C] whitespace-nowrap tabular-nums">
                        {formatDateTime(log.created_at)}
                      </td>
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-[#292524]">{log.actor_name}</p>
                        <p className="text-xs text-[#6B645F]">{log.ip_address}</p>
                      </td>
                      <td className="py-3 pr-4">
                        <p className="font-mono text-xs font-semibold text-[#292524]">{log.action}</p>
                        <p className="mt-0.5 text-xs text-[#57514C] line-clamp-1">{log.description}</p>
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-[#57514C]">
                        {log.target_table}
                        {log.target_id ? `#${log.target_id}` : ''}
                      </td>
                      <td className="py-3">
                        <StatusBadge tone={logTypeTone(log.log_type)}>
                          {log.log_type.charAt(0).toUpperCase() + log.log_type.slice(1)}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <PaginationBar
              page={safePage}
              totalPages={totalPages}
              totalItems={filtered.length}
              pageSize={PAGE_SIZE}
              onPageChange={setPage}
            />
          </>
        )}
      </SectionCard>

      {/* Old / New Value JSON Diff Drawer */}
      {selectedLog ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#292524]/45 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-drawer-title"
          onClick={() => setSelectedLog(null)}
        >
          <div
            className="flex h-full w-full max-w-xl flex-col border-l border-[#DCD6CE] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#DCD6CE] px-5 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <StatusBadge tone={logTypeTone(selectedLog.log_type)}>
                    {selectedLog.log_type.toUpperCase()}
                  </StatusBadge>
                  <span className="font-mono text-xs text-[#6B645F]">
                    Log #{selectedLog.log_id}
                  </span>
                </div>
                <h2
                  id="audit-drawer-title"
                  className="mt-1.5 font-mono text-sm font-bold text-[#292524]"
                >
                  {selectedLog.action}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="Close audit detail drawer"
                className="rounded-lg p-1.5 text-[#6B645F] hover:bg-[#F3F0EB]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 text-sm">
              <p className="text-[#292524] leading-relaxed">{selectedLog.description}</p>

              <dl className="grid grid-cols-1 gap-3 rounded-xl border border-[#DCD6CE] bg-[#FAFAF9] p-4 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-[#6B645F]">Timestamp</dt>
                  <dd className="mt-0.5 text-[#292524] tabular-nums">
                    {formatDateTime(selectedLog.created_at)}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#6B645F]">Actor</dt>
                  <dd className="mt-0.5 text-[#292524]">
                    {selectedLog.actor_name} ({selectedLog.actor_role})
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#6B645F]">Target</dt>
                  <dd className="mt-0.5 font-mono text-[#292524]">
                    {selectedLog.target_table}
                    {selectedLog.target_id ? ` / ${selectedLog.target_id}` : ''}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#6B645F]">IP Address</dt>
                  <dd className="mt-0.5 font-mono text-[#292524]">{selectedLog.ip_address}</dd>
                </div>
              </dl>

              {/* JSON Diff */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#A62828]">
                    Old Value (JSON)
                  </p>
                  <pre className="max-h-72 overflow-auto rounded-xl border border-[#DC4545]/25 bg-[#DC4545]/5 p-3 font-mono text-xs text-[#292524]">
                    {selectedLog.old_value
                      ? JSON.stringify(selectedLog.old_value, null, 2)
                      : 'null (no prior state)'}
                  </pre>
                </div>
                <div>
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#255C43]">
                    New Value (JSON)
                  </p>
                  <pre className="max-h-72 overflow-auto rounded-xl border border-[#3D8B68]/25 bg-[#3D8B68]/6 p-3 font-mono text-xs text-[#292524]">
                    {selectedLog.new_value
                      ? JSON.stringify(selectedLog.new_value, null, 2)
                      : 'null'}
                  </pre>
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#DCD6CE] bg-[#FAFAF9] px-5 py-3">
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="rounded-lg border border-[#DCD6CE] bg-white px-4 py-1.5 text-xs font-semibold text-[#292524] hover:bg-[#F3F0EB]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
