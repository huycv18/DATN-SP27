"""Khung dáng phẳng của Daskel, Maro cải trang, Maro lộ mặt (1024x1536) và bản soi tô đen cạnh bốn người đã chốt.
Chạy: python -X utf8 -I khung_wardens.py
"""
import ast
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

O = Path(__file__).resolve().parent
XUONG, TOI, LUC, XAM, DA, TOC, NEN = "#EDEBE0", "#343B5A", "#7CFC3A", "#A3A8A0", "#E6ECE9", "#7E8490", "#E6E6E6"


def nap():
    """ghep_nhom.py nhưng bỏ vòng ghi bốn tờ ở cuối, để lấy NGUOI và hang() mà không ghi đè file của người khác."""
    f = O.parents[1] / "nhan-vat" / "chinh" / "ghep_nhom.py"
    cay = ast.parse(f.read_text("utf8"))
    cay.body = [n for n in cay.body if not isinstance(n, ast.For)]
    ns = {"__file__": str(f), "__name__": "ghep_nhom"}
    exec(compile(cay, str(f), "exec"), ns)
    return ns


class Ve:
    def __init__(self):
        self.im = Image.new("RGB", (1024, 1536), NEN)
        self.d = ImageDraw.Draw(self.im)

    def da(self, mau, *p):
        self.d.polygon(p, fill=mau, outline=TOI, width=4)

    def chi(self, mau, diem, rong):
        """Đoạn tay chân thuôn: danh sách điểm, bề rộng tại mỗi điểm."""
        for (a, b), (ra, rb) in zip(zip(diem, diem[1:]), zip(rong, rong[1:])):
            dx, dy = b[0] - a[0], b[1] - a[1]
            n = (dx * dx + dy * dy) ** .5
            x, y = -dy / n, dx / n
            self.da(mau, (a[0] + x * ra / 2, a[1] + y * ra / 2), (b[0] + x * rb / 2, b[1] + y * rb / 2),
                    (b[0] - x * rb / 2, b[1] - y * rb / 2), (a[0] - x * ra / 2, a[1] - y * ra / 2))
        for (x, y), r in zip(diem[1:-1], rong[1:-1]):
            self.d.ellipse((x - r / 2 + 2, y - r / 2 + 2, x + r / 2 - 2, y + r / 2 - 2), fill=mau)

    def tron(self, mau, x, y, rx, ry):
        self.d.ellipse((x - rx, y - ry, x + rx, y + ry), fill=mau, outline=TOI, width=4)

    def huy_hieu(self, x, y):
        for dx, h in ((-18, 40), (0, 64), (18, 40)):
            self.d.rectangle((x + dx - 5, y - h / 2, x + dx + 5, y + h / 2), fill=LUC, outline=TOI)


def daskel():
    v = Ve()
    v.d.ellipse((415, 22, 635, 242), outline=TOI, width=26)
    v.d.ellipse((419, 26, 631, 238), outline=LUC, width=16)
    v.da(XUONG, (505, 270), (770, 250), (860, 520), (1000, 1260), (840, 1180), (760, 1340), (660, 980), (560, 640))  # áo choàng xòe
    v.da(XUONG, (500, 290), (300, 270), (250, 640), (150, 1100), (300, 1030), (400, 700))
    v.chi(TOI, [(600, 760), (640, 1080), (690, 1440)], [104, 56, 26])
    v.chi(TOI, [(500, 760), (470, 1100), (455, 1440)], [110, 60, 28])
    v.da(TOI, (430, 1430), (480, 1430), (470, 1500), (370, 1505))
    v.da(TOI, (668, 1428), (712, 1428), (790, 1490), (690, 1505))
    v.da(XUONG, (330, 300), (720, 268), (610, 500), (575, 640), (480, 645), (440, 500))  # ngực tam giác ngược
    v.da(XUONG, (478, 640), (580, 630), (650, 800), (640, 1010), (560, 900), (530, 1150), (480, 900), (420, 1000), (440, 790))
    v.da(TOI, (478, 612), (578, 603), (584, 660), (474, 668))
    v.da(XUONG, (360, 345), (230, 300), (110, 90), (300, 215), (480, 270), (440, 350))  # vai giáp nhọn vút
    v.da(XUONG, (690, 320), (820, 275), (945, 60), (770, 190), (575, 250), (610, 340))
    v.chi(XUONG, [(315, 345), (200, 565), (80, 690)], [86, 54, 34])  # tay chìa ra ban ơn
    v.da(TOI, (96, 668), (60, 655), (8, 735), (2, 800), (34, 752), (38, 830), (64, 760), (80, 832), (92, 752), (116, 790), (110, 718))
    v.chi(XUONG, [(715, 350), (805, 590), (640, 760)], [84, 52, 34])  # tay kia vòng sau lưng
    v.chi(TOI, [(512, 285), (522, 215)], [42, 38])
    v.da(XUONG, (472, 105), (525, 75), (580, 110), (572, 190), (532, 240), (486, 195))  # mặt nạ nhẵn, ngửa
    v.d.line([(526, 80), (532, 238)], fill=TOI, width=3)
    for q in ([(410, 320), (455, 500), (490, 640)], [(650, 300), (590, 500), (560, 640)], [(530, 660), (535, 1130)]):
        v.d.line(q, fill=LUC, width=14)
    v.huy_hieu(525, 395)
    return v.im


def maro_cai_trang():
    v = Ve()
    v.chi(TOI, [(520, 1200), (500, 1330), (490, 1440)], [90, 50, 30])
    v.chi(TOI, [(640, 1200), (680, 1320), (690, 1440)], [90, 50, 30])
    v.da(TOI, (468, 1430), (512, 1430), (500, 1500), (400, 1505))
    v.da(TOI, (670, 1430), (712, 1430), (740, 1500), (640, 1505))
    v.da(XAM, (430, 610), (560, 440), (740, 420), (880, 540), (930, 760), (885, 1000), (760, 1180), (660, 1265), (510, 1260),
         (420, 1120), (370, 940), (375, 750))  # áo choàng phình tròn, lưng khom
    # mũ cứng xếp nếp hình quạt dựng sau đầu, hở hẳn phía trước
    goc = (500, 560)
    nan = [(300, 300), (385, 235), (490, 215), (590, 240), (660, 315), (690, 415), (675, 520)]
    for k, (p1, p2) in enumerate(zip(nan, nan[1:])):
        v.da(XAM, goc, p1, p2)
    v.chi(DA, [(470, 610), (400, 545)], [56, 50])  # cổ dài trần vươn tới
    v.da(DA, (300, 390), (355, 350), (435, 375), (450, 470), (400, 570), (355, 610), (315, 545))  # mặt dài, hàm hở
    v.da(TOC, (300, 392), (345, 325), (430, 330), (490, 400), (480, 470), (440, 420), (385, 375))  # tóc chải ngược, hở trán
    v.tron(DA, 455, 460, 16, 30)  # tai
    for x in (340, 402):
        v.d.ellipse((x - 20, 437, x + 20, 463), fill="#FFFFFF", outline=TOI, width=4)
        v.d.ellipse((x - 16, 443, x - 2, 459), fill=TOI)  # liếc ngang
    v.d.chord((320, 490, 420, 565), 5, 175, fill="#FFFFFF", outline=TOI, width=5)
    v.da(XAM, (395, 610), (520, 520), (560, 640), (470, 690))  # cổ áo loe đứng
    v.chi(XAM, [(520, 700), (380, 850), (240, 800)], [130, 100, 80])  # tay chìa món hàng
    v.chi(DA, [(240, 800), (150, 745)], [44, 30])
    v.da(DA, (165, 760), (100, 750), (95, 722), (170, 722))
    v.da("#8E7BC0", (80, 660), (150, 650), (160, 720), (90, 730))  # món hàng nhỏ
    v.chi(XAM, [(720, 690), (610, 970), (360, 1030)], [140, 105, 80])  # tay kia xòe ngửa mời
    v.chi(DA, [(360, 1030), (270, 1020)], [44, 30])
    v.da(DA, (285, 1008), (150, 985), (140, 1002), (215, 1020), (135, 1035), (150, 1055), (290, 1045))
    v.d.line([(610, 300), (670, 400), (680, 480)], fill="#8FB884", width=8)  # vạch lục rất mờ ở gáy
    return v.im


def maro_lo_mat():
    v = Ve()
    v.da(XAM, (720, 355), (800, 330), (900, 430), (960, 640), (905, 760), (900, 900), (840, 760), (760, 700), (770, 500))  # mũ trùm cũ đang rơi
    v.chi(TOI, [(505, 720), (585, 1060), (610, 1440)], [88, 46, 24])  # chân thả bắt chéo
    v.chi(TOI, [(490, 720), (425, 1070), (500, 1440)], [90, 48, 24])
    v.da(TOI, (480, 1430), (522, 1430), (505, 1500), (420, 1505))
    v.da(TOI, (590, 1430), (634, 1430), (700, 1488), (610, 1505))
    v.da(XUONG, (430, 285), (570, 265), (545, 430), (500, 560), (565, 690), (575, 760), (430, 775), (420, 680), (455, 560), (410, 420))  # thân lưỡi dao
    v.da(XUONG, (440, 740), (560, 730), (600, 1010), (545, 930), (500, 1090), (470, 900), (405, 960))
    v.da(TOI, (448, 548), (520, 538), (528, 590), (452, 600))
    v.da(XUONG, (425, 330), (340, 260), (430, 265), (480, 290))
    v.da(XUONG, (560, 300), (660, 215), (600, 300), (580, 345))
    v.chi(XUONG, [(435, 325), (340, 540), (440, 640)], [62, 40, 26])  # tay chống hông, khuỷu nhọn
    v.chi(TOI, [(440, 640), (485, 660), (515, 700)], [30, 34, 10])
    v.chi(XUONG, [(565, 310), (690, 290), (760, 355)], [60, 40, 26])  # tay kia kéo mũ rơi
    v.chi(TOI, [(752, 345), (785, 380), (800, 425)], [34, 34, 10])
    v.chi(TOI, [(505, 280), (492, 205)], [40, 34])
    v.da(DA, (428, 110), (478, 80), (528, 105), (520, 180), (472, 232), (438, 180))  # đầu nghiêng
    v.da(TOC, (428, 112), (470, 66), (540, 72), (585, 130), (600, 210), (545, 165), (522, 108), (475, 90))
    v.d.line([(445, 142), (470, 148)], fill=TOI, width=6)
    v.d.line([(492, 146), (514, 136)], fill=TOI, width=6)
    v.d.line([(458, 192), (494, 188)], fill=TOI, width=4)
    for q in ([(458, 330), (480, 450), (490, 550)], [(500, 600), (525, 1070)], [(470, 235), (500, 275)]):
        v.d.line(q, fill=LUC, width=12)
    v.huy_hieu(500, 370)
    return v.im


def tach(im):
    """Bỏ nền xám (có hạt giấy): vùng gần màu nền mà chạm mép hoặc đủ lớn (khe tay, lòng vòng sáng)."""
    a = np.array(im.convert("RGBA"))
    mem = ndimage.median_filter(a[..., :3], size=(5, 5, 1)).astype(int)
    nhan, n = ndimage.label(np.abs(mem - np.median(mem[:8], axis=(0, 1))).max(-1) <= 9)
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    a[..., 3][np.isin(nhan, [i for i in range(1, n + 1) if i in mep or co[i] > 600])] = 0
    hinh, m = ndimage.label(a[..., 3] > 0)
    co = np.bincount(hinh.ravel())
    a[..., 3][co[hinh] < 200] = 0  # đốm hạt giấy còn sót
    a = Image.fromarray(a)
    return a.crop(a.getbbox(alpha_only=True))


if __name__ == "__main__":
    g = nap()
    ds = []
    for ten, f, u in (("daskel", daskel, 2.0), ("maro-cai-trang", maro_cai_trang, 1.7), ("maro-lo-mat", maro_lo_mat, 2.0)):
        im = f()
        im.save(O / "khung" / f"{ten}.png")
        ds.append((tach(im), "", u))
    ds += [g["NGUOI"][t][0] for t in g["NGUOI"]]
    to = Image.new("RGB", (1920, 560), NEN)
    g["hang"](to, 250, 20, 1900, ds, 540, True)
    to.save(O / "khung" / "soi-den-wardens.png")
