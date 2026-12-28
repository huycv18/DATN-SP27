"""GD-151: xuất bộ hình nhẹ cho điện thoại từ bộ hình của game. Không vẽ lại, không sửa bộ hình gốc.
python -B -X utf8 xuat_nho.py <thư mục ra> [phòng, ví dụ C2]   -> <ra>/anh/... cùng tên file, <ra>/anh/bang-anh.json

Tỷ lệ theo nhóm. Điện thoại ngang 390 px cao, vẽ ở 1,5 tới 2 px thật mỗi px: camera 5,7 cần khoảng 51 tới 68 px mỗi u.
 - Cảnh 108 px mỗi u: nửa cỡ, còn 54. Bảng giữ nguyên `px`, vì khung của hình room tính theo cỡ gốc.
 - Hình rời có mật độ từ 108 trở lên: nửa cỡ, `pxPerU` và `anchorUp` trong bảng chia đôi.
 - Hình rời dưới 108 (Scrapmaw 70 tới 99): giữ nguyên, thu nữa là mờ.
 - Hình phủ nhân vật 3D: nửa cỡ, uv là tỷ lệ nên bảng không đổi.
 - Tranh phủ màn rộng từ 1000 px: nửa cỡ. Chân dung và tranh nhỏ hơn: giữ nguyên, trên điện thoại chúng chiếm tỷ lệ màn to hơn PC.
 - Danh sách phải giữ nguyên cỡ dù to: GIU_CO bên dưới. Nhóm không xuất: KHONG_XUAT.
"""
import json, shutil, sys
from fnmatch import fnmatch
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image
sys.path.insert(0, str(Path(__file__).resolve().parent))
import do as DO
G = DO.G
# Đừng thu các hình này. Mẫu tên -> lý do. Mẫu không còn khớp hình nào thì script dừng.
GIU_CO = {
    "ui/tranh/tram-hong.webp": "src/tram/ve.mjs vẽ drawImage(hong, 0, 0) theo cỡ thật 1920 x 1080, thu là tranh trạm co vào góc",
    "ui/tranh/tram-da-sua.webp": "như tram-hong, và vùng cắt từng phòng tính theo px của khung 1920 x 1080",
    "nhan-vat/ingrid-tram.webp": "tấm nhiều ô, src/tram/ve.mjs cắt ô theo cỡ px ghi trong mã",
    "nhan-vat/linh-tram.webp": "như ingrid-tram",
    "nhan-vat/*-2d.webp": "tấm nhiều ô, src/nhan-vat/hinh-2d.mjs cắt ô theo cỡ px ghi trong mã",
    "ENV-01_b.png": "nền trời: src/render/render.mjs vẽ 1 px của file là 1 px màn, thu là mất phần dư để trôi",
    "sinh-vat/*": "ảnh gom bộ phận, tọa độ trong bảng khớp là px. Muốn thu thì xuất lại bằng cat.py",
}
KHONG_XUAT = ("Không khai trong bảng", "Splash", "Giao diện", "Icon")  # dùng chung với bản PC, hoặc game không dùng


def ke(phong=None):
    """{ file: chia } và bảng hình mới. chia 2 là nửa cỡ, 1 là chép nguyên."""
    d = json.loads((G / "bang-anh.json").read_text("utf8")); chia = {}
    giu = {m: 0 for m in GIU_CO}
    def co(f):
        m = next((m for m in GIU_CO if fnmatch(f, m)), None)
        if m: giu[m] += 1
        return m
    for ten, r in d["images"].items():
        if phong and r.get("room") != phong: continue
        fs = [r.get(k) for k in ("file", "top", "side") if r.get(k)] + [c[k] for c in r.get("cells", []) for k in ("top", "side") if c.get(k)]
        c = 1 if any(map(co, fs)) else 2 if r["type"] == "room" or r.get("pxPerU", 216) >= 108 else 1
        for f in fs: assert chia.get(f, c) == c, (ten, f, "hai dòng muốn hai tỷ lệ"); chia[f] = c
        if r["type"] != "room" and c == 2:
            r["pxPerU"] = r.get("pxPerU", 216) / 2
            if r.get("anchorUp"): r["anchorUp"] /= 2
    if not phong:
        for f, n in DO.nhom().items():
            if f in chia or n in KHONG_XUAT: continue
            chia[f] = 1 if co(f) else 2 if n == "Nhân vật" or n == "Tranh màn, chân dung" and Image.open(G / f).width >= 1000 else 1
        assert all(giu.values()), ("mẫu trong GIU_CO không khớp hình nào", giu)
    return chia, d


def mot(v):
    f, c, ra = v; a, b = G / f, Path(ra) / "anh" / f; b.parent.mkdir(parents=True, exist_ok=True)
    if c == 1: shutil.copyfile(a, b); return f, a.stat().st_size, b.stat().st_size, 0
    im = Image.open(a); w, h = im.size; im = im.convert("RGBa" if "A" in im.getbands() or im.mode == "P" else "RGB").resize((-(-w // c), -(-h // c)), Image.LANCZOS)
    im = im.convert("RGBA") if im.mode == "RGBa" else im
    im.save(b, **(dict(quality=82, alpha_quality=90, method=5) if b.suffix == ".webp" else dict(optimize=True))); return f, a.stat().st_size, b.stat().st_size, 1


if __name__ == "__main__":
    ra = Path(sys.argv[1]).resolve(); assert G.resolve() not in (ra, *ra.parents) and ra != G.parent.resolve(), "không ghi đè bộ hình gốc"
    chia, d = ke(sys.argv[2] if len(sys.argv) > 2 else None)
    with ProcessPoolExecutor(4) as t: kq = list(t.map(mot, [(f, c, str(ra)) for f, c in chia.items()], chunksize=16))
    (ra / "anh/bang-anh.json").write_text(json.dumps(d, ensure_ascii=False), "utf8")
    for f, c in chia.items():
        a, b = Image.open(G / f).size, Image.open(ra / "anh" / f).size; assert b == (-(-a[0] // c), -(-a[1] // c)), f
    print(f"{len(kq)} file, {sum(k[3] for k in kq)} file nửa cỡ, tải {sum(k[1] for k in kq) / 1e6:.1f} -> {sum(k[2] for k in kq) / 1e6:.1f} MB")
