# Map ngoài, Concept Art v2 (ART-44 bốn phần cố định, ART-46 khu và hazard, 2026-12-24)

**Ảnh AI (GPT qua Codex), concept, chưa duyệt. Phải khai báo nếu dùng trong game.** Tọa độ theo `../khung-map/README.md` bản commit `3251471`, map 240 x 96 u.

| Tờ | Trạng thái |
|---|---|
| `ember-mooring.png` | GDM duyệt 2026-12-24, gồm cả bản sửa: phao đèn trắng, vỏ trạm v2 đúng tỉ lệ, cửa khí dời x 0,4, bóng Cinder ở L4 |
| `recovery-corridor.png` | GDM duyệt 2026-12-24. Sau duyệt chỉ dời tên tờ và vẽ lại ô mặt bằng cho chữ to |
| `loi-vao-cinder.png` | Sửa vòng 2: lòng cửa có chiều sâu, trụ phải gãy, cánh cửa bật khỏi khung. Chờ Art Lead soi |
| `ran-vun.png` | Sửa vòng 2: mỗi cụm 6 tấm có 2 tấm vỡ góc trên, 1 tấm lộ bề dày. Chờ Art Lead soi |
| `ba-hazard.png`, `khu-gan.png` | ART-46 chặng 1, chờ Art Lead soi |
| `khu-giua.png`, `khu-xa.png`, `tong-the-chuong-1.png` | ART-46 chặng 2, chưa làm, chờ duyệt chặng 1 |

## Cụm rời trong `kit/` (PNG nền trong, điểm neo và px mỗi u ở `kit/kit.json`)

| File | Tọa độ (x, y) | Cỡ |
|---|---|---|
| `ember-san` | sàn tâm (4, 36), neo tại (0, 36) | 16 x 10 u, mặt sàn ở -2 u, kèm cầu nối rộng 3 u về vỏ trạm |
| `ember-cua-khi` | neo tại điểm ra vào (0, 36) | hai trụ 0,8 x 0,7 u, tâm ở (0,4, 33,65) và (0,4, 38,35), mặt tây nằm đúng mép Corridor x = 0, là vật cản, không vòm (`map.md` 2.11 ý 2). Lòng 4 u, trụ cao hơn tầm bay 0,75 u kể cả đèn |
| `ember-coc-neo-v1`, `-v2` | (11, 41,5), (11, 30,5) | 3 x 1,4 u, cao 1,2 u |
| `ember-da-v3`, `-v4` | (29, 41,5), (31, 30,5) | r 1,4 cao 1,54 u, r 1,2 cao 1,32 u |
| `cinder-than` | gốc (100, 56) | V1, V2, V3 liền một thân, cao 2,4 u, chảo gãy ở (109, 68,75) |
| `cinder-v4-cua` | cửa (100, 56) | V4 14 x 9 u cao 1,6 u, cửa rộng 4 u, cánh kẹt nằm ngoài lối đi ở x 103,3 |
| `cinder-v5`, `cinder-v6` | (91,5, 64,2), (108,5, 64,2) | 6 x 3 u, xoay 25 và -25 độ, cao 1,6 u |
| `cinder-den-sang`, `-tat`, `-hieu` | 3 sáng, 3 tắt, thanh hiệu ở (100, 68) | 0,77 x 0,5 u, thanh hiệu 3 u theo `LM-CINDER` |
| `corridor-phao` | x -6 và 0, y từ 2 đến 94, cách nhau 4 u. Bỏ (0, 34) và (0, 38). Tổng 46 | rộng 0,55 u, đỉnh cao hơn tầm bay 0,3 u |
| `ran-a`, `ran-b` | (240, y), xen kẽ mỗi 12 u, chu kỳ 24 u | 8 x 12 u, cao tới 5,2 u |
| `vo-tren-a`, `-b`, `vo-ben-a`, `-b` | phủ theo tọa độ map | mặt trên 4 x 4 u, mặt bên, ảnh phẳng chưa xiên |
| `mep-vo-a`, `-b` | cạnh nam của khối dài từ 8 u | mẫu mép mẻ rộng 2 u, dựng bằng code, không tốn lượt sinh |
| `da-a`, `-b`, `-c` | theo bảng README | vẽ ở r 1,6 u, thu phóng theo r |
| `cap` | hai đầu H02 | đế 0,8 u, lõi cao 0,62 u nằm đúng tầm bay |
| `ong`, `ong-y` | miệng ống H03, thổi +x và +y | dài 1,4 u |
| `manh-troi` | tâm H01 | r 1 u, cắt từ `../cinder-trong/gen/c2-manh-troi-a-1.png` (chỉ đọc) |

`ghep.py` tự đo mép từng cụm mỗi lần chạy, quá 0,3 u là báo lỗi. Lệch lớn nhất: Ember 0,04 u, Cinder 0,07 u, chân Rạn vụn 0,03 u. Đỉnh tấm Rạn vụn ngả thêm sang trái tối đa 0,59 u, chân tường không ngả. Phao Corridor dời 24 u thì trùng khít.

## Số GDM chốt 2026-12-24

- Phao Corridor: dải dài 96 u, mỗi hàng 24 phao, bỏ hai phao sát trụ cửa khí, tổng 46. Mọi tờ lấy chung hàm `phao()` trong `ghep.py`, sai số là script dừng.
- Màu đèn cho mọi tờ: đèn trạm Ember trắng sáng đều, đèn xác hổ phách, thưa, có cái tắt. Ánh sáng trong cửa Cinder đã đổi sang hổ phách nhạt.
- Rạn vụn có hình riêng, dài 96 u.

## Rạn vụn, số để chuyển GDM

Hai file, mỗi file đặt 4 lần. Cụm a ở y 0, 24, 48, 72. Cụm b ở y 12, 36, 60, 84. Mốc đặt là góc tây nam của cụm, x 240.

| Hình | Chân (u) | Khung ảnh (u) | PNG hiện có, 64 px mỗi u | Cỡ cần ở 108 px mỗi u |
|---|---|---|---|---|
| `kit/ran-a.png` | 8 x 12 | 13,1 x 11,5 | 836 x 735 | 1411 x 1240 |
| `kit/ran-b.png` | 8 x 12 | 12,8 x 12,2 | 820 x 778 | 1384 x 1313 |
| Cả tường ghép 8 cụm | 8 x 96 | 72,2 x 54,2 | 4621 x 3466 | 7799 x 5849 |

Khung ảnh là bề ngang và bề cao trên màn, gồm cả phần tấm vỏ ngả ra. Cao nhất 5,2 u tính theo chiều cao thật.

## Dựng lại

`python -X utf8 khung.py` (khối đúng cỡ), `bash gen.sh <tên> v1` (GPT đồ nét), `python -X utf8 kit.py` (tách nền, ép về đúng cỡ khối), `python -X utf8 ghep.py` (cả bốn tờ, hoặc thêm `ember`, `cinder`, `corridor`, `ran`), `python -X utf8 bai.py` (`mep`, `hazard`, `gan`).
Ảnh mẫu nét (tham số thứ ba của `gen.sh`): hai ảnh `cinder-*` dùng `../tram/01-cinder-v1-1.png`, `den` và `ran-a` dùng `gen/ember-vat-v1-1.png`, `ran-b` dùng `gen/ran-a-v1-1.png`.
Lượt sinh: Ember 4/4 (`ember-vat`, `ember-san`, `nguoi-xien`, `ember-cua`), Cinder 3/4 (`cinder-cua` hai bản, `cinder-than`), Corridor 1/4 (`den`, dùng chung với Cinder), Rạn vụn 4/4 (`ran-a`, `ran-b`, mỗi cụm hai bản). ART-46: bộ kit 3/4 (`vo`, `da` hai bản), hazard 2/4 (`hazard` hai bản). Bản dùng khai ở `CHON` trong `kit.py`. Prompt gốc ở `gen/prompt-*.txt`.

Dùng lại, không vẽ lại: vỏ Ember `../tram/01-ember-v2.png` (từ bản v1 đã duyệt, `vo_ember_v2.py` rút tay cập, đầu xa nhất ở x -6,07), SLV-101 `../icon-vat-pham/` (GDM đã duyệt), Driftmoth `15-style-citizen-sleeper/quai/driftmoth.png`.

Cỡ điểm khai thác GDM chốt, theo cạnh dài (Art Lead báo 2026-12-24):

| SLV | 101 | 102 | 103 | 104 | 105 | 111 | 112 |
|---|---|---|---|---|---|---|---|
| u | 0,7 | 1,5 | 1,4 | 1,0 | 2,2 | 1,1 | 1,7 |

## Bóng Station Cinder ở L4 (tờ Ember)

- Luật: `map.md` 2.11 ý 3. Đèn nháy tối đa 1 lần mỗi giây, bóng mờ hẳn khi rời Ember Mooring. Số lớp theo `do-sau-thi-giac.md`: sương 75%, sáng 25%, bão hòa 20%, nhòe 6 px. Đèn không phủ sương.
- Ghép từ các cụm `cinder-*` trong `kit/`, tức vỏ mới của tờ lối vào, không dùng `../tram/01-cinder-v1-1.png`: vỏ cũ khác dáng nơi người chơi sẽ tới.
- Bề ngang 3,5 u và tâm ở px (1350, 165) trên màn 1920x1080 là tự đặt. Chừa góc trên phải cho Minimap (HUD-19, cỡ TBD-10).
- Vỏ v1 to hơn khối gốc 1,144 lần. Bản tờ Ember trước ghép theo 29 px mỗi u nên trạm to quá 14%, nay dùng 33,2 px mỗi u.

## ART-46, cách dựng khu

- `bai.py` đọc bảng tọa độ trong `../khung-map/README.md` bằng code, không gõ lại số. Khu Gần 20 px mỗi u, cùng gốc với khung 01, mỗi lần chạy tự so điểm chân với cột px, quá 1 px là dừng.
- Chỉ vẽ hazard ở hàng "Hazard". Bảy hàng "Hazard, chỗ có thể có" bỏ qua. Bảng khu Gần không có hàng Beacon và Oxygen Cache nên tờ này không có.
- Khối chạm nhau vẽ thành một thân, không kẻ vạch giữa. Mảnh vỡ dày ở rìa bắc và nam nằm ngoài vùng chơi, đặt ngẫu nhiên theo số cố định, không có tọa độ trong GDD.
- Từ x 80 trở đi là khu Giữa, vẽ mờ dần tới x 88.

## Tự quyết, cần người duyệt xem

- Mép vỡ là vết mẻ 2 u sâu 0,85 u, chỉ thấy ở tranh. Hình va chạm vẫn là khối chữ nhật của GDD.
- Trên map đứng yên H01 vẽ ở giữa đường trôi, H02 và H03 vẽ lúc gây hại.

- Cửa khí là hai trụ thấp và ngưỡng sàn. Bản đầu là vòm cao 2,5 u (còn trong `gen/ember-vat-v1-1.png`, khối đã bỏ khỏi `khung.py`): ở cỡ thật nó che kín người vừa ra cửa.
- Cỡ và chỗ sàn lấy từ `LM-AIRLOCK` trong `greybox-map.json` (PROPOSED). Cầu nối về vỏ trạm là thêm vào, để sàn không lơ lửng.
- Vỏ trạm và vật cản hạ sáng bằng code khi ghép (`diu`), file gốc giữ nguyên.
- Driftmoth dài 0,5 u: lấy theo cỡ 40 đến 55 px ghi ở `../driftlife/trang-thai/ghi-chu.md`.
- Vỏ Cinder vẽ mới. Vỏ đã duyệt `../tram/01-cinder-v1-1.png` đúng góc nhìn nhưng mặt bằng không khớp V1 đến V6 và không có cửa ở (100, 56), nên chỉ dùng làm mẫu họ trạm. Bỏ đèn lục, bớt lỗ thủng còn một.
- Chỗ đặt 6 đèn vách Cinder. Lòng cửa sáng, luồng sáng hắt 5 u và mọi quầng đèn là code vẽ khi ghép, không nằm trong PNG.
- Phao có vành cam của Ember.
- Rạn vụn là tấm vỏ dựng xiên trên bệ kín, còn xác tàu là khối nằm ngang. `object-nen-va-map.md` ENV-33 đang ghi dùng lại khối ENV-03 và đá ENV-07.
- Khe chương 2 vẽ 6 u, GDD chưa có số.

## Còn lại

- Việt và Niamh nhìn xiên 45 độ là dáng thử để so cỡ, không phải dáng chốt của đợt 4C.
- Data greybox ghi 4 Driftmoth ở `AN-EMBER:D1`, brief yêu cầu 1, tờ vẽ 1.
- Lòng cửa khí 4 u, cửa Cinder 4 u, sàn và Corridor 6 u đều là số tạm.
- Ô cỡ thật phóng hình 1,6 đến 1,7 lần (Cinder, Rạn vụn) nên nét hơi nhòe. Asset thật cần vẽ ở 108 px mỗi u.
