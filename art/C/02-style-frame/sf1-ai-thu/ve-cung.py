"""Vẽ cung quỹ đạo (vành đai) đè lên ảnh nền, nằm sau mọi vật.
Chạy: python -P ve-cung.py <ảnh vào> <ảnh ra>. Sửa số ở khối THAM SỐ.
"""
import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

# THAM SỐ (px ở ảnh rộng 1672)
CO_GIAN = 1.22          # phóng elip so với cung cũ
DICH = (40, 35)         # dời tâm elip để cung vẫn nằm trong khung bên trái
DAY = (24.0, 128.0)     # dày ở đầu gần Ember, đầu gần xác tàu
DUNG_X = 1150           # cung khuất sau xác tàu từ đây
MAU_XA = np.array([110, 145, 205.0])   # đầu gần Ember: xanh lạnh
MAU_GAN = np.array([185, 155, 245.0])  # đầu gần xác tàu: tím sáng
SANG_LOI, SANG_QUANG = 0.26, 0.16   # độ đậm lõi và quầng ở đầu gần
MO_XA = 0.15            # đầu xa (gần Ember) chỉ còn 15% độ đậm, hòa vào nền
TOI_TRAI = (0.30, 750)  # nền mép trái tối thêm 30%, nhạt dần tới x = 750

vao, ra = sys.argv[1], sys.argv[2]
src = Image.open(vao).convert("RGB"); W, H = src.size
arr = np.asarray(src).astype(float)
a, b, c, d, e = np.load("conic.npy")  # elip khớp cung cũ của bản v12
M = np.array([[a, b/2], [b/2, c]]); ctr = np.linalg.solve(2*M, [-d, -e]); k = 1 + ctr@M@ctr
def elip(t, s=1.0, dich=(0, 0)):
    v = np.c_[np.cos(t), np.sin(t)]; r = np.sqrt(k/np.einsum('ij,jk,ik->i', v, M, v))
    return ctr + np.array(dich) + s*r[:, None]*v

nen = (arr.max(2) < 125) & (arr[:, :, 2] > arr[:, :, 0] + 12)  # nền vũ trụ tối ngả lam tím
nen_f = np.asarray(Image.fromarray((nen*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)))/255.0

# 1. xóa cung mảnh cũ: lấp bằng nền lân cận (tích chập chuẩn hóa)
ts = np.linspace(0, 2*np.pi, 6000); cu = elip(ts)
cu = cu[((cu[:, 0] < ctr[0]) | (cu[:, 1] < ctr[1] - 300)) & (cu[:, 0] < 1090)]  # chỉ nhánh trái, nơi cung cũ hiện
m = Image.new("L", (W, H), 0); dm = ImageDraw.Draw(m)
for x, y in cu: dm.ellipse((x-6, y-6, x+6, y+6), fill=255)
gan_nen = np.asarray(Image.fromarray((nen*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9))) > 0
m = (np.asarray(m) > 0) & gan_nen  # gồm cả nét cung cũ (sáng hơn nền) nhưng không ăn vào vật
w = (~m).astype(float)
def mo(x): return np.asarray(Image.fromarray(x.clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))).astype(float)
lap = np.stack([mo(arr[:, :, i]*w) for i in range(3)], 2) / np.maximum(mo(w*255)/255, 1e-3)[..., None]
arr[m] = lap[m]
nen = (arr.max(2) < 125) & (arr[:, :, 2] > arr[:, :, 0] + 12)  # tính lại sau khi xóa cung cũ
nen_f = np.asarray(Image.fromarray((nen*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)))/255.0

# 2. vẽ cung: cung chính dày, các cung phụ mảnh quanh nó
CUNG_PHU = [  # (hệ số lệch, âm là phía trong, dày đầu xa, dày đầu gần, độ đậm, số sao)
    (-1.6, 1.0, 3.0, 0.60, 8), (-1.0, 1.2, 4.0, 0.80, 10),
    (1.0, 1.2, 5.0, 1.00, 12), (1.7, 1.0, 3.0, 0.60, 8),
]
LECH = (14, 160)  # px lệch khỏi tâm cung chính: sát ở đầu gần Ember, tách rộng ở đầu gần xác tàu
rng = np.random.default_rng(7)


def duong(co_gian):
    P = elip(ts, CO_GIAN*co_gian, DICH)
    c0 = ctr + np.array(DICH)
    ben_trai = (P[:, 0] < c0[0]) | (P[:, 1] < c0[1] - 300)
    P = P[ben_trai & (P[:, 0] < DUNG_X) & (P[:, 1] < H + 150) & (P[:, 1] > -150)]
    tt = np.mod(np.arctan2(P[:, 1]-c0[1], P[:, 0]-c0[0]) - np.pi/2, 2*np.pi)  # đi liên tục từ đáy lên đỉnh phải
    P = P[np.argsort(tt)]
    L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]
    return P, L/L[-1]


S = 2
loi = Image.new("L", (W*S, H*S), 0); dr = ImageDraw.Draw(loi)
manh = Image.new("L", (W*S, H*S), 0); dm2 = ImageDraw.Draw(manh)  # lớp cung phụ
SANG_MANH = 0.50  # độ đậm tối đa của cung phụ
vt = Image.new("L", (W*S, H*S), 0); dv = ImageDraw.Draw(vt)  # vị trí dọc cung, để pha màu
sao = []  # (x, y, f, cỡ)
P0, f0 = duong(1.0)
tg = np.gradient(P0, axis=0); n0 = np.c_[tg[:, 1], -tg[:, 0]]; n0 /= np.linalg.norm(n0, axis=1)[:, None]
if np.mean(np.sum((P0 - ctr - np.array(DICH))*n0, 1)) < 0: n0 = -n0  # pháp tuyến hướng ra ngoài
for co, d0, d1, dam, n_sao in [(0.0, DAY[0], DAY[1], 1.0, 0)] + CUNG_PHU:
    f = f0; P = P0 + n0*(co*(LECH[0] + LECH[1]*f0**1.3))[:, None]
    for (x, y), fi in zip(P[::2], f[::2]):
        r = (d0 + (d1-d0)*fi**1.3)/2*S
        v = int(255*dam*(MO_XA + (1-MO_XA)*fi**1.5))
        (dr if co == 0.0 else dm2).ellipse((x*S-r, y*S-r, x*S+r, y*S+r), fill=v)
        if co == 0.0:
            r2 = r*1.6; dv.ellipse((x*S-r2, y*S-r2, x*S+r2, y*S+r2), fill=int(255*fi))
    for fi in np.sort(rng.random(n_sao)**0.7):  # sao nằm trên cung phụ, dày hơn về phía xác tàu
        j = int(fi*(len(P)-1)); sao.append((*P[j], f[j], rng.choice([1.2, 1.6, 2.2])))
loi = loi.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.5))
quang = loi.filter(ImageFilter.GaussianBlur(24))
manh = manh.resize((W, H), Image.LANCZOS)
alpha = np.minimum(np.asarray(loi)/255*SANG_LOI + np.asarray(quang)/255*SANG_QUANG + np.asarray(manh)/255*SANG_MANH, 0.8) * nen_f
pha = (np.asarray(vt.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(40)))/255.0)[..., None]
MAU = MAU_XA*(1-pha) + MAU_GAN*pha
out = arr*(1-alpha[..., None]) + MAU*alpha[..., None]
g = np.clip(1 - np.arange(W)/TOI_TRAI[1], 0, 1)**1.5  # gần mép trái thì 1
out *= (1 - TOI_TRAI[0]*g[None, :]*nen_f)[..., None]  # chỉ làm tối nền, không đụng Ember

# 2b. mây khí: mảng phẳng 2 tông, mép mềm, nằm sau mọi vật
MAY = [  # (điểm đầu, điểm cuối, bề dày, độ đậm)
    ((260, 760), (980, 330), 80, 0.50),   # dải chéo giữa Ember và xác tàu
    ((-40, 950), (1150, 925), 50, 0.34),  # dải sát mép dưới
    ((40, 120), (360, 40), 35, 0.30),     # vệt mỏng trên trái
]
MAY_XA, MAY_GAN = np.array([36, 64, 106.0]), np.array([74, 58, 120.0])  # xanh lạnh bên trái, tím bụi bên phải
day_may = Image.new("L", (W, H), 0); dmy = ImageDraw.Draw(day_may)
sang_may = Image.new("L", (W, H), 0); dsm = ImageDraw.Draw(sang_may)
for (xa, ya), (xb, yb), bd, dam in MAY:
    for t in np.linspace(0, 1, 60):
        x, y = xa + (xb-xa)*t, ya + (yb-ya)*t
        rx = bd*(0.9 + 0.8*rng.random()); ry = bd*(0.5 + 0.15*rng.random())
        y += rng.normal(0, bd*0.12); v = int(255*dam*np.sin(np.pi*min(max(t, 0.05), 0.95))**0.5)
        dmy.ellipse((x-rx, y-ry, x+rx, y+ry), fill=max(v, 0))
        dsm.ellipse((x-rx*0.7, y-ry*0.9-ry*0.35, x+rx*0.5, y-ry*0.1), fill=max(int(v*0.6), 0))  # mảng sáng phía trên trái
am = np.asarray(day_may.filter(ImageFilter.GaussianBlur(16)))/255.0*nen_f
asg = np.asarray(sang_may.filter(ImageFilter.GaussianBlur(12)))/255.0*nen_f
tron_x = (np.arange(W)/W)[None, :, None]
mau_may = MAY_XA*(1-tron_x) + MAY_GAN*tron_x
out = out*(1-am[..., None]) + mau_may*am[..., None]
out = out*(1-0.35*asg[..., None]) + (mau_may*1.35)*0.35*asg[..., None]

# 2c. tối nhẹ 4 góc khung để dồn mắt vào giữa
yy, xx = np.mgrid[0:H, 0:W]
goc = np.clip(((xx/W-0.5)**2/0.30 + (yy/H-0.5)**2/0.30) - 0.55, 0, 1)
out *= (1 - 0.35*goc)[..., None]

# 3. chấm sáng: rải trong dải chính, và sao có quầng trên cung phụ
o = Image.fromarray(out.clip(0, 255).astype(np.uint8)); do = ImageDraw.Draw(o)
SANG = np.array([215, 200, 255])
def cham(X, Y, rr, fi):
    if 0 <= X < W and 0 <= Y < H and nen[Y, X]:
        do.ellipse((X-rr, Y-rr, X+rr, Y+rr), fill=tuple(int(v) for v in out[Y, X] + (SANG - out[Y, X])*(0.3 + 0.7*fi)))
P, f = duong(1.0)
for _ in range(70):
    i = int(len(P) * rng.random()**0.6); x, y = P[i]
    wd = DAY[0] + (DAY[1]-DAY[0])*f[i]**1.3; nx, ny = rng.normal(0, wd/4, 2)
    if rng.random() < 0.2 + 0.8*f[i]:
        cham(int(x+nx), int(y+ny), rng.choice([0.6, 0.9, 1.2]), f[i])
q = Image.new("L", (W, H), 0); dq = ImageDraw.Draw(q)
for x, y, fi, rr in sao:
    dq.ellipse((x-rr*3, y-rr*3, x+rr*3, y+rr*3), fill=int(255*(0.25 + 0.75*fi)))
qa = (np.asarray(q.filter(ImageFilter.GaussianBlur(4)))/255*0.35*nen_f)[..., None]
o = Image.fromarray((np.asarray(o)*(1-qa) + SANG*qa).clip(0, 255).astype(np.uint8)); do = ImageDraw.Draw(o)
for x, y, fi, rr in sao:
    cham(int(x), int(y), rr, fi)

# 4. hành tinh nhỏ ở nền: tô phẳng 3 tông, sáng từ trên trái, nét mảnh, nằm sau mọi vật
HANH_TINH = [  # (hệ số lệch của vòng, 0 là cung chính, vị trí dọc vòng 0 gần Ember tới 1 gần xác tàu, bán kính ở đầu gần, màu gốc, có vành)
    (0.0, 0.66, 26, (122, 104, 160), True),
    (0.0, 0.45, 16, (90, 108, 148), False),
    (-1.0, 0.75, 16, (118, 100, 140), False),
    (-1.6, 0.86, 13, (126, 106, 156), False),
    (1.0, 0.55, 15, (88, 104, 140), False),
    (1.7, 0.42, 12, (70, 88, 124), False),
]
def tren_vong(co, fv):  # điểm trên vòng co tại vị trí fv
    j = int(np.argmin(np.abs(f0 - fv)))
    return P0[j] + n0[j]*co*(LECH[0] + LECH[1]*fv**1.3)
HANH_TINH = [(*tren_vong(co, fv), r*(0.45 + 0.55*fv), goc, vanh) for co, fv, r, goc, vanh in HANH_TINH]
for h in HANH_TINH: print("hanh tinh", np.round(h[:3]))
NET = (20, 24, 48)
lop = Image.new("RGBA", (W*S, H*S), (0, 0, 0, 0)); dl = ImageDraw.Draw(lop)
for x, y, r, goc, vanh in HANH_TINH:
    x, y, r = x*S, y*S, r*S
    goc = np.array(goc, float)
    toi, sang = tuple((goc*0.62).astype(int)), tuple(np.minimum(goc*1.45 + 30, 255).astype(int))
    hop = (x-r, y-r, x+r, y+r)
    if vanh:  # nửa sau của vành, vẽ trước thân
        dl.arc((x-r*2.1, y-r*0.75, x+r*2.1, y+r*0.75), 190, 350, fill=tuple(int(v) for v in goc*1.1) + (200,), width=int(S*2))
    dl.ellipse(hop, fill=tuple(int(v) for v in goc) + (255,))
    # bóng: phần dưới phải tối hơn, mép cứng
    m = Image.new("L", lop.size, 0); ImageDraw.Draw(m).ellipse((x-r*0.55, y-r*0.6, x+r*1.5, y+r*1.4), fill=255)
    tron = Image.new("L", lop.size, 0); ImageDraw.Draw(tron).ellipse(hop, fill=255)
    tron_bong = Image.fromarray(np.minimum(np.asarray(tron), 255 - np.asarray(m)).astype(np.uint8))
    lop.paste(toi + (255,), (0, 0), Image.fromarray(np.minimum(np.asarray(tron), np.asarray(m)).astype(np.uint8)))
    # vệt sáng trên trái
    hl = Image.new("L", lop.size, 0); ImageDraw.Draw(hl).ellipse((x-r*0.85, y-r*0.85, x-r*0.05, y-r*0.15), fill=255)
    lop.paste(sang + (255,), (0, 0), Image.fromarray(np.minimum(np.asarray(hl), np.asarray(tron)).astype(np.uint8)))
    dl = ImageDraw.Draw(lop); dl.ellipse(hop, outline=NET + (255,), width=int(S*1.5))
    if vanh:  # nửa trước của vành
        dl.arc((x-r*2.1, y-r*0.75, x+r*2.1, y+r*0.75), 350, 550, fill=tuple(int(v) for v in goc*1.3) + (230,), width=int(S*2))
lop = lop.resize((W, H), Image.LANCZOS)
la = np.asarray(lop).astype(float)
a = (la[:, :, 3]/255*nen_f)[..., None]
xa = np.clip(1 - np.arange(W)/W, 0, 1)[None, :, None]  # càng sang trái càng hòa vào nền
a = a*(1 - 0.45*xa)
o = Image.fromarray((np.asarray(o)*(1-a) + la[:, :, :3]*a).clip(0, 255).astype(np.uint8))
o.save(ra)
