# Owner Matching Accuracy Plan: Possible Pet Owners and Who Is Responsible

> **Status:** Current (built 2026-11-26; the browser checklist has not been run yet)
> **Date:** 2026-11-26
> **Checked against:** branch `checking`, commit `e0552a3`. Code was read, and the matching rules were tested offline with made-up data. The screens were not tested in a browser.

## 1. Goal

Both lists must show only pets and people that are **related to what the report says**, never random registry entries. **No AI** is used for these improvements.

| Screen | Where | Code |
| :--- | :--- | :--- |
| **Possible Pet Owners** | Case Overview tab and found-animal page | `backend/app/services/owner_verification.py` |
| **Who is responsible?** | Animal complaint dialog | `backend/app/services/complaints.py` (`leads`), `backend/app/utils/complaint_rules.py` |

Both stay **leads only**. The Leader checks them and decides.

## 2. Problems found

### 2.1 Crash on some breeds

`_extract_breeds` calls `MS._COLOUR_FAMILIES`, which does not exist (`owner_verification.py`, line 405).

- **Crashed in testing:** Mixed, Mixed breed, Mix, Shitzu, Shih-Tzu, Pitbull, German Sheperd, Terrier, Retriever, Native, Yorkie, Dalmation, Other.
- **Effect (from the code):** one candidate pet or report with such a breed stops the whole Possible Pet Owners request.
- **Local data on 2026-11-26:** no registered pet triggers it. One report does (breed "Taong ibon").

### 2.2 Unrelated pets are listed (Possible Pet Owners)

- Every registered pet of the reported species in the subdivision is a candidate, whether or not anything else matches. The screen only hides scores below 70 behind **Show lower-scoring candidates**.
- When the report's animal type is not Dog or Cat (for example Unknown), the species filter is skipped.
- Phone and email are sent for every candidate, although the system document says this section adds none.

### 2.3 Wrong matches from words

| Report | Pet record | Shown as matched |
| :--- | :--- | :--- |
| "wandering near the gate" | "barks during the night" | Tail ring markings |
| "wound on its belly" | "spot on the belly" | Collar bell |
| "not friendly, tried to bite" | Friendly | Friendly temperament |
| "no collar" | "wears a blue collar" | Collar |
| "bushy tail" | Shy | Shy temperament |
| "slept beside a black car" | any | Animal colour black |

### 2.4 Related pets are missed

| Problem | Tested example | Screen |
| :--- | :--- | :--- |
| Filipino colours not read | *itim*, *puti* | Both |
| Same colour, different word | gold and golden | Who is responsible |
| A breed difference removes the pet | Askal / Aspin, Husky mix / Siberian Husky, Mixed / Aspin, Puspin / Domestic Shorthair, American Bully / Pit Bull | Who is responsible |
| Local breed names not read from the description | *askal*, *asong pinoy* | Who is responsible |
| Names with ñ | "Juan Peña" is read as "juan" | Who is responsible |
| Short addresses | "B3 L5" is ignored | Who is responsible |
| Two-word streets | "San Jose St" and "Don Jose St" both read as "jose" | Who is responsible |

### 2.5 Weak ranking and labels

- "Who is responsible?" does not use the map pin for registered pets, only the street name.
- Breed ranks above the same street, which is weak for common Aspin and Puspin.
- A pet is only looked up when the report has a colour or a breed.
- One shared name (for example "Cruz") can list many residents, with no limit.
- Lost status and QR tag scans are used in one screen only.
- Standard Poodle is shown as "Toy Poodle", and American Bully as "Pit Bull".
- The two screens use different colour, breed and street rules.

## 3. Rules for what may be shown

These are proposed rules. One shared module applies them to both screens.

### 3.1 Report information used

| Report | Compared with |
| :--- | :--- |
| Animal type | Pet type |
| Breed | Pet breed |
| Colours | Pet colours and markings |
| Estimated size | Pet size |
| Description and condition | Distinctive markings and notes |
| Map pin and landmark | Registered location and owner address |
| Suspected owner name, address and details (complaints) | Resident and household records |

Report values suggested at filing and confirmed by the user count as report information. Blank, "Unknown" and "Not sure" values match nothing and exclude nothing.

### 3.2 Gate 1: required for every pet

- Same species as the report (Dog or Cat).
- Registered to a resident of the report's subdivision.
- Not deceased and not merged.

If the report's animal type is unknown, list no lookalikes and ask for the type.

### 3.3 Gate 2: at least one real link

| Link | Enough to list the pet? |
| :--- | :--- |
| Pet already linked to the report, added by staff, or already contacted | Yes, always |
| QR tag "found" message near the report time (same species) | Yes, shown first |
| At least one same colour, or a near shade such as tan and brown | Yes |
| Same specific breed, when one side has no colour | Yes |
| Aspin or Puspin breed only | **No**, a colour must also match |
| Lost status only | **No** |
| Nearby location only | **No** |
| General words such as "friendly" | **No** |

### 3.4 Conflicts and colour levels

| Conflict | Result |
| :--- | :--- |
| Both have colours, none the same or near | Hide |
| One side is Aspin or Puspin, the other a purebred, neither marked as a mix | Hide |
| Two different purebreds, colour fits | Show lower, "Breed differs" |
| Similar breeds (American Bully and Pit Bull, Husky mix and Siberian Husky) | Show, "Similar breed" |
| Small against Large | Show lower, "Size differs" |

A conflict never hides a pet that is linked, staff-added or contacted. A QR tag scan overrides colour and breed, never species.

| Report | Pet | Colour level |
| :--- | :--- | :--- |
| White | White | Full |
| Black and white | Black and white | Full |
| White | Mainly white, with black | Partial |
| White | Black and white, main colour blank | Partial |
| Black and white | White | Partial |
| White | Mainly black, with white | Weak |
| Tan | Brown | Weak |
| White | Black | Conflict, hidden |

The main colour is the pet profile's **primary colour**. A partial or weak match is shown with the difference, for example "Partial colour match: reported white; pet is black, white".

### 3.5 Ranking

| Group | Meaning | Card label |
| :--- | :--- | :--- |
| 1 | Linked, staff-added, contacted or QR tag found message | Direct link |
| 2 | Full colour and same breed | Colour and breed match |
| 3 | Full or partial colour within 150 m, no breed or size difference | Colour match, nearby |
| 4 | Any other colour link | Possible colour match |
| 5 | Specific breed only | Breed match only |

Inside a group: no breed difference first, then closer colour, nearer distance, Lost pets, name. A pet up to 450 m shows its distance. Test both limits against real subdivision data.

### 3.6 What each card shows

- **Matched:** the exact report facts that fit, for example "Colour: black, white" and "About 80 m from the pin".
- **Differs:** anything that does not fit.
- No match without a stated reason.

### 3.7 Nothing related found

Show: "No registered pet fits this report. Add the colour or breed to search again." Do not fill the list with other pets.

### 3.8 Name and address leads (Who is responsible)

| Complainant wrote | List a person when |
| :--- | :--- |
| Block and Lot | The address has the same Block and Lot |
| Two or more name words | At least two match |
| One name word, same Block and Lot | It counts as a name match |
| One name word only | It matches; at most 5, labelled "Partial name" |

Earlier complaints at the same place stay as they are.

## 4. Reading the report text

- Match **whole words** only.
- Ignore a feature that follows *no*, *not*, *without*, *walang*, *wala* or *hindi* within two words.
- Use the colour fields first. Read the description only when they are empty, and only colours that touch an animal word.
- Ignore the colour of an accessory ("red collar").
- Filipino colours: *itim*, *maitim* (black); *puti*, *puting*, *maputi* (white); *kayumanggi* (brown); *abo*, *abuhin* (gray); *dilaw* (golden). Have a team member confirm the list.
- Gold and golden, and gray and grey, are the same.
- Reuse the breed and colour lists in `match_scoring.py`. Keep unknown breed text as typed.
- Read ñ in names, short addresses such as "B3 L5", and complete street names.

## 5. Privacy

- The list shows the owner's name, address and the pet.
- Phone and email appear only when the Leader opens that owner.
- Only pets inside the Leader's data scope are shown, as now.

## 6. Examples to become tests

| Report | Registered pet | Expected |
| :--- | :--- | :--- |
| Black Aspin dog | Black Aspin nearby | Shown, group 2 |
| Black Aspin dog | Brown Aspin | Hidden |
| *Itim* na *askal* | Black Aspin | Shown, full colour |
| Golden dog | Gold dog | Shown |
| White dog | White and black, mainly white | Shown, partial |
| White dog | Black and white, mainly black | Shown, weak, ranked last |
| White Husky mix | White Siberian Husky | Shown, similar breed |
| Brown Mixed dog | Brown Shih Tzu | Shown, report breed unknown |
| Black and brown Aspin | Black and brown German Shepherd | Hidden |
| White Shih Tzu | White Maltese | Shown, "Breed differs" |
| Dog, no colour, no breed | Any unlinked dog | Hidden, with the message in 3.7 |
| Dog, "no collar" | Dog with collar | Collar not counted |
| Dog near a black car, no colour field | Black dog | Car colour not counted |
| Breed "Taong ibon" | Any dog | No error |
| Cat | Dog of the same colour | Hidden |
| Suspected owner "Cruz" | Many residents named Cruz | At most 5, partial name |

## 7. Files to change

| File | Change | Phase |
| :--- | :--- | :--- |
| `backend/app/services/owner_verification.py` | Crash fix, whole words, shared rules, privacy | 1, 3, 6 |
| `backend/app/utils/owner_matching.py` | New shared rules | 2 |
| `backend/tests/test_owner_matching.py` | New tests | 2 |
| `backend/app/services/complaints.py` | Shared rules for both lead types | 4 |
| `backend/app/routes/owner_verification.py` | Contact details endpoint | 6 |
| `frontend/src/admin/live/api.ts` | New fields and call | 5, 6 |
| `frontend/src/admin/pages/case/PossibleOwnersBlock.tsx` | Groups, reasons, empty message, contacts | 5, 6 |
| `frontend/src/admin/pages/complaints/ComplaintDialogs.tsx` | Empty message | 5 |
| `docs/01-system/POSSIBLE_OWNER_VERIFICATION.md`, `COMPLAINT_MANAGEMENT.md` | New behaviour | 7 |

No database migration and no new package.

**Do not change** `report_colors`, `colors_compatible`, `breeds_compatible` or `street_of` in `complaint_rules.py`. Same-occurrence checking uses them. Do not edit the lists in `match_scoring.py`; lost and found matching uses them.

## 8. Coding guide

Do one phase per commit. Line numbers refer to commit `e0552a3`; search for the quoted code if they moved.

### Before you start

1. Commit or set aside any pending files, then create a branch: `git switch -c owner-matching`.
2. Tell teammates who work on these two screens.
3. Run the current tests from the `backend` folder and note what already fails:

```bash
../.venv/Scripts/python.exe tests/test_possible_owners_ranking.py
../.venv/Scripts/python.exe tests/test_complaint_leads_matching.py
../.venv/Scripts/python.exe tests/test_owner_verification.py
../.venv/Scripts/python.exe tests/test_complaint_management.py
```

These set up their own temporary databases. Check that again if a test file has changed.

### Phase 1: Stop the breed crash

In `owner_verification.py`, function `_extract_breeds` (line 405), replace:

```python
colour_words = set(MS._COLOUR_FAMILIES.keys()) | set(_COAT_PATTERNS.keys()) | {"mix", "mixed", "cross", "breed", "unknown", "none", "n/a"}
```

with:

```python
colour_words = set(_TRUE_COLOUR_FAMILIES) | set(_COAT_PATTERNS) | {"mix", "mixed", "cross", "breed", "unknown", "none", "n/a"}
```

- [x] Add a test that calls `_extract_breeds` with every value in 2.1 (done 2026-11-26)
- [x] Run `test_possible_owners_ranking.py` (passes)
- [ ] Open a stray case and confirm the section loads

**Done when:** no breed text can stop the list. This phase can be merged alone.

### Phase 2: Shared rules and tests

Create `backend/app/utils/owner_matching.py`. Added to the project on 2026-11-26. The code below is the Phase 2 version; Phase 3 changed the file (see the Phase 3 notes), so the file itself is now the reference.

```python
"""
Shared rules for "which registered pets are related to this report" (Possible Pet Owners and Who is responsible). No AI.
Pure functions: no database, no network. A result is a LEAD for the Leader, never a finding.
"""
import re
from dataclasses import dataclass
from typing import Any, Iterable, List, Optional, Tuple

from app.utils import match_scoring as MS

NEAR_METERS = 150
SAME_AREA_METERS = 450

# ------------------------------------------------------------------------------------------------------------ words
_NEGATORS = {"no", "not", "without", "walang", "wala", "hindi"}
# Filipino colour words -> English. A team member should confirm the list.
_FILIPINO = {"itim": "black", "maitim": "black", "puti": "white", "puting": "white", "maputi": "white", "kayumanggi": "brown",
             "abo": "grey", "abuhin": "grey", "dilaw": "golden"}
_ANIMAL_WORDS = {"dog", "puppy", "cat", "kitten", "aso", "tuta", "pusa", "kuting", "askal", "aspin", "puspin"}
_COLOUR_WORDS = {w for w, _ in MS._COLOR_WORDS if " " not in w} | {"brindle", "spotted", "calico", "tabby", "tricolor"}
_LINK_WORDS = {"and", "at", "na", "ng", "is", "are", "color", "colour", "kulay", "with", "light", "dark",
               "small", "medium", "big", "large", "tiny", "maliit", "malaki"}
_NOT_A_COAT = {"markings", "solid"}
_ACCESSORIES = r"(?:collar|leash|harness|ribbon|bell|tag|shirt|kwelyo|tali)"


def has_feature(text: Optional[str], phrase: str) -> bool:
    """The phrase as WHOLE words, not preceded (two words, same clause) by a "no"/"not" word."""
    low = (text or "").lower()
    for m in re.finditer(rf"\b{re.escape(phrase)}s?\b", low):
        clause = re.split(r"[.,;:!?]", low[:m.start()])[-1]
        if not set(re.findall(r"[^\W\d_]+", clause)[-2:]) & _NEGATORS:
            return True
    return False


def to_english(text: Optional[str]) -> str:
    return re.sub(r"[^\W\d_]+", lambda m: _FILIPINO.get(m.group(0).lower(), m.group(0)), text or "")


def colours_next_to_animal(text: Optional[str]) -> List[str]:
    """Colour words that touch an animal word ("black and white dog", "aso na itim"). "dog near a black car" gives nothing."""
    found: List[str] = []
    for clause in re.split(r"[.,;:!?]", to_english(text).lower()):
        words = re.findall(r"[^\W\d_]+", clause)
        for i, word in enumerate(words):
            if word not in _ANIMAL_WORDS:
                continue
            for step in (-1, 1):
                j = i + step
                while 0 <= j < len(words) and (words[j] in _COLOUR_WORDS or words[j] in _LINK_WORDS):
                    if words[j] in _COLOUR_WORDS:
                        found.append(words[j])
                    j += step
    return found


# ------------------------------------------------------------------------------------------------------------ coat
def coat_set(colours: Iterable[str], text: Optional[str] = None) -> Tuple[str, ...]:
    """Colour families and coat patterns, in the order named (the first is the main one)."""
    # "red collar" is the collar's colour, not the coat's
    clean = lambda t: re.sub(rf"\b[^\W\d_]+\s+{_ACCESSORIES}\b", " ", to_english(t).lower())
    tags = [clean(str(c)) for c in colours or () if c]
    fams, patterns = MS.coat_of(tags, clean(text) if text else None)
    return tuple(dict.fromkeys([*fams, *sorted(patterns - _NOT_A_COAT)]))


def report_coat(report: Any) -> Tuple[str, ...]:
    """The colour fields first; the description only when they are empty."""
    tags = report.animal_colors if isinstance(report.animal_colors, list) else []
    return coat_set(tags, report.animal_color) or coat_set(colours_next_to_animal(report.description))


def pet_coat(pet: Any) -> Tuple[Tuple[str, ...], Optional[str]]:
    """(all coat words, main colour or None). The main colour is known only from primary_color."""
    tags = pet.colors if isinstance(pet.colors, list) else []
    every = coat_set([pet.primary_color, *tags, pet.secondary_color, pet.tertiary_color, pet.color_markings])
    main = coat_set([pet.primary_color])
    return every, (main[0] if main else None)


def colour_level(report: Iterable[str], pet: Iterable[str], main: Optional[str] = None) -> str:
    """full | partial | weak | conflict | unknown."""
    r, p = set(report), set(pet)
    if not r or not p:
        return "unknown"
    shared = r & p
    if not shared:
        near = any(frozenset((a, b)) in MS._NEAR_COLORS for a in r for b in p)
        return "weak" if near else "conflict"
    if r == p:
        return "full"
    if main and main not in r:
        return "weak"
    return "partial"


# ------------------------------------------------------------------------------------------------------------ breed
_EXTRA_ALIASES = {"pitbull": "pit bull", "pit bull": "pit bull", "american bully": "american bully",
                  "german sheperd": "german shepherd", "yorkie": "yorkshire terrier", "dalmation": "dalmatian"}
_SIMILAR_BREEDS = {frozenset({"american bully", "pit bull"})}
_NATIVE = {"aspin", "puspin"}
_MIX = r"\b(?:mix|mixed|crossbreed|cross|breed)\b"


def canonical_breed(raw: Optional[str]) -> Tuple[Optional[str], bool]:
    """(breed or None when unknown, is it a mix). Text that is not on the list is kept as typed: never an error."""
    text = re.sub(r"\([^)]*\)", " ", (raw or "").lower()).replace("-", " ")
    fallback, mix = None, False
    for part in re.split(r"[,/|;]+", text):
        part = " ".join(part.split())
        if part in MS._UNKNOWN_BREED:
            continue
        mix = mix or bool(re.search(_MIX, part))
        name = part if part in _EXTRA_ALIASES else " ".join(re.sub(_MIX, " ", part).split())
        if not name:
            continue
        found = _EXTRA_ALIASES.get(name) or MS._ALIAS_TO_BREED.get(name)
        if found == "mixed":
            mix = True
        elif found:
            return found, mix
        elif name not in _COLOUR_WORDS:
            fallback = fallback or name
    return fallback, mix


def breed_in_text(text: Optional[str]) -> Optional[str]:
    """A known breed or local name written in free text ("askal", "asong pinoy", "shitzu")."""
    names = {**MS._ALIAS_TO_BREED, **_EXTRA_ALIASES}
    for alias in sorted(names, key=len, reverse=True):
        if names[alias] != "mixed" and alias not in ("golden", "lab", "pom", "cross") and has_feature(text, alias):
            return names[alias]
    return None


def breed_level(report: Tuple[Optional[str], bool], pet: Tuple[Optional[str], bool]) -> str:
    """same | similar | differs | unknown."""
    (a, a_mix), (b, b_mix) = report, pet
    if not a or not b:
        return "unknown"
    if a == b:
        return "similar" if a_mix != b_mix else "same"
    return "similar" if frozenset((a, b)) in _SIMILAR_BREEDS else "differs"


# ------------------------------------------------------------------------------------------------- names and places
def name_tokens(text: Optional[str], honorifics: re.Pattern) -> List[str]:
    cleaned = honorifics.sub(" ", re.sub(r"\(.*?\)", " ", text or ""))
    return [t for t in re.findall(r"[^\W\d_](?:[^\W\d_]|[\-'])+", cleaned.lower()) if len(t) >= 3]


_BLOCK_LOT = re.compile(r"\b(?:block|blk|b)\.?\s*(\d+)\s*,?\s*(?:lot|lt|l)\.?\s*(\d+)\b", re.I)


def block_lot(text: Optional[str]) -> Optional[str]:
    m = _BLOCK_LOT.search(text or "")
    return f"Block {int(m.group(1))} Lot {int(m.group(2))}" if m else None


# ------------------------------------------------------------------------------------------------------------ gate
@dataclass(frozen=True)
class Facts:
    species: str                                   # "dog" | "cat" | anything else
    coat: Tuple[str, ...] = ()
    main_colour: Optional[str] = None
    breed: Tuple[Optional[str], bool] = (None, False)
    size: Optional[str] = None                     # "small" | "medium" | "large"
    point: Optional[Tuple[float, float]] = None


@dataclass(frozen=True)
class Result:
    show: bool
    group: int = 9                                 # 1 strongest ... 5 weakest
    colour: str = "unknown"
    breed: str = "unknown"
    distance_m: Optional[int] = None
    matched: Tuple[str, ...] = ()
    differs: Tuple[str, ...] = ()


_COLOUR_RANK = {"full": 0, "partial": 1, "weak": 2, "unknown": 3, "conflict": 4}


def compare(report: Facts, pet: Facts, *, pinned: bool = False, tag_found: bool = False) -> Result:
    """pinned: linked to the report, added by staff or already contacted. tag_found: its QR tag sent a "found" message."""
    colour = colour_level(report.coat, pet.coat, pet.main_colour)
    breed = breed_level(report.breed, pet.breed)
    distance = None
    if report.point and pet.point:
        distance = int(round(MS.haversine_m(*report.point, *pet.point)))
    same_species = report.species in ("dog", "cat") and report.species == pet.species
    strong = pinned or (tag_found and same_species)
    specific = breed == "same" and report.breed[0] not in _NATIVE
    linked = colour in ("full", "partial", "weak") or (specific and colour == "unknown")
    # A purebred is not "an Aspin" (and the other way round); a mix may look like either, so a mix is never hidden for its breed
    native_clash = (breed == "differs" and bool({report.breed[0], pet.breed[0]} & _NATIVE) and not (report.breed[1] or pet.breed[1]))
    if not strong and not (same_species and colour != "conflict" and linked and not native_clash):
        return Result(False, colour=colour, breed=breed, distance_m=distance)

    matched, differs = [], []
    if colour == "full":
        matched.append(f"Colour: {', '.join(report.coat)}")
    elif colour in ("partial", "weak"):
        differs.append(f"Partial colour match: reported {', '.join(report.coat)}; pet is {', '.join(pet.coat)}")
    elif colour == "conflict":
        differs.append(f"Colour differs: reported {', '.join(report.coat)}; pet is {', '.join(pet.coat)}")
    if breed == "same":
        matched.append(f"Breed: {report.breed[0]}")
    elif breed == "similar":
        differs.append("Similar breed")
    elif breed == "differs":
        differs.append(f"Breed differs: reported {report.breed[0]}; pet is {pet.breed[0]}")
    if {report.size, pet.size} == {"small", "large"}:
        differs.append("Size differs")
    if distance is not None and distance <= SAME_AREA_METERS:
        matched.append(f"About {distance} m from the pin")

    nearby = distance is not None and distance <= NEAR_METERS
    if strong:
        group = 1
    elif colour == "full" and breed == "same":
        group = 2
    elif colour in ("full", "partial") and nearby and breed != "differs" and not {report.size, pet.size} == {"small", "large"}:
        group = 3
    elif colour in ("full", "partial", "weak"):
        group = 4
    else:
        group = 5
    return Result(True, group, colour, breed, distance, tuple(matched), tuple(differs))


def sort_key(result: Result, lost: bool = False, name: str = "") -> tuple:
    """Group, then no breed difference, colour closeness, distance, lost pets first, name."""
    return (result.group, result.breed == "differs", _COLOUR_RANK[result.colour],
            result.distance_m if result.distance_m is not None else 10 ** 9, not lost, name.lower())


# ------------------------------------------------------------------------------------------------- reading records
_STREET_SUFFIX = r"(?:street|st|avenue|ave|road|rd|drive|dr|lane|ln|extension|ext)"
_GENERIC_PLACE_WORDS = {"block", "blk", "lot", "phase", "purok", "sitio", "the", "corner", "near", "main"}


def street_name(address: Optional[str]) -> Optional[str]:
    """The complete street name without its suffix: "Blk 2, San Jose St." -> "san jose"."""
    low = re.sub(r"[^\w\s.-]+", " ", (address or "").lower())
    m = re.search(rf"((?:[^\W\d_][\w-]*\s+){{0,2}}[^\W\d_][\w-]*)\s+{_STREET_SUFFIX}\b\.?", low)
    if not m:
        return None
    words = m.group(1).split()
    while words and words[0] in _GENERIC_PLACE_WORDS:
        words = words[1:]
    name = " ".join(words)
    return name if len(name) >= 3 else None


def _size(value: Optional[str]) -> Optional[str]:
    return (value or "").strip().lower() or None


def report_facts(report: Any) -> Facts:
    breed = canonical_breed(report.animal_breed)
    if breed == (None, False):                      # no breed field: read a known breed or local name from the text
        breed = canonical_breed(breed_in_text(" ".join(filter(None, [report.animal_color, report.description]))))
    return Facts((report.animal_type or "").strip().lower(), report_coat(report), None, breed, _size(report.estimated_size),
                 MS.valid_point(report.latitude, report.longitude))


def pet_facts(pet: Any, owner: Any = None) -> Facts:
    every, main = pet_coat(pet)
    lat = pet.registered_latitude if pet.registered_latitude is not None else getattr(owner, "latitude", None)
    lng = pet.registered_longitude if pet.registered_longitude is not None else getattr(owner, "longitude", None)
    return Facts((pet.pet_type or "").strip().lower(), every, main, canonical_breed(pet.breed), _size(pet.size_category),
                 MS.valid_point(lat, lng))
```

Create `backend/tests/test_owner_matching.py`:

```python
"""
Owner matching rules (app/utils/owner_matching.py). Offline, made-up data.
Run from the backend folder:  python tests/test_owner_matching.py
"""
import _isolated_db  # noqa: F401  (FIRST: a throwaway SQLite file, never the real database)

from types import SimpleNamespace as NS  # noqa: E402

from app.utils import owner_matching as M  # noqa: E402
from app.utils import complaint_rules as R  # noqa: E402

fails = 0


def check(label, ok, info=""):
    global fails
    fails += 0 if ok else 1
    print("PASS" if ok else "FAIL", label, "" if ok else info)


def rep(species="dog", colours=(), breed=None, text=None, **kw):
    r = NS(animal_colors=list(colours), animal_color=None, description=text)
    return M.Facts(species, M.report_coat(r), None, M.canonical_breed(breed or M.breed_in_text(text)), **kw)


def pet(species="dog", colours=(), breed=None, primary=None, **kw):
    p = NS(colors=list(colours), primary_color=primary, secondary_color=None, tertiary_color=None, color_markings=None)
    every, main = M.pet_coat(p)
    return M.Facts(species, every, main, M.canonical_breed(breed), **kw)


def case(label, r, p, show, **expect):
    out = M.compare(r, p)
    check(label, out.show == show and all(getattr(out, k) == v for k, v in expect.items()), out)


near = dict(point=(14.80000, 121.0))
close = dict(point=(14.80060, 121.0))
case("black aspin / black aspin nearby", rep(colours=["Black"], breed="Aspin", **near), pet(colours=["Black"], breed="Aspin", **close), True, group=2)
case("black aspin / brown aspin", rep(colours=["Black"], breed="Aspin"), pet(colours=["Brown"], breed="Aspin"), False)
case("itim na askal / black aspin", rep(text="May itim na askal sa gate"), pet(colours=["Black"], breed="Aspin"), True, colour="full", breed="same")
case("golden / gold", rep(colours=["Golden"]), pet(colours=["Gold"]), True, colour="full")
case("white husky mix / white husky", rep(colours=["White"], breed="Husky mix"), pet(colours=["White"], breed="Siberian Husky"), True, breed="similar")
case("brown mixed / brown shih tzu", rep(colours=["Brown"], breed="Mixed"), pet(colours=["Brown"], breed="Shih Tzu"), True, breed="unknown")
case("no colour no breed", rep(), pet(colours=["Black"], breed="Aspin"), False)
case("black car", rep(text="A dog slept beside a black car"), pet(colours=["Black"]), False)
case("taong ibon", rep(colours=["Black"], breed="Taong ibon"), pet(colours=["Black"], breed="Mixed Breed"), True)
case("cat vs dog", rep("cat", colours=["Black"]), pet("dog", colours=["Black"]), False)
case("native breed only", rep(breed="Aspin"), pet(breed="Aspin"), False)
case("specific breed only", rep(breed="German Shepherd"), pet(colours=["Black"], breed="German Sheperd"), True, group=5)
case("specific breed, colour conflict", rep(colours=["White"], breed="Shih Tzu"), pet(colours=["Black"], breed="Shitzu"), False)
case("white / white", rep(colours=["White"]), pet(colours=["White"]), True, colour="full")
case("white / mainly white", rep(colours=["White"]), pet(colours=["White", "Black"], primary="White"), True, colour="partial")
case("white / mainly black", rep(colours=["White"]), pet(colours=["Black", "White"], primary="Black"), True, colour="weak")
case("white / primary blank", rep(colours=["White"]), pet(colours=["Black", "White"]), True, colour="partial")
case("black and white / white", rep(colours=["Black", "White"]), pet(colours=["White"]), True, colour="partial")
case("white / black", rep(colours=["White"]), pet(colours=["Black"]), False)
case("tan / brown is a weak match", rep(colours=["Tan"]), pet(colours=["Brown"]), True, colour="weak")
case("brindle tag", rep(colours=["Brindle"], breed="Aspin"), pet(colours=["Brindle", "Black"], breed="Aspin"), True, colour="partial")
case("aspin report / german shepherd, same colours", rep(colours=["Black", "Brown"], breed="Aspin"), pet(colours=["Brown", "Black"], breed="German Sheperd"), False)
case("shih tzu report / aspin, same colour", rep(colours=["White"], breed="Shih Tzu"), pet(colours=["White"], breed="Askal"), False)
case("shih tzu report / maltese, same colour", rep(colours=["White"], breed="Shih Tzu"), pet(colours=["White"], breed="Maltese"), True, breed="differs", group=4)
case("aspin report / husky mix, same colour", rep(colours=["White"], breed="Aspin"), pet(colours=["White"], breed="Husky mix"), True, breed="differs")
check("pinned is always shown", M.compare(rep(colours=["White"]), pet(colours=["Black"]), pinned=True).group == 1)
check("tag found is shown despite colour", M.compare(rep(colours=["White"]), pet(colours=["Black"]), tag_found=True).show)
check("tag found never crosses species", not M.compare(rep("cat"), pet("dog"), tag_found=True).show)
check("partial ranks below full", M.sort_key(M.compare(rep(colours=["White"]), pet(colours=["White"]))) < M.sort_key(M.compare(rep(colours=["White"]), pet(colours=["White", "Black"], primary="White"))))
for text, word, want in [("wandering near the gate", "ring", False), ("wound on its belly", "bell", False), ("not friendly", "friendly", False),
                         ("no collar", "collar", False), ("bushy tail", "shy", False), ("no tail, collar on neck", "collar", True),
                         ("walang collar", "collar", False), ("very friendly dog", "friendly", True)]:
    check(f"word '{word}' in '{text}'", M.has_feature(text, word) == want)
for value in ["Mixed", "Mixed breed", "Mix", "Shitzu", "Shih-Tzu", "Pitbull", "German Sheperd", "Terrier", "Retriever", "Native", "Yorkie",
              "Dalmation", "Other", "Taong ibon", "Tabby, Puspin (Pusang Pinoy)", None]:
    try:
        M.canonical_breed(value)
        check(f"breed '{value}' no error", True)
    except Exception as e:
        check(f"breed '{value}'", False, e)
check("tabby puspin", M.canonical_breed("Tabby, Puspin (Pusang Pinoy)")[0] == "puspin", M.canonical_breed("Tabby, Puspin (Pusang Pinoy)"))
check("askal = aspin", M.canonical_breed("Askal")[0] == M.canonical_breed("Aspin (Asong Pinoy)")[0] == "aspin")
check("bully / pit bull similar", M.breed_level(M.canonical_breed("American Bully"), M.canonical_breed("Pit Bull")) == "similar")
check("askal read from text", M.breed_in_text("May askal na brown") == "aspin")
check("enye name", M.name_tokens("Juan Peña", R._HONORIFIC) == ["juan", "peña"], M.name_tokens("Juan Peña", R._HONORIFIC))
check("B3 L5", M.block_lot("B3 L5 Molave St") == "Block 3 Lot 5")
check("Blk 3 Lot 5", M.block_lot("Blk 3 Lot 5") == "Block 3 Lot 5")

r = NS(animal_type="Dog", animal_breed=None, animal_colors=None, animal_color="Black", description="askal near the gate", estimated_size="Small", latitude=14.8, longitude=121.0)
p = NS(pet_type="Dog", breed="Aspin", colors=["Black"], primary_color=None, secondary_color=None, tertiary_color=None, color_markings=None,
       size_category="Small", registered_latitude=None, registered_longitude=None)
o = NS(latitude=14.8004, longitude=121.0)
out = M.compare(M.report_facts(r), M.pet_facts(p, o))
check("records end to end", out.show and out.group == 2 and out.distance_m is not None, out)
for text, want in [("Block 13 Lot 7, Molave Street", "molave"), ("Blk 2, San Jose St.", "san jose"), ("Lot 4 Phase 2 Ilang-Ilang Ave", "ilang-ilang"), ("Block 5 Lot 3", None), ("12 Don Jose St", "don jose")]:
    check(f"street '{text}'", M.street_name(text) == want, M.street_name(text))
check("red collar is not a coat colour", M.coat_set([], "Small, white, red collar") == ("white",), M.coat_set([], "Small, white, red collar"))

assert fails == 0, f"{fails} check(s) failed"
print("ALL OWNER MATCHING CHECKS PASSED")
```

- [x] Create both files (2026-11-26)
- [x] `../.venv/Scripts/python.exe tests/test_owner_matching.py` passes (67 checks)
- [ ] A team member confirms the Filipino words and the similar-breed pairs

**Done when:** the new test passes. No screen changes yet.

### Phase 3: Possible Pet Owners

In `owner_verification.py`, function `possible_owners`:

1. Import `from app.utils import owner_matching as OM`, and set `report_facts = OM.report_facts(report)` before the loop over `pet_ids`.
2. In the loop, after the owner is found, apply the gate:

```python
match = by_pet_match.get(pid)
manual = bool(match and isinstance(match.ai_evidence, dict) and match.ai_evidence.get("engine") == "manual")
signal = signals.get(pid, {})
result = OM.compare(report_facts, OM.pet_facts(pet, owner),
                    pinned=manual or report.pet_id == pid or latest is not None,
                    tag_found=signal.get("tag_found_at") is not None)
if not result.show:
    continue
matching = _apply_signals(_matching(match, report=report, pet=pet, owner=owner), pet, report, signal) or {}
matching.update({"group": result.group, "matched": list(result.matched), "differs": list(result.differs)})
```

3. Use `matching` in the candidate, and add `"_sort": OM.sort_key(result, lost=(pet.status or "").lower() == "lost", name=pet.pet_name or "")`.
4. Replace the long sort key, then remove the helper value:

```python
out.sort(key=lambda c: (order.get(c["status"], 9), c["_sort"]))
for c in out:
    c.pop("_sort")
```

5. Set `is_top_match` to `idx == 1 and cand_item["matching"]["group"] <= 2`.
6. Add `empty_reason` to the answer, only when `out` is empty:

```python
empty_reason = None
if not out:
    known = (report.animal_type or "").strip().lower() in ("dog", "cat")
    empty_reason = ("No registered pet fits this report. Add the colour or breed to search again." if known
                    else "Set the animal type to Dog or Cat to search for registered pets.")
```

7. In `_score_pet_candidate`, fix the words: replace each `any(w in text for w in words)` and `kw in rep_desc_text and kw in pet_desc_text` with `OM.has_feature(...)`. Add `"striped"` to the marking keywords.
8. Move `_street_name`, `_STREET_SUFFIX` and `_GENERIC_PLACE_WORDS` out of this file and keep the old name working: `from app.utils.owner_matching import street_name as _street_name`.

- [x] Gate, ranking and empty message (2026-11-26)
- [x] Whole-word reading
- [x] Update `test_possible_owners_ranking.py`: a "Tabby, Puspin" report now lists the 3 tabby Puspins, not all 22 cats
- [x] Run `test_owner_verification.py`: the same 64 checks pass as before; its 3 older failures are unchanged (see below)

**Built differently from the steps above (2026-11-26):**

- A pet whose match the Leader already confirmed (`CONFIRMED_MATCH`) is also a direct link.
- `owner_matching.py` gained four rules the test data needed:
  - a coat pattern in the report's breed field counts ("Tabby, Puspin");
  - a pet's markings add patterns, never colours ("ginger tabby back");
  - a pattern on one side and only colours on the other is "unknown", not a conflict;
  - the Aspin or Puspin against purebred rule applies only to recognised breeds, so "Taong ibon" hides nothing. More purebreds were added to the list.
- Labels: "Similar shade" when only a near colour fits (tan and brown), and breed names in title case.
- `test_owner_verification.py` already failed before this phase, on 3 checks: the message template's opening words, a lost-pet report listing possible owners, and one status label. These need their own fix.
- Until Phase 5, the screen still hides candidates scoring under 70 behind **Show lower-scoring candidates**, and does not show `empty_reason`.

**Done when:** every listed pet has at least one reason, or is a direct link.

### Phase 4: Who is responsible?

In `complaints.py`, function `leads`.

**Registered pets** (the block starting `registry = []`). Replace the colour, breed and size filters with the shared gate:

```python
facts = OM.report_facts(report)
if not facts.coat:      # the complainant's description of the owner's animal
    facts = replace(facts, coat=OM.coat_set([], " ".join(OM.colours_next_to_animal(report.suspected_owner_details))))
street = OM.street_name(report.landmark)
if facts.species in ("dog", "cat"):
    owners = {u.user_id: u for u in residents}
    for pet in db.query(Pet).filter(Pet.owner_id.in_(list(owners) or [-1])).all():
        owner = owners.get(pet.owner_id) if pet.owner_id is not None else None
        if owner is None or (pet.status or "").lower() in ("deceased", "merged"):
            continue
        if f"pet:{pet.pet_id}" in ruled or excluded(owner.user_id, None):
            continue
        pet_facts = OM.pet_facts(pet, owner)
        result = OM.compare(facts, pet_facts)
        if not result.show:
            continue
        why = [pet.pet_type.lower()]
        if result.breed == "same" and pet.breed:
            why.append(pet.breed.strip())
        why.extend(c for c in facts.coat if c in pet_facts.coat)
        why.extend(result.differs)
        if result.distance_m is not None and result.distance_m <= OM.SAME_AREA_METERS:
            why.append(f"about {result.distance_m} m away")
        same_street = bool(street and OM.street_name(owner.address) == street)
        if same_street:
            why.append(f"owner lives on {street.title()} St.")
        key = OM.sort_key(result, lost=(pet.status or "").lower() == "lost", name=pet.pet_name or "")
        # keep the existing registry.append({...}) fields and set: "_rank": (key[0], not same_street, *key[1:])
```

Add the imports `from dataclasses import replace` and `from app.utils import owner_matching as OM`. Then sort ascending (remove `reverse=True`) and keep the first 6.

**Name leads** (the `suggestion` block):

```python
said = set(OM.name_tokens(report.suspected_owner_name, R._HONORIFIC))
bl = OM.block_lot(report.suspected_owner_address)
# inside the loop over people:
shared = said & set(OM.name_tokens(name, R._HONORIFIC))
same_house = bool(bl and bl == OM.block_lot(address))
why = []
if len(shared) >= 2 or (shared and len(said) == 1 and same_house):
    why.append("name matches")
elif shared and len(said) == 1:
    why.append("partial name")
if same_house:
    why.append(f"lives at {bl}")
# after the loop:
partial = [x for x in suggestion if x["why"] == ["partial name"]]
suggestion = [x for x in suggestion if x["why"] != ["partial name"]] + partial[:5]
```

- [x] Registered pets use the shared gate (2026-11-26)
- [x] Name rules
- [x] Run `test_complaint_leads_matching.py` (passes, 9 new checks) and `test_complaint_management.py` (see below)

**Notes (2026-11-26):**

- When the report has no colour or breed, the complainant's words about the owner's animal (`suspected_owner_details`) are read for both.
- A matching size is still listed as a reason.
- `test_complaint_management.py` already stopped at its first filing before this phase: filing now needs a photo, and the test sends none. Run from a temporary copy that adds a test photo link, it has the same 66 passes before and after this phase. The test itself needs that fix.

**Done when:** both tests pass and both screens agree on which pets are related.

### Phase 5: Screens

1. `api.ts`: add `group?: number; matched?: string[]; differs?: string[]` to `ApiPossibleOwner.matching`, and `empty_reason?: string | null` to `ApiPossibleOwners`.
2. `PossibleOwnersBlock.tsx`:
   - Remove `HIGH_CONFIDENCE_THRESHOLD`, `isHighConfidenceCandidate` and the **Show lower-scoring candidates** toggle.
   - Show the card label from 3.5 instead of the percentage.
   - Show **Matched** and **Differs** lines.
   - Show `empty_reason` when the list is empty.
3. `ComplaintDialogs.tsx`: when there are no leads, say "No registered pet fits this report." The differences already appear with the other reasons.

- [x] `npx tsc -b` and `npm run build` pass (from `frontend`), 2026-11-26

**Notes (2026-11-26):**

- The group labels replace the Strong / Potential / Low badge. The details window still shows the number, labelled "for ranking only".
- On the card, the older "Reasons" line is shown only when there are no Matched or Differs lines.
- The complaint dialog says "No registered pet fits this report's description." when it has no pet leads, even if it has name leads.
- ESLint reports 4 errors in `PossibleOwnersBlock.tsx`, the same 4 as in the committed file; none are new.
- No frontend unit test covers these screens, and they were not opened in a browser.

### Phase 6: Contact details

1. In `possible_owners`, send `phone` and `email` as `None`.
2. Add `GET /owner-verification/reports/{report_id}/owners/{pet_id}/contact` returning `{ phone, email }`. Check access with `L.case_for_staff` and `require_pet_in_scope`, and return 404 unless the pet is in this report's list.
3. In `PossibleOwnersBlock.tsx`, load them when the Leader opens an owner. Search the file for `resident.phone` and `resident.email` and update every use.

- [x] A resident account receives 403 (tested, 2026-11-26)
- [x] A pet outside the Leader's scope receives 404 (tested: a pet not in the list, and an id that does not exist)
- [ ] Call, message and warning dialogs still show the contact details (built; needs a browser check)

**Notes (2026-11-26):** the check reuses `possible_owners`, so a contact is given only for a pet the Leader can see in that list. The screen reads it when any owner dialog opens and keeps it for the visit. The warnings section reads it for its default owner. The card no longer shows phone or email.

### Phase 7: Verify and document

- [x] All five test files pass; type check and build pass (2026-11-26)
- [ ] In the browser, try one stray, one found animal and one complaint, including a report with no colour: use [the checklist](../04-testing/OWNER_MATCHING_TEST_CHECKLIST.md)
- [x] Check that the Leader can still link a pet by hand when the list is empty: **no.** See below
- [x] Update the two system documents, mark this plan's status, and add a change record
- [x] Run the documentation audit (no new problems)

**Notes (2026-11-26):**

- `test_owner_verification.py` had 3 checks that never matched any committed version of the code. Two were stale wording (the message template and the "Pending Admin Review" label) and were updated to the code. The third expected a lost-pet report to have no Possible Pet Owners, as the system document says, but the server listed candidates: the server now answers `applicable: false` for a lost-pet report.
- `test_complaint_management.py` now sends a test photo link, since a resident's report needs a photo. It passes all 67 checks.
- **Manual linking:** the Leader app has no button to add a registered pet to a case by hand (the Manual Matching screens were retired; their server routes remain), and no action to change a report's animal colour or breed was found. A report with a wrong colour can therefore hide the real pet. A follow-up could add a **Search registered pets** button that creates a staff-identified match, which is always listed (group 1). That is a new feature and needs the developer's decision.

### After Phase 7: no AI result on the cards (2026-11-26)

The cards still showed the matcher's stored result, including a **Visual similarity** row from a Gemini photo comparison. The developer chose to remove it from Possible Pet Owners. Every listed pet is now scored from the recorded details only, which replaces "The server may still store it" for the score on this screen. The stored results stay in the database and the rest of the app is unchanged.

## 9. Decisions to confirm

| Question | Recommendation (used in the guide) |
| :--- | :--- |
| Earlier stored AI matches | Show only if they pass the same gates. No new AI is added |
| Report with no colour or breed | List no pets. A **Show pets near the pin** button can be added later, labelled "Location only" |
| Percentage score | Hide it and show the group label. The server may still store it |
| Aspin report, purebred pet | Hide, as the existing complaint test expects |
| Distance limits | 150 m and 450 m, then adjust |

## 10. Limits

- Fixed rules will not understand every sentence, especially long Taglish ones.
- Accuracy depends on complete pet profiles and report details.
- A wrong report colour or breed can hide the real pet. Check the manual linking path in Phase 7.
- The wiring in Phases 3 to 6 is a guide and has not been run. The Phase 2 rules are in the project and tested.
