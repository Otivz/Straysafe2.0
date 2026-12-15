# Related Report Review: Plain Lines Instead of Score Bars

- **Date:** 2026-11-26 04:38 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `backend/app/utils/duplicate_detection.py`, `backend/tests/test_related_report_lines.py`, `frontend/src/admin/live/api.ts`, `frontend/src/admin/dialogs/DuplicateReviewDialog.tsx`, `docs/01-system/AI_FEATURES_AND_PROCESS.md`, `docs/README.md`
- **Authorization:** Developer: "Do it", after agreeing the Attribute Similarity Breakdown was confusing and being offered plain lines.
- **Type:** Polish

## Intent

The Attribute Similarity Breakdown showed two percentages per line (weight and score), bars with no explanation (Time), generic words as evidence ("small"), and the sentence "Very Near near Near our house".

## Key changes

- New `plain_lines` in `duplicate_detection.py`: one line per attribute (location, breed, colour, description, date, time of day), each Matched, Partly matches, Differs or Not compared. Sent as `lines` with each candidate. Generic words alone count as Not compared.
- The location reason now reads "Very Near, approximately 124 meters apart (landmark: Near our house)."
- `DuplicateReviewDialog.tsx`: the bars and the overall percentage are replaced by the lines ("How the two reports compare"), with a note that photos are not compared. The classification badge stays.
- Scoring, thresholds and which reports are suggested are unchanged.

## Validation evidence

- New `test_related_report_lines.py`: 11 checks pass. `test_closed_case_suggestions.py` and `test_pet_identity.py` pass.
- `test_multi_animal_split.py`, `test_case_privacy_scope.py` and `test_ai_audit_fixes.py` fail with the same failures with and without this change (retired barangay accounts and older expectations); not fixed here.
- `npx tsc -b`, ESLint on the dialog and `npm run build` pass. Not checked in a browser.
