# Đợt 86: khung thoại trên điện thoại (GD-185)

Slug: `game-moi`. Người giao: GDM, 2026-12-30. Nhánh: main. Vào bản 149, ưu tiên cao vì mọi câu thoại đi qua màn này.

Lỗi thấy ở 962 x 325: khung thoại đang là bản máy tính thu nhỏ (`src/ui/kieu.mjs:396` tới 408). Chữ lời khoảng 10 px, "Bỏ qua" khoảng 7 px, nút "Xong" méo và lòi khỏi mép khung.

## Làm

| Phần | Yêu cầu |
|---|---|
| Khung | Dải sát đáy, gần hết bề ngang, chừa lề an toàn hai bên. Cao tối đa 40% màn |
| Lời thoại | Chữ ít nhất 16 px. Câu 80 ký tự nằm trong hai dòng |
| Tên người nói | Ít nhất 14 px, giữ kiểu biển tên đang có |
| Chân dung | Bên trái, cắt vai, không che chữ |
| Sang câu | Chạm bất kỳ đâu. Bỏ nút "Xong", thay bằng một dấu nhỏ ở góc dưới phải nháy nhẹ khi câu đã hiện hết |
| Bỏ qua | Chữ ít nhất 14 px, vùng chạm ít nhất 44 x 44, tách xa chỗ ngón cái hay chạm |

Áp cho cảnh thoại, nói chuyện trong trạm và phụ đề cảnh tỉnh dậy. Máy tính giữ nguyên. Kiểu theo Cài đặt điện thoại đã duyệt.

## Ai

gd-ux ghi bố cục và số vào `ux-ui.md` trước, một ảnh phác đủ. Dev 2 dựng. gd-qa chấm.

## Xong khi

- Ảnh 962 x 325, 812 x 375 và 667 x 375 với câu dài 80 ký tự, cả người nói bên trái lẫn bên phải: không tràn, không che.
- Chạm nhanh hai lần không nhảy mất một câu chưa đọc.
- Câu thoại, giọng và thứ tự không đổi.
