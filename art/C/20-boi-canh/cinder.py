"""ART-68: các phòng còn lại của Station Cinder, vẽ kín khung. Số theo boi-canh-tung-noi.md mục 1.1, 3.2, 6.
Mỗi phòng một khổ riêng nhưng chung một hệ tọa độ. Hình dẫn = hình phòng của game + khối cụm máy + khối nóc, vỏ ngoài + phần đã vẽ xong ở phòng trước.
Hai lượt: lượt rộng (ô 2880 x 1620, phủ cả ngoài vách) rồi lượt nét (ô 1920 x 1080, chỉ trong phòng), lượt nét vẽ đè lên lượt rộng.
python -B -X utf8 cinder.py dan C3      -> gpt/C3/kho.png, hình dẫn cả khổ
python -B -X utf8 cinder.py ve C3       -> chạy hết các ô qua hàng đợi chung, ghép dần
python -B -X utf8 cinder.py xong C3     -> C3-kin.png và các khung camera có người"""
import json, subprocess, sys
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy import ndimage as nd
import khoi_phong as P
import khop_khung as KH
from khoi_ember import Mon, Canh, BAC, DONG
from khung_phong import BANG
D, R, U = P.D, P.R, 1080 / 11.4; GOC = P.GOC
# khoảng tâm camera (đã kẹp theo bảng khung biên), tâm các ô rộng và ô nét
PHONG = {
    "C2": dict(x=(8.4, 39.6), y=(.4, 11.6), rong=[(14, 7.5), (24.5, 7), (35, 6.5)], net=[(21, 6.6), (28.5, 6.6), (35.5, 6.6)]),
    "C3": dict(x=(8.4, 23.4), y=(12.4, 23.6), rong=[(12, 17), (20, 17.5)], net=[(13, 17.6), (19.5, 18.6)]),
    "C5": dict(x=(26.8, 39.6), y=(12.4, 23.6), rong=[(29.5, 17), (37, 17.5)], net=[(30.5, 17.6), (36, 18.6)]),
    "C6": dict(x=(40.4, 55.6), y=(.4, 11.6), rong=[(44, 6), (52, 6.5)], net=[(45, 6.6), (51.5, 6.8)]),
    "C7": dict(x=(56.4, 63.6), y=(.4, 23.6), rong=[(59, 5), (59.5, 18)], net=[(60, 5.5), (60.5, 12), (60.5, 18.5)]),
}
HOP = {"KHO": (0, 8, 12, 24), "C1": (0, 8, 0, 12), "C2": (8, 40, 0, 12), "C3": (8, 24, 12, 24), "C4": (24, 26, 12, 24), "C5": (26, 40, 12, 24), "PHU": (40, 56, 12, 24), "C6": (40, 56, 0, 12), "C7": (56, 64, 0, 24)}
KHE = {"C3": [("C2", (10, 13, 8, 12))], "C5": [("C2", (27, 33, 7, 12))], "C6": [("C2", (36, 40, 3, 9))], "C7": [("C6", (53, 56, 8.5, 11.5))]}      # lối thông: thấy sàn phòng bên một đoạn
cam = lambda x, y: (min(61, max(3, x)), min(21, max(3, y)))


class Kho:
    """Khổ vẽ của một phòng, vừa đủ mọi khung camera."""
    def __init__(s, ma):
        p = PHONG[ma]; s.ma, s.p = ma, p; ts = [cam(x, y) for x in p["x"] for y in p["y"]]; a = [x - y for x, y in ts]; b = [x + y for x, y in ts]; s.ox = -(min(a) * U * R - 960) + 20; s.oy = max(b) * U / 2 + 540 + 20
        s.co = (round((max(a) - min(a)) * U * R + 1920 + 40), round((max(b) - min(b)) * U / 2 + 1080 + 40)); s.n = D / f"gpt/{ma}"; s.n.mkdir(parents=True, exist_ok=True)
    def can(s, x, y, h=0.): return s.ox + (x - y) * U * R, s.oy - (x + y) * U / 2 - U * R * h
    def dan(s, to, im, x, y):
        x, y = round(x), round(y); X, Y = max(0, -x), max(0, -y)
        if x < s.co[0] and y < s.co[1] and im.width > X and im.height > Y: to.alpha_composite(im, (max(0, x), max(0, y)), (X, Y))
    def mon(s, to, m): im, x, y = m.ve(); k = U / P.PX; X, Y = s.can(0, 0); (X + x * k < s.co[0] and X + (x + im.width) * k > 0 and Y + y * k < s.co[1] and Y + (y + im.height) * k > 0) and s.dan(to, im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), X + x * k, Y + y * k)
    def da(s, P_, mem=0): m = Image.new("L", s.co); ImageDraw.Draw(m).polygon([s.can(*p) for p in P_], fill=255); return m.filter(ImageFilter.GaussianBlur(mem)) if mem else m
    def o(s, tam, w, h): x, y = s.can(*tam); return round(min(max(0, x - w / 2), s.co[0] - w)), round(min(max(0, y - h / 2), s.co[1] - h))


# Bộ vỏ chung, cắt từ C1-kin.png: (x0, x1, y0, y1, độ cao mặt cắt). Lật ngang tranh là đổi chỗ hai trục x, y.
# Nóc và bờ xác tàu cắt được từ C1 quá nhỏ nên đã nới rộng một lần (gpt/bo-vo/), hai số cuối là gốc tọa độ của tranh đó.
_goc = lambda cx, cy, h: (960 - (cx - cy) * U * R, 540 + (cx + cy) * U / 2 + U * R * h)
KHE_KT = (6.2, 12.2, 12.66, 14.35, 2.3); NOC_RACH = (.2, 7.4, 14.3, 20.2, 2.3); VO_NAM = (8.6, 16.6, -3.0, -.62, 0)
NOC = (13.3, 19.3, 9.7, 23.7, 2.3, "gpt/bo-vo/noc.png", *_goc(15.5, 18.5, 2.3)); BO_XAC = (7.45, 19.45, -14.15, -4.15, 0, "gpt/bo-vo/xac-lat.png", *_goc(12, -7.5, 0)); _anh = {}


def lat(k, to, mang, dich, h, dao=False, mem=9, toi=1., so=0):
    """Lát một mảng cắt từ C1 kín vùng dich (x0, x1, y0, y1) ở độ cao h. dao = lật trục, dùng cho vách chạy theo y."""
    import kin_khung as C
    f, ox, oy = mang[5:] if len(mang) > 5 else ("C1-kin.png", C.OX, C.OY); f in _anh or _anh.update({f: Image.open(D / f).convert("RGB")}); nguon = _anh[f]; co = nguon.size; a0, a1, b0, b1, hm = mang[:5]
    if dao: nguon = nguon.transpose(Image.FLIP_LEFT_RIGHT); a0, a1, b0, b1 = b0, b1, a0, a1; ox = co[0] - ox
    la, lb = a1 - a0, b1 - b0; x0, x1, y0, y1 = dich; lop = Image.new("RGBA", k.co); o = [(i, j) for i in range(int(np.ceil((x1 - x0) / la - .02))) for j in range(int(np.ceil((y1 - y0) / lb - .02)))]
    for i, j in sorted(o, key=lambda v: -(v[0] * la + v[1] * lb)):
        X, Y = k.can(x0 + i * la, y0 + j * lb, h); SX, SY = ox + (a0 - b0) * U * R, oy - (a0 + b0) * U / 2 - U * R * hm; dx, dy = round(X - SX), round(Y - SY); v = .12
        q = [(ox + (x - y) * U * R, oy - (x + y) * U / 2 - U * R * hm) for x, y in ((a0 - v, b0 - v), (a1 + v, b0 - v), (a1 + v, b1 + v), (a0 - v, b1 + v))]; bx = [int(max(0, min(p[0] for p in q) - 40)), int(max(0, min(p[1] for p in q) - 40)), int(min(co[0], max(p[0] for p in q) + 40)), int(min(co[1], max(p[1] for p in q) + 40))]
        if bx[0] + dx > k.co[0] or bx[2] + dx < 0 or bx[1] + dy > k.co[1] or bx[3] + dy < 0: continue
        m = Image.new("L", (bx[2] - bx[0], bx[3] - bx[1])); ImageDraw.Draw(m).polygon([(p[0] - bx[0], p[1] - bx[1]) for p in q], fill=255); t = nguon.crop(bx).convert("RGBA"); t.putalpha(m.filter(ImageFilter.GaussianBlur(mem))); k.dan(lop, t, bx[0] + dx, bx[1] + dy)
    b = lop.getbbox()
    if not b: return
    m = k.da([(x0, y0, h), (x1, y0, h), (x1, y1, h), (x0, y1, h)], 3 if mem < 20 else 14).crop(b); lop = lop.crop(b); a = ImageChops.darker(lop.getchannel("A"), m); lop = lop.convert("RGB").point(lambda c: int(c * toi)).convert("RGBA"); lop.putalpha(a); to.alpha_composite(lop, b[:2])


def ngoai(k, to):
    """Phần ngoài vách, lát từ xa tới gần. Phòng ở bắc và đông: nóc cao ngang vách. Phòng ở nam và tây: nóc cắt thấp để không che người."""
    ma = k.ma; x0, x1, y0, y1 = HOP[ma]; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    # nền: bờ xác tàu, lát xen bản thường và bản lật, tối dần về phía bắc
    lat(k, to, BO_XAC, (cx - 44, cx + 40, cy - 36, cy + 44), -3, mem=34, toi=.62)
    if y0 == 0: lat(k, to, BO_XAC, (max(-2, cx - 34), cx + 35, -17.6, -3.2), 0, mem=34)
    if x1 >= 64: lat(k, to, BO_XAC, (66.4, 85, -16, 32), 0, dao=True, mem=34, toi=.8)
    kin = lambda b: b[0] - 17 < x1 and b[1] + 17 > x0
    for kk, (a, b, c, d) in sorted(((t, v) for t, v in HOP.items() if t != ma and kin(v)), key=lambda v: -(v[1][0] + v[1][1] + v[1][2] + v[1][3])):
        cao = c >= y1 or a >= x1; h = 2.3 if cao else .4; sap = kk in ("KHO", "PHU", "C4"); u = (a - (.0 if a >= x1 else .5 if a == 0 else 0), b, c, d)
        if c >= y1: lat(k, to, NOC, (a, b, c + 2.3, d + .5), h); sap and lat(k, to, NOC_RACH, (a, min(b, a + 7.2), c + 2.3, c + 8.2), h); lat(k, to, KHE_KT, (a, b, c + .5, c + 2.35), h)
        elif a >= x1: lat(k, to, NOC, (a + 2.3, b + .5, c, d), h, dao=True); lat(k, to, KHE_KT, (a + .5, a + 2.35, c, d), h, dao=True)
        else: lat(k, to, NOC, u, h, toi=.92); sap and b - a > 7 and lat(k, to, NOC_RACH, (a, a + 7.2, c, c + 5.9), h, toi=.92)
    a, b = max(0, x0 - 18), min(66.4, x1 + 18)
    if y1 >= 24: lat(k, to, KHE_KT, (a, b, 24.5, 26.35), 2.3)
    if x1 >= 64: lat(k, to, KHE_KT, (64.5, 66.35, -.5, 24.5), 2.3, dao=True)
    if y0 == 0: lat(k, to, VO_NAM, (a, b, -3.0, -.5), 0, mem=14)
    if ma in ("C2", "C3"): r = lay_c1(k); to.alpha_composite(r)


# máy dựng sẵn, đặt được lên vách bắc hoặc đông qua tf. b âm là vào trong phòng, 0 là mặt vách
def tu_day(m, a0, a1, cao, sau=.28, sang=(2,)):
    n = max(1, round((a1 - a0) / .85)); w = (a1 - a0) / n
    for i in range(n): x = a0 + i * w; h = cao[i % len(cao)]; m.hop(x + .02, x + w - .02, -sau, -.02, .1, h, .9 + .12 * (i % 2)); m.hop(x + .1, x + w - .1, -sau - .04, -sau, h * .55, h - .12, .5, .3); [m.hop(x + .12 + j * .15, x + .2 + j * .15, -sau - .04, -sau, h * .42, h * .42 + .08, 1.5 if (i + j) in sang else .5, .3) for j in range(max(1, int((w - .2) / .15)))]
def dan_ong(m, a0, a1, h, n=3, van=(), xuong=()):
    for i in range(n): r = (.17, .12, .15)[i % 3]; m.ong((a0, -.16, h - i * .38), (a1, -.16, h - i * .38), r, 1. + .08 * (i % 2)); [m.ong((x, -.16, h - i * .38), (x + .07, -.16, h - i * .38), r * 1.25, .65) for x in np.arange(a0 + .5, a1, 1.3)]
    [m.van(x, -.34, h - .38, .2) for x in van]; [m.ong((x, -.18, h - .3), (x, -.18, .05), .12, 1.1) for x in xuong]
def man3(m, a, h, to=1.1): m.hop(a - .04, a + .04, -.12, -.03, .1, h + .7, .7); [m.hop(*v, 1.45) for v in ((a - .78, a - .16, -.24, -.14, h + .04, h + .42), (a - .78, a - .16, -.24, -.14, h + .48, h + .82), (a - .08, a - .08 + to, -.3, -.18, h, h + .72))]
def bang(m, a0, a1, h0=.15, h1=1.1): m.hop(a0, a1, -.24, -.02, h0, h1, .95); m.tam([(a0, -.34, h1 - .04), (a1, -.34, h1 - .04), (a1, -.06, h1 + .24), (a0, -.06, h1 + .24)], .05, 1.35); m.hop(a0 + .08, a1 - .08, -.27, -.24, h0 + .15, h1 - .25, .5, .3)
def may_quat(m, a, w, h, r=.36, sau=.3): m.hop(a, a + w, -sau, -.02, .1, h); m.hop(a - .05, a + w + .05, -sau - .04, 0, h, h + .14, 1.08); n = max(1, int(w / (2.3 * r))); [m.quat(a + w * (i + .5) / n, -sau, h * .6, r) for i in range(n)]; [m.hop(a + .1 + i * .2, a + .22 + i * .2, -sau - .04, -sau, .2, .32, 1.4 if i == 1 else .5, .3) for i in range(int((w - .2) / .2))]
def thap(m, a0, a1, y, truc="x", quat=(), binh=(), cao=.95):
    """Dải máy thấp sát vách nam hoặc tây: bệ, hộc, ống chạy suốt lưng."""
    H = (lambda p, q, r, s, *k: m.hop(p, q, r, s, *k)) if truc == "x" else (lambda p, q, r, s, *k: m.hop(r, s, p, q, *k)); Q = (lambda a, b: (a, b)) if truc == "x" else (lambda a, b: (b, a)); H(a0, a1, y + .04, y + .6, 0, .12, .72); x = a0 + .1; i = 0
    while x < a1 - .4:
        w = min((.9, .6, 1.3, .7)[i % 4], a1 - .1 - x); h = (cao, cao * .62, cao * .85, cao * .5)[i % 4]; H(x, x + w - .06, y + .06, y + .34, .12, h, .9 + .1 * (i % 2)); H(x + .08, x + w - .14, y + .34, y + .37, .22, h - .1, .5, .3); x += w; i += 1
    m.ong((*Q(a0, y + .46), .3), (*Q(a1, y + .46), .3), .1, 1.05); m.ong((*Q(a0, y + .5), .55), (*Q(a1, y + .5), .55), .06, .95)
    for x, w in quat: H(x, x + w, y + .1, y + .72, .12, cao, 1.); [m.quat_nam(*Q(x + w * (j + .5) / 2, y + .42), cao, .22) for j in range(2)]
    for x in binh: [(m.ong((*Q(x + d, y + .42), .12), (*Q(x + d, y + .42), .92), .23, 1.1, 14), m.ong((*Q(x + d, y + .42), .92), (*Q(x + d, y + .42), 1.06), .13, .85, 12)) for d in (0, .52)]


def c2(c):
    a = c.cum_("CUM-17b", "Cụm nối giữa hành lang", 180, 1); m = a("Dải máy thấp nối máy lọc với bơm hồi"); thap(m, 13.9, 15.0, 0); m = a("Dải máy thấp sau bơm hồi"); thap(m, 20.9, 26.0, 0, quat=((22.4, 1.2),), binh=(24.6,))
    a = c.cum_("CUM-33", "Rào chắn cũ", 190, 5); m = a("Giường và thùng"); thap(m, 28.9, 31.0, 0); m.giuong(26.1, 27.6, .2, .72, .85, .05); m.hop(27.7, 29.0, .1, .66, 0, .08, .75); [m.thung(*v) for v in ((27.74, .14, .08, .6, .48, .48), (28.38, .14, .08, .6, .48, .48), (28.05, .16, .58, .6, .46, .42))]
    a = c.cum_("CUM-34", "Tủ điện nam", 176, 5.8); m = a("Tủ điện thấp"); thap(m, 31.2, 37.0, 0, quat=((33.6, 1.1),), binh=(35.8,)); m = a("Ống sát vách tới góc"); m.ong((37, .3, .4), (39.8, .3, .4), .12, 1.)
    B = BAC(12); a = c.cum_("CUM-32", "Cửa nguồn D1", 205, 4.9); m = a("Cụm màn trái cửa", B); tu_day(m, 24.4, 25.3, (2.2,)); man3(m, 26.1, 1.35, .7); bang(m, 25.4, 26.8); m = a("Dây nguồn phải cửa", B); tu_day(m, 34.4, 35.5, (1.9, 1.5)); m.ong((33.9, -.4, .9), (33.4, -.5, .1), .05, 1.2); m.ong((33.4, -.5, .1), (32.9, -.1, .2), .05, 1.2)
    a = c.cum_("CUM-31", "Van khoang máy", 236, 3.9); m = a("Dàn ống to và van", B); dan_ong(m, 35.7, 40, 2.35, 3, van=(36.4, 37.3), xuong=(36.0, 39.4)); m = a("Máy gắn vách", B); may_quat(m, 37.7, 1.3, 1.25, .3)
    m = a("Ống vòng qua đầu cửa D2", DONG(40)); m.ong((9.2, -.2, 2.55), (2.8, -.2, 2.55), .16, 1.05); m.ong((11.8, -.2, 2.35), (9.2, -.2, 2.55), .16, 1.05); tu_day(m, 9.8, 11.6, (1.3, 1.6)); bang(m, .7, 2.3)
    s = c.vach_; s("Vệt kéo lê về phía D2", 118, *[P.hcn(x, x + 1.4, y, y + .07) for x, y in ((31, 7.35), (33.2, 7.2), (35.4, 7.3), (37.6, 7.15), (32, 7.6), (36.2, 7.55))])


def c3(c):
    B = BAC(24); a = c.cum_("CUM-35", "Máy giữ lạnh", 236, 6); m = a("Dàn ống lạnh to", B); dan_ong(m, 8.8, 15.2, 2.45, 3, van=(10.2, 13.6), xuong=(9.4, 12.2, 14.8)); m = a("Thân máy lạnh", B); may_quat(m, 10.7, 2.6, 1.35, .42); bang(m, 13.5, 14.6); m.hop(9.3, 10.5, -.26, -.03, .7, 1.45, 1.45)
    a = c.cum_("CUM-36", "Tủ hồi sức", 196, 5.4); m = a("Giá đồ hồi sức", B); tu_day(m, 15.3, 17.0, (1.8, 1.5)); [m.hop(17.15, 19.2, -.32, -.02, h, h + .06, 1.05) for h in (.35, .95, 1.55)]; [m.hop(x, x + .06, -.32, -.02, 0, 1.8, .75) for x in (17.15, 19.14)]; [m.hop(x, x + .5, -.3, -.06, h + .06, h + .42, k) for x, h, k in ((17.3, .35, .9), (17.95, .35, 1.1), (18.55, .35, .95), (17.4, .95, 1.1), (18.3, .95, .9))]; tu_day(m, 19.4, 20.6, (1.6,))
    a = c.cum_("CUM-37", "Trạm trực", 185, 6); m = a("Dải máy trực thấp"); thap(m, 14, 20, 8, "y", quat=((17.6, 1.2),)); m.giuong(8.9, 10.1, 13.9, 14.5, .35, .2)
    a = c.cum_("CUM-38", "Hút hơi lạnh", 180, 6); m = a("Dải hút hơi thấp"); thap(m, 14, 20.4, 12.05, quat=((16.2, 1.3),), binh=(19.3,)); [m.hop(x, x + .55, 12.2, 12.5, .95, 1.3, k) for x, k in ((14.3, 1.1), (15.0, .9))]
    a = c.cum_("CUM-39", "Khối sập", 175, 11); E = DONG(23.9); m = a("Ống và máng đứt trên khối sập", E); [m.ong((y0, -.1, h), (y1, -.35, h + d), r, 1.1) for y0, y1, h, d, r in ((23.6, 21.4, 2.3, -.5, .15), (22.8, 21.8, 1.9, -.4, .1), (12.8, 14.6, 2.1, -.6, .15), (13, 14.2, 1.7, -.3, .1))]
    s = c.vach_; s("Máng cáp sàn tới hai buồng", 175, P.hcn(15.4, 15.7, 16.4, 23.6), P.hcn(20.3, 20.6, 16.4, 23.6), P.hcn(8.9, 9.1, 14, 20)); s("Vạch dẫn", 215, P.hcn(11.4, 11.6, 12, 18.6), P.hcn(11.6, 15.2, 18.4, 18.6)); s("Tấm vá", 145, P.hcn(12.4, 13.6, 14.2, 15.1), P.hcn(18, 19.1, 20.2, 21.1), P.hcn(9.8, 10.9, 21.3, 22.2)); s("Bệ đặt buồng ngủ đông", 130, P.hcn(14.9, 17.1, 14.2, 15.8), P.hcn(18.9, 21.1, 14.2, 15.8)); s("LED sàn quanh bệ", 245, *[P.hcn(x, x + .8, y, y + .07) for x in (15, 16.2, 19, 20.2) for y in (14.05, 15.9)])
    g = np.random.default_rng(3); q = np.linspace(0, 2 * np.pi, 17); r = g.uniform(1.4, 2.1, 17); s("Băng loang quanh buồng tắt", 200, *[[(20, 15), (20 + r[i] * np.cos(q[i]), 15 + r[i] * np.sin(q[i])), (20 + r[i + 1] * np.cos(q[i + 1]), 15 + r[i + 1] * np.sin(q[i + 1])), (20, 15)] for i in range(16)])


def c5(c):
    B = BAC(24); E = DONG(40); a = c.cum_("CUM-41", "Máy giữ lạnh đóng băng", 240, 6); m = a("Dàn ống phủ băng", B); dan_ong(m, 26.8, 33.2, 2.45, 3, van=(28.4,), xuong=(27.6, 30.2, 32.8)); m = a("Thân máy và cột băng", B); may_quat(m, 28.9, 2.6, 1.35, .42); [m.ong((x, -.35, 0), (x, -.2, h), .16, 1.35, 7) for x, h in ((27.2, 1.6), (27.7, 1.0), (31.8, 1.3), (32.3, 1.9))]; m.hop(31.7, 32.8, -.26, -.03, 1.0, 1.7, 1.45)
    a = c.cum_("CUM-42", "Tủ điện", 205, 5.6); m = a("Dãy tủ điện đóng băng", B); tu_day(m, 33.3, 38.8, (2.3, 1.9, 2.1, 2.4), sang=(3,)); [m.hop(x, x + .8, -.34, -.28, 1.35, 1.9, 1.45) for x in (34.4, 36.2)]
    a = c.cum_("CUM-43", "Nhánh buồng còn sống", 220, 5.8); m = a("Bảng còn sáng và đồ hồi sức", E); bang(m, 18.6, 20.4, .15, 1.2); tu_day(m, 16.3, 18.5, (1.8, 1.5)); tu_day(m, 20.5, 22, (1.7,)); man3(m, 19.3, 1.5, .8); m.ong((16.2, -.15, 2.2), (23.8, -.15, 2.2), .14, 1.05)
    a = c.cum_("CUM-44", "Hút hơi lạnh", 180, 5.6); m = a("Dải hút hơi thấp"); thap(m, 34.5, 39.7, 12.05, quat=((36, 1.3),), binh=(38.6,))
    a = c.cum_("CUM-40", "Khối sập, mặt đông", 165, 10); m = a("Ống băng thấp sát khối sập"); thap(m, 12.5, 14.9, 26, "y"); thap(m, 21, 23.6, 26, "y")
    s = c.vach_; s("Ba máng cáp sàn đổ về buồng sống", 178, P.hcn(36.0, 36.3, 20.2, 23.6), P.hcn(37.2, 39.8, 19.0, 19.3), P.hcn(37.2, 39.8, 18.3, 18.5), P.hcn(30.5, 30.8, 22.2, 23.6)); s("Vạch dẫn", 215, P.hcn(29.9, 30.1, 12, 16.6), P.hcn(30.1, 34.9, 16.4, 16.6)); s("Bệ đặt buồng ngủ đông", 130, P.hcn(34.9, 37.1, 18.2, 19.8), P.hcn(28.9, 31.1, 20.2, 21.8)); s("LED sàn quanh bệ", 245, *[P.hcn(x, x + .8, y, y + .07) for x, y in ((35, 18.05), (36.2, 18.05), (35, 19.9), (36.2, 19.9), (29, 20.05))]); s("Tấm vá", 145, P.hcn(31.6, 32.8, 13.4, 14.3), P.hcn(27.6, 28.7, 17.2, 18.1))
    g = np.random.default_rng(9); x = np.linspace(26.2, 39.8, 30); y = 23.7 - g.uniform(.5, 1.5, 30) - 2.4 * np.clip((x - 36.5) / 3.3, 0, 1) - 1.6 * np.exp(-((x - 30) / 1.5) ** 2); s("Băng phủ sàn dọc vách bắc", 205, *[[(x[i], y[i]), (x[i + 1], y[i + 1]), (x[i + 1], 23.7), (x[i], 23.7)] for i in range(29)])


def c6(c):
    B = BAC(12); E = DONG(56.1); a = c.cum_("CUM-45", "Tua bin", 236, 5.8); m = a("Tua bin âm vách", B); m.hop(43.6, 46.4, -.28, -.02, .1, 2.3); [(m.ong((x, -.28, 1.2), (x, -.34, 1.2), .62, 1.15, 20), m.ong((x, -.34, 1.2), (x, -.36, 1.2), .5, .42, 20), m.ong((x, -.36, 1.2), (x, -.42, 1.2), .16, 1.1, 12), [m.tam([(x + .16 * np.cos(q), -.38, 1.2 + .16 * np.sin(q)), (x + .48 * np.cos(q), -.38, 1.2 + .48 * np.sin(q)), (x + .48 * np.cos(q + .35), -.36, 1.2 + .48 * np.sin(q + .35)), (x + .16 * np.cos(q + .5), -.36, 1.2 + .16 * np.sin(q + .5))], .02, .95) for q in np.arange(0, 6.2, .785)]) for x in (44.3, 45.7)]; dan_ong(m, 40.4, 43.6, 2.4, 3, van=(42.4,), xuong=(40.8,))
    m = a("Ống to chạy tiếp trên vách", B); m.ong((46.4, -.14, 2.5), (49.6, -.14, 2.5), .16, 1.05)
    a = c.cum_("CUM-46", "Tủ và màn máy", 200, 5.8); m = a("Tủ âm vách và cụm màn", B); tu_day(m, 49.7, 52, (2.1, 1.7), .26); man3(m, 53.2, 1.35, 1.1); bang(m, 52.4, 54.2); tu_day(m, 54.4, 55.5, (1.9,), .26)
    a = c.cum_("CUM-47", "Bơm làm mát đông", 190, 3.9); m = a("Dàn ống làm mát", E); dan_ong(m, .4, 4.4, 1.8, 3, van=(1.2, 2.2), xuong=(3.6,)); tu_day(m, 4.6, 6.4, (1.5, 1.1), .24); tu_day(m, 6.8, 8.2, (1.8,), .24)
    a = c.cum_("CUM-48", "Bơm làm mát nam", 175, 5.8); m = a("Dải ống thấp nam đông"); thap(m, 49.8, 55.6, 0, cao=.75); a = c.cum_("CUM-50", "Ống hồi nam", 172, 5.8); m = a("Dải ống thấp nam tây"); thap(m, 40.5, 46.3, 0, cao=.75)
    a = c.cum_("CUM-49", "Bình nhiên liệu", 185, 4.7); m = a("Bình ôm hai bên cửa"); thap(m, .5, 2.6, 40, "y", binh=(1.2,)); thap(m, 9.5, 11.6, 40, "y", binh=(10.3,))
    s = c.vach_; s("Vành tổ và vệt kéo, vẽ mờ", 108, *[[(48 + r * np.cos(q), 6 + r * np.sin(q)), (48 + (r + .5) * np.cos(q + .05), 6 + (r + .5) * np.sin(q + .05)), (48 + (r + .5) * np.cos(q + .3), 6 + (r + .5) * np.sin(q + .3)), (48 + r * np.cos(q + .34), 6 + r * np.sin(q + .34))] for r in (2.6, 3.4) for q in np.arange(0, 6.2, .42)]); s("Vạch dẫn mòn", 170, P.hcn(40.2, 43.6, 5.9, 6.05), P.hcn(52.4, 55.8, 9.9, 10.05)); s("Tấm vá", 135, P.hcn(42, 43.2, 2.2, 3.1), P.hcn(53, 54.2, 3.4, 4.3), P.hcn(43, 44.2, 9, 9.9)); s("Lưới thoát", 100, P.hcn(45, 46.4, .95, 1.5), P.hcn(51, 52.4, .95, 1.5), P.hcn(50.4, 51.8, 10.6, 11.2))


def c7(c):
    B = BAC(24); E = DONG(64); a = c.cum_("CUM-51", "Bàn lái", 246, 6); m = a("Ba màn sau bàn lái", E); [(m.hop(y, y + .75, -.3, -.2, .95, 1.5, 1.4), m.hop(y + .33, y + .42, -.24, -.18, .3, .95, .8)) for y in (11.6, 12.5, 13.4)]; m.hop(10.4, 11.4, -.34, -.04, 0, .8, .95); m.hop(14.4, 15.6, -.34, -.04, 0, .8, 1.0); m.ong((10, -.16, .3), (16, -.16, .3), .08, 1.)
    a = c.cum_("CUM-52", "Liên lạc", 212, 4.2); m = a("Máy liên lạc", E); tu_day(m, 18.2, 20.4, (2.2, 1.8), .28); man3(m, 17.1, 1.35, 1.0); bang(m, 16.3, 18.1); m.ong((19.3, -.2, 2.2), (19.3, -.2, 2.9), .05, 1.2)
    a = c.cum_("CUM-53", "Dẫn đường", 200, 5.8); m = a("Màn và bảng dẫn đường", E); man3(m, 8.2, 1.35, 1.1); bang(m, 7.2, 9.7); tu_day(m, 4.2, 7.0, (1.9, 1.5, 2.2), .28); m.ong((.4, -.15, 2.1), (4.2, -.15, 2.1), .13, 1.05); tu_day(m, 1.4, 3.6, (1.4, 1.1), .24)
    a = c.cum_("CUM-54", "Máy chủ và bản đồ sao", 226, 5.8); m = a("Hai tủ máy chủ", B); tu_day(m, 56.7, 59.3, (2.4, 2.4, 2.0), .3); bang(m, 60.9, 62.4); tu_day(m, 62.5, 63.6, (1.8,)); m = a("Đế holo bản đồ sao", B); m.ong((60.1, -.55, 0), (60.1, -.55, .5), .42, 1., 16); m.ong((60.1, -.55, .5), (60.1, -.55, .56), .36, .45, 16); [m.ong((60.1 + .35 * np.cos(q), -.55 + .35 * np.sin(q), .6), (60.1 + .6 * np.cos(q), -.55 + .6 * np.sin(q), 1.7), .012, 1.4, 4) for q in np.arange(0, 6.2, 1.05)]; [m.ong((60.1 + p, -.55 + r, h), (60.1 + p, -.55 + r, h + .1), .08, 1.5, 9) for p, r, h in ((-.2, 0, 1.1), (.25, .1, 1.35), (0, -.2, .95), (.1, .2, 1.6))]
    a = c.cum_("CUM-55", "Trạm trực tây", 180, 6); m = a("Dải trực thấp tây bắc"); thap(m, 14.5, 20.5, 56, "y", quat=((17.4, 1.2),)); a = c.cum_("CUM-57", "Tủ kỹ thuật tây", 176, 5.2); m = a("Dải tủ thấp tây nam"); thap(m, 2.8, 6.6, 56, "y"); a = c.cum_("CUM-56", "Máy khí nam", 185, 6); m = a("Dải máy khí góc nam"); thap(m, 57.6, 62.2, 0, quat=((59.4, 1.3),), binh=(61.2,)); thap(m, .7, 2.6, 56, "y")
    s = c.vach_; s("Vạch dẫn tới bàn lái", 215, P.hcn(56, 62.2, 9.95, 10.1), P.hcn(62.05, 62.2, 10.1, 12.6)); s("Tấm vá", 145, P.hcn(57.4, 58.5, 6.2, 7.0), P.hcn(60.5, 61.7, 21.2, 22.1), P.hcn(58, 59.1, 16.2, 17.1)); s("Máng cáp nắp lưới", 100, P.hcn(63.0, 63.3, 1, 9.8), P.hcn(63.0, 63.3, 16.4, 23)); s("LED sàn", 245, *[P.hcn(62.85, 62.92, y, y + 1.2) for y in (2, 5.4, 8.2, 17, 20.2)])


def khoi(ma): c = Canh(); {"C2": c2, "C3": c3, "C5": c5, "C6": c6, "C7": c7}[ma](c); return c


def phong_goc(ma):
    """Đa giác phủ phòng đang vẽ, gồm cả vách."""
    x0, x1, y0, y1 = HOP[ma]; h = 2.75 if ma == "C3" else 2.45; return [(x0 - .5, y0 - .5, -.02), (x1 + .5, y0 - .5, -.02), (x1 + .5, y0 - .5, h), (x1 + .5, y1 + .5, h), (x0 - .5, y1 + .5, h), (x0 - .5, y1 + .5, -.02)]


def lay_c1(k):
    """Tranh C1 đã duyệt đặt vào khổ của phòng khác, mép tan 60 px. Ngoài phòng C2 thì bỏ phần trong phòng, chỉ lấy nóc và vỏ phía tây."""
    import kin_khung as C
    im = Image.open(D / "C1-kin.png").convert("RGBA"); w, h = im.size; e = np.minimum(np.minimum(np.arange(w)[None], np.arange(w)[None, ::-1]), np.minimum(np.arange(h)[:, None], np.arange(h)[::-1, None])); im.putalpha(Image.fromarray(np.uint8(np.clip(e / 60, 0, 1) * 255))); o = Image.new("RGBA", k.co); X, Y = k.can(0, 0); k.dan(o, im, X - C.OX, Y - C.OY)
    if k.ma == "C3": m = np.asarray(k.da([(-14, 12.6, 2.3), (.3, 12.6, 2.3), (.3, 30, 2.3), (-14, 30, 2.3)], 12)); a = np.asarray(o).copy(); a[..., 3] = np.minimum(a[..., 3], m); o = Image.fromarray(a)
    return o


def dan(ma, ghi=True):
    k = Kho(ma); to = Image.new("RGBA", k.co, (13, 12, 40, 255)); ngoai(k, to); q = U / P.PX; X, Y = k.can(0, 0); lop = lambda t: (t[0], t[1].resize((max(1, round(t[1].width * q)), max(1, round(t[1].height * q))), Image.LANCZOS), X + t[2] * q, Y + t[3] * q, t[4], t[5])
    for t, v in KHE.get(ma, []):      # sàn phòng bên thấy qua lối thông
        m = Image.new("RGBA", k.co); [k.dan(m, *l[1:4]) for l in map(lop, P.lop_phong(t)) if "nen" in l[0]]; a = np.minimum(np.asarray(k.da([(v[0], v[2]), (v[1], v[2]), (v[1], v[3]), (v[0], v[3])])), np.asarray(m)[..., 3]); m = Image.fromarray(np.uint8(np.asarray(m) * (.75, .75, .75, 1))); m.putalpha(Image.fromarray(a)); to.alpha_composite(m)
    ph = [lop(t) for t in P.lop_phong(ma)]; c = khoi(ma); xa = lambda m: np.mean([sum(m.tf((v[0] + v[1]) / 2, (v[2] + v[3]) / 2) if getattr(m, "tf", None) else ((v[0] + v[1]) / 2, (v[2] + v[3]) / 2)) for v in m.nen]); x0, x1, y0, y1 = HOP[ma]
    san = [t for t in ph if not t[5]]; dung = [t for t in ph if t[5]]; [k.dan(to, *t[1:4]) for t in san[::-1]]; [k.mon(to, m) for m in c.san]
    gan = lambda t: any(s in t[0] for s in ("nam", "tay", "tru-", "ngang-C2", "canh-"))  and "dong-nam" not in t[0] and "tru-nguon" not in t[0]
    if ma == "C2": dc = P.dung("C2"); c0 = dc[1]; [k.mon(to, m) for m in c0.san]
    [k.dan(to, *t[1:4]) for t in dung[::-1] if not gan(t)]; cum = sorted(c.mon, key=xa, reverse=True); near = lambda m: xa(m) < x0 + y0 + max(x1 - x0, y1 - y0) * .5 + 3 and getattr(m, "tf", None) is None
    if ma == "C2":
        _, bac = None, [m for m in c0.mon if np.mean([v[2] + v[3] for v in m.nen]) > 12]; [k.mon(to, m) for m in sorted(bac, key=xa, reverse=True)]; [k.mon(to, m) for m in c0.noi if P.sau(m)]
    [k.mon(to, m) for m in cum if not near(m)]; [k.mon(to, m) for m in cum if near(m)]
    if ma == "C2": [k.mon(to, m) for m in sorted([m for m in c0.mon if np.mean([v[2] + v[3] for v in m.nen]) <= 12 and m.cum != "Đồ rơi"], key=xa, reverse=True)]; [k.mon(to, m) for m in c0.noi if not P.sau(m)]
    [k.dan(to, *t[1:4]) for t in dung[::-1] if gan(t)]
    if ma == "C2":      # dán phần nửa đầu đã duyệt
        for f, tam, d in (("gpt/C2-2-nen.png", (19.3, 7.6), [(17.9, 9.2, 0), (24.2, 9.2, 0), (24.2, 12.5, 2.47), (17.9, 12.5, 2.47)]), ("gpt/C2-1-nen.png", (12.9, 6.6), [(7.3, -.5, 0), (19.2, -.5, 0), (19.2, 9.2, 0), (17.9, 9.2, 0), (17.9, 12.5, 2.47), (7.5, 12.5, 2.42), (7.3, 12, 0)])):
            r = Image.new("RGBA", k.co); x, y = k.can(*tam); im = Image.open(D / f).convert("RGBA"); k.dan(r, im, x - 960, y - 540); a = np.minimum(np.asarray(k.da(d, 6)), np.asarray(r)[..., 3]); e = nd.distance_transform_edt(np.pad(np.asarray(r)[..., 3] > 0, 1))[1:-1, 1:-1]; r.putalpha(Image.fromarray(np.uint8(a * np.clip(e / 25, 0, 1)))); to.alpha_composite(r)
        r = np.asarray(lay_c1(k)).copy(); m = np.zeros(r.shape[:2], np.uint8)
        for d in ([(9.6, 11.6, 0), (13.4, 11.6, 0), (13.4, 12, 2.42), (9.6, 12, 2.42)], [(7.75, 7.3, .0), (7.75, 8.35, .0), (7.75, 8.35, 1.15), (7.75, 7.3, 1.15)], [(7.75, 3.6, .0), (7.75, 4.6, .0), (7.75, 4.6, 1.15), (7.75, 3.6, 1.15)]): m = np.maximum(m, np.asarray(k.da(d, 3)))
        r[..., 3] = np.minimum(r[..., 3], m); to.alpha_composite(Image.fromarray(r))
    if not ghi: return to
    to = to.convert("RGB"); to.save(k.n / "dan.png"); to.save(k.n / "kho.png"); print(ma, k.co)


def o_ve(k):
    """Hai ô 1920 x 1080 phủ kín phòng, ô trên vẽ trước."""
    m = np.asarray(phong_mat(k)) > 40; Y, X = np.nonzero(m); x0, x1, y0, y1 = X.min() - 12, X.max() + 12, Y.min() - 12, Y.max() + 12; g = (x0 + x1) // 2 - 960; a, b = {"C2": (x1 - 1920, x0), "C7": (x0, x1 - 1920)}.get(k.ma, (g, g)); g0 = {"C2": 1427}.get(k.ma); b = g0 or b; kep = lambda x, y: (int(np.clip(x, 0, k.co[0] - 1920)), int(np.clip(y, 0, k.co[1] - 1080))); return [kep(a, y0), kep(b, y1 - 1080)]


def phong_mat(k):
    """Vùng nhận nét GPT: trong phòng, gồm mặt vách. C2 chỉ nhận phần chưa duyệt, x từ 19 trở đi."""
    P_ = phong_goc(k.ma)
    if k.ma == "C2": P_ = [(18.4, -.5, -.02), *P_[1:4], (18.4, 12.5, 2.45), (18.4, 12.5, -.02)]
    m = np.asarray(k.da(P_, 4)).astype(float)
    if k.ma == "C5": m = np.maximum(m, np.asarray(k.da([(23.3, 14.8, 0), (26.6, 14.8, 0), (26.6, 21, 1.3), (23.3, 21, 1.3)], 4)))
    if k.ma == "C3": m = np.maximum(m, np.asarray(k.da([(23.6, 12.2, 2), (26.1, 12.2, 2.75), (26.1, 24.1, 2.75), (23.6, 24.1, 2.75)], 4)))
    if k.ma == "C2":
        Y, X = np.mgrid[:k.co[1], :k.co[0]]; q = (k.oy - Y) / (U / 2); d = (X - k.ox) / (U * R); y0 = (q - d) / 2; vach = y0 > 12; x = np.where(vach, d + 12, (q + d) / 2); m *= np.where(y0 > 9.2, np.clip((x - 23.6) / .6, 0, 1), np.clip((x - 18.6) / .8, 0, 1))
        for v in ([(15.75, 12, .1), (18.9, 12, .1), (18.9, 12.5, 2.5), (15.75, 12.5, 2.5)], [(21.7, 12, 1.25), (24.6, 12, 1.25), (24.6, 12.5, 2.5), (21.7, 12.5, 2.5)]): m = np.maximum(m, np.asarray(k.da(v, 4)))      # hai đoạn vách mà khung đã duyệt cắt mất phần trên
    return Image.fromarray(np.uint8(m))


def dot(lan, ds):
    """Cắt hình dẫn của ô thứ lan cho từng phòng và ghi loạt cho hàng đợi chung."""
    goc = D.relative_to(P.G).as_posix() if hasattr(P, "G") else "art/C/20-boi-canh"; ra = []
    for ma in ds: k = Kho(ma); x, y = o_ve(k)[lan - 1]; Image.open(k.n / "kho.png").crop((x, y, x + 1920, y + 1080)).save(k.n / f"o{lan}-dan.png"); (k.n / f"o{lan}.txt").write_text((D / "gpt/chung-phong.txt").read_text("utf8") + (k.n / "de-bai.txt").read_text("utf8"), "utf8"); mau = "gpt/C2-1-nen.png" if ma == "C2" else "gpt/C1-nen.png"; ra.append(f"{goc}/gpt/{ma}/o{lan}-01.png\t{goc}/gpt/{ma}/o{lan}.txt\t{goc}/gpt/{ma}/o{lan}-dan.png,{goc}/{mau}")
    (D / f"gpt/loat-{lan}.tsv").write_bytes(("\n".join(ra) + "\n").encode()); print(len(ra), "lượt")


def ghep(lan, ma, ban="01"):
    """Đưa ô GPT vừa vẽ vào khổ, chỉ nhận phần trong phòng. Ô trước giữ nguyên, tan 70 px sang ô sau."""
    k = Kho(ma); x, y = o_ve(k)[lan - 1]; im, M, e = KH.khop(k.n / f"o{lan}-{ban}.png", k.n / f"o{lan}-dan.png"); w = np.asarray(phong_mat(k).crop((x, y, x + 1920, y + 1080))) / 255.; b = np.asarray(Image.new("L", (1920, 1080), 255).transform((1920, 1080), Image.AFFINE, M.ravel())) > 0; w = w * np.clip(nd.distance_transform_edt(np.pad(b, 1))[1:-1, 1:-1] / 12, 0, 1); kho = Image.open(k.n / "kho.png")
    if lan == 2: x1, y1 = o_ve(k)[0]; q = np.zeros((k.co[1], k.co[0]), bool); q[y1 + 8:y1 + 1072, x1 + 8:x1 + 1912] = True; q = q[y:y + 1080, x:x + 1920]; w = np.where(q, w * np.clip(1 - nd.distance_transform_edt(q) / 70, 0, 1), w)
    kho.paste(im, (x, y), Image.fromarray(np.uint8(w * 255))); kho.save(k.n / "kho.png"); print(ma, lan, f"{len(e)} ô khớp, lệch giữa {np.median(e):.1f} px, 90% dưới {np.percentile(e, 90):.1f} px")


def va(ma, tep, x, y, vung, mem=10):
    """Vá một vùng nhỏ của kho.png bằng ảnh GPT đặt ở góc (x, y): chỉ thay trong các đa giác vung."""
    k = Kho(ma); kho = Image.open(k.n / "kho.png"); g = kho.crop((x, y, x + 1920, y + 1080)); g.save(k.n / "_va.png"); im, M, e = KH.khop(k.n / tep, k.n / "_va.png"); m = np.zeros((k.co[1], k.co[0]), np.uint8)
    for v in vung: m = np.maximum(m, np.asarray(k.da(v, mem)))
    kho.paste(im, (x, y), Image.fromarray(m[y:y + 1080, x:x + 1920])); kho.save(k.n / "kho.png"); print(ma, tep, f"lệch giữa {np.median(e):.1f} px")


DO = {"C2": [("ENV-26_on_a", 34, 4)], "C3": [("POD-INGRID", 16, 15), ("POD-tat", 20, 15)], "C5": [("POD-LINH", 36, 19), ("POD-tat", 30, 21)], "C6": [("BS-1_loi", 48, 6)], "C7": [("ENV-26_on_a", 60, 4)]}      # món rời của game, chỉ đặt lên khung kiểm


# Trạm đã chết: kịch bản chỉ cho vài màn còn sáng, GPT hay bật nhiều hơn. Mỗi vùng: vách nào, đoạn dọc vách, khoảng cao.
BAC_, DONG_ = lambda y: (lambda a, h: (a, y - .3, h)), lambda x: (lambda a, h: (x - .3, a, h))
TAT = {"C5": [(BAC_(24), 33.2, 39.6, .7, 2.5), (BAC_(24), 26.9, 28.4, .3, 1.5)], "C7": [(BAC_(24), 56.2, 59.4, .3, 2.5), (BAC_(24), 60.7, 63.9, .3, 2.5), (DONG_(64), 18.15, 21, .3, 2.5), (DONG_(64), 11.2, 13.35, .85, 1.8), (DONG_(64), .6, 9.9, .3, 2.5)]}
GO = {"C6": [(42, 43.2, 2.2, 3.1), (53, 54.2, 3.4, 4.3), (43, 44.2, 9, 9.9)]}      # tấm vá sàn bị vẽ vân giống gỗ


def sua_tay(k, im):
    a = np.asarray(im.convert("RGB")).astype(float)
    for f, p, q, h0, h1 in TAT.get(k.ma, []): m = np.asarray(k.da([f(p, h0), f(q, h0), f(q, h1), f(p, h1)])) > 0; b = m & (a[..., 2] - a[..., 0] > 28) & (a[..., 2] > 105); w = nd.gaussian_filter(nd.binary_dilation(b, iterations=2).astype(float), 1.)[..., None]; L = a.mean(2, keepdims=True); a = a * (1 - w) + (np.array((30, 28, 52.)) + L * np.array((.16, .16, .2))) * w
    for x0, x1, y0, y1 in GO.get(k.ma, []): e = .1; m = np.asarray(k.da([(x0 + e, y0 + e), (x1 - e, y0 + e), (x1 - e, y1 - e), (x0 + e, y1 - e)], 2)) / 255.; w = m[..., None]; n = np.stack([nd.gaussian_filter(a[..., c] * m, 14) / (nd.gaussian_filter(m, 14) + 1e-3) for c in range(3)], 2); g = nd.gaussian_filter(np.random.default_rng(1).normal(size=m.shape), .8)[..., None] * 5; a = a * (1 - w) + (n + g) * w
    return Image.fromarray(np.uint8(np.clip(a, 0, 255)))


def xong(ma):
    """Dựng lại phần ngoài vách, đặt phần trong phòng đã vẽ lên, xuất <mã>-kin.png không người và năm khung đúng camera có người, món rời."""
    k = Kho(ma); to = dan(ma, False); r = sua_tay(k, Image.open(k.n / "kho.png")).convert("RGBA"); r.putalpha(phong_mat(k)); to.alpha_composite(r)
    for t, v in KHE.get(ma, []):      # sàn phòng bên thấy qua cửa: lấy từ tranh đã vẽ của phòng đó, tối hai bậc
        f = D / f"{t}-kin.png"
        if f.exists(): kb = Kho(t); X, Y = k.can(0, 0); x, y = kb.can(0, 0); o = Image.new("RGBA", k.co); k.dan(o, Image.open(f).convert("RGBA"), X - x, Y - y); a = np.asarray(o).copy(); a[..., :3] = a[..., :3] * np.array((.5, .53, .66)); a[..., 3] = np.minimum(np.minimum(a[..., 3], np.asarray(k.da([(v[0], v[2]), (v[1], v[2]), (v[1], v[3]), (v[0], v[3])], 9))), 255 - np.asarray(phong_mat(k))); to.alpha_composite(Image.fromarray(a))
    if ma == "C2": m = np.asarray(k.da([(14.5, 12, 1.72), (16.05, 12, 1.72), (16.05, 12.52, 2.46), (14.5, 12.52, 2.46)], 3)); X, Y = round(1.5 * U * R), round(1.5 * U / 2); c = to.crop((X, -Y, X + k.co[0], k.co[1] - Y)); c.putalpha(Image.fromarray(np.minimum(m, np.asarray(c)[..., 3]))); to.alpha_composite(c)      # mép ô GPT cắt mất đoạn này: chép đoạn vách cách 1,5 u dọc cùng vách
    to.convert("RGB").save(D / f"{ma}-kin.png"); hinh = {}
    def lay(ten):
        if ten not in hinh: e = BANG[ten]; g = U / e["pxPerU"]; b = Image.open(P.KG / e["file"]).convert("RGBA"); hinh[ten] = b.resize((round(b.width * g), round(b.height * g)), Image.LANCZOS), e.get("anchorUp", 0) * g
        return hinh[ten]
    ng = Image.open(D / "mon/viet.png").convert("RGBA"); ng = ng.resize((round(ng.width * U / ng.height), round(U)), Image.LANCZOS); (a, b), (c, d) = PHONG[ma]["x"], PHONG[ma]["y"]; a = max(a, 20.5) if ma == "C2" else a; x0, y0 = a + .9, c + 1.1; x1, y1 = b - 1.1, d - 1.6
    for t, (x, y) in {"giua": ((a + b) / 2 - 1.2, (c + d) / 2 - 1.4), "tay-nam": (x0, y0), "tay-bac": (x0, y1), "dong-nam": (x1, y0), "dong-bac": (x1, y1)}.items():
        f = to.copy(); l = Image.new("RGBA", k.co); g = ImageDraw.Draw(l); A, Q = k.can(x, y); g.ellipse((A - 34, Q - 16, A + 34, Q + 24), fill=(16, 14, 44, 150)); f.alpha_composite(l.filter(ImageFilter.GaussianBlur(4))); ds = [(x + y, ng, A - ng.width / 2, Q - U * .93)]
        for n, X, Y in DO.get(ma, []): im, up = lay(n); p, q = k.can(X, Y); ds.append((X + Y, im, p - im.width / 2, q - im.height + up))
        for _, im, X, Y in sorted(ds, key=lambda w: -w[0]): k.dan(f, im, X, Y)
        cx, cy = k.can(*cam(x, y)); o = (round(np.clip(cx - 960, 0, k.co[0] - 1920)), round(np.clip(cy - 540, 0, k.co[1] - 1080))); q = f.crop((*o, o[0] + 1920, o[1] + 1080)).convert("RGB"); q.save(D / f"{ma}-kin-{t}.png"); g = np.asarray(q.convert("L"), float); trong = nd.uniform_filter(g ** 2, 64) - nd.uniform_filter(g, 64) ** 2; print(ma, t, f"vùng phẳng lì {np.mean(trong < 1.5):.1%} khung"); t == "giua" and q.convert("L").resize((480, 270), Image.LANCZOS).save(D / f"{ma}-xam-480.png")


if __name__ == "__main__":
    v = sys.argv[1]
    if v == "dan": [dan(m) for m in sys.argv[2:]]
    if v == "dot": dot(int(sys.argv[2]), sys.argv[3:])
    if v == "ghep": [ghep(int(sys.argv[2]), *m.split(":")) for m in sys.argv[3:]]
    if v == "xong": [xong(m) for m in sys.argv[2:]]
