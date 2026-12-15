# Dashboard Counts a Referral Follow-up Once

- **Date:** 2026-12-01 12:11 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `frontend/src/admin/data/selectors.ts`, `frontend/src/admin/data/types.ts`, `frontend/src/admin/live/adapters.ts`, `frontend/src/admin/pages/DashboardPage.tsx`, `frontend/src/admin/layout/NotificationsDrawer.tsx`, `frontend/tests/adminDashboardDue.test.mjs`, `docs/README.md`
- **Authorization:** Developer request in chat on 2026-12-01 to fix the failed observation-sheet trial ("Can you fix what fail?").
- **Type:** Fix

## Intent

A referral's follow-up date is saved on the referral and also as a `referral_check` follow-up on the case. The Subdivision Leader's Dashboard listed and counted both, so one reminder appeared twice under "Due or overdue" (3 shown where 2 were due).

## Key changes

- The screen's follow-up record keeps the referral it belongs to.
- A new `dueFollowUpItems` selector leaves out a follow-up when the same referral is already listed as due for the same date and time. The Dashboard count, its summary sentence, its "Overdue and due today" list and the Notifications drawer use it.
- A reminder still shows when its referral is not listed for it, for example when the referral is resolved or an earlier reminder was never marked done.
- The follow-up itself is unchanged on the case and in the database. No backend change.

## Validation evidence

- `node --test tests/adminDashboardDue.test.mjs`: 2 passed.
- `node --test tests/*.test.mjs`: 245 tests, 226 passed, 19 failed. The same failures were present before this change (243 tests, 224 passed).
- `npx tsc -b`: passed. ESLint on the changed source and test files: no findings.
- The six Dashboard count trials were rerun on the real screens in headless Chrome against a temporary SQLite database with made-up data: "Due or overdue" showed 2, the other counts matched the first run, and the Notifications drawer listed 2 due items. The configured MySQL database was not opened.
