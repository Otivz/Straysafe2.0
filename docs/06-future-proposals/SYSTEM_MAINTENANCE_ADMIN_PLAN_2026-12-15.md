# System Maintenance Admin — Implementation Plan

Status: **Planned (not built)** — finalized scope and phased implementation plan for `role_id = 4` (System Maintenance Administrator).

## 1. Confirmed Scope (6 Modules Only)

STRAYSAFE 2.0 separates day-to-day subdivision operations (`role_id = 2`, Subdivision Leader) from system-level maintenance (`role_id = 4`, System Maintenance Admin). This plan covers **only** the 5 initial modules plus **Storage Usage & Database Health**:

1. **Admin Dashboard** — live database health status & latency, active DB connections, account totals, storage snapshot, last backup timestamp, and recent security/system audit logs.
2. **Audit Logs** — paginated viewer with filtering (`security`, `operation`, `system`), search, old/new value inspection, and CSV export.
3. **User Accounts** — view/search all accounts, provision Subdivision Leader accounts, activate/suspend users, reset passwords / resend invites, manage positions, and revoke active sessions.
4. **System Maintenance** — Maintenance Mode toggle (with banner and write-block for non-admins), `system_settings` feature toggles (e.g., AI features), and Subdivision / Geofence (`coverage_settings`) management.
5. **Backup and Restore** — on-demand `.sql` database backup download, backup history log, and confirmed `.sql` restore with automatic pre-restore safety backup.
6. **Storage Usage & Database Health** —
   - **Storage Usage:** MySQL database size (`information_schema.TABLES`, top tables by size/rows), local `backend/uploads/` disk usage and file count, and media asset breakdown (Cloudinary vs. local `/uploads`).
   - **Database Health:** Live connection ping & latency (ms), MySQL/MariaDB version & uptime, active vs. max connections (`Threads_connected`, `Threads_running`, `max_connections`), SQLAlchemy connection pool status, and table/index overhead (`DATA_FREE`).

### Explicitly Out of Scope
- Case management, report verification, pet matching, ownership claims, owner warnings, and referrals (strictly `role_id = 2`).
- AI job queue monitor, email/push delivery queue UI, and expired token/OTP cleanup UI (excluded to keep v1 tight).
- Raw SQL or code execution consoles in the UI.
- Inclusion in the Android Resident APK (`ANDROID_BUILD` in `frontend/src/main.tsx` must exclude `/system-admin`).

---

## 2. Architecture & Security Rules

- **Dedicated Portal Path:** `/system-admin/*` (login at `/system-admin/login`), lazy-loaded in `frontend/src/main.tsx` only when `!ANDROID_BUILD`.
- **Strict Role Guard (`role_id == 4`):**
  - Backend: reuse the existing `get_current_admin` dependency in `backend/app/utils/auth.py` (already raises `403` unless `current_user.role_id == 4`) on every `/admin/system/*` and `/audit-logs/*` endpoint.
  - Frontend: dedicated `SystemAdminAuthProvider` rejecting any non-`role_id === 4` session and clearing credentials if another role attempts to sign in at `/system-admin/login`.
- **Mandatory Audit Logging:** Every destructive or configuration action (creating/suspending a user, revoking sessions, toggling maintenance mode, updating settings, downloading a backup, or running a restore) must call `log_activity(...)` into `audit_logs` with `log_type="system"` or `"security"`, capturing actor, IP, and old/new values.
- **No Secrets in Client/Logs:** Backup/restore endpoints must never expose `DATABASE_URL` credentials in responses, error messages, or logs.

---

## 3. Phased Implementation Plan

### Phase 1: Backend Foundation & Bootstrap (Auth, Maintenance Mode, Storage & Database Health)

1. **System Admin Auth Helper (`backend/app/utils/auth.py`):**
   - Reuse the existing `get_current_admin` dependency (`role_id == 4`) and add `token_predates_session_revocation(payload, user)` in `get_pending_user` (and refresh validation).
   - Update `LOGIN_PATHS` in `backend/app/routes/users.py` to include `4: "/system-admin/login"`.
   - Ensure `backend/app/routes/auth.py` supports login/refresh/logout cleanly for `role_id == 4`.

2. **Bootstrap Script (`backend/scripts/create_system_admin.py`):**
   - Local CLI script (mirroring the Leader bootstrap workflow) to create or promote an initial `role_id = 4` account safely using `get_password_hash` and `enforce_password_policy`, never hardcoding production passwords in tracked files.

3. **Maintenance Mode Guard (`backend/app/middleware/maintenance.py` + `backend/app/main.py`):**
   - Store state in existing `system_settings` table under key `maintenance_mode` (`is_enabled: bool`, `setting_value`: JSON `{ "message": "...", "updated_at": "..." }`).
   - Add a lightweight public endpoint `GET /system/maintenance-status` (returns `{ enabled, message }`) so the Resident and Leader portals can display a maintenance banner.
   - Add HTTP middleware in `backend/app/main.py`: when `maintenance_mode` is enabled, allow `GET /system/maintenance-status`, `/auth/*` login/logout, and any authenticated `role_id == 4` request; return `503 Service Unavailable` with the configured maintenance message for non-admin write requests (`POST`, `PUT`, `PATCH`, `DELETE`).

4. **System Admin Router (`backend/app/routes/system_admin.py`):**
   - Register in `backend/app/main.py` under prefix `/admin/system` with `Depends(require_system_admin)`:
     - `GET /admin/system/overview` — Admin Dashboard summary: live Database Health status (`Healthy` / `Slow` / `Unreachable`), ping latency (ms), active/max DB connections, total users by role (`role_id` 1/2/4) & status (active/suspended), total subdivisions, maintenance mode state, storage summary (DB MB + local uploads MB), last backup info, and 10 most recent `audit_logs`.
     - `GET /admin/system/settings` & `PATCH /admin/system/settings/{setting_key}` — list and toggle/update `system_settings` rows (including `maintenance_mode` and AI toggles like `gemini_vision_matching`), logging old/new values to `audit_logs`.
     - `GET /admin/system/subdivisions` & `PATCH /admin/system/coverage/{subdivision_id}` — view subdivisions and update `coverage_settings` (center lat/lng, radius, active status).
     - `GET /admin/system/storage` — **Storage Usage & Database Health** endpoint (read-only diagnostics; never exposes DB credentials):
       - **Database Health:**
         - Live `SELECT 1` ping with measured round-trip latency (ms) and status classification (`Healthy` < 100 ms, `Slow` ≥ 100 ms, `Unreachable` on failure).
         - Server metadata: `SELECT VERSION()`, active `DATABASE()`, `SHOW GLOBAL STATUS LIKE 'Uptime'`.
         - Connection metrics: `Threads_connected`, `Threads_running`, `SHOW VARIABLES LIKE 'max_connections'` (with utilization percentage), plus SQLAlchemy `engine.pool` stats (pool size, checked-in, checked-out, overflow).
         - Schema & table health: total table count, total estimated rows, InnoDB engine check, and tables with significant `DATA_FREE` overhead from `information_schema.TABLES`.
       - **Storage Usage:**
         - Query MySQL `information_schema.TABLES` for `TABLE_SCHEMA = DATABASE()` returning total DB size (data + index bytes), table count, and top 15 tables by size & row count.
         - Walk local `backend/uploads/` directory returning total disk bytes, file count, and breakdown by file extension / subfolder.
         - Query media row counts across `report_media`, `pets` (`photo_url`), `pet_tag_scans` (`photo_url`), `announcements` (`cover_image`), and `announcement_media`, split by Cloudinary URLs (`res.cloudinary.com`) vs. local `/uploads/` paths.

---

### Phase 2: User Account Management & Audit Log CSV Export

1. **User Accounts Endpoints (extend `backend/app/routes/system_admin.py` or reuse `backend/app/routes/users.py`):**
   - `GET /admin/system/users` — paginated user list with search (`name`, `email`), filter by `role_id` (1, 2, 4), `status` (`Active`, `Suspended`, `Inactive`), and `subdivision_id`.
   - `POST /admin/system/users/leader` — provision a new Subdivision Leader (`role_id = 2`) with `subdivision_id` and `position_id`, issuing an invite email or temporary password via existing `_send_invite` logic in `users.py`.
   - `PATCH /admin/system/users/{user_id}/status` — activate or suspend an account (preventing self-suspension of the currently signed-in Admin) and log to `audit_logs`.
   - `POST /admin/system/users/{user_id}/revoke-sessions` — record revocation / invalidate active refresh tokens for a user (forcing re-login) and log with `log_type="security"`.
   - `POST /admin/system/users/{user_id}/resend-invite` — trigger a fresh password setup/reset code using existing `create_password_code`.

2. **Audit Logs CSV Export (`backend/app/routes/audit_logs.py`):**
   - Keep existing `GET /audit-logs/` (already guarded by `role_id == 4`).
   - Add `GET /audit-logs/export` accepting the same `log_type`, `search`, `action_group`, plus optional `date_from` / `date_to` filters, streaming a sanitized `text/csv` download (guarding against CSV formula injection by prefixing cells starting with `=`, `+`, `-`, `@`).

---

### Phase 3: Backup and Restore Backend

1. **Backup Metadata Tracking:**
   - Either add a lightweight `backup_logs` table (`backup_id`, `filename`, `action` [`backup`/`restore`], `file_size_bytes`, `status`, `notes`, `created_by`, `created_at`) OR persist history in `audit_logs` (`target_table="database_backup"`) + local metadata in `backend/backups/` (gitignored). *Recommended:* keep backups in a gitignored `backend/backups/` directory and log every event in `audit_logs` + `backup_logs` so no schema drift surprises occur.
   - Add `backend/backups/` to `.gitignore` so database dumps containing user data are **never** committed to Git.

2. **Backup & Restore Service (`backend/app/services/backup_service.py`):**
   - **Create Backup:**
     - Prefer `mysqldump` (if installed on PATH, passing credentials via temp defaults file or env `MYSQL_PWD`, never exposing password in logs/errors) with `--single-transaction --routines --triggers`.
     - Fallback to a pure-Python SQLAlchemy/PyMySQL schema + `INSERT` dumper if `mysqldump` is unavailable in the local Windows environment, ensuring backups work reliably on every dev/demo machine.
     - Save timestamped copy `straysafe_backup_YYYYMMDD_HHMMSS.sql` in `backend/backups/` and stream it as an attachment download.
   - **Restore Backup:**
     - Accept uploaded `.sql` file (strictly validate `.sql` extension, UTF-8 text, max size limit e.g. 50 MB, and require a typed confirmation phrase such as `"RESTORE DATABASE"` in the request body).
     - **Pre-restore safety backup:** Automatically create and save a `pre_restore_YYYYMMDD_HHMMSS.sql` snapshot before executing anything.
     - Execute restore inside a controlled connection with `FOREIGN_KEY_CHECKS=0` → statements → `FOREIGN_KEY_CHECKS=1`.
     - Log the restore attempt (success or failure + pre-restore filename) to `audit_logs` (`log_type="security"`).

3. **Backup Routes (`backend/app/routes/system_admin.py`):**
   - `GET /admin/system/backups` — list saved local backups (filename, size, created_at) and recent backup/restore audit history.
   - `POST /admin/system/backups/create` — generate and download a fresh `.sql` dump.
   - `GET /admin/system/backups/{filename}/download` — download an existing backup (strict filename allowlist regex to prevent path traversal).
   - `POST /admin/system/backups/restore` — multipart `.sql` upload + confirmation phrase, runs pre-restore safety snapshot and restores DB.

---

### Phase 4: Frontend System Maintenance Admin Portal (`/system-admin`)

1. **Directory & Routing (`frontend/src/system-admin/`):**
   - Create isolated folder `frontend/src/system-admin/`:
     - `SystemAdminLiveRoot.tsx` — mounts `SystemAdminAuthProvider` + layout + 6 pages.
     - `auth/SystemAdminAuthProvider.tsx` — dedicated `role_id === 4` session context (stores in `sysadmin_user` key, separate from `admin_user` / `resident_user`).
     - `api/systemAdminApi.ts` — typed Axios client calling `/admin/system/*` and `/audit-logs/*`.
     - `layout/SystemAdminLayout.tsx` — clean sidebar layout matching STRAYSAFE's Tailwind CSS 4 palette (6 sidebar links + signed-in Admin badge + Logout).
   - Update `frontend/src/main.tsx`:
     - Add lazy import `const SystemAdminLiveRoot = ANDROID_BUILD ? null : lazy(() => import('./system-admin/SystemAdminLiveRoot'))`.
     - Mount `<Route path="/system-admin/*" element={...} />` before the catch-all Leader `/` route (only when `!ANDROID_BUILD`).

2. **6 Pages to Build (`frontend/src/system-admin/pages/`):**
   - `LoginPage.tsx` (`/system-admin/login`) — email/password sign-in restricted to `role_id === 4`.
   - `DashboardPage.tsx` (`/system-admin`) — KPI cards (DB status & latency, Total Users / Active Leaders, Maintenance Mode badge, Storage Used MB, Last Backup time) + Recent Audit Activity table.
   - `UsersPage.tsx` (`/system-admin/users`) — searchable/filterable table of all accounts, "Add Subdivision Leader" modal, Suspend/Activate toggle, Reset/Resend Invite, and Revoke Sessions action.
   - `MaintenancePage.tsx` (`/system-admin/maintenance`) — Maintenance Mode switch + custom notice message, `system_settings` feature toggles (AI switch, etc.), and Subdivision Coverage/Geofence editor.
   - `StorageHealthPage.tsx` (`/system-admin/storage`) — **Storage Usage & Database Health** dashboard:
     - **Database Health section:** Live status badge (`Healthy` / `Slow` / `Unreachable`), ping latency (ms), MySQL version & formatted uptime, Connections gauge (`Threads_connected` / `max_connections` + `Threads_running`), SQLAlchemy pool status, and a "Refresh Check" button.
     - **Storage Usage section:** Top summary cards (Total Database Size MB, Local Uploads Disk Usage MB & file count, Tracked Media Files: Cloudinary vs. Local), Top 15 Database Tables table (Table Name, Row Count, Data MB, Index MB, Free/Overhead MB, Total MB with size bars), and local `uploads/` breakdown by file type/folder.
   - `AuditLogsPage.tsx` (`/system-admin/audit-logs`) — filter by `log_type` (`All`, `Security`, `Operation`, `System`), search box, pagination, expandable Old/New JSON diff modal, and **Export CSV** button.
   - `BackupRestorePage.tsx` (`/system-admin/backup`) — "Download New Backup (.sql)" button, saved backups list with re-download, and guarded "Restore from .sql" card with file picker + typed `"RESTORE DATABASE"` confirmation dialog explaining the automatic pre-restore safety snapshot.

3. **Maintenance Banner in Existing Portals:**
   - Add a small shared `<MaintenanceBanner />` component that checks `GET /system/maintenance-status` and displays a top warning banner on Resident (`/resident-app`) and Leader (`/`) interfaces when maintenance mode is active.

---

### Phase 5: Verification & Documentation

1. **Backend Tests (`backend/tests/test_system_admin.py`):**
   - Role authorization tests: verify `role_id = 1` (Resident), `role_id = 2` (Leader), and unauthenticated callers receive `403`/`401` on every `/admin/system/*` and `/audit-logs/*` endpoint.
   - Maintenance mode test: verify non-admin `POST`/`PATCH` returns `503` while `role_id = 4` requests still succeed, and toggling off restores normal writes.
   - Storage & Database Health test: verify `/admin/system/storage` returns valid DB ping latency, server version, uptime, connection/pool metrics, DB size, top tables list, and local upload metrics (with zero leaked DB credentials).
   - Audit log export test: verify CSV download format and formula-injection sanitization.
   - Backup & restore test (using throwaway test DB/temp folder): verify `.sql` creation, filename path-traversal rejection, confirmation phrase requirement, and pre-restore safety backup creation.
2. **Frontend Checks:**
   - Run `npm run build` (web) and `npx tsc -b` to verify zero TypeScript/Vite errors.
   - Verify `npm run build -- --mode android` still excludes `SystemAdminLiveRoot` from the Android bundle.
   - Manual browser walkthrough of all 6 pages on desktop and mobile widths.
3. **Docs & Change Records:**
   - Update `docs/01-system/overview.md` (`role_id = 4` moves from reserved to implemented) and record change records in `docs/05-operations/agents/feature-updates/` for each implementation phase.

---

## 4. Suggested Build Order

| Step | Milestone | Est. Scope |
|---|---|---|
| **1** | Backend `get_current_admin` + session revocation helper, bootstrap script, `/admin/system/overview` & `/admin/system/storage` (Storage Usage + DB Health) | Small |
| **2** | Backend `system_settings` + Maintenance Mode middleware + Subdivision/Coverage update | Medium |
| **3** | Backend User/Leader provisioning, suspend/revoke sessions, Audit Log CSV export | Medium |
| **4** | Backend Backup & Restore service + routes + `.gitignore` for `backend/backups/` | Medium |
| **5** | Frontend `/system-admin` shell, auth guard, and all 6 pages + Maintenance Banner | Medium-Large |
| **6** | Automated pytest suite, TypeScript/Vite build checks, Android bundle check, and manual QA | Small-Medium |

---

## 5. Exact Files to Edit & Create

### 5.1 Existing Files to Edit

#### Backend
| File | What Changes |
|---|---|
| `backend/app/models/user.py` | Add nullable `sessions_revoked_at: Mapped[Optional[datetime]]` column on `User` to support admin-triggered session revocation without changing the user's password. |
| `backend/app/utils/auth.py` | Reuse existing `get_current_admin` (`role_id == 4`); add `token_predates_session_revocation(payload, user)` check in `get_pending_user` (and refresh validation) so revoked sessions receive `401`. |
| `backend/app/routes/users.py` | Add `4: "/system-admin/login"` to `LOGIN_PATHS` so invite/reset links work for System Admin accounts as well. |
| `backend/app/routes/audit_logs.py` | Add `GET /audit-logs/export` endpoint (guarded by `get_current_admin`) returning sanitized CSV output with `log_type`, `search`, `action_group`, `date_from`, and `date_to` filters. |
| `backend/app/main.py` | Import `BackupLog` model for `create_all`, add idempotent `ensure_user_sessions_revoked_column()` startup check, register maintenance-mode HTTP middleware, and include the new `system_admin` router. |

#### Frontend
| File | What Changes |
|---|---|
| `frontend/src/live/config.ts` | Add `export const SYSTEM_ADMIN_LIVE_BASE = '/system-admin';` alongside `ADMIN_LIVE_BASE` and `RESIDENT_LIVE_BASE` (`ROLE_ADMINISTRATOR = 4` already exists here). |
| `frontend/src/main.tsx` | Lazy-load `SystemAdminLiveRoot` only when `!ANDROID_BUILD`, mount `<Route path={`${SYSTEM_ADMIN_LIVE_BASE}/*`} ... />` before the Leader catch-all route, and support `sysadmin_user` in the Axios `X-User-Id` interceptor. |
| `frontend/src/admin/AdminApp.tsx` (or `layout`) | Render shared `<MaintenanceBanner />` at the top of the Subdivision Leader portal when maintenance mode is active. |
| `frontend/src/resident/ResidentApp.tsx` (or `layout`) | Render shared `<MaintenanceBanner />` at the top of the Resident portal when maintenance mode is active. |

#### Repo Config & Documentation
| File | What Changes |
|---|---|
| `.gitignore` | Add `backend/backups/` so `.sql` database dumps containing real user/case data are never tracked by Git. |
| `docs/01-system/overview.md` | Update `role_id = 4` (Administrator) status from reserved to implemented once built, and document `/system-admin` and `backend/backups/`. |
| `docs/README.md` | Index change records created during each implementation phase. |

---

### 5.2 New Files to Create

#### Backend
| File | Purpose |
|---|---|
| `backend/app/models/backup_log.py` | SQLAlchemy model for the `backup_logs` table (tracks backups, pre-restore snapshots, and restores). |
| `backend/app/middleware/maintenance.py` | HTTP middleware checking `system_settings.maintenance_mode` and returning `503 Service Unavailable` for non-admin write requests (`POST`, `PUT`, `PATCH`, `DELETE`) while allowing `role_id == 4`, `/auth/*`, and `GET /system/maintenance-status`. |
| `backend/app/services/backup_service.py` | Database backup & restore service (`mysqldump` with pure-Python SQLAlchemy/PyMySQL fallback, strict `.sql` validation, filename allowlist, and automatic pre-restore safety snapshot). |
| `backend/app/services/storage_health_service.py` | Read-only Database Health diagnostics (`SELECT 1` latency, version, uptime, active/max connections, SQLAlchemy pool stats, `DATA_FREE`) and Storage Usage metrics (`information_schema.TABLES`, `backend/uploads/` disk walk, Cloudinary vs. local media breakdown). |
| `backend/app/routes/system_admin.py` | All `role_id == 4` endpoints under `/admin/system/*` (`overview`, `storage`, `settings`, `subdivisions`, `coverage`, `users`, `backups`) plus public `GET /system/maintenance-status`. |
| `backend/scripts/create_system_admin.py` | Local CLI bootstrap script to create or promote an initial `role_id = 4` System Maintenance Admin account safely. |
| `backend/scripts/migrate_system_admin.sql` | Standalone idempotent SQL migration script for adding `users.sessions_revoked_at`, creating `backup_logs`, and seeding `system_settings.maintenance_mode`. |
| `backend/tests/test_system_admin.py` | Pytest suite covering `role_id` authorization (`401`/`403`), maintenance mode (`503` vs admin bypass), storage & DB health payload, audit CSV sanitization, and backup/restore safety checks. |

#### Frontend
| File | Purpose |
|---|---|
| `frontend/src/components/MaintenanceBanner.tsx` | Shared banner polling `GET /system/maintenance-status` for Resident & Leader portals. |
| `frontend/src/system-admin/SystemAdminLiveRoot.tsx` | Top-level router & provider root for `/system-admin/*`. |
| `frontend/src/system-admin/auth/SystemAdminAuthProvider.tsx` | Isolated `role_id === 4` auth context & route guard (`sysadmin_user` storage key). |
| `frontend/src/system-admin/api/systemAdminApi.ts` | Typed Axios API client for `/admin/system/*` and `/audit-logs/*`. |
| `frontend/src/system-admin/layout/SystemAdminLayout.tsx` | 6-tab sidebar shell (Dashboard, User Accounts, System Maintenance, Storage & DB Health, Audit Logs, Backup & Restore). |
| `frontend/src/system-admin/pages/LoginPage.tsx` | System Maintenance Admin login screen (`/system-admin/login`). |
| `frontend/src/system-admin/pages/DashboardPage.tsx` | System overview cards (DB health, user/leader counts, maintenance status, storage summary, last backup, recent audit logs). |
| `frontend/src/system-admin/pages/UsersPage.tsx` | User & Subdivision Leader management (search, filter, provision Leader modal, suspend/activate, resend invite, revoke sessions). |
| `frontend/src/system-admin/pages/MaintenancePage.tsx` | Maintenance Mode toggle + message editor, `system_settings` feature toggles, and Subdivision/Geofence editor. |
| `frontend/src/system-admin/pages/StorageHealthPage.tsx` | Live Database Health diagnostics + Storage Usage breakdown (DB tables, local uploads, Cloudinary vs. local media). |
| `frontend/src/system-admin/pages/AuditLogsPage.tsx` | Audit log viewer with filters, search, pagination, old/new JSON diff drawer, and CSV export. |
| `frontend/src/system-admin/pages/BackupRestorePage.tsx` | One-click `.sql` backup download, saved backups history, and typed-confirmation restore flow. |

---

## 6. Database Changes

### 6.1 New Table: `backup_logs` (1 table)

Tracks every manual backup, automatic pre-restore safety snapshot, and restore execution:

```sql
CREATE TABLE IF NOT EXISTS backup_logs (
    backup_id       INT AUTO_INCREMENT PRIMARY KEY,
    action          VARCHAR(20)  NOT NULL,       -- 'backup', 'pre_restore', 'restore'
    filename        VARCHAR(255) NOT NULL,
    file_size_bytes BIGINT       NULL,
    status          VARCHAR(20)  NOT NULL,       -- 'success', 'failed'
    notes           TEXT         NULL,
    created_by      INT          NULL,
    created_at      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_backup_logs_created_at (created_at),
    INDEX idx_backup_logs_action (action),
    CONSTRAINT fk_backup_logs_created_by
        FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

> **Capstone ERD/Data Dictionary Option (0 New Tables):** If you want to keep your database at **exactly 72 tables** so your Chapter 2 ERD (`ERD_SECTION_CH2_v2.docx`) and Appendix I Data Dictionary require **zero** table-count changes, we can skip creating `backup_logs` and record backup/restore history directly in the existing `audit_logs` table (`target_table = 'database_backup'`, `log_type = 'system'`) plus file timestamps from `backend/backups/`. Confirm which option you prefer before Phase 1 starts.

### 6.2 Column Addition on Existing Table: `users` (1 column)

Supports revoking a user's active sessions cleanly without modifying `password_changed_at`:

```sql
ALTER TABLE users
    ADD COLUMN sessions_revoked_at DATETIME NULL AFTER password_changed_at;
```

*(Also guarded via idempotent `ensure_user_sessions_revoked_column()` in `backend/app/main.py` checking `information_schema.COLUMNS` at startup.)*

### 6.3 Seed Row in Existing Table: `system_settings` (1 row, no schema change)

```sql
INSERT INTO system_settings (setting_key, setting_value, is_enabled, description)
VALUES (
    'maintenance_mode',
    '{"message": "STRAYSAFE is currently undergoing scheduled maintenance. Please try again shortly."}',
    0,
    'When enabled, pauses non-admin write requests (HTTP 503) and shows a maintenance banner.'
)
ON DUPLICATE KEY UPDATE setting_key = setting_key;
```

### 6.4 Existing Tables Reused As-Is (No Schema Changes)

| Table | Used By Module(s) |
|---|---|
| `users`, `roles`, `positions` | Admin Dashboard, User Accounts (`role_id = 4` provisioning & management) |
| `subdivisions`, `coverage_settings` | Admin Dashboard, System Maintenance (Geofence & Subdivision config) |
| `system_settings` | System Maintenance (Maintenance Mode + AI/feature toggles) |
| `audit_logs` | Admin Dashboard, Audit Logs viewer & CSV export, all System Admin audit trails |
| `revoked_tokens` | Auth token revocation checks |
| `report_media`, `pets`, `pet_tag_scans`, `announcements`, `announcement_media` | Storage Usage (Cloudinary vs. local `/uploads/` asset counts) |
| MySQL `information_schema.TABLES` (built-in) | Storage Usage & Database Health (DB size, top tables, row counts, `DATA_FREE`) |
