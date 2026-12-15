import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  ArchiveRestore,
  CheckCircle2,
  DatabaseBackup,
  Download,
  FileUp,
  ShieldAlert,
} from 'lucide-react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import {
  EmptyState,
  ErrorBanner,
  SectionCard,
  SkeletonTable,
  StatusBadge,
  type BadgeTone,
} from '../components/UiPrimitives';
import { useSystemAdmin } from '../context/SystemAdminContext';
import {
  downloadMockSqlBackup,
  formatBytes,
  formatDateTime,
} from '../utils/formatters';

const MAX_SQL_BYTES = 50 * 1024 * 1024; // 50 MB

export function BackupRestorePage() {
  const { backups, storageHealth, createBackup, restoreFromSql } = useSystemAdmin();

  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [restoreConfirmOpen, setRestoreConfirmOpen] = useState(false);
  const [lastRestoreBanner, setLastRestoreBanner] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 240);
    return () => clearTimeout(t);
  }, []);

  const handleDownloadNewBackup = async () => {
    setError(null);
    setCreating(true);
    try {
      await createBackup();
    } catch {
      setError('Failed to generate SQL backup.');
    } finally {
      setCreating(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    setLastRestoreBanner(null);
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      return;
    }
    if (!file.name.toLowerCase().endsWith('.sql')) {
      setSelectedFile(null);
      setFileError('Only .sql database dump files are accepted.');
      return;
    }
    if (file.size > MAX_SQL_BYTES) {
      setSelectedFile(null);
      setFileError('Selected file exceeds the 50 MB maximum upload limit.');
      return;
    }
    if (file.size === 0) {
      setSelectedFile(null);
      setFileError('The selected .sql file is empty.');
      return;
    }
    setSelectedFile(file);
  };

  const handleExecuteRestore = async () => {
    if (!selectedFile) return;
    setRestoring(true);
    setError(null);
    try {
      const { preRestoreFilename } = await restoreFromSql(selectedFile);
      setLastRestoreBanner(
        `Database restored from ${selectedFile.name}. Automatic pre-restore snapshot saved as ${preRestoreFilename}.`
      );
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setRestoreConfirmOpen(false);
    } catch {
      setError('Database restore failed. The pre-restore safety snapshot remains intact.');
    } finally {
      setRestoring(false);
    }
  };

  const actionTone = (action: 'backup' | 'pre_restore' | 'restore'): BadgeTone =>
    action === 'restore' ? 'danger' : action === 'pre_restore' ? 'slow' : 'healthy';

  const actionLabel = (action: 'backup' | 'pre_restore' | 'restore') =>
    action === 'pre_restore'
      ? 'Pre-Restore Snapshot'
      : action === 'restore'
        ? 'Restore'
        : 'Backup';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#57514C]">
          Generate on-demand SQL backups, download saved snapshots, or perform a guarded database
          restore.
        </p>
        <button
          type="button"
          onClick={() => void handleDownloadNewBackup()}
          disabled={creating}
          className="inline-flex items-center gap-2 rounded-lg bg-[#C65A17] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A94A12] disabled:cursor-not-allowed disabled:opacity-55"
        >
          <DatabaseBackup className="h-4 w-4" />
          {creating ? 'Generating .sql Snapshot…' : 'Download New Backup (.sql)'}
        </button>
      </div>

      {error ? <ErrorBanner message={error} onRetry={() => setError(null)} /> : null}

      {lastRestoreBanner ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#3D8B68]/35 bg-[#3D8B68]/10 px-4 py-3 text-xs font-medium text-[#255C43]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{lastRestoreBanner}</span>
        </div>
      ) : null}

      {/* Saved Backups Table */}
      <SectionCard
        title="Saved Backups & Restore History"
        subtitle="Stored locally in gitignored backend/backups/. Credentials are never included in exports."
      >
        {loading ? (
          <SkeletonTable rows={5} cols={5} />
        ) : backups.length === 0 ? (
          <EmptyState
            title="No saved backups yet"
            description="Click Download New Backup (.sql) above to create your first database snapshot."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCD6CE] text-xs font-semibold uppercase tracking-wider text-[#6B645F]">
                  <th className="py-2.5 pr-4">Filename</th>
                  <th className="py-2.5 pr-4">Type</th>
                  <th className="py-2.5 pr-4 text-right">Size</th>
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6CE]/60">
                {backups.map((b) => (
                  <tr key={b.backup_id} className="hover:bg-[#FAFAF9]">
                    <td className="py-3 pr-4">
                      <p className="font-mono text-xs font-semibold text-[#292524]">{b.filename}</p>
                      <p className="mt-0.5 text-xs text-[#6B645F]">{b.notes}</p>
                    </td>
                    <td className="py-3 pr-4">
                      <StatusBadge tone={actionTone(b.action)}>{actionLabel(b.action)}</StatusBadge>
                    </td>
                    <td className="py-3 pr-4 text-right text-xs text-[#57514C] whitespace-nowrap tabular-nums">
                      {formatBytes(b.size_bytes)}
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#57514C] whitespace-nowrap tabular-nums">
                      {formatDateTime(b.created_at)}
                    </td>
                    <td className="py-3 text-right">
                      {b.action !== 'restore' ? (
                        <button
                          type="button"
                          onClick={() =>
                            downloadMockSqlBackup(b.filename, storageHealth.db_health.database_name)
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD6CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#292524] hover:bg-[#F3F0EB]"
                        >
                          <Download className="h-3.5 w-3.5 text-[#C65A17]" />
                          Download
                        </button>
                      ) : (
                        <span className="text-xs text-[#6B645F]">Restore event</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>

      {/* Restore Card */}
      <SectionCard
        title="Restore Database from .sql File"
        subtitle="Strictly guarded recovery workflow. No raw SQL console is exposed."
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-[#D99B1F]/40 bg-[#F5C65D]/25 p-4 text-xs leading-relaxed text-[#5C4104]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#9F6B06]" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#292524]">
                Automatic Pre-Restore Safety Backup Enabled
              </p>
              <p className="mt-0.5">
                Before any restore executes, STRAYSAFE automatically creates and saves a timestamped{' '}
                <code className="rounded bg-white/80 px-1 py-0.5 font-mono">pre_restore_*.sql</code>{' '}
                snapshot of the current database so you can recover if the uploaded file is
                incomplete.
              </p>
            </div>
          </div>

          {fileError ? <ErrorBanner message={fileError} /> : null}

          <div className="rounded-xl border border-dashed border-[#DCD6CE] bg-[#FAFAF9] p-5">
            <label htmlFor="restore-sql-file" className="block text-xs font-semibold text-[#292524]">
              Select SQL Dump File (.sql, max 50 MB)
            </label>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                id="restore-sql-file"
                type="file"
                accept=".sql"
                onChange={handleFileChange}
                className="block w-full max-w-md text-xs text-[#57514C] file:mr-3 file:rounded-lg file:border file:border-[#DCD6CE] file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#292524] hover:file:bg-[#F3F0EB]"
              />
            </div>

            {selectedFile ? (
              <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-xs text-[#292524]">
                <FileUp className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
                <span className="font-mono font-semibold">{selectedFile.name}</span>
                <span className="text-[#6B645F] tabular-nums">
                  ({formatBytes(selectedFile.size)})
                </span>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD6CE]/70 pt-4">
            <p className="flex items-center gap-1.5 text-xs text-[#A62828]">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              Restoring overwrites existing tables and records in{' '}
              <code className="font-mono">{storageHealth.db_health.database_name}</code>.
            </p>
            <button
              type="button"
              disabled={!selectedFile || restoring}
              onClick={() => setRestoreConfirmOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#DC4545] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B83232] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArchiveRestore className="h-4 w-4" />
              Restore Database…
            </button>
          </div>
        </div>
      </SectionCard>

      <ConfirmDialog
        open={restoreConfirmOpen}
        title="Confirm Full Database Restore"
        description={
          <>
            You are about to restore <strong>{storageHealth.db_health.database_name}</strong> using{' '}
            <code className="rounded bg-[#F3F0EB] px-1 py-0.5 font-mono text-xs text-[#292524]">
              {selectedFile?.name}
            </code>
            . An automatic pre-restore safety backup will be saved first, and this action will be
            recorded in the security audit log.
          </>
        }
        confirmLabel="Run Database Restore"
        tone="danger"
        requirePhrase="RESTORE DATABASE"
        busy={restoring}
        onConfirm={handleExecuteRestore}
        onCancel={() => setRestoreConfirmOpen(false)}
      />
    </div>
  );
}
