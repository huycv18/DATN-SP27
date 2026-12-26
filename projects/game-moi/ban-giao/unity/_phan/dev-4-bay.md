# Bẫy đã gặp: trạm, Xưởng, kho, cảng, truyện, UI (Dev 4)

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Người vừa ra khỏi buồng không hiện khi cảnh thoại của họ đang mở | Mờ dần tính theo đồng hồ game, mà thoại làm game đứng | Hiệu ứng trình diễn trong lúc tạm dừng dùng thời gian thật (`unscaledTime`) | b0d59d5c |
| Vùng chặn quanh Ingrid bịt lối hẹp tới giường, quanh Linh cắt rời cả một mảng sàn | Đặt vùng chặn theo ảnh, không dò lại đường đi | Sau mỗi lần thêm vật chặn, chạy phép "từ cửa tới mọi điểm E vẫn đi được" | 70052ec4 |
| Chân dung bị cắt thành đường thẳng giữa màn | Hình chạm mép canvas, đáy chân dung lộ trên khung chữ | Đáy chân dung luôn nằm dưới mép trên khung chữ | 70052ec4 |
| Đi chéo dọc vách thì khựng, kẹt | Sàn chia ô nên mép chéo là bậc thang | Dùng collider có mép thẳng, trượt theo pháp tuyến. Thử cả lúc đi chậm | 9db03543, `test/tram-di.test.mjs` |
| Bấm Ngủ hai lần liền thì nhảy hai ngày. Ghi lưu lỗi vẫn báo "Đã lưu" | Nút còn bấm được trong lúc chuyển cảnh, thông báo không đọc kết quả ghi | Khóa thao tác tới khi chuyển xong. Chỉ báo đã lưu khi ghi thành công | c79aa5a0 (GD-134) |
| Đang đi bấm Space hay Enter thì màn vừa đóng mở lại | Nút trên HUD còn giữ focus | Bấm nút HUD xong thì bỏ focus | 63ded252, `src/tram/hud.mjs` |
| Phím E giữ từ màn menu thành thao tác đầu tiên trong cảng | Vào cảnh mới khi phím còn đang giữ | Đợi nhả phím rồi mới nhận lần bấm đầu | `src/trade/index.mjs` (`useLatch`) |
| Giữ E để nén, làm mát không chạy | Khung đầu báo "bấm", khung sau mới báo "giữ", lần bấm khóa mất lần giữ | Việc giữ không phản ứng với sự kiện bấm | `src/trade/index.mjs` (`phaiGiu`), test "bấm E rồi giữ..." |
| Nạp map chuyến mới làm chuyến cũ còn dở bị tính là kết thúc hai lần | Sự kiện kết thúc chuyến phát ra trong lúc dọn map | Đánh dấu "đang xuất phát", bỏ qua sự kiện kết thúc trong lúc đó | `test/tram.test.mjs`: "chuyến cũ bị đóng lúc nạp map không tính vào chuyến mới" |
| Bình Oxy chưa dùng mất khi về | Bình nằm ở người, không nằm trong Cargo nên kết toán bỏ sót | Kết toán cộng cả đồ đang trên người | `src/game/index.mjs` (`ketThuc`) |
| Chữ 125% làm dòng báo đè lên khung ở Kho, Shop, Xưởng, Sổ tay, Báo cáo | Bề rộng cố định | Thử mọi màn ở 125% | bf1bfd8e |
| Thẻ đơn ở Dock 2 nằm dưới ô Tally | Thẻ trong cảnh và ô HUD đặt riêng, không biết nhau | Phép kiểm thẻ không đè HUD khi cả ba dock có đơn | c27e55ac, `test/cang.test.mjs` |
| Khựng khi ra bến và qua cửa | Dựng map lúc bấm | Dựng map chuyến kế từ lúc ở trạm, chia việc nặng theo khung | f603a3b3 |
| Canvas bản đồ giữ khoảng 14 MB sau khi đóng | Không giải phóng khi đóng | Trả texture bản đồ khi đóng và khi bay chế độ thường | 51292f92, d0d828e6 (GD-135) |

## Đang còn sai trong web ở HEAD, Unity đừng chép

| Chỗ | Sai gì | Nên làm |
|---|---|---|
| `UpgradeLevel.csv`, hàng `UPG-THR-1`, cột `Effect` | Ghi "6 lên 6.5 u/s", số chạy là 4,8 lên 5,2. Người chơi đọc câu này ở Xưởng | Sửa chữ theo `ThamSoDon.csv` (người giữ config) |
| `strings/strings.tsv` | Thiếu `VO_ING_04`, `VO_TIK_C18_0` tới `VO_TIK_C18_3`. Câu đang nằm trong `src/data/thoai.mjs` và `cot-truyen.md` | Thêm vào bảng chữ trước khi chuyển Localization |
| `src/tools/tram.mjs`, `phongMucTieu` | Giá van viết cứng 2000, không đọc `ShopEntry.csv` | Đọc giá từ bảng |
| Nâng cấp ở Xưởng | Tự tinh chế phần thiếu, không cho xem trước (T23) | Hiện chuỗi chế rồi mới xác nhận |
