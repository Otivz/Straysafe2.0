# Presentation Guide: AI Features and the QR Pet Collar

> **Status:** Current (2026-11-26). The demos below have not been rehearsed.
> **Slides:** <https://claude.ai/artifact/H3iEeboXqN4WGXpLfwjow1> (15 slides, private until you share them)
> **Facts from:** the code and [AI_FEATURES_AND_PROCESS.md](../01-system/AI_FEATURES_AND_PROCESS.md).

## 1. The message

> **The AI suggests. A person decides. The QR collar gives a finder a safe way to reach the owner.**

Say this at the start and at the end.

## 2. Timing (about 13 minutes, then questions)

| Part | Slides | Minutes | Suggested speaker |
| --- | --- | --- | --- |
| Opening and problem | 1–3 | 1.5 | Speaker 1 |
| How the AI works | 4 | 1.0 | Speaker 1 |
| AI features, with demo 1 and demo 2 | 5–8 | 5.0 | Speaker 2 |
| What is not AI | 9 | 0.5 | Speaker 2 |
| QR collar, with demo 3 | 10–12 | 3.5 | Speaker 3 |
| Together, limits, close | 13–15 | 1.5 | Speaker 1 |

## 3. What to say, slide by slide

| # | Slide | Say this |
| --- | --- | --- |
| 1 | Title | "Today we present the AI features of StraySafe and its QR pet collar." |
| 2 | Why we added these | "Animals are hard to describe, comparing reports takes time, and a found pet cannot speak." |
| 3 | Our one rule | "The AI only suggests. It never confirms a match or decides a case. A person does." |
| 4 | How the AI works | "A photo is attached. YOLO finds the animal, Pillow reads its colours, Gemini describes it, and rules compare it. All of this runs in the background." |
| 5 | Smart report form | "The form suggests the animal's details from the photo. The person can change anything." |
| 6 | AI Insights | "The Leader gets a summary, a suggested priority, next steps and what is missing. Nothing changes until the Leader acts." |
| 7 | Look-alike pets | "Rules score the pets first, then Gemini compares the best photos. The owner confirms and the Leader verifies." |
| 8 | Trends | "Analytics can explain the numbers in plain words using totals only." |
| 9 | Rules, not AI | "Not everything is AI. These use fixed rules, so they can be explained line by line." |
| 10 | QR collar | "Each registered pet has a permanent QR tag. It is not a GPS tracker." |
| 11 | After a scan | "Anyone can scan, see the pet and send a message. The owner is notified." |
| 12 | Privacy | "The finder sees the pet, never the owner's name, address or number." |
| 13 | Two paths | "With a collar the return is direct. Without one, a report and the matching help." |
| 14 | Limits | "We have not measured accuracy, look-alikes are hard, and the collar has no live tracking." |
| 15 | Questions | "The AI suggests and people decide. Thank you." |

Longer notes are in each slide's speaker notes.

## 4. Live demos

Use demo accounts and made-up data only ([demo accounts](../04-testing/DEMO_RESIDENT_CREDENTIALS.md)).

### Demo 1: smart report form (after slide 5)

1. Open the report form and choose a clear dog photo.
2. Wait for the suggested fields.
3. Change one field to show the person decides.

**If it fails:** say "the form still works without AI" and type the details.

### Demo 2: AI Insights (after slide 6)

1. As the Leader, open a prepared case with a photo.
2. Open **AI Insights (Suggested)** and press **Generate AI Insights**.
3. Point at the suggested priority, the next steps and the missing information.
4. Do not apply anything unless you planned to.

**If it fails:** show a case where you generated it earlier. The result is saved until the report changes.

### Demo 3: QR collar scan (after slide 11)

1. Show the pet's QR tag on the collar or on a printed copy.
2. Scan it with a second phone that is **not signed in**.
3. Point out that no owner details appear.
4. Send a short message with a place.
5. Show the owner's notification, then answer it.

**Limit:** each visitor can send **3 messages an hour**. Rehearsals count, so rehearse early or use another phone.

**If it fails:** show screenshots or a recording made during rehearsal.

## 5. Checklist before presenting

- [ ] The demo computer runs the latest code, and the backend and website are started as in `how_to_run.md`.
- [ ] The internet works, Gemini is on and the server has its key. Without them, AI Insights does not work.
- [ ] The QR link opens on a phone. The tag link uses the public address set on the server, so if that address changed, print the tag again.
- [ ] Each demo was rehearsed once from start to end. The form suggestions in particular have no recorded check in a running app.
- [ ] A prepared case has AI Insights already generated.
- [ ] Screenshots or a screen recording of all three demos are ready as backup.
- [ ] Slide 1 has the presenters' names and the date.

## 6. Likely questions

| Question | Answer |
| --- | --- |
| How accurate is the AI? | We have not measured it, so we claim no accuracy. That is why every result is reviewed by a person. |
| What AI do you use? | YOLOv8 nano to find the animal, and Google Gemini to describe and compare. Pillow and OpenCV prepare the images. |
| Did you train your own model? | No. We use a ready-trained YOLOv8 nano model and the Gemini service. |
| What if the AI is wrong? | It only suggests. The Leader decides, and an owner must confirm before a pet match is verified. |
| What if there is no internet? | Gemini is skipped and rules compare the details. YOLO runs on our own server. |
| Is personal data sent to the AI? | AI Insights and trend summaries remove names and contact details first. The automatic reading of a new report sends its description and photo to Gemini without that step, and photos are never edited. We use test data, and removing details everywhere is a next improvement. |
| Is everything AI? | No. Possible Pet Owners, related report review, urgent priority rules and the offense count use fixed rules. |
| Is the collar a GPS tracker? | No. It is a QR code. It needs someone to scan it. |
| What if the collar falls off? | The report and matching process still works. The pet's registry record keeps its photos and details. |
| Can a scanner learn where the owner lives? | No. The public page shows only the pet and its subdivision. |
| Can someone spam the owner? | Messages are limited to 3 an hour per visitor and 10 an hour per tag. |
| Why not a GPS collar? | A QR tag costs little and needs no battery or data plan. Live tracking is outside our scope. |

## 7. Avoid saying

- "The AI identifies the pet." Say "suggests possible matches".
- "It is 92% sure it is the same dog." A score is not a probability.
- "It tracks the pet." The collar does not.
- "Everything is automatic." A person confirms every decision.
