# Possible Pet Owners: Breed Crash Fix (Owner Matching Phase 1)

- **Date:** 2026-11-26 02:23 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `backend/app/services/owner_verification.py`, `backend/tests/test_possible_owners_ranking.py`, `docs/06-future-proposals/OWNER_MATCHING_ACCURACY_PLAN_2026-11-26.md`, `docs/README.md`
- **Authorization:** Developer: "start phase 1" of the owner matching accuracy plan.
- **Type:** Fix

## Intent

A breed that is not on the known list (for example Mixed, Shitzu, Pitbull, Terrier or "Taong ibon") made the Possible Pet Owners request fail, because `_extract_breeds` read a colour list that does not exist (`MS._COLOUR_FAMILIES`).

## Key changes

- `_extract_breeds` now uses this file's own colour and coat pattern lists. Behaviour for known breeds is unchanged.
- New test `test_unlisted_breeds_never_break_the_list`: 14 unlisted values, plus a report with an unlisted breed that still lists candidates.
- Plan status and Phase 1 checklist updated.

## Validation evidence

- `tests/test_possible_owners_ranking.py` passes (all three test groups). `tests/test_complaint_leads_matching.py` passes.
- `tests/test_owner_verification.py` fails at "the editable template names the subdivision administration", before and after this change. It is about the message template's wording, not breeds.
- Read-only check of the local database: all 36 distinct breed values in `pets` and `reports` are now read without an error.
- Not checked in the browser.
