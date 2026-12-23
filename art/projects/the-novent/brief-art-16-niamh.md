# Brief ART-16 - Hoàn thiện tranh Niamh đang vẽ dở (slug: the-novent)

Người giao: Art Leader, 2026-12-23, theo lời Lead: "thử hoàn thiện nhân vật này xem". Người làm: phiên `art-niamh`.

## Mục tiêu
Một bản Niamh mặc đồ trạm trông như tranh đã xong, vẫn là tranh của artist. Đây là bản thử để Lead và artist xem, không thay file gốc của artist.

## Nguồn
`C/05-nhan-vat/art-16/nguon/niamh-wip-artist.png`, 1871x2000, nền trắng. Không ghi đè. Góp ý đã có: `projects/the-novent/review/2026-12-23-wip-niamh-viet.md`.

## Giữ nguyên
Mặt, dáng đứng, bóng dáng, khối tóc, kiểu đồ. Không đổi tỉ lệ thân, không làm đồ hở hơn. Vẽ phủ lên tranh, không vẽ lại từ đầu.

## Chỗ còn dở, Art Leader đã phóng to xem

| # | Chỗ | Tọa độ gần đúng trên ảnh gốc | Đang thế nào | Cần |
|---|---|---|---|---|
| 1 | Ủng trước | x 1000 đến 1165, y 1370 đến 1885 | Một mảng `#96003F`, không nét, không bóng, chưa rõ gót và đế | Nét viền, 1 đến 2 mảng bóng cứng, nếp ở cổ chân, đường may, mũi, gót và đế |
| 2 | Ủng sau | x 1060 đến 1165, y 1050 đến 1405 | Một mảng `#6D002E` | Như trên, tối hơn ủng trước một bậc |
| 3 | Miệng hai ủng | y 1050 đến 1085 và 1370 đến 1395 | Lòng ủng để trắng, thấy nền | Tô lòng ủng tông tối |
| 4 | Găng trái ảnh | x 925 đến 1030, y 300 đến 530 | Một mảng `#1A060C`, không đọc ra bàn tay | Tách ngón, viền cổ găng, một mảng sáng |
| 5 | Găng phải ảnh | x 1250 đến 1350, y 840 đến 1105 | Như trên | Như trên |
| 6 | Quần và đai bụng | y 575 đến 1390 | Chuyển sắc mềm, quá tối, ở 108 px chìm vào nền | 2 đến 3 mảng mép cứng, nâng sáng một bậc |
| 7 | Tóc | hai bên thân | Chuyển sắc mềm. Đuôi dưới nhạt `#C9A497`, kéo mắt khỏi mặt | Bóng mảng cứng, đuôi về cùng dải nâu đỏ. Giữ nét sẵn có |
| 8 | Áo hồng | y 390 đến 610 | Chuyển sắc mềm ở tay và ngực | 1 đến 2 mảng bóng cứng |
| 9 | Vệt bẩn, chỗ tô hụt | chấm nhỏ ở khoảng (948, 106), mép tóc phải trên đầu | Sót khi vẽ | Dọn |

## Màu
- Màu slot của Niamh là `#D6309B`. Áo trong tranh đang là khoảng `#E80667`, đỏ hơn. Giao **hai bản**: A giữ hồng của artist, B đổi về đúng `#D6309B`, cả ủng cùng họ.
- Nét viền mang màu tối của vùng, không đen. Không airbrush.
- Không dùng `#EDEBE0`, `#7CFC3A`.

## Đầu ra, ghi vào `C/05-nhan-vat/art-16/`
1. `niamh-hoan-thien-a.png`, `niamh-hoan-thien-b.png`: 1871x2000, nền trong suốt.
2. `so-sanh.png`: trước, A, B đặt cạnh nhau. Thêm hàng dưới: ba bản thu cao 108 px và 72 px trên nền `#121236`, kèm bản xám.
3. File nguồn vẽ phủ, và `ghi-chu.md`: đã sửa gì theo từng dòng bảng trên, số đo, chỗ artist nên vẽ lại bằng tay.

## Tiêu chí xong
- 9 dòng trong bảng đều xử lý, hoặc ghi rõ vì sao chưa.
- Diện tích dưới tương phản 3:1 với `#121236` ở cỡ 108 px giảm rõ so với 84% của bản gốc. Ghi số thật.
- Đặt cạnh bản gốc vẫn là cùng một người, cùng một nét tay. Phóng 200% ở mặt, găng, ủng không có mép vỡ, viền trắng.
