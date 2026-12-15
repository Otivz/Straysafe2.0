# Owner Matching Accuracy Plan

- **Date:** 2026-11-26 02:03 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/06-future-proposals/OWNER_MATCHING_ACCURACY_PLAN_2026-11-26.md`, `docs/06-future-proposals/README.md`, `docs/README.md`
- **Authorization:** Developer: "Put what we have discussed on the potential matching in an md", requiring that Who is responsible and Possible Pet Owners show only pets related to the report's information, with no AI.
- **Type:** Feature (proposal document only; no code changed)

## Intent

Record the problems found in both owner lists and the rules proposed to make them show only related pets.

## Key changes

- New proposal `docs/06-future-proposals/OWNER_MATCHING_ACCURACY_PLAN_2026-11-26.md`, indexed in both README files.

## Validation evidence

- Code read: `owner_verification.py`, `complaints.py` (`leads`), `complaint_rules.py`, `PossibleOwnersBlock.tsx`, `ComplaintDialogs.tsx`.
- Word, colour, name, address and breed examples were run offline with made-up data on the tests' throwaway database setup.
- A read-only count on the local database found no registered pet and one report with a breed that triggers the crash.
- Nothing was fixed or built, and the screens were not tested in a browser.
