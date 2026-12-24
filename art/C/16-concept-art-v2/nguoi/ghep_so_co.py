"""Tờ so cỡ 1920x1080: năm dáng cạnh Việt và Niamh, đúng tỉ lệ u, hàng dưới là cỡ trong game (108 px một u): tô đen và màu.
Chạy: python -X utf8 ghep_so_co.py  (ra so-co.png)
"""
from PIL import Image, ImageDraw

from ghep_xoay import CHU, HANG, NEN, XAM, font, gon, hinh, tach

CAM, HONG = (0xF2, 0x6B, 0x1D), (0xD6, 0x30, 0x9B)
CU = "../nhan-vat/gen/"
# tên, chiều cao u, màu tên, ảnh nguồn đã duyệt và khung x góc trước (người cũ) hoặc mã trong HANG
NGUOI = [("Niamh", .80, HONG, (CU + "niamh-tram-xoay-a-1.png", 30, 345)), ("Ingrid", .95, None, "ingrid"), ("Việt", 1.0, CAM, (CU + "viet-tram-xoay-a-1.png", 10, 450)),
         ("Linh", 1.05, None, "linh"), ("Maro cải trang", 1.7, None, "maro-cai-trang"), ("Maro lộ mặt", 2.0, None, "maro-lo-mat"), ("Daskel", 2.0, None, "daskel")]
U, DAT, U_GAME, DAT_GAME = 280, 670, 108, 1000


def main():
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 28), "SO CỠ", font=font(40), fill=CHU)
    for k in range(5):
        y = DAT - k * U // 2
        d.line((110, y, 1890, y), fill=(196, 198, 206))
        d.text((100, y), f"{k / 2:.1f} u".replace(".", ","), font=font(15, False), fill=XAM, anchor="rm")
    for i, (ten, cao, mau, nguon) in enumerate(NGUOI):
        x = 230 + i * 250
        if isinstance(nguon, str):
            mau, (x0, x1), im = HANG[nguon][3], HANG[nguon][5][0], hinh(nguon)
        else:
            f, x0, x1 = nguon
            im = tach(Image.open(f).convert("RGB"))
        c = gon(im.crop((x0, 0, x1, im.height)))

        def dat(u, x, dat_, to_den=False):
            n = c.resize((round(c.width * cao * u / c.height), round(cao * u)), Image.LANCZOS)
            to.paste(CHU if to_den else n, (x - n.width // 2, dat_ - n.height), n.getchannel("A") if to_den else n)
        dat(U, x, DAT)
        dat(U_GAME, x - 52, DAT_GAME, True)
        dat(U_GAME, x + 52, DAT_GAME)
        d.text((x, DAT + 12), ten, font=font(24), fill=mau, anchor="ma")
        d.text((x, DAT + 44), f"{cao:.2f} u".replace(".", ","), font=font(18, False), fill=CHU, anchor="ma")
    d.line((110, DAT_GAME, 1890, DAT_GAME), fill=(196, 198, 206))
    d.text((40, 1036), "Ảnh AI, concept, GDM duyệt 2026-12-24. Hàng dưới: cỡ trong game ở 1080p, 108 px một u.", font=font(14, False), fill=XAM)
    to.save("so-co.png")


if __name__ == "__main__":
    main()
