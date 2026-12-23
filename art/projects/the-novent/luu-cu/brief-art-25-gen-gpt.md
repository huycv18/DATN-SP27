# Brief ART-25 - Tạo ảnh Việt và Niamh bằng GPT (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: phiên `art-canh-mau`. Lời Lead: "Gen ảnh 2 nhân vật với GPT cho tôi", rồi "thay vì bạn vẽ thì bạn Gen ảnh trước".

## Mục tiêu
Ba ảnh để Lead chốt hình nhân vật trước khi vẽ. Ảnh AI là mẫu định hướng, chưa phải asset của game.

| # | Ảnh | Nội dung |
|---|---|---|
| 1 | `viet-eva.png` | Việt một mình, toàn thân, đồ vũ trụ, đang bay lơ lửng |
| 2 | `niamh-eva.png` | Niamh một mình, toàn thân, đồ vũ trụ, đang bay lơ lửng |
| 3 | `hai-nguoi.png` | Hai người cạnh nhau, cùng cỡ đầu, Việt 1,0 và Niamh 0,98 chiều cao |

## Công cụ
Skill `gpt-bridge:gpt-bridge`, chế độ `tai-cho`. Sinh ảnh 1 và 2 song song. Ảnh 3 làm sau, dùng ảnh 1 và 2 làm ref để ra đúng hai người đó. Máy không có Python: bước nào của skill cần Python (trang xem, kiểm ảnh) thì bỏ qua, tự mở ảnh xem. Không cài thêm, không sửa cấu hình Codex.

## Được gửi gì cho GPT
- Được: mô tả bằng chữ, và ảnh GPT vừa tạo ở vòng trước.
- Không: tranh của artist, ảnh board ref, hình phòng vẽ dựa trên tranh artist, tên game, tên nhân vật, tên người, tên studio. Trong prompt gọi là "male astronaut", "female astronaut".

## Mô tả để viết prompt (tiếng Anh)
- **Cách vẽ chung:** minh họa hoạt hình 2D mảng phẳng, bóng cắt cứng, tối đa 3 tông mỗi vùng, nét mảnh theo màu tối của vùng, sáng từ trên trái, vải mờ, hình khối phóng đại, dáng cao. Nền trơn chàm tối `#121236`. Không chữ, không logo, không cờ, không 3D, không ảnh thật, không gradient mềm.
- **Bộ đồ chung:** vải dày trắng lạnh `#E8EEF5`, bóng `#B4C0D4`, vòng cổ kim loại, hộp ngực có một đồng hồ và hai núm, đai 4 ô, vòng khớp ở vai, cổ tay, dưới gối, găng xám dày. Màu riêng khoảng 30% bộ đồ.
- **Việt:** nam Việt Nam khoảng 29 tuổi, hình khối tròn, chắc. Tóc đen dài ngang vai búi thấp, hàm vuông tròn, mày dày, mắt thẳng, cười nửa miệng. Cam `#F26B1D`, mảng ngang: cầu vai, cẳng tay, dải đùi, ủng. Mũ tròn có ăng-ten chữ L bên phải. Bình Oxy vuông ngang rộng sau lưng. Ký hiệu vòng tròn rỗng trên ngực và ba lô.
- **Niamh:** nữ Ireland khoảng 36 tuổi, cao, mảnh, vai hẹp, hông rộng vừa, hình khối tam giác. Tóc nâu đỏ `#C2451F` gọn trong mũ, mặt nhọn, má hồng, tàn nhang, nốt ruồi dưới mắt, mắt nặng mí liếc nhẹ. Hồng tím `#D6309B`, mảng chéo: dải từ vai xuống hông, cẳng tay, đùi, ủng. Mũ đáy phẳng kính vát góc. Bình Oxy nghiêng trên vai, túi hông. Ký hiệu hình thoi rỗng.

## Đầu ra, ghi vào `C/05-nhan-vat/art-25-gpt/`
Ba ảnh trên, prompt từng ảnh, `ghi-chu.md` ghi rõ "Ảnh AI (GPT)", số vòng, lỗi còn lại.

## Tiêu chí hoàn thành
Ba ảnh cùng một cách vẽ, mặt và mũ đọc rõ, đủ tay chân và ngón, không chữ lạ, không nhầm màu hay ký hiệu. Tối đa 2 vòng sửa mỗi ảnh, rồi nộp kèm lỗi còn lại. Ảnh nào xong thì báo đường dẫn ngay trong báo cáo.

## Giới hạn
Không commit, không push. Hết hạn mức hoặc lỗi đăng nhập thì dừng, báo đúng dòng lỗi, không thử cách khác.
