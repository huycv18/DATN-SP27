# Thay đổi và ưu tiên quyết định — bản hiện hành
**22/12/2026 — sau D-C1-19.** Những file trong 03-Master-Config và 04-Original-Handover giữ nguyên lịch sử; không coi toàn bộ nội dung cũ là luật hiện hành. Bảng này chỉ ra các thay đổi có ảnh hưởng trực tiếp đến thiết kế và triển khai; sổ quyết định đầy đủ vẫn là nguồn dữ liệu chi tiết.

| Nội dung | Baseline/đề xuất cũ không tự áp dụng | Quy tắc hiện hành / nguồn |
|---|---|---|
| Vòng ngày | Tối đa 2 Expedition; dự báo tàu/đơn đặt trước từ sáng; đồng hồ station toàn cục | Morning, optional Afternoon, Evening Trade hoặc Night hoặc skip; no preorder/forecast; R02-DAY, D-C1-07 |
| Tỷ trọng | Phương án 50/50, 70/30 | Dual-loop 60/40, không quota; D-R01-01 |
| Core pillars | Thêm pillar Meaningful Choices/Co-op | Giữ 5 pillar đúng thứ tự; D-R01-02 |
| Player survival | Thanh HP/stamina riêng, phạt tải, hồi Oxy vô hạn | Oxy hợp nhất, kg chỉ giới hạn cargo, recovery hữu hạn/consumable/chia; D-EXP-02–07 |
| Khai thác | Tool không phù hợp vẫn khai thác chậm x4 | Hit-based, hard gate tier, specialized tools; D-EXP-11–14 |
| Capture | Harpoon/lưới hoặc lồng riêng theo hệ cũ | Plasma Tether damage+capture, tracking, quality HP; Unified Cargo; D-EXP-15–20 |
| Vũ khí | Giới hạn đạn bằng craft cost từng chuyến, toolbelt upgrade 3→4 | Secondary ammo refill miễn phí đầu chuyến; ammo pickup; 4 slot cố định từ đầu; D-EXP-21,40 |
| Boss | Thanh HP hiển thị, đẩy lùi thay hạ, hồi sinh boss | Mechanic/phase riêng, feedback hình ảnh; no HP UI, reset chưa thắng, không respawn đã thắng; Scrapmaw chỉ một victory path; D-EXP-29–32, D-C1-09/10 |
| Inventory | Khối hoặc giới hạn ô, lồng sinh vật, warehouse cap 999 | Kg duy nhất, fixed display grid, shared unlimited warehouse; D-EXP-18/41A/42, D-ST-01 |
| Map | Map phòng nối cửa theo chunk, beacon random không anchor, GPS về | Natural layered map, anchors + procedural, corridor/recall, Fog of War UI; D-EXP-45–49 |
| Ban đêm | Mọi yếu tố tối nguy hiểm hơn / đêm bắt buộc | Đổi phân bố; optional sau tutorial; D-EXP-54/55, D-C1-07 |
| Co-op | Người về trước dùng Workshop/Station | Đi cả nhóm, về cả nhóm; đã thoát hoặc chết chờ/spectate; D-EXP-56–59 |
| Trang bị | Tất cả upgrade cho cả nhóm hoặc từng cá nhân; giá theo đầu người | Shared suit/Oxy/Thruster/Cargo; cá nhân weapon/tools; giá cố định; D-EXP-63/64, D-ECO-03 |
| NPC / craft | Người cứu tỉnh ngày sau, Workshop queue qua đêm | Tỉnh cùng ngày, Workshop tức thời/bulk; D-ST-03/05 |
| Repair | Hold tốn thời gian, thả giữ tiến độ | Xác nhận trừ atomically + animation ngắn, không decay; D-ST-06 |
| Shop | Không bán vật tư / van rank 3 / restock đời thực | Stock thường theo game-day; van theo story và Tally, có sẵn; không resell/rank gate; D-ST-07, D-ECO-01, D-C1-03 |
| Trade production | Đóng kiện/thùng trước; lồng chế tay; yêu cầu thương nhân cụ thể/preorder | Fabricator auto sản xuất 1 job FIFO theo đơn, menu quota, raw/refined/specimen đúng recipe; D-TRADE-01–14 |
| Trade loss | Hoàn nguyên liệu/danh mục bất kể đã commit | Nguyên liệu đã commit chưa dùng mất 100%; output giữ; D-TRADE-06/11/12/20 |
| Chọn loại hàng | Ưu tiên favorite/độ gọi giá, preset 9 đơn/đơn đặt trước | Random đều loại eligible, demand dao động, không dự báo; D-TRADE-13/14. Nhóm họ rồi variant là đề xuất chi tiết I-C1-04 |
| Trade floorplan | Ba dock thẳng hàng, xưởng/quầy cũ | Chữ U, Fabricator và khu bảo trì đối diện dock, lối giữa; D-TRADE-22 |
| Co-op demand | 55 vs 25 trong sim GDD cũ | Tham chiếu 34/25, tỷ lệ 1,36; máy chung speed không scale; D-TRADE-23 và ReferenceValues |
| RP | Hạng cảng không giảm; bắt rank 3 để qua chapter | Current Rank lên/xuống theo RP, Highest bảo toàn unlock; rank ảnh hưởng demand, không gate truyện; D-TRADE-31/32, D-ECO-01/02 |
| Crew | Đưa crew đủ hệ thống vào MVP | Post-MVP (không xóa thiết kế recruitment/AI/salary/debt); D-TRADE-35 |
| Cinder và boss | Linh/boss trong cùng lần 2; trình tự cũ có thể khác | Ba khu trong cùng map, Ingrid→Linh→tutorial Trade→Scrapmaw, chỉ mở theo milestone, không đếm lượt ghé; D-C1-01–05 |
| Hệ sinh thái | Mỗi loại resource một zone độc quyền | Theo độ xa, phân bố mix theo vùng; D-C1-06 |
| Hàng sinh học | Gộp dead biomass; chung cấp live/dead (D-C1-13 A trước đó) | Dead theo loài, 4 tier dead + live 1/2/3 sao và cùng asset đổi viền/theme; **D-C1-13 cuối B**, D-C1-11/12/14 |
| Equipment MVP | Đưa mọi concept súng/capture vào MVP | 6 thiết bị như D-C1-15/16, Containment Gun post-MVP |
| Upgrade C1 | Nhiều cấp nhỏ | D-C1-17 A một mốc đáng kể mỗi track; không giới hạn chương khác |
| Kiến trúc Ember | Hành lang trục ngang; Agent đổi khuyến nghị A khi xét silhouette | **D-C1-18 cuối B**, cụm module trung tâm, giữ một tầng, phòng cố định, Port U |
| Kinh tế C1 | Mua van sau rank 3; min 7–8 ngày; mua đủ gear | D-C1-19 B có đánh đổi; không rank/day/trade quota/gear gate boss. Cần story + van + boss item + vật liệu |
| Giá van | 1.850 Tally GDD tham chiếu | 2.000 Tally đề xuất test, **chưa chốt** production; overlay không ghi đè dữ liệu live |
| Config | Designer phải thao tác toàn bộ keys kỹ thuật | Full internal schema, Focus Editor chỉ số quan trọng, đơn vị, chỉnh trực quan; Advanced cho kỹ thuật; GD-CONFIG-02 |

## Những mục không được tự đoán hoặc nâng trạng thái
- D-EXP-05 cần đối chiếu nguyên văn mâu thuẫn cảnh báo Oxy. D-EXP-50 và D-EXP-55 là tổng hợp phiên trước cần đối chiếu nguyên văn, giữ trạng thái từ Master. Chỉ xác minh nếu ảnh hưởng bước đang thực hiện; không hỏi lại hàng loạt.
- R01.03 Target Audience, R01.04 USP là đề xuất, chưa duyệt câu chữ thay thế.
- Các giá trị REFERENCE/PROTOTYPE/illustration, formula, greybox không phải production. D-EXP-66/68, D-ECO-04 là mục tiêu trải nghiệm/playtest, không trigger runtime.
- C1-01–07 đã hoàn thành lựa chọn định hướng nhưng chưa hoàn thành production rows, balance số, asset list hoặc acceptance on build. Toàn bộ Chapter 2–5 còn xây chi tiết.
