"""ART-76: khối căn Cảng lúc giao thương, xoay chéo 45 độ (Lead chốt 2026-12-24), 13 x 8 u, đúng BO_CUC của trade/so-tam.mjs. u lên phải, v lên trái.
python -B -X utf8 khoi_cang.py   -> gpt/CANG/khoi.png (đưa GPT), gpt/CANG/nen.png (phần ngoài), khoi-CANG.png (có khung va chạm để soi)"""
import json, re, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import khoi_ben as K
D = Path(__file__).resolve().parent; W, H = 1920, 1080; U = 1080 / 13; R = 2 ** -.5; RA = D / "gpt/CANG"
P = lambda u, v, h=0.: (W / 2 + (u - v) * R * U, H / 2 - (u + v) / 2 * U - h * R * U)
K.sx = lambda u, v, h: tuple(c * K.S for c in P(u, v, h + 2.)); K.To.__init__.__defaults__ = (W, H)
HU, HV, DAY, CUA = 6.5, 4., .3, 1.75; DOCK = [(2.6, 2.6), (5, 0), (2.6, -2.6)]; QUAY = [(-3.1, 1.1), (-3.1, 0), (-3.1, -1.1)]; CHAN = [(-4.6, 0, .5, .5), (-3.1, 0, .3, 1.4), (-3.1, -2.4, .4, .3), (-5.2, 3.1, .35, .35), (-5.3, -1.7, .35, .35)]
def tu_ma():
    """Số phải khớp file của game, lệch là dừng."""
    t = (D.parents[2] / "projects/game-moi/greybox-web/src/trade/so-tam.mjs").read_text("utf8"); so = lambda k: json.loads(re.search(k + r": (\[.*\]),", t)[1]); assert [tuple(v) for v in so("docks")] == DOCK and [tuple(v) for v in so("counter")] == QUAY and [tuple(v) for v in so("chan")] == CHAN, "BO_CUC đã đổi"
def cum(ten, g, *hop, ong=()): c = K.Cum(ten, g); [c.hop(*h) for h in hop]; [c.ong(*o) for o in ong]; return c
def cac():
    X = lambda u, v, a, b, h0, h1, k=1.: (u - a, u + a, v - b, v + b, h0, h1, k); m = []
    m.append(cum("Đế phòng", 96, (-HU - DAY, HU + DAY, -HV - DAY, HV + DAY, -.55, -.02, .7))); m.append(cum("Sàn", 112, (-HU, HU, -HV, HV, -.02, 0.)))
    d1, d2, d3 = DOCK[0][0], DOCK[1][1], DOCK[2][0]
    xa = [(-HU - DAY, d1 - CUA, HV, HV + DAY, 0, 1.4), (d1 + CUA, HU + DAY, HV, HV + DAY, 0, 1.4), (HU, HU + DAY, d2 + CUA, HV, 0, 1.4), (HU, HU + DAY, -HV, d2 - CUA, 0, 1.4)]; gan = [(-HU - DAY, -HU, -HV, HV, 0, .4), (-HU - DAY, d3 - CUA, -HV - DAY, -HV, 0, .4), (d3 + CUA, HU + DAY, -HV - DAY, -HV, 0, .4)]
    m.append(cum("Vách xa", 214, *xa)); m.append(cum("Vách gần", 206, *gan)); tr = .22
    m.append(cum("Trụ cửa neo", 236, *[X(d1 + s * CUA, HV + .15, tr, tr + .06, 0, 1.75) for s in (-1, 1)], *[X(HU + .15, d2 + s * CUA, tr + .06, tr, 0, 1.75) for s in (-1, 1)], *[X(d3 + s * CUA, -HV - .15, tr, tr + .06, 0, .8) for s in (-1, 1)], X(-HU - .1, HV + .1, .3, .3, 0, 1.7), X(HU + .1, HV + .1, .3, .3, 0, 1.7), X(HU + .1, -HV - .1, .3, .3, 0, .75), X(-HU - .1, -HV - .1, .3, .3, 0, .6)))
    # tay neo ôm hai đầu tàu, chìa ra ngoài, chỗ tàu nằm giữa để trống
    m.append(cum("Tay neo", 168, *[X(d1 + s * CUA, HV + 1.15, .13, .8, -.05, .3) for s in (-1, 1)], *[X(HU + 1.15, d2 + s * CUA, .8, .13, -.05, .3) for s in (-1, 1)], *[X(d3 + s * CUA, -HV - 1.15, .13, .8, -.05, .3) for s in (-1, 1)], *[X(d1 + s * CUA, HV + 2.05, .24, .2, -.1, .55, 1.15) for s in (-1, 1)], *[X(HU + 2.05, d2 + s * CUA, .2, .24, -.1, .55, 1.15) for s in (-1, 1)], *[X(d3 + s * CUA, -HV - 2.05, .24, .2, -.1, .55, 1.15) for s in (-1, 1)]))
    u, v = -4.6, 0; m.append(cum("Máy chế", 196, X(u, v, .62, .62, 0, .16, .8), X(u, v, .56, .56, .16, .95), X(u, v, .44, .44, .95, 1.35, 1.05), X(u, v, .3, .3, 1.35, 1.4, .3), (u + .56, u + .6, v - .4, v + .4, .35, .7, .4), ong=[((u - .15, v + .56, 1.05), (u - .15, v + .7, 1.05), .3, 1.1, 14), ((u - .5, v - .5, .2), (u - .5, v - .5, 1.5), .08, .9), ((u - .5, v + .5, .2), (u - .5, v + .5, 1.5), .08, .9), ((u - .5, v - .5, 1.5), (u - .5, v + .5, 1.5), .08, .9)]))
    m.append(cum("Quầy ba ô", 182, *[X(a, b, .4, .4, 0, .5) for a, b in QUAY], X(-3.1, 0, .38, 1.5, 0, .44, .85), ong=[((a, b, .5), (a, b, .53), .27, 1.35, 18) for a, b in QUAY]))
    m.append(cum("Kệ cất", 150, X(-3.1, -2.4, .5, .4, 0, .5), X(-3.33, -2.4, .2, .3, .5, .51, .35), X(-2.87, -2.4, .2, .3, .5, .51, .35))); m.append(cum("Bình làm mát", 172, X(-5.2, 3.1, .42, .42, 0, .12, .8), ong=[((-5.2, 3.1, .12), (-5.2, 3.1, .8), .36, 1., 14), ((-5.2, 3.1, .95), (-5.2, 3.1, 1.0), .28, 1.3, 14)])); m.append(cum("Khay chất thải", 120, X(-5.3, -1.7, .45, .45, 0, .3), X(-5.3, -1.7, .36, .36, .3, .31, .3)))
    m.append(cum("Bảng đơn trên vách", 230, (-4.9, -3.3, HV - .12, HV, .45, 1.25), (-4.8, -3.4, HV - .15, HV - .12, .55, 1.15, .45))); m.append(cum("Đèn vách", 250, (-2.2, -1.0, HV - .08, HV, .95, 1.1), (5.0, 6.0, HV - .08, HV, .95, 1.1), (HU - .08, HU, 2.4, 3.4, .95, 1.1), (HU - .08, HU, -3.4, -2.4, .95, 1.1)))
    return m
def san(g):
    """Chi tiết phẳng trên sàn: ray từ ba ô quầy tới ba dock, vòng đậu, mép sáng."""
    S = K.S; duong = lambda q, w, c: g.line([tuple(t * S for t in P(*p)) for p in q], fill=c, width=round(w * S), joint="curve")
    for q in ([(-2.6, .35), (2.3, .35), (2.5, .43), (2.6, .65), (2.6, 2.05)], [(-2.6, 0), (4.45, 0)], [(-2.6, -.35), (2.3, -.35), (2.5, -.43), (2.6, -.65), (2.6, -2.05)]): duong(q, 7, (236, 178, 128))
    for d in DOCK: duong([(d[0] + .5 * np.cos(t), d[1] + .5 * np.sin(t)) for t in np.linspace(0, 6.3, 50)], 5, (160, 215, 255))
    duong([(-HU + .08, -HV + .08), (HU - .08, -HV + .08), (HU - .08, HV - .08), (-HU + .08, HV - .08), (-HU + .08, -HV + .08)], 4, (140, 190, 255))
def ngoai():
    """Bến Ember và mái Cradle, tối dần ra mép để tàu nổi."""
    k = U / (1080 / 11.4); a = Image.open(D / "canh-ben/canh-chot.png").convert("RGB"); w, h = W / k, H / k; x, y = 1480, 940; im = np.asarray(a.crop((round(x), round(y), round(x + w), round(y + h))).resize((W, H), Image.LANCZOS), np.float32); Y, X = np.mgrid[:H, :W]
    d = np.hypot((X - W / 2) / 900, (Y - H / 2) / 560); l = im @ np.array((.299, .587, .114)); im = im * .62 + (l[..., None] * np.array((.78, .76, 1.25))) * .38; return Image.fromarray(np.uint8(np.clip(im * (.62 - .3 * np.clip(d - .55, 0, 1))[..., None], 0, 255)))
if __name__ == "__main__":
    tu_ma(); RA.mkdir(parents=True, exist_ok=True); n = ngoai(); n.save(RA / "nen.png"); t = K.To(W, H); trong = t.a.copy(); ms = cac()
    for c in ms: [t.mat(p, m) for p, m in c.m]
    im = Image.fromarray(t.a); che = t.z > -1e8; g = ImageDraw.Draw(im); q = np.array(im); san(g); s = np.asarray(im); t2 = K.To(W, H); [t2.mat(p, m) for c in ms if c.ten not in ("Đế phòng", "Sàn") for p, m in c.m]; q = np.where((t2.z < -1e8)[..., None], s, q); b = np.asarray(n.resize((W * K.S, H * K.S), Image.LANCZOS)); q = np.where(che[..., None], q, b); o = Image.fromarray(np.uint8(q)).resize((W, H), Image.LANCZOS); o.save(RA / "khoi.png"); d = ImageDraw.Draw(o)
    for u, v, a, b_ in CHAN: d.polygon([P(u + i * a, v + j * b_) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], outline=(80, 255, 160), width=2)
    for i, (u, v) in enumerate(DOCK): f = [(0, 1), (1, 0), (0, -1)][i]; c = (u + f[0] * 1.6, v + f[1] * 1.6); a, b_ = (.6, 1.2) if i == 1 else (1.2, .6); d.polygon([P(c[0] + x * a, c[1] + y * b_) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))], outline=(255, 220, 90), width=3)
    o.save(D / "khoi-CANG.png")
