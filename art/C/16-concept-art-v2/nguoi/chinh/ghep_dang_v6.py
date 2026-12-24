"""Tờ dáng Ingrid bản 6: dáng A cũ và mới cạnh nhau, đứng cùng Việt, Niamh, Linh. 1920x1080.
Chạy trong chinh/: python -X utf8 ghep_dang_v6.py   (ra dang-ingrid-v6.png)
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ghep_v4 as v4  # noqa: E402
from ghep_v4 import gx, v2, v3  # noqa: E402


def main():
    viet, niamh, _, _ = v2.nguoi()
    linh = v3.moi("linh", "05-A", .85)
    cu = v4.cat_dang(v2.Image.open(HERE / v4.TEP).convert("RGB"), "A")
    moi = v4.cat_dang(v2.Image.open(HERE / "gen/v6-a.png").convert("RGB"), "A")
    xanh = gx.HANG["ingrid"][3]
    to, d = v2.to_moi("INGRID", "Dáng bản 6: hai túi hộp đóng nắp ở vai, một túi nhỏ cạnh túi búa", xanh)
    ds = (("A cũ, bản 4 đã duyệt", "A cũ", cu, 260, gx.CHU), ("A mới, thêm đồ nghề", "A mới", moi, 720, xanh),
          ("Việt, 1,00 u", "Việt", viet, 1130, gx.CHU), ("Niamh, 0,80 u", "Niamh", niamh, 1420, gx.CHU),
          ("Linh, 0,85 u", "Linh", linh, 1660, gx.CHU))
    for nhan, _, (c, so, u), x, mau in ds:
        x0, y0, k = v2.dat(to, c, u * 560, x, 700)
        d.text((x, 710), nhan, font=gx.font(20), fill=mau, anchor="ma")
        if so:
            gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])
    d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((1080, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((1080, 790, 1700, 1046), fill=(92, 88, 122))
    for n, (_, ten, (c, _, u), _, _) in enumerate(ds):
        x = (140, 340, 560, 720, 870)[n]
        v2.dat(to, c, u * 235, x, 1030, True)
        d.text((x, 1036), ten, font=gx.font(15, False), fill=gx.XAM, anchor="ma")
        v2.dat(to, c, u * 108, (1150, 1270, 1400, 1500, 1610)[n], 1010)
    d.text((1890, 1056), "Ảnh AI, concept, duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(HERE / "dang-ingrid-v6.png")


if __name__ == "__main__":
    main()
