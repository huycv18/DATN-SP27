# ART-15 - Cảnh thử style mới (the-novent)

Phiên `art-canh-mau`, 2026-12-23. **Bản nháp, chờ `art-critic`, Nguyễn Anh Thơ và Lead duyệt.** Vẽ bằng vector và khối 3D nhỏ dựng trên máy, không dùng AI sinh ảnh, không gửi gì ra ngoài.

**Kết luận:** style mới đọc được ở 1280x720, cả khi chuyển xám và che ký hiệu. Đề xuất phác 1 và màu slot từ 30%.

## File

| File | Là gì |
|---|---|
| `hai-nhan-vat.png` | Việt và Niamh: 432, 108, 72 px, bản có nét, xám, che ký hiệu, slot 3%, bóng dáng |
| `phac-3-bo-cuc.png`, `phac-1.png` đến `phac-3.png` | 3 phác đen trắng khác bố cục, kèm màu thử cỡ nhỏ |
| `canh-mau-nhap-1920.png`, `-1280.png` | Cảnh màu nháp theo phác 1 |
| `canh-xam-1920.png`, `-1280.png` | Bản xám |
| `canh-slot3-1920.png`, `-1280.png` | Cùng cảnh, màu slot khoảng 3% |
| `so-sanh-slot-30-va-3.png` | Hai mức slot đặt cạnh nhau, để trình câu 1 |
| `nguon/sprite-*.png` | Sprite gốc nền trong, 1728 px mỗi u (4 lần cỡ 432) |
| `nguon/*.js`, `*.html` | Nguồn. Xuất lại cảnh: chạy `tools/xuat-anh.ps1` trên `nguon/canh.html`. Đổi phác: sửa `LAY.A` thành `LAY.B` hoặc `LAY.C` |

## Ba phác

| Phác | Bố cục | Được | Mất |
|---|---|---|---|
| 1 (đề xuất) | Hẻm chéo: xác tàu trên trái, đá trên phải, băng dưới phải, người ở giữa | Khoảng trống quanh người rộng nhất, thấy đủ 5 lớp | Ít kịch tính nhất |
| 2 | Người ở trong lòng xác tàu | Tương phản người và nền mạnh, có câu chuyện | Thùng hàng và sườn tàu chen sát người, dễ rối khi chơi |
| 3 | Đá lớn dưới trái, nhìn xuống thân tàu mẹ | Cảm giác vực sâu rõ nhất | Người lệch tâm, hai người không cùng hướng |

## Số đo

Tương phản trong cảnh tính với dải nền rộng 8 px sát mép người.

| Đo | Việt 30% | Niamh 30% | Việt 3% | Niamh 3% |
|---|---|---|---|---|
| Màu slot trên bộ đồ, không tính kính và dụng cụ | 36,9% | 35,5% | 3,2% | 4,0% |
| Tương phản trung vị với nền trong cảnh | 5,2:1 | 3,8:1 | 8,1:1 | 8,9:1 |
| Điểm ảnh dưới 3:1 | 29,4% | 28,9% | 22,1% | 19,2% |
| Độ sáng L* của người, nền | 61,2 và 13,6 | 50,6 và 11,5 | 75,5 và 13,6 | 76,7 và 11,5 |
| Cao từ đỉnh mũ tới đáy ủng | 108 px | 106 px | 108 px | 106 px |

Bản 3% sáng hơn trên nền tối. Bản 30% đổi một phần độ sáng lấy khả năng nhận ra ai bằng màu. Ở bản 3%, 72 px, vạch màu gần như mất, chỉ còn bóng dáng và mặt để phân biệt.

| Lớp | L* trung vị | L* sáng nhất | Phủ khung hình |
|---|---|---|---|
| L0 | 9,3 | 13,0 | 1,3% (trần 15%) |
| L1 xác tàu, đá, băng | 27,1, 36,0, 66,3 | 80,7, 55,8, 87,6 | 12,3%, 3,4%, 2,4% |
| L2 | 27,1 | 31,3 | 3,9% |
| L3 | 18,7 | 28,4 | 6,5% |
| L4 | 11,9 | 18,5 | 43,1% |

Điểm sáng nhất của mọi lớp sâu đều dưới điểm sáng nhất của từng vật L1. Trung vị xác tàu bằng L2 vì lòng tàu nằm trong bóng.

| Cả cảnh | Đo | Mức ở style guide |
|---|---|---|
| Vùng tối (L* dưới 20) | 76,9% | Khoảng 61%, cách đo có thể khác |
| Màu rực (bão hòa trên 0,7, sáng trên 0,6) | 1,56%, riêng màu ấm và slot 0,11% | Dưới 2% |

## Khác style guide hoặc GDD

| Chỗ | Đang vẽ | Lý do |
|---|---|---|
| Đai Toolbelt | Ngang hông, 4 ô | `style-nhan-vat.md` mục 4 không ghi hướng. GDD ghi chéo ngực cho Việt, sẽ phá luật mảng ngang |
| Tỉ lệ đầu | Khoảng 5,3 đầu, ước theo độ dài từng đoạn thân vì người đang gập gối | Mốc 5,5. Mũ ngoài làm đầu trông to hơn |
| Nét ở bản có nét | Khoảng 2,4 px ở cỡ 432 px, dày hơn mục 1 luật 6 | Nét đúng luật gần như không thấy ở cỡ này |
| Bóng đổ chồng lên vùng đã tối | Thành tông thứ 3, vài chỗ nhỏ thành tông thứ 4 | Dùng bóng đổ nhân màu |
| Vòng màu slot dưới người, viền 2 px | Không vẽ | Do engine vẽ |
| Plasma Tether, tia, vòng bắt | Tạm vẽ | Hình chốt theo ART-01. Hiệu ứng tia chưa có brief |

## Còn yếu

1. Góc nhìn hai người còn nghiêng về nhìn ngang, chưa đủ cảm giác nhìn từ trên 45 độ như đá và xác tàu.
2. Mũ, găng Niamh và đế ủng là phần chìm nền nhất. Màu bóng hồng tím `#9C2078` chỉ đạt 2,5:1.
3. ◇ trên ngực Niamh bị vòng cổ và hộp ngực ép, ở 108 px gần như mất. ◇ trên bình vẫn thấy.
4. Driftmoth 54 px đọc là bướm, nhưng thân đá phiến chìm vào nền, chỉ còn cánh.
5. Bóng của Niamh rơi ra ngoài tấm sàn nên chỉ Việt có bóng.
6. Mới có một dáng, một hướng nhìn mỗi người.

## Chưa làm

- Chân dung Niamh: chuyển sang ART-19 theo Art Leader. Câu 2 trình Lead cần ảnh từ đó.
- Chưa chạy `asset_gate.py`, máy không có Python. Chưa giả lập mù màu trên ảnh cảnh.
