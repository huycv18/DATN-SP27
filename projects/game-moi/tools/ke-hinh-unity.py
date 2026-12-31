"""U-307: kê hình đổi và hình mới của bản web giữa hai commit, và Unity đang có bản nào. Chỉ đọc bên Unity.
Chạy từ gốc repo: python -X utf8 -B projects/game-moi/tools/ke-hinh-unity.py F:/The-Novent [commit cũ] [commit mới]
Ra projects/game-moi/ban-giao/unity/hinh-130-164.csv"""
import csv, io, json, re, subprocess, sys
from collections import Counter
from pathlib import Path
from PIL import Image, ImageChops

UNITY = Path(sys.argv[1]) / "Assets"; CU, MOI = (sys.argv[2:4] + ["fe513986", "d9190519"][len(sys.argv[2:4]):])
WEB = "projects/game-moi/greybox-web/"; ANH = WEB + "anh/"; RA = Path("projects/game-moi/ban-giao/unity/hinh-130-164.csv")
HINH = (".webp", ".png")
git = lambda *a: subprocess.run(["git", *a], capture_output=True, check=True).stdout
def cay(c): return {d.split("\t")[1][len(ANH):]: d.split()[2] for d in git("ls-tree", "-r", c, "--", ANH).decode("utf8").splitlines()}
def tep(c, p): return git("cat-file", "blob", f"{c}:{p}")
def anh(b): return Image.open(io.BytesIO(b) if isinstance(b, bytes) else b).convert("RGBA")
def giong(a, b):
    """Cùng cỡ và gần như cùng điểm ảnh. Unity giữ PNG đổi từ webp nên cho lệch nhỏ. Màu dưới vùng trong suốt không tính."""
    if a.size != b.size: return False
    nen = lambda i: Image.alpha_composite(Image.new("RGBA", i.size, (128, 128, 128, 255)), i).convert("RGB")
    lech = ImageChops.difference(nen(a), nen(b)).convert("L").histogram()
    return sum(lech[9:]) <= sum(lech) * 0.001

cu, moi = cay(CU), cay(MOI)
manifest = {}
with open(UNITY / "_Project/Art/Placeholder/AssetManifest.csv", encoding="utf-8-sig") as f:
    for d in csv.DictReader(f): manifest.setdefault(d["SourceInRepo"].removeprefix(ANH), []).append(d["File"])
def noi(d): return UNITY / "_Project/Art/Placeholder" / d.removeprefix("Art/")
tranh = {}  # mã nội dung trong tên hình cảnh -> chỗ Unity đang giữ
for p in (UNITY / "NoventAssets/Paintings").rglob("*.png"): tranh.setdefault(p.stem, []).append(p.relative_to(UNITY).as_posix())
ma = "\n".join(tep(MOI, p).decode("utf8", "ignore") for p in git("ls-tree", "-r", "--name-only", MOI, "--", WEB + "src", ANH, WEB + "index.html").decode("utf8").splitlines() if p.endswith((".mjs", ".html", ".json")))
VIEC = [(r"^phim/", "U-201"), (r"^(splash|cua|khi)/", "U-202"), (r"^menu/", "U-206"), (r"nen-home|vong-chan|^ui/tranh/dung-", "U-206"), (r"^nhan-vat/(ingrid|linh)", "U-303"), (r"^nhan-vat/", "U-302"), (r"^trum-3d/|BS-1|CORE_", "U-304"), (r"^sinh-vat/", "U-305"),
        (r"elonko|trumbo|VIP|QST-", "U-208"), (r"TALLY", "U-207"), (r"/CGO-", "U-108"), (r"bom-", "U-104"), (r"dau-ve|dong-ho|^ui/dau/(chi|map)|may-d", "U-205"), (r"tikko|^bat-|ngam|khai-thac|phao", "U-204"), (r"neo-", "U-107")]
# Có trong gói 164 nhưng mã không vẽ tới, đã soi tay từng dòng trong src
THOI = [(r"^vong-chan-", "bỏ, vòng dưới chân đã gỡ (GD-214)"), (r"^splash/ngu-dong", "bỏ, tranh màn tải cũ (GD-221)"), (r"^menu/menu-(mui-ten|net-phan|vet-chon)|nen-home-", "bỏ, mã 164 không gọi")]
DUNG = r"^nhan-vat/(ingrid|linh)-3d|hv-voTrong" # tên ghép lúc chạy
hang = []
for p in sorted(set(cu) | set(moi)):
    if not p.endswith(HINH) or cu.get(p) == moi.get(p): continue
    ten = Path(p).stem; doi = "mới" if p not in cu else "bỏ" if p not in moi else "đổi"
    dt = p.startswith(("ui/dt-", "nho/"))
    canh = p.startswith("canh/")
    if canh: giu, ban = tranh.get(ten, []), ""
    else: giu, ban = ["_Project/Art/Placeholder/" + d.removeprefix("Art/") for d in manifest.get(p, [])], ""
    if giu:
        u = anh(UNITY / giu[0]) if (UNITY / giu[0]).exists() else None
        if canh: ban = "đã có" # tên là mã nội dung
        elif u is None: ban = "có trong bảng, thiếu file"
        elif p in moi and giong(u, anh(tep(MOI, ANH + p))): ban = "bản 164"
        elif p in cu and giong(u, anh(tep(CU, ANH + p))): ban = "bản 130"
        else: ban = "khác cả hai"
    goi = "" if doi == "bỏ" else "có" if ten in ma or re.search(re.escape(re.sub(r"[-_](\d+|[a-z]+)$", "", ten)) + r"[-_]?\$\{", ma) else "không thấy"
    if re.search(DUNG, p): goi = "có"
    thoi = next((v for r, v in THOI if re.search(r, p)), "")
    if thoi and doi != "bỏ": goi = "không"
    if thoi and doi != "bỏ": lam = thoi
    elif dt: lam = "bỏ, chỉ cho điện thoại"
    elif re.search(r"-2d$", ten): lam = "bỏ, hình dự phòng khi máy không chạy được 3D"
    elif doi == "bỏ": lam = "gỡ khỏi Unity" if giu else "không cần làm"
    elif ban in ("bản 164", "đã có"): lam = "không cần làm"
    elif goi == "không thấy": lam = "hỏi lại, không thấy mã web gọi tên"
    else: lam = "thay" if giu else "đưa sang"
    co = "x".join(map(str, anh(tep(MOI if p in moi else CU, ANH + p)).size))
    viec = "U-307" if canh else next((v for r, v in VIEC if re.search(r, p)), "U-307")
    hang.append(dict(File=p, Change=doi, Size=co, InUnity=ban or "chưa có", UnityFile=" | ".join(giu), UsedInWeb164=goi, Action=lam, Task=viec))
bang = json.loads(tep(MOI, ANH + "bang-anh.json"))["images"].values()
co_ten = {v.get("file") for v in bang}
for p in sorted(moi): # hình không đổi từ 130 mà bên Unity chưa từng nhận
    if p.endswith(HINH) and cu.get(p) == moi[p] and not p.startswith("canh/") and p not in manifest and p in co_ten:
        hang.append(dict(File=p, Change="không đổi", Size="x".join(map(str, anh(tep(MOI, ANH + p)).size)), InUnity="chưa có", UnityFile="", UsedInWeb164="có trong bảng hình", Action="kiểm khi làm, thiếu từ bản 130", Task="U-109" if "TOL-" in p else "U-307"))
with RA.open("w", encoding="utf-8-sig", newline="") as f:
    w = csv.DictWriter(f, hang[0]); w.writeheader(); w.writerows(hang)
print(len(hang), Counter((h["Change"], h["InUnity"], h["Action"]) for h in hang))
# Cảnh đổi cách đặt: so bảng đặt hình từng cảnh
for p in sorted(x for x in set(cu) | set(moi) if re.fullmatch(r"canh/[^/]+\.json", x)):
    if cu.get(p) == moi.get(p): continue
    doc = lambda c, k: json.loads(tep(c, ANH + p))["images"] if p in k else {}
    a, b = doc(CU, cu), doc(MOI, moi)
    print(p, "mảnh", len(a), "->", len(b), "| thêm", len(b.keys() - a.keys()), "bớt", len(a.keys() - b.keys()), "đổi chỗ hay hình", sum(a[k] != b[k] for k in a.keys() & b.keys()), "| hình Unity chưa có", len({Path(v["file"]).stem for v in b.values() if "file" in v} - set(tranh)))
print("Không thấy mã gọi:", [h["File"] for h in hang if h["UsedInWeb164"] == "không thấy"])
