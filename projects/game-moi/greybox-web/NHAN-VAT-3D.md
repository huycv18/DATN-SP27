# Nhân vật 3D bằng three.js

Người viết: Tech Lead, 2026-12-23. Lead nói ở phiên Tech Lead: "À về phần Asset khác thì chúng là 2D art còn về nhân vật thì khi có Assets 2D nhân vật thì sản xuất 3D bằng three.js nhé".

**Chưa làm gì cho tới khi có hình 2D nhân vật đã duyệt.** File này để Art vẽ đúng thứ cần và để Dev bắt tay ngay khi có hình.

**Lead chốt 2026-12-23: "Thử web trước".** Chỉ dựng cho bản web, chưa đổi luật của game Unity.

## Thứ tự

1. Rìa map mở và đợt A xong trước.
2. Art giao ba góc thẳng của Việt, dựng Việt. Lead xem rồi mới tới Niamh.
3. Lead so 3D với 2D trên cùng một cảnh, rồi chốt cho Unity.

## Phạm vi

| Thứ | Cách làm |
|---|---|
| Việt, Niamh, sau MVP là Jonas và Mei | Model 3D dựng bằng three.js từ hình 2D đã duyệt |
| Map, đồ vật, vật phẩm, trang bị nằm trong cảnh, nền, UI | 2D như cũ |
| Driftlife, Scrapmaw, tàu thương nhân | 2D. Tech Lead hiểu như vậy, Lead chưa nói riêng |
| Chân dung, tranh thoại | 2D. Model dựng cho cỡ nhỏ trong cảnh, không đủ chi tiết để nhìn gần |

## Art cần đưa gì cho mỗi nhân vật

1. Ba góc thẳng: trước, nghiêng trái, sau. Cùng chiều cao, cùng tỷ lệ, không phối cảnh, nền trong suốt.
2. Dáng trung tính: đứng thẳng, hai tay dang chéo xuống khoảng 45 độ, chân hơi mở, không cầm gì.
3. Bộ EVA trước, vì phần chơi ngoài không gian dùng bộ này. Đồ trạm sau.
4. Mũ, ba lô Oxy và đồ cầm tay vẽ rời, không dính vào người.
5. Bảng màu: mỗi mảng một mã màu sáng và một mã màu tối.
6. Mặt: PNG 512 x 512, nền trong suốt, nhìn thẳng, chỉ có mắt, lông mày, mũi, miệng. Không tô da, không vẽ viền mặt, tai, tóc: da là màu của model. Trục giữa mặt nằm đúng giữa ảnh, đường mắt ở nửa chiều cao ảnh. Mỗi biểu cảm một ảnh cùng khung, bản đầu chỉ cần mặt bình thường.
7. Tóc vẽ ở cả ba góc, là khối riêng. Bộ EVA dùng tóc gọn vừa trong mũ, thấy được qua kính.

Tranh dáng đẹp (nghiêng, đang bước, giơ tay) vẫn cần để giữ tinh thần nhân vật, nhưng không thay được ba góc thẳng.

## Cách dựng

| Việc | Cách làm |
|---|---|
| Model | Mỗi nhân vật một file trong `src/nhan-vat/`, dựng từ khối cơ bản, tiện tròn và ép khối. Các khớp vai, khuỷu, hông, gối, cổ là nhóm lồng nhau để cử động bằng code |
| Màu | Hai mức sáng tối, không bóng loáng. Viền ngoài tối, không viền đen bên trong, theo style của map |
| Mặt | Dán hình 2D của Art |
| Cỡ | Chiều cao và tỷ lệ từng người theo `gdd/he-thong/ho-so-nhan-vat.md` (Việt 1,0 u, Niamh 0,98 u). Vùng va chạm không đổi, bán kính 0,4 u cho mọi người |
| Ghép vào cảnh 2D | Vẽ nhân vật ra một canvas trong suốt riêng, rồi đặt vào cảnh như một hình sprite. Nhờ vậy thứ tự che nhau, lỗ khoét và bóng giữ nguyên code hiện có |
| Góc nhìn | Camera trực giao theo đúng `yawDeg`, `pitchDeg` của `ctx.camera`, nên xoay camera thì nhân vật vẫn đúng |
| Động tác | Lơ lửng, bay nghiêng theo hướng, Dash, ngắm, giữ thao tác, ngạt. Chỉ đọc `ctx`, không đổi mô phỏng |
| Máy không có WebGL | Vẽ trụ như hiện nay |

Thư viện: `three` 0.188.0, giấy phép MIT, hai file `three.module.min.js` và `three.core.min.js`, đặt trong `greybox-web/thu-vien/`. Chưa tải, chờ Lead cho phép.

## Để Lead so 3D với 2D

- Một phím đổi giữa model 3D và hình 2D phẳng của cùng nhân vật, đang bay cũng đổi được. HUD ghi rõ đang xem kiểu nào.
- Hình 2D phẳng: một sprite của Việt mặc EVA, nhìn từ góc camera mặc định, 216 px mỗi u.
- Chỗ so: cạnh xác tàu và thiên thạch, cỡ thật trong game.
- Người dựng ghi lại ở cuối file này: thời gian dựng một nhân vật, và những chỗ phải làm lại khi sang Unity. Nhóm chưa có người làm model 3D, nên hai số này quyết định có theo được không.

## Nghiệm thu

1. Đặt model cạnh hình 2D ở ba góc thẳng: đúng tỷ lệ, đúng mảng màu.
2. Ở góc camera mặc định, thu về cỡ thật trong game, vẫn phân biệt được hai nhân vật và hướng họ quay mặt.
3. Bay sau xác tàu, sau thiên thạch, trong Cinder: che nhau đúng.
4. Test mô phỏng cho cùng kết quả khi bật và tắt model.

## Sang Unity

- three.js xuất được model ra GLB để đưa vào Unity. Hai mức sáng tối và viền phải làm lại bằng shader Unity.
- Luật Lead chốt 2026-11-23 ghi mọi asset là 2D. Nhân vật 3D là ngoại lệ mới, Nhân vật 3D hiện chỉ là bản thử trên web. Lead chốt cho Unity rồi mới sửa `ky-thuat.md` 2.6 và `nguoi-choi.md` 7c (số hướng vẽ của nhân vật).
