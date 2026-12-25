# ART-72: ánh sáng và bóng đổ, bước 1 ba nơi mẫu (GD-120)

Art Lead viết 2026-12-25. Lead: "Game thêm khối cảnh bóng tối, ánh sáng, nguồn sáng, bóng đổ". Đề bài gốc, đọc hết trước: `projects/game-moi/briefs/dot37-anh-sang-bong-do.md`. Phiên làm: `art-bai-vo`, một mình. Không sinh ảnh mới, không vẽ lại tranh.

## Ý ánh sáng từng nơi

| Nơi | Kể gì | Nguồn chính | Nguồn phụ | Nền tối | Hướng bóng |
|---|---|---|---|---|---|
| Trung tâm hỏng | Trạm còn thoi thóp, có chỗ để đi tới | Đèn khẩn hổ phách cạnh máy thở, chập chờn nhẹ | Ba cửa còn chạy hắt ấm, vách trạng thái lam yếu | Chàm lạnh, chỗ tối nhất còn khoảng 30% độ sáng tranh | Tỏa ra từ đèn khẩn |
| Trung tâm đã sửa | Nhà | Một vùng sáng ấm quanh bàn holo | Bàn holo lam, vách trạng thái, hai cửa | Tím ấm, chỗ tối nhất khoảng 60% | Tỏa ra từ giữa phòng |
| Bến Ember | Đường về | Cửa khí và vòng đáp | Đèn cẩu, cổng quét, cửa sổ trạm, phao | Chàm, khoảng 45%, ra xa bến tối dần | Một hướng nắng chung cho mọi vật ngoài trời, theo `do-sau-thi-giac.md` 4.3 |
| Phòng Scrapmaw | Nguy hiểm nằm giữa phòng | Trụ lõi hổ phách, sáng dồn khi báo phóng | Ba neo lam băng, tắt dần theo trạng thái | Tím đen, khoảng 25% | Tỏa ra từ trụ, Scrapmaw đổ bóng dài lên sàn |

Số phần trăm là điểm bắt đầu, dò trên ảnh rồi chốt.

## Làm

1. Lấy đèn có sẵn trong lớp `sang` của file cảnh. Mỗi nơi giữ một nguồn chính, tối đa bốn nguồn phụ.
2. Script phủ thử bằng Python lên ảnh chụp thật: nhân bản đồ sáng, vùng tối bám góc phòng, chân vách, gầm máy. Bóng đổ dựng từ khung chặn của vật, dài và nhạt dần, luôn có bóng chạm chân.
3. Số ghi vào `projects/game-moi/ban-giao/art/anh-sang-mau.md`, theo cột của `SceneLight.csv` và `LightSource.csv` trong đề bài. Không tự tạo hay sửa file trong `config/`.
4. Ảnh gửi: `art/C/21-anh-sang/`, mỗi nơi một ảnh ghép trước và sau cùng chỗ đứng, bốn ảnh, 1920 x 1080 mỗi nửa.

## Đạt khi

- Nheo mắt nhìn ảnh thu 480 px chuyển xám: thấy một chỗ sáng dẫn mắt, không phải nhiều đốm đều nhau.
- Hai bản Trung tâm đặt cạnh nhau: biết ngay bên nào hỏng, không cần đọc chữ.
- Chỗ tối nhất vẫn đọc được nét máy móc, không thành mảng đen.
- Người, vật nhặt, vật tương tác, Driftlife, vùng báo đòn, chữ giữ nguyên độ sáng.
- Nguồn sáng không đỏ. Đỏ chỉ dành cho nguy hiểm.
- Ánh sáng rơi theo mặt sàn isometric, là hình bầu dục dẹt, không phải hình tròn trên màn.
