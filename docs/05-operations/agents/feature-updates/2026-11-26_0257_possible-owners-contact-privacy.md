# Possible Pet Owners: Contact Details Only on Opening (Owner Matching Phase 6)

- **Date:** 2026-11-26 02:57 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `backend/app/services/owner_verification.py`, `backend/app/routes/owner_verification.py`, `backend/tests/test_possible_owners_ranking.py`, `frontend/src/admin/live/api.ts`, `frontend/src/admin/pages/case/PossibleOwnersBlock.tsx`, `docs/01-system/POSSIBLE_OWNER_VERIFICATION.md`, `docs/06-future-proposals/OWNER_MATCHING_ACCURACY_PLAN_2026-11-26.md`, `docs/06-future-proposals/README.md`, `docs/README.md`
- **Authorization:** Developer: "Phase 6: Contact details" of the owner matching accuracy plan.
- **Type:** Fix (privacy)

## Intent

The Possible Pet Owners list sent every candidate owner's phone number and email, although the system document said it added none.

## Key changes

- `possible_owners` sends `phone` and `email` as `null` for every candidate.
- New `GET /owner-verification/reports/{report_id}/owners/{pet_id}/contact` (`OV.owner_contact`): staff only (403 otherwise), and 404 unless the pet is in that report's Possible Pet Owners list as the viewer sees it, which reuses the access, data-scope and related-pet checks.
- `PossibleOwnersBlock.tsx` reads the contact when the Leader opens an owner (details, message, warning or decision dialogs) and keeps it for the visit. The warnings section reads it for its default owner.

## Validation evidence

- New `test_contact_details_only_on_request`: no contact in the list; the right owner's contact; 404 for an unlisted and a missing pet; 403 for a resident. All of `test_possible_owners_ranking.py`, `test_owner_matching.py` and `test_complaint_leads_matching.py` pass.
- Owner verification and complaint management, run from temporary copies: same results as before (64 and 66 passes).
- `npx tsc -b` and `npm run build` pass; ESLint shows only the 4 errors already in the committed file.
- Not checked in a browser.
