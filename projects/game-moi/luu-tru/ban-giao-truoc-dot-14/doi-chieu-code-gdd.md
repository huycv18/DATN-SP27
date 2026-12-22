# Đối chiếu code The-Novent với GDD (GD-082)

> Viết trước đợt 14 (2026-12-23), còn dùng mã dụng cụ và luật cũ. Phải sửa theo GDD mới trước khi gửi cho Dev.

Người làm: gd-tech. Ngày: 2026-12-23. Code: `huyhao27/The-Novent` nhánh `dev`, commit `f4fe0bb` (2026-12-03), mọi dòng code dưới đây thuộc commit này. PR 27 đang mở chỉ sửa `.claude/`, không có code game. Đường dẫn code tính từ `Assets/_Project/`, GDD tính từ `projects/game-moi/gdd/he-thong/`.

Cách làm: đọc code, không build, không chạy test (máy không có Unity). Mọi hành vi lúc chạy là suy từ code.

Mức: `chặn` = làm tiếp trên nền này sẽ phải làm lại hoặc sai dữ liệu. `nên sửa` = lệch GDD nhưng sửa rời được. `chưa làm` = thuộc MVP, chưa có code.

## Kết luận

Nền kỹ thuật (module, mạng host, ngày, lưu, kho, bay bậc 0, định dạng mảnh map) khớp phần lớn số của GDD. Có 4 nhóm chặn: camera và điều khiển còn theo luật top-down cũ, ID dụng cụ và vật phẩm sai, chuyến thoát giữa chừng không bị tính, và `Docs/` của repo code vẫn là GDD v0.5 nên dev đang làm theo nguồn cũ. Ba scene chính còn trống, chưa có vòng chơi.

## Đã khớp

| Mục | Code |
|---|---|
| vmax 6, gia tốc 18, đảo chiều 1,5, trôi 12, hãm 36 | `Configs/Player/PlayerMovementConfig.asset`, Player.prefab dùng đúng asset này |
| Bán kính va chạm 0,4 u | `Prefabs/Player/Player.prefab:174` |
| Zmin: size 5 (cao khung 10), orthographic | `Configs/Camera/GameCameraConfig.asset:16` |
| Tối đa 2 chuyến, 5 pha, mở giao thương sớm, sang ngày chỉ khi ngủ | `Scripts/Gameplay/DayCycle/DayCycleModel.cs:14` |
| 3 điểm tự lưu, ghi file tạm rồi đè, giữ `.bak`, có số phiên bản | `Scripts/Core/Save/FileSaveStore.cs:46` |
| Host nắm quyền, tối đa 4 người, từ chối phòng đầy và lệch phiên bản | `Scripts/Net/NgoSessionLauncher.cs:317` |
| Túi 80 Khối, không lưới, đai 3 ô, Khối của RES-101 đến 106, SMP-101, CON-101 | `Configs/Inventory/InventoryConfig.asset` |
| Mảnh 40 x 24 u, cổng 8 u, 5 loại mảnh, số cổng mở tối thiểu | `Scripts/Gameplay/World/ChunkLayout.cs:14` |

## Bảng lệch

| # | Hệ thống | GDD nói gì | Code đang gì | Mức | Đề xuất |
|---|---|---|---|---|---|
| 1 | Camera | Rotation (45, 45, 0) (`ky-thuat.md:250`) | Chỉ pitch, yaw 0: `Scripts/Gameplay/Cameras/GameCameraMath.cs:11`, test khóa "lên màn là +Z" (`Tests/EditMode/Gameplay/Cameras/GameCameraMathTests.cs:31`) | chặn | Thêm yaw 45 vào config, sửa test |
| 2 | Hướng phím | W là (0,707, 0,707) trên XZ, bốn phím xoay 45 độ (`nguoi-choi.md:220`, `:231`) | Vector input đưa thẳng vào X, Z: `Scripts/Gameplay/Player/PlayerMotor.cs:101`, `Scripts/Net/Dev/DevNetAvatar.cs:39` | chặn | Xoay vector theo yaw camera ở một chỗ (module Input), chia tám hướng rồi mới xoay |
| 3 | ID dụng cụ | TOL-102 khai thác, TOL-211 Lao từ, TOL-201 Dùi xung, TOL-202 Súng lưới (`vat-pham.md:274-277`) | TOL-101 khai thác, TOL-102 Lao, TOL-103 Dùi, TOL-104 Lưới: `Scripts/Gameplay/Inventory/ToolCatalogTable.cs:60-63`, `InventoryConfig.asset:49-60`. TOL-102 mang hai nghĩa khác nhau | chặn | Đổi theo GDD ngay, trước khi có file save thật |
| 4 | ID, Khối vật phẩm | COM-101 là 1 Khối (`vat-pham.md:449`). Vật kể chuyện là STY-101 (`vat-pham.md:511`) | COM-101 là 2 Khối, có ID `CLU-101` không tồn tại: `InventoryConfig.asset:42-47` | nên sửa (ID là chặn nếu đã lưu) | COM-101 về 1, CLU-101 thành STY-101, kiểm lại tên hiển thị |
| 5 | Lưu chuyến dở | Ghi `soChuyenDaDi` ngay khi qua cửa khí, thoát giữa chuyến vẫn tính (`ky-thuat.md:125`) | Lưu giữa chuyến trừ lại 1 chuyến, chuyến bắt đầu không ghi file: `Scripts/Gameplay/DayCycle/DayCycleService.cs:91-105` | chặn | Ghi nhanh số chuyến lúc `TripStarted`. Comment trong code đang trích luật cũ |
| 6 | Nguồn GDD | Sheet GDD và `gdd/he-thong/` là nguồn chuẩn (`ky-thuat.md:38`) | `Docs/` chứa bản GDD v0.5 (docx, xlsx), README và comment code trích "GDD II.x", `Docs/data-schema.md` theo bản 2026-11-20 | chặn | Lead hoặc GDM báo dev bỏ `Docs/` cũ, gửi link Sheet và repo thiết kế |
| 7 | Làm mượt camera, khoảng cách | SmoothDamp 0,25 giây (`ky-thuat.md:292`), cách tâm 40 u (`ky-thuat.md:250`) | 0,12 giây, 30 u: `GameCameraConfig.asset:19-20` | nên sửa | Đổi 2 số trong asset |
| 8 | Camera co-op, kẹp biên trạm, giờ giao thương cố định | Luật 41 đến 43 (`ky-thuat.md:271-273`) | Chỉ bám một mục tiêu: `Scripts/Gameplay/Cameras/GameCamera.cs` | chưa làm | Làm sau mục 1, Zmax 9 |
| 9 | Lướt | Shift, 15 u/s trong 0,22 giây, 4 Oxy, hồi 1,2 giây (`nguoi-choi.md:61`) | Không có action, không có code (`Input/NoventInput.inputactions`, map Flight) | chưa làm | Thêm vào `PlayerMovementModel` |
| 10 | Bay: phần còn lại | Analog gamepad giữ độ lớn (`nguoi-choi.md:57`), mặt theo con trỏ (`:62`), tự gỡ kẹt, corner correction, trần lực ngoài 12 u/s (`:63-65`), phạt tải (`:82` và công thức mục 3) | Ép mọi input về 8 hướng (`PlayerMovementModel.cs:153`), mặt chỉ trái phải theo hướng bay (`:103`), các phần còn lại chưa có | nên sửa (8 hướng), chưa làm (còn lại) | Tắt `_snapToEightDirections` khi dùng gamepad |
| 11 | Oxy, Ngạt, kéo về | Một chỉ số 330 điểm, Ngạt 12 giây (`nguoi-choi.md:13`, `:102`) | Không có code Oxy, chỉ có cheat `ToggleInfiniteOxygen` chờ module | chưa làm | Đường găng của MVP, làm trước Sơ cứu |
| 12 | Sơ cứu, Chia Oxy, Trao đồ, ping, kéo vật | `nguoi-choi.md:105`, `:66`, `:168-169` | Không có. Input Flight có `Recall` (F), chưa có V, T, R, G, Q | chưa làm | Theo bảng phím `nguoi-choi.md:193-211` |
| 13 | Ghim món, vứt đồ, nhặt tự động 1,2 u | `nguoi-choi.md:148-151` | Có mô hình túi và chuyển kho, chưa có nhặt, ghim, vứt | chưa làm | Ghim phải có trước luật kéo về |
| 14 | Rời phiên, mất kết nối | Giữ chỗ 15 giây, vào lại theo slot, rời giữa chuyến giữ 1 món (`ky-thuat.md:107`, `:117-118`) | Rời là xóa túi ngay (`Scripts/Gameplay/Inventory/InventoryService.cs:286`), `PlayerId` là client id của NGO nên vào lại thành người mới | chưa làm | Đặt mã slot gắn tài khoản trước khi lưu dữ liệu theo người |
| 15 | Trường lưu | worldSeed, daySeed, slot người chơi, trang bị chung (`ky-thuat.md` mục 2.3b), seed chuyến `hash(worldSeed, ngay, soThuTu)` (`ky-thuat.md:124`) | Lưu ngày, kho, sức chứa túi, số ô đai, meta thế giới. Không lưu đai từng người, không có seed chuyến | chưa làm | Thêm section theo slot, seed chuyến dùng `SeededRandom` có sẵn |
| 16 | Cửa khí và chuyến | Cả nhóm xác nhận, 30 giây (`nguoi-choi.md:260`) | `TripStartedEvent`, `TripEndedEvent`, `TradeEndedEvent` chỉ do panel Dev phát (`Scripts/Gameplay/DayCycle/Dev/DevDayCyclePanel.cs:48-60`). Đổi cảnh chỉ host, không xác nhận (`Scripts/Gameplay/Flow/SceneFlow.cs:69`) | chưa làm | Nối cửa khí, DayCycle và SceneFlow |
| 17 | Đi bộ trong trạm | 5,5 u/s, 8 hướng (`nguoi-choi.md:256`) | Có action map Walk, chưa có motor, `Station.unity` chỉ có sàn | chưa làm | Dùng chung phép xoay mục 2 |
| 18 | Nhân vật qua mạng | Máy người chơi nắm vị trí, nội suy (`ky-thuat.md:84`) | Phiên mạng sinh `DevNetAvatar` (dịch transform, không quán tính), không phải `Player.prefab` (`Resources/NetConfig.asset`) | chưa làm | Gắn `PlayerMotor` cùng NetworkTransform vào prefab người chơi thật. MVP có co-op 2 người nên cần sớm |
| 19 | Sinh map, Recall Beacon | Lưới mảnh, thứ tự sinh, kho 16 mảnh (`map.md:88`, mục 2.9, 3.4) | Chỉ có định dạng mảnh, validate và 1 mảnh mẫu | chưa làm | Máy sinh map sau khi Lead duyệt 2 đến 3 mảnh greybox |
| 20 | Lớp sâu, bóng, che khuất, sắp xếp sprite | `ky-thuat.md:263`, `:266`, `:308`, ô lớp đi kèm mảnh (`map.md:266-267`) | Không có. `TransparencySortMode` mặc định, submodule art mới có README | chưa làm | Chốt chỗ đặt ô lớp trong prefab mảnh trước khi dựng 16 mảnh |
| 21 | Đường dữ liệu | Số đi từ GDD qua JSON sang ScriptableObject (`ky-thuat.md:38`) | Gõ tay trong `InventoryConfig.asset` và bảng mặc định C#, chưa có `Data/Json/` hay importer | chưa làm | Xem GD-065. Lệch mục 3, 4 là hậu quả của gõ tay |

Chưa đối chiếu (GDD MVP có, code chưa có module nào): combat và Driftlife, khai thác, chế, giờ giao thương, khoang trạm, truyện, UI chơi, tutorial, âm thanh, Event Tracking.

## 5 việc dev nên làm trước

| # | Việc | Mục |
|---|---|---|
| 1 | Bỏ `Docs/` v0.5, trỏ sang Sheet và `gdd/he-thong/` | 6 |
| 2 | Yaw 45 cho camera và xoay hướng phím trong cùng một PR, kèm sửa test | 1, 2, 7 |
| 3 | Sửa ID dụng cụ và vật phẩm trước khi có save thật | 3, 4 |
| 4 | Ghi số chuyến lúc ra chuyến, rồi nối cửa khí với DayCycle và SceneFlow | 5, 16 |
| 5 | Người chơi thật chạy qua mạng (2 người) cộng Oxy bậc 0 và Ngạt | 18, 11 |

## GD-066: ảnh build đã chụp được chưa

Chưa. Không scene nào đúng camera hiện hành và chưa có art.

| Scene | Có gì | Dùng cho ảnh |
|---|---|---|
| `Scenes/Dev/Player_Test.unity` | Player.prefab đúng số GDD, tường thử, camera Dev (không phải GameCamera) | Được cho thao tác bay, trôi, hãm, sau khi sửa mục 1 và 2 |
| `Scenes/Dev/Camera_Test.unity` | GameCamera, cột mốc | Chỉ để kiểm camera |
| `Scenes/Temp/Player_SpaceDemo.unity` | Trạm vỡ, sao, model 3D tạm, số bay "space feel" không theo GDD | Không dùng |
| `Scenes/Station.unity`, `Expedition.unity`, `MainMenu.unity` | Chỉ sàn, camera, đèn | Không dùng |

## GDD cần GDM gỡ

| Vấn đề | Đề xuất |
|---|---|
| Camera bám ghi hai kiểu: `nguoi-choi.md:297` nhìn trước 1,5 u, trễ 0,15 giây, còn `ky-thuat.md` mục 2.6 làm mượt 0,25 giây và vùng chết 1 u, không nhìn trước | Giữ `ky-thuat.md` làm nơi duy nhất cho số camera, gd-character bỏ dòng ở `nguoi-choi.md`. Thử nhìn trước khi có build |
| `Docs/chunk-guide.md` (repo code) ghi "+Z là lên màn hình" | Sửa cùng PR camera |
