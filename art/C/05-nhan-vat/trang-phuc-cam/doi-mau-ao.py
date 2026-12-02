# Đổi màu quần áo sang tông xanh, giữ mặt, tóc, chi tiết cam. Chạy: python doi-mau-ao.py <nguồn> <đích>
# Vùng quần áo = pixel ít bão hòa (trắng, xám, đen) không thuộc nền, cộng chi tiết tím (đổi sang xanh).
# Chi tiết cam, da, tóc giữ nguyên. Vùng chữ logo góc dưới trái bỏ qua.
# shortcut: ngưỡng bão hòa cố định 0.25 và hue tím 230 tới 300 độ, sai nếu có vật xám lẫn nền sáng, kiểm bằng mặt nạ.
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

BANG = {
    'lam': [(0.0, (14, 26, 51)), (0.6, (31, 181, 214)), (0.9, (147, 217, 236)), (1.0, (240, 250, 255))],
    'cam': [(0.0, (43, 18, 8)), (0.6, (242, 107, 29)), (0.9, (255, 157, 85)), (1.0, (255, 246, 238))],
}
LOGO = (0, 920, 210, 993)  # x0, y0, x1, y1 theo ảnh 1200 x 993
HEAD = (250, 20, 385, 128)  # đầu và tóc, không đổi màu

def duo(lum, stops):
    xs = [s[0] for s in stops]
    return np.stack([np.interp(lum, xs, [c[k] for _, c in stops]) for k in range(3)], axis=-1)

def main(src, dst, bang='lam'):
    im = np.asarray(Image.open(src).convert('RGB'), dtype=np.float32) / 255.0
    mx, mn = im.max(-1), im.min(-1)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    lum = im @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
    hsv = np.asarray(Image.open(src).convert('RGB').convert('HSV'), dtype=np.float32)
    hue = hsv[..., 0] * 360 / 255

    sang = (lum > 0.9) & (sat < 0.1)
    lab, _ = ndimage.label(sang)
    bien = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    nen = np.isin(lab, bien[bien != 0])

    ao = (sat < 0.25) & ~nen
    tim = (hue > 230) & (hue < 300) & (sat > 0.25)
    vung = ao | tim
    x0, y0, x1, y1 = LOGO
    vung[y0:y1, x0:x1] = False
    hx0, hy0, hx1, hy1 = HEAD
    vung[hy0:hy1, hx0:hx1] = False

    out = np.where(vung[..., None], duo(lum, BANG[bang]) / 255.0, im)
    Image.fromarray((out * 255).round().astype(np.uint8)).save(dst)
    Image.fromarray((vung * 255).astype(np.uint8)).save(dst.replace('.png', '-mat-na.png'))
    print('ghi', dst, 'pixel vung', int(vung.sum()), 'tren', vung.size)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else 'lam')
