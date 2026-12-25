# ART-76: cảnh Cảng giờ giao thương (GD-123)

Art Lead viết 2026-12-25. Đề bài gốc, đọc hết trước: `projects/game-moi/briefs/dot40-cang-giao-thuong.md`. Phiên làm: `art-bai-vo`, từ 19:30. Người chơi gặp màn này mỗi ngày, giờ là chỗ duy nhất còn tranh cũ.

**Đích:** đặt ảnh Cảng lúc đi bộ cạnh lúc giao thương, thấy cùng một căn phòng, chỉ khác là đông vui hơn.

## Số bố cục (GDM gửi)

Nguồn: `BO_CUC` trong `projects/game-moi/greybox-web/src/trade/so-tam.mjs`, chỉ đọc. Trục u là x, v là z, đơn vị u. Không dời vật nào.

| Vật | Chỗ |
|---|---|
| Sàn | 13 x 8, tâm ở gốc. Camera cỡ khung 6,5, cùng góc với các phòng |
| Máy chế | (-4,6; 0) |
| Ba ô quầy | (-3,1; 1,1), (-3,1; 0), (-3,1; -1,1) |
| Kệ cất | (-3,1; -2,4) |
| Bình làm mát | (-5,2; 3,1) |
| Thùng rác | (-5,3; -1,7) |
| Ba dock | (2,6; 2,6), (5; 0), (2,6; -2,6). Tàu đậu ngoài mép sàn 1,6 u, vào ra trượt 5 u |
| Người bắt đầu | (-1,6; 0) |
| Phải trống | Toàn bộ sàn từ u = -2,5 tới 6. Trên mỗi tàu chừa chỗ cho thẻ đơn và thanh kiên nhẫn. HUD ở mép trên và góc phải |

Khối chặn nhỏ hơn hình 0,1 u mỗi bên, danh sách ở trường `chan` cùng file.

## Làm

1. Chụp cảnh hiện tại, phủ tọa độ lên tranh `KH07-da-sua`. Lệch bao nhiêu ghi ra, dời lớp tranh theo số trên.
2. Nền: vách, sàn, máy, quầy từ KH07 đã sửa. Kệ, bình, thùng rác, bảng đơn thiếu thì cắt từ các phòng khác trước, còn thiếu mới gọi GPT.
3. Ba cửa neo mở: nhìn ra bến và nền Cradle như bến Ember, lấy từ `canh-ben/canh-chot.png`. Ra ngoài tối dần để tàu nổi. Kín khung, không góc trống.
4. Hai tàu TA01 vàng đất, TA02 lam: vẽ lại bằng GPT, giữ dáng và màu nhận diện, hướng đậu cho từng dock. Tối đa 6 lượt cho cả việc.
5. Ánh sáng: nguồn chính trên quầy, ấm. Đèn cửa neo bật khi có tàu. Phòng sáng nhất trong ngày, sáng hơn Trung tâm đã sửa một chút.
6. Tách lớp theo cách các phòng, xuất, nhắn Tech Lead nối.

## Đạt khi

- Trong một cái nhìn thấy: máy chế, quầy, ba dock, tàu nào đang đợi.
- Người, hàng đang bưng, thẻ đơn, thanh kiên nhẫn nổi trên sàn ở ảnh xám 480 px.
- Không vật trang trí nào nằm trong vùng phải trống, chi tiết sàn chỉ phẳng.
- Test Cảng vẫn đạt.
- Gửi Art Lead: ảnh hai căn phòng cạnh nhau, và một ảnh có ba tàu cùng đậu.
