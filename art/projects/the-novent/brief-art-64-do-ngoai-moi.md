# ART-64: thay hai người bản cũ bằng đồ ngoài không gian mới

Art Lead viết 2026-12-24. Lead chốt: "Oke follow theo Art mới nhé", "sửa lại hết đi cho đồng bộ" (`projects/game-moi/DECISIONS.md`, mục Đồ ngoài không gian theo hình mới). Lấy đúng màu trong hình mới, không kéo về mã màu cũ.

**Hình nguồn, chỉ đọc**, ở `art/C/16-concept-art-v2/nhan-vat/chinh/`:

| Cần | Việt | Niamh |
|---|---|---|
| Bốn góc đứng | `gen/viet-ngoai-xoay3-1.png`, tờ `turnaround-viet-ngoai-v2.png` | `gen/niamh-ngoai-xoay-v3-3.png`, tờ `turnaround-niamh-ngoai-v3-3.png` |
| Dáng bay có khí đẩy | `gen/viet-ngoai-v5.png` | `gen/niamh-ngoai-bay-2.png` |
| Đồ trong trạm | `turnaround-viet-v2.png` | `turnaround-niamh-v2.png` |

Khác bản cũ dễ sót: Niamh búi tóc thấp trong mũ, khăn vai liền thân, đai và găng xám than. Việt có ống thở đôi vòng trước ngực, đế giày cam. Niamh cao 0,94 u, bản cũ vẽ 0,80 u, nên mỗi chỗ thay phải sửa cả cỡ lẫn chữ ghi cỡ.

## A. Demo, `art-trang-bi`, làm trước

Giữ tên file, cỡ ảnh, khai báo. Không sinh ảnh mới.

| File ở `greybox-web/anh/` | Làm gì |
|---|---|
| `ui/tranh/dung-viet.webp`, `dung-niamh.webp` | Cắt góc 3/4 từ bốn góc mới |
| `tam-concept/nen/nen-mo-dau.webp` | Thay hai người bằng dáng bay mới, giữ chỗ và cỡ |
| `ui/tranh/toi-di-dem.webp` | Dáng bay mới, đèn vai của Việt vẫn là gốc chùm sáng |
| Còn hình nào khác trong `anh/` vẽ đồ ngoài bản cũ | Rà hết, liệt kê. `anh/nhan-vat/` do Tech Lead làm, không đụng |

Tờ kiểm `art/C/17-demo-web/to-kiem-do-ngoai-demo.png`: mỗi hình một cặp cũ và mới.

## B. Hình hai người dùng chung, `art-niamh-eva`

Đây là concept, được sinh ảnh bằng GPT như ART-48, tối đa 4 lượt mỗi tờ. Đưa hình nguồn ở trên làm ảnh mẫu.

1. **Làm đầu tiên vì phần C chờ:** hai người lơ lửng nhìn xiên 45 độ từ trên xuống, thay cho `map-ngoai/gen/nguoi-xien-v1-1.png`. Lưu `map-ngoai/gen/nguoi-xien-v2.png`, cùng bố cục (Việt nửa trái, Niamh nửa phải, nền phẳng) để script cũ chỉ đổi tên file. Xong báo ngay Art Lead và `art-scrapmaw`.
2. `nhan-vat/dang-cam-do-hai-nguoi.png`: bảy dáng cầm dụng cụ, dụng cụ giữ nguyên hình đã duyệt ở `trang-bi/`.
3. `nhan-vat/thao-tac-co-op.png`: kéo buồng, ngạt, chia Oxy.
4. `vanh-dai/sf1-vanh-dai-ngoai.png`: thay hai người bằng dáng bay mới, bằng code.

## C. Thay bằng code, `art-scrapmaw`

Chạy lại script ghép có sẵn với hình mới, không sinh ảnh. Chờ B1 cho những tờ dùng `nguoi-xien`.

| Tờ | Script |
|---|---|
| `driftlife/to-1-bon-driftlife`, `to-3-scrapmaw`, `trang-thai/scrapmaw-pha-1`, `scrapmaw-pha-2` | `driftlife/dung.py`, `trang-thai/dung_scrapmaw.py` |
| `icon-vat-pham/to-diem-khai-thac`, `to-k04-vat-ke-chuyen-1920x1080` | `icon-vat-pham/ghep.py` |
| Mười tờ `map-ngoai/` | `map-ngoai/ghep.py`. `art-bai-vo` đang sửa đá của Demo, không đụng `art/C/17-demo-web/` của phiên đó |
| `cinder-trong/` C2, C3, C5, C6, C7 | `ghep_c2.py`, `ghep_c57.py` và script tương ứng |
| `tram/06-cang`, `ember-canh/sf2-ember-hong-v2`, `sf3-ember-da-sua-v2` | Người mặc đồ trong trạm bản mới, hàm `nguoi_tram` ở `art/C/17-demo-web/nen.py` |

`driftlife/chinh/` chỉ đọc.

## D. Trang bị, `art-trang-bi`, sau phần A

- `trang-bi/to-trang-bi-1920x1080.png`: Việt mới, dụng cụ giữ nguyên.
- `trang-bi-mac/to-manh-roi`, `viet-bac-0-1`, `niamh-bac-0-1`: ba lô đổi dáng nên bậc 0 lấy theo bộ đồ mới, mảnh bậc 1 lắp lại cho khớp thân. Mảnh nào không khớp thì báo, chưa vẽ lại.

## Chung

- Tờ kiểm có Việt 1,0 u và Niamh 0,94 u cùng đường chân.
- Bản cũ không xóa, ghi đè đúng tên file vì `dung_html.py` đọc theo tên. Git giữ bản cũ.
- Không sửa `chinh/`, GDD, `src/`, `tools/nhan-vat-3d/`. Không commit, không chạy `dung_html.py`, không mở trình duyệt. Script chậm thì chia nhỏ chạy song song.
- Prompt không ghi tên game, tên người, tên họa sĩ.
- Xong báo Art Lead: tờ đã thay, tờ chưa thay được kèm lý do, tờ kiểm.
