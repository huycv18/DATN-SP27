# Soát vách và cửa Cinder: C1, C2, C3, C5, C7

Soát 2026-12-26, chưa sửa gì. Nguồn: 26 khung 1920 x 1080 ghép ngoài game bằng `soat.py` từ hình đang dùng (sau commit 3c3e8908), cùng luật ẩn hiện vách và xếp lớp của game, không có lớp tối và đèn. Lỗi ghi "game" đã thấy thêm trong ảnh chụp trong game ngày 25/12, chụp trước khi có lớp tối. Hình từng phòng đổi lần cuối: C2, C3, C7 lúc 11:16, C5 lúc 11:23 (chỉ đổi chân món), C1 lúc 11:32, đều ngày 25/12.

Tọa độ là (x; z) theo u. Tọa độ và ước công đọc bằng mắt, sai số khoảng 0,5 u. Mốc so công: C6 tốn 1 hàm vá riêng và 1 lượt dựng khoảng 1,5 phút. **Nhỏ**: sửa vài mặt nạ. **Vừa**: bằng khoảng nửa C6. **Lớn**: bằng C6 hoặc hơn.

## Tình trạng (2026-12-26, bản 119)

- **Đã sửa, đã soi trong game:** N1, N2, N3, N4, N6, V1, V5, V6, V8, V9, L4, L6, phần C6 của V4.
- **Đợt 1 bản 119, đã sửa và Art Lead duyệt (1be97e22):** N5a, N5b, V2, V3, V4, V10, L2, L3, L8.
- **Đợt 2 (bản 120), đã sửa, chờ Art Lead soi:** V7, L5, L7. L1 đã sửa bằng code (8286731f).
- **Để sau:** L9, L10 dưới đây.

| Mã | Phòng | Chỗ | Lỗi | Xác nhận | Sửa ở lớp | Công | Ảnh |
|---|---|---|---|---|---|---|---|
| V10 | C5 | Trong lòng cửa D1 khi mở, bên trái (27; 12) | Một tấm cong mờ còn sót, nhìn từ C2 | game | C5 nền hoặc PH-C5_tru-tay, chưa dò | Nhỏ | `../c2-118/D1-sau.webp` |
| L8 | C5 | Cạnh trụ phải D1 (34; 12), D1 mở | Đốm vàng nhỏ sáng trên sàn, thấy từ C2, C5, C6. Có thể là phần đốm cam đã ghi ở V3 | game | C5, chưa dò | Nhỏ | `../c2-118/D1-sau.webp` |
| L9 | C5 | Đứng ở C3, D1 mở, cạnh thanh dầm ở đầu nam khối sập (25 tới 27; 15 tới 17) | Một mẩu ống băng ngắn lơ lửng, vì khối sập che phần còn lại | game | C5: "Ống băng thấp sát khối sập" | Nhỏ | `../c3-c5-119/cat-V2-mang-ong-toi.webp` |
| L10 | C1 | Đứng ở C2, trụ bắc cổng vòm (7,7; 8,2) và vách thấp nam | Bóng mờ của dãy đèn trong lòng vòm C1 và mấy chấm đèn bảng van còn hắt lên trụ và vách thấp C2, vì lớp đèn không ẩn theo vách. Rất mờ | game | Code: coi vách `unless-shared` của phòng này là đứng trước phòng nó chung vách khi xóa đèn | Nhỏ | `../c1-c2-c6-c7-120/cat-V7-tru-bac.webp` |

## Nặng

| Mã | Phòng | Chỗ | Lỗi | Xác nhận | Sửa ở lớp | Công | Ảnh |
|---|---|---|---|---|---|---|---|
| N1 | C2 | Cửa D1 mở, (27 tới 33; 12) | Khung cửa mất theo cánh. Tủ màn hình bên trái bị chẻ đôi, mép phải răng cưa, đèn xanh cụt. Dải sàn sát cửa lộ hoa văn lặp | game | C2: PH-C2_D1_dong, PH-C2_ngang-D1, PH-C2_bac-3, PH-C2_bac-4, C2 nền | Lớn | N1.webp |
| N2 | C2 | Cửa D2 mở, (40; 3 tới 9) | Như N1: mất khung, trụ phải răng cưa, xà cụt, dải sàn sát cửa lộ hoa văn lặp | game | C2: PH-C2_D2_dong, PH-C2_ngang-D2, PH-C2_dong-nam, PH-C2_dong-bac, C2 nền | Lớn | N2.webp |
| N3 | C6 đè lên C2 | Đứng ở C2, D2 mở, (40; 9 tới 11) | Cụm bình và khúc vách thấp của C6 vẽ đè lên vách đông C2, che nửa màn hình | game | C6: lớp "Bình ôm hai bên cửa" đang dính cả vách thấp và trụ. Cần tách phần vách ra | Vừa | N3.webp |
| N4 | C3, C2 | Đứng ở C3, vách thấp nam (14 tới 24; 12) | Đồ gắn trên vách bắc C2 còn sót khi vách ẩn: nửa bảng cần gạt lơ lửng, vệt nhòe, đèn xanh treo giữa sàn | game (một phần) | C2: đồ vách bắc rơi vào C2 nền, phải gom về PH-C2_bac-2. Đèn sát vách phải vào cùng lớp vách | Lớn | N4.webp |
| N5 | C5, C3 | Đứng ở C5, hai đầu khối sập (24 tới 26; 12 tới 15) và (24 tới 26; 22 tới 24) | Đầu nam có mảng tối thủng xuống lớp ngoài và mẩu vách C3 lơ lửng. Đầu bắc hở một khe tối, vách bắc C3 cụt đứng, thiếu mặt hồi | game | C3: PH-C3_dong, C3 nền, vách bắc C3. C5: PH-C5_da-1, PH-C5_da-3 | Lớn | N5a.webp, N5b.webp |
| N6 | C2, C3 | Ô thông C2 sang C3, nhìn từ C2, (10 tới 13; 12) | Trong lòng ô có hai mảng tối phẳng hình bậc thang, không có má trong. Dưới chân trụ trái dính một mẩu tấm hồng | cần chụp | C2: PH-C2_ngang-C3, số `LO` trong tach_cinder.py. C3 nền | Vừa | N6.webp |

## Vừa

| Mã | Phòng | Chỗ | Lỗi | Xác nhận | Sửa ở lớp | Công | Ảnh |
|---|---|---|---|---|---|---|---|
| V1 | C2, C3 | Đứng ở C3, D1 đóng, (25 tới 27; 12) | Đầu trái vách bắc C2 bị cắt răng cưa, có đốm đen trên màn hình và ống | game | C2: PH-C2_bac-3 | Nhỏ, làm cùng N1 | V1.webp |
| V2 | C3, C5 | Đứng ở C3, D1 mở, (25 tới 27; 12) | Trụ và vách thấp C5 đứng rời, sau lưng là dải đen cắt thẳng đứng | ghép | C5: PH-C5_nam-tay, PH-C5_tru-tay. Lớp ngoài vách của C3 | Vừa, làm cùng N5 | V2.webp |
| V3 | C5 | Đứng ở C5, vách thấp nam bên phải D1, (33 tới 37; 12) | Mép dưới tấm vách răng cưa, đốm cam của đèn C2 thò ra dưới chân | game | C5: PH-C5_nam-dong. Đèn C2 | Nhỏ | V3.webp |
| V4 | C5, C6 | Góc chung (40; 12), nhìn từ C5 và C6 | Đầu vách bắc C6 có vệt xám nhạt, đỉnh vách thấp C5 bị một mảng tím ăn vào | ghép | C6: lớp C6 nền (vách bắc nằm liền sàn). C5: PH-C5_nam-dong | Vừa | V4.webp |
| V5 | C2, C5 | Đứng ở C5, D2 đóng, (40; 11 tới 13) | Mép trái vách đông C2 lấm tấm mẩu ống và tủ cắt dở | ghép | C2: PH-C2_dong-bac, PH-C2_bac-4 | Nhỏ, làm cùng N2 | V5.webp |
| V6 | C2 | Đầu vách đông (40,5; 0), D2 mở | Vách cụt thẳng đứng, thiếu mặt hồi. Vách thấp nam gãy bậc ở chỗ nối sang C6. Đúng lỗi C6 vừa sửa | game | C2: PH-C2_dong-nam, PH-C2_nam | Vừa | V6.webp |
| V7 | C1 | Đứng ở C2, hai bên cổng vòm (8; 0 tới 4) và (8; 8 tới 12) | Vách C1 ẩn thì còn mẩu vòm cụt dính trụ, ống cụt đầu, cụm van treo lơ lửng, mép phải răng cưa | ghép | C1: Bảng van, Máy áp suất. C2: PH-C2_tru-nam, PH-C2_tru-bac | Vừa | V7a.webp, V7b.webp |
| V8 | C2, C6 | Đứng ở C6, D2 mở, (39,5; 0 tới 2) | Đỉnh vách thấp tây nam C6 bị khoét, có mẩu xanh, chân bình cụt | ghép | C6: PH-C6_tay-nam, Bình ôm hai bên cửa | Nhỏ, làm cùng N3 | V8.webp |
| V9 | C7 đè lên C6 | (56; 0 tới 3) | Dải máy khí C7 vẽ đè vách đông C6. Đã biết, để bản 118 | game | C7: Dải máy khí góc nam | Nhỏ | ảnh `../c6-vach/game-E6-sau.png` |

## Nhẹ

| Mã | Phòng | Chỗ | Lỗi | Xác nhận | Sửa ở lớp | Công | Ảnh |
|---|---|---|---|---|---|---|---|
| L1 | C1, C2 | Đứng ở C1, vách đông (8; 2 tới 3) | Vệt đèn xanh trên sàn C2 sáng xuyên qua vách C1, vì đèn cộng sau cùng | cần chụp | C2: Đèn sàn và vách | Nhỏ | L1.webp |
| L2 | C3 | Góc tây bắc (8; 24) | Mặt hồi đầu vách ngả xám, nhạt hơn vách bên | ghép | C3 nền, kéo màu như C6 | Nhỏ | L2.webp |
| L3 | C3 | Vách thấp tây (8; 14 tới 17) | Bàn máy và hộp dưới ghế đè lên đỉnh vách thấp | ghép | C3: CUM-104, dời khoảng 0,3 u hoặc cắt chân | Nhỏ | L3.webp |
| L4 | C2 | Đầu vách đông (40,5; 0), D2 đóng | Có mặt hồi nhưng mép ngoài mờ, thiếu nét viền | ghép | C2: PH-C2_dong-nam | Nhỏ, làm cùng V6 | L4.webp |
| L5 | C7 | Vách thấp tây sát góc C6 (56; 0 tới 1) | Một vệt nguệch đen trên đỉnh vách | ghép | C7: PH-C7_tay-nam | Nhỏ | L5.webp |
| L6 | C7, C6 | Đứng ở C7, bên trái cửa D3 (55,5; 13) | Mũi nhọn nhỏ trên tấm chắn. Do lớp bac-goc tôi thêm ở C6 | ghép | C6: PH-C6_bac-goc | Nhỏ | L6.webp |
| L7 | C7 | Tấm chắn thấp bên phải D3 (55,5; 7 tới 8) | Mép dưới răng cưa | ghép | C7: PH-C7_canh-nam | Nhỏ | L7.webp |

## Từng phòng

| Phòng | Kết quả |
|---|---|
| C1 | Đứng trong phòng thì vách, góc, cổng vòm **sạch**, chỉ có L1. Lỗi nằm ở lúc vách ẩn khi đứng ở C2 (V7) |
| C2 | Cửa đóng thì sạch, trừ N6 và L4. Cửa mở lỗi nặng ở cả D1 và D2 |
| C3 | Vách bắc và khối sập nhìn từ trong phòng **sạch**. Lỗi ở vách thấp nam (N4) và góc đông nam (V1, V2) |
| C5 | Vách bắc, vách đông và góc đông bắc **sạch**. Lỗi ở khối sập (N5) và dải vách thấp nam (V3, V4) |
| C7 | Vách bắc, vách đông, góc đông nam, góc tây bắc **sạch**. Còn L5, L6, L7 và dải máy khí V9 |

## Thứ tự sửa đề nghị

1. C2 một lượt: N1, N2, V1, V5, V6, L4, thêm N4 và N6 vì đều phải dựng lại C2.
2. C6 một lượt: N3, V8, L6, phần C6 của V4.
3. C3 và C5 một lượt: N5, V2, V3, V4, L2, L3.
4. C1 và C7: V7, L1, L5, L7, cùng V9 ở bản 118.

Gốc chung: `chuan()` trong `tach_cinder.py` lấy cả khung cửa theo cánh, và để đồ gắn vách rơi vào lớp nền. Cách sửa ở C6 (`va_c6`) dùng lại được, nhưng tọa độ phải đọc riêng cho từng cửa.

## Chưa soát

- Lúc cánh D1, D2 đang trượt: cần chụp trong game.
- N6 và L1 cần chụp trong game để biết còn rõ không khi có lớp tối.
- Vật cản khi người đứng sát vách (thứ tự người trước hay sau món) không thấy được trên ảnh ghép.
