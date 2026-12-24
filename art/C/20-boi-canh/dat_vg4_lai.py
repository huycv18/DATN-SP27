"""VG4: tấm đường ray thu từ 60 u về 34 u cho đúng tỉ lệ người và đủ nét, bỏ tấm mà trong VG4 không nhìn thấy (trước tràn sang VG2). Giữ nguyên lớp xa và cụm. python -B -X utf8 dat_vg4_lai.py"""
import json, numpy as np, dat_vung as V, dat_358 as X
V.BANGD = V.D / "dat-vung.json"; m, den, tam, _, _ = V.vung("VG4"); b = json.loads(V.BANGD.read_text("utf8")); BE, CAO = 34, 34 * 852 / 1737
ys, xs = np.where(m); k = slice(None, None, 97); cam = V.TROI["L2"] * (np.array([den(x, y) for x, y in zip(xs[k], ys[k])]) - tam)
thay = lambda x, z: (lambda d: ((d[:, 0] < 9 + BE / 2) & (d[:, 1] < 4.5 + CAO / 2)).mean())(np.abs(np.array(V.man(x, z)) - tam - cam))
tam2 = [v for v in X.nen("VG4", [("vg4-nen-tuong", BE, (0, 1))], (33, 13.5), hat=4, lop="L2") if thay(v[2], v[3]) > .01]; con = [v for v in b["VG4"]["mon"] if v[0] != "vg4-nen-tuong"]
b["VG4"]["mon"] = [v for v in con if v[1] != "L2"] + [[t, l, round(float(x), 1), round(float(z), 1), be, int(lat)] for t, l, x, z, be, lat in tam2] + [v for v in con if v[1] == "L2"]; V.ghi_bang(b); print("tấm:", len(tam2), "tổng:", len(b["VG4"]["mon"])); V.troi("VG4", 50, 5)
