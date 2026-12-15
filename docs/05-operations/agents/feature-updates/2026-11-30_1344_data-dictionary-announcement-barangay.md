# Data Dictionary: Announcement Barangay Field Omitted

- **Date:** 2026-11-30 13:44 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.md`, `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`
- **Authorization:** Developer: "Cant we just remove it in the docx file", about `announcements.barangay_id`.
- **Type:** Polish

## Intent

The data dictionary should not show the announcement barangay field left from the retired barangay accounts.

## Key changes

- `announcements.barangay_id` is omitted from the dictionary (1,177 fields listed; with `push_adoptions`, two database fields are left out). The field still exists in the database; no code or database change.
- Word file rebuilt.

## Validation evidence

- The build script read the Word file back and compared every field row with the Markdown file.
