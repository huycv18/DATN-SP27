"""Một tờ A4 ngang: ba màn UI đã chốt bằng nhau ở cột trái, bốn Driftlife đã chốt bên phải, nền brush nhẹ.
python -X utf8 quai.py  ->  quai/, quai-va-ui-a4.pdf, quai-va-ui-a4-khong-vien.pdf, quai-va-ui-a3-khong-vien.pdf, xem-*.png"""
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
d.LE, d.VIEN, d.KHE, d.DPI = 6, 2, 5, 424  # 424 dpi ở A4 là 300 dpi khi in lên A3
A4 = 297, 210  # mm, ngang
p = lambda mm: round(mm * d.DPI / 25.4)
trang = nen(*A4).resize((p(A4[0]), p(A4[1])), Image.BICUBIC)
CAO, RONG = 63, 112  # ba khung UI bằng nhau, mm kể cả viền trắng 2 mm, xếp cột bên trái
for n, f in enumerate(("menu-chinh/menu-v6", "hop-thoai/thoai-v5", "cai-dat/cai-dat-v6")):
    x, y = p(6), p(6 + n * (CAO + 4.5))
    trang.paste((150, 150, 150), (x, y, x + p(RONG), y + p(CAO)))
    trang.paste("white", (x + 3, y + 3, x + p(RONG) - 3, y + p(CAO) - 3))
    a = Image.open(d.O.parents[1] / f"08-ui-art/{f}.png").convert("RGB")
    trang.paste(a.resize((p(RONG) - 2 * p(2), p(CAO) - 2 * p(2)), Image.LANCZOS), (x + p(2), y + p(2)))
trai = 6 + RONG
NEN = trang.crop((p(trai), 0, *trang.size))
d.W, d.H = A4[0] - trai, A4[1]  # phần bên phải cho bốn con quái
for vien, ten in ((True, "quai-va-ui-a4"), (False, "quai-va-ui-a4-khong-vien")):
    trang.paste(d.to("quai", hinh, 2, NEN, vien, gom=True), (p(trai), 0))
    trang.save(d.O / f"{ten}.pdf", resolution=d.DPI, quality=95)
    if not vien:
        trang.save(d.O / "quai-va-ui-a3-khong-vien.pdf", resolution=300, quality=95)
    trang.resize((2339, 1654)).save(d.O / f"xem-{ten}.png")
