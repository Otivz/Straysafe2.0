# Owner Matching: Screens (Phase 5)

- **Date:** 2026-11-26 02:44 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `frontend/src/admin/live/api.ts`, `frontend/src/admin/pages/case/PossibleOwnersBlock.tsx`, `frontend/src/admin/pages/complaints/ComplaintDialogs.tsx`, `docs/01-system/POSSIBLE_OWNER_VERIFICATION.md`, `docs/06-future-proposals/OWNER_MATCHING_ACCURACY_PLAN_2026-11-26.md`, `docs/06-future-proposals/README.md`, `docs/README.md`
- **Authorization:** Developer: "phase 5" of the owner matching accuracy plan.
- **Type:** Polish

## Intent

Show the Leader how each listed pet is related to the report, now that the server lists only related pets.

## Key changes

- `api.ts`: `matching.group`, `matching.matched`, `matching.differs` and `empty_reason`.
- Possible Pet Owners: the score filter and the **Show lower-scoring candidates** toggle are removed. Each card's badge is its group (Direct link, Colour and breed match, Colour match nearby, Possible colour match, Breed match only), with **Matched** and **Differs** lines on the card and in View details. An empty list shows the server's reason.
- Who is responsible: "No registered pet fits this report's description." when there is no pet lead.

## Validation evidence

- `npx tsc -b` and `npm run build` pass.
- ESLint on the changed files: the same 4 errors as the committed `PossibleOwnersBlock.tsx` (fast refresh exports, setState in an effect); none new.
- No frontend unit test covers these screens. Not opened in a browser.
