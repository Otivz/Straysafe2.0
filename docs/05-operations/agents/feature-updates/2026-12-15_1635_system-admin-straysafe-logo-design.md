# System Maintenance Admin Portal: Official STRAYSAFE Logo & AuthShell Design

- **Date:** 2026-12-15 16:35 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `frontend/src/system-admin/SystemAdminLiveRoot.tsx`, `frontend/src/system-admin/pages/LoginPage.tsx`, `frontend/src/system-admin/layout/SystemAdminLayout.tsx`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_1635_system-admin-straysafe-logo-design.md`
- **Authorization:** Developer request: "make sure the logo and design is follows the straysafe logo and design".
- **Type:** Polish

## Intent

Align the `/system-admin` portal's branding, logo, and login layout with STRAYSAFE's official `SSLOGO.png` / `SSLOGO-128.png` assets, two-tone `StraySafe` wordmark, `tokens.css` variables, and split-screen burnt-orange `AuthShell` aesthetic used in the Subdivision Leader portal.

## Key changes

- **`SystemAdminLiveRoot.tsx`:** Imported `../preview/styles/tokens.css` so official `--sa-*` design tokens and `.sa-root` typography/color rules apply across the portal.
- **`LoginPage.tsx`:** Redesigned to mirror STRAYSAFE's `AuthShell`—split-screen burnt-orange gradient brand panel on the left with the subtle rotated `/SSLOGO.png` watermark, `/SSLOGO.png` logo, amber divider rule, and `"System Maintenance Portal"` title, paired with the light `#FAFAF9` form half featuring `/SSLOGO-128.png`, two-tone `StraySafe` wordmark, restricted-access notice, and scope strip.
- **`SystemAdminLayout.tsx`:** Replaced the generic icon with `/SSLOGO-128.png` and the two-tone `StraySafe` (`Stray` charcoal + `Safe` burnt orange) wordmark + `System Maintenance` subtitle in the desktop sidebar, mobile drawer, and mobile top bar, and applied `.sa-root`.

## Validation evidence

- `npm --prefix frontend run build` (`tsc -b && vite build`): exited with code 0.
