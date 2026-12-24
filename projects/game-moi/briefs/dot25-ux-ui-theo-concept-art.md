# Đợt 25: UX và UI theo Concept Art v2

GDM viết 2026-12-24. Lead: "Dựa trên Concept Art, hãy triển khai thiết kế UX và UI game".

## Hướng

Giao diện là đồ nghề của đội cứu hộ, làm từ cùng vật liệu với bộ đồ của Việt và Niamh. Nhìn một khung hay một nút là biết cùng tranh với nhân vật và trạm.

| Lấy từ đâu | Lấy gì |
|---|---|
| D-UI-01 "khí cụ cứu hộ" (Lead đã duyệt) | Bố cục HUD, thứ tự đọc, cột Oxy dạng khí cụ |
| `art/C/15-style-citizen-sleeper/ui/` | Khung trắng ngà, viền mực navy hơi rung, đường may nét đứt, đinh tán, hạt giấy, nút cam bốn trạng thái |
| `art/C/16-concept-art-v2/` | Màu thật của trạm, map, vật phẩm, chân dung. Thay mọi hình cũ còn sót trong bộ UI trên |
| `gdd/he-thong/ux-ui.md` | Luật, danh sách màn, năm trạng thái, chữ, phím |

Khác nhau thì: luật theo `ux-ui.md`, hình theo Concept Art v2. Citizen Sleeper chỉ để học cách làm, không chép khung, biểu tượng hay bố cục.

## Vấn đề của bản web hiện tại

1. Khung navy phẳng, viền mảnh, chữ hệ thống: giống phần mềm, không giống game này.
2. Màn trạm là lưới chín thẻ. Có tranh mặt cắt Station Ember rất đẹp mà không dùng.
3. World Map chỉ là viền nét đứt, trong khi đã có tranh map đủ tám vùng.
4. Hộp thoại nằm giữa màn như hộp xác nhận, chân dung nhỏ.
5. Quá nhiều chữ và số cùng cỡ, khó biết nhìn vào đâu trước.

## Bộ khung hình

| Thành phần | Quy cách khởi điểm |
|---|---|
| Khung chính | Nền trắng ngà `#F3EFE6`, chữ navy, viền mực, hạt giấy rất nhẹ. Dùng cho thứ đang đọc kỹ: hộp thoại, chi tiết món, đơn hàng |
| Khung phụ | Navy đậm, viền mực, đường may nhạt. Dùng cho danh sách dài và HUD, để không chói trên nền tối |
| Nút chính | Cam Ember, bốn trạng thái thường, trỏ, bấm, khóa |
| Oxy | Màu riêng, không dùng ở chỗ khác. Ba mức khác nhau cả hình lẫn màu |
| Người chơi | Màu và hình slot: Việt ▽ cam, Niamh ◇ hồng tím |
| Phông | Be Vietnam Pro (OFL, có sẵn ở `tools/prototype/wireframe/assets/`), nhúng bản rút gọn. Chữ số trong bảng cùng bề ngang |
| Icon | Bộ 53 icon và 10 icon nâng cấp đã tách cho Demo |

## Hai chặng

**U1, năm màn mẫu.** Chốt hướng trên năm màn này rồi mới nhân ra:
1. HUD ngoài không gian, đủ ba mức Oxy.
2. Cargo.
3. Trạm Station Ember: tranh mặt cắt, trỏ vào khoang nào khoang đó sáng, bấm là vào. Khoang hỏng thì tối và có dấu cần sửa. Vẫn đi được bằng phím.
4. Hộp thoại có chân dung lớn.
5. World Map dựng trên tranh map, có sương che phần chưa tới.

**U2, mọi màn MVP còn lại** theo bảng 2.2 của `ux-ui.md`: Kho, Xưởng, nâng cấp, Shop, Cửa khí, sửa khoang, động cơ, Sổ tay, chọn buổi tối, chuẩn bị bán, HUD cảng, báo cáo, thua chuyến, kết chuyến, tạm dừng, cài đặt, hộp xác nhận. Màn co-op chỉ thiết kế trong FigCraft, chưa lên web.

## Ai làm gì

| Vai | Việc | Ghi vào |
|---|---|---|
| gd-ux | Thứ tự đọc từng màn, bố cục, trạng thái, luồng phím, bỏ bớt chữ. Sửa `ux-ui.md` 2.14 sau khi U1 chốt | `ban-giao/ui-concept/ux-tung-man.md` |
| Art Lead | Bộ thành phần và màn trong FigCraft, xuất hình co giãn được (9-slice) cho web | `file-craft/FigCraft/`, `art/C/18-ui/` |
| Tech Lead | Đưa vào Demo web: thay `mau.mjs`, `kieu.mjs`, `bo.mjs` và từng màn, giữ nguyên model và luật | `greybox-web/src/ui/` |

## Phải đạt

- Chữ nhỏ nhất 20 px ở 1080p, tương phản từ 4,5 trở lên, không trạng thái nào chỉ dựa vào màu.
- Mỗi màn trả lời được trong 3 giây: đang ở đâu, việc chính là gì, bấm gì.
- HUD không che quá 15% màn, giữa màn để trống.
- Mọi thao tác làm được bằng phím, có dấu focus rõ.
- Hình UI dưới 2 MB, cả Demo vẫn dưới 12 MB, vẽ một khung vẫn dưới 12 ms.
- Logo giữ nguyên bản Lead đã chốt.
