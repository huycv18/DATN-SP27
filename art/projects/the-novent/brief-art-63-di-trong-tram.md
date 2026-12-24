# ART-63: lớp cảnh để đi lại trong Station Ember

Art Lead viết 2026-12-24. Việc gốc: `projects/game-moi/briefs/dot27-di-trong-tram.md` (GDM). Hai phần làm song song, không đụng file của nhau. Gấp, làm trước FigCraft.

**Cỡ người: Việt 83 px, camera 6,5, bằng màn cảng.** Brief GDM ghi 124 px, lấy theo buồng ngủ đông, nhưng buồng là món to lệch nhất tranh. Ở 124 px cửa chỉ rộng 0,65 u, người cao gần gấp đôi vách. GDM nhận 83 px và bán kính thân người 0,3 u ngày 2026-12-24. Script để hai số này là hằng số.

## Phần A, `art-viet`: sàn đi được và lớp che

Có sẵn khung khối khớp tranh tới từng vách, dùng nó, không dò bằng màu:

- `art/C/16-concept-art-v2/tram/ember_hinh.py` và `iso_cat.py` (chỉ đọc). `khung_nhin()` rồi nhân 1920/1672 ra U = 42,03 px mỗi đơn vị khung khối. `diem(x, y, z, U, ox, oy)` ra tọa độ trên tranh. Art Lead đã chồng thử, sai không quá vài px.
- Đồ đạc đã vẽ lại khác khung khối, nên chân đồ đạc phải khoanh lại trên tranh. Bản hỏng và bản đã sửa khác nhau (KH01 thêm hai buồng, cửa neo 2 và 3).

Giao ở `projects/game-moi/greybox-web/anh/ui/tranh/`:

| File | Là gì |
|---|---|
| `tram-san-hong.png`, `tram-san-da-sua.png` | 1920 x 1080, 8 bit xám. Trắng là chỗ đặt được **chân** (tâm người). Đã trừ vách, đồ đạc và lùi bán kính người 0,3 u ở mép. Bán kính tính trên mặt sàn: ngang 1, dọc 0,707 |
| `tram-che-hong.webp`, `tram-che-da-sua.webp` | Các mảnh che cắt từ đúng tranh gốc, nền trong, xếp chung một tấm |
| `tram-che.json` | Mỗi mảnh: `ma`, `khoang` (hoặc `HUB`), `ban` (`hong`, `da_sua`), `o` [x, y, w, h trong tấm], `x`, `y` (chỗ trên tranh 1920 x 1080), `chan` [[x1, y1], [x2, y2]] |

**`chan` là đường chân của mảnh trên sàn, từ trái sang phải.** Người ở (px, py): nội suy `chan` tại px ra y, py nhỏ hơn thì mảnh vẽ đè lên người, lớn hơn thì người đè lên mảnh. Vách chéo chạy dài vẫn chỉ cần một mảnh. Vách gấp góc thì tách theo cạnh. Vật khối chữ nhật quay góc phải (buồng, bàn, máy) có chân hình chữ V: tách hai mảnh trái phải ở góc gần camera.

Cần mảnh cho mọi thứ người có thể đứng sau: vách thấp phía gần của từng phòng, trụ hai bên cửa, vách ngắn quanh trung tâm, vách phòng dưới che trung tâm (KH04, KH13, KH06), buồng, bàn, tủ, kệ kho, tời, khối đèn, quầy Shop, máy tính, chảo ăng ten, ba máy và quầy ở cảng, lan can hành lang. Vách sau lưng phòng không ai đứng sau được thì bỏ. Chỗ nằm giữa hai phòng chồng nhau (vách trước KH02 sát KH03, KH05 sát KH01) xem kỹ.

Tự kiểm bằng script, in số:

1. Loang từ giữa trung tâm trên mặt nạ tới được cả tám khoang và đứng được cách mỗi món cần bấm E không quá 0,9 u (tủ và bàn Xưởng, vòng cửa khí, kệ kho, quầy Shop, máy tính, tời, khối đèn, buồng ngủ, cửa cảng). Cả hai bản.
2. Bề rộng cửa đo trên sàn, in bảng theo u ở cỡ 83 px. Hẹp hơn 0,9 u thì báo, không tự sửa tranh.
3. Ghép tranh với mọi mảnh che, không có người: phải trùng tranh gốc (lệch tối đa 2 mức màu, trừ mép nén).
4. Quãng đường ngắn nhất từ khoang này sang khoang kia xa nhất, đổi ra giây ở 5,5 u/s.

Bảng đồ đạc lệch quá 15% so với `projects/game-moi/ban-giao/art/ti-le-do-vat.md` ở cỡ 83 px: ghi vào cuối file này, chưa vẽ lại.

**Tờ kiểm** `art/C/17-demo-web/to-kiem-tram-di.png`, rộng tối đa 1920: hàng trên là tranh đã sửa, Việt 83 px đứng đủ tám khoang và trung tâm, có ít nhất hai chỗ đứng sau vách thấp, một chỗ sau buồng, một chỗ sau quầy, một chỗ đứng trước chính quầy đó. Hàng dưới là bản hỏng phủ mặt nạ sàn màu xanh mờ và đường `chan` màu cam. Người vẽ bằng chính luật `chan` ở trên, không đặt tay. Hình Việt lấy `anh/ui/tranh/dung-viet.webp`.

Tổng thêm dưới 700 KB.

## Phần B, `art-trang-bi`: Ingrid và Linh đứng trong trạm

| File ở `anh/tam-concept/E/` | Nguồn (chỉ đọc) | Cao |
|---|---|---|
| `NPC-INGRID_tho.webp` | `art/C/16-concept-art-v2/nguoi/chinh/turnaround-ingrid-v6.png`, góc 3/4 | 0,95 u tính tới đỉnh búi tóc |
| `NPC-INGRID_noi.webp` | `dang-ingrid-v6.png`, vác cờ lê | như trên, cờ lê được vượt lên |
| `NPC-LINH_tho.webp` | `turnaround-linh-v6.png`, góc 3/4 | 1,05 u |
| `NPC-LINH_noi.webp` | `dang-linh-v6.png`, xòe tay | 1,05 u |

- 108 px mỗi u như mọi hình khác, `anchorUp` ở đường chân. Tâm ngang của hai dáng cùng một người phải trùng điểm giữa hai bàn chân, để đổi dáng không nhảy.
- Khai báo ở file riêng `khai-bao-NPC.json`, cùng khuôn các file khai báo ở `tam-concept/`. Không sửa `khai-bao-E.json`.
- Người trong hai dáng phải cao bằng nhau tới 1 px, đo từ chân tới đỉnh đầu, không tính cờ lê.
- Nền sáng của tờ gốc không được dính viền. Kiểm trên nền tím sàn trạm `#5C5878`.
- Tờ kiểm `art/C/17-demo-web/to-kiem-npc-tram.png`: bốn hình cạnh Việt, Niamh trên sàn trạm ở cỡ 83 px mỗi u, thêm một hàng phóng gấp ba.

## Bước sau, khi bản đi được đã chạy

Thu các buồng ngủ đông trong cả hai tranh còn khoảng 2/3 (dài 1,4 u ở cỡ 83 px), vá sàn chỗ trống, giữa các buồng chừa lối người đi lọt. GDM cho phép 2026-12-24. Xong thì chạy lại mặt nạ sàn và lớp che của KH01.

## Chung

Không sinh ảnh mới. Không sửa `src/`, GDD, `nguoi/`, `driftlife/`, `nhan-vat/`. Không commit, không chạy `gop-anh.mjs` ghi đè bảng ở cây làm việc (Art Lead làm). Không mở trình duyệt. Script để ở `art/C/17-demo-web/` (`tram_di.py`, `npc_tram.py`), việc chậm chia nhỏ chạy song song. Xong báo Art Lead: file, số tự kiểm, chỗ chưa đạt.

## Đồ đạc lệch so với `ti-le-do-vat.md`, ở cỡ 83 px mỗi u (`art-viet`, 2026-12-24)

Đo tay trên tranh phóng 4 lần, sai số khoảng 2 px. Chiều cao là cạnh đứng trên màn. Bề ngang và chiều dài đo trên mặt sàn: `hypot(dx, dy / 0,707) / 83`.

| Vật | Mốc | Trong tranh | Lệch |
|---|---|---|---|
| Quầy ở cảng, cao | 0,55 u | 0,24 u | -56% |
| Tủ Xưởng, ngang mỗi cánh | 0,5 u | 0,31 u | -38% |
| Bàn Xưởng, cao | 0,55 u | 0,36 u | -34% |
| Tủ Xưởng, cao | 1,2 u | 0,80 u | -33% |
| Fabricator, ngang | 1,4 u | 1,07 u | -24% |

Trong khoảng 15%, không cần sửa:

| Vật | Mốc | Trong tranh | Lệch |
|---|---|---|---|
| Buồng ngủ đông, dài | 1,4 u | 1,32 u | -6% |
| Buồng ngủ đông, rộng | 0,65 u | 0,71 u | +9% |
| Quầy Shop, cao (lấy mốc quầy cảng) | 0,55 u | 0,51 u | -8% |

**Buồng ngủ đông không to gấp rưỡi ở cỡ 83 px.** Thu còn 2/3 như bước 4 của brief GDM thì buồng chỉ còn 0,88 u, ngắn hơn Việt. Đề nghị giữ nguyên, chờ GDM xác nhận.
