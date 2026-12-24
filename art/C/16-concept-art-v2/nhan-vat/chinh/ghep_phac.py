"""Tờ phác bốn dáng mỗi người, cạnh dáng cũ, có số và hàng tô đen.
Chạy: python -X utf8 -I ghep_phac.py niamh|viet  (ra phac-dang-<ai>.png 1920x1080)
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
S = O.parents[2] / "05-nhan-vat" / "style-citizen-sleeper"
sys.path.insert(0, str(S))
from ghep_to import CHU, NEN, cat_nen, font  # noqa: E402

AI = {
    "viet": ("VIỆT: tự tin, thoải mái", (242, 107, 29), "gen/phac-viet-v2-1.png", S / "viet-trong-d5-mau.png",
             ["1. Ngả ra sau, kéo ve áo", "2. Chỉ ngón cái vào ngực", "3. Sải bước thẳng tới", "4. Ghé thùng, xoay đèn"]),
    "niamh": ("NIAMH: duyên dáng, kín đáo", (214, 48, 155), "gen/phac-niamh-v1-1.png", S / "niamh-trong-d6-mau.png",
              ["1. Vén tóc sau tai", "2. Ngoái qua vai", "3. Tay đan sau lưng", "4. Bước chậm, chạm cổ áo"]),
}

ten, mau, to_phac, cu, nhan = AI[sys.argv[1]]
to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
d.text((40, 24), ten, font=font(40), fill=mau)
d.text((40, 80), "Phác bốn dáng để chọn, chưa phải bản hoàn chỉnh. Ngoài cùng bên trái là dáng cũ", font=font(20, False), fill=CHU)

# cắt tờ phác thành 4 cột ở khe trống nhất quanh mỗi mốc 1/4
goc = Image.open(O / to_phac).convert("RGB")
nen = goc.getpixel((5, 5))
# tách 4 dáng theo mảng liền, không cắt theo cột vì áo bay lấn sang cột bên
a = np.asarray(goc)
co = ndimage.binary_opening(np.abs(a.astype(int) - nen).max(2) > 14, iterations=1)
mang, n = ndimage.label(ndimage.binary_dilation(co, iterations=2))
lon = sorted(np.argsort(np.bincount(mang.ravel())[1:])[-4:] + 1, key=lambda i: ndimage.center_of_mass(mang == i)[1])
assert n >= 4 and (np.bincount(mang.ravel())[lon] > 20000).all(), "hai dáng dính nhau"
tam_x = [ndimage.center_of_mass(mang == i)[1] for i in lon]
chu = np.zeros(n + 1, int) - 1
for i in range(1, n + 1):
    x = ndimage.center_of_mass(mang == i)[1]
    chu[i] = lon.index(i) if i in lon else min(range(4), key=lambda k: abs(tam_x[k] - x))
hinh = []
for k in range(4):
    # lấp lỗ: áo trắng gần màu nền nên lọt khỏi mặt nạ
    mat = ndimage.binary_fill_holes(np.isin(mang, np.flatnonzero(chu == k)))
    h = Image.new("RGB", goc.size, nen)
    h.paste(goc, mask=Image.fromarray((mat * 255).astype("uint8")))
    y, x = np.nonzero(mat)
    hinh.append(h.crop((x.min() - 60, y.min() - 90, x.max() + 60, y.max() + 30)) if y.min() >= 90 else h.crop((x.min() - 60, 0, x.max() + 60, y.max() + 30)))
tam = O / "gen" / "_cot.png"
cot = []
for h in hinh:
    h.save(tam)
    cat_nen.cache_clear()
    cot.append(cat_nen(tam))
tam.unlink()
cat_nen.cache_clear()
cu = cat_nen(cu)

cao_max = max(c.height for c in cot)
k = 600 / cao_max  # bốn dáng giữ cỡ tương đối như trên tờ phác
ds = [("Dáng cũ", cu, 600 / cu.height, 190)] + [(n, c, k, x) for n, c, x in zip(nhan, cot, (550, 920, 1290, 1690))]
for n, c, r, x in ds:
    h = c.resize((round(c.width * r), round(c.height * r)), Image.LANCZOS)
    to.paste(h, (x - h.width // 2, 730 - h.height), h)
    d.text((x, 738), n, font=font(21), fill=CHU if n == "Dáng cũ" else mau, anchor="ma")
    b = h.resize((round(h.width * .4), round(h.height * .4)), Image.LANCZOS)
    to.paste((28, 33, 66), (x - b.width // 2, 1035 - b.height), b.getchannel("A").point(lambda v: 255 if v > 128 else 0))
d.line((40, 730, 1880, 730), fill=(190, 192, 200), width=2)
d.text((40, 780), "Tô đen", font=font(20), fill=CHU)
d.text((1880, 1048), "Ảnh AI, concept, chưa duyệt", font=font(16, False), fill=CHU, anchor="ra")
to.save(O / f"phac-dang-{sys.argv[1]}.png")
