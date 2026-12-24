"""ART-54 vong 8c: dat vung dau sinh lai vao ban -2, ra cac to -3.
Chay: OPENBLAS_NUM_THREADS=1 python -X utf8 -I -c "exec(open('ghep_dau_v3.py',encoding='utf-8').read())"
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

def mo(p):
    return Image.open(p).convert("RGB")

def khop_mau(moi, cu):
    """Keo nen va hong cua anh sinh ve dung anh dang ghep."""
    m, c = np.array(moi).astype(float), np.array(cu).astype(float)
    hong = lambda a: (a[..., 0] - a[..., 1] > 60) & (a[..., 2] - a[..., 1] > 20)
    lech_nen = c[2, 2] - m[2, 2]
    sang = m.mean(2) > 236
    m[sang] += lech_nen
    h = hong(m)
    m[h] += np.median(c[hong(c)], 0) - np.median(m[h], 0)
    return Image.fromarray(m.clip(0, 255).astype(np.uint8))

def dat(nen, moi, goc, vung, mem=2.5):
    """moi: anh sinh da thu ve dung co o vuong, goc trai tren tai goc; vung: hinh chu nhat tren nen."""
    lop = nen.copy()
    lop.paste(moi, goc)
    m = Image.new("L", nen.size, 0)
    ImageDraw.Draw(m).rectangle(vung, fill=255)
    return Image.composite(lop, nen, m.filter(ImageFilter.GaussianBlur(mem)))

a = mo("gen/niamh-ngoai-a-chot-2.png")
g = mo("gen/niamh-v8c-a-to.png").resize((260, 260), Image.LANCZOS)
g = khop_mau(g, a.crop((332, 100, 592, 360)))
dat(a, g, (332, 100), (340, 104, 584, 322), 2.5).save("gen/niamh-ngoai-a-chot-3.png")

x = mo("gen/niamh-ngoai-xoay-v3-2.png")
to = mo("gen/niamh-v8c-xoay-to.png").resize((400, 400), Image.LANCZOS)
ra = x
for i, c in enumerate((185, 549, 932, 1308)):
    o = to.crop(((i % 2) * 200, (i // 2) * 200, (i % 2) * 200 + 200, (i // 2) * 200 + 200))
    o = khop_mau(o, x.crop((c - 100, 40, c + 100, 240)))
    ra = dat(ra, o, (c - 100, 40), (c - 88, 43, c + 88, 228))
ra.save("gen/niamh-ngoai-xoay-v3-3.png")

s = open("ghep_bon_v3.py", encoding="utf-8").read()
dau = s.split("K = .82")[0].split('"""', 2)[2]
s = s[s.index('to = Image.new("RGB"'):]
for cu, moi in (("gen/niamh-ngoai-xoay-v3.png", "gen/niamh-ngoai-xoay-v3-3.png"), ("turnaround-niamh-ngoai-v3.png", "turnaround-niamh-ngoai-v3-3.png"),
                ("gen/niamh-ngoai-a-chot.png", "gen/niamh-ngoai-a-chot-3.png"), ("do-ngoai-hai-nguoi-chot.png", "do-ngoai-hai-nguoi-chot-3.png")):
    assert cu in s
    s = s.replace(cu, moi)
exec(dau + s, {})

# to soi: nam dau canh nhau
soi = Image.new("RGB", (1920, 520), (232, 232, 232))
for i, (im, hop) in enumerate([(mo("gen/niamh-ngoai-a-chot-3.png"), (366, 120, 558, 312))] +
                              [(ra, (c - 96, 40, c + 96, 232)) for c in (185, 549, 932, 1308)]):
    soi.paste(im.crop(hop).resize((384, 384), Image.LANCZOS), (i * 384, 40))
soi.save("soi-dau-niamh.png")
