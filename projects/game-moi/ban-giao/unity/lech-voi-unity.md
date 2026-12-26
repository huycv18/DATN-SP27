# Code Unity đang lệch gì với luật hiện nay (GD-141)

> Đã rút khỏi gói bàn giao ngày 2026-12-26: Lead bàn giao sang một dự án Unity khác. Giữ để tra, không cập nhật nữa.

Người giữ: Tech Lead. Ngày 2026-12-26. Code: `huyhao27/The-Novent`, nhánh `dev`, commit `7fff2e2` (2026-12-25). Thay cho `ban-giao/doi-chieu-code-gdd.md` (viết theo `f4fe0bb`, 2026-12-03).

Cách làm: đọc code và file cấu hình, **không build, không chạy**. Hành vi lúc chạy là suy từ code. Đường dẫn code tính từ `Assets/_Project/Scripts/`, GDD tính từ `gdd/he-thong/`.

**Kết luận:** khung dùng tiếp được: module, sự kiện, yêu cầu tới host, lưu file, phiên mạng, mô hình bay. Mọi lệch của lần đối chiếu trước vẫn còn, và thêm bốn chỗ mới (mục 7, 8, 13, 15). Sáu chỗ phải sửa trước khi viết hệ thống mới, vì làm sau là phá bản lưu hoặc phải viết lại.

## Dùng tiếp, không phải sửa

| Phần | Vì sao |
|---|---|
| `Core/Modules`, `Core/Events/EventBus.cs`, `Core/Pooling` | Tách hệ thống rõ. `EventBus` phát từ bản chụp danh sách, một hàm nghe hỏng không chặn hàm sau |
| `Core/Requests/RequestChannel.cs` | Đúng hướng "gửi yêu cầu, host quyết". Còn thiếu mã giao dịch và đường gửi thật, mục 6 và 7 |
| `Core/Save` | Mỗi hệ thống một phần có khóa riêng, ghi file tạm rồi thay, giữ `.bak`, có số phiên bản và chỗ chuyển đổi |
| `Net/NgoSessionLauncher.cs` | Relay, từ chối phòng đầy và lệch phiên bản |
| `Gameplay/Player/PlayerMovementModel.cs` | Gia tốc 18, đảo chiều 1,5 lần, giảm tốc 12, phanh 36: đúng số bản web. Riêng tốc độ đang là 6, phải đổi thành 4,8 (Lead giảm 20% ngày 2026-12-25), cấp 1 là 5,2 |

## Phải sửa trước khi viết hệ thống mới

| # | Chỗ | Code đang làm | GDD và bản web hiện nay | Sửa thế nào | Phá lưu | Phá giao thức mạng |
|---|---|---|---|---|---|---|
| 1 | Nguồn GDD | `Docs/` là bản tháng 11, comment trong code trích "GDD II.x" và "GDD v0.5" | `01_ThietKe/` của gói này và Sheet 25 tab | Đổi README trỏ sang nguồn mới, ghi rõ file cũ là lưu trữ | Không | Không |
| 2 | Camera | `GameCameraMath.Rotation` chỉ có pitch, yaw 0. Cấu hình: pitch 45, khung cao 10 u, mượt 0,12, cách 30 | Rotation (45, 45, 0), khung cao **11,4 u** (size 5,7, LOCKED 2026-12-25), mượt 0,25 giây, vùng chết 1 u, cách 40 (`ky-thuat.md` 2.6) | Thêm yaw 45 vào cấu hình, đổi `_viewHeight` thành 11,4, sửa test đang khóa hướng +Z | Không | Không |
| 3 | Hướng phím | `PlayerMotor` đưa input thẳng vào X, Z. Ép 8 hướng (`_snapToEightDirections: 1`) | W là lên theo màn hình: (0,707, 0,707) trên XZ. Tay cầm giữ độ lớn cần | Xoay input theo yaw camera ở **một chỗ**, làm cùng PR với mục 2. Tắt ép 8 hướng cho tay cầm | Không | Không |
| 4 | Vòng ngày | `DayPhase`: Preparation, Trip1, Trip2, Trade, EndOfDay. Đếm tối đa 2 chuyến, bán được ngay từ đầu ngày | Ba pha Sáng, Chiều, Tối rồi Ngủ. Sáng và Chiều mỗi pha một chuyến. Tối chọn bán, đi đêm hoặc bỏ qua. Sáng không bỏ qua được. Đi đêm mở sau mốc C1.8 | Viết lại `DayCycleModel` theo pha, giữ `DayCycleService` và cách đồng bộ. Phép kiểm chép từ `test/tram.test.mjs` | **Có.** `phase` lưu bằng số nguyên | **Có.** `DayStateData` gửi `Phase` và `TripsTaken` |
| 5 | Thoát giữa chuyến | `HandleWorldSaving` lùi về trước chuyến: thoát game rồi vào lại là đi lại được pha đó | Pha tính là đã dùng ngay lúc xuất phát. Mở lại thì mất đồ chuyến dở, đi tiếp pha sau (`ky-thuat.md` luật 18c) | Làm cùng mục 4. Bản web làm đúng luật này ở `game/index.mjs`, hàm `xuatPhat` và `choiTiep` | Có, cùng mục 4 | Không |
| 6 | Vật phẩm, túi, dụng cụ | Túi và kho đếm bằng Khối kiểu int, túi 80. Dụng cụ TOL-101 tới 104 (Mining Tool, Harpoon, Stun Baton, Net Gun). Thắt lưng 3 ô. Có `SMP-101`, `CLU-101` | Giới hạn bằng kg có số lẻ, 30 kg lúc đầu. Dụng cụ TOL-601 tới 606, thêm TOL-401. 4 ô, ô 1 luôn là Plasma Tether. Driftlife sống lưu từng con: loài, sao, khối lượng | Lưu khối lượng bằng **gram kiểu int**. Thay cả danh sách dụng cụ. Thêm loại vật có dữ liệu riêng từng cá thể (`SpecimenInstance`). ID lấy từ `03_DuLieu` | **Có** | Có, các yêu cầu chuyển đồ |

Mục 4, 5, 6 cùng phá bản lưu: gom vào một lần tăng `SaveService.CurrentVersion` lên 2. Chưa có người chơi thật giữ bản lưu cũ thì nên từ chối bản 1 kèm lời báo rõ, thay vì viết bộ chuyển đổi (PROPOSED, Dev quyết).

## Phải có trước khi làm co-op

| # | Chỗ | Code đang làm | Cần có |
|---|---|---|---|
| 7 | Máy khách gửi yêu cầu | `Net/PendingRequestForwarder.cs` **bỏ mọi yêu cầu của máy khách** và ghi cảnh báo (việc 1B-03 của nhóm). Vì vậy hiện nay máy khách không đổi được trạng thái chung nào | Đường gửi thật từ máy khách tới host. Nên làm trước mọi hệ thống có tài sản chung |
| 8 | Mã giao dịch | `RequestChannel` không kèm mã | Mỗi yêu cầu đổi tài sản có mã riêng. Mạng gửi lại cùng mã thì host trả kết quả cũ, không làm lần hai (`ky-thuat.md` luật 11). Làm cùng mục 7 |
| 9 | Danh tính người chơi | `PlayerId` là client id của phiên. Rời là đổi id | Slot 1 tới 4 gắn ID nền tảng, giữ chỗ 15 giây khi rớt mạng (`ky-thuat.md` luật 12 tới 16). Cần trước khi lưu dữ liệu theo người |
| 10 | Người chơi qua mạng | Chỉ có `DevNetAvatar` để thử, gán thẳng vị trí | `Player.prefab` chạy `PlayerMotor` trên máy chủ sở hữu, máy khác nội suy |
| 11 | Xuất phát cả nhóm | Host đổi cảnh, chưa có Ready | Mọi người Ready, host khóa seed, số người và phiên bản số. Các máy dựng map rồi so mã hash, khớp mới ghi pha và đi |

## Lệch nhưng sửa rời được

| # | Chỗ | Code đang làm | Hiện nay | Ghi chú |
|---|---|---|---|---|
| 12 | Cảnh | `GameScene` có MainMenu, Station, Expedition | Thêm Cinder (map nhánh, vào bằng cổng giữa chuyến) và giờ giao thương ở phòng Cảng | Cinder nằm **trong** một chuyến: Oxy và túi giữ nguyên khi qua cổng, không kết chuyến. Enum ghi "append only", thêm vào cuối |
| 13 | Số ngẫu nhiên | `SeededRandom` dùng `System.Random` | Bản web dùng mulberry32 và tách luồng bằng FNV-1a trên chuỗi `seed:tên` (`core/rng.mjs`, 33 dòng) | Hai bên cùng seed ra kết quả khác nhau. Muốn dùng lại map mẫu và phép kiểm có sẵn của web thì chép đúng thuật toán đó. `System.Random` cũng không được cam kết giữ nguyên dãy số giữa các bản .NET, nên không hợp để mọi máy tự dựng cùng một map |
| 14 | Mảnh map | `ChunkLayout`: mảnh 40 x 24 u, cổng 8 u, mỗi loại có số cổng tối thiểu | Cỡ mảnh vẫn 40 x 24. Mảnh **đặt nghiêng 8 tới 24 độ**, hai mảnh kề không nối bằng cổng, ranh giới không được lộ. Viền map cố định, tám vùng, bốn hẻm (`map.md` 3.3) | Bộ ghép không xét cổng nữa. Phần kiểm số cổng tối thiểu nên hạ thành nhắc nhở |
| 15 | Dữ liệu | `Docs/data-schema.md` có 6 bảng riêng (items, recipes, driftlife, upgrades, bays, ships), còn Net, Tranq, CargoSize. Chưa có bộ nhập | Bảng và trường theo Master Config, đang có trong `03_DuLieu` | Bỏ schema riêng, viết bộ nhập đọc thẳng JSON của gói. Hai schema song song là phải viết hai lần |
| 16 | Marker | `SpawnSlotKind`: Resource, Driftlife, Hazard, Beacon, BranchEntrance, RareResource | SP-R, SP-D, SP-H, SP-B, SP-P, SP-O, SP-E (`map.md` 3.3) | Đối chiếu tên rồi thêm vào cuối enum |
| 17 | Input | `InputCommand`: Brake, Interact, Attack, Recall, Pause, Submit, Cancel | Thêm Dash, Chia Oxy, bình Oxy, đổi ô 1 tới 4, Cargo, World Map, Ping, từ chối dịch vụ, và bind tay cầm | Bảng phím ở `nguoi-choi.md` 2.7 |
| 18 | Thắt lưng theo người | Mở lại thế giới thì dụng cụ về bộ ban đầu | Loadout và dụng cụ sở hữu lưu theo người | Chờ mục 9 |

## Chưa có module

Oxy và Ngạt, combat, Driftlife, khai thác, chế đồ, sửa khoang, Shop, nâng cấp, giờ giao thương, hazard, Cinder, Scrapmaw, truyện và thoại, chỉ dẫn, âm thanh, nhạc, vẽ hệ lớp sâu, ánh sáng đêm, Event Tracking. Cách làm từng phần ở `ban-do-chuyen-doi.md`, thứ tự ở `thu-tu-lam.md`.

## Chưa rõ, nên hỏi

| Câu hỏi | Hỏi ai |
|---|---|
| Nhóm Unity còn nhánh nào chưa gộp vào `dev` không | Chủ repo The-Novent |
| Việc 1B-03 (gửi yêu cầu từ máy khách) đã có ai làm chưa | Chủ repo The-Novent |
| Có bản lưu cũ nào cần giữ khi lên phiên bản 2 không | Chủ repo The-Novent |
