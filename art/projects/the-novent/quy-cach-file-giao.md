# Quy cách file giao, sửa được (slug: the-novent)

Lead, 2026-12-23: "chốt được style như thế rồi gen các Assets Map, Background, Poster tôi cần các Output là các file có thể chỉnh sửa được bằng PhotoCraft hay VectorCraft và FigCraft". Áp cho mọi món: nhân vật, map, background, poster, UI.

## Mỗi món giao đủ hai thứ
1. **File gốc nhiều lớp** mở và sửa được. Chỉ có PNG là chưa xong.
2. **PNG xuất** từ đúng file gốc đó. Hình vào game theo `../projects/game-moi/ban-giao/art/quy-cach-nap-hinh.md`.

| Loại | File gốc | Vì sao |
|---|---|---|
| Vật thể map, texture, icon | `.vectorcraft` | Mảng phẳng, phóng to không vỡ, đổi màu nhanh |
| Nhân vật | `.vectorcraft`, kèm `.psd` | Tách bộ phận để đổi góc, đổi đồ |
| Background, nền trời | `.pcraft`, kèm `.psd` | Nhiều lớp xa gần |
| Poster | `.pcraft` cho hình, chữ và logo ở lớp riêng | In 300 dpi |
| UI, bảng so sánh, bảng màu | `.figcraft` | Có component và style |

## Lớp
- Nhóm ngoài cùng theo bộ phận hoặc theo độ xa. Trong mỗi nhóm: `net`, `sang`, `bong`, `mau`.
- Tên lớp không dấu, nói đúng thứ nó chứa: `ao-khoac/bong`. Không để `Layer 12`.
- Một ảnh phẳng bỏ vào một lớp không tính là sửa được. Ảnh GPT không nằm trong file giao.
- Mỗi màu dùng chung là một swatch hoặc một mã trong `ghi-chu.md`.

## Kiểm trước khi báo xong
1. Mở lại file từ đĩa bằng phần mềm của nó, không dùng bản đang mở.
2. Đổi màu một bộ phận và tắt một lớp nét, xuất thử: chỉ bộ phận đó đổi, dưới nó không có lỗ trống ngoài ý.
3. Xuất lại PNG từ file gốc, trùng với PNG giao.
4. Ghi vào `ghi-chu.md`: đã thử lớp nào, lớp nào còn là ảnh điểm.

## Gom về một chỗ cho Lead
Art Leader soát xong thì sửa dòng tương ứng ở `../file-craft/danh-sach.json` và chạy `gom.mjs` theo README cùng thư mục. Phiên vẽ không tự ghi vào `file-craft/`.
