# System Maintenance Admin Plan Updated with Database Health Metrics

- **Date:** 2026-12-15 04:09 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_0409_system-admin-plan-db-health.md`
- **Authorization:** Explicit user request ("INCLUDE the storage usage and database health")
- **Type:** Feature

## Intent

Expand module 6 of `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md` into **Storage Usage & Database Health** so both read-only MySQL health diagnostics and storage metrics are planned cleanly alongside the 5 initial modules.

## Key changes

- Updated `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md`:
  - Added full **Database Health** diagnostics to `GET /admin/system/storage` and `GET /admin/system/overview`: live `SELECT 1` ping latency (ms) and status classification, MySQL/MariaDB version & uptime, active vs. max connections (`Threads_connected`, `Threads_running`, `max_connections`), SQLAlchemy connection pool stats, and `information_schema.TABLES` `DATA_FREE` overhead.
  - Updated frontend page plan to `StorageHealthPage.tsx` (`/system-admin/storage`) displaying both Database Health and Storage Usage sections with a manual refresh check.
  - Expanded Phase 5 backend verification plan to assert DB health metrics and zero credential leakage.
- Updated `docs/README.md` summary note.

## Validation evidence

- Reviewed edited `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md` to confirm all 6 modules, endpoints, frontend pages, and test items are aligned.
