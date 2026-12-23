"""Đo lệch vành neo giữa khung và ảnh sinh. python -X utf8 do_c6_v2.py gen/ten.png. Quá 0,5 u là hỏng."""
import sys
from math import hypot
from PIL import Image
from khung_c6_v2 import C, U, VANH, ch

def tam(im, u, v):
    """Tâm khung bao các giác hút lam băng quanh (u, v), trừ phần xúc tu che nên lấy khung bao, không lấy trọng tâm."""
    p = [(x, y) for x in range(int(u) - 75, int(u) + 75) for y in range(int(v) - 75, int(v) + 75)
         for r, g, b in [im.getpixel((x, y))] if b > 195 and b - r > 28 and r > 90]
    assert len(p) > 200, "không thấy vành neo"
    X, Y = [a for a, _ in p], [b for _, b in p]
    return (min(X) + max(X)) / 2, (min(Y) + max(Y)) / 2

goc, moi = (Image.open(C / f).convert("RGB").resize((1920, 1080), Image.LANCZOS) for f in ("khung/c6-v2.png", sys.argv[1]))
for k, z in VANH.items():
    a, b = tam(goc, *ch(*z)), tam(moi, *ch(*z)); l = hypot(a[0] - b[0], a[1] - b[1]) / U
    print(f"neo {k}: khung ({a[0]:.0f}, {a[1]:.0f}), ảnh ({b[0]:.0f}, {b[1]:.0f}), lệch {l:.2f} u", "ĐẠT" if l <= .5 else "HỎNG")
