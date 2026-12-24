# Chơi thử Demo với người chưa biết game

GDM viết 2026-12-24. Mốc cần trả lời: người lạ có đi hết chuyến đầu mà không phải hỏi ai không (`demo-web.md`, mục Phải đạt). Mọi ngưỡng ở đây là PROPOSED.

## Chuẩn bị

| Việc | Cách làm |
|---|---|
| Người chơi | 3 đến 5 người chưa nghe kể về game. Ít nhất 1 người ít chơi game hành động |
| Máy | Máy tính có chuột và bàn phím, trình duyệt Chrome hoặc Edge, phóng toàn màn hình |
| Bản lưu | Mỗi người một cửa sổ ẩn danh, bấm "Thế giới mới" |
| Link | Demo đang riêng tư. Ngồi chơi trên máy của Lead, hoặc Lead tự bật chia sẻ |
| Quay màn | Xin phép người chơi trước. Không quay mặt |
| Thời lượng | 45 phút chơi, 10 phút hỏi. Không cần chơi hết chương |

Lead chỉ nói một câu rồi im: "Bạn cứ chơi như ở nhà, nghĩ gì thì nói ra. Mình không trả lời câu hỏi về cách chơi cho tới lúc xong."

Người chơi kẹt quá 3 phút thì gợi ý một câu, ghi lại là đã gợi ý.

## Ghi trong lúc chơi

| Mốc | Ghi gì | Đạt khi | Không đạt thì xem ai |
|---|---|---|---|
| Từ màn mở đầu tới lúc bay | Giây | Không hỏi câu nào | gd-ux |
| Nhặt món đầu tiên | Giây, có hỏi không | Tự làm được | gd-ux |
| Khoan cục quặng đầu tiên | Có cầm đúng khoan không | Tự làm được | gd-ux |
| Bắt hoặc hạ con vật đầu tiên | Có hiểu vì sao bắt được hay chết không | Nói lại được bằng lời của mình | gd-combat |
| Quay về trạm chuyến đầu | Về vì muốn về, hay vì hết Oxy | Tìm được hành lang sáng | gd-world |
| Bị ngạt lần đầu | Có hiểu mất gì không | Nói đúng thứ bị mất | gd-ux |
| Sửa khoang đầu tiên | Có biết còn thiếu gì không | Tự tìm ra | gd-ux |
| Phiên bán hàng đầu tiên | Khách bỏ đi mấy lượt, có kẹt vào quầy không | Giao được ít nhất 1 đơn | gd-quan |
| Trận Scrapmaw, nếu tới được | Vào đánh mấy chuyến, vì sao rút, có hiểu phải phá ba neo trước không | Hạ trong 3 chuyến, nói được cách đánh | gd-combat |
| Lúc muốn dừng | Phút thứ mấy, đang làm gì | Sau phút 30 | GDM |

Lúc nào người chơi thở dài, dừng tay hoặc đọc lại một câu hai lần thì ghi giờ. Chỗ đó thường quan trọng hơn câu trả lời lúc hỏi.

## Hỏi sau khi chơi

1. Bạn kể lại game này là gì, cho một người bạn chưa chơi.
2. Lúc nào thấy vui nhất? Lúc nào muốn tắt?
3. Có lúc nào không biết phải làm gì tiếp không?
4. Có thứ gì trên màn hình bạn không hiểu, hoặc không đọc kịp?
5. Bay có đã tay không? Dừng có đúng chỗ mình muốn không?
6. Nhân vật, con vật và đồ vật có chỗ nào khó nhìn không?
7. Nếu có bản đầy đủ thì bạn chơi tiếp để làm gì?

Không hỏi "bạn có thích không". Câu đó ai cũng trả lời có.

## Hai con số cần người thật trả lời

Bản để mời: commit `74941f1`. Máy chơi chạy trọn chương ở `83b90da`, sau đó chỉ đổi màu vùng đòn và sửa hai chỗ khựng. Xem khung hình: Ctrl + Alt + D lúc bay hoặc ở cảng. Máy chơi đi hết chương không lỗi, không kẹt, nhưng có hai chỗ lệch với tài liệu:

| Chỗ | Máy chơi | Tài liệu | Ghi gì |
|---|---|---|---|
| Hết chương 1 | 45 đến 67 phút, chưa tính đọc thoại và menu | Khoảng 112 phút (`chuong-1.md`) | Phút thực ở mỗi khoang được sửa |
| Scrapmaw | 3 đến 6 chuyến, mỗi chuyến khoảng 140 giây | Một trận 1 đến 2 phút (`combat-driftlife.md`) | Số chuyến, thời gian mỗi lần đánh |

Chưa đổi số nào trước khi có người thật chơi.

## Đọc kết quả

- Hai người trở lên kẹt cùng một chỗ: sửa chỗ đó trước khi mời thêm người.
- Một người kẹt: ghi lại, chưa sửa.
- Góp ý xin thêm tính năng: ghi vào backlog, không đổi phạm vi MVP.
- Kết quả ghi vào `production/reports/`, một file cho cả đợt, không ghi tên thật người chơi.

Chỉ mời người khi bản Demo đã có đủ hình mới và cảng xoay chéo, để không phải mời lại.
