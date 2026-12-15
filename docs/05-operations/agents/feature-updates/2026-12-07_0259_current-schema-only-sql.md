# Current Schema-Only SQL Generated from the Code

- **Date:** 2026-12-07 02:59 (UTC)
- **AI tool:** Antigravity (Claude Sonnet)
- **Files changed:** `Database_current_schema_only.sql`, `docs/README.md`
- **Authorization:** Developer request: "where is it?" following the offer to generate a fresh schema-only script from the code for the ERD.
- **Type:** Polish

## Intent

`Database3.4_subdivision.sql` is older than the code (75 tables against 78). A script generated from the current models is the accurate source for the ERD.

## Key changes

- New `Database_current_schema_only.sql` with 78 `CREATE TABLE` statements generated from `backend/app/models/`. No data and no `INSERT` statements.
- Includes `case_concerns`, `case_ai_insights` and `analytics_ai_summaries`, which the older script lacks.
- No application code or database was changed.

## Validation evidence

- Counted in the new file: 78 `CREATE TABLE`, 0 `INSERT`.
