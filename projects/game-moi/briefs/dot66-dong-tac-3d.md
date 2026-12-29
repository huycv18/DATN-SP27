# Đợt 66: bảng động tác 3D của Scrapmaw (GD-163)

Người viết: gd-combat, 2026-12-29. Người dùng: Dev dựng mẫu, Art Lead vẽ bảng góc nhìn. Đề: `dot66-driftlife-muot-boss-3d.md` phần B. Luật đòn: `../gdd/he-thong/combat-driftlife.md` 2.12.

Bảng này thay phần hình pha 1 của `dot57-dong-tac-scrapmaw.md`. Pha 2 vẫn theo dot57 cho tới khi Lead xem mẫu. Mọi số ở đây là PROPOSED và chỉ là hình: không đổi thời gian báo, vùng trúng, Oxy, độ bền.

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

Neo thứ ba vỡ thì vào chuyển pha. Mẫu chưa có pha 2, nên đổi sang bản 2D ngay lúc gầm, giấu chỗ đổi sau lớp bụi `boss:phase`.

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

## 13. Đâm vách và lộ lõi (pha 2, GD-164)

Chưa nằm trong mẫu pha 1. Ghi trước để rig pha 2 có đủ khớp. Luật ở `../gdd/he-thong/combat-driftlife.md` 69 tới 69g.

**Lấy đà** 1,4 giây, phải khác hẳn cú hãm ngay từ 0,2 giây đầu:

| Giây | Động tác |
|---|---|
| 0 tới 0,2 | Đầu ngửa, hàm mở 1,2, gầm. Ba càng ép sát thân |
| 0,2 tới 0,8 | Lùi thẳng ra sau tới khi đủ 4 u đà. Thân cuộn chữ S sâu gấp rưỡi cú hãm, đuôi quấn sát |
| 0,8 tới 1,4 | Ghìm yên, đầu hạ xuống chĩa đúng vệt, răng khép |

**Húc và lộ lõi.** Mốc 0 là lúc mô phỏng tính chạm:

| Giây | Thân và đầu | Ngực và lõi | Hiệu ứng |
|---|---|---|---|
| 0 tới 0,08 | Khựng 5 khung, chỉ Scrapmaw. Đầu bẹp vào vách, không hở. Thân dồn ngắn 15%, sóng chạy từ đầu xuống đuôi | Vỏ nứt | Mảnh vách, bụi, tiếng nặng. Không rung màn |
| 0,08 tới 0,38 | Dội ngược 2,8 u, tới nơi đúng cùng lúc với mô phỏng (0,3 giây) hoặc trễ không quá 0,1 giây. Thân xoay quanh trục dọc và ngửa lên, đầu ngật ra sau | Hai mảnh vỏ bung trong 0,2 giây | Mảnh vỏ văng |
| 0,38 tới 0,6 | Lưng chạm sàn, nảy một nhịp thấp | Lõi lộ hẳn từ 0,4 | Bụi dưới lưng |
| 0,6 tới 4,5 | Choáng: đầu lắc chậm, càng buông thõng, đuôi giật nhẹ | Lõi đập nhanh dần | Trúng đạn thì theo GD-165 |
| 4,5 tới 5,0 | Lắc đầu, càng co lại, thân lật về | Vỏ rung báo sắp khép, lõi vẫn thấy được | Không |
| 5,0 | Vào đòn khép | Vỏ sập trong 0,15 giây | Tiếng sập |

- **Ngực quay về camera.** Camera nhìn từ phía -X, -Z, chếch 45 độ. Từ 0,4 tới 4,5 giây, hướng ngực lệch khỏi hướng về camera không quá 30 độ, dù nó húc vách nào. Đầu và càng không che quá một phần tư mặt lõi trên màn.
- **Lõi khớp vùng trúng.** Vùng trúng là vòng 1,6 u quanh tâm thân. Tim lõi trên hình cách tâm đó không quá 0,3 u trên màn.
- **Rạn một nấc giữa chừng** thì bỏ qua đoạn 4,5 tới 5,0: vỏ sập ngay trong 0,15 giây, thân lật về trong 0,3 giây.
- **Húc xiên** thì đầu ngoặt vuông góc với vách trong 0,1 giây trước khi dội.
- **Trúng người** thì không có đoạn này: hãm tại chỗ bằng càng trong 1 giây, vỏ không nứt.
