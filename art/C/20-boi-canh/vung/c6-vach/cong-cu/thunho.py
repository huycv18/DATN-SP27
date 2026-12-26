"""Thử trên ô nhỏ: dung() cũ và mới từ cùng đầu vào phải ra cùng lớp, đo đỉnh RAM. python thunho.py x0 y0 x1 y1 [cu|moi|ca]"""
import sys, ctypes, time, tempfile, importlib.util, copy, numpy as np; from pathlib import Path; from PIL import Image
S = Path(__file__).parent; sys.path[:0] = [".", "../../tools/file-ve"]; O = tuple(map(int, sys.argv[1:5])); che = sys.argv[5]
import os, tach_cinder as C, file_ve as FV; C.T.DAI = int(os.environ.get('DAI', 0))
class M(ctypes.Structure): _fields_ = [("cb", ctypes.c_ulong), ("pf", ctypes.c_ulong)] + [(f"v{i}", ctypes.c_size_t) for i in range(8)]
def ram():
    m = M(); m.cb = ctypes.sizeof(m); ctypes.windll.kernel32.GetCurrentProcess.restype = ctypes.c_void_p; ctypes.windll.psapi.GetProcessMemoryInfo(ctypes.c_void_p(ctypes.windll.kernel32.GetCurrentProcess()), ctypes.byref(m), m.cb); return m.v0 / 2**20
D0 = C.D; t = Path(tempfile.mkdtemp()); (t / "gpt/C6").mkdir(parents=True); (t / "mon").mkdir(); (t / "mon/viet.png").write_bytes((D0 / "mon/viet.png").read_bytes())
for f in ("C6-kin.png", "gpt/C6/kin-truoc.png"):
    if (D0 / f).exists(): Image.open(D0 / f).convert("RGB").crop(O).save(t / f)
Kho = C.K.Kho
def kho(ma): k = Kho(ma); k.goc = O[:2]; k.ox -= O[0]; k.oy -= O[1]; k.co = (O[2] - O[0], O[3] - O[1]); return k
C.K.Kho = kho; C.D = t; h = C.HAT["C6"]; C.HAT["C6"] = tuple(v - O[i % 2] for i, v in enumerate(h)); goc = C.chuan
nho = {}; KH = {}
def chuan(ma):
    if ma not in nho: nho[ma] = goc(ma); KH.update(C.KHUAT)
    k, a, ra, tr = nho[ma]; return copy.copy(k), a, {q: m.copy() for q, m in ra.items() if m.any()}, tr
print("nen python MB", round(ram())); luc = time.time(); chuan("C6") if che == "ca" else None; C.chuan = chuan if che == "ca" else goc
psd0 = FV.psd
def that(x, co, cay): ra0.extend(cay); psd0(x, co, cay); print("sau ghi psd, đỉnh MB", round(ram()), "psd MB", round(x.stat().st_size / 1e6))
ra0 = []
def cli(*l):
    import subprocess; m = M(); m.cb = ctypes.sizeof(m); ctypes.windll.psapi.GetProcessMemoryInfo(ctypes.c_void_p(ctypes.windll.kernel32.GetCurrentProcess()), ctypes.byref(m), m.cb); print('python lúc gọi cli, đỉnh/đang giữ MB', round(m.v1 / 2**20)); q = time.time(); p = subprocess.Popen([str(FV.CLI), *map(str, l)], stdout=subprocess.PIPE, stderr=subprocess.PIPE); p.communicate(); m = M(); m.cb = ctypes.sizeof(m); ctypes.windll.psapi.GetProcessMemoryInfo(ctypes.c_void_p(int(p._handle)), ctypes.byref(m), m.cb); print("photocraft-cli mã", p.returncode, "giây", round(time.time() - q, 1), "đỉnh MB", round(m.v0 / 2**20))
FV.cli = cli
class Xong(Exception): pass
def chay(P):
    C.KHUAT.clear(); C.KHUAT.update({t: v for t, v in KH.items()})
    ra = []
    def psd(x, co, cay): ra.extend(cay); raise Xong
    C.P = P; P.D = t; P.PHONG.pop("C6", None); FV.psd = psd if che == 'ca' else that; ng = P.T.den_sang; q = time.time()
    try: C.moc_noi("C6"); P.dung("C6", t / "x.pcraft", None)
    except Xong: pass
    P.T.den_sang = ng; print(P.__name__, "giây", round(time.time() - q, 1), "đỉnh MB", round(ram())); return ra
def cu():
    ds = []
    for ten in ("tach_c1", "tach_phong"):
        sp = importlib.util.spec_from_file_location(ten + "_cu", S / "cu" / f"{ten}.py"); m = importlib.util.module_from_spec(sp); sys.modules[sp.name] = m; sp.loader.exec_module(m); ds.append(m)
    ds[1].T = ds[0]; C.T = ds[0]; ds[0].D = t; return ds[1]
if che == "ca":
    T0 = C.T; a = chay(C.P); g = C.chuan
    def cf(ma): k, a_, ra, tr = g(ma); return k, a_.astype(np.float32), ra, tr
    C.chuan = cf; b = chay(cu())
    di = lambda ds, d="": [w for n in ds for w in (di(n["con"], d + n["ten"] + "/") if "con" in n else [(d + n["ten"], n)])]
    A, B = di(a), di(b); assert [q[0] for q in A] == [q[0] for q in B], (len(A), len(B)); lech = 0
    for (n, p), (_, q) in zip(A, B):
        assert p["anh"].size == q["anh"].size and (p["x"], p["y"]) == (q["x"], q["y"]), (n, p["anh"].size, q["anh"].size, p["x"], q["x"], p["y"], q["y"])
        u, w = [np.asarray(v["anh"].convert("RGBA"), int) for v in (p, q)]; c = np.abs(u[..., :3] * u[..., 3:] - w[..., :3] * w[..., 3:]) / 255 if n.startswith('Ánh sáng') else np.abs(u - w); vis = np.maximum(u[..., 3], w[..., 3]) > 0; e = c[vis].max() if vis.any() else 0; lech = max(lech, e); e and print(n, "lệch tối đa", e, "số điểm", int((c.max(2) > 0)[vis].sum()))
    print(len(A), "lớp giống nhau, lệch tối đa", lech)
else:
    chay(C.P)
    for n in ra0:
        if n["ten"] == "Ánh sáng": [print(v["ten"], v["anh"].size) for v in n["con"]]
    dt = 0; cu_ = {"PH-C6_D3_dong": 111325, "PH-C6_dong-nam": 475200, "PH-C6_ngang-cua": 48732, "PH-C6_dong-bac": 43071, "PH-C6_nam-dong": 245520}
    for n in ra0:
        if n["ten"] == "L1 Đồ":
            for m in n["con"]:
                q = [np.nonzero(np.asarray(v["anh"])[..., 3]) for v in m["con"]]; o = [(v["x"], v["y"]) for v in m["con"]]; x = [f(w[1]) + p[0] for w, p in zip(q, o) for f in (np.min, np.max)]; y = [f(w[0]) + p[1] for w, p in zip(q, o) for f in (np.min, np.max)]; s = int((max(x) - min(x) + 1) * (max(y) - min(y) + 1)); print(m["ten"], cu_.get(m["ten"]), "->", s); dt += s - cu_.get(m["ten"], 0) if m["ten"].startswith("PH-") else 0
    print("L1 tăng", dt, "điểm")
