# Brief ART-26 - Hình để dựng 3D cho Việt và Niamh (slug: the-novent)

Người giao: Art Leader, sửa 2026-12-23. Phiên `art-canh-mau`. **Chưa chạy**, mở ngay khi Lead gật mẫu đồ EVA ở ART-38. Lead: "Nào chốt xong nhân vật thì chuyển nhân vật sang three.js để ở 3D rồi cho vào greybox luôn".

**Mục tiêu:** Tech Lead dựng được model 3D của từng người chỉ từ bộ hình này, không phải hỏi lại.

**Đọc trước:** `../projects/game-moi/greybox-web/NHAN-VAT-3D.md` mục "Art cần đưa gì cho mỗi nhân vật", `brief-art-38-eva-viet-niamh.md`, `C/05-nhan-vat/art-38/mau-do.png` và file gốc cùng thư mục, `quy-cach-file-giao.md`.

## Thứ tự
Lead gật mẫu đồ ART-38 (chặng 1), rồi file này (Việt, Niamh nối tiếp, không chờ Lead xem bản 3D của Việt), rồi ART-38 chặng 2, rồi ART-37. Xong người nào thì báo Art Leader ngay để chuyển Tech Lead.

## Mỗi người giao gì

| Món | Yêu cầu |
|---|---|
| Ba góc thẳng | Trước, nghiêng trái, sau. Cùng chiều cao, cùng tỉ lệ, không phối cảnh, nền trong suốt |
| Dáng | Trung tính: đứng thẳng, hai tay dang chéo xuống khoảng 45 độ, chân hơi mở, không cầm gì |
| Đồ | EVA bậc 0 theo mẫu đã gật. Đồ trạm làm sau, không vẽ ở việc này |
| Vẽ rời, mỗi món đủ ba góc | Mũ, ba lô, bình Oxy, bộ đẩy, túi Cargo, tóc. Dưới mỗi món là phần người vẽ kín, không hở |
| Tóc | Gọn, vừa trong mũ, thấy được qua kính |
| Bảng màu | Mỗi mảng một mã sáng và một mã tối, tên mảng trùng tên lớp |
| Mặt | PNG 512 x 512, nền trong suốt, nhìn thẳng. Chỉ mắt, lông mày, mũi, miệng. Trục giữa mặt ở giữa ảnh, đường mắt ở nửa chiều cao. Bản đầu chỉ mặt bình thường |

- Tỉ lệ cơ thể và nét mặt theo cặp đã chốt, cổ Việt theo bản thu nhỏ ở ART-36. Hai người vẽ cùng thang: Việt 1,0 u, Niamh 0,98 u.
- Chỉ mảng màu phẳng và nét chính. Không nét manga, không bóng, để người dựng đọc rõ khối.
- Cả người trong game cao khoảng 100 px: mắt và miệng là mảng rõ, không dựa vào chi tiết nhỏ.
- Đã bỏ: sprite Việt đang bay nhìn từ góc camera.

## Đầu ra, `C/05-nhan-vat/art-26/<viet hoặc niamh>/`
`truoc.png`, `trai.png`, `sau.png` (đủ đồ), thư mục `roi/` (`mu_truoc.png`, `mu_trai.png`... và `nguoi_truoc.png` là người không có món rời), `mat-binh-thuong.png`, `ba-goc.vectorcraft` (một file, mỗi góc một nhóm, mỗi món một lớp), `bang-mau.md`. Mọi PNG của một người dùng chung khung và chung tâm, chồng lên là khớp.

## Đạt khi
1. Kẻ ngang qua ba góc: đỉnh đầu, mắt, vai, eo, gối, gót lệch không quá 0,5% chiều cao người.
2. Chồng `nguoi` với các món rời ra đúng hình đủ đồ.
3. Đặt cạnh mẫu EVA đã gật: cùng mảng màu, cùng dáng khối của từng món.

**Giới hạn:** VectorCraft, không ảnh gen. Không sửa file ở `art-36`, `art-38`. Không commit, không push. Tự soi một lần mỗi người.
