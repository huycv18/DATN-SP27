"""Bảy chỗ hỏng trên tàu và mảnh còn lại sau khi chữa (GD-183, đợt 84). Lớp đè lên hình tàu đang có, mảnh cắt từ goc/hong.webp, phần nhuộm vẽ bằng code.
Mọi lớp cùng khung KH, tàu đặt ở (LX, LY). Tàu quay hướng kia (_doc) thì lật ngang cả khung.
python -B -X utf8 hong.py -> xuat/tau/<tàu>-<món>-hong.webp, -lanh.webp, tau.json, to-hong.png"""
import json, sys, pathlib
import numpy as np
from mon import *
from PIL import ImageOps, ImageFilter
LX, LY, KH = 72, 104, (460, 372); E45 = ANH / "tam-concept/E/45"
P = cat("hong.webp", [4, 4], ["lo", "hoi", "lua", "xac", "vai", "tam", "moc", "chop"])
TAU = {"TA01": dict(lo=(184, 128), kinh=(87, 112, 38, 32), mui=(26, 158), duoi=(246, 44), den=(118, 94), co=1.), "TA02": dict(lo=(163, 118), kinh=(95, 107, 32, 25), mui=(26, 172), duoi=(222, 40), den=(84, 151), co=.92)}
_x = np.asarray(P["xac"], "f4").copy(); _x[..., :3] = np.clip(_x[..., :3] * 1.12 + 14, 0, 255); XAC = Image.fromarray(_x.astype("uint8"))
def khung(): return Image.new("RGBA", KH)
def dat(o, i, x, y, rong, goc=0, lat=False):      # x, y: tâm, tọa độ trên hình tàu
    i = ImageOps.mirror(i) if lat else i; k = rong / i.width; i = i.convert("RGBa").resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).convert("RGBA"); i = i.rotate(goc, Image.BICUBIC, expand=True) if goc else i; l = khung(); l.paste(i, (round(x + LX - i.width / 2), round(y + LY - i.height / 2))); o.alpha_composite(l)
def mat(t): i = Image.open(E45 / f"PORT-{t}.webp").convert("RGBA"); o = khung(); o.paste(i, (LX, LY)); return o
XY = np.mgrid[:KH[1], :KH[0]].astype("f4"); Y, X = XY[0] - LY, XY[1] - LX; RG = np.random.default_rng(3); SAN = gaussian_filter(RG.normal(size=KH[::-1]), 5); SAN /= SAN.std()
def mau(o, m, c, a=1.): l = Image.new("RGBA", KH, c); l.putalpha(Image.fromarray(np.clip(m * a * 255, 0, 255).astype("uint8"))); o.alpha_composite(l)
def min_(o, f): l = Image.new("RGBA", (KH[0] * 4, KH[1] * 4)); f(ImageDraw.Draw(l)); o.alpha_composite(l.convert("RGBa").resize(KH, Image.LANCZOS).convert("RGBA"))      # vẽ gấp bốn rồi thu, nét hết răng cưa
def day_(o, p, r, c, vien=None):      # nét to theo đường gãy
    p = [((x + LX) * 4, (y + LY) * 4) for x, y in p]
    def f(d): vien and d.line(p, fill=vien, width=(r + 4) * 4, joint="curve"); d.line(p, fill=c, width=r * 4, joint="curve")
    min_(o, f)
def vong(o, x, y, r, c, bong): e = lambda a, b, u, v: tuple(4 * q for q in (x + LX + a, y + LY + b, x + LX + u, y + LY + v)); min_(o, lambda d: (d.ellipse(e(-r - 2, -r - 2, r + 2, r + 2), fill="#1D2045"), d.ellipse(e(-r, -r, r, r), fill=bong), d.ellipse(e(-r, -r, r * .6, r * .55), fill=c)))
def thoi(o, x, y, dai, day, g, c):      # một mảnh lửa hình thoi viền mực
    u, v, t = np.array([np.cos(g), -np.sin(g)]), np.array([np.sin(g), np.cos(g)]), np.array([x + LX, y + LY]); f = lambda a, b: [tuple(4 * q) for q in (t + u * a, t + v * b, t - u * a, t - v * b)]; min_(o, lambda d: (d.polygon(f(dai + 5, day + 3), fill="#1D2045"), d.polygon(f(dai, day), fill=c)))
def dien(t):
    v = TAU[t]; k = v["co"]; g = mat(t); al = np.asarray(g.getchannel("A"), "f4") / 255; muc = 1 - np.clip((78 - np.asarray(g.convert("L"), "f4")) / 34, 0, 1); H, L = {}, {}; x, y = v["lo"]
    H["va"] = o = khung(); dat(o, P["hoi"], x + 62 * k, y + 44 * k, 128 * k); dat(o, P["lo"], x, y, 62 * k, -18); L["va"] = o = khung(); dat(o, P["tam"], x, y, 58 * k, 12)
    x, y = v["duoi"]; H["cap"] = o = khung(); day_(o, [(x - 10, y + 2), (x + 12, y - 4), (x + 24, y - 22), (x + 44, y - 18), (x + 58, y - 34)], 4, "#E2C08C", "#1D2045"); [day_(o, [(x + 24, y - 20), (x + 24 + a, y - 20 + b)], 3, "#E2C08C") for a, b in ((16, 10), (-14, -8), (2, 18), (-6, -16))]; dat(o, XAC, x + 82, y - 52, 112)
    L["cap"] = o = khung(); day_(o, [(x - 12, y + 3), (x + 58, y - 36)], 8, "#FFC94A", "#1D2045"); dat(o, XAC, x + 82, y - 52, 112)
    x, y, rx, ry = v["kinh"]; q = np.hypot((X - x) / rx, (Y - y) / ry); m = np.clip((1.02 - q) * 12, 0, 1); H["loc"] = o = khung(); mau(o, m, "#8C7C6B"); mau(o, m * (SAN > .35), "#6B5D52"); mau(o, m * (SAN < -.9), "#B3A28C"); mau(o, np.clip(1 - np.abs(q - 1.03) * rx / 2.2, 0, 1), "#1D2045")
    [vong(o, x + a * k, y - ry - b * k, c * k, "#B9A68E", "#8C7C6B") for a, b, c in ((-6, 8, 13), (-24, 22, 10), (-38, 38, 7))]; L["loc"] = o = khung(); mau(o, m * (np.abs((X - x) * .8 + (Y - y) * .6 + 8) < 3.4) * (q < .8), "#FFFFFF", .95); mau(o, m * (np.abs((X - x) * .8 + (Y - y) * .6) < 1.6) * (q < .8), "#FFFFFF", .95)
    x, y = v["mui"]; r = np.hypot((X - x) * .86, (Y - y) * 1.1) + SAN * 3.5; H["nhiet"] = o = khung(); mau(o, al * muc * np.clip((92 - r) / 8, 0, 1), "#1B1420", .93); mau(o, al * muc * np.clip((62 - r) / 5, 0, 1), "#C62A18"); mau(o, al * muc * np.clip((44 - r) / 5, 0, 1), "#FF6A1E"); mau(o, al * muc * np.clip((26 - r) / 5, 0, 1), "#FFD45A")
    [dat(o, P["lua"].crop((0, int(P["lua"].height * .6), int(P["lua"].width * .28), P["lua"].height)), x + a, y + b, c * k, d) for a, b, c, d in ((22, -26, 30, 40), (48, -36, 24, 30), (4, -8, 22, 60))]; r0 = np.hypot((X - x) * .86, (Y - y) * 1.1); g_ = np.arctan2(Y - y, X - x); L["nhiet"] = o = khung(); mau(o, al * muc * np.clip((78 - r0) / 2, 0, 1), "#1D2045"); mau(o, al * muc * np.clip((74 - r0) / 2, 0, 1), "#5B53C2"); mau(o, al * muc * np.clip((74 - r0) / 2, 0, 1) * (Y > y - (X - x) * .32 + 8), "#3F3A94"); mau(o, al * muc * (r0 < 72) * np.clip(1.6 - np.abs(np.mod(r0 + 4 * np.abs(np.sin(g_ * 9)), 18) - 9) / 1., 0, 1), "#1D2045", .7); mau(o, al * muc * np.clip(4.6 - np.abs(r0 - 52 - 6 * (np.abs(np.mod(g_ * 7, 2) - 1) * 2 - 1)), 0, 1), "#F6EBDD")
    H["pin"] = o = khung(); mau(o, al, "#14162E", .72); x, y = v["den"]; q = np.hypot(X - x, Y - y); mau(o, np.clip(1 - q / 26, 0, 1) ** 1.5, "#FFC94A", .8); mau(o, np.clip(9 - q, 0, 1), "#1D2045"); mau(o, np.clip(7 - q, 0, 1), "#FFF3B0"); L["pin"] = o = khung()
    for x, y in (v["den"], (v["kinh"][0], v["kinh"][1])): mau(o, np.clip(1 - np.hypot(X - x, Y - y) / 60, 0, 1) ** 2, "#FFE9A0", .75)
    x, y = v["duoi"]; H["day"] = o = khung(); mau(o, al * np.clip((52 - np.hypot(X - x, Y - y) + SAN * 4) / 8, 0, 1), "#1B1420", .8); dat(o, P["lua"].crop((0, int(P["lua"].height * .6), int(P["lua"].width * .28), P["lua"].height)), x + 14, y - 8, 46, 6); [thoi(o, x + a, y - b, c, e, np.radians(h_), f_) for a, b, c, e, h_, f_ in ((48, 14, 17, 7, 14, "#FFD45A"), (40, 40, 16, 7, 50, "#FF9A2E"), (74, 40, 20, 8, 32, "#FFD45A"), (88, 12, 15, 6, 6, "#FF9A2E"), (66, 70, 15, 6, 58, "#FFD45A"), (104, 62, 14, 6, 34, "#FF9A2E"))]; L["day"] = o = khung(); u, w = (X - x) * .87 - (Y - y) * .5, (X - x) * .5 + (Y - y) * .87
    for a, b, c in ((104, 15, "#1D2045"), (100, 12.5, "#62DDEB"), (74, 8, "#EAFBFF")): mau(o, np.clip((1 - np.clip(u / a, 0, 1)) ** .7 * b - np.abs(w), 0, 1) * (u > -6) * (u < a), c)
    x, y, rx, ry = v["kinh"]; H["te"] = o = khung(); dat(o, P["vai"], x + rx * .42, y - ry * .05, rx * 3.05, 6); x, y = v["lo"]; day_(o, [(x - 16, y - 12), (x + 16, y + 12)], 11, "#F6EBDD", "#1D2045"); day_(o, [(x + 15, y - 14), (x - 15, y + 14)], 11, "#F6EBDD", "#1D2045"); day_(o, [(x - 15, y - 11), (x + 15, y + 11)], 10, "#F6EBDD"); L["te"] = khung(); return g, H, L
nhin = lambda g, l, k: (lambda o: (o.alpha_composite(l) if k != "cap" else (n := l.copy(), n.alpha_composite(g), o.paste(n)), o)[1])(g.copy())      # khối xác và dây nằm sau tàu
if __name__ == "__main__":
    (D / "xuat/tau").mkdir(parents=True, exist_ok=True); o = Image.new("RGB", (1760, 1700), "#3A3350"); d = ImageDraw.Draw(o); C = 215; LE = 24; y0 = 34; [chu(d, LE + 100 + n * C, 20, t, 17) for n, t in enumerate(["Tàu lành"] + list(MON.values()))]
    for r, t in enumerate(TAU):
        g, H, L = dien(t)
        for a, b in (("hong", H), ("lanh", L)):
            for k, i in b.items(): i.getbbox() and i.save(D / f"xuat/tau/{t}-{k}-{a}.webp", quality=90, alpha_quality=100, method=6)
        for h, (nh, b) in enumerate((("hỏng", H), ("vừa chữa", L))):
            y = y0 + (r * 2 + h) * 190
            for n, k in enumerate([None] + list(MON)): i = g if k is None else nhin(g, b[k], k); j = i.resize((C, round(KH[1] * C / KH[0])), Image.LANCZOS); (h and k is None) or o.paste(j, (LE - 10 + n * C, y), j)
            h and chu(d, LE + 90, y + 90, nh, 16, "#AAB6DC")
        k56 = 56 / 232
        for h, b in enumerate((H, L)):
            y = 850 + r * 190 + h * 92
            for n, k in enumerate([None] + list(MON)): i = g if k is None else nhin(g, b[k], k); j = i.resize((round(KH[0] * k56), round(KH[1] * k56)), Image.LANCZOS); (h and k is None) or o.paste(j, (LE + 50 + n * C, y), j)
        y = 1260 + r * 215
        for n, k in enumerate([None] + list(MON)): i = g if k is None else nhin(g, H[k], k); j = i.resize((round(KH[0] * k56), round(KH[1] * k56)), Image.LANCZOS); j = j.resize((j.width * 2, j.height * 2), Image.NEAREST); o.paste(j, (LE + n * C, y), j)
    chu(d, 12, 822, "Cỡ thật trên điện thoại, tàu rộng 56 px. Hàng trên hỏng, hàng dưới vừa chữa", 17, neo="lm"); chu(d, 12, 1236, "Cỡ 56 px phóng gấp đôi, chỉ tàu hỏng", 17, neo="lm"); o.save(D / "to-hong.png")
    (D / "xuat/tau/tau.json").write_text(json.dumps(dict(ghi_chu="GD-183. px của hình tàu trong tam-concept/E/45. Khung lớp rong x cao, góc trên trái hình tàu nằm ở (tauX, tauY) của khung. Bản _doc: lật ngang cả khung và tàu. cap: lớp vẽ sau tàu, còn lại vẽ trước.", rong=KH[0], cao=KH[1], tauX=LX, tauY=LY, tau=list(TAU), mon=list(MON)), ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")
