"""Đo độ nổi của lớp sâu so với lớp chơi trên ảnh demo (cổng de-xuat-he-thong-lop-sau.md mục 2d).

Dùng: python -I do-do-noi-lop.py <thư mục có do-deep.png, do-play.png, do-bg.png>
Ảnh render từ canh.html với #deep (chỉ lớp sâu), #play (chỉ lớp chơi và HUD), #bg (nền trời có sương), #sky (nền trời không sương), thêm -ns để tắt sao.
Thêm đối số thứ hai là ảnh cuối (GPT) thì đo trên ảnh đó, dùng khung làm mặt nạ.
Bỏ vùng HUD. Phần dư của mỗi lớp = chỉ số của ảnh lớp đó trừ ảnh nền.
Đạt khi mật độ cạnh lớp sâu ≤ 20% lớp chơi và tương phản ≤ 22%. Trần hiệu chỉnh theo ảnh GPT v5 Lead chê nổi quá (28%, 32%), lấy khoảng 70% số đó.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

HUD = [(100, 40, 700, 360), (790, 40, 1130, 130), (1370, 40, 1860, 120), (1640, 220, 1850, 300), (720, 920, 1200, 1040),
       (100, 960, 330, 1020), (1720, 960, 1850, 1020), (0, 770, 220, 830), (1720, 380, 1910, 420), (1100, 1045, 1920, 1080)]


def lum(p):
    return np.asarray(Image.open(p).convert('L'), float) / 255


def metrics(a, mask):
    gy, gx = np.gradient(a)
    g = np.hypot(gx, gy)
    return g[mask].mean(), a[mask].std()


def do_anh_cuoi(d, final):
    """Đo trên ảnh cuối (GPT) bằng mặt nạ lấy từ khung: điểm nào thuộc lớp sâu, điểm nào thuộc lớp chơi."""
    deep, play, bg, sky = (lum(d / f'do-{m}.png') for m in ('deep', 'play', 'bg', 'sky'))
    im = Image.open(final).convert('L').resize((deep.shape[1], deep.shape[0]), Image.LANCZOS)
    a = np.asarray(im, float) / 255
    hud = np.zeros(deep.shape, bool)
    for x0, y0, x1, y1 in HUD:
        hud[y0:y1, x0:x1] = True
    pm = (np.abs(play - sky) > .03) & ~hud
    dm = (np.abs(deep - bg) > .01) & ~pm & ~hud
    gy, gx = np.gradient(a)
    g = np.hypot(gx, gy)
    # tương phản cục bộ: độ lệch chuẩn trong ô 16 px, lấy trung bình theo mặt nạ
    k = 16
    h, w = (a.shape[0] // k) * k, (a.shape[1] // k) * k
    blk = a[:h, :w].reshape(h // k, k, w // k, k).std(axis=(1, 3))
    def blk_mean(m):
        mm = m[:h, :w].reshape(h // k, k, w // k, k).mean(axis=(1, 3)) > .6
        return blk[mm].mean(), mm.sum()
    cd, nd = blk_mean(dm)
    cp, np_ = blk_mean(pm)
    re, rc = g[dm].mean() / g[pm].mean(), cd / cp
    print(f'anh cuoi {Path(final).name}: o lop sau {nd}, o lop choi {np_}')
    print(f'  mat do canh lop sau / lop choi {re:.0%} (tran 20%) {"DAT" if re <= .20 else "KHONG DAT"}')
    print(f'  tuong phan cuc bo lop sau / lop choi {rc:.0%} (tran 22%) {"DAT" if rc <= .22 else "KHONG DAT"}')
    return re <= .20 and rc <= .22


def main():
    d = Path(sys.argv[1])
    if len(sys.argv) > 2:
        return do_anh_cuoi(d, sys.argv[2])
    deep, play, bg = (lum(d / f'do-{m}.png') for m in ('deep', 'play', 'bg'))
    mask = np.ones(deep.shape, bool)
    for x0, y0, x1, y1 in HUD:
        mask[y0:y1, x0:x1] = False
    # đo trên ảnh hiệu (lớp trừ nền): sương phủ đều làm lệch tổng nhưng không tạo cạnh trên ảnh hiệu
    ed, cd = metrics(deep - bg, mask)
    ep, cp = metrics(play - bg, mask)
    re, rc = ed / ep, cd / cp
    print(f'mat do canh: lop sau {ed:.4f}  lop choi {ep:.4f}  ti le {re:.0%}  (tran 20%) {"DAT" if re <= .20 else "KHONG DAT"}')
    print(f'tuong phan:  lop sau {cd:.4f}  lop choi {cp:.4f}  ti le {rc:.0%}  (tran 22%) {"DAT" if rc <= .22 else "KHONG DAT"}')
    assert ep > 0, 'lop choi phai co noi dung'
    return re <= .20 and rc <= .22


if __name__ == '__main__':
    sys.exit(0 if main() else 1)
