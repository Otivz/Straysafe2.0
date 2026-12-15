# Data Dictionary: Final Copy and an Overwritten Word File

- **Date:** 2026-11-30 14:10 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`; outside the repository: a new `DATA_DICTIONARY_FINAL.docx` in the developer's capstone folder
- **Authorization:** Developer: "Go ahead" (remove six tables from the Word file), then "go ahead" (make the final file from the developer's own copy, after the overwrite was reported).
- **Type:** Fix

## Intent

Remove six tables from the data dictionary without losing the developer's own formatting.

## Key changes

- **Mistake:** `docs/01-system/DATA_DICTIONARY.docx` had been edited after the last build. The safety check stopped the text change, but the chained rebuild command still ran and overwrote that file. The developer was told; the developer's copy in the capstone folder (same text, same internal layout) was not touched.
- `DATA_DICTIONARY_FINAL.docx` was made from that copy, keeping its formatting: 72 tables and 1,114 fields. Removed: `followup_contact_logs`, `followup_repeated_incidents`, `owner_observation_updates`, `owner_observation_update_photos`, `leader_identity_verifications`, `report_disputes`.
- `docs/01-system/DATA_DICTIONARY.md` and the Word file beside it still list 78 tables. No code or database change.

## Validation evidence

- Field names, types and required flags in the final file match the local database; the six tables are the only database tables not listed.
