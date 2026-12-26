"""Đỉnh RAM riêng từng pha (chuan, dung) bằng luồng lấy mẫu 5 ms, kèm hàm đang chạy lúc đỉnh. python pha.py x0 y0 x1 y1"""
import sys, threading, time, traceback; from pathlib import Path; S = Path(__file__).parent; src = (S / "thunho.py").read_text("utf8"); sys.argv = ["x", *sys.argv[1:], "moi"]
exec(compile(src.split('\nif che == "ca":\n')[0].replace("Path(__file__).parent", f"Path(r'{S}')"), "t", "exec"))
def nay(): m = M(); m.cb = ctypes.sizeof(m); ctypes.windll.psapi.GetProcessMemoryInfo(ctypes.c_void_p(ctypes.windll.kernel32.GetCurrentProcess()), ctypes.byref(m), m.cb); return m.v1 / 2**20
dinh = {}; chinh = threading.main_thread().ident; dung_ = [0]
def mau():
    while not dung_[0]:
        r = nay(); f = sys._current_frames().get(chinh); ds = [(x.f_code.co_name, x.f_lineno) for x in (q[0] for q in traceback.walk_stack(f)) if "20-boi-canh" in x.f_code.co_filename.replace("\\", "/") or "file-ve" in x.f_code.co_filename]; ten = next((n for n, _ in ds[::-1] if n in ("chuan", "dung")), "khac")
        for k in (ten, ten + " " + "/".join(f"{n}:{l}" for n, l in ds[::-1][-3:])):
            if r > dinh.get(k, 0): dinh[k] = r
        time.sleep(.005)
t_ = threading.Thread(target=mau); t_.start(); chay(C.P); dung_[0] = 1; t_.join()
for p in ("chuan", "dung"): print(p, "đỉnh riêng", round(dinh.get(p, 0)), "|", [(k[len(p) + 1:], round(v)) for k, v in sorted(dinh.items(), key=lambda q: -q[1]) if k.startswith(p + " ")][:6])
