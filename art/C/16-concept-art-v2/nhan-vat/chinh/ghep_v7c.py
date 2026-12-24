"""ART-54 vong 7 (lan 2): than v4 khoa dang, noi hong bang code, hai dau A/B thu nho.
Chay: python -X utf8 -I -c "exec(open('ghep_v7c.py',encoding='utf-8').read())"
"""
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw, ImageFilter

def mo(p):
    return np.array(Image.open(p).convert("RGB")).astype(int)

v4 = mo("gen/niamh-ngoai-v4.png")
nen = v4[10, 10].copy()

def co_hinh(a):
    return np.abs(a - nen).max(2) > 8

def da_giac(p):
    m = Image.new("L", (1024, 1536), 0)
    ImageDraw.Draw(m).polygon(p, fill=255)
    return np.array(m) > 0

def mem(m, r):
    return np.array(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)))[..., None] / 255

def hong(a):
    return (a[..., 0] - a[..., 1] > 60) & (a[..., 2] - a[..., 1] > 20)

def khop(a):  # keo tong nen va mau hong cua anh sinh ve dung v4
    a = a + (nen - a[10, 10])
    a[hong(a)] += (np.median(v4[hong(v4)], 0) - np.median(a[hong(a)], 0)).astype(int)
    return a.clip(0, 255)

# 1. vung vai, den sau vai, nap ba lo: lay tu anh sinh (khop vi tri voi v4)
g3 = khop(mo("gen/niamh-ngoai-v7gen3-1.png"))
vai = da_giac([(310, 262), (672, 262), (672, 372), (590, 372), (560, 350), (380, 350), (350, 372), (310, 372)])
vai &= ndimage.binary_dilation(co_hinh(g3) | co_hinh(v4), iterations=4)
w = mem(vai, 2)
than = (g3 * w + v4 * (1 - w)).astype(int)

# 2. noi hong: keo ngang tung hang quanh truc than, dinh tai y=690, tat dan ve eo (545) va tren goi (950)
S, W0, W1 = 1.22, 118, 200
goc = than.copy()
xs = np.arange(1024)
for y in range(546, 950):
    u = (y - 690) / (690 - 545 if y < 690 else 950 - 690)
    s = 1 + (S - 1) * np.cos(u * np.pi / 2) ** 2
    truc = np.interp(y, [545, 700, 950], [478, 492, 505])
    d = np.abs(xs - truc)
    dx = np.where(d <= W0, (s - 1) * d, (s - 1) * W0 * np.clip((W1 - d) / (W1 - W0), 0, 1))
    moi = xs + np.sign(xs - truc) * dx
    nguon = np.interp(xs, moi, xs)
    for c in range(3):
        than[y, :, c] = np.interp(nguon, xs, goc[y, :, c])

def bo_dau(a):
    """Xoa cum mu + vong co cu, lap dau tam vai hong."""
    m = da_giac([(340, 70), (592, 70), (592, 262), (540, 278), (528, 292), (498, 306), (465, 310),
                 (430, 306), (402, 292), (392, 275), (340, 240)]) & co_hinh(a) & ~hong_vai(a)
    a = a.copy()
    a[ndimage.binary_dilation(m, iterations=3) & ~hong_vai(a)] = nen
    return a

def hong_vai(a):
    y = np.arange(1536)[:, None]
    return hong(a) & (y > 281)

def cum_dau(a, da):
    m = da_giac(da) & co_hinh(a) & ~hong_vai(a)
    lo, n = ndimage.label(m)
    co = ndimage.sum(m, lo, range(1, n + 1))
    return ndimage.binary_fill_holes(lo == 1 + int(np.argmax(co)))

def dat(than_, a, m, k, neo, dich):
    anh = Image.fromarray(a.astype(np.uint8))
    mn = Image.fromarray((ndimage.binary_dilation(m) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))
    co = (round(1024 * k), round(1536 * k))
    anh, mn = anh.resize(co, Image.LANCZOS), mn.resize(co, Image.LANCZOS)
    net = anh.filter(ImageFilter.MinFilter(3))
    toi = Image.fromarray(((np.array(net.convert("L")) < 95) * 255).astype(np.uint8))
    anh = Image.composite(Image.blend(anh, net, .35), anh, toi)
    o = Image.fromarray(than_.astype(np.uint8))
    o.paste(anh, (round(dich[0] - neo[0] * k), round(dich[1] - neo[1] * k)), mn)
    return o

# tam vai hong noi len chan vong co
def lap_vai(a):
    # moi cot keo mau tam vai ngay duoi (hang 314) len toi duong vai, nen khong lo mieng va
    xs_ = [386, 404, 428, 465, 505, 530, 552]
    ys_ = [297, 287, 283, 280, 281, 284, 296]
    a = a.copy()
    mau = ndimage.median_filter(a[314], size=(5, 1))
    for x in range(386, 553):
        y0 = int(round(np.interp(x, xs_, ys_)))
        for y in range(y0, 314):
            if hong(mau[x]) and not (hong(a[y, x]) and y > 300):
                a[y, x] = mau[x]
    o = Image.fromarray(a.astype(np.uint8))
    hop = (380, 270, 560, 302)
    t = o.crop(hop).resize((720, 128), Image.LANCZOS)
    ImageDraw.Draw(t).line([((x - 380) * 4, (y - 270) * 4) for x, y in zip(xs_, ys_)], fill=(40, 24, 45), width=13, joint="curve")
    o.paste(t.resize((180, 32), Image.LANCZOS), hop[:2])
    return np.array(o).astype(int)

nen_than = lap_vai(bo_dau(than))
# A: dau cui cua anh sinh. B: dau nhin thang cua v6. Ca hai thu ve duong kinh mu ~0,12 chieu dai nguoi
a3 = g3
mA = cum_dau(a3, [(340, 80), (592, 80), (592, 262), (540, 278), (528, 294), (498, 306), (465, 310), (430, 306), (402, 292), (392, 275), (340, 240)])
A = dat(nen_than, a3, mA, .90, (465, 303), (465, 301))
v6 = mo("gen/niamh-ngoai-v6.png")
v6 = (v6 + (nen - v6[10, 10])).clip(0, 255)
# day vong co cat theo duong cong tron, khong loc theo mau de vien khong rach
mB = da_giac([(338, 90), (578, 90), (578, 272), (532, 292), (523, 298), (521, 308), (506, 314), (480, 318), (457, 319),
              (432, 318), (408, 313), (396, 307), (393, 296), (384, 288), (338, 250)]) & co_hinh(v6)
mB = ndimage.binary_fill_holes(ndimage.binary_opening(mB))
B = dat(nen_than, v6, mB, .89, (457, 314), (464, 302))
A.save("gen/niamh-ngoai-v7a-2.png")
B.save("gen/niamh-ngoai-v7b-2.png")

# kiem tu the: diem doi so voi v4 tu co xuong, ngoai vung hong
for ten, o in (("A", A), ("B", B)):
    a = np.array(o).astype(int)
    doi = np.abs(a - v4).max(2) > 40
    doi[:380] = False
    doi[545:950] = False
    print(ten, "diem doi ngoai vai va hong:", int(doi.sum()))
for ten, a in (("v4", v4), ("v7", np.array(A).astype(int))):
    r = []
    for y in range(640, 760):
        x = np.where(co_hinh(a)[y, 320:720])[0] + 320
        g = max(np.split(x, np.where(np.diff(x) > 3)[0] + 1), key=len)
        r.append(len(g))
    print(ten, "rong hong", max(r), round(max(r) / 1390, 3))
