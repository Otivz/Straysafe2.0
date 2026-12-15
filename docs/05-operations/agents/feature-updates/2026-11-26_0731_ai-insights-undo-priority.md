# Undo the applied AI-suggested priority

- **Date:** 2026-11-26 07:31 (UTC)
- **AI tool:** Claude Code (claude-opus-5-5)
- **Files changed:** `frontend/src/admin/pages/case/AiInsightsCard.tsx`
- **Authorization:** Developer request in the session: "could you put an undo button for" the Suggested priority block of AI Insights (Suggested).
- **Type:** Feature

## Intent

After pressing **Apply priority** in AI Insights (Suggested), the Leader had no quick way back. The undo sets the priority back to what it was before.

## Key changes

- New `priorityBeforeAiApply(c)` reads the case history. It returns the earlier priority only when the latest priority change on the case is the applied AI suggestion (reason "Applied the AI-suggested priority after review."), its new value is still the current priority, and the earlier value was recorded. A later change by a person, or the automatic urgent rule, is never undone.
- The Suggested priority row shows **Undo (back to …)** in that case, on open cases only. It uses the ordinary audited priority change with the reason "Undid the applied AI-suggested priority."
- The apply reason is now the constant `AI_PRIORITY_REASON`, with the same text as before.

## Validation evidence

- `npx tsc -b` in `frontend`: no errors.
- `npx eslint src/admin/pages/case/AiInsightsCard.tsx`: no errors.
- Not checked in a running app.
