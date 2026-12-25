"""Bốn Driftlife đã chốt đặt vào tiểu cảnh riêng, một tờ A3 ngang. python -X utf8 quai.py  ->  quai/, quai-nho-a3.pdf, xem-quai.png"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

import dung as d

V2 = d.O.parents[1] / "16-concept-art-v2/driftlife/chinh/v2"
BO = [  # tên, bề rộng con vật trong cảnh, tâm (x, y), mặt sàn y, hệ số cỡ khi xếp tờ
    ("driftmoth", 860, (790, 400), 880, 1.0), ("sting-krill", 1040, (820, 330), 760, .9),
    ("skitter-ray", 830, (690, 470), 1110, 1.0), ("arc-eel", 620, (560, 600), 1300, 1.0)]
LE = 300


def lot_nen(im):
    """Bỏ nền trắng: phần nối ra mép và các lỗ trắng tinh lớn."""
    a = np.asarray(im.convert("RGB"))
    n, _ = ndimage.label(a.min(-1) > 243)
    ria = np.unique(np.concatenate([n[0], n[-1], n[:, 0], n[:, -1]]))
    to = np.bincount(n.ravel()) > 900
    to[ria] = True
    to[0] = False
    bo = ndimage.binary_dilation(to[n])
    al = ndimage.gaussian_filter((~bo).astype(np.float32), .7) * 255
    return Image.fromarray(np.dstack([a, al.astype(np.uint8)]), "RGBA")


def ghep(ten, rong, tam, san):
    canh = lot_nen(Image.open(d.O / f"gen/{ten}-1.png"))
    im = Image.new("RGBA", (canh.width + 2 * LE, canh.height + 2 * LE))
    im.alpha_composite(canh, (LE, LE))
    con = Image.open(V2 / f"{ten}-thuong.png").convert("RGBA")
    con = con.resize((rong, round(con.height * rong / con.width)), Image.LANCZOS)
    x, y = tam[0] + LE, tam[1] + LE
    bong = Image.new("L", im.size)
    ImageDraw.Draw(bong).ellipse((x - rong * .3, san + LE - rong * .035, x + rong * .3, san + LE + rong * .035), fill=95)
    bong = np.minimum(np.asarray(bong.filter(ImageFilter.GaussianBlur(5))), np.asarray(im.getchannel("A")))
    lop = Image.new("RGBA", im.size, (58, 40, 96, 0))
    lop.putalpha(Image.fromarray(bong))
    im.alpha_composite(lop)
    im.alpha_composite(con, (x - con.width // 2, y - con.height // 2))
    return d.gon(im)


hinh = [(t, ghep(t, r, c, s), k) for t, r, c, s, k in BO if (d.O / f"gen/{t}-1.png").exists()]
to = d.to("quai", hinh, 2)
to.save(d.O / "quai-nho-a3.pdf", resolution=200, quality=95)
to.resize((1500, 1061)).save(d.O / "xem-quai.png")
