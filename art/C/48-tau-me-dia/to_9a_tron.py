"""9A vành trơn, không có khoang (GD-207, Lead 2026-12-31). python -B -X utf8 to_9a_tron.py -> 9a-tron-bay.png, 9a-tron-phong.png"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from khung_thap import CAO, KIEU, chieu, xoay
from to_khuyet import nen
from to_trinh import D, lay
W, H, K, DX, DY = 1920, 1080, .8, 330, 130; ng, tr, ho, nua, _ = KIEU["t1"]; M = xoay(ng, tr); tau = lay(Image.open(D / "goc/9a-tron.png")); tau = tau.resize((round(tau.width * K), round(tau.height * K)), Image.LANCZOS)
def diem(r, a): p, s = chieu(M @ np.array([r * np.cos(a), CAO * .2, r * np.sin(a)])); return p * K + (DX, DY), s
def vet(sau):      # vệt sáng kéo từ mép vành ra, đầu nhọn và nóng nhất. sau: các vệt ở nửa xa, nằm dưới thân tàu. Vẽ gấp đôi cỡ rồi thu cho mịn
    r = np.random.default_rng(9); L = Image.new("RGB", (W * 2, H * 2)); g = ImageDraw.Draw(L); n = 30
    for i in range(n):
        a = np.radians(ho + nua + 4 + (352 - 2 * nua) * (i + .5 + r.uniform(-.3, .3)) / n); xa = (.14, .42, .8, .27, .6)[i % 5] * r.uniform(.8, 1.2); dau = max(0, xa - .62); s = diem(1, a)[1]
        if (s < 0) != sau or abs(diem(1, a)[0][0] - 945) < 50: continue      # chừa trục tháp, không thì vệt trông như tia bắn từ ăng ten
        co = 1 + .4 * s
        for u in np.linspace(0, 1, 260):
            (x, y), _ = diem(.985 + dau + (xa - dau) * u, a); b = 2 * co * (.5 + 3.1 * u ** 2) * min(1, (1 - u) * 14 + .12); m = .1 + .9 * u ** 1.7; t = max(0, u - .8) * 5; g.ellipse((2 * x - b, 2 * y - b, 2 * x + b, 2 * y + b), tuple(int((c + (e - c) * t) * m) for c, e in ((255, 255), (140, 244), (48, 214))))
    L = L.resize((W, H), Image.LANCZOS); f = lambda i: np.asarray(i, "f4"); return f(L) * 1.15 + f(L.filter(ImageFilter.GaussianBlur(5))) * .9 + f(L.filter(ImageFilter.GaussianBlur(20))) * .9
def canh(phong):
    o = np.asarray(nen(W, H), "f4")
    if phong: o = o + vet(True)
    o = Image.fromarray(o.clip(0, 255).astype("u1")); o.paste(tau, (DX, DY), tau)
    return Image.fromarray((np.asarray(o, "f4") + vet(False)).clip(0, 255).astype("u1")) if phong else o
canh(False).save(D / "9a-tron-bay.png"); canh(True).save(D / "9a-tron-phong.png")
