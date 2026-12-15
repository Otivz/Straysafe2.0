# Appendix I Data Dictionary (Compact Core-Tables Edition)

- **Date:** 2026-12-07 07:25 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/APPENDIX_I_DATA_DICTIONARY_CORE.docx`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-07_0725_appendix-i-data-dictionary-core.md`
- **Authorization:** Explicit user request to create a compact version of `docs/APPENDIX_I_DATA_DICTIONARY_72.docx` containing only the core tables and their key fields
- **Type:** Polish

## Intent

Create a concise, print-friendly Appendix I Data Dictionary (`docs/APPENDIX_I_DATA_DICTIONARY_CORE.docx`, leaving `docs/APPENDIX_I_DATA_DICTIONARY_72.docx` untouched) that summarizes the 28 core tables and their key fields across all 10 modules while keeping the 72-table total clearly documented in the introduction for consistency with Chapter 2.

## Key changes

- **Trimmed to 28 core tables (242 field rows total, down from 72 tables / 1,186 rows):** Kept 2–4 core tables per module across all 10 ERD categories (`roles`, `subdivisions`, `users`, `resident_applications`, `official_resident_records`, `pets`, `pet_tags`, `pet_tag_scans`, `qr_collar_requests`, `report_categories`, `reports`, `status_history`, `report_media`, `lost_pet_alerts`, `lost_pet_sightings`, `ownership_claims`, `report_matches`, `pet_match_confirmation_requests`, `referrals`, `case_followups`, `complaint_findings`, `owner_warnings`, `generated_warning_letters`, `case_message_threads`, `case_messages`, `notifications`, `case_ai_insights`, `audit_logs`).
- **Kept key fields only per table:** Retained primary keys, foreign keys, and primary domain attributes; omitted secondary timestamps, delivery logs, import batch/row helpers, template versions, and internal metadata columns.
- **Updated intro paragraph:** Explained that the appendix summarizes the 28 core tables and their key fields from the 72-table MySQL database, omitting supporting/utility tables and secondary columns for brevity.
- **Preserved exact Word styling:** Built directly from `docs/APPENDIX_I_DATA_DICTIONARY_72.docx` XML so all table borders, header shading, column widths, fonts, and reference-format styles remain identical.

## Validation evidence

- Ran automated verification script (`verify_dd_core.py`) against `docs/APPENDIX_I_DATA_DICTIONARY_CORE.docx`:
  - Confirmed all 10 section headings are present in order.
  - Confirmed all 28 core tables are present with the exact 5-column header (`Field Name`, `Data Type`, `Key`, `Null`, `Description`) and 242 total field rows.
