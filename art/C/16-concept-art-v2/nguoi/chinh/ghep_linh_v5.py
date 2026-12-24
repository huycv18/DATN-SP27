"""Tờ Linh bản 5 (họa tiết khăn thay hai thẻ màu), 1920x1080: cạnh bản 4 đã duyệt, Niamh, Việt, Ingrid.
Chạy trong chinh/: python -X utf8 ghep_linh_v5.py   (ra dang-linh-v5.png)
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ghep_v4 as v4  # noqa: E402
import thu_dau_linh_v4 as thu  # noqa: E402
from ghep_v4 import MOC, gx, v2, v3  # noqa: E402

U, DAT = 540, 700
SO = ((464, 615), (519, 614), (465, 644))  # miếng số buồng trên bản 3
DAU_U = {"Niamh": .091, "Việt": .083, "Ingrid A": .101, "Linh 3": 180 / 1325}  # bề ngang khối đầu tính bằng u, đo tay


def main():
    viet, niamh, _, _ = v2.nguoi()
    ingrid = v4.cat_dang(v2.Image.open(HERE / v4.TEP).convert("RGB"), "A")
    s, k = thu.he_so(thu.MUC["m2"])
    so_m2 = tuple((x, thu.ra_y(y, s, k)) for x, y in SO)
    linh = []
    for ten, tep in (("m2", "khung/linh-v4-m2.png"), ("m2-hoa", "khung/linh-v4-m2-hoa.png")):
        v3.NGUON[ten] = (tep, so_m2)
        linh.append(v3.moi(ten, "05-A", .85))
    tim = gx.HANG["linh"][3]
    to, d = v2.to_moi("LINH", "Dáng bản 5: hai thẻ màu thay bằng họa tiết sóng âm dệt liền vào khăn. Cao 0,85 u", tim)
    ds = (("Bản 4 đã duyệt", linh[0], gx.CHU), ("Bản 5: họa tiết khăn", linh[1], tim), ("Niamh, 0,80 u", niamh, gx.CHU),
          ("Việt, 1,00 u", viet, gx.CHU), ("Ingrid A, 0,70 u", ingrid, gx.CHU))
    for (nhan, (c, so, u), mau), x in zip(ds, (240, 620, 960, 1260, 1660)):
        x0, y0, k = v2.dat(to, c, u * U, x, DAT)
        d.text((x, DAT + 10), nhan, font=gx.font(20), fill=mau, anchor="ma")
        if so:
            gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])
    d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((1080, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((1080, 790, 1880, 1046), fill=(92, 88, 122))
    for n, (nhan, (c, _, u), _) in enumerate(ds):
        v2.dat(to, c, u * 235, (100, 290, 480, 660, 870)[n], 1040, True)
        v2.dat(to, c, u * 108, (1150, 1280, 1420, 1580, 1760)[n], 1010)
    d.text((40, 1056), "Ảnh AI, concept. Bản 5 duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU)
    to.save(HERE / "dang-linh-v5.png")


if __name__ == "__main__":
    main()
