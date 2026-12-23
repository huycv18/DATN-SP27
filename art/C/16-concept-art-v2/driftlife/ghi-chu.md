# Driftlife và Scrapmaw, Concept Art v2 (K09, K14) - 2026-12-24

**`to-2-dang-bao-don.png` và `to-3-scrapmaw.png` đã thay bằng bộ `trang-thai/` (ART-41, 2026-12-24).** Hai tờ cũ giữ để tra, không dùng làm mẫu: còn đèn vàng, mắt đỏ lúc bình thường và Scrapmaw pha 2 nâu đỏ.

**Ảnh AI (GPT), concept, người dùng duyệt 2026-12-24 kèm chỗ sửa ("Duyệt, sửa rồi đẩy"). Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau (khác board style Lead chốt 2026-12-23).

## Bản trình

| Tờ (1920x1080) | Gồm | Tự chấm |
|---|---|---|
| `to-1-bon-driftlife.png` | 4 loài cùng tỉ lệ với Việt, tô đen, cỡ thật trong game, Sting Krill cũ và mới | Đạt |
| `to-2-dang-bao-don.png` | Arc Eel 5 dáng, Sting Krill 4 dáng và 1 bầy. Vàng là đòn thường, đỏ là đòn lớn (GDD mục 7) | Đạt |
| `to-3-scrapmaw.png` | Pha 1 có 3 điểm neo, pha 2 mở ngực lộ lõi, so cỡ, tô đen | Đạt, còn lỗi ở dưới |

Dựng lại từ `art/`: `python C/16-concept-art-v2/driftlife/dung.py` (thêm 1, 2 hoặc 3 để dựng một tờ).

## Prompt và lượt sinh

Mỗi hình đạt ở lượt đầu: `prompt-{eel-bao-don,krill-bao-don,scrapmaw-pha1,scrapmaw-pha2}-v1.txt`. Một lượt Arc Eel trước đó không chạy được do lỗi lệnh, không ra ảnh. Mốc đưa vào prompt ở `ref/`. Bốn loài ở dáng thường lấy từ `C/15-style-citizen-sleeper/quai/`, không vẽ lại.

Sửa bằng code: thân Sting Krill đổi sang tím hồng sáng và thêm viền sáng ở cỡ trong game (viền này game phải làm bằng shader), kéo màu dáng báo đòn Sting Krill về đúng dáng thường, chép thêm gốc xúc tu đứt thứ ba ở Scrapmaw pha 2, thu Arc Eel về thân 2 u.

## Đã chốt 2026-12-24

| Việc | Cách làm |
|---|---|
| Arc Eel lúc bình thường | Mào, vạch, chấm đổi sang bạc xanh ở tờ 1 và 2, dáng hồi cùng họ nhưng tối hơn. Lao cắn giữ vàng, phóng điện giữ đỏ. Sửa bằng code (`bac` trong `dung.py`). Bản đúng là `arc-eel-bac.png`, file gốc ở `C/15-style-citizen-sleeper/quai/` vẫn vàng |
| Nền ô cỡ thật | `C/15-style-citizen-sleeper/map/01-ember-mooring-1920.png`, đủ 4 loài. Ô so Sting Krill cũ và mới chuyển sang giàn tím của nền này |
| Sting Krill báo đòn | Càng vàng theo GDD |
| Scrapmaw | Giữ nguyên, neo và lõi cùng lam băng |

## Để đợt 2

- Scrapmaw dáng vỏ ngực đóng.
- Scrapmaw dáng lao húc.
- Tô đen pha 1 còn là một khối, khó đọc ra con vật và 3 neo. Xúc tu neo nên dài và căng hơn.

## Còn lỗi

- Skitter Ray đọc yếu nhất trên nền mới (xanh đậm trên navy), nhờ vạch trắng mới thấy.
- Giàn tím của nền mới trầm hơn nền cũ nên Sting Krill bản cũ không còn chìm hẳn, bản sáng vẫn tách rõ hơn.
- Pha 2 đổi dáng so tờ cũ: dựng nửa thân trước để thấy ngực, 4 xúc tu móc thay vì nhiều, 2 vòng răng thay vì 3 đến 4.
- Việt ở ô so cỡ của tờ 3 cao 66 px, mặt không đọc được.
- Arc Eel dáng thường và hồi còn mắt đỏ (mắt gốc của loài).
- Màu lam băng chưa đo với màu slot 2 `#1FB5D6`, chưa thử mù màu.
- Góc nhìn theo bản đã có, chưa phải isometric (45, 45, 0) của Lead.

## GDD còn PROPOSED hoặc chưa chốt

Số thử của BS-1 (neo 24, lõi 75, cửa sổ A 2,5 giây, B 6 giây, nhịp đòn), góc nhìn 4 loài, tên gọi "lõi" và "lõi năng lượng của phòng" (Q8), bộ đòn cuối của Scrapmaw (TBD-15).
