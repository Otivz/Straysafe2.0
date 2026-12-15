# System Maintenance Admin Plan — File List and Database Changes Added

- **Date:** 2026-12-15 04:25 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_0425_system-admin-files-and-db-plan.md`
- **Authorization:** Explicit user request to append exact files to edit/create and exact database additions below `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md`
- **Type:** Feature

## Intent

Document the exact repository files to edit, new files to create, and MySQL database schema/seed changes at the bottom of `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md` prior to implementation.

## Key changes

- Updated Section 2 to reference the existing `get_current_admin` (`role_id == 4`) dependency already present in `backend/app/utils/auth.py`.
- Appended **Section 5 (Exact Files to Edit & Create)** detailing all backend, frontend, config, and documentation files to edit and create.
- Appended **Section 6 (Database Changes)** specifying:
  - 1 optional new table (`backup_logs`, plus a zero-new-table option using `audit_logs` to preserve the 72-table capstone ERD/Data Dictionary count).
  - 1 new nullable column on `users` (`sessions_revoked_at`).
  - 1 seed row in `system_settings` (`maintenance_mode`).
  - Full table of existing tables reused with zero schema changes.
- Updated `docs/README.md` index note.

## Validation evidence

- Verified `get_current_admin` in `backend/app/utils/auth.py`, `ROLE_ADMINISTRATOR` in `frontend/src/live/config.ts`, `RevokedToken` in `backend/app/models/revoked_token.py`, and existing ignore entries in `.gitignore`.
