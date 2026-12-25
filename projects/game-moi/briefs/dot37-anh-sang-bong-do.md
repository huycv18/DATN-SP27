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

## Bước 2: bật cho cả game, thêm đèn sống

Lead 2026-12-25: "Ánh sáng bật cho cả game... có vài cái kiểu lập lòe, le lói cùng các nguồn sáng tĩnh nhé. cho sinh động".

**Bật ở:** mọi phòng Ember (hỏng và đã sửa), mọi phòng Cinder, tám vùng ngoài trời, Cảng, màn trình chiếu. Ban đêm thì khối tối đậm hơn, đèn nổi hơn.

| Kiểu | Cảm giác | Cách chạy (PROPOSED) | Dùng cho |
|---|---|---|---|
| Tĩnh | Chắc, yên | Không đổi | Đèn trần, dải đèn, đèn dẫn lối. Nhiều nhất, khoảng 60% số nguồn |
| Thở | Đang sống | Lên xuống êm 12%, 3 tới 6 giây một nhịp | Máy đang chạy, buồng ngủ đông, tinh thể, lõi năng lượng |
| Lập lòe | Sắp hỏng | Sáng ổn 4 tới 12 giây rồi chập 2 tới 4 nhịp ngắn không đều, có lúc tắt hẳn 0,1 giây | Đèn trần và đèn vách ở phòng hỏng, trạm Cinder |
| Le lói | Tàn, xa | Sáng yếu 25 tới 60%, dao động chậm không đều, màu ngả đỏ sẫm khi yếu | Cửa sổ xác tàu, tàn lửa, đèn sắp hết pin, khu Xa |
| Nhịp | Máy móc báo hiệu | Sáng 1 giây, tắt dần 1,5 giây, đều | Phao, đèn cẩu, đèn đỉnh tháp |
| Màn hình | Có người từng ở đây | Rung nhẹ 5%, thỉnh thoảng đổi mức | Màn hình, bảng điều khiển |

- Mỗi khung tối đa hai nguồn lập lòe, các nguồn cùng kiểu phải lệch pha nhau. Nguồn chính của nơi đó không bao giờ tắt hẳn.
- Khi đèn chập thì vùng sáng và bóng đổ đổi theo cùng lúc, và lóe vài tia lửa nhỏ ở bóng đèn.
- Phòng hỏng nhiều lập lòe, le lói. Sửa xong thì các đèn bật lên lần lượt trong 1,5 giây rồi đứng yên.
- Không chớp quá 3 lần mỗi giây trên mảng lớn. Không dùng đỏ chớp, đỏ chỉ cho nguy hiểm. Đèn chập không được giống nhịp báo đòn.
- Giảm chuyển động, hoặc tắt mục Đèn và quầng sáng trong Cài đặt: mọi nguồn về tĩnh.
- Kiểu là một cột của `LightSource.csv`, số của từng kiểu nằm ở bảng `LightFlicker.csv`.

**Tiêu chí bước 2:** mỗi vùng, mỗi phòng một ảnh trong game, video 20 giây đi từ Trung tâm hỏng ra bến Ember tới khu Xa. Đi qua ranh các nơi độ sáng không nhảy. Vẽ một khung dưới 11 ms ở mọi nơi.

## Bước 3: nhiều nhấp nháy hơn, thêm chớp sáng (GD-126)

Lead 2026-12-25: "tăng thêm hiệu ứng lập loè và chớp sáng đi". Đích: đứng yên ở phòng hỏng hay trong xác tàu 5 giây thì phải thấy ít nhất một lần chập hoặc chớp. Số dưới đây là PROPOSED.

| Kiểu | Đang là | Đổi thành |
|---|---|---|
| Lập lòe | 6 tới 12 giây một đợt, 2 tới 4 nhịp, tối đa 2 nguồn mỗi khung | 2,5 tới 6 giây một đợt, 3 tới 6 nhịp, tối đa 4 nguồn mỗi khung |
| Le lói | Dao động 25 tới 60% | 15 tới 70%, nhịp 1,2 tới 3 giây |
| Màn hình | Rung 5% | Rung 10%, thỉnh thoảng sọc hình 0,2 giây |
| Tĩnh | Khoảng 60% số nguồn | Khoảng 45%, phần chuyển sang chia cho Lập lòe và Le lói ở nơi hỏng |
| Chớp (mới, `Flash`) | Chưa có | Dây đứt phóng điện: lóe trắng xanh 0,08 giây, lóe lại yếu hơn 1 tới 2 lần, tắt dần 0,4 giây, 5 tới 11 giây một đợt. Vùng sáng và bóng đổ bật theo, văng 6 tới 10 tia lửa |
| Chớp xa (mới, `FarFlash`) | Chưa có | Chớp sau lớp mây nền ở khu Giữa và Xa, 12 tới 25 giây một lần, hiện bóng đen của xác tàu trong 0,3 giây. Ban đêm dày gấp đôi |

- Đặt Chớp ở dây đứt, tủ điện vỡ, mép thân tàu rách, phòng hỏng: 1 tới 2 chỗ mỗi phòng hỏng, 3 tới 5 chỗ mỗi vùng ngoài trời. Phòng đã sửa và Cảng không có Chớp.
- Chớp trang trí không được nhầm với bẫy điện hay đòn của Arc Eel: chỉ nằm trên vách và xác tàu, không nằm trên lối bay, không có vòng báo, không đổi màu sàn. Bẫy điện giữ nguyên hình báo đang có.
- An toàn mắt: mảng sáng rộng không quá 3 lần mỗi giây, `BurstGap` không dưới 0,34 giây với nguồn có vùng sáng rộng. Chỉ bóng đèn và tia lửa nhỏ mới được nhanh hơn. Hai Chớp trong cùng khung cách nhau ít nhất 1 giây.
- "Giảm nhấp nháy" trong Cài đặt tắt hết Chớp và Chớp xa, các nguồn khác về tĩnh.
- Số nằm ở `LightFlicker.csv`, chỗ đặt ở `LightSource.csv`. Vẽ một khung vẫn dưới 11 ms.
