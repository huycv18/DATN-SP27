"""Ghép C1 bản 2, C3 bản 2 và tờ ba khu, 1920x1080, cần Pillow, numpy, scipy.
python -X utf8 ghep_c1_v2.py gen/ten-c1.png gen/ten-c3.png  ->  c1-cua-khi-v2.png, c3-ngu-dong-v2.png, cinder-ba-khu-v2.png"""
import sys
import numpy as np
from scipy.ndimage import binary_dilation, gaussian_filter
from PIL import Image, ImageChops, ImageDraw, ImageFilter
import khung_c1_v2 as k1                      # đặt tỉ lệ 76 px mỗi u cho ch()
from khung_c6_v2 import C, ch
from ghep_c6_v2 import HO, MO, NAVY, TRANG, bong_den, dau, font, nen_phong, nhan

ch6 = lambda x, y, z=0: (960 + (x - y - 2) * .7071 * 60, 1012 - (x + y) * 30 - z * .7071 * 60)      # phòng 16 x 12 u, 60 px mỗi u
LAM, DUYET = (95, 224, 225), "Ảnh AI, concept, GDM duyệt 2026-12-24"


def vat(ten, rong=None, cao=None):
    im = Image.open(C.parent / f"icon-vat-pham/{ten}.png").convert("RGBA"); im.putalpha(im.getchannel("A").point(lambda v: 0 if v < 140 else v))
    im = im.crop(im.getchannel("A").getbbox()); s = cao / im.height if cao else rong / im.width
    return im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)


def quang(to, x, y, rx, ry, mau, dam, mo):
    q = Image.new("L", to.size); ImageDraw.Draw(q).ellipse((x - rx, y - ry, x + rx, y + ry), fill=dam); to.paste(mau, mask=q.filter(ImageFilter.GaussianBlur(mo)))


def bot_vang(im):
    """Kéo mép tường sáng của C1 về màu mép tường C6. Hệ số đo từ hai ảnh sinh: (227, 195, 178) về (221, 194, 187)."""
    m = im.convert("L").point(lambda v: max(0, min(255, (v - 150) * 8)))
    im.paste(Image.merge("RGB", [k.point(lambda v, h=h: round(v * h)) for k, h in zip(im.split(), (.975, .995, 1.05))]), mask=m); return im


def nen_c1(anh):
    """Phòng C1 có Beacon B1 cao 1,5 u ở (4, 4)."""
    to = bot_vang(Image.open(anh).convert("RGB").resize((1920, 1080), Image.LANCZOS)); x, y = map(round, ch(*k1.BEACON)); b = vat("gp_recall_beacon", cao=round(1.5 * k1.U1))
    quang(to, x, y, 105, 62, (60, 215, 215), 90, 36); quang(to, x, y - 88, 48, 42, (90, 235, 235), 120, 20); quang(to, x + 3, y + 3, 46, 17, (18, 16, 40), 150, 5)
    to.paste(b, (x - b.width // 2, y + 14 - b.height), b); return to


def c1(anh):
    to = nen_c1(anh); ng = bong_den(to, *ch(6.4, 2.2), k1.U1); d = ImageDraw.Draw(to)
    dau(d, "C1. Cửa khí hỏng, bản 2", "Phòng 8 x 12 u, hẹp bằng nửa C6. Lối vào và lối ra ra The Wake")
    nhan(d, 60, 250, "Tủ đồ phi hành", "Trống, sát tường bắc", [ch(2.2, 11.1, 1.2)])
    nhan(d, 60, 560, "Cửa khí hỏng", "Lối ra The Wake, khung gãy", [ch(-.8, 8.35, 1.2)])
    nhan(d, 60, 860, "Cánh cửa bung", "Trôi ngoài vỏ trạm", [ch(-3.3, 6, .5)])
    nhan(d, 1480, 190, "Lối sang hành lang C2", "Khung cửa còn nguyên, rộng 4 u", [ch(7.75, 5.4, 1.2)])
    nhan(d, 1560, 920, "Recall Beacon B1", "Đứng cố định ở (4, 4)", [ch(4, 4, 1.6)], LAM)
    nhan(d, 1560, 780, "Bóng đen cao 1 u", "Để so cỡ, Việt cao 1,0 u", [ng])
    to.save(C / "c1-cua-khi-v2.png")


# hai buồng trên gen/c3-v2-a-1.png, tọa độ phóng 4 lần từ (940, 440): viền buồng, vùng bóng đổ, tâm đúng trên sàn
BUONG = (([(245, 1085), (250, 1062), (278, 1040), (274, 985), (283, 940), (313, 893), (363, 838), (413, 788), (438, 748), (488, 698), (528, 673), (558, 646), (600, 626), (650, 613), (700, 618), (747, 643), (767, 678), (792, 713), (796, 760), (787, 830), (767, 880), (742, 925), (740, 965), (715, 978), (685, 972), (675, 945), (640, 985), (590, 1030), (550, 1068), (550, 1140), (517, 1194), (470, 1182), (458, 1152), (390, 1154), (330, 1137), (295, 1107), (270, 1114)],
          [(640, 540), (780, 590), (800, 820), (900, 850), (945, 920), (900, 990), (700, 1130), (600, 1190), (500, 1215), (380, 1185), (280, 1130)], (8, 3)),
         ([(985, 630), (990, 600), (1020, 575), (1012, 520), (1018, 480), (1043, 428), (1088, 378), (1133, 338), (1163, 298), (1213, 253), (1260, 213), (1290, 188), (1340, 176), (1380, 170), (1440, 183), (1470, 213), (1507, 258), (1515, 300), (1507, 360), (1482, 420), (1457, 460), (1452, 500), (1430, 529), (1400, 517), (1390, 500), (1350, 540), (1300, 590), (1282, 635), (1290, 690), (1260, 727), (1218, 714), (1205, 687), (1150, 690), (1085, 677), (1045, 650), (1015, 652)],
          [(1510, 360), (1610, 385), (1665, 440), (1640, 500), (1500, 620), (1370, 710), (1280, 742), (1180, 735), (1060, 690)], (12, 3)))


# hòm SLV-111, phóng 8 lần từ (760, 270): viền hòm, vùng bóng đổ. Ảnh vẽ dài 1,3 u ở sát tường bắc
HOM = ([(735, 206), (995, 370), (993, 642), (553, 941), (298, 777), (296, 490)], [(985, 460), (1150, 545), (1285, 620), (1265, 670), (870, 925), (560, 955)])


def xoa(a, hinh, ii, jj):
    """Trả lại nền dưới các đa giác: chép nền trống cách đó (ii, jj) px cho khớp đường ghép, bù màu theo mép vùng xóa."""
    m = Image.new("L", (1920, 1080)); d = ImageDraw.Draw(m)
    for p in hinh: d.polygon(p, fill=255)
    m = binary_dilation(np.asarray(m) > 0, iterations=5); vanh = binary_dilation(m, iterations=14) & ~m; mo = gaussian_filter(a.mean(2), 1)
    _, dx, dy = min((np.abs((lech := np.roll(mo, (j, i), (0, 1))[vanh] - mo[vanh]) - lech.mean()).mean(), i, j) for i in ii for j in jj)
    c = np.roll(a, (dy, dx), (0, 1)); w = gaussian_filter((~m).astype(float), 14) + 1e-6
    bu = np.stack([gaussian_filter((a[..., k] - c[..., k]) * ~m, 14) / w for k in range(3)], 2); f = gaussian_filter(m.astype(float), 1.2)[..., None]
    return a * (1 - f) + (c + bu) * f


def sua_do(to, hom_nau=True):
    """Ảnh phòng vẽ buồng dài khoảng 2,5 u và lệch hướng, hòm to và sai chỗ. Xóa cả ba, dán lại đúng cỡ và đúng tọa độ."""
    goc = to.copy(); a = np.asarray(to).astype(float); vh, bh = ([(760 + x / 8, 270 + y / 8) for x, y in p] for p in HOM)
    for vien, bong, _ in BUONG: a = xoa(a, [[(940 + x / 4, 440 + y / 4) for x, y in p] for p in (vien, bong)], range(190, 227), range(130, 165))
    a = xoa(a, [vh, bh], range(78, 92), range(-67, -53)); to.paste(Image.fromarray(a.clip(0, 255).astype("uint8")))
    if hom_nau:
        # hòm dài 1 u ở (14, 9,5) theo map.md 6.5, bóng đổ cùng hướng với đồ khác
        t = 1 / 1.3; (u, v), o = ch6(14, 9.5), (785, 285, 895, 400); dat = lambda p: [(u + (x - 840.8) * t, v + (y - 358.4) * t) for x, y in p]
        q = Image.new("L", (3840, 2160)); ImageDraw.Draw(q).polygon([(2 * x, 2 * y) for x, y in dat([vh[1], *bh[1:3], *bh[4:], vh[3]])], fill=255)
        to.paste(Image.merge("RGB", [k.point(lambda v, h=h: round(v * h)) for k, h in zip(to.split(), (.62, .65, .8))]), mask=q.resize(to.size, Image.LANCZOS))
        m = Image.new("L", (7680, 4320)); ImageDraw.Draw(m).polygon([(4 * x, 4 * y) for x, y in vh], fill=255); m = m.resize(to.size, Image.LANCZOS)
        w = (round(110 * t), round(115 * t)); q = tuple(round(k) for k in dat([o[:2]])[0]); to.paste(goc.crop(o).resize(w, Image.LANCZOS), q, m.crop(o).resize(w, Image.LANCZOS))
    rieng = Image.open(C / "gen/c3-buong-v2-a-1.png").convert("RGB").resize((1920, 1080), Image.LANCZOS); t = 60 / 380
    nen = rieng.copy(); ImageDraw.floodfill(nen, (5, 5), (255, 0, 255), thresh=42); ImageDraw.floodfill(nen, (960, 540), (255, 0, 255), thresh=42)
    m = np.any(np.asarray(nen) != (255, 0, 255), 2); m = Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.MedianFilter(5))
    quang(to, *ch6(7.9, 3), 110, 66, (92, 190, 200), 80, 28)
    for (_, _, (x, y)), cx in zip(BUONG, (480, 1440)):      # tâm chân buồng trên ảnh vẽ riêng là (cx, 620), bóng đổ đi kèm
        o = (cx - 420, 160, cx + 440, 900); w = (round(860 * t), round(740 * t)); u, v = ch6(x, y); q = (round(u - 420 * t), round(v - 460 * t))
        to.paste(rieng.crop(o).resize(w, Image.LANCZOS), q, m.crop(o).resize(w, Image.LANCZOS))
    u, v = ch6(8.8, 3, 1.05); d = ImageDraw.Draw(to)
    for k in (-1, 0, 1): d.line((u + k * 7, v - 4 + abs(k) * 2, u + k * 12, v - 13 + abs(k) * 4), fill=(110, 232, 225), width=3)


def bo_sao(to, *vung):
    """Xóa sao nền trong vùng có chữ, giữ hạt giấy."""
    for o in vung: p = to.crop(o); m = p.filter(ImageFilter.MedianFilter(15)); to.paste(ImageChops.darker(p, m.point(lambda v: v + 10)), o)


def khe_ho(to):
    """Ánh lọt khe nứt C4 từ xanh ngọc sang hổ phách, cùng màu đèn buồng Linh ở C5."""
    o = (1215, 215, 1305, 385); a = np.asarray(to.crop(o)).astype(float); r, g, b = np.moveaxis(a, 2, 0); s = np.maximum(g, b); t = np.clip((np.minimum(g, b) - r + 14) / 22, 0, 1)
    t = gaussian_filter(t, 1) * (gaussian_filter((t > .5).astype(float), 8) > .03); a += (np.stack([np.minimum(255, s * 1.12), s * .8, s * .42], 2) - a) * t[..., None]; to.paste(Image.fromarray(a.clip(0, 255).astype("uint8")), o[:2])


def nen_c3(anh, ban=2):
    """Phòng C3 có sổ STY-101 trên bệ máy ở (4, 8), quầng xanh ngọc quanh buồng Ingrid."""
    to = Image.open(anh).convert("RGB").resize((1920, 1080), Image.LANCZOS); sua_do(to, ban == 2); x, y = map(round, ch6(4, 7.8, .85)); so = vat("gp_sty101_nhat_ky", rong=32)
    to.paste(so, (x - so.width // 2, y - so.height // 2), so)
    if ban == 3: khe_ho(to)
    if ban == 3:                                                                  # hòm trắng xanh của bộ vật phẩm GDM duyệt, dài 1,1 u
        h = vat("ic_slv111_hom_seed", rong=66); u, v = ch6(14, 9.5); quang(to, u, v, 36, 25, (18, 16, 40), 150, 4); u, v = ch6(13.8, 9.3); to.paste(h, (round(u - h.width / 2), round(v - h.height)), h)
    return to


def c3(anh, ban=2):
    to = nen_c3(anh, ban); ng = bong_den(to, *ch6(5.9, 3.5)); bo_sao(to, (20, 12, 900, 104), (1520, 12, 1910, 70)); d = ImageDraw.Draw(to)
    dau(d, f"C3. Khoang ngủ đông trái, bản {ban}", "Phòng 16 x 12 u. Buồng của Ingrid còn chạy, đường sang C5 bị vách sập C4 chặn", DUYET if ban == 2 else "Ảnh AI, concept, chưa duyệt")
    nhan(d, 40, 200, "Hòm kỹ thuật SLV-111", "Luôn có thêm bản vẽ Stasis Gun", [ch6(13.7, 9.5, .6)])
    nhan(d, 40, 420, "Nhật ký trạm", "Quyển sổ STY-101, khe manh mối M4", [ch6(3.42, 7.9, .4)], (175, 150, 225))
    nhan(d, 40, 940, "Bóng đen cao 1 u", "Để so cỡ, buồng dài 2 u", [ng])
    nhan(d, 1560, 170, "C4 vách sập", "Chặn kín, khe nứt lọt đèn của Linh", [ch6(15.6, 6.4, 1.2)], LAM if ban == 2 else HO)
    nhan(d, 1450, 600, "Buồng đã tắt", "Tấm che kín, thẻ tên STY-601 nhặt được, khe M1", [ch6(12.2, 2.8, .7)])
    nhan(d, 1540, 740, "Buồng của Ingrid", "Còn chạy, chỉ thấy bóng mờ sau sương", [ch6(8.3, 2.8, .7)], LAM)
    nhan(d, 1560, 900, "Lối xuống hành lang C2", "Khung cửa còn nguyên, rộng 3 u", [ch6(4.2, -.9)])
    to.save(C / f"c3-ngu-dong-v{ban}.png")


def ba_khu(anh, anh3):
    S = 30                                                                        # px mỗi u, chung cho cả ba phòng
    c6 = nen_phong(C / "gen/c6-v2-a-1.png")
    nen = c6.crop((40, 900, 200, 1040)).resize((1, 1), Image.BOX).getpixel((0, 0)); to = Image.new("RGB", (1920, 1080), nen); d = ImageDraw.Draw(to)
    dau(d, "Station Cinder, bên trong", "Trạm anh em đã chết của Ember: cùng module, mất điện, vỡ, và có thứ đang sống. Ba trong bảy phòng", DUYET)
    # (ảnh, px mỗi u, vùng cắt, mép trái và đáy trên tờ, tên, cỡ, mốc)
    for im, u, o, x, ten, co, mo in ((nen_c1(anh), k1.U1, (345, 60, 1575, 1065), 20, "C1. Cửa khí hỏng", "8 x 12 u", "Mở từ C1.2"),
                                     (nen_c3(anh3), 60, (295, 20, 1625, 1070), 545, "C3. Khoang ngủ đông trái", "16 x 12 u", "Mở từ C1.2"),
                                     (c6, 60, (295, 20, 1625, 1070), 1235, "C6. Khoang máy", "16 x 12 u", "Mở từ C1.8")):
        p = im.crop(o); p = p.resize((round(p.width * S / u), round(p.height * S / u)), Image.LANCZOS); y = 676 - p.height
        m = Image.new("L", p.size); ImageDraw.Draw(m).rectangle((8, 8, p.width - 9, p.height - 9), fill=255); to.paste(p, (x, y), m.filter(ImageFilter.GaussianBlur(4)))
        d.text((x + 12, 676), ten, font=font(20), fill=TRANG); d.text((x + 12, 703), f"{co}. {mo}", font=font(18, False), fill=MO)
    # bóng đen 1 u ở cả ba phòng
    for (u, w), x, o, t in ((ch(6.4, 2.2), 20, (345, 60, 1065), k1.U1), (ch6(5.9, 3.5), 545, (295, 20, 1070), 60), (ch6(3.6, 2.2), 1235, (295, 20, 1070), 60)):
        bong_den(to, x + (u - o[0]) * S / t, 676 - round((o[2] - o[1]) * S / t) + (w - o[1]) * S / t, S)
    d.line((1480, 130, 1480 + 5 * S, 130), fill=TRANG, width=3)
    for i in (0, 5): d.line((1480 + i * S, 123, 1480 + i * S, 137), fill=TRANG, width=3)
    d.text((1480 + 5 * S + 14, 130), "5 u, chung cho cả ba phòng", font=font(18, False), fill=MO, anchor="lm")
    # sơ đồ nối khu theo map.md 2.10.1
    nut = {"C1": (240, 880, "Cửa khí, Beacon B1", 1), "C2": (660, 880, "Hành lang trục, B3", 0), "C3": (660, 770, "Ngủ đông trái: Ingrid", 1),
           "C5": (1200, 770, "Ngủ đông phải: Linh", 0), "C6": (1200, 990, "Khoang máy: Scrapmaw", 1), "C7": (1660, 990, "Khoang lái, B2", 0)}
    def duong(a, b, ghi="", dut=False):
        (x0, y0), (x1, y1) = nut[a][:2], nut[b][:2]
        for i in range(0, 40, 2 if dut else 1): d.line([(x0 + (x1 - x0) * j / 40, y0 + (y1 - y0) * j / 40) for j in (i, i + 1)], fill=MO, width=3)
        if ghi:                                                                   # đường chéo thì ngắt ở chỗ chữ, đường ngang thì chữ nằm trên
            x, y, f = (x0 + x1) / 2, (y0 + y1) / 2 - (16 if y0 == y1 else 0), font(18, False); w = d.textlength(ghi, font=f) / 2 + 8
            if y0 != y1: d.rectangle((x - w, y - 24, x + w, y + 24), fill=nen)
            d.text((x, y), ghi, font=f, fill=TRANG, anchor="mm")
    duong("C1", "C2"); duong("C2", "C3"); duong("C2", "C5", "D1, cần Bộ kích nguồn"); duong("C2", "C6", "D2, mở từ C1.8")
    duong("C6", "C7", "mở khi hạ Scrapmaw"); duong("C3", "C5", "C4 vách sập", True)
    for ma, (x, y, ten, co) in nut.items():
        d.rounded_rectangle((x - 140, y - 32, x + 140, y + 32), 10, fill=NAVY, outline=(242, 107, 29) if co else MO, width=3 if co else 2)
        d.text((x, y - 12), ma, font=font(20), fill=TRANG, anchor="mm"); d.text((x, y + 13), ten, font=font(18, False), fill=MO, anchor="mm")
    d.text((32, 1040), "Viền cam: phòng có hình ở trên", font=font(18, False), fill=MO); to.save(C / "cinder-ba-khu-v2.png")


if __name__ == "__main__":
    a, b = C / sys.argv[1], C / sys.argv[2]; c1(a); c3(b); ba_khu(a, b)
