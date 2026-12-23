# Concept Art v2, phần trạm (K02, K03, K18), 2026-12-24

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
