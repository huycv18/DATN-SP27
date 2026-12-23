# Brief ART-36 - Gom file nguồn cuối của Việt và Niamh (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Phiên `art-canh-mau`. Lead: "Gom luôn".

**Mục tiêu:** mỗi người một file gốc mở ra là thấy đúng bản Lead đã chốt, sửa được, thay cho việc phải chắp từ `art-31`, `art-33`, `art-35`.

**Đọc trước (chỉ các file này):** `quy-cach-file-giao.md`, `luat-di-net.md`, `../../tools/ve-bang-artcraft.md`, `../../C/05-nhan-vat/art-31/ghi-chu.md`, `../../C/05-nhan-vat/art-33/ghi-chu.md`.

**Mẫu phải khớp:** `C/05-nhan-vat/art-35/viet/viet-manga.png`, `art-35/niamh/niamh-manga-2.png`. Dáng, màu, nét giữ nguyên. Chỉ được khác ở các chỗ sửa dưới đây.

## Nguồn và việc

| | Việt | Niamh |
|---|---|---|
| File gốc | `art-33/viet.vectorcraft` | `art-31/niamh.pcraft` |
| Nét manga | `art-35/viet/net-manga.vectorcraft` | `art-35/niamh/net-manga-2.vectorcraft` |
| Gộp thế nào | Đưa nét manga vào lớp `net-manga` trong từng bộ phận, nằm trên `net` của bộ phận đó. Vẫn toàn vector | Thêm lớp `net-manga` trên `50-net`, tách theo nhóm sẵn có: `toc`, `than`, `ao`, `ung`, `cung`. Bỏ lớp rỗng `00-lop-rong`, `15-khoa-bong` |
| Sửa | Bỏ các vạch ngắn cũ không có điểm neo ở đùi, ống quần, mũi ủng (`luat-di-net.md` luật 1). Sau cùng thu bề ngang cổ 20%, vòng cổ chỉnh theo (Lead: "Làm cổ Việt nhỏ lại") | Xóa chấm đen dưới nét ở lọn tóc trái, khoảng x 827, y 1470 |
| Giao | `viet.vectorcraft`, `viet.psd`, `viet.png` | `niamh.pcraft`, `niamh.psd`, `niamh.png`, chép kèm nét manga vector vào `niamh-net-manga.vectorcraft` |

Niamh giao bằng PhotoCraft là ngoại lệ của quy cách, vì nét chính và mảng màu là ảnh điểm. Không vẽ lại, không dò tự động sang vector.

**Ghi vào:** `C/05-nhan-vat/art-36/` (đã có trong `.gitignore`), thêm `cap.png` (hai người cạnh nhau, cùng khung và nền với `art-35/cap-manga.png`), `viet-vach-da-bo.png` (trước và sau, khoanh chỗ bỏ), `ghi-chu.md` ngắn: cây lớp, bảng mã màu, kết quả kiểm.

## Xong khi
1. Mở lại từng file từ đĩa, xuất PNG, so với mẫu bằng số điểm lệch. Lệch chỉ nằm ở chỗ vạch bỏ của Việt. Niamh không lệch, vì chấm đen nằm dưới nét.
2. Mỗi người thử: đổi màu áo khoác, tắt `net-manga`. Chỉ phần đó đổi, không hở lỗ.
3. Ảnh cặp tự soi một lần ở cỡ nhỏ.

**Giới hạn:** làm trên bản sao trong scratchpad, không sửa, không xóa file ở `art-31`, `art-33`, `art-35`. Không dùng GPT. Không commit, không push. Vạch nào phân vân thì giữ lại và ghi vị trí.
