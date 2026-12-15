# Data Dictionary: Adoption Field Omitted

- **Date:** 2026-11-30 13:27 (UTC)
- **AI tool:** Claude Code (Claude Sonnet 5.5)
- **Files changed:** `docs/01-system/DATA_DICTIONARY.md`, `docs/01-system/DATA_DICTIONARY.docx`, `docs/README.md`
- **Authorization:** Developer: "option 1" (remove the adoption field from the document only).
- **Type:** Polish

## Intent

The data dictionary should not show a setting left over from the retired adoption feature.

## Key changes

- `user_notification_preferences.push_adoptions` is omitted from the dictionary (1,178 fields listed). The field still exists in the database; no code or database change.
- `email_rescues` and `push_rescues` now say they are used for case activity.
- Word file rebuilt.

## Validation evidence

- The build script read the Word file back and compared every field row with the Markdown file.
