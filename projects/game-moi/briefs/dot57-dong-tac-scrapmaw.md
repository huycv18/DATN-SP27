# Đợt 57: động tác hình của Scrapmaw cho bộ đòn mới (GD-148 gửi GD-149)

Phần pha 1 của bản 3D: xem `dot66-dong-tac-3d.md` (GD-163). Bảng dưới đây vẫn dùng cho bản 2D và cho pha 2.

Người viết: gd-combat, 2026-12-29. Người dùng: Art Lead cắt lớp, Dev 1 dựng khớp. Luật và số của đòn: `gdd/he-thong/combat-driftlife.md` 2.12. Bảng này chỉ nói hình cần động thế nào.

## Cần biết trước

- Không vẽ tư thế mới cả con. Mọi đòn dựng được từ các hình đã duyệt: `BS-1_p1`, `BS-1_p1_attack`, `BS-1_p2` và các hình pha 2, `BS-1_NEO-*`.
- **Một mảnh phải làm thêm: đốt ống nối lặp được.** Đâm càng và Quật xúc tu vươn tới 10 u, dài gấp ba càng đang vẽ. Lấy đoạn ống thẳng của xúc tu trong `BS-1_NEO-N` làm đốt, cắt sao cho hai đầu khớp nhau khi xếp nối. Mã xếp nhiều đốt cho đủ dài, không kéo giãn một tấm.
- Vùng trúng là vệt thẳng rộng 1,6 u tính từ tâm thân. Càng và xúc tu lúc vươn hết phải nằm trong vệt, bề ngang nhìn thấy chừng 0,7 đến 1,2 u.
- Đòn đánh được mọi hướng, nên càng vươn và xúc tu quật phải xoay quanh khớp gốc 360 độ. Khớp gốc nằm dưới thân. Khi hướng về phía sau lưng thì vẽ sau thân.
- Màu báo đòn do mã phủ: vàng `#FFB020` cho đòn hẹp, đỏ `#FF3B30` cho đòn vùng. Art giao bộ phận màu thường. Càng đỏ sẵn trong `BS-1_p1_attack` phải có bản màu da.

## Bộ phận

| Mã | Bộ phận | Pha | Nguồn hình | Khớp gốc |
|---|---|---|---|---|
| P1-THAN | Thân quấn quanh trụ, vỏ ngực | 1 | `BS-1_p1` | Đứng yên, gốc của mọi bộ phận |
| P1-DAU | Đầu, vòng răng làm hàm | 1 | `BS-1_p1` | Cổ, chỗ nối thân |
| P1-CANG | Càng giấu dưới thân: gốc, đốt lặp, móng | 1 | `BS-1_p1_attack`, đốt lấy từ `BS-1_NEO-N` | Dưới thân |
| P1-XT1, XT2, XT3 | Ba xúc tu neo: gốc ở thân, đốt lặp, đầu đứt | 1 | `BS-1_NEO-N`, `NEO-S`, `NEO-E`, đầu đứt lấy từ `BS-1_NEO-N_broken` | Chỗ xúc tu chui ra khỏi thân |
| P2-DAU | Đầu, vòng răng | 2 | `BS-1_p2` | Cổ |
| P2-VO-T, P2-VO-P | Hai mảnh vỏ ngực | 2 | `BS-1_p2_open` | Mép ngoài mỗi mảnh |
| P2-LOI | Lõi sáng và khoang ngực, thêm ba lớp vết nứt phủ lên lõi | 2 | `BS-1_p2_open` | Giữa ngực |
| P2-THAN | Thân từ ba đốt | 2 | `BS-1_p2` | Đốt trước mang đầu |
| P2-DUOI | Đuôi từ ba đốt | 2 | `BS-1_p2` | Đốt thân cuối |
| P2-C1 tới P2-C3 | Ba càng như tranh đã duyệt, mỗi cái gốc, khuỷu, móng. Một cái có thêm đốt lặp để đâm | 2 | `BS-1_p2` | Vai |

## Đòn pha 1

| Đòn | Lấy đà (báo trước) | Đánh | Thu |
|---|---|---|---|
| Đâm càng, vàng | 1,0 giây. P1-CANG thò ra khỏi gầm về phía vệt, co lại như lò xo, móng run. P1-DAU quay theo vệt, răng khép | 0,25 giây. P1-CANG phóng thẳng tới hết vệt trong 0,08 giây rồi ghim. P1-THAN giật lùi 0,15 u | 0,5 giây. Các đốt rút về từ gốc, móng về sau cùng |
| Quét càng, đỏ | 1,3 giây. P1-CANG kéo hết về một bên nón, uốn cong. P1-THAN vặn theo. P1-DAU cúi, hàm mở dần | 0,3 giây. P1-CANG quạt đủ 120 độ, móng trễ sau khuỷu | 0,8 giây. Càng văng quá đà rồi rút vào gầm |
| Quật xúc tu, vàng | 1,1 giây. Xúc tu đã đứt dựng ngược lên cao, đầu đứt lắc. Có hai xúc tu đứt thì thay nhau, cái này quật cái kia dựng | 0,25 giây. Xúc tu duỗi từ gốc ra ngọn, đập nằm dọc vệt | 0,3 giây. Nảy một nhịp rồi co cong về, vung loạn |

## Pha 1, ngoài đòn

| Lúc | Động tác |
|---|---|
| Thở | P1-THAN phồng xẹp chậm. P1-DAU nhìn theo người chơi, trễ chừng 0,2 giây |
| Xúc tu còn căng | Rung nhẹ, rung mạnh dần khi neo của nó sắp vỡ |
| Xúc tu trúng đạn | Trúng được ở mọi chỗ từ vách tới thân. Giật từ đúng chỗ trúng ra hai đầu, vết rạn hiện quanh chỗ đó, P1-DAU ngoảnh về neo |
| Neo vỡ, 1,5 giây | Xúc tu bật khỏi vách, văng về thân, quất hai ba vòng. P1-DAU ngửa lên gầm, hàm mở hết. Không ra đòn trong lúc này |
| Xúc tu đã đứt, lúc nghỉ | Vung chậm không đều, để người chơi thấy trước là nó sẽ quật |

## Đòn pha 2

| Đòn | Lấy đà (báo trước) | Đánh | Thu |
|---|---|---|---|
| Cú hãm, vàng | 1,25 giây. Thân và đuôi co chữ S, ba càng gập sát thân, đầu chĩa đúng vệt, hàm mở | Tới 1 giây. Thân duỗi thẳng như `BS-1_p2_attack`, đuôi lượn trễ phía sau. Còn 1,5 u thì ba càng phóng ra chống vào vách hoặc trụ, đầu khựng lại, không chạm | 0,4 giây ở cú một, 1 giây ở cú hai. Thân trượt quay đầu |
| Đâm vách, vàng | 1,4 giây. Gầm, thu người sâu hơn hẳn cú hãm, lùi ra sau lấy đà tới 4 u trong 0,8 giây đầu, phần còn lại ghìm yên | Như cú hãm nhưng càng ép sát thân, không chống. Đầu húc sát vách hoặc trụ, không hở. Đường lao xiên thì đầu ngoặt vào vách trong 0,1 giây | Húc trúng: thân dồn lại, dội ngược 2,8 u trong 0,3 giây, vỏ nứt bung, choáng váng suốt 5 giây. Bản 2D dùng dáng mở vỏ `BS-1_p2_open`, rồi lắc đầu, sập vỏ. Trúng người: hãm ngay tại chỗ trong 1 giây, vỏ không mở |
| Đâm càng, vàng | 1,0 giây. P2-C1 kéo về sau vai, hai càng kia xòe giữ thân | 0,25 giây. Càng đó phóng dọc vệt bằng đốt lặp | 0,5 giây. Rút từ gốc |
| Quét đuôi, đỏ | 1,0 giây. Thân cuộn lại, đuôi quấn sát người, gai lưng dựng | 0,3 giây. Cả thân xoay một vòng quanh tâm, đuôi duỗi ra tới 3,6 u | 0,5 giây. Đuôi văng quá đà rồi thả lỏng |

Lõi năng lượng phòng phóng điện là đòn của trụ, không ảnh hưởng tới Scrapmaw (GD-164), không cần động tác mới.

## Pha 2, ngoài đòn

| Lúc | Động tác |
|---|---|
| Rời tổ, 2 giây | Thân tháo khỏi trụ, xúc tu cụt rụng, càng bung ra lần lượt |
| Bay | Sóng uốn chạy từ đầu tới đuôi, nghiêng người khi đổi hướng, càng chèo lệch nhịp |
| Lộ lõi sau khi đâm vách, 5 giây | Dùng dáng mở vỏ `BS-1_p2_open`, càng buông thõng. P2-VO-T và P2-VO-P bật ra trong 0,2 giây, P2-LOI đập nhanh dần, 0,5 giây cuối hai mảnh vỏ rung báo sắp khép |
| Lõi trúng đạn | P2-LOI chớp, đầu giật ngược |
| Lõi rạn một nấc, ba lần trước khi vỡ | P2-LOI đổi sang lớp nứt kế tiếp, hai mảnh vỏ sập lại trong 0,15 giây, đầu ngửa lên |
| Chết, 1,5 giây | Lõi vỡ, vỏ văng, thân duỗi dần rồi trôi. Dùng dáng `BS-1_dead` |

## Nối động tác

- Đòn nối ngay sau đòn trước, nên phần thu của đòn trước được trộn vào phần lấy đà của đòn sau trong 0,15 giây.
- Neo vỡ, đâm vách hoặc chết thì cắt mọi động tác đang chạy, trộn 0,1 giây sang động tác mới.
- Bật Giảm chuyển động thì bỏ rung, thở và vung loạn. Lấy đà, đánh, thu vẫn giữ vì đó là thông tin né đòn.

## Thứ tự làm nếu thiếu thời gian

1. Đâm càng và Quật xúc tu: dùng chung đốt lặp, có mặt ở mọi lượt của pha 1.
2. Lao hai cú và mở vỏ.
3. Neo vỡ, xúc tu đứt vung.
4. Quét càng, Quét đuôi.
5. Thở, bay, các động tác nghỉ.
