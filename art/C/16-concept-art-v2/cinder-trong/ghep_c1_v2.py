"""Ghép C1 bản 2 và tờ ba khu, 1920x1080, chỉ cần Pillow.
python -X utf8 ghep_c1_v2.py gen/ten-c1.png  ->  c1-cua-khi-v2.png, cinder-ba-khu-v2.png"""
import sys
from PIL import Image, ImageDraw, ImageFilter
import khung_c1_v2 as k1                      # đặt tỉ lệ 76 px mỗi u cho ch()
from khung_c6_v2 import C, ch
from ghep_c6_v2 import HO, MO, NAVY, TRANG, bong_den, dau, font, nen_phong, nhan

LAM, CHUA = (95, 224, 225), "Ảnh AI, concept, chưa duyệt"


def vat(ten, rong=None, cao=None):
    im = Image.open(C.parent / f"icon-vat-pham/{ten}.png").convert("RGBA"); im.putalpha(im.getchannel("A").point(lambda v: 0 if v < 140 else v))
    im = im.crop(im.getchannel("A").getbbox()); s = cao / im.height if cao else rong / im.width
    return im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)


def quang(to, x, y, rx, ry, mau, dam, mo):
    q = Image.new("L", to.size); ImageDraw.Draw(q).ellipse((x - rx, y - ry, x + rx, y + ry), fill=dam); to.paste(mau, mask=q.filter(ImageFilter.GaussianBlur(mo)))


def nen_c1(anh):
    """Phòng C1 có Beacon B1 cao 1,5 u ở (4, 4)."""
    to = Image.open(anh).convert("RGB").resize((1920, 1080), Image.LANCZOS); x, y = map(round, ch(*k1.BEACON)); b = vat("gp_recall_beacon", cao=round(1.5 * k1.U1))
    quang(to, x, y, 105, 62, (60, 215, 215), 90, 36); quang(to, x, y - 88, 48, 42, (90, 235, 235), 120, 20); quang(to, x + 3, y + 3, 46, 17, (18, 16, 40), 150, 5)
    to.paste(b, (x - b.width // 2, y + 14 - b.height), b); return to


def c1(anh):
    to = nen_c1(anh); ng = bong_den(to, *ch(6.4, 2.2), k1.U1); d = ImageDraw.Draw(to)
    dau(d, "C1. Cửa khí hỏng, bản 2", "Phòng 8 x 12 u, hẹp bằng nửa C6. Lối vào và lối ra ra The Wake", CHUA)
    nhan(d, 60, 250, "Tủ đồ phi hành", "Trống, sát tường bắc", [ch(2.2, 11.1, 1.2)])
    nhan(d, 60, 560, "Cửa khí hỏng", "Lối ra The Wake, khung gãy", [ch(-.8, 8.35, 1.2)])
    nhan(d, 60, 860, "Cánh cửa bung", "Trôi ngoài vỏ trạm", [ch(-3.3, 6, .5)])
    nhan(d, 1480, 190, "Lối sang hành lang C2", "Khung cửa còn nguyên, rộng 4 u", [ch(7.75, 5.4, 1.2)])
    nhan(d, 1560, 920, "Recall Beacon B1", "Đứng cố định ở (4, 4)", [ch(4, 4, 1.6)], LAM)
    nhan(d, 1560, 780, "Bóng đen cao 1 u", "Để so cỡ, Việt cao 1,0 u", [ng])
    to.save(C / "c1-cua-khi-v2.png")


def ba_khu(anh):
    S = 30                                                                        # px mỗi u, chung cho cả ba phòng
    c3 = Image.open(C / "gen/c3-a-1.png").convert("RGB").resize((1920, 1080), Image.LANCZOS)
    so = vat("gp_sty101_nhat_ky", rong=62); quang(c3, 815, 763, 34, 12, (18, 16, 40), 130, 5); c3.paste(so, (812 - so.width // 2, 748 - so.height // 2), so)
    c6 = nen_phong(C / "gen/c6-v2-a-1.png"); U3 = (1451 - 457) / (28 * .7071)          # C3 cũ rộng 994 px, coi là phòng 16 x 12 u
    nen = c6.crop((40, 900, 200, 1040)).resize((1, 1), Image.BOX).getpixel((0, 0)); to = Image.new("RGB", (1920, 1080), nen); d = ImageDraw.Draw(to)
    dau(d, "Station Cinder, bên trong", "Trạm anh em đã chết của Ember: cùng module, mất điện, vỡ, và có thứ đang sống. Ba trong bảy phòng", CHUA)
    # (ảnh, px mỗi u, vùng cắt, mép trái và đáy trên tờ, tên, cỡ, mốc)
    for im, u, o, x, ten, co, mo in ((nen_c1(anh), k1.U1, (345, 60, 1575, 1065), 20, "C1. Cửa khí hỏng", "8 x 12 u", "Mở từ C1.2"),
                                     (c3, U3, (430, 25, 1500, 1000), 555, "C3. Khoang ngủ đông trái", "16 x 12 u, hình cũ, đồ vật còn to quá tỉ lệ", "Mở từ C1.2"),
                                     (c6, 60, (295, 20, 1625, 1070), 1235, "C6. Khoang máy", "16 x 12 u", "Mở từ C1.8")):
        p = im.crop(o); p = p.resize((round(p.width * S / u), round(p.height * S / u)), Image.LANCZOS); y = 676 - p.height
        m = Image.new("L", p.size); ImageDraw.Draw(m).rectangle((8, 8, p.width - 9, p.height - 9), fill=255); to.paste(p, (x, y), m.filter(ImageFilter.GaussianBlur(4)))
        d.text((x + 12, 676), ten, font=font(20), fill=TRANG); d.text((x + 12, 703), f"{co}. {mo}", font=font(18, False), fill=MO)
    # bóng đen 1 u ở hai phòng vẽ đúng tỉ lệ
    f1 = lambda x, y: ((x - 345) * S / k1.U1 + 20, 676 - round(1005 * S / k1.U1) + (y - 60) * S / k1.U1)
    bong_den(to, *f1(*ch(6.4, 2.2)), S); bong_den(to, 1235 + (960 + 1.4 * .7071 * 60 - 2 * .7071 * 60 - 295) / 2, 676 - 525 + (1012 - 5.8 * 30 - 20) / 2, S)
    d.line((1480, 130, 1480 + 5 * S, 130), fill=TRANG, width=3)
    for i in (0, 5): d.line((1480 + i * S, 123, 1480 + i * S, 137), fill=TRANG, width=3)
    d.text((1480 + 5 * S + 14, 130), "5 u, chung cho cả ba phòng", font=font(18, False), fill=MO, anchor="lm")
    # sơ đồ nối khu theo map.md 2.10.1
    nut = {"C1": (240, 880, "Cửa khí, Beacon B1", 1), "C2": (660, 880, "Hành lang trục, B3", 0), "C3": (660, 770, "Ngủ đông trái: Ingrid", 1),
           "C5": (1200, 770, "Ngủ đông phải: Linh", 0), "C6": (1200, 990, "Khoang máy: Scrapmaw", 1), "C7": (1660, 990, "Khoang lái, B2", 0)}
    def duong(a, b, ghi="", dut=False):
        (x0, y0), (x1, y1) = nut[a][:2], nut[b][:2]
        for i in range(0, 40, 2 if dut else 1): d.line([(x0 + (x1 - x0) * j / 40, y0 + (y1 - y0) * j / 40) for j in (i, i + 1)], fill=MO, width=3)
        if ghi: d.text(((x0 + x1) / 2, (y0 + y1) / 2 - 16), ghi, font=font(18, False), fill=TRANG, anchor="mm", stroke_width=4, stroke_fill=nen)
    duong("C1", "C2"); duong("C2", "C3"); duong("C2", "C5", "D1, cần Bộ kích nguồn"); duong("C2", "C6", "D2, mở từ C1.8")
    duong("C6", "C7", "mở khi hạ Scrapmaw"); duong("C3", "C5", "C4 vách sập", True)
    for ma, (x, y, ten, co) in nut.items():
        d.rounded_rectangle((x - 140, y - 32, x + 140, y + 32), 10, fill=NAVY, outline=(242, 107, 29) if co else MO, width=3 if co else 2)
        d.text((x, y - 12), ma, font=font(20), fill=TRANG, anchor="mm"); d.text((x, y + 13), ten, font=font(18, False), fill=MO, anchor="mm")
    d.text((32, 1040), "Viền cam: phòng có hình ở trên", font=font(18, False), fill=MO); to.save(C / "cinder-ba-khu-v2.png")


if __name__ == "__main__": c1(C / sys.argv[1]); ba_khu(C / sys.argv[1])
