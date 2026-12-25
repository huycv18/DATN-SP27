"""12a kéo phần tối lên và đổi tông xanh tím. python -X utf8 -I dung13.py (2400 x 3600)"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from dung import D, H, W, chu  # noqa: E402
import numpy as np  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402
from scipy import ndimage  # noqa: E402

LEN, CO = 230, 1760  # kéo lên bao nhiêu px, chỉ co phần trời và trạm phía trên mốc này để người không bị bẹp
a = Image.open(D / "gen/d12a-1.png").convert("RGB").resize((W, H), Image.LANCZOS)
tren = a.crop((0, 0, W, CO)).resize((W, CO - LEN), Image.LANCZOS)
b = Image.new("RGB", (W, H), a.getpixel((W // 2, H - 30)))
b.paste(tren, (0, 0))
b.paste(a.crop((0, CO, W, H)), (0, CO - LEN))
b.save(D / "gen/d13-cam.png")

g = np.asarray(b).astype(np.float32) @ np.array([.3, .59, .11], np.float32)
lo, hi = np.percentile(g, .5), np.percentile(g, 99.5)
t = np.clip((g - lo) / (hi - lo), 0, 1)
sang = t > .82
y, x = np.mgrid[0:H, 0:W].astype(np.float32)
# trời xanh tím đậm ở trên, sáng nhất sau lưng người bay
r = np.hypot((x - 1080) / 1750, (y - 1820) / 1750)
t *= 1 - .58 * np.clip(r - .12, 0, 1) ** .9
moc = [0, .12, .3, .5, .68, .85, 1]
mau = np.array([(20, 12, 50), (44, 26, 98), (76, 48, 156), (98, 88, 206), (128, 140, 236), (178, 200, 252), (226, 238, 255)], np.float32)
v = np.stack([np.interp(t, moc, mau[:, i]) for i in range(3)], -1)

nhan, _ = ndimage.label(sang)
for cx, cy in ((800, 276), (712, 403), (772, 522), (887, 588)):  # cửa sổ trạm sáng đèn
    n = nhan[round(cy * 2.4 * (CO - LEN) / CO), round(cx * 2.4)]
    assert n and (nhan == n).sum() < 20000, (cx, cy)
    v[nhan == n] = (255, 190, 84)

rng = np.random.default_rng(7)  # sao chỉ rơi vào trời trống
troi = ndimage.binary_erosion(sang[::4, ::4], iterations=12)
p = Image.fromarray(v.astype(np.uint8))
d = ImageDraw.Draw(p)
con = 0
while con < 70:
    sx, sy = int(rng.integers(40, W - 40)), int(rng.integers(40, 1250))
    if troi[sy // 4, sx // 4] and not (90 < sy < 290 and 780 < sx < 1620):
        k = int(rng.choice([2, 3, 3, 5]))
        d.ellipse((sx - k, sy - k, sx + k, sy + k), fill=(236, 242, 255))
        con += 1

p.save(D / "gen/d13-tranh.png")  # tranh chưa chữ, cho dung14
logo = Image.open(D.parents[2] / "08-ui-art/logo/lead/the-novent-logo.png").convert("RGBA")
logo = logo.crop(logo.getbbox())
logo = logo.resize((1860, round(logo.height * 1860 / logo.width)), Image.LANCZOS)
p.paste(logo, ((W - logo.width) // 2, 2800), logo)
chu(d, "BÃI XÁC TÀU", 76, 600, 190, (240, 244, 255), 26)
chu(d, "Còn người, còn trạm.", 66, 500, 3110, (226, 238, 255), 10)
chu(d, "EMBER CREW  ·  PC  ·  2027", 38, 500, 3240, (150, 150, 226), 10)
p.save(D / "13a-bai-xac-tau-xanh-tim.png")
p.resize((1000, 1500), Image.LANCZOS).save(D / "gen/soi-13.png")
