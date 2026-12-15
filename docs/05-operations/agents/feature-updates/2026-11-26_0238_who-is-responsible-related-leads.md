# Who Is Responsible: Only Related Leads (Owner Matching Phase 4)

- **Date:** 2026-11-26 02:38 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `backend/app/services/complaints.py`, `backend/tests/test_complaint_leads_matching.py`, `docs/01-system/COMPLAINT_MANAGEMENT.md`, `docs/06-future-proposals/OWNER_MATCHING_ACCURACY_PLAN_2026-11-26.md`, `docs/README.md`
- **Authorization:** Developer: "phase 4" of the owner matching accuracy plan.
- **Type:** Fix

## Intent

The "Who is responsible?" leads used separate, weaker rules than Possible Pet Owners. They now use the same no-AI rules, so both screens agree on which pets are related to a report.

## Key changes

- Registered pet leads use `owner_matching.compare`: gold and golden, Filipino colour words, local breed names such as *askal*, a mix against its purebred, and the map pin distance. A colour that is not the animal's (a car, a collar) is ignored. When the report has no colour or breed, the complainant's words about the owner's animal are used.
- Ranking: owners on the same street first, then the matching group, breed difference, colour closeness and distance. At most 6, as before.
- Name leads: two shared name words, or one plus the same Block/Lot, is a name match. One shared word alone is a "partial name", at most 5. Names with ñ, and "B3 L5" addresses, are read. Street names come from `owner_matching.street_name`.
- Same-occurrence checking still uses `complaint_rules.py` and is unchanged.

## Validation evidence

- `test_complaint_leads_matching.py`: the 3 existing checks and 9 new ones pass.
- `test_complaint_management.py` stops at its first filing because filing now needs a photo; that was already so before this phase. Run from a temporary copy that adds a test photo link: 66 passes before and after, with its leads checks among them.
- `test_owner_matching.py` and `test_possible_owners_ranking.py` pass; the owner verification checks are unchanged.
- Not tested in a browser.
