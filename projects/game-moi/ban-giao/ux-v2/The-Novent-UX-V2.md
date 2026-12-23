# THE NOVENT — UX V2 DESIGN PROPOSAL

**Phiên bản:** 01 · 23/12/2026  
**Trạng thái:** Đề xuất UX để Game Designer duyệt, chưa phải thiết kế UI/Art production.  
**Scope:** PC, 16:9; Solo và Co-op (hai người trong wireframe MVP hiện hành).  
**Nguồn:** The Novent Design Codex (22/12/2026), [Figma wireframe gốc](https://www.figma.com/design/rwemYZkNuUXZKONbA2c2EW/Wireframe---The-Novent?node-id=0-1) và bản UX V2 đề xuất trước đó.

> Tài liệu này trình bày **một hướng UX thống nhất**. Mỗi hình là mockup tĩnh 1280 × 720 dùng Art/sprite nguồn có sẵn hoặc graybox. Vị trí module, phím tắt, dữ liệu số, màu hiển thị và hình dạng minh họa chưa phải quyết định cân bằng/Art cuối. Các luật gameplay đã chốt được giữ nguyên. D-UX-01 là đề xuất mới cần duyệt.

## 0. Mục tiêu thiết kế UX

1. **Gameplay trước, UI sau:** HUD hiển thị thông tin cần để hành động. Chỉ mở panel lớn khi cần đọc, lựa chọn hoặc xác nhận.
2. **Tín hiệu đúng ngữ cảnh:** Phản hồi sát đối tượng; cảnh báo Oxy, hazard, cứu đồng đội và nhiệm vụ phải dễ đọc ngay cả khi bị tiền cảnh che.
3. **Co-op rõ trạng thái:** Người chơi biết ai đang chuẩn bị, ai Ready, ai ngạt, ai đã thoát hay thất bại.
4. **Cho phép tối ưu mà không làm người chơi ngợp:** Preview nguyên liệu, kết quả trước/sau nâng cấp, tổng kết tài sản giữ và mất. Game Designer cân bằng bằng tham số có nhãn dễ hiểu, không cần thao tác key kĩ thuật.
5. **Giảm tải Art:** Tận dụng sprite, model, viền màu, khung HUD, các dạng panel và template tương tác chung; không hạn chế độ sâu gameplay chỉ vì ngân sách Art.

### 0.1 Core UX flow

```mermaid
flowchart TD
    A["Main Menu"] --> B["Station Ember"]
    B --> C["Cửa khí · Chuẩn bị"]
    C --> D{"Tất cả online Ready?"}
    D -- Chưa --> C
    D -- Có --> E["Expedition"]
    E --> F["Thoát / ngạt / thất bại"]
    F --> G{"Cả nhóm đã kết thúc?"}
    G -- Chưa --> H["Chờ / Spectator"]
    H --> G
    G -- Có --> I["Tổng kết · Nhập kho chung"]
    I --> B
    B --> J{"Buổi tối sau tutorial Trade"}
    J --> K["Trade Hour"]
    J --> L["Night Expedition"]
    J --> M["Nghỉ ngơi"]
    K --> N["Kết ca"]
    L --> O["Kết Expedition"]
    N --> M
    O --> M
    M --> P["Cả nhóm Ready ngủ"]
    P --> B
```

Sau khi mở Trade tutorial, người chơi chọn **Trade Hour hoặc Night Expedition hoặc nghỉ**; Night Expedition không bắt buộc để qua chapter. Sơ đồ không xác lập số chuyến cố định mỗi ngày.

### 0.2 Hệ màu / thông tin

| Tín hiệu | Ý nghĩa UX |
|---|---|
| Amber | Hành động chính, vật được chọn, mục tiêu |
| Cyan | Oxy, thông tin đồng đội và hỗ trợ |
| Green | Thành công, đủ điều kiện, đã mở |
| Red | Nguy hiểm, thiếu, thất bại hoặc tài nguyên mất |
| Violet | Vật hiếm |
| Neutral | Không hoạt động, bối cảnh, thông tin thứ cấp |

Màu luôn đi kèm chữ, biểu tượng hoặc hình dạng; không dùng riêng màu để phân biệt thông tin quan trọng.

---

## 1. Nhập cuộc — UI-01 / UI-02 / UI-04 / UI-05

![UI-01 Main Menu — hướng đề xuất](images/01-main-menu.png)

**Mục tiêu:** Vào thế giới nhanh, giữ menu tập trung. Không bổ sung một lobby gameplay tách rời khi luồng hiện tại không cần.

| Màn | Nội dung cần có | Hành động |
|---|---|---|
| Main Menu | Tiếp tục, Tạo thế giới, Tham gia bạn, Cài đặt | Chọn thế giới |
| Tạo thế giới | Tên thế giới, Solo / Co-op, thiết lập cho phép | Tạo và vào Ember |
| Tham gia bạn | Danh sách thế giới bạn bè, slot, mã mời | Kết nối nếu hợp lệ |
| Intro | Giới thiệu Ember và mục tiêu đầu tiên | Tiếp tục hoặc bỏ qua theo thiết kế hiện hành |

**Edge cases:** Không có save thì không hiện khả năng Continue như đang hoạt động; ghi rõ lỗi thế giới đầy, mã không hợp lệ, mất kết nối. Không tự thay đổi save.

---

## 2. Station Ember — UI-10 / UI-11 / UI-12–19

### 2.1 Mặt bằng hub một tầng và điều hướng — UI-10

![UI-10 Hub trung tâm — graybox một tầng](images/02-station-hub.png)

Station là một không gian vật lý để người chơi di chuyển giữa các module. Layout cố định một tầng; phòng hiện diện từ đầu, chức năng mở theo milestone. Cụm module quanh trung tâm kết nối, không tiếp tục mặt cắt 2 tầng cũ. Trade ở khu riêng.

- HUD trạm: ngày, giai đoạn, Tally, mục tiêu và trạng thái của đồng đội.
- Module mở: đến vị trí chức năng và tương tác bằng prompt ngữ cảnh.
- Module chưa mở: trạng thái + lý do + đường tiến trình, không mở được chức năng chính.
- Có thể xem sổ tay, inventory, quest, map và recipe từ xa trong Station. Hành động chính vẫn tại module tương ứng.
- Không dùng UI để bố trí, kéo thả phòng. Không chốt hình dáng vỏ tàu, cửa hoặc đường nội bộ trong ảnh.

**Quyết định liên quan:** D-ST-08, D-ST-09, D-C1-18.

### 2.2 Cửa khí và Ready — UI-11 / UI-11b

![UI-11 Cửa khí — loadout và Ready](images/03-airlock-ready.png)

**Đề xuất D-UX-01:** Một panel chuẩn bị tại cửa khí, có 4 ô Toolbelt cố định và trạng thái Ready từng người. Sau khi xác nhận, trạng thái chờ được thu gọn lên HUD; đồng đội chưa Ready có thể tiếp tục chuẩn bị tại trạm. Người đã Ready có thể hủy; đổi loadout hoặc rời khu chuẩn bị sẽ hủy Ready.

- 1 Plasma Tether mặc định + 3 ô vũ khí/dụng cụ tự chọn. Công cụ chưa mở/sở hữu không thể trang bị.
- Oxy và Cargo hiện tại hiển thị rõ trước xuất phát.
- Chỉ xuất phát khi toàn bộ người chơi online Ready; không timeout tự quyết định ở lại.
- Solo có thể xác nhận trực tiếp khi điều kiện xuất phát hợp lệ.

**Giữ nguyên luật:** D-EXP-40, D-EXP-56, D-EXP-65. D-UX-01 là cách trình bày, chưa chốt.

### 2.3 Kho chung — UI-12

![UI-12 Kho chung](images/04-warehouse.png)

- Kho không giới hạn sức chứa. Tìm kiếm, lọc theo loại và phẩm cấp.
- Tài nguyên thường stack, mẫu sống lưu riêng theo loài, sao, kg. Mẫu chết hiển thị theo loài.
- Tái sử dụng icon, viền màu và nhãn chất lượng thay cho Art riêng mỗi cấp.
- Loot của Expedition chỉ nhập kho khi toàn nhóm kết thúc; không nhập trùng.

### 2.4 Workshop — UI-13

![UI-13 Workshop](images/05-workshop-upgrade.png)

Bên trái danh mục, bên phải preview công thức. Chọn số lượng bulk, hiển thị nguyên liệu cần/có và nguyên liệu còn thiếu. Craft/refine/upgrade tại xưởng hoàn thành tức thời; không dùng queue chờ chế tạo qua đêm. Craft Missing là lối hỗ trợ chế tạo nguyên liệu trung gian khi có công thức hợp lệ; xử lý đúng điều kiện kho.

Khi hai người thao tác đồng thời, hệ thống xác thực lại tài nguyên chung trước khi commit để tránh trừ lặp; nếu thiếu vì đồng đội vừa dùng thì feedback ngay, không âm kho và không yêu cầu bỏ phiếu.

### 2.5 Shop, nâng cấp và phục hồi — UI-15 / UI-16 / UI-17 / UI-18

![Minh họa panel Shop và Upgrade riêng](images/06-shop-upgrade.png)

Hai panel trong ảnh là **hai màn minh họa đặt cạnh nhau**, không đề xuất mở Shop và Upgrade cùng một màn gameplay.

| Chức năng | UX cần đọc được |
|---|---|
| Shop | Giá cố định, còn bao nhiêu trong stock chung, điều kiện mở, Tally sau mua. Linh kiện bắt buộc được bảo đảm khi mở. |
| Nâng cấp suit | Cả nhóm được hưởng; preview chỉ số trước/sau, chi phí và hiệu lực. |
| Nâng cấp tool/weapon | Thuộc player đang chọn; hiển thị gear cá nhân, cấp, chi phí. |
| Phục hồi module | Danh sách prerequisite, nguyên liệu đủ/thiếu, chức năng sau sửa. Xác nhận tiêu hao một lần và animation ngắn. |
| Động cơ chính | Tiến trình chính; cần Van tiết lưu, item boss và nguyên liệu theo Codex, không rank gate bắt buộc. |

**Quyết định liên quan:** D-ST-01–07, D-EXP-43/63/64, D-C1-03/13/14/17/19. Số liệu giá và Oxy trong hình chỉ để minh họa.

---

## 3. Expedition, Combat và Visual Depth — UI-30 / UI-30b

### 3.1 HUD mặc định

![UI-30 HUD Expedition](images/07-expedition-hud.png)

HUD bám các góc màn hình; vùng trung tâm dành cho thế giới, chuyển động và combat.

| Vị trí | Thành phần | Ý đồ |
|---|---|---|
| Trên trái | Oxy hiện tại / tối đa | Sinh lực và thời gian duy nhất; không có HP/stamina riêng |
| Dưới Oxy | Cargo kg hiện tại / tối đa | Biết sức chứa còn lại; không phạt tốc độ hoặc hao Oxy vì túi nặng |
| Nhóm | Tên, màu slot, Oxy đồng đội, cảnh báo trạng thái | Phối hợp cứu và theo dõi đồng đội |
| Trên phải | Mục tiêu ngắn, minimap | Định hướng và mục tiêu hiện tại |
| Giữa scene | Prompt cạnh đối tượng hợp lệ | Nhặt, tương tác, thu hồi, cứu |
| Dưới giữa | 4 tool slots | Tether + 3 công cụ, làm rõ ô đang chọn |
| Cạnh viewport | Dấu mốc/corridor/beacon đã biết | Định hướng, không GPS hay ước tính Oxy cần về |

**Cảnh báo Oxy:** đổi màu, icon/chữ, âm thanh theo ngưỡng config; không vạch “đủ quay về”, không tính toán dự báo Oxy về, không ép rút lui.

**Công cụ:** Plasma Tether là luồng năng lượng, không dùng dây/harpoon vật lý cho bắt thường. Tín hiệu mục tiêu, kháng cự, giữ ngắm và trạng thái bắt được. Vật nhiệm vụ kéo vật lý xử lý riêng ngoài Cargo theo D-EXP-62.

### 3.2 Hazard / Depth / Night

![UI-30 — Hazard và tiền cảnh che đồng đội](images/08-visual-depth-hazard.png)

| Lớp | Vai trò | Yêu cầu UX |
|---|---|---|
| L0 | Tiền cảnh che hình | Không va chạm/chặn đạn/thay đổi AI hoặc discovery. Viền slot người chơi và tín hiệu thiết yếu vẫn rõ. |
| L1 | Lớp gameplay | Chỉ lớp có luật: va chạm, tài nguyên, creature, hazard, tương tác. |
| L2 | Xác gần | Thị giác, nhận bóng chính; không gợi tương tác giả. |
| L3 | Xác xa | Thị giác, bóng nhỏ mờ, giảm contrast. |
| L4 | Vực | Thị giác sâu, không nhận bóng; không thay luật di chuyển. |

- Hazard kết hợp chướng ngại và cơ hội; có thể xuất hiện trên tuyến chính nhưng luôn có cách né hợp lệ.
- Dùng vùng/hướng báo đòn, dấu nguồn đòn, viền đồng đội và ưu tiên cứu/quest. Che enemy idle được phép nếu các tín hiệu tấn công vẫn đọc được.
- Night Expedition thay đổi phân bố nội dung, không mặc định tăng mọi loại nguy hiểm. Cùng roster, khác cơ hội và tỷ lệ gặp; không bắt buộc để hoàn thành chapter.
- Giới hạn che tiền cảnh 15% là mục tiêu prototype theo D-MAP-01, chưa phải con số Art cuối.

### 3.3 Boss Scrapmaw — UI-30b

![UI-30b Scrapmaw — graybox thông tin phase](images/09-scrapmaw.png)

- Phase 1: phá 3 neo bằng Plasma Tether; thể hiện phần neo hỏng và nhịp tấn công.
- Phase 2: tấn công lõi khi có cửa sổ hợp lệ, né telegraph. Feedback qua animation, visual, âm thanh, hành vi/phase.
- Không có boss HP bar hiển thị; không thêm nhánh thắng bằng đẩy lùi.
- Khi bỏ trận boss chưa hạ có thể reset theo luật; boss đã hạ không respawn. Vật nhiệm vụ được bảo vệ.

Ảnh là boss placeholder để đọc UI, không phải thiết kế ngoại hình Scrapmaw.  
**Quyết định:** D-EXP-02/03/05/15/30/40/52–54, D-C1-09/10, D-MAP-01.

---

## 4. Inventory và Navigation — UI-31 / UI-33

### 4.1 Inventory Expedition

![UI-31 Túi đồ](images/10-expedition-inventory.png)

- Dạng grid; Equipment tách phía trên, không chiếm sức chứa của grid.
- **Kg là giới hạn duy nhất**, số ô hiển thị mặc định chỉ là bố cục, cần cuộn/phan trang khi nhiều vật phẩm.
- Asset dùng lại theo vật phẩm/loài; viền + chữ trạng thái + sao phân loại mẫu: chết thường, sống 1/2/3 sao.
- Item detail: tên, loại, số lượng, kg, phẩm cấp, hành động phù hợp.
- Khi quá cân nặng: rõ lượng kg cần giải phóng; có thể chọn thả. Vật thả tồn tại đến hết chuyến nhóm, người thả hoặc đồng đội được nhặt lại.
- Không thêm mechanic ghim loot mặc định như bản UX cũ. Khi thất bại, chọn giữ **1 đơn vị** theo luật hiện hành.

### 4.2 World Map và Minimap

![UI-33 World Map](images/11-world-map.png)

- Minimap để đọc định hướng gần; World Map để đọc zone, corridor và kế hoạch khám phá.
- Fog of War chỉ tồn tại trên UI; chia sẻ khám phá trong đội.
- Giữ landmark đã biết, reset địa hình động khi tạo chuyến mới.
- Hiện Ember/corridor, zone, player, teammate và Beacon/POI đã phát hiện.
- Không tự động đánh dấu tài nguyên hay sinh vật thường, không đường GPS, không dự báo Oxy về.

**Quyết định:** D-EXP-41/41A/49, D-C1-11/13/14.

---

## 5. Co-op, Oxy Rescue, Spectator — UI-34 / UI-35 / UI-36

### 5.1 Luồng trạng thái

```mermaid
stateDiagram-v2
    [*] --> Playing
    Playing --> Downed: Oxy = 0 (Co-op)
    Playing --> Failed: Oxy = 0 (Solo)
    Downed --> Playing: Được cứu hợp lệ
    Downed --> Extracted: Thoát hợp lệ
    Downed --> Failed: Hết thời gian ngạt
    Playing --> Extracted: Recovery Corridor / Beacon hợp lệ
    Failed --> Spectator: Chọn giữ 1 đơn vị, còn teammate sống
    Extracted --> Waiting: Dừng hao Oxy, giữ loot
    Spectator --> GroupResult: Cả nhóm kết thúc
    Waiting --> GroupResult: Cả nhóm kết thúc
    Failed --> GroupResult: Solo hoặc không còn ai chơi
    GroupResult --> [*]
```

### 5.2 Ngạt và được cứu — UI-34 / UI-34b

![UI-34 Đang ngạt](images/12-coop-rescue.png)

- Khi Co-op Oxy bằng 0, hiển thị đếm ngạt, báo cần hỗ trợ, marker cứu có thể đọc qua L0.
- Người cứu nhìn rõ đồng đội cần Oxy và thao tác hợp lệ. Chỉ khi có transfer thực tế mới tạm dừng đếm ngạt; không dừng khi vừa tới gần.
- Transfer báo trạng thái đang truyền; khi dừng truyền thì xử lý timer theo luật. Được cứu hợp lệ quay lại Playing.
- Solo Oxy bằng 0 thất bại ngay, không dựng trạng thái chờ cứu.

### 5.3 Thất bại, Spectator và thoát sớm — UI-35 / UI-35b / UI-36a

![UI-35b Spectator — camera Jonas](images/13-spectator.png)

| Trạng thái | Feedback | Quyền tương tác |
|---|---|---|
| Failed | Chọn 1 đơn vị vật phẩm giữ lại; hiển thị các loot mất | Không gameplay |
| Spectator | Camera đồng đội đang sống, tên người được theo dõi; thông báo đã thất bại | Chỉ quan sát |
| Extracted | Đã thoát an toàn, loot được giữ, dừng hao Oxy | Chờ hoặc Spectator; không vào lại chuyến |
| Group finished | Kết quả chi tiết cá nhân và nhóm | Mới trở về Station |

Các player có thể thoát bằng những lối hợp lệ khác nhau, nhưng cả nhóm chỉ kết thúc Expedition khi không còn người đang chơi. Không tương tác với Station trước đó. Trang bị, nâng cấp, tài nguyên kho và ghi chép truyện không mất do thất bại; vật nhiệm vụ không mất vĩnh viễn.

### 5.4 Tổng kết chuyến — UI-36

![UI-36 Tổng kết Expedition](images/14-expedition-result.png)

Tách rõ loot giữ/mất theo từng người; feedback đã nhập kho chung. Tránh cho người chơi hiểu nhầm rằng đồng đội thất bại làm mất loot của người thoát thành công.

**Quyết định:** D-EXP-06/07/08/56–60/65.

---

## 6. Trade Hour — UI-14 / UI-40–43

### 6.1 Chuẩn bị danh mục và cam kết — UI-14 / UI-54

![UI-14 Chuẩn bị Trade Hour](images/15-trade-setup.png)

- Chọn loại sản phẩm và số lượng tối đa trước mở bán; preview nguyên liệu cần/có và quy mô cam kết.
- Nạp nguyên liệu khi mở ca. Cảnh báo rõ tại bước xác nhận: nguyên liệu đã nạp chưa dùng sẽ mất 100% khi hết ca; thành phẩm chưa giao giữ lại.
- Không dự báo chính xác số tàu, không preorder hoặc ưu tiên sở thích merchant. Số tàu có biến thiên theo progression và số người; sản phẩm được chọn đồng đều theo loại còn khả dụng.
- Số lượng tối đa là cap bán, không phải doanh thu bảo đảm. Giá cố định theo sản phẩm/phẩm cấp.

### 6.2 Vận hành cảng — UI-40

![UI-40 Graybox cảng · ba dock chữ U](images/16-trade-port.png)

Ba cửa neo đối diện Fabricator và khu bảo trì; ở giữa là lối đi chung. Bố cục ảnh là graybox để duyệt vị trí thông tin, chưa phải concept Art bến.

HUD ca cảng cần:

- Thời gian còn lại, Tally kiếm được, biến động uy tín.
- Mỗi dock hiện loại hàng yêu cầu, đơn vị, đồng hồ kiên nhẫn và trạng thái.
- Một Fabricator riêng, tự chế tạo một sản phẩm mỗi lần khi đơn hợp lệ/đủ nguyên liệu, FIFO; hiển thị hàng đang làm và thời gian còn.
- Thành phẩm có thể giao cho bất kỳ tàu nào yêu cầu cùng loại; FIFO sản xuất không bắt buộc FIFO giao hàng.
- Prompt nhỏ tại đối tượng; không mở minigame toàn màn làm che gameplay hoặc dừng thời gian ca.

### 6.3 Bảy hoạt động gameplay — cùng template ngữ cảnh

![Bảy template tương tác Trade Hour](images/17-trade-services.png)

| Hoạt động | Thông tin hiển thị | Feedback |
|---|---|---|
| Delivery | Loại hàng đúng, số đơn vị, kiên nhẫn đơn chính | Giao thành công, Tally, chuyển sang yêu cầu phụ hoặc tàu rời |
| Waste Disposal | Yêu cầu xử lý, vị trí, tiến độ | Chất thải đã xử lý |
| Cooling | Mức cần làm mát, tiến độ | Nhiệt độ ổn định |
| Dock Reset | Dock cần reset, khóa/mở, tiến độ | Dock sẵn sàng |
| Recharging | Mức nạp, thời gian còn lại | Đã nạp năng lượng |
| Hull Repair | Vị trí hỏng, tiến độ sửa | Vỏ được sửa |
| Diagnostics | Trạng thái kiểm tra, kết quả | Kết thúc chẩn đoán |

Cấu trúc UX chung không chốt mới mechanic thao tác hoặc thời lượng của từng dịch vụ. Các hoạt động mở theo tình huống/milestone có ý nghĩa, không cố định số ngày/rank.

**Yêu cầu phụ:**

- Lần lượt, trước hoặc sau giao hàng; không dồn tất cả cùng lúc.
- Trước giao hàng: đồng hồ đơn chính vẫn chạy.
- Sau giao hàng: dùng đồng hồ riêng của dịch vụ.
- Chủ động từ chối **dịch vụ phụ** không bị phạt Tally/RP. Trước giao, tàu tiếp tục chờ hàng; sau giao, tàu rời đi.
- Hết giờ ca không bắt đầu đơn mới; tàu rời đi, kết thúc bán.

### 6.4 Kết ca — UI-43 / UI-45

![UI-43 Tổng kết ca](images/18-trade-result.png)

Nhóm thông tin chính: số đơn giao thành công, tàu rời trước khi giao, Tally từ hàng, Tip/dịch vụ, thay đổi RP, thành phẩm giữ lại, nguyên liệu cam kết chưa dùng bị mất, Current Rank và Highest Rank.

Current Rank có thể tăng/giảm theo hiệu suất. Highest Rank bảo vệ quyền đã mở khóa. Không hoàn lại nguyên liệu đã cam kết chưa dùng. Crew Management/lương/nợ không hiện trong MVP.

**Quyết định:** D-TRADE-01–23/29–32/35; D-C1-04.

---

## 7. Progression, buổi tối và hệ thống

### 7.1 Sổ tay — UI-19

![UI-19 Sổ tay và tiến trình](images/20-journal-settings.png)

Sổ tay chứa mục tiêu/milestone, loài đã phát hiện, vật phẩm, map, công thức và nhắc lại tutorial. Chapter 1 dẫn người chơi theo quyết định đã chốt: cứu Ingrid, mở Workshop/phục hồi Khoang neo, mở Trade tutorial, giao đơn hướng dẫn thành công để nhận manh mối Scrapmaw, mua Van tiết lưu khi đã mở, sửa động cơ khi đạt prerequisite. Không buộc ngày/rank cố định.

### 7.2 Chọn buổi tối — UI-44

![UI-44 Lựa chọn hoạt động buổi tối](images/19-evening.png)

Sau khi mở Night Expedition theo tiến trình, người chơi chọn một trong Trade Hour, Night Expedition hoặc bỏ qua. Chọn xong tiếp tục đúng luồng tương ứng; cuối ngày ngủ khi toàn nhóm Ready, refill Oxy và chuyển ngày.

### 7.3 Menu, Settings, điều khiển, hội thoại, xác nhận

| Frame | Nội dung UX |
|---|---|
| UI-50 Pause | Solo tạm dừng theo GDD; Co-op không pause, báo Oxy/thời gian tiếp tục chạy |
| UI-51 Settings | Âm thanh, hiển thị, accessibility; UI scale và giảm chuyển động là đề xuất |
| UI-52 Key Remap | Hiện phím hiện tại, đổi phím, xử lý trùng |
| UI-53 Dialogue | Tên người nói, thoại, mục tiêu hoặc lựa chọn khi có; không che telegraph cần thiết |
| UI-54 Confirmation | Khi hành động có hậu quả không thể hoàn tác, hiện chi phí/lợi ích và nút hủy |

Thiết kế hệ thống dùng cùng template panel và component. Các nhóm chưa có hình riêng được mô tả ở đây để hoàn chỉnh scope; không cần thêm asset gameplay độc lập.

---

## 8. Tham số dành cho Game Designer

UI đọc dữ liệu từ Master Config, không hard-code các giá trị ví dụ trong mockup. Config Editor chỉ hiện các nhãn quan trọng đối với cân bằng; khóa và anchor UI do dev/tool quản lý.

| Nhóm | Các tham số cần hiển thị dễ hiểu |
|---|---|
| Expedition | Oxy tối đa, tốc độ hao, ngưỡng cảnh báo, thời gian ngạt, sức chứa kg, lượng Oxy transfer, mật độ tài nguyên/creature/hazard, hệ số Co-op từng nhóm, phân bố ngày/đêm |
| Combat & item | HP/resistance/damage theo loài, cấp công cụ, ngưỡng phẩm cấp bắt sống, độ hiếm, số lượng, kg, giá |
| Station & Shop | Giá, stock, nguyên liệu yêu cầu, mức tăng Oxy/Cargo/Thruster, hiệu quả nâng cấp |
| Trade | Thời lượng ca, số tàu trung bình, kiên nhẫn, thời gian sản xuất, giá và thưởng/uy tín, thời gian/độ khó từng dịch vụ |
| Visual Depth | Tỉ lệ che tiền cảnh, độ mờ, mức đọc viền cảnh báo, bóng/sương theo lớp |
| Progression | Điều kiện mở theo milestone, điều kiện tutorial hoàn thành và nhắc lại |

Những tham số trên là nhóm control UX/GD cần đọc hoặc chỉnh; không xác lập giá trị mới, không yêu cầu thêm trường nếu Master Config đã đáp ứng.

## 9. Kế hoạch Figma và kiểm tra

### 9.1 Danh mục frame / component

| Nhóm | Frame và biến thể cần có |
|---|---|
| Entry | Menu, create, join, intro |
| Station | Hub, Ready, kho, xưởng đủ/thiếu nguyên liệu, shop đủ/hết hàng, upgrade nhóm/cá nhân, phục hồi, journal |
| Expedition | HUD mặc định, Oxy thấp, hazard/depth, night, boss, bag/map |
| Co-op | Downed, transfer, failed, spectator, extracted/waiting, group result |
| Trade | Setup, confirm commit, running, 7 service context, kết ca |
| System | Evening, sleep Ready, pause, settings, remap, dialogue, confirm |

Component tái sử dụng: Oxy/Cargo meter, Ready/status badge, teammate card, minimap, tool slot, prompt, tooltip, item tile, quality border, recipe preview, quantity, dock order, patience bar, service panel, result row, confirm. Tách mockup Art thành background/sprite riêng để không flatten UI.

### 9.2 Test UX trước khi polish Art

- [ ] Người chơi phân biệt vật lớp gameplay và bối cảnh.
- [ ] Đọc Oxy, kg, tool slot đang chọn; không hiểu vạch Oxy là đường về.
- [ ] Nhận biết teammate bị che, ngạt, đang được truyền Oxy, đã thoát hoặc chết.
- [ ] Không thể tương tác với Station khi vẫn còn người chơi Expedition.
- [ ] Kho/Workshop xử lý bulk và thiếu vật liệu đúng; không tạo queue cũ.
- [ ] Người chơi hiểu rủi ro nguyên liệu cam kết trước khi mở Trade.
- [ ] Chỉ đọc đúng yêu cầu hiện tại ở mỗi dock; thời gian ca vẫn chạy khi tương tác.
- [ ] Phân biệt hàng thành phẩm giữ lại và nguyên liệu dư mất.
- [ ] Mở khóa tiến trình chính không bị hiểu nhầm là phụ thuộc rank.
- [ ] Kiểm tra độ đọc ở 1280 × 720, 1920 × 1080, UI scale và tín hiệu không dựa màu đơn lẻ.

### 9.3 Duyệt

**D-UX-01 là đề xuất cần xác nhận:** Ready ngữ cảnh tại cửa khí, hiển thị trạng thái đội trên HUD, cho hủy Ready; không timeout tự chọn ở lại.

Các quyết định gameplay trong Codex giữ nguyên. Vị trí các phòng, ngoại hình boss, cảnh cảng, font cuối, phím và số minh họa còn có thể thay đổi ở bước prototype và Art review. Figma gốc chưa được chỉnh vì kết nối trước đây chỉ có quyền đọc. Tài liệu và ảnh này dựng từ bản UX V2, không phải screenshot của Figma V2 hoặc gameplay đã triển khai.
