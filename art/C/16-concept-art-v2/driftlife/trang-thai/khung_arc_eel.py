"""Khung bảy dáng Arc Eel nhìn xiên 45 độ từ trên xuống, để khóa dáng trước khi sinh ảnh. python -X utf8 khung_arc_eel.py -> khung/arc-eel.png, khung/arc-eel-den.png"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
T = Path(__file__).resolve().parent
U, W, H, K = 232, 1672, 941, 3                    # px mỗi u, khổ ảnh sinh, phóng khi vẽ
THAN, BUNG, MAO, VACH = (58, 66, 140), (226, 222, 214), (190, 214, 232), (216, 230, 240)
# tên: tâm ô, điểm đi qua (x phải, y ra xa, z lên) từ đầu tới đuôi, dài (u), mào dựng 0 đến 1, màu mào, há miệng, hướng lưng
DANG = {
    "binh-thuong": ((225, 235), [(0, 0, 0), (.3, .22, 0), (.62, .1, 0), (.95, -.22, 0), (1.3, .02, 0), (1.62, .3, 0), (1.85, .25, 0)], 2, .3, MAO, 0),
    "canh-giac": ((640, 235), [(-.28, -.1, .74), (-.02, 0, .82), (.16, .05, .55), (.12, .05, .15), (.35, -.05, 0), (.72, .1, 0), (1.05, -.1, 0), (1.3, 0, 0)], 2, 1, (222, 246, 255), 0),
    "bao-lao-can": ((1050, 235), [(-.2, 0, .1), (.15, .05, .14), (.5, .12, .08), (.42, .4, 0), (0, .5, 0), (-.05, .78, 0), (.4, .86, 0), (.62, 1.1, 0)], 2, .7, (255, 201, 60), 1),
    "bao-phong-dien": ((1455, 235), [(.32 * np.cos(a), .32 * np.sin(a), 0) for a in np.linspace(3.5, 3.5 + 5.9, 14)], 2, 1, (224, 72, 60), 0),
    "te-liet": ((225, 700), [(-.3, 0, -.25), (-.36, 0, .15), (-.22, 0, .5), (.08, 0, .62), (.36, 0, .48), (.46, 0, .15), (.44, 0, -.3)], 1.75, 1, MAO, 0, (-.85, 0, .5)),
    "bi-bat": ((640, 700), [(1.15, .75, .1), (.8, .5, .05), (.4, .22, 0), (0, -.08, 0), (-.25, -.3, 0), (-.5, -.28, 0), (-.5, -.05, 0), (-.3, .02, 0)], 2, .3, MAO, 1),
}
chieu = lambda p: np.stack([p[..., 0], -(p[..., 1] + p[..., 2]) * .7071], -1)


def cong(d, dai, n=260):
    """Đường cong trơn qua các điểm, chia đều, dài đúng `dai` u."""
    d = np.array(d, float); p = np.vstack([2 * d[0] - d[1], d, 2 * d[-1] - d[-2]]); q = []
    for i in range(1, len(p) - 2):
        t = np.linspace(0, 1, 60)[:, None]; a, b, c, e = p[i - 1:i + 3]
        q.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t ** 2 + (3 * b - a - 3 * c + e) * t ** 3))
    q = np.vstack(q); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    q = np.stack([np.interp(np.linspace(0, s[-1], n), s, q[:, k]) for k in range(3)], 1); return q * dai / s[-1]


BK = lambda t: np.interp(t, [0, .04, .12, .2, .5, .8, 1], [.045, .085, .11, .1, .1, .06, .008])      # bán kính thân


def ve(v, tam, q, mao, mau, ha, den, doan=((0, 1),), lung=(0, 0, 1)):
    n = len(q); t = np.linspace(0, 1, n); m = chieu(q); o = np.array(tam) - (m.min(0) + m.max(0)) / 2 * U
    P = lambda p: tuple((chieu(np.asarray(p, float)) * U + o) * K); r = BK(t); viec = []
    c = lambda x, bk, mau: v.ellipse((x[0] - bk, x[1] - bk, x[0] + bk, x[1] + bk), fill=mau)
    for a, b in doan:
        for i in range(int(a * n), int(b * n)): viec.append((-q[i][1] + q[i][2] * .3, i))
    if not den:
        for _, i in viec: c(P(q[i]), (r[i] * U + 3) * K, (24, 26, 56))
    for _, i in sorted(viec):
        x = P(q[i]); R = r[i] * U * K
        if den: c(x, R, 0); continue
        c((x[0], x[1] + R * .12), R * .9, BUNG); c((x[0], x[1] - R * .12), R * .9, THAN)
    if not den:                                   # hai hàng vạch dọc lưng
        for _, i in viec:
            if .22 < t[i] < .85 and i // 7 % 2:
                x = P(q[i]); R = r[i] * U * K; h = chieu(q[min(i + 2, n - 1)] - q[max(i - 2, 0)]); h = np.array([-h[1], h[0]]) / (np.linalg.norm(h) + 1e-9)
                for k in (-.3, .3): c((x[0] + h[0] * R * k, x[1] - R * .3 + h[1] * R * k), R * .13, VACH)
    if doan[0][0] == 0:
        lui = lambda i: (q[min(i + 14, n - 1)] - q[i]) / (np.linalg.norm(q[min(i + 14, n - 1)] - q[i]) + 1e-9)
        len_ = np.array(lung, float)
        for i, cao in ((34, .22), (24, .32), (12, .42)):
            g = q[i] + len_ * r[i] * .7; l = lui(i); huong = len_ * mao + l * (1.1 - mao * .75); huong /= np.linalg.norm(huong)
            v.polygon([P(q[i - 9] + len_ * r[i] * .7), P(g + huong * cao), P(q[min(i + 9, n - 1)] + len_ * r[i] * .6)], fill=0 if den else mau)
        if ha:                                    # hàm dưới há
            l = -lui(0); v.polygon([P(q[14]), P(q[0] + l * .1 + [0, -.05, -.17]), P(q[5] + [0, 0, -.06])], fill=0 if den else BUNG)
        if not den: x = P(q[9] + [0, -.05, .03]); c(x, 5 * K, (240, 246, 250))


def khung(den=False):
    to = Image.new("RGB", (W * K, H * K), (157, 179, 154)); v = ImageDraw.Draw(to)
    for tam, d, dai, mao, mau, ha, *lung in DANG.values(): ve(v, tam, cong(d, dai), mao, mau, ha, den, lung=lung[0] if lung else (0, 0, 1))
    # chết: bốn khúc rời, trôi xa nhau, kèm mẫu chết
    q = cong([(0, 0, 0), (.35, .2, 0), (.8, 0, 0), (1.25, -.18, 0), (1.7, .1, 0)], 2); doan = ((0, .2), (.24, .44), (.5, .7), (.76, 1)); lech = ((-.02, .3, 0), (.0, .62, 0), (-.02, .1, 0), (-.12, .72, 0))
    for (a, b), l in zip(doan, lech):
        p = q + np.array(l); m = chieu(p); g = np.array((1040, 760)) + (m.min(0) + m.max(0)) / 2 * U; ve(v, g, p, .3, (150, 160, 176), 0, den, ((a, b),))
    x, y = 1470, 790; v.rounded_rectangle([k * K for k in (x - 34, y - 26, x + 34, y + 26)], 14 * K, fill=0 if den else (150, 170, 190))
    return to.resize((W, H), Image.LANCZOS)


if __name__ == "__main__":
    khung().save(T / "khung/arc-eel.png"); khung(True).save(T / "khung/arc-eel-den.png")
