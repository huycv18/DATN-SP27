# GD-121: Hệ thống VFX

game-moi. Lead 2026-12-25: "triển khai thêm hệ thống VFX như đường đạn, năng lượng,..."

**Vấn đề:** hiệu ứng đang vẽ rời từng chỗ trong `dung-cu.mjs`, `hazard.mjs`, `vo-node.mjs`, phần lớn là một ngôi sao phẳng hoặc một đường thẳng. Không có đường đạn bay, không có vệt còn lại, không có va chạm đáng tin.

**Mục tiêu:** một hệ thống chạy bằng dữ liệu, thêm hiệu ứng mới chỉ cần thêm dòng config. Mỗi hiệu ứng có đủ ba nhịp: lấy đà, đỉnh, tàn. Nhìn hình là biết năng lượng gì, trúng hay trượt.

## Ngôn ngữ hình

Cùng nét mực và mảng màu phẳng của game: lõi sáng, viền màu, mép ngoài có nét. Không dùng khói mờ kiểu ảnh thật, không lóe trắng cả màn. Mỗi loại năng lượng một kiểu dáng, tắt màu vẫn phân biệt được.

| Nguồn | Màu | Dáng nhận diện |
|---|---|---|
| Plasma Tether | Xanh lam `#50DCFF` | Dây năng lượng xoắn hai sợi, nút sáng chạy về phía tay, căng thì thẳng và rung, sắp tuột thì đứt đoạn |
| Stasis Gun | Tím `#C79BFF` | Kim bay kéo vệt mảnh, trúng thì vòng lục giác khép quanh thân, tan từng cạnh theo thời gian còn lại |
| Plasma Rifle | Vàng `#FFE65A` | Đạn dài bay rất nhanh, vệt thẳng còn lại 0,25 giây rồi đứt khúc, vòng dội ở nòng, tia bắn ngược ở chỗ trúng |
| Mining Drill | Theo màu khoáng sản | Bụi và vụn bắn theo hướng xoáy của mũi khoan |
| Thermal Cutter | Cam `#FF9A3C` | Vết cắt nóng chảy nguội dần từ trắng sang đỏ sẫm, giọt kim loại trôi |
| Salvage Cutter | Vàng chanh `#E8F27A` | Quạt tia lửa theo chiều quay của đĩa |
| Bộ kích nguồn | Lam trắng | Hồ quang nhảy giữa hai kẹp, máy nhận nguồn thì sóng sáng chạy dọc dây |
| Khí đẩy, Dash | Lam nhạt như tranh Thơ vẽ | Cụm khí phồng rồi tan, Dash để lại hai bóng người mờ |

Luật màu giữ nguyên: đòn hẹp vàng, đòn vùng đỏ, tím chỉ cho Tê liệt. Vàng của Rifle phân biệt với đòn hẹp bằng dáng và hướng đi ra từ người chơi.

## Thứ tự làm

| Nhóm | Gồm |
|---|---|
| A. Đường đạn và năng lượng | Bảy món ở bảng trên: nòng, đường bay, trúng thịt, trúng kim loại, trúng đá, trượt, hết đạn, đang bắt, sắp tuột, bắt được, thoát |
| B. Người chơi | Khí đẩy, Dash, trúng đòn (khí rò từ bộ đồ), Oxy thấp, nhặt đồ bay về ba lô, thả đồ, nhận Oxy |
| C. Driftlife, Scrapmaw | Báo đòn, ra đòn, trúng, Tê liệt, chết, neo rạn và đứt, lõi lộ, lõi vỡ. Theo bảng mục 7 `combat-driftlife.md` |
| D. Thế giới và trạm | Khoáng sản lấp lánh, phao dò sóng, Cửa khí xì hơi, máy bật nguồn, sửa phòng xong sóng sáng lan từ máy ra vách, tàu cập bến |

## Kỹ thuật

- Mô đun riêng `greybox-web/src/render/vfx.mjs`: kho hạt dùng lại, không cấp phát lúc chạy. Nghe sự kiện có sẵn (`gear:shot`, `creature:hit`, `player:dash`...), không sửa luật chơi. Chuyển dần hiệu ứng cũ vào, không để hai bản song song.
- Config mới `config/chuong-1/VfxProfile.csv`: mã, sự kiện, nhịp, kiểu dáng, số hạt, đời sống, tốc độ, cản, cỡ, dải màu, kiểu trộn, tầm sáng, lớp vẽ. Đủ để dựng lại bằng Particle System hoặc VFX Graph bên Unity.
- Có trường tầm sáng để GD-120 cho đạn và tia rọi sáng xung quanh. Chưa có bản đồ sáng thì bỏ qua trường này.
- Đạn chỉ là hình: cách tính trúng giữ nguyên, hình đến đúng lúc sát thương xảy ra.
- Tối đa 300 hạt một khung, dưới 2 ms một khung lúc nặng nhất.
- Không nhấp nháy quá 3 lần mỗi giây trên mảng lớn. Giảm chuyển động: bỏ rung, giảm nửa số hạt, giữ thông tin trúng, trượt, sắp tuột.
- Ít mà rõ: không nổ lớn liên tục, không che con vật và vùng báo đòn.

## Phân việc và tiêu chí

- Art Lead: bảng dáng của nhóm A, mỗi hiệu ứng ba khung (đà, đỉnh, tàn) trên nền tối của game, vẽ bằng code hoặc hình nhỏ. GDM duyệt rồi giao Dev.
- Dev: khung hệ thống trước, chạy bằng hình tạm từ code, thay hình của Art khi có.
- Nhóm A đạt khi: dải 6 khung mỗi hiệu ứng, che màu vẫn gọi đúng tên món, chụp trong game ở Gần, Giữa, Xa đều đọc được, đo ms lúc bắn dồn cạnh ba con vật.
