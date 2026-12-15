# System Admin UI: Remove Internal `role_id` Labels from User-Facing Copy

- **Date:** 2026-12-15 16:54 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `frontend/src/system-admin/layout/SystemAdminLayout.tsx`, `frontend/src/system-admin/pages/LoginPage.tsx`, `frontend/src/system-admin/context/SystemAdminContext.tsx`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_1654_system-admin-hide-role-id-text.md`
- **Authorization:** Developer request: "remove the in the ui role_id = 4".
- **Type:** Polish

## Intent

Remove raw internal database identifiers (`role_id = 4`, `role_id = 2`) from visible UI labels, buttons, notices, and error messages while keeping the internal `role_id === 4` authorization guard intact.

## Key changes

- **`SystemAdminLayout.tsx`:** Changed sidebar footer subtitle from `role_id = 4` to `Maintenance Portal`.
- **`LoginPage.tsx`:** Removed `(role_id = 4)` and `(role_id = 2)` from the subtitle, restricted-access notice, and demo quick-fill buttons.
- **`SystemAdminContext.tsx`:** Removed `(role_id = 4)` from the non-admin access-denied message.

## Validation evidence

- Verified with `npx --prefix frontend tsc -b` (0 errors).
