# Poster 14d theo cách vẽ nhân vật Citizen Sleeper (2026-12-23)

Ảnh AI, chưa duyệt. Logo, tagline, HUD, số, Funtap ghép bằng code, không qua AI.

## Bản trình

| File | Là gì |
|---|---|
| `poster-14d-cs-tim.png` | A, nền tím tối như mốc, 1024x1536 |
| `poster-14d-cs-am.png` | B, nền trầm và ấm, bố cục giống hệt A (đổi màu nền và vành mũ bằng code) |
| `so-sanh-1920x1080.png` | Bản mốc cạnh A và B |
| `kiem-300px.png` | Ba bản thu còn cao 300 px |

## Khác bản mốc

| Đổi | Vì sao |
|---|---|
| Logo mới của artist, một dòng THENOVENT | Artist đưa giữa lượt: "đây là logo mới của t" (`logo-moi-goc.png`) |
| Mảnh cầm tay là chữ O của logo mới, thay tấm cam 4 hình | Logo mới không còn tấm cam. Chữ O cắt theo khung bo góc, vì trong file nó dính liền chữ N và V |
| Khe chữ O để bóng cam mờ, chữ O cầm nằm ngay dưới khe | Để tối thì thu nhỏ đọc thành "THEN VENT", đè lên hàng chữ thì mất chữ N |
| Ngoặc ngắm chuyển sang hai góc dưới và góc trên phải | Góc trên trái đè lên chữ N |
| Găng navy, ống tay trắng ngà, sọc cam, bỏ tam giác cam ở găng | Theo đồ ngoài không gian mới của Việt (`viet-ngoai-d1-1.png`) |
| Tagline nhích trái 8 px | Dấu chấm than chạm Trái Đất |

Không làm thêm bản logo phủ hạt giấy: logo mới đã có hạt xước sẵn, giữ nguyên.

## Lỗi còn lại

- Logo tách từ ảnh chụp 1672 px: đủ cho poster này, in lớn cần file PNG nền trong hoặc vector.
- Đường cắt chữ O là do code chọn, chỗ N và V nối vào O cần artist soi.
- Logo mới thấp hơn khối logo cũ nhiều, thu nhỏ thì tên game kém nổi hơn bản mốc.
- Còn một vệt mờ rất nhỏ ở mép trong vành mũ, góc trái dưới.

## Dựng lại

Chạy từ thư mục `art`, bằng `python -I C/15-style-citizen-sleeper/poster/<file>`:

| Thứ tự | Việc | Ra |
|---|---|---|
| 1 | `don_nen.py` xóa chữ và HUD khỏi ảnh mốc | `moc-nen-sach.png` |
| 2 | AI, `prompt-nen-tim-v1.txt` | `nen-tim-v1-1.png` (dùng làm nền, tay trong ảnh này đã bỏ) |
| 3 | `lop_nen.py` | `lop-nen-tim.png`, `lop-nen-am.png`, `lop-kinh.png` |
| 4 | `guide_tay.py <ảnh xem>` phác khối tay | `phac-tay.png` |
| 5 | AI nền trong suốt, `prompt-tay-o-v1.txt` | `tay-o-v1-1.png` |
| 6 | `ghep.py` (logo tách bằng `logo.py`) | hai poster và tờ so sánh |
