# Demo web chương 1

GDM viết 2026-12-24. Lead: "Triển khai dựng Demo trên Web nhé".

## Demo là gì

Một người mở link, không cần ai giải thích, chơi được trọn chương 1 với hình của The Novent chứ không còn khối xám. Phần chơi lấy nguyên từ greybox web đang có. Việc mới là hình, lối vào cho người mới và độ mượt.

| Có trong Demo | Không có trong Demo |
|---|---|
| Chơi một mình, trọn chương 1: ra ngoài, khai thác, bắt Driftlife, về sửa trạm, bán hàng, nâng cấp, Station Cinder, Scrapmaw, lắp động cơ | Co-op, chương 2 trở đi, âm thanh, bản điện thoại |
| Map Vành đai ngoài dáng A, tên tiếng Anh kèm câu tả tiếng Việt | Đổi luật hay số đã chốt |
| Lưu game trên trình duyệt | Tài khoản, bảng xếp hạng |

Công cụ F1 đến F8 và Bay thử vẫn giữ, nhưng ẩn sau `?dev=1`. Người chơi thường không thấy.

## Bốn đợt, mỗi đợt chơi được và đăng lại cùng link

| Đợt | Người chơi thấy gì mới | Art cần giao |
|---|---|---|
| D1 Ngoài trời | Bay trong Vành đai ngoài trông như bốn tờ map: thân tàu, The Keel, đá, Shatterline, vỏ trạm Ember, lối vào Cinder, dấu hiệu miệng ngách, trời sao | Xác tàu và đá theo cỡ trong dữ liệu, Ember nhìn từ ngoài, Cinder nhìn từ ngoài, ba hazard, Recall Beacon, Oxygen Cache hai trạng thái |
| D2 Sống động | Bốn loài Driftlife đủ trạng thái, điểm khai thác, dụng cụ trên tay, icon vật phẩm trong mọi màn | Sprite Driftlife, năm điểm khai thác và hai hòm Seed, 46 icon, bảy dụng cụ |
| D3 Trong trạm | Bên trong Cinder, Scrapmaw, trạm Ember hỏng và đã sửa, cảng, chân dung người nói | Bảy khu Cinder, Scrapmaw hai pha, các khoang Ember, chân dung Ingrid, Linh, Việt, Niamh |
| D4 Cho người mới | Màn mở đầu, chỉ dẫn từng thao tác ở chuyến đầu, màn kết chương, sửa lỗi sau khi chơi thử | Hình nền màn mở đầu, màn kết |

## Luật chung

1. Hình theo bộ Concept Art v2 (`art/C/16-concept-art-v2/concept-art.html`). Va chạm theo dữ liệu, hình không được lệch quá 0,4 u.
2. Nền phải thoáng hơn lớp chơi. Người chơi, Driftlife và vật nhặt được phải nổi nhất.
3. Mỗi hình một file, tên theo mã trong GDD, có trong `greybox-web/anh/bang-anh.json`. Thay hình sau này chỉ thay file, không sửa code.
4. Thiếu hình nào thì vẽ khối như hiện tại, không chặn cả đợt.
5. Việt và Niamh dùng mô hình đang có. Nhánh `feature/artist` đang chỉnh hai người này, hai NPC, hai phản diện và Driftlife, nên có bản mới thì thay file.
6. Không đưa ảnh tham chiếu của bên khác vào.

## Phải đạt

| Mốc | Cách đo |
|---|---|
| Mở link tới lúc bay được dưới 10 giây | Đo trên trình duyệt, xóa bộ nhớ đệm |
| Tổng dung lượng hình dưới 12 MB | Script đếm file |
| 60 khung hình mỗi giây ở 1920 x 1080 trên laptop G15, không tụt dưới 45 ở chỗ đông nhất | Đo ở Bãi Xẻ và cụm đá khu Xa |
| Người chưa biết game đi hết chuyến đầu mà không hỏi | Chơi thử theo `choi-thu-nguoi-la.md`, ghi chỗ kẹt |
| Toàn bộ test và cổng đang có vẫn đạt | Như mọi lần |
