# Case AI Guidance Plan: Next Steps, Missing Information, Case Recap

> **Status:** Reference (proposal, nothing built)
> **Date:** 2026-11-25
> **Builds on:** [Case AI Insights](../01-system/CASE_AI_INSIGHTS.md)

## 1. Goal

Add three suggestions to the existing **AI Insights (Suggested)** card so the Subdivision Leader can see what to do next, what the report lacks, and what has happened so far.

| Feature                          | What the Leader sees                                                     |
| :------------------------------- | :----------------------------------------------------------------------- |
| **Recommended next steps** | 1 to 3 actions, each with a one-sentence reason                          |
| **Missing information**    | A short list of gaps and one draft question with a **Copy** button |
| **Case recap**             | 2 to 4 sentences on what has happened on the case                        |

**Not in this plan:** draft warning or reply messages, closure summaries, translation, and any AI decision about responsibility, ownership, offenses or closing.

## 2. What exists today

- The card shows a summary, a suggested priority, a category check and a photo evidence check.
- One Gemini call answers everything. The answer is cached in `case_ai_insights`, one row per report and content hash.
- Text is built from an allow-list and redacted before it is sent. Up to two photos are also sent, and photos cannot be redacted.
- The card is on the Assessment tab. It is hidden for Lost Pet and ownership-only cases.

## 3. Example

> **Recap:** Reported Nov 20 and claimed the same day. No follow-up recorded since.
> **Next step:** Visit the site. The animal was reported injured.
> **Missing:** When the animal was last seen.
> **Draft question:** "Anong oras po huling nakita ang aso?"

## 4. Rules

1. **Suggest only.** Nothing is sent, changed or applied automatically. The Leader acts through the normal screens.
2. **Allowed actions only.** The server offers the AI a list that fits the case, and drops anything else in the answer.
3. **No new personal data.** Names, contacts and coordinates are not sent. Location is sent only as "has map pin: yes or no".
4. **Redacted is not missing.** The prompt must say that `[name]` or `[address]` in the text means the information exists.
5. **Fail closed.** If this part of the answer is missing or invalid, the card shows "Guidance unavailable" and the rest still works.
6. **No medical or legal advice.**
7. **Closed cases** get a recap only.

## 5. Allowed actions (proposed)

Check each name against the case screen before building.

| ID                         | Label                            | Offered when                       |
| :------------------------- | :------------------------------- | :--------------------------------- |
| `claim_case`             | Claim the case                   | Open and not claimed               |
| `assess_evidence`        | Review the evidence              | Open                               |
| `ask_reporter`           | Ask the reporter for details     | Open                               |
| `visit_site`             | Visit the location               | Open                               |
| `review_possible_owners` | Check Possible Pet Owners        | Open, with a possible owner listed |
| `review_duplicates`      | Check possible duplicate reports | Open, with a suggestion waiting    |
| `record_referral`        | Consider a referral              | Open                               |
| `schedule_follow_up`     | Set a follow-up                  | Open and claimed                   |

Sending a warning and closing a case are left out on purpose.

## 6. Data sent to the AI

Added to the current redacted payload:

| Field                         | Content                                                           |
| :---------------------------- | :---------------------------------------------------------------- |
| `case_status`, `priority` | Current values                                                    |
| `facts`                     | Yes or no: has map pin, has photo, has condition notes, claimed   |
| `allowed_actions`           | IDs from section 5 that fit this case                             |
| `timeline`                  | Date and status for the latest 20 entries from `status_history` |

Check in Phase 1 whether follow-ups and referrals appear in `status_history`. If they do not, add their date and type only.

**Timeline notes (remarks):** leave them out in the first version. They can hold staff and respondent names that the redactor does not know yet.

## 7. Answer and storage

```json
"guidance": {
  "next_steps": [{ "action": "visit_site", "reason": "one short sentence" }],
  "missing": ["short item"],
  "draft_question": "one question, or null",
  "recap": "2 to 4 sentences, or null"
}
```

The server keeps at most 3 next steps and 5 missing items, limits text length, and redacts the answer again.

**When the case changes:** do not add status, priority or the timeline to the existing content hash. Otherwise **Apply priority** would immediately hide the whole insight. Instead, store a separate `case_signature` inside the guidance. If it no longer matches, show "The case changed since this was made" with the **Refresh** button.

**Database:** one nullable column, applied once by hand as `backend/migrations/2026-11-25_case_ai_insights_guidance.sql`.

```sql
SET @db := DATABASE();

SET @s := IF((SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = @db AND TABLE_NAME = 'case_ai_insights' AND COLUMN_NAME = 'guidance') = 0,
  'ALTER TABLE case_ai_insights ADD COLUMN guidance TEXT NULL COMMENT ''JSON: next steps, missing information, recap (advisory)'' AFTER evidence_check', 'SELECT 1');
PREPARE st FROM @s; EXECUTE st; DEALLOCATE PREPARE st;
```

## 8. Files to change

| File                                                            | Change                                                        |
| :-------------------------------------------------------------- | :------------------------------------------------------------ |
| `backend/app/services/case_ai_insights.py`                    | Payload, prompt, answer checks, view, bump `PROMPT_VERSION` |
| `backend/app/models/case_ai_insight.py`                       | New `guidance` column                                       |
| `backend/app/db_migrations/case_ai_insights.py`               | Start-up check for the new column                             |
| `backend/migrations/2026-11-25_case_ai_insights_guidance.sql` | New file (section 7)                                          |
| `backend/tests/test_case_ai_insights.py`                      | New tests                                                     |
| `frontend/src/admin/live/api.ts`                              | Types for `guidance`                                        |
| `frontend/src/admin/pages/case/AiInsightsCard.tsx`            | Three new sections and the **Copy** button              |
| `docs/01-system/CASE_AI_INSIGHTS.md`                          | Describe the new behaviour                                    |

## 9. Checklist

**Phase 1: Backend**

- [ ] Confirm action names and timeline sources
- [ ] Add the migration, model column and start-up check
- [ ] Apply the migration locally (developer)
- [ ] Extend the payload, prompt and answer checks
- [ ] Record action IDs and counts in the audit log, never the text

**Phase 2: Card**

- [ ] Show recap, next steps and missing information
- [ ] Copy button for the draft question
- [ ] "Case changed" note

**Phase 3: Ve**

- [ ] Tests: unknown action dropped; no name, contact or coordinate in the payload; invalid guidance keeps the rest; closed case has a recap only; applying the priority keeps the insight visible
- [ ] Type check and build
- [ ] Try one injured, one nuisance and one closed case with real Gemini
- [ ] Update the system document and add a change record

## 10. Risks and decisions

| Item              | Note                                                                                        |
| :---------------- | :------------------------------------------------------------------------------------------ |
| Gemini free quota | No extra calls, but every **Refresh** uses one. Quota is small                        |
| Longer answer     | May be slower or time out. Test against the current time limits                             |
| Thin recap        | Without timeline notes the recap is basic. Decide after testing                             |
| Question language | Proposed: follow the language of the report. To be confirmed                                |
| Shared code       | The AI Insights card was added by a teammate. Coordinate before editing                     |
| Thesis            | The manuscript does not describe these features. Add them only if the panel or adviser asks |
