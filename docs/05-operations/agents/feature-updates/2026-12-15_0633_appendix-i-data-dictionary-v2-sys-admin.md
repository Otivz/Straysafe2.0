# Appendix I Data Dictionary v2 (Essential & Core Editions Synced with Sys Admin Schema)

- **Date:** 2026-12-15 06:33 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/APPENDIX_I_DATA_DICTIONARY_ESSENTIAL_v2.docx`, `docs/APPENDIX_I_DATA_DICTIONARY_CORE_v2.docx`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_0633_appendix-i-data-dictionary-v2-sys-admin.md`
- **Authorization:** Explicit user request ("Yes update also that") to update the Essential and Core Appendix I Data Dictionaries to match `docs/ERD_SECTION_CH2_v3.docx` and `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md`
- **Type:** Feature

## Intent

Keep both print-friendly Appendix I Data Dictionaries synchronized with the updated 73-table Chapter 2 ERD (`ERD_SECTION_CH2_v3.docx`) and Sys Admin implementation plan (leaving the earlier `_ESSENTIAL.docx`, `_CORE.docx`, and `_72.docx` files untouched).

## Key changes

- **Updated both `APPENDIX_I_DATA_DICTIONARY_ESSENTIAL_v2.docx` (17 tables / 132 rows) and `APPENDIX_I_DATA_DICTIONARY_CORE_v2.docx` (30 tables / 257 rows):**
  - Updated intro paragraph total from `72 tables` to **`73 tables`** in the full database.
  - Added **`sessions_revoked_at`** (`datetime`, nullable) to the `users` table.
  - Added **`system_settings`** (`id`, `setting_key`, `setting_value`, `is_enabled`, `updated_at`, `updated_by [FK]`) to Section 1.
  - Renamed Section 10 to **`10. AI, Audit and System Maintenance`** (matching `ERD_SECTION_CH2_v3.docx`).
  - Added **`backup_logs`** (`backup_id [PK]`, `action`, `filename`, `file_size_bytes`, `status`, `notes`, `created_by [FK]`, `created_at`) to Section 10.
- Preserved exact reference Word table borders, column widths, header shading, and typography.

## Validation evidence

- Automated XML verification inside `build_dd_v2.py` confirmed:
  - `APPENDIX_I_DATA_DICTIONARY_ESSENTIAL_v2.docx`: 17 tables, 132 field rows, `73 tables` intro text, `users.sessions_revoked_at`, `system_settings`, `backup_logs`, and `10. AI, Audit and System Maintenance`.
  - `APPENDIX_I_DATA_DICTIONARY_CORE_v2.docx`: 30 tables, 257 field rows, `73 tables` intro text, `users.sessions_revoked_at`, `system_settings`, `backup_logs`, and `10. AI, Audit and System Maintenance`.
