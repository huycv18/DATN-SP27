"""Khung dáng Scrapmaw. python -X utf8 khung_scrapmaw.py -> khung/scrapmaw-pha-1.png, khung/scrapmaw-quet-roi-to.png, khung/scrapmaw-pha-2.png
Pha 1 cắt từ ảnh C6 đã duyệt nên góc nhìn và mặt mũi giữ nguyên, chỉ vẽ đè chỗ neo rạn, xúc tu văng, thân rời tổ. Pha 2 dựng khối."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from khung_ba_loai import H, K, MUC, NEN, T, W, Hinh, cong, la, rad, ve

C6 = T.parents[1] / "cinder-trong/gen/c6-v2-a-1.png"
THAN, GIAP, THIT, BANG, NGA, DAM, HO = (104, 90, 116), (170, 146, 122), (156, 92, 92), (206, 228, 255), (240, 226, 200), (60, 40, 52), (245, 180, 60)
# đường cắt trên ảnh C6: thân cả vòng quấn, ba xúc tu, ba tấm neo
QUAI = [(712, 452), (730, 408), (770, 372), (790, 335), (838, 318), (880, 318), (925, 345), (950, 380), (952, 430), (962, 470), (955, 520), (925, 560), (893, 603), (805, 609), (745, 575), (706, 525), (706, 480)]
XT = {"b": [(618, 325), (640, 308), (760, 370), (735, 408)], "d": [(1122, 252), (1132, 276), (945, 408), (928, 358)], "n": [(900, 548), (930, 515), (1072, 622), (1058, 655), (1040, 640)]}
TAM = {"b": [(583, 288), (656, 253), (661, 343), (585, 380)], "d": [(1088, 203), (1164, 240), (1162, 328), (1086, 282)], "n": [(1004, 648), (1066, 600), (1121, 648), (1060, 704)]}
VANH = {"b": (625, 319), "d": (1121, 264), "n": (1062, 645)}


def cat(vung):
    im = Image.open(C6).convert("RGB"); m = Image.new("L", im.size)
    for p in vung: ImageDraw.Draw(m).polygon(p, fill=255)
    o = Image.new("RGB", im.size, NEN); o.paste(im, mask=m.filter(ImageFilter.MaxFilter(5))); return o


def ong(d, diem, bk, mau):
    q = cong(diem); r = np.interp(np.linspace(0, 1, len(q)), np.linspace(0, 1, len(bk)), bk)
    for them, m in ((3, MUC), (0, mau)):
        for (x, y), a in zip(q, r): d.ellipse((x - a - them, y - a - them, x + a + them, y + a + them), fill=m)


def nut(d, ten, n=7):
    x, y = VANH[ten]; g = np.random.default_rng(4)
    for i in range(n):
        a = i * 2 * np.pi / n; q = [(x + np.cos(a + g.uniform(-.3, .3)) * r, y + np.sin(a + g.uniform(-.3, .3)) * r) for r in (4, 14, 23, 31)]; d.line(q, fill=MUC, width=4)


def rong(d, ten):
    """Vành đã đứt: giác hút tắt, lòng tối, còn mẩu gốc."""
    x, y = VANH[ten]; d.ellipse((x - 27, y - 31, x + 27, y + 31), fill=(92, 62, 72), outline=MUC, width=3); d.ellipse((x - 12, y - 14, x + 12, y + 14), fill=THAN, outline=MUC, width=3)


def loi_phong(d):
    x, w = 852, 46      # đứng riêng: đế, ống hổ phách, hai đai, nắp
    d.rectangle((x - w, 470, x + w, 585), fill=HO, outline=MUC, width=3)
    for y0, y1, m, r in ((560, 600, (112, 100, 98), 8), (508, 520, (92, 84, 92), 2), (455, 476, (112, 100, 98), 6)):
        d.ellipse((x - w - r, y1 - 22, x + w + r, y1 + 14), fill=m, outline=MUC, width=3); d.rectangle((x - w - r, y0, x + w + r, y1 - 4), fill=m); d.line((x - w - r, y0, x - w - r, y1 - 4), fill=MUC, width=3); d.line((x + w + r, y0, x + w + r, y1 - 4), fill=MUC, width=3)
        if r > 2: d.ellipse((x - w - r, y0 - 18, x + w + r, y0 + 18), fill=(150, 138, 130), outline=MUC, width=3)


def pha_1():
    to = Image.new("RGB", (W, H), NEN); hop = (575, 190, 1175, 715); o = []
    a = cat([QUAI, *XT.values(), *TAM.values()]); o.append(a)
    b = a.copy(); d = ImageDraw.Draw(b); nut(d, "n"); d.line([(1010, 600), (1022, 588), (1016, 574)], fill=MUC, width=4); o.append(b)
    c = cat([QUAI, XT["b"], XT["d"], *TAM.values()]); d = ImageDraw.Draw(c); rong(d, "n"); nut(d, "n")
    ong(d, [(915, 540), (975, 575), (1040, 560), (1085, 500), (1075, 440), (1035, 430)], (24, 22, 19, 16, 13, 15), THAN); d.ellipse((1022, 416, 1048, 444), fill=THIT, outline=MUC, width=3); o.append(c)
    e = cat(TAM.values()); d = ImageDraw.Draw(e); [(rong(d, t), nut(d, t)) for t in TAM]
    loi_phong(d)
    ong(d, [(690, 590), (640, 530), (675, 450), (765, 415), (840, 380), (880, 320)], (6, 20, 34, 46, 56, 62), THAN)
    for p in ([(715, 420), (675, 390), (665, 360)], [(790, 390), (770, 345), (730, 322)], [(885, 400), (945, 420), (980, 400)]): ong(d, p, (17, 14, 15), THAN)
    d.ellipse((845, 225, 965, 355), fill=THIT, outline=MUC, width=4); d.ellipse((868, 248, 942, 332), fill=DAM, outline=NGA, width=9); o.append(e)
    k = 460 / (hop[3] - hop[1]); w = round((hop[2] - hop[0]) * k)
    for i, im in enumerate(o): to.paste(im.crop(hop).resize((w, 460), Image.LANCZOS), (round(418 + 836 * (i % 2) - w / 2), 5 + 470 * (i // 2)))
    to.save(T / "khung/scrapmaw-pha-1.png")


def quai(yaw, than, vuot, mo, vo=False, **k):
    """than: đuôi tới cổ, điểm cuối là miệng. vuot: bốn xúc tu móng. mo: 0 đóng, 1 mở hẳn. Ngực ở mặt trước dưới miệng."""
    h = Hinh(yaw, **k); q = cong(than); h.ong(than, (.04, .16, .3, .4, .48, .5, .46), THAN); m = q[-1]; t = q[-1] - q[-14]; t = t / np.linalg.norm(t)
    ben = np.array([0, 1., 0]); len_ = np.cross(t, ben); len_ /= np.linalg.norm(len_); a = np.linspace(0, 2 * np.pi, 30)
    dia = lambda c, r, n: np.array(c) + np.outer(np.cos(a) * r, ben) + np.outer(np.sin(a) * r, n)
    for r, mau, x in ((.56, THIT, .1), (.42, NGA, .14), (.3, DAM, .18)): h.da(dia(m + t * x, r, len_), mau, 3 + x)
    for v in vuot: h.ong(v, (.13, .11, .09), THAN); g = cong(v); u = g[-1] - g[-8]; h.da(la(g[-1], u, .42, .2), NGA, .3)
    # ngực: hốc tối, hạch, hai cánh vỏ
    if mo is None: vo = None
    c = q[int(len(q) * .8)]; n = np.array([.8, 0, .6]); up = np.array([-.6, 0, .8]); c = c + n * .46
    if mo is not None: h.da(dia(c, .42, up), DAM, 1.5)
    if mo and not vo: h.da([c + up * .34 + n * .05, c + ben * .17 + n * .05, c - up * .34 + n * .05, c - ben * .17 + n * .05], BANG, 1.8)
    if vo:
        for i, (x, y, z) in enumerate(((.5, .5, .5), (.8, -.1, .2), (.55, -.6, .5), (1., .4, -.1), (.7, .1, .9))): h.da(la(c + n * x * .9 + ben * y + up * z * .6, (np.cos(i), np.sin(i), .4), .3, .16, n), BANG, 2.5)
    for s in (1, -1) if mo is not None else ():
        g = c + n * .06; e = g + ben * s * .46; r = [e + up * .42, e - up * .42, g - up * .34 + ben * s * .02, g + up * .34 + ben * s * .02] if not mo else [g + ben * s * .4 + up * .44, g + ben * s * .4 - up * .44, g + ben * s * (.4 + .45 * mo) + n * .3 - up * .34, g + ben * s * (.4 + .45 * mo) + n * .3 + up * .34]
        h.da(r, GIAP, 2)
    for i in range(12, int(len(q) * .72), 9):      # gai lưng
        u = q[i + 1] - q[i - 1]; u = u / np.linalg.norm(u); l = np.cross(u, ben); l = l if l[2] > 0 else -l; r = np.interp(i / len(q), np.linspace(0, 1, 7), (.04, .16, .3, .4, .48, .5, .46)); h.da(la(q[i] + l * r * .8, l - u * .5, r * .9, r * .5, ben), NGA, .3)
    return h


def pha_2():
    V = lambda x, z, **k: [[(x, .4 * s, z), (x + .25, 1. * s, z - .1), (x + .75, 1.15 * s, z - .35)] for s in (1, -1)] + [[(x - .5, .4 * s, z - .3), (x - .5, 1.1 * s, z - .4), (x - .1, 1.45 * s, z - .7)] for s in (1, -1)]
    ds = [quai(-50, [(-2.6, .5, .5), (-2.1, .1, .1), (-1.4, -.2, 0), (-.7, 0, .15), (-.1, 0, .6), (.25, 0, 1.25)], V(.0, .6), 0),
          quai(-35, [(-2.9, 0, .1), (-2.2, .05, .1), (-1.5, 0, .1), (-.8, 0, .1), (0, 0, .1), (.8, 0, .1)], [[(.1 - i * .5, .4 * s, .1), (-.4 - i * .5, .75 * s, .15), (-1 - i * .5, .7 * s, .2)] for i in (0, 1) for s in (1, -1)], None),
          quai(-60, [(-1.9, -1.3, -.3), (-1.9, -.5, -.3), (-1.5, .1, -.2), (-.8, .1, .1), (-.2, 0, .7), (-.3, 0, 1.5)], [[(-.1, .4 * s, .7), (-.3, 1.1 * s, .8), (-.2, 1.6 * s, 1.1)] for s in (1, -1)] + [[(-.5, .4 * s, .2), (-.3, 1. * s, -.1), (.2, 1.3 * s, -.4)] for s in (1, -1)], 1),
          quai(-60, [(-.9, 1.2, .5), (-1.5, .9, .3), (-1.8, .2, 0), (-1.2, -.1, 0), (-.5, 0, .5), (-.75, 0, 1.45)], [[(-.4, .4 * s, .5), (.1, .85 * s, .7), (.5, .6 * s, .9)] for s in (1, -1)] + [[(-.9, .4 * s, .2), (-.6, .95 * s, 0), (-.2, .8 * s, -.2)] for s in (1, -1)], .8),
          quai(-50, [(-2.2, -.9, -.2), (-1.9, -.2, -.1), (-1.3, .3, 0), (-.6, .3, 0), (0, 0, .05), (.55, -.35, -.05)], [[(0, .4 * s, 0), (.2, 1. * s, -.2), (.1, 1.5 * s, -.3)] for s in (1, -1)] + [[(-.6, .3 + .4 * s, 0), (-.8, .3 + 1. * s, -.2), (-1.2, .3 + 1.2 * s, -.3)] for s in (1, -1)], 1, vo=True)]
    tam = [(278 + 557 * i, 235) for i in range(3)] + [(418, 705), (1100, 705)]
    for den in (False, True): ve(list(zip([[h] for h in ds], tam)), 118, den, khay=False).save(T / f"khung/scrapmaw-pha-2{'-den' if den else ''}.png")


def cang(d, diem, bk, cong_ve):
    """Xúc tu càng móng của pha 2: đai giáp ở cổ, móng ngà cong về một phía."""
    ong(d, diem, (bk, bk * .85, bk * .7), THAN); q = cong(diem); u = q[-1] - q[-8]; u = u / np.linalg.norm(u); n = np.array([-u[1], u[0]]); g, w = q[-1], bk * .8
    for r, m in ((3, MUC), (0, GIAP)): d.polygon([tuple(g + u * a + n * b) for a, b in ((-9 - r, -w - r), (9 + r, -w - r), (9 + r, w + r), (-9 - r, w + r))], fill=m)
    d.polygon([tuple(g + u * a * bk + n * b * bk * cong_ve) for a, b in ((.6, -.65), (2, -.6), (3.3, .1), (4, 1.1), (2.6, .75), (.6, .65))], fill=NGA, outline=MUC, width=3)


def quet_roi_to():
    """Trái: quét xúc tu. Phải: rời tổ, càng móng bung ra và gai lưng dựng lên. Cùng góc và chỗ đứng với pha 1, phóng 1,35 lần ảnh C6."""
    to = Image.new("RGB", (W, H), NEN); hop, k = (575, 180, 1175, 760), 1.35; o = []
    a = Image.new("RGB", Image.open(C6).size, NEN); d = ImageDraw.Draw(a)
    cang(d, [(765, 565), (705, 603), (650, 582), (628, 530)], 20, 1)
    b = cat([QUAI, *XT.values(), *TAM.values()]); m = np.asarray(b) != np.array(NEN); a.paste(b, mask=Image.fromarray((m.any(2) * 255).astype("uint8"))); o.append(a)
    e = cat(TAM.values()); d = ImageDraw.Draw(e); [(rong(d, t), nut(d, t)) for t in TAM]; loi_phong(d)
    for i, q in enumerate(([(735, 420), (690, 385), (700, 335)], [(725, 440), (690, 500), (715, 548)])): cang(d, q, 15, (1, -1)[i])      # càng phía xa vẽ trước thân
    lung = [(640, 618), (618, 545), (655, 465), (740, 418), (815, 375), (850, 300)]; q = cong(lung); bk = np.interp(np.linspace(0, 1, len(q)), np.linspace(0, 1, 6), (5, 17, 30, 42, 50, 52))
    for i in range(36, int(len(q) * .84), 9):      # gai lưng đang dựng
        t = q[i + 1] - q[i - 1]; t = t / np.linalg.norm(t); n = np.array([t[1], -t[0]]); g = q[i] + n * bk[i] * .8; h = bk[i] * 1.05; d.polygon([tuple(g - t * h * .28), tuple(g + n * h - t * h * .3), tuple(g + t * h * .28)], fill=NGA, outline=MUC, width=3)
    ong(d, lung, (5, 17, 30, 42, 50, 52), THAN)
    for x, y in ((668, 490), (712, 452), (762, 428)): d.ellipse((x - 11, y - 9, x + 11, y + 9), fill=THIT, outline=MUC, width=3)      # ba gốc xúc tu đứt
    for q in ([(865, 375), (935, 390), (985, 350)], [(835, 405), (880, 432), (935, 420)]): cang(d, q, 15, 1 if q[0][0] > 850 else -1)
    for q in ([(812, 352), (868, 352), (866, 405), (822, 392)], [(874, 352), (922, 340), (912, 388), (872, 405)]): d.polygon(q, fill=GIAP, outline=MUC, width=3)      # hai cánh vỏ ngực còn khép
    d.ellipse((822, 222, 932, 340), fill=THIT, outline=MUC, width=4); d.ellipse((842, 243, 912, 319), fill=DAM, outline=NGA, width=9); o.append(e)
    for i, im in enumerate(o): to.paste(im.crop(hop).resize((round(600 * k), round(580 * k)), Image.LANCZOS), (13 + 836 * i, 79))
    to.save(T / "khung/scrapmaw-quet-roi-to.png")


if __name__ == "__main__": pha_1(); quet_roi_to(); pha_2()
