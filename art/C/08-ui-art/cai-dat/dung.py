"""Man Cai dat tieng Viet, UI-51 (ART-87). python -X utf8 -I dung.py -> cai-dat-v2.png, cai-dat-cac-the-v2.png"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

O = Path(__file__).resolve().parent
sys.path.insert(0, str(O.parent / "menu-chinh"))
sys.dont_write_bytecode = True
from dung import CAM, DEM, NGA, VIEN, font, nen_tam, phim, tuong_phan  # noqa: E402

W, H = 1920, 1080
MO = (180, 180, 210)      # chu chua chon
TAT = (78, 78, 116)       # mui ten het dai
KHUNG = (260, 120, 1660, 940)
# (ten, gia tri, con sang trai, con sang phai, muc 0-100 hoac None); con trai = None la dong mo man rieng
THE = {
    "Giao diện": [("Cỡ chữ", "Vừa", 1, 1, None), ("Cỡ giao diện", "100%", 1, 1, None), ("Giảm chuyển động", "Tắt", 0, 1, None),
                  ("Giảm nhấp nháy và rung", "Tắt", 0, 1, None), ("Ngôn ngữ", "Tiếng Việt", 1, 1, None)],
    "Điều khiển": [("Đổi phím", "Mở", None, 1, None), ("Hỗ trợ ngắm", "Nhẹ", 1, 1, None), ("Rung tay cầm", "Bật", 1, 0, None), ("Giữ thành bật", "Tắt", 0, 1, None)],
    "Âm thanh": [("Âm lượng tổng", "80", 1, 1, 80), ("Nhạc", "70", 1, 1, 70), ("Hiệu ứng", "80", 1, 1, 80), ("Cảnh báo", "100", 1, 0, 100), ("Chú thích âm", "Bật", 1, 0, None)],
    "Hình ảnh": [("Độ phân giải", "1920 x 1080", 1, 1, None), ("Chế độ cửa sổ", "Toàn màn hình", 1, 1, None), ("Đồng bộ dọc", "Bật", 1, 0, None),
                 ("Khử răng cưa", "Cao", 1, 0, None), ("Giới hạn khung hình", "60", 1, 1, None)],
    "Lối chơi": [("Gợi ý hướng dẫn", "Bật", 1, 0, None)],
}


def tam_giac(d, x, y, huong, mau, c=13):
    d.polygon([(x - huong * c * .6, y - c), (x + huong * c * .8, y), (x - huong * c * .6, y + c)], fill=mau)


def lot(nen):
    """Lop xanh dem dac 88% trong khung de canh phia sau khong de vao chu."""
    to = nen.copy()
    to.paste(Image.blend(nen.crop(KHUNG), Image.new("RGB", nen.crop(KHUNG).size, DEM), .88), KHUNG[:2])
    return to


def man(nen, the, chon=0):
    nen = lot(nen)
    to = nen.copy()
    d = ImageDraw.Draw(to)
    x0, y0, x1, y1 = KHUNG
    d.rectangle(KHUNG, outline=NGA, width=2)
    for y in (y0 + 14, y1 - 14):  # duong chi khau
        for x in range(x0 + 30, x1 - 40, 24):
            d.line((x, y, x + 12, y), fill=(92, 92, 128), width=2)
    for x in (x0, x1):
        for y in (y0, y1):
            d.ellipse((x - 9, y - 9, x + 9, y + 9), fill=(196, 190, 178), outline=VIEN, width=3)
    f = font(52, "Bold")
    w = d.textlength("CÀI ĐẶT", font=f)
    o = (round(960 - w / 2 - 36), y0 - 30, round(960 + w / 2 + 36), y0 + 30)
    to.paste(nen.crop(o), o[:2])  # ngat vien cho tieu de
    d = ImageDraw.Draw(to)
    d.text((960, y0), "CÀI ĐẶT", font=f, fill=NGA, anchor="mm")
    for i, t in enumerate(THE):
        x, dang = 440 + i * 260, t == the
        d.text((x, 240), t, font=font(32, "Bold" if dang else "Medium"), fill=CAM if dang else MO, anchor="mm")
        if dang:
            r = d.textlength(t, font=font(32, "Bold")) / 2
            d.rectangle((x - r, 270, x + r, 274), fill=CAM)
    for i, (ten, gt, trai, phai, muc) in enumerate(THE[the]):
        y, dang = 370 + i * 90, i == chon
        mau, fc = (CAM if dang else MO), font(30, "SemiBold" if dang else "Medium")
        if dang:
            d.rounded_rectangle((400, y - 38, 1520, y + 38), 12, fill=(36, 38, 82))
            tam_giac(d, 430, y, 1, CAM, 11)
        d.text((462, y), ten, font=fc, fill=mau, anchor="lm")
        if trai is None:
            d.text((1270, y), gt, font=fc, fill=mau, anchor="mm")
        else:
            d.text((1270, y - (9 if muc is not None else 0)), gt, font=fc, fill=mau, anchor="mm")
            tam_giac(d, 1100, y, -1, mau if trai else TAT)
        tam_giac(d, 1440, y, 1, mau if phai else TAT)
        if muc is not None:
            d.rounded_rectangle((1170, y + 17, 1370, y + 25), 4, fill=TAT)
            d.rounded_rectangle((1170, y + 17, 1170 + 2 * muc, y + 25), 4, fill=mau)
    d.text((330, 876), "Quay lại", font=font(30, "SemiBold"), fill=NGA, anchor="lm")
    d.text((1590, 876), "Mặc định", font=font(30, "SemiBold"), fill=NGA, anchor="rm")
    rong = 1420 - hang_phim(ImageDraw.Draw(Image.new("RGB", (W, H))), 1420)  # ve nhap de do
    hang_phim(d, 960 + rong / 2)
    return to


def hang_phim(d, x):
    """Ca hang goi y, canh phai tai x, tra ve mep trai."""
    for ds, chu in ((["Esc"], "quay lại"), (["◄", "►"], "đổi giá trị"), (["▲", "▼"], "chọn dòng"), (["Q", "E"], "đổi thẻ")):
        x = the_phim(d, x, 1010, ds, chu) - 40
    return x + 40


def the_phim(d, x, y, ds, chu):
    """Nhu phim() cua menu, them mui ten trai phai ve bang hinh."""
    if ds[0] not in "◄►":
        return phim(d, x, y, ds, chu)
    x -= d.textlength(chu, font=font(20))
    d.text((x, y), chu, font=font(20), fill=NGA, anchor="lm")
    for i, s in enumerate((1, -1)):
        x -= 34 + (10 if i == 0 else 6)
        d.rounded_rectangle((x, y - 16, x + 34, y + 16), 7, fill=NGA)
        tam_giac(d, x + 17, y, s, DEM, 7)
    return x


if __name__ == "__main__":
    goc = np.asarray(nen_tam(), float)
    nen = Image.fromarray((goc * .25 + np.array(VIEN) * .75).astype(np.uint8))  # toi 75%
    man(nen, "Hình ảnh").save(O / "cai-dat-v2.png")
    to = Image.new("RGB", (1920, 1704), (58, 60, 82))
    d = ImageDraw.Draw(to)
    for i, t in enumerate(THE):
        x, y = 12 + i % 2 * 954, i // 2 * 568
        d.text((x, y + 20), f"Thẻ {t}", font=font(24, "SemiBold"), fill=NGA, anchor="lm")
        to.paste(man(nen, t).resize((942, 530), Image.LANCZOS), (x, y + 38))
    to.save(O / "cai-dat-cac-the-v2.png")
    sang_nhat = max(np.asarray(lot(nen))[150:920, 300:1620].reshape(-1, 3), key=lambda c: int(c.sum()))
    tp = [round(float(tuong_phan(c, n)), 1) for c, n in ((MO, sang_nhat), (CAM, (36, 38, 82)), (NGA, sang_nhat))]
    print("tuong phan chu mo, dong chon, chu nga:", tp)
    assert min(tp) >= 4.5
