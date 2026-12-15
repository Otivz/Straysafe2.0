# Data Dictionary: Referral Table Names as in the ERD

- **Date:** 2026-11-30 13:51 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.md`, `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`
- **Authorization:** Developer: "Yes", to renaming the two referral tables in the Word file only (option 1).
- **Type:** Polish

## Intent

The data dictionary should use the same referral table names as the ERD figures.

## Key changes

- Shown as `referrals` and `referral_updates`, including the foreign key references. In the database and code they remain `barangay_referrals` and `barangay_referral_updates`; nothing there changed.
- Reworded the referrals description and its `barangay_id`; removed the notes about the ERD names.
- Word file rebuilt.

## Validation evidence

- Comparison with the local database, mapping the two shown names to the database names, and the Word file's field rows against the Markdown file.
