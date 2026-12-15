# Data Dictionary: User Barangay Wording

- **Date:** 2026-11-30 13:57 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.md`, `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`
- **Authorization:** Developer: "go", to option 1 (reword `users.barangay_id`).
- **Type:** Polish

## Intent

Make clear that a user's barangay is part of their location, not an account type.

## Key changes

- `users.barangay_id` now reads "Barangay where the user lives".
- Word file rebuilt. No code or database change.

## Validation evidence

- Comparison with the local database and the Word file's field rows against the Markdown file.
