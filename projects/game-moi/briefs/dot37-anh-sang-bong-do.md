# GD-120: Khối sáng, khối tối, nguồn sáng, bóng đổ

game-moi. Lead 2026-12-25: "Game thêm khối cảnh bóng tối, ánh sáng, nguồn sáng, bóng đổ".

**Vấn đề:** cảnh đang sáng đều. Đèn chỉ là quầng cộng thêm (`dem.mjs` `glow`, lớp `sang` của file cảnh), không có vùng tối để đèn nổi lên, đồ đạc không đổ bóng theo đèn.

**Bốn lớp phải có:**

| Lớp | Yêu cầu |
|---|---|
| Khối tối | Mỗi nơi một mức nền tối và màu tối riêng, bám góc phòng, gầm máy, chân vách, sau thân tàu. Không đen hẳn, chỗ tối nhất vẫn đọc được nét |
| Nguồn sáng | Đèn, màn hình, cửa sổ, lò, phao, tinh thể khoét sáng vùng tối theo tầm và màu của nó, ánh rơi xuống sàn và vách gần. Lấy chỗ đặt và màu từ lớp `sang` đã có trong file cảnh trước, thiếu mới khai thêm. Trong một khung có một nguồn chính, tối đa bốn nguồn phụ |
| Bóng đổ | Vật có chiều cao và người đổ bóng ngược phía nguồn gần nhất, bóng dài và nhạt dần theo khoảng cách. Dùng khung chặn đã có của vật để dựng bóng. Bóng chạm chân luôn có để vật bám sàn. Ngoài không gian dùng một hướng nắng chung, giữ luật bóng theo khoảng cách ở `do-sau-thi-giac.md` 4.3 |
| Ánh sáng sống | Đèn hỏng chập chờn, đèn quay, luồng sáng qua bụi, đèn mũ của người chơi rọi theo hướng nhìn |

**Luật giữ:** vật nhặt được, vật tương tác, Driftlife, vùng báo đòn và chữ không bị tối đi. Đỏ vẫn chỉ dành cho nguy hiểm. Phòng hỏng tối và lạnh, sửa xong thì sáng ấm lên thấy rõ. Càng xa trạm càng tối. Mục "Đèn và quầng sáng" trong Cài đặt tắt được phần chập chờn, không tắt khối sáng tối. Độ sáng trong Cài đặt vẫn chỉnh được.

**Kỹ thuật:** vẽ bản đồ sáng ở cỡ nhỏ rồi nhân lên cảnh, bóng chỉ tính cho vật trong khung. Cả khung dưới 10 ms ở 1920 x 1080 trên laptop này, không thêm quá 100 MB bộ nhớ card. Số ở bảng config mới `SceneLight.csv` (nơi, mức tối, màu tối, hướng chính) và `LightSource.csv` (mã, nơi, chỗ đặt, tầm, màu, độ mạnh, kiểu nhấp nháy, trạng thái phòng), để Unity dùng lại được cho 2D Light.

**Làm theo bước:**
1. Ba nơi mẫu: Trung tâm lúc hỏng và lúc đã sửa, bến Ember, phòng Scrapmaw. Gửi GDM ảnh trước và sau cùng chỗ đứng. Chưa làm tiếp khi chưa được duyệt.
2. Duyệt rồi thì áp cho mọi phòng và tám vùng, Art chỉnh từng nơi.
3. Áp vào màn trình chiếu, quay lại video bằng `tools/quay-trinh-chieu.mjs`.

**Phân việc:** Tech Lead dựng phần vẽ. Art Lead đặt nguồn chính, màu, mức tối cho từng nơi và soi ảnh. Không sinh ảnh mới, không vẽ lại tranh.
