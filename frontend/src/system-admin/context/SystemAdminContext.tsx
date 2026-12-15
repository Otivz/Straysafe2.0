import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ROLE_ADMINISTRATOR } from '../../live/config';
import {
  DEMO_ADMIN_CREDENTIALS,
  INITIAL_AUDIT_LOGS,
  INITIAL_BACKUPS,
  INITIAL_FEATURE_TOGGLES,
  INITIAL_MAINTENANCE,
  INITIAL_POSITIONS,
  INITIAL_STORAGE_HEALTH,
  INITIAL_SUBDIVISIONS,
  INITIAL_USERS,
} from '../data/mockData';
import type {
  AccountStatus,
  AuditLogEntry,
  AuditLogType,
  BackupRecord,
  DbHealthStatus,
  FeatureToggle,
  MaintenanceState,
  PositionRecord,
  StorageHealthSnapshot,
  SubdivisionGeofence,
  SystemAdminUser,
} from '../types';
import { downloadMockSqlBackup } from '../utils/formatters';

export const SYSADMIN_STORAGE_KEY = 'sysadmin_user';

export interface ToastMessage {
  id: number;
  tone: 'success' | 'info' | 'warning' | 'danger';
  text: string;
}

interface NewLeaderInput {
  name: string;
  email: string;
  subdivision_id: number;
  position_id: number;
}

interface SystemAdminContextValue {
  // Auth (role_id === 4 only)
  currentAdmin: SystemAdminUser | null;
  login: (email: string, password: string) => Promise<{ ok: true } | { ok: false; error: string }>;
  logout: () => void;

  // Data
  users: SystemAdminUser[];
  positions: PositionRecord[];
  subdivisions: SubdivisionGeofence[];
  maintenance: MaintenanceState;
  featureToggles: FeatureToggle[];
  storageHealth: StorageHealthSnapshot;
  auditLogs: AuditLogEntry[];
  backups: BackupRecord[];

  // Actions
  addSubdivisionLeader: (input: NewLeaderInput) => Promise<void>;
  toggleUserStatus: (userId: number, nextStatus: AccountStatus) => Promise<void>;
  resendInviteOrReset: (userId: number) => Promise<void>;
  revokeUserSessions: (userId: number) => Promise<void>;
  addPosition: (name: string, description: string) => Promise<void>;
  deletePosition: (positionId: number) => Promise<void>;
  updateMaintenance: (enabled: boolean, message: string) => Promise<void>;
  toggleFeature: (settingKey: string, enabled: boolean) => Promise<void>;
  updateSubdivisionGeofence: (
    subdivisionId: number,
    patch: Pick<SubdivisionGeofence, 'center_lat' | 'center_lng' | 'radius_meters' | 'is_active'>
  ) => Promise<void>;
  refreshStorageHealth: (simulateStatus?: DbHealthStatus) => Promise<void>;
  createBackup: () => Promise<BackupRecord>;
  restoreFromSql: (file: File) => Promise<{ preRestoreFilename: string }>;

  // Toast feedback
  toasts: ToastMessage[];
  dismissToast: (id: number) => void;
}

const SystemAdminContext = createContext<SystemAdminContextValue | null>(null);

function readStoredAdmin(): SystemAdminUser | null {
  try {
    const raw =
      localStorage.getItem(SYSADMIN_STORAGE_KEY) ||
      sessionStorage.getItem(SYSADMIN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SystemAdminUser>;
    if (parsed && parsed.role_id === ROLE_ADMINISTRATOR && parsed.user_id && parsed.email) {
      return parsed as SystemAdminUser;
    }
    // Clear invalid or non-admin sessions immediately
    localStorage.removeItem(SYSADMIN_STORAGE_KEY);
    sessionStorage.removeItem(SYSADMIN_STORAGE_KEY);
    return null;
  } catch {
    localStorage.removeItem(SYSADMIN_STORAGE_KEY);
    sessionStorage.removeItem(SYSADMIN_STORAGE_KEY);
    return null;
  }
}

const delay = (ms = 260) => new Promise((resolve) => setTimeout(resolve, ms));

export function SystemAdminProvider({ children }: { children: ReactNode }) {
  const [currentAdmin, setCurrentAdmin] = useState<SystemAdminUser | null>(() => readStoredAdmin());
  const [users, setUsers] = useState<SystemAdminUser[]>(INITIAL_USERS);
  const [positions, setPositions] = useState<PositionRecord[]>(INITIAL_POSITIONS);
  const [subdivisions, setSubdivisions] = useState<SubdivisionGeofence[]>(INITIAL_SUBDIVISIONS);
  const [maintenance, setMaintenance] = useState<MaintenanceState>(INITIAL_MAINTENANCE);
  const [featureToggles, setFeatureToggles] = useState<FeatureToggle[]>(INITIAL_FEATURE_TOGGLES);
  const [storageHealth, setStorageHealth] = useState<StorageHealthSnapshot>(INITIAL_STORAGE_HEALTH);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [backups, setBackups] = useState<BackupRecord[]>(INITIAL_BACKUPS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((tone: ToastMessage['tone'], text: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, tone, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const appendAudit = useCallback(
    (entry: {
      action: string;
      log_type: AuditLogType;
      target_table: string;
      target_id: string | null;
      description: string;
      old_value: Record<string, unknown> | null;
      new_value: Record<string, unknown> | null;
      actor?: { name: string; email: string; role: string };
    }) => {
      const actor = entry.actor ?? {
        name: currentAdmin?.name ?? 'System Maintenance Admin',
        email: currentAdmin?.email ?? DEMO_ADMIN_CREDENTIALS.email,
        role: 'System Maintenance Admin',
      };
      setAuditLogs((prev) => {
        const nextId = (prev[0]?.log_id ?? 9400) + 1;
        const row: AuditLogEntry = {
          log_id: nextId,
          created_at: new Date().toISOString(),
          actor_name: actor.name,
          actor_email: actor.email,
          actor_role: actor.role,
          action: entry.action,
          log_type: entry.log_type,
          target_table: entry.target_table,
          target_id: entry.target_id,
          ip_address: '192.168.1.14',
          description: entry.description,
          old_value: entry.old_value,
          new_value: entry.new_value,
        };
        return [row, ...prev];
      });
    },
    [currentAdmin]
  );

  const clearSession = useCallback(() => {
    localStorage.removeItem(SYSADMIN_STORAGE_KEY);
    sessionStorage.removeItem(SYSADMIN_STORAGE_KEY);
    setCurrentAdmin(null);
  }, []);

  const login = useCallback(
    async (
      email: string,
      password: string
    ): Promise<{ ok: true } | { ok: false; error: string }> => {
      await delay(320);
      const normalized = email.trim().toLowerCase();
      if (!normalized || !password.trim()) {
        return { ok: false, error: 'Please enter both your email address and password.' };
      }

      const matched = users.find((u) => u.email.toLowerCase() === normalized);
      if (!matched) {
        clearSession();
        return { ok: false, error: 'Invalid email address or password.' };
      }

      // Strictly enforce role_id === 4; clear session if any other role tries to sign in
      if (matched.role_id !== ROLE_ADMINISTRATOR) {
        clearSession();
        appendAudit({
          action: 'PORTAL_ROLE_MISMATCH_BLOCKED',
          log_type: 'security',
          target_table: 'users',
          target_id: String(matched.user_id),
          description: `Non-admin account (role_id=${matched.role_id}) attempted to sign in at /system-admin/login; session cleared.`,
          old_value: null,
          new_value: { attempted_portal: '/system-admin/login', role_id: matched.role_id, result: '403_rejected' },
          actor: { name: matched.name, email: matched.email, role: matched.role_label },
        });
        return {
          ok: false,
          error:
            'Access denied. This portal is restricted to System Maintenance Administrators. Your session has been cleared.',
        };
      }

      if (password !== DEMO_ADMIN_CREDENTIALS.password) {
        clearSession();
        appendAudit({
          action: 'ADMIN_LOGIN_FAILED',
          log_type: 'security',
          target_table: 'users',
          target_id: String(matched.user_id),
          description: 'Failed password attempt for System Maintenance Administrator account.',
          old_value: null,
          new_value: { reason: 'invalid_password' },
          actor: { name: matched.name, email: matched.email, role: matched.role_label },
        });
        return { ok: false, error: 'Invalid email address or password.' };
      }

      if (matched.status !== 'Active') {
        clearSession();
        return { ok: false, error: 'This administrator account is not active.' };
      }

      const updatedAdmin: SystemAdminUser = {
        ...matched,
        last_login_at: new Date().toISOString(),
        active_sessions: Math.max(1, matched.active_sessions),
      };
      localStorage.setItem(SYSADMIN_STORAGE_KEY, JSON.stringify(updatedAdmin));
      setCurrentAdmin(updatedAdmin);
      setUsers((prev) => prev.map((u) => (u.user_id === updatedAdmin.user_id ? updatedAdmin : u)));
      appendAudit({
        action: 'ADMIN_LOGIN_SUCCESS',
        log_type: 'security',
        target_table: 'users',
        target_id: String(updatedAdmin.user_id),
        description: 'System Maintenance Administrator signed in via /system-admin/login.',
        old_value: null,
        new_value: { role_id: 4, portal: 'system-admin', session_issued: true },
        actor: { name: updatedAdmin.name, email: updatedAdmin.email, role: 'System Maintenance Admin' },
      });
      return { ok: true };
    },
    [users, clearSession, appendAudit]
  );

  const logout = useCallback(() => {
    if (currentAdmin) {
      appendAudit({
        action: 'ADMIN_LOGOUT',
        log_type: 'security',
        target_table: 'users',
        target_id: String(currentAdmin.user_id),
        description: 'System Maintenance Administrator signed out.',
        old_value: null,
        new_value: { session_closed: true },
      });
    }
    clearSession();
  }, [currentAdmin, appendAudit, clearSession]);

  const addSubdivisionLeader = useCallback(
    async (input: NewLeaderInput) => {
      await delay(300);
      const subd = subdivisions.find((s) => s.subdivision_id === input.subdivision_id);
      const pos = positions.find((p) => p.position_id === input.position_id);
      const nextId = Math.max(...users.map((u) => u.user_id), 2000) + 1;
      const created: SystemAdminUser = {
        user_id: nextId,
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        role_id: 2,
        role_label: 'Subdivision Leader',
        status: 'Inactive',
        subdivision_id: input.subdivision_id,
        subdivision_name: subd?.name ?? 'Unknown Subdivision',
        position_id: input.position_id,
        position_name: pos?.name ?? 'Officer',
        last_login_at: null,
        created_at: new Date().toISOString(),
        active_sessions: 0,
      };
      setUsers((prev) => [created, ...prev]);
      setSubdivisions((prev) =>
        prev.map((s) =>
          s.subdivision_id === input.subdivision_id ? { ...s, leader_count: s.leader_count + 1 } : s
        )
      );
      setPositions((prev) =>
        prev.map((p) =>
          p.position_id === input.position_id ? { ...p, assigned_count: p.assigned_count + 1 } : p
        )
      );
      appendAudit({
        action: 'SUBDIVISION_LEADER_PROVISIONED',
        log_type: 'operation',
        target_table: 'users',
        target_id: String(nextId),
        description: `Provisioned Subdivision Leader ${created.name} for ${created.subdivision_name} (${created.position_name}) and emailed setup invite.`,
        old_value: null,
        new_value: {
          name: created.name,
          email: created.email,
          role_id: 2,
          subdivision_id: created.subdivision_id,
          position_id: created.position_id,
        },
      });
      pushToast('success', `Subdivision Leader "${created.name}" created and invite sent.`);
    },
    [subdivisions, positions, users, appendAudit, pushToast]
  );

  const toggleUserStatus = useCallback(
    async (userId: number, nextStatus: AccountStatus) => {
      await delay(240);
      const target = users.find((u) => u.user_id === userId);
      if (!target) return;
      if (currentAdmin && target.user_id === currentAdmin.user_id) {
        pushToast('danger', 'You cannot suspend your own administrator account.');
        return;
      }
      const prevStatus = target.status;
      setUsers((prev) =>
        prev.map((u) =>
          u.user_id === userId
            ? {
                ...u,
                status: nextStatus,
                active_sessions: nextStatus === 'Suspended' ? 0 : u.active_sessions,
              }
            : u
        )
      );
      appendAudit({
        action: 'USER_STATUS_CHANGED',
        log_type: 'security',
        target_table: 'users',
        target_id: String(userId),
        description: `Changed account status for ${target.name} from ${prevStatus} to ${nextStatus}.`,
        old_value: { status: prevStatus },
        new_value: { status: nextStatus },
      });
      pushToast(
        nextStatus === 'Suspended' ? 'warning' : 'success',
        `${target.name} is now ${nextStatus}.`
      );
    },
    [users, currentAdmin, appendAudit, pushToast]
  );

  const resendInviteOrReset = useCallback(
    async (userId: number) => {
      await delay(260);
      const target = users.find((u) => u.user_id === userId);
      if (!target) return;
      const actionLabel = target.last_login_at ? 'password reset link' : 'account setup invite';
      appendAudit({
        action: target.last_login_at ? 'PASSWORD_RESET_ISSUED' : 'ACCOUNT_INVITE_RESENT',
        log_type: 'security',
        target_table: 'users',
        target_id: String(userId),
        description: `Sent fresh single-use ${actionLabel} (24h expiry) to ${target.email}.`,
        old_value: null,
        new_value: { email: target.email, delivery: 'email', expires_in_hours: 24 },
      });
      pushToast('info', `Sent ${actionLabel} to ${target.email}.`);
    },
    [users, appendAudit, pushToast]
  );

  const revokeUserSessions = useCallback(
    async (userId: number) => {
      await delay(240);
      const target = users.find((u) => u.user_id === userId);
      if (!target) return;
      const oldSessions = target.active_sessions;
      const revokedAt = new Date().toISOString();
      setUsers((prev) =>
        prev.map((u) => (u.user_id === userId ? { ...u, active_sessions: 0 } : u))
      );
      appendAudit({
        action: 'USER_SESSIONS_REVOKED',
        log_type: 'security',
        target_table: 'users',
        target_id: String(userId),
        description: `Revoked all active sessions (${oldSessions}) for ${target.name}.`,
        old_value: { active_sessions: oldSessions },
        new_value: { active_sessions: 0, sessions_revoked_at: revokedAt },
      });
      pushToast('warning', `All active sessions revoked for ${target.name}.`);
    },
    [users, appendAudit, pushToast]
  );

  const addPosition = useCallback(
    async (name: string, description: string) => {
      await delay(220);
      const nextId = Math.max(...positions.map((p) => p.position_id), 0) + 1;
      const created: PositionRecord = {
        position_id: nextId,
        name: name.trim(),
        description: description.trim(),
        assigned_count: 0,
      };
      setPositions((prev) => [...prev, created]);
      appendAudit({
        action: 'POSITION_CREATED',
        log_type: 'operation',
        target_table: 'positions',
        target_id: String(nextId),
        description: `Created subdivision officer position "${created.name}".`,
        old_value: null,
        new_value: { name: created.name, description: created.description },
      });
      pushToast('success', `Position "${created.name}" added.`);
    },
    [positions, appendAudit, pushToast]
  );

  const deletePosition = useCallback(
    async (positionId: number) => {
      await delay(220);
      const target = positions.find((p) => p.position_id === positionId);
      if (!target) return;
      setPositions((prev) => prev.filter((p) => p.position_id !== positionId));
      appendAudit({
        action: 'POSITION_DELETED',
        log_type: 'operation',
        target_table: 'positions',
        target_id: String(positionId),
        description: `Removed unused position "${target.name}".`,
        old_value: { name: target.name, description: target.description },
        new_value: null,
      });
      pushToast('info', `Position "${target.name}" removed.`);
    },
    [positions, appendAudit, pushToast]
  );

  const updateMaintenance = useCallback(
    async (enabled: boolean, message: string) => {
      await delay(260);
      const prev = maintenance;
      const next: MaintenanceState = {
        enabled,
        message: message.trim(),
        updated_at: new Date().toISOString(),
        updated_by: currentAdmin?.name ?? 'System Maintenance Admin',
      };
      setMaintenance(next);
      appendAudit({
        action: enabled ? 'MAINTENANCE_MODE_ENABLED' : 'MAINTENANCE_MODE_DISABLED',
        log_type: 'system',
        target_table: 'system_settings',
        target_id: 'maintenance_mode',
        description: enabled
          ? 'Enabled Maintenance Mode (non-admin writes paused with HTTP 503).'
          : 'Disabled Maintenance Mode (normal write traffic restored).',
        old_value: { is_enabled: prev.enabled, message: prev.message },
        new_value: { is_enabled: next.enabled, message: next.message },
      });
      pushToast(
        enabled ? 'warning' : 'success',
        enabled
          ? 'Maintenance Mode enabled. Non-admin writes are now paused.'
          : 'Maintenance Mode disabled. System is back to normal operation.'
      );
    },
    [maintenance, currentAdmin, appendAudit, pushToast]
  );

  const toggleFeature = useCallback(
    async (settingKey: string, enabled: boolean) => {
      await delay(220);
      const target = featureToggles.find((f) => f.setting_key === settingKey);
      if (!target) return;
      const prevEnabled = target.is_enabled;
      setFeatureToggles((prev) =>
        prev.map((f) =>
          f.setting_key === settingKey
            ? { ...f, is_enabled: enabled, updated_at: new Date().toISOString() }
            : f
        )
      );
      appendAudit({
        action: 'SYSTEM_SETTING_UPDATED',
        log_type: 'system',
        target_table: 'system_settings',
        target_id: settingKey,
        description: `${enabled ? 'Enabled' : 'Disabled'} feature toggle "${target.label}".`,
        old_value: { is_enabled: prevEnabled },
        new_value: { is_enabled: enabled },
      });
      pushToast('info', `${target.label} ${enabled ? 'enabled' : 'disabled'}.`);
    },
    [featureToggles, appendAudit, pushToast]
  );

  const updateSubdivisionGeofence = useCallback(
    async (
      subdivisionId: number,
      patch: Pick<SubdivisionGeofence, 'center_lat' | 'center_lng' | 'radius_meters' | 'is_active'>
    ) => {
      await delay(260);
      const target = subdivisions.find((s) => s.subdivision_id === subdivisionId);
      if (!target) return;
      const oldVal = {
        center_lat: target.center_lat,
        center_lng: target.center_lng,
        radius_meters: target.radius_meters,
        is_active: target.is_active,
      };
      setSubdivisions((prev) =>
        prev.map((s) => (s.subdivision_id === subdivisionId ? { ...s, ...patch } : s))
      );
      appendAudit({
        action: 'COVERAGE_GEOFENCE_UPDATED',
        log_type: 'operation',
        target_table: 'coverage_settings',
        target_id: String(subdivisionId),
        description: `Updated geofence coverage for ${target.name} (radius ${patch.radius_meters} m, ${patch.is_active ? 'Active' : 'Inactive'}).`,
        old_value: oldVal,
        new_value: patch,
      });
      pushToast('success', `Saved coverage settings for ${target.name}.`);
    },
    [subdivisions, appendAudit, pushToast]
  );

  const refreshStorageHealth = useCallback(
    async (simulateStatus?: DbHealthStatus) => {
      await delay(420);
      setStorageHealth((prev) => {
        const status: DbHealthStatus = simulateStatus ?? 'Healthy';
        const latency =
          status === 'Healthy'
            ? 10 + Math.floor(Math.random() * 14)
            : status === 'Slow'
              ? 135 + Math.floor(Math.random() * 65)
              : 0;
        const connected =
          status === 'Unreachable'
            ? 0
            : Math.min(prev.db_health.max_connections, 14 + Math.floor(Math.random() * 10));
        const running = status === 'Unreachable' ? 0 : 1 + Math.floor(Math.random() * 4);
        return {
          ...prev,
          checked_at: new Date().toISOString(),
          db_health: {
            ...prev.db_health,
            status,
            latency_ms: latency,
            uptime_seconds: prev.db_health.uptime_seconds + 30,
            threads_connected: connected,
            threads_running: running,
            pool_checked_out: status === 'Unreachable' ? 0 : Math.min(prev.db_health.pool_size, running),
            pool_checked_in:
              status === 'Unreachable' ? 0 : Math.max(0, prev.db_health.pool_size - running),
          },
        };
      });
      pushToast('info', 'Database health and storage diagnostics refreshed.');
    },
    [pushToast]
  );

  const createBackup = useCallback(async (): Promise<BackupRecord> => {
    await delay(500);
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
    const filename = `straysafe_backup_${stamp}.sql`;
    const nextId = Math.max(...backups.map((b) => b.backup_id), 500) + 1;
    const record: BackupRecord = {
      backup_id: nextId,
      filename,
      action: 'backup',
      size_bytes: 5_524_000 + Math.floor(Math.random() * 180_000),
      created_at: now.toISOString(),
      created_by: currentAdmin?.name ?? 'System Maintenance Admin',
      status: 'success',
      notes: 'On-demand SQL backup via System Maintenance Admin portal',
    };
    setBackups((prev) => [record, ...prev]);
    downloadMockSqlBackup(filename, storageHealth.db_health.database_name);
    appendAudit({
      action: 'DATABASE_BACKUP_CREATED',
      log_type: 'system',
      target_table: 'database_backup',
      target_id: filename,
      description: `Generated and downloaded SQL backup ${filename}.`,
      old_value: null,
      new_value: { filename, size_bytes: record.size_bytes, status: 'success' },
    });
    pushToast('success', `Backup ${filename} created and downloaded.`);
    return record;
  }, [backups, currentAdmin, storageHealth.db_health.database_name, appendAudit, pushToast]);

  const restoreFromSql = useCallback(
    async (file: File): Promise<{ preRestoreFilename: string }> => {
      await delay(750);
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
      const preRestoreFilename = `pre_restore_${stamp}.sql`;
      const baseId = Math.max(...backups.map((b) => b.backup_id), 500);

      const preSnapshot: BackupRecord = {
        backup_id: baseId + 1,
        filename: preRestoreFilename,
        action: 'pre_restore',
        size_bytes: 5_510_400,
        created_at: now.toISOString(),
        created_by: 'System Safety Snapshot',
        status: 'success',
        notes: `Automatic pre-restore safety backup before restoring ${file.name}`,
      };
      const restoreLog: BackupRecord = {
        backup_id: baseId + 2,
        filename: file.name,
        action: 'restore',
        size_bytes: file.size,
        created_at: new Date(now.getTime() + 1000).toISOString(),
        created_by: currentAdmin?.name ?? 'System Maintenance Admin',
        status: 'success',
        notes: `Database restored from ${file.name} (safety snapshot: ${preRestoreFilename})`,
      };

      setBackups((prev) => [restoreLog, preSnapshot, ...prev]);
      appendAudit({
        action: 'DATABASE_RESTORE_COMPLETED',
        log_type: 'security',
        target_table: 'database_backup',
        target_id: file.name,
        description: `Restored database from ${file.name}. Pre-restore safety snapshot saved as ${preRestoreFilename}.`,
        old_value: { pre_restore_snapshot: preRestoreFilename },
        new_value: { restored_from: file.name, file_size_bytes: file.size, status: 'success' },
      });
      pushToast(
        'success',
        `Database restored from ${file.name}. Safety snapshot saved as ${preRestoreFilename}.`
      );
      return { preRestoreFilename };
    },
    [backups, currentAdmin, appendAudit, pushToast]
  );

  const value = useMemo<SystemAdminContextValue>(
    () => ({
      currentAdmin,
      login,
      logout,
      users,
      positions,
      subdivisions,
      maintenance,
      featureToggles,
      storageHealth,
      auditLogs,
      backups,
      addSubdivisionLeader,
      toggleUserStatus,
      resendInviteOrReset,
      revokeUserSessions,
      addPosition,
      deletePosition,
      updateMaintenance,
      toggleFeature,
      updateSubdivisionGeofence,
      refreshStorageHealth,
      createBackup,
      restoreFromSql,
      toasts,
      dismissToast,
    }),
    [
      currentAdmin,
      login,
      logout,
      users,
      positions,
      subdivisions,
      maintenance,
      featureToggles,
      storageHealth,
      auditLogs,
      backups,
      addSubdivisionLeader,
      toggleUserStatus,
      resendInviteOrReset,
      revokeUserSessions,
      addPosition,
      deletePosition,
      updateMaintenance,
      toggleFeature,
      updateSubdivisionGeofence,
      refreshStorageHealth,
      createBackup,
      restoreFromSql,
      toasts,
      dismissToast,
    ]
  );

  return <SystemAdminContext.Provider value={value}>{children}</SystemAdminContext.Provider>;
}

export function useSystemAdmin(): SystemAdminContextValue {
  const ctx = useContext(SystemAdminContext);
  if (!ctx) throw new Error('useSystemAdmin must be used inside SystemAdminProvider');
  return ctx;
}
