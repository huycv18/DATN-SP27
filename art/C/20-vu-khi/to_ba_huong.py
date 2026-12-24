"""ART-69 bước 1: tờ ba hướng 1920x1080. Cắt món từ gen/<bản chọn>, đặt cùng tỉ lệ, ô Việt ghép từ hình đã duyệt.
Chạy: python -B -X utf8 to_ba_huong.py A-v1-1 B-v1-1 C-v1-1 ba-huong-v1.png"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps
from scipy import ndimage as nd

import khoi

H = Path(__file__).resolve().parent
sys.path.insert(0, str(H.parent / "17-demo-web"))
import nen  # noqa: E402
import nguoi_eva  # noqa: E402

PHONG = H.parents[2] / "projects/game-moi/tools/phong-goc/montserrat-wght.ttf"
NEN, KEM, MUC, MO = "#E4E2DE", "#F3EFE6", "#24304F", "#5E6786"
U = 500  # px mỗi u của món trên tờ
TEN = {"tether": "Plasma Tether", "rifle": "Plasma Rifle", "cutter": "Salvage Cutter"}
HUONG = {"A": ("Đồ nghề giàn khoan", "Thép tán đinh, dây quấn, pin rời"),
         "B": ("Đồ chuẩn Seed Station", "Vỏ trắng ngà đúc liền, cam chỉ ở viền"),
         "C": ("Chế từ xác Cradle", "Khung lộ, vỏ tàu còn chữ, lõi plasma hở")}


def f(n, dam=500):
    p = ImageFont.truetype(str(PHONG), n)
    p.set_variation_by_axes([dam])
    return p


def tach(ten, cho=khoi.CHO, bong_mon=None, K=khoi.K):
    """Ba món nền trong kèm điểm nắm (tỉ lệ trong hộp cắt), khổ gốc, và độ trùng bóng với bản khối."""
    im = Image.open(H / "gen" / f"{ten}.png").convert("RGB")
    k = im.width / 1536
    p = np.array(nen.tach_xam(np.asarray(im, float), seed=5, lon=60))
    n, sl = nd.label(nd.binary_dilation(p[..., 3] > 60, iterations=6))
    tam = nd.center_of_mass(p[..., 3] > 60, n, range(1, sl + 1))
    co = np.bincount(n.ravel(), minlength=sl + 1)
    ra = {}
    for m, (cx, cy) in cho.items():
        gan = [i + 1 for i, (y, x) in enumerate(tam) if co[i + 1] > 800 and min(cho, key=lambda t: np.hypot(cho[t][0] * k - x, cho[t][1] * k - y)) == m]
        q = p.copy()
        q[..., 3][~np.isin(n, gan)] = 0
        q = Image.fromarray(q)
        b = q.getchannel("A").point(lambda v: 255 * (v > 60)).getbbox()
        bong, (gx, gy) = bong_mon(m, K * k, den=True) if bong_mon else khoi.ve(khoi.MON[ten[0], m], K * k, den=True)
        nam = (cx * k - bong.width // 2 + gx, cy * k - bong.height // 2 + gy)
        mau = Image.new("L", im.size)
        mau.paste(bong.getchannel("A"), (round(cx * k - bong.width // 2), round(cy * k - bong.height // 2)))
        x, y = np.asarray(mau) > 128, np.asarray(q)[..., 3] > 128
        # máy vẽ dày thêm viền nên hình dài hơn bóng vài phần trăm: quy lại theo bề ngang của bóng, vốn đúng tờ ART-01
        u = K * k * (b[2] - b[0]) / (lambda c: c[2] - c[0])(bong.getbbox())
        ra[m] = (q.crop(b), (nam[0] - b[0], nam[1] - b[1]), u, (x & y).sum() / (x | y).sum())
    return ra


def viet():
    """Việt và lớp găng đè lên tay cầm, như trang-bi/ghep.py (file đó chạy khi import nên chép hàm)."""
    than = nguoi_eva.dung("viet")
    a = np.array(than)
    x0, y0, x1, y1 = 281, 378, 340, 498  # shortcut: hộp găng đo trên hình nguồn, đổi hình thì đo lại
    o = a[y0:y1, x0:x1]
    t = nd.binary_opening((o[..., 3] > 0) & (o[..., 0] < 120), iterations=1)
    n, _ = nd.label(t)
    t = nd.binary_fill_holes(n == np.bincount(n.ravel())[1:].argmax() + 1)
    g = np.zeros_like(a)
    g[y0:y1, x0:x1][t] = o[t]
    return than, Image.fromarray(g)


NAM = (311, 446)


def thu(im, k):
    return im.convert("RGBa").resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS).convert("RGBA")


def bo_so(im):
    """Hình cầm tay lật gương nên số hiệu sẽ ngược: lấp chữ cam bằng màu vỏ kề bên, giữ vạch viền."""
    a = np.array(im)
    r, g, b = (a[..., i].astype(int) for i in range(3))
    cam_ = nd.binary_closing((r > 190) & (r - b > 70) & (g > 70), iterations=3)
    n, _ = nd.label(cam_)
    for i, s in enumerate(nd.find_objects(n), 1):
        cao, rong = s[0].stop - s[0].start, s[1].stop - s[1].start
        if 12 < cao < 60 and rong < 60 and (n[s] == i).sum() > 100:
            v = nd.binary_dilation(n == i, iterations=3)
            ngoai = nd.binary_dilation(v, iterations=5) & ~v
            a[v, :3] = np.median(a[ngoai][:, :3], 0)
    return Image.fromarray(a)


def cam(than, gang, mon, cao):
    im, (gx, gy), u, _ = mon
    o = Image.new("RGBA", (900, 960))
    o.alpha_composite(than, (0, 100))
    m = thu(ImageOps.mirror(im), than.height / u)
    k = than.height / u
    o.alpha_composite(m, (round(NAM[0] - (im.width - gx) * k), round(NAM[1] + 100 - gy * k)))
    o.alpha_composite(gang, (0, 100))
    return thu(o.crop(o.getbbox()), cao / than.height)


def bong40(im):
    k = 40 / max(im.size)
    a = im.getchannel("A").resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    o = Image.new("RGBA", a.size, MUC)
    o.putalpha(a)
    return o


def to(cac, ra):
    t = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(t)
    d.text((28, 12), "Vũ khí làm lại: ba hướng", font=f(28, 700), fill=MUC)
    d.text((1892, 22), "Ảnh AI, concept, chưa duyệt. Mọi món cùng tỉ lệ. Hình tô đen dài 40 px", font=f(15), fill=MO, anchor="ra")
    than, gang = viet()
    for i, ten in enumerate(cac):
        h, y = ten[0], 60 + i * 340
        ds = tach(ten)
        d.rounded_rectangle((20, y, 1900, y + 330), 14, fill=KEM)
        d.text((40, y + 12), h, font=f(54, 800), fill=MUC)
        d.text((96, y + 16), HUONG[h][0], font=f(22, 700), fill=MUC)
        d.text((96, y + 46), HUONG[h][1], font=f(15), fill=MO)
        for m, cx in (("tether", 190), ("rifle", 640), ("cutter", 1160)):
            im, _, u, trung = ds[m]
            r = thu(im, U / u)
            t.paste(r, (cx - r.width // 2, y + 164 - r.height // 2), r)
            b = bong40(im)
            t.paste(b, (cx - 90 - b.width // 2, y + 302 - b.height // 2), b)
            d.text((cx - 60, y + 302), TEN[m], font=f(16, 600), fill=MUC, anchor="lm")
            print(ten, m, "trùng bóng", round(trung, 2), "dài", round(im.width / u, 2), "u")
        if h == "B":
            ds["tether"] = (bo_so(ds["tether"][0]), *ds["tether"][1:])
        v = cam(than, gang, ds["tether"], 280)
        t.paste(v, (1430, y + 318 - v.height), v)
        s = cam(than, gang, ds["tether"], 95)
        t.paste(s, (1745, y + 296 - s.height), s)
        d.text((1800, y + 302), "Cỡ trong game", font=f(14), fill=MO, anchor="ma")
    t.save(H / ra)


if __name__ == "__main__":
    to(sys.argv[1:4], sys.argv[4])
