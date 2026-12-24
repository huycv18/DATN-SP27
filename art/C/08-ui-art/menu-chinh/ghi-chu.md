# ART-85: menu chính (UI-01), 2026-12-25, chưa duyệt

| File | Là gì |
|---|---|
| `menu-v1.png` | Màn 1920x1080 trên nền tạm dựng bằng code, buồng cắt từ `tram/02-buong-v1-1.png` |
| `menu-trang-thai.png` | Lần đầu mở game, đang chọn từng mục, hộp hỏi thoát |
| `dung.py` | Dựng lại. Chặng 2: `python -X utf8 -I dung.py gen/<nền>.png` ra `nen-khoang.png`, `menu-v2.png` |
| `gen/prompt-nen.txt` | Prompt nền cho chặng 2, ref đi kèm: `boi-canh-moi/ref/style.webp` và `menu-v1.png` (bố cục) |

- Tương phản trên nền sáng nhất dưới chữ: chữ thường 16,2, chữ đang chọn 9,3, dòng phụ 8,8.
- Đã soi ở 1920x1080 và thu về 1280x720.
- Tự quyết: hộp thoát chọn sẵn "Ở lại".
- Logo Lead dùng nguyên, khe giữa THE và NOVENT rất hẹp nên ở cỡ 620 px đọc gần như liền một chữ.
