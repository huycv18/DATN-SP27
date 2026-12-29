# Đợt 72: vùng đã mở trên bản đồ không bao giờ đóng lại (GD-170)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Lead, lần thứ hai:

"Khi di chuyển User xoá dần lớp xương mù trên mini map nhưng khi về tàu nó lại bị reset mất và tôi ko muốn thế"

GD-158 (bản 142) đã lưu vùng đã mở qua chuyến và có test đạt, mà Lead vẫn thấy bị xóa. Vậy test chưa đo đúng thứ Lead nhìn thấy.

## Việc 1: xem bằng mắt trước, đừng tin test

Chạy gói 144 như người chơi: bay mở một vùng, về trạm bằng cả ba cách (hành lang, Beacon, thua chuyến), ngủ, xuất phát lại. Chụp bản đồ nhỏ và bản đồ lớn trước và sau, hai cỡ màn. Thử cả tải lại trang và sau khi dùng bảng cheat rồi "Về ván thật".

GDM đọc mã, nghi hai chỗ, chưa chứng minh:
1. Dữ liệu còn nhưng hình trông như bị phủ lại: `moO()` ở `tools/index.mjs` tô ô cũ bằng lớp sương 65%, bản đồ lớn phủ `suongCu` 42%, và vật cản ở ô cũ không vẽ.
2. Có đường đi thật làm mất: lưới sương dựng theo map dự phòng ở trạm, `ghiBanDo()` bỏ qua khi `su.van !== g`.

## Việc 2: luật mới

| Thứ | Luật |
|---|---|
| Ô đã mở | Mở mãi trong ván, sáng y như lúc vừa mở. Bỏ hai mức sáng cũ và mới |
| Địa hình: xác tàu, thiên thạch, vách | Hiện ở mọi ô đã mở, theo map của chuyến đang bay |
| Container, quặng, Recall Beacon, Driftlife | Vẫn phải tới gần trong chuyến này mới hiện, vì đổi chỗ mỗi chuyến |
| Thế giới mới | Trống |

Áp cho cả bản đồ nhỏ và bản đồ lớn, Vành đai ngoài và Cinder.

## Xong khi

- Ảnh bản đồ nhỏ cùng một chỗ đứng, chuyến 1 và chuyến 2: vùng sáng như nhau.
- Test so độ sáng của ô cũ và ô mới trên hình thật vẽ ra, không chỉ so mảng dữ liệu.
- Bản lưu đang có của Lead mở lên là thấy lại hết vùng đã mở từ bản 142.

Dev 1 làm. Kịp trước khi Tech Lead gom xong 145 thì vào 145, không thì 146.
