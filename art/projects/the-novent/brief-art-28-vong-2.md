# Brief ART-28 vòng 2 - Niamh theo nhận xét của Artist (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: phiên `art-canh-mau`. Làm Niamh trước. Đạt rồi mới áp cho Việt. File này thay phần cách vẽ và ánh sáng của `brief-art-28-nhan-vat-style-moi.md` và `huong-style-moi.md`.

## Artist nói gì
Vòng 1 còn cảm giác AI: tỉ lệ gần người thật, thiếu gấp khúc, nhiều gradient, bóng mềm, ánh sáng kiểu render 3D. "Mục tiêu là tạo ra một nhân vật mang chất minh họa 2D ngay từ tỷ lệ, hình khối, đường nét và cách phối màu, chứ không phải một nhân vật 3D được xử lý để trông giống 2D." Form trang phục tạm giữ.

## Art Leader soi vòng 1 cạnh tranh gốc

| Chỗ | Tranh của Thơ | Vòng 1 làm hỏng |
|---|---|---|
| Găng tay | Mảnh nhọn, gấp khúc, gần như hình cắt giấy | Bàn tay người thật, đủ khớp, bóng mềm |
| Vai | Góc nhọn hất lên | Bị áo khoác làm tròn |
| Đùi, hông | Khối to phi thực, chụm gắt về gối | Bớt chênh, bóng chuyển mềm như khối 3D |
| Mắt | Mảng đen đặc, mi có gạch dọc | Có tròng, có đốm sáng, gạch mi mất |
| Tóc | Mảng lớn, nét dài | Chuyển sắc nhiều nấc, viền phát sáng |
| Vật liệu | Không có | Kim loại vòng cổ, khóa, ống khí tả như thật |

Prompt vòng 1 tự gây ra một phần: đòi "one thumb and four long separate fingers", "soft blooms", "rim light", vải mòn. Bỏ các câu đó.

## Luật vẽ

| Mục | Luật |
|---|---|
| Nét | Mực xanh đen, dày mỏng rõ, hơi rung, có chỗ đứt. Viền ngoài dày, nét trong ít hơn. Đường gãy góc thay đường cong mượt |
| Mảng | Mỗi bộ phận 1 màu nền và 1 màu bóng, mép cứng. Không hòa trộn |
| Sáng | Một hướng sáng. Một mảng highlight phẳng, mép cứng, một màu (vàng nhạt), chỉ ở mép hướng sáng của vài khối lớn. Không viền phát sáng quanh người |
| Gradient | Chỉ ở da mặt, tối đa 3 tông. Chỗ khác không có |
| Vật liệu | Kim loại, vải, cao su đều là mảng phẳng và nét. Không phản chiếu, xước, hạt |
| Tay | Theo mảnh nhọn của Thơ, tách ngón bằng nét. Không cần đủ khớp |
| Nền | Một hoặc hai mảng màu phẳng. Không cột sáng, không sàn, không khói |

Bảng màu tối đa: da 3, tóc 2 cộng highlight, áo khoác và ủng hồng tím `#D6309B` 2 cộng highlight, đồ trong 2, găng 2, đai túi 2. Không cam ở trang phục.

## Hai bản tỉ lệ
Lead dặn giữ tỉ lệ, dáng, khuôn mặt của Thơ, còn Artist muốn cách điệu mạnh hơn. Làm cả hai để chọn. Mặt giống nhau ở hai bản.
- **A:** trùng dáng tranh gốc, kể cả các góc nhọn.
- **B:** cùng tư thế, đẩy thêm khoảng 15%: vai nhọn và rộng hơn, eo thắt hơn, hông và đùi to hơn, cổ tay, cổ chân, gối nhỏ lại, bàn chân dài nhọn. Đường bao gãy góc rõ.

## Cách làm
1. **Nét trước:** GPT ra tranh nét thuần, không màu, không bóng, nền trắng, cho A và B song song. Ảnh vào: tranh gốc của Thơ (dáng, mặt), ảnh vòng 1 chỉ để lấy form trang phục. Kiểm dáng ở bước này.
2. **Tô phẳng:** thử hai cách trên bản nét, giữ cách sạch hơn:
   - Tô bằng máy: tô từng vùng kín trên bản nét bằng PhotoCraft hoặc VectorCraft (`tools/ve-bang-artcraft.md`), bóng và highlight là lớp mảng cứng riêng. Cách này chắc chắn không có gradient.
   - GPT tô lên bản nét với bảng màu mã hex ở trên, cấm gradient, rồi gom màu bằng máy.
3. Không gửi ảnh nào của game mẫu cho GPT, không ghi tên game hay họa sĩ.

## Kiểm trước khi báo
- Phóng 200% ở găng, đùi, tóc, áo khoác: đếm được số tông, đúng bảng trên.
- Bóng đen toàn thân của A, B và tranh gốc đặt cạnh nhau: các góc nhọn ở vai, găng, ủng còn đủ.
- Mặt đặt cạnh tranh gốc: mắt đen đặc, gạch mi, nốt ruồi.
- Che trang phục đi, nét còn trông như người vẽ tay không.

## Đầu ra, vào `C/05-nhan-vat/art-28/vong-2/`
`net-a.png`, `net-b.png`, `bong-den.png`, `niamh-a.png`, `niamh-b.png`, `so-sanh.png` (gốc, vòng 1, A, B), `can-canh.png` (găng, đùi, tóc, mặt), `ghi-chu.md`, `cac-luot/` có prompt. Có nét A, B là nhắn Art Leader ngay, rồi tô tiếp, không chờ.

Không commit, không push, không xóa file. Tối đa 3 lượt GPT cho mỗi bản ở mỗi bước.
