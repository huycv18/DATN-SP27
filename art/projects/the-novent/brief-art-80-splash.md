# ART-80: tranh splash cho màn loading (GD-134)

Art Lead viết 2026-12-26. Đề gốc, đọc phần Art trước: `projects/game-moi/briefs/dot48-splash-loading.md`. Phiên làm: `art-bai-vo`. Không gấp, bản 121 dùng hình ghép tạm. Làm cho đẹp.

**Đích:** nhìn một giây là hiểu game: hai người nhỏ bé vớt đồ giữa xác một con tàu khổng lồ, và có một chỗ sáng đèn để về.

## Bước 1: hai phác, dừng ở đây chờ GDM chọn

| | Phác A: về nhà | Phác B: nhỏ bé |
|---|---|---|
| Người | Lớn, phía trái, cao khoảng 40% khung, đang lao lên bên phải | Nhỏ, cao khoảng 15% khung, lệch trái, có vệt jetpack dẫn mắt tới trạm |
| Trạm | Bên phải, cao hơn giữa khung, là chỗ sáng nhất | Gần giữa, nhỏ, sáng nhất khung |
| Xác tàu mẹ | Chạy chéo sau lưng trạm, tràn ra ngoài khung | Sườn tàu gãy thành vòm khổng lồ ôm cả khung, trạm nằm lọt trong |
| Sinh vật | Bóng dài mờ ở góc phải dưới, chỉ thấy lưng và vài đốm sáng nhạt | Bóng rất lớn chìm dưới đáy khung, to hơn cả trạm |
| Logo | Trên bên trái | Trên giữa |

- GPT chỉ vẽ nền, không có người. Mỗi phác một lượt, thêm tối đa một lượt sửa. Prompt lấy khung từ `art/C/18-ui/nen-home/nen-home.txt`. Ảnh mẫu: `nen-home.png` cho nét, màu và hình trạm. Ghi rõ trong prompt là góc nhìn và bố cục khác ảnh mẫu.
- Người ghép từ hình đã chốt: `art/C/16-concept-art-v2/nhan-vat/dang/viet-lao-ngoai-v2.png` và `niamh-lao-ngoai-v2.png`. Được xoay, thu nhỏ, chỉnh sáng theo cảnh. Không cho GPT vẽ lại, không dùng loạt `*-bay-*` cũ. Niamh cao 0,94 lần Việt.
- Không lật ngang hai hình, sẽ ngược đèn vai và túi.
- Logo: `art/C/08-ui-art/logo/lead/the-novent-logo.png`, dùng nguyên, chỉ thu nhỏ. Không đưa logo vào GPT.
- Phủ thêm một bản có thanh loading và dòng mẹo giả để thấy vùng giữa dưới có đủ yên không.

Giao: `art/C/26-splash/phac-a.png`, `phac-b.png` (1920x1080), `phac-ab-loading.png` (hai phác cạnh nhau có thanh giả), prompt cùng thư mục.

## Bước 2: sau khi GDM chọn

- Vẽ kỹ, tách ba lớp: xa (trời, xác tàu mẹ, sinh vật), giữa (trạm, mảnh vỡ), nhân vật. Lớp sau phải vẽ kín chỗ bị lớp trước che, vì Dev cho ba lớp trôi lệch nhau. Chừa dư ít nhất 40 px mỗi mép.
- Logo là lớp riêng, không ép vào tranh.
- File gốc PhotoCraft ở `file-craft/`, không vào repo.
- Xuất webp vào `projects/game-moi/greybox-web/anh/`, tổng dưới 500 KB, cộng một bản mờ dưới 6 KB. Tên file hỏi Tech Lead trước khi xuất.

## Đạt khi

- Ảnh xám 480 px: đọc ra ngay người, trạm, xác tàu, theo đúng thứ tự đó hoặc trạm trước người ở phác B.
- Vùng phần ba dưới, giữa màn: không có nét sáng hay chi tiết mạnh, chữ trắng ngà đọc rõ.
- Không góc nào trống trơn, không góc nào rối.
- Đặt cạnh nền Home thì cùng một người vẽ, nhưng không nhầm là cùng một tranh.
- Người không bị viền trắng, ánh sáng trên người khớp hướng đèn trạm.

## Máy

RAM trống dưới 2 GB thì không mở thêm việc. GPT chạy từng lượt một (`LUOT=1`), qua hàng đợi chung. Bước 1 không cần mở PhotoCraft hay Edge, ghép bằng Python.
