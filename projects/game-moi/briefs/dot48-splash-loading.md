# Đợt 48: màn splash và loading (GD-134, ART-80, 2026-12-26)

Lead: "Thêm màn slpash Art cùng Loading để cho game loading đã chứ vào cái đồ hoạ chưa load xong trông chán lắm."

Hiện nay (`main.mjs`): mở trang là chữ "Đang tải..." trên nền đen, rồi vào Home khi mới có bảng hình và một bộ hình nhân vật. Tranh trạm và cảnh nạp tiếp phía sau, nên người chơi thấy hình hiện dần.

## Người chơi thấy gì

1. Mở trang: tranh splash hiện ngay, không qua màn đen. Bản mờ rất nhỏ nhúng thẳng trong `index.html`, bản nét thay vào khi tải xong.
2. Logo The Novent, thanh loading có phần trăm, một dòng mẹo đổi mỗi 4 giây.
3. Tải đủ thì thanh đầy, mờ dần 0,4 giây sang Home. Home hiện ra là đủ hình, không món nào hiện sau.
4. Trong game, lần nào phải chờ hình quá 0,5 giây (ra bến, vào Cinder, về trạm) thì hiện logo nhỏ và thanh chạy thay cho màn đen trơn. Chờ ngắn hơn thì giữ màn tối như bây giờ.

## Phần Dev (GD-134)

- Thanh đo tải thật: file mã, bảng hình, hình Home, hình trong trạm, nhân vật (3D hoặc 2D dự phòng), phông chữ, âm thanh giao diện. Không giả phần trăm, không chạy lùi.
- **Chỉ chờ đủ cho Home và trạm.** Cảnh bến và Cinder nạp tiếp phía sau, không bắt chờ cả gói 67 MB. Bấm ra bến mà chưa đủ thì màn ở mục 4 lo.
- Splash hiện ít nhất 1,5 giây để không chớp. Không bắt bấm phím mới vào.
- Một file lỗi thì thử lại một lần rồi dùng hình dự phòng, không treo. Quá 20 giây không tiến thêm thì hiện "Mạng đang chậm" và nút "Vào luôn".
- Bật Giảm chuyển động thì tranh đứng yên, thanh vẫn chạy. Vào game rồi thì thả hình splash khỏi bộ nhớ.
- Không áp cho `?do-toc-do` và màn trình chiếu.
- Chạy được trên cả Artifact và Demo một file.
- Chưa có tranh của Art thì ghép tạm `nen-home.webp`, logo và hình Việt, Niamh đang có. Tranh mới về chỉ thay file, không sửa mã.

Mẹo, lấy từ bảng phím đã duyệt ở Home:

| Mã | Lời |
|---|---|
| UI_TIP_01 | Shift để lướt nhanh, Space để phanh |
| UI_TIP_02 | Oxy sắp cạn thì giữ G để dùng bình |
| UI_TIP_03 | Giữ F ở Recall Beacon để về trạm |
| UI_TIP_04 | Bấm Tab xem túi đồ, M xem bản đồ |

Lời ghi vào `strings/strings.tsv` như các chữ khác. Phím trong mẹo phải khớp phím thật trong mã, lệch thì theo mã và báo GDM.

Xong khi:
- Quay lại từ lúc mở trang tới Home bằng mạng bóp 20 Mbps và mạng thường: không khung nào đen trơn hay thiếu hình.
- Có phép kiểm: thanh không chạy lùi, một file lỗi vẫn vào được Home, quá hạn thì hiện nút.
- Tranh splash hiện trong vòng 1 giây ở 20 Mbps. Ghi thời gian tới Home trước và sau khi thêm, chậm hơn quá 1,5 giây thì báo GDM.

## Phần Art (ART-80)

- Một tranh ngang 1920x1080, cùng cách vẽ với `nen-home.webp` (nét chì, tím tối, trắng ngà, cam). Là khoảnh khắc riêng, không chép lại Home.
- Ý: Việt và Niamh bay về phía Station Ember sáng đèn, phía sau là xác tàu mẹ khổng lồ, mảnh vỡ trôi quanh, một bóng sinh vật lớn mờ dưới sâu. Nhìn là hiểu game: nhỏ bé, đi vớt đồ giữa bãi vỡ.
- Giữ đúng ngoại hình Việt và Niamh đã chốt, dùng hình sẵn có làm mẫu. Logo dùng nguyên file của Lead, để lớp riêng.
- Chừa phần ba dưới giữa màn yên và tối cho thanh loading và dòng mẹo. Chừa chỗ cho logo.
- Tách ba lớp (xa, giữa, nhân vật) để Dev cho trôi nhẹ.
- File gốc PhotoCraft có lớp. Bản xuất webp tổng dưới 500 KB, kèm bản mờ dưới 6 KB để nhúng.
- Gửi GDM hai phác nhỏ trước, chọn một rồi mới vẽ kỹ. Không dùng tranh gốc của artist trong file đưa vào repo.
