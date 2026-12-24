"""Ghép tờ map ngoài 1920x1080 từ kit/ theo tọa độ khung-map (u). python -X utf8 ghep.py [ember cinder corridor ran], bỏ trống là cả bốn tờ"""
import json, sys
from math import sqrt
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageEnhance
D = Path(__file__).resolve().parent; V2 = D.parent
sys.path[:0] = [str(D), str(V2 / "driftlife/trang-thai")]
from dung import tach, cat
import vo_ember_v2 as VO
from dang import PHAO_Y, RAN_X, RAN_Y
from khung import vat, hop, xoay, iso, V4_DE, RAN_DE
KIT = json.loads((D / "kit/kit.json").read_text("utf8"))
MUC, GIAY, MO, CAM, HONG = "#1E2345", "#E8E6E1", "#5C6078", (242, 107, 29), (214, 48, 155)
TROI, SUONG = (13, 20, 48), (46, 42, 94)
R = sqrt(.5)
F = lambda n, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)

class May:
    """Camera 45, 45: điểm (x, y) cao h nằm ở đâu trên ảnh. goc là điểm thế giới đặt ở px tam."""
    def __init__(s, U, goc, tam, co):
        s.U, s.co = U, co; a, b = goc; s.x0, s.y0 = tam[0] - U * R * (a - b), tam[1] + U * .5 * (a + b)
        s.to = Image.new("RGBA", co, TROI + (255,)); s.ngoi = {}
    def p(s, x, y, h=0): return s.x0 + s.U * R * (x - y), s.y0 - s.U * (.5 * (x + y) + h * R)
    def dan(s, im, px, py): 
        lop = Image.new("RGBA", s.co); lop.paste(im, (round(px), round(py))); s.to.alpha_composite(lop); return lop
    def cum(s, ten, x, y, xl=None, k=1.0, h=0):
        i = KIT[ten]; im = Image.open(D / f"kit/{ten}.png"); f = s.U / i["U"] * k
        im = im.resize((max(1, round(im.width * f)), max(1, round(im.height * f))), Image.LANCZOS)
        if xl: im = xl(im, s.U)
        X, Y = s.p(x, y, h); lop = s.dan(im, X - i["neo"][0] * f, Y - i["neo"][1] * f); s.ngoi[ten] = lop.getbbox(); return lop

def sau_l2(im, U):
    """L2 theo do-sau-thi-giac.md mục 3: sương 15%, trần sáng 60%, bão hòa 55%, nhòe 1,5 px ở 108 px mỗi u."""
    a = im.getchannel("A"); r = ImageEnhance.Brightness(ImageEnhance.Color(im.convert("RGB")).enhance(.55)).enhance(.6)
    o = Image.blend(r, Image.new("RGB", im.size, SUONG), .15).convert("RGBA"); o.putalpha(a)
    return o.filter(ImageFilter.GaussianBlur(1.5 * U / 108))

def bong(m, nhan, x, y, rong, sau=None):
    """Bóng của vật L1 xuống L2 cách 2 u: cỡ 75%, đậm 40%, nhòe 3 px (mục 4.3), chỉ rơi trên mặt nhận."""
    l = Image.new("L", m.co); X, Y = m.p(x, y, -2); w = rong * .75 * m.U / 2; h = (sau or rong) * .75 * m.U / 2 * R
    ImageDraw.Draw(l).ellipse((X - w, Y - h, X + w, Y + h), fill=102)
    l = ImageChops.multiply(l.filter(ImageFilter.GaussianBlur(3 * m.U / 108)), nhan.getchannel("A"))
    t = Image.new("RGBA", m.co, (12, 14, 34, 255)); t.putalpha(l); m.to.alpha_composite(t)

def troi(m, mat=7):
    """Nền trời đã duyệt (vanh-dai/lop), bỏ mảng tinh vân cho yên."""
    r = np.random.default_rng(mat); d = ImageDraw.Draw(m.to); n = round(m.co[0] * m.co[1] / 14000)
    for x, y, s, c in zip(r.integers(0, m.co[0], n), r.integers(0, m.co[1], n), r.choice([1, 1, 1, 2, 2], n), r.choice(["#9D9AC4", "#6E6C9A", "#6E6C9A"], n)):
        d.ellipse((x, y, x + s, y + s), fill=str(c))

def hinh(m, im, x, y, cao=None, dai=None, h=0, chan=False):
    """Đặt một hình rời: cao hoặc cạnh dài tính bằng u, tâm hình (hoặc chân) ở (x, y, h)."""
    f = (cao * m.U / im.height) if cao else dai * m.U / max(im.size)
    im = im.resize((max(1, round(im.width * f)), max(1, round(im.height * f))), Image.LANCZOS)
    X, Y = m.p(x, y, h); return m.dan(im, X - im.width / 2, Y - (im.height if chan else im.height / 2))

sat = lambda p: (lambda i: i.crop(i.getchannel("A").point(lambda v: 255 * (v > 20)).getbbox()))(Image.open(p).convert("RGBA"))

def vong(m, x, y, mau):
    """Vòng màu slot bán kính 0,4 u ở tầm bay và vạch đứt nối xuống bóng (mục 4.3)."""
    K = 3; l = Image.new("RGBA", (m.co[0] * K, m.co[1] * K)); d = ImageDraw.Draw(l); X, Y = m.p(x, y); a = .4 * m.U; b = a * R; w = max(1, round(3 * m.U / 108)) * K
    d.ellipse(((X - a) * K, (Y - b) * K, (X + a) * K, (Y + b) * K), outline=mau, width=w)
    y1 = m.p(x, y, -2)[1]; t = Y + b + 4
    while t < y1: d.line((X * K, t * K, X * K, (t + 6) * K), fill=mau, width=w); t += 12
    m.to.alpha_composite(l.resize(m.co, Image.LANCZOS))

def quang(m, X, Y, r, mau, dam):
    """Quầng sáng mềm, vẽ dưới đèn."""
    k = int(r * 3) + 4; x, y, x1, y1 = max(0, int(X) - k), max(0, int(Y) - k), min(m.co[0], int(X) + k), min(m.co[1], int(Y) + k)      # chỉ làm trên ô quanh đèn cho nhanh
    if x >= x1 or y >= y1: return
    a = Image.new("L", (x1 - x, y1 - y)); ImageDraw.Draw(a).ellipse((X - x - r, Y - y - r * .75, X - x + r, Y - y + r * .75), fill=dam)
    q = Image.new("RGBA", a.size, mau + (0,)); q.putalpha(a.filter(ImageFilter.GaussianBlur(r * .45))); m.to.alpha_composite(q, (x, y))

def phao(y0=PHAO_Y[0], y1=PHAO_Y[1], cua=True):
    """Chỗ đặt phao, GDM chốt 2026-12-24: cách nhau 4 u, chạy hết đoạn y của Recovery Corridor, bỏ hai phao sát trụ cửa khí ở (0, 34) và (0, 38)."""
    return [(x, y) for y in range(y1 - 2, y0, -4) for x in (0, -6) if not (cua and x == 0 and y in (34, 38))]
assert len(phao()) == (PHAO_Y[1] - PHAO_Y[0]) // 4 * 2 - 2

def corridor(m, y0=PHAO_Y[0], y1=PHAO_Y[1], dai=30, cua=True):
    """Recovery Corridor: hai hàng phao đèn trắng cách đều 4 u ở x = -6 và x = 0, đoạn 24 u nối đuôi được. Phao thấp hơn tầm bay 0,5 u nên không che người."""
    l = Image.new("RGBA", m.co); ImageDraw.Draw(l).polygon([m.p(*q) for q in ((-6, y0), (0, y0), (0, y1), (-6, y1))], fill=(170, 190, 235, dai)); m.to.alpha_composite(l)
    for x, y in phao(y0, y1, cua):
        X, Y = m.p(x, y, 0)
        if -m.U < X < m.co[0] + m.U and -m.U < Y < m.co[1] + m.U: quang(m, X, Y, .85 * m.U, (232, 239, 255), 110); m.cum("corridor-phao", x, y, k=.75, h=-.5)

def diu(im, U=0, k=.8):
    """Hạ sáng kết cấu và ngả lam, để bộ đồ trắng của người chơi là thứ sáng nhất."""
    a = im.getchannel("A"); o = ImageChops.multiply(im.convert("RGB"), Image.new("RGB", im.size, tuple(round(255 * k * f) for f in (.96, .97, 1.06)))).convert("RGBA"); o.putalpha(a); return o

def nguoi(ai):
    """Dáng thử nhìn xiên 45 độ, chưa phải dáng chốt của đợt 4C."""
    im = tach(D / "gen/nguoi-xien-v1-1.png", khe=60); g = im.width // 2
    return cat(im, (0, 0, g, im.height) if ai == "viet" else (g, 0, im.width, im.height))

def chu(d, x, y, t, n=17, b=False, mau="#F3EFE6", neo="la", nen=TROI): d.text((x, y), t, font=F(n, b), fill=mau, anchor=neo, stroke_width=3 if nen else 0, stroke_fill=nen)

def khung_o(to, im, x, y, ten):
    d = ImageDraw.Draw(to); w, h = im.size
    d.rectangle((x - 3, y - 33, x + w + 2, y + h + 2), fill=GIAY); to.paste(im.convert("RGB"), (x, y)); d.text((x + 9, y - 30), ten, font=F(17, True), fill=MUC)

# ---------------------------------------------------------------- Ember Mooring
SLV = [(6, 35), (8.5, 37), (9, 34), (20, 33), (22.5, 31.5), (22.5, 34.5)]   # SLV-101, khung 01
MOTH = (27, 36.5)                                                             # AN-EMBER:D1
VAT = {"ember-coc-neo-v1": (11, 41.5), "ember-coc-neo-v2": (11, 30.5), "ember-da-v3": (29, 41.5), "ember-da-v4": (31, 30.5)}
CO_VAT = {"ember-coc-neo-v1": (3, 1.4), "ember-coc-neo-v2": (3, 1.4), "ember-da-v3": (2.8, 2.8), "ember-da-v4": (2.4, 2.4)}

def canh_ember(m, vo=True, ng=(), nho=True, dai=PHAO_Y):
    """nho=False bỏ mảnh vỡ và Driftmoth, cho tờ mà chúng chỉ còn vài px."""
    troi(m)
    san = m.cum("ember-san", 0, 36, sau_l2)
    corridor(m, *dai)
    if vo:   # vỏ dáng C đã duyệt, bản rút tay cập. Tỉ lệ và tâm trạm đo trên ảnh, dời x -25,4 y +33,4 theo khung-map
        o = Image.open(V2 / "tram/01-ember-v2.png").convert("RGB"); a = np.asarray(o).astype(int)
        from scipy.ndimage import label
        n = (np.abs(a - np.median(a[:40, :40], (0, 1))).max(2) < 26); l, _ = label(n); q = np.bincount(l.ravel()); q[0] = 0
        al = Image.fromarray((~np.isin(l, np.flatnonzero(q > 1200)) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.7)); o = o.convert("RGBA"); o.putalpha(al)
        f = m.U / VO.U; o = o.resize((round(o.width * f), round(o.height * f)), Image.LANCZOS); X, Y = m.p(-25.4, 33.4); m.dan(diu(o, k=.72), X - VO.OX * f, Y - VO.OY * f)
    moth = sat(V2.parent / "15-style-citizen-sleeper/quai/driftmoth.png"); slv = sat(V2 / "icon-vat-pham/ic_slv101_manh_vo_troi.png")
    viec = [((x, y), lambda t=t, x=x, y=y: m.cum(t, x, y, diu)) for t, (x, y) in VAT.items()]
    viec += [(p, lambda p=p: hinh(m, slv, *p, dai=.7)) for p in SLV * nho] + [(MOTH, lambda: hinh(m, moth, *MOTH, dai=.5, h=.3))] * nho + [((.4, 36), lambda: m.cum("ember-cua-khi", 0, 36, diu))]
    viec += [((x, y), lambda a=a, c=c, x=x, y=y: (vong(m, x, y, CAM if a == "viet" else HONG), hinh(m, nguoi(a), x, y, cao=c, h=.05, chan=True))) for a, x, y, c in ng]
    for x, y, w, s in [(*VAT[t], *CO_VAT[t]) for t in list(VAT)[:2]] + [(*p, .6, .6) for p in SLV[:3] * nho] + [(x, y, .8, .8) for _, x, y, _ in ng]: bong(m, san, x, y, w, s)
    for _, f in sorted(viec, key=lambda v: -sum(v[0])): f()

class Bang:
    """Ô mặt bằng: vẽ gấp đôi rồi thu. k px mỗi u trên bản gấp đôi."""
    def __init__(s, w, h, k, trai, tren): s.co = (w, h); s.im = Image.new("RGB", (w * 2, h * 2), "#F3EFE6"); s.d = ImageDraw.Draw(s.im); s.X = lambda x: (x - trai) * k; s.Y = lambda y: (tren - y) * k
    def da(s, p, mau, vien=MUC, day=3): q = [(s.X(x), s.Y(y)) for x, y in p]; s.d.polygon(q, fill=mau); s.d.line(q + q[:2], fill=vien, width=day)
    def hop(s, x0, y0, x1, y1, mau=None, vien=None, day=2): s.d.rectangle((s.X(x0), s.Y(y1), s.X(x1), s.Y(y0)), fill=mau, outline=vien, width=day)
    def tron(s, x, y, r, mau, day=3): r = r * (s.X(1) - s.X(0)); s.d.ellipse((s.X(x) - r, s.Y(y) - r, s.X(x) + r, s.Y(y) + r), fill=mau, outline=MUC, width=day)
    def vach(s, x0, y0, x1, y1, mau, day): s.d.line((s.X(x0), s.Y(y0), s.X(x1), s.Y(y1)), fill=mau, width=day)
    def t(s, x, y, chu_, n=21, b=False, c=MUC, a="mm"): s.d.text((s.X(x), s.Y(y)), chu_, font=F(n, b), fill=c, anchor=a)
    def xong(s): return s.im.resize(s.co, Image.LANCZOS)

XAM_, GIAY_ = "#8E93B0", "#F3EFE6"
so = lambda v: str(v).replace(".", ",")

def bang_ember(w, h):
    b = Bang(w, h, w * 2 / 54, -8.5, 51); b.hop(-6, 24, 0, 48, "#D5DDEA"); b.hop(-4, 31, 12, 41, "#D9D4E6", "#8F8AB5"); b.hop(0, 24, 40, 48, None, MUC, 4)
    for v in ((0, 32, 0, 40), (40, 32, 40, 40), (16, 24, 24, 24), (16, 48, 24, 48)): b.vach(*v, GIAY_, 8)      # cổng mở giữa bốn cạnh, rộng 8 u
    b.vach(0, 34, 0, 38, "#F26B1D", 6); [b.hop(0, y - .35, .8, y + .35, "#F26B1D", MUC, 2) for y in (33.65, 38.35)]
    for k, (x, y) in VAT.items():
        a, c = CO_VAT[k]; b.tron(x, y, a / 2, XAM_) if "da" in k else b.hop(x - a / 2, y - c / 2, x + a / 2, y + c / 2, XAM_, MUC, 3)
        b.t(x, y + (2.3 if y > 36 else -2.3), f"V{k[-1]} ({x}, {so(y)})", 21, True)
    for q in SLV: b.tron(*q, .42, "#4E9C8A", 2)
    b.tron(*MOTH, .47, "#7ED7DC", 2); b.t(MOTH[0], MOTH[1] + 1.7, "Driftmoth"); b.t(14.7, 34.2, "6 SLV-101"); b.t(-3, 45, "Corridor", 20); b.t(-3, 43.4, "6 u", 20)
    b.t(1.4, 36, "Cửa khí (0, 36), 4 u", 20, True, "#B4471A", "lm"); b.t(4, 39.6, "Sàn L2, 16 x 10 u", 20, c=MO); b.t(20, 49.6, "40 u", 24, True); b.t(41.3, 36, "24 u", 24, True, a="lm")
    b.t(17, 22.4, "x từ 0 đến 40, y từ 24 đến 48. Bốn phía mở, không hazard.", 22, c=MO); return b.xong()

def do_lai(m, chan, sai=.3, nga=0, h=0):
    """Mép trái, phải, dưới của từng cụm đo trên ảnh, so với chân khối tính thẳng từ tọa độ khung-map. Đơn vị u. chan: cụm -> đa giác chân. nga: phần đỉnh được ngả thêm sang trái. h: độ cao của chân."""
    for k, p in chan.items():
        q = [m.p(*v, h) for v in p]; b = m.ngoi[k]; l = [(b[0] - min(v[0] for v in q)) / m.U, (b[2] - max(v[0] for v in q)) / m.U, (b[3] - max(v[1] for v in q)) / m.U]
        print(f"{k}: lệch trái {l[0]:+.2f}, phải {l[1]:+.2f}, dưới {l[2]:+.2f} u"); assert max(map(abs, l[1:])) <= sai and -sai - nga <= l[0] <= sai, k

def bong_cinder(U):
    """Bóng Station Cinder ở L4: đúng dáng tờ lối vào, thu còn 3,5 u bề ngang, sương 75%, sáng 25%, nhòe 6 px, bão hòa 20%. Đèn hổ phách không phủ sương."""
    n = May(24, (100, 62), (500, 400), (1000, 800)); n.to = Image.new("RGBA", n.co)
    for k, x, y in (("cinder-than", 100, 56), ("cinder-v6", 108.5, 64.2), ("cinder-v4-cua", 100, 56), ("cinder-v5", 91.5, 64.2)): n.cum(k, x, y)
    b = n.to.getbbox(); f = 3.5 * U / (b[2] - b[0]); le = round(.4 * U); im = n.to.crop(b); im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)
    a = im.getchannel("A"); c = ImageEnhance.Brightness(ImageEnhance.Color(im.convert("RGB")).enhance(.2)).enhance(.25); c = Image.blend(c, Image.new("RGB", im.size, SUONG), .75).convert("RGBA"); c.putalpha(a)
    o = Image.new("RGBA", (im.width + 2 * le, im.height + 2 * le), SUONG + (0,)); o.paste(c, (le, le)); o = o.filter(ImageFilter.GaussianBlur(6 * U / 108)); m = May(24, (0, 0), (0, 0), o.size); m.to = o
    for x, y, h in DEN_SANG + [(100, 68, 2.7)]:
        X, Y = n.p(x, y, h + .2); X, Y = (X - b[0]) * f + le, (Y - b[1]) * f + le; e = max(1.6, .05 * U); quang(m, X, Y, 4 * e, (240, 172, 84), 150)
        l = Image.new("RGBA", (o.width * 3, o.height * 3)); ImageDraw.Draw(l).ellipse(((X - e) * 3, (Y - e) * 3, (X + e) * 3, (Y + e) * 3), fill="#FFC56E"); m.to.alpha_composite(l.resize(o.size, Image.LANCZOS))
    return m.to

def ember():
    m = May(24, (0, 36), (627, 674), (1920, 1080)); hai = [("viet", 3.2, 36.6, 1.0), ("niamh", 1.6, 34.4, .8)]; canh_ember(m, ng=hai, dai=(0, 96)); c = bong_cinder(24); m.dan(c, 1232, 100); to = m.to.convert("RGB"); d = ImageDraw.Draw(to)
    chu(d, 30, 18, "Ember Mooring", 32, True); chu(d, 30, 62, "Tranh ở 24 px mỗi u. Trong game 108 px mỗi u.", 17, mau="#B9B7D6")
    chu(d, 1892, 24, "Ảnh AI, concept. GDM duyệt 2026-12-24", 18, True, "#FFB98A", "ra")
    khung_o(to, bang_ember(520, 300), 24, 126, "Mặt bằng, đơn vị u")
    for x, y, h, t, n in ((0, 34, -4.3, "Cửa khí, 4 u", "la"), (11, 41.5, 1.9, "V1", "ms"), (11, 30.5, 1.9, "V2", "ms"), (29, 41.5, 2.4, "V3", "ms"), (31, 30.5, 2.2, "V4", "ms"),
                          (21.7, 33, -1.2, "SLV-101", "ma"), MOTH + (.9, "Driftmoth", "ms"), (2.5, 22, 0, "Recovery Corridor, 6 u", "lm"), (12, 31, -3.6, "Sàn bến, lớp L2", "la")):
        X, Y = m.p(x, y, h); chu(d, X, Y, t, 16, True, "#DCD9F2", n)
    chu(d, 1232 + c.width / 2, 196, "Bóng Cinder, lớp L4", 16, True, "#DCD9F2", "ma")
    o = May(108, (0, 36), (285, 238), (600, 540)); canh_ember(o, False, [("viet", 1.1, 36.3, 1.0), ("niamh", -1.5, 35.6, .8)], dai=(0, 96))
    khung_o(to, o.to, 1296, 520, "Cỡ thật trong game: 108 px mỗi u, Việt cao 1 u")
    # màn 1920x1080, người chơi ở (0, 36) giữa màn, ô cắt từ px (1130, 0). Tâm bóng ở px (1350, 165), chừa góc trên phải cho Minimap (HUD-19)
    g = May(108, (0, 36), (960 - 1130, 540), (510, 350)); troi(g); c = bong_cinder(108); g.dan(c, 220 - c.width / 2, 165 - c.height / 2); q = ImageDraw.Draw(g.to)
    chu(q, 498, 302, "Đèn nháy tối đa 1 lần mỗi giây", 16, neo="ra"); chu(q, 498, 324, "Bóng mờ hẳn khi rời Ember Mooring", 16, neo="ra"); khung_o(to, g.to, 1386, 114, "Phía trên phải màn, lúc vừa ra cửa khí, cỡ thật")
    to.save(D / "ember-mooring.png"); do_lai(m, {k: iso.tron_p(*VAT[k], CO_VAT[k][0] / 2, 12) if "da" in k else vat(hop(*VAT[k], *CO_VAT[k]), .25) for k in VAT})
    do_lai(m, {"ember-cua-khi": vat(hop(.4, 33.65, .8, .7), .15) + vat(hop(.4, 38.35, .8, .7), .15)}, h=-2)

NHAN = "Ảnh AI, concept. GDM duyệt 2026-12-24"
def dau(to, ten, phu, y=18, nhan=NHAN):
    d = ImageDraw.Draw(to); chu(d, 30, y, ten, 32, True); chu(d, 30, y + 44, phu, 17, mau="#B9B7D6"); chu(d, 1892, 24, nhan, 18, True, "#FFB98A", "ra"); return d

def nhom_nguoi(m, ng):
    for a, x, y in sorted(ng, key=lambda v: -v[1] - v[2]): vong(m, x, y, CAM if a == "viet" else HONG); hinh(m, nguoi(a), x, y, cao=1 if a == "viet" else .8, h=.05, chan=True)

# ---------------------------------------------------------------- Lối vào Station Cinder
CV = {"V1": (82, 70.5, 4, 5, 0), "V2": (100, 68.75, 32, 8.5, 0), "V3": (118, 71, 4, 4, 0), "V4": (100, 60.5, 14, 9, 0), "V5": (91.5, 64.2, 6, 3, 25), "V6": (108.5, 64.2, 6, 3, -25)}
DEN_SANG = [(87.6, 66.2, 2.4), (113.4, 70.4, 2.4), (95, 58.6, 1.6)]                                      # hổ phách, thưa, lệch chỗ
DEN_TAT = [(93.4, 71.6, 2.4), (104.8, 66.4, 2.4), (105.4, 62.6, 1.6)]

def canh_cinder(m, ng=(), nen=True):
    if nen: troi(m)
    toi = lambda i, U: diu(i, k=.66)
    def dv(ds, ten, sang):
        for x, y, h in ds:
            if sang: quang(m, *m.p(x, y, h + .3), .9 * m.U, (240, 172, 84), 110)
            m.cum(ten, x, y, None if sang else toi, k=1.1, h=h)
    m.cum("cinder-than", 100, 56, toi); dv(DEN_TAT[:2], "cinder-den-tat", 0); dv(DEN_SANG[:2], "cinder-den-sang", 1)
    quang(m, *m.p(100, 68, 2.7), .9 * m.U, (240, 172, 84), 90); m.cum("cinder-den-hieu", 100, 68, lambda i, U: diu(i, k=.8), k=2, h=2.4)
    m.cum("cinder-v6", 108.5, 64.2, toi); m.cum("cinder-v4-cua", 100, 56, toi); dv(DEN_TAT[2:3], "cinder-den-tat", 0); dv(DEN_SANG[2:], "cinder-den-sang", 1); m.cum("cinder-v5", 91.5, 64.2, toi)
    # ánh sáng cửa: trong lòng cửa giữ độ sáng gốc của tranh, nền trong sát nóc sáng thêm, luồng sáng hắt ra phía nam 5 u
    l = Image.new("L", m.co); d = ImageDraw.Draw(l)
    for i in range(20): t = 5 * (1 - i / 20); d.polygon([m.p(98, 56), m.p(102, 56), m.p(102 + t * .35, 56 - t), m.p(98 - t * .35, 56 - t)], fill=round(3 + 62 * (i / 19) ** 1.6))
    l = l.filter(ImageFilter.GaussianBlur(.22 * m.U)); t = Image.new("RGBA", m.co, (255, 206, 138, 255)); t.putalpha(l); m.to.alpha_composite(t)
    nen = m.to.copy(); lop = m.cum("cinder-v4-cua", 100, 56); m.to = nen; l = Image.new("L", m.co); ImageDraw.Draw(l).polygon([m.p(100 + x, 56, h) for x, h in ((-1.75, 0), (-1.75, 1.6), (2, 1.6), (2, 0))], fill=255)
    lop.putalpha(ImageChops.multiply(lop.getchannel("A"), l.filter(ImageFilter.GaussianBlur(.01 * m.U)))); m.to.alpha_composite(lop)
    l = Image.new("L", m.co); d = ImageDraw.Draw(l)      # càng vào trong càng sáng, mép khớp trụ trái (che tới x -1,75) và vách phải
    for i in range(24): h0, h1 = .45 + i * 1.15 / 24, .45 + (i + 1) * 1.15 / 24; d.polygon([m.p(100 + x, 56, h) for x, h in ((-1.75, h0), (-1.75, h1), (2 - .7071 * h1, h1), (2 - .7071 * h0, h0))], fill=round(232 * ((i + 1) / 24) ** 1.3))
    l = l.filter(ImageFilter.GaussianBlur(.035 * m.U))
    l = ImageChops.lighter(l, l.filter(ImageFilter.GaussianBlur(.45 * m.U)).point(lambda v: round(v * .55))); t = Image.new("RGBA", m.co, (255, 214, 142, 255)); t.putalpha(l); m.to.alpha_composite(t); nhom_nguoi(m, ng)

def bang_cinder(w, h):
    b = Bang(w, h, w * 2 / 54, 73, 75.6); b.hop(80, 48, 120, 72, None, MUC, 4)
    for v in ((80, 56, 80, 64), (120, 56, 120, 64), (96, 48, 104, 48)): b.vach(*v, GIAY_, 8)
    for k in ("V2", "V1", "V3", "V6", "V4", "V5"): x, y, a, c, g = CV[k]; b.da(xoay(hop(x, y, a, c), x, y, g), XAM_ if k != "V4" else "#A5A9C2")
    for k, dx, dy in (("V1", 0, 0), ("V2", -6, 0), ("V3", 0, 0), ("V4", 0, 1.6), ("V5", 0, 0), ("V6", 0, 0)): b.t(CV[k][0] + dx, CV[k][1] + dy, k, 20, True)
    b.vach(98, 56, 102, 56, "#D98A1F", 12); b.t(100, 54.2, "Cửa (100, 56), 4 u", 21, True, "#8A5208"); b.t(100, 74.2, "40 u", 24, True); b.t(121.3, 60, "24 u", 24, True, a="lm")
    b.t(76.4, 60, "mở", 20, c=MO); b.t(100, 49.3, "mở", 20, c=MO); b.t(116.6, 60, "mở", 20, c=MO); b.t(98, 46.4, "x từ 80 đến 120, y từ 48 đến 72. Vỏ 32 x 16 u, phía bắc đóng.", 21, c=MO); return b.xong()

def cinder():
    m = May(24, (80, 60), (660, 690), (1920, 1080)); canh_cinder(m, [("viet", 101.6, 52.4), ("niamh", 98.8, 51.6)]); to = m.to.convert("RGB")
    d = dau(to, "Lối vào Station Cinder", "Tranh ở 24 px mỗi u. Trong game 108 px mỗi u.")
    for x, y, h, t, n in ((103.4, 53.6, 0, "Cửa vào, 4 u", "la"), (82, 70.5, 3.3, "V1", "ms"), (90, 68.75, 3.6, "V2", "ms"), (118, 71, 3.3, "V3", "ms"), (96.5, 63, 2.4, "V4", "ms"), (89.6, 62, -.6, "V5", "ma"), (112.4, 64, 0, "V6", "lm")): chu(d, *m.p(x, y, h), t, 16, True, "#DCD9F2", n)
    khung_o(to, bang_cinder(480, 277), 24, 126, "Mặt bằng, đơn vị u")
    o = May(108, (100, 56), (262, 262), (570, 500)); canh_cinder(o, [("viet", 101.3, 53.9), ("niamh", 99.3, 53.2)]); khung_o(to, o.to, 1326, 556, "Cỡ thật trong game: 108 px mỗi u, Việt cao 1 u")
    to.save(D / "loi-vao-cinder.png"); h = lambda k, g: xoay(vat(hop(*CV[k][:4]), g), *CV[k][:2], CV[k][4])
    do_lai(m, {"cinder-than": h("V1", .6) + h("V2", 1.2) + h("V3", .6), "cinder-v4-cua": [(100 + x, 56 + z) for x, z in V4_DE], "cinder-v5": h("V5", .4), "cinder-v6": h("V6", .4)})

# ---------------------------------------------------------------- Recovery Corridor
def moc_doan(m, d, x, y0, y1, t, dau_="rm"):
    """Vạch đo một đoạn dọc theo y."""
    a, b = m.p(x, y0), m.p(x, y1); d.line((*a, *b), fill="#DCD9F2", width=2)
    for y in (y0, y1): d.line((*m.p(x - .5, y), *m.p(x + .5, y)), fill="#DCD9F2", width=2)
    c = m.p(x + (-.7 if dau_ == "rm" else .7), (y0 + y1) / 2); chu(d, *c, t, 17, True, "#DCD9F2", dau_)

def bang_corridor(w, h):
    """Cả dải Recovery Corridor với đủ phao, số lấy từ map-dang-a.json. Vẽ lệch lên 12 u cho cân giữa ô."""
    y0, y1 = PHAO_Y; n, L = len(phao()), y1 - y0; b = Bang(w, h, 7.4, -17, 102); b.hop(-6, y0 + 12, 0, y1 + 12, "#D5DDEA", "#8FA3C4", 3); b.vach(0, 46, 0, 50, "#E0701A", 9)
    for x, y in phao(): b.tron(x, y + 12, 1.1, "#FFFFFF")
    b.t(-8, y1 + 11, f"y {y1}", 28, c=MO, a="rm"); b.t(-8, y0 + 13, f"y {y0}", 28, c=MO, a="rm")
    for y, t, dam in ((82, f"Dài {L} u, rộng 6 u (tạm)", 1), (74, f"Mỗi hàng {L // 4} phao, cách 4 u", 0), (66, "Phao đầu cách mép 2 u", 0), (52, "Cửa khí ở (0, 36)", 1), (44, "Bỏ 2 phao sát trụ:", 0), (36, "(0, 34) và (0, 38)", 0), (22, f"Tổng {n} phao", 1)): b.t(3.5, y, t, 32, bool(dam), MUC if dam else "#4A4F6E", "lm")
    return b.xong()

def recovery():
    # tranh đã duyệt minh họa đoạn lặp 24 u, dải trong tranh vẽ dài hơn dải thật để lấp khung
    m = May(40, (-3, 64), (1230, 540), (1920, 1080)); troi(m); corridor(m, 0, 96, 34); nhom_nguoi(m, [("viet", -2.2, 65), ("niamh", -3.8, 63)]); to = m.to.convert("RGB")
    d = dau(to, "Recovery Corridor", "Tranh ở 40 px mỗi u. Trong game 108 px mỗi u.", 440); moc_doan(m, d, 1.6, 52, 76, "Một đoạn 24 u", "lm")
    khung_o(to, bang_corridor(380, 400), 1516, 110, "Mặt bằng, đơn vị u")
    o = May(108, (-3, 64), (310, 262), (620, 480)); troi(o); corridor(o, 0, 96, 34); nhom_nguoi(o, [("viet", -2.2, 64.7), ("niamh", -3.9, 63.6)]); khung_o(to, o.to, 24, 576, "Cỡ thật trong game: 108 px mỗi u, Việt cao 1 u")
    s = May(120, (0, 0), (0, 0), (330, 356)); q = ImageDraw.Draw(s.to)
    for ten, X, Y, mau, dam, k in (("corridor-phao", 84, 150, (226, 236, 255), 150, .75), ("cinder-den-sang", 236, 140, (240, 172, 84), 130, 1.1), ("cinder-den-tat", 236, 292, None, 0, 1.1)):
        if mau: quang(s, X, Y - 30, 92, mau, dam)
        i = KIT[ten]; im = Image.open(D / f"kit/{ten}.png"); f = 120 / i["U"] * k; im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS); s.dan(im if mau else diu(im), X - i["neo"][0] * f, Y - i["neo"][1] * f)
    q = ImageDraw.Draw(s.to)
    for x, y, t, b in ((84, 176, "Đèn trạm", 1), (84, 200, "trắng, sáng đều", 0), (84, 220, "cách đều 4 u", 0), (236, 176, "Đèn xác", 1), (236, 200, "hổ phách, thưa", 0), (236, 326, "có cái tắt", 0)): chu(q, x, y, t, 16, bool(b), neo="ma")
    khung_o(to, s.to, 676, 700, "Đèn trạm và đèn xác"); to.save(D / "recovery-corridor.png")
    # đoạn nối đuôi được: ảnh dời đúng 24 u phải trùng khít
    a, b = (May(20, (-3, y), (300, 200), (600, 400)) for y in (24, 48))
    for n in (a, b): corridor(n, -48, 144, 0, False)      # bỏ dải nền một màu: mép nó chỉ lệch do làm tròn px
    s = np.abs(np.asarray(a.to).astype(int) - np.asarray(b.to)).max(); print("corridor dời 24 u: lệch lớn nhất", s, "mức màu"); assert s <= 2

# ---------------------------------------------------------------- Rạn vụn
def ran_vun(m, y0, y1, bo=(), giua=None, x=RAN_X[0]):
    """Tường gồm hai cụm 12 u thay nhau, chu kỳ 24 u. bo: khoảng y để trống làm khe chương 2, cụm hai bên lùi ra."""
    mieng = [(y, "ran-a" if y % 24 == 0 else "ran-b") for y in range(y0, y1, 12)]
    for y, k in sorted(mieng, reverse=True):
        if giua and y == 0: giua()
        m.cum(k, x, y if not bo else (y + bo[1] - 12 if y >= 12 else y + bo[0]), lambda i, U: diu(i, k=.82))

def bang_ran(w, h):
    b = Bang(w, h, w * 2 / 34, 222, 38.2); b.hop(240, 12, 248, 36, "#6F7AA3", MUC, 3); b.vach(240, 24, 248, 24, "#C9D0E6", 3)
    b.t(244, 37, "8 u", 32, True); b.t(249, 24, "24 u", 32, True, a="lm"); b.t(244, 30, "cụm b", 30, c="#F3EFE6"); b.t(244, 18, "cụm a", 30, c="#F3EFE6"); b.t(231, 25, "Vùng chơi", 30, c="#4A4F6E"); b.t(231, 22.6, f"x tới {RAN_X[0]}", 30, c="#4A4F6E"); b.t(239, 9.4, f"x {RAN_X[0]} đến {RAN_X[1]}, y {RAN_Y[0]} đến {RAN_Y[1]}", 30, c="#4A4F6E"); b.t(239, 7, f"{(RAN_Y[1] - RAN_Y[0]) // 24} đoạn 24 u, dài {RAN_Y[1] - RAN_Y[0]} u, chặn cứng", 30, c="#4A4F6E"); return b.xong()

def ran():
    m = May(30, (244, 24), (1150, 500), (1920, 1080)); troi(m); ran_vun(m, -24, 84, x=240); nhom_nguoi(m, [("viet", 236, 31), ("niamh", 234, 32)]); to = m.to.convert("RGB")
    d = dau(to, "Rạn vụn", "Tranh ở 30 px mỗi u. Trong game 108 px mỗi u."); moc_doan(m, d, 238.6, 12, 36, "24 u, nối đuôi lặp lại")
    khung_o(to, bang_ran(380, 400), 1516, 110, "Mặt bằng, đơn vị u")
    o = May(108, (240, 18), (250, 290), (620, 480)); troi(o); ran_vun(o, 0, 48, x=240); nhom_nguoi(o, [("viet", 238.4, 17.4), ("niamh", 239, 16)]); khung_o(to, o.to, 24, 576, "Cỡ thật trong game: 108 px mỗi u, Việt cao 1 u")
    s = May(24, (244, 12), (240, 190), (480, 380)); troi(s)
    def sang():      # sáng nhẹ từ phía dải mới, vẽ giữa hai cụm để tường gần che bớt
        for i in range(5): X, Y = s.p(247 + 2.2 * i, 12); quang(s, X, Y, (3.2 + .5 * i) * s.U, (176, 204, 255), 62)
    ran_vun(s, -24, 48, (-3, 15), sang, 240); nhom_nguoi(s, [("viet", 238, 12)])
    q = ImageDraw.Draw(s.to); chu(q, 14, 350, "Khe rộng 6 u là số tạm, ánh sáng do code vẽ", 15); khung_o(to, s.to, 676, 676, "Khe mở khi sang chương 2")
    to.save(D / "ran-vun.png"); n = May(30, (244, 12), (960, 540), (1920, 1080)); [n.cum(k, 240, y) for k, y in (("ran-b", 12), ("ran-a", 0))]
    do_lai(n, {k: [(240 + x, y + z) for x, z in RAN_DE] for k, y in (("ran-a", 0), ("ran-b", 12))}, nga=.7)

if __name__ == "__main__":
    for k in sys.argv[1:] or ("ember", "cinder", "corridor", "ran"): {"ember": ember, "cinder": cinder, "corridor": recovery, "ran": ran}[k]()
