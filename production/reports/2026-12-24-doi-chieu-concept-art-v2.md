# Đối chiếu Concept Art v2 đợt 1 với GDD (gd-qa, 2026-12-24)

Kết luận: **TRẢ LẠI** nếu dùng làm chuẩn sản xuất. 2 chỗ lệch mức Chặn, 7 Nên sửa, 10 Nhỏ, cộng 1 mảng thiếu mức Chặn (trạng thái Scrapmaw). Nhân vật và trang bị dùng được, Scrapmaw và tờ Ember cắt mái thì chưa.

Bản soát: commit d9be43d, nhánh claude-g15, giờ soát 01:30 ngày 2026-12-24. Ảnh AI, concept. Câu "người dùng duyệt 24/12" là lời artist trong ghi chú và commit, GDM chưa xác nhận với Lead. Đây là soát hình tĩnh, không có build nên chưa chơi.

Đường dẫn hình tính từ `art/C/16-concept-art-v2/`. Đường dẫn GDD tính từ `projects/game-moi/`. "L" là số dòng.

## 1. Chỗ lệch

| # | Vật thể | Hình vẽ gì | GDD ghi gì | Mức | Đề xuất |
|---|---|---|---|---|---|
| 1 | Scrapmaw pha 1, neo và xúc tu | `driftlife/to-3-scrapmaw.png`: thân quấn kín, 3 bệ neo áp sát thân, xúc tu ngắn cỡ 1 u. Hai neo vẽ bên trái | `gdd/he-thong/map.md` L790: lõi (48, 6), neo bắc, nam, đông, cách tâm 6 đến 8 u. `combat-driftlife.md` L555: neo ở tường bắc, nam, đông, không đặt tường tây (cửa vào). L309: quét tầm 4 u, đứng ngoài vẫn bắn tới neo | Chặn | Sửa hình: vẽ thêm một tờ bố cục trong phòng 16 x 12 u, neo rời ở tường, xúc tu dài. Dựng theo tờ hiện tại thì neo nằm trong tầm quét, mất cơ chế pha 1. Artist cũng ghi "nên dài và căng hơn" |
| 2 | Buồng ngủ đông ở KH01 | `tram/04-cat-mai-v2.png`: 1 buồng mở, 3 buồng đóng có kính băng và đèn xanh, giống trạng thái "Còn chạy" ở tờ 2 | `gdd/00-khung-game.md` L53 (B7): buồng còn lại hỏng. `gdd/he-thong/cot-truyen.md` L642: một người chơi thì ba buồng tắt đèn. L578: buồng người mất đóng thành hòm có biển tên | Chặn | Sửa hình: 3 buồng đóng dùng dạng "Hòm" của tờ 2. Hình hiện tại cho thấy còn 3 người sống để cứu |
| 3 | Scrapmaw pha 2, màu thân | `driftlife/to-3-scrapmaw.png`, `scrapmaw-pha2-v1-1.png`: cả thân đỏ nâu. Pha 1 tím xám | `combat-driftlife.md` L649: đỏ là màu báo đòn lớn. L297: pha 2 vẫn là con đó rời tổ | Nên sửa | Sửa hình: giữ thân tím xám của pha 1. Thân đỏ sẵn làm mất tín hiệu báo đòn và đọc ra con khác |
| 4 | Màu báo đòn lúc bình thường | `driftlife/to-1-bon-driftlife.png`, `to-2-dang-bao-don.png`: Sting Krill dáng thường có đèn vàng và đầu càng đỏ, Arc Eel dáng thường và hồi mắt đỏ | `combat-driftlife.md` L649: thân sáng vàng là đòn thường, đỏ là đòn lớn | Nên sửa | Sửa hình: đổi đèn và đầu càng Krill, mắt Eel sang màu khác, như cách đã đổi mào Eel sang bạc. Vàng và đỏ chỉ nên xuất hiện khi báo đòn |
| 5 | Skitter Ray, hướng nhìn | `driftlife/to-1-bon-driftlife.png`: không đọc ra đầu và mắt, hai chấm trắng và ba ô vuông nằm ở hai phía | `combat-driftlife.md` L438: góc nhìn 200 độ. L519: khắc chế bằng cách tới từ sau lưng | Nên sửa | Sửa hình: thêm đầu và mắt rõ một phía. Không thấy trước sau thì người chơi không dùng được luật góc nhìn |
| 6 | Niamh, mặt bình thường | `nhan-vat/bieu-cam-hai-nguoi.png`: mày ngang. Lệch bốn hình chốt và `turnaround-niamh.png` (mày hơi nhíu) | `cot-truyen.md` L566: "Mày hơi nhíu, mắt liếc như đang tính" | Nên sửa (Lead quyết) | Sửa hình về mày hơi nhíu, hoặc nếu Lead giữ mày ngang thì sửa GDD. Artist ghi bản mày ngang đã được người dùng duyệt, còn lời Lead 24/12 là theo bốn hình chốt |
| 7 | Khoang hỏng | `tram/04-cat-mai-v2.png`: Xưởng, Khoang neo, Liên lạc gần như nguyên vẹn, chỉ khác khoang sáng ở ánh đèn | `gdd/he-thong/tram-va-cang.md` L1034: hỏng là tối, lạnh, có mảnh vỡ nhưng chừa lối đi | Nên sửa | Sửa hình: thêm vách nứt, mảnh vỡ, máy tắt ở KH04, KH05, KH06. Artist cũng ghi "mức hỏng nhẹ" |
| 8 | Máy ở Cảng | `tram/04-cat-mai-v2.png`: hai khối máy giống nhau và một thanh dài, không phân ra Van làm mát, Fabricator, Máy nén, quầy không có 3 chỗ | `tram-va-cang.md` L649 và sơ đồ B13: Van làm mát, Fabricator, quầy 3 chỗ và ô cất, Máy nén. L1040: Máy nén và van phải hai dáng khác hẳn | Nên sửa | Sửa hình: ba dáng máy khác nhau, quầy chia 3 ô |
| 9 | Kích thước cụm trạm | `tram/03-so-do-ember-v1.png`: cụm module 34 x 33 u chưa tính cánh pin (tờ tự ghi) | `map.md` L709: vỏ trạm x -40 đến 0, y 24 đến 48, tức 40 x 24 u | Nên sửa | Sửa GDD sau khi greybox chốt (gd-world). Số 40 x 24 có trước bố cục 8 phòng 6 x 6 u. TBD-20 còn mở |
| 10 | Đèn xác Cinder | `tram/01-dang-vo-v1.png`: vỏ trắng xương, đèn xanh lục nhạt | `gdd/he-thong/ho-so-nhan-vat.md` L35: cặp trắng xương và lục acid chỉ The Wardens dùng | Nhỏ | Sửa hình: đèn nháy hổ phách hoặc trắng. Lục ở đây nhạt hơn 7CFC3A nhưng là chỗ đầu tiên người chơi thấy lục đi với trắng |
| 11 | Arc Eel, vùng phóng điện | `driftlife/to-2-dang-bao-don.png`: viền vùng chỉ rộng hơn thân cuộn một chút | `combat-driftlife.md` L486: vòng 2,5 u bán kính quanh thân 2 u | Nhỏ | Sửa hình hoặc ghi chú "viền vẽ tượng trưng" để VFX không lấy theo |
| 12 | Plasma Tether, bình kính trên lưng súng | `trang-bi/gp_plasma_tether.png`: bình đựng mẫu gắn trên thiết bị | `combat-driftlife.md` L655: con vật thu vào thiết bị. `config/DecisionRegister.csv` D-EXP-18: bỏ lồng mẫu, mẫu vào Cargo tính kg | Nhỏ (chưa rõ) | GDM chọn: giữ như "buồng thu" hoặc bỏ bình. Bình nhìn thấy được dễ bị hiểu là giới hạn số mẫu |
| 13 | Tỉ lệ Việt và Niamh trên turnaround | `nhan-vat/turnaround-*.png`: hai người cùng cao 455 px, có vạch đỉnh đầu và đường chân | `ho-so-nhan-vat.md` L79: Niamh 0,80 u, Việt 1,0 u | Nhỏ | Sửa hình: ghi "1,0 u" và "0,80 u" lên tờ để người làm rig không lấy chiều cao từ đây |
| 14 | Tàn nhang của Niamh | Bộ v2 và bốn hình chốt đều không có | `cot-truyen.md` L566: da sáng có tàn nhang | Nhỏ (Lead quyết) | Sửa GDD theo hình, vì Lead đã nói theo hình mới |
| 15 | Màu thân Sting Krill | `driftlife/sting-krill-sang.png`: tím hồng sáng (đo #BD74E4) | `00-khung-game.md` L294: hồng tím #D6309B là màu slot 4, Niamh (MVP) | Nhỏ (chưa rõ) | Chưa trùng màu. Thử mù màu với vòng slot 4 trên build trước khi giữ |
| 16 | Vệt hướng đòn lao | `driftlife/to-2-dang-bao-don.png`: dáng báo trước Lao cắn, Lao chích không có vệt hướng | `combat-driftlife.md` L649: đòn nón và lao có vệt hướng | Nhỏ | Thêm vào spec VFX, không cần vẽ lại con vật |
| 17 | Bộ kích nguồn | `trang-bi/to-trang-bi-1920x1080.png`: Việt cầm như trang bị, màu đỏ | `gdd/he-thong/vat-pham.md` L156: không chiếm ô, không cần mang theo (REFERENCE). L649 combat: đỏ là báo đòn | Nhỏ | Giữ icon và hình rời, không làm sprite cầm tay. Đổi đỏ nếu còn lượt, artist đã ghi là giữ theo người dùng |
| 18 | Quầy Shop ở KH06 | `tram/04-cat-mai-v2.png`: chỉ có một bàn máy | `gdd/sheet/Assets.tsv` L72: bàn liên lạc và quầy Shop | Nhỏ | Sửa hình khi vẽ đợt 2 |
| 19 | Vị trí Xưởng | `tram/03`, `tram/04`: Xưởng ở cạnh trên bên trái, cách Cửa khí và Kho một mảng trống | `tram-va-cang.md` L148: Cửa khí, kho, Xưởng gần nhau (PROPOSED) | Nhỏ | Đổi chỗ KH05 sát KH02 hoặc KH03, chờ greybox |

## 2. Còn thiếu (thuộc MVP, đợt 1 lẽ ra hoặc cần có)

| Thiếu | Nguồn GDD | Mức | Ghi chú |
|---|---|---|---|
| Scrapmaw vỏ ngực đóng, neo rạn và neo đứt | `combat-driftlife.md` L297, `Assets.tsv` L20, L21 | Chặn | Không đọc được pha 2 kín và hở, không có thanh HP nên đây là kênh duy nhất. Artist xếp dáng đóng vào đợt sau |
| Scrapmaw lao húc, quét, chuyển pha, lõi vỡ. Lõi phòng phóng điện | L295 đến L324 | Nên sửa | |
| Driftlife: cảnh giác, tê liệt, bị bắt, chết, 3 mức thương tích | `combat-driftlife.md` L227, L658, L667 | Nên sửa | Mức thương tích là cách đoán số sao |
| Arc Eel: dáng đang phóng điện, hồi sau Lao cắn | L486 | Nhỏ | |
| Biểu cảm: đau, sợ và ngạt, mệt, ngạc nhiên | `ho-so-nhan-vat.md` L118, L324 (8 biểu cảm MVP) | Nên sửa | Kế hoạch đợt 1 chỉ đặt 4 |
| Biến thể bộ đồ bậc 0 và 1 của 4 trục | `ho-so-nhan-vat.md` L120 | Nên sửa | Không nằm trong đợt 1, 2 |
| Trang bị cấp 2 (mốc nâng cấp chương 1) | `vat-pham.md` L136 | Nên sửa | |
| Buồng còn chạy kèm dây kéo Tether | `Assets.tsv` L65 | Nhỏ | |
| NPC Ingrid, Linh, Tikko, tàu của Tikko, hazard H01 đến H03, dock kẹt, điểm hư tàu | khung mục 12 | Theo dõi | Không thấy trong đợt 1 lẫn đợt 2 |

Đã có trong kế hoạch đợt 2, không tính là thiếu: Ember trước và sau sửa, Vành đai ngoài, nội thất Cinder, icon vật phẩm, vật truyện, Recall Beacon.

## 3. Ngoài phạm vi hoặc không có trong GDD

| Vật | Nhận xét |
|---|---|
| Dáng vỏ A "Cụm hoa", B "Cột sóng" | Phương án đã loại, không đưa vào sản xuất |
| Ba loa đuôi, 3 cánh pin, chảo ăng-ten của vỏ Ember | GDD không tả ngoại thất. Nếu giữ thì gd-world ghi vào GDD |
| Trạng thái buồng "Về trạm" (2 ống vào hộp nguồn) | GDD không có. Người cứu tỉnh ngay trong ngày, dùng được cho cảnh đánh thức |
| KH08 đến KH12, tàu mẫu, khung camera trên tờ 3 | Chú thích quy hoạch, đúng là sau MVP hoặc công cụ |

Không thấy tên cũ, ID đã gỡ, vật ngoài MVP được vẽ thành asset. Không có Containment Gun, Latchjaw, lồng mẫu rời.

## 4. Chỗ khớp

| Hình | Khớp |
|---|---|
| `turnaround-viet`, `turnaround-niamh`, `do-tram-hai-nguoi` | Trang phục, màu, ▽ và ◇, tóc, đồng phục ngoài chung, đồ trạm theo bốn hình chốt. Tỉ lệ tờ đồ trạm khoảng 0,78, gần 0,80 |
| `bieu-cam-hai-nguoi` | Việt đủ 4. Niamh vui, lo, quyết tâm |
| `to-1` | Đúng 4 loài D-C1-08, tên, số con mỗi đám, không có đòn ở Driftmoth và Skitter Ray |
| `to-2` | Số HP, tầm, Oxy, thời gian, hồi chiêu khớp mục 3.5. Vàng và đỏ đúng đòn, dáng khác nhau nên đọc được khi mù màu |
| `to-3` | Quấn lõi, 3 neo, chỉ Tether, lõi yếu nằm trong thân, số neo 24, lõi 75, cửa sổ 2,5 và 6 giây, không thanh HP |
| `to-trang-bi`, `to-kiem`, 6 file `gp_` trang bị | Đúng 6 trang bị D-C1-15 và Bộ kích nguồn, đạn 6 và 24, ba dụng cụ khai thác chung thân khác đầu |
| `01-dang-vo` | Ember cụm module quanh trung tâm, Cinder cùng bộ module, hỏng, nằm dài |
| `02-buong-ngu-dong` | Đang mở, còn chạy có đèn nhịp tim, hòm kính che biển tên trống |
| `03`, `04` | Đủ 8 chức năng D-C1-18, một tầng, KH01 đến KH07 và KH13 đúng tên, Cảng riêng 3 dock chữ U trục ngang (D-TRADE-22, P-GDM-04), khoang sau MVP là vách bịt, trạng thái đầu game đúng bảng khoang |

Màu dành riêng: không thấy vật nào dùng cặp trắng xương và lục acid đậm, trừ cảnh báo nhẹ ở dòng 10. Cam xuất hiện ở dải vỏ Ember, tay nắm buồng ngủ đông, lõi phòng Cinder: coi là màu trạm, không phải lỗi. Không vật nào dùng đúng hồng tím #D6309B ngoài Niamh.

## 5. Hình không cho biết (chưa rõ)

- Góc camera isometric (45, 45, 0): các tờ trạm, quái, boss vẽ góc trình bày. Artist ghi 4 loài chưa phải isometric.
- Đọc ở 108 px và 72 px của nhân vật, tô đen hình mới.
- Kích thước Scrapmaw 3x cao, 4 đến 5x dài: GDD không có số. Pha 2 dài cỡ 5 u trong phòng 16 x 12 u cần thử.
- Cỡ trang bị theo chiều cao Việt: đề xuất của artist, GDD không có số.
- Bão Ion và các dạng của nó: không tìm thấy trong `gdd/` và DecisionRegister, bộ hình cũng không vẽ. Không soát được.
- Dải 5 đèn động cơ có nhìn thấy từ trung tâm trong camera game không.
- Mù màu: chưa chạy giả lập cho quái và trang bị.

## 6. Ghi chú lỗi thời (không phải lỗi hình)

- `nhan-vat/ghi-chu.md` mục "Hướng của artist" còn ghi đồ trạm trắng và tam giác là khác luật. GDD đã đổi ở commit fe803cc.
- `art/projects/the-novent/style-guide.md` L33 còn ghi đồ trạm không mặc trắng, trái lời Lead 24/12. Art Lead sửa.
- `ke-hoach.md` yêu cầu ghi "chưa duyệt" nhưng các tờ ghi "duyệt 2026-12-24". Cần Lead xác nhận.

## 7. Cần Lead quyết

1. Bộ Concept Art v2 đợt 1 đã được Lead duyệt chưa. Đề xuất: chưa coi là chuẩn sản xuất tới khi sửa dòng 1, 2 và mảng trạng thái Scrapmaw.
2. Niamh mày ngang (bản artist) hay mày hơi nhíu (GDD và bốn hình chốt). Đề xuất: mày hơi nhíu.
3. Bỏ tàn nhang khỏi GDD. Đề xuất: bỏ.

## 8. Bỏ qua

Không soát bản nháp, `goc/`, `ref/`, `khung-*`, `gen/` (chỉ mở bản chốt và 4 hình chốt nhân vật). File `gp_*`, `arc-eel-bac.png`, `sting-krill-sang.png`, `scrapmaw-pha*`, `eel-bao-don`, `krill-bao-don`, `01-*-v1-1`, `02-buong-v1-1`, `04-cat-v1-1`, `04-cat-v2-1` soát qua tờ trình chứa chúng. Không chấm style vẽ và chất lượng mỹ thuật.

## 9. GDM nghiệm thu (2026-12-24)

Đã mở lại ba tờ `to-3-scrapmaw`, `04-cat-mai-v2`, `to-1-bon-driftlife` và các dòng GDD của lỗi 1, 2.

- Lỗi 1 hạ từ Chặn xuống Nên sửa: tờ này là hình thiết kế con quái, không phải bố cục phòng. Không phải vẽ lại, chỉ cần thêm một tờ bố cục phòng có neo ở tường.
- Lỗi 2 giữ Chặn, sửa nhỏ: tắt đèn ba buồng đóng.
- Tàn nhang của Niamh: bỏ khỏi GDD theo lời Lead "cứ theo hình mới nhé", làm ở đợt gd-character sau.
- Duyệt đợt 1 và mày của Niamh: chờ Lead.
