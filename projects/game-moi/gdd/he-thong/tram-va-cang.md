# GDD hệ thống: Trạm và cảng

Project: game-moi (The Novent) | Chủ sở hữu: gd-quan | Trạng thái: viết lại 2026-12-23 theo gói bàn giao 22/12, chờ gd-qa | Nguồn: `config/DecisionRegister.csv`, `nguon/goi-2212/05-Trade-Hour-Core-Design.txt`, `nguon/goi-2212/Chapter-1-Detailed-Design.md`, khung [00-khung-game.md](../00-khung-game.md) K10 đến K17, K20, K35, K36, C3 đến C5, C8, C9

Nhãn LOCKED, PROTOTYPE, REFERENCE, PROPOSED, TBD theo định nghĩa ở đầu khung. PROPOSED không kèm mã I-... hay P-GDM-... là đề xuất của gd-quan. Đề xuất nào cần người khác quyết thì có một dòng ở mục 10. Mã luật: T là trạm, G là Giờ giao thương, S là Sau MVP. Công thức và sản phẩm ở [vat-pham.md](vat-pham.md), giá và mức thưởng ở [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md), màn hình ở [ux-ui.md](ux-ui.md), hồ sơ nhân vật ở [ho-so-nhan-vat.md](ho-so-nhan-vat.md), mốc truyện C1.1 đến C5.7 ở [cot-truyen.md](cot-truyen.md).

## Tóm tắt

Trạm là nhà, cảng là nơi kiếm tiền. Người chơi mang vật liệu về sửa từng khoang của Station Ember, cứu người để mở chức năng, chế và nâng cấp ở Xưởng, rồi buổi tối mở Giờ giao thương.

Giờ giao thương là vòng chơi tay thứ hai của game. Trước phiên, người chơi chọn bán gì, bao nhiêu, và nạp nguyên liệu vào Fabricator. Trong phiên, tàu cập 3 dock, mỗi tàu đặt 1 sản phẩm, Fabricator tự chế theo thứ tự đơn, người chơi lấy thành phẩm đem giao, giữ cho máy không nghẽn và làm dịch vụ cho tàu để kiếm thêm. Nạp thiếu thì hết hàng sớm. Nạp thừa thì phần nguyên liệu chưa dùng mất hết.

Phụ thuộc: vật phẩm và công thức (gd-items), giá và nâng cấp (gd-economy), hồ sơ thương nhân (gd-character), mốc truyện (gd-story), HUD và tutorial (gd-ux).

## Hiện hành

| Mục | Giá trị hiện hành | Nhãn | Phạm vi |
|---|---|---|---|
| Hình dạng trạm | Một tầng, cụm module quanh trung tâm kết nối, bố cục cố định, cảng là khu riêng | LOCKED D-C1-18, D-ST-09 | MVP |
| Chức năng chương 1 | 8: buồng ngủ đông, cửa khí, kho, khoang hãm xoay, Xưởng, khoang liên lạc và Shop, cảng, động cơ giai đoạn 1 | LOCKED D-C1-18 | MVP |
| Sửa khoang | Xác nhận, trừ vật liệu một lần, animation ngắn, hoạt động ngay. Không xuống cấp | LOCKED D-ST-06 | MVP |
| Người cứu | Tỉnh ngay trong ngày, sửa khoang phụ trách để mở chức năng | LOCKED D-ST-05 | MVP |
| Kho | Chung, không giới hạn, tự nhận loot khi cả nhóm kết thúc chuyến | LOCKED D-ST-01 | MVP |
| Xưởng | Tinh chế, chế, nâng cấp tức thời, làm hàng loạt, có Craft Missing | LOCKED D-ST-03, 04 | MVP |
| Shop | Giá cố định, stock chung làm mới theo ngày trong game, không mua lại hàng người chơi | LOCKED D-ST-07 | MVP |
| Mở phiên | Buổi tối, chọn một trong ba: Giờ giao thương, Night Expedition, bỏ qua | LOCKED R02-DAY, D-C1-07 | MVP |
| Cảng chạy tạm | Từ lúc sửa xong khoang hãm xoay: 1 dock, chỉ Delivery, chỉ Bộ vá vỏ, tối đa 3 suất, bán hết thì đóng (B12b) | PROPOSED GD-166 | MVP |
| Chuẩn bị | Menu gồm loại sản phẩm và số lượng tối đa, nạp đủ nguyên liệu lúc mở | LOCKED D-TRADE-09 đến 11 | MVP |
| Sản xuất | 1 Fabricator, 1 sản phẩm mỗi lúc, theo thứ tự đơn đến | LOCKED D-TRADE-01 đến 04 | MVP |
| Đơn | Mỗi tàu 1 đơn, mỗi đơn 1 sản phẩm. Giao cho bất kỳ tàu nào đang gọi đúng loại và phẩm cấp | LOCKED D-TRADE-08, 21 | MVP |
| Hoạt động | 7: Delivery, Waste Disposal, Cooling, Dock Reset, Recharging, Hull Repair, Diagnostics. Mở dần theo tình huống | LOCKED D-TRADE-15, 16, D-C1-04 | MVP |
| Cảng | 3 dock xếp chữ U, đối diện Fabricator và khu bảo trì | LOCKED D-TRADE-22 | MVP |
| Hết giờ | Tàu rời, thành phẩm giữ lại, nguyên liệu nạp mà chưa dùng mất 100% | LOCKED D-TRADE-12, 20 | MVP |
| Thời lượng phiên | 300 giây, tàu đến trong 225 giây đầu | REFERENCE R05 | MVP |
| Số tàu trung bình | 25 cho 1 người, 34 cho 2 người, dao động 15% | REFERENCE R05 | MVP |
| Uy tín | RP tăng và giảm cuối phiên. Current Rank đổi nhu cầu, Highest Rank giữ quyền đã mở | LOCKED D-TRADE-31, 32 | MVP |
| Thuyền viên thuê, khoang sinh quyển, bến mở rộng, sự cố | Giữ thiết kế ở Phần C | LOCKED D-TRADE-35, D-ST-02 cho hai mục đầu, REFERENCE cho hai mục sau | Sau MVP |

Sim 23/12/2026 trên bộ số chương 1, một người trung bình: giao 20 đơn, thu 1.374 Tally, máy chạy 70% phiên, 5 tàu bỏ đi. Hai người: 23 đơn, 1.600 Tally. Đây là phép tính trên mô hình, bản in ở `tools/ket-qua/sim-chuong-1.md`. Sim trước ngày 22/12 chạy trên luật khác nên không dùng (P-GDM-06).

## Danh mục

### Khoang của Ember

| ID | Khoang | Chức năng | Người phụ trách | Trạng thái đầu game | Mở ở chương | Phạm vi |
|---|---|---|---|---|---|---|
| KH01 | Buồng ngủ đông và khu hồi sức | Ngủ sang ngày, lưu. Nơi người được cứu tỉnh lại | Có sẵn | Hoạt động | 1 | MVP |
| KH02 | Cửa khí | Xuất phát và về, bơm Oxy bằng tay (T39) | Có sẵn | Hoạt động | 1 | MVP |
| KH03 | Kho | Chỗ chứa chung, tìm và lọc đồ | Có sẵn | Hoạt động | 1 | MVP |
| KH04 | Khoang hãm xoay | Sửa vòi hãm cho Ember hết xoay, việc sửa đầu tiên | Có sẵn | Hỏng | 1 | MVP |
| KH05 | Xưởng | Tinh chế, chế, nâng cấp | Kỹ sư | Hỏng | 1 | MVP |
| KH06 | Khoang liên lạc | Shop, liên lạc, phát lời gọi để có thêm tàu tới cảng | Thông dịch viên | Hỏng | 1 | MVP |
| KH07 | Cảng | Chuẩn bị menu và mở Giờ giao thương. Có Fabricator, khu bảo trì, 3 dock | Thông dịch viên | Hỏng. Chạy tạm một dock từ lúc KH04 xong (B12b) | 1 | MVP |
| KH08 | Khoang dẫn đường | Đọc lõi dẫn đường, mở vùng theo truyện | Hoa tiêu | Hỏng | 2 | Sau MVP |
| KH09 | Bến Skiff | Đi thẳng tới map nhánh đã biết. Sửa cùng lúc với KH08 | Hoa tiêu | Hỏng | 2 | Sau MVP |
| KH10 | Phòng nghiên cứu | Nghiên cứu mẫu Driftlife | Nhà sinh học | Hỏng | 2 | Sau MVP |
| KH11 | Khoang sinh quyển | Nuôi Driftlife (S6 đến S10) | Nhà sinh học | Hỏng | 2 | Sau MVP |
| KH12 | Bến mở rộng và tiện ích cảng | Thêm dock (S11, S12) | Trưởng cảng | Hỏng | 3 | Sau MVP |
| KH13 | Động cơ chính | Tiến độ lên đường, 5 giai đoạn | Có sẵn | Hỏng | 1 đến 5 | MVP giai đoạn 1 |

Trạng thái đầu game của KH01 đến KH07 và KH13 là REFERENCE (bảng `ModuleDefinition`). Danh sách 8 chức năng MVP là LOCKED D-C1-18. Chương mở của KH08 đến KH12 là REFERENCE.

### Tàu và thương nhân

Tàu chỉ khác nhau ở người lái, giọng, hình dáng và nhịp kiên nhẫn. Không tàu nào ưu tiên một loại hàng (LOCKED D-TRADE-13): món được rút trước, hình tàu chọn theo món sau (G20b). Bảng tính cách ở mục "Hồ sơ hành vi của tàu".

| ID | Tàu | Ai | Có mặt từ | Phạm vi |
|---|---|---|---|---|
| TA01 | Loose Bolt | Tikko, thương nhân người Oru, khách quen đầu tiên | Phiên hướng dẫn, tối ngày sửa xong khoang hãm xoay (sau mốc C1.2) | MVP |
| TA02 | Tàu vội | Dân Oru vãng lai, không tên riêng | Phiên bán tạm đầu tiên (PROPOSED, P-GDM-12, GD-166) | MVP |
| TA03 | Lamplighter | Bram Kowalski, Station Lantern | Phiên kế tiếp sau mốc C2.2 | Sau MVP |
| TA04 | Vellune | Ilsume, thương nhân người Sennari. Thật ra là Sevra Ilvane giả danh | Mốc C2.7 đến mốc C3.8 | Sau MVP |
| TA05 | Glasswing | Vaeth, thương nhân người Aelith | Mốc C2.4 | Sau MVP |
| TA06 | Iron Keel | Dromm, thương nhân người Brakk | Phiên kế tiếp sau mốc C3.1 | Sau MVP |
| TA07 | Stayfast | Elias Vance và The Remainers | Mốc C3.5 | Sau MVP |
| TA08 | Tàu lạ | Maro, gián điệp của Daskel cải trang, săn Sevra | Mốc C3.3, hai lần cập bến | Sau MVP |
| TA09 | Tàu đơn gấp | Người đưa hàng của thương hội Sennari, không tên riêng | Chương 3 | Sau MVP |
| TA10 | Backchannel | Nhem, thương nhân người Kesh, giữ The Lattice | Phiên kế tiếp sau mốc C3.1 | Sau MVP |
| TA11 | Pilot Light | The Kindling, mạng lưới cách mạng | Phiên kế tiếp sau mốc C3.8 | Sau MVP |

Mốc có mặt của TA03 đến TA11 là REFERENCE. Tên tàu bám vào người đặt: Loose Bolt là tên Tikko đặt cho tàu gom phế liệu, Lamplighter theo hệ tên ánh sáng của các trạm con, Vellune là tên đăng ký dưới vỏ bọc Ilsume, Glasswing gợi mẫu vật mong manh, Iron Keel nặng và thẳng như Dromm, Stayfast là chủ trương bám trụ, Backchannel là tàu của người buôn tin, Pilot Light là mật danh chuyến chuyển tin.

### Nhóm menu

Màn chuẩn bị gom sản phẩm theo nhóm để danh sách không dài (PROPOSED I-C1-03). Mỗi mã HC là một nhóm hiển thị, chứa các họ sản phẩm CGO định nghĩa ở [vat-pham.md](vat-pham.md). Một CGO là một họ, đơn vị bán là 1 sản phẩm (LOCKED P-GDM-02). Nhóm menu không ảnh hưởng tới việc tàu gọi gì.

| ID nhóm | Nhóm menu | Họ sản phẩm (gd-items) | Phẩm cấp | Phạm vi |
|---|---|---|---|---|
| HC01 | Vật tư cho tàu | CGO-101, CGO-115, CGO-116 | Không có | MVP |
| HC05 | Món từ Driftlife | CGO-161, CGO-162, CGO-163, CGO-164 | Tối đa 4 mỗi họ | MVP |
| HC04 | Linh kiện | CGO-111, CGO-112 | Không có | Sau MVP |
| HC09 | Dữ liệu | CGO-131 (xem mục 10 câu 13) | Không có | Sau MVP |
| HC12 | Hàng tinh Vành đai trong | CGO-211, CGO-212, CGO-213 | Không có | Sau MVP |
| HC13 | Hàng tinh Vùng trung tâm | CGO-311, CGO-312, CGO-313 | Không có | Sau MVP |
| HC14 | Linh kiện đặc biệt | CGO-411, CGO-511 | Không có | Sau MVP |
| HC15 | Tin mật | CGO-421 (xem mục 10 câu 12) | Không có | Sau MVP |

Bốn phẩm cấp của họ Driftlife là chết, sống 1 sao, sống 2 sao, sống 3 sao, cùng một model, khác viền màu, sao và nhãn (LOCKED D-C1-13, 14). Không phải loài nào cũng có đủ 4 phẩm cấp ở mọi thời điểm. Hàng từ loài chương 2 đến 5 và từ sản phẩm nuôi vào nhóm khi được cấp mã. Công thức và giá thử của chương 1 ở [vat-pham.md](vat-pham.md) mục 2.6 và [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md) mục 3.3 (PROPOSED).

## 1. Mục đích với người chơi

- CP3 Management & Optimization: người chơi quyết trước phiên (bán gì, nạp bao nhiêu) và quyết từng giây trong phiên (giao, hạ nhiệt hay nhận dịch vụ trước).
- CP4 Progression & Growth: khoang sửa xong thì trạm sáng thêm một phần và có thêm một việc làm được. Hạng cảng xuống được nhưng quyền đã mở không mất.
- CP2 Risk & Reward: cùng một mẻ vật liệu có thể đem sửa, đem chế hoặc nạp vào Fabricator. Nạp là đặt cược, hết phiên không lấy lại được.
- CP5 Variety & Delight: mỗi thương nhân một giọng, trạm đổi hình theo tiến trình.
- Trạm phải nhanh và rõ việc (LOCKED R04-HUB). Không thêm việc chỉ để kéo dài thời gian ở trạm.
- Nhịp Giờ giao thương là Balanced Pressure (LOCKED D-TRADE-36): có đoạn kiểm soát được, có đoạn cao điểm. Thua một đơn thì người chơi hiểu vì sao.

Lời người chơi mong nghe được: "Tối nay tôi bắt được hai con Driftmoth sao cao nên nạp Lõi lọc khí, bớt Bộ vá lại. Giữa phiên máy nóng, tôi bỏ qua một tàu nhờ sạc để hạ nhiệt trước, kịp giao cả ba tàu đang chờ."

## 2. Luật

## Phần A. Trạm

### A1. Bố cục trạm

- T1 (LOCKED D-C1-18, D-ST-09, K11, MVP): Ember một tầng, dạng cụm module ghép quanh trung tâm kết nối. Bố cục cố định, không xây tự do (PROPOSED I-C1-08 cho cách mở module theo tiến trình). Cảng là khu riêng nối với trung tâm.
- T2 (LOCKED D-ST-09, MVP): phòng có trong bản build thì đi vào được từ đầu, chức năng mở dần. Phòng hỏng có hình dạng hỏng và vẫn đi qua được (PROPOSED I-C1-05).
- T3 (PROPOSED, MVP): khoang Sau MVP chưa có phòng trong bản build thì chỗ nối ở trung tâm là vách bịt. Không để cửa khóa gợi ý nội dung chưa có.
- T4 (LOCKED K10): Ember đứng yên suốt game sau khi sửa khoang hãm xoay. Trước đó nền ngoài cửa sổ xoay chậm, không ảnh hưởng luật (REFERENCE).
- T5 (LOCKED D-ST-08, I-C1-07 nhắc lại, MVP): người chơi đi xuyên qua nhau trong trạm và trong cảng, không va chạm. Trong trạm không hao Oxy, không dùng vũ khí (LOCKED `StationMovement`).

Mặt bằng công năng. Hình cho biết phòng nào nối với đâu, không phải tọa độ hay tỉ lệ. Kích thước, đường đi, vị trí cửa: TBD-20.

```mermaid
flowchart TB
  KH01["KH01 Buồng ngủ đông và hồi sức"] --- H(("Trung tâm kết nối"))
  KH02["KH02 Cửa khí"] --- H
  KH03["KH03 Kho"] --- H
  KH04["KH04 Khoang hãm xoay"] --- H
  KH05["KH05 Xưởng"] --- H
  KH06["KH06 Khoang liên lạc và Shop"] --- H
  KH13["KH13 Động cơ chính"] --- H
  H === KH07["KH07 Cảng chữ U"]
  H -.- KH08["KH08 Khoang dẫn đường (Sau MVP)"]
  H -.- KH09["KH09 Bến Skiff (Sau MVP)"]
  H -.- KH10["KH10 Phòng nghiên cứu (Sau MVP)"]
  H -.- KH11["KH11 Khoang sinh quyển (Sau MVP)"]
  KH07 -.- KH12["KH12 Bến mở rộng (Sau MVP)"]
```

Ý đồ xếp phòng để greybox kiểm (PROPOSED):

| Cặp phòng | Muốn | Vì sao |
|---|---|---|
| Cửa khí, kho, Xưởng | Gần nhau | Về chuyến là xem đồ rồi sửa hoặc chế ngay |
| Kho, cảng | Gần nhau | Liếc kho rồi sang cảng chuẩn bị menu |
| Buồng ngủ đông | Nhìn thấy từ trung tâm | Điểm kết ngày, co-op thấy ai đã sẵn sàng |
| Động cơ chính | Thấy được phần đã sáng từ trung tâm | Mục tiêu dài hạn luôn ở trong mắt |

#### Đi trong trạm: một nơi liền mạch (PROTOTYPE, GD-146, bản web 133)

- Cả trạm là một khối. Qua cửa không đổi cảnh, phòng mở và đóng nóc tại chỗ. Camera một cỡ (`Camera.Size` 5,7), đi theo người, không phóng thu ở cửa.
- Phòng đang đứng luôn mở. Phòng khác mở khi người tới cửa của nó trong `DoorOpenDistance`, đóng khi ra xa quá `DoorCloseDistance`, ở giữa giữ trạng thái cũ. Trung tâm tính theo cửa gần nhất.
- Nóc mờ theo giờ trong `DoorFadeSeconds`, quay lại giữa chừng thì đảo chiều từ độ đang có. Bật Giảm chuyển động thì đổi ngay.
- Chỉ đổi hình. Phím E, lời thoại và vùng đi được không đổi.

| Tham số `StationMovement` | Số | Nhãn |
|---|---|---|
| `DoorOpenDistance` | 1,8 u | PROTOTYPE |
| `DoorCloseDistance` | 2,4 u | PROTOTYPE |
| `DoorFadeSeconds` | 0,35 giây | PROTOTYPE |
| `DoorNameDistance` | 2,5 u | PROTOTYPE |
| `DoorNameHideDistance` | 2,7 u | PROTOTYPE |
| `DoorPreloadDistance` | 3,5 u | PROTOTYPE |

Công tắc `DoorInPlace` = 1. Đặt 0 thì về cách đổi cảnh của bản 131, lúc đó `RoomCameraSize` và `RoomCameraSeconds` mới có tác dụng. Bảng tên cửa và dấu mục tiêu: [ux-ui.md](ux-ui.md) mục 2.7.

### A2. Xem từ xa, làm tại phòng

- T6 (LOCKED D-ST-08, MVP): ở bất kỳ đâu trong trạm, người chơi mở xem được kho, nhiệm vụ, bản đồ và công thức. Muốn sửa, chế, nâng cấp, mua, mở phiên hoặc ngủ thì phải tới đúng phòng.
- T7 (PROPOSED, MVP): khi xem một công thức hoặc một danh sách sửa từ xa, màn hình ghi rõ phòng cần tới và phần còn thiếu.

| Việc | Xem từ xa | Làm ở |
|---|---|---|
| Kho, tìm và lọc | Có | Không cần tới phòng |
| Chế, tinh chế, nâng cấp trang bị | Xem công thức | KH05 |
| Sửa khoang | Xem danh sách vật liệu | Khoang cần sửa |
| Lắp giai đoạn động cơ | Xem danh sách | KH13 |
| Mua ở Shop | Không | KH06 |
| Chuẩn bị menu, mở phiên | Không | KH07 (PROPOSED) |
| Ngủ | Không | KH01 |
| Xuất phát | Xem bản đồ | KH02 |

Ví dụ: đang đứng ở kho, người chơi mở mục Thermal Cutter ở thẻ Nâng cấp, thấy thiếu 2 vật liệu và dòng "Chế ở Xưởng". Người chơi ghim món đó rồi ra cửa khí.

### A3. Sửa khoang

- T8 (LOCKED D-ST-06, MVP): người chơi tới khoang hỏng, xem danh sách, bấm xác nhận. Kho đủ thì toàn bộ vật liệu bị trừ đúng một lần. Trạng thái khoang đổi sang Hoạt động ngay lúc xác nhận, animation ngắn chỉ để nhìn (PROPOSED I-CFG-10). Không có thao tác giữ phím dài, không có tiến độ dở dang.
- T9 (LOCKED D-ST-06, MVP): việc sửa chính theo điều kiện trước sau của truyện. Việc sửa tùy chọn thì làm lúc nào cũng được khi đủ vật liệu.
- T9b (PROPOSED GD-166, GDM chốt 2026-12-29, MVP): sửa xong KH04 thì ngày chuyển thẳng sang pha Tối. Cảnh sửa kết bằng trời tối và đèn dock 3 sáng lên. Không bắt bay thêm, không bắt ngủ. Sửa ở pha Sáng hay Chiều đều vậy, sửa vào ngày nào cũng vậy, và chỉ xảy ra một lần cho mỗi bản lưu.
- T10 (LOCKED D-ST-06, K17, MVP): khoang Hoạt động không tự hỏng lại, không cần bảo trì, không có phí duy trì (phí duy trì: PROPOSED I-C1-12).
- T11 (LOCKED D-C1-16, MVP): vật liệu sửa khoang hãm xoay và Xưởng phải lấy được bằng nhặt tay, Mining Drill hoặc Salvage Container, trước khi có dụng cụ khác. Vật liệu tinh chế không nằm trong hai danh sách này vì Xưởng chưa chạy.
- T12 (PROPOSED, MVP): danh sách và số lượng vật liệu từng khoang ở [vat-pham.md](vat-pham.md) mục 2.7, tổng tăng theo D-GDD-05.

| Trạng thái khoang | Vào khi | Ra khi | Người chơi thấy |
|---|---|---|---|
| Hỏng | Đầu game | Xác nhận sửa | Phòng tối, mảnh vỡ, đi qua được. Đứng gần hiện danh sách vật liệu hoặc lý do chưa sửa được |
| Chạy tạm (chỉ KH07) | KH04 Hoạt động | KH06 và KH07 đều Hoạt động | Phòng vẫn tối và hỏng. Chỉ lối đi, máy, quầy và dock 3 có đèn. Vẫn xem và sửa được như phòng Hỏng |
| Hoạt động | Xác nhận sửa thành công | Không quay lại Hỏng | Phòng sáng ấm, người phụ trách đứng làm việc |

Chuỗi sửa chính ở chương 1 (LOCKED D-C1-01 đến 05, D-ST-05):

```mermaid
flowchart LR
  A["Sửa KH04: Ember hết xoay"] --> F["Tối đó: giao đơn đầu cho Tikko"]
  F --> B["Cứu Ingrid, tỉnh cùng ngày"]
  B --> C["Sửa KH05: Xưởng"]
  C --> D["Cứu Linh, tỉnh cùng ngày"]
  D --> E["Sửa KH06 và KH07: đủ ba dock"]
  E --> G["Mua van ở Shop"]
  D --> H["Linh đọc hình vẽ, hạ Scrapmaw"]
  G --> I["Lắp động cơ giai đoạn 1"]
  H --> I
```

Ví dụ: buổi sáng nhóm mang buồng của Linh về. Cả nhóm vừa kết thúc chuyến thì Linh tỉnh. Kho đủ vật liệu nên nhóm sửa khoang liên lạc và cảng ngay buổi trưa, bỏ pha Chiều, tối đó cảng mở đủ ba dock.

### A4. Người được cứu và người phụ trách khoang

- T13 (LOCKED D-ST-05, K12, MVP): buồng ngủ đông kéo về và cả nhóm kết thúc chuyến thì người trong buồng tỉnh ngay trong ngày. Cách kéo buồng ở [nguoi-choi.md](nguoi-choi.md).
- T14 (LOCKED D-ST-05, MVP): người tỉnh lại giao việc sửa khoang mình phụ trách. Sửa xong thì chức năng mở. Kéo buồng thất bại thì buồng quay lại chỗ cũ, không mất người vĩnh viễn (LOCKED `NPCRescueProfile.RestorePodOnFailedRescue`).
- T14b (PROPOSED, MVP): Trung tâm kết nối đổi từ tranh hỏng sang tranh sáng đèn khi Xưởng hoạt động trở lại, vì Ingrid nối lại điện. Chỉ là hình, không mở gì thêm.
- T15 (LOCKED D-ST-09, K17): người phụ trách không ăn, không ngủ, không đòi lương, không rời trạm.
- T16 (REFERENCE, Sau MVP): người đang sống ở nơi khác, như Amara ở Lantern, tới Ember theo mốc truyện chứ không qua buồng ngủ đông. Phần giao việc sửa khoang áp như trên.

| Người | Khoang | Mở ngay khi sửa xong | Phạm vi |
|---|---|---|---|
| Ingrid Halvorsen, Kỹ sư | KH05 | Tinh chế, chế, nâng cấp (gồm bán Thermal Cutter và Salvage Cutter sau phiên bán đầu, Lead 2026-12-28) | MVP |
| Linh Tran, Thông dịch viên | KH06, KH07 | Shop, cảng đủ ba dock và các hoạt động còn lại. Cả hai khoang xong là mốc C1.7 | MVP |
| Rafael Ortega, Hoa tiêu | KH08, KH09 | Đọc lõi dẫn đường, Skiff tới map nhánh đã biết | Sau MVP |
| Amara Okafor, Nhà sinh học | KH10, KH11 | Nghiên cứu mẫu, nuôi Driftlife. Mốc C3.7: cú lật Driftlife | Sau MVP |
| Yusuf Demir, Trưởng cảng | KH12 | Bến mở rộng, tiện ích cảng | Sau MVP |

Vai của Linh lớn dần theo truyện (REFERENCE, Sau MVP): chương 2 gọi được xuồng Lantern, chương 3 hiểu tiếng ở Veyl Waypost, chương 4 liên lạc với The Kindling.

### A5. Kho

- T17 (LOCKED D-ST-01, K35, MVP): kho chung cho cả nhóm, không giới hạn. Loot tự vào kho khi cả nhóm kết thúc chuyến, không phải khi từng người về.
- T18 (LOCKED D-ST-01, MVP): tài nguyên xếp chồng theo loại. Mẫu sống lưu riêng loài, số sao và kg. Có tìm kiếm và lọc. Kho không có bậc nâng cấp.
- T19 (LOCKED D-ST-02, K16, MVP): mẫu sống là nguyên liệu của Fabricator, để trong kho không hết hạn.
- T20 (LOCKED D-EXP-64, C4, MVP): ai cũng dùng được kho và ví chung, không cần biểu quyết. Host trừ đúng một lần.

### A6. Xưởng

- T21 (LOCKED D-ST-03, K35, MVP): tinh chế, chế và nâng cấp xong ngay khi xác nhận. Làm nhiều món một lần được. Không có hàng đợi, không có thời gian chờ.
- T22 (LOCKED D-ST-04, Lead 2026-12-28, MVP): công thức cơ bản dùng nguyên liệu thô. Công thức cao cấp dùng vật liệu tinh chế cộng nguyên liệu khác. Nâng cấp dùng vật liệu tinh chế cộng Tally, gồm cả mua Thermal Cutter, Salvage Cutter, Stasis Gun và Plasma Rifle. Luồng: khai thác, tinh chế, bán hàng, dùng Tally và đồ tinh chế để nâng cấp.
- T23 (LOCKED D-ST-04, MVP): Craft Missing. Thiếu vật liệu tinh chế mà kho còn đủ nguyên liệu thô thì màn hình cho xem trước cả chuỗi chế, bấm xác nhận một lần là làm hết. Chi tiết chọn nguyên liệu thay thế: PROPOSED I-CFG-08.
- T24 (LOCKED D-EXP-43, 63, C3, MVP): vũ khí và dụng cụ thuộc về người chế. Nâng cấp Suit, Oxy, Thruster, Cargo dùng chung cả nhóm.
- T25 (LOCKED D-TRADE-03, R04-HUB, MVP): Xưởng và Fabricator là hai máy khác nhau. Hàng bán không bắt buộc đi qua Xưởng.

| | Xưởng KH05 | Fabricator ở cảng KH07 |
|---|---|---|
| Làm gì | Tinh chế, chế trang bị, nâng cấp | Chế sản phẩm để bán |
| Khi nào | Mọi lúc ở trạm, ngoài phiên bán | Chỉ trong Giờ giao thương |
| Tốc độ | Tức thời, nhiều món một lần | Có thời gian, một sản phẩm mỗi lúc |
| Ai bấm | Người chơi | Máy tự chạy theo đơn |

Ví dụ: người chơi muốn chế món cần 4 tấm thép, kho chỉ có phế liệu. Màn hình báo cần thêm phần phế liệu tương ứng để tinh chế, người chơi bấm xác nhận một lần và nhận món đồ.

### A7. Shop

- T26 (LOCKED D-ST-07, K20, MVP): Shop ở khoang liên lạc, mở khi KH06 Hoạt động. Giá cố định, không đổi theo Hạng cảng, theo ngày hay theo số người (LOCKED D-ECO-03).
- T27 (LOCKED D-ST-07, D-ECO-01, MVP): linh kiện bắt buộc để qua chương luôn có hàng từ lúc truyện mở nó, không cần Hạng cảng. Ở chương 1 là Van tiết lưu ENG-101, bán khi mốc C1.8 đã xong (giao xong đơn hướng dẫn, LOCKED D-C1-03) và Shop đã mở (T26). Theo mạch GD-166 thì C1.8 luôn tới trước, nên Shop mở là có van.
- T28 (LOCKED D-ST-07, MVP): vật tư thường có số lượng giới hạn mỗi ngày trong game, cả nhóm dùng chung. Sang ngày mới thì về đúng mức đầy, không cộng dồn (PROPOSED I-CFG-11). Về chuyến, vào lại phiên, mở lại Shop hay đồng hồ máy đều không làm mới hàng.
- T29 (LOCKED D-ST-07, MVP): Shop không bán đồ hiếm, không bán đồ boss, không mua lại đồ của người chơi.
- T30 (LOCKED D-ST-07): Highest Rank có thể giữ các quyền lợi tùy chọn ở Shop. Không quyền nào trong đó được là thứ bắt buộc để qua chương.
- T31 (PROPOSED, MVP): danh sách hàng, giá và mức giới hạn mỗi ngày ở [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md) mục 3.2.

### A8. Động cơ chính

- T32 (LOCKED K10, K25, D-C1-03): động cơ có 5 giai đoạn, mỗi chương một giai đoạn. Giai đoạn 1 cần Van tiết lưu ENG-101, loot của Scrapmaw SMP-191 và vật liệu.
- T33 (LOCKED D-ECO-02): không có sàn số ngày, số phiên, Hạng cảng hay cấp nâng cấp cho giai đoạn nào.
- T34 (LOCKED D-ST-06): lắp một giai đoạn theo đúng cách sửa khoang ở T8. Xong thì một phần động cơ sáng lên.
- T35 (REFERENCE, Sau MVP): giai đoạn 2 đến 4 dùng linh kiện mua ở Shop ENG-102 đến ENG-104. Giai đoạn 5 dùng ENG-105 chế ở Xưởng từ bản đồ sao thật và hộp ghi hành trình của Cradle, không mua được (LOCKED D-ECO-01 giữ nguồn chế ở giai đoạn cuối). Lắp xong giai đoạn 5 thì Ember lên đường và game kết.

### A9. Buồng ngủ đông, cửa khí và các pha trong ngày

- T36 (LOCKED D-ST-06, MVP): sang ngày mới khi mọi người đang online đã Ready ở buồng ngủ đông. Lúc đó game lưu, Shop làm mới hàng, ngày tăng lên một.
- T37 (LOCKED D-EXP-65, C5, MVP): mọi người online Ready ở cửa khí thì mới xuất phát. Không ai ở lại trạm.
- T38 (LOCKED D-EXP-56, 59, C9, MVP): người thoát chuyến trước đồng đội không dùng được trạm cho tới khi cả nhóm kết thúc.
- T39 (LOCKED, Lead 2026-12-30 "Cho bơm tay", thay phần tự nạp đầy của D-ST-06, MVP): về trạm bình giữ mức còn lại, không tự đầy. Muốn đầy thì người chơi tự bơm ở Cửa khí. Số PROPOSED:
  - T39a: chỗ bơm là một điểm tương tác cạnh cửa ngoài của Cửa khí. Giữ nút tương tác, từ cạn tới đầy mất `PumpFullSeconds` = 2 giây, bình còn một phần thì nhanh hơn theo tỉ lệ. Thả nút thì giữ phần đã bơm. Không tốn Tally hay vật liệu, không giới hạn lần.
  - T39b: bình chưa đầy thì ở màn chuẩn bị của Cửa khí nút Sẵn sàng đổi thành "Giữ để bơm rồi ra", bơm ngay tại đó. Giữ tới đầy là tính Sẵn sàng, thả giữa chừng thì giữ phần đã bơm và chưa Sẵn sàng. Vì vậy không ai ra ngoài với bình vơi.
  - T39c: bật "Bấm phím" thay giữ thì bấm một lần để bơm tới đầy, bấm lần nữa để dừng.
  - T39d: ngủ dậy, sang buổi, mở giờ giao thương hay sửa khoang không làm đầy bình, và cũng không bắt bơm. Chỉ cần bơm trước khi ra ngoài, kể cả đi đêm.
  - T39e: chết hay hết Oxy giữa chuyến được đưa về với bình 0, bơm như thường, không phạt thêm.
  - T39f: Bình Oxy nhỏ (kể cả mua của Tikko) và Oxygen Cache không đổi, chỉ dùng trong chuyến bay, trong trạm không dùng được vì bơm miễn phí. Trần hồi bằng bình 25% giữ nguyên.
  - T39g: co-op, mỗi người bơm bình của mình, hai người bơm cùng lúc được, không xếp hàng. Host giữ số, người kia thấy trạng thái đang bơm. Người mới vào phòng có bình đầy, người vào lại giữ số đã lưu.
  - T39h: bản chơi mới bắt đầu với bình đầy. Bản lưu cũ không có số Oxy thì coi là đầy. Nâng cấp Oxy tăng trần, giữ nguyên số đang có.
  - T39i (Sau MVP): mô-đun tự bơm ở Cửa khí, về tới là đầy, mở từ chương 2, mua một lần, không thêm track nâng cấp. Giá do gd-economy đặt.
- T40 (LOCKED R02-DAY, D-C1-07, MVP): buổi tối chọn một trong ba: Giờ giao thương, Night Expedition, bỏ qua. Night Expedition có khi đã giao xong đơn hướng dẫn (LOCKED D-C1-07) và Xưởng đã Hoạt động (PROPOSED GD-166). Trạm không có đồng hồ chạy.
- T41 (LOCKED D-ST-07, MVP): sửa xong liên lạc và cảng trong ngày thì tối đó mở phiên đủ ba dock, miễn là chưa mở phiên tối đó.
- T42 (PROPOSED I-CFG-12, MVP): bỏ qua một pha cần cả nhóm đang online đồng ý.
- T43 (REFERENCE): KH01 có 4 buồng. N người chơi thì N buồng chạy, buồng còn lại hỏng theo truyện và không sửa được. Người chơi vào sau có buồng riêng đặt ở khu hồi sức. Người được cứu bằng cách kéo buồng (chương 1 là Ingrid và Linh) dùng tiếp chính buồng đã kéo về, đặt ở khu hồi sức, mở và có đèn để không lẫn với buồng hỏng (PROPOSED).

## Phần B. Giờ giao thương

### B1. Một phiên nhìn từ trên xuống

```mermaid
flowchart LR
  A["Chọn menu ở KH07"] --> B["Nạp nguyên liệu, mở phiên"]
  B --> C["Tàu cập dock và đặt đơn"]
  C --> D["Fabricator chế theo đơn"]
  D --> E["Lấy thành phẩm, giao tàu"]
  E --> C
  D -.-> F["Waste, Cooling"]
  C -.-> S["Recharging, Hull Repair, Diagnostics"]
  E -.-> R["Dock Reset"]
  C --> X["Hết giờ: đóng phiên"]
  E --> X
  X --> Y["Báo cáo, Tally, RP, lưu"]
```

Hình khối quyết định của người chơi:

| Lúc | Quyết định | Cái giá nếu sai |
|---|---|---|
| Trước phiên | Bán loại nào, bao nhiêu, giữ lại gì để sửa và chế | Nạp thừa mất nguyên liệu, nạp thiếu hết hàng sớm |
| Đầu phiên | Đứng chờ ở quầy hay nhận dịch vụ của tàu vừa tới | Đơn đầu trễ |
| Cao điểm | Giao tàu nào trước, hạ nhiệt lúc nào, dọn chất thải lúc nào | Máy dừng, tàu bỏ đi |
| Cuối phiên | Còn làm dịch vụ sau giao hay chạy nốt đơn đang chờ | Đơn đã nhận mà không kịp giao |

### B2. Mở phiên

- G1 (LOCKED R02-DAY, D-ST-07, K13, MVP): mở được khi KH04 đã Hoạt động, đang ở pha Tối, cả nhóm đang ở trạm. Một buổi tối có tối đa một phiên. KH06 và KH07 chưa cùng Hoạt động thì phiên theo luật Cảng chạy tạm (B12b, PROPOSED GD-166), đủ cả hai thì theo luật thường.
- G2 (LOCKED D-TRADE-09, MVP): màn chuẩn bị mở ngay trước phiên. Không có thông tin trước về tàu nào sẽ tới hay sẽ gọi gì (LOCKED D-TRADE-14).
- G3 (LOCKED D-TRADE-31, MVP): bỏ phiên không mất gì. Kho và RP giữ nguyên (LOCKED `Reputation.SkippedSessionRP`).
- G4 (PROPOSED I-CFG-13, MVP): lúc bấm mở, host chụp lại số người đang online và Current Rank. Số tàu của phiên tính theo hai số đó và không đổi giữa phiên.
- G5 (PROPOSED I-CFG-12, MVP): co-op cần cả nhóm Ready mới mở phiên. Trước lúc đó ai cũng sửa được menu chung.

### B3. Menu và cam kết nguyên liệu

- G6 (LOCKED D-TRADE-09, MVP): người chơi chọn loại sản phẩm và số lượng tối đa cho từng loại. Với họ Driftlife thì đặt số lượng theo từng phẩm cấp (PROPOSED I-C1-03). Loại bán được mở dần khi người chơi tìm ra nguyên liệu và mở chức năng, không cần Blueprint cho từng món, không khóa bằng Hạng cảng (PROPOSED I-C1-09).
- G7 (REFERENCE, MVP): menu tối đa 4 loại. Đếm theo họ, một loài có 4 phẩm cấp chỉ chiếm một chỗ (LOCKED D-GDD-03). Số lượng tối thiểu mỗi loại là 1 (PROTOTYPE).
- G8 (LOCKED D-TRADE-10, lúc giữ suất GD-183, MVP): số lượng là trần cứng. Tàu được gọi vào dock thì giữ một suất ngay, trước khi cập. Đơn hủy, hoặc phiên đóng khi tàu còn đang vào, thì suất được trả lại. Đã bán cộng đang giữ không bao giờ vượt trần.
- G9 (PROPOSED EC-01 của R05, MVP): dùng thành phẩm tồn kho trước, chỉ nạp nguyên liệu cho phần còn thiếu. Ví dụ menu 10 suất Bộ vá vỏ, kho còn 3 thành phẩm từ phiên trước, người chơi chỉ nạp nguyên liệu cho 7 suất.
- G10 (LOCKED D-TRADE-11, MVP): bấm mở phiên thì nguyên liệu của mọi suất cần chế bị trừ khỏi kho một lần và chuyển vào Fabricator. Chưa bấm thì chưa trừ gì.
- G11 (PROPOSED EC-02 của R05, MVP): nhiều công thức dùng chung một nguyên liệu thì cộng dồn trước khi kiểm. Tổng vượt kho thì không mở được và màn hình chỉ rõ nguyên liệu nào thiếu bao nhiêu.
- G11b (PROPOSED GD-183, MVP): phần lớn món trộn hai nguyên liệu. Mỗi món hiện đủ nguyên liệu kèm số cần trên số có. Hai món dùng chung một thứ thì tăng món này, số suất tối đa của món kia giảm theo ngay. Khi động cơ giai đoạn 1 chưa lắp, màn chuẩn bị ghi "còn cần cho động cơ" cạnh Mảnh vỏ và Quặng sắt, vì hai thứ này dễ bị món bán hút hết nhất.
- G12 (LOCKED D-TRADE-12, D-ST-02, MVP): hết phiên, nguyên liệu đã nạp mà chưa dùng mất 100%, kể cả mẫu sống. Không hoàn lại Tally hay vật phẩm. Màn chuẩn bị luôn hiện câu cảnh báo này cạnh nút mở.
- G13 (REFERENCE R05 EC-08, MVP): menu trống thì nút mở bị khóa. Bán đúng một loại là hợp lệ, không phải lỗi cần chặn.
- G14 (PROPOSED, MVP): menu chốt lúc mở phiên, không sửa và không nạp thêm giữa phiên.
- G14b (PROPOSED GD-183, GDM chốt 2026-12-29, MVP): mở bản lưu cũ có thành phẩm mang mã hàng đã bỏ thì đổi về đúng nguyên liệu của công thức cũ. Món từ Driftlife trả lại mẫu vật đúng loài: cấp chết trả mẫu chết, n sao trả mẫu sống n sao, cân nặng lấy giữa khoảng của loài. Mã đã bỏ cũng gỡ khỏi menu đã lưu và công thức đang ghim. Đổi một lần lúc mở, không mất gì và không ra món mới.

Giữ suất và nguyên liệu luôn khớp nhau. Ở mọi thời điểm, với mỗi loại và phẩm cấp:

`trần menu = đã bán + thành phẩm chưa bán + job đang chế + suất nguyên liệu còn trong máy`

Nhờ vậy đơn nào đã nhận thì chắc chắn có đủ hàng hoặc nguyên liệu để làm. Đơn chỉ thất bại vì hết thời gian, không vì hết nguyên liệu.

### B4. Tàu đến và đặt đơn

- G15 (LOCKED D-TRADE-14, MVP): số tàu tiềm năng của phiên dao động quanh một mức trung bình. Mức trung bình theo tiến trình, Current Rank và số người. Tham chiếu 25 tàu cho 1 người, 34 tàu cho 2 người, dao động 15% (REFERENCE).
- G16 (PROPOSED I-CFG-13, MVP): giờ đến rải theo một đường cong có kiểm soát, có đoạn thưa và đoạn dày để ra nhịp Balanced Pressure (LOCKED D-TRADE-36). Hình dạng đường cong, khoảng cách tối thiểu, số tàu dồn cùng lúc: TBD-24.
- G17 (LOCKED D-TRADE-22, MVP): 3 dock, mỗi dock một tàu. Dock trống thì gọi tàu chờ lâu nhất vào (cách chọn dock trống đầu tiên là PROTOTYPE).
- G18 (REFERENCE, MVP): mọi dock bận thì tàu chờ ở ngoài. Tàu ngoài chưa đặt đơn, chưa chạy kiên nhẫn. Chờ quá lâu thì tàu bỏ đi, không đổi RP. Hàng chờ chứa 3 tàu, chờ tối đa 30 giây (PROPOSED, bản cũ 20 giây).
- G19 (LOCKED D-TRADE-08, 13, lúc rút GD-183, MVP): lúc tàu được gọi vào dock, game rút cho nó đúng 1 sản phẩm, ngẫu nhiên đồng đều trong các loại còn suất. Không xét giá, sở thích hay loại thương nhân. Tàu cập xong thì đơn mới mở: thẻ hiện, kiên nhẫn chạy (G21), máy mới tính tới đơn đó (G25). Không còn loại nào còn suất thì không gọi tàu vào. Từ mốc ngừng nhận đơn (G61) cũng không gọi nữa.
- G20 (LOCKED D-GDD-03, MVP): lần rút ở G19 có hai bước. Bước một rút đều giữa các họ còn suất. Bước hai rút đều giữa các phẩm cấp còn suất của họ đó. Làm vậy để một loài có 4 phẩm cấp không bị gọi gấp bốn lần một món không có sao. Suất mà tàu đang vào dock đã giữ thì không tính là còn.
- G20b (PROPOSED GD-183, MVP): rút món xong, game mới chọn con tàu hợp với món đó. Tàu hiện màu nghề và chỗ hỏng của món từ lúc quay đầu vào dock, nên người để ý biết trước vài giây (`Ship.DockingDuration`). Mỗi lúc chỉ một TA01 ở cảng: TA01 đang ở dock hoặc đang vào dock thì chọn nghề khác. Việc này chỉ đổi hình, không đổi tỉ lệ món. Bảng nghề và chỗ hỏng ở `ban-giao/hang-ban/thiet-ke-hang-ban.md` mục 1 và 2.
- G21 (LOCKED D-TRADE-05, MVP): kiên nhẫn bắt đầu chạy khi tàu đặt đơn. Đơn mở lúc đã cập xong, dù suất đã giữ từ lúc được gọi (GD-183).
- G22 (LOCKED D-TRADE-31, MVP): không còn loại nào còn suất thì không gọi tàu mới vào dock, và không bị tính thất bại. Suất được trả lại do một đơn hủy thì tàu tới sau gọi được.

Ví dụ G20: menu có Bộ vá vỏ 8, Cáp kéo tàu 6, Lõi lọc khí 1 sao 1 và 2 sao 2. Có 3 họ nên mỗi họ có một phần ba cơ hội. Tàu rút trúng Lõi lọc khí thì mỗi phẩm cấp có một nửa cơ hội.

### B5. Vòng đời một đơn hàng

```mermaid
stateDiagram-v2
  [*] --> ChoNgoai: tàu tới, dock bận
  [*] --> VaoDock: tàu tới, có dock trống và còn suất, rút món và giữ suất
  ChoNgoai --> VaoDock: có dock trống và còn suất, rút món và giữ suất
  ChoNgoai --> BoDi: chờ quá lâu, không phạt
  VaoDock --> ChoHang: cập xong, đơn mở, kiên nhẫn chạy
  ChoHang --> DichVuTruoc: tàu nhờ dịch vụ
  DichVuTruoc --> ChoHang: xong, từ chối hoặc bỏ qua
  ChoHang --> DaGiao: nhận đúng loại và phẩm cấp
  DichVuTruoc --> DaGiao: đồng đội giao hàng
  ChoHang --> DonThatBai: hết kiên nhẫn hoặc hết giờ
  DichVuTruoc --> DonThatBai: hết kiên nhẫn hoặc hết giờ
  DaGiao --> DichVuSau: tàu nhờ dịch vụ
  DaGiao --> Roi: không nhờ gì
  DichVuSau --> Roi: xong, từ chối, hết đồng hồ dịch vụ
  DonThatBai --> Roi: trả suất, RP giảm cuối phiên
  Roi --> CanReset: một số tàu làm kẹt khóa cập
  Roi --> DockTrong
  CanReset --> DockTrong: Dock Reset xong
  BoDi --> [*]
  DockTrong --> [*]
```

| Trạng thái | Đồng hồ nào chạy | Người chơi thấy |
|---|---|---|
| Chờ ngoài | Đồng hồ chờ ngoài, không phải kiên nhẫn | Tàu nhỏ ngoài cảng |
| Vào dock | Không | Tàu trượt vào, thấy chỗ hỏng, kẹp cập đóng |
| Chờ hàng | Kiên nhẫn của đơn | Bong bóng sản phẩm kèm phẩm cấp, thanh kiên nhẫn |
| Dịch vụ trước | Vẫn là kiên nhẫn của đơn | Thêm biểu tượng dịch vụ, nút Nhận và Từ chối |
| Đã giao | Không | Chỗ hỏng lành trong khoảng 1 giây, rồi giá bay lên, thưởng bay riêng (G34b) |
| Dịch vụ sau | Đồng hồ dịch vụ riêng | Biểu tượng dịch vụ kèm vòng đếm khác màu |
| Cần reset | Không | Khóa cập đỏ, dock chưa nhận tàu |

### B6. Fabricator và hàng đợi

- G23 (LOCKED D-TRADE-01, 03, MVP): Fabricator tự chế khi có đơn hợp lệ. Người chơi không bấm chế, không chọn món cho máy. Máy không chế trước khi có đơn.
- G24 (LOCKED D-TRADE-02, 07, MVP): một máy, một sản phẩm mỗi lúc. Mỗi sản phẩm có thời gian chế riêng. Chương 1 thử 7 đến 16 giây (PROPOSED), bảng ở [vat-pham.md](vat-pham.md) mục 2.6. Dải mẫu cũ 3 đến 8 giây làm máy luôn nhanh hơn tàu tới.
- G25 (LOCKED D-TRADE-04, PROPOSED I-CFG-14 cho cách tính, MVP): máy xét các đơn đang mở theo thứ tự đặt. Với mỗi loại và phẩm cấp, thành phẩm đang có và job đang chế được tính cho các đơn đặt sớm nhất trước. Đơn đầu tiên chưa có gì che là món máy chế tiếp.
- G26 (LOCKED D-TRADE-21, MVP): thứ tự chế không ép thứ tự giao. Thành phẩm làm ra vì đơn của tàu này giao được cho tàu khác gọi đúng loại. Sau mỗi lần giao, máy tính lại G25 để không chế trùng và không bỏ sót.
- G27 (LOCKED D-TRADE-06, MVP): đơn hủy thì yêu cầu chưa chế bị bỏ. Món đang chế dở vẫn chế cho xong và thành phẩm được giữ.
- G28 (PROPOSED I-CFG-14, 15, MVP): trước khi bắt đầu một job, máy kiểm chỗ trên quầy và chỗ trong khay chất thải. Thiếu một trong hai thì máy đứng và hiện lý do. Quầy có 3 chỗ (REFERENCE).
- G29 (PROPOSED, MVP): đơn gọi loại còn thành phẩm tồn kho thì thành phẩm đó ra quầy ngay, không qua chế, vẫn cần một chỗ trên quầy.
- G30 (LOCKED D-TRADE-23, C8, MVP): đông người chơi thì máy không nhanh hơn.

```mermaid
stateDiagram-v2
  [*] --> ChoMay: có đơn chưa được che (G25)
  ChoMay --> Bo: đơn hủy hoặc đã có hàng khác che
  ChoMay --> KiemCho: tới lượt, máy rảnh
  KiemCho --> KiemCho: thiếu chỗ quầy hoặc khay chất thải đầy
  KiemCho --> DangChe: giữ chỗ quầy và chỗ khay, dùng 1 suất nguyên liệu
  DangChe --> TamDung: quá nhiệt, giữ tiến độ
  TamDung --> DangChe: nhiệt xuống dưới ngưỡng chạy lại
  DangChe --> TrenQuay: xong, cộng chất thải
  DangChe --> VeKho: hết phiên, kết toán job đang chạy (I-CFG-17)
  TrenQuay --> DaGiao: giao đúng tàu
  TrenQuay --> VeKho: hết phiên
  Bo --> [*]
  DaGiao --> [*]
  VeKho --> [*]
```

Ví dụ: Loose Bolt đặt Bộ vá vỏ, rồi một tàu kéo xác cũng đặt Bộ vá vỏ và sắp hết kiên nhẫn. Bộ vá đầu tiên ra quầy, người chơi đem cho tàu kéo xác. Máy tính lại, thấy Loose Bolt vẫn chưa có hàng nên chế tiếp một Bộ vá nữa, đúng chỗ của Loose Bolt trong hàng đợi.

Ca quầy bị nghẽn: 3 tàu bỏ đi sau khi hàng đã chế xong thì 3 chỗ quầy đầy hàng không ai gọi, và máy đứng vì không còn chỗ. Cạnh quầy có ô cất (LOCKED P-GDM-08, số ô TBD-27). Người chơi cầm một thành phẩm thừa bỏ vào ô cất thì món đó về phần tồn, chỗ quầy trống lại. Có tàu gọi đúng loại thì món ra quầy theo G29.

### B7. Giao đúng, giao sai, cầm hàng

- G31 (PROTOTYPE, MVP): mỗi người cầm 1 thành phẩm, đi không chậm lại. Đặt lại quầy được.
- G32 (LOCKED D-TRADE-21, MVP): tàu nhận khi đúng loại và đúng phẩm cấp (phẩm cấp: PROPOSED I-C1-03). Tiền giá ghi ngay lúc giao, mỗi đơn chỉ quyết toán một lần (LOCKED `Delivery.DeliveryRewardTrigger`).
- G33 (PROTOTYPE, MVP): giao sai thì tàu không nhận, hàng còn trên tay, không phạt.
- G34 (REFERENCE R05 mục 04, MVP): tàu rời đi khi người chơi đang cầm hàng của nó thì hàng vẫn ở trên tay. Người chơi giao cho tàu khác gọi đúng loại hoặc đặt lại quầy.
- G34b (LOCKED Lead 2026-12-29 về ý, PROPOSED về số, GD-183, MVP): giao đúng món thì chỗ hỏng của tàu lành ngay trước mắt, rồi tàu mới rời bến. Tàu ở lại dock thêm khoảng 1 giây. Tàu rời khi chưa được giao thì vẫn hỏng, bay chậm và lệch. Không thêm hình phạt nào ngoài luật kiên nhẫn.

### B8. Kiên nhẫn

- G35 (LOCKED D-TRADE-05, 18, MVP): mỗi đơn có một đồng hồ kiên nhẫn, chạy từ lúc đặt tới lúc nhận hàng. Dịch vụ trước giao không làm đồng hồ dừng.
- G36 (LOCKED D-TRADE-18, MVP): giao hàng xong thì đồng hồ đơn tắt. Nếu tàu nhờ dịch vụ sau giao thì dịch vụ có đồng hồ riêng. Dịch vụ sau giao hỏng không lấy lại tiền hàng.
- G37 (REFERENCE R05, MVP): thanh kiên nhẫn có ba mức nhìn là thường, cảnh báo, nguy cấp. Thử 45 giây cho mọi tàu, lệch 15% giữa các tàu (PROPOSED). Hai ngưỡng đổi mức nhìn: còn 50% là cảnh báo, còn 25% là nguy cấp (PROPOSED, TBD-23), cùng mốc với Oxy để người chơi chỉ học một lần. Mốc cũ 60, 45, 30 giây theo từng loại tàu không dùng ở chương 1.
- G38 (LOCKED D-TRADE-31, MVP): hết kiên nhẫn trước khi nhận hàng thì đơn thất bại. Tàu rời, suất được trả lại, RP giảm lúc kết toán. Không mất Tally, không mất thành phẩm.

### B9. Bảy hoạt động

Cả bảy thuộc MVP (LOCKED D-TRADE-16, K14). Mọi thao tác diễn ra tại chỗ với UI nhỏ cạnh nhân vật hoặc thiết bị, thời gian cảng không dừng (LOCKED D-TRADE-29). Số PROTOTYPE trong các bảng dưới lấy từ giá trị mặc định của Master Config, chưa thử trên build. Phần chưa có số thuộc TBD-25.

| Nhóm | Hoạt động | Trả lại cho người chơi |
|---|---|---|
| Lõi | Delivery | Tiền hàng, tip, RP |
| Bảo trì | Waste Disposal, Cooling, Dock Reset | Máy và dock tiếp tục chạy. Không trả Tally |
| Dịch vụ trả tiền | Recharging, Hull Repair, Diagnostics | Tiền dịch vụ, RP |

#### B9.1 Delivery (giao hàng)

| Mục | Nội dung |
|---|---|
| Mục đích | Hoạt động chính, nối Fabricator với tàu. Người chơi chọn cứu tàu nào trước |
| Xuất hiện khi | Có thành phẩm trên quầy và có tàu đang gọi đúng loại. Mở từ tutorial (PROPOSED I-CFG-19) |
| Các bước | 1. Đọc bong bóng trên tàu. 2. Tới quầy, bấm lấy 1 thành phẩm. 3. Đi qua lối giữa tới dock. 4. Bấm giao |
| Thành công | Tàu nhận hàng, tiền giá vào ví, tip theo kiên nhẫn còn lại, đơn tính vào RP (LOCKED D-TRADE-21, 30) |
| Thất bại | Đơn hết kiên nhẫn trước khi nhận hàng (G38). Giao sai loại không phải thất bại (G33) |
| Từ chối | Không có nút từ chối đơn chính. Người chơi chỉ có thể không giao, khi đó đơn thất bại |
| Co-op | Hai người cùng bấm lấy một món thì host xác nhận người tới trước, người kia tay vẫn trống. Hai người giao hai món cho cùng một tàu thì món tới trước được nhận, món sau ở lại tay |

| Tham số | Giá trị | Nhãn |
|---|---|---|
| `Delivery.CarryCapacity` | 1 | PROTOTYPE |
| `Delivery.CarryMovementMultiplier` | 1 | PROTOTYPE |
| `Delivery.CanReturnProduct` | true | PROTOTYPE |
| `Delivery.ProductMatchingMode` | ExactTradeProductID | LOCKED |
| `Delivery.WrongDeliveryConsumesItem` | false | PROTOTYPE |
| `Delivery.PickupDuration` | trống | TBD |
| `Delivery.DeliveryDuration` | trống | TBD |

#### B9.2 Waste Disposal (nén chất thải)

| Mục | Nội dung |
|---|---|
| Mục đích | Cho sản xuất một cái giá phải dọn. Người chơi chọn dọn sớm lúc rảnh hay để dồn rồi bị chặn lúc cao điểm |
| Xuất hiện khi | Mỗi job chế xong cộng chất thải vào khay (PROPOSED I-CFG-15). Mở ở giai đoạn 1 |
| Các bước | 1. Tới máy nén ở khu bảo trì. 2. Giữ phím tới khi vòng đầy. 3. Khay trống lại |
| Thành công | Khay giảm theo `WasteRemovedPerCycle`, máy chạy tiếp nếu đang bị chặn. Không thưởng Tally, không ra vật phẩm (LOCKED `Waste.DisposalTallyReward`) |
| Thất bại | Không có trạng thái thua. Khay không còn chỗ cho job kế tiếp thì máy không bắt đầu job mới. Job đang chạy vẫn xong vì đã giữ chỗ trước |
| Từ chối | Bỏ mặc được, cái giá là máy đứng. Thả phím giữa chừng thì làm lại từ đầu |
| Co-op | Một người nén mỗi lúc. Người kia tranh thủ giao hàng còn trên quầy |

| Tham số | Giá trị | Nhãn |
|---|---|---|
| `Waste.WasteCapacity` | 100 điểm | PROTOTYPE |
| `Waste.DefaultWastePerProduct` | 10 điểm | PROTOTYPE |
| `Waste.WarningThreshold` | 0.7 | PROTOTYPE |
| `Waste.CriticalThreshold` | 0.9 | PROTOTYPE |
| `Waste.DisposalDuration` | 2.5 giây | PROTOTYPE |
| `Waste.WasteRemovedPerCycle` | 100 điểm | PROTOTYPE |
| `Waste.InterruptPolicy` | ResetIncomplete | PROTOTYPE |
| `Waste.ConcurrentDisposalLimit` | 1 người | PROTOTYPE |
| `Waste.DisposalTallyReward` | 0 | LOCKED |
| `TradeProduct.WasteGenerated` | 10 cho mọi sản phẩm, bằng mặc định | PROPOSED |

#### B9.3 Cooling (làm mát Fabricator)

| Mục | Nội dung |
|---|---|
| Mục đích | Nhiệt phạt việc chạy máy liên tục. Khác Waste ở chỗ nhiệt tăng theo thời gian chạy, tự giảm khi máy nghỉ và làm máy chậm dần trước khi dừng hẳn |
| Xuất hiện khi | Máy chạy thì nhiệt tăng từng giây, máy nghỉ thì tự nguội (PROPOSED I-CFG-15). Mở ở giai đoạn 1 |
| Các bước | 1. Thấy máy đỏ hoặc nghe tiếng rít. 2. Tới van làm mát ở khu bảo trì. 3. Giữ phím, nhiệt tụt dần. 4. Thả lúc nào cũng được, phần đã hạ giữ nguyên |
| Thành công | Nhiệt xuống dưới mức cảnh báo, máy về tốc độ thường |
| Thất bại | Nhiệt chạm ngưỡng quá nhiệt thì job đang chạy tạm dừng, giữ tiến độ. Nhiệt xuống dưới ngưỡng chạy lại thì tiếp tục. Không hỏng hàng, không mất nguyên liệu |
| Từ chối | Bỏ mặc được. Máy chậm lại rồi dừng, tự nguội và tự chạy lại |
| Co-op | Một người làm mát mỗi lúc, làm được cả khi máy đang chạy |

| Tham số | Giá trị | Nhãn |
|---|---|---|
| `Cooling.MaxHeat` | 100 | PROTOTYPE |
| `Cooling.DefaultHeatGainPerActiveSecond` | 3 mỗi giây | PROTOTYPE |
| `Cooling.PassiveCoolingRate` | 1 mỗi giây khi nghỉ | PROTOTYPE |
| `Cooling.ManualCoolingRate` | 15 mỗi giây | PROTOTYPE |
| `Cooling.HeatWarningThreshold` | 60 | PROTOTYPE |
| `Cooling.OverheatThreshold` | 100 | PROTOTYPE |
| `Cooling.ResumeHeatThreshold` | 70 | PROTOTYPE |
| `Cooling.ManualCoolingWhileProducing` | true | PROTOTYPE |
| `Cooling.ConcurrentCoolingLimit` | 1 người | PROTOTYPE |
| `TradeProduct.HeatGenerated` | 0 cho mọi sản phẩm. Nhiệt chỉ tính theo thời gian máy chạy | PROPOSED |

Rủi ro R05 nêu: Waste và Cooling có thể cho cùng một cảm giác "tới khu bảo trì rồi giữ phím". Playtest từng hoạt động riêng trước khi ghép.

#### B9.4 Dock Reset (mở lại khóa cập)

| Mục | Nội dung |
|---|---|
| Mục đích | Dock là tài nguyên. Kéo người chơi ra phía dock vào lúc họ muốn ở gần máy |
| Xuất hiện khi | Một số tàu rời đi để lại khóa cập kẹt, cả khi giao xong và khi đơn thất bại (PROTOTYPE). Mở ở giai đoạn 2 |
| Các bước | 1. Thấy khóa cập đỏ. 2. Tới dock đó. 3. Giữ phím ngắn. 4. Khóa xanh, dock nhận tàu |
| Thành công | Dock trống, tàu chờ ngoài vào ngay |
| Thất bại | Không có. Chưa reset thì dock chưa nhận tàu mới |
| Từ chối | Bỏ mặc được. Cảng chỉ còn 2 dock chạy, tàu chờ ngoài có thể bỏ đi, không đổi RP |
| Co-op | Mỗi dock một người reset. Hai dock kẹt thì hai người làm song song được |

| Tham số | Giá trị | Nhãn |
|---|---|---|
| `DockReset.DefaultResetChance` | 0.25 | PROTOTYPE |
| `DockReset.ResetInteractionDuration` | 1.5 giây | PROTOTYPE |
| `DockReset.ResetOnSuccessfulDeparture` | true | PROTOTYPE |
| `DockReset.ResetOnFailedDeparture` | true | PROTOTYPE |
| `DockReset.ConcurrentResetLimitPerDock` | 1 người | PROTOTYPE |
| `Ship.DockResetChance` | Chưa đặt riêng, mọi tàu dùng mặc định 0.25 | PROPOSED |

#### B9.5 Recharging (nạp năng lượng cho tàu)

| Mục | Nội dung |
|---|---|
| Mục đích | Dịch vụ ngắn, đòi canh nhịp. Hợp lúc đang chờ máy chế xong |
| Xuất hiện khi | Tàu ở dock nhờ nạp, trước hoặc sau khi nhận hàng. Mở ở giai đoạn 2 |
| Các bước | 1. Bấm Nhận ở dock. 2. Giữ phím, thanh năng lượng dâng. 3. Thả phím khi thanh nằm trong vùng sáng |
| Thành công | Thả đúng vùng: nhận tiền dịch vụ, RP tăng cuối phiên |
| Thất bại | Thả sai vùng thì làm lại từ đầu sau một nhịp ngắn, chưa phải thất bại. Hết đồng hồ khi đã Nhận mà chưa xong thì tính thất bại |
| Từ chối | Bấm Từ chối: không phạt tiền, không phạt RP (LOCKED D-TRADE-19) |
| Co-op | Một người làm một tàu. Người kia vẫn giao hàng cho chính tàu đó được |

| Tham số | Giá trị | Nhãn |
|---|---|---|
| `Recharging.ChargeFillSpeed` | 0.4 thanh mỗi giây | PROTOTYPE |
| `Recharging.ChargeTargetCenter` | 0.75 | PROTOTYPE |
| `Recharging.ChargeTargetWidth` | 0.18 | PROTOTYPE |
| `Recharging.RequiredSuccessfulCycles` | 1 | PROTOTYPE |
| `Recharging.RetryAllowed` | true | PROTOTYPE |
| `Recharging.RetryDelay` | 0.5 giây | PROTOTYPE |
| `Recharging.WrongReleasePolicy` | RestartCycle | PROTOTYPE |
| `Recharging.TargetVariation` | tâm ngẫu nhiên 0,6 tới 0,85 mỗi lần làm | PROPOSED |

#### B9.6 Hull Repair (vá vỏ tàu)

| Mục | Nội dung |
|---|---|
| Mục đích | Dịch vụ dài hơn, đòi di chuyển quanh tàu. Người chơi cân xem có đủ thời gian không trước khi nhận |
| Xuất hiện khi | Tàu ở dock nhờ vá, có vài điểm hư đánh dấu sẵn. Mở ở giai đoạn 2 |
| Các bước | 1. Bấm Nhận. 2. Tới một điểm hư, giữ phím tới khi kín. 3. Lặp lại cho các điểm còn lại, thứ tự tùy ý |
| Thành công | Mọi điểm kín: nhận tiền dịch vụ, RP tăng cuối phiên. Không tốn vật liệu |
| Thất bại | Đã Nhận mà hết đồng hồ khi còn điểm hở. Điểm đã vá giữ nguyên nếu người chơi rời ra rồi quay lại |
| Từ chối | Không phạt (LOCKED D-TRADE-19) |
| Co-op | Hai người vá hai điểm khác nhau của cùng một tàu được (PROPOSED). Thưởng vẫn một lần |

| Tham số | Giá trị | Nhãn |
|---|---|---|
| `HullRepair.MinDamagePoints` | 2 điểm | PROTOTYPE |
| `HullRepair.MaxDamagePoints` | 4 điểm | PROTOTYPE |
| `HullRepair.RepairDurationPerPoint` | 1.2 giây | PROTOTYPE |
| `HullRepair.RequiredRepairOrder` | false | PROTOTYPE |
| `HullRepair.ProgressPersistence` | KeepCompletedPoints | PROTOTYPE |
| `HullRepair.DamageAnchorIDs` | dọc mép dock, cách nhau ít nhất 1 u, đều đứng tới được | PROPOSED |

#### B9.7 Diagnostics (chẩn đoán)

| Mục | Nội dung |
|---|---|
| Mục đích | Dịch vụ đọc và chọn, không đòi giữ phím. Đổi nhịp khỏi các việc tay chân |
| Xuất hiện khi | Tàu ở dock nhờ kiểm tra. Độc lập với Hull Repair. Mở ở giai đoạn 2 |
| Các bước | 1. Bấm Nhận. 2. Xem 6 module kèm tín hiệu. 3. Chọn module có tín hiệu bất thường |
| Thành công | Chọn đúng: nhận tiền dịch vụ, RP tăng cuối phiên |
| Thất bại | Chọn sai thì có báo sai và một nhịp chờ, rồi chọn lại được. Hết đồng hồ khi đã Nhận mà chưa đúng thì thất bại |
| Từ chối | Không phạt (LOCKED D-TRADE-19) |
| Co-op | Một người thao tác, người kia đứng gần thấy cùng bảng tín hiệu để góp lời (PROPOSED) |

Tín hiệu lỗi phải nhìn ra được, không phải đoán mò (PROPOSED I-CFG-16). Module lỗi khác module thường ở cả hình và nhịp, không chỉ ở màu.

| Tham số | Giá trị | Nhãn |
|---|---|---|
| `Diagnostics.DisplayedModuleCount` | 6 | PROTOTYPE |
| `Diagnostics.MinFaultyModuleCount` | 1 | PROTOTYPE |
| `Diagnostics.MaxFaultyModuleCount` | 1 | PROTOTYPE |
| `Diagnostics.WrongSelectionPolicy` | RetryWithFeedback | PROTOTYPE |
| `Diagnostics.WrongSelectionDelay` | 0.5 giây | PROTOTYPE |
| `Diagnostics.AnomalyIntensity` | nhấp lệch nhịp và khác hình, không chỉ khác màu | PROPOSED |
| `Diagnostics.SignalUpdateRate` | 2 lần mỗi giây | PROPOSED |

### B10. Dịch vụ theo giai đoạn

- G39 (LOCKED D-TRADE-17, MVP): tàu nhờ dịch vụ lần lượt, trước hoặc sau khi nhận hàng, không bao giờ hai việc cùng lúc. Đề xuất prototype là tối đa 1 lần trước và 1 lần sau (PROTOTYPE), cả ba loại đều có thể ở cả hai chỗ.
- G40 (LOCKED D-TRADE-18, MVP): trước giao hàng dùng chung đồng hồ của đơn. Sau giao hàng dùng đồng hồ riêng.
- G41 (LOCKED D-TRADE-19, MVP): người chơi từ chối được, không mất tiền, không mất RP. Từ chối trước giao thì tàu tiếp tục chờ hàng. Từ chối sau giao thì tàu rời đi.
- G42 (PROPOSED I-CFG-16, MVP): mỗi dịch vụ có trạng thái rõ là Mời, Đã nhận, Xong, Từ chối, Thất bại. Chỉ Đã nhận mới có thể thành Thất bại.
- G43 (PROPOSED, MVP): không bấm gì thì tính như từ chối, không phạt.
- G44 (PROPOSED, MVP): dịch vụ đã nhận mà thất bại mất 2 RP. Tàu nhờ trước khi giao 15%, sau khi giao 25%. Mỗi dịch vụ xong trả 20 Tally. Trọng số ba loại dịch vụ: ra đều nhau (PROPOSED, TBD-26). Ba lần mời đầu tiên của bản lưu lần lượt là Recharging, Hull Repair, Diagnostics để giới thiệu từng loại (PROPOSED).
- G44b (PROPOSED GD-183, MVP): dịch vụ nhờ sau khi giao đi theo món vừa giao, mỗi lần giao vẫn 25% như G44. Bộ vá vỏ, Tấm chắn nhiệt, Cáp kéo tàu thì nhờ Hull Repair. Pin khởi động, Bình đẩy thì nhờ Recharging. Lõi lọc khí thì nhờ Diagnostics. Giao Thuốc tê thì tàu không nhờ gì, nên menu có Thuốc tê ít dịch vụ hơn một chút. Ba lần mời đầu tiên của bản lưu vẫn theo thứ tự ở G44, từ lần thứ tư mới theo món. Dịch vụ nhờ trước khi giao vẫn chọn đều trong cả ba loại.
- G45 (LOCKED D-TRADE-15, MVP): chỉ loại dịch vụ đã mở theo B11 mới xuất hiện.

| Tình huống | Đồng hồ | Tiền hàng | RP | Tàu làm gì |
|---|---|---|---|---|
| Từ chối trước giao | Kiên nhẫn chạy tiếp | Chưa có | Không đổi | Chờ hàng |
| Xong trước giao | Kiên nhẫn chạy tiếp | Chưa có, tiền dịch vụ ghi ngay | Tăng | Chờ hàng |
| Từ chối sau giao | Tắt | Giữ nguyên | Không đổi | Rời, có thể kẹt khóa cập |
| Xong sau giao | Tắt | Giữ nguyên, thêm tiền dịch vụ | Tăng | Rời |
| Đã nhận, hết đồng hồ sau giao | Hết | Giữ nguyên | Giảm 2 (PROPOSED) | Rời |

Ví dụ: một tàu vừa cập, nhờ vá vỏ 4 điểm trong lúc chờ Cáp kéo tàu. Người chơi thấy kiên nhẫn đã vào mức cảnh báo nên bấm Từ chối, chạy đi lấy cáp. Tàu nhận cáp, không ai bị phạt.

### B11. Mở dần bảy hoạt động

- G46 (LOCKED D-TRADE-15, D-C1-04, MVP): hoạt động mở theo tình huống hoặc mốc có nghĩa. Không theo số ngày, không theo Hạng cảng.
- G47 (LOCKED D-GDD-04, MVP): thứ tự mở ở bảng dưới, giai đoạn 2 và 3 cũ gộp làm một. Điều kiện chuyển giai đoạn là PROPOSED (TBD-28).
- G48 (PROPOSED, MVP): giai đoạn mới bắt đầu từ phiên kế tiếp, không bật giữa phiên. Hoạt động chưa mở thì tắt hẳn: chưa mở Waste thì khay không đầy, chưa mở Cooling thì máy không nóng, chưa mở Dock Reset thì khóa cập không kẹt.

| Giai đoạn | Hoạt động mở thêm | Điều kiện đề xuất | Câu dẫn trong game |
|---|---|---|---|
| Tutorial | Delivery | Tối ngày sửa xong KH04 | Tikko gọi bằng bong bóng hình |
| Chạy tạm | Không thêm gì | Xong tutorial, KH06 và KH07 chưa cùng Hoạt động | Không có |
| 1 | Waste Disposal, Cooling | Xong tutorial, KH06 và KH07 cùng Hoạt động (mốc C1.7) | Linh báo máy đã chạy hết công suất |
| 2 | Dock Reset, Recharging, Hull Repair, Diagnostics | Đã nén chất thải và đã làm mát ít nhất một lần | Tàu lạ mặt bắt đầu ghé nhiều hơn |

Phiên đủ ba dock đầu tiên là giai đoạn 1. Nén và làm mát mỗi thứ một lần trong phiên đó thì phiên đủ ba dock thứ hai có cả bảy hoạt động, vẫn trong chương 1. Thứ tự dạy của D-GDD-04 không đổi. Các tối bán tạm không tính là đã qua giai đoạn nào. Phiên đầu của giai đoạn 2 chỉ giới thiệu mỗi loại dịch vụ một lần, từng loại một, để không dồn bốn thứ mới cùng lúc (PROPOSED).

### B12. Tutorial

- G49 (LOCKED D-C1-01, 02, 03, 07 cho thứ tự, PROPOSED GD-166 cho lúc mở, MVP): KH04 Hoạt động là mốc C1.2, phiên hướng dẫn mở ngay tối đó (T9b), chưa cần Linh và chưa cần sửa cảng. Giao thành công đơn hướng dẫn là mốc C1.8. Thứ mở ra sau đó tách theo bảng dưới. Không cần thêm số ngày, số phiên hay Hạng cảng.

| Mở ra | Điều kiện |
|---|---|
| Bán tạm mỗi tối (B12b) | C1.8 |
| Night Expedition | C1.8 và Xưởng KH05 Hoạt động |
| Khu Scrapmaw (cửa D2) và manh mối | C1.8 và Linh đã tỉnh (C1.6), không kể thứ tự. C1.10 chỉ là cảnh Linh đọc hình vẽ, không phải điều kiện |
| Van tiết lưu | C1.8 và Shop đã mở (KH06) |
| Phiên thường, đủ ba dock | C1.8 và C1.7 (KH06, KH07 cùng Hoạt động) |

- G50 (PROPOSED I-C1-06, MVP): đơn đầu được thiết kế sẵn, điều kiện chuẩn bị nói rõ, thử lại được.
- G51 (PROPOSED, MVP): phiên hướng dẫn chọn sẵn Bộ vá vỏ CGO-101, số lượng 1, một tàu là TA01, vào dock 3. Chỉ Delivery bật. Hết kiên nhẫn thì Tikko hiện bong bóng sốt ruột và đặt lại đúng đơn đó, tàu không rời, món đã chế vẫn giao được, không trừ RP. Quá 180 giây mà chưa giao thì phiên đóng, tối sau Tikko quay lại. Bỏ qua tối đó thì tối sau Tikko vẫn tới. Lặp tới khi giao được. Kho thiếu phế liệu thì game cấp đủ nguyên liệu cho đúng 1 suất, Tikko mang theo (LOCKED P-GDM-13).
- G51b (PROPOSED GD-166, MVP): trước khi Linh tỉnh (C1.6), mọi tàu chỉ dùng bong bóng hình và tiếng líu ríu, không chữ, không câu có giọng. Nội dung từng bong bóng ở [cot-truyen.md](cot-truyen.md). Giao xong đơn đầu, tàu đứng yên: bong bóng trả Tally hiện 2 giây, bong bóng đưa tờ hình vẽ hiện 3 giây, rồi Tikko mới chào và rời bến. Đồng hồ phiên dừng trong 5 giây đó. Các đơn sau giữ nhịp thường.
- G52 (PROPOSED): đơn hướng dẫn trả đúng giá CGO-101, hiện là 35 Tally, không có tip. Số 60 Tally trong mô hình cũ của gói không còn dùng.

Các bước người chơi học: mở phiên, nhìn bong bóng, nhìn máy chế, lấy hàng, giao, đọc báo cáo. Cảnh báo mất nguyên liệu không dạy ở đây vì phiên một suất không thể thừa, dời sang phiên đủ ba dock đầu tiên. Lời và nhịp dẫn do gd-ux và gd-story viết.

Ngân sách thời gian, từ lúc bảng chuẩn bị hiện ra tới lúc đóng báo cáo. Hàng máy chạy và tàu lấy từ `config/chuong-1/`, hàng của người chơi là ước tính cho người mới, chưa đo:

| Đoạn | Giây |
|---|---|
| Bảng chuẩn bị đã điền sẵn, bấm mở | 30 (ước) |
| Tàu tới và cập dock | 2 + 3 |
| Đọc bong bóng, máy chế 7 giây chạy cùng lúc | 10 (ước) |
| Lấy hàng, đi, giao | 20 (ước) |
| Tikko đưa hình vẽ, tàu rời | 10 (ước) |
| Báo cáo và mua bình Oxy | 40 (ước) |
| Tổng, làm trôi chảy | 115 |
| Tổng, để lỡ hết một lượt kiên nhẫn 52 giây (45 giây, lệch tối đa 15%) | 167 |

Cả hai dưới 4 phút. Riêng phần máy và tàu đo bằng `sim/cang-tam.mjs`: 1 suất hết 18 giây với người mới.

### B12b. Cảng chạy tạm

Cảng hỏng nhưng còn một dock sáng đèn. Người chơi được bán ngay từ ngày 1, ít và rẻ, để biết mình sửa cảng để làm gì. Cả mục là PROPOSED GD-166, MVP.

- G79: Cảng chạy tạm có hiệu lực từ lúc KH04 Hoạt động tới lúc KH06 và KH07 cùng Hoạt động. Mới xong một trong hai khoang thì vẫn chạy tạm. Trạng thái suy từ khoang đã sửa và mốc C1.8, không lưu cờ riêng.
- G80: chỉ dock 3 nhận tàu (góc phải dưới màn, Lead 2026-12-30, GD-186). Ở đó tàu và bong bóng của Tikko không nằm sau ô Tally và nút tạm dừng như ở dock 2. Quãng từ quầy cũng ngắn hơn: 6,3 u, dock 2 là 8,1 u (tính từ tọa độ bản web, đường thẳng). Dock 1, dock 2, van làm mát và máy nén tối đèn, đứng gần không hiện phím. Bố cục cảng không đổi, vẫn là 3 dock chữ U (LOCKED D-TRADE-22): `PortLayout.DockCount` giữ 3, dock 1 và dock 2 ở trạng thái đóng, không nhận tàu.
- G81: chỉ bán CGO-101, tối đa 3 suất (`TempPort.MaxOrders`). Màn chuẩn bị mở đầu bằng dòng "Cảng còn hỏng, chỉ bán được Bộ vá vỏ", Bộ vá vỏ đứng đầu danh sách. Kho có hàng khác thì thẻ món đó khóa, ghi "Sửa xong cảng". Chỉ Delivery bật. Máy không nóng, khay không đầy, khóa cập không kẹt, tàu không nhờ dịch vụ (G48).
- G82: tàu nối nhau vào dock ngay khi dock trống, không theo giờ đến. Bán hết suất đã nạp thì phiên đóng (G62). Vì vậy chơi bình thường thì không thừa nguyên liệu, không có tàu bỏ đi từ hàng chờ. Trần 180 giây, tới trần thì đóng theo B14. Không báo trước có bao nhiêu tàu, đúng D-TRADE-14.
- G83: tàu đầu mỗi tối là TA01, các tàu sau là TA02. Giá, tip, kiên nhẫn theo luật thường.
- G84: phiên tạm và phiên hướng dẫn không cộng, không trừ RP. Uy tín bắt đầu tính từ phiên đủ ba dock đầu tiên. Báo cáo của phiên tạm bỏ hàng Dịch vụ và hàng Uy tín.
- G85: số suất điền sẵn là phần phế liệu dư sau khi chừa đủ cho việc bắt buộc kế tiếp, chia 4 rồi làm tròn xuống, tối đa 3. Việc bắt buộc kế tiếp là khoang đang cần sửa, hoặc Bộ kích nguồn RCP-205 (8 Mảnh vỏ) khi Xưởng đã xong mà chưa chế nó. Người chơi tăng được, khi đó màn hình ghi số Mảnh vỏ còn thiếu cho việc đó. Điền sẵn ra 0 thì vẫn mở màn để người chơi tự chọn.
- G86: hết phiên, kể cả phiên hướng dẫn, Tikko bán bình Oxy nhỏ CON-101 ngay ở màn báo cáo. Mỗi tối 1 bình (`TempPort.OxygenStock`), giá Shop, hiện là 35 Tally, bằng đúng tiền đơn hướng dẫn nên tối đầu mua được luôn. Đổi giá một bên thì phải đổi bên kia. Không mua cũng được. Bỏ qua phiên thì tối đó không có. Khi Shop mở thì mục này tắt, mua ở Shop.
- G87: 2 người dùng cùng số suất, cùng một dock. Một dock là nút thắt nên thêm tàu không giúp ai có thêm việc.
- G88: sửa xong khoang thứ hai trong KH06 và KH07 thì hai dock tối sáng lên, khu máy sáng, phiên kế tiếp là giai đoạn 1 ở B11. Không đổi giữa phiên vì không sửa khoang được trong phiên.

| Tham số | Phiên hướng dẫn | Bán tạm | Đủ ba dock |
|---|---|---|---|
| Có khi | KH04 xong, chưa C1.8 | C1.8 xong, KH06 và KH07 chưa cùng Hoạt động | C1.8 xong, KH06 và KH07 cùng Hoạt động |
| Dock nhận tàu | 1 (dock 3) | 1 (dock 3) | 3 |
| Hàng | CGO-101 | CGO-101 | Mọi loại đã tìm ra, tối đa 4 loại |
| Suất | 1 | 1 đến 3 | Theo kho |
| Tàu | 1, TA01 | Bằng số suất, TA01 rồi TA02 | 25, dao động 15% |
| Trần thời gian | 180 giây | 180 giây | 300 giây |
| Hoạt động | Delivery | Delivery | Giai đoạn 1, rồi 2 (B11) |
| Tip | Không | Có | Có |
| RP | Không | Không | Có |

Số đo bằng `node projects/game-moi/sim/cang-tam.mjs` (300 lượt mỗi hàng, seed 166). Đây là phép tính trên mô hình, chưa chơi thật:

| Hồ sơ | Suất | Giây tới khi tàu cuối rời | Tally, gồm tip | Mảnh vỏ đã dùng |
|---|---|---|---|---|
| Người mới | 3 | 56 | 123 | 12 |
| Trung bình | 3 | 51 | 124 | 12 |
| Giỏi | 3 | 47 | 125 | 12 |
| Trung bình | 2 | 34 | 83 | 8 |

Vì sao không để tàu tới theo giờ như phiên thường: chạy script trên với `--theo-gio`, 6 tàu trong 120 giây với một dock, thì 1,4 tàu bỏ đi, 1,4 suất mất trắng và người chơi đứng không 81% thời gian. Lần đầu tự bán mà mất khách vì lỗi của cảng là bài học sai.

Trần 3 suất do gd-economy chọn (GD-166): người chơi bán hết cỡ, không chừa đồ sửa, thì trần 3 vẫn xong Xưởng ở phút 33, còn trần 4 hoặc 5 lùi tới phút 44, 45.

Ví dụ: tối đầu Việt nhận 35 Tally, mua luôn một bình Oxy. Tối ngày 2, kho có 20 Mảnh vỏ, Xưởng cần 8. Màn chuẩn bị điền sẵn 3 suất (12 chia 4). Việt mở phiên, ba tàu lần lượt vào dock 3, chưa đầy một phút là xong, được khoảng 124 Tally. Việt mua thêm một bình 35 Tally, còn 89.

### B13. Bố cục cảng

- G53 (LOCKED D-TRADE-22, MVP): 3 dock xếp chữ U, đối diện Fabricator và khu bảo trì, lối đi chung ở giữa.
- G54 (LOCKED P-GDM-04, MVP): phòng cảng đặt xoay chéo như mọi phòng khác, Lead 2026-12-24 "Xoay chéo đi nhé", thay "Ngang màn như UI-40" ngày 2026-12-20. Trục từ Fabricator tới dock chính chạy theo +X, tức chéo lên phải trên màn. Sàn 13 x 8 u (PROPOSED) để cả cảng vừa một màn, công thức ở `ky-thuat.md` luật 43.
- G54b (PROPOSED, MVP): Fabricator, ba ô quầy, ô cất, bình làm mát và khay chất thải chặn người. Khối va chạm nhỏ hơn hình 0,1 u mỗi bên, ba ô quầy gộp một khối. Đi chéo vào thì trượt dọc cạnh, không khựng. Lối đi quanh máy và quầy rộng ít nhất bằng bề ngang người (0,8 u) cộng 0,5 u. Người vẫn đi xuyên qua nhau (T5). Bot trên bản web giao 142/143 đơn ở cả hai cách, chưa thử với người thật.
- G55 (REFERENCE R05 mục 07, MVP): cả cảng nằm trong một khung camera nếu được. Dịch vụ làm ngay tại dock. Thiết bị bảo trì sát Fabricator. Không đặt vật cản chỉ để kéo dài đường đi.
- G56 (TBD-20, TBD-24, MVP): khoảng cách, bề rộng lối đi, vị trí tương tác chưa có số, đo bằng greybox.

```mermaid
flowchart LR
  subgraph TRAI["Đầu trái màn hình: khu máy"]
    direction TB
    M1["Van làm mát"]
    F["Fabricator"]
    Q["Quầy thành phẩm 3 chỗ và ô cất"]
    M2["Máy nén chất thải"]
  end
  L(("Lối đi chung ở giữa"))
  subgraph PHAI["Chữ U mở về phía Fabricator"]
    direction TB
    D1["Dock 1, cạnh trên"]
    D2["Dock 2, đáy chữ U, đối diện máy"]
    D3["Dock 3, cạnh dưới"]
  end
  M1 --- F
  F --- Q
  Q --- M2
  Q === L
  L === D1
  L === D2
  L === D3
```

| Điều greybox phải trả lời | Vì sao |
|---|---|
| Cảng có vừa một khung ở mức zoom gần nhất không. Khung nhìn mặt phẳng ở size 6,5 là 23,1 u ngang màn và 18,4 u dọc màn (PROTOTYPE, `ky-thuat.md` phần camera) | Người chơi phải thấy cả 3 dock và máy cùng lúc |
| Tàu ở dock 3 nằm phía gần camera có che lối đi không | Vật gần camera vẽ đè lên vật xa. Tàu dock 3 cần nằm thấp hơn mép sàn, hạ thân tàu hoặc mờ đi khi che người chơi |
| Quãng từ quầy tới dock 1, 2, 3 chênh nhau bao nhiêu | Dock 2 xa nhất thì tàu ở đó khó phục vụ hơn, chênh nhiều quá thành bất công |
| Hai người đi ngược chiều có đọc được nhau không khi không va chạm | Co-op |

### B14. Hết giờ và đóng phiên

- G57 (LOCKED D-TRADE-20, MVP): hết giờ thì dừng bán ngay. Không giao thêm được, không nhận tàu mới, không bắt đầu job mới. Mọi tàu rời cảng.
- G58 (LOCKED D-TRADE-12, 20, MVP): thành phẩm trên quầy, trên tay và trong phần tồn về kho. Nguyên liệu nạp mà chưa dùng mất 100%.
- G59 (PROPOSED I-CFG-17, MVP): job đang chế lúc hết giờ được tính là xong, thành phẩm về kho, không bán trong phiên này.
- G60 (PROPOSED EC-04 của R05, MVP): đơn đã nhận mà chưa giao lúc hết giờ tính là đơn thất bại. Tàu ngoài chưa đặt đơn thì không tính.
- G61 (LOCKED P-GDM-10, MVP): có một mốc ngừng nhận đơn mới trước khi hết giờ, để người chơi không bị phạt vì đơn không thể kịp. Thử ở giây 270 của phiên (PROPOSED). Mốc tính theo lúc gọi tàu: tàu đã được gọi trước mốc thì cập xong vẫn mở đơn (PROPOSED GD-183).
- G62 (PROPOSED, MVP): phiên đóng sớm khi mọi tàu đã rời, không tàu nào đang vào dock, và không còn tàu nào có thể tới hoặc có thể gọi hàng. Kết toán như lúc hết giờ. Hết giờ mà có tàu đang vào dock thì suất nó giữ được trả lại, không tính là đơn thất bại, vì đơn chưa mở.

```mermaid
flowchart TD
  A["Hết giờ, hoặc không còn tàu nào có thể gọi hàng"] --> B["Khóa thao tác bán, tàu rời dock"]
  B --> C["Đơn đã nhận chưa giao: thất bại"]
  C --> D["Bỏ các yêu cầu chưa chế"]
  D --> E["Job đang chế: tính là xong"]
  E --> F["Mọi thành phẩm về kho"]
  F --> G["Xóa nguyên liệu nạp còn dư"]
  G --> H["Cộng RP, tính lại Current Rank và Highest Rank"]
  H --> I["Báo cáo và lưu"]
```

Ba bước E, F, G chạy trong cùng một giao dịch ở host. Rớt mạng giữa chừng không được mất hàng hay nhân đôi hàng.

### B15. Báo cáo cuối phiên

| Phần | Hiện gì | Phạm vi |
|---|---|---|
| Tiền | Tiền hàng, tip, tiền dịch vụ, tổng Tally | MVP |
| Khách | Số đơn giao xong trên số đơn đã nhận, số tàu bỏ đi từ hàng chờ | MVP |
| Hàng | Đã bán, thành phẩm về kho, suất nguyên liệu bị mất theo từng loại | MVP |
| Dịch vụ | Xong trên số đã nhận, theo từng loại | MVP |
| Uy tín | RP trước, thay đổi, sau. Current Rank và Highest Rank | MVP |
| Lời thương nhân | Một câu của một tàu trong phiên (gd-story) | MVP |
| Lương và nợ | Lương thuyền viên, nợ còn lại | Sau MVP |

- G63 (PROPOSED, MVP): báo cáo nói rõ một nguyên nhân làm mất nhiều nhất trong phiên, ví dụ "Máy dừng 24 giây vì quá nhiệt". Mục đích là để người chơi hiểu vì sao thua đơn (LOCKED D-TRADE-36).
- G64 (REFERENCE R05, MVP): số trên báo cáo khớp đúng kho, ví và RP. Tổng Tally trên báo cáo không phải lợi nhuận vì chưa trừ giá trị nguyên liệu, nên không gọi là "lãi".
- G65 (REFERENCE K23, MVP): game tự lưu sau báo cáo.

### B16. Uy tín và Hạng cảng

- G66 (LOCKED D-TRADE-31, K15, MVP): RP tăng hoặc giảm theo kết quả phiên và có thể tụt hạng.
- G67 (PROPOSED I-CFG-18, MVP): RP cộng một lần lúc kết toán. Hạng không đổi giữa phiên.
- G68 (LOCKED D-TRADE-32, MVP): Current Rank ảnh hưởng số tàu, cơ hội gặp một số thương nhân và tần suất nhờ dịch vụ. Highest Rank giữ mọi quyền đã mở, tụt hạng không mất.
- G69 (LOCKED D-ECO-01, D-C1-02, 03, MVP): Hạng cảng không khóa truyện, van, boss, chương hay công thức bán bắt buộc.
- G70 (PROPOSED I-CFG-18, MVP): RP không xuống dưới 0 và luôn có một mức tàu tối thiểu, để người chơi tụt hạng vẫn gỡ lại được. Mức tối thiểu thử 18 tàu một phiên (PROPOSED).

| Việc | RP | Nhãn |
|---|---|---|
| Giao xong một đơn | +2 | REFERENCE |
| Giao nhanh | +1 thêm | REFERENCE, định nghĩa "nhanh" là TBD-26 |
| Xong một dịch vụ | +1 | REFERENCE |
| Đơn đã nhận mà thất bại | -4 | REFERENCE |
| Dịch vụ đã nhận mà thất bại | -2 | PROPOSED |
| Từ chối dịch vụ | 0 | LOCKED D-TRADE-19 |
| Bỏ phiên, tàu chưa đặt đơn bỏ đi | 0 | REFERENCE |

| Hạng | RP cần | Nhãn |
|---|---|---|
| 1 | 0 | REFERENCE |
| 2 | 70 | REFERENCE |
| 3 | 150 | REFERENCE |
| 4 | 300 | REFERENCE |
| 5 | 500 | REFERENCE |

| Đổi theo Current Rank | Giữ theo Highest Rank |
|---|---|
| Số tàu trung bình mỗi phiên | Quyền lợi tùy chọn ở Shop |
| Cơ hội gặp thương nhân hiếm | Loại sản phẩm, thiết bị cảng và nâng cấp tùy chọn đã mở |
| Tần suất nhờ dịch vụ | Số chỗ thuyền viên thuê (Sau MVP) |

Quyền cụ thể ở từng hạng chưa có danh sách: TBD-28. Ở MVP không quyền nào được là điều kiện bắt buộc.

### B17. Tiền trong phiên

- G71 (LOCKED D-TRADE-30, D-ECO-03, MVP): mỗi loại và phẩm cấp có một giá cố định. Không đổi theo ngày, theo tàu, theo hạng hay theo số người.
- G72 (REFERENCE R05, MVP): tip khi giao tăng theo phần kiên nhẫn còn lại. Chương 1 thử 25% giá sản phẩm nhân phần kiên nhẫn còn lại (PROPOSED), do gd-economy giữ ở [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md).
- G73 (LOCKED K18, MVP): mọi Tally vào ví chung. Phiên tệ nhất là phiên không có thu nhập, không bao giờ trừ Tally đang có.

### B18. Hồ sơ hành vi của tàu

Mọi tàu theo đúng luật B4 đến B10. Bảng này chỉ cho cách nói, dáng và gợi ý nhịp. Ngoại hình và biểu cảm ở [ho-so-nhan-vat.md](ho-so-nhan-vat.md), lời thoại do gd-story.

| ID | Tính cách và cách nói trong phiên | Nhịp kiên nhẫn (REFERENCE) | Phạm vi |
|---|---|---|---|
| TA01 | Tikko tò mò, mê đồ Trái Đất và hiểu sai công dụng. Nhận hàng gì cũng đoán xem để làm gì. Chờ lâu thì lẩm bẩm, không gắt | Dài | MVP |
| TA02 | Câu ngắn, luôn đang trễ. Nhận hàng là đi, không chào | Ngắn | MVP |
| TA03 | Bram to tiếng, hay than thở, xin thêm một chút gì đó | Vừa | Sau MVP |
| TA04 | Ilsume có chuỗi lễ chào dài trước khi đặt đơn. Tàu vào dock lâu hơn, kiên nhẫn chỉ chạy sau khi đặt đơn (G21) | Dài | Sau MVP |
| TA05 | Vaeth quan tâm sinh vật còn sống hơn Tally. Buồn ra mặt khi được giao mẫu chết, vẫn nhận | Vừa | Sau MVP |
| TA06 | Dromm ít lời, nói bằng ánh nhìn. Bong bóng vẫn hiện rõ món cần | Vừa | Sau MVP |
| TA07 | Elias Vance dò hỏi vị trí các xác trạm | Dài | Sau MVP |
| TA08 | Maro lịch sự, sạch bất thường giữa cảng lấm lem. Hỏi về các thương hội Sennari ghé Ember | Dài | Sau MVP |
| TA09 | Người đưa hàng nói theo mẫu, không chuyện trò | Ngắn | Sau MVP |
| TA10 | Nhem nói câu ngắn hai vế, dè dặt. Giao xong có thể kể một tin trên The Lattice | Vừa | Sau MVP |
| TA11 | Người của The Kindling nói mật ngữ, luôn nhìn quanh | Dài | Sau MVP |

- G74 (REFERENCE, Sau MVP): tàu đang giữ một mốc truyện (TA03 cho mốc C2.3, TA06 cho C3.2, TA08 cho C3.3, TA11 cho C4.7 và C5.2) chắc chắn có mặt một lần trong mỗi phiên cho tới khi mốc đó xong, tối đa 2 tàu như vậy mỗi phiên. Tàu truyện vẫn gọi hàng ngẫu nhiên theo G19 như mọi tàu. Người chơi không được báo trước. Bỏ phiên thì không mất mốc.
- G75 (LOCKED D-C1-02, PROPOSED GD-166 cho các tối bán tạm, MVP): TA01 chắc chắn có mặt trong phiên hướng dẫn, và là tàu đầu của mọi phiên bán tạm (G83).
- G76 (REFERENCE, Sau MVP): TA11 đặt đơn thường. Truyện đếm số đơn đã giao xong cho TA11, ngưỡng TBD ở [cot-truyen.md](cot-truyen.md) mục 3. Gói tin STY-701 đi kèm món hàng giao, không cần thao tác thêm ở cảng.
- G77 (REFERENCE, Sau MVP): TA04 và TA08 không ghé Ember nữa sau mốc C3.8.
- G78 (REFERENCE, Sau MVP): cảnh truyện nổ ra trong phiên chỉ hiện lời bong bóng, cảnh đầy đủ phát sau báo cáo. Đồng hồ phiên không dừng.

### B19. Ví dụ một phiên

Số trong ví dụ là REFERENCE hoặc PROTOTYPE của gói ghép lại để minh họa. Đây không phải kết quả đo.

Việt chơi một mình. Phiên thường đầu tiên, giai đoạn 1 nên có Waste và Cooling, chưa có dịch vụ.

1. Chuẩn bị. Menu 22 suất, 4 loại: Bộ vá vỏ 8, Cáp kéo tàu 6, Tấm chắn nhiệt 2 sao 6, Lõi lọc khí 2 sao 2. Kho còn 3 Bộ vá thành phẩm từ trước nên Việt chỉ nạp nguyên liệu cho 19 suất. Việt chừa lại Mảnh vỏ và quặng cho động cơ, không nạp hết.
2. Giây 5. Loose Bolt vào dock 1, vỏ xì hơi, gọi Bộ vá vỏ. Có hàng tồn nên món ra quầy ngay. Việt giao, còn gần đầy kiên nhẫn, tip cao.
3. Giây 40. Hai tàu vào gần nhau, gọi Cáp kéo tàu và Tấm chắn nhiệt. Máy chế cáp trước vì đơn cáp tới sớm hơn.
4. Giây 95. Máy ở mức cảnh báo nhiệt, khay chất thải 70%. Cả 3 dock có tàu. Việt giao xong món trên quầy rồi mới giữ van làm mát 2 giây, máy trở lại tốc độ thường.
5. Giây 130. Một tàu vội gọi Cáp kéo tàu, trong khi sợi cáp vừa chế xong là cho tàu khác. Việt đem cho tàu vội trước. Máy tự xếp lại một sợi cho tàu kia.
6. Giây 170. Khay đầy, máy đứng. Việt đang ở dock 3 nên chạy về nén mất vài giây. Hai tàu hết kiên nhẫn trong lúc đó, một Cáp kéo tàu làm xong không còn ai gọi.
7. Giây 225. Không còn tàu mới. Việt giao nốt.
8. Giây 300. Còn một tàu chưa giao, một Lõi lọc khí đang chế dở.

| Kết toán | Phép tính | Kết quả |
|---|---|---|
| Đơn đã nhận | 18 giao xong, 3 hết kiên nhẫn, 1 chưa giao lúc hết giờ | 22 |
| Tiền hàng | 8 Bộ vá x 35, 5 Cáp kéo tàu x 50, 4 Tấm chắn nhiệt x 75, 1 Lõi lọc khí x 50 | 880 Tally |
| Tip | 15% (giả định mô hình) | 132 Tally |
| Thành phẩm về kho | 1 Cáp kéo tàu trên quầy, 1 Lõi lọc khí từ job đang chế | 2 |
| Nguyên liệu mất | 22 - 18 - 2, đều là Tấm chắn nhiệt | 2 suất, tức 2 Skitter Ray và 4 Mảnh vỏ |
| RP | 18 x 2, cộng 10 đơn giao nhanh, trừ 4 x 4 | +30 |

## Phần C. Sau MVP

Phần này giữ thiết kế để kiến trúc chừa đủ chỗ ngay từ đầu. Không sản xuất trong MVP, không điều kiện nghiệm thu MVP nào phụ thuộc vào nó.

### C1. Thuyền viên thuê

- S1 (LOCKED D-TRADE-35, K36, Sau MVP): MVP làm tay toàn bộ. Tuyển, AI, lương, nợ đều ở sau.
- S2 (LOCKED D-TRADE-24, 27, Sau MVP): tuyển qua khoang liên lạc bằng Tally. Ứng viên và lộ trình kỹ năng là nhân vật thiết kế sẵn, chọn từ danh sách. Tách khỏi người cứu theo truyện. Đăng tin rồi ngày sau có ứng viên là PROPOSED.
- S3 (LOCKED D-TRADE-25, Sau MVP): thuyền viên tự tìm việc hợp kỹ năng, người chơi không phải xếp thứ tự ưu tiên. Cách so việc gấp với khoảng cách: TBD-29.
- S4 (LOCKED D-TRADE-28, Sau MVP): số chỗ theo mức phát triển cảng, không theo số người chơi. Số chỗ giữ theo Highest Rank là PROPOSED.
- S5 (LOCKED D-TRADE-26, 33, 34, Sau MVP): chỉ trả lương người làm trong phiên, trả cuối phiên từ doanh thu và ví. Thiếu tiền thì thành nợ. Đang nợ vẫn dùng thuyền viên bình thường. Không lãi, không tịch thu, không khóa (PROPOSED). Thứ tự trả nợ cũ và lương mới: TBD-29.

| Mẫu thuyền viên (PROPOSED, R05) | Việc làm được |
|---|---|
| Cargo Specialist | Giao hàng, Dock Reset |
| Maintenance Specialist | Waste Disposal, Cooling |
| Service Specialist | Recharging, Hull Repair, Diagnostics |
| Generalist | Nhiều việc, không việc nào nổi trội |

| Chỉ số (PROPOSED, R05) | Ảnh hưởng |
|---|---|
| Mobility | Tốc độ đi |
| Efficiency | Tốc độ thao tác |
| Proficiency | Chất lượng dịch vụ |
| Special Skills | Việc đã mở |
| Level | Bậc đào tạo |

Luồng dùng: đăng tuyển, chọn ứng viên, trả Tally tuyển, đào tạo, chọn đội cho phiên, trả lương cuối phiên.

Yêu cầu cho MVP từ phần này: mọi việc trong cảng đi qua một hệ task và tương tác chung, để sau này thuyền viên dùng lại đúng hệ đó. Người đang đi tới một việc chưa khóa việc đó, chỉ khóa khi bắt đầu thao tác (PROPOSED EC-06 của R05).

### C2. Khoang sinh quyển

- S6 (LOCKED D-ST-02 cho việc ở Sau MVP, còn lại REFERENCE K16): KH11 mở ở chương 2 khi Amara tới và khoang được sửa. Mỗi ô nuôi chứa một con. Số ô theo cấp khoang là 4, 6, 9.
- S7 (REFERENCE, Sau MVP): lấy mẫu sống từ kho thả vào ô trống. Chỉ loài ghi là nuôi được ở [combat-driftlife.md](combat-driftlife.md) mới thả được. Loài Vùng trung tâm cần khoang cấp 3.
- S8 (REFERENCE, Sau MVP): mỗi ngày cho mỗi con ăn 1 thức ăn đúng dải. Con trưởng thành được cho ăn thì đầu ngày sau ra 1 sản phẩm nuôi. Không cho ăn thì không ra sản phẩm, con vật không chết và không yếu đi.
- S9 (REFERENCE, Sau MVP): hai con cùng loài đã trưởng thành, cùng được cho ăn trong ngày thì đầu ngày sau sinh 1 con non nếu còn ô trống. Con non trưởng thành sau 2 ngày.
- S10 (REFERENCE, Sau MVP): lấy con trưởng thành ra thì nó thành mẫu sống trong kho, dùng làm nguyên liệu Fabricator như mọi mẫu sống. Con non chưa lấy ra được. Số sao của con nuôi: chưa có luật, xem mục 10.

Sản phẩm nuôi và thức ăn định nghĩa ở [vat-pham.md](vat-pham.md) mục 2.3. Hàng bán làm từ sản phẩm nuôi được cấp mã khi làm chương 2.

Ví dụ: người chơi thả hai con Lumen Jelly, cho ăn trước khi ngủ. Sáng sau có 2 sản phẩm nuôi và 1 con non.

### C3. Bến mở rộng

- S11 (REFERENCE, Sau MVP): KH12 thêm dock từ chương 3 khi có Yusuf. Dock mới ở xa Fabricator hơn 3 dock đầu. Đó là nguồn khó mới mà không đổi luật giao hàng.
- S12 (REFERENCE, Sau MVP): tiện ích cảng gồm quầy thành phẩm phụ gần dock xa. Số dock thêm, vị trí và giá: TBD. Vẫn một Fabricator, một job mỗi lúc (LOCKED D-TRADE-02).

### C4. Sự cố trạm chen ngang phiên

- S13 (REFERENCE, Sau MVP): từ phiên kế tiếp sau mốc C3.3, phiên có thể có sự cố. Lần đầu là mốc C3.4. Lý do truyện là thiết bị Maro để lại khi TA08 cập bến lần thứ nhất. Không có sự cố trong 30 giây đầu phiên.
- S14 (REFERENCE, Sau MVP): chương 3 có 1 sự cố mỗi phiên, chương 4 và 5 có 1 đến 2.
- S15 (REFERENCE, Sau MVP): sự cố chỉ ảnh hưởng phiên đó. Hết phiên thì tự hết, không hư hại lâu dài, không mất hàng.

| Sự cố | Ảnh hưởng | Xử lý | Bỏ mặc thì | Chồng với |
|---|---|---|---|---|
| Rò khí | Tàu ở một dock mất kiên nhẫn nhanh gấp đôi | Tới điểm rò cạnh dock, dùng 1 keo vá CON-104, giữ phím vá | Dock rò tới hết phiên | Hull Repair (cùng thao tác vá điểm), Dock Reset (cùng chỗ) |
| Chập điện | Một chỗ trên quầy thành phẩm tắt, máy còn 2 chỗ để ra hàng | Dùng 1 cầu chì CON-105 ở tủ điện khu bảo trì | Quầy thiếu một chỗ tới hết phiên | Waste Disposal và Cooling (cùng khu, cùng kiểu giữ phím) |
| Driftlife sổng | Một con đang nuôi chạy ra cảng, mỗi 20 giây ôm một thành phẩm trên quầy | Tóm bằng tay | Giữ món đó tới hết phiên, rồi con vật tự về ô, hàng về kho | Không chồng. Cần có khoang sinh quyển |

Kho hết keo vá hoặc cầu chì thì vẫn xử lý được, thời gian giữ phím gấp 3 (REFERENCE).

Tới chương 3 người chơi đã có đủ bảy hoạt động. Thêm rò khí và chập điện có nguy cơ chỉ là thêm chỗ giữ phím. Câu hỏi giữ hay thay ở mục 10.

## Co-op

Mọi luật đúng với 1 đến 4 người. MVP có 1 và 2 người. Không có vai cố định, ai cũng đổi việc lúc nào cũng được (LOCKED `TradeCoopProfile.PlayerRoleLock`).

| Phần | 1 người | 2 người | 3 và 4 người (Sau MVP) |
|---|---|---|---|
| Số tàu trung bình | 25 (REFERENCE) | 34, tức hệ số 1.36 (REFERENCE) | TBD-24 |
| Dock, Fabricator, tốc độ máy, giá | 3 dock, 1 máy | Không đổi (LOCKED D-TRADE-22, 23, D-ECO-03) | Không đổi |
| Menu và nguyên liệu | Một menu | Một menu chung, ai cũng sửa được. Mở phiên cần cả nhóm Ready | Như 2 người |
| Cầm hàng | 1 món | Mỗi người 1 món | Như 2 người |
| Khu bảo trì | Tự xoay vòng | Mỗi thiết bị một người mỗi lúc | Như 2 người |
| Tạm dừng | Được | Không. Một người mở menu thì phiên vẫn chạy | Không |
| Tally, RP, kho | Của mình | Chung | Chung |
| Sửa khoang, Shop, Xưởng | Tự làm | Ai cũng làm được, host trừ một lần (LOCKED D-EXP-64) | Như 2 người |

Hai người cùng lúc:

| Tình huống | Xử lý |
|---|---|
| Cùng lấy một thành phẩm | Host nhận người tới trước, người kia tay trống |
| Cùng giao cho một tàu | Món tới trước được nhận, món sau ở lại tay |
| Cùng sửa một khoang, cùng mua món cuối | Giao dịch tới host trước thắng, kho và ví chỉ trừ một lần |
| Một người nhận dịch vụ, người kia bấm Từ chối | Lệnh tới host trước có hiệu lực, lệnh sau bị bỏ |
| Người đang cầm hàng mất kết nối | Hết thời gian giữ chỗ thì hàng về quầy, quầy đầy thì về phần tồn (PROPOSED EC-07 của R05). Số tàu của phiên không đổi |
| Người vào giữa phiên | Tay trống, làm việc được ngay, số tàu không đổi (PROPOSED I-CFG-13) |
| Host thoát | Phiên hủy. Pha Tối tính là đã dùng, nguyên liệu đã nạp bị mất, như khi thoát lúc chơi một mình (LOCKED P-GDM-14) |
| Một người treo máy khi cả nhóm cần Ready | Host mời người đó ra khỏi phiên, người đó vào lại được | LOCKED D-GDD-06 |

Cách chia việc dự kiến: một người ở nửa máy lo quầy, nhiệt, chất thải, một người ở nửa dock lo giao và dịch vụ. Cao điểm thì cả hai cùng giao.

## 3. Tham số

Số chương 1 lấy từ [bộ số chương 1](../../config/chuong-1/README.md). Cột Khóa là tên bảng và trường trong Master Config. Ô "trống" nghĩa là chưa có giá trị, không phải 0. Tham số của bảy hoạt động nằm ngay ở B9.

| Khóa | Giá trị | Nhãn | Tăng thì | Giảm thì |
|---|---|---|---|---|
| `TradeSession.SessionDuration` | 300 giây | REFERENCE | Phiên dài, dễ mỏi | Ít đơn kịp giao |
| `TradeSession.ArrivalWindowEnd` | 225 giây | REFERENCE | Tàu cuối dễ bị đuổi | Tàu dồn hơn |
| `TradeSession.LateOrderAcceptanceCutoff` | 270 giây | PROPOSED | Cuối phiên rảnh | Nhiều đơn không thể kịp |
| `DemandProfile.BasePotentialCustomers` | 25 tàu | REFERENCE | Bận hơn | Rảnh hơn |
| `DemandProfile.DemandVariation` | 0.15 | REFERENCE | Khó đoán, dễ nạp thừa | Dễ đoán |
| `DemandProfile.DemandMinimum` | 18 tàu | PROPOSED | Tụt hạng dễ gỡ | Tụt hạng khó gỡ |
| `DemandProfile.OuterQueueCapacity` | 3 tàu | PROPOSED | Ít tàu bỏ đi | Cao điểm mất khách |
| `DemandProfile.OutsideQueueTimeout` | 30 giây | PROPOSED | Ít tàu bỏ đi | Cao điểm mất khách |
| `TradeCoopProfile.CustomerDemandMultiplier` | 1.36 cho 2 người | REFERENCE | Hai người bận hơn | Có người đứng chơi |
| `TradeCoopProfile.FabricatorSpeedMultiplier` | 1 | LOCKED | Không đổi | Không đổi |
| `TradeCoopProfile.ProductPriceMultiplier` | 1 | LOCKED | Không đổi | Không đổi |
| `Menu.MaxProductTypes` | 4 loại | REFERENCE | Menu ít thế cân | Phải bỏ bớt hàng |
| `Menu.UnusedMaterialLossRatio` | 1 | LOCKED | Không đổi | Không đổi |
| `Fabricator.ConcurrentJobLimit` | 1 job | LOCKED | Không đổi | Không đổi |
| `Fabricator.OutputCapacity` | 3 chỗ | REFERENCE | Ít nghẽn quầy | Phải giao đều tay |
| `TradeProduct.ProductionDuration` | 7 đến 16 giây tùy món, bảng ở [vat-pham.md](vat-pham.md) mục 2.6 | PROPOSED | Máy là nút thắt | Người là nút thắt |
| `PatienceProfile.BaseOrderPatience` | 45 giây, dao động 15% | PROPOSED | Dễ, tip cao | Nhiều đơn hỏng |
| `PatienceProfile.PostServicePatience` | 25 giây | PROPOSED | Dịch vụ dễ | Ít ai nhận dịch vụ |
| `ServiceProfile.PreDeliveryRequestChance` | 0.15 | PROPOSED | Nhiều dịch vụ lúc chờ | Ít dịch vụ |
| `ServiceProfile.PostDeliveryRequestChance` | 0.25 | PROPOSED | Dock bị giữ lâu | Ít dịch vụ |
| `ServiceProfile.MaxPreDeliveryServices` | 1 | PROTOTYPE | Dồn việc trước giao | Không có dịch vụ trước giao |
| `ServiceProfile.MaxPostDeliveryServices` | 1 | PROTOTYPE | Dock bị giữ lâu | Không có dịch vụ sau giao |
| `RewardProfile.MaxTipPerOrder` | 25% giá sản phẩm, nhân phần kiên nhẫn còn lại lúc giao, làm tròn | PROPOSED | Tốc độ đáng tiền | Tốc độ ít nghĩa |
| `RewardProfile.ServiceBaseReward` | 20 Tally | PROPOSED | Dịch vụ lấn bán hàng | Không ai làm dịch vụ |
| `Reputation.OrderSuccessRP` | 2 | REFERENCE | Lên hạng nhanh | Lên hạng chậm |
| `Reputation.FastDeliveryBonusRP` | 1 | REFERENCE | Thưởng người nhanh | Giao lúc nào cũng như nhau |
| `Reputation.ServiceSuccessRP` | 1 | REFERENCE | Dịch vụ đáng làm | Dịch vụ chỉ vì tiền |
| `Reputation.OrderFailureRP` | -4 | REFERENCE | Phạt nhẹ hơn | Phạt nặng hơn |
| `Reputation.ServiceFailureRP` | -2 | PROPOSED | Phạt nhẹ hơn | Phạt nặng hơn, người chơi ngại nhận |
| `Reputation.MinRP` | 0 | PROTOTYPE | Không áp dụng | Không áp dụng |
| `PortLayout.FabricatorCount` | 1 máy | LOCKED | Không đổi | Không đổi |
| `StationMovement.MoveSpeed` | 2,3 u mỗi giây trong trạm, 4,75 ở Cảng giờ giao thương | PROPOSED | Cảng nhỏ lại | Đường đi thành gánh nặng |
| `StationMovement.TeammateCollision` | false | LOCKED | Không đổi | Không đổi |
| `ShopEntry.DailyStockLimit` | 8, 8, 4, 4, 2, 2 tùy món, bảng ở [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md) mục 3.2 | PROPOSED | Shop thay Expedition | Vật tư khan |
| `Repair.AnimationDuration` | trống | TBD-21 | Đợi lâu | Sửa khoang thiếu cảm giác |

Số dock của MVP là 3 (LOCKED D-TRADE-22). Bảng `PortLayout.DockCount` trong Master Config còn ghi REFERENCE, dev theo sổ quyết định.

## 4. Trường hợp biên

| Ca | Phán quyết | Nhãn |
|---|---|---|
| Menu trống | Nút mở khóa. Bỏ pha Tối hoặc đi Night Expedition vẫn được | PROPOSED |
| Nguyên liệu đủ cho từng món nhưng thiếu khi cộng chung | Không mở được, chỉ rõ thiếu gì (G11) | PROPOSED EC-02 |
| Đồng đội dùng kho để chế trong lúc menu đang soạn | Số suất tính lại theo kho hiện có, món vượt kho đỏ lên | PROPOSED |
| Hết suất giữa phiên | Tàu mới không gọi được gì nữa. Phiên đóng sớm khi tàu cuối rời (G62) | PROPOSED |
| Tàu bỏ đi khi món của nó đang chế | Chế nốt, món ra quầy, chờ tàu khác (G27) | LOCKED D-TRADE-06 |
| Quầy đầy hàng không ai gọi | Máy đứng. Bỏ bớt vào ô cất (B6) | LOCKED P-GDM-08, số ô TBD-27 |
| Khay chất thải đầy và quầy cũng đầy | Máy hiện cả hai lý do, dọn đủ cả hai mới chạy | PROPOSED |
| Quá nhiệt giữa job | Tạm dừng, giữ tiến độ, không mất nguyên liệu | PROTOTYPE |
| Hủy đơn đúng lúc job xong | Thành phẩm giữ, không nhân đôi | LOCKED D-TRADE-06 |
| Bấm giao đúng lúc hết kiên nhẫn | Host quyết theo thứ tự nhận lệnh. Đơn chỉ có một kết quả | PROPOSED |
| Đang làm dịch vụ trước giao thì đồng đội giao hàng | Đơn quyết toán ngay. Dịch vụ đã nhận chuyển sang đồng hồ sau giao và chiếm luôn lượt dịch vụ sau giao | PROPOSED, TBD-26 |
| Hết kiên nhẫn khi dịch vụ trước giao đã nhận mà chưa xong | Chỉ tính một lần thất bại là đơn chính, không trừ thêm RP cho dịch vụ | PROPOSED, TBD-26 |
| Dịch vụ trước giao đã xong, sau đó đơn thất bại | Tiền và RP dịch vụ giữ nguyên | PROPOSED |
| Hết giờ khi đang làm dịch vụ sau giao | Tàu rời. Tính như không nhận, không trừ RP | PROPOSED, TBD-26 |
| Cả 3 dock cần reset | Không có tàu mới vào tới khi reset ít nhất một dock | PROTOTYPE |
| Đơn hướng dẫn hỏng vì hết giờ | Tikko đặt lại ở phiên sau, tới khi giao được. Mốc C1.8 chưa xong nên những thứ ở bảng G49 chưa mở (G51) | LOCKED D-C1-02 cho điều kiện mở, cách lặp PROPOSED I-C1-06 |
| Tàu TA11 tới mà đơn của nó hỏng | Không cộng vào số đơn đếm cho truyện. Tàu quay lại phiên sau (G74) | REFERENCE |
| RP đang 0 mà phiên có nhiều đơn hỏng | RP đứng ở 0, số tàu không xuống dưới mức tối thiểu | PROPOSED I-CFG-18 |
| Tụt hạng sau khi đã mở quyền | Quyền giữ nguyên, chỉ số tàu và cơ hội gặp khách đổi | LOCKED D-TRADE-32 |
| Kho hết sạch, ví 0 Tally | Ra chuyến lấy đồ. Sửa khoang và xuất phát không tốn Tally nên không kẹt | LOCKED D-ST-06 |
| Van đã mở bán nhưng chưa đủ tiền | Van luôn còn hàng, không hết hạn | LOCKED D-ST-07 |
| Đã bán tạm tối đó rồi mới sửa xong cảng | Phiên đủ ba dock mở vào tối hôm sau | LOCKED D-ST-07 |
| Cứu Linh, sửa KH06 và KH07 xong mà đơn hướng dẫn chưa giao (bỏ qua mọi tối, hoặc bản lưu cũ) | Phiên kế tiếp vẫn là phiên hướng dẫn, một dock dùng, Tikko có Linh dịch. Giao xong thì tối sau vào giai đoạn 1 | PROPOSED GD-166 |
| Sửa xong cảng mà chưa sửa liên lạc, hoặc ngược lại | Vẫn chạy tạm (G79). Khoang đã sửa vẫn dùng được chức năng riêng, ví dụ Shop | PROPOSED GD-166 |
| Tối bán tạm mà kho không đủ 4 Mảnh vỏ | Nút mở khóa, ghi còn thiếu bao nhiêu. Bỏ qua tối đó, không mất gì | PROPOSED GD-166 |
| Đơn bán tạm hết kiên nhẫn | Tàu rời, suất trả lại, tàu sau gọi được suất đó. Không trừ RP (G84) | PROPOSED GD-166 |
| Dùng tối bán tạm để kiếm đủ tiền van mà không sửa cảng | Van chỉ bán ở Shop nên vẫn phải sửa KH06. 2.000 Tally cần khoảng 16 tối bán tạm, chậm hơn hẳn sửa cảng | PROPOSED GD-166, theo dõi |
| Rớt mạng ngay lúc xác nhận sửa khoang | Hoặc trừ đủ và khoang Hoạt động, hoặc không có gì xảy ra | PROPOSED I-CFG-10 |
| Cả nhóm thất bại chuyến khi đang kéo buồng | Buồng về chỗ cũ, cứu lại được | LOCKED |
| Thoát game giữa phiên khi chơi một mình | Pha Tối tính là đã dùng, nguyên liệu đã nạp bị mất | LOCKED P-GDM-14 |

## 5. Ràng buộc

Các phép tính dưới là nhân chia tay từ số REFERENCE và PROTOTYPE, để biết chỗ nào cần sim trước. Không phải kết quả đo.

| Ràng buộc | Phép tính | Hệ quả |
|---|---|---|
| Nhịp tàu | 225 / 25 = 9 giây một tàu. 225 / 34 = 6,6 giây một tàu | Hai người có nhịp dày hơn khoảng 36% |
| Khoảng dao động | 25 cộng trừ 15% là 21 đến 29 tàu. 34 cộng trừ 15% là 29 đến 39 tàu | Người chơi không biết trước nên luôn phải đoán số suất nạp |
| Máy với 2 người | 34 món x 8 giây = 272 giây, tức 91% phiên | Menu toàn món chậm thì máy là nút thắt, chưa kể dừng vì nhiệt và chất thải |
| Máy với 1 người | 25 món x 5,5 giây = 137,5 giây, tức 46% phiên | Thấp hơn mục tiêu thử 65 đến 90% của R05. Muốn đạt 65% cần trung bình 7,8 giây một món |
| Đơn xấu nhất | Job không còn ai gọi 8 giây + 2 đơn trước 16 giây + món của mình 8 giây = 32 giây mới có hàng | Kiên nhẫn 30 giây (mốc cũ của TA02) có thể ra đơn không thể thắng. Trái tiêu chí công bằng ở mục 8 |
| Nhiệt | 100 / 3 = 33 giây chạy liên tục thì quá nhiệt | Khoảng 6 món 5,5 giây nối nhau |
| Chất thải | 100 / 10 = 10 món một khay | 25 món cần nén ít nhất 2 lần |
| Reset dock | 25 x 0,25 = khoảng 6 lần mỗi phiên | Khoảng 9 giây giữ phím, chưa kể đường đi |
| RP hòa vốn | 2 điểm mỗi đơn xong, mất 4 mỗi đơn hỏng | Phải xong hơn hai phần ba số đơn thì RP mới dương, chưa kể giao nhanh và dịch vụ |
| Đường tới hạng 2 | 70 RP / 30 RP mỗi phiên như ví dụ B19 = 2,3 phiên | Thứ gì đặt sau hạng 2 có thể không kịp thấy trong chương 1 |
| Đơn đếm cho TA11 | Mỗi tàu một đơn mỗi phiên, tàu truyện có mặt một lần mỗi phiên | Ngưỡng N đơn nghĩa là ít nhất N phiên. Ngưỡng trên 1 thành sàn số phiên, chạm D-ECO-02 |

Chiến lược cần canh:

| Cách chơi | Đánh giá | Vì sao |
|---|---|---|
| Menu chỉ một loại đắt nhất | Hợp lệ (R05 EC-08) | Bị giới hạn bằng nguồn nguyên liệu và thời gian chế |
| Nạp rất ít để không bao giờ mất nguyên liệu | An toàn, ít tiền | Đánh đổi đúng ý đồ, phiên kết sớm |
| Cố để đơn hỏng cuối phiên lấy thành phẩm về kho | Theo dõi | Đơn hỏng trừ RP nên có giá, nhưng ở 0 RP thì không còn gì để trừ |
| Từ chối mọi dịch vụ | Hợp lệ (D-TRADE-19) | Chỉ mất phần tiền dịch vụ |
| Thoát game để hủy phiên lỗ | Theo dõi | Mất cả tiền phiên đó và thời gian đã chơi |

## 6. Yêu cầu cho engineer

| Hạng mục | Nội dung |
|---|---|
| Config trạm | `StationLayout`, `RoomDefinition`, `ModuleDefinition`, `Repair`, `NPCRescueProfile`, `InteractionPoint`, `ShopCatalog`, `ShopEntry`, `RestockProfile`, `EngineStage` |
| Config cảng | `TradeSession`, `Menu`, `DemandProfile`, `TradeCoopProfile`, `Merchant`, `Ship`, `PatienceProfile`, `Fabricator`, `TradeProduct`, `ServiceProfile`, `Reputation`, `PortRank`, `PortLayout`, `ActivityUnlock` và 7 bảng hoạt động ở B9 |
| Giao dịch một lần | Sửa khoang, mua, chế, nạp nguyên liệu, giao hàng, nhận tiền dịch vụ, kết toán: host kiểm và ghi đúng một lần, gửi lại lệnh không nhân đôi |
| Bất biến để kiểm | Công thức ở B3 đúng sau mọi sự kiện, cho từng loại và phẩm cấp. Vi phạm thì ghi log và dừng bản test |
| Tính lại nhu cầu | G25 chạy lại sau các sự kiện: đặt đơn, giao, hủy, job xong, hàng vào ô cất, hàng ra từ phần tồn |
| Ngẫu nhiên | Số tàu, giờ đến, loại gọi, dịch vụ, khóa cập kẹt dùng seed của phiên để tái hiện được |
| Co-op | Host giữ menu, đơn, kiên nhẫn, máy, nhiệt, chất thải, dock, RP. Số người và Current Rank chụp lúc mở phiên |
| Hệ task chung | Mọi việc ở cảng là một task có vị trí, người đang làm, trạng thái. Thuyền viên thuê sau này dùng lại |
| Lưu | Trạng thái khoang, giai đoạn động cơ, thành phẩm tồn, RP, Highest Rank, hoạt động đã mở, stock Shop của ngày, số đơn đã giao cho từng thương nhân có tên (truyện đọc số này). Không lưu giữa phiên |
| Validation | V-026 đến V-037 ở `config/ValidationRules.csv` |
| Sự kiện cần đo | Mở phiên, nạp nguyên liệu, tàu tới, đặt đơn, job bắt đầu và xong, máy dừng kèm lý do, giao, giao sai, đơn hỏng, dịch vụ theo từng trạng thái, làm mát, nén, reset, đóng phiên, đổi hạng, sửa khoang, mua hàng. Tên event do gd-tech đặt |
| Hệ số số tàu | `DemandProfile` cho phép ghi đè theo co-op, `TradeCoopProfile` cũng có hệ số. Chỉ dùng một chỗ, đề xuất `TradeCoopProfile`, để không nhân hai lần |

### Đề sim cho gd-tech

| Câu hỏi | Cách chạy | Cần in ra |
|---|---|---|
| Có đơn nào không thể thắng không | Người chơi lý tưởng, không trễ | Tỉ lệ đơn mà thời gian sớm nhất có hàng vượt kiên nhẫn |
| Dải thời gian chế nào cho 1 và 2 người cùng ổn | Quét 5 đến 25 giây | Phần trăm máy chạy, đơn xong, thời gian rảnh mỗi người |
| Kiên nhẫn tối thiểu | Quét 30 đến 90 giây | Đơn xong, số đơn hỏng theo nguyên nhân |
| Quầy 3 chỗ có nghẽn vì hàng không ai gọi không | Có và không có ô cất | Số giây máy đứng vì quầy |
| Waste và Cooling cộng dồn | Bật từng cái rồi bật cả hai | Số giây máy đứng theo từng lý do |
| Nạp bao nhiêu thì hợp lý | Quét số suất từ 15 đến 40 | Tiền, phần nguyên liệu mất |
| RP có xoáy xuống không | 10 phiên liên tiếp, người chơi yếu | RP và số tàu từng phiên |

Mỗi cấu hình chạy cùng bộ seed cho 1 và 2 người, với ít nhất ba kiểu người chơi: cẩn thận, trung bình, tham.

## 7. Art, UI, tutorial, audio

Màn hình, wireframe và chuỗi hướng dẫn ở [ux-ui.md](ux-ui.md). Phần này ghi thông tin luật cần được nhìn hoặc nghe thấy.

| Đối tượng | Cần gì | Ghi chú cho Art |
|---|---|---|
| Mỗi khoang | 2 trạng thái: hỏng, hoạt động | Hỏng tối, lạnh, mảnh vỡ nhưng vẫn chừa lối đi. Hoạt động sáng ấm |
| Động cơ chính | 5 phần sáng dần | Nhìn từ trung tâm thấy phần nào đã sáng |
| Cửa sổ trạm | Nền bãi vỡ phía ngoài | Chỉ trang trí, không có tương tác theo lớp sâu |
| Tàu | 1 thân cho mỗi tàu, biến thể vào, đậu, rời. TA02 cần vài biến thể màu | Dáng phân biệt được khi thu nhỏ ở hàng chờ |
| Sản phẩm | Mỗi họ một model hộp. Phẩm cấp đổi viền màu, số sao, nhãn | LOCKED D-C1-13, 14. Dấu phẩm cấp đọc được không cần màu |
| Fabricator | Trạng thái: chờ đơn, đang chế, thiếu chỗ quầy, khay đầy, nóng, quá nhiệt | Thân máy đổi màu theo nhiệt, có hình riêng cho từng lý do dừng |
| Khu bảo trì | Máy nén, van làm mát | Hai dáng khác hẳn nhau để không nhầm việc |
| Dock | Kẹp cập mở, đóng, kẹt | Kẹt có đèn đỏ và hình khóa |
| Điểm hư của tàu | 2 đến 4 điểm đánh dấu | Đọc được trên mọi thân tàu |

| Âm thanh | Khi nào |
|---|---|
| Còi tàu theo từng thương nhân | Tàu vào dock |
| Chuông máy | Thành phẩm ra quầy |
| Rít hơi tăng dần | Nhiệt vượt mức cảnh báo |
| Tiếng máy tắt nặng | Máy dừng vì bất kỳ lý do nào |
| Nhịp gấp theo dock | Kiên nhẫn vào mức nguy cấp |
| Tiếng xu và câu ngắn | Giao thành công |
| Hồi còi dài | Hết giờ |

Phân ưu tiên thông tin trên HUD cảng (REFERENCE R05 mục 11): kiên nhẫn và sản phẩm đang gọi nằm trên tàu, trạng thái máy nằm trên máy, trạng thái dịch vụ nằm tại dock. Góc màn hình chỉ có đồng hồ phiên, Tally của phiên và số suất còn lại.

## 7b. Cảm giác

| Khoảnh khắc | Người chơi cảm thấy | Phản hồi cần có |
|---|---|---|
| Khoang sáng lại | Nhà hồi sinh nhờ mình | Đèn bật từng dãy, tiếng máy lên, người phụ trách nói một câu |
| Bấm mở phiên | Đã đặt cược | Nguyên liệu trôi vào máy, cổng cảng mở |
| Thành phẩm ra đúng lúc tàu sắp bỏ đi | Vừa kịp | Chuông máy trùng nhịp gấp của dock, giao xong thì nhịp gấp tắt ngay |
| Giao | Gọn, đáp ngay | Hàng bay khỏi tay, số Tally nảy, tip bay riêng |
| Giao sai | Nhận ra nhầm, không bị mắng | Tàu lắc nhẹ, bong bóng nháy lại món đúng |
| Hạ nhiệt | Nhẹ người | Hơi xả mạnh, máy từ đỏ về màu thường |
| Vá điểm cuối | Trọn vẹn | Mối vá sáng quanh thân, tàu chớp đèn |
| Tàu bỏ đi | Tiếc và biết vì sao | Bong bóng vỡ, còi ngắn, không rung màn hình |
| Hết giờ | Thở ra | Còi dài, tàu rời cùng lúc, đèn cảng dịu xuống |

Độ trễ từ lúc bấm tới phản hồi đầu tiên: gd-ux giữ con số chung. Trên máy client của co-op, thao tác lấy và giao phản hồi ngay ở máy mình, host sửa lại nếu lệch.

## 8. Đo và nghiệm thu

Mục tiêu dưới là REFERENCE của R05 để playtest, không phải cổng cứng. Chưa có kết quả nào.

| Đo gì | Mục tiêu thử | Đo bằng |
|---|---|---|
| Thời lượng phiên thực tế | 180 đến 300 giây | Event đóng phiên |
| Đơn xong trên đơn đã nhận | 85 đến 100% | Event giao và đơn hỏng |
| Thời gian rảnh của mỗi người | Dưới 20% | Playtest quan sát, event thao tác |
| Phần trăm máy chạy | 65 đến 90% | Event job và máy dừng |
| Nguyên liệu mất trên nguyên liệu nạp | Dưới 15% | Event đóng phiên |
| Dịch vụ xong trên dịch vụ được mời | 50 đến 85% | Event dịch vụ |
| Cơ cấu tiền: hàng, tip, dịch vụ | 65, 15, 20% | Báo cáo phiên |

Nghiệm thu chức năng:

| # | Điều kiện đạt | Kiểm bằng |
|---|---|---|
| 1 | Mỗi khoang chương 1 sửa được bằng vật liệu lấy được ở thời điểm đó | Bảng kiểm ở `vat-pham.md` mục 2.7 |
| 2 | Sửa, mua, nạp, giao trừ hoặc cộng đúng một lần khi hai người bấm cùng lúc | Test co-op |
| 3 | Bất biến ở B3 không vỡ trong 1.000 phiên giả lập | Sim gd-tech |
| 4 | Số bán mỗi loại không vượt số lượng trong menu | Sim và test |
| 5 | Giao chéo hai tàu cùng loại thì máy không chế trùng, không bỏ sót | Test theo ví dụ B6 |
| 6 | Hủy đơn khi đang chế thì thành phẩm được giữ | Test |
| 7 | Từ chối dịch vụ không đổi Tally và RP | Test |
| 8 | Hết giờ: thành phẩm về kho, nguyên liệu dư về 0, không nhân đôi khi rớt mạng | Test |
| 9 | Tụt hạng không làm mất quyền đã mở | Test |
| 10 | Hoạt động chưa mở thì không gây ảnh hưởng gì | Test từng giai đoạn |
| 11 | Hỏng đơn hướng dẫn bao nhiêu lần cũng làm lại được, kể cả khi kho trống | Test |
| 12 | Không có đơn nào mà thao tác hoàn hảo vẫn thua | Sim, câu hỏi đầu tiên ở đề sim |
| 13 | Người chơi lần đầu nói được vì sao một đơn hỏng | Playtest, hỏi sau phiên |
| 14 | Hai người chơi đều có việc trong cao điểm, không ai chỉ đứng nhìn | Playtest co-op |
| 15 | Bảy hoạt động nhìn khác nhau và thao tác khác nhau | Playtest, chú ý Waste với Cooling |
| 16 | Sửa xong khoang hãm xoay thì tối đó mở được phiên hướng dẫn, từ bảng chuẩn bị tới đóng báo cáo dưới 4 phút | Test, playtest người mới |
| 17 | Cảng chạy tạm: chỉ dock 3 nhận tàu, bán hết suất thì đóng, RP không đổi. Sửa xong KH06 và KH07 thì tối kế tiếp đủ ba dock và bật giai đoạn 1 | Test theo bảng B12b |

## 9. Lệch tham chiếu

Tham chiếu: Dave the Diver (quán sushi ban đêm). Chỉ lấy cấu trúc.

| Điểm | Dave the Diver | The Novent | Lý do |
|---|---|---|---|
| Nấu ăn | Đầu bếp nấu theo món đã đặt | Fabricator chế tự động, một món mỗi lúc | Người chơi lo giao và giữ máy, không lo nấu |
| Chuẩn bị | Chọn thực đơn và số phần | Chọn loại và số lượng, nạp nguyên liệu thật | Giữ cảm giác cân nhắc, phần dư mất hết |
| Phục vụ | Bưng món, rót trà, dọn bàn | Giao hàng, bảo trì máy, dịch vụ cho tàu | Hợp bối cảnh cảng không gian |
| Nhân viên | Thuê sớm | Sau MVP | D-TRADE-35 |
| Co-op | Không có | 1 đến 4 người, việc chia được cho hai tay | Trụ của game |
| Hạng quán | Theo đánh giá, chỉ tăng | Current Rank lên xuống, Highest Rank giữ quyền | D-TRADE-32 |

## 10. Câu hỏi mở

| # | Câu hỏi | Phương án (đề xuất đứng đầu) | Ai quyết |
|---|---|---|---|
| 1 | "Loại" trong chọn đều (D-TRADE-13) là họ hay phẩm cấp, và giới hạn 4 loại đếm theo gì | A: đếm theo họ, chọn họ rồi chọn phẩm cấp (I-C1-04). B: mỗi phẩm cấp là một loại, đúng chữ `Menu.SelectionMode` nhưng một loài chiếm hết menu | Lead chọn A, D-GDD-03 |
| 2 | Kiên nhẫn 45 giây và món chế 20 giây có thể ra đơn không thể thắng khi hai món dài đứng liền nhau | A: đặt kiên nhẫn thấp nhất theo ca xấu nhất cộng thời gian đi, sau sim. B: rút dải thời gian chế | gd-quan với gd-tech (TBD-23) |
| 3 | Mục tiêu máy chạy 65 đến 90% khó đạt khi chơi một mình | A: tách mục tiêu cho 1 và 2 người. B: tăng thời gian chế trung bình, khi đó 2 người dễ nghẽn máy | gd-quan (TBD-24) |
| 4 | Quầy đầy hàng không ai gọi thì máy đứng tới hết phiên | A: ô cất cạnh quầy. B: máy tự đưa hàng thừa về phần tồn. C: tăng số chỗ | GDM chọn A, P-GDM-08 |
| 5 | Chương 1 cần khoảng 2 đến 3 phiên thường, chưa đủ để gặp cả bảy hoạt động | A: chấp nhận, Hull Repair và Diagnostics gặp ở cuối chương 1 hoặc chương 2. B: gộp giai đoạn 2 và 3. C: mở ngay trong phiên khi đủ điều kiện. Bản MVP một chương phải cho thấy đủ bảy hoạt động thì nghiêng về B | Lead chọn B, D-GDD-04 |
| 6 | Dịch vụ: bỏ mặc, đang làm dở lúc giao hàng, lúc hết giờ thì tính thế nào | Theo bảng mục 4, chỉ phạt khi đã nhận rồi để hết đồng hồ sau giao | GDM chọn theo bảng, P-GDM-09 |
| 7 | Tàu đặt đơn sát giờ đóng thì đơn gần như chắc hỏng mà vẫn trừ RP | A: có mốc ngừng nhận đơn. B: đơn mở lúc hết giờ không trừ RP | GDM chọn A, P-GDM-10 |
| 8 | Cả nhóm phải Ready (D-ST-06, D-EXP-65) mà một người treo máy thì kẹt | A: host mời ra khỏi phiên. B: tự Ready sau một thời gian, nhưng trái chữ "mọi người Ready" | Lead chọn A, D-GDD-06 |
| 9 | Pha Sáng có bỏ qua được không. Bản khung cũ ghi có, R02-DAY và `DayPhase.SkipAllowed` chỉ ghi chiều và tối | A: theo khung, sửa registry. B: theo registry, sửa khung | GDM chọn B, P-GDM-11 |
| 10 | TA02 có mặt từ khi nào. Bản cũ đặt sau Hạng 2, chương 1 có thể kết trước mốc đó | A: có từ phiên thường đầu tiên. B: giữ Hạng 2 | GDM chọn A, P-GDM-12 |
| 11 | Số đơn đếm cho TA11 ở C4.7 và C5.2 (truyện để TBD) | Giữ 1 đơn cho mỗi mốc. Mỗi phiên TA11 chỉ đặt một đơn nên ngưỡng cao hơn thành sàn số phiên, chạm D-ECO-02 | GDM với gd-story |
| 12 | CGO-421 Hàng tin mật còn cần không khi truyện đếm đơn thường và gói tin STY-701 giấu trong hàng | A: gỡ CGO-421, menu không có hàng riêng cho một tàu. B: giữ, nhưng tàu khác cũng có thể gọi nó, tin mật đi nhầm chỗ | GDM với gd-items |
| 13 | CGO-131 làm ở khoang liên lạc, không qua Fabricator, trong khi D-TRADE-01 cho Fabricator làm hàng bán | A: bán như thành phẩm tồn sẵn, cần Lead xác nhận là ngoại lệ. B: chuyển sang công thức Fabricator | gd-items, Sau MVP |
| 14 | Rò khí và chập điện ở chương 3 trùng kiểu thao tác với các hoạt động cảng | A: đổi hai sự cố thành biến cố làm khó hoạt động sẵn có. B: bỏ, chỉ giữ Driftlife sổng. C: giữ | Lead, khi làm chương 3 |
| 15 | Con nuôi được bao nhiêu sao | A: cố định 1 sao để bắt ngoài vẫn đáng hơn. B: theo sao của bố mẹ | gd-economy, Sau MVP |
| 16 | Phiên hướng dẫn cấp nguyên liệu thế nào khi kho trống | A: Tikko mang sẵn đủ nguyên liệu cho đúng 1 suất. B: thành phẩm có sẵn trên quầy, khi đó mất bước nhìn máy chế | GDM chọn A, P-GDM-13 |

## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-11-20 | Bản đủ đầu tiên | GD-027 đợt 1 | gd-quan |
| 2026-11-20 | Khớp danh mục gd-items, gd-combat, gd-story: ID kiện CGO, cỡ kiện, thời gian đóng kiện 5 giây, chế 10 giây, hàng đợi chế 2 mẻ, Driftlife sổng ăn hàng và tóm bằng tay, TA04 và TA05 sang chương 2, sự cố bắt đầu sau lần đầu TA08 | Tin của ba vai | gd-quan |
| 2026-11-20 | Khớp bản đủ gd-items: ID kiện HC06 tới HC09, thêm HC10 Kiện đồ Trái Đất, ENG-105 chế không mua, số đơn vị mỗi kiện theo Khối, thức ăn FED, hai người giữ kiện Lớn | Tin gd-items | gd-quan |
| 2026-11-20 | Khớp bản đủ gd-story và khung mới: mốc mở từng tàu, tên TA02 và TA09, ba lần cập bến của TA08, Amara và Yusuf tới theo giờ giao thương, tàu có điều kiện truyện lặp lại tới khi xong, kết mở không tới Solace | Tin gd-story, khung đổi Solace là mồi | gd-quan |
| 2026-11-20 | Đợt 1b: C8 mới (số tàu không theo số người), luật đóng kiện trước 53 tới 58 (C9), hàng Driftlife sống CGO-121 ở chương 1 (log 49), Hoa tiêu mở Vùng trung tâm (log 44) | Khung sửa lần 2 | gd-quan |
| 2026-11-20 | Bảng chốt tốc độ mang kiện, kiện Lớn giữ chung theo luật cộng 15 điểm của gd-character thay cho 90% cố định | Lệch gd-items báo giữa vat-pham và nguoi-choi | gd-quan |
| 2026-11-20 | Chốt số theo sim giờ giao thương GD-030: chương 1 4 tàu, kiện gốc 2 đến 3, giãn cách 55 giây chia số bến, tàu cuối không vượt giờ giao thương, ô 2 giây, ngưỡng hạng mới | Sim cho thấy giờ giao thương chương 1 quá dễ, chương 4 tàu cuối đến muộn | gd-quan |
| 2026-11-20 | Thêm luật 59 tới 61: xác nhận sang ngày ở buồng ngủ đông, hết giờ ở cửa khí khi co-op | Câu hỏi mở 2 của gd-ux | gd-quan |
| 2026-11-20 | Theo gd-economy GD-028: ngưỡng Hạng cảng mới, điểm cảng nhân quy mô đơn, ENG mở ở hạng 3, 5, 7, 8, xưởng cấp 2 sang chương 2. Quy mô đơn còn mở, hai phương án | Sim kinh tế | gd-quan |
| 2026-11-20 | Chốt quy mô đơn phương án B với gd-economy: giá trị một kiện bằng khoảng một phần mười giá trị đơn một giờ giao thương | gd-economy đồng ý | gd-quan |
| 2026-11-20 | Sim vòng 2: chương 1 đạt. Bỏ chia giãn cách theo số bến, giãn cách theo chương 55, 55, 45, 40. Kiện gốc chương 2 tới 5 là 1 đến 2. Số ngày tới Hạng chuyển cho sim kinh tế | Chương 3, 4 đơn đủ thấp vì tàu dồn | gd-quan |
| 2026-11-20 | Sim vòng 3: chương 2, 3 đạt. Chương 4 nới giãn cách lên 45 giây, thêm tiện ích kệ kiện phụ cạnh bến 2 và bến 3 | Chương 4 một người đơn đủ 61% | gd-quan |
| 2026-11-20 | Chương 1: giãn cách 45 giây, hệ số kiện co-op 0,6, đơn chương 1 chỉ kiện thô và lồng sống, tối đa 1 kiện tinh | Sim GD-030 chạy thử đạt cả 10 kiện một người và rảnh dưới 30% | gd-quan |
| 2026-11-20 | Sim vòng 4: chương 4 đạt khi có kệ kiện phụ và đóng sẵn một nửa. Mục tiêu chương 4, 5 đo ở cấu hình đó, trần rảnh 40% | Một người không chuẩn bị chỉ 62%, nới giãn cách không đủ | gd-quan |
| 2026-11-20 | Hệ số kiện co-op tách theo chương: 0,6 ở chương 1, 2 và 0,4 ở chương 3 tới 5 | Sim GD-030 bản chính thức: 0,6 làm nhóm ở chương 3, 4 tụt dưới 70% đơn đủ | gd-quan |
| 2026-11-20 | Trần rảnh 30% ở chương 1 tới 3. Chương 3 giữ hệ số 0,4 (0,5 cho cùng số kiện vì làm tròn) | Sim GD-030: chương 3 với 0,4 thì rảnh 32% ở 3 người, với 0,6 thì đơn đủ 68% ở 2 người. Cả hai lệch 2 điểm, dừng dò, chờ playtest | gd-quan |
| 2026-11-20 | Chương 3 giãn cách 42 giây, hệ số 0,4 | Sim GD-030: đạt cả đơn đủ và rảnh ở mọi N | gd-quan |
| 2026-11-20 | QA vòng 1 GD-031: luật mở giao thương và sinh lịch 64 tới 70, giờ giao thương đầu cố định, cấu hình lịch theo số bến, dòng đơn theo ID, giá và thưởng, điểm cảng làm tròn tích, nhóm HC11 tới HC13, HC06 vào lồng 8 giây, chỗ ngủ người vào sau, cửa khí K22, ngủ 30 giây K23, khoang người vớt sửa sau khi tỉnh, sổng không mất hàng, rò khí đi chậm, Hạng 7, số mục 8 theo sim, chuyển luật 53 tới 63 xuống sau nuôi | Biên bản `qa/GD-031-tram-va-cang.md` | gd-quan |
| 2026-11-20 | CGO-106 lên MVP chương 1, TA01 từ Hạng 3 hỏi thêm HC11 (chỉ CGO-106) | gd-items đưa đặc sản Vành đai ngoài vào MVP | gd-quan |
| 2026-11-20 | QA vòng 2 GD-031: số kiện tính theo N online, chốt lúc Mở giao thương (R1). TA01 có tối đa 1 dòng kiện tinh từ khi xưởng Hoạt động (R2). Nghỉ giao thương cũng khóa cửa khí, làm tròn giờ giao thương đầu, K24, trả mục tiêu đơn đủ 70 tới 90% và giờ giao thương 180 giây về như khung | Biên bản vòng 2 | gd-quan |
| 2026-11-20 | Lồng con nuôi giá 0,5 lần, tối đa 1 lồng mỗi loài mỗi ngày. Động cơ giai đoạn 1 nhận mẫu boss BS-1 | Khớp `vat-pham.md` luật M5 và bảng REPAIR | gd-quan |
| 2026-11-20 | Dòng kiện cần chế và dòng lồng sống có kiện gốc 1. TA03, TA04, TA06 còn 2 dòng, TA09 còn 2 đến 3 dòng. Chờ sim | Sim GD-030 sau khi sửa tham số: chương 2 tới 5 đơn đủ 28 tới 65% vì kiện tinh qua xưởng, chương 1 nhóm 4 người nghẽn máy vì 9 lồng | gd-quan |
| 2026-11-20 | Khớp gd-story: TA08 lần 2, lần 3 chờ mốc C3.4, C3.7, lần 2 chỉ hỏi bản sao nhật ký. Quest Thông dịch viên sửa cả KH06 và KH07. Trạng thái Hồi sức. Mốc trong giờ giao thương chỉ có lời bong bóng | Phiếu `qa/GD-031-cot-truyen.md` | gd-quan |
| 2026-11-20 | Bỏ "trả giá cao" theo tàu, tàu đắt đi bằng loại kiện đắt (gd-economy bỏ hệ số tàu). ID nâng cấp khoang KHxx-Cn. Giá trị kiện trỏ về `vat-pham.md` | Tin gd-economy sau QA GD-031 | gd-quan |
| 2026-11-20 | Bỏ lý do cũ dựa trên kiện thô rẻ (gd-items đặt mọi kiện khoảng một phần mười đơn một giờ giao thương, kiện thô chương 1 nay cỡ Vừa) | Tin gd-items | gd-quan |
| 2026-11-20 | TA08 lần 1 vào lịch sau khi bến 2 Hoạt động (bỏ vòng với C3.3). Lưu số đơn đủ của từng thương nhân có tên | gd-story, phiếu QA cốt truyện vòng 2 | gd-quan |
| 2026-11-20 | Cấu hình lịch sau sim gộp: hệ số co-op 0,6 mọi chương, giãn cách chương 1 42 giây, chương 2 và chương 3 45 giây, kiện thô chương 2 1 đến 3. Mục 8 chép số mới | Sim GD-030 sau khi gỡ nút thắt xưởng: chương 2 quá dễ, nhóm chương 3 lệch | gd-quan |
| 2026-11-20 | Chép số bản sim cuối GD-030 vào mục 8 | gd-tech chạy bản cuối 300 lượt giao thương | gd-quan |
| 2026-11-20 | Thêm HC14 cho CGO-411, CGO-511 (TA07, TA09 hỏi). Gỡ dấu chờ gd-tech về kiện trên tay theo `ky-thuat.md` | Validator báo 3 lỗi | gd-quan |
| 2026-11-20 | Đợt 4: chương 1 chỉ một loại kiện tinh CGO-113 theo lựa chọn của gd-items (log 67), K25 thay luật 11, K23 ba điểm tự lưu (log 65), mục tiêu đơn đủ chương 1 70 tới 95% (log 78), mục 8 trỏ bảng sim bản cuối thay số chép tay | Brief `briefs/dot4-gdm-chot-sau-qa.md` | gd-quan |
| 2026-11-20 | TA08 lần 3 cần giai đoạn 3 động cơ đã lắp (K25). TA06 là tàu truyện cho C5.1 từ ngày kế tiếp sau C4.7 | gd-story sau đợt 4 | gd-quan |
| 2026-11-20 | QA vòng cuối F1: mục 3 và mục 5 bỏ số sim chép tay, trỏ bảng 2 của sim. Quy mô đơn sửa thành 1, 1,6, 2,2, 2,8 mọi chương. Luật 12 theo K24 mới, header K10 đến K27 | Phiếu `qa/GD-031-tram-va-cang.md` vòng cuối | gd-quan |
| 2026-11-20 | Đợt 6 phần một: thêm HC15 Kiện tin mật (CGO-421) và TA11 tàu của mạng lưới. Phần Y và Maro chờ tên của gd-story | Log 87, tin gd-items | gd-quan |
| 2026-11-20 | Đợt 6 phần hai theo tên mới của gd-story: Ilsume (TA04) là Sevra Ilvane giả danh, ngừng ghé sau C3.8. Maro là gián điệp của Daskel, còn 2 lần cập bến, ngừng sau C3.8. TA11 là tàu của The Kindling, vào lịch sau C4.6, đơn tin mật cho C4.7 (1 đơn) và C5.2 (2 đơn). TA06 bỏ khỏi điều kiện C5.1 | Log 86 tới 90, `cot-truyen.md` mục Tên mới | gd-quan |
| 2026-11-20 | QA GD-033: dòng HC15 không nhân quy mô đơn (1 gói tin mỗi ngày), luật 35 liệt kê C4.7 và C5.2 thay C3.8 | Phiếu `qa/GD-033-tram-va-cang.md` G3, G4 | gd-quan |
| 2026-11-20 | TA11 luôn 2 dòng, trọng số TA06 lên 3 và TA09 lên 2 từ chương 4 để bù việc chế của TA04 | Sim GD-033: bỏ TA04 làm rảnh chương 4, 5 vượt trần 40% | gd-quan |
| 2026-11-20 | TA11 vào lịch từ ngày kế tiếp sau C3.8, có mặt ngày đầu chương 4 và chương 5 | gd-story đính chính | gd-quan |
| 2026-11-20 | Đợt 9 GD-051: viết lại giờ giao thương theo khung bán sushi của Dave. Luật 18 tới 36 mới (danh mục bán, thùng 0,4 kiện, 3 cửa neo, gọi 1 thùng, quầy cảng, kiên nhẫn, bơm khí, tip). Luật 40 điểm cảng theo tàu phục vụ xong, không nhân N, ngưỡng chờ gd-economy. Luật 43 tới 46 sự cố ở cửa neo và quầy. Luật 53 tới 58 thành chế trước và lập danh mục. Luật 67 tới 73 lượt giao thương đầu 5 tàu để dạy, lịch theo danh mục, đơn đặt trước. Bảng 2.4 theo kiên nhẫn, hàng hay gọi, luật riêng. Bỏ đơn nhiều dòng, đơn đủ, đơn trượt, thưởng đủ đơn, thưởng nhanh, máy đóng kiện, kệ kiện, cỡ kiện và tốc độ mang, quy mô đơn, cấu hình lịch sim GD-030 | Lead chốt (DECISIONS mục "Ca cảng theo khung Dave"), số từ demo bot 2026-11-20 | gd-quan |
| 2026-11-20 | Đợt 9 GD-051 vòng 2: số tàu 25, 50, 70, 70 theo số người và cửa neo 3 và 4 người chờ Lead theo sim GD-054. Bơm khí bật lúc cập 50%. Trần giờ giao thương 300 giây, cửa sổ đến 225 giây. Giờ giao thương đầu 2 tàu theo gd-ux. Thùng đã nhặt không đặt xuống (GDM chốt). Bảng 2.4 thêm cột hệ số tip và món mê khớp ShipTypeData | Tin GDM sau GD-053, GD-054 | gd-quan |
| 2026-11-20 | Đợt 9 GD-051 vòng 3: nhận ngưỡng Hạng 70 tới 910 và độ gọi theo bậc giá của gd-economy GD-055. Tikko đồ Trái Đất hệ số 6. Tàu vội chỉ gọi băng, khoáng (cải thiện GDM duyệt). Luật 58 ghi rõ Hàng chế 1,35 là giá. KH07-C2 chờ Lead | Tin GDM sau GD-055 | gd-quan |
| 2026-11-20 | Đợt 9 GD-051 vòng 4: 3 cửa neo cho mọi số người, KH07-C2 là cửa neo thứ 4 qua nâng cấp. Số tàu 25, 55, 55, 60. Tip tối đa 25%. Chép kết quả sim GD-054 vòng 2 vào mục 6 và mục 8. Bỏ câu hỏi cửa neo ở mục 10 | GDM chốt sau sim GD-054 vòng 2 | gd-quan |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID. Số chuyển từ thân luật xuống đây: tip tối đa trước là 30%, trần giờ giao thương trước là 240 giây | Đánh giá humanizer | GDM |
| 2026-11-23 | Dòng 457 (đề sim, Đồng bộ co-op): bỏ chữ "đặt" trong danh sách yêu cầu gửi host vì luật 26 không cho đặt thùng xuống và `ky-thuat.md` luật 29 chỉ có ba yêu cầu nhặt, giao, bơm khí. Sửa chỗ trỏ từ luật 15 tới 17 (rời phiên, mất kết nối) sang mục 2.2 và luật 29 tới 31. Không đổi luật, số, ID | Brief GDM | gd-quan |
| 2026-11-23 | Luật 71 và bảng tham số mục 3: đơn đặt trước từ chương 2 là 1 đơn mỗi ngày, Hạng cảng 8 lên 2 đơn mỗi ngày, khớp bảng 2.5. Không đổi luật khác | qa/2026-11-23-ra-cheo-A.md mục Cần quyết 4, GDM chốt | gd-economy |
| 2026-11-23 | GD-071: mục 2.6b đổi từ mặt cắt ngang 3 tầng sang mặt bằng nhìn từ trên (top-down 45 độ), một mặt bằng duy nhất, hành lang chính tây đông, cánh cảng ở đầu đông. Ghi vị trí ô quầy và cửa neo theo `tools/tham-so/ca-cang.json` và bảng quãng chạy. KH12 bến 2, bến 3 đổi từ tầng khác sang nhánh hành lang xa hơn. Mọi chữ "mặt cắt" đổi thành "mặt bằng". Không đổi luật, số, ID | DECISIONS 2026-11-23 Art top-down 45, brief đợt 10 | gd-quan |
| 2026-11-23 | Mục 9: bỏ dẫn nguồn S24, S10 kho 35 không tồn tại, thay bằng mã nguồn Teardown (C1, C2, C6, A7, A8, D14). Dòng Chỉ số tiến trình ghi điều nguồn nói về hạng Cooksta, bỏ khẳng định hạng quyết số khách mỗi tối. Không đổi luật | Lead giao sửa 8 chỗ lệch mục 9 (production/reports/2026-11-23-teardown-dot12.md) | gd-research |
| 2026-12-20 | Đợt 11 camera isometric và lớp sâu (Lead chốt): mục 2.6b thay camera top-down 45 độ bằng camera isometric Rotation (45, 45, 0) ortho, cùng camera với ngoài không gian. Đông +X lên phải, bắc +Z lên trái màn hình. Mặt bằng phòng giữ bố cục, dựng trên lưới thoi. Trong trạm không có lớp sâu, ngoài cửa sổ và ngoài cảng thấy lớp xác bên dưới chỉ làm trang trí. Tính lại khung cảng: đoạn ô quầy 1 tới cửa neo 3 14,03 u ra 1072 x 758 px, vừa khung, trục ràng buộc nay là dọc, còn 5,97 u cho dải bắc cửa neo 3 cộng dải nam quầy, có cờ đối chiếu `ky-thuat.md` 2.6. Không đổi luật giờ giao thương, Tally, kích thước phòng, quãng chạy | DECISIONS 2026-12-20, `briefs/dot11-camera-isometric-lop-sau.md`, `demo-gameplay/spec-canh-bay-ngoai.md` mục 1 | gd-quan |
| 2026-12-20 | Đợt 11b sửa QA và môi trường đa dạng: L3 mục 2.6b ghi hướng hàng quầy tới cửa neo "chưa chốt, hai phương án" (A dọc trục +X, B dọc đường chéo (+X, -Z)) theo log GDM 124, giữ phép tính A và thêm phép tính B (1515 px ngang, lề 1,9 u, khung dọc 14,1 u). L9 câu tàu không che người chơi viết lại theo `ky-thuat.md` luật 37 (X + Z lớn hơn vẽ trước). Nền ngoài cửa sổ và ngoài cảng thêm thiên thạch và sinh vật cảnh theo `de-xuat-he-thong-lop-sau.md` 2c, chịu trần nén thị giác 2d, trạm và cảng không dùng lớp 0. Không đổi luật, số có nguồn | `production/reports/2026-12-20-qa-dot11.md` L3, L9, log GDM 124, 125, `briefs/dot11b-sua-qa-va-moi-truong.md` | gd-quan |
| 2026-12-20 | Lead chốt hướng hàng quầy tới cửa neo "Ngang màn như UI-40": mục 2.6b bỏ "chưa chốt, hai phương án", ghi hàng chạy theo đường chéo (+X, -Z), 1515 px ngang, lề 202 px mỗi bên, khung dọc 14,1 u, camera không dời tâm. Bỏ phép tính và cờ của hướng trục X, chỉ giữ câu đã cân nhắc. Thêm hệ quả: tường cánh cảng cắt chéo ô lưới XZ, sàn cánh cảng không dựng bằng tile ô vuông XZ, đoạn chuyển góc 45 độ ở chỗ nối hành lang chính. Tàu cập từ thẳng trên màn. Không đổi vị trí theo u, quãng chạy, luật | DECISIONS 2026-12-20, log GDM 124 | gd-quan |
| 2026-12-23 | GD-083: luật 28 ghi thêm "thả phím" cạnh "rời cửa neo" (khớp tiêu chí 133 và `ux-ui.md` HCH-12). Luật 41 ghi rõ ngưỡng Hạng tính trên tổng điểm, lên hạng không trừ điểm (khớp cách tính của `sim-kinh-te.py`). Không đổi luật, số, ID | `briefs/dot13-chot-thiet-ke-mvp.md` | gd-quan |
| 2026-12-23 | Đợt 14: viết lại cả file theo gói bàn giao 22/12 (GD-SRC-01). Bỏ kiện, thùng, đóng kiện, danh mục bán, độ gọi, món mê và hệ số giá theo tàu, bảng tàu, đơn đặt trước, bơm khí, chế qua đêm, kho cấp 2, xưởng cấp 2, điều kiện Hạng cảng cho hàng Driftlife và cho linh kiện động cơ, người vớt tỉnh hôm sau. Thêm Fabricator chế theo đơn, cam kết nguyên liệu, 1 đơn 1 sản phẩm, 7 hoạt động mở dần, dịch vụ trước và sau giao, Current Rank và Highest Rank, cảng 3 dock chữ U, trạm cụm module. Thuyền viên thuê, khoang sinh quyển, bến mở rộng, sự cố để ở Phần C. Gỡ HC06, HC07, HC08, HC11 vì sản phẩm Driftlife nay theo loài. Đánh số luật lại: T, G, S. Kết quả sim cũ hết hiệu lực, chưa có sim mới | Brief đợt 14, sổ quyết định D-ST, D-TRADE, D-C1, D-ECO | gd-quan |
| 2026-12-23 | GD-087: điền số thử chương 1 theo `config/chuong-1/`, chạy sim. Nhãn PROPOSED | Lead duyệt 11 đề xuất đợt 14 | GDM |
| 2026-12-24 | T43: ghi rõ buồng của Ingrid và Linh ở khu hồi sức, tách khỏi luật người chơi vào sau | Concept Ember cuối chương 1, GDM quyết | GDM |
| 2026-12-24 | Camera size 6,5 (Lead chốt): khung nhìn cảng 23,1 x 18,4 u. Đoạn ô quầy 1 tới cửa neo 3 14,03 u ra 1166 px, lề khoảng 377 px mỗi bên, thay số 1515 px và lề 202 px của hàng lịch sử 2026-12-20 | DECISIONS 2026-12-24 | gd-tech |
| 2026-12-24 | G54: cảng xoay chéo, trục máy tới dock theo +X thay ngang màn. Sàn 13 x 8 u | Lead xem hình so hai hướng, chốt "Xoay chéo đi nhé" | GDM |
| 2026-12-24 | Thêm G54b: máy và quầy ở cảng chặn người | Bản web đi xuyên đồ đặc nhìn sai, bot đo không đổi số đơn | GDM |
| 2026-12-26 | Điền số cho Recharging, Hull Repair, Diagnostics và thứ tự giới thiệu ba dịch vụ | GD-137, chạy trên bản web 125 | GDM |
| 2026-12-29 | GD-146: A1 thêm luật trạm liền mạch (mở nóc tại chỗ, camera một cỡ 5,7, bỏ cỡ 5,1 của phòng nhỏ) theo bản web 133 | `ux/tram-di-lai.md`, commit 4aa19a08, GDM duyệt | gd-ux |
| 2026-12-29 | GD-166: bán chuyến đầu ngay tối ngày sửa xong khoang neo. Thêm B12b Cảng chạy tạm (G79 đến G88), T9b, G51b. Sửa T27, T40, T41, G1, G49, G51, G52, G75, bảng giai đoạn B11, chuỗi sửa A3, trường hợp biên. Thứ tự dạy D-GDD-04 giữ nguyên | Lead 2026-12-29, `briefs/dot68-onboarding-ban-som.md`, số từ `sim/cang-tam.mjs` | gd-quan |
| 2026-12-29 | GD-166: trần bán tạm 5 xuống 3 suất, Tikko bán 1 bình Oxy giá 35 mỗi tối (bỏ cách tặng tối đầu), điền sẵn chừa cả Bộ kích nguồn | gd-economy chốt, `TempPort` ở `config/chuong-1/ThamSoDon.csv` | gd-quan |
| 2026-12-29 | GD-183: rút món và giữ suất lúc tàu được gọi vào dock, trước khi cập (G8, G17, G19, G20, G21, G62, sơ đồ B5). Thêm G14b đổi hàng cũ trong bản lưu, G20b chọn hình tàu theo món, G34b tàu lành trước mắt. Đưa bảy món vào nhóm menu, ví dụ và B19. Thêm G11b (hiện đủ nguyên liệu), G44b (dịch vụ theo món) | Lead duyệt bảy món, GDM và Tech Lead chốt | gd-quan |
| 2026-12-30 | GD-186: cảng chạy tạm và phiên hướng dẫn nhận tàu ở dock 3 thay dock 2 (T9b, G51, G80, bảng B12b, tiêu chí 17) | Lead 2026-12-30, bong bóng Tikko bị ô Tally che | gd-quan |
| 2026-12-30 | GD-211: T39 đổi sang bơm Oxy bằng tay ở Cửa khí | Lead "Cho bơm tay", playtest bản 159 điểm 8 | gd-character |
