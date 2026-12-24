"""VG1: thêm tấm mạn Cradle và tấm vỏ ở L2 cho nét, giữ L3, L4 phía sau. Chừa quanh bến Ember. python -B -X utf8 dat_vg1.py"""
import json, numpy as np, dat_vung as V, dat_358 as X
V.BANGD = V.D / "dat-vung.json"; m, den, tam, _, _ = V.vung("VG1"); b = json.loads(V.BANGD.read_text("utf8")); BEN = np.array(V.man(4, 36))
tam2 = X.nen("VG1", [("vg1-nen-man", 29, (0,)), ("vg1-nen-phang", 27, (0, 1))], (35, 17.5), hat=2, lop="L2")
nhin = lambda x, z: tam + (np.array(V.man(x, z)) - tam) / V.TROI["L2"]      # chỗ camera nhìn thẳng vào tấm
tam2 = [v for v in tam2 if np.any(np.abs(nhin(v[2], v[3]) - BEN) > (15, 9))]
cum = [v for v in b["VG1"]["mon"] if v[1] == "L2" and "nen" not in v[0]]; sau = [v for v in b["VG1"]["mon"] if v[1] != "L2"]
b["VG1"]["mon"] = sau + [[t, l, round(float(x), 1), round(float(z), 1), be, int(lat)] for t, l, x, z, be, lat in tam2] + cum; V.ghi_bang(b); print("tấm L2:", len(tam2), "cụm:", len(cum)); V.troi("VG1", 60, 5)
