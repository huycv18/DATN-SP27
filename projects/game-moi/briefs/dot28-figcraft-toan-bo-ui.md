# Đợt 28: toàn bộ UI/UX trong FigCraft

GDM viết 2026-12-24. Lead: "Update full UI/UX qua FigCart nha". Bản FigCraft hiện có (`the-novent-ui.figcraft`) là giao diện cũ, khung navy phẳng. Đợt này dựng bản mới đúng giao diện đang chạy trên Demo, đủ mọi màn MVP, Lead sửa tay được.

## File

- Tên `ui-concept-v2.figcraft`. FigCraft chỉ được ghi vào `Tài liệu/ArtCraft/Agents/FigCraft/`, nên lưu ở đó, rồi chép vào `file-craft/FigCraft/` và thêm vào `file-craft/danh-sach.json`. Không mở thêm quyền ghi.
- Không sửa, không ghi đè `the-novent-ui.figcraft`.
- Lưu và chép sau mỗi trang làm xong, để Lead mở xem dần.

## Trang

| Trang | Có gì |
|---|---|
| 0. Nền tảng | Màu, chữ Montserrat, khoảng cách thành style và biến. Bộ thành phần: khung, nút, thẻ, dòng danh sách, thanh, phím, dấu, mỗi trạng thái là một variant. Hình lấy đúng file web đang dùng, dựng chín mảnh để kéo giãn được |
| 1. Luồng | Sơ đồ đi giữa các màn: một ngày, một chuyến, một phiên bán, co-op. Mỗi ô là ảnh thu nhỏ có mã màn, mũi tên ghi hành động |
| 2. Ngoài không gian | HUD (bình thường, Oxy thấp, nguy, đang bắt, Cargo đầy, gặp trùm), Cargo, World Map, Ngạt, Thất bại, Về tới nơi, Chờ đồng đội, Tổng kết |
| 3. Trạm | **Station Ember đi lại được** (đợt 27): người trong trạm, lời nhắc E, tên phòng, dấu mục tiêu. Cửa khí, Kho, Xưởng, Nâng cấp, Shop, Sửa khoang, Động cơ, Sổ tay, Chọn buổi tối, Ngủ |
| 4. Cảng | Chuẩn bị bán, HUD cảng **xoay chéo**, tương tác tại chỗ, Báo cáo phiên |
| 5. Menu và truyện | Mở đầu, tạo và tham gia thế giới, tỉnh dậy, Tạm dừng, Cài đặt, Đổi phím, Hộp thoại, Hộp xác nhận, Hết chương |
| 6. Chuyến đầu | Các bước chỉ dẫn của `ban-giao/greybox-web/demo-d4.md`, mỗi bước một khung |

Danh sách màn chuẩn: bảng 2.2 của `ux-ui.md`, chỉ lấy màn MVP. Bố cục: `ban-giao/ui-concept/ux-tung-man.md`. Khác nhau thì theo bản web đang chạy, vì Lead đã chơi, và ghi chỗ khác.

## Luật dựng

1. Mỗi màn 1920 x 1080, dùng component của trang 0. Chữ là chữ sửa được, tên lớp rõ nghĩa. Không dán ảnh chụp màn hình thay cho màn.
2. Tranh nền (trạm, cảng, map) là một lớp ảnh khóa, giao diện nằm trên.
3. Người theo hình mới: trong trạm mặc đồ trong trạm, ngoài không gian mặc đồ ngoài bản mới.
4. Mỗi màn có trạng thái chính và trạng thái thiếu hoặc rỗng. Không dựng đủ mọi trạng thái, `ux-ui.md` đã liệt kê bằng chữ.
5. Sửa luôn chỗ gd-qa báo (`production/reports/2026-12-24-qa-demo-web.md`): bảng phím có F và G, không còn chữ "B1", "số thử", mục tiêu buổi tối nhắc đi ngủ.
6. Màn co-op dựng cho 2 người, dùng Việt và Niamh.

## Chia đợt

| Đợt | Trang | Ai |
|---|---|---|
| 28a | 0, 2 | Art Lead cử một phiên dựng |
| 28b | 3, 4 | Cùng phiên đó |
| 28c | 5, 6, 1 | Cùng phiên đó |

Chỉ một phiên được điều khiển FigCraft một lúc. gd-ux soát sau mỗi đợt: đủ màn, đúng luật, đúng chữ.

## Phải đạt

1. Đếm đủ mã màn MVP, thiếu màn nào thì ghi lý do.
2. Đổi màu nút chính ở trang 0 thì mọi màn đổi theo.
3. `design.audit` không còn lỗi mức nặng.
4. Xuất PNG từng màn, đặt cạnh ảnh Demo cùng màn: vị trí khối lệch không quá 8 px, trừ màn Demo chưa có.
