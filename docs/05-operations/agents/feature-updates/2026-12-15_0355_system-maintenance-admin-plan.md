# System Maintenance Admin Plan (Planning Document)

- **Date:** 2026-12-15 03:55 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_0355_system-maintenance-admin-plan.md`
- **Authorization:** Explicit user request ("put in an md file") to document the System Maintenance Admin planning scope without writing code
- **Type:** Feature

## Intent

Record the planned feature set, role boundaries, and recommended additions for a System Maintenance Admin (`role_id = 4`) portal in `docs/06-future-proposals/` before any implementation begins.

## Key changes

- Created `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md` covering:
  - Role separation between Subdivision Leader (`role_id = 2`) and System Maintenance Admin (`role_id = 4`).
  - Core features: Admin Dashboard, User & Role Management, System Maintenance & Configuration, Audit Logs, and Backup and Restore.
  - Recommended additions grounded in existing tables/routes (`ai_jobs`, `email_logs`, `push_deliveries`, `otp_verifications`, `revoked_tokens`, external service health).
  - Out-of-scope boundaries and suggested 6–7 tab navigation menu.
- Indexed the new proposal document in `docs/README.md`.

## Validation evidence

- Verified referenced existing routes and tables against `backend/app/routes/admin.py`, `backend/app/routes/ai_jobs.py`, `backend/app/routes/audit_logs.py`, and `docs/01-system/overview.md`.
