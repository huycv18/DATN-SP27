# K13: bên trong Station Cinder

Đồ đạc trong tranh chưa đúng tỉ lệ với người, xem `projects/game-moi/ban-giao/art/ti-le-do-vat.md` (gốc repo). Hình trong game đã thu ở ART-58.

Ngày 2026-12-24. Ảnh AI (GPT), concept, người dùng duyệt 2026-12-24. Phải khai báo nếu dùng trong game. Hướng của artist, trình Lead sau.

## Bản trình (1920x1080)

| Tờ | Gồm | Lượt sinh | Tự soi |
|---|---|---|---|
| `c1-cua-khi.png` | Cửa khí hỏng, Recall Beacon B1, tủ đồ, lối sang C2 | 2/3 | Đạt |
| `c3-ngu-dong.png` | Buồng Ingrid còn chạy, buồng đã tắt, nhật ký trạm (sổ STY-101), hòm SLV-111, vách sập C4 có khe lọt đèn | 1/3 | Đạt |
| `c6-khoang-may.png` | Scrapmaw pha 1 quấn lõi hổ phách với 3 neo, hai cáp chập, kho SLV-112, cửa C7 và D2 | 1/3 | Đạt, còn lỗi ở dưới |
| `cinder-ba-khu.png` | Ba khu cạnh nhau và sơ đồ nối khu theo `map.md` 2.10.1 | 0 | Đạt |

Scrapmaw ghép nguyên từ `../driftlife/scrapmaw-pha1-v1-1.png`, phòng không vẽ lõi riêng. Nhân vật lấy dáng bay `../vanh-dai/bay-v1-1.png`, bỏ quầng mờ. Recall Beacon và sổ STY-101 lấy PNG ở `../icon-vat-pham/`. C1 xóa bệ đèn cũ bằng một lượt --edit (`gen/c1-b-1.png`), chỉ lấy đúng vùng đó.

## Lỗi còn lại

- Dáng bay vẽ ngang tầm mắt, phòng nhìn xuống 45 độ.
- Niamh cao 112 px tính cả ngọn phun, mặt không đọc được.
- Beacon và quyển sổ nét mịn và sạch hơn tường, nhìn ra là hình ghép.
- C6: Scrapmaw che hai đầu cáp đứt nên tia lửa vẽ bằng code ở đoạn cáp còn lộ. Hai cửa ở C6 (C7, D2) chưa khác nhau rõ, cửa D2 chỉ là khoảng hở.
- C1, C3: lối đi sang hành lang là khoảng hở ở vách thấp, chưa có khung cửa.
- Ba phòng cùng một dáng bát giác, bố cục trong phòng là đề xuất.

## Chỗ GDD chưa chốt hoặc đang lệch

- Cỡ nhân vật: GDD ghi 1 u là 108 px ở 1080p (`ky-thuat.md` 2.6, `ho-so-nhan-vat.md` mục 2). Bộ này dùng Việt 140 px theo brief, tức phóng khoảng 1,3 lần so với camera trong game. Phòng cũng phóng theo.
- Kích thước phòng, vị trí cửa, hình Beacon GDD chưa tả.
- C2, C5, C7 không nằm trong phần việc này.

## Chạy lại

`khung_cinder.py` dựng khung khối (dùng `../tram/iso.py`), prompt ở `prompt/`, ảnh sinh ở `gen/`, `ghep_cinder.py` ghép cả bốn tờ (cần `vanh-dai/` và `icon-vat-pham/`).

## C6 bản 2 theo GDD mới (ART-39 chặng 1, 2026-12-24)

Trạng thái: Lead duyệt 2026-12-24, đã sửa hai lỗi Lead nêu: vá đế trụ lõi và thêm tia lửa hai cáp, đều bằng code trong `ghep_c6_v2.py`. `c6-khoang-may.png` cũ giữ để tra, sai bố cục trận.

| Tờ | Gồm | Lượt sinh |
|---|---|---|
| `c6-khoang-may-v2.png` | Phòng 16 x 12 u, ba xúc tu tới đúng ba tường, D2 mở, C7 đóng, vòng quét 4 u, bóng đen 1 u | 1/4, ảnh AI |
| `c6-bo-cuc-tran.png` | Mặt bằng có số đo, tầm Tether 7 u, chỗ đứng bắn | 0, dựng bằng code |

- Vành neo trên ảnh lệch khung 0,18 u (bắc), 0,22 u (đông), 0,38 u (nam). Ngưỡng 0,5 u.
- Chạy lại, chỉ cần Pillow: `khung_c6_v2.py` dựng khung, prompt ở `prompt/p-c6-v2.txt`, ref là `khung/c6-v2.png`, `khung/c6-v2-ref-quai.png`, `gen/c6-a-1.png`. `do_c6_v2.py gen/c6-v2-a-1.png` đo neo, `ghep_c6_v2.py gen/c6-v2-a-1.png` ghép hai tờ.
- Còn sai: bóng người vẽ ngang tầm mắt, chờ dáng xiên 45 độ.
- Bản 2 vẽ trước khi GDD có số cho cửa C7, kho SLV-112, tia cáp chập và luật xúc tu. Số đúng ở mục C6 bản 3.

## C1 bản 2 và tờ ba khu (ART-39 chặng 2, 2026-12-24)

Trạng thái: Lead duyệt C1 và tờ ba khu 2026-12-24. Sau đó mép tường C1 được kéo bớt vàng bằng code (`bot_vang`), tờ ba khu ghép lại với C3 mới, GDM duyệt 2026-12-24. `c1-cua-khi.png`, `cinder-ba-khu.png` cũ giữ để tra, C1 cũ vẽ ngược hai lối.

| Tờ | Gồm | Lượt sinh |
|---|---|---|
| `c1-cua-khi-v2.png` | Phòng 8 x 12 u, cửa khí hỏng ở tường tây, lối sang C2 ở tường đông, Beacon B1 ở (4, 4), bóng đen 1 u | 1/4, ảnh AI |
| `cinder-ba-khu-v2.png` | C1, C3, C6 bản 2, cùng 30 px mỗi u, sơ đồ nối phòng | 0, ghép bằng code |

- C1 vẽ ở 76 px mỗi u để vừa cả phòng trong khung. Cỡ trong game là 108 px mỗi u.
- Chạy lại, cần Pillow, numpy, scipy: `khung_c1_v2.py` dựng khung, prompt ở `prompt/p-c1-v2.txt`, ref là `khung/c1-v2.png`, `gen/c6-v2-a-1.png`. `ghep_c1_v2.py gen/c1-v2-a-1.png gen/c3-v2-a-1.png` ghép C1, C3 và tờ ba khu.
- Còn sai: Beacon là PNG ghép, nét sạch hơn phòng.
- GDD chưa ghi, hình tự đặt: Y và bề rộng hai cửa C1 (đều Y 4 đến 8, rộng 4 u), chiều cao Beacon (1,5 u), chỗ tủ đồ (X 1,3 đến 5,3).
- `map.md` 6.5 đã nhận hai cửa C1 ở Y 4 đến 8 (PROPOSED), nhưng `object-nen-va-map.md` ENV-50 vẫn ghi cửa ra The Wake rộng 6 u.
- C6 lệch bản GDD mới: `map.md` ghi cửa C7 rộng 3 u (Y 8,5 đến 11,5), hình vẽ 2,6 u. ENV-53 ghi kho SLV-112 cỡ 1,3 x 0,9 x 0,8 u, hình vẽ 1,7 x 1,3 x 1 u.

## C3 bản 2 (ART-39 chặng 2b, 2026-12-24)

Trạng thái: GDM duyệt 2026-12-24. `c3-ngu-dong.png` cũ giữ để tra.

| Tờ | Gồm | Lượt sinh |
|---|---|---|
| `c3-ngu-dong-v2.png` | Phòng 16 x 12 u, buồng Ingrid (8, 3), buồng tắt (12, 3), bệ nhật ký (4, 8), lối xuống C2, vách sập C4, hòm SLV-111, bóng đen 1 u | 2/4, ảnh AI |

- Lượt 1 vẽ cả phòng (`gen/c3-v2-a-1.png`), buồng ra dài 2,5 u và lệch hướng. Lượt 2 vẽ riêng hai buồng đúng hướng (`gen/c3-buong-v2-a-1.png`), `sua_do` trong `ghep_c1_v2.py` vá sàn rồi dán buồng đúng 2 u.
- Chạy lại: `khung_c3_v2.py`, `khung_buong_v2.py` dựng khung, prompt ở `prompt/p-c3-v2.txt`, `prompt/p-c3-buong-v2.txt`, ref là hai khung đó cùng `khung/c3-v2-ref-phong.png`, `khung/c3-v2-ref-buong.png`.
- Còn sai: nét viền hai buồng mảnh hơn nét của phòng vì thu nhỏ từ bản vẽ lớn. Sổ STY-101 là PNG ghép.
- Hòm SLV-111 dời bằng code về (14, 9,5), dài 1 u, theo `map.md` 6.5 và ENV-52. Ảnh sinh đặt ở (10,5, 11,45) và to 1,3 lần. Đo lại trên tờ cuối: (14,15, 9,66). `khung/c3-v2.png` đã sửa theo chỗ mới, khung dùng lúc sinh ảnh giữ ở `khung/c3-v2-luot-1.png`.
- GDD chưa ghi, hình tự đặt: đoạn sập trên tường đông Y 3 đến 9. GDD ghi C4 là khối 2 x 12 u, tức sập hết tường đông.
- Sửa nốt 2026-12-24: xóa sao nền trong vùng chữ của tờ C3 (`bo_sao`). Chấm ở dòng "D2, mở từ C1.8" của tờ ba khu là đoạn đường nối lòi ra sau chữ, không phải sao, đã ngắt đường ở chỗ chữ.

## C2 (ART-45, 2026-12-24)

Trạng thái: GDM duyệt 2026-12-24, giữ trụ cắm nguồn cạnh D1.

| Tờ | Gồm | Lượt sinh |
|---|---|---|
| `c2-hanh-lang.png` | Hành lang 32 x 12 u, lối từ C1, lối sang C3, D1 và D2 đóng, B3, hòm SLV-111, hai mảnh trôi H01, sáu Driftmoth, hai mảnh SLV-101, Việt 1 u, ô cỡ thật 108 px mỗi u | 4/4, ảnh AI |

- Vẽ hai nửa chồng mép 4 u để giữ nét, ghép ở đường nối sàn x = 24. Lượt 3 vẽ hai mảnh trôi. Lượt 4 vẽ lại riêng cửa D2 vì vết lồi ở lượt 1 phình quá to.
- Đo lại trên ảnh sinh: khung C3 lệch tối đa 0,12 u, D1 0,16 u, trụ nguồn 0, D2 0,18 u (ngưỡng 0,3 u). `ghep_c2.py` tự đo mỗi lần chạy, số px đọc bằng mắt trên ảnh. Vật ghép bằng code đúng tọa độ khung 05.
- Chạy lại: `khung_c2.py` dựng khung, prompt ở `prompt/p-c2-*.txt`, ref là `khung/c2-*.png`, `gen/c6-v2-a-1.png`, `gen/c1-v2-a-1.png`. `ghep_c2.py` ghép tờ. `soi_khung.py` chồng nét khung lên ảnh sinh để soi lệch.
- B3 vẽ tắt: GDD ghi B3 chỉ bật khi D2 đã mở (PROPOSED).
- GDD chưa ghi, hình tự đặt: hình hai cửa, trụ nguồn cạnh D1 ở (34,1, 11,7) để cắm Bộ kích nguồn, vết lồi ở D2, chỗ phế liệu và Driftmoth.
- Còn sai: ở cỡ 108 px mỗi u nền phòng hơi mềm vì ảnh sinh chỉ khoảng 52 px mỗi u, riêng cửa D2 nét hơn.

## C5, C7, C3 bản 3 và tờ cả trạm (ART-45, 2026-12-24)

Trạng thái: GDM duyệt 2026-12-24, đã sửa theo ba điều GDM quyết ở mục dưới.

| Tờ | Gồm | Lượt sinh |
|---|---|---|
| `c5-ngu-dong-phai.png` | Phòng 14 x 12 u, D1 mở nhìn từ trong, buồng của Linh, buồng tắt (M2), hòm BPR-112, vách sập C4, Việt 1 u, ô cỡ thật | 1/4, ảnh AI |
| `c7-khoang-lai.png` | Phòng 8 x 24 u, cửa từ C6 mở, bàn lái, hai ghế (một đổ), cửa sổ mũi, khe M3, khe V1, B2, hòm SLV-111, Việt 1 u, ô cỡ thật | 2/4, ảnh AI |
| `c3-ngu-dong-v3.png` | C3 bản 2 thay hòm nâu bằng `ic_slv111_hom_seed.png`, dài 1,1 u, ánh lọt khe nứt C4 xanh ngọc, Việt nhìn xiên 45 độ thay bóng đen | 0, bằng code |
| `cinder-bay-khu.png` | Cả trạm 64 x 24 u, 2560x1440, 28,5 px mỗi u, hai khối sập, tên khu, tên cửa, thứ tự ba khu | 0, ghép bằng code |

- C7 lượt 1 vẽ ghế như khối hộp, lượt 2 vẽ lại riêng hai ghế. Hai trụ cửa C7 hạ về màu thép sẫm bằng code cho khớp cửa ở C6.
- Buồng của Linh (`vat_buong.py`): lấy buồng chạy đã duyệt ở C3, giữ đèn xanh ngọc, ghép hình Linh đã duyệt ở `../nguoi/nam-buong-ingrid-linh.png` vào sau kính. Không sinh ảnh.
- Màu đèn đã chốt (Art Lead báo 2026-12-24): đèn trong xác tàu hổ phách, thưa, có cái tắt. Đèn trắng sáng đều chỉ cho trạm Ember. Đã áp: trụ nguồn D1, đèn tường C7 (Y 20,5 sáng, Y 3 tắt, vẽ bằng code). C5 không thêm đèn tường để buồng Linh là chỗ sáng chính.
- Đo lại bằng máy (`do()` trong `ghep_c57.py`, ngưỡng 0,3 u): C5 lệch tối đa 0,15 u, C7 0,08 u. Độ khớp nét 0,28 tới 0,70, thấp nhất ở trụ trái D1, chỗ đó đã soi thêm bằng nét khung chồng. Vật ghép bằng code đúng tọa độ khung 05.
- Tờ cả trạm vẽ mọi cửa lúc đã mở nên không phải một thời điểm trong game: Scrapmaw còn sống mà cửa C7 đã mở. Tường thấp của phòng sau che tường cao của phòng trước, nên chân bám trên tường đông C6 và cửa C7 đóng không thấy ở tờ này.
- Chạy lại: `khung_c57.py` dựng khung, prompt ở `prompt/p-c5.txt`, `prompt/p-c7.txt`, `prompt/p-c7-ghe.txt`, `gen45.sh` sinh ảnh, `ghep_c57.py` ghép C5 và C7, `ghep_bay_khu.py` ghép cả trạm. C3 bản 3: gọi `c3(gen/c3-v2-a-1.png, 3)` trong `ghep_c1_v2.py`.
- GDD chưa ghi, hình tự đặt: cửa sổ mũi ở tường đông C7, bàn lái ở (62,9, 13), hình máy liên lạc ở M3, đế tròn ở V1, chỗ ba tấm sập nhô vào C5.

GDM quyết 2026-12-24 (luật trong GDD ở commit `cc98713`), đã sửa bằng code, không sinh ảnh:

1. Buồng còn chạy luôn đèn xanh ngọc. Đổi ở C5, khe C4 của C3 bản 3, tờ cả trạm, `../nguoi/nam-buong-ingrid-linh.png` (cả hai buồng).
2. Khe V1 dời từ (58, 10) sang (58, 13). Cách ghế đổ 1,3 u trên màn, không phải dời ghế.
3. Tia Cáp chập trắng lam, mỗi cáp đủ hai đầu. Làm ở C6 bản 3 dưới đây.
4. Cánh và trụ D2 ở tờ cả trạm đổi sang thép sẫm cho khớp tờ C2.

## C6 bản 3 (2026-12-24)

Trạng thái: GDM duyệt 2026-12-24, đã dời kho theo điều kiện duyệt (luật ở commit `e6bda4e`). Bản 2 giữ nguyên.

| Tờ | Gồm | Lượt sinh |
|---|---|---|
| `c6-khoang-may-v3.png` | Hai Cáp chập đủ hai đầu và tia (42, 10) đến (46, 10), (50, 2) đến (54, 2). Kho theo hình `ic_slv112_kho_gia_co.png`, tâm (54,9, 3,9), dài 1,7 u. Bỏ hai đoạn cáp đen và tia vàng | 0, bằng code |
| `c6-bo-cuc-tran-v2.png` | Mặt bằng trận với hai tia và kho theo số trên, cửa C7 Y 8,5 đến 11,5 | 0, bằng code |

Khoảng hở quanh kho, đo bằng `do_de()`, đè là script dừng:

| Kho với | Trên hình | Trên mặt sàn |
|---|---|---|
| Đầu cáp (54, 2) | 0,45 u | 0,85 u |
| Neo đông | 0,50 u | 0,57 u |
| Xúc tu đông | 1,49 u | 1,03 u |

- GDM quyết: tia và đầu cáp không chặn Tether hay đạn, chỉ gây hại cho người và Driftlife trong tia. Xúc tu căng không chặn người bay qua, không chặn Tether.
- GDM quyết: đèn xanh ngọc chỉ cho buồng còn chạy có người bên trong. Buồng đang mở ở Ember giữ đèn kem.
- Cửa C7 trong hình phòng vẫn vẽ 2,6 u, GDD và tờ mặt bằng là 3 u.
- `ghep_c6_v3.py` ghép và đo, `va_anh.py` lấp chỗ bỏ vật cũ bằng mảng tường, sàn bên cạnh.
