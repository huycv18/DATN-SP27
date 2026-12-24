"""Bỏ tấm nền của một vùng mà vùng bên cạnh nhìn thấy nhiều hơn chính vùng đó. python -B -X utf8 bot_tran.py VG2 VG1   (bớt của VG2 trong VG1)"""
import json, sys, numpy as np, dat_vung as V
from PIL import Image
A, B = sys.argv[1:3]; V.BANGD = V.D / ("dat-vung-358.json" if A in ("VG3", "VG5", "VG8") else "dat-vung.json"); b = json.loads(V.BANGD.read_text("utf8")); _, _, tam, _, _ = V.vung(A); c = {}
for k in (A, B): m, den, _, _, _ = V.vung(k); ys, xs = np.where(m); s = slice(None, None, 97); c[k] = np.array([den(x, y) for x, y in zip(xs[s], ys[s])])
def thay(k, t, l, x, z, be): h = be * (lambda i: i.height / i.width)(Image.open(V.D / f"vung/cat/{t}.png")); d = np.abs((np.array(V.man(x, z)) - tam) - V.TROI[l] * (c[k] - tam)); return int(((d[:, 0] < 9 + be / 2) & (d[:, 1] < 4.5 + h / 2)).sum())
giu = []
for v in b[A]["mon"]:
    n = {k: thay(k, *v[:5]) for k in (A, B)}; xoa = "nen" in v[0] and v[1] == "L2" and n[B] > n[A]
    if n[B] and "nen" in v[0]: print("BỎ " if xoa else "giữ", v[0], v[1], [round(q) for q in v[2:5]], n)
    if not xoa: giu.append(v)
print(len(b[A]["mon"]), "->", len(giu)); b[A]["mon"] = giu; V.ghi_bang(b)
