# DFD Level 0: all modules connected, all data shown

- **Date:** 2026-11-28 04:40 (UTC)
- **AI tool:** Claude Code (claude-sonnet-5-5)
- **Files changed:** `STRAY-SAFE-2.0-DFD.md`, `docs/01-system/dfd/DFD_LEVEL_0.svg`, `docs/01-system/dfd/DFD_LEVEL_0.png`, `docs/01-system/dfd/DFD_LEVEL_0_PAGE_1.png`, `docs/01-system/dfd/DFD_LEVEL_0_PAGE_2.png`, `docs/README.md`
- **Authorization:** Developer request: a DFD revision comment that all processes should be connected, and the Level 0 module diagram must show all data and be readable.
- **Type:** Polish (documentation only)

## Intent

The file had a one-process context diagram and the Level 1 module diagrams, but no diagram showing modules 1.0 to 5.0 together.

## Key changes

- New section 2, DFD Level 0: modules 1.0 to 5.0 in a connected chain, with every entity and data store flow of Diagrams 2 to 6 (repeated stores and entities so no lines cross). Full image, two print pages and an SVG.
- The flows between modules were added to Diagrams 2 to 6 so the levels stay balanced.
- Added the QR collar request flows to 1.3 and the context diagram.
- 1.3 now returns "Pet Record & QR Tag" instead of "Notices", and reads "Owner Account" from D1.
- Section 1 is now titled "Context Diagram"; later sections were renumbered.

## Validation evidence

- The images were drawn by a script that reads the Level 1 flows from the Markdown file, so Level 0 matches them. It checked that every module has data in and out.
- Both page images were looked at.
- The edited Mermaid diagrams were not re-rendered.
- The QR collar request flow was checked against `backend/app/services/qr_collar_requests.py` and the app screens by function names and screen text, not by running the app.
