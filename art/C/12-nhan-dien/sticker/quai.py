"""Một tờ A4 ngang: ba màn UI đã chốt ở trên, bốn Driftlife đã chốt một hàng ở dưới, nền brush nhẹ.
python -X utf8 quai.py  ->  quai/, quai-va-ui-a4.pdf, quai-va-ui-a4-khong-vien.pdf, xem-*.png"""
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
d.DPI = 300
p = lambda mm: round(mm * d.DPI / 25.4)
to_nen = nen(d.W, d.H).resize((p(d.W), p(d.H)), Image.BICUBIC)
UI = [("menu-chinh/menu-v6", 6, 6, 189.7), ("hop-thoai/thoai-v5", 199.7, 6, 91.3), ("cai-dat/cai-dat-v6", 199.7, 61.35, 91.3)]  # x, y, rộng mm kể cả viền
for f, x, y, w in UI:
    h = w * 9 / 16
    to_nen.paste((150, 150, 150), (p(x), p(y), p(x + w), p(y + h)))
    to_nen.paste("white", (p(x) + 3, p(y) + 3, p(x + w) - 3, p(y + h) - 3))
    a = Image.open(d.O.parents[1] / f"08-ui-art/{f}.png").convert("RGB").resize((p(w) - p(4), p(h) - p(4)), Image.LANCZOS)
    to_nen.paste(a, (p(x + 2), p(y + 2)))
for vien, ten in ((True, "quai-va-ui-a4"), (False, "quai-va-ui-a4-khong-vien")):
    to = d.to("quai", hinh, 4, to_nen, 112, vien)
    to.save(d.O / f"{ten}.pdf", resolution=d.DPI, quality=95)
    to.resize((2339, 1654)).save(d.O / f"xem-{ten}.png")
