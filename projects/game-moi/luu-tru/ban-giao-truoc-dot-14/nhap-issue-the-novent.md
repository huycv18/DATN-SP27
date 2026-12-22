# Bản nháp issue gửi The-Novent (chờ Lead duyệt, chưa đăng)

> Viết trước đợt 14 (2026-12-23), còn dùng mã dụng cụ và luật cũ. Phải sửa theo GDD mới trước khi gửi cho Dev.

Tiêu đề: Code đang lệch GDD ngày 20/12: camera, hướng phím, ID dụng cụ, số chuyến khi thoát giữa chừng

---

Phòng Game Designer đọc nhánh `dev` tại commit `f4fe0bb` và so với GDD hiện hành. Chỉ đọc code, chưa build. Phần bay, túi 80 Khối, 5 pha ngày, lưu và định dạng mảnh map khớp phần lớn số trong GDD. Bốn chỗ dưới đây nên sửa trước khi làm tiếp.

GDD hiện hành: https://docs.google.com/spreadsheets/d/1NayaWIuhGD9p3Czlff9sCubY610Ksye4bo97R_QqPdE và thư mục `projects/game-moi/gdd/he-thong/` ở repo `huycv18/DATN-SP27`.

## 1. Tài liệu trong `Docs/` đã cũ

README đang trỏ tới GDD v0.5 trong `Docs/`. Đề nghị đổi README sang hai nguồn ở trên và ghi rõ các file GDD trong `Docs/` là bản cũ.

## 2. Camera và hướng phím

Ngày 20/12 camera đổi sang isometric, Rotation (45, 45, 0), vẫn orthographic và không xoay được.

- `GameCameraMath.Rotation` đang để yaw 0. Cần yaw 45, sửa cả test đang khóa "lên màn là +Z".
- Phím đọc theo màn hình rồi xoay 45 độ sang mặt phẳng XZ. Tốc độ và gia tốc không đổi.

| Phím | Hướng trên màn | Vector (X, Z) |
|---|---|---|
| W | Lên | (0,707, 0,707) |
| S | Xuống | (-0,707, -0,707) |
| D | Phải | (0,707, -0,707) |
| A | Trái | (-0,707, 0,707) |
| W + D | Chéo lên phải | (1, 0) |

- Nên sửa hai phần trong cùng một PR, xoay vector ở một chỗ để đi bộ trong trạm dùng chung.
- `Docs/chunk-guide.md` còn ghi "+Z là lên màn hình", cần sửa theo.

## 3. ID dụng cụ và vật phẩm

Nên đổi trước khi có file save thật.

| Vật | Code đang dùng | GDD |
|---|---|---|
| Dụng cụ khai thác | TOL-101 | TOL-102 |
| Lao từ | TOL-102 | TOL-211 |
| Dùi xung | TOL-103 | TOL-201 |
| Súng lưới | TOL-104 | TOL-202 |
| Nhật ký trạm | CLU-101 | STY-101 |
| Tấm thép nén COM-101 | 2 Khối | 1 Khối |

## 4. Thoát giữa chuyến vẫn phải tính một chuyến

`DayCycleService` đang trừ lại 1 chuyến khi lưu lúc chuyến còn dở, nên người chơi thoát game là lấy lại được chuyến. GDD: host ghi số chuyến ngay khi cả nhóm qua cửa khí, nạp lại thì chuyến dở vẫn tính.

## Sau bốn mục trên

Đề xuất thứ tự: nối cửa khí với DayCycle và SceneFlow, đưa nhân vật bay thật vào phiên mạng cho 2 người, rồi Oxy bậc 0 và Ngạt.
