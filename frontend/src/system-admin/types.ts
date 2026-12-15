export type DbHealthStatus = 'Healthy' | 'Slow' | 'Unreachable';

export type AccountRoleId = 1 | 2 | 4;
export type AccountStatus = 'Active' | 'Suspended' | 'Inactive';
export type AuditLogType = 'security' | 'operation' | 'system';

export interface SystemAdminUser {
  user_id: number;
  name: string;
  email: string;
  role_id: AccountRoleId;
  role_label: string;
  status: AccountStatus;
  subdivision_id: number | null;
  subdivision_name: string | null;
  position_id: number | null;
  position_name: string | null;
  last_login_at: string | null;
  created_at: string;
  active_sessions: number;
}

export interface PositionRecord {
  position_id: number;
  name: string;
  description: string;
  assigned_count: number;
}

export interface SubdivisionGeofence {
  subdivision_id: number;
  name: string;
  barangay: string;
  city: string;
  center_lat: number;
  center_lng: number;
  radius_meters: number;
  is_active: boolean;
  leader_count: number;
  resident_count: number;
}

export interface MaintenanceState {
  enabled: boolean;
  message: string;
  updated_at: string;
  updated_by: string;
}

export interface FeatureToggle {
  setting_key: string;
  label: string;
  description: string;
  category: 'AI' | 'Notifications' | 'Reporting' | 'Security';
  is_enabled: boolean;
  updated_at: string;
}

export interface DatabaseTableStat {
  table_name: string;
  engine: string;
  rows: number;
  data_mb: number;
  index_mb: number;
  free_mb: number;
  total_mb: number;
}

export interface UploadTypeBreakdown {
  file_type: string;
  extensions: string;
  file_count: number;
  size_mb: number;
}

export interface StorageHealthSnapshot {
  checked_at: string;
  db_health: {
    status: DbHealthStatus;
    latency_ms: number;
    version: string;
    database_name: string;
    uptime_seconds: number;
    threads_connected: number;
    threads_running: number;
    max_connections: number;
    pool_size: number;
    pool_checked_in: number;
    pool_checked_out: number;
    pool_overflow: number;
    total_tables: number;
    total_rows: number;
    innodb_tables: number;
  };
  storage: {
    database_size_mb: number;
    local_uploads_mb: number;
    local_uploads_count: number;
    cloudinary_media_count: number;
    local_media_count: number;
    top_tables: DatabaseTableStat[];
    uploads_breakdown: UploadTypeBreakdown[];
  };
}

export interface AuditLogEntry {
  log_id: number;
  created_at: string;
  actor_name: string;
  actor_email: string;
  actor_role: string;
  action: string;
  log_type: AuditLogType;
  target_table: string;
  target_id: string | null;
  ip_address: string;
  description: string;
  old_value: Record<string, unknown> | null;
  new_value: Record<string, unknown> | null;
}

export interface BackupRecord {
  backup_id: number;
  filename: string;
  action: 'backup' | 'pre_restore' | 'restore';
  size_bytes: number;
  created_at: string;
  created_by: string;
  status: 'success' | 'failed';
  notes: string;
}
