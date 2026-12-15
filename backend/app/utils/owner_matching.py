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
_PATTERNS = {fam for _, fam in MS._PATTERN_WORDS} - _NOT_A_COAT


def coat_set(colours: Iterable[str], text: Optional[str] = None, pattern_texts: Iterable[Optional[str]] = ()) -> Tuple[str, ...]:
    """Colour families and coat patterns, in the order named (the first is the main one). pattern_texts give patterns only."""
    # "red collar" is the collar's colour, not the coat's
    clean = lambda t: re.sub(rf"\b[^\W\d_]+\s+{_ACCESSORIES}\b", " ", to_english(t).lower())
    tags = [clean(str(c)) for c in colours or () if c]
    fams, patterns = MS.coat_of(tags, clean(text) if text else None, [clean(t) for t in pattern_texts if t])
    return tuple(dict.fromkeys([*fams, *sorted(patterns - _NOT_A_COAT)]))


def report_coat(report: Any) -> Tuple[str, ...]:
    """The colour fields first; the description only when they are empty. A pattern in the breed field ("Tabby, Puspin") counts."""
    tags = report.animal_colors if isinstance(report.animal_colors, list) else []
    base = coat_set(tags, report.animal_color) or coat_set(colours_next_to_animal(report.description))
    return tuple(dict.fromkeys([*base, *coat_set([], None, [getattr(report, "animal_breed", None)])]))


def pet_coat(pet: Any) -> Tuple[Tuple[str, ...], Optional[str]]:
    """(all coat words, main colour or None). The main colour is known only from primary_color. Markings add patterns only."""
    tags = pet.colors if isinstance(pet.colors, list) else []
    every = coat_set([pet.primary_color, *tags, pet.secondary_color, pet.tertiary_color, pet.color_markings], None,
                     [getattr(pet, "distinctive_markings", None)])
    main = coat_set([pet.primary_color])
    return every, (main[0] if main else None)


def colour_level(report: Iterable[str], pet: Iterable[str], main: Optional[str] = None) -> str:
    """full | partial | weak | conflict | unknown."""
    r, p = set(report), set(pet)
    if not r or not p:
        return "unknown"
    shared = r & p
    # Only a pattern on one side and no pattern on the other ("tabby" against "orange"): nothing to compare
    if not shared and ((r <= _PATTERNS and not p & _PATTERNS) or (p <= _PATTERNS and not r & _PATTERNS)):
        return "unknown"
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
                  "german sheperd": "german shepherd", "yorkie": "yorkshire terrier", "dalmation": "dalmatian",
                  # purebreds that Possible Pet Owners already knew (services/owner_verification._EXTENDED_BREED_ALIASES)
                  **{b: b for b in ("scottish fold", "american shorthair", "russian blue", "himalayan", "ragdoll", "bengal",
                                    "french bulldog", "jack russell terrier", "schnauzer", "miniature pinscher", "cocker spaniel",
                                    "dalmatian", "doberman", "border collie", "yorkshire terrier", "bichon frise", "samoyed",
                                    "shiba inu", "akita", "corgi", "chow chow")},
                  "frenchie": "french bulldog", "jack russell": "jack russell terrier", "miniature schnauzer": "schnauzer",
                  "minpin": "miniature pinscher", "welsh corgi": "corgi", "pembroke welsh corgi": "corgi"}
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
    # (kind, text) for the Leader's screen: kind is matched | partial | differs | not_compared (same as Related Report Review)
    lines: Tuple[Tuple[str, str], ...] = ()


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
    # Only between RECOGNISED breeds: unrecognised text ("Taong ibon") is not known to be a purebred
    known = set(MS._ALIAS_TO_BREED.values()) | set(_EXTRA_ALIASES.values())
    native_clash = (breed == "differs" and bool({report.breed[0], pet.breed[0]} & _NATIVE) and not (report.breed[1] or pet.breed[1])
                    and {report.breed[0], pet.breed[0]} <= known)
    if not strong and not (same_species and colour != "conflict" and linked and not native_clash):
        return Result(False, colour=colour, breed=breed, distance_m=distance)

    matched, differs = [], []
    if colour == "full":
        matched.append(f"Colour: {', '.join(report.coat)}")
    elif colour in ("partial", "weak"):
        kind = "Partial colour match" if set(report.coat) & set(pet.coat) else "Similar shade"
        differs.append(f"{kind}: reported {', '.join(report.coat)}; pet is {', '.join(pet.coat)}")
    elif colour == "conflict":
        differs.append(f"Colour differs: reported {', '.join(report.coat)}; pet is {', '.join(pet.coat)}")
    if breed == "same":
        matched.append(f"Breed: {report.breed[0].title()}")
    elif breed == "similar":
        differs.append("Similar breed")
    elif breed == "differs":
        differs.append(f"Breed differs: reported {report.breed[0].title()}; pet is {pet.breed[0].title()}")
    if {report.size, pet.size} == {"small", "large"}:
        differs.append("Size differs")
    if distance is not None and distance <= SAME_AREA_METERS:
        matched.append(f"About {distance} m from the pin")

    nearby = distance is not None and distance <= NEAR_METERS
    lines = _plain_lines(report, pet, colour, breed, distance)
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
    return Result(True, group, colour, breed, distance, tuple(matched), tuple(differs), lines)


LINE_ORDER = {"matched": 0, "partial": 1, "differs": 2, "not_compared": 3}


def _plain_lines(report: Facts, pet: Facts, colour: str, breed: str, distance: Optional[int]) -> Tuple[Tuple[str, str], ...]:
    """One plain line per detail, in the words the Leader reads. No scores."""
    out: List[Tuple[str, str]] = []
    rc, pc = list(report.coat), list(pet.coat)
    shared = [c for c in rc if c in pc]
    if colour == "full":
        out.append(("matched", "Same colour: " + ", ".join(rc)))
    elif colour == "partial" and shared:
        only = [c for c in rc if c not in pc] + [c for c in pc if c not in rc]
        out.append(("partial", "Colour: both say " + ", ".join(shared) + ("; only one says " + ", ".join(only) if only else "")))
    elif colour in ("partial", "weak"):
        out.append(("partial", f"Similar shade: report says {', '.join(rc)}; pet is {', '.join(pc)}"))
    elif colour == "conflict":
        out.append(("differs", f"Colour: report says {', '.join(rc)}; pet is {', '.join(pc)}"))
    elif not rc:
        out.append(("not_compared", "Colour: not given in the report"))
    elif not pc:
        out.append(("not_compared", "Colour: not recorded for this pet"))
    else:
        out.append(("not_compared", "Colour: only a coat pattern is given on one side"))

    (rb, r_mix), (pb, p_mix) = report.breed, pet.breed
    if breed == "same":
        out.append(("matched", f"Same breed: {rb.title()}"))
    elif breed == "similar":
        text = f"Breed: both {rb.title()}, but one is a mix" if rb == pb else f"Similar breed: {rb.title()} and {pb.title()}"
        out.append(("partial", text))
    elif breed == "differs":
        out.append(("differs", f"Breed: report says {rb.title()}; pet is {pb.title()}"))
    elif not rb:
        out.append(("not_compared", "Breed: not given in the report"))
    else:
        out.append(("not_compared", "Breed: not recorded for this pet"))

    if {report.size, pet.size} == {"small", "large"}:
        out.append(("differs", f"Size: report says {report.size}; pet is {pet.size}"))

    if distance is None:
        out.append(("not_compared", "Location: no map pin on the report or the owner's home"))
    elif distance <= NEAR_METERS:
        out.append(("matched", f"Owner lives about {distance} m from the pin"))
    elif distance <= SAME_AREA_METERS:
        out.append(("partial", f"Owner lives about {distance} m from the pin"))
    else:
        out.append(("differs", f"Owner lives about {distance} m from the pin"))
    return tuple(sorted(out, key=lambda x: LINE_ORDER[x[0]]))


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
