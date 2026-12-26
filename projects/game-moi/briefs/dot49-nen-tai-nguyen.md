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
