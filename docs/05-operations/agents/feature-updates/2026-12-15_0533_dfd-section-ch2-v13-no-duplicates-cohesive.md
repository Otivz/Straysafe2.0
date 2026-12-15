# Chapter 2 DFD Section v13 (Zero Repeated Entities/Stores + Cohesive Process Grouping)

- **Date:** 2026-12-15 05:33 (UTC)
- **AI tool:** Antigravity
- **Files changed:** `docs/DFD_SECTION_CH2_v13.docx`, `docs/README.md`, `docs/05-operations/agents/feature-updates/2026-12-15_0533_dfd-section-ch2-v13-no-duplicates-cohesive.md`
- **Authorization:** Explicit user request ("For each figure processes there must be no repetitive entitiies and data store to prevent redundancy and then grouping inside the processes must be related to each other")
- **Type:** Polish

## Intent

Eliminate all repeated external entities and repeated data stores within every figure across both the Existing System and Proposed STRAYSAFE DFDs, and tighten the logical grouping inside each process so every flow and data store belongs strictly to that process's single responsibility (`docs/DFD_SECTION_CH2_v13.docx`).

## Key changes

- **Zero repeated entities or data stores in any figure:**
  - Split `Figure 2.4` (Existing Manual Process Level 1 DFD) into **5 single-process parts (`part 1 of 5` – `part 5 of 5`)** matching `Figure 2.6` (`part 1 of 6` – `part 6 of 6`), eliminating all duplicate `Resident`, `Subdivision Leader`, `D1`, and `D2` boxes and removing all diagonal corner marks and the diagonal-mark legend sentence.
  - Enforced automated uniqueness assertions (`len == len(set)`) for entities and data stores on every rendered diagram (`image1.png`–`image13.png`).
- **Cohesive grouping inside every process:**
  - **Process 1.0 (`User & Pet Registration`):** Focused strictly on accounts, resident approvals, pet profiles, QR tags, and collar requests (`D1`, `D2`, `D8`, `D10`), removing unrelated `D5` (Case Interventions & Messaging) and `D9` (Subdivision & Policy Config) flows.
  - **Process 2.0 (`Reporting, Notices & Sightings`):** Strictly intake, geofence/category check, lost/found notices, sightings, and QR tag scans.
  - **Process 3.0 (`Assessment, Leads & Priority`):** Strictly triage, match leads, owner verification, and prioritization.
  - **Process 4.0 (`Case Actions, Warnings & Referrals`):** Strictly active case follow-ups, case chat, warnings/compliance, referrals, and ownership claims.
  - **Process 5.0 (`Closure, Analytics & History`):** Strictly case closure/reopen, dashboards/analytics, and timelines.
  - **Process 6.0 (`System Maintenance`):** Strictly `Sys Admin` responsibilities (user/Leader accounts & session revocation in `D1`, system/policy/geofence/maintenance mode in `D9`, audit logs & CSV in `D10`, and DB health/storage/SQL backups in `D11`), balanced with `Figure 2.5`.
- **Retained all prior fixes:** 100% bidirectional (going & back) arrows on every Entity ↔ Process and Process ↔ Data Store pair, 0 `<a:srcRect>` crop tags, exact thesis margin fit (`5.88" × 7.00"`), and `ratio_diff = 0.000000` on all 13 images.

## Validation evidence

- Verified `docs/DFD_SECTION_CH2_v13.docx` via `verify_dfd_v12.py`:
  - Confirmed all 13 embedded PNGs valid, 0 `<a:srcRect>` tags, `ratio_diff = 0.000000`, and all drawings within `5,373,370 × 6,400,000` EMU.
  - Confirmed `Figure 2.4 (part 1 of 5)`–`(part 5 of 5)`, `Figure 2.6 (part 1 of 6)`–`(part 6 of 6)`, sequential `D1`–`D11`, `Sys Admin`, `User and Pet Registration (1.0)`, `System Maintenance (6.0)`, and 0 occurrences of `diagonal`, `Level 2`, `External Referrals`, `JWT`, `Credential Hash`, `barangay`, or `System Maintenance Admin`.
- Visually inspected updated diagrams (`image2.png`, `image3.png`, `image8.png`, `image13.png`).
