# Concept Art v2, phần trạm (K02, K03, K18), 2026-12-24

Đồ đạc trong tranh chưa đúng tỉ lệ với người, xem `projects/game-moi/ban-giao/art/ti-le-do-vat.md` (gốc repo). Hình trong game đã thu ở ART-58.

**Ảnh AI (GPT), concept, người dùng duyệt 2026-12-24 kèm chỗ sửa (đã sửa). Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau.

## Bản trình

| Tờ | File | Cách làm | Ảnh gốc | Lượt vẽ |
|---|---|---|---|---|
| 1. Dáng vỏ Ember và Cinder | `01-dang-vo-v1.png` | khối dựng bằng code, GPT đồ nét, ghép bằng `to1.py` | `01-ember-v1-1.png`, `01-cinder-v1-1.png` | 2 |
| 2. Buồng ngủ đông 4 trạng thái | `02-buong-ngu-dong-v1.png` | vẽ lại tờ cũ K03, nhãn bằng `to2.py` | `02-buong-v1-1.png` | 1 |
| 3. Sơ đồ mặt bằng Ember | `03-so-do-ember-v1.png` | `to3_so_do.py`, không dùng AI | | 0 |
| 4. Ember cắt mái lúc hỏng | `04-cat-mai-v2.png` (v1 là bản cũ) | khối dựng bằng code, GPT đồ nét, vá ba vùng bằng `va4.py`, nhãn bằng `to4.py` | `04-cat-v1-1.png`, `04-cat-v2-1.png`, ghép ra `04-cat-v2-va.png` | 2 |

Prompt: `prompt-<tên ảnh gốc>.txt`. Hình học chung của tờ 1, 3, 4: `ember_hinh.py` (chạy trực tiếp để tự kiểm: phòng không chồng nhau, cảng kể cả tàu 17,7 x 14,0 u vừa khung 17,8 x 14,1 u).

Chạy lại: `ember_hinh.py`, `to3_so_do.py`, `iso.py`, `iso_cat.py`, `to2.py`, `va4.py`, `to4.py`. Tờ 1: `to1.py khung/01-ember-v1-can.png khung/01-cinder-v1-can.png` (hai file `-can` là ảnh gốc qua `chung.can_mau`).

## Đã chốt 2026-12-24

Dáng Ember: **C, đuôi đẩy**. Kích thước phòng, vị trí cửa ở tờ 3 vẫn là đề xuất vì GDD chưa chốt.

Sửa tờ 4 (v2): 4 buồng ngủ đông nằm ngang theo tờ 2, 1 buồng mở. Lối trung tâm sang Cảng thông, có vạch cảnh báo. Cửa neo 2 có khung cửa.

## Lỗi còn lại

- Tờ 1: bề mặt vỏ đơn giản, còn giống khối ghép. A, B chỉ là bóng phác từ code.
- Phòng ngủ đông vẽ ngày 23/12 (`boi-canh/01`) còn buồng dựng đứng, lệch tờ 2 và tờ 4 (nằm ngang).
- Tờ 4: cửa neo 2 nhìn nghiêng nên lòng cửa hẹp hơn cửa 1 và 3.
- Tờ 4: để lối sang Cảng thoáng, KH06 mất vách phía lối đi, mép lối đi thay vách.
- Tờ 4: mức hỏng nhẹ, trung tâm khá trống. Không đặt Việt vì đây là hình toàn trạm, Việt 140 px sẽ sai tỉ lệ.
- Tờ 4: bốn chỗ vách bịt của khoang sau MVP trông như tường thường.

## Chỗ GDD chưa chốt hoặc đang lệch

- TBD-20, TBD-24: kích thước phòng, vị trí cửa, thứ tự quanh trung tâm, vị trí máy trong cảng đều là đề xuất.
- `map.md` 3: vỏ Ember là ô 40 x 24 u, cụm module này 34 x 33 u chưa tính cánh pin.
- Phòng Cảng ở `C/15-style-citizen-sleeper/boi-canh/05-cang-v2` xếp 3 cửa neo thẳng hàng, khác chữ U (D-TRADE-22). Cần vẽ lại.
- Cinder: bố trí module lấy theo sơ đồ khu ở `map.md` 2.10.1, ngoại thất GDD chưa tả.

## Nguồn hình cho người dựng asset (Art Lead 2026-12-24)

Các tờ đã duyệt khác nhau vài chỗ. Dựng asset theo bảng này, không theo tờ khác.

| Phần | Lấy theo |
|---|---|
| Vách KH02 Cửa khí lúc hỏng | Chỉ nứt như SF2, không thủng. Lỗ thủng cạnh vòng cửa ở tờ 04 là sai, vì cửa khí chạy từ đầu game |
| Vách KH02 lúc đã sửa | Tờ 05, vá kín |
| Đồ đạc và lỗ thủng của KH05 Xưởng | Tờ 04 (hỏng) và tờ 05 (đã sửa) |
| Dock 2 và dock 3 | Tờ 06, hai càng mở. Vòm ở tờ 04 không dùng |
| SF2, SF3 | Chỉ lấy không khí và ánh sáng, không lấy đồ đạc hay vị trí |

## ART-47: Ember lúc hỏng bản 3 và phòng Cảng (2026-12-24)

Trạng thái: tờ 04 bản 3 và tờ 06 GDM duyệt 2026-12-24. Tờ 05 chưa duyệt. Ảnh AI (GPT), concept.

| Tờ | Gồm | Lượt sinh |
|---|---|---|
| `04-cat-mai-v3.png` | Sửa từ bản 2, giữ mặt bằng. Ba buồng ngủ đông tắt, nắp kim loại, biển tên trống, một buồng mở còn sáng. Xưởng, Khoang neo, Liên lạc, Cảng: vách nứt, mảnh vỡ sát vách, máy tắt. Liên lạc có quầy Shop đóng cửa cuốn. Cảng có ba máy khác dáng và quầy ba chỗ | 2/4 (`gen/04-a-1.png` Xưởng, `gen/04-b-1.png` ba phòng kia) |
| `06-cang.png` | KH07 sau khi sửa, 2560x1600, mọi hình ở 108 px mỗi u. Ba dock chữ U, kẹp mở, đóng, kẹt, Fabricator nguội, nóng, quá nhiệt, ba máy tô đen | 2/4 (`gen/06-cang-a-1.png`, `gen/06-o-a-1.png`) |
| `05-cat-mai-da-sua.png` | Ember cuối chương 1, sửa từ tờ 04 bản 3. KH04, KH05, KH06, KH07 chạy, đèn ấm. Cảng dùng đúng ba máy, quầy và ba dock của tờ 06. KH13 sáng 1 trong 5 phần. Ba buồng ngủ đông vẫn tắt. Khu hồi sức có hai buồng riêng của Ingrid và Linh, đang mở, không người, đèn kem. Vách KH02 vá kín | 4/4 (`gen/05-a-1.png` Xưởng, `gen/05-b-1.png` ba phòng kia, `gen/05-c-1.png` lấy lòng và nắp buồng mở, `gen/05-d-1.png` dock 2 và dock 3) |

- Hai người mặc đồ trong trạm bản 2, góc 3/4, cắt từ tờ bốn góc qua `../nguoi_moi.py` (ART-64). Bản nhìn xiên 45 độ cũ ở `gen/nguoi-tram-a-1.png`, không dùng nữa.
- Buồng tắt lấy từ `../cinder-trong/vat_buong.py`, lật gương. Buồng mở giữ đèn kem như tờ 2.
- Đo bằng máy, ngưỡng 0,3 u: tờ 6 lệch khung tối đa 0,04 u (tám vật), tờ 4 bản 3 lệch bản 2 tối đa 0,03 u (bốn phòng).
- Tờ 05 đo lệch tờ 04 bản 3: 0,00 u ở năm phòng (`ghep_05.py`). Ảnh sinh dựng vách bịt lối trung tâm sang Khoang neo, đã trả lại lối đi bằng code (`LOI_NEO`). Phần sáng của KH13 và ánh ấm hắt ra miệng cửa cũng làm bằng code.
- Dock 2 và dock 3 ở tờ 05 lấy hình tờ 06 (hai càng, lối mở). Tờ 04 bản 3 vẫn vẽ hai chỗ này bằng vòm như bản 2, khác tờ 06.
- **Luật đèn buồng:** xanh ngọc chỉ dành cho buồng đang chạy có người. Buồng mở không người dùng đèn kem. Buồng tắt nắp kim loại, không đèn.
- Hai buồng ở khu hồi sức và vách KH02 ở tờ 05 ghép bằng code: thân buồng từ hình đã duyệt ở Cinder, lòng và nắp từ buồng mở trong tờ, vách từ vách phải Xưởng đã vá. Hai buồng đứng hai bên cửa, lối giữa còn khoảng 2 u, bằng bề rộng cửa. Bản hai giường của ảnh sinh đã bỏ, giường có sẵn của tờ 04 cũng xóa.
- Trung tâm ở tờ 05 vẫn nứt nhẹ, vì GDD không có luật sửa trung tâm.
- Chạy lại: `khung_cang.py`, `gen.sh`, `ghep_06.py`, `va4.py`, `ghep_04_v3.py`, `ghep_05.py`. Prompt ở `prompt/`.
- **Luật GDM 2026-12-24: tay quay của Van làm mát luôn thấy trọn**, kể cả khi Fabricator bốc khói lúc quá nhiệt. Ba máy giữ nguyên tọa độ. Khói thoát ở vai trái máy, lệch sang trái. `ghep_06.py` đặt máy quá nhiệt vào phòng để kiểm (`do_khoi`): khói cách mép vòng tay quay 0,3 lần bán kính, che là script dừng. Ảnh sinh vẽ khói bay thẳng lên, đè đúng tay quay, nên đã dời bằng code.
- Ô tô đen lấy từ khung khối `khung_cang.py`, không lấy từ nét vẽ cuối. Ba máy đứng sát nhau nên bóng dính liền, vẫn nhận ra nhờ vòng tay quay, khối vuông và bình ngang.
- Chỗ hình tự đặt: chỗ hai giường trong KH01, chỗ quầy Shop trong KH06, cỡ và dáng ba máy, dáng càng kẹp. "Ô cất" cạnh quầy đã chốt trong GDD nhưng số ô còn TBD-27 nên chưa vẽ. Khay phế liệu của Fabricator chưa vẽ.
