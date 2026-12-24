"""Viền vùng chơi bất kỳ: một vòng ngoài và các vòng lỗ (khoảng đen nằm lọt giữa map), góc lõm và ngách hẹp đều được. Đơn vị u.
Khoảng cách có dấu: dương là ở ngoài vùng chơi, âm là ở trong. python -X utf8 vien.py để tự kiểm."""
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, map_coordinates

class Vien:
    O = .2      # cỡ ô của lưới tra nhanh, chỉ dùng để làm mờ
    def __init__(s, ngoai, lo=()):
        s.vong = [[tuple(map(float, p)) for p in v] for v in (ngoai, *lo)]; s.a, s.b = (np.array(q) for q in zip(*((p, q) for v in s.vong for p, q in zip(v, v[1:] + v[:1]))))
        s.x0, s.y0 = s.a.min(0); s.x1, s.y1 = s.a.max(0); s.luoi = None
    def cach(s, x, y):
        """Khoảng cách có dấu, tính đúng tới từng cạnh. Dùng để đo và để đặt mảnh vỡ."""
        p = np.stack([np.ravel(x), np.ravel(y)], 1).astype(float); e = s.b - s.a; d = np.full(len(p), np.inf); trong = np.zeros(len(p), bool)
        for i in range(0, len(p), 4000):
            q = p[i:i + 4000, None] - s.a; t = np.clip((q * e).sum(2) / np.maximum((e * e).sum(1), 1e-12), 0, 1); d[i:i + 4000] = np.sqrt(((q - t[..., None] * e) ** 2).sum(2)).min(1)
            y_ = p[i:i + 4000, None, 1]; cat = (s.a[:, 1] > y_) != (s.b[:, 1] > y_); xc = s.a[:, 0] + (y_ - s.a[:, 1]) * e[:, 0] / np.where(e[:, 1] == 0, 1, e[:, 1]); trong[i:i + 4000] = (cat & (p[i:i + 4000, None, 0] < xc)).sum(1) % 2
        return np.where(trong, -d, d).reshape(np.shape(x))
    def cach_nhanh(s, x, y, le=14):
        """Khoảng cách tra trên lưới, sai tối đa một ô. Dùng cho hàng triệu điểm ảnh."""
        if s.luoi is None:
            w, h = (int((b - a + 2 * le) / s.O) + 1 for a, b in ((s.x0, s.x1), (s.y0, s.y1))); im = Image.new("1", (w, h)); d = ImageDraw.Draw(im)
            for i, v in enumerate(s.vong): d.polygon([((a - s.x0 + le) / s.O, (b - s.y0 + le) / s.O) for a, b in v], fill=int(i == 0))
            m = np.asarray(im); s.luoi = ((distance_transform_edt(~m) - distance_transform_edt(m)) * s.O).astype(np.float32)
        return map_coordinates(s.luoi, [(np.asarray(y) - s.y0 + le) / s.O, (np.asarray(x) - s.x0 + le) / s.O], order=1, mode="nearest")
    def di_doc(s):
        """Từng cạnh của mọi vòng: điểm đầu, hướng đi, hướng ra ngoài vùng chơi, dài. Lần lượt theo vòng."""
        for v in s.vong:
            r = []
            for a, b in zip(v, v[1:] + v[:1]):
                L = float(np.hypot(b[0] - a[0], b[1] - a[1]))
                if L < 1e-9: continue
                u = ((b[0] - a[0]) / L, (b[1] - a[1]) / L); n = (-u[1], u[0]); e = min(.01, L / 4); g = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
                r.append((a, u, n if s.cach([g[0] + n[0] * e], [g[1] + n[1] * e])[0] > 0 else (-n[0], -n[1]), L))
            yield r

def bien(p, buoc=.2):
    """Các điểm dày dọc theo chu vi một đa giác."""
    return np.concatenate([np.linspace(a, b, max(2, int(np.hypot(b[0] - a[0], b[1] - a[1]) / buoc) + 1), endpoint=False) for a, b in zip(p, list(p[1:]) + [p[0]])])

if __name__ == "__main__":
    v = Vien([(0, 0), (10, 0), (10, 10), (6, 10), (6, 4), (4, 4), (4, 10), (0, 10)], [[(1, 1), (3, 1), (3, 3), (1, 3)]])      # chữ U có góc lõm, thêm một lỗ
    assert np.allclose(v.cach([5, 5, 5, 2, 9, -3], [2, 5, 9, 2, 9, -4]), [-2, 1, 1, 1, -1, 5]); r = np.random.default_rng(1).uniform(-4, 14, (4000, 2)); assert np.abs(v.cach(*r.T) - v.cach_nhanh(*r.T)).max() < .3
    for vong in v.di_doc():
        for a, u, n, L in vong: assert v.cach([a[0] + u[0] * L / 2 + n[0] * .1], [a[1] + u[1] * L / 2 + n[1] * .1])[0] > 0
    print("ổn")
