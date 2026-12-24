"""Tờ bốn góc Linh bản 4 mức 2, 1920x1080.
Chạy trong chinh/: python -X utf8 ghep_xoay_linh_v4.py   (ra turnaround-linh-v4.png)
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ghep_v3 as v3  # noqa: E402,F401
from ghep_v3 import gx, v2  # noqa: E402
from thon_chan import thon  # noqa: E402

CHUNG = "gen/v5-linh-goc.png"  # từ hoa_tiet.py: lượt sửa tay áo cộng họa tiết khăn
# (nhãn, ảnh, x0, x1, miếng số buồng vẽ lại: trái, rộng)
GOC = (("Trước", CHUNG, 40, 400, (198, 31)),
       ("3/4", CHUNG, 440, 720, (538, 31)),
       ("Nghiêng", CHUNG, 860, 1060, None),
       ("Sau", CHUNG, 1170, 1490, None))
CAO, Y0 = 650, 170  # 0,95 u


def main():
    to = v2.Image.new("RGB", (1920, 1080), gx.NEN)
    d = v2.ImageDraw.Draw(to)
    tim = gx.HANG["linh"][3]
    d.text((40, 28), "LINH", font=gx.font(46), fill=tim)
    d.text((40, 92), "Thông dịch viên", font=gx.font(24), fill=gx.CHU)
    d.text((40, 126), "Cao 0,95 u", font=gx.font(24), fill=gx.CHU)
    for t, y in (("Đỉnh đầu", Y0), ("Đường chân", Y0 + CAO)):
        d.line((150, y, 1890, y), fill=(196, 198, 206))
        d.text((40, y - 11), t, font=gx.font(15, False), fill=gx.XAM)
    d.text((40, 862), "Tô đen", font=gx.font(24), fill=gx.CHU)
    for n, (ten, tep, trai, phai, so) in enumerate(GOC):
        goc = v2.Image.open(HERE / tep).convert("RGB")
        if so:
            x_so, rong = so
            v2.ImageDraw.Draw(goc).rounded_rectangle((x_so, 301, x_so + rong, 323), 4, fill=(240, 232, 218), outline=(48, 36, 70), width=2)
            so = ((x_so + 2, 303), (x_so + rong - 2, 303), (x_so + 2, 321))
        o = goc.crop((trai, 0, phai, goc.height))
        rgba = v2.va_lo(gx.tach(o), o)
        hop = rgba.getchannel("A").point(lambda p: 255 * (p > 128)).getbbox()
        c = thon(rgba.crop(hop))
        k = CAO / c.height
        c = c.resize((round(c.width * k), CAO), v2.Image.LANCZOS)
        x = 420 + 380 * n
        x0 = x - c.width // 2
        to.paste(c, (x0, Y0), c)
        d.text((x, Y0 + CAO + 8), ten, font=gx.font(24), fill=tim, anchor="ma")
        if so:
            gx.so_buong(to, "05-A", *[(x0 + (px - trai - hop[0]) * k, Y0 + (py - hop[1]) * k) for px, py in so])
        nho = c.getchannel("A").resize((round(c.width * .27), round(CAO * .27)), v2.Image.LANCZOS)
        to.paste(gx.CHU, (x - nho.width // 2, 862), nho)
    d.text((1890, 1056), "Ảnh AI, concept, duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(HERE / "turnaround-linh-v4.png")


if __name__ == "__main__":
    main()
