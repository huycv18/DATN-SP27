"""Bốn góc đồ ngoài đã duyệt thành RGBA, cắt thẳng từ tờ turnaround (nền phẳng #E6E6E6, ba dòng kẻ phụ) nên giữ đúng từng điểm ảnh."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

HERE = Path(__file__).resolve().parent
NEN = 230
GOC = {"truoc": 300, "ba-phan-tu": 720, "nghieng": 1140, "sau": 1560}  # x trái của ô 260 px trên tờ gốc
Y0, RONG, CAO = 55, 260, 465


def bon_goc(ai):
    to = np.asarray(Image.open(HERE.parent / "nhan-vat/ref" / f"turnaround-{ai}-chua-voi.png").convert("RGB"), float)
    ra = {}
    for ten, x in GOC.items():
        a = to[Y0:Y0 + CAO, x:x + RONG]
        ke = np.abs(a - (196, 198, 206)).max(2) < 1.5  # dòng kẻ phụ
        ke &= ke[:, :3].all(1)[:, None]
        nen = (np.abs(a - NEN).max(2) < 2) | ke
        n, k = ndimage.label(nen)
        lon = np.bincount(n.ravel(), minlength=k + 1) > 12  # bỏ hạt giấy trùng màu nền trong thân
        lon[0] = False
        nen = lon[n]
        duc = np.ones(nen.shape)
        mep = ~nen & ndimage.binary_dilation(nen, iterations=2)
        duc[mep] = np.clip(np.abs(a - NEN).max(2)[mep] / 150, .05, 1)
        duc[nen] = 0
        mau = np.clip((a - NEN * (1 - duc[..., None])) / np.maximum(duc, .05)[..., None], 0, 255)
        ra[ten] = Image.fromarray(np.dstack([mau, duc * 255]).round().astype("uint8"), "RGBA")
    return ra


def mat_na(ds, x0, lo=()):
    """Các đa giác (trừ các lỗ) theo tọa độ tờ turnaround -> mặt nạ mềm mép của một ô."""
    m = Image.new("L", (RONG * 4, CAO * 4))
    for da, v in [(d, 255) for d in ds] + [(d, 0) for d in lo]:
        ImageDraw.Draw(m).polygon([((x - x0) * 4, (y - Y0) * 4) for x, y in da], fill=v)
    return m.resize((RONG, CAO), Image.BOX)


if __name__ == "__main__":
    ra = bon_goc(sys.argv[1])
    to = Image.new("RGB", (1040, CAO), (40, 160, 70))
    for i, r in enumerate(ra.values()):
        to.paste(r, (i * 260, 0), r)
    to.save(sys.argv[2])
