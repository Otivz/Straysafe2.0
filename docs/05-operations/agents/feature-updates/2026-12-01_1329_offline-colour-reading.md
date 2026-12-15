# Offline Photo Check Names Black Fur and Whole Brown Coats

- **Date:** 2026-12-01 13:29 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `backend/app/utils/color_detection.py`, `backend/app/routes/reports.py`, `backend/tests/test_color_group_shades.py`, `docs/README.md`
- **Authorization:** Developer request in chat on 2026-12-01 to improve the offline colour reading and retest it on new photos (option "C").
- **Type:** Fix

## Intent

When the online AI is off, the report form reads the coat colours with the local reader. On a black-and-tan dog it named "Orange, Brown" and missed Black: black fur in daylight was read as Gray, and one brown coat was split into Brown, Tan, Orange and Golden, so each part looked small.

## Key changes

- `extract_dominant_colors` has a new option, `group_shades` (off by default). When on, dark low-saturation pixels (brightness under 0.40) are named Black, and Brown, Tan, Orange and Golden count as one coat colour named after its largest shade.
- Only the report form's offline photo check (`/reports/analyze-media`, when Gemini does not answer) turns it on. Pet registration, report media processing and matching keep the earlier reading.

## Validation evidence

- `python tests/test_color_group_shades.py`: 4 checks passed (black-and-tan coat names Black and a brown shade; the earlier result is unchanged without the option; gray and white coats are unaffected).
- `tests/test_pet_photo_multi_animal.py` (30/30) and `tests/test_admin_012_gemini_governance.py` passed. `tests/test_ai_audit_fixes.py` (23/28) failed as it did before this change; `tests/test_animal_color_tags.py` stops at the pet photo requirement before any colour code.
- Tried on the ten demo photos used in the first AI check, it improved two (a Rottweiler mix and a Shih Tzu) but still missed Black on both German shepherds. Because those photos were used to judge the change, the observation sheet result must come from a new set of photos.
