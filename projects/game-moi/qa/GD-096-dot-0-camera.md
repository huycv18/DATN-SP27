# GD-096 đợt 0: camera chỉnh góc

QA: gd-qa, 2026-12-23, 07:05 đến 07:10. Bản chấm: http://127.0.0.1:8797/greybox-web/, chế độ Bay thử. Dev đang ghép đợt A trên cùng thư mục.

## Kết luận

**ĐẠT.** Không có lỗi chặn.

## Kết quả

| Tiêu chí | Kết quả | Bằng chứng |
|---|---|---|
| 1. Góc 45, 45, cỡ 5 như cũ. Nút Mặc định | ĐẠT | Phép chiếu ra 76,37 / 54 / 76,37 px mỗi u như cũ. Mặc định từ góc bất kỳ trả về (45, 45, 5) |
| 2. Xoay 45, 135, 225, 315 và góc lẻ | ĐẠT | Đá (`G-M01:V5`) ở 4 góc và xác tàu (`G-M02:V1`) ở 20, 110, 200, 290: người ở sau thì bị che và hiện viền mờ, ở trước thì vẽ đè lên. Mặt bên đúng phía camera. Xem thêm 73 độ nghiêng 35. Ảnh đá và xác tàu không vỡ |
| 3. Nghiêng 20 và 90, cỡ 3 và 20 | ĐẠT | Đã xem (20, 20), (225, 20), (137, 90), cỡ 3, cỡ 20. Không banner lỗi, không treo. Trung vị khung hình 30 đến 90 fps trong pane |
| 4. Ngắm và phím bay theo màn hình | ĐẠT | Bay 10 bước mỗi phím W, S, D, A ở 6 góc: hướng dịch trên màn khớp đúng phím (cos = 1). Ngắm ở 7 góc, 5 điểm mỗi góc: sai 0 px |
| 5. Ba ô lưu, Minimap, World Map | ĐẠT | Lưu 3 ô, tải lại trang, dùng đúng (200, 60, 9), (73, 30, 4), (300, 90, 15). Minimap ở 45, 135, 225, 315, 0, 90 xoay theo. World Map ở 45 và 135 xoay theo |
| 6. Test cũ, console | ĐẠT | 14 file, 289 phép đạt, 0 rớt, 12,7 giây (07:08). Lần tải cuối không có request lỗi, không banner |

Bảng camera: ba thanh đúng giới hạn (0 đến 360, 20 đến 90, 3 đến 20). Chuột phải kéo đổi xoay và nghiêng, con lăn phóng và dừng ở 3 và 20. Đóng bảng thì kéo và lăn không đổi camera.

## Ghi chú, không chặn

- Nghiêng 90 độ, đá vẫn là ảnh nhìn xiên (sprite vẽ cho 45, 45). Bảng đã có dòng nhắc.
- "Nhìn từ trên" chỉ đặt nghiêng 90, giữ xoay và cỡ.

## Ngoài phạm vi, thuộc phần đang ghép

- Lần tải đầu màn mở đầu hiện "Bản lưu: ngày 1, pha Sáng", lần tải sau hiện "Chưa có bản lưu". Tôi không bấm Chơi mới. Chưa tái hiện, có thể do định dạng lưu đổi khi Dev đang sửa. Chấm lại ở đợt A.
- `?map=du-phong` vẫn hiện màn mở đầu, phải bấm Bay thử.

## Cách chấm và chỗ chưa kiểm

- Phím, chuột phải, con lăn và phần lớn thao tác trên bảng là sự kiện giả trong trang. Chỉ phím C và nút Bay thử bấm qua công cụ trình duyệt. Người chưa kéo bằng tay.
- Đặt người bằng `player:teleport`. Đã đổi cỡ khung pane để chụp rồi trả về mặc định, xóa 3 ô lưu do tôi tạo.
- Chưa kiểm: độ mượt khi đang kéo, camera ở chế độ Chơi, Cinder, rìa map mở.
