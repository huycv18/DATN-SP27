# Đợt 63: bản đồ phóng được bằng tay, phần đã mở giữ qua ngày (GD-158)

Slug: `game-moi`. Giao: Tech Lead chọn một Dev. Bản 141.

Lead 2026-12-29, chơi trên điện thoại: "Chưa zoom dc map, ngoài ra khi về ngủ tiến trình mở map bị reset".

## A. Phóng và kéo bản đồ trên màn chạm

Máy tính đã phóng được bằng lăn chuột, + và -, kéo chuột trái, phím 0. Màn chạm chưa có cách nào.

- Hai ngón chụm mở để phóng, tâm phóng ở giữa hai ngón. Một ngón kéo để dời. Chạm hai lần để về trọn bản đồ.
- Thêm hai nút + và - cỡ 48 px ở mép phải, cho người cầm một tay. Dùng khung nút của bộ giao diện mới (GD-154).
- Dùng lại `phongQuanh`, `giuTrongMap` trong `tools/logic.mjs`, tối đa 4 lần như máy tính.
- Bản đồ mở lúc đang bay thì thời gian vẫn chạy: hai ngón trên bản đồ không được lái người hay bắn.
- Chân màn trên màn chạm ghi "Chụm hai ngón để phóng, kéo để dời", bỏ chữ lăn chuột và phím.
- Màn Bản đồ dùng cùng chất khung với Kho. Khung bản đồ to hết cỡ có thể ở 962 x 325, chú giải thu thành một nút.
- Kiểm: chụm trong app Claude có bị app giành mất không. Không thử được thì ghi rõ, hai nút + và - là đường dự phòng.

## B. Phần đã mở giữ lại qua chuyến và qua ngày

Hiện sương bị xóa mỗi lần xuất phát (`tools/index.mjs`, nghe `trip:reset` và `map:loaded`), đúng luật cũ ở `map.md` mục 6.1. Lead thấy như mất tiến trình, nên đổi luật.

| Thứ | Qua chuyến sau |
|---|---|
| Vùng đã bay tới: sương mở, hình nền vùng, tên vùng, viền | **Giữ mãi trong ván** |
| Mốc cố định đã biết: Ember Mooring, lối vào Cinder, năm cụm mốc lớn, xác tàu lớn | Giữ, như cũ |
| Bản đồ Station Cinder: dựng tay, không đổi | **Giữ hết**, cả vật cản |
| Vật cản, container, quặng, Recall Beacon ở Vành đai ngoài | Không giữ. Đổi chỗ mỗi chuyến, chỉ hiện ở ô đã thấy trong chuyến này |

1. Hai mức nhìn khác nhau: ô đã thấy chuyến này sáng rõ, ô chỉ biết từ chuyến trước mờ hơn một chút. Nhìn là biết chỗ nào cần xem lại.
2. Không để lộ vật cản hay Beacon của chuyến mới ở ô cũ chưa ghé lại (K28, D-EXP-49).
3. Thua chuyến vẫn giữ phần đã mở. Thế giới mới thì trống.
4. Lưu trong ván, nén theo bit, dưới 10 KB. Ván lưu cũ không có trường này thì mở được bình thường, bắt đầu trống.
5. Bản đồ nhỏ cùng luật.

## Kiểm

- Phép kiểm: bay mở một vùng, về, ngủ, xuất phát lại thì ô còn mở và vật cản cũ không hiện. Lưu rồi mở lại trang vẫn còn. Ván cũ mở được. Cinder giữ cả vật cản.
- Ảnh 962 x 325: ngày 1 và ngày 2 cạnh nhau, và bản đồ phóng 3 lần.
