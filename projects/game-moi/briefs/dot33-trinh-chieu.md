# Đợt 33: màn trình chiếu đồ án (GD-117)

**Mục tiêu:** một màn hình máy tính ở buổi trình bày đồ án đồ họa, chạy lặp khoảng 80 giây. Lead duyệt 2026-12-25: "Được miễn là mọi cái đồng nhất về style". Bảng cảnh: `ban-giao/ui-concept/bang-canh-trinh-chieu.jpg`.

**Cách chạy:** mở Demo với `?trinh-chieu=1`, dùng thẳng cảnh và hình của game, không dựng engine mới. Toàn màn hình, 1920 x 1080 trở lên. Bấm phím hoặc chuột thì vào Home để chơi. Bỏ không 60 giây thì quay lại vòng lặp. Không ghi vào bản lưu của người chơi. Chạy được khi không có mạng.

| Cảnh | Giây | Nội dung |
|---|---|---|
| 1 Tranh sống | 15 | Tranh Home tách lớp: người thở, trôi nhẹ, tay vươn, đèn chớp, bụi trôi, lớp trước sau lệch nhau theo camera |
| 2 Bến Ember | 10 | Camera trượt chậm, tời quay, đèn máy, sinh vật bay qua, người đứng thở |
| 3 Trạm hỏng thành trạm sống | 15 | Đứng yên ở Trung tâm: bản hỏng, đèn bật dần từng cụm, rồi bàn holo sáng. Lướt nhanh Xưởng, Khoang neo cùng cách |
| 4 Bay xa dần | 15 | VG1, VG3, VG5, VG8, mỗi nơi 3 đến 4 giây, tối dần theo khoảng cách |
| 5 Bóc lớp tranh | 15 | Khối dựng, nét, màu, ánh sáng của bến Ember. Chỉ dùng khối dựng và file lớp có thật trong repo, không lọc ảnh hoàn chỉnh giả làm bản phác |
| 6 Logo | 10 | Logo, tên đồ án, tên nhóm, dòng "Bấm phím bất kỳ để chơi", hòa về cảnh 1 |

**Luật style, áp mọi cảnh:** một kiểu nét viền chàm đậm, mảng màu phẳng có vân giấy, bảng màu tím chàm với cam và lam. Chữ Montserrat, nút và nền như Home. Không để lọt mã nội bộ, HUD, khối trụ, hình cũ. Cảnh nối nhau bằng mờ dần 0,8 giây, không hiệu ứng khác.

**Nhân vật:** cảnh 1 và người trong cảnh 2 chờ Lead chọn bộ nhân vật (bộ trong game hoặc bộ của artist ở nhánh `feature/artist`). Dựng khung cảnh 1 sao cho thay hai hình người là xong.

**Thứ tự:** khung chạy lặp và cảnh 2, 3, 4, 6 trước, rồi cảnh 1, cảnh 5 cuối.

**Xong khi:** chạy lặp 10 phút không giật, không tăng bộ nhớ, bấm phím vào chơi được và tự quay lại. Kèm một file video dự phòng quay từ chính màn này. Chụp mỗi cảnh một ảnh gửi GDM.

**Giới hạn:** không vẽ tranh mới bằng GPT, không âm thanh, không đụng luật chơi.
