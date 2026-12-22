# Đối chiếu code The-Novent với GDD đợt 14 (GD-082, bản 2)

Người giữ: Tech Lead. Ngày: 2026-12-23. Code: `huyhao27/The-Novent` nhánh `dev`, commit `f4fe0bb` (2026-12-03). Đường dẫn code tính từ `Assets/_Project/Scripts/` nếu không ghi khác, GDD tính từ `gdd/he-thong/`.

Cách làm: đọc code, không build, không chạy test. Hành vi lúc chạy là suy từ code. Bản 1 của gd-tech viết theo luật trước 22/12, lưu ở `luu-tru/ban-giao-truoc-dot-14/`.

Mức: `chặn` = làm tiếp trên nền này sẽ phải làm lại hoặc sai dữ liệu lưu. `nên sửa` = lệch nhưng sửa rời được. `chưa làm` = thuộc MVP, chưa có code.

## Kết luận

Nền dùng tiếp được: module, phiên mạng, lưu file, mô hình bay, cỡ chunk. Có 6 chỗ chặn: nguồn GDD cũ, camera và phím, vòng ngày, túi và vật phẩm, dụng cụ, schema dữ liệu. Ba chỗ cuối và vòng ngày nặng hơn bản 1 vì luật 22/12 thay cả mô hình, không chỉ đổi số.

## Đã khớp

| Mục | Code |
|---|---|
| Tốc độ 6, gia tốc 18, đảo chiều 1,5, giảm tốc 12, phanh 36 | `PlayerMovementConfig.asset` |
| Khung cao 10 u (Zmin 5), orthographic | `GameCameraConfig.asset` |
| Host nắm quyền, tối đa 4 người, từ chối phòng đầy và lệch phiên bản | `Net/NgoSessionLauncher.cs` (theo bản 1) |
| Ghi file tạm rồi đè, giữ `.bak`, có số phiên bản | `Core/Save/FileSaveStore.cs` (theo bản 1) |
| Chunk 40 x 24 u, cổng 8 u, 5 loại chunk | `Gameplay/World/ChunkLayout.cs`, `ChunkKind.cs` |

## Bảng lệch

| # | Hệ thống | GDD hiện hành | Code đang có | Mức | Đề xuất |
|---|---|---|---|---|---|
| 1 | Nguồn GDD | Sheet GDD và `gdd/he-thong/` | `Docs/` là GDD v0.5, README trỏ vào đó, comment code trích "GDD II.x" | chặn | Đổi README, ghi rõ file cũ |
| 2 | Camera | Rotation (45, 45, 0), cách 40 u, làm mượt 0,25 giây (`ky-thuat.md` 2.6) | Yaw 0 trong `Gameplay/Cameras/GameCameraMath.cs`, cách 30 u, mượt 0,12 giây | chặn | Thêm yaw vào config, sửa test đang khóa hướng +Z |
| 3 | Hướng phím | W ra (0,707, 0,707) trên XZ (`nguoi-choi.md` 2.7b) | `Gameplay/Player/PlayerMotor.cs` đưa input thẳng vào X, Z | chặn | Xoay ở một chỗ, cùng PR với mục 2. Trạm dùng chung |
| 4 | Vòng ngày | Ba pha Sáng, Chiều, Tối, mỗi pha tối đa một chuyến. Tối chọn bán, đi đêm hoặc bỏ qua. Sáng không bỏ qua được (R02-DAY, P-GDM-11) | `DayPhase` là Preparation, Trip1, Trip2, Trade, EndOfDay. `DayCycleModel` đếm tối đa 2 chuyến, bán được từ đầu ngày | chặn | Viết lại model và enum theo pha, giữ khung module |
| 5 | Lưu chuyến dở | Ghi pha đã dùng ngay lúc xuất phát, thoát giữa chuyến vẫn mất pha (`ky-thuat.md` luật 18c) | `DayCycleService.HandleWorldSaving` lùi về trước chuyến | chặn | Làm cùng mục 4 |
| 6 | Cargo | Giới hạn bằng kg có số lẻ, 30 kg đầu, không phạt tải (`nguoi-choi.md` 2.4) | `_volume` và `_defaultBagCapacity` kiểu int, đơn vị Khối, túi 80 | chặn | Lưu bằng gram kiểu int: 0,5 kg là 500. Khớp SpecimenInstance ở `ky-thuat.md` 2.3b |
| 7 | Dụng cụ | Có từ đầu: TOL-601 Plasma Tether, TOL-604 Mining Drill. MVP thêm TOL-602, 603, 605, 606 (`vat-pham.md`) | TOL-101 Mining Tool, 102 Harpoon, 103 Stun Baton, 104 Net Gun | chặn | Thay cả danh sách. Harpoon, Stun Baton, Net Gun không còn trong luật |
| 8 | Toolbelt | 4 ô, ô 1 bắt buộc là Plasma Tether (D-EXP-40) | 3 ô, không có ô bắt buộc | nên sửa | Cùng PR với mục 7 |
| 9 | Vật phẩm khác | STY-101 Nhật ký trạm. Mẫu chết là SMP-111 đến 114, kg theo từng cá thể | `CLU-101`, `SMP-101` không còn trong GDD. Một item chỉ có một mức nặng | chặn nếu đã có save | Đổi ID, thêm vật có trọng lượng riêng từng cá thể |
| 10 | Schema | Bảng và trường theo Master Config (`master-config.md`, `config/TableRegistry.csv`) | `Docs/data-schema.md` định nghĩa 7 file riêng theo GDD 2026-11-20, còn Net, Tranq, HAR, CargoSize. Chưa có importer | chặn | Bỏ schema riêng, xem mục Hướng kỹ thuật |
| 11 | Marker trong chunk | SP-R, SP-D, SP-H, SP-B, thêm SP-P, SP-O, SP-E (`map.md` 3.3) | `SpawnSlotKind` có tài nguyên, Driftlife, hazard, Beacon, lối nhánh, hàng hiếm | nên sửa | Đối chiếu tên rồi bổ sung trước khi dựng chunk hàng loạt |
| 12 | Bay | Analog giữ độ lớn, ngắm theo con trỏ, Dash 15 u/s trong 0,22 giây tốn 4 Oxy | Ép 8 hướng, chưa có Dash, chưa có ngắm | chưa làm | Tắt ép 8 hướng cho tay cầm |
| 13 | Oxy và cứu người | 330 điểm. Một mình hết Oxy là thất bại. Co-op có 12 giây Ngạt, cứu bằng Chia Oxy liên tục | Chưa có, chỉ có cheat chờ sẵn | chưa làm | Không làm Sơ cứu, luật đó đã bỏ |
| 14 | Input | Shift Dash, V Chia Oxy, G bình Oxy, Tab Cargo, M bản đồ, T Ping, 1 đến 4 đổi ô, cả tay cầm | Có di chuyển, phanh, E, chuột trái, F, Esc. Chưa có bind tay cầm nào | chưa làm | Theo bảng `nguoi-choi.md` 2.7 |
| 15 | Người chơi qua mạng | Máy người chơi nắm vị trí, máy khác nội suy | Phiên mạng sinh `DevNetAvatar`, không phải `Player.prefab` (theo bản 1) | chưa làm | Cần sớm vì MVP có co-op 2 người |
| 16 | Vào lại, giữ chỗ | Slot 1 đến 4 gắn ID nền tảng, giữ chỗ 15 giây | `PlayerId` là client id, rời là xóa túi (theo bản 1) | chưa làm | Có slot trước khi lưu dữ liệu theo người |
| 17 | Xuất phát | Mọi người Ready, các máy khớp hash map rồi mới ghi pha và đi | Sự kiện chuyến do panel Dev phát (theo bản 1) | chưa làm | Nối sau mục 4 |
| 18 | Sinh map, lớp sâu | `ky-thuat.md` 2.8, 2.9 | Mới có định dạng chunk | chưa làm | Sau greybox |
| 19 | Giao dịch | Mỗi yêu cầu đổi tài sản có mã riêng, gửi lại cùng mã thì host không làm lần hai (`ky-thuat.md` luật 11, V-041) | `Core/Requests/RequestChannel.cs` gửi yêu cầu không kèm mã | chưa làm | Thêm mã vào kênh chung trước khi viết chế, nâng cấp, giao hàng |

Chưa có module nào: combat, bắt Driftlife, khai thác, chế, Giờ giao thương, khoang trạm, truyện, tutorial, âm thanh, Event Tracking.

## Hướng kỹ thuật của Tech Lead (PROPOSED)

| Việc | Hướng | Vì sao |
|---|---|---|
| Schema | Master Config là schema duy nhất. `Docs/data-schema.md` thành bảng ánh xạ hoặc bỏ | Hai schema song song thì importer phải viết hai lần |
| Importer bản đầu | Chỉ nhập 16 bảng ở `config/chuong-1/`, chưa làm đủ 129 bảng | Đủ số cho chương 1, thử được đường dữ liệu sớm |
| Trọng lượng | Số nguyên gram trong code và save, kg chỉ để hiện | Không lệch do cộng số lẻ giữa các máy |
| Thư viện mạng | Giữ Netcode for GameObjects 2.14 và Relay | Repo đã cài và đã có phiên chạy bằng nó. `ky-thuat.md` 6.3 vẫn ghi TBD, sẽ sửa |

## Thứ tự làm

| # | Việc | Mục | Chờ gì |
|---|---|---|---|
| 1 | Đổi nguồn GDD trong README và `Docs/` | 1 | Không |
| 2 | Camera và hướng phím, một PR | 2, 3 | Không |
| 3 | Vòng ngày theo pha và ghi pha lúc xuất phát, một PR | 4, 5 | Không |
| 4 | Kg, dụng cụ, Toolbelt, ID vật phẩm | 6 đến 9 | Không |
| 5 | Chốt schema rồi viết importer 16 bảng | 10 | Dev đồng ý hướng schema |
| 6 | Người chơi thật qua mạng cho 2 người, rồi Oxy và Ngạt | 13, 15, 16 | Việc 2 |
