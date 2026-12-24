"""Tờ năm biểu cảm Linh bản 4 (trang phục và tai nghe mới, mặt theo tờ đã duyệt), 1920x1080.
Chạy trong chinh/: python -X utf8 ghep_bieu_cam_linh_v4.py   (ra bieu-cam-linh-v4.png)
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import numpy as np  # noqa: E402
import ghep_v3 as v3  # noqa: E402,F401
from ghep_v3 import gx, v2  # noqa: E402
from mau_linh import keo  # noqa: E402

DICH = [np.array((248, 205, 172)), np.array((106, 84, 85))]  # da, tóc: giữa tờ bốn góc và dáng đã duyệt

# (tên, ô cắt trên ảnh nguồn, tâm x, đỉnh y): cùng chỗ với ô đã dán vào khung/bieu-cam-linh-v4.png
MAT = (("Bình thường", (45, 50, 476, 480), 520, 60), ("Lịch sự", (551, 50, 982, 480), 1040, 60),
       ("Bối rối trước thương nhân", (1057, 50, 1488, 480), 1560, 60), ("Lo", (298, 540, 729, 970), 780, 570),
       ("Cười ngượng", (804, 540, 1235, 970), 1300, 570))


def main():
    goc = v2.Image.open(HERE / "gen/v5-linh-bieu-cam.png").convert("RGB")
    goc = keo(goc, DICH)
    rgba = v2.va_lo(gx.tach(goc), goc)
    tim = gx.HANG["linh"][3]
    to = v2.Image.new("RGB", (1920, 1080), gx.NEN)
    d = v2.ImageDraw.Draw(to)
    d.text((40, 28), "LINH", font=gx.font(46), fill=tim)
    d.text((40, 92), "Biểu cảm", font=gx.font(24), fill=gx.CHU)
    for ten, o, x, y in MAT:
        c = rgba.crop(o)
        to.paste(c, (x - c.width // 2, y), c)
        d.text((x, y + c.height + 8), ten, font=gx.font(24), fill=tim, anchor="ma")
    d.text((1890, 1056), "Ảnh AI, concept, duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(HERE / "bieu-cam-linh-v4.png")


if __name__ == "__main__":
    main()
