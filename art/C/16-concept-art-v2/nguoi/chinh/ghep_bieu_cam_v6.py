"""Tờ năm biểu cảm Ingrid bản 6 (mép túi vai), 1920x1080.
Chạy trong chinh/: python -X utf8 ghep_bieu_cam_v6.py   (ra bieu-cam-ingrid-v6.png)
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ghep_v3 as v3  # noqa: E402,F401
from ghep_v3 import gx, v2  # noqa: E402

# (tên, ô cắt trên ảnh nguồn, tâm x, đỉnh y)
MAT = (("Bình thường", (22, 35, 470, 484), 520, 60), ("Bực", (534, 35, 982, 484), 1040, 60),
       ("Tập trung", (1045, 35, 1493, 484), 1560, 60), ("Vui khi sửa được", (278, 550, 726, 996), 780, 570),
       ("Mệt", (758, 550, 1206, 996), 1300, 570))


def main():
    goc = v2.Image.open(HERE / "gen/v6-bieu-cam.png").convert("RGB")
    xanh = gx.HANG["ingrid"][3]
    rgba = gx.dong(v2.va_lo(gx.tach(goc), goc), xanh)
    to = v2.Image.new("RGB", (1920, 1080), gx.NEN)
    d = v2.ImageDraw.Draw(to)
    d.text((40, 28), "INGRID", font=gx.font(46), fill=xanh)
    d.text((40, 92), "Biểu cảm", font=gx.font(24), fill=gx.CHU)
    for ten, o, x, y in MAT:
        c = rgba.crop(o)
        to.paste(c, (x - c.width // 2, y), c)
        d.text((x, y + c.height + 8), ten, font=gx.font(24), fill=xanh, anchor="ma")
    d.text((1890, 1056), "Ảnh AI, concept, duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(HERE / "bieu-cam-ingrid-v6.png")


if __name__ == "__main__":
    main()
