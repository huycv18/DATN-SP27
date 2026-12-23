# Luật style chung cho sinh vật (Driftlife, boss) - bản v6

**Cập nhật 2026-12-23:** cách vẽ theo `projects/the-novent/style-guide.md`. Luật 1 ở mục 2 đổi: nét theo màu tối của vùng, thay nét nâu đen chung. 3 ảnh mốc dưới đây hết hiệu lực. Hình loài, màu loài, mức chi tiết, luật báo đòn vẫn dùng.

Gốc: người dùng góp ý 2026-12-02: "Nhóm 4 cần chỉnh lại style cho đồng nhất hơn với game, màu sắc cũng vậy". Soi 3 ảnh mốc style game so với `k09-to-bo-v4`, `k09-dang-bao-don-v1`, `scrapmaw-v2`.

3 ảnh mốc: `C/05-nhan-vat/style-ref-anime/dan-4-pc-v6-1.png` (nhân vật), `C/11-vu-khi-trang-bi/v6-k16/to1-v4-1.png` (dụng cụ), `C/06-moi-truong/v6-k02-k03/k02-v3-1.png` (trạm).

## 1. Soi lệch

Số đo bằng script trên ảnh thu nhỏ 400 px (chỉ pixel không phải nền trắng). "Rực" là pixel vừa bão hòa trên 0,75 vừa sáng trên 0,75.

| Ảnh | Bão hòa TB | Pixel rực | Pixel tối |
|---|---|---|---|
| Nhân vật v6 | 0,28 | 4,9% | 11,6% |
| Dụng cụ to1-v4 | 0,20 | 6,3% | 8,6% |
| Trạm k02-v3 | 0,10 | 0,2% | 27,6% |
| K09 tờ bộ v4 | 0,46 | 4,7% | 13,7% |
| K09 dáng báo đòn v1 | 0,35 | 2,9% | 4,1% |
| Scrapmaw v2 | 0,50 | 8,2% | 13,1% |

| Tiêu chí | Game (3 mốc) | Sinh vật hiện tại | Lệch |
|---|---|---|---|
| Nét | Mảnh, đều, một độ dày, màu nâu đen đậm. Không viền màu | K09 gần đúng. Scrapmaw nét dày mỏng lẫn lộn vì quá nhiều chi tiết chồng | Scrapmaw |
| Số tông bóng | Màu phẳng + một tông bóng + vài mảng sáng nhỏ. Không chuyển sắc | K09 có chỗ chuyển sắc mịn (dải sườn Arc Eel, bụng Driftmoth). Scrapmaw có chuyển sắc đỏ tới đen, họng và răng tô mịn kiểu vẽ tay | Cả hai |
| Mức chi tiết | Vừa. Mỗi khối chỉ 2 đến 4 chi tiết phụ (đinh, rãnh, đèn). Mặt phẳng lớn để trống | K09 vừa. Scrapmaw rất dày: hàng chục chấm đỏ, vằn cam, đinh, ống, răng hàng trăm cái | Scrapmaw |
| Bão hòa | Thấp tới vừa (0,10 tới 0,28). Chỉ chấm nhỏ mới rực (cam slot, vàng đèn, một đèn xanh) | 0,35 tới 0,50, thân nhiều màu đậm, cả vảy cánh Sting Krill vàng đậm, cánh Skitter Ray tím đậm | Cả hai |
| Phát quang | Là hình phẳng nhỏ, sáng: đèn LED, ô cửa, hạt sáng. Không tỏa, không quầng | K09: có quầng mờ quanh chấm Skitter Ray, họng Arc Eel. Scrapmaw: lõi và họng tỏa sáng, đèn đỏ chấm khắp thân | Cả hai, nặng ở Scrapmaw |
| Màu nền thế giới | Xám be trạm (`#8E8378` quanh), xanh đá phiến, vàng hổ phách ở đèn, nền tối chàm. Mọi thứ trầm | K09 xanh than và cyan rực, lạc với trạm xám. Scrapmaw đỏ máu và cam rực, nặng kiểu kinh dị | Cả hai |

## 2. Luật

| # | Luật | Số hoặc cách kiểm |
|---|---|---|
| 1 | Nét viền mảnh đều một độ dày, màu nâu đen đậm. Không viền màu, không viền tỏa sáng | Cùng độ dày với nét nhân vật trong ảnh mốc |
| 2 | Tô màu phẳng, mỗi mảng một màu nền, một tông bóng, tối đa một mảng sáng nhỏ. Không chuyển sắc, không airbrush, không quầng | Cắt nhỏ ảnh thì thấy rõ các mảng cứng |
| 3 | Mức chi tiết ngang dụng cụ K16 và trạm K02: giàu nhưng sạch, từng chi tiết là một hình rõ, không bết, không trơn. Sinh vật nhỏ (Driftmoth, Skitter Ray, Sting Krill, Arc Eel): mỗi khối lớn 2 đến 4 chi tiết phụ, mặt lớn để thở. Boss: được dày hơn (giáp nhiều mảnh có đinh tán, ống, nhiều vòng răng kim, hàng đốm phát quang đều, gai, móc vuốt) vì là con duy nhất cần ôm trọn một phòng. Mỗi chi tiết vẫn là hình phẳng sạch | Boss: bản `scrapmaw-v3b` trơn quá, `scrapmaw-v2` bết quá, `scrapmaw-v4` là mức đúng |
| 4 | Bão hòa trầm: thân trung bình dưới 0,30, vùng rực chỉ là chấm nhỏ | Pixel rực dưới 6% diện tích vẽ |
| 5 | Phát quang là hình phẳng sáng nhỏ, tiết chế, không tỏa, không quầng. Sinh vật nhỏ: tối đa 8 điểm sáng rời, tổng dưới 15% diện tích thân. Boss: hàng đốm đều theo luật 3 | Giống đèn LED, ô cửa của trạm |
| 6 | Thân tối trầm, hợp nền không gian tối và trạm xám. Nâng bằng viền sáng mỏng và hình phát quang. Không dùng cam, teal, vàng chanh, hồng tím của slot người chơi làm màu chính. Không dùng cặp trắng xương + lục acid (chỉ của The Wardens) | |
| 7 | Mỗi loài một màu nhận diện, tách nhau ở cỡ 50 px (bảng 3) | Thu nhỏ silhouette và mảng màu, 4 loài không lẫn |
| 8 | Hiền: màu lạnh, không đỏ, không vàng. Có đòn hoặc giữ lãnh thổ: có điểm đỏ hoặc vàng. Điểm ấm bình thường là chấm nhỏ, báo trước mới lan ra thân (vàng đòn thẳng, đỏ đòn vùng lớn) | `combat-driftlife.md` mục 7 |
| 9 | Arc Eel bỏ tông lục (đã gần lục acid) | Bảng 3 |
| 10 | Boss dùng cùng luật. Pha 2 khác hẳn pha 1 bằng hình khối, không bằng thêm chi tiết hay thêm độ bão hòa | Bảng 4 |

## 3. Bảng màu loài (nhận diện, hài hòa trạm xám)

Mã gần đúng, để gen. Bóng của mỗi màu là một tông tối hơn của cùng hue.

| Loài | Kiểu | Thân | Phát quang | Điểm ấm |
|---|---|---|---|---|
| Driftmoth | Hiền | Xám xanh đá phiến `#5A6B7B`, cánh trong lam nhạt `#BFD6EA` | Lam băng nhạt `#CFE6F5` | Không |
| Skitter Ray | Hiền | Chàm sẫm `#2F2A5A` | Tím oải hương nhạt `#B7A8E0` (chấm lưng, mép cánh) | Không |
| Sting Krill | Săn mồi, đi bầy (khi tấn công: càng, mép đuôi, mắt, mào chuyển đỏ nguy hiểm `#E0483C` phát sáng, thân và vảy giữ màu thường) | Nâu đỏ gỉ `#5A3A30`, vảy cánh buồm trong màu cát `#C9B48A` | Vàng hổ phách nhạt `#F2C45A` (mắt, vài đèn bụng) | Đầu móng đỏ `#D9503C` |
| Arc Eel | Giữ lãnh thổ | Xám than ngả xanh `#38434F` (khác nhóm lam của Driftmoth ở độ tối và dạng thân) | Bạc xanh nhạt `#D8E6F0` (hai dải sườn, mắt) | Chấm hổ phách ở hàm `#E5A62E`. Báo trước Lao cắn: hàm rồi thân sáng hổ phách. Báo trước Phóng điện vòng: dải sườn sáng đỏ `#E0483C` |

Arc Eel: bạc xanh là trắng lạnh, không phải trắng xương ấm `#EDEBE0`, và không có lục nào đi cùng.

## 4. Boss Scrapmaw theo cùng luật

| Điểm | Luật |
|---|---|
| Thân | Pha 1: xám chàm sẫm `#3A3550`, giáp rác là xám be của trạm `#8E8378` và mảng gỉ nâu cam trầm. Pha 2: nâu đỏ sẫm `#4A2A2E`, bóng đen. Không đỏ máu rực |
| Phát quang | Lõi năng lượng là hộp kính vàng hổ phách phẳng, vạch sáng thẳng, không tỏa. Đốm đỏ cam trên thân xem dòng Chi tiết. Pha 2 thêm gân sáng đỏ cam trên lưng và xúc tu, mỗi đoạn vài vạch, không lan khắp thân |
| Răng | Dài, sắc, cong, 3 đến 4 vòng răng kim vào sâu họng, vành ngoài là răng nanh lớn. Màu ngà kem `#E9D9B8`, bóng nâu, mỗi răng một hình sạch. Không trắng xương, không lục |
| Chi tiết (sửa 2026-12-02 theo góp ý "giảm chi tiết quá đà") | Giáp phế liệu nhiều mảnh to nhỏ có đinh tán, vài ống và dây cáp, gỉ nâu cam. Hàng đốm phát quang tròn đỏ cam đều đặn (khoảng 10 đến 14 ở pha 1, một hàng trên mỗi xúc tu pha 2) là đĩa phẳng viền tối, không tỏa. Pha 2: gai xương dày dọc lưng, đai và giáp trên thân dài, xúc tu có đốt và móc vuốt lớn |
| Pha 2 khác pha 1 | Giáp văng, gai xương dựng dọc lưng, xúc tu móc câu, thân dài mảnh, họng há. Cùng lõi năng lượng cùng cỡ với pha 1, nối bằng một xúc tu dài hai đoạn có vòng khớp sáng |
| Hình | Giữ như `scrapmaw-v2`: cuộn quanh lõi, 3 Neo xúc tu bám tấm vách, giáp rác, so cỡ với Việt (pha 1 cỡ 3 lần, pha 2 dài 4 đến 5 lần) |

## 5. Sửa luật 2026-12-02 (lần 2)

| Góp ý người dùng | Sửa |
|---|---|
| Driftmoth béo, đầu và râu to | Luật hình riêng: Driftmoth thân thon, đầu nhỏ, râu mảnh dài cong nhẹ, dáng bướm đêm thanh thoát. Bản `k09-to-bo-v6` |
| Sting Krill tấn công cần có bộ phận đỏ nguy hiểm | Bảng 3: càng, mép đuôi, mắt đỏ phát sáng khi báo lao và lao. Bản `k09-dang-bao-don-v3` |
| Boss giảm chi tiết quá đà | Luật 3 và bảng 4 nới mức chi tiết cho boss. Bản `scrapmaw-v4` |
