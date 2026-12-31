# U-005: soát mục Còn lại trong plan của Hào

Ngày 2026-12-31, Tech Lead. Nguồn: `F:/The-Novent/.claude/memory/plans/2026-12-25-graybox-chapter1.md`, mục Còn lại. Đọc mã ở `e723968`, chưa chạy thử hai máy.

| Dòng của Hào | Thấy trong mã | Kết luận |
|---|---|---|
| `EquipmentService` chỉ lưu đồ của host | Lúc chạy đã có bộ đồ riêng từng `PlayerId`, chỉ phần ghi và đọc bản lưu là một bộ | Chặng 4, U-405 |
| `CacheUsedEvent` chỉ có ở host | Sự kiện phát trong `TripMap.UseCache`, máy khách không nhận nên không hồi Oxy | Chặng 4, U-404 |
| Bình Oxy hồi trước khi host nhận | `BottleInteraction.Complete` gửi yêu cầu rồi tự hồi luôn | Chặng 4, U-406 |
| `CreatureSystem` tin số máy khách gửi | Chỉ chặn số không dương và NaN. Bắt sống đã kiểm tầm, gây sát thương và làm choáng thì chưa | Chặng 4, U-404. Host tự lấy sát thương theo dụng cụ, không nhận số từ yêu cầu |
| Rời phiên không xóa chuyến | `ExpeditionService` chỉ xóa chuyến khi có kết quả chuyến | Chặng 4, U-402 |
| `TripLoot` một lựa chọn cho cả nhóm | Đúng, `TripResult` chỉ có một `IsAwaitingChoice` | Chặng 4, U-405 |
| Mảnh vỡ H01 không làm đau Driftlife | GDD `map.md` ghi "Va cả Driftlife". Mã web 164 ở `src/hazard` cũng không có | Để backlog. Bản web chưa làm thì đưa vào là thêm tính năng, trái luật 6 của kế hoạch |
| Chế độ trình diễn của demo | Chỉ để quay bản web | Bỏ |
| Súng giật khi bắn | Luật đã có: `TripPlayer.HandleToolFired` gọi `LocalFlyer.Recoil` theo `RecoilProfile`. Còn động tác giật của người | Phần luật đã xong. Động tác vào U-302 |
| Người chơi khác không nghe tiếng chế, mua, sửa | Tiếng nghe theo sự kiện cục bộ | Chặng 4, U-405 |
| `BeltGapData.cs` đo từ tranh | Đổi tranh vành đai thì phải đo lại | Ghi vào việc U-307 |
| Camera từng nhận NaN ở tốc độ 12x | `GameCamera.Place` đã chặn và ghi giá trị hỏng | Không sửa thêm, gặp lại thì có log |
| GD xem cân bằng | Số do bot đo ở luật web 130 | Đo lại ở cổng 1, sau khi đủ luật 164 |

Không dòng nào phải sửa ngay để chơi đơn. Sáu lỗi co-op đều chờ được yêu cầu đi từ máy khách tới host (U-401).

# U-101: bảng nào đã sang, bảng nào đi cùng gói luật

Đã sang, trên nhánh `feat/web-164-port` của The-Novent. EditMode 1345 đạt, 0 trượt. Bot 6/6 seed.

| File | Tình trạng |
|---|---|
| `LightSource`, `SceneLight`, `SpaceMood`, `SpaceZoneTint`, `ShopEntry`, `BeltNames` | Đã chép đủ |
| `FirstTripNode`, `OxygenDistance` | Đã chép, chưa có mã đọc. Mã đọc ở U-110 và U-102 |
| `ThamSoDon` | Đã chép mọi giá trị mới. Giữ thêm dòng cũ của Scrapmaw và `JogDelaySeconds` vì mã cũ còn đọc, U-111 và U-112 gỡ |
| `PlayerBehavior` | Không mang sang: hồ sơ người chơi giả của sim, web cũng không đọc |

Còn lại, vì chép riêng sẽ làm gãy hoặc mất thứ đang chạy:

| File | Đi cùng | Vì sao |
|---|---|---|
| `AttackPattern`, `AttackSet` | U-111 | Bỏ đòn cũ, thêm kiểu đòn `Line` và ba cột mới |
| `TradeProduct`, phần Trade của `Ingredient` | U-108 | Bỏ các mã hàng cũ |
| `UpgradeLevel`, phần `RCP-211` tới `RCP-214` của `Ingredient` | U-109 | Dụng cụ chuyển từ chế sang nâng cấp |
| Phần giá sửa khoang của `Ingredient` | U-110 | Đi cùng chuyến đầu đủ đồ |
| `VfxProfile` | U-306 | Bản 164 bỏ sóng sáng sau khi sửa phòng, thay bằng khoang sáng đèn lại (GD-210), Unity chưa có phần thay |
| `BeltAndCinder`, `BeltShape` | U-103, U-105, U-106 và cửa tròn GD-208 ở U-202 | Một file chứa số của nhiều gói |

Chạy `node projects/game-moi/tools/xuat-unity.mjs --kiem` để xem còn lệch gì.

Bẫy: bảng được nhớ trong bộ nhớ của Editor, nên đổi CSV xong phải nạp lại mã rồi mới chạy test. Chạy ngay thì test đạt giả trên bảng cũ.
