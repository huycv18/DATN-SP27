# Khung The Novent - nguồn chung cho mọi GDD hệ thống

Project: game-moi | Chủ sở hữu: GDM | Trạng thái: viết lại 2026-12-23 theo gói bàn giao 22/12/2026 (GD-SRC-01) | Nguồn: `config/DecisionRegister.csv`, `nguon/goi-2212/`, `DECISIONS.md`

Đây là điểm vào của Design Document. Mục lục toàn bộ tài liệu: [gdd/README.md](README.md).
Cách đọc: mọi vai đọc file này trước khi sửa GDD hệ thống. Luật khung đánh mã K (chuyến, trạm, kinh tế) và C (co-op), mỗi luật ghi mã quyết định nguồn D-... GDD hệ thống không được trái luật K, C. Khi hai nơi lệch nhau, thứ tự ưu tiên là: lời Lead mới nhất, `config/DecisionRegister.csv`, file này, GDD hệ thống, tab Sheet.

Nhãn trạng thái dùng trong mọi tài liệu:

| Nhãn | Nghĩa | Được làm gì |
|---|---|---|
| LOCKED | Lead đã chốt | Dev và Art làm theo, đổi thì phải có lời Lead |
| PROTOTYPE | Số hoặc cách làm để thử | Dựng để test, chỉnh tự do trong config |
| REFERENCE | Lấy từ GDD cũ hoặc nghiên cứu, chưa kiểm với luật mới | Dùng làm điểm bắt đầu, không coi là số cuối |
| PROPOSED | Đề xuất của GDM hoặc agent, chưa có lời Lead | Làm được nhưng phải dễ đổi |
| TBD | Chưa có quyết định | Không tự điền. Số ở `config/TBD-Register.csv` |

Ô trống trong config nghĩa là chưa có giá trị, không phải 0. Mọi tên riêng tiếng Anh là [TẠM].

## 1. Một câu, fantasy, người chơi

- Một câu: tỉnh dậy trên một trạm hỏng giữa bãi vỡ của tàu mẹ, mỗi ngày đổi oxy lấy thứ làm trạm sống lại, buôn bán với thương nhân ngoài hành tinh ở cảng, một mình hoặc cùng tối đa ba người bạn, cho tới khi trạm đủ sức lên đường.
- Mục tiêu người chơi theo chặng (LOCKED): chương 1 đến 3 là sống sót và tìm đường tới Solace, cuối chương 3 cứu Sevra. Chương 4 lộ ra Solace là mồi do Daskel dựng và giúp mạng lưới của Sevra. Chương 5 hộ tống Sevra, nối tình báo, cách mạng thành công, nhận tọa độ hành tinh có sự sống thật và lên đường. Kết mở: hành trình tới hành tinh thật để cho phần sau.
- Fantasy: tôi là người sống sót giỏi nghề, tự tay kéo một trạm chết sống lại. Mỗi chuyến ra ngoài là một lần liều có tính toán, mỗi lần về là thấy trạm đổi khác.
- Thể loại (LOCKED): hành động nhập vai phiêu lưu kết hợp mô phỏng quản lý. Bán đứt. Unity, PC. Thời gian phát triển 6 tháng, nhóm 1 GD, 4 Dev, 1 Artist 2D.
- Hai vòng chơi (LOCKED D-R01-01): Expedition khoảng 60%, trạm và Giờ giao thương khoảng 40%. Đây là tỷ trọng định hướng cho cả game, không phải hạn mức từng ngày.
- Góc nhìn (LOCKED): không gian 3D, đồ họa 2.5D, camera isometric kiểu Hades 2 (Rotation 45, 45, 0, orthographic). Unity dựng cảnh 3D, nhân vật người chơi, NPC trong trạm (Lead 2026-12-29, GD-182) và món đang cầm trên tay là model 3D, mọi asset khác là 2D. Ngoài không gian nhân vật bay lơ lửng 8 hướng trên một mặt phẳng, không có trục độ cao. Chiều sâu là hình ảnh, chỉ lớp L1 có luật chơi (D-MAP-01, xem [do-sau-thi-giac.md](he-thong/do-sau-thi-giac.md)).

## 2. Core Pillars (LOCKED D-R01-02)

Năm pillar theo đúng tên và thứ tự Five Core Pillars của Dave the Diver, nội dung viết cho game này. Co-op đi xuyên suốt, không phải pillar. Mỗi tính năng phục vụ ít nhất một pillar và không phạm cột Cấm. Khi hai pillar xung đột, ưu tiên theo thứ tự CP1 đến CP5.

| Pillar | Người chơi cảm thấy | Giữ bằng luật | Cấm |
|---|---|---|---|
| CP1 Exploration & Discovery | Curiosity, Wonder, Discovery | K5 khung cố định và nội dung đổi mỗi chuyến, K6 vùng mở theo truyện, K7 map nhánh dựng tay, K28 bản đồ chỉ hiện thứ đã khám phá | Map lặp y hệt. Chỉ đường tự động. Vùng mới chỉ khác màu |
| CP2 Risk & Reward | Tension, Challenge, Satisfaction | K1 Oxy là thời gian và sinh lực, K2 thất bại giữ 1 món, K3 giới hạn kg, K4 chỉ thoát ở nơi hợp lệ, K9 bắt sống theo HP còn lại, K29 hazard có đường tránh | Thanh máu riêng. Tự hồi Oxy khi đứng yên. Phạt tải. Mất trắng khi thất bại |
| CP3 Management & Optimization | Ownership, Strategy, Efficiency | K11 sửa khoang, K13 chọn menu và cam kết nguyên liệu, K14 bảy hoạt động, K19 đánh đổi giữa sửa, chế và bán | Tài nguyên chỉ để lấy số. Trạm tự xấu đi. Thu nhập kẹt vì phải cày số ngày |
| CP4 Progression & Growth | Achievement, Empowerment, Growth | K18 Tally duy nhất, K20 Shop, K21 năm chương, K25 qua chương, K30 nâng cấp tuyến tính | Tiền thứ hai, XP. Mất trang bị hay nâng cấp khi thất bại. Khóa truyện bằng Hạng cảng |
| CP5 Variety & Delight | Surprise, Humor, Relaxation | K21 kiểu chơi mới theo chương, B8 dấu vết phản diện, B9 giọng nghiêm và hài nhẹ | Cắt cảnh dài chặn vòng chơi. Chương sau chỉ là chương trước với số lớn hơn |

Mã pillar cũ trong tài liệu cũ: P1 đọc là CP2, P2 là CP3, P3 là luật co-op, P4 là CP1 và CP5, P5 là CP4.

## 3. Bối cảnh đã chốt (tóm tắt, bản đủ ở GDD cốt truyện)

| # | Điểm | Nguồn |
|---|---|---|
| B1 | Trái Đất cạn kiệt, Hệ Mặt Trời sụp đổ. United Accord đóng tàu mẹ Cradle chở người được chọn lọc đi định cư ở Solace | L |
| B2 | Loài người đã giao thương với người ngoài hành tinh từ sớm. The Veyl là tên gọi chung, gồm nhiều chủng tộc, phần lớn trung lập và không biết âm mưu | L |
| B3 | Phản diện chính là Daskel [TẠM], tên độc tài của một chủng tộc trong The Veyl. Hắn đảo chính lật đổ người cai trị cũ (người chủ trương chung sống hòa bình với các chủng tộc sau chiến tranh vũ trụ), rồi hướng sự chú ý sang Trái Đất để giữ quyền và đoàn kết chủng tộc. Hắn phát tín hiệu giả dụ đoàn di cư rồi phục kích. Vụ đó gọi là The Scattering. Chế độ và quân đội của Daskel gọi là The Wardens [TẠM] | L 2026-11-20 sửa phản diện, tên G |
| B4 | Solace là thông tin mồi. Hồ sơ về một hành tinh sống được tên Solace và đường tới đó do chế độ của Daskel dựng lên, phát qua mạng tin của thương nhân The Veyl trung lập, dẫn Cradle vào điểm phục kích | L, kênh phát G |
| B5 | Cái nhìn "loài người tham lam, xấu tính" là cái nhìn phiến diện của Daskel, sinh từ hận thù vì cha hắn là sĩ quan hy sinh trong chiến tranh vũ trụ. Daskel không tham lam hơn loài người. Dưới Daskel, hành tinh từng hòa bình thành hiếu chiến: ép lính, dung túng cướp bóc và tệ nạn, khơi mào chiến tranh | L |
| B6 | Driftlife là sinh vật bản địa của vùng chân không nơi bãi vỡ trôi vào. Cú lật giữa game: nhà sinh học tìm thấy dấu săn bắt của quân The Wardens trên Driftlife, bằng chứng chế độ của Daskel cướp bóc tràn lan, trái với hình ảnh chúng tự dựng | G, sửa theo B5 |
| B7 | Cradle phóng các Seed Station, mỗi trạm 4 buồng ngủ đông. Phần lớn vỡ theo tàu mẹ. Người chơi tỉnh dậy trên Station Ember đang xoay tít và trôi vì vòi hãm hỏng. Chơi N người thì N người tỉnh, buồng còn lại hỏng do không may | L |
| B8 | Dấu vết phản diện lộ dần theo tiến trình. Sevra Ilvane [TẠM], con gái người cai trị cũ và người thừa kế hợp pháp, giả làm thương nhân. Người chơi cứu Sevra khỏi một cuộc tấn công bắt cóc, Sevra lộ danh tính và xin giúp. Sevra cùng mạng lưới quân cách mạng và người nằm vùng chuẩn bị lật đổ Daskel | L |
| B9 | Giọng: nền nghiêm, hài nhẹ từ tính cách người vớt về và thương nhân. Kết: cách mạng thành công, Sevra lên nắm quyền, lập lại hòa bình, giúp loài người tìm người sống sót và trao tọa độ một hành tinh có sự sống thật. Ember lên đường. Hành trình tới hành tinh đó để cho phần sau | L |
| B10 | Không phạt khai thác. Chủ đề nói qua nhân vật, cú lật Driftlife và lựa chọn nuôi thay vì săn | L |
| B11 | Móc cho phần sau: tọa độ hành tinh thật Sevra trao. Phần sau là hành trình tới đó và xây dựng lại. Không trả lời trong game này | L, G |

## 4. Core loop và một ngày

Vòng lớn: ra ngoài lấy tài nguyên và Driftlife, mang về sửa trạm và chế đồ, bán hàng ở Giờ giao thương lấy Tally, dùng vật liệu và Tally để nâng cấp, rồi đi xa hơn và lộ thêm truyện.

```mermaid
flowchart TD
  A["Chuẩn bị: chọn 3 vũ khí hoặc dụng cụ, xem bản đồ"] --> B["Expedition: nhặt, khai thác, bắt hoặc hạ Driftlife"]
  B --> C{"Lấy thêm hay quay về?"}
  C -->|"Lấy thêm: Oxy tụt"| B
  C -->|"Về: Recovery Corridor hoặc Recall Beacon"| D["Kho chung nhận loot khi cả nhóm kết thúc"]
  B -.->|"Oxy về 0, không cứu được"| E["Thất bại: giữ 1 món"]
  E --> D
  D -->|"vật liệu"| F["Trạm: sửa khoang, chế, nâng cấp"]
  D -->|"nguyên liệu, mẫu sống"| G["Giờ giao thương: Fabricator chế theo đơn, giao tàu"]
  F -->|"vật liệu tinh chế"| G
  G -->|"Tally"| H["Shop và nâng cấp"]
  H --> A
  B -.->|"người sống sót, manh mối"| I["Truyện: mở khoang, mở vùng"]
  I -.-> F
```

Một ngày (LOCKED R02-DAY, D-C1-07). Ngày đi theo pha, không có đồng hồ chạy trong trạm.

| Pha | Người chơi làm gì | Sang pha sau khi | Bỏ qua được |
|---|---|---|---|
| Sáng | Expedition thứ nhất | Cả nhóm kết thúc chuyến, dù thành công hay thất bại | Không. Muốn về ngay thì thoát ở Recovery Corridor (LOCKED P-GDM-11) |
| Chiều | Expedition thứ hai | Như trên | Có |
| Tối | Chọn một: Giờ giao thương, hoặc Night Expedition, hoặc bỏ qua. Night Expedition chỉ có sau khi xong tutorial Giờ giao thương | Xong phiên bán hoặc xong chuyến | Có |
| Ngủ | Cả nhóm vào buồng ngủ đông. Lưu và sang ngày mới | Cả nhóm Ready | Không |

- Giữa các pha người chơi dùng trạm tự do: sửa khoang, chế, nâng cấp, mua ở Shop, nói chuyện.
- Một ngày có tối đa 3 Expedition khi buổi tối chọn Night Expedition. Không bắt buộc dùng hết.
- Không có dự báo tàu, bảng tàu hay đơn đặt trước. Menu bán chọn ngay trước khi mở bán.
- Bỏ qua một pha cần cả nhóm đang online đồng ý (PROPOSED I-CFG-12).

Ví dụ một ngày: buổi sáng bay ra dải Gần nhặt phế liệu và bắt hai con Driftmoth. Về trạm sửa xong Xưởng. Buổi chiều vào Cinder tìm Linh. Buổi tối còn Oxy đầy nhưng cần tiền mua van, nên mở Giờ giao thương thay vì đi đêm.

## 5. Luật khung

### Expedition
- K1 (LOCKED D-EXP-03, 04): Oxy vừa là thời gian chuyến đi vừa là sinh lực. Ở ngoài không gian, càng xa trạm Oxy hao càng nhanh, trong map nhánh thì hao đều (Lead chốt 2026-12-29, GD-179, từ bản 148). Oxy còn bị trừ khi trúng đòn hoặc vào môi trường xấu. Không có HP, stamina hay nhiệt của người chơi. Oxy chỉ hồi từ bình mang theo, Emergency Oxygen Cache hữu hạn trên map và đồng đội chia. Đứng yên không hồi.
- K2 (LOCKED D-EXP-06, 07): chơi một mình, Oxy về 0 là thất bại ngay. Co-op, Oxy về 0 thì vào trạng thái ngạt để đồng đội cứu hoặc tự tới vùng thoát. Thất bại thì chọn giữ đúng 1 đơn vị vật phẩm, mất phần loot thường còn lại. Không mất trang bị đã sở hữu, nâng cấp, kho, Tally, ghi chép truyện. Vật nhiệm vụ luôn có đường lấy lại.
- K3 (LOCKED D-EXP-02, 18, 41A, 42): Cargo giới hạn duy nhất bằng kg. Tài nguyên, mẫu chết và mẫu sống dùng chung Cargo. Túi đầy không làm chậm và không tăng hao Oxy. Lưới hiển thị không phải giới hạn số ô, đề xuất 6 x 4 có cuộn (PROPOSED).
- K4 (LOCKED D-EXP-08, 45, 58): chỉ thoát ở Recovery Corridor dọc rìa gần của bãi vỡ hoặc ở Recall Beacon. Không thoát từ vị trí bất kỳ. Mỗi người trong nhóm được thoát ở lối khác nhau.
- K5 (LOCKED D-EXP-45, 47, 48, 50): The Wake gồm các dải bãi vỡ nối tiếp theo độ xa: Vành đai ngoài, Vành đai trong, Vùng trung tâm. Landmark và khung định hướng cố định, địa hình và nội dung quanh đó đổi mỗi chuyến bằng cách ghép chunk. Chunk là đơn vị kỹ thuật, không được lộ thành phòng nối cửa. Nội dung đặt theo spawn marker của từng zone, ngẫu nhiên có kiểm soát.
- K6 (LOCKED D-EXP-46): truyện mở lối tới vùng mới. Vùng đã mở thì vào được dù trang bị yếu, nhưng rủi ro cao và có thể không khai thác được node cứng.
- K7 (LOCKED D-C1-05, R03): map nhánh dựng tay, gắn cốt truyện: người sống sót, manh mối, boss. Tài nguyên thường trong map nhánh sinh lại theo chuyến (REFERENCE).
- K8 (REFERENCE): tài nguyên và Driftlife sinh theo chuyến, không sinh lại trong cùng chuyến. Không cạn kiệt qua các ngày.
- K9 (LOCKED D-EXP-15 đến 20, D-C1-11 đến 14): Plasma Tether vừa gây sát thương vừa tạo cơ hội bắt. HP về 0 trước khi bắt xong thì thành mẫu chết của đúng loài đó. Bắt được thì HP còn lại quyết định mẫu sống 1, 2 hay 3 sao. Lệch ngắm hoặc quá tầm thì có một khoảng cứu vãn trước khi con vật thoát.
- K22 (LOCKED R02-DAY): mỗi pha Sáng, Chiều, Tối có tối đa một Expedition. Chuyến thất bại vẫn dùng mất pha.
- K26 (REFERENCE): bình Oxy nhỏ hồi 40, giữ 1,5 giây, tối đa 2 bình mỗi chuyến, tổng hồi từ bình không quá 25% dung lượng. Không dùng được khi đang ngạt.
- K27 (REFERENCE): đang ngạt thì không dùng vũ khí, Dash, bình Oxy, Recall Beacon và bỏ vật đang kéo. Tốc độ còn khoảng 40%.
- K28 (LOCKED D-EXP-49): có Minimap và World Map. Fog of War chỉ nằm trên bản đồ, không che màn chơi. Bản đồ hiện Recovery Corridor, zone, đồng đội, Landmark đã biết, và Beacon hay POI sau khi phát hiện. Không đánh dấu tài nguyên hay sinh vật thường, không chỉ đường, không ước lượng Oxy để về.
- K29 (LOCKED D-EXP-52, 53): hazard vừa cản vừa tạo cơ hội. Hazard nằm trên đường chính thì luôn có cách tránh hợp lệ.
- K31 (LOCKED D-EXP-09 đến 14): phế liệu rời nhặt bằng tay. Salvage Container mở bằng giữ phím. Node khai thác có độ bền, mỗi hit trừ Mining Damage, vỡ thì rơi loot. Bậc dụng cụ thấp hơn độ cứng thì không gây Mining Damage. Drill cho khoáng, Thermal Cutter cho băng, Salvage Cutter cho xác gắn cứng. Nhiều người đánh chung một node, loot không nhân theo số người.
- K32 (LOCKED D-EXP-38 đến 41, D-C1-15): Toolbelt cố định 4 ô suốt game: 1 ô Plasma Tether, 3 ô tự chọn vũ khí hoặc dụng cụ. Đồ thả xuống nằm nguyên chỗ tới hết chuyến của nhóm.
- K33 (LOCKED D-EXP-29 đến 32): mỗi boss có cơ chế riêng, không có thanh HP boss. Bỏ trận thì boss chưa hạ reset toàn bộ. Boss đã hạ không hồi sinh. Loot boss là vật nhặt tính kg, loot truyện mất thì xuất hiện lại ở khu boss.
- K34 (LOCKED D-MAP-01): che khuất có kiểm soát. Lớp L0 được che kẻ địch ngoài pha tấn công. Người chơi, đồng đội, dấu nguồn đòn, vùng và hướng báo đòn, hazard, cứu đồng đội, objective và tương tác thiết yếu luôn đọc được. L0 không va chạm, không chặn đạn, không đổi AI hay khám phá.

### Trạm và Giờ giao thương
- K10 (LOCKED): Ember đứng yên một chỗ suốt game: việc sửa đầu tiên là vòi hãm cho trạm hết xoay, sửa xong động cơ chính ở chương 5 thì rời bãi vỡ và game kết.
- K11 (LOCKED D-ST-06, 09, D-C1-18): Ember một tầng, dạng cụm module quanh trung tâm kết nối, bố cục cố định. Phòng có từ đầu và đi vào được, chức năng mở dần. Sửa khoang: xác nhận, trừ vật liệu một lần, chạy animation ngắn rồi hoạt động. Không xuống cấp, không xây tự do.
- K12 (LOCKED D-ST-05): người sống sót cứu về tỉnh ngay trong ngày. Sửa khoang người đó phụ trách thì mở chức năng. Năm người: Kỹ sư, Thông dịch viên, Hoa tiêu, Nhà sinh học, Trưởng cảng.
- K13 (LOCKED D-TRADE-01 đến 14, 20 đến 23, 30): trước phiên, người chơi chọn loại sản phẩm và số lượng tối đa, rồi nạp đủ nguyên liệu vào Fabricator. Mỗi tàu một đơn, mỗi đơn một sản phẩm. Fabricator tự chế một sản phẩm mỗi lúc theo thứ tự đơn đến. Người chơi lấy thành phẩm giao cho bất kỳ tàu nào đang gọi đúng loại và phẩm cấp. Ba dock xếp chữ U đối diện Fabricator và khu bảo trì. Hết giờ thì tàu rời, thành phẩm giữ lại, nguyên liệu đã nạp mà chưa dùng mất 100%. Giá cố định.
- K14 (LOCKED D-TRADE-15 đến 19, D-C1-04): bảy hoạt động Delivery, Waste Disposal, Cooling, Dock Reset, Recharging, Hull Repair, Diagnostics đều thuộc MVP và mở dần theo tình huống. Dịch vụ phụ đến lần lượt trước hoặc sau giao hàng, từ chối không bị phạt.
- K15 (LOCKED D-TRADE-31, 32, D-ECO-01): Uy tín (RP) tăng và giảm theo phiên. Current Rank ảnh hưởng nhu cầu, Highest Rank giữ mọi quyền đã mở. Hạng cảng không khóa truyện, van hay boss.
- K16 (LOCKED D-ST-02, phạm vi): khoang sinh quyển và nuôi Driftlife là Sau MVP. Mẫu sống ở MVP là nguyên liệu của Fabricator, không hết hạn.
- K17 (LOCKED D-ST-06, 09): không hệ đói, không nhu cầu NPC, không phí duy trì, trạm không tự xấu đi.
- K35 (LOCKED D-ST-01, 03, 04): kho chung không giới hạn, tự nhận loot khi cả nhóm kết thúc chuyến. Xưởng tinh chế, chế và nâng cấp tức thời, làm hàng loạt được, có Craft Missing.
- K36 (LOCKED D-TRADE-24 đến 28, 33 đến 35): thuyền viên thuê, AI thuyền viên, lương và nợ đã thiết kế nhưng là Sau MVP. MVP làm tay toàn bộ.

### Kinh tế và tiến trình
- K18 (LOCKED): Tally là tiền duy nhất, ví chung, nguồn là Giờ giao thương. Bắt đầu bằng 0, mang sang chương sau, không mất khi thất bại (PROPOSED I-C1-11, 12, 15).
- K19 (LOCKED D-C1-19): vật liệu có ba chỗ dùng là sửa, chế và bán. Tally có hai hướng là mua van để qua chương và nâng cấp để đi hiệu quả hơn. Không ép mua nâng cấp trước boss.
- K20 (LOCKED D-ST-07): Shop ở khoang liên lạc, giá cố định, stock chung làm mới theo ngày trong game. Linh kiện bắt buộc luôn có hàng khi truyện đã mở. Không bán đồ hiếm hay đồ boss, không mua lại hàng của người chơi.
- K21 (LOCKED khung chương): năm chương, mỗi chương mở vùng hoặc map nhánh và thêm kiểu chơi mới.
- K23 (REFERENCE): tự lưu sau mỗi chuyến khi cả nhóm đã kết thúc, sau Giờ giao thương và lúc ngủ. Thoát giữa chuyến thì mất đồ trong chuyến dở và pha đó vẫn tính là đã dùng. Giờ giao thương cũng vậy, nguyên liệu đã nạp bị mất (LOCKED P-GDM-14).
- K24 (REFERENCE): sau cảnh kết về menu chính, bản lưu ở ngày cuối để chơi tự do.
- K25 (LOCKED D-ECO-01, 02, D-C1-01 đến 03): qua chương 1 cần tutorial Giờ giao thương, van, loot Scrapmaw và vật liệu động cơ giai đoạn 1. Không có sàn số ngày, số phiên, Hạng cảng hay nâng cấp.
- K30 (LOCKED D-EXP-44, D-C1-17): mỗi trang bị nâng cấp theo một đường thẳng, không chia nhánh, không phân điểm. Chương 1 có một mốc nâng cấp đáng kể cho mỗi track.

## 6. Co-op

Mọi luật đúng với 1 đến 4 người. Thêm người là thêm tay, không mở thêm nội dung. MVP có Solo và co-op 2 người.

- C1 (LOCKED): 1 đến 4 người, online, không PvP. Chơi một mình là cách chơi chính ngang với co-op.
- C2 (REFERENCE): thế giới thuộc về host. Người vào sau là người sống sót vớt về. Vào giữa Expedition thì chờ tới khi chuyến kết thúc (TBD-06).
- C3 (LOCKED D-EXP-43, 63, 64): chung cả nhóm là kho, Tally, Blueprint, công thức, truyện, bản đồ, nâng cấp Suit, Oxy, Thruster, Cargo. Riêng từng người là Oxy hiện có, Cargo trong chuyến, vũ khí, dụng cụ, cấp của chúng và Loadout.
- C4 (LOCKED D-EXP-43, 64): mở khóa một lần cho cả nhóm, mỗi người tự chế hoặc tự tìm vũ khí và dụng cụ của mình. Ai cũng được dùng kho và ví chung, không cần biểu quyết. Host trừ đúng một lần.
- C5 (LOCKED D-EXP-56, 65): mọi người online Ready mới xuất phát. Đi cả nhóm, về cả nhóm. Không ai ở lại trạm. Người treo máy thì host mời ra khỏi phiên (LOCKED D-GDD-06).
- C6 (LOCKED D-EXP-06, 60): đồng đội cứu người ngạt bằng Chia Oxy liên tục. Đồng hồ ngạt chỉ dừng khi Oxy đang thật sự chuyển sang. Mốc 12 giây là REFERENCE, mức chia và ngưỡng thoát ngạt là TBD-05.
- C7 (REFERENCE): từ 2 người trở lên không có tạm dừng toàn cục. Chơi một mình tạm dừng được.
- C8 (LOCKED D-EXP-51, 61, D-ECO-03): số người đổi mật độ tài nguyên, sinh vật, HP, Capture Resistance, boss và số tàu bằng các hệ số riêng, không nhân đều. Giá không đổi theo số người. Fabricator không nhanh hơn khi đông người.
- C9 (LOCKED D-EXP-57, 59): người thoát thành công giữ loot, ngừng hao Oxy, chờ hoặc xem đồng đội, không quay lại chuyến và không dùng trạm cho tới khi cả nhóm kết thúc. Người chết xem theo camera đồng đội còn sống.
- C10 (LOCKED P-GDM-07): mất kết nối giữ chỗ 15 giây, quá hạn hoặc chủ động rời thì tính là thất bại như K2. Host thoát thì về điểm lưu gần nhất.

## 7. Tiến trình 5 chương

| Chương | Tên tạm | Vùng mới | Người cứu | Kiểu chơi mới | Mốc truyện |
|---|---|---|---|---|---|
| 1 | Tỉnh dậy | Vành đai ngoài, Station Cinder | Kỹ sư, Thông dịch viên | Khai thác, bắt bằng Plasma Tether, Giờ giao thương, Night Expedition, boss Scrapmaw | Hãm xoay trạm, sửa cảng, đơn hàng đầu tiên, hạ Scrapmaw, bắt được sóng của Lantern |
| 2 | Không cô độc | Vành đai trong, Station Lantern | Hoa tiêu, Nhà sinh học | Nuôi Driftlife, bắt loài khó hơn bằng Tether cấp cao và trang bị chuyên dụng | Gặp người sống ở Lantern, dấu vết phá từ ngoài vào trên các xác trạm |
| 3 | Kẻ canh giữ | Vùng trung tâm, Veyl Waypost, The Remainers | Trưởng cảng | Kẻ địch có vũ khí, sự cố trạm trong Giờ giao thương (REFERENCE) | Tàu lạ ghé cảng, cú lật Driftlife, quân The Wardens lộ mặt. Cuối chương: cứu Sevra, Sevra lộ danh tính |
| 4 | Tâm vụ nổ | Cradle Interior | Không | Map nhánh lớn trong nội thất tàu | Hộp ghi hành trình: Solace là thông tin mồi. Mục tiêu đổi sang giúp Sevra lật đổ Daskel |
| 5 | Lên đường | Warden Rig | Không | Hộ tống Sevra, trận đối đầu cuối | Cách mạng nổ ra, Sevra lên nắm quyền, trao tọa độ hành tinh thật. Sửa xong động cơ, lên đường |

Chương 1 đã xong hướng thiết kế (D-C1-01 đến 19), đọc ở [chuong-1.md](he-thong/chuong-1.md). Chương 2 đến 5 là khung truyện LOCKED, nội dung và cân bằng chi tiết còn TBD.

## 8. Hệ thống và chủ sở hữu

| Hệ thống | Vai | File ở `gdd/he-thong/` | Tab Sheet |
|---|---|---|---|
| Khung, core loop, một ngày, MVP | GDM | `../00-khung-game.md`, `chuong-1.md` | OVERVIEW, CORE LOOP, Day |
| Cốt truyện, tên gọi | gd-story | `cot-truyen.md` | GAME STORY |
| Người chơi: di chuyển, Oxy, Cargo, Toolbelt, ngạt và cứu | gd-character | `nguoi-choi.md` | Player |
| Hồ sơ nhân vật và thương nhân | gd-character | `ho-so-nhan-vat.md` | |
| Combat, bắt, Driftlife, boss | gd-combat | `combat-driftlife.md` | Enemy |
| Vật phẩm, công thức, sản phẩm bán, trang bị | gd-items | `vat-pham.md` | Salvage, ITEM LIST, Recipe |
| Map, bản đồ, hazard, ngày và đêm | gd-world | `map.md` | Zone |
| Lớp sâu, bóng, che khuất | gd-world | `do-sau-thi-giac.md` | |
| Trạm, Shop, Giờ giao thương | gd-quan | `tram-va-cang.md` | Customer |
| Tally, giá, nâng cấp, nhịp chương | gd-economy | `kinh-te-tien-trinh.md` | ECONOMIC, Shop, Upgrade, PROCESSING, Balance Sheet |
| HUD, màn hình, FTUE | gd-ux | `ux-ui.md` | WIREFRAME, Tutorials |
| Đồng bộ co-op, save, event | gd-tech | `ky-thuat.md` | Event Tracking |
| Master Config, Config Editor, validation | gd-tech | `master-config.md` | Sheet Master Config |

### 8b. Bảng đổi ID (P-GDM-01, 02)

Mã đã gỡ không dùng lại. Chỉ được nhắc ở mục Lịch sử thay đổi, trừ bảng này.

| Mã cũ đã gỡ | Thay bằng | Lý do |
|---|---|---|
| TOL-211 Lao từ, TOL-202 Súng lưới, TOL-203 Súng gây mê, TOL-501 Lồng mẫu | TOL-601 Plasma Tether | D-EXP-15, 16, 18 |
| TOL-201 Dùi xung | TOL-602 Stasis Gun | D-C1-15 |
| Chưa có | TOL-603 Plasma Rifle | D-C1-15 |
| TOL-102 Dụng cụ khai thác | TOL-604 Mining Drill, TOL-605 Thermal Cutter, TOL-606 Salvage Cutter | D-EXP-13 |
| Chưa có | TOL-607 Containment Gun, Sau MVP | D-C1-15 |
| TOL-301 Máy quét xung | Gỡ, không thay | P-GDM-05 |
| UPG-RACK-n | Gỡ, Toolbelt cố định 4 ô | D-EXP-40 |
| UPG-HAR-n, UPG-NET-n, UPG-MIN-n | UPG-TET-n, UPG-STA-n, UPG-RIF-n, UPG-DRL-n, UPG-THC-n, UPG-SVC-n | D-EXP-44 |
| UPG-BAG-n | Giữ mã, tên mới là Cargo, đơn vị kg | D-EXP-02 |
| UPG-ENV-n | Giữ mã, tên mới là Suit | D-EXP-63 |
| CON-102 Lưới cuộn, CON-103 Ống gây mê, CON-106 Phao kéo | Gỡ | D-EXP-15, 18, 21 |
| SMP-101, SMP-201, SMP-301 mô sinh học chung | Gỡ, dùng mẫu chết theo loài | D-C1-11 |
| SMP-111 đến SMP-115 đặc sản theo loài | Giữ mã, nghĩa mới là Mẫu chết của đúng loài đó | D-C1-11 |
| SMP-192 mẫu boss bị xua | Gỡ, chỉ còn SMP-191 loot Scrapmaw | D-C1-10 |
| CGO-105, CGO-106, CGO-121 | CGO-151 Driftmoth, CGO-152 Skitter Ray, CGO-153 Sting Krill, CGO-154 Arc Eel, mỗi họ tối đa 4 phẩm cấp | D-C1-12 đến 14 |
| CGO-141 kiện vật tư | Gỡ | Chứa lưới cuộn đã bỏ |
| RCP đóng kiện, đóng lồng | Công thức Fabricator: 1 sản phẩm mỗi lần chế | D-TRADE-01, 08 |

Họ sản phẩm phi sinh học của MVP giữ mã CGO-101 phế liệu, CGO-102 cáp, CGO-103 quặng, CGO-104 băng, CGO-109 đồ Trái Đất, CGO-113 nước tinh khiết. Công thức và giá thử của chương 1 ở `config/chuong-1/` (PROPOSED).

## 9. Mục tiêu trải nghiệm

Mục tiêu để đo bằng playtest, không phải điều kiện trong game.

| Mục | Mục tiêu | Nhãn |
|---|---|---|
| Một Expedition, chương 1 và chương 5 | 4 đến 6 phút và 10 đến 12 phút | LOCKED D-EXP-66 |
| Chương 1, một người | 90 đến 120 phút | LOCKED D-ECO-04 |
| Cả game, một người | 12 đến 15 giờ | LOCKED D-ECO-04 |
| Chuyến thất bại, chơi cẩn thận và chơi tham | Dưới 5% và 15 đến 40% | LOCKED D-EXP-68 |
| Tỷ trọng Expedition và trạm | 60 và 40% | LOCKED D-R01-01 |
| Thứ kết thúc chuyến | Oxy hay Cargo tùy hoạt động, không để một giới hạn quyết định mọi chuyến | LOCKED D-EXP-67 |
| Thời gian co-op 2 người so với một người | 80 đến 95% | PROPOSED I-CFG-20 |
| Một phiên Giờ giao thương | 300 giây, tàu đến trong 225 giây đầu | REFERENCE |
| Số tàu trung bình, 1 người và 2 người | 25 và 34 | REFERENCE |

Các số đo bằng sim trước ngày 22/12 chạy trên luật cũ nên không còn là bằng chứng cân bằng (P-GDM-06).

## 10. Từ điển

| Từ | Nghĩa |
|---|---|
| Trạm, Ember | Station Ember, nhà của người chơi |
| Khoang | Một phòng chức năng của trạm |
| Expedition, chuyến | Một lần ra ngoài không gian rồi về |
| Night Expedition | Expedition ở pha Tối, thay cho Giờ giao thương |
| The Wake | Map tổng. Ba dải: Vành đai ngoài (Ember Fringe), Vành đai trong (Shepherd Belt), Vùng trung tâm (Glass Nebula) |
| Gần, Giữa, Xa | Ba mức độ xa bên trong Vành đai ngoài ở chương 1 |
| Recovery Corridor | Hành lang dọc rìa gần bãi vỡ, nơi về trạm |
| Recall Beacon | Điểm thoát nằm sâu trong map, phải tìm ra |
| Map nhánh | Khu dựng tay vào qua một lối trong map tổng |
| Landmark, POI | Mốc định hướng cố định, điểm đáng ghé thay đổi theo chuyến |
| Oxy | Chỉ số duy nhất của người chơi ngoài không gian |
| Suit, Thruster, Cargo | Bộ đồ, bộ đẩy, chỗ chứa đồ trong chuyến tính bằng kg |
| Toolbelt | 4 ô trang bị: Plasma Tether và 3 món tự chọn |
| Driftlife | Sinh vật trôi trong chân không |
| Mẫu chết, mẫu sống | Driftlife đã hạ, Driftlife bắt được (1 đến 3 sao). Cả hai theo loài và tính kg |
| Kho | Chỗ chứa chung của trạm, không giới hạn |
| Giờ giao thương | Trade Hour, phiên bán hàng buổi tối |
| Sản phẩm | Thứ Fabricator chế ra và bán cho tàu. Có loại và phẩm cấp |
| Menu | Loại sản phẩm và số lượng tối đa chọn trước phiên |
| Fabricator | Máy chế ở cảng, khác Xưởng |
| Dock, cửa cập | Chỗ một tàu đỗ. MVP có 3 dock. Ưu tiên dùng "dock" |
| Dịch vụ | Việc phụ tàu nhờ: nạp năng lượng, vá vỏ, chẩn đoán |
| Tally | Đồng tiền duy nhất |
| RP, Hạng cảng | Uy tín cảng và bậc quy ra từ uy tín |
| Người sống sót | Người cứu về trạm, mở chức năng khoang |
| Skiff | Xuồng đi thẳng tới map nhánh đã biết, Sau MVP |
| The Veyl, The Wardens, Daskel, Sevra, Sennari | Tên chung người ngoài hành tinh, chế độ và quân của tên độc tài, tên độc tài (First Warden), người thừa kế hợp pháp (giả làm thương nhân Ilsume), chủng tộc của hai người |
| Cradle, Seed Station, Solace, The Scattering, United Accord, Lantern, The Remainers, Veyl Waypost, Warden Rig | Tên riêng trong truyện, xem GDD cốt truyện |

Từ đã bỏ, không dùng trong luật hiện hành: Sơ cứu, Khối, phạt tải, bậc đai dụng cụ, Lao từ, Súng lưới, Lồng mẫu, kiện, thùng, danh mục bán, bơm khí, đơn đặt trước, bảng tàu, món mê, chế qua đêm, xua boss, vạch đủ về.

## 11. Không làm

PvP. Chơi chung một máy. Tiền thứ hai. XP và cấp nhân vật. HP, stamina, nhiệt của người chơi. Độ bền trang bị. Phạt tải. Hệ đói, nấu ăn, nhu cầu NPC. Phí duy trì, phí cứu hộ. Danh tiếng từng phe. Giá thay đổi theo ngày. Dự báo tàu, đơn đặt trước. Chỉ đường tự động. Thanh HP boss. Xây trạm tự do. Solace là vùng chơi.

## 12. Phạm vi MVP

MVP là trọn chương 1. Giới hạn MVP nằm ở Art (GD-SCOPE-01): không cắt chiều sâu gameplay, không rút gọn hệ thống hay config vì lý do MVP. Kiến trúc và schema làm đủ cho năm chương ngay từ đầu, nội dung chỉ sản xuất cho chương 1. Ưu tiên dùng lại asset bằng đổi màu, theme, trạng thái hỏng, hiệu ứng và cách ghép module.

| Phần | MVP | Nguồn |
|---|---|---|
| Map | Vành đai ngoài chia Gần, Giữa, Xa. Station Cinder ba khu: Ingrid, Linh, Scrapmaw. Bản đồ và Fog of War đủ | D-C1-05, 06, D-EXP-49 |
| Ngày | Sáng, Chiều, Tối với Giờ giao thương hoặc Night Expedition | D-C1-07 |
| Người cứu | Ingrid (Kỹ sư), Linh (Thông dịch viên) | D-C1-05 |
| Trạm | 8 chức năng: Buồng ngủ đông, Cửa khí, Kho, Khoang hãm xoay, Xưởng, Khoang liên lạc và Shop, Cảng, Động cơ chính giai đoạn 1 | D-C1-18 |
| Giờ giao thương | Đủ 7 hoạt động, 3 dock chữ U, 1 Fabricator, làm tay toàn bộ | D-TRADE-16, 22, 35 |
| Trang bị | 6 món: Plasma Tether, Stasis Gun, Plasma Rifle, Mining Drill, Thermal Cutter, Salvage Cutter. Một mốc nâng cấp mỗi track | D-C1-15 đến 17 |
| Driftlife | 4 loài: Driftmoth, Skitter Ray, Sting Krill, Arc Eel. Dùng chung cho ngày và đêm | D-C1-08 |
| Sản phẩm sinh học | Theo loài, 4 cấp: chết, sống 1, 2, 3 sao. Cùng model, đổi viền màu, sao, nhãn | D-C1-12 đến 14 |
| Boss | Scrapmaw: phá 3 điểm neo rồi đánh lõi | D-C1-09, 10 |
| Hazard | Mảnh vụn trôi, cáp chập điện, ống xì (vent) | PROPOSED I-C1-02 |
| Co-op | Online 2 người | LOCKED |
| Lớp sâu | 5 lớp L0 đến L4, chỉ L1 có gameplay | D-MAP-01 |

Sau MVP, giữ thiết kế: thuyền viên thuê, khoang sinh quyển, Containment Gun, Skiff, phòng nghiên cứu, bến mở rộng, chương 2 đến 5.

## 13. Art Direction (L phong cách, G phần còn lại)

- Phong cách (L, 2026-11-23, đổi camera 2026-12-20, nhân vật 3D 2026-12-24): không gian game 3D, đồ họa 2.5D, góc nhìn isometric kiểu Hades 2, ngoài không gian có hệ thống lớp sâu. Unity dựng cảnh 3D, nhân vật người chơi là model 3D dựng từ hình 2D đã duyệt. Mọi asset khác do artist 2D làm (Driftlife, công trình, xác tàu, vật phẩm, nền, tile, hiệu ứng), không có model 3D
- Ảnh mẫu cảnh bay Lead duyệt (2026-11-23, nhánh codex-cty): [Thu hồi cạnh xác tàu](../art/gameplay-dai-gan-thu-hoi.png) và [Bay giữa bãi vỡ](../art/gameplay-dai-gan-bai-vo.png). Dùng làm mẫu bố cục, chiều sâu và độ đọc vật cản, Driftlife, tương tác ngoài không gian
- Không khí: khoa học viễn tưởng sinh tồn, nền nghiêm, hài nhẹ từ tính cách nhân vật. Bãi vỡ tối và lạnh, trạm Ember ấm dần lên theo từng khoang sửa xong (thấy được tiến trình bằng mắt)
- Màu: không gian xanh than, tím đậm. Ánh sáng trạm cam ấm. Driftlife phát quang để đọc được trên nền tối. Chế độ The Wardens dùng tông tối xanh tím 3E3E60 và 7078A0, nhấn lục acid 7CFC3A, viền trắng xương EDEBE0. Lục acid không ai khác dùng. 4 slot người chơi mỗi slot một màu kèm một hình: cam ▽, lam ngọc ○, vàng chanh □, hồng tím ◇
- Nhân vật: silhouette đọc được ở 72 điểm ảnh mỗi u (720p). Mỗi nhân vật tối đa 6 màu chính cộng 2 nhấn. Người chơi bão hòa từ 70%, NPC tới 45%. Rig xương chung cho nhân loại, mảnh bộ đồ hoán đổi theo 4 trục nâng cấp
- Môi trường: map tổng ghép từ kho mảnh dựng tay (tái dùng tối đa), trạm là cụm module ghép quanh trung tâm kết nối, một tầng, các Seed Station dùng chung một bộ kit, mỗi dải một bảng màu và loại mảnh vỡ riêng
- UI: thiết kế theo khung 16:9, cảnh phủ kín từ 16:9 tới 3:1, chọn được tỉ lệ và chế độ màn hình ở Cài đặt (GD-152), chữ đọc được ở 1280x720, mỗi trạng thái quan trọng có tín hiệu hình kèm màu
- Tham chiếu cảm giác: Dave the Diver (đọc rõ, vui mắt, nhân vật nhiều biểu cảm). Chỉ lấy cảm giác, không lấy asset
- Chi tiết: tab Assets, ho-so-nhan-vat.md mục 7

## 14. Project Scope

- Nhóm: 1 Game Designer, 4 Game Developer, 1 Artist 2D. Unity, PC, co-op online 2 đến 4 người.
- Cả game: 5 chương, 3 dải map tổng, 8 map nhánh, 15 loài Driftlife, 4 đơn vị The Wardens, 5 boss, 5 người cứu, 5 thương nhân (REFERENCE, ngoài MVP chưa duyệt từng nội dung).
- MVP: trọn chương 1, nội dung ở mục 12.
- Mốc thời gian: TBD, chờ Lead.
- Config: Google Sheet Master Config là nơi soạn số, Config Editor để chỉnh và mô phỏng, game đọc JSON đã publish (LOCKED GD-CONFIG-01, 02). Xem [master-config.md](he-thong/master-config.md).

## 15. USP (L)

Lead chốt cách viết 2026-11-23: theo khung USP của Dave the Diver, giọng giới thiệu sản phẩm, mỗi ý một tên và một đoạn ngắn. Ý 1 và 3 là lời Lead, ý 2 và 4 do GDM viết (DECISIONS 2026-11-23, log dòng 100). Bản này thay bản 2 có cột so với Dave.
Ngày và đêm: nhịp sinh hoạt của trạm, không có đồng hồ thật (mục 4). Ngày là pha Sáng và Chiều, đêm là pha Tối (Giờ giao thương hoặc Night Expedition). Câu chữ USP là bản Lead 2026-11-23, đề xuất viết lại D-R01-04 chưa duyệt.

1. Kết hợp thể loại game độc đáo: Kết hợp hành động, phiêu lưu ngoài không gian với mô phỏng quản lý trạm thương cảng trong một vòng lặp ngày đêm rõ rệt. Ban ngày bay ra bãi vỡ của tàu mẹ để thu thập tài nguyên và Driftlife, ban đêm mở giờ giao thương với thương nhân ngoài hành tinh.
2. Nội dung đa dạng, nhịp độ thư giãn: Xen giữa các chuyến bay căng thẳng là nhịp chậm trên trạm: sửa khoang, nuôi Driftlife, trò chuyện với người sống sót, giao thương với thương nhân mỗi loài một tính cách. Hoạt động mới mở dần theo chương, thất bại không bị phạt nặng, không gò bó như làm việc.
3. Thế giới và cốt truyện cuốn hút: Khám phá thế giới giả tưởng có chiều sâu và những khu vực ngoài không gian để tìm lời giải cho những bí ẩn bị che giấu.
4. Trải nghiệm trọn vẹn dù chơi một mình hay co-op: Chơi một mình vẫn đủ toàn bộ nội dung và cốt truyện. Co-op online 2 đến 4 người không làm giảm trải nghiệm hay bắt cốt truyện phải đánh đổi: mỗi người chơi đều có chỗ trong câu chuyện, thêm người là thêm tay chia việc, không khóa nội dung.

## 16. Target Audience (G)

- Người chơi PC thích Dave the Diver, Subnautica, Core Keeper, Stardew Valley chơi chung
- Thích khám phá, tối ưu và tự tay dựng lại một thứ. Thích truyện dày nhưng không muốn xem cắt cảnh dài
- Chơi phiên 30 đến 60 phút (2 đến 3 ngày trong game). Chơi một mình là chính, rủ 1 đến 3 bạn vào giữa chừng
- Kỹ năng hành động vừa phải: thử thách đến từ quyết định quản lý Oxy, không đòi phản xạ cao
- Độ tuổi: chưa chốt

## Lịch sử thay đổi

| Ngày | Thay đổi | Nguồn |
|---|---|---|
| 2026-11-20 | Chốt theo ủy quyền của Lead | `DECISIONS.md` "Lead giao toàn quyền cho GDM" |
| 2026-11-20 | Sửa lần 2 sau phản biện đợt 1 | `log-gdm-tu-quyet.md` dòng 39 đến 53 |
| 2026-11-20 | Sửa lần 3 sau sim đợt 2 | `log-gdm-tu-quyet.md` dòng 54 đến 60 |
| 2026-11-20 | Sửa lần 4 sau QA vòng 1 | `log-gdm-tu-quyet.md` dòng 61 đến 64 |
| 2026-11-20 | Sửa lần 5 sau QA vòng 2 | `log-gdm-tu-quyet.md` dòng 65 đến 80 |
| 2026-11-20 | Sửa lần 6 theo Lead sửa phản diện | `log-gdm-tu-quyet.md` dòng 84 đến 92 |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer, dòng trạng thái chuyển lịch sử xuống bảng này. Không đổi luật, số, ID | `production/reports/2026-11-23-humanizer-gdd.md` |
| 2026-11-23 | Bỏ mục "Nguyên tắc nền Solo or Together" khỏi Core Pillars theo Lead. Mô tả, cách đo và điều cấm chuyển vào đầu mục 6 Co-op. Bảng mã cũ: P3 đọc là luật co-op C1 đến C10 | DECISIONS 2026-11-23 "Bỏ hàng Nguyên tắc nền" |
| 2026-12-20 | Đợt 11: góc nhìn và phong cách đổi sang camera isometric kiểu Hades 2, thêm hệ thống lớp sâu ngoài không gian (Lead chốt). Không đổi luật chơi, số | DECISIONS 2026-12-20, `briefs/dot11-camera-isometric-lop-sau.md` |
| 2026-12-23 | Đợt 14: viết lại mục 1, 2, 4 đến 12, 14 theo gói bàn giao 22/12. Luật K, C giữ mã, đổi nội dung. Thêm K28 đến K36. Bỏ mọi luật cũ trái gói. USP, Art Direction, bối cảnh B1 đến B11 giữ nguyên | GD-SRC-01, `config/DecisionRegister.csv` |
