# ART-86: hộp thoại Ingrid ở Xưởng (UI-53), 2026-12-25, chưa duyệt

| File | Là gì |
|---|---|
| `thoai-v1.png` | VO_ING_07, mặt Bực, nút Xong, nền tạm dựng bằng code |
| `thoai-trang-thai.png` | VO_ING_01 (Tiếp) và VO_ING_06 (câu dài nhất, Xong) |
| `dung.py` | Dựng lại. Chặng 2: `dung.py gen/<nền>.png gen/<ingrid-đã-tách>.png` ra `thoai-v2.png` |
| `gen/prompt-nen.txt` | Ref: `boi-canh-moi/ref/goc-nhin-game.webp`, `boi-canh-moi/ref/style.webp`, cảnh T1, `tram/04-cat-mai-v3.png` |
| `gen/prompt-ingrid.txt` | Ref: `nguoi/chinh/than-mat-moi-ingrid.png`, `turnaround-ingrid-v7.png`. Sinh xong phải tách nền |

- Ingrid lấy từ `than-mat-moi-ingrid.png` (giữ cỡ ảnh gốc, không phóng), mặt Bực lấy từ đầu biểu cảm cỡ lớn `gen/v5/ra-bc-ingrid-1.png`.
- Tương phản: câu thoại 13,6, thẻ tên 6,4, chữ trên nút 9,3.
- Khác đề: dáng còn vác cờ lê, chưa cầm bo mạch, miệng chưa mở. Cờ lê vươn ra ngoài cột 58-538 về bên phải, phía trên hộp. Cả hai chờ ảnh sinh.

## Đổi hướng 2026-12-25 (đang chờ sinh ảnh)

- Màn chính là VO_ING_06, giữ Ingrid vác cờ lê, chỉ sửa miệng. Nền là Xưởng isometric.
- Đã sửa bằng code: câu nói và thẻ tên dời phải 50 px, khe giữa tay trái và tạp dề tô bóng tối. Ra `thoai-v1-sua.png`, `thoai-trang-thai-sua.png`, bản 1 giữ nguyên.
- Chặng 2: sinh nền (`gen/prompt-nen.txt`, ref `goc-nhin-game.webp` rồi `style.webp`), sửa miệng (`gen/prompt-ingrid.txt` trên `gen/ref-dau.png`), chạy `dung.py gen/<nền>.png gen/<miệng>.png`.
- `gen/sua-chang-2.md` điểm 3 (bỏ cờ lê, cầm bo mạch) không còn dùng.
