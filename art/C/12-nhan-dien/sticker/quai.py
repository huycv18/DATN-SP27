"""Bốn Driftlife đã chốt thành sticker, xếp một hàng ngang. python -X utf8 quai.py  ->  quai/, quai-nho-dai-800x200.pdf, quai-nho-a3.pdf, xem-quai.png"""
from PIL import Image

import dung as d

V2 = d.O.parents[1] / "16-concept-art-v2/driftlife/chinh/v2"
# hệ số cỡ để bốn con trông to ngang nhau trên tờ, không phải tỉ lệ thật trong game
BO = [("driftmoth", .92), ("sting-krill", .84), ("skitter-ray", .9), ("arc-eel", .9)]
hinh = [(t, d.gon(Image.open(V2 / f"{t}-thuong.png").convert("RGBA")), k) for t, k in BO]
a3 = d.to("quai", hinh, 4)
a3.save(d.O / "quai-nho-a3.pdf", resolution=200, quality=95)
d.W, d.H = 800, 200  # dải dài, ghi sau cùng để PNG trong quai/ theo cỡ này
dai = d.to("quai", hinh, 4)
dai.save(d.O / "quai-nho-dai-800x200.pdf", resolution=200, quality=95)
dai.resize((2400, 600)).save(d.O / "xem-quai.png")
