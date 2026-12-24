# ART-87: màn Cài đặt (UI-51), 2026-12-25, chưa duyệt

| File | Là gì |
|---|---|
| `cai-dat-v1.png` | Thẻ Hình ảnh, dòng Độ phân giải đang chọn, 1920x1080 |
| `cai-dat-cac-the.png` | Đủ năm thẻ |
| `dung.py` | Dựng lại, dùng nền và thẻ phím của `menu-chinh/dung.py` |

- Tên do phòng Art đặt, chờ người giữ giao diện xem: dòng Ngôn ngữ và cả thẻ Hình ảnh.
- Giá trị Bật/Tắt coi là dải hai mức: Bật mờ mũi tên phải, Tắt mờ mũi tên trái.
- Đã soi ở 1280x720.
- Bản 2 (`cai-dat-v2.png`, `cai-dat-cac-the-v2.png`): lót xanh đêm 88% trong khung, hàng phím canh giữa, chữ trong phím 20 px. Bản 1 giữ nguyên, `dung.py` giờ dựng bản 2.

## Bản 3 (khung nét phấn)

`dung_v3.py` dựng `cai-dat-v3-khung-phan.png` (nền tạm cắt từ `tram/05-cat-mai-da-sua.png`, làm mờ). Sau khi sinh nền theo `gen/prompt-nen.txt` (ref `goc-nhin-game.webp` rồi `style.webp`): `python -X utf8 -I dung_v3.py gen/<nền>.png`.
