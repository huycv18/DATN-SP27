"""Vệt sáng chỉ đường trên sàn trạm (GD-206) và nút X đóng bảng (GD-205). Hàm vẽ lấy từ 32-ui-dien-thoai/manh.py.
python -B -X utf8 ve_chi_duong.py [ảnh trạm.png] -> xuat/, có ảnh trạm thì ra thêm to-chi-duong.png"""
import sys, pathlib, json
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "32-ui-dien-thoai"))
import numpy as np, manh, ve
from manh import T, KHOI, NAVY, NGA, CHU, VIEN_NAVY, MUC, CAM
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
K = ve.S = manh.K = 4; R = D / "xuat"; BAC_DAM, BAC, BAC_SANG = "#1E8F78", "#63E6B8", "#E9FFF5"      # xanh bạc hà của dấu mục tiêu đang dùng trong trạm

def anh_sang(s, d, mam, quang=9):      # d: khoảng cách tới nét. Ba lớp như dải đèn ở bến: quầng hắt ra sàn, mép đậm, lõi sáng. Mép run nhẹ theo tay
    g = np.random.default_rng(mam); n = gaussian_filter(g.normal(size=s.X.shape), 14); n = n / n.std() * .45; e = np.minimum(s.w / 2 - np.abs(s.X), s.h / 2 - np.abs(s.Y)); s.phu(np.exp(-np.maximum(d, 0) / quang * 1.5) * np.clip(e / 7, 0, 1), BAC, .4)
    s.phu(s.aa(d + n), BAC_DAM, .95); s.phu(s.aa(d + 1.7 + n), BAC, .98); s.phu(s.aa(d + 4.2 + n), BAC_SANG, 1)
def vet():      # một vệt, đầu tròn ở +x, đuôi vuốt nhọn, 0,72 x 0,26 u
    s = T(-50, -26, 50, 26, 3); t = np.clip((s.X + 34) / 62, 0, 1); anh_sang(s, np.hypot(s.X - np.clip(s.X, -34, 28), s.Y) - (1.2 + 9.8 * t ** 1.15), 5); return s.xong()
def dich():      # chỗ đứng ở đích: bốn góc ngàm, 1,6 x 1,6 u
    s = T(-92, -92, 92, 92, 4); d = np.full(s.X.shape, 99.)
    for x in (-1, 1):
        for y in (-1, 1): d = np.minimum(d, s.doan([(x * 70, y * 30), (x * 70, y * 56), (x * 56, y * 70), (x * 30, y * 70)]) - 8)
    anh_sang(s, d, 8, 12); return s.xong()
def nut_x(tt):      # 56 x 56 px màn, cùng miếng vải navy viền sáng của nút Dash
    b = tt == "bam"; s = T(-32, -32, 32, 34, 6); y = 1.5 if b else 0; o = s.hop(-26, -26 + y, 26, 26 + y, 13, .5)
    s.phu(s.aa(s.hop(-26, -26, 26, 26, 13, .5, 1, 4 if not b else 2) - 1), "#0C0E24", .5); s.phu(s.aa(o - 2.6), KHOI); s.vai(o, "#3A4590" if tt == "tro" else "#12163C" if b else NAVY, "#10143A"); s.vong(o, 1.6, 2.6, CAM if tt == "tro" else CHU)
    for sau in (7,): s.phu(s.aa(np.abs(o + sau) - .6) * (np.mod(s.X + s.Y, 7) < 4.2), VIEN_NAVY, .7)      # đường may
    x = np.minimum(s.doan([(-9.5, -9.5 + y), (9.5, 9.5 + y)]), s.doan([(9.5, -9.5 + y), (-9.5, 9.5 + y)])) - 3.1; s.phu(s.aa(x - 2.2), KHOI); s.phu(s.aa(x), NGA, giay=2.); return s.xong()

def tren_san(o, im, x, z, gx, gz, to, mo):      # đặt miếng sàn: im vẽ theo mặt sàn 432 px/u, (gx, gz) là hướng đi trong thế giới
    n = np.hypot(gx, gz); gx, gz = gx / n, gz / n; c = 108 * .5 ** .5; f = lambda a, b: ((a - b) * c, -(a + b) * 54); (ax, ay), (bx, by) = f(gx, gz), f(-gz, gx); q = to / 432; M = np.array([[ax * q, bx * q], [ay * q, by * q]]); w, h = im.size
    if mo < 1: im = im.copy(); im.putalpha(im.getchannel("A").point(lambda v: round(v * mo)))
    e = np.abs(M) @ np.array([w, h]) / 2 + 2; W, H = int(np.ceil(e[0] * 2)), int(np.ceil(e[1] * 2)); V = np.linalg.inv(M); t = np.array([w / 2, h / 2]) - V @ np.array([W / 2, H / 2]); L = im.convert("RGBa").transform((W * 3, H * 3), Image.AFFINE, (V[0, 0] / 3, V[0, 1] / 3, t[0], V[1, 0] / 3, V[1, 1] / 3, t[1]), Image.BICUBIC).resize((W, H), Image.BOX).convert("RGBA"); o.alpha_composite(L, (round(x - W / 2), round(z - H / 2)))

if __name__ == "__main__":
    R.mkdir(exist_ok=True); X = {"chi-vet": vet(), "chi-dich": dich(), **{f"nut-dong-{t}": nut_x(t) for t in ("thuong", "tro", "bam")}}
    CO = {"chi-vet": .5, "chi-dich": .5, "nut-dong-thuong": .75, "nut-dong-tro": .75, "nut-dong-bam": .75}      # vệt: 216 px một u. nút: nét gấp 3 cho iPhone
    for k, i in X.items(): i.convert("RGBa").resize((round(i.width * CO[k]), round(i.height * CO[k])), Image.LANCZOS).convert("RGBA").save(R / f"{k}.webp", quality=92, method=6)
    print({f.name: (Image.open(f).size, f.stat().st_size) for f in sorted(R.glob("*.webp"))})
    if len(sys.argv) > 1:
        o = Image.open(sys.argv[1]).convert("RGBA"); c = 108 * .5 ** .5; P = [(925, 640), (1010, 660), (1150, 730), (1255, 790), (1250, 860), (1190, 925)]      # đường đi thử trên ảnh, px
        P = np.array(P, float); P = np.vstack([P[0], *[np.array([a * .75 + b * .25, a * .25 + b * .75]) for a, b in zip(P, P[1:])], P[-1]]); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; dai = 108 * .7; n = 0
        for u in np.arange(10, L[-1] - 80, 74):
            x, y = np.interp(u, L, P[:, 0]), np.interp(u, L, P[:, 1]); x2, y2 = np.interp(u + 14, L, P[:, 0]), np.interp(u + 14, L, P[:, 1]); a, b = (x2 - x) / c, -(y2 - y) / 54; tren_san(o, X["chi-vet"], x, y, (a + b) / 2, (b - a) / 2, 1, .45 + .55 * max(0, np.cos(n * 1.1 - 2.4)) ** 2); n += 1
        tren_san(o, X["chi-dich"], *P[-1], 1, 0, 1, 1); q = Image.new("RGB", (1920, 1330), "#5A5570"); q.paste(o.convert("RGB"), (0, 0)); x = 30
        for t in ("thuong", "tro", "bam"): i = Image.open(R / f"nut-dong-{t}.webp"); q.paste(i, (x, 1100), i); j = i.resize((64, 66), Image.LANCZOS); q.paste(j, (x + 205, 1130), j); x += 300
        for t in ("chi-vet", "chi-dich"): i = Image.open(R / f"{t}.webp"); q.paste(i, (x, 1100), i); x += i.width + 30
        q.save(D / "to-chi-duong.png")
