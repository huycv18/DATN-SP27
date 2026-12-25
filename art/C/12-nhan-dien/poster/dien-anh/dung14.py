"""13a thêm brush phấn, cùng nét với giao diện đã chốt. python -X utf8 -I dung14.py (2400 x 3600)"""
import importlib.util
import sys
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from dung import D, H, W, chu  # noqa: E402
import numpy as np  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402
from scipy import ndimage  # noqa: E402

sys.path.pop(0)
del sys.modules["dung"]  # giao diện cũng có file tên dung.py
q = importlib.util.spec_from_file_location("phan", D.parents[2] / "08-ui-art/cai-dat/dung_v3.py")
P = importlib.util.module_from_spec(q)
q.loader.exec_module(P)
w, h = P.W, P.H = 1200, 1800  # vẽ phấn ở nửa cỡ cho hạt phấn to, nhìn xa vẫn thấy
P.rng = np.random.default_rng(14)

cam = np.asarray(Image.open(D / "gen/d13-cam.png").convert("L").resize((w, h), Image.BOX), float)
t = (cam - np.percentile(cam, .5)) / (np.percentile(cam, 99.5) - np.percentile(cam, .5))
gan = ndimage.binary_closing(ndimage.binary_opening(t < .13, iterations=2), iterations=3, border_value=0) | (t < .1) & (np.mgrid[0:h, 0:w][0] > 1700)  # đất và hai người
nhan, so = ndimage.label(ndimage.binary_opening((t < .56) & ~gan, iterations=2))
tram = nhan == nhan[640, 800]
assert .08 < tram.mean() < .4 and gan.mean() > .2, (tram.mean(), gan.mean())
troi = ndimage.binary_erosion(t > .8, iterations=2)
lon = ndimage.binary_opening((t > .56) & (t < .8), iterations=2)        # lươn, xác tàu xa
yy, xx = np.mgrid[0:h, 0:w].astype(float)

lop = []  # (mặt nạ, màu, độ đậm)


def quet_nhieu(vung, n, dai, day, goc, mau, dam, tam=None):
    """Rải n vệt phấn trong một vùng, góc cố định hoặc chạy quanh tâm sáng."""
    ys, xs = np.nonzero(vung)
    m = np.zeros((h, w))
    for i in P.rng.integers(0, len(ys), n):
        x, y = xs[i], ys[i]
        g = goc if tam is None else np.arctan2(y - tam[1], x - tam[0]) + np.pi / 2
        g += P.rng.normal(0, .1)
        k = P.rng.uniform(*dai) / 2
        c, s = np.cos(g) * k, np.sin(g) * k
        m = np.maximum(m, P.quet((x - c, y - s), (x + c, y + s), day, .9, .3, 30))
    lop.append(((m * vung).astype(np.float32), mau, dam))


def vien(vung, ra, day, mau, dam, dut=2.2):
    """Viền phấn đứt quãng ngoài mép vùng, chỉ vẽ ở chỗ mặt nạ ra cho phép."""
    ngoai = ndimage.distance_transform_edt(~vung)
    s = (h, w)
    nua = np.clip(P.nhieu(s, (80, 80)) * day - dut, 0, day * .6)
    cach = 2.5 + (P.nhieu(s, (50, 50)) - .5) * 4 + (P.nhieu(s, (3, 3)) - .5) * 2.5
    hat = np.clip((P.nhieu(s, (2, 2)) * .65 + P.nhieu(s, (1, 1)) * .35 + P.nhieu(s, (8, 14)) * .5 - .5) * 3, 0, 1)
    v = np.clip(nua - np.abs(ngoai - cach) + .6, 0, 1) * hat
    bui = (P.nhieu(s, (2, 2)) > .8) * (P.rng.random(s) > .5) * np.exp(-ngoai / 8) * np.clip(nua / 3, 0, 1) * .6
    lop.append(((np.maximum(v, bui) * (ngoai > 0) * ra).astype(np.float32), mau, dam))


tam = (540, 800)
quet_nhieu(troi & (yy < 1000), 34, (160, 420), (14, 40), 0, (176, 184, 255), .24, tam)
quet_nhieu(troi & (yy < 560), 20, (180, 420), (16, 44), 0, (74, 52, 176), .34, tam)
quet_nhieu(lon, 26, (70, 200), (8, 22), -1.0, (214, 222, 255), .30)
quet_nhieu(tram, 46, (90, 260), (8, 26), -1.05, (134, 118, 226), .34)
quet_nhieu(tram, 26, (90, 240), (10, 26), -1.05, (24, 12, 62), .42)
quet_nhieu(gan & (yy > 1230) & ((yy < 1375) | (yy > 1650)), 22, (200, 520), (10, 30), .1, (74, 54, 150), .30)
vien(tram, (t > .5) & (xx < 1190), 6.5, (214, 218, 255), .8)
vien(gan, t > .1, 8.5, (246, 244, 236), .95)

goc = Image.open(D / "gen/d13-tranh.png").convert("RGB")
p = goc.copy()
for m, mau, dam in lop:  # ghép bằng PIL cho nhẹ bộ nhớ
    p.paste(mau, (0, 0), Image.fromarray((np.clip(m * dam, 0, 1) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC))
hat = Image.fromarray((P.nhieu((h, w), (2, 2)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
p.paste((255, 255, 255), (0, 0), hat.point(lambda c: max(c - 128, 0) // 11))
p.paste((10, 4, 40), (0, 0), hat.point(lambda c: max(128 - c, 0) // 7))
for cx, cy in ((800, 276), (712, 403), (772, 522), (887, 588)):  # cửa sổ sáng đèn, giữ sạch
    o = (round(cx * 2.4) - 75, round(cy * 2.4 * 1530 / 1760) - 45)
    c = goc.crop((*o, o[0] + 150, o[1] + 90))
    p.paste(c, o, c.split()[0].point(lambda r: 255 if r > 235 else 0))

logo = Image.open(D.parents[2] / "08-ui-art/logo/lead/the-novent-logo.png").convert("RGBA")
logo = logo.crop(logo.getbbox())
logo = logo.resize((1860, round(logo.height * 1860 / logo.width)), Image.LANCZOS)
p.paste(logo, ((W - logo.width) // 2, 2800), logo)
d = ImageDraw.Draw(p)
chu(d, "BÃI XÁC TÀU", 76, 600, 190, (240, 244, 255), 26)
chu(d, "Nhặt từng mảnh, dựng lại đường về.", 66, 500, 3110, (226, 238, 255), 10)
chu(d, "EMBER CREW  ·  PC  ·  2027", 38, 500, 3470, (188, 188, 244), 10)
p.save(D / "14b-bai-xac-tau-brush-phan.png")
p.resize((1000, 1500), Image.LANCZOS).save(D / "gen/soi-14.png")
