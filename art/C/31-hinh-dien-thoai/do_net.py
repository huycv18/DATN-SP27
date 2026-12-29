"""GD-156: so ba độ nét hình cảnh và vật cho điện thoại khi camera lại gần. python -B -X utf8 do_net.py <thư mục nháp>
A 54 px mỗi u như hiện tại, B 81, C 108. Lớp sâu L2 tới L4 game tự làm mờ nên giữ như A, dòng "+sâu" là khi tăng cả lớp sâu. D chỉ tăng thứ nhìn gần: sàn, vật, tiền cảnh, hình rời. Tranh màn, chân dung, nhân vật, sinh vật không đổi.
Tải: nén lại webp chất lượng 82 rồi xếp gói theo xep-goi.json (base64). Mở: hình chạm khung cộng lề 550 px như amTruoc của render/canh.mjs."""
import io, json, sys, collections
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image
sys.path.insert(0, str(Path(__file__).resolve().parent))
import xuat_nho as X
G = X.G; GAN = ("san", "L1", "L0", None)      # sàn, vật, tiền cảnh: thứ người chơi nhìn gần. ngoai (ngoài vách) tối, sang (quầng đèn) mềm sẵn
SAU = ("L2", "L3", "L4"); HE = {"A": 2, "B": 4 / 3, "C": 1}
def he_so(r, pa, sau=False, gan=False):
    """Hệ số chia của một dòng bảng. Hình 216 px mỗi u chia đôi còn 108, đủ cho mọi phương án."""
    if gan and r["type"] == "room" and r.get("lop") not in GAN: return 2
    if gan == "chia" and pa == "C" and (r["type"] != "room" or r.get("room") in ("BEN-EMBER", "KEEL")): pa = "B"      # bến và hình rời dừng ở 81
    if r["type"] == "room": return 2 if r.get("lop") in SAU and not sau else HE[pa]
    d = r.get("pxPerU", 216); return 1 if d < 108 else 2 if d >= 216 else HE[pa]
def tep(r): return [r[k] for k in ("file", "top", "side") if r.get(k)] + [c[k] for c in r.get("cells", []) for k in ("top", "side") if c.get(k)]
def ke(pa, sau=False, gan=False):
    """{ file: chia } như xuat_nho, đổi hệ số của hình đang chia đôi trong bảng images. Một file nhiều dòng thì lấy bản nét nhất."""
    chia, _ = X.ke(); moi = {}
    for r in json.loads((G / "bang-anh.json").read_text("utf8"))["images"].values():
        for f in tep(r):
            if chia[f] == 2: moi[f] = min(moi.get(f, 9), he_so(r, pa, sau, gan))
    return {**chia, **moi}
def nen(v):
    f, c = v; a = G / f
    im = Image.open(a); w, h = im.size; b = io.BytesIO(); im = im.convert("RGBa" if "A" in im.getbands() or im.mode == "P" else "RGB"); im = im.resize((X.cat(w, c), X.cat(h, c)), Image.LANCZOS) if c != 1 else im
    im = im.convert("RGBA") if im.mode == "RGBa" else im; im.save(b, **(dict(format="WEBP", quality=82, alpha_quality=90, method=5) if f.endswith(".webp") else dict(format="PNG", optimize=True))); return f, min(b.tell(), a.stat().st_size) if c == 1 else b.tell()
def goi(co):
    xep = json.loads((Path(__file__).parent / "xep-goi.json").read_text("utf8")); g = collections.Counter()
    for f, n in co.items():
        ten = next((k for k, ds in xep.items() for m in ds if (f.startswith(m[:-1]) if m.endswith("*") else f == m)), None)
        if ten: g[ten] += n * 4 / 3
    return g
if __name__ == "__main__" and sys.argv[1:] != ["mo"]:
    kq = {}; viec = {}
    for ten, *k in (("A", "A"), ("B", "B"), ("C", "C"), ("B+sâu", "B", True), ("C+sâu", "C", True), ("D1 gần 81", "B", False, True), ("D2 gần 108, bến và hình rời 81", "C", False, "chia"), ("D3 gần 108", "C", False, True)): viec[ten] = ke(*k)
    cap = sorted({(f, c) for ch in viec.values() for f, c in ch.items()}); print(len(cap), "lượt nén")
    with ProcessPoolExecutor(4) as t: co = dict(zip(cap, (n for _, n in t.map(nen, cap, chunksize=16))))
    for ten, ch in viec.items():
        g = goi({f: co[f, c] for f, c in ch.items()}); kq[ten] = dict(goi={k: round(v / 1e6, 2) for k, v in g.most_common()}, tong=round(sum(g.values()) / 1e6, 2)); print(ten, kq[ten]["tong"], g.most_common(6))
    Path(sys.argv[1]).mkdir(parents=True, exist_ok=True); (Path(sys.argv[1]) / "net.json").write_text(json.dumps(kq, ensure_ascii=False), "utf8")
# ---------------------------------------------------------------- bộ nhớ khi mở, chạy riêng: python do_net.py mo

def mo(khoa, cam, size, rong=3197, cao=1080, le=550):
    """MB mở theo nhóm ở phương án A khi camera ở cam (px tranh 108/u). Hình chạm khung cộng lề thì mở cả tấm."""
    b = json.loads((G / "bang-anh.json").read_text("utf8")); k = 5 / size; ra = collections.Counter(); hx, hy = (rong / 2 + le) / k, (cao / 2 + le) / k; da = set()
    for t in {t for q in khoa for t in b["use"].get(q, [])}:
        r = b["images"][t]
        if r["type"] != "room" or r["file"] in da: continue
        s = 108 / r["pxPerU"]; X_, Y_ = lambda a: (a[0] - a[1]) * 108 * 2 ** -.5, lambda a: -(a[0] + a[1]) * 54; l = r.get("lop"); x, y = X_(r["at"]) - r["anchor"][0] * s, Y_(r["at"]) - r["anchor"][1] * s; w, h = (v * s for v in r["px"])
        if r.get("tam"): f = PARA.get(l, 1); x += (1 - f) * (cam[0] - X_(r["tam"])); y += (1 - f) * (cam[1] - Y_(r["tam"]))
        if x + w < cam[0] - hx or x > cam[0] + hx or y + h < cam[1] - hy or y > cam[1] + hy: continue
        da.add(r["file"]); n = "sâu" if l in SAU else "ngoài vách" if l == "ngoai" else "quầng đèn" if l == "sang" else "gần"; ra[n] += r["px"][0] * r["px"][1] / 1e6      # nửa cỡ: x4 byte, chia 4
    return ra
def para():
    import csv; return {r["RowID"]: float(r["Value"]) for r in csv.DictReader(open(G.parents[1] / "config/VisualDepth.csv", encoding="utf-8-sig")) if r["Field"] == "Parallax" and r["Table"] == "LayerVisualProfile"}
if __name__ == "__main__" and sys.argv[1:] == ["mo"]:
    PARA = para(); b = json.loads((G / "bang-anh.json").read_text("utf8")); U = b["use"]
    def tam(q): L = [b["images"][t] for t in U[q] if b["images"][t].get("lop") == "san"]; xs = [v for r in L for v in (-r["anchor"][0], r["px"][0] - r["anchor"][0])]; ys = [v for r in L for v in (-r["anchor"][1], r["px"][1] - r["anchor"][1])]; return ((min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2)
    tram = [q for q in U if q.startswith("tram:") and q.endswith("-da-sua")]; noi = [("bến Ember", ["canh:wake", "canh:wake:rong"], (-2749, -1944), (5.7, 3.6))]
    noi += [(q[5:], [q, "tram:HUB-da-sua"], tam(q), (5.7, 4.2)) for q in tram if "HUB" not in q]      # trạm giữ phòng đang đứng và phòng giữa
    noi += [("Cảng", ["tram:KH07-giao-thuong", "tram:KH07-giao-thuong:rong"], (0, 0), (6.5, 5.4))]
    ngoai = [(b["images"][t]["tam"]) for t in U["canh:wake"] if b["images"][t].get("lop") == "L2"][::4]; noi += [(f"ngoài trời {i + 1}", ["canh:wake"], ((a[0] - a[1]) * 108 * 2 ** -.5, -(a[0] + a[1]) * 54), (5.7, 3.6)) for i, a in enumerate(ngoai)]
    ci = [b["images"][t] for q in U if q == "canh:cinder" or q.startswith("room:C") for t in U[q] if b["images"][t].get("lop") == "san"]; ro = {}
    for r in ci: x = (r["at"][0] - r["at"][1]) * 108 * 2 ** -.5 - (r["anchor"][0] - r["px"][0] / 2) * 108 / r["pxPerU"]; y = -(r["at"][0] + r["at"][1]) * 54 - (r["anchor"][1] - r["px"][1] / 2) * 108 / r["pxPerU"]; ro.setdefault(r["room"], []).append((x, y))
    noi += [(f"Cinder {q}", ["canh:cinder", f"room:{q}"], tuple(sum(v) / len(v) for v in zip(*p)), (5.7, 3.6)) for q, p in ro.items()]
    for ten, khoa, c, sz in noi:
        for s in sz: m = mo(khoa, c, s); print(f"{ten:16} size {s}", {k: round(v, 1) for k, v in sorted(m.items())}, "A", round(sum(m.values())), "| gần B +", round(m["gần"] * 1.25), "C +", round(m["gần"] * 3), "| cả cảnh trừ sâu B +", round((sum(m.values()) - m["sâu"]) * 1.25), "C +", round((sum(m.values()) - m["sâu"]) * 3))
