"""Bộ vẽ mực cho UI: nét navy hơi rung, mảng màu phẳng, bóng cứng đổi sắc, đường may, chấm gạch nhỏ, hạt giấy.

Theo C/15-style-citizen-sleeper/style-chung.md. Toạ độ 1x (1080p), vẽ ở S lần rồi thu nhỏ.
"""
import math
import random

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

S = 3

MUC = "#1E2350"          # mực navy, không đen
OFF = "#F3EFE6"          # trắng theo style
OFF_BONG = "#C7C2DC"     # bóng của trắng: xanh tím trầm
NAVY = "#232A5A"
NAVY_BONG = "#171B40"
CAM = "#F26B1D"
CAM_BONG = "#CC4A35"
CYAN = "#46C4DA"
CYAN_BONG = "#2F86B6"
VANG = "#F2B431"
VANG_BONG = "#D07F33"
DO = "#CB3734"
DO_BONG = "#A62C5C"
XAM = "#ACA9C0"
XAM_BONG = "#8E89AB"
TUI = "#9AA6CC"
TUI_BONG = "#7272A8"
HONG = "#D6309B"
HONG_BONG = "#A22A8C"


def rgb(c, a=255):
    c = c.lstrip("#")
    return (int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), a)


def _don_vi(x, y):
    n = math.hypot(x, y) or 1
    return x / n, y / n


def duong(pts, r=10, phong=0.0):
    """Đa giác (thuận chiều kim đồng hồ trên màn) thành đường kín mềm: góc bo nhẹ, cạnh phồng `phong` px."""
    n = len(pts)
    rr = r if isinstance(r, (list, tuple)) else [r] * n
    vao, ra = [], []
    for i in range(n):
        p0, p1, p2 = pts[i - 1], pts[i], pts[(i + 1) % n]
        u = _don_vi(p0[0] - p1[0], p0[1] - p1[1])
        v = _don_vi(p2[0] - p1[0], p2[1] - p1[1])
        d0 = min(rr[i], math.dist(p0, p1) / 2)
        d1 = min(rr[i], math.dist(p2, p1) / 2)
        vao.append((p1[0] + u[0] * d0, p1[1] + u[1] * d0))
        ra.append((p1[0] + v[0] * d1, p1[1] + v[1] * d1))

    def bezier(a, c, b, buoc):
        for k in range(buoc):
            t = k / buoc
            yield ((1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0],
                   (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1])

    out = []
    for i in range(n):
        j = (i + 1) % n
        out += bezier(vao[i], pts[i], ra[i], 10)
        a, b = ra[i], vao[j]
        L = math.dist(a, b)
        if L < 0.5:
            continue
        nx, ny = _don_vi(b[1] - a[1], -(b[0] - a[0]))  # pháp tuyến ra ngoài
        c = ((a[0] + b[0]) / 2 + nx * phong * 2, (a[1] + b[1]) / 2 + ny * phong * 2)
        out += bezier(a, c, b, max(2, int(L / 3)))
    return out


def hop(x, y, w, h, r=10, phong=0.0):
    return duong([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], r, phong)


def tron(cx, cy, r, n=64):
    return [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n)) for i in range(n)]


def _lay_deu(path, buoc, kin):
    pts = list(path) + ([path[0]] if kin else [])
    out, du = [pts[0]], 0.0
    for a, b in zip(pts, pts[1:]):
        L = math.dist(a, b)
        d = buoc - du
        while d <= L:
            t = d / L
            out.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
            d += buoc
        du = L - (d - buoc)
    return out


def _nhieu(n, chu_ky, rnd):
    """Nhiễu mượt 1 chiều trong [-1, 1], nút cách nhau chu_ky mẫu."""
    nut = [rnd.uniform(-1, 1) for _ in range(n // chu_ky + 3)]
    out = []
    for i in range(n):
        k, t = divmod(i / chu_ky, 1)
        k = int(k)
        t = t * t * (3 - 2 * t)
        out.append(nut[k] * (1 - t) + nut[k + 1] * t)
    return out


class Ve:
    def __init__(self, w, h, le=14, seed=7):
        self.w, self.h, self.le = w, h, le
        self.size = ((w + 2 * le) * S, (h + 2 * le) * S)
        self.im = Image.new("RGBA", self.size)
        self.rnd = random.Random(seed)

    def _p(self, pts):
        return [((x + self.le) * S, (y + self.le) * S) for x, y in pts]

    def mat_na(self, path):
        m = Image.new("L", self.size, 0)
        ImageDraw.Draw(m).polygon(self._p(path), fill=255)
        return m

    def to_mau(self, mask, mau, a=255):
        bb = mask.getbbox()
        if not bb:
            return
        lop = Image.new("RGBA", (bb[2] - bb[0], bb[3] - bb[1]), rgb(mau))
        lop.putalpha(mask.crop(bb).point(lambda v: v * a // 255))
        self.im.alpha_composite(lop, bb[:2])

    def to(self, path, mau, a=255):
        self.to_mau(self.mat_na(path), mau, a)

    def bong_do(self, path, dx=4, dy=6, a=110):
        """Bóng đổ cứng xuống dưới phải."""
        self.to([(x + dx, y + dy) for x, y in path], NAVY_BONG, a)

    def bong_khoi(self, path, mau, dx=6, dy=8, a=255):
        """Mảng bóng liền một khối ở phía xa nguồn sáng (dưới phải), mép cứng."""
        m = self.mat_na(path)
        lech = Image.new("L", self.size, 0)
        lech.paste(m, (-dx * S, -dy * S))
        self.to_mau(ImageChops.subtract(m, lech), mau, a)

    def net(self, path, rong=2.6, mau=MUC, kin=True, dut=1, rung=0.55, a=255):
        """Nét mực: rung nhẹ, dày hơn ở phía khuất, có chỗ đứt."""
        pts = _lay_deu(path, 0.6, kin)
        n = len(pts)
        o1, o2, w1 = _nhieu(n, 45, self.rnd), _nhieu(n, 9, self.rnd), _nhieu(n, 70, self.rnd)
        bo = set()
        for _ in range(dut):
            if n > 250:
                k = self.rnd.randrange(30, n - 30)
                bo.update(range(k, k + self.rnd.randrange(5, 9)))
        m = Image.new("L", self.size, 0)
        d = ImageDraw.Draw(m)
        for i, (x, y) in enumerate(pts):
            if i in bo:
                continue
            a0, a1 = pts[(i - 3) % n if kin else max(0, i - 3)], pts[(i + 3) % n if kin else min(n - 1, i + 3)]
            nx, ny = _don_vi(a1[1] - a0[1], -(a1[0] - a0[0]))
            lech = o1[i] * rung + o2[i] * rung * 0.45
            day = rong * (1 + 0.22 * w1[i]) * (1 + 0.28 * max(-0.6, (nx + ny) * 0.707) if kin else 1)
            if not kin:
                day *= min(1.0, 0.45 + min(i, n - 1 - i) / 12)  # đầu nét vuốt nhọn
            px, py, r = (x + nx * lech + self.le) * S, (y + ny * lech + self.le) * S, day * S / 2
            d.ellipse((px - r, py - r, px + r, py + r), fill=255)
        self.to_mau(m, mau, a)

    def gach(self, p0, p1, rong=1.8, mau=MUC, a=255):
        self.net([p0, p1], rong, mau, kin=False, dut=0, a=a)

    def may(self, path, mau=MUC, a=120, net=7, ho=5, rong=1.4, kin=True):
        """Đường may nét đứt."""
        pts = _lay_deu(path, 1.0, kin)
        for i in range(0, len(pts) - net, net + ho):
            self.net(pts[i:i + net], rong, mau, kin=False, dut=0, rung=0.2, a=a)

    def cham_gach(self, x, y, mau=MUC, a=170, so=4, dai=9):
        """Cụm gạch ngắn ở góc sâu nhất."""
        for i in range(so):
            x0 = x + i * 4.2
            L = dai * (1 - 0.16 * i)
            self.gach((x0, y), (x0 + L * 0.62, y - L * 0.78), 1.25, mau, a)

    def dau_x(self, x, y, s=3, mau=MUC, a=140):
        self.gach((x - s, y - s), (x + s, y + s), 1.2, mau, a)
        self.gach((x - s, y + s), (x + s, y - s), 1.2, mau, a)

    def cham(self, x, y, r=1.3, mau=MUC, a=150):
        self.to(tron(x, y, r, 10), mau, a)

    def oc(self, x, y, r=4.2, mat=OFF_BONG):
        """Đinh tán hai vòng như trên hộp ngực bộ đồ."""
        self.to(tron(x, y, r, 24), mat)
        self.net(tron(x, y, r, 24), 1.4, dut=0, rung=0.15)
        self.cham(x + 0.5, y + 0.6, r * 0.34, MUC, 190)
        self.cham(x - r * 0.32, y - r * 0.36, r * 0.26, "#FFFFFF", 255)

    def mo_dan(self, path, mau, goc=(1.0, 1.0), tu=0.55, a=150):
        """Chuyển màu mềm ở một phía của mảng (chỉ dùng một hai chỗ)."""
        m = self.mat_na(path)
        bb = m.getbbox()
        if not bb:
            return
        w, h = bb[2] - bb[0], bb[3] - bb[1]
        gx, gy = np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h))
        t = (gx * goc[0] + gy * goc[1]) / (goc[0] + goc[1])
        g = Image.fromarray((np.clip((t - tu) / (1 - tu), 0, 1) * 255).astype(np.uint8))
        lop = Image.new("L", self.size, 0)
        lop.paste(g, bb[:2])
        self.to_mau(ImageChops.multiply(m, lop), mau, a)

    def soc(self, mask, mau, a=255, buoc=14, rong=6):
        """Sọc chéo cắt trong mặt nạ."""
        m = Image.new("L", self.size, 0)
        d = ImageDraw.Draw(m)
        W, H = self.size
        for x in range(-H, W, buoc * S):
            d.polygon([(x, H), (x + rong * S, H), (x + rong * S + H, 0), (x + H, 0)], fill=255)
        self.to_mau(ImageChops.multiply(m, mask), mau, a)

    def xong(self, hat=1.0):
        im = self.im.resize((self.size[0] // S, self.size[1] // S), Image.LANCZOS)
        return hat_giay(im, hat)


_HAT = {}


def hat_giay(im, manh=1.0):
    """Hạt giấy mịn trên phần có màu."""
    key = im.size
    if key not in _HAT:
        g = np.random.default_rng(11)
        w, h = im.size
        min_ = g.normal(0, 1, (h, w))
        to_ = np.array(Image.fromarray((g.random((h // 6 + 1, w // 6 + 1)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), float)
        nho = np.array(Image.fromarray(np.clip(min_ * 40 + 128, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6)), float) - 128
        _HAT[key] = nho * 0.22 + (to_ - 128) * 0.035
    a = np.array(im.convert("RGBA")).astype(float)
    a[..., :3] += _HAT[key][..., None] * manh
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA")
