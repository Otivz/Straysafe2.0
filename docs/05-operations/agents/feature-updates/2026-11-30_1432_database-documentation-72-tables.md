# Database Documentation: 72-Table Version in the Reference Format

- **Date:** 2026-11-30 14:32 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `docs/01-system/DATABASE_DOCUMENTATION.md`, `docs/README.md`; outside the repository: a new `APPENDIX_I_DATA_DICTIONARY_72.docx` in the developer's capstone folder
- **Authorization:** Developer: "yes follow the 72 table ver in this same format. The erd i will update later".
- **Type:** Polish

## Intent

The appendix in the reference format, limited to the tables the current system uses.

## Key changes

- 72 tables and 1,114 fields. Left out as in the earlier trimmed version: six tables the current screens do not use and the fields `announcements.barangay_id` and `user_notification_preferences.push_adoptions`. The referral tables are shown as `referrals` and `referral_updates` (database names: `barangay_referrals`, `barangay_referral_updates`).
- The introduction says "tables used by the current STRAYSAFE system". The 78-table Word file is unchanged.
- No code or database change. The ERD figures are not updated (the developer will do that).

## Validation evidence

- Every expected table and field is present, in database order; the removed names do not appear. Opened in Microsoft Word (52 pages, 72 tables); two pages checked visually.
