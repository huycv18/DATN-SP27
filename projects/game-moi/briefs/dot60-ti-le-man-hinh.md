# Đợt 60: tỉ lệ khung hình và chế độ màn hình (GD-152)

Slug: `game-moi`. Giao: Tech Lead, một Dev làm (Dev 2, người dựng HUD chạm).

## Mục tiêu

Lead chơi bản 135 trên điện thoại thật (ảnh 2026-12-29 08:12): chạy mượt, nhưng game nằm giữa hai dải đen. Lead: "ở setting cho chỉnh chế độ tỉ lệ màn hình và chế độ màn hình như các game khác đi". Vùng chơi trong app Claude của Lead rộng khoảng 1925 x 650 px, tỉ lệ 2,96:1, vì app chiếm một thanh ở trên.

## Hai mục mới ở Cài đặt, trang Hình ảnh, nằm đầu trang

| Mục | Lựa chọn | Mặc định | Câu giải thích |
|---|---|---|---|
| Tỉ lệ khung hình | Tự động, 16:9, 18:9, 21:9 | Tự động | Tự động thì cảnh phủ kín màn hình. Chọn tỉ lệ cố định thì có thể có dải đen. |
| Chế độ màn hình | Toàn màn hình, Cửa sổ | Cửa sổ trên máy tính. Máy chạm: xin toàn màn hình ở cú chạm Chơi đầu tiên | Toàn màn hình thì ẩn thanh của trình duyệt. |

Mục "Toàn màn hình" Tắt/Bật hiện có đổi thành "Chế độ màn hình", không để hai mục cùng việc. Nơi nào trình duyệt hay app không cho phủ kín thì mục vẫn hiện, để mờ, câu giải thích đổi thành: "Ứng dụng đang mở game không cho phủ kín màn hình. Mở link bằng trình duyệt để thử." Chỉ ghi vế sau nếu thử thấy trình duyệt làm được.

## Luật

1. **Chiều cao nhìn thấy giữ nguyên, chỉ rộng ra hai bên.** Camera size 5,7 (LOCKED 2026-12-25), Cảng 6,5, Scrapmaw 6 không đổi. Không cắt trên dưới, không kéo méo, không thêm mục phóng to thu nhỏ.
2. Tự động: phủ kín từ 16:9 tới 3:1. Màn hẹp hơn 16:9 thì giữ 16:9 và có dải trên dưới. Màn dẹt hơn 3:1 thì dừng ở 3:1.
3. Đổi là thấy ngay, không phải mở lại trang. Vào hay thoát toàn màn hình, xoay máy, đổi cỡ cửa sổ cũng tính lại ngay.
4. HUD bám mép khung thật. Màn đầy (Cảng, Kho, Xưởng, Shop, Sổ tay, Cài đặt, thoại) giữ bố cục 16:9 ở giữa, nền phủ kín ra hai bên. Tranh 16:9 (Home, truyện) phủ theo chiều cao, hai bên tối dần, không cắt chữ hay mặt người.
5. Bấm chuột, ngắm, bấm sàn để đi, bản đồ nhỏ phải đúng ở mọi tỉ lệ.
6. Luật chơi không đổi theo tỉ lệ: tầm phát hiện, điểm sinh, tầm bắn, đòn Scrapmaw tính bằng u, không tính theo mép màn. Ba chỗ đang tính theo mép màn, GDM chốt 2026-12-29: camera trượt khi ngắm (`core/camera.mjs:74-86`) và mức phóng lúc kéo Tether (`core/gong-suc.mjs:68, 89`) tính theo khung 16:9 ở giữa. Luật 37c (`gear/index.mjs:116`) giữ đúng chữ của luật, tính theo khung thật: thấy con vật và nó trong tầm thì bắn trúng. `tram/index.mjs:14` giữ cứng 1920.
7. Mép map và ngoài trạm ở khung rộng không được lộ khoảng trống hay hình bị cắt.

## Đọc trước

- `greybox-web/src/core/camera.mjs` (`SCREEN_W`, `SCREEN_H` đang là hằng, khoảng 50 chỗ dùng, vài chỗ chép sẵn lúc nạp file như `render/anh-sang.mjs:13`)
- `greybox-web/src/ui/man/cai-dat.mjs`, `src/ui/lop.mjs`, `src/ui/cham.mjs`
- `ux/dien-thoai.md` (kết luận giữ 16:9 ở đầu file đã bị thay bằng đề này)

## Kiểm trước khi gói

- Ảnh ở 844 x 390, 915 x 412, 962 x 325 (đúng vùng chơi của Lead), 1920 x 1080, 2560 x 1080, 1280 x 800. Mỗi cỡ: bay ngoài, trong trạm, Cảng đang bán, trận Scrapmaw, Cài đặt.
- Nhịp khung và bộ nhớ hình ở 962 x 325 so với 16:9, bản hình nhẹ. Rớt quá 15% thì hạ độ nét vẽ, không thu hẹp cảnh.
- Phép kiểm: cùng ván, cùng seed, cùng phím thì kết quả ở 16:9 và 3:1 giống nhau, trừ phát bắn vào con vật chỉ khung rộng mới thấy (luật 37c). Thêm phép kiểm riêng: con vật ở ngoài khung 16:9 nhưng trong khung 3:1 và trong tầm thì trúng.
- Thử thật: nút Toàn màn hình có dùng được trong khung của claude.ai không. Không thử được trong app thì ghi rõ, Lead thử.

## Giới hạn

Không đổi hình, không đổi số cân bằng. Không gộp việc khác. Xong thì gói thành bản 136, gửi GDM kèm ảnh.
