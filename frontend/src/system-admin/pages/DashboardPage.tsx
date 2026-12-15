import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArchiveRestore,
  ArrowRight,
  Database,
  HardDrive,
  RefreshCw,
  Users,
  Wrench,
} from 'lucide-react';
import { SYSTEM_ADMIN_LIVE_BASE } from '../../live/config';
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
import { formatDateTime, formatRelativeTime } from '../utils/formatters';

export function DashboardPage() {
  const { users, maintenance, storageHealth, auditLogs, backups, refreshStorageHealth } =
    useSystemAdmin();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 260);
    return () => clearTimeout(t);
  }, []);

  const handleRefresh = async () => {
    setError(null);
    setRefreshing(true);
    try {
      await refreshStorageHealth();
    } catch {
      setError('Could not refresh system overview metrics. Please try again.');
    } finally {
      setRefreshing(false);
    }
  };

  const totalUsers = users.length;
  const activeLeaders = users.filter((u) => u.role_id === 2 && u.status === 'Active').length;
  const totalStorageMb =
    storageHealth.storage.database_size_mb + storageHealth.storage.local_uploads_mb;
  const lastBackup = backups.find((b) => b.action === 'backup' && b.status === 'success') ?? backups[0];
  const recentLogs = auditLogs.slice(0, 10);

  const dbStatusTone: BadgeTone =
    storageHealth.db_health.status === 'Healthy'
      ? 'healthy'
      : storageHealth.db_health.status === 'Slow'
        ? 'slow'
        : 'danger';

  const connPct =
    storageHealth.db_health.max_connections > 0
      ? Math.round(
          (storageHealth.db_health.threads_connected / storageHealth.db_health.max_connections) * 100
        )
      : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[#57514C]">
            Platform health, accounts, storage footprint, and recent security &amp; system audit activity.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleRefresh()}
          disabled={refreshing}
          className="inline-flex items-center gap-2 rounded-lg border border-[#DCD6CE] bg-white px-3.5 py-2 text-xs font-semibold text-[#292524] hover:bg-[#F3F0EB] disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-[#C65A17] ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? 'Refreshing…' : 'Refresh Overview'}
        </button>
      </div>

      {error ? <ErrorBanner message={error} onRetry={() => void handleRefresh()} /> : null}

      {/* 5 KPI Cards */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {/* 1. Database Status */}
          <div className="rounded-xl border border-[#DCD6CE] bg-white p-4 shadow-[0_1px_2px_rgba(41,37,36,0.04)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#6B645F]">Database Status</span>
              <Database className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
            </div>
            <div className="mt-3 flex items-center gap-2">
              <StatusBadge tone={dbStatusTone} dot>
                {storageHealth.db_health.status}
              </StatusBadge>
            </div>
            <p className="mt-2.5 text-xs text-[#57514C] tabular-nums">
              Ping latency:{' '}
              <strong className="font-semibold text-[#292524]">
                {storageHealth.db_health.status === 'Unreachable'
                  ? 'N/A'
                  : `${storageHealth.db_health.latency_ms} ms`}
              </strong>
            </p>
          </div>

          {/* 2. Total Users & Active Leaders */}
          <div className="rounded-xl border border-[#DCD6CE] bg-white p-4 shadow-[0_1px_2px_rgba(41,37,36,0.04)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#6B645F]">Total Users</span>
              <Users className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
            </div>
            <p
              className="mt-2 text-2xl font-extrabold tabular-nums text-[#292524]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              {totalUsers}
            </p>
            <p className="mt-1 text-xs text-[#57514C] tabular-nums">
              <strong className="font-semibold text-[#255C43]">{activeLeaders}</strong> Active
              Subdivision Leaders
            </p>
          </div>

          {/* 3. Maintenance Mode */}
          <div className="rounded-xl border border-[#DCD6CE] bg-white p-4 shadow-[0_1px_2px_rgba(41,37,36,0.04)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#6B645F]">Maintenance Mode</span>
              <Wrench className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
            </div>
            <div className="mt-3">
              <StatusBadge tone={maintenance.enabled ? 'slow' : 'healthy'} dot>
                {maintenance.enabled ? 'Enabled (Writes Paused)' : 'Normal Operation'}
              </StatusBadge>
            </div>
            <p className="mt-2.5 text-xs text-[#6B645F]">
              Updated {formatRelativeTime(maintenance.updated_at)}
            </p>
          </div>

          {/* 4. Storage Used */}
          <div className="rounded-xl border border-[#DCD6CE] bg-white p-4 shadow-[0_1px_2px_rgba(41,37,36,0.04)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#6B645F]">Storage Used</span>
              <HardDrive className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
            </div>
            <p
              className="mt-2 text-2xl font-extrabold tabular-nums text-[#292524]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              {totalStorageMb.toFixed(1)} <span className="text-sm font-semibold text-[#6B645F]">MB</span>
            </p>
            <p className="mt-1 text-xs text-[#57514C] tabular-nums">
              DB {storageHealth.storage.database_size_mb} MB · Uploads{' '}
              {storageHealth.storage.local_uploads_mb} MB
            </p>
          </div>

          {/* 5. Last Backup */}
          <div className="rounded-xl border border-[#DCD6CE] bg-white p-4 shadow-[0_1px_2px_rgba(41,37,36,0.04)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#6B645F]">Last Backup</span>
              <ArchiveRestore className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
            </div>
            <p
              className="mt-2 text-base font-bold text-[#292524]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              {lastBackup ? formatRelativeTime(lastBackup.created_at) : 'No backups'}
            </p>
            <p className="mt-1 truncate text-xs text-[#6B645F]" title={lastBackup?.filename}>
              {lastBackup ? formatDateTime(lastBackup.created_at) : 'Run a snapshot in Backup & Restore'}
            </p>
          </div>
        </div>
      )}

      {/* Active vs. Max Database Connections */}
      <SectionCard
        title="Active vs. Max Database Connections"
        subtitle={`${storageHealth.db_health.version} · ${storageHealth.db_health.database_name} · Checked ${formatRelativeTime(storageHealth.checked_at)}`}
        action={
          <Link
            to={`${SYSTEM_ADMIN_LIVE_BASE}/storage`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#9F4410] hover:underline"
          >
            Full Diagnostics
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      >
        {loading ? (
          <div className="h-14 animate-pulse rounded-lg bg-[#F3F0EB]" />
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-[#3D8B68]" aria-hidden="true" />
                <span className="font-semibold text-[#292524] tabular-nums">
                  {storageHealth.db_health.threads_connected} / {storageHealth.db_health.max_connections}{' '}
                  connections
                </span>
                <span className="text-xs text-[#6B645F]">
                  ({storageHealth.db_health.threads_running} actively running)
                </span>
              </div>
              <span className="text-xs font-semibold tabular-nums text-[#57514C]">
                {connPct}% utilization
              </span>
            </div>
            <div
              className="h-3 w-full overflow-hidden rounded-full bg-[#F3F0EB]"
              role="progressbar"
              aria-valuenow={connPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Database connection utilization"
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
            <div className="flex flex-wrap gap-4 text-xs text-[#6B645F] tabular-nums">
              <span>
                SQLAlchemy Pool:{' '}
                <strong className="text-[#292524]">
                  {storageHealth.db_health.pool_checked_out} checked out
                </strong>{' '}
                / {storageHealth.db_health.pool_size} size ({storageHealth.db_health.pool_checked_in} idle,{' '}
                {storageHealth.db_health.pool_overflow} overflow)
              </span>
            </div>
          </div>
        )}
      </SectionCard>

      {/* Recent Audit Activity (10 latest) */}
      <SectionCard
        title="Recent Audit Activity"
        subtitle="10 most recent security, operational, and system events"
        action={
          <Link
            to={`${SYSTEM_ADMIN_LIVE_BASE}/audit-logs`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#9F4410] hover:underline"
          >
            View All Logs
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      >
        {loading ? (
          <SkeletonTable rows={6} cols={4} />
        ) : recentLogs.length === 0 ? (
          <EmptyState
            title="No audit activity recorded yet"
            description="Administrative and security events will appear here automatically."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCD6CE] text-xs font-semibold uppercase tracking-wider text-[#6B645F]">
                  <th className="py-2.5 pr-4">Time</th>
                  <th className="py-2.5 pr-4">Actor</th>
                  <th className="py-2.5 pr-4">Action</th>
                  <th className="py-2.5">Log Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6CE]/60">
                {recentLogs.map((log) => {
                  const typeTone: BadgeTone =
                    log.log_type === 'security'
                      ? 'danger'
                      : log.log_type === 'system'
                        ? 'brand'
                        : 'neutral';
                  return (
                    <tr key={log.log_id} className="hover:bg-[#FAFAF9]">
                      <td className="py-3 pr-4 text-xs text-[#57514C] whitespace-nowrap tabular-nums">
                        {formatDateTime(log.created_at)}
                      </td>
                      <td className="py-3 pr-4">
                        <p className="text-sm font-medium text-[#292524]">{log.actor_name}</p>
                        <p className="text-xs text-[#6B645F]">{log.actor_role}</p>
                      </td>
                      <td className="py-3 pr-4">
                        <p className="font-mono text-xs font-semibold text-[#292524]">{log.action}</p>
                        <p className="mt-0.5 text-xs text-[#57514C] line-clamp-1">{log.description}</p>
                      </td>
                      <td className="py-3">
                        <StatusBadge tone={typeTone}>
                          {log.log_type.charAt(0).toUpperCase() + log.log_type.slice(1)}
                        </StatusBadge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>
    </div>
  );
}
