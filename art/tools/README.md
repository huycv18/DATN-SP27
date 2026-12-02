# tools - cổng kiểm asset của phòng Art

Chủ file: art-tech. Đặc tả gốc: `docs/knowledge/40-tech-art-va-ai.md` mục 3 và 4. Luật đã chốt: `docs/knowledge/README.md` mục 2 (sprite rời cạnh bội 4, atlas lũy thừa 2 tối đa 2048, tương phản dưới 3:1 là FAIL, 3:1 đến 4.5:1 là WARN cho quân).

Venv `tools/.venv` có Pillow và numpy (không commit; máy mới dựng lại bằng `python -m venv tools/.venv` rồi `tools/.venv/Scripts/python -m pip install pillow numpy`). Không cài thêm thư viện. K-means, CIEDE2000, mô phỏng mù màu (Machado 2009, severity 1.0), dHash, bleed, Laplacian, SSIM đều tự viết bằng numpy trong `asset_gate.py`.

## Cách chạy

```
tools/.venv/Scripts/python -I tools/asset_gate.py <thu-muc-hoac-file> [--config gate.json] [--json bao-cao.json] [--fix-bleed <thu-muc-ra>] [-q]
tools/.venv/Scripts/python -I tools/test_asset_gate.py
```

| Cờ | Tác dụng |
|---|---|
| `--config` | File JSON ngữ cảnh. Mẫu: `templates/gate.json`. Không có thì các kiểm cần ngữ cảnh ra SKIP |
| `--json` | Ghi báo cáo `{summary, rows}` |
| `--fix-bleed` | Ghi bản đã lan màu vào pixel alpha 0 sang thư mục ra (lan 4 px). Giữ cấu trúc thư mục con. Từ chối ghi nếu đích trùng file gốc |
| `-q` | Ẩn dòng PASS và SKIP (tổng cuối bảng vẫn đếm đủ) |

- Duyệt PNG đệ quy. Bảng in: file, kiểm, kết quả, số đo. Cuối bảng: tổng FAIL, WARN.
- Exit code 1 nếu có FAIL, ngược lại 0.
- `test_asset_gate.py` tự sinh 14 ảnh fixture trong thư mục tạm. Thêm `--keep <thu-muc>` để giữ fixture và `gate.json` mẫu, chạy tay gate lên đó.
- Kiểm theo config (`contrast_wcag`, `cvd_distinct`) không gắn với file, hiện dưới tên `(config)`.

## 20 kiểm

Đặc tả ghi "19 mục" nhưng bảng ở mục 4 có 20 dòng; cài đủ 20.

Kết quả: P = PASS, W = WARN, F = FAIL, S = SKIP. Ngưỡng có dấu (NĐ) là nhận định, chưa có nguồn chính thức, nằm trong dict `TH` đầu `asset_gate.py`.

| Kiểm | Ngưỡng | Có thể ra | Cài hay SKIP |
|---|---|---|---|
| format_mode | PNG, RGBA (bg_ được RGB); không palette, không xám, không 16-bit | P, F | Cài, đọc header PNG |
| size_multiple4 | w và h chia hết 4; file atlas thì lũy thừa 2 | P, F | Cài; atlas cần `atlas_prefixes` |
| size_max | Cạnh dài không quá `max_edge` theo tiền tố, và không quá 2048 | P, F | Cài; không config thì trần 2048 |
| alpha_exists | alpha min bằng 0 (F nếu không); chạm đủ 4 cạnh (W nếu thiếu) | P, W, F | Cài; SKIP với bg_ |
| alpha_fake_checker | Dải cạnh 10%: pixel xám đặc chuyển ô trên 3% diện tích dải thì F (NĐ) | P, F | Cài; SKIP với bg_ |
| alpha_soft_edge | Bề rộng viền mềm trung bình trên 4 px thì W (NĐ) | P, W | Cài; SKIP với bg_ |
| alpha_residue | Alpha 1 đến 7 lẻ loi (không cạnh pixel từ 8 trở lên) trên 0.1% diện tích thì F (NĐ) | P, F | Cài; SKIP với bg_ |
| halo_white | Vành 2 px trong: sáng hơn lõi trên 15 L, hoặc trên 5% pixel RGB trên 240 ở alpha dưới 255 thì F (NĐ) | P, F | Cài; SKIP với bg_ |
| bleed_present | Vùng alpha 0 sát hình 2 px: trên 10% pixel lệch màu lan quá delta E 5 thì W (NĐ) | P, W | Cài; SKIP với bg_; sửa bằng `--fix-bleed` |
| padding_margin | Lề từ mép tới bbox alpha lớn hơn 0 tối thiểu 2 px | P, F, S | Cài; SKIP với bg_ và atlas |
| pivot_centered | Tâm bbox lệch tâm ảnh tối đa 2 px | P, F, S | Cần `tile_prefixes`, không có thì SKIP |
| palette_sync | K-means k=7 trên pixel alpha trên 200 (bỏ cụm dưới 2%), delta E 2000 tới palette: trung bình dưới 12, tối đa dưới 25 thì P, ngược lại F (NĐ) | P, F, S | Cần `palette`, không có thì SKIP |
| contrast_wcag | Tỉ lệ WCAG theo từng cặp: `text` dưới 4.5 thì F; `large` dưới 3 thì F; `piece` dưới 3 thì F, 3 đến 4.5 thì W | P, W, F, S | Cần `text_pairs`, không có thì SKIP |
| cvd_distinct | Protan, deutan, tritan severity 1.0; cặp màu quân dưới delta E 10 thì F (NĐ) | P, F, S | Cần `piece_colors` từ 2 màu, không có thì SKIP |
| tiny_legibility | Thu về `display_px` rồi phóng lại, SSIM khối 8x8 so bản gốc dưới 0.8 thì W (NĐ) | P, W, S | Cần `display_px`; SKIP nếu ảnh không lớn hơn cỡ đó |
| blur_sharp | Phương sai Laplacian dưới 50 thì W (NĐ). Sprite phẳng một màu không viền có thể báo W oan | P, W | Cài |
| garbage_text | Có chữ trong asset không phải chữ thì W | S | SKIP luôn: không có OCR trên máy, soi mắt |
| dup_check | dHash 64 bit, Hamming tối đa 4 và màu trung bình cách dưới delta E 5 so với file đã xét trước (theo thứ tự tên) thì W (NĐ) | P, W | Cài; dòng W nằm ở file đứng sau |
| naming | Khớp `(ui\|gp\|bg\|vfx\|ic\|fx)(_[a-z0-9]+)+` trên tên file không đuôi | P, F | Cài; chưa kiểm "thư mục đúng cấp" |
| file_size | Dung lượng PNG không quá `budget_kb` theo tiền tố | P, F, S | Cần `budget_kb` khớp tiền tố, không có thì SKIP |

Hạn chế đã biết:
- `halo_white` so với lõi toàn ảnh, không phải lõi gần nhất. Sprite có viền trắng hợp lệ có thể báo F oan; gặp thì ghi lý do và hiệu chỉnh ngưỡng.
- `tiny_legibility` chỉ đo SSIM; contrast ở cỡ nhỏ dùng `contrast_wcag`.
- Ảnh lớn (2048x2048) chạy `bleed_present` và `--fix-bleed` chậm vài giây vì lan màu bằng dịch mảng.

## Khóa config

JSON không có comment, nên chú thích nằm ở đây. Mẫu: `templates/gate.json`. Khóa nào vắng thì kiểm tương ứng SKIP (riêng `max_edge` vắng thì dùng trần 2048). Tiền tố so khớp theo đầu tên file (không đuôi); khóa dài nhất thắng.

| Khóa | Kiểu | Ý nghĩa | Kiểm dùng |
|---|---|---|---|
| `palette` | danh sách hex | Palette chuẩn của game | palette_sync |
| `piece_colors` | `{tên: hex}` | Màu quân hoặc phe cần phân biệt, kể cả khi mù màu | cvd_distinct |
| `text_pairs` | danh sách `{name, fg, bg, kind}` | Cặp màu chữ và nền; `kind` là `text` (cần 4.5), `large` (chữ từ 18 pt hoặc 14 pt đậm, cần 3), `piece` (quân hoặc thành phần UI, F dưới 3, W dưới 4.5; mặc định) | contrast_wcag |
| `budget_kb` | `{tiền tố: KB}` | Ngân sách dung lượng PNG mỗi file | file_size |
| `max_edge` | `{tiền tố: px}` | Cạnh dài tối đa; không vượt 2048 dù ghi lớn hơn | size_max |
| `atlas_prefixes` | danh sách tiền tố | File atlas: cạnh phải lũy thừa 2; bỏ qua padding_margin | size_multiple4, padding_margin |
| `tile_prefixes` | danh sách tiền tố | File tile hoặc quân cần tâm bbox trùng tâm ảnh | pivot_centered |
| `display_px` | số nguyên | Cạnh dài hiển thị thực (ví dụ 48 ở viewport 380) | tiny_legibility |

Tiền tố `bg_` mặc định là asset nền: được RGB, bỏ qua các kiểm alpha (đổi trong `TH["opaque_prefixes"]`).

## Hiệu chỉnh ngưỡng

Ngưỡng có nhãn (NĐ) là nhận định, phải hiệu chỉnh bằng bộ asset đầu tiên được duyệt.

1. Chạy gate lên bộ asset đã được Art Leader và Nguyễn Anh Thơ duyệt bằng mắt, ngay trên bản đã qua `--fix-bleed`: `asset_gate.py <bo-da-duyet> --config gate.json --json base.json`.
2. Mọi dòng W hoặc F trên bộ đã duyệt là báo oan. Mở `base.json`, lấy số đo của các dòng đó.
3. Nới ngưỡng tương ứng trong dict `TH` vừa qua mức số đo tệ nhất của bộ đã duyệt, chừa biên nhỏ. Không nới quá mức cho asset lỗi đã biết (dùng lại fixture lỗi trong `test_asset_gate.py` để chứng minh vẫn bắt được).
4. Ghi vào `production/DECISIONS.md`: ngưỡng, giá trị cũ và mới, bộ asset dùng để đo, ngày.
5. Bỏ nhãn (NĐ) trong comment của ngưỡng đó khi đã có số đo.
6. Chạy lại `test_asset_gate.py`, phải xanh. Nếu test cần đổi kỳ vọng thì ghi lý do trong DECISIONS.

Lỗi art lặp lần 3 (theo `docs/nang-luc.md`) thì thêm kiểm mới vào `CHECKS` và một fixture lỗi vào test.
