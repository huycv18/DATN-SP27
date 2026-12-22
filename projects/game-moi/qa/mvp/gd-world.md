# GD-083: phần thiết kế của tiêu chí MVP hàng 70 tới 80 (gd-world)

Ngày 2026-12-23, nhánh `claude-g15`. Đường dẫn tính từ `projects/game-moi/`. `map.md`, `nguoi-choi.md`, `ky-thuat.md`, `vat-pham.md`, `combat-driftlife.md`, `cot-truyen.md` nằm ở `gdd/he-thong/`.

**Kết luận:** 4 hàng THIẾT KẾ ĐẠT (70, 71, 72, 79), 6 hàng CHỜ BUILD (74, 75, 76, 77, 78, 80), 1 hàng THIẾU (73). Thiên thạch lớp 1 không làm đổi kết quả hàng 70, 71, vì phép kiểm bố cục chỉ xét cổng giữa các mảnh. Cũng vì vậy nó không bảo đảm được khe hở 3 u bên trong mảnh: phần đó phải kiểm khi dựng mảnh, còn hai chỗ hở ở đề xuất D1 và D2.

## Bảng chấm

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 70 | Sinh bố cục Vành đai ngoài | THIẾT KẾ ĐẠT | Chạy lại bằng bản JS độc lập (K1): 5 seed, mỗi seed 1000 chuyến liền nhau, 0 bố cục cuối lỗi, 0,00% dự phòng. Luật `map.md:179`, `map.md:180`, kho mảnh `map.md:643` | Đạt ở mức cổng và lưới mảnh. Trong mảnh: chốt D1, D2 trước khi dựng mảnh có thiên thạch. `sim/bo_cuc.py` chưa chạy lại (máy không có Python) |
| 71 | Đa dạng bố cục | THIẾT KẾ ĐẠT | Cùng lần chạy K1: trùng lớn nhất 5 trên 10 ô ở cả 5 seed, trung bình 1,39 tới 1,45, beacon trùng ô 0 lần | Không. Thiên thạch nằm sẵn trong mảnh, không đổi ID mảnh hay ô beacon (`map.md:270`) |
| 72 | Thời lượng chuyến chương 1 | THIẾT KẾ ĐẠT | `tools/ket-qua/sim-chuyen.md:105`: P50 4,4 phút, mục tiêu 4 tới 6. Tham số không đổi số từ lần chạy đó (K2) | Sim chưa tính thiên thạch làm đường vòng dài hơn. Phép tính ước K4: thêm khoảng 0,1 phút, vẫn trong mục tiêu |
| 73 | Tỉ lệ bị kéo về | THIẾU | `tools/ket-qua/sim-chuyen.md:110`: tham chương 1 là 10%, tiêu chí 15 tới 40%. Cẩn thận đạt: trung bình 1%, tốt 0% (dưới 5%) | Số không đạt tiêu chí. `so-hien-hanh.md:68` đã chấp nhận lệch và hẹn đo ở playtest, tiêu chí chưa sửa theo. Xem D3 |
| 74 | Báo trước hazard | CHỜ BUILD | Luật `map.md:107`, `map.md:409`. H01 vệt bụi 1,5 giây và chỉ báo mép 1 giây, H02 1 giây, H03 1 giây (`map.md:398` tới `400`). Sự kiện đo `hazard_warn` (`ky-thuat.md:210`) | Dev cần một mảnh có đủ H01, H02, H03 và log `hazard_warn` kèm lúc trúng. Chốt D4, D5 trước khi làm chỉ báo |
| 75 | Hazard trừ Oxy | CHỜ BUILD | H01 trừ 8, H02 trừ 12 mỗi lần phóng tối đa một lần mỗi người, H03 không trừ (`map.md:398` tới `400`), khớp tab Zone hàng 14 tới 16. Log: `player_hit` có `source_id` và `dmg_final` (`ky-thuat.md:163`) | Dev cần cho người chơi trúng từng hazard và đọc log: 8, 12, và không có dòng trừ Oxy của H03 |
| 76 | Chơi một mình ở Station Cinder | CHỜ BUILD | Đường đi đúng cả ba trạng thái cửa theo tọa độ greybox (K3): trước boss không tới được C7, C8, buồng Linh, sau boss tới được hết. Rút qua D1 tới B3 không qua C7. Luật `map.md:216`, `map.md:217`, `combat-driftlife.md:180`. Oxy lần 2 một mình ước 257 trên bình 330 (K3) | Dev cần scene Cinder, kéo buồng, D1, BS-1 có hai cách kết, B1, B2, B3. Người chơi tệ dễ hết Oxy nếu đi một mạch với bình bậc 0, xem K3 |
| 77 | Trạng thái sau lần 2 | CHỜ BUILD | `map.md:150` giữ trạng thái, `map.md:687` D1 và vách giữ mở, `map.md:685` B2 bật sau boss, `combat-driftlife.md:179` boss không sinh lại. Save có cửa, vách, boss đã kết (`ky-thuat.md:141`) | Dev cần save, tải lại, vào Cinder lần 3 và đọc 4 trạng thái. B2 suy từ boss đã kết, không cần trường riêng |
| 78 | Lối ra map nhánh | CHỜ BUILD | Luật `map.md:151`. Cinder: cửa ra ở x = 0 (`map.md:678`), beacon B1, B3, và B2 sau boss. K3: từ cửa vào tới B1, B3 thông ở cả ba trạng thái | Greybox chưa có. Dev dựng theo `map.md` 6.5 rồi gd-world đi thử |
| 79 | Nhóm 4 người | THIẾT KẾ ĐẠT | `tools/ket-qua/sim-chuyen.md:112` tới `115`: thấp nhất 61% (kịch bản tốt, chương 1), mục tiêu từ 60%. k(N) từ `map.md:448` | Dư đúng 1 điểm: đổi số nhặt, túi hay loài thì phải chạy lại. MVP chơi 2 người: thấp nhất ở chương 1 là 76% (`sim-chuyen.md:29`) |
| 80 | Thoát giữa chuyến | CHỜ BUILD | Bốn nguồn khớp nhau: `map.md:567`, `map.md:568`, `nguoi-choi.md` 2.9 luật 5 và 6, `ky-thuat.md:125` luật 18c, khung K23 và C10 (`gdd/00-khung-game.md:161`, `181`) | Dev cần save: thoát giữa chuyến 1 và giữa chuyến 2, một mình rồi host, mở lại đọc `soChuyenDaDi` và kho |

## Lớp sâu và thiên thạch có làm hỏng đường bay không

| Câu hỏi | Trả lời | Căn cứ |
|---|---|---|
| Lớp 0, 2, 3, 4 | Không. Không collider, không khe, không đổi thứ tự sinh mảnh | `map.md` 2.11 luật 1 tới 3, `ky-thuat.md:265` |
| Thiên thạch vật cản 1 tới 4 u | Không, nếu dựng đúng luật: tính vào khe hở 3 u và đường chính 6 u | `map.md:270` |
| Có gì chặn khi người dựng đặt sai không | Trước hôm nay không có: validator kho mảnh thiếu mục này. Đã bổ sung vào `map.md:610` | 3 u và 6 u là số có sẵn ở `map.md:286`, `287` |
| Chỗ nối hai mảnh | Còn hở. Khối 4 u giữa cổng 8 u chỉ chừa 2 u mỗi bên. Mỗi mảnh kiểm riêng thì không thấy hai khối ở hai phía chỗ nối | D1 |
| Mỏ khoáng SLV-102 cỡ 2 tới 3 u | Còn hở. GDD không ghi có va chạm Rắn hay không, mà mỏ chỉ hiện khi khe chọn trúng nên kiểm mảnh tĩnh sẽ sót. Node đặt cụm trong 4 u: hai khối 3 u cách tâm 4 u chỉ còn khe 1 u | D2, `map.md` 2.4 luật 8 |

## Đề xuất, chưa sửa

| # | Vấn đề | Đề xuất | Ai quyết |
|---|---|---|---|
| D1 | Vật cản ở miệng cổng và hai phía chỗ nối | Không đặt vật Rắn trong ô rộng 8 u, sâu 3 u phía trong mỗi cổng mở. Hai mảnh ghép lại luôn còn ít nhất 6 u. Validator kiểm được | GDM (luật dựng mảnh mới) |
| D2 | Va chạm của mỏ SLV-102 | Mỏ là Rắn. Validator coi mọi khe SP-R cho phép SLV-102 đều đang có khối 3 u. Khe hở 3 u tính quanh cả cụm, không tính giữa các node trong cụm. Phương án khác: mỏ không va chạm, rẻ hơn nhưng người bay xuyên đá | GDM, hỏi gd-items |
| D3 | Hàng 73, chương 1 tham 10% | Sửa tiêu chí: chương 1 chỉ chấm cẩn thận dưới 5%, tham ghi số để theo dõi. Khung 15 tới 40% chấm từ chương 2, đo lại ở playtest. Lý do: chương 1 dạy chơi và 91% chuyến tham về vì túi đầy, nên Oxy chưa phải giới hạn. Không tăng hazard chỉ để đạt số | GDM, Lead nếu coi là nới tiêu chí |
| D4 | Chỉ báo mép "1 giây trước khi vào màn" không giữ được nếu máy tính theo vận tốc hiện tại, vì người chơi có thể Lướt đột ngột | Hiện chỉ báo khi H01 đang lại gần và còn ngoài màn trong bán kính 12 u quanh người chơi. Phép tính: Lướt 3,3 u, cộng 0,78 giây bay 6,5 u/s là 5,1 u, H01 trôi 2 u, hai bán kính 1,4 u, tổng 11,8 u. Mốc này bảo đảm 1 giây tới lúc chạm, chưa tính người bị Ống xì đẩy | GDM, gd-tech |
| D5 | Lớp 0 che thật có thể che vệt bụi H01 và tia lửa H02. Luật 40 của `ky-thuat.md` chỉ kể vùng báo trước và chỉ báo mép | Ghi rõ báo trước của hazard cũng vẽ ở Overlay, trên lớp 0 | gd-tech |
| D6 | Đường trôi H01 đi thẳng hết mảnh, chưa nói gặp thiên thạch thì sao | Làn trôi rộng 2 u không có vật Rắn. Ở Cinder làn trôi cũng tránh 8 u quanh B1, không chỉ B3 | GDM |

## Phép kiểm

Script ở thư mục ghi chú chung, `gd-world-kiem/`: `bocuc.mjs`, `hash.mjs`, `cinder.mjs`. Không ghi đè file nào trong repo.

- **K1.** `bocuc.mjs <map.md>` dịch từ `sim/bo_cuc.py`, đọc 16 mảnh thẳng từ `map.md` 6.4, bộ số ngẫu nhiên khác. Hợp lệ ngay lần đầu 51,2 tới 55,4%. Bố cục dự phòng không lỗi ở cả hai ô beacon. `sim/bo-cuc.md` trong repo chỉ lưu 1 seed 300 chuyến, chưa đủ cho câu "3 seed" ở tiêu chí.
- **K2.** `hash.mjs <tools>`: hash tham số hiện tại a82f69d9, file kết quả ghi 4506ddff. Trả lại đúng một câu ghi chú `_nguon` của mục `coop` thì ra lại 4506ddff, nên không số nào đổi. Không chạy lại sim, theo brief.
- **K3.** `cinder.mjs 100`: lưới 0,25 u, người bán kính 0,4 u. Bề dày vách 0,5 u và cửa D1 ở giữa vách là giả định của script. Oxy lần 2 ước: bay ra 22, tới lõi 8, trận boss P90 kịch bản trung bình 200 (`tools/ket-qua/sim-combat.md:174`), tới Linh 6, kéo và giữ beacon khoảng 21, tổng 257. Kịch bản tệ: riêng trận P50 đã 329 (`sim-combat.md:172`), nên phải rút qua B3 (boss hồi đầy), nâng bình, hoặc hạ boss xong để chuyến sau mới vớt Linh. Luật cho phép cả ba.
- **K4.** Hệ số đường vòng từ 1,3 lên trần an toàn 1,5 (`map.md:280`) trên cả 160 u: 160 x 0,2 / 4,8 u/s = 6,7 giây. Đây là phép tính ước, chưa sim.

## Lệch khác thấy khi kiểm

| Chỗ | Lệch | Đề xuất |
|---|---|---|
| `map.md` 3.9 | Khối số chép từ sim ngày 2026-11-19, sim mới chạy 2026-12-20. Khác ở nhóm 4 tệ chương 2, 3 (90, 104 thành 91, 105%) và nhóm 4 tham chương 3 (135 thành 138%). Số MVP không đổi | Chạy `sim/dong_bo_sim.py` trên máy có Python |
| `tools/sim-chuyen.mjs:60` | Sim đặt beacon ở cột bất kỳ. `map.md` 2.5 luật 2 đòi có beacon ở nửa ngoài, Vành đai ngoài chỉ có 1 nên luôn ở cột 3 hoặc 4 | gd-tech sửa sim rồi đo lại hàng 72, 73, 79. Chưa biết lệch bao nhiêu |
| `vat-pham.md:531` | STY-601 thẻ tên ghi Sau MVP, `map.md` 2.10 và `cot-truyen.md` MM1.3 đặt ở Cinder trong MVP | gd-items đổi nhãn thành MVP |
| `tong-hop-lop-map.md` | Đối chiếu với `map.md` 2.11, 3.10 và `ky-thuat.md` 2.6, 2.8: không thấy số hay luật sai | Không |

## Đã sửa trong GDD của mình

- `map.md:610`: validator kho mảnh kiểm thêm khe hở 3 u và lối 6 u giữa các cổng cho mọi vật Rắn. Không đổi số. Có dòng lịch sử. `validate-gdd.mjs` sau khi sửa: 0 lỗi.
