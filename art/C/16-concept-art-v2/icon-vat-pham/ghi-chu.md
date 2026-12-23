# K19 Icon vật phẩm và K04 Vật kể chuyện, Concept Art v2 (2026-12-24)

**Ảnh AI (GPT qua Codex), concept. 16 món đợt đầu duyệt 2026-12-24, phần sửa và 30 món mới của ART-42 GDM duyệt 2026-12-24. Phải khai báo nếu dùng trong game.**

## ART-42: đủ 46 vật phẩm MVP (2026-12-24)

| File | Là gì |
|---|---|
| `to-46-vat-pham.png` | 46 món theo nhóm, chú giải phẩm cấp và độ hiếm |
| `to-kiem-46-48px.png` | 46 icon ở 48 px: màu, đen trắng, tô đen. Phẩm cấp ở 48 và 96 px |
| `to-diem-khai-thac.png` | Bảy điểm khai thác cỡ thật cạnh Việt, trạng thái nứt và vỡ |
| `ic_*.png` | 42 icon 512x512. Bốn vật kể chuyện vẫn là `gp_sty*.png` 1024x1024 |
| `ic_slv102, 103, 105 *_nut1, _nut2, _vo.png` | Trạng thái nứt dần và đã vỡ, vẽ bằng code |
| `ui_mau_chet.png`, `ui_mau_song_1..3_sao.png` | Viền phủ phẩm cấp, dùng cho SMP, LIV và CGO-151 đến 154 |
| `ui_do_hiem_dac_biet.png` | Ký hiệu độ hiếm Đặc biệt mới |

### Sửa bộ cũ

| Hình | Đã sửa |
|---|---|
| Plasma Tether | Bỏ bình kính, hạ nắp xanh xuống vành thành nắp khoang pin |
| Độ hiếm Đặc biệt | Ngôi sao đổi thành vương miện. Sao chỉ còn nghĩa phẩm cấp mẫu sống |
| LIV-111 | Bỏ bình. Con vật màu tươi, viền sáng, vệt động |
| STY-102 | Xóa dấu manh mối, nối lại vòng định hướng |
| Recall Beacon | Chú thích theo brief |
| SMP-111 | Hạ tối lòng khay cùng ba khay mới để thấy xác ở 48 px (ngoài brief) |

### 30 món mới

| Cách làm | Món |
|---|---|
| Sinh, 4 lượt, mỗi lượt đạt ngay lần đầu | RES-102, 103, 105, 106. COM-101, 102, 104, ENG-101. SLV-101, 102, 103, 105. SLV-104, 111, 112 |
| Ghép bằng code, 15 món | SMP-112 đến 114, LIV-112 đến 114, CGO-102, 103, 104, 109, 151 đến 154, BPR-112 |

Dựng lại: `python -I viet_prompt.py`, `bash gen42.sh v1`, `python -I xu_ly.py`, `python -X utf8 ghep_mon.py`, `python -I ghep.py`. `ghep_mon.py` đọc `../driftlife/trang-thai/gen/` và hàm trong `dung.py`, bộ đó đổi hình thì chạy lại.

### GDM chốt 2026-12-24

- Hàng Driftlife (CGO-151 đến 154) làm từ mẫu chết giữ cùng một hình, chỉ đổi viền và dấu.
- Mười thùng hàng giống bóng nhau được chấp nhận, vì UI luôn kèm tên món.
- Cỡ điểm khai thác theo cạnh dài, đã ghi vào `vat-pham.md`: SLV-101 0,7 u, 102 1,5 u, 103 1,4 u, 104 1,0 u, 105 2,2 u, 111 1,1 u, 112 1,7 u.

### Tự đề xuất, GDD chưa có

- Phẩm cấp: mẫu chết viền đứt và dấu gạch chéo, 1 sao viền mảnh, 2 sao viền đôi, 3 sao viền dày.
- Vạch đứt màu ô liu nghĩa là cần Salvage Cutter, có ở SLV-105 và SLV-112. Hòm mở bằng tay thì có tay xách, khóa gài hoặc đã vỡ sẵn.

### Kiểm

- Cổng asset 62 PNG: 5 FAIL `halo_white`, đều ở nhóm `ui_*` vì viền sáng là chủ ý. 1 WARN: Nứt 1 và Nứt 2 của SLV-102 gần giống nhau. Không món nào FAIL.
- Không món nào có mảng vàng, đỏ báo đòn hay lục acid.

### Lỗi còn lại của ART-42

- Bốn khay mẫu chết cùng một bóng đen, mười thùng hàng gần cùng một bóng đen: chỉ phân biệt bằng thứ bên trong. Đây là cách brief chọn. Hàng Skitter Ray, Hàng cáp và Hàng Arc Eel khó phân biệt nhất khi đen trắng ở 48 px.
- Chưa thử trên HUD thật và trong Unity.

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

- Ký hiệu độ hiếm: 1, 2, 3 vạch và vương miện (trước là ngôi sao). Tránh ○ △ □ ◇ vì đó là hình slot người chơi.
- Dấu manh mối: triện tím, vòng kem hở một khấc, chấm giữa.
- Hình và cỡ Recall Beacon, cỡ các vật so với Việt.
- STY-102 là vật nhiệm vụ (kg TBD), ba vật STY còn lại là vật manh mối. STY-102 không mang dấu từ ART-42.

## GDD còn lệch

- Bậc Hiếm chưa có món MVP nào, ký hiệu 3 vạch chỉ có trong chú giải.

## Lỗi còn lại

- 48 px đen trắng: Bình Oxy và Buồng ngủ đông đều là khối trụ trắng nằm, Hàng phế liệu và Hàng nước chỉ khác phần trên thùng (chủ ý cùng nhóm).
- Huy hiệu ở 48 px rộng 17 px: 2 và 3 vạch khó đếm. Nên soát lại khi làm UI thật.
- Huy hiệu che góc dưới trái của món.
- Icon nhiều chi tiết nét đứt và dấu x, ở 48 px không còn thấy.
- Chưa ghép lên HUD thật, chưa xem ở 1280x720.
