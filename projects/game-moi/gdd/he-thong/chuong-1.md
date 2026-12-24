# GDD: Chương 1 "Tỉnh dậy"

Project: game-moi | Vai giữ: GDM | Trạng thái: hiện hành từ 2026-12-23, hướng thiết kế xong 19 trên 19 quyết định | Nguồn: `nguon/goi-2212/Chapter-1-Detailed-Design.md`, D-C1-01 đến D-C1-19

## Tóm tắt

Chương 1 là toàn bộ MVP. Người chơi tỉnh dậy trên Station Ember đang trôi, học bay và khai thác, cứu Ingrid rồi Linh trong Station Cinder, dựng lại cảng, bán chuyến hàng đầu tiên, rồi vừa kiếm tiền vừa chuẩn bị hạ Scrapmaw để sửa động cơ giai đoạn 1. File này chỉ nối các hệ thống thành một chương. Luật chi tiết nằm ở từng GDD được link.

## Hiện hành

| Mục | Giá trị | Nhãn |
|---|---|---|
| Thời lượng Solo | 90 đến 120 phút | LOCKED D-ECO-04 |
| Một Expedition | 4 đến 6 phút | LOCKED D-EXP-66 |
| Điều kiện qua chương | Tutorial Giờ giao thương, van tiết lưu, loot Scrapmaw, vật liệu động cơ | LOCKED D-ECO-02, D-C1-03 |
| Thứ không bao giờ khóa chương | Số ngày, số phiên bán, Hạng cảng, nâng cấp trang bị | LOCKED D-ECO-01, D-C1-19 |
| Dữ liệu từng vật phẩm, công thức, giá | Có số thử ở [bộ số chương 1](../../config/chuong-1/README.md) | PROPOSED |

## 1. Tiến trình

```mermaid
flowchart TD
  A["Tỉnh dậy, bay thử, nhặt phế liệu"] --> B["Sửa Khoang neo, Ember ngừng trôi"]
  B --> C["Vào Station Cinder, cứu Ingrid"]
  C --> D["Ingrid tỉnh trong ngày, sửa Xưởng"]
  D --> E["Chế Bộ kích nguồn, mở Thermal Cutter và Salvage Cutter"]
  E --> F["Mở khu trong của Cinder, cứu Linh"]
  F --> G["Linh tỉnh trong ngày, sửa Khoang liên lạc và Cảng"]
  G --> H["Tutorial Giờ giao thương: giao thành công đơn đầu"]
  H --> I["Tikko kể manh mối, mở khu Scrapmaw"]
  H --> J["Shop bán van tiết lưu"]
  H --> K["Mở Night Expedition, tùy chọn"]
  I --> L["Hạ Scrapmaw, lấy loot nhiệm vụ"]
  J --> M["Kiếm Tally, mua van"]
  N["Gom vật liệu động cơ"] --> O["Lắp động cơ giai đoạn 1"]
  L --> O
  M --> O
  O --> P["Bắt được sóng của Lantern, sang chương 2"]
```

Hai nhánh sau tutorial chạy song song. Người chơi tự chọn kiếm tiền trước, đánh boss trước, hay xen kẽ.

| Mốc | Đạt khi | Mở ra | Nguồn |
|---|---|---|---|
| C1.2 | Khoang neo hoạt động | Lối vào Cinder, khu Ingrid | D-C1-05 |
| C1.4 | Ingrid về tới Ember | Ingrid tỉnh cùng ngày, quest sửa Xưởng | D-ST-05 |
| C1.5 | Xưởng hoạt động | Chế Bộ kích nguồn, Thermal Cutter, Salvage Cutter | D-C1-16 |
| C1.6 | Linh về tới Ember | Linh tỉnh cùng ngày, quest sửa Khoang liên lạc và Cảng | D-ST-05 |
| C1.7 | Khoang liên lạc và Cảng hoạt động | Phiên tutorial, mở được ngay trong ngày nếu đang ở pha Tối | D-C1-04 |
| C1.8 | Giao thành công đơn tutorial | Manh mối và khu Scrapmaw, van ở Shop, Night Expedition | D-C1-01, 02 |
| C1.9 | Lắp xong động cơ giai đoạn 1 | Chương 2 | D-C1-03 |

Định nghĩa đầy đủ của mốc nằm ở [cot-truyen.md](cot-truyen.md). Hỏng đơn tutorial thì đặt lại cho tới khi giao được, người chơi không thể kẹt ở bước này.

## 2. Map

| Khu | Cảm giác | Nội dung chính |
|---|---|---|
| Gần | An toàn, dễ quay về | Phế liệu rời, container, Driftmoth, Skitter Ray |
| Giữa | Nhiều cấu trúc, nhiều đường vòng | Khoáng, cáp, băng, các loài trộn, lối vào Cinder |
| Xa | Rủi ro và giá trị cao, đường về dài | Tài nguyên và POI giá trị, Sting Krill, Arc Eel |
| Cinder | Map dựng tay, ba khu mở tuần tự | Khu Ingrid, khu Linh, khu Scrapmaw |

- Trộn 4 loài theo tỷ lệ ở mỗi khu, không khóa một loài vào một khu (LOCKED D-C1-06). Tỷ lệ là TBD-08.
- Ban đêm dùng cùng loài và cùng asset, đổi phân bố. Không có quest bắt buộc ban đêm (LOCKED D-C1-07).
- Chi tiết: [map.md](map.md). Lớp hình: [do-sau-thi-giac.md](do-sau-thi-giac.md).

## 3. Trang bị và nâng cấp

| Trang bị | Vai trò | Có khi nào |
|---|---|---|
| Plasma Tether | Vũ khí mặc định, bắt Driftlife | Từ đầu |
| Mining Drill | Khai thác khoáng | Từ đầu |
| Thermal Cutter | Khai thác băng | Chế ở Xưởng sau C1.5 |
| Salvage Cutter | Tháo xác gắn cứng | Chế ở Xưởng sau C1.5 |
| Stasis Gun | Làm choáng, không gây sát thương | Blueprint, nhiệm vụ, khám phá |
| Plasma Rifle | Combat | Blueprint, nhiệm vụ, khám phá |

- Danh sách và cách mở: LOCKED D-C1-15, D-C1-16. Blueprint đặt trong Station Cinder (LOCKED D-GDD-09).
- Mỗi track có một nâng cấp đáng kể trong chương 1 (LOCKED D-C1-17). Mốc tham chiếu: Oxy 330 lên 450, Cargo 30 lên 40 kg.
- Vật liệu sửa neo và Xưởng phải lấy được bằng tay, Drill và container (LOCKED D-C1-16).
- Chi tiết: [vat-pham.md](vat-pham.md), [nguoi-choi.md](nguoi-choi.md).

## 4. Driftlife và Scrapmaw

| Loài | Hành vi | Khu chính | HP tham chiếu |
|---|---|---|---|
| Driftmoth | Thụ động, theo đàn | Gần | 10 |
| Skitter Ray | Bỏ chạy | Gần, Giữa | 20 |
| Sting Krill | Phản công, theo đàn | Giữa, Xa | 10 |
| Arc Eel | Giữ lãnh thổ, tấn công | Xa | 80 |

Bốn loài là LOCKED D-C1-08. HP là REFERENCE, chưa chỉnh theo luật bắt mới.

Scrapmaw (LOCKED D-C1-09, D-C1-10): phá 3 điểm neo bằng Plasma Tether, rồi đánh lõi khi lõi lộ ra. Không thanh HP, một cách thắng, bỏ trận thì reset, đã hạ thì không quay lại. Chi tiết: [combat-driftlife.md](combat-driftlife.md).

## 5. Trạm và Giờ giao thương

- 8 chức năng ghép quanh trung tâm kết nối: Buồng ngủ đông, Cửa khí, Kho, Khoang neo, Xưởng, Khoang liên lạc và Shop, Cảng, Động cơ (LOCKED D-C1-18).
- Đủ 7 hoạt động. Thứ tự dạy: Delivery, rồi Waste Disposal và Cooling, rồi Dock Reset, Recharging, Hull Repair và Diagnostics (LOCKED D-GDD-04).
- Chi tiết: [tram-va-cang.md](tram-va-cang.md).

## 6. Kinh tế

Tally bắt đầu bằng 0 và chỉ đến từ Giờ giao thương. Van tiết lưu là khoản Tally bắt buộc duy nhất (PROTOTYPE 2.000). Nâng cấp là tùy chọn. Chi tiết và phép ước lượng số phiên: [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md).

## 7. Không được kẹt

Mỗi điều kiện truyện phải tới được bằng thứ người chơi chắc chắn có. Đây là danh sách kiểm khi dựng dữ liệu:

| Bước | Rủi ro kẹt | Cách tránh |
|---|---|---|
| Sửa neo, Xưởng | Thiếu dụng cụ để lấy vật liệu | Vật liệu nằm trong nhóm nhặt tay, Drill, container |
| Mở khu Linh | Bộ kích nguồn cần băng hoặc xác gắn cứng | Công thức chỉ dùng vật liệu của bước trước |
| Đơn tutorial | Không có nguyên liệu, giao hỏng | Đơn dựng sẵn, thử lại được, Tikko mang đủ nguyên liệu cho 1 suất (LOCKED P-GDM-13) |
| Mua van | Hết hàng ở Shop | Linh kiện bắt buộc luôn có hàng (LOCKED D-ST-07) |
| Hạ Scrapmaw | Không có trang bị đủ mạnh | Thắng được bằng trang bị cơ bản. Sim đạt với cả người mới, cần thử trên build (TBD-C1-03) |
| Mất loot boss | Chuyến thất bại sau khi hạ boss | Loot nhiệm vụ xuất hiện lại ở khu boss (LOCKED D-EXP-32) |

## 8. Nghiệm thu chương

- Một người chơi mới đi từ đầu tới C1.9 không cần giải thích, trong 90 đến 120 phút.
- Không ai bị chặn vì số ngày, số phiên bán hay Hạng cảng.
- Hai người chơi đi hết chương với cùng luật, không ai mất vật nhiệm vụ.
- Có số đo thật cho: phút mỗi chuyến, tỷ lệ thất bại, Tally mỗi phiên, số phiên trước khi mua van, số lần thử Scrapmaw.

## 9. Bước tiếp theo

Bộ số chương 1 bản đầu đã có ở [bộ số chương 1](../../config/chuong-1/README.md): node, loài, sản phẩm, công thức, giá, trang bị, Shop, boss, phiên bán. Còn thiếu: Milestone, Quest và Condition (TBD-C1-01), Shape map, bảng tài nguyên riêng ban đêm và sim chuyến đêm (TBD-C1-02), tham số riêng của Recharging, Hull Repair, Diagnostics (TBD-C1-06).

Mốc theo sim, người chơi trung bình, mua Oxy trước (phút): Khoang neo 16, cứu Ingrid 23, Xưởng 34, cứu Linh 41, Cảng 48, xong đơn hướng dẫn 55, hạ Scrapmaw 65, mua van 108, kết chương 112.

Thứ tự boss trước van không bắt buộc. Trong khoảng từ phút 65 tới 108, người chơi đã xong boss và chỉ còn kiếm tiền van. Đây là đoạn dễ thấy lặp nhất của chương, nên playtest phải hỏi riêng.

## Lịch sử thay đổi

| Ngày | Thay đổi | Nguồn |
|---|---|---|
| 2026-12-23 | Tạo file từ gói bàn giao | GD-SRC-01 |
| 2026-12-23 | Thêm bộ số chương 1 và mốc phút theo sim | GD-087 |
| 2026-12-24 | Chép lại mốc phút theo sim trên map 6 x 4 chunk | `map.md` mục 8 |
| 2026-12-24 | Chép lại mốc phút theo sim trên map 12 x 8 chunk | `map.md` mục 8 |
