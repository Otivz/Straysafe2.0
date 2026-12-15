# Chapter 2 DFD Section v9 (Fixed Word Cropping & Thesis Margin Fit)

- **Date:** 2026-12-15 04:51 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/DFD_SECTION_CH2_v9.docx`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_0451_dfd-section-ch2-v9-fix-crop.md`
- **Authorization:** Explicit user bug report ("Why does when i open it on the word it some of the dfd are cropped")
- **Type:** Fix

## Intent

Fix the image cropping seen in Microsoft Word on `docs/DFD_SECTION_CH2_v8.docx` (saved as `docs/DFD_SECTION_CH2_v9.docx` since `v8` was open in Word).

## Key changes

- **Removed all 9 inherited `<a:srcRect>` Word crop tags:** The original template carried bottom-crop attributes (`b="2613"`–`b="7181"`) on `image2`–`image10` (and cloned onto `image11`), which sliced 3–7% off the bottom of the newly rendered diagrams in Word. All `<a:srcRect>` elements were stripped cleanly.
- **Fitted all 11 diagrams inside thesis page margins:** Scaled maximum width to `5,373,370` EMU (`5.88 in`, matching the document's `1.5 in` left + `1.12 in` right margins) and maximum height to `6,400,000` EMU (`7.00 in`) while maintaining exact natural aspect ratios (`ratio_diff = 0.000000`).

## Validation evidence

- Verified `docs/DFD_SECTION_CH2_v9.docx` via `verify_dfd_v8.py`:
  - Confirmed 0 `<a:srcRect>` crop tags remain across all 11 drawings.
  - Confirmed every drawing fits within `5,373,370 × 6,400,000` EMU with `ratio_diff = 0.000000`.
  - Confirmed all 11 PNGs are valid and all v8 content checks (`D1`–`D11`, `part 1 of 6`–`part 6 of 6`, `System Maintenance Admin`, 0 forbidden terms) pass.
