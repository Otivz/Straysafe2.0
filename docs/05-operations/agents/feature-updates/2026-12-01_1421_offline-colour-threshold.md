# Offline Photo Check Names a Smaller Colour Share

- **Date:** 2026-12-01 14:21 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `backend/app/routes/reports.py`, `backend/tests/test_color_group_shades.py`, `docs/README.md`
- **Authorization:** Developer request in chat on 2026-12-01 ("fix and retest"), after being told the setting would be chosen to fit the failed test photo.
- **Type:** Fix

## Intent

In the first AI check of the observation sheet, the offline reader did not name Black on a black-and-tan dog. With the shade grouping added earlier the same day, Black covered about 14.5 percent of the coat, just under the 15 percent a second colour needed.

## Key changes

- The report form's offline photo check names a colour from 12 percent of the coat instead of 15 percent. Pet registration, report media processing and matching are unchanged.
- The test adds a case for a black part of about 12.5 percent.

## Validation evidence

- `python tests/test_color_group_shades.py`: 5 checks passed. `tests/test_pet_photo_multi_animal.py` (30/30) and `tests/test_admin_012_gemini_governance.py` passed. `tests/test_ai_audit_fixes.py` stayed at 23/28, as before.
- The nine AI steps of the observation sheet were rerun on the real screens with a temporary database and Gemini off. Eight passed. The black-and-tan step still does not meet its written expected outcome ("Black and Brown or Tan"): the reader now names "Orange, Black".
- This corrects an earlier statement in chat that the setting would make that step pass: that trial run had counted Orange as a brown shade, which the sheet's expected outcome does not.
- The setting was chosen on the failed photo. On ten other photos, tried before this change was applied, the reader met the expected colours on 7 of 10 both with and without it. It is not a general accuracy improvement.
