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
