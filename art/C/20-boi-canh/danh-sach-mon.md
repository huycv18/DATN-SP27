# Mooring Basin: danh sách món bối cảnh (ART-68)

Mã `DEC-B##` là mã tạm, đổi khi gd-world ra bảng `DEC-###`. Cỡ theo u: dài x rộng x cao. Mọi món đứng trên sàn bến cao -2 u, dưới mặt phẳng bay, nên không cần va chạm. Vẽ bằng code ở `mon_ben.py`, mỗi món trọn vẹn và tách rời.

## Đồ trên bến

| Mã | Món | Cỡ | Lớp | Va chạm | Dùng lại ở nơi khác |
|---|---|---|---|---|---|
| B01 | Cuộn cáp neo to trên giá | 1,3 x 1,0 x 1,4 | L1 Đồ | Không | Hẻm, South Hook, C6 |
| B02 | Kiện hàng chằng lưới trên giá | 1,6 x 1,4 x 1,3 | L1 Đồ | Không | Kho, cảng, container trôi |
| B03 | Ba phuy, một phuy nằm | 1,1 x 1,0 x 0,75 | L1 Đồ | Không | Xưởng, C6, Wrecker's Reach |
| B04 | Xe đẩy chở bình khí | 1,6 x 0,9 x 1,0 | L1 Đồ | Không | Xưởng, C2 |
| B05 | Cột đèn, đèn ấm | 0,5 x 0,5 x 1,95 | L1 Đồ và Ánh sáng | Không | Cảng, hành lang |
| B06 | Đèn sàn thấp | 0,3 x 0,3 x 0,35 | L1 Đồ và Ánh sáng | Không | Mọi lối đi |
| B07 | Cần cẩu, tay với 3,3 u | 1,4 x 1,4 x 4,2 | L2 Gần | Không, đứng ngoài x = -6 | Wrecker's Reach, The Keel, bản gãy |
| B08 | Bàn thợ, ê tô, đồ nghề, đèn kẹp | 1,7 x 0,7 x 1,35 | L1 Đồ và Ánh sáng | Không | Xưởng của Ember |
| B09, B10 | Lan can 2,4 u, hai hướng | 2,4 x 0,1 x 0,75 | L1 Đồ | Không | Cảng, C2, C6 |
| B11 | Ống dẫn khí cuộn | 1,0 x 1,0 x 0,35 | Sàn | Không | Mọi nơi |
| B12 | Luống rau kính, đèn trồng cây | 1,3 x 0,6 x 0,95 | L1 Đồ và Ánh sáng | Không | Trung tâm, phòng Ember đã sửa |
| B13 | Ghế gấp và cốc | 0,4 x 0,9 x 0,7 | L1 Đồ | Không | Trung tâm, C2 |
| B14 | Cọc bích quấn dây | 0,95 x 0,5 x 0,55 | L1 Đồ | Không | Cảng, Skiff |
| B15 | Chảo ăng ten nhỏ | 0,9 x 0,9 x 1,4 | L1 Đồ | Không | Khoang liên lạc, nóc xác tàu |
| B16 | Biển mũi tên, không chữ | 0,9 x 0,1 x 1,45 | L1 Đồ | Không | Mọi vùng, Cinder |
| B17 | Trụ điều khiển mặt xiên | 0,8 x 0,5 x 1,0 | L1 Đồ | Không | Cảng, C1, C6 |

## Mảng lớn

| Mã | Món | Cỡ | Lớp | Va chạm | Dùng lại ở nơi khác |
|---|---|---|---|---|---|
| S01 | Sàn bến: ô 2 u, sọc mép, vòng đáp, mũi tên về cửa, tấm vá, lưới thoát, vết kéo lê | 16 x 10 | Sàn | Không, đúng cỡ và chỗ sàn đang dùng | Dấu sàn tách rời dùng cho cảng |
| S02 | Bệ cần cẩu, cầu nối vào trạm | 4,9 x 2,5 và 3,7 x 1,8 | Sàn | Không, ngoài x = -4 | Cảng |
| G01 | Cả trạm Ember sáng đèn, thu còn 0,57 so với hình `ENV-12` | 20 x 11 trên màn ở cỡ thu | L2 Gần | Không | Không |
| G02 | Dây neo từ bến xuống Cradle | dài 3 tới 5 | L2 Gần | Không | The Keel, hẻm |
| V01 | Mạn Cradle: nóc, sống ống, gờ, vách, ba hàng cửa sổ tối, cửa hầm | trải hết vùng | L3 Giữa | Không | Nền của cả khu Gần và Giữa |
| V02 | Cửa hầm nóc, cột ăng ten trên nóc Cradle | 2,6 x 2,2 và cao 5 tới 8 | L3 Giữa | Không | Khu Gần, Giữa |
| V03 | Mảng rêu chân không | 0,4 tới 0,9 | L3 Giữa | Không | Mọi vỏ tàu |

Hình giữ nguyên: trụ và ngưỡng cửa khí, phao, SLV-101, Việt. Phao và trụ hạ sáng một bậc trong tranh để người nổi trước.
