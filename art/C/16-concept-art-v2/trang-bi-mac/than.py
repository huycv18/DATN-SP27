"""Bốn góc đồ ngoài bản mới (ART-64) thành RGBA, cắt từ nhan-vat/chinh/gen (chỉ đọc), đưa về hệ tọa độ của tờ turnaround cũ: cao 455 px, đường chân y 517."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

HERE = Path(__file__).resolve().parent
NEN = 230
GOC = {"truoc": 300, "ba-phan-tu": 720, "nghieng": 1140, "sau": 1560}  # x trái của ô 260 px trên tờ gốc
Y0, RONG, CAO = 55, 260, 465


# ảnh nguồn, khung cắt từng góc, và x của trục thân (giữa hai bàn chân) trên tờ. Nguồn 1774 x 887 và 1536 x 1024
NGUON = {
    "viet": ("viet-ngoai-xoay3-1.png", {"truoc": (10, 440, 431), "ba-phan-tu": (455, 855, 874), "nghieng": (925, 1230, 1300), "sau": (1300, 1750, 1692)}),
    "niamh": ("niamh-ngoai-xoay-v3-3.png", {"truoc": (30, 340, 433), "ba-phan-tu": (420, 700, 866), "nghieng": (805, 1030, 1290), "sau": (1150, 1460, 1691)}),
}


def bon_goc(ai):
    sys.path.insert(0, str(HERE.parents[1] / "17-demo-web"))
    import nguoi_eva
    ten, goc = NGUON[ai]
    ra = {}
    for g, (x0, x1, truc) in goc.items():
        im = Image.open(nguoi_eva.GEN / ten)
        p = Image.fromarray(nguoi_eva._tach(ten, (x0, 20, x1, im.height - 15))[1])
        o = p.getchannel("A").point(lambda v: 255 * (v > 100)).getbbox()
        d = np.flatnonzero((np.asarray(p)[round(o[3] - .06 * (o[3] - o[1])):o[3], :, 3] > 100).any(0))
        k = 455 / (o[3] - o[1])
        tam = (d[0] + d[-1]) / 2
        to = Image.new("RGBa", (p.width + 2000, p.height + 2000))
        to.paste(p.convert("RGBa"), (1000, 1000))
        x, y = 1000 + tam - (truc - GOC[g]) / k, 1000 + o[1] - (62 - Y0) / k
        ra[g] = to.resize((RONG, CAO), Image.LANCZOS, box=(x, y, x + RONG / k, y + CAO / k)).convert("RGBA")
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
