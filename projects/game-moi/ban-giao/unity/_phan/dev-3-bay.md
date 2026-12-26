# Dev 3: lỗi đã gặp ở bản đồ, hazard, Driftlife, combat, Scrapmaw

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn |
|---|---|---|---|
| Tiếng trúng đòn kêu mãi, đạn trúng nhầm con (15% số chuyến) | Điểm rải dọc đường bay sát ranh hai khu được chia lại theo từng khu, hai đàn ra cùng mã `D<đường>-<số>:C` | Mã đàn và mã con sinh từ một bộ đếm duy nhất. Sau khi sinh map, assert không mã nào trùng, chạy trên vài trăm seed | commit 1a8bfa27 (GD-127) |
| Bộ test đạt hết mà lỗi trên vẫn lọt | Test chơi trên bản đồ đóng băng không có hình dáng, game thật nạp thêm `map-dang-a.json` | Test tự động phải nạp đúng asset bản build đang dùng | commit 9b45e9ef |
| Sinh vật húc mãi vào đá | Đuổi theo đường thẳng | Đi vòng vật cản, có phát hiện kẹt (0,5 s đổi phía, 3 s bỏ đuổi) | commit 36377097 (GD-125) |
| Đứng sau trụ lõi thì Scrapmaw đứng im 9 giây, bắn không mất gì | Boss ép thẳng vào trụ | Boss đuổi vòng tiếp tuyến quanh trụ, có phép kiểm đứng đúng chỗ đó | commit 6600341d (GD-118) |
| Mô phỏng nặng: nửa thời gian CPU cho va chạm sinh vật | 165 con dò hết 1286 vật rắn mỗi bước | Chia ô không gian cho truy vấn va chạm, con ở xa và đang trôi thì không tính | commit 83b90da4 |
| Khựng khi ra bến và khi qua cửa Cinder | Sinh map và dựng hình dồn một khung | Sinh map chuyến kế từ lúc ở trạm, chia nhiều khung (job hoặc coroutine) | commit f603a3b3 (GD-130) |
| Arc Eel chiếm 24% đàn khu Giữa thay vì 13% | Chọn marker trước rồi mới bốc loài, marker có điện chỉ nhận một loài | Bốc loài theo tỷ lệ trước, rồi mới tìm marker hợp | `map.md` 2.4 ý 6 (số 8% trong GDD là tỷ lệ cũ) |
| Dòng cuốn ép người vào vách mãi | Đích cuốn nằm sau một khối, hoặc hẻm hẹp nên không bao giờ đủ sâu để nhả | Nhả khi không nhích quá 0,2 s, và khi đã qua đường giữa hẻm | `src/map/ria.mjs`, `test/ria.test.mjs` |
| Đứng giữa đường mảnh trôi bị trúng liên tiếp | Mảnh 2 u/s chưa qua hết người vừa bị hất sau 1 s | Cho trúng lại sau ít nhất 2 s | `map.md` 3.5 |
| Bay ngược ống xì thì đứng yên | Lực đẩy 4,8 u/s bằng tốc độ tối đa | Đẩy 3,2 u/s, giữ lực đẩy nhỏ hơn tốc độ bay bậc 0 | `map.md` 3.5 |
| Đổi bộ sinh map thì chuyến hướng dẫn thiếu đồ | Chuyến đầu dùng seed cố định 47, chọn tay | Sinh khác web thì seed 47 không còn nghĩa. Chọn lại seed đầu, có phép kiểm "chơi được chuyến đầu" | `src/game/index.mjs` `SEED_DAU` |
