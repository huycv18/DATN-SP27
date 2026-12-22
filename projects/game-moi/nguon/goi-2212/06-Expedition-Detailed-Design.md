# The Novent | EXPEDITION – Detailed Design

**Checkpoint: 20/12/2026 · D-EXP-01–48 đã chọn; D-EXP-49 đang chờ.**

Tài liệu tổng hợp nghiên cứu sửa đổi GDD hiện có, không phải GDD/TDD đã được cập nhật hoặc thông số production đã nghiệm thu. Nguồn: các lựa chọn trong phiên nghiên cứu, hai bản tổng hợp GDD/TDD gốc và bộ 01–05. Những quy tắc chưa xác nhận được nguyên văn được ghi là đề xuất hoặc cần đối chiếu. Không tự thay lựa chọn của người dùng bằng đề xuất của assistant. Thiết kế sau cùng ưu tiên chỉ thị mới nhất. Không có kết quả playtest mới.

## 1. Product context

The Novent là game thám hiểm vũ trụ và phát triển Station, góc nhìn isometric, hỗ trợ Solo/Co-op. Định hướng học vòng lặp trải nghiệm Dave the Diver, không sao chép nguyên dạng đại dương. Expedition là hoạt động chính (~60%); Station, Trade Hour, chuẩn bị, nâng cấp và quản lý (~40%). Đây là tỷ trọng định hướng, không phải KPI cứng. Trade Hour và Expedition tạo tài nguyên, nhu cầu, Tally và nâng cấp cho nhau. Không xây lại GDD từ đầu. Bộ 01–05 chứa nghiên cứu nền và Trade Hour đã tổng hợp.

**Core loop:** Chuẩn bị loadout → vào The Wake → lựa chọn mục tiêu (Scrap Collection / Mining / Driftlife Capture / Hunting / POI / nhiệm vụ) → quản lý Oxy, kg và rủi ro → thoát về Station → dùng tài nguyên cho Workshop, nâng cấp, Trade Hour → chuyến tiếp theo. Người chơi không buộc thực hiện mọi hoạt động mỗi chuyến.

**Các nguyên tắc xuyên suốt:** không thêm thanh HP riêng, stamina, slot inventory cap, durability trang bị hoặc hệ thống phạt tải; giữ thiết kế đơn giản, có chiều sâu từ lựa chọn mục tiêu, đường đi, trang bị và thời điểm rút lui. Tất cả thông số ví dụ phải cân bằng lại trước triển khai.

## 2. Decision register – Flight, Oxygen, Extraction (D-EXP-01–08)

| ID | Lựa chọn | Nội dung thiết kế |
|---|---|---|
| D-EXP-01 | B · Assisted Inertia | Quán tính nhẹ, tự giảm tốc khi thôi điều khiển, có phanh chủ động; di chuyển phản hồi tốt, ngắm độc lập với hướng bay. |
| D-EXP-02 | C · Capacity-only Inventory | Kg chỉ giới hạn lượng đồ mang về; không giảm tốc, gia tốc hoặc tăng hao Oxy do túi đầy. Vật kéo đặc biệt (buồng ngủ đông) cần nghiên cứu riêng. |
| D-EXP-03 | A · Unified Oxygen | Oxy vừa là thời gian thám hiểm vừa là sinh lực; đòn trúng trừ Oxy, không có thanh HP/stamina riêng. |
| D-EXP-04 | C · Hybrid Oxygen Recovery | Bình Oxy mang theo, Emergency Oxygen Cache hữu hạn ngoài map và chia Oxy cho đồng đội; không tự hồi Oxy khi đứng yên. |
| D-EXP-05 | A · Basic Oxygen Warning | Cảnh báo Oxy theo ngưỡng; không tính tuyến đường hay lượng Oxy cần để về, không buộc rút lui. Xem ghi chú đối chiếu ở cuối tài liệu. |
| D-EXP-06 | C · Co-op Only Suffocation | Solo Oxy = 0 thì thất bại; Co-op có thời gian ngạt để đồng đội cứu bằng chia Oxy hoặc tới vùng thoát. |
| D-EXP-07 | B · Keep One Item | Khi thất bại chọn giữ một đơn vị vật phẩm (không phải cả stack), mất loot thường còn lại; trang bị đã sở hữu, nâng cấp, tài nguyên kho và ghi chép truyện không mất. Vật nhiệm vụ không mất vĩnh viễn. |
| D-EXP-08 | B · Location-based Extraction | Chỉ thoát tại vị trí hợp lệ: lối về cố định và Recall Beacon. D-EXP-45 cập nhật lối về chính thành Recovery Corridor; không cho thoát từ mọi vị trí. |

### Flight / Dash / Oxy – baseline tham chiếu

- Tham số prototype đã thảo luận: tốc độ 6 u/s; gia tốc 18 u/s²; giảm tốc 12 u/s²; phanh chủ động 36 u/s². Từ tốc độ tối đa, giảm tốc 0,5 giây / 1,5 u; phanh 0,167 giây / 0,5 u. Không coi là số production đã khóa.
- Dash tham chiếu 15 u/s trong 0,22s (~3,3u), tốn 4 Oxy, hồi 1,2s. Hướng theo di chuyển hoặc hướng nhìn khi đứng yên. D-EXP-23 thêm miễn sát thương ở khoảng đầu dash (0,2s là mốc prototype).
- GDD gốc: bình khởi đầu 330 Oxy, hao nền 1/s. Bình nhỏ +40, giữ 1,5s, tối đa hai bình/chuyến, giới hạn tổng hồi bằng bình mang theo đã đề xuất 25% max Oxy; cần kiểm lại khi balancing. Cache +60 chỉ minh họa; số lượng, vị trí và lượng hồi chưa khóa. Không dùng bình khi đang ngạt.
- Co-op ngạt: 12s là baseline; không dùng vũ khí/dash/Recall/consumable khi ngạt, tốc độ giảm (tham chiếu 40%); bỏ vật kéo; đồng đội chia Oxy hoặc tới lối thoát. Cần xác định vùng thu hồi xử lý ngạt và các ngưỡng chia Oxy trong phần Co-op.
- Recall Beacon ở Outer Belt theo GDD cũ: 1 điểm/chuyến, vị trí biến đổi, phát hiện trong 30u và chia sẻ cho nhóm, kích trong 1,5u, giữ 5s, vẫn hao Oxy, hủy khi trúng đòn/thả phím/ra quá 2,5u; dùng nhiều lần, mỗi người kích riêng. Các thông số cần thử lại với Recovery Corridor. Sau khi về thành công, loot chuyển về Station; từng người kết thúc lượt cá nhân, chưa cho quay lại trong cùng chuyến theo baseline cũ; review trong Co-op.

## 3. Salvage & Mining (D-EXP-09–14)

| ID | Lựa chọn | Nội dung thiết kế |
|---|---|---|
| D-EXP-09 | B · Manual Pickup | Tương tác để nhặt Loose Scrap; không tự hút vật phẩm chỉ vì đi qua. Một lần bấm là đề xuất thao tác nhanh, cần test. |
| D-EXP-10 | A · Hold to Open | Salvage Container mở bằng giữ tương tác; tùy loại có yêu cầu dụng cụ/khóa; không thêm minigame cho container thường. |
| D-EXP-11 | B · Hit-based Mining | Dụng cụ gây Mining Damage theo hit, node có durability; vỡ khi durability về 0 rồi sinh loot. |
| D-EXP-12 | A · Hard Gate | Nếu bậc dụng cụ thấp hơn độ cứng node thì không gây mining damage. Bỏ soft gate khai thác chậm x4 trong GDD cũ. |
| D-EXP-13 | B · Specialized Mining Tools | Mining Drill cho khoáng, Thermal Cutter cho băng, Salvage Cutter cho attached salvage. Tên và danh sách chỉ số còn cần rà soát. |
| D-EXP-14 | B · Simultaneous Mining | Đồng đội được đánh cùng node nếu dụng cụ hợp lệ, damage cộng dồn; không nhân loot theo số người. |

**Luồng:** phát hiện tài nguyên → nhặt thủ công / mở container / dùng dụng cụ phù hợp → loot vật lý xuất hiện → nhặt nếu đủ kg. Tài nguyên sinh theo chuyến, không respawn ngay sau khai thác. Đề xuất triển khai: durability node giữ trong cùng chuyến; loot vật lý dùng chung, ai nhặt thì vào túi người đó; host xác nhận duy nhất một lần để tránh nhân đôi. Container mở một lần/chuyến, loot roll một lần; loại reinforced có thể dùng Salvage Cutter. Không coi phân loại container và thời gian mở là đã khóa.

## 4. Driftlife Capture & Weapon Model (D-EXP-15–23)

| ID | Lựa chọn | Nội dung thiết kế |
|---|---|---|
| D-EXP-15 | D · Tracking & Movement | Plasma Tether mặc định, bắn luồng năng lượng thay cho dây/harpoon vật lý. Sinh vật nhỏ có thể bị hút vào; sinh vật kháng cự cần giữ ngắm và di chuyển theo nó; không thêm thanh năng lượng/heat/stamina hoặc minigame tách rời. |
| D-EXP-16 | Unified Damage & Capture | Cùng một hành động bắn vừa gây damage vừa tạo điều kiện bắt. HP về 0 trước thì chết; loài khó cần làm yếu đến ngưỡng có thể bắt; thất bại phải bắn lại, gây thêm damage. Loài vượt khả năng bắt có thể chỉ nhận damage. |
| D-EXP-17 | C · Hybrid Quality | Mẫu sống và mẫu chết khác nhau; HP còn lại lúc bắt quyết định sao của mẫu sống. |
| D-EXP-18 | Unified Weight-based Inventory | Mẫu sống, mẫu chết và tài nguyên dùng chung Inventory theo kg; bỏ lồng mẫu riêng dùng cho sinh vật thông thường. |
| D-EXP-19 | Progressive Capture Limitation | Nâng cấp Plasma Tether giúp mở rộng loài bắt được; một số loài cần trang bị chuyên dụng. |
| D-EXP-20 | Grace Period | Lệch ngắm/vượt phạm vi trong lúc bắt tạo trạng thái không ổn định; chỉnh kịp thì tiếp tục, không thì thoát và phải bắn lại. |
| D-EXP-21 | A · Per-expedition Ammo (Revised) | Secondary weapon nạp đầy miễn phí đầu Expedition; hết đạn không sử dụng được, có thể nhặt đạn trong map; đổi vũ khí linh hoạt, không tự refill khi đổi. |
| D-EXP-22 | Hybrid Weapon Unlock | Mở khóa bằng tiến trình, nhiệm vụ, Blueprint/crafting và khám phá. D-EXP-39 bổ sung thiết bị nhặt được dùng ngay, có thể sở hữu vĩnh viễn. |
| D-EXP-23 | B · Invulnerability Dash | Dash có khoảng miễn sát thương ngắn, không phải cơ chế né hoàn toàn cả thời gian. |

### Equipment concepts

| Trang bị | Vai trò |
|---|---|
| Plasma Tether | Vũ khí mặc định, capture kết hợp damage, không giới hạn đạn. |
| Stasis Gun | Chỉ gây tê liệt, không gây sát thương. Sinh vật nhỏ có thể bắn một phát rồi tới bắt; sinh vật lớn dùng tạo cơ hội tấn công hoặc trốn. |
| Containment Gun | Concept trang bị chuyên dụng; thông số/cơ chế chi tiết chưa khôi phục được, không tự chốt. |
| Plasma Rifle | Concept vũ khí combat; thông số/cơ chế chi tiết chưa khôi phục được, không tự chốt. |

Danh sách trên là bốn concept đã xuất hiện trong nghiên cứu; không khẳng định cả bốn đã được duyệt làm phạm vi MVP. Tên tạm thời có thể đổi. Capture Power, Capture Resistance, damage, tầm, thời gian grace, ammo cần balancing theo loài và cấp trang bị. Tham chiếu sao cũ cho mẫu sống: ≥70% HP = 3 sao; 30–<70% = 2 sao; <30% = 1 sao; hệ số cũ 1,5/1,25/1,0. Không khóa các hệ số này nếu chưa mô phỏng kinh tế mới.

## 5. Combat, Boss & Creature AI (D-EXP-24–37)

| ID | Lựa chọn | Nội dung thiết kế |
|---|---|---|
| D-EXP-24 | C · Attack-dependent Hit Reaction | Phản ứng trúng đòn phụ thuộc loại đòn, không dùng một kiểu hit reaction cho tất cả. |
| D-EXP-25 | A · Independent Attack | Sinh vật tấn công độc lập theo AI của chúng; loại bỏ Attack Ticket giới hạn số kẻ được phép đánh. |
| D-EXP-26 | B · Creature-dependent Disengagement | Thời điểm bỏ đuổi phụ thuộc đặc tính loài. Không áp dụng một luật disengage duy nhất. |
| D-EXP-27 | A · Persistent Health | HP Driftlife thường đã bị gây sát thương được giữ trong chuyến, không tự reset chỉ vì bỏ giao tranh. |
| D-EXP-28 | A · Unlimited Reapplication | Có thể tái áp dụng Stasis; không mặc định giới hạn số lần lên một sinh vật. Chi tiết miễn nhiễm theo loài và thời gian cần đối chiếu. |
| D-EXP-29 | C · Hybrid Boss | Mỗi boss có Core Mechanic riêng, kết hợp combat, trang bị, di chuyển/Dash. |
| D-EXP-30 | Boss-specific Defeat Mechanics | Boss có thể dùng Health-based, Part Destruction, Weak-point, Environmental và multi-phase. Không thanh HP boss hiển thị; thể hiện tiến độ qua vết thương, animation, audio, hành vi, phase. |
| D-EXP-31 | A · Full Reset | Bỏ trận thì boss chưa bị hạ reset HP, bộ phận, phase và mục tiêu cơ chế; boss đã hạ không hồi sinh. |
| D-EXP-32 | C · Protected Physical Loot | Boss tạo loot vật lý nhặt vào Inventory theo kg. Loot thường theo Keep One Item; loot truyện bị mất xuất hiện lại ở khu boss, boss không cần hồi sinh. |
| D-EXP-33 | B · Lightweight Schooling | Driftlife theo đàn dùng hành vi nhóm đơn giản, không mô phỏng từng cá thể quá phức tạp. |
| D-EXP-34 | B · Directional Detection | Phát hiện mục tiêu theo hướng và phạm vi nhận biết của sinh vật, không mặc định toàn hướng cho mọi loài. |
| D-EXP-35 | C · Hybrid Population | Kết hợp sinh vật đơn lẻ và nhóm/quần thể theo loài, môi trường; không coi các thông số số lượng là đã khóa. |
| D-EXP-36 | D · Weight-only Variation | Cùng loài cùng kích thước hình ảnh, chỉ cân nặng cá thể biến thiên. Không thêm scale visual theo cân nặng. |
| D-EXP-37 | Modular AI | Driftlife thường dùng thư viện hành vi chung, cấu hình theo loài; boss có kiến trúc riêng. |

Các nguyên tắc AI không yêu cầu mô phỏng hệ sinh thái phức tạp; giữ hành vi dễ đọc và phản hồi có thể hiểu được. Chi tiết animation, aggro range, stasis immunity, boss timer, population cap, thuật toán schooling, từng loại Driftlife và boss chưa có đủ bản ghi để khóa thông số; không biến suy luận kỹ thuật thành phê duyệt.

## 6. EXP-08 – Inventory & Equipment (D-EXP-38–44)

| ID | Lựa chọn | Nội dung thiết kế |
|---|---|---|
| D-EXP-38 | Shared Toolbelt | Vũ khí và dụng cụ cùng dùng số ô Toolbelt, không tách quota theo loại. |
| D-EXP-39 | C · Permanent Field Equipment | Trang bị tìm thấy trong Expedition có thể dùng ngay và mang về để sở hữu lâu dài. |
| D-EXP-40 | C · Fixed Toolbelt | 4 ô cố định từ đầu đến cuối game; 1 ô Plasma Tether, 3 ô tự chọn vũ khí/dụng cụ; bỏ upgrade số ô. |
| D-EXP-41 | C · Persistent World Drop | Đồ thả tồn tại tại vị trí đến hết Expedition của nhóm; có thể nhặt lại hoặc để đồng đội nhặt; không tự hủy sau 30s. |
| D-EXP-41A | Grid-based Weight Inventory | Giao diện lưới, Equipment riêng phía trên theo cảm hứng Dave the Diver. Số ô hiển thị mặc định, không giới hạn sức chứa theo ô; kg là giới hạn duy nhất. |
| D-EXP-42 | B · Scaling Capacity | Sức chứa tăng qua nâng cấp, mức tăng lớn hơn ở cấp cao; không tăng số ô hiển thị. |
| D-EXP-43 | Shared Unlock & Personal Equipment | Unlock/Blueprint/công thức chung; trang bị chế tạo, quyền sở hữu, cấp nâng cấp và lựa chọn Loadout riêng từng người. |
| D-EXP-44 | A · Linear Upgrade | Mỗi trang bị tăng cấp theo lộ trình cố định; không phân bổ stat riêng hoặc nhánh nâng cấp. |

### Inventory UI & rules

- Layout đề xuất 6×4 ô hiển thị (24 ô) cho Cargo, không phải giới hạn số loại. Khi vượt số ô hiển thị cho phép cuộn hoặc chuyển trang; chưa khóa thiết kế UI cuối. Mỗi icon 1×1, không xoay đồ, không Tetris packing. Equipment hiển thị riêng 4 ô và không tính kg của Cargo.
- Gộp tài nguyên cùng loại; mẫu sống nhóm theo loài + sao nhưng lưu kg riêng từng cá thể. Mẫu sống và chết không gộp; vật nhiệm vụ quản lý riêng, consumable có thể gộp. Đề xuất thả từng món/số lượng và vật được nhặt lại; quy tắc chọn cá thể trong stack sẽ chốt khi thiết kế UI.
- Túi đầy không nhặt thêm nếu vượt kg, không mất loot ngay. Không có phạt di chuyển hoặc Oxy do tải. Kho Station dùng chung theo GDD hiện tại; tài nguyên mang về chỉ vào kho khi thoát thành công (ngoại lệ Keep One Item khi thất bại). Giới hạn kho 999 của GDD cũ chưa được review.
- Trang bị đã sở hữu không mất khi thất bại. Đề xuất trang bị mới tìm thấy chỉ thành sở hữu lâu dài sau khi thoát thành công; nếu thay trang bị cũ trong field, quyền sở hữu cũ vẫn giữ tại Station. Quy tắc swap / trang bị trùng / vật phẩm Keep One Item có bao gồm trang bị mới hay không cần kiểm khi triển khai. Không nạp lại đạn khi chuyển ô hoặc thay đổi trang bị để tránh exploit.
- Ví dụ D-EXP-43: mở khóa súng A → toàn nhóm được phép chế tạo A; Player 1 chế tạo A không làm Player 2 tự nhận A. Player 2 phải chế tạo hoặc tìm thấy A. Đề xuất mang được vũ khí tìm thấy về thì cá nhân sở hữu, công thức được unlock cho nhóm; đây là quy tắc đề xuất chưa được duyệt riêng. Việc tiêu tài nguyên kho chung cho chế tạo/nâng cấp cá nhân và nâng cấp suit chung/riêng sẽ nghiên cứu ở Co-op.
- Các cấp kg, số cấp, chi phí nâng cấp, số lượng đạn và sức mạnh trang bị chưa phải production spec. Mức 30kg từng dùng trên prototype chỉ để minh họa.

## 7. EXP-09 – Map Generation & Exploration (D-EXP-45–48)

| ID | Lựa chọn | Nội dung thiết kế |
|---|---|---|
| D-EXP-45 | A · Layered Debris Belt | Các lớp bãi vỡ nối tiếp; dùng Modular Procedural Generation và Recovery Corridor tương đương mặt biển. Isometric trên mặt phẳng, không thêm di chuyển độ cao. |
| D-EXP-46 | C · Hybrid Progression Gate | Cốt truyện mở lối tới zone; trang bị quyết định khả năng sống sót và khai thác hiệu quả. Vùng đã mở vẫn vào được khi trang bị chưa đủ, nhưng rủi ro cao. |
| D-EXP-47 | C · Hybrid Natural Connectivity | Không gian thoáng kết hợp xác tàu, thiên thạch, mảnh vỡ tạo lối hẹp/đường vòng/khu bí mật. Chunk là đơn vị kỹ thuật; không hiện như dungeon phòng nối cửa. |
| D-EXP-48 | C · Anchored Procedural Map | Giữ Landmark và bộ khung định hướng cố định, thay đổi địa hình và nội dung xung quanh giữa các chuyến. |

### World layout & extraction

**Station → Recovery Corridor → Ember Anchorage → Shepherd Belt → Glass Nebula** (hướng tiến sâu; không theo tỷ lệ). Càng xa Station càng nhiều cơ hội và rủi ro. Không bỏ hẳn vùng cũ khi mở vùng mới; tài nguyên/sinh vật cũ có công dụng kinh tế. GDD gốc MVP chỉ có Ember Anchorage; vùng sau thuộc post-MVP. Chưa tự mở rộng phạm vi MVP.

Recovery Corridor nằm dọc rìa gần bãi vỡ. Người chơi có thể quay về từ bất kỳ vị trí hợp lệ trong hành lang, thay vì bắt buộc đi đúng một airlock. Đề xuất Recovery Shuttle được Station điều phối, xác nhận Return to Station và chuyển cảnh ngắn; không cần AI tàu thu hồi đầy đủ. Đây là cơ chế mới cần prototype và điều chỉnh D-EXP-08. Recall Beacon vẫn thoát từ những vùng xa; không cho thoát tùy ý từ bất kỳ nơi nào.

### Chunk / POI / connectivity

| Nhóm | Thiết kế |
|---|---|
| Permanent Landmark | Station, Recovery Corridor, Ember Mooring và Story Landmark cố định (ví dụ Station Cinder). |
| Dynamic Environment | Chunk môi trường, xác tàu thường, thiên thạch, tài nguyên, Driftlife, hazard thay đổi mỗi chuyến. |
| Special POI | Xác tàu hiếm, kho tiếp tế, trang bị, Blueprint xuất hiện theo điều kiện. |
| Branch Map | Thiết kế thủ công, giữ tiến trình cửa/boss/nhiệm vụ. Tài nguyên thường có thể tái sinh theo chuyến theo baseline. |

Năm nhóm Chunk từ GDD: Open Area, Corridor, Creature Nest, Large Wreck, Reward Area. POI đề xuất: Derelict Ship, Mineral Cluster, Driftlife Habitat, Lost Cargo, Story Landmark. Không coi danh sách concept là scope Asset cuối cùng. GDD cũ: lưới 4×3, chunk 40×24u, cổng 8u; pool 16 chunk cho 10 vị trí động, 2 chunk cố định. Có thể dùng làm prototype đầu tiên, nhưng cổng chỉ là điểm nối kỹ thuật; không tạo cửa/gờ/tường giả định ở mỗi ranh giới.

Quy tắc generation đề xuất: seed ổn định theo world/day/trip để đồng bộ; giữ Anchor, tạo layout liền mạch, đặt spawn theo zone; luôn có đường từ các khu truy cập được về Recovery Corridor không cần dụng cụ đặc biệt; có các đường vòng tự nhiên; POI tùy chọn có thể khóa bằng dụng cụ. Kiểm tra khả năng đi lại, tránh bẫy do generation, tránh seam. Nếu không sinh hợp lệ, dùng fallback map dựng tay (GDD gốc tối đa 20 lần thử). Các tỷ lệ trùng chunk/POI và mật độ spawn cũ chưa được tái nghiệm thu.

## 8. CHECKPOINT – EXP-09.5 Navigation & Discovery (D-EXP-49 CHƯA CHỐT)

Câu hỏi tiếp tục đúng tại đây. **Không tự chọn B.** GDD cũ có la bàn chỉ Beacon sau khi phát hiện (30u), chia sẻ cho nhóm. Với thiết kế mới, người chơi nên biết hướng về Station nhưng không biết hết nội dung map.

| Tiêu chí | A. Minimal Navigation | B. Discovery Navigation | C. Full Map Navigation |
|---|---|---|---|
| La bàn | Có | Có | Có |
| Minimap / World Map | Không | Có | Có |
| Địa hình chưa khám phá | Ẩn | Ẩn | Hiện |
| POI chưa phát hiện | Ẩn | Ẩn | Hiện |
| Khám phá / định hướng | Khám phá cao, định hướng vừa | Cân bằng | Định hướng cao, bất ngờ thấp |

**Đề xuất của assistant: B.** Minimap + World Map + Fog of War chỉ trên UI bản đồ (không che gameplay). Recovery Corridor, ranh giới zone, đồng đội hiển thị; Story Landmark hiện khi biết; địa hình, Beacon và POI hiện khi phát hiện. Tài nguyên/sinh vật thường không đánh dấu. Dữ liệu địa hình động làm mới mỗi chuyến; Landmark cố định đã biết giữ lại. Co-op chia sẻ dữ liệu khám phá. La bàn, chỉ báo ngoài màn hình, map pin thủ công là đề xuất; không GPS/đường dẫn tự động/ước lượng Oxy về. Kích thước UI, bán kính reveal và mật độ marker chưa khóa. Hỏi lại đúng câu lựa chọn A/B/C khi phiên mới bắt đầu.

**Tiếp theo sau D-EXP-49:** EXP-09.6 Resource & Creature Distribution. GDD gốc II.3.4 dùng spawn marker theo chunk; Solo 40% slot tài nguyên/sinh vật, 2 người 52% (hệ số 1,30), rare 5%/15% nửa trong/ngoài, hazard 30% chunk; không hồi sinh trong cùng chuyến. Đây chỉ là baseline để đánh giá lại, không tự giữ số. Từ đó tiếp tục Hazard, Night Expedition, Expedition Co-op, Balancing/Acceptance và các mục còn lại theo đề cương khi đã xác định; chưa khôi phục được chính xác tên/đánh số EXP-10–13. Tiến độ gần nhất: 8/13 nhóm chính đã hoàn thành quyết định cốt lõi, EXP-09 đang nghiên cứu.

## 9. Change list & các điểm cần đối chiếu trước khi cập nhật GDD/TDD

| GDD cũ | Điều chỉnh theo quyết định hiện tại |
|---|---|
| II.2 túi tính Khối, phạt tải >60% | Dùng kg, không phạt tải; grid UI; scaling capacity. |
| II.2 giữ một vật ghim trước thất bại / Solo có ngạt | Chọn một đơn vị khi thất bại; ngạt chỉ Co-op. |
| II.2 Toolbelt 3→4→5 | Fixed 4, một ô Tether. |
| II.2/II.5 auto pickup và drop 30s | Manual pickup, persistent drop hết chuyến. |
| II.3 airlock duy nhất | Recovery Corridor + Recall Beacon. |
| II.3 chunk có cổng hẹp / đường chính kiểu dungeon | Hybrid Natural Connectivity + Anchored Procedural Map; route tự nhiên. |
| II.4 Lao từ/lưới/lồng mẫu và hệ combat cũ | Plasma Tether, Unified Damage & Capture, Stasis Gun và concept vũ khí mới; bỏ lồng mẫu cho sinh vật thường, review từng loài. |
| II.5 mining giữ phím, soft gate, khóa node một người | Hit-based, hard gate, chuyên dụng, đồng khai thác. |
| II.5 craft 1 lần, cả nhóm dùng | Unlock chung, chế tạo/sở hữu/nâng cấp trang bị riêng. |
| II.5 boss loot, quality, đạn chế tạo | Protected Physical Loot, hybrid quality, per-expedition ammo + nhặt field ammo. |

### Trạng thái cần lưu ý

- Các tài liệu 01–05 và hai file gốc được giữ nguyên làm baseline, không có nghĩa mọi thông số trong đó còn hiệu lực. Khi mâu thuẫn, dùng quyết định mới nhất đã chốt và ghi change log.
- D-EXP-05: ghi nhận tiến trình gần nhất dùng Basic Oxygen Warning, không estimated return threshold; một bản tóm tắt cũ truy xuất lại nhắc Estimated Return Threshold. Chưa lấy lại được nguyên văn turn xác nhận cũ, nên đánh dấu cần đối chiếu nếu phải nghiệm thu spec; không mặc định thêm dự báo Oxy vào UI. D-EXP-25 xác nhận Independent Attack, không Attack Ticket dù một tóm tắt cũ nhắc đề xuất Attack Ticket.
- Một số quyết định 15–38 đã khôi phục tên/lựa chọn từ bản ghi trước, nhưng chưa đủ chi tiết từng câu trả lời. Không tuyên bố đây là transcript đầy đủ; cần đối chiếu chi tiết thiếu nếu chúng ảnh hưởng triển khai. D-EXP-18, 22, 27, 38 được tổng hợp theo ý nghĩa đã biết, không tự gán chữ cái thiếu. Các mốc cân bằng, danh sách vũ khí MVP, nguyên văn outline 10–13 chưa khóa. Không biến các ví dụ thành quyết định.
- Trade Hour: xem 05-Trade-Hour-Core-Design.html (36 quyết định, 7 hoạt động, Manual-only MVP, Crew post-MVP). Không sửa Trade Hour trong checkpoint Expedition này. Nếu có xung đột với Expedition mới (nhất là vật phẩm/mẫu sống, kho chung, chi phí crafting) thì ghi dependency để xử lý sau.
