"""Sáu tảng đá tạm: giữ đúng bóng dáng, cỡ, chân của ENV-07_a tới f, thay mặt trơn bằng mặt đá thật cắt từ vg6-suon-da. python -B -X utf8 da_tam.py -> be-mat/da-tam-*.png"""
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, distance_transform_edt as xa
D = Path(__file__).resolve().parent; A = D.parents[2] / "projects/game-moi/greybox-web/anh"
N = Image.open(D / "vung/cat/vg6-suon-da.png").convert("RGBA"); DAC = np.asarray(N.getchannel("A")) > 250
# (tâm x, tâm y của mảng, lật). Mỗi mảng phải có đủ mặt trên và vách, nằm trọn trong đá
MANG = {"a": (820, 455, 0), "b": (1190, 285, 0), "c": (560, 560, 1), "d": (1010, 375, 1), "e": (690, 500, 0), "f": (1330, 225, 1)}
def mang(cx, cy, w, h, lat):
    """Mảng lớn nhất cùng tỉ lệ w:h quanh (cx, cy) mà không lẹm ra ngoài đá."""
    for r in range(420, 180, -6):
        c = round(r * h / w); x, y = cx - r // 2, cy - c // 2
        if x >= 0 and y >= 0 and DAC[y:y + c, x:x + r].shape == (c, r) and DAC[y:y + c, x:x + r].all(): break
    else: raise SystemExit(f"mảng quanh {cx};{cy} lẹm ra ngoài đá")
    m = N.crop((x, y, x + r, y + c)).convert("RGB"); return np.asarray((m.transpose(Image.FLIP_LEFT_RIGHT) if lat else m).resize((w, h), Image.LANCZOS)).astype(float), r
def vat(al, hat):
    """Vạt viền tròn thành cạnh gãy nằm trong bóng dáng cũ (hụt khoảng 2%)."""
    g = np.random.default_rng(hat); h, w = al.shape; Y, X = np.where(al > 128); cx, cy = X.mean(), Y.mean(); n = 15; ngoai = []
    for a in (np.arange(n) + g.uniform(-.3, .3, n)) * 2 * np.pi / n:
        k = np.arange(0, .6 * max(w, h)); x, y = np.clip(cx + np.cos(a) * k, 0, w - 1).astype(int), np.clip(cy + np.sin(a) * k, 0, h - 1).astype(int); b = k[al[y, x] > 128].max(); ngoai.append((2 * (cx + np.cos(a) * b), 2 * (cy + np.sin(a) * b)))
    m = Image.new("L", (w * 2, h * 2)); ImageDraw.Draw(m).polygon(ngoai, fill=255); return np.asarray(m.resize((w, h), Image.LANCZOS)).astype(float)
def da(t):
    al = np.asarray(Image.open(A / f"ENV-07_{t}.webp").convert("RGBA"))[..., 3].astype(float); h, w = al.shape; Y, X = np.mgrid[:h, :w]; cx, cy, lat = MANG[t]; o, r = mang(cx, cy, w, h, lat); cu = al; al = vat(al, ord(t)); assert (al > 128).sum() > .94 * (cu > 128).sum(); trong = xa(al > 128)
    khoi = 1.12 - .42 * np.clip((X / w - .3) * .55 + (Y / h - .25) * .6, 0, 1); ria = np.clip(trong / 70, 0, 1) ** .6; o = o * khoi[..., None] * (.66 + .34 * ria)[..., None]      # tối dần ra rìa cho ra khối tròn
    o = o * (np.array((104, 98, 128)) / np.median(o[al > 128], 0)) ** .8; vien = np.clip((8 - trong) / 2, 0, 1)[..., None]; o = o * (1 - vien) + np.array((24, 20, 50)) * vien
    return Image.fromarray(np.uint8(np.clip(np.dstack([o, al]), 0, 255))), r
if __name__ == "__main__":
    o = Image.new("RGB", (1500, 900), (52, 52, 110))
    for i, t in enumerate(MANG):
        k, r = da(t); k.save(D / f"be-mat/da-tam-{t}.png"); print(t, k.size, "mảng", r); k = k.copy(); k.thumbnail((480, 430)); o.paste(k, (10 + 500 * (i % 3), 10 + 450 * (i // 3)), k)
    o.save("C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68/x.png")
