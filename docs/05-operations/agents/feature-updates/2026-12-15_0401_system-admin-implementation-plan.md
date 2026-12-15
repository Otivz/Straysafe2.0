# System Maintenance Admin Implementation Plan (Initial Scope + Storage Usage Only)

- **Date:** 2026-12-15 04:01 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_0401_system-admin-implementation-plan.md`
- **Authorization:** Explicit user request ("Just add Storage Usage only and use the initial scope and the storage usage and create an implementation plan")
- **Type:** Feature

## Intent

Finalize the System Maintenance Admin (`role_id = 4`) scope to the 5 initial modules plus Storage Usage only, and expand `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md` into a concrete, phased implementation plan grounded in the repository's actual backend routes, models, and frontend routing.

## Key changes

- Narrowed scope in `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md` to exactly 6 modules:
  1. Admin Dashboard
  2. Audit Logs (including CSV export)
  3. User Accounts (Leader provisioning, suspend/activate, session revocation)
  4. System Maintenance (Maintenance Mode middleware/banner, `system_settings` toggles, Subdivision/Geofence config)
  5. Backup and Restore (`.sql` download, history, confirmed restore with automatic pre-restore safety snapshot)
  6. Storage Usage (MySQL `information_schema.TABLES` size/rows, local `backend/uploads/` disk usage, Cloudinary vs. local media breakdown)
- Explicitly excluded AI job queue monitor, email/push delivery logs, and token cleanup per user instruction.
- Documented exact file paths, API endpoints, security guards (`require_system_admin`, `ANDROID_BUILD` exclusion, `.gitignore` for `backend/backups/`), frontend `/system-admin` structure, and verification plan across 5 phases.
- Updated `docs/README.md` index entry.

## Validation evidence

- Verified referenced codebase paths and existing routes/models (`backend/app/main.py`, `backend/app/routes/admin.py`, `backend/app/routes/audit_logs.py`, `backend/app/routes/users.py`, `backend/app/models/system_setting.py`, `frontend/src/main.tsx`).
