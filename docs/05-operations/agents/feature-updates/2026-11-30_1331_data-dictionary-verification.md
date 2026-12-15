# Data Dictionary: Checked Against the System

- **Date:** 2026-11-30 13:31 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.md`, `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`
- **Authorization:** Developer: "Double check my data dictionary if its allign in the system"; earlier asked that the Word file be edited where needed.
- **Type:** Fix

## Intent

Confirm the data dictionary matches the system.

## Key changes

Three descriptions corrected:

- `roles.role_name`: the stored names are Citizen, Subdivision Leader, Barangay Staff and Admin, not "Resident".
- `users.barangay_id`: it is filled for residents from their subdivision; it had been described as unused.
- `pet_tags.created_by`: the user who created the tag.

Word file rebuilt. No code or database change.

## Validation evidence

- Read-only comparison with the local database: 78 tables; names, order, types, required, keys, foreign keys and allowed values of all 1,178 listed fields match; the only field left out is `push_adoptions`, by decision. The database matches the application's 78 models.
- The Word file's field rows are identical to the Markdown file.
- Descriptions were spot-checked (value lists of status fields, roles, user and tag fields); not every description was verified against the code.
