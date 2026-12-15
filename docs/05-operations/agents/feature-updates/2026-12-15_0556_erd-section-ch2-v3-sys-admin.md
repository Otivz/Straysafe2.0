# Chapter 2 ERD Section v3 (Included System Maintenance Admin Schema)

- **Date:** 2026-12-15 05:56 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/ERD_SECTION_CH2_v3.docx`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_0556_erd-section-ch2-v3-sys-admin.md`
- **Authorization:** Explicit user request to update the Chapter 2 ERD to include `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md`
- **Type:** Feature

## Intent

Update the Chapter 2 ERD (`docs/ERD_SECTION_CH2_v3.docx`, leaving `v2` untouched) so it reflects all database additions and Sys Admin relationships planned in `docs/06-future-proposals/SYSTEM_MAINTENANCE_ADMIN_PLAN_2026-12-15.md` and matches `docs/DFD_SECTION_CH2_v13.docx`.

## Key changes

- **Added `users.sessions_revoked_at` (`Figure 2.2a` part 1 / `image1.png`):** Added `datetime | sessions_revoked_at` to `users` and updated the `Figure 2.2a` part 1 narrative (also clarifying `BARANGAYS` as a location lookup table).
- **Connected `system_settings` via `updated_by [FK]` (`Figure 2.2a` part 2 / `image2.png`):** Included `system_settings` (`id`, `setting_key`, `setting_value`, `is_enabled`, `updated_at`, `updated_by [FK]`) linked cleanly from the single `users` left box (`configures`, zero duplicate boxes) to cover Sys Admin maintenance mode and feature toggles.
- **Added `backup_logs` table (`Figure 2.2j` part 2 / `image22.png`):** Added `backup_logs` (`backup_id [PK]`, `action`, `filename`, `file_size_bytes`, `status`, `notes`, `created_by [FK]`, `created_at`) linked from the single `users` left box (`creates`) alongside `audit_logs`, renamed section 10 to **AI, Audit and System Maintenance**, and updated the Part 2 description.
- **Updated table totals in intro:** Updated from 72 total / 69 connected / 3 standalone to **73 total / 71 connected / 2 standalone** (`REVOKED_TOKENS` and `AI_VISION_COMPARISONS` documented in Appendix I).
- **Exact Word sizing & uncropped:** Stripped any `<a:srcRect>` crop tags on the 3 updated drawings and scaled them inside thesis margins (`5.88" × 7.00"`, `ratio_diff = 0.000000`).

## Validation evidence

- Verified `docs/ERD_SECTION_CH2_v3.docx` via `verify_erd_v3.py`:
  - Confirmed 71 unique connected tables in figure descriptions (`backup_logs` and `system_settings` included), 73 total tables stated in intro, 0 `<a:srcRect>` tags on updated figures, and `ratio_diff = 0.000000` for `image1.png`, `image2.png`, and `image22.png`.
- Visually inspected updated `image1.png`, `image2.png`, and `image22.png`.
