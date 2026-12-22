# THE NOVENT — CURRENT GAME DESIGN
**Checkpoint:** 22/12/2026, sau D-C1-19  
**Trạng thái:** Đã chốt hướng thiết kế Chapter 1; giá trị production, asset và playtest vẫn mở.  
**Mục đích:** Bản đọc hợp nhất từ đầu dự án đến hiện tại, không phải GDD/TDD source đã được sửa hay game đã build.

> Quy tắc ưu tiên: lựa chọn mới nhất của GD → DecisionRegister-Current → Chapter 1 detailed design → Master Config → tài liệu nghiên cứu → GDD/TDD tổng hợp gốc. Đối chiếu ID và trạng thái; không phục hồi luật cũ chỉ vì hằng số vẫn nằm trong GDD. Sổ quyết định quản lý riêng các đề xuất triển khai và những mục còn thiếu nguyên văn.

## 1. Product vision, scope & pillars

The Novent là game thám hiểm và quản lý trạm ngoài không gian góc nhìn isometric trên mặt phẳng, lấy cảm hứng vòng lặp khám phá–kinh doanh của Dave the Diver nhưng phát triển cơ chế, thế giới, hình ảnh và nội dung riêng. Người chơi tỉnh dậy trên Station Ember hư hỏng, thu thập tài nguyên trong bãi vỡ tàu mẹ Cradle, cứu người, hồi sinh trạm và dùng thương mại để đủ khả năng thám hiểm xa hơn. Mục tiêu dài hạn là rời neo, tìm sự thật về hành trình và tiếp tục tìm hành tinh có sự sống.

- Dual-loop định hướng 60% Expedition, 40% Station (Trade Hour + crafting/quản lý/nâng cấp/nghỉ); không quota cứng theo phút.
- Năm Core Pillars giữ nguyên thứ tự: Exploration & Discovery; Risk & Reward; Management & Optimization; Progression & Growth; Variety & Delight. Co-op là cách chơi xuyên suốt, không thêm pillar mới.
- Mục tiêu GDD tham chiếu: Unity/PC, Premium, 5 Chapter, Solo và online Co-op 2–4; MVP Chapter 1 với Solo/2P. Kế hoạch nhân sự và thời hạn sáu tháng ghi trong tài liệu gốc, không phải cam kết tiến độ hiện tại. Target Audience/USP diễn giải lại là đề xuất nghiên cứu, chưa xác nhận câu chữ thay thế.
- Solo toàn game 12–15 giờ; Ch.1 1,5–2 giờ. Ch.1 Expedition 4–6 phút, Ch.5 10–12 phút. Không dùng thời lượng mục tiêu để khóa phiên chơi.
- **Chỉ thị GD mới nhất:** giới hạn MVP chủ yếu từ Art. Đầy đủ kiến trúc và config từ đầu, ưu tiên tái sử dụng asset. Không tự lược bỏ hành vi/hệ thống chỉ để giảm công Dev; tuy nhiên giữ scope rõ cho những content/post-MVP đã chốt (Crew, Biosphere, Containment Gun...). Không cần show mọi tham số kỹ thuật cho GD.

## 2. Vòng gameplay & ngày

Morning chuẩn bị/Expedition; Afternoon có thể đi tiếp hoặc bỏ qua; Evening chọn Trade Hour hoặc Night Expedition hoặc bỏ qua; cả nhóm ready mới sang ngày. Trước khi mở Night theo Chapter 1, chỉ còn các lựa chọn tối hợp lệ. Station không có đồng hồ thế giới liên tục phải chạy. Khi kết thúc Expedition, dù thành công hay thất bại, pha chuyến đã tiêu tốn. Tối đa ba chuyến nếu dùng Night; không bắt buộc thực hiện cả ba.

- Expedition do người chơi định mục tiêu: Scrap Collection, Mining, Driftlife Capture, Driftlife Hunting. Có thể phối hợp nhiều mục tiêu nhưng không buộc đủ bốn.
- Designer-driven: phát hiện map nhánh, cứu NPC, tìm manh mối theo tiến trình.
- Tài nguyên mang về dùng cho sửa trạm, trang bị, nguyên liệu Trade. Tally dùng mua linh kiện và đầu tư hiệu quả các chuyến sau.
- Không dự báo tàu/đơn đặt trước từ đầu ngày. Chọn menu ngay trước Trade.

## 3. Expedition

### Movement & survival (D-EXP-01–08, 23–28)
- Assisted inertia: phản hồi nhanh, quán tính nhẹ; tự giảm tốc khi nhả điều khiển, chủ động phanh; hướng bắn độc lập hướng bay. Dash có i-frame ngắn. Hit reaction tùy đòn, không Attack Ticket giới hạn số kẻ đánh.
- Isometric 2D plane, không cơ chế bay theo trục độ cao. Oxy hợp nhất thời gian sống và sức khỏe; damage trừ Oxy, không thêm HP/stamina/heat của player. Hồi từ consumable, cache hữu hạn hoặc chia Oxy; không regen khi đứng yên.
- Cảnh báo Oxy theo ngưỡng: checkpoint D-EXP-05 ghi Basic Warning, chưa có nguyên văn để loại bỏ hoàn toàn mâu thuẫn nguồn. Không hiển thị dự báo tuyến/oxy cần về. Solo Oxy=0 thất bại; Co-op vào suffocation window để đồng đội cứu.
- Extraction chỉ ở Recovery Corridor/lối thoát cố định hợp lệ hoặc Recall Beacon. Không teleport tự do. Thành công giữ loot, thất bại chọn giữ một đơn vị vật phẩm, mất phần loot thường còn lại; không mất gear đã sở hữu, tiến trình, kho/Tally. Vật nhiệm vụ có đường phục hồi.
- Túi đầy không làm chậm, không thêm hao Oxy. Kg giới hạn duy nhất.

### Khai thác và chiến đấu (D-EXP-09–19, 21–22)
- Loose Scrap nhặt thủ công; hold để mở Salvage Container. Mining tích damage theo hit vào độ bền node; khi vỡ sinh loot. Bậc tool thấp hơn hard gate không gây Mining Damage. Tool chuyên dụng Drill cho khoáng, Thermal Cutter cho băng, Salvage Cutter cho attached salvage. Đồng đội cùng đánh hợp lệ, damage cộng dồn, không nhân loot mỗi người.
- Plasma Tether mặc định bắn năng lượng, đồng thời gây damage và mở cơ hội capture. HP về 0 trước → mẫu chết. Loài/cấp tool, resistance, HP còn lại và tracking quyết định bắt được; thất bại cần bắn lại, có nguy cơ giết. Tracking cần giữ ngắm/di chuyển, grace period nếu lệch; không minigame tách rời.
- Stasis Gun chỉ gây choáng, không damage; tái áp dụng được, miễn nhiễm tùy loài chưa cân bằng. Secondary weapon nạp đầy miễn phí đầu chuyến, có ammo pickup, đổi vũ khí không refill.
- HP Driftlife đã mất giữ trong chuyến. Disengage, detection hướng/phạm vi, schooling/quần thể theo loài. Hành vi AI modular; boss riêng. Cá thể cùng species khác kg không scale model.
- Boss có mechanic riêng, phase/bộ phận/weakpoint/môi trường; không thanh HP boss trên UI. Bỏ trận trước khi thắng reset, đã thắng không respawn. Loot vật lý phải nhặt; quest loot mất thì xuất hiện lại, không respawn boss.

### Inventory/equipment (D-EXP-38–44, 63–64)
- Inventory UI grid (đề xuất 6×4 hiển thị, cuộn/trang nếu cần); không giới hạn số ô. Không pack Tetris. Weight-based cargo dùng chung tài nguyên và mẫu sinh vật live/dead, không tách lồng thường. Mẫu sống giữ species, sao, kg từng cá thể. Thả đồ tồn tại hết chuyến nhóm.
- Toolbelt 4 ô cố định: 1 Tether, 3 weapon/tool tự chọn; sở hữu gear nhặt được dùng ngay, có thể mang về sở hữu lâu dài; đề xuất grant mới khi extraction thành công, vẫn cần xác nhận edge cases. Unlock/công thức chung; weapon/tool cá nhân, suit/Oxy/Thruster/Cargo upgrade chung. Upgrade theo track tuyến tính, không tự phân bổ stat/nhánh.
- Host xử lý nguyên tử mua/craft/upgrade từ kho và ví chung. Không bắt biểu quyết cho mọi chi phí.

### Map và khám phá (D-EXP-45–55, 61, 67)
- Layered debris belt; Story mở zone, gear là khả năng khai thác/sống sót chứ không hard gate mọi khu đã mở. Map tổng modular procedural, Landmark/bộ khung cố định, thay địa hình/nội dung động mỗi chuyến; map nhánh handcrafted gắn cốt truyện.
- Không gian thoáng xen xác tàu/thiên thạch/lối vòng/khu bí mật. Recovery Corridor thay mặt biển. Minimap + World Map, Fog of War chỉ UI, nhóm chia sẻ discovery. Reset phần động theo chuyến và giữ landmark đã biết; hiện corridor/zone/teammate; POI/Beacon sau phát hiện; không đánh dấu mọi resource/sinh vật, không GPS route.
- Spawn random có kiểm soát theo zone/marker/coverage, D-EXP-50 còn cần đối chiếu nguyên văn; co-op scale riêng từng nhóm tài nguyên/sinh vật/nội dung, Combat HP/Resistance/Boss có hệ số chọn lọc, không xN mọi thứ.
- Hazard vừa cản vừa tạo cơ hội; có thể nằm đường chính nhưng có bypass hợp lệ. Ban đêm đổi phân bố, không blanket tăng độ khó. Nội dung đêm không bắt buộc cho truyện (D-EXP-55 còn cần đối chiếu nguyên văn).
- Oxy và Cargo là giới hạn tùy mục tiêu hoạt động, không cho một giới hạn thống trị mọi chuyến.

### Co-op (D-EXP-56–65)
- Đi cả nhóm, về cả nhóm; tất cả player online Ready mới khởi hành. Có thể thoát ở lối khác nhau, chờ đến toàn nhóm kết thúc. Người đã thoát giữ loot, ngừng hao Oxy, không quay lại và không tương tác Station khi vẫn có bạn trong chuyến. Khi không cứu được và chết → spectator theo camera đồng đội còn sống, không chơi tiếp. 
- Chia Oxy liên tục; chỉ có transfer thực mới pause suffocation countdown. Kéo vật truyện bằng tether ngoài Cargo, Solo làm được, Co-op nhanh hơn. Kho chung nhận loot khi nhóm kết thúc, đồng bộ host.
- Mục tiêu failure rate: cẩn thận dưới 5%, tham/mạo hiểm 15–40%; không ép quota thua, cân bằng bằng playtest.

## 4. Station & Workshop (D-ST-01–09, D-C1-18)
- Station Ember một tầng, cụm module trung tâm được GD chọn cuối B. Layout cố định, phòng xuất hiện từ đầu và có thể đi qua; hỏng thì chức năng khóa, sửa thì hoạt động, no decay. Không free-build, không đụng độ giữa teammate. Xem thông tin từ xa, hành động chính ở phòng tương ứng.
- Tám chức năng Ch.1: ngủ đông/hồi sức; Airlock; kho; neo; Workshop; Comms/Shop; Trade Port; Engine. Port 3 dock chữ U thuộc khu giao thương riêng. Phòng và vỏ trạm chưa có art concept cuối.
- Kho không giới hạn, shared, deposit tự động khi nhóm kết thúc; stack tài nguyên, mẫu sống lưu metadata theo loài/sao/kg. Không expire specimen; Biosphere post-MVP.
- Workshop refine/craft/upgrade tức thời, bulk, Craft Missing preview và confirm. Recipe cơ bản raw, nâng cao refined + nguyên liệu khác. Không ép mọi hàng bán đi qua Workshop. Fabricator ở cảng tách biệt. Không dùng queue qua đêm từ GDD cũ.
- NPC tỉnh cùng ngày cứu được. Sửa module theo story prerequisites và vật liệu/NPC; optional module linh hoạt. Confirm trừ nguyên liệu một lần, anim ngắn; không decay. Ngủ khi cả nhóm ready.
- Shop giá cố định, stock theo game-day, linh kiện bắt buộc luôn có khi mở theo story; bán vật tư thường có giới hạn, không rare/boss hay resell. Không nạp lại theo giờ đời thực/rejoin. Trade có thể mở cùng ngày nếu đúng pha.
- Art kit dùng chung giữa Seed Station; phần vỏ, cách ghép và màu/trạng thái hỏng khác nhau.

## 5. Trade Hour (D-TRADE-01–36)
- 7 hoạt động MVP: Delivery, Waste Disposal, Cooling, Dock Reset, Recharging, Hull Repair, Diagnostics. Mở dần theo tình huống/cột mốc. Manual-only MVP; crew AI/recruitment, slot, per-shift salary, debt giữ nguyên thiết kế nhưng post-MVP.
- Trước phiên, chọn sản phẩm và quota đơn vị; nạp/commit nguyên liệu tương ứng. Fabricator tự làm từng sản phẩm theo đơn hợp lệ, 1 job tại một thời điểm, FIFO theo yêu cầu. Thời lượng mỗi sản phẩm riêng. Đơn chính một sản phẩm mỗi tàu; hàng đúng loại & phẩm cấp giao bất kỳ tàu đang yêu cầu, không ép FIFO giao.
- Hard quota. Nhu cầu tiềm năng biến thiên quanh trung bình, không dự báo trước; chọn đều loại còn khả dụng, không preference/độ gọi/định giá động. Agent đề xuất nhóm sản phẩm trước rồi variant đủ quota để loại có nhiều tier không hưởng bias; cần chính xác hóa khi viết simulator.
- Hết nhu cầu thì hủy job chưa bắt đầu, hoàn thành job đang làm và giữ output. Cuối giờ hard close: tàu rời, không nhận đơn/giao mới, thành phẩm giữ, 100% nguyên liệu commit chưa dùng mất. Không lấy lại nguyên liệu dư như luật cũ.
- 3 dock chữ U đối diện Fabricator/khu bảo trì, lối giữa; co-op chung một máy không tăng tốc. Lợi thế nhóm đến từ phối hợp và demand scale.
- Patience khi đặt đơn; dịch vụ trước/sau giao lần lượt, pre-service dùng thời gian đơn chính, post-service đồng hồ riêng. Có thể chủ động từ chối không phạt tiền/RP; các trường hợp accepted fail cần hoàn tất thiết kế. UI contextual nhỏ, thời gian tiếp tục chạy.
- Heat/waste, reset, recharge, repair, diagnostic: cấu hình riêng duration, yield, pressure, threshold, reward, penalty và accessibility. Mô tả hệ thống đầy đủ ở master CFG-07/Research R05; thông số số học chưa lock.
- RP/current rank lên/xuống theo hiệu suất, highest rank bảo toàn quyền đã mở. Current rank ảnh hưởng demand, dùng floor khi test; không rank gate truyện. Giá mỗi product/quality cố định, không scale số người. Tạo áp lực xen kẽ khoảng nghỉ, tối ưu thưởng kỹ năng.
- Chapter 1: tutorial đơn đầu thiết kế sẵn, sau đó phiên thường. Thành công tutorial mở boss, night và van theo điều kiện. Mở menu dần theo khám phá nguyên liệu/chức năng.

## 6. Economy and progression
- Tally ví chung, nguồn từ Trade (giá hàng và thưởng hợp lệ). Bắt đầu 0; không tiền từ quest/hòm/shop resell. Không phí duy trì hoặc cứu hộ MVP; không mất Tally do thất bại Expedition. Dư Tally giữ qua chapter. 
- Sửa trạm và upgrade tiêu vật liệu; upgrade và linh kiện Shop có giá riêng. Quyết định giữa dùng nguyên liệu để sửa/chế hay bán để có Tally, và giữa mua trang bị hay tích lũy van.
- Bắt buộc cho Chapter 1: Story dependency + van mua bằng Tally + boss loot + vật liệu Engine stage 1. Không min-days, min-Trades, Port Rank, upgrade gate. Không thay đổi ngầm yêu cầu narrative thật sự.
- Co-op nhanh hơn có kiểm soát, không scale giá theo nhóm; kiểm xét shared gear vs personal gear cost.
- Target solo 90–120 phút Ch.1, toàn game 12–15h. Mỗi chương sau có vùng, nội dung, engine milestone riêng; GDD nguồn giữ tham chiếu, chưa nghiên cứu chi tiết balance Chapter 2–5. Giá không thay đổi runtime theo người chơi, sim chỉ hỗ trợ GD điều chỉnh draft.
- C1-07 giá thử nghiệm: 2.000 Tally van (gốc 1.850), 930 Oxy/Cargo, 650 Thruster, 300–600 tool; xem overlay. Không tự áp dụng vào production hoặc Google Sheets.

## 7. Chapter 1 — 7/7 phần định hướng đã xong
D-C1-01 đến 19 xem toàn bộ rule trong DecisionRegister-Current và Ch.1 Detailed Design. Chapter 1 là MVP, không phải chương đã build/playtest. Tiếp theo dựng Content & Balance Dataset thực tế, xác minh mọi ID/cost/asset/prerequisite, nhập draft vào Google Sheets, cập nhật Focus Editor, chạy sim & playtest; sau đó mới chuyển Chapter 2.

## 8. Config architecture
Master CFG-01–08 cung cấp 129 bảng, 1347 trường, 175 giá trị tham chiếu, 42 quy tắc validation, 33 nhóm TBD gốc. Bản này giữ nguyên master và bổ sung overlay/decision/TBD hiện hành. Google Sheets authoring, Editor draft → validate → simulate → review diff → writeback revision-check → publish immutable JSON → Unity importer/host. Không dùng Sheets làm runtime DB.
- 8 nhóm CFG: Foundation & Architecture; Player/Expedition; Map/World; Driftlife/Combat/Equipment; Item/Recipe/Upgrade; Station/Shop; Trade Hour; Economy/Progression/Validation.
- Full data model để mở rộng 5 chapter. GD-facing Focus Editor default show tên dễ hiểu, unit, điều chỉnh giá, HP, số lượng, tốc độ, tỷ lệ; kỹ thuật/metadata/ID ẩn ở Advanced.
- Version/revision, save migration, reference integrity, host config hash, dependencies, scope overrides, validation specs cần Dev implement. Không được coi field registry là production rows. Sim có analytical/event/campaign design; web demo 6 mô phỏng xấp xỉ, chưa phải trình mô phỏng game đầy đủ.
