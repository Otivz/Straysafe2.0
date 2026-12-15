import { useEffect, useState } from 'react';
import {
  Activity,
  Cloud,
  Database,
  FolderOpen,
  HardDrive,
  Lock,
  RefreshCw,
  Server,
} from 'lucide-react';
import {
  EmptyState,
  ErrorBanner,
  SectionCard,
  SkeletonCard,
  SkeletonTable,
  StatusBadge,
  type BadgeTone,
} from '../components/UiPrimitives';
import { useSystemAdmin } from '../context/SystemAdminContext';
import type { DbHealthStatus } from '../types';
import { formatDateTime, formatUptime } from '../utils/formatters';

export function StorageHealthPage() {
  const { storageHealth, refreshStorageHealth } = useSystemAdmin();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 260);
    return () => clearTimeout(t);
  }, []);

  const handleRefresh = async (simulate?: DbHealthStatus) => {
    setError(null);
    setRefreshing(true);
    try {
      await refreshStorageHealth(simulate);
    } catch {
      setError('Unable to run database health diagnostics.');
    } finally {
      setRefreshing(false);
    }
  };

  const { db_health: db, storage } = storageHealth;
  const statusTone: BadgeTone =
    db.status === 'Healthy' ? 'healthy' : db.status === 'Slow' ? 'slow' : 'danger';

  const connPct =
    db.max_connections > 0 ? Math.round((db.threads_connected / db.max_connections) * 100) : 0;
  const maxTableMb = Math.max(...storage.top_tables.map((t) => t.total_mb), 1);
  const totalMedia = storage.cloudinary_media_count + storage.local_media_count;
  const cloudPct = totalMedia > 0 ? Math.round((storage.cloudinary_media_count / totalMedia) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-[#57514C]">
          <Lock className="h-4 w-4 text-[#6B645F]" aria-hidden="true" />
          <span>Read-only infrastructure diagnostics. Database credentials are never exposed.</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleRefresh('Healthy')}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C65A17] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A94A12] disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Checking…' : 'Refresh Check'}
          </button>
        </div>
      </div>

      {error ? <ErrorBanner message={error} onRetry={() => void handleRefresh()} /> : null}

      {/* SECTION 1: DATABASE HEALTH */}
      <SectionCard
        title="Database Health"
        subtitle={`Last checked ${formatDateTime(storageHealth.checked_at)} · Schema: ${db.database_name}`}
        action={
          <div className="flex items-center gap-2">
            <StatusBadge tone={statusTone} dot>
              {db.status}
            </StatusBadge>
          </div>
        }
      >
        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            {db.status === 'Unreachable' ? (
              <ErrorBanner
                message="Database ping failed. MySQL server did not respond to SELECT 1."
                onRetry={() => void handleRefresh('Healthy')}
              />
            ) : null}

            {/* Top Health Metrics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#DCD6CE]/80 bg-[#FAFAF9] p-4">
                <p className="text-xs font-semibold text-[#6B645F]">Ping Latency</p>
                <p
                  className="mt-1.5 text-2xl font-extrabold tabular-nums text-[#292524]"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  {db.status === 'Unreachable' ? '—' : `${db.latency_ms} ms`}
                </p>
                <p className="mt-1 text-[11px] text-[#6B645F]">
                  Healthy &lt; 100 ms · Slow ≥ 100 ms
                </p>
              </div>

              <div className="rounded-xl border border-[#DCD6CE]/80 bg-[#FAFAF9] p-4">
                <p className="text-xs font-semibold text-[#6B645F]">Server Version</p>
                <p
                  className="mt-1.5 text-lg font-bold text-[#292524]"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  {db.version}
                </p>
                <p className="mt-1 text-[11px] text-[#6B645F] tabular-nums">
                  {db.innodb_tables}/{db.total_tables} InnoDB tables
                </p>
              </div>

              <div className="rounded-xl border border-[#DCD6CE]/80 bg-[#FAFAF9] p-4">
                <p className="text-xs font-semibold text-[#6B645F]">Server Uptime</p>
                <p
                  className="mt-1.5 text-2xl font-extrabold tabular-nums text-[#292524]"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  {formatUptime(db.uptime_seconds)}
                </p>
                <p className="mt-1 text-[11px] text-[#6B645F]">Continuous availability</p>
              </div>

              <div className="rounded-xl border border-[#DCD6CE]/80 bg-[#FAFAF9] p-4">
                <p className="text-xs font-semibold text-[#6B645F]">Estimated Rows</p>
                <p
                  className="mt-1.5 text-2xl font-extrabold tabular-nums text-[#292524]"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  {db.total_rows.toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-[#6B645F] tabular-nums">
                  Across {db.total_tables} schema tables
                </p>
              </div>
            </div>

            {/* Connections Gauge + SQLAlchemy Pool Status */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-[#DCD6CE] bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-[#3D8B68]" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#292524]">Connections Gauge</h3>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[#57514C]">
                    {connPct}% of max
                  </span>
                </div>

                <div className="mt-3 flex items-baseline justify-between text-xs text-[#57514C] tabular-nums">
                  <span>
                    Threads_connected:{' '}
                    <strong className="text-[#292524]">{db.threads_connected}</strong> /{' '}
                    {db.max_connections}
                  </span>
                  <span>
                    Threads_running:{' '}
                    <strong className="text-[#255C43]">{db.threads_running}</strong>
                  </span>
                </div>

                <div
                  className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#F3F0EB]"
                  role="progressbar"
                  aria-valuenow={connPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="MySQL threads connected percentage"
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      connPct >= 80
                        ? 'bg-[#DC4545]'
                        : connPct >= 60
                          ? 'bg-[#D99B1F]'
                          : 'bg-[#3D8B68]'
                    }`}
                    style={{ width: `${Math.max(2, connPct)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-[#DCD6CE] bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Server className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#292524]">
                      SQLAlchemy Connection Pool
                    </h3>
                  </div>
                  <StatusBadge tone="healthy">Active</StatusBadge>
                </div>

                <div className="mt-3 grid grid-cols-4 gap-2 text-center tabular-nums">
                  <div className="rounded-lg bg-[#FAFAF9] p-2 border border-[#DCD6CE]/60">
                    <p className="text-[11px] text-[#6B645F]">Pool Size</p>
                    <p className="mt-0.5 text-sm font-bold text-[#292524]">{db.pool_size}</p>
                  </div>
                  <div className="rounded-lg bg-[#FAFAF9] p-2 border border-[#DCD6CE]/60">
                    <p className="text-[11px] text-[#6B645F]">Checked In</p>
                    <p className="mt-0.5 text-sm font-bold text-[#255C43]">{db.pool_checked_in}</p>
                  </div>
                  <div className="rounded-lg bg-[#FAFAF9] p-2 border border-[#DCD6CE]/60">
                    <p className="text-[11px] text-[#6B645F]">Checked Out</p>
                    <p className="mt-0.5 text-sm font-bold text-[#9F4410]">{db.pool_checked_out}</p>
                  </div>
                  <div className="rounded-lg bg-[#FAFAF9] p-2 border border-[#DCD6CE]/60">
                    <p className="text-[11px] text-[#6B645F]">Overflow</p>
                    <p className="mt-0.5 text-sm font-bold text-[#292524]">{db.pool_overflow}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Demo State Preview Controls */}
            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#DCD6CE]/60 pt-3 text-[11px] text-[#6B645F]">
              <span>Mock health simulation:</span>
              {(['Healthy', 'Slow', 'Unreachable'] as DbHealthStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  disabled={refreshing}
                  onClick={() => void handleRefresh(st)}
                  className={`rounded-md border px-2 py-0.5 font-semibold transition-colors ${
                    db.status === st
                      ? 'border-[#C65A17] bg-[#C65A17]/10 text-[#9F4410]'
                      : 'border-[#DCD6CE] bg-white text-[#57514C] hover:bg-[#F3F0EB]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        )}
      </SectionCard>

      {/* SECTION 2: STORAGE USAGE SUMMARY CARDS */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#DCD6CE] bg-white p-5 shadow-[0_1px_2px_rgba(41,37,36,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#6B645F]">Database Size</span>
              <Database className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
            </div>
            <p
              className="mt-2 text-2xl font-extrabold tabular-nums text-[#292524]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              {storage.database_size_mb.toFixed(1)} <span className="text-sm font-semibold text-[#6B645F]">MB</span>
            </p>
            <p className="mt-1 text-xs text-[#57514C]">
              Data + index footprint in <code className="font-mono">{db.database_name}</code>
            </p>
          </div>

          <div className="rounded-xl border border-[#DCD6CE] bg-white p-5 shadow-[0_1px_2px_rgba(41,37,36,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#6B645F]">Local Uploads</span>
              <FolderOpen className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
            </div>
            <p
              className="mt-2 text-2xl font-extrabold tabular-nums text-[#292524]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              {storage.local_uploads_mb.toFixed(1)} <span className="text-sm font-semibold text-[#6B645F]">MB</span>
            </p>
            <p className="mt-1 text-xs text-[#57514C] tabular-nums">
              <strong className="font-semibold text-[#292524]">{storage.local_uploads_count}</strong>{' '}
              files in <code className="font-mono">backend/uploads/</code>
            </p>
          </div>

          <div className="rounded-xl border border-[#DCD6CE] bg-white p-5 shadow-[0_1px_2px_rgba(41,37,36,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#6B645F]">
                Media Files (Cloudinary vs. Local)
              </span>
              <Cloud className="h-4 w-4 text-[#3D8B68]" aria-hidden="true" />
            </div>
            <p
              className="mt-2 text-2xl font-extrabold tabular-nums text-[#292524]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              {totalMedia.toLocaleString()}{' '}
              <span className="text-sm font-semibold text-[#6B645F]">assets</span>
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F3F0EB]">
              <div className="h-full bg-[#3D8B68]" style={{ width: `${cloudPct}%` }} />
            </div>
            <p className="mt-1.5 text-xs text-[#57514C] tabular-nums">
              Cloudinary: <strong className="text-[#255C43]">{storage.cloudinary_media_count}</strong>{' '}
              ({cloudPct}%) · Local: <strong className="text-[#292524]">{storage.local_media_count}</strong>
            </p>
          </div>
        </div>
      )}

      {/* TOP 15 TABLES */}
      <SectionCard
        title="Top 15 Database Tables"
        subtitle="Sorted by total size (Data MB + Index MB) from information_schema.TABLES"
      >
        {loading ? (
          <SkeletonTable rows={8} cols={6} />
        ) : storage.top_tables.length === 0 ? (
          <EmptyState
            title="No table statistics available"
            description="Run Refresh Check to inspect table sizes."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCD6CE] text-xs font-semibold uppercase tracking-wider text-[#6B645F]">
                  <th className="py-2.5 pr-4">Table</th>
                  <th className="py-2.5 pr-4 text-right">Rows</th>
                  <th className="py-2.5 pr-4 text-right">Data MB</th>
                  <th className="py-2.5 pr-4 text-right">Index MB</th>
                  <th className="py-2.5 pr-4 text-right">Free MB</th>
                  <th className="py-2.5 w-52">Total MB</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6CE]/60 tabular-nums">
                {storage.top_tables.slice(0, 15).map((t) => {
                  const pct = Math.max(4, Math.round((t.total_mb / maxTableMb) * 100));
                  return (
                    <tr key={t.table_name} className="hover:bg-[#FAFAF9]">
                      <td className="py-2.5 pr-4 font-mono text-xs font-semibold text-[#292524]">
                        {t.table_name}
                      </td>
                      <td className="py-2.5 pr-4 text-right text-xs text-[#57514C]">
                        {t.rows.toLocaleString()}
                      </td>
                      <td className="py-2.5 pr-4 text-right text-xs text-[#57514C]">
                        {t.data_mb.toFixed(1)}
                      </td>
                      <td className="py-2.5 pr-4 text-right text-xs text-[#57514C]">
                        {t.index_mb.toFixed(1)}
                      </td>
                      <td className="py-2.5 pr-4 text-right text-xs text-[#6B645F]">
                        {t.free_mb.toFixed(1)}
                      </td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2.5">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F3F0EB]">
                            <div
                              className="h-full rounded-full bg-[#C65A17]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="w-12 text-right text-xs font-bold text-[#292524]">
                            {t.total_mb.toFixed(1)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>

      {/* UPLOADS BREAKDOWN BY FILE TYPE */}
      <SectionCard
        title="Local Uploads Breakdown by File Type"
        subtitle="Disk usage inside backend/uploads/ grouped by asset category"
      >
        {loading ? (
          <SkeletonTable rows={4} cols={4} />
        ) : storage.uploads_breakdown.length === 0 ? (
          <EmptyState
            title="No local upload files found"
            description="All media assets are currently stored remotely in Cloudinary."
          />
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {storage.uploads_breakdown.map((item) => (
              <div
                key={item.file_type}
                className="rounded-xl border border-[#DCD6CE] bg-[#FAFAF9] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <HardDrive className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
                  <span className="text-xs font-bold tabular-nums text-[#292524]">
                    {item.size_mb.toFixed(1)} MB
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#292524]">{item.file_type}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#6B645F]">{item.extensions}</p>
                <p className="mt-2 text-xs text-[#57514C] tabular-nums">
                  {item.file_count} file{item.file_count === 1 ? '' : 's'}
                </p>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
