"""Tờ so Linh bản 5 (đã duyệt) và bản mặc đồ trạm, cùng cỡ, kèm tô đen. 1920x1080.
Chạy trong chinh/: python -X utf8 ghep_linh_do_tram.py   (ra so-linh-do-tram.png)
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ghep_v2 as v2  # noqa: E402
from ghep_v2 import gx  # noqa: E402


def linh(tep, so):
    return v2.cat(v2.Image.open(HERE / tep).convert("RGB"), so, "05-A")


def main():
    cu = linh("khung/linh-v4-m2-hoa.png", ((465, 574), (518, 574), (465, 604)))
    moi = linh("gen/linh-v6-1.png", ((482, 574), (526, 574), (482, 597)))
    tim = gx.HANG["linh"][3]
    to, d = v2.to_moi("LINH", "Đồ trạm Seed Station: áo dài xám nhạt chần chỉ, viền tím, máy bảng cầm tay. Cao 1,05 u", tim)
    ds = (("Bản 5, đã duyệt", cu, 260, gx.CHU), ("Đồ trạm, chưa duyệt", moi, 700, tim))
    for nhan, (c, so), x, mau in ds:
        x0, y0, k = v2.dat(to, c, 565, x, 700)
        d.text((x, 710), nhan, font=gx.font(20), fill=mau, anchor="ma")
        gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])
    d.text((1010, 130), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((1010, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((1010, 790, 1450, 960), fill=(92, 88, 122))
    for n, (_, (c, _), _, _) in enumerate(ds):
        v2.dat(to, c, 565, (1220, 1650)[n], 700, True)
        v2.dat(to, c, 1.05 * 108, (1130, 1330)[n], 935)
    d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(HERE / "so-linh-do-tram.png")


if __name__ == "__main__":
    main()
