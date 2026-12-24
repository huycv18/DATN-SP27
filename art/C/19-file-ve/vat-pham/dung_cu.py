"""ART-67: file vẽ nhiều lớp của bảy dụng cụ. Chỉ đọc 16-concept-art-v2/trang-bi/, không sinh ảnh.
python -B -X utf8 dung_cu.py TOL-601 TOL-604      -> TOL-*.psd, .pcraft (không vào git), xuat/TOL-*.png, TOL-*_icon.png và dung-cu-soi.png
Thêm --thu: chỉ tách và gộp bằng code, ghi ảnh soi gần vào thư mục tạm, không ghi file vẽ."""
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps
from scipy import ndimage as nd

T = Path(__file__).resolve().parent
sys.path[:0] = [str(T), str(T.parents[2] / "tools" / "file-ve")]
import do_vat as dv
import file_ve as fv

GOC = T.parents[1] / "16-concept-art-v2" / "trang-bi"
DEMO = T.parents[3] / "projects/game-moi/greybox-web/anh/tam-concept/B"
LE = 150  # lề quanh khung 1024, đủ chỗ dời bộ phận mà không ra ngoài khổ


def toa(y0):
    """Tọa độ chấm trên ảnh phóng 2 lần, hàng đầu ứng với y0 của ảnh gốc."""
    P = lambda *q: [(x / 2, y / 2 + y0) for x, y in q]
    return P, lambda x, y, rx, ry=None: dv.tron(x / 2, y / 2 + y0, rx / 2, (ry or rx) / 2)


def oc(t, *ds, bong=5):
    return [dict(ten=f"Ốc {i}" if len(ds) > 1 else "Ốc", P=t(*d), bong=bong, tron=1) for i, d in enumerate(ds, 1)]


def tether():
    P, t = toa(242)
    vong = dict(ten="Vòng phát", bong=8, tron=8,
                P=P((520, 342), (400, 365), (300, 425), (215, 520), (150, 630), (105, 750), (92, 850), (95, 950), (115, 1050), (165, 1150), (230, 1225), (320, 1290), (440, 1320), (560, 1300), (670, 1245), (745, 1160), (805, 1040), (850, 900), (865, 780), (855, 680), (820, 580), (770, 480), (700, 405), (640, 365), (580, 347)),
                lo=P((530, 438), (440, 465), (350, 530), (280, 620), (215, 740), (185, 850), (190, 950), (215, 1040), (265, 1120), (330, 1185), (400, 1215), (450, 1222), (520, 1210), (590, 1170), (655, 1100), (705, 1020), (740, 930), (760, 830), (765, 740), (755, 650), (725, 570), (680, 500), (620, 455), (570, 440)),
                con=oc(t, (588, 384, 28), (665, 1210, 26)))
    gia = dict(ten="Giá đỡ", bong=8, con=oc(t, (1068, 522, 26), (1108, 820, 26)),
               P=P((650, 362), (720, 350), (790, 360), (850, 385), (920, 420), (960, 435), (1010, 452), (1060, 462), (1100, 490), (1135, 540), (1160, 590), (1175, 650), (1178, 710), (1170, 770), (1150, 825), (1120, 865), (1080, 890), (1040, 905), (1010, 920), (970, 950), (910, 1015), (850, 1075), (790, 1125), (740, 1165), (715, 1175),
                   (705, 1150), (735, 1080), (770, 1000), (800, 950), (855, 935), (885, 915), (915, 885))
               + [(471, 670), (480.5, 659), (488, 640), (489, 610), (481, 570), (463, 536), (456, 523), (457, 516), (453.5, 510), (441, 501.5), (421, 489.6), (401, 479), (386, 479)] + P((735, 455), (690, 440), (640, 410), (620, 385)))
    kinh = dict(ten="Mắt phát", tron=1, P=P((950, 610), (985, 622), (1008, 655), (1016, 700), (1005, 740), (980, 761), (955, 762), (925, 745), (905, 712), (897, 670), (905, 635), (925, 615)))
    vanh = dict(ten="Vành mắt", tron=3, con=[kinh], P=P((950, 577), (990, 582), (1022, 610), (1040, 655), (1043, 700), (1030, 750), (1005, 782), (965, 793), (925, 775), (895, 740), (876, 695), (875, 650), (890, 605), (915, 585)))
    nong = dict(ten="Nòng", con=[vanh], P=[(457, 520), (466, 516.5), (481, 515), (499, 520), (512.5, 531.5), (526, 549), (535, 567), (540, 587), (540, 601), (536, 621), (528, 636), (517, 647), (503.5, 652), (492, 652.5), (483, 650), (474, 642), (465, 635), (455, 622), (448, 600), (446, 570), (447, 545), (451, 530)])
    nap = dict(ten="Nắp pin", bong=8, P=P((1550, 45), (1650, 52), (1730, 75), (1785, 110), (1797, 140), (1797, 225), (1790, 250), (1740, 285), (1660, 310), (1560, 320), (1460, 315), (1370, 290), (1315, 260), (1297, 230), (1296, 150), (1310, 115), (1360, 80), (1440, 53)))
    de = dict(ten="Đế pin", bong=10, con=oc(t, (1367, 340, 27), (1754, 318, 23)),
              P=P((1285, 240), (1265, 265), (1258, 295), (1275, 330), (1320, 360), (1400, 382), (1500, 391), (1600, 388), (1700, 370), (1770, 345), (1810, 310), (1820, 280), (1805, 235), (1760, 195), (1680, 168), (1550, 158), (1420, 168), (1330, 198)),
              to=[(P((1287, 243), (1305, 266), (1350, 290), (1430, 310), (1550, 320), (1680, 312), (1760, 287), (1797, 255), (1803, 236), (1760, 205), (1680, 180), (1550, 172), (1420, 180), (1330, 208)), (70, 72, 108), 3)])
    bang = dict(ten="Bảng đèn", bong=11, con=[*[dict(ten=f"Đèn {i}", P=t(*d), tron=1) for i, d in enumerate(((1411, 636, 40, 42), (1546, 607, 40, 42)), 1)], *oc(t, (1324, 646, 22), (1636, 587, 22))],
                P=P((1268, 640), (1285, 595), (1330, 560), (1400, 535), (1480, 510), (1550, 490), (1590, 488), (1640, 505), (1672, 545), (1677, 590), (1660, 640), (1620, 675), (1550, 695), (1460, 718), (1390, 740), (1340, 740), (1295, 715), (1270, 680)))
    than = dict(ten="Thân", lan=(40, 2.5, -.3), mien=[P((1990, 364), (1592, 486), (1575, 560), (1545, 650), (1480, 765), (1180, 853), (1000, 905), (1000, 960), (1990, 960))], bong=[P((1345, 870), (1690, 770), (1690, 840), (1390, 925))],
                P=P((955, 450), (965, 432), (990, 405), (1020, 388), (1060, 375), (1258, 312), (1400, 270), (1550, 235), (1700, 212), (1805, 216), (1840, 235), (1890, 285), (1930, 340), (1952, 400), (1960, 470), (1955, 540), (1938, 610), (1905, 670), (1860, 715), (1800, 740), (1500, 830), (1270, 890), (1120, 925), (1075, 920), (1050, 905), (1000, 865), (972, 790), (955, 690), (950, 590), (950, 500)))
    co = dict(ten="Cò", lan=(6, 25, 0), P=P((1152, 915), (1160, 940), (1155, 990), (1135, 1035), (1140, 1060), (1165, 1070), (1210, 1062), (1235, 1045), (1250, 1010), (1262, 960), (1273, 895), (1270, 850), (1200, 850), (1150, 870)))
    tay = dict(ten="Tay cầm", lan=(6, 40, 0), P=P((1285, 893), (1300, 960), (1310, 990), (1340, 1015), (1365, 1040), (1385, 1100), (1410, 1200), (1425, 1290), (1450, 1340), (1490, 1370), (1530, 1378), (1580, 1360), (1720, 1295), (1770, 1255), (1788, 1205), (1775, 1130), (1730, 1000), (1690, 910), (1668, 850), (1668, 805), (1690, 775), (1690, 745), (1600, 725), (1450, 765), (1290, 840)))
    return dict(bo=[vong, nong, gia, nap, de, bang, than, co, tay], ten="Plasma Tether", file="plasma_tether", u=.40, nam=(.75, .76), nang="Nâng cấp đổi: Vòng phát, Mắt phát, Nắp pin",
                doi={"Vòng phát": (-110, 0), "Nòng": (-20, 0), "Giá đỡ": (-50, 0), "Nắp pin": (0, -130), "Đế pin": (0, -50), "Bảng đèn": (40, 20), "Thân": (60, 0), "Cò": (30, 90), "Tay cầm": (110, 90)}, mau=[("Vòng phát", "#E08A3C"), ("Nắp pin", "#E08A3C"), ("Tay cầm", "#E08A3C"), ("Thân", "#9FC3B0")])


def than_khoan(y0=133):
    """Phần chung của Mining Drill, Thermal Cutter, Salvage Cutter: tay xách, bảng đèn, thân, cò, hai tay cầm."""
    P, t = toa(y0)
    xach = dict(ten="Tay xách", gach=True, bong=[[(588, 345), (600, 307), (750, 271), (768, 288), (806, 306), (798, 312), (760, 314), (712, 325), (640, 348), (614, 364), (583, 370)]],
                P=P((985, 395), (1000, 350), (1030, 280), (1060, 210), (1095, 165), (1150, 130), (1250, 100), (1400, 62), (1480, 45), (1520, 50), (1570, 75), (1610, 110), (1640, 150), (1680, 220), (1712, 285), (1712, 300), (1660, 325), (1620, 347), (1590, 340), (1510, 295), (1500, 275), (1490, 235), (1465, 205), (1430, 208), (1340, 232), (1250, 268), (1225, 300), (1203, 360), (1188, 405), (1175, 438), (1160, 457), (1125, 468), (1100, 475), (1085, 470), (1030, 430)))
    de = [dict(ten="Đế xách trước", P=P((980, 378), (962, 400), (970, 425), (1030, 465), (1080, 498), (1110, 497), (1165, 480), (1180, 458), (1172, 435), (1140, 400), (1080, 375), (1020, 365))),
          dict(ten="Đế xách sau", P=P((1505, 297), (1540, 322), (1590, 350), (1625, 362), (1660, 355), (1720, 335), (1737, 310), (1730, 285), (1700, 265), (1650, 250), (1560, 258), (1515, 275)))]
    bang = dict(ten="Bảng đèn", bong=11, con=[*[dict(ten=f"Đèn {i}", P=t(*d), bong=4, tron=1) for i, d in enumerate(((1416, 742, 43, 48), (1548, 699, 41, 46)), 1)], *oc(t, (1314, 706, 20), (1644, 605, 20), (1641, 754, 20))],
                P=P((1250, 700), (1262, 665), (1300, 640), (1450, 595), (1600, 552), (1640, 548), (1672, 570), (1680, 610), (1678, 740), (1660, 780), (1620, 800), (1480, 845), (1310, 905), (1270, 905), (1250, 880)))
    than = dict(ten="Thân", lan=(40, 2.5, -.36), bong=[P((1300, 1000), (1600, 890), (1615, 952), (1340, 1055))],
                P=P((775, 432), (800, 405), (850, 388), (960, 362), (1100, 335), (1225, 318), (1490, 250), (1600, 190), (1645, 165), (1680, 157), (1720, 165), (1790, 200), (1870, 260), (1930, 315), (1957, 370), (1960, 440), (1952, 560), (1945, 670), (1920, 730), (1860, 795), (1800, 825), (1600, 897), (1300, 1010), (1212, 1046), (1140, 1078), (1080, 1102), (1020, 1122), (980, 1110), (900, 1050), (800, 850), (750, 650), (745, 500)))
    co = dict(ten="Cò", lan=(6, 25, 0), P=P((1090, 1095), (1098, 1120), (1085, 1160), (1085, 1180), (1110, 1192), (1160, 1180), (1185, 1165), (1195, 1120), (1210, 1060), (1218, 1045), (1180, 1015), (1100, 1050)))
    truoc = dict(ten="Tay đỡ trước", lan=(6, 40, 0), P=P((690, 1215), (688, 1260), (685, 1300), (700, 1330), (740, 1355), (780, 1360), (880, 1330), (905, 1300), (920, 1250), (935, 1190), (960, 1150), (920, 1115), (780, 1150), (700, 1180)))
    tay = dict(ten="Tay cầm", lan=(6, 40, 0), P=P((1228, 1045), (1255, 1110), (1275, 1130), (1310, 1150), (1330, 1200), (1360, 1300), (1380, 1380), (1410, 1430), (1450, 1460), (1490, 1470), (1560, 1445), (1690, 1385), (1725, 1345), (1732, 1300), (1700, 1210), (1650, 1090), (1605, 960), (1600, 920), (1612, 895), (1600, 860), (1450, 890), (1240, 985)))
    doi = {"Tay xách": (30, -140), "Đế xách trước": (0, -60), "Đế xách sau": (0, -60), "Bảng đèn": (30, 10), "Thân": (50, 0), "Cò": (30, 80), "Tay đỡ trước": (-30, 100), "Tay cầm": (90, 100)}
    return [xach, *de, bang, than, co, truoc, tay], doi


def drill():
    P, t = toa(133)
    chung, doi = than_khoan()
    mui = dict(ten="Mũi khoan", bong=[P((750, 1212), (945, 1140), (935, 1200), (765, 1268))], lan=(20, 20, 0),
               P=P((92, 1235), (105, 1195), (140, 1155), (155, 1125), (185, 1080), (235, 1020), (245, 985), (275, 945), (330, 880), (365, 850), (380, 815), (430, 765), (512, 690), (530, 640), (590, 575), (670, 515), (710, 500), (760, 498), (820, 510), (880, 545), (940, 610), (985, 690), (1020, 780), (1037, 880), (1035, 970), (1018, 1060), (985, 1110), (950, 1145), (900, 1165), (800, 1210), (700, 1220), (600, 1237), (520, 1240), (420, 1260), (360, 1262), (250, 1268), (195, 1270), (130, 1275), (100, 1260)))
    co_ = dict(ten="Vòng cổ", con=oc(t, (917, 518, 26), (1086, 975, 24)),
               P=P((680, 505), (700, 480), (740, 447), (780, 432), (820, 430), (865, 442), (925, 480), (985, 535), (1045, 615), (1090, 700), (1120, 795), (1130, 890), (1125, 970), (1112, 1024), (1098, 1068), (1074, 1102), (1040, 1120), (1000, 1137), (960, 1150), (900, 1110), (800, 950), (700, 750), (665, 600)))
    return dict(bo=[mui, co_, *chung], ten="Mining Drill", file="mining_drill", u=.45, nam=(.73, .71), nang="Nâng cấp đổi: Mũi khoan. Thân và tay cầm dùng chung với TOL-605, TOL-606",
                doi={"Mũi khoan": (-110, 30), "Vòng cổ": (-60, 10), **doi}, mau=[("Tay xách", "#D98A3A"), ("Tay cầm", "#D98A3A"), ("Tay đỡ trước", "#D98A3A"), ("Mũi khoan", "#8A5A48"), ("Thân", "#C9D6B8")])


MON = {"TOL-601": tether, "TOL-604": drill}
F = lambda n, b=False: ImageFont.truetype("segoeuib.ttf" if b else "segoeui.ttf", n)


def tren_nen(im, mau="#5C5878"):
    o = Image.new("RGBA", im.size, mau)
    o.alpha_composite(im)
    return o


def cay(m, ds, goc, ma):
    kho = goc.width + 2 * LE
    g = Image.new("RGBA", (kho, kho))
    d = ImageDraw.Draw(g)
    mau = ", ".join(f"{p['ten'].lower()} #{''.join(f'{int(v):02X}' for v in dv.phang(p))}" for p in m["bo"])
    dong = [f"{ma}, {m['ten']}. Cạnh dài {str(m['u']).replace('.', ',')} u. Dấu cộng đỏ là chỗ nắm, cũng là điểm đặt. Icon 128 px và hình cầm tay xuất từ file này.", m["nang"] + ". Đổi màu: đổ xô vào lớp Màu phẳng của nhóm."]
    tu, dai = ("Màu: " + mau).split(" "), ""
    for w in tu:
        if d.textlength(dai + w, font=F(20)) > kho - 40:
            dong.append(dai)
            dai = ""
        dai += w + " "
    for i, t in enumerate([*dong, dai]):
        d.text((16, 10 + i * 27), t, font=F(20), fill="#C8506E")
    x, y = (LE + v * goc.width for v in m["nam"])
    d.line((x - 18, y, x + 18, y), fill="#E0483C", width=4)
    d.line((x, y - 18, x, y + 18), fill="#E0483C", width=4)
    return [dict(ten="Ghi chú", hien=False, anh=g), *[dv.nhom(p, LE) for p in m["bo"]], dict(ten="Hình gốc", hien=False, khoa=True, anh=goc, x=LE, y=LE)], (kho, kho)


def xuat(im, m, ma):
    """Hai hình đúng tên, cỡ và cách đặt của 17-demo-web/nhom_b.py. im: khung 1024 đã gộp."""
    PX, le = 216, 4
    b = Image.open(GOC / f"gp_{m['file']}.png").getbbox(alpha_only=True)
    k = m["u"] * PX / max(b[2] - b[0], b[3] - b[1])
    tx = m["nam"][0] * im.width
    c = 4 * int(np.ceil((2 * max(tx - b[0], b[2] - tx) * k + 2 * le + 2) / 4)), 4 * int(np.ceil(((b[3] - b[1]) * k + 2 * le + 2) / 4))
    h = im.crop(b).resize((round((b[2] - b[0]) * k), round((b[3] - b[1]) * k)), Image.LANCZOS)
    o = Image.new("RGBA", c)
    o.paste(h, (round(c[0] / 2 - (tx - b[0]) * k), (c[1] - h.height) // 2))
    i = Image.new("RGBA", (128, 128))
    h = ImageOps.contain(im.crop(b), (116, 116), Image.LANCZOS)
    i.paste(h, ((128 - h.width) // 2, (128 - h.height) // 2))
    ra = []
    (T / "xuat").mkdir(exist_ok=True)
    for ten, x in ((ma, o), (f"{ma}_icon", i)):
        cu = Image.open(DEMO / f"{ten}.webp").convert("RGBA")
        assert cu.size == x.size, (ten, cu.size, x.size)
        x.save(T / "xuat" / f"{ten}.png", optimize=True)
        ra.append((cu, x, fv.lech(cu, x).mean()))
    return ra


def lam(ma):
    m = MON[ma]()
    goc = Image.open(GOC / f"gp_{m['file']}.png").convert("RGBA")
    m["ds"], m["goc"] = dv.tach_vat(goc, m["bo"]), goc
    return m


def lam_file(ma):
    m = lam(ma)
    goc, cd = m["goc"], m["goc"].width
    c, kho = cay(m, m["ds"], goc, ma)
    ten = f"vat-pham/{ma}-{m['file'].replace('_', '-')}"
    f = fv.ghi(ten, kho, c)
    khung = Image.new("RGBA", kho)
    khung.paste(goc, (LE, LE))
    g = fv.kiem(ten, khung)
    # dời từng bộ phận rồi đối chiếu với hình bộ phận: chỗ nào phải đục mà lại trong là lỗ thủng
    ro = fv.thu(f, *[("doi", t, *d) for t, d in m["doi"].items()])
    a = np.asarray(ro)[..., 3]
    phai = np.zeros(a.shape, bool)
    for p in m["bo"]:
        dx, dy = m["doi"].get(p["ten"], (0, 0))
        phai[LE + dy:LE + dy + cd, LE + dx:LE + dx + cd] |= p["phu"] > .98
    m["thung"] = int((phai & (a < 250)).sum())
    diem = []
    for t, mau in m["mau"]:
        p = next(p for p in m["bo"] if p["ten"] == t)
        y, x = np.argwhere(nd.binary_erosion(p["phu"] > .99, iterations=8))[0]
        diem.append(("mau", f"{t}/Màu phẳng", (int(x) + LE, int(y) + LE), mau))
    m["hinh"] = [goc, g.crop((LE, LE, LE + cd, LE + cd)), ro, fv.thu(f, *diem).crop((LE, LE, LE + cd, LE + cd))]
    m["lech"] = fv.lech(g, khung).mean()
    m["xuat"] = xuat(m["hinh"][1], m, ma)
    print(ma, "bộ phận", len(m["ds"]), "| lệch TB", round(m["lech"], 2), "| thủng", m["thung"], "px | xuất lệch TB", [round(v[2], 2) for v in m["xuat"]])
    return m


def to_soi(ds):
    o = Image.new("RGBA", (1920, 60 + 560 * len(ds)), "#5C5878")
    d = ImageDraw.Draw(o)
    d.text((24, 12), "ART-67: dụng cụ, file vẽ nhiều lớp", font=F(26, True), fill="#F3EFE6")
    d.text((1896, 20), "Ảnh AI, concept, tách lớp và vẽ bù bằng code, chưa duyệt", font=F(16), fill="#D8D4E4", anchor="ra")
    for i, (ma, m) in enumerate(ds.items()):
        y = 60 + i * 560
        d.text((24, y), f"{ma} {m['ten']}: {len(m['ds'])} bộ phận, lệch {m['lech']:.2f} mức, thủng {m['thung']} px. {m['nang']}", font=F(18, True), fill="#F3EFE6")
        for j, (t, im) in enumerate(zip(("Hình đang dùng", "Gộp từ file", "Dời từng bộ phận", "Đổ màu khác"), m["hinh"])):
            k = 380 / im.width if j != 2 else 560 / im.width
            h = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
            x = (16, 406, 806, 1376)[j]
            o.alpha_composite(h, (x, y + 30 + (0 if j == 2 else 60)))
            d.text((x + 8, y + 30), t, font=F(15), fill="#D8D4E4")
        x = 1770
        for n, (cu, moi, _) in enumerate(m["xuat"]):
            for q, im in enumerate((cu, moi)):
                b = moi.getbbox(alpha_only=True)
                o.alpha_composite(im.crop(b), (x, y + 60 + n * 240 + q * 115))
        d.text((x, y + 30), "Trên cũ, dưới mới", font=F(15), fill="#D8D4E4")
    o.convert("RGB").save(T / "dung-cu-soi.png", optimize=True)


def thu_code(ma, D):
    """Soi gần khi đang khoanh: gộp bằng code cạnh gốc, bản đồ lệch, các bộ phận rời."""
    m = lam(ma)
    c, kho = cay(m, m["ds"], m["goc"], ma)
    g = fv.ghep([dict(q, hoa_tron="Normal") if "con" in q else q for q in phang_nhom(c[1:-1])], kho).crop((LE, LE, LE + 1024, LE + 1024))
    e = fv.lech(g, m["goc"])
    print(ma, "lệch TB", round(e.mean(), 2), "quá 40:", f"{(e > 40).mean():.2%}")
    b = m["goc"].getbbox()
    a, z = tren_nen(g).crop(b), tren_nen(m["goc"]).crop(b)
    o = Image.new("RGB", (b[2] - b[0], (b[3] - b[1]) * 2))
    o.paste(a, (0, 0))
    o.paste(Image.fromarray(np.clip(e * 3, 0, 255).astype("uint8")).crop(b), (0, a.height))
    o = o.resize((o.width * 2, o.height * 2), Image.LANCZOS)
    o.save(Path(D) / f"{ma}-gop.png")
    ds = m["ds"]
    r = Image.new("RGBA", (1900, 1900), "#C94F6D")
    x = y = cao = 0
    for p in sorted(ds, key=lambda p: -(p["phu"] > 0).any(1).sum()):
        im = fv.ghep([l for l in dv.nhom({k: v for k, v in p.items() if k != "con"}, 0)["con"] if l["ten"] != "Bóng đổ"], (1024, 1024))
        im = im.crop(im.getbbox(alpha_only=True))
        if x + im.width > 1900:
            x, y, cao = 0, y + cao + 10, 0
        if y + im.height > 1900:
            break
        r.alpha_composite(im, (x, y))
        x, cao = x + im.width + 10, max(cao, im.height)
    r.convert("RGB").save(Path(D) / f"{ma}-roi.png")


def phang_nhom(c):
    """Bỏ vỏ nhóm Pass Through vì ghep() coi mọi nhóm là nhóm kín."""
    for q in c:
        if "con" in q:
            yield from phang_nhom([l for l in q["con"] if "con" in l])
            le = [l for l in q["con"] if "con" not in l]
            yield dict(ten=q["ten"], con=[l for l in le if l["ten"] != "Bóng đổ"])
            yield from (l for l in le if l["ten"] == "Bóng đổ")
        else:
            yield q


if __name__ == "__main__":
    ma = [a for a in sys.argv[1:] if a in MON] or list(MON)
    if "--thu" in sys.argv:
        D = sys.argv[sys.argv.index("--thu") + 1] if sys.argv.index("--thu") + 1 < len(sys.argv) else tempfile.mkdtemp()
        for v in ma:
            thu_code(v, D)
    else:
        to_soi({v: lam_file(v) for v in ma})
