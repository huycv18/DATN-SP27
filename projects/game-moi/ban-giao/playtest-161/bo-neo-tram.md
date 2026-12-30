# GD-212 bỏ neo: phần trạm và cảng (gd-quan)

Chủ: gd-quan. Trạng thái: Lead duyệt 2026-12-31. Nguồn: `briefs/dot88-phim-mo-dau-va-bo-neo.md`. `{ten_khoang}` là "Khoang hãm xoay".

Hướng: trạm bị xoay vì vòi hãm hỏng (vòi phụt khí), sửa xong thì đứng yên và tàu cập được. Chỗ tàu đỗ gọi "cửa cập", ưu tiên chữ "dock" như cũ.

Luật, số, id, thứ tự sửa, vật liệu, bản lưu không đổi. "Đổi" chỉ là chữ.

## gdd/00-khung-game.md

| Dòng | Đang ghi | Đổi thành |
|---|---|---|
| 22 | cho tới khi trạm đủ sức rời neo | cho tới khi trạm đủ sức lên đường |
| 23 | hành tinh có sự sống thật và rời neo | hành tinh có sự sống thật và lên đường |
| 53 (B7) | Station Ember đang trôi vì hỏng | Station Ember đang xoay tít và trôi vì vòi hãm hỏng |
| 55 (B9) | Ember rời neo lên đường | Ember lên đường |
| 119 (K10, LOCKED) | Ember neo cố định suốt game. Việc sửa đầu tiên là hãm trôi và neo. Sửa xong động cơ chính ở chương 5 thì rời neo và game kết | Lấy câu K10 ở `bo-neo.md` (gd-story): Ember đứng yên một chỗ suốt game: việc sửa đầu tiên là vòi hãm cho trạm hết xoay, sửa xong động cơ chính ở chương 5 thì rời bãi vỡ và game kết |
| 159 | Neo trạm, sửa cảng | Hãm xoay trạm, sửa cảng |
| 163 (tên chương 5) | Rời neo / Sửa xong động cơ, rời neo | Lên đường / Sửa xong động cơ, lên đường |
| 253 | Dock, cửa neo | Dock, cửa cập |
| 277 | Khoang neo | {ten_khoang} |
| 282 | 3 điểm neo (Scrapmaw) | Giữ, chuyện khác |

## gdd/he-thong/tram-va-cang.md

| Dòng | Đang ghi | Đổi thành |
|---|---|---|
| 20, 27, 69, 193 | khoang neo | {ten_khoang} |
| 50 | KH04, Khoang neo, "Hãm trôi và neo Ember, việc sửa đầu tiên" | KH04, {ten_khoang}, "Sửa vòi hãm, cho Ember hết xoay, việc sửa đầu tiên" |
| 59 (KH13) | Tiến độ rời neo | Tiến độ lên đường |
| 120 (T4) | Ember neo cố định... sau khi sửa khoang neo. Trước đó nền ngoài cửa sổ trôi chậm | Ember đứng yên... sau khi sửa {ten_khoang}. Trước đó nền ngoài cửa sổ xoay chậm |
| 130 (sơ đồ) | KH04 Khoang neo | KH04 {ten_khoang} |
| 206 (sơ đồ) | Sửa KH04: Ember neo lại | Sửa KH04: Ember hết xoay |
| 275 (T35) | Ember rời neo và game kết | Ember lên đường và game kết |
| 386, 540, 541, 639, 649, 700, 1113 | khóa neo (kẹt) | khóa cập (kẹt) |
| 401 | Khóa neo đỏ | Khóa cập đỏ |
| 535 (tiêu đề B9.4) | mở lại khóa neo | mở lại khóa cập |
| 396 | kẹp neo đóng | kẹp cập đóng |
| 1148 | Kẹp neo mở, đóng, kẹt | Kẹp cập mở, đóng, kẹt |
| 1212 | Sửa xong neo | Sửa xong {ten_khoang} |

Giữ nguyên: bảng lịch sử cuối file (dòng 1290 đến 1311, có "cửa neo") vì ghi việc đã xảy ra. Khi sửa thì thêm một hàng GD-212.

Tổng: 9 dòng ở khung (không tính 282), 23 dòng ở tram-va-cang.

## Chỗ chạm luật

| Chỗ | Vấn đề | Đề xuất |
|---|---|---|
| K10 (LOCKED), T4 (LOCKED K10) | Sửa câu chữ của luật LOCKED. Nội dung luật (đứng yên từ KH04 tới hết game) không đổi | Lead duyệt câu K10 mới |
| T4: nền cửa sổ trước KH04 | "Trôi" thành "xoay" là đổi hình (art, code nền), không đổi luật | Nền cửa sổ xoay chậm |
| Bay ngoài trước KH04 | Người chơi vẫn đi nhặt vật liệu khi trạm còn xoay. Nếu quay cả map ngoài thì chạm map, camera, cửa khí | Xoay chỉ là hình ở phim và cửa sổ, map ngoài không quay |
| KH04 và KH13 | "Vòi hãm" dễ bị hiểu là động cơ chính | {ten_khoang} và chữ nhiệm vụ không dùng từ "động cơ" |

Tàu chỉ cập sau KH04 (G1) đã khớp sẵn với truyện: trạm còn xoay thì không tàu nào cập được.

## Ngoài hai file này (chưa rà kỹ)

`config/DecisionRegister.csv` D-TRADE-22 ("cửa neo"), mô tả đèn trong `config/chuong-1/LightSource.csv` dòng 161 đến 163, `codex/*.tsv`, các TSV trong `gdd/sheet/`. Cốt truyện và chữ trong game thuộc gd-story.
