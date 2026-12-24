"""Tờ năm biểu cảm Linh đồ trạm, nửa người, 1920x1080.
Chạy trong chinh/: python -X utf8 ghep_bieu_cam_linh_v6.py   (ra bieu-cam-linh-v6.png)
"""
import sys
from pathlib import Path

import numpy as np
from scipy import ndimage

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ghep_v3 as v3  # noqa: E402,F401
from ghep_v3 import gx, v2  # noqa: E402

A, B = "gen/linh-v6-bc-a-1.png", "gen/linh-v6-bc-b-1.png"
CO_B = .84  # lượt 2 vẽ đầu to hơn lượt 1
# (tên, ảnh, x0, x1, miếng số buồng: trái, trên, phải, dưới, hệ số cỡ)
MAT = (("Bình thường", A, 0, 558, (379, 497, 447, 530), 1), ("Lịch sự", A, 558, 1228, (911, 497, 979, 530), 1),
       ("Bối rối trước thương nhân", A, 1228, 1774, (1546, 494, 1619, 532), 1),
       ("Lo", B, 100, 800, (502, 534, 580, 570), CO_B), ("Cười ngượng", B, 820, 1500, (1187, 534, 1266, 570), CO_B))


def tach_hinh(o, tam):
    """Tách nền cả ảnh rồi chỉ giữ mảng liền của hình nằm quanh cột tam."""
    rgba = v2.va_lo(gx.tach(o), o)
    a = np.array(rgba.getchannel("A"))
    nhan, n = ndimage.label(a > 128)
    cot = np.bincount(nhan[:, tam - 100:tam + 100].ravel(), minlength=n + 1)
    cot[0] = 0
    a[~ndimage.binary_dilation(nhan == cot.argmax(), iterations=2)] = 0
    rgba.putalpha(v2.Image.fromarray(a))
    return rgba


def main():
    hinh = []
    for ten, tep, trai, phai, so, co in MAT:
        o = v2.Image.open(HERE / tep).convert("RGB")
        rgba = tach_hinh(o, (trai + phai) // 2)
        hop = rgba.getchannel("A").point(lambda p: 255 * (p > 128)).getbbox()
        c = rgba.crop(hop)
        c = c.resize((round(c.width * co), round(c.height * co)), v2.Image.LANCZOS)
        goc_so = [((x - hop[0]) * co, (y - hop[1]) * co) for x, y in ((so[0], so[1]), (so[2], so[1]), (so[0], so[3]))]
        hinh.append((ten, c, goc_so))
    cao = min(c.height for _, c, _ in hinh)  # cùng một đường cắt
    assert cao >= 660, cao
    k = min(1, 1840 / sum(c.width for _, c, _ in hinh))
    ho = (1880 - sum(c.width for _, c, _ in hinh) * k) / 4
    tim = gx.HANG["linh"][3]
    to = v2.Image.new("RGB", (1920, 1080), gx.NEN)
    d = v2.ImageDraw.Draw(to)
    d.text((40, 28), "LINH", font=gx.font(46), fill=tim)
    d.text((40, 92), "Biểu cảm, đồ trạm", font=gx.font(24), fill=gx.CHU)
    x, y = 20, (1080 - round(cao * k)) // 2 + 30
    for ten, c, so in hinh:
        c = c.crop((0, 0, c.width, cao))
        c = c.resize((round(c.width * k), round(cao * k)), v2.Image.LANCZOS)
        to.paste(c, (round(x), y), c)
        gx.so_buong(to, "05-A", *[(x + px * k, y + py * k) for px, py in so])
        d.text((x + c.width / 2, y + c.height + 14), ten, font=gx.font(24), fill=tim, anchor="ma")
        x += c.width + ho
    d.text((1890, 1056), "Ảnh AI, concept, duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(HERE / "bieu-cam-linh-v6.png")


if __name__ == "__main__":
    main()
