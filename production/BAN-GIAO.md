# Bàn giao sống

Phiên nào đọc file này cũng làm tiếp được ngay, kể cả ở tài khoản khác. Mỗi người giữ đúng phần của mình, sửa đè, tối đa 12 dòng, cập nhật sau mỗi gói việc xong. Trạng thái máy (nhánh, hàng chờ, hạn mức) script tự ghi 10 phút một lần ở `C:/Users/AHy/the-novent-luu-tru/hang-cho/TRANG-THAI.md`.

**Mở tiếp ở tài khoản mới:** làm theo `production/MO-LAI-PHIEN.md`, rồi đọc `production/TIEP-TUC.md`, file này, và `TRANG-THAI.md`. Khởi động lại hàng chờ: `python -B -X utf8 projects/game-moi/tools/dieu-phoi/hang_cho.py chay` (chạy nền, chỉ một bản chạy được cùng lúc).

## GDM (2026-12-31 22:00)

- Việc chính: chuyển game sang Unity, GD-223. Kế hoạch `projects/game-moi/ke-hoach-unity.md`, đề đang chạy `projects/game-moi/briefs/unity-dot-1.md`.
- Bản làm việc: `F:/The-Novent`, nhánh `feat/web-164-port`, chỉ có trên máy này, chưa push. Bản trong OneDrive không dùng.
- Lead cho chạy hết các chặng không cần duyệt. Vẫn hỏi Lead: push hay PR vào The-Novent, đổi luật LOCKED, xóa dữ liệu, tiêu tiền. Không phiên nào bấm hộp xin quyền thay Lead.
- Remote Control chỉ bật ở GDM, Tech Lead, Art Lead. Lead dùng điện thoại.
- Đã nhận: U-006, U-005, một phần U-101, U-007 phần ảnh (tag `web-164`, chỉ có trên máy này), bảng kê U-307, GLB Việt.
- Đang chạy: đợt 2, đề `projects/game-moi/briefs/unity-dot-2.md`. Có báo thì kiểm bằng diff và test, tick vào kế hoạch, giao tiếp chặng 1.
- Bảng luật đổi 130 tới 164 do Gemini lập (`hang-cho/xong/20-gemini-chenh-1` tới `-3`): đã soát hết, phần thiếu đã vào kế hoạch (U-114, U-210, thêm ý ở U-108, 110, 111, 205, 306).
- Lead dặn 2026-12-31: thấy Hào có commit mới thì lấy xuống. Fetch `F:/The-Novent` và submodule mỗi lần mở phiên và trước mỗi cổng. Lần cuối 21:55, chưa có gì mới.
- Lead cần làm khi rảnh: nối Google Sheets và Drive, gỡ gói Android, WebGL, UWP trong Unity Hub, trả lời có dùng `windows-mcp` không (mỗi phiên tốn khoảng 500 MB).

## Tech Lead

Chưa ghi.

## Art Lead

- Xong đợt 1 Unity (commit `cf48914b`): ảnh mẫu, bảng kê hình, GLB Việt. Đang chờ việc mới từ GDM.
- U-007: 142 ảnh web 164 ở `C:/Users/AHy/the-novent-luu-tru/mau-web-164/`, đọc `README.md` ở đó. Chưa có clip, chưa gắn tag bản 164 (`d9190519`).
- U-307: `projects/game-moi/ban-giao/unity/hinh-130-164.md` và `.csv`. Chạy lại bằng `projects/game-moi/tools/ke-hinh-unity.py`. Chưa đưa hình nào vào Unity.
- U-301: `C:/Users/AHy/the-novent-luu-tru/glb-viet-164/`, đọc `DOC-TRUOC-U301.md`. Chưa mở trong Unity. Ba người còn lại xuất được bằng cùng bộ script.
- Tech Lead cần sửa `Tools/Art/export_paintings.py` (The-Novent) trước khi cắt cảnh 164, ba chỗ ghi trong `hinh-130-164.md`.
- Vẽ bằng GPT: `art/tools/xem/ve-gpt.sh`. Cách làm, bẫy, file không được commit: `docs/ban-giao-tai-khoan/art-lead.md`.
- Chờ Lead: mặt Maro, có cho vẽ lại ENV-26, 27, 29, 31 không.
- Dưới Art Lead có tám phiên Art và phiên GPT, đều đang chờ, chưa giao việc.
