"""Giả lập shader nén thị giác theo lớp (ky-thuat.md mục 2.8) lên ảnh demo GPT.

Engine sẽ áp _Contrast, _Saturation, _Blur cho từng lớp sâu. Ảnh GPT là ảnh vẽ, không tách lớp,
nên script dùng khung Claude làm mặt nạ lớp sâu và áp nén tương phản, bão hòa trong mặt nạ đó.
Dùng: python -I gia-lap-shader-lop.py <thư mục khung có do-*.png> <ảnh vào> <ảnh ra> [độ dốc tương phản, mặc định 0,8]
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter


def main():
    d, src, dst = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
    slope = float(sys.argv[4]) if len(sys.argv) > 4 else .8
    L = lambda m: np.asarray(Image.open(d / f'do-{m}.png').convert('L'), float) / 255
    deep, play, bg, sky = L('deep'), L('play'), L('bg'), L('sky')
    pm = np.abs(play - sky) > .03
    dm = (np.abs(deep - bg) > .01) & ~pm
    # mặt nạ mềm, không để lộ đường cắt
    mask = Image.fromarray((dm * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(6))
    m = np.asarray(mask, float)[..., None] / 255
    im = Image.open(src).convert('RGB').resize((deep.shape[1], deep.shape[0]), Image.LANCZOS)
    a = np.asarray(im, float) / 255
    lum = a @ np.array([.299, .587, .114])
    mean = (lum * m[..., 0]).sum() / m[..., 0].sum()
    gray = lum[..., None]
    sat = gray + (a - gray) * .8                      # bão hòa giảm thêm 20%
    con = mean + (sat - mean) * slope                  # nén tương phản quanh độ sáng trung bình lớp sâu
    out = a * (1 - m) + con * m
    Image.fromarray((np.clip(out, 0, 1) * 255).astype('uint8')).save(dst)
    print(f'da ap: do doc tuong phan {slope}, bao hoa 0,8, trong mat na lop sau ({dm.mean():.0%} khung hinh)')


if __name__ == '__main__':
    main()
