"""ART-68, đợt làm dày Cinder: chín cụm giữa phòng (boi-canh-tung-noi.md 3.2, 6) vẽ rời trên nền xanh, và hình dẫn sàn, vách sập, lớp trên đầu cho C2, C3, C5, C6, C7.
python -B -X utf8 cinder2.py cum      -> gpt/cum/to1..3-dan.png, ba cụm một tờ, 180 px mỗi u
python -B -X utf8 cinder2.py san C3   -> gpt/C3/k-dan.png (cả khổ) và các ô s1, s2...
python -B -X utf8 cinder2.py loat     -> gpt/loat-cinder-2.tsv"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import cinder as K
from khoi_ember import Mon
P, D, U, R = K.P, K.D, K.U, K.R; XANH = (0, 200, 0); PXT = 180
hcn = lambda x0, x1, y0, y1: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def banh(m, x, y, r=.13): m.ong((x, y - .03, r), (x, y + .03, r), r, .5, 12)
# mỗi cụm: mã: (tâm x, tâm y, dài x, sâu y, hàm dựng quanh gốc 0; 0)
def c99(m):
    m.hop(-1.5, 1.5, -.7, .7, .22, .42, .9); m.hop(-1.44, 1.44, -.64, .64, .42, .5, 1.15); [m.hop(x, x + .16, y, y + .22, .5, .75, .75) for x in (-.95, .55) for y in (-.6, .38)]; [m.hop(-.75, .5, y, y + .07, .5, .56, .7) for y in (-.3, .23)]; [banh(m, x, y) for x in (-1.1, 1.0) for y in (-.66, .66)]; m.hop(1.02, 1.46, -.5, .5, .5, .7, 1.05); m.hop(1.1, 1.34, -.3, .1, .7, .75, 1.4)
def c100(m):
    m.hop(-1.1, 1.1, -.7, .7, 0, .1, .75); m.hop(-1.0, -.25, -.05, .6, .1, .75, 1.05); m.hop(-.98, -.3, -.6, -.15, .1, .5, .9); m.hop(-.1, 1.0, .1, .62, .1, .62); [m.quat_nam(x, .36, .63, .2) for x in (.2, .7)]; [m.ong((.15 + .55, -.35, .12 + i * .1), (.15 + .55, -.35, .2 + i * .1), .33 - .02 * i, .8 + .15 * (i % 2), 18) for i in range(3)]; m.tam([(-.15, -.62, .3), (.28, -.62, .3), (.28, -.3, .55), (-.15, -.3, .55)], .05, 1.35)
def c101(m):
    m.ong((-1.05, .2, .36), (.35, .2, .36), .34, 1.05, 18); m.ong((-1.15, .2, .36), (-1.05, .2, .36), .2, .8, 14); m.ong((.35, .2, .36), (.5, .2, .36), .26, .75, 14); [m.ong((x, .2, .36), (x + .08, .2, .36), .37, .8, 18) for x in (-.8, -.1)]; m.hop(.55, 1.15, -.1, .65, 0, .5); m.hop(.6, 1.1, 0, .55, .5, .75, .9); m.hop(-1.1, -.45, -.68, -.25, 0, .42, .9); m.hop(-.35, .35, -.66, -.2, 0, .36, 1.05); m.hop(.45, 1.15, -.66, -.2, 0, .3, .95); m.tam([(-.9, -.24, .1), (.4, -.24, .1), (.4, .0, .72), (-.9, .0, .72)], .04, 1.2)
def c102(m):
    m.hop(-.7, .7, -.55, .55, 0, .12, .75); m.ong((0, 0, .12), (0, 0, .8), .3, 1.05, 18); m.ong((0, 0, .8), (0, 0, .92), .38, .85, 18); m.ong((0, 0, .92), (0, 0, 1.08), .2, 1.05, 14); [(m.ong((s * .3, 0, .5), (s * .58, 0, .5), .13, .95), m.ong((s * .52, 0, .5), (s * .52, 0, .12), .11, .9)) for s in (-1, 1)]; m.van(-.12, -.36, .55, .24); m.van(.34, -.34, .3, .17); m.hop(-.62, -.34, -.5, -.3, .12, .7, 1.2)
def c103(m):
    m.hop(-.35, .35, -.3, .3, 0, .12, .75); m.ong((0, 0, .1), (0, 0, .5), .16, .9, 14); m.hop(-1.05, .75, -.38, .38, .5, .6, .9); m.hop(-1.02, .72, -.35, .35, .6, .7, 1.3); m.tam([(.72, -.35, .62), (1.12, -.35, .8), (1.12, .35, .8), (.72, .35, .62)], .07, 1.3); [m.hop(x, x + .08, -.4, .4, .69, .73, .6) for x in (-.7, -.1, .4)]; m.ong((-.95, .52, 0), (-.95, .52, 1.3), .05, .95); m.ong((-.95, .52, 1.3), (-.35, .45, 1.45), .045, .95); m.ong((-.35, .45, 1.45), (-.15, .42, 1.0), .045, .95); m.ong((-.15, .42, 1.0), (-.08, .4, .88), .2, 1.2, 14); m.hop(.75, 1.15, -.6, -.42, .45, .5, 1.2); m.ong((.95, -.51, 0), (.95, -.51, .45), .04, .8); m.hop(-1.18, -1.06, -.2, .25, .55, .8, .6); m.hop(-1.15, -.75, .42, .6, 0, .08, .7)
def c104(m):
    m.hop(-1.1, 1.1, -.1, .55, 0, .52, .9); m.hop(-1.1, 1.1, -.18, .55, .52, .58, 1.15); m.tam([(-.9, -.16, .56), (.7, -.16, .56), (.7, .15, .66), (-.9, .15, .66)], .04, 1.3); [m.tam([(x, .38, .58), (x + .5, .3, .58), (x + .5, .34, .75), (x, .42, .75)], .06, 1.4) for x in (-.7, .25)]; m.hop(.85, 1.0, .1, .25, .58, .68, 1.2); m.hop(-.75, -.25, -.55, -.35, .0, .1, .8); m.tam([(-.8, -.52, .06), (-.2, -.52, .06), (-.2, -.24, .3), (-.8, -.24, .3)], .08, 1.); [banh(m, x, -.5, .06) for x in (.0, .15)]; m.ong((-.2, -.4, .12), (.12, -.45, .12), .05, .8)
def c105(m):
    m.hop(-.9, .75, -.3, .5, .16, .6); [m.hop(-.86, .7, -.35, -.3, z, z + .11, 1.2 if z < .3 else .95) for z in (.2, .34, .48)]; m.hop(-.7, .1, -.55, -.3, .34, .44, 1.2); m.hop(-.92, .77, -.32, .52, .6, .66, 1.15); m.hop(-.8, -.1, -.3, .25, .66, .75, .85); m.tam([(-.75, .1, .66), (-.15, .1, .66), (-.15, .22, .75), (-.75, .22, .75)], .05, 1.4); [banh(m, x, y, .09) for x in (-.7, .55) for y in (-.27, .45)]; [m.ong((.55 + d, .25, .12), (.55 + d, .25, .72), .1, 1.15, 12) for d in (.28,)]; m.ong((.83, -.1, .12), (.83, -.1, .7), .1, 1., 12); m.ong((-.95, -.25, .5), (-.95, .45, .5), .035, .8)
def c106(m):
    m.hop(-.45, .45, -.5, .5, 0, .6, .85); m.hop(-.6, .6, -.65, .65, .6, .74, 1.1); m.hop(-.5, .5, -.55, .55, .74, .77, .55); [m.ong((x, y, .78), (x + .22, y + .1, .78), .02, 1.5) for x, y in ((-.35, -.2), (.05, .15), (-.1, -.35))]; m.hop(-.5, .5, -.72, -.65, .35, .5, 1.3)
def c107(m):
    m.hop(-.6, .6, -.5, .5, 0, .1, .75); m.ong((0, 0, .1), (0, 0, .2), .4, .9, 20); q = np.arange(0, 6.3, .39); V = lambda r, ng, x: [(r * np.cos(t), r * np.sin(t) * np.cos(ng), .44 + r * np.sin(t) * np.sin(ng) * .8 + x * np.cos(t)) for t in q]
    for r, ng, x in ((.36, 1.35, .05), (.35, .45, .1), (.34, 2.4, -.05)): v = V(r, ng, x); [m.ong(a, b, .035, 1.15, 6) for a, b in zip(v, v[1:]) if np.hypot(*np.subtract(a, b)[:2]) + abs(a[2] - b[2]) > .02]
    m.ong((-.06, 0, .4), (.06, .02, .48), .16, .85, 14); m.hop(-.58, -.4, -.45, .3, .1, .3, 1.)
CUM = {"CUM-103": (18, 19.4, 2.4, 1.2, c103), "CUM-104": (9.3, 15.95, 2.2, 1.1, c104), "CUM-105": (30.1, 16.55, 1.8, 1.1, c105), "CUM-99": (16, 4.7, 3, 1.4, c99), "CUM-100": (22.3, 4.7, 2.2, 1.4, c100), "CUM-101": (28.6, 4.7, 2.4, 1.4, c101), "CUM-102": (34.1, 7.55, 1.4, 1.1, c102), "CUM-106": (60, 18.95, 1.2, 1.3, c106), "CUM-107": (60, 6.9, 1.2, 1, c107)}
TO = [("CUM-103", "CUM-104", "CUM-105"), ("CUM-99", "CUM-100", "CUM-101"), ("CUM-102", "CUM-106", "CUM-107")]
GOC_TO = [(330, 640), (960, 640), (1590, 640)]      # điểm sàn giữa cụm trên tờ


def to_cum():
    for i, ds in enumerate(TO, 1):
        a = Image.new("RGB", (1920, 1080), XANH)
        for t, (X, Y) in zip(ds, GOC_TO): m = Mon(t, t, 178); CUM[t][4](m); im, x, y = m.ve(); k = PXT / P.PX; im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); a.paste(im, (round(X + x * k), round(Y + y * k)), im)
        a.save(D / f"gpt/cum/to{i}-dan.png")


def tren_dau():
    """Tờ lớp trên đầu, nền xanh: ray cẩu trần có móc, bó cáp thõng hai kiểu, tấm trần sập. 108 px mỗi u, dùng chung mọi phòng."""
    a = Image.new("RGB", (1920, 1080), XANH); g = np.random.default_rng(3)
    def dat(m, X, Y): im, x, y = m.ve(); a.paste(im, (round(X + x), round(Y + y)), im)
    m = Mon("t", "ray", 176); m.hop(-4, 4, -.12, .12, 0, .1); m.hop(-4, 4, -.05, .05, .1, .28, .85); m.hop(-4, 4, -.12, .12, .28, .36, 1.1); [m.hop(x, x + .1, -.16, .16, -.02, .4, .75) for x in (-3.4, -1.2, 1.4, 3.3)]; m.hop(.1, .75, -.24, .24, -.3, .02, 1.1); m.ong((.42, 0, -.3), (.42, 0, -1.1), .03, .9); m.ong((.34, 0, -1.1), (.5, 0, -1.1), .13, 1.15, 12); dat(m, 620, 330)
    m = Mon("t", "ray cong", 170); m.hop(-1.6, .2, -.12, .12, 0, .3); m.tam([(.2, -.12, .2), (1.6, -.12, -.35), (1.6, .12, -.35), (.2, .12, .2)], .12, 1.1); m.ong((.3, .05, .1), (.9, .1, -.7), .04, .9); dat(m, 1480, 260)
    for X, Y, n, dai in ((420, 700, 6, 2.6), (980, 720, 4, 3.4)):
        m = Mon("t", "cap", 150)
        for e in range(n):
            q = [(-dai / 2 + dai * t, .08 * (e - n / 2), .5 - (1.1 + .18 * e) * 4 * t * (1 - t)) for t in np.linspace(0, 1, 13)]; [m.ong(b, c, .045 + .02 * (e % 2), .8 + .12 * (e % 3)) for b, c in zip(q, q[1:])]
        m.hop(-dai / 2 - .2, -dai / 2 + .1, -.3, .3, .4, .62, 1.2); m.hop(dai / 2 - .1, dai / 2 + .2, -.3, .3, .4, .62, 1.2); dat(m, X, Y)
    m = Mon("t", "tam tran", 178); m.tam([(-1.3, -.9, .1), (.9, -.9, .55), (1.2, .8, .7), (-1.0, .9, .15)], .1, 1.1); m.tam([(.7, -.95, .5), (1.7, -.7, -.1), (1.8, .6, -.05), (1.1, .8, .66)], .09, .95); [m.ong((x, -.9, .1 + .2 * (x + 1.3)), (x + .1, .85, .15 + .2 * (x + 1.3)), .05, .75) for x in (-.9, -.1, .6)]; [m.ong((x, .85, .3), (x + .3, 1.3, -.2), .03, .8) for x in (-.6, .1, .8)]; dat(m, 1500, 760)
    a.save(D / "gpt/cum/tren-dau-dan.png")


# ---- Hình dẫn sàn: vẽ phẳng, mỗi thứ một màu để GPT biết là gì ----
KINH, LED, LUOI, TAM, HO, VUN, CAP, VET, SON = (92, 128, 176), (214, 234, 255), (74, 74, 80), (150, 148, 152), (26, 26, 30), (128, 112, 104), (52, 52, 60), (104, 88, 112), (206, 180, 180)


class San:
    def __init__(s, k, a): s.k, s.a, s.d, s.g = k, a, ImageDraw.Draw(a), np.random.default_rng(11)
    def da(s, P_, c, v=None): s.d.polygon([s.k.can(*p) for p in P_], fill=c, outline=v)
    def kinh(s, x0, x1, y0, y1):      # rãnh hở có kính, ống lạnh và vạch sáng bên dưới
        s.da(hcn(x0 - .07, x1 + .07, y0 - .07, y1 + .07), TAM, HO); s.da(hcn(x0, x1, y0, y1), KINH, HO); doc = y1 - y0 > x1 - x0; r = (x1 - x0) if doc else (y1 - y0)
        for t, w, c in ((.3, .12, HO), (.62, .1, HO), (.86, .05, LED)): s.da(hcn(x0 + r * t - w / 2, x0 + r * t + w / 2, y0, y1) if doc else hcn(x0, x1, y0 + r * t - w / 2, y0 + r * t + w / 2), c)
        [s.da(hcn(x0, x1, v, v + .07) if doc else hcn(v, v + .07, y0, y1), TAM) for v in np.arange((y0 if doc else x0) + 1, (y1 if doc else x1) - .3, 1.1)]
    def luoi(s, x0, x1, y0, y1):
        s.da(hcn(x0, x1, y0, y1), LUOI, HO); doc = y1 - y0 > x1 - x0; [s.da(hcn(x0 + .06, x1 - .06, v, v + .06) if doc else hcn(v, v + .06, y0 + .06, y1 - .06), HO) for v in np.arange((y0 if doc else x0) + .1, (y1 if doc else x1) - .1, .17)]
    def vong(s, x, y, r, w, c, dut=()): q = np.linspace(0, 2 * np.pi, 97); [s.da([(x + v * np.cos(t), y + v * np.sin(t)) for v, t in ((r, a), (r + w, a), (r + w, b), (r, b))], c) for a, b in zip(q, q[1:]) if not any(u < a < v for u, v in dut)]
    def be(s, x, y): s.da(hcn(x - 1.25, x + 1.25, y - .95, y + .95), TAM, HO); s.da(hcn(x - 1.1, x + 1.1, y - .8, y + .8), (118, 114, 122), HO); [s.da(P_, LED) for P_ in (hcn(x - 1.18, x + 1.18, y - .89, y - .83), hcn(x - 1.18, x + 1.18, y + .83, y + .89), hcn(x - 1.19, x - 1.13, y - .89, y + .89), hcn(x + 1.13, x + 1.19, y - .89, y + .89))]
    def bat(s, x, y, w=1.2, h=1.0):      # tấm sàn bật: hố lộ dây, tấm nằm lệch
        s.da(hcn(x, x + w, y, y + h), HO, HO); [s.cap([(x + .1, y + h * t), (x + w * .5, y + h * (t + .12)), (x + w - .1, y + h * t)], .035, c) for t, c in ((.25, KINH), (.45, SON), (.65, CAP))]; q = .5; s.da([(x + w * .75, y - .35), (x + w * 1.6, y + .0), (x + w * 1.35, y + h * .95), (x + w * .5, y + h * .6)], TAM, HO)
    def cap(s, ds, r, c=CAP):
        for a, b in zip(ds, ds[1:]): v = np.subtract(b, a); n = np.array((-v[1], v[0])) / (np.hypot(*v) + 1e-6) * r; s.da([tuple(np.add(a, n)), tuple(np.add(b, n)), tuple(np.subtract(b, n)), tuple(np.subtract(a, n))], c)
        [s.d.ellipse((X - r * U * R, Y - r * U * .5, X + r * U * R, Y + r * U * .5), fill=c) for X, Y in (s.k.can(*p) for p in ds)]
    def dong(s, x, y, r=1., n=16): [s.da([(x + u + .02, y + v), (x + u + a, y + v + b * .3), (x + u + a * .8, y + v + b), (x + u - .05, y + v + b * .7)], tuple(int(q * f) for q in VUN), HO) for u, v, a, b, f in zip(s.g.normal(0, r * .4, n), s.g.normal(0, r * .4, n), s.g.uniform(.1, .42, n), s.g.uniform(.08, .3, n), s.g.uniform(.6, 1.2, n))]
    def vet(s, a, b, n=5, rong=1.0): v = np.subtract(b, a); u = np.array((-v[1], v[0])) / np.hypot(*v); [s.cap([tuple(np.add(a, u * t + v * p)), tuple(np.add(a, u * t + v * q))], .022, VET) for t, p, q in zip(np.linspace(-rong / 2, rong / 2, n), s.g.uniform(0, .25, n), s.g.uniform(.6, 1, n))]
    def san(s, *p):      # xóa về sàn trơn: chép mảng sàn cách đó 3 u, cùng ánh sáng
        q = [s.k.can(*v) for v in hcn(*p)]; b = [int(min(v[i] for v in q)) for i in (0, 1)] + [int(max(v[i] for v in q)) + 1 for i in (0, 1)]; dx, dy = (round(3 * U * R * c) for c in (1, 0)); m = Image.new("L", (b[2] - b[0], b[3] - b[1])); ImageDraw.Draw(m).polygon([(x - b[0], y - b[1]) for x, y in q], fill=255); s.a.paste(s.a.crop((b[0] + dx, b[1], b[2] + dx, b[3])), b[:2], m)


def vach_sap(k, a, x0, thap):
    """Khối C4 bằng kim loại: vỏ xé, dầm cong, khay cáp đứt, ánh xanh ngọc lọt nhiều khe. thap: mặt phía C5, nằm trước người nên thấp."""
    nen = Image.new("RGBA", k.co, (13, 12, 40, 255)); K.ngoai(k, nen); c0, c1 = (23.75, 26.1) if not thap else (23.5, 26.75); m = Image.new("L", k.co); h0 = 2.95 if not thap else 1.35; ImageDraw.Draw(m).polygon([k.can(*p) for p in ((c0, 14.3, 0), (c1, 14.3, 0), (c1, 14.3, h0), (c1, 21.8, h0), (c0, 21.8, h0), (c0, 21.8, 0))], fill=255); a.paste(nen.convert("RGB"), (0, 0), m)      # bỏ khối bê tông cũ
    if thap: q = np.asarray(a.crop([int(v + e) for v, e in zip((*k.can(33.6, 17.6),) * 2, (-20, -12, 20, 12))])).reshape(-1, 3).mean(0); ImageDraw.Draw(a).polygon([k.can(*p) for p in hcn(25.7, 28.0, 14.0, 21.7)], fill=tuple(int(v) for v in q))      # sàn ngay sau vách sập
    def dat(m): im, x, y = m.ve(); q = U / P.PX; X, Y = k.can(0, 0); im = im.resize((round(im.width * q), round(im.height * q)), Image.LANCZOS); a.paste(im, (round(X + x * q), round(Y + y * q)), im)
    f = .4 if thap else 1.; g = np.random.default_rng(6); bac = [1.5, 2.1, 2.6, 2.2, 2.75, 2.0, 1.4]; c = (40, 205, 190); d = ImageDraw.Draw(a); m = Mon("v", "nen", 60)
    for e, h in reversed(list(enumerate(bac))): m.hop(x0 + .1, x0 + 1.9, 14.4 + e * 1.05, 15.45 + e * 1.05, 0, h * f * .85)
    dat(m); [d.polygon([k.can(x0, y, h * f), k.can(x0, y + .2, (h + .1) * f), k.can(x0, y + dy, (h + 1.2) * f), k.can(x0, y + dy - .12, (h + 1.1) * f)], fill=c) for y, h, dy in ((15.6, .3, .5), (16.7, .7, -.4), (17.7, .1, .5), (18.6, 1.0, .4), (19.7, .4, -.4), (20.5, .2, .3))]
    m = Mon("v", "vo xe", 165)
    for e, h in reversed(list(enumerate(bac))):
        y = 14.4 + e * 1.05; n = lambda v: v + g.uniform(-.28, .28); H = h * f
        m.tam([(x0 - .35 + g.uniform(-.2, .2), n(y), 0), (x0 - .2, n(y + .75), 0), (x0 + .3, n(y + .9), n(H * .95)), (x0 + .15, n(y + .1), n(H * .75))], .07, 1. + .2 * g.uniform(-1, 1)) if e % 2 == 0 else None
        m.tam([(x0 + n(.2), n(y), n(H * .85)), (x0 + n(1.7), n(y + .1), n(H * .7)), (x0 + n(1.5), n(y + 1.1), n(H * 1.05)), (x0 + n(.1), n(y + .9), n(H * .95))], .07, 1.05 + .2 * g.uniform(-1, 1))
    dat(m); m = Mon("v", "dam cong", 125)
    for y0, y1, o, h in ((14.6, 17.3, .35, 2.3), (16.6, 19.6, .15, 3.0), (18.9, 21.7, .4, 2.2)): q = [(x0 - o + .5 * t, y0 + (y1 - y0) * t, h * f * np.sin(np.pi * (.08 + .8 * t))) for t in np.linspace(0, 1, 11)]; [m.ong(b, e, .085, 1.1, 8) for b, e in zip(q, q[1:])]
    [m.ong((x0 - .1, y, 1.9 * f), (x0 - .6, y + .3, .5 * f), .035, .8) for y in (15.4, 15.6, 18.2, 18.4, 18.6, 20.6)]; m.tam([(x0 - .5, 17.0, 1.2 * f), (x0 - .1, 17.0, 1.25 * f), (x0 - .1, 18.7, 1.9 * f), (x0 - .5, 18.7, 1.8 * f)], .06, .8); dat(m)


def san(ma):
    k = K.Kho(ma); a = Image.open(D / f"{ma}-kin.png").convert("RGB"); s = San(k, a)
    if ma == "C3":
        s.kinh(15.15, 15.95, 16.3, 23.0); s.kinh(20.05, 20.85, 16.3, 23.0); s.luoi(15.95, 16.85, 19.25, 19.55); s.luoi(19.15, 20.05, 19.25, 19.55); s.be(16, 15); s.be(20, 15); s.cap([(10.4, 15.7), (12.2, 15.3), (13.4, 14.6), (14.75, 14.8)], .06); s.bat(13.0, 21.2, 1.1, .9); s.bat(21.5, 20.2, 1.1, .9); s.vet((14.7, 14.6), (12.2, 13.4), 7, 1.4); s.dong(9.1, 22.9); s.dong(22.6, 22.7, 1.3, 22); s.dong(23.0, 13.2, .8); s.luoi(10.1, 12.9, 12.35, 12.75); vach_sap(k, a, 23.9, False)
    if ma == "C5":
        vach_sap(k, a, 23.9, True); s.san(29.7, 30.4, 13.2, 16.9); s.san(30.0, 35.2, 16.2, 16.9); s.da(hcn(31.4, 31.6, 12.2, 17.7), SON); s.da(hcn(31.4, 34.7, 17.5, 17.7), SON); s.kinh(35.6, 36.4, 20.1, 22.4); s.kinh(37.3, 39.4, 18.6, 19.4); s.be(36, 19); s.be(30, 21); s.cap([(30.3, 17.3), (29.7, 18.6), (30.1, 19.9)], .11, SON); s.cap([(31.0, 16.7), (32.8, 16.4), (34.2, 17.0), (35.0, 18.0)], .06); s.bat(33.4, 13.6); s.vet((35, 18.2), (31.8, 13), 7, 1.7); s.dong(39.0, 13.0, .9); s.dong(27.2, 13.0, .9); s.dong(39.0, 22.8, 1.1, 20); s.luoi(27.3, 32.7, 12.3, 12.7)
    if ma == "C7":
        s.kinh(59.75, 60.35, 19.8, 22.9); s.kinh(60.75, 62.7, 6.6, 7.2); s.luoi(56.7, 59.3, 6.7, 7.1); s.vong(60.2, 12.2, 2.2, .1, TAM); s.vong(60.2, 12.2, 2.35, .06, LED, ((.6, 1.3), (2.4, 3.3), (4.4, 4.9))); s.luoi(61.9, 62.45, 9.6, 16.4); s.bat(57.6, 21.3, 1.1, .9); s.bat(61.2, 2.2); s.cap([(60.9, 19.4), (62, 18.6), (62.7, 17.2)], .06); s.cap([(57.2, 15.2), (58.4, 15.8), (59.5, 17.6)], .06); s.vet((57.0, 9.2), (61.6, 11.2), 6, 1.2); s.dong(56.9, 23.0, .9); s.dong(63.0, 1.0, .9); s.dong(57.1, 1.1, 1.0); s.dong(62.6, 15.6, .6, 10); s.luoi(56.2, 56.6, 8.7, 11.3)
    if ma == "C6":
        [s.luoi(*v) for v in ((47.75, 48.25, 7.8, 10.3), (47.75, 48.25, 1.7, 4.2), (41.2, 46.2, 5.75, 6.25), (49.8, 54.4, 5.75, 6.25))]; [s.vong(48, 6, r, .14, TAM, d) for r, d in ((4.2, ((.5, 1.0), (2.7, 3.5), (4.9, 5.3))), (5.4, ((.1, .6), (1.8, 2.3), (3.6, 4.1), (5.4, 5.9))))]; [(s.da(hcn(x - .65, x + .65, y - .65, y + .65), TAM, HO), s.da(hcn(x - .5, x + .5, y - .5, y + .5), LUOI, HO), s.da(hcn(x - .15, x + .15, y + .3, y + .4), SON)) for x, y in ((43, 3), (53, 8.5))]; s.vet((43.6, 3.4), (46.2, 5.0), 6, .9); s.vet((52.4, 8.1), (50, 7), 6, .9)
    if ma == "C2":
        [s.kinh(x0, x1, 3.2, 3.9) for x0, x1 in ((9.4, 13.2), (18.2, 20.6), (24.4, 27.0), (30.4, 33.0), (36.2, 38.6))]; [s.luoi(x, x + .5, 1.55, 10.7) for x in (13.4, 25.3, 37.0)]; s.luoi(19.0, 19.5, 1.55, 9.8); s.luoi(31.6, 32.1, 1.55, 8.8); s.cap([(20.4, 10.9), (21.0, 9.6), (21.2, 7.4), (22.0, 5.5)], .12); s.cap([(23.4, 4.9), (25, 5.2), (26.4, 4.6), (27.4, 4.8)], .08); s.cap([(29.4, 4.0), (29.9, 2.6), (29.2, 1.0)], .08); s.cap([(17.4, 4.3), (18.2, 2.8), (17.2, 1.1)], .06); s.luoi(33.95, 34.4, 8.2, 11.6); s.luoi(34.4, 36.0, 9.6, 10.0)
        s.bat(10.0, 6.9); s.bat(22.6, 9.2); s.bat(35.2, 6.0, 1.0, .9); s.bat(28.4, 8.6, 1.1, .9); s.dong(24.6, 10.6, 1.4, 26); s.dong(38.9, 11.0, .9); s.dong(39.0, 1.2, .9); s.dong(9.0, 11.0, .8); s.dong(15.6, 10.8, .7, 10); s.vet((12, 6.8), (24, 6.5), 6, 1.6); s.vet((26, 6.4), (37.5, 6.2), 6, 1.6)
    a.save(k.n / "k-dan.png"); return k, a


KHUNG = {"C3": [None, None], "C5": [None, None], "C7": [None, None], "C6": [(48, 6.2)], "C2": [(12.6, 5.6), (22.6, 6.2), (33.2, 6.6)]}      # tâm ô, None là lấy hai ô của cinder.o_ve


def o(ma, k): return [K.o_ve(k)[i] if t is None else k.o(t, 1920, 1080) for i, t in enumerate(KHUNG[ma])]


GIU = '''Reference image 1 is one finished screen of a 2.5D isometric space game: a dead derelict station room seen from above. On top of the finished art lie ROUGH FLAT PLACEHOLDERS on the floor. Reference image 2 shows the density of floor detail to reach.
KEEP pixel for pixel: camera, crop, scale, walls, wall tops, doors, every machine along the walls, everything outside the room, the light, line quality and colors.
TASK: make the FLOOR rich. Turn every placeholder on the floor into finished art lying FLAT in the floor, same place, same size:
- blue strips with dark lines: open trench under thick glass with frosted pipes and one thin pale blue light line, metal rim, cross bars.
- dark strips with cross lines: walkable metal grate over cables.
- black hole with a tilted grey plate: a lifted floor plate, cables and pipes visible in the hole.
- grey rectangles with a pale rim: flat metal pads with a thin light ring, bolts and clamps, EMPTY on top.
- dark thin bands: thick power cable lying on the floor. Pale thick bands: flat hose or a worn painted guide stripe.
- small brown grey scraps: a pile of thin metal shreds, plate bits, broken glass and cable ends, low, swept into the corner.
- thin parallel lines: long drag scratches.
If a placeholder runs into a machine, it disappears behind or below that machine.
Between them add calm small floor detail: plate seams, screws, stains, thin frost edges, worn paint. No plain empty floor area wider than a doorway, but the walking floor stays readable and everything stays FLAT.
RULES: no people, no bodies, no blood, no creatures, no cryo pods, no new standing object, no text, no letters, no numbers, no logos, no frame, no wood, no barrels, no bright red or yellow. Lights only pale blue or cold white, few and dim: the station is dead.
CAMERA LOCK: orthographic isometric, no zoom, no shift, no perspective. Wide 16:9 landscape, same framing. STYLE: clean dark navy ink outlines, flat matte colors with two or three tones, subtle paper grain.

THIS SCREEN:
'''
SAP = 'The big pile of grey plates, bent beams and teal slits is a COLLAPSED CEILING AND WALL made of METAL. Paint it as torn hull skin with ragged bent edges, curved ribs, twisted trusses, a snapped cable tray with hanging wires, cracked insulation between the layers. Teal light leaks through several narrow slits from the room behind it. No stone, no concrete, no smooth blocks. Its outline is jagged. '
DE_SAN = {"C3": "The left cryo sleep room. Two empty flat pads are where the sleeping pods stand, each with a full thin light ring. Two glass trenches carry frozen pipes from the cooling machines to the pads. " + SAP, "C5": "The right cryo sleep room, the coldest one. Thick ice stays along the back wall. The guide stripe starts at the wide doorway, goes straight up and turns right to the upper pad; remove the older second stripe and the odd colored patch beside it, plain floor there. The pale hose from the lower pad is covered with ice. " + SAP + "Here the pile is LOW because it stands in front of the viewer. ", "C2": "The long central corridor. Two old rail lines, pale guide stripes and the grated trench run along it and stay. Grates cross it at regular distance. Near the drag scratches the paint is worn through. Where a pile of scraps lies at the back wall, a few torn ceiling pieces lie flat on it. ", "C7": "The flight deck. A large thin ring with a broken light rim is set into the floor in the middle. The two chairs, the round floor socket and the seat like stand stay exactly as they are, on top of the floor detail. A grate runs along the helm under the window, small flat glass bits lie on it. ", "C6": "The engine room arena. Four grated cable channels run out from the empty middle, two broken rings of maintenance rail are set flush into the floor, two square floor hatches with a handle, dry oil smears. The nest of flat scraps lies on top of the channels. KEEP ALL OF THIS VERY DARK AND LOW CONTRAST, close to the floor color, no light lines at all, so that the fight stays readable. "}
CUM_DE = {
    "CUM-103": "an empty hospital table for people waking from cryo sleep: padded top with raised head part, three loose straps hanging, a broken lamp arm folded over it, a small instrument tray on a stand, a dead pulse monitor at the foot end. Clean, no blood",
    "CUM-104": "a watch desk: long low console with buttons, two small slanted screens, one cracked and one with faint static, a mug, and an office chair fallen on its side in front",
    "CUM-105": "a medical rescue trolley: low cart with drawers, one drawer open, a defibrillator box on top, two small oxygen bottles strapped at one end, a push handle, wheels stuck in ice, frost on the lower edge",
    "CUM-99": "a flat electric rail cart that has slipped off its rails: heavy low deck with four empty clamps and two rubber rails to hold a pod, steel wheels, a control hump with a small cracked screen and one amber lamp at the front",
    "CUM-100": "an improvised power station on a base plate: two electric boxes with cable plugs, a low machine with two round fans, a coil of thick cable, a small slanted panel with one single pale blue lamp still lit",
    "CUM-101": "a barricade made of dismantled machines: a big pump lying on its side, stacked metal crates and boxes, all tied together with straps, long claw scratches in bare metal on the right side",
    "CUM-102": "a main valve pillar on a base plate: thick vertical pipe with a cap, two side pipes going into the floor, two hand wheels, a small gauge panel with a weak pale blue light",
    "CUM-106": "a flat chart table: square glass top in a thick metal frame showing a faint noisy pale blue star map of dots and thin lines, a shelf below, a few controls at the front edge",
    "CUM-107": "an inertial compass: a gyroscope wheel inside three crossing round rings, tilted and stuck, on a round foot with a broken light ring, bolted to a base plate, a small box beside it"}


def loat():
    '''Loạt đợt làm dày Cinder, thứ tự C3, C2, C5, C7, C6. Cụm và lớp trên đầu là món rời nền xanh.'''
    B = "art/C/20-boi-canh"; W = lambda f, t: (D / f).write_text(t.strip() + "\n", "utf8", newline="\n"); L = {}
    for i, ds in enumerate(TO, 1):
        W(f"gpt/cum/to{i}.txt", "Reference image 1 shows three separate rough grey block models on a flat pure green background. Reference image 2 is a finished screen of a 2.5D isometric space game, a dead derelict station: match its machines exactly, same line, paint, colors and level of detail.\nPaint each block model as a finished machine in the same place, same size, same proportions, same height, standing on the same footprint. Do not enlarge anything beyond the block model.\n\n" + "\n".join(f"{p}: {CUM_DE[t]}." for p, t in zip(("LEFT", "MIDDLE", "RIGHT"), ds)) + "\n\nBACKGROUND: keep it one flat pure green, exactly the same green, no floor, no shadow, no glow on it, no green on the machines. Leave clear green space between the three.\nCAMERA LOCK: orthographic isometric camera looking down at 45 degrees, same crop, no perspective. Wide 16:9 landscape.\nSTYLE: clean dark navy ink outlines of varied weight, closed outer outline, flat matte colors with two or three tones, bone, warm grey, plum and dark steel, scuffed, old high technology. Light from the upper left.\nNo people, no bodies, no blood, no text, no letters, no numbers, no logos, no wood, no barrels, no bright red or yellow, no extra objects."); L[f"to{i}"] = f"{B}/gpt/cum/to{i}-01.png\t{B}/gpt/cum/to{i}.txt\t{B}/gpt/cum/to{i}-dan.png,{B}/gpt/C1-nen.png"
    W("gpt/cum/tren-dau.txt", "Reference image 1 shows five separate rough grey block models on a flat pure green background. Reference image 2 is a finished screen of a 2.5D isometric space game, a dead derelict station: match its line, paint and colors.\nThese are things hanging from a broken ceiling. Paint each as finished art, same place, same size, same proportions: TOP LEFT a long overhead crane rail with brackets, a trolley and a small hook on a cable. TOP RIGHT a snapped rail end, bent down, with a loose cable. BOTTOM LEFT and BOTTOM MIDDLE sagging bundles of dark cables between two metal brackets, some strands torn. BOTTOM RIGHT a torn ceiling panel of thin sheet metal, bent, with a light frame underneath, screw holes and hanging wires.\nDark steel and plum tones, a little darker than the machines in reference image 2, no lights.\nBACKGROUND: one flat pure green, exactly the same green, no shadow, no green on the objects.\nCAMERA LOCK: orthographic isometric, same crop. Wide 16:9 landscape. STYLE: clean dark navy ink outlines, closed outer outline, flat matte colors, subtle paper grain. No people, no text, no letters, no numbers, no extra objects."); L["tren"] = f"{B}/gpt/cum/tren-dau-01.png\t{B}/gpt/cum/tren-dau.txt\t{B}/gpt/cum/tren-dau-dan.png,{B}/gpt/C1-nen.png"
    for ma in KHUNG:
        W(f"gpt/{ma}/s.txt", GIU + DE_SAN[ma])
        for i in range(1, len(KHUNG[ma]) + 1): L[f"{ma}{i}"] = f"{B}/gpt/{ma}/s{i}-01.png\t{B}/gpt/{ma}/s.txt\t{B}/gpt/{ma}/s{i}-dan.png,{B}/HUB-kin.png"
    goc = D.parents[2]      # đợt b là ô nối: ghép xong đợt a, cắt lại hình dẫn rồi mới chạy
    for dot, ds in (("a", ("to1", "C31", "to2", "C21", "C23", "C51", "to3", "C71", "tren", "C61")), ("b", ("C32", "C22", "C52", "C72"))): ra = [L[t] for t in ds]; (D / f"gpt/loat-cinder-{dot}.tsv").write_bytes(("\n".join(ra) + "\n").encode()); print(dot, len(ra), "lượt, thiếu:", [f for r in ra for f in [r.split("\t")[1], *r.split("\t")[2].split(",")] if not (goc / f).exists()])


if __name__ == "__main__":
    if sys.argv[1] == "loat": loat()
    if sys.argv[1] == "tren": tren_dau()
    if sys.argv[1] == "san":
        for ma in sys.argv[2:]: k, a = san(ma); [a.crop((x, y, x + 1920, y + 1080)).save(k.n / f"s{i}-dan.png") for i, (x, y) in enumerate(o(ma, k), 1)]; print(ma, o(ma, k))
    if sys.argv[1] == "cum": to_cum()
