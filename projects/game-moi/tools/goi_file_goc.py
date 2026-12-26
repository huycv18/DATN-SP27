"""Gom file vẽ nhiều lớp thành gói thứ hai cho Unity (ART-84 việc D). Chỉ đọc file gốc, chép nguyên, không commit.
Chạy từ gốc repo, sau goi_unity.py vì cần 04_Hinh/AssetManifest.csv: python -B -X utf8 projects/game-moi/tools/goi_file_goc.py [--chep] [--nen]
Ra goi-unity/TheNovent_Source_Layers/. Không cờ: chỉ lập bốn bảng và README, nhẹ máy. --chep: chép file lớn, bỏ qua file đã chép đúng, xóa file thừa trong thư mục này.
--nen: soát mã băm rồi nén ra TheNovent_Source_Layers.zip, cần RAM trống từ 2 GB.
File nhiều lớp trong các kho NGUON mà chưa có luật ở LAY hoặc BO thì dừng, không tự đoán."""
import csv, fnmatch, hashlib, re, shutil, sys, zipfile
from collections import Counter
from pathlib import Path
import numpy as np
from PIL import Image

KHO = Path("goi-unity"); RA = KHO / "TheNovent_Source_Layers"; ZIP = KHO / "TheNovent_Source_Layers.zip"
BANG = KHO / "TheNovent_Unity_Handover/04_Hinh/AssetManifest.csv"; ANH = "projects/game-moi/greybox-web/anh/"
FC, FV, A17, A34 = "file-craft/", "art/C/19-file-ve/", "art/C/06-moi-truong/art-17/nguon/photocraft/", "art/C/06-moi-truong/art-34/nguon/"
NGUON = (FC, FV, A17, A34); DUOI = {".pcraft", ".psd", ".vectorcraft", ".figcraft"}

# Luật bỏ, xét trước. Mẫu theo fnmatch, dấu * ăn cả dấu /
BO = [(FC + "PhotoCraft/tham-chieu/*", "Ảnh tham chiếu"), ("*REF*", "File tham chiếu"),
      (FC + "PhotoCraft/canh-khoi/*", "Bản khối nháp trước khi có tranh"),
      (FC + "PhotoCraft/canh/HM?.pcraft", "Khung trống, chưa vẽ gì"),
      *[(FC + f"PhotoCraft/canh/LM-{t}.pcraft", "Khung trống, chưa vẽ gì") for t in ("BROKENYARD", "COLDVAULT", "LONGHULL", "STONECROWN", "TWINSPIRE")],
      *[(f"*vat-pham/{t}.*", "Dáng cũ, đã thay bằng dáng mới ART-69") for t in ("TOL-401-bo-kich-nguon", "TOL-601-plasma-tether", "TOL-602-stasis-gun", "TOL-603-plasma-rifle", "TOL-604-mining-drill", "TOL-605-thermal-cutter", "TOL-606-salvage-cutter")],
      (FV + "nhan-vat/PC-01-viet.*", "Lượt đầu, đã thay bằng ba file theo dáng"),
      (FC + "PhotoCraft/nhan-vat-*", "Style cũ đã bỏ"), (FC + "VectorCraft/nhan-vat-*", "Style cũ đã bỏ"), (FC + "VectorCraft/poster-*", "Phác poster chưa chọn"),
      (FC + "FigCraft/ui-concept-v2.figcraft", "Bản cũ, v3 chép từ bản này rồi làm tiếp"), (FC + "FigCraft/ui-the-novent.figcraft", "Bản cũ của đợt UI 1"),
      ("*ENV-01*_a.*", "Bản thử, game không dùng"), ("*env-01-nen-troi-a.*", "Bản thử, game không dùng"), ("*ENV-07_a.*", "Bản thử, game không dùng"), ("*env-07-thien-thach-a.*", "Bản thử, game không dùng"),
      ("*ENV-03_*", "Vỏ tàu cũ, game không còn dùng"), ("*map-env-03-*", "Vỏ tàu cũ, game không còn dùng")]
LAY = [(FC + "PhotoCraft/*", "PhotoCraft/"), (FC + "FigCraft/ui-concept-v3.figcraft", "FigCraft/"),
       (FV + "*.pcraft", "PhotoCraft/"), (FV + "*.psd", "Photoshop/"), (A34 + "ENV-01_b.psd", "Photoshop/")]
khop = lambda s, luat: next((v for m, v in luat if fnmatch.fnmatchcase(s, m)), None)


def bam(p):
    """Đọc từng khúc, không nạp cả file."""
    with open(p, "rb") as f: return hashlib.file_digest(f, "sha256").hexdigest()


giong = lambda a, b: a.exists() and (a.stat().st_size, int(a.stat().st_mtime)) == (b.stat().st_size, int(b.stat().st_mtime))      # copy2 giữ ngày sửa


def gom():
    """Trả {đường trong gói: file gốc} và danh sách file bỏ kèm lý do. File ở kho khác trùng nội dung với file-craft thì bỏ. Hai file cùng nội dung trong file-craft giữ cả, vì tên file là mã cảnh."""
    lay, bo, da = {}, [], {}
    ds = sorted((p for n in NGUON for p in Path(n).rglob("*") if p.suffix in DUOI and p.is_file()), key=lambda p: (not p.as_posix().startswith(FC), p.as_posix())); cung = Counter(p.stat().st_size for p in ds)
    for p in ds:
        s = p.as_posix()
        if ly := khop(s, BO): bo.append((s, ly)); continue
        h = bam(p) if cung[p.stat().st_size] > 1 else s      # khác cỡ thì chắc chắn không trùng, khỏi đọc
        if h in da and not s.startswith(FC): bo.append((s, f"Trùng nội dung với {da[h]}")); continue
        if not (dich := khop(s, LAY)): raise SystemExit(f"Chưa có luật cho {s}")
        goc = next(n for n in NGUON if s.startswith(n)); f = dich + s[len(goc):].removeprefix(dich)
        if f in lay: raise SystemExit(f"Trùng tên {f}: {s} và {lay[f]}")
        lay[f] = p; da.setdefault(h, s)
    return lay, bo


def lech(a, b):
    """Độ lệch màu trung bình (0 tới 255) trên phần có hình. None khi khác cỡ."""
    a, b = (np.asarray(Image.open(p).convert("RGBA"), float) for p in (a, b))
    if a.shape != b.shape: return None
    d = np.abs(a[..., :3] * a[..., 3:] - b[..., :3] * b[..., 3:]).max(2) / 255; co = np.maximum(a[..., 3], b[..., 3]) > 8; return round(float(d[co].mean()), 1)


def nguon_cua(s, lay):
    """(file trong gói, quan hệ, độ lệch, ghi chú) của một hình. s: đường tính từ anh/. None là không có file nhiều lớp."""
    ten = Path(s).stem
    if m := re.match(r"canh/mon/(.+)-[0-9a-f]{12}\.", s): return f"PhotoCraft/canh/mon/{m[1]}.pcraft", "Exported", 0, "Món đặt nhiều chỗ, chỗ đặt nằm trong file vùng VG và LM-KEEL"
    if m := re.match(r"canh/([^/]+)/", s): return (f, "Exported", 0, "Một món trong file cảnh, xuất bằng tools/canh/xuat.mjs") if (f := f"PhotoCraft/canh/{m[1]}.pcraft") in lay else None
    if m := re.match(r"splash/(.+)-(xa|giua|gan|mo)\.", s): return f"PhotoCraft/splash/{m[1]}.pcraft", "Exported", 0, ""
    if ten == "ENV-01_b": return "PhotoCraft/map-env-01-nen-troi-b.pcraft", "Exported", 0, ""
    if ten.startswith("DL-G02_"): return "PhotoCraft/driftlife/DL-G02-skitter-ray.pcraft", "Redrawn", "", "Sáu dáng trong một file, mỗi dáng một nhóm"
    if re.match(r"VL-(xac|dan)_", ten): f, x = "PhotoCraft/moi-truong/VL-xac-tau-a.pcraft", f"moi-truong/xuat/{ten}.webp"
    elif ten == "dung-viet": f, x = "PhotoCraft/nhan-vat/PC-01-viet-ngoai.pcraft", "nhan-vat/xuat/dung-viet.webp"
    elif m := re.match(r"((?:TOL|SLV|RES|COM|CON|ENG|BPR|SMP|STY)-\d{3})(?!.*_b2)", ten): f, x = next((k for k in lay if k.startswith(f"PhotoCraft/vat-pham/{m[1]}")), None), f"vat-pham/xuat/{ten}.webp"
    else: return None
    if f is None or not Path(FV + x).exists(): return None
    d = lech(FV + x, ANH + s)
    return f, "Older" if d is None else "Exported" if d < .05 else "Redrawn", "" if d is None else d, "Hình trong game đã đổi cỡ sau file này" if d is None else ""


# Hình không có file nhiều lớp thì làm ra ở đâu. Mẫu theo đường tính từ anh/
NOI = [("*.glb", "Model dựng bằng mã, projects/game-moi/tools/nhan-vat-3d/"), ("canh/CINDER-NGOAI/*", "AI vẽ một lớp, cắt ở art/C/20-boi-canh/cinder_ngoai.py"), ("tam-concept/C/*", "AI vẽ một lớp, cắt ở art/C/17-demo-web/tach_driftlife.py"), ("tam-concept/D/BS-1*", "AI vẽ một lớp, cắt ở art/C/17-demo-web/tach_scrapmaw.py"),
       ("tam-concept/B/*", "AI vẽ một lớp, cắt và ghép khung bằng mã"), ("tam-concept/chan-dung/*", "AI vẽ một lớp, cắt ở art/C/17-demo-web/chan_dung.py"), ("tam-concept/*", "AI vẽ một lớp, cắt bằng mã ở art/C/17-demo-web/"),
       ("troi-*", "AI vẽ một lớp, cắt ở art/C/28-manh-troi/cat_troi.py"), ("L2-*", "Dựng bằng mã, art/C/17-demo-web/nen_l2.py"), ("ui/*", "Dựng bằng mã ở art/C/18-ui/. Bố cục màn xem file FigCraft"),
       ("nhan-vat/*", "Ingrid, Linh là AI vẽ một lớp. Atlas và bản 2D của Việt, Niamh dựng bằng mã"), ("the-novent-logo.png", "Lead gửi, ảnh phẳng, chưa có bản nhiều lớp"), ("*", "AI vẽ một lớp hoặc dựng bằng mã, cắt ở art/C/17-demo-web/")]


def ghi(ten, cot, hang):
    with open(RA / ten, "w", newline="", encoding="utf-8-sig") as f: w = csv.writer(f); w.writerow(cot); w.writerows(hang)


def main():
    if not BANG.exists(): raise SystemExit(f"Thiếu {BANG}, chạy goi_unity.py trước")
    lay, bo = gom(); co = {f: p.stat().st_size for f, p in lay.items()}; print(f"{len(lay)} file, {sum(co.values()) / 1e6:.0f} MB, bỏ {len(bo)}")
    if shutil.disk_usage(".").free < 3 * sum(co.values()): raise SystemExit("Ổ đĩa không đủ chỗ cho gói và bản nén")
    co_nguon, khong = [], []
    for r in csv.DictReader(open(BANG, encoding="utf-8-sig")):
        s = r["SourceInRepo"].removeprefix(ANH); q = nguon_cua(s, lay)
        if q and q[0] not in lay: raise SystemExit(f"{s} trỏ tới {q[0]} nhưng gói không có")
        if q: co_nguon.append((q[0], r["File"], r["AssetID"], *q[1:3], r["SourceInRepo"], q[3]))
        else: khong.append((r["File"], r["AssetID"], khop(s or r["File"], NOI), r["SourceInRepo"]))
    RA.mkdir(parents=True, exist_ok=True)
    if "--chep" in sys.argv:
        for p in [p for p in RA.rglob("*") if p.suffix in DUOI and p.relative_to(RA).as_posix() not in lay]: p.unlink()
        for f, p in lay.items():
            if not giong(RA / f, p): (RA / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy2(p, RA / f)
    dung = Counter(q[0] for q in co_nguon)
    ghi("NguonHinh.csv", ("SourceFile", "File", "AssetID", "Relation", "MeanDiff", "SourceInRepo", "Note"), sorted(co_nguon))
    ghi("KhongCoFileGoc.csv", ("File", "AssetID", "MadeFrom", "SourceInRepo"), sorted(khong))
    ghi("BangKe.csv", ("SourceFile", "Bytes", "ImagesFromIt", "OriginInRepo"), [(f, co[f], dung[f], p.as_posix()) for f, p in sorted(lay.items())])
    ghi("KhongLay.csv", ("FileInRepo", "Reason"), bo)
    shutil.copy2("projects/game-moi/ban-giao/unity/goi-file-goc-README.md", RA / "README.md")
    thieu = [f for f, p in lay.items() if not giong(RA / f, p)]; thua = [p for p in RA.rglob("*") if p.suffix in DUOI and p.relative_to(RA).as_posix() not in lay]
    print(f"đã chép {len(lay) - len(thieu)}/{len(lay)}, thừa {len(thua)}")
    # mọi hình trong bảng của gói chính có mặt đúng một lần
    assert len(co_nguon) + len(khong) == sum(1 for _ in csv.DictReader(open(BANG, encoding="utf-8-sig")))
    print("quan hệ", Counter(q[3] for q in co_nguon), "không có file gốc", len(khong)); print("file không ra hình nào:", [f for f in lay if not dung[f] and not f.startswith("Photoshop/")])
    if "--nen" in sys.argv:
        if thieu or thua: raise SystemExit("Chưa chép đủ hoặc còn file thừa, chạy --chep trước")
        assert all(bam(RA / f) == bam(p) for f, p in lay.items()), "chép sai nội dung"
        with zipfile.ZipFile(ZIP, "w", zipfile.ZIP_DEFLATED, compresslevel=1) as z:
            for p in sorted(RA.rglob("*")):      # .pcraft và .figcraft đã nén sẵn bên trong
                if p.is_file(): z.write(p, p.relative_to(KHO).as_posix(), zipfile.ZIP_STORED if p.suffix in (".pcraft", ".figcraft") else None)
        with zipfile.ZipFile(ZIP) as z: assert z.testzip() is None and len(z.namelist()) == sum(p.is_file() for p in RA.rglob("*"))
        print(f"nén: {ZIP.stat().st_size / 1e6:.0f} MB")


if __name__ == "__main__": main()
