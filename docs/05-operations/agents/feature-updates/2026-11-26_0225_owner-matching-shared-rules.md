# Owner Matching: Shared Rules Module (Phase 2)

- **Date:** 2026-11-26 02:25 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `backend/app/utils/owner_matching.py`, `backend/tests/test_owner_matching.py`, `docs/06-future-proposals/OWNER_MATCHING_ACCURACY_PLAN_2026-11-26.md`, `docs/README.md`
- **Authorization:** Developer: "phase 2" of the owner matching accuracy plan.
- **Type:** Feature (new module; not used by any screen yet)

## Intent

One set of rules, with no AI, deciding which registered pets are related to a report, for Possible Pet Owners and Who is responsible.

## Key changes

- New `app/utils/owner_matching.py`: whole-word reading with "no/not/walang/hindi", Filipino colour words, accessory colours ignored, colour levels (full, partial, weak, conflict), one breed reader built on the `match_scoring.py` lists, names with ñ, short Block/Lot, full street names, the show/hide gate and ranking groups.
- New `tests/test_owner_matching.py`: 67 checks from the plan's examples.
- Nothing calls the module yet (Phases 3 and 4), so the screens behave as before.

## Validation evidence

- `tests/test_owner_matching.py`: 67 checks passed.
- `tests/test_possible_owners_ranking.py` and `tests/test_complaint_leads_matching.py` still pass.
- The Filipino word list and similar-breed pairs still need a team member's review.
