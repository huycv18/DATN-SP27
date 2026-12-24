"""Dời tấm nền từ L2 về L3 khi game đã giữ nét lớp sâu (e133c75). L2 chỉ còn cụm dài tối đa 9 u, trừ lát cắt VG3 (gd-world cho phép). python -B -X utf8 ve_l3.py VG2 [VG3 ...]
Chạy lại không đổi thêm gì: tấm đã ở L3 thì thôi."""
import collections, json, sys, numpy as np, dat_vung as V, dat_358 as X
for ma in sys.argv[1:]:
    V.BANGD = V.D / ("dat-vung-358.json" if ma in ("VG3", "VG5", "VG8") else "dat-vung.json"); b = json.loads(V.BANGD.read_text("utf8")); _, _, tam, _, _ = V.vung(ma); mon = b[ma]["mon"]
    nen = lambda v: "-nen-" in v[0] or v[0].startswith(("xac", "xa-", "vg6-suon-da")) or v[0] == "vg5-vet-rach" and v[4] == 30
    def xuong(v, k=1.): p = tam + (np.array(V.man(v[2], v[3])) - tam) * V.TROI["L3"] / V.TROI["L2"]; x, z = V.nguoc(*p); return [v[0], "L3", round(float(x), 1), round(float(z), 1), round(v[4] * k, 1), v[5]]
    l4, l3, l2n, cum = [v for v in mon if v[1] == "L4"], [v for v in mon if v[1] == "L3"], [v for v in mon if v[1] == "L2" and nen(v)], [v for v in mon if v[1] == "L2" and not nen(v)]
    if ma == "VG1" and l2n: l3 = [[t, l, round(float(x), 1), round(float(z), 1), be, int(lat)] for t, l, x, z, be, lat in X.nen("VG1", [("vg1-nen-man", 30, (0,)), ("vg1-nen-phang", 29, (0, 1))], (30, 15), hat=2, lop="L3")]
    elif l2n and not any(nen(v) and not v[0].startswith("xac") for v in l3): l3 += [xuong(v, .82) for v in l2n]      # chưa có nền L3: chuyển xuống, thu nhỏ theo độ sâu
    giu = [v for v in cum if v[4] <= 9 or ma == "VG3"]; l3 += [xuong(v) for v in cum if v not in giu]; b[ma]["mon"] = l4 + l3 + giu; V.ghi_bang(b); print(ma, len(mon), "->", len(b[ma]["mon"]), dict(collections.Counter(v[1] for v in b[ma]["mon"])), "cụm L2:", [(v[0], v[4]) for v in giu]); V.troi(ma, 60, 5)
