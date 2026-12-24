# Brief ART-54 - Đồ ngoài trạm cho Việt và Niamh bản mới

Người giao: phiên quản lý phòng Artist, 2026-12-24. Người làm: phiên `viet-niamh-cs`. Lời người dùng: "quên mất niamh và việt t cần trang phục ngoài trạm nữa".

## Ref (chỉ dùng các file này)
Gốc `C/16-concept-art-v2/`.
- Người, dáng, mặt, nét, màu: `nhan-vat/chinh/gen/viet-vac-v6.png`, `nhan-vat/chinh/gen/niamh-v10-1.png`, bốn góc `nhan-vat/chinh/turnaround-viet-v2.png`, `turnaround-niamh-v2.png`.
- Kiểu đồ: `vanh-dai/ref/viet-ngoai-4-goc.png`, `vanh-dai/ref/niamh-ngoai-4-goc.png`.
- Luật: GDD `ho-so-nhan-vat.md` dòng "Đồng phục ngoài không gian dùng chung" (LOCKED).

## Làm gì
Mặc lại đúng bộ đồ đã khóa lên người bản mới. Người theo hình mới, đồ theo hình cũ.

| Mục | Yêu cầu |
|---|---|
| Giữ của người | Mặt, đầu nhỏ, vóc phóng đại. Việt vai rất rộng, eo nhỏ, chân thuôn. Niamh mảnh, hông rộng, mặc kín, dáng tự nhiên, không tạo dáng gợi cảm. Cao 1,00 u và 0,94 u |
| Tóc trong mũ | Việt búi gọn. Niamh tóc dài búi thấp gọn trong mũ, không có tóc thò ra ngoài |
| Giữ của đồ | Mũ bầu kính vành màu slot, hai đèn vuông, vòng cổ kim loại, tấm vai ngực màu slot có ký hiệu (Việt tam giác ngược, Niamh hình thoi), hộp điều khiển có đồng hồ nối ống, ba lô nắp màu slot có đèn tròn và ăng-ten gập, vòi đẩy nhỏ bằng thép xám dưới đáy ba lô, đai và túi đùi navy, đệm gối, găng và bốt navy |
| Màu | Trắng `#F5ECE0`, navy, Việt cam `#F26B1D`, Niamh hồng `#D6309B`. Mảng màu slot từ 30% bộ đồ, đứng xa vẫn phân biệt được hai người |
| Style | Phẳng, bóng cứng, vân giấy, nét như hai hình mốc. Kính mũ một vệt sáng cứng, thấy rõ mặt. Không bóng kiểu 3D |
| Dáng | Bay lơ lửng, không đứng. Việt một tay kéo thùng hàng bằng dây, người nghiêng về trước. Niamh lơ lửng nhẹ, một tay giữ đầu dây nối, một tay chỉnh đồng hồ ở hộp điều khiển |

## Chặng 1, làm rồi dừng
Mỗi người một hình dáng chính, 1024 x 1536, nền phẳng nhạt. Mỗi người tối đa hai lượt sinh, chọn bản tốt nhất. Lỗi nhỏ thì sửa bằng code.
Ra ở `nhan-vat/chinh/gen/viet-ngoai-v1.png`, `niamh-ngoai-v1.png`, và `nhan-vat/chinh/do-ngoai-hai-nguoi.png` 1920 x 1080 xếp hai người cạnh nhau đúng tỉ lệ chiều cao, kèm hàng thu nhỏ còn 108 px trên nền tối.

## Chặng 2, chỉ làm khi được bảo
Bốn góc của cả hai theo khuôn `turnaround-*-v2.png`.

## Giới hạn
Không commit, không push, không xóa hay ghi đè file cũ. Không đưa đường dẫn máy vào prompt. Báo dưới 5 dòng, nói thật chỗ còn lỗi.

# Vòng 10 - Khớp cách vẽ với đồ trong trạm, 2026-12-25

Lời người dùng: "bên việt và niamh ngoài không gian t cần nó khớp art style với trang phục trong trạm."
**Giữ nguyên:** dáng, tỉ lệ, thiết kế đồ, vị trí mọi món, hướng mặt, tay không, khí đẩy như `do-ngoai-hai-nguoi-chot-7.png`. **Chỉ đổi cách vẽ.** Mốc cách vẽ là `gen/viet-vac-v6.png` và `gen/niamh-v10-1.png`.

| | Trong trạm (đúng) | Ngoài trạm hiện tại (lệch) |
|---|---|---|
| Viền | Mảnh, đậm nhạt theo tay, tím than nhạt khoảng (40, 39, 61). Nét trong mảnh hơn viền ngoài | Dày gấp hai tới ba lần, đều tăm tắp, xanh đen (11, 14, 48). Tỉ lệ điểm tối 12,7% so với 5,3% |
| Vải | Có nếp gấp nhọn ở khuỷu, gối, eo. Đường chần chỉ, xước nhẹ, vân giấy | Căng tròn như bóng bay, gần như không nếp |
| Bóng | Mảng xanh xám mép sắc, có gạch nét ở chỗ tối | Chuyển mềm, có vệt bóng loáng ở mũ, vai, bình |
| Trắng áo Việt | Kem ngả xám (239, 225, 213) | Hồng sáng (253, 231, 222) |
| Cam, chàm của Việt | Trầm, có vân | Tươi, phẳng, như nhựa |
| Đầu Việt | Tóc có sợi rơi, búi rối, nét mặt nhiều chi tiết | Tóc một khối, mặt giản lược |

**Việt:** lệch mọi dòng trên, vẽ lại cả hình. **Niamh:** gần đúng, chỉ sửa viền mũ, ba lô, túi cho mảnh bằng viền người, thêm nếp vải ở khuỷu, eo, gối, bỏ bóng loáng, mặt và tóc vẽ kỹ như bản trong trạm.
**Khí đẩy cả hai:** vẽ cùng kiểu, mảng phẳng mép sắc và nét mảnh, không phát sáng mờ.

- Prompt ngắn, gửi hai ảnh: ảnh 1 là bản ngoài trạm hiện tại, khóa dáng và thiết kế. Ảnh 2 là bản trong trạm cùng người, chỉ lấy cách vẽ. Mỗi người một lượt, tối đa một lượt bù mỗi người.
- Kiểm bằng số: tỉ lệ điểm tối trên người 5% tới 8%, màu nét và trắng áo lệch bản trong trạm dưới 12 mức. Kiểm bằng mắt: ký hiệu tam giác ngược và hình thoi đúng, đủ ngón tay, đầu và mũ giữ tỉ lệ đã chốt.
- Ra: `gen/viet-ngoai-v6.png`, `gen/niamh-ngoai-v8.png`, `do-ngoai-hai-nguoi-chot-8.png` cùng khuôn chot-7, và `so-trong-ngoai.png` xếp Việt trong, Việt ngoài, Niamh trong, Niamh ngoài cùng chiều cao người. Tên đã có thì tăng số, không ghi đè.
- Bốn góc CHƯA làm, chờ người dùng duyệt hai hình này. Không commit. Báo một lần, dưới 6 dòng.
