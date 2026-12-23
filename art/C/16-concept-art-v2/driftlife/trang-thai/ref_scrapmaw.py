"""Ref Scrapmaw pha 2: kéo da nâu đỏ của hình cũ về tím xám của pha 1, giữ lợi và gân đỏ. python -X utf8 ref_scrapmaw.py"""
from pathlib import Path
import numpy as np
from PIL import Image
T = Path(__file__).resolve().parent


def nen(m, ten, s=1000):
    m.putalpha(m.getchannel("A").point(lambda v: 0 if v < 120 else v)); m = m.crop(m.getbbox()); m.thumbnail((s, s)); t = Image.new("RGB", (m.width + 80, m.height + 80), (157, 179, 154)); t.paste(m, (40, 40), m); t.save(T / "khung" / ten)


m = Image.open(T.parent / "scrapmaw-pha2-v1-1.png").convert("RGBA"); x0, y0, x1, y1 = m.getchannel("A").point(lambda v: 255 if v > 120 else 0).getbbox()
h, s, v = [np.array(c).astype(float) for c in m.convert("RGB").convert("HSV").split()]; yy, xx = np.mgrid[:m.height, :m.width]; X = (xx - x0) / (x1 - x0); Y = (yy - y0) / (y1 - y0)
giu = (np.hypot((X - .277) / .13, (Y - .195) / .2) < 1) | (X > .21) & (X < .385) & (Y > .5) & (Y < .78)
k = ((h > 222) | (h < 13)) & (s > 38) & (v > 36) & np.where(giu, (v < 125) & (s < 150), v < 185); h[k] = 202; s[k] = np.minimum(s[k] * .42, 70); v[k] = np.clip(v[k] * 1.12, 0, 255)
o = Image.merge("HSV", [Image.fromarray(c.clip(0, 255).astype("uint8")) for c in (h, s, v)]).convert("RGBA"); o.putalpha(m.getchannel("A")); nen(o, "ref-scrapmaw-pha-2.png")
nen(Image.open(T.parent / "scrapmaw-pha1-v1-1.png").convert("RGBA"), "ref-scrapmaw-pha-1-goc-khac.png")
Image.open(T / "khung/scrapmaw-pha-1.png").crop((130, 0, 710, 470)).resize((1160, 940), 3).save(T / "khung/ref-scrapmaw-pha-1.png")
