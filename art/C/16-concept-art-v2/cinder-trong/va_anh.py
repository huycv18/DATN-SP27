"""Lấp một mảng ảnh bằng mảng bên cạnh dời đi (dx, dy), chỉnh màu mềm theo viền để không thấy mép."""
import numpy as np
from scipy.ndimage import binary_dilation, gaussian_filter
from PIL import Image, ImageDraw


def va(im, da, doi, mo=14, vien=16, tru=()):
    """tru: vùng còn vật cũ, không lấy màu ở viền."""
    m = Image.new("L", im.size); ImageDraw.Draw(m).polygon(da, fill=255); xs, ys = zip(*da); L = vien + 3 * mo + 4
    o = (max(0, int(min(xs)) - L), max(0, int(min(ys)) - L), min(im.width, int(max(xs)) + L), min(im.height, int(max(ys)) + L)); m = np.asarray(m.crop(o)) > 0
    a, t = (np.asarray(im.crop((o[0] + x, o[1] + y, o[2] + x, o[3] + y))).astype(float) for x, y in ((0, 0), doi)); d = a - t
    v = binary_dilation(m, iterations=vien) & ~binary_dilation(m, iterations=2) & (np.abs(gaussian_filter(d, (2, 2, 0))).max(2) < 26); b = Image.new("L", im.size); [ImageDraw.Draw(b).polygon(q, fill=255) for q in tru]; v &= np.asarray(b.crop(o)) == 0; assert v.sum() > 50, "viền không khớp"
    n = gaussian_filter(v.astype(float), mo) + 1e-6; s = np.stack([gaussian_filter(d[..., i] * v, mo) / n for i in range(3)], 2); w = gaussian_filter(binary_dilation(m, iterations=1).astype(float), 1)[..., None]
    im.paste(Image.fromarray((a + (t + s - a) * w).clip(0, 255).astype("uint8")), o[:2])
