# Khung The Novent - nguồn chung cho mọi GDD hệ thống

Project: game-moi | Chủ sở hữu: GDM | Trạng thái: đã chốt 2026-11-20 theo ủy quyền của Lead, sửa 6 lần, lịch sử ở cuối file | Nguồn: `DECISIONS.md` mục "2026-11-20 - Lead giao toàn quyền cho GDM", `log-gdm-tu-quyet.md`

Define GDD và Game Vision & Concept bản cho người đọc ngoài phòng: tab OVERVIEW của Sheet (nguồn `gdd/sheet/OVERVIEW.tsv`).
Cách đọc: mọi vai đọc file này trước khi viết GDD hệ thống của mình. Luật khung đánh mã K. GDD hệ thống không được trái luật K. Thấy luật K có vấn đề thì phản biện trong báo cáo (luật 12 giao thức chung), không tự đổi.
Nhãn nguồn: (L) Lead chốt bằng lời, (G) GDM tự quyết theo ủy quyền, có dòng trong `log-gdm-tu-quyet.md`.
Mọi tên riêng tiếng Anh là [TẠM]. Số trong file này là mục tiêu ý đồ, chưa đo. Số hiện hành chỉ có sau khi gd-economy và gd-tech chạy sim.

## 1. Một câu, fantasy, người chơi

- Một câu: tỉnh dậy trên một trạm hỏng giữa bãi vỡ của tàu mẹ, mỗi ngày đổi oxy lấy thứ làm trạm sống lại, buôn bán với thương nhân ngoài hành tinh ở cảng, một mình hoặc cùng tối đa ba người bạn, cho tới khi trạm đủ sức rời neo.
- Mục tiêu người chơi theo chặng (L, G): chương 1 đến 3 là sống sót và tìm đường tới Solace, cuối chương 3 cứu Sevra. Chương 4 lộ ra Solace là mồi do Daskel dựng và giúp mạng lưới của Sevra. Chương 5 hộ tống Sevra, nối tình báo, cách mạng thành công, nhận tọa độ hành tinh có sự sống thật và rời neo. Kết mở: hành trình tới hành tinh thật để cho phần sau.
- Fantasy (G): tôi là người sống sót giỏi nghề, tự tay kéo một trạm chết sống lại. Mỗi chuyến ra ngoài là một lần liều có tính toán, mỗi lần về là thấy trạm đổi khác.
- Người chơi mục tiêu (G): người chơi PC thích Dave the Diver, Subnautica, Core Keeper, Stardew Valley co-op. Chơi phiên 30 đến 60 phút. Chơi một mình là chính, rủ bạn vào giữa chừng được.
- Thể loại (L): hành động nhập vai phiêu lưu kết hợp mô phỏng quản lý. Bán đứt. Unity, PC.
- Góc nhìn (L, 2026-11-23, đổi camera 2026-12-20): không gian game 3D, đồ họa 2.5D, camera isometric kiểu Hades 2 (Rotation 45, 45, 0, orthographic, cố định). Unity dựng cảnh 3D, mọi asset là 2D. Ngoài không gian nhân vật bay lơ lửng 8 hướng trên một mặt phẳng chơi (lớp 1), bên dưới có các lớp xác tàu mẹ và vực, phía trên có lớp tiền cảnh che thật. Chỉ lớp 1 có luật chơi. Hệ thống lớp sâu: `demo-gameplay/de-xuat-he-thong-lop-sau.md`, `ky-thuat.md`. Luật góc nhìn ngang và mặt cắt trạm (log 9) hết hiệu lực, các mục còn ghi theo góc nhìn ngang đang chờ sửa (DECISIONS 2026-11-23).

## 2. Core Pillars (L)

Lead 2026-11-20: "tôi muốn giữ giống như Dave the Diver đó là điểm mà game sẽ follow." Năm pillar theo đúng Five Core Pillars của Dave the Diver (tên, thứ tự, Player Experience), nội dung viết cho game này. Mỗi tính năng phải phục vụ ít nhất một pillar và không phạm cột Cấm. Khi hai pillar xung đột, ưu tiên theo thứ tự CP1 đến CP5.

Mã cũ trong các GDD hệ thống đọc theo bảng này:

| Mã cũ trong GDD | Nghĩa nay |
|---|---|
| P1 Mỗi hơi thở là một quyết định | CP2 Risk & Reward |
| P2 Mang về là để trạm sống lại | CP3 Management & Optimization |
| P3 Một mình vẫn trọn, có bạn thì vui hơn | Không còn là pillar. Đọc là luật co-op C1 đến C10 ở mục 6 |
| P4 Vũ trụ kể chuyện qua thứ bạn vớt được | CP1 Exploration & Discovery và CP5 Variety & Delight |
| P5 Progression & Growth | CP4 Progression & Growth |

### CP1. Exploration & Discovery - Khám phá

| Mục | Nội dung |
|---|---|
| Mô tả | Khuyến khích người chơi khám phá bãi vỡ của tàu mẹ Cradle: ba vùng Vành đai ngoài, Vành đai trong, Vùng trung tâm, các map nhánh, loài Driftlife mới, tài nguyên hiếm, xác các trạm con, người còn sống để vớt và những điều bất ngờ. Mỗi chuyến bố cục đổi khác, mỗi chương mở vùng mới |
| Player Experience | Curiosity, Wonder, Discovery |
| Giữ bằng luật | K5 map sinh lại mỗi chuyến, K6 dải mở theo chương, K7 map nhánh dựng tay giữ người vớt, vật manh mối, boss |
| Đo bằng | mỗi dải có ít nhất 2 tài nguyên chỉ dải đó có. Mỗi chương mở ít nhất 1 vùng hoặc map nhánh mới |
| Cấm | Map cố định lặp lại y hệt. Nội dung một lần nằm ở chỗ sinh lại ngẫu nhiên. Vùng mới chỉ khác màu mà không có thứ mới |

### CP2. Risk & Reward - Rủi ro và phần thưởng

| Mục | Nội dung |
|---|---|
| Mô tả | Người chơi phải cân nhắc lượng Oxy, sức chứa túi đồ, Driftlife nguy hiểm và thời điểm quay về. Oxy vừa là thời gian vừa là máu. Đi càng xa càng có phần thưởng giá trị nhưng rủi ro cũng cao hơn. Lựa chọn luôn có thông tin để tính (vạch "đủ về", cảnh báo theo phần trăm) |
| Player Experience | Tension, Challenge, Satisfaction |
| Giữ bằng luật | K1 Oxy là chỉ số duy nhất, K2 hết Oxy giữ 1 món, K3 túi đồ, K4 Recall Beacon, K9 bắt sống giá trị hơn hạ, K22 tối đa 2 chuyến mỗi ngày, K26 trần Oxy hồi từ vật tiêu hao, K27 đang ngạt không trao đồ |
| Đo bằng | chuyến chương 1 dài 4 đến 6 phút, chương 5 dài 10 đến 12 phút. Bị kéo về: người cẩn thận dưới 5%, người tham 15 đến 40% |
| Cấm | Thanh máu riêng. Hồi Oxy miễn phí giữa chuyến. Chuyến đi không có giới hạn. Về trạm nạp Oxy rồi ra lại không giới hạn. Mất trắng khi hết Oxy |

### CP3. Management & Optimization - Quản lý và tối ưu

| Mục | Nội dung |
|---|---|
| Mô tả | Thứ mang về trở thành vật liệu sửa trạm và hàng hóa cho giờ giao thương. Người chơi chọn sửa khoang nào trước, nuôi Driftlife nào, bán gì ở giờ giao thương, mang hàng lên tàu thương nhân kịp giờ, để người vớt về vận hành các khoang, và tối ưu thu nhập Tally |
| Player Experience | Ownership, Strategy, Efficiency |
| Giữ bằng luật | K11 khoang sửa xong đổi hình trạm, K12 người vớt vận hành khoang, K13 giờ giao thương, K14 sự cố, K15 Hạng cảng, K16 nuôi Driftlife, K19 nguồn tiêu của tài nguyên |
| Đo bằng | tàu phục vụ xong ở giờ giao thương 85 đến 100% (chương 1). Tip chiếm 20 đến 30% Tally của giờ giao thương. 100% vật phẩm có ít nhất một nguồn tiêu |
| Cấm | Tài nguyên chỉ để bán lấy số. Vật phẩm không có nguồn tiêu. Hệ đói, chi phí duy trì làm trạm xấu đi khi người chơi nghỉ |

### CP4. Progression & Growth - Phát triển liên tục

| Mục | Nội dung |
|---|---|
| Mô tả | Tally kiếm được dùng nâng cấp bộ đồ (bình Oxy, vỏ, bộ đẩy, túi, đai dụng cụ), dụng cụ và trạm. Nâng cấp mở ra dải mới, chuyến dài hơn, loài lớn hơn để bắt. Đích của cả hành trình là sửa xong động cơ và rời neo |
| Player Experience | Achievement, Empowerment, Growth |
| Giữ bằng luật | K6 cấp bộ đồ theo dải, K18 Tally là đồng tiền duy nhất, K20 Shop, K21 mỗi chương thêm kiểu chơi mới, K25 qua chương |
| Đo bằng | chương 1 dài 1,5 đến 2 giờ, cả game 12 đến 15 giờ (một người, kịch bản trung bình) |
| Cấm | Nâng cấp chỉ tăng số mà không mở gì mới. Mất tiến trình (hết Oxy chỉ mất túi, không mất nâng cấp hay Tally). Tiền tệ thứ hai hay XP |

### CP5. Variety & Delight - Đa dạng và bất ngờ

| Mục | Nội dung |
|---|---|
| Mô tả | Cốt truyện (vụ The Scattering, tên độc tài Daskel, người thừa kế Sevra), người vớt về và thương nhân The Veyl mỗi loài một tính cách, hài nhẹ từ tính cách nhân vật. Cơ chế mới xuất hiện theo chương (bắt sống, nuôi Driftlife, sự cố giờ giao thương, hộ tống), nên chương sau không lặp chương trước |
| Player Experience | Surprise, Humor, Relaxation |
| Giữ bằng luật | K21 mỗi chương thêm một đến hai kiểu chơi mới, K25 qua chương theo mốc truyện, B8 dấu vết phản diện lộ dần, B9 giọng nền nghiêm hài nhẹ |
| Đo bằng | mỗi chương có ít nhất 3 mốc truyện và 2 vật manh mối có nơi đặt cố định. Mỗi chương có kiểu chơi mới |
| Cấm | Cắt cảnh dài chặn vòng chơi. Truyện chỉ kể qua chữ mà không qua thứ người chơi tự tìm thấy. Hài lấn át những mốc mất mát. Chương sau chỉ là chương trước với số lớn hơn |

## 3. Bối cảnh đã chốt (tóm tắt, bản đủ ở GDD cốt truyện)

| # | Điểm | Nguồn |
|---|---|---|
| B1 | Trái Đất cạn kiệt, Hệ Mặt Trời sụp đổ. United Accord đóng tàu mẹ Cradle chở người được chọn lọc đi định cư ở Solace | L |
| B2 | Loài người đã giao thương với người ngoài hành tinh từ sớm. The Veyl là tên gọi chung, gồm nhiều chủng tộc, phần lớn trung lập và không biết âm mưu | L |
| B3 | Phản diện chính là Daskel [TẠM], tên độc tài của một chủng tộc trong The Veyl. Hắn đảo chính lật đổ người cai trị cũ (người chủ trương chung sống hòa bình với các chủng tộc sau chiến tranh vũ trụ), rồi hướng sự chú ý sang Trái Đất để giữ quyền và đoàn kết chủng tộc. Hắn phát tín hiệu giả dụ đoàn di cư rồi phục kích. Vụ đó gọi là The Scattering. Chế độ và quân đội của Daskel gọi là The Wardens [TẠM] | L 2026-11-20 sửa phản diện, tên G |
| B4 | Solace là thông tin mồi. Hồ sơ về một hành tinh sống được tên Solace và đường tới đó do chế độ của Daskel dựng lên, phát qua mạng tin của thương nhân The Veyl trung lập, dẫn Cradle vào điểm phục kích | L, kênh phát G |
| B5 | Cái nhìn "loài người tham lam, xấu tính" là cái nhìn phiến diện của Daskel, sinh từ hận thù vì cha hắn là sĩ quan hy sinh trong chiến tranh vũ trụ. Daskel không tham lam hơn loài người. Dưới Daskel, hành tinh từng hòa bình thành hiếu chiến: ép lính, dung túng cướp bóc và tệ nạn, khơi mào chiến tranh | L |
| B6 | Driftlife là sinh vật bản địa của vùng chân không nơi bãi vỡ trôi vào. Cú lật giữa game: nhà sinh học tìm thấy dấu săn bắt của quân The Wardens trên Driftlife, bằng chứng chế độ của Daskel cướp bóc tràn lan, trái với hình ảnh chúng tự dựng | G, sửa theo B5 |
| B7 | Cradle phóng các Seed Station, mỗi trạm 4 buồng ngủ đông. Phần lớn vỡ theo tàu mẹ. Người chơi tỉnh dậy trên Station Ember đang trôi vì hỏng. Chơi N người thì N người tỉnh, buồng còn lại hỏng do không may | L |
| B8 | Dấu vết phản diện lộ dần theo tiến trình. Sevra Ilvane [TẠM], con gái người cai trị cũ và người thừa kế hợp pháp, giả làm thương nhân. Người chơi cứu Sevra khỏi một cuộc tấn công bắt cóc, Sevra lộ danh tính và xin giúp. Sevra cùng mạng lưới quân cách mạng và người nằm vùng chuẩn bị lật đổ Daskel | L |
| B9 | Giọng: nền nghiêm, hài nhẹ từ tính cách người vớt về và thương nhân. Kết: cách mạng thành công, Sevra lên nắm quyền, lập lại hòa bình, giúp loài người tìm người sống sót và trao tọa độ một hành tinh có sự sống thật. Ember rời neo lên đường. Hành trình tới hành tinh đó để cho phần sau | L |
| B10 | Không phạt khai thác. Chủ đề nói qua nhân vật, cú lật Driftlife và lựa chọn nuôi thay vì săn | L |
| B11 | Móc cho phần sau: tọa độ hành tinh thật Sevra trao. Phần sau là hành trình tới đó và xây dựng lại. Không trả lời trong game này | L, G |

## 4. Core loop và một ngày

Vòng lớn: ra ngoài thu thập -> mang về kho -> sửa trạm, chế đồ, nuôi -> lập danh mục, bán ở giờ giao thương lấy Tally -> nâng cấp bộ đồ và trạm, mua thứ không tự làm được -> đi xa hơn, lâu hơn, gặp thứ mới -> lộ thêm truyện.

```mermaid
flowchart TD
  A["Sáng: đọc bảng tàu, chọn dải và dụng cụ"] -->|"Oxy đầy, túi trống"| B["Chuyến: khai thác, bắt sống hoặc hạ Driftlife"]
  B --> C{"Lấy thêm hay quay về?"}
  C -->|"Lấy thêm: Oxy tụt, rủi ro ngạt"| B
  C -->|"Quay về: cửa khí hoặc Recall Beacon"| D["Kho: giữ cả túi"]
  B -.->|"Oxy cạn, không ai cứu"| E["Bị kéo về: giữ 1 món"]
  E --> D
  D -->|"vật liệu"| F["Trạm: sửa khoang, chế, nuôi"]
  D -->|"hàng thô, lồng sống"| G["Giờ giao thương: bán thùng cho tàu"]
  F -->|"hàng chế"| G
  G -->|"Tally, điểm cảng"| H["Nâng cấp bộ đồ, dụng cụ, trạm, mua ở shop"]
  H -->|"bình Oxy, túi, dụng cụ mới"| A
  B -.->|"người vớt, manh mối"| I["Truyện: mở tính năng trạm, mở dải mới"]
  I -.-> F
```

Sơ đồ trên là core loop tổng. Giải thích từng nhánh ở Book mục II.1.1.

Một ngày (từ trong game: "ngày", trong truyện là một chu kỳ trạm):

| Pha | Người chơi làm gì | Kết thúc khi | Bỏ qua được |
|---|---|---|---|
| 1. Chuẩn bị | Xem bảng tàu hôm nay và đơn đặt trước, chọn dụng cụ mang theo, nhận đồ chế xong, chăm khoang nuôi | Người chơi ra cửa khí | Có |
| 2. Chuyến 1 | Ra ngoài: nhặt phế liệu, khai khoáng, bắt sống hoặc hạ Driftlife, vào map nhánh, vớt người, tìm manh mối | Mọi người đã về trạm (cửa khí, Recall Beacon) hoặc bị kéo về | Có |
| 3. Chuyến 2 | Như chuyến 1. Giữa hai chuyến được vào kho, xưởng | Như trên | Có |
| 4. Giờ giao thương | Lập danh mục bán, mở giao thương. Tàu cập vào cửa neo, mỗi tàu gọi 1 thùng, người chơi mang thùng từ quầy tới đúng tàu, bơm khí cho tàu đang chờ, nhận Tally và tip | Hết giờ giao thương, tàu cuối rời, hoặc hết hàng trong danh mục | Có, không bị phạt |
| 5. Cuối ngày | Nâng cấp, nghiên cứu, đặt hàng ở shop, nói chuyện với người trong trạm, nhận quest, xem truyện. Ngủ thì lưu và sang ngày mới | Người chơi vào buồng ngủ | Không |

## 5. Luật khung

### Chuyến ra ngoài
- K1 (L, G): Oxy là một chỉ số duy nhất, vừa là thời gian chuyến đi vừa là máu. Oxy giảm đều theo thời gian và giảm thêm khi trúng đòn hay vào vùng môi trường xấu. Không có thanh máu riêng.
- K2 (G): Oxy về 0 thì người đó vào trạng thái ngạt trong một khoảng ngắn. Hết khoảng đó mà không ai cứu thì bị kéo về trạm, chỉ giữ đúng 1 món tự chọn trong túi đồ, mất phần còn lại của túi. Không mất Tally, không có phí cứu hộ, không có nợ. Ngoại lệ: vật manh mối tự ghi lại ngay khi nhặt và không chiếm túi, vật nhiệm vụ mất cùng túi thì trở về vị trí gốc để lấy lại.
- K3 (G): túi đồ có giới hạn sức chứa. Đây là giới hạn thứ hai sau Oxy. Đồ trong túi chỉ thành của trạm khi người chơi về tới trạm.
- K4 (L): kết thúc chuyến bằng cửa khí của trạm hoặc Recall Beacon. Recall Beacon: giữ phím vài giây, bị đánh thì hủy, về trạm giữ nguyên túi đồ. Trong map tổng vị trí Recall Beacon đổi mỗi chuyến. Trong map nhánh Recall Beacon nằm cố định.
- K5 (L, G): map tổng có 3 dải theo khoảng cách tới trạm: Vành đai ngoài, Vành đai trong, Vùng trung tâm. Bố cục sinh lại mỗi chuyến bằng cách ghép các mảnh dựng tay từ một kho mảnh. Loài Driftlife và loại tài nguyên gắn với dải, không ngẫu nhiên giữa các dải.
- K6 (G): dải mở theo chương truyện. Mỗi dải có một điều kiện môi trường cần cấp bộ đồ tương ứng. Thiếu cấp vẫn vào được nhưng Oxy hao nhanh hơn nhiều (đi được nhưng đắt). Dải chưa mở theo chương thì bị chặn cứng bằng vật cản do gd-world định.
- K7 (L, G): map nhánh là khu dựng tay, không sinh lại, vào qua một lối trong map tổng. Người để vớt, vật manh mối, boss chỉ nằm ở map nhánh. Mốc truyện thì được diễn ra cả ở trạm và cảng. Skiff đưa người chơi từ trạm thẳng tới map nhánh đã tìm ra, tính là một chuyến.
- K8 (L): Driftlife và tài nguyên sinh lại mỗi chuyến. Không có luật cạn kiệt, không phạt khai thác.
- K9 (G): với loài bắt sống được (cỡ S và M), bắt sống luôn có giá trị hơn hạ. Driftlife sống dùng để nuôi, nghiên cứu và bán ở giờ giao thương giá cao. Driftlife đã hạ chỉ cho nguyên liệu. Loài cỡ L không bắt sống được: mẫu sinh thiết là cách lấy mẫu nghiên cứu mà không hạ, đứng ngoài luật này.

### Trạm và cảng
- K10 (L, G): Ember neo cố định suốt game. Việc sửa đầu tiên là hãm trôi và neo. Sửa động cơ chính là mục tiêu dài nhất, xong thì Ember rời neo, lên đường tới hành tinh thật Sevra trao tọa độ, và game kết (kết mở, chưa tới hành tinh đó trong game này).
- K11 (G): trạm gồm các khoang. Khoang hỏng phải sửa bằng vật liệu mới dùng được. Mỗi khoang sửa xong đổi hình trạm và trả lại một chức năng.
- K12 (L, G): mỗi người vớt về mở một tính năng của trạm qua một quest nhỏ hoặc mốc chương. Năm người: Kỹ sư (xưởng: chế và nâng cấp trang bị), Thông dịch viên (khoang liên lạc: gọi tàu, mở giờ giao thương, shop), Hoa tiêu (khoang dẫn đường: mở Vùng trung tâm, Skiff. Vành đai trong mở khi xong chương 1), Nhà sinh học (nghiên cứu và nuôi Driftlife), Trưởng cảng (thêm bến, tiện ích cảng). Không có bếp trưởng.
- K13 (L, 2026-11-20 đổi theo khung bán sushi của Dave the Diver): giờ giao thương là nửa chơi tay thứ hai. Trước giờ giao thương người chơi lập danh mục bán từ hàng trong kho, Thông dịch viên tự đóng thùng. Trong giờ giao thương tàu cập vào các cửa neo, mỗi tàu gọi 1 thùng trong danh mục. Người chơi nhặt thùng ở quầy cảng, mang tới đúng cửa neo trước khi tàu hết kiên nhẫn, và bơm khí cho tàu đang chờ. Giao xong nhận giá thùng cộng tip theo kiên nhẫn còn lại. Không chế, không đóng kiện trong giờ giao thương. Tàu chỉ mua, không bán trong giờ giao thương. Bản luật đủ: `gdd/he-thong/tram-va-cang.md`, nguồn đề xuất: `de-xuat-ca-cang-kieu-dave.md`.
- K14 (G): từ chương 3, giờ giao thương có sự cố trạm chen ngang (rò khí, chập điện, Driftlife sổng khoang nuôi). Trước chương 3 không có sự cố.
- K15 (G): có một thang Hạng cảng duy nhất, tăng theo kết quả các giờ giao thương. Hạng cảng mở thêm loại tàu, loại hàng giá cao, trần danh mục bán và danh mục shop. Không có danh tiếng riêng từng phe.
- K16 (L, G): nuôi Driftlife trong khoang sinh quyển là nguồn hàng đều, mở ở chương 2. Nuôi là lựa chọn có lợi, không phải nghĩa vụ.
- K17 (G): không có hệ đói, không có chi phí duy trì cư dân, không nấu ăn. Trạm không xấu đi khi người chơi nghỉ.

### Kinh tế và tiến trình
- K18 (L, G): Tally là đồng tiền duy nhất. Nguồn chính là giờ giao thương. Không có tiền thứ hai, không có XP. Nghiên cứu tiêu mẫu vật và vật liệu.
- K19 (G): sink của tài nguyên: sửa khoang, chế trang bị, nghiên cứu, nuôi, bán ở giờ giao thương. Sink của Tally: nâng cấp bộ đồ và trạm, mua ở shop thứ Ember không tự làm được (linh kiện động cơ, bản thiết kế).
- K20 (G): Shop là bảng giá duy nhất, nằm ở khoang liên lạc, đặt hàng cuối ngày. Danh mục mở theo Hạng cảng và chương.
- K21 (G): tiến trình đi theo 5 chương. Mỗi chương mở một dải hoặc map nhánh lớn và thêm một hoặc hai kiểu chơi mới.
- K22 (G): một ngày có tối đa 2 chuyến. Đi bằng Skiff cũng tính là một chuyến. Sau chuyến thứ hai cửa khí khóa tới ngày mới. Giờ giao thương luôn sau các chuyến: đã mở giờ giao thương thì không ra ngoài được nữa trong ngày đó. Lý do: về trạm nạp đầy Oxy rồi ra lại không giới hạn sẽ phá K1.
- K23 (G): ngày không có đồng hồ. Ngày chỉ sang khi người chơi vào buồng ngủ đông (co-op: vào buồng là xác nhận, đếm 30 giây từ người đầu tiên, người chưa vào tự tính là đồng ý). Game tự lưu ở ba điểm: sau mỗi chuyến khi mọi người đã về trạm, sau giờ giao thương, và lúc ngủ. Khi cả nhóm qua cửa khí ra chuyến, game ghi số chuyến đã dùng vào file lưu (ghi nhanh, không phải điểm lưu đầy đủ). Thoát giữa một chuyến (chơi một mình, hoặc host thoát khi co-op) thì lần sau vào lại ở điểm lưu sau chuyến trước, đồ nhặt trong chuyến dở mất, nhưng chuyến dở vẫn tính vào hạn 2 chuyến của ngày. Thoát giữa giờ giao thương thì vào lại ở điểm lưu gần nhất, mất phần đang dở. Bố cục map của từng chuyến được lưu theo ngày và số thứ tự chuyến, chuyến kế dùng số thứ tự kế nên bố cục khác chuyến dở. Nguồn: DECISIONS 2026-11-23, Lead chọn "Tính là một chuyến".
- K24 (G): sau cảnh kết game về menu chính. Bản lưu nằm ở ngày cuối với mọi mốc truyện đã xong, Ember còn ở neo để chơi tự do, không có nội dung mới. Cảnh kết không phát lại khi vào bản lưu, xem lại được từ Sổ tay.
- K25 (G): "qua chương" chỉ có một nghĩa. Chương đóng và vùng mới mở khi mốc đóng chương của truyện xong. Mốc đóng chương chỉ kích hoạt khi giai đoạn động cơ của chương đó đã lắp. Kinh tế và trạm không có cổng chương riêng, các mốc kinh tế khác chỉ là gợi ý tiến độ.
- K26 (G): Oxy hồi từ vật tiêu hao trong một chuyến không quá 25% dung lượng bình của người đó. Vật tiêu hao hồi Oxy không dùng được khi đang ngạt và không hồi vượt dung lượng.
- K27 (G): người đang ngạt không trao và không thả được đồ. Đồng đội cứu bằng Sơ cứu (C6), không vét túi hộ.

## 6. Co-op (khung)

Co-op không phải pillar (Lead chốt bảng 5 pillar đúng như Dave the Diver, 2026-11-23). Mọi luật đúng với 1 đến 4 người. Thêm người là thêm tay để chia việc, không mở thêm nội dung.

- Đo: mỗi người trong nhóm 4 nhặt được từ 60% so với chơi một mình. Nhóm 4 hết game bằng 60 đến 75% thời gian chơi một mình.
- Cấm: luật chỉ đúng khi có đúng N người, nội dung chỉ co-op mới có, mở thêm bến, vùng hay tính năng theo số người.

- C1 (L): 1 đến 4 người, co-op online, không PvP. Chơi một mình là cách chơi chính ngang với co-op.
- C2 (G): thế giới thuộc về người tạo (host). Lúc tạo, host chọn số người tỉnh dậy ban đầu từ 1 đến 4. Người vào sau là người sống sót vớt về, tối đa 4 người chơi cùng lúc. Người rời phiên thì nhân vật ở lại trạm.
- C3 (G): dùng chung cả nhóm: trạm, kho, Tally, nâng cấp trạm, cấp trang bị, bản thiết kế, bản đồ, tiến trình truyện, Hạng cảng. Riêng từng người: Oxy, túi đồ trong chuyến, dụng cụ đang mang.
- C4 (G): nâng cấp trang bị mua một lần cho cả nhóm, mọi bộ đồ cùng lên cấp. Lý do: bạn vào giữa chừng không bị yếu, một ví chung, ít màn hình.
- C5 (G): chuyến bắt đầu khi mọi người đang online đã xác nhận ở cửa khí. Ai không đi thì chọn ở lại trạm và vẫn dùng được xưởng, khoang nuôi. Ai không trả lời trong 30 giây thì tính là ở lại. Ngoài không gian mỗi người tự do tách nhau, mỗi người một màn hình.
- C6 (G, cách cứu đổi theo Lead 2026-12-20): mỗi người kết thúc chuyến riêng. Người ngạt được đồng đội Sơ cứu (giữ F 3 giây, người cứu từ 60 Oxy, Oxy người cứu chia đôi). Chia Oxy chỉ dùng cho đồng đội còn tỉnh. Chuyến kết thúc khi người cuối cùng đã về hoặc bị kéo về.
- C9 (G): người đã về trạm (về sớm hoặc bị kéo về) không ra lại trong cùng chuyến. Trong lúc chờ, người đó làm việc trạm: xưởng (chế trước hàng cần chế cho danh mục), khoang nuôi, sửa khoang, và xem được vị trí đồng đội. Lý do không cho ra lại: về trạm nạp đầy Oxy rồi ra lại sẽ phá giới hạn Oxy (K1).
- C10 (G): rời phiên hoặc mất kết nối giữa chuyến không phải là đường về an toàn. Khách mất kết nối được giữ chỗ 15 giây, quá hạn thì tính như bị kéo về (K2, chỉ giữ 1 món). Khách chủ động rời giữa chuyến cũng tính như bị kéo về. Host thoát thì phiên kết thúc và thế giới trở về điểm lưu gần nhất (K23). Chơi một mình thoát giữa chuyến thì mất đồ trong chuyến và chuyến đó vẫn tính vào hạn 2 chuyến theo K23.
- C7 (G): không tạm dừng toàn cục khi có từ 2 người. Mở menu không dừng thời gian. Chơi một mình được tạm dừng.
- C8 (G): cân bằng theo số người: không gian chơi giữ nguyên, lượng tài nguyên một chuyến và sức chịu của Driftlife, boss (máu, ngưỡng choáng) tăng theo số người, số tàu trong giờ giao thương tăng theo số người đang chơi lúc mở giao thương, bảng tàu ghi rõ điều này. Giá sửa khoang và nâng cấp không đổi theo số người, vì số người đổi được giữa các phiên. Không nội dung nào mở khóa theo số người. Hệ số do sim đặt. Mục tiêu ý đồ ở mục 9.

## 7. Tiến trình 5 chương (G)

| Chương | Tên tạm | Vùng mới | Người vớt | Kiểu chơi mới | Mốc truyện |
|---|---|---|---|---|---|
| 1 | Tỉnh dậy | Vành đai ngoài, xác Seed Station đầu tiên | Kỹ sư, Thông dịch viên | Khai thác, bắt sống loài nhỏ bằng lưới, giờ giao thương | Neo trạm, sửa cảng, tàu buôn đầu tiên ghé, bắt được sóng của Lantern |
| 2 | Không cô độc | Vành đai trong, Station Lantern | Hoa tiêu, Nhà sinh học | Nuôi Driftlife, bắt sống cỡ M (gây mê, Phao kéo), lấy mẫu sinh thiết cỡ L | Gặp người sống ở Lantern, dấu vết phá từ ngoài vào trên các xác trạm |
| 3 | Kẻ canh giữ | Vùng trung tâm, Veyl Waypost, The Remainers | Trưởng cảng | Sự cố trong giờ giao thương, kẻ địch có vũ khí | Tàu lạ ghé cảng, cú lật Driftlife, quân The Wardens lộ mặt. Cuối chương: cứu Sevra khỏi cuộc tấn công bắt cóc, Sevra lộ danh tính |
| 4 | Tâm vụ nổ | Cradle Interior | Không | Map nhánh lớn trong nội thất tàu | Hộp ghi hành trình: Solace là thông tin mồi do chế độ Daskel dựng. Sevra kể chuyện đảo chính. Mục tiêu đổi từ "tới Solace" sang "giúp Sevra lật đổ Daskel". Chuyển tin cho mạng lưới qua giờ giao thương |
| 5 | Rời neo | Warden Rig | Không | Hộ tống Sevra, trận đối đầu cuối | Hộ tống Sevra về căn cứ, nối tình báo, đánh Warden Rig (đầu não của Daskel ở bãi vỡ) khi cách mạng nổ ra. Sevra lên nắm quyền, trao tọa độ hành tinh thật. Sửa xong động cơ chính, rời neo |

## 8. Hệ thống và chủ sở hữu

| Hệ thống | Vai | File GDD (`projects/game-moi/gdd/he-thong/`) | Tab Sheet |
|---|---|---|---|
| Khung, core loop, một ngày | GDM | `../00-khung-game.md` | OVERVIEW, CORE LOOP, Day |
| Cốt truyện, chương, nhân vật truyện, tên gọi | gd-story | `cot-truyen.md` | GAME STORY |
| Nhân vật người chơi: di chuyển, Oxy, bộ đồ, túi đồ, ngạt và cứu, điều khiển. Hồ sơ người vớt và thương nhân | gd-character | `nguoi-choi.md`, `ho-so-nhan-vat.md` | Player |
| Combat, bắt sống, Driftlife, The Wardens, boss | gd-combat | `combat-driftlife.md` | Enemy |
| Tài nguyên, vật phẩm, dụng cụ, công thức, hàng hóa | gd-items | `vat-pham.md` | Salvage, ITEM LIST, Recipe |
| Map tổng, map nhánh, hazard, Recall Beacon, Skiff, nhịp chuyến | gd-world | `map.md` | Zone |
| Trạm và cảng: khoang, người vớt mở tính năng, giờ giao thương, Hạng cảng, nuôi Driftlife, sự cố | gd-quan | `tram-va-cang.md` | Customer (thương nhân và tàu) |
| Tally, giá, nâng cấp, nhịp mở khóa, cân bằng 1 đến 4 người | gd-economy | `kinh-te-tien-trinh.md` | ECONOMIC, Shop, Upgrade, PROCESSING, Balance Sheet |
| HUD, màn hình, input, FTUE | gd-ux | `ux-ui.md` | WIREFRAME, Tutorials |
| Sim, schema dữ liệu, yêu cầu đồng bộ co-op, event | gd-tech | `ky-thuat.md` | Event Tracking |
| Nghiệm thu | gd-qa | `../qa/` | MVP Criteria Checklist |

Chủ tên gọi: gd-items giữ tên và ID vật phẩm, gd-combat giữ tên Driftlife và kẻ địch, gd-world giữ tên vùng và hazard, gd-story giữ tên riêng trong truyện. Vai khác cần tên chưa có thì đặt tạm, đánh dấu `[CHỜ <vai>]` và nhắn thẳng vai chủ.

## 9. Mục tiêu ý đồ (G, chưa đo)

| Mục | Mục tiêu | Ai đo |
|---|---|---|
| Thời lượng một chuyến, chương 1 | 4 đến 6 phút | gd-world, gd-tech |
| Thời lượng một chuyến, chương 5 | 10 đến 12 phút | gd-world, gd-tech |
| Thời lượng giờ giao thương | 3 đến 5 phút | gd-quan, gd-tech |
| Một ngày đủ 2 chuyến và giờ giao thương | Chương 1: 15 đến 20 phút. Chương 5: 25 đến 30 phút | GDM |
| Chương 1 | 1,5 đến 2 giờ | gd-economy |
| Cả game | 12 đến 15 giờ | gd-economy |
| Tỉ lệ chuyến bị kéo về vì hết Oxy | Người chơi cẩn thận dưới 5%, người chơi tham 15 đến 40%. Đo lại bằng playtest khi có build | gd-tech |
| Thứ kết thúc chuyến | Chương 1 túi đầy trước ở khoảng 60% chuyến, từ chương 2 Oxy là giới hạn chính | gd-world, gd-tech |
| Thời gian tới hết game của nhóm 4 người so với chơi một mình | 60 đến 75% (bị chặn dưới bởi số ngày tối thiểu của chuỗi mốc truyện) | gd-economy, gd-tech |
| Lượng nhặt được của mỗi người trong nhóm 4 so với khi chơi một mình | từ 60% trở lên | gd-world, gd-tech |
| Phần Tally của giờ giao thương đến từ tip (kể cả bơm khí) | 20 đến 30% (demo bot 2026-11-20: 23 đến 26%) | gd-economy |
| Giá trị Driftlife sống so với đã hạ (cỡ S và M, sau khi trừ vật tiêu hao) | 1,2 đến 2 lần | gd-items, gd-economy |
| Tỉ lệ tàu phục vụ xong trong giờ giao thương | Chương 1: 85 đến 100%. Từ chương 2: 75 đến 95% | gd-quan, gd-tech |
| Thời gian rảnh mỗi người trong giờ giao thương | Không quá 30% ở người chơi trễ phản xạ 2 giây, mọi số người | gd-quan, gd-tech |

## 10. Từ điển (dùng đúng từ này trong mọi GDD)

| Từ | Nghĩa |
|---|---|
| Trạm, Ember | Station Ember, nhà của người chơi |
| Khoang | Một phòng chức năng của trạm |
| Buồng ngủ đông | Nơi người ngủ. Ember có 4 buồng |
| Chuyến | Một lần ra ngoài không gian rồi về |
| Vành đai ngoài, Vành đai trong, Vùng trung tâm | Ba dải của map tổng The Wake. Tên riêng: Ember Anchorage, Shepherd Belt, Glass Nebula |
| Map nhánh | Khu dựng tay vào qua một lối trong map tổng |
| Oxy | Chỉ số duy nhất của người chơi ngoài không gian |
| Bộ đồ, bộ đẩy, túi đồ | Trang bị mặc, thiết bị di chuyển, chỗ chứa đồ trong chuyến |
| Kho | Chỗ chứa đồ chung của trạm |
| Driftlife | Sinh vật trôi trong chân không. Bắt sống hoặc hạ |
| Phế liệu, khoáng, băng, linh kiện, mẫu | Các nhóm tài nguyên. Chi tiết do gd-items giữ |
| Kiện | Đơn vị hàng hóa trong kho và trong kinh tế (giá kiện) |
| Thùng | Đơn vị bán trong giờ giao thương, bằng 0,4 kiện. Lồng sinh vật sống là một đơn vị riêng, không chia |
| Danh mục bán | Các loại hàng và số thùng người chơi đưa ra bán trước giờ giao thương |
| Bến, cửa neo, tàu | Khu cảng, chỗ một tàu cập (bến có nhiều cửa neo), tàu thương nhân |
| Kiên nhẫn, tip, bơm khí | Thanh thời gian của tàu ở cửa neo, tiền thêm theo kiên nhẫn còn lại, việc phụ hồi kiên nhẫn |
| Đơn đặt trước | Thùng một tàu cụ thể đặt từ đầu ngày, giá cao, hiện ở bảng tàu |
| Giờ giao thương | Pha bán hàng cho tàu để lấy Tally |
| Tally | Đồng tiền duy nhất |
| Hạng cảng | Thang tiến trình của cảng |
| Người vớt | Người sống sót đưa về trạm, mở tính năng |
| Recall Beacon | Điểm thoát kéo về trạm |
| Skiff | Xuồng đi thẳng tới map nhánh đã tìm ra |
| The Veyl, The Wardens, Daskel, Sevra, Sennari | Tên chung người ngoài hành tinh, chế độ và quân của tên độc tài, tên độc tài (First Warden), người thừa kế hợp pháp (giả làm thương nhân Ilsume), chủng tộc của hai người |
| Cradle, Seed Station, Solace, The Scattering, United Accord, Lantern, The Remainers, Veyl Waypost, Warden Rig | Tên riêng trong truyện, xem GDD cốt truyện |

## 11. Không làm (G)

PvP. Chơi chung một máy. Tiền thứ hai. XP và cấp nhân vật. Hệ đói, nấu ăn, phục vụ ăn uống. Sinh map thủ tục hoàn toàn. Danh tiếng từng phe. Xây trạm tự do theo ô. Phí cứu hộ và nợ. Chọn chặng trên bản đồ. Solace là vùng chơi.

## 12. Phạm vi MVP đề xuất (G, Lead nên xem lại vì chạm thời hạn)

Chương 1 trọn vẹn, dài 1,5 đến 2 giờ (sim 1,77 giờ). GDD viết cho cả game, mỗi mục ghi nhãn MVP hoặc Sau MVP. Danh sách nội dung MVP (làm rõ 2026-11-25, không đổi phạm vi):

| Phần | MVP |
|---|---|
| Map | Vành đai ngoài (Ember Anchorage), 1 map nhánh Station Cinder (xác Seed Station) |
| Người vớt | Ingrid (Kỹ sư), Linh (Thông dịch viên) |
| Trạm | 8 khoang: Buồng ngủ đông, Cửa khí, Kho, Khoang neo, Xưởng, Khoang liên lạc, Cảng, Động cơ chính |
| Giờ giao thương | 1 bến 3 cửa neo, thương nhân Tikko và Tàu vội, 1 loại hàng phải chế trước (CGO-113), 1 loại hàng Driftlife sống |
| Driftlife | 4 loài: Driftmoth, Skitter Ray, Sting Krill, Arc Eel (Arc Eel chỉ hạ). Bắt sống cỡ S bằng lưới |
| Boss | Scrapmaw (BS-1) |
| Hazard | Mảnh trôi, Cáp chập, Ống xì |
| Co-op | Online 2 người (L, 2026-11-23) |

Priority ở tab Assets (GDM đặt 2026-11-25): Highest là vòng lõi chơi thử (một chuyến ra bãi vỡ, nhặt, gặp Driftlife, về trạm). High là trọn một ngày (người vớt, xưởng, giờ giao thương, co-op 2 người). Medium là trọn chương 1 (boss, cảnh truyện, hoạt ảnh NPC, VFX phụ). Low là Sau MVP.

## 13. Art Direction (L phong cách, G phần còn lại)

- Phong cách (L, 2026-11-23, đổi camera 2026-12-20): không gian game 3D, đồ họa 2.5D, góc nhìn isometric kiểu Hades 2, ngoài không gian có hệ thống lớp sâu. Unity dựng cảnh 3D, mọi asset do artist 2D làm (sprite nhân vật, Driftlife, vật phẩm, nền, tile, hiệu ứng), không có model 3D
- Ảnh mẫu cảnh bay Lead duyệt (2026-11-23, nhánh codex-cty): [Thu hồi cạnh xác tàu](../art/gameplay-dai-gan-thu-hoi.png) và [Bay giữa bãi vỡ](../art/gameplay-dai-gan-bai-vo.png). Dùng làm mẫu bố cục, chiều sâu và độ đọc vật cản, Driftlife, tương tác ngoài không gian
- Không khí: khoa học viễn tưởng sinh tồn, nền nghiêm, hài nhẹ từ tính cách nhân vật. Bãi vỡ tối và lạnh, trạm Ember ấm dần lên theo từng khoang sửa xong (thấy được tiến trình bằng mắt)
- Màu: không gian xanh than, tím đậm. Ánh sáng trạm cam ấm. Driftlife phát quang để đọc được trên nền tối. Giáp chế độ The Wardens trắng xương EDEBE0 và lục acid 7CFC3A, không ai khác dùng. 4 slot người chơi mỗi slot một màu kèm một hình: cam ○, lam ngọc △, vàng chanh □, hồng tím ◇
- Nhân vật: silhouette đọc được ở 72 điểm ảnh mỗi u (720p). Mỗi nhân vật tối đa 6 màu chính cộng 2 nhấn. Người chơi bão hòa từ 70%, NPC tới 45%. Rig xương chung cho nhân loại, mảnh bộ đồ hoán đổi theo 5 trục nâng cấp
- Môi trường: map tổng ghép từ kho mảnh dựng tay (tái dùng tối đa), trạm là mặt bằng nhìn từ trên, khoang là phòng nối bằng hành lang, mỗi dải một bảng màu và loại mảnh vỡ riêng
- UI: 16:9, chữ đọc được ở 1280x720, mỗi trạng thái quan trọng có tín hiệu hình kèm màu
- Tham chiếu cảm giác: Dave the Diver (đọc rõ, vui mắt, nhân vật nhiều biểu cảm). Chỉ lấy cảm giác, không lấy asset
- Chi tiết: tab Assets, ho-so-nhan-vat.md mục 7

## 14. Project Scope (G, mốc thời gian chờ Lead)

- Nhóm: 1 Game Designer, 4 Game Developer, 1 Artist 2D. Unity, PC, co-op online 2 đến 4 người
- Cả game: 5 chương, 3 dải map tổng, 8 map nhánh, 15 loài Driftlife, 4 đơn vị The Wardens, 5 boss, khoảng 150 vật phẩm, 5 người vớt, 5 thương nhân, 12 đến 15 giờ chơi một mình
- MVP: trọn chương 1, nội dung ở mục 12
- Ngoài phạm vi: PvP, chơi chung một máy, tiền thứ hai, XP, sinh map thủ tục hoàn toàn, chọn chặng trên bản đồ, vùng chơi trên hành tinh Sennar hay hành tinh đích
- Mốc thời gian: chưa có, chờ Lead. Phạm vi art tính lại khi có mốc
- Chi tiết: tab TRACKING, MVP Criteria Checklist

## 15. USP (L)

Lead chốt cách viết 2026-11-23: theo khung USP của Dave the Diver, giọng giới thiệu sản phẩm, mỗi ý một tên và một đoạn ngắn. Ý 1 và 3 là lời Lead, ý 2 và 4 do GDM viết (DECISIONS 2026-11-23, log dòng 100). Bản này thay bản 2 có cột so với Dave.
Ngày và đêm: nhịp sinh hoạt của trạm, không có đồng hồ thật (K23). Ngày là pha Chuyến 1 và Chuyến 2, đêm là pha Giờ giao thương.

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
