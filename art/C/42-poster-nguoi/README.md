# Poster bốn nhân vật, màn Thế giới mới (GD-201)

Lead duyệt bản phác ngày 2026-12-30. Tờ soi: `to-poster.png`. Người lấy nguyên hình bay đã có trong `16-concept-art-v2/nhan-vat/chinh/`, chỉ nền (`goc/`) là GPT vẽ.

`xuat/menu-poster-viet.webp`, `-niamh`, `-jonas`, `-mei`: 560 x 840, cho máy tính. Thêm đuôi `-nhe` là bản điện thoại, 300 x 450. Cả tám file khoảng 431 KB. Chép vào `greybox-web/anh/menu/`, gọi `hinhMenu('poster-viet')`, không phải khai thêm vào bảng hình.

- Poster phủ kín cả thẻ, tới sát viền: `object-fit: cover; object-position: 50% 25%`. Thẻ không còn khoảng đệm và nền phẳng.
- Tên và ký hiệu đè lên đáy tranh, tâm dòng ở khoảng 91% chiều cao thẻ. Từ 82% trở xuống tranh đã tối sẵn.
- Thẻ điện thoại thấp nên mất phần đáy tối, thêm một dải `#0A0C22` mờ dần lên ở 35% dưới để chữ đọc được.
- Thẻ không chọn: giữ đủ màu, hạ sáng còn khoảng 75%. Thẻ đang chọn: sáng đủ, viền theo màu đang dùng.
- `dung-*.webp` cũ giữ lại, màn Cửa khí vẫn dùng.

## Vùng an toàn

Tính theo phần trăm rộng và cao của tranh, tranh nào cũng giữ được.

| Vùng | Ngang | Dọc | Dùng để |
|---|---|---|---|
| Mặt và mũ | 32 tới 71% | 13 tới 34% | Không được cắt, không đè gì lên |
| Mặt và ký hiệu trước ngực | 32 tới 80% | 13 tới 43% | Nên giữ trọn khi thẻ thấp |
| Đáy tối cho tên | cả bề ngang | 82 tới 100% | Tên và ký hiệu |

Thẻ thấp ở 750 x 260: cắt lấy dải dọc 8 tới 60%, tên đặt trên dải tối thêm bằng CSS.
