# Data Dictionary

- **Date:** 2026-11-30 12:29 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.md`, `docs/README.md`
- **Authorization:** Developer: "make me a I. Data Dictionary ... put it in an md file".
- **Type:** Polish

## Intent

Give the capstone document a table and field list of the database.

## Key changes

- New data dictionary: 78 tables and 1,179 fields grouped into 12 modules, with data type, required, key and a description.
- Index updated. No code or database change.

## Validation evidence

- Structure read from `information_schema` of the local `straysafe_subdivision` database (read-only; no row data read).
- The build step checked that every table and every field has a description and that none is listed that does not exist.
- Descriptions were written from field names, model comments and the system documents; they were not each verified against the code.
