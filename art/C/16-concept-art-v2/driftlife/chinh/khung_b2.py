"""Khung dáng phẳng cho 6 dáng mới (bước 2 bản 2). python -X utf8 khung_b2.py -> khung-b2-<loài>.png
Chỉ định tư thế bằng mảng màu phẳng, GPT vẽ lại theo ảnh đã duyệt trong v2/."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

C = Path(__file__).resolve().parent
NEN, VIEN = (128, 128, 128), (25, 28, 60)


def muot(diem, kin=False, n=24):
    """Đường Catmull-Rom qua các điểm."""
    p = np.array(diem, float)
    p = np.vstack([p[-1], p, p[:2]]) if kin else np.vstack([p[0], p, p[-1]])
    ra = []
    for i in range(1, len(p) - 2):
        a, b, c, d = p[i - 1:i + 3]
        for t in np.linspace(0, 1, n):
            ra.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    return ra


def to(im, mau, ve):
    """Một bộ phận: mảng màu phẳng có nét bao."""
    m = Image.new("L", im.size)
    ve(ImageDraw.Draw(m))
    im.paste(VIEN, (0, 0), m.filter(ImageFilter.MaxFilter(9)))
    im.paste(mau, (0, 0), m)


def mang(im, mau, diem):
    to(im, mau, lambda d: d.polygon(muot(diem, True), fill=255))


def ong(im, mau, diem, r0, r1):
    """Ống thuôn dần từ bán kính r0 tới r1."""
    def ve(d):
        q = muot(diem, n=80)
        for i, (x, y) in enumerate(q):
            r = r0 + (r1 - r0) * i / (len(q) - 1)
            d.ellipse((x - r, y - r, x + r, y + r), fill=255)
    to(im, mau, ve)


def bau(im, mau, cx, cy, rx, ry):
    to(im, mau, lambda d: d.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=255))


def driftmoth():
    """Chết: nằm bẹp, mỗi cánh trên gấp đôi, đầu cánh lật đè lên gốc."""
    im = Image.new("RGB", (1536, 1024), NEN)
    canh, lat, duoi, than, rau = (159, 221, 230), (112, 176, 190), (213, 234, 224), (242, 238, 230), (43, 135, 144)
    mang(im, duoi, [(720, 640), (600, 760), (470, 800), (520, 690), (640, 620)])
    mang(im, duoi, [(830, 640), (950, 750), (1090, 780), (1030, 680), (900, 620)])
    mang(im, canh, [(730, 590), (560, 470), (330, 450), (300, 570), (480, 660), (680, 650)])
    mang(im, canh, [(820, 590), (990, 465), (1220, 440), (1250, 560), (1070, 660), (870, 650)])
    mang(im, lat, [(330, 450), (300, 570), (420, 630), (600, 610), (520, 520)])  # đầu cánh trái gập ngược vào
    mang(im, lat, [(1220, 440), (1250, 560), (1130, 625), (950, 605), (1030, 515)])
    for x, y in ((600, 525), (950, 522)):
        bau(im, (15, 127, 146), x, y, 58, 32)
        bau(im, than, x, y, 30, 16)
    bau(im, than, 775, 625, 100, 62)
    ong(im, rau, [(735, 670), (660, 730), (560, 740), (500, 715)], 11, 8)
    ong(im, rau, [(815, 670), (885, 735), (985, 745), (1050, 725)], 11, 8)
    return im


def skitter_ray():
    """Trái: tê liệt, gồng cong xuống. Giữa: bị bắt, cuộn tròn. Phải: chết, như bình thường nhưng rũ."""
    im = Image.new("RGB", (1536, 1024), NEN)
    xanh, dam, bang, mat = (107, 154, 212), (84, 116, 170), (238, 237, 230), (30, 55, 90)

    # tê liệt: lưng gồ cao, hai mút cánh, đầu và đuôi quặp xuống dưới
    ong(im, xanh, [(400, 250), (470, 290), (465, 390), (420, 440), (385, 400)], 17, 7)
    mang(im, xanh, [(60, 540), (70, 380), (160, 250), (300, 200), (420, 255), (475, 385), (470, 530), (420, 440), (340, 370), (250, 385), (180, 440), (150, 520), (110, 470)])
    mang(im, dam, [(175, 450), (260, 390), (345, 380), (415, 440), (330, 430), (250, 450), (215, 530), (170, 565)])  # mặt dưới lộ ra
    ong(im, bang, [(110, 390), (190, 300), (250, 340), (330, 280), (430, 340)], 18, 12)
    mang(im, xanh, [(150, 400), (230, 440), (225, 520), (170, 590), (130, 510)])  # đầu chúc xuống
    for x, y in ((160, 470), (185, 485), (210, 500)):
        bau(im, mat, x, y, 10, 10)

    # bị bắt: cuộn tròn kín, đuôi quấn quanh
    bau(im, xanh, 770, 420, 185, 185)
    mang(im, dam, [(650, 290), (770, 245), (900, 300), (945, 420), (890, 540), (900, 420), (850, 340), (760, 310)])
    mang(im, dam, [(610, 480), (680, 560), (800, 590), (890, 540), (790, 540), (690, 500), (640, 420)])
    ong(im, bang, [(620, 390), (700, 350), (770, 420), (850, 390), (920, 450)], 22, 14)
    ong(im, xanh, [(900, 540), (840, 630), (720, 645), (620, 575), (575, 470)], 20, 8)
    for x, y in ((735, 500), (772, 510), (809, 505)):
        bau(im, mat, x, y, 12, 12)

    # chết: hình bình thường nhưng cánh sụp, đuôi thõng, mắt tắt
    ong(im, xanh, [(1250, 470), (1340, 420), (1430, 470), (1465, 580), (1455, 700)], 24, 7)
    mang(im, xanh, [(1010, 690), (1040, 560), (1090, 480), (1190, 440), (1280, 440), (1390, 540), (1420, 660), (1310, 560), (1230, 550), (1160, 620), (1090, 700)])
    ong(im, bang, [(1050, 610), (1120, 540), (1190, 560), (1250, 500), (1340, 540)], 16, 10)
    mang(im, xanh, [(1100, 560), (1180, 600), (1140, 680), (1050, 760), (1065, 660)])
    for x, y in ((1088, 640), (1114, 652), (1140, 662)):
        ong(im, mat, [(x - 9, y - 4), (x + 9, y + 4)], 3, 3)
    return im


def sting_krill():
    """Chết: thân cong nhẹ, càng và chân ôm lỏng vào bụng, râu và cánh rũ. Đầu bên trái."""
    im = Image.new("RGB", (1536, 1024), NEN)
    hong, dam, canh, den = (199, 123, 224), (150, 92, 180), (220, 203, 239), (108, 96, 140)
    mang(im, canh, [(660, 430), (850, 400), (1060, 450), (1180, 540), (1010, 520), (820, 480)])
    mang(im, canh, [(640, 440), (800, 450), (960, 540), (1030, 650), (880, 590), (720, 500)])
    mang(im, canh, [(1110, 690), (1230, 700), (1290, 800), (1200, 870), (1100, 800)])  # quạt đuôi rũ xuống
    ong(im, hong, [(480, 470), (660, 430), (880, 470), (1060, 580), (1150, 740)], 105, 38)
    mang(im, hong, [(330, 500), (420, 390), (560, 350), (650, 390), (540, 430), (470, 540), (380, 560)])
    ong(im, den, [(400, 475), (490, 435)], 17, 17)
    for x, y in ((700, 480), (810, 500), (910, 545)):
        bau(im, den, x, y, 30, 26)
    for x, y in ((660, 530), (780, 560), (900, 610)):
        ong(im, dam, [(x, y), (x - 20, y + 75), (x - 70, y + 110)], 24, 9)
    for dx, mau in ((90, dam), (0, hong)):  # hai càng buông, khép hờ, không kẹp
        ong(im, mau, [(500 + dx, 520), (470 + dx, 640), (520 + dx, 720)], 38, 46)
        mang(im, mau, [(470 + dx, 690), (560 + dx, 700), (640 + dx, 760), (660 + dx, 820), (590 + dx, 800), (500 + dx, 770)])
    ong(im, hong, [(420, 410), (330, 420), (260, 540), (250, 700), (280, 830)], 14, 5)
    ong(im, hong, [(450, 390), (350, 370), (240, 440), (170, 600), (165, 760)], 14, 5)
    return im


def arc_eel():
    """Chết: thân buông lỏng, mào cụp, mắt nhắm. Đầu bên trái."""
    im = Image.new("RGB", (1536, 1024), NEN)
    cham, bung, mao = (70, 69, 127), (237, 230, 220), (185, 199, 218)
    duong = [(300, 560), (450, 470), (620, 500), (760, 620), (930, 690), (1110, 640), (1250, 540), (1390, 560)]
    ong(im, cham, duong, 80, 8)
    ong(im, bung, [(x, y + 40 * (1 - i / 8)) for i, (x, y) in enumerate(duong)], 36, 3)
    for k in (-18, -48):
        ong(im, mao, [(x, y + k * (1 - i / 9)) for i, (x, y) in enumerate(duong)][1:6], 6, 4)
    mang(im, cham, [(150, 690), (190, 580), (300, 500), (390, 520), (330, 620), (220, 700)])
    ong(im, mao, [(330, 500), (450, 420), (580, 430)], 26, 5)  # mào nằm rạp
    ong(im, mao, [(380, 480), (500, 440), (640, 480)], 18, 4)
    ong(im, (20, 22, 50), [(235, 615), (262, 605), (290, 590)], 5, 5)
    mang(im, (158, 190, 225), [(330, 620), (400, 660), (440, 730), (380, 720), (330, 660)])
    return im


def arc_eel_don():
    """Trên: phóng điện, thân duỗi hơi cong. Dưới trái: báo lao cắn, đầu đã duyệt, đuôi cuộn ra sau. Dưới phải: chết."""
    im = Image.new("RGB", (1536, 1024), NEN)
    tim, do, cham, bung = (150, 80, 230), (232, 70, 55), (70, 69, 127), (237, 230, 220)

    duong = [(200, 300), (420, 210), (660, 180), (900, 200), (1130, 270), (1380, 300)]
    ong(im, tim, duong, 68, 8)
    ong(im, bung, [(x, y + 34 * (1 - i / 5)) for i, (x, y) in enumerate(duong)], 28, 3)
    mang(im, tim, [(90, 340), (130, 270), (230, 230), (310, 270), (250, 350), (140, 370)])
    mang(im, (178, 120, 245), [(170, 265), (300, 130), (420, 140), (330, 210), (260, 270)])

    # đuôi cuộn xoắn phía sau đầu, rồi dán đầu đã duyệt lên trên
    xoan = [(330, 700), (470, 640), (610, 650), (700, 740), (670, 860), (550, 890), (480, 820), (510, 750), (580, 750), (600, 800), (560, 815)]
    ong(im, do, xoan, 52, 7)
    ong(im, bung, [(x, y + 24) for x, y in xoan[:4]] + [(650, 830), (550, 862)], 18, 4)
    dau = Image.open(C / "v2/arc-eel-bao-lao-can.png").convert("RGBA").crop((0, 0, 205, 262))
    dau = dau.resize((round(dau.width * 1.5), round(dau.height * 1.5)), Image.LANCZOS)
    im.paste(dau, (80, 510), dau)

    chet_ = arc_eel().crop((120, 390, 1420, 760)).resize((650, 185), Image.LANCZOS)
    im.paste(chet_, (840, 690))
    return im


def skitter_ray_chet():
    """Chết: vẫn dáng trải phẳng như thường (đầu dưới trái, đuôi trên phải), hai mút cánh rũ xuống, đuôi thõng, mắt tắt."""
    im = Image.new("RGB", (1536, 1024), NEN)
    xanh, bang, mat = (107, 154, 212), (238, 237, 230), (30, 55, 90)
    ong(im, xanh, [(800, 420), (930, 310), (1070, 300), (1160, 400), (1190, 560), (1180, 720)], 26, 8)
    mang(im, xanh, [(1180, 700), (1215, 760), (1180, 840), (1150, 765)])
    mang(im, xanh, [(420, 880), (400, 740), (330, 640), (210, 590), (180, 640), (170, 720), (135, 640), (170, 520), (300, 480), (480, 500), (680, 440),
                    (830, 400), (860, 470), (900, 560), (1010, 590), (1100, 660), (1120, 790), (1040, 710), (920, 700), (740, 730), (560, 800)])
    ong(im, bang, [(200, 560), (380, 660), (560, 560), (700, 660), (940, 640)], 22, 12)
    for x, y in ((420, 760), (465, 775), (510, 785)):
        ong(im, mat, [(x - 14, y - 4), (x + 14, y + 4)], 5, 5)
    ong(im, xanh, [(400, 850), (330, 850), (310, 900), (350, 925)], 22, 6)
    ong(im, xanh, [(470, 860), (540, 870), (545, 920), (505, 940)], 22, 6)
    return im


if __name__ == "__main__":
    for f in [globals()[n] for n in __import__("sys").argv[1:]] or (driftmoth, skitter_ray, sting_krill, arc_eel, arc_eel_don):
        ten = f.__name__.replace("_", "-")
        f().save(C / f"khung-b2-{ten}.png")
        print(ten)
