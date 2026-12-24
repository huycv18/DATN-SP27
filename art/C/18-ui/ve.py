"""Bộ vẽ khung UI co giãn được (ART-56): nét mực rung, đường may, hạt giấy, bóng cứng. Không đọc ảnh nào.
Mọi thứ chạy dọc cạnh (độ rung, độ dày, nhịp may, hạt giấy) đều là hàm tuần hoàn chu kỳ L, đúng bằng cỡ ô lát. Nên cạnh lát bao nhiêu ô cũng liền, và nối đúng vào góc.
Đơn vị là px ở 1080p. S: số lần phóng khi vẽ."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
S = 4
MUC, NGA, NGA_BONG, NAVY, NAVY_BONG = "#1D2045", "#F3EFE6", "#CFC9DC", "#1B2050", "#141838"
CAM, CAM_BONG, CAM_SANG, OXY, CANH, NGUY, HONG, LAVENDER, CHU, CHU_PHU = "#F26B1D", "#C24A2C", "#FF8B45", "#62DDEB", "#FFF08A", "#FF6B6B", "#D6309B", "#8C89AB", "#EAF1FF", "#AAB6DC"
rgb = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
def rung(mam, L, bien=.8):
    """Độ lệch tuần hoàn chu kỳ L: vài sóng dài cho tay run chậm, vài sóng ngắn cho nét gai."""
    g = np.random.default_rng(mam); dai = np.arange(1, max(3, L // 42 + 1)); ngan = np.arange(L // 16, L // 9 + 1); k = np.r_[dai, ngan]; a = np.r_[g.uniform(.5, 1, len(dai)) / len(dai) ** .5, g.uniform(.12, .28, len(ngan)) / len(ngan) ** .5]; f = g.uniform(0, 2 * np.pi, len(k))
    return lambda x: bien * (a[:, None] * np.sin(2 * np.pi * k[:, None] * np.asarray(x).ravel()[None] / L + f[:, None])).sum(0).reshape(np.shape(x))
_hat = {}
def hat(L):
    """Hạt giấy L x L liền cả bốn mép, độ lệch chuẩn 1."""
    if L not in _hat: n = np.random.default_rng(L).normal(size=(L, L)); a = gaussian_filter(n, .8, mode="wrap"); b = gaussian_filter(n, 2.4, mode="wrap"); a = a / a.std() - .5 * b / b.std(); _hat[L] = a / a.std()
    return _hat[L]
class To:
    """Tờ vẽ w x h px. L: chu kỳ lát của cạnh. goc: cỡ góc 9-slice, kể cả lề."""
    def __init__(s, w, h, L=64, mam=1):
        s.w, s.h, s.L, s.mam = w, h, L, mam; s.X, s.Y = np.meshgrid((np.arange(w * S) + .5) / S, (np.arange(h * S) + .5) / S); s.c, s.a = np.zeros((h * S, w * S, 3)), np.zeros((h * S, w * S)); s.giay = np.zeros((h * S, w * S))
        s.r = [rung(mam * 10 + i, L) for i in range(6)]
    def phu(s, m, mau, a=1., giay=0.):
        """Phủ một lớp màu theo mặt nạ m. giay: độ đậm của hạt giấy trên lớp này."""
        m = np.clip(m, 0, 1) * a; o = m + s.a * (1 - m); s.c = np.where(o[..., None] > 0, (rgb(mau) * m[..., None] + s.c * (s.a * (1 - m))[..., None]) / np.maximum(o, 1e-9)[..., None], 0); s.a = o; s.giay = s.giay * (1 - m) + giay * m
    aa = staticmethod(lambda d: np.clip(.5 - d * S, 0, 1))      # d âm là trong
    def hop(s, x0, y0, x1, y1, r, run=1., dx=0, dy=0):
        """Khoảng cách tới hộp bo góc có cạnh rung, âm ở trong. dx, dy: dời cả hình."""
        X, Y = s.X - dx, s.Y - dy; t, v = (X - x0) / (x1 - x0), (Y - y0) / (y1 - y0); X = X - run * (s.r[0](Y) * (1 - t) + s.r[1](Y) * t); Y = Y - run * (s.r[2](s.X - dx) * (1 - v) + s.r[3](s.X - dx) * v)
        qx, qy = np.abs(X - (x0 + x1) / 2) - (x1 - x0) / 2 + r, np.abs(Y - (y0 + y1) / 2) - (y1 - y0) / 2 + r; return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r
    def phap(s, d): gy, gx = np.gradient(gaussian_filter(d, S)); n = np.hypot(gx, gy) + 1e-9; return gx / n, gy / n
    def net(s, d, day=2.6, mau=MUC, a=1.):
        """Nét mực dày mỏng theo tay, dày hơn ở phía khuất sáng (phải, dưới)."""
        nx, ny = s.phap(d); w = day / 2 * (1 + .16 * (nx + ny)) * (1 + .16 * s.r[4](s.X) + .16 * s.r[5](s.Y)); s.phu(s.aa(np.abs(d) - w), mau, a)
    def bong(s, d, mau, day=6): nx, ny = s.phap(d); s.phu(s.aa(d) * s.aa(-(d + day * np.maximum(0, .55 * nx + ny))), mau)      # mảng bóng cứng bên trong, sát cạnh dưới và phải
    def may(s, d, vung, sau=9, day=1.5, mau=MUC, a=.4, nhip=12, dac=.58):
        """Đường may nét đứt cách mép sau px. vung: (x0, y0, x1, y1) khoảng được may, chừa góc. Nhịp chia hết cho chu kỳ lát."""
        p = s.L / round(s.L / nhip); x0, y0, x1, y1 = vung; nx, ny = s.phap(d); ngang = np.abs(ny) > np.abs(nx); u = np.where(ngang, s.X, s.Y); trong = np.where(ngang, (s.X > x0) & (s.X < x1), (s.Y > y0) & (s.Y < y1)); g = np.abs(np.mod(u, p) - p / 2) - p * dac / 2; s.phu(s.aa(np.maximum(np.abs(d + sau) - day / 2, g)) * trong, mau, a)
    def tron(s, x, y, r, mau, a=1.): s.phu(s.aa(np.hypot(s.X - x, s.Y - y) - r), mau, a)
    def dinh(s, x, y, r=2.6, mau=MUC, a=.55): s.tron(x, y, r, mau, a)
    def da_giac(s, P):
        """Khoảng cách có dấu tới đa giác."""
        P = np.array(P, float); d = np.full(s.X.shape, 1e9); k = np.ones(s.X.shape)
        for (ax, ay), (bx, by) in zip(P, np.roll(P, -1, 0)):
            ex, ey = bx - ax, by - ay; wx, wy = s.X - ax, s.Y - ay; t = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1); d = np.minimum(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2); c = (s.Y >= ay, s.Y < by, ex * wy > ey * wx); k = np.where((c[0] & c[1] & c[2]) | (~c[0] & ~c[1] & ~c[2]), -k, k)
        return k * np.sqrt(d)
    def doan(s, P): return np.min([np.hypot(s.X - ax - (t := np.clip(((s.X - ax) * (bx - ax) + (s.Y - ay) * (by - ay)) / max(1e-9, (bx - ax) ** 2 + (by - ay) ** 2), 0, 1)) * (bx - ax), s.Y - ay - t * (by - ay)) for (ax, ay), (bx, by) in zip(P, P[1:])], 0)
    def xong(s):
        g = lambda v: v.reshape(s.h, S, s.w, S, -1).mean((1, 3)); a = g(s.a); c = g(s.c * s.a[..., None]) / np.maximum(a, 1e-6); H = hat(s.L); H = np.tile(H, (s.h // s.L + 1, s.w // s.L + 1))[:s.h, :s.w, None]
        c = np.clip(np.round(c + np.round(H * g(s.giay))), 0, 255); return Image.fromarray(np.dstack([c, np.round(a * 255)]).astype("uint8"))
def keo(im, w, h, slice_, S_=1):
    """Kéo khung như border-image của trình duyệt với repeat là round: góc giữ nguyên, cạnh và lòng lát số ô nguyên. w, h là cỡ cả hình, kể cả lề."""
    t, p, d, l = slice_; W, C = im.size; o = Image.new("RGBA", (w, h))
    def lat(vung, x, y, a, b):
        if a <= 0 or b <= 0: return
        n = im.crop(vung); nx, ny = (max(1, round(a / n.width)) if vung[0] == l and vung[2] == W - p else 1), (max(1, round(b / n.height)) if vung[1] == t and vung[3] == C - d else 1); q = Image.new("RGBA", (n.width * nx, n.height * ny)); [q.paste(n, (i * n.width, j * n.height)) for i in range(nx) for j in range(ny)]; o.paste(q.resize((a, b), Image.LANCZOS) if q.size != (a, b) else q, (x, y))
    X, Y = ((0, l, 0, l), (l, W - p, l, w - l - p), (W - p, W, w - p, p)), ((0, t, 0, t), (t, C - d, t, h - t - d), (C - d, C, h - d, d))
    for i, (x0, x1, x, a) in enumerate(X):
        for y0, y1, y, b in Y:
            if x1 > x0 and y1 > y0: lat((x0, y0, x1, y1), x, y, a, b)
    return o
