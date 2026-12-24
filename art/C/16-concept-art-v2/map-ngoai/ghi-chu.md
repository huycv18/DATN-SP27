# Map ngoài, Concept Art v2 (ART-44 bốn phần cố định, ART-46 khu và hazard, ART-51 cỡ map mới, 2026-12-24)

**Ảnh AI (GPT qua Codex), concept. Trạng thái duyệt từng tờ ở bảng dưới. Phải khai báo nếu dùng trong game.** Tọa độ theo `../khung-map/README.md` (dáng map phương án A, `map-dang-a.json` khóa ở commit `e4af3bf`).

| Tờ | Trạng thái |
|---|---|
| `ember-mooring.png` | GDM duyệt 2026-12-24, gồm cả bản sửa: phao đèn trắng, vỏ trạm v2 đúng tỉ lệ, cửa khí dời x 0,4, bóng Cinder ở L4 |
| `recovery-corridor.png` | GDM duyệt 2026-12-24. Sau duyệt chỉ dời tên tờ và vẽ lại ô mặt bằng: chữ to, số theo dáng map A (dài 72 u, 34 phao). Dải trong tranh vẽ dài hơn dải thật để lấp khung |
| `loi-vao-cinder.png` | Sửa vòng 2: lòng cửa có chiều sâu, trụ phải gãy, cánh cửa bật khỏi khung. GDM duyệt 2026-12-24 |
| `ran-vun.png` | Sửa vòng 2: mỗi cụm 6 tấm có 2 tấm vỡ góc trên, 1 tấm lộ bề dày. GDM duyệt 2026-12-24. Sau duyệt chỉ sửa số trong ô mặt bằng theo dáng map A (x 480 đến 488, dài 192 u) |
| `ba-hazard.png` | ART-46. GDM duyệt 2026-12-24. Phiên `art-scrapmaw` đọc `kit/cap.png` và kiểu tia điện ở tờ này: giữ nguyên tên và hình file đó |
| `khu-gan.png`, `khu-giua.png`, `khu-xa.png`, `tong-the-chuong-1.png` | ART-51, dựng theo dáng map phương án A. GDM duyệt 2026-12-24. Bản 240 x 96 u GDM đã duyệt 2026-12-24 nằm trong Git |
| `oxygen-cache.png` | ENV-27, hai trạng thái. Chưa duyệt |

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
| `corridor-phao` | x -6 và 0, y từ 2 đến 70, cách nhau 4 u. Bỏ (0, 34) và (0, 38). Tổng 34 | rộng 0,55 u, đỉnh cao hơn tầm bay 0,3 u |
| `ran-a`, `ran-b` | (240, y), xen kẽ mỗi 12 u, chu kỳ 24 u | 8 x 12 u, cao tới 5,2 u |
| `vo-tren-a`, `-b`, `vo-ben-a`, `-b` | không còn dùng từ bản nét Cinder | mặt trên 4 x 4 u, mặt bên, ảnh phẳng chưa xiên |
| `mep-vo-a`, `-b`, `than-be` | hình mẫu, không đặt lên map | thân cao có hai đầu gãy, thân thấp có gân ngang, thân rộng có bệ tám cạnh. Dựng bằng `xac.py`, không tốn lượt sinh |
| `da-a`, `-b`, `-c` | theo bảng README | vẽ ở r 1,6 u, thu phóng theo r |
| `oxygen-cache-con`, `-da-dung` | theo `oxygen_cache` trong JSON, đổi mỗi chuyến | tròn r 0,4, cao 1 u |
| `cap` | hai đầu H02 | đế 0,8 u, lõi cao 0,62 u nằm đúng tầm bay |
| `ong`, `ong-y` | miệng ống H03, thổi +x và +y | dài 1,4 u |
| `manh-troi` | tâm H01 | r 1 u, cắt từ `../cinder-trong/gen/c2-manh-troi-a-1.png` (chỉ đọc) |

`ghep.py` tự đo mép từng cụm mỗi lần chạy, quá 0,3 u là báo lỗi. Lệch lớn nhất: Ember 0,04 u, Cinder 0,07 u, chân Rạn vụn 0,03 u. Đỉnh tấm Rạn vụn ngả thêm sang trái tối đa 0,59 u, chân tường không ngả. Phao Corridor dời 24 u thì trùng khít.

## Số GDM chốt 2026-12-24

- Phao Corridor: dải dài 72 u, mỗi hàng 18 phao, bỏ hai phao sát trụ cửa khí, tổng 34. Mọi tờ lấy chung hàm `phao()` trong `ghep.py`, sai số là script dừng.
- Màu đèn cho mọi tờ: đèn trạm Ember trắng sáng đều, đèn xác hổ phách, thưa, có cái tắt. Ánh sáng trong cửa Cinder đã đổi sang hổ phách nhạt.
- Rạn vụn có hình riêng, dài 192 u, ghép 16 cụm.

## Rạn vụn, số để chuyển GDM

Hai file, mỗi file đặt 8 lần. Cụm a ở y -48, -24 rồi cứ 24 u tới 120. Cụm b ở y -36, -12 rồi cứ 24 u tới 132. Mốc đặt là góc tây nam của cụm, x 240.

| Hình | Chân (u) | Khung ảnh (u) | PNG hiện có, 64 px mỗi u | Cỡ cần ở 108 px mỗi u |
|---|---|---|---|---|
| `kit/ran-a.png` | 8 x 12 | 13,1 x 11,5 | 836 x 735 | 1411 x 1240 |
| `kit/ran-b.png` | 8 x 12 | 12,8 x 12,2 | 820 x 778 | 1384 x 1313 |
| Nửa tường, ghép 8 cụm | 8 x 96 | 72,2 x 54,2 | 4621 x 3466 | 7799 x 5849 |

Khung ảnh là bề ngang và bề cao trên màn, gồm cả phần tấm vỏ ngả ra. Cao nhất 5,2 u tính theo chiều cao thật.

## Dựng lại

`python -X utf8 khung.py` (khối đúng cỡ), `bash gen.sh <tên> v1` (GPT đồ nét), `python -X utf8 kit.py` (tách nền, ép về đúng cỡ khối), `python -X utf8 ghep.py` (cả bốn tờ, hoặc thêm `ember`, `cinder`, `corridor`, `ran`), `python -X utf8 bai.py` (`mep`, `hazard`, `gan`, `giua`, `xa`, `tong`). `python -X utf8 xac.py` là tự kiểm của bộ vẽ thân tàu.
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

- `bai.py` lấy tọa độ từ `map-dang-a.json` và tên từ `map-dang-a-ten.json` qua `dang.py`. Bảng trong `../khung-map/README.md` do `khung_ngoai.py` ghi từ cùng file, mỗi lần chạy tự so điểm chân với cột px, quá 1 px là dừng.
- Hazard vẽ đủ theo `hazard` trong JSON.
- Bờ và khoảng đặc: xem mục ART-51.
- Khu bên cạnh chìm dần trong 10 u. Sống Tàu và khoảng đặc quanh nó thuộc trọn khu Giữa. Thân tàu dựng một lần nên mọi tờ và ô cỡ thật cùng một hình.

## ART-51, dáng map phương án A

| File | Việc |
|---|---|
| `dang.py` | Đọc JSON, chia khu, px mỗi u và tâm bốn khung. Chạy riêng để kiểm dữ liệu |
| `vien.py` | Khoảng cách tới viền gấp khúc bất kỳ, có góc lõm và khoảng đặc |
| `bo.py` | Bờ, khoảng đặc, nền màu theo khu |
| `bai.py gan giua xa tong` | Bốn tờ map |
| `chu_map.py` | Lớp chữ, vẽ sau cùng: tự tìm chỗ trống, tự kiểm khung chữ |
| `do.py` | Cổng đo, khoảng 2 phút |

Map đổi thì chạy `../khung-map/khung_ngoai.py`, rồi `bai.py`, rồi `do.py`.

| Phép đo | Khu Gần | Khu Giữa | Khu Xa | Tổng thể |
|---|---|---|---|---|
| px mỗi u | 11 | 8 | 7,8 | 5,2 |
| Hàng trong bảng, điểm chân lệch nhiều nhất | 58, 0,5 px | 124, 0,5 px | 349, 0,5 px | 31, 0,5 px |
| Điểm thân tàu lọt ngoài chân | 0 / 2.520 | 0 / 6.210 | 0 / 4.122 | |
| Hụt sâu nhất (tối đa 0,4 u) | 0,382 u | 0,382 u | 0,396 u | |
| Hạt nóc (Cinder 1,56%) | 1,56% | 1,56% | 1,59% | |
| Hạt vách phải (4,15 tới 5,38%) | 5,20% | 4,94% | 5,08% | |
| Hạt vách trái (3,82 tới 5,06%) | 4,24% | 4,05% | 4,08% | |
| Nét (5,4 tới 5,95 px) | 5,80 px | 5,90 px | 5,80 px | |

Bờ có 668 mảnh, 0 mảnh lấn vào vùng chơi, mảnh gần nhất cách viền 0,15 u. Viền ngoài có bờ che 44,3% chiều dài, tính chỗ cách mảnh bờ hoặc xác lớn dưới 2 u (GDM cần 40 tới 50%). Tính dưới 3 u thì là 52,2%.

- **Bờ đặc:** chỉ ở chỗ JSON có `bo_dac` và `bo_lon`, dày thêm ở hai bên miệng ngách và hẻm. `bo_dac` không vẽ từng món mà gộp thành mảnh lớn rời nhau: khu Gần và Giữa là tấm vỏ, khu Xa là đá.
- **Viền mở:** chỗ còn lại nhìn thẳng ra trời sao. Nửa số viên `vien_mo` được vẽ, mờ và nhỏ.
- **Khoảng đặc (`vien.lo`):** ba lớp xác vỏ chồng nhau trên nền tối, không để lòng rỗng.
- **Sống Tàu:** đường ghép ngang trục dài cách khoảng 17 u, hai đầu gãy, bốn lỗ thủng nhỏ, ba cửa sập. Lòng ngách 4 cắt mái.
- **Dấu miệng ngách** đặt trên bờ hai bên lối, không chắn lối. Phao ngách 1 dùng hổ phách vì vàng dành cho báo đòn.
- **Tờ map:** Beacon và Oxygen Cache vẽ to gấp đôi, có ghi trên tờ nào có chúng. Ô cỡ thật vẽ đúng cỡ. Tờ tổng thể bỏ vật khai thác và đá dưới 1,25 u.
- **Chữ:** đọc thẳng `map-dang-a-ten.json`, không gõ tay. Trên tranh chỉ tám vùng và The Keel có mô tả, còn lại ghi tên hoặc dấu, mô tả nằm trong bảng. Mô tả 22 px ở 4K (11 px ở 1920x1080), màu `#E6E4F2`, hai dòng gần bằng nhau, câu dưới sáu chữ để một dòng (Lead 2026-12-24). `chu_map.py` dừng nếu có khung chữ tràn mép, đè chữ khác, đè ô cỡ thật, dấu số, cụm mốc hay miệng ngách. File tên đổi thì chỉ cần chạy lại `bai.py`.
- **Chưa vẽ:** mốc nhìn ở `map.md` mục 2.11. Ống xì ngoài hướng +x và +y dùng tạm hình xoay.

Số đo ở mục dưới là của map 240 x 96 u, giữ làm mốc.

## Bộ thân tàu (`xac.py`)

| Phần | Luật |
|---|---|
| Thân | Khối chạm nhau, cùng cao thì liền một thân. Dãy ngang gãy ở chỗ giáp hai mảnh 40 u, boong thấp vẫn liền nên không có khe hở |
| Vát | Góc lồi vát 0,54 u (thân cao 2,4 u) hoặc 0,45 u (khối 1,2 và 1,6 u) |
| Đầu gãy | Hai lớp vỏ sáng kẹp lõi tối như Rạn vụn, lùi từ 0,55 tới 1,8 u. Phần mẻ còn boong cao 45% thân. Thân từ 5 u một đầu, từ 8 u hai đầu nếu có đủ đầu tự do |
| Điểm nhận diện | Mỗi thân một cái, thân dài hơn 45 u được hai: bệ tám cạnh (rộng từ 5 u), nắp hầm, hoặc hai gân ngang. Các điểm cách nhau từ 9 u |
| Sắc độ | Khối 1,2 và 1,6 u tối bằng 76% thân 2,4 u |
| Đường ghép tấm | Chỉ kẻ ngang trục dài, thân ngắn cách khoảng 3,5 u, thân từ 9 u cách khoảng 7 u |

Nét lấy số từ `kit/cinder-than.png`, vẽ hoàn toàn bằng code. Bộ `kit/vo-*` không còn dùng.

| Nét | Vỏ Cinder | Thân xác tàu |
|---|---|---|
| Màu mực gốc | (29, 32, 69) | cùng số, hạ sáng như Cinder |
| Độ dày viền | 1,1 tới 2,0 px ở 33 px mỗi u, trung vị 1,8 px, bằng 0,055 u | 0,055 u |
| Cạnh đứng ở ô cỡ thật | 5,0 px | 5,5 px |
| Viền ngoài, cạnh gờ vát | nét liền, nét đứt | nét liền, nét đứt dài 0,42 u hở 0,08 u |
| Đường ghép tấm | không có | nét đứt 0,048 u, khoảng 5 px ở 108 px mỗi u |

Đo từng tờ bằng `python -X utf8 do.py`, tám khối lớn nhất mỗi khu, ở ô cỡ thật. Hạt giấy là độ lệch chuẩn độ sáng chia độ sáng trung bình, cửa sổ 46 x 30 px, lấy trung vị. Nét là cạnh đứng.

| Phép đo | Vỏ Cinder | Khu Gần | Khu Giữa | Khu Xa |
|---|---|---|---|---|
| Nét (px) | 5,4 tới 5,95 | 5,80 | 5,55 | 5,62 |
| Hạt vách phải | 4,15 tới 5,38% | 5,29% | 5,25% | 5,04% |
| Hạt vách trái | 3,82 tới 5,06% | 4,01% | 3,95% | 3,97% |
| Hạt nóc | 1,56% | 1,59% | 1,57% | 1,57% |
| Điểm lọt ngoài chân | | 0 / 6.750 | 0 / 4.725 | 0 / 4.932 |
| Hụt sâu nhất (tối đa 0,4 u) | | 0,382 u | 0,396 u | 0,382 u |
| Mảnh rìa lấn vùng chơi | | 0 / 247 | 0 / 208 | 0 / 276 |

Cả ba khu đạt, lệch cho phép 15% so với khoảng đo của Cinder. Hạt nóc 1,56% của Cinder đo trên trọn nóc sáng. Số 1,93% ghi ở bản trước đo sai vì chỉ lấy một góc nhỏ, làm nóc xác tàu ra 2,06 tới 2,08%, nên `HAT["noc"]` hạ từ 0,021 xuống 0,016 (Art Lead đồng ý 2026-12-24). Khu Giữa trước và sau: hình khối và đường bao không đổi, màu lệch tối đa 3/255 ở nóc và đá.

Tờ tổng thể gồm cả ba khu nên hình học lấy theo bảng trên. Ở 10 px mỗi u nét đứt chỉ còn những chấm vụn, làm rối mép, nên tờ này bỏ nét đứt (`ve(..., dut=False)`), giữ viền ngoài và hạt giấy.

Đá cũng có viền mực và hạt giấy này (`xac.ve_da`).

Số đo 2026-12-24, cả map: 16.407 điểm biên thân tàu, 0 điểm lọt ra ngoài chân va chạm. Hình phủ 98,5% diện tích chân, chỗ hụt sâu nhất 0,397 u (mức cho phép 0,4 u). Collider giữ chữ nhật.

Mảnh vỡ rìa bắc và nam: 434 mảnh vỏ và 297 viên đá, 0 mảnh có chân nằm trong y từ 0 tới 96. Mảnh gần nhất cách mép 0,1 u. Hàm `ria` cũ chỉ tính tâm mảnh, nay tính cả bề ngang.

## Góc vỏ Cinder so với chân va chạm

| Khối | Góc nam | Góc đông | Góc tây | Góc bắc |
|---|---|---|---|---|
| V1 | 0,38 | 0,25 | 0,40 | **0,73** |
| V2 | **0,87** | **0,85** | khuất | **1,08** |
| V3 | khuất | 0,40 | khuất | **0,72** |
| V4 | **0,73** | **0,71** | khuất | khuất |
| V5 | 0,21 | 0,12 | 0,21 | **0,64** |
| V6 | 0,24 | 0,26 | 0,14 | **0,54** |

Đơn vị u, in đậm là quá 0,4 u. Khuất là bị khối khác che nên không thấy hụt. Góc bắc không thấy chân, phải đo ở mép nóc, nên số gồm cả gờ vát và có thể lớn hơn chân thật. GDM chốt 2026-12-24: giữ hình, va chạm của sáu khối trong Unity vát theo hình (`map.md`).

## Oxygen Cache (ENV-27, `cache.py`)

Dựng bằng code, không sinh ảnh: khối 3D nhỏ chiếu đúng góc camera, bóng cứng ba tông. Chạy `python -X utf8 cache.py`.

| Trạng thái | Đèn | Van | Đồng hồ |
|---|---|---|---|
| Còn khí | sáng, có quầng lam | nằm ngang trên cổ bình | cung lam, kim ở mức đầy |
| Đã dùng | tắt hẳn | bật nghiêng sang phải, lộ miệng ống | cung xám, kim về 0 |

| Phép đo | Oxygen Cache | Mốc |
|---|---|---|
| Cỡ ở 108 px mỗi u | 86 x 120 px, đã dùng 86 x 124 px | khung 86 x 138 px. Thấp hơn vì đỉnh là van nhỏ, không phải nắp rộng bằng thân |
| Bán kính, cao | 0,398 u, 0,985 u. Đã dùng 0,419 u ở vành van, 1,0 u | 0,4 u, 1 u |
| Độ dày nét | 0,015 u | cửa khí Ember Mooring 0,014 u |
| Hạt mặt sáng, mặt tối | 1,45%, 2,81% | phao Recovery Corridor 1,43%, 2,79% |
| Sắc lam (vòng màu) | 194 độ | CON-101 197 độ, Recall Beacon 184 độ |
| Điểm ảnh vàng hoặc đỏ | 0 | 0 |
| Tô đen hai trạng thái | lệch nhau 9,8% diện tích, đều ở van | |

Ba tờ map: ngoài vùng Oxygen Cache và nhãn của nó, 0 điểm ảnh đổi.

## Tự quyết, cần người duyệt xem

- Recall Beacon dùng `../icon-vat-pham/gp_recall_beacon.png`, cao 2 u.
- Oxygen Cache: quầng lam quanh bình còn khí là code vẽ khi ghép, không nằm trong PNG.
- Đá `G-M05` là ba khối chữ nhật trong GDD, vẽ thành đống đá nằm trọn trong chân khối.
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

- Việt 1 u, Niamh 0,94 u nhìn xiên 45 độ lấy từ `gen/nguoi-xien-v2.png`, đồ ngoài mới Lead chốt 2026-12-24 (ART-64).
- Data greybox ghi 4 Driftmoth ở `AN-EMBER:D1`, brief yêu cầu 1, tờ vẽ 1.
- Lòng cửa khí 4 u, cửa Cinder 4 u, sàn và Corridor 6 u đều là số tạm.
- Ô cỡ thật phóng hình 1,6 đến 1,7 lần (Cinder, Rạn vụn) nên nét hơi nhòe. Asset thật cần vẽ ở 108 px mỗi u.
