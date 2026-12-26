"""Soi ranh lớp quanh các chỗ vá trước khi dựng, không ghi file cảnh. Trái: tranh đã vá. Phải: tô màu từng lớp. Chạy ở art/C/20-boi-canh: python soi_va.py C2 <thư mục ra>"""
import sys; sys.path.insert(0, "."); import numpy as np, tach_cinder as C; from PIL import Image; from scipy import ndimage as nd
CHO = {"C3": {"goc-dong-nam": (2380, 640, 2800, 1020), "goc-dong-bac": (1780, 160, 2240, 560), "goc-tay-bac": (640, 900, 900, 1280), "ban": (1230, 1320, 1500, 1560)}, "C5": {"sap-nam": (1060, 1380, 1700, 1780), "sap-bac": (480, 900, 1000, 1400), "D1-phai": (2040, 1000, 2300, 1400), "V4": (2240, 780, 2600, 1120)}, "C2": {"tru-bac": (1080, 2060, 1260, 2300), "tru-nam": (1370, 2260, 1560, 2520), "D1": (2100, 640, 2720, 1240), "D2": (3140, 480, 3800, 1110), "dau-vach": (3700, 840, 4060, 1320), "do-vach-1": (1240, 1500, 1960, 1900), "do-vach-2": (1560, 1240, 2240, 1720), "goc": (2620, 330, 3260, 900), "N6": (1000, 1600, 1360, 2020)}, "C6": {"chan-ong": (2660, 1000, 2820, 1120), "D3": (1780, 290, 2320, 760), "dau-vach": (2660, 860, 2920, 1220), "V4": (820, 1000, 1140, 1420), "binh-bac": (880, 1080, 1240, 1500), "binh-nam": (1400, 1560, 1760, 1900)}, "C7": {"tam-chan-nam": (1740, 1340, 1920, 1580), "goc-C6": (2160, 1560, 2700, 1960), "tam-chan": (1380, 1000, 1840, 1440)}}
ma, ra_ = sys.argv[1:3]; k, a, ra, _ = C.chuan(ma); g = np.random.default_rng(4); mau = {t: g.integers(70, 255, 3) for t in ra}
for ten, (x0, y0, x1, y1) in CHO[ma].items():
    z = np.s_[y0:y1, x0:x1]; b = a[z]; o = b.astype(np.float32); co = []
    for t, m in ra.items():
        m = m[z]
        if m.any(): e = m & ~nd.binary_erosion(m); o[m] = o[m] * .65 + mau[t] * .35; o[e] = mau[t]; co.append(t)
    im = Image.fromarray(np.hstack([b, np.uint8(np.clip(o, 0, 255))])); n = max(1, 1900 // im.width); im.resize((im.width * n, im.height * n), Image.LANCZOS).save(f"{ra_}/{ma}-{ten}.jpg", quality=88); print(ten, co)
for t, (m, v) in C.KHUAT.items(): print("khuất:", t, int(m.sum()), "px")
print([t for t in ra if not t.startswith(("PH-", "CUM"))])
