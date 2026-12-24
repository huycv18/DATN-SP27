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
