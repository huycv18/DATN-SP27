"""Ghép tờ C5 và C7, 1920x1080, cần Pillow, numpy, scipy. python -X utf8 ghep_c57.py -> c5-ngu-dong-phai.png, c7-khoang-lai.png
Dựng cả phòng ở 108 px mỗi u rồi thu nhỏ, ô cỡ thật là vùng cắt 1:1 của cùng hình đó."""
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
import khung_c6_v2 as k
import khung_c57 as kh
from khung_c57 import C, C4, PHONG, ch, dat
from ghep_c6_v2 import HO, NAVY, TRANG, dau, font, nhan
from ghep_c1_v2 import LAM, vat
from ghep_c2 import TROI, U, cat, co, phong_to, tach, them_hat
from vat_buong import buong
from va_anh import va

TIM = (175, 150, 225)


hop = lambda a, b, c, d, z: [(a, b), (c, b), (c, b, z), (c, d, z), (a, d, z), (a, d)]           # đường bao của một khối nhìn từ camera
THEM = {"c5": [hop(24, 15, 26.4, 16.5, .8), hop(24, 16.5, 26.4, 18.4, .9), hop(24, 19, 26.4, 21, 1.2), [(24, 18.4), (26, 18.4), (26, 19), (24, 19)], [(27, 10.4), (33, 10.4), (33, 12), (27, 12)], hop(33.6, 10.7, 34.6, 11.3, 1.45), hop(33, 11.3, 36.1, 11.5, 1.1), hop(25.5, 11.3, 26.7, 11.5, 1.1)],
        "c7": [[(54.4, 8.5), (56, 8.5), (56, 11.5), (54.4, 11.5)], hop(55.3, 11.5, 56, 13.3, 1.1), hop(55.3, 6.7, 56, 8.5, 1.1)]}


class Phong:
    """Một phòng ở 108 px mỗi u. p(x, y, z) đổi tọa độ trạm ra px trên hình lớn."""
    def __init__(s, ten, tep):
        dat(ten); u = PHONG[ten][4]; f = U / u; s.goc = (k.OX * f, k.OY * f); s.co = (round(1920 * f), round(1080 * f)); s.ten = ten
        s.im = them_hat(phong_to(Image.open(C / tep).convert("RGB"), f))

        a, b, c, d, _ = PHONG[ten]; h = [[(a - .5, b - .5), (c + .5, b - .5), (c + .5, b - .5, 2.4), (c + .5, d + .5, 2.4), (a - .5, d + .5, 2.4), (a - .5, d + .5)], *THEM[ten]]
        s.mat = Image.new("L", s.co); v = ImageDraw.Draw(s.mat)                    # vùng thuộc phòng, bỏ trời và sao của ảnh sinh
        for q in h: v.polygon([s.p(*i) for i in q], fill=255)
        s.mat = s.mat.filter(ImageFilter.MaxFilter(39)).filter(ImageFilter.GaussianBlur(1.5)); s.im = Image.composite(s.im, Image.new("RGB", s.co, TROI), s.mat)

    def p(s, x, y, z=0): return s.goc[0] + (x - y) * .7071 * U, s.goc[1] - (x + y) * .5 * U - z * .7071 * U

    def quang(s, x, y, z, rx, ry, mau, dam, mo):
        u, v = s.p(x, y, z); q = Image.new("L", s.co); ImageDraw.Draw(q).ellipse((u - rx * U, v - ry * U, u + rx * U, v + ry * U), fill=dam); s.im.paste(mau, mask=q.filter(ImageFilter.GaussianBlur(mo * U)))

    def bong(s, x, y, r, dam=130): s.quang(x, y, 0, r, r * .7071, (18, 16, 40), dam, .046)

    def dat(s, im, x, y, z=0, chan=True, neo=None):
        u, v = s.p(x, y, z); a, b = neo or (im.width / 2, im.height if chan else im.height / 2); s.im.paste(im, (round(u - a), round(v - b)), im)


def den_tuong(s, y, bat):
    """Đèn tường nhỏ trên tường đông C7, cỡ 0,8 x 0,3 u. Đèn trong xác tàu là hổ phách, thưa, có cái tắt."""
    P4 = lambda p, n=0: [tuple(4 * v for v in s.p(64 - n, *q)) for q in p]; h = lambda a, b, c, d: [(a, c), (b, c), (b, d), (a, d)]
    if bat: s.quang(63.9, y, 1.6, .95, .8, (255, 178, 84), 120, .3); s.quang(63, y, 0, 1.3, .8, (255, 178, 84), 80, .4)
    u, v = (round(i) for i in s.p(64, y, 1.6)); r = 90; lop = s.im.crop((u - r, v - r, u + r, v + r)).resize((8 * r, 8 * r)); d = ImageDraw.Draw(lop); D = lambda p: [(a - 4 * (u - r), b - 4 * (v - r)) for a, b in p]
    d.polygon(D(P4(h(y - .4, y + .4, 1.45, 1.75), .1)), fill=(120, 108, 122), outline=NAVY, width=11); d.polygon(D(P4(h(y - .3, y + .3, 1.52, 1.68), .12)), fill=(255, 206, 120) if bat else (58, 54, 82), outline=NAVY, width=7)
    s.im.paste(lop.resize((2 * r, 2 * r), Image.LANCZOS), (u - r, v - r))


def viet():
    v = tach(C.parent / "map-ngoai/gen/nguoi-xien-v1-1.png", khe=60); return co(cat(v, (0, 0, v.width // 2, v.height)), cao=1)


def hom(s, x, y): s.bong(x, y, .6, 150); s.dat(co(vat("ic_slv111_hom_seed", rong=600), dai=1.1), x - .2, y - .2)


def beacon(s, x, y, bat):
    b = vat("gp_recall_beacon", cao=round(1.5 * U))
    if bat: s.quang(x, y, 0, 1.4, .8, (60, 215, 215), 90, .47); s.quang(x, y, 1.15, .6, .55, (90, 235, 235), 120, .26)
    else: a = b.getchannel("A"); b = ImageEnhance.Brightness(ImageEnhance.Color(b.convert("RGB")).enhance(.3)).enhance(.72).convert("RGBA"); b.putalpha(a)
    s.bong(x, y, .55, 160); s.dat(b, x - .22, y - .22)


VIET5, LINH, TAT, HOM5 = (33.2, 17.4), (36, 19), (30, 21), (38, 14.5)
VIET7, B2, HOM7 = (59.6, 9.4), (60, 4), (62, 21)


def phong_c5(nguoi=True):
    s = Phong("c5", "gen/c5-a-1.png")
    h, n = buong("tat", U); s.dat(h, *TAT, neo=n)
    s.quang(LINH[0], LINH[1], 0, 1.75, 1.15, (60, 215, 215), 80, .42); h, n = buong("linh", U); s.dat(h, *LINH, neo=n); s.quang(LINH[0] + .82, LINH[1], .95, .3, .24, (120, 245, 238), 110, .14)
    if nguoi: s.bong(*VIET5, .28, 150); s.dat(viet(), *VIET5, .25)
    hom(s, *HOM5); return s


def doi_v1(s):
    """Dời ổ khe V1 từ (58, 10) trên ảnh sinh sang (58, 13), trống lối vào (GDM 2026-12-24)."""
    (x, y), (u, v) = ([round(i) for i in s.p(58, t)] for t in (10, 13)); o = (x - 90, y - 90, x + 112, y + 78); m = Image.new("L", (202, 168)); d = ImageDraw.Draw(m)
    d.ellipse((24, 18, 158, 144), fill=255); d.polygon([(110, 40), (182, 70), (176, 96), (120, 142)], fill=255); o_ = s.im.crop(o); va(s.im, [(x + a, y + b) for a, b in ((-72, -20), (-55, -62), (0, -78), (55, -62), (88, -30), (114, -8), (108, 40), (60, 82), (8, 74), (-34, 56), (-72, 24))], (-215, -215), mo=30)
    k_ = np.asarray(s.im.crop((u - 60, v - 60, u + 60, v + 40))).mean((0, 1)) / np.asarray(s.im.crop((x - 60, y - 60, x + 60, y + 40))).mean((0, 1)); s.im.paste(Image.fromarray((np.asarray(o_) * k_).clip(0, 255).astype("uint8")), (u - 90, v - 90), m.filter(ImageFilter.GaussianBlur(5)))


def phong_c7(nguoi=True):
    s = Phong("c7", "gen/c7-a-1.png"); f = U / PHONG["c7"][4] * 1920 / 1672
    # hai ghế vẽ lại ở lượt 2, nét hơn 4 lần
    o = [round(v * f) for v in (700, 320, 1060, 560)]; g = Image.open(C / "gen/c7-ghe-a-1.png").convert("RGB").resize((o[2] - o[0], o[3] - o[1]), Image.LANCZOS)
    g = Image.fromarray((np.asarray(g) * (np.asarray(s.im.crop(o)).mean((0, 1)) / np.asarray(g).mean((0, 1)))).clip(0, 255).astype("uint8"))
    m = Image.new("L", g.size); ImageDraw.Draw(m).rectangle((36, 36, g.width - 37, g.height - 37), fill=255); s.im.paste(g, o[:2], m.filter(ImageFilter.GaussianBlur(12)))
    doi_v1(s)
    # hai trụ cửa hạ về màu thép sẫm của cánh cửa đã duyệt ở C6
    m = Image.new("L", s.co)
    for y in (11.5, 8.1): ImageDraw.Draw(m).polygon([s.p(*q) for q in hop(55.28, y, 56.12, y + .4, 1.52)], fill=255)
    s.im = Image.composite(Image.merge("RGB", [c.point(lambda v, h=h: round(v * h)) for c, h in zip(s.im.split(), (.55, .6, .82))]), s.im, m.filter(ImageFilter.GaussianBlur(1.5))); den_tuong(s, 20.5, True); den_tuong(s, 3, False); hom(s, *HOM7)
    m = co(vat("gp_sty111_ban_tin", rong=300), dai=.5); s.dat(m, 59.9, 18, .87)
    m = co(vat("gp_sty102_loi_dan_duong", rong=300), dai=.5); s.dat(m, 58, 13, .55, False)
    if nguoi: s.bong(*VIET7, .28, 150); s.dat(viet(), *VIET7, .25)
    beacon(s, *B2, True); return s


def thu(s, S, x0, y0):
    """Tờ 1920x1080 có cả phòng ở S px mỗi u, góc trên trái của hình lớn đặt ở (x0, y0)."""
    f = S / U; to = Image.new("RGB", (1920, 1080), TROI); to.paste(s.im.resize((round(s.co[0] * f), round(s.co[1] * f)), Image.LANCZOS), (round(x0), round(y0)))
    return to, ImageDraw.Draw(to), lambda x, y, z=0: tuple(a * f + b for a, b in zip(s.p(x, y, z), (round(x0), round(y0))))


def o_that(to, d, s, q, x, y, w, h, tam, phai=False):
    """Ô cắt 1:1 quanh điểm tam (tọa độ trạm). phai: đặt chú thích ở góc dưới phải."""
    u, v = s.p(*tam); o = (round(u - w / 2), round(v - h / 2)); to.paste(s.im.crop((*o, o[0] + w, o[1] + h)), (x, y)); d.rectangle((x - 2, y - 2, x + w + 1, y + h + 1), outline=TRANG, width=2)
    t = x + w - 362 if phai else x + 10; d.rounded_rectangle((t, y + h - 46, t + 352, y + h - 10), 6, fill=NAVY); d.text((t + 12, y + h - 43), "Cỡ thật trong game, 108 px mỗi u", font=font(20), fill=TRANG)
    f = (q(1, 0)[0] - q(0, 0)[0]) / (.7071 * U); a, b = q(*tam); d.rectangle((a - w / 2 * f, b - h / 2 * f, a + w / 2 * f, b + h / 2 * f), outline=(200, 196, 224), width=1)


CHUA = "Ảnh AI, concept, GDM duyệt 2026-12-24"


def to_c5():
    s = phong_c5(); to, d, q = thu(s, 52, -190, 70); o_that(to, d, s, q, 1200, 560, 690, 490, (35.2, 18.3, .5))
    dau(d, "C5. Khoang ngủ đông phải", "14 x 12 u. Vào từ hành lang C2 qua cửa D1", CHUA)
    nhan(d, 32, 190, "Buồng đã tắt, khe M2", "(30, 21), nắp kim loại, không đèn", [q(30, 21, .7)])
    nhan(d, 1240, 150, "Buồng của Linh", "(36, 19), còn chạy, đèn xanh ngọc, dài 2 u", [q(36.2, 19, .75)], LAM)
    nhan(d, 1360, 280, "Hòm BPR-112", "(38, 14,5), dùng hình hòm SLV-111", [q(38, 14.5, .5)])
    nhan(d, 32, 930, "C4 vách sập", "Ba tấm chèn chặt, một khe hẹp nhìn sang C3", [q(25.4, 18.7, .3)], TIM)
    nhan(d, 640, 985, "Cửa D1 đang mở", "Rộng 6 u, hai cánh sáng nép ngoài tường, trụ nguồn sáng đèn", [q(30, 11.7)], HO)
    to.save(C / "c5-ngu-dong-phai.png")


def to_c7():
    s = phong_c7(); to, d, q = thu(s, 50, -210, 60); o_that(to, d, s, q, 1190, 80, 700, 500, (59.65, 11.65), True)
    dau(d, "C7. Khoang lái", "8 x 24 u. Vào từ C6 sau khi hạ Scrapmaw", CHUA)
    nhan(d, 560, 90, "Hòm SLV-111", "(62, 21), dài 1,1 u", [q(62, 21, .5)])
    nhan(d, 780, 190, "Bàn lái và cửa sổ mũi", "Ba màn hình chết, một ghế đổ", [q(62.7, 13.6, 1)])
    nhan(d, 1290, 610, "Đèn tường", "Hổ phách, thưa: một cái còn sáng, một cái tắt", [q(63.9, 2.45, 1.6)], HO)
    nhan(d, 32, 620, "Khe M3", "(60, 18), bản tin STY-111 trên máy liên lạc", [q(59.8, 18, .8)], TIM)
    nhan(d, 32, 740, "Khe V1", "(58, 13), mảnh lõi dẫn đường STY-102", [q(57.75, 13.25, .1)], TIM)
    nhan(d, 32, 860, "Cửa từ C6 đang mở", "(56, 10), rộng 3 u, cùng dáng cửa ở tờ C6", [q(55.7, 10)])
    nhan(d, 1240, 860, "Recall Beacon B2", "(60, 4), sáng sau trận", [q(60, 4, .8)], LAM)
    to.save(C / "c7-khoang-lai.png")


def do():
    """Đo lệch cửa và vật: dò ảnh sinh quanh khung khối, lấy độ dời khớp nét nhất. Mỗi mục là hộp (x0, y0, x1, y1, cao) theo tọa độ trạm."""
    muc = {"c5": {"D1 trụ trái": (26.7, 11.3, 27, 12.1, 1.5), "D1 trụ phải": (33, 11.3, 33.3, 12.1, 1.5), "trụ nguồn": (33.6, 10.7, 34.6, 11.3, 1.45), "C4 tấm giữa": (24, 16.5, 26.3, 18.4, 1.3)},
           "c7": {"cửa C6 trụ bắc": (55.3, 11.5, 56.1, 11.9, 1.5), "cửa C6 trụ nam": (55.3, 8.1, 56.1, 8.5, 1.5), "bàn lái": (62.4, 11.5, 63.4, 14.5, 1.1), "khe M3": (59.6, 17.45, 60.4, 18.55, 1.35), "khe V1, trước khi dời 3 u bằng code": (57.5, 9.5, 58.5, 10.5, .3)}}
    for ten, m in muc.items():
        dat(ten); u = PHONG[ten][4]; f = 1672 / 1920; net = []
        for t in (f"khung/{ten}.png", f"gen/{ten}-a-1.png"):
            a = np.asarray(Image.open(C / t).convert("L")).astype(float); g = np.hypot(np.gradient(gaussian_filter(a, 1), axis=0), np.gradient(gaussian_filter(a, 1), axis=1)); net.append(np.minimum(g, 25))
        for n, (a, b, c, d, z) in m.items():
            q = np.array([ch(x, y, h) for x in (a, c) for y in (b, d) for h in (0, z)]) * f; x0, y0 = np.floor(q.min(0) - 5).astype(int); x1, y1 = np.ceil(q.max(0) + 5).astype(int); w = net[0][y0:y1, x0:x1]; tot = (-1, 0, 0)
            for i in range(-20, 21):
                for j in range(-20, 21): tot = max(tot, (np.corrcoef(w.ravel(), net[1][y0 + j:y1 + j, x0 + i:x1 + i].ravel())[0, 1], i, j))
            lech = np.hypot(tot[1], tot[2]) / (u * f); print(f"{ten} {n}: lệch {lech:.2f} u, độ khớp {tot[0]:.2f}"); assert lech <= .3, n


if __name__ == "__main__": do(); to_c5(); to_c7()
