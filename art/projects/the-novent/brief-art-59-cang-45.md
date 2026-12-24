# ART-59: xoay bộ hình Cảng 45 độ

Art Lead giao 2026-12-24. GDM chốt phòng Cảng trên bản web nằm góc xiên như phòng Cinder (D-C1-18), Tech Lead đưa thông số. Tranh `tram/06-cang.png` có cạnh nằm ngang, giữ làm chuẩn màu và dáng máy, không theo hướng của nó nữa.

**Làm sau ART-58,** cùng lúc với cỡ mới của đồ ở cảng.

## Thông số

- Camera yaw 45, chúc 45. Cạnh dài phòng song song trục X của map, chạy lên bên phải màn. Mọi hình xoay thêm 45 độ, ngược chiều kim đồng hồ nhìn từ trên.
- Phòng 15 x 10 u. Đầu máy ở góc dưới trái.
- Dock 1 ở cạnh trên trái (+Z), dock 2 ở cạnh trên phải (+X), dock 3 ở cạnh dưới phải (-Z).
- Mặt trước máy và quầy quay về phía dock 3 (-Z), trên màn là hướng xuống phải.
- Vách +X và +Z cao 1,4 u, vách -X và -Z cao 0,4 u.

## Hình

- Giữ mã và trạng thái: PORT-FAB (`hot`), PORT-COUNTER, PORT-STASH, PORT-COOL, PORT-WASTE (`full`), PORT-DOCK, PORT-TA01, PORT-TA02.
- Dock và tàu có bản riêng cho cạnh X và cạnh Z. Dock vẫn hai lớp trước và sau tàu ở cạnh cần.
- `17-demo-web/cang_roi.py --xoay 45` đã có sẵn. Kiểm chiều xoay bằng một món trước khi xuất hết.
- Mặt trước quay xiên nên màn hình, khe ra hàng, mặt quầy phải còn nhìn ra. Khuất thì chỉnh dáng.
- Bộ hướng cũ không xóa, ghi đè tên cũ khi Tech Lead sẵn sàng. Xuất vào `anh/tam-concept/E/45/` trước.

## Giao

Tờ kiểm `to-kiem-E-45.png`: cả phòng ở 83 px mỗi u, đúng chỗ đứng trong code, có Việt cạnh máy và quầy, ba tàu ở ba dock. Bảng chân đế. Không commit.
