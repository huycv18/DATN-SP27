"""Vòng 2: 4 phác "một hình hai nghĩa" (F, G, H, I). Không sinh ảnh. python -X utf8 -I dung_v2.py"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
# mượn hàm và cách cắt logo của vòng 1, không chạy phần ghi file của nó
exec((O / "dung.py").read_text(encoding="utf8").split("\nTO = ")[0])

_l = np.array(Image.open(C / "08-ui-art/logo/lead/the-novent-logo.png").convert("RGBA")).astype(float)
# khuôn = alpha x độ sáng, để giữ đốm sờn bên trong chữ (logo() của vòng 1 đọc biến LOGO này)
LOGO = Image.fromarray((_l[..., 3] * np.clip((_l[..., :3] @ [.3, .59, .11] - 80) / 50, 0, 1)).astype(np.uint8))

W, H = 1000 * S, 1500 * S
RNG = np.random.default_rng(7)


def giay(to):
    """Thu về 1000 x 1500 và thêm vân giấy nhẹ."""
    a = np.array(to.resize((1000, 1500), Image.LANCZOS)).astype(float)
    hat = ndimage.gaussian_filter(RNG.normal(0, 1, (1500, 1000)), .8) * 9 + ndimage.gaussian_filter(RNG.normal(0, 1, (1500, 1000)), 6) * 12
    return Image.fromarray(np.clip(a + hat[..., None], 0, 255).astype(np.uint8))


def mask():
    m = Image.new("L", (W, H))
    return m, ImageDraw.Draw(m)


def dat(m, w, h, x, y):
    """Đặt mặt nạ m (đã co) tâm tại (x, y) lên một lớp mặt nạ cả tờ."""
    t = Image.new("L", (W, H))
    t.paste(m, (round(x * S - m.width / 2), round(y * S - m.height / 2)))
    return t


def bong_nho(m, cao, goc=0):
    g = m.crop(m.getbbox())
    g = g.resize((round(g.width * cao * S / g.height), cao * S), Image.LANCZOS)
    return g.rotate(goc, expand=True, resample=Image.BICUBIC)


VIET_THUNG = VIET.crop((100, 150, 962, 1283))  # bỏ thùng dưới chân


# ---------- F: hành tinh là mặt nạ Daskel ----------
def f_():
    TOI, LUC, NEN_ = (20, 17, 40), (166, 230, 60), (82, 76, 132)
    to = Image.new("RGB", (W, H), NEN_)
    d = ImageDraw.Draw(to)
    cx, cy, r = 500, 330, 232

    # đường ranh sáng tối, hơi nghiêng như trên mặt nạ
    def ranh(y):
        return 462 + 76 * y / 1500

    sang, sd = mask()  # nửa phải của đường ranh
    sd.polygon(p((ranh(0), 0), (1000, 0), (1000, 1500), (ranh(1500), 1500)), fill=255)

    # thân áo: ô giữa hai dãy mảnh giáp, đuôi nhọn
    than, td = mask()
    td.polygon(p((300, 728), (452, 705), (500, 770), (548, 705), (700, 728), (722, 1010), (748, 1370), (678, 1262), (622, 1425), (556, 1285),
                 (500, 1410), (444, 1285), (378, 1425), (322, 1262), (252, 1370), (278, 1010)), fill=255)

    # hành tinh: hơi thon ở đáy như mặt nạ
    g = np.linspace(0, 2 * np.pi, 240)
    dan_hinh = []
    for a_ in g:  # nửa trên tròn, nửa dưới vuốt nhọn về cằm lệch phải
        x, y = r * np.cos(a_), r * np.sin(a_)
        if y > 0:
            q = y / r
            x, y = x * (1 - .5 * q ** 2.2) + 34 * q ** 3, y * 1.34
        dan_hinh.append((cx + x, cy + y))
    hanh, hd = mask()
    hd.polygon(p(*dan_hinh), fill=255)

    # quầng gai
    R = 305
    d.ellipse(p((cx - R, cy - R), (cx + R, cy + R)), outline=LUC, width=8 * S)
    for k in range(10):
        a = -np.pi / 2 + k * np.pi / 5
        d.polygon(p((cx + (R - 2) * np.cos(a - .045), cy + (R - 2) * np.sin(a - .045)), (cx + (R + 46) * np.cos(a), cy + (R + 46) * np.sin(a)),
                    (cx + (R - 2) * np.cos(a + .045), cy + (R - 2) * np.sin(a + .045))), fill=LUC)

    # mảnh giáp: bóng Daskel đã chốt, khoét đầu, thân, tay, chân rồi đập vỡ
    a = np.array(Image.open(C / "16-concept-art-v2/nguoi/chinh/gen/daskel-chot-1.png").convert("RGB")).astype(int)
    lech = ndimage.median_filter(a, size=(5, 5, 1)) - np.median(a[:8], axis=(0, 1)).astype(int)
    nen, n = ndimage.label(np.abs(lech).max(-1) <= 5)
    co = np.bincount(nen.ravel())
    mep = set(np.unique(np.r_[nen[0], nen[-1], nen[:, 0], nen[:, -1]]))
    bong_ = Image.fromarray((~np.isin(nen, [i for i in range(1, n + 1) if i in mep or co[i] > 3000]) * 255).astype(np.uint8))
    k, ox, oy = .98, 500 - 515 * .98, 780 - 270 * .98
    bong_ = bong_.resize((round(1024 * k * S), round(1536 * k * S)), Image.LANCZOS)
    giap, _ = mask()
    giap.paste(bong_, (round(ox * S), round(oy * S)))
    ve = ImageDraw.Draw(giap)
    ve.rectangle(p((0, 0), (1000, 470)), fill=0)
    ve.rectangle(p((0, 1438), (1000, 1500)), fill=0)
    ve.polygon(p((372, 0), (628, 0), (628, 790), (372, 790)), fill=0)  # đầu, cổ, quầng cũ
    ve.polygon(p((285, 760), (715, 760), (770, 1500), (230, 1500)), fill=0)  # thân, tay, chân
    for duong in (((0, 700), (400, 850)), ((1000, 700), (600, 850)), ((0, 840), (360, 935)), ((1000, 840), (640, 935)),
                  ((0, 1110), (330, 1040)), ((1000, 1080), (670, 1040)), ((60, 1330), (330, 1200)), ((940, 1350), (670, 1200))):
        ve.line(p(*duong), fill=0, width=16 * S)
    giap = ImageChops.subtract(giap, hanh.filter(ImageFilter.MaxFilter(25)))
    to.paste(TOI, (0, 0), giap)

    for hinh in (than, hanh):
        to.paste(TOI, (0, 0), hinh)
        to.paste(LUC, (0, 0), ImageChops.multiply(hinh, sang))

    ho, hod = mask()
    for x, y, rr in ((345, 250, 34), (400, 165, 17), (318, 372, 15), (412, 440, 26), (615, 190, 22), (668, 300, 38), (590, 415, 16),
                     (545, 130, 11), (650, 390, 10), (372, 318, 9)):
        hod.ellipse(p((x - rr, y - rr * .8), (x + rr, y + rr * .8)), fill=255)
        hod.ellipse(p((x - rr + rr * .28, y - rr * .8 + rr * .32), (x + rr + rr * .28, y + rr * .8 + rr * .32)), fill=0)  # thành lưỡi liềm
    ho = ImageChops.multiply(ho, hanh)
    to.paste(NEN_, (0, 0), ImageChops.subtract(ho, sang))
    to.paste(TOI, (0, 0), ImageChops.multiply(ho, sang))

    chu_, _ = mask()
    for ten, rong, y in (("THE", 270, 850), ("NO", 350, 1010), ("VENT", 410, 1180)):
        chu_ = ImageChops.lighter(chu_, dat(logo(ten, rong), 0, 0, ranh(y), y))
    to.paste(LUC, (0, 0), ImageChops.subtract(chu_, sang))
    to.paste(TOI, (0, 0), ImageChops.multiply(chu_, sang))

    for m, cao, x, y, goc in ((VIET_THUNG, 78, 130, 380, 42), (NIAMH, 66, 196, 440, 40)):
        g_ = bong_nho(m, cao, goc)
        to.paste(LUC, (round(x * S - g_.width / 2), round(y * S - g_.height / 2)), g_)
    viet_chu(to, 500, 1470, "Miền đất hứa đang nhìn bạn.", 34, TOI, "mm")
    return giay(to)


# ---------- G: dây cứu sinh là con lươn ----------
def g_():
    TOI, KEM_, LAM = (27, 23, 58), (244, 234, 213), (78, 74, 156)
    diem = [  # (x, y, nằm trước chữ) từ đuôi buộc vào Niamh tới cổ lươn
        (205, 1215, 1), (265, 1120, 1), (420, 1075, 1), (600, 1050, 1), (705, 930, 0), (700, 760, 0), (640, 660, 0), (628, 560, 1),
        (615, 430, 1), (500, 395, 1), (330, 420, 0), (170, 360, 0), (120, 230, 1), (190, 90, 1), (400, 35, 0), (620, 50, 0),
        (830, 40, 1), (940, 180, 1), (900, 340, 0), (945, 560, 0), (920, 780, 1), (940, 990, 1), (900, 1180, 1), (780, 1295, 1), (590, 1300, 1)]
    P = np.array([(x, y) for x, y, _ in diem], float)
    Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    duong, truoc = [], []
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = Q[i:i + 4]
        for t in np.linspace(0, 1, 90, endpoint=False):
            duong.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
            truoc.append(diem[i][2])
    duong = np.array(duong)
    dai = np.r_[0, np.cumsum(np.hypot(*np.diff(duong, axis=0).T))]
    u = dai / dai[-1]
    ban = 5 + 70 * np.clip((u - .34) / .62, 0, 1) ** 1.35  # bán kính thân, đoạn đầu giữ là dây
    tiep = np.gradient(duong, axis=0)
    tiep /= np.linalg.norm(tiep, axis=1)[:, None]
    phap = np.c_[-tiep[:, 1], tiep[:, 0]]

    def tron(t, x, y, r, mau):
        t.ellipse(p((x - r, y - r), (x + r, y + r)), fill=mau)

    than = Image.new("RGBA", (W, H))
    t = ImageDraw.Draw(than)
    chi = np.arange(len(duong))
    for i in chi:
        tron(t, *duong[i], ban[i] + 5, TOI)
    for i in chi:
        w = float(np.clip((ban[i] - 6) / 16, 0, 1))
        tron(t, *duong[i], ban[i], tuple(round(a_ + (b_ - a_) * w) for a_, b_ in zip(KEM_, LAM)))
    for i in chi:
        r = ban[i]
        if r > 26:  # nhìn gần mới thấy bụng và vệt đứt trên lưng
            tron(t, *(duong[i] + phap[i] * r * .7), r * .22, (150, 146, 196))
            if (dai[i] % 58) < 32:
                for lech_ in (-.04, -.42):
                    tron(t, *(duong[i] + phap[i] * r * lech_), max(3, r * .08), KEM_)
    truoc_, v = mask()
    for i in chi[np.array(truoc, bool)]:
        tron(v, *duong[i], ban[i] + 5, 255)

    to = Image.new("RGB", (W, H), TOI)
    to.paste(than, (0, 0), than)
    for ten, rong, y in (("THE", 610, 230), ("NO", 660, 560), ("VENT", 820, 880)):
        to.paste(KEM_, (0, 0), dat(logo(ten, rong), 0, 0, 500, y))
    to.paste(than, (0, 0), ImageChops.multiply(than.getchannel("A"), truoc_))

    # đầu Arc Eel cắt từ PNG đã chốt, đổi về ba màu
    eel = Image.open(C / "16-concept-art-v2/driftlife/chinh/v2/arc-eel-thuong.png").convert("RGBA")
    khoet = Image.new("L", eel.size)
    ImageDraw.Draw(khoet).polygon([(0, 0), (720, 0), (720, 190), (500, 215), (455, 330), (440, 535), (0, 560)], fill=255)
    a = np.array(eel).astype(float)
    sang_ = a[..., :3] @ [.3, .59, .11]
    mau = np.where((sang_ > 165)[..., None], (150, 146, 196), np.where((sang_ > 48)[..., None], LAM, TOI))
    dau = Image.fromarray(np.dstack([mau, np.minimum(a[..., 3], np.array(khoet))]).astype(np.uint8))
    k = .66
    dau = dau.resize((round(dau.width * k * S), round(dau.height * k * S)), Image.LANCZOS)
    cx, cy = duong[-1]
    to.paste(dau, (round((cx - 448 * k) * S), round((cy - 365 * k) * S)), dau)

    mx, my = cx - 448 * k + 217 * k, cy - 365 * k + 372 * k  # mắt: điểm sáng duy nhất của đầu
    d = ImageDraw.Draw(to)
    d.ellipse(p((mx - 20, my - 20), (mx + 20, my + 20)), fill=KEM_)
    d.ellipse(p((mx - 13, my - 9), (mx + 3, my + 9)), fill=TOI)

    g = bong_nho(NIAMH, 190, 12)
    to.paste(KEM_, (round(175 * S - g.width / 2), round(1270 * S - g.height / 2)), g)
    viet_chu(to, 500, 1462, "Đừng buông dây.", 40, KEM_, "mm")
    return giay(to)


# ---------- H: mã vạch là xác tàu ----------
def h_():
    KEM_, CHAM = (244, 234, 213), (38, 33, 84)
    to = Image.new("RGB", (W, H), KEM_)
    d = ImageDraw.Draw(to)
    rng = np.random.default_rng(11)
    x0, x1, day = 70, 930, 1185
    moc_x = (70, 150, 230, 300, 370, 430, 480, 520, 575, 640, 700, 780, 850, 930)
    moc_y = (760, 610, 640, 420, 470, 250, 120, 300, 260, 520, 430, 600, 690, 780)  # dáng xác tàu mẹ dựng đứng
    khe_nguoi = ((236, 326), (668, 752))
    x = x0
    while x < x1 - 6:
        rong = int(rng.choice([7, 12, 20, 34, 52], p=[.22, .26, .24, .18, .1]))
        rong = min(rong, x1 - x)
        for a, b in khe_nguoi:
            if x < b and x + rong > a - 8:
                if x >= a - 8:
                    x = b
                    rong = 20
                else:
                    rong = max(6, a - 8 - x)
        y = float(np.interp(x + rong / 2, moc_x, moc_y)) + rng.uniform(-55, 55)
        nghieng = rng.uniform(-60, 60)
        rang = [(x, y + nghieng / 2), (x + rong * .3, y - rng.uniform(4, 40)), (x + rong * .55, y + rng.uniform(8, 34)),
                (x + rong * .8, y - rng.uniform(0, 24)), (x + rong, y - nghieng / 2)]
        bao = x < x0 + 30 or x + rong > x1 - 30 or abs(x + rong / 2 - 500) < 14
        duoi = day + (38 if bao else 0)
        d.polygon(p(*rang, (x + rong, duoi), (x, duoi)), fill=CHAM)
        if rong >= 20 and rng.random() < .75:  # vết gãy ngang thân
            yg = rng.uniform(y + 70, max(y + 90, day - 260))
            d.polygon(p((x - 2, yg), (x + rong * .5, yg + 14), (x + rong + 2, yg - 22), (x + rong + 2, yg - 8), (x + rong * .5, yg + 30), (x - 2, yg + 12)), fill=KEM_)
        if rong >= 34:  # dãy cửa sổ tàu
            for j in range(int(rng.integers(4, 9))):
                yw = y + 60 + j * 46
                if yw < day - 120:
                    d.ellipse(p((x + rong / 2 - 8, yw), (x + rong / 2 + 8, yw + 16)), fill=KEM_)
        x += rong + int(rng.choice([7, 11, 16], p=[.5, .35, .15]))
    # tàu gãy đôi: khúc trên lệch và nghiêng đi
    khuc, kd = mask()
    kd.polygon(p((280, 0), (880, 0), (880, 470), (280, 610)), fill=255)
    tren = to.crop((0, 0, W, H))
    to.paste(KEM_, (0, 0), khuc)
    goc_ = -9
    lop_ = Image.new("RGBA", (W, H))
    lop_.paste(tren, (0, 0), ImageChops.multiply(khuc, ImageChops.difference(tren, Image.new("RGB", (W, H), KEM_)).convert("L").point(lambda v: 255 if v > 40 else 0)))
    lop_ = lop_.rotate(goc_, resample=Image.BICUBIC, center=(560 * S, 540 * S), translate=(34 * S, -48 * S))
    to.paste(lop_, (0, 0), lop_)
    d = ImageDraw.Draw(to)
    for _ in range(16):  # mảnh trôi phía trên
        cx, cy = rng.uniform(120, 880), rng.uniform(90, 560)
        if cy > np.interp(cx, moc_x, moc_y) - 90:
            continue
        r = rng.uniform(9, 30)
        goc = np.sort(rng.uniform(0, 2 * np.pi, 4))
        d.polygon(p(*[(cx + r * np.cos(a) * 1.5, cy + r * np.sin(a) * .7) for a in goc]), fill=CHAM)
    for m, mau, cao, x, y, goc in ((VIET_THUNG, CAM, 150, 281, 850, -20), (NIAMH, HONG, 140, 708, 700, 28)):
        g = bong_nho(m, cao, goc)
        to.paste(mau, (round(x * S - g.width / 2), round(y * S - g.height / 2)), g)
    m = logo("THE", h=86)
    n = logo("NOVENT", h=86)
    k = (x1 - x0) * S / (m.width + n.width + 14 * S)
    m, n = (i.resize((round(i.width * k), round(i.height * k)), Image.LANCZOS) for i in (m, n))
    to.paste(CHAM, (x0 * S, 1250 * S), m)
    to.paste(CHAM, (x1 * S - n.width, 1250 * S), n)
    viet_chu(to, 500, 1420, "Cái gì cũng có giá. Kể cả hơi thở.", 32, CHAM, "mm")
    return giay(to)


# ---------- I: tên game viết bằng hơi thở ----------
def i_():
    TOI, SUONG = (24, 20, 48), (198, 202, 226)
    to = Image.new("RGB", (W, H), TOI)
    kinh, kd = mask()
    kd.rounded_rectangle(p((55, 60), (945, 1370)), 300 * S, fill=255)

    # mặt Việt màu thật phía trong kính, mắt đặt đúng vào nét trái chữ O
    viet = Image.open(NV / "viet-vac-v6.png").convert("RGB")
    k, (ex, ey), (tx, ty) = 4.3, (482, 277), (505, 690)
    mat = Image.new("RGB", viet.size, (52, 44, 92))
    mat.paste(viet, (0, 0), VIET)
    ImageDraw.Draw(mat).rectangle((578, 100, 1024, 465), fill=(52, 44, 92))  # bỏ thùng trên vai
    mat = mat.transform((W, H), Image.AFFINE, (1 / (k * S), 0, ex - tx / k, 0, 1 / (k * S), ey - ty / k), resample=Image.BICUBIC)
    to.paste(mat, (0, 0), kinh)

    chu_, _ = mask()
    for ten, rong, y in (("THE", 520, 430), ("NO", 700, 690), ("VENT", 790, 965)):
        chu_ = ImageChops.lighter(chu_, dat(logo(ten, rong), 0, 0, 500, y))

    # hơi nước: dày ở dưới, tan dần lên trên
    yy = np.arange(H) / S
    day = np.interp(yy, (60, 250, 340, 520, 1370), (0, .12, .8, .94, .99))
    lom = ndimage.zoom(ndimage.gaussian_filter(RNG.normal(0, 1, (375, 250)), 3), 8, order=1)
    lom /= lom.std()
    alpha = np.clip(day[:, None] + lom * .2 * (1 - day[:, None]) ** .5 * (day[:, None] > .02), 0, 1)
    suong = Image.fromarray((alpha * 255).astype(np.uint8))
    suong = ImageChops.multiply(suong, kinh)
    sd = ImageDraw.Draw(suong)
    for x, y, dai_ in ((268, 1032, 150), (452, 1030, 90), (690, 1030, 200), (826, 1030, 70), (205, 760, 60)):  # giọt chảy
        sd.line(p((x, y), (x, y + dai_)), fill=0, width=9 * S)
        sd.ellipse(p((x - 9, y + dai_ - 6), (x + 9, y + dai_ + 14)), fill=0)
    for _ in range(420):  # giọt đọng ở vùng đang tan
        x, y, r = RNG.uniform(70, 930), 130 + RNG.beta(2, 3) * 330, RNG.uniform(2, 7)
        sd.ellipse(p((x - r, y - r), (x + r, y + r)), fill=int(RNG.uniform(150, 240)))
    suong = ImageChops.multiply(suong, kinh)
    quet = chu_.filter(ImageFilter.MaxFilter(5))
    suong = ImageChops.subtract(suong, quet)
    to.paste(SUONG, (0, 0), suong)
    # gờ nước đọng quanh nét quệt
    go = ImageChops.subtract(quet.filter(ImageFilter.GaussianBlur(5 * S)).point(lambda v: 255 if v > 22 else 0), quet)
    to.paste((246, 247, 255), (0, 0), ImageChops.multiply(go, kinh))

    d = ImageDraw.Draw(to)
    d.rounded_rectangle(p((55, 60), (945, 1370)), 300 * S, outline=SUONG, width=26 * S)
    d.rounded_rectangle(p((28, 33), (972, 1397)), 322 * S, outline=(92, 86, 140), width=10 * S)
    d.rounded_rectangle(p((600, 132), (782, 198)), 20 * S, fill=TOI)
    viet_chu(to, 691, 165, "O2 09%", 40, SUONG, "mm")
    viet_chu(to, 500, 1445, "Còn bao nhiêu hơi thở?", 40, SUONG, "mm")
    return giay(to)


TO = (("F", "Hành tinh là mặt nạ", f_), ("G", "Dây cứu sinh là lươn", g_), ("H", "Mã vạch là xác tàu", h_), ("I", "Viết bằng hơi thở", i_))
ca = Image.new("RGB", (4 * 667 + 5 * 24, 1100), (232, 230, 225))
for i, (m, ten, ve_) in enumerate(TO):
    h = ve_()
    h.save(O / f"phac-{m.lower()}.png")
    x = 24 + i * 691
    ca.paste(h.resize((667, 1000), Image.LANCZOS), (x, 24))
    ImageDraw.Draw(ca).text((x + 333, 1038), f"{m}. {ten}", font=ImageFont.truetype("C:/Windows/Fonts/" + SL, 34), fill=NEN, anchor="ma")
ca.save(O / "bon-phac.png")
