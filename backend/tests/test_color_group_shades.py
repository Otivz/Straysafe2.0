"""
The report form's offline colour reading (utils/color_detection.extract_dominant_colors, group_shades=True):
  1. Black fur in light (dark, low-saturation pixels) is named Black, not Gray.
  2. Brown, Tan, Orange and Golden shades of one coat count together, so a black-and-tan coat names both colours.
  3. Without the option, the earlier result is unchanged.
Uses generated images only: no network, no database.

Run from backend folder:
    python -u tests/test_color_group_shades.py
"""
import io
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from PIL import Image  # noqa: E402

from app.utils.color_detection import extract_dominant_colors  # noqa: E402


def coat(bands):
    """A 200 x 200 image made of horizontal bands: [(rgb, share), ...]."""
    img = Image.new("RGB", (200, 200))
    y = 0
    for rgb, share in bands:
        h = round(200 * share)
        img.paste(rgb, (0, y, 200, min(200, y + h)))
        y += h
    out = io.BytesIO()
    img.save(out, format="PNG")
    return out.getvalue()


FORM = dict(max_colors=2, min_share=0.12, drop_shading_gray=True)      # the values the report form uses

# black fur in light (v about 0.33) beside a tan coat split into three shades
black_and_tan = coat([((80, 80, 84), 0.30), ((150, 95, 45), 0.25), ((200, 130, 60), 0.25), ((170, 140, 90), 0.20)])
got = extract_dominant_colors(black_and_tan, **FORM, group_shades=True)
names = got.split(", ")
assert "Black" in names, got
assert any(n in ("Brown", "Tan", "Orange", "Golden") for n in names), got
print("PASS black-and-tan coat ->", got)

before = extract_dominant_colors(black_and_tan, **FORM)
assert "Black" not in before.split(", "), before
print("PASS without the option the earlier result stays ->", before)

# a smaller black part (about 12.5 percent of the sampled centre, which leaves out an 8 percent border) is still named
small_black = coat([((200, 130, 60), 0.45), ((40, 40, 40), 0.11), ((200, 130, 60), 0.44)])
assert extract_dominant_colors(small_black, **{**FORM, "min_share": 0.15}, group_shades=True) == "Brown"
assert extract_dominant_colors(small_black, **FORM, group_shades=True) == "Brown, Black"
print("PASS a smaller black part of the coat is named")

# a real gray coat (v about 0.55) stays Gray
gray = coat([((140, 140, 145), 1.0)])
assert extract_dominant_colors(gray, **FORM, group_shades=True) == "Gray"
print("PASS a mid-gray coat stays Gray")

# a plain white coat is unaffected
white = coat([((235, 235, 235), 1.0)])
assert extract_dominant_colors(white, **FORM, group_shades=True) == "White"
print("PASS a white coat stays White")
print("all passed")
