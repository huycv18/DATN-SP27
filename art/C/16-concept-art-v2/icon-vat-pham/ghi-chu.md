# K19 Icon vật phẩm và K04 Vật kể chuyện, Concept Art v2 (2026-12-24)

**Ảnh AI (GPT qua Codex), concept, người dùng duyệt 2026-12-24. Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau.

## Bản trình

| File | Là gì |
|---|---|
| `to-k19-icon-1920x1080.png` | 12 icon theo 6 nhóm, 4 ký hiệu độ hiếm (màu và đen trắng) |
| `to-k19-quy-tac-1920x1080.png` | Quy tắc icon, kiểm 96, 64, 48 px trên navy và đen trắng |
| `to-k04-vat-ke-chuyen-1920x1080.png` | STY-101, 102, 111, 601, Recall Beacon, dấu manh mối, so cỡ với Việt |
| `ic_*.png` (12) | Icon 512x512 nền trong, chưa gắn huy hiệu |
| `gp_sty*.png`, `gp_recall_beacon.png` | Vật 1024x1024 nền trong |

Cổng asset cho 17 PNG món: 0 FAIL, 0 WARN.

## Cách chia 6 nhóm (đề xuất, GDD không chia sẵn)

| Nhóm | Gộp nhóm trong vat-pham.md | Hai món mẫu |
|---|---|---|
| Tài nguyên thô | Phế liệu, Khoáng, Linh kiện, Băng | RES-101, RES-104 |
| Vật liệu tinh chế | Vật liệu tinh chế | COM-103, COM-105 |
| Mẫu Driftlife | Mẫu chết, Mẫu sống | SMP-111, LIV-111 |
| Sản phẩm bán | Sản phẩm bán | CGO-101, CGO-113 |
| Tiêu hao và kéo về | Vật tiêu hao, Vật kéo | CON-101, BNG-101 |
| Mở khóa và nhiệm vụ | Blueprint, Loot boss, Linh kiện động cơ | BPR-111, SMP-191 |

## Sinh ảnh

4 trên 6 lượt, mỗi lượt đạt ngay: `icon-a`, `icon-b`, `truyen`, `beacon`. Prompt ở `goc/p-*.txt`. Dựng lại: `python -I viet_prompt.py`, `bash gen.sh`, `python -I xu_ly.py`, `python -I ghep.py`.
Sửa bằng code: xóa quầng trắng quanh đèn Recall Beacon. Hình trên Blueprint BPR-111 (ảnh gen vẽ nhầm Mining Drill) thay bằng nét trắng rút từ `../trang-bi/gp_stasis_gun.png` (`ve_lai_blueprint` trong `xu_ly.py`). Huy hiệu độ hiếm vẽ bằng code.

## Tự đề xuất, GDD chưa có

- Ký hiệu độ hiếm: 1, 2, 3 vạch và ngôi sao. Tránh ○ △ □ ◇ vì đó là hình slot người chơi.
- Dấu manh mối: triện tím, vòng kem hở một khấc, chấm giữa.
- Hình và cỡ Recall Beacon, cỡ các vật so với Việt.
- STY-102 là vật nhiệm vụ (kg TBD), ba vật STY còn lại là vật manh mối. Cả bốn mang dấu.

## GDD còn lệch

- STY-601: bảng vật phẩm ghi Sau MVP, brief và `ke-hoach.md` đưa vào đợt này, `map.md` đặt nó trong Station Cinder.
- Bậc Hiếm chưa có món MVP nào, ký hiệu 3 vạch chỉ có trong chú giải.

## Lỗi còn lại

- 48 px đen trắng: Bình Oxy và Buồng ngủ đông đều là khối trụ trắng nằm, Hàng phế liệu và Hàng nước chỉ khác phần trên thùng (chủ ý cùng nhóm).
- Huy hiệu ở 48 px rộng 17 px: 2 và 3 vạch khó đếm. Nên soát lại khi làm UI thật.
- Huy hiệu che góc dưới trái của món.
- Icon nhiều chi tiết nét đứt và dấu x, ở 48 px không còn thấy.
- Chưa ghép lên HUD thật, chưa xem ở 1280x720.
