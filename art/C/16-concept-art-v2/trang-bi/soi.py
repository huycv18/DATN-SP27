"""Tờ soi nhanh: mỗi món trên nền sáng, icon 96 và 48 trên navy, tô đen. python -I soi.py ra.png"""
import sys
from pathlib import Path
from PIL import Image, ImageOps
H = Path(__file__).resolve().parent
fs = sorted(H.glob("gp_*.png"))
o = Image.new("RGBA", (400 * len(fs), 540), "#E4E2DE")
o.paste("#24304F", (0, 400, o.width, 540))
for i, f in enumerate(fs):
    im = Image.open(f)
    b = lambda n: ImageOps.contain(im, (n, n), Image.LANCZOS)
    o.alpha_composite(b(400), (i * 400, 0))
    o.alpha_composite(b(96), (i * 400 + 10, 420))
    o.alpha_composite(b(48), (i * 400 + 120, 444))
    d = Image.new("RGBA", (120, 120), "#000"); d.putalpha(b(120).getchannel("A"))
    o.paste("#E4E2DE", (i * 400 + 200, 405, i * 400 + 330, 535))
    o.alpha_composite(d, (i * 400 + 205, 410))
o.convert("RGB").save(sys.argv[1])
