# Nhân vật 3D và dụng cụ cầm tay

Đây là đúng model và chuyển động của bản game mẫu chạy trên trình duyệt, dưới đây gọi là bản web, xuất ngày 2026-12-26. Dùng được cho dự án Unity bất kỳ, không cần mã hay file nào khác của bản web. Ảnh soi: `so-voi-game.png`, `dang.png`, `dung-cu.png`.

Trong `so-voi-game.png`, đồ trạm ở cặp ảnh thứ hai và thứ ba đặt chân hơi khác hình trong game. Hình đó chụp lúc bàn chân còn trụ theo hướng cũ, model không sai.

**Chưa mở thử trong Unity.** File được kiểm bằng trình đọc riêng. Việc đầu tiên nên làm: nhập riêng `viet-ngoai.glb`, đặt cạnh `so-voi-game.png` để so cỡ, hướng mặt và màu, rồi chạy clip `Float`. Đúng rồi mới nhập các file còn lại.

## Có gì

| File | Là gì |
|---|---|
| `viet-ngoai.glb`, `niamh-ngoai.glb` | Đồ EVA, 23 clip |
| `viet-tram.glb`, `niamh-tram.glb` | Đồ mặc trong trạm, 6 clip |
| `TOL-401.glb`, `TOL-601.glb` tới `TOL-606.glb` | Bảy dụng cụ, bậc 1 |
| `TOL-601_b2.glb` tới `TOL-606_b2.glb` | Bậc 2 của sáu dụng cụ, hai chỗ nắm và đầu nòng như bậc 1 |
| `so-do.csv` | Vị trí khớp, chỗ nắm, đầu nòng, đáy vòi xả |

## Đơn vị, trục, cỡ

- 1 đơn vị trong file là 1 mét Unity, bằng 1 u. Hình 2D của cảnh là 108 px mỗi u.
- Theo chuẩn glTF: Y lên trên, model quay mặt về +Z, tay trái ở +X. Gốc ở giữa hai bàn chân. Trình nhập tự đổi sang hệ của Unity.
- Model cao hơn số trong thiết kế vì camera chúc 45 độ làm người trông ngắn đi. Việt nhân 1,105, Niamh nhân 1,170 trước khi tính chiều cao từng người. Tỉ lệ này nằm ở nút `goc`, đừng đặt lại về 1.
- Va chạm không lấy từ model. Mọi người chơi dùng bán kính 0,4 u.

Unity không tự đọc được `.glb`. Dự án cần thêm một gói đọc GLB, ví dụ glTFast của Unity (`com.unity.cloud.gltfast`), hoặc đổi sang FBX bằng Blender. Vật liệu trong file là loại Unlit của glTF (`KHR_materials_unlit`), chọn gói đọc được phần mở rộng này.

## Cây khớp

Model là khối cứng gắn vào khớp, **không có da**. Khớp xoay thì cả khối xoay theo, chỗ nối được che bằng cách cho hai khối lấn nhau.

`goc` > `xoay` > `nga` > `than` > `dau`, `lung`, `vaiP`, `vaiT`, `hongP`, `hongT`. Dưới vai là `khuyu`, dưới hông là `goi`. P là phải, T là trái. Niamh đồ trạm có thêm bốn khúc tóc `toc1` tới `toc4` dưới `dau`.

| Muốn làm | Xoay nút |
|---|---|
| Đổi hướng mặt | Nút cha của cả model. Trong clip, `xoay` đã dùng cho dập dềnh |
| Ngả người theo hướng bay | `nga`, trục ở nửa chiều cao |

## Gắn dụng cụ vào tay

1. Đặt dụng cụ làm con của nút `toolSocket` trong model đồ EVA, vị trí 0, xoay 0, tỉ lệ 1.
2. Chạy clip cầm đúng món đó: `Hold_TOL-603` là cầm nghỉ, `Use_TOL-603` là đang dùng.

Clip đặt cả dụng cụ lẫn hai tay, nên tay luôn nằm đúng chỗ nắm. Đừng gắn dụng cụ vào khớp khuỷu. Không cầm gì thì ẩn dụng cụ, vì các clip khác không đặt `toolSocket`.

Gốc của mỗi dụng cụ ở chỗ tay phải nắm, nòng về +Z. Trong file có sẵn nút `gripRight`, `gripLeft`, `muzzle`. Đĩa cưa của `TOL-606` là nút `quay`, tự xoay quanh trục X khi cắt.

## Clip

| Clip | Dài (giây) | Lặp | Ghi chú |
|---|---|---|---|
| `Float` | 6 | Có | Thả lơ lửng |
| `FloatGesture` | Việt 3,4, Niamh 2,4 | Không | Cử chỉ khi đứng yên 5 giây |
| `Fly` | 4 | Có | Bay 4,8 u mỗi giây |
| `Dash` | 1 | Có | Giữ dáng lao |
| `Brake`, `Tow`, `Interact` | 2, 3, 3 | Có | Hãm, kéo buồng, mở hòm |
| `Stunned`, `Suffocate` | 2, 3 | Có | Choáng, ngạt |
| `Hold_...`, `Use_...` | 2 hoặc 4 | Có | Bảy dụng cụ |
| `Stand` | Việt 6, Niamh 10 | Có | Đồ trạm |
| `Walk`, `Run`, `PortRun` | Một bước đôi | Có | 1,4, 2,3 và 4,75 u mỗi giây |
| `CarryStand`, `CarryWalk` | 4, một bước đôi | Có | Cầm hàng bằng hai tay ở cảng |

- Mọi clip chạy tại chỗ, code tự dời người. Bàn chân chỉ khớp sàn ở đúng tốc độ ghi trên. Đi nhanh hay chậm hơn thì đổi tốc độ phát theo cùng tỉ lệ.
- Cờ lặp và tốc độ nằm ở `extras` của từng clip. Trình nhập có thể bỏ qua, khi đó bật lặp bằng tay.
- Clip `Use_TOL-604` có rung nhanh của máy khoan. Lấy mẫu 30 khung mỗi giây nên rung thô hơn bản web, làm rung bằng code sẽ mịn hơn.

## GLB không mang theo được, phải làm lại

| Thứ | Bản web đang làm |
|---|---|
| Tô bóng | Hai mức, không bóng loáng. Đèn đứng yên theo màn hình, từ trên trái: hướng (-0,55, 0,3, 0,78) theo trục camera. Mặt khuất nhân màu (0,74, 0,71, 0,84). Vật liệu trong file để Unlit, chưa có phần này |
| Viền ngoài quanh người | Dày 2,2 px màn ở khung 1080, màu `#1F2238` |
| Viền mực từng bộ phận | Vẽ thêm lưới phồng theo pháp tuyến, chỉ hiện mặt sau, cùng màu viền ngoài. Dày khoảng 1,5 px của ảnh vẽ to gấp đôi |
| Kính mũ | Trong ở giữa, đục dần ra rìa, một vệt sáng cong đứng yên theo màn. Trong file chỉ là lớp mờ đều |
| Đèn đeo vai | Nhìn hướng nào cũng ra mặt đèn sáng có vành màu. Trong file là một màu |
| Lúc ngạt | Cả người pha 45% màu `#FFB0B0` |
| Chuyển dáng | Tính liên tục theo vận tốc: ngả theo gia tốc, đầu quay trước thân, tóc trễ theo người. Clip chỉ là vài trạng thái mẫu, dùng Blend Tree để nối |
| Giật súng, trúng đòn | Cộng thẳng lên dáng, không có clip. Công thức ở mục dưới |
| Ngắm | Trong clip người và nòng cùng nhìn về +Z. Xoay cả người theo hướng ngắm |

### Giật súng, trúng đòn

Góc tính bằng radian, cộng vào góc xoay quanh trục X của khớp, theo trục của file GLB. Số âm là đưa tay hoặc chân ra trước. Bản web cộng hai chuyển động này lên bất kỳ dáng nào đang chạy.

- **Giật súng:** `e` giảm đều từ 1 về 0 trong thời gian thân giật của từng súng. Thân ngả ra sau một góc `A * e`, với `A` là góc ngả của súng đó. `vaiP` trừ `1,2 * A * e`, `khuyuP` trừ `1,6 * A * e`.
- **Trúng đòn**, dài 0,25 giây: `e = sin(PI * (0,25 + 0,75 * t / 0,25))`. Hai `hong` trừ `1,1 * e`, hai `goi` cộng `0,7 * e`, hai `vai` trừ `0,6 * e`, `dau` cộng `0,35 * e`. Cả người dời `0,12 * e` u và ngả `0,35 * e` theo hướng bị đẩy.

Màu trên atlas được tính lại từ ba góc tranh của Art. Phần khuất mà tranh không vẽ thì màu bị kéo giãn, nhìn gần sẽ thấy, ở cỡ trong game thì không.
