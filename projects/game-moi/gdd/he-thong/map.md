# GDD hệ thống: Map, khám phá, hazard, ngày và đêm, map nhánh

Project: game-moi (The Novent) | Vai giữ: gd-world | Trạng thái: hiện hành từ 2026-12-23 | Nguồn: `../00-khung-game.md` (K4 đến K8, K22, K28, K29, C8), `config/DecisionRegister.csv`, gói 22/12 mục Expedition và Chapter 1, CFG-03

## Tóm tắt

Bãi vỡ của tàu mẹ, tên là The Wake, là nơi mọi Expedition diễn ra. Người chơi rời Station Ember, qua Recovery Corridor rồi đi sâu dần vào các dải nối tiếp. Khung định hướng luôn đứng yên: trạm, hành lang về, Ember Doorstep, Station Cinder. Địa hình, tài nguyên, Driftlife và hazard quanh khung đó đổi mỗi ngày. Người chơi quen đường nhưng không thuộc lòng nội dung. Truyện, người sống sót và boss nằm trong map nhánh dựng tay.

MVP có một dải là Vành đai ngoài, chia ba khu Gần, Giữa, Xa, và một map nhánh là Station Cinder.

## Hiện hành

| Mục | Giá trị | Nhãn |
|---|---|---|
| Cấu trúc | Station Ember, Recovery Corridor, Ember Fringe, Shepherd Belt, Glass Nebula, nối tiếp theo độ xa | LOCKED D-EXP-45 |
| Khung cố định, nội dung đổi | Anchored Procedural Map, ghép chunk | LOCKED D-EXP-48 |
| Nhịp đổi map | Mỗi ngày một map, mọi chuyến trong ngày dùng chung. Đồ đã lấy thì hết tới sáng hôm sau (mục 2.9.1) | LOCKED nhịp theo ngày (Lead 2026-12-29), chi tiết PROPOSED |
| Chunk | Đơn vị kỹ thuật, không lộ thành phòng nối cửa | LOCKED D-EXP-47 |
| Khu trong Vành đai ngoài | Gần, Giữa, Xa, mỗi khu một phân bố | LOCKED D-C1-06 |
| Vị trí Cinder | Cố định trong khu Giữa | PROPOSED I-C1-01 |
| Lưới ô | 12 cột x 14 hàng, mỗi ô 40 x 24 u, chỉ dùng 144 ô nằm trong hình (mục 3.4, 3.11) | PROPOSED, I-C1-01 |
| Hình dáng Vành đai ngoài | Ba vũng nối bằng hẻm, tám vùng, bốn hẻm, mười ngách, viền cố định (mục 2.14, 3.11). | LOCKED hình dáng chung (Lead 2026-12-24), số đo PROPOSED |
| Cụm mốc lớn | 5 cụm: 1 ở Gần, 2 ở Giữa, 2 ở Xa. Đứng cố định (mục 2.14) | PROPOSED |
| Lối thoát | Recovery Corridor dọc rìa gần, hoặc Recall Beacon | LOCKED D-EXP-08, D-EXP-45, D-EXP-58 |
| Bản đồ | Minimap, World Map, Fog of War chỉ trên UI | LOCKED D-EXP-49 |
| Càng xa trạm | Oxy hao nhanh hơn, tối hơn (mục 3.2) | LOCKED, Lead 2026-12-29 (GD-179), từ bản 148 |
| Hazard | Luôn có đường né và có cơ hội đi kèm | LOCKED D-EXP-52, D-EXP-53 |
| Hazard MVP | Mảnh trôi, Cáp chập, Ống xì | PROPOSED I-C1-02 |
| Chuyến đầu | Map chọn sẵn, đồ rơi cố định đủ sửa Khoang hãm xoay, áp cho tới khi sửa xong (mục 2.4.1) | PROPOSED (GD-166) |
| Ban đêm | Cùng 4 loài, đổi phân bố, không quest bắt buộc | LOCKED D-EXP-54, D-C1-07, D-C1-08 |
| Station Cinder | Một map dựng tay, ba khu mở tuần tự | LOCKED D-C1-05 |
| Mật độ, tỷ lệ loài, số lượng | Có số thử cho Vành đai ngoài ban ngày, thưa ở Gần và Giữa, dày ở Xa, bảng ở mục 3.6 | PROPOSED, còn lại TBD-08 |
| Kết quả đo | 3,9 đến 5,8 phút một chuyến ở chương 1, một người, ban ngày. Quãng không gặp thứ đáng dừng dài 5,7 giây ở P90, dưới mốc 8. Chưa đạt: bay gần thì túi đầy kết thúc gần hết số chuyến (D-EXP-67), người giỏi bay gần chỉ 3,9 phút, dưới mốc 4, và người tham thất bại 8% khi bay gần, 51% khi nhắm xa, mốc 15 đến 40% (mục 8.1, 8.2) | Phép tính trên mô hình, `sim/chuong-1.mjs` và `tools/kiem-map-dang-a.mjs` |

## Danh mục

| Mã | Loại | Tên | Ghi chú | Nhãn |
|---|---|---|---|---|
| Z1 | Dải | Vành đai ngoài, Ember Fringe | Mở từ đầu chương 1. Môi trường E0 | MVP |
| Z2 | Dải | Vành đai trong, Shepherd Belt | Mở khi đóng chương 1. Môi trường E1 | Sau MVP |
| Z3 | Dải | Vùng trung tâm, Glass Nebula | Mở khi đóng chương 2. Môi trường E2 | Sau MVP |
| E0 | Môi trường | Chân không sạch / Clear Vacuum | Không cần cấp Suit | MVP |
| E1 | Môi trường | Lạnh sâu / Deep Cold | Hợp với Suit cấp 1 | Sau MVP |
| E2 | Môi trường | Bức xạ tinh vân / Nebula Radiation | Hợp với Suit cấp 2 | Sau MVP |
| E3 | Môi trường | Lõi rò / Core Leak | Hợp với Suit cấp 3. Chỉ trong Cradle Interior và Warden Rig | Sau MVP |
| R0 | Ranh | Rạn vụn / Shatterline | Bức tường mảnh vỡ dày 8 u chặn dải chưa mở | MVP |
| H01 | Hazard | Mảnh trôi / Drifting Debris | HazardType MovingDebris | MVP |
| H02 | Hazard | Cáp chập / Live Cable | HazardType ElectricCable | MVP |
| H03 | Hazard | Ống xì / Vent Jet | HazardType Vent | MVP |
| H04 | Hazard | Dòng đá vụn / Rubble Stream | Vành đai trong trở đi | Sau MVP |
| H05 | Hazard | Băng nứt / Cracking Ice | Vành đai trong | Sau MVP |
| H06 | Hazard | Dòng trôi / Drift Current | Vành đai trong trở đi | Sau MVP |
| H07 | Hazard | Bùng tinh vân / Glassflare | Vùng trung tâm | Sau MVP |
| H08 | Hazard | Vùng nhiễu / Dead Air | Vùng trung tâm | Sau MVP |
| H09 | Hazard | Hàng rào cắt / Warden Cutline | Vùng trung tâm, từ chương 3 | Sau MVP |
| N1 | Map nhánh | Station Cinder (xác Seed Station) | Vành đai ngoài, chương 1. Ingrid (Kỹ sư), Linh (Thông dịch viên), boss BS-1 | MVP |
| N2 | Map nhánh | Station Wick (xác Seed Station) | Vành đai trong, chương 2. Rafa (Hoa tiêu) | Sau MVP |
| N3 | Map nhánh | Station Lantern (trạm còn người) | Vành đai trong, chương 2. Amara (Nhà sinh học), boss BS-2 | Sau MVP |
| N4 | Map nhánh | Veyl Waypost | Vùng trung tâm, chương 3 đến 5. Yusuf (Trưởng cảng), nơi cứu Sevra Ilvane, căn cứ The Hearth | Sau MVP |
| N5 | Map nhánh | The Raft (nơi ở của The Remainers) | Vùng trung tâm, chương 3 | Sau MVP |
| N6 | Map nhánh | Station Flint (xác Seed Station) | Vùng trung tâm, chương 3. Boss BS-3 | Sau MVP |
| N7 | Map nhánh | Cradle Interior | Vùng trung tâm, chương 4. Boss BS-4 | Sau MVP |
| N8 | Map nhánh | Warden Rig | Vùng trung tâm, chương 5. Boss BS-5 | Sau MVP |
| A01 | Địa danh | Ember Doorstep | Chunk cố định sát trạm | MVP |
| A02 | Địa danh | Lantern Outer Ring, Lantern Berth, Lantern Core | Ba khu của Station Lantern | Sau MVP |
| A03 | Địa danh | Waypost Outer Ring, Waypost Concourse, The Hearth | Ba khu của Veyl Waypost | Sau MVP |
| A04 | Địa danh | Broken Hold, Cryo Deck, Engine Core, Bridge Archive | Bốn khu của Cradle Interior | Sau MVP |
| A05 | Địa danh | Rig Landing, Holding Pens, Command Deck, Data Core | Bốn khu của Warden Rig | Sau MVP |
| SP-R | Marker | Tài nguyên (MarkerType Resource) | Node và container, gd-items cấp | MVP |
| SP-D | Marker | Driftlife (Creature) | Loài và kiểu sinh, gd-combat cấp | MVP |
| SP-H | Marker | Hazard (Hazard) | gd-world | MVP |
| SP-B | Marker | Recall Beacon (Beacon) | gd-world | MVP |
| SP-P | Marker | POI đặc biệt (POI) | Xác hiếm, kho tiếp tế | MVP |
| SP-O | Marker | Emergency Oxygen Cache (Cache) | Luật hồi Oxy ở `nguoi-choi.md` mục 2.2 | MVP |
| SP-E | Marker | Trang bị, Blueprint tìm thấy ngoài map (Equipment) | Nội dung do gd-items cấp, TBD-13 | MVP |
| SP-L | Landmark | Lối vào map nhánh | Cố định | MVP |
| SP-W | Marker | Đơn vị The Wardens | Từ chương 3, gd-combat cấp | Sau MVP |

SP-P, SP-O, SP-E là mã mới, đặt để khớp `MarkerType` của CFG-03 (PROPOSED).

## 1. Mục đích và cảm giác

Người chơi phải thấy hai điều cùng lúc: "tôi biết nhà ở đâu" và "tôi không biết phía trước có gì". Khung cố định lo điều thứ nhất, nội dung đổi mỗi ngày lo điều thứ hai.

Bốn câu hỏi người chơi tự hỏi trong một chuyến:
1. Đi sâu tới đâu. Khu Gần dễ về nhưng ít thứ giá trị. Khu Xa ngược lại.
2. Đi đường thẳng qua hazard hay vòng tránh nó.
3. Về lúc nào và về bằng lối nào: quay lại Recovery Corridor, tới Beacon đã thấy, hay liều đi tìm Beacon.
4. Dùng pha này để khai thác bãi vỡ hay vào Cinder làm tiếp truyện.

Một phút đầu của chuyến đầu tiên: người chơi trôi ra khỏi cửa khí vào Ember Doorstep. Chỗ này không có hazard, không có loài tấn công. Phế liệu trôi trong tầm tay, món này dẫn mắt tới món kia (mục 2.4.1). Phía xa có một vỏ xác lớn nháy đèn, đó là Cinder.

- Pillar: CP1 (khung quen, nội dung lạ, vùng mở theo truyện) và CP2 (đi sâu thì được nhiều nhưng khó về).
- Không làm: chỉ đường tự động, đánh dấu tài nguyên, vùng mới chỉ khác màu. Dấu chỉ hướng về khi Oxy từ 50% (HUD-23, GD-208) chỉ hướng thẳng, không vẽ đường.

## 2. Luật

### 2.1 Cấu trúc The Wake

```mermaid
flowchart LR
  S["Station Ember"] --> RC["Recovery Corridor, dọc rìa gần"]
  RC --> G["Gần"]
  subgraph Z1["Vành đai ngoài, Ember Fringe (MVP)"]
    G --> M["Giữa, có lối vào Cinder cố định"]
    M --> X["Xa"]
  end
  X -->|"đóng chương 1"| Z2["Vành đai trong, Shepherd Belt (Sau MVP)"]
  Z2 -->|"đóng chương 2"| Z3["Vùng trung tâm, Glass Nebula (Sau MVP)"]
  M -.-> C["Map nhánh Station Cinder"]
```

1. The Wake là các dải nối tiếp theo độ xa so với trạm. Càng xa càng nhiều cơ hội và rủi ro. Mở dải mới không làm dải cũ hết giá trị (LOCKED D-EXP-45, phần giá trị dải cũ là REFERENCE từ gói Expedition mục 7).
2. Mọi thứ diễn ra trên một mặt phẳng: mặt XZ của Unity ở Y = 0. Không có di chuyển lên xuống (LOCKED D-EXP-45). Đông là +X, hiện ra hướng lên phải màn hình, là hướng đi xa trạm. Bắc là +Z, hướng lên trái.
3. Vành đai ngoài chia ba khu theo độ xa: Gần, Giữa, Xa. Mỗi khu có phân bố tài nguyên, sinh vật và rủi ro riêng, và bên trong một khu vẫn có chỗ dày chỗ thưa. Không tài nguyên hay loài nào bị khóa riêng cho một khu (LOCKED D-C1-06).
4. Ranh giữa Gần, Giữa, Xa không có tường hay cửa. Người chơi nhận ra qua mật độ xác, thứ gặp được và tên khu trên bản đồ (PROPOSED).

| Khu | Người chơi cảm thấy | Có gì nhiều | Nhãn |
|---|---|---|---|
| Gần | Dễ thở, ngoái lại là thấy trạm | Phế liệu rời, container, Driftmoth, Skitter Ray | REFERENCE, gói Chapter 1 mục Map |
| Giữa | Đông đúc, nhiều lối vòng quanh xác tàu | Khoáng, cáp, băng, các loài trộn nhau, lối vào Cinder | REFERENCE, như trên |
| Xa | Thứ quý nằm cạnh thứ nguy hiểm, đường về dài | Tài nguyên và POI giá trị, Sting Krill, Arc Eel | REFERENCE, như trên |

5. Thứ luôn đứng yên (Permanent Landmark): Station Ember, Recovery Corridor, Ember Doorstep, lối vào Station Cinder. Thứ đổi mỗi ngày: địa hình quanh các mốc đó, tài nguyên, Driftlife, hazard, POI, Beacon (LOCKED D-EXP-48, nhịp đổi theo ngày do Lead chốt 2026-12-29, mục 2.9.1). Viền map, xác tàu lớn ở bờ và năm cụm mốc lớn cũng đứng yên, danh sách ở mục 2.14 (PROPOSED).
6. Chunk là khối dựng tay để ghép map. Người chơi không được nhận ra chunk. Ở chỗ hai chunk giáp nhau không đặt cửa, gờ, tường hay đường kẻ. Phía bị chặn là một mảng xác, cụm thiên thạch hay đám mảnh vỡ tự nhiên, nằm vắt qua ranh hai chunk (LOCKED D-EXP-47, cách che mối nối là PROPOSED).
7. Rìa map có hai kiểu, bờ đặc và viền mở, theo mục 2.14 (PROPOSED). Cả hai không làm mất Oxy.

Ví dụ: "Hôm qua sau Ember Doorstep là một khoảng trống. Hôm nay là một thân tàu gãy đôi, tôi phải luồn qua giữa. Nhưng Cinder vẫn ở phía trên bên phải, nên tôi biết mình đang ở đâu."

### 2.2 Dải, mở dải và môi trường

1. Truyện mở lối tới dải mới. Trang bị chỉ quyết định người chơi sống sót và khai thác tốt tới đâu. Dải đã mở thì vào được dù trang bị yếu (LOCKED D-EXP-46).
2. Vành đai ngoài mở từ đầu. Vành đai trong mở ở mốc C1.9, Vùng trung tâm mở ở mốc C2.8. Định nghĩa mốc ở [cot-truyen.md](cot-truyen.md).
3. Dải chưa mở bị Rạn vụn chặn: bức tường mảnh vỡ dày, không dụng cụ nào phá được. Khi truyện mở dải, Rạn vụn có một khe đi qua. Phần còn lại giữ làm cảnh (REFERENCE).
4. Mỗi dải có một môi trường. Suit chưa đủ cấp thì Oxy hao nhanh hơn, theo `BaseOxyMultiplier` ở mục 3.2. Hệ số áp theo chỗ từng người đang đứng, đổi ngay khi qua ranh. Vành đai ngoài không có hệ số này (REFERENCE, Sau MVP cho E1 đến E3).
5. Tài nguyên và sinh vật của mỗi dải có nhóm riêng, để dải mới luôn có thứ mới. Danh sách ở [vat-pham.md](vat-pham.md) và [combat-driftlife.md](combat-driftlife.md) (REFERENCE).

### 2.3 Hazard

1. Kích hoạt: hazard chỉ có ở marker SP-H trong chunk hoặc ở vị trí dựng tay trong map nhánh.
2. Mỗi hazard phải đủ hai mặt: cản đường và cho cơ hội (LOCKED D-EXP-52). Hazard chỉ gây phiền mà không có mặt lợi thì không đưa vào game.
3. Hazard được phép nằm trên đường chính, nhưng luôn có cách né hợp lệ không mất Oxy: đi vòng, chờ nhịp tắt hoặc nấp (LOCKED D-EXP-53). Lối né phải đủ rộng thật cho người chơi đang bay. Tool kiểm bằng khoảng hở vật lý, không chỉ bằng đường nối trên sơ đồ.
4. Hazard gây hại luôn báo trước bằng hình và tiếng. Thời gian báo tối thiểu là 1 giây, tính từ lúc người chơi thấy được tín hiệu (REFERENCE).
5. Hazard có thể lao tới từ ngoài màn thì có chỉ báo ở mép màn hình trước khi nó vào khung hình (REFERENCE, MVP là H01).
6. Trúng hazard thì trừ Oxy và có thể bị đẩy. Mảnh trôi hất một lần lúc trúng, hướng ra xa tâm mảnh. Ống xì đẩy liên tục khi người chơi còn ở trong luồng và không tính là trúng đòn, nên không hủy thao tác đang giữ. Bị đẩy ra ngoài bán kính hủy của thao tác thì vẫn hủy (PROPOSED). Oxy về 0 thì theo luật thất bại và Ngạt ở [nguoi-choi.md](nguoi-choi.md) mục 2.3.
7. Trúng ai thì trừ người đó. Driftlife cũng trúng Mảnh trôi (REFERENCE), nên người chơi dụ được sinh vật vào đường trôi.
8. Không đặt hazard ở Ember Doorstep, trong Recovery Corridor và quanh Recall Beacon (REFERENCE, bán kính ở mục 3.7).

Ba hazard của MVP (PROPOSED I-C1-02):

| Hazard | Cản trở | Cơ hội | Cách tránh | Báo trước |
|---|---|---|---|---|
| H01 Mảnh trôi | Khối đá hoặc xác trôi thẳng qua lối đi, va trúng mất Oxy và bị hất ra một lần | Va cả Driftlife. Dụ Sting Krill hay Arc Eel cắt ngang đường trôi để làm yếu chúng | Đi trước hoặc sau nó, nấp sau xác lớn | Vệt bụi phía trước, mũi tên ở mép màn hình |
| H02 Cáp chập | Tia điện bật tắt theo nhịp giữa hai đầu cáp | Container và Arc Eel hay ở cạnh cáp, nên nhìn thấy cáp là biết gần đó có đồ | Qua lúc tắt, hoặc đi vòng | Tia lửa nhỏ và tiếng rè tăng dần |
| H03 Ống xì | Luồng khí đẩy lệch hướng, đẩy ngược thì đi chậm | Bay xuôi luồng để đi nhanh mà không tốn Dash | Chờ lúc nghỉ, hoặc đi ngoài luồng | Hơi trắng rỉ ra trước khi xì |

Ví dụ: "Có một hòm máy nằm ngay cạnh sợi cáp đang phóng điện. Tôi đếm nhịp, tắt là lao vào, giữ phím mở, thấy tia lửa nhỏ thì lùi ra. Hai nhịp là xong."

Số từng hazard ở mục 3.5. Tất cả chờ greybox (TBD-09).

### 2.4 Điểm sinh và mật độ

1. Mỗi chunk đặt sẵn các marker. Marker ghi loại nội dung, tag môi trường và khoảng cách tối thiểu. Khi sinh map, máy chọn marker nào được dùng và đặt gì vào đó (LOCKED D-EXP-50).
2. Ngẫu nhiên có kiểm soát: mỗi nhóm nội dung có ngân sách riêng cho từng khu, và máy kiểm không để vùng trống quá lớn hay dồn hết vào một góc (LOCKED D-EXP-50, I-CFG-03). Ngân sách và độ phủ là TBD-08.
3. Bảy nhóm có ngân sách tách nhau: tài nguyên, Driftlife, hazard, POI, Beacon, Oxygen Cache, trang bị. Không nhóm nào lấy phần của nhóm khác.
4. Tài nguyên sinh một lần cho cả ngày, Driftlife sinh một lần cho ban ngày và một lần cho ban đêm. Đã lấy, đã bắt, đã chết thì trống tới sáng hôm sau. Ngày mới sinh lại đầy đủ, map không cạn dần qua các ngày (sửa REFERENCE K8, `RespawnWithinExpedition` = false giữ nguyên). Luật đủ ở mục 2.9.1.
5. Vật liệu bắt buộc để sửa Khoang hãm xoay và Xưởng phải lấy được bằng tay, Mining Drill hoặc container (LOCKED D-C1-16). Vì vậy khu Gần và Giữa luôn được bảo đảm ít nhất 8 SLV-102 và 10 SLV-104 cho cả ngày, tính chung hai khu (PROPOSED, `MinCount`). Mức này đủ cho bất kỳ một khoang bắt buộc nào sửa trọn trong ngày. Đo 1500 ngày, chỉ một ngày phải bù một hòm. Ít nhất có 13 SLV-102 và 10 SLV-104. Đếm và bù sau khi đã dời phần thưởng vào ngách. Bộ sinh thấy thiếu thì đổi node khác cùng khu, không thêm node. Không còn node nào đổi được thì dời một node dư sang chunk còn trống trong hai khu, tổng số node giữ nguyên. Số đo ở mục 8.
6. Loài có chỗ bám riêng chỉ sinh ở marker có đúng tag đó, ví dụ Arc Eel cần xác có điện hoặc cạnh Cáp chập. Tag do gd-combat cấp (REFERENCE). Máy chọn loài theo tỷ lệ của khu trước, rồi mới tìm marker có tag hợp. Làm ngược lại thì Arc Eel chiếm 24% ở khu Giữa thay vì 8%, vì marker xác có điện chỉ nhận một loài (PROPOSED).
7. Thứ quý đi cùng rủi ro: chunk Reward Area luôn có ít nhất một hazard hoặc một loài tấn công ở gần (REFERENCE). Khi chọn chunk để bật hazard, máy chỉ bốc trong các chunk có marker SP-H dùng được, tức còn chỗ đặt cách Beacon ít nhất 8 u, tính tới mép vùng gây hại hoặc vùng đẩy. Với Mảnh trôi là mép của cả đường trôi. Chunk Reward Area được chọn trước. Hazard của cụm mốc luôn bật và không tính vào tỷ lệ chunk có hazard (PROPOSED).
8. Mảnh vỡ trôi SLV-101, thứ nhặt bằng tay, chiếm tối đa 25% marker tài nguyên của một chunk để người chơi còn lý do dùng dụng cụ (REFERENCE). Ember Doorstep là ngoại lệ: luôn có 6 SLV-101 cho người mới có việc làm ngay. Node khai thác đứng thành cụm 2 đến 3 node trong 4 u (REFERENCE).
9. Cụm mốc lớn có nội dung cố định theo `config/chuong-1/SpawnEntry.csv`. Không nhân hệ số khu và không rải thêm (PROPOSED).
10. Không con Driftlife nào sinh trong vật cản hay cách vật cản dưới 1 u tính từ mép thân. Marker sát vật cản thì dời sang chỗ thoáng trong 4 u, giữ tag (PROPOSED, `SpawnRules.CreatureObstacleClearance`).
11. Rải dọc đường bay chính trước: cứ 20 u một chỗ, chưa có nhóm nào gần thì đặt một nhóm lệch đường 3 đến 6,5 u. Số nhóm lấy từ phần của khu, không thêm. Phần còn lại đặt ở marker, ưu tiên chỗ xa các nhóm đã có (PROPOSED, `CreatureRouteSpacing`, `CreatureRouteFillRatio`, `CreatureRouteOffset`, `CreatureSpreadCandidates`).
12. Nhóm bến: một nhóm Driftmoth luôn ở 44 đến 48 u quanh cửa khí, lệch không quá 40 độ so với hướng đông, là hướng người mới đi tiếp. Nhóm này không bị bớt theo ý 13, để người chơi sau khi sửa Khoang hãm xoay có con mà học bắt ([combat-driftlife.md](combat-driftlife.md) luật 45a). Loài tấn công cách cửa khí ít nhất 40 u (PROPOSED, `EmberCreatureDistance`, `AttackerMinDistanceFromEmber`).
13. Quanh điểm xuất phát không có Driftlife (LOCKED, Lead 2026-12-31, GD-215, thay mức tối đa hai nhóm của GD-177). Trong 40 u quanh cửa khí không có con nào, loài nào cũng vậy, ngày và đêm. Con ở ngoài cũng không bơi vào: vòng 40 u chặn Driftlife như ranh Recovery Corridor, kể cả khi đang đuổi hay đang chạy trốn. Con đang bị Tether giữ thì được kéo qua. Đàn hình ở lớp sâu (`do-sau-thi-giac.md`) không sinh khi người chơi cách cửa khí dưới 40 u (PROPOSED). Từ 40 u trở ra tới hết khu Gần, số nhóm tăng dần theo đường thẳng: ở 40 u gần như không có, ở 95 u còn một nửa, tới 150 u thì đủ như cũ (số PROPOSED ở `SpawnRules`). Đặt đủ Driftlife rồi mới bớt, nên khu Giữa, khu Xa, quặng và hòm không đổi.
    - Vừa ra không thấy con nào: góc xa nhất của khung hình cách người chơi 13 u trên máy tính 16:9, 19 u trên màn rộng 3:1, 14 u trên điện thoại. 40 u còn dư ít nhất 21 u.
    - Chuyến đầu đi xa nhất 31 u (2.4.1) nên không gặp Driftlife. Bài bắt dạy sau đó, ở nhóm bến của ý 12.

Khác biệt giữa các ngày phải đến từ loại nội dung và vị trí. Không tăng mật độ chỉ để kéo dài chuyến: Oxy và Cargo thay nhau làm giới hạn tùy hoạt động (LOCKED D-EXP-67).

#### 2.4.1 Chuyến đầu

Một chuyến ngắn, có dẫn, nhặt đồ trên đường là đủ sửa Khoang hãm xoay (GD-166). Bảng chỗ đặt ở `config/chuong-1/FirstTripNode.csv`. Kiểm bằng `tools/kiem-chuyen-dau.mjs`. Cả mục này PROPOSED.

1. **Khi nào áp.** Mọi chuyến bay khi Khoang hãm xoay còn hỏng đều dùng cùng một map, seed `SEED_DAU` (đang là 47), với cùng bộ đồ bảo đảm. Chuyến đầu thua hoặc về thiếu đồ thì chuyến sau vẫn đủ. Khoang hãm xoay sửa xong thì từ chuyến kế tiếp dùng map của ngày (mục 2.9.1). Map chuyến đầu không cạn: chuyến nào cũng đủ đồ như mới.
2. **Đường đi.** Một vòng 73 u quanh cửa khí, xa nhất 31 u: ra khỏi cửa khí, qua hai vòng sáng dẫn đường ở (12, 36) và (19, 36), chỉ cần bay qua, không phải dừng trong vòng (phanh đã bỏ, GD-172), gom phế liệu ở bến, vòng xuống phía nam qua node khoan và hai hòm, rồi vào Recovery Corridor ở (-3, 5,5). Từ chỗ thứ tư trở đi, hai chỗ liền nhau cách không quá 8 u, nên đứng chỗ này thấy chỗ kế tiếp.
3. **Đồ rơi cố định**, không bốc thăm theo bảng rơi:

| Thứ tự | Vật | x, y (u) | Rơi ra |
|---|---|---|---|
| 1 | Phế liệu rời | 6, 35 | 2 RES-101 |
| 2 | Phế liệu rời | 9, 34 | 2 RES-102 |
| 3 | Phế liệu rời | 8,5, 37 | 2 RES-101 |
| 4 | Phế liệu rời | 20, 33 | 2 RES-101 |
| 5 | Phế liệu rời | 22,5, 34,5 | 2 RES-101 |
| 6 | Phế liệu rời | 22,5, 31,5 | 2 RES-101 |
| 7 | Phế liệu rời | 24,5, 26 | 2 RES-102, 1 RES-104 |
| 8 | Node khoan SLV-102 | 22,5, 20,5 | 2 RES-103 |
| 9 | Phế liệu rời | 18,5, 16 | 2 RES-101 |
| 10 | Hòm SLV-104 | 14,2, 12,6 | 2 RES-101, 2 RES-102, 1 RES-104 |
| 11 | Phế liệu rời | 9,5, 9 | 2 RES-102, 1 RES-104 |
| 12 | Hòm SLV-104 | 5, 5,5 | 2 RES-101, 2 RES-102, 1 RES-104 |

4. **Nhặt sót vẫn đủ.** Bỏ sót 3 trong 11 chỗ nhặt, kể cả 3 chỗ xấu nhất, vẫn còn 10 RES-101, 4 RES-102, 1 RES-104. Đây là trần cho giá sửa Khoang hãm xoay, giá hiện tại 6, 4, 1. Node khoan chỉ để học khoan, giá sửa vòi hãm không được cần RES-103.
5. **Dấu hướng** chỉ tới chỗ chưa nhặt kế tiếp. Đủ đồ sửa vòi hãm và đã mở hòm đầu (chỗ 10) thì chuyển sang chỉ Recovery Corridor, kể cả khi còn chỗ chưa nhặt. Với giá hiện tại, tới chỗ 7 đã có thể đủ đồ, nên phải chờ hòm đầu để không bỏ qua bài khoan và bài mở hòm. Người chơi muốn về sớm thì vẫn về được. Chưa đủ mà đã hết đường thì chỉ về chỗ sót gần nhất. Oxy còn 50% thì luôn chỉ đường về.
6. **An toàn.** Không loài tấn công trong 40 u quanh đường, không hazard trong 14 u. Không có Driftlife nào trên đường này (mục 2.4 ý 13).
7. **Vật khác của map giữ nguyên.** Vật của map nằm trùng chỗ trong bảng thì bảng thay vào, không thêm món thứ hai.

Ví dụ: giá sửa vòi hãm là 6 RES-101. Người mới quên cả năm món RES-101 ở bến và không mở hòm đầu, nên mở xong hòm thứ hai còn thiếu 2, dấu hướng quay lại hòm đầu. Mở xong thì đủ, dấu chuyển sang hành lang ngay bên cạnh.

### 2.5 Lối về: Recovery Corridor và Recall Beacon

Chỉ có hai nơi thoát được (LOCKED D-EXP-08, D-EXP-45). Mỗi người trong nhóm được dùng lối khác nhau (LOCKED D-EXP-58). Thao tác, trạng thái sau khi thoát và luật loot ở [nguoi-choi.md](nguoi-choi.md) mục 2.10. File này giữ vị trí và hình dạng của hai lối.

1. Recovery Corridor chạy dọc toàn bộ rìa gần của bãi vỡ, từ đầu nam tới đầu bắc. Người chơi về được từ bất kỳ vị trí hợp lệ nào trong hành lang (LOCKED D-EXP-45).
2. Trong hành lang người chơi thấy lệnh Return to Station. Xác nhận xong có một cảnh chuyển ngắn: Recovery Shuttle do trạm điều khiển tới đón (PROPOSED, gói Expedition mục 7). Bay ngang qua hành lang mà không xác nhận thì không bị kéo về.
3. Mọi chunk ở cột sát hành lang đều mở phía hành lang. Không chunk nào biến hành lang thành một cửa duy nhất (PROPOSED).
4. Hành lang không có hazard, Driftlife hay tài nguyên, để không ai khai thác tại chỗ thoát (PROPOSED).
5. Recall Beacon là lối về từ vùng xa. Mỗi chuyến ở Vành đai ngoài có 3 Beacon: một ở nửa xa khu Giữa, hai ở khu Xa. Vị trí giữ cả ngày, sang ngày mới thì đổi (PROPOSED).
6. Beacon chưa thấy thì không hiện trên bản đồ. Tới gần thì cả nhóm cùng biết vị trí (LOCKED D-EXP-49, bán kính là REFERENCE).
7. Trong map nhánh, Beacon đứng cố định. Phòng boss luôn có một Beacon ở phía lối vào, ngoài phòng, để rút giữa trận (REFERENCE).

Ví dụ: "Tôi còn 60 Oxy, Cargo gần đầy. Hành lang ở xa, nhưng lúc nãy bạn tôi đã thấy một Beacon ngay sau cái xác tàu. Tôi rẽ về đó, còn bạn tôi quay về hành lang."

### 2.6 Skiff (Sau MVP, REFERENCE)

1. Skiff mở khi Hoa tiêu đã về trạm và bến Skiff đã sửa. Nó đưa cả nhóm tới thẳng cửa một map nhánh đã từng vào.
2. Chuyến Skiff dùng một pha như Expedition thường (K22). Mọi người Ready mới đi (LOCKED D-EXP-65).
3. Oxy không hao trong cảnh đi. Nhóm chỉ vào map nhánh đó, không bay ra The Wake.
4. Khi đi bằng Skiff, cửa vào map nhánh là lối về cố định của chuyến. Đây là lối thoát thứ ba bên cạnh hai lối ở mục 2.5, nên phải hỏi lại Lead khi mở chương 2 (mục 10).
5. Warden Rig không có lối vào trên The Wake. Skiff tới thẳng đó sau mốc C4.7, dù nhóm chưa từng vào.

### 2.7 Map nhánh

1. Map nhánh dựng tay, bố cục không đổi. Người sống sót, manh mối, vật nhiệm vụ và boss chỉ nằm ở đây (LOCKED D-C1-05, K7).
2. Vào bằng lối cố định trên The Wake, có màn chuyển cảnh ngắn. Truyện quyết định lúc nào cửa mở. Trước đó người chơi vẫn thấy xác nhưng cửa đóng.
3. Map nhánh nhớ tiến trình giữa các chuyến: cửa đã mở, boss đã hạ, vật đã lấy, buồng đã cứu. Tài nguyên và Driftlife thường trong nhánh sinh lại mỗi ngày (sửa REFERENCE K7, mục 2.9.1).
4. Tiến trình tính theo khu đã mở. Game không đếm số lần ghé và không bắt ghé đủ số lần (LOCKED D-C1-05).
5. Khóa mở bằng một trong ba thứ: dụng cụ truyện, mốc truyện, hoặc hạ boss. Một người mở là mở cho cả nhóm và mở luôn từ đó về sau.
6. Người sống sót đang ngủ nằm trong buồng ngủ đông. Người chơi kéo buồng về lối thoát. Một mình kéo được, nhiều người thì nhanh hơn (LOCKED D-EXP-62). Luật kéo và vị trí buồng khi chuyến hỏng ở [nguoi-choi.md](nguoi-choi.md) mục 2.5.
7. Vật nhiệm vụ bị mất vì chuyến thất bại thì trở lại đúng chỗ của nó ở chuyến sau. Loot truyện của boss xuất hiện lại ở khu boss, boss không sống lại (LOCKED D-EXP-07, D-EXP-32).
8. Khu có khí (Sau MVP: Lantern, Waypost, The Raft) không hao Oxy nền và cũng không nạp Oxy. Trúng đòn vẫn trừ Oxy (REFERENCE).
9. Người sống sót còn thức (Amara, Yusuf) về trạm bằng mốc truyện, không cần kéo. Sevra Ilvane nằm trong kén, kéo như buồng ngủ đông. Khi hộ tống ở C5.1, kén không đi theo Beacon. Giữa hai chuyến, kén nằm ở Beacon cố định gần nhất đã đi qua, chưa qua Beacon nào thì ở cửa N4 (REFERENCE, Sau MVP).

### 2.8 Nhịp chuyến

| Mục tiêu | Giá trị | Nhãn |
|---|---|---|
| Chương 1 | 4 đến 6 phút | LOCKED D-EXP-66 |
| Chương 2, 3, 4 | 5 đến 7, 6 đến 9, 8 đến 10 phút | PROTOTYPE |
| Chương 5 | 10 đến 12 phút | LOCKED D-EXP-66 |
| Thất bại khi chơi cẩn thận | Dưới 5% | LOCKED D-EXP-68 |
| Thất bại khi chơi tham | 15 đến 40% | LOCKED D-EXP-68 |

1. Chuyến kết thúc vì Oxy hay vì Cargo tùy người chơi đang làm gì. Khoan quặng nặng thì đầy Cargo trước. Săn Driftlife hay vào Cinder thì hết Oxy trước (LOCKED D-EXP-67).
2. Áp lực tăng theo độ xa. Sau một chỗ căng (tổ Driftlife, Reward Area) là một chỗ thở (khoảng mở, xác lớn để nấp). Hai chunk rủi ro cao không đứng liền nhau trên đường chính (PROTOTYPE, `MaxAdjacentHighRiskChunks`).
3. Người chơi luôn có hơn một lựa chọn đường về: quay lại đường cũ, đi vòng, hoặc tới Beacon.
4. Mỗi pha Sáng, Chiều, Tối có tối đa một Expedition (LOCKED R02-DAY). Mỗi Expedition là một map mới.

### 2.9 Quy trình sinh map

Mỗi ngày một map. Host dựng map của ngày khi cả nhóm xuất phát, rồi bỏ đi những thứ đã lấy ở chuyến trước trong ngày. Máy khách dựng lại đúng map đó từ seed và danh sách đã lấy (PROPOSED I-CFG-03).

```mermaid
flowchart TD
  A["Cả nhóm Ready"] --> B["Tạo seed từ thế giới và ngày"]
  B --> C["Đọc dải đã mở, pha ngày hay đêm, số người lúc xuất phát"]
  C --> D["Đặt phần đứng yên: viền, bờ, mốc cố định, 5 cụm mốc lớn"]
  D --> D2["Chọn 7 ngách mở, bịt miệng 3 ngách còn lại"]
  D2 --> E["Bốc chunk cho từng ô, đặt nghiêng, bỏ vật cản sai luật"]
  E --> E2["Thêm cụm đá lẻ"]
  E2 --> F{"Bay tới được mọi ngách đang mở"}
  F -->|"không"| R{"Còn lượt thử"}
  F -->|"có"| G["Đặt Beacon, hazard, Oxygen Cache, tài nguyên, Driftlife, mốc nhìn"]
  G --> H["Bỏ hazard chặn mất lối"]
  H --> K["Khóa map cho cả ngày, bỏ thứ đã lấy"]
  R -->|"còn"| D2
  R -->|"hết"| L["Dùng map dự phòng, ghi log seed"]
  L --> K
```

1. Seed lấy từ thế giới và số ngày, không tính thứ tự chuyến (PROPOSED, `SeedStrategy` = WorldDay). Cùng seed luôn ra cùng map. Pha ngày hay đêm chỉ được đổi Driftlife, mọi thứ khác phải giống hệt. Mỗi lần thử lại dùng một seed con lấy từ seed gốc.
2. Anchor đặt trước và không bao giờ dời (LOCKED D-EXP-48). Viền, bờ và năm cụm mốc lớn cũng đứng yên (PROPOSED, mục 2.14).
3. Mỗi ô ghép bốc một chunk theo trọng số của khu (mục 3.3). Hai ô kề nhau không cùng chunk gốc và không cùng là chunk rủi ro cao. Chunk đặt nghiêng 8 đến 24 độ sang trái hoặc phải để thân tàu không xếp song song. Không xét khớp cổng nữa: chunk đã nghiêng thì cổng không còn thẳng nhau, nên máy kiểm bằng cách bay thử trên lưới (ý 5) (PROPOSED).
4. Vật cản nào của chunk chạm chỗ phải để trống, đè lên mốc cố định, hoặc để khe dưới 3 u với vật khác thì bỏ riêng vật đó, giữ phần còn lại. Hai vật chạm hẳn vào nhau thì được, vì không tạo khe hẹp. Chỗ phải để trống ở mục 3.1 (PROPOSED).
5. Phải đạt sau khi ghép: người chơi cần khe 3 u bay được từ cửa khí tới mọi ngách đang mở, không cần dụng cụ đặc biệt. Hai đường chính, bốn hẻm và khoảng trước lối vào Cinder luôn để trống nên khu nào cũng về được Corridor, và luôn có đường vòng bắc hoặc nam. Thiếu chỗ đặt một trong ba Beacon thì thử lại (PROPOSED, V-010).
6. POI tùy chọn được phép khóa bằng dụng cụ. Đường về thì không (PROPOSED, gói Expedition mục 7).
7. Marker được chọn theo ngân sách từng nhóm. Chỉ dùng marker nằm trong viền, không bị khối che và bay tới được. Ô dựng tay ở mép và hẻm dùng các điểm trống đặt sẵn, tính như chunk Mở. Số lượng bằng mức gốc nhân hệ số pha, khu và co-op. Phần lẻ làm tròn ngẫu nhiên theo seed, rồi giữ trong khoảng tối thiểu và tối đa.
8. Hazard luôn phải có lối né (LOCKED D-EXP-53, V-011). Hazard nào bật lên mà chặn mất lối tới ngách đang mở hay Beacon thì bị bỏ, không phải ghép lại cả map (PROPOSED).
9. Quá số lần thử thì dùng map dự phòng, là map ví dụ dựng sẵn của cùng hình này. Người chơi không thấy lỗi, chỉ gặp một map quen hơn.
10. Trong ngày, map không đổi. Ngủ sang ngày mới, map đó bỏ đi.

Ví dụ: sáng ngày 6. Lần ghép đầu có một cụm đá bịt lối vào ngách Mắt Đá đang mở nên bị loại. Lần hai đạt. Chiều và đêm ngày 6 dùng lại đúng map đó.

#### 2.9.1 Một ngày một map

Lead 2026-12-29: "Map sẽ làm mới sau 1 ngày chứ không phải là phiên" (GD-176). Nhịp theo ngày là LOCKED, các chi tiết dưới đây PROPOSED.

| Thứ | Sáng sang chiều | Ngày sang đêm | Ngủ sang ngày mới |
|---|---|---|---|
| Địa hình, xác tàu, ngách, hazard, mốc nhìn, Recall Beacon | Giữ | Giữ | Đổi |
| Quặng, hòm, phế liệu, Oxygen Cache | Đã lấy thì hết | Đã lấy thì hết | Sinh lại đủ |
| Driftlife | Đã bắt, đã hạ thì hết | Đổi sang đàn đêm theo mục 3.9 | Sinh lại đủ |
| Dấu trên bản đồ: hòm, quặng, Beacon, ngách | Giữ, lấy rồi thì tắt dấu | Giữ | Xóa |
| Station Cinder: đồ và Driftlife thường | Như hai hàng trên | Như trên | Sinh lại đủ |
| Station Cinder: cửa, boss, buồng, vật truyện | Nhớ mãi | Nhớ mãi | Nhớ mãi |

1. **Chỉ tính là đã lấy khi về được trạm.** Thua chuyến, bỏ chuyến, thoát game hay tải lại trang giữa chuyến thì map về như lúc xuất phát, vì đồ của chuyến đó cũng mất. Pha đã dùng vẫn tính là đã dùng. Vùng đã mở sương vẫn giữ.
2. **Thế nào là đã lấy.** Node đã vỡ, hòm đã mở, món rời đã nhặt, Oxygen Cache đã dùng. Node khoan dở thì độ bền đầy lại ở chuyến sau.
3. **Đồ rơi chưa nhặt.** Node vỡ hay hòm mở mà còn đồ nằm lại, vì Cargo đầy chẳng hạn, thì chuyến sau trong ngày phần đó vẫn nằm đúng chỗ. Món người chơi tự thả ra thì mất khi hết chuyến, như D-EXP-41.
4. **Đàn bị bắt một phần.** Đàn 8 con đã bắt 3 thì buổi chiều còn 5 con, đứng ở chỗ sinh ban đầu.
5. **Đồ trong hòm cố định theo seed.** Mở buổi sáng hay buổi chiều đều ra như nhau, thua rồi mở lại cũng vậy.
6. **Co-op.** Cả nhóm dùng chung một danh sách đã lấy. Ít nhất một người về được trạm thì mọi thứ nhóm đã lấy trong chuyến tính là đã lấy. Cả nhóm thua thì map về như lúc xuất phát.
7. **Khoang hãm xoay còn hỏng** thì không áp mục này: mọi chuyến dùng map chuyến đầu, luôn đủ đồ (mục 2.4.1).
8. **Báo cho người chơi.** Sáng ra có một dòng ngắn: "Sau một đêm, bãi vỡ đã trôi khác đi."
9. **Không kẹt.** Đo 200 seed: khu Gần và Giữa của một ngày luôn đủ vật liệu cho Xưởng, cho Khoang liên lạc, hoặc cho Cảng, tính từng khoang. Bán lỡ hay tiêu lỡ thì ngày sau có lại.

Ví dụ: sáng ngày 3 người chơi mở hai hòm ở Tháp Đôi và khoan bốn node, rồi về. Chiều quay lại, hai hòm và bốn node đó đã trống nên phải bay xa hơn. Chuyến chiều thua giữa đường sau khi mở thêm một hòm ở Bãi Tàu Vỡ. Đêm đó hòm này lại còn nguyên, còn hai hòm buổi sáng thì vẫn trống.

### 2.10 Map nhánh từng nơi

Ký hiệu: C là khu, D là cửa khóa, B là Beacon cố định, M là khe manh mối, V là khe vật nhiệm vụ. Nội dung của M và V do [cot-truyen.md](cot-truyen.md) giữ.

Lối vào mở theo mốc truyện:

| Nhánh | Mở sau mốc |
|---|---|
| N1 Station Cinder | C1.2 |
| N3 Station Lantern | C1.9 |
| N2 Station Wick | C2.5 |
| N4 Veyl Waypost | C2.8 (cửa The Hearth mở khi kén của Sevra chạm tới, mốc C5.1) |
| N5 The Raft | C3.4 |
| N6 Station Flint | C3.5 |
| N7 Cradle Interior | C3.8 |
| N8 Warden Rig | C4.7 |

#### 2.10.1 N1 Station Cinder (MVP)

Xác Seed Station đầu tiên, ở khu Giữa của Vành đai ngoài. Vỏ xác nháy đèn, thấy được từ xa. Đây là một map dựng tay duy nhất. Ba khu mở lần lượt theo truyện (LOCKED D-C1-05). Người chơi vào bao nhiêu lần cũng được.

| Khu mở | Mở khi | Gồm | Mục tiêu |
|---|---|---|---|
| Khu Ingrid | C1.2, Ember hết xoay | C1, C2, C3 | Kéo buồng của Ingrid về |
| Khu Linh | Sau C1.5, có Bộ kích nguồn TOL-401 mở cửa D1 | C5 | Kéo buồng của Linh về |
| Khu Scrapmaw | C1.8, giao xong đơn hướng dẫn, cửa D2 mở | C6, sau trận là C7 | Hạ BS-1 Scrapmaw |

```mermaid
flowchart LR
  B1["C1 Cửa khí hỏng, Beacon B1"] --> C2["C2 Hành lang trục, Beacon B3"]
  C2 --> C3["C3 Khoang ngủ đông trái: Ingrid"]
  C2 -->|"D1, cần Bộ kích nguồn"| C5["C5 Khoang ngủ đông phải: Linh"]
  C2 -->|"D2, mở từ mốc C1.8"| C6["C6 Khoang máy: Scrapmaw"]
  C6 -->|"mở khi Scrapmaw bị hạ"| C7["C7 Khoang lái, Beacon B2"]
  C3 -.->|"C4 vách sập, không qua được"| C5
```

| Khu | Có gì |
|---|---|
| C1 Cửa khí hỏng | Lối vào và lối ra ra The Wake. Beacon B1 |
| C2 Hành lang trục | Xương sống của map, nối tới mọi khu. Hai đường Mảnh trôi, đàn Driftmoth, phế liệu, một hòm SLV-111. Thấy cả cửa D1 và D2 ngay từ lần vào đầu |
| C3 Khoang ngủ đông trái | Buồng của Ingrid còn chạy, một buồng đã tắt (khe M1), nhật ký trạm (khe M4), một hòm SLV-111 luôn có thêm Blueprint Stasis Gun BPR-111 (D-GDD-09) |
| C4 Vách sập | Chặn giữa C3 và C5. Nhìn qua khe nứt thấy ánh đèn buồng của Linh. Buồng còn chạy luôn có đèn xanh ngọc, khác đèn hổ phách của xác tàu, để người chơi nhận ra từ xa (PROPOSED) |
| D1 Cửa khóa nguồn | Vách bắc của C2, dẫn thẳng vào C5. Mở bằng Bộ kích nguồn: tới trụ cắm nguồn, giữ phím tương tác 1,5 giây, hồ quang chạy từ trụ sang cửa rồi cửa mở và giữ mở mãi (PROPOSED). Cạnh cửa có trụ cắm nguồn thấy được từ xa, để người chơi biết cửa này cần nguồn (PROPOSED) |
| C5 Khoang ngủ đông phải | Buồng của Linh còn chạy, một buồng đã tắt (khe M2). Một hòm cố định chứa Blueprint Plasma Rifle BPR-112 (D-GDD-09) |
| D2 Cửa khoang máy | Cuối C2. Đóng tới mốc C1.8. Beacon B3 đứng ngay phía ngoài |
| C6 Khoang máy | Lõi năng lượng, tổ của BS-1 Scrapmaw, 3 điểm neo, hai Cáp chập. Kho SLV-112 mở được sau trận |
| C7 Khoang lái | Khe M3, khe V1 (STY-102), một hòm SLV-111, Beacon B2 bật sau trận |

Luật riêng của Cinder:
1. Đường tới buồng của Linh không đi qua khoang của Scrapmaw (LOCKED P-GDM-03).
2. Trước C1.8, D2 đóng và không dụng cụ nào mở được. Sau vách có tiếng động và rung nhẹ để người chơi biết có thứ gì ở trong (PROPOSED). Trong truyện, Tikko chỉ chỗ chốt cửa sau đơn đầu (cảnh VO_TIK_C18_3).
3. B3 chỉ bật khi D2 đã mở (PROPOSED). Trước đó buồng của Linh phải kéo dọc C2 qua hai đường Mảnh trôi về B1 hoặc cửa ra. Như vậy lần kéo thứ hai khó hơn lần đầu một bậc.
4. Trận Scrapmaw không khóa cửa. Cả nhóm rời C6 là bỏ trận, boss về trạng thái đầu sau khoảng chờ do gd-combat đặt. Đã hạ thì C6 trống mãi mãi. Luật trận ở [combat-driftlife.md](combat-driftlife.md) (LOCKED D-C1-09, D-C1-10, D-EXP-31).
5. Khe M1, M2, M3, V1 không khóa tiến trình chương 1. Bỏ sót thì chuyến sau quay lại lấy.

Ví dụ: "Lần đầu vào, tôi thấy hai cánh cửa không mở được. Một cái cần cấp nguồn. Cái kia có tiếng gì đó đập ở phía sau. Tôi kéo Ingrid ra và nhớ chỗ đó."

Khe và hòm:

| Nhánh | Hòm | Vật truyện | Vị trí |
|---|---|---|---|
| Station Cinder | 3 SLV-111 Hòm kỹ thuật Seed, 1 SLV-112 Kho hàng Seed | STY-601 thẻ tên ở hai buồng tắt (M1, M2), STY-111 bản tin (M3), STY-101 nhật ký trạm (M4), STY-102 (V1) | SLV-111 ở C2, C3, C7. SLV-112 ở C6 |
| Station Wick | 3 SLV-111, 1 SLV-112 | STY-211 mảng vỏ thân (M1), STY-101 nhật ký trạm (M2), STY-601 thẻ tên (M3), STY-103 (V1) | M1 đến M3 ở khoang ngủ đông, V1 ở khoang lái |
| Station Lantern | Không | STY-212 sổ trực (M1), STY-213 bản Lodestar Survey (M2) | Lantern Core |
| Veyl Waypost | Không | STY-311 (M1), STY-312 (M2) | Waypost Concourse |
| The Raft | Không | STY-313 (M1) | Khu có khí |
| Station Flint | 3 SLV-111, 1 hòm cố định chứa BPR-105 | Nhật ký Flint (M1), STY-104 (M2), STY-301 (V1) | V1 và hòm BPR-105 ở khoang nghiên cứu, mở sau BS-3 |
| Cradle Interior | 2 SLV-112 mỗi khu | STY-411 (M1, Broken Hold), STY-412 (M2, Cryo Deck), STY-105 (M3, Engine Core), bản gốc Lodestar Survey (M4) và STY-401 hộp ghi hành trình (V1) ở Bridge Archive | Theo khu |
| Warden Rig | Không | STY-501 bản đồ sao thật (V1), STY-502 lệnh phục kích Cradle (M1) | Data Core, mở sau BS-5 |

#### 2.10.2 Bảy map nhánh sau MVP (REFERENCE)

Giữ làm hướng cho chương 2 đến 5. Sơ đồ chi tiết làm khi mở chương. Số giây là ước lượng cũ.

| Nhánh | Dải, chương | Khu | Khóa và chìa | Người và boss | Khe | Giây mỗi chuyến |
|---|---|---|---|---|---|---|
| N2 Station Wick | Vành đai trong, 2 | Cửa khí, hành lang phủ băng (Băng nứt), khoang ngủ đông, khoang lái. Chung bộ nội thất với Cinder, đổi bố trí và hư hại | Khoang ngủ đông mất điện, mở bằng Bộ kích nguồn đã có | Rafa (Hoa tiêu). Không boss | M1, M2, M3 ở khoang ngủ đông, V1 ở khoang lái | 150 |
| N3 Station Lantern | Vành đai trong, 2 | Lantern Outer Ring có Lantern Berth (chân không, đấu boss giữa hòm hàng trôi), Lantern Core (có khí: Odile, Bram, Amara, chợ đổi tin) | Cửa cập mở sau khi hạ BS-2. Sau đó là điểm ghé | Amara (Nhà sinh học), còn thức. Boss BS-2 Tempest Gulper | M1, M2 ở Lantern Core | 180 lần có boss, 60 các lần ghé khác |
| N4 Veyl Waypost | Vùng trung tâm, 3 đến 5 | Waypost Outer Ring (chân không), Waypost Concourse (có khí, thương nhân, Yusuf làm ở bến), The Hearth (khoang ẩn của The Kindling) | Cứu Sevra ở C3.8: tàu TA04 bị toán của Maro áp mạn, chỉ xảy ra sau C3.7 và khi động cơ đã lắp giai đoạn 3. Hộ tống ở C5.1: kéo kén khoảng 120 u qua hai đoạn phong tỏa (Hàng rào cắt, lính The Wardens), Beacon cố định ở khoảng 40 u và 90 u | Yusuf (Trưởng cảng), còn thức. Sevra trong kén. Không boss, có toán của Maro | M1, M2 | 150 thường, 180 cứu Sevra, 210 hộ tống |
| N5 The Raft | Vùng trung tâm, 3 | Cụm trạm con ghép của The Remainers, phần lớn có khí. Khu ngoài có Hàng rào cắt cũ để dạy phá máy phát | Mốc truyện gặp Elias | Elias, Wren. Không boss | M1 | 120 |
| N6 Station Flint | Vùng trung tâm, 3 | Xác Seed Station, khoang nghiên cứu, khoang hàng bị The Wardens biến thành trạm thu | Khoang nghiên cứu mở sau khi hạ BS-3 | Boss BS-3 Warden Reaper | M1, M2, V1 | 210 |
| N7 Cradle Interior | Vùng trung tâm, 4 | Broken Hold, Cryo Deck, Engine Core, Bridge Archive nối tiếp. Xong mỗi khu mở một đường tắt về cửa vào và một Beacon cố định | Vách thân tàu mở bằng Máy cắt thân tàu TOL-402 (bản thiết kế BPR-105) | Boss BS-4 Cradle Custodian ở Engine Core | M1, M2, M3, M4, V1 | 240 |
| N8 Warden Rig | Vùng trung tâm, 5, chỉ vào bằng Skiff | Rig Landing (Hàng rào cắt, lính), Holding Pens (thả Driftlife bị giữ để chúng đánh lại The Wardens), Command Deck (đấu boss), Data Core | Data Core mở sau khi hạ BS-5 | Boss BS-5 Daskel | V1, M1 ở Data Core | 300, hai Beacon cố định giữa các khu |

Phòng boss. Cơ chế trận do [combat-driftlife.md](combat-driftlife.md) giữ, file này giữ kích thước và điểm dựng:

| Boss | Nơi | Kích thước (u) | Điểm dựng | Đường rút và lối ra | Nhãn |
|---|---|---|---|---|---|
| BS-1 Scrapmaw | Cinder, C6 Khoang máy | 16 x 12 | 3 điểm neo giữa vách bắc, nam, đông, lõi ở tâm phòng, 2 Cáp chập | Rút qua D2, Beacon B3 cách cửa 6 u. Xong trận mở C7 | MVP, REFERENCE |
| BS-2 Tempest Gulper | Lantern, Lantern Berth | 32 x 20 | Hòm hàng trôi đẩy được, 2 cửa cập làm chỗ nấp | Beacon phía lối vào, ngoài phòng | Sau MVP, REFERENCE |
| BS-3 Warden Reaper | Flint, khoang hàng thành trạm thu | 28 x 16 | Lồng giữ Driftlife phá được, băng chuyền thu hoạch | Beacon phía lối vào, ngoài phòng | Sau MVP, REFERENCE |
| BS-4 Cradle Custodian | Cradle, Engine Core | 32 x 24 | Hai dãy sàn kỹ thuật hai bên, lõi ở tâm | Beacon phía lối vào, ngoài phòng. Xong trận mở đường tắt | Sau MVP, REFERENCE |
| BS-5 Daskel | Warden Rig, Command Deck | 36 x 24 | Hàng rào cắt bật theo pha, Holding Pens kề bên | Beacon phía lối vào, ngoài phòng | Sau MVP, REFERENCE |

### 2.11 Lớp sâu và map

Luật lớp, bóng, che khuất và số theo khu vực ở [do-sau-thi-giac.md](do-sau-thi-giac.md). Độ phủ L2 và L3 đang dùng: Gần 12 và 30%, Giữa 16 và 35%, Xa 16 và 30%, Ember Doorstep 28 và 30% (PROPOSED). Nội dung bối cảnh từng nơi ở `ban-giao/art/boi-canh-tung-noi.md`. Map chỉ giữ năm yêu cầu nội dung:

1. Mọi luật trong file này áp cho L1, lớp chơi duy nhất (LOCKED D-MAP-01). Đổi trang trí L0, L2, L3, L4 không được làm đổi kết quả sinh map.
2. Trang trí của các lớp là một phần của prefab chunk, sinh cùng chunk. Mốc cố định giữ nguyên trang trí qua mọi chuyến. Ember Doorstep có sàn ở L2 ngay dưới cửa khí để người chơi thấy bóng mình từ những giây đầu (PROTOTYPE). Cửa khí là một cửa tròn nằm phẳng trên sàn bến, tâm (1,62, 34,56), vành ngoài bán kính 2,2 u, lòng giếng 1,75 u, không thêm vật cản (LOCKED, Lead 2026-12-31, số PROTOTYPE, `ban-giao/art/cong-va-chuyen-canh.md`). Cạnh cửa còn một trụ thấp ở L1, là vật cản 0,8 x 0,7 u, tâm (0,4, 38,35), mặt tây nằm đúng mép Recovery Corridor để Corridor vẫn rộng đủ 6 u. Trụ phía nam và hai cọc neo ở bến bỏ hẳn, kèm vật cản. Cửa mở khi người chơi vào trong 7 u, khép khi ra khỏi 9 u. Bay vào trong 1,2 u quanh tâm và ở đó quá 0,4 giây thì chìm xuống, về trạm. Người bay nhanh hơn 3 u/s thì cửa không nhận. Vừa ra khỏi trạm thì phải đi xa quá 3 u cửa mới nhận lại (PROTOTYPE).
3. Từ Ember Doorstep thấy một bóng Station Cinder ở L4, đúng hướng Cinder (lên phải trên màn), đèn nháy tối đa 1 lần mỗi giây và không bị sương phủ. Bóng này mờ hẳn khi người chơi ra khỏi Ember Doorstep, để không bao giờ thấy hai Cinder cùng lúc (PROPOSED).
4. Trong Cinder, L2 là sàn khoang. L3 và L4 chỉ thấy qua lỗ thủng vẽ sẵn trên sàn và vỏ. L0 là dầm trần và cáp (PROTOTYPE).
5. Chỗ trống ở khu Gần và Giữa có mốc nhìn, để người chơi bay qua luôn có thứ đáng ngó dù không có gì để nhặt (PROPOSED). Mốc nhìn không cho vật phẩm, không va chạm, không có điểm sinh, không hiện trên bản đồ và không tính vào số node hay Driftlife. Có hai loại, dùng hình đã có:
   - Xác trôi có đèn: tấm vỏ, dầm hoặc khung sườn ở L2, L3, kèm đèn hỏng nháy màu hổ phách như đèn xác tàu.
   - Sinh vật cảnh: bóng một màu của Driftlife, sáng hơn nền một chút, theo luật ở [do-sau-thi-giac.md](do-sau-thi-giac.md) mục 4.4.

   Mốc nhìn gắn sẵn trong prefab chunk, đặt ở phần chunk không có marker nào trong khung hình. Mỗi chunk có một mốc, đặt ở chỗ xa các marker nhất (PROPOSED).

Thiên thạch ở L1 có hai dạng: vật cản đứng yên 1 đến 4 u, hoặc mỏ SLV-102 khai thác bằng Mining Drill. Mỏ phải có vân quặng rõ để phân biệt với vật cản (REFERENCE).

### 2.12 Navigation và Discovery

Hướng đã chọn là Discovery Navigation (LOCKED D-EXP-49). Bản đồ giúp người chơi nhớ nơi đã thấy. Nó không tìm hộ và không chỉ đường.

1. Có hai bản đồ. Minimap luôn ở trên HUD, cho thấy vùng gần quanh người chơi. World Map mở bằng phím, cho thấy cả bãi vỡ. Bố trí màn hình ở [ux-ui.md](ux-ui.md).
2. Fog of War chỉ phủ trên hai bản đồ. Màn chơi không bị làm tối. Thứ gì trong tầm camera thì mắt người chơi thấy, dù bản đồ chưa mở.
3. Người chơi bay tới đâu, sương trên bản đồ mở tới đó. Bán kính mở là TBD-10.
4. Mở World Map không dừng thời gian. Oxy vẫn hao (REFERENCE).

Thứ gì hiện lúc nào:

| Thứ | Hiện trên bản đồ khi | Giữ tới khi nào | Nhãn |
|---|---|---|---|
| Recovery Corridor | Luôn hiện | Có | LOCKED |
| Ranh giới và tên dải, khu đã mở | Luôn hiện | Có | LOCKED |
| Đồng đội | Luôn hiện, kể cả ở vùng chưa mở sương | Không áp dụng | LOCKED |
| Ember Doorstep | Từ đầu | Có | LOCKED |
| Lối vào Station Cinder | Khi truyện nhắc tới hoặc khi đã nhìn thấy | Có | LOCKED, điều kiện nhắc tới là PROPOSED |
| Vùng đã mở sương | Khi bay tới | Có, giữ mãi trong ván, sáng như lúc vừa mở | LOCKED, Lead 2026-12-29 (GD-170) |
| Địa hình, xác tàu, lối vòng | Ở mọi ô đã mở, theo map của ngày | Ô mở thì giữ mãi, hình đổi khi sang ngày mới | PROPOSED, GD-170, GD-176 |
| Recall Beacon | Khi vào bán kính phát hiện | Hết ngày, vì ngày mới Beacon đổi vị trí | LOCKED điều kiện hiện, hết ngày là GD-176 |
| POI đặc biệt | Khi đã phát hiện | Hết ngày | LOCKED điều kiện hiện, hết ngày là GD-176 |
| Ngách đang mở | Khi đã tới cách miệng ngách 8 u. Có dấu nhỏ trên Minimap | Hết ngày, ngách nào mở đổi mỗi ngày | PROPOSED |
| Ngách đang đóng | Như trên, kèm dấu ✕. Chỉ trên World Map | Hết ngày | PROPOSED |
| Hẻm | Khi đã đi qua, tức tới cách chỗ hẹp nhất 6 u. Chỉ trên World Map | Có | PROPOSED |
| Cụm mốc lớn và The Keel | Khi đã tới cách thân khối 8 u. Chỉ trên World Map | Có | PROPOSED |
| Trong map nhánh: khu đã vào, cửa, Beacon cố định | Khi đã vào | Có | PROPOSED |

Địa danh trên World Map (PROPOSED):
- Tên và câu tả lấy từ `ban-giao/art/map-dang-a-ten.json`. Câu tả nói nơi đó trông thế nào và chỉ hiện sau khi đã phát hiện chỗ đó. Bản đồ không vẽ dấu tài nguyên hay sinh vật, không ghi số lượng hoặc còn hay hết.
- Ngách đang đóng thì biết từ ngoài miệng, theo mục 2.14 ý 13. Dấu ✕ chỉ ghi lại điều người chơi đã thấy.
- Các khoảng cách trên đều nhỏ hơn 8,06 u, là khoảng luôn thấy quanh người chơi ở camera size 5,7, nên bản đồ không báo trước thứ chưa vào khung hình. Số ở bảng `MapPlace` trong `greybox-map.json`.

Thứ không bao giờ hiện, vì chính người chơi phải tự tìm và tự nhớ (LOCKED D-EXP-49):

| Không hiện | Người chơi dựa vào gì |
|---|---|
| Tài nguyên, node, container thường | Mắt và viền sáng khi ở gần |
| Driftlife thường | Hình dáng, tiếng, bầy đàn |
| Đường đi gợi ý, mũi tên GPS | Mốc cố định và trí nhớ |
| Ước lượng Oxy cần để về | Thanh Oxy, ngưỡng cảnh báo, khoảng cách tới hành lang trên bản đồ |

Hỗ trợ thêm, chưa chốt (PROPOSED):
- Không có la bàn hay mũi tên mép màn chỉ về Ember và Beacon (Lead 2026-12-23). Từ 50% Oxy có dấu chỉ hướng về cạnh người, HUD-23 ở ux-ui.md (LOCKED, Lead 2026-12-30, GD-208).
- Pin tay: người chơi tự đặt trên World Map để nhớ một chỗ. Pin mất khi hết ngày. Số pin tối đa là TBD-10.
- Chỉ báo ở mép màn hình cho đồng đội.

Co-op: mọi khám phá là của chung (LOCKED D-EXP-49). Một người mở sương hay thấy Beacon thì cả nhóm thấy ngay. Người đã thoát hoặc đang xem đồng đội vẫn thấy bản đồ chung. Người vào phiên sau thấy các mốc cố định mà thế giới đã biết.

Ví dụ: "Tôi mở bản đồ. Phần tôi và bạn tôi đã bay qua thì sáng, phía bắc còn tối. Có một Beacon bạn tôi vừa thấy. Không có dấu nào cho mẻ quặng ban nãy, tôi phải tự nhớ là nó nằm sau khúc ống gãy."

### 2.13 Ngày và đêm

1. Pha Sáng và Chiều dùng phân bố ban ngày. Night Expedition ở pha Tối dùng phân bố ban đêm (LOCKED D-EXP-54, D-C1-07).
2. Night Expedition mở sau mốc C1.8. Mỗi tối nhóm chọn một trong ba: Giờ giao thương, Night Expedition, hoặc nghỉ (LOCKED D-C1-07, R02-DAY). Luật ngày ở [khung game](../00-khung-game.md) mục 4.
3. Ban đêm dùng cùng 4 loài, cùng asset, cùng khung map và cùng hai lối thoát. Khác ở loài nào hay gặp ở khu nào, đi mấy con, và tài nguyên nào nhiều hơn (LOCKED D-C1-08, D-EXP-54).
4. Ban đêm không mặc định nguy hiểm hơn (LOCKED D-EXP-54). Nó là một lựa chọn khác, có thứ dễ kiếm hơn và có chỗ khó hơn.
5. Không nhiệm vụ chính nào đòi đi đêm (LOCKED D-C1-07). Nội dung riêng ban đêm được phép có nhưng luôn là tùy chọn (LOCKED D-EXP-55).
6. Ánh sáng ban đêm đổi màu và độ tối của nền. Báo đòn, hazard, viền vật nhặt giữ độ sáng như ban ngày (PROPOSED, đo ở TBD-MAP-02).

Bảng phân bố ở mục 3.9.

Ví dụ: "Ban ngày khu Gần phần lớn là Driftmoth. Tối nay chúng dạt ra khu Giữa, còn đám Sting Krill lại vào gần trạm. Tôi đang cần mẫu Krill nên bỏ một phiên bán."

### 2.14 Hình dáng Vành đai ngoài

Lead chọn phương án "ba vũng nối bằng hẻm" ngày 2026-12-24 (LOCKED hình dáng chung). Mọi số trong mục này và mục 3.11 là PROPOSED. Tọa độ một map ví dụ: `ban-giao/art/map-dang-a.json`.

Người chơi đi từ chỗ rộng qua chỗ hẹp rồi ra chỗ rộng hơn. Vũng Nhà thoáng, cổng Tháp Đôi hẹp, Vịnh Cinder thoáng, Hẻm Sống Tàu chỉ rộng 10 u, Bãi Xẻ mở ra, Cổ Gãy hẹp lại, rồi tới Vực Trống là vùng rộng nhất. Sống Tàu là xác lớn nằm chéo giữa khu Giữa, chia map thành đường bắc và đường nam.

**Đứng yên ở mọi ngày và đổi mỗi ngày**

| Đứng yên | Đổi mỗi ngày |
|---|---|
| Viền map, tám vùng, bốn hẻm | Chunk trong lòng các vùng, xác lẻ, cụm đá |
| Sống Tàu và xác lớn ở bờ | Tài nguyên, Driftlife, hazard trong lòng |
| Năm cụm mốc lớn, cả hướng nằm và nội dung | Vị trí Recall Beacon và Oxygen Cache |
| Vị trí mười ngách | Ngách nào mở |
| Ember Doorstep, Recovery Corridor, lối vào Cinder, Rạn vụn | POI |

1. Viền cố định để người chơi nhớ được chỗ. Trong lòng vẫn ghép chunk theo seed, nên địa hình quanh các mốc vẫn đổi như D-EXP-48.
2. Mỗi khu một bóng viền: Gần là vũng ba thùy, Giữa là vòng khuyên lệch quanh Sống Tàu, Xa là bàn tay ba ngón. Nhìn World Map là phân biệt được ba khu. Khu tính theo vùng, hẻm và ngách như bảng ở mục 3.11, không cắt theo x. Hệ số mật độ, tỷ lệ loại chunk và tỷ lệ hazard đều lấy theo khu của ô.
3. Khu Gần thoáng, ít đá. Khu Giữa nhiều thân tàu. Khu Xa nhiều đá nhất, gom thành cụm lớn ở Ngón Bắc, quanh Vương Miện Đá và Móc Nam. Giữa Vực Trống để trống thật. Số đá mỗi 1000 u² ở khu Xa ít nhất gấp ba khu Gần, khu Gần không quá 0,6.
4. Thân tàu nằm nhiều hướng. Không xếp nhiều thân song song cạnh nhau, trừ Kho Lạnh.
5. Trước lối vào Cinder luôn chừa khoảng trống rộng 24 u. Từ đường bay chính phải thấy cửa trong khung hình.
6. Hai đường chính và bốn hẻm luôn trống 5,5 u, không vật nào đặt đè lên. Lối tới từng ngách và từng vùng trống 4 u.

**Rìa map**

7. Bờ đặc: chỗ hai nhánh gần nhau, dưới 23 u, thì khoảng giữa lấp kín bằng xác và đá. Người chơi chạm vào thì dừng. Mốc lách tắt: bay ngoài viền tới một ngách, vùng hay cụm mốc chỉ được nhanh hơn đường trong nhiều nhất 40 u, là phần cắt góc mũi đất. Quá mốc thì thêm đá chắn ở chỗ đó.
8. Viền mở: phía ngoài không có gì chặn. Bay quá viền 4 u thì bị dòng cuốn đẩy 18 u/s, đạt đủ lực sau 0,3 giây, đưa vào sâu 8 u và nhả khi đã vào được 6 u. Độ sâu tính từ mép dải bay tự do. Lực này không tính vào trần lực ngoài 12 u/s. Lead bay thử và chốt cỡ này ngày 2026-12-24 (PROTOTYPE). Mốc 23 u ở ý 7 tính theo số rìa cũ (tự do 8 u, lố 3,3 u mỗi bên). Rìa mới chỉ cần khoảng 9 u, nhưng giữ 23 u vì bờ đã dựng theo mốc đó.
9. Phía đông là Rạn vụn, va chạm cứng.
10. Recovery Corridor chạy hết rìa gần (LOCKED D-EXP-45). Rìa gần của hình này dài 72 u.

**Ngách**

11. Ngách là chỗ rẽ vào có miệng hẹp, trong phình ra. Chín ngách là ngõ cụt, vào lối nào ra lối đó. Khoang Kẹt từng hở một khe 3,5 u ở lưng sang khu Gần, đã bịt. Ngách 4 Bụng Tàu thông hai đầu, làm đường tắt giữa Bãi Xẻ và Lạch Dài.
12. Mỗi ngày mở 7 ngách: Bụng Tàu luôn mở, thêm 1 ở Gần, 2 ở Giữa, 3 ở Xa. Máy chọn theo seed.
13. Ngách đóng có mảnh vỡ bịt miệng và tắt dấu hiệu. Người chơi biết ngách đóng từ ngoài miệng, không phải bay vào mới biết.
14. Ngách mở có dấu hiệu riêng thấy được từ trước miệng: đèn, mảnh vỏ khác màu hoặc ánh sáng rò ra. Dấu hiệu nói trước trong đó có loại gì.
15. Trong ngách luôn có thứ đáng công đi. Thưởng dời từ phần của khu đó, không thêm vào tổng. Ngách đóng thì phần thưởng của nó về lại các chunk trong khu.
16. Miệng ngách không có hazard. Hazard ở trong ngách phải chừa lối né như mục 2.3.
17. Vào Bụng Tàu thì phần vỏ che phía trên mờ đi để thấy người chơi.

Ví dụ: "Hôm qua phao vàng ở góc bắc còn nháy, tôi vào lấy được một hòm. Hôm nay phao tắt, miệng bị lấp. Tôi đi tiếp qua Tháp Đôi, thấy bụng con tàu lớn có đèn viền nên chui thẳng sang bên kia."

## 3. Tham số

Số ở đây là điểm khởi đầu để dựng greybox. Nơi chỉnh là Master Config, bảng ghi ở mục 3.10. Số REFERENCE lấy từ GDD cũ, chưa kiểm lại với luật mới.

### 3.1 Không gian

| Tên | Giá trị | Khoảng thử | Tăng thì | Giảm thì | Nhãn |
|---|---|---|---|---|---|
| Lưới Vành đai ngoài | 12 cột x 14 hàng, dùng 144 ô trong hình | chưa đặt | Ghép được nhiều ô hơn | Ít chỗ đổi giữa các ngày | PROPOSED, I-C1-01 |
| Kích thước chunk | 40 x 24 u | rộng 32 đến 48 | Ít mối nối, ít đa dạng | Nhiều mối nối, dễ vụn | PROTOTYPE I-C1-01 |
| Cổng nối | 8 u | 6 đến 10 | Thoáng | Dễ va ở mối nối | PROTOTYPE. Chỉ còn là số để dựng chunk, bộ ghép không xét |
| Góc nghiêng của chunk | 8 đến 24 độ, trái hoặc phải | chưa đặt | Bớt cảm giác ô lưới | Thân tàu xếp song song | PROPOSED |
| Khe hở tối thiểu cho người bay | 3 u | 3 đến 4 | Dễ bay | Hay va | PROTOTYPE |
| Hai đường chính và bốn hẻm, bề rộng luôn trống | 5,5 u | 5 đến 8 | Dễ đi | Chật | PROPOSED (bản cũ 6 u) |
| Lối tới từng ngách và từng vùng, bề rộng luôn trống | 4 u | 3 đến 6 | Dễ vào | Dễ bị xác lẻ chắn | PROPOSED |
| Chỗ khác phải để trống | 20 u quanh cửa khí, 24 u trước lối vào Cinder, miệng và phòng của mười ngách | | | | PROPOSED |
| Cụm đá lẻ thêm vào mỗi map | 1 ở Gần, 5 ở Giữa, 40 ở Xa, mỗi cụm 4 đến 7 viên | chưa đặt | Dày đá | Khu Xa không khác khu Gần | PROPOSED |
| Đá của chunk bị bỏ bớt khi chunk nằm ở khu Gần | 80% | chưa đặt | Khu Gần thoáng | Khu Gần nhiều đá hơn khu Giữa | PROPOSED |
| Số lần thử sinh | 20 | 20 đến 60 | Vào chuyến chậm hơn | Hay rơi vào map dự phòng | PROPOSED |
| Chunk trùng chỗ với chuyến trước, tối đa | Một nửa số ô ghép, tức 33 trên 67 | chưa đặt | Lặp | Cần nhiều chunk hơn | PROPOSED. Bản lật tính là cùng chunk. Đo 499 cặp chuyến: trung vị 9%, nhiều nhất 25% |
| Bề rộng Recovery Corridor | Chưa chốt. Greybox thử 6 u | | Dễ về | Dễ bay lố | TBD-07 |
| Rạn vụn | Dày 8 u | | | | REFERENCE |

Khu tính theo vùng, hẻm và ngách (mục 3.11). Bảng dưới là quãng bay thẳng của map chữ nhật cũ, tính trước GD-179 với bình 330 và hao đều, giữ để tra vì mục 8 còn dùng (PROPOSED):

| Khu | Cột | x (u) | Giây bay thẳng từ cuối khu về hành lang | Giây có đường vòng (nhân 1,3) | Phần bình Oxy 330 |
|---|---|---|---|---|---|
| Gần | 1, 2 | 0 đến 80 | 13 | 17 | 5% |
| Giữa | 3 đến 7 | 80 đến 280 | 47 | 61 | 18% |
| Xa | 8 đến 12 | 280 đến 480 | 80 | 104 | 32% |

Phép tính dùng tốc độ 4,8 u/s và hao nền 1 Oxy mỗi giây. Đi và về tới cuối khu Xa bằng hành lang tốn 260 giây, tức 79% bình Oxy đầu tiên, chưa kể lúc khai thác. Beacon rút ngắn quãng này: đứng ở cuối khu Xa, Beacon gần nhất cách P50 73 u, 15 giây, P90 135 u, 28 giây, chưa tính 5 giây giữ phím (sim).

Ranh các dải (PROPOSED cho Vành đai ngoài. Hai dải sau giữ số cột cũ là REFERENCE, chỉ dời ranh theo):

| Dải | Cột | Từ (u) | Tới (u) | Giây bay thẳng tới ranh ngoài | Giây có đường vòng |
|---|---|---|---|---|---|
| Vành đai ngoài | 12 | 0 | 480 | 80 | 104 |
| Vành đai trong | 6 | 480 | 720 | 120 | 156 |
| Vùng trung tâm | 8 | 720 | 1040 | 173 | 225 |

Tầm nhìn. Người chơi phải thấy loài tấn công trước khi nó phát hiện mình. Camera ở mức gần nhất, size 5,7, cho vùng nhìn 20,3 x 16,1 u, xoay 45 độ so với trục X, Z (PROPOSED, `ky-thuat.md` 2.6). Từ người chơi tới mép trên, dưới là 8,06 u, tới mép trái, phải 10,13 u, dọc theo trục X hoặc Z 11,4 u.

| Dải | Bán kính cần thấy | Vì sao | Kết quả | Nhãn |
|---|---|---|---|---|
| Vành đai ngoài | 7 u | Arc Eel phát hiện ở 7 u | Đủ, thấy được 8,06 u | REFERENCE |
| Vành đai trong, Vùng trung tâm | 10 u | Loài lớn phát hiện ở 10 u | Chưa đủ | TBD-MAP-03 |

Cách dựng camera ở [ky-thuat.md](ky-thuat.md) mục 2.6.

### 3.2 Môi trường và Oxy

| `EnvironmentTag` | `BaseOxyMultiplier` | Dùng ở | Nhãn |
|---|---|---|---|
| normal | 1 | Vành đai ngoài, mọi nơi Suit đủ cấp | REFERENCE |
| degraded | 2,5 | Suit thiếu 1 cấp (Sau MVP) | REFERENCE |
| severe | 4 | Suit thiếu từ 2 cấp (Sau MVP) | REFERENCE |

**Càng xa trạm càng khắc nghiệt** (LOCKED, Lead 2026-12-29, GD-179, từ bản 148). Một biến là quãng cách thẳng tới cửa khí Ember (0, 36), kéo cùng lúc ba thứ:

| Thứ | Thay đổi | Nơi giữ luật |
|---|---|---|
| Oxy | Hao nền nhân 1 tới 80 u, 1,1 ở 240 u, 1,25 từ 480 u, giữa hai mốc nối thẳng | [nguoi-choi.md](nguoi-choi.md) 2.2 ý 2b |
| Độ tối | Nền và vật rắn tối dần đều theo `SpaceMood` | [do-sau-thi-giac.md](do-sau-thi-giac.md) 5.1 |
| Áp lực | Không có chỉ số riêng. Mép màn tối dần, tiếng thở và nhạc nền dày dần theo đúng hệ số Oxy (PROPOSED, chưa có mẫu) | File này |

- Hệ số này nhân chồng với `BaseOxyMultiplier` ở bảng trên. Trong Station Cinder và mọi map nhánh luôn là 1.
- Khu Xa không khóa bằng nâng cấp: vẫn bay tới được, chỉ ở được ít hơn.
- Ô xa nhất của Vành đai ngoài cách cửa khí 475 u, nên hệ số cao nhất thực tế là 1,247. Các dải sau MVP giữ 1,25 cho tới khi làm chương 2.
- Các bảng đo ở mục 8 chạy trước luật này, với bình 330 và 450.

Dung lượng Oxy, mức hao và Cargo ở [nguoi-choi.md](nguoi-choi.md) mục 3. Đường cong giảm hao theo cấp Suit là TBD.

### 3.3 Loại chunk và marker

| Loại chunk (`ChunkType`) | Vai | Rủi ro | SP-R | SP-D | SP-H | SP-B | Tỷ lệ chung |
|---|---|---|---|---|---|---|---|
| Mở (OpenArea) | Khai thác, nghỉ, nhìn xa | Low | 8 | 2 | 0 đến 1 | 1 | 30% |
| Hành lang (Corridor) | Lối hẹp giữa hai mảng xác, có hazard | Medium | 3 | 1 | 1 đến 2 | 0 | 20% |
| Ổ (CreatureNest) | Nơi Driftlife tụ lại | High | 4 | 4 | 0 đến 1 | 0 | 20% |
| Xác lớn (LargeWreck) | Vật cản lớn, có túi khai thác bên trong, có chỗ nấp | Medium | 10 | 1 | 1 | 1 | 20% |
| Thưởng (RewardArea) | Thứ quý, rủi ro cao, chỉ ở Giữa và Xa | High | 6 | 2 | 2 | 0 | 10% |

Loại chunk theo gói Expedition mục 7. Số marker và tỷ lệ chung là REFERENCE. Vành đai ngoài không dùng tỷ lệ chung mà dùng trọng số theo khu, để mỗi khu có hình khối riêng (PROPOSED, bảng `ChunkTypeWeight` trong `config/chuong-1/ThamSoDon.csv`):

| Khu | Mở | Hành lang | Ổ | Xác lớn | Thưởng |
|---|---|---|---|---|---|
| Gần | 60 | 15 | 15 | 10 | 0 |
| Giữa | 20 | 30 | 15 | 30 | 5 |
| Xa | 30 | 15 | 18 | 25 | 12 |

Đây là trọng số lúc bốc. Tỷ lệ thật trên map lệch đôi chút vì hai ô kề nhau không được cùng gốc hay cùng rủi ro cao. SP-P, SP-O, SP-E chưa có số (TBD-08, TBD-05, TBD-13).

Node và container theo loại chunk, Vành đai ngoài (MVP). Dụng cụ và độ cứng ở [vat-pham.md](vat-pham.md):

| Loại chunk | SLV cho phép | Ghi chú |
|---|---|---|
| Mở | SLV-101 Mảnh vỡ trôi, SLV-102 Mạch quặng sắt, SLV-103 Khối băng trôi | Nhiều node nhỏ, ít hazard. Cụm Tháp đôi là ngoại lệ, có thêm SLV-104 (mục 6.6) |
| Hành lang | SLV-101, SLV-104 Hòm kỹ thuật vỡ | Hòm ở cạnh Cáp chập, phải canh nhịp để lấy |
| Ổ | SLV-101, SLV-102 | Node nằm giữa đàn Driftlife |
| Xác lớn | SLV-104, SLV-105 Tấm vỏ lớn | SLV-105 chỉ có ở đây. Cạnh Cáp chập là chỗ Arc Eel ở |
| Thưởng | Mọi SLV của dải trừ mảnh vỡ trôi SLV-101, có hạng hiếm | |

Vành đai trong và Vùng trung tâm (Sau MVP, REFERENCE):

| Loại chunk | Vành đai trong | Vùng trung tâm |
|---|---|---|
| Mở | SLV-201 Mạch quặng cobalt, SLV-202 Khối băng tinh | SLV-301 Mạch kính nebula, SLV-302 Túi khí plasma đông |
| Hành lang | SLV-204 Tấm hợp kim trôi | SLV-301 |
| Ổ | SLV-201 | SLV-302 trong mây khí |
| Xác lớn | SLV-203 Hòm Cradle, SLV-204 | SLV-303 Hòm Warden, có WD-02 canh |
| Thưởng | Mọi SLV của dải, có hạng hiếm | Mọi SLV của dải, có hạng hiếm |

### 3.4 Kho chunk

| Dải | Số ô | Anchor trong lưới | Ô động | Kho chunk | Nhãn |
|---|---|---|---|---|---|
| Vành đai ngoài | 144 | 2 (Ember Doorstep, lối vào Cinder), cộng 14 ô của cụm mốc và 61 ô dựng tay | 67 | 64, gồm 16 chunk và 48 bản lật, cộng 14 chunk riêng của cụm mốc | PROPOSED. 16 chunk gốc theo gói Expedition mục 7 |
| Vành đai trong | 18 | 2 (lối vào Wick, Lantern) | 16 | 32 | REFERENCE, Sau MVP |
| Vùng trung tâm | 24 | 4 (lối vào Waypost, Raft, Flint, Cradle) | 20 | 40 | REFERENCE, Sau MVP |

Mỗi chunk gốc có ba bản lật: bắc nam (đuôi -L), đông tây (đuôi -D), cả hai (đuôi -LD). Một bản được dùng nhiều lần trong một map, miễn hai ô kề nhau không cùng gốc. Dữ liệu còn đuôi -2 của lưới chữ nhật cũ. Chunk của cụm mốc không lật và chỉ dùng một lần (PROPOSED). Bản lật đổi chỗ vật cản, cổng, marker và hazard theo trục lật. Khối đặt xoay góc lệch chỉ lật vị trí, giữ nguyên góc xoay để dùng lại đúng sprite. Hazard bám vào khối như vậy phải đặt lại cho chạm khối. Bản lật nào có vật bị vướng thì dời riêng trong bản lật, bản gốc giữ nguyên. Tọa độ dời nằm ở trường `Mirror` trong `greybox-map.json`. Loại chunk, số marker, khu cho phép và rủi ro giữ như bản gốc (PROPOSED).

### 3.5 Hazard

| Mã | Tên | Hình dạng, chuyển động | Oxy mất | Đẩy, hiệu ứng | Báo trước | Nhịp | Nhãn |
|---|---|---|---|---|---|---|---|
| H01 | Mảnh trôi | Tròn, bán kính 1 u, trôi thẳng 2 u/s hết bề ngang chunk rồi quay lại đầu đường | 8 (PROTOTYPE), trúng lại sau ít nhất 2 giây (PROPOSED) | Hất một lần: cộng 4 u/s ra xa tâm mảnh (PROPOSED) | Vệt bụi 1,5 giây. Mũi tên ở mép màn 1 giây trước khi vào khung hình | Liên tục | MVP, REFERENCE |
| H02 | Cáp chập | Tia thẳng dài 4 đến 8 u, rộng 0,5 u | 12 (PROTOTYPE), tối đa một lần mỗi lần phóng | Choáng 0,5 giây | Tia lửa nhỏ 1 giây | Phóng 1,5 giây, mỗi 5 giây | MVP, REFERENCE |
| H03 | Ống xì | Luồng chữ nhật 12 x 3 u, 8 hướng | 0 (PROTOTYPE) | Đẩy liên tục theo luồng. Thử 3,2 u/s (PROPOSED), mốc so sánh 4,8 u/s | Hơi trắng 1 giây | Xì 3 giây, nghỉ 3 giây | MVP, REFERENCE |
| H04 | Dòng đá vụn | Làn rộng 6 u, đá bay 10 u/s | 10 mỗi viên | | Vạch theo làn ở mép màn và tiếng rền, 2 giây | Đợt 4 giây, nghỉ 6 giây | Sau MVP, REFERENCE |
| H05 | Băng nứt | Vỡ khi khai thác hoặc va mạnh, 6 mảnh văng | 6 mỗi mảnh | | Vết nứt sáng 1,5 giây | Một lần | Sau MVP, REFERENCE |
| H06 | Dòng trôi | Vùng lực một hướng | 0 | Đẩy 3 u/s | Hạt bụi chảy thành dòng | Luôn bật | Sau MVP, REFERENCE |
| H07 | Bùng tinh vân | Nổ bán kính 5 u | 20 | Đẩy 8 u/s | Sáng dần 2 giây | Mỗi 8 giây | Sau MVP, REFERENCE |
| H08 | Vùng nhiễu | Bán kính 15 đến 25 u | 0 | Tắt la bàn, ping và phát hiện Beacon | Nhiễu ở mép màn | Luôn bật | Sau MVP, REFERENCE |
| H09 | Hàng rào cắt | Tia giữa hai cột. Máy phát 60 HP, phá thì tắt hết chuyến | 25 | Đẩy mạnh | Tia mờ 1 giây | Bật 3 giây, tắt 2 giây | Sau MVP, REFERENCE |

Cơ hội của hazard sau MVP (PROPOSED, để không trái D-EXP-52): H04 phá vỡ node nằm trong làn. H05 làm rơi thêm băng khi người chơi lùi kịp. H06 cho bay nhanh dọc bãi vỡ. H07 làm yếu Driftlife trong bán kính. H08 là nơi giấu POI hiếm. H09 giữ hòm Warden phía sau.

Cú hất của H01 giảm tốc như thường ở 12 u/s2, nên người chơi văng thêm khoảng 0,7 u. Nhịp trúng lại là 2 giây để mảnh trôi đi qua hẳn người vừa bị hất. Với 1 giây, người đứng giữa đường trôi trúng tới 3 lần, mất 24 Oxy.

Vì sao H03 thử 3,2 u/s: 4,8 u/s bằng đúng tốc độ tối đa bậc 0, nên bay ngược luồng thì đứng yên, trái ý "đẩy ngược thì đi chậm". Ở 3,2 u/s, bay ngược còn 1,6 u/s, bay xuôi được 8 u/s. Greybox đổi qua lại được giữa hai mức, chốt ở TBD-09.

Vì sao H01 cần mũi tên ở mép màn: người chơi Dash 15 u/s gặp mảnh trôi 2 u/s thì hai bên lao vào nhau 17 u/s. Từ mép vùng nhìn 8,06 u tới người chơi chỉ còn 0,47 giây, ngắn hơn báo trước tối thiểu 1 giây.

### 3.6 Mật độ và độ khó theo dải

| Chỉ số (một người) | Vành đai ngoài | Vành đai trong | Vùng trung tâm | Nhãn |
|---|---|---|---|---|
| Marker SP-R được dùng, trước khi nhân theo khu | 25% | 38% | 35% | PROPOSED cho Vành đai ngoài (bản cũ 40%), còn lại REFERENCE, TBD-08 |
| Marker SP-D được dùng, trước khi nhân theo khu | 69% | 40% | 40% | PROPOSED cho Vành đai ngoài (bản cũ 44%, GD-125), còn lại REFERENCE, TBD-08 |
| Marker hạng hiếm, nửa gần và nửa xa của dải | 5% và 15% | 10% và 20% | 15% và 30% | REFERENCE, TBD-08 |
| Chunk có hazard | Theo khu, bảng dưới | 50% | 70% | PROPOSED cho Vành đai ngoài, còn lại REFERENCE, TBD-08 |
| Marker SP-W được dùng, từ chương 3 | 0% | 0% | 25% | REFERENCE |
| Recall Beacon mỗi ngày | 3 | 2 | 3 | PROPOSED cho Vành đai ngoài, còn lại REFERENCE |

Trong Vành đai ngoài, hai tỷ lệ SP-R và SP-D nhân thêm một hệ số theo khu của chunk, và mỗi khu có tỷ lệ hazard riêng (PROPOSED, `SpawnProfile.c1_day` trong `config/chuong-1/ThamSoDon.csv`):

| Khu | `DensityMultiplier` | SP-R được dùng | SP-D được dùng | `HazardChunkRatio` |
|---|---|---|---|---|
| Gần (`Near`) | 0,8 | 20% | 55,2% | 10% |
| Giữa (`Mid`) | 0,8 | 20% | 55,2% | 30% |
| Xa (`Far`) | 1,05 | 26,25% | 72,45% | 40% |

Tên trường thật có đuôi Near, Mid, Far, ví dụ `DensityMultiplierNear`. Hệ số chỉ áp cho chunk động, không áp cho Ember Doorstep và cụm mốc. Ember Doorstep luôn giữ 6 SLV-101. Driftlife không vào trong 40 u quanh cửa khí, ngoài đó ở khu Gần còn bớt theo quãng cách trạm (mục 2.4 ý 12, 13). Khi chơi 2 người, hệ số co-op ở mục 3.8 nhân thêm vào. Khu Gần và Giữa thưa hơn khu Xa để trả công cho quãng về dài. Khu Gần tối đa 1 đàn Sting Krill mỗi chunk. Mật độ tăng ở đợt 26 theo lời Lead "tăng mật độ và số lượng sinh vật hay tài nguyên" (PROTOTYPE). SP-D tăng lần nữa ở GD-125, tỷ lệ gốc 0,44 thành 0,69, vì Lead chơi thử thấy "Mật độ và số lượng quái cực ít và rất thấp" (PROPOSED). Tài nguyên giữ nguyên.

**Thêm Quặng ở khu Gần và Giữa: đang tắt** (GDM 2026-12-30, GD-183, thay mức 0,25 của ngày 29/12). Giữ luật và mã để thử lại sau khi có người chơi thật. Khi hệ số trên 0: rải xong mọi thứ và bù đủ `MinCount` rồi, mỗi khu thêm số node SLV-102 bằng số SLV-102 đang có trong khu nhân `OreBonus`, phần lẻ bốc ngẫu nhiên. Đếm cả node của cụm mốc và ngách.

| Trường | Giá trị |
|---|---|
| `OreBonusNear` | 0 |
| `OreBonusMid` | 0 |

- Node thêm đặt vào marker tài nguyên còn trống của khu, cách node khác từ 4 u, cách cửa khí Ember từ 8 u, giữ khoảng cách với Beacon và Cache như node thường. Không đủ chỗ thì đặt ít hơn. Khu Xa không thêm.
- Dùng luồng ngẫu nhiên riêng: mọi node, đàn và hòm khác giữ nguyên chỗ, ba buổi trong ngày có cùng node thêm.
- Ví dụ: hệ số 0,25, khu Gần có 12 node Quặng thì thêm 3.

Tỷ lệ gốc của Vành đai ngoài thấp hơn bản cũ vì với 40% thì Cargo 30 kg đầy sau khoảng 3 phút, trước khi Oxy kịp thành áp lực. Tỷ lệ từng loại node theo loại chunk và từng loài theo khu, cả ban ngày và ban đêm, ở `config/chuong-1/SpawnEntry.csv` (PROPOSED, chép ở mục 3.9).

Bốn trục độ khó của một chuyến, trọng số là REFERENCE: quãng bay ra 35%, mật độ sinh vật tấn công 30%, chunk có hazard 20%, môi trường 15%. Đường chính không bao giờ đặt hai chunk High liền nhau.

### 3.7 Lối thoát và Skiff

| Tên | Giá trị | Nhãn |
|---|---|---|
| Số Beacon ở Vành đai ngoài | 3 | PROPOSED |
| Chỗ đặt ba Beacon | Một ở khu Giữa từ cột 6 trở đi, một ở khu Xa tới cột 10, một ở khu Xa cột 11 hoặc 12 | PROPOSED |
| Bán kính phát hiện Beacon | 30 u | REFERENCE |
| Bán kính kích, bán kính hủy | 1,5 u và 2,5 u | REFERENCE |
| Thời gian giữ | 5 giây, vẫn hao Oxy, trúng đòn hoặc thả phím thì hủy | REFERENCE |
| Bán kính vật kéo đi cùng | 3 u | REFERENCE |
| Vùng quanh Beacon không có hazard | 8 u | REFERENCE |
| Khoảng cách hai Beacon trong cùng dải | Ít nhất 2 cột | REFERENCE |
| Thời gian chuyển cảnh về trạm | Chưa có | TBD-07 |
| Cảnh Skiff đi | 8 giây | REFERENCE, Sau MVP |

### 3.8 Hệ số số người

Mỗi nhóm nội dung có hệ số riêng (LOCKED D-EXP-51). Số người lấy lúc xuất phát, không đổi giữa chuyến.

| Nhóm | 1 người | 2 người | Vì sao | Nhãn |
|---|---|---|---|---|
| Tài nguyên | x 1,00 | x 1,30 | Hai người nhặt nhanh hơn, vẫn phải chia đường | REFERENCE |
| Driftlife | x 1,00 | x 1,30 | Như trên | REFERENCE |
| Hazard | x 1,00 | x 1,00 | Thêm hazard không làm co-op vui hơn | PROPOSED |
| POI | x 1,00 | x 1,00 | Thứ hiếm vẫn hiếm | PROPOSED |
| Oxygen Cache | x 1,00 | Chưa có | Hai bình Oxy, có Chia Oxy | Một người: 4 điểm mỗi ngày, hai ở Giữa, hai ở Xa, mỗi điểm dùng một lần (PROPOSED, `UseLimitPerTrip` giữ tên cũ, là tổng số điểm của một ngày). Hai người: TBD-05 |
| Recall Beacon | 3 | 3 | Dùng được nhiều lần | PROPOSED |

HP và sức chống bắt do gd-combat giữ. Loot của một node không nhân theo số người (LOCKED D-EXP-14).

Bảng dưới cho 1 đến 4 người, giữ để thử sau MVP. Mức gốc nhân k(N) = 1 + a x (N trừ 1). Script trong `tools/` và `sim/` đọc cột a, nên giữ nguyên dạng bảng (REFERENCE):

| Dải | a | k(2) | k(3) | k(4) |
|---|---|---|---|---|
| Vành đai ngoài | 0,30 | 1,30 | 1,60 | 1,90 |
| Vành đai trong | 0,25 | 1,25 | 1,50 | 1,75 |
| Vùng trung tâm | 0,38 | 1,38 | 1,76 | 2,14 |

### 3.9 Phân bố ngày và đêm

Tỷ lệ từng loài trong số nhóm Driftlife của khu, chép từ `config/chuong-1/SpawnEntry.csv` (PROPOSED). Mọi loài đều có mặt ở mọi khu. Số nhóm ban đêm dùng chung hệ số khu với ban ngày. Chưa sim chuyến đêm.

| Loài | Gần, ngày | Giữa, ngày | Xa, ngày | Gần, đêm | Giữa, đêm | Xa, đêm |
|---|---|---|---|---|---|---|
| Driftmoth | 66% | 40% | 23% | 32% | 48% | 35% |
| Skitter Ray | 31% | 29% | 23% | 57% | 16% | 40% |
| Sting Krill | 2% | 18% | 29% | 9% | 22% | 7% |
| Arc Eel | 1% | 13% | 25% | 2% | 14% | 18% |

Các nội dung khác mới có ý đồ. Ban đêm chưa có bảng tài nguyên riêng nên đang dùng bảng ban ngày. "Ít" không có nghĩa là không có:

| Nội dung khác | Gần, ngày | Giữa, ngày | Xa, ngày | Khác biệt ban đêm |
|---|---|---|---|---|
| Phế liệu rời, container | Nhiều | Vừa | Ít | Container ở Xa nhiều hơn |
| Khoáng, băng | Ít | Nhiều | Vừa | Như ban ngày |
| Xác gắn cứng | Ít | Vừa | Vừa | Như ban ngày |
| POI đặc biệt | Không bảo đảm | Ít | Nhiều nhất | Có POI chỉ mở ban đêm, tùy chọn |
| Hazard | Ít | Vừa | Nhiều | Như ban ngày, để đêm không mặc định khó hơn |

Ý đồ ban đêm: khu Xa bớt Sting Krill nên dễ khai thác hơn, đổi lại đường qua khu Giữa gắt hơn. Người chơi có lý do đi đêm mà không thấy bị phạt.

Kiểm khi sim hoặc bay thử chuyến đêm:
- Vào được Ember Doorstep và ra khỏi Corridor ban đêm mà không bị loài tấn công chặn ngay cửa.
- Tổng giá trị kỳ vọng một chuyến đêm không vượt xa một chuyến ngày, để Giờ giao thương vẫn là lựa chọn thật.

### 3.10 Bảng config và nơi giữ luật

| Bảng CFG-03 | GD chỉnh gì | Luật ở mục | Trạng thái dữ liệu |
|---|---|---|---|
| ZoneDefinition | Thứ tự dải, điều kiện mở, chunk được dùng, profile kèm theo | 2.1, 2.2 | `RecommendedSuitTier`, `NightSpawnProfileID` TBD |
| MapLayout | Kiểu sinh, lưới, cỡ chunk, bề rộng lối, số lần thử, map dự phòng | 2.9, 3.1 | Lưới PROTOTYPE. `FallbackLayoutAssetID` TBD-07 |
| ChunkDefinition | Loại, trọng số, khu cho phép, rủi ro, marker | 3.3, 3.4, 6.4 | PROTOTYPE |
| Connector | Vị trí, hướng, bề rộng chỗ nối | 2.1, 6.4 | Bề rộng REFERENCE |
| Landmark | Loại mốc, cố định hay không, bán kính phát hiện, điều kiện mở | 2.1, 2.12 | Vị trí, bán kính TBD-07 |
| MapAnchorInstance | Mốc nào ở ô nào | 6.4 | TBD-07 |
| NavigationProfile | Minimap, World Map, sương, chia sẻ, pin | 2.12 | Các cờ LOCKED. `RevealRadius` TBD-10 |
| SpawnMarker | Loại, tag, khoảng cách tối thiểu | 2.4 | PROTOTYPE, `SpawnRadius` TBD |
| SpawnProfile | Ngân sách từng nhóm theo khu và pha | 2.4, 3.6, 3.9 | TBD-08 |
| SpawnEntry | Thứ gì sinh, trọng số, tối thiểu, tối đa | 2.4, 3.3, 3.9 | TBD-08 |
| SpawnScalingProfile | Hệ số co-op từng nhóm | 3.8 | PROTOTYPE |
| HazardProfile | Hình dạng, nhịp, Oxy mất, lực đẩy, lối né | 2.3, 3.5 | Oxy PROTOTYPE, còn lại TBD-09 |
| EnvironmentProfile | Hệ số hao Oxy | 2.2, 3.2 | REFERENCE |
| ExtractionProfile (CFG-02) | Bề rộng Corridor, số và thông số Beacon | 2.5, 3.7 | Beacon REFERENCE, bề rộng TBD-07 |

Thứ tự ghi đè khi một số có nhiều nguồn: gốc, chương, khu, pha, khu theo pha, co-op (PROPOSED I-CFG-02). Các cờ không được đổi: `RespawnWithinExpedition` = false, `RequiredBypass` = true, `AutoRouteEnabled` = false, `ShowOrdinaryResourcesCreatures` = false (LOCKED).

### 3.11 Vùng, hẻm và ngách của Vành đai ngoài

Tên tiếng Anh là tên hiện trên map, bên dưới là một câu tiếng Việt nhỏ tả nơi đó trông thế nào, không ghi công dụng hay đường đi (Lead 2026-12-24). Mọi tên là [TẠM].

| Loại | Tên trong tài liệu | Tên tiếng Anh | Chú thích |
|---|---|---|---|
| Vùng | Vũng Nhà | Home Basin | Vùng trời rộng quanh trạm Ember, chỉ có vài mảnh vỏ tàu trôi chậm. |
| Vùng | Vịnh Cinder | Cinder Bay | Vịnh tròn kẹp giữa các bờ xác tàu, nơi trạm Cinder mắc lại. |
| Vùng | Bãi Xẻ | Wrecker's Reach | Bãi xác tàu rộng, thân tàu gãy nằm nghiêng ngả quanh một vỏ tàu lớn. |
| Vùng | Lạch Dài | Long Channel | Lạch dài uốn cong, một bên là thân tàu dựng như bức tường. |
| Vùng | Vực Trống | The Great Hollow | Khoảng không mênh mông, đứng giữa không thấy bờ, quanh rìa là những cụm đá lớn. |
| Vùng | Ngón Bắc | North Spur | Nhánh cụt ăn sâu về phía bắc, đá trôi dày thành từng cụm. |
| Vùng | Mũi Đông | East Point | Mũi cuối cùng của bãi vỡ, đối diện bức tường mảnh vỡ Shatterline. |
| Vùng | Móc Nam | South Hook | Vùng cong như lưỡi câu, tối và lạnh, cáp đứt còn phóng tia điện. |
| Hẻm | Hẻm Sống Tàu | Keel Pass | Khe hẹp len giữa mạn The Keel và bờ xác tàu. |
| Hẻm | Cổ Gãy | Broken Neck | Khe giữa hai đoạn thân tàu gãy rời. |
| Hẻm | Khe Đuôi | Stern Gap | Khe hở phía sau đuôi The Keel. |
| Hẻm | Hẻm Đôi Thân | Twin Hull Alley | Lối hẹp chạy giữa hai thân tàu nằm sát nhau. |
| Ngách | Túi Phao | Buoy Pocket | Hốc nhỏ có chiếc phao cũ, đèn vàng vẫn chớp chậm. |
| Ngách | Hốc Cánh Gãy | Snapped Wing | Hốc nằm sau một mảnh cánh tàu gãy sơn cam. |
| Ngách | Khoang Kẹt | Jammed Bay | Khoang tàu kẹt cửa, ánh đèn bên trong hắt ra qua khe hở. |
| Ngách | Bụng Tàu | Keel Belly | Lòng rỗng của The Keel, tối và chật, hai đầu thủng thông ra ngoài. |
| Ngách | Boong Dưới | Lower Deck | Boong dưới của một con tàu vỡ, dây đèn đứt treo lơ lửng. |
| Ngách | Tháp Nghiêng | Leaning Mast | Tháp ăng ten đổ nghiêng, vắt ngang một hốc xác tàu. |
| Ngách | Mắt Đá | Stone Eye | Hang tròn như con mắt, trong khe đá có quặng phát sáng. |
| Ngách | Hang Sáng | Glow Cavern | Hang tối sáng lên ánh xanh của bầy Arc Eel trú bên trong. |
| Ngách | Đuôi Móc | Hook's Tail | Hốc ở cuối South Hook, cáp chập điện lóe sáng liên tục. |
| Ngách | Khe Rạn | Shatter Gap | Khe nứt sát Shatterline, có vệt sáng rò qua từ phía bên kia. |
| Cụm mốc | Tháp Đôi | Twin Spires | Hai chân tháp cụt còn sót lại, nằm đối nhau như hai trụ cổng. |
| Cụm mốc | Thân Tàu Dài | Long Hull | Thân tàu hẹp và dài, nằm thẳng như một bức vách. |
| Cụm mốc | Bãi Tàu Vỡ | Broken Yard | Vỏ tàu lớn trơ trọi giữa bãi, hòm kỹ thuật văng khắp xung quanh. |
| Cụm mốc | Vương Miện Đá | Stone Crown | Mũi tàu cắm giữa chùm đá lớn, nhìn như chiếc vương miện. |
| Cụm mốc | Kho Lạnh | Cold Vault | Hai thân tàu chở hàng lạnh nằm song song, cáp điện chập chờn ở khe giữa. |
| Xác lớn | Sống Tàu | The Keel | Xác tàu lớn nhất ở đây, nằm chéo và đã rỗng ruột. |

Mọi số trong mục này là PROPOSED, đo bằng script trên `ban-giao/art/map-dang-a.json`.

| Tên | Giá trị |
|---|---|
| Diện tích trong viền | 93.100 u², gồm vật cản |
| Khu Gần, Giữa, Xa | 18.000, 35.600, 39.500 u² |
| Phạm vi | x từ 0 tới 480, y từ -123 tới 218 |
| Lưới ô 40 x 24 u | 12 cột x 14 hàng, hàng dưới cùng bắt đầu ở y = -120. Dùng 144 ô: 67 ô ghép chunk, 61 ô dựng tay ở mép, hẻm và ngách, 14 ô cụm mốc, 2 ô cố định |
| Cạnh viền thẳng dài nhất | 72 u, là mép hành lang. Mức tối đa 80 u |
| Cửa khí tới điểm xa nhất | 560 u, 93 giây |
| Oxy 330 còn lại sau khi tới đó rồi về hành lang, đo trước GD-179 | 143 |
| Khe nhỏ nhất trong lòng map | 3 u |
| Ranh Gần và Giữa | Cổng Tháp Đôi và đầu tây Hẻm Đôi Thân |
| Ranh Giữa và Xa | Đầu đông Cổ Gãy và đầu đông Khe Đuôi |

| Vùng | Khu | Dáng, cỡ | Diện tích (u²) | Cảm giác | Ngách | Mốc trong vùng |
|---|---|---|---|---|---|---|
| Vũng Nhà | Gần | Vũng ba thùy, 122 x 210 u | 16.000 | Dễ thở, ngoái lại là thấy trạm | 1, 2 | Ember Doorstep, Tháp Đôi đứng làm cổng ra |
| Vịnh Cinder | Giữa | Vịnh tròn, 86 x 95 u | 6.000 | Chỗ dừng, chọn đường bắc hay nam | 3 | Lối vào Cinder |
| Bãi Xẻ | Giữa | Lòng chảo, 149 x 110 u | 11.700 | Ra khỏi hẻm là mở ra | 6 | Bãi Tàu Vỡ |
| Lạch Dài | Giữa | Lạch cong, 190 x 115 u | 10.500 | Trôi dọc vách tàu dài | 5 | Thân Tàu Dài |
| Vực Trống | Xa | Lòng chảo, 157 x 157 u | 17.700 | Rộng nhất map | | Vương Miện Đá |
| Ngón Bắc | Xa | Ngón cong, 116 x 112 u | 7.200 | Đi sâu vào ngõ cụt lớn | 7 | |
| Mũi Đông | Xa | Mũi thẳng ra Rạn vụn | 3.200 | Chạm tường của dải sau | 8, 10 | Rạn vụn |
| Móc Nam | Xa | Móc câu quặp về tây, 93 x 102 u | 6.700 | Nguy hiểm, quay đầu mới ra được | 9 | Kho Lạnh |

Diện tích vùng làm tròn, chưa tính ngách và hẻm. Sống Tàu dài 136 u, rộng 44 u, nằm chéo 30 độ, lòng rỗng khoảng 2.200 u².

| Hẻm | Khu | Nối | Rộng nhỏ nhất (u) |
|---|---|---|---|
| Hẻm Sống Tàu | Giữa | Vịnh Cinder và Bãi Xẻ | 10 |
| Cổ Gãy | Giữa | Bãi Xẻ và Vực Trống | 12 |
| Khe Đuôi | Giữa | Lạch Dài và Vực Trống | 12 |
| Hẻm Đôi Thân | Giữa | Vũng Nhà và Lạch Dài | 10 |

| Số | Ngách | Khu | Giây bay từ cửa khí | Dấu hiệu khi mở | Thưởng |
|---|---|---|---|---|---|
| 1 | Túi Phao | Gần | 18 | Phao đèn vàng chớp chậm | 1 SLV-104 |
| 2 | Hốc Cánh Gãy | Gần | 21 | Mảnh cánh sơn cam | 3 SLV-102 |
| 3 | Khoang Kẹt | Giữa | 22 | Cửa khoang hé, sáng bên trong | Oxygen Cache |
| 4 | Bụng Tàu | Giữa | 47 | Hai lỗ thủng có đèn viền | 2 SLV-105, đường tắt giữa Bãi Xẻ và Lạch Dài |
| 5 | Boong Dưới | Giữa | 41 | Dây đèn boong đứt | 1 SLV-104, 1 SLV-105 |
| 6 | Tháp Nghiêng | Giữa | 52 | Tháp ăng ten nghiêng ra ngoài | Oxygen Cache |
| 7 | Mắt Đá | Xa | 72 | Quặng sáng trong khe đá | 3 SLV-103 |
| 8 | Hang Sáng | Xa | 85 | Ánh xanh của Driftlife | 1 nhóm Arc Eel |
| 9 | Đuôi Móc | Xa | 78 | Tia chập của Cáp chập | 2 SLV-105, có Cáp chập |
| 10 | Khe Rạn | Xa | 84 | Vệt sáng rò qua Rạn vụn | Oxygen Cache |

Miệng ngách rộng 8 đến 10 u.

| Đá trong lòng map | Gần | Giữa | Xa |
|---|---|---|---|
| Viên trên 1000 u² ở map ví dụ | 0,67 | 0,95 | 5,7 |
| Thân tàu lẻ, đổi mỗi ngày | 8 | 22 | 17 |

## 4. Trường hợp biên

| Trường hợp | Xử lý | Nhãn |
|---|---|---|
| Vừa xuất phát, còn đứng trong Corridor | Lệnh Return to Station có sẵn. Về ngay vẫn tính đã dùng pha | LOCKED P-GDM-11. Phần tính đã dùng pha là PROPOSED |
| Bị hazard đẩy hoặc bay lố vào Corridor | Không tự về trạm. Phải xác nhận | PROPOSED |
| Đang bị đuổi mà vào Corridor | Thoát được ngay khi xác nhận. Driftlife không vào Corridor | PROPOSED |
| Ngạt khi ở trong Corridor | Theo [nguoi-choi.md](nguoi-choi.md) mục 2.3 | Link |
| Giữ Beacon xong đúng lúc Oxy về 0 | Giữ xong tính trước, người chơi thoát | REFERENCE |
| Hai người giữ cùng một Beacon | Tính riêng từng người | REFERENCE |
| Beacon rơi vào Vùng nhiễu | Bố cục bị loại, sinh lại | REFERENCE, Sau MVP |
| Hết số lần thử sinh ở mục 3.1 mà vẫn hỏng | Dùng map dự phòng, ghi log seed | REFERENCE |
| Vật cản của chunk nằm đè đường tới Cinder | Vật đó bị bỏ. Đường chính và khoảng trước lối vào Cinder luôn để trống | PROPOSED |
| Chunk bị viền cắt ngang | Chỉ giữ vật cản có tâm trong viền và marker nằm trong viền | PROPOSED |
| Hazard nằm trùng vùng khai thác | Node cách vùng gây hại ít nhất 2 u. Vẫn được đặt cạnh nhau có chủ ý, trong khoảng 2 đến 4 u | REFERENCE |
| Thoát game giữa chuyến | Đồ trong chuyến mất, pha đã dùng. Chuyến sau trong ngày vẫn map đó, về như lúc chuyến dở xuất phát | REFERENCE K23, sửa theo GD-176 |
| Người vào phiên giữa chuyến | Chờ tới khi chuyến kết thúc. Số người của map không đổi | REFERENCE, TBD-06 |
| Người rời phiên giữa chuyến | Map không sinh lại, mật độ giữ nguyên | PROPOSED |
| Một người ở Cinder, một người ở The Wake | Cho phép. Luật Oxy theo nơi từng người đứng | REFERENCE |
| Có Bộ kích nguồn nhưng chưa cứu Linh, C1.8 chưa tới | D1 mở được, D2 vẫn đóng. Không có thứ tự nào làm kẹt truyện | LOCKED D-C1-05 |
| Bỏ trận Scrapmaw giữa chừng | Cả nhóm ra khỏi C6 thì boss về trạng thái đầu sau khoảng chờ do gd-combat đặt | LOCKED D-EXP-31 |
| Chuyến hỏng sau khi hạ Scrapmaw | Boss không sống lại. Loot truyện nằm lại ở C6 | LOCKED D-EXP-32 |
| Kéo buồng qua đường Mảnh trôi, buồng bị va | Buồng không hỏng, chỉ bị đẩy | PROPOSED |
| Đi Night Expedition khi chưa mở Cinder | Không xảy ra, đêm mở ở C1.8, sau khi đã cứu Linh | LOCKED D-C1-07 |

## 5. Ràng buộc

| Ràng buộc | Vì sao |
|---|---|
| Mọi điểm vào được đều có đường về Corridor không cần dụng cụ | Người chơi không bao giờ kẹt vì thiếu đồ (V-010) |
| Mọi hazard có lối né đủ rộng cho người bay, tối thiểu 3 u | D-EXP-53, V-011 |
| Vật liệu sửa vòi hãm và Xưởng có đủ ở nguồn nhặt tay, Drill, container | D-C1-16, tránh kẹt ở chương 1 |
| Không nhiệm vụ chính nào chỉ làm được ban đêm | D-C1-07, V-013 |
| Khu Linh tới được mà không qua C6 | P-GDM-03 |
| MVP có một bộ kit chunk cho Vành đai ngoài và một bộ nội thất Seed Station | Nhóm có 1 artist, phạm vi bị giới hạn bởi Art |
| Seed giống nhau thì map giống nhau trên mọi máy | Co-op dựng map từ seed |

## 6. Yêu cầu cho engineer

### 6.1 Dữ liệu và lưu

- Mỗi chunk là một prefab. Marker là điểm đặt sẵn, không va chạm. Trường dữ liệu theo CFG-03 (mục 3.10).
- Lưu theo thế giới: số ngày và seed của ngày, danh sách đã lấy trong ngày, mốc cố định đã biết, trạng thái map nhánh (cửa, boss, vật đã lấy, buồng đã cứu). Vùng đã khám phá trên bản đồ giữ qua chuyến và qua ngày (Lead 2026-12-29, GD-158). Địa hình của ngày hiện ở mọi ô đã mở. Container, quặng và Beacon hiện khi đã tới gần, giữ dấu tới hết ngày (GD-170, GD-176).
- Danh sách đã lấy trong ngày (GD-176, luật ở mục 2.9.1), dưới 10 KB. Mã đọc từ map vừa dựng, không đặt mã mới:

| Thứ | Mã lưu, ví dụ | Lưu gì | Dùng chung cho |
|---|---|---|---|
| Quặng, phế liệu rời, hòm ngoài trời | Mã node: `TN-001`, `11-13:T12` | Đã lấy | Sáng, chiều, đêm |
| Hòm thường trong Station Cinder | Mã vật: `BOX-C2` | Đã mở | Sáng, chiều, đêm |
| Đồ rơi từ node hay hòm chưa nhặt hết | Mã của node hay hòm đó, không dùng `drop:n` vì số này đếm lại mỗi chuyến | Từng `ItemID` và số còn lại | Sáng, chiều, đêm |
| Oxygen Cache | Mã điểm: `CACHE-2` | Đã dùng | Sáng, chiều, đêm |
| Driftlife ban ngày | Mã đàn, tức `groupId`: `EMBER:C1`, không lưu theo từng con `EMBER:C1:3` | Số con đã bắt hay đã hạ | Sáng, chiều |
| Driftlife ban đêm | Mã đàn, để ở danh sách riêng | Số con đã bắt hay đã hạ | Đêm |
| Dấu đã thấy trên bản đồ | Mã node, hòm, Beacon `BC-1`, ngách `NG-1` | Đã thấy | Sáng, chiều, đêm |

- Đàn ngày và đàn đêm phải để hai danh sách. Cùng một mã có ở cả hai buổi nhưng là hai đàn khác nhau.
- Mã trong The Wake và Station Cinder để riêng theo cảnh.
- Luôn dựng map đủ rồi mới đánh dấu đã lấy. Bỏ vật ra trước khi dựng thì các vật sau đổi chỗ, đổi mã.
- Danh sách ghi kèm số ngày, seed và số `BAN_GAME` (ở `greybox-web/src/game/index.mjs`). Khác một trong ba thì coi như chưa lấy gì. Không dùng `LayoutHash`, vì đổi luật rải đồ thì map đổi mà mã này vẫn giữ nguyên. **Ai đổi thứ làm map sinh ra khác đi thì phải tăng `BAN_GAME` thêm 1:** mã của bộ sinh, chunk, hình map, tỷ lệ rải trong config, `SpawnRules`. Quên tăng thì ván đang chơi dở trong ngày có thể trừ nhầm đồ, tới sáng hôm sau thì hết. Mã không còn trên map thì bỏ qua, không báo lỗi.
- Chỉ ghi khi chuyến kết thúc mà có người về được. Xóa khi ngủ. Ván cũ không có danh sách này thì coi như chưa lấy gì.
- Không nằm trong danh sách này vì nhớ mãi: cửa, boss, buồng, vật truyện, loot của Scrapmaw (`BS-1:LOOT`), Blueprint đã học.
- Host chọn nội dung và giữ trạng thái node, container, hazard. Đồng bộ ở [ky-thuat.md](ky-thuat.md) mục 2.2.
- Khám phá là một lớp dữ liệu chung của nhóm, gộp từ mọi người chơi.

### 6.2 Sự kiện cần ghi

Bắt đầu chuyến (seed, pha, số người, số lần thử), vào khu, vào dải, thấy Beacon, bắt đầu giữ, hủy, thoát (lối nào, còn bao nhiêu Oxy và Cargo), trúng hazard (mã, Oxy mất), vào và ra map nhánh, mở khóa, rơi vào map dự phòng. Tên event do gd-tech giữ.

### 6.3 Tool cần

1. Map Visualizer: nhập seed, chương, pha, số người. Vẽ sơ đồ chunk, anchor, đường ngắn nhất, đường vòng, bản đồ nhiệt mật độ, so ngày với đêm. Chạy được nhiều seed liền nhau.
2. Kiểm chunk: khe hở giữa hai vật cản ít nhất 3 u, node cách vùng gây hại đúng khoảng, mỗi hazard có lối né đo bằng khoảng hở thật.
3. Kiểm map: bay tới được mọi ngách đang mở, Beacon và node từ cửa khí, mức lách tắt ngoài viền, quãng bay trống, số chunk trùng với chuyến trước. Bản web đã có `tools/kiem-map-dang-a.mjs`.
4. Bật tắt trong Unity: hiện ranh chunk, marker, vùng Corridor, bán kính Beacon.

### 6.4 Greybox Vành đai ngoài

Mục này là map chữ nhật 12 x 8 trước khi có hình dáng. Bản web không bay trên nó nữa, map đang dùng ở mục 2.9, 2.14 và 3.11. Còn dùng từ mục này: tọa độ Station Ember, Ember Doorstep, lối vào Cinder, Rạn vụn, và bảng kho 16 chunk. Riêng cột Cổng chỉ để dựng chunk.

PROTOTYPE I-C1-01, chốt ở TBD-07 và TBD-C1-02. 1 u là 1 đơn vị Unity. Tọa độ (x, y) là mặt bằng: x là trục X, y là trục Z. Gốc x = 0 ở cửa khí. y chạy từ -48 ở rìa nam tới 144 ở rìa bắc. Lưới thêm hai hàng ở phía bắc và hai hàng ở phía nam so với bản trước, nên Ember Doorstep, cửa khí và lối vào Cinder giữ nguyên tọa độ.

```
             | rìa gần                                                                        rìa xa |
   y=144  +---+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+###+
          |   |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |   |
          |   |       |       |       |       |       |       |       |       |       |       |       |       |   |
   y=120  +---+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+###+
          | R |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |   |
          | E |       |       |       |       |       |       |       |       |       |       |       |       |   |
   y=96   +---+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+###+
          | C |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |   |
          | O |       |       |       |       |       |       |       |       |       |       |       |       | R |
   y=72   +---+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+###+
          | V |  động |  động |Lối vào|  động |  động |  động |  động |  động |  động |  động |  động |  động | Ạ |
          | E |       |       | CINDER|       |       |       |       |       |       |       |       |       | N |
   y=48   +---+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+###+
  EMBER  >| R | EMBER |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |   |
          | Y | DOOR  |       |       |       |       |       |       |       |       |       |       |       | V |
   y=24   +---+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+###+
          |   |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động | Ụ |
          | C |       |       |       |       |       |       |       |       |       |       |       |       | N |
   y=0    +---+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+###+
          | O |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |   |
          | R |       |       |       |       |       |       |       |       |       |       |       |       |   |
   y=-24  +---+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+###+
          | R |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |  động |   |
          | I |       |       |       |       |       |       |       |       |       |       |       |       |   |
   y=-48  +---+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+-------+###+
             0       40      80      120     160     200     240     280     320     360     400     440     480     488
             |      GẦN      |                  GIỮA                 |                   XA                  |
```

Đường kẻ trong sơ đồ chỉ để dev dựng. Trong game không có đường nào.

| Phần | Tọa độ (u) | Ghi chú |
|---|---|---|
| Station Ember (vỏ ngoài) | x từ -40 đến -6, y từ 14 đến 47 | Vừa cụm khoang MVP rộng 34 x 33 u. Nằm ngoài vùng chơi, chỉ để nhìn. Người chơi xuất phát ở (0, 36) (PROPOSED) |
| Recovery Corridor | Dải ngay phía tây x = 0, y từ -48 đến 144 | Bề rộng TBD-07. Phần trước Ember là khoảng trước cửa khí. Greybox thử 6 u, x từ -6 đến 0 |
| Ember Doorstep | x từ 0 đến 40, y từ 24 đến 48 | Cố định, bốn phía mở. 6 SP-R phế liệu luôn có, không Driftlife, không hazard. Hai máy của bến nhô lên mặt bay nên chặn người: thân cẩu tròn bán kính 0,6 u ở (6,1, 31,9), dãy tủ 3,35 x 0,9 u ở (5,225, 40,45) (PROPOSED) |
| Lối vào Station Cinder | x từ 80 đến 120, y từ 48 đến 72 | Cố định. Vỏ xác 32 x 16 u, cửa ở cạnh nam, rộng 4 u (PROPOSED). Mở phía tây, đông, nam. Phía bắc đóng, sau đó còn ba hàng chunk |
| Rạn vụn | x từ 480 đến 488, y từ -48 đến 144 | Va chạm cứng, có khe khi sang chương 2 |
| Rìa bắc và nam | y = 144 và y = -48 | Va chạm vô hình sau lớp mảnh vỡ dày |

Corridor nằm giữa vỏ trạm và bãi vỡ nên hai thứ không đè nhau. Đổi bề rộng Corridor ở TBD-07 thì dời vỏ trạm theo.

Lớp va chạm:

| Lớp | Dùng cho | Người chơi | Driftlife |
|---|---|---|---|
| Rắn | Vỏ xác, thiên thạch lớn, Rạn vụn, rìa map | Chặn | Chặn |
| Vụn | Vật trôi nhỏ | Đẩy được | Đẩy được |
| Hazard | Vùng gây hại hoặc đẩy | Trigger | Trigger |
| Lối | Corridor, Beacon, cửa map nhánh | Trigger | Không |
| Marker | Điểm sinh | Không | Không |

Góc va chạm của vật cản ghép trong chunk là chữ nhật, hình chỉ được vát góc tối đa 0,4 u để người chơi không khựng ở chỗ mắt thấy trống. Riêng sáu khối vỏ Station Cinder giữ góc vát lớn của hình, nên va chạm trong bản Unity vát theo hình. Greybox giữ chữ nhật: vát chỉ làm khối nhỏ đi nên khe quanh Cinder không hẹp hơn số đã đo (PROPOSED).

Kho 16 chunk. Cổng ghi theo thứ tự tây, đông, bắc, nam, 1 là mở. Số marker là REFERENCE. Cột Khu là `DepthTags` (PROPOSED). Bảng chỉ ghi bản gốc, bản lật theo luật ở mục 3.4: lật bắc nam thì cổng bắc và nam đổi chỗ, lật đông tây thì cổng tây và đông đổi chỗ:

| ID | Loại | Cổng | SP-R | SP-D | SP-H cho phép | SP-B | Khu |
|---|---|---|---|---|---|---|---|
| G-M01 | Mở | 1111 | 8 | 2 | H01 | 1 | Gần, Giữa, Xa |
| G-M02 | Mở | 1110 | 8 | 2 | H01, H03 | 1 | Gần, Giữa, Xa |
| G-M03 | Mở | 1101 | 8 | 2 | H01 | 1 | Gần, Giữa, Xa |
| G-M04 | Mở | 1111 | 8 | 2 | H03 | 1 | Giữa, Xa |
| G-M05 | Mở | 0111 | 8 | 2 | H01 | 1 | Giữa, Xa |
| G-H01 | Hành lang | 1100 | 3 | 1 | H02 | 0 | Gần, Giữa, Xa |
| G-H02 | Hành lang | 1100 | 3 | 1 | H01, H03 | 0 | Gần, Giữa, Xa |
| G-H03 | Hành lang | 0011 | 3 | 1 | H03 | 0 | Giữa, Xa |
| G-O01 | Ổ | 1110 | 4 | 4 | H01 | 0 | Gần, Giữa, Xa |
| G-O02 | Ổ | 1010 | 4 | 4 | không | 0 | Giữa, Xa |
| G-O03 | Ổ | 1101 | 4 | 4 | H02 | 0 | Giữa, Xa |
| G-X01 | Xác lớn | 1100 | 10 | 1 | H02 | 1 | Gần, Giữa, Xa |
| G-X02 | Xác lớn | 1110 | 10 | 1 | H01 | 1 | Giữa, Xa |
| G-X03 | Xác lớn | 1101 | 10 | 1 | H02 | 1 | Gần, Giữa, Xa |
| G-T01 | Thưởng | 1001 | 6 | 2 | H01, H02 | 0 | Giữa, Xa |
| G-T02 | Thưởng | 0110 | 6 | 2 | H02, H03 | 0 | Giữa, Xa |

- Chunk ở cột 1 phải mở phía tây để nối thẳng với Corridor. Bản gốc G-M05 và G-H03 đóng phía tây nên không dùng cho khu Gần.
- G-O01, G-T01, G-T02 mở thêm một cổng để dễ khớp với chunk bên cạnh (PROPOSED).
- Marker SP-D của chunk Mở và Ổ có tag "mảnh vỡ nhỏ" (Driftmoth, Sting Krill, Skitter Ray). Marker SP-D của Xác lớn và chunk có H02 có tag "xác có điện" (Arc Eel).
- Ba chunk chưa rõ tag (PROPOSED): SP-D của G-O03 mang cả hai tag, vì đây là chunk Ổ và có H02. SP-D của G-H02 và G-H03 mang tag "mảnh vỡ nhỏ", vì là Hành lang không có H02.

Map dự phòng dựng tay. Lưới 12 x 8 (PROPOSED), theo luật khớp cổng cũ, có đủ 5 cụm mốc và 3 Beacon. Bảng này chỉ còn để cổng `kiem-greybox` kiểm dữ liệu chunk. Trong game, map dự phòng là map ví dụ (`Example`) trong `ban-giao/greybox-web/map-dang-a.json`. Bảng khớp `FallbackLayout.Cells` của `greybox-map.json` bản 19. Đổi `ChunkTypeWeight` thì phải tạo lại bảng này. Đổi hệ số mật độ hay `SpawnEntry` thì bảng giữ nguyên, chỉ sinh lại nội dung mẫu `SpawnSample` và `CachePlacements` trong JSON. Cột Hàng ghi số hàng, hàng 1 là hàng của Ember Doorstep, hàng -2 là hàng cực nam:

| Hàng | Cột 1 | Cột 2 | Cột 3 | Cột 4 | Cột 5 | Cột 6 | Cột 7 | Cột 8 | Cột 9 | Cột 10 | Cột 11 | Cột 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 | G-M03-2 | G-H01-LD | LM-BROKENYARD-C | LM-BROKENYARD-D | G-X01-D | G-H02 | G-O01 | G-M02-LD | G-X02 | LM-COLDVAULT-A | LM-COLDVAULT-B | G-M04-D |
| 4 | G-M01-2 | G-M03-D | LM-BROKENYARD-A | LM-BROKENYARD-B | G-X02-LD-2 | G-X03-2 | G-X01-LD | G-M05-LD | G-T01-D | G-M03-LD-2 | G-M01-D | G-T01-L-2 |
| 3 | LM-TWINSPIRE-A | LM-TWINSPIRE-B | G-M02-D | G-M04-LD | G-X03-L-2 | G-M01-D-2 | G-H01-D | G-M01 | G-M04 | G-H01-2 | G-M04-2 | G-O01-L |
| 2 | G-M01-LD | G-M02-D-2 | Lối vào Cinder | G-X03-LD | G-H01-L-2 | G-X02-2 | G-H02-L | G-X02-D-2 | G-O01-D-2 | G-X03-D-2 | G-O01-2 | G-M03-L-2 |
| 1 | Ember Doorstep | G-X01-LD-2 | G-X03-LD-2 | G-H02-LD | LM-LONGHULL-A | LM-LONGHULL-B | G-X01 | G-M03 | G-X01-L | G-M01-L | G-M02-LD-2 | G-O01-LD-2 |
| 0 | G-O01-D | G-H01-LD-2 | G-X01-2 | G-H01 | G-O03-L | G-M04-LD-2 | G-O01-L-2 | G-M04-D-2 | G-O03-2 | G-X02-D | G-M04-L-2 | G-M05-D-2 |
| -1 | G-X03-D | G-M02-L-2 | G-X02-LD | G-O01-LD | G-X02-L-2 | G-M05-D | G-H03-LD | G-T02-2 | G-X03-L | G-H02-D-2 | LM-STONECROWN-C | LM-STONECROWN-D |
| -2 | G-M01-L-2 | G-M03-L | G-O02 | G-H03-LD-2 | G-M05-L-2 | G-O03-LD-2 | G-M01-LD-2 | G-H02-2 | G-H01-L | G-X02-L | LM-STONECROWN-A | LM-STONECROWN-B |

### 6.5 Greybox Station Cinder

Scene riêng, nội thất 64 x 24 u, hai dãy song song theo hướng đông tây. Gốc ở góc tây nam. Kích thước là REFERENCE. Vị trí D1, D2 và khu Linh là LOCKED P-GDM-03, chốt ở TBD-C1-02.

```
 y=24 +--------+----------------+--+--------------+----------------+--------+
      | (đặc)  | C3 Ingrid      |C4| C5 Linh      |    (đặc)       |        |
      |        |  M4    [I] M1  |##|  M2     [L]  |                |  C7    |
      |        |                |##|              |                |  M3    |
 y=12 +--------+-- lối nối -----+--+--==D1==------+----------------+        |
      | C1     | C2 Hành lang trục                D2  C6 Khoang máy ‖  V1    |
      | B1     |  ~ Mảnh trôi ~            B3     ==   Scrapmaw     ‖        |
      | cửa ra |                                  D2   lõi, 3 neo   ‖  B2    |
 y=0  +--------+----------------------------------+----------------+--------+
     x=0       8  10-13        24 26  27-33       40               56       64
```

| Khu | x (u) | y (u) | Ghi chú dựng |
|---|---|---|---|
| C1 Cửa khí hỏng | 0 đến 8 | 0 đến 12 | Cửa ra The Wake ở x = 0 và lối sang C2 ở x = 8, đều y từ 4 đến 8 (PROPOSED). Beacon B1 tại (4, 4) |
| C2 Hành lang trục | 8 đến 40 | 0 đến 12 | Lối nối sang C3 ở vách y = 12, x từ 10 đến 13. Hai đường H01: y = 2 (x từ 13 đến 25) và y = 10 (x từ 14 đến 25). Lối y từ 5,4 đến 9 luôn trống để né (PROPOSED). Beacon B3 tại (34, 4). Hòm SLV-111 (37, 9,5) (PROPOSED) |
| C3 Khoang ngủ đông trái | 8 đến 24 | 12 đến 24 | Buồng Ingrid (16, 15), buồng tắt M1 (20, 15), khe M4 (12, 20). Hòm SLV-111 (22, 21,5) (PROPOSED) |
| C4 Vách sập | 24 đến 26 | 12 đến 24 | Rắn, có khe nứt nhìn xuyên qua |
| D1 Cửa khóa nguồn | 27 đến 33 | y = 12 | Rộng 6 u. Mở bằng TOL-401, giữ mở mãi |
| C5 Khoang ngủ đông phải | 26 đến 40 | 12 đến 24 | Buồng Linh (36, 19), buồng tắt M2 (30, 21). Một hòm cố định ở (38, 14,5) (PROPOSED) chứa Blueprint Plasma Rifle BPR-112 (D-GDD-09) |
| D2 Cửa khoang máy | x = 40 | 3 đến 9 | Rộng 6 u. Mở theo mốc C1.8, giữ mở mãi |
| C6 Khoang máy | 40 đến 56 | 0 đến 12 | Lõi (48, 6). Điểm neo: bắc (48, 12), nam (48, 0), đông (56, 6). H02 tại (44, 10) và (52, 2), tắt khi đánh Scrapmaw theo luật 66c ở [combat-driftlife.md](combat-driftlife.md) 2.12. Kho SLV-112 (54,9, 3,9), sát vách đông, không đè đầu cáp (54, 2) (PROPOSED) |
| Cửa C6 sang C7 | x = 56 | 8,5 đến 11,5 | Rộng 3 u, bằng khe tối thiểu ở 3.1, không đè neo đông. Đóng kín, mở khi BS-1 bị hạ (PROPOSED) |
| C7 Khoang lái | 56 đến 64 | 0 đến 24 | Khe M3 (60, 18), khe V1 (58, 13), Beacon B2 (60, 4). Hòm SLV-111 (62, 21) (PROPOSED) |
| Phần đặc | 0 đến 8 và 40 đến 56 | 12 đến 24 | Khoang sập kín, không vào được. Hành lang trên C8 của bản cũ nằm ở đây, không dựng nữa |

Đồ đạc trong phòng (PROPOSED, chân đế lấy theo hình phòng):

| Vật | Khu | x (u) | y (u) | Va chạm |
|---|---|---|---|---|
| Dãy tủ đồ | C1 | 1,2 đến 4,4 | 11,2 đến 12 | Có |
| Trụ cắm nguồn cạnh D1 | C2 | 33,5 đến 34,3 | 11,2 đến 11,7 | Có |
| Bệ nhật ký trạm M4 | C3 | 11,6 đến 12,3 | 19,7 đến 20,2 | Có |
| Bàn máy | C6 | 41,2 đến 43,4 | 11,2 đến 11,8 | Có |
| Bệ bản tin M3 | C7 | 59,7 đến 60,3 | 17,6 đến 18,4 | Có |
| Bàn lái | C7 | 62,8 đến 63,8 | 11,7 đến 14,1 | Có |
| Xe chở buồng trật ray | C2 | 14,5 đến 17,5 | 4 đến 5,4 | Có |
| Trạm chia nguồn tạm | C2 | 21,2 đến 23,4 | 4 đến 5,4 | Có |
| Chốt chắn giữa | C2 | 27,4 đến 29,8 | 4 đến 5,4 | Có |
| Trụ van chính | C2 | 33,4 đến 34,8 | 7 đến 8,1 | Có |
| Bàn hồi sức | C3 | 16,8 đến 19,2 | 18,8 đến 20 | Có |
| Bàn trực | C3 | 8,2 đến 10,4 | 15,4 đến 16,5 | Có |
| Xe hồi sức bỏ dở | C5 | 29,2 đến 31 | 16 đến 17,1 | Có |
| Bàn hải đồ, liền bệ M3 | C7 | 59,4 đến 60,6 | 18,3 đến 19,6 | Có |
| Trụ la bàn quán tính | C7 | 59,4 đến 60,6 | 6,4 đến 7,4 | Có |
| Hai ghế, ô đựng V1 | C7 | Ghế ở (61,8, 13,4) và (61,1, 11,6), ô V1 ở (58, 13) | | Không. Ghế cách bàn chỉ 0,9 u, cho va chạm thì thành khe hẹp dưới 3 u |

Vật có va chạm đứng sát vách hoặc cách vật khác ít nhất 3 u, không chắn đường kéo buồng và đường Mảnh trôi. Trong phòng boss C6, ngoài lõi chỉ có bàn máy sát vách bắc, nhô ra 0,6 u.

Quãng kéo buồng, tính bằng tốc độ kéo một mình 3 u/s và hao Oxy khi kéo 1,25 mỗi giây ([nguoi-choi.md](nguoi-choi.md) mục 2.5):

| Buồng | Đường | Quãng (u) | Giây | Oxy |
|---|---|---|---|---|
| Ingrid | C3, lối nối, B1 | 16,4 | 5,5 | 7 |
| Linh | C5, D1, dọc C2, B1 | 36,4 | 12,1 | 15 |

### 6.6 Nét riêng từng khu và cụm mốc lớn

Khu đổi hình khối bằng trọng số loại chunk ở mục 3.3, không cần asset mới (PROPOSED):

| Khu | Hình khối | Người chơi đọc ra |
|---|---|---|
| Gần | Thoáng, mảnh nhỏ, xác thấp. Nhìn xa được | Chỗ học, đi qua nhanh |
| Giữa | Xác tàu lớn và hành lang hẹp xen nhau, có Station Cinder | Chỗ có đường đi, có ngách để rẽ vào |
| Xa | Thiên thạch dày xen xác lớn, hazard nhiều nhất | Chỗ mạo hiểm, đáng công |

Năm cụm mốc lớn ghép từ nhiều chunk dựng tay, dùng hình xác tàu và thiên thạch đang có. Hình dạng theo bản Tech Lead đã dựng trong `greybox-map.json` (PROPOSED):

| Cụm | Khu, cỡ (chunk) | Hình dạng | Bên trong | Vì sao nhớ được |
|---|---|---|---|---|
| LM-TWINSPIRE Tháp đôi | Gần, 2 x 1 | Các cặp tháp cụt, hai tháp cách nhau 24 u, giữa thoáng | 2 SLV-102, 1 SLV-101, 2 SLV-104, 1 nhóm Driftmoth. Không hazard | Cổng tháp đầu tiên gặp trên đường đi, bay thẳng qua giữa được |
| LM-LONGHULL Thân tàu dài | Giữa, 2 x 1 | Một thân tàu liền dài 80 u, chắn hết phía bắc | 2 SLV-104, 2 SLV-105, 1 nhóm Arc Eel, 1 Cáp chập | Bức vách dài nhất map, bay dọc theo nó mất 13 giây |
| LM-BROKENYARD Bãi tàu vỡ | Giữa, 2 x 2 | Một vỏ tàu lớn ở giữa, bay vòng quanh được cả bốn phía | 3 SLV-104, 2 SLV-105, 1 SLV-102, 1 nhóm Sting Krill, 1 Cáp chập | Cụm nhiều hòm nhất, phải bay vòng mới lấy hết |
| LM-STONECROWN Vương miện đá | Xa, 2 x 2 | Chùm đá lớn dính quanh một mũi tàu, bay vòng quanh được | 4 SLV-102, 2 SLV-103, 1 nhóm Sting Krill, 1 nhóm Skitter Ray, 1 Cáp chập | Chỗ duy nhất có đá mọc quanh mũi tàu, mỏ quặng lớn nhất |
| LM-COLDVAULT Kho lạnh | Xa, 2 x 1 | Hai thân tàu nằm song song, giữa là hẻm rộng hơn 10 u | 2 SLV-104, 2 SLV-105, 1 SLV-103, 1 nhóm Arc Eel, 2 Cáp chập | Hai sợi cáp phóng điện cách nhau 16 u, phải canh nhịp hai lần |

1. Ngày nào cũng có đủ năm cụm. Chỗ đứng và hướng nằm cố định theo mục 2.14.
2. Cụm không có Beacon.
3. SLV-104 ở Tháp đôi là ngoại lệ có chủ ý. Khu Gần và Giữa đủ thưa thì hòm hiếm đi, người chơi có thể thiếu RES-104 để sửa Khoang hãm xoay và Xưởng. Khi cụm này chưa có hòm, sim cả chương 1 có lượt vẫn thiếu RES-104 sau 15 chuyến. Có hai hòm thì 1200 lượt của mỗi hồ sơ không lượt nào kẹt.

## 7. Yêu cầu cho art, UI, tutorial, audio

| Sự kiện | Hình | Âm | Text, tutorial | Phạm vi |
|---|---|---|---|---|
| Vào Recovery Corridor | Hai hàng đèn dẫn của trạm, kính vàng, cách nhau 3 u: đèn chìm trên sàn bến, đèn kẹp trên hai sợi cáp ở ngoài sàn, sóng sáng chạy về phía cửa. Sợi cáp là ranh vùng bấm Về trạm. Đèn xác tàu màu hổ phách, thưa, có cái tắt (PROPOSED) | Tiếng sóng trạm rõ dần | Lệnh Return to Station. Lần đầu: một dòng giải thích | MVP |
| Đổi khu Gần, Giữa, Xa | Mật độ xác và màu nền đổi dần | Lớp nhạc nền dày thêm | Tên khu hiện 2 giây | MVP |
| Qua ranh dải | Bảng màu và bụi đổi hẳn | Nhạc đổi | Tên dải hiện 2 giây | Sau MVP |
| Thấy Beacon | Cột sáng, biểu tượng hiện trên bản đồ của cả nhóm | Tiếng bíp phát hiện | Lần đầu: giữ phím để về trạm | MVP |
| Đang giữ Beacon, bị hủy | Vòng tiến độ quanh nhân vật, vỡ khi hủy | Âm tăng dần, tắt khi hủy | | MVP |
| Báo trước hazard | Theo mục 3.5. Tia điện H02 màu trắng lam, không dùng vàng và đỏ vì hai màu đó báo đòn của Driftlife (PROPOSED). Tia và đầu cáp không chặn luồng Tether hay đạn, chỉ gây hại cho người và Driftlife ở trong tia (PROPOSED). Luôn đọc được kể cả khi bị L0 che | Mỗi hazard một tiếng riêng. Tiếng của H01 có hướng | Lần đầu gặp mỗi hazard: một dòng gợi ý | MVP |
| Rạn vụn | Tường mảnh vỡ dày, chớp nhẹ ở khe khi dải mở | | Chạm lần đầu: chưa có đường qua | MVP |
| Mở sương bản đồ | Sương tan dần quanh người chơi | | Lần đầu ở Ember Doorstep: mở World Map | MVP |
| Station Cinder nhìn từ xa | Bóng xác lớn, đèn nháy riêng | Tiếng kim loại rền khi tới gần | | MVP |
| D2 trước C1.8 | Cửa rung nhẹ, bụi rơi | Tiếng đập và kéo lê sau cửa | | MVP |
| Ban đêm | Nền tối và lạnh hơn, đèn trạm và sinh vật phát sáng nổi lên | Lớp nền thưa hơn | Lần đầu mở Night Expedition: một dòng | MVP |
| Skiff | Xuồng tách bến, bay qua các dải | Động cơ | | Sau MVP |

Art kit của MVP: một bộ chunk Vành đai ngoài (vỏ tàu, thiên thạch, cáp, ống), một bộ nội thất Seed Station cho Cinder. Bộ nội thất dùng lại cho Wick, Flint và một phần Lantern, đổi cách ghép, màu và mức hư hại (PROPOSED I-C1-10). Chunk là cách xếp kit, không phải tranh vẽ riêng. Cần thêm mảnh nối vắt qua ranh hai chunk để giấu mối nối.

## 7b. Cảm giác

- Muốn: vỏ xác lớn hiện dần khi bay tới. Rời hành lang thì đèn trạm mờ đi sau lưng. Khi về, thấy hàng đèn hành lang là thở ra.
- Tránh: map trông như lưới ô vuông. Rung màn hình liên tục vì hazard. Bản đồ đầy biểu tượng.
- Trúng hazard: nhân vật nháy và bị đẩy ngay, thanh Oxy tụt kèm số bị trừ.

## 8. Đo và nghiệm thu

| Phép kiểm | Đạt khi | Nhãn |
|---|---|---|
| Sinh map với 1000 seed | Mọi map cuối cùng đều hợp lệ. Dưới 1% phải dùng map dự phòng | REFERENCE |
| Cùng seed trên hai máy | Map và nội dung giống nhau | PROPOSED I-CFG-03 |
| Đường về | Từ mọi chỗ vào được, về Corridor không cần dụng cụ (V-010) | PROPOSED |
| Lối né hazard | Mỗi hazard có lối né đo bằng khoảng hở thật (V-011) | LOCKED D-EXP-53 |
| Hỏi người chơi "bạn thấy các phòng không" | Không ai mô tả map là phòng hay ô vuông | LOCKED D-EXP-47, ngưỡng đặt khi playtest |
| Bản đồ | Không hiện tài nguyên, sinh vật thường, đường đi, Oxy cần để về | LOCKED D-EXP-49 |
| Night Expedition | Chơi hết chương 1 mà không đi đêm lần nào (V-013) | LOCKED D-C1-07 |
| Cinder, một người | Cứu Ingrid, cứu Linh, hạ Scrapmaw theo đúng thứ tự, không cần người thứ hai, không đi qua C6 trước C1.8 | LOCKED D-C1-05 |
| Thời lượng chuyến chương 1 | 4 đến 6 phút | LOCKED D-EXP-66 |
| Thất bại | Cẩn thận dưới 5%, tham 15 đến 40% | LOCKED D-EXP-68 |
| Lý do kết thúc chuyến | Cả Oxy và Cargo đều xuất hiện, không cái nào chiếm gần hết | LOCKED D-EXP-67 |

Từ đây tới mục 8.1 là số cũ của map chữ nhật 12 x 8 ở hệ số 0,3, 0,3, 1, bình 330 và 450, giữ để so. Map đang dùng ở mục 8.1 và 8.2.

Bố cục trên lưới 12 x 8, đo bằng `tools/kiem-greybox.mjs` ngày 2026-12-24:

| Chỉ số | Kết quả |
|---|---|
| Ghép được, 1000 seed | 1000, trung bình 2,93 lần thử |
| Phải dùng map dự phòng, cần dưới 1% | 0 |
| Khe hẹp nhất trên 24 map, cần 3 u | 3,06 u |
| Quãng ngắn nhất từ cuối khu Xa về Corridor | 482 u, 80 giây |

Các số dưới đây in từ `sim/chuong-1.mjs` ngày 2026-12-24, 400 lần mỗi hồ sơ, một người, ban ngày. Sim bốc loại chunk theo trọng số, chưa xét khớp cổng.

Hai cách bay chạy riêng, vì sim không biết người chơi thật chọn cách nào nhiều hơn. Bay gần là lấy thứ đáng nhất trong 20 u rồi sang chunk chưa xem gần nhất. Nhắm xa là bay thẳng tới khu Xa, dọc đường chỉ nhặt tới 1/3 túi. Mỗi ô ghi bay gần rồi nhắm xa. Chuyến không đầy túi thì kết thúc vì Oxy:

| Hồ sơ | Trang bị | Phút P50 | Đầy túi | Thất bại | Tally mang về | Về bằng Beacon | Tới khu Xa |
|---|---|---|---|---|---|---|---|
| Người mới cẩn thận | Đầu game | 4,0 và 4,3 | 12% và 1% | 0% và 1% | 628 và 436 | 0% và 53% | 0% và 70% |
| Trung bình cẩn thận | Đầu game | 4,1 và 4,5 | 39% và 7% | 0% và 0% | 730 và 656 | 1% và 63% | 0% và 97% |
| Trung bình cẩn thận | Đủ dụng cụ | 4,1 và 4,5 | 56% và 13% | 0% và 0% | 741 và 647 | 1% và 58% | 0% và 95% |
| Trung bình cân bằng | Đủ dụng cụ | 4,3 và 4,7 | 70% và 27% | 0% và 4% | 764 và 698 | 2% và 63% | 0% và 99% |
| Giỏi | Đủ dụng cụ | 4,2 và 4,7 | 92% và 68% | 0% và 0% | 789 và 888 | 4% và 70% | 0% và 100% |
| Tham | Đủ dụng cụ | 5,0 và 5,2 | 29% và 20% | 11% và 39% | 698 và 519 | 4% và 76% | 0% và 100% |
| Người mới cẩn thận | Oxy 450 | 5,2 và 5,7 | 81% và 32% | 0% và 1% | 773 và 752 | 2% và 61% | 0% và 100% |
| Trung bình cẩn thận | Oxy 450 | 4,7 và 5,4 | 98% và 81% | 0% và 0% | 792 và 889 | 3% và 69% | 0% và 100% |
| Trung bình cẩn thận | Cargo 40 | 4,2 và 4,5 | 3% và 1% | 0% và 0% | 803 và 659 | 1% và 59% | 0% và 95% |
| Trung bình cẩn thận | Oxy 450 và Cargo 40 | 5,9 và 6,0 | 55% và 36% | 0% và 1% | 1026 và 1051 | 6% và 72% | 2% và 100% |
| Trung bình cẩn thận | Tether cấp 2 | 4,1 và 4,3 | 59% và 23% | 0% và 1% | 746 và 668 | 1% và 55% | 0% và 94% |

| Điều kiện | Kết quả | Số đo |
|---|---|---|
| Chuyến 4 đến 6 phút (D-EXP-66) | Đạt, sát cả hai mốc | P50 từ 4,0 đến 6,0 phút |
| Thất bại dưới 5% khi cẩn thận (D-EXP-68) | Đạt | 0 đến 1% |
| Thất bại 15 đến 40% khi tham (D-EXP-68) | Chưa đạt khi bay gần, đạt khi nhắm xa | Bay gần 11%, dưới sàn. Nhắm xa 39%, sát trần. Mốc là LOCKED nên giữ nguyên, xem lại sau khi có người bay thử |
| Cả Oxy và Cargo đều kết thúc chuyến (D-EXP-67) | Đạt | Đầy túi từ 1% đến 98% tùy hồ sơ |
| Vật liệu Khoang hãm xoay, Xưởng ở Gần và Giữa (D-C1-16) | Đạt | Bảng vật liệu dưới đây |
| Gặp thứ đáng dừng: quãng trống P90 không quá 8 giây | Chưa đạt | 9,2 giây. Gần 10,7, Giữa 8,8, Xa 5,2 |
| Gặp thứ đáng nhìn: tính thêm mốc nhìn (2.11), P90 không quá 8 giây | 5,0 giây, dài nhất 12,6 giây | Đạt. Đo trên map ghép thật của greybox |
| Oxy 330 dưới 15%, Oxy 450 từ 40% chuyến cẩn thận tới khu Xa | Không giữ làm điều kiện nữa | Bay gần 0% ở cả hai mức. Nhắm xa 70 đến 97% ở Oxy 330, 100% ở Oxy 450 |

Quãng trống là số giây bay liền mà trong tầm nhìn không có điểm khai thác, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Số để so với mốc 8 giây là số đo trên map ghép thật: 24 map, đúng khung hình camera, bay đường ngắn nhất từ cửa khí tới 4 chunk bất kỳ mỗi khu. Sai số khoảng 0,3 giây. Cột phút là hồ sơ giỏi, đủ dụng cụ, bay gần, sim 1500 lần:

| Hệ số Gần, Giữa, Xa | Quãng trống P90 | Phút P50 của người giỏi |
|---|---|---|
| 0,3, 0,3, 1, dùng cho map này | 9,2 giây | 4,1 |
| 0,4, 0,4, 1 | 8,0 giây | 3,8 |
| 0,5, 0,5, 1 | 7,8 giây | 3,7 |

Giữ 0,3 vì chuyến 4 đến 6 phút là LOCKED (D-EXP-66), còn mốc 8 giây là số tạm. Phần thiếu bù bằng mốc nhìn, thứ không vào túi nên không làm chuyến ngắn lại.

Sim cũng in một số quãng trống, tới 31,4 giây ở P90. Hai số không so thẳng với nhau được:

| | Đo trên map ghép | Sim |
|---|---|---|
| Tầm nhìn | Khung hình camera thật | Vòng tròn 9 u. Nới lên 20 u thì P90 còn 16,6 giây |
| Đường bay | Đường ngắn nhất từ cửa khí ra | Cả chuyến của người đi tìm đồ, gồm đoạn vòng lại và lượt về |
| Đồ trên map | Còn đủ | Đã nhặt thì mất, thứ chưa có dụng cụ để lấy thì không tính |

Vì vậy cảm giác trống lúc về, qua chỗ đã nhặt hết, có thể dài hơn 9,2 giây. Chỗ này phải bay thử mới biết.

Bề rộng khu cũng không chặn được người nhắm xa. Mỗi ô là phần trăm chuyến nhắm xa tới khu Xa ở Oxy 330 rồi ở Oxy 450:

| Số cột Gần, Giữa, Xa | Người mới cẩn thận | Trung bình cẩn thận |
|---|---|---|
| 2, 5, 5 | 70% và 100% | 97% và 100% |
| 2, 6, 4 | 47% và 100% | 88% và 100% |
| 2, 7, 3 | 39% và 94% | 76% và 100% |

Khu Xa để tự do, không thêm rào (PROPOSED). Oxy 330 đã tới được khu Xa, nhưng nâng Oxy mới làm chuyến đi xa có lời: hồ sơ trung bình cẩn thận ở Oxy 330 mang về ít Tally hơn khi nhắm xa (656 so với 730), ở Oxy 450 thì nhiều hơn (889 so với 792).

### 8.1 Sim trên map thật của game

Chạy `sim/chuong-1.mjs` ngày 2026-12-30, seed 2212, 400 lần mỗi dòng, một người, ban ngày. Sim bốc từ 150 map do chính bộ sinh map của game dựng (`tools/xuat-map-sim.mjs`), nên số ở đây thay mọi số sim trước ngày này. Có đủ luật Oxy theo quãng cách (3.2), bình 360 và 480, không thêm Quặng (3.6). Dùng chung cho bản 148 và 149. Đây là phép tính trên mô hình, chưa phải chơi thử (PROPOSED). Bản in đủ: `tools/ket-qua/sim-chuong-1.md`.

Mỗi ô ghi bay gần rồi nhắm xa. Bay gần là lấy thứ đáng nhất trong 20 u rồi sang chunk chưa xem gần nhất. Nhắm xa là bay thẳng về phía khu Xa, dọc đường chỉ nhặt tới 1/3 túi. Chuyến không đầy túi thì kết thúc vì Oxy.

| Hồ sơ | Trang bị | Phút P50 | Đầy túi | Thất bại | Tally mang về | Tới khu Xa |
|---|---|---|---|---|---|---|
| Người mới cẩn thận | Đầu game | 4,5 và 4,2 | 40% và 0% | 0% và 1% | 591 và 397 | 0% và 2% |
| Trung bình cẩn thận | Đầu game | 4,5 và 4,3 | 78% và 2% | 0% và 0% | 645 và 488 | 0% và 14% |
| Trung bình cẩn thận | Đủ dụng cụ | 4,3 và 4,3 | 90% và 3% | 0% và 0% | 639 và 494 | 0% và 13% |
| Trung bình cân bằng | Đủ dụng cụ | 4,3 và 4,6 | 96% và 7% | 0% và 10% | 643 và 489 | 0% và 36% |
| Giỏi | Đủ dụng cụ | 3,9 và 4,7 | 100% và 30% | 0% và 12% | 652 và 650 | 0% và 93% |
| Tham | Đủ dụng cụ | 5,6 và 4,9 | 45% và 14% | 8% và 51% | 596 và 330 | 0% và 64% |
| Người mới cẩn thận | Oxy 480 | 5,0 và 5,6 | 97% và 8% | 0% và 9% | 640 và 519 | 0% và 63% |
| Trung bình cẩn thận | Oxy 480 | 4,3 và 5,7 | 100% và 42% | 0% và 4% | 647 và 719 | 0% và 99% |
| Trung bình cẩn thận | Oxy 480 và Cargo 40 | 5,8 và 5,8 | 95% và 5% | 0% và 4% | 883 và 782 | 0% và 96% |

Lý do không thêm 25% node Quặng, đo trên cùng 150 map:

| Số đo, P50 hoặc trung bình | Chưa thêm | Thêm 25% |
|---|---|---|
| Đầy túi khi bay gần: người mới, trung bình, trung bình đủ dụng cụ | 40%, 78%, 90% | 49%, 84%, 95% |
| Cả chương 1, trung bình mua Oxy rồi van | 118 phút | 114 phút |
| Cả chương 1, người mới chỉ mua van | 130 phút | 127 phút |
| Tối không đủ 8 suất, trung bình | 1,3 | 1,1 |

| Mốc | Kết quả |
|---|---|
| Chuyến 4 đến 6 phút (D-EXP-66) | Đạt, trừ người giỏi bay gần 3,9 phút |
| Thất bại khi cẩn thận dưới 5% (D-EXP-68) | Đạt khi bay gần. Nhắm xa thì người mới có Oxy 480 thua 9%, vượt mốc |
| Thất bại khi tham 15 đến 40% (D-EXP-68) | Chưa đạt. Bay gần 8%, dưới sàn. Nhắm xa 51%, trên trần. GDM chưa chỉnh, chờ Lead chơi thử |
| Cả Oxy và Cargo đều kết thúc chuyến (D-EXP-67) | Chưa đạt khi bay gần: từ trung bình trở lên, túi đầy kết thúc 78 đến 100% số chuyến, trừ người tham. Nhắm xa thì Oxy kết thúc 58% số chuyến trở lên. GDM chưa chỉnh, chờ Lead chơi thử |
| Trần đầy túi khi bay gần 35%, 65%, 80% (gd-world đề xuất 2026-12-29) | Vượt cả ba, kể cả khi chưa thêm Quặng. Trần đặt theo map cũ của sim, cần đặt lại sau khi có người chơi thử |
| Map của một ngày đủ vật liệu Khoang hãm xoay và Xưởng (D-C1-16) | 100% và 100% |

Nội dung mỗi map một người, gồm cả Ember Doorstep và cụm mốc:

| Nội dung | Cả map, P10 đến P90 | Gần P50 | Giữa P50 | Xa P50 |
|---|---|---|---|---|
| Node và hòm | 162 đến 180 | 33 | 60 | 78 |
| Nhóm Driftlife | 98 đến 112 | 8 | 42 | 55 |
| Chunk có hazard | 27 đến 32 | 1 | 11 | 17 |

Vật liệu sửa Khoang hãm xoay và Xưởng ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101 nhặt tay, SLV-102 dùng Mining Drill và container SLV-104. Số node mỗi ngày: ít nhất 52, P10 57, P50 64.

| Vật liệu | Cần cho Khoang hãm xoay | Cần cho Xưởng | Có mỗi ngày, P10 | P50 |
|---|---|---|---|---|
| RES-101 | 6 | 8 | 35 | 46 |
| RES-102 | 4 | 8 | 28 | 37 |
| RES-103 | 0 | 7 | 46 | 54 |
| RES-104 | 1 | 2 | 8 | 11 |

Đây là đồ có trên map, không phải đồ một người nhặt kịp. Chuyến đầu có đồ bảo đảm riêng (mục 2.4.1). Chưa đo bằng sim: chuyến đêm, chuyến hai người, các dải sau, tốc độ sinh vật, hệ số chậm và quái biết vòng vật cản.

### 8.2 Đo trên map ghép thật có hình dáng

Đo bằng `tools/kiem-map-dang-a.mjs --seed 500 --do 60`, ngày 2026-12-30, sau GD-177 (PROPOSED). Điều kiện đo:

| Điều kiện | Giá trị |
|---|---|
| Dữ liệu | `greybox-map.json` với `OreBonus` bằng 0, một người, ban ngày |
| Mật độ | 0,8 ở Gần, 0,8 ở Giữa, 1,05 ở Xa (mục 3.6) |
| Camera | Size 5,7, đề xuất, Lead có thể chỉnh |
| Rìa | Số ở mục 2.14 ý 8 |
| Số map | Ghép và nội dung 500 seed, quãng trống 60 map, lách tắt 20 map |

Đổi camera thì phải đo lại quãng trống. Đổi rìa thì phải đo lại lách tắt.

| Phép kiểm | Kết quả | Đạt khi |
|---|---|---|
| Ghép được | 500 trên 500 seed, đạt ngay lần thử đầu | Dưới 1% phải dùng map dự phòng |
| Chunk trùng chỗ với chuyến trước, 499 cặp | Trung vị 9%, nhiều nhất 25% | Không quá 50% |
| Lách tắt ngoài viền, 20 map | Nhiều nhất 30 u | Không quá 40 u |

| Khu | Node | Kg | Nhóm Driftlife | Đá mỗi 1000 u² |
|---|---|---|---|---|
| Gần, không tính node đặt tay ở Ember Doorstep | 28,5 | 54 | 8,5 | 0,4 |
| Giữa | 59,2 | 109 | 42,7 | 0,5 |
| Xa | 77,1 | 147 | 54,8 | 4,4 |

Số trung bình mỗi map. Khu Gần ít đá nhất, khu Xa gấp khoảng 11 lần khu Gần, đạt luật ở mục 2.14 ý 3.

| Quãng bay trống P90, 60 map, size 5,7 | Trước GD-125 | Sau GD-125 | Hiện nay | Mốc |
|---|---|---|---|---|
| Thứ đáng dừng, cả map | 7,6 giây | 4,9 giây | 5,7 giây | 8 giây, đạt |
| Thứ đáng dừng ở Gần, Giữa, Xa | 9,6, 6,5, 4,7 giây | 5,6, 4,8, 3,7 giây | 6,7, 4,9, 3,7 giây | Chưa đặt mốc theo khu |
| Thứ đáng nhìn, cả map | 6,0 giây | 3,8 giây | 5,5 giây | 8 giây, đạt |
| Thứ đáng nhìn ở Gần, Giữa, Xa | 7,5, 4,2, 4,7 giây | 4,0, 3,8, 3,7 giây | 5,5, 3,8, 3,7 giây | Chưa đặt mốc theo khu |

Khu Gần vẫn thưa nhất. Sim ở mục 8.1 không đọc cỡ khung camera mà giả định tầm nhìn 9 u, rộng hơn 8,06 u của size 5,7. Số của cách bay nhắm xa vì vậy có thể hơi đẹp hơn thật.

### 8.3 Đếm quái trước và sau GD-125

Đo bằng `tools/dem-quai.mjs`, 20 map ngày và 20 map đêm, ngày 2026-12-25 (PROPOSED). Khung có quái là phần khung hình cỡ 5,7 dọc hai đường bay chính và bốn hẻm có tâm ít nhất một nhóm nằm trong. Mỗi ô ghi ngày rồi đêm.

| Số trung bình mỗi map | Trước | Sau | Đích |
|---|---|---|---|
| Tổng số con | 302 và 281 | 666 và 644 | Khoảng 2,2 lần |
| Nhóm ở Gần, Giữa, Xa, ngày | 13, 27, 36 | 21, 43, 57 | |
| Driftmoth, con | 123 và 141 | 374 và 400 | Tăng nhiều |
| Skitter Ray, con | 27 và 34 | 83 và 105 | Tăng nhiều |
| Sting Krill, con | 140 và 96 | 195 và 128 | Tăng khoảng 40% |
| Arc Eel, con | 12 và 10 | 14 và 11 | Tăng khoảng 40% |
| Khung có quái ở Gần | 0% và 0% | 80% và 80% | 70% |
| Khung có quái ở Giữa | 16% và 16% | 78% và 78% | 70% |
| Khung có quái ở Xa | 21% và 22% | 81% và 81% | 60% |
| Loài tấn công gần bến nhất | 16 u | 40 u | Quanh trạm không có |

Arc Eel chỉ tăng 11 đến 18% vì loài này cần marker xác có điện, số marker đó có hạn. Tính chung hai loài tấn công thì ban ngày tăng 37%, ban đêm tăng 31%.

Đường về: bay đường chính tới cuối khu rồi quay lại đúng đường đó. Quái không sinh lại trong chuyến, nên lấy càng nhiều lúc đi thì lúc về càng vắng. Mỗi ô là phần khung hình có quái, ngày rồi đêm, 20 map mỗi buổi:

| Lúc về, sau khi lúc đi đã lấy | Gần | Giữa | Xa |
|---|---|---|---|
| Vừa đầy khoang 30 kg | 12% và 5% | 56% và 53% | 66% và 64% |
| Mọi nhóm trong 7 u quanh đường bay | 3% và 3% | 1% và 1% | 1% và 1% |
| Mọi nhóm đã thấy | 0% | 0% | 0% |

Trước GD-125, hàng đầu chỉ 0 đến 2%. Hai hàng dưới là trường hợp xấu, vượt sức chứa của khoang đầu game.

### 8.4 Bớt Driftlife gần trạm, GD-177

Đo trên map ghép thật, 20 map mỗi buổi, trước và sau (2026-12-29, PROPOSED). Khu Gần không còn mốc 70% khung hình có quái, khu Giữa và Xa giữ mốc cũ.

| Trung bình mỗi map | Ngày, trước | Ngày, sau | Đêm, trước | Đêm, sau |
|---|---|---|---|---|
| Nhóm nhiều nhất trong 40 u quanh cửa khí | 4 | 2 | 4 | 2 |
| Số con ở khu Gần, ngoài 40 u | 122 | 46 (38%) | 95 | 38 (40%) |
| Trong đó loài tấn công | 3,9 | 2,3 | 12,9 | 4,9 |
| Số con ở khu Giữa | 256 | 256 | 286 | 286 |
| Khung có quái ở Gần | 80% | 36% | 80% | 35% |
| Khung có quái ở Giữa | 78% | 78% | 78% | 78% |
| Khung có quái ở Xa | 81% | 81% | 81% | 81% |

GD-215 (2026-12-31) thay hàng "trong 40 u": còn 0 nhóm. Đo thử 150 map ban ngày với số mới: 0 nhóm trong 40 u, 150 map đều có nhóm bến ở 44 đến 48 u, Driftmoth gần nhất 42,7 đến 48 u, bộ kiểm map 0 lỗi (PROPOSED, chưa ráp vào game). Các số khác của bảng là số của GD-177.

Số con theo quãng cách cửa khí của GD-177, ban ngày, để thấy tăng dần chứ không bật lên ở ranh khu:

| Quãng (u) | 0 đến 40 | 40 đến 60 | 60 đến 80 | 80 đến 100 | 100 đến 120 | 120 đến 140 | 140 đến 160 |
|---|---|---|---|---|---|---|---|
| Trước | 17 | 20 | 33 | 29 | 37 | 31 | 29 |
| Sau | 10 | 1 | 12 | 13 | 21 | 26 | 29 |

## 9. Lệch tham chiếu (Dave the Diver)

| Điểm | Dave làm thế nào | Game này | Vì sao |
|---|---|---|---|
| Trục khám phá | Blue Hole chia dải theo độ sâu [D3] | Độ xa so với trạm trên mặt phẳng. Lấy cảm giác càng sâu càng lạ, không lấy layout | Không gian không có trên dưới (D-C1-06) |
| Mặt biển | Ngoi lên mặt nước là về | Recovery Corridor dọc rìa gần | Cùng vai trò, ở đâu trên rìa cũng về được (D-EXP-45) |
| Đổi map mỗi ngày | Chọn trong nhiều cảnh dựng tay theo tiến độ, xác suất và giờ trong game [A1]. Từng thử sinh thủ tục rồi bỏ vì độ vui chênh nhiều [A4] | Giữ mốc cố định, ghép chunk dựng tay quanh mốc | Vẫn là nội dung dựng tay, thêm độ lạ giữa các ngày (D-EXP-48) |
| Thoát khẩn cấp | Escape Pod, giữ phím 6 giây, đổi vị trí mỗi lần lặn [D9] | Recall Beacon, giữ 5 giây, phải tìm thấy trước | Tạo quyết định về lúc nào (D-EXP-08) |
| Khu đặc biệt | Khu có tên, cố định, có đường tắt [D3][D6] | Map nhánh dựng tay, nhớ tiến trình | Truyện phải ở chỗ chắc chắn gặp (K7) |
| Số người | Một | 1 đến 4, mỗi nhóm nội dung một hệ số | D-EXP-51 |

## 10. Câu hỏi mở

| Câu hỏi | Phương án | Ai quyết |
|---|---|---|
| Camera có lùi thêm ở vùng trống không | Nền là size 5,7 (20,3 x 16,1 u, đề xuất). Vực Trống rộng 157 u nên vẫn không thấy bờ. Bản web có công tắc lùi thêm 2 ở Vực Trống, mặc định tắt. Đề xuất để tắt: lùi nữa thì nhân vật nhỏ lại | Lead, khi thấy Vực Trống còn chật |
| Bay thử có thấy trống không, nhất là lượt về | Đã chọn thêm mốc nhìn không vào túi (2.11, PROPOSED). Còn hỏi cảm giác của người bay thử | Lead, sau khi bay thử |
| Người mới bay thẳng tới khu Xa có thấy bị phạt không | Để tự do, không thêm rào (PROPOSED). Theo sim 2026-12-30, bình 360 nhắm xa thu 488 Tally so với 645 khi bay gần. Bình 480 thì ngược lại, 719 so với 647 | Lead, sau khi bay thử |
| Hai dải sau cách trạm thêm 240 u | Tới Vành đai trong mất 80 giây bay thẳng qua Vành đai ngoài. Cần đường tắt hoặc điểm xuất phát mới khi mở chương 2 | GDM, Sau MVP |
| Bề rộng Recovery Corridor và cách xác nhận | Đề xuất rộng hơn quãng trôi khi thả phím, xác nhận bằng một lần bấm. Greybox thử 6 u, vỏ trạm lùi về x = -6 | GDM sau prototype, TBD-07 |
| Đạn rơi trong map sinh ở đâu | `MarkerType` và `ContentType` của CFG-03 chưa có loại cho AmmoPickup. Thêm một loại, hoặc cho đạn rơi từ container | gd-tech, gd-items, TBD-13 |
| Emergency Oxygen Cache cho 2 người | Số cho một người ở mục 3.8. Hồi 60, giữ 2 giây (PROPOSED) | gd-character, TBD-05 |
| Ban đêm có POI riêng không | Có, một loại, tùy chọn, dùng lại asset ban ngày | Được phép có, D-EXP-55 đã xác nhận. Số lượng chốt ở TBD-08 |
| La bàn và pin tay | Làm cả hai, đo xem người chơi có cần không | gd-ux, TBD-10 |
| Đi Skiff thì cửa map nhánh là lối thoát thứ ba | Coi là lối về cố định của chuyến Skiff. Cần Lead xác nhận khi mở chương 2, vì D-EXP-08 chỉ nói lối về cố định và Beacon | Lead, Sau MVP |

## Co-op

| Luật | 1 người | 2 người (MVP) | 3 đến 4 người (Sau MVP) |
|---|---|---|---|
| Kích thước map, chunk, mốc cố định | Như nhau | Như nhau | Như nhau |
| Tài nguyên, Driftlife | x 1,00 | x 1,30 | Theo mục 3.8 |
| Hazard, POI, Beacon | x 1,00 | x 1,00 | Chưa quyết |
| Xuất phát | Ready rồi đi | Mọi người online đều Ready, đi cả nhóm | Như 2 người |
| Thoát | Corridor hoặc Beacon | Mỗi người chọn lối riêng, không quay lại sau khi thoát | Như 2 người |
| Bản đồ | Của mình | Khám phá chung, thấy vị trí nhau | Như 2 người |
| Khóa map nhánh | Một người mở được | Một người mở cho cả nhóm | Như 2 người |
| Kéo buồng ngủ đông | Làm được một mình | Nhanh hơn khi cùng kéo | Như 2 người |
| Tách nhau | Không áp dụng | Được, kể cả một người ở Cinder | Như 2 người |

Nguồn: D-EXP-49, 51, 56, 58, 59, 62, 65. Không cửa, công tắc hay boss nào bắt buộc phải có người thứ hai.

## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-12-23 | Đợt 14: viết lại theo gói bàn giao 22/12. Cửa khí là lối về duy nhất thành Recovery Corridor dọc rìa gần. Ô ghép có tường thành chunk không lộ mối nối. Thêm khu Gần, Giữa, Xa, mục Navigation và Discovery, ngày và đêm, quy trình sinh map có map dự phòng. Tài nguyên gắn cứng với dải thành phân bố theo khu. Cinder: khu Linh vào qua D1 từ C2, khoang boss có cửa riêng D2 mở ở C1.8, bỏ hành lang C8, bỏ đếm lần ghé, bỏ kết trận bằng xua đi. Hazard thêm mặt cơ hội. Một ngày tối đa 3 chuyến thay 2. Xóa kết quả sim cũ, bảng ngân sách Oxy tính theo túi Khối, bảng so nhặt tay với khoan theo giây. Lớp sâu chuyển sang `do-sau-thi-giac.md`. Bỏ mục Điểm tự quyết và Phản biện khung | GD-SRC-01, D-EXP-45 đến 55, D-C1-05 đến 07, P-GDM-03 | gd-world |
| 2026-12-23 | Mục 6.3 tool 2: thêm kiểm khe hở 3 u và lối 6 u giữa các cổng cho vật Rắn, gồm thiên thạch vật cản. Chỉ ghi rõ chỗ kiểm luật đã có (3.1, 2.11.7), không đổi luật, số | GD-083, brief `briefs/dot13-chot-thiet-ke-mvp.md` | gd-world |
| 2026-12-20 | Đợt 11b sửa QA và môi trường đa dạng. Sửa L10: lệch ±10 điểm cắt trong khoảng bảng lớp, ghi khoảng cho từng mảnh. Thêm 2.11.7 thiên thạch lớp 1 (vật cản 1 tới 4 u, mỏ khoáng SLV-102), 2.11.8 sinh vật cảnh. 3.10 thêm tỉ lệ xác tàu, thiên thạch, khoảng trống, mật độ sinh vật cảnh theo lớp, kit thiên thạch. Không đổi số luật chơi | Brief `briefs/dot11b-sua-qa-va-moi-truong.md`, phiếu `production/reports/2026-12-20-qa-dot11.md`, đề xuất lớp sâu mục 2c, 2d | gd-world |
| 2026-12-20 | Đợt 11 camera isometric và lớp sâu (Lead chốt). Trục màn hình mới (+X lên phải, +Z lên trái, Ember góc dưới trái), tên cổng theo la bàn. Vùng nhìn Zmin tính lại: hình chữ nhật 17,8 x 14,1 u xoay 45 độ, bán kính nội tiếp 7,07 u (không đổi). Chỉ báo mép tính lại theo hướng xấu nhất (7,07 u, 0,42 giây). Ghi chú góc phòng C6. Thêm 2.11 lớp sâu, 3.10 mật độ lớp theo dải và kit, W24 tới W26. Không đổi số luật chơi | Brief `briefs/dot11-camera-isometric-lop-sau.md`, `demo-gameplay/de-xuat-he-thong-lop-sau.md` | gd-world |
| 2026-11-23 | GD-070: viết lại không gian theo top-down 45 độ. Map tổng và greybox theo mặt bằng (x đông tây, y nam bắc, Unity XZ), Station Cinder hai dãy thay hai tầng, giếng thành lối nối, C6 và 3 Neo theo GD-073, BS-4 hai dãy sàn, camera theo `ky-thuat.md` 2.6, thêm bán kính tầm nhìn tối thiểu (3.1), bỏ chữ rơi không phải luật. Không đổi luật, số | Lead chốt Art 2026-11-23, brief đợt 10, tin gd-tech và gd-combat | gd-world |
| 2026-11-20 | Ghi Danh mục sơ bộ | Luật đợt số 11 | gd-world |
| 2026-11-20 | GD-033 phản diện mới: N4 thêm nơi cứu Sevra và The Hearth, luật hộ tống 2.7.9, Warden Rig là nơi Daskel chỉ huy ở bãi vỡ, STY-502 đổi nội dung. Sửa theo QA GD-033 vòng 1: đích C3.8 là Ember, Skiff chở kén tới N4, kén không theo beacon khi hộ tống, lưu vị trí kén, khoảng cách đường hộ tống | Brief đợt 6, tên của gd-story, phiếu `qa/GD-033-map.md` | gd-world |
| 2026-11-20 | Đợt 4: địa danh tiếng Anh [TẠM] (log 74), seed và lưu bố cục theo K23, giờ giao thương biên thoát theo K23, trọng số độ khó đã duyệt (log 79), mục tiêu co-op 60 đến 75% (log 69) | Tin GDM, brief đợt 4 | gd-world |
| 2026-11-20 | Sửa 5 lỗi nhẹ QA GD-031 vòng 2: chép lại sim 04:43, bỏ bảng chạy thử khỏi 3.9, khoảng cách khe tính theo vùng gây hại, beacon lối vào BS-2 đến BS-4 | Phiếu `qa/GD-031-map.md` | gd-world |
| 2026-11-20 | Sửa theo QA GD-031 vòng 1: định nghĩa bộ sinh mảnh (W21), `sim/bo_cuc.py`, số 3.9 chép bằng `sim/dong_bo_sim.py`, a Vành đai ngoài 0,30, hình học hazard, cửa C6 sang C7, Amara, Skiff tới Warden Rig, giờ giao thương biên theo C10 và K23 | Phiếu `qa/GD-031-map.md` | gd-world |
| 2026-11-20 | Khe M và V khớp bảng khe chốt của gd-story (phiếu QA GD-031), thêm bảng mốc mở lối vào map nhánh | Tin gd-story | gd-world |
| 2026-11-20 | Báo trước tính từ lúc thấy tín hiệu, chỉ báo ở mép cho H01, H04, H07, tốc độ đá H04 10 u/s | Tin gd-ux (QA) | gd-world |
| 2026-11-20 | Thêm beacon B3 trước D1 ở Cinder, luật beacon phía lối vào mỗi phòng boss, giờ giao thương biên rút khỏi phòng boss | Tin gd-combat (QA N8, L6) | gd-world |
| 2026-11-20 | k(N) theo dải nâng Vành đai ngoài 0,27, Vùng trung tâm 0,38 cho có dư mục tiêu 60% | Sim gd-tech bảng 2 | gd-world |
| 2026-11-20 | k(N) theo dải: Vành đai ngoài 0,25, Vành đai trong 0,25, Vùng trung tâm 0,35 | Tin gd-economy, bảng mục 4 sim chuyến gd-tech | gd-world |
| 2026-11-20 | Đợt 2b: thang túi và bình GDM chốt (log 54) vào Hiện hành, 3.2, 3.9. Mục tiêu bị kéo về hai mức (log 56) | Tin GDM | gd-world |
| 2026-11-20 | Mục 3.9 viết lại theo sim có Driftlife: đề xuất thang túi và bình | Tin gd-tech | gd-world |
| 2026-11-20 | Camera 10 x 17,8 u theo gd-ux, bản đồ chuyến vào MVP, 15% chỉ là giả định của phép tính | Tin gd-ux | gd-world |
| 2026-11-20 | Thêm mục 3.9 theo sim GD-030: map giữ nguyên, đề xuất đổi giây khai thác và túi | Tin gd-tech | gd-world |
| 2026-11-20 | Co-op: Driftlife thường x (1 + 0,22 x (N trừ 1)), boss x (1 + 0,6 x (N trừ 1)) theo gd-combat. Hết lệch hệ số chồng | Tin gd-combat | gd-world |
| 2026-11-20 | SLV-101 còn 1 lần quay (gd-items), bỏ rải thưa 8 u, giữ trần 25% khe | Tránh giảm hai lần | gd-world |
| 2026-11-20 | Đợt 1b: k(N) tính lại theo mục tiêu mới, hạ tỉ lệ kích hoạt một người, luật rải thưa nhặt tay, gỡ dấu CHỜ vai đợt 1, phản biện đã xử | Tin GDM, log 50 và 51 | gd-world |
| 2026-11-20 | Khớp bản đủ cốt truyện: bỏ khe M thừa ở N4, N5, N6, thêm khe V1 ở Cinder và khe M4, M5 ở Cradle, mốc Yusuf C3.2 | Tin gd-story | gd-world |
| 2026-11-20 | Solace là mồi, không có vùng Solace: hộp ghi hành trình ở Cradle, Data Core sau boss ở Warden Rig (W19) | Tin GDM, khung B4, B9, B11, K10 | gd-world |
| 2026-11-20 | Bản đủ đầu tiên, số ước từ `projects/game-moi/sim/ngan_sach_oxy.py` | GD-026 | gd-world |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID. | production/reports/2026-11-23-humanizer-gdd.md | gd-world |
| 2026-11-23 | Mục 9: dòng Sinh lại sửa theo A1, A4, A9 (dựng tay, chọn tổ hợp cảnh theo tiến độ, A9 chỉ qua tóm tắt). Dòng lặp đường đi ghi chưa có nguồn. Không đổi luật | Lead giao sửa 8 chỗ lệch mục 9 (production/reports/2026-11-23-teardown-dot12.md) | gd-research |
| 2026-12-23 | GD-088: thêm luật cổng hai chunk kề phải khớp (2.9), đổi hai ô cột 3 của map dự phòng (6.4), chạy lại bảng tỷ lệ mục 8. H01 là một cú hất, trúng lại sau 2 giây. H03 thử 4 u/s với mốc 6, bị đẩy không hủy thao tác giữ (2.3, 3.5). Chọn loài trước, marker sau, và chỉ bật hazard ở chunk có marker SP-H dùng được (2.4). Thêm tag cho G-O03, G-H02, G-H03 và cách tạm khi vỏ trạm đè Corridor (6.4). Mục 4 ghi nguồn P-GDM-11 cho lệnh về trạm lúc vừa xuất phát, luật không đổi. Mọi mục mới là PROPOSED | Greybox web, `qa/GD-088-greybox-web.md`, log 131, 132, 135, 137 | gd-world |
| 2026-12-23 | GD-087: điền số thử chương 1 theo `config/chuong-1/`, chạy sim. Nhãn PROPOSED | Lead duyệt 11 đề xuất đợt 14 | GDM |
| 2026-12-24 | Mục 6.4 và 6.5: chốt tạm các số còn thiếu để vẽ concept map. Vỏ Ember theo cụm khoang 34 x 33 u, cửa C6 sang C7 và kho SLV-112 theo hình Lead duyệt 24/12, cửa C1 rộng 4 u theo hình Lead duyệt, tọa độ ba hòm SLV-111 và hòm BPR-112 theo greybox | GDM, brief `muc-tieu-concept-art.md` | GDM |
| 2026-12-24 | Vành đai ngoài lớn gấp đôi: lưới 6 x 4, vùng chơi 240 x 96 u, thêm một hàng ở phía bắc, mỗi khu hai cột. Kho thêm bản lật bắc nam, bản gốc và bản lật không kề nhau. Beacon luôn ở khu Xa, Oxygen Cache hai điểm, thử sinh 40 lần, map dự phòng 24 ô. Ranh hai dải sau MVP dời theo. Chạy lại sim và số đo ở mục 8. Đóng câu hỏi khu Xa có đủ xa không, mở câu hỏi mật độ theo khu. Mọi số mới là PROPOSED | Lead 2026-12-24 "map cần làm lớn hơn nữa", đề bài `ban-giao/greybox-web/map-lon-gap-doi.md` | gd-world |
| 2026-12-24 | Mật độ theo khu ở Vành đai ngoài: nhân 0,6 ở Gần, 0,8 ở Giữa, 1,4 ở Xa cho cả điểm tài nguyên và Driftlife, trừ Ember Mooring (3.6). Đo lại node, vật liệu bắt buộc và sim chuyến (8). Đóng câu hỏi mật độ theo khu, chốt `MinCount` 2 SLV-102 và 2 SLV-104 (2.4). Bản lật giữ nguyên góc xoay của khối (3.4) | GDM duyệt phương án mật độ theo khu 2026-12-24 | gd-world |
| 2026-12-24 | Cửa khí là hai trụ thấp, không vòm. Bóng Cinder ở lớp L4 nhìn từ Ember Mooring (2.11) | GDM duyệt concept Ember Mooring 24/12 | GDM |
| 2026-12-24 | Đèn Recovery Corridor trắng, cách 4 u. Trụ cắm nguồn cạnh cửa D1 | GDM duyệt concept Corridor và C2 24/12 | GDM |
| 2026-12-24 | Khe V1 dời sang (58, 13) cho trống lối vào C7. Đèn buồng còn chạy xanh ngọc. Tia H02 trắng lam | GDM duyệt concept Cinder 24/12 | GDM |
| 2026-12-24 | Kho SLV-112 ở C6 dời sang (54,9, 3,9). Tia H02 không chặn đường bắn | Hình C6 bản 3 cho thấy kho đè đầu cáp | GDM |
| 2026-12-24 | Mục 6: hình vật cản vát góc tối đa 0,4 u, riêng vỏ Cinder va chạm vát theo hình | GDM duyệt concept khu Giữa 24/12 | GDM |
| 2026-12-24 | Vành đai ngoài gấp bốn diện tích: lưới 12 x 8, vùng chơi 480 x 192 u, thêm hai hàng ở mỗi phía bắc và nam. Gần cột 1, 2, Giữa cột 3 đến 7, Xa cột 8 đến 12 (3.1). Trọng số loại chunk theo khu (3.3), kho 64 bản có lật đông tây (3.4), hệ số mật độ 0,3, 0,3, 1,0 và tỷ lệ hazard 10%, 30%, 40% (3.6). Beacon 3, Oxygen Cache 4 (3.7, 3.8). Thêm 5 cụm mốc lớn (6.6). Ranh hai dải sau MVP dời theo. Mục 8 thay hết số đo của lưới cũ, ghi rõ hai điều kiện chưa đạt. Mọi số mới là PROPOSED | Lead 2026-12-24 "mở rộng lên gấp 4 lần", đề bài `ban-giao/greybox-web/map-gap-bon.md` | gd-world |
| 2026-12-24 | Giữ hệ số 0,3, 0,3, 1. Thêm mốc nhìn không vào túi ở khu Gần và Giữa (2.11). Tách quãng trống thành hai phép đo, ghi số đo trên map ghép (8). Khu Xa để tự do, bỏ điều kiện 15% và 40% chuyến tới khu Xa (8, 10). Tỷ lệ loài ban đêm chép theo config (3.6, 3.9) | GDM quyết 2026-12-24 | gd-world |
| 2026-12-24 | Thêm hình dáng Vành đai ngoài: mục 2.14 (thứ đứng yên và thứ đổi, rìa, ngách), 3.11 (vùng, hẻm, ngách), 8.1 (sim). Sửa 2.1 ý 5 và 7, 6.6 ý 1 cho khớp. Mục 6.4 và bảng map dự phòng giữ lưới 12 x 8 tới khi bản web dựng xong | Lead chọn phương án ba vũng nối bằng hẻm | gd-world |
| 2026-12-24 | Luật ghép theo bộ ghép của Tech Lead: bỏ khớp cổng, chunk đặt nghiêng, kiểm bằng bay thử trên lưới (2.9, 3.1, 3.4, 3.7, 4, 6.3). Khoang Kẹt là ngõ cụt, mốc lách tắt 40 u (2.14). Mục 6.4 chỉ còn để tra và cho cổng kiểm. Thêm số đo trên map ghép thật (8.2) | GDM duyệt, commit `4ebc9d4` | gd-world |
| 2026-12-24 | Camera size 6,5 (3.1, 3.5, 10), số rìa mới (2.14 ý 8), đo lại quãng trống và lách tắt (8.2) | Lead bay thử và chốt | gd-world |
| 2026-12-24 | Bớt đá khu Gần, khu Gần không quá 0,6 viên mỗi 1000 u² (2.14, 3.1, 8.2). Luật chunk trùng chỗ đã có cổng kiểm (3.1, 6.3) | Số của Tech Lead, commit `f257e33` | gd-world |
| 2026-12-24 | Thêm va chạm cho năm đồ đạc trong Station Cinder (6.5) | Art và Tech Lead hỏi, hiện bay xuyên qua được | gd-world |
| 2026-12-24 | Thêm ngách, hẻm, cụm mốc và The Keel vào bản đồ sau khi phát hiện (2.12) | GDM giao cho Demo web | gd-world |
| 2026-12-24 | Hai cọc neo ở Ember Mooring nhỏ lại còn 2,1 x 1 x 0,85 u, tâm giữ nguyên. Luật và số khác không đổi | Khớp tỉ lệ với người theo `ban-giao/art/ti-le-do-vat.md` | gd-world |
| 2026-12-24 | Đồ đạc trong Cinder thu nhỏ theo tỉ lệ với người, thêm va chạm cho bàn máy C6 (6.5) | Chân đế Art gửi, theo `ban-giao/art/ti-le-do-vat.md` | gd-world |
| 2026-12-24 | Đợt 26: mật độ 0,8, 0,8, 1,05, tỷ lệ loài (3.6, 3.9), số sim mới (8.1), tầm nhìn theo camera 5,7 | gd-world tăng mật độ (`2755999`), Lead chơi bản web | gd-tech |
| 2026-12-24 | Đo lại ở camera 5,7 và mật độ đợt 26 (8.2, Hiện hành). Tầm nhìn 8,06 u ở 2.12, 3.1, 3.5. Ghi rõ khi nào phải tạo lại bảng map dự phòng (6.4). Không đổi số của map | GDM giao, camera đổi ở đợt 26 | gd-world |
| 2026-12-24 | Ban đêm khu Giữa gắt trở lại: Sting Krill và Arc Eel cộng lại 50%, ban ngày 36% (3.9). Dấu ngách hiện khi cách miệng 8 u thay 9 u (2.12) | GDM duyệt | gd-world |
| 2026-12-25 | Ghi độ phủ L2, L3 mới (2.11) | GD-113, commit `86f875e` | gd-world |
| 2026-12-25 | Thêm hai khung va chạm ở bến Ember, thân cẩu và dãy tủ cao (6.4). Hình map còn lại không đổi | Bến có tranh thật, GDM duyệt, Lead cho triển khai (GD-113) | gd-world |
| 2026-12-25 | Station Cinder thêm chín cụm có va chạm giữa phòng ở C2, C3, C5, C7 (6.5). Lối né ở C2 từ y 3 đến 9 còn y 5,4 đến 9. Đường kéo buồng không đổi | Lead chê phòng trống, GDM giao (GD-113) | gd-world |
| 2026-12-25 | Quái đông gấp 2,2 lần, rải bám đường bay, cách vật cản 1 u, loài tấn công cách trạm 40 u (2.4 ý 10 đến 12, 3.6, 3.9). Đo lại 8.1, 8.2, thêm 8.3 | Lead: "Mật độ và số lượng quái cực ít và rất thấp" (GD-125) | GDM giao, Dev 5 |
| 2026-12-29 | Thêm chuyến đầu có dẫn, đồ rơi cố định (2.4.1). Bỏ mảnh vỡ trôi ngang ở phút đầu (mục 1) | Lead: đi phiên đầu là đủ đồ sửa neo (GD-166) | gd-world |
| 2026-12-29 | Bớt Driftlife gần trạm theo quãng cách (2.4 ý 13, 3.6, 8.4) | Lead: "Giảm Drifflife ở gần nơi xuất phát đi" (GD-177) | gd-world |
| 2026-12-29 | Map đổi theo ngày thay vì theo chuyến, thêm mục 2.9.1. `MinCount` lên 8 SLV-102 và 10 SLV-104 cho cả ngày. Vòng sáng thứ hai của chuyến đầu chỉ để dẫn đường | Lead: "Map sẽ làm mới sau 1 ngày chứ không phải là phiên" (GD-176), bỏ phanh (GD-172) | gd-world |
| 2026-12-29 | Đo lại GD-176 trên bản vá của Dev: 200 ngày giống hệt ba buổi, 1500 ngày đủ mức tối thiểu (2.4 ý 5). Thêm luật tăng `BAN_GAME` (6.1) | Tech Lead nhờ | gd-world |
| 2026-12-29 | GD-179, từ bản 148: Oxy hao và độ tối theo quãng cách trạm (3.2) | Lead đồng ý | gd-world |
| 2026-12-30 | Từ bản 149 thêm 25% node SLV-102 ở khu Gần và Giữa (3.6) | GDM chốt theo sim của gd-economy (GD-183) | gd-world |
| 2026-12-30 | Thay số sim 8.1 bằng số trên map thật của game, đo lại 8.2, chuyển bảng nội dung map và vật liệu vào 8.1 | gd-economy cho sim đọc map thật (`d1667c8a`, GD-183) | gd-world |
| 2026-12-30 | Tắt phần thêm Quặng ở 3.6, mục 8.1 và 8.2 dùng số không thêm Quặng | GDM bỏ +25% khỏi bản 149 (GD-183) | gd-world |
| 2026-12-31 | Cửa khí đổi thành cửa tròn dưới sàn bến (2.11), bỏ trụ phía nam và hai cọc neo. Đèn dẫn vàng cách 3 u thay phao trắng ENV-16 (mục 7) | Lead duyệt cửa tròn (GD-208) | gd-world |
| 2026-12-31 | GD-215: trong 40 u quanh cửa khí không còn Driftlife, nhóm bến dời ra 44 đến 48 u (2.4 ý 12, 13) | Lead: "Tôi bảo bỏ đám sinh vật ngay đoạn xuất phát rồi mà" | gd-world |
