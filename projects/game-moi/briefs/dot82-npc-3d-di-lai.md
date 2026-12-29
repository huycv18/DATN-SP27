# Đợt 82: NPC trong trạm thành 3D và đi lại (GD-182)

Slug: `game-moi`. Lead 2026-12-29: "NPC cũng chuyển sang 3D và cho di chuyển trong trạm cho nó sống động".

Hiện trạng: Ingrid và Linh là hình 2D đứng yên trong phòng (`src/tram/ve.mjs`, `ingrid-tram.webp`, `linh-tram.webp`). Người chơi đã là model 3D nên hai người đứng cạnh nhau lệch hẳn.

## Phạm vi

Chỉ người sống sót ở trong trạm. Chương 1 là Ingrid và Linh. Tikko ở trên tàu, chưa có cảnh đứng trong trạm nên giữ 2D. Chân dung trong khung thoại giữ tranh 2D. Driftlife và cảnh giữ 2D.

## A. Hình 3D (Art Lead giữ hình, Dev dựng)

1. Dựng bằng cùng bộ khung, xương và cách tô nét của bốn người chơi (`src/nhan-vat/`), theo đúng tranh 2D đã duyệt của hai người: dáng, tóc, đồ, màu.
2. Nhìn ở cỡ thật phải phân biệt ngay với bốn người chơi. NPC không mang màu slot.
3. Dùng lại dáng đi GD-168, chỉnh theo tính người: Ingrid bước nặng, dứt khoát. Linh nhẹ, hay ngoái nhìn.

## B. Sinh hoạt (gd-character giữ luật, gd-quan khớp chức năng phòng)

1. Mỗi người có phòng của mình: Ingrid ở Xưởng, Linh ở Khoang liên lạc. Phần lớn thời gian ở đó làm việc, có động tác làm việc.
2. Thỉnh thoảng rời phòng: ra Trung tâm, ghé phòng người kia, đứng nhìn ra cửa sổ, ngồi nghỉ. Hai người gặp nhau thì dừng nhìn nhau vài giây.
3. Theo buổi trong ngày: tối có phiên bán thì Linh ở Cảng hoặc phòng liên lạc, cuối ngày về Buồng ngủ đông.
4. Người chơi tới gần thì ngoái nhìn. Bấm nói chuyện thì dừng và quay mặt lại.

Không được làm phiền người chơi:
- Chức năng phòng mở ở máy trong phòng như hiện nay, không phụ thuộc NPC đang ở đâu.
- Người chơi đi xuyên qua NPC (LOCKED T5). NPC không đứng chắn máy hay cửa quá 2 giây.
- Có lời thoại truyện cần nói thì NPC đứng chờ ở chỗ mục tiêu đang chỉ, mũi tên không đuổi theo người đang đi.

## Tiêu chí

- Ba người 3D cùng màn ở 962x325, khung hình không chậm hơn bản 2D quá 1 ms khi CPU chậm 4 lần.
- Chạy 10 phút giả lập: không ai đi xuyên tường, kẹt ở cửa, trượt chân, hay chắn máy.
- GDM soi clip 60 giây trong trạm, Lead xem mẫu Ingrid rồi mới làm Linh.

## Thứ tự

Luật sinh hoạt và mẫu 3D Ingrid làm trước, sau công tắc. Dự kiến bản 148. Không làm chậm 146, 147 và boss 3D.
