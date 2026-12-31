# GDD hệ thống: UX / UI (bản đồ màn, HUD, wireframe, input, FTUE chương 1, strings)

Project: game-moi | Chủ sở hữu: gd-ux | Trạng thái: viết lại 2026-12-23 theo gói bàn giao 22/12, chờ gd-qa | Nguồn: `00-khung-game.md`, `config/DecisionRegister.csv`, `nguon/goi-2212/`, `config/ReferenceValues.csv`, `config/Master-Config-Specification.md`

File này chỉ quy định người chơi thấy gì, bấm gì và được dạy thế nào. Luật chơi nằm ở GDD của hệ thống tương ứng, ở đây chỉ link. Số dùng để hiển thị lấy từ config, đổi số thì đổi ở config theo [master-config.md](master-config.md).

## Tóm tắt

Giao diện gồm màn trong trạm, HUD ngoài không gian, bốn màn của Giờ giao thương, bảng phím PC và gamepad, chuỗi hướng dẫn chương 1, checklist phản hồi và bảng strings. Ba việc giao diện phải làm được: cho người chơi đọc được rủi ro của chuyến (Oxy, Cargo, đồng đội), đọc được con vật đang bắt, và đọc được cảng đang cần gì trong lúc thời gian vẫn chạy.

## Hiện hành

| Mục | Giá trị | Nhãn |
|---|---|---|
| Khung hình | 16:9, khung chuẩn 1920x1080 (2026-12-26). Màn rộng hơn thì cảnh phủ ra hai bên tới 3:1, chiều cao nhìn thấy giữ nguyên, HUD bám mép thật (GD-152, 2026-12-29). Số px trong tài liệu này ghi theo khung 1280x720, nhân 1,5 ra khung chuẩn. Lề an toàn 5% (64 x 36 px) cho HUD, màn đầy 3% (mục 2.14) | REFERENCE |
| Cỡ chữ | Thân chữ tối thiểu 12 px ở 720p, chọn 90%, 100%, 110%, 125% | PROPOSED, theo bản web |
| Chỉ số sống ngoài không gian | Chỉ Oxy. Không HP, stamina, thanh nhiệt của người chơi, không thanh HP boss | LOCKED D-EXP-30, khung K1 |
| Cảnh báo Oxy | Theo ngưỡng, không tính đường hay Oxy cần để về. Từ 50% có dấu chỉ hướng về (HUD-23) | LOCKED D-EXP-05 (nguyên văn còn đối chiếu ở TBD-04) |
| Ngưỡng cảnh báo | 50%, 25%, 10% dung lượng | PROTOTYPE (config OxyWarningProfile) |
| Cargo | Danh sách có cuộn (2026-12-26, thay lưới 6 x 4), 4 ô Equipment riêng phía trên, giới hạn duy nhất là kg | Danh sách PROPOSED, còn lại LOCKED D-EXP-41A |
| Toolbelt | 4 ô cố định: ô 1 Plasma Tether, 3 ô tự chọn | LOCKED D-EXP-38, D-EXP-40 |
| Bản đồ | Minimap và World Map, Fog of War chỉ trên bản đồ | LOCKED D-EXP-49 |
| Giờ giao thương | 4 màn chính: Chuẩn bị, HUD cảng, Tương tác tại chỗ, Báo cáo | REFERENCE R05 mục 11 |
| Tương tác ở cảng | UI nhỏ cạnh nhân vật hay thiết bị, thời gian cảng vẫn chạy | LOCKED D-TRADE-29 |
| FTUE | Theo chuỗi và kịch bản 20 phút đầu ở mục 2.10, đơn hàng đầu ngay tối ngày 1 (GD-166), dựng sẵn và thử lại được | Chuỗi theo D-C1-02, D-C1-04, D-C1-07, đơn đầu PROPOSED I-C1-06 |

## 1. Mục đích với người chơi

- Khi bay, người chơi trả lời được ba câu trong một cái liếc: còn bao nhiêu Oxy, túi còn chỗ không, đồng đội đang ra sao. Phục vụ CP2.
- Khi bắt Driftlife, người chơi biết mình đang giữ tốt, sắp mất hay đã bắt được mấy sao mà không phải nhìn khỏi con vật. Phục vụ CP2 và CP5.
- Khi bán, người chơi biết tàu nào sắp rời, máy nào sắp kẹt, nguyên liệu nào sẽ mất. Phục vụ CP3.
- Cùng một giao diện cho 1 đến 4 người, khác biệt chỉ là hàng đồng đội và các xác nhận cả nhóm.

## 2. Luật

### 2.1 Luật chung của giao diện

1. Mỗi màn có một hành động chính, đặt sẵn focus khi mở. Gamepad và bàn phím đi được tới mọi nút. Quy tắc của phòng.
2. Không tín hiệu nào chỉ dựa vào màu. Mỗi trạng thái quan trọng có thêm hình, chữ hoặc âm. Quy tắc theo Art Direction, khung mục 13.
3. Màn mở trong lúc thế giới đang chạy (Cargo, World Map, bánh ping, tương tác ở cảng) không dừng thời gian. Menu (Esc) tạm dừng khi chơi một mình, không tạm dừng khi có từ 2 người. REFERENCE khung C7.
4. Hành động làm mất thứ không lấy lại được (mở bán, thoát giữa chuyến hay giữa phiên, xóa thế giới) đi qua Hộp xác nhận và nêu hệ quả bằng số. Focus mặc định ở "Quay lại". PROPOSED.
5. Không có thời gian chờ ép buộc trong co-op: xác nhận cả nhóm hiện tick từng người, không tự đếm ngược quyết định thay ai. LOCKED D-EXP-65 cho việc xuất phát, PROPOSED cho các xác nhận khác.
6. Giá trị chưa có (TBD) không hiện số 0 hay số giả. Ô đó ẩn cho tới khi config có giá trị.
7. Text không lộ mã nội bộ và tên biến. Tên gọi và lời thoại do gd-story giữ.
8. Màu (LOCKED, Lead duyệt 2026-12-23). Người chơi luôn đi cùng màu và hình slot, kể cả tên và thanh Oxy của đồng đội. Trên HUD, cyan chỉ dùng cho thanh Oxy của mình. Luật này không áp cho vật trong cảnh: Beacon và tia Tether giữ cyan, trên Minimap Beacon dùng cyan được nhưng phải có biểu tượng riêng, khác dấu người chơi (PROPOSED, GDM quyết 2026-12-23). Hành động chính dùng nút cam Ember, luôn kèm khung đặc (thay Amber theo giao diện mới, Lead duyệt 2026-12-24). Vật hiếm có thêm sao hoặc hình riêng, không chỉ đổi màu. Màu slot ở [ho-so-nhan-vat.md](ho-so-nhan-vat.md).

### 2.2 Bản đồ màn

Nhóm: M menu và nhập cuộc, T trạm, O ngoài không gian, C cảng, S hệ thống.

| ID | Màn | Nhóm | Vào từ | Ra tới | Nhãn |
|---|---|---|---|---|---|
| UI-01 | Menu chính | M | Mở game | UI-02, UI-04, UI-51, UI-55, thoát game | MVP |
| UI-02 | Tạo thế giới | M | UI-01 | UI-05, UI-54 | MVP |
| UI-04 | Tham gia thế giới | M | UI-01 | UI-05 | MVP |
| UI-05 | Cảnh tỉnh dậy | M | UI-02, UI-04 | UI-10 | MVP |
| UI-10 | Trạm Station Ember | T | UI-05, UI-36, UI-43, UI-44 | UI-11 đến UI-19, UI-38 | MVP |
| UI-11 | Chuẩn bị chuyến ở Cửa khí | T | UI-10, UI-38 | UI-30, UI-10 | MVP |
| UI-12 | Kho | T | UI-10 | UI-10 | MVP |
| UI-13 | Xưởng: tinh chế và chế | T | UI-10 | UI-10, UI-16 | MVP |
| UI-16 | Xưởng: nâng cấp | T | UI-13 | UI-13, UI-10 | MVP |
| UI-15 | Shop | T | UI-10 (Khoang liên lạc) | UI-10 | MVP |
| UI-17 | Sửa khoang | T | UI-10 (khoang hỏng) | UI-10 | MVP |
| UI-18 | Động cơ chính | T | UI-10 (khoang động cơ) | UI-10 | MVP một phần |
| UI-19 | Sổ tay | T | UI-10, UI-50 | Màn đã mở nó | MVP |
| UI-38 | Chọn hoạt động buổi tối | T | UI-10 ở pha Tối | UI-14, UI-11, UI-44 | MVP |
| UI-44 | Ngủ và lưu | T | UI-10, UI-38 | UI-10 (ngày mới) | MVP |
| UI-21 | Nghiên cứu | T | UI-10 | UI-10 | Sau MVP |
| UI-22 | Khoang sinh quyển | T | UI-10 | UI-10 | Sau MVP |
| UI-30 | HUD ngoài không gian | O | UI-11 | UI-31, UI-33, UI-34, UI-35, UI-36 | MVP |
| UI-31 | Cargo | O | UI-30 | UI-30 | MVP |
| UI-33 | World Map | O | UI-30, UI-11 | Màn đã mở nó | MVP |
| UI-34 | Ngạt (co-op) | O | UI-30 | UI-30, UI-35, UI-36 | MVP |
| UI-35 | Thất bại: chọn 1 món giữ lại | O | UI-30, UI-34 | UI-37, UI-39, UI-10 | MVP |
| UI-36 | Về tới nơi thoát | O | UI-30, UI-34 | UI-37, UI-39, UI-10 | MVP |
| UI-37 | Chờ và theo dõi đồng đội | O | UI-35, UI-36 | UI-39 | MVP |
| UI-39 | Tổng kết chuyến cả nhóm | O | UI-35, UI-36, UI-37 khi cả nhóm xong, chỉ từ 2 người | UI-10 | MVP |
| UI-14 | Chuẩn bị phiên bán | C | UI-38, UI-10 (cảng) | UI-40, UI-38 | MVP |
| UI-40 | HUD cảng | C | UI-14 | UI-43 | MVP |
| UI-46 | Tương tác tại chỗ ở cảng | C | UI-40 | UI-40 | MVP |
| UI-43 | Báo cáo phiên bán | C | UI-40 | UI-10 | MVP |
| UI-50 | Menu | S | Esc hoặc Start | Màn trước, UI-19, UI-51, UI-54 | MVP |
| UI-51 | Cài đặt | S | UI-01, UI-50 | Màn trước, UI-52 | MVP |
| UI-52 | Đổi phím | S | UI-51 | UI-51 | MVP |
| UI-53 | Hộp thoại truyện | S | Mốc truyện, người sống sót, thương nhân | Màn trước | MVP |
| UI-54 | Hộp xác nhận | S | UI-02, UI-14, UI-50 | Màn đã mở nó, UI-01, UI-05, UI-40 | MVP |
| UI-55 | Cách chơi | M | UI-01 | UI-01 | MVP |

### 2.3 Luồng chính

Một ngày đi theo pha, không có đồng hồ trong trạm (LOCKED R02-DAY, D-C1-07, [khung mục 4](../00-khung-game.md)).

```mermaid
flowchart TD
  A["UI-10 Trạm, pha Sáng hoặc Chiều"] --> B["UI-11 chọn Toolbelt, Ready cả nhóm"]
  B --> C["UI-30 HUD ngoài không gian"]
  C -->|"thoát hợp lệ"| D["UI-36 Về tới nơi thoát"]
  C -.->|"Oxy về 0"| E["UI-34 Ngạt, chỉ co-op"]
  E -.->|"được cứu"| C
  E -->|"tự tới vùng thoát"| D
  E -.->|"hết giờ"| F["UI-35 chọn 1 món giữ"]
  C -.->|"Oxy về 0, chơi một mình"| F
  D -->|"từ 2 người"| G["UI-37 chờ cả nhóm"]
  F -->|"từ 2 người"| G
  G --> S["UI-39 tổng kết cả nhóm"]
  S --> A
  D -->|"một mình"| A
  F -->|"một mình"| A
  A -->|"pha Tối"| H["UI-38 chọn Giờ giao thương, đi đêm hoặc bỏ qua"]
  H -->|"Giờ giao thương"| I["UI-14 chọn Menu, nạp nguyên liệu"]
  I --> J["UI-40 và UI-46"]
  J --> K["UI-43 Báo cáo"]
  H -->|"Night Expedition"| B
  K --> L["UI-44 Ngủ"]
  H -->|"Bỏ qua"| L
  L --> A
```

Chơi một mình không qua UI-37 và UI-39: thoát hoặc thất bại xong là về UI-10. Từ 2 người, khi người cuối cùng xong chuyến thì cả nhóm vào UI-39, mỗi người bấm Tiếp tục để về trạm (Lead duyệt 2026-12-23).

Ready ở Cửa khí (D-UX-01, Lead duyệt 2026-12-23): bấm Sẵn sàng thì bảng cửa khí thu gọn lên HUD (HTR-05), người chưa Ready vẫn đi lại chuẩn bị. Người đã Ready mà đổi trang bị hoặc rời khu Cửa khí thì hủy Ready. Cả nhóm Ready mới đi (LOCKED D-EXP-65). Một mình thì xác nhận là đi luôn. Bỏ qua một pha cần cả nhóm đang online đồng ý (PROPOSED I-CFG-12): người đề nghị bấm, mỗi người còn lại thấy hộp nhỏ có Đồng ý và Không, một người bấm Không là hủy.

Ví dụ: buổi tối bạn muốn bán, bạn bấm Giờ giao thương ở UI-38, đồng đội thấy "Bình muốn mở bán" và bấm Đồng ý, cả hai sang màn chọn Menu.

### 2.4 Từng màn: ba câu và hành động chính

| ID | Ba câu | Hành động chính |
|---|---|---|
| UI-01 | Ở: màn mở đầu. Làm: chơi tiếp, thế giới mới, xem cách chơi, cài đặt, tham gia bạn (khi có co-op). Về: thoát game. | Chơi tiếp thế giới gần nhất |
| UI-02 | Ở: tạo thế giới mới. Làm: chọn một trong Việt, Niamh, Jonas, Mei, khi co-op chạy thì thêm đặt tên và số người (MVP 1 hoặc 2, ô 3 và 4 khóa). Về: Esc về menu chính, chưa tạo gì. | Bắt đầu |
| UI-04 | Ở: tìm thế giới của bạn. Làm: chọn bạn hoặc nhập mã. Về: Esc về menu chính. | Vào |
| UI-05 | Ở: cảnh tỉnh dậy hoặc cảnh người mới đến. Làm: xem, bấm một lần là bỏ qua cả cảnh (điện thoại: chạm là sang câu, bỏ cảnh bằng nút Bỏ qua, GD-185). Về: tự sang trạm. | Bỏ qua |
| UI-10 | Ở: Station Ember, cụm module một tầng quanh trung tâm kết nối. Làm: đi tới phòng theo mục tiêu, xem Kho, công thức, bản đồ và Sổ tay từ xa (LOCKED D-ST-08). Về: cửa khí để ra ngoài. | Đi tới mục tiêu hiện tại |
| UI-11 | Ở: Cửa khí trước chuyến. Làm: chọn 3 món cho Toolbelt, xem Oxy, kg túi và World Map, bấm Sẵn sàng thì bảng thu gọn lên HUD (D-UX-01). Host có nút Mời ra cạnh tên người chưa Ready (LOCKED D-GDD-06). Về: Esc đóng bảng khi chưa Ready, đã Ready thì bấm Bỏ sẵn sàng hoặc rời khu. | Ready |
| UI-12 | Ở: Kho chung không giới hạn. Làm: xem số lượng, kg, sao của mẫu sống, lọc và tìm. Về: Esc. | Tìm một món |
| UI-13 | Ở: Xưởng. Làm: thẻ Chế (tinh chế, vật tiêu hao, Bộ kích nguồn) chế hàng loạt được. Thẻ Nâng cấp gồm cả mua bốn món, giá Tally ghi ngay ở từng dòng, thiếu thì ghi thiếu bao nhiêu Tally và vật liệu gì. Craft Missing có xem trước cả chuỗi, không tự tinh chế ngầm (LOCKED D-ST-04, cách xác nhận PROPOSED I-CFG-08), xong ngay. Về: Esc. | Chế |
| UI-16 | Ở: thẻ Nâng cấp của Xưởng. Làm: xem chỉ số trước và sau, vật liệu và Tally, nâng cấp có hiệu lực ngay. Về: Esc hoặc đổi thẻ. | Nâng cấp |
| UI-15 | Ở: Shop ở Khoang liên lạc. Làm: mua linh kiện và vật tư có hạn theo ngày, giá cố định, không bán ngược. Về: Esc. | Mua |
| UI-17 | Ở: phòng đang hỏng. Làm: xem vật liệu cần, bấm xác nhận một lần, xem cảnh sửa ngắn. Về: Esc hoặc bước ra. | Sửa |
| UI-18 | Ở: khoang động cơ. Làm: xem giai đoạn, ba thứ còn thiếu (van, loot boss, vật liệu), lắp. Về: Esc. | Lắp giai đoạn |
| UI-19 | Ở: Sổ tay chung của nhóm. Làm: đọc theo mục Mục tiêu, Driftlife, Vật phẩm, Bản đồ, Công thức, Manh mối, Cách chơi (cách chia mục PROPOSED). Về: Esc. | Đọc mục tiêu |
| UI-38 | Ở: cuối buổi chiều. Làm: chọn Giờ giao thương, Night Expedition (sau tutorial) hoặc bỏ qua. Cảng còn chạy tạm thì có thêm nút "Sửa Cảng" cạnh Quay lại, mở màn sửa KH07 (PROPOSED, GD-166). Về: Esc quay lại trạm, chưa chọn gì. | Chọn một hoạt động |
| UI-44 | Ở: Buồng ngủ đông. Làm: Ready, lưu và sang ngày mới. Về: Esc bỏ Ready. | Ngủ |
| UI-21 | Ở: phòng nghiên cứu. Làm: đổi mẫu lấy bản thiết kế. Về: Esc. | Nghiên cứu |
| UI-22 | Ở: khoang sinh quyển. Làm: nuôi Driftlife. Về: Esc. | Cho ăn |
| UI-30 | Ở: ngoài không gian. Làm: bay, nhặt, khoan, mở container, bắn, bắt, chia Oxy, thoát. Về: Recovery Corridor hoặc Recall Beacon. | Bay |
| UI-31 | Ở: túi đang mở, thời gian vẫn chạy. Làm: xem kg, thả một món hay một phần chồng. Về: Tab hoặc Esc. | Thả món |
| UI-33 | Ở: bản đồ có Fog of War. Làm: xem phần đã khám phá, Recovery Corridor, đồng đội. Về: M hoặc Esc. | Xem vị trí |
| UI-34 | Ở: hết Oxy, còn đồng hồ ngạt. Làm: bay tới vùng thoát hoặc tới đồng đội để được chia Oxy. Về: tự đóng khi được cứu, thoát hoặc hết giờ. | Bay |
| UI-35 | Ở: chuyến thất bại. Làm: chọn đúng 1 đơn vị để giữ, xem thứ sẽ mất. Về: xác nhận. | Giữ món này |
| UI-36 | Ở: đã thoát an toàn. Làm: xem loot mang về. Về: Tiếp tục. | Tiếp tục |
| UI-37 | Ở: đã xong chuyến, nhóm còn người ngoài. Làm: theo dõi đồng đội, đổi người đang xem, không tương tác. Về: tự sang trạm khi cả nhóm xong. | Đổi người theo dõi |
| UI-39 | Ở: cả nhóm vừa xong chuyến, chơi từ 2 người. Làm: xem từng người Thoát hay Thất bại, mang về và mất gì, thấy đồ đã vào kho chung đúng một lần. Về: Tiếp tục. | Tiếp tục |
| UI-14 | Ở: cảng trước phiên. Làm: chọn loại sản phẩm, phẩm cấp và số lượng tối đa, xem nguyên liệu sẽ nạp. Cảng chạy tạm thì chỉ chọn được Bộ vá vỏ (đứng đầu), đầu màn ghi "Cảng còn hỏng, chỉ bán được Bộ vá vỏ" ngoài vùng cuộn, thẻ khác khóa. Về: Quay lại, chưa trừ gì. | Mở bán |
| UI-40 | Ở: cảng đang bán, thời gian chạy. Làm: lấy thành phẩm, giao đúng loại, bảo trì, phục vụ dịch vụ. Về: hết giờ thì sang báo cáo. | Giao hàng |
| UI-46 | Ở: UI nhỏ cạnh thiết bị hoặc tàu. Làm: thao tác bảo trì hoặc dịch vụ, có thể từ chối dịch vụ. Về: xong hoặc rời ra. | Làm thao tác |
| UI-43 | Ở: phiên bán vừa đóng. Làm: xem doanh thu, dịch vụ, uy tín, nguyên liệu mất. Cảng chạy tạm thì bỏ dòng Dịch vụ và Uy tín, thêm ô Tikko bán 1 bình Oxy mỗi tối, kể cả tối đầu, giá Shop 35 Tally, mua hoặc không (khi Shop mở thì bỏ). Về: Tiếp tục. | Tiếp tục |
| UI-50 | Ở: menu. Làm: tiếp tục, mời bạn, Sổ tay, cài đặt, về menu chính. Về: Esc. | Tiếp tục |
| UI-51 | Ở: cài đặt. Làm: chỉnh ba trang Hình ảnh, Điều khiển, Hỗ trợ, bản Unity thêm âm thanh và đổi phím. Về: Esc. | Chỉnh một mục |
| UI-52 | Ở: đổi phím. Làm: chọn hành động, bấm phím mới. Về: Esc. | Gán phím |
| UI-53 | Ở: thoại truyện. Làm: đọc, bấm một lần bỏ qua cả cảnh. Trong phiên bán chỉ là bong bóng. Về: màn trước. | Tiếp |
| UI-54 | Ở: hộp xác nhận. Làm: đọc hệ quả bằng số, chọn. Về: Esc là Quay lại. | Quay lại |
| UI-55 | Ở: cách chơi. Làm: xem bảng phím. Về: Esc. | Quay lại |

### 2.5 Năm trạng thái của từng màn

| ID | Trống | Đang tải | Bình thường | Lỗi | Đầy hoặc khóa |
|---|---|---|---|---|---|
| UI-01 | Chưa có bản lưu: thẻ "Bắt đầu" | Vòng quay khi đọc bản lưu | Thẻ "Chơi tiếp" ghi ngày, buổi, chương | "Không đọc được bản lưu", focus ở Thế giới mới | Chuyến đang dở: dòng cảnh báo trên thẻ |
| UI-02 | Không có | Đang dựng thế giới | Hai thẻ nhân vật | Tạo thất bại: thử lại | Đang có bản lưu thì hỏi ghi đè |
| UI-04 | "Chưa có bạn nào đang chơi" | Vòng quay khi nối | Danh sách bạn | "Mã sai hoặc hết hạn" | "Phòng đầy" |
| UI-05 | Không có | Tải cảnh | Cảnh đang chạy | Lỗi tải thì vào thẳng trạm | Không có |
| UI-10 | Ngày đầu chỉ Buồng ngủ đông, Cửa khí, Kho dùng được | Tải trạm | Phòng hỏng tối, phòng hoạt động sáng, mục tiêu trên phải | "Mất kết nối chủ phòng" | Phòng chưa mở hiện "Chưa mở ở chương này" |
| UI-11 | Chỉ có Plasma Tether và Mining Drill: ô còn lại để trống | Đang khởi hành | Toolbelt, Oxy, kg túi, tick Ready từng người, Ready xong thu gọn lên HUD | Người rớt mạng hiện "Giữ chỗ" | Đã dùng pha: ẩn nút |
| UI-12 | "Kho trống" | Không | Danh sách theo nhóm, mẫu sống theo loài và sao | Không | Không giới hạn nên không có trạng thái đầy |
| UI-13 | Chưa có công thức mở | Cảnh chế ngắn | Công thức, có đủ hay thiếu từng vật liệu | "Không đủ vật liệu" | Công thức chưa mở hiện "Chưa mở ở chương này" |
| UI-16 | Chưa có track nâng được | Không | Chỉ số trước và sau, giá | "Không đủ Tally" | Đã hết cấp hiện "Tối đa" |
| UI-15 | Chưa có hàng: "Shop chưa có hàng" | Không | Hàng, giá, còn lại hôm nay | "Không đủ Tally" | Hết hàng trong ngày hiện "Hết hàng hôm nay" |
| UI-17 | Không có phòng hỏng đang đứng: màn không mở | Cảnh sửa ngắn | Vật liệu cần và đang có | "Không đủ vật liệu" | Đang sửa thì nút khóa, chỉ một người bấm được |
| UI-18 | Chưa mở giai đoạn | Cảnh lắp | Ba điều còn thiếu | "Không đủ vật liệu" | Đã lắp hiện "Xong" |
| UI-19 | Chưa có manh mối | Không | Mục tiêu và mốc | Không | Mục chương sau ẩn |
| UI-38 | Chỉ còn Giờ giao thương và bỏ qua khi chưa mở đi đêm | Chờ đồng đội trả lời | Ba lựa chọn | Đồng đội bấm Không thì về lại lựa chọn | Khoang hãm xoay chưa sửa thì ô bán khóa. Sửa xong vòi hãm mà KH06, KH07 chưa cùng chạy thì vẫn bán được ở Cảng tạm |
| UI-44 | Không có | "Đang lưu" | Ai đã Ready | "Lưu lỗi, thử lại" | Không |
| UI-21 | "Chưa có mẫu" | Không | Mẫu và bản thiết kế | Không | "Hết bản thiết kế" |
| UI-22 | "Chưa có mẫu" | Không | Ô nuôi | Không | Sau MVP |
| UI-30 | Đầu chuyến: Cargo 0 kg | Chuyển cảnh ra ngoài | HUD mục 2.6 | "Mất kết nối" | Cargo đầy hiện "Đầy" |
| UI-31 | "Túi trống" | Không | Lưới theo nhóm | Thả món khi đang ngạt bị chặn: "Đang ngạt" | Tổng kg bằng giới hạn hiện "Đầy" |
| UI-33 | Đầu chuyến: chỉ vùng gần lối thoát và landmark đã biết | Đang đồng bộ | Vùng đã khám phá | "Mất tín hiệu" | Không |
| UI-34 | Không có đồng đội còn sống: vẫn đếm, tự bay tới vùng thoát | Không | Đồng hồ ngạt, hành động bị khóa | Đồng đội rớt mạng | Không |
| UI-35 | Không có loot: "Không có gì để mất" | Không | Danh sách để chọn 1 | Chọn chưa được lưu: thử lại | Vật nhiệm vụ ghi riêng, không mất |
| UI-36 | "Chuyến trống" | Đang chuyển về | Loot và kg | Không | Không |
| UI-37 | Không còn ai để xem thì tự sang trạm | Đang đổi người | Camera theo đồng đội | "Mất kết nối" | Không |
| UI-39 | "Chuyến trống" | "Đang nhập kho" | Mỗi người một khối: Thoát hay Thất bại, "Mang về" và "Mất" | "Lưu lỗi, thử lại" | Không |
| UI-14 | Kho không làm được sản phẩm nào: "Không đủ nguyên liệu" | Đang mở cảng | Menu và tổng nguyên liệu | "Không đủ nguyên liệu" | "Menu đầy" |
| UI-40 | Chưa có tàu: "Chờ tàu đầu tiên" | Không | HUD mục 2.7 | "Mất kết nối" | Đủ số lượng Menu của một loại hiện "Hết suất" |
| UI-46 | Không có yêu cầu: không mở | Không | Thao tác đang chạy | Thao tác hỏng: báo ngay tại chỗ | Người khác đang dùng: "Đang dùng" |
| UI-43 | Phiên không có đơn: các dòng bằng 0 | "Đang lưu" | Bảng tổng kết | "Lưu lỗi, thử lại" | Không |
| UI-50 | Không | Không | Danh sách lựa chọn | Không | Chơi nhiều người ghi "Thời gian vẫn chạy" |
| UI-51 | Không | Không | Danh sách thiết lập | Không | Không |
| UI-52 | Ô chưa gán "Chưa gán" | Không | Bảng phím | Phím trùng thì hỏi hoán đổi | Phím cố định ghi "Cố định" |
| UI-53 | Không | Không | Thoại | Không | Không |
| UI-54 | Không | "Đang lưu" | Hệ quả và hai nút | Không | Không |
| UI-55 | Không | Không | Bảng phím | Không | Không |

### 2.6 HUD ngoài không gian (UI-30)

Luật chơi của Oxy, ngạt, Cargo và Toolbelt nằm ở [nguoi-choi.md](nguoi-choi.md), bắt và boss ở [combat-driftlife.md](combat-driftlife.md), bản đồ ở [map.md](map.md). Ba phần tử luôn hiện: Oxy, Cargo, Toolbelt. Cộng thêm Minimap ở góc. Các phần tử còn lại chỉ hiện khi có việc.

| ID | Phần tử | Vị trí | Hiện khi | Nội dung và số | Tín hiệu không dựa vào màu |
|---|---|---|---|---|---|
| HUD-01 | Thanh Oxy | Trên trái | Luôn | Thanh cyan (chỉ của mình) và số Oxy hiện có trên tổng (360 bậc đầu, 480 sau một nâng cấp, từ bản 148). Không ước lượng thời gian còn hay Oxy để về (LOCKED D-EXP-05, D-EXP-49). Hao nhanh hơn thường thì có dấu "›" cạnh số mét (HUD-22) | Số, biểu tượng |
| HUD-21 | Cảnh báo ngưỡng Oxy | Trên HUD-01 và viền màn | Khi Oxy chạm ngưỡng | 50%: tam giác, cột Oxy có sọc và một tiếng báo. 25%: chữ "Oxy thấp", bốn góc màn viền vàng đứt nét, bíp lặp mỗi 1,5 giây. 10%: chữ "Sắp hết Oxy", viền màn đỏ theo nhịp, tối đa 3 lần mỗi giây, bíp lặp mỗi 0,7 giây, tiếng thở dốc. Cảnh báo lùi lại khi Oxy hồi qua ngưỡng. Ngưỡng PROTOTYPE, âm TBD | Chữ, âm, hình viền |
| HUD-03 | Cargo | Dưới HUD-01 | Luôn | "x / 30 kg" (40 sau nâng cấp, PROTOTYPE) kèm thanh. Đầy hiện chữ Đầy. Túi đầy không làm chậm và không tăng hao Oxy, chỉ không nhặt thêm (LOCKED D-EXP-02) | Số, chữ |
| HUD-05 | Toolbelt | Dưới giữa | Luôn | 4 ô cố định, ô đang cầm to hơn kèm phím 1 đến 4. Ô 1 là Plasma Tether, không có số đạn. Vũ khí phụ hiện số đạn còn lại, hết đạn gạch chéo ô và chữ "Hết đạn". Không thanh nhiệt hay năng lượng | Số phím, số đạn, gạch chéo |
| HUD-15 | Bình Oxy mang theo | Cạnh HUD-01 | Khi có bình hoặc đã dùng bình | Số bình còn (tối đa 2 mỗi chuyến) và "Còn hồi được {n} Oxy" theo trần tổng 25% (REFERENCE). Đạt trần hiện chữ riêng. Đang giữ phím dùng có vòng 1,5 giây (REFERENCE) | Số, vòng |
| HUD-19 | Minimap | Trên phải | Luôn | Vùng đã khám phá quanh người chơi, Recovery Corridor khi trong khung, đồng đội, Beacon và POI đã phát hiện, Landmark đã biết. Không đánh dấu tài nguyên hay sinh vật thường, không chỉ đường (LOCKED D-EXP-49). Bán kính và tỷ lệ TBD-10 | Hình riêng từng loại dấu |
| HUD-07 | Đồng đội | Mép trái | Từ 2 người | Mỗi người một hàng: hình slot (▽ ○ □ ◇), tên, thanh Oxy nhỏ, tất cả theo màu slot, trạng thái: Ngạt kèm đồng hồ vòng, Đang được chia Oxy, Đã thoát, Đã chết, Giữ chỗ | Hình slot, chữ trạng thái |
| HUD-06 | Chỉ báo ngoài màn | Mép màn | Khi nguồn ở ngoài khung hình | Đồng đội (hình slot, đang ngạt thêm biểu tượng ngạt), ping, đòn sắp đánh và hazard đang tới. Không có mũi tên mép màn về tài nguyên, lối thoát, Ember hay Beacon (LOCKED, Lead duyệt 2026-12-23). Hướng về khi Oxy từ 50% là HUD-23, ở cạnh người | Hình riêng từng loại |
| HUD-23 | Dấu chỉ về | Cạnh người | Oxy từ 50%, ngoài không gian | Một mũi chỉ về cửa Ember hoặc Beacon gần hơn, đổi màu ở 25% và 10% (mục "Dấu chỉ về") | Nhịp nháy hoặc cỡ, hình đích |
| HUD-20 | Phản hồi đang bắt | Quanh con vật đang giữ | Khi Plasma Tether đang bắt | Xem bảng trạng thái bên dưới. Không minigame tách rời, không thanh năng lượng (LOCKED D-EXP-15, D-EXP-20) | Nét liền, nét đứt, rung, chữ, âm |
| HUD-09 | Thông báo nhặt | Phải | Khi nhặt | Tối đa 3 dòng, gộp loại, kèm kg cộng thêm. Không đủ kg thì hiện "Đầy kg" ngay trên vật | Chữ |
| HUD-10 | Lời nhắc thao tác | Cạnh nhân vật | Khi có đích tương tác | Phím theo thiết bị và động từ ngắn. Node quá cứng so với dụng cụ hiện "Cần dụng cụ tốt hơn" (LOCKED D-EXP-12). Cửa khóa chìa hiện "Cần {tool} để mở" | Chữ, glyph phím |
| HUD-14 | Vòng thao tác giữ | Quanh nhân vật | Khi giữ mở container, kéo, chia Oxy, trao đồ, lấy Oxy, bắt tay, kích Recall, dùng bình | Vòng đầy dần, chữ nêu cách hủy | Vòng, chữ |
| HUD-11 | Tên khu và môi trường | Trên giữa | Qua ranh khu | Tên khu hiện 2 giây | Chữ |
| HUD-13 | Mục tiêu | Dưới Minimap | Chương 1 | Một dòng mục tiêu hiện tại của Sổ tay | Chữ |
| HUD-22 | Quãng cách tới trạm | Cạnh HUD-01 | Ngoài không gian, ẩn trong Cinder | Hình cửa khí và "{n} m". 1 u là 1 m, làm tròn 5 m, đo đường thẳng tới cửa khí. Không ước lượng Oxy để về (LOCKED D-EXP-05, D-EXP-49). Hướng về xem HUD-23. Co-op: mỗi người thấy số của mình | Hình, số |
| HUD-08 | Số ping còn | Dưới phải | Khi có ping đang hiện | "Ping {n}" | Chữ |
| HUD-16 | Bánh ping | Quanh nhân vật | Khi giữ phím ping | Bốn ô có biểu tượng và chữ. Thả mà chưa chọn là hủy. Không dừng thời gian | Biểu tượng, chữ |

```
1280x720, lề an toàn 64 x 36 px
+----------------------------------------------------------------------+
| HUD-21 Oxy thấp                                      HUD-19 [minimap] |
| HUD-01 OXY [########......] 187/360   HUD-15 bình x2                  |
| HUD-03 CARGO [######....] 18/30 kg    HUD-11 Vành đai ngoài          HUD-13 Sửa Khoang hãm xoay |
| HUD-07 (o) An  [####.] 61                                HUD-09 +2 kg |
|        (^) Bo  NGẠT (vòng)                                            |
|                          (con vật + vòng bắt HUD-20)                  |
|                          HUD-10 "E Nhặt"                              |
|  HUD-06 chỉ báo mép                                                   |
|                   HUD-05 [1 Tether][2 Drill][3 ...][4 ...]   HUD-08   |
+----------------------------------------------------------------------+
```

Trạng thái phản hồi khi đang bắt (HUD-20). Tê liệt không vẽ vòng của HUD-20: thời gian còn lại đọc trên lục giác năng lượng quanh con vật, mất dần từng cạnh, thẻ chữ "Tê liệt" giữ nguyên (PROPOSED, GD-121). Ngưỡng sao, thời gian bám và Grace Period lấy từ config, số TBD-12.

| Trạng thái | Kích hoạt | Người chơi thấy và nghe | Kết thúc |
|---|---|---|---|
| Đang giữ ổn định | Tether đang bắn trúng loài bắt được, ngắm và tầm hợp lệ | Vòng tiến độ nét liền đầy dần quanh con vật, tiếng kéo đều. Số sao đoán qua ba mức vết thương trên con vật (PROPOSED ở combat-driftlife.md), vòng không hiện sao trước (câu hỏi 2) | Đầy vòng, hoặc lệch |
| Lệch trong Grace Period | Lệch ngắm hoặc quá tầm | Vòng chuyển nét đứt và rung, chữ "Giữ lại!", tiếng đổi cao độ. Vòng tiến độ đứng yên | Chỉnh lại kịp thì về ổn định |
| Sắp thoát | Phần cuối của Grace Period | Vòng co lại, nhịp bíp nhanh, chữ "Sắp thoát" | Thoát, hoặc kéo lại được |
| Thoát | Hết Grace Period | Vòng vỡ, chữ "Thoát", phải bắn lại | Sau 1 giây ẩn |
| Bắt được | Đầy vòng | Con vật thu vào, thẻ nhỏ hiện tên, 1 đến 3 sao và kg cộng vào Cargo | Sau 2 giây ẩn |
| Chết trước khi bắt | HP về 0 | Tiếng khác hẳn, thẻ "Mẫu chết", không có sao | Mẫu rơi ra, nhặt tay |
| Không bắt được | Loài hoặc cấp dụng cụ không đủ | Vòng gạch chéo, chữ "Chỉ gây sát thương" | Khi ngừng bắn |
| Tê liệt | Trúng Stasis Gun | Vòng sáng cạn dần quanh con vật, dấu riêng khi miễn nhiễm. Loài nhỏ bắt tay được hiện lời nhắc "Giữ E bắt" | Hết giờ tê liệt |

Ví dụ: bạn đang giữ Skitter Ray, nó ngoặt gấp, vòng rung và chuyển nét đứt. Bạn bẻ chuột theo kịp, vòng liền lại và bắt được 2 sao.

Trạng thái ngạt và Chia Oxy (chỉ co-op, LOCKED D-EXP-06, D-EXP-60, khung K27 và C6):

- Người ngạt: đồng hồ vòng lớn giữa màn (mốc 12 giây REFERENCE), viền tối, ba biểu tượng vũ khí, Dash, bình Oxy và Recall Beacon bị gạch. Dòng chữ "Tới đồng đội hoặc vùng thoát".
- Đồng hồ chỉ dừng khi Oxy đang thật sự chảy sang. Khi đó đồng hồ đổi sang biểu tượng tạm dừng, thanh Oxy của người ngạt đầy lên, có vạch mốc thoát ngạt (30 Oxy, REFERENCE, TBD-05).
- Người cho: giữ phím Chia Oxy trong tầm (1,5 u, REFERENCE), hai thanh Oxy hiện cạnh nhau, một thanh giảm một thanh tăng (10 Oxy mỗi giây, REFERENCE). Chạm mức giữ lại của người cho (20 Oxy, REFERENCE) thì dừng và hiện "Không còn đủ để chia".
- Thả phím, ra khỏi tầm hay đủ mốc thì dừng chia. Đủ mốc thì người ngạt trở lại chơi, có 2 giây bảo vệ (REFERENCE) hiện viền sáng.
- Hết đồng hồ: người đó chết, sang UI-35 rồi UI-37, camera theo đồng đội còn sống, không tương tác (LOCKED D-EXP-57).

Boss: không thanh HP, không bộ đếm, không bảng phase hay số neo đã phá trên HUD (LOCKED D-EXP-30, Lead duyệt 2026-12-23). Tiến độ đọc bằng điểm neo vỡ, vết thương, animation, âm và đổi hành vi. Yêu cầu art ở [combat-driftlife.md](combat-driftlife.md).

#### Dấu chỉ về (HUD-23, GD-208, LOCKED Lead 2026-12-30, bản 161)

Lead nới luật "không chỉ đường về". Vẫn LOCKED: không hiện Oxy cần để về, không vẽ đường đi.

| Việc | Luật |
|---|---|
| Hiện | Ngoài không gian, Oxy từ 50% trở xuống. Oxy hồi lên trên 50% thì tắt |
| Chỉ tới | Đường thẳng tới cửa Ember (cửa tròn dưới sàn bến, hình đang phác), trong dấu là hình cửa. Có Beacon đã phát hiện và gần hơn cửa (đo thẳng) thì chỉ Beacon, trong dấu là hình Beacon |
| Chỗ đặt | Một thẻ nhỏ có một mũi nhọn (tờ art-gd208-cong.png, Lead duyệt), quay quanh người mình theo hướng tính trên màn hình. Cách tâm người 70 px ở 750 x 260, đè HUD thì trượt vào gần người, không gần hơn 44 px. Không nằm ở mép màn |
| Màu và nhịp | 50%: cam, nháy 1 lần mỗi giây. 25%: vàng, 2 lần. 10%: đỏ hồng, 3 lần. Nháy giữa 60 và 100% độ đậm, không mờ hơn. Hình giữ một, nhịp nhanh dần để đọc được không cần màu |
| Tắt khi | Đích đang chỉ đã nằm trong khung hình, trong xác Cinder (đường thẳng xuyên tường, gồm trận Scrapmaw), đang ngạt hoặc hết Oxy, đang giữ bám (HUD-20) |
| Co-op | Mỗi người chỉ thấy dấu theo Oxy của mình. Đồng đội vẫn theo HUD-06 |
| Giảm chuyển động | Không nháy, dấu to dần theo mức: 100%, 115%, 130% |
| Màn 750 x 260 | Dấu cỡ 44 px, không đè thanh Oxy, ô nhiệm vụ, Minimap, Toolbelt hay hai cần. Trùng lời nhắc HUD-10 thì lời nhắc nằm trên |
| Bài dạy | Mũi tên bài dạy đang chỉ về cửa (T09) thì chỉ giữ một dấu. T62 nói luôn về dấu này |

### 2.6b Đọc hình khi có lớp sâu (LOCKED D-MAP-01)

Lớp che phía trước có thể che kẻ địch ngoài pha tấn công. Luật lớp và mọi tham số nằm ở [do-sau-thi-giac.md](do-sau-thi-giac.md), file này chỉ quy định phần UI phải vẽ đè lên lớp che.

| Phần tử | Luật UI | Tín hiệu không dựa vào màu |
|---|---|---|
| Người chơi và đồng đội bị che | Viền nét đứt màu slot kèm hình slot trên đầu | Hình slot, nét đứt |
| Kẻ địch bị che, chưa ra đòn | Không viền, bị che thật | Không có |
| Kẻ địch bị che đang ra đòn | Dấu nguồn đòn: vòng nét đứt quanh kẻ địch từ đầu pha báo trước tới hết pha đánh | Biểu tượng mức đòn |
| Vùng và hướng báo đòn | Luôn vẽ đè | Viền nét đứt, biểu tượng mức đòn |
| Hazard, objective, tương tác thiết yếu, đồng đội đang ngạt và lời nhắc cứu | Luôn đọc được | Hình, chữ |
| Loot thường, node thường | Bị che thật, không viền | Không có |
| Lối thoát | Vùng thoát của Recovery Corridor và Beacon đã phát hiện là tương tác thiết yếu, luôn đọc được | Hình cột sáng |

Vị trí mọi HUD không đổi theo lớp sâu. Dấu báo tương tác và vòng slot không dùng cho vật trang trí của các lớp ngoài lớp chơi.

### 2.6c World Map và Minimap (LOCKED D-EXP-49)

- Mở bằng M (hoặc từ UI-11). Thời gian vẫn chạy khi đang ngoài không gian.
- Hiện: Recovery Corridor, ranh zone, đồng đội, Landmark đã biết, Beacon và POI sau khi phát hiện, map nhánh đã thấy lối vào.
- Không hiện: tài nguyên, sinh vật thường, đường đi, ước lượng Oxy.
- Fog of War chỉ nằm trên bản đồ, không che màn chơi. Cả nhóm chia sẻ phần đã khám phá.
- Sang chuyến mới: địa hình và nội dung động bị xóa, Landmark cố định đã biết giữ lại.
- Câu tả tiếng Việt (GDM chốt lại 2026-12-24): chỉ hiện ở vùng đang đứng và ở chỗ đang trỏ chuột hoặc phím chọn tới. Vùng khác đã vào, hẻm, ngách, cụm mốc chỉ hiện tên. The Keel xếp cùng cụm mốc lớn, hiện khi đã tới gần thân khối (ngưỡng ở `map.md`, bảng hiện trên bản đồ).
- Viền map nét đứt mờ luôn thấy trên sương, để biết còn bao nhiêu chỗ chưa tới.
- Đánh dấu tay, bán kính mở fog và tỷ lệ Minimap: TBD-10.

### 2.7 Cảng và trạm (UI-14, UI-40, UI-46, UI-43, UI-10)

Luật Giờ giao thương ở [tram-va-cang.md](tram-va-cang.md), giá và Tally ở [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md). Cảng có 3 dock chữ U đối diện Fabricator và khu bảo trì (LOCKED D-TRADE-22). Camera giữ cả cảng trong một khung nếu khả thi (REFERENCE R05 mục 7).

| ID | Phần tử | Vị trí | Nội dung và số | Tín hiệu không dựa vào màu |
|---|---|---|---|---|
| HCH-01 | Thời gian phiên | Trên giữa | "Còn {m}:{s}" (phiên 300 giây, REFERENCE). Qua giây 225 (tàu ngừng đến, REFERENCE) thêm chữ "Ngừng nhận tàu". 10 giây cuối nhấp nháy tối đa 1 lần mỗi giây | Số, chữ, tiếng đếm |
| HCH-02 | Tally phiên | Trên phải | Tally kiếm được trong phiên, cộng ngay khi giao hoặc xong dịch vụ | Đồng Tally bay từ tàu lên ô tiền, mỗi đồng một tiếng (GD-199) |
| HCH-06 | Đơn trên tàu | Trên mỗi tàu ở dock | Bong bóng: biểu tượng sản phẩm, phẩm cấp (1 đến 3 sao hoặc dấu mẫu chết), thanh kiên nhẫn. Kiên nhẫn bắt đầu khi tàu đặt đơn (LOCKED D-TRADE-05). Chỉ có vạch, không ghi số giây, cả điện thoại lẫn máy tính (LOCKED, Lead 2026-12-30) | Hình sản phẩm, sao, thanh đổi hình ở 50% và 25% (PROPOSED) |
| HCH-18 | Yêu cầu dịch vụ | Cạnh bong bóng | Biểu tượng Nạp năng lượng, Vá vỏ hoặc Chẩn đoán. Trước giao dùng chung thanh đơn chính, sau giao có thanh riêng (LOCKED D-TRADE-18). Thẻ dịch vụ chỉ có vạch, không ghi số giây (LOCKED, Lead 2026-12-30). Đồng hồ phiên HCH-01 giữ nguyên. Chỉ một yêu cầu mỗi lúc (LOCKED D-TRADE-17) | Hình riêng từng dịch vụ |
| HCH-13 | Fabricator | Trên máy | Sản phẩm đang chế, vòng tiến độ, hàng đợi theo thứ tự đơn (một máy, một sản phẩm mỗi lúc, LOCKED D-TRADE-02, D-TRADE-04). Trạng thái dừng ghi rõ lý do | Vòng, chữ lý do |
| HCH-14 | Thành phẩm chờ lấy | Quầy cạnh máy | Sản phẩm đã xong, kèm phẩm cấp. Số ô chờ TBD (baseline thử 3, REFERENCE) | Hình, sao |
| HCH-05 | Đang cầm | Trên đầu nhân vật | Một đơn vị, không giảm tốc (PROPOSED theo R05) | Hình sản phẩm |
| HCH-04 | Menu còn lại | Trái | Mỗi loại: còn bao nhiêu suất nhận đơn trên số lượng đã chọn, giữ chỗ khi nhận đơn và trả lại khi đơn hủy (LOCKED D-TRADE-10). Hết thì chữ "Hết suất" | Số, chữ |
| HCH-15 | Khoang chất thải | Cạnh khu bảo trì | Vạch đầy. Từ 70% (`Waste.WarningThreshold`, PROTOTYPE) đổi hình và chữ "Gần đầy", đầy thì tam giác trên khay, bảng máy ghi "Khay đầy" | Vạch, chữ |
| HCH-16 | Nhiệt Fabricator | Cạnh máy | Vạch nhiệt của máy. Nóng thì máy chạy chậm và chữ "Máy nóng", quá nhiệt thì dừng và chữ "Quá nhiệt" | Vạch, chữ, khói |
| HCH-17 | Trạng thái dock | Trên mỗi dock | Chỉ hiện khi dock chưa dùng được: "Dock n: chưa sửa", "Dock n: khóa cập kẹt". Có tàu hay trống thì nhìn là thấy, không ghi chữ. Chữ nằm dưới người chơi | Biểu tượng khóa |
| HCH-11 | Lời nhắc thao tác | Cạnh nhân vật | "E Lấy", "E Giao", "Giữ E Nén", "Giữ E Làm mát", "Giữ E Reset", "R Từ chối" | Chữ, glyph |
| HCH-09 | Tally của nhóm | Trên phải ở UI-10 | Số Tally chung | Số, đồng Tally |
| HCH-10 | Sơ đồ trạm thu nhỏ | Góc phải ở UI-10 | Cụm module, phòng hỏng, người chơi | Hình phòng |

#### Món hai nguyên liệu (UI-14, HCH-13, GD-183, PROPOSED)

Ảnh: `ux/wireframe-png/nguyen-lieu/`, dựng bằng `ux/ve-nguyen-lieu.py`. Hình món trong ảnh là hình kiện cũ đứng tạm. Không thêm câu giải thích.

| Chỗ | Hiện gì |
|---|---|
| Thẻ món (Làm được, Menu) | Hình món, tên, giá, mỗi nguyên liệu một ô gồm hình và "×n" cho một suất. Điện thoại ghi giá bằng số dưới hình món |
| Món có Driftlife | Mỗi mức sao đang có mẫu là một thẻ riêng (như đang chạy), sao đặc vẽ dưới hình Driftlife trong ô. Mẫu chết giữ dấu "✕ Chết" ở chỗ của sao, trên cả thẻ và ô Sẽ nạp. Sẽ nạp tách ô theo loài và sao |
| Thành phẩm tồn | Số nhỏ ở góc hình món. Tồn dùng trước, ô nguyên liệu chỉ tính phần phải chế. Dòng "Dùng {n} có sẵn" giữ ở Sẽ nạp |
| Sẽ nạp | Mỗi nguyên liệu một ô "cần/có", cộng dồn cả menu. Hai món chung nguyên liệu vào cùng một ô. Quá 8 ô thì cuộn |
| Động cơ giai đoạn 1 chưa lắp (G11b) | Ô Mảnh vỏ và Quặng sắt rộng hết hai cột, bên phải số ghi "còn cần cho động cơ" |
| Món chưa chọn, không đủ một suất | Hình món mờ, ô nguyên liệu thiếu viền đỏ, số đỏ, dấu "!", nút + tắt |
| Món đã chọn, hết để thêm (hết cả tồn) | Ô nguyên liệu đã hết nền xám viền đậm, nút + tắt. Không đỏ, không "!" vì menu vẫn đủ |
| Menu vượt kho (menu chọn sẵn mà kho đã đổi) | Ô ở Sẽ nạp đỏ, có "!", Mở bán tắt |
| Menu đủ 4 loại | Đầu màn ghi "Menu 4/4 loại". Thẻ món loại khác khóa: ổ khóa kèm "Đủ 4 loại", giữ tên và giá |
| Cảng chạy tạm | Bộ vá vỏ đứng đầu. Dòng đầu màn "Cảng còn hỏng, chỉ bán được Bộ vá vỏ", ngoài vùng cuộn. Thẻ món khác khóa: ổ khóa kèm "Sửa xong cảng", giữ tên và giá. Đủ suất tối đa thì nút + tắt. Máy tính không vẽ ba "Ô trống", chỉ còn một ô khi Menu chưa có món. Dòng "Còn thiếu {n} {vật liệu} để {việc}" giữ ở Sẽ nạp (G85) |
| Phiên hướng dẫn | Một thẻ Bộ vá vỏ, số lượng 1, không có − +. Mở bán luôn bật vì Tikko mang theo nếu kho thiếu |
| Fabricator lúc bán | Hình món đang chế (không kèm nguyên liệu), vạch tiến độ, nhiệt, chất thải, hàng chờ bằng hình món 28 px trở lên. Không có trạng thái thiếu vì đã nạp đủ |

- Nút + tính theo phần kho còn lại sau cả menu cộng tồn, không tính riêng từng món.
- Đổi suất một món làm suất tối đa của món khác tụt: hình nguyên liệu chung nháy một nhịp (viền hổ phách 0,6 giây) cùng lúc ở hai thẻ và ở Sẽ nạp. Hết nhịp thì món nào không thêm được nữa giữ ô xám. Bật "Giảm chuyển động" thì viền đứng yên 1 giây, không nháy. Ảnh: `962-tut-suat.png`.
- Điện thoại (962x325): thẻ món 303x61, hai cột, cuộn dọc, ba hàng thấy được. Ô hình nguyên liệu 22 px, số 14. − + và số nằm trên thẻ. Cột phải 256 px là Sẽ nạp (hai cột ô, tối đa 8) và Mở bán. Quay lại ở dưới lưới.
- Máy tính: giữ ba cột đang chạy, thêm ô nguyên liệu vào thẻ, "Sẽ nạp" đổi từ "x32" sang ô hình "cần/có".

#### Hình kiện hàng ở cảng (HCH-04, 05, 06, 14, GD-180, PROPOSED)

Cỡ và vị trí không phụ thuộc món (hình và tên món sẽ đổi ở GD-183, giữ tên file). Mọi chỗ chỉ thành phẩm dùng chung một hình CGO của món đó: thẻ đơn, quầy, đang cầm, ô cất, menu còn lại. Không dùng biểu tượng nguyên liệu thô.

| Chỗ | Cỡ điện thoại 962x325 | Cỡ máy tính 1920x1080 |
|---|---|---|
| Thẻ đơn | 44 px | 72 px |
| Menu còn lại | 30 px | 64 px |
| Quầy, đang cầm, ô cất | 28 px | 56 px |
| Sao trên thẻ | 16 px | 26 px |
| Sao ở quầy, đang cầm, ô cất | 9 px, dưới hình | 16 px, dưới hình |

- Sao chỉ có ở hàng làm từ Driftlife: vẽ 1 đến 3 sao đặc màu hổ phách, không vẽ sao rỗng, không viết số "3★". Hàng vật liệu không có sao. Mẫu chết giữ dấu "✕ Chết".
- Sao luôn vẽ trên cùng, ô bên cạnh không che được.
- Menu còn lại: tối đa 4 dòng (G7), mỗi dòng có hình, tên món và số còn (mục 2.13). Hết suất thì hình mờ, chữ "Hết suất" thay số, giữ tên món ở cả hai cỡ (máy tính đặt chữ dưới tên). Từ bản 152 điện thoại đổi sang hàng ngang chỉ có hình và số (GD-190).
- Thanh kiên nhẫn trên thẻ giữ luật HCH-06 (đổi hình ở 50% và 25%), ảnh chỉ phác.
- Tàu vội: máy tính giữ dòng "Dock {n}: Tàu vội" trên thẻ đơn. Điện thoại không thêm chữ, đặt dấu đồng hồ bấm giờ 16 px ở góc phải trên của thẻ.
- Ảnh trước và sau: `ux/wireframe-png/kien-hang/`, dựng bằng `ux/ve-kien-hang.py`.

| ID | Phần tử | Vị trí | Nội dung và số | Tín hiệu không dựa vào màu |
|---|---|---|---|---|
| HTR-01 | Xác nhận cả nhóm | Giữa trên | Danh sách người online kèm tick. Ai chưa Ready hiện tên, host thấy thêm nút Mời ra (LOCKED D-GDD-06). Một mình thì bỏ qua hộp này | Tick, chữ |
| HTR-02 | Đồng hồ buổi | Góc trên trái, chỉ trong trạm, thay chữ "pha Tối" cạnh tên trạm | Mặt tròn ba múi và biển "Ngày {n}", chi tiết ở mục "Đồng hồ buổi" ngay dưới | Múi đang ở sáng, có viền kem và kim chỉ vào |
| HTR-03 | Đã lưu | Góc dưới phải | "Đã lưu" sau mỗi điểm tự lưu (khung K23) | Chữ, biểu tượng |
| HTR-04 | Trạng thái phòng | Trên cửa phòng | Hỏng, Cần người phụ trách, Hoạt động | Biểu tượng khóa, ánh sáng |
| HTR-05 | Ready thu gọn | Dưới mục tiêu ở UI-10 | Số người Ready trên số online, tên từng người theo màu slot, host có nút Mời ra. Hiện từ lúc có người Ready tới khi cả nhóm đi (D-UX-01) | Tick, hình slot, chữ |

#### Thẻ cảng gọn trên điện thoại (HCH-06, HCH-18, GD-190, PROPOSED, bản 152)

Chỉ màn chạm, máy tính và luật bán giữ nguyên. Thay thẻ đơn và thẻ dịch vụ rời bằng một nhãn mỗi tàu. Wireframe: `ux/wireframe-png/cang-gon/` (750, 667), dựng bằng `ux/ve-cang-gon.py`. Số là px màn thật.

| Phần | Luật |
|---|---|
| Nhãn nhỏ (mặc định) | 52 x 50, ngay dưới tàu, đuôi chỉ lên tàu, kiểu bong bóng Tikko (606f23c7). Hình món 34, vạch kiên nhẫn 40 x 5. Không tên, không số giây |
| Sao, mẫu chết | Món có đòi phẩm cấp: sao đặc 8 px trên vạch, mẫu chết dấu ✕ (giữ HCH-06) |
| Dịch vụ | Một đĩa 22 ở góc trên phải nhãn, hình riêng từng dịch vụ. Đã nhận thì đĩa tô đặc cam. Không chữ |
| Tàu vội | Đồng hồ bấm giờ 16 ở góc trên trái, như đang chạy |
| Thẻ đủ | Chỉ một, của tàu người chơi đang trong tầm thao tác (cùng ngưỡng `isNear` đang dùng cho nhãn sàn). Không ở gần tàu nào thì không mở thẻ nào. Hai tàu cùng trong tầm: tàu gần hơn, chỉ đổi khi tàu kia gần hơn ít nhất 1 u |
| Nội dung thẻ đủ | 200 x 64, thay nhãn của tàu đó: hình món 32 và hình dịch vụ ở cột trái. Cột phải ba dòng: tên món cùng "+20" và đồng Tally, vạch kiên nhẫn, tên dịch vụ và điều kiện ("Vá vỏ, 2 điểm hở", "Chẩn đoán, được mời"). Chữ 14 |
| Chỗ đặt nhãn và thẻ | Nằm trọn trong vùng an toàn (tai thỏ bên trái hay bên phải), không đè nút bên phải, cần, HUD, hàng Menu, dòng hướng dẫn, người chơi, quầy, máy. Nhãn ngay dưới tàu. Thẻ lấy chỗ trống đầu tiên quanh tàu: dưới, trên, trái, phải (dùng `neKhung` đang có) |
| Menu còn lại | Một hàng ngang cao 28 sát đáy, ngay bên phải vùng cần trái, mỗi món một hình 24 và "còn/chọn", tối đa 4 món, cả hàng rộng không quá 216. Hết suất thì hình mờ, chữ "Hết" thay số. Máy tính giữ cột cũ |
| Dòng hướng dẫn ở đáy | Đứng bên phải hàng Menu, hẹp thì xuống hai dòng |
| Nút bên phải, màn cao dưới 300 | Nút việc đáy cách mép dưới lề + 68, Từ chối lề + 128 (chỗ cũ lề + 143 và + 203 đẩy Từ chối ra ngoài mép trên, đè Tạm dừng) |
| Kiểu nhãn và thẻ | Nền xanh đậm, bo 12, đuôi tam giác liền thân như bong bóng Tikko |
| Kiên nhẫn | Vạch đổi ở 50% (cam) và 25% (đỏ). Từ 25%: viền đỏ, dấu "!", rung ngang 2 px 2 lần mỗi giây. "Giảm chuyển động" thì không rung |
| Sau khi giao, dịch vụ còn chạy | Nhãn chỉ còn hình dịch vụ 34 và thanh riêng của dịch vụ (D-TRADE-18) |
| Tàu đang có bong bóng Tikko | Bong bóng thay nhãn, một tàu một popup (GD-186) |

Tiêu chí kiểm (750 x 260 và 667 x 375, ba tàu, ba dịch vụ):

| # | Đạt khi |
|---|---|
| 1 | Nhãn, thẻ, nút không đè nhau, không đè HUD, người chơi, quầy, máy, hàng Menu, dòng hướng dẫn. Tất cả nằm trong vùng an toàn, thử tai thỏ 47 px ở cả hai bên |
| 2 | Người chơi đứng xa cả ba tàu: không thẻ đủ nào mở. Đứng cạnh một tàu: đúng một thẻ, nằm trọn trong màn |
| 3 | Tổng diện tích nhãn và thẻ không quá 15% màn |
| 4 | Trước khi bấm Nhận đã thấy tên dịch vụ, điều kiện và số Tally |
| 5 | Một người chưa đọc spec nhìn bảy nhãn ở cỡ thật gọi đúng cả bảy món khác nhau |
| 6 | Ở 25% nhận ra được khi ảnh chuyển xám (nhờ "!" và độ dài vạch) |
| 7 | Máy tính không đổi |

#### Khung thoại trên điện thoại (UI-53, UI-05, GD-185, PROPOSED, bản 149)

Chỉ màn chạm thấp (`html.cham .ui-goc.dt-may`), máy tính giữ nguyên. Số là px màn thật (nhân `var(--px)` khi đặt trong khung 1920). Câu, giọng và thứ tự không đổi. Ảnh: `ux/wireframe-png/thoai-dt/`, dựng bằng `ux/ve-thoai-dt.py` (nền trong ảnh là nền mượn).

| Phần | Số |
|---|---|
| Khung lời | Sát đáy, cách đáy 8, cách hai mép 32 hoặc lề an toàn nếu lớn hơn. Cao 116. Nền giấy, viền cam 3, bo 14 |
| Chân dung | Rộng 148, cao tối đa 190, chạm đáy màn, mép ngoài trùng mép khung, cắt dưới vai. Việt và Niamh bên phải, người khác bên trái |
| Lời | Cỡ 17, dòng 24, tối đa hai dòng. Chừa 160 phía chân dung, 20 phía kia. Canh trái cả hai bên |
| Biển tên | Kiểu đang có, cỡ 15 đậm, cao 28, cưỡi mép trên khung, nằm đầu vùng chữ (người bên phải thì cuối vùng chữ) |
| Dấu sang câu | Tam giác cam 14 x 9, góc dưới phải vùng chữ, thay nút "Tiếp" và "Xong". Nháy mờ 100% và 35%, chu kỳ 1 giây. "Giảm chuyển động" thì đứng yên |
| Chống chạm đúp | Câu mới hiện thì 0,4 giây đầu không nhận chạm, hết 0,4 giây mới hiện dấu |
| Sang câu | Chạm bất kỳ đâu trừ Bỏ qua. Câu cuối chạm là đóng |
| Bỏ qua | Góc trên phải, 88 x 48, cách mép trên 8 (hoặc lề an toàn), chữ 14, không ghi Esc. Kiểu nút giấy của điện thoại |
| Khoảng im trong cảnh (GD-175) | Ẩn khung lời và biển tên, không nhận chạm, như đang chạy |
| Không có chân dung (Trạm Ember) | Bỏ chân dung, chừa 20 hai bên |
| Cảnh tỉnh dậy (UI-05) | Giữ tranh và dải phụ đề, cao tối đa 40% màn. Phụ đề cỡ 17, tối đa hai dòng, cùng dấu sang câu và chống chạm đúp. "Bỏ qua" lên góc trên phải, "Tắt gợi ý" đứng bên trái nó. Trên điện thoại chạm là sang câu, không bỏ cả cảnh |

#### Đồng hồ buổi và quãng cách (HTR-02, HUD-22, GD-178, GD-179, PROPOSED)

Lead 2026-12-29 chọn mặt đồng hồ ba múi và chỉ hiện trong trạm. Ra ngoài (kể cả Cinder) đồng hồ ẩn, chỗ đó không đặt gì thay, thanh Oxy và dòng mục tiêu giữ chỗ cũ. Hình: `ux/wireframe-png/hud-buoi/` và `ux/wireframe-png/quang-cach/`.

Đồng hồ: mặt tròn đường kính 56 (962x325), vành thép đinh tán, ba múi đều. Múi Sáng bên trái (mặt trời mọc), Chiều bên phải (mặt trời), Tối phía dưới (trăng). Biển "Ngày {n}" đóng ở đáy vành. Hình, thứ tự lớp và góc kim ở `ban-giao/art/hud-buoi.md`.

| Trạng thái múi | Cách hiện |
|---|---|
| Đang ở | nền sáng, viền kem, hình đậm và to hơn, kim chỉ vào |
| Hai múi còn lại | nền tối, hình mờ |

Kim ngắn, không đè hình buổi. Giữa hai lần đổi buổi kim đứng yên: không rung, không nhích, vì đứng trong trạm không mất giờ. Xong việc buổi tối thì kim vẫn ở Tối cho tới khi ngủ.

Đổi buổi (về tới trạm): kim quét theo chiều kim đồng hồ sang múi mới trong 0,6 giây (kể cả khi từ Sáng sang thẳng Tối), múi mới sáng lên, chữ "Buổi chiều" hoặc "Buổi tối" hiện giữa màn 1,2 giây rồi tắt. Không tối màn, không câu giải thích, chạm là qua. Qua ngày dùng màn lật ngày đang có, xong thì kim ở Sáng và số ngày đã tăng. Cài đặt giảm chuyển động thì kim nhảy ngay.

| Phần tử | 962 x 325 | 1920 x 1080 (gấp 1,6) |
|---|---|---|
| Đồng hồ (HTR-02) | tâm L+40, 34, đường kính 56. Biển ngày 68 x 20, tâm thấp hơn tâm đồng hồ 34. Bỏ tên trạm | tâm 74, 64, đường kính 90. Tên trạm ngay bên phải |
| Quãng cách (HUD-22) | tấm 104 x 40 ngay phải thanh Oxy, x 242, y 5, số 16 px | một dòng trong bảng Oxy góc dưới trái, trên dòng kg, số 45 px (gần bằng số Oxy, dòng kg giữ nhỏ) |

Chữ nhỏ nhất 13 px ở 962x325, 20,8 px ở 1080p (sàn 20 px). Đồng hồ thuộc vùng HUD: thẻ phòng đang đứng trượt xuống dưới nó.

Hao nhanh: chỉ dùng dấu "›" cạnh số mét, không chữ. Đọc được không cần màu. Từ bản 148 ngưỡng tính trên tổng hệ số hao thật (quãng cách, kéo vật, môi trường nhân với nhau, sau khi Suit bớt): từ 1,1 một dấu "›", từ 1,2 hai dấu "››" (GD-179, luật ở [nguoi-choi.md](nguoi-choi.md) 2.2 ý 2b). Chỉ tính quãng cách thì chưa có Suit là một dấu từ 240 m, hai dấu từ 400 m. Có Suit cấp 1 là một dấu từ 400 m và không bao giờ hai dấu. Kéo vật (1,25) lên hai dấu, kể cả khi có Suit vì Suit chỉ bớt phần hao do đi xa. Dấu và luật hao lên cùng một bản. Bản 147 chỉ có một dấu, hiện khi đang kéo đồ hoặc hệ số môi trường trên 1. Chỗ quãng cách đang ẩn (trong Cinder) thì dấu vẫn đứng ở đúng chỗ đó.

Cửa khí (UI-11), đầu bảng: "Chuyến sáng", "Chuyến chiều" hoặc "Chuyến đêm".

Việc ban ngày ra ngoài được hai chuyến chỉ nói một lần, ở câu dạy T67.

#### Đi trong trạm: tên phòng và dấu mục tiêu (UI-10, PROTOTYPE, bản web 133)

Luật cửa mở đóng ở [tram-va-cang.md](tram-va-cang.md) A1.

| Phần tử | Luật |
|---|---|
| Thẻ phòng đang đứng | Ghim trên nóc phòng, khuất dưới HUD (kể cả đồng hồ buổi HTR-02) thì trượt theo mép |
| Thẻ ở cửa | Tên phòng bên kia, trên đầu người, hiện từ 2,5 u và ẩn khi quá 2,7 u. Chỉ cửa gần nhất. Vừa đi qua cửa nào thì thẻ cửa đó ẩn tới khi đi xa. Phòng hỏng thêm dấu hỏng |
| Dấu mục tiêu | Dẫn từng cửa. Đang ở phòng khác: đặt ở cửa ra, kèm "Tới: <phòng>". Ở Trung tâm: đặt ở cửa phòng đích kèm tên. Ngoài khung thì ghim mép màn về phía cửa đó |
| Bấm để tự đi | Bấm bảng tên (kể cả bảng ghim ở mép màn) hoặc nóc phòng thì nhân vật tự đi tới |

#### Chuẩn bị phiên bán (UI-14)

Vào: chọn Giờ giao thương ở UI-38, hoặc đứng ở cảng pha Tối. Trình tự:

1. Danh sách sản phẩm làm được, nhóm theo họ, số lượng theo phẩm cấp (PROPOSED I-C1-03). Giá cố định hiện cạnh từng phẩm cấp.
2. Chọn loại và số lượng tối đa (LOCKED D-TRADE-09). Giới hạn số loại 4 (REFERENCE).
3. Bảng bên phải tính tổng nguyên liệu và mẫu sống cần nạp. Thành phẩm tồn kho được dùng trước, ghi "Dùng {n} có sẵn" (PROTOTYPE).
4. Cảnh báo cố định dưới bảng, biểu tượng tam giác: "Nguyên liệu nạp mà không dùng sẽ mất". Dòng kế nêu số suất sẽ nạp.
5. Mở bán đi qua UI-54: "Nạp {n} suất vào máy. Phần không dùng mất". Xác nhận thì trừ kho một lần (LOCKED D-TRADE-11, D-TRADE-12), mở cảng.

Không dự báo số tàu.

```
+------------------------- CHUẨN BỊ PHIÊN BÁN ----------------------------+
| SẢN PHẨM                        | MENU (2/4 loại)                        |
| Driftmoth   chết x3   *2 x1     | Bộ vá vỏ        [-] 8 [+]     [Bỏ]     |
| Bộ vá vỏ    có thể làm 12       | Driftmoth *2    [-] 1 [+]     [Bỏ]     |
|---------------------------------+----------------------------------------|
| Nguyên liệu sẽ nạp: 6 suất mới, dùng 3 thành phẩm có sẵn                  |
| (!) Nguyên liệu nạp mà không dùng sẽ mất                                  |
|                       [Quay lại]                  [Mở bán]                |
+---------------------------------------------------------------------------+
```

Số trong khung là chỗ đặt, không phải số cân bằng.

#### Tương tác tại chỗ (UI-46, LOCKED D-TRADE-29)

Bảy hoạt động (LOCKED D-TRADE-16, khung K14). Mỗi UI nhỏ gắn vào thiết bị hoặc tàu, không che dock khác, đóng khi người chơi rời ra, thời gian cảng vẫn chạy. Cách thao tác cụ thể là PROPOSED, số ở CFG-07 (TBD).

| Hoạt động | UI tại chỗ | Cách làm (PROPOSED) | Kết thúc và lỗi |
|---|---|---|---|
| Delivery | Không cần khung, chỉ lời nhắc và bong bóng | E lấy thành phẩm, đi tới tàu, E giao | Giao sai loại: tàu không nhận, chữ "Sai loại", không mất hàng |
| Waste Disposal | Vạch chất thải | Giữ E nén | Thả giữa chừng thì làm lại từ đầu (`Waste.InterruptPolicy` ResetIncomplete, [tram-va-cang.md](tram-va-cang.md) B9.2) |
| Cooling | Vạch nhiệt | Giữ E làm mát | Thả là dừng, máy tự nguội khi nghỉ |
| Dock Reset | Biểu tượng khóa và vòng | Giữ E ngắn | Chưa reset thì dock chưa nhận tàu mới |
| Recharging | Thanh có vùng mục tiêu | Giữ E, thả trong vùng | Thả lệch báo "Trượt", thử lại được |
| Hull Repair | Các điểm hỏng đánh dấu trên vỏ tàu | Tới từng điểm, giữ E | Đếm điểm đã vá |
| Diagnostics | Lưới module, module bất thường nhấp nhô | Chọn module | Chọn sai báo ngay, được chọn lại |

Dịch vụ trả phí (ba dịch vụ cuối): thẻ nhỏ có Nhận (E) và Từ chối (R). Trạng thái hiện trên thẻ: Được mời, Đã nhận, Xong, Đã từ chối, Hỏng (PROPOSED I-CFG-16). Từ chối không mất tiền hay uy tín (LOCKED D-TRADE-19): trước giao tàu vẫn chờ hàng, sau giao tàu rời đi. Cách xác nhận và hủy sau khi đã nhận là TBD-26.

Co-op: người đang thao tác khóa thiết bị đó, người khác thấy "Đang dùng". Mỗi đơn chỉ quyết toán một lần.

Ví dụ: tàu ở dock 2 muốn vá vỏ sau khi nhận hàng. Bạn đang bận giao dock 1 nên bấm R, tàu rời đi, không bị trừ gì.

#### Đóng phiên và báo cáo (UI-43)

Hết giờ thì dừng bán, tàu rời, không nhận đơn mới (LOCKED D-TRADE-20). Màn báo cáo gồm, theo thứ tự:

| Phần | Nội dung |
|---|---|
| Khách | Đơn giao thành công trên đơn đã nhận, tàu rời khi chưa giao |
| Tiền | Doanh thu sản phẩm, tip, dịch vụ, tổng Tally cộng vào ví |
| Dịch vụ | Xong trên yêu cầu, từng loại |
| Uy tín | RP tăng hoặc giảm, Hạng cảng hiện tại và cao nhất (LOCKED D-TRADE-31, D-TRADE-32). Dưới Hạng cao nhất có dòng "Quyền đã mở không bị thu hồi" (PROPOSED) |
| Hàng | Thành phẩm giữ lại trong kho |
| Mất | Nguyên liệu đã nạp chưa dùng, đỏ và có biểu tượng cảnh báo, từng loại và số lượng (LOCKED D-TRADE-12) |

```mermaid
flowchart LR
  A["UI-14 chọn Menu"] --> B["UI-54 xác nhận, trừ kho"] --> C["UI-40 bán, UI-46 tại chỗ"] --> D["Hết giờ, tàu rời"] --> E["UI-43 báo cáo, lưu"]
```

#### Ô tiền bằng đồng Tally (HCH-02, HCH-09, UI-15, UI-16, UI-43, GD-199, LOCKED Lead 2026-12-30)

| Việc | Luật |
|---|---|
| Chỗ có số tiền | Trạm, cảng, báo cáo, Shop, Xưởng: hình đồng Tally (mau-tally đã duyệt) thay chữ "Tally". "35 Tally" hiện thành số rồi đồng, "Tally 35" thành đồng rồi số |
| Chữ trong chuỗi | strings giữ chữ "Tally", game đổi thành hình lúc vẽ, máy đọc màn hình vẫn đọc chữ. Chưa có hình thì hiện chữ |
| Khi nào đổi | "Tally" đứng liền sau số hoặc sau chữ "đủ", hoặc liền trước số. "Không đủ Tally" hiện "Không đủ" và đồng tiền |
| Câu thường | Giữ chữ: "Tổng Tally", "bán cho tàu ghé lấy Tally" |
| Tàu trả tiền ở cảng | Giao hàng hoặc xong dịch vụ: 3 đến 6 đồng (2 cộng 1 cho mỗi 40 Tally, làm tròn lên) bung khỏi tàu rồi bay lên ô tiền trong 0,75 giây, cách nhau 0,09 giây. Đồng tới nơi thì ô tiền nhún và kêu SFX_Tally_Coin, đồng sau cao hơn đồng trước |
| Giảm chuyển động | Không bay, chỉ kêu 2 tiếng |

#### Nút X, nút Chạy, ô nhiệm vụ (mọi bảng, UI-10, GD-205, bản 160)

| Việc | Luật |
|---|---|
| Nút đóng | Mỗi bảng đúng một nút X ở góc phải trên (59 x 61 px màn thật, thấy 48). Không còn nút Đóng hay Quay lại riêng, cột "Về" ghi Quay lại ở bảng Từng màn nay là X. Esc và nút B bấm nó |
| Ngoại lệ | Kết chuyến (bắt chọn một món), Báo cáo phiên, Hết chương giữ nút của màn. Thoại và cảnh giữ Bỏ qua. Hộp xác nhận giữ hai nút (UI-54) |
| Bản đồ lớn | Cũng là X, trên điện thoại ở góc phải trên, máy tính đóng cùng đường Esc |
| Nút Chạy (trạm, màn chạm) | Giữ để chạy, thả là đi bộ. Không còn bật tắt |
| Ô nhiệm vụ | Hình của món còn thiếu (đủ rồi thì hình khoang cần tới) và câu việc, dòng đếm "có/cần" tối đa 3 món. Chạm (hoặc Enter) thì mở cách làm: hình món thiếu, mũi tên, hình khoang, một câu. Chạm lần nữa thì gập |
| Câu cách làm (GDM duyệt) | Cửa khí: "Theo vệt sáng ra Cửa khí, bay ra nhặt đồ." Ngủ: "Theo vệt sáng tới giường rồi ngủ." Khoang khác: "Theo vệt sáng tới khoang này." Không có đích: "Giờ chưa cần đi đâu." |
| Việc mới | Ô nảy một lần kèm tiếng và gập lại. Giảm chuyển động thì không nảy. Tải lại trang không nảy |
| Nút Ngủ | Buổi sáng, chiều còn việc khác thì là nút phụ (nhỏ, không cam). Tới lúc ngủ mới cam |
| Chữ điện thoại | Sàn 13 px |

### 2.8 Wireframe

Không dùng ảnh nào làm mẫu: 20 ảnh UX V2, khung Figma cũ, `ux/wireframe-png` và ảnh trên Sheet đều là bản cũ (Lead 2026-12-23: "hãy dựng theo tài liệu md chứ đừng theo ảnh"). Nguồn dựng màn là bản chữ trong file này: luật ở 2.4 đến 2.7, bố cục ở 2.14 và `ban-giao/ui-concept/ux-tung-man.md`. Các mục lấy từ phần chữ của UX V2 vẫn giữ.

Trạm (UI-10) theo D-C1-18: trung tâm kết nối ở giữa, quanh nó là Buồng ngủ đông, Kho, Xưởng, Cửa khí, Khoang hãm xoay, Khoang liên lạc và Shop, Động cơ chính. Cảng là khu riêng nối vào trung tâm. Tên tám chức năng và trạng thái hỏng, hoạt động đọc được từ cảnh và từ HCH-10. Camera và mặt bằng cuối theo concept Art, chưa chốt.

### 2.9 Input

Bảng này là bảng phím mặc định duy nhất của game. GDD khác link về đây. Mọi phím đổi được ở UI-52 trừ Esc và Start. REFERENCE, test ở prototype.

| Hành động | Bàn phím và chuột | Gamepad (bố cục Xbox) | Ngữ cảnh |
|---|---|---|---|
| Di chuyển | W A S D, mũi tên | Cần trái | Ngoài không gian, trạm, cảng |
| Ngắm | Con trỏ chuột | Cần phải (hỗ trợ ngắm nhẹ) | Ngoài không gian |
| Bắn hoặc dùng dụng cụ (giữ để Tether bám) | Chuột trái | RT | Ngoài không gian |
| Chọn ô Toolbelt | 1 đến 4, bánh xe | D-pad trái và phải | Ngoài không gian |
| Dash | Shift trái | RB | Ngoài không gian |
| Tương tác (bấm nhặt, giữ mở, kéo, trao đồ, lấy Oxy, bắt tay, về trạm ở hành lang) | E | A | Mọi nơi |
| Từ chối dịch vụ | R | B | Cảng |
| Thả món | R | X | Cargo đang mở |
| Chia Oxy (giữ) | V | Giữ X | Ngoài không gian |
| Dùng bình Oxy (giữ) | G | D-pad xuống | Ngoài không gian |
| Kích Recall Beacon (giữ) | F | Giữ Y | Ngoài không gian |
| Cargo | Tab | Back | Ngoài không gian |
| Xem Kho, công thức, mục tiêu từ xa | Tab | Back | Trạm |
| World Map | M | LB | Ngoài không gian, trạm |
| Sổ tay | J | Y | Trạm |
| Ping (giữ mở bánh) | T | D-pad lên | Ngoài không gian |
| Menu | Esc | Start | Mọi nơi |

- Nhặt là một lần bấm, không tự hút (LOCKED D-EXP-09). Mở container là giữ (LOCKED D-EXP-10). Khoan là giữ nút dùng dụng cụ, mỗi hit tính riêng (LOCKED D-EXP-11).
- Phím đọc theo màn hình rồi xoay sang mặt phẳng isometric, phép xoay ở [nguoi-choi.md](nguoi-choi.md).
- Cài đặt có lựa chọn đổi thao tác giữ thành bật tắt (trợ năng, REFERENCE).
- Spectate: A, D hoặc D-pad trái và phải đổi người đang theo.

### 2.10 FTUE chương 1

Luật chung:

1. Mỗi bước một ý, kích bằng sự kiện trong game, không khóa điều khiển.
2. Gợi ý một dòng tối đa 40 ký tự, tắt khi người chơi làm được hoặc sau 8 giây với bước chỉ để đọc.
3. Mỗi người chơi thấy bước của thao tác cá nhân một lần. Bước gắn với mốc thế giới (sửa phòng, phiên bán đầu) hiện cho mọi người đang online.
4. Bước đã qua xem lại ở Sổ tay. Cài đặt tắt được gợi ý, trừ lời nhắc phím ở đích tương tác.
5. Không bước nào đòi vật liệu người chơi chưa chắc có (chuong-1.md mục 7).
6. Chuỗi mốc (GD-166, PROPOSED): tỉnh dậy, bay và nhặt, khoan, sửa vòi hãm, đơn đầu cho Tikko ngay tối ngày 1, Cinder và kéo buồng Ingrid, Xưởng, Bộ kích nguồn, Linh đọc hình vẽ, Khoang liên lạc và Cảng đủ ba dock. Khu boss mở khi có Linh và đơn đầu, van ở Shop, đi đêm khi có đơn đầu và Xưởng. Mốc định nghĩa ở [chuong-1.md](chuong-1.md) và [cot-truyen.md](cot-truyen.md).
7. Mỗi lúc một dòng. Hai bước cùng kích thì bước sau chờ bước trước tắt, cách 2 giây. Người chơi đã tự làm được việc nào thì không hiện dòng của việc đó. Cảnh báo Oxy (T62, T63) chen lên trước mọi dòng dạy.

#### Bộ câu ngày 1 (GD-181, PROPOSED, vào bản 148)

GDM duyệt 2026-12-29. Mục này thắng bảng kịch bản, bảng T và mục 2.13 cho các mã dưới đây. `strings.tsv` đổi cùng lúc với mã game ở bản 148 (test so chữ từng câu).

Ngày 1 còn 5 câu dạy và 3 câu cảnh báo, mỗi câu tối đa 6 từ, mỗi lúc một câu, làm được là tắt.

| Mã | Câu (máy tính) | Câu (điện thoại) | Tắt khi |
|---|---|---|---|
| T01 | {move} đi theo vệt sáng | Không hiện câu, ô nhiệm vụ và vệt sáng nói thay (GD-205) | Tới vòng |
| T06 | Hết Oxy là thua chuyến | Hết Oxy là thua chuyến | 8 giây. Hiện ngay khi ra ngoài lần đầu, nhặt món không tắt |
| T08 | Giữ {tool} tới khi vỡ | Giữ Khoan tới khi vỡ | Vỡ 1 node |
| T09 | Bay về hành lang sáng | Bay về hành lang sáng | Về tới trạm |
| T23 | Lấy hàng, giao cho tàu | Lấy hàng, giao cho tàu | Giao xong |
| T62 | Oxy còn nửa. Về lối này. | như máy tính | 8 giây |
| T63 | Oxy sắp hết. Về ngay! | như máy tính | 8 giây hoặc đã về |
| T60 | Xa quá bị đẩy vào | như máy tính | 8 giây |

Ô mục tiêu khi cần sửa vòi hãm ghi "Sửa vòi hãm cho trạm hết xoay". Đây là mục tiêu, không tính là câu hướng dẫn.

Bản 149: ba câu trả tạm của bản 148 đã gỡ. Trên máy tính ô kg và ô khoan nháy, demo.run hiện đúng một ô phím Shift (RB nếu cầm tay cầm) nháy ở thanh chỉ dẫn vì không có nút Chạy.

Bỏ chữ, thay bằng dấu hiệu trong cảnh:

| Mã | Dấu hiệu |
|---|---|
| T02 | Ô mục tiêu nháy khi đổi |
| T03 | Nút Sẵn sàng nhấp nháy |
| T04 | Vòng sáng ở đích, điện thoại thêm cần trái nhấp nháy |
| T07 | Nút việc nảy, món sáng viền |
| T11 | Ô kg nảy mỗi lần nhặt |
| demo.drill | Ô khoan nhấp nháy khi đứng cạnh quặng |
| T38 | Vòng giữ đầy dần quanh nút |
| T12 | Nút Sửa sáng, mũi tên ở Khoang hãm xoay |
| T21 | Nút Mở bán nhấp nháy |
| T23, T24 | Gộp thành T23, vòng sáng chuyển từ quầy sang dock |
| T31 | Thanh Oxy nháy đoạn vừa mất |
| T61 | Đèn ở miệng hốc |
| T64 | Không có, nút đã ghi tên và giá |
| T65 | Tờ hình bay vào nút Sổ tay |
| demo.run | Nút Chạy nhấp nháy |

T65 hiện khi đã về trạm sau đơn đầu (màn báo cáo không có nút Sổ tay). Bật Giảm chuyển động thì các dấu hiệu đứng yên, không nháy, không bay.

Một ô phím tính là một từ. Điện thoại ở T09: nút Về trạm nhấp nháy khi vào hành lang.

Không đổi: câu trong trận Scrapmaw (gồm T19, T39, T14, T63), chữ màn thua (T53). T14 ngoài trận hiện từ ngày 2, Driftmoth không có đòn.

T22 (tàu chờ có hạn) dời sang phiên bán thường đầu tiên, vì đơn đầu không hết giờ.

Ngày 2, con Driftmoth đầu tiên đứng yên để tập bắt (luật 45a ở [combat-driftlife.md](combat-driftlife.md)). Một câu T13 "Giữ {tool} tới đầy vòng", dấu trỏ ghim đúng con đó, tắt khi bắt được, con chết hoặc hết giờ. T19 và T39 bỏ ngoài trận boss.

```mermaid
flowchart TD
  A["Tỉnh dậy: T30, T01, T02"] --> B["Chuyến đầu: T03 đến T11, T08, T38, T09"]
  B --> C["Sửa vòi hãm: T12, T32"]
  C --> H["Đơn đầu tối ngày 1: T21 đến T24, T64, T65"]
  H --> D["Driftlife: T13, T19, T39, T14, T31"]
  H --> E["Cinder, Ingrid: T16, T29"]
  E --> F["Xưởng: T17, T40, T41, đi đêm T48"]
  F --> G["Linh, khu boss T51"]
  G --> I["Liên lạc và cảng đủ ba dock, van T28"]
  I --> J["Phiên đủ ba dock, nâng cấp, bảy hoạt động: T26, T66, T27, T42 đến T47, T58"]
  D --> K["Công cụ mới: T49, T59, T50"]
```

Phiên bán đầu (PROPOSED I-C1-06, GD-166): mở ngay tối ngày sửa xong khoang hãm xoay, ở Cảng chạy tạm một dock ([tram-va-cang.md](tram-va-cang.md) B12b). Một đơn Bộ vá vỏ CGO-101 chọn sẵn, Tikko không nói tiếng người, chỉ bong bóng hình. Tàu không rời khi người chơi chưa biết làm. Hết giờ thì tối sau Tikko quay lại, kho thiếu thì được cấp đủ 1 suất, người chơi không thể kẹt (LOCKED P-GDM-13). Giao xong: Tally đầu tiên, hình vẽ. Màn báo cáo mỗi tối, kể cả tối đầu, Tikko bán 1 bình Oxy giá 35 Tally. Từ tối ngày 2 là bán tạm (nhiều suất) tới khi KH06 và KH07 cùng Hoạt động.

#### Kịch bản 20 phút đầu (GD-166, PROPOSED)

Mốc phút theo sim người mới (P50 ở `tools/ket-qua/sim-chuong-1.md`: sửa vòi hãm 11, đơn đầu 14, cứu Ingrid 22. Người trung bình 9, 11, 18), phút giữa các mốc là chia ước tính, chưa chơi thật. Chuyến đầu theo [map.md](map.md) 2.4.1 và `config/chuong-1/FirstTripNode.csv`. Chữ ở mục 2.13, máy chạm dùng bản chữ theo nút chạm (`dien-thoai.md` mục 4).

| Phút | Thấy | Làm | Học | Chữ | Tắt khi |
|---|---|---|---|---|---|
| 0 tới 1 | Cảnh tỉnh dậy, trạm đang xoay | Xem hoặc bỏ qua | Bối cảnh | T30, T01 | Cảnh xong, tới điểm sáng |
| 1 tới 3 | Điểm sáng ở Kho rồi Cửa khí, mục tiêu "Sửa Khoang hãm xoay" | Đi, mở Cửa khí, Sẵn sàng | Đi trong trạm, ra ngoài | T02, T03 | Rời trạm |
| 3 | Vòng sáng (12, 36). Phế liệu đầu nằm ngay trước nó | Bay, buông để dừng | Bay, thả tay là tự hãm | T04, nhặt món đầu là tắt. Cạnh phế liệu thì T07 đứng trước (GD-181) | Tới vòng |
| 3 tới 5 | Ba phế liệu ở bến | Nhặt, mở túi | Nhặt tay, túi tính kg. 15 giây sau khi ra ngoài: Oxy | T07, T06, T11 | Nhặt 1 món, mở túi 1 lần |
| 5 tới 6 | Bốn phế liệu vòng xuống nam (chỗ 4 đến 7), không có Driftlife (GD-215) | Nhặt theo dấu hướng | Đi theo dấu | Không có dòng mới. Driftmoth để dạy sau khi sửa vòi hãm | |
| 6 | Node khoan (chỗ 8) | Khoan | Khoan | T08 | Node vỡ |
| 6 tới 8 | Phế liệu rồi hòm đầu (chỗ 9, 10) | Giữ để mở hòm | Container | T38 | Mở xong |
| 8 tới 9 | Đủ đồ và đã mở hòm: dấu hướng chỉ hành lang, cạnh hòm thứ hai | Bay về | Lối về. Oxy còn 50% thì luôn chỉ về | T09 (hoặc T62) | Về tới trạm |
| 10 tới 11 | Khoang hãm xoay sáng, đường đi ngắn | Sửa | Vật liệu làm trạm sống lại | T12 | Sửa xong |
| 11 tới 12 | Cảnh: trạm ngừng xoay, trời tối, một dock sáng, tàu nhỏ gọi | Xem | Phần thưởng đầu | Không chữ (cot-truyen.md) | |
| 12 | Màn chuẩn bị, 1 Bộ vá vỏ chọn sẵn, nút Mở bán sáng | Mở bán | Nạp hàng | T21 | Mở bán |
| 12 tới 14 | Tikko ở dock 3, bong bóng hình | Lấy thành phẩm, giao | Vòng bán hàng | T22, T23, T24 | Giao xong, thấy Tally |
| 14 tới 15 | Báo cáo, Tikko chìa bình Oxy kèm đồng Tally rồi đưa tờ hình vẽ | Đọc, mua hoặc không, Tiếp tục | Có Tally, tiêu được ngay. Một điều chưa giải được | T64, T65 | Bấm Tiếp tục |
| 15 tới 16 | Mục tiêu "Nghỉ ở Buồng ngủ đông", dấu hướng tới KH01 | Đi tới KH01, Ngủ | Một ngày | `lbl.goal_sleep` | Sang ngày 2 |
| 16 tới 18 | Lối tới Cinder mở | Mở bản đồ, ra ngoài | Bản đồ | T32 | Mở 1 lần |
| 18 tới 20 | Driftmoth, rồi đòn báo trước | Bám, bắt, né | Tether, bắt sống, Dash | T13, T19, T39, T14, T31 | Làm được từng việc |
| 20 tới 22 | Cinder, buồng ngủ phát nhịp tim | Kéo Ingrid về | Cứu người là kéo | T29, T16 | Buồng qua lối thoát |

- Chuyến đầu thua hoặc về thiếu: chuyến sau cùng map, cùng đồ. Dòng đã làm được không hiện lại.
- Đơn đầu hết giờ: tối sau Tikko quay lại, T21 đến T24 chỉ hiện cho việc chưa làm được.
- Người chơi lại: máy đã từng sửa xong khoang hãm xoay thì ở cảnh đầu, cạnh Bỏ qua, có nút "Tắt gợi ý" (tắt đúng mục "Gợi ý cho người mới" ở Cài đặt).
- Bản lưu cũ có Linh mà chưa bán đơn nào: phiên đầu dùng cảnh cũ, không T64, T65.

Bảy hoạt động mở theo tình huống và mốc, không theo ngày hay Hạng cảng (LOCKED D-C1-04). Thứ tự (LOCKED D-GDD-04): Delivery, rồi Waste Disposal và Cooling, rồi Dock Reset, Recharging, Hull Repair và Diagnostics. Ở giai đoạn cuối, phiên đầu giới thiệu từng loại một.

| ID | Design Intent | Trigger | Setup | Interaction | Tắt khi | Luật nguồn |
|---|---|---|---|---|---|---|
| T30 | Cảnh truyện bỏ qua được | Cảnh đầu tiên của người chơi | Nút Bỏ qua ở góc | Bấm Bỏ qua hoặc xem tiếp | Cảnh kết thúc | cot-truyen.md |
| T01 | Mình điều khiển được, trạm đang hỏng | Sau cảnh tỉnh dậy, cả người vào sau | Chỉ Buồng ngủ đông, Cửa khí, Kho dùng được. Điểm sáng ở Kho | Đi tới điểm sáng | Tới điểm sáng | chuong-1.md mục 1 |
| T02 | Luôn biết việc kế tiếp | Tới điểm sáng | Mục tiêu "Sửa Khoang hãm xoay" ở góc phải | Mở Sổ tay một lần, không bắt buộc | Sau 8 giây | cot-truyen.md |
| T03 | Ra ngoài là chọn đồ rồi cả nhóm sẵn sàng | Đứng ở Cửa khí lần đầu | Toolbelt có sẵn Plasma Tether và Mining Drill | Mở Cửa khí, bấm Ready | Rời trạm | D-EXP-65, D-C1-16 |
| T04 | Bay trực tiếp, buông thì tự hãm và dừng | Ra ngoài lần đầu, hiện trước mọi dòng khác ngoài kia | Vùng gần lối thoát, vòng sáng cách 12 u, không hazard | Bay tới vòng | Tới vòng, hoặc nhặt món đầu | D-EXP-01 |
| T06 | Oxy vừa là thời gian vừa là mạng | 15 giây sau khi ra ngoài | Thanh Oxy sáng viền | Chỉ nhìn | Sau 8 giây hoặc nhặt món đầu | K1 |
| T07 | Nhặt bằng tay, không tự hút | Phế liệu rời đầu tiên trong 2 u, đứng trên T04 | Ba mảnh phế liệu trôi | Bấm Tương tác | Nhặt được 1 món | D-EXP-09 |
| T11 | Cargo tính bằng kg | Sau món thứ ba | Cargo có từ 2 loại | Mở Cargo | Mở Cargo một lần | D-EXP-41A |
| T10 | Đầy thì bỏ bớt, không bị phạt | Lần đầu không nhặt được vì quá kg | Không dựng riêng | Mở Cargo, thả một món hoặc quay về | Thả 1 món hoặc sau 8 giây | D-EXP-02 |
| T08 | Khoan để lấy khoáng | Lần đầu cạnh node quặng, đang cầm Mining Drill | Một node độ cứng thấp trên đường | Giữ nút dùng lên node tới khi vỡ, nhặt loot | Vỡ 1 node | D-EXP-11 |
| T38 | Container cần giữ để mở | Lần đầu cạnh container thường | Một container có vật liệu sửa vòi hãm | Giữ Tương tác | Mở xong | D-EXP-10 |
| T09 | Về ở hành lang thu hồi | Đủ vật liệu sửa vòi hãm và đã mở hòm đầu, hoặc Oxy chạm 50% | Recovery Corridor sáng trên Minimap | Bay vào vùng thoát, xác nhận | Về tới trạm | D-EXP-08, D-EXP-49 |
| T12 | Mang vật liệu về làm trạm sống lại | Đứng ở Khoang hãm xoay đủ vật liệu | Vật liệu đủ hoặc thiếu từng loại | Xác nhận sửa, xem cảnh sửa | Sửa xong | K11 |
| T60 | Ra khỏi rìa thì bị đẩy vào | Bị dòng cuốn đẩy lần đầu | Không dựng riêng | Chỉ nhìn dòng "Xa quá bị dòng cuốn đẩy vào đấy." | Sau 8 giây | map.md 2.14, PROPOSED chờ người chơi thử |
| T61 | Hốc có dấu hiệu là vào được | Thấy miệng ngách đang mở lần đầu | Không dựng riêng | Chỉ nhìn dòng "Hốc có đèn là bên trong có đồ." | Vào ngách hoặc sau 8 giây | map.md 2.14, PROPOSED chờ người chơi thử |
| T62 | Nửa Oxy thì tính đường về | Oxy 50% lần đầu | Không dựng riêng | Chỉ nhìn dòng "Oxy còn nửa. Về lối này." và dấu HUD-23 | Sau 8 giây | D-EXP-05, PROPOSED chờ người chơi thử |
| T63 | Còn một phần tư thì về | Oxy 25%, lần nào cũng hiện | Không dựng riêng | Chỉ nhìn dòng "Oxy sắp hết. Về ngay!" | Sau 8 giây hoặc đã về | D-EXP-05, PROPOSED chờ người chơi thử |
| T32 | Bản đồ chỉ hiện thứ đã thấy | Chuyến sau khi sửa vòi hãm | Lối tới Cinder mở | Mở World Map | Mở 1 lần | D-EXP-49 |
| T67 | Ban ngày có hai chuyến | Ngày 2, buổi sáng, trong trạm, lần đầu có đủ hai chuyến ban ngày | Mũi tên chỉ vào đồng hồ buổi HTR-02 | Chỉ nhìn | Sau 8 giây hoặc khi rời trạm | R02-DAY, PROPOSED |
| T68 | Càng xa trạm, Oxy hao càng nhanh | Lần đầu cách cửa khí quá 80 m, ngoài Cinder, từ bản 148 | Số mét (HUD-22) sáng viền | Chỉ nhìn | Sau 8 giây. Một lần mỗi bản lưu | nguoi-choi.md 2.2 ý 2b |
| T69 | Bơm Oxy trước khi ra | Lần đầu về trạm mà bình chưa đầy | Chỗ bơm ở Cửa khí sáng viền | Giữ để bơm | Bơm đầy một lần. Một lần mỗi bản lưu | tram-va-cang T39 |
| T13 | Tether gây sát thương và giữ con vật | Driftlife đầu tiên trong tầm, sau khi đã sửa vòi hãm | Một Driftmoth, hiền | Ngắm, giữ nút dùng | Bám trúng 1 lần | D-EXP-15, D-EXP-16 |
| T19 | Bắt sống hơn bắn chết | Vòng bắt đầu đầy lần đầu | Cùng con hoặc con kế | Giữ tới khi đầy vòng | Bắt được 1 con, hoặc sau lần chết đầu | D-C1-14 |
| T39 | Lệch thì còn kịp kéo lại | Lần lệch đầu tiên | Không dựng riêng | Bẻ ngắm theo con vật | Kéo lại được, hoặc thoát | D-EXP-20 |
| T14 | Sáng báo đòn thì Dash | Đòn báo trước đầu tiên | Một đòn nhẹ, báo trước rõ | Dash ra khỏi vùng | Né được 1 đòn | D-EXP-23 |
| T31 | Dash tốn Oxy | Lần Dash đầu | Không dựng riêng | Dash, thấy Oxy tụt | Dash 1 lần | K1 |
| T36 | Bình Oxy hồi có trần | Oxy dưới 50% lần đầu khi có bình | Phụ thuộc có bình trong chuyến | Giữ phím dùng bình | Dùng 1 lần | K26 |
| T54 | Cache Oxy trên map là hữu hạn | Lần đầu thấy Emergency Oxygen Cache | Cache đặt trên đường vào Cinder | Tương tác lấy Oxy | Dùng hoặc bỏ đi | D-EXP-04 |
| T16 | Cứu người là kéo, không nhặt | Tới buồng ngủ của Ingrid | Buồng phát nhịp tim, dây kéo ngoài Cargo | Giữ Tương tác kéo tới lối thoát | Buồng qua lối thoát | chuong-1.md mục 1 |
| T29 | Manh mối tự ghi vào Sổ tay, không chiếm Cargo | Nhặt vật manh mối đầu tiên (nhật ký trạm ở Station Cinder) | Vật manh mối có dấu riêng | Chỉ nhìn dòng báo | Sau 8 giây | cot-truyen.md |
| T15 | Beacon là lối thoát xa | Phát hiện Recall Beacon đầu tiên | Cột sáng, dấu trên Minimap | Giữ phím kích | Về được hoặc hủy 1 lần | D-EXP-08 |
| T17 | Xưởng biến vật liệu thành đồ ngay | Xưởng vừa hoạt động | Một công thức đủ vật liệu | Chọn công thức, bấm Chế | Chế xong 1 món | D-ST-04 |
| T40 | Bộ kích nguồn mở cửa khóa | Chế được Bộ kích nguồn, tới cửa khóa trong Cinder | Cửa khóa chắn lối tới khu trong | Tương tác cửa, chìa không chiếm ô Toolbelt | Cửa mở | chuong-1.md mục 1 |
| T41 | Dụng cụ cho từng loại vật liệu | Mua xong Thermal Cutter hoặc Salvage Cutter | Node băng và xác gắn cứng trên đường | Đổi ô Toolbelt, khai thác | Khai thác 1 lần | D-EXP-13 |
| T21 | Chọn Menu, nạp đủ nguyên liệu | Mở UI-14 lần đầu (tối ngày sửa xong khoang hãm xoay) | Cảng chạy tạm, 1 Bộ vá vỏ chọn sẵn, nút Mở bán sáng | Bấm Mở bán | Mở bán | D-TRADE-09, D-TRADE-11 |
| T22 | Tàu đặt đơn, kiên nhẫn chạy từ lúc đó | Tàu đầu tiên vào dock | Bong bóng trên tàu | Chỉ nhìn | Sau 8 giây hoặc lấy hàng | D-TRADE-05 |
| T23 | Máy tự chế, bạn lấy thành phẩm | Thành phẩm đầu tiên xong | Quầy thành phẩm sáng | Bấm Lấy | Lấy được | D-TRADE-01 |
| T24 | Giao đúng loại cho tàu đang gọi | Cầm thành phẩm đầu | Dock của tàu sáng | Đi tới, bấm Giao | Giao xong, thấy Tally | D-TRADE-21 |
| T26 | Phiên nào cũng có báo cáo, nguyên liệu thừa mất | Báo cáo đầu tiên của phiên đủ ba dock | Phần Mất hiện rõ, có thể bằng 0 | Đọc, bấm Tiếp tục | Bấm Tiếp tục | D-TRADE-12 |
| T64 | Tally tiêu được ngay, mai bay xa hơn | Báo cáo tối đầu | Tikko bán 1 bình Oxy 35 Tally, mỗi tối 1 bình | Mua hoặc bỏ | Mua hoặc bấm Tiếp tục | tram-va-cang.md G86 |
| T65 | Có điều chưa đọc được, giữ lại | Tikko đưa hình vẽ | Hình nằm trong Sổ tay | Chỉ nhìn | Sau 8 giây | cot-truyen.md |
| T66 | Nạp thừa thì mất nguyên liệu | Mở UI-14 lần đầu khi đủ ba dock | Dòng cảnh báo mất sáng lên | Xem Menu, bấm Mở bán | Mở bán | D-TRADE-12 |
| T51 | Biết chỗ con thú lớn | Có Linh và đã giao đơn đầu (C1.6 và C1.8) | Linh đọc hình vẽ, khu Scrapmaw mở | Đọc | Đóng thoại | D-C1-02 |
| T28 | Van qua chương mua ở Shop | Vào Khoang liên lạc lần đầu sau đơn đầu | Van nằm đầu danh sách, giá hiện rõ | Xem, mua khi đủ Tally | Xem 1 lần | D-C1-03, D-ST-07 |
| T48 | Buổi tối chọn bán, đi đêm hoặc bỏ qua | Pha Tối đầu tiên có đủ đi đêm (đã giao đơn đầu và Xưởng đã chạy) | UI-38 ba lựa chọn | Chọn một | Chọn xong | D-C1-07 |
| T27 | Nâng cấp là tùy chọn, hiệu lực ngay | Đủ vật liệu và Tally cho một nâng cấp hoặc món mới lần đầu | Thẻ Nâng cấp ở Xưởng | Xem trước và sau, nâng hoặc bỏ | Mua hoặc đóng | D-ST-04 |
| T42 | Chất thải đầy thì máy kẹt | Hoạt động Waste mở | Vạch chất thải gần đầy | Giữ Tương tác nén | Nén 1 lần | D-C1-04 |
| T43 | Máy nóng thì chậm | Hoạt động Cooling mở | Vạch nhiệt đang cao | Giữ Tương tác làm mát | Làm mát 1 lần | D-C1-04 |
| T44 | Dock cần reset trước khi đón tàu | Hoạt động Dock Reset mở | Một dock kẹt khóa | Giữ Tương tác ở dock | Reset 1 lần | D-C1-04 |
| T45 | Dịch vụ nạp năng lượng cần thả đúng lúc | Yêu cầu Recharging đầu tiên | Tàu ở dock có biểu tượng | Giữ rồi thả trong vùng | Xong 1 lần | D-C1-04 |
| T58 | Từ chối dịch vụ không bị phạt | Thẻ dịch vụ thứ hai | Thẻ có Nhận và Từ chối | Bấm Từ chối hoặc Nhận | Chọn một lần | D-TRADE-19 |
| T46 | Vá vỏ từng điểm | Yêu cầu Hull Repair đầu tiên | Hai điểm hỏng đánh dấu | Giữ Tương tác ở từng điểm | Vá xong | D-C1-04 |
| T47 | Chẩn đoán chọn đúng module | Yêu cầu Diagnostics đầu tiên | Lưới module, một module bất thường | Chọn module | Chọn đúng | D-C1-04 |
| T49 | Stasis Gun làm tê liệt, không gây sát thương | Sở hữu Stasis Gun lần đầu | Đổi ô ở Cửa khí | Bắn một Driftlife | Tê liệt 1 con | D-C1-15 |
| T59 | Loài nhỏ đang tê liệt thì bắt tay được | Lần đầu loài nhỏ tê liệt trong tầm | Một Driftmoth gần đó | Bay tới, giữ Tương tác | Bắt được hoặc hết tê liệt | combat-driftlife.md |
| T50 | Đạn vũ khí phụ đầy mỗi chuyến, nhặt thêm được | Sở hữu Plasma Rifle lần đầu | Ô đạn trên Toolbelt | Bắn, thấy đạn giảm | Bắn 1 phát | D-EXP-21 |
| T53 | Thất bại giữ 1 đơn vị | Lần đầu thất bại | UI-35, món đắt nhất chọn sẵn | Chọn và xác nhận | Xác nhận | D-EXP-07 |
| T33 | Ping thay lời nói | Lần đầu có đồng đội trong chuyến | Không dựng riêng | Giữ ping, chọn | Ping 1 lần | C1 |
| T20 | Ngạt chưa phải là hết | Mình vào trạng thái ngạt (co-op) | UI-34 | Bay tới đồng đội hoặc vùng thoát | Hết ngạt | D-EXP-06 |
| T52 | Chia Oxy để cứu bạn | Đồng đội ngạt trong 8 u | Tình huống tự có | Giữ phím Chia Oxy | Chia 1 lần hoặc sau 8 giây | D-EXP-60 |
| T35 | Trao đồ cho bạn khi cần | Đồng đội trong 1,5 u, mình có đồ trong Cargo | Không dùng khi một người đang ngạt | Giữ Tương tác, chọn món | Trao 1 lần hoặc sau 8 giây | nguoi-choi.md |
| T57 | Thoát trước thì chờ và theo dõi | Mình thoát khi đồng đội còn ngoài | UI-37 | Đổi người đang theo | Đổi 1 lần hoặc sau 8 giây | D-EXP-59 |

### 2.11 Checklist game feel

Số thời gian là ước để thử, không phải số cân bằng. Phối hợp gd-combat.

| Khoảnh khắc | Hình | Âm | Khác | Nhãn |
|---|---|---|---|---|
| Nhặt | Món bay vào túi, số kg nổi | Tiếng khớp theo nhóm vật | | REFERENCE |
| Hit khoan hoặc cắt | Tia vụn tại điểm chạm, node nứt theo độ bền | Tiếng theo vật liệu | Không đủ cấp: tia dội, tiếng cạch khác | REFERENCE |
| Node vỡ | Vỡ mảnh, loot bung | Tiếng vỡ trầm | | REFERENCE |
| Container mở | Nắp bật, loot hiện | Tiếng chốt | | REFERENCE |
| Tether bám | Luồng năng lượng nối, vòng tiến độ | Tiếng kéo có cao độ theo tiến độ | Rung tay cầm nhẹ | PROPOSED |
| Lệch trong Grace Period | Vòng nét đứt rung | Tiếng đổi cao độ | Rung tăng | PROPOSED |
| Bắt được | Con vật thu vào, thẻ sao | Hợp âm theo số sao | | PROPOSED |
| Trúng đòn | Viền màn lóe, số Oxy trừ nổi | Tiếng va và xì hơi | Rung màn nhỏ, tắt được | REFERENCE |
| Ngưỡng Oxy | Theo HUD-21 | Bíp, thở | | PROTOTYPE |
| Đang được chia Oxy | Dòng sáng nối hai người | Tiếng khí | | PROPOSED |
| Về tới nơi thoát | Vùng thoát sáng, chuyển cảnh ngắn | Tiếng nhẹ nhõm | | PROPOSED |
| Thất bại | Màn tối dần, món giữ sáng | Tiếng tắt | | PROPOSED |
| Giao hàng được Tally | 3 đến 6 đồng Tally bay từ tàu lên ô tiền, tàu sáng đèn | SFX_Tally_Coin mỗi đồng, đồng sau cao hơn | Tip có tiếng thêm | PROPOSED |
| Kiên nhẫn cạn | Bong bóng rung, nứt | Còi ngắn | Chỉ báo mép khi dock ngoài khung | PROPOSED |
| Máy kẹt hoặc quá nhiệt | Máy đứng, khói | Còi máy | | PROPOSED |
| Sửa phòng, nâng cấp | Đèn phòng bật, trạm ấm dần. Bộ đồ đổi hình | Tiếng khởi động | | PROPOSED |

Mỗi lớp rung, chớp, hạt, âm có công tắc trong prototype để đo lớp nào đáng giữ.

### 2.12 Bảng đối chiếu luật khung với tín hiệu

| Luật | Người chơi cần thấy | Tín hiệu | Nhãn |
|---|---|---|---|
| K1 | Oxy là thời gian và mạng | HUD-01, HUD-21, T06 | MVP |
| K2 | Hết Oxy và thất bại | UI-34, UI-35, T53 | MVP |
| K3 | Cargo giới hạn kg | HUD-03, UI-31 | MVP |
| K4 | Chỉ thoát ở nơi hợp lệ | HUD-19, T09, T15 | MVP |
| K5 | Dải xa dần, khung cố định | UI-33, HUD-11 | MVP (Vành đai ngoài) |
| K6 | Vùng đã mở thì vào được | HUD-10 chỉ báo node quá cứng | MVP |
| K7 | Map nhánh gắn truyện | UI-33, HUD-13 | MVP |
| K8 | Sinh theo chuyến | Không cần tín hiệu riêng | MVP |
| K9 | Bắt sống theo HP còn lại | HUD-20, T19, T39 | MVP |
| K10 | Động cơ là mục tiêu dài | UI-18 | MVP giai đoạn 1 |
| K11 | Sửa một lần, đổi hình | UI-17, UI-10, HTR-04 | MVP |
| K12 | Người sống sót mở chức năng | UI-10, UI-53 | MVP |
| K13 | Menu, nạp nguyên liệu, giao hàng | UI-14, HCH-06, HCH-13 | MVP |
| K14 | Bảy hoạt động, mở dần | UI-46, T42 đến T47 | MVP |
| K15 | Uy tín tăng giảm, không khóa truyện | UI-43 | MVP |
| K16 | Nuôi là Sau MVP | UI-22 | Sau MVP |
| K17 | Không đói, không phí duy trì | Không cần: không có chỉ số để hiện | MVP |
| K18 | Tally là tiền duy nhất | HCH-09, HCH-02 | MVP |
| K19 | Vật liệu và Tally có nhiều chỗ dùng | UI-13, UI-16, UI-15 | MVP |
| K20 | Shop giá cố định, theo ngày | UI-15, T28 | MVP |
| K21 | Năm chương | UI-19 | MVP chương 1 |
| K22 | Mỗi pha một chuyến | HTR-02, UI-11 | MVP |
| K23 | Tự lưu | HTR-03, UI-44 | MVP |
| K24 | Sau kết game chơi tự do | UI-01 | Sau MVP |
| K25 | Qua chương cần gì | UI-18, UI-19 | MVP chương 1 |
| K26 | Bình Oxy có trần | HUD-15, T36 | MVP |
| K27 | Đang ngạt bị khóa hành động | UI-34 | MVP (co-op) |
| K28 | Bản đồ và Fog of War chỉ trên UI | HUD-19, UI-33, T32 | MVP |
| K29 | Hazard có đường tránh | HUD-06 | MVP |
| K30 | Nâng cấp một đường thẳng | UI-16 | MVP |
| K31 | Nhặt tay, giữ container, khoan theo hit | T07, T38, T08, HUD-10 | MVP |
| K32 | Toolbelt 4 ô, đồ thả nằm lại | HUD-05, UI-11, UI-31 | MVP |
| K33 | Boss không thanh HP | Trong cảnh, không HUD | MVP |
| K34 | Che khuất có kiểm soát | Mục 2.6b | MVP |
| K35 | Kho chung, chế ngay, Craft Missing | UI-12, UI-13 | MVP |
| K36 | Thuyền viên Sau MVP | Không có tab thuyền viên | Sau MVP |
| C1 | 1 đến 4 người | UI-02, UI-04, HUD-07 | MVP (2 người) |
| C2 | Người vào sau chờ chuyến xong | UI-04, UI-37 | MVP |
| C3 | Chung và riêng | UI-12, UI-16 ghi rõ Chung hay Của bạn | MVP |
| C4 | Mở khóa chung, chế riêng | UI-13 | MVP |
| C5 | Ready mới xuất phát | HTR-01, HTR-05, UI-11 | MVP |
| C6 | Chia Oxy cứu người | UI-34, HUD-07, T52 | MVP |
| C7 | Từ 2 người không tạm dừng | UI-50 | MVP |
| C8 | Số người đổi số tàu, giá không đổi | UI-14 không hiện số tàu | MVP |
| C9 | Thoát trước thì chờ, chết thì theo dõi | UI-36, UI-37, UI-39, T57 | MVP |
| C10 | Mất kết nối giữ chỗ | HUD-07, UI-54 | MVP |

### 2.13 Strings UI

Mỗi key một dòng. Giới hạn là số ký tự tối đa của chuỗi gốc kể cả {biến}. Kiểm bằng `ux/kiem-ux.mjs --xuat`, lệnh này sinh `strings/strings.tsv`.

| Key | Tiếng Việt | Giới hạn | Màn |
|---|---|---|---|
| hud.oxy.label | Oxy | 8 | UI-30 |
| hud.oxy.value | {n}/{m} | 12 | HUD-01 |
| hud.oxy.low | Oxy thấp | 12 | HUD-21 |
| hud.oxy.critical | Sắp hết Oxy | 16 | HUD-21 |
| hud.oxy.refill | Còn hồi được {n} Oxy | 28 | HUD-15 |
| hud.oxy.refill_max | Đã hồi tối đa chuyến này | 32 | HUD-15 |
| hud.oxy.bottles | Bình x{n} | 10 | HUD-15 |
| hud.cargo.label | Cargo | 8 | UI-30 |
| hud.cargo.kg | {n}/{m} kg | 14 | HUD-03 |
| hud.cargo.full | Đầy | 8 | HUD-03 |
| hud.ammo | Đạn {n} | 10 | HUD-05 |
| hud.ammo.empty | Hết đạn | 10 | HUD-05 |
| hud.goal | Mục tiêu: {goal} | 36 | HUD-13 |
| hud.team.choking | Ngạt {s} giây | 14 | HUD-07 |
| hud.team.receiving | Đang nhận Oxy | 16 | HUD-07 |
| hud.team.out | Đã thoát | 10 | HUD-07 |
| hud.team.dead | Đã chết | 10 | HUD-07 |
| hud.team.hold | Giữ chỗ {s} giây | 18 | HUD-07 |
| hud.team.hold_short | Giữ chỗ | 10 | HUD-07 |
| hud.ping.left | Ping {n} | 10 | HUD-08 |
| hud.capture.stable | Đang bắt | 10 | HUD-20 |
| hud.capture.grace | Giữ lại! | 10 | HUD-20 |
| hud.capture.slipping | Sắp thoát | 12 | HUD-20 |
| hud.capture.escaped | Thoát | 8 | HUD-20 |
| hud.capture.done | {name} {n} sao | 24 | HUD-20 |
| hud.capture.kg | +{kg} kg | 12 | HUD-20 |
| hud.capture.dead | Mẫu chết: {name} | 28 | HUD-20 |
| hud.capture.immune | Chỉ gây sát thương | 22 | HUD-20 |
| hud.choke.guide | Tới đồng đội hoặc vùng thoát | 32 | UI-34 |
| hud.share.low | Không còn đủ để chia | 24 | UI-34 |
| prompt.pick | {key} nhặt | 14 | HUD-10 |
| prompt.open | Giữ {key} mở | 16 | HUD-10 |
| prompt.pull | Giữ {key} kéo | 16 | HUD-10 |
| prompt.share | Giữ {key} chia Oxy | 24 | HUD-10 |
| prompt.trade | Giữ {key} trao đồ | 24 | HUD-10 |
| prompt.hand_catch | Giữ {key} bắt | 16 | HUD-10 |
| prompt.recall | Giữ {key} về trạm | 24 | HUD-10 |
| prompt.extract | {key} về trạm | 18 | HUD-10 |
| prompt.oxy_cache | Giữ {key} lấy Oxy | 24 | HUD-10 |
| prompt.oxy_pump | Giữ {key} bơm Oxy | 24 | HUD-10 |
| prompt.oxy_pump_go | Giữ để bơm rồi ra | 24 | UI-11 |
| prompt.bottle | Giữ {key} dùng bình | 24 | HUD-10 |
| prompt.need_key | Cần {tool} để mở | 28 | HUD-10 |
| prompt.weak_tool | Cần dụng cụ tốt hơn | 24 | HUD-10 |
| prompt.release | Thả phím để hủy | 20 | HUD-14 |
| toast.pick | +{n} {item} ({kg} kg) | 32 | HUD-09 |
| toast.no_kg | Đầy kg | 16 | HUD-09 |
| toast.recall_cancel | Beacon bị hủy | 20 | HUD-09 |
| toast.craft_done | {item} đã chế xong | 32 | UI-13 |
| toast.room_fixed | {room} đã hoạt động | 32 | UI-10 |
| toast.goal_new | Mục tiêu mới | 16 | UI-10 |
| toast.joined | {name} đã vào | 28 | UI-10 |
| toast.left | {name} đã rời phiên | 32 | UI-10 |
| toast.tally | +{n} Tally | 16 | HCH-02 |
| toast.ship_left | Tàu đã rời | 16 | UI-40 |
| toast.wrong_item | Sai loại | 12 | UI-40 |
| toast.miss | Trượt, thử lại | 16 | UI-46 |
| btn.continue_world | Chơi tiếp | 14 | UI-01 |
| btn.new_world | Thế giới mới | 16 | UI-01 |
| btn.join | Tham gia | 12 | UI-01 |
| btn.settings | Cài đặt | 12 | UI-01 |
| btn.quit | Thoát | 10 | UI-01 |
| btn.delete_world | Xóa thế giới | 16 | UI-01 |
| btn.create | Tạo | 8 | UI-02 |
| btn.enter | Vào | 8 | UI-04 |
| btn.skip | Bỏ qua | 10 | UI-05 |
| btn.ready | Sẵn sàng | 12 | UI-11 |
| btn.unready | Bỏ sẵn sàng | 14 | UI-11 |
| btn.kick | Mời ra | 12 | UI-11 |
| btn.craft | Chế | 8 | UI-13 |
| btn.refine | Tinh chế | 10 | UI-13 |
| btn.craft_missing | Chế phần thiếu | 18 | UI-13 |
| btn.confirm_plan | Chế cả chuỗi | 16 | UI-13 |
| btn.upgrade | Nâng cấp | 12 | UI-16 |
| btn.buy | Mua | 8 | UI-15 |
| btn.repair | Sửa | 8 | UI-17 |
| btn.install | Lắp | 8 | UI-18 |
| btn.trade | Giờ giao thương | 18 | UI-38 |
| btn.night | Đi đêm | 10 | UI-38 |
| btn.skip_evening | Bỏ qua tối nay | 18 | UI-38 |
| btn.repair_port | Sửa Cảng | 18 | UI-38 |
| btn.agree | Đồng ý | 10 | HTR-01 |
| btn.no | Không | 8 | HTR-01 |
| btn.open_shift | Mở bán | 8 | UI-14 |
| btn.add | Thêm | 8 | UI-14 |
| btn.remove | Bỏ | 8 | UI-14 |
| btn.accept | Nhận | 8 | UI-46 |
| btn.decline | Từ chối | 10 | UI-46 |
| btn.sleep | Ngủ | 8 | UI-44 |
| btn.keep | Giữ món này | 14 | UI-35 |
| btn.continue | Tiếp tục | 12 | UI-43 |
| title.trip_summary | Tổng kết chuyến | 20 | UI-39 |
| lbl.sum.out | Thoát | 10 | UI-39 |
| lbl.sum.fail | Thất bại | 10 | UI-39 |
| lbl.sum.kept | Mang về | 10 | UI-39 |
| lbl.sum.lost | Mất | 8 | UI-39 |
| lbl.sum.storing | Đang nhập kho | 16 | UI-39 |
| lbl.sum.stored | Đã vào kho chung | 20 | UI-39 |
| lbl.ready_count | Sẵn sàng {a}/{b} | 18 | HTR-05 |
| lbl.ready_hint | Rời khu là hủy Sẵn sàng | 28 | HTR-05 |
| lbl.not_ready | Chưa sẵn sàng | 16 | HTR-05 |
| lbl.res.rank_keep | Quyền đã mở không bị thu hồi | 32 | UI-43 |
| tab.note.goal | Mục tiêu | 10 | UI-19 |
| tab.note.life | Driftlife | 10 | UI-19 |
| tab.note.item | Vật phẩm | 10 | UI-19 |
| tab.note.map | Bản đồ | 10 | UI-19 |
| tab.note.recipe | Công thức | 12 | UI-19 |
| tab.note.clue | Manh mối | 10 | UI-19 |
| set.ui_scale | Cỡ chữ và nút | 16 | UI-51 |
| set.reduce_motion | Giảm rung và chuyển động | 28 | UI-51 |
| btn.invite | Mời bạn | 12 | UI-50 |
| btn.back | Quay lại | 12 | UI-54 |
| btn.confirm | Xác nhận | 12 | UI-54 |
| btn.leave_anyway | Vẫn thoát | 12 | UI-54 |
| btn.menu_main | Về menu chính | 18 | UI-50 |
| btn.delete | Xóa | 8 | UI-54 |
| btn.retry | Thử lại | 10 | UI-01 |
| btn.swap | Hoán đổi | 12 | UI-52 |
| btn.reset | Mặc định | 12 | UI-52 |
| title.create | Tạo thế giới | 16 | UI-02 |
| title.join | Tham gia thế giới | 20 | UI-04 |
| title.airlock | Cửa khí | 12 | UI-11 |
| title.storage | Kho | 8 | UI-12 |
| title.workshop | Xưởng | 8 | UI-13 |
| title.upgrade | Nâng cấp | 12 | UI-16 |
| title.shop | Shop | 8 | UI-15 |
| title.repair | Sửa khoang | 14 | UI-17 |
| title.engine | Động cơ chính | 16 | UI-18 |
| title.notebook | Sổ tay | 10 | UI-19 |
| title.evening | Tối nay làm gì? | 18 | UI-38 |
| title.sleep | Buồng ngủ đông | 16 | UI-44 |
| title.cargo | Cargo | 8 | UI-31 |
| title.map | Bản đồ | 10 | UI-33 |
| title.choking | Ngạt | 8 | UI-34 |
| title.failed | Chuyến thất bại | 18 | UI-35 |
| title.out | Đã thoát | 10 | UI-36 |
| title.waiting | Chờ cả nhóm | 14 | UI-37 |
| title.spectate | Đang theo dõi {name} | 32 | UI-37 |
| title.prepare | Chuẩn bị phiên bán | 20 | UI-14 |
| title.report | Báo cáo phiên bán | 20 | UI-43 |
| title.paused | Tạm dừng | 12 | UI-50 |
| title.menu | Menu | 8 | UI-50 |
| title.keys | Đổi phím | 12 | UI-52 |
| title.confirm_delete | Xóa thế giới {name}? | 36 | UI-54 |
| title.confirm_menu | Về menu chính? | 20 | UI-54 |
| title.confirm_shift | Mở bán bây giờ? | 20 | UI-54 |
| lbl.keep_one | Chọn đúng 1 đơn vị để giữ | 28 | UI-35 |
| lbl.lose | Sẽ mất | 10 | UI-35 |
| lbl.quest_safe | Vật nhiệm vụ không mất | 28 | UI-35 |
| lbl.nothing_to_lose | Không có gì để mất | 24 | UI-35 |
| lbl.empty_trip | Chuyến trống | 14 | UI-36 |
| lbl.wait_team | Đồ vào kho khi cả nhóm xong | 32 | UI-36 |
| lbl.no_station | Chưa dùng được trạm | 24 | UI-37 |
| lbl.shared | Chung cả nhóm | 16 | UI-16 |
| lbl.personal | Của bạn | 10 | UI-16 |
| lbl.max | Tối đa | 10 | UI-16 |
| lbl.need | Cần {n} {item} | 32 | UI-17 |
| lbl.have | Có {n} | 10 | UI-13 |
| lbl.plan_preview | Sẽ chế trước các món này | 32 | UI-13 |
| lbl.substitute | Chọn vật liệu thay thế | 28 | UI-13 |
| lbl.stock_today | Hôm nay còn {n} | 18 | UI-15 |
| lbl.required_part | Linh kiện cần cho truyện | 28 | UI-15 |
| lbl.engine_need | Van, loot boss, vật liệu | 28 | UI-18 |
| lbl.menu_slots | Menu {n}/{m} loại | 18 | UI-14 |
| lbl.use_stock | Dùng {n} có sẵn | 18 | UI-14 |
| lbl.load_total | Nạp {n} suất mới | 20 | UI-14 |
| lbl.loss_warning | Nguyên liệu nạp mà không dùng sẽ mất | 40 | UI-14 |
| lbl.confirm_load | Nạp {n} suất vào máy. Phần thừa mất | 44 | UI-54 |
| lbl.no_undo | Không hoàn tác được | 24 | UI-54 |
| lbl.max_value | Doanh thu tối đa {n} Tally | 32 | UI-14 |
| lbl.dock | Dock {n} | 10 | UI-40 |
| lbl.sold_out | Hết suất | 10 | HCH-04 |
| lbl.shift_left | Còn {m}:{s} | 16 | HCH-01 |
| lbl.last_orders | Ngừng nhận tàu | 16 | HCH-01 |
| lbl.tally | Tally {n} | 14 | HCH-02 |
| lbl.waste_near | Gần đầy | 10 | HCH-15 |
| lbl.waste_full | Khay đầy | 20 | HCH-15 |
| lbl.heat_hot | Máy nóng | 10 | HCH-16 |
| lbl.heat_over | Quá nhiệt | 12 | HCH-16 |
| lbl.in_use | Đang dùng | 12 | UI-46 |
| lbl.svc.recharge | Nạp năng lượng | 16 | HCH-18 |
| lbl.svc.hull | Vá vỏ | 8 | HCH-18 |
| lbl.svc.diag | Chẩn đoán | 12 | HCH-18 |
| lbl.svc.offered | Được mời | 10 | UI-46 |
| lbl.svc.accepted | Đã nhận | 10 | UI-46 |
| lbl.svc.done | Xong | 8 | UI-46 |
| lbl.svc.declined | Đã từ chối | 12 | UI-46 |
| lbl.svc.failed | Hỏng | 8 | UI-46 |
| lbl.res.orders | Đơn giao được {a}/{b} | 26 | UI-43 |
| lbl.res.left | Tàu rời khi chưa giao | 28 | UI-43 |
| lbl.res.goods | Doanh thu sản phẩm | 22 | UI-43 |
| lbl.res.tip | Tip | 8 | UI-43 |
| lbl.res.service | Dịch vụ | 10 | UI-43 |
| lbl.res.total | Tổng Tally | 14 | UI-43 |
| lbl.res.rp | Uy tín {n} | 14 | UI-43 |
| lbl.res.rank | Hạng {n}, cao nhất {m} | 28 | UI-43 |
| lbl.res.kept | Thành phẩm về kho | 20 | UI-43 |
| lbl.res.wasted | Nguyên liệu đã mất | 22 | UI-43 |
| lbl.phase.morning | Sáng | 8 | HTR-02 |
| lbl.phase.afternoon | Chiều | 8 | HTR-02 |
| lbl.phase.evening | Tối | 8 | HTR-02 |
| lbl.day | Ngày {n} | 10 | HTR-02 |
| hud.dist | {n} m | 10 | HUD-22 |
| lbl.wait_names | Chờ: {names} | 32 | HTR-01 |
| lbl.proposes_shift | {name} muốn mở bán | 28 | HTR-01 |
| lbl.proposes_night | {name} muốn đi đêm | 28 | HTR-01 |
| lbl.proposes_skip | {name} muốn bỏ qua pha | 32 | HTR-01 |
| lbl.saved | Đã lưu | 10 | HTR-03 |
| lbl.room_broken | Đang hỏng | 12 | HTR-04 |
| lbl.room_need_npc | Cần người phụ trách | 22 | HTR-04 |
| lbl.clock_runs | Thời gian vẫn chạy | 22 | UI-50 |
| lbl.how_to | Cách chơi | 12 | UI-19 |
| lbl.room_full | Phòng đầy | 12 | UI-04 |
| lbl.soon | Sắp có | 10 | UI-02 |
| lbl.no_friends | Chưa có bạn nào đang chơi | 32 | UI-04 |
| lbl.last_save | Lần lưu: Ngày {n} | 24 | UI-01 |
| lbl.final_day | Ngày cuối | 12 | UI-01 |
| confirm.leave_trip | Thoát bây giờ mất đồ của chuyến này | 40 | UI-54 |
| confirm.leave_shift | Thoát bây giờ về lần lưu gần nhất | 40 | UI-54 |
| confirm.leave_save | Lần sau vào lại ở lần lưu gần nhất | 40 | UI-54 |
| confirm.leave_host | Chủ phòng thoát thì phiên kết thúc | 44 | UI-54 |
| err.save_read | Không đọc được bản lưu | 32 | UI-01 |
| err.name_dup | Tên đã dùng | 20 | UI-02 |
| err.code_bad | Mã sai hoặc hết hạn | 32 | UI-04 |
| err.version | Khác phiên bản game | 24 | UI-04 |
| err.net_lost | Mất kết nối | 20 | UI-30 |
| err.host_lost | Mất kết nối chủ phòng | 24 | UI-10 |
| err.save_fail | Lưu lỗi, thử lại | 24 | UI-44 |
| err.no_material | Không đủ vật liệu | 22 | UI-13 |
| err.no_tally | Không đủ Tally | 18 | UI-16 |
| err.no_ingredient | Không đủ nguyên liệu | 24 | UI-14 |
| err.locked | Chưa mở ở chương này | 28 | UI-10 |
| err.choking | Đang ngạt | 12 | UI-31 |
| state.storage_empty | Kho trống | 14 | UI-12 |
| state.bag_empty | Túi trống | 14 | UI-31 |
| state.no_samples | Chưa có mẫu | 14 | UI-21 |
| state.no_blueprints | Hết bản thiết kế | 20 | UI-21 |
| state.first_ship | Chờ tàu đầu tiên | 24 | UI-40 |
| state.menu_full | Menu đầy | 10 | UI-14 |
| state.shop_empty | Shop chưa có hàng | 22 | UI-15 |
| state.shop_sold | Hết hàng hôm nay | 20 | UI-15 |
| state.done | Xong | 8 | UI-18 |
| state.no_signal | Mất tín hiệu | 16 | UI-33 |
| state.saving | Đang lưu | 12 | UI-44 |
| state.unset | Chưa gán | 12 | UI-52 |
| state.fixed | Cố định | 12 | UI-52 |
| set.text_size | Cỡ chữ | 12 | UI-51 |
| set.reduce_flash | Giảm nhấp nháy | 28 | UI-51 |
| set.aim_assist | Hỗ trợ ngắm | 16 | UI-51 |
| set.hints | Gợi ý cho người mới | 22 | UI-51 |
| set.rumble | Rung tay cầm | 16 | UI-51 |
| set.hold_toggle | Khi khoan, bắt, mở | 22 | UI-51 |
| set.vol_master | Âm lượng tổng | 20 | UI-51 |
| set.vol_music | Nhạc | 12 | UI-51 |
| set.vol_sfx | Hiệu ứng | 14 | UI-51 |
| set.vol_alert | Cảnh báo | 14 | UI-51 |
| set.vol_voice | Giọng nói | 14 | UI-51 |
| set.captions | Chú thích âm | 20 | UI-51 |
| lbl.save_summary | Ngày {n}, buổi {buổi}. Chương {c} | 34 | UI-01 |
| lbl.trip_open | Chuyến dở sẽ mất đồ và mất pha {buổi} | 44 | UI-01 |
| btn.start | Bắt đầu | 10 | UI-01 |
| lbl.intro | Trạm hỏng rồi. Ra ngoài nhặt đồ về sửa. | 44 | UI-01 |
| lbl.save_overwrite | Tạo thế giới mới sẽ ghi đè bản này | 40 | UI-01 |
| btn.howto | Cách chơi | 12 | UI-01 |
| lbl.demo_tag | Demo chương 1 | 16 | UI-01 |
| lbl.same_stats | Hai người bay và làm việc như nhau. | 40 | UI-02 |
| title.howto | Cách chơi | 12 | UI-55 |
| lbl.need_kbm | Cần bàn phím và chuột. | 28 | UI-55 |
| hint.select | Chọn | 8 | UI-01 |
| hint.enter | Vào | 8 | UI-01 |
| hint.tab_group | Đổi trang | 10 | UI-51 |
| hint.adjust | Chỉnh | 8 | UI-51 |
| hint.default | Về mặc định | 14 | UI-51 |
| set.group_display | Hình ảnh | 12 | UI-51 |
| set.group_controls | Điều khiển | 12 | UI-51 |
| set.group_access | Hỗ trợ | 12 | UI-51 |
| set.group_audio | Âm thanh | 12 | UI-51 |
| set.fullscreen | Chế độ màn hình | 16 | UI-51 |
| set.fullscreen.note | Toàn màn hình thì ẩn thanh của trình duyệt. | 90 | UI-51 |
| set.fullscreen.denied | Chỗ đang mở game chưa cho toàn màn hình. Mở link bằng Chrome hoặc Edge rồi bấm lại. | 90 | UI-51 |
| set.fullscreen.ios_link | iPhone không cho trang web mở toàn màn hình. | 70 | UI-51 |
| set.fullscreen.ios_app | Bấm Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở game từ đó. | 70 | UI-51 |
| set.fullscreen.unsupported | Chỗ đang mở game không cho toàn màn hình. Mở link bằng Chrome hoặc Edge. | 90 | UI-51 |
| set.brightness | Độ sáng | 12 | UI-51 |
| set.on | Bật | 6 | UI-51 |
| set.off | Tắt | 6 | UI-51 |
| set.desc.fullscreen | Phủ game kín màn hình. Tắt để chơi trong cửa sổ. | 120 | UI-51 |
| set.desc.brightness | Kéo tới khi vừa đủ nhìn thấy cảnh phía sau. | 120 | UI-51 |
| set.desc.ui_scale | Phóng to hoặc thu nhỏ chữ và nút. Vị trí các khung giữ nguyên. | 120 | UI-51 |
| set.desc.hints | Hiện một dòng chỉ cách làm khi gặp việc mới. | 120 | UI-51 |
| set.desc.reduce_motion | Bớt rung và chuyển động trôi trên màn. Nên bật nếu bạn dễ chóng mặt. | 120 | UI-51 |
| set.desc.vol_master | Chỉnh mọi âm trong game. | 120 | UI-51 |
| set.desc.vol_music | Chỉ chỉnh nhạc nền. | 120 | UI-51 |
| set.desc.vol_sfx | Tiếng dụng cụ, va chạm và sinh vật. | 120 | UI-51 |
| set.desc.vol_alert | Bíp Oxy thấp và các tiếng báo nguy. | 120 | UI-51 |
| set.desc.vol_voice | Lời thoại của nhân vật và tiếng báo của trạm. | 120 | UI-51 |
| set.desc.captions | Hiện chữ cho âm quan trọng, kèm hướng phát ra. | 120 | UI-51 |
| set.desc.remap | Gán lại phím và nút tay cầm. | 120 | UI-51 |
| set.desc.rumble | Tay cầm rung khi va chạm và báo nguy. | 120 | UI-51 |
| set.desc.reduce_flash | Đèn và cảnh báo đang chớp chuyển sang sáng đều. | 120 | UI-51 |
| set.desc.aim_assist | Tia dụng cụ tự hút nhẹ vào mục tiêu gần. | 120 | UI-51 |
| set.desc.hold_toggle | Đổi sang Bấm phím: bấm một lần để làm, bấm lần nữa để dừng. | 120 | UI-51 |
| set.quality | Chất lượng hình | 20 | UI-51 |
| set.preset_low | Nhẹ máy | 10 | UI-51 |
| set.preset_mid | Cân bằng | 10 | UI-51 |
| set.preset_high | Đẹp nhất | 10 | UI-51 |
| set.hold | Giữ phím | 10 | UI-51 |
| set.press | Bấm phím | 10 | UI-51 |
| set.desc.quality | Đặt nhanh bụi và đèn theo sức máy. | 120 | UI-51 |
| cap.oxy_low | Bíp: Oxy thấp | 20 | HUD-21 |
| cap.dock | Tàu vào dock {n} | 24 | UI-40 |
| cap.big_attack | Sắp có đòn lớn | 24 | UI-30 |
| story.box | {câu thoại} | 80 | UI-53 |
| story.bubble | {lời bong bóng} | 60 | UI-40 |
| notebook.line | {dòng Sổ tay} | 60 | UI-19 |
| notebook.ve_tikko | Linh dịch: trong xác Cinder có con vật quấn quanh lõi sáng. Tàu Oru gọi nó là Con Ôm Sáng. | 120 | UI-19 |
| tut.t01 | {move} đi theo vệt sáng | 40 | T01 |
| tut.t02 | Mục tiêu ở góc phải, {notebook} Sổ tay | 40 | T02 |
| tut.t03 | Chọn đồ ở Cửa khí rồi Sẵn sàng | 40 | T03 |
| tut.t04 | {move} để bay tới vòng sáng | 40 | T04 |
| tut.t06 | Hết Oxy là thua chuyến | 40 | T06 |
| tut.t07 | {interact} để nhặt phế liệu | 40 | T07 |
| tut.t11 | {bag} mở Cargo, tính bằng kg | 40 | T11 |
| tut.t10 | Cargo đầy thì thả bớt hoặc quay về | 40 | T10 |
| tut.t08 | Giữ {tool} tới khi vỡ | 40 | T08 |
| tut.t38 | Giữ {interact} để mở container | 40 | T38 |
| tut.t09 | Bay về hành lang sáng | 40 | T09 |
| tut.t12 | Đủ vật liệu thì xác nhận sửa | 40 | T12 |
| tut.t32 | {map} mở bản đồ | 40 | T32 |
| tut.t67 | Hôm nay bay được 2 chuyến trước khi tối | 40 | T67 |
| tut.t68 | Càng xa trạm, Oxy hao càng nhanh. | 40 | T68 |
| tut.t69 | Giữ {use} bơm Oxy trước khi ra | 40 | T69 |
| toast.phase.noon | Buổi chiều | 12 | HTR-02 |
| toast.phase.eve | Buổi tối | 12 | HTR-02 |
| lbl.gate.morning | Chuyến sáng | 16 | UI-11 |
| lbl.gate.noon | Chuyến chiều | 16 | UI-11 |
| lbl.gate.night | Chuyến đêm | 16 | UI-11 |
| tut.t13 | Giữ {tool} tới đầy vòng | 40 | T13 |
| tut.t19 | Giữ bám tới khi đầy vòng để bắt | 40 | T19 |
| tut.t39 | Vòng rung: ngắm theo trước khi thoát | 40 | T39 |
| tut.t14 | Thấy báo đòn thì {dash} để né | 40 | T14 |
| tut.t31 | Mỗi lần Dash tốn Oxy | 40 | T31 |
| tut.t36 | Giữ {use} dùng bình hồi Oxy | 40 | T36 |
| tut.t54 | Bình dự trữ trên map có hạn | 40 | T54 |
| tut.t16 | Giữ {interact} để kéo buồng ngủ | 40 | T16 |
| tut.t29 | Manh mối đã ghi vào Sổ tay | 40 | T29 |
| tut.t15 | Giữ {recall} ở Beacon để về | 40 | T15 |
| tut.t17 | Chọn công thức rồi bấm Chế | 40 | T17 |
| tut.t40 | Bộ kích nguồn mở được cửa này | 40 | T40 |
| tut.t41 | Đổi ô đúng dụng cụ cho từng vật liệu | 40 | T41 |
| tut.t21 | Bấm Mở bán để đón khách | 40 | T21 |
| tut.t22 | Tàu chờ có hạn, xem thanh trên tàu | 40 | T22 |
| tut.t23 | Lấy hàng, giao cho tàu | 40 | T23 |
| tut.t24 | {interact} giao cho tàu đúng món | 40 | T24 |
| tut.t26 | Xem phần Mất để biết đã phí gì | 40 | T26 |
| tut.t64 | Tikko bán bình Oxy. Mai bay xa hơn | 40 | T64 |
| tut.t65 | Hình của Tikko nằm trong Sổ tay | 40 | T65 |
| tut.t66 | Nạp mà không dùng sẽ mất | 40 | T66 |
| lbl.goal_sleep | Nghỉ ở Buồng ngủ đông | 30 | UI-10 |
| lbl.goal_core | Dụ nó húc tường rồi bắn lõi | 30 | UI-30 |
| lbl.hint_off | Tắt gợi ý | 16 | T30 |
| tut.t51 | Đã biết chỗ con thú lớn | 40 | T51 |
| tut.t28 | Shop có van cần cho động cơ | 40 | T28 |
| tut.t48 | Tối nay: bán, đi đêm hoặc bỏ qua | 40 | T48 |
| tut.t27 | Nâng cấp có hiệu lực ngay | 40 | T27 |
| tut.t42 | Đầy thì giữ {interact} để nén | 40 | T42 |
| tut.t43 | Máy nóng, giữ {interact} làm mát | 40 | T43 |
| tut.t44 | Giữ {interact} để reset dock | 40 | T44 |
| tut.t45 | Giữ rồi thả trong vùng sáng | 40 | T45 |
| tut.t58 | {decline} để từ chối, không bị phạt | 40 | T58 |
| tut.t46 | Vá từng điểm hỏng trên vỏ | 40 | T46 |
| tut.t47 | Chọn module đang bất thường | 40 | T47 |
| tut.t49 | Stasis Gun làm tê liệt, không sát thương | 40 | T49 |
| tut.t59 | Giữ {interact} bắt con đang tê liệt | 40 | T59 |
| tut.t60 | Xa quá bị đẩy vào | 40 | T60 |
| tut.t61 | Hốc có đèn là bên trong có đồ. | 40 | T61 |
| tut.t62 | Oxy còn nửa. Về lối này. | 40 | T62 |
| tut.t63 | Oxy sắp hết. Về ngay! | 40 | T63 |
| tut.t35 | Giữ {interact} để trao đồ cho bạn | 40 | T35 |
| tut.t50 | Đạn đầy lại mỗi chuyến | 40 | T50 |
| tut.t53 | Chọn 1 món giữ, còn lại mất | 40 | T53 |
| tut.t33 | {ping} để ping cho đồng đội | 40 | T33 |
| tut.t20 | Bay tới bạn hoặc vùng thoát | 40 | T20 |
| tut.t52 | Giữ {share} chia Oxy cho bạn | 40 | T52 |
| tut.t57 | {move} đổi người đang theo dõi | 40 | T57 |

set.fullscreen.ios_app: nhãn menu "Chia sẻ", "Thêm vào Màn hình chính" chờ thử trên iPhone thật (cả Chrome lẫn Safari).

### 2.14 Bố cục màn và hình giao diện

Lead duyệt hướng giao diện theo Concept Art v2 ngày 2026-12-24 ("Duyệt hướng này"). **Tọa độ, thứ tự đọc, trạng thái và phím của từng màn nằm ở [ux-tung-man.md](../../ban-giao/ui-concept/ux-tung-man.md), không chép lại ở đây.** Mục này giữ phần luật chung. Số đo và màu vẫn đổi được sau khi chơi thử. Luật màn ở 2.4 đến 2.7. Khung, hình và cách ghép ở `art/C/18-ui/ban-giao-d5.md`. Bản navy cũ đã bỏ.

#### Luật chung

- Khung thiết kế 1920 x 1080, thu theo cùng tỉ lệ. Lề an toàn: HUD và thứ bám theo vật 5%, màn đầy và hộp 3%.
- Giao diện là đồ nghề cứu hộ: khung chính trắng ngà cho thứ đọc kỹ (lời thoại, chi tiết món, đơn, hộp xác nhận), khung phụ navy cho HUD và danh sách. Mỗi màn tối đa một khung trắng lớn.
- Chuột: trỏ để xem, bấm để làm, con lăn để cuộn. Không thao tác nào bắt buộc kéo thả hay nhấp đúp.
- Bàn phím: mũi tên đi trong vùng, Tab và Shift Tab nhảy vùng, Enter bấm, Esc lùi một lớp. Màn nào gán phím riêng cho Tab (Cargo, Kho) thì theo màn đó. Mở màn thì focus ở thứ cần chọn đầu tiên, không có gì để chọn thì ở nút chính.
- Mỗi màn một nút chính. Nút tắt luôn kèm lý do bằng chữ.
- Lúc đang bay (Cargo, World Map): mô phỏng vẫn chạy, E, Space, Shift không kích hoạt nút.
- Trạng thái không bao giờ chỉ dựa vào màu. Chữ nhỏ nhất 20 px ở 1080p, chữ tương phản từ 4,5.

#### Bảng màu giao diện

Màu lấy từ `art/C/18-ui/ban-giao-d5.md`. Tương phản đo lại theo WCAG ngày 2026-12-24.

| Dùng cho | Mã | Nền | Tương phản |
|---|---|---|---|
| Chữ trên khung chính | `#1D2045` | `#F3EFE6` | 13,6 |
| Chữ phụ trên khung chính | `#565A80` | `#F3EFE6` | 5,8 |
| Chữ trên khung phụ | `#EAF1FF` | `#1B2050` | 13,5 |
| Chữ phụ, tên mục khóa (kèm ổ khóa) | `#AAB6DC` | `#1B2050` | 7,6 |
| Nút chính cam Ember, chữ navy | `#1D2045` | `#F26B1D` | 5,1 |
| Oxy, chỉ dùng cho Oxy | `#62DDEB` | `#1B2050` | 9,5 |
| Oxy thấp, gần đầy, gần kẹt | `#FFF08A` | `#1B2050` | 13,2 |
| Oxy nguy, mất | `#FF6B6B` | `#1B2050` | 5,5 |
| Đủ, xong (kèm dấu) | `#6FDDA0` | `#1B2050` | 9,1 |
| Thiếu trên khung trắng (kèm dấu) | `#B3261E` | `#F3EFE6` | 5,7 |

- Không viết chữ trắng trên nút cam (3,0).
- Slot: Việt ▽ `#F26B1D`, Niamh ◇ `#D6309B`, luôn kèm hình. Màu slot chỉ tô hình và viền, không dùng làm màu chữ (cam trên trắng 2,7, hồng tím trên navy 3,5). Trên khung trắng thì hình slot có viền navy.
- Cam Ember vừa là nút chính vừa là màu của Việt. Phân biệt bằng hình: nút có khung và chữ, Việt có ▽.

#### Phông

Montserrat (OFL, đủ dấu tiếng Việt, file ở `greybox-web/phong/`, Lead chọn 2026-12-24). Số chính 56, tên màn 40, câu nói 32, tiêu đề khối và nút 26, nội dung 22, nhỏ nhất 20. Mỗi màn chỉ một thứ cỡ 56 hoặc 40. Số trong bảng dùng chữ số cùng bề ngang.

#### HUD-20 đang bắt

Bám theo con vật, không nằm ở mép màn. Đọc theo thứ tự: hình vòng, chữ, âm. Một người chỉ có một vòng vì chỉ có một Tether.

| Thành phần | Vị trí và cỡ |
|---|---|
| Vòng | Màu theo bảng dưới. Tâm là tâm con vật trên màn. Đường kính bằng bề ngang con vật cộng 32 px, tối thiểu 96 px, tối đa 220 px. Nét trắng 10 px có viền tối 2 px mỗi bên, trên một rãnh tối mờ |
| Chữ trạng thái | Ngay trên vòng, cách 16 px, căn giữa, 28 px đậm, nền tối. Con vật sát mép trên thì chữ xuống dưới vòng. Chữ luôn đứng thẳng và kéo vào trong lề an toàn |
| Thẻ kết quả | 280 x 112 px, đáy thẻ cách tâm con vật 64 px phía trên, đứng yên tại chỗ con vật lúc kết thúc, không bám theo người |

```
      [ Đang bắt ]               [ Giữ lại! ]              [ ! Sắp thoát ]
        .-"""-.                    . - - .                     .- -.
       /  con  \                  '  con  '                   ' con '
       \  vật  /                  '  vật  '                   ' vật '
        '-...-'                    ' - - '                     '- -'
   liền, đầy dần              đứt, rung, đứng yên       đứt, co còn 80%, nháy
```

| Trạng thái | Hình | Chữ | Âm | Hiện bao lâu |
|---|---|---|---|---|
| Đang giữ | Cung màu chữ sáng, nét liền, đầy theo tiến độ, từ đỉnh theo chiều kim đồng hồ | "Đang bắt" | Tiếng kéo cao dần theo tiến độ | Suốt lúc giữ hợp lệ |
| Lệch | Cung tiến độ đứng yên, đổi sang nét đứt màu cam Ember, rung ngang 6 px | "Giữ lại!" | Tiếng đứt quãng, đổi cao độ | Tới khi chỉnh lại, hoặc sang Sắp thoát |
| Sắp thoát | Nét đứt cam, vòng co còn 80%, nháy 3 lần mỗi giây | Dấu chấm than tam giác và "Sắp thoát" | Bíp nhanh | Phần cuối Grace Period, khi còn dưới 40% (số tạm) |
| Bắt được | Vòng khép kín, lóe một lần, con vật thu về phía người trong 0,4 giây, rồi hiện thẻ | Thẻ: tên loài, 1 đến 3 sao đặc trên ba ô sao, "+{kg} kg" | Hợp âm, mỗi sao một nốt | Thẻ 2 giây |
| Mẫu chết | Vòng tắt ngay, một dòng chữ nhỏ trên mẫu rơi, không có thẻ hay ô sao | "Mẫu chết: {name}" | Tiếng trầm, khác hẳn tiếng bắt được | Chữ 1 giây rồi mờ, mẫu rơi ra để nhặt tay |

Hai trạng thái phụ: Thoát là vòng vỡ thành bốn mảnh kèm chữ "Thoát", ẩn sau 1 giây. Không bắt được là vòng nét mảnh có gạch chéo kèm chữ "Chỉ gây sát thương", ẩn sau khi ngừng bắn 1 giây.

- Không hiện số sao trước khi bắt xong. Không thanh ở đáy màn, không minigame tách rời (LOCKED D-EXP-15, D-EXP-20).
- Không dùng cyan cho vòng. Tia Tether trong cảnh giữ cyan.
- Vòng, chữ và thẻ vẽ trên lớp che phía trước (tương tác thiết yếu, mục 2.6b).
- Không cần chuột hay phím riêng: người chơi vẫn giữ chuột trái và ngắm.
- Bật giảm chuyển động thì bỏ rung và nháy, giữ nét đứt, co vòng và chữ.

#### Luật thao tác theo màn

| Màn | Luật |
|---|---|
| UI-01 | Một bản lưu. "Thế giới mới" khi đã có bản lưu thì hỏi ghi đè qua UI-54 ở UI-02. Bố cục ở `ui-concept/ux-tung-man.md` U2.16 |
| UI-11 | Bấm món ở kho là đeo vào ô trống đầu tiên, hoặc bấm ô rồi bấm món để thay. Một mình thì Sẵn sàng là đi luôn, co-op theo D-UX-01 và HTR-05 |
| UI-13 | Chế phần thiếu mở UI-54 liệt kê cả chuỗi. Chế xong ngay, không hàng đợi |
| UI-46 | Đi ra xa thì thẻ đóng. Dịch vụ trả phí có Nhận (E) và Từ chối (R) kèm tiền. Chẩn đoán là lưới module, chọn bằng chuột hoặc mũi tên rồi Enter |
| UI-54 | Quay lại có sẵn focus và là nút chính. Esc là Quay lại |

**Phản hồi trận Scrapmaw.** Không thêm gì lên HUD: không thanh HP, không bảng phase, không số neo (LOCKED D-EXP-30). Mọi phản hồi nằm trên con boss và quanh nó, mỗi mốc có một dấu hình và một dấu tiếng.

| Mốc | Trên con boss | Âm |
|---|---|---|
| Neo đang bị Tether đánh | Neo lóe trắng mỗi hit, vết nứt tăng theo ba nấc | Tiếng kim loại, cao dần |
| Neo vỡ | Mảnh văng, cáp đứt buông, chỗ neo tắt đèn hẳn, boss giật lùi | Tiếng gãy lớn |
| Đủ ba neo | Boss rời tổ và đổi dáng, có 2 giây không ra đòn | Tiếng gầm đổi giọng |
| Lõi đang mở hoặc đóng | Vỏ mở rõ hoặc khép kín, lõi đóng thì đạn dội tia | Tiếng dội khi đóng |
| Trúng lõi | Lóe tại điểm trúng, vết nứt lan trên lõi | Tiếng trúng đặc |
| Hạ | Đèn tắt dần, thân rã, loot rơi có cột sáng | Tiếng tắt dài |
| Bỏ trận, boss hồi | Ba neo mọc lại, đèn sáng lại, người chơi quay lại là thấy ngay | Tiếng khóa |

Số nấc nứt và thời lượng là số tạm. Đòn báo trước theo 2.6b.

### 2.15 Chú thích âm (PROPOSED)

Hiện khi bật Chú thích âm, mặc định Tắt. Tên âm theo tab AUDIO ASSETS LIST. "Trái phải" là kèm mũi tên về phía âm phát ra, chỉ hiện khi nguồn lệch hẳn sang một bên. Cảnh báo xếp trên tiếng thường. Lời thoại không nằm ở đây vì chữ luôn hiện.

| Tên âm | Chữ hiện | Trái phải |
|---|---|---|
| SFX_Oxy_Beep | Bíp: Oxy thấp | Không |
| SFX_Enemy_Telegraph | Sắp có đòn lớn | Có |
| SFX_Enemy_Alert | Sinh vật đã thấy bạn | Có |
| SFX_Hazard_Warn | Môi trường sắp gây hại | Có |
| SFX_Suffocate_Loop | Đồng đội đang ngạt | Có |
| SFX_Tether_Slip | Tether sắp tuột | Không |
| SFX_Pod_Pulse | Có nhịp buồng ngủ đông | Có |
| SFX_Ship_Dock | Tàu vào dock {n} | Có |
| SFX_Dock_Timer | Dock {n} sắp bỏ đi | Có |
| SFX_Heat_Warning | Máy sắp quá nhiệt | Có |
| SFX_Machine_Stop | Máy đã dừng | Có |
| SFX_Dock_Stuck | Dock {n} bị kẹt | Có |

## 3. Tham số

Số luật chơi (Oxy, ngạt, Cargo, phiên bán) không lặp ở đây, đọc ở GDD chủ và `config/ReferenceValues.csv`. Bảng này là tham số của giao diện.

| Tên | Giá trị | Nhãn | Ghi chú |
|---|---|---|---|
| Lề an toàn | 5% cho HUD và thứ bám theo vật, 3% cho màn đầy và hộp | REFERENCE cho 5%, PROPOSED cho 3% | 5% là 64 x 36 px ở 720p, 3% là 38 x 22 px |
| Thân chữ tối thiểu | 12 px ở 720p | REFERENCE | Tương đương 18 px ở 1080p |
| Mức cỡ chữ | 90%, 100%, 110%, 125% | PROPOSED | |
| Tương phản chữ thường, chữ lớn, phần tử khóa | 4,5:1, 3:1, 3:1 | REFERENCE | |
| Nhấp nháy tối đa | 3 lần mỗi giây | REFERENCE | |
| Ngưỡng cảnh báo Oxy | 0,5, 0,25, 0,1 | PROTOTYPE | config OxyWarningProfile |
| Cargo | Danh sách, cuộn khi dài | PROPOSED | Không phải giới hạn chứa |
| Số ô Toolbelt | 4 | LOCKED D-EXP-40 | |
| Toast | 2,5 giây, tối đa 3 dòng | REFERENCE | |
| Gợi ý chỉ để đọc | 8 giây | REFERENCE | |
| Giới hạn ký tự gợi ý | 40 | REFERENCE | |
| Số ping và thời gian ping | 3 ping, 8 giây | REFERENCE | |
| Tally bay lên | 150 ms | REFERENCE | |
| Phản hồi nhấn | dưới 0,1 giây | REFERENCE | |
| Camera cảng | Cả cảng trong một khung | REFERENCE | R05 mục 7 |
| Cập nhật HUD đồng đội | 5 lần mỗi giây | REFERENCE | gd-tech xác nhận |
| Bán kính mở fog, tỷ lệ Minimap | TBD | TBD-10 | |

## 4. Trường hợp biên

| Tình huống | Xử lý trên giao diện | Nhãn |
|---|---|---|
| Đang mở Cargo hoặc World Map mà trúng đòn | Màn vẫn mở, viền lóe và âm báo, đóng bằng một phím | PROPOSED |
| Đang mở Cargo mà vào ngạt | Cargo đóng, hiện UI-34, thả món bị khóa | PROPOSED |
| Mẫu bắt được vượt kg còn lại | Hiện "Đầy kg". Con vật ra sao khi Cargo đầy là TBD-12, UI chờ luật | TBD |
| Grace Period hết đúng lúc vòng đầy | Theo kết quả host, UI chỉ hiện một trạng thái cuối | PROPOSED |
| Nhiều con cùng bị che đang báo đòn | Mỗi con một dấu nguồn đòn, chỉ báo mép gộp theo hướng | PROPOSED |
| Đồng đội ngạt ở ngoài màn | Chỉ báo mép có biểu tượng ngạt, ưu tiên cao hơn mọi chỉ báo khác | PROPOSED |
| Người chia Oxy và người nhận cùng cạn | Dừng chia ở mức giữ lại, hai thanh cập nhật theo host | REFERENCE |
| Thất bại mà không có loot | UI-35 rút thành một dòng "Không có gì để mất", bấm Tiếp tục | PROPOSED |
| Không chọn món giữ lại | Thời gian chờ và cách tự chọn là TBD-06 | TBD |
| Người đã thoát, đồng đội cuối cùng thất bại | UI-37 hiện kết quả rồi mở UI-10 khi nhóm kết thúc | PROPOSED |
| Vật nhiệm vụ hoặc loot boss bị mất | UI-35 ghi "Vật nhiệm vụ không mất", loot xuất hiện lại ở khu boss | LOCKED D-EXP-32 |
| Hai người cùng bấm xác nhận sửa, mua, nâng cấp | Host trừ một lần, người bấm sau thấy trạng thái đã xong | LOCKED D-EXP-64 |
| Đơn bị hủy khi đang chế | Máy chế xong, sản phẩm lên quầy, không hiện lỗi | LOCKED D-TRADE-06 |
| Hết giờ khi đang cầm thành phẩm | Hàng về kho, báo cáo tính vào "Thành phẩm về kho" | PROPOSED |
| Người chơi rời phiên bán giữa chừng | Thiết bị người đó khóa được mở, hàng đang cầm trả về quầy. Số tàu không đổi | PROPOSED |
| Thoát game giữa phiên bán | UI-54 cảnh báo: pha Tối tính là đã dùng, nguyên liệu đã nạp bị mất | LOCKED P-GDM-14 |
| Mất kết nối khi đang vào phòng | UI-04 báo "Mất kết nối" rồi về menu, không tự đổi bản lưu | PROPOSED |
| Hai người cùng chế từ kho chung | Host kiểm lại kho lúc bấm, thiếu thì báo "Không đủ vật liệu" ngay, kho không âm | PROPOSED |
| Người đã Ready đổi trang bị hoặc rời khu Cửa khí | Hủy Ready của người đó, HTR-05 cập nhật cho cả nhóm | LOCKED D-UX-01 |
| Cỡ chữ 125% làm tràn HUD | Chỉ chữ và biểu tượng phóng, thanh giữ nguyên bề rộng, toast giảm còn 2 dòng | PROPOSED |
| Cắm và rút gamepad giữa chừng | Glyph phím đổi theo thiết bị dùng gần nhất | PROPOSED |

## 5. Ràng buộc

- Một khung 1280x720 phải chứa đủ HUD mà không che vùng giữa màn (giữ trống ít nhất nửa giữa theo mỗi chiều).
- UI cảng không được che dock khác hay Fabricator khi đang mở.
- Tín hiệu cảnh báo phải đọc được trên nền tối lẫn khi lớp che phía trước trôi qua.
- MVP giới hạn ở Art: dùng lại khuôn thẻ, thanh, vòng cho mọi màn, không vẽ riêng từng màn.

## 6. Yêu cầu cho engineer và tool

1. UI đọc số từ config đã publish, không viết số trong code.
2. HUD đọc trạng thái do host xác nhận cho: Oxy, Cargo, ngạt, chia Oxy, giao hàng, mua, sửa, nâng cấp.
3. Phản hồi đang bắt nhận các trạng thái: ổn định, Grace, sắp thoát, thoát, bắt được kèm sao, chết, không bắt được, kèm phần trăm tiến độ.
4. Phản hồi cảng nhận: đơn đặt, kiên nhẫn, dịch vụ theo trạng thái, máy, chất thải, nhiệt, dock, người đang khóa thiết bị.
5. Strings sinh từ bảng 2.13 bằng `ux/kiem-ux.mjs --xuat`, biến trong ngoặc nhọn điền lúc chạy, phím theo thiết bị.
6. Sự kiện FTUE theo ID bước để đo tỷ lệ hoàn thành từng bước (tên sự kiện do gd-tech, [ky-thuat.md](ky-thuat.md)).
7. Lưu cờ đã xem từng bước theo người chơi.
8. Công tắc debug: ẩn từng phần HUD, tắt từng lớp phản hồi.

## 7. Yêu cầu cho art, UI, audio

| Hạng mục | Cần | Ghi chú |
|---|---|---|
| Icon Cargo | Một icon mỗi loại vật, 1 x 1, không xoay | Mẫu sống và chết dùng chung model, đổi viền màu, sao, nhãn (D-C1-13, D-C1-14) |
| Icon phẩm cấp | Sao 1, 2, 3 và dấu mẫu chết | Đọc được không cần màu |
| Icon hàng bán | Mười món CGO dùng chung một thùng nên bóng gần giống nhau. Ô kho, Cargo và menu luôn kèm tên món. Bong bóng đơn trên tàu (HCH-06) không có chỗ ghi tên thì vẽ món bên trong, không vẽ thùng | PROPOSED, đọc được không cần màu |
| HUD | Thanh Oxy, Cargo, 4 ô Toolbelt, Minimap, hàng đồng đội | Dùng chung khuôn |
| Vòng bắt | Nét liền, nét đứt, rung, co, vỡ | Bộ trạng thái HUD-20 |
| Cảng | Bong bóng đơn, 3 biểu tượng dịch vụ, vạch nhiệt và chất thải, biểu tượng khóa dock | |
| Khuôn thao tác cảng | Một khuôn chung cho bảy hoạt động, chỉ đổi biểu tượng và phần giữa | PROPOSED |
| Component dùng lại | Thanh Oxy và Cargo, huy hiệu Ready, thẻ đồng đội, ô Toolbelt, lời nhắc, ô vật, viền phẩm cấp, đơn dock, thanh kiên nhẫn, dòng kết quả, hộp xác nhận | PROPOSED |
| Đọc hình lớp sâu | Viền slot, dấu nguồn đòn, vùng báo đòn khác nhau về hình | |
| Âm | Cảnh báo Oxy theo ngưỡng, bắt (kéo, lệch, sao), giao hàng, kiên nhẫn, máy | Âm cảnh báo TBD ở config |

## 7b. Cảm giác (game feel)

Bảng đầy đủ ở mục 2.11. Ba khoảnh khắc ưu tiên chỉnh trước: bắt được sống, Oxy chạm ngưỡng nguy cấp, giao hàng được Tally.

## 8. Đo và nghiệm thu

| Tiêu chí | Cách đo | Mục tiêu |
|---|---|---|
| Người chơi mới xong FTUE chương 1 không cần giải thích | Playtest, log hoàn thành từng bước | Không bước nào quá nửa người chơi phải thử lại, ngưỡng cụ thể TBD |
| Đọc Oxy | Hỏi giữa chuyến: còn bao nhiêu | Trả lời đúng khoảng trong một cái liếc |
| Đọc phản hồi bắt | Cho xem video, người xem nói đang ổn hay sắp mất | Phân biệt được ba trạng thái |
| Hiểu mất nguyên liệu | Hỏi sau phiên đầu | Người chơi nói đúng phần nào mất |
| Đọc cảng | Đo thời gian từ lúc bong bóng hiện tới lúc người chơi phản ứng | Số TBD |
| Độ đọc khi bị che | Stress test solo và co-op, ngày và đêm, nhiều độ phân giải | TBD-MAP-02 |
| Cỡ chữ | Soát ở 1280x720 | Không chữ dưới 12 px, không tràn ở 125% |
| Gamepad | Đi hết mọi màn không dùng chuột | 100% |
| Strings | `ux/kiem-ux.mjs` | 0 lỗi |

Test UX trước khi vẽ art (PROPOSED, từ UX V2):

1. Phân biệt được vật ở lớp chơi và bối cảnh.
2. Đọc được Oxy, kg, ô đang cầm, không hiểu nhầm thanh Oxy là đường về.
3. Nhận ra đồng đội bị che, ngạt, đang được chia Oxy, đã thoát hay đã chết.
4. Không dùng được trạm khi còn người ở ngoài.
5. Kho và Xưởng xử lý đúng khi chế nhiều và khi thiếu vật liệu, không có hàng đợi chế.
6. Hiểu nguyên liệu đã nạp sẽ mất trước khi mở bán.
7. Đọc đúng yêu cầu hiện tại ở mỗi dock, thời gian phiên vẫn chạy khi thao tác.
8. Phân biệt thành phẩm được giữ và nguyên liệu mất.
9. Không hiểu nhầm mốc truyện phụ thuộc Hạng cảng.
10. Đọc được ở 1280x720 và 1920x1080, ở cỡ chữ và cỡ giao diện lớn, không cần màu.

## 9. Lệch khỏi tham chiếu (Dave the Diver)

| Mục | Tham chiếu làm thế nào | Mình làm thế nào | Vì sao |
|---|---|---|---|
| Túi | Lưới hiển thị, trang bị tách riêng, cân theo kg | Giữ cấu trúc đó, không phạt khi đầy | LOCKED D-EXP-02, D-EXP-41A |
| Chuẩn bị bán | Chọn thực đơn và số lượng trước giờ mở | Chọn loại và số lượng, nạp nguyên liệu, mất phần thừa | LOCKED D-TRADE-09 đến D-TRADE-12 |
| Phục vụ | Một nhân vật chạy trong quán | Tàu ở 3 dock, máy tự chế, người chơi giao và xử lý sự cố | LOCKED D-TRADE-01, D-TRADE-22 |
| Đo nguy cơ lặn | Thanh Oxy và cảnh báo | Chỉ cảnh báo theo ngưỡng, không tính đường về | LOCKED D-EXP-05 |
| Boss | Thanh HP boss phổ biến trong thể loại | Không thanh HP, đọc qua con boss | LOCKED D-EXP-30 |

## 10. Câu hỏi mở

| # | Câu hỏi | Phương án | Đề xuất |
|---|---|---|---|
| 1 | Có mũi tên mép màn chỉ Recovery Corridor hoặc Recall Beacon không | Đã chốt A: chỉ Minimap (Lead duyệt 2026-12-23) | Xét lại nếu thử greybox thấy người chơi hay lạc |
| 2 | Vòng bắt có hiện số sao dự kiến trước khi bắt xong không | A: không, đọc qua ba mức vết thương của con vật. B: hiện sao dự kiến trên vòng | A, đo ở prototype, thêm B nếu người chơi không đọc được |
| 3 | Chọn 1 món khi thất bại có giới hạn thời gian không (TBD-06) | A: không giới hạn. B: co-op 20 giây rồi tự giữ món giá trị nhất, một mình không giới hạn | B |
| 4 | Buổi tối và bỏ qua pha trong co-op ai quyết (I-CFG-12) | A: mọi người online đồng ý. B: host quyết | A |

Việc còn chờ nơi khác: TBD-04 (đối chiếu nguyên văn D-EXP-05), TBD-05 (mức chia Oxy, ngưỡng thoát ngạt), TBD-10 (bản đồ), TBD-12 (bắt khi Cargo đầy), TBD-26 (nhận và hủy dịch vụ), TBD-C1-01 (cấp nguyên liệu cho đơn đầu), số ô quầy thành phẩm.

## Co-op 1 đến 4 người

| Việc | Giao diện | Nhãn |
|---|---|---|
| Xuất phát | Mọi người online Ready ở UI-11, không đếm ngược | LOCKED D-EXP-65 |
| Về | Thoát ở lối khác nhau được. Người xong trước vào UI-37, không dùng trạm | LOCKED D-EXP-56, D-EXP-59 |
| Ngạt và cứu | UI-34, hàng đồng đội có đồng hồ, Chia Oxy | LOCKED D-EXP-06, D-EXP-60 |
| Chết | Camera theo đồng đội còn sống, không tương tác | LOCKED D-EXP-57 |
| Chung và riêng | Kho, Tally, Blueprint ghi "Chung cả nhóm". Vũ khí, dụng cụ, cấp ghi "Của bạn" | LOCKED D-EXP-43, D-EXP-63 |
| Cảng | Khóa thiết bị theo người đang dùng, một đơn quyết toán một lần | PROPOSED |
| Tạm dừng | Từ 2 người không tạm dừng, menu ghi "Thời gian vẫn chạy" | REFERENCE khung C7 |
| Kết nối | Giữ chỗ 15 giây, quá hạn tính như thất bại | PROPOSED khung C10 |

## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-11-20 | Viết mới bản đủ GDD UX / UI | Brief GD-029 | gd-ux |
| 2026-11-20 | Sửa theo gd-qa vòng 1: Esc, 16:10, tiêu chí 7, HTR-01 đến HTR-04, Nghỉ giao thương, âm lượng và chú thích âm, FTUE thêm T31 đến T35, tín hiệu K22 K23 K24 C10, đổi mã HUD-nn và HCH-nn, strings 225, cổng kiểm chuỗi trạng thái | GD-031 lỗi 1 đến 32, khung lần 4 | gd-ux |
| 2026-11-20 | Đợt 4: K23 ba điểm tự lưu và thoát giữa chuyến theo C10 (luật 23, UI-44, HTR-03), K22 tín hiệu cửa khí, K26 thêm HUD-15 trần hồi Oxy và phím Dùng vật tiêu hao, K27 đang ngạt không trao không thả (T35 đổi, thêm T36), HTR-01 kết quả hết giờ cho Mở giao thương và Nghỉ giao thương, bỏ chữ chờ GDM, The Scattering | Brief đợt 4, log GDM dòng 60 đến 72, GD-031 vòng 2 | gd-ux |
| 2026-11-20 | Đợt 9: giờ giao thương theo khung bán sushi của Dave. UI-14 thành Bảng tàu và danh mục bán, UI-41 thành bong bóng gọi món, UI-42 thành bơm khí, HCH-01 đến HCH-11 viết lại, FTUE T21 đến T26 viết lại và thêm T37, input giờ giao thương, game feel giờ giao thương, strings giờ giao thương, bỏ việc nhặt hàng thô và đóng gói trong giờ giao thương | GD-053, Lead chốt 2026-11-20 | gd-ux |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID | Đánh giá humanizer | gd-ux |
| 2026-11-23 | Theo đánh giá wireframe Figma: 35 màn còn 30 (UI-03 bỏ, UI-20 thành trạng thái UI-10, UI-45 vào UI-43, UI-32, UI-41, UI-42 thành HUD-16, HCH-06, HCH-12), thêm UI-54 hộp xác nhận, xóa thế giới ở UI-01, HUD-17 boss, HUD-18 Choáng trên Driftlife, đai 3 đến 5 ô theo `nguoi-choi.md`, link Figma ở 2.8, luật 32, 33 | Lead chọn sửa ux-ui.md, báo cáo `production/reports/2026-11-23-wireframe-figma.md` | GDM |
| 2026-11-23 | Theo rà chéo Sheet nhóm C (qa/2026-11-23-ra-cheo-C.md): ô Bến ngoài đổi thành mảnh Ember Mooring theo map.md, UI-30 liệt kê đủ thao tác mà Tutorials dạy. Không đổi luật | Lead chọn sửa ux-ui.md, báo cáo `production/reports/2026-11-23-wireframe-figma.md` | GDM |
| 2026-12-20 | Đợt 11 camera isometric và lớp sâu (Lead chốt): HUD-06 tính hướng mũi tên theo trục màn hình mới (Ember ở -X là góc dưới trái, ví dụ (182, 684) ở 1280x720), thêm mục 2.6b UI thế giới (viền slot khi bị lớp 0 che, vòng tầm bay, vạch thả, vùng báo đòn và viền vật nhặt vẽ đè lớp 0), bỏ chiều 14,1 u mặt đất, đổi chữ top-down sang isometric ở UI-10, mục 2.8, UI-40, tường 0,8 u thành 61 px, câu hỏi 11 đến 14 (câu 13 chốt vòng tầm bay r = 0,4 u, 86 x 61 px), hành lang trạm chạy chéo lên phải (rộng 3 u ra 324 px dọc), chỉ báo mép theo vị trí chiếu không theo góc mặt phẳng, thêm dấu nguồn đòn. Không đổi vị trí HUD, luật chơi, số có nguồn | Lead chốt 2026-12-20, brief `briefs/dot11-camera-isometric-lop-sau.md` | gd-ux |
| 2026-12-20 | Đợt 11b sửa QA và môi trường đa dạng: L1 vùng nhìn là hình chữ nhật xoay không phải hình thoi, L2 luật 5 giờ giao thương ghi hai phương án hướng hàng với ràng buộc L + S <= 20 u, L3 hướng hàng chưa chốt (câu 11 chờ Lead), L5 bỏ dấu chấm phẩy ở HUD-06, thêm luật 2.6b: UI thế giới không trỏ vào sinh vật cảnh và thiên thạch lớp sâu | `production/reports/2026-12-20-qa-dot11.md`, brief đợt 11b | gd-ux |
| 2026-12-20 | Lead chốt hướng hàng quầy tới cửa neo là đường chéo (+X, -Z), ngang màn 1515 px: câu hỏi 11 đã chốt, luật 5 và 7 giờ giao thương chỉ giữ phương án đường chéo, bỏ phép tính phương án một trục | Lead 2026-12-20, `log-gdm-tu-quyet.md` dòng 124 | gd-ux |
| 2026-12-20 | Đợt 12 Sơ cứu (Lead chốt): Sơ cứu thay Chia Oxy làm cách cứu người Ngạt. UI-34 chờ đồng đội sơ cứu và đồng hồ vẫn chạy (bỏ "đồng hồ dừng"), khung mẫu bỏ "cần 30 để thoát ngạt", HUD-07 và HUD-14 thêm Sơ cứu, mốc 60 Oxy của người cứu, bảng phím thêm hàng Sơ cứu (F giữ 3 giây, Y), Chia Oxy V chỉ cho đồng đội còn tỉnh, T34 đổi thành Sơ cứu bạn từ 60 Oxy theo `Tutorials.tsv`, game feel Được sơ cứu, strings thêm prompt.first_aid, prompt.first_aid_low, toast.aided, đổi lbl.being_shared thành lbl.being_aided, tut.t34 dùng {first_aid} | Lead chốt 2026-12-20, brief `briefs/dot12-so-cuu.md` | gd-ux |
| 2026-12-23 | GD-083: bảng 2.12 thêm K25 đến K27, bảng 2.13 thêm 3 key chú thích âm (303 thành 306), T29 bỏ giả định đã được `map.md` chốt, xuất lại `strings.tsv` (bản cũ còn chuỗi Chia Oxy của luật cứu người trước đợt 12). Không đổi luật, số | GD-083 | gd-ux |
| 2026-12-25 | GD-115: Home và Cài đặt theo mẫu Lead duyệt, thêm UI-55 Cách chơi, chọn nhân vật chuyển sang UI-02, chữ mới cho UI-01, UI-02, UI-51, UI-55. Thay nút "Xóa thế giới" trên menu bằng một bản lưu ghi đè | GD-115 | gd-ux |
| 2026-12-25 | GD-115 bản 2: Home cân giữa, Cài đặt thêm thẻ nhóm, khung so sánh, cuộn và chín mục mới theo mẫu Lead duyệt | GD-115 | gd-ux |
| 2026-12-23 | Đợt 14: viết lại theo gói bàn giao 22/12. HUD: bỏ vạch đủ về, thời gian còn ước tính, thanh boss, ghim món, hàng ghim, Sơ cứu (thay bằng Chia Oxy), thêm Minimap, phản hồi đang bắt, cảnh báo Oxy theo ngưỡng. Cargo lưới kg thay tải Khối. Đai 3 đến 5 ô thành Toolbelt 4 ô. UI-14 thành Chuẩn bị phiên bán (bỏ bảng tàu, danh mục bán, đơn đặt trước, bơm khí, thùng). Thêm UI-37, UI-38, UI-46. FTUE bỏ T18, T25, T34, T37, thêm T38 đến T59. Bỏ Sơ cứu đợt 12 | GD-SRC-01, D-EXP-05, 06, 07, 30, 41A, 49, D-TRADE-09 đến 19, D-C1-02, 04, 07, D-MAP-01 | gd-ux |
| 2026-12-23 | GD-099: 5 điểm UX V2 (không mũi tên mép màn, không bảng phase boss, D-UX-01 Ready ở Cửa khí và HTR-05, màn mới UI-39 tổng kết cả nhóm, luật màu người chơi và UI). Thêm 10 mục rõ hơn từ UX V2, nhãn PROPOSED | Lead duyệt 2026-12-23, `qa/GD-099-doi-chieu-ux-v2.md` |
| 2026-12-23 | GD-100: thêm mục 2.14 bố cục màn (PROPOSED) cho HUD-20, đợt A, B, C. 2.8: không dùng ảnh làm mẫu. Thêm key hud.capture.kg | Lead 2026-12-23, `briefs/dot20-ui-greybox-web.md` |
| 2026-12-24 | Thêm luật hiện icon hàng bán: kèm tên món, bong bóng đơn vẽ món thay vì thùng (mục 7) | GDM duyệt concept vật phẩm 24/12 |
| 2026-12-24 | 2.14 viết lại theo giao diện mới: bố cục sang `ux-tung-man.md`, bảng màu và phông của D5. 2.1 quy tắc 8: nút chính cam Ember thay Amber. 2.10 thêm T60 đến T63 (PROPOSED) | Lead 2026-12-24, "Duyệt hướng này" |
| 2026-12-24 | Cảng xoay chéo theo G54 mới, thay hàng máy tới dock ngang màn 1515 px. HCH-06 đổi hình ở 50% và 25% | Lead 2026-12-24 | GDM |
| 2026-12-25 | GD-116: T50 tắt sau 1 phát thay vì 1 loạt, vì Plasma Rifle thành súng bắn tỉa (2.10) | Lead chốt dáng bảy vũ khí | gd-combat |
| 2026-12-28 | GD-144: màn tạo thế giới chọn một trong bốn nhân vật | Lead 2026-12-28, DECISIONS | gd-character |
| 2026-12-29 | GD-146: mục 2.7 thêm thẻ tên phòng, dấu mục tiêu dẫn qua từng cửa, bấm bảng tên để tự đi | `ux/tram-di-lai.md`, commit 4aa19a08, GDM duyệt | gd-ux |
| 2026-12-30 | GD-199: ô tiền dùng đồng Tally thay chữ, đồng bay lên khi tàu trả tiền | Lead 2026-12-30 | gd-ux |
| 2026-12-30 | GD-208: thêm dấu chỉ về HUD-23 từ 50% Oxy, sửa HUD-06, HUD-22, T62 | Lead nới luật không chỉ đường về | gd-ux |
| 2026-12-30 | GD-205: nút X mọi bảng, nút Chạy giữ, ô nhiệm vụ có cách làm, tut.t01 | Theo code bản 160 | gd-ux |
