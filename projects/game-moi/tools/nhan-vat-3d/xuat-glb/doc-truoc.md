# Nhân vật 3D và dụng cụ cầm tay

Đây là đúng model và chuyển động của bản game mẫu chạy trên trình duyệt, dưới đây gọi là bản web, xuất ngày 2026-12-29 từ bản 134. Dùng được cho dự án Unity bất kỳ, không cần mã hay file nào khác của bản web. Ảnh soi: `so-voi-game.png`, `dang.png`, `dung-cu.png`.

Bản này thay bản ngày 2026-12-26: người có **xương và da bám**, đủ bốn người, thêm nhiều clip. Tên khớp đổi hết, mã nào đã viết theo tên cũ thì phải sửa.

Trong `so-voi-game.png`, cặp ảnh thứ hai và thứ ba của mỗi file khác dáng hình trong game, vì hai bên chụp ở hai nhịp trôi khác nhau. Dùng hai cặp đó để so màu và mặt khuất.

**Chưa mở thử trong Unity.** File được kiểm bằng trình đọc riêng: mọi xương ở mọi clip và vị trí da đều khớp với bản web. Việc đầu tiên nên làm: nhập riêng `viet-ngoai.glb`, đặt cạnh `so-voi-game.png` để so cỡ, hướng mặt và màu, rồi chạy clip `Float` và `Fly`. Đúng rồi mới nhập các file còn lại.

## Có gì

| File | Là gì |
|---|---|
| `viet-ngoai.glb`, `niamh-ngoai.glb`, `jonas-ngoai.glb`, `mei-ngoai.glb` | Đồ EVA, 35 clip |
| `viet-tram.glb`, `niamh-tram.glb`, `jonas-tram.glb`, `mei-tram.glb` | Đồ mặc trong trạm, 16 clip |
| `TOL-401.glb`, `TOL-601.glb` tới `TOL-606.glb` | Bảy dụng cụ, bậc 1 |
| `TOL-601_b2.glb` tới `TOL-606_b2.glb` | Bậc 2 của sáu dụng cụ, hai chỗ nắm và đầu nòng như bậc 1 |
| `so-do.csv` | Vị trí xương, chỗ nắm, đầu nòng, đáy vòi xả |

## Đơn vị, trục, cỡ

- 1 đơn vị trong file là 1 mét Unity, bằng 1 u. Hình 2D của cảnh là 108 px mỗi u.
- Theo chuẩn glTF: Y lên trên, model quay mặt về +Z, tay trái ở +X. Gốc ở giữa hai bàn chân. Trình nhập tự đổi sang hệ của Unity.
- Model cao hơn số trong thiết kế vì camera chúc 45 độ làm người trông ngắn đi. Việt nhân 1,105, Niamh nhân 1,170 trước khi tính chiều cao từng người. Số của Jonas và Mei ở dòng `ti_le_model` trong `so-do.csv`. Tỉ lệ này nằm ở nút `nguoi`, đừng đặt lại về 1.
- Va chạm không lấy từ model. Mọi người chơi dùng bán kính 0,4 u.

Unity không tự đọc được `.glb`. Dự án cần thêm một gói đọc GLB, ví dụ glTFast của Unity (`com.unity.cloud.gltfast`), hoặc đổi sang FBX bằng Blender. Vật liệu trong file là loại Unlit của glTF (`KHR_materials_unlit`), chọn gói đọc được phần mở rộng này.

## Cây xương

Mỗi file có một lưới `Body` bám xương, tối đa 4 xương mỗi đỉnh. Kính mũ, lòng mũ, đèn là lưới cứng riêng, gắn vào xương `dau` hay xương nó nằm trên.

`nguoi` > `goc` > `hong` > `song1` > `song2` > `song3` > `co` > `dau`. P là phải, T là trái.

| Nhánh | Xương |
|---|---|
| Tay, từ `song3` | `baVai` > `canhTay` > `cangTay` > `banTay` > `ngon`, `ngonCai` |
| Chân, từ `hong` | `dui` > `ongChan` > `banChan` > `muiChan` |
| Khớp phụ | `khuyuPhu`, `goiPhu`: xoay nửa góc khuỷu, gối và phồng nhẹ, giữ bề dày chỗ gập. Clip đã có sẵn. Xoay khuỷu bằng code thì phải đặt cả khớp phụ |
| Đồ lưng | `lung` dưới `song3` |
| Riêng từng người | Việt: `vatP`, `vatT`, `denNguc`, `tuiHong`. Niamh: `hopHong`, `tuiHong`, tóc `toc1` tới `toc4`. Jonas: `bung`. Mei: bốn xương váy `vayTruoc`, `vaySau`, `vayP`, `vayT`, và `duoiToc` |

Bộ xương không theo chuẩn Humanoid của Unity vì có khớp phụ và tỉ lệ người lạ. Nhập kiểu Generic, gốc là `goc`.

| Muốn làm | Xoay nút |
|---|---|
| Đổi hướng mặt | Nút cha của cả model. Trong clip, `hong` đã dùng cho dập dềnh và ngả người |

## Gắn dụng cụ vào tay

1. Đặt dụng cụ làm con của nút `toolSocket` trong model đồ EVA, vị trí 0, xoay 0, tỉ lệ 1.
2. Chạy clip cầm đúng món đó: `Hold_TOL-603` là cầm nghỉ, `Use_TOL-603` là đang dùng.

Clip đặt cả dụng cụ lẫn hai tay, nên tay luôn nằm đúng chỗ nắm. Đừng gắn dụng cụ vào khớp khuỷu. Không cầm gì thì ẩn dụng cụ, vì các clip khác không đặt `toolSocket`.

Gốc của mỗi dụng cụ ở chỗ tay phải nắm, nòng về +Z. Trong file có sẵn nút `gripRight`, `gripLeft`, `muzzle`. Đĩa cưa của `TOL-606` là nút `quay`, tự xoay quanh trục X khi cắt.

## Clip

| Clip | Dài (giây) | Lặp | Ghi chú |
|---|---|---|---|
| `Float`, `Fly`, `Dash`, `Brake` | 6, 4, 1, 2 | Có | Thả trôi, bay 4,8 u mỗi giây, lao, hãm |
| `FloatGesture`, `StandGesture` | Theo người | Không | Cử chỉ khi đứng yên 5 giây, mỗi người một kiểu |
| `Tow`, `Interact`, `Recall`, `Suffocate` | 2,4, 2,4, 2, 3 | Có | Kéo buồng, mở hòm, gọi về, ngạt |
| `DrinkOxygen`, `Grab`, `Hit`, `WallBump`, `Airlock` | 2, 0,7, 1, 0,8, 1,4 | Không | Uống Oxy, nhặt đồ trôi, trúng đòn từ sau tới, va vách, qua cửa khí |
| `Hold_...`, `Use_...` | 4, 3 hoặc 4 | Có | Bảy dụng cụ, cầm nghỉ và đang dùng |
| `Release_TOL-604` tới `606` | 0,9 | Không | Nhả nút khoan hay cắt: chúi tới rồi về |
| `Fire_TOL-601` tới `603`, `DryFire` | 1, 0,6 | Không | Bắn một phát, hết đạn (cầm `TOL-603`) |
| `Stand` | 6 | Có | Đồ trạm |
| `Walk`, `Run`, `PortRun` | Một bước đôi | Có | 1,4, 2,3 và 4,75 u mỗi giây |
| `CarryStand`, `CarryWalk` | 4, một bước đôi | Có | Ôm thùng hàng ở cảng |
| `PressPanel`, `PickUp`, `GiveCargo` | 0,9, 0,8, 0,8 | Không | Bấm máy, nhặt thùng, giao thùng |
| `Repair`, `PullLever`, `Talk`, `LieInPod` | 2,4, 2,7, 3, 2 | Có | Sửa, kéo cần, nói chuyện, nằm trong buồng |
| `WakeUp`, `SuitUp` | Theo clip | Không | Tỉnh dậy, mặc bộ đồ |

- Mọi clip chạy tại chỗ, code tự dời người. Bàn chân chỉ khớp sàn ở đúng tốc độ ghi trên. Đi nhanh hay chậm hơn thì đổi tốc độ phát theo cùng tỉ lệ.
- Cờ lặp và tốc độ nằm ở `extras` của từng clip. Trình nhập có thể bỏ qua, khi đó bật lặp bằng tay.
- Clip `Use_TOL-604` và `Use_TOL-606` có rung nhanh. Lấy mẫu 30 khung mỗi giây nên rung thô hơn bản web, làm rung bằng code sẽ mịn hơn.
- Lúc khoan và cắt, đầu mũi đứng yên trên điểm đang làm, thân chạy quanh nó. Khi trộn clip này với clip khác thì đầu mũi sẽ trượt.

## GLB không mang theo được, phải làm lại

| Thứ | Bản web đang làm |
|---|---|
| Tô bóng | Hai mức, không bóng loáng. Đèn đứng yên theo màn hình, từ trên trái: hướng (-0,55, 0,3, 0,78) theo trục camera. Mặt khuất nhân màu (0,74, 0,71, 0,84). Vật liệu trong file để Unlit, chưa có phần này |
| Viền ngoài quanh người | Dày 2,2 px màn ở khung 1080, màu `#1F2238` |
| Viền mực từng bộ phận | Vẽ thêm lưới phồng theo pháp tuyến, chỉ hiện mặt sau, cùng màu viền ngoài. Dày khoảng 1,5 px của ảnh vẽ to gấp đôi |
| Kính mũ | Trong ở giữa, đục dần ra rìa, một vệt sáng cong đứng yên theo màn. Trong file chỉ là lớp mờ đều |
| Đèn đeo vai | Nhìn hướng nào cũng ra mặt đèn sáng có vành màu. Trong file là một màu |
| Lúc ngạt | Cả người pha 45% màu `#FFB0B0` |
| Chuyển dáng | Tính liên tục bằng lò xo theo vận tốc: thân ngả rồi vượt nhẹ, chân văng theo đà, tóc, váy, bụng, túi trễ theo người. Clip chỉ là vài trạng thái mẫu, dùng Blend Tree để nối |
| Bàn chân ghim sàn | Trong trạm, bàn chân trụ đứng yên trên sàn kể cả khi đổi hướng. Clip chỉ đúng khi đi thẳng đúng tốc độ, Unity cần thêm IK chân |
| Giật súng, trúng đòn khi đang bay | Bản web đẩy thẳng vào lò xo nên cộng lên mọi dáng. Clip `Fire_...` và `Hit` làm từ lúc đứng yên |
| Ngắm | Trong clip người và nòng cùng nhìn về +Z. Xoay cả người theo hướng ngắm |

Màu trên atlas được tính lại từ ba góc tranh của Art. Phần khuất mà tranh không vẽ thì màu bị kéo giãn, nhìn gần sẽ thấy, ở cỡ trong game thì không.
