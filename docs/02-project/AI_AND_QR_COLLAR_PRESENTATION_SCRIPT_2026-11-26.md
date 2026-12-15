# Presentation Script: AI Features and the QR Pet Collar

> **Status:** Current (2026-11-26). Not rehearsed. Screen names were read from the code, not checked in a running app.
> **Goes with:** the [presentation guide](AI_AND_QR_COLLAR_PRESENTATION_GUIDE_2026-11-26.md) (slides link, timing, likely questions).
> **Length:** about 18 minutes, then questions.
> **Order:** the presenter marked "Me" goes first, with the sign-in and the Analytics summary.

## Contents

| Part | Slides | Minutes | Speaker |
| --- | --- | --- | --- |
| [Before you start](#before-you-start) | | | All |
| [My part: sign-in and Analytics summary](#my-part-sign-in-and-analytics-summary) | 8 | about 5 | Me |
| [1. Opening and problem](#1-opening-and-problem) | 1–3 | 1.5 | Speaker 1 |
| [2. How the AI works](#2-how-the-ai-works) | 4 | 1.0 | Speaker 1 |
| [3. Smart report form (demo 1)](#3-smart-report-form-demo-1) | 5 | | Speaker 2 |
| [4. AI Insights (demo 2)](#4-ai-insights-demo-2) | 6 | | Speaker 2 |
| [5. Look-alike pets](#5-look-alike-pets) | 7 | | Speaker 2 |
| [6. What is not AI](#6-what-is-not-ai) | 9 | 0.5 | Speaker 2 |
| [7. QR collar (demo 3)](#7-qr-collar-demo-3) | 10–12 | 3.5 | Speaker 3 |
| [8. Together, limits and close](#8-together-limits-and-close) | 13–15 | 1.5 | Speaker 1 |
| [Questions](#questions) | 15 | | All |

Parts 3 to 5 share 5 minutes.

**How to read this:** quoted text is spoken, in Taglish. Screen names stay in English, as they appear in the app. **Go to** lines are clicks. `>` means "then click".

---

## Before you start

Open these before the audience arrives. Use demo accounts and made-up data only.

| Window | Address | Signed in as |
| --- | --- | --- |
| A. Slides | link in the [guide](AI_AND_QR_COLLAR_PRESENTATION_GUIDE_2026-11-26.md) | |
| B. Leader | `/login` | **signed out**, so the sign-in can be shown |
| C. Resident (separate browser or private window) | `/resident-app/login` | a [demo resident](../04-testing/DEMO_RESIDENT_CREDENTIALS.md), for example Mateo Villanueva (dog: Bantay) |
| D. Second phone | camera app only | **not signed in** |

- [ ] Backend, AI worker and website are running ([how to run](../../how_to_run.md)).
- [ ] Gemini is on and the internet works.
- [ ] The Leader is signed out (an already signed-in browser skips the sign-in page).
- [ ] The Analytics summary was generated once for the date range you will show. Range: `________`
- [ ] A clear dog photo is saved on the computer.
- [ ] One case has a photo and AI Insights already generated. Case ID: `________`
- [ ] Bantay's QR tag opens on the second phone.
- [ ] Screenshots or a recording of all three demos are ready.

[Contents](#contents) · [Next: My part ▶](#my-part-sign-in-and-analytics-summary)

---

## My part: sign-in and Analytics summary

**Me · window B · about 5 minutes**

### Step 1: sign in

**Go to** `/login` (the page says **Welcome back**).

1. Type the Leader's **Email** and **Password**.
2. Press **Sign in**. The **Dashboard** opens.

Say while signing in:
"Good day po. Magsisimula ako sa pag-sign in bilang Subdivision Leader, ang nagma-manage ng mga animal concern sa subdivision."

### Step 2: the Dashboard

**Stay on** **Dashboard**. Point from top to bottom.

| Point at | Say |
| --- | --- |
| Greeting and the line under it | "Ito po ang Dashboard, ang unang nakikita ng Leader. Sinasagot nito ang tanong na: ano ang kailangan kong asikasuhin ngayong araw?" |
| **New reports**, **Active cases**, **Urgent cases**, **Due or overdue** | "Dito makikita agad ang mga bagong report na hindi pa nare-review, mga bukas na case, mga urgent, at mga follow-up o referral na due na. Puwedeng i-click ang bawat isa." |
| **Watch areas** (only if shown) | "Ito ang mga lugar na maraming report sa loob ng 14 days. Rules ito, hindi AI." |
| **Needs your attention** and **Active cases map** | "Nandito ang mga case na dapat unahin, at kung saan sila sa map." |
| **Missing and found animals** | "Dito naman ang mga nawawala at natagpuang hayop na binabantayan." |

### Step 3: go to Analytics

**Go to** the left sidebar > **Analytics**.

Say while clicking:
"Kung ang Dashboard ay para sa gagawin ngayon, ang Analytics naman ay para makita ang kabuuang trend. Pumunta tayo sa Analytics."

1. Keep **Last 90 days** (or click it).
2. Point at **Reports received**, **Cases closed**, **Closed as resolved** and **Median days to close**.

Say:
"Dito makikita kung ilan ang report na natanggap, ilan ang na-close, ilang porsiyento ang na-resolve, at ilang araw karaniwan bago ma-close ang case, depende sa period na pipiliin."

### Step 4: generate the summary

1. In **AI Trend & Hotspot Summary**, press **Generate summary**. It reads **Refresh summary** if one is already made; then just show it.

Say:
"May numbers at charts na po, pero kailangan pa rin itong basahin at intindihin. Sa button na ito, ipapa-explain natin sa AI ang numbers sa simpleng salita."

### Step 5: explain the result

The numbers below are from the summary generated on 2026-11-26. Check them against the screen before presenting.

| Point at | Say |
| --- | --- |
| **AI summary · Advisory only** | "Naka-label itong advisory only. Dine-describe lang nito ang numbers at wala itong dine-decide." |
| **Trend summary**: period and totals | "Mula August 29 hanggang November 26, may 22 reports na natanggap at 5 cases na na-close. Walang data sa naunang 90 days, kaya wala pa kaming mapagkukumparahan." |
| Categories | "Pinakamarami ang Lost Pet na 7. Sumunod ang Animal Nuisance na 5, Injured or Distressed Animal na 4, tapos tig-3 ang Animal Safety Concern at Found or Unidentified Animal." |
| Priority | "Sa 22 reports, 19 ang Medium at 3 ang High." |
| Outcomes | "3 missing pets ang na-recover, 1 concern ang naresolba sa intervention, at 1 case ang isinara dahil wala nang sumunod na sighting. Hindi lahat ng closed ay resolved." |
| **Repeat complaint patterns** | "Walang lumabas na paulit-ulit na pattern sa period na ito. Hindi ibig sabihing walang problema." |
| **Monthly digest** (click to open), then **Copy digest** | "Ito ang maikling paragraph na puwedeng i-copy at i-paste ng Leader sa report." |
| Hotspot note above the **Case locations** map | "Sinasabi nito kung aling area ang pinakamaraming report. Katabi mismo ng map para ma-check natin." |

### Step 6: show the charts

Scroll down. These charts are **not AI**: the system computes them from the cases.

| Point at | Say |
| --- | --- |
| **Reports received and cases closed** | "Per week ito. Makikita kung mas marami ang pumapasok na report kaysa sa naisasara." |
| **Most reported categories** | "Ito ang pinakamadalas i-report, kaya alam ng Leader kung saan dapat mag-focus." |
| **How cases ended** | "Dito makikita kung paano natapos ang mga case. Hindi lahat ng closed ay resolved." |
| **External referral activity** | "Ito ang mga case na ni-refer sa labas na organization, at ang status nila ngayon. Hindi automatic na closed ang case kapag tapos na ang referral." |
| **Case locations** map | "Ito kung saan naka-pin ang mga report. Puwedeng i-click ang pin para buksan ang case." |

### Step 7: explain how the AI works

Say:
"Paano po ito gumagana? Una, ang system mismo ang nagbibilang ng mga case: by category, priority, outcome, referral, kada linggo, at general area. Mga total lang ang ipinapadala sa Google Gemini. Walang pangalan, phone number, o address ng bahay. Si Gemini ang sumusulat ng explanation, tapos nililinis at sine-save ito ng system, kaya hindi na tatawag ulit sa AI kapag binuksan lang ang page. Kapag hindi available ang AI, may simpleng rule-based summary mula sa parehong numbers, at naka-label ito nang ganoon. Advisory lang ito. Wala itong binabago sa kahit anong case, at chine-check pa rin ito ng Leader laban sa charts."

Then add:
"Ikinukumpara rin ang napiling period sa naunang period na kapareho ang haba. Inuutusan ang AI na gamitin lang ang ibinigay na numbers, huwag manghula o mag-imbento ng dahilan, at huwag magbanggit ng kahit sinong tao. Chine-check ng system ang format ng sagot bago ito ipakita. Naka-log din kung sino ang nag-generate. Kapag may bagong data, hindi na gagamitin ang lumang summary, kaya kailangang mag-generate ulit."

**Why it helps:** "Hindi na kailangang isa-isahin ng Leader ang bawat chart para makagawa ng report. May panimulang summary na, pero ang Leader pa rin ang nagde-decide kung ano ang gagawin."

**Hand over:** "Ngayon naman, balikan natin ang problem na gusto nating solusyunan."

**If it fails**

| What you see | Say |
| --- | --- |
| **Rule-based summary · AI unavailable** | "Unavailable po ang AI ngayon, kaya ang system ang gumawa ng simpleng summary mula sa parehong numbers. Gumagana pa rin ang page." |
| **Not enough activity in this period for a summary.** | Choose a longer range. It needs at least 3 reports received and cases closed combined. |
| No summary box at all | The AI is switched off, or the range is longer than 366 days. Check the range, or show a screenshot. |

**Likely questions**

| Question | Answer |
| --- | --- |
| Can the AI be wrong? | "Opo, puwede. Kaya katabi nito ang totoong charts at naka-mark na advisory only." |
| Is personal data sent? | "Sa summary na ito, totals, general area names, at rule titles lang po. Papangalanan lang ang area kapag dalawa o higit pa ang case doon." |
| Which AI writes it? | "Google Gemini po. Hindi namin ito sariling trained na model." |
| Why not let the system compute without AI? | "Ang system pa rin ang nagko-compute. Ang AI ay nagpapaliwanag lang ng numbers sa simpleng salita." |
| Does it predict the future? | "Hindi po. Dine-describe lang nito ang numbers ng napiling period at ng period bago iyon." |

[◀ Before you start](#before-you-start) · [Contents](#contents) · [Next: Opening ▶](#1-opening-and-problem)

---

## 1. Opening and problem

**Speaker 1 · Slides 1–3**

**Slide 1**
"Ipapakita po namin ngayon ang AI features ng StraySafe at ang QR pet collar nito."

**Slide 2**
"Mahirap i-describe ang mga hayop, matagal mag-compare ng mga report, at hindi makakapagsalita ang pet na nakita ninyo."

**Slide 3**
"Isa lang po ang rule namin: AI ang nagsa-suggest, pero tao ang nagde-decide. Hindi ito nagko-confirm ng match o nagde-decide ng case. Ang QR collar naman ang nagbibigay sa finder ng safe na paraan para ma-contact ang owner."

[◀ My part](#my-part-sign-in-and-analytics-summary) · [Contents](#contents) · [Next: How the AI works ▶](#2-how-the-ai-works)

---

## 2. How the AI works

**Speaker 1 · Slide 4**

"Kapag may naka-attach na photo sa report, hinahanap ni YOLO ang hayop, binabasa ni Pillow ang mga kulay, dine-describe ito ni Gemini, tapos kino-compare ito ng rules sa ibang records. Lahat ito ay tumatakbo sa background."

**Hand over:** "Ipapakita ni Speaker 2 kung ano ang itsura nito sa app."

[◀ Opening](#1-opening-and-problem) · [Contents](#contents) · [Next: Demo 1 ▶](#3-smart-report-form-demo-1)

---

## 3. Smart report form (demo 1)

**Speaker 2 · Slide 5**

"Nagsa-suggest ang form ng details ng hayop base sa photo. Puwede pa ring baguhin ng user ang kahit ano."

**Go to** (window C, resident):

1. Bottom bar **Report** > **Report an animal** > **It looks lost or has no owner nearby**.
2. Under **Animal photo or video**, add the dog photo.
   - Say: "Habang ina-analyze ang photo, puwede na akong magpatuloy sa pag-fill out ng form."
3. Point at the suggested kind of animal, **Colour or coat**, **Breed** and **Estimated size**.
   - Say: "Naka-mark ang mga ito bilang suggestion."
4. Change one field.
   - Say: "Kapag itinama ko, ang sagot ko ang mananatili. Tao pa rin ang nagde-decide."
5. Do **not** submit. Go back to slides.

**If it fails:** "Gumagana pa rin ang form kahit walang AI." Type the details.

[◀ How the AI works](#2-how-the-ai-works) · [Contents](#contents) · [Next: Demo 2 ▶](#4-ai-insights-demo-2)

---

## 4. AI Insights (demo 2)

**Speaker 2 · Slide 6**

"Nakakakuha ang Leader ng summary, suggested priority, next steps, at kung ano pa ang kulang. Walang magbabago hangga't hindi kumikilos ang Leader."

**Go to** (window B, Leader):

1. Sidebar **Cases** > open the prepared case.
2. Tab **Assessment** > open the **AI Insights (Suggested)** card.
3. Press **Generate AI Insights** (it reads **Refresh** if already made; for the prepared case, you do not need to press it).
4. Point at the summary, **Suggested priority**, the next steps and the missing information.
   - Say: "AI ang sumulat nito, tinanggal ang personal details, at puwede itong magkamali. Kaya nire-review muna ito ng Leader."
5. Do **not** press **Apply priority** or **Switch category**.

**If it fails:** "Na-save ang result na ito kanina." Show the screenshot or another case that already has it.

[◀ Demo 1](#3-smart-report-form-demo-1) · [Contents](#contents) · [Next: Look-alikes ▶](#5-look-alike-pets)

---

## 5. Look-alike pets

**Speaker 2 · Slide 7 · slides only**

**Slide 7**
"Para sa magkakamukhang pet, rules muna ang nag-i-score, tapos kino-compare ni Gemini ang best photos. Possible matches lang ang mga ito. Kino-confirm ng owner at vine-verify ng Leader."

**Slide 8** was already shown at the start with the [Analytics summary](#my-part-sign-in-and-analytics-summary). Skip past it.

[◀ Demo 2](#4-ai-insights-demo-2) · [Contents](#contents) · [Next: What is not AI ▶](#6-what-is-not-ai)

---

## 6. What is not AI

**Speaker 2 · Slide 9**

"Hindi lahat ay AI. Ang Possible Pet Owners, related report review, urgent priority rules, at offense count ay gumagamit ng fixed rules, kaya maipapaliwanag namin ito isa-isa."

**Hand over:** "Ipapakita ni Speaker 3 kung ano ang mangyayari kapag may nakakita ng pet."

[◀ Look-alikes](#5-look-alike-pets) · [Contents](#contents) · [Next: QR collar ▶](#7-qr-collar-demo-3)

---

## 7. QR collar (demo 3)

**Speaker 3 · Slides 10–12**

**Slide 10**
"Bawat registered pet ay may permanent na QR tag. Hindi ito GPS tracker."

**Slide 11**
"Kahit sino ay puwedeng mag-scan, makita ang pet, at mag-send ng message. Mano-notify ang owner."

**Go to** (window C, resident):

1. Bottom bar **Profile** > **My pets** > **Bantay**.
2. Scroll to **QR tag** > **View and print the tag**.
3. Show the **Card** and **Collar tag** sizes, or hold up the printed tag.
   - Say: "Walang pangalan, address, o phone number ng owner sa tag."

**Go to** (phone D, not signed in):

4. Scan the QR code with the camera.
5. Point at the pet's photo, name, type and subdivision.
   - Say: "Hindi kailangan ng app o account. Wala rin dito ang details ng owner."
6. Under **Tell Bantay's owner**, fill in **Where is the pet?** with `Near the clubhouse`.
7. Add a short **Message**. Leave **Share my number with the owner** unticked.
8. Press **Send to the owner**.

**Go to** (window C, resident):

9. Bottom bar **Home** > bell (**Notifications**) > open the tag message.
10. Show the finder's message, then press **Mark as done**.
    - Say: "Natatanggap ito ng owner at nasasagot niya."

**Slide 12**
"Pet lang ang nakikita ng finder, hindi ang pangalan, address, o number ng owner. May limit din ang messages para hindi ma-spam ang owner."

**Optional:** on Bantay's page, **Request QR Collar** asks the office for a physical collar. The Leader sees it under **Pet Registry** > **QR Collar Requests**.

> **Limit:** each visitor can send **3 messages an hour**. Rehearsals count.

**If it fails:** show the rehearsal screenshots and say each step.

[◀ What is not AI](#6-what-is-not-ai) · [Contents](#contents) · [Next: Close ▶](#8-together-limits-and-close)

---

## 8. Together, limits and close

**Speaker 1 · Slides 13–15**

**Slide 13**
"May dalawang paraan para makauwi ang pet. Kapag may collar, direktang naaabot ng finder ang owner. Kapag wala, report at matching ang tutulong."

**Slide 14**
"Malinaw po kami sa limitations. Hindi pa namin nasusukat ang accuracy, mahirap ang magkakamukhang pet, at walang live tracking ang collar."

**Slide 15**
"AI ang nagsa-suggest, at tao ang nagde-decide. Ang QR collar ay nagbibigay sa finder ng safe na paraan para ma-contact ang owner. Maraming salamat po. Handa na kami sa inyong mga tanong."

[◀ QR collar](#7-qr-collar-demo-3) · [Contents](#contents) · [Next: Questions ▶](#questions)

---

## Questions

| Question | Who answers | Short answer |
| --- | --- | --- |
| How accurate is the AI? | Speaker 2 | "Hindi pa po namin ito nasusukat, kaya wala kaming kine-claim na accuracy. Tao ang nagre-review ng bawat result." |
| Did you train your own model? | Speaker 2 | "Hindi po. Ready-trained na YOLOv8 nano model at Gemini service ang gamit namin." |
| What if there is no internet? | Speaker 2 | "Maski-skip si Gemini at rules ang magko-compare ng details. Sa sarili naming server tumatakbo si YOLO." |
| Is the collar a GPS tracker? | Speaker 3 | "Hindi po. QR code ito. Kailangan may mag-scan." |
| Can a scanner learn where the owner lives? | Speaker 3 | "Hindi po. Ang pet at ang subdivision lang nito ang nasa page." |

More answers, including personal data and spam limits: [Likely questions](AI_AND_QR_COLLAR_PRESENTATION_GUIDE_2026-11-26.md#6-likely-questions).

**Do not say** (in English or Taglish): "The AI identifies the pet", "It is 92% sure", "It tracks the pet" or "Everything is automatic".

[◀ Close](#8-together-limits-and-close) · [Contents](#contents)
