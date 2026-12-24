"""Buồng, dây kéo và ống chia Oxy vẽ bằng code cho tờ ART-49. Mọi thứ đo bằng U px mỗi u, máy quay xiên 45 độ."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

GOC = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(GOC / "cinder-trong"))
from vat_buong import buong  # noqa: E402

MUC = (30, 35, 69)
VONG = {"giua": (594, 172), "tren": (582, 118), "duoi": (596, 226)}  # chỗ hàn vòng móc ở đầu buồng, trên ảnh 331 px mỗi u


def huong(goc, dai, U):
    """Đoạn dài `dai` u trên mặt bay, góc `goc` độ so với ngang màn hình, ra px màn hình."""
    r = np.radians(goc)
    return np.array([np.cos(r), -np.sin(r) * np.sqrt(.5)]) * dai * U


def lop(to, viec, k=4):
    """Vẽ ở cỡ k lần rồi thu nhỏ, cho nét mịn."""
    m = Image.new("RGBA", (to.width * k, to.height * k))
    viec(ImageDraw.Draw(m), k)
    to.alpha_composite(m.resize(to.size, Image.BOX))


def buong_troi(U):
    """Buồng còn chạy, bỏ bóng đổ sàn vì đang trôi. Trả (ảnh, hệ số so với ảnh 331 px mỗi u)."""
    h, _ = buong("linh", 331)
    a = np.asarray(h).copy()
    # bóng là mảng phẳng một màu nằm ngoài chân buồng
    m = Image.new("L", h.size, 0)
    rgb = h.convert("RGB")
    for p in ((620, 290), (450, 440), (300, 545), (140, 575), (172, 592)):
        t = rgb.copy()
        ImageDraw.floodfill(t, p, (255, 0, 255), thresh=20)
        m = ImageChops.lighter(m, Image.fromarray((np.all(np.asarray(t) == (255, 0, 255), 2) * 255).astype("uint8")))
    m = m.filter(ImageFilter.MaxFilter(3))
    a[..., 3] = np.minimum(a[..., 3], 255 - np.asarray(m))
    h = Image.fromarray(a)
    f = U / 331
    return h.resize((round(h.width * f), round(h.height * f)), Image.LANCZOS), f


def moc(d, k, p, v, U):
    """Móc khóa thép: vòng dài nằm dọc theo dây, có then."""
    v = v / np.linalg.norm(v)
    n = np.array([-v[1], v[0]])
    s = np.linspace(0, 2 * np.pi, 40)[:, None]
    e = (p + v * .075 * U + v * np.cos(s) * .085 * U + n * np.sin(s) * .045 * U) * k
    for w, m in ((.05, MUC), (.026, (206, 212, 226))):
        d.line([tuple(x) for x in np.vstack([e, e[:2]])], fill=m, width=round(w * U * k), joint="curve")


def day_keo(to, p, q, U):
    """Dây bện xám căng thẳng từ vòng móc p tới nắm tay q."""
    p, q = np.array(p, float), np.array(q, float)
    v = (q - p) / np.linalg.norm(q - p)
    n = np.array([-v[1], v[0]])
    dau = p + v * .15 * U

    def viec(d, k):
        r = .034 * U
        d.line([tuple(dau * k), tuple(q * k)], fill=MUC, width=round(2 * (r + .011 * U) * k))
        d.line([tuple(dau * k), tuple(q * k)], fill=(150, 153, 166), width=round(2 * r * k))
        b = .075 * U
        for i in range(int(np.linalg.norm(q - dau) / b)):
            c = dau + v * b * (i + .5)
            d.line([tuple((c - v * b * .4 - n * r) * k), tuple((c + v * b * .4 + n * r) * k)], fill=(84, 88, 108), width=round(.016 * U * k))
        moc(d, k, p, v, U)
        for a, w, m in ((.0, .075, MUC), (.008, .058, (196, 202, 216))):  # cốt bọc thép giữa dây và móc
            d.line([tuple((dau - v * (.02 - a) * U) * k), tuple((dau + v * (.12 - a) * U) * k)], fill=m, width=round(w * 2 * .72 * U * k))
    lop(to, viec)


def cong(p, q, dai, len_=(0, 1)):
    """Đường cong từ p tới q, dài đúng `dai` px: hai đầu gần nhau thì chùng nhiều hơn."""
    p, q, g = np.array(p, float), np.array(q, float), np.array(len_, float)
    assert np.linalg.norm(q - p) <= dai, "hai người xa hơn chiều dài ống"
    s = np.linspace(0, 1, 160)[:, None]
    lo, hi = 0., dai * 2
    for _ in range(40):
        c = (lo + hi) / 2
        o = p * (1 - s) ** 3 + 3 * (p + g * c) * s * (1 - s) ** 2 + 3 * (q + g * c) * s ** 2 * (1 - s) + q * s ** 3
        L = np.linalg.norm(np.diff(o, axis=0), axis=1).sum()
        lo, hi = (c, hi) if L < dai else (lo, c)
    return o


def ong(to, duong, U, r=.04):
    """Ống mềm trắng xám có gân, vệt sáng trắng chạy từ đầu đường (người cho) tới cuối (người nhận)."""
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(duong, axis=0), axis=1))]
    tai = lambda x: np.array([np.interp(x, L, duong[:, i]) for i in (0, 1)])
    R = r * U
    x = np.arange(0, L[-1], .5)
    vet = (x / U % .42) / .42  # 0 đuôi, 1 đầu vệt

    def quang(d, k):
        for xi, w in zip(x, vet):
            if w > .45:
                c, t = tai(xi) * k, (w - .45) / .55
                d.ellipse([*(c - R * 2.1 * k * t), *(c + R * 2.1 * k * t)], fill=(236, 242, 255, 255))
    m = Image.new("RGBA", to.size)
    lop(m, quang)
    m = m.filter(ImageFilter.GaussianBlur(.06 * U))
    m.putalpha(m.getchannel("A").point(lambda v: round(v * .5)))
    to.alpha_composite(m)

    def viec(d, k):
        for rr, mau in ((R + .013 * U, MUC), (R, (188, 192, 206))):
            for xi in x:
                c = tai(xi) * k
                d.ellipse([*(c - rr * k), *(c + rr * k)], fill=mau)
        for xi in np.arange(.05 * U, L[-1], .085 * U):  # gân
            c, v = tai(xi), tai(min(xi + 1, L[-1])) - tai(max(xi - 1, 0))
            n = np.array([-v[1], v[0]]) / np.linalg.norm(v) * R
            d.line([tuple((c - n) * k), tuple((c + n) * k)], fill=(138, 143, 164), width=max(1, round(.016 * U * k)))
        for xi, w in zip(x, vet):  # vệt sáng: đuôi mảnh, đầu to
            if w > .3:
                c, rr = tai(xi) * k, R * .86 * (w - .3) / .7 * k
                d.ellipse([*(c - rr), *(c + rr)], fill=(255, 255, 255))
        for c in (duong[0], duong[-1]):  # đầu nối thép
            for rr, mau in ((R * 1.5, MUC), (R * 1.2, (206, 212, 226)), (R * .5, (120, 126, 150))):
                d.ellipse([*((c - rr) * k), *((c + rr) * k)], fill=mau)
    lop(to, viec)
    return L[-1] / U


if __name__ == "__main__":
    to = Image.new("RGBA", (1500, 620), (17, 20, 62, 255))
    h, f = buong_troi(200)
    to.alpha_composite(h, (0, 220))
    p = np.array(VONG["giua"]) * f + (0, 220)
    day_keo(to, p, p + huong(45, 1.6, 200), 200)
    print(ong(to, cong((700, 300), (980, 280), 1.5 * 200), 200), ong(to, cong((1100, 300), (1260, 280), 1.5 * 200), 200))
    ong(to, cong((700, 500), (850, 495), 1.5 * 108), 108)
    day_keo(to, (900, 500), (1060, 500), 108)
    to.save(sys.argv[1])
