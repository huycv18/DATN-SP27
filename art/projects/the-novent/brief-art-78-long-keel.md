# ART-78: trong lòng xác tàu The Keel

Art Lead viết 2026-12-25. Bay vào bụng The Keel giờ chỉ thấy một mảng chàm phẳng trống cả màn. Đây là chỗ duy nhất trên map người chơi bay vào bên trong tàu mẹ, nên phải là một cảnh nhớ được. Phiên làm: `art-bai-vo`, sau phần cắt ảnh thẻ của ART-70. Kịch bản: các dòng The Keel trong `projects/game-moi/ban-giao/art/boi-canh-tung-noi.md`.

## Số (Tech Lead)

- Thân tàu tâm (230; 34), 136 x 44 u, xoay 30 độ, cao 3 u.
- Vùng bay được là vùng cong từ (214; -48) tới (241; 96), rộng nhất khoảng x 200 tới 260, z 14 tới 54, hai đầu là lạch hẹp 6 tới 10 u. Đường viền 59 đỉnh, không trùng khung VG nào nên dựng cảnh riêng: `projects/game-moi/ban-giao/greybox-web/map-dang-a.json`, khóa `Belly.Interior`.
- Sàn là ô vân lặp `keel:floor`, hình `VL-keel_floor`, chạy theo trục 30 độ. Nóc `keel:roof` tan đi khi người vào.

## Làm

1. **Sàn:** thay ô vân tại chỗ, không cần Tech Lead. Sàn khoang trong: tấm sàn lớn, rãnh ống, vạch dẫn mòn, gân đáy lộ ở chỗ tôn rách. Ô dài ít nhất 24 u để không lộ nhịp lặp.
2. **Hình lớn:** sống tàu và khung sườn chạy dọc hai bên, thấy như đứng trong lồng ngực một con thú khổng lồ. Đó là hình người chơi nhớ.
3. **Cụm:** bốn tới sáu cụm sát vách và ở hai đầu lạch, không cụm nào chắn đường bay giữa. Vách tan dần ra ngoài thành vỏ The Keel.
4. **Ánh sáng:** tối hơn bên ngoài. Một nguồn chính ở chỗ rộng nhất, hai ba đèn le lói dọc đường, để từ miệng lạch nhìn vào đã thấy chỗ cần tới. Ghi vào SceneLight, LightSource.
5. Hai đầu lạch là lúc chuyển từ ngoài vào: sáng tối đổi dần, không nhảy.

GPT tối đa 5 lượt. Dùng lại tranh The Great Hollow, Wrecker's Reach và ngoài vách Cinder trước khi vẽ mới. Dựng thành cảnh có lớp theo tọa độ map, Tech Lead nối.

## Đạt khi

- Ba khung hình ở hai đầu và giữa: không mảng trơn nào rộng quá 3 u.
- Vật nhặt, quái, vật cản nổi trên sàn ở ảnh xám 480 px.
- Người chưa biết map nhìn khung giữa nói được "đang ở trong bụng một con tàu lớn".
