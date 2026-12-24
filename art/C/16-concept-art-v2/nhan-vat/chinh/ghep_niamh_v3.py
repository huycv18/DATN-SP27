"""Niamh do ngoai tram vong 3: sua den dang bay, to bon goc v2, to so trong / ngoai.
Chay: OPENBLAS_NUM_THREADS=1 python -I -c "exec(open('ghep_niamh_v3.py',encoding='utf-8').read())"
"""
import sys
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
sys.path[:0] = [".", "../../../05-nhan-vat/style-citizen-sleeper"]
from ghep_to import CHU, NEN, font
from ghep_bon_to_nv import MAU, VACH, XAM, bon_hinh

def vung(a):
    r, g, b = (a[..., i].astype(int) for i in range(3))
    sang = (r + g + b) / 3
    return (r - g > 60) & (b - g > 20), (abs(r - g) < 25) & (b - r > 4) & (sang > 50) & (sang < 150)

# mau lay tu do trong tram: hong vien, than am cua ao gi-le
mau_trong = np.array(Image.open("gen/niamh-xoay3-1.png").convert("RGB"))
HONG = np.median(mau_trong[vung(mau_trong)[0]], 0)
gile = mau_trong[220:330, 110:270].reshape(-1, 3).astype(int)
THAN = np.median(gile[(abs(gile[:, 0] - gile[:, 1]) < 20) & (gile.sum(1) > 150) & (gile.sum(1) < 330)], 0)

def doi_mau(tep):
    a = np.array(Image.open(tep).convert("RGB")).astype(int)
    for m, dich in zip(vung(a), (HONG, THAN)):
        a[m] += (dich - np.median(a[m], 0)).astype(int)
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))

# dang bay: den tron dang o ben trai co ay, chuyen sang ben phai (nup sau vai ben trai tranh)
im = doi_mau("gen/niamh-ngoai-v3-1.png")
a = np.array(im).astype(int)
nen = a[10, 10].copy()
dia = Image.new("L", (52, 52), 0)
ImageDraw.Draw(dia).ellipse((1, 1, 50, 50), fill=255)
den = im.crop((615, 292, 667, 344))
ox, oy = 326, 272
trong_nen = np.abs(a[oy:oy + 52, ox:ox + 52] - nen).sum(2) < 14
im.paste(den, (ox, oy), Image.fromarray((np.array(dia) * trong_nen).astype(np.uint8)))
nap = tuple(int(v) for v in np.median(a[292:300, 600:625].reshape(-1, 3), 0))
ImageDraw.Draw(im).ellipse((620, 297, 662, 339), fill=nap, outline=(58, 40, 62), width=3)
im.save("gen/niamh-ngoai-v3.png")

doi_mau("gen/niamh-ngoai-xoay3-1.png").save("gen/niamh-ngoai-xoay3-mau.png")
ngoai = bon_hinh("gen/niamh-ngoai-xoay3-mau.png")
trong = bon_hinh("gen/niamh-xoay3-1.png")
def tach(tep):
    a = np.array(Image.open(tep).convert("RGB"))
    lech = np.abs(a.astype(int) - a[5, 5].astype(int)).max(axis=2)
    lo, n = ndimage.label(lech <= 6)
    bien = set(np.unique(np.concatenate([lo[0], lo[-1], lo[:, 0], lo[:, -1]])))
    giua = ndimage.median(lech, lo, range(1, n + 1))
    bo = [i for i in range(1, n + 1) if i in bien or giua[i - 1] <= 4]
    alpha = Image.fromarray((~np.isin(lo, bo) * 255).astype(np.uint8))
    o = Image.fromarray(a).convert("RGBA")
    o.putalpha(alpha)
    return o.crop(alpha.getbbox())

GOC = ("Trước", "3/4", "Nghiêng", "Sau")

def co(h, s):
    return h.resize((round(h.width * s), round(h.height * s)), Image.LANCZOS)

to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
d.text((40, 40), "NIAMH", font=font(46), fill=MAU["niamh"])
d.text((40, 108), "Đồ ngoài trạm, cao 0,94 u", font=font(22), fill=CHU)
tren, chan = 180, 740
for y, t in ((tren, "Đỉnh đầu"), (chan, "Đường chân")):
    d.line((150, y, 1890, y), fill=VACH)
    d.text((40, y - 10), t, font=font(15, False), fill=XAM)
d.text((40, 806), "Tô đen", font=font(22), fill=CHU)
for hinh, x, goc in zip(ngoai, (390, 790, 1190, 1590), GOC):
    h = co(hinh, (chan - tren) / hinh.height)
    to.paste(h, (x - h.width // 2, tren), h)
    nho = co(h, .4)
    to.paste(Image.new("RGB", nho.size, (30, 34, 66)), (x - nho.width // 2, 806), nho.getchannel("A"))
    d.text((x, 750), goc, font=font(24), fill=MAU["niamh"], anchor="ma")
d.text((1890, 1050), "Ảnh AI, concept", font=font(14, False), fill=XAM, anchor="ra")
to.save("turnaround-niamh-ngoai-v2.png")

# to so: hai to nguon cung khung 1536x1024, chung mot he so nen duong ke doc theo toa do nguon
S, DAY, DAY_NGUON = .92, 1000, 979
to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
for hinh, x, nhan in ((trong[0], 230, "Trong: trước"), (trong[1], 480, "Trong: 3/4"),
                      (ngoai[0], 760, "Ngoài: trước"), (ngoai[1], 1010, "Ngoài: 3/4")):
    h = co(hinh, S)
    to.paste(h, (x - h.width // 2, DAY - h.height), h)
    d.text((x, 1020), nhan, font=font(20), fill=CHU, anchor="ma")
for tep, x, nhan in (("gen/niamh-v10-1.png", 1340, "Dáng chính trong"), ("gen/niamh-ngoai-v3.png", 1672, "Dáng chính ngoài")):
    o = tach(tep)
    o = co(o, 880 / o.height)
    to.paste(o, (x - o.width // 2, DAY - o.height), o)
    d.text((x, 1020), nhan, font=font(20), fill=CHU, anchor="ma")
for y_nguon, nhan in ((183, "Cổ"), (387, "Eo"), (688, "Gối"), (979, "Chân")):
    y = DAY - round((DAY_NGUON - y_nguon) * S)
    d.line((70, y, 1140, y), fill=(120, 150, 200))
    d.text((24, y - 10), nhan, font=font(16), fill=XAM)
d.text((40, 30), "NIAMH, trong trạm và ngoài trạm", font=font(34), fill=MAU["niamh"])
d.text((1900, 1055), "Ảnh AI, concept", font=font(14, False), fill=XAM, anchor="ra")
to.save("so-niamh-trong-ngoai.png")
print(HONG, THAN)
