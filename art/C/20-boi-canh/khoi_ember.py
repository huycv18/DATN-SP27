"""ART-68: khối nội bộ Trung tâm và Xưởng của trạm Ember, bản đã sửa, 55 px mỗi u trên tranh trạm. Số theo boi-canh-tung-noi.md mục 3.3.
python -B -X utf8 khoi_ember.py [HUB] [KH05] [--dan]   -> khoi-HUB.png, khoi-KH05.png (1920 x 1080, camera 5,7). --dan: gpt/dan-*.png không chữ, không người
Gốc tọa độ giữa tranh trạm, x lên phải, y lên trái. Nền là tranh trạm thật nên máy có sẵn vẫn thấy."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import khoi_phong as P
D, R, U, F = P.D, P.R, 1080 / 11.4, P.F; TR = 55; TRANH = P.KG / "ui/tranh/tram-da-sua.webp"; H2 = 2 ** -.5
CUA = {"KH01": (-5.6, 6.95), "KH05": (-.83, 6.95), "KH02": (1.35, 3.9), "KH03": (1.35, .22), "KH07": (.75, -1.95), "KH06": (-.9, -2.55), "KH04": (-5.52, -2.55), "KH13": (-8.15, .6)}
BAC = lambda y0: lambda a, b: (a, y0 + b)                    # vách bắc: a chạy theo x, b âm là vào trong phòng
DONG = lambda x0: lambda a, b: (x0 + b, a)                   # vách đông: a chạy theo y
VDB = lambda a, b: (.5 + (a + b) * H2, 5.45 + (b - a) * H2)  # vát đông bắc: a từ trái qua phải trên màn, 0 là giữa vách
VTB = lambda a, b: (-7.1 + (a - b) * H2, 5.5 + (a + b) * H2) # vát tây bắc


class Mon(P.Mon):
    def __init__(s, cum, ten, g, tf=None): super().__init__(cum, ten, g); s.tf = tf
    def khoi(s, V, F_, k=1.): P.Cum.khoi(s, [(*s.tf(v[0], v[1]), v[2]) for v in V] if s.tf else V, F_, k)


class Canh(P.Canh):
    def cum_(s, ma, ten, g, dai): s.cum[ma] = dict(ten=f"{ma} {ten}", g=g, dai=dai); return lambda t, tf=None, k=1.: (s.mon.append(Mon(ma, t, g * k, tf)), s.mon[-1])[1]


def hub():
    c = Canh(); x, y = -3.3, 2.275; a = c.cum_("CUM-19", "Bàn holo", 235, 0); m = a("Bàn holo [2,1x1,35 cao 0,55]"); m.hop(x - .8, x + .8, y - .45, y + .45, 0, .42, .7); m.hop(x - 1.05, x + 1.05, y - .675, y + .675, .42, .55, 1.05); m.hop(x - .9, x + .9, y - .53, y + .53, .55, .57, .4)
    m = a("Bản đồ chiếu nổi tới 2 u"); q = [(x - .8, y - .45), (x + .8, y - .45), (x + .8, y + .45), (x - .8, y + .45)]; e = [(x + (p - x) * 1.15, y + (r - y) * 1.15) for p, r in q]; [m.ong((*p, .58), (*r, 1.9), .012, 1.3, 4) for p, r in zip(q, e)]; [m.ong((*e[i], 1.9), (*e[(i + 1) % 4], 1.9), .018, 1.3, 4) for i in range(4)]
    for p, r, h, w in ((-.5, -.1, 1.15, .22), (.1, .2, 1.45, .3), (.55, -.15, 1.0, .18), (-.15, -.25, .9, .15), (.35, .1, 1.7, .12)): m.ong((x + p, y + r, h), (x + p, y + r, h + .1), w, 1.3, 9)
    a = c.cum_("CUM-20", "Vách trạng thái", 228, 2.7); m = a("Khung và bệ", VDB); m.hop(-1.35, 1.35, -.6, 0, 0, .14, .75); [m.hop(t, t + .12, -.2, -.05, .1, 2.8, .8) for t in (-1.35, 1.23)]; m.hop(-1.35, 1.35, -.2, -.05, 2.66, 2.8, .9)
    m = a("Màn sơ đồ trạm, mỗi phòng một ô", VDB); m.hop(-1.12, .62, -.32, -.2, 1.15, 2.6, .95); [m.hop(-1.04 + i * .42, -.7 + i * .42, -.35, -.32, 1.28 + j * .44, 1.62 + j * .44, 1.5 if (i, j) not in ((3, 0), (0, 2)) else .55, .3) for i in range(4) for j in range(3)]
    m = a("Hai màn nhỏ và bàn điều khiển", VDB); [m.hop(.72, 1.2, -.3, -.2, h, h + .55, 1.45) for h in (1.3, 2.0)]; m.hop(-1.1, 1.15, -.55, -.12, .14, .75, .85); m.tam([(-1.1, -.6, .72), (1.15, -.6, .72), (1.15, -.25, 1.02), (-1.1, -.25, 1.02)], .05, 1.35)
    a = c.cum_("CUM-21", "Máy thở của trạm", 190, 2.3); B = BAC(6.25); m = a("Máy thở, hai quạt", B); m.be(-4.5, -2.3, -.62, 0); m.hop(-3.8, -2.55, -.62, -.05, .16, 1.55); m.quat(-3.5, -.62, .9, .28); m.quat(-2.87, -.62, .9, .28); m.hop(-3.85, -2.5, -.64, -.03, 1.55, 1.7, 1.1); m.ong((-3.2, -.3, 1.7), (-3.2, -.3, 2.1), .16, .9)
    m = a("Tủ mỏng và ống", B); m.hop(-4.45, -3.9, -.22, -.02, .16, 1.75, .95); [m.hop(-4.38, -3.97, -.25, -.22, h, h + .18, 1.4 if h < .6 else .5, .3) for h in (.3, .6, .9, 1.2)]; m.ong((-2.42, -.1, .1), (-2.42, -.1, 1.9), .08, 1.1)
    a = c.cum_("CUM-22", "Trạm drone", 176, 3.3); m = a("Đế sạc và drone", VTB); m.hop(-.62, .62, -.6, -.03, 0, .3, .85); m.hop(-.62, .62, -.12, -.03, .3, 1.15, .75); m.tf = None; m.drone(-6.78, 5.18); m = a("Màn thấp và hộp điện", VTB); m.hop(-1.6, -.75, -.2, -.03, .1, 1.1, .9); m.hop(-1.5, -.85, -.23, -.2, .55, 1.0, 1.5, .3); m.hop(.75, 1.55, -.2, -.03, .1, 1.0, .9); m.hop(.85, 1.45, -.23, -.2, .25, .85, .5, .3)
    a = c.cum_("CUM-23", "Máy chủ", 205, 2.75); m = a("Hai tủ máy chủ thấp"); m.hop(-8.05, -7.4, 1.5, 4.25, 0, .12, .75); [(m.hop(-8, -7.45, v, v + .95, .12, 1.0), m.hop(-7.92, -7.53, v + .1, v + .85, 1.0, 1.04, .5), [m.hop(-7.45, -7.42, v + .1 + i * .17, v + .2 + i * .17, .75, .85, 1.5, .3) for i in range(5)]) for v in (2.12, 3.25)]; m.ong((-7.75, 1.5, .3), (-7.75, 2.1, .3), .09)
    a = c.cum_("CUM-24", "Khóa cửa đông", 170, 1.5); E = DONG(1.32); m = a("Bảng khóa cửa", E); m.hop(1.45, 2.4, -.45, -.02, .1, 1.05, .9); m.hop(1.1, 2.5, -.2, -.02, 1.05, 1.9, .95); [m.hop(*v, 1.5, .3) for v in ((1.2, 1.75, -.23, -.2, 1.25, 1.7), (1.88, 2.4, -.23, -.2, 1.25, 1.7))]; m.tam([(1.45, -.5, 1.02), (2.4, -.5, 1.02), (2.4, -.22, 1.22), (1.45, -.22, 1.22)], .04, 1.35)
    a = c.cum_("CUM-25", "Điều phối nam", 186, 2.6); m = a("Bàn điều phối thấp"); m.hop(-4.5, -2.0, -2.27, -1.62, 0, .12, .75); m.hop(-3.95, -2.4, -2.25, -1.72, .12, .7); m.tam([(-3.95, -2.2, .7), (-2.4, -2.2, .7), (-2.4, -1.75, .9), (-3.95, -1.75, .9)], .04, 1.3); m.hop(-4.45, -4.02, -2.25, -2.05, .1, .85, .9); m.hop(-2.33, -2.02, -2.25, -2.05, .1, .75, .9)
    n = c.noi_
    # máng cáp sàn kèm LED từ bàn ra từng cửa, chạy theo trục phòng, không cắt nhau
    for t, d in {"KH01": [(-4.35, 2.6), (-5.6, 2.6), CUA["KH01"]], "KH05": [(-2.9, 2.95), (-2.9, 4.2), (-.83, 4.2), CUA["KH05"]], "KH02": [(-2.5, 2.95), (-2.5, 3.9), CUA["KH02"]], "KH03": [(-2.25, 2.5), (-.2, 2.5), (-.2, .22), CUA["KH03"]], "KH07": [(-2.25, 1.9), (-1, 1.9), (-1, -.6), (.75, -.6), CUA["KH07"]],
                 "KH06": [(-2.9, 1.6), (-2.9, -1.2), (-.9, -1.2), CUA["KH06"]], "KH04": [(-4, 1.6), (-4, 0), (-5.52, 0), CUA["KH04"]], "KH13": [(-4.35, 2.0), (-5, 2.0), (-5, .6), CUA["KH13"]]}.items():
        n("Máng cáp sàn", ("CUM-19", t), [(*q, .03) for q in d], r=.05); n("LED sàn", ("CUM-19", t), [(a_ + .12, b_ + .12, .02) for a_, b_ in d], r=.022)
        s = (x + np.clip(p - x, -1.05, 1.05), y + np.clip(r - y, -.67, .67)); g = (p, s[1]) if abs(r - y) > abs(p - x) else (s[0], r); d = [(s[0], s[1], .03), ((p if abs(r - y) >= abs(p - x) else s[0]), (s[1] if abs(r - y) >= abs(p - x) else r), .03), (p, r, .03)]; n("Máng cáp sàn", ("CUM-19", t), d, r=.05); n("LED sàn", ("CUM-19", t), [(q_[0] + .13, q_[1] + .13, .02) for q_ in d], r=.022)
    n("Ống vòng trên cửa", ("CUM-20", "CUM-21"), [(-2.45, 6.2, 1.9), (-2.45, 6.6, 2.35), (-.9, 6.9, 2.45), (-.42, 6.35, 2.5)], r=.08); n("Máng cáp trần", ("CUM-20", "CUM-21"), [(-2.6, 6.25, 2.0), (-1.6, 6.75, 2.6), (-.4, 6.3, 2.68)], r=.05)
    n("Ống vòng trên cửa", ("CUM-20", "CUM-24"), [(1.4, 4.5, 2.5), (1.6, 3.9, 2.4), (1.4, 2.5, 1.8)], r=.08); n("Máng cáp trần", ("CUM-20", "CUM-24"), [(1.45, 4.45, 2.68), (1.75, 3.6, 2.55), (1.4, 2.3, 1.95)], r=.05)
    n("Ống vòng trên cửa", ("CUM-21", "CUM-22"), [(-4.5, 6.2, 1.6), (-4.8, 6.7, 2.2), (-6.2, 6.8, 2.2), (-6.2, 6.4, 1.0)], r=.08); n("Máng cáp trần", ("CUM-21", "CUM-22"), [(-4.4, 6.25, 1.75), (-5.0, 6.9, 2.35), (-6.3, 6.7, 2.2), (-6.1, 6.45, .9)], r=.05)
    n("Máng cáp chân vách", ("CUM-22", "CUM-23"), [(-8.0, 4.7, .12), (-8.0, 4.2, .12)], r=.07); n("LED chân vách", ("CUM-22", "CUM-23"), [(-7.75, 4.85, .04), (-7.33, 4.3, .04), (-7.33, 1.5, .04)], r=.025)
    n("Máng cáp chân vách", ("CUM-23", "CUM-25"), [(-8.0, -.3, .12), (-7.2, -1.5, .12), (-6.4, -2.4, .12)], r=.07); n("LED chân vách", ("CUM-23", "CUM-25"), [(-7.8, -.2, .04), (-7.0, -1.4, .04), (-6.2, -2.3, .04)], r=.025)
    return c


def kh05():
    c = Canh(); a = c.cum_("CUM-26", "Phễu và lò", 208, 2.75); m = a("Phễu vật liệu [0,7x1,35 cao 1,2]"); m.hop(-2.8, -2.1, 9.5, 10.9, 0, .5, .9); V = [(-2.65, 9.7, -1.5), (-2.25, 9.7, -1.5), (-2.25, 10.7, -1.5), (-2.65, 10.7, -1.5), (-2.85, 9.45, -.82), (-2.05, 9.45, -.82), (-2.05, 10.95, -.82), (-2.85, 10.95, -.82)]; m.khoi(V, [[4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]])      # vách tây ở phía gần nên không quá 1,2 u, kẻo che lò
    m = a("Lò tinh chế [1,35x0,7 cao 2,2]"); m.hop(-2.7, -1.35, 10.95, 11.7, 0, 1.5); m.hop(-2.62, -1.43, 11.05, 11.65, 1.5, 1.75, .85); m.ong((-2.05, 10.95, .85), (-2.05, 10.86, .85), .38, 1.2, 16); m.ong((-2.05, 10.86, .85), (-2.05, 10.84, .85), .27, 1.6, 16); m.ong((-2.3, 11.4, 1.75), (-2.3, 11.4, 2.7), .15, .95); m.hop(-1.62, -1.38, 10.9, 10.95, 1.0, 1.35, 1.55)
    a = c.cum_("CUM-27", "Bàn chế tạo", 238, 1.6); m = a("Bàn chế tạo [1,6x0,65 cao 0,6]"); m.hop(-1.3, .3, 10.95, 11.55, 0, .5, .8); m.hop(-1.34, .34, 10.88, 11.58, .5, .6, 1.1); m.hop(-1.2, -.95, 10.95, 11.15, .6, .8, .8); [m.hop(-1.2 + i * .5, -.8 + i * .5, 10.92, 10.95, .12, .42, .6, .3) for i in range(3)]
    m = a("Tay máy cao 2,6"); m.ong((-.35, 11.35, .6), (-.35, 11.35, .95), .22, 1.05, 12); m.ong((-.35, 11.35, .95), (-.55, 11.45, 2.05), .12, 1.05); m.ong((-.55, 11.45, 2.05), (-.5, 11.4, 2.05), .19, .8, 12); m.ong((-.55, 11.45, 2.05), (-.05, 11.2, 2.5), .1, 1.05); m.ong((-.05, 11.2, 2.5), (.05, 11.1, 1.35), .08, 1.05); [m.ong((.05, 11.1, 1.35), (.05 + d, 11.05, 1.05), .035, .8) for d in (-.12, .12)]
    m = a("Bảng dụng cụ và bản vẽ chiếu nổi"); m.hop(-1.25, .25, 11.7, 11.78, 1.05, 1.95, .8); [m.hop(-1.15 + i * .2, -1.06 + i * .2, 11.66, 11.7, 1.2, 1.2 + .25 + .2 * (i % 3), 1.4, .3) for i in range(7)]; [m.ong((-.95, 11.2, .62), (-.95 + p, 11.2 + r, 1.2), .012, 1.4, 4) for p, r in ((-.2, 0), (.2, 0), (0, .15))]; m.hop(-1.15, -.75, 11.15, 11.3, 1.2, 1.45, 1.4)
    a = c.cum_("CUM-28", "Máy in và thành phẩm", 186, 1.95); m = a("Máy in vật liệu [0,6x0,9 cao 1,5]"); m.hop(.25, .85, 9.75, 10.7, 0, .7); [m.hop(x, x + .07, y, y + .07, .7, 1.5, .8) for x in (.25, .78) for y in (9.75, 10.63)]; m.hop(.25, .85, 9.75, 10.7, 1.42, 1.52, 1.05); m.hop(.4, .7, 9.98, 10.45, .72, .95, 1.4); m.hop(.45, .65, 10.1, 10.3, 1.2, 1.42, .6)
    m = a("Kệ thành phẩm [0,6x1 cao 1,9]"); [m.hop(x, x + .07, y, y + .07, 0, 1.9, .75) for x in (.27, .78) for y in (8.75, 9.62)]; [m.hop(.25, .85, 8.75, 9.7, h, h + .06, 1.05) for h in (.3, .95, 1.6)]; [m.hop(.35, .75, y, y + .28, h + .06, h + .36, .9 + .2 * (i % 2)) for i, (y, h) in enumerate((q, h) for h in (.3, .95) for q in (8.86, 9.28))]; m.hop(.3, .8, 8.85, 9.6, 1.66, 1.9, .8)
    n = c.noi_; n("Băng ngắn", ("CUM-26", "CUM-27"), [(-1.6, 11.1, .72), (-1.15, 11.1, .72)], r=.12); n("LED chạy liền", ("CUM-26", "CUM-27"), [(-2.05, 9.5, .05), (-2.05, 10.8, .05), (.2, 10.8, .05)], r=.03); n("Ray trần", ("CUM-26", "CUM-27"), [(-2.6, 10.75, 2.55), (-.1, 10.75, 2.55)], r=.07)
    n("Ray trần", ("CUM-27", "CUM-28"), [(-.1, 10.75, 2.55), (.55, 10.75, 2.55), (.55, 8.8, 2.55)], r=.07); n("Máng cáp", ("CUM-27", "CUM-28"), [(.3, 11.45, .4), (.92, 11.2, .4), (.92, 8.8, .4)], r=.06); n("LED chạy liền", ("CUM-27", "CUM-28"), [(.2, 10.8, .05), (.17, 8.7, .05)], r=.03)
    return c


def kh01():
    c = Canh(); a = c.cum_("CUM-58", "Hàng buồng", 226, 2.85); m = a("Bốn buồng [0,62x1,4 cao 0,6]"); [(m.hop(x, x + .62, 9.95, 11.35, 0, .34, .85), m.hop(x + .04, x + .58, 10.0, 11.3, .34, .6, 1.12), m.hop(x + .1, x + .52, 10.62, 11.2, .6, .63, .6 if i else 1.5)) for i, x in enumerate((-7.22, -6.48, -5.74, -5.0))]
    m = a("Khung sau lưng buồng, mỗi buồng một màn"); m.hop(-7.3, -4.35, 11.5, 11.7, 0, 2.0, .8); [m.hop(x + .08, x + .54, 11.44, 11.5, 1.15, 1.6, 1.5) for x in (-7.22, -6.48, -5.74, -5.0)]; [m.ong((x + .31, 11.42, 1.05), (x + .31, 11.3, .5), .05, 1.1) for x in (-7.22, -6.48, -5.74, -5.0)]
    a = c.cum_("CUM-59", "Máy làm lạnh và hồi sức", 196, 1.85); m = a("Máy làm lạnh gắn vách"); m.hop(-4.1, -3.8, 10.2, 11.2, 0, 1.9); m.hop(-4.05, -3.8, 9.35, 10.15, .5, 1.5, 1.1); m.ong((-3.95, 11.2, 1.7), (-4.4, 11.6, 1.85), .07); [m.hop(-4.14, -4.1, y, y + .3, .9, 1.2, .5) for y in (10.3, 10.75)]; return c


def kh02():
    c = Canh(); a = c.cum_("CUM-62", "Mặc đồ", 200, 1.95); m = a("Băng ghế thấp [1,9x0,35 cao 0,4]"); m.hop(3.95, 5.85, 5.02, 5.38, .3, .4, 1.1); m.hop(4.05, 5.75, 5.08, 5.36, 0, .3, .75); m = a("Hai bộ đồ treo và bảng"); [m.hop(x, x + .4, 5.4, 5.5, .75, 1.8, .9) for x in (4.0, 4.5)]; m.hop(5.1, 5.75, 5.42, 5.5, .8, 1.45, 1.3)
    a = c.cum_("CUM-61", "Vòng cửa", 220, 1.85); m = a("Màn áp suất trên vòng cửa"); m.hop(6.28, 6.36, 3.55, 4.55, 2.15, 2.6, 1.4)
    a = c.cum_("CUM-63", "Nạp Oxy", 186, 2.1); m = a("Trụ nạp thấp"); m.hop(4.0, 4.7, 2.6, 2.9, 0, .8); [m.ong((x, 2.78, 0), (x, 2.78, .72), .13, 1.1, 12) for x in (4.95, 5.27)]; m.hop(5.5, 6.0, 2.62, 2.88, 0, .55, .9); m.ong((4.7, 2.75, .3), (6.0, 2.75, .3), .05); return c


def kh03():
    c = Canh(); a = c.cum_("CUM-64", "Kệ và tay máy", 210, 3.75); m = a("Kệ cao [0,45x2,1 cao 2,4]"); [m.hop(5.72, 6.18, -.9, 1.2, h, h + .06, 1.1) for h in (.1, .68, 1.26, 1.84, 2.36)]; [m.hop(x, x + .06, y, y + .06, 0, 2.4, .75) for x in (5.7, 6.12) for y in (-.92, .12, 1.16)]; [m.hop(5.78, 6.1, y, y + w, h, h + e, k) for y, w, h, e, k in ((-.8, .4, .16, .4, .95), (-.3, .35, .16, .34, 1.15), (.25, .5, .16, .4, .85), (-.75, .55, .74, .36, 1.1), (.3, .35, .74, .4, .95), (.75, .35, .74, .3, 1.15), (-.8, .3, 1.32, .4, .9), (.4, .6, 1.32, .34, 1.05), (-.2, .5, 1.9, .36, 1.0))]
    m = a("Ray và tay máy trước kệ"); m.ong((5.45, -1.1, 2.3), (5.45, 1.35, 2.3), .06, 1.1); m.ong((5.45, .1, 2.3), (5.45, .1, 1.5), .05, 1.1); m.hop(5.33, 5.57, 0, .22, 1.35, 1.5, 1.2); m = a("Màn tồn kho vách bắc"); m.hop(4.1, 5.4, 1.42, 1.5, .85, 1.65, 1.4)
    a = c.cum_("CUM-66", "Nhận hàng", 184, 1.8); m = a("Băng ngắn có cân [1,8x0,45 cao 0,6]"); m.hop(3.8, 5.6, -1.45, -1.0, .45, .6, 1.1); [m.hop(x, x + .08, y, y + .08, 0, .45, .75) for x in (3.85, 4.7, 5.45) for y in (-1.42, -1.1)]; m.hop(4.3, 4.7, -1.4, -1.05, .6, .92, 1.0); m.hop(5.1, 5.45, -1.42, -1.38, .6, .9, 1.4); return c


def kh04():
    c = Canh(); a = c.cum_("CUM-69", "Tủ điện", 200, 2.1); m = a("Tủ điện gắn vách đông"); m.hop(-4.1, -3.82, -6.9, -6.1, 0, 2.0); m.hop(-4.08, -3.82, -5.5, -4.85, 0, 1.7, .92); m.hop(-4.0, -3.84, -6.05, -5.55, .95, 1.75, 1.45); m.hop(-4.05, -3.82, -6.05, -5.55, .1, .85, .85); a = c.cum_("CUM-67", "Tời neo", 200, 1.65); m = a("Máng cáp sàn tới tời"); m.hop(-5.1, -4.1, -6.35, -6.1, 0, .03, .8); return c


def kh06():
    c = Canh(); a = c.cum_("CUM-70", "Vách màn hình", 214, 2.1); m = a("Bàn máy thấp [0,6x2,1 cao 0,6]"); m.hop(.55, 1.15, -7.25, -5.15, 0, .52, .85); m.hop(.48, 1.18, -7.3, -5.1, .52, .6, 1.12); m = a("Ba màn cao thấp"); m.hop(1.0, 1.12, -6.75, -5.65, .75, 1.75, 1.45); m.hop(1.08, 1.18, -7.3, -6.8, 1.0, 1.55, 1.4); m.hop(1.08, 1.18, -5.6, -5.1, 1.35, 1.95, 1.4); m.hop(1.12, 1.2, -6.6, -5.8, 1.95, 2.5, 1.35)
    a = c.cum_("CUM-72", "Quầy Shop", 205, 1.95); m = a("Quầy thấp có mái [0,6x1,95 cao 0,6]"); m.hop(-2.25, -1.65, -6.8, -4.85, 0, .52, .9); m.hop(-2.3, -1.6, -6.85, -4.8, .52, .6, 1.15); [m.hop(-2.22, -2.16, y, y + .06, .6, 1.5, .8) for y in (-6.75, -4.95)]; m.hop(-2.32, -1.95, -6.85, -4.8, 1.5, 1.6, 1.1); [m.hop(-2.1, -1.85, y, y + .25, .6, .6 + h, 1.0) for y, h in ((-6.6, .25), (-6.1, .18), (-5.4, .3))]
    a = c.cum_("CUM-71", "Máy chủ và ăng ten", 186, 2); m = a("Hai tủ máy chủ thấp"); [m.hop(x, x + .75, -7.6, -7.25, 0, 1.0, k) for x, k in ((-1.35, 1), (-.5, .9))]; m.ong((.3, -7.45, .4), (.3, -7.45, 1.2), .07); m.ong((-1.35, -7.42, .5), (.3, -7.42, .5), .06); return c


def kh13():
    c = Canh(); a = c.cum_("CUM-81", "Bơm nhiên liệu", 200, 2.75); m = a("Bơm, bình và màn âm vách bắc"); m.hop(-13.1, -12.3, 3.0, 3.3, 0, 1.6); [m.ong((x, 3.12, .1), (x, 3.12, 1.5), .22, 1.1, 14) for x in (-12.0, -11.5)]; m.hop(-11.2, -10.5, 3.05, 3.3, .1, 1.1, .95); m.hop(-11.15, -10.55, 3.08, 3.2, 1.15, 1.75, 1.45); return c


PHONG = {"HUB": dict(ham=hub, cam=(-3.3, 2.7), nguoi=(-4.6, .2), ten="Trung tâm, bản đã sửa", chu=(31.7, 11)), "KH05": dict(ham=kh05, cam=(-1.05, 9.9), nguoi=(-.9, 9.2), ten="Xưởng, bản đã sửa", chu=(13.4, 1.7)),
    "KH01": dict(ham=kh01, cam=(-5.75, 10.1), tu_do=True), "KH02": dict(ham=kh02, cam=(4.7, 4.4), tu_do=True), "KH03": dict(ham=kh03, cam=(4.55, .5), tu_do=True), "KH04": dict(ham=kh04, cam=(-5.9, -5.4), tu_do=True), "KH06": dict(ham=kh06, cam=(-.75, -5.1), tu_do=True), "KH07": dict(ham=Canh, cam=(7.0, -7.0), tu_do=True), "KH13": dict(ham=kh13, cam=(-12.3, .9), tu_do=True)}


SAN = {"HUB": (-8.15, 1.35, -2.55, 6.95), "KH01": (-7.7, -3.8, 7.7, 11.8), "KH02": (2.85, 6.35, 2.55, 5.45), "KH03": (2.85, 6.2, -1.5, 1.5), "KH04": (-7.85, -3.8, -7.85, -4.1), "KH05": (-2.85, .9, 7.85, 11.95), "KH06": (-2.85, 1.2, -7.7, -3.45), "KH13": (-14.5, -9.5, -1.8, 3.3)}
_px = lambda X, Y: (((X - 960) / (55 * R) + (540 - Y) / 27.5) / 2, ((540 - Y) / 27.5 - (X - 960) / (55 * R)) / 2)      # px tranh trạm sang tọa độ sàn
CANG = [_px(*v) for v in ((1315, 690), (1740, 690), (1790, 635), (1790, 470), (1735, 410), (1300, 410), (1240, 470), (1240, 600))]      # Cảng nằm ngang trên màn hình, đo từ tranh
SAN["KH07"] = (5.5, 8.5, -9, -6)
tam8 = lambda ten: np.mean(CANG, 0) if ten == "KH07" else np.array(((SAN[ten][0] + SAN[ten][1]) / 2, (SAN[ten][2] + SAN[ten][3]) / 2))
hinh8 = lambda ten, no: [tuple(tam8(ten) + (np.array(p) - tam8(ten)) * (1 + no / 4)) for p in CANG] if ten == "KH07" else bat_giac(SAN[ten], no)


def bat_giac(b, no=0., vat=.29):
    x0, x1, y0, y1 = b[0] - no, b[1] + no, b[2] - no, b[3] + no; v = vat * min(x1 - x0, y1 - y0); return [(x0 + v, y0), (x1 - v, y0), (x1, y0 + v), (x1, y1 - v), (x1 - v, y1), (x0 + v, y1), (x0, y1 - v), (x0, y0 + v)]


LOI = {"HUB": [(-6.6, -4.6, 6.9, 8.2), (-1.9, .2, 6.9, 8.4), (1.3, 3.2, 3.1, 4.8), (1.3, 3.2, -.6, 1.1), (-6.5, -4.6, -4.4, -2.5), (-1.8, 0, -3.9, -2.5), (-9.9, -8, -.4, 1.6), "cang"], "KH05": [(-1.9, .2, 6.6, 8.0)], "KH01": [(-6.6, -4.6, 6.9, 7.9)], "KH02": [(1.6, 3.0, 3.1, 4.75)], "KH03": [(1.6, 3.0, -.55, 1.0)], "KH04": [(-6.45, -4.6, -4.3, -2.9)], "KH06": [(-1.75, -.05, -3.6, -2.9)], "KH07": ["cang"], "KH13": [(-9.7, -8.3, -.4, 1.6)]}


def ngoai(ma, can, to):
    """Ngoài vách của phòng Ember, lát bằng bộ vỏ chung của cinder.py: bờ tối, sàn kỹ thuật, nóc phòng bên. Phần trong phòng giữ tranh trạm."""
    import cinder as K
    class k: co = to.size
    k.can = staticmethod(can); k.dan = lambda t, im, x, y: K.Kho.dan(k, t, im, x, y); k.da = lambda p, mem=0: K.Kho.da(k, p, mem); goc = to.copy(); b = SAN[ma]
    da = lambda p, mem=0: K.Kho.da(k, p, mem)
    to.paste((13, 12, 40, 255), (0, 0, *to.size)); K.lat(k, to, K.BO_XAC, (-38, 30, -32, 40), -2, mem=34, toi=.62); K.lat(k, to, K.NOC, (-12.4, 5.6, -8.2, 11.8), -1.1, toi=.55)
    for a, y in ((-12.4, 7.1), (-12.4, -4.1), (-12.4, 12.1)): K.lat(k, to, K.KHE_KT, (a, 5.6, y, y + 1.7), -.75, toi=.72)
    for a, x in ((-8.2, -9.6), (-8.2, 1.4)): K.lat(k, to, K.KHE_KT, (x, x + 1.7, a, 12), -.72, dao=True, toi=.72)
    def khoi8(d8, h, day, tam=None):      # khối tám cạnh: hông, mép nóc, mặt nóc lấy từ mảng nóc
        d = ImageDraw.Draw(to)
        g = np.mean(d8, 0)
        for q in sorted(range(8), key=lambda q: -sum(np.add(d8[q], d8[(q + 1) % 8]))):
            p, r = np.array(d8[q]), np.array(d8[(q + 1) % 8]); n = ((p + r) / 2 - g) @ (1, -1); toi = n > 0; c = (30, 27, 56) if toi else (40, 35, 70); C = lambda v: tuple(int(x * v) for x in c) + (255,); dai = np.hypot(*(r - p)); at = lambda t, z: can(*(p + (r - p) * t), h - z)
            d.polygon([at(0, day), at(1, day), at(1, 0), at(0, 0)], fill=C(1), outline=(12, 11, 34, 255))      # hông: dải viền, ô thép, ống ngang, khe thông gió
            d.polygon([at(0, day), at(1, day), at(1, day * .62), at(0, day * .62)], fill=C(.72)); d.line([at(0, .16), at(1, .16)], fill=C(.45), width=3); d.line([at(0, .13), at(1, .13)], fill=C(1.35), width=2); m_ = max(1, round(dai / 1.1)); u = np.random.default_rng(int(abs(p[0] * 13 + p[1] * 7 + q)))
            for e in range(m_):
                t0, t1 = (e + .06) / m_, (e + .94) / m_; z0, z1 = .28, day * .58; d.line([at((e + 1) / m_, .16), at((e + 1) / m_, day)], fill=C(.42), width=3); d.polygon([at(t0, z0), at(t1, z0), at(t1, z1), at(t0, z1)], fill=C(1.12 + .12 * u.uniform(-1, 1)), outline=C(.5))
                if u.random() < .4: v0, v1 = t0 + (t1 - t0) * .25, t0 + (t1 - t0) * .75; za, zb = z0 + (z1 - z0) * .25, z0 + (z1 - z0) * .72; d.polygon([at(v0, za), at(v1, za), at(v1, zb), at(v0, zb)], fill=C(.6), outline=C(.35)); [d.line([at(v0, za + (zb - za) * w_), at(v1, za + (zb - za) * w_)], fill=C(1.3), width=2) for w_ in (.2, .4, .6, .8)]
            for z, w_ in ((day * .68, 11), (day * .8, 7)): d.line([at(.02, z), at(.98, z)], fill=C(.35), width=w_ + 5); d.line([at(.02, z), at(.98, z)], fill=C(1.5), width=w_); d.line([at(.02, z - .02), at(.98, z - .02)], fill=C(2.0), width=2); [d.line([at((e + .5) / m_, z - .09), at((e + .5) / m_, z + .09)], fill=(96, 66, 58, 255), width=8) for e in range(m_)]
        d.polygon([can(*p, h) for p in d8], fill=(74, 66, 104, 255), outline=(12, 11, 34, 255)); cx, cy = np.mean(d8, 0); t = [((x - cx) * .9 + cx, (y - cy) * .9 + cy) for x, y in d8]; l = Image.new("RGBA", to.size); xs, ys = zip(*d8); dx, dy = (abs(int(cx * 7)) % 5) * .9, (abs(int(cy * 5)) % 9) * 1.1; K.lat(k, l, K.NOC, (min(xs) - dx, max(xs), min(ys) - dy, max(ys)), h); m = Image.composite(l.getchannel("A"), Image.new("L", to.size), da([(*p, h) for p in t])); l.putalpha(m); to.alpha_composite(l); ImageDraw.Draw(to).line([can(*p, h) for p in (*t, t[0])], fill=(12, 11, 34, 255), width=4)
    for ten in sorted([t for t in SAN if t != ma], key=lambda t: -sum(tam8(t))): h = 2.0 if sum(tam8(ten)) > sum(tam8(ma)) - .7 else .35; khoi8(hinh8(ten, .55), h, h + 1.1)
    for tx, ty in ((-3.1, 16.0), (-7.4, 17.2), (-9.4, 4.6 - 14)):      # tấm pin tám cạnh, lưới ô tối
        q = bat_giac((tx - 1.9, tx + 1.9, ty - 1.9, ty + 1.9)); d = ImageDraw.Draw(to)
        if ma != "HUB" and ty > 0 or ty < 0: d.polygon([can(x, y, -.16) for x, y in q], fill=(20, 18, 42, 255)); d.polygon([can(*p) for p in q], fill=(70, 62, 98, 255), outline=(12, 11, 34, 255)); t = [(tx + (x - tx) * .9, ty + (y - ty) * .9) for x, y in q]; l = Image.new("RGBA", to.size, (24, 26, 58, 255)); e = ImageDraw.Draw(l); [(e.line([can(tx - 2 + v * .32, ty - 2), can(tx - 2 + v * .32, ty + 2)], fill=(44, 46, 86, 255) if v % 6 else (12, 11, 34, 255), width=2 if v % 6 else 6), e.line([can(tx - 2, ty - 2 + v * .32), can(tx + 2, ty - 2 + v * .32)], fill=(44, 46, 86, 255) if v % 6 else (12, 11, 34, 255), width=2 if v % 6 else 6)) for v in range(14)]; l.putalpha(da([can_ for can_ in [(*v, 0) for v in t]])); to.alpha_composite(l)
    cao = 1.15 if ma == "HUB" else 2.15; n = hinh8(ma, .75); M = Image.new("L", to.size); d = ImageDraw.Draw(M); d.polygon([can(*p, -.1) for p in n], fill=255); d.polygon([can(*p, h) for p, h in zip(n, (0, 0, 0, cao, cao, cao, cao, 0) if ma == "KH07" else (0, 0, cao, cao, cao, cao, cao * (ma in ("HUB", "KH13")), 0))], fill=255); [d.polygon([can(x, y) for x, y in ([_px(*q) for q in ((1035, 505), (1236, 505), (1236, 628), (1035, 628))] if v == "cang" else ((v[0], v[2]), (v[1], v[2]), (v[1], v[3]), (v[0], v[3])))], fill=255) for v in LOI[ma]]; to.paste(goc, (0, 0), M)
    if ma == "KH01":      # buồng cũ quá to, che đi rồi đặt buồng đúng cỡ
        d = ImageDraw.Draw(to); q = bat_giac(b, .05); d.polygon([can(*p) for p in q], fill=(84, 66, 104, 255)); [d.polygon([can(*q[e]), can(*q[f]), can(*q[f], 2.05), can(*q[e], 2.05)], fill=c_, outline=(24, 20, 46, 255)) for e, f, c_ in ((2, 3, (112, 88, 122, 255)), (3, 4, (140, 112, 138, 255)), (4, 5, (128, 102, 132, 255)))]
    if ma in ("KH05", "KH02", "KH01"):      # vách tây và nam nằm phía gần: dựng thấp 0,55 u, chừa cửa
        n1, n2 = bat_giac(b, .12), bat_giac(b, .5); d = ImageDraw.Draw(to)
        for q, doan in {"KH05": ((6, [(0, 1)]), (7, [(0, 1)]), (0, [(0, .06), (.86, 1)])), "KH02": ((7, [(0, 1)]), (0, [(0, 1)])), "KH01": ((6, [(0, 1)]), (7, [(0, 1)]), (0, [(0, .08), (.92, 1)]))}[ma]:
            for e, f in doan: L = lambda n_, t: tuple(np.array(n_[q]) * (1 - t) + np.array(n_[(q + 1) % 8]) * t); d.polygon([can(*L(n2, e), 0), can(*L(n2, f), 0), can(*L(n2, f), .55), can(*L(n2, e), .55)], fill=(120, 98, 130, 255), outline=(20, 18, 44, 255)); d.polygon([can(*L(n1, e), .55), can(*L(n1, f), .55), can(*L(n2, f), .55), can(*L(n2, e), .55)], fill=(226, 208, 212, 255), outline=(20, 18, 44, 255))
    return M


def anh(ma, dan_gpt):
    p = PHONG[ma]; c = p["ham"](); W, H = 1920, 1080; k = U / TR; cx, cy = p["cam"][0] - p["cam"][1], p["cam"][0] + p["cam"][1]; can = lambda x, y, h=0.: (W / 2 + ((x - y) - cx) * U * R, H / 2 - ((x + y) - cy) * U / 2 - U * R * h)
    # camera kẹp trong tranh trạm, trừ phòng ở rìa: ngoài tranh đã có bộ vỏ lấp
    kep = lambda v, a, b: v if p.get("tu_do") else np.clip(v, a, b)
    px, py = kep(960 + cx * TR * R, W / 2 / k, 1920 - W / 2 / k), kep(540 - cy * TR / 2, H / 2 / k, 1080 - H / 2 / k); cx, cy = (px - 960) / (TR * R), (540 - py) / (TR / 2)
    g = Image.open(TRANH).convert("RGB"); x0, y0 = 960 + cx * TR * R - W / 2 / k, 540 - cy * TR / 2 - H / 2 / k; to = g.transform((W, H), Image.AFFINE, (1 / k, 0, x0, 0, 1 / k, y0), Image.BICUBIC).convert("RGBA")
    if not dan_gpt: l = to.convert("L").point(lambda v: int(v * .5 + 14)); to = Image.merge("RGBA", (l, l, l, to.getchannel("A")))
    xa = lambda m: np.mean([sum(m.tf((v[0] + v[1]) / 2, (v[2] + v[3]) / 2) if getattr(m, "tf", None) else ((v[0] + v[1]) / 2, (v[2] + v[3]) / 2)) for v in m.nen]); q = U / P.PX
    def ve(m): im, x, y = m.ve(); im = im.resize((max(1, round(im.width * q)), max(1, round(im.height * q))), Image.LANCZOS); X, Y = (round(a + b * q) for a, b in zip(can(0, 0), (x, y))); X0, Y0 = max(0, -X), max(0, -Y); X < W and Y < H and to.alpha_composite(im, (max(0, X), max(0, Y)), (X0, Y0)) if im.width > X0 and im.height > Y0 else None
    if dan_gpt: ngoai(ma, can, to).save(D / f"gpt/dan-{ma}-phong.png")
    san = [m for m in c.noi if "sàn" in m.ten or "chân vách" in m.ten or "chạy liền" in m.ten]; [ve(m) for m in san]; [ve(m) for m in sorted([*c.mon, *[m for m in c.noi if m not in san]], key=xa, reverse=True)]
    if dan_gpt: to.convert("RGB").save(D / f"gpt/dan-{ma}.png"); return
    v = Image.open(D / "mon/viet.png").convert("RGBA"); v = v.resize((round(v.width * U / v.height), round(U)), Image.LANCZOS); x, y = can(*p["nguoi"]); d = ImageDraw.Draw(to); d.ellipse((x - 34, y - 20, x + 34, y + 20), outline="#FFFFFF", width=3); to.alpha_composite(v, (round(x - v.width / 2), round(y - U * .93))); d = ImageDraw.Draw(to); da = []
    if ma == "HUB":      # lối trống 2,5 u quanh mép bàn
        A = [can(-3.3 + (1.05 + 2.5 * np.cos(t) * 0) * np.sign(np.cos(t)) + 2.5 * np.cos(t), 2.275 + .675 * np.sign(np.sin(t)) + 2.5 * np.sin(t)) for t in np.linspace(.01, 2 * np.pi + .01, 90)]; d.line(A + A[:1], fill=(230, 230, 240, 255), width=2)
    for k_, t in c.cum.items():
        ds = [m for m in c.mon if m.cum == k_]; pt = [m.tf((v[0] + v[1]) / 2, (v[2] + v[3]) / 2) if getattr(m, "tf", None) else ((v[0] + v[1]) / 2, (v[2] + v[3]) / 2) for m in ds for v in m.nen]; X, Y = can(*np.mean(pt, 0), max(b for m in ds for b in m.bac)); w = d.textlength(t["ten"], font=F(18)) / 2 + 8; Y -= 40
        while any(abs(X - a) < w + b and abs(Y - e) < 32 for a, b, e in da): Y -= 6
        da.append((X, w, Y)); d.rounded_rectangle((X - w, Y - 3, X + w, Y + 27), 6, fill=(18, 18, 24, 255)); d.text((X, Y), t["ten"], "#FFFFFF", F(18), anchor="ma")
    s = sum(t["dai"] for t in c.cum.values()); so = f"Cụm dài {s:.1f} u: {s / p['chu'][0]:.0%} cả chu vi, {s / (p['chu'][0] - p['chu'][1]):.0%} phần không phải cửa"; [d.text((1896, 30 + i * 28), z, "#FFFFFF" if i == 0 else "#D0D0DC", F(24 if i == 0 else 18), anchor="ra", stroke_width=3, stroke_fill="#14141C") for i, z in enumerate((p["ten"] + ", bản khối nội bộ", so, "Cam: đường nối thật giữa các cụm"))]
    to.convert("RGB").save(D / f"khoi-{ma}.png"); thieu = [k_ for k_, t in c.dem.items() if len(t) < 2]; assert not thieu, thieu; print(ma, so, "| đường nối", len(c.noi))


def khung(ma):
    """Khung kiểm có người đúng cỡ đặt lên tranh đã vẽ. Tranh sạch: <mã>-kin.png."""
    import khop_khung as KH
    p, n = PHONG[ma], D / f"gpt/{ma}"; f = [q for q in ("o3-01.png", "o2-01.png", "o1-01.png") if (n / q).exists()][0]; im, M, e = KH.khop(n / f, D / f"gpt/dan-{ma}.png"); g = Image.open(n / f).convert("RGB").resize((1920, 1080), Image.LANCZOS); m = Image.new("L", g.size, 255).transform(g.size, Image.AFFINE, M.ravel()); g.paste(im, (0, 0), m.point(lambda v: 255 * (v > 250))); 
    a = np.asarray(g).astype(float); w = np.asarray(Image.open(D / f"gpt/dan-{ma}-phong.png").convert("L").filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(5))) / 255.; q = w < .02; tb, do = a[q].mean(0), a[q].std(0); b = (a - tb) / do * np.array((17, 15, 20.)) + np.array((29, 25, 47.)); a = a * w[..., None] + b * (1 - w[..., None])      # ngoài vách: mọi phòng về cùng tông với C1
    if ma == "KH07":      # mẩu màn và thùng của phòng bên còn sót: hạ thành mảng vỏ tối
        w = Image.new("L", g.size); d = ImageDraw.Draw(w); d.polygon([(408, 636), (424, 626), (562, 716), (546, 802), (400, 706)], fill=255); d.polygon([(412, 180), (498, 180), (498, 345), (412, 392)], fill=255); w = np.asarray(w.filter(ImageFilter.GaussianBlur(2)))[..., None] / 255.; L = a.mean(2, keepdims=True); a = a * (1 - w) + (np.array((20, 17, 36.)) + L * np.array((.17, .15, .2))) * w
    g = Image.fromarray(np.uint8(np.clip(a, 0, 255))); g.save(D / f"{ma}-kin.png")
    cx, cy = p["cam"][0] - p["cam"][1], p["cam"][0] + p["cam"][1]; k = U / TR
    if not p.get("tu_do"): px, py = np.clip(960 + cx * TR * R, 960 / k, 1920 - 960 / k), np.clip(540 - cy * TR / 2, 540 / k, 1080 - 540 / k); cx, cy = (px - 960) / (TR * R), (540 - py) / (TR / 2)
    x, y = {"HUB": (-5.2, .4), "KH05": (-.9, 9.4), "KH01": (-5.6, 8.9), "KH02": (4.4, 3.8), "KH03": (4.7, .2), "KH04": (-6.9, -5.0), "KH06": (-.4, -5.4), "KH07": (7.6, -8.2), "KH13": (-10.6, 1.0)}[ma]; X, Y = 960 + ((x - y) - cx) * U * R, 540 - ((x + y) - cy) * U / 2
    l = Image.new("RGBA", g.size); ImageDraw.Draw(l).ellipse((X - 34, Y - 16, X + 34, Y + 24), fill=(16, 14, 44, 150)); v = Image.open(D / "mon/viet.png").convert("RGBA"); v = v.resize((round(v.width * U / v.height), round(U)), Image.LANCZOS); g = g.convert("RGBA"); g.alpha_composite(l.filter(ImageFilter.GaussianBlur(4))); g.alpha_composite(v, (round(X - v.width / 2), round(Y - U * .93))); g = g.convert("RGB"); g.save(D / f"{ma}-khung.png"); g.convert("L").resize((480, 270), Image.LANCZOS).save(D / f"{ma}-xam-480.png"); print(ma, f, f"lệch giữa {np.median(e):.1f} px")


if __name__ == "__main__":
    if "khung" in sys.argv: [khung(v) for v in sys.argv[2:]]; sys.exit()
    for v in [a for a in sys.argv[1:] if a in PHONG] or PHONG: anh(v, "--dan" in sys.argv)
