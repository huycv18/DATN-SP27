"""Đo độ chi tiết: phần trăm điểm ảnh là nét, chỉ tính vùng có vật (bỏ khoảng trời trống).
python -X utf8 -I do_chi_tiet.py [hình ...]"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage as nd

O = Path(__file__).resolve().parent
MAC = ["n2-vuong-mien-da-v4", "t3-cang-v4", "t2-xuong-v4", "n1-bai-xe-v7", "n3-kho-lanh-v4", "t1-ngu-dong-v4", "t4-khoang-neo-v4", "n4-khoang-may-scrapmaw-v5"]


def do(p):
    a = np.asarray(ImageOps.fit(Image.open(p).convert("L"), (1920, 1080), Image.LANCZOS)).astype(float)
    a = nd.gaussian_filter(a, 1)
    net = np.hypot(nd.sobel(a, 0), nd.sobel(a, 1)) / 4 > 7
    vat = nd.uniform_filter(net.astype(float), 121) > .04  # ô 121 px gần như không nét là trời trống
    o = nd.uniform_filter(net.astype(float), 121)[60::120, 60::120][vat[60::120, 60::120]]
    return net[vat].mean() * 100, np.percentile(o, 90) * 100, (~vat).mean() * 100


if __name__ == "__main__":
    print("nét TB %  chỗ dày nhất %  trống %")
    for m in sys.argv[1:] or [O / f"{x}.png" for x in MAC]:
        t, d, r = do(m)
        print(f"{t:7.1f} {d:12.1f} {r:11.0f}   {Path(m).stem}")
