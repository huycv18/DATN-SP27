# Phân cảnh mở đầu (GD-207)

LOCKED, gd-story soạn, Lead duyệt 2026-12-30 ("Duyệt mở đầu"), gồm cả ba câu đề xuất ở cuối. Chèn trước cảnh tỉnh dậy (UI-05).

Mạch một câu: đang ngủ trên đường tới nhà mới, tàu mẹ vỡ, trạm của mình đứt neo trôi, phải ra ngoài nhặt đồ sửa neo.

## Năm khung

| Khung | Hình (tắt tiếng vẫn hiểu) | Câu | Thời lượng | Tiếng |
|---|---|---|---|---|
| 1 | Trái Đất nâu xám, nứt nẻ, nhỏ dần phía sau. Tàu mẹ Cradle rất dài đang bay đi, hàng dãy cửa sổ là buồng ngủ. Phía trước xa có một chấm hành tinh xanh, nối bằng vệt đường bay | Trái Đất đã cạn. Cả đoàn ngủ, bay tới nhà mới. | 5 giây | Nhạc nhẹ, ấm. Tiếng động cơ trầm |
| 2 | Cắt vào Cradle: một trạm nhỏ tròn gắn trên thân tàu, bảng chữ EMBER. Phóng gần một buồng ngủ mờ sương, bên trong là bóng người nhắm mắt, ngực đeo phù hiệu Ember | Bạn ngủ ở Ember, trạm nhỏ gắn trên tàu mẹ. | 5 giây | Tiếng tim chậm, máy buồng ngủ rì rì |
| 3 | Chớp sáng, Cradle gãy làm đôi. Trạm Ember đứt khỏi thân tàu, văng ra cùng mảnh vỡ. Bóng người trong buồng vẫn ngủ | Rồi tàu mẹ vỡ. Ember văng ra, không ai hay. | 4 giây | Nhạc tắt ngang, một tiếng nổ ù, rồi im |
| 4 | Ember xoay chậm giữa bãi mảnh, xa dần. Cận cảnh dây neo đứt, đầu dây tóe điện. Một tàu buôn nhỏ tới nơi, không bám được, đành bay đi. Đèn đỏ nháy trên trạm | Neo đứt. Trạm trôi mãi, không tàu nào cập được. | 5 giây | Báo động yếu, kim loại kêu kẽo kẹt |
| 5 | Ba hình nhỏ nối bằng mũi tên, đọc từ trái sang: người mặc bộ đồ mũ kín bay ra cửa khí, tay dùng Tether kéo tấm kim loại trôi, dây neo liền lại và đèn chuyển xanh | Muốn neo lại thì ra ngoài nhặt đồ về sửa. | 6 giây | Cửa khí xì hơi, một tiếng "cạch" khi neo bám, nhạc trở lại |

Tổng 25 giây. Sau khung 5 chuyển thẳng sang buồng ngủ mở (cảnh tỉnh dậy).

## Luật xem

| Việc | Luật |
|---|---|
| Qua khung | Chạm, click hoặc nút A. Không chạm thì tự qua khi hết thời lượng |
| Bỏ qua | Nút "Bỏ qua" góc phải trên, hiện từ khung 1, vùng chạm từ 48 px. Bỏ qua là vào thẳng cảnh tỉnh dậy |
| Khi nào chiếu | Lần đầu của một bản lưu mới. Chơi tiếp thì không chiếu lại |
| Co-op | Người tạo phòng chiếu cho cả phòng là việc của Dev, truyện không cần gì thêm |

## Bốn dáng nhân vật

Khung 2 và 3 người nằm sau kính mờ, chỉ thấy bóng đầu và vai. Khung 5 đội mũ kín (tóc Niamh gọn trong mũ). Một hình dùng chung cho cả bốn, không cần vẽ bốn bản. Chơi nhiều người không đổi hình.

## Xem xong trả lời được

| Câu hỏi | Khung |
|---|---|
| Tôi là ai | 2: người của trạm Ember, đi trong đoàn di cư |
| Đang ở đâu | 3, 4: trên trạm Ember giữa bãi vỡ của tàu mẹ |
| Chuyện gì đã xảy ra | 1, 3 |
| Việc đầu tiên, vì sao phải ra ngoài | 4, 5: sửa neo, đồ sửa nằm ngoài bãi vỡ |

Không lộ: chuyện Linh, ai phá Cradle, hồ sơ Solace. Khung 1 không ghi tên hành tinh. Khung 3 chỉ có chớp sáng, không vẽ tàu nào bắn.

## Đề xuất riêng cho Lead: câu LOCKED và câu nhiệm vụ

Bốn câu trạm nói lúc tỉnh dậy (VO_EMB_08 đến 11) giữ nguyên. Đề xuất **thêm** một câu sau VO_EMB_11:

| Mã | Người nói | Câu | Ghi chú |
|---|---|---|---|
| VO_EMB_14 (mã đề xuất) | Trạm Ember | Việc cần làm ngay: sửa neo. Vật liệu ở ngoài cửa khí. | Cần thu thêm một câu giọng |

Câu nhiệm vụ đầu tiên (`greybox-web/src/game/muc-tieu.mjs`):

| Chỗ | Đang có | Đề xuất | Vì sao |
|---|---|---|---|
| Sổ tay, ô nhiệm vụ | Sửa Khoang neo cho tàu ghé | Sửa neo để trạm hết trôi | "Khoang neo" và "tàu ghé" chưa nói vấn đề. "Trôi" khớp khung 4 và lời trạm |
| Câu chỉ đường | Ra Cửa khí kiếm đồ sửa Khoang neo | Ra cửa khí nhặt đồ về sửa neo | Ngắn hơn, cùng chữ với khung 5 |
