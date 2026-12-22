# Bản nháp issue gửi The-Novent (chờ Lead duyệt, chưa đăng)

> Viết theo GDD đợt 14. Chỉ đăng sau khi đợt 13 đến 15 đã push, vì GitHub của repo thiết kế hiện vẫn là luật cũ.

Tiêu đề: Code `dev` đang theo luật cũ: camera, vòng ngày, túi kg, dụng cụ, schema

---

Thiết kế đổi lớn ngày 22/12. Mình đọc `dev` tại `f4fe0bb` và so với GDD mới. Chỉ đọc code, chưa build. Mô hình bay, phiên mạng, cách ghi save và cỡ chunk vẫn dùng tiếp được. Năm phần dưới đây cần sửa trước khi làm tính năng mới.

GDD hiện hành: https://docs.google.com/spreadsheets/d/1NayaWIuhGD9p3Czlff9sCubY610Ksye4bo97R_QqPdE và `projects/game-moi/gdd/` ở repo `huycv18/DATN-SP27`.

## 1. Đổi nguồn GDD

- [ ] README trỏ sang hai nguồn trên. GDD v0.5 trong `Docs/` ghi rõ là bản cũ.

## 2. Camera và hướng phím (một PR)

- [ ] Camera Rotation (45, 45, 0), cách 40 u, làm mượt 0,25 giây. `GameCameraMath.Rotation` đang để yaw 0.
- [ ] Phím đọc theo màn hình rồi xoay 45 độ sang XZ. Xoay ở một chỗ để đi bộ trong trạm dùng chung.
- [ ] Sửa test đang khóa "lên màn là +Z" và dòng tương tự trong `Docs/chunk-guide.md`.

| Phím | Vector (X, Z) |
|---|---|
| W | (0,707, 0,707) |
| S | (-0,707, -0,707) |
| D | (0,707, -0,707) |
| A | (-0,707, 0,707) |

## 3. Vòng ngày (một PR)

- [ ] Bỏ đếm tối đa 2 chuyến. Ngày có ba pha Sáng, Chiều, Tối, mỗi pha tối đa một chuyến.
- [ ] Chiều bỏ qua được. Tối chọn bán hàng, đi đêm hoặc bỏ qua. Sáng không có nút bỏ qua.
- [ ] Đánh dấu pha đã dùng ngay lúc xuất phát. `DayCycleService` đang lùi về trước chuyến khi lưu giữa chừng.

## 4. Túi, dụng cụ, vật phẩm

- [ ] Túi tính bằng kg, bắt đầu 30 kg, mang đầy không bị chậm. Đề nghị lưu bằng gram kiểu int vì nhiều món lẻ, ví dụ RES-101 nặng 0,5 kg.
- [ ] Toolbelt 4 ô, ô 1 luôn là Plasma Tether.
- [ ] Thay danh sách dụng cụ:

| Đang có | Đổi thành |
|---|---|
| TOL-101 Mining Tool | TOL-604 Mining Drill, có từ đầu |
| TOL-102 Harpoon, TOL-103 Stun Baton, TOL-104 Net Gun | Bỏ. Vũ khí mặc định là TOL-601 Plasma Tether, có từ đầu |
| Chưa có | TOL-602 Stasis Gun, TOL-603 Plasma Rifle, TOL-605 Thermal Cutter, TOL-606 Salvage Cutter |

- [ ] `CLU-101` thành `STY-101`. Bỏ `SMP-101`, mẫu chết giờ là SMP-111 đến SMP-114 và mỗi con nặng khác nhau.

## 5. Schema dữ liệu

`Docs/data-schema.md` viết theo GDD 20/11. Thiết kế giờ gom bảng về Master Config: `projects/game-moi/gdd/he-thong/master-config.md`.

- [ ] Mọi người xem hướng này có ổn không: dùng một schema của Master Config, importer bản đầu chỉ nhập 16 bảng ở `projects/game-moi/config/chuong-1/`.

## Sau đó

Đưa người chơi thật vào phiên mạng cho 2 người, rồi làm Oxy và Ngạt. Luật Sơ cứu đã bỏ, cứu đồng đội bằng Chia Oxy.
