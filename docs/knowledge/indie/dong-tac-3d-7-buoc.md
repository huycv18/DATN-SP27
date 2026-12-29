# Làm động tác 3D bằng mã: 7 bước

Nguồn: bài Lead gửi 2026-12-29 (tác giả nhắc tới tên Max, không kèm link), tóm lại bằng lời của phòng. Áp cho người và cả sinh vật (Scrapmaw 3D). Phần "Ở dự án này" là đo thật trên mã.

Ý chính: động tác xấu thường do thiết lập kém ngay từ đầu, không phải do model AI yếu. Làm bảng số trước, viết mã sau, máy kiểm trước khi người xem.

| # | Bước | Làm ra gì | Ở dự án này, 2026-12-29 |
|---|---|---|---|
| 1 | Tìm hiểu cơ thể thật di chuyển thế nào trước khi viết mã | Bảng khoảng góc khớp có nguồn | Có bảng động tác (`ho-so-nhan-vat.md` mục 7) nhưng chưa có khoảng góc hông, gối có nguồn |
| 2 | Khóa tỉ lệ cơ thể trong bảng số | Phép kiểm tỉ lệ | Có (`so-do.mjs`, `xuong.test.mjs`) |
| 3 | Tách từng pha, mỗi pha một bộ góc khớp đích | Chạm đất, lún, đạp, bay | Thiếu. Đang là đường cong theo pha, không có góc đích cho từng pha |
| 4 | Chân trụ dùng IK, chân thu dẫn từ hông bằng FK | Chân trụ dính sàn, chân thu có sức quăng | Chân trụ đạt. Chân thu vẫn là IK, vẽ đường cho cổ chân rồi tính ngược lên |
| 5 | Chậu và ngực xoay ngược nhau, đầu giữ yên | | Xoay ngược đạt. Đầu giữ hướng nhìn nhưng nhún lên xuống bằng đúng hông |
| 6 | Vai, khuỷu, cổ tay trễ dần | | Gần như chưa có: cẳng tay trễ 0 tới 17 ms |
| 7 | Máy kiểm trượt chân, khớp giật, chỗ nối vòng lặp | Test | Có cả ba |

## Khi giao việc động tác mới

1. Người viết đề đưa bảng: pha nào, giây nào, góc từng khớp, chỗ nào chạm sàn. Không giao bằng câu "cho tự nhiên hơn".
2. Dev viết phép kiểm từ bảng đó trước, rồi mới dựng.
3. Bộ phận đang tựa (bàn chân trụ, càng cắm sàn, gốc xúc tu) dùng IK. Bộ phận đang quăng dẫn từ gốc ra ngọn, khớp xa trễ hơn khớp gần.
4. Máy kiểm: chỗ tựa không trượt, không khớp nào nhảy trong một khung, vòng lặp khép kín, góc nằm trong bảng.
5. Đạt máy rồi mới quay clip cho người xem.
