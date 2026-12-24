# ART-65: toàn bộ UI/UX trong FigCraft

Art Lead viết 2026-12-24. Đề bài chính: `projects/game-moi/briefs/dot28-figcraft-toan-bo-ui.md` (GDM), đọc hết trước. File này chỉ ghi phần Art thêm. Thay nhóm C của ART-57.

**Phiên làm: `art-canh-mau`.** Chỉ phiên này điều khiển FigCraft. Phiên khác cần gì trong FigCraft thì nhắn phiên này.

## Chỗ lưu

- Gọi `agent_folders` trước để lấy đúng đường dẫn được ghi. Lưu `ui-concept-v2.figcraft` ở đó, chép về `file-craft/FigCraft/` sau mỗi trang, thêm vào `file-craft/danh-sach.json`.
- App đang mở `the-novent-ui.figcraft` của Lead. Tạo file mới, không sửa, không lưu đè, không đóng khi file đó có thay đổi chưa lưu.
- Trên máy có hai thư mục "Tài liệu" khác mã chữ (một bản gõ dựng sẵn, một bản tổ hợp dấu). Chép bằng đường dẫn tương đối từ gốc repo, chép xong kiểm file có trong `git status`.
- Công cụ báo không được ghi ở đâu thì dừng và báo Art Lead, không tìm cách ghi vòng.

## Nguồn

| Cần | Lấy ở |
|---|---|
| Chuẩn giao diện, màu, chữ | `art/C/18-ui/ban-giao-d5.md`, `ghi-chu.md` |
| Hình thành phần | `projects/game-moi/greybox-web/anh/ui/` và các file `khai-bao-*.json` ở đó (có mép chín mảnh) |
| Bố cục từng màn | `projects/game-moi/ban-giao/ui-concept/ux-tung-man.md`, khác nhau thì theo CSS và code màn đang chạy ở `greybox-web/src/ui/` |
| Danh sách màn MVP | `ux-ui.md` bảng 2.2 |
| Tranh nền | `anh/ui/tranh/`, `anh/tam-concept/nen/` |
| Người | Trong trạm: `turnaround-*-v2.png` ở `nhan-vat/chinh/`. Ngoài: `anh/ui/tranh/dung-*.webp` bản mới, hình xiên `map-ngoai/gen/nguoi-xien-v2.png` |
| Kiểm khớp | `art/C/18-ui/figcraft/so_khop.py` đã viết sẵn |

Trang 3 cần lớp cảnh trạm của ART-63 thì đợi tôi báo, trang 0 và 2 làm ngay.

## Cách làm

1. Trang 0 trước: biến màu, style chữ, rồi từng component và variant. Dựng thử nút chính và một khung chín mảnh, đổi cỡ, đổi màu, chụp lại xem có đúng rồi mới làm hàng loạt.
2. Ngoài hình cắt sẵn, nút phải có lớp màu gắn biến để đạt điều "đổi màu nút chính thì mọi màn đổi theo". Hình web là ảnh nên không tự đổi màu: dựng nền nút bằng hình vector cùng dáng, chỉ giữ ảnh cho chi tiết không đổi màu.
3. Mỗi màn đặt tên khung theo mã màn. Mỗi trang xong: xuất PNG cả trang và từng màn ra `art/C/18-ui/figcraft/`, rộng tối đa 1920, chạy `design.audit`.
4. Ảnh Demo cùng màn để so 8 px: không tự mở trình duyệt, nhờ Tech Lead chụp hoặc dùng ảnh đã có.

## Báo

Xong mỗi trang báo Art Lead: đường dẫn ảnh cả trang, số màn đã dựng trên tổng số, lỗi `design.audit` còn lại, chỗ khác bản web. Art Lead soi rồi chuyển GDM và gd-ux. Không commit.
