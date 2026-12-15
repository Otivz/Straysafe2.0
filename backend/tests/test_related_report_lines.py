"""
Related Report Review lines (utils/duplicate_detection.plain_lines): plain Matched / Partly matches / Differs / Not compared
instead of score bars. Offline, made-up reports only; nothing is saved. Run from backend: python -B tests/test_related_report_lines.py
"""
import os
import sys
from datetime import datetime
from decimal import Decimal

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.models.report import Report  # noqa: E402
from app.utils import duplicate_detection as D  # noqa: E402

failures = 0


def check(name, ok, detail=""):
    global failures
    print(("[PASS] " if ok else "[FAIL] ") + name + ("" if ok else f"  -> {detail}"))
    if not ok:
        failures += 1


def rep(**kw):
    base = dict(subdivision_id=1, animal_type="Dog", animal_breed="Shih Tzu", animal_colors=["Black", "White", "Bicolor"],
                description="small dog near our house", landmark="Near our house",
                latitude=Decimal("14.80000000"), longitude=Decimal("121.00000000"), created_at=datetime(2026, 11, 20, 8, 0))
    base.update(kw)
    return Report(**base)


a = rep()
b = rep(animal_colors=["White", "Bicolor"], landmark="Camia Street", latitude=Decimal("14.80110000"),
        created_at=datetime(2026, 11, 22, 15, 30))
s = D.score_pair(a, b)
lines = s["lines"]
kinds = {l["text"]: l["kind"] for l in lines}
text = " | ".join(f"{l['kind']}: {l['text']}" for l in lines)

check("the pair is still scored the same way (eligible, score kept)", s["eligible"] and s["combined_score"] is not None, s)
check("distance under 150 m is Matched", any(l["kind"] == "matched" and l["text"].startswith("About 12") for l in lines), text)
check("same breed is Matched", kinds.get("Same breed: Shih Tzu") == "matched", text)
check("a partly shared colour says which colours", any(l["kind"] == "partial" and "both say bicolor, white" in l["text"]
                                                       and "only one says black" in l["text"] for l in lines), text)
check("only 'small' in common is Not compared, not evidence",
      any(l["kind"] == "not_compared" and "small" in l["text"] for l in lines)
      and not any(l["kind"] == "matched" and "small" in l["text"] for l in lines), text)
check("2 days apart is Matched", kinds.get("Seen 2 days apart") == "matched", text)
check("7.5 hours apart in the day says so (no silent bar)",
      any(l["kind"] == "differs" and "7.5 hours apart" in l["text"] for l in lines), text)
check("lines are ordered Matched, Partly, Differs, Not compared",
      [l["kind"] for l in lines] == sorted((l["kind"] for l in lines),
                                          key=["matched", "partial", "differs", "not_compared"].index), text)
check("the location sentence no longer reads 'Very Near near Near our house'",
      not any("near Near" in r for r in s["reasons"]) and any("landmark: Near our house" in r for r in s["reasons"]), s["reasons"])

c = rep(description="black dog with red collar, limping", latitude=None, longitude=None)
d = rep(description="limping dog, red collar", latitude=None, longitude=None, landmark="Camia Street")
lc = D.score_pair(c, d)["lines"]
tc = " | ".join(f"{l['kind']}: {l['text']}" for l in lc)
check("a specific shared detail is Matched", any(l["kind"] == "matched" and "collar" in l["text"] and "limping" in l["text"] for l in lc), tc)
check("no map pin says so", any(l["kind"] == "not_compared" and "map pin" in l["text"] for l in lc), tc)

print()
print("ALL RELATED REPORT LINE CHECKS PASSED" if failures == 0 else f"{failures} CHECK(S) FAILED")
sys.exit(1 if failures else 0)
