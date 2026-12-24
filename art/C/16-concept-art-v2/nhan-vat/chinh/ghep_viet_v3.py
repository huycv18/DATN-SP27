"""ART-54 vong 4: Niamh v4 (xoa den cu), to bon goc Viet v2, to so Viet, to hai nguoi v3.
Chay: OPENBLAS_NUM_THREADS=1 python -I -c "exec(open('ghep_viet_v3.py',encoding='utf-8').read())"
"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
# dung lai ham va khuon to cua vong 3 ma khong chay lai phan Niamh
nguon = open("ghep_niamh_v3.py", encoding="utf-8").read()
exec(nguon[:nguon.index("# mau lay tu do trong tram")])
exec(nguon[nguon.index("def tach(tep):"):nguon.index('GOC = ("Trước"')])
exec(nguon[nguon.index("def co(h, s):"):nguon.index("to = Image.new(", nguon.index("def co(h, s):"))])

# 1. Niamh: phu cho den cu bang chinh mau nap, chi giu vien ngoai ben phai
im = Image.open("gen/niamh-ngoai-v3.png").convert("RGB")
a = np.array(im).astype(int)
nen = a[10, 10]
# vien moi cua nap: mot duong cong lien tu chan ang-ten xuong mep than ba lo
P = np.array([(603, 283), (646, 284), (660, 318), (655, 353)], float)
t = np.linspace(0, 1, 200)[:, None]
cong = (1-t)**3*P[0] + 3*(1-t)**2*t*P[1] + 3*(1-t)*t**2*P[2] + t**3*P[3]
for y in range(283, 354):
    xm = int(round(np.interp(y, cong[:, 1], cong[:, 0]))) if y >= 283 else 601
    mau = np.median(a[y, 606:614], 0)  # noi tiep bong cua nap tung hang
    if y >= 283:
        a[y, 612:xm] = mau
    a[y, xm:670] = nen
o = Image.fromarray(a.astype(np.uint8))
to4 = o.crop((590, 276, 680, 356)).resize((360, 320), Image.LANCZOS)
ImageDraw.Draw(to4).line([((x-590)*4, (y-276)*4) for x, y in cong], fill=(45, 28, 48), width=13, joint="curve")
ImageDraw.Draw(to4).line([((612-590)*4, (348-276)*4), ((655-590)*4, (348-276)*4)], fill=(45, 28, 48), width=10)
o.paste(to4.resize((90, 80), Image.LANCZOS), (590, 276))
im = o
im.save("gen/niamh-ngoai-v4.png")

# 2. Viet: lay mau cam, toi, trang tu do trong tram
def vung_viet(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    tong = r + g + b
    return ((r > 180) & (r - b > 130), (b - r > 15) & (tong > 150) & (tong < 330),
            (r > 225) & (g > 215) & (abs(r - b) < 25) & (np.abs(a - a[5, 5]).sum(2) > 8))

goc = np.array(Image.open("gen/viet-xoay2-1.png").convert("RGB")).astype(int)
dich = [np.median(goc[m], 0) for m in vung_viet(goc)]
for vao, ra in (("gen/viet-ngoai-xoay3-1.png", "gen/viet-ngoai-xoay3-mau.png"), ("gen/viet-ngoai-v3-1.png", "gen/viet-ngoai-v3.png")):
    a = np.array(Image.open(vao).convert("RGB")).astype(int)
    for m, c in zip(vung_viet(a), dich):
        a[m] += (c - np.median(a[m], 0)).astype(int)
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(ra)

ngoai = bon_hinh("gen/viet-ngoai-xoay3-mau.png")
trong = bon_hinh("gen/viet-xoay2-1.png")
GOC = ("Trước", "3/4", "Nghiêng", "Sau")
CAM = MAU["viet"]

to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
d.text((40, 40), "VIỆT", font=font(46), fill=CAM)
d.text((40, 108), "Đồ ngoài trạm, cao 1,00 u", font=font(22), fill=CHU)
tren, chan = 180, 740
for y, t in ((tren, "Đỉnh đầu"), (chan, "Đường chân")):
    d.line((150, y, 1890, y), fill=VACH)
    d.text((40, y - 10), t, font=font(15, False), fill=XAM)
d.text((40, 806), "Tô đen", font=font(22), fill=CHU)
for hinh, x, ten in zip(ngoai, (390, 790, 1190, 1590), GOC):
    h = co(hinh, (chan - tren) / hinh.height)
    to.paste(h, (x - h.width // 2, tren), h)
    nho = co(h, .4)
    to.paste(Image.new("RGB", nho.size, (30, 34, 66)), (x - nho.width // 2, 806), nho.getchannel("A"))
    d.text((x, 750), ten, font=font(24), fill=CAM, anchor="ma")
d.text((1890, 1050), "Ảnh AI, concept", font=font(14, False), fill=XAM, anchor="ra")
to.save("turnaround-viet-ngoai-v2.png")

# to so: hai to nguon cung khung, chung he so, duong ke theo toa do nguon cua ban trong tram
S, DAY = .86, 940
day_nguon = 79 + trong[0].height
to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
for hinh, x, ten in ((trong[0], 215, "Trong: trước"), (trong[1], 530, "Trong: 3/4"),
                     (ngoai[0], 875, "Ngoài: trước"), (ngoai[1], 1190, "Ngoài: 3/4")):
    h = co(hinh, S)
    to.paste(h, (x - h.width // 2, DAY - h.height), h)
    d.text((x, 960), ten, font=font(20), fill=CHU, anchor="ma")
for tep, x, ten in (("gen/viet-vac-v6.png", 1500, "Dáng chính trong"), ("gen/viet-ngoai-v3.png", 1780, "Dáng chính ngoài")):
    o = tach(tep)
    o = co(o, min(760 / o.height, 270 / o.width * 1.0))
    to.paste(o, (x - o.width // 2, DAY - o.height), o)
    d.text((x, 960), ten, font=font(20), fill=CHU, anchor="ma")
# co ao, that lung, goi, chan cua ban trong tram (toa do nguon)
for y_nguon, ten in ((172, "Cổ"), (385, "Eo"), (610, "Gối"), (821, "Chân")):
    y = DAY - round((821 - y_nguon) * S)
    d.line((70, y, 1340, y), fill=(120, 150, 200))
    d.text((24, y - 10), ten, font=font(16), fill=XAM)
d.text((40, 30), "VIỆT, trong trạm và ngoài trạm", font=font(34), fill=CAM)
d.text((1900, 1055), "Ảnh AI, concept", font=font(14, False), fill=XAM, anchor="ra")
to.save("so-viet-trong-ngoai.png")

# 3. Hai nguoi canh nhau, khuon to v2
s2 = open("ghep_ngoai.py", encoding="utf-8").read()
s2 = s2.replace("viet-ngoai-v2.png", "viet-ngoai-v3.png").replace("niamh-ngoai-v2.png", "niamh-ngoai-v4.png")
exec(s2.replace("do-ngoai-hai-nguoi-v2.png", "do-ngoai-hai-nguoi-v3.png"))
