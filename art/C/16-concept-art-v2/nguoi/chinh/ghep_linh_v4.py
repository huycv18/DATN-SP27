"""Tờ Linh bản 4, 1920x1080: bản 3, hai mức đầu, cạnh Niamh, Việt, Ingrid dáng A đúng u.
Chạy trong chinh/: python -X utf8 ghep_linh_v4.py   (ra dang-linh-v4.png)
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
    linh = [v3.moi("linh", "05-A", .85)]
    for ten, n in thu.MUC.items():
        s, k = thu.he_so(n)
        v3.NGUON[ten] = (f"khung/linh-v4-{ten}.png", tuple((x, thu.ra_y(y, s, k)) for x, y in SO))
        linh.append(v3.moi(ten, "05-A", .85))
        DAU_U[f"Mức {len(linh) - 1}"] = 180 * s / 1325
    tim = gx.HANG["linh"][3]

    to, d = v2.to_moi("LINH", "Dáng bản 4: thu khối đầu. Người dùng duyệt mức 2 ngày 2026-12-24, mức 1 không dùng. Cao 0,85 u", tim)
    for nhan, (c, so, u), x, mau in (("Bản 3, 1/9", linh[0], 160, gx.CHU), ("Mức 1: không dùng", linh[1], 400, gx.XAM),
                                     ("Mức 2: đã duyệt", linh[2], 640, tim), ("Niamh, 0,80 u", niamh, 870, gx.CHU),
                                     ("Việt, 1,00 u", viet, 1140, gx.CHU), ("Ingrid A, 0,70 u", ingrid, 1530, gx.CHU)):
        x0, y0, k = v2.dat(to, c, u * U, x, DAT)
        d.text((x, DAT + 10), nhan, font=gx.font(20), fill=mau, anchor="ma")
        if so:
            gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])

    ds = (("Bản 3", linh[0]), ("Mức 1", linh[1]), ("Mức 2", linh[2]), ("Niamh", niamh), ("Việt", viet), ("Ingrid A", ingrid))
    d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((790, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((790, 790, 1340, 1046), fill=(92, 88, 122))
    for n, (nhan, (c, _, u)) in enumerate(ds):
        x = (90, 200, 310, 420, 535, 690)[n]
        v2.dat(to, c, u * 235, x, 1030, True)
        d.text((x, 1036), nhan, font=gx.font(15, False), fill=gx.XAM, anchor="ma")
        v2.dat(to, c, u * 108, (830, 910, 990, 1065, 1150, 1265)[n], 1010)

    d.text((1370, 750), "Bảng đo", font=gx.font(22), fill=gx.CHU)
    cot = (1370, 1480, 1555, 1635, 1750, 1820)
    for x, t in zip(cot, ("", "Cao u", "Đầu", "Khối đầu u", "Eo", "Cổ chân")):
        d.text((x, 796), t, font=gx.font(16), fill=gx.CHU)
    l3 = MOC["Linh 3"]
    linh_eo, linh_chan = l3[3] / (l3[2] - l3[0]), l3[6] / (l3[2] - l3[0])
    ing = (255, 340, 990, 330, 419, 376, 42)
    pt = lambda v: f"{v:.1%}".replace(".", ",")
    so_ = lambda v: f"{v:.3f}".replace(".", ",")
    hang = [(ten, u, f"1/{(m[2] - m[0]) / (m[1] - m[0]):.0f}", pt(m[3] / (m[2] - m[0])), pt(m[6] / (m[2] - m[0])))
            for ten, u, m in (("Niamh", .8, MOC["Niamh"]), ("Việt", 1.0, MOC["Việt"]), ("Ingrid A", .70, ing))]
    hang += [(t, .85, dau, pt(linh_eo), pt(linh_chan)) for t, dau in (("Linh 3", "1/9"), ("Mức 1", "1/11"), ("Mức 2", "1/12,5"))]
    for n, (ten, u, dau, eo, chan) in enumerate(hang):
        y = 832 + n * 31
        d.line((1370, y - 6, 1890, y - 6), fill=(196, 198, 206))
        for x, t in zip(cot, (ten, f"{u:.2f}".replace(".", ","), dau, so_(DAU_U[ten]), eo, chan)):
            d.text((x, y), t, font=gx.font(17, False), fill=gx.CHU)
    d.text((1370, 1022), "Khối đầu: bề ngang tóc hoặc tai nghe, không tính búi, đuôi tóc. Đo tay.", font=gx.font(13, False), fill=gx.XAM)
    d.text((1890, 1056), "Ảnh AI, concept. Mức 2 duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(HERE / "dang-linh-v4.png")


if __name__ == "__main__":
    main()
