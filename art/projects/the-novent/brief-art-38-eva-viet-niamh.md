# Brief ART-38 - Đồ ngoài không gian (EVA) cho Việt và Niamh (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Phiên `art-canh-mau`, một tay vẽ cả hai người. Lead: "Thêm trang phục ngoài không gian cho 2 nhân vật."

**Mục tiêu:** cùng hai người, cùng dáng đứng, cùng nét với cặp đã chốt, chỉ đổi sang bộ EVA. Thu 108 px trên nền tối vẫn phân biệt được ai là ai.

**Đọc trước:** `luat-di-net.md`, `style-guide.md` mục 2 đến 4, `quy-cach-file-giao.md`, `../tools/ve-bang-artcraft.md`, bảng mã màu ở `C/05-nhan-vat/art-36/ghi-chu.md`. GDD: `../projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md` mục 2 luật 3, luật 6 và dòng PC-1, PC-4 ở mục 2b.1.

**Mẫu:** `C/05-nhan-vat/art-36/cap.png`. Không dùng các bản EVA cũ ở `art-19`, `art-20`, `art-24`, `art-25-gpt`, `art-27`, Lead đã bỏ hướng đó.

## Bộ đồ

| | Việt | Niamh |
|---|---|---|
| Mũ, nhóm lớp riêng, tắt được | Tròn, ăng-ten chữ L bên phải | Đáy phẳng, kính vát góc |
| Bình Oxy bậc 0, một bình nhỏ | Dáng vuông ngang sau lưng | Đặt nghiêng trên vai |
| Bộ đẩy bậc 0 | Một vòi, gắn dưới ba lô | Như Việt |
| Túi Cargo bậc 0 | Một túi nhỏ | Như Việt, không trùng chỗ túi dụng cụ hông |
| Đồ mang | Đai dụng cụ 4 ô chéo ngực, găng dày | Đai dụng cụ 4 ô, túi dụng cụ ở hông |
| Mảng màu slot | Cam `#F26B1D`, chạy ngang | Hồng tím `#D6309B`, chạy chéo |
| Ký hiệu | ○ ở ngực và ba lô | ◇ ở ngực và ba lô |
| Tóc | Búi gọn trong mũ | Gọn, đuôi thấp trong mũ, không xõa |

Chung cho cả hai:
- Nền trắng ngả lạnh, bóng xám, khớp và găng xám. Không dùng trắng xương `#EDEBE0`, lục acid `#7CFC3A`. Tối đa 6 màu chính và 2 nhấn mỗi người.
- Màu slot chiếm từ 30% diện tích bộ đồ, gom thành mảng lớn, không rải sọc nhỏ.
- Có vòng cổ, vòng khớp tay, hộp ngực có đồng hồ, ba lô. Mỗi thứ là một khối đơn giản.
- Đồ ôm vừa: giữ vai rộng eo thon của Việt, hông rộng eo thon của Niamh. Dày thêm ở khớp, cổ tay, ủng. Không phồng thành bóng.
- Kính trong, thấy rõ mặt. Trên kính chỉ một vệt sáng cứng.
- Suit cấp 0: vải trơn, không tấm giáp. Bậc 1 của mọi món chưa vẽ.
- Bình Oxy, bộ đẩy, túi Cargo mỗi món một nhóm lớp riêng, vì nâng cấp trong game là thay mảnh. Nguồn: `ho-so-nhan-vat.md` mục 7, bảng mảnh bộ đồ.
- Mặt, tư thế, tỉ lệ người theo bản chốt. Cổ Việt theo bản đã thu nhỏ ở `art-36`.

## Hai chặng
1. **Mẫu đồ:** nét chính và mảng màu phẳng của cả hai người trong một ảnh `mau-do.png`, kèm hàng 108 px trên nền `#14172B`, hàng tô đen, và hình rời của ba lô, bình, bộ đẩy, túi Cargo nhìn từ sau vì nhìn trước bị thân che. Dừng, báo Art Leader. Lead xem rồi mới sang chặng 2.
2. **Hoàn thiện,** làm sau ART-26 và trước ART-37: bóng, sáng, nét manga theo `luat-di-net.md`, file gốc theo quy cách.

## Cách vẽ
Toàn bộ bằng VectorCraft, cây lớp `bộ phận / net-manga, net, sang, bong, mau`. Việt dựng từ `art-36/viet.vectorcraft`, giữ đầu và tay. Niamh vẽ mới bằng vector, mặt vẽ đè theo bản chốt rồi chồng hai ảnh để kiểm. Không ảnh gen, không dò tự động.

**Ghi vào `C/05-nhan-vat/art-38/`:** chặng 1 `mau-do.png`. Chặng 2 mỗi người `.vectorcraft`, `.psd`, `.png` nền trong, chung `cap.png` (EVA cạnh đồ trạm) và `ghi-chu.md` dưới 40 dòng.

## Đạt khi
- Che bộ đồ đi, mặt và dáng vẫn là hai người đã chốt.
- Tô đen ở 108 px và 72 px: phân biệt được ngay hai người.
- Tắt từng nhóm mũ, bình Oxy, bộ đẩy, túi Cargo: không hở lỗ trên người.

**Giới hạn:** tư thế đứng chỉ để chốt mẫu đồ, dáng bay theo góc camera game làm sau, không vẽ ở việc này. Không sửa file ở `art-31`, `art-33`, `art-35`, `art-36`. Không commit, không push. Tự soi một lần mỗi chặng.
