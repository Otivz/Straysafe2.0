# Database Documentation: Appendix I in the Reference Format

- **Date:** 2026-11-30 14:29 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `docs/01-system/DATABASE_DOCUMENTATION.md`, `docs/README.md`; outside the repository: a new `APPENDIX_I_DATA_DICTIONARY.docx` in the developer's capstone folder
- **Authorization:** Developer's pasted instructions: document every table in the exact format of the reference document, from the actual schema, without omitting fields, documentation only.
- **Type:** Polish

## Intent

A data dictionary in the format of the reference appendix, ready for Appendix I of the capstone document.

## Key changes

- Format taken from the reference appendix: introduction, numbered module sections, "Table:" and "Description:", five columns (Field Name, Data Type, Key, Null, Description). Sections follow the developer's ERD parts (Figures 2.2a to 2.2j); page margins follow the developer's chapters.
- All 78 tables and 1,179 fields, with actual names and data types. This includes the tables and fields left out of the earlier trimmed versions, which are unchanged.
- Allowed values taken from the schema (enum) and from the code; 16 constrained fields whose full list was not confirmed are marked "(Allowed values not verified.)".
- No code or database change.

## Validation evidence

- Read-only comparison: every table and field of the local database is present, in database order; types, keys and Null come directly from `information_schema`.
- Opened in Microsoft Word (55 pages, 78 tables); pages 1 and 2 compared visually with the reference.
- Descriptions were written from names, model comments and system documents and were not each verified against the code.
