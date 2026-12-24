# Brief ART-85 - Màn menu chính (UI-01)

Người giao: phiên quản lý phòng Artist, 2026-12-25. Người làm: phiên `viet-niamh-cs`.
Lời người dùng, kèm hình bố cục: "dựa trên bố cục này tạo UI UX cho t nhé. chắc background là 1 khoang gì đó".

## Lấy gì từ hình bố cục (`C/08-ui-art/menu-chinh/ref/bo-cuc.png`)
Chỉ lấy bố cục: dải khoang nhìn ngang chạy hết chiều rộng, chiếm khoảng 40% chiều cao ở giữa, trên và dưới là kết cấu vỏ tàu tối dần vào đen. Cụm chữ canh trái, logo trên, gạch mảnh, danh sách mục dưới, mục đang chọn đổi màu và có dấu ở bên trái. Điểm sáng nhất nằm lệch phải khỏi cụm chữ. Không lấy pixel art, bồn mẫu vật, màu xanh lục, chữ hay tên của họ.

## Nền: Buồng ngủ đông của Ember (KH01)
Người chơi mở đầu game bằng việc tỉnh dậy ở đây, nên menu là khoảnh khắc trước khi tỉnh.
- Nhìn ngang, vách trước cắt bỏ. Từ trái sang phải: phần khuất tối sau cụm chữ, **một buồng ngủ đông dựng nghiêng sáng xanh ngọc có bóng người ngủ** ở khoảng 52% chiều rộng, màn hình theo dõi nhịp thở sáng xanh lam ở khoảng 68%, bàn máy, hai buồng tắt nắp kim loại, ô cửa tròn nhìn ra xác tàu ở mép phải.
- Nét và màu theo `C/16-concept-art-v2/boi-canh-moi/ref/style.webp`: nét tím than mảnh, mảng phẳng, điểm cam. Tối hơn mẫu: chỉ quanh buồng và màn hình là sáng, mép chìm về xanh đêm `#0C1030`.
- Luật đèn: xanh ngọc chỉ ở buồng có người. Buồng tắt không đèn. Màn hình không có chữ đọc được.
- 1/3 trái đủ tối và ít chi tiết để chữ nổi.

## Giao diện, 1920 x 1080
| Phần | Quy định |
|---|---|
| Logo | Logo gốc vàng cam, không đổi màu, rộng khoảng 620 px, lề trái 150 px |
| Gạch mảnh | Dưới logo, rộng bằng logo, 2 px, ngà 60% |
| Mục, đúng thứ tự | **Chơi tiếp**, **Thế giới mới**, **Tham gia**, **Cài đặt**, **Thoát** (theo `ux-ui.md` UI-01) |
| Dòng phụ của Chơi tiếp | Nhỏ hơn, mờ hơn: tên thế giới và ngày, ví dụ "Ember, ngày 3" |
| Chữ | Montserrat, mục 34 px, cách nhau 58 px, vùng bấm cao ít nhất 48 px |
| Đang chọn | Chữ vàng cam của logo, dịch phải 12 px, tam giác cam bên trái (dấu của Việt, đang dùng trên HUD) |
| Đáy phải | Gợi ý phím theo kiểu thẻ phím của HUD (`ref/goc-nhin-game.webp`): lên xuống để chọn, Enter để vào. Đáy trái: số bản dựng, chữ nhỏ |

Chỉ có một mục được chọn sẵn: Chơi tiếp khi đã có thế giới, Thế giới mới khi chưa có gì (lúc đó ẩn Chơi tiếp, không để xám).

## Hai chặng
1. **Làm ngay, chỉ bằng code:** dựng giao diện trên nền tạm ghép từ hình có sẵn (`C/16-concept-art-v2/tram/`, khối phẳng). Ra `menu-v1.png`, kèm `menu-trang-thai.png`: lần đầu mở game, đang chọn từng mục, hộp hỏi thoát ("Thoát game?", Thoát, Ở lại).
2. **Sau 09:27 khi quản lý nhắn:** một lượt sinh nền ngang không chữ, một lượt bù. Thay nền, ra `menu-v2.png`, `nen-khoang.png`.

Đạt khi: đọc rõ ở 1280 x 720, tương phản chữ thường trên nền ít nhất 4,5:1, không chữ nào đè lên điểm sáng.
Ra `C/08-ui-art/menu-chinh/`, kèm `dung.py`, `ghi-chu.md`. Không commit, không đưa tên game khác vào prompt.
