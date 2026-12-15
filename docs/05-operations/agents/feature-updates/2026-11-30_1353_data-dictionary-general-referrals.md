# Data Dictionary: General Referral Wording

- **Date:** 2026-11-30 13:53 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.md`, `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`
- **Authorization:** Developer: "On the referrals could we just be general like dont mention the brgy always".
- **Type:** Polish

## Intent

Describe referrals generally, without naming the Barangay.

## Key changes

- The `referrals` description and its `barangay_id` description no longer mention the Barangay. The field name and its key to the `barangays` table are unchanged.
- Word file rebuilt. No code or database change.

## Validation evidence

- Comparison with the local database and the Word file's field rows against the Markdown file.
