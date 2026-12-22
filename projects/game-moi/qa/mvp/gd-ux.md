# GD-083: hàng 102 tới 117 (UX, HUD, FTUE)

Vai: gd-ux. Ngày 2026-12-23. Đường dẫn tính từ `projects/game-moi/`.

Kết luận: 16 hàng, 2 THIẾT KẾ ĐẠT, 10 CHỜ BUILD, 4 THIẾU (103, 108, 109, 110). Ba hàng 108, 109, 110 là chữ trong TSV cũ hơn GDD. Hàng 103 là GDD thiếu phím.

## Lệnh đã chạy (sau khi sửa GDD)

`ELECTRON_RUN_AS_NODE=1 Code.exe ux/kiem-ux.mjs --xuat`, thoát 0:

| Kiểm | Kết quả |
|---|---|
| Màn | 30 |
| Phần tử HUD, HCH, HTR | 18, 12, 4 |
| Bước FTUE | 37 |
| Strings | 306 |
| Luật K, C có tín hiệu | 37 |
| Lỗi | 0 |

## Bảng chấm

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 102 | Cổng máy UX | THIẾT KẾ ĐẠT | Lệnh trên, 0 lỗi. Kiểm chuỗi in nháy ở mục 3b của `ux/kiem-ux.mjs` | Script chỉ bắt buộc K1 đến K24, chưa bắt buộc K25 đến K27 (đã có hàng trong bảng 2.12) |
| 103 | Đường ra mỗi màn | THIẾU | `gdd/he-thong/ux-ui.md:53` đòi mọi hành động có phím và nút gamepad. HTR-01 có nút trả lời và Hủy (`ux-ui.md:295`), trạng thái Chờ nhóm có nút Xem bản đồ chuyến (bảng 2.5 UI-10), bảng phím Trong trạm không gán phím nào cho hai việc này | Đề xuất 1. Phần còn lại chờ build |
| 104 | Cảnh báo hai kênh | CHỜ BUILD | Cột "Tín hiệu không dựa vào màu" ở bảng 2.6, 2.7, luật 5 và 13 mục 2.1 | Dev cần HUD có đủ cảnh báo (Oxy, đòn, mạng, kiên nhẫn) và bộ lọc mù màu 4 nhóm |
| 105 | Chữ và tương phản | CHỜ BUILD | Luật 2 và 4 mục 2.1, bảng tham số mục 3 | Dev cần ảnh build ở 1280x720. Repo chưa có script đo tương phản mà tiêu chí nhắc ("script của art"), cần art hoặc gd-tech viết |
| 106 | HUD ở cỡ 200% | CHỜ BUILD | Cột trái tối đa 400 px (mục 3 và 5), thứ tự ẩn khi tràn ở mục 4 | Dev cần đổi được cỡ chữ 200% trên HUD thật để chụp HUD-01 đến HUD-05 |
| 107 | Đổi phím | CHỜ BUILD | Luật 1 mục 2.9 (Esc và Start cố định), `gdd/he-thong/nguoi-choi.md` mục 2.7 khớp | Dev cần UI-52 và lưu phím theo hồ sơ máy |
| 108 | Esc và Start | THIẾU | `ux-ui.md:64`: chỉ UI-34 (Ngạt) thì Esc không làm gì, ở HUD bay không có màn con thì Esc mở UI-50. TSV ghi ngược thành "Ở HUD bay ... Esc không làm gì". Nguồn sinh `qa/mvp-criteria-checklist.md:135` ghi đúng "UI-34" | Đề xuất 2 |
| 109 | Gợi ý không chặn | THIẾU | `ux-ui.md:52` cho 5 bước khi Oxy dưới 25% (T09, T15, T20, T34, T36), TSV ghi 3 | Đề xuất 3 |
| 110 | FTUE kích được | THIẾU | Bảng 2.10 và `kiem-ux.mjs` có 37 bước (T01 đến T37), `gdd/sheet/Tutorials.tsv` 37 hàng, TSV tiêu chí ghi 36 | Đề xuất 4. Khi có build, bot cần 2 máy khách để kích T33 đến T35 |
| 111 | Âm lượng và chú thích âm | CHỜ BUILD | `ux-ui.md:65`, strings `set.vol_*`, `set.captions`, mới thêm `cap.*` | Dev cần UI-51 và 4 kênh âm tách |
| 112 | Thoát giữa chuyến (UX) | CHỜ BUILD | `ux-ui.md:66`, UI-54, hàng UI-44 bảng 2.5 (Thử lại, Về menu chính), strings `confirm.leave_*` | Dev cần thoát được giữa chuyến và giả lập lưu lỗi. Ảnh UI-54 thiếu dòng "vẫn tính 1 chuyến" |
| 113 | Giờ giao thương không có chữ Thua | THIẾT KẾ ĐẠT | Tìm "thua", "thất bại" trong `strings/strings.tsv`: 0 dòng. Tìm trong câu trích ở `cot-truyen.md`, `tram-va-cang.md`, `ho-so-nhan-vat.md`, `GAME STORY.tsv`: 0 dòng | Kiểm lại trên bảng chuỗi của build |
| 114 | Co-op 2 người (UX) | CHỜ BUILD | `gdd/he-thong/ky-thuat.md:85` gửi Oxy 5 lần mỗi giây (0,2 giây, chưa tính mạng), luật 8 và 26 mục 2.1 | Dev cần 2 máy, đo trễ khung đồng đội |
| 115 | Đồng hồ xác nhận chung | CHỜ BUILD | `ux-ui.md:70` và HTR-01 (`ux-ui.md:295`): đủ 4 việc, 30 giây | Dev cần HTR-01 chạy với 2 máy. Phím trả lời xem hàng 103 |
| 116 | Đọc HUD Oxy | CHỜ BUILD | HUD-01, HUD-02 bảng 2.6, mục tiêu 3 trên 5 ở mục 8 | Playtest với build có vạch đủ về |
| 117 | Ghim món trước lần ngạt đầu (UX) | CHỜ BUILD | T11 bảng 2.10, sự kiện `ux_pin_changed` phân biệt tự động và người chơi (mục 6) | Playtest. Chỉ đếm lần ghim do người chơi vì game tự ghim món hiếm nhất |

## Đề xuất (chưa sửa, chờ GDM)

| # | Đụng | Đề xuất |
|---|---|---|
| 1 | Bảng phím Trong trạm (`ux-ui.md` mục 2.9) | Trả lời hoặc Hủy HTR-01: R hoặc gamepad X. Xem bản đồ chuyến khi Chờ nhóm: M hoặc LB (cùng nghĩa như ngoài không gian). Ảnh UI-10 đang ghi "Đồng ý: E", E trùng phím Tương tác nên không nên dùng |
| 2 | TSV hàng 108 | "Ở HUD bay không có màn con thì Esc không làm gì" đổi thành "Ở UI-34 (Ngạt) Esc không làm gì" |
| 3 | TSV hàng 109 | "Dưới 25% chỉ cho phép gợi ý của 5 bước: T09, T15, T20, T34, T36" |
| 4 | TSV hàng 110 | "mỗi bước tutorial (37 bước)". `qa/mvp-criteria-checklist.md:137` còn ghi T01 đến T35, sửa cùng |

## Đã sửa trong đợt này

| File | Sửa |
|---|---|
| `gdd/he-thong/ux-ui.md` | Bảng 2.12 thêm K25, K26, K27. Bảng 2.13 thêm `cap.oxy_low`, `cap.dock`, `cap.big_attack` (luật 22 đòi chú thích mà chưa có chuỗi). T29 bỏ `[GIẢ ĐỊNH]` vì `map.md:208` đã đặt nhật ký ở khe M4, lấy lần 1. Số key 303 thành 306, thêm dòng lịch sử |
| `strings/strings.tsv` | Xuất lại từ bảng 2.13. Bản cũ còn `lbl.being_shared`, `tut.t34` "chia Oxy" và thiếu 3 chuỗi Sơ cứu (luật trước đợt 12) |

## Ảnh trong `ux/wireframe-png` còn cũ (chỉ liệt kê, không vẽ lại)

Đã xem đủ 27 ảnh. UI-36 không có ảnh riêng, dùng chung khuôn UI-35.

| Ảnh | Cũ ở đâu | Loại |
|---|---|---|
| UI-10 | Mặt bằng phẳng nhìn thẳng, chưa phải isometric. Bản đã duyệt là `ux/de-xuat-topdown/UI-10.svg` | Camera |
| UI-30 | Mũi tên Ember ở giữa mép trái (mới: góc dưới trái), không có vòng tầm bay | Camera |
| UI-44 | Ghi chú nền "Cảnh trạm ban đêm (mặt cắt)" | Camera |
| UI-34 | Không có dòng đồng đội sơ cứu (giữ F 3 giây) | Cứu người |
| UI-52 | Bảng phím không có hàng Sơ cứu (F giữ 3 giây), chỉ có Kích Recall và Chia Oxy | Cứu người |

Lỗi thời khác thấy kèm (ngoài hai loại được hỏi):

| Ảnh | Cũ ở đâu |
|---|---|
| UI-02 | "Từ 2 người thì vào Sảnh chờ bạn", sảnh đã bỏ |
| UI-14, UI-40, UI-43 | "Ca còn", "Mở ca", "Bỏ ca", "Kết ca", tên cũ của giờ giao thương |
| UI-30, UI-33 | "Dải Gần", tên mới là Vành đai ngoài |
| UI-54 | Thiếu "vẫn tính 1 chuyến" (luật 23) |

Tab WIREFRAME đang trỏ tới các ảnh này theo commit `24cae39`.
