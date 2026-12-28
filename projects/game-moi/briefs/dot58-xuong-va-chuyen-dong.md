# Đợt 58: gắn lại xương và làm lại chuyển động nhân vật 3D (GD-150)

Người giao: GDM, 2026-12-28. Slug: game-moi. Nhánh: main. Bản 132 trở đi, không giữ bản 131 lại.

Lời Lead 2026-12-28: "gắn lại xương và làm lại chuyển động cho các model 3D yêu cầu làm kĩ càng, chỉnh chu và tốt hơn bản trước".

## Vì sao bản đang chạy cứng

- Model là các khối rời lồng nhau, không có xương thật và không có da bám xương (`greybox-web/NHAN-VAT-3D.md`, mục Sang Unity). Khớp gập là hai khối cứng cắt vào nhau.
- Không có khớp cột sống, nên thân là một khúc gỗ: đi, ngoặt, giật súng, cúi đều không truyền qua người.
- Không có khớp cổ tay, bả vai, ngón chân, ngón tay.
- Dáng là công thức góc khớp theo trạng thái (`dang.mjs`, `buoc.mjs`), chuyển trạng thái chủ yếu là trộn góc, ít lấy đà và ít dư âm.

## Phần 1: xương

Một bộ xương chung cho cả bốn người, tỉ lệ riêng từng người.

| Nhóm | Xương tối thiểu |
|---|---|
| Thân | Gốc, hông, cột sống ba đốt, cổ, đầu |
| Tay, mỗi bên | Bả vai, cánh tay, cẳng tay, bàn tay, ngón cái, cụm bốn ngón |
| Chân, mỗi bên | Đùi, ống chân, bàn chân, mũi chân |
| Đồ đi kèm, có quán tính | Cụm bộ đẩy sau lưng, túi, khăn choàng. Tóc Niamh từ bốn đốt. Váy Mei, tóc Mei, bụng và quai yếm Jonas |
| Điểm gắn | Hai tay (vũ khí), lưng, miệng vòi đẩy |

- Da bám xương mềm ở vai, khuỷu, háng, gối, cổ, eo. Gập tới 120 độ ở khuỷu và gối không thủng, không bẹp, không hở khe.
- Giữ hình phủ ba góc của Art, nét mực, tỉ lệ và bóng dáng đã duyệt. Đường lưng Việt đã nắn ở GD-124 giữ nguyên.
- Dùng xương và da có sẵn của three.js trong `thu-vien/`, không tải thêm thư viện.

## Phần 2: chuyển động

Bảng động tác, thời lượng và nét riêng từng người do gd-character ghi ở `gdd/he-thong/ho-so-nhan-vat.md` mục 7. Phải có đủ:

| Nơi | Động tác |
|---|---|
| Trong trạm | Đứng thở, cử chỉ riêng, bắt đầu đi, đi, chạy nhẹ, dừng, quay người tại chỗ, ngoặt, bấm máy, nhặt, bưng hàng, giao hàng, kéo cần, nói chuyện, nằm và tỉnh dậy |
| Ngoài không gian | Lơ lửng, đẩy đi tám hướng, đổi hướng, phanh, Dash, va đá, trúng đòn, ngạt, uống Oxy, Recall, kéo buồng ngủ đông, qua cửa khí |
| Dụng cụ và vũ khí | Cầm, ngắm theo hướng chuột bằng cả thân trên, bắn, giật, hết đạn, đổi món, giữ luồng Tether, khoan, cắt |

Yêu cầu chất lượng, áp cho mọi động tác:

1. Có lấy đà, có vượt đà rồi về, có dư âm ở đầu, tay, đồ đi kèm. Lực đi từ hông, qua cột sống, rồi mới ra tay.
2. Chân trụ không trượt trên sàn. Tay luôn nằm đúng chỗ nắm của món đang cầm, cả hai tay với súng dài.
3. Chuyển giữa hai động tác không giật, ngắt giữa chừng vẫn mượt. Điều khiển đáp ngay, phần lấy đà không làm chậm lệnh của người chơi.
4. Bốn người đi khác nhau, tô đen vẫn nhận ra ai: Việt chắc và mở vai, Niamh gọn và để ý chung quanh, Jonas nặng, chậm một nhịp, Mei nhún và nhanh.
5. Ngoài không gian phải ra không trọng lượng: thân xoay theo lực đẩy, chân thả trễ phía sau, dừng thì còn trôi và xoay nhẹ.
6. Bật "Giảm chuyển động" thì bớt phần lắc, giữ phần nói lên việc đang làm.

Chỉ đổi hình. Tốc độ, va chạm, tầm nhặt, nhịp bắn, vị trí đạn ra giữ nguyên, test mô phỏng cho cùng kết quả khi bật và tắt model.

## Thứ tự và cửa duyệt

| Bước | Việc | Ai duyệt |
|---|---|---|
| 1 | Việt, đồ trong trạm: xương, da, và ba động tác đứng, đi, chạy có bắt đầu và dừng. Quay clip cũ và mới cạnh nhau ở đúng cỡ trong game và cỡ phóng to | GDM soi từng khung, **Lead xem clip** |
| 2 | Việt đồ ngoài: lơ lửng, bay, đổi hướng, Dash, ngắm và bắn Tether, Rifle | GDM, Lead xem clip |
| 3 | Đủ bảng động tác cho Việt, rồi Niamh | GDM |
| 4 | Jonas và Mei dựng thẳng trên bộ xương mới, không dựng trên bộ khớp cũ rồi làm lại | GDM |
| 5 | Chụp lại hình 2D dự phòng. Xuất GLB có xương, da và clip cho dự án Unity (`tools/nhan-vat-3d/xuat-glb`) | Tech Lead |

Từ 2026-12-28 các cửa "Lead xem clip" do GDM duyệt thay, theo lời Lead "cứ tiếp tục làm và triển khai liên tục mà ko cần có tôi đi nhé" (DECISIONS). GDM đã gật bước 1 và 2 ngày 2026-12-29. Lead đã được gửi clip bước 1, chưa phản hồi. Lead chê thì quay lại sửa.

Đo: thời gian vẽ nhân vật mỗi khung không quá 1,5 lần bản 130, bốn người cùng màn vẫn đủ nhịp khung. Không tăng bộ nhớ hình.

## Ảnh hưởng

GD-144 (Jonas, Mei): phần Art làm tiếp như cũ. Phần Dev dựng model chuyển sang bước 4 ở đây, nên hai người này vào sau bản 131.
