# Đợt 88: phim mở đầu làm lại, bỏ chi tiết neo (GD-207, GD-212)

Nguồn: Lead xem phác lượt 3 (art-gd207-bang.png), 2026-12-30. Thay mọi bản phim trước trong `ban-giao/playtest-161/mo-dau.md`.

## Lời Lead, nguyên văn

> Tệ quá
> 1. Tàu mẹ dài như sợi dây
> 2. Cảnh ngủ này phải là trước khi tàu mẹ xuất phát chứ
> 3. Bỏ cảnh này đi trạm con giống như xuồng cứu hộ trên thuyền ấy nhưng nó cất khí trong các khoang. Việc bạn làm ở cảnh 3 giống như tàu mẹ chuyển chở trạm con và sẵn sàng phóng trạm con ra ý, nên nhớ mục tiêu của tàu mẹ ko phải vậy.
> 4. Bỏ cảnh này đi vì nó ngủ trc đó rồi
> 5. Các trạm con vẽ bé vào bé xíu phóng thì có vật lướt sau đuôi ấy.
> 6. Chưa rõ được sự khủng khiếp của vụ nổ và mức tàn phá tới các trạm con chưa kịp thoát.
> 7. Sửa thành tàu xoay không phương hướng và trôi vào vùng có những xác, mảnh vỡ tàu và các thiên thạch.
> 8. Tàu bị hư hại, khí phụt từ nhiều vị trí để ngăn tàu xoay mất phương hướng (thay neo bằng chi tiết này), và nó bị hỏng nên không hãm được trạm.
> 9. Zoom nhỏ khung cảnh và làm tối dần ( ý nghĩa là nó vẫn như vậy tới 1 khoảng rất lâu)
> 10. Cảnh nhân vật thức dậy và bước khỏi kén ngủ đông.
>
> Quan trọng:
> - tàu mẹ tôi muốn nó kiểu như đĩa bay nó giống một trung tâm trạm vũ trụ cực lớn hơn là hình dáng của một con tàu.
> - Chi tiết neo móc thay đổi sẽ cần thay đổi lại cả game.
> - màu của trạm con ember cần có sự đồng bộ với tàu mẹ không nên sáng bật như thế nó sáng như thế khi ánh sáng chiếu rọi lên. Tuy nghiên cũng cần phân biệt tàu Ember so với các tàu khác ví dụ như có sơn tên trên tàu, tàu sáng hơn một chút.
> - Bỏ chi tiết tàu hàng móc trượt, tôi ko muốn nó làm rối cốt truyện ban đầu.

## Mạch mới (GDM xếp theo lời Lead)

| # | Cảnh | Phải thấy được |
|---|---|---|
| 1 | Trước giờ khởi hành: người vào kén ngủ đông, tay áp lên kính, sương phủ | Mọi người đi ngủ để bay một chuyến rất dài. Tàu chưa bay |
| 2 | Cradle rời Trái Đất | Đĩa tròn khổng lồ, như cả một thành phố trạm, không phải con tàu dài. Người xem thấy nó lớn cỡ nào so với hành tinh |
| 3 | Có biến: các nắp khoang quanh vành đĩa bật mở, trạm con vọt ra | Trạm con vốn cất kín như xuồng cứu hộ, chỉ dùng khi nguy. Trạm bé xíu, mỗi cái kéo một vệt sáng dài sau đuôi |
| 4 | Cradle nổ | Thảm họa. Lửa và sóng nổ nuốt cả vành đĩa, những trạm còn kẹt trong khoang và vừa ra khỏi cửa bị xé tan. Vài trạm thoát, có Ember |
| 5 | Ember xoay tít, mất phương hướng, trôi vào vùng xác tàu, mảnh vỡ và thiên thạch | Không ai lái |
| 6 | Các vòi trên thân Ember phụt khí để hãm xoay, rồi lần lượt hỏng, tịt, tóe lửa | Trạm tự cứu mà không được. Đây là thứ thay cho neo |
| 7 | Máy quay lùi xa, Ember thành một chấm, khung tối dần | Trôi như vậy rất, rất lâu |
| 8 | Kén ngủ mở, nhân vật thức dậy, bước ra | Nối thẳng vào cảnh tỉnh dậy trong game |

Bỏ hẳn: sảnh phóng trong lòng tàu, cảnh người ngủ sau kính giữa chuyến bay, móc neo và dây neo, tàu hàng móc trượt.
Năm câu kể cũ và VO_EMB_14 không còn dùng được, viết lại.

## Thay neo trong cả game (GD-212)

Luật chơi giữ nguyên: KH04 vẫn là việc sửa đầu tiên, vật liệu, thứ tự mở, id và bản lưu không đổi. Sửa xong thì trạm hết xoay và đứng yên, tàu ghé được, vẫn đứng yên tới cuối game (ý của K10). Đổi: tên, lời giải thích, chữ, giọng, hình khoang KH04, cảnh sửa xong C1.2, cảnh kết.

| Thứ | Đổi hay giữ |
|---|---|
| Khoang neo KH04, "hãm trôi và neo", "rời neo" ở kết game, VO_EMB_11, VO_EMB_14, câu nhiệm vụ đầu | Đổi |
| Neo của Scrapmaw (con vật bám vào lõi) | Giữ, chuyện khác |
| "Cửa neo" chỉ chỗ tàu đậu ở cảng | gd-quan xem, nên gọi là cửa cập để khỏi lẫn |
