# Dev 2: bay, lướt, Oxy, bình, dụng cụ, khai thác, túi đồ, nhân vật 3D, tay cầm

Số đọc từ mã và bảng đang chạy. Mã web ở `projects/game-moi/greybox-web/`. Bảng chuyến bay ở `ban-giao/greybox-web/greybox-map.json` (dưới đây gọi là `map.json`), bảng chương 1 ở `config/chuong-1/`. Mô phỏng chạy bước cố định 50 bước/giây (dt 0,02 giây). Đơn vị: u (nhân vật cao 1 u), Oxy tính điểm.

## Bay và lướt

**Làm gì:** bay 8 hướng trên mặt phẳng, có quán tính, phanh được, lướt ngắn để né. Thân quay theo hướng bay, chỉ quay về con trỏ khi đang dùng dụng cụ.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/nguoi-choi.md` 2.1, 2.7, 2.7b. Quán tính, phanh, ngắm độc lập LOCKED (D-EXP-01). Tốc độ PROTOTYPE, số còn lại REFERENCE, miễn hại của Dash LOCKED (D-EXP-23) |
| Mã web | `src/player/index.mjs` (`step`, `move`), `player/movement.mjs` (`approach`, `steer`), `player/collision.mjs` (`sweep`), `core/input.mjs` (`moveVector`) |
| Số | `map.json`: `PlayerMovement`, `PlayerExtra`, `DashProfile`, `TempValues`. `ThamSoDon.csv` (tốc độ theo cấp), `RecoilProfile.csv` |
| Unity đang có | chưa rõ (đề đợt 54 ghi đã có bay cơ bản) |
| Phải làm | So từng số với bảng dưới. Thêm quãng phanh, đảo chiều, Dash, nới góc, tự gỡ kẹt, giật lùi khi bắn, quay mặt theo việc đang làm |
| Co-op | `ky-thuat.md` mục 3 (PROPOSED): máy của người đó tính vị trí, vận tốc, hướng ngắm, Dash. Host kiểm tốc độ. Máy khác nội suy. Trúng đòn, đẩy, choáng do host quyết rồi gửi về máy chủ nhân vật |
| Phép kiểm chép sang được | `test/player.test.mjs`: "ca 1" đến "ca 6b", "Dash theo hướng bay", "Dash: Oxy phải lớn hơn chi phí", "ca 5", "nới góc", "nêm", "tự gỡ kẹt", "map thật: 1000 cú Dash". Chú ý: các ca dùng tốc độ 6 u/s của `test/du-lieu`, đổi số đúng theo tốc độ đang chạy |
| Web khác GDD | Xem bảng dưới |

| Số | Giá trị |
|---|---|
| Tốc độ tối đa (Thruster cấp 0, cấp 1) | 4,8 u/s, 5,2 u/s |
| Gia tốc, hãm khi buông phím, phanh | 18, 12, 36 u/s2 |
| Hệ số gia tốc khi đảo chiều | 1,5 |
| Dash: tốc độ, thời gian, hồi (cấp 0, cấp 1), giá Oxy, miễn hại | 15 u/s, 0,22 giây (11 bước), 1,2 và 1,1 giây (tính từ đầu cú), 4, 0,2 giây (10 bước) |
| Bán kính thân, nới góc, trượt vách, gỡ kẹt sau | 0,4 u, 0,25 u, bật, 2 giây |
| Trần lực ngoài | 12 u/s |
| Tốc độ quay mặt | 1200 độ/giây (PROPOSED) |
| Giữ hướng ngắm sau lần dùng dụng cụ cuối | 0,4 giây (PROPOSED) |

Ở 4,8 u/s thì: đạt tốc độ sau 0,27 giây, buông phím trôi thêm 0,96 u, phanh trôi 0,32 u, Dash đi 3,3 u (buông phím sau đó tổng 4,26 u, phanh tổng 3,62 u).

**Công thức:**
- `approach(v, đích, a, dt)`: v đi thẳng về đích, mỗi bước tối đa a.dt. Quãng đi của bước dùng vận tốc trung bình (đầu + cuối)/2, chạm đích giữa bước thì tính đúng phần còn lại. Nhờ vậy quãng dừng khớp v2/2a.
- Phím: vectơ dài 0 hoặc 1 (chéo đã chuẩn hóa). Không phím: đích 0, hãm 12. Có phím: đích = hướng x tốc độ tối đa, gia tốc 18. Nếu thành phần vận tốc theo hướng phím còn âm thì gia tốc 18 x 1,5 cho tới lúc nó về 0, rồi lại 18.
- Phanh đang giữ: đích 0, hãm 36, bỏ qua phím.
- Vị trí mới = vị trí + (vận tốc tự bay + lực ngoài).dt. Lực ngoài = kẹp(luồng + cú đẩy, 12) + lực rìa map (phần rìa không bị kẹp, thuộc map, xem Dev 3).
- Luồng (hazard `flow`): đặt ngay khi ở trong, ra khỏi thì tắt dần 12 u/s2. Cú đẩy: giữ đủ `pushTime` rồi tắt dần 12 u/s2.
- Giật lùi khi bắn: vận tốc tự bay trừ hướng bắn x `PushSpeed` (đang giữ phím thì x 0,5). Bỏ qua khi đang Dash hoặc khi trôi lùi sẽ chui vào dải hazard.
- Va chạm: hình tròn, chia bước con không quá nửa bán kính. Chạm vách thì bỏ thành phần vận tốc đâm vào, hai vách thành nêm thì dừng. Lấn góc không quá 0,25 u thì lách qua, giữ tốc độ.

**Thứ tự trong một bước mô phỏng** (cả thế giới: params, game, map, hazard, gear, creature, player. Vì gear chạy trước player nên đạn dùng vị trí người của bước trước). Riêng `player.step`:
1. Trừ đồng hồ hồi Dash, miễn hại, choáng, khựng.
2. Quay mặt. Áp giật lùi. Xét bấm Dash. Tính vận tốc tự bay, lực ngoài, rồi quét va chạm. Hết Dash thì cắt vận tốc về tốc độ tối đa. Gỡ kẹt.
3. Kéo buồng theo dây.
4. Phát hiện Beacon, đổi khu, ra vào Recovery Corridor.
5. Hủy việc đang giữ nếu ra quá tầm.
6. Tương tác (E, F, G). Nếu về trạm ở bước này thì dừng tại đây, bỏ qua sát thương.
7. Xét trúng đòn.
8. Trừ Oxy.
9. Cảnh báo Oxy.
10. Ghi trạng thái ra cho HUD và hình.
11. Oxy bằng 0 thì thất bại.

**Ca biên đã có phép kiểm:** Dash cần Oxy lớn hơn giá (bằng cũng không được). Miễn hại của Dash chặn mất Oxy, cú hất, Choáng, không chặn luồng đẩy. Đang kéo vật thì không Dash. Qua cổng trúng đòn cùng bước thì vẫn mất Oxy nhưng không bị đẩy sang cảnh mới.

| Trạng thái | Do đâu | Mất gì |
|---|---|---|
| Choáng (`stunTime`) | Hazard có ghi Choáng | Không bay, phanh, Dash, dùng dụng cụ, giữ việc. Vẫn trôi và giảm tốc, vẫn ngắm |
| Khựng (`hitStun`) | Đòn sinh vật | Không bay, phanh, Dash, không bắn phát mới. Luồng Tether đang giữ vẫn bám, việc đang giữ không vì khựng mà hủy |
| Đang kéo buồng | Móc dây | Tốc độ x 0,625, Oxy x 1,25, không Dash |

| Web khác GDD | Theo bên nào |
|---|---|
| `nguoi-choi.md` 2.1 luật 4 đến 6 còn ghi quãng dừng 0,5 giây, 1,5 u (tính ở 6 u/s) | Theo web 4,8 u/s (bảng Hiện hành của GDD cũng ghi 4,8) |
| GDD 2.6: Thruster cấp 1 gia tốc 20. Web chỉ đổi tốc độ và hồi Dash, gia tốc giữ 18 | Hỏi GDM. Số 20 nhãn REFERENCE |

## Oxy, bình, cache và đường về

**Làm gì:** Oxy là thanh sống duy nhất, tụt đều theo thời gian. Hết là thất bại. Hồi giữa chuyến chỉ có bình mang theo và cache trên map. Về bằng Recovery Corridor hoặc Recall Beacon.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 2.2, 2.3, 2.10. Chỉ có Oxy LOCKED (D-EXP-03), không tự hồi LOCKED (D-EXP-04), cảnh báo không tính đường về LOCKED (D-EXP-05) |
| Mã web | `src/player/index.mjs` (`step`, `takeHits`, `warn`, `finish`), `player/interact.mjs` (`updateInteract`) |
| Số | `map.json`: `OxygenProfile`, `OxygenConsumable`, `OxygenCache`, `OxyWarningProfile`, `ExtractionProfile`. `ThamSoDon.csv` (dung lượng theo cấp, hệ số Suit) |
| Unity đang có | chưa rõ (đề đợt 54 ghi chưa có Oxy) |
| Phải làm | Làm mới toàn bộ: thanh Oxy, hao, ba cảnh báo, bình, cache, hai đường về, thất bại. Co-op cần thêm Ngạt và Chia Oxy |
| Co-op | Host giữ Oxy, số lần dùng cache, tổng đã hồi bằng bình, Recall, đã thoát. Máy khách hiện dự đoán (`ky-thuat.md` mục 3, PROPOSED) |
| Phép kiểm chép sang được | `test/player.test.mjs`: "ca Oxy", "ca 7", "ca 8", "ca 9", các phép "Recall", "Corridor", "bình", "Cache" |
| Web khác GDD | Xem bảng dưới |

| Số | Giá trị |
|---|---|
| Dung lượng (cấp 0, cấp 1) | 330, 450 |
| Hao nền | 1 điểm/giây |
| Ngưỡng cảnh báo | 50%, 25% (bíp mỗi 1,5 giây), 10% (bíp mỗi 0,7 giây) |
| Bình Oxy | Giữ G 1,5 giây, hồi 40, mang tối đa 2, tổng hồi bằng bình không quá 25% dung lượng, nặng 1,0 kg mỗi bình |
| Cache | Giữ E 2 giây, hồi 60, mỗi cache một lần, tối đa 4 lần mỗi chuyến, tầm 1,5 u |
| Recall Beacon | Thấy trong 30 u, đứng trong 1,5 u, giữ F 5 giây, ra quá 2,5 u thì hủy, 3 điểm mỗi chuyến |
| Hệ số Suit cấp 1 | Sát thương sinh vật và hazard vào Oxy x 0,9 |

**Công thức mỗi bước:** Oxy = Oxy - hao nền (1) x hệ số môi trường (1) x (đang kéo ? 1,25 : 1) x dt - giá Dash - tổng sát thương. Dưới 0,000001 thì bằng 0. Không âm, không vượt dung lượng. Bình hồi min(40, 25% dung lượng - đã hồi bằng bình, dung lượng - Oxy) và vẫn mất cả bình.

**Ca biên đã có phép kiểm:**
- Cảnh báo phát một lần khi tụt qua ngưỡng, hồi lên trên ngưỡng rồi tụt lại thì phát lại.
- Recall giữ xong đúng bước trúng đòn hoặc Oxy về 0: tính là thoát.
- Bấm E ở Corridor đúng bước Oxy về 0: tính là thoát.
- Nút về trạm chỉ bật sau khi đã rời Corridor một lần.
- Trúng đòn thì hủy giữ Recall, bình, cache, trụ nguồn. Bình chưa mất. Việc khác (khai thác) chỉ hủy nếu đòn thuộc nhóm ngắt tương tác (`HitReaction.csv`).
- Một lúc chỉ một việc giữ. Thứ tự ưu tiên: Recall, bình, cổng, móc buồng, trụ nguồn, bắt tay, cache, khai thác.
- Sau khi qua cổng, móc hay thả buồng phải nhả E mới giữ tiếp. Uống bình xong phải nhả G.

| Web khác GDD | Theo bên nào |
|---|---|
| Web chỉ chơi một người: chưa có Ngạt, Chia Oxy, Ping, Trao đồ | Theo GDD 2.3.2 và 2.5. Số Chia Oxy REFERENCE, chốt cuối TBD-05 |
| GDD 2.2 có vùng môi trường hao x 2,5 và x 4. Web chỉ có vùng thường x 1 | Chưa có số chạy thử, hỏi GDM |
| GDD 2.7 có hỗ trợ ngắm, gán lại mọi phím. Web chưa có | Theo GDD |
