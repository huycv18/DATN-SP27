# Đợt 84: làm hàng bán mới vào game (GD-183)

Slug: `game-moi`. Lead duyệt bảy món 2026-12-29: "Duyệt". Nguồn: `ban-giao/hang-ban/thiet-ke-hang-ban.md`, khách VIP Fizzo ở `khach-dac-biet.md`.

## Đã chốt (LOCKED)

- Bảy món: Bộ vá vỏ, Lõi lọc khí, Tấm chắn nhiệt, Pin khởi động, Bình đẩy, Cáp kéo tàu, Thuốc tê, với nguyên liệu như trang tóm tắt.
- Chỗ hỏng thấy được trên tàu, giao xong thì lành trước mắt. Thẻ đơn hiện ngay khi tàu cập.
- Khách VIP đầu tiên là Fizzo.

Còn PROPOSED: giá, giây chế, món đặt riêng của Fizzo, bốn nghề của tàu Oru, nối dịch vụ. Vai Cứu để sau MVP.

## Việc

| Ai | Làm gì | Xong khi |
|---|---|---|
| gd-economy | Sửa `lapMenu()` để đọc mọi nguyên liệu, rồi cân giá bảy món. Giữ nguyên giá nâng cấp (Lead chốt) | Tally mỗi phiên của người trung bình lệch không quá 10% so với 1.170. Không ai kẹt, bo mạch và băng đủ cho sửa trạm. Món trộn vẫn đáng hơn để nguyên liệu nằm kho |
| gd-quan | Viết mục 8 (Fizzo). Có giá rồi thì đưa cả bộ vào `tram-va-cang.md`, `vat-pham.md`, `config/chuong-1/`, các tab TSV liên quan | validate-gdd 0 lỗi, gd-qa ĐẠT |
| Art Lead | 1. Bảy hình món theo luật dáng của đợt 80. 2. Bảy lớp chỗ hỏng và mảnh đã chữa trên hình tàu Oru và Loose Bolt. 3. Màu và đồ gắn bốn nghề. 4. Fizzo và tàu của ông, chỉ phác | Tờ xem cho Lead: món cỡ 28 và 44 px, tàu cỡ thật 56 px ở 962x325, tô đen vẫn phân biệt |
| gd-ux | Màn Chuẩn bị bán và Fabricator cho thấy món gồm hai nguyên liệu, thiếu gì. Không thêm chữ thừa | Ảnh hai cỡ, GDM duyệt |
| Tech Lead | Ước lượng: món nhiều nguyên liệu (`trade/menu.mjs` đang bỏ nguyên liệu thứ hai của món có Driftlife), lớp chỗ hỏng bật tắt trên tàu, cảnh chữa 1 giây, cảnh Fizzo | Chia bản, báo GDM |
| gd-qa | Người lạ ghép bảy hình món với tên, và bảy chỗ hỏng với món | Đúng từ 6 trên 7 |

## Thứ tự

Hình món và giá trước. Bản 148 cố có bảy món với hình mới, bản 149 có tàu hỏng và lành, rồi tới Fizzo. Đơn đầu của Tikko thành Bộ vá vỏ, vẫn chỉ cần mảnh vỏ, bong bóng của Tikko đổi hình theo.

Bản lưu cũ còn hàng loại cũ trong kho: đổi về nguyên liệu gốc, không mất gì.
