# Bản lưu cũ (đóng băng)

Tạo ngày 2026-12-23 bằng hàm của `src/game` lúc đó (bản lưu version 1, khóa `novent.choi`). Nội dung mỗi file đúng bằng chuỗi nằm trong localStorage.

| File | Tình huống |
|---|---|
| `2026-12-23-ngay-1-sang.json` | Vừa bắt đầu |
| `2026-12-23-giua-chuong.json` | Buổi chiều, hai khoang đã sửa, kho có đồ và mẫu, đã chế và nâng cấp |
| `2026-12-23-toi-chuan-bi-ban.json` | Buổi tối, đủ khoang, đã qua đơn hướng dẫn, sắp mở bán |
| `2026-12-23-sau-scrapmaw.json` | Đã thắng Scrapmaw, đủ đồ lắp động cơ |

**Không sửa, không tạo lại các file này.** `test/luu-cu.test.mjs` rớt nghĩa là bản lưu của Lead cũng hỏng: sửa cách đọc trong `src/game`, không sửa file mẫu. Cần thêm tình huống thì thêm file mới, ghi ngày tạo trong tên.
