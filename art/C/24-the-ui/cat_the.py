"""ART-70: ba tranh thẻ cắt từ cảnh trong game, không gọi GPT. python -B -X utf8 cat_the.py [ra] -> toi-giao-thuong, toi-di-dem, the-tram (.webp)
nguon/ chụp ở projects/game-moi, C = ../../art/C/20-boi-canh:
  cang.png      node C/chup_cang.mjs <dir> sach khung=0.885,1.955,3.42 CZ:0.4,1.0
  ember.png     node C/quet_map.mjs <dir> 400 sach khong co=3.4 n:73,52 EZ:2.6,35.4
  mui-dong.png  node C/quet_map.mjs <dir> 400 sach khong co=5.6 n:73,52 V7:469,20"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
sys.dont_write_bytecode = True
D = Path(__file__).resolve().parent; ANH = D.parents[2] / "projects/game-moi/greybox-web/anh"; RA = Path(sys.argv[1]) if len(sys.argv) > 1 else ANH / "ui/tranh"
mo = lambda t: Image.open(D / f"nguon/{t}.png").convert("RGBA")
def dan(nen, im, x, y): t = Image.new("RGBA", nen.size); t.paste(im, (round(x), round(y))); nen.alpha_composite(t)
def quang(co, x, y, rx, ry): Y, X = np.mgrid[:co[1], :co[0]]; return np.exp(-(((X - x) / rx) ** 2 + ((Y - y) / ry) ** 2))
def nhan(im, m): return Image.fromarray((np.asarray(im.convert("RGB"), float) * m).clip(0, 255).astype("uint8"))
def luu(im, ten): im.save(RA / f"{ten}.webp", quality=88, method=6); print(ten, im.size, (RA / f"{ten}.webp").stat().st_size // 1024, "KB")


def giao_thuong():
    """Một tàu đậu ở Dock 1, quầy đủ ba thùng, Việt bê hàng ra tàu. Góc phải tối dần để mắt đi từ quầy lên tàu."""
    im = mo("cang")
    for ma, x, y in (("CGO-103", 604, 846), ("CGO-101", 724, 930), ("CGO-102", 847, 1008)): v = Image.open(ANH / f"tam-concept/B/{ma}.webp").convert("RGBA"); v = v.resize((118, 118 * v.height // v.width), Image.LANCZOS); dan(im, v, x - 59, y - v.height / 2)
    im = im.crop((204, 0, 1716, 1080)); Y, X = np.mgrid[:im.height, :im.width]; t = np.clip((X + .5 * Y - 1000) / 900, 0, 1)
    return nhan(im, 1 - .55 * (t * t * (3 - 2 * t))[..., None]).resize((1400, 1000), Image.LANCZOS)


def di_dem():
    """Mũi Đông ban đêm: đống xác đài quan sát, Việt và Niamh bay tới, đèn vai Việt chiếu sáng nó."""
    CO = (1400, 1000); sang = mo("mui-dong").crop((40, 40, 1440, 1040)); im = nhan(sang, np.array((.62, .68, .86))).convert("RGBA")
    sys.path.insert(0, str(D.parent / "17-demo-web")); import nguoi_eva
    U = 350; (a, den), (b, vai) = (nguoi_eva.bay(ai, U) for ai in ("viet", "niamh")); vx, vy = 440, 640
    Y, X = np.mgrid[:1000, :1400]; dx, dy = X - vx, Y - vy; r = np.hypot(dx, dy) + 1e-6; goc = np.degrees(np.arctan2(-dy, dx)) - 17
    chum = gaussian_filter(np.clip((21 - np.abs(goc)) / 4, 0, 1) * np.clip(1.3 - r / 950, 0, 1) * (r > 16), 5)[..., None]; s = np.asarray(sang.convert("RGB"), float)
    im = Image.fromarray((np.asarray(im.convert("RGB"), float) * (1 - chum) + np.minimum(s * (1.75, 1.5, 1.05) + (30, 25, 14), 255) * chum).clip(0, 255).astype("uint8")).convert("RGBA")
    dan(im, b, 150 - vai[0], 690 - vai[1]); dan(im, a, vx - den[0], vy - den[1])
    l = Image.new("RGBA", CO, (255, 232, 170, 255)); l.putalpha(Image.fromarray((150 * quang(CO, vx, vy, 56, 56)).astype("uint8"))); im.alpha_composite(l); return im.convert("RGB")


def bang_ember():
    """Bến Ember: vòng đáp và cầu sang Cửa khí. Hiện chỉ 140 x 88 nên lấy đúng một vòng, nâng sáng một chút."""
    im = mo("ember").convert("RGB").crop((300, 220, 1470, 969)); return nhan(im, 1 + .3 * quang(im.size, 640, 420, 520, 330)[..., None]).resize((600, 384), Image.LANCZOS)


if __name__ == "__main__":
    for ten, ve in (("toi-giao-thuong", giao_thuong), ("toi-di-dem", di_dem), ("the-tram", bang_ember)): luu(ve(), ten)
