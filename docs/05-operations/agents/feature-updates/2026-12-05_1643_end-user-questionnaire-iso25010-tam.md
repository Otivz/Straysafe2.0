# End-User Questionnaire Aligned to StraySafe 2.0 and ISO/IEC 25010:2023

- **Date:** 2026-12-05 16:43 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/02-project/END_USER_QUESTIONNAIRE_ISO25010_TAM.md`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-05_1643_end-user-questionnaire-iso25010-tam.md`
- **Authorization:** Developer request: "check if this is a alinged in straysafe system and make a md file for it, make sure it still follow the iso and tam".
- **Type:** Polish

## Intent

Audit and save the End-User / Respondent Software Evaluation Questionnaire (ISO/IEC 25010:2023 & TAM) as a maintained project document aligned with StraySafe 2.0's active roles, features, and official ISO/IEC 25010:2023 sub-characteristics.

## Key changes

- Added `docs/02-project/END_USER_QUESTIONNAIRE_ISO25010_TAM.md`:
  - Removed retired/non-existent user roles (`Rescue Team Member`, `Barangay / LGU Personnel`) from the Respondent Profile and updated `Features Used` to match StraySafe 2.0 (`AI-Assisted Animal Suggestions`, `Related Report Review`, `Pet Registry & QR Tag`, `Community Notices / Advisories`, `Leader Dashboard`).
  - Replaced non-standard ISO/IEC 25010:2023 sub-characteristic labels (`2.4 Overall Assessment` → `Time Behaviour`, `5.3 Authenticity & Access Control` → `Authenticity`, `7.3 Installability & Access` → `Installability`, `7.4 Maintainability Support` → `Replaceability`, `8.4 Safe State Handling` → `Fail Safe`) and noted why Maintainability is evaluated in the separate IT Expert instrument.
  - Updated rescue-dispatch wording to subdivision case management and external authority referrals, clarified AI suggestions as advisory/editable, replaced "real-time case updates" with "timely case-status updates and notifications" (polling + push/email), clarified `4.4` to "saved report data", and fixed minor typos (`exchange's`, inconsistent naming).
- Indexed the new questionnaire and change record in `docs/README.md`.

## Validation evidence

- Verified against `docs/01-system/overview.md`, `docs/01-system/REPORT_LIFECYCLE_AND_FEATURES.md`, `docs/02-project/THESIS_AI_ADDITIONS_CHAPTERS_1-4_2026-11-25.md`, and `CHAPTER_1_2_SYSTEM_CHECK.md`.
- Verified documentation structure with `npx @ghostbyte/agent-docs-kit@latest audit documentation --strict`.
