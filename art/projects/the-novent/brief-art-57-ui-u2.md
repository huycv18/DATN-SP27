# ART-57: hình cho các màn U2 và bản FigCraft

Art Lead giao 2026-12-24. Lead đã duyệt hướng giao diện. **Chuẩn là `C/18-ui/`,** đọc `ghi-chu.md` và `ban-giao-d5.md` ở đó trước. Bố cục: `../projects/game-moi/ban-giao/ui-concept/ux-tung-man.md` mục U2.

Luật chung: vẽ bằng code hoặc cắt từ tranh đã duyệt, không sinh ảnh. Không mở trình duyệt. Không trạng thái nào chỉ dựa vào màu. Phông Montserrat (Lead chọn 2026-12-24). Cả thư mục `greybox-web/anh/ui/` dưới 2 MB, giờ khoảng 1,5 MB. Mỗi nhóm một file khai báo và một tờ kiểm. Không commit.

## Nhóm A: thành phần thêm cho U2, `art-viet`

Script `C/18-ui/bo3.py`, khai báo `khai-bao-ui-3.json`.

| Món | Dùng ở |
|---|---|
| Dòng danh sách: thường, đang chọn, khóa, hết hàng (gạch chéo). Cao 72 và 88, kéo ngang | Xưởng, Shop, Nâng cấp, Sổ tay |
| Thẻ vật phẩm 150 x 170, thẻ lớn 420 x 520 có chỗ đặt tranh, thường, chọn, khóa | Kho, Thua chuyến, Chọn buổi tối |
| Nút trừ, cộng, mũi tên trái phải | Xưởng, Chuẩn bị bán, Cài đặt |
| Chấm cấp rỗng và đặc, sao phẩm cấp, ghim, mũi tên từ số trước sang số sau | Nâng cấp, Kho, Shop |
| Thanh kiên nhẫn ba mức: vạch đặc, vạch sọc, vạch gãy kèm tam giác. Thanh dọc chất thải và nhiệt có ngưỡng | HUD cảng |
| Dải cảnh báo và khung viền tam giác, nút viền cảnh báo | Chuẩn bị bán, Báo cáo, Xác nhận |
| Thanh cuộn, dấu gạch món sẽ mất | Kho, Thua chuyến |

## Nhóm B: tranh cho U2, `art-scrapmaw`

Script `C/18-ui/tranh_u2.py`, hình ở `greybox-web/anh/ui/tranh/`, khai báo `khai-bao-tranh.json`.

| Tranh | Cỡ | Nguồn |
|---|---|---|
| Ba tranh buổi tối: giờ giao thương, đi đêm, ngủ | 420 x 300 | Màn Cảng, tranh map hạ tối, buồng ngủ đông |
| Kệ kho trống | 480 x 320 | KH03, bỏ đồ trên kệ |
| Việt và Niamh đứng, mặc đồ ngoài, có vòi đẩy | cao 620 | `nhan-vat/turnaround-*`, chỉ đọc |
| Khoang đã sửa, khoang còn khóa | 360 x 220 | `tam-concept/D/KH*`, dùng lại được thì chỉ khai, không xuất thêm |
| Động cơ sáng cho màn kết chương | 1920 x 1080, chỉ khi `nen-ket-chuong` chưa đủ | `tram/05-cat-mai-da-sua` |
| Icon nhóm Kho và mục Sổ tay | 48 | Lấy từ bộ icon có sẵn, thiếu mới vẽ |

## Nhóm C: FigCraft, `art-trang-bi`

File mới `../file-craft/FigCraft/ui-concept-v2.figcraft`. **Không ghi đè `ui-the-novent.figcraft`.**

1. **Bộ thành phần:** mỗi món một component, trạng thái là variant. Hình lấy đúng file `greybox-web/anh/ui/` đang dùng trên web. Khung kéo giãn dựng bằng chín mảnh để Lead đổi cỡ được. Màu và chữ là style, theo `ban-giao-d5.md`.
2. **Năm màn mẫu** 1920 x 1080: HUD ba mức Oxy, Cargo, trạm Ember, hộp thoại Ingrid, World Map. Đúng tọa độ gd-ux, dùng component, không dán ảnh phẳng.
3. **Kiểm khớp:** xuất từng component ra PNG, so với file web, lệch thì ghi rõ. Xuất năm màn ra `C/18-ui/figcraft/`.

Lead sẽ sửa tay trong file này, nên tên lớp rõ nghĩa, chữ là chữ sửa được.

**World Map, GDM chốt 2026-12-24:** mọi địa danh đã biết chỉ hiện tên. Câu tả chỉ hiện ở vùng đang đứng và chỗ đang trỏ hoặc chọn bằng phím, làm thành variant.
