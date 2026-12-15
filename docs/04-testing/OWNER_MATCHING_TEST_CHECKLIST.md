# Owner Matching: Browser Test Checklist

> **Status:** Current (2026-11-26). Not yet run.
> **Covers:** [Owner Matching Accuracy Plan](../06-future-proposals/OWNER_MATCHING_ACCURACY_PLAN_2026-11-26.md), Phases 1 to 6.

Use local test data only (see [demo accounts](DEMO_RESIDENT_CREDENTIALS.md)). Sign in as the Subdivision Leader. Write the result and the case reference next to each step.

## Before you start

1. Start the backend and the website as in `how_to_run.md`.
2. Note three cases: a stray or injured animal **with** a colour, a found animal, and an animal complaint. Make or find one more report with **no** colour and no breed.

## A. Possible Pet Owners (Cases → open the stray case → Overview tab)

- [ ] The section loads with no error.
- [ ] Every listed pet is the same kind of animal as the report.
- [ ] Every listed pet shares a colour or a near shade (for example tan and brown), or is labelled **Direct link** or **Breed match only**.
- [ ] Each card has a group badge (Direct link, Colour and breed match, Colour match nearby, Possible colour match, Breed match only).
- [ ] Each card and **View details** show **Matched / Partly matches / Differs / Not compared** lines that agree with the report, laid out like Related Report Review, with no percentages or score bars.
- [ ] There is no **Show lower-scoring candidates** button.
- [ ] The cards show **no phone or email**.
- [ ] No card or **View details** shows a **Visual similarity** row or mentions an AI photo comparison, including for a pet that had one before.
- [ ] **View details** on one owner shows the phone and email after a moment.
- [ ] From View details, **Message owner** shows the owner's phone and email under Recipient.
- [ ] If the case's ownership is confirmed, **Send warning** shows the owner's phone and email.

## B. Report with no colour and no breed

- [ ] Possible Pet Owners shows "No registered pet fits this report. Add the colour or breed to search again."
- [ ] A report of the same animal filed **with** a colour lists matching pets.

## C. Found animal (Cases → open the found animal)

- [ ] Possible Pet Owners appears on the found-animal page and follows A.

## D. Lost pet (Cases → open a lost-pet case)

- [ ] No Possible Pet Owners section appears.
- [ ] The Warnings section does not offer another resident as the default owner.

## E. Who is responsible? (Complaints → open a complaint → Who is responsible?)

- [ ] "Registered pets that fit the description" lists only the same kind of animal, with a shared or near colour or the same breed.
- [ ] Each pet lead lists its reasons, including any difference and "about N m away" when the owner's location is known.
- [ ] Neighbours on the same street are listed first.
- [ ] With no matching pet, the dialog says "No registered pet fits this report's description."
- [ ] A suggested owner with one common surname shows at most 5 "partial name" leads.

## Known gap

The Leader app has no button to add a registered pet to a case by hand (the old Manual Matching screens were retired; only their server routes remain). No Leader action to change a report's animal colour or breed was found either. So if a report's colour or breed is wrong, the real pet may not be listed. Note any case where this happens.
