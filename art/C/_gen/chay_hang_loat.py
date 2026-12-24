"""Sinh song song mọi hình đang chờ, không cần phiên Claude canh.

Dùng: python -X utf8 chay_hang_loat.py --tu 09:21   |   --thu: chỉ kiểm file, không sinh
Hình đã có thì bỏ qua, nên chạy lại chỉ làm nốt phần thiếu.
"""
import ctypes, subprocess, sys, tempfile, threading, time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta
from pathlib import Path

C = Path(__file__).resolve().parents[1]
B, U = C / "16-concept-art-v2/boi-canh-moi/gen", C / "08-ui-art"
P = C / "12-nhan-dien/poster/chung-mot-hoi/gen"
GOC, STYLE, T1 = B / "ref-goc.png", B / "ref-style.png", B / "t1-1.png"


def poster(n, *r):
    return (f"g{n}", P, P / f"p-g{n}.txt", [P / "ref-net.png", P / "ref-hai-nguoi.png", *(P / x for x in r)], True, None)


# tên, nơi ra, mô tả, hình mẫu, sửa hình?, phải chờ hình nào. Thứ tự là độ ưu tiên
VIEC = [
    ("xuong-iso", U / "hop-thoai/gen", U / "hop-thoai/gen/prompt-nen.txt", [GOC, STYLE], False, None),
    ("t1", B, B / "prompt-t1.txt", [GOC, STYLE, B / "ref-t1.png"], False, None),
    ("lien-lac-iso", U / "cai-dat/gen", U / "cai-dat/gen/prompt-nen.txt", [GOC, STYLE], False, None),
    ("menu-nen", U / "menu-chinh/gen", U / "menu-chinh/gen/prompt-nen.txt", [STYLE, U / "menu-chinh/menu-v1.png"], False, None),
    ("ingrid-mieng", U / "hop-thoai/gen", U / "hop-thoai/gen/prompt-ingrid.txt", [U / "hop-thoai/gen/ref-dau.png"], True, None),
    ("t2", B, B / "t2.txt", [GOC, STYLE, T1, B / "ref-t2.png"], False, T1),
    ("t3", B, B / "t3.txt", [GOC, STYLE, T1, B / "ref-t3.png"], False, T1),
    ("n1", B, B / "n1.txt", [GOC, STYLE, T1], False, T1),
    ("n2", B, B / "n2.txt", [GOC, STYLE, T1], False, T1),
    ("n3", B, B / "n3.txt", [GOC, STYLE, T1], False, T1),
    ("n1-khop", B, B / "n1-khop.txt", [B / "ref-chot-xuong.png", B / "ref-chot-lien-lac.png"], False, None),
    ("n2-khop", B, B / "n2-khop.txt", [B / "ref-chot-xuong.png", B / "ref-chot-lien-lac.png"], False, None),
    ("n3-khop", B, B / "n3-khop.txt", [B / "ref-chot-xuong.png", B / "ref-chot-lien-lac.png"], False, None),
    ("t1-khop", B, B / "t1-khop.txt", [B / "ref-chot-xuong.png", B / "ref-chot-lien-lac.png"], False, None),
    ("t3-khop", B, B / "t3-khop.txt", [B / "ref-chot-xuong.png", B / "ref-chot-lien-lac.png"], False, None),
    ("t1-toi", B, B / "t1-toi.txt", [B / "t1-1.png", B / "ref-tong.png", GOC], True, None),
    ("t2-toi", B, B / "t2-toi.txt", [B / "t2-1.png", B / "ref-tong.png", GOC], True, None),
    ("t3-toi", B, B / "t3-toi.txt", [B / "t3-sua-1.png", B / "ref-tong.png", GOC], True, None),
    ("n1-toi", B, B / "n1-toi.txt", [B / "n1-sua-1.png", B / "ref-tong.png", GOC], True, None),
    ("n2-toi", B, B / "n2-toi.txt", [B / "n2-1.png", B / "ref-tong.png", GOC], True, None),
    ("n3-toi", B, B / "n3-toi.txt", [B / "n3-1.png", B / "ref-tong.png", GOC], True, None),
    ("menu-kho", U / "menu-chinh/gen", U / "menu-chinh/gen/prompt-kho.txt", [B.parent / "ref/style.webp", U / "menu-chinh/gen/ref-driftmoth.png"], False, None),
    ("t3-sua", B, B / "t3-sua.txt", [B / "t3-1.png"], True, None),
    ("n1-sua", B, B / "n1-sua.txt", [B / "n1-1.png"], True, None),
    poster(2, "ref-linh.png"), poster(4, "ref-eel.png"), poster(6, "ref-daskel.png"),
    poster(3), poster(7), poster(5, "ref-ingrid.png"),
]
het_luot = threading.Event()
xong = {str(T1): threading.Event()}
khoa = threading.Lock()


def ram_trong_gb():
    class M(ctypes.Structure):
        _fields_ = [("n", ctypes.c_ulong), ("tai", ctypes.c_ulong)] + [(f"a{i}", ctypes.c_ulonglong) for i in range(7)]
    m = M(); m.n = ctypes.sizeof(M)
    ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m))
    return m.a1 / 2**30


def noi(s):
    print(f"{datetime.now():%H:%M:%S} {s}", flush=True)


def ve(v):
    ten, ra, mo_ta, ref, sua, cho = v
    hinh = ra / f"{ten}-1.png"
    try:
        if hinh.exists():
            return ten, "đã có"
        if cho:
            xong[str(cho)].wait()
            if not cho.exists():
                return ten, "bỏ, thiếu T1"
        with khoa:  # từng lượt một được xét RAM, giãn 20 giây để số đo kịp đổi
            while ram_trong_gb() < 2:
                time.sleep(20)
            if het_luot.is_set():
                return ten, "chưa vẽ, hết lượt"
            noi(f"bắt đầu {ten}, RAM trống {ram_trong_gb():.1f} GB")
            lenh = [sys.executable, "-I", str(C / "_gen/gen_concept.py"), "--prompt-file", str(mo_ta), "--out-dir", str(ra), "--name", ten]
            for r in ref:
                lenh += ["--ref", str(r)]
            p = subprocess.Popen(lenh + (["--edit"] if sua else []), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf8", errors="replace")
            time.sleep(20)
        ghi = p.communicate()[0]
        if hinh.exists():
            noi(f"XONG {hinh}")
            return ten, "xong"
        nhat_ky = Path(tempfile.gettempdir()) / f"gen-{ten}.log"
        if '"quota": true' in ghi or (nhat_ky.exists() and "usage_limit_reached" in nhat_ky.read_text("utf8", "replace")):
            het_luot.set()
        noi(f"HỎNG {ten}: {ghi[-300:]}")
        return ten, "hỏng"
    finally:
        if str(hinh) in xong:
            xong[str(hinh)].set()


def main():
    thieu = [str(f) for v in VIEC for f in [v[2], *v[3]] if f != T1 and not f.is_file()]
    assert not thieu, f"thiếu file: {thieu}"
    assert len({(v[0], v[1]) for v in VIEC}) == len(VIEC) and ram_trong_gb() > 0
    if "--thu" in sys.argv:
        return noi(f"đủ file cho {len(VIEC)} hình, RAM trống {ram_trong_gb():.1f} GB")
    if "--tu" in sys.argv:
        gio, phut = map(int, sys.argv[sys.argv.index("--tu") + 1].split(":"))
        moc = datetime.now().replace(hour=gio, minute=phut, second=0)
        while datetime.now() < moc:
            time.sleep(30)
    for lan in range(3):  # giờ mở lại chỉ là ước chừng, còn báo hết lượt thì đợi 10 phút thử lại
        het_luot.clear(); xong[str(T1)].clear()
        with ThreadPoolExecutor(2) as ex:  # việc chờ T1 xếp sau T1 nên không kẹt
            kq = list(ex.map(ve, VIEC))
        noi(str(kq))
        if het_luot.is_set():
            time.sleep(600)
        elif any(k == "hỏng" for _, k in kq):
            time.sleep(20)
        else:
            break
    sys.exit(any(k not in ("xong", "đã có") for _, k in kq))


main()
