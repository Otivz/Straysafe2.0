# Data Dictionary: Reserved Tables and Barangay Wording

- **Date:** 2026-11-30 13:19 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.md`, `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`
- **Authorization:** Developer: "Yes and can you edit the docx file if there are needed to edit", after being offered to mark the six tables the current screens do not use.
- **Type:** Polish

## Intent

Make clear which tables the current screens do not use, and that a barangay is a place, not a user.

## Key changes

- Marked "Reserved: not used by the current screens": `followup_contact_logs`, `followup_repeated_incidents`, `owner_observation_updates`, `owner_observation_update_photos`, `leader_identity_verifications`, `report_disputes`, with a short explanation under "How to read the tables".
- Clearer wording for `barangays`, `users.barangay_id` and `users.is_head_officer`.
- Word file rebuilt from the Markdown file. No code or database change; no table removed.

## Validation evidence

- The six tables were identified by searching the current frontend for the routes that create their records; not tested by running every feature.
