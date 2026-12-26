# Đợt 54: bàn giao toàn bộ sang Unity (GD-141, 2026-12-26)

Lead: "Tổng hợp toàn bộ tài liệu, tài nguyên, log mọi thứ để bàn giao toàn bộ cho Dev để chuyển giao nền tảng sang trên Unity."

**Đích:** một Dev chưa từng xem bản web mở gói ra, trong 30 phút biết game chơi thế nào, phải dựng gì ở Unity, làm gì trước, lấy hình, số, tiếng ở đâu. Không phải hỏi lại những thứ đã chốt.

Bản web là **bản mẫu chạy được của luật và cảm giác chơi**, không phải mã để dịch sang C#. Bàn giao luật, số, công thức, thứ tự xử lý và phép kiểm. Mã web đi kèm để tra.

## Dự án đích

Một dự án ở repo khác, không phải The-Novent. Lead 2026-12-26: "tôi ko nói là so sánh với Unity nào trong dự án này mà tôi sẽ bàn giao vào 1 dự án repo khác ấy". Bản so với code The-Novent (`lech-voi-unity.md`) giữ trong repo, không vào gói.

## Gói

Dựng bằng script, chạy lại là có bản mới. Ra ở `goi-unity/TheNovent_Unity_Handover/` (không lên GitHub), chép ra Desktop và nén zip.

| Thư mục | Nội dung | Ai làm |
|---|---|---|
| `00_BAT-DAU-O-DAY.md` | Một trang: thứ tự đọc cho từng vai, chơi thử, hỏi ai | GDM |
| `01_ThietKe/` | GDD tổng và 15 hệ thống, chuỗi chữ, lời thoại, nhãn LOCKED và PROPOSED nghĩa là gì, link Sheet | GDM |
| `02_KyThuat/` | Ba tài liệu ở mục dưới | Tech Lead, Dev 2, Dev 3 |
| `03_DuLieu/` | CSV, JSON cùng nội dung đọc được bằng Unity, map, vật cản, điểm sinh, ánh sáng | Dev 6 |
| `04_Hinh/` | PNG đặt tên chuẩn, `AssetManifest.csv` đủ cỡ, pivot, PPU, chân đế, lớp, trạng thái | Art Lead |
| `05_AmThanh/` | WAV của SFX, âm nền, 38 câu thoại, nhạc từng lớp, bảng mức to nhỏ và lúc nào kêu | Dev 1 |
| `06_BanWeb/` | HTML chơi được, mã nguồn và phép kiểm | GDM |
| `07_NhatKy/` | Quyết định, sổ việc, đề từng đợt, ghi chú từng bản, số đo, lỗi đã gặp | GDM |
| `08_ThamKhao/` | Concept, ảnh mọi màn UI, file FigCraft, video chơi thử | Art Lead |

## Ba tài liệu kỹ thuật (`ban-giao/unity/`, vào git)

1. **`ban-do-chuyen-doi.md`**: từng hệ thống một hàng: làm gì, luật ở mục GDD nào, mã web ở file nào, nên dựng ở Unity thế nào, phép kiểm web nào chép sang được. Kèm công thức và thứ tự xử lý trong một bước mô phỏng.
2. **`thu-tu-lam.md`**: các chặng từ dựng nền, tới một chuyến bay chơi được tới trọn chương 1, mỗi chặng có thứ chơi thử được và điều kiện xong. Ghi rõ việc nào làm song song được cho 4 Dev, và chỗ co-op 2 người phải tính từ đầu.
3. **`bay-da-gap.md`**: lỗi và bài học đã trả giá ở bản web, xếp theo hệ thống. Ví dụ hai đàn trùng mã, sàn thiếu khi đổi nơi, vật cản đêm lẫn nền, hình đè sai lớp. Mỗi mục: hiện tượng, nguyên nhân, cách tránh ở Unity.

Ngoài ra: **mọi số nằm trong mã mà chưa có trong CSV** (các file `so-tam.mjs`, hằng số cảm giác, camera, rung, phản hồi trúng đòn) phải ra một bảng `so-trong-ma.csv`, có tên, giá trị, đơn vị, file, nhãn.

## Luật

- Gói tự đứng được, không nhắc tới repo The-Novent, không giả định dự án đích có sẵn mã nào.
- Chỉ ghi điều kiểm được trong mã hay GDD. Chưa rõ thì ghi "chưa rõ", kèm nên hỏi ai.
- GDD và bản web lệch nhau: ghi vào mục "Web khác GDD", nói rõ theo bên nào. Mặc định GDD LOCKED thắng, số PROPOSED thì lấy số đang chạy trên web.
- Tiếng Việt có dấu, ngắn, bảng trước chữ sau. Tên mã, tên trường giữ nguyên.
- Không để khóa, email, tên máy trong gói. Hình của artist chỉ nằm trong gói, không commit.
- Mốc chốt gói: bản web mới nhất trên Artifact lúc đóng. Việc phát triển web vẫn chạy, chạy lại script là cập nhật.

## Nghiệm thu

gd-qa đóng vai Dev mới, chỉ dùng gói, trả lời 20 câu do GDM soạn (ví dụ: bắt Driftmoth 3 sao cần gì, PPU của một hình, tiếng nào kêu khi Oxy 25%, làm gì trước tiên ở Unity). Dưới 18 câu đúng thì sửa gói. Mọi file trong bảng kê có thật, mọi JSON đọc được, không đường dẫn chết.
