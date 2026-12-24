"""Chay: python -X utf8 -I -c "exec(open('ghep_chon_v7.py',encoding='utf-8').read())" """
import sys
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
sys.path[:0] = ["../../../05-nhan-vat/style-citizen-sleeper"]
from ghep_to import CHU, NEN, font

def tach(p):
    a = np.array(Image.open(p).convert("RGB"))
    lech = np.abs(a.astype(int) - a[5, 5].astype(int)).max(2)
    lo, n = ndimage.label(lech <= 7)
    bien = set(np.unique(np.concatenate([lo[0], lo[-1], lo[:, 0], lo[:, -1]])))
    giua = ndimage.median(lech, lo, range(1, n + 1))
    m = ~np.isin(lo, [i for i in range(1, n + 1) if i in bien or giua[i - 1] <= 3])
    lo, n = ndimage.label(m)
    co = ndimage.sum(m, lo, range(1, n + 1))
    m = np.isin(lo, [i + 1 for i, c in enumerate(co) if c > 1500])  # bo hat nen le loi
    o = Image.fromarray(a).convert("RGBA")
    o.putalpha(Image.fromarray((m * 255).astype(np.uint8)))
    return o.crop(o.getchannel("A").getbbox())

def co(o, t):
    return o.resize((round(o.width * t), round(o.height * t)), Image.LANCZOS)

viet = tach("gen/viet-ngoai-v3.png")
sv = 820 / viet.height
# chieu dai than duoi thang tren anh nguon (uoc): Viet 1329, Niamh dang v4 1390
sn = .94 * 1329 * sv / 1390
ds = [("Việt v3", viet, sv, (242, 107, 29))] + [(t, tach(f"gen/niamh-ngoai-v7{c}.png"), sn, (214, 48, 155))
                                                for t, c in (("Niamh bản A", "a"), ("Niamh bản B", "b"))]
to = Image.new("RGBA", (1920, 1080), NEN + (255,))
d = ImageDraw.Draw(to)
hinh = [co(o, t) for _, o, t, _ in ds]
dai = 380
kho = (1920 - dai - sum(h.width for h in hinh)) // 4
assert kho >= 0
x, day = kho, 990
for (ten, _, _, mau), h in zip(ds, hinh):
    to.alpha_composite(h, (x, day - h.height))
    d.text((x + h.width // 2, 1010), ten, font=font(28), fill=mau, anchor="ma")
    x += h.width + kho
toi = Image.new("RGBA", (dai, 1080), (22, 24, 40, 255))
nho = [co(o, t * 108 / 820) for _, o, t, _ in ds]
x = (dai - sum(h.width for h in nho) - 40) // 2
for h in nho:
    toi.alpha_composite(h, (x, 486 + nho[0].height - h.height))
    x += h.width + 20
to.alpha_composite(toi, (1920 - dai, 0))
d.text((1920 - dai - 14, 1055), "Ảnh AI, concept", font=font(14, False), fill=(110, 112, 125), anchor="ra")
to.convert("RGB").save("chon-niamh-ngoai-v7.png")
