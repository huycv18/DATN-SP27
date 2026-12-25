# ART-73: tờ dáng cầm vũ khí cho model 3D (GD-122)

Art Lead viết 2026-12-25. Lead trả lại dáng cầm hiện tại: "Dáng cầm vũ khí và góc của Vũ khí trông rất hài và không thật". Đề bài gốc, đọc hết trước: `projects/game-moi/briefs/dot39-cam-vu-khi-3d.md`. Phiên làm: `art-trang-bi`.

Tech Lead dựng vũ khí 3D trong tay nhân vật theo tờ này. Tờ phải trả lời được mọi câu hỏi về khoảng cách và góc, không cần đẹp.

## Lượt 1: Plasma Rifle và Plasma Tether

1. `art/C/23-dang-cam/rifle-dang.png`, `tether-dang.png`: mỗi món bốn hình, nhìn trước và nhìn ngang, lúc chờ và lúc dùng.
2. `art/C/23-dang-cam/rifle-khoi.png`, `tether-khoi.png`: bản vẽ ba mặt của món (ngang, trên, trước) cùng tỉ lệ, có lưới 0,1 u và số đo. Mặt ngang lấy từ tranh đã duyệt. Dài theo đề bài mới: Rifle 0,95 u, Tether 0,70 u.
3. `projects/game-moi/ban-giao/art/dang-cam.md`: bảng số cho từng dáng: tọa độ hai chỗ nắm, chỗ tì vai, đầu nòng, tâm món, theo trục người (gốc ở hông, u). Góc khuỷu, góc vai, góc thân.

## Dáng phải đúng

- Người là hình nộm trơn KHÔNG MẶT, đúng tỉ lệ Việt: cao 1,0 u, đầu rất nhỏ, vai và bắp tay rất rộng, hông hẹp. Lấy từ dáng đứng đã duyệt, chỉ đọc.
- Vai to thì khuỷu không khép sát được. Kiểm tay trước với tới chỗ nắm thật, không thì dời chỗ nắm về gần thân, ghi rõ đã dời.
- Lúc dùng: khuỷu tay sau hạ xuống, cách thân khoảng nửa bề ngang bắp tay. Khuỷu tay trước nằm dưới món. Thân nghiêng 25 đến 35 độ, đầu nghiêng về báng.
- Lúc chờ phải thấy sức nặng: món hơi trễ xuống, vai thả lỏng.
- Không tay nào dang ngang, không tay nào giơ quá vai.

## Cách vẽ

Dựng hình nộm bằng khối trong code để số đo đúng. GPT được dùng tối đa 3 lượt để phủ nét cho dễ nhìn, qua hàng đợi, chỉ vẽ hình nộm không mặt, không đưa tranh nhân vật có mặt vào. Hình GPT lệch số thì theo khối.

Tự kiểm: đứng thử đúng dáng bằng số đo, cộng chiều dài bắp tay và cẳng tay của Việt xem có với tới không. Báo Art Lead trước khi gửi Tech Lead.

## Lượt 2, sau khi Lead duyệt Rifle và Tether

Năm món còn lại theo bảng trong đề bài.
