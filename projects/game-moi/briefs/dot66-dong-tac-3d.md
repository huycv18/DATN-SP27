# Bảng động tác 3D của Scrapmaw (GD-163, GD-169)

Người viết: gd-combat, 2026-12-29. Người dùng: Dev dựng mẫu, Art Lead vẽ bảng góc nhìn. Đề: `dot66-driftlife-muot-boss-3d.md` phần B. Luật đòn: `../gdd/he-thong/combat-driftlife.md` 2.12.

Lead chốt đổi sang 3D ngày 2026-12-29. Mục 1 tới 12 là phase 1, mục 13 trở đi là phase 2. Bảng này thay `dot57-dong-tac-scrapmaw.md`, bảng đó chỉ còn cho bản 2D dự phòng. Mọi số ở đây là PROPOSED và chỉ là hình: không đổi thời gian báo, vùng trúng, Oxy, độ bền.

## 1. Vì sao đòn hiện tại trông giả

Đo bằng mã đòn và mã vẽ tay của bản 143, mô phỏng 50 bước mỗi giây:

| Chỗ giả | Số đo | Cách sửa ở bảng này |
|---|---|---|
| Mất Oxy trước khi móng tới | Đòn trúng cả vệt cùng lúc, 0,02 giây sau khi hết báo. Lúc đó móng 2D mới tới 5,4 u. Người đứng ở 8 u bị trừ Oxy trước khi móng chạm | Tay phóng sớm 0,1 giây, ngay trong cuối lúc báo. Tới giây trúng thì tay đã nằm hết vệt |
| Hai đòn cùng một hình | Đâm càng và Quật xúc tu đều là ống thẳng dài ra trong 0,08 giây | Đâm đi từ sau tới trước. Quật đi từ trên xuống |
| Tay dài ra từ hư không | Tay phải với tới 10 u, xúc tu bắc và nam chỉ lộ 3,7 u, xúc tu đông 5,7 u | Phần dư quấn quanh trụ. Một vòng quấn bán kính 1,4 u dài 8,8 u, vừa đủ |
| Trúng mà tay không chạm | Vệt rộng 1,6 u cộng nửa thân người 0,4 u mỗi bên, tay chỉ dày 0,6 tới 0,9 u | Tay đập sàn thì bụi và mảnh bật kín bề rộng vệt |
| Thân đứng yên lúc đánh | Lực không có chỗ xuất phát | Lực đi từ trụ, qua thân, ra vai, ra ngọn. Ba xúc tu căng nhận phản lực |

## 2. Quy ước

- **T** là giây tính từ lúc bắt đầu báo. Hết báo ở 1,00 với Đâm càng, 1,10 với Quật xúc tu. Tính T từ `attack.phase` và `attack.t`. Thời gian báo đọc từ `AttackPattern.csv`, không chép số.
- **dọc** là khoảng cách từ tâm thân theo hướng vệt, **ngang** là lệch khỏi tim vệt về phía thân vặn, **cao** là độ cao tim tay so với sàn. Đơn vị u.
- **D** là khoảng cách từ tâm thân tới vách theo hướng vệt, từ 6 tới 10 u. Vệt luôn chạm vách, nên đòn nào cũng kết thúc ở vách.
- Phần về dáng chạy bằng đồng hồ riêng của hình, vì mô phỏng xóa `attack` ngay khi hết Thu.

### Khớp cần có

| Bộ phận | Khớp | Giới hạn |
|---|---|---|
| Vòng quấn | 3 khúc quanh trụ. Mỗi khúc vặn quanh trụ, siết vào, nhô lên | Vặn 35 độ, siết 8% bán kính, nhô 0,2 u |
| Cổ và đầu | Đế cổ trượt trên vòng quấn đủ 360 độ, cổ 2 khớp, đầu 1 khớp | Đầu quay nhanh nhất 240 độ mỗi giây, cúi ngửa 35 độ |
| Hàm | Ba vòng răng, mỗi vòng khép mở và xoay riêng | Khép còn 0,75, mở 1,2 |
| Ba càng dưới gầm, cách nhau 120 độ | Gốc, khuỷu, cổ móng, 3 ngón móng. Phần dư quấn dưới thân | Gốc trượt 30 độ quanh trụ, còn lệch bao nhiêu thì tay cong |
| Ba xúc tu | Gốc, 8 tới 10 đốt, đầu neo hoặc đầu đứt | Gốc trượt 120 độ khi đã đứt. Còn căng thì gốc đứng yên |

Tay nào cũng dài 8,8 u lúc nghỉ, giãn nhiều nhất 10%, giãn ra thì thon lại. Dày 0,8 u ở gốc, 0,6 u ở ngọn, móng xòe 0,9 u.

Chọn tay: Đâm càng dùng càng gần vệt nhất. Quật xúc tu dùng xúc tu đã đứt chưa quật ở cú ngay trước, chỉ có một cái đứt thì dùng nó.

## 3. Đâm càng

Lực: hai khúc quấn dưới siết trụ, thân vặn ngược 35 độ như lò xo, bung ra vai, qua khuỷu, tới móng. Mỗi khớp chạy sau khớp trước 0,02 tới 0,03 giây.

| T (giây) | Thân và đầu | Càng (móng ở dọc, ngang, cao) | Chạm và hiệu ứng |
|---|---|---|---|
| 0 tới 0,15, nhận đích | Đầu quay về vệt, răng khép dần | Móng thò khỏi gầm: 2,4, 0,3, 0,6 | Vệt vàng hiện như cũ |
| 0,15 tới 0,70, lấy đà | Vòng quấn siết 8%, thân vặn ngược 35 độ, hạ 0,1 u, đầu cúi 12 độ | Khuỷu kéo ra sau: 0,6, 1,7, 1,5. Móng chĩa đúng vệt: 2,3, 0,6, 1,5 | Trụ lõi kêu cót két, bụi rơi từ vỏ |
| 0,70 tới 0,88, ghìm | Đứng gần như im. Đây là lúc người chơi đọc đòn | Móng lùi thêm 0,2 u, run 1,5 độ, ba ngón chụm lại | Không thêm hiệu ứng |
| 0,88 tới 0,92, bung | Thân vặn trả về, đi trước móng | Móng 2,8, 0,2, 0,9 | Không |
| 0,92 tới 1,00, phóng | Thân vượt quá 15 độ về phía vệt, chồm tới 0,2 u, răng mở | Móng tới D ở 1,00. Tay hạ dần từ cao 0,9 xuống 0,4 | Vệt mờ của móng dài nhiều nhất 1,5 u |
| 1,00 tới 1,02, cắm | Thân khựng cứng | Móng ngập vách 0,25 u ở cao 0,4. Cả tay từ 2,6 u trở ra nằm trên sàn, cao 0,4 | Cú chạm. Bụi hai mép vệt, mảnh vách ở móng |
| 1,02 tới 1,09, khựng | Giữ nguyên dáng 4 khung ở 60 Hz | Giữ nguyên | Tia và mảnh vẫn bay |
| 1,09 tới 1,25, ghim | Thân nảy về 5 độ | Vẫn nằm trong vệt. Run ngang 0,1 u, tắt dần | Ba tấm neo rung |
| 1,25 tới 1,45, giằng | Hai khúc dưới siết lại, thân vặn ngược 20 độ, đầu ngửa 8 độ | Móng còn kẹt vách. Tay căng, nhấc lên cao 0,8 từ gốc ra | Vệt đã tắt |
| 1,45 tới 1,75, rút | Thân trả về 0 | Móng bật ra, thu về dọc 3. Gốc rút trước, móng về cuối | Vụn vách rơi |
| 1,75 tới 2,05, cất | Dáng nghỉ, hoặc đã vào đòn sau | Gập vào gầm | Không |

Đoạn cất được chạy chồng lên lúc lấy đà của Quật xúc tu, vì hai đòn dùng hai tay khác nhau. Thân thì theo đòn mới, trộn 0,15 giây.

## 4. Quật xúc tu

Lực: gốc xúc tu trượt về phía vệt, thân ngả ra sau rồi dập xuống, sóng chạy từ gốc tới ngọn. Gốc chạm sàn trước, ngọn sau cùng.

| T (giây) | Thân và đầu | Xúc tu đứt | Chạm và hiệu ứng |
|---|---|---|---|
| 0 tới 0,20, gom | Đầu quay về vệt | Thôi vung, co lại | Vệt vàng hiện như cũ |
| 0,20 tới 0,75, dựng | Thân ngả ngược vệt 14 độ, nhô lên 0,15 u | Gốc trượt về phía vệt. Dựng lên cao nhất 3,6 u, phần còn lại cuộn ra sau lưng như đuôi bọ cạp | Tia điện nhỏ ở đầu đứt |
| 0,75 tới 0,95, ghìm | Đứng gần như im, đầu cúi 10 độ | Ngả thêm 10 độ ra sau, đầu đứt run | Không thêm hiệu ứng |
| 0,95 tới 1,02, dập | Thân đổ về vệt 16 độ, hạ 0,2 u | Gốc hạ trước, thân tay cong như roi | Không |
| 1,02 tới 1,10, quật | Thân tới đáy | Chạm sàn ở dọc 2,6 lúc 1,04, chạy tới D lúc 1,10. Đầu đứt vỗ lên vách 0,4 u | Bụi chạy theo chỗ chạm |
| 1,10 tới 1,12, nằm hẳn | Thân khựng | Cả tay từ 2,6 u trở ra cao 0,4 | Cú chạm. Bụi và mảnh bật kín vệt |
| 1,12 tới 1,17, khựng | Giữ nguyên dáng 3 khung | Giữ nguyên | Mảnh vẫn bay |
| 1,17 tới 1,35, bẹp | Thân nhô dần | Nằm trong vệt. Một gợn ngang 0,15 u chạy ra ngọn | Bụi lắng |
| 1,35 tới 1,65, nảy và co | Về dáng nghỉ | Nảy lên cao 0,7 ở 1,42, rồi co cong từ gốc, đầu đứt kéo lê | Vệt đã tắt |
| 1,65 tới 2,20, về | Theo đòn sau | Trở lại vung chậm | Không |

**Khi vệt trùng một xúc tu còn căng** (lệch dưới 15 độ, chừng 9% số hướng cho mỗi xúc tu còn căng): không quật từ trên xuống vì sẽ xuyên qua nó. Xúc tu đứt cuộn phẳng một lớp trên sàn phía trước thân, cao nhất 0,8 u, rồi duỗi ra dọc vệt dưới xúc tu căng. Mốc giây giữ nguyên. Đâm càng gặp hướng này thì đi thấp suốt đường, tim tay cao 0,4. Theo tranh, tim tấm neo cao chừng 1,35 u (tôi ước từ hình), nên khe dưới xúc tu căng khá hẹp: lúc tay chui qua, xúc tu đó bị hích thẳng lên, hết võng và cao thêm 0,2 u.

## 5. Lúc không ra đòn

| Lúc | Động tác | Số |
|---|---|---|
| Thở | Khúc quấn dưới phồng trước, khúc giữa, rồi cổ. Vòng răng nới ra theo hơi thở | Vòng 2,8 giây: hít 1,2, giữ 0,2, thở 1,4. Phồng 3%, đầu nhô 0,06 u. Mỗi neo vỡ thì vòng ngắn đi 0,4 giây |
| Nhìn theo | Đầu quay trước, cổ theo sau, đế cổ trượt cuối cùng. Thân không xoay cả khối | Trễ 0,2 giây. Lệch dưới 6 độ thì chỉ đầu động. Lệch trên 60 độ thì đế cổ mới trượt |
| Xúc tu còn căng | Võng xuống giữa đường, căng lên theo hơi thở | Võng 0,25 u, lúc hít còn 0,15. Rung 0,03 u khi neo nguyên, 0,08 khi sắp vỡ |
| Xúc tu đã đứt | Vung chậm, không đều, đầu đứt lê gần sàn | Vòng 3 tới 4 giây, mỗi cái lệch nhịp. Trong 3 u quanh thân, cao dưới 1,5 |
| Phản lực lúc Đâm càng | Xúc tu phía sau vệt căng thẳng, xúc tu cùng phía chùng xuống | Võng 0 và 0,4 u ở cú chạm, về sau 0,3 giây |

Xúc tu vung lúc nghỉ không gây sát thương. Nó phải ở sát thân và chậm hẳn so với lúc dựng để người chơi không né nhầm.

## 6. Trúng đạn

| Trúng vào | Động tác | Số |
|---|---|---|
| Xúc tu căng, bằng Tether | Chỗ trúng lõm và bật ngang. Sóng chạy ra hai đầu. Tấm neo giật, vết rạn hiện quanh chỗ trúng | Lệch 0,35 u trong 0,05 giây, sóng 12 u mỗi giây, tắt sau 0,45 giây |
| Đầu, khi xúc tu trúng | Ngoảnh về chỗ trúng, răng khép, rồi quay lại người chơi | 25 độ trong 0,12 giây, về trong 0,5 giây. Nhiều nhất một lần mỗi 2,5 giây, giữa hai lần chỉ nghiêng 8 độ. Tether bắn mỗi 0,8 giây, ngoảnh hết cỡ mỗi phát thì thành co giật |
| Thân, vỏ | Tấm vỏ rung tại chỗ, chớp xám, tia nảy như hiện nay. Đầu không ngoảnh | Lõm 0,05 u, hết sau 0,15 giây. Phải nhìn ra là không ăn thua (luật 66) |
| Đang lấy đà hoặc đánh | Phần trúng đạn cộng lên trên, không cắt đòn, không xoay hướng tay | Đầu nghiêng nhiều nhất 8 độ |

## 7. Neo vỡ, xúc tu đứt (1,5 giây, không ra đòn)

| Giây | Xúc tu | Thân và đầu |
|---|---|---|
| 0 tới 0,08 | Khựng 5 khung như `hold_break` hiện có. Đứt sát tấm neo, một mẩu còn dính lại | Giật về phía đối diện 0,25 u |
| 0,08 tới 0,30 | Bật về thân như dây chun, cong ngược, đầu đứt vượt qua lưng | Vặn theo 20 độ, đầu bị kéo ngược |
| 0,30 tới 1,10 | Quất ba vòng nhỏ dần: 2,5 u, 1,8 u, 1,2 u | Đầu ngửa 35 độ, hàm mở 1,2, gầm từ 0,35 tới 1,0. Hai xúc tu còn lại căng hết |
| 1,10 tới 1,50 | Rơi xuống sàn một nhịp, rồi vào vung chậm | Đầu hạ về người chơi. Vòng quấn lỏng thêm một nấc và ở lại như vậy |

Neo vỡ có thể tới ở bất kỳ giây nào của đòn và hủy đòn đó. Tay chưa phóng thì rụt về trong 0,1 giây. Tay đang bay từ 0,1 giây cuối của lúc báo thì hất lên cao trên 1,2 rồi văng về, không được đập sàn, vì đòn đó không gây sát thương.

Neo thứ ba vỡ thì vào chuyển phase, theo mục 14.

## 8. Khựng hình và rung

| Lúc | Khựng | Rung |
|---|---|---|
| Đâm càng cắm vách | 4 khung (0,067 giây), chỉ Scrapmaw | Trụ, ba tấm neo và xúc tu căng rung 0,05 u trong 0,25 giây |
| Quật xúc tu đập sàn | 3 khung (0,05 giây), chỉ Scrapmaw | Như trên |
| Người chơi trúng một trong hai đòn | Thêm 2 khung, chỉ Scrapmaw | Không thêm |
| Neo vỡ | 5 khung cả màn, giữ như bản 143 | Không thêm |

- Đòn thường chỉ khựng Scrapmaw. Khựng cả màn mỗi 3 giây thì người đang né sẽ thấy điều khiển bị dính.
- Hết khựng thì hình đuổi kịp giờ đòn trong 0,05 giây, không lùi các mốc sau.
- Không rung màn ở cả hai đòn, trên máy tính lẫn điện thoại (GDM chốt 2026-12-29, vì Lead từng chóng mặt với camera bản 140). Sức nặng lấy từ khựng hình, bụi, trụ và xúc tu rung. Hợp với mục 7b của GDD.
- Bật Giảm chuyển động thì bỏ rung, run, thở và khựng. Lấy đà, đánh, thu vẫn giữ.

## 9. Bản tối thiểu của Quét càng

Mẫu chỉ cần đẹp hai đòn trên, nhưng ai đứng trong 4 u thì Scrapmaw quét, nên phải có bản chạy được. Dùng cùng càng, cùng khớp:

- 0 tới 1,10: càng kéo hết về một mép nón, cong ngược, thân vặn theo 35 độ, đầu cúi. Nón còn xoay theo người chơi thì cả dáng xoay theo.
- 1,10 tới 1,24: ghìm. 1,24 tới 1,36: quạt đủ 120 độ, móng trễ sau khuỷu 15 độ, móng cách tâm 4 u, tim tay cao 0,5. Đòn trúng ở 1,32, lúc càng đang qua giữa nón.
- Khựng 3 khung ở cuối cú quạt. 1,60 tới 2,40: văng quá đà 20 độ rồi rút vào gầm.

## 10. Phép kiểm

| # | Phép kiểm | Đạt khi |
|---|---|---|
| 1 | Chỗ của ngọn lúc mô phỏng tính trúng (0,02 giây sau khi hết báo), 36 hướng | Cách vách không quá 0,3 u |
| 2 | Tay từ dọc 2,6 u trở ra, suốt pha Đánh | Tim tay lệch khỏi tim vệt không quá 0,15 u, cao không quá 0,45 |
| 3 | Mép hình của tay so với vệt trên màn, suốt pha Đánh | Trồi ra không quá 0,15 u |
| 4 | Người đứng ngoài vệt | Không hình tay nào quét qua người trong pha Đánh |
| 5 | Lúc ghìm, hai đòn đặt cạnh nhau, tô đen, cỡ điện thoại | Phân biệt được đâm hay quật và hướng đánh |
| 6 | Độ dài tay | Không quá 9,7 u, không đoạn nào giãn quá 10% |
| 7 | Tay so với trụ và xúc tu còn căng | Không xuyên qua nhau |
| 8 | Neo vỡ ở mỗi 0,1 giây của từng đòn | Không cú đập sàn nào sau khi đòn bị hủy |
| 9 | Bật và tắt mẫu, cùng một chuỗi phím | Oxy, giờ trúng, độ bền neo giống hệt nhau |

## 11. Đề xuất cho GDM

Không số nào của đòn cần đổi để làm mẫu. Cú phóng 0,08 giây trông giả là số của hình 2D, không phải luật. Tay phóng sớm 0,1 giây không làm đòn trúng sớm hơn: người rời vệt trước giây trúng vẫn thoát.

Để sau khi Lead xem mẫu, vì có đổi mô phỏng: trúng Quật xúc tu thì người bị đẩy dọc vệt ra phía vách, trong khi roi đập từ trên xuống. Đề xuất đẩy ngang ra khỏi vệt, về phía người đang đứng lệch.

## 12. Thứ tự làm

1. Thân quấn, đầu nhìn theo, thở, ba xúc tu căng. Đủ cho ảnh khối thô ở cửa duyệt 1.
2. Đâm càng, rồi Quật xúc tu. Làm đúng mốc giây trước, bụi và mảnh sau.
3. Trúng đạn, neo vỡ.
4. Quét càng bản tối thiểu, xúc tu lăn sát sàn.

# Phần hai: phase 2 (GD-169)

Từ mục 13 trở đi là phase 2, viết theo `../../../docs/knowledge/indie/dong-tac-3d-7-buoc.md`. Luật ở `../gdd/he-thong/combat-driftlife.md` 2.12, luật 67 tới 72a. Giờ báo, vùng trúng, vùng va chạm không đổi. Mọi số là PROPOSED và chỉ là hình.

## 13. Cơ thể và quy ước phase 2

Số đo của Art trong `so-do-pha-2.json`, commit `f5227e67`, nhân hệ số `phong` 1,2 như phase 1. Mọi số trong bảng này đã nhân sẵn. Ảnh đích: `pha-2-anh-dich.png`.

| Bộ phận | Số | Hệ quả |
|---|---|---|
| Dài thân, từ miệng tới chót đuôi | 7,4 u. Phase 1 dài 17,2 u | Lúc rời tổ thân phải co lại còn hơn hai phần năm và phình ra (mục 14) |
| Bán kính thân chỗ to nhất | 1,30 u. Phase 1 là 1,03 | Cùng một con, co ngắn thì mập ra |
| Bán kính miệng | 1,08 u, bằng phase 1 | |
| Mũi đầu | Trước tâm 2,8 u | Vùng va chạm chỉ 2 u, nên lúc lao hình phải lùi 0,6 u |
| Chót đuôi, dáng rình | Sau tâm 2,7 u, cao 4,4 u, cong lên và lệch về phía C3 1,3 u | Đuôi dài 4 u tính từ hông, duỗi ra thì với tới 4,9 u sau tâm |
| Càng C1, C2, C3 | Dài 4,2, 3,6, 4,1 u, bắp dày 0,82 u | C1, C2 với tới vách lúc hãm, C3 thì không |

**Trục.** *dọc* dương là về phía mặt nó, *ngang* dương là phía C1, *cao* tính từ sàn. Gốc là tâm thân của mô phỏng. Chỗ móng tựa giữa bước lúc rình: C1 (2,2, 2,4, 0), C2 (2,7, -1,5, 0), C3 (1,1, -2,8, 0). Móng chìa ra trước như ảnh đích, để nhìn từ camera không bị cụt. Vai: C1 (0,5, 0,7, 2,3), C2 (0,7, -0,6, 1,9), C3 (-0,3, -0,7, 2,0).

**Tựa và quăng.** Mỗi bảng ghi rõ từng bộ phận:

- **TỰA**: dùng IK. Móng đứng yên trên sàn hay vách, thân di chuyển quanh nó. Trượt không quá 0,05 u.
- **quăng**: dùng FK, dẫn từ gốc. Khớp xa trễ hơn khớp gần:

| Chuỗi | Trễ so với gốc |
|---|---|
| Càng: vai, khuỷu, cổ móng, ngón | 0, 0,04, 0,08, 0,11 giây |
| Đuôi: hông, một phần ba, hai phần ba, chót | 0, 0,06, 0,12, 0,18 giây |
| Cổ, đầu, hàm | 0, 0,05, 0,08 giây |
| Gai lưng | 0,05 giây sau chỗ thân mang nó |

Lúc nào cũng phải có ít nhất hai chỗ tựa, trừ khi đang lao và đang dội.

**Giới hạn khớp**

| Khớp | Từ | Tới |
|---|---|---|
| Thân, mỗi đốt cong | -18 độ | 18 độ |
| Thân co giãn | 0,85 | 1,1 |
| Cổ cúi, ngửa | Cúi 40 độ | Ngửa 60 độ |
| Vai càng, ra trước và ra sau | Sau 70 độ | Trước 100 độ |
| Khuỷu | 20 độ | 150 độ |
| Đuôi, mỗi đốt | 25 độ mỗi bên | |
| Hàm | 0,75 | 1,25 |

**Giờ.** T tính từ lúc bắt đầu báo. Luật 72a cộng tới 0,25 giây vào giờ báo: phần cộng dồn hết vào đoạn lấy đà, các mốc từ lúc ghìm trở đi tính ngược từ lúc hết báo.

**Quay mặt.** Mô phỏng xoay mặt tức thì lúc khóa hướng. Hình quay tới vệt trong 0,35 giây đầu bằng hai bước càng, dù phải quay cả 180 độ. Vệt báo vẫn hiện ngay.

**Đuôi gặp vách hay trụ** thì cong lên hoặc bẻ về phía trống, không xuyên qua.

## 14. Rời tổ (2 giây, miễn sát thương)

Ý chính: vẫn là con rắn đang quấn, nó tháo mình ra khỏi trụ rồi co lại thành con thú. Không đổi khối, không mờ chéo. Ba luật giữ cho nó liền:

1. **Thân đi theo vết của đầu.** Mỗi điểm trên thân đi lại đúng đường đầu đã đi, trễ theo khoảng cách tới đầu. Vòng quấn tự tháo từ trên xuống, không cần diễn riêng.
2. **Co ngắn thì phình ra, như giun.** Dài 17,2 xuống 7,4 u, bán kính 1,03 lên 1,30 u, cùng một lúc. Ngấn da dồn lại dày hơn, không cắt bớt đuôi. Ở cỡ thật thì thể tích chỉ còn hai phần ba, nên lúc đáp nó phồng 1,15 lần cho vừa đủ thể tích, rồi gầm tống hơi ra mà xẹp về cỡ thật.
3. **Đuôi rời trụ sau cùng.** Khúc dưới siết trụ làm điểm tựa để hất đầu đi.

Mô phỏng giữ thân ở tâm trụ tới giây 2,00 rồi đặt sang chỗ cách tâm trụ 3,2 u về phía cửa. Hình phải tới đúng chỗ đó trước giây 2,00.

| Giây | Đầu và thân trên | Khúc dưới và đuôi | Càng và xúc tu | Hiệu ứng |
|---|---|---|---|---|
| 0 tới 0,08 | Khựng theo `hold_break` | **TỰA** cả vòng quấn vào trụ | Xúc tu cuối đứt sát neo | Như mục 7 |
| 0,08 tới 0,35 | Giật về phía đối diện neo vừa đứt 0,3 u | **TỰA** vào trụ, vòng nảy lỏng 6% | Xúc tu cuối quăng về | Không |
| 0,35 tới 0,75, nén | Đầu rụt xuống phía sau trụ, xa cửa. Hàm khép 0,75 | **TỰA**, siết vào 10% | Ba xúc tu đứt rút vào thân, chỉ còn ba gốc cụt. Gốc phình 1,2 lần rồi xẹp | Trụ kêu, bụi rơi. Bóng bắt đầu loang ở chỗ sắp đáp |
| 0,75 tới 1,10, tháo | Đầu bật lên qua đỉnh trụ, cao nhất 5 u, vòng sang phía cửa. Thân chạy theo vết | **TỰA** khúc dưới, trượt quanh trụ một phần tư vòng | Càng còn ép dưới bụng | Trụ và ba tấm neo gãy rung |
| 1,10 tới 1,30, đổ | Đầu lao xuống về phía cửa. Thân bắt đầu co ngắn | Khúc dưới tuột khỏi trụ, rời hẳn ở 1,30 | C2, C1, C3 bung ra lần lượt ở 1,15, 1,20, 1,25, quăng | Đổi tranh trụ sang `CORE_phong` ở 1,30 |
| 1,30 tới 1,50, đáp | Ngực dằn xuống, lún 0,25 u ở 1,42. Co xong ở 1,50, lúc đó cả con phồng 1,15 lần | Đuôi quăng qua đầu trụ, rơi về sau, bẻ thêm 0,7 u về phía C3 để không chạm trụ | C2 chạm sàn 1,30, C1 1,34, C3 1,38, rồi cả ba **TỰA** | Bụi vòng quanh mỗi móng. Đồ trong phòng nảy |
| 1,50 tới 1,75, vươn | Thân trước dựng 30 độ, giữ cỡ 1,15. Đầu chĩa vào người chơi, hàm 1,25, gầm | Đuôi quất xuống sàn ở 1,55 rồi **TỰA** | **TỰA** C2, C3. C1 giơ cao 3,5 u, quăng | Sóng bụi từ miệng ra |
| 1,75 tới 2,00, hạ | Xẹp về cỡ 1 theo tiếng gầm, hạ thấp vào dáng rình | Đuôi nhấc, về vẫy chậm | C1 cắm sàn ở 1,90, **TỰA** cả ba | Bóng thu về cỡ thật |

## 15. Rình (giữa các đòn)

Bay đuổi 2,4 u mỗi giây. Hình là bò sát sàn chứ không trôi: càng bám và kéo thân đi.

| Bộ phận | Động tác | Số |
|---|---|---|
| Thân | Hạ thấp, bụng cách sàn 0,25 u, lưng gồ. Nhấp nhô theo mỗi lần một càng kéo | Lên xuống 0,08 u, nghiêng 4 độ về phía càng đang nhấc |
| Càng | Từng cái một: C2, C1, C3. Hai cái kia luôn **TỰA** | Vòng 0,9 giây: tựa 0,6, nhấc và đưa tới 0,3. Mỗi bước 1,45 u. Cao nhất 0,5 u |
| Nhịp bước theo quãng đi | Đứng thì không bước, đi nhanh hơn thì vòng ngắn lại. Không chạy theo đồng hồ | Bước dài đúng bằng quãng thân đi trong lúc tựa |
| Đầu | Bám người chơi, giữ yên trên màn trong khi thân nhấp nhô | Trễ 0,15 giây. Nhanh nhất 240 độ mỗi giây. Nhô không quá 0,03 u |
| Hàm | Răng nghiến lệch nhau giữa hai vòng | 0,9 tới 1,0, vòng 1,6 giây |
| Đuôi | Cong lên như ảnh đích, chót vẽ hình số tám chậm, quăng | Vòng 2,4 giây, ngang 0,9 u, cao 0,4 u |
| Thở | Phồng từ ngực ra đuôi | Vòng 2 giây, 3%. Lõi còn hai nấc trở xuống thì 1,4 giây, 5% |

Dừng quá 1 giây thì C1 cào sàn tại chỗ: nhấc 0,3 u, kéo về 0,6 u trong 0,35 giây, để lại vệt xước mờ dần.

## 16. Cú hãm (báo 1,25 giây)

Dáng nhận ra: **thân thấp, càng dang, miệng ngậm**. Khác cú đâm ở chỗ không gầm, không lùi.

| T (giây) | Thân | Đầu, hàm | Càng | Đuôi |
|---|---|---|---|---|
| 0 tới 0,35, quay | Quay về vệt | Tới trước thân 0,1 giây. Hàm 0,85 | Hai bước xoay, luôn hai cái **TỰA** | Quăng, trễ ra ngoài vòng quay |
| 0,35 tới 0,95, co | Co 0,88, hạ 0,25 u, hai khúc cong chữ S 14 độ mỗi đốt | Rụt về 0,4 u, cúi 10 độ | **TỰA** cả ba, dang rộng thêm 0,3 u, móng bấu | Cuộn về bên C3 |
| 0,95 tới 1,15, ghìm | Đứng yên, run 0,03 u | Khóa thẳng vệt, hàm 0,75 | **TỰA** | Đứng yên |
| 1,15 tới 1,25, đạp | Duỗi ra 1,0, chồm tới 0,3 u | Dẫn trước, hàm mở 1,1 | **TỰA**, duỗi thẳng, rời sàn đúng 1,25. C3 rời sau cùng | Bắt đầu duỗi |

| Lao, giây tính từ hết báo | Động tác |
|---|---|
| Suốt đường lao | Thân thẳng 1,08, hình lùi 0,6 u để mũi đầu trùng mép va chạm. Không chỗ nào tựa. Càng dang ngang rồi quăng ra sau. Đuôi lượn sóng, biên 0,35 u, 4 nhịp mỗi giây |
| Còn 1,7 u tới chỗ dừng, chừng 0,12 giây | C1, C2 vung ra trước. Tính trước chỗ dừng: tâm thân cách vách hay trụ 3,5 u |
| Chạm | Mô phỏng dừng tức thì. C1, C2 chạm vách ở cao 1,2 và 0,8 u, đúng lúc đó, rồi **TỰA** vào vách. C3 cắm sàn phía sau, **TỰA** |
| 0 tới 0,15 sau khi dừng | Thân còn trôi tới 0,35 u rồi bị càng đẩy lại. Khuỷu gập từ 30 tới 95 độ. Đầu còn cách vách ít nhất 1 u |
| 0,15 tới 0,40 | Đuôi văng quá sang bên 40 độ, kéo hông xoay theo. Càng rời vách ở 0,30 |

Hết đường 14 u mà chưa gặp vách, hoặc sượt trụ mà dừng, thì cả ba càng cắm sàn, để ba vệt cào dài 0,8 u. Cú hãm hai hồi 1 giây: thêm 0,6 giây lắc đầu, đầu quay lại người chơi trước rồi thân theo.

## 17. Cú đâm vách (báo 1,4 giây)

Dáng nhận ra: **lùi, dựng cao, gầm**. Mô phỏng lùi thân ngay từ T 0 với 5 u mỗi giây cho tới khi đủ 4 u đà, lâu nhất 0,8 giây. Càng phải bò lùi theo đúng quãng đó.

| T (giây) | Thân | Đầu, hàm | Càng | Đuôi |
|---|---|---|---|---|
| 0 tới 0,80, lùi và gầm | Quay về vệt trong 0,35. Dựng ngực 20 độ. Không cần lùi thì đứng tại chỗ dựng 30 độ | Ngửa 35 độ, hàm 1,25 từ 0,15 tới 0,75, gầm | Bò lùi, bước 0,2 giây, luôn hai cái **TỰA**. Móng cào sàn để vệt | Quăng về trước, cụp xuống |
| 0,80 tới 1,15, cuộn | Hạ hẳn 0,45 u, co 0,85, cong chữ S 18 độ mỗi đốt | Rụt 0,7 u, cúi 20 độ, hàm khép 0,75 | **TỰA** C1, C2 ngang ngực. C3 lùi ra sau làm bàn đạp, **TỰA** | Quấn sát hông |
| 1,15 tới 1,30, ghìm | Đứng yên hẳn, không run. Im sau tiếng gầm là lúc đáng sợ nhất | Trán chĩa vệt | **TỰA** | Đứng yên |
| 1,30 tới 1,40, đạp | Duỗi 1,05, chồm 0,3 u | Dẫn trước, trán cúi, răng vẫn khép | C3 đạp cuối cùng, rời sàn 1,40 | Duỗi thẳng |

**Lao:** cả ba càng ép sát thân, khác hẳn cú hãm. Thân thẳng như mũi khoan, lăn 15 độ. Hình lùi 0,6 u.

**Húc.** Mốc 0 là lúc mô phỏng tính chạm. Từ giây này thân dội 2,8 u trong 0,3 giây, lõi lộ 5 giây.

| Giây | Thân | Đầu | Càng, đuôi | Ngực và lõi |
|---|---|---|---|---|
| 0 tới 0,08, khựng | Dồn 0,85. Sóng dồn chạy từ cổ xuống hông | **TỰA** trán vào vách, bẹp 12%, không hở. Đường lao xiên thì ngoặt vuông góc với vách | Càng văng ra trước vì đà, quăng. Đuôi vẫn lao tới, nhổng cao | Vỏ nứt theo đường giữa |
| 0,08 tới 0,34, dội | Bay ngược, cao nhất 0,6 u. Văng xoay quanh trục đứng theo chiều ngắn hơn, cho ngực về phía camera | Quăng, ngật ra sau 50 độ | Quăng, xòe | Hai mảnh vỏ bật ở 0,12, mở hết 64 độ ở 0,32 |
| 0,34 tới 0,55, ngồi phịch | Hông chạm sàn ở 0,34, **TỰA**. Thân trên ngả quá ra sau 15 độ rồi về dáng `thanMoNguc` | Tới sau thân 0,08 giây, gục rồi ngửa | Đuôi đập sàn 0,42, **TỰA**. C2 chạm sàn 0,46, **TỰA**. C1, C3 rơi xuống dáng `cangMoNguc` ở 0,50, 0,55 | Lõi thấy trọn từ 0,38 |
| 0,55 tới 4,50, choáng | Ngồi dựng, **TỰA** hông và đuôi. Đảo người vòng tròn 4 độ, vòng 1,6 giây | Lắc 12 độ, chậm hơn thân nửa nhịp | C2 **TỰA**. C1, C3 buông, ngón co giật mỗi 0,9 giây | Lõi đập 1 nhịp mỗi giây, hai giây cuối nhanh dần tới 3 |
| 4,50 tới 5,00, tỉnh | Gập về trước, đổ sấp trên càng ở 4,85 | Lắc mạnh hai cái, rồi khóa vào người chơi | C1 bấu sàn 4,70, C3 4,80, **TỰA** cả ba. Đuôi nhấc khỏi sàn 4,75 | Vỏ rung, khép dần tới một nửa |
| 5,00 | Vào đòn khép | Nhìn người chơi | **TỰA** cả ba | Vỏ sập trong 0,15 giây |

- **Ngực và camera.** Dáng đích là dáng mở ngực của Art: ngồi dựng, ngửa ra sau, trộn từng mốc từ dáng rình sang. Từ 0,38 tới 4,50, tính trên mặt bằng, ngực lệch khỏi hướng về camera nhắm tới 35 độ trở xuống, không quá 50 độ, dù húc vách nào. Art đo trên khối (`do_loi.py`): lệch 20 độ thấy 95% lõi, 40 độ 91%, 50 độ 86%, 60 độ 77%, 90 độ 34%. Số này chưa tính trụ lõi và người chơi đứng trước.
- **Lõi khớp chỗ bắn.** Vùng trúng là vòng 1,6 u quanh tâm thân trên sàn, còn lõi trên hình cao chừng 2,5 u. Chỉ chuột đúng vào lõi thì điểm trên sàn lùi ra sau 2,5 u, và chỉ 44% số hướng đứng là bắn trúng. Vì vậy có luật 66d: **con trỏ nằm trên hình thân, đầu hay ngực thì tính là ngắm vào tâm thân**, Dev 3 làm ở bản 146. Màn chạm và tay cầm ngắm theo hướng nên không bị. `CAO_LOI` trong `hieu-ung-song.mjs` đang là 0,67, đổi theo chỗ lõi thật.
- **Húc trụ** thì như trên, trụ rung mạnh gấp đôi. Vướng trụ hay vách khi dội thì dừng sớm, vẫn xoay đủ.
- **Trúng người** thì không có đoạn này: ba càng cắm sàn hãm tại chỗ, hồi 1 giây như cú hãm hai, vỏ không nứt.

## 18. Lõi rạn một nấc và khép vỏ

Lõi rạn thì vỏ khép ngay, và đòn khép bắt đầu báo ngay bước đó. Vì vậy phần đổ sấp chạy chồng lên 0,35 giây đầu của đòn khép.

| Giây | Lõi và vỏ | Thân, đầu | Càng, đuôi |
|---|---|---|---|
| 0 tới 0,05 | Khựng 3 khung, chỉ Scrapmaw. Lõi chớp, vết rạn mới chạy từ chỗ trúng ra mép | Gập người ôm ngực 10 độ | Càng co về ngực |
| 0,05 tới 0,20 | Hai mảnh vỏ sập, mảnh bên trái trước 0,03 giây. Mảnh vỏ vụn văng | Đầu ngửa, rít, hàm 1,2 | C1, C2 che trước ngực |
| 0,20 tới 0,35 | Khe giữa hai mảnh lọt sáng, càng rạn nhiều càng rộng | Gập về trước, đổ sấp | C2, C1 bấu sàn, **TỰA**. Đuôi nhấc, quăng theo |

| Nấc đã rạn | Lõi | Khe vỏ lúc khép | Dáng rình đổi gì |
|---|---|---|---|
| 1 | Một vết từ mép vào giữa | 0,05 u | Không |
| 2 | Ba vết, giao ở giữa | 0,1 u, sáng nhấp nháy | Thở nhanh, đầu thấp hơn 0,2 u. Từ đây có hai cú hãm |
| 3 | Vỡ mặt, mảnh lơ lửng quanh lõi | 0,18 u, tia sáng lọt ra | C3 lê, nhấc chậm hơn hai càng kia. Thân nghiêng 5 độ |

Hết 5 giây mà chưa rạn nấc nào thì khép theo dòng 4,50 tới 5,00 ở mục 17.

## 19. Đâm càng phase 2 (báo 1 giây)

Luôn dùng C1. Mốc giây, khựng, ghim, rút giữ y như mục 3, chỉ khác chỗ lấy lực: không còn trụ để siết, nên lực đi từ hai càng cắm sàn, qua hông xoay, ra vai C1.

| T (giây) | Thân | C2, C3, đuôi | C1 |
|---|---|---|---|
| 0 tới 0,35 | Quay về vệt, hạ 0,15 u | C2 bước lên, C3 bước ra sau, rồi **TỰA** cả hai | Rời sàn |
| 0,35 tới 0,70, lấy đà | Hông xoay ngược 30 độ, vai C1 kéo ra sau. Đầu vẫn nhìn vệt | **TỰA**. Đuôi đặt xuống sàn làm chỗ tựa thứ ba | Khuỷu ở (-0,7, 1,9, 2,7). Móng ở (0,9, 1,7, 2,1), chĩa vệt. Nếp da dồn ở bắp tay, bắp phình 1,25 lần |
| 0,70 tới 0,88, ghìm | Đứng yên | **TỰA** | Lùi 0,2 u, run 1,5 độ, ngón chụm |
| 0,88 tới 1,00, phóng | Hông xoay trả, vượt 15 độ | **TỰA**, C3 duỗi thẳng đẩy sàn | Nếp da bung, tay dài ra và thon từ 0,82 còn 0,55 u |
| 1,00 tới 1,75 | Như mục 3 | **TỰA** tới hết ghim. Lúc giằng thân bị kéo tới 0,3 u | Cắm, khựng 4 khung, ghim, giằng, rút |

**Với tới đâu.** Vệt dài tới 14 u, nhưng tay chỉ với tới 10,7 u kể từ tâm thân. Trong 4399 cú của sim, người chơi đứng xa nhất 9,9 u, nên móng luôn vượt qua chỗ người đứng.

- Vách gần hơn 10,7 u (60% số cú): móng cắm vách như phase 1.
- Vách xa hơn: móng cắm sàn ở 10,7 u, từ đó một đường nứt sàn chạy tiếp tới hết vệt, xong ở giây 1,02. Phần vệt không có tay vẫn gây sát thương, đường nứt để người chơi thấy điều đó.

**Trụ nằm trên vệt.** Đây là ca hay gặp, vì nấp sau trụ thì nó đâm càng thay vì lao. Tim vệt cách tâm trụ dưới 1,5 u thì tay vắt qua đỉnh trụ: vồng lên cao 3,3 u ở chỗ trụ, rồi đập xuống sàn phía sau. Chỗ tay phải nằm sàn là từ trước trụ trở vào và từ sau trụ trở ra. Đường vồng tốn thêm chừng 3 u tay nên tay với ngắn đi, phần còn lại của vệt do đường nứt phủ.

## 20. Quét đuôi (báo 1 giây)

Vùng trúng là cả vòng 3,6 u quanh tâm thân, trúng cùng lúc ở 1,02. Đuôi chỉ phủ được một phía, nên cả con quay **200 độ**: đuôi quét nửa sau, C1 và đầu quét nửa trước. Vậy là kín vòng mà không phải quay tít.

| T (giây) | Thân | Chỗ tựa | Đuôi, C1 |
|---|---|---|---|
| 0 tới 0,30 | Đổ sấp nếu vừa lộ lõi (mục 18) | C2, C3 | Đuôi hạ từ dáng cong lên xuống sát sàn, về thẳng sau |
| 0,30 tới 0,75, vặn | Xoay ngược chiều sắp quay 40 độ, hạ 0,3 u. Gai lưng dựng | **TỰA** cả ba | Đuôi quấn sát thân, chót kề hông. C1 bấu sàn |
| 0,75 tới 0,92, ghìm | Đứng yên, đầu ngoái lại nhìn người chơi | **TỰA** | Chót đuôi run |
| 0,92 tới 1,12, quét | Quay 200 độ, hông trước, ngực sau 0,04 giây | **TỰA** một mình C2, cắm cách tâm 0,6 u làm trụ xoay. C3 nhấc | Đuôi duỗi ra, chót ở 3,6 u, cao 0,4 u, trễ sau hông 35 độ. C1 xòe, móng ở 3,6 u |
| 1,12 tới 1,17, khựng | 3 khung | C2, rồi C3 chạm sàn, **TỰA** | Đuôi còn trên sàn |
| 1,17 tới 1,30 | Xoay thêm 15 độ | **TỰA** C2, C3 | Đuôi trượt trên sàn |
| 1,30 tới 1,80, thu | Về 0, hạ vào dáng rình | C1 cắm sàn 1,45, **TỰA** cả ba | Đuôi văng quá 30 độ, nhấc lên, thả lỏng |

Bụi và mảnh sàn bật thành vòng tròn ở 3,6 u, chạy theo chót đuôi và móng C1.

## 21. Trúng đạn phase 2

| Trúng vào | Động tác |
|---|---|
| Vỏ đang khép, thân, càng | Như mục 6: chỗ trúng rung 0,05 u, tia xám, không ngoảnh đầu |
| Lõi đang lộ | Chớp trắng theo GD-165. Ngực giật 0,15 u ra xa người bắn trong 0,05 giây, về trong 0,2. Càng và đuôi giật theo, trễ như bảng ở mục 13. Đầu co 10 độ |
| Tether bắn mỗi 0,8 giây | Mỗi phát một lần giật, biên giảm 40% từ phát thứ ba liền nhau, để không thành co giật |

## 22. Chết (1,5 giây)

Nấc cuối luôn vỡ lúc lõi đang lộ, nên nó thường đang ngồi dựng, ngực mở. Đồ rơi ra ngay ở giây 0, va chạm tắt ngay.

| Giây | Lõi và vỏ | Thân, đầu | Càng, đuôi |
|---|---|---|---|
| 0 tới 0,10 | Khựng cả màn 6 khung, theo `hold_death` | Đứng hình | Đứng hình |
| 0,10 tới 0,30 | Lõi vỡ, tinh thể văng. Hai mảnh vỏ bật rời khỏi ngực | Ưỡn cong hết cỡ, **TỰA** hông và đuôi. Hàm 1,25, không tiếng | C1, C3 duỗi thẳng cứng, xòe. C2 **TỰA** |
| 0,30 tới 0,95 | Khoang ngực tắt dần từ giữa ra | Rũ từ đầu tới đuôi: cổ 0,30, vai 0,45. Đổ nghiêng về phía C3, sườn chạm sàn 0,72, đầu 0,80, mỗi chỗ lún 0,08 u rồi **TỰA** | C3 gập dưới thân 0,65. C1 vắt qua người 0,86. C2 trượt ra 0,78. Đuôi duỗi ra sàn 0,95 |
| 0,95 tới 1,50 | Đốm đỏ và khe sáng tắt lần lượt từ đuôi lên | Hơi thở cuối: ngực xẹp 6% từ 1,00 tới 1,35. Hàm trễ xuống 0,9 | Ngón móng duỗi ra ở 1,30, rồi yên |

**Xác** giữ đúng dáng giây 1,50, không đổi khối. Ngực rỗng quay về camera, hạch rơi nằm trên sàn trước ngực, không bị càng hay đuôi che. Xác không chặn người, không chặn đạn.

**Chết khi chưa ngồi xong**, ví dụ Rifle phá nấc cuối lúc đang dội: đoạn 0,10 tới 0,30 chạy cùng lúc với phần dội còn lại, rồi vào như thường. Bảng cheat hạ thẳng thì thân sụp tại chỗ, đổ nghiêng trong 0,3 giây rồi rũ.

## 23. Khựng hình và rung phase 2

| Lúc | Khựng | Rung vật trong phòng |
|---|---|---|
| Đáp sàn lúc rời tổ | 4 khung, chỉ Scrapmaw | Trụ và đồ trong phòng, 0,08 u trong 0,3 giây |
| Càng chống vách ở cú hãm | 2 khung | Chỗ càng chạm, 0,03 u trong 0,15 giây |
| Húc vách, húc trụ | 5 khung | Trụ và đồ trong phòng, 0,1 u trong 0,4 giây |
| Đâm càng, quét đuôi | 4 và 3 khung | 0,05 u trong 0,25 giây |
| Lõi rạn | 3 khung | Không |
| Chết | 6 khung cả màn, đã có | Không |

Không rung màn ở bất kỳ đòn nào. Riêng rung lúc đổi phase giữ theo mục 7b của GDD. Bật Giảm chuyển động thì bỏ khựng, run, thở, nhấp nhô, vẫy đuôi. Mọi dáng lấy đà, lao, húc, ngồi mở ngực vẫn giữ.

## 24. Nối động tác

| Từ | Sang | Cách nối |
|---|---|---|
| Hết hồi | Đòn kế | Trộn 0,15 giây. Móng đang tựa thì giữ nguyên chỗ, không trượt theo dáng mới |
| Cú hãm | Cú đâm | Đầu quay lại người chơi ngay trong 0,40 giây hồi, thân theo sau |
| Lộ lõi | Đòn khép | Phải sấp và có hai càng tựa trước T 0,35 |
| Bất kỳ | Chết | Cắt ngay ở giây 0, trộn 0,05 giây |

Bảng xếp theo số lần gặp trong sim, để biết chỗ nối nào phải đẹp nhất: đâm càng sang cú hãm, cú đâm sang đâm càng, cú hãm sang cú đâm, cú hãm sang cú hãm, cú đâm sang quét đuôi, quét đuôi sang cú hãm. Sáu chỗ nối này chiếm gần 90% số lần.

## 25. Phép kiểm phase 2

| # | Phép kiểm | Đạt khi |
|---|---|---|
| 1 | Móng đang TỰA, mọi động tác, 60 Hz | Trượt không quá 0,05 u. Riêng C2 lúc quét đuôi không quá 0,15 u |
| 2 | Số chỗ tựa | Ít nhất hai, trừ lúc lao, dội, đang rơi ở rời tổ, và một lúc quét đuôi |
| 3 | Khớp nhảy giữa hai khung 60 Hz | Không quá 25 độ. Riêng phóng càng, quét đuôi, húc không quá 45 |
| 4 | Rời tổ: độ dài thân và thể tích từng khung | Không nhảy quá 5% một khung. Lúc đáp thể tích lệch phase 1 không quá 10%. Cùng một khối từ đầu tới cuối |
| 5 | Tâm hình so với tâm mô phỏng | Rời tổ: lệch dưới 0,1 u ở giây 2,00. Các đòn: chỉ lệch đúng quãng lùi và chồm ghi trong bảng |
| 6 | Cú hãm, 200 cú khắp phòng | Đầu còn cách vách ít nhất 1 u. C1 hoặc C2 chạm vách trong 0,03 giây kể từ lúc dừng |
| 7 | Húc, 36 hướng, bốn vách và trụ | Trán cách vách không quá 0,05 u ở giây 0 |
| 8 | Lộ lõi, 36 hướng húc | Trên mặt bằng, ngực lệch camera không quá 50 độ. Con vật tự che lõi không quá 15%. Chỉ chuột vào lõi từ 36 hướng đứng thì phát nào cũng trúng |
| 9 | Đâm càng, 36 hướng, ở 20 chỗ đứng | Tay hoặc đường nứt phủ hết vệt lúc 1,02. Không xuyên trụ. Tay không dài quá 10,7 u từ tâm |
| 10 | Quét đuôi lúc 1,02 tới 1,12 | Đuôi, C1 và đầu cộng lại đi qua đủ 360 độ ở bán kính 3 tới 3,6 u |
| 11 | Ghìm của bốn đòn, tô đen, cỡ điện thoại | Phân biệt được cú hãm với cú đâm, và cả hai với đâm càng, quét đuôi |
| 12 | Bật và tắt 3D, cùng chuỗi phím | Oxy, giờ trúng, giờ lộ, độ bền giống hệt |

## 26. Thứ tự làm phase 2

1. Cú đâm vách, húc, ngồi mở ngực lộ lõi. Đây là cảnh Lead đòi và là lúc người chơi nhìn kỹ nhất.
2. Rình và cú hãm.
3. Rời tổ.
4. Đâm càng, quét đuôi.
5. Rạn nấc, khép vỏ, chết.

**Hai chỗ cần GDM soi kỹ trong clip:** tay C1 dài gấp gần hai lần rưỡi khi phóng, và thân co còn hơn hai phần năm lúc rời tổ. Cả hai dễ trông như cao su nếu nếp da không dồn và bung theo.
