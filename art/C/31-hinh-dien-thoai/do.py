"""GD-151: cân bộ hình của game theo nhóm. Mỗi file đếm một lần. python -B -X utf8 do.py [thư mục anh]
Nén: MB file phải tải. Mở: MB khi giải nén, rộng x cao x 4 byte. Nửa cỡ: mở ở nửa mỗi chiều, còn một phần tư."""
import json, sys, collections
from pathlib import Path
from PIL import Image
G = Path(__file__).resolve().parents[3] / "projects/game-moi/greybox-web/anh"
LOP = {"san": "Cảnh: sàn, nền", "L1": "Cảnh: vật L1", "L2": "Cảnh: lớp sâu L2 tới L4", "L3": "Cảnh: lớp sâu L2 tới L4", "L4": "Cảnh: lớp sâu L2 tới L4", "L0": "Cảnh: vật L1", "ngoai": "Cảnh: ngoài vách", "sang": "Cảnh: lớp đèn"}


def nhom(A=G):
    d = json.loads((A / "bang-anh.json").read_text("utf8")); ra = {}
    def dat(f, n):
        if isinstance(f, str) and (A / f).is_file(): ra.setdefault(f.replace("\\", "/"), n)
    for r in d["images"].values():
        n = LOP.get(r.get("lop"), "Cảnh: khác") if r["type"] == "room" else "Sinh vật, tấm cũ" if any(k in str(r.get("file")) for k in ("DL-G", "BS-1")) else "Vật rời, khối"
        for k in ("file", "top", "side"): dat(r.get(k), n)
        for c in r.get("cells", []): dat(c.get("top"), n); dat(c.get("side"), n)
    for f in d["icons"].values(): dat(f, "Icon")
    for k, f in d["pictures"].items(): dat(f, "Tranh màn, chân dung")
    def tim(o):
        if isinstance(o, dict): [tim(v) for v in o.values()]
        elif isinstance(o, list): [tim(v) for v in o]
        else: dat(o, "Giao diện")
    tim(d["giaoDien"])
    for p in A.rglob("*"):
        if p.suffix not in (".webp", ".png", ".jpg"): continue
        f = p.relative_to(A).as_posix()
        if f in ra: continue
        t = f.split("/")[0]; ra[f] = {"nhan-vat": "Nhân vật", "sinh-vat": "Sinh vật, bộ phận", "splash": "Splash", "ui": "Giao diện"}.get(t, "Không khai trong bảng")
    return ra


def can(A=G):
    b = collections.defaultdict(lambda: [0, 0, 0, 0])
    for f, n in nhom(A).items():
        w, h = Image.open(A / f).size; o = b[n]; o[0] += 1; o[1] += (A / f).stat().st_size / 1e6; o[2] += w * h * 4 / 1e6; o[3] += ((w + 1) // 2) * ((h + 1) // 2) * 4 / 1e6
    return b


if __name__ == "__main__":
    b = can(Path(sys.argv[1])) if len(sys.argv) > 1 else can(); print(f"{'Nhóm':28}{'File':>6}{'Nén MB':>9}{'Mở MB':>9}{'Nửa cỡ':>9}")
    for n, o in sorted(b.items(), key=lambda t: -t[1][2]): print(f"{n:28}{o[0]:6}{o[1]:9.2f}{o[2]:9.1f}{o[3]:9.1f}")
    print(f"{'Tổng':28}{sum(o[0] for o in b.values()):6}{sum(o[1] for o in b.values()):9.2f}{sum(o[2] for o in b.values()):9.1f}{sum(o[3] for o in b.values()):9.1f}")
