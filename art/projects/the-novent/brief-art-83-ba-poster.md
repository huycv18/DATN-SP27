# Brief ART-83 - Ba poster từ nhân vật và cảnh đã chốt

Người giao: phiên quản lý phòng Artist, 2026-12-25. Người làm: phiên `ca2-trang-bi`, sau ART-81 phần 6.
Lời người dùng: "giờ m làm poster cho t nhé". Các lời chê trước: "không đẹp và không thông minh lắm", "có đầy đủ thông tin trên poster nhé".

## Khác đợt 20 bản ở đâu
Đợt trước là hình tô phẳng dày nét, mặt cũ. Đợt này **cùng cách vẽ với `boi-canh-roi/` và `than-mat-moi-*`**: nét tím than mảnh, ba bậc màu, vân giấy, đá tím lam và ánh cam ấm. Mặt phải đúng sáu mặt đã chốt.

## Ba bản
| Mã | Hình | Bố cục | Màu | Khẩu hiệu |
|---|---|---|---|---|
| **A. Cả đội** | Việt và Niamh đứng trước, to nhất, dáng như trong sáu cảnh. Ingrid và Linh sau vai hai người. Sau cùng Daskel vươn lên choán nửa trên, áo choàng thành nền sẫm ôm cả nhóm. Maro bản **cải trang** thò ra ở mép áo choàng | Tam giác, đỉnh là đầu Daskel. Chân nhóm đứng trên nền đá. Logo ngang phần ba dưới, chân Việt và Niamh che một phần chữ | Tím than, xanh lá Daskel, cam và hồng của hai người chính | Ngoài kia từng là nhà. |
| **B. Vòng tròn khuyết** | Cổng vòm đá khuyết của hình gốc `boi-canh-roi/1-cong-vom-hanh-tinh.png`, phóng thành khổng lồ. Trong vòm là hành tinh và xác tàu mẹ vỡ. Việt và Niamh mặc đồ ngoài trạm, rất nhỏ, đang bay về phía chỗ khuyết, kéo theo một mảnh vừa khít chỗ đó | Tương phản quy mô, vòng choán hai phần ba trên, hai người dưới một phần mười chiều cao. Nhiều mảng trống | Kem ngà ngoài vòm, lam sâu trong vòm, điểm cam và hồng | Còn thiếu một mảnh. |
| **C. Một bình, hai người** | Làm lại ý bản 02: hai mặt nghiêng Việt và Niamh nhìn nhau, khoảng giữa là hình bình dưỡng khí. Dùng mặt nghiêng trong `turnaround-viet-v3`, `turnaround-niamh-v3`. Trong bình là bầu trời sao và trạm Ember nhỏ | Đối xứng, hai mặt cắt ở mép. Logo nằm ngang đáy, rộng 80% | Kem, cam, hồng tím, lòng bình lam sâu | Một bình. Hai người. |

Bản A: dùng Maro cải trang vì thân phận gián điệp là nút truyện, không lộ trên poster.

## Luật
- Bản A ghép từ hình nhân vật đã có trong `psd/the-novent-nhan-vat.psd` (chỉ đọc) và `than-mat-moi-*`, chỉ sinh nền và ánh sáng hắt. Mặt, trang phục không vẽ lại. Bản B, C sinh hình với ref đã chốt, một lượt mỗi bản, một lượt bù chung.
- Sinh ảnh không chữ. Chữ đặt bằng code, Montserrat, logo `C/08-ui-art/logo/lead/the-novent-logo.png`.
- Ba cỡ chữ. Thông tin gọn một khối, từ 20 px ở 1200 x 1800, cách mép 50 px, không đè lên mặt.
- Thông tin: Hành động phiêu lưu, quản lý trạm buôn. Chơi đơn hoặc cùng chơi online, 1 đến 4 người. PC. Mua một lần, chơi trọn vẹn. Mùa xuân 2027 (tạm). Một sản phẩm của Ember Crew (tạm). Đồ án tốt nghiệp SP27. Hình minh họa, chưa phải hình trong game.
- Không bịa giải thưởng, lời khen, logo cửa hàng, nhãn tuổi, web, QR, tên người thật. Dáng tự nhiên, không nhấn hông hay ngực.

## Đạt khi
Thu còn 300 px cao vẫn đọc được tên game và nhận ra ý. Mặt đúng người. Không lỗi tay, không viền trắng quanh hình ghép, ánh sáng trên người cùng hướng với nền.

## Ra
`C/12-nhan-dien/poster/ba-ban-mat-moi/`: `a-ca-doi.png`, `b-vong-tron-khuyet.png`, `c-mot-binh.png` cỡ 1200 x 1800, `gen/`, `dung.py`, `ghi-chu.md`. Thứ tự A, B, C. **Xong bản nào nhắn quản lý bản đó.** Không commit, không chạy lệnh Photoshop. Bản in 40 x 60 cm làm sau khi người dùng chọn.
