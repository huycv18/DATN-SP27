# The Novent: cấu trúc lớp của map ngoài không gian

> Bản đọc nhanh ngày 22/12. Từ 23/12 luật và số hiện hành nằm ở [do-sau-thi-giac.md](gdd/he-thong/do-sau-thi-giac.md). Khi lệch thì theo file đó.

Bản tổng hợp để đọc nhanh, soạn ngày 2026-12-22. Lead chốt hệ thống lớp ngày 2026-12-20. Luật gốc nằm ở các file trong mục 9, khi lệch thì theo file gốc. Mọi số là số tạm, đo lại khi có build Unity.

**Tóm tắt:** Map có 5 lớp, đánh số 0 tới 4, cộng nền trời. Chỉ lớp 1 có luật chơi. Lớp 0 nằm trên, lớp 2 tới 4 nằm dưới, đều chỉ là hình. Hệ thống này áp cho ngoài không gian, trạm và cảng không có lớp sâu.

## 1. Các lớp

| Lớp | Độ cao (u) | Nội dung | Parallax | Sương | Sáng tối đa | Mật độ một màn |
|---|---|---|---|---|---|---|
| 0 Tiền cảnh | +2,5 tới +4 | Dầm, cáp, đá nhỏ 0,5 tới 1,5 u, bóng sinh vật lướt qua mép | 1,25 | 0% | 35% | 0 tới 2 mảnh |
| **1 Lớp chơi** | 0 | Người chơi, Driftlife, vật nhặt, vật kéo, hazard, Xác lớn, Recall Beacon, cửa khí, thiên thạch 1 tới 4 u | 1,0 | 0% | 100% | Theo `map.md` |
| 2 Xác gần | -1,5 tới -2,5 | Tấm vỏ, sàn tàu, dầm, đèn hỏng, mảng thiên thạch 1 tới 3 u, bầy nhỏ dạng bóng | 0,85 | 15% | 60% | 25 tới 40% |
| 3 Xác xa | -4 tới -5 | Khoang vỡ, khung sườn, thiên thạch 3 tới 8 u, bầy cá đuối hoặc lươn dạng bóng | 0,65 | 45% | 40% | 20 tới 35% |
| 4 Vực | -8 tới -12 | Thân tàu mẹ. Sau MVP thêm thiên thạch 10 tới 25 u và sinh vật khổng lồ | 0,4 | 75% | 25% | 1 tới 2 khối |
| Nền trời | vô cực | Tinh vân, sao, vành tàu mẹ ở chân trời | 0,05 | | | |

Camera orthographic nên vật ở mọi lớp cùng cỡ trên màn. Chiều sâu đến từ 4 thứ: bóng theo khoảng cách, sương, parallax và độ sáng giảm dần.

## 2. Luật chơi theo lớp

- Người chơi bay 8 hướng trên lớp 1, không lặn xuống lớp 2 tới 4.
- Lớp 0, 2, 3, 4 không va chạm, không có điểm sinh, không có vật nhặt, không có Driftlife đánh được, không chặn đạn, la bàn hay ping.
- Chỉ lớp 1 có viền sáng vật nhặt, màu báo đòn và màu slot. Người chơi không phải đoán thứ gì tương tác được.
- Thiên thạch ở lớp 1 có hai dạng: vật cản 1 tới 4 u, hoặc mỏ khoáng SLV-102 khai thác bằng Dụng cụ khai thác TOL-102.

## 3. Lớp 0 che thật

| Thứ bị che | Xử lý |
|---|---|
| Người chơi, đồng đội | Hiện viền nét đứt màu slot xuyên qua lớp 0 |
| Kẻ địch | Không hiện viền, là rủi ro có chủ ý |
| Kẻ địch đang vào Báo trước | Hiện dấu nguồn đòn: vòng nét đứt quanh hitbox, tắt khi hết pha Đánh |
| Vùng báo đòn, chỉ báo mép, vật nhặt đang ghim | Luôn vẽ đè lên lớp 0 |

Lớp 0 luôn trôi qua, không đứng yên một chỗ, che tối đa 15% màn cùng lúc.

## 4. Bóng theo khoảng cách

Mỗi vật ở lớp 1 đổ bóng thẳng xuống mặt đầu tiên gặp trong 5 u: lớp 2, hoặc lớp 3 nếu bên dưới không có lớp 2. Gọi d là khoảng cách tới mặt đó.

| Thông số | Công thức | d = 2 (lớp 2) | d = 4,5 (lớp 3) | d > 5 |
|---|---|---|---|---|
| Cỡ so với bề rộng vật | max(0,4, 1 - d/8) | 75% | 44% | Không bóng |
| Độ đậm | max(0,12, 0,6 x (1 - d/6)) | 40% | 15% | |
| Độ nhòe | 1,5 px mỗi u | 3 px | 7 px | |

Người chơi có thêm vòng màu slot bán kính 0,4 u ở tầm bay và vạch đứt nối xuống bóng. Dưới là vực thì chỉ còn vòng màu và một dấu mờ hướng xuống.

## 5. Chống rối mắt

| Trần | Lớp 0 | Lớp 1 | Lớp 2 | Lớp 3 | Lớp 4 |
|---|---|---|---|---|---|
| Độ nhòe (px ở 1080p) | 3 | 0 | 1,5 | 3 | 6 |
| Độ bão hòa so với lớp 1 | 30% | 100% | 55% | 35% | 20% |
| Nét viền | Không | 2 px | Không | Không | Không |
| Tốc độ trôi tối đa (u/s) | tùy | theo luật | 0,3 | 0,2 | 0,1 |

- Cổng đo trên ảnh: lớp 2 tới 4 có mật độ cạnh tối đa 20% và tương phản cục bộ tối đa 22% so với lớp 1.
- Sinh vật cảnh là sprite Driftlife tô bóng đen, làm nhòe. Không màu xanh ngọc, không viền, không mắt sáng, không đánh hay bắt được.
- Sinh vật cảnh ở lớp 0 xuất hiện tối đa 1 lần mỗi 20 giây, chỉ lướt qua mép.

## 6. Theo dải map

| | Vành đai ngoài | Vành đai trong | Vùng trung tâm |
|---|---|---|---|
| Phạm vi | MVP | Sau MVP | Sau MVP |
| Lưới mảnh 40 x 24 u (cột x hàng) | 4 x 3 | 6 x 3 | 8 x 3 |
| Lớp 2 phủ | 25%, Ember Mooring 40% | 40% | 30% |
| Lớp 3 phủ | 20% | 35% | 30% |
| Lớp 4 | Vành tàu mẹ | Khoang tàu lớn | Lõi tàu mẹ phát sáng |
| Xác tàu : thiên thạch | 60 : 40 | 45 : 55 | 70 : 30 |
| Đèn, màu | Lạnh, đèn hỏng thưa | Lạnh, nhiều đèn nhỏ làm mốc | Đèn đỏ ở lớp 2, đáy sáng từ lớp 4 |
| Cảm giác | Thoáng, nhiều vực | Chật, nhiều bóng, nhiều mốc | Sáng từ đáy lên |

- Trang trí các lớp gắn sẵn vào từng mảnh dựng tay và sinh cùng mảnh, không quay ngẫu nhiên riêng.
- Trong Station Cinder (map nhánh MVP), lớp 2 là sàn khoang, lớp 3 và 4 chỉ thấy qua lỗ thủng vỏ tàu, lớp 0 là dầm trần và dây cáp.

## 7. Art cần cho MVP

| Kit | Hình mới | Tái dùng |
|---|---|---|
| Xác tàu lớp 2 | 8 | Đổi tint theo dải |
| Xác tàu lớp 3 | 2 | 8 mảnh lớp 2 phóng to, tô tối |
| Khối vực lớp 4 | 1 (vành tàu mẹ) | |
| Tiền cảnh lớp 0 | 0 | Dầm, cáp lớp 2 và đá lớp 1, tô gần đen |
| Thiên thạch | 6 (4 vật cản, 1 vân quặng, 1 thiên thạch xa) | Lớp 2 dùng lại hình lớp 1 |
| Sinh vật cảnh | 0 | Sprite Driftlife của dải |

Số hình là ước tính.

## 8. Còn mở

| Điểm | Trạng thái |
|---|---|
| Latchjaw có được nấp sau lớp 0 để phục kích không | Chưa quyết, Sau MVP |
| Từ Vành đai trong cần tầm nhìn 10 u, camera hiện cho khoảng 7 u | Sau MVP, chọn giữa zoom theo dải và chỉ báo mép |
| Số của các lớp, bóng và trần chống rối | Chờ đo trên build Unity |

## 9. Nguồn

- [map.md](gdd/he-thong/map.md) mục 2.11 và 3.10: nội dung lớp theo mảnh và dải.
- [ky-thuat.md](gdd/he-thong/ky-thuat.md) mục 2.6 và 2.8: camera, bóng, parallax, thứ tự vẽ.
- [combat-driftlife.md](gdd/he-thong/combat-driftlife.md) mục 2.9: combat trên lớp 1, dấu nguồn đòn.
- [de-xuat-he-thong-lop-sau.md](demo-gameplay/de-xuat-he-thong-lop-sau.md): bản Lead chốt.
- Hình: [cảnh graybox](demo-gameplay/graybox-lop/graybox-lop-sau.png), [mặt cắt các lớp](demo-gameplay/graybox-lop/mat-cat.png).
- [DECISIONS.md](DECISIONS.md) mục 2026-12-20.
