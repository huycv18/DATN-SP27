"""ART-83: Ingrid đứng trong trạm. Cắt lớp từ tranh duyệt, xoay ở khuỷu, xuất xuat/ingrid-tram.webp. Chạy: python -B -X utf8 cat_ingrid.py"""
from pathlib import Path

import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

H = Path(__file__).resolve().parent
sys.path.insert(0, str(H.parent / "20-vu-khi/bac-2"))
from icon_b2 import tach_nen  # noqa: E402

NGUON = H.parent / "16-concept-art-v2/nguoi/chinh"
NAVY = (30, 30, 66)
O, CX, CY, CAO = 288, 144, 270, 205


def tach(im, lo=()):
    """Tách nền giấy xám đi từ mép vào (áo trắng gần màu giấy nên không lọc theo màu cả hình). lo: điểm nằm trong lỗ kín."""
    a = np.asarray(im.convert("RGB")).astype(float)
    n = np.median(a[:3].reshape(-1, 3), 0)
    d = np.linalg.norm(a - n, axis=2)
    l, _ = nd.label(d < 26)
    vien = set(np.r_[l[0], l[-1], l[:, 0], l[:, -1]]) | {l[y, x] for x, y in lo}
    nen = np.isin(l, list(vien - {0}))
    gan = nd.binary_dilation(nen, iterations=2) & ~nen
    al = np.where(nen, 0, np.where(gan, np.clip(d / np.linalg.norm(np.array(NAVY) - n) / .8, 0, 1), 1))
    a[gan | nen] = NAVY  # mép là nét mực trộn giấy: trả lại màu mực
    return Image.fromarray(np.dstack([a, al * 255]).round().astype("uint8"))


def mat_na(size, diem):
    m = Image.new("L", (size[0] * 4, size[1] * 4))
    ImageDraw.Draw(m).polygon([(x * 4, y * 4) for x, y in diem], fill=255)
    return m.resize(size, Image.LANCZOS)


def lay(im, diem):
    """Lớp cắt theo đa giác, giữ nguyên chỗ."""
    b = np.array(im)
    b[..., 3] = b[..., 3] * (np.asarray(mat_na(im.size, diem)) / 255.0)
    return Image.fromarray(b)


def dat(im, goc, tu, den, ty=1.0, size=None, tyx=None):
    """Phóng ty (tyx riêng chiều ngang), xoay goc độ ngược kim đồng hồ quanh điểm tu, rồi đặt điểm đó vào den."""
    c, s = np.cos(np.radians(goc)), np.sin(np.radians(goc))
    tyx = tyx or ty
    dx, dy = den
    # nghịch: ảnh ra -> ảnh vào
    m = (c / tyx, -s / tyx, tu[0] - (c * dx - s * dy) / tyx, s / ty, c / ty, tu[1] - (s * dx + c * dy) / ty)
    return im.convert("RGBa").transform(size or im.size, Image.AFFINE, m, Image.BICUBIC).convert("RGBA")


def ve(size, *hinh):
    """Hình vẽ tay để vá: (kiểu, điểm, màu, nét), nét mượt nhờ vẽ gấp bốn."""
    im = Image.new("RGBA", (size[0] * 4, size[1] * 4), (*NAVY, 0))
    d = ImageDraw.Draw(im)
    for kieu, diem, mau, net in hinh:
        p = [(x * 4, y * 4) for x, y in diem]
        if kieu == "tron":
            d.ellipse([p[0], p[1]], fill=mau, outline=NAVY, width=round(net * 4))
        elif kieu == "dg":
            d.polygon(p, fill=mau)
        else:
            d.line(p, fill=mau, width=round(net * 4), joint="curve")
    return im.convert("RGBa").resize(size, Image.LANCZOS).convert("RGBA")


def cong(diem, n=12):
    """Đường cong mượt qua các điểm (Catmull-Rom)."""
    p = np.array([diem[0], *diem, diem[-1]], float)
    ra = []
    for a, b, c, d in zip(p, p[1:], p[2:], p[3:]):
        for t in np.linspace(0, 1, n):
            ra.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3)))
    return ra


def lon_nhat(im):
    """Giữ mảng lớn nhất: bỏ vạch kẻ của tờ xoay và số liệu quanh hình."""
    a = np.array(im)
    l, _ = nd.label(nd.binary_opening(a[..., 3] > 90, np.ones((3, 3))))
    to = np.bincount(l.ravel())
    to[0] = 0
    a[..., 3] = a[..., 3] * nd.binary_dilation(l == to.argmax(), iterations=2)
    return Image.fromarray(a)


KHO = (1000, 1000)  # khung dựng, 1 px bằng 1 px tranh duyệt, người cao khoảng 556
DAT = (300, 260)  # hình người đặt lệch vào khung


def nap(ten, hop, lo=()):
    return lon_nhat(tach(Image.open(NGUON / f"{ten}-ingrid-v6.png").crop(hop), lo))


def khung(im, cho=DAT):
    k = Image.new("RGBA", KHO)
    k.alpha_composite(im, cho)
    return k


def co_le():
    """Cờ lê tờ xoay, thu về 0,80 u khi người 0,95 u. Trả hình và điểm giữa đuôi."""
    w = nap("turnaround", (1690, 95, 1870, 746), [(94, 598)])
    b = w.getbbox(alpha_only=True)
    ty = CAO_GOC / .95 * .8 / (b[3] - b[1])
    return w, ty, ((b[0] + b[2]) / 2 + 3, b[3])


CAO_GOC = 556
GOC_CAN = 23.3  # cán trong tờ dáng nghiêng chừng này so với phương ngang


def nam_tay():
    """Bàn tay nắm cán ở tờ dáng, lật thành tay trái, dựng cho cán thẳng đứng, đầu cờ lê lên trên.
    Trả khung 200x200, cán đi qua (100, 100), và tâm cổ găng."""
    k = nap("dang", (105, 140, 590, 710), [(38, 239)])
    n = lambda x, y: (x / 8, 130 + y / 8)
    vien = [(526, 568), (530, 505), (575, 435), (635, 385), (705, 335), (790, 310), (860, 286), (930, 290), (990, 332), (1008, 398), (1042, 428),
            (1058, 480), (1042, 525), (1000, 522), (945, 565), (910, 620), (905, 680), (880, 750), (890, 850), (780, 864), (690, 845), (610, 798), (566, 742),
            (576, 690), (612, 645), (676, 606), (688, 578), (650, 527)]
    t = lay(k, [n(*p) for p in vien]).transpose(Image.FLIP_LEFT_RIGHT)
    lat = lambda x, y: (k.width - 1 - n(x, y)[0], n(x, y)[1])
    g = -(90 - GOC_CAN)
    t = dat(t, g, lat(780, 515), (100, 100), 1.2, (200, 200))
    t = dat(t, 0, (100, 100), (100, 100), 1.0, tyx=1.3)  # ngón dài thêm cho ôm hết cán
    cx, cy = np.subtract(lat(735, 815), lat(780, 515)) * 1.2
    c, s = np.cos(np.radians(g)), np.sin(np.radians(g))
    return t, ((c * cx + s * cy) * 1.3, -s * cx + c * cy)


def quay(v, goc):
    c, s = np.cos(np.radians(goc)), np.sin(np.radians(goc))
    return c * v[0] + s * v[1], -s * v[0] + c * v[1]


def truoc():
    """3/4 trước: (thân không có cẳng tay, cẳng tay, tay áo che khuỷu, khuỷu, cổ tay, góc cẳng tay lúc buông)."""
    m = khung(nap("turnaround", (570, 172, 900, 746)))
    z = lambda *p: [(DAT[0] + 170 + x / 5, DAT[1] + 108 + y / 5) for x, y in p]
    canh = lay(m, z((345, 640), (348, 760), (358, 860), (378, 960), (382, 1075), (572, 1075), (590, 1030), (622, 930), (668, 840), (680, 720), (675, 640), (600, 560), (480, 560), (380, 620)))
    ao = lay(m, z((160, 0), (400, 0), (760, 200), (760, 560), (700, 660), (668, 662), (640, 600), (590, 566), (530, 558), (460, 572), (400, 610), (374, 645), (366, 700), (320, 680), (270, 600), (262, 480), (160, 480)))
    # chỗ cẳng tay và bàn tay từng che
    b = np.array(m)
    b[..., 3] = b[..., 3] * (1 - np.asarray(mat_na(KHO, z((345, 640), (340, 760), (352, 860), (368, 940), (372, 1050), (340, 1100), (310, 1300), (330, 1345), (360, 1340), (355, 1430), (420, 1475), (506, 1478), (580, 1420), (592, 1330), (600, 1090), (645, 960), (690, 720), (700, 640), (540, 540), (400, 600)))) / 255.0)
    than = Image.fromarray(b)
    suon = cong(z((640, 600), (652, 760), (640, 900), (612, 1040), (604, 1180), (578, 1320), (518, 1410), (478, 1482)))
    va = ve(KHO, ("dg", suon + z((420, 1500), (300, 1420), (300, 800), (300, 600)), (176, 167, 190, 255), 0),
            ("dg", z((330, 860), (300, 600), (300, 1100), (430, 1060), (420, 985), (365, 905)), (58, 84, 148, 255), 0),
            ("net", cong(z((318, 850), (365, 905), (415, 980), (440, 1050))), NAVY, 2),
            ("dg", z((330, 1050), (614, 1012), (604, 1215), (330, 1240)), (82, 74, 98, 255), 0),
            ("net", z((330, 1050), (614, 1012)), NAVY, 2), ("net", z((330, 1240), (604, 1215)), NAVY, 2),
            ("net", suon, NAVY, 2.6))
    ngh = nap("turnaround", (950, 172, 1240, 746))
    tui = lay(ngh, [(p[0] / 1900 * 1920 - 950, p[1] / 1900 * 1920 - 172) for p in ((1102, 524), (1108, 494), (1117, 491), (1123, 512), (1130, 512), (1133, 492), (1141, 494), (1144, 524), (1143, 572), (1104, 572))])
    nen = Image.new("RGBA", KHO)
    nen.alpha_composite(va)
    nen.alpha_composite(than)
    # đường sườn nằm trước cuộn dây
    nen.alpha_composite(ve(KHO, ("net", cong(z((612, 1040), (604, 1180), (578, 1320), (518, 1410), (478, 1482))), NAVY, 2.6)))
    nen.alpha_composite(khung(tui, (DAT[0] + 950 - 570 - 327, DAT[1] - 6)))
    return nen, canh, ao, z((530, 690))[0], z((484, 1075))[0], (252, 184, 142, 255), 30


def ghep(nguoi, theta, nghieng, truot):
    """Một khung thân trên phần tay: cẳng tay chỉ hướng theta, cờ lê nghiêng, truot là quãng từ đuôi tới chỗ nắm."""
    _, canh, ao, khuyu, co, da, r = nguoi
    goc0 = np.degrees(np.arctan2(khuyu[1] - co[1], co[0] - khuyu[0]))
    dai = np.hypot(co[0] - khuyu[0], co[1] - khuyu[1])
    c = (khuyu[0] + dai * np.cos(np.radians(theta)), khuyu[1] - dai * np.sin(np.radians(theta)))
    t, cg = nam_tay()
    d = quay(cg, nghieng)
    g = (c[0] - d[0] - 15 * np.cos(np.radians(theta)), c[1] - d[1] + 15 * np.sin(np.radians(theta)))  # cổ tay chui vào cổ găng
    w, ty, duoi = co_le()
    tam = dat(w, nghieng, (duoi[0], duoi[1] - truot / ty), g, ty, KHO)
    kt = ve(KHO, ("tron", [(khuyu[0] - r, khuyu[1] - r), (khuyu[0] + r, khuyu[1] + r)], da, 2.2))
    tam.alpha_composite(kt)
    tam.alpha_composite(dat(canh, theta - goc0, khuyu, khuyu))
    tam.alpha_composite(dat(t, nghieng, (100, 100), g, 1.0, KHO))
    tam.alpha_composite(ao)
    return tam


def sau():
    """3/4 sau: hình GPT, dựng trong khung lật ngang để dùng chung ghep(), xuất thì lật lại."""
    im = Image.open(H / "ingrid-gpt-1.png").convert("RGB")
    k0 = im.width / 1050  # toạ độ dưới đây đo trên bản rộng 1050
    d = ImageDraw.Draw(im)
    d.ellipse([v * k0 for v in (457, 221, 474, 253)], fill=im.getpixel((round(455 * k0), round(212 * k0))))  # bỏ hoa tai GPT tự thêm
    im = tach_nen(im, (0, 200, 60))
    a = np.asarray(im).astype(float)
    a[..., :3] *= (1, 1.02, 1.055)  # GPT trả giấy hơi vàng, kéo áo và da về màu tranh duyệt
    lam = np.clip((a[..., 2] - a[..., 0] - 30) / 40, 0, 1)[..., None]
    a[..., :3] = a[..., :3] * (1 - .16 * lam) + a[..., :3].mean(2, keepdims=True) * .16 * lam  # tạp dề bớt gắt
    im = Image.fromarray(a.clip(0, 255).round().astype("uint8"))
    k = CAO_GOC / 1350
    im = im.convert("RGBa").resize((round(1050 * k), round(1400 * k)), Image.LANCZOS).convert("RGBA").transpose(Image.FLIP_LEFT_RIGHT)
    m = khung(im)
    z = lambda *p: [(DAT[0] + (1050 - x) * k, DAT[1] + y * k) for x, y in p]
    canh = lay(m, z((226, 575), (204, 640), (188, 700), (178, 774), (262, 792), (295, 752), (344, 692), (388, 630), (375, 590), (300, 550)))
    ao = lay(m, z((262, 440), (246, 490), (240, 508), (218, 545), (222, 586), (238, 588), (262, 570), (300, 560), (340, 568), (368, 588), (383, 612), (384, 640), (412, 634), (440, 602),
                  (450, 560), (474, 510), (476, 470), (420, 420), (430, 370), (410, 340), (290, 335)))
    b = np.array(m)
    b[..., 3] = b[..., 3] * (1 - np.asarray(mat_na(KHO, z((216, 590), (196, 650), (176, 740), (160, 772), (134, 870), (134, 905), (155, 958), (228, 970), (244, 920), (268, 800), (352, 700), (394, 640), (385, 550), (240, 550)))) / 255.0)
    bung = cong(z((190, 560), (150, 660), (142, 745), (148, 800), (156, 860), (170, 930), (191, 1012)))
    vat = cong(z((225, 560), (236, 640), (262, 700), (306, 738), (350, 752)))
    nen = ve(KHO, ("dg", bung + z((300, 1015), (400, 760), (400, 550)), (92, 131, 172, 255), 0),
             ("dg", vat + z((420, 740), (420, 540)), (176, 167, 190, 255), 0), ("net", vat, NAVY, 2),
             ("dg", z((152, 806), (300, 806), (300, 884), (160, 872)), (82, 74, 98, 255), 0),
             ("net", z((150, 806), (300, 806)), NAVY, 2), ("net", z((158, 872), (300, 884)), NAVY, 2), ("net", bung, NAVY, 2.6))
    nen.alpha_composite(Image.fromarray(b))
    return nen, canh, ao, z((300, 612))[0], z((220, 782))[0], (240, 176, 136, 255), 28


# hướng -> (hàm, toạ độ x giữa hai chân, hàng cắt thắt lưng trong khung dựng, lật khi xuất)
HUONG = [(truoc, DAT[0] + 154, DAT[1] + 334, False), (sau, DAT[0] + (1050 - 476) * CAO_GOC / 1350, DAT[1] + 845 * CAO_GOC / 1350, True)]
# nghỉ, rồi ba khung nhấc: (góc cẳng tay, độ nghiêng cờ lê)
KHUNG = [(-24, -9), (-20, -4), (4, -2), (28, 0)]


def cat():
    ra = Image.new("RGBA", (O * 5, O * len(HUONG)))
    for h, (ham, cx, cat_y, lat) in enumerate(HUONG):
        ng = ham()
        nguyen = ng[0].copy()
        nguyen.alpha_composite(ng[2])
        co = np.nonzero((np.asarray(lon_nhat(nguyen))[..., 3] > 128).any(1))[0]
        y0, y1 = co.min(), co.max() + 1
        s = (CAO + .6) / (y1 - y0)
        hop = (cx - CX / s, y1 - (CY + .4) / s, cx + (O - CX) / s, y1 + (O - CY - .4) / s)
        thu = lambda im: im.convert("RGBa").resize((O, O), Image.LANCZOS, hop).convert("RGBA")
        hang = round((cat_y - hop[1]) * s)
        # quãng đuôi tới chỗ nắm: chọn sao cho lúc nghỉ đuôi chạm sàn, lún 2 px để thở lên không hở
        truot = 300
        for _ in range(3):
            day = np.nonzero(np.asarray(thu(ghep(ng, *KHUNG[0], truot)))[..., 3].max(1) > 128)[0].max()
            truot += (CY + 2 - day) / s
        than = np.asarray(thu(nguyen)).copy()
        duoi, tren = than.copy(), than.copy()
        duoi[:hang - 9] = 0  # lấn lên trên đường cắt 9 px
        tren[hang:] = 0
        for i, o in enumerate([duoi] + [np.asarray(Image.alpha_composite(Image.fromarray(tren), thu(ghep(ng, *k, truot)))) for k in KHUNG]):
            o = Image.fromarray(o)
            ra.paste(o.transpose(Image.FLIP_LEFT_RIGHT) if lat else o, (i * O, h * O))
    (H / "xuat").mkdir(exist_ok=True)
    ra.save(H / "xuat/ingrid-tram.webp", quality=92, alpha_quality=100, method=6)
    return ra


def so():
    """so-ingrid.png: tờ xoay duyệt cạnh hình cắt, cùng chiều cao, rồi ba khung nhấc của hai hướng."""
    t = Image.open(NGUON / "turnaround-ingrid-v6.png").convert("RGB")
    s = Image.open(H / "xuat/ingrid-tram.webp").convert("RGBA")
    ty = 2 * CAO / CAO_GOC
    w = Image.new("RGBA", (2340, 990), (230, 230, 230, 255))
    w.paste((93, 86, 118), (0, 490, 2340, 990))
    x = 20
    for a, b in ((570, 900), (950, 1240), (1240, 1665)):
        c = t.crop((a, 172, b, 746)).resize((round((b - a) * ty), round(574 * ty)), Image.LANCZOS)
        w.paste(c, (x, 460 - round((739 - 172) * ty)))
        x += c.width + 10
    for i in range(6):
        h, k = i // 3, i % 3 + 2
        for j in (0, k):
            w.alpha_composite(s.crop((j * O, h * O, (j + 1) * O, (h + 1) * O)).resize((O * 2, O * 2), Image.LANCZOS).crop((160, 90, 550, 576) if h == 0 else (26, 90, 416, 576)), (i * 390, 500))
    for h, cho in ((0, 850), (1, 1430)):
        for j in (0, 1):
            w.alpha_composite(s.crop((j * O, h * O, (j + 1) * O, (h + 1) * O)).resize((O * 2, O * 2), Image.LANCZOS), (cho, 0), (0, 80))
    w.convert("RGB").save(H / "so-ingrid.png")


if __name__ == "__main__":
    cat()
    so()
