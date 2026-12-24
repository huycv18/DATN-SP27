"""Khử ánh xanh lá còn sót sau khi cắt nền, dùng chung cho mọi tranh. python -B -X utf8 khu_xanh.py vung/cat/a.png ...
Kênh xanh lá không được vượt trung bình đỏ và lam quá 9 bậc. Đèn vàng, cam và tường nhiều màu không bị đụng vì chúng không vượt mức đó hoặc ngả đỏ rõ."""
import sys, numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import distance_transform_edt
def khu(im):
    a = np.asarray(im.convert("RGBA")).astype(float); r, g, b, al = (a[..., i] for i in range(4)); xa = distance_transform_edt(al > 128); am = np.clip((r - b - 25) / 30, 0, 1); tran = (r + b) / 2 + np.where(xa < 9, 1, 9) + am * 60; xau = (g > tran + 2) & (al > 40); a[..., 1] = np.minimum(g, tran); return Image.fromarray(np.uint8(a + .5)), xau.sum()
if __name__ == "__main__":
    for f in map(Path, sys.argv[1:]):
        o, n = khu(Image.open(f)); assert khu(o)[1] == 0
        if n: o.save(f)
        print(f.stem, n, "điểm đã sửa")
