# Đợt 49: nén tài nguyên (GD-135, 2026-12-26)

Lead: "tôi thấy là cũng lên nén tài nguyên lại cho game nhẹ và mượt". Vào bản 122, sau khi 121 đóng.

Hai việc khác nhau: **nhẹ** là file tải ít hơn, vào game nhanh hơn. **Mượt** là ít điểm ảnh phải mở và giữ trong bộ nhớ. Hình đã là webp nén có mất, nên nén thêm file chỉ giúp nhẹ. Muốn mượt phải bớt điểm ảnh.

## Số đo ngày 2026-12-26 (`tools/do-nang-hinh.py`, cộng mọi hình cả game, không phải lúc chạy)

| Nhóm | File | Dung lượng | Mở ra trong bộ nhớ | Cắt mép trong suốt còn |
|---|---|---|---|---|
| Vách, vật quanh phòng (ngoai) | 196 | 11,1 MB | 685 MB | 639 MB |
| Ánh đèn (sang) | 291 | 2,2 MB | 504 MB | 369 MB |
| Sàn | 125 | 6,9 MB | 352 MB | 312 MB |
| Còn lại có trong bảng hình | 460 | 15,6 MB | 463 MB | 436 MB |
| File trùng nhau từng byte | 38 | 1,7 MB | | |

## Việc, theo thứ tự lợi nhiều nhất

1. **Ánh đèn xuất nửa cỡ và cắt mép.** Toàn vệt sáng mềm nên không cần nét. Thử thu một nửa rồi phóng lại trên 14 hình: hình nào cũng dưới 0,5% điểm ảnh lệch quá 12 mức trên 255. Bộ nhớ nhóm này từ 504 xuống khoảng 92 MB. Đổi `pxPerU`, `anchor` theo cỡ mới, mã vẽ không đổi. Hình nào có nét sắc (vượt 0,5%) thì giữ nguyên cỡ.
2. **Cắt mép trong suốt** của sàn, vách, vật.
3. **Gộp file trùng**: các cảnh hỏng và đã sửa dùng chung một file.
4. **Thư viện 3D**: `three` đang để bản đọc được, 2,26 MB. Dùng bản rút gọn chính chủ cùng phiên bản.
5. **Hình cảnh quá cỡ**: hình nào trên màn không bao giờ vẽ tới cỡ thật ở mức zoom gần nhất thì xuất lại nhỏ hơn.
6. **Xuất lại webp từ file gốc** ở chất lượng thấp hơn một nấc, không nén chồng lên file đã nén. Art duyệt mắt.

## Không làm

- Không đổi sang AVIF: file nhỏ hơn nhưng mở hình nặng hơn webp, mà khựng của game hiện nằm đúng ở lúc mở hình.
- Không giảm nét nhân vật, chữ, icon, vật nhặt và sinh vật.
- Không nén thêm giọng đọc: cả âm thanh mới 4,2 MB.

## Đích

| Thước | Bản 120 | Đích |
|---|---|---|
| Hình game giữ lúc chơi, đường bay chuẩn | Đo trước khi làm (bản 119: 241 MB ngày, 249 MB đêm) | Dưới 180 MB |
| File Demo | 67 MB | Dưới 50 MB |
| Mở trang tới Home ở 20 Mbps | Đo trước khi làm | Nhanh hơn 25% |
| Khung dài nhất, bảng ở `dot43-muot.md` | Có sẵn | Không chỗ nào chậm hơn |

Xong khi: đạt bốn đích hoặc ghi rõ vì sao không, có phép kiểm chặn hình đèn quá cỡ và file trùng khi đóng gói. Chụp so trước và sau ở sáu phòng Cinder, bến Ember, trạm (ngày và đêm), GDM không phân biệt được ở cỡ thật. Bước thu nhỏ nằm trong công cụ xuất cảnh, file gốc của Art giữ nguyên.

## Chưa bắt đầu (Tech Lead, dừng 2026-12-26)

Chưa sửa gì cho GD-135. Khi làm tiếp, theo thứ tự này:

1. Đo mốc trên bản 121 trước: `tools/do-bo-nho.mjs ngay` và `dem`, cỡ file Demo, giây tới Home ở 20 Mbps (bản đầu của splash: 5,4 giây có card, 5,3 không card).
2. Gửi Art Lead danh sách hình quá cỡ (việc 5). Art đang chờ danh sách này.
3. Bản rút gọn của `three` phải tải về từ nơi phát hành. Tải file cần Lead đồng ý trong chat, kèm tên file, nguồn và dung lượng.
4. Mã khựng Dev 5 đang sửa dở (`nong`, `dan`, `than`, `cuon`, `render`) chưa commit, còn nằm trên đĩa. Hợp nhất phần giải nén ở đây trước khi sửa thêm.

## Sửa số, 2026-12-26 15:10

- Bảng ở đầu file cộng cỡ gốc của mọi hình. Art báo game đã tự bỏ ô trống của hình đèn lúc nạp, nên bộ nhớ lúc chơi có thể giảm ít hơn nhiều so với 504 xuống 92 MB. Phải đo lúc chơi trước khi làm cả loạt: giảm dưới 15 MB thì hạ đích.
- Bỏ việc 5 và 6: 87 hình quá cỡ, xuất lại chỉ bớt khoảng 33 trên 1.155 MB.

## Kết quả việc 3, 4 và cổng đóng gói (Dev 6, 2026-12-26, commit f0179bda và f32e74dc)

| Thước | Bản 121 | Bản mới |
|---|---|---|
| File Demo | 69,2 MB | 48,2 MB, 48,4 MB khi có 16 mảnh trôi ART-82. Chưa tính bộ hình đèn mới |
| Gói Artifact | 64,0 MB, 480 file | 60,1 MB, 485 file. Có ART-82 là 501 file, trần 512 |
| Hai file three.js trong gói | 2,26 MB | 1,11 MB |
| Tới Home ở 20 Mbps, máy chủ thử không nén | 5,54 giây | 4,95 giây |
| Tới Home ở 20 Mbps, máy chủ thử có nén gzip | 3,93 giây | 4,03 giây, coi như bằng nhau |

- Chưa biết máy chủ Artifact có nén không, nên chưa tính là bản mới mở nhanh hơn. Đích nhanh hơn 25% chưa đạt ở cả hai ca.
- three không tải gì từ mạng: lúc đóng gói chỉ bỏ chú thích và khoảng trắng, bằng TypeScript có sẵn trong VS Code. `thu-vien/` giữ nguyên.
- Demo giữ hình nguyên byte trong trang thay cho base64. Hình trùng chỉ gói một lần, cây thư mục nguồn không đổi.
- Cổng trong `artifact/soat-hinh.mjs`: file trùng thì dừng. Hình đèn quá 54 px một u hoặc 1.000.000 điểm thì dừng, trừ món trong `tools/canh/den-giu-co.json` được giữ 108 px. Còn bộ hình cũ thì theo mức cũ. Phép kiểm: `test/gom.test.mjs`.
- Còn chậm trước Home: mã 2,7 MB và tám hình nhân vật 1,35 MB, trong khi Home chỉ chờ một bộ. Chỗ sửa ở `src/main.mjs` và `src/nhan-vat`, chưa ai nhận.

## ART-81 tạm gác, 2026-12-26 15:50

Hình ánh đèn nửa cỡ và cắt mép đã xuất đủ bộ, phần nhìn GDM duyệt, nhưng không đưa vào 122. Lúc chơi chỉ giảm 10 trên 263 MB ở đỉnh, vì game đã tự bỏ ô trống lúc nạp.

Đo bằng `tools/do-bo-nho.mjs`, ban ngày, MB, bản cũ và bản mới:

| Chặng | Hình cao nhất | Hình cuối chặng | Card cao nhất |
|---|---|---|---|
| Trong trạm | 95 và 84 | 86 và 75 | 607 và 540 |
| Ra bến | 163 và 159 | 163 và 143 | 546 và 523 |
| Khu Gần | 239 và 220 | 73 và 63 | 654 và 674 |
| Khu Giữa | 225 và 212 | 213 và 200 | 785 và 718 |
| Khu Xa | 263 và 253 | 206 và 196 | 746 và 761 |
| Trong Cinder | 182 và 196 | 177 và 156 | 601 và 697 |
| Bay về | 206 và 214 | 201 và 214 | 541 và 632 |
| Về trạm | 202 và 198 | 70 và 61 | 685 và 582 |
| Đỉnh cả chuyến | 263 và 253 | | 785 và 761 |

- **Chỉ có một cặp, ban ngày.** Chưa biết độ dao động, không có số ban đêm. Dừng đo giữa chừng để nhường máy.
- **Đỉnh trong Cinder tăng 14 MB và lúc bay về tăng 8 MB, chưa rõ vì sao.** Cuối chặng Cinder thì lại giảm 21 MB. Có thể chỉ là dao động.
- Dung lượng tải giảm khoảng 5% ở bốn cảnh đã tính.

**Mở lại khi:** máy yếu báo thiếu bộ nhớ hình, hoặc đích 180 MB thành bắt buộc. Lúc đó đo thêm ít nhất một cặp ngày và hai cặp đêm, và tìm ra vì sao Cinder tăng, rồi mới thay.

**Cách làm lại**, đứng ở `projects/game-moi`:

| Bước | Lệnh |
|---|---|
| Xuất cả bộ, khoảng 10 phút | `node tools/canh/xuat.mjs --den-nua-co --cat-mep --ra thu/bo-122 <mọi mã cảnh trừ CINDER-NGOAI>` |
| Đối chiếu với bản trong game | `python -X utf8 -B tools/canh/doi_chieu.py thu/bo-122` |
| Thay vào game, một lượt cả bộ | `node tools/canh/thay-bo.mjs thu/bo-122` |

Bộ đã xuất nằm ở `projects/game-moi/thu/bo-122/` trên laptop, ngoài repo. File cảnh có sửa sau hôm nay thì phải xuất lại. Không thay lẻ từng cảnh: một hình đèn nửa cỡ lọt vào là cổng đóng gói báo lỗi các hình còn lại. CINDER-NGOAI không có file gốc `.pcraft` trên máy, giữ bản đang có.

## Dừng sau bản 122 (Tech Lead, 2026-12-26)

Gói Artifact có 501 file, trần 512, nên chỉ còn chỗ cho 11 file rời. Thêm nhiều hình thì gộp vào gói cảnh.

| Thước | Bản 121 | Bản 122 |
|---|---|---|
| Hình game giữ cao nhất lúc bay, ngày và đêm | 266 và 248 MB | 284 và 280 MB |
| Card cao nhất lúc bay, ngày và đêm | 807 và 788 MB | 819 và 872 MB |
| File Demo | 69 MB | 48 MB |

Bộ nhớ hình tăng vì phần giảm khựng mở sẵn nhiều hình hơn. Đích 180 MB chưa đạt. Trần 300 MB chỉ còn dư 16 MB: thêm hình lớn ở Ember thì đo lại `tools/do-bo-nho.mjs` trước.

Bẫy: `tools/am-thanh/edge.mjs` chọn cổng `9900 + pid % 90`. Hai script trùng số dư thì nối nhầm Edge của nhau rồi tắt mất. Nhiều phiên đo cùng lúc thì nên sửa thành cổng trống trước.
