"""Tờ 05: Ember cuối chương 1, sửa từ ảnh bản 3 của tờ 04, cùng góc nhìn và mặt bằng.
python -X utf8 ghep_05.py khung -> khung/05-a.png (Xưởng), 05-b.png (Khoang neo, Liên lạc, Cảng), 05-c.png (ngủ đông) để đồ nét. python -X utf8 ghep_05.py dock -> khung/05-d.png (dock 2, dock 3).
python -X utf8 ghep_05.py -> 05-cat-mai-da-sua.png, in số đo lệch với bản 3"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from scipy.ndimage import gaussian_filter
import ghep_04_v3 as g4
C, K = g4.C, 1920 / 1672
VUNG = {**g4.VUNG, "c": (130, 216, 610, 486)}
GIU = {**g4.GIU, "c": [[(500, 60), (560, 40), (690, 40), (960, 220), (1050, 280), (1060, 640), (1010, 655), (960, 640), (815, 740), (810, 830), (700, 910), (500, 905), (410, 860), (160, 640), (140, 600), (140, 260), (260, 190), (480, 60)]]}
VA_DOCK = ([(1474, 582), (1652, 582), (1652, 776), (1474, 776)], [(1752, 462), (1890, 462), (1890, 640), (1752, 640)])      # vùng lấy từ ảnh đồ nét hai dock, px ảnh 1920
LOI_NEO = [(99, 575), (99, 717), (194, 652), (190, 603), (187, 515), (146, 552), (112, 534), (86, 552)]      # lối trung tâm sang Khoang neo, ảnh sinh dựng vách bịt nên lấy lại bản 2
PHAN1 = [(620, 297), (690, 338), (688, 468), (655, 490), (582, 460), (582, 320)]                           # khối thứ nhất trong năm khối động cơ, phóng 3 lần từ (220, 640) của ảnh 1920


PHAN2 = [(737, 380), (806, 420), (804, 550), (772, 567), (698, 535), (698, 402)]
CUA = ((640, 372, 46), (980, 690, 46), (1030, 566, 44), (850, 752, 42), (520, 520, 40), (935, 425, 40), (1000, 505, 40))      # miệng cửa phía trung tâm, ánh ấm từ phòng đang chạy hắt ra


def vung(o): return tuple(round(v * K) for v in o)


def sang_den(to):
    """Phần thứ nhất của KH13 sáng, bốn phần kia tắt."""
    ra = lambda q: [(220 + x / 3, 640 + y / 3) for x, y in q]; p = ra(PHAN1); x, y = np.mean(p, 0); truoc = to.copy()
    for r, mau, d in ((74, (255, 176, 84), 88), (36, (255, 206, 130), 80)): m = Image.new("L", to.size); ImageDraw.Draw(m).ellipse((x - r, y - r * .8 + 8, x + r, y + r * .8 + 8), fill=d); to.paste(mau, mask=m.filter(ImageFilter.GaussianBlur(r * .42)))
    m = Image.new("L", to.size); [ImageDraw.Draw(m).polygon(ra([(x + 112 * i, y + 78 * i) for x, y in PHAN2]), fill=255) for i in (0, 1)]; to.paste(truoc, mask=m.filter(ImageFilter.GaussianBlur(.7)))
    goc = g4.anh(); a = np.asarray(goc).astype(float); L = a.mean(2); den = np.stack([np.interp(L, (45, 80, 110, 160), q) for q in ((52, 244, 255, 255), (40, 164, 214, 244), (62, 66, 128, 214))], 2).astype("uint8")
    m = Image.new("L", (to.width * 4, to.height * 4)); ImageDraw.Draw(m).polygon([(4 * u, 4 * v) for u, v in p], fill=255); to.paste(Image.fromarray(den), mask=m.resize(to.size, Image.LANCZOS))


def dock(to, net):
    """Dock 2, dock 3 lấy đúng hình ở tờ 06, thu từ 108 về cỡ tờ này. Nền tờ 04 vẽ hai chỗ này bằng vòm."""
    s = Image.open(C / "gen/06-cang-a-1.png").convert("RGB").resize((1920, 1080), Image.LANCZOS); f = g4.UA * K / 108; s = s.resize((round(1920 * f), round(1080 * f)), Image.LANCZOS)
    san, troi = to.getpixel((1700, 600)), to.getpixel((1840, 566)); a = np.asarray(s).astype(float)
    for goc, moi in (((560, 300), san), ((672, 200), troi)): b = np.median(a[goc[1] - 6:goc[1] + 6, goc[0] - 6:goc[0] + 6], (0, 1)); w = np.clip(1.6 - np.abs(a - b).sum(2) / 40, 0, 1)[..., None]; a = a * (1 + w * (np.array(moi) / b - 1))      # sàn và trời về màu tờ này
    s = Image.fromarray(np.clip(a, 0, 255).astype("uint8")); d = ImageDraw.Draw(to)
    to.paste(to.crop((1508, 590, 1612, 626)), (1508, 625)); d.rectangle((1482, 707, 1642, 766), fill=troi)                       # xóa vòm và càng cũ của dock 3
    to.paste(to.crop((1721, 498, 1747, 632)), (1767, 498)); d.rectangle((1803, 503, 1880, 632), fill=troi); d.rectangle((1793, 503, 1803, 632), fill=troi)      # dock 2
    for (x0, y0), q, (u, v) in (((275, 288), [(33, 13), (191, 13), (191, 117), (33, 117)], (1450, 647)), ((584, 93), [(39, 15), (56, 15), (56, 48), (128, 48), (128, 170), (56, 170), (56, 180), (39, 180), (39, 165), (33, 165), (33, 42), (39, 42)], (1746, 453))):
        c = s.crop((x0, y0, x0 + 200, y0 + 180)); m = Image.new("L", c.size); ImageDraw.Draw(m).polygon(q, fill=255); to.paste(c, (u, v), m.filter(ImageFilter.GaussianBlur(.6)))

    if net: g = Image.open(C / "gen/05-d-1.png").convert("RGB").resize((480, 270), Image.LANCZOS); q0, q1 = (np.asarray(i).astype(float) for i in (g, to.crop((1420, 430, 1900, 700)))); mo = lambda v: gaussian_filter(v, (14, 14, 0)); g = Image.fromarray(np.clip(q0 + mo(q1) - mo(q0), 0, 255).astype("uint8")); m = Image.new("L", g.size); [ImageDraw.Draw(m).polygon([(x - 1420, y - 430) for x, y in q], fill=255) for q in VA_DOCK]; to.paste(g, (1420, 430), m.filter(ImageFilter.GaussianBlur(6)))      # tông màu theo nền, chỉ lấy nét


LONG = [(355, 392), (425, 350), (445, 362), (535, 435), (567, 480), (565, 500), (540, 495), (520, 520), (495, 525), (450, 495), (400, 465), (357, 420)]      # lòng buồng mở trên gen/05-c-1.png
NAP = [(280 + x / 2, 180 + y / 2) for x, y in ((28, 335), (55, 240), (140, 145), (250, 68), (350, 28), (425, 25), (470, 55), (478, 110), (440, 185), (380, 225), (358, 240), (335, 290), (320, 350), (290, 335), (165, 412), (155, 432), (132, 425), (130, 385), (85, 392), (42, 375))]      # nắp và hai thanh chống
KINH = [(106, 325), (132, 288), (340, 140), (380, 122), (430, 116), (500, 138), (516, 170), (512, 200), (490, 222), (275, 375), (235, 398), (200, 400), (155, 375), (112, 350)]                                                    # mặt kính trên hình buồng đã duyệt
HOI_SUC = ((-1.55, 8.95, 0), (-5.2, 8.85, 1))                                                             # buồng của Ingrid và Linh: tâm x, z, có lật gương
TUONG_TRUOC = [(100, 600), (130, 600), (300, 735), (345, 735), (396, 768), (384, 786), (590, 782), (650, 726), (692, 750), (692, 910), (290, 910), (30, 740), (30, 560)]      # vách thấp phía camera, phóng 3 lần từ (190, 250)


def che(co, *hinh):
    """Mặt nạ đa giác mép mịn."""
    m = Image.new("L", (co[0] * 4, co[1] * 4)); [ImageDraw.Draw(m).polygon([(4 * x, 4 * y) for x, y in q], fill=255) for q in hinh]; return m.resize(co, Image.LANCZOS)


def buong_mo():
    """Buồng mở không người, đèn kem: thân lấy hình buồng đã duyệt, lòng và nắp lấy từ buồng mở của tờ này. Trả hình RGBA ở 331 px mỗi u và tâm chân."""
    CAO = 260; h, n = g4.buong("linh", g4.PXU); q = Image.new("RGBA", (h.width + 160, h.height + CAO)); q.paste(h, (0, CAO)); a = np.asarray(q).astype(float); xanh = (a[..., 1] > a[..., 0] + 25) & (a[..., 3] > 0)
    L = a[..., 1] / 255; a[xanh, :3] = np.stack([L * 255, L * 226, L * 160], 2)[xanh]; q = Image.fromarray(a.astype("uint8"))
    tu = np.array([(352, 405), (430, 350), (495, 525), (567, 480)], float); toi = np.array([(512, 185), (400, 118), (235, 398), (125, 300)], float) + (0, CAO)
    A = np.linalg.lstsq(np.c_[toi, np.ones(4)], tu, rcond=None)[0].T; g = Image.open(C / "gen/05-c-1.png").convert("RGB"); w = g.transform(q.size, Image.AFFINE, tuple(A.ravel()), Image.BICUBIC)
    m = Image.new("L", q.size); ImageDraw.Draw(m).polygon([(x, y + CAO) for x, y in KINH], fill=255); q.paste(w, mask=m.filter(ImageFilter.GaussianBlur(2)))
    k = Image.new("L", g.size); ImageDraw.Draw(k).polygon(NAP, fill=255); q.paste(w, mask=k.transform(q.size, Image.AFFINE, tuple(A.ravel()), Image.BICUBIC)); return q, (n[0], n[1] + CAO)


def hoi_suc(to):
    san = [(405, 400), (484, 400), (482, 439), (473, 441), (444, 465), (430, 460), (396, 436)]; q = np.asarray(to.crop((434, 462, 446, 470))).mean((0, 1)) + np.random.default_rng(5).normal(0, 3, (1080, 1920, 1)); to.paste(Image.fromarray(np.clip(q * .97, 0, 255).astype("uint8")), mask=che(to.size, san).filter(ImageFilter.GaussianBlur(1.5)))      # xóa giường của tờ 04, chỗ này nằm trong bóng buồng
    nen = to.copy(); h, n = buong_mo(); f = 46 * K / g4.PXU; co = (round(h.width * f), round(h.height * f))
    for x, z, lat in HOI_SUC: b = (ImageOps.mirror(h) if lat else h).resize(co, Image.LANCZOS); u, v = (c * K for c in g4.P(x, z)); to.paste(b, (round(u - (h.width - n[0] if lat else n[0]) * f), round(v - n[1] * f)), b)
    to.paste(nen, mask=che(to.size, [(190 + x / 3, 250 + y / 3) for x, y in TUONG_TRUOC]))


def va_kh02(to):
    """Vách phải Cửa khí liền kín: lấy vách phải và trụ góc của Xưởng đã vá, cùng góc nhìn. Vòng cửa và Kho giữ nguyên."""
    nen = to.copy(); g = Image.open(C / "gen/05-a-1.png").convert("RGB"); f = 464 * K / 1672; dx, dy = 729.5, 98.7; doc = .70
    manh = g.crop((967, 90, 973, 520)); [g.paste(manh, (967 - 6 * i, round(90 - 6 * i * doc))) for i in range(1, 11)]; s = g.resize((round(1672 * f), round(941 * f)), Image.LANCZOS); m = Image.new("L", g.size)
    ImageDraw.Draw(m).polygon([(905, 105), (1043, 201), (1116, 243), (1165, 276), (1202, 312), (1204, 610), (1135, 600), (962, 480), (905, 440)], fill=255); m = m.resize(s.size, Image.LANCZOS)
    d = ImageDraw.Draw(to); d.polygon([(1037, 140), (1130, 140), (1130, 257), (1107, 257), (1104, 215), (1085, 200), (1040, 200)], fill=nen.getpixel((1135, 190)))      # xóa mảng vách vỡ và cọc nhô ra
    to.paste(s, (round(dx), round(dy)), m)
    vong = [(1000 + x / 5, 125 + (y - 925) / 5) for x, y in ((38, 1420), (45, 1340), (90, 1280), (150, 1260), (212, 1273), (272, 1318), (322, 1390), (347, 1470), (347, 1550), (332, 1612), (300, 1648), (258, 1650), (220, 1636), (208, 1612), (150, 1582), (90, 1525), (55, 1470))]
    to.paste(nen, mask=che(to.size, vong, [(1060, 299), (1092, 275), (1103, 259), (1109, 257), (1126, 266), (1130, 257), (1160, 257), (1160, 330), (1060, 330)], [(1005, 130), (1037, 130), (1043, 147), (1027, 158), (1022, 160), (1022, 200), (1005, 200)]))


def anh(net=True):
    to = g4.anh(); v2 = Image.open(C / "04-cat-v2-va.png").convert("RGB")
    for t, o in VUNG.items():
        if t == "c": continue      # lượt này vẽ hai giường, chỉ còn dùng để lấy lòng và nắp buồng mở
        g = Image.open(C / f"gen/05-{t}-1.png").convert("RGB")
        if t == "b": m = Image.new("L", g.size); ImageDraw.Draw(m).polygon(LOI_NEO, fill=255); g.paste(v2.crop(o).resize(g.size, Image.LANCZOS), mask=m.filter(ImageFilter.GaussianBlur(1.5)))
        x0, y0, x1, y1 = vung(o); g = g.resize((x1 - x0, y1 - y0), Image.LANCZOS); m = Image.new("L", (1672, 941))
        for q in GIU[t]: ImageDraw.Draw(m).polygon(q, fill=255)
        to.paste(g, (x0, y0), m.resize(g.size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2)))
    dock(to, net); m = Image.new("L", to.size); d = ImageDraw.Draw(m)
    for x, y, q in CUA: d.ellipse((x - q, y - q * .7, x + q, y + q * .7), fill=70)
    to.paste((255, 186, 104), mask=m.filter(ImageFilter.GaussianBlur(20))); g4.buong_tat(to, K); hoi_suc(to); va_kh02(to); sang_den(to); return to


def do(to):
    """Bốn phòng đã sửa và phòng ngủ đông không lệch bản 3, ngưỡng 0,3 u."""
    E = lambda i: (lambda a: np.minimum(np.hypot(np.gradient(a, axis=0), np.gradient(a, axis=1)), 25))(gaussian_filter(np.asarray(i.convert("L")).astype(float), 1.2)); a, b = E(g4.anh()), E(to)
    for n, (x0, y0, x1, y1) in {"Xưởng": (385, 105, 700, 390), "Khoang neo": (800, 690, 1115, 985), "Liên lạc": (1000, 600, 1310, 820), "Cảng": (1215, 390, 1810, 710), "Ngủ đông": (190, 250, 505, 560)}.items():
        w = a[y0:y1, x0:x1]; r = max((np.corrcoef(w.ravel(), b[y0 + j:y1 + j, x0 + i:x1 + i].ravel())[0, 1], i, j) for i in range(-14, 15) for j in range(-14, 15)); e = np.hypot(r[1], r[2]) / (g4.UA * K); print(f"{n}: lệch {e:.2f} u, độ khớp {r[0]:.2f}"); assert e <= .3, n


if __name__ == "__main__":
    if sys.argv[1:] == ["khung"]:
        im = g4.anh()
        for t, o in VUNG.items(): im.crop(vung(o)).resize((1672, 941), Image.LANCZOS).save(C / f"khung/05-{t}.png")
    elif sys.argv[1:] == ["dock"]: anh(False).crop((1420, 430, 1900, 700)).resize((1672, 941), Image.LANCZOS).save(C / "khung/05-d.png")
    else:
        to = anh(); do(to); g4.to_(to, "05-cat-mai-da-sua.png", "Ember cuối chương 1, cắt mái", ("Sửa từ tờ 04 bản 3, cùng góc nhìn và mặt bằng", "Viền cam: đang chạy. KH13 mới xong 1 trong 5 phần", "Ảnh AI, concept, GDM duyệt 2026-12-24"), ("KH01", "KH02", "KH03", "KH04", "KH05", "KH06", "KH07"), {"KH01": (-20, 104)})
