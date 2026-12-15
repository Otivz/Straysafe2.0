# System Maintenance Administrator Web UI (`/system-admin`)

- **Date:** 2026-12-15 16:29 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `frontend/src/live/config.ts`, `frontend/src/main.tsx`, `frontend/src/system-admin/SystemAdminLiveRoot.tsx`, `frontend/src/system-admin/types.ts`, `frontend/src/system-admin/data/mockData.ts`, `frontend/src/system-admin/utils/formatters.ts`, `frontend/src/system-admin/context/SystemAdminContext.tsx`, `frontend/src/system-admin/components/ConfirmDialog.tsx`, `frontend/src/system-admin/components/UiPrimitives.tsx`, `frontend/src/system-admin/layout/SystemAdminLayout.tsx`, `frontend/src/system-admin/pages/LoginPage.tsx`, `frontend/src/system-admin/pages/DashboardPage.tsx`, `frontend/src/system-admin/pages/UsersPage.tsx`, `frontend/src/system-admin/pages/MaintenancePage.tsx`, `frontend/src/system-admin/pages/StorageHealthPage.tsx`, `frontend/src/system-admin/pages/AuditLogsPage.tsx`, `frontend/src/system-admin/pages/BackupRestorePage.tsx`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_1629_system-admin-web-ui.md`
- **Authorization:** Developer request to design and build the web UI for the System Maintenance Administrator portal (`role_id = 4`) under `/system-admin/*` using mock data and matching STRAYSAFE's font and color scheme.
- **Type:** Feature

## Intent

Build the dedicated, web-only System Maintenance Administrator portal (`role_id = 4`) under `/system-admin/*`, separate from the Resident and Subdivision Leader apps, excluded from the Android build, and styled with STRAYSAFE's official Plus Jakarta Sans / Inter typography and warm burnt-orange/sage/amber/stone palette.

## Key changes

- **Routing & Isolation (`frontend/src/live/config.ts`, `frontend/src/main.tsx`, `frontend/src/system-admin/SystemAdminLiveRoot.tsx`):** Added `SYSTEM_ADMIN_LIVE_BASE = '/system-admin'`, lazy-loaded `SystemAdminLiveRoot` only when `!ANDROID_BUILD`, mounted `/system-admin/*` before the Leader catch-all route, and supported `sysadmin_user` in the Axios `X-User-Id` interceptor.
- **Mock State & Strict Role Guard (`SystemAdminContext.tsx`, `mockData.ts`, `types.ts`, `formatters.ts`):** Isolated `role_id === 4` session in `sysadmin_user`, clearing credentials and logging a security event when non-admin roles attempt to sign in, plus full interactive mock state for all 6 modules with automatic audit-log recording and CSV/SQL export helpers.
- **Responsive Shell & Shared UI (`SystemAdminLayout.tsx`, `ConfirmDialog.tsx`, `UiPrimitives.tsx`):** Desktop sidebar + mobile hamburger drawer with 6 navigation links, top bar with `"System Maintenance Administrator"` badge and Logout confirmation, live yellow Maintenance Mode banner, loading skeletons, empty/error states, and in-page confirmation dialogs (including typed-phrase guard).
- **7 Screens (`frontend/src/system-admin/pages/`):**
  - `LoginPage.tsx` (`/system-admin/login`)
  - `DashboardPage.tsx` (`/system-admin`)
  - `UsersPage.tsx` (`/system-admin/users`) — search, role/status/subdivision filters, pagination, Add Subdivision Leader modal, Manage Positions modal, and confirmed Suspend/Activate, Reset/Resend Invite, and Revoke Sessions actions
  - `MaintenancePage.tsx` (`/system-admin/maintenance`) — confirmed Maintenance Mode toggle + notice editor + live banner preview, `system_settings` feature toggles, and Subdivision & Geofence editor with Leaflet map preview
  - `StorageHealthPage.tsx` (`/system-admin/storage`) — read-only DB Health diagnostics (status, latency, version, uptime, connections gauge, SQLAlchemy pool) and Storage Usage (DB MB, Local Uploads MB, Cloudinary vs. Local media, Top 15 Tables with size bars, uploads breakdown by file type)
  - `AuditLogsPage.tsx` (`/system-admin/audit-logs`) — filter tabs (`All`, `Security`, `Operation`, `System`), search, pagination, Old/New JSON diff drawer, and sanitized CSV export
  - `BackupRestorePage.tsx` (`/system-admin/backup`) — on-demand `.sql` backup download, saved backups table, and guarded `.sql` restore (50 MB max, automatic pre-restore safety backup warning, typed `RESTORE DATABASE` confirmation)

## Validation evidence

- `npm --prefix frontend run build` (`tsc -b && vite build`): exited with code 0; produced isolated lazy chunk `dist/assets/SystemAdminLiveRoot-*.js`.
- `npm --prefix frontend run build:android:debug`: verified `SystemAdminLiveRoot` is excluded from the Android bundle.
