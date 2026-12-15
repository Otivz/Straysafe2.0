# Possible Pet Owners: Only Related Pets (Owner Matching Phase 3)

- **Date:** 2026-11-26 02:35 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `backend/app/services/owner_verification.py`, `backend/app/utils/owner_matching.py`, `backend/tests/test_possible_owners_ranking.py`, `backend/tests/test_owner_matching.py`, `docs/06-future-proposals/OWNER_MATCHING_ACCURACY_PLAN_2026-11-26.md`, `docs/01-system/POSSIBLE_OWNER_VERIFICATION.md`, `docs/README.md`
- **Authorization:** Developer: "phase 3 start" of the owner matching accuracy plan.
- **Type:** Fix

## Intent

Possible Pet Owners listed every registered pet of the reported species in the subdivision. It now lists only pets related to what the report says, with no AI.

## Key changes

- `possible_owners` applies `owner_matching.compare` to each pet. A pet linked to the report, staff-added, already contacted, confirmed by the Leader, or found through its QR tag is always kept. Any other pet needs a colour link or a specific breed, and no conflict.
- Candidates are ranked by group (direct link, colour and breed, colour nearby, colour, breed only), then breed difference, colour closeness, distance and Lost status. Each carries `group`, `matched` and `differs`. `is_top_match` only for groups 1 and 2.
- New `empty_reason` when nothing fits ("Add the colour or breed", or "Set the animal type").
- Description words are matched as whole words, never after "no" or "not". `_street_name` now comes from `owner_matching.street_name`.
- `owner_matching.py`: patterns from the report's breed field and the pet's markings; pattern against colours only is not a conflict; the Aspin or Puspin against purebred rule only for recognised breeds, with more purebreds listed; "Similar shade" and title-case breed labels.
- Tests: `test_possible_owners_ranking.py` expects only the related cats and has a new no-colour, unknown-species and "not friendly" test; `test_owner_matching.py` has the new rules.

## Validation evidence

- `test_owner_matching.py`, `test_possible_owners_ranking.py` and `test_complaint_leads_matching.py` pass.
- `test_owner_verification.py` stops at an older failure. Run from a temporary copy that reports every check, it has the same 64 passes and the same 3 failures before and after this change.
- The screen is not changed yet (Phase 5) and was not tested in a browser.
