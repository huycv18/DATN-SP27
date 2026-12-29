# GDD hệ thống: Kinh tế và tiến trình

Project: game-moi (The Novent) | Vai giữ: gd-economy | Trạng thái: viết lại 2026-12-23 theo gói bàn giao 22/12 (GD-SRC-01) | Nguồn: `config/DecisionRegister.csv`, `config/Chapter-1-Balance-Overlay.csv`, `config/ReferenceValues.csv`, `nguon/goi-2212/Chapter-1-Detailed-Design.md` mục C1-07, luật khung K15, K18 đến K21, K25, K30, C3, C4, C8

Cách đọc nhãn: LOCKED, PROTOTYPE, REFERENCE, PROPOSED, TBD theo [khung game](../00-khung-game.md). Ô ghi TBD là chưa có giá trị, không phải 0.

## Tóm tắt

- File này giữ mọi giá bằng Tally, dòng vào ra của vật liệu và Tally, chi phí để qua chương, lộ trình nâng cấp và mục tiêu thời lượng năm chương.
- Ý chính: vật liệu mang về có ba chỗ dùng là sửa, chế và bán. Tally có hai hướng dùng là mua van để qua chương và mua nâng cấp để các chuyến sau hiệu quả hơn. Người chơi tự chọn thứ tự, game không bắt cày theo ngày hay theo số phiên bán.
- Số chương 1 nằm ở [bộ số chương 1](../../config/chuong-1/README.md), nhãn PROPOSED. Mục 3.4 có phép ước lượng của gói và kết quả sim ngày 29/12/2026. Chưa có playtest.
- Luật phiên bán, RP và dịch vụ nằm ở [tram-va-cang.md](tram-va-cang.md). Danh sách vật phẩm, công thức và sản phẩm nằm ở [vat-pham.md](vat-pham.md). Chuỗi mốc chương 1 nằm ở [chuong-1.md](chuong-1.md).

## Hiện hành

| Mục | Giá trị | Nhãn |
|---|---|---|
| Đồng tiền | Tally, một ví chung cả nhóm, số nguyên, không âm | LOCKED K18, C3 |
| Tally lúc đầu | 0 | PROPOSED I-C1-11 |
| Nguồn Tally | Chỉ từ Giờ giao thương: giá sản phẩm, tip, thưởng dịch vụ | LOCKED K18 |
| Chỗ dùng vật liệu | Sửa, chế, bán | LOCKED K19 |
| Hướng dùng Tally | Van để qua chương, nâng cấp để hiệu quả hơn | LOCKED D-C1-19 |
| Khoản Tally bắt buộc ở chương 1 | Một khoản duy nhất: van tiết lưu | LOCKED D-C1-03, D-ECO-01 |
| Giá van tiết lưu | 2.000 Tally. Số tham chiếu cũ là 1.850 | PROTOTYPE C1-07, số cũ REFERENCE |
| Giá Oxy, Cargo, Thruster cấp đầu | 930, 930, 650 Tally, cộng vật liệu | REFERENCE |
| Giá nâng cấp vũ khí, dụng cụ | 300 đến 500 Tally mỗi món, giá từng món ở mục 3.2 | PROPOSED, trong khoảng 300 đến 600 của gói |
| Giá bán từng sản phẩm | Cố định theo họ và phẩm cấp. Chương 1: 35 đến 55 Tally cho món không có Driftlife, 30 đến 220 cho món có Driftlife | LOCKED D-TRADE-30, số PROPOSED |
| Thứ không bao giờ khóa chương | Số ngày, số phiên bán, Hạng cảng, nâng cấp | LOCKED D-ECO-01, 02 |
| Thời lượng mục tiêu, một người | Chương 1 từ 90 đến 120 phút, cả game 12 đến 15 giờ | LOCKED D-ECO-04 |
| Kết quả sim | Chương 1, một người, sau khi khớp map thật: bản 148 là 99 phút khi chỉ mua van, 118 khi thêm Oxy, 134 khi thêm Oxy và Cargo. Bản 149 là 95, 114, 133. Các chương sau chưa có | Phép tính trên mô hình, mục 3.4 |

## 1. Mục đích

- Người chơi cảm thấy: mỗi món trong kho là một lựa chọn. Tấm thép này để sửa khoang, để chế dụng cụ, hay để đổi lấy tiền tối nay.
- Quyết định chính trong một buổi tối: nạp bao nhiêu nguyên liệu vào Fabricator, giữ lại bao nhiêu để sửa. Có tiền rồi thì mua Oxy ngay để chuyến mai đi lâu hơn, hay để dành cho van.
- Pillar: CP3 (đánh đổi giữa sửa, chế, bán), CP4 (nâng cấp thấy rõ ở chuyến sau), CP2 (thất bại mất loot của chuyến, không mất Tally hay thứ đã sở hữu).
- Cảm giác phải tránh: phải cày thêm ngày vì game chưa cho đi tiếp, tiền nhiều mà không có gì để mua, mua nâng cấp xong thấy mình bị phạt vì chậm truyện.

## 2. Luật

### 2.1 Dòng vào ra của vật liệu và Tally

```mermaid
flowchart LR
  EXP["Expedition: tài nguyên, mẫu chết, mẫu sống"] --> KHO["Kho chung"]
  BOSS["Hạ Scrapmaw: loot nhiệm vụ"] --> KHO
  SHOPV["Shop: vật tư thường, stock theo ngày"] --> KHO
  KHO -->|"1. Sửa"| SUA["Sửa khoang, lắp động cơ"]
  KHO -->|"2. Chế"| CHE["Xưởng: tinh chế, trang bị, nâng cấp"]
  KHO -->|"3. Bán"| FAB["Fabricator theo menu đã chọn"]
  CHE -->|"vật liệu tinh chế"| KHO
  FAB -->|"thành phẩm giao được"| TAU["Tàu"]
  FAB -->|"thành phẩm chưa bán"| KHO
  FAB -.->|"nguyên liệu nạp mà chưa dùng"| MAT["Mất 100%"]
  TAU -->|"giá, tip, thưởng dịch vụ"| VI["Ví Tally chung"]
  VI -->|"Hướng 1: qua chương"| VAN["Van tiết lưu ở Shop"]
  VI -->|"Hướng 2: hiệu quả hơn"| UPG["Nâng cấp ở Xưởng"]
  VI --> SHOPV
  VAN --> SUA
  CHE --> UPG
  UPG -.->|"chuyến sau dài hơn, mang nhiều hơn"| EXP
```

1. **Tally là tiền duy nhất (LOCKED K18, C3).** Cả nhóm dùng một ví. Tally là số nguyên và không xuống dưới 0. Không có tiền thứ hai, không có XP.
2. **Nguồn vào của Tally (LOCKED K18, PROPOSED I-C1-11).** Ván mới bắt đầu với 0 Tally. Tally chỉ vào ví trong Giờ giao thương: giá của sản phẩm khi giao xong, tip, thưởng dịch vụ. Mỗi đơn chỉ ghi nhận một lần. Quest, container, loot và Shop không trả Tally.
3. **Chỗ ra của Tally.** Shop (van, linh kiện động cơ, vật tư thường) và phần Tally của nâng cấp. Mọi khoản chi đều do người chơi bấm xác nhận.
4. **Không có khoản trừ ngầm (LOCKED K17, D-EXP-07, PROPOSED I-C1-12).** Không phí duy trì, không phí cứu hộ. Expedition thất bại không trừ Tally. Lương và nợ của thuyền viên thuộc phần Sau MVP (LOCKED D-TRADE-33 đến 35).
5. **Ba chỗ dùng vật liệu (LOCKED K19).** Vật liệu trong kho dùng để sửa khoang và động cơ, để tinh chế hoặc chế trang bị và nâng cấp, hoặc để nạp vào Fabricator. Trừ vật liệu lúc người chơi xác nhận, và chỉ trừ một lần. Không bắt mọi hàng bán đi qua Xưởng (LOCKED D-TRADE-03).
6. **Cái giá của việc bán quá tay (LOCKED D-TRADE-11, 12).** Nguyên liệu đã nạp vào Fabricator mà chưa dùng thì mất hết khi phiên kết thúc. Thành phẩm chưa bán thì giữ lại. Vì vậy chọn số lượng trong menu là một quyết định kinh tế, không chỉ là danh sách hàng. Luật phiên bán ở [tram-va-cang.md](tram-va-cang.md).
7. **Vật nhiệm vụ không phải hàng hóa (LOCKED D-EXP-07, D-C1-10).** Loot nhiệm vụ của Scrapmaw và các vật truyện không vào menu bán và không bị Craft Missing tự lấy làm nguyên liệu.

Ví dụ: "Mình về với 14 phế liệu và 2 con Driftmoth còn sống. Động cơ cần tấm thép, mà tấm thép làm từ phế liệu, nên tối nay mình chỉ nạp Driftmoth và một ít phế liệu để bán. Bán xong có hơn một nghìn Tally, mua Oxy thì mai đi lâu hơn, mà để dành thì tối mai đủ tiền mua van."

### 2.2 Giá và Shop

8. **File này là bảng giá duy nhất.** Mọi giá Tally nằm ở mục 3 và ở hai tab Shop, Upgrade. GDD và tab khác ghi tên rồi link về đây.
9. **Giá bán cố định (LOCKED D-TRADE-30).** Mỗi sản phẩm có một giá theo họ và phẩm cấp. Giá không đổi theo ngày, theo cung cầu, theo loại tàu, theo Hạng cảng hay theo số người chơi.
10. **Phẩm cấp của hàng sinh học (LOCKED D-C1-13, 14).** Mỗi loài có tối đa bốn cấp: mẫu chết, sống 1 sao, sống 2 sao, sống 3 sao. Mỗi cấp có một giá riêng. HP còn lại lúc bắt quyết định số sao, luật ở [combat-driftlife.md](combat-driftlife.md). Ở chương 1 cả bốn loài MVP có đủ bốn cấp, Arc Eel cần Tether cấp 2 mới bắt sống được (LOCKED D-GDD-02).
11. **Bán đúng cấp tàu đặt.** Tàu gọi Lõi lọc khí 2 sao thì phải giao đúng 2 sao và nhận đúng giá 2 sao (PROPOSED I-C1-03).
12. **Shop (LOCKED K20, D-ST-07, D-ECO-01).** Shop nằm ở Khoang liên lạc, dùng ví chung và stock chung. Shop bán hai nhóm:
    - Linh kiện bắt buộc: hiện ra khi truyện đã mở, luôn còn hàng cho tới khi mua. Không đòi Hạng cảng.
    - Vật tư thường: có giới hạn số lượng mỗi ngày trong game. Danh sách và giá thử của chương 1 ở mục 3.2.
    Shop không bán đồ hiếm, không bán đồ boss và không mua lại hàng của người chơi.
13. **Làm mới stock (PROPOSED I-CFG-11).** Khi cả nhóm ngủ sang ngày mới, stock vật tư thường quay về mức đặt sẵn. Hàng cũ còn lại không cộng dồn. Về từ Expedition, thoát game, vào lại phiên hay mở lại Shop đều không làm mới stock.
14. **Quyền lợi theo Highest Rank.** Highest Rank chỉ được giữ các quyền tùy chọn, ví dụ thêm món vật tư thường (LOCKED D-ST-07). Nội dung quyền là TBD-28. Không được gắn van, boss hay truyện vào hạng (LOCKED K15).

### 2.3 Nâng cấp

15. **Đường thẳng (LOCKED D-EXP-44, K30).** Mỗi track đi từ cấp này sang cấp kế tiếp. Không chia nhánh, không phân điểm, không nhảy cấp. Cấp mới ghi giá trị tuyệt đối, không cộng dồn từ cấp trước.
16. **Chung và riêng (LOCKED D-EXP-43, 63).** Oxy, Cargo, Thruster và Suit nâng một lần, cả nhóm cùng nhận. Vũ khí, dụng cụ và cấp của chúng thuộc từng người. Blueprint và công thức mở một lần cho cả nhóm.
17. **Chi phí (LOCKED D-ST-04, Lead 2026-12-28).** Một cấp tốn Tally cộng vật liệu tinh chế (COM), không đòi tài nguyên thô. Thermal Cutter, Salvage Cutter, Stasis Gun và Plasma Rifle là mốc từ bậc 0 (chưa có) lên bậc 1 ở thẻ Nâng cấp, nên chỉ mua được sau phiên bán đầu. Thiếu vật liệu tinh chế mà đủ đồ thô thì Xưởng hỏi trước khi tinh chế phần thiếu, không tự trừ. Xưởng trừ cả hai cùng lúc khi xác nhận. Thiếu một trong hai thì không trừ gì.
18. **Có hiệu lực ngay (LOCKED D-ST-03).** Nâng cấp xong tức thời. Chuyến sau dùng giá trị mới.
19. **Một mốc ở chương 1 (LOCKED D-C1-17).** Mỗi track có đúng một nâng cấp đáng kể trong chương 1, không tính mốc mua món (bậc 0 lên 1). Chương sau không bị giới hạn này.
20. **Cargo lớn dần (LOCKED D-EXP-42).** Cấp càng cao thì mỗi lần nâng cộng càng nhiều kg. Không có nâng cấp số ô hiển thị, và Toolbelt luôn là 4 ô.
21. **Không ép mua (LOCKED D-C1-19, PROPOSED I-C1-14).** Không nâng cấp nào là điều kiện của boss, van hay qua chương. Vùng đã mở thì vào được dù trang bị yếu, đổi lại rủi ro cao hơn. Node cứng vẫn cần đúng bậc dụng cụ, luật ở [vat-pham.md](vat-pham.md).

Ví dụ: "Việt nâng Mining Drill của mình thì Drill của Niamh không đổi. Còn khi cả nhóm mua Oxy 480 thì chuyến sau ai cũng có 480."

### 2.4 Tiến trình và qua chương

22. **Điều kiện qua chương 1 (LOCKED K25, D-C1-01 đến 03).** Đủ cả bốn: giao xong đơn tutorial, có van tiết lưu, có loot nhiệm vụ của Scrapmaw, có vật liệu động cơ giai đoạn 1. Lắp động cơ xong là mốc C1.9, đóng chương 1 và mở chương 2.
23. **Mở khóa sau tutorial (LOCKED D-C1-01 đến 03).** Giao thành công đơn tutorial (mốc C1.8 ở [cot-truyen.md](cot-truyen.md)) là điều kiện chung của ba thứ. Mỗi thứ thêm một điều kiện để không mở dồn (PROPOSED GD-166): manh mối và khu Scrapmaw cần Linh đã tỉnh, van cần Shop đã mở, Night Expedition cần Xưởng đã chạy. Kiếm tiền và chuẩn bị đánh boss chạy song song. Mua van trước hay hạ boss trước đều được.
24. **Hoạt động ở cảng mở dần (LOCKED D-C1-04).** Bảy hoạt động mở theo tình huống có ý nghĩa, không theo ngày hay Hạng cảng. Kinh tế không thêm điều kiện riêng.
25. **Không có cổng giả (LOCKED D-ECO-02, V-038).** Không sàn số ngày, không sàn số phiên bán, không Hạng cảng tối thiểu, không nâng cấp tối thiểu. Muốn chương dài hơn thì thêm nội dung hoặc sửa đúng chỗ nghẽn, không thêm cổng chờ.
26. **Tally mang sang chương sau (PROPOSED I-C1-15).** Tally dư giữ nguyên khi qua chương. Nâng cấp chưa mua vẫn mua được với giá cũ.
27. **Linh kiện động cơ của chương sau (LOCKED D-ECO-01).** Mua bằng Tally sau mốc truyện, không đòi Hạng cảng. Linh kiện ở giai đoạn cuối là đồ chế nếu nguồn truyện đúng như vậy, việc kiểm nguồn là TBD-22.

### 2.5 RP và tiền

28. **Current Rank và Highest Rank (LOCKED D-TRADE-31, 32).** Current Rank đi lên và đi xuống theo RP. Nó đổi số tàu và cơ hội ở các phiên sau, nên đổi thu nhập gián tiếp. Highest Rank chỉ đi lên và giữ mọi quyền đã mở. Tụt hạng không lấy lại thứ gì.
29. **Lúc tính (PROPOSED I-CFG-18).** RP cộng trừ một lần ở bảng kết phiên. Hạng mới có tác dụng từ phiên sau. Ở RP 0 vẫn có mức tàu tối thiểu để người chơi gượng lại được.
30. **RP không đổi giá.** Hạng cao cho thêm cơ hội bán, không cho giá cao hơn (LOCKED D-TRADE-30). Luật cộng trừ RP đầy đủ ở [tram-va-cang.md](tram-va-cang.md).

### 2.6 Trạng thái của một thứ mua

| Trạng thái | Vào khi | Ra khi | Người chơi thấy |
|---|---|---|---|
| Khóa | Chưa tới mốc truyện hoặc chưa có Blueprint | Mốc hoặc Blueprint xong | Ô mờ, ghi việc cần làm để mở |
| Mở, còn thiếu | Đã mở, thiếu Tally hoặc vật liệu | Đủ cả hai | Phần thiếu đổi màu kèm số còn thiếu |
| Mua được | Đủ Tally và vật liệu | Xác nhận | Nút sáng |
| Hết hôm nay | Vật tư thường đã mua hết stock ngày | Sang ngày mới | Ô ghi "Có lại ngày mai". Không áp dụng cho linh kiện bắt buộc |
| Xong | Đã xác nhận và host đã trừ | Không | Hiệu ứng có ngay |

Thứ tự cuối phiên bán: Fabricator làm xong sản phẩm đang chế, tính nguyên liệu mất, chốt Tally, chốt RP và hạng, rồi hiện bảng kết phiên. Sau đó người chơi mua ở Shop hoặc Xưởng như thường.

## 3. Tham số

### 3.1 Chi phí bắt buộc để qua chương 1

Đây là toàn bộ thứ người chơi phải trả để sang chương 2. Khoản nào không nằm trong bảng này là tùy chọn.

| Bước | Thứ phải có | Vật liệu | Tally | Nhãn |
|---|---|---|---|---|
| Sửa Khoang neo | Chỉ dùng thứ nhặt tay, Mining Drill hoặc container lấy được | 4,9 kg thô, [vat-pham.md](vat-pham.md) mục 2.7 | 0 | Luật LOCKED D-C1-16, số PROPOSED |
| Sửa Xưởng | Như trên | 16,2 kg thô, [vat-pham.md](vat-pham.md) mục 2.7 | 0 | Luật LOCKED D-C1-16, số PROPOSED |
| Chế Bộ kích nguồn | Mở khu Linh ở Cinder | 7,0 kg thô, [vat-pham.md](vat-pham.md) mục 2.5 | 0 | Luật LOCKED D-C1-05, số PROPOSED |
| Sửa Khoang liên lạc và Cảng | Mở Shop và Giờ giao thương | 30,3 kg thô, [vat-pham.md](vat-pham.md) mục 2.7 | 0 | Số PROPOSED |
| Đơn tutorial | Nguyên liệu cho một sản phẩm. Hỏng thì làm lại được (PROPOSED I-C1-06) | Tikko mang đủ cho đúng 1 suất (LOCKED P-GDM-13) | Nhận Tally, không tốn | Luật LOCKED D-C1-01 |
| Van tiết lưu (ENG-101) | Mua ở Shop sau tutorial | Không | 2.000 | PROTOTYPE C1-07. Số cũ 1.850 là REFERENCE |
| Loot nhiệm vụ của Scrapmaw (SMP-191) | Hạ Scrapmaw | 1 đơn vị (REFERENCE), không mua được | 0 | Luật LOCKED D-C1-03, D-C1-10 |
| Vật liệu động cơ giai đoạn 1 | Lắp cùng van và loot boss | 31,2 kg thô, [vat-pham.md](vat-pham.md) mục 2.7 | 0 | Luật LOCKED D-C1-03, số PROPOSED |
| Tổng bắt buộc | | Khoảng 89,6 kg thô, chưa tính loot boss | 2.000 | Tally PROTOTYPE, vật liệu PROPOSED |

- Số vật liệu trên quy hết về tài nguyên thô bằng công thức tinh chế và khối lượng ở [vat-pham.md](vat-pham.md): 54 RES-101, 32 RES-102, 39 RES-103, 10 RES-104.
- Khoang neo vừa một chuyến, đồ trên đường dẫn rơi cố định (GD-166, `FirstTripNode.csv`). Xưởng và Cảng đổi bớt Mảnh vỏ Cradle sang Dây cáp và Quặng, để các tối bán tạm còn Mảnh vỏ làm Hàng phế liệu.
- Tổng đó gần ba chuyến đầy Cargo 30 kg. Bản trước là 53,3 kg, chưa tới hai chuyến, nên vật liệu không kéo nhau với bán hàng. Lead duyệt hướng tăng ngày 23/12/2026 (LOCKED D-GDD-05, con số PROPOSED).

### 3.2 Chi phí tùy chọn ở chương 1

| ID | Track | Của ai | Giá trị trước và sau | Loại | Tally | Vật liệu | Nhãn giá |
|---|---|---|---|---|---|---|---|
| UPG-OXY-1 | Oxy | Cả nhóm | 360 lên 480 Oxy từ bản 148 (LOCKED, GD-179, trước là 330 lên 450) | Chỉ là số: ở ngoài lâu hơn, chịu thêm đòn | 930 | Có | LOCKED |
| UPG-BAG-1 | Cargo | Cả nhóm | 30 lên 40 kg (PROTOTYPE) | Chỉ là số: mang về nhiều hơn | 930 | Có | REFERENCE |
| UPG-THR-1 | Thruster | Cả nhóm | Tốc độ 4,8 lên 5,2 u/s, gia tốc giữ 18, hồi Dash 1,2 xuống 1,1 giây (REFERENCE) | Chỉ là số: chuyến gọn hơn, né dễ hơn | 650 | Có | REFERENCE |
| UPG-ENV-1 | Suit | Cả nhóm | Giảm sát thương vào Oxy 0% lên 10% (PROPOSED, bản cũ 5%). Từ bản 148 bớt thêm một nửa phần Oxy hao thêm do đi xa (PROPOSED, GD-179) | Chỉ là số: món mua sau bình Oxy, hợp người hay đi xa. Không phải vé vào vùng | 600 | Có | PROPOSED |
| UPG-THC-1 | Thermal Cutter | Từng người | Chưa có lên bậc 1 | Mở khả năng: khai thác được băng | 150 | Có | PROPOSED |
| UPG-SVC-1 | Salvage Cutter | Từng người | Chưa có lên bậc 1 | Mở khả năng: cắt được xác gắn cứng | 150 | Có | PROPOSED |
| UPG-STA-1 | Stasis Gun | Từng người | Chưa có lên bậc 1, cần BPR-111 | Mở khả năng: làm tê liệt | 250 | Có | PROPOSED |
| UPG-RIF-1 | Plasma Rifle | Từng người | Chưa có lên bậc 1, cần BPR-112 | Mở khả năng: bắn tỉa | 350 | Có | PROPOSED |
| UPG-TET-2 | Plasma Tether | Từng người | Sát thương giữ 3 (LOCKED D-GDD-01 cho hướng gần phẳng), lực bắt 15 lên 25, tầm 7 lên 8 u, bậc bắt 1 lên 2 (PROTOTYPE) | Mở khả năng: bắt được loài kháng cự mạnh hơn (LOCKED D-EXP-19) | 450 | Có | PROPOSED |
| UPG-DRL-2 | Mining Drill | Từng người | Mining Damage 10 lên 16, tầm 2 lên 2,5 u, bậc 1 lên 2 | Đào nhanh hơn. Vành đai ngoài chưa có khoáng bậc 2 | 350 | Có | PROPOSED |
| UPG-THC-2 | Thermal Cutter | Từng người | Như trên | Cắt băng nhanh hơn. Vành đai ngoài chưa có băng bậc 2 | 300 | Có | PROPOSED |
| UPG-SVC-2 | Salvage Cutter | Từng người | Như trên | Mở khả năng: mở được SLV-112 trong Cinder | 400 | Có | PROPOSED |
| UPG-STA-2 | Stasis Gun | Từng người | Tê liệt 3 lên 4 giây, 6 lên 8 đạn, tầm 8 lên 9 u. Sát thương luôn bằng 0 | Chỉ là số | 400 | Có | PROPOSED |
| UPG-RIF-2 | Plasma Rifle | Từng người | Sát thương 16 lên 20, 12 lên 15 đạn, tầm giữ 11 u | Chỉ là số | 500 | Có | PROPOSED |

- Vật liệu từng cấp ở [vat-pham.md](vat-pham.md) mục Nâng cấp.
- Giá trị trước và sau của Oxy, Cargo, Thruster, Suit do [nguoi-choi.md](nguoi-choi.md) giữ. Chỉ số vũ khí và dụng cụ do [combat-driftlife.md](combat-driftlife.md) và [vat-pham.md](vat-pham.md) giữ.
- Bốn mốc mua món (bậc 0 lên 1) tổng 900 Tally, khoảng 0,6 phiên bán. Sim chương 1 ngày 2026-12-28 (200 lượt): người trung bình mua đủ bốn món và Oxy mất 119 phút P50, chỉ mua van 97 phút. Sau khi khớp map thật, bản 148 là 132 và 99 phút, bản 149 là 130 và 95.
- Vật tư thường ở Shop cũng là khoản tùy chọn. Danh sách thử (PROPOSED):

| Món | Tally | Số lượng mỗi ngày |
|---|---|---|
| RES-101 | 15 | 8 |
| RES-102 | 15 | 8 |
| RES-103 | 40 | 4 |
| RES-105 | 40 | 4 |
| RES-104 | 60 | 2 |
| CON-101 | 35 | 2 |

- Tikko bán CON-101 cuối mỗi phiên khi Cảng còn chạy tạm, kể cả tối hướng dẫn: 1 bình một tối, giá như bảng trên (GD-166, PROPOSED). Giá 35 bằng đúng tiền của đơn đầu, nên bán xong đơn đầu là mua được một bình. Đổi giá Hàng phế liệu xuống dưới giá bình thì sim báo lỗi.
- Vì sao 1 bình: thêm 1 bình thì chuyến của người mới dài từ 4,1 lên 4,6 phút, đầy túi từ 25% lên 52% số chuyến. Thêm 2 bình thì đầy túi 79%, Oxy thôi thành áp lực.

- Giá mua luôn cao hơn tiền thu về khi chế món đó thành sản phẩm rồi bán, kể cả lúc ăn trọn tip. Vì vậy không có vòng mua đi bán lại. RES-104 có bán để người chơi xui không kẹt ở khoang cần bo mạch.

### 3.3 Giá bán sản phẩm

Cột giá là số thử của chương 1 (PROPOSED), đã chạy sim. Cột tham khảo là giá của hệ thống bán hàng trước ngày 22/12. Đơn vị bán khi đó khác bây giờ, nên chỉ để tra, không nhập vào config.

Một sản phẩm là thứ Fabricator chế ra cho đúng một đơn (LOCKED D-TRADE-01, 08).

| ID họ | Họ sản phẩm | Phẩm cấp | Giá thử (Tally) | Tham khảo hệ cũ (REFERENCE) | Phạm vi |
|---|---|---|---|---|---|
| CGO-101 | Bộ vá vỏ | Một cấp | 35 | 42, khi còn là phế liệu | MVP |
| CGO-115 | Cáp kéo tàu | Một cấp | 50 | Không có, món mới | MVP |
| CGO-116 | Bình đẩy | Một cấp | 55 | Không có, món mới | MVP |
| CGO-161 | Lõi lọc khí | Chết, 1 sao, 2 sao, 3 sao | Chết 30, 1 sao 40, 2 sao 50, 3 sao 55 | Không có, món mới | MVP |
| CGO-162 | Tấm chắn nhiệt | Chết, 1 sao, 2 sao, 3 sao | Chết 45, 1 sao 60, 2 sao 75, 3 sao 90 | Không có, món mới | MVP |
| CGO-163 | Thuốc tê | Chết, 1 sao, 2 sao, 3 sao | Chết 40, 1 sao 55, 2 sao 70, 3 sao 80 | Không có, món mới | MVP |
| CGO-164 | Pin khởi động | Chết, 1 sao, 2 sao, 3 sao | Chết 110, 1 sao 150, 2 sao 185, 3 sao 220 | Không có, món mới | MVP |
| CGO-111 | Cơ khí | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-112 | Điện tử | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-211 | Hợp kim | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-212 | Cảm biến | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-213 | Dung dịch lạnh | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-311 | Giáp | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-312 | Plasma | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-313 | Lõi nguội | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-411 | Linh kiện Cradle | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-511 | Linh kiện Warden | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-131 | Bản sao dữ liệu | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |
| CGO-421 | Tin mật | Một cấp | TBD-30 | Không dùng số cũ | Sau MVP |

Hệ số giá theo phẩm cấp:

| Phẩm cấp | Hệ số so với sống 1 sao | Ngưỡng HP lúc bắt | Nhãn |
|---|---|---|---|
| Chết | 0,73 đến 0,75 tùy món | HP về 0 | PROPOSED |
| Sống 1 sao | 1 | Dưới 30% | REFERENCE |
| Sống 2 sao | 1,23 đến 1,27 tùy món | Từ 30% đến dưới 70% | PROPOSED, tham chiếu 1,25 |
| Sống 3 sao | 1,38 đến 1,5 tùy món | Từ 70% trở lên | PROPOSED, tham chiếu 1,5 |

Hệ số chỉ là công cụ để người thiết kế điền giá. Trong game, mỗi cấp là một giá cố định đã ghi sẵn.

Ba sản phẩm ví dụ trong nghiên cứu Giờ giao thương (REFERENCE, không phải danh sách hàng):

| Ví dụ | Giá (Tally) | Giây chế | Tally mỗi giây máy |
|---|---|---|---|
| Hợp kim | 60 | 4 | 15,0 |
| Mạch điện | 100 | 7 | 14,3 |
| Thiết bị công nghệ | 180 | 15 | 12,0 |

Nguyên tắc khi điền giá chính thức (PROPOSED):

- Giá nhìn vào bốn thứ: nguyên liệu tốn bao nhiêu kg và khó kiếm tới đâu, có phải tinh chế trước không, máy làm mất mấy giây, sinh bao nhiêu nhiệt và chất thải.
- Hàng đắt nên cho ít Tally hơn trên mỗi giây máy, như ba ví dụ trên. Khi đó hàng rẻ vẫn có chỗ trong menu lúc cảng đông.
- Mẫu sống phải đáng hơn mẫu chết sau khi tính cả công và rủi ro bắt sống. Bộ số thử đặt sống 1 sao gấp khoảng 1,5 đến 1,7 lần mẫu chết.
- Arc Eel ở hệ cũ là 400, vài con đủ mua van. Bộ số thử đặt 90 đến 210, vẫn là hàng đắt nhất chương 1. Máy mất 20 giây cho một con. Đưa 3 con 3 sao vào menu thì phiên thu khoảng 1.830 Tally so với 1.560 khi dùng Driftmoth, đổi lại hỏng thêm 1 đến 2 đơn và mất uy tín. Bản đầu thử 34 giây thì một họ Arc Eel làm mất gần nửa doanh thu, nên đã bỏ.
- Giây chế ở bộ số thử dài hơn dải mẫu 3 đến 8 giây. Với dải cũ, máy nhanh hơn tàu tới nên không ai phải chọn món. Bảng giây chế ở [vat-pham.md](vat-pham.md) mục 2.6.

### 3.4 Ước lượng sức mua chương 1

Phần đầu mục này là phép tính của gói bàn giao, đã tính lại và khớp. Nó không phải kết quả sim. Kết quả sim ở cuối mục.

| Đầu vào | Giá trị | Nhãn |
|---|---|---|
| Đơn giao thành công mỗi phiên | 18 | PROTOTYPE C1-07 |
| Giá trung bình mỗi đơn | 65 Tally | PROTOTYPE C1-07 |
| Thưởng cộng thêm, tip và dịch vụ gộp lại | 15% giá hàng | PROTOTYPE C1-07 |
| Tally từ phiên tutorial | 60 | PROTOTYPE C1-07 |
| Thời gian truyện nền | 65 phút | PROTOTYPE C1-07 |
| Mỗi vòng kiếm tiền thêm | 16 phút | PROTOTYPE C1-07 |

Công thức:

- Tally mỗi phiên = làm tròn(18 x 65 x 1,15) = làm tròn(1.345,5) = 1.346
- Số phiên thường = làm tròn lên((chi phí - 60) / 1.346), nhỏ nhất là 0
- Số phút = 65 + số phiên x 16

Ba ca của gói:

| Ca, một người | Chi phí (Tally) | Phép chia | Số phiên thường | Số phút ước lượng |
|---|---|---|---|---|
| Chỉ mua van | 2.000 | 1.940 / 1.346 = 1,44 | 2 | 97 |
| Van và Oxy | 2.930 | 2.870 / 1.346 = 2,13 | 3 | 113 |
| Van, Oxy và Cargo | 3.860 | 3.800 / 1.346 = 2,82 | 3 | 113 |

Tính thêm bằng đúng công thức đó:

| Ca | Chi phí (Tally) | Số phiên thường | Số phút ước lượng | Nhận xét |
|---|---|---|---|---|
| Chỉ mua van, giá cũ 1.850 | 1.850 | 2 | 97 | Đổi 1.850 thành 2.000 không đổi số phiên |
| Van và Thruster | 2.650 | 2 | 97 | Còn dư sau khi mua van, nên Thruster gần như không làm chậm truyện |
| Van và một dụng cụ | 2.300 đến 2.600 | 2 | 97 | Như trên |
| Van, Oxy, Cargo và Thruster | 4.510 | 4 | 129 | Vượt mục tiêu 120 phút |
| Như trên, thêm cả 6 vũ khí và dụng cụ | 6.310 đến 8.110 | 5 đến 6 | 145 đến 161 | Mua hết mọi thứ là lối chơi dài, không phải lối mặc định |

Số Tally cộng dồn sau mỗi phiên khi chưa mua gì:

| Sau phiên thường thứ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Tally cộng dồn | 1.406 | 2.752 | 4.098 | 5.444 |

Đọc bảng này: tổng chi vượt một mốc thì mất thêm đúng một phiên. Van và Oxy tốn 2.930, chỉ hơn mốc 2.752 có 178 Tally. Vì vậy Oxy đang là món đánh đổi rõ nhất với van.

Phép tính nhạy tới đâu khi đầu vào đổi (các mức thấp và cao là số thử của bảng này, không phải số của game):

| Kịch bản | Đơn, giá, thưởng | Tally mỗi phiên | Chỉ mua van | Van và Oxy | Van, Oxy, Cargo | Thêm Thruster |
|---|---|---|---|---|---|---|
| Tệ | 14, 50, 5% | 735 | 3 phiên, 113 phút | 4 phiên, 129 phút | 6 phiên, 161 phút | 7 phiên, 177 phút |
| Trung bình, số của gói | 18, 65, 15% | 1.346 | 2 phiên, 97 phút | 3 phiên, 113 phút | 3 phiên, 113 phút | 4 phiên, 129 phút |
| Tốt | 22, 80, 25% | 2.200 | 1 phiên, 81 phút | 2 phiên, 97 phút | 2 phiên, 97 phút | 3 phiên, 113 phút |

Phép ước lượng này không mô phỏng:

- Nguồn nguyên liệu: có đủ đồ để làm 18 sản phẩm mỗi phiên hay không, và phần vật liệu đã dùng để sửa.
- Yếu tố ngẫu nhiên và thời gian thật của Expedition.
- Khả năng giao hàng khi phải làm cả 7 hoạt động.
- Menu chọn sai hoặc thiếu nguyên liệu.
- Expedition thất bại.
- Vật liệu của từng nâng cấp.
- Việc nâng cấp giúp các chuyến và phiên sau kiếm được nhiều hơn.
- Phần truyện và phần kiếm tiền chồng lên nhau. Người chơi thường kiếm tiền trong lúc làm truyện.
- Co-op.

Con số 65 và 16 phút chỉ là đầu vào của phép tính. Game không đặt hạn mức ngày hay phiên từ đó.

Ràng buộc cho người điền công thức: nếu 18 sản phẩm chỉ làm từ đồ của hai chuyến trong ngày, mỗi chuyến 30 kg đầy túi, thì trung bình mỗi sản phẩm tốn tối đa 60 / 18 = 3,3 kg nguyên liệu. Với Cargo 40 kg là 80 / 18 = 4,4 kg. Đó là khi không giữ lại gì để sửa trạm, nên số thật phải thấp hơn.

**Kết quả sim chương 1 (29/12/2026, mở đầu mới GD-166, map theo ngày GD-176, thưa Driftlife gần trạm GD-177, trận Scrapmaw GD-167, mua bốn dụng cụ GD-142, bảy món GD-183, Oxy theo quãng cách GD-179).** Người chơi vào phòng Scrapmaw với 285 Oxy, tức bình 360 và có ghé nhặt đồ. Cột 149 là config hiện tại, có thêm 25% node Quặng ở khu Gần và Giữa (PROPOSED, GDM duyệt 2026-12-29). Cột 148 là cùng config nhưng bỏ phần thêm đó. Từ 30/12/2026 sim bốc từ 150 map ban ngày do bộ sinh map của game dựng (`sim/map-that.json`, xuất bằng `tools/xuat-map-sim.mjs`), thôi tự rải. Chạy bằng `sim/chuong-1.mjs` trên [bộ số chương 1](../../config/chuong-1/README.md), 400 lần mỗi dòng. Trận boss lấy từ `sim/scrapmaw.mjs`. Bản in đủ ở `tools/ket-qua/sim-chuong-1.md` (148) và `tools/ket-qua/sim-chuong-1-ban-149.md`. Đây là phép tính trên mô hình người chơi giả định, chưa phải playtest.

| Người chơi, một người | Mua gì | Bản 148: phút P50 (P10 đến P90) | Bản 148: quá 120 phút | Bản 149: phút P50 (P10 đến P90) | Bản 149: quá 120 phút | Đánh boss P50 (P90) |
|---|---|---|---|---|---|---|
| Trung bình | Chỉ van | 99 (93 đến 111) | 1% | 95 (91 đến 106) | 1% | 1 (2) |
| Trung bình | Tether cấp 2, rồi van | 108 (95 đến 119) | 9% | 105 (93 đến 114) | 5% | 1 (2 đến 3) |
| Trung bình | Oxy, rồi van | 118 (110 đến 129) | 47% | 114 (109 đến 126) | 31% | 1 (2 đến 3) |
| Trung bình | Oxy, Cargo, rồi van | 134 (125 đến 145) | 93% | 133 (118 đến 144) | 87% | 1 (2 đến 3) |
| Trung bình | Bốn dụng cụ, rồi van | 114 (107 đến 127) | 37% | 113 (107 đến 124) | 26% | 1 (2 đến 3) |
| Trung bình | Bốn dụng cụ, Oxy, rồi van | 132 (124 đến 144) | 97% | 130 (121 đến 141) | 93% | 1 (2) |
| Trung bình | Van, rồi Oxy, Cargo, Thruster | 145 (135 đến 156) | 100% | 144 (134 đến 154) | 100% | 1 (2 đến 3) |
| Trung bình | Mua hết | 199 (190 đến 215) | 100% | 200 (191 đến 216) | 100% | 1 (2 đến 3) |
| Mới chơi | Chỉ van | 130 (118 đến 146) | 79% | 127 (115 đến 141) | 70% | 3 (5) |
| Mới chơi | Oxy, rồi van | 153 (139 đến 168) | 100% | 150 (137 đến 165) | 100% | 3 (5) |
| Mới chơi | Rifle, rồi van | 139 (127 đến 154) | 96% | 136 (120 đến 150) | 90% | 3 (5) |
| Giỏi | Chỉ van | 83 (80 đến 94) | 0% | 81 (78 đến 87) | 0% | 1 (1) |
| Giỏi | Oxy, rồi van | 99 (95 đến 109) | 1% | 98 (93 đến 104) | 1% | 1 (1) |

Mỗi lần thua boss tốn thêm khoảng 4,5 phút (người trung bình) và 5,1 phút (người mới): chuẩn bị, bay tới, đọc manh mối, đánh rồi làm lại.

**Trước và sau khi khớp mật độ (30/12/2026).** Map sim tự rải nghèo hơn map thật, nên số cũ dài hơn. Map và giá không đổi trong lần này, chỉ sim đổi. Cột "trước" không dùng nữa, giữ lại để so.

| Phút P50 | 148 trước | 148 sau | 149 trước | 149 sau |
|---|---|---|---|---|
| Trung bình, chỉ van | 105 | 99 | 98 | 95 |
| Trung bình, thêm Oxy | 126 | 118 | 119 | 114 |
| Trung bình, thêm Oxy và Cargo | 138 | 134 | 136 | 133 |
| Trung bình, mua hết | 209 | 199 | 206 | 200 |
| Mới chơi, chỉ van | 134 | 130 | 130 | 127 |
| Mới chơi, thêm Oxy | 159 | 153 | 153 | 150 |
| Giỏi, chỉ van | 85 | 83 | 84 | 81 |
| Giỏi, thêm Oxy | 102 | 99 | 101 | 98 |

| Chỉ số khác | 148 trước | 148 sau | 149 trước | 149 sau |
|---|---|---|---|---|
| Chuyến đầy túi khi bay gần: người mới, trung bình, trung bình đủ dụng cụ | 21%, 56%, 78% | 40%, 78%, 90% | 33%, 70%, 81% | 49%, 84%, 95% |
| Thất bại của người tham, chừa 8 Oxy: bay gần và nhắm xa | 10% và 41% | 8% và 51% | 6% và 41% | 6% và 50% |
| Thất bại cao nhất của người cẩn thận khi nhắm xa | 4% | 9% | 3% | 8% |

| Trung bình mỗi map ban ngày, config 149 | Gần: sim cũ và map thật | Giữa: sim cũ và map thật | Xa: sim cũ và map thật |
|---|---|---|---|
| Node Quặng (SLV-102) | 10,8 và 14,3 | 14,7 và 18,9 | 21,2 và 23,9 |
| Node Mảnh vỡ trôi (SLV-103) | 4,5 và 4,6 | 5,5 và 8,5 | 12,6 và 17,3 |
| Nhóm Driftlife, bốn loài cộng lại | 7,4 và 8,2 | 27,9 và 41,7 | 45,6 và 55,3 |

| Chỉ số | Mục tiêu | Bản 148 | Bản 149 | Đạt |
|---|---|---|---|---|
| Thời lượng, người trung bình đi theo truyện | 90 đến 120 phút | 99 khi chỉ mua van, 118 khi thêm Oxy, 134 khi thêm Oxy và Cargo | 95, 114, 133 | Đạt ở cả hai bản khi mua van hoặc thêm Oxy. Thêm cả Cargo thì lố |
| Thời lượng, người giỏi và người mới | 90 đến 120 phút | Giỏi 83 đến 99, mới 130 đến 153. Người mới thắng boss ngay thì chỉ mua van mất 120 | Giỏi 81 đến 98, mới 127 đến 150. Thắng ngay thì 110 | Chưa đạt |
| Sửa xong Khoang neo (GD-166) | 8 phút trở xuống, sau đúng một chuyến | Trung bình 9, người mới 11 phút. Đúng một chuyến ở 100% lượt | Như 148 | Chưa đạt về phút |
| Xong đơn đầu (GD-166) | 14 phút trở xuống | Trung bình 11, người mới 14 phút, P90 14,1 | Như 148 | Đạt, người mới sát mốc |
| Đoạn chỉ kiếm tiền (GD-166): hạ boss xong, đủ vật liệu, chỉ thiếu Tally | 25 phút trở xuống | Mua Oxy 19, P90 32. Thêm Cargo 22, P90 36 | Mua Oxy 18, P90 32. Thêm Cargo 22, P90 36 | Đạt ở P50, chưa đạt ở P90 |
| Tối không đủ 8 suất để mở bán (GD-183) | Gần như không có | Trung bình 1,3 tối mỗi lượt chơi, người mới 2,1, người giỏi 1,1 | 1,1, người mới 1,8, người giỏi 0,8 | Chưa đạt |
| Bán tạm không lợi hơn đủ ba dock | Tally mỗi tối thấp hơn hẳn | 3 suất ra khoảng 123 Tally một tối, phiên thường khoảng 1.240 | Phiên thường khoảng 1.220 | Đạt |
| Một chuyến đầu game, người mới và trung bình | 4 đến 6 phút | Bay gần 4,5 và 4,5. Nhắm xa 4,2 và 4,3 | Bay gần 4,5 và 4,4. Nhắm xa 4,2 và 4,3 | Đạt |
| Một chuyến khi đủ dụng cụ | 4 đến 6 phút | Bay gần 4,3, người giỏi 3,9, người tham 5,6, có Oxy và Cargo 5,8 | 4,2, 3,8, 5,6, 5,6 | Đạt, trừ người giỏi hơi ngắn |
| Chuyến đầy túi, người mới, trung bình, trung bình đủ dụng cụ | Trần gd-world đề xuất 35%, 65%, 80% | 40%, 78%, 90% | 49%, 84%, 95% | Vượt trần ở cả hai bản. GDM đã chấp nhận mức 33%, 70%, 81% đo trên map cũ, chưa xét mức này |
| Thất bại, chơi cẩn thận | Dưới 5% | 0% bay gần, tới 9% nhắm xa (người mới có Oxy 480) | 0% bay gần, tới 8% nhắm xa | Đạt khi bay gần, chưa đạt khi người mới nhắm xa với bình lớn |
| Thất bại, chơi tham | 15 đến 40% | Chừa 8 Oxy: 8% bay gần, 51% nhắm xa. Không chừa Oxy: 22% và 68%. Về muộn: 73% và 87% | 6% và 50%. 18% và 65%. 68% và 86% | Chưa đạt |
| Tally một phiên thường | Gói ước lượng 1.346. Cân giá GD-183: 1.170 cộng trừ 10%, tức tới 1.287 | Trung bình 1.236 đến 1.362, người mới 1.092 đến 1.148, người giỏi 1.309 đến 1.361. Lối mua Oxy 1.290 | Trung bình 1.213 đến 1.313, người mới 1.096 đến 1.114, người giỏi 1.261 đến 1.305. Lối mua Oxy 1.243 | Bản 149 đạt ở lối chỉ mua van và mua Oxy. Bản 148 sát mép trên ở lối mua Oxy |
| Máy chạy trong phiên thường | 65 đến 90% | Người mới 57%, trung bình 64%, hai người 79% | Như 148 | Sát mốc dưới, người mới chưa đạt |
| Thời gian ở ngoài trời | Khoảng 60% | 50 đến 58% | 48 đến 57% | Gần đạt |
| Mọi lần chạy đều xong chương | 100% | 100% ở mọi hồ sơ | 100% ở mọi hồ sơ | Đạt |

Đọc kết quả:

- Bảy món mới làm chương dài thêm 12 đến 16 phút ở lối chỉ mua van, mua Oxy, mua Oxy và Cargo (so cùng mức vào phòng boss 255 Oxy, là số trước khi sửa theo bình 360). Lõi lọc khí cần Quặng, Tấm chắn nhiệt cần Mảnh vỏ, mà vừa sửa xong Cảng thì kho hết cả hai. Trước đây con vật bán một mình được. Lead chốt giữ đồ sửa trạm như nay.
- Đã thử thêm nguồn ngoài bãi để bù. Người trung bình mua Oxy, 400 lượt mỗi mức, vào phòng boss 285 Oxy. Bảng này đo trên map sim tự rải, trước khi khớp mật độ, chỉ dùng để so các mức với nhau:

| Mức thử ở khu Gần và Giữa | Phút P50 | Tối không đủ 8 suất | Tally mỗi phiên |
|---|---|---|---|
| Không thêm (bản 148) | 126 | 1,4 | 1.275 |
| Chỉ Quặng +25% (bản 149) | 119 | 1,1 | 1.229 |
| Chỉ Quặng +50% | 117 | 0,9 | 1.159 |
| Quặng và Mảnh vỡ trôi +25% | 120 | 1,2 | 1.237 |
| Quặng và Mảnh vỡ trôi +50% | 116 | 1,0 | 1.204 |

- Lúc chọn, Quặng +25% là mức nhẹ nhất đưa lối mua Oxy về dưới 120 phút. Trên map thật, bản 148 đã ra 118 phút nên lý do đó không còn. Mức thêm này giờ chỉ rút 4 phút và giảm tối không đủ hàng từ 1,3 xuống 1,1, đổi lại túi đầy nhiều hơn. Tối không đủ hàng vẫn còn, vì chỗ nghẽn là túi 30 kg, mỗi chuyến đã mang về khoảng 29 kg.
- Map theo ngày không làm kẹt ai: chuyến chiều mang về ít hơn tối đa 3 kg (người mới), dài gần bằng chuyến sáng. Buổi chiều cạn vật liệu bắt buộc gần như chỉ gặp ở người tham (18 đến 20% lượt chơi), sang ngày sau là có lại.
- Thu nhập giảm là do thưa Driftlife gần trạm. Mỗi chuyến đầu game mang về khoảng 6 mẫu thay vì 10, nên một phiên thu ít hơn khoảng 14% (so hai lần đo trên map sim tự rải).
- Lead chốt giữ giá (mục 10, câu 8). Lúc chốt, mua cả Oxy và Cargo ra 125 phút. Trên map thật, bản 148 là 134 và bản 149 là 133 phút.
- Từ hạ boss tới mua van khoảng 52 phút ở bản 148, 48 phút ở bản 149 nếu người chơi đợi mua Oxy xong mới mua van. Trong đó khoảng 19 phút là chỉ chờ tiền, còn lại là đi lấy vật liệu.
- Bán tạm chỉ bán được trung bình 2 tối trước khi đủ ba dock, thu khoảng 164 đến 205 Tally. Bán hết cỡ mà không chừa đồ sửa thì trần 5 suất làm Xưởng xong muộn 12 phút, trần 3 suất thì không muộn. Vì vậy trần là 3 suất.
- Mốc trên tính mở truyện 5 phút và phiên hướng dẫn 1,9 phút, đều là giả định. Muốn sửa neo trước phút 8 thì đoạn mở truyện phải còn khoảng 4 phút.
- Không nâng cấp nào làm người chơi về đích sớm hơn. Oxy và Cargo cho mỗi chuyến nhiều đồ hơn nhưng tiền mua chúng tốn thêm một phiên. D-C1-19 muốn nâng cấp là lựa chọn có đánh đổi. Hiện mới có cái giá, lợi ích chỉ là chuyến an toàn và dài hơn. Playtest phải hỏi người chơi có thấy đáng mua không.
- Món có Driftlife 3 sao lời hơn trên mỗi giây máy: Thuốc tê 8,0 Tally, Pin khởi động tới 13,8, còn Bộ vá vỏ 5,0, Bình đẩy 5,5, Cáp kéo tàu 6,3 (giá bảy món, GD-183). Playtest phải xem người chơi có nhồi Pin không. Món không có Driftlife vẫn cần vì menu có 4 loại.
- Phần ngoài trời còn thấp vì khi đủ dụng cụ, Cargo 30 kg đầy trước khi hết Oxy ở 90 đến 100% số chuyến bay gần của người trung bình và giỏi. Riêng người mới về sớm vì chừa nhiều Oxy, lúc đầu game 40% số chuyến đầy túi ở bản 148, 49% ở bản 149. Muốn dài hơn thì giảm mật độ thêm hoặc nới Cargo, phải thử trên build trước.
- Thời lượng nhạy với Ember Mooring. Sáu mảnh phế liệu và một Driftmoth luôn có ở đó mỗi chuyến ([map.md](map.md) mục 4). QA thử bỏ sáu mảnh này thì chương dài thêm khoảng 16 phút. Số này đo trên map trước, chưa đo lại.
- Co-op 2 người mới sim một phiên bán (1.875 Tally, 9 trên 34 tàu bỏ đi) và chưa sim cả chương. Trận Scrapmaw co-op chưa sim lại với bộ đòn GD-148. Sim cũng chưa tính Stasis Gun, bắt tay, Rifle ngoài trận boss và chuyến đêm.

### 3.5 RP và Hạng cảng

[tram-va-cang.md](tram-va-cang.md) giữ luật. Bảng này chỉ ghi số mà kinh tế dùng.

| Việc | RP | Nhãn |
|---|---|---|
| Giao thành công một đơn | +2 | REFERENCE |
| Giao nhanh | +1 | REFERENCE |
| Dịch vụ thành công | +1 | REFERENCE |
| Đơn đã nhận mà không giao được | -4 | REFERENCE |
| Dịch vụ đã nhận mà không xong | -2 | PROPOSED |
| Từ chối dịch vụ, bỏ phiên, tàu chưa tiếp nhận, hết menu | 0 | LOCKED D-TRADE-19, còn lại theo config |
| RP thấp nhất | 0 | PROTOTYPE |

Ngưỡng thử nghiệm cho năm hạng: 0, 70, 150, 300, 500 RP (REFERENCE, TBD-28).

Ví dụ của gói: đầu phiên có 140 RP, giao thành công 20 đơn, trong đó 12 đơn nhanh, hỏng 5 đơn, xong 8 dịch vụ. RP cuối phiên = 140 + 40 + 12 - 20 + 8 = 180. Current Rank từ hạng 2 lên hạng 3, Highest Rank cũng thành 3. Phiên sau tụt xuống 145 RP thì Current Rank về 2, Highest Rank vẫn là 3 và mọi quyền đã mở còn nguyên.

### 3.6 Tiến trình năm chương

Mục tiêu thời lượng để đo, không phải điều kiện trong game.

| Chương | Thời lượng, một người (phút) | Nhãn | Một Expedition (phút) | Nhãn |
|---|---|---|---|---|
| 1 | 90 đến 120 | LOCKED D-ECO-04 | 4 đến 6 | LOCKED D-EXP-66 |
| 2 | 120 đến 150 | PROTOTYPE | 5 đến 7 | PROTOTYPE |
| 3 | 150 đến 180 | PROTOTYPE | 6 đến 9 | PROTOTYPE |
| 4 | 150 đến 210 | PROTOTYPE | 8 đến 10 | PROTOTYPE |
| 5 | 210 đến 240 | PROTOTYPE | 10 đến 12 | LOCKED D-EXP-66 |
| Cả game | 720 đến 900, tức 12 đến 15 giờ | LOCKED D-ECO-04 | | |

Mỗi chương mở gì (chương 1 theo gói, chương 2 đến 5 là khung REFERENCE, Sau MVP):

| Chương | Học gì | Vùng và map nhánh | Sức mạnh tăng | Tally bắt buộc | Tiền dùng vào đâu |
|---|---|---|---|---|---|
| 1 | Bay, Oxy, khai thác, bắt bằng Plasma Tether, sửa khoang, Giờ giao thương, Night Expedition, boss | Vành đai ngoài, Station Cinder | Một mốc mỗi track | Van tiết lưu 2.000 (PROTOTYPE) | Van hoặc nâng cấp |
| 2 | Nuôi Driftlife, bắt loài khó hơn | Vành đai trong, Station Lantern | Oxy, Cargo, Thruster, Suit và trang bị cấp kế tiếp | Buồng đốt tái chế (ENG-102), giá TBD-30 | Linh kiện, nâng cấp, mở rộng khoang |
| 3 | Kẻ địch có vũ khí, sự cố trạm trong Giờ giao thương | Vùng trung tâm, Veyl Waypost | Cấp kế tiếp | Cuộn ổn định từ (ENG-103), giá TBD-30 | Như chương 2, thêm khoang sinh quyển |
| 4 | Map nhánh lớn, đi nhiều chuyến | Cradle Interior | Cấp cuối của Oxy và Cargo | Bơm nhiên liệu Veyl (ENG-104), giá TBD-30 | Chuẩn bị trận cuối |
| 5 | Hộ tống, trận đối đầu cuối | Warden Rig | Không thêm track mới | Không. Lõi dẫn hướng (ENG-105) là đồ chế, nguồn TBD-22 | Tally dư không còn món lớn, xem mục 10 |

Giá trị tham chiếu của các cấp sau chương 1, để thấy đường cong. Giá Tally và vật liệu là TBD-30, TBD-19.

| Track | Cấp 0 | Cấp 1 | Cấp 2 | Cấp 3 | Cấp 4 | Nhãn |
|---|---|---|---|---|---|---|
| Oxy, từ bản 148 | 360 | 480 | 600 | 780 | 1.000 | Cấp 0 và 1 LOCKED (GD-179), còn lại PROTOTYPE |
| Cargo (kg) | 30 | 40 | 55 | 75 | 100 | PROTOTYPE |
| Mức tăng Cargo (kg) | | +10 | +15 | +20 | +25 | Tính từ hàng trên, khớp D-EXP-42 |

Các khoản mở rộng trạm đã nghĩ tới cho chương 2 đến 5: Xưởng cấp cao, khoang sinh quyển, bến mở rộng, cấp cao của các khoang khác (REFERENCE, Sau MVP). Giá là TBD-30, nội dung ở [tram-va-cang.md](tram-va-cang.md). Shop chương 3 còn có hai Blueprint BPR-105 và BPR-106 (REFERENCE, Sau MVP, giá TBD-30).

Giá Tally của chương 2 đến 5 trong bản trước hết hiệu lực. Chúng tính từ thang thu nhập của cách bán hàng đã bỏ. Muốn điền lại phải có sim mới.

### 3.7 Mục tiêu dùng khi cân bằng

| Mục tiêu | Giá trị | Nhãn |
|---|---|---|
| Chuyến thất bại khi chơi cẩn thận | Dưới 5% | LOCKED D-EXP-68 |
| Chuyến thất bại khi chơi tham | 15 đến 40% | LOCKED D-EXP-68 |
| Thứ kết thúc chuyến | Khi là Oxy, khi là Cargo, tùy hoạt động. Không để một giới hạn quyết định mọi chuyến | LOCKED D-EXP-67 |
| Thời gian 2 người so với 1 người | 80 đến 95% | PROPOSED I-CFG-20 |
| Cơ cấu thu khi đã mở dịch vụ: hàng, tip, dịch vụ | 65%, 15%, 20% | REFERENCE |
| Đơn hoàn thành | Từ 85% | REFERENCE |
| Nguyên liệu nạp bị mất | Tối đa 15% | REFERENCE |
| Fabricator bận | 65 đến 90% thời gian | REFERENCE |
| Người chơi rảnh tay trong phiên | Tối đa 20% thời gian | REFERENCE |
| Thời gian hoàn vốn của một nâng cấp | TBD-30 | TBD |
| Tỷ lệ người mua từng nâng cấp tùy chọn | TBD-30 | TBD |

## 4. Trường hợp biên

| Tình huống | Xử lý |
|---|---|
| Tally bằng 0 | Không mua được gì, không bị phạt. Phiên sau vẫn có tàu. Hàng phi sinh học làm được từ thứ nhặt tay nên luôn có đường kiếm tiền |
| Không bao giờ mở Giờ giao thương | Không có Tally, không mua được van. Người chơi dừng ở chương 1 theo lựa chọn của mình. Quest nhắc van còn thiếu bao nhiêu Tally |
| Đã bán hết vật liệu cần cho động cơ | Đi Expedition lấy lại. Tài nguyên sinh lại ở ngày sau (LOCKED GD-176, sửa REFERENCE K8) |
| Tiêu hết Tally vào nâng cấp, thiếu tiền van | Van vẫn còn ở Shop, giá không đổi. Bán thêm là đủ |
| Mua van trước khi hạ Scrapmaw, hoặc ngược lại | Cả hai thứ tự đều được. Động cơ chỉ lắp khi đủ van, loot boss và vật liệu |
| Mua van lần thứ hai | Không cho. Ô van chuyển sang "Đã có" sau khi mua (PROPOSED) |
| Mất loot nhiệm vụ của boss | Xuất hiện lại ở khu boss, boss không hồi sinh (LOCKED K33) |
| Hai người cùng bấm mua | Host xử lý theo thứ tự nhận. Người sau thấy số dư mới. Không trừ hai lần, không âm |
| Mất kết nối ngay lúc xác nhận | Giao dịch hoặc xong trọn vẹn hoặc chưa hề xảy ra. Vào lại không mua lại lần nữa |
| Thoát game rồi vào lại để làm mới Shop | Stock giữ nguyên tới khi sang ngày |
| Người chơi vào sau | Dùng ví chung và nâng cấp chung ngay. Vũ khí và dụng cụ riêng ở cấp đầu, tự nâng (TBD-06 cho đồ khởi đầu) |
| Expedition thất bại | Không mất Tally, kho, nâng cấp. Chỉ mất loot thường của chuyến, giữ 1 đơn vị |
| Tụt Current Rank | Phiên sau có thể ít tàu hơn. Giá và quyền đã mở không đổi |
| Mua vật tư ở Shop, chế, rồi bán lại có lời | Được phép ở mức nhỏ vì stock có hạn mỗi ngày. Lời mỗi giờ không được hơn đi Expedition (V-022, V-039) |
| Qua chương khi còn nhiều Tally | Giữ nguyên |

## 5. Ràng buộc

- Tally vào mỗi ngày bị chặn bởi một phiên bán mỗi tối, thời gian phiên, công suất một Fabricator, số tàu và menu đã nạp. Chọn Night Expedition thì tối đó không có Tally.
- Phiên 300 giây (REFERENCE), hàng chế trung bình 6 giây và máy hữu dụng 80% thì tối đa khoảng 40 sản phẩm. Số đó cao hơn 25 tàu trung bình, nên với hàng nhanh thì chỗ nghẽn là nhu cầu và tay người chơi. Hàng 15 giây thì máy thành chỗ nghẽn.
- Boss hạ rồi không quay lại, nên loot nhiệm vụ chỉ được có một chỗ dùng bắt buộc, trừ khi boss rơi đủ cho mọi chỗ.
- Mỗi giá chỉ nằm ở một hàng PriceProfile. Đổi giá thì đổi ở Master Config, tab Shop hoặc Upgrade, và mục 3 của file này trong cùng một lần, rồi ghi một dòng vào tab Balance Sheet.

## 5b. Co-op

- Giá không đổi theo số người (LOCKED D-ECO-03, PROPOSED I-C1-13). Fabricator không nhanh hơn khi đông người (LOCKED D-TRADE-23). Nhóm nhanh hơn nhờ chia việc, nhặt được nhiều hơn và có nhiều tàu hơn: 34 tàu cho 2 người so với 25 tàu cho 1 người (REFERENCE).
- Ai cũng được tiêu ví và kho chung, không cần biểu quyết (LOCKED D-EXP-64). Host trừ đúng một lần. Người khác thấy thông báo ai vừa mua gì.
- Khoản chung không nặng thêm khi có bạn: van, Oxy, Cargo, Thruster, Suit chỉ mua một lần.
- Khoản riêng nhân theo số người. Một nâng cấp dụng cụ giá 300 đến 600 thì hai người cùng nâng tốn 600 đến 1.200. Nhóm có thể chia vai, mỗi người nâng món mình dùng.

Ví dụ: "Nhóm có 1.400 Tally. Mình muốn mua Oxy cho cả hai, bạn mình muốn nâng Drill riêng. Mua cả hai thì tối mai chưa đủ tiền van."

Phép ước lượng ở mục 3.4 không cho thấy lợi thế co-op, vì nó chỉ đếm Tally. Lợi thế thật nằm ở Expedition và phần chia việc trong phiên, phải đo bằng sim và playtest.

## 6. Yêu cầu cho engineer

### 6.1 Bảng config

Tên field theo [Master Config Specification](../../config/Master-Config-Specification.md). File này chỉ nói bảng nào chứa quyết định nào.

| Bảng | Dùng cho | Điểm phải đúng |
|---|---|---|
| Currency | Tally | Số nguyên, MinimumBalance 0, SharedCurrency true, LostOnExpeditionFailure false, DynamicMarketPrice false, CoopPriceMultiplier 1. InitialBalance 0 (PROPOSED I-C1-11) |
| PriceProfile | Mọi giá mua và bán | Context phân biệt ShopBuy, TradeSell, RecipeCost. Không có field nhân giá theo hạng hay số người |
| ShopCatalog, ShopEntry | Danh mục Shop | Van: StockMode GuaranteedRequired, RequiredForProgression true, UnlockConditionID trỏ mốc tutorial, không trỏ PortRank. Vật tư thường: LimitedDaily, có DailyStockLimit |
| RestockProfile | Làm mới stock | NewGameDay, ResetToConfiguredStock. Các cờ OnReturn, OnReconnect, OnPlayerJoin, OnShopReopen đều false |
| UpgradeTrack | Mỗi track nâng cấp | OwnershipScope: Oxy, Suit, Thruster, Cargo, Module là Shared. Equipment là Personal. Không có track Toolbelt hay sức chứa kho |
| UpgradeLevel | Từng cấp | ToLevel bằng FromLevel cộng 1. TargetStatProfileIDs ghi giá trị tuyệt đối. Chi phí nằm ở CostRecipeID |
| EngineStage | Động cơ 5 giai đoạn | Giai đoạn 1 cần RequiredEnginePartID (van), RequiredBossRewardGroupID (loot Scrapmaw), RequiredMaterialRecipeID. Không có điều kiện ngày hay hạng |
| PortRank, Reputation | RP | UpdateRankAtSettlement true, MinRP 0, DeclinedServiceRP 0 |
| ChapterDefinition, EconomyTarget, CoopEconomyTarget | Mục tiêu đo | Chỉ để so khi sim và playtest. Code gameplay không đọc các bảng này |
| ChapterBudget, ResourceBalance | Cung cầu từng chương | Tính theo từng ItemID và Tally riêng, không gộp vật liệu thành một điểm giá trị chung |

Quy tắc kiểm phải chạy trước khi publish: V-022 vòng lặp sinh lời, V-023 chế nguyên tử, V-024 nâng cấp tuyến tính, V-028 linh kiện bắt buộc, V-029 sang ngày, V-035 doanh thu ghi một lần, V-036 sàn RP, V-038 tiến trình tới được, V-039 chênh giá Shop, V-041 lưu và mạng.

### 6.2 Giao dịch và lưu

- Mua, chế, nâng cấp và kết phiên là giao dịch nguyên tử trên host, có mã giao dịch để phát lại không trừ hai lần.
- Lưu: Tally, RP, Current Rank, Highest Rank, stock Shop trong ngày, danh sách đã mua, cấp nâng cấp chung, cấp trang bị từng người, thành phẩm chưa bán.
- Giá lấy từ bản config đã chốt lúc mở phiên. Publish giá mới giữa phiên không đổi phiên đang chạy.
- Event cần có (tên cuối do [ky-thuat.md](ky-thuat.md) giữ): Tally vào kèm nguồn, Tally ra kèm thứ mua, vật liệu ra kèm một trong ba chỗ dùng, nguyên liệu mất cuối phiên, RP và hai loại hạng sau phiên, mốc chương kèm phút đã chơi.

### 6.3 Yêu cầu cho sim mới

Sim cũ ở `sim/economy/` chạy trên luật đã bỏ. Không chạy lại, không lấy số, và không dùng lệnh ghi của nó lên file này. Sim chương 1 đã có ở `sim/chuong-1.mjs`, đọc bộ số trong `config/chuong-1/`, đủ cả ba lớp dưới đây cho một người. Còn thiếu: cả chương với 2 người, chương 2 đến 5, và đọc thẳng JSON đã publish từ Master Config (TBD-32).

Ba lớp (PROPOSED I-CFG-21):

| Lớp | Trả lời câu hỏi gì | Đầu vào | Đầu ra |
|---|---|---|---|
| Phân tích từng bảng | Một sản phẩm, một nâng cấp tốn bao nhiêu nguyên liệu gốc, bao nhiêu kg, đáng giá không | Item, Recipe, Loot, Price, UpgradeLevel | Nguyên liệu gốc, Tally mỗi kg, Tally mỗi giây máy, thời gian hoàn vốn |
| Sự kiện từng phiên | Một Expedition và một Giờ giao thương diễn ra thế nào | Oxy, Cargo, tốc độ, spawn, hazard, loài. Số tàu, kiên nhẫn, 7 hoạt động, menu | Kg và món mang về, lý do kết thúc chuyến, thất bại. Đơn giao, đơn hỏng, Tally theo nguồn, nguyên liệu mất, thời gian máy và người rảnh |
| Cả chiến dịch | Người chơi qua chương lúc nào, kẹt ở đâu | Hai lớp trên, đồ thị mốc truyện, chi phí sửa, chính sách mua | Phút tới từng mốc, số chuyến và phiên, Tally và kho ở mỗi mốc, món nào nghẽn, tỷ lệ kẹt |

Kịch bản người chơi:

| Trục | Giá trị |
|---|---|
| Kỹ năng | Beginner, Average, Expert |
| Chiến lược | Cautious, Balanced, Greedy |
| Số người | 1 và 2 |
| Cách tiêu tiền | Van trước, Oxy và Cargo trước, dụng cụ trước, mua hết |
| Buổi tối | Luôn bán, xen kẽ với Night Expedition |

Ba kịch bản báo cho GDM: tệ là Beginner và Cautious, trung bình là Average và Balanced, tốt là Expert và Balanced (PROPOSED). Greedy chạy riêng để đo tỷ lệ thất bại.

Cách chạy:

- 200 lượt cho kiểm nhanh, 1.000 lượt cho kiểm sâu (PROTOTYPE). Cùng bộ seed khi so hai phiên bản số.
- Báo P10, P50, P90, không chỉ trung bình. Lượt không xong chương phải đếm riêng, không bỏ đi.
- Bot chỉ để đo. Game thật không tự đổi độ khó theo người chơi.

Chỉ số bắt buộc trong báo cáo:

| Nhóm | Chỉ số | So với |
|---|---|---|
| Thời gian | Phút tới từng mốc chương 1, phút cả chương | 90 đến 120 phút |
| Đánh đổi | Chênh thời gian giữa mua van trước và mua nâng cấp trước | Mỗi cách đều có người chơi hợp với nó, không cách nào thắng mọi kịch bản |
| Tiền | Tally mỗi phiên, tách hàng, tip, dịch vụ | Mục 3.4 và 3.7 |
| Vật liệu | Phần dùng để sửa, chế, bán. Phần mất trong Fabricator | Mất tối đa 15% |
| Chuyến | Phút mỗi chuyến, lý do kết thúc, tỷ lệ thất bại | Mục 3.7 |
| Co-op | Thời gian 2 người chia cho 1 người, tiền chi cho đồ riêng | 80 đến 95% |
| An toàn | Tỷ lệ kẹt ở mỗi mốc | Bằng 0 |

Thứ tự nên làm: điền giá sản phẩm và công thức của chương 1, chạy lớp phân tích để loại số vô lý, chạy phiên bán để thay các con số 18, 65 và 15%, rồi mới chạy chiến dịch để xem lại giá 2.000 của van.

## 7. Art, UI, audio

| Lúc nào | Hình | Âm | Chữ |
|---|---|---|---|
| Giao xong một đơn | Số Tally bay từ dock về ví. Tip là số nhỏ hơn, khác hình | Tiếng xu ngắn | Không |
| Chọn menu trước phiên | Giá từng cấp, số trong kho, nguyên liệu sẽ nạp | Tiếng xác nhận khi nạp | Nhắc: nạp mà không dùng thì mất |
| Xem Shop | Linh kiện bắt buộc nằm riêng ở trên, vật tư thường ghi số còn lại hôm nay | | Ô khóa ghi việc cần làm, không ghi Hạng cảng cho van |
| Xem nâng cấp | Giá trị trước và sau đặt cạnh nhau, Tally và vật liệu đặt cạnh nhau, nhãn "Cả nhóm" hoặc "Của bạn" | | Phần thiếu ghi rõ còn thiếu bao nhiêu |
| Nâng cấp xong | Bộ đồ hoặc trang bị đổi chi tiết ngay | Tiếng Xưởng | Tên nâng cấp và giá trị mới |
| Bảng kết phiên | Tally theo ba nguồn, thành phẩm giữ lại, nguyên liệu mất, RP tăng giảm, Current Rank và Highest Rank | Đếm từng dòng, bỏ qua được | Không |

- Phẩm cấp hàng sinh học dùng chung model, khác viền màu, số sao và nhãn (LOCKED D-C1-13). Luôn có số sao đi kèm màu.
- Đề xuất: ở màn chọn menu, vật liệu mà nhiệm vụ chính đang cần có dấu nhắc kèm số còn thiếu (PROPOSED). Chỉ nhắc, không chặn.
- Màn hình và chữ do [ux-ui.md](ux-ui.md) giữ. Mọi giá đọc từ data, không gõ trong strings.

## 7b. Cảm giác

- Mua xong thấy khác ngay. Không chờ sang ngày mới, không cắt cảnh dài.
- Tiền vào phải đọc được từng nguồn, để người chơi biết mình giỏi lên ở đâu.
- Không hiệu ứng kiểu máy đánh bạc hay cửa hàng game di động.
- Nhìn vào van là thấy mình còn cách đích bao xa, không thấy một bức tường.

## 8. Đo và nghiệm thu

| Việc | Đạt khi | Cách kiểm |
|---|---|---|
| Nguồn Tally | Mọi Tally vào ví có nguồn là giá hàng, tip hoặc thưởng dịch vụ | Đọc event của toàn bộ phiên thử |
| Không mất ngầm | Tally không giảm khi Expedition thất bại, thoát game, sang ngày hay tụt hạng | Thử từng ca |
| Giá cố định | Giá bán và giá mua giống nhau ở mọi ngày, mọi hạng, 1 người và 2 người | So với PriceProfile |
| Van | Hiện ở Shop ngay sau tutorial ở RP 0, luôn mua được khi đủ tiền | Bản lưu có RP 0 |
| Qua chương 1 không nâng cấp | Đi hết chương khi không mua nâng cấp nào | Một lượt chơi trọn |
| Hai thứ tự | Van trước boss và boss trước van đều lắp được động cơ | Hai lượt chơi |
| Stock | Chỉ làm mới khi sang ngày, đúng mức đặt sẵn, không cộng dồn | Vào lại phiên, về từ chuyến, mở lại Shop |
| Nâng cấp chung và riêng | Oxy, Cargo, Thruster, Suit đổi cho cả nhóm. Trang bị chỉ đổi cho người nâng | Phiên 2 người |
| Trừ một lần | Hai người bấm cùng lúc, hoặc mất mạng lúc xác nhận, chỉ trừ một lần và không âm | Thử có trễ mạng |
| Current và Highest Rank | Tụt RP làm giảm Current, không đổi Highest và quyền đã mở | Bản lưu gần ngưỡng |
| Thời lượng chương 1 | 90 đến 120 phút với người mới, một người | Playtest, đo bằng event mốc chương |
| Có đánh đổi thật | Người chơi kể được vì sao họ mua van trước hay nâng cấp trước. Không quá nhiều người chọn cùng một thứ tự vì thấy hiển nhiên | Phỏng vấn sau playtest |

## 9. Lệch tham chiếu

Tham chiếu là Dave the Diver, chỉ lấy cấu trúc.

| Phần | Dave the Diver | The Novent | Vì sao |
|---|---|---|---|
| Tiền | Có tiền chính và tiền phụ cho trang bị | Một loại Tally | K18, người chơi chỉ nhìn một số |
| Hàng bán | Món ăn có cấp món | Sản phẩm theo họ và phẩm cấp, giá cố định | Giá nối thẳng với cách bắt ngoài không gian |
| Nâng cấp | Chủ yếu tốn tiền | Tốn Tally và vật liệu | Giữ đánh đổi giữa bán và dùng |
| Danh tiếng quán | Mở thêm nhân viên và quyền lợi | RP lên xuống, quyền đã mở giữ nguyên, không khóa truyện | D-TRADE-31, 32 |
| Độ sâu và trang bị | Trang bị quyết định lặn sâu tới đâu | Truyện mở vùng, trang bị quyết định sống và khai thác tốt tới đâu | D-EXP-46 |

## 10. Câu hỏi mở

| # | Vấn đề | Phương án | Đề xuất | Ai quyết |
|---|---|---|---|---|
| 1 | Mua đủ van, Oxy, Cargo và Thruster ra 135 phút theo sim (gói ước lượng 129), quá mục tiêu 120 | A: chấp nhận, vì mục tiêu dành cho người chơi đi truyện. B: hạ giá Oxy và Cargo. C: tăng thu mỗi phiên | GDM chọn A, xem lại sau playtest | GDM |
| 2 | Hai giả định của gói về tiền thưởng lệch nhau. Mục C1-07 dùng thưởng bằng 15% giá hàng. Nghiên cứu Giờ giao thương đặt hàng 65%, tip 15%, dịch vụ 20% tổng thu. Theo tỷ lệ sau thì một phiên là 1.800 Tally, không phải 1.346, và ca van với Oxy còn 2 phiên | A: dùng 15% cho phiên đầu khi chưa mở dịch vụ, 65/15/20 cho phiên đủ hoạt động. B: chọn một số chung | A | gd-quan, gd-economy sau khi có số dịch vụ (TBD-26) |
| 3 | 18 đơn trên 25 tàu là 72%, thấp hơn mục tiêu đơn hoàn thành 85% | Định nghĩa 85% tính trên đơn đã nhận, còn 18 trên 25 tính trên số tàu tiềm năng | Ghi rõ mẫu số trong sim và event | gd-tech |
| 4 | Đồ riêng tốn gấp đôi khi chơi 2 người, còn giá không được đổi theo số người | A: để vậy, nhóm tự chia vai. B: giảm giá mọi nâng cấp vũ khí và dụng cụ cho cả Solo | A, đo tiền chi cho đồ riêng trong sim | GDM sau sim |
| 5 | Shop bán vật tư thường nào, bao nhiêu mỗi ngày | Danh sách thử ở mục 3.2 | Giữ danh sách thử tới khi có playtest | gd-items, gd-economy |
| 6 | Linh kiện động cơ giai đoạn 5 là đồ chế hay mua | Giữ đồ chế nếu đúng nguồn truyện (D-ECO-01) | Giữ đồ chế | gd-story, gd-items (TBD-22) |
| 7 | Chương 5 không còn món lớn để mua | A: chấp nhận. B: thêm món tùy chọn | A, xem lại khi làm chương 5 | GDM, Sau MVP |
| 8 | Thưa Driftlife gần trạm (GD-177) làm một phiên thu ít hơn khoảng 14%. Mua Oxy và Cargo rồi mới mua van ra 125 phút, đoạn chỉ kiếm tiền ở P90 là 34 phút | A: giữ giá, chờ playtest. B: Oxy và Cargo cấp 1 từ 930 xuống 800, van từ 2.000 xuống 1.750. Sim thử 200 lượt: chỉ van 93, thêm Oxy 109, thêm Oxy và Cargo 120, người mới 124 phút, đoạn chỉ kiếm tiền ở P90 còn 15 | A, Lead chốt 2026-12-29: "Giữ giá". Xem lại sau khi có số playtest | Lead, đã chốt |

## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-11-20 | Tạo bản đủ, sim 3 vòng | GD-028 | gd-economy |
| 2026-11-20 | Đợt 9 GD-055, giờ giao thương khung Dave: bán theo thùng, giá thùng 5 bậc (40 tới 80 Tally ở chương 1), độ gọi, tip thay thưởng theo đơn, điểm cảng mỗi tàu, ngưỡng Hạng 70 tới 910 giữ ngày đủ điểm cũ, β 0,54, 1 tới 4 người, bảng kiểu danh mục đo bằng mô hình giờ giao thương của gd-tech, K9 tính bằng Tally, bỏ mục quy mô đơn và thang túi cũ | Lead chốt giờ giao thương khung Dave, brief đợt 9 | gd-economy |
| 2026-11-20 | Đợt 4: β 0,40 (log 70), mục tiêu nhóm 4 là 60 đến 75% (log 69), luật 12 theo K25, mục tiêu sống so với hạ 1,2 đến 2 lần, bỏ hai câu hỏi đã chốt | GDM | gd-economy |
| 2026-11-20 | QA GD-031 vòng 2 ĐẠT, sửa 7 lỗi nhẹ: chạy lại theo sim chuyến mới, hàng β và hàng kiện trùng ở Balance Sheet, điểm tự quyết 5 | gd-qa | gd-economy |
| 2026-11-20 | Sàn ngày truyện bản cuối 7, 5, 8, 3, 3 (gd-story sau QA vòng 2). Phương án hạ sàn còn 6, 4, 6, 3, 3 | gd-story | gd-economy |
| 2026-11-20 | Bảng PROCESSING bỏ số túi và Oxy thang cũ, trỏ về bảng Sức mạnh. a Vành đai ngoài 0,30 (gd-world) | QA GD-031 lỗi 7, gd-world | gd-economy |
| 2026-11-20 | gd-items thêm kiện chương 4 (CGO-411) và 5 (CGO-511). β 0,40 | gd-items | gd-economy |
| 2026-11-20 | Sàn ngày truyện chương 5 đổi 4 thành 3 (gd-story đính chính). Thêm số đo khi hạ sàn còn 21 ngày | gd-story | gd-economy |
| 2026-11-20 | gd-items đổi cỡ kiện chương 1 tới 3. Sim luôn chặn thu một giờ giao thương theo sức chở giờ giao thương, β 0,30 | gd-items, QA GD-031 | gd-economy |
| 2026-11-20 | Đổi sang ID khoang chính của gd-quan (KH07-C2, KH05-C2, KHxx-C3) | gd-quan | gd-economy |
| 2026-11-20 | Thêm sàn ngày truyện của gd-story vào điều kiện qua chương. Luật lồng con nuôi (M5 của gd-items). Đọc vat-pham.md mới | gd-story, gd-items | gd-economy |
| 2026-11-20 | Sửa theo QA GD-031 vòng 1: cảng mở ngày 4, T-VO không chặn chương, bảng 3.2 dựng từ bảng UPG của gd-items theo ID, bỏ UPG-PRY, đủ BPR-103, 105, 106, bỏ hệ số tàu không nguồn, công thức chia 0,9, số cứng vào tham số, đọc sim giờ giao thương mới, cỡ kiện là lỗi chặn chờ gd-items, β 0,45, thêm tiêu chí đo được và đoạn vòng tiền, đánh lại số mục 8 | gd-qa GD-031 | gd-economy |
| 2026-11-20 | Sửa theo QA GD-031 qua gd-quan: bảng 3.5 chỉ còn ngưỡng đã nhận và sim dùng đúng số đó, thêm giá lồng sống theo loài, ghi cách tính thưởng | QA lỗi 18, 27 | gd-economy |
| 2026-11-20 | Chạy lại theo sim chuyến 04:11 (k(N) theo dải lần cuối). Thêm độ dài một ngày theo khung mục 9 sửa lần 4, ghi nguồn K22, K23 | GDM | gd-economy |
| 2026-11-20 | Đọc tỉ lệ mỗi người theo số người từ sim chuyến gd-tech. k(N) theo dải của gd-world | Tin gd-tech, gd-world | gd-economy |
| 2026-11-20 | Đợt 2b: áp thang túi và bình GDM chốt, β 0,60, giờ mục tiêu chương 1 là 1,25. Đọc phút và GTĐ chuyến từ sim chuyến gd-tech theo cột Bình. Thay mục tiêu Tally từ giờ giao thương bằng mục tiêu thưởng 15 đến 25% | GDM log 54 tới 57 | gd-economy |
| 2026-11-20 | gd-quan tách hệ số kiện co-op: 0,6 ở chương 1 và 2, 0,4 ở chương 3 tới 5. Sim dùng đúng bảng này | Tin của gd-quan | gd-economy |
| 2026-11-20 | Quy mô đơn co-op của gd-quan đổi 0,4 lên 0,6 mỗi người thêm. Nhóm 4 xong game đổi 2 điểm (số lúc đó, số hiện hành ở mục 6b). Đọc cột vật tiêu hao mới của SPECIES | Tin của gd-quan, gd-items | gd-economy |
| 2026-11-20 | gd-quan nhận ngưỡng Hạng, điểm theo quy mô đơn, ENG theo Hạng. Quy mô đơn theo phương án B | Trả lời của gd-quan | gd-economy |
| 2026-11-20 | Chạy lại với vat-pham.md mới (Lưới cuộn 10 mỗi mẻ, cổng sống trên hạ). Thêm mục 8.6 thử trước túi nhân 3 | gd-items và gd-combat sửa ở 1b, gd-world đề xuất túi | gd-economy |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID. Số chuyển từ thân luật xuống: tip tối đa demo đề xuất 30% rồi GDM hạ 25% (đợt 9 vòng 2). Trước đợt 9 giá thùng sát nhau 48 tới 56, sim giờ giao thương GD-054 đo chênh tối đa 13%, giữ hàng cho đơn đặt trước dưới 2,5%. Kịch bản tệ một người bản trước 19,5 giờ. Nhặt tay trước bản 1b của gd-items lợi gấp 2,5 | production/reports/2026-11-23-humanizer-gdd.md | gd-economy |
| 2026-11-23 | Sửa theo rà chéo nhóm A: bảng PROCESSING thêm Lồng mẫu ở chương 1, Máy quét xung về chương 2, 5 loài Vành đai ngoài (MVP làm 4). Xưởng cấp 2 là cổng của bộ đồ từ bậc 2, sim mua đúng cổng. Thêm dòng giá KH11-C3 khoang sinh quyển cấp 3 chương 3 (14700 Tally), gói KHxx-C3 chương 4 thành các khoang còn lại. Sim làm tròn Tally thu mỗi giờ giao thương về số nguyên. Chạy lại sim: chương 1 1,90 giờ, cả game 14,2 giờ | qa/2026-11-23-ra-cheo-A.md, GDM chốt | gd-economy |
| 2026-11-23 | Sửa theo QA GD-061 (log GDM 111, 113): sim mở giờ giao thương sớm nhất ngày 5, ngày sau khi cảng sửa xong, giờ giao thương đầu là giờ giao thương hướng dẫn 2 tàu Loose Bolt bán thùng phế liệu (tham số ngay_mo_cang_ch1, ca_day). Điểm cảng ghi "từ 2/3 kiên nhẫn trở lên". Chạy lại: chương 1 1,90 thành 2,29 giờ (không đạt mục tiêu, phương án ở mục 10), cả game 14,2 thành 14,6 giờ, nhóm 4 71% thành 68% | qa/GD-061-C.md, log GDM 111, 113 | gd-economy |
| 2026-11-23 | Lead chốt hạ giờ ngân sách chương 1 từ 1,25 xuống 0,8 (DECISIONS game 2026-11-23). Ngân sách chương 1 7750 thành 4950: Bình Oxy và Túi đồ bậc 1 1450 thành 930, Bộ đẩy bậc 1 1000 thành 650, Dụng cụ khai thác và Lao từ bậc 2 440 thành 280, Van tiết lưu 2900 thành 1850. Chạy lại: chương 1 2,29 thành 1,77 giờ (đạt), cả game 14,6 thành 14,2 giờ, nhóm 4 68% thành 70%. Ngưỡng Hạng cảng giữ nguyên | DECISIONS game, GD-067 | gd-economy |
| 2026-12-23 | Đợt 14: viết lại theo gói bàn giao 22/12. Bỏ giá theo thùng, kiện và 5 bậc giá, độ gọi, tip theo món mê, đơn đặt trước, bơm khí, hệ số ngân sách 0,54, sàn số ngày, cổng Hạng cảng cho ENG-101 đến 104, UPG-RACK, UPG-HAR, UPG-MIN, UPG-NET, chế qua đêm, giá chương 2 đến 5, mọi bảng số của sim cũ. Thêm mô hình ba chỗ dùng vật liệu và hai hướng dùng Tally, bảng chi phí bắt buộc và tùy chọn của chương 1, van 1.850 thành 2.000 (PROTOTYPE), Suit có mốc ở chương 1, giá theo họ và phẩm cấp (TBD-C1-04), phép ước lượng của gói đã tính lại, RP lên xuống với Current và Highest, yêu cầu cho sim mới. Lịch sử đổi từng số ở tab Balance Sheet | GD-SRC-01, D-ECO-01 đến 04, D-C1-17, D-C1-19, D-TRADE-30 đến 32 | gd-economy |
| 2026-12-23 | GD-087: điền số thử chương 1 theo `config/chuong-1/`, chạy sim. Nhãn PROPOSED | Lead duyệt 11 đề xuất đợt 14 | GDM |
| 2026-12-24 | Chép lại số sim chương 1 theo map 6 x 4 chunk và mật độ theo khu (3.4, Hiện hành, câu hỏi 1). Không đổi giá, không đổi luật | GDM duyệt mật độ theo khu, `map.md` mục 8 | gd-world |
| 2026-12-24 | Chép lại số sim chương 1 theo map 12 x 8 chunk (3.4, Hiện hành, câu hỏi 1). Không đổi giá, không đổi luật | `map.md` mục 8 | gd-world |
| 2026-12-24 | Chép lại số sim chương 1 trên map dáng A, mật độ đợt 26 (3.4, Hiện hành). Không đổi giá, không đổi luật | `tools/ket-qua/sim-chuong-1.md` | gd-tech |
| 2026-12-25 | GD-116: số nâng cấp Plasma Rifle theo dáng bắn tỉa. Giá không đổi | `config/chuong-1/EquipmentLevelStats.csv` | gd-combat |
| 2026-12-29 | GD-166: giá sửa Khoang neo 14, 6, 1 thành 6, 4, 1. Xưởng và Cảng đổi bớt Mảnh vỏ sang Dây cáp, Quặng. Bình Oxy ở Shop 80 thành 35, Tikko bán 1 bình mỗi tối. Trần bán tạm 3 suất. Tách điều kiện mở sau đơn đầu. Van giữ 2.000 | `briefs/dot68-onboarding-ban-som.md`, `sim/chuong-1.mjs` | gd-economy |
| 2026-12-29 | Chép lại số sim theo map theo ngày và Driftlife thưa gần trạm (3.4, Hiện hành). Tài nguyên sinh lại theo ngày. Chưa đổi giá, có đề xuất ở 3.4 | GD-176, GD-177, `tools/ket-qua/sim-chuong-1.md` | gd-economy |
| 2026-12-29 | GD-183: chép số sim của bộ bản 148 (bảy món, Oxy theo quãng cách). Thử thêm Quặng, Mảnh vỏ và đổi trọng số node, không đạt đích nên không đổi. Chấp nhận chương dài hơn | Lead giữ đồ sửa trạm, bản in cũ ở commit 394339ff | gd-economy |
| 2026-12-29 | Chạy lại sim với 285 Oxy lúc vào phòng Scrapmaw, thay số tính theo 255. Tách cột bản 148 và dự kiến 149. Quặng +25% ở khu Gần và Giữa vào 149, thay kết luận "không đạt đích" ở dòng trên | GDM duyệt 2026-12-29, gd-combat sửa `sim/scrapmaw.mjs` | gd-economy |
| 2026-12-30 | Sim bốc từ 150 map thật của game thay vì tự rải. Thay mọi số sim ở 3.4 và Hiện hành, giữ bảng trước và sau. Không đổi map hay giá | GDM giao GD-183, bảng đếm khớp gd-world, `tools/xuat-map-sim.mjs` | gd-economy |
