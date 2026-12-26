# Mẫu viết phần của mình (GD-141)

Mỗi người ghi hai file ở thư mục này, Tech Lead gộp thành `ban-do-chuyen-doi.md` và `bay-da-gap.md`. Không ai sửa file của người khác.

- `<người>-ban-do.md`: mỗi hệ thống một mục theo mẫu dưới.
- `<người>-bay.md`: lỗi đã gặp, theo bảng dưới.

| Người | Hệ thống |
|---|---|
| Tech Lead | Nền tảng: vòng mô phỏng, sự kiện, lưu, phiên, camera, thứ tự vẽ, ngày và đêm |
| Dev 2 | Bay, lướt, Oxy, bình, dụng cụ, khai thác, túi đồ, nhân vật 3D và tay cầm |
| Dev 3 | Map Ember và Cinder, điểm sinh, Driftlife, hazard, combat, Scrapmaw |
| Dev 4 | Trạm, sửa khoang, chế đồ, kho, Shop, Xưởng, cảng và dịch vụ tàu, truyện, thoại, chỉ dẫn, UI |
| Dev 1 | Âm thanh và nhạc |
| Dev 5 | Vẽ cảnh 2D: lớp, che khuất, ánh sáng, đêm, bộ nhớ hình, cỡ hình |

## Mẫu một hệ thống

```
## <Tên hệ thống>
**Làm gì:** một tới hai câu, theo góc người chơi.
| Mục | Nội dung |
|---|---|
| Luật | file GDD và số mục, nhãn LOCKED hay PROPOSED |
| Mã web | file, hàm chính |
| Số | tên bảng CSV, hoặc file mã nếu số còn nằm trong mã |
| Unity đang có | module hoặc script ở nhánh dev, hoặc "chưa có", hoặc "chưa rõ" |
| Phải làm | sửa gì, thêm gì |
| Co-op | thứ gì host quyết, thứ gì mỗi máy tự tính, thứ gì phải gửi qua mạng |
| Phép kiểm chép sang được | file test và tên phép kiểm |
| Web khác GDD | khác chỗ nào, theo bên nào, vì sao |
**Công thức:** viết bằng ký hiệu và đơn vị, không dán mã.
**Thứ tự trong một bước mô phỏng:** đánh số, đúng thứ tự mã đang chạy.
**Ca biên:** những ca đã có phép kiểm.
```

## Mẫu bảng lỗi đã gặp

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|

## Luật

- Đọc mã rồi mới viết. Số nào cũng phải khớp mã hoặc CSV đang chạy ở HEAD. Không chép từ trí nhớ hay từ GDD cũ.
- Chưa rõ thì ghi "chưa rõ" và nên hỏi ai.
- GDD LOCKED và web lệch nhau: theo GDD. PROPOSED: lấy số web.
- Người đọc là Dev Unity chưa từng xem bản web. Câu ngắn, bảng trước chữ sau. Bỏ mẹo riêng của trình duyệt, trừ khi có bài học dùng được ở Unity.
- Không email, tên thật, tên máy, đường dẫn máy cá nhân.
