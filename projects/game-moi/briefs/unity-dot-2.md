# Đề Unity đợt 2 (GD-223)

Người giao: GDM, 2026-12-31. Luật chung giữ như `unity-dot-1.md` và `unity-dot-1-dev.md`.

## Tech Lead

1. Soát và gộp `feat/u102-oxy-ham`, `feat/u107-bo-neo` vào `feat/web-164-port`. Chạy trọn EditMode và bot 6 seed sau khi gộp.
2. Giao tiếp, tối đa 2 Dev Claude cùng lúc, theo thứ tự này:

| Thứ tự | Gói | Ai | Ghi chú |
|---|---|---|---|
| 1 | U-301 | Dev 1 | Mẫu thử, quyết cả chặng 3. GLB và ghi chú ở `C:/Users/AHy/the-novent-luu-tru/glb-viet-164/`. Phần cần Editor do Tech Lead làm |
| 2 | U-105, U-106 | Dev 3 | Chạm bản lưu, U-113 đi ngay sau |
| 3 | U-108, U-114 | Dev 5 | U-114 là gói mới, luật G8, G20b, G34b, G44b ở `gdd/he-thong/tram-va-cang.md` |
| 4 | U-104, U-109, U-110, U-112, U-111 | Dev rảnh hoặc Codex | U-110 gồm cả dock 3 (G51, G80) |

3. Đẩy bớt cho Codex: gói S hoặc M, luật C# thuần, đề tự đứng được. Thả file vào `C:/Users/AHy/the-novent-luu-tru/hang-cho/cho/`, đầu file ghi `ai: codex`, `thu_muc: F:/wt/<việc>`, `ghi: co`, rồi `---`, rồi đề. Tạo worktree trước. Codex làm xong thì Tech Lead soát như mọi Dev.
4. Ghi phần Tech Lead trong `production/BAN-GIAO.md`, đang trống.

## Art Lead: U-307

1. Sửa `Tools/Art/export_paintings.py` ba chỗ đã nêu ở `ban-giao/unity/hinh-130-164.md`. Làm trong worktree `F:/wt/u307`, nhánh `feat/u307-hinh`, cắt từ `feat/web-164-port`. Không mở Unity ở đó.
2. Chuẩn bị 207 hình đưa sang và 20 hình thay thành cây thư mục đúng tên, đúng cỡ như `Assets/NoventAssets` cần, để ở `C:/Users/AHy/the-novent-luu-tru/hinh-unity-164/`. Chưa chép vào `F:/The-Novent`: Tech Lead nhập trong Editor theo từng gói.
3. Kèm một bảng: file nguồn, đường dẫn đích, gói U-###, thay hay thêm.
4. Xong khi: script chạy hết với bảng hình 164 không lỗi, 31 cảnh không đổi ra giống từng điểm ảnh với bản đang có, số hình khớp CSV.
5. Chưa xuất GLB ba người còn lại, chờ U-301 đạt.
