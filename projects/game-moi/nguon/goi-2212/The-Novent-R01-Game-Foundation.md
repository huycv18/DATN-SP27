# The Novent — R01: Game Foundation

**Trạng thái:** Research Draft — D-R01-01 và D-R01-02 đã chốt; Target Audience và USP: đề xuất bàn giao, chưa xác thực qua playtest  
**Phạm vi:** Nền tảng sản phẩm, ràng buộc, tầm nhìn và câu hỏi về trải nghiệm chủ đạo.  
**Mục đích:** Làm tài liệu thảo luận và bàn giao cập nhật GDD sau khi các quyết định được xác nhận.

## 1. Nguồn và nguyên tắc sử dụng

- `The-Novent-tong-hop-1.md`: Project Proposal, mục II–VII (dòng 41–184); Daily Cycle (dòng 190 trở đi).
- `The-Novent-Tong-Hop-2.md`: mục 1–4 (dòng 31–143); mục 13–18 (dòng 374–521).
- Thông tin bổ sung do người dùng xác nhận: thời lượng phát triển 6 tháng.
- Hai tài liệu là bản tổng hợp, không thay thế GDD gốc. Chưa kiểm tra GDD Sheet, Figma, code hay build; chưa tiến hành playtest. R01.03–04 có đối chiếu mô tả sản phẩm Steam và framework động lực Quantic Foundry; không có dữ liệu audience riêng của The Novent.
- Không tự động áp dụng các đề xuất chưa được duyệt. Khi thay đổi luật hoặc số, cần rà soát phụ thuộc, đồng bộ tài liệu nguồn và chạy lại sim nếu liên quan.

## 2. Baseline: Production Constraints

| Ràng buộc | Thiết kế hiện tại | Trạng thái |
|---|---|---|
| Thời gian phát triển | 6 tháng | Người dùng xác nhận |
| Nhân sự | 1 GD, 4 Dev, 1 Artist 2D | Theo tài liệu |
| Engine / nền tảng | Unity / PC | Theo tài liệu |
| Kinh doanh | Premium, mua một lần | Theo tài liệu |
| Chế độ chơi | Solo, online co-op 2–4; MVP hỗ trợ 2 | Theo tài liệu |
| Camera | Top-down 45° | Theo tài liệu |
| Art | 2.5D; hai bản tổng hợp chưa thống nhất về model 3D | Cần xác minh |
| Thời lượng full game | 12–15 giờ solo | Mục tiêu GDD, chưa xác thực qua playtest |
| Scope | 5 chương, 3 dải, 8 map nhánh, 15 Driftlife, 5 boss | Mục tiêu GDD, chưa xác thực năng lực sản xuất |
| MVP | GDD: trọn chương 1; plan tháng 12: hai luồng gameplay | Cần thống nhất tên mốc |

### Phân tích và nguyên tắc đề xuất

- Ưu tiên chiều sâu từ sự tương tác của cơ chế hiện có thay vì số lượng hệ thống hoặc asset mới.
- Giữ khả năng hoàn thành nội dung bằng solo; co-op tăng phối hợp, không khóa nội dung độc quyền.
- Ưu tiên độ hoàn thiện và chất lượng trải nghiệm hơn việc đạt số giờ chơi bằng grind. Chưa đề xuất thay đổi mục tiêu 12–15 giờ khi chưa có playtest.
- Sáu tháng là thời hạn, không phải 24 developer-months khả dụng đã được xác thực. Cần dữ liệu mức độ tham gia của từng thành viên trước khi lập cam kết scope.

## 3. Baseline: Product Vision và Player Fantasy

GDD hiện tại mô tả người chơi tỉnh dậy trên trạm Ember bị hỏng giữa bãi vỡ Cradle, ra ngoài thu thập bằng ngân sách Oxy, phục hồi trạm, cứu người, giao thương và nâng cấp để cuối cùng rời neo. Fantasy hiện tại là người sống sót giỏi nghề tự tay kéo một trạm chết sống lại.

Phân biệt các khái niệm:

| Khái niệm | Biểu hiện trong The Novent |
|---|---|
| Setting | Bãi vỡ tàu mẹ trong không gian, trạm Ember và thế giới The Veyl |
| Player fantasy | Người sống sót kiêm thợ trục vớt, tự tay khôi phục Ember |
| Core activities | Expedition là hoạt động chủ đạo; Trade Hour là hoạt động bổ trợ có gameplay riêng (D-R01-01, định hướng khoảng 60/40 theo GDD hiện tại) |
| Connecting activities | Chế tạo, sửa trạm, chuẩn bị danh mục, nâng cấp |
| Progression | Nâng cấp, mở vùng, cứu người, sửa động cơ |
| Long-term goal | Rời neo và tiếp tục hành trình |

### Phát hiện R01-F01

Vision có một mục tiêu giàu cảm xúc (khôi phục Ember) và một vòng hành động dễ hiểu (ra ngoài, mang tài nguyên về, biến thành tiến độ). Đây là nền tảng nên giữ.

Tuy vậy, cần làm rõ trải nghiệm nào dẫn dắt khi các hệ thống tranh chấp thời lượng, độ khó hoặc nguồn lực: khám phá, khôi phục trạm hay sự chuyển đổi giữa Expedition và Trade Hour. GDD đã ưu tiên Exploration & Discovery là CP1; mục tiêu nghiên cứu là xác nhận ý đồ đó, không mặc định thay đổi.

### Phát hiện R01-F02

Cặp tương phản bãi vỡ lạnh và Ember ấm dần có tiềm năng thống nhất gameplay, art, audio, narrative và progression. Đây là nhận định thiết kế, chưa phải bằng chứng phản ứng người chơi.

## 4. Decision D-R01-01: Trải nghiệm dẫn dắt

| Phương án | Trọng tâm | Hệ quả |
|---|---|---|
| A — Exploration-led | Người chơi mong chờ chuyến ra ngoài; trạm và giao thương hỗ trợ mở rộng khả năng khám phá | Gần nhất với CP1 hiện tại; ưu tiên map, encounter, Oxy và cảm giác bay |
| B — Restoration-led | Người chơi mong chờ thấy Ember hồi sinh; chuyến ra ngoài phục vụ kế hoạch khôi phục | Ưu tiên sự thay đổi hữu hình, NPC và quyết định đầu tư trạm |
| C — Dual-loop | Expedition và Trade Hour là hai nửa gameplay cùng quan trọng; trạm là nơi nối chúng | Ưu tiên chất lượng và sự cân đối của cả hai nửa; tăng yêu cầu kiểm chứng và polish |

**Quyết định đã chốt:** Giữ cấu trúc dual-loop hiện tại của GDD, với Expedition khoảng 60% và các hoạt động tại trạm (Trade Hour, thư giãn, chế tạo, nâng cấp) khoảng 40%. Người dùng trước đó cân nhắc hai nửa ngang nhau rồi tỷ lệ 70/30, nhưng quyết định mới nhất thay thế các phương án đó. Tỷ lệ 60/40 là định hướng gần đúng, không phải yêu cầu cứng cho từng ngày hoặc từng chương.

**Hệ quả thiết kế:**
- Expedition là hoạt động chủ đạo: khám phá, phát hiện, thu thập, chiến đấu, quản lý Oxy.
- Trade Hour, hoạt động trạm và nâng cấp tạo sự đổi nhịp, thành quả và phương tiện để khám phá xa hơn. Trade Hour vẫn cần có gameplay riêng hấp dẫn, với nhịp độ phù hợp vai trò bổ trợ.
- Hai nửa nuôi nhau: nhu cầu giao thương định hướng chuyến đi; tài nguyên định hình danh mục; Tally và nâng cấp cấp khả năng cho chuyến sau.
- Không hiểu 40% là riêng Trade Hour: gồm cả thời gian nghỉ, crafting, quản lý và nâng cấp tại trạm.
- Baseline một ngày đủ ch.1: 8,8 phút Expedition (56,4%), 3,8 phút Trade Hour (24,4%), 3 phút chuẩn bị/cuối ngày (19,2%); tổng 15,6 phút. Nguồn: tài liệu tổng hợp 1, II.1.4. Kết quả này gần với định hướng 60/40; giữ nguyên số hiện hành, không cần chỉnh nhịp chỉ để đạt tỷ lệ chính xác.
- Giữ luật và số hiện hành cho tới khi các thay đổi cụ thể được duyệt; không thêm hệ thống ngoài scope.

**Vision:** Giữ nguyên Vision và Player Fantasy hiện tại trong GDD; không yêu cầu thay thế câu chữ.

## 4A. Decision D-R01-02: Core Pillars (đã chốt)

Giữ nguyên năm pillar, nội dung và thứ tự ưu tiên CP1–CP5 theo Project Proposal III (dòng 62–74):
1. Exploration & Discovery.
2. Risk & Reward.
3. Management & Optimization.
4. Progression & Growth.
5. Variety & Delight.

Co-op tiếp tục là luật thiết kế chung, không phải pillar riêng. Không áp dụng đề xuất hai pillar ngang hàng hoặc thêm Meaningful Choices thành pillar thứ sáu. Các lựa chọn có ý nghĩa vẫn là tiêu chí phân tích trong những nghiên cứu hệ thống tiếp theo, không phải thay đổi đã duyệt đối với GDD.

## 5. Handoff: thay đổi GDD sau khi được phê duyệt

- Vị trí: Project Proposal — II. Constraints, III. Design Pillars, IV. Player Experience Goals, VI. Selected Concept.
- Có thể cập nhật ngay thông tin đã xác nhận: thời hạn phát triển 6 tháng, nếu chưa có trong GDD gốc. Không suy diễn ngày bắt đầu/kết thúc.
- D-R01-01: nếu cần làm rõ trong Player Experience Goals, bổ sung định hướng phân bổ khoảng 60% Expedition và 40% hoạt động trạm (bao gồm Trade Hour). Không chỉnh số, luật ngày hoặc thiết kế Trade Hour chỉ để đạt tỷ lệ chính xác.
- D-R01-02: giữ nguyên mục III. Design Pillars; không có yêu cầu sửa nội dung pillar hay thứ tự ưu tiên.
- Các đề xuất chưa chốt chỉ được ghi trong research log, không thay đổi tài liệu nguồn.

## 6. R01.03 — Target Audience & Player Motivation

### Baseline và phát hiện

GDD Proposal IV.2 (dòng 82–87) nhắm tới người chơi PC yêu thích Dave the Diver, Subnautica, Core Keeper, Stardew Valley; thích khám phá, tối ưu, dựng lại một thứ; phiên chơi 30–60 phút; chủ yếu solo, có thể mời bạn giữa chừng; kỹ năng hành động vừa phải. Giữ các định hướng này. Danh sách reference chưa phân biệt nhu cầu chính/phụ, chưa phải bằng chứng về quy mô hay nhân khẩu học thị trường.

### Reference analysis

| Reference | Học hỏi | Không mở rộng scope theo |
|---|---|---|
| Dave the Diver (primary) | Hai vòng gameplay nuôi nhau, nhịp ngày, nâng cấp bằng lợi nhuận | Số lượng minigame và nội dung |
| Subnautica | Tò mò, rủi ro, mở rộng khả năng khám phá | Survival hardcore, open world lớn |
| Core Keeper | Khai thác, progression, phối hợp co-op | Sandbox, xây dựng tự do |
| Stardew Valley | Sự gắn bó, cảm giác phát triển và nhịp thư giãn | Nông trại, romance, quan hệ phức tạp |

Khung động lực tham khảo: Quantic Foundry Gamer Motivation Model. Đây là công cụ tổ chức giả thuyết, không phải khảo sát audience The Novent. Ưu tiên Discovery, Power/progression, Strategy, Fantasy/Story và Community; challenge vừa sức; không ưu tiên Competition. Không đặt tuổi, giới tính, địa lý hoặc tỷ lệ phân khúc khi chưa có dữ liệu.

### Phân khúc đề xuất (không phải phân khúc thống kê)

- Primary — Explorer-Progressor: thích khám phá bí mật, thu thập và nâng cấp để mở khả năng mới; chấp nhận quản lý và combat vừa phải. Đây là người chơi cần được phục vụ ngay cả khi solo.
- Secondary — Management Optimizer: thích chuẩn bị danh mục, tối ưu vật liệu và thu nhập, đầu tư hiệu suất; cần các quyết định có đánh đổi nhưng không kỳ vọng một tycoon/sandbox độc lập.
- Secondary — Co-op Adventurer: thích trải nghiệm cùng 1–3 bạn, cùng tìm thấy thứ mới, phối hợp và chia việc; co-op là động lực bổ sung, không phải nội dung độc quyền hay điều kiện để chơi.
- Non-target: người tìm survival hardcore, combat phản xạ cao, PvP, xây dựng sandbox tự do hoặc mô phỏng kinh doanh chuyên sâu. Không thiết kế thêm hệ thống chỉ để thu hút các nhóm này.

Các phân khúc có thể chồng lấn. 60/40 là định hướng phân bổ hoạt động, không phải tỷ lệ quy mô người chơi hay điểm động lực.

### Nội dung đề xuất thay thế Proposal IV.2 — Target Audience

The Novent hướng đến người chơi PC yêu thích game phiêu lưu khám phá kết hợp thu thập, quản lý và phát triển. Nhóm chính là người thích khám phá thế giới chưa biết và nâng cấp khả năng để tiếp cận vùng mới; nhóm bổ trợ là người thích tối ưu tài nguyên, giao thương và chơi co-op cùng bạn bè. Trải nghiệm có thử thách vừa phải, ưu tiên quyết định có tính toán hơn phản xạ cao. Game hỗ trợ chơi đơn trọn vẹn và co-op online 2–4 người (MVP 2 người). Một phiên chơi hướng tới 30–60 phút, tương đương khoảng 2–3 ngày tùy tiến trình. Dave the Diver là tham chiếu chính cho cấu trúc gameplay; Subnautica, Core Keeper và Stardew Valley là tham chiếu từng trải nghiệm. Không mở rộng sang survival hardcore, PvP, sandbox xây dựng tự do hoặc mô phỏng kinh doanh chuyên sâu.

### Kiểm chứng

Khi có build, tuyển thử nhóm chính và hai nhóm bổ trợ, có cả solo và co-op. Hỏi người chơi lý do muốn đi thêm một chuyến, muốn nâng cấp gì, có mong chờ Trade Hour không và có hiểu tài nguyên mang về dùng để làm gì không. Ghi cả lựa chọn thực tế và phản hồi. Không kết luận tỷ trọng audience hoặc khả năng bán hàng từ mẫu playtest nhỏ.

## 7. R01.04 — USP & Positioning

USP hiện tại (tổng hợp 2, mục 2) là vòng ngày khám phá ngoài không gian + quản lý thương cảng, xen căng thẳng với nhịp chậm trên trạm, thất bại nhẹ. Giữ nền tảng này nhưng cụ thể hóa bằng hành động đặc trưng. Oxy và cấu trúc ngày đêm riêng lẻ không phải bằng chứng về tính độc nhất trên thị trường.

### Đề xuất điểm khác biệt của tổ hợp trải nghiệm

1. Oxy là ngân sách cho cả thời gian khám phá và sinh lực: người chơi đánh đổi giữa tiếp tục chuyến đi và trở về an toàn.
2. Tự tay đưa sự sống trở lại Ember: trục vớt người ngủ đông, khôi phục khoang, gặp thương nhân ngoài hành tinh; sự tiến bộ nhìn thấy trực tiếp trên trạm.
3. Chuyển thành quả của chuyến thành sức mạnh cho chuyến sau qua Trade Hour có gameplay riêng: chuẩn bị danh mục, phục vụ tàu, kiếm Tally và nâng cấp. Chơi solo hoặc phối hợp với bạn bè trong cùng một thế giới.

### Nội dung đề xuất cho GDD — USP

The Novent là game phiêu lưu trục vớt ngoài không gian kết hợp quản lý thương cảng. Người chơi đánh đổi Oxy để khám phá bãi vỡ Cradle, tìm tài nguyên và cứu người sống sót, sau đó mang thành quả về Ember để khôi phục trạm, giao thương với các thương nhân ngoài hành tinh và nâng cấp thiết bị cho những chuyến xa hơn. Toàn bộ hành trình có thể trải nghiệm một mình hoặc cùng tối đa ba người bạn.

### Handoff và trạng thái

- D-R01-03: đề xuất làm rõ Target Audience theo động lực, giữ các reference, phiên chơi và độ khó hiện tại. Người dùng cho phép tiếp tục nghiên cứu; chưa có xác nhận riêng đối với câu chữ thay thế.
- D-R01-04: đề xuất làm rõ USP dựa trên cơ chế có sẵn; chưa xác thực tính độc nhất bằng competitive research đầy đủ.
- Không thay đổi pillar, vision/fantasy đã chốt, thông số, gameplay hoặc scope. Không thêm class, hệ thống khảo sát hay tính năng mới.
- Nguồn tham khảo ngoài (đối chiếu 05/12/2026): https://store.steampowered.com/app/1868140/ ; https://store.steampowered.com/app/264710/Subnautica/ ; https://store.steampowered.com/app/1621690/ ; https://store.steampowered.com/app/413150/Stardew_Valley/ ; https://quanticfoundry.com/gamer-motivation-model/ ; https://quanticfoundry.com/2020/08/17/player-segments/ ; https://quanticfoundry.com/2015/07/20/how-we-developed-the-gamer-motivation-profile-v2/ . Mô tả store chứng minh cách định vị các game tham chiếu, không chứng minh động lực hay quy mô audience của The Novent.

## 8. Tiếp theo — R02 Core Gameplay

Nghiên cứu cấu trúc vòng lặp theo cấp độ (hành động, chuyến, ngày, chương), player journey 120 phút đầu, thời điểm mở Trade Hour, và các quyết định kết nối Expedition với Station/Trade. Giữ baseline 60/40 gần đúng, không chỉnh chỉ số để đạt tỷ lệ tuyệt đối. Ưu tiên cải tiến trong phạm vi hiện có.
