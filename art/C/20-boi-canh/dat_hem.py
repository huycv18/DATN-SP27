"""Nền cho hẻm, ngách và VG7 (chưa có tranh): L3 và L4 đặt chung trong file LM-KEEL, lấy món của hai vùng gần nhất. python -B -X utf8 dat_hem.py [ghep]"""
import json, sys, collections, numpy as np, dat_vung as V
from scipy import ndimage as nd
from PIL import Image, ImageDraw
TAM = np.array(V.man(230, 34)); MA = "LM-KEEL"; goc_vung = V.vung
V.vung = lambda k: (None, None, TAM, [], 12) if k == MA else goc_vung(k)
MON = {"VG1": [("vg1-nen-man", 31), ("vg1-nen-phang", 29)], "VG2": [("vg2-nen-cao-bac", 29.5), ("vg2-nen-cao-2", 29.5)], "VG3": [("vg3-nen-vo", 34), ("vg1-nen-phang", 34)], "VG4": [("vg4-nen-tuong", 28)], "VG5": [("vg5-mep-rach", 35), ("vg6-suon-da", 40)], "VG6": [("vg6-suon-da", 33)], "VG7": [("vg7-nen-da", 32)], "VG8": [("vg8-nen-bang", 38), ("vg6-suon-da", 40)]}
XA = {"VG1": "xa-cradle", "VG2": "xa-cradle", "VG3": "xac", "VG4": "xac", "VG5": "xac", "VG6": "vg6-suon-da", "VG7": "vg6-suon-da", "VG8": "vg6-suon-da"}
def xep():
    d = json.loads(V.MAP.read_text("utf8")); o = np.array(d["Outline"], float); lo, hi = o.min(0) - 4, o.max(0) + 4; im = Image.new("L", tuple(int(v) for v in np.ceil(hi - lo))); ImageDraw.Draw(im).polygon([tuple(p - lo) for p in o], fill=255); a = np.asarray(im) > 0; zs, xs = np.nonzero(a[::3, ::3]); P = np.stack([xs * 3 + lo[0], zs * 3 + lo[1]], 1); Q = np.array([V.man(x, z) for x, z in P]); xa = {}
    for k in MON:      # khoảng cách từ mỗi chỗ đứng tới ranh từng vùng (u màn)
        m, den, _, _, px = goc_vung(k); a0 = np.array(den(0, 0)); le = 60; t = nd.distance_transform_edt(~np.pad(m, le * int(px) // 1)) / px; ix = np.round((Q - a0) * px).astype(int) + le * int(px); trong = (ix[:, 0] >= 0) & (ix[:, 1] >= 0) & (ix[:, 0] < t.shape[1]) & (ix[:, 1] < t.shape[0]); v = np.full(len(Q), 999.); v[trong] = t[ix[trong, 1], ix[trong, 0]]; xa[k] = v
    k_ = list(MON); X = np.stack([xa[k] for k in k_], 1); hem = X.min(1) > 3; C = Q[hem]; print("chỗ đứng", len(Q), "ngoài mọi vùng có tranh", len(C)); mon = []; g = np.random.default_rng(5); dem = collections.Counter()
    for lop, buoc, nua in (("L4", (42, 23), (33, 19)), ("L3", (29, 15), (25, 14))):
        f = V.TROI[lop]; T = f * (C - TAM); lo2, hi2 = T.min(0) - 12, T.max(0) + 12
        for j, y in enumerate(np.arange(lo2[1], hi2[1], buoc[1])):
            for x in np.arange(lo2[0] + (j % 2) * buoc[0] / 2, hi2[0], buoc[0]):
                p = np.array((x, y)) + g.uniform(-1.5, 1.5, 2); e = np.abs(T - p); thay = (e[:, 0] < nua[0] - 2) & (e[:, 1] < nua[1] - 2)
                if thay.sum() < 3: continue
                hai = np.argsort(X[hem][thay].mean(0))[:2]; vg = k_[hai[(j + dem["n"]) % 2]] if lop == "L3" else k_[hai[0]]; dem["n"] += 1
                if lop == "L4": t, be = XA[vg], 46.
                else: ds = MON[vg]; t, be = ds[dem[vg] % len(ds)]; dem[vg] += 1
                xz = V.nguoc(*(TAM + p)); mon.append([t, lop, round(float(xz[0]), 1), round(float(xz[1]), 1), float(be), 0])
    b = json.loads(V.BANGD.read_text("utf8")); b[MA] = dict(vung=MA, khung=[], mon=mon); V.ghi_bang(b); print(collections.Counter(v[1] for v in mon), collections.Counter(v[0] for v in mon)); np.save(V.KHO2 / "hem.npy", P[hem])
    m = X.min(1); g = np.random.default_rng(1)
    for a, b_ in ((5, 7), (8, 10), (11, 13)): print(f"cách ranh {a}-{b_} u:", [tuple(int(v) for v in p) for p in g.permutation(P[(m > a) & (m < b_)])[:4]])
if __name__ == "__main__":
    if "ghep" in sys.argv:
        import ghep_vung as G
        G.LO = 700; G.main(MA)
    else: xep()
