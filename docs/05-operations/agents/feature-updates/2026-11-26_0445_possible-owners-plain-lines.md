# Possible Pet Owners: Plain Lines Like Related Report Review

- **Date:** 2026-11-26 04:45 (UTC)
- **AI tool:** Claude Code (Claude Opus 5.5)
- **Files changed:** `backend/app/utils/owner_matching.py`, `backend/app/services/owner_verification.py`, `backend/tests/test_possible_owners_ranking.py`, `frontend/src/admin/components/ComparisonLines.tsx`, `frontend/src/admin/live/api.ts`, `frontend/src/admin/pages/case/PossibleOwnersBlock.tsx`, `frontend/src/admin/dialogs/DuplicateReviewDialog.tsx`, `docs/01-system/POSSIBLE_OWNER_VERIFICATION.md`, `docs/README.md`
- **Authorization:** Developer: "its still confusing ... also the ui make sure it is consistent like the others", about the View details score breakdown in Possible Pet Owners.
- **Type:** Polish

## Intent

View details showed a matching score, "% of information compared", reason badges and weighted bars, which repeated each other and did not match the new Related Report Review layout.

## Key changes

- `owner_matching.compare` also returns `lines`: colour, breed, size and distance, each Matched, Partly matches, Differs or Not compared.
- `possible_owners` sends `matching.lines`, starting with why the pet is listed (linked, staff-added, already contacted, Lost, QR tag message).
- New shared `components/ComparisonLines.tsx`, used by the owner card, View details and Related Report Review.
- The card's attribute grid and reasons line, and View details' score, coverage, reason badges and bars, are removed. The score, classification and attributes are still sent and used for ranking.

## Validation evidence

- All pass: `test_possible_owners_ranking.py` (new checks for the lines), `test_owner_matching.py`, `test_owner_verification.py`, `test_complaint_leads_matching.py`, `test_complaint_management.py`, `test_related_report_lines.py`, `test_closed_case_suggestions.py`, `test_pet_identity.py`.
- `npx tsc -b` and `npm run build` pass; ESLint shows only the 4 errors already in `PossibleOwnersBlock.tsx`.
- Not checked in a browser.
