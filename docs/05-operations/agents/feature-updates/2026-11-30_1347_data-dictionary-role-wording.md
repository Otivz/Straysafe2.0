# Data Dictionary: No Barangay or Admin Account Wording

- **Date:** 2026-11-30 13:47 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.md`, `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`
- **Authorization:** Developer: "cANT you just remove the barangay and admin dont mention it?"
- **Type:** Polish

## Intent

The data dictionary should not mention barangay staff or administrator accounts.

## Key changes

- `roles.role_name`, the `barangays` table and `users.barangay_id` reworded so they mention no barangay staff, barangay accounts or administrator.
- Barangay as a place and as a referral destination stays: no table or field removed.
- Word file rebuilt. No code or database change.

## Validation evidence

- The build script read the Word file back and compared every field row with the Markdown file.
