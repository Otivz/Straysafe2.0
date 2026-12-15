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

# A coat pattern in the report's breed field or the pet's markings counts; a pattern alone is never a colour conflict
tabby = NS(animal_colors=None, animal_color=None, description="friendly cat", animal_breed="Tabby, Puspin (Pusang Pinoy)")
check("pattern from the breed field", M.report_coat(tabby) == ("tabby",), M.report_coat(tabby))
ginger = NS(colors=["Orange", "White"], primary_color="Orange", secondary_color="White", tertiary_color=None, color_markings=None,
            distinctive_markings="Ginger tabby back with white belly and four white paws")
check("pattern from the pet's markings, never its colours", M.pet_coat(ginger)[0] == ("orange", "white", "tabby"), M.pet_coat(ginger))
check("pattern only against colours only is unknown", M.colour_level(("tabby",), ("orange", "white")) == "unknown")
check("different patterns are a conflict", M.colour_level(("tabby",), ("calico", "white")) == "conflict")
assert fails == 0, f"{fails} check(s) failed"
print("PATTERN CHECKS PASSED")

# An unrecognised breed is not treated as a purebred against Aspin / Puspin
odd = M.compare(rep("cat", colours=["White"], breed="Taong ibon"), pet("cat", colours=["White"], breed="Puspin"))
check("unrecognised breed does not hide a Puspin", odd.show and odd.breed == "differs", odd)
assert fails == 0, f"{fails} check(s) failed"
print("UNRECOGNISED BREED CHECKS PASSED")
