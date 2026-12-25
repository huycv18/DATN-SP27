"""Bốn Driftlife đã chốt thành sticker, xếp một hàng trên tờ A4 ngang, nền brush nhẹ.
python -X utf8 quai.py  ->  quai/, quai-nho-a4.pdf, xem-quai.png"""
import importlib.util
import sys

import numpy as np
from PIL import Image

import dung as d

V2 = d.O.parents[1] / "16-concept-art-v2/driftlife/chinh/v2"
# hệ số cỡ để bốn con trông to ngang nhau trên tờ, không phải tỉ lệ thật trong game
BO = [("driftmoth", .92), ("sting-krill", .84), ("skitter-ray", .9), ("arc-eel", .9)]
q = importlib.util.spec_from_file_location("phan", d.O.parents[1] / "08-ui-art/cai-dat/dung_v3.py")
P = importlib.util.module_from_spec(q)
del sys.modules["dung"], sys.path[0]  # bên giao diện cũng có file tên dung
q.loader.exec_module(P)  # nét phấn của giao diện đã chốt
P.rng = np.random.default_rng(5)


def nen(w, h):
    """Nền nhẹ bằng vệt brush: ba sắc tím nhạt quét chồng lên nền gần trắng, đậm ở trên, thưa dần xuống dưới. w, h là mm."""
    P.W, P.H = w, h = w * 2, h * 2
    im = Image.new("RGB", (w, h), (240, 237, 252))
    for so, mau, dam, tren in ((30, (214, 207, 250), .85, 1), (26, (190, 180, 244), .6, .62), (12, (252, 251, 255), .7, 1)):
        m = np.zeros((h, w), np.float32)
        for _ in range(so):
            y, x, r = h * P.rng.uniform(0, tren), P.rng.uniform(0, w), P.rng.uniform(70, 210)
            m = np.maximum(m, P.quet((x - r, y + r * .08), (x + r, y - r * .08), (14, 34), .9, .4, 40))
        im.paste(mau, (0, 0), Image.fromarray((np.clip(m * dam, 0, 1) * 255).astype(np.uint8)))
    return im


hinh = [(t, d.gon(Image.open(V2 / f"{t}-thuong.png").convert("RGBA")), k) for t, k in BO]
d.W, d.H, d.LE, d.VIEN, d.KHE = 297, 210, 6, 2, 5  # A4 ngang
to = d.to("quai", hinh, 4, nen(d.W, d.H))
to.save(d.O / "quai-nho-a4.pdf", resolution=200, quality=95)
to.save(d.O / "xem-quai.png")
