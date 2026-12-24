"""ART-82 vong 3: to sau mat (co 60 px va to den). Chay: python -X utf8 -I ghep_mat_khoi.py"""
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw, ImageFont

def cat(p):
    a = np.array(Image.open(p).convert("RGB"))[:798]  # duoi chan nguc: bo mang trang du
    nen = np.abs(a.astype(int) - a[5, 5].astype(int)).max(2) <= 9
    lo, _ = ndimage.label(nen)
    m = ndimage.binary_opening(lo != lo[0, 0])
    lo, n = ndimage.label(m)
    to = sorted(range(1, n + 1), key=lambda i: -(lo == i).sum())[:3]
    khung = sorted((ndimage.find_objects((lo == i).astype(int))[0], i) for i in to) if False else sorted(
        ((ndimage.find_objects((lo == i).astype(int))[0], i) for i in to), key=lambda k: k[0][1].start)
    ra = []
    for s, i in khung:
        o = Image.fromarray(a[s]).convert("RGBA")
        o.putalpha(Image.fromarray(((lo[s] == i) * 255).astype(np.uint8)))
        ra.append(o)
    return ra

ten = ["Việt", "Niamh", "Maro lộ mặt", "Ingrid", "Linh", "Maro cải trang"]
h = cat("gen/mat-khoi-1b-1.png") + cat("gen/mat-khoi-2-1.png")
assert len(h) == 6
f = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 30)
to = Image.new("RGB", (1920, 1330), (230, 230, 230))
d = ImageDraw.Draw(to)
for i, (t, o) in enumerate(zip(ten, h)):
    x, y = 640 * (i % 3), 540 * (i // 3)
    b = o.copy(); b.thumbnail((620, 480), Image.LANCZOS)
    to.paste(b, (x + 320 - b.width // 2, y + 490 - b.height), b)
    d.text((x + 320, y + 497), t, font=f, fill=(40, 39, 61), anchor="ma")
    n = o.copy(); n.thumbnail((60, 60), Image.LANCZOS)
    to.paste(n, (320 * i + 130, 1105 + 60 - n.height), n)
    den = o.copy(); den.thumbnail((200, 160), Image.LANCZOS)
    to.paste((25, 22, 40), (320 * i + 160 - den.width // 2, 1335 - 160 + 160 - den.height - 5), den.getchannel("A"))
d.text((8, 1085), "Cỡ 60 px và tô đen. Ảnh AI, concept", font=ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 16), fill=(110, 112, 125))
to.save("mat-khoi-2d-v1.png")
