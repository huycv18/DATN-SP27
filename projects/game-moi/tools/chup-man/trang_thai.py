"""ART-84 việc C: ghi goi-unity/_tham-khao/trang-thai-hinh.csv, trạng thái và người làm của từng nhóm hình trong greybox-web/anh/.
Chạy từ gốc repo: python -B -X utf8 projects/game-moi/tools/chup-man/trang_thai.py
Đọc bảng: so đường dẫn (tính từ anh/) với cột Pattern bằng fnmatch, từ trên xuống, hàng khớp đầu tiên là đúng."""
import csv
from collections import Counter
from fnmatch import fnmatchcase
from pathlib import Path

ANH = Path("projects/game-moi/greybox-web/anh")
RA = Path("goi-unity/_tham-khao/trang-thai-hinh.csv")
F, A, T, W, O = "Final", "Approved", "ConceptTemp", "WillReplace", "Obsolete"  # Obsolete: game không còn dùng, đừng gắn
LUAT = [
    # mẫu tên, trạng thái, người làm, nhóm, căn cứ
    ("the-novent-logo.png", F, "Lead", "Logo", "ART-32, ảnh Lead đưa, Art chỉ tách nền"),
    ("nhan-vat/ingrid-tram.webp", A, "AI", "Người trạm", "ART-83, GDM duyệt 2026-12-26"),
    ("nhan-vat/linh-tram.webp", A, "AI", "Người trạm", "ART-83, GDM duyệt 2026-12-26"),
    ("nhan-vat/*-2d.webp", A, "Code", "Nhân vật người chơi, bản 2D", "Chụp từ model 3D để dùng khi máy thiếu WebGL"),
    ("nhan-vat/*.webp", F, "AI", "Nhân vật người chơi, atlas model 3D", "ART-64, Lead chốt bốn hình gốc 2026-12-24. Hình gốc là ảnh AI, phải khai báo"),
    ("splash/*", A, "AI", "Splash", "ART-80, GDM duyệt 2026-12-26"),
    ("troi-*.webp", A, "AI", "Mảnh vỡ trôi", "ART-82, GDM duyệt 2026-12-26"),
    ("canh/*", A, "AI", "Hình cảnh", "ART-68, 72, 76, 78, 79, GDM duyệt"),
    ("VL-dan_*", A, "Code", "Dấu dán nóc xác tàu", "ART-52, GDM duyệt 2026-12-24"),
    ("VL-*", A, "AI", "Vỏ xác tàu", "ART-68, GDM duyệt 2026-12-25"),
    ("ENV-03_*", O, "AI", "Xác tàu bản cũ", "Đã thay bằng VL-*, game không còn dùng"),
    ("ENV-07_a.png", O, "AI", "Đá bản cũ", "Đã thay bằng ENV-07_a.webp"),
    ("ENV-07_*", A, "AI", "Đá", "ART-68, GDM duyệt 2026-12-25"),
    ("ENV-33_*", A, "AI", "Shatterline", "ART-68, GDM duyệt 2026-12-25"),
    ("ENV-09_*", O, "Code", "Mảnh nền bản cũ", "Game không còn dùng"),
    ("ENV-11_*", O, "Code", "Mảnh nền bản cũ", "Game không còn dùng"),
    ("ENV-01_*", A, "Unknown", "Nền trời", "Lead duyệt hướng ART-17, sổ việc không ghi ai làm"),
    ("ENV-*", A, "Code", "Đồ vật ngoài không gian, hazard", "ART-52, GDM duyệt 2026-12-24"),
    ("L2-*", A, "Code", "Mảnh nền xa L2", "ART-54, GDM duyệt 2026-12-24. Bãi vỡ đã dùng troi-* thay"),
    ("ngach-*", A, "Code", "Dấu hiệu ngách", "ART-52, GDM duyệt 2026-12-24"),
    ("plug_*", A, "Code", "Vật bịt ngách", "ART-52, GDM duyệt 2026-12-24"),
    ("ui/tranh/tram-san-*", O, "Code", "Tranh sàn trạm bản cũ", "Đã thay bằng hình cảnh, game không còn dùng"),
    ("ui/tranh/tram-che-*", O, "Code", "Lớp che trạm bản cũ", "Đã thay bằng hình cảnh, game không còn dùng"),
    ("ui/tranh/tinh-day.webp", A, "AI", "Tranh UI", "ART-77"),
    ("ui/tranh/toi-ngu.webp", A, "AI", "Tranh UI", "ART-77"),
    ("ui/tranh/*", A, "AI", "Tranh UI", "ART-57, 63, 70, Art Lead duyệt. Tách từ Concept Art v2"),
    ("ui/*", A, "Code", "UI", "ART-56, 57, vẽ bằng code, GDM duyệt hướng"),
    ("tam-concept/A/ENV-18_*", A, "AI", "Vỏ ngoài Station Cinder", "ART-68, GDM duyệt 2026-12-25"),
    ("tam-concept/A/*", T, "AI", "Station Ember, lối vào Cinder", "ART-53 nhóm A, hình tạm từ concept"),
    ("tam-concept/B/TOL-60?_b2*", A, "AI", "Dụng cụ bậc 2", "ART-75, Art Lead soi đạt 2026-12-26"),
    ("tam-concept/B/TOL-60?_*", F, "AI", "Dụng cụ bậc 1", "ART-69, Lead chốt dáng 2026-12-25"),
    ("tam-concept/B/TOL-60?.webp", F, "AI", "Dụng cụ bậc 1", "ART-69, Lead chốt dáng 2026-12-25"),
    ("tam-concept/B/TOL-401*", F, "AI", "Bộ kích nguồn", "ART-69, Lead chốt bảy dáng 2026-12-25"),
    ("tam-concept/B/BPR-11?.webp", T, "AI", "Blueprint", "ART-69, đã theo hình súng mới 2026-12-25"),
    *[(f"tam-concept/B/UPG-{m}-2.webp", O, "AI", "Icon nâng cấp dụng cụ bản cũ", "ART-75, Xưởng đã dùng hình dụng cụ bậc 2") for m in ("TET", "DRL", "THC", "SVC", "STA", "RIF")],
    ("tam-concept/B/SLV-*", T, "AI", "Node và hòm", "ART-53 nhóm B. File vẽ nhiều lớp ở ART-67 đang tạm dừng"),
    ("tam-concept/B/*", T, "AI", "Vật phẩm", "ART-42, 53 nhóm B, GDM duyệt làm hình tạm"),
    ("tam-concept/C/*", T, "AI", "Driftlife", "ART-41, 61, GDM duyệt làm hình tạm"),
    ("tam-concept/D/PH-*", O, "AI", "Phòng Cinder bản cũ", "Đã thay bằng canh/C1 tới C7, game không còn dùng"),
    ("tam-concept/D/BS-1_*", T, "AI", "Scrapmaw và neo", "ART-41, 71"),
    ("tam-concept/D/CORE_*", T, "AI", "Trụ lõi phòng C6", "ART-71"),
    ("tam-concept/D/*", T, "AI", "Khoang Ember, buồng ngủ đông", "ART-53 nhóm D, hình tạm từ concept"),
    ("tam-concept/chan-dung/*", T, "AI", "Chân dung", "ART-53, 61, GDM duyệt làm hình tạm"),
    ("tam-concept/E/45/*", T, "AI", "Bộ Cảng xoay 45 độ", "ART-59, Art Lead duyệt làm hình tạm"),
    ("tam-concept/E/PORT-FLOOR.webp", T, "AI", "Bộ Cảng", "ART-55"),
    ("tam-concept/E/PORT-WALL_*", T, "AI", "Bộ Cảng", "ART-55"),
    ("tam-concept/E/PORT-*", O, "AI", "Bộ Cảng chưa xoay", "Đã thay bằng E/45, game không còn dùng"),
    ("tam-concept/E/NPC-*", O, "AI", "Người trạm bản cũ", "Đã thay bằng nhan-vat/*-tram.webp (ART-83)"),
    ("tam-concept/E/tikko_tau.webp", W, "AI", "Tikko", "ART-55, tạm cắt từ hình tàu, chờ chân dung riêng"),
    ("tam-concept/nen/nen-ket-chuong.webp", O, "AI", "Tranh kết chương", "ART-62 ghi vẽ lại, game đang dùng ui/tranh/dong-co-sang.webp"),
    ("tam-concept/nen/*", A, "AI", "Nền màn mở đầu", "GD-115, theo mẫu Lead duyệt 2026-12-25"),
    ("NhanVat3D/*.glb", A, "Code", "Model 3D nhân vật và dụng cụ", "GD-122, Lead duyệt dáng cầm 2026-12-25. Dựng từ mã bản web, chưa ai chốt model cuối cho Unity"),
]
NGOAI = "NhanVat3D/"  # không nằm trong anh/, script đóng gói chép từ _nhan-vat-3d/


def tra(duong):
    return next((l for l in LUAT if fnmatchcase(duong, l[0])), None)


if __name__ == "__main__":
    hinh = [f.relative_to(ANH).as_posix() for f in ANH.rglob("*") if f.suffix in (".png", ".webp")]
    sot = [h for h in hinh if not tra(h)]
    assert not sot, ("hình chưa có luật", sot)
    dem = Counter(tra(h)[0] for h in hinh)
    thua = [l[0] for l in LUAT if not dem[l[0]] and not l[0].startswith(NGOAI)]
    assert not thua, ("luật không khớp hình nào", thua)
    RA.parent.mkdir(parents=True, exist_ok=True)
    with RA.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Pattern", "Status", "MadeBy", "Group", "Source"])
        w.writerows(LUAT)
    print(len(hinh), "hình,", len(LUAT), "luật,", dict(Counter(tra(h)[1] for h in hinh)))
