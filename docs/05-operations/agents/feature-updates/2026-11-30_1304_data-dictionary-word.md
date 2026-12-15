# Data Dictionary: Word File

- **Date:** 2026-11-30 13:04 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`
- **Authorization:** Developer: offered the Word file and asked for the paper size, the developer answered "it is 8.5' 11".
- **Type:** Polish

## Intent

A Word copy of the data dictionary for the capstone appendix.

## Key changes

- New `DATA_DICTIONARY.docx`, made from `DATA_DICTIONARY.md` with a local script: Letter paper, Times New Roman (12 pt headings, 10 pt tables), 1.5 inch left margin and 1 inch elsewhere, page numbers, table header rows repeated across pages.
- Index updated. No code or database change.

## Validation evidence

- The script read the Word file back: all 1,179 field rows are identical to the Markdown file.
- Opened in Microsoft Word: 55 pages, 80 tables (78 database tables, the key and the list of tables). The pages were not reviewed visually.
