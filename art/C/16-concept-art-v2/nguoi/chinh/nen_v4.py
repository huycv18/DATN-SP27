"""Ingrid bản 4: nén dọc cổ, thân và chân của bản 3, giữ bề ngang và đầu, gót giữ nguyên chỗ.
Chạy trong chinh/: python -X utf8 nen_v4.py   (ra khung/ingrid-v4.png, khung/soi-v4.png)
"""
import numpy as np
from PIL import Image
from scipy import ndimage

from khung_v2 import CHUAN, NEN, VIEN, bong
from ghep_xoay import tach  # khung_v2 đã thêm đường dẫn thư mục trên

# mốc trên bản 3: cằm, vai, hông, gấu tạp dề, cổ chân; hệ số nén từng đoạn
MOC, CO = (0, 258, 300, 1000, 1150, 1425, 1536), (1, .4, .85, .85, .75, 1)


def main():
    goc = Image.open("gen/v3-ingrid-d.png").convert("RGB")
    a = np.asarray(goc, float)
    h, w = a.shape[:2]
    dai = [(MOC[i + 1] - MOC[i]) * k for i, k in enumerate(CO)]
    ra_y = np.cumsum([h - sum(dai), *dai])
    y = np.repeat(np.interp(np.arange(h), ra_y, MOC)[:, None], w, 1)
    x = np.repeat(np.arange(w)[None, :], h, 0)
    ra = np.stack([ndimage.map_coordinates(a[..., i], [y, x], order=3, mode="nearest") for i in range(3)], -1)
    ra[: int(ra_y[0])] = np.median(a[:40].reshape(-1, 3), 0)
    moi = Image.fromarray(ra.clip(0, 255).astype("uint8"))
    moi.save("khung/ingrid-v4.png")

    mo = lambda f: bong(tach(Image.open(f).convert("RGB"), 7))
    hinh = [(mo(CHUAN / "viet-trong-d5-mau.png"), 1.0), (mo(CHUAN / "niamh-trong-d6-mau.png"), .8),
            (bong(tach(goc)), .95), (bong(tach(moi)), .8)]
    to = Image.new("RGB", (1300, 560), NEN)
    for n, (b, u) in enumerate(hinh):
        cao = round(500 * u)
        b = b.resize((round(b.width * cao / b.height), cao), Image.LANCZOS)
        to.paste(VIEN, (170 + n * 320 - b.width // 2, 540 - cao), b)
    to.save("khung/soi-v4.png")
    print("cao", round((1510 - (ra_y[0] + 75)) / 1510, 3), "u")


if __name__ == "__main__":
    main()
