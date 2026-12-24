"""ART-82 vong 4: to sau nguoi va so do net. Chay: OPENBLAS_NUM_THREADS=1 python -X utf8 -I -c "exec(open('mat4_to.py',encoding='utf-8').read())" """
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw, ImageFont
exec(open("mat4_chung.py", encoding="utf-8").read())
U = {"viet": 1.0, "niamh": .94, "ingrid": .95, "linh": 1.05, "maro-lo-mat": 1.8, "maro-cai-trang": 1.7}
TEN = ["Việt", "Niamh", "Ingrid", "Linh", "Maro lộ mặt", "Maro cải trang"]
f = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 26)
to = Image.new("RGB", (1920, 1180), (230, 230, 230))
d = ImageDraw.Draw(to)
for i, (n, (p, (x, y, c))) in enumerate(THAN.items()):
    g = Image.open(f"than-mat-moi-{n}.png").convert("RGB")
    goc = g if n != "ingrid" else g.crop((0, 0, 790, g.height))
    a = np.array(goc).astype(int)
    m = ndimage.binary_opening(np.abs(a - a[5, 5]).max(2) > 12, iterations=2)
    lo, so = ndimage.label(m)
    co_ = ndimage.sum(m, lo, range(1, so + 1))
    ys, xs = np.nonzero(np.isin(lo, [k + 1 for k, v in enumerate(co_) if v > 3000]))
    h = goc.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    cao = 300 * U[n]
    k = min(cao / h.height, 310 / h.width)
    h = h.resize((round(h.width * k), round(h.height * k)), Image.LANCZOS)
    to.paste(h, (320 * i + 160 - h.width // 2, 710 - h.height))
    to.paste(g.crop((x, y, x + c, y + c)).resize((312, 312), Image.LANCZOS), (320 * i + 4, 760))
    d.text((320 * i + 160, 1085), TEN[i], font=f, fill=(40, 39, 61), anchor="ma")
    # so do: muc va be day net trong/ngoai vung dau
    o = np.array(Image.open(f"gen/mat4-soi-{n}.png").convert("RGB").crop((1024, 0, 2048, 1024))).astype(int)
    dau = np.array(Image.open(f"gen/dau-moi-{n}.png").crop((x, y, x + c, y + c)).resize((1024, 1024)))[..., 3] > 128
    toi = o.sum(2) < 270
    ra = []
    for vung in (dau, ~dau):
        t = toi & vung
        dt = ndimage.distance_transform_edt(toi)
        song = t & (dt == ndimage.maximum_filter(dt, 3)) & (dt < 12)
        ra.append((2 * np.percentile(dt[song], 75), np.median(o[t], 0)))
    print(n, "net dau/ao %.1f/%.1f" % (ra[0][0], ra[1][0]), "muc", ra[0][1].astype(int), ra[1][1].astype(int))
d.text((1912, 1155), "Toàn thân cùng thước u. Ảnh AI, concept", font=ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 14), fill=(110, 112, 125), anchor="ra")
to.save("sau-nguoi-mat-moi.png")
