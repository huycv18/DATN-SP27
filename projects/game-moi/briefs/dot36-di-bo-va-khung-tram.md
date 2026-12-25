# GD-119: Đi bộ trong trạm và khung camera

game-moi. Lead 2026-12-25: "Di chuyển đi bộ trong phòng nhanh quá, Animation và chuyển động nhân vật quá cứng trông rất giả chân bước chậm còn người thì lướt nhanh. Cam zoom in out từ phòng này sang phòng khác cũng đang hơi quá."

**Nguyên nhân GDM đo:** người đi 5,5 u mỗi giây, còn chân vung `sin(time * 11)` biên 0,45 rad chỉ đủ cho khoảng 1,4 u mỗi giây, lệch gần 4 lần. Nhịp chân chạy theo đồng hồ, không theo quãng đường. Không có tăng tốc, giảm tốc, người đổi hướng tức thì. Khung đổi 5,7 sang 4,2 (36%) trong 0,4 giây.

| Phần | Yêu cầu | Số thử (PROPOSED) |
|---|---|---|
| Tốc độ trong trạm | Đi nhanh kiểu đời thường, không chạy | 3,0 u/s |
| Tốc độ ở Cảng trong giờ giao thương | Chạy lúp xúp, có dáng chạy riêng. Chạy lại sim, số khách phục vụ không giảm quá 5%, không đạt thì tăng tốc độ này chứ không đổi số khách | 4,0 u/s |
| Tăng, giảm tốc, xoay | Có đà, dừng không trượt dài. Đổi hướng thì thân xoay dần, đầu quay trước thân | Tăng tốc 0,18 giây, dừng 0,12 giây, xoay 540 độ mỗi giây |
| Bước chân | Pha bước chạy theo quãng đường thật đã đi. Chân trụ phải đứng yên trên sàn, sai không quá 0,05 u trong lúc chạm đất | Sải dài theo tốc độ, 1,8 đến 2,2 bước đôi mỗi giây ở tốc độ tối đa |
| Dáng | Gối gập khi đưa chân lên, hông nhún hai lần mỗi bước đôi, vai xoay ngược hông, tay vung lệch pha, thân ngả theo hướng tăng tốc, đuôi tóc và phụ kiện trễ theo. Bắt đầu và dừng có dáng chuyển, đứng lâu thì thở và đổi chân trụ | Hai dáng đi, chạy trộn theo tốc độ. Việt bước nặng, vai rộng. Niamh bước nhẹ, hông đánh nhiều hơn. Ingrid bước ngắn, chắc |
| Bưng thùng | Giữ nhịp theo quãng đường, bước ngắn | 85% tốc độ |
| Khung phòng nhỏ | Chênh khung ít, đổi êm, bắt đầu từ lúc bước qua cửa, tâm khung và cỡ khung đi cùng một nhịp | Cỡ 5,1 thay 4,2, 0,9 giây, vào ra êm |

- Bật Giảm chuyển động: bỏ nhún và lắc, chân vẫn bước khớp quãng đường.
- Các số nằm ở `StationMovement` trong `ThamSoDon.csv`, thêm vào `FieldRegistry.csv`. Không ghi số trong code.
- Áp cho mọi người đi bộ: người chơi, NPC, đồng đội ở Cảng. Không đổi cách bay ngoài không gian.
- Soi luôn chuyển dáng từ đi bộ sang bay ở Cửa khí.

**Tiêu chí:** test đo độ trượt chân trụ dưới 0,05 u ở ba tốc độ. Đi từ Buồng ngủ đông tới Cửa khí không quá 12 giây. Gửi GDM dải 8 khung một bước đôi của Việt và Niamh, và một video 15 giây đi qua ba phòng.
