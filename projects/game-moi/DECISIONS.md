# Quyết định của game mới (slug tạm game-moi)

Mỗi mục: `## <yyyy-mm-dd> - <chủ đề>`, người quyết (Lead nguyên văn hoặc GDM), lý do, hệ quả. Ghi ngay khi quyết. Quyết định chung của phòng ở `production/DECISIONS.md`.

## 2026-11-19 - Định nghĩa lại game từ đầu

Lead: "Hãy coi như chúng ta chưa có gì hết và cần xác định lại từ đầu về game này." Hỏi lại thì Lead chọn "Bỏ cả ý tưởng" (bỏ cả không gian, jetpack, nhặt rác, bắt sinh vật, quán cho khách ngoài hành tinh).
Ràng buộc nền Lead giữ: ghi nguyên văn ở `concept.md` bước 0.
Cách làm, Lead: "đi từng bước, tôi sẽ đưa ý tưởng rồi chúng ta cùng phát triển ý tưởng đó và chốt từng thứ."
Hệ quả:
- `projects/space-salvage/` và Sheet GDD Space Salvage giữ để tra, không xóa, không dùng làm gốc. Đợt 1 và đợt 2 của Space Salvage dừng hẳn, GD-001 tới GD-016 chuyển `blocked`.
- Khuôn GDD Sheet (`docs/process/templates/gdd-sheet-khuon-indie.md`) và cách chia 10 vai theo hệ thống vẫn dùng.
- Art đổi từ pixel art sang 2D vector (có thể 2.5D). Không còn ràng buộc offline.

## 2026-11-19 - Bối cảnh phải khai thác vũ trụ rộng lớn, tên tiếng Anh

Lead đọc bản GAME STORY đầu (hướng B, xác tàu mẹ): "Viết hướng khác để khai thác được vũ trụ rộng lớn. Tên để tiếng Anh".
Hệ quả: bỏ hướng B làm khung chính (khám phá bên trong một con tàu). Bản story 2 lấy không gian mở làm nơi phiêu lưu. Mọi tên riêng (nơi, phe, nhân vật, game) viết tiếng Anh. Bản 1 giữ ở `story/game-story.md` để so.

## 2026-11-19 - Bàn giao GDM

Phiên GDM cũ bàn giao cho phiên "GDM" mới theo lời Lead. Không còn việc chạy ngầm. Mọi lời Lead đã nằm trong file (concept.md bước 0 và 1, các mục ở trên).
Đang treo:
- Lead chưa trả lời có lấy `story/game-story-v2.md` làm gốc không. 5 câu mở nằm ở mục 4 của file đó.
- Bản 1 (`story/game-story.md`) đã bị Lead bác về hướng, nhưng câu 6 GDM cũ nêu (trạm ở đâu) bản 2 đã trả lời: người chơi sống và bán đồ ở Tether Station.
- Bản 1 và bản 2 do subagent gd-story của phiên cũ viết. Subagent đó không chuyển sang phiên mới, việc tiếp theo giao cho phiên gd-story mới.
- Rủi ro chưa bàn: vũ trụ mở cần nhiều nền, nhóm chỉ có 1 artist vector. Để bàn ở bước 6.
- `concept.md` bảng bước: bước 1 vẫn ghi "Chờ Lead chọn hướng A, B, C". Thực tế hướng B đã bị bác, hướng hiện tại là không gian mở theo lớp (bản 2), cần sửa bảng khi Lead chốt.
- Space Salvage: GD-001 tới GD-016 đã chuyển `blocked`, đợt 2 (`projects/space-salvage/briefs/dot2-chuyen-noi-dung.md`) chưa giao. 25 tab mới trên Sheet cũ vẫn để trống, 17 tab `v0.1` đã ẩn.

## 2026-11-19 - Game có Multiplayer

Lead: "Game chốt sẽ đưa yếu tối Multi player vào game". Thay ràng buộc cũ "1 người chơi (để mở việc thêm MultiPlayer)".
Chưa chốt: dạng chơi (co-op hay PvP, online hay cùng máy), số người, Multiplayer có trong MVP hay sau MVP.
Hệ quả (GDM, chưa phải luật):
- Kiến trúc mạng phải chọn từ đầu, 4 dev cần quyết netcode Unity (Netcode for GameObjects, Mirror hoặc Fish-Net) trước khi viết gameplay. Thêm sau rất đắt.
- Story bản 2 đang viết cho một nhân vật nợ nần. Câu hỏi mở 2 (nhân vật chính có tên hay trống) và mục tiêu cuối phải tính tới nhiều người chơi cùng lúc.
- Core loop: oxy, túi đồ, tiền và nâng cấp là của từng người hay của cả nhóm, quyết ở bước 4.
- Phạm vi: Multiplayer làm tăng việc test và QA, tính vào bước 6.

## 2026-11-20 - Multiplayer là co-op 2 đến 4 người

GDM hỏi "Multiplayer là co-op online 2 đến 4 người?", Lead: "Co-op 2-4 người".
Chưa chốt: Multiplayer có trong MVP hay sau MVP, tài nguyên và tiến trình chia theo người hay theo nhóm (bước 4).
Hệ quả (GDM, chưa phải luật):
- Không có PvP. Không có chơi cùng máy trừ khi Lead nói thêm.
- Story: người chơi là một nhóm thợ chung một trạm, mục tiêu và nợ có thể của cả nhóm. Phải chơi được một mình (1 người là ca nhỏ nhất của co-op).
- Cân bằng: oxy, độ khó vùng, số tài nguyên phải co theo số người (1 đến 4), quyết ở bước 4 và 6.

## 2026-11-20 - Chơi đơn hoặc co-op, Lead đưa ý tưởng cốt truyện mới

Lead: "có thể chơi đơn hoặc chơi co op." và đưa bối cảnh mới (nguyên văn đủ ở `story/lead-y-tuong-2026-11-20.md`): Trái Đất cạn kiệt, liên minh các quốc gia lập đoàn di cư lớn nhất vào không gian, tàu mẹ gặp tai nạn bí ẩn trên đường tới hành tinh có tín hiệu sự sống, nhân vật chính và đồng đội tỉnh dậy từ khoang ngủ đông trên một trạm con hỏng, ra ngoài khai thác tài nguyên và sinh vật, nâng cấp trạm và trang bị, gặp trạm con khác, người ngoài hành tinh, lần manh mối vụ tai nạn, mục tiêu cuối là tới hành tinh đó dựng lại đế chế loài người. Lead: "Hãy đưa thông tin này cho gd story làm."
Đã chốt: chơi đơn và co-op 2 đến 4 người đều là cách chơi chính, không phải chế độ phụ.
Hệ quả:
- Ý tưởng của Lead thay story bản 2 làm gốc. Halcyon, Tether Station, nợ oxy, Exodus Fleet của bản 2 chỉ để tra, không mang sang trừ khi Lead nói.
- "Dùng tài nguyên như nào" Lead để mở. gd-story đề xuất lý do trong truyện, cơ chế quyết ở bước 4.
- Nửa quản lý (thể loại "khá giống Dave the Diver") chưa có trong ý tưởng mới. Ứng viên tự nhiên: vận hành và nâng cấp trạm con, giao thương với trạm khác. Trình Lead ở bước 4.

## 2026-11-20 - Trạm con 4 buồng ngủ đông, số người chơi là số người sống sót

Lead: "mỗi trạm có 4 buồng ngủ đông, nếu trong chế độ chơi đơn thì khi tỉnh dậy người chơi phát hiện là chỉ còn 1 mình sống sót còn nếu như chơi 2 hay 3 hay 4 thì cũng có thể giải thích được. Kiểu như buồng ngủ đông của người kia gặp lỗi về Oxy dẫn tới tử vong".
Đã chốt: mỗi trạm con có 4 buồng. Chơi N người thì N người tỉnh dậy, 4 - N buồng còn lại hỏng và người trong đó chết. Lỗi oxy là ví dụ của Lead, chưa chốt là nguyên nhân duy nhất.
Hệ quả (GDM, chưa phải luật):
- Trần co-op 4 người có lý do trong truyện, khớp DECISIONS co-op 2 đến 4.
- Buồng hỏng có thể nối vào bí ẩn tai nạn (lỗi ngẫu nhiên hay có người gây ra). gd-story đề xuất.
- Người chơi vào giữa chừng hay rời phiên co-op thì truyện giải thích thế nào: chưa có, hỏi ở bước 4.

## 2026-11-20 - Lead trả lời câu hỏi mở story bản 3 (câu 2, 3, 4)

Nguyên văn đủ ở cuối `story/lead-y-tuong-2026-11-20.md`.
Đã chốt:
- The Veyl trung lập. Loài người đã biết và tiếp xúc người ngoài hành tinh từ sớm. Đoàn di cư đi tìm hành tinh mới để định cư, không đi tìm tín hiệu sự sống. Từ khóa 3 cũ ("tín hiệu sự sống") đổi theo.
- Vụ tai nạn là âm mưu từ bên ngoài nhằm tiêu diệt loài người, nguyên nhân sâu xa là lòng tham của nhân loại, khai thác và phá hủy môi trường. Lead mở cửa cho bước ngoặt hay hơn.
- Buồng hỏng do hậu vụ nổ tàu mẹ làm trạm hư nặng, buồng nào lỗi là do không may. Phần lớn trạm con khác không kịp thoát và bị hỏng.
- Lúc tỉnh dậy trạm đang trôi vì hỏng, phải sửa mới đi được.
Lead nghiêng về, chưa chốt:
- Cấu trúc map theo kiểu Dave the Diver: trạm là điểm neo cố định, người chơi khám phá dần một map tổng và vài map nhánh, không chọn chặng trên bản đồ. Lead nêu vấn đề của đi theo chặng (chọn chặng, quay lại chặng cũ).
- Nửa quản lý: vớt người còn sống để mở tính năng (người nghiên cứu trang bị mới...). Lead cho đề xuất hướng khác tốt hơn.
Chưa trả lời: câu 1 (vào hoặc rời phiên co-op), câu 5 (giọng truyện).
Hệ quả (GDM, chưa phải luật):
- "Sửa mới đi được" và "điểm neo cố định" cần một cách khớp nhau, ví dụ sửa động cơ là cột mốc dời điểm neo sang vùng mới của cùng một map tổng, vùng cũ vẫn quay lại được. Trình Lead cùng bản 3 sửa.
- Map tổng + map nhánh chạm gd-world, giao sau khi Lead chốt.

## 2026-11-20 - Chốt câu 1 và 2 story bản 3 (co-op vào rời, giọng truyện)

Lead: "2 câu này bạn đề xuất tôi ko nhắc tới sửa là Oke rồi", kèm dán lại hai dòng câu 1 và 2 của bảng câu hỏi mở.
Đã chốt:
- Vào hoặc rời phiên co-op: người vào sau là người sống sót vớt về. Người rời thì nhân vật ở lại trạm. Luật cụ thể (số buồng hỏng chốt lúc tạo thế giới) quyết ở bước 4.
- Giọng truyện: nền nghiêm (sinh tồn, mất mát), hài nhẹ đến từ tính cách những người vớt được.
Còn mở: câu 3 (bước ngoặt, phòng đề xuất T1 khung + chi tiết Driftlife của T2), câu 4 (P1 hay P2, Solace là điểm kết hay vùng chơi), câu 5 (kết game, phòng đề xuất vẫn tới Solace nhưng dựng khác đi). Ba phản biện của gd-story (phạm vi MVP, chủ đề ngược core loop, lỗ hổng The Veyl) đã trình Lead, chờ Lead trả lời câu 3 và 5.

## 2026-11-20 - Lead xử lý 8 vấn đề mở theo Dave the Diver

Nguồn: `story/van-de-mo-theo-dave.md`. Lead trả lời:
- Vấn đề 1: "Bỏ bản án, The Veyl là gọi chung những người ngoài hành tinh và trong đó có một nhóm phản diện, chúng còn tham lam hơn loài người,... rồi âm mưu và gây ra tai nạn."
- Vấn đề 6: "Suy nghĩ 1 hướng khác" (không dùng nhà ăn trạm).
- Vấn đề 7: "có đồng tiền riêng, tiền có từ hoạt động gì đó có thể là giao thương".
- Vấn đề 8: "Bỏ qua phạm vi của Art đã".
- "những cái khác có thể là oke rồi".
Đã chốt:
- Bỏ T1 Bản án. The Veyl là tên gọi chung các loài ngoài hành tinh. Trong đó có một nhóm phản diện tham lam hơn loài người, âm mưu và gây ra The Sundering. Thay mục "The Veyl trung lập" cũ: phần lớn The Veyl vẫn trung lập, nhóm phản diện là một phe riêng.
- Game có đồng tiền riêng, nguồn chính là giao thương. Có thêm tiền thứ hai hay không: chưa chốt.
- Giai đoạn định nghĩa này không giới hạn theo sức art. Phạm vi art tính lại ở bước 6.
- Vấn đề 2: neo cố định (P1), map tổng 3 dải theo khoảng cách tới trạm, sinh lại mỗi chuyến, map nhánh riêng, Solace là điểm kết.
- Vấn đề 3: điểm thoát kéo về trạm rải trong map, cổng đi thẳng tới map nhánh đã mở (cơ chế cụ thể ở bước 4).
- Vấn đề 4: không phạt khai thác, Driftlife sinh lại mỗi chuyến, chủ đề nói qua nhân vật và cú lật Driftlife, có nuôi Driftlife, kết vẫn tới Solace nhưng dựng khác đi.
- Vấn đề 5: mỗi người vớt về mở một tính năng qua quest nhỏ hoặc mốc chương.
Vấn đề 6 chốt ở mục sau: ca cảng giao thương.

## 2026-11-20 - Nửa chơi tay thứ hai là ca cảng giao thương

GDM trình 3 hướng (A ca cảng giao thương, B ca giữ trạm, C ca phòng thí nghiệm) ở cuối `story/van-de-mo-theo-dave.md`, Lead: "A, ca cảng giao thương".
Đã chốt: sau chuyến ra ngoài là ca cảng giao thương tại Ember. Tàu thương nhân The Veyl và trạm người cập bến, đưa danh sách hàng, người chơi lấy hàng trong kho, chế thêm, đóng kiện, bốc lên tàu trước khi tàu rời. Đây là nguồn đồng tiền riêng của game (khớp vấn đề 7).
Đề xuất GDM chưa chốt: chen biến cố của hướng B (rò khí, chập điện) vào giữa ca. Phe phản diện có thể cải trang làm thương nhân.
Hệ quả: cơ chế ca, nhịp tàu, giá và tiền quyết ở bước 4 và 6. Vai giữ hệ thống này là gd-quan (đổi trọng tâm từ quán sang cảng), xem lại khi chia vai ở bước 5.

## 2026-11-20 - Phe phản diện: chủng tộc ghét loài người, dụ bằng thông tin giả

Lead trả lời câu 1 story bản 3: "Trong the Veyl như tôi nói là tên gọi chung như là ngoài ngoài hình tinh và trong đó có nhiều chủng tộc. Tôi thiên về việc chủng tộc này không ưa loài người vì con ngoài tham lam và phá hoại môi trường. Hệ mặt trời sụp đổ và phải rời bỏ trái đất là một ví dụ. Vì thế mà họ muốn tiêu diệt loài người bằng cách phát ra thông tin giả để dụ loài người rồi phục kích. Những the Veyl trung lập không biết về chuyện dó. Dấu vết sẽ lộ dần dần khi tiến sâu trong tiến trình khám phá."
Đã chốt:
- The Veyl là tên chung, gồm nhiều chủng tộc. Phản diện là một chủng tộc trong đó.
- Động cơ: chủng tộc này ghét loài người vì loài người tham lam và phá hoại môi trường. Hệ Mặt Trời sụp đổ, loài người phải rời Trái Đất là ví dụ.
- Cách làm: phát thông tin giả để dụ đoàn di cư rồi phục kích.
- The Veyl trung lập không biết âm mưu.
- Dấu vết lộ dần theo tiến trình khám phá (trả lời luôn câu 3: có mặt lớn dần, không chỉ lộ ở cuối).
Thay thế: bỏ bản "United Accord mua tọa độ từ The Hollowers" và động cơ "khoét rỗng hành tinh" của bản 3.
Chưa rõ, GDM hỏi Lead:
- Solace có thật không, hay chính Solace là thông tin giả.
- Lời Lead trước "chúng còn tham lam hơn loài người" và lời mới "ghét loài người vì tham lam" giữ cả hai (đạo đức giả) hay chỉ giữ lời mới.
- Câu 2 (Driftlife) Lead chưa trả lời, phụ thuộc động cơ phản diện.

## 2026-11-20 - Lead giao toàn quyền cho GDM hoàn thiện GDD

Lead: "Tôi giao cho bạn toàn quyền quyết định và điều phối các phiên dưới quyền hoạt động và hoàn thiện GDD, về các hệ thông mà chúng ta bàn trên. Đi sâu và chi tiết. Ghi lại những điểm bạn tự quyết vào log để tôi đọc lại sau."
Hệ quả:
- GDM chốt thay Lead các điểm còn mở để các vai làm tiếp, mỗi điểm một dòng ở `log-gdm-tu-quyet.md` kèm lý do, phương án đã bỏ và mức tốn khi đảo. Lead đổi dòng nào thì GDM sửa và báo các vai.
- Concept bước 2 đến 7 chốt theo ủy quyền, nội dung ở `gdd/00-khung-game.md` (fantasy, pillar, core loop, luật khung K1 đến K24, co-op C1 đến C10 (sau 4 lần sửa, xem log), 5 chương, hệ thống và chủ sở hữu, từ điển).
- Các điểm truyện còn treo ở mục trước (Solace có thật, phản diện đạo đức giả, Driftlife) GDM đã chốt: log dòng 1 đến 8. Phản diện đổi tên tạm thành The Wardens.
- Vẫn giữ: không push, không commit khi Lead chưa bảo. Lời Lead đã chốt không bị GDM đổi.
- GDD viết bản đủ cho cả game, nhãn MVP theo log dòng 29.

## 2026-11-20 - Sheet GDD của game

Lead: "đây là Link GDD của chúng ta" kèm link Sheet (ghi ở `so-hien-hanh.md`). Đây là Sheet cũ tên "GDD - Space Salvage (chưa đặt tên)": 25 tab theo khuôn indie còn trống, 17 tab `v0.1` đã ẩn.
Hệ quả: không tạo Sheet mới. GDD hệ thống viết markdown trong repo trước, gd-qa chấm ĐẠT rồi GDM và vai giữ tab dán vào 25 tab này bằng `/gdd-sheet-sync`. Không đụng 17 tab `v0.1` ẩn. Đổi tên file Sheet khi có tên game.

## 2026-11-20 - Solace là thông tin mồi, kết mở cho hậu bản

Lead: "Solace là một cái kết mở, sau khi biết được sự thật về Solace là một thông tin mồi thì Ở đây chúng ta để lại cái kết mở cho toàn bộ câu chuyện để có thể ra thêm phần hậu bản... Rằng phần sau liệu có thể tìm ra dc Solace thực sự ? Hay gì đó"
Đã chốt: Solace mà đoàn di cư nhắm tới là thông tin mồi của phản diện. Game kết mở, không tới Solace. Câu hỏi "có Solace thật không" để cho phần sau.
Thay thế: "kết vẫn tới Solace nhưng dựng khác đi" (mục 8 vấn đề), "Solace là điểm kết", log GDM dòng 1 (Solace có thật).
GDM tự quyết thêm (log dòng 36 đến 38): sự thật lộ ở chương 4, chương 5 có mục tiêu mới là rời bãi vỡ, móc hậu bản là bản khảo sát thật bị The Wardens giấu.
File đã sửa: `gdd/00-khung-game.md` (B4, B9, B11, K10, chương 4 và 5). gd-story và gd-world nhận tin gộp vào GD-022, GD-026.

## 2026-11-20 - Lead sửa phản diện: tên độc tài đảo chính, người thừa kế Y, cách mạng

Nguyên văn đủ ở cuối `story/lead-y-tuong-2026-11-20.md`.
Đã chốt (Lead nói):
- Bỏ "phản diện tham lam hơn loài người". Cái nhìn "loài người tham lam, xấu tính" là cái nhìn phiến diện của một tên độc tài (X), không phải sự thật của game.
- Bối cảnh chủng tộc phản diện: từng có chiến tranh vũ trụ khi các hành tinh phát hiện sự sống của nhau. Sau chiến tranh, người cai trị cũ của hành tinh đó chủ trương chung sống hòa bình với nhiều chủng tộc.
- X là con trai một sĩ quan hy sinh trong cuộc chiến đó, nuôi hận thù, đảo chính lật đổ người cai trị. Để ổn định quyền lực và đoàn kết chủng tộc sau đảo chính, hắn hướng sự chú ý sang Trái Đất. Biết Trái Đất đang tìm hành tinh để di cư, hắn phát tín hiệu giả dụ đoàn di cư rồi phục kích.
- Dưới X, hành tinh từng đẹp và hòa bình thành hiếu chiến: ép lính, dung túng cướp bóc và tệ nạn, khơi mào chiến tranh.
- Y là con gái người cai trị cũ, người thừa kế hợp pháp, đang giả làm thương nhân. Trong một chuyến ra ngoài, người chơi bắt gặp cuộc tấn công bắt cóc Y và cứu Y. Biết đoàn là loài người đang đi tìm lời giải, Y lộ danh tính và xin giúp. Y cùng mạng lưới quân cách mạng và người nằm vùng đã chuẩn bị lật đổ X.
- Đoàn hộ tống Y về căn cứ và giúp kết nối tình báo, nhờ đó mạng lưới thông tin thông suốt và cách mạng thành công. Y lên nắm quyền, lập lại hòa bình, giúp loài người tìm người sống sót, và trao cho đoàn thông tin về một hành tinh có sự sống thực sự để xây dựng lại đế chế.
Thay thế: khung B3, B5, B11 cũ, log GDM dòng 3 (đạo đức giả), 5 (Driftlife bị kết tội), 36 đến 38 (chương 5 và móc hậu bản). Gốc chủ đề "lòng tham của nhân loại gây ra tai nạn" đổi thành "hận thù và định kiến của một kẻ độc tài gây ra tai nạn". Trái Đất cạn kiệt vẫn là sự thật (B1).
GDM tự quyết để làm tiếp: `log-gdm-tu-quyet.md` Phần 8 (dòng 84 đến 92).

## 2026-11-20 - Core Pillars theo đúng Five Core Pillars của Dave the Diver

Lead đưa Five Core Pillars của Dave the Diver, rồi chốt: "tôi muốn giữ giống như Dave the Diver đó là điểm mà game sẽ follow."
Đã chốt: năm pillar theo đúng tên, thứ tự và Player Experience của Dave: 1 Exploration & Discovery, 2 Risk & Reward, 3 Management & Optimization, 4 Progression & Growth, 5 Variety & Delight. Nội dung từng pillar viết cho game này (bãi vỡ, Oxy, trạm và ca cảng, nâng cấp, truyện Serith và Sevra).
Thay thế: log GDM dòng 95 (5 pillar tự đặt) và bộ P1 đến P4 cũ.
GDM tự quyết: co-op (Lead chốt là cách chơi chính) không mất đi mà thành "nguyên tắc nền Solo or Together" mọi pillar phải tuân theo. Mã cũ P1 đến P5 trong các GDD đọc theo bảng ánh xạ ở khung mục 2, mã mới là CP1 đến CP5, để 10 GDD không phải sửa chéo (log dòng 96).

## 2026-11-20 - Sửa hệ thống tên nhân vật

Lead duyệt: "Oke sửa lại hệ thống tên nhân vật".

- Đổi tên làm việc của phản diện từ Serith thành Daskel, đọc DAS-kel. Âm đầu và vần tách khỏi Sevra khi hai người được nhắc cùng cảnh. Danh xưng vẫn là First Warden. Mã nhân vật WD-P1, boss BS-5 và mã câu thoại VO_SER giữ giá trị cũ.
- Dùng Sevra Ilvane và First Warden Daskel khi lộ danh tính ở C3.8. Ilsume vẫn là tên giả của Sevra trước cảnh đó.
- Quy tắc âm theo nhóm, cách đọc và hình tượng của dàn The Veyl nằm ở GDD cốt truyện mục 12. Tên các nhân vật còn lại tiếp tục dùng cách viết hiện có.

## 2026-11-20 - Chốt tên game The Novent

Lead chốt: "thôi để là The Novent đi".

Tên chính thức: **The Novent**, đọc gần đúng **NÔ-ven(t)**. Ghép **Nova** và **Venture**, gợi chuyến đi mở đầu một kỷ nguyên mới cho nhân loại.

Station Ember là tên trạm trong truyện. Slug kỹ thuật vẫn là `projects/game-moi/` để giữ các đường dẫn và công cụ hiện có.

## 2026-11-20 - Chốt tên Driftlife, kẻ địch, địa danh và tàu

- Dân thu hồi The Veyl gọi Driftlife theo dáng và hành vi. Chốt Latchjaw, Orebiter, Needlefin, Shardbrood Queen và Shardbrood Hatchling. Giữ các tên đã hợp thế giới như Driftmoth, Arc Eel, Shepherd Whale, Scrapmaw và Tempest Gulper.
- The Wardens gọi đơn vị theo nhiệm vụ: Warden Harvester, Warden Lancer, Warden Snarer, Warden Collector và Warden Reaper. Tên hệ an ninh tàu mẹ là Cradle Custodian.
- Giữ bản đồ The Wake và ba dải Ember Anchorage, Shepherd Belt, Glass Nebula. Chốt các tên Ember Mooring, Shatterline, Lantern Berth, Cradle Interior, Broken Hold, Cryo Deck và Bridge Archive. Hazard đặc trưng là Glassflare, Dead Air và Warden Cutline.
- Tàu trong tab Customer: Loose Bolt của Tikko, Lamplighter của Station Lantern, Vellune của Ilsume, Glasswing của Vaeth, Iron Keel của Dromm, Stayfast của The Remainers, Backchannel của Nhem và Pilot Light là mật danh tàu chuyển tin của The Kindling.
- Dùng tên mới làm tên hiển thị theo tab Enemy, Zone và Customer. Giữ mã thực thể và nhãn chức năng phục vụ production.

## 2026-11-20 - Tách GDD con

Lead: "tách nhỏ GDD to này ra thành các bản Modul", "kiểu tạo ra nhiều bản GDD con được Link với GDD chính", tạo trong thư mục Drive Lead đưa.

- GDD chính là Sheet `1kGdCePi8LDK1sGxfH7FK5sswVTgsXO71N4QyjzZP7Bs`. Giữ OVERVIEW, TRACKING, CORE LOOP, Day, Assets, AUDIO ASSETS LIST, MVP Criteria Checklist, Playtest Report, Bugs Report và tab GDD CON (bảng link, nguồn `gdd/sheet/GDD CON.tsv`).
- 9 GDD con, mỗi hệ thống một file, chia theo vai giữ tab (GDM chọn): 01 Story (GAME STORY), 02 Nhân vật (Player), 03 Combat và Driftlife (Enemy), 04 Vật phẩm (Salvage, ITEM LIST, Recipe), 05 Map (Zone), 06 Trạm và cảng (Customer), 07 Kinh tế và tiến trình (ECONOMIC, Shop, Upgrade, PROCESSING, Balance Sheet), 08 UX UI (WIREFRAME, Tutorials), 09 Kỹ thuật (Event Tracking).
- Mỗi file con có tab INFO đứng đầu: link về GDD chính, vai giữ, tab trong file, link GDD hệ thống trong repo, quy ước sửa. Tab chép bằng copyTo nên giữ nguyên định dạng.
- Nguồn luật vẫn là GDD hệ thống markdown trong repo. Sheet con là bản hiển thị của hệ thống đó. Đổi luật: sửa markdown, sinh TSV, dán vào file con, ghi TRACKING ở GDD chính.
- `tools/tham-so/sheet.json` có khóa `file` ghi tab nào nằm ở file con nào, `doi-chieu-sheet.mjs` tải từ đúng file.
- File con do tài khoản iKame của Lead tạo (connector), nằm trong thư mục Drive dùng chung. File con dùng locale Việt: công thức phân cách bằng ";".

## 2026-11-20 - Dùng bản tóm tắt truyện trong GDD Story

Dùng đoạn tóm tắt theo hành trình của Noor và tổ Ember, không có hội thoại, làm nội dung mở đầu của tab GAME STORY. Bản truyện minh họa vẫn nằm trong tài liệu riêng.

Sửa cùng ngày, Lead: "GDD không phải là tách hết ra mà những hệ thống nào lớn quá và cần tách riêng ra thì mới tách. Và đảm bảo các GDD modul này được trình bày khoa học đầy đủ. GDD chính vẫn giữ được yếu tố tổng quát cốt lõi."

- Bỏ cách tách cả 9 hệ thống ở trên. Chỉ hệ thống lớn và cần tách mới có GDD con. Danh sách chờ Lead chốt.
- GDD con phải đủ như một GDD hệ thống (mục đích, luật, tham số, biên, yêu cầu, nghiệm thu), không chỉ là tab dữ liệu chép sang.
- GDD chính giữ phần tổng quát cốt lõi của mọi hệ thống, kể cả hệ thống đã tách (tóm tắt và link).
- Chưa xóa tab nào ở GDD chính.

Chốt cùng ngày, Lead chọn "Tách 3 lớn nhất":

- GDD con chỉ có 3: 01 Story (cot-truyen.md, tab GAME STORY), 02 Combat và Driftlife (combat-driftlife.md, tab Enemy), 03 Vật phẩm (vat-pham.md, tab Salvage, ITEM LIST, Recipe). Thư mục Drive: https://drive.google.com/drive/folders/1y7pgu2TOxUScoCcNl40OAn3D1362NqRt. 6 file con của lần tách đầu đã chuyển vào thùng rác.
- Khuôn GDD con: TỔNG QUAN, LUẬT, THAM SỐ, các bảng dữ liệu, (TÊN RIÊNG, VOICE SHEET với Story), TRƯỜNG HỢP BIÊN, YÊU CẦU, NGHIỆM THU, CÂU HỎI VÀ LỊCH SỬ. Tab khuôn sinh bằng `tools/dung-gdd-con.py` từ GDD hệ thống, mỗi mục "## " vào đúng một tab, script tự kiểm mỗi dòng nội dung thành một hàng. Không sửa tay trên Sheet.
- GDD chính bỏ 5 tab GAME STORY, Enemy, Salvage, ITEM LIST, Recipe (còn trong lịch sử phiên bản của Sheet). Tab GDD CON đứng sau OVERVIEW giữ tóm tắt từng hệ thống đã tách và link. 6 hệ thống còn lại (Nhân vật, Map, Trạm và cảng, Kinh tế, UX UI, Kỹ thuật) giữ đủ trong GDD chính.
- 3 file con bật "ai có link được xem" để `doi-chieu-sheet.mjs` đọc được.
- GDD chính có lối tắt trong cùng thư mục Drive với 3 GDD con (Lead: "Đưa GDD Chính vào trong Drive luôn"). Là lối tắt vì file gốc thuộc nguyenplus2005@gmail.com, tài khoản sửa không di chuyển được. Muốn chuyển hẳn thì chủ file chuyển hoặc chuyển quyền sở hữu.

## 2026-11-20 - GDD con bản đọc

Lead: "Cách tập con rườm rà, rối rắm không gọn gàng không dễ hiểu và hơi thừa những thông tin không cần thiết. Giao cho các phiên con sửa lại formats của GDD cho nó dễ đọc, gọn gàng, nội dung dễ hiểu, căn chỉnh đẹp cho tôi."

- Bỏ cách chép nguyên văn GDD hệ thống sang GDD con. GDD con là bản đọc cho dev, art, PM theo `gdd/sheet/gdd-con/KHUON.md`: một hàng một ý, bỏ lịch sử, tự quyết, phản biện, lệch với vai khác.
- Vai giữ hệ thống viết TSV ở `gdd/sheet/gdd-con/<module>/`. Trình bày do `tools/dung-gdd-con.py` lo (cổng `kiem`: đúng cột, ô tối đa 280 ký tự, chữ cấm, mọi số phải có trong GDD hệ thống). Đợt 7: `briefs/dot7-gdd-con-gon.md`.

## 2026-11-20 - Bỏ GDD con, về một GDD

Lead: "chuyển GDD về 1 bản không tách GDD con nữa".

- GDD chính `1kGdCePi8LDK1sGxfH7FK5sswVTgsXO71N4QyjzZP7Bs` lại là file duy nhất, đủ 25 tab như trước khi tách. 5 tab GAME STORY, Enemy, Salvage, ITEM LIST, Recipe chép lại từ 3 file con (copyTo, giữ định dạng), đặt về vị trí cũ, gid mới ghi ở `tools/tham-so/sheet.json` (bỏ khóa `file`). Đối chiếu sau khi gộp: 24 tab KHỚP, 0 ô lệch.
- Tab GDD CON ở GDD chính ẩn, không xóa. 3 file con trên Drive để nguyên, không cập nhật nữa, không chuyển vào thùng rác khi Lead chưa bảo.
- Bản đọc của 3 module (`gdd/sheet/gdd-con/`, `tools/dung-gdd-con.py`, `gdd/sheet/gdd-con/KHUON.md`) giữ trong repo để tra, không đưa vào GDD chính. Nguồn luật vẫn là GDD hệ thống markdown.
- Xóa hẳn cùng ngày (Lead: "Vậy tôi xóa bỏ các GDD con nhé"): 3 file con chuyển vào thùng rác Drive, xóa tab GDD CON ở GDD chính, xóa khỏi repo `gdd/sheet/gdd-con/`, `gdd/sheet/GDD CON.tsv` và `.html`, `tools/dung-gdd-con.py`. Bản cũ còn trong lịch sử git và thùng rác Drive 30 ngày.

## 2026-11-20 - Định dạng GDD chính

Lead: "sửa formats cho GDD, căn chỉnh, kẻ viền cho đẹp". 22 tab (trừ OVERVIEW) theo khuôn indie mục 2: thân chữ Lexend 10, wrap, căn giữa dọc, viền ngoài #351C75 đậm vừa, viền trong #B4A7D6, cao dòng tự co, ẩn lưới. Màu tab: ECONOMIC #351C75, nhóm D #8E7CC3. Tab thêm hàng thì chạy lại `tools/dinh-dang-sheet.mjs`.

## 2026-11-20 - Sheet GDD là bản đọc: soát lệch, viết gọn, ID là số thứ tự (đợt 8)

Lead: "Soát nội dung của GDD, có nhiều lỗi không khớp như Core Pillars chốt ở Overview nhưng bên Coreloop đang không khớp. Các nội dung viết khó hiểu, hãy sửa lại để người Việt Nam dễ đọc hiểu hơn, gọn gàng về nội dung hơn. Thay các ID phức tạp sang số thứ tự thôi."

- CORE LOOP bỏ 4 pillar cũ (P1 đến P4), thay bằng 5 Core Pillars và nguyên tắc nền của OVERVIEW, mỗi pillar ghi chặng nào của vòng chơi gánh chính.
- 23 tab viết lại theo `briefs/dot8-gdd-de-doc.md`: câu ngắn, một ý một dòng, bỏ ý lặp, không đổi luật và số.
- Cột ID mọi tab là số thứ tự 1, 2, 3. Trong chữ không còn mã (K1, C3, RES-101, TA01, C1.1...): ghi bằng tên. Tham chiếu sang tab khác bằng tên, không bằng số.
- Mã dữ liệu giữ ở GDD hệ thống markdown và JSON cho tool, Unity. Sheet không mang mã.
- Cổng máy `tools/kiem-de-doc.mjs` chặn mã, ID không phải số, gạch dài, chấm phẩy, emoji, đường dẫn dài, dòng quá 300 ký tự. Chạy trước mỗi lần dán Sheet.
- TSV của Sheet từ nay sửa tay. Xóa 5 script sinh TSV cũ (`sinh-customer.py`, `sinh-enemy.py`, `sinh-game-story.mjs`, `doi-chieu-game-story.mjs`, `sim/sinh_zone.py`) vì chạy lại sẽ ghi đè bản đọc. `xuat-event-tracking.mjs` giữ cho selftest, không dùng ghi tab.

## 2026-11-20 - Cột STT thay cột ID (đợt 8, vòng 3)

Lead: "GDD bị mất cột số thứ tự rồi ý tôi là Thay cột ID bằng cột thứ tự mà".

- Header cột ID ở 18 tab đổi thành "STT" (Issue ID, ID, Item ID, No, Task của TRACKING, Mã của GAME STORY). ECONOMIC "Day ID" thành "Ngày", PROCESSING "Day ID" thành "Chương" vì cột đó ghi ngày và chương, không phải số thứ tự.
- MVP Criteria Checklist trước đây để mã trong ô tên, nay có cột STT riêng ở đầu (1 đến 130).
- Lead sửa tay OVERVIEW trên Sheet, đã kéo về repo: Age Rating là E+10, bỏ dòng "Quyền" ở Define GDD.


## 2026-11-20 - Ca cảng theo khung Dave (đợt 9)

Lead: "tôi muốn làm phần này giống phần bán sushi trong Dave the Diver để nó được đơn giản và game vẫn vui", chọn hướng "Khung Dave, giữ cảng", xem demo rồi chốt: "Oke phần này luồng oke rồi cần làm cho nó tốt hơn thôi là được. Update vào GDD đi".

- K13 đổi: trước ca lập danh mục bán (tối đa 4 loại hàng ở chương 1), Thông dịch viên tự đóng thùng. Trong ca tàu cập 3 cửa neo của bến 1, mỗi tàu gọi 1 thùng, người chơi mang thùng từ quầy tới đúng cửa neo, bơm khí cho tàu đang chờ. Trả giá thùng cộng tip theo kiên nhẫn còn lại. Tàu hết kiên nhẫn thì chỉ mất món đó, hàng về kho.
- Bỏ khỏi ca: đơn nhiều dòng, đơn đủ và đơn trượt, thưởng đủ đơn, thưởng nhanh, máy đóng kiện chạy tay, chế trong ca, kệ kiện, tốc độ chạy theo cỡ kiện.
- Thùng = 0,4 kiện. Lý do: bot ở demo đo bản 10 tàu, mỗi tàu 1 kiện thì rảnh 76% ca. Bản 25 tàu, mỗi tàu 1 thùng: rảnh 24% ở trễ phản xạ 2 giây, Tally một ca gần như không đổi.
- Giữ đơn đặt trước (1 tới 2 mỗi ngày, giá cao, hiện ở bảng tàu) để còn mối nối "đọc bảng tàu rồi chọn dải".
- Co-op (C8): số tàu trong ca tăng theo số người, thay cho quy mô đơn. C9: người về trạm sớm chế trước ở xưởng thay cho đóng kiện trước.
- Giữ nguyên: một ca mỗi ngày, mở ca khóa cửa khí, bỏ ca không phạt, không trừ Tally, Hạng cảng không giảm, tàu theo mốc truyện, sự cố từ chương 3, K17 không nấu ăn.
- Lead: "cần làm cho nó tốt hơn". Việc cải thiện mở ở đợt 9: giãn giá hàng để lập danh mục có thế cân, đặt lại ngưỡng Hạng cảng (một ca cho tới 50 điểm), sim co-op.
- Nguồn: `de-xuat-ca-cang-kieu-dave.md` (đã chốt), demo `tools/prototype/ca-cang-dave.html`. Khung, `so-hien-hanh.md` đã sửa. Brief `briefs/dot9-ca-cang-kieu-dave.md`.

## 2026-11-20 - Tab GAME STORY trình bày theo khối

Lead: "Sửa lại sheet Game Story, trình bày nó khoa học, đầy đủ và dễ nhìn dễ hiểu".

- Tab chia 11 khối, mỗi khối có dòng tiêu đề (kèm nguồn) và dòng tên cột riêng, STT đánh lại từ 1 trong từng khối: Tóm tắt, Bối cảnh theo dòng thời gian, Năm chương, Mốc truyện, Nhân vật, Chủng tộc The Veyl, Trạm con có truyện, Tên riêng, Luật kể chuyện, Giọng văn, Quy ước đặt tên.
- Ô văn xuôi "Điều kiện / Nơi / Mở" cũ tách ra thành cột riêng. Thêm 3 khối lấy từ `cot-truyen.md`: bối cảnh (mục 2.4), luật kể chuyện (mục 2.1, bản tóm), giọng văn (mục 13).
- Định dạng: tiêu đề khối nền tím vừa chữ trắng, tên cột nền tím nhạt, viền xám, Lexend 10, cố định 1 hàng. Tab này có nhiều hàng tên cột nên `kiem-de-doc.mjs` không kiểm cột ID của nó.
- CORE LOOP là mục lục của 8 tab Player, Enemy, Salvage, Recipe, Customer, Upgrade, Day, Zone (Lead chọn "Mục lục, giữ tab"): khối 8 "Mục lục tab chi tiết" mỗi tab một dòng, cột Ref bấm sang tab. 8 tab và CORE LOOP cùng màu #B4A7D6. Không gộp nội dung vào một tab.
- Vòng 2 (GDM chốt theo sim GD-054 vòng 2): 3 cửa neo ở mọi số người. Bơm khí bật lúc cập ở 50% tàu nên ca 3 và 4 người rảnh 19% và 27% ở trễ 2 giây. Không mở cửa neo theo số người (giữ C8). Cửa neo thứ 4 là nâng cấp Cảng cấp 2 ở Hạng 4, Sau MVP. Số tàu chương 1 theo số người 25, 55, 55, 60. Tip tối đa hạ từ 30% xuống 25% vì tip kể cả bơm khí vượt 30% ở 3 và 4 người.
- Vòng 2: giá thùng 5 bậc (40 tới 80 Tally chương 1), hệ số ngân sách 0,40 lên 0,54 nên giá Shop và Upgrade tăng khoảng 35% (GD-055). Tàu vội chỉ tới khi danh mục có băng hoặc khoáng, Tikko gọi đồ Trái Đất nhiều gấp đôi hàng chợ (GD-051, cải thiện theo ý Lead).
- Lead "Cho sửa" (2026-11-20): `sim/vat-pham.mjs` vá theo đơn vị thùng (sink "Bán theo thùng ở ca cảng", khối kho, bỏ cỡ kiện, bảng thùng mỗi kiện, công thức Cảng đóng lúc Mở ca). Chạy lại `--ghi` cập nhật 29 dòng khối ITEM còn sót "Bốc lên tàu". `--tsv` từ nay chỉ ghi ra `sim/out-tsv`, không ghi đè TSV bản đọc của Sheet.
- Lead chốt (2026-11-20, "Nguyên cái"): Bản sao dữ liệu và Kiện tin mật bán nguyên cái như lồng sống, một cái là một đơn vị bán, giá bằng giá kiện (315 và 1305 Tally). Đã sửa script vật phẩm, sim kinh tế, `vat-pham.md`, `kinh-te-tien-trinh.md`, tab ITEM LIST, Recipe, Shop và dán Sheet, đối chiếu khớp.

## 2026-11-23 - Soát văn GDD và đồng bộ Sheet

Lead: "sửa lại GDD", "Sửa Sheet". Báo cáo: `production/reports/2026-11-23-humanizer-gdd.md`.

- 11 file GDD sửa câu văn (bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp), không đổi luật, số, ID. Lịch sử chuyển xuống bảng Lịch sử thay đổi của từng file.
- Lead sửa tay OVERVIEW B22 trên Sheet ("chưa chốt nhé"), đã kéo về `gdd/sheet/OVERVIEW.tsv`.
- OVERVIEW trên Sheet còn bản trước đợt 9 và USP lần 1 ở 7 ô (B7, B9, B15, D15, B20, B24, B28): đã ghi bản repo lên, gồm USP lần 2. B28 tách dòng dài cho qua cổng 300 ký tự.
- Sửa 3 ô nhỏ: ITEM LIST D143 (STY-501), Upgrade D7, TRACKING I3. Ghi bằng connector Google Sheets theo từng ô, giữ định dạng tab. `doi-chieu-sheet.mjs` KHỚP 23/23 tab.

## 2026-11-23 - USP viết theo mẫu của Lead

Lead đưa mẫu 3 ý theo khung USP của Dave the Diver: "kiểu kiểu như này ngôn từ nó chuyên nghiệp cơ". Lead giữ ý "Nội dung đa dạng, nhịp độ thư giãn" sau khi GDM đã phản biện ý này trái CP2 (log dòng 98).
Hệ quả: USP gồm 4 ý, giọng giới thiệu sản phẩm, bỏ cột so với Dave. Ý 2 viết thành căng khi bay, chậm trên trạm, thất bại không phạt nặng để không trái CP2. Ý 4 co-op thay ý DLC. Sửa `gdd/00-khung-game.md` mục 15 và ô USP tab OVERVIEW.

## 2026-11-23 - Giữ co-op 2 người trong MVP

Lead: "Giữ co-op trong MVP", sau khi GDM phản biện trong review Sheet (`production/reports/2026-11-23-review-gdd-sheet.md`, rủi ro 2): co-op online trong MVP cộng với 1 artist, 4 dev và chưa có mốc thời gian là rủi ro phạm vi Cao, GDM đề xuất làm MVP một người trước rồi gộp co-op sau.
Hệ quả: MVP có co-op 2 người online từ đầu, nhãn đổi từ (G) log 28 sang (L). Rủi ro phạm vi vẫn mở, cần dev ước công S/M/L từng mục MVP khi Lead có mốc thời gian.

## 2026-11-23 - Đổi Sheet GDD chính

- Lead xem GDD ở Sheet "Game Design Document - The Novent" (`1NayaWIuhGD9p3Czlff9sCubY610Ksye4bo97R_QqPdE`, chép từ Sheet cũ ngày 2026-11-20), trong khi tool và các lần dán vẫn trỏ vào Sheet cũ "GDD - The Novent" (`1kGdCePi8LDK1sGxfH7FK5sswVTgsXO71N4QyjzZP7Bs`). Lead chốt bằng lời: dùng Sheet mới làm GDD chính.
- Hai Sheet cùng tên tab và cùng gid, nên chỉ đổi `spreadsheetId` trong `tools/tham-so/sheet.json` và dòng Sheet GDD trong `so-hien-hanh.md`. Sheet cũ thôi dùng, không dán vào nữa.
- Lead bật chia sẻ xem bằng link cùng ngày. Đối chiếu lần đầu: 12 tab KHỚP, phần lệch là bản cũ chép từ 2026-11-20 (giá trị có trong lịch sử git). Đã dán OVERVIEW (USP và 6 ô), TRACKING I3, Upgrade D7. Kéo về repo tiêu đề OVERVIEW A1 Lead sửa tay ("OVERVIEW - The Novent"). Ô OVERVIEW B11 trống trên Sheet mới, giữ nguyên chờ Lead. Assets, AUDIO ASSETS LIST, WIREFRAME, ITEM LIST, GAME STORY còn lệch, để phiên đang sửa các TSV đó dán sau khi xong.

## 2026-11-23 - Bảng màn UX còn 30, thêm HUD boss và hộp xác nhận

Lead chọn "Sửa ux-ui.md" sau đánh giá wireframe trên Figma (`production/reports/2026-11-23-wireframe-figma.md`). Đây là quyết định UX trong thẩm quyền GDM, không chạm luật lõi.
Hệ quả: 35 màn còn 30. Bỏ sảnh co-op UI-03 (bạn vào sau bất kỳ lúc nào qua UI-04, chủ phòng mời từ UI-50). UI-20 thành trạng thái Chờ nhóm của UI-10, UI-45 thành khối trong UI-43. UI-32, UI-41, UI-42 thành phần tử HUD (HUD-16, HCH-06, HCH-12). Thêm UI-54 hộp xác nhận, xóa thế giới ở UI-01, HUD-17 thanh boss theo cơ chế pha (boss không có thanh Choáng), HUD-18 thanh Choáng và dấu Bất lực trên Driftlife. Đai dụng cụ 3 đến 5 ô theo `nguoi-choi.md`. Wireframe: Figma The Novent, trang Wireframe MVP. Tab WIREFRAME đã dán lên Sheet chính (1Naya...) bằng connector, hàng 3 đến 32, xóa 5 hàng thừa, `doi-chieu-sheet.mjs` KHỚP 30 hàng.

## 2026-11-23 - Rà chéo 23 tab Sheet và các điểm GDM chốt khi sửa

Lead giao: đợi phiên review GDD xong thì review và sửa GDD. GDM cho gd-qa rà chéo 18 tab còn lại theo 3 nhóm (`qa/2026-11-23-ra-cheo-A.md`, `-B.md`, `-C.md`), sửa repo và dán Sheet chính `1Naya...`. Báo cáo: `production/reports/2026-11-23-ra-cheo-sua-gdd.md`.
GDM chốt trong thẩm quyền (chốt mâu thuẫn giữa vai, không đổi luật lõi):
- Xưởng cấp 2 giữ vai cổng: bộ đồ từ bậc 2 (5 trục) cần Xưởng cấp 2, dụng cụ không. Sim mua Xưởng cấp 2 trước.
- Khoang sinh quyển cấp 3 giữ mốc chương 3, có dòng giá riêng 14700 Tally ngoài phần chia ngân sách chương 3 (chương 3 chi thật 145000 so với ngân sách 130350, chấp nhận vì thời lượng vẫn trong mục tiêu). Gói chương 4 thành "Cấp 3 các khoang còn lại", giữ 18350.
- Máy quét xung mở chương 2 theo Shop và sim.
- Đơn đặt trước: chương 1 và từ chương 2 có 1 đơn mỗi ngày, từ Hạng cảng 8 có 2 đơn.
- Sim kinh tế làm tròn Tally thu mỗi ca về số nguyên. Kết quả mới: chương 1 1,90 giờ, cả game 14,2 giờ, nhóm 4 bằng 71%.
- Mọi phím gán lại được trừ Esc và Start (theo ux-ui.md mục 2.9).
- Âm SFX_Order_Complete và SFX_Order_Missed đổi tên thành SFX_Ship_Served và SFX_Ship_Left vì đơn nhiều dòng đã bỏ.
- Co-op MVP 2 người: không sửa ky-thuat.md luật 12 (4 slot là của bản đủ). Bản MVP khóa ô 3 và 4 ở màn Tạo thế giới như WIREFRAME.
- Không đổi: Recipe ghi bậc 4 "chương 4 đến 5" (cửa sổ mở, khác chương mua), Balance Sheet hàng 28 (đã đánh dấu thay).

## 2026-11-23 - Tài liệu nộp: Doc thiết kế 2 phần, tiếng Việt

Lead xem folder Documents của nhóm Timberwalls (khóa trước) và giao: "Oke để học theo các làm này của họ hãy lên kế hoạch". GDM đề xuất kế hoạch 3 đợt. Lead chốt: "Tiếng Việt, 2 phần".
Hệ quả:
- Tài liệu nộp là một Doc thiết kế viết tiếng Việt, 2 phần như "Tutorial - Book Of Timberwalls" của họ. Phần I Điều khiển: từng thao tác có ảnh build, đánh số hình. Phần II Thành phần game: mỗi hệ thống MVP một mục, có luật, công thức, bảng số, sơ đồ luồng, link sang tab Sheet.
- Nguồn của Doc nằm trong repo (`projects/game-moi/book/`), gộp và kiểm bằng script rồi mới xuất Google Doc. Không viết tay riêng trên Google Docs để Doc không lệch với GDD và Sheet.
- Doc chỉ dẫn lại luật và số đã có trong GDD hệ thống, `so-hien-hanh.md` và Sheet, không đặt luật hay số mới. Thấy lệch thì báo GDM.
- Làm một mục mẫu trước (II.6 Trạm và cảng), GDM duyệt rồi mới giao các mục còn lại. Phần I chờ có build.
- Việc đợt 2 và 3 (codex Dave the Diver theo hệ thống, Guides cho dev Unity) ghi ở BACKLOG GD-064, GD-065.

## 2026-11-23 - Tiêu đề Doc thiết kế viết tiếng Anh

Lead duyệt mục mẫu II.6 ("Oke làm tiếp đi"), rồi thêm: "Phần tiêu đề để tiếng anh nhé".
Hệ quả: tên Doc, tên phần và mọi tiêu đề `##`, `###` trong Doc thiết kế và chương đề xuất dự án viết tiếng Anh (The Novent Design Document, Part I. Controls, Part II. Game Elements, Overview, Acceptance Criteria, Edge Cases, Post-MVP). Thân văn, bảng, chú thích hình vẫn tiếng Việt. GDM hiểu "phần tiêu đề" là tiêu đề mục, không gồm chú thích hình. Đã sửa `book/KHUON.md`, II.6, `de-xuat-du-an.md`, `kiem-book.mjs`, `gop-book.mjs`, selftest. `soat.mjs` nhận thêm "edge case" là mục trường hợp biên.

## 2026-11-23 - Công cụ xuất Doc thiết kế ra Word

GDM hỏi có cho tải mermaid.min.js và pandoc để xuất sơ đồ và Google Doc không, Lead: "Cho tải".
Hệ quả: tải mermaid 10.9.1 (jsdelivr) và pandoc 3.1.11.1 bản portable (GitHub jgm/pandoc) vào `projects/game-moi/tools/vendor/`, không commit, lệnh tải ghi ở `tools/README.md`. `tools/xuat-book.mjs` gộp Doc, vẽ sơ đồ bằng Chrome headless có sẵn trên máy, ra `book/ket-qua/book.docx`. Lead kéo file vào Drive để thành Google Doc. Không gửi nội dung lên dịch vụ vẽ sơ đồ ngoài.

## 2026-11-23 - Mốc đạt playtest prototype một chuyến

Lead: "Giữ mốc". Mốc của buổi playtest `qa/playtest/2026-11-23/kich-ban.md`: từ 2/3 số người muốn ra chuyến thứ hai. Từ nửa số người có ít nhất một lần dưới vạch "đủ về", và dưới 1/3 số chuyến kết thúc bằng bị kéo về. Điểm khó điều khiển trung bình từ 3 trở xuống, không ai bỏ dở bài hành lang. Tiêu chí 23, 24, 54 theo MVP Checklist.

## 2026-11-23 - Hạ giờ ngân sách chương 1 xuống 0,8

Sau khi sim mô hình đúng ca cảng sớm nhất ngày 5 và ca dạy 2 tàu (log 111), chương 1 một người dài 2,29 giờ, vượt mục tiêu 1,5 đến 2 giờ. GDM trình ba cách, Lead chọn: "Hạ về 0,8".
Hệ quả: giờ mục tiêu chương 1 trong công thức ngân sách của `kinh-te-tien-trinh.md` từ 1,25 thành 0,8. Giá mua chương 1 giảm theo (sim thử: ngân sách 7750 thành 4950, Bình Oxy bậc 1 1450 thành 930, Van tiết lưu 2900 thành 1850). Ngưỡng Hạng cảng giữ nguyên. gd-economy chạy lại sim, in lại Shop, Upgrade, ECONOMIC, PROCESSING, Balance Sheet, sửa II.7. GDM dán Sheet các tab đổi.

## 2026-11-23 - Bỏ hàng "Nguyên tắc nền Solo or Together" khỏi bảng pillar

Lead chỉ vào hàng này trên Sheet: "Bạn check rồi mà vẫn giữ cái này". Hàng do GDM tự thêm ngày 2026-11-20 (mục Core Pillars theo Dave), nằm chen trong bảng 5 pillar mà Lead chốt giữ đúng như Dave the Diver.
Đã làm: xóa hàng đó ở OVERVIEW và hàng "Nguyên tắc nền: Một mình vẫn trọn" ở CORE LOOP mục 2. Ý co-op không mất: USP ý 4 ở OVERVIEW, mục Luật co-op ở CORE LOOP (hàng Số người thêm câu "thêm người là thêm tay để chia việc, không mở thêm nội dung"), luật C1 đến C10 ở `gdd/00-khung-game.md`.
Bài học: lượt rà và lượt đọc sửa chữ chỉ so với luật, không soát thứ GDM tự thêm vào chỗ Lead đã chốt khuôn. Lần sau rà bảng nào Lead chốt khuôn thì đếm hàng so với khuôn.

## 2026-11-23 - Đổi tên "ca cảng" thành Giờ Giao Thương (Trade Hour)

Lead: "tôi muốn đổi tên luồng Ca Cảng, nghe Ca Cảng tôi không hiểu gì nó tối nghĩa và đọc không hay". Tên tiếng Anh Lead chọn: "Trade Hour đi nhưng để tên tiếng việt gì đó cho ngầu". Tên tiếng Việt Lead giao: "tên nào phù hợp cho game đi". GDM chọn Giờ Giao Thương (log 117).

| Cũ | Mới |
|---|---|
| ca cảng, ca | giờ giao thương (tên tính năng viết hoa: Giờ Giao Thương, tiếng Anh Trade Hour) |
| số đếm: 3 ca cảng | 3 lượt giao thương (tránh đọc nhầm thành 3 giờ đồng hồ) |
| Mở ca, Bỏ ca | Hành động: mở giao thương, nghỉ giao thương. Chữ trên nút: Mở bán, Nghỉ bán (giới hạn 8 ký tự của nút). Tiếng Anh Start Trade Hour |
| bảng kết ca, màn Kết ca (UI-43), kết ca | bảng tổng kết giao thương, màn Tổng kết giao thương (tiêu đề trên màn: Tổng kết), kết thúc giờ giao thương |
| giờ ca, hết ca, trần ca | giờ giao thương, hết giờ giao thương, trần giờ giao thương |
| ca dạy | giờ giao thương hướng dẫn |

- 14 string UI rút gọn cho vừa giới hạn ký tự, ví dụ HUD "Còn {m}:{s}", "Đang giao thương" (`ux-ui.md`, `strings/strings.tsv`).
- Chỉ đổi chữ, luật và số giữ nguyên. Sim kinh tế chạy lại, không số nào đổi. Hạng cảng, cảng, cửa neo, bến, quầy cảng giữ tên vì là nơi chốn.
- Đã đổi trong GDD hệ thống, Book, TSV các tab, strings, sim, tool, prompt agent, CLAUDE.md. Giữ nguyên ở chỗ ghi lịch sử: các DECISIONS, log tự quyết, `production/`, `qa/`, `briefs/`, đề xuất cũ, lời trích của Lead.
- Giữ tên file và ID kỹ thuật có chữ ca-cang (`sim-ca-cang.mjs`, `tham-so/ca-cang.json`, `ca-cang-dave.html`) để không gãy lệnh và đường dẫn.
- Chữ "Ca" ở tiêu đề bảng trường hợp biên nghĩa là trường hợp, không đổi. Chữ "phiên" đã dùng cho phiên co-op nên không dùng cho tên mới.

## 2026-11-23 - Thêm 4 loại tài liệu nộp học từ Timberwalls
Lead: "Thêm 1. Teardown game tham chiếu 2. Codex của chính game họ, dựng theo khuôn codex Mind over Magic 3. Hướng dẫn sử dụng 4. Danh sách SFX".
- "Codex" ở đây là bách khoa trong game (Mind over Magic có màn Codex liệt kê mọi phòng, vật phẩm, nghi thức, trạng thái), không phải Codex của OpenAI. Timberwalls có hai file: "The codex - Mind over magic" là teardown game tham chiếu, mỗi hệ thống một tab, chủ yếu ảnh chụp. "Book of timberwalls" là codex game của họ, mỗi hệ thống một tab, cột Loại, Tên, Lời trong game, Nguồn, Công thức, Dùng cho, Ảnh.
- Việc tương ứng ở BACKLOG: Teardown Dave the Diver GD-064, Codex The Novent GD-068, Hướng dẫn sử dụng cho dev GD-065 (chờ Unity project), Danh sách SFX GD-069 (nâng tab AUDIO ASSETS LIST có sẵn). Folder nộp GD-063 thêm 4 file này.

## 2026-11-23 - Đổi tên ba vùng của map: Vành đai ngoài, Vành đai trong, Vùng trung tâm

Lead: "dải gần, dải giữa và dải xa là cái gì? nghe nó phèn lứm", rồi chê tên địa danh "tối nghĩa quá" vì không cho biết vùng nào gần trạm hơn. GDM đề xuất đặt tên theo khoảng cách tới tâm vụ nổ tàu mẹ. Lead chốt tên tiếng Việt: "Vành đai ngoài, Vành đai trong, Vùng trung tâm".

| Mã | Cũ | Tên tiếng Việt mới | Tên tiếng Anh (giữ như cũ) |
|---|---|---|---|
| Z1 | dải Gần, Gần | Vành đai ngoài | Ember Anchorage |
| Z2 | dải Giữa, Giữa | Vành đai trong | Shepherd Belt |
| Z3 | dải Xa, Xa | Vùng trung tâm | Glass Nebula |

- Tên mới dùng ở mọi chỗ, kể cả HUD-11, tên món (ví dụ Kiện đặc sản Vành đai ngoài) và key dữ liệu trong sim. Bỏ chữ "dải" đứng trước tên. Chữ "dải" chung chỉ cấu trúc map giữ nguyên.
- Chỉ đổi chữ. Sim vật phẩm, kinh tế, ngân sách Oxy, bố cục chạy lại, không số nào đổi. Mã ID giữ nguyên (DL-G0x, DL-M0x, DL-X0x, SLV-1xx).
- Đã đổi trong GDD hệ thống, Book, 18 tab TSV và Sheet, sim, tool, prototype, story. Giữ nguyên ở chỗ ghi lịch sử theo tiền lệ đổi tên Giờ Giao Thương: các DECISIONS, log tự quyết, `production/`, `qa/`, `briefs/`, `book/de-xuat-du-an.md`.
- Tên tiếng Anh giữ tên chính đã có, Lead: "chỉ dùng tên chính trước đó, chỉ là thay tên tiếng việt kia thôi". Tên món tiếng Anh giữ nguyên (ví dụ Near Specialty Crate).

## 2026-11-23 - Art: không gian 3D, đồ họa 2.5D, góc nhìn top-down 45 độ

Lead: "Về Art game sẽ là không gian game là 3D đồ họa là 2.5D Góc nhìn là Top-down 45". Lead chốt bằng lời.

- Lead nói rõ cùng ngày: "Không gian 3D nghĩa là trong Unity sẽ dựng với 3D nhưng dùng Assets 2D". Không có model 3D, artist 2D làm mọi asset.
- Thay ràng buộc cũ "2D vector, có thể 2.5D (chưa chốt)" và góc nhìn ngang ở mọi nơi kèm mặt cắt trạm (log GDM 9, GDM tự quyết).
- Đã sửa: CLAUDE.md, AGENTS.md, `so-hien-hanh.md`, `gdd/00-khung-game.md` mục Góc nhìn và mục 13.
- Chưa sửa: các GDD, Book, tab và wireframe còn mô tả theo góc nhìn ngang (mặt cắt trạm ba tầng, cảng ở mép phải tầng giữa, layout map nhánh, greybox). GDM giao các vai sửa theo pipeline sau khi Lead trả lời câu hỏi phạm vi.
- Lead: "Chuyển hết sang top-down" (trạm và cảng cũng vậy, bỏ mặt cắt). Đợt 10 (GD-070 tới GD-076, gd-qa ĐẠT) đã sửa map, trạm và cảng thành mặt bằng một lớp, điều khiển trong trạm đi 8 hướng, combat, spec camera orthographic 45 độ, wireframe. Quy ước chung ở log 118, Zmin camera ở log 119. Tải art nhân vật thành 75 bộ hình (3 hướng vẽ mỗi clip) thay cho 25.

## 2026-11-23 - Codex và Danh sách SFX (đợt 11, GD-068, GD-069)
Lead: "Codex và SFX".
- Codex là Sheet riêng "Codex - The Novent" (id 1B6KkZ4_6o7aYHKyxGmawZZzSRyt8CsvKmHb_WG6cIdM), cùng thư mục với Sheet GDD. 6 tab, 83 mục MVP. Nguồn: `codex/<Tab>.tsv` sinh bằng `tools/sinh-codex.mjs` từ TSV các tab GDD cộng `codex/loi.tsv` (gd-story viết). Cổng `sinh-codex.mjs --kiem`. Đổi GDD thì chạy lại script rồi dán lại, không sửa tay trên Sheet Codex.
- Lời Codex viết tiếng Việt như `strings/strings.tsv`, tên tiếng Anh ở cột riêng, lấy từ `vat-pham.md`. Mục GDD không có tên Anh thì để trống.
- AUDIO ASSETS LIST đổi sang 10 cột theo khuôn "Sounds" của Timberwalls: tách Mô tả, Sự kiện phát, Phát, Nhãn, Nguồn GDD. Âm GDD chưa có dòng thì Nguồn GDD ghi "Đề xuất gd-ux, GDD chưa có dòng âm" (GDM quyết giữ, gồm 3 ambience).
- ITEM LIST: hai chìa (Bộ kích nguồn, Máy cắt thân tàu) cột Nguồn tiêu thành "Không tiêu, không cần mang theo" theo luật T7.

## 2026-11-23 - Duyệt bố cục top-down UI-10 trạm và UI-40 cảng (GD-077)

Lead bấm Duyệt bản đề xuất của gd-ux ở `ux/de-xuat-topdown/` kèm 4 phương án GDM nghiêng về:
- Dải HUD trên giờ giao thương giữ 84 px ở 1080p, chữ đặt trong vùng an toàn 5%.
- HUD trạm không có đồng hồ giờ trong ngày (luật chưa có).
- Sơ đồ trạm thu nhỏ ở góc dưới phải, không che hành lang phía đông.
- Tường phía bắc các phòng là tường thấp 0,8 u, không cần dither vách cao trong trạm.
gd-ux chép vào `ux-ui.md`, thêm key cho nút Xem bản đồ chuyến và Ping của khối Chờ nhóm. Khung Figma Wireframe MVP vẽ lại theo hai SVG này.

## 2026-11-23 - Teardown Dave the Diver (đợt 12, GD-064)
Lead: "Làm tiếp Teardown Dave the Diver".
- Sheet riêng "Teardown - Dave the Diver" (id 1JSE_C8ixTcDwE3d0BXXu6DnGsYoa88HP9P1_YuRwJxU), cùng thư mục Sheet GDD. Tab Overview, 9 tab trùng tiêu đề mục Phần II, tab Sources. Nguồn ở `projects/game-moi/teardown/`, cổng `tools/kiem-teardown.mjs`, gộp nguồn bằng `--nguon`.
- Mỗi cơ chế Dave chỉ mổ ở một tab nhà, tab khác chỉ giữ góc riêng của hệ thống tab đó hoặc trỏ sang tab nhà (GDM quyết khi QA bắt trùng).
- Cột Ảnh chờ người chơi Dave chụp theo cột Ảnh cần chụp.

## 2026-11-23 - Thoát giữa chuyến vẫn tính là một chuyến
Teardown Dave (tab Co-op and Saving) lộ kẽ hở: chơi một mình hoặc host thoát game khi sắp Ngạt thì mất túi nhưng chuyến dở không tính vào hạn 2 chuyến, nạp lại ra đúng bố cục cũ, nên đi lại chuyến đó miễn phí với map đã biết. GDM đề xuất tính chuyến dở là một chuyến. Lead chọn "Tính là một chuyến".
- Khi cả nhóm qua cửa khí ra chuyến, game ghi số chuyến đã dùng vào file lưu (ghi nhanh, không phải điểm lưu đầy đủ). Thoát giữa chuyến thì vào lại ở điểm lưu sau chuyến trước, đồ nhặt trong chuyến dở mất, chuyến dở vẫn trừ vào hạn 2 chuyến của ngày, chuyến kế dùng số thứ tự kế nên bố cục khác.
- Khách rời giữa chuyến giữ luật cũ: tính như bị kéo về, giữ 1 món ghim (C10).
- Sửa cùng lúc: khung K23, `ky-thuat.md` luật 18, `nguoi-choi.md`, `ux-ui.md` luật 23 và chuỗi xác nhận thoát, `map.md`, Doc II.1 và II.8, các tab Sheet nhắc luật này, Teardown.


## 2026-11-23 - Demo màn hình The Novent

Lead yêu cầu tạo art và asset mới để dựng các màn hình trong game từ Figma, rồi nối thành luồng trình diễn tương tác. Bản web nằm tại `tools/prototype/game-demo/index.html`. Luồng mẫu chạy trong một ngày đã có ca cảng tại Ember. Nút Chọn cảnh mở dữ liệu trình diễn riêng để xem một đoạn mà không thay đổi bản lưu. Phòng co-op, điều kiện sửa khoang và đơn chế trong demo dùng dữ liệu mẫu.

## 2026-11-23 - UI game theo tham chiếu WarFront Demo

Lead muốn UI demo Figma có cách trình bày như game PC và lấy bản WarFront Demo trên Steam làm mốc chất lượng. Đã chỉnh trang `The Novent / Demo màn hình`: màn chuẩn bị chiếm toàn khung, mỗi bước có một hành động chính, HUD bay bám mép, ca cảng chỉ nhấn thùng và cửa neo đang thao tác. Màu, ký hiệu và art dùng hệ hình ảnh của Ember. Đây là hướng trình bày của prototype Figma, các thông số và luật vẫn lấy từ tài liệu dự án.

[Figma Present](https://www.figma.com/proto/rwemYZkNuUXZKONbA2c2EW/The-Novent?node-id=37-184&page-id=37%3A110&starting-point-node-id=37%3A184&scaling=scale-down)

## 2026-11-23 - Hướng hình ảnh gameplay ngoài không gian

Lead yêu cầu môi trường 3D, đồ họa 2.5D, camera top-down nghiêng 45° cho ảnh demo gameplay. Sau khi xem cảnh thu hồi vật liệu cạnh xác tàu và cảnh Noor bay giữa bãi vỡ, Lead chốt: “Oke tôi muốn dùng như này”.

- Hai ảnh duyệt làm mẫu cho cảnh bay ở Dải Gần: [Thu hồi cạnh xác tàu](art/gameplay-dai-gan-thu-hoi.png) và [Bay giữa bãi vỡ](art/gameplay-dai-gan-bai-vo.png).
- Vật cản, đường bay và Driftlife cần đọc rõ ở cùng góc camera. Dữ liệu mặt phẳng bay và điều khiển dùng luật hiện hành. Phê duyệt này áp dụng cho hình ảnh ngoài không gian.

## 2026-11-23 - Gộp nhánh codex-cty vào main

Ba mục ngay trên (Demo màn hình, UI theo WarFront, Hướng hình ảnh ngoài không gian) đến từ nhánh codex-cty. Mục Hướng hình ảnh viết trong trạm vẫn dùng mặt cắt ngang và gọi vùng 1 là Dải Gần. Hai điểm này đã bị thay bởi mục "Art: không gian 3D, đồ họa 2.5D, góc nhìn top-down 45 độ" (Lead: "Chuyển hết sang top-down") và mục đổi tên vùng thành Vành đai ngoài. Khi gộp, AGENTS.md, khung, `so-hien-hanh.md`, `map.md`, chương đề xuất giữ bản main. Hai ảnh mẫu cảnh bay Lead duyệt được thêm vào khung mục 13. Demo `tools/prototype/wireframe/` và `tools/prototype/game-demo/` còn dùng chữ cũ (ca cảng, Dải Gần), chưa sửa.

## 2026-11-25 - Làm rõ phạm vi MVP, tab Assets có cột Phiên bản và Priority

Lead: "Clear thông tin cho bản MVP trong GDD, Danh sách Assets cần thêm cột Prioriti để biết mức độ Ưu tiên cho các task".

- Phạm vi MVP không đổi, chỉ ghi đích danh: khung mục 12 thành bảng (map, người vớt, 8 khoang, giờ giao thương, 4 loài Driftlife, boss Scrapmaw, 3 hazard, co-op 2 người), OVERVIEW PROJECT SCOPE và `so-hien-hanh.md` theo cùng nội dung. "3 đến 4 loài Driftlife" thành 4 loài đúng như Enemy.
- Tab Assets: kéo bản Sheet về trước (Sheet có thêm 5 dòng VFX người chơi từ `nguoi-choi.md` mà repo chưa có, nay 96 dòng). Bỏ tiền tố [MVP] trong tên, thêm cột Phiên bản (MVP, Sau MVP) và Priority (danh sách chọn): 1 - Cao nhất là vòng lõi chơi thử, 2 - Cao là trọn một ngày, 3 - Trung bình là trọn chương 1, 4 - Thấp là Sau MVP. Mức đặt cho từng dòng là GDM tự quyết (thẩm quyền ưu tiên), Lead đổi được trên Sheet.
- Priority ghi bằng chữ, không ghi P1 tới P4, vì `kiem-de-doc.mjs` coi P1 là mã.

## 2026-11-25 - Cột Phiên bản cho mọi tab nội dung

Lead: "Có, thêm cột" (cột nhãn MVP riêng cho các tab còn ghi nhãn lẫn trong chữ).

- 18 tab thêm cột `Phiên bản` ở cuối: ITEM LIST, Salvage, Recipe, Shop, Upgrade, PROCESSING, Balance Sheet, Enemy, Customer, Zone, Player, GAME STORY, CORE LOOP, Day, Tutorials, WIREFRAME, MVP Criteria Checklist, Event Tracking. Assets đã có từ trước. Giá trị: `MVP`, `Sau MVP`, `MVP một phần` (hàng có cả hai phần, chữ trong hàng nói phần nào). Nhãn trong chữ giữ nguyên vì `sinh-codex.mjs` đang đọc.
- Không thêm: OVERVIEW, TRACKING (không phải nội dung), ECONOMIC (sim sinh theo ngày, chương 1 là MVP).
- Cột đặt ở cuối để không lệch chỉ số cột của tool. GAME STORY có nhiều bảng con: chữ `Phiên bản` nằm ở mỗi hàng header bảng con, tiêu đề mục và hàng trống để trống.
- Nhãn gán bằng máy từ nhãn có sẵn trong chữ, rồi 3 subagent soát và tự định hàng thiếu theo khung mục 12 và GDD hệ thống (brief `briefs/2026-11-25-cot-phien-ban.md`). GDM đổi 4 hàng Balance Sheet tham số dùng chung cả game sang `MVP một phần` cho khớp Upgrade.
- Cổng máy: `kiem-de-doc.mjs` báo tab nội dung thiếu cột và hàng dữ liệu có giá trị ngoài 3 giá trị trên. Thêm hàng mới vào các tab này phải ghi Phiên bản.
- `xuat-event-tracking.mjs` có thêm cột, nhưng TSV Event Tracking là bản sửa tay đã lệch script từ trước (DECISIONS dòng 258), `--kiem` vẫn báo LỆCH như cũ.

## 2026-11-25 - Priority tab Assets đổi sang chữ tiếng Anh, có màu

Lead: "không đánh số mà đánh là Highest High Medium và Low thêm màu cho các drop down này". Thay "1 - Cao nhất, 2 - Cao, 3 - Trung bình, 4 - Thấp" bằng Highest, High, Medium, Low (nghĩa từng mức giữ nguyên). Màu là màu chip của danh sách chọn, kiểu hiển thị Khối (Lead: "để nó như này chứ ko phải màu nền"): Highest đỏ đậm, High cam nhạt, Medium vàng nhạt, Low xanh nhạt. API Sheets không đặt được màu chip, phải đặt trên giao diện Dữ liệu > Xác thực dữ liệu, quy tắc áp cho Assets!D3:D98.

## 2026-11-25 - Sửa định dạng từng tab Sheet GDD theo khuôn indie

Lead: "Sửa từng Sheet tab một". GDM rà 25 tab, lệch chính: tiêu đề dòng 1 chưa gộp đúng bề rộng bảng (ECONOMIC căn trái), header dòng 2 không wrap, cột STT lúc căn phải lúc căn giữa, cột Phiên bản mới thêm chưa có viền, ô gộp khối Task lệch dòng ở Recipe sau các lần dán chữ thuần, GAME STORY kẻ một khung chung cả dòng trống giữa các mục. Tab Ref (danh bạ, link) Lead tự thêm, định dạng tay theo khuôn và sửa Sđt mất số 0 đầu.
Hệ quả: `tools/dinh-dang-sheet.mjs` thêm dòng tiêu đề, header, cột STT, khung riêng từng mục cho tab nhiều mục, tham số chọn tab. Đã chạy cho 22 tab (trừ OVERVIEW giữ định dạng tay), `doi-chieu-sheet` 23 tab KHỚP sau gộp ô. Màu tab, độ rộng cột, chip Priority của Assets giữ nguyên.

## 2026-11-25 - Tab WIREFRAME gắn ảnh khung Figma ở cột Ref 1

Lead: "Gắn ảnh ref vào Sheet Wireframe". Ref 1 của 28 màn MVP là ảnh khung trang Wireframe MVP trên Figma, xuất PNG 1280x720 vào `ux/wireframe-png/`, hiện trong ô bằng `=IMAGE()` trỏ link raw GitHub theo commit `24cae39` (repo public, link không đổi khi nhánh đổi). Ref 2 gộp chỗ đọc `ux-ui.md` và ghi chú khung. Động cơ chính dùng chung khung với Sửa khoang, Kết chuyến dùng chung với Bị kéo về, HUD bay ghi thêm khung khi đánh boss. Nghiên cứu và Khoang sinh quyển là Sau MVP, chưa có khung. Cột Ref 1 rộng 320 px, dòng có ảnh cao 190 px.
Hệ quả: `ux/gan-anh-wireframe.mjs <sha>` sinh lại hai cột khi Figma đổi khung. `doi-chieu-sheet` coi ô `=IMAGE(` khớp với ô CSV trống, `kiem-de-doc` bỏ qua ô ảnh, `dinh-dang-sheet` giữ dòng có ảnh cao 190 px. `ux/xuat-sheet.mjs` đã cũ so với TSV WIREFRAME hiện hành (thiếu STT, Phiên bản), không chạy lại để khỏi ghi đè.

## 2026-11-25 - Tab Tutorials gắn ảnh khung màn ở cột Ref 1

Lead: "Gắn ảnh ref vào tab Tutorials". Ref 1 của 37 bước là ảnh khung màn nơi bước đó hiện, dùng lại ảnh trong `ux/wireframe-png/` (commit `24cae39`). Chèn cột Ref 2 trước Phiên bản, chuyển chỗ đọc tài liệu từ Ref 1 cũ sang. Ghép màn: HUD bay 18 bước, HUD giờ giao thương 4, Trạm mặt bằng 2, Bảng tàu và danh mục bán 2, còn lại mỗi màn 1 bước (Cửa khí, Túi đồ, Sửa khoang, Xưởng, Ngạt, Tổng kết giao thương, Nâng cấp, Shop, Sổ tay, Cảnh tỉnh dậy, Bản đồ chuyến). Bảng ghép nằm trong `ux/gan-anh-tutorials.mjs`.
Hệ quả: thêm bước tutorial mới thì ghi màn của nó vào bảng ghép trong script, script dừng khi có bước chưa ghép. Cột Ref 1 rộng 320 px, dòng cao 190 px. doi-chieu Tutorials KHỚP, kiem-de-doc ĐẠT.

## 2026-11-25 - Đội hình bốn nhân vật người chơi

Lead: "4 người chơi này như nhau trước nhé, không có vai trò riêng hay kĩ năng đặc biệt, viết mô tả bối cảnh giúp dễ dàng trong việc thiết kế Assets ấy. Tôi muốn có một nhân vật chính là người Việt Nam. Có 2 nam 2 nữ không da màu."

- PC-1 đến PC-4 ngang nhau về luật: cùng chỉ số, cùng kỹ năng, không vai trò riêng. Phần tính cách và nghề cũ (GD-079) chỉ là mô tả bối cảnh để art dựng asset, không đồ vật hay thói quen nào được gợi một vai gameplay (ví dụ hộp y tế gợi người chữa).
- Nhân vật chính là PC-1, hồ sơ mặc định khi chơi đơn và là người truyện gọi tên, đổi thành người Việt Nam.
- Đội hình: 2 nam, 2 nữ, không nhân vật da màu.
- Lead sửa cùng ngày: "PC-1 là nhân vật nam chính". PC-1 là nam người Việt, thay Noor Haddad. GDM tự quyết (Lead đổi được) để giữ 2 nam 2 nữ: PC-4 thay Tariq Bello bằng một nữ không da màu, bỏ râu ở hồ sơ PC-4. Jonas Weber và Mei Tanaka giữ nguyên. Tên PC-1 không trùng họ Trần với Linh Tran (RS-2).
- Hệ quả: đổi tên ở cot-truyen.md, GAME STORY, ho-so-nhan-vat.md, Player, MVP Criteria Checklist, Book. File QA cũ và DECISIONS cũ giữ nguyên làm lịch sử. Ảnh cảnh bay đã duyệt 2026-11-23 ghi "Noor" vẫn dùng được vì mặt không thấy qua mũ.
- Lead đặt tên PC-1: "tên là Nguyễn Việt" (thay tên gd-story đề xuất Lê Quốc Bảo). Tên gọi ngắn trong truyện là Việt.
- Lead xem concept 4 PC do GPT vẽ: "PC-4 đô con quá, cô ấy là phụ nữ mà". PC-4 Niamh đổi sang dáng cao và mảnh, vai hẹp, giữ chiều cao 1,2 u. Bỏ "vai rất rộng" ở silhouette và nét mặt (ho-so-nhan-vat.md 2b.1, cot-truyen.md bảng tính cách).
- 2026-11-26, Lead: "khi chết thì cho đóng hòm hết", chốt "Đổi sang hòm". Bỏ 4 vật để lại trên buồng tắt (sổ, kính, thú bông, găng). Buồng của preset không ai chọn đóng nắp thành hòm có biển tên, một asset dùng chung (CHR-PROP-HOM, Assets STT 11), giữ 4 dòng SO_BUONG khi bấm vào hòm. Concept 4 PC đã xóa vật ở góc.

## 2026-11-26 - Wiki thông tin game

Lead: "Dựng một trang web để lưu trữ thông tin hồ sơ tất cả các nhân vật trong game, sau này mở rộng ra các loài Driftlife, item".

- Wiki ở `wiki/index.html`, sinh từ GDD bằng `tools/xuat-wiki.mjs`, không phải bản thứ hai của luật. Bản đầu có 21 nhân vật (PC 4, người vớt 5, thương nhân 5, The Wardens 2, người phụ 5), lấy từ `ho-so-nhan-vat.md` mục 2b và bảng tính cách PC ở `cot-truyen.md`.
- GDM tự quyết (Lead đổi được): trang là file tĩnh trong repo, chưa đăng lên mạng. Driftlife và item chưa làm, chờ Lead mở. Ảnh chỉ có 4 PC (concept GPT), nhân vật khác hiện chữ cái đầu trên màu nhận diện.
- Lead: "Làm Driftlife và item". Thêm tab Driftlife (24: 15 loài, 4 đơn vị The Wardens, 5 boss) từ `combat-driftlife.md` và bảng loài ở `vat-pham.md`, tab Vật phẩm (232: 155 vật phẩm, 63 công thức, 14 điểm khai thác) từ `vat-pham.md`. GDM tự quyết: công thức và điểm khai thác vào tab Vật phẩm để mã trong cột Nguồn nhận, Nguồn tiêu bấm được. Nâng cấp bậc (UPG) chưa đưa vào.
- Sửa `ho-so-nhan-vat.md` hay bảng tính cách PC thì chạy lại `node projects/game-moi/tools/xuat-wiki.mjs`. Cổng: `xuat-wiki.mjs --kiem`, selftest có phép kiểm ghép bảng.
- Lead: "Sử dụng thư viện thiết kế web hiện đại để sửa cho wiki đẹp hơn". GDM chọn Tailwind CSS 4 và daisyUI 5 (nạp qua CDN, ghim bản), theme sáng tối riêng nhấn cam Ember, font Be Vietnam Pro. Đổi lại wiki cần mạng ở lần mở đầu.

## 2026-11-26 - Bốn PC theo khung 4 vai tâm lý

Lead gửi khung 4 hình mẫu tính cách (CN, Disney), hình học cơ bản và tương phản chiều cao: "Về nhân vật hãy tham khảo những yếu tố này và nghiên cứu về chúng". GDM nghiên cứu và trình `de-xuat-4-pc-vai-tam-ly.md`. Lead: "Duyệt, sửa GDD", rồi "Update vào GDD, rồi giao GPT gen thử nhé".

- Việt Người truyền lửa (khối tròn, 1,0 u), Jonas Chỗ dựa (khối vuông, 1,1 u, vai và tay to), Mei Cây hài (khối tròn phóng đại, 0,9 u, đầu to), Niamh Bộ não (khối tam giác, 1,2 u, rất cao gầy).
- Vai chỉ là hình, idle, biểu cảm, mô tả preset. Bốn PC vẫn cùng chỉ số, cùng kỹ năng, cùng va chạm 0,4 u. Tên, slot, màu, tuổi giữ nguyên. Hình slot ○ △ □ ◇ là icon UI, tách khỏi hình khối thân.
- Luật 4 đổi: chung bộ xương và clip, mỗi preset chỉnh riêng tỉ lệ đầu, vai, hông, tay, chân 0,8 đến 1,25 lần. Số khởi điểm ở bảng Tỉ lệ preset, artist thử 3 clip (Mang thùng, Kéo vật, Ngạt) trên cả 4 preset trước khi vẽ hết.
- Chưa làm: áp cùng lăng kính cho 5 người vớt (họ có lời thoại, khung phát huy đủ), chờ Lead mở.
- Lead xem concept bản 2, gửi ảnh mẫu 4 nhân vật dáng chắc: "kiểu như này đẹp mà, người kiểu kia dài ngoằng ấy". Tỉ lệ chung cả dàn nhân loại đổi sang dáng chắc khoảng 4,5 đầu, bàn tay và giày to, đồ dày có vết mòn. Niamh vẫn cao nhất (1,2 u) nhưng tỉ lệ thường, bỏ chân tay dài. Ảnh mẫu lưu ở `art/C/05-nhan-vat/ref-ti-le-lead.webp`.
- Lead xem concept bản 3 (vẽ theo ảnh mẫu): "giờ thì người bị to quá béo béo". Tỉ lệ chung chốt ở giữa: khoảng 5,5 đầu, thân gọn khỏe, bàn tay và giày cỡ thường. Giữ chất vẽ của ảnh mẫu (nét mực, vết vá, bẩn, màu ấm).
- Lead xem bảng so dáng bản 4: "nữ dáng người cao nhưng đừng để nó cao hơn mấy thằng đàn ông chứ". Niamh từ 1,2 u xuống 0,98 u, giữ dáng cao mảnh. Thứ tự chiều cao: Jonas 1,1, Việt 1,0, Niamh 0,98, Mei 0,9. PC nữ không cao hơn PC nam.
- Lead: "Public web", rồi "Tôi muốn public web cơ", "Cho đẩy và bật". Wiki đăng công khai bằng GitHub Pages ở https://huycv18.github.io/DATN-SP27/, chạy từ nhánh `gh-pages` (chỉ chứa bản dựng của `xuat-wiki.mjs --pages`). Bản Artifact claude.ai vẫn giữ, mặc định riêng tư. Đẩy lại `gh-pages` khi wiki đổi vẫn cần Lead cho push.

## 2026-11-27 - Giao diện wiki The Novent

Lead yêu cầu rà lại giao diện wiki theo [unslop](https://github.com/heydamir/unslop) của Damir Sokolovsky. GDM chọn bố cục sổ tra cứu trên trạm, dùng cam Ember cho mục đang chọn và concept nhân vật làm điểm nhấn. Giữ bộ lọc, link theo mã và ảnh hiện có. Tìm kiếm nhận cả chữ có dấu và không dấu.

Lead yêu cầu giản lược thông tin wiki. GDM chốt xuất các trường phục vụ tra cứu, bỏ bảng art, thông số sim, ghi chú nội bộ và thông tin lặp. Vai trò nhân vật, cách gặp và đối phó Driftlife, công thức, nguồn nhận và công dụng vật phẩm lấy từ GDD. Một số vai truyện được tóm tắt để bỏ chi tiết diễn biến.

## 2026-12-20 - Camera isometric kiểu Hades 2, nhân vật bay lơ lửng ngoài không gian

Lead, khi xem ảnh demo gameplay: "game là đồ hoạ isometric và trông nó như góc cam của Hades 2 ấy, nhưng mà các nhân vật bay ngoài không gian cơ chứ ko phải là đứng ở trong không gian".
Thay dòng camera của mục 2026-11-23 (top-down 45 độ, không xoay). Vẫn giữ: Unity dựng cảnh 3D, mọi asset 2D, orthographic, camera cố định không cho người chơi xoay.
Số tạm theo `art/art-style-chung.md` mục 9 tới khi gd-tech đo trên build: Rotation (45, 45, 0), orthographic, nhân vật cao 1 u là 108 px ở Zmin, ô sàn 1 u là hình thoi 153 x 108 px, đĩa trên mặt phẳng nén 0,71.
Ngoài không gian: nhân vật, Driftlife và mảnh vỡ là vật bay lơ lửng, tư thế bay nghiêng theo hướng đi, không tư thế đứng, không bóng đổ trên sàn. Luật chơi vẫn trên một mặt phẳng 8 hướng (K, `map.md`), chỉ đổi cách thể hiện.
Hệ quả: camera concept của artist và luật Lead nay trùng nhau. Phải sửa theo: `gdd/he-thong/ky-thuat.md` mục 2.6 và 2.7 (camera, sprite đứng, bóng giả luật 36), `map.md` (trục màn hình), `nguoi-choi.md` (điều khiển 8 hướng theo trục màn hình), `ux-ui.md` (HUD, chỉ báo mép), `so-hien-hanh.md` dòng Art, `CLAUDE.md` gốc dòng Art, `art/CLAUDE.md` dòng "Đang khác Lead" (Art Leader sửa). Ảnh demo `demo-gameplay/` dựng lại theo camera này.
Cùng ngày Lead xem ảnh: "Nó không có chiều sâu, ko biết tham chiếu của nhân vật ra sao với không gian vũ trụ như này". GDM đề xuất, chờ Lead xem: cảnh ngoài không gian có 3 lớp (tiền cảnh y +3 u, lớp chơi y 0, tầng xác tàu mẹ y khoảng -2,2 u có khe nhìn xuống vực), vật bay đổ bóng xuống tầng xác, người chơi có vạch thả và vòng màu slot ở tầm bay. Như vậy luật 36 bóng giả của `ky-thuat.md` giữ lại dưới dạng bóng rơi xuống tầng xác, không bỏ. Chi tiết `demo-gameplay/spec-canh-bay-ngoai.md` mục 8.
Sau đó Lead: "Chúng ta cùng đặt nhân vật trong một không gian 3 chiều... các vật thể trôi nổi xa gần thì bóng cũng thay đổi kích thước... tạo ra chiều sâu", "không mặc định là 5 lớp, đề xuất sao cho nó hoàn chỉnh", và "Lớp 0 sẽ che đi nhân vật hoặc tầm nhìn đó nhé". Đề xuất GDM, chờ Lead chốt: `demo-gameplay/de-xuat-he-thong-lop-sau.md` (4 lớp nội dung cộng nền trời, chỉ lớp 1 có luật chơi, bóng theo khoảng cách tới mặt nhận trong 5 u, lớp 0 che thật nhưng người chơi hiện viền và vùng báo đòn vẽ đè lên). Ý lớp 0 che thật là lời Lead, thay luật 40 tự cắt hình cho lớp 0.
**Chốt.** Lead 2026-12-20: "Chốt, đưa vào GDD". Hệ thống lớp sâu ở `demo-gameplay/de-xuat-he-thong-lop-sau.md` thành luật (L), số trong đó là số tạm đo lại trên build. Đợt sửa GDD: `briefs/dot11-camera-isometric-lop-sau.md`.
Lead xem ảnh v5: "không chỉ có mỗi các mảnh vỡ tàu tôi muốn môi trường cần đa dạng hơn nữa, chúng có những mảng thiên thạch trôi nổi, to nhỏ khác nhau, và cần phải xem kĩ vì thôi không muốn các phần vật thể ở các lớp dưới nổi quá làm ảnh hưởng tới sự tập trung của User dễ làm rối và mỏi mắt. Thêm các sinh vật số ở cả tầng trên dưới nhưng cũng như trên chúng nên làm nhoè, mờ hay gì đó để tránh quá nổi." GDM hiểu "sinh vật số" là sinh vật sống. Hệ quả: thêm thiên thạch to nhỏ ở mọi lớp (lớp 1 là vật cản hoặc mỏ, lớp 2 tới 4 trang trí), sinh vật cảnh ở lớp 0 và lớp 2 tới 4 (bóng đen nhòe, không màu Driftlife, không tương tác), và luật nén thị giác lớp sâu có trần đo được. Chi tiết `demo-gameplay/de-xuat-he-thong-lop-sau.md` mục 2c, 2d.
Lead chốt hướng hàng quầy tới cửa neo trong cảng: "Ngang màn như UI-40". Hàng chạy theo đường chéo (+X, -Z) của lưới isometric, nằm ngang màn (14,03 u ra 1515 px, lề 202 px mỗi bên), giữ đúng UI-40 đã duyệt. Khung dọc cảng còn 14,1 u nên không cần dời tâm camera. Đổi lại tường cánh cảng cắt chéo ô lưới XZ: art và dev dựng sàn cánh cảng không theo tile ô vuông XZ (log GDM 124).

## 2026-12-20 - Sơ cứu thay Chia Oxy làm cách cứu người Ngạt

Khi dán Sheet đợt 11, GDM thấy 8 tab trên Sheet (Player, Assets, CORE LOOP, Event Tracking, MVP Criteria Checklist, Tutorials, WIREFRAME, AUDIO ASSETS LIST) có luật Sơ cứu mà repo không có ở nhánh hay commit nào: luật được sửa thẳng trên Sheet. Lead: "Kéo Sơ cứu về repo".
Luật (nguyên văn tab Player): đồng đội đang Ngạt trong tầm 1,5 u, giữ F 3 giây (thắng Kích Recall, dưới 60 Oxy thì F rơi về Kích Recall), người cứu cần từ 60 Oxy. Xong thì người Ngạt nhận đúng nửa Oxy người cứu lúc bắt đầu giữ, người cứu còn nửa đó trừ hao 3 giây, người Ngạt sang Được cứu. Đồng hồ Ngạt và Oxy người cứu chạy bình thường, hết giờ giữa lúc giữ thì Bị kéo về, không chia Oxy. Hủy khi thả phím, rời tầm, trúng đòn, Lướt. Mỗi người Ngạt một người cứu. Chia Oxy (V) chỉ còn cho đồng đội còn tỉnh.
Thay: luật cũ giữ V Chia Oxy để cứu, đồng hồ Ngạt dừng, đủ 30 Oxy thì thoát Ngạt.
Hệ quả: 8 TSV đã gộp từ Sheet (giữ thay đổi đợt 11 ở các ô cả hai cùng sửa). Phải lan sang `nguoi-choi.md`, `ux-ui.md`, `ky-thuat.md` (sự kiện player_first_aid_start, _end), sim chuyến (`oxyThoatNgat`), `00-khung-game.md` C6 (GDM đã sửa). Đợt: `briefs/dot12-so-cuu.md`.

## 2026-12-23 - Gói bàn giao 22/12 là nguồn thiết kế hiện hành (đợt 14)

Lead gửi `The-Novent-Full-Handover-2026-12-22.zip` và giao GDM cập nhật toàn bộ Design Document. Khi GDM hỏi về các chỗ gói lệch với repo, Lead trả lời: "Dùng theo tài liệu ko theo repo vào GDD hiện tại cứ follow theo tài liệu mà tôi gửi trên là được vì cái đó tôi đã clear và chốt".
Hệ quả: mọi quyết định trước ngày này mà trái `config/DecisionRegister.csv` thì hết hiệu lực. Trong đó có Sơ cứu (chốt 2026-12-20), giờ giao thương đóng thùng và bơm khí (2026-11-20), túi tính Khối, lưới và lồng bắt sinh vật, tối đa 2 chuyến mỗi ngày, hai cách kết trận Scrapmaw.
Lớp sâu theo D-MAP-01 phương án B, che khuất có kiểm soát. Bản ghi này không có trong ZIP, GDM lấy từ Google Sheet Master Config ngày 22/12.
Nguồn chép vào repo: `nguon/goi-2212/` (tài liệu gốc) và `config/` (sổ quyết định, TBD, validation, giá trị tham chiếu, đặc tả config, Visual Depth).
Phân vai giữa Sheet GDD và Sheet Master Config: lúc đó chưa có lời Lead, sau được duyệt cùng ngày thành D-GDD-08 (mục dưới).
Kết quả sim cũ hết hiệu lực vì luật đổi (P-GDM-06).
Giữ từ repo vì gói không đổi: USP bản Lead 2026-11-23, bối cảnh và cốt truyện 5 chương, hồ sơ nhân vật, camera isometric.

GDM chốt thêm trong lúc soát chéo, nhãn PROPOSED (P-GDM-08 đến 14, chi tiết ở `config/DecisionRegister.csv`): ô cất thành phẩm cạnh quầy, chỉ phạt RP khi đã nhận dịch vụ rồi để hết giờ, mốc ngừng nhận đơn, pha Sáng không có nút bỏ qua, TA02 có từ phiên thường đầu tiên, đơn hướng dẫn được cấp đủ nguyên liệu, thoát game giữa phiên bán vẫn tính đã dùng pha Tối.

### 2026-12-23 - Lead duyệt cả 11 đề xuất của đợt 14

Lead nói "Duyệt hết" cho 11 mục ở `production/reports/2026-12-23-cap-nhat-design-document.md` mục 5. Ghi thành D-GDD-01 đến D-GDD-09 trong `config/DecisionRegister.csv`. P-GDM-01 đến 14, D-EXP-05, 50, 55 chuyển sang LOCKED. Phần phân vai hai Sheet nay đã chốt (D-GDD-08). Con số nằm trong các mã này vẫn là số thử.

### 2026-12-23 - Bộ số thử chương 1 và sim (GD-087, P-GDM-15)

- Số chương 1 nằm ở một chỗ: `config/chuong-1/` (16 CSV). `tools/dong-bo-chuong-1.mjs` chép sang bảng GDD và tab Recipe, Salvage, ITEM LIST, Shop. Sửa số ở CSV, không sửa ở GDD.
- Mọi số mới là PROPOSED. Lead mới duyệt hướng (D-GDD-01, 02, 05), chưa duyệt từng con số.
- Khác số của gói, GDM tự quyết để đạt mục tiêu của gói: mật độ tài nguyên Vành đai ngoài 40% xuống 25% và Driftlife 40% xuống 35% (túi đầy quá sớm), bảng rơi SLV-104, giây chế 7 đến 20 (dải 3 đến 8 làm máy luôn rảnh), Suit cấp 1 giảm 10% thay 5%.
- Sim đạt thời lượng 93 đến 113 phút cho người trung bình. Chưa đạt: phần ngoài trời 45 đến 54% so với khoảng 60%, chuyến 3,6 đến 4,0 phút khi chưa nâng cấp, người tham thất bại 11% so với 15 đến 40%, người giỏi 81 phút, người mới mua thêm Oxy 126 phút. Giữ nguyên, không ép số khi chưa có playtest.
- Tether cấp 3 đến 5 của gói (5, 7, 9) trái D-GDD-01, để lại cho chương 2.
- QA độc lập trả lại một vòng. Đã sửa: Arc Eel 34 giây chế làm mất gần nửa doanh thu nên còn 20 giây, rút đều phẩm cấp đúng D-GDD-03, Tether cấp 2 giữ nhịp bắn 0,8 giây đúng D-GDD-01 (gói ghi 0,75), giá trị enum theo FieldRegistry.

### 2026-12-23 - Nhân vật MVP và trang phục theo tranh mới (Lead chốt ở phiên Art)

- Preset thứ hai của MVP là Niamh, thay Jonas (Lead: "Niamh"). Jonas và Mei là Sau MVP.
- Đồ mặc trong trạm lấy màu slot làm màu chính, thay xám than. Đồ ngoài không gian là bộ EVA trắng có mảng màu slot (Lead: "Theo tranh mới").
- Đồ sạch, không mòn, vá, bẩn. Art Leader đọc từ board style Lead gửi ("đây là style Art mà chúng ta sẽ đi theo"), Lead chưa nói riêng câu này.
- Hệ quả GDM tự quyết: người vào sau lấy preset trống đầu tiên theo thứ tự Việt, Niamh, Jonas, Mei, thay cho "slot trống thấp nhất". Màu, ký hiệu và số slot của từng người giữ nguyên, nên MVP dùng Slot 1 và Slot 4.
- Nguồn bàn giao: `art/projects/the-novent/ban-giao-gdm-2026-12-23.md`. Việc sửa GDD: GD-092.

### 2026-12-23 - Greybox có hình nền và object thật, chưa có sinh vật

- Lead: "tôi cần dựng Background bối cảnh và Map vì thế cần xác định Gray box có thể đẹp kha khá. có đủ được object khác trước mắt chưa cần sinh vật sống. Hãy lên list Object và bàn giao cho Art Lead sản xuất".
- Thay giới hạn "không làm art" của greybox web ở đợt 16. Sinh vật, NPC vẫn để khối.
- GDM hiểu phạm vi là map ngoài không gian trước (Vành đai ngoài, Ember nhìn từ ngoài), Station Cinder sau. Nội thất Ember chưa tính.
- Việc: GD-093 danh sách object, GD-094 nạp hình vào bản web.
- Lead nói ở phiên Tech Lead cùng ngày: "Oke dựng greybox cho các đủ các map luôn nhé". Greybox web làm đủ ba mốc, gồm cả ghép map theo seed. Hết câu hỏi có dựng mốc 3 trên web không.
- Lead cho commit ảnh art của map vào repo công khai này (GDM hỏi "Cho commit ảnh art của map vào repo công khai này không?", Lead: "Cho commit"). Áp cho hình do nhóm làm, để ở `greybox-web/anh/`. Board ref của họa sĩ khác vẫn không đưa vào repo. Push vẫn chờ Lead bảo.

### 2026-12-23 - Rìa map ngoài không gian là khoảng mở, thử trên greybox

- Lead: "đối với các Map có bối cảnh là ngoài không gian thì điều gì giới hạn phạm vi di chuyển ? vì nếu giới hạn bao quanh nhân vật như hiện tại thì ko khác gì nhân vật trong bên trong 1 không gian nào cả". GDM đề xuất bỏ tường tàng hình ở rìa, thay bằng khoảng trống rồi dòng mảnh vỡ đẩy ngược về. Lead: "Duyệt, thử ngay".
- Mới duyệt để thử. Luật trong `map.md` 2.1 điểm 7 (REFERENCE) và 6.4 giữ nguyên tới khi Lead bay thử và chốt.
- Giữ Rạn vụn phía đông (chặn dải chương 2) và tường trong Station Cinder.
- Oxy không dùng làm giới hạn: 330 Oxy ở 6 u/s bay được khoảng 1.980 u, map chỉ 160 x 72 u.
- Việc: GD-095, `briefs/dot18-ria-map-mo.md`.

### 2026-12-23 - Art làm nhân vật trước, map sau

- Lead nói ở phiên Art Lead: "Bạn hãy định hình Style Art, sản xuất cho tôi nhân vật trước đã". Art làm Việt và Niamh trước. Map chỉ làm ba hình thử (ART-17), danh sách object GD-093 xếp lịch sau khi Lead duyệt nhân vật.

### 2026-12-23 - Greybox web chơi một mình được trọn chương 1

- Lead nói ở phiên Tech Lead: "Oke tôi cần Greybox này có thể có được các tính năng cơ bản, đủ đề chơi 1 mình đã. giúp tôi thêm tính năng trước". Tech Lead báo thêm lời Lead: "Thêm tính năng camera để có thể setup được góc quan sát".
- Thay giới hạn "không làm combat, AI, kinh tế, cảng, lưu game" của đợt 16. Vẫn không làm co-op, âm thanh, nội dung ngoài chương 1.
- Cách chia đợt A, B, C là của Tech Lead, Lead chưa duyệt từng mục. Góc camera của game vẫn (45, 45, 0) LOCKED, chỉnh góc chỉ là công cụ xem.
- GDM duyệt chỗ đơn giản hóa: trạm dạng menu, ba dịch vụ tàu gộp một thao tác nhưng giữ quyền từ chối và luật đồng hồ G35, G36, đi đêm tạm dùng bảng ban ngày. Không dùng bản web để kết luận về đi lại trong trạm và Night Expedition.
- Lead chốt làm liền ba đợt A, B, C (GDM đề nghị dừng chơi thử sau đợt A, Lead: "Làm liền ba đợt"). gd-qa chấm từng đợt song song, Dev không chờ.

### 2026-12-23 - Duyệt hướng hình của map

- Lead xem ba hình thử ART-17 trong greybox web, duyệt hướng này cho map, yêu cầu sửa: "Được, xác tàu vỡ hơn". Thiên thạch giữ nguyên. Hai tấm xác tàu ENV-03 vẽ thêm vết rách, tấm bong, mảng thủng, rồi Lead xem lại.
- Chỉ duyệt hướng hình của map. Nhân vật và các điểm của ART-15 chưa duyệt. Thứ tự nhân vật trước, map sau không đổi.

### 2026-12-23 - Rìa map: cảnh rộng hơn vùng chơi một chút, tới viền thì bị cuốn vào

- Lead: "map thì nên rộng hơn vùng chơi chút khi người đi tới viền thì bị cuốn vào chứ ko đi ra được". Thay số thử trước (12 u bay tự do rồi 18 u dòng đẩy). Dòng cuốn bắt đầu ngay ở viền vùng chơi và đưa người vào hẳn trong map. Cảnh vẽ kéo dài ra ngoài viền để không thấy mép.
- Số do gd-world ra, nhãn PROPOSED. GDM nhắm: ra xa nhất 6 đến 8 u, bị đưa về dưới 2 giây, người chơi vẫn điều khiển được, không trừ Oxy. Đông giữ Rạn vụn, Station Cinder giữ tường. Lead bay thử rồi mới sửa `map.md`.

### 2026-12-23 - Duyệt 5 điểm của UX V2

Lead: "Duyệt cả 5 đề xuất UX V2". Bản đối chiếu: `qa/GD-099-doi-chieu-ux-v2.md`. UX V2 là hướng bố cục, `ux-ui.md` vẫn là nguồn luật.

1. Không có mũi tên mép màn chỉ về Ember và Beacon, chỉ dùng minimap. Thử greybox thấy người chơi hay lạc thì xét lại.
2. Boss không có bảng phase và số neo đã phá. Tiến độ đọc trên con boss (D-EXP-30).
3. D-UX-01: Ready ở cửa khí, xong thì thu gọn lên HUD, người chưa Ready vẫn đi lại chuẩn bị, đổi trang bị hoặc rời khu thì hủy Ready. Host có nút Mời ra (D-GDD-06). Cả nhóm Ready mới đi (D-EXP-65).
4. Thêm màn tổng kết chuyến cho cả nhóm khi chơi từ 2 người, mã màn mới. Chơi một mình giữ UI-36.
5. Người chơi luôn đi với màu và hình slot, kể cả tên và Oxy đồng đội. Cyan chỉ cho thanh Oxy của mình. Amber cho hành động chính kèm khung đặc. Vật hiếm có thêm sao hoặc hình riêng.

### 2026-12-23 - Nhân vật dựng 3D từ hình 2D, asset khác vẫn 2D

- Lead nói ở phiên Tech Lead: "À về phần Asset khác thì chúng là 2D art còn về nhân vật thì khi có Assets 2D nhân vật thì sản xuất 3D bằng three.js nhé". Là ngoại lệ của luật 2026-11-23 "mọi asset là 2D".
- Thứ tự: Lead chốt hình 2D, Art vẽ ba góc thẳng, rồi mới dựng 3D. Cách làm: `greybox-web/NHAN-VAT-3D.md`.
- Tech Lead hiểu "nhân vật" là các nhân vật người chơi (Việt, Niamh, sau MVP có Jonas, Mei). Driftlife, Scrapmaw, tàu, chân dung, tranh thoại vẫn 2D. Lead chưa nói riêng phần này.
- Lúc ghi chưa rõ áp cho đâu, đã trả lời ở dòng dưới. Không sửa `ky-thuat.md`, `nguoi-choi.md`, khung game, CLAUDE.md.
- Lead trả lời câu "Nhân vật 3D áp cho đâu?": "Thử web trước" (2026-12-23). 3D chỉ dựng ở bản greybox web. Unity vẫn theo luật mọi asset 2D cho tới khi Lead xem thử và chốt. Art tạm dừng sprite nhân vật nhiều hướng, chưa bỏ khỏi danh sách.

### 2026-12-23 - Dựng UX/UI lên bản greybox web

- Lead: "Đưa TechLead dựng UX/UI luôn". GDM hiểu là cho bản web chơi một mình, chưa phải Unity. Luật theo `ux-ui.md`, bố cục theo UX V2. Brief: `briefs/dot20-ui-greybox-web.md` (GD-100).

### 2026-12-23 - Mặt, dáng, tỷ lệ nhân vật theo tranh của artist

- Lead chốt ở phiên Art Lead: "Trước hết hãy follow artstyle theo hướng file thơ gửi, Giữ chuẩn về tỉ lệ cơ thể, dáng người và khuôn mặt. Tôi cần giữ toàn bộ các điểm đó, chỉ thay đổi về trang phục và thêm chút yếu tố còn thiếu về đồ hoạ thôi".
- Thay luật "khoảng 5,5 đầu, không dài ngoằng" (2026-11-26) cho Việt và Niamh. Jonas và Mei chưa được nói tới. Màu slot, ký hiệu và va chạm không đổi.
- Lead nói rõ thêm: "Ý tôi là dùng GPT để gen ảnh ý", rồi "Không đi theo định hướng Art cũ nữa bỏ hết cũ đi". GPT mặc đồ vũ trụ cho Niamh và Việt từ chính tranh của Thơ (ART-27). Hai ảnh ART-25 và các hình nhân vật phòng Art làm trước đó không dùng làm mẫu, file vẫn giữ.
- GDM và Art Lead hiểu "định hướng cũ" là phần nhân vật. Hướng hình map Lead duyệt cùng ngày vẫn giữ. Chờ Lead nói nếu khác.
- Lead: "mấy cái ảnh ref về UX/UI toàn là bản cũ rồi nên hãy dựng theo tài liệu md chứ đừng theo ảnh". Bỏ mọi ảnh UX/UI làm mẫu. Nguồn dựng là `ux-ui.md`, rồi phần chữ của `The-Novent-UX-V2.md`. Lệch nhau thì theo `ux-ui.md`, vì đã gồm 5 điểm Lead duyệt.

### 2026-12-23 - Đưa greybox web lên Artifact

- Lead: "giao nó đưa greybox lên Artifact để tôi có thể liên tục được cập nhật". Tech Lead đăng và cập nhật (GD-102). Một link cố định, để riêng tư, chỉ đăng bản test đạt.

### 2026-12-23 - Nới khoảng ngoài viền map

- Lead xem bản có rìa cuốn vào (ra xa nhất 2,39 u) rồi nói: "Cho map rộng ra thêm". GDM hiểu là nới khoảng bay được ngoài vùng có nội dung, không phải tăng vùng chơi 166 x 72 u.
- Tech Lead hỏi rộng ra theo kiểu nào, Lead chọn "Thêm chỗ bay", không chọn "Thêm vùng có đồ". Bố cục chunk, nơi rải đồ, sinh vật, Recovery Corridor và Oxy giữ nguyên.
- Số thử GDM giao: bay tự do thêm khoảng 8 u (gần nửa bề ngang màn), rồi mới bị cuốn vào. PROPOSED, chờ Lead bay thử.

### 2026-12-23 - Đổi Style Art theo hướng Citizen Sleeper

- Lead gửi 3 ảnh nhân vật của Citizen Sleeper: "Đây là thay đổi quan trọng này về Style Art luôn muốn game có thể follow theo game này [link Epic Store] không phải là làm theo tất nhưng phong cách tổng thể tôi muốn có giống được với 3 nhân vật này. Giữ nguyên của thơ chỉ là ốp phong cách và trong phục vào. Đồng thời gen ảnh các map cho tôi dạnh ảnh để nhìn tổng thể."
- Mặt, dáng, tỷ lệ Việt và Niamh vẫn theo tranh của artist. Đổi nét, màu, ánh sáng, trang phục.
- Thay hướng hình map duyệt sáng cùng ngày khi Lead chọn xong ảnh mới. Trong lúc chờ, tạm dừng vẽ thêm asset map, hình trên greybox web giữ nguyên.
- Luật cũ sẽ phải sửa sau khi Lead chọn: đồ sạch không vá, nét mảnh, ánh sáng hai màu chỉ cho chân dung. Lấy cách vẽ, không chép nhân vật hay asset. Ảnh ref không vào repo.
- Lead xem 7 ảnh map lượt đầu (ART-29) và góp ý ở phiên Art Lead: "Giảm đổ nát và giảm mức độ chi tiết, độ nổi bật của các vật thể cấu trúc trong game." Art làm lại, khu Giữa trước. Hình xác tàu ENV-03 trên web sẽ thay sau khi Lead duyệt mức giảm.
- Ảnh nhân vật lượt đầu (ART-28): Lead trả lời "Cần sửa thêm" và gửi nhận xét của Artist cho Art Lead làm vòng 2. Map và poster: "Đợi khi chốt được nhân vật rồi làm tiếp".
- Nhận xét của Artist mà Lead chuyển (2026-12-23), áp cho vòng 2 của Việt và Niamh: cách điệu mạnh hơn ở tỷ lệ và bóng dáng, nét góc cạnh, gấp khúc. Mảng màu phẳng và nét vẽ là nền tảng, ít tông trên mỗi bộ phận, ranh giới sáng tối rõ. Hạn chế gradient, bóng mềm và ánh sáng kiểu render 3D. Form trang phục tạm giữ.
- Ảnh hưởng tới việc thử nhân vật 3D trên web: Artist muốn chất minh họa 2D, không phải 3D xử lý cho giống 2D. Lead so hai bản trên web rồi quyết.

### 2026-12-23 - Làm lại UI từ đầu (UI Clean Slate)

- Lead gửi `The-Novent-UI-Clean-Slate-Brief.md`, không kèm lời. Chép ở `ban-giao/ui-clean-slate/`. GDM làm theo quy trình của tài liệu: một concept HUD Expedition từ mô tả chữ, Lead duyệt, rồi mới mở sang Inventory, Station, Trade, Co-op, menu.
- Bảng màu và phong cách ở `ux-ui.md` 2.14, giao diện đang có trên greybox web thành bản tạm để chơi được. Bố cục và chức năng vẫn dùng.
- D-UX-01: tài liệu ghi vẫn là đề xuất, nhưng Lead đã "Duyệt cả 5 đề xuất UX V2" cùng ngày. GDM giữ là đã duyệt, đã báo Lead chỗ lệch này.
- Luật cyan và amber (điểm 5 của UX V2): giữ ý "Oxy của mình có màu riêng, người chơi có màu và hình slot". Mã màu và sắc độ mở lại theo concept mới.

### 2026-12-23 - Lead làm việc thẳng với Art Lead, đổi cách sản xuất hình

- Lead: "Tôi sẽ trực tiếp trao đổi với Art Lead bạn cứ lo về thiết kế game thôi. Giao Art vẽ bằng PhotoCraft hoặc VectorCraft trước chứ ko gen thẳng rồi giao lại cho Tech Lead gắn vào game".
- GDM không giao, không duyệt việc art. Art Lead giao hình thẳng cho Tech Lead. GDM chỉ sửa GDD khi thiết kế nhân vật, màu hay kích thước đổi, và trả lời câu hỏi luật chơi.
- Hình trong game vẽ bằng PhotoCraft hoặc VectorCraft, không dùng ảnh gen thẳng.

### 2026-12-23 - Duyệt hướng HUD "khí cụ cứu hộ" (D-UI-01)

- Lead: "Duyệt hướng này", sau khi xem concept `ban-giao/ui-clean-slate/hud-expedition/index.html` (GD-104). Hướng này là nền cho mọi màn khác.
- Đã nêu với Lead và làm kèm: hạ cột Oxy khoảng một phần ba, bỏ cột Oxy của mình ở giữa màn lúc chia Oxy, làm mỏng khung sọc ở Oxy 10%.
- Thứ tự: sửa ba chỗ, đưa HUD vào bản web để bay thử, rồi Inventory, Station, Trade, Co-op, menu.
- Mã màu, cỡ, phông cụ thể vẫn PROPOSED tới khi Lead bay thử. Phông đang dùng (Bahnschrift) là phông Windows, cần phông OFL đủ dấu tiếng Việt trước khi vào Unity.

### 2026-12-23 - Chốt logo game

- Lead: "thôi ko cần vẽ lại logo chốt cái của tôi đi". Logo là ảnh Lead gửi, giữ nguyên chữ, màu và vệt rỉ: `ban-giao/logo/the-novent-logo-lead.png`. Không vẽ lại, không làm phương án khác.
- Chỉ còn việc tách nền để dùng trên màn mở đầu.

### 2026-12-23 - Dựng UX/UI trong FigCraft

- Lead: "Dựng UX/UI vào figCrat". Bản UI sửa được nằm ở FigCraft, theo hướng D-UI-01. Không dùng file Figma cũ.
- Đợt 1: component, HUD, màn mở đầu, Cargo. Đợt 2 sau khi Lead xem: trạm, cửa khí, Fabricator, cảng và giờ giao thương, co-op, các menu còn lại.

### 2026-12-23 - Output art phải là file sửa được

- Lead: "tôi cần triển khi xong nhân vật thật sớm, chốt được style như thế rồi gen các Assets Map, Background, Poster tôi cần các Output là các file có thể chỉnh sửa được bằng PhotoCraft hay VectorCraft và FigCraft".
- Thứ tự: chốt cặp Việt, Niamh, rút style thành file mẫu, rồi asset map, background, poster.
- Mỗi món giao file gốc tách lớp của PhotoCraft, VectorCraft hoặc FigCraft, kèm PNG nền trong. Ảnh phẳng không tính là xong.

### 2026-12-23 - Chốt màu Niamh, dáng Việt

- Lead ở phiên Art Lead: "Chốt màu Niamh", "Dáng được rồi" (Việt), "Đai, túi, balo dùng màu đen đi" (cả hai). Hình và mã màu: `art/C/05-nhan-vat/art-31/`. Màu Việt chờ Lead xem.

### 2026-12-23 - Chốt cặp Việt và Niamh

- Lead ở phiên Art Lead: "Chốt cặp này", gồm màu và nét manga. Style nhân vật đã xong, dùng làm mẫu cho asset map, background, poster. Luật nét: `art/projects/the-novent/luat-di-net.md`.
- Hình ở `art/C/05-nhan-vat/art-35/`, chỉ có trên laptop G15.

### 2026-12-23 - Bắt đầu map và bối cảnh theo style nhân vật (đợt 22)

- Lead ở phiên GDM: "Chốt được style của nhân vật rồi, giờ chúng ta sẽ dựa vào style này để bắt đầu làm map, bối cảnh". GDM chuyển Art Lead làm, brief `briefs/dot22-map-boi-canh.md` (GD-108).
- GDM hiểu lời này là lệnh bắt đầu, chưa phải duyệt khung thử ART-34, vì khung đó vẽ trước khi chốt nét manga. Art làm khung chuẩn trước, Lead gật rồi mới vẽ hàng loạt.
- GDM bớt danh sách object theo lời Lead "Giảm đổ nát và giảm mức độ chi tiết, độ nổi bật": tạm bỏ ENV-02 khung lộ, ENV-05 dầm gãy, ENV-06 ống cáp, ENV-10 sàn lưới thủng. ENV-04 còn 2 hình, mỗi khối tối đa một chỗ vỡ. Vẽ mới từ 69 xuống 62 hình, nhịp 1A từ 14 xuống 7. Thay ý "xác tàu vỡ hơn" và ba biến thể a, b, c của ENV-03 trước đó. Lead chưa nói riêng từng món.
- Ảnh bối cảnh từng khu ghép từ asset thật, không vẽ tranh riêng.

### 2026-12-23 - Thứ tự làm hình: đồ EVA, map, UX/UI, Poster, Dev gắn dần

- Lead ở phiên GDM: "Giờ cần có thêm trang phục ngoài không gian cho nhân vật. Chốt style rồi thì triển khai sang Bối cảnh, map, assets Object trong map. UX/UI, rồi Poster. Dev thì cứ có Assets thì gắn vào Greybox".
- Thứ tự: đồ EVA của Việt và Niamh (ART-38), khung chuẩn map (ART-37), asset map hàng loạt và ảnh bối cảnh (GD-108), UX/UI đợt 2 (GD-106, GD-107), Poster (ART-30).
- Dev gắn hình vào greybox ngay khi Art giao file, không chờ Lead duyệt từng hình và không chờ gom đợt (GD-109). Thay phần "Dev chỉ chạy khi Lead đã chơi và có lỗi cụ thể" ở luật làm việc gọn, chỉ cho việc gắn hình.
- GDM tự quyết, Lead đổi được: UX/UI bắt đầu khi Lead gật khung chuẩn map, không chờ vẽ hết asset map, vì hai việc do hai người khác nhau làm và UI cần tông màu của khung đó. Đồ EVA phải có thêm bộ đẩy và túi Cargo, tách lớp riêng, vì hai món này đổi hình theo nâng cấp (`ho-so-nhan-vat.md` mục 7).
- Vẫn tối đa 2 phiên con chạy cùng lúc: một phiên vẽ, một phiên Dev hoặc UX.

### 2026-12-23 - Nhân vật dựng 3D bằng three.js vào thẳng greybox, và thư mục file Craft

- Lead ở phiên GDM: "Nào chốt xong nhân vật thì chuyển nhân vật sang three.js để ở 3D rồi cho vào greybox luôn. Tạo thư mục chứa các file dùng được cho các phần mềm Craft".
- Nhân vật: Lead gật mẫu đồ EVA thì Art vẽ ba góc thẳng (ART-26), Dev dựng model three.js và đưa vào greybox ngay (GD-110). Bỏ bước dừng so 2D với 3D, bỏ sprite 2D để so. Chi tiết: `greybox-web/NHAN-VAT-3D.md`.
- Chỉ áp cho greybox web. Luật "mọi asset là 2D" của bản Unity (Lead 2026-11-23) chưa đổi, Lead chưa nói.
- Thư mục `file-craft/` ở gốc repo giữ bản chép mới nhất của mọi file mở được bằng PhotoCraft, VectorCraft, FigCraft. File gốc không dời. Có bản mới thì sửa `file-craft/danh-sach.json` và chạy `file-craft/gom.mjs`.

### 2026-12-23 - Làm UI đợt 2 và Poster ngay

- Lead ở phiên GDM: "Làm UI và Poster cho tôi", kèm hai file. Hai việc này chạy ngay, không chờ khung chuẩn map như thứ tự cũ. Đồ EVA và khung map vẫn theo thứ tự đã có.
- UI: file gửi kèm giống hệt bản `ui-clean-slate` đã nhận, hướng D-UI-01 đã duyệt. GDM hiểu là mở sang mọi màn MVP còn lại trong FigCraft (GD-111, brief `briefs/dot23-ui-figcraft-dot-2.md`).
- Poster: file gửi kèm phân tích ba poster phim (MISERY, HELL FEST, NO ESCAPE). GDM hiểu là lấy thủ pháp để làm poster The Novent, không dựng lại poster phim, vì đó là hình có bản quyền và tên phim khác. Ba phác mới thay ba phác GPT vòng 2 (GD-112, `art/C/12-poster/art-30/vong-3/`, chỉ có trên laptop G15).

### 2026-12-24 - Theo hướng art mới trên main

- Lead: "Main mới đã có được định hướng style Art mới và có 2 nhân vật mới đó đồng thời dọn dẹp đi những bản rác cũ. Nhưng ở nhánh này chúng ta có hệ thống Map đồng thời có bản GDD mới nhất."
- GDM hiểu: style và cặp Việt, Niamh trên `main` thay cặp chốt 2026-12-23 (`art-35`, `art-36`, `art-38`) và luật nét manga. Cách vẽ: `art/C/15-style-citizen-sleeper/style-chung.md`. Hình: `art/C/05-nhan-vat/style-citizen-sleeper/`. GDD và hệ thống map theo nhánh `claude-g15`.
- Lead 2026-12-24: "Đổi sang tam giác". Việt (slot 1) dùng ▽ như trên hình. Jonas (slot 2, sau MVP) nhận ○ để không trùng, GDM tự quyết. Đã đổi ở GDD, bản Sheet trong repo, concept HUD, file FigCraft. Chưa dán lên Google Sheet.
- Đã chốt chiều cao và tóc Niamh: Lead "Sửa theo hình". Niamh 0,80 u, tóc nâu lạnh (`#654F51`), Việt giữ 1,0 u.
- Lead: "Nghe này cứ theo hình mới nhé". Ngoại hình Việt và Niamh trong GDD theo bốn hình đã chốt ở `art/C/05-nhan-vat/style-citizen-sleeper/`, cả đồ trạm và đồ ngoài. Thay luật đồ trạm không mặc trắng (Lead 2026-12-23). Cách phân biệt trong và ngoài (không mũ, không ba lô, thấy tóc) là GDM đề xuất, PROPOSED.
- Lead 2026-12-24: "Duyệt, kèm chỗ sửa". Concept Art v2 đợt 1 (`art/C/16-concept-art-v2/`) là chuẩn, trừ các chỗ ở `ban-giao/art/sua-concept-art-v2-dot-1.md`. Niamh bình thường mày hơi nhíu, theo bốn hình chuẩn (GDM chọn trong danh sách Lead duyệt).
- Lead 2026-12-24: "phần Concept Art dag làm với GDD cũ vì thế cũng ta cần sửa lại cho đúng với GDD mới". GDD trong repo là chuẩn, Concept Art v2 sửa theo. Danh sách sửa đợt 2 và bổ sung đợt 3, 4, 5: `ban-giao/art/sua-concept-art-v2-dot-2.md`. Đợt 2 chưa duyệt. Bình kính trên Plasma Tether phải bỏ (D-EXP-18), không còn là tùy chọn của artist.
- Lead 2026-12-24: "Theo đề xuất", chốt ba chỗ GDM nêu khi soát Concept Art v2. (1) Việt cao 108 px ở cả trong trạm và ngoài không gian, camera trạm không đổi, bỏ phương án 140 px của artist. (2) Skitter Ray đổi từ chàm `#4250B9` sang xanh dương vừa `#6B9AD4`, vì tương phản với nền sao tăng từ 2,8 lên 6,3 (số đo của Art). (3) STY-601 Thẻ tên buồng ngủ đông ở Station Cinder thuộc MVP, sửa `vat-pham.md` và ITEM LIST. Thẻ của Station Wick (MM2.5) vẫn Sau MVP. Tab ITEM LIST trên Google Sheet chưa dán.
- Lead 2026-12-24: "Nghe này giờ tôi cần bạn hoàn thiện cho tôi concept Art và tự động duyệt mà không cần tôi." GDM duyệt thay Lead cho bộ Concept Art v2, theo GDD hiện tại và style đã chốt. Danh sách phải có và cách duyệt: `ban-giao/art/muc-tieu-concept-art.md`. GDM chọn 2 phản diện là Daskel và Maro, 2 NPC là Ingrid và Linh, vì GDD chỉ có hai phản diện có tên và hai NPC này là người vớt của chương 1. Daskel và Maro xuất hiện sau MVP, lần này chỉ làm concept, không mở thêm phạm vi game.

### 2026-12-24 - Map ngoài lớn gấp đôi

- Lead: "map cần làm lớn hơn nữa". GDM hiểu là tăng vùng chơi có nội dung của Vành đai ngoài, vì ngày 23/12 đã nới khoảng trống quanh viền mà Lead vẫn thấy chưa đủ. Thay lựa chọn "Thêm chỗ bay" ngày 23/12.
- GDM chọn 6 cột x 4 hàng, 240 x 96 u, gấp đôi diện tích (PROPOSED). Dùng lại 16 chunk và bản lật bắc nam, Art không phải vẽ thêm chunk. Cinder, Ember, Oxy và tốc độ bay giữ nguyên. Đề bài: `ban-giao/greybox-web/map-lon-gap-doi.md`.
- Sim cho thấy rải đồ đều thì chỉ 6 đến 14% chuyến cẩn thận tới khu Xa, nên GDM đổi mật độ theo khu: 0,6 ở Gần, 0,8 ở Giữa, 1,4 ở Xa (PROPOSED).

## 2026-12-24: GDM duyệt bộ Concept Art v2 thay Lead

- Lead: "hoàn thiện cho tôi concept Art và tự động duyệt mà không cần tôi". GDM đã duyệt đủ 9 nhóm trong `ban-giao/art/muc-tieu-concept-art.md`, còn ba việc nhỏ ghi ở file đó.
- Giường trong KH01 ở tờ Ember lúc hỏng không dựng thành asset. Chỗ đó để trống cho buồng của Ingrid và Linh (`tram-va-cang.md` T43).
- Chia Oxy vẽ bằng ống mềm trắng xám nối hai bộ đồ, dài tối đa 1,5 u (PROPOSED).
- Các hình là concept sinh bằng AI. Asset vào game vẽ lại bằng PhotoCraft hoặc VectorCraft.
- Lead: "Thêm vòi nhỏ". Việt và Niamh có vòi đẩy nhỏ dưới đáy ba lô ngay từ cấp 0 (LOCKED). Thruster cấp 1 thay bằng vòi lớn.

## 2026-12-24: Vành đai ngoài gấp bốn, chia vùng kiểu Dave the Diver

- Lead: "mở rộng lên gấp 4 lần. Bạn thấy Map của Dave the Diver ko?" Thay cỡ 240 x 96 u.
- GDM hiểu là gấp bốn diện tích: 480 x 192 u, 12 cột x 8 hàng (PROPOSED). Gấp bốn mỗi chiều thì bay thẳng khứ hồi hết 97% Oxy đầu game.
- Giữ ba khu Gần, Giữa, Xa. Mỗi khu có hình khối và cụm mốc lớn riêng, thêm Recall Beacon ở xa, nâng Oxy thì mới tới được khu Xa. Đề bài: `ban-giao/greybox-web/map-gap-bon.md`.
- Bốn tờ concept map giữ làm chuẩn nét vẽ. Dựng lại theo cỡ mới sau khi Lead bay thử.

## 2026-12-24: Nhánh Art giữ NPC, phản diện và Driftlife

- Lead: "Bên nhánh Art trên git sẽ đảm nhận việc chỉnh sửa và chăm chút cho 2 NPC, 2 Phản diện và các Drifflife".
- Nhánh `feature/artist` giữ `art/C/16-concept-art-v2/nguoi/` và `driftlife/`, gồm cả Scrapmaw. Phiên Art trên `claude-g15` không sửa hai thư mục này nữa. Bàn giao: `ban-giao/art/ban-giao-nhanh-art.md`.

## 2026-12-24: Chốt số map 480 x 192 u, khu Xa để tự do

- GDM quyết theo quyền Lead giao ("mọi thứ tôi để bạn duyệt"). Mọi số là PROPOSED, xem lại khi có người bay thử.
- Hệ số mật độ Gần, Giữa, Xa: 0,3, 0,3, 1. Từ 0,4 trở lên thì người chơi giỏi xong chuyến dưới 4 phút, trái D-EXP-66.
- Khu Xa không có rào. Thay câu "nâng Oxy thì mới tới được khu Xa" ở mục Vành đai ngoài gấp bốn: sim cho thấy Oxy 330 vẫn tới được ở 70 đến 97% chuyến nhắm xa. Oxy 330 bay xa thu ít Tally hơn bay gần, Oxy 450 thì ngược lại.
- Quãng bay trống: thêm mốc nhìn không cho vật phẩm vào khu Gần và Giữa, dùng hình đang có. Mốc 8 giây chuyển sang đo thứ đáng nhìn. Thứ đáng dừng là 9,2 giây, chưa đạt.
- Nền L2, L3 của Vành đai ngoài giảm mạnh và khác nhau theo khu (`do-sau-thi-giac.md` mục 5). Bản web đầu phủ 25% bằng khối nhỏ đều khắp nên rối và ba khu giống nhau, trái lời Lead "Giảm đổ nát và giảm mức độ chi tiết, độ nổi bật".
- Chưa đạt: thất bại khi tham chỉ 11% nếu bay gần (D-EXP-68 đòi 15 đến 40%), nhắm xa 39%. Chưa sim chuyến đêm và chuyến hai người.
- Còn xem lại: mua Oxy trước van thì chương 1 dài từ 105 lên 112 phút, đoạn chỉ kiếm tiền mua van dài hơn.

## 2026-12-24: Nhánh Art giữ thêm Việt và Niamh

- Artist xin ngừng sửa `art/C/16-concept-art-v2/nhan-vat/` trước đợt 2 của mình. GDM giao thư mục này cho `feature/artist`. Phiên Art trên `main` đã xong việc ở đó từ commit `f7285de`, từ giờ chỉ đọc.
- Mặt bình thường của Niamh là mày hơi nhíu, mắt nhìn xuống (Lead: "Chốt mày hơi nhíu"), thay bản mày ngang ở tờ biểu cảm. Nhánh Art sửa trong đợt 2.

## 2026-12-24: Chốt cỡ map cho concept, vẽ bốn tờ ngay

- Lead: "tập trung để hoàn thành sớm concept Art". GDM chốt cỡ 480 x 192 u và bố cục map dự phòng LayoutVersion 13 cho bốn tờ concept map, không chờ sửa nền trên bản web vì nền không đổi vị trí vật nào.

## 2026-12-24: Map Vành đai ngoài phải có hình dáng, bỏ khung chữ nhật

- Lead: "Map cần hình dáng và bố cục có ý đồ, hiện tại hình dáng map đang là hình chữ nhật khá đơn thuần. Tôi muốn Map tạo được giảm giác rộng lớn, đa dạng hình dáng có các ngõ ngách mở ra để khám phá".
- Rút lại việc chốt bố cục LayoutVersion 13 cho bốn tờ concept map. Diện tích gấp bốn giữ nguyên, hình dáng và bố cục thiết kế lại.
- Hướng GDM (PROPOSED): hình dáng lớn dựng tay và cố định, mỗi chuyến đổi phần ruột và ngách nào đang mở. gd-world vẽ phương án trước, duyệt rồi mới sửa luật, bản web và tranh.
- Lead chọn **phương án A, ba vũng nối bằng hẻm** (LOCKED về hình dáng chung, số đo PROPOSED). Tám vùng, bốn hẻm, mười ngách, bụng tàu lớn giữa map là đường tắt. Hình: `ban-giao/art/anh-map/dang-map-a-xien.png`, `dang-map-a-tren.png`.
- Cố định: viền, vùng, hẻm, xác Sống Tàu, năm cụm mốc. Đổi mỗi chuyến: địa hình bên trong, tài nguyên, sinh vật, ngách nào mở (6 đến 7 trên 10, Bụng Tàu luôn mở). Khớp D-EXP-48.
- Số đo (PROPOSED): 92.562 u², khung bao 480 x 341 u, bay tới điểm xa nhất 91 giây, đi rồi về ở Oxy 330 còn 149. Recovery Corridor dài 72 u.
- Camera giữ size 5. Mức lùi 5 đến 7 ở Vực Trống chỉ thử trên bản web, mặc định tắt, vì lùi xa làm nhân vật nhỏ hơn 108 px. Thử rồi trình Lead.
- Hệ số mật độ khu Gần và Giữa lên 0,5 trên hình mới (PROPOSED), vì đường đi dài hơn nên người giỏi không còn xong chuyến dưới 4 phút. Đổi `config/` cùng lúc với bản web.
- Lead: "để tên tiếng anh rồi chú tích nhỏ mô tả tiếng việt bên dưới đi". Tên vùng, hẻm, ngách, cụm mốc trên map dùng tiếng Anh [TẠM], bảng ở `map.md` mục 3.11.

## 2026-12-24: Dựng Demo trên web

- Lead: "Triển khai dựng Demo trên Web nhé". GDM hiểu là greybox web đang có, khoác hình Concept Art v2, thêm lối vào cho người mới. Trọn chương 1, chơi một mình, chưa có âm thanh và co-op.
- Bốn đợt D1 tới D4, đề bài: `ban-giao/greybox-web/demo-web.md`. Mỗi đợt đăng lại cùng link Artifact, link vẫn riêng tư.
- Lead: "Dùng tạm concept". Demo gắn hình tách từ Concept Art v2, ghi là hình tạm. Chỉ áp cho Demo web. Asset thật của game vẫn vẽ bằng PhotoCraft hoặc VectorCraft.

## 2026-12-24: Lead bay thử map mới

- Lead: "Nhân vật đứng trong không gian tĩnh quá, với góc cam nên cho xa hơn xíu để nhìn map cho dễ. Khi đi tới viền map thì nên đẩy nó mạnh và và trong sâu hơn chút".
- Thử trên bản web (PROPOSED): cỡ khung camera 6,5 thay 5, nhân vật cao khoảng 83 px thay 108 px ở 1080p. Rìa map: bay tự do 4 u, đẩy 18 u/s, đưa vào sâu 8 u. Nhân vật có thế lơ lửng khi đứng yên.
- Lead bay lại và chốt số xong mới sửa đồng loạt `ky-thuat.md`, `nguoi-choi.md`, `map.md` và cỡ 108 px ở phần Art.
- Lead bay lại: "Oke rồi". Chốt camera cỡ khung 6,5 và rìa map: tự do 4 u, đẩy 18 u/s, vào sâu 8 u, nhả ở 6 u, không tính vào trần lực ngoài 12 u/s.
- Lead: "không để nhân vật quay theo hướng đặt chuột được ko". Thân quay theo hướng bay, chỉ quay về con trỏ khi dùng trang bị và giữ thêm 0,4 giây (PROPOSED). Chuột vẫn quyết hướng bắn, khớp D-EXP-01.

## 2026-12-24: UX và UI theo Concept Art

- Lead: "Dựa trên Concept Art, hãy triển khai thiết kế UX và UI game". Brief: `briefs/dot25-ux-ui-theo-concept-art.md`.
- **Lead: "Duyệt hướng này"** sau khi xem HUD, bộ khung nút, ba mức Oxy và tranh màn trạm ở `art/C/18-ui/`. Hướng LOCKED, tọa độ và cỡ PROPOSED.
- Hướng: bố cục theo D-UI-01 "khí cụ cứu hộ" đã duyệt, chất liệu theo bộ đồ của Việt và Niamh: khung trắng ngà, viền mực, đường may, nút cam. Thay khung navy phẳng trên bản web.
- Màn trạm dùng tranh mặt cắt Station Ember thay lưới thẻ. World Map dựng trên tranh map.
- Năm màn mẫu trước, rồi mọi màn MVP. Màn mở đầu và kết chương căn trái theo đề nghị của Art Lead.

## 2026-12-24: Chốt nhỏ khi dựng Demo web

- Màu Recovery Corridor trên Minimap và World Map đổi `#5AC878` sang `#AAD6FF` cho khớp dải sáng ngoài map. D-EXP-49 chỉ khóa thứ gì được hiện, không khóa màu, nên luật không đổi.
- Phòng cảng xoay chéo: xem mục "Cảng xoay chéo" bên dưới. Dòng này lúc đầu GDM ghi nhầm là đã chốt khi chưa hỏi Lead.
- Chuyến đầu của lượt chơi mới trong Demo dùng một map chọn sẵn để học. Chỉ áp cho Demo.
- Phông giao diện: **Montserrat** (Lead chọn ở phiên Tech Lead: "Tải Montserrat"). File và giấy phép OFL ở `greybox-web/phong/`. Thay Be Vietnam Pro mà GDM chốt trước đó cùng ngày, và thay Bahnschrift, Segoe UI.

## 2026-12-24: Đồ vật phải đúng tỉ lệ với người

- Lead: "tỉ lệ kích thước đồ vật và người đang lệch nhau [...] cái ghế to khổng lồ còn to hơn cả người".
- Đồ đạc trong tranh phòng bị vẽ to gấp khoảng hai lần. Người và camera giữ nguyên, thu đồ đạc lại theo bảng `ban-giao/art/ti-le-do-vat.md` (PROPOSED). Hòm Seed, kho Seed, hòm kỹ thuật cũng nhỏ lại.

## 2026-12-24: Asset 2D, nhân vật 3D

- Hào đề xuất dựng map bằng khối 3D vì dễ hơn tilemap và xử lý chiều sâu, tường che người chơi tốt hơn. GDM phản biện, đề xuất dựng thử vách và xác tàu bằng khối. Lead: **"Chúng ta dùng assets 2D và nhân vật 3D thôi"** (LOCKED).
- Áp cho cả Unity. Thay "mọi asset là 2D, không có model 3D" ngày 2026-11-23 và "Thử web trước" ngày 2026-12-23. Công trình, vách, xác tàu, đồ vật vẫn là hình 2D, không dựng thử khối 3D. Khối va chạm vẫn 3D như `ky-thuat.md` luật 39.
- GDM hiểu "nhân vật" là nhân vật người chơi: Việt, Niamh, sau MVP có Jonas, Mei. Ingrid, Linh, thương nhân, Driftlife, Scrapmaw vẫn 2D. Lead chưa nói riêng từng nhóm.
- Art bỏ hẳn sprite nhân vật nhiều hướng. Tranh 2D của nhân vật vẫn cần để dựng model, làm chân dung và tranh thoại.
- Còn mở: cách xếp thứ tự che giữa model 3D và hình 2D, ai dựng, rig và làm hoạt ảnh cho Unity (gd-tech, nhóm Dev).
- Tab OVERVIEW, Player và Assets trên Google Sheet chưa dán theo quyết định này.

## 2026-12-24: Lấy Ingrid, Linh và bốn Driftlife từ nhánh Art

- Lead: "Lấy Ingrid, Linh và bốn con quái về main luôn đi". Lấy từng file bản cuối của `feature/artist` (`9561c6e`), không gộp cả nhánh. Việt, Niamh mới chờ Lead chọn, Daskel, Maro chưa duyệt.
- Driftlife chết còn nguyên thân, không vỡ ra. Mức thương tích đọc bằng cánh rách, càng gãy, vết cắt, không dùng vết nứt. Luật bắt, HP và ngưỡng 70%, 30% không đổi.
- Hình cũ ở `driftlife/trang-thai/` và `nguoi/` còn trong repo vì nhiều script đọc, nhưng không dùng làm mẫu nữa.

## 2026-12-24: Lấy bộ hình mới của Việt, Niamh, Daskel, Maro

- Lead xem hình cũ và mới của Việt, Niamh cạnh nhau, GDM đề xuất giữ Niamh cũ. Lead: **"Lấy các bản art mới đi nhé"**. Dùng bản mới cho cả hai.
- Niamh cao 0,94 u thay 0,80 u, tóc thả dài qua gối thay đuôi ngựa dây hồng. Việt bỏ túi đùi và găng, đứng thẳng là dáng chuẩn, vác thùng là dáng thêm. Đồ ngoài không gian giữ nguyên, tóc vẫn gọn trong mũ. Va chạm không đổi.
- Hai người cao gần bằng nhau, nên phân biệt bằng dáng vai và hông, màu slot, ký hiệu trên ngực. Cần thử lại ở cỡ trong game.
- GDM hiểu "các bản art mới" gồm cả Daskel và Maro vừa xong ở nhánh Art (`9561c6e`), Lead chưa xem riêng hai người này. The Wardens đổi từ trắng xương sang tông tối xanh tím nhấn lục acid, Maro lộ mặt 1,8 u thay 2,0 u, áo cải trang mận chín thay xám. Cả hai là Sau MVP, đổi lại chưa tốn gì.
- Lấy từng file bản cuối, chưa gộp nhánh `feature/artist`.

## 2026-12-24: Cảng xoay chéo

- Lead xem hình so hai hướng, chốt: **"Xoay chéo đi nhé"** (LOCKED). Thay "Ngang màn như UI-40" ngày 2026-12-20. Sửa G54, `ky-thuat.md` luật 43, P-GDM-04, tab Customer.
- Vì sao: cùng góc nhìn với các phòng khác và ngoài map, nhân vật 3D đứng không bị lệch góc. Đổi lại đường từ máy ra dock đi chéo, phải chơi thử lúc đông khách.
- Sàn cảng 15 x 10 u xoay chéo cao khoảng 1.120 px, quá một màn. Thu còn 13 x 8 u (PROPOSED), giữ camera 6,5. Quãng đi ngắn lại thì xem lại nhịp tàu đến.

## 2026-12-24: Góp ý của Lead sau khi chơi Demo, đợt 26

- Lead muốn: mọi vật dập dềnh nhờ một lớp môi trường chung rồi chỉnh riêng từng vật, nhân vật có thêm dáng khi bay, đứng, tấn công, sinh vật chậm lại, đông sinh vật và tài nguyên hơn. Lead hỏi sinh vật bị bắn, bị kéo có chậm lại không.
- Trả lời từ code: bị kéo có chậm (một mức cố định), bị bắn và yếu máu thì không. GDM thêm cả hai để thử.
- Số thử và chia việc: `briefs/dot26-song-dong.md`. Mọi số PROPOSED, Lead chơi rồi mới sửa GDD.
- GDM hiểu "các đối tác" là thương nhân, nên tàu ở dock cũng dập dềnh.
- Mở khóa Demo cho đợt này. Bản mời người lạ chơi thử lùi tới khi đợt 26 xong.
- Lead chơi bản 2: "Nhân vật khi bắn cho giật lùi nhẹ để cảm giác có lực ấy". Số thử ở mục E của brief (PROPOSED). Người lùi thật trong mô phỏng, khác nhau theo từng súng.

## 2026-12-24: Demo cho đi lại trong trạm, đợt 27

- Lead: "Sao ko cho bay trong trạm mà đi chọn chức năng nhanh như vậy". Bỏ màn bấm chọn khoang, người chơi đi trong Station Ember và làm việc tại phòng, đúng D-ST-08 và `nguoi-choi.md` 2.8. Thay dòng "trạm dạng menu" GDM duyệt cho greybox web ngày 2026-12-23.
- Lead chốt: **"Đi bộ"** (LOCKED), như ở cảng, không bay trong trạm. Khớp `nguoi-choi.md` 2.8. Brief: `briefs/dot27-di-trong-tram.md`.

## 2026-12-24: Đồ ngoài không gian theo hình mới của nhánh Art

- Lead: **"Oke follow theo Art mới nhé"**, rồi **"sửa lại hết đi cho đồng bộ"** (LOCKED). Lấy nguyên màu trong hình, không giữ navy và hồng gốc như GDM đề xuất. Thay phần màu của đồng phục ngoài chung đã khóa trước đó cùng ngày.
- Hình ở `art/C/16-concept-art-v2/nhan-vat/chinh/`. Mọi hình còn vẽ hai người bản cũ trong Demo và Concept Art đều phải thay.
- Màu slot trên giao diện, vòng chân và ký hiệu giữ `#F26B1D`, `#D6309B`, vì đã đo tương phản trên nền tối.
- Đi trong Station Ember mặc đồ trong trạm (Lead: "dùng bộ đồ trong trạm ấy"), qua Cửa khí mới đổi đồ ngoài.
- Đối chiếu với gói "hình đã chốt" của nhánh Art (`0d28e7a`): mọi hình chốt đã khớp trên `main`. Bốn chỗ bên đó ghi chờ duyệt (màu The Wardens, áo Maro cải trang, chiều cao Maro lộ mặt, phụ kiện của Niamh) đều theo hình, GDD đã sửa.

## 2026-12-24: Toàn bộ UI/UX vào FigCraft

- Lead: "Update full UI/UX qua FigCart nha". Dựng file mới `ui-concept-v2.figcraft` đủ mọi màn MVP theo giao diện đang chạy trên Demo. Brief: `briefs/dot28-figcraft-toan-bo-ui.md`.
- Chỗ lưu: thư mục FigCraft được phép ghi, rồi chép về `file-craft/FigCraft/`. Không mở thêm quyền. GDM chọn cách này vì không phải đổi cài đặt máy.

## 2026-12-24: Camera gần lại cho nhân vật to hơn

- Lead: "chỉnh lại góc cam game cho phù hợp vì tôi thấy nhân vật giờ lại hơi nhỏ". Thử cỡ khung 5,7 thay 6,5: Việt cao 95 px thay 83 px ở 1080p, to hơn 14%. Góc 45 độ giữ nguyên (LOCKED).
- Nằm giữa hai mức Lead đã chơi: 5 (108 px, Lead thấy gần quá) và 6,5 (83 px, Lead thấy người nhỏ). Lead gật rồi mới sửa đồng loạt GDD.
- Cảng giữ 6,5 vì cả ba tàu phải vừa một màn. Trạm phóng theo 5,7, camera trượt nhẹ theo người.
- Âm thanh cho Demo: Lead trả lời "Chưa cần" (2026-12-24). Không làm, không đề xuất lại cho tới khi Lead nhắc.

## 2026-12-24: Mọi asset có file vẽ nhiều lớp cho PhotoCraft

- Lead: "Mọi file Asset đề cần có thể vẽ và sửa lại trong PhotoCraft nên hãy tách và vẽ ra file giúp tôi. chỉnh chu từng Assets". Brief: `briefs/dot29-file-ve-photocraft.md`.
- Giao `.psd` nhiều lớp mở được cả PhotoCraft và Photoshop, kèm `.pcraft`. Để ở `file-craft/PhotoCraft/`, không lên GitHub.
- Ba mẫu trước, Lead mở thử rồi mới làm loạt. Lead 2026-12-24: **"Được, làm loạt"**. Chuẩn là mẫu hòm SLV-111.

## 2026-12-25: Bối cảnh cho map và phòng, ưu tiên cao nhất

- Lead: "Map chưa có bối cảnh và chưa có các chi tiết bối cảnh. Các phòng cũng trống và chả có bối cảnh gì hết... Đây là phần Ưu tiên làm cao nhất". Brief: `briefs/dot30-boi-canh.md` (GD-113).
- Lead: "Đưa Map vào PhotoCraft rồi dựng ấy cho nhanh đỡ phải mỗi lần lại sửa code như vậy" (LOCKED cách làm). Mỗi nơi một file cảnh, game đọc bảng xuất ra.
- Thêm loại nội dung mới: đồ bối cảnh, không chức năng, không va chạm trừ vật sát vách. Khung va chạm, điểm sinh, lối đi vẫn ở dữ liệu map.
- Độ phủ L2, L3 và trần tương phản ở `do-sau-thi-giac.md` là nguyên nhân làm map trống, được nới ở đợt này (PROPOSED, chờ số từ bản chạy). Lời Lead 2026-12-23 về giảm đổ nát vẫn giữ cho vật cản.
- Lead: "Bố cảnh là khi đi vào căn phòng là biết được chức năng căn phòng đó là gì" (LOCKED). Mỗi phòng một vật chính nói lên chức năng, đồ đi kèm đúng việc đó. Danh sách vật ở brief là PROPOSED.
- Lead: "Các Vùng map cũng cần có sự thay đổi khác nhau để biết được là tôi đang đi xa hơn", theo kiểu nước tối dần khi lặn sâu của Dave the Diver, và thêm bụi không gian (LOCKED ý). Nền, sao, bụi, nguồn sáng, cảnh đổi liên tục theo khoảng cách tới Ember. Chỉ đổi hình, không đổi tầm nhìn hay độ khó. Lead xem hình minh họa ba khu (`art/C/17-demo-web/minh-hoa-ba-khu.png`): **"Đúng rồi"**, chốt ba mức sáng tối. Mã màu và mật độ chính xác vẫn PROPOSED, chỉnh trên bản chạy. Đốm sáng khu Xa dùng lam xám, xanh ngọc để riêng cho Beacon.
- Lead gửi ảnh sáu cụm cảnh: "độ chi tiết của map gần tương đối như này" (LOCKED mức chi tiết). Quy ra số tầng và số món ở brief. Góc 45 độ và style giữ nguyên.
- Lead: "Bối cảnh không gian đang thiếu đi nhiều yếu tố công nghệ vũ trụ quá... thiếu đi máy móc, màn hình, đèn leb" (LOCKED). Mọi phòng và bến có lớp công nghệ bắt buộc, không dùng gỗ và thùng phuy. Số lượng tối thiểu, món DEC-100 đến 116 và màu sáng ở brief là PROPOSED. Bàn bản đồ ở Trung tâm thành bàn holo.
- Lead xem khung bến Ember bản đầu: "Các đồ vẫn ít, lặt nhặt và thiếu tính liên kết với nhau quá" (LOCKED). Dựng theo cụm máy lớn nối thành dây chuyền, không rải món lẻ. Duyệt bố cục khối xám trước khi vẽ. Số đo ở brief là PROPOSED.
- Lead: "khi mình di chuyển nhân vật trong màn game... ko thể có những khoảng trống như này ở góc được, nó nên là một scene game" (LOCKED). Mọi vị trí camera đều kín hình, camera dừng ở biên cảnh. Không gửi Lead ảnh khối xám nữa ("đừng gen ảnh như này nữa").
- Lead xem tranh bến Ember đang vẽ (cảnh kín, hai ô đầu): "ảnh được đó chứ cứ vẽ cho chỉnh chu đi rồi báo tôi". Hướng vẽ được duyệt, chỉ báo Lead khi đã trọn cảnh.
- Rêu chân không bám trên vỏ tàu: ý của GDM, chỉ là hình (PROPOSED).
- Đợt 29 tạm dừng sau khi xong món đang làm dở, để dồn người cho đợt này.

## 2026-12-25: Làm lại vũ khí

- Lead: "Vũ khí chưa đạt và sẽ phải làm lại". Rút duyệt bảy hình dụng cụ và file nhiều lớp của chúng, trước đó GDM đã duyệt nhầm. Tên, chức năng, chỉ số không đổi. Brief: `briefs/dot31-vu-khi-lam-lai.md` (GD-114).
- Art vẽ ba hướng trên ba món. Lead chọn **"Hướng B"** (đồ chuẩn Seed Station: trắng ngà, cam ở viền), trả lời ở phiên Art Lead 2026-12-25. Hình cũ ở lại trong Demo.
- **Thay hướng B, cùng ngày:** Lead chỉ vào bảy hình đang dùng: "là style này này nhưng thử làm với hình dáng khác xem tham khảo Dave the Diver ấy", "chỉnh sửa về hình dáng để nhìn vào biết được công dụng của vũ khí đó" (LOCKED, nói ở phiên Art Lead). Giữ style và màu riêng từng món, đổi hình dáng. Mỗi món hai dáng cho Lead chọn.
- Lead xem tờ 14 dáng: "Làm lại đi giữ dáng cho vài cái tôi thấy ok". Theo lời Lead ở phiên Art Lead: giữ dáng 1 của Mining Drill và Bộ kích nguồn. Vẽ lại Plasma Rifle theo súng bắn tỉa, Stasis Gun theo súng gây mê, Salvage Cutter theo máy cưa. Tether và Thermal Cutter vẽ thêm hai dáng. Rifle dáng bắn tỉa kéo theo đổi cách bắn (xa, chậm, mạnh từng phát), chỉ sửa GDD và số khi Lead duyệt dáng.
- Lead (phiên Art Lead): "tôi muốn chúng thường là vũ khí 2 tay... súng bắn xa thì làm cho nó giống súng bắn tỉa ấy. Thay kìm cắt bằng máy cưa thì Oke hơn. Còn súng bắn bất động thì làm nó như khẩu súng gây mê ấy" (LOCKED hướng dáng). GDM chốt thử (PROPOSED): Stasis Gun bắn kim mang năng lượng làm Tê liệt, luật và số Tê liệt không đổi. Salvage Cutter là máy cưa, đổi chữ và hiệu ứng, luật mở hòm không đổi. Mọi món cầm hai tay trừ Bộ kích nguồn. Sửa GDD một lượt sau khi Lead duyệt dáng (GD-116).
- Lead chốt bến Ember **"Phương án 2"** (dây chuyền mép nam), trả lời ở phiên Art Lead 2026-12-25.

## 2026-12-25: Google Sheet cập nhật theo gói 22/12, gói tài nguyên cho Unity

- Lead: "Update GDD mới nhất vào Sheet cho tôi", "GDD mới là cái file zip The-Novent-Full-Handover-2026-12-22 tôi gửi trước ấy". Repo đã viết theo gói đó cộng các chốt sau của Lead. Dán 13 tab lệch, đối chiếu lại 23/23 tab khớp. Không ô nào bị sửa tay trước khi dán. Recipe trên Sheet trước đó vẫn là công thức đóng kiện cũ, đã thay cả bảng và bỏ 140 hàng thừa.
- Hào cần toàn bộ tài nguyên để dựng game trong Unity. Gom bằng `tools/goi_unity.py` ra `goi-unity/TheNovent_Resources/` (không lên GitHub), tên file theo mã GDD và tên tiếng Anh, bảng kê `AssetManifest.csv`. Chạy lại script là có bản mới, tên giữ nguyên.

## 2026-12-25: Bố cục lại Home và Cài đặt

- Lead: "Cần sửa lại hệ thống bố cục UI ở Home, Setting". GDM đưa mẫu, Lead duyệt: **"Dựng theo mẫu"** (LOCKED bố cục, GD-115). Kèm: thêm Độ sáng, chọn nhân vật dời sang bước Thế giới mới, bảng phím dời vào Cách chơi.
- Lead: "Làm UI nó được đẹp hơn, Màn Setting thêm chi tiết hơn. Màn Home đưa bố cục vào chính giữa". Mẫu bản 2 (`mau-home-v2.jpg`, `mau-cai-dat-v2.jpg`) được duyệt: **"Dựng theo mẫu"** (LOCKED bố cục, thay bản 1). Chín mục cài đặt mới, giá trị PROPOSED. Brief: `briefs/dot32-home-cai-dat.md`.

## 2026-12-25: Trạm Ember to gấp 1,5 lần so với người (PROPOSED, GDM quyết)

- Đo lại trên tranh trạm: sàn Xưởng chỉ 2,5 x 2,7 u, sáu phòng khác 2 đến 3,5 u, Trung tâm 6,3 u. Nhỏ như vậy thì không bày được máy móc, màn hình như Lead yêu cầu.
- Giữ nguyên mặt bằng và tranh trạm, chỉ đổi tỉ lệ: 1 u bằng 55 px trên tranh 1920 px thay cho 83 px. Xưởng thành khoảng 3,8 x 4 u, Trung tâm 9,5 u, cửa phòng 1,4 u. Hợp với ghi nhận trước đó là bàn và tủ trong Xưởng đang thấp mất 1/3 so với người.
- Phần đi bộ chưa phát hành nên đổi lúc này rẻ nhất. Hình phòng phải vẽ ở độ nét cao hơn, vốn đã nằm trong đợt bối cảnh.

## 2026-12-25: Bối cảnh ngoài không gian làm song song với phòng

- Lead: "Phần bối cảnh còn phải làm cả phần bên ngoài không gian nữa đấy ko phải mỗi cái phòng đâu nhé". Tám vùng, hẻm và ngách đi cùng nhịp với phòng, không xếp sau.
- GDM chia: hai phiên Art và ba trong bốn lượt GPT cho ngoài trời. Thứ tự theo đường bay: VG1, VG2, VG3, VG4, VG5, VG8, VG6, VG7. Mỗi vùng một nền lớn và hai cụm máy.
- Lead: "UI thì chuyển vào FigCraft cho tôi chưa?". Home và Cài đặt bản 2 dựng vào file mới `ui-concept-v3.figcraft`, chép từ v2 để giữ chỗ Lead đã sửa tay. Không ghi vào v2.
- Mở khóa hình map cho đúng hai khung va chạm ở bến Ember: thân cẩu và dãy tủ cao (EMBER-007, EMBER-008).

## 2026-12-25: Tạm dừng vào giữa, Cài đặt làm lại

- Lead: "UI Pause cũng đưa vào giữa chứ không để sang trái". LOCKED. Mẫu `ban-giao/ui-concept/mau-tam-dung-v2.jpg`: nút cùng kiểu Home, ẩn HUD khi dừng.
- Lead: "Màn Setting đang xấu tham khảo các game khác và một số cái đang hơi thừa trong phần setting". GDM trình mẫu bản 3, ba trang, 8 mục thay cho 15 (PROPOSED, chờ Lead duyệt): `mau-cai-dat-v3-*.jpg`. Bản 2 (GD-115) hết hiệu lực khi bản 3 được duyệt.
- Tham chiếu: Dave the Diver chỉ có vài mục đồ họa, Hades II một nút chất lượng chung.

## 2026-12-25: Lead duyệt Cài đặt bản 3

- Lead: "Làm theo mẫu". LOCKED. Mẫu `ban-giao/ui-concept/mau-cai-dat-v3-hinh-anh.jpg`, `-dieu-khien.jpg`, `-ho-tro.jpg`. Thay bản 2.
- Hình ảnh: Toàn màn hình, Độ sáng, Chất lượng hình (Nhẹ máy, Cân bằng, Đẹp nhất, gộp bụi và đèn), Cỡ chữ và nút. Điều khiển: Khi khoan, bắt, mở (Giữ phím, Bấm phím) và bảng phím chỉ đọc. Hỗ trợ: Gợi ý cho người mới, Giảm rung và chuyển động, Giảm nhấp nháy.
- Bỏ hẳn: Khung nhìn (khóa 5,7), Hiện số khung hình, Hiện tên vật nhặt, Viền vật nhặt đậm, Tự tạm dừng (luôn bật khi chơi một mình), Mức nhanh riêng. Số khung hình chỉ còn trong chế độ thử.

## 2026-12-25: Trung tâm đổi tranh cùng lúc với Xưởng

- Trung tâm chuyển từ bản hỏng sang bản đã sửa ngay khi sửa xong Xưởng. Không thêm việc sửa riêng, không đổi luật chơi (GDM quyết, PROTOTYPE).
- Bản hỏng của trạm làm trước, vì người chơi mới vào thấy trước tiên. Thứ tự: Trung tâm, Xưởng, Khoang neo, Khoang liên lạc, Cảng, Động cơ.
- Độ sáng lớp sâu ngoài trời: L2 62%, L3 50%, L4 38%, không làm nhòe L2 và L3. Cảnh nền phải tối hơn thân tàu chắn đường.

## 2026-12-25: Khoáng sản vỡ tản ra, trôi rồi tan dần

- Lead: "Các mảnh vỡ khoáng sản sau khi khai thác xong hãy cho nó vỡ tản ra, trôi và tan biến dần". LOCKED về ý, số bên dưới PROTOTYPE.
- Khai thác xong, node vỡ thành 6 đến 9 mảnh cắt từ chính hình node đó, kèm bụi vụn cùng màu. Văng ra nhanh trong 0,3 giây, chậm dần, trôi và xoay chậm, bắt đầu mờ ở giây 1,5, hết hẳn ở giây 4.
- Chỉ là hình: không va chạm, không nhặt được, không che vật phẩm rơi ra. Vật phẩm rơi ra giữ nguyên luật cũ, rõ và sáng hơn mảnh vỡ.
- Áp cho quặng, băng, đá và tấm vỏ khai thác bằng dụng cụ. Hòm mở ra thì không vỡ.
- Lead: "Tiếp tục triển khai". GDM nâng mức dừng hạn mức tuần từ 90% lên 95%.

## 2026-12-25: Chốt dáng bảy vũ khí hai tay

- Lead, ở phiên Art Lead: "Lấy cả ba dáng A". Tờ dáng `art/C/20-vu-khi/hai-tay-v1.png`.
- Plasma Rifle kiểu bắn tỉa. Stasis Gun kiểu súng gây mê bắn kim. Mining Drill và Bộ kích nguồn dáng 1. Salvage Cutter là cưa đĩa. Plasma Tether là súng phóng vác hông. Thermal Cutter là lưỡi nung cán dài.
- GDD, số Plasma Rifle và dáng cầm hai tay sửa ở GD-116, làm sau GD-113.

## 2026-12-25: Màn trình chiếu đồ án

- Lead trình bày game như đồ án ngành đồ họa, chiếu trên một màn hình máy tính. Duyệt vòng lặp sáu cảnh: "Được miễn là mọi cái đồng nhất về style". Brief `briefs/dot33-trinh-chieu.md` (GD-117).
- Lead chọn **"Bộ của Thơ"** cho game và trình chiếu (LOCKED). GDM đối chiếu 31 hình chốt của `feature/artist` (`dcbd51f`): trùng khớp từng file trên `main`, GDD đã theo từ 24/12, trong game cũng đã dùng. Chỗ duy nhất còn hình cũ là hai người ở Home và cảnh 1, cảnh 6 của trình chiếu, đã thay bằng `viet-ngoai-v5.png`, `niamh-ngoai-bay-2.png` (tách nền, không vẽ thêm).
- Cảnh logo không ghi tên đồ án, tên nhóm. Lead: "Bỏ hai dòng đó".
- Chưa gộp cả nhánh `feature/artist` vào `main`: vướng một file, `art/production/DECISIONS.md`. Phần còn lại của nhánh là hình thử, poster và tài liệu.

## 2026-12-25: Khu Xa sáng lên một bậc, trần dung lượng hình

- `MOOD-FAR` trong `SpaceMood.csv` (PROPOSED, GDM thử trên bản sao): SkyTop #121A40, SkyBottom #0A0F2A, VignettePercent 45 thành 30, SceneryDarkPercent 40 thành 26, DepthDarkPercent 30 thành 22, bằng khu Giữa, vì thấp hơn thì phạm luật càng xa càng tối. Vẫn là khu tối nhất map. Có từ bản 96.
- Trần gói hình của Demo nâng 40 thành 48 MB. Trước khi dùng phần nới thêm thì bỏ hình cũ không còn chỗ gọi. Chạm 48 thì nạp hình theo vùng đang ở gần, không nâng trần lần nữa, vì bộ nhớ card đồ họa lúc chơi đã khoảng 1,5 GB.
- Hình trận Scrapmaw theo luật đã có ở `combat-driftlife.md` 2.12, brief `briefs/dot34-do-tran-scrapmaw.md` (GD-118).
- Vũ khí hai tay (GD-114): vẽ hình vũ khí rời trước. Dáng tay cầm chờ Lead chốt bộ nhân vật, để khỏi vẽ hai lần.

## 2026-12-25: Số của Plasma Rifle bắn tỉa

- GDM nhận số gd-combat đề xuất, để PROPOSED tới khi có người chơi tay (GD-116). Cấp 1: 16 sát thương, 1,5 giây một phát, 12 viên. Cấp 2: 20, 1,5 giây, 15 viên. Tầm 11 u, mỗi hộp đạn 4 viên. Tổng sát thương mỗi chuyến giữ 192 và 300.
- Mỗi lần nhấn một phát. Cầm Rifle thì camera trượt tối đa 4 u theo hướng ngắm, món khác giữ như cũ. Không bắn trúng con còn ngoài khung hình.
- Một phát hạ được Driftmoth và Sting Krill, đổi lại mất mẫu sống. Tether vẫn đủ để qua chương 1 và là thứ duy nhất phá được neo của Scrapmaw.

## 2026-12-25: Đi bộ trong trạm, ánh sáng và bóng

- Lead chơi thử, trả lại: đi trong phòng quá nhanh, dáng cứng, chân bước chậm mà người lướt nhanh, camera đổi khung giữa các phòng hơi quá. Lead yêu cầu thêm khối tối, khối sáng, nguồn sáng, bóng đổ.
- GDM chốt thử (PROPOSED): đi trong trạm 3,0 u/s thay 5,5, Cảng giờ giao thương 4,0. Bước chân chạy theo quãng đường. Khung phòng nhỏ 5,1 thay 4,2, đổi trong 0,9 giây thay 0,4. Brief dot36.
- Ánh sáng làm ba nơi mẫu cho Lead xem trước khi làm cả map. Brief dot37.
- Lead yêu cầu thêm hệ thống VFX: "đường đạn, năng lượng,...". GDM chốt hướng (PROPOSED): cùng nét mực và mảng phẳng của game, mỗi loại năng lượng một dáng riêng, chỉ đổi hình, không đổi luật tính trúng. Brief dot38 (GD-121).
- GDM soi bản 101: chân đã bám sàn, còn tay duỗi thẳng ra trước và người khom thấp nên trả lại dáng. Thêm hai nhịp: đi bộ 1,8 u/s, giữ hướng 1 giây thì chạy nhẹ 3,0 u/s (PROPOSED). Cảng 4,75 u/s thay 4,0 vì ở 4,0 mô phỏng mất tới 9,8% khách.
- GDM duyệt mẫu ánh sáng trong game ở Trung tâm và phòng Scrapmaw, bến Ember phải sáng nguồn chính hơn. Chờ Lead xem rồi áp cả map (GD-120).
- Lead trả lại dáng cầm vũ khí: "trông rất hài và không thật". GDM đề xuất món đang cầm trên tay là 3D vì thuộc model nhân vật, tranh 2D giữ cho icon, cửa hàng, đồ rơi (PROPOSED, nới một chỗ so với "assets 2D và nhân vật 3D thôi", chờ Lead xem mẫu Rifle và Tether). Brief dot39 (GD-122).
- Lead duyệt dáng cầm vũ khí 3D: "sáng cầm Oke rồi" (LOCKED). Món đang cầm là model 3D thuộc nhân vật, tranh 2D giữ cho icon, cửa hàng, đồ rơi. Nới một chỗ so với "assets 2D và nhân vật 3D thôi".
- Lead duyệt kiểu ánh sáng, bật cho cả game (LOCKED), thêm nguồn lập lòe, le lói xen với nguồn tĩnh cho sinh động. Sáu kiểu đèn ở brief dot37 bước 2 (PROPOSED).

## 2026-12-25: Bay ngoài không gian chậm lại 20%

- Lead: "giảm tốc đi di chuyển ngoài không gian đi 20%" (PROTOTYPE). Thruster bậc 0 từ 6 còn 4,8 u/s, bậc 1 từ 6,5 còn 5,2. Gia tốc, phanh, Dash và tốc độ kéo buồng một mình (3 u/s) giữ nguyên.
- GDM giảm theo cùng tỉ lệ (PROPOSED) để không đổi độ khó: tốc độ đuổi và chạy trốn của bốn loài, tốc độ Scrapmaw pha 2, lực đẩy Ống xì 4 còn 3,2. Không giảm thì Skitter Ray 5,4 u/s nhanh hơn người, không ai bắt được.
- Mô phỏng: chuyến gần gần như không đổi, chuyến nhắm khu Xa mang về ít hơn khoảng 15%, tỉ lệ thất bại không tăng đáng kể. Đi và về cuối khu Xa tốn 79% bình Oxy đầu, trước là 63%.
- Lead: "cho zoom in zoom out map đi. để tốc độ đi bộ và chạy chậm lại". GDM chốt thử (PROPOSED): trong trạm đi bộ 1,8 còn 1,4 u/s, chạy nhẹ 3,0 còn 2,3 u/s, giảm khoảng 23%. Cảng giờ giao thương giữ 4,75 vì chậm hơn thì mất khách. World Map lăn chuột để phóng to, thu nhỏ quanh con trỏ, kéo để dời, từ 1 tới 4 lần (GD-124).
- Lead chơi thử, báo hai lỗi (GD-125): Arc Eel đuổi thẳng nên kẹt vào đá, và "Mật độ và số lượng quái cực ít và rất thấp". GDM chốt thử (PROPOSED): quái biết vòng qua vật cản. Số quái khoảng gấp 2,2 lần, tăng chủ yếu loài hiền, loài tấn công tăng khoảng 40%. Dọc đường bay ít nhất 70% khung hình ở khu Gần, Giữa và 60% ở khu Xa phải thấy một nhóm. D-EXP-67 vẫn giữ: không tăng để kéo dài chuyến.
- Lead: "Giữ luật cũ" (GD-125). Quái không sinh lại trong cùng chuyến, D-EXP-50 vẫn LOCKED, `RespawnWithinExpedition` = false. Bỏ ý "sau 90 giây có nhóm mới" mà GDM đã ghi trong đề giao Dev 5.
- Lead: "tăng thêm hiệu ứng lập loè và chớp sáng đi" (GD-126). GDM chốt thử (PROPOSED): đèn chập dày gấp khoảng hai lần, tối đa 4 nguồn mỗi khung, thêm kiểu Chớp ở dây đứt và Chớp xa sau mây. Giữ giới hạn 3 lần mỗi giây trên mảng rộng và mục Giảm nhấp nháy. Chi tiết ở brief đợt 37, bước 3.
- Lead: gác lại phần trình chiếu đồ án (GD-117). Giữ sáu cảnh và video 80 giây hiện có, không thêm cảnh Cảng, không quay lại cho tới khi Lead mở lại.
- Lead: "Triển khai SFX nào tôi muốn game có lồng tiếng". Mở SFX (GD-127) và lồng tiếng (GD-128), thay ý chưa cần âm thanh trước đây. Nhạc nền chưa mở. SFX tự tạo bằng script, làm 18 âm mẫu cho Lead nghe trước. Nguồn giọng chờ Lead quyết. Đề ở `briefs/dot41-am-thanh.md`.
- Lead: "Dùng giọng AI" cho lồng tiếng (GD-128). GDM đề xuất ElevenLabs: có tiếng Việt ở v3 và v4, tạo được giọng từ lời tả, 1 credit một ký tự, gói trả tiền mới được dùng thương mại (điều khoản 09/10/2026). Thử giọng bằng gói miễn phí, bản đưa vào game phải tạo lại sau khi mở gói trả tiền. Bỏ ba câu Trạm Ember báo quái tới gần (VO_EMB_08 tới 10). Lead tự mở tài khoản và giữ khóa.
- Lead báo game giật và ngốn RAM, nhân vật có lúc thành khối trụ (GD-129). GDM chốt: tạm dừng thêm nội dung và hiệu ứng, tối ưu trước. Đích một tab dưới 900 MB RAM, mức 95% dưới 16 ms, không còn khối trụ. Đề ở `briefs/dot42-toi-uu.md`.
- Lead: "Giữ ô mới". Bảy ô Google Sheet Dev 5 sửa ngày 2026-12-25 (Enemy D5, D17, D22, D32, Zone D10, D11, D22) được giữ, khớp với game sau GD-125. Lần sau sửa Sheet vẫn phải hỏi Lead trước.
- Lead: "ElevenLabs". Chốt dịch vụ giọng cho GD-128. Lead tự mở tài khoản và tự đặt khóa. Bỏ ba câu báo quái tới gần (VO_EMB_08 tới 10) khỏi kịch bản, còn 38 câu. 20 câu ngắn vẫn PROPOSED.
- Lead: "Tiếng giả quá" với giọng ElevenLabs có sẵn, rồi "Cài VieNeu". GD-128 đổi sang VieNeu-TTS v3 Turbo (Apache-2.0, giọng có sẵn được dùng thương mại), cài ở `C:/Users/AHy/VieNeu-TTS`, chạy bằng `tools/am-thanh/doc_vieneu.py`. ElevenLabs giữ lại, chưa cần mở gói trả tiền.
- Lead: sửa toàn bộ hội thoại cho giống người, giọng đọc nhấn nhá và biểu cảm hơn, tên tiếng Anh đọc theo phiên âm. 38 câu chương 1 đã viết lại trong `ban-giao/long-tieng/kich-ban-thu.md`, khung thoại vẫn hiện tên gốc. Chờ Lead nghe rồi mới chép sang `strings.tsv`, `cot-truyen.md` mục 13 và `thoai.mjs` cùng một lượt, sau khi đóng xong bản 115. Câu mẫu chương 2 tới 5 chưa sửa (ngoài MVP).
- Lead chọn giọng VieNeu: Trạm Ember Đoan Trang (1C), Ingrid Ngọc Huyền (2B), Linh Thục Đoan (3B), Tikko Adam bựa (4B), Bram Đức Trí (5A). Lead chê cách chia câu thành cụm rồi ghép: "nghe như đọc sách ấy, tôi muốn nó tự nhiên như đang nói chuyện". Từ đợt 5: máy nói liền cả câu, lời viết như nói miệng, khoảng lặng giữa câu ngắn, tốc độ khoảng 5 tiếng mỗi giây. Chờ Lead nghe.
- Lead nghe đợt 5: "VoxCPM2 và giọng Ngọc Huyền là tốt nhất". GDM hiểu là: dùng VoxCPM2 (Apache-2.0, nhận lời chỉ đạo cảm xúc) để diễn cho cả năm vai, lấy giọng Lead đã chọn làm mẫu, Ingrid giữ Ngọc Huyền. Đang chạy trên trang thử của họ, chưa cài lên máy.
- 2026-12-26, Lead: "Thôi dùng giọng Ngọc huyền cho tất cả đi". Thay lựa chọn năm giọng và VoxCPM2 ở trên. Một giọng VieNeu Ngọc Huyền cho mọi vai, phân biệt bằng cao độ và tốc độ. 38 câu viết lại lần nữa theo kiểu nói miệng.
- 2026-12-26, Lead: "cải thiện chất lượng Khung hình, giảm giật lag cho game, sử dụng các công nghệ và kỹ thuật để làm game mượt mà tối ưu mạnh về hiệu năng. Update artifact". Mở GD-130, đề ở `briefs/dot43-muot.md`: hết khựng lúc đổi nơi, vẽ đủ nhịp màn khi máy khỏe, thử bộ vẽ WebGL ở bến Ember trước. Bản canvas 2D giữ làm dự phòng.
- 2026-12-26, Lead: "khi bắn trúng và kéo thì cho phóng cam dần để tạo hiệu ứng gồng sức nhé". Mở GD-131, vào bản 116. Lead gửi lại ảnh khối trụ trên bản 114, GDM đổi thứ tự: đưa 115 (đã sửa lỗi này) lên Artifact ngay, đo RAM sau.
- 2026-12-26: bản 116 đã lên Artifact, Demo và GitHub (8ada641c). Lead bảo GDM tự khởi động lại app Claude để app dùng lại card. Việc sau khi mở lại: kiểm app còn `--use-gl=disabled` không (nhật ký ở `C:/Users/AHy/claude-mo-lai/nhat-ky.txt`), nhắn Tech Lead, Dev 5, Art làm tiếp theo mục "Còn lại" của `briefs/dot43-muot.md`, đọc lại 12 câu Ngọc Huyền máy nghe chưa rõ.
- 2026-12-26, Lead gợi ý thêm sinh vật hoạt động ở các lớp sâu cho có chiều sâu và sinh động. GDM đồng ý, mở GD-132 cho bản 118, theo luật có sẵn ở `do-sau-thi-giac.md`: chỉ là hình, không bắn hay bắt được. Lead cũng muốn có tiếng bước chân nhỏ khi đi bộ trong trạm, vào bản 117 hoặc 118.
- 2026-12-26, Lead nghe so hai bản: "Ngọc huyền hay hơn". Giữ giọng Ngọc Huyền của VieNeu đang có trong game, không cài VoxCPM2.
- 2026-12-26, GDM quyết theo số của Tech Lead (GD-130): bỏ bộ vẽ WebGL vì trần chỉ nhanh hơn 1,34 lần, dưới ngưỡng 1,5. Đổi đích bộ nhớ card từ "tổng card dưới 600 MB" sang "tổng hình game giữ dưới 300 MB", vì trình duyệt tự giữ kho đệm riêng (xóa hết canvas vẫn còn 172 tới 563 MB). Mốc chặn: tổng card lúc bay không quá 1.000 MB.
- 2026-12-26: các bản 118, 119, 120 đã lên Artifact và Demo, `main` trên GitHub ở 84697c6c. Bản 119 sửa mức Tự động ghìm nửa nhịp khung (d448b500, từ 74 lên 144 hình mỗi giây), bộ nhớ hình đạt đích (cao nhất 241 MB ngày, 249 MB đêm). Bản 120 có sinh vật lớp sâu (GD-132 xong), sáu phòng Cinder sạch lỗi trong danh sách soát, qua sáu phòng 0 khung thiếu sàn.
- 2026-12-26, GDM quyết: chấp nhận cho 120 ca tải lại trang thẳng trong C5 khi không card, tối 1,15 tới 1,5 giây, vì chỉ địa chỉ thử `?map=cinder` mới gặp (người chơi tải lại giữa chuyến là về trạm, K23). Bản 121 sửa khựng theo thứ tự: ra khỏi Cinder, ra bến chuyến đầu, tới cửa Cinder khi không card. Đích dưới 50 ms, số ở `briefs/dot43-muot.md`.
- 2026-12-26, Lead góp ý bản 120: dưới chân chỉ có tàu khổng lồ, không thấy mảnh trôi, sinh vật và bóng nhân vật. Nguyên nhân: nơi có tranh nền thì game tắt mảnh tự rải, mà bóng chỉ rơi lên mảnh đó. Mở GD-133 cho bản 121, đề ở `briefs/dot47-tang-giua-va-bong.md`. Tàu lớn L3 trong tranh nay cũng nhận bóng.
- 2026-12-26, Lead: "Thêm màn slpash Art cùng Loading để cho game loading đã chứ vào cái đồ hoạ chưa load xong trông chán lắm." Mở GD-134 và ART-80, đề ở `briefs/dot48-splash-loading.md`. GDM quyết: chỉ chờ đủ hình Home và trạm rồi vào, cảnh ngoài trời nạp tiếp phía sau, để người chơi không phải chờ cả gói 67 MB.
- 2026-12-26, Lead: "khi ngủ mà ko có màn loading nên mình cx ko biết là đã ngủ hay chưa". Thêm màn chuyển ngày khoảng 3 giây lúc ngủ và dải báo đổi buổi lúc Bỏ qua pha vào GD-134. Chỉ là hình và tiếng, luật ngủ giữ nguyên.
- 2026-12-26, Lead hỏi chuyển sang mobile, sau khi nghe chi phí thì chốt: "cứ làm PC trước". Không làm bản mobile, cũng không làm bản web chạm tay lúc này.
- 2026-12-26, GDM chọn phác B cho tranh splash (ART-80): lòng xác tàu mẹ, trạm nhỏ sáng ở cuối, Việt và Niamh bay về. Vì khác hẳn Home và chừa chỗ yên cho thanh loading.
- 2026-12-26, Lead: "game 4 nhân vật nên hãy chọn màn khác ko có nhân vật, dùng GPT mà gen ảnh". Thay lựa chọn phác B ở trên. Tranh splash không có nhân vật, Art gen ba cảnh mới bằng GPT, đề ở `briefs/dot48-splash-loading.md`.
- 2026-12-26, Lead: "cho hết vào đổi random cho đỡ chán dc mà". Tranh splash dùng cả ba cảnh C (lòng xác tàu), D (buồng ngủ đông), E (nhìn từ trên), mỗi lần mở game một tranh ngẫu nhiên, không trùng lần trước.
- 2026-12-26, Lead: "cũng lên nén tài nguyên lại cho game nhẹ và mượt". Mở GD-135 cho bản 122, đề ở `briefs/dot49-nen-tai-nguyen.md`. Đo thấy hình ánh đèn chiếm 504 trên khoảng 2.000 MB khi mở, thu nửa cỡ gần như không thấy khác. GDM quyết không dùng AVIF vì mở hình nặng hơn webp.
- 2026-12-26, GDM duyệt ảnh GD-133: bóng nhân vật và sinh vật lớp sâu đạt, vào bản 121. Mảnh trôi trả lại vì hình L2 cũ là bóng phẳng, mở ART-82 vẽ 16 mảnh mới, vào bản 122.
- 2026-12-26, Lead: "thế thì cứ làm luôn bản 122 tăng tốc độ nhanh lên làm nhiều phiên cùng lúc đi". Sáu phiên chạy song song, chia theo file ở `briefs/dot50-phoi-hop-122.md`. Bỏ việc nhường máy để đo trong lúc làm, chỉ giữ một lần máy yên khi đo gói đã đóng.
- 2026-12-26, GDM: không đưa hình ánh đèn nửa cỡ (ART-81) vào bản 122. Đo lúc chơi chỉ giảm 10 trên 263 MB ở đỉnh, trong Cinder có dấu hiệu tăng. Số 504 xuống 92 MB trong đề GD-135 sai vì game đã tự bỏ ô trống khi nạp. Đích bộ nhớ dưới 180 MB của GD-135 không đạt ở 122, mốc chung dưới 300 MB vẫn giữ.
- 2026-12-26, Lead: "âm thanh gì khi ra ngoài không gian nghe kinh khủng vậy fix ngay trong bản 122 đi". Nền Vành đai ngoài bỏ hẳn tiếng thép oằn mình, va xa và rè, chỉ còn nền trầm êm, mức 0,9 xuống 0,4. Tiếng thở trong mũ chỉ kêu khi Oxy từ 50% trở xuống, mức 0,7 xuống 0,3. Bộ đẩy 0,5 xuống 0,25, cửa khí đi ra 0,8 xuống 0,45. Mô tả AMB_Helmet_Breath và AMB_Void_Outer ở tab AUDIO ASSETS LIST chưa sửa, chờ dán Sheet.
- 2026-12-26, Lead: "vật khôi phục các tiếng va chạm rỉ sắc các thứ nhỉ". Thu hồi dòng ngay trên: tiếng "kinh khủng" là tiếng trúng đòn của Driftmoth kêu lặp 28 lần mỗi giây do hai đàn trùng mã (sửa ở 1a8bfa27), không phải âm nền. Trả nguyên nền Vành đai ngoài có thép oằn mình, va xa, rè (mức 0,9), tiếng thở kêu suốt lúc bay (0,7), bộ đẩy 0,5, cửa khí 0,8. Mô tả ở tab AUDIO ASSETS LIST đang đúng, không cần dán lại.
- 2026-12-26: bản 121 và 122 đã lên Artifact, Demo và GitHub. Bản 122 cuối (version 1798277338-41be): mảnh trôi ART-82, giảm khựng, gói nhẹ, ngoài không gian nghe êm. Bộ nhớ hình 284 MB ngày, 280 đêm, sát trần 300, nên thêm hình mới phải đo lại. Lead: "nào xong 122 thì tạm dừng", cả nhóm dừng, chưa mở 123. Lead cũng dặn đo áng chừng là đủ, không đo kỹ kéo dài.
- 2026-12-26, Lead (nói ở phiên Tech Lead): "tiếp tục triển khai và tăng tốc triển khai". Hết tạm dừng. GDM chọn ba việc nội dung cho chương 1, đề ở `briefs/dot52-noi-dung-chuong-1.md`: Ingrid và Linh sống trên trạm (GD-136), ba dịch vụ tàu có cách chơi riêng (GD-137), nghe thử nhạc nền chưa vào game (GD-138). Số điền cho chỗ TBD của ba dịch vụ là PROPOSED.
- 2026-12-26, GDM: ban đêm vật cản lớp chơi (đá, xác tàu, vách) phải sáng ít nhất gấp 1,6 lần nền sau nó (PROPOSED), vì bay thử thấy đá lẫn với cảnh nền. Không dùng viền, vì viền ở lớp chơi là dấu của vật nhặt. Căn cứ: D-EXP-54 (đêm không mặc định nguy hiểm hơn) và mục 1 `do-sau-thi-giac.md`. Vào bản 127.
- 2026-12-26, Lead: "Nhạc bản A oke nhé, nhưng mà nghiên cứu về hệ thống nhạc nền nha, tôi muốn game có chiều sâu hơn về nhạc nữa". Chốt bản A cho `BGM_Station_Day` và `BGM_Wake_Near`. Thiết kế hệ thống ở `gdd/he-thong/am-nhac.md`: một chủ đề bốn nốt cho cả game, lớp nhạc theo khu và tình huống, nhạc trạm lớn dần theo khoang đã sửa, khoảng lặng, câu nhấn. Thêm bài `BGM_Cinder` vào danh sách MVP. Mở GD-140, ba chặng.
- 2026-12-26, Lead: "Tổng hợp toàn bộ tài liệu, tài nguyên, log mọi thứ để bàn giao toàn bộ cho Dev để chuyển giao nền tảng sang trên Unity." Mở GD-141, đề ở `briefs/dot54-ban-giao-unity.md`. Bản web là bản mẫu của luật và cảm giác chơi, không dịch thẳng mã sang C#. Gói để ngoài GitHub vì có hình của artist, bốn tài liệu kỹ thuật vào git.
- 2026-12-26, đính chính số bộ nhớ hình: thước đo cũ để game ở mức Tự động, máy bận thì game hạ chất lượng nên số ra thấp. Đo lại bằng thước đã sửa (c60297a5), bản 128 cao nhất 465 MB đêm, 464 ngày, vượt trần 300. Mọi số 241 tới 286 MB ghi trước đó không tin được. Kết luận gác ART-81 cũng dựa trên thước này nên phải đo lại. Dev 5 làm đầu tiên ở bản 129.
- 2026-12-26, GDM chốt các điểm chưa rõ khi soạn bàn giao Unity: camera size 5,7 LOCKED, phòng nhỏ 5,1, Cảng 6,5. Không có la bàn. Thử sinh map tối đa 20 lần. Thư viện mạng theo repo The-Novent là Netcode for GameObjects. Chờ Lead: sinh vật cùng loài có được to nhỏ khác nhau không, vì bản web đang làm 0,88 tới 1,12 còn D-EXP-36 ghi cùng cỡ.
- 2026-12-26, GDM (PROPOSED): Scrapmaw pha 2 quay mặt theo hướng bay, khóa hướng lúc báo trước. Sting Krill được gọi chui ra từ tổ trong 0,5 giây, chưa đánh. Thời gian chết 0,4, 0,5 và 1,5 giây, đồ rơi ngay. Trung tâm trạm sáng đèn khi Xưởng hoạt động (T14b).
- 2026-12-26, Lead: "Giữ to nhỏ khác nhau, gói Unity đưa lên Drive". Sinh vật cùng loài lệch cỡ hình 0,88 tới 1,12 (LOCKED, thay phần cỡ hình của D-EXP-36). Gói bàn giao Unity khi đóng xong thì tải lên Google Drive.
- 2026-12-26, Lead: "tôi ko nói là so sánh với Unity nào trong dự án này mà tôi sẽ bàn giao vào 1 dự án repo khác ấy". Gói bàn giao Unity tự đứng được, không gắn với repo The-Novent, bỏ phần so code khỏi gói. Netcode for GameObjects và phiên bản Unity chỉ còn là đề xuất.
- 2026-12-26, Lead: "Đưa vào hết", về 20 âm đợt 2 (`tools/am-thanh/tao_dot2.py`, trang Nghe-thu-am-dot2.html). Đưa vào game ở bản 130 và vào gói bàn giao Unity.
- 2026-12-26, Lead: "làm xong 130 thì dừng chỉ tập trung làm bàn giao thôi". Bản 130 (bộ nhớ hình, 20 âm) là bản web cuối của đợt này, không mở 131. Gói Unity đóng theo bản 130. Âm đợt 3, chuông đêm và nhạc chặng 3 dừng.
- 2026-12-26, Lead: "Thôi, để vậy", về thanh âm lượng Nhạc trong Cài đặt. Artifact và Demo giữ nguyên bản 130, chưa có thanh này. Mã nguồn đã sửa (bd92eba3), gói bàn giao phải ghi rõ chỗ khác nhau đó.
- 2026-12-26, GDM trả lời các câu còn ngỏ của gói Unity: khung chuẩn 1920x1080, cỡ chữ 90 tới 125%, Cargo dạng danh sách, Cài đặt 4 trang, chữ theo bản web (strings.tsv sửa 7 chuỗi), đổi phím theo GDD, Thruster cấp 1 giữ gia tốc 18, vùng hao Oxy x2,5 và x4 làm sau MVP, chọn sẵn món giữ theo bản web (PROPOSED). Chữ màn Hết chương mới là PROPOSED.
- 2026-12-26, GDM sửa ở mã nguồn: hai bản thiết kế súng trong Kho không hiện hình, vì Kho gọi "Bản thiết kế" còn bảng tên gọi "Bản vẽ". Artifact giữ bản 130 theo lời Lead nên chưa có sửa này.
- 2026-12-26, Lead: "ko cần đâu vì bên kia cx có GDD của tôi mà". Thôi trau chuốt GDD và thôi chấm nghiệm thu gói Unity, đóng gói luôn. GDD trong gói chỉ để tra.
- 2026-12-28, Lead: "Luồng là Khai Thác, thu thập tài nguyên, chế tạo và chế biến rồi bán hàng trong phiên để kiếm Taly rồi dùng Tayly để nâng cấp công cụ và trang bị kết hợp cùng các loại tài nguyên tinh chế chứ". Mọi nâng cấp công cụ và trang bị tốn Tally cộng vật liệu tinh chế (LOCKED, siết D-ST-04). GDM hiểu cả lần có đầu tiên của Thermal Cutter, Salvage Cutter, Stasis Gun, Plasma Rifle cũng tính (PROPOSED), giá do sim chốt. Bộ kích nguồn là đồ của truyện, không tốn Tally. Mở GD-142.
- 2026-12-28, Lead: "phần bóng đổ To nhỏ, rõ mờ, đậm nhạt theo chiều cao và lớp". Mở GD-143. Mở lại bản web 131, thay "làm xong 130 thì dừng" ngày 2026-12-26.
- 2026-12-28, Lead: "nhánh Art đã có 2 nhân vật mới". GDM đưa Jonas và Mei vào game (GD-144), thay phần "MVP chỉ có Việt và Niamh" của GD-092. Mặt và tỷ lệ mới của Việt, Niamh chờ Lead chốt.
- 2026-12-28, Lead: "Giữ hình cũ", về Việt và Niamh. Hai người giữ hình đang có trong game (LOCKED), không theo mặt và tỷ lệ mới Thơ vẽ ngày 28/12. Jonas và Mei chỉnh nét và độ đậm cho khớp hai người cũ.
- 2026-12-28, Lead: "nhớ cả vụ SFX cần hoàn thiện nữa nhé, ngoài ra thì di chuyển và chuyển cảnh trong trạm khá là rối, việc đi qua phòng xong đổi cảnh nó cứ sao sao ấy". Mở lại âm đợt 3 (GD-145), Lead nghe trước rồi mới vào game. Mở GD-146: GDM chọn hướng trạm liền mạch, mở nóc tại chỗ, một cỡ camera (PROPOSED), dựng thử một cặp phòng cho Lead xem clip trước. Vào bản 132.
- 2026-12-28, Lead chơi bản 130: "Đánh Boss đầu tiên tôi gặp lỗi, kiểu ko gây được sát thương lên Boss ấy chỉ đánh gãy được 1 cái súc tu thôi, Boss khá tĩnh không có diễn hoạt Animaton gì. Tầm đánh cx rất gần và tù hầu như không có tính đe doạ", muốn diễn hoạt cho cả Driftlife vì "như 1 tấm ảnh bay bay thôi". Mở GD-147 (lỗi neo, chặn bản 131), GD-148 (boss đe dọa hơn, giữ luật ba neo rồi lõi), GD-149 (diễn hoạt). GDM chọn cách cắt hình 2D thành bộ phận có khớp, động bằng mã (PROPOSED).
- 2026-12-28, Lead: "gắn lại xương và làm lại chuyển động cho các model 3D yêu cầu làm kĩ càng, chỉnh chu và tốt hơn bản trước". Mở GD-150: một bộ xương thật có da bám cho cả bốn người, làm lại mọi động tác, Lead xem clip Việt đứng, đi, chạy trước. Jonas và Mei dựng thẳng trên bộ xương mới nên lùi sang sau bản 131. Clip kèm GLB để dùng lại cho Unity (PROPOSED).
- 2026-12-28, Lead: "cứ tiếp tục làm và triển khai liên tục mà ko cần có tôi đi nhé". Mọi cửa "Lead xem clip", "Lead nghe trước" ở đợt 56, 57, 58 do GDM duyệt thay, bản nào qua cổng và GDM soi đạt thì cập nhật link chơi luôn. Tiếng mới vào game kèm trang nghe thử, Lead chê thì gỡ. Vẫn chờ Lead: đổi luật LOCKED, đổi hình đã chốt, dán Google Sheet, tải hay cài phần mềm, đưa ra công khai, xóa thứ không lấy lại được.
- 2026-12-29, Lead: "Triển khai làm trên mobile", thay "cứ làm PC trước" ngày 2026-12-26. GDM hiểu là bản web hiện tại chơi được bằng tay trên trình duyệt điện thoại, cùng link, cùng luật và số, PC vẫn là bản chính (PROPOSED cho tới khi Lead nói khác). Không phải app cửa hàng, không phải Unity mobile, không đổi cách bán. Mở GD-151, đề `briefs/dot59-dien-thoai.md`.
- 2026-12-29 00:22: bản 131 đã lên Artifact (version 1798478557-ddff, gom từ 96eb631e): nâng cấp tốn Tally, sửa trận Scrapmaw, bóng đổ, Jonas và Mei, thanh Nhạc. 684 test đạt.
- 2026-12-29, GDM: chấp nhận chương 1 dài 122 đến 123 phút với người trung bình khi mua thêm bốn dụng cụ hoặc Oxy và Cargo (đích 120), sau khi có trận Scrapmaw mới. Chỉ mua van là 99 phút. Không thêm luật đánh lại ngay trước cửa boss: nó đổi luật thua chuyến đang khóa, để Lead quyết sau khi chơi tay bản 132.
- 2026-12-29, GDM: Scrapmaw pha 2 có ba càng theo đúng tranh đã duyệt, không vẽ thêm càng thứ tư. Bề ngang càng và xúc tu vẽ 0,74 u, vùng trúng đòn vẫn 1,6 u.
- 2026-12-29 00:42: vá bản 131 trên Artifact (version 1798479774-d82c, gom từ 2096ad36): bóng sát sàn mềm hơn, người luôn có bóng chân trong phòng, dời chỗ đứng ở Xưởng.
- 2026-12-29, GDM: trận Scrapmaw giữ số ở 03bb2b8f (xúc tu 21, lõi 72, cửa sổ A 4,8 giây) dù sim cho người trung bình thắng ngay lần đầu 55% sau khi tắt cáp chập (55c5e63f). Lý do: người thật chậm tay thêm 0,1 giây đã về 32%, và đây là boss đầu tiên. Lead chơi tay bản 132 rồi chỉnh, nút chỉnh là độ bền xúc tu 24 hoặc 27 (PROPOSED).
- 2026-12-29, GDM: nâng độ bền xúc tu Scrapmaw lên 27, thay dòng ngay trên. Dev 3 đo thật vào phòng còn 292 Oxy (sim giả định 255), ba trận chỉ Tether thắng cả ba trong 70 đến 83 giây, dư 146 đến 169 Oxy với script né không trễ.
- 2026-12-29 04:20: bản 132 đã lên Artifact (version 1798492820-635c, gom từ 96ef4152): trận Scrapmaw mới, năm con vật cử động theo khớp, 32 tiếng, tay cầm lái được lúc bay. 726 test đạt, đi trọn chương 1 bằng công cụ, ba điều kiện boss đạt. Trận cuối còn 46 Oxy.
- 2026-12-29 05:13: bản 133 đã lên Artifact (version 1798495974-9135, gom từ 8bf96b00): trạm liền một khối, bản thử trên điện thoại (tự nhận màn chạm), sửa hai lỗi hình Scrapmaw. 749 test đạt. Xương mới tắt mặc định, để 134.
- 2026-12-29 06:27: bản 134 đã lên Artifact (version 1798500410-690e, gom từ 4883b09d): xương mới cho cả bốn nhân vật, 26 tiếng ngoài không gian, Cinder và truyện, bộ hình nhẹ cho điện thoại, lời nhắc theo thiết bị. 763 test đạt, đi trọn chương 1 bằng công cụ. Chưa ai xem động tác ở tốc độ thường, nghe tiếng bằng tai hay thử điện thoại thật.
- 2026-12-29 07:15: bản 135 đã lên Artifact (version 1798503282-c4ba, gom từ 349a33b3): Cảng trên điện thoại hiện lại đủ bảng (lỗi của 134), vệt xám trên quầy, xác Scrapmaw sát tường, chữ màn chạm ở Cảng. 764 test đạt. Dev 2 đã chơi bằng chạm trên máy giả lập: Cảng, chuyến đêm, Scrapmaw. Chưa thử điện thoại thật.
- 2026-12-29: Lead chơi bản 135 trên điện thoại thật: "Mượt đó nhưng màn hình bị như này ở setting cho chỉnh chế độ tỉ lệ màn hình và chế độ màn hình như các game khác đi". Thêm hai mục Cài đặt: Tỉ lệ khung hình (Tự động, 16:9, 18:9, 21:9) và Chế độ màn hình (Toàn màn hình, Cửa sổ). GDM chọn (PROPOSED): Tự động là mặc định, cảnh rộng ra hai bên, chiều cao nhìn thấy theo camera size 5,7 LOCKED giữ nguyên. Đề `briefs/dot60-ti-le-man-hinh.md`, GD-152.
- 2026-12-29, Lead: "làm luôn bốn bài nhạc đi. Sfx của máy khoan thay sang sfx khác nó giống khoan hơn nhé nó phải kình kịch kình kịch ấy". Mở lại chặng 3 của GD-140 (Scrapmaw, Cảng, Cinder, menu), vào game luôn không chờ nghe trang. Tiếng khoan đổi sang khoan đập nghe rõ từng cặp nhịp (GD-153).
- 2026-12-29, Lead: "Ở mobile thì cx nên thiết kế cho UI đẹp hơn chứ cái túi đồ trông như UI wweb ấy". GDM chọn (PROPOSED): túi đồ thành khoang hàng có lưới ô hình, HUD chạm dùng chất liệu bộ đồ, máy tính giữ nguyên (GD-154). Đề chung `briefs/dot61-nhac-khoan-ui-dien-thoai.md`.
- 2026-12-29 09:58: bản 136 đã lên Artifact (version 1798513115-d87c, gom từ cf40677f): cảnh phủ kín màn tới 3:1, hai mục Tỉ lệ khung hình và Chế độ màn hình, tiếng khoan đập, bốn bài nhạc (Scrapmaw, Cảng, Cinder, menu). 771 test đạt. Bay đêm ở khung rộng chậm hơn khoảng 12% trên máy giả lập, số dao động nhiều. Chưa thử toàn màn hình trong claude.ai, chưa ai nghe bằng tai.
- 2026-12-29 10:52: bản 137 đã lên Artifact (version 1798516318-303d, gom từ ad062b99 cộng phần Home của b0275fa1): Cảng, màn hình chính và bến Ember có tranh nối cho khung rộng. 772 test đạt. Chưa đo nhịp khung riêng ở khung rộng khi có mảnh nối.
- 2026-12-29 12:03: bản 138 đã lên Artifact (version 1798520619-46e7, gom từ d3aaeb3d): giao diện điện thoại mới (HUD chạm, túi đồ, Kho, Xưởng, Shop, Đã về trạm, Chọn món giữ lại), chữ ở Cảng. 777 test đạt. Bay đêm 962 x 325 trên máy giả lập ngang bản 136 (67 tới 71 khung mỗi giây). Chưa thử trên máy thật: vuốt cuộn, nút Back.
- 2026-12-29, Lead (chơi bản 138 trên điện thoại): "Nhân vật bị nhỏ quá hãy chỉnh lại tỉ lệ cam và gameplay." GDM chọn (PROPOSED): màn chạm đổi camera size 5,7 xuống 4,2, nhân vật to hơn 36%, kèm camera nhìn trước theo hướng bay và trượt theo tầm súng để không mất tầm nhìn. Máy tính giữ 5,7 LOCKED tới khi Lead nói khác. Số gameplay tính bằng u giữ chung. Đề `briefs/dot62-camera-dien-thoai.md`, GD-156.
- 2026-12-29 12:28: bản 139 đã lên Artifact (version 1798522084-d7ad, gom từ da9bc2c2): món ở Cảng có hình và tên riêng, nhãn và chỉ dẫn đủ 14 px, nút Back đóng bảng hoặc mở Tạm dừng, bình Oxy hiện trong túi cả máy tính. 782 test đạt. Chưa thử nút Back trong app Claude trên Android.
- 2026-12-29, Lead: "Bỏ các chi tiết art thừa như nét đứt hay mũi tên chủ hướng bóng đi". Bỏ vạch đứt nối nhân vật xuống bóng và dấu mũi tên hướng xuống khi dưới là vực, cả máy tính lẫn điện thoại (GD-157, bản 140). Giữ bóng, vòng màu quanh chân, viền nét đứt khi bị che và viền vùng báo đòn.
- 2026-12-29, Lead xem ảnh so ba cỡ camera (GD-156): "To hơn nữa đi". GDM chọn (PROPOSED, màn chạm): ngoài trời size 3,6 (nhân vật to hơn 58%), trong trạm 4,2, ngắm Stasis Gun hay Plasma Rifle thì camera lùi ra 4,2 để không mất tầm.
- 2026-12-29, Lead: "Chưa zoom dc map, ngoài ra khi về ngủ tiến trình mở map bị reset". Sửa hai việc (GD-158, bản 141): màn chạm phóng bản đồ bằng hai ngón và nút + -, vùng đã mở giữ qua chuyến và qua ngày, thay luật cũ ở `map.md` 6.1. GDM chọn (PROPOSED): vật cản và Beacon đổi chỗ mỗi chuyến nên không giữ, ô cũ hiện mờ hơn. Đề `briefs/dot63-ban-do.md`.
- 2026-12-29, Lead: "Thêm cheat panels để cheat qua tiến trình hay nhiệm vụ, vũ khí, tayly,....". Thêm Bảng cheat cho bản web (GD-159), mặc định tắt, bật trong Cài đặt trang Hỗ trợ, bấm được trên điện thoại. GDM chọn (PROPOSED): cheat không đè ván thật, có nút Về ván thật. Đề `briefs/dot64-bang-cheat.md`.
- 2026-12-29 12:58: bản 140 đã lên Artifact (version 1798523880-be23, gom từ 3322c150): camera gần hơn trên điện thoại (ngoài trời 3,6, trạm 4,2, Scrapmaw 5), nhìn trước theo hướng bay, mũi tên mép màn báo đòn của Driftlife, bỏ vạch đứt và mũi tên nối xuống bóng, Shop và Xưởng kiểu thẻ ngang. 793 test đạt. Chưa đo nhịp khung và bộ nhớ của camera mới.
- 2026-12-29, Lead (bản 140, điện thoại): "cam lắc qua lắc lại rất mạnh khiến tôi rất chóng mặt, nguyên nhân do đâu?" Nguyên nhân: nhìn trước theo hướng bay và trượt theo hướng ngắm do GDM đặt ở GD-156, đo được lắc 217 px khi vừa bay vừa bắn, bản 139 là 102 px. Bỏ cả hai trên màn chạm, camera bám sát người (GD-160), ra gấp thành bản 141.
- 2026-12-29, Lead: "Khi di chuyển đi bộ hãy tách đi bộ bthg và chạy ra đừng cho vào chung. Pc thì giữ shift để chạy còn mobile thì nút riêng." Thôi tự chuyển từ đi sang chạy (GD-161). GDM chọn (PROPOSED): nút Chạy trên điện thoại bật tắt bằng một chạm, tốc độ giữ 1,4 và 2,3, Cảng giờ bán giữ 4,75. Đề `briefs/dot65-camera-va-di-chay.md`.
- 2026-12-29 13:43: bản 141 đã lên Artifact (version 1798526618-27bc, gom từ 3322c150 cộng 6b53b218): camera điện thoại khóa vào người, hết lắc khi bay, bắn, Dash (đo 0 px, bản 140 là 125 tới 151 px). 794 test đạt. Đã biết: Plasma Rifle ngắm thẳng lên xuống trên điện thoại chỉ trúng tới 5,9 u.
- 2026-12-29 14:31: bản 142 đã lên Artifact (version 1798529476-b4bc, gom từ 47d4ff6d): bảng cheat năm thẻ, tách đi bộ và chạy, bản đồ phóng bằng tay và giữ vùng đã mở, dấu đích ở mép màn cho súng, trận Scrapmaw khung 4,6 trên điện thoại. 821 test đạt. Chưa thử trên máy thật: chụm hai ngón, nút Chạy, bảng cheat.
- 2026-12-29, Lead: "Giữ như cũ". Trang bị tắt hay tải lại giữa chuyến thì vẫn mất chuyến đó (đồ trong túi, bình Oxy mang theo, buổi), theo luật Lead chốt 2026-11-23. Không làm phần lưu chuyến đang bay, cũng không làm phương án về trạm giữ đồ. Ước lượng của Tech Lead nếu sau này mở lại: 2 tới 3 giờ một Dev.
- 2026-12-29 14:57: bản 143 đã lên Artifact (version 1798531064-0b33, gom từ 363cb658), Lead bảo "Đưa lên": Cài đặt và Tạm dừng kiểu mới trên điện thoại, nút Chạy có hình riêng, thanh chỉ dẫn hết đè bảng Cheat. 822 test đạt. Cỡ chữ và nút trên 100% mới có tác dụng ở màn Cài đặt của điện thoại.
- 2026-12-29, Lead chơi bản 143: "Drifflife animation thiếp frame hay sao mà nó giật giật vậy ?" GDM đo: hình ghép sẵn chỉ 20 tới 24 khung mỗi giây và đường nối dừng ở mọi mốc. Mở GD-162.
- 2026-12-29, Lead: "Boss đánh cũng giả quá đi, Assets gắn các thứ trông nó phèn lắm hay là làm Boss ra 3D ?" GDM đồng ý hướng 3D cho riêng Scrapmaw (PROPOSED), cho làm mẫu pha 1 với hai đòn, sau công tắc (GD-163). Luật "assets 2D và nhân vật 3D thôi" (LOCKED 2026-12-24) chưa đổi, bản 2D giữ trong game tới khi Lead xem mẫu rồi chốt. Đề `briefs/dot66-driftlife-muot-boss-3d.md`.
- 2026-12-29, Lead: "Khi Boss tấn công lao đầu vào tường thì nó mới lộ lõi ra chứ sao tự mở lõi ra cho người chơi tấn công ?" Chốt: Scrapmaw chỉ lộ lõi khi lao đầu vào vách. Thay luật 69 ở `combat-driftlife.md` 2.12 (cú cuối trượt là lộ, và lõi phòng phóng điện làm lộ). GDM bỏ cửa sổ B vì điện tự phóng, người chơi không làm gì cũng được thưởng (PROPOSED). GD-164.
- 2026-12-29, Lead: "khi User tấn công trúng Boss thì thêm bộ phận bị dính đòn Splash trắng nhé để dễ nhận biết không là chịu đó". Thay mức sáng nhẹ quanh điểm trúng của GD-121 cho Scrapmaw. GDM thêm: trắng chỉ khi có mất máu, chỗ không ăn thì tia xám (PROPOSED). GD-165. Đề `briefs/dot67-boss-lo-loi-va-chop-trang.md`.
- 2026-12-29, Lead: "Làm chỉnh chu hơn phần Onboarding, đẩy Phiên Trade Houre lên sớm hơn ngay thay vì phải sửa xong leo, hoặc vừa tỉnh dậy đi phiên đầu là đủ tài nguyên để sửa leo rồi". GDM hiểu "leo" là Khoang neo và làm cả hai: một chuyến là đủ sửa neo, tối ngày 1 bán chuyến đầu cho Tikko ở Cảng chạy tạm một dock, chưa cần Linh (PROPOSED). Trước đó đơn đầu ở phút 60 theo sim. Khu Scrapmaw mở khi đã giao đơn hướng dẫn và Linh đã về, giữ thứ tự D-C1-05. GD-166, đề `briefs/dot68-onboarding-ban-som.md`.
- 2026-12-29 18:41: bản 144 đã lên Artifact (version 1798544468-b060, gom từ 06b387fd = 363cb658 cộng 3b5e577c), Lead bảo "Đưa lên": Driftlife hết giật, Skitter Ray hết mất cánh đuôi. 828 test đạt. Lúc đăng, link đang ở chế độ chia sẻ cho cả tổ chức (trước là riêng tư). Chưa thử trên điện thoại thật.
- 2026-12-29, Lead: "Boss sang Phase 2 còn bé tý còn không đáng sợ bằng phase 1". Đo: hình phase 2 chỉ bằng 30% diện tích phase 1, miệng bằng 60%, và game còn cho nó co lại lúc rời tổ. GDM chốt phóng 1,67 lần cho miệng bằng phase 1, cảnh rời tổ lớn lên, vùng va chạm to theo nhưng nhỏ hơn hình, độ khó giữ nguyên (PROPOSED). GD-167, vào bản 145.
- 2026-12-29, Lead gửi bài về 7 bước làm chu kỳ chạy 3D: "đọc bài viết này để có thêm insight". GDM đối chiếu: đạt trọn 2 bước (khóa tỉ lệ, máy kiểm), đạt một phần 3 bước (nghiên cứu, chân, chậu và đầu), thiếu 2 bước (góc khớp đích theo pha, độ trễ của tay). Ghi thành cách làm ở `docs/knowledge/indie/dong-tac-3d-7-buoc.md`, áp luôn cho Scrapmaw 3D. Sửa dáng chạy là GD-168, sau bản 146.
- 2026-12-29, Lead xem clip hai đòn của mẫu 3D rồi chốt: **"Đổi sang 3D"** (LOCKED). Scrapmaw là model 3D, ngoại lệ thứ hai của "assets 2D và nhân vật 3D thôi" (2026-12-24), sau món cầm trên tay. Driftlife và cảnh vẫn 2D. GDM hiểu là áp cho cả hai phase và cho cả Unity, boss sau MVP chưa nói. Bản 2D giữ trong game tới khi bản 3D đủ hai phase và hình đứng yên đạt, sau đó làm bản dự phòng cho máy không có WebGL. Mở GD-169, đề `briefs/dot71-scrapmaw-3d-tron-bo.md`.
- 2026-12-29, Lead chê bản 3D: "răng của nó ko sắc nhọn lắm làm cho nó bớt nguy hiểm đi nhiều quá". Răng, móng, gai phải thon tới một điểm, dài gấp ít nhất 2,5 lần bề ngang gốc, chụm vào họng. Là điều kiện để bật bản 3D (GD-169).
- 2026-12-29, Lead: "Khi di chuyển User xoá dần lớp xương mù trên mini map nhưng khi về tàu nó lại bị reset mất và tôi ko muốn thế". Chốt: ô đã mở thì mở mãi trong ván, sáng như lúc vừa mở, bỏ mức mờ cho ô cũ của GD-158. Thay phần "map mới thì sương phủ lại" của D-EXP-49. GDM thêm: địa hình hiện ở ô đã mở, còn container, quặng, Beacon, Driftlife vẫn phải tới gần (PROPOSED). GD-170.
- 2026-12-29, Lead: "tôi bảo bỏ tính năng phanh đi rồi mà, khi User di chuyển họ thả nút di chuyển hay đứng lại thành có thêm thành động phanh trôi là được, tính năng phanh cùng nút phanh nó bị thừa quá". Chốt (LOCKED): bỏ phanh chủ động và nút Phanh, thả tay thì tự hãm trôi có động tác. Thay phần phanh của D-EXP-01. GDM tìm trong sổ không thấy lần Lead nói trước, coi là GDM bỏ sót. Giảm tốc 12 lên 16 u/s2 (PROPOSED). GD-172.
- 2026-12-29, Lead nói ở phiên Tech Lead: "Làm bóng đổ là có hình dáng thật thì có khó ko? tôi ko thích chấm tròn lắm". Làm mẫu bóng theo hình dáng thật cho người chơi và Driftlife, sau công tắc (PROPOSED, chờ Lead xem ảnh). GD-173.
- 2026-12-29, Lead nhờ gửi bộ lời thoại kèm bối cảnh cho GPT góp ý, xem xong chốt: "Viết lại đi". Hướng viết lại ở `briefs/dot76-viet-lai-thoai.md`: cảnh tỉnh dậy và cảnh cuối chương có khoảng lặng, tách ai biết gì, Linh bớt từ đệm và gieo dấu bí mật. Lead đọc bản mới trước khi vào game và thu giọng. GD-175.
- 2026-12-29, Lead: "Về Map, Map sẽ làm mới sau 1 ngày chứ không phải là phiên. Giảm Drifflife ở gần nơi xuất phát đi". Chốt (LOCKED): map Vành đai ngoài đổi theo ngày, thay "đổi giữa các chuyến" của D-EXP-48. GDM thêm (PROPOSED): đã lấy thì hết tới cuối ngày, chỉ tính khi về được trạm, đêm đổi đàn Driftlife trên cùng địa hình, thứ đã thấy còn trên bản đồ tới hết ngày. Quanh Ember 40 u nhiều nhất hai nhóm Driftmoth, khu Gần còn khoảng 40% số con. GD-176, GD-177.
- 2026-12-29 20:21: bản 145 đã lên Artifact (version 1798550492-b454, gom từ 89c0ca21), Lead bảo "Đưa lên": Scrapmaw phase 2 to, chỉ lộ lõi khi húc tường hay trụ, bộ phận trúng đòn chớp trắng, thua thì lần sau báo đòn lâu hơn, vùng đã mở trên bản đồ không bị phủ lại. 847 test đạt. Chưa thử trên điện thoại thật.
- 2026-12-29, Lead đọc bản lời thoại chương 1 viết lại và chốt: "Duyệt" (LOCKED). Bảng câu ở `ban-giao/thoai/thoai-chuong-1-moi.md`. Vào game và thu 24 câu giọng ở bản 147. GD-175.
- 2026-12-29, Lead xem bảy bong bóng của Tikko: "có mấy cái chả cùng style tý nào". Phần hình phẳng (mặt Tikko, cửa sáng, đồng hồ cát, Tally, mũi tên, dấu hỏi) vẽ lại theo nét mực có khối của tàu và kiện hàng. Bản 146 chờ hình mới, GDM trình Lead tờ mới trước khi nối. GD-166.
- 2026-12-29, Lead: "Gỡ trang wiki cũ trên GitHub Pages xuống đi". Thay quyết định đăng công khai ngày 2026-11-26. API GitHub từ chối tắt Pages (422), nên Lead chọn "Đẩy trang trống": nhánh `gh-pages` giờ chỉ còn trang "Wiki đang được làm lại" (e51ca32d). Bản cũ còn trong lịch sử nhánh. GD-174.
- 2026-12-29, Lead xem tờ bong bóng Tikko vẽ lại và mẫu đồng Tally, chốt: "Duyệt" (LOCKED). Bảy ô một kiểu nét mực, chân dung Tikko ba nét mặt (`art/C/34-mo-dau/chan-dung-tikko-*.png`), Tally là miếng đồng thau tám cạnh có lỗ, khắc năm vạch đếm. Vào bản 146. GD-166.
- 2026-12-29, Lead: "Trên hệ thống Hud chưa có phần hiển thị thời gian ngày đêm như Dave the Diver nên User ko bt có khái niệm các phiên sáng tối hay ngày thì có thể ra ngoài 2 phiên". Thêm dải Sáng, Chiều, Tối trên HUD (PROPOSED về cách vẽ), luật một ngày giữ nguyên R02-DAY. GDM: không vẽ đồng hồ chạy, vì buổi đổi theo chuyến chứ không theo phút. Vào bản 147. GD-178, đề đợt 78.
- 2026-12-29, GDM đề xuất giảm Oxy, Cargo cấp 1 còn 800 và van còn 1.750 để bù thu nhập giảm 14% sau GD-177. Lead: "Giữ giá". Giá giữ 930, 930, 2.000. Chấp nhận mua cả Oxy và Cargo ra 125 phút, đoạn chỉ kiếm tiền P90 34 phút theo sim, xem lại khi có số chơi thật. GD-176, GD-177.
- 2026-12-29, Lead xem ảnh phác dải Sáng, Chiều, Tối: "tôi nghĩ là phần hiển thị hệ thống ngày đêm và phiên thì chỉ làm đơn giản như Dave the Diver thôi chứ không nên thêm là sửa neo hay bán hàng... làm gì nó thừa ấy." HUD buổi chỉ còn số ngày và ba biểu tượng buổi, buổi đang ở nổi lên. Bỏ kết quả từng buổi, việc của buổi và dòng chữ dưới dải (LOCKED). Số chuyến ban ngày chỉ dạy một lần ở ngày 2. GD-178.
- 2026-12-29, Lead: "Tôi thích kiểu đồng hồ ở góc của Dave the Diver". HUD buổi đổi thành mặt đồng hồ tròn nhỏ ở góc, ba cung Sáng, Chiều, Tối, một kim, kèm số ngày (hướng LOCKED, hình PROPOSED). GDM: kim chỉ nhảy khi đổi buổi, không chạy theo phút, vì R02-DAY đổi buổi theo chuyến. Vẽ theo chất liệu của mình, không chép hình. GD-178.
- 2026-12-29, Lead: "Dave họ làm là khi lặn rồi thì ko hiển thị đồng hồ nữa, tôi nghĩ đó là một cách hay khi mỗi màn hệ thống UI lại bổ trợ và có tác dụng riêng. Ngoài ra phần Hud khi lặn của Dave cx hiển thị độ sâu, tôi nghĩ là mình cũng nên có để thể hiện rằng đi được bao xa. Khi càng đi xa thì mức giảm của Oxy cx lên càng nhiều". Đồng hồ buổi chỉ hiện trong trạm, lúc bay hiện quãng cách tới trạm (LOCKED). Oxy hao theo độ xa: hướng của Lead, đụng K1 LOCKED D-EXP-03 "hao đều", nên đo sim rồi trình số, chưa sửa luật. GD-178, GD-179, đề đợt 79.
- 2026-12-29, Lead chọn mặt đồng hồ: "kiểu A nhé" (LOCKED). Đồng hồ tròn ba múi Sáng, Chiều, Tối, múi đang ở sáng lên, một kim, biển "Ngày n" dưới vành, góc trên trái, chỉ trong trạm. Vào bản 147. GD-178.
- 2026-12-29, Lead: "Ví dụ với Dave the Diver xuống càng sâu thì Áp lực càng lớn, map càng tối, Oxy giảm càng nhanh". Hướng LOCKED: càng xa trạm thì Oxy hao nhanh hơn, map tối hơn, áp lực lớn hơn. Số PROPOSED, chờ đo rồi Lead chốt. GDM: không thêm chỉ số áp lực riêng, dùng hệ số hao Oxy, và cho nâng cấp Vỏ bộ đồ giảm phần hao đó. GD-179.
- 2026-12-29, Lead: "các kiện hàng đang giống nhau, nên rất khó khi chơi Trade Houre". Bỏ thùng chung của mười mã CGO, mỗi loại một bóng dáng và một màu chủ (hình PROPOSED, chờ Lead duyệt tờ xem). GD-180, đề đợt 80.
- 2026-12-29, Lead xem hai clip dáng đi và chạy mới (GD-168): "Oke duyệt đó." Dáng chốt cho bản 147, còn soi trong game thật có hình phủ. GDM hiểu câu này là cho hai clip đó, không tính cho giọng đọc 24 câu vì chưa gửi Lead nghe.
- 2026-12-29, Lead: "NPC cũng chuyển sang 3D và cho di chuyển trong trạm cho nó sống động" (LOCKED). Người sống sót ở trong trạm là model 3D, đi lại và làm việc. Nới tiếp luật "assets 2D và nhân vật 3D thôi": 3D gồm người chơi, món cầm tay, Scrapmaw và NPC trong trạm. Chân dung thoại, Driftlife, cảnh vẫn 2D. GD-182, đề đợt 82.
- 2026-12-29, Lead xem mười hình hàng mới: "Mấy cái này thôi quá nó không giống mặt hàng lắm nhỉ kiểu các nguyên liệu thôi khi mix với nhau ra một cái thành phẩm nào đó, giống trong Dave ấy." Hình GD-180 chưa duyệt, không nối vào game. GDM tra: mười món đang bán đều một nguyên liệu, chưa có món trộn. Mở GD-183 soạn bộ thành phẩm trộn (PROPOSED), Lead duyệt bảng món rồi mới vẽ.
- 2026-12-29, Lead bỏ bảng mười món đầu của GD-183: "tôi nghĩ là cần đi sâu vào thiết kế, bỏ mấy cái đồ khá là xàm như chảo sắt, chông gió,... đi. Thử cái đồ gì mà ngta sẽ ghé vào trạm để mua về tàu mình nó hợp lý ấy. Làm xong Doc rồi triển khai vẽ sau". Làm lại từ nhu cầu của tàu ghé trạm. Lead duyệt tài liệu thiết kế rồi mới vẽ (LOCKED về thứ tự). GD-183.
- 2026-12-29, Lead về hàng bán: "đi đúng hướng rồi đó tiếp tục đào sâu nghiên cứu kĩ", rồi "Chúng ta vừa sửa chữa, cứu hộ và bán hàng ở trạm (tôi bổ sung góc khai thác cho bạn)". Hướng LOCKED: trạm Ember là nơi sửa chữa, cứu hộ và bán hàng cho tàu trong bãi vỡ, tài liệu GD-183 viết theo ba vai đó. Cách làm PROPOSED, chờ Lead duyệt tài liệu.
- 2026-12-29, Lead: "Trong Dave họ có khách hàng VIP khách đó tới vì những món hàng đặc biệt và khó chế tạo". Thêm khách đặc biệt vào tài liệu GD-183 (hướng LOCKED, cách làm PROPOSED). GDM đề xuất: tàu của khách đặc biệt hỏng nặng, đậu lại ngoài bến tới khi mình chế được món, nên không cần dự báo tàu hay đơn đặt trước đã bỏ. Các khách có tên TA03 tới TA11 của chương sau là ứng viên.
- 2026-12-29, Lead chỉnh hướng khách VIP: "Không bạn phải đào vào nhu cầu của Khách hàng VIP là gì? họ đâu cần sửa một cái gì hỏng đúng ko". Bỏ đề xuất của GDM cho tàu VIP hỏng đậu ngoài bến. Khách VIP tới vì khao khát riêng, món đặc biệt đi từ con người họ (LOCKED về hướng). GD-183.
- 2026-12-29, khách VIP đầu tiên: GDM đề xuất Moa (tiễn biệt), Lead: "Đổi người khác". Moa cất lại, không dùng làm khách đầu. GDM phác bốn hướng tông khác để Lead chọn. GD-183.
- 2026-12-29, Lead về khách VIP đầu tiên: "một chút yếu tố hài hước hãy thử lấy Donal Trump hay ông chủ của space X ý". Tông hài, nhại kiểu người (LOCKED về tông). GDM: làm nhân vật gốc người Oru, chỉ mượn kiểu tính cách của ông trùm thích nói quá, không dùng tên, mặt, câu cửa miệng, logo hay công ty thật, vì game bán ra và tránh dính chính trị. GD-183.
- 2026-12-29 22:11: bản 146 đã lên Artifact (version 1798557079-bf31, gom từ 774c9b21), Lead bảo "Đưa lên": mở đầu mới bán hàng ngay tối đầu, bỏ phanh, bớt Driftlife gần trạm, dấu lõi, tiếng cảnh báo hazard, cheat dịch chuyển. 873 test đạt. Chưa thử trên điện thoại thật, chưa ai nghe tiếng hazard.
- 2026-12-29, Lead chọn khách VIP đầu tiên: "Lấy ông trùm tên lửa nhé" (LOCKED). Fizzo, người Oru, nhân vật gốc, lời thoại nháp ở `ban-giao/hang-ban/khach-dac-biet.md` (PROPOSED). Dobu, Moa, Nuri, Hoku cất lại. GD-183.
- 2026-12-29, Lead đọc tài liệu hàng bán và chốt: "Duyệt" (LOCKED). Bảy món đi từ chỗ hỏng thấy được trên tàu: Bộ vá vỏ, Lõi lọc khí, Tấm chắn nhiệt, Pin khởi động, Bình đẩy, Cáp kéo tàu, Thuốc tê. Giao xong tàu lành trước mắt. Thay mười mã hàng một nguyên liệu. Bắt đầu vẽ và cân giá. Đề đợt 84. GD-183.
- 2026-12-29, Lead chốt Oxy hao theo quãng cách: "Đồng ý" (LOCKED, thay "Oxy hao đều" của K1, D-EXP-03). Hệ số 1 tới 80 u, 1,1 ở 240 u, 1,25 ở 480 u, nối thẳng, trong Cinder luôn 1. Bình 330 thành 360, 450 thành 480, giá giữ nguyên. Độ tối dốc đều theo bảng gd-world. Vỏ bộ đồ bớt một nửa phần hao thêm. Dấu báo bật cùng lúc với luật. Vào bản 148. GD-179, `production/reports/2026-12-29-gd179-oxy-va-do-toi.md`.
- 2026-12-29, GDM đề xuất giảm đồ sửa trạm để bù phần quặng và mảnh vỏ mà bảy món mới ăn thêm. Lead: "Giữ như nay" (LOCKED). Đồ sửa KH05, KH06, KH07, ENG1 giữ nguyên. Theo sim người trung bình mua Oxy ra 126 phút, vượt mốc 120 của D-ECO-04. GDM cho đo cách khác: thêm quặng và mảnh vỏ ngoài bãi. GD-183.
- 2026-12-29, Lead xem bốn tờ hình hàng bán và chốt: "Duyệt hình" (LOCKED). Bảy món phụ tùng, bảy chỗ hỏng và mảnh đã chữa trên tàu, bốn nghề của tàu Oru, Fizzo và tàu của ông. File ở `art/C/38-hang-ban/`. Thay mười thùng CGO cũ ở bản 148, tàu hỏng và nghề ở 149. GD-183.
- 2026-12-29, Lead cho phép trước: "147 đạt test thì đưa lên luôn". Áp cho riêng bản 147, điều kiện là test đạt hết và GDM đối chiếu gói khớp. Bản sau vẫn hỏi trước.
- 2026-12-29 23:01: bản 147 đã lên Artifact (version 1798560083-30a2, gom từ aae0a1ee), theo lời Lead "147 đạt test thì đưa lên luôn". Đồng hồ buổi, số mét về trạm, map theo ngày, thoại chương 1 mới, cảnh tỉnh dậy mới, dáng đi và chạy mới, Cảng dễ nhìn hơn. 891 test đạt. 24 câu mới chưa có giọng. Chưa thử trên điện thoại thật.
- 2026-12-29, GDM: bản 148 giữ nguyên số node. Bản 149 thêm 25% node Quặng ở khu Gần và Giữa (PROPOSED), tăng `BAN_GAME`. Theo sim của gd-economy (400 lượt, 6055d9a0), người trung bình mua Oxy từ 126 xuống 119 phút, về dưới mốc 120 của D-ECO-04 mà không đụng giá, công thức hay đồ sửa trạm Lead đã khóa. Chấp nhận: túi đầy ở 68% chuyến đầu game và 82% chuyến đủ dụng cụ của người trung bình (trần đề xuất 65% và 80%), còn khoảng một tối thiếu hàng, mua cả Oxy và Cargo vẫn 136 phút. Xem lại khi có số chơi thật. GD-183.
- 2026-12-29, GDM: trận Scrapmaw giữ nguyên số đòn sau khi bình lên 360 (d28a0fa2). Theo sim, người mới thắng ở lần thứ 3 nếu ghé nhặt đồ, lần thứ 2 nếu bay thẳng. Chưa có người chơi thử. GD-179.
- 2026-12-29, Lead về lời thoại chương 1: "Gpt sửa nhưng mà tôi vẫn thích cái kiểu đùa của Claude trc". GDM hiểu là bản GD-175 (viết lại theo góp ý của GPT) làm mất câu đùa của bản trước. Đề xuất trả lại sáu câu đùa cũ (VO_ING_01, VO_LIN_04, VO_TIK_C18_2, VO_LIN_15, VO_BRA_04, VO_LIN_09) và viết mới một câu Tikko (VO_TIK_C18_6), giữ các chỗ sửa về mạch truyện và khoảng lặng của Bram. PROPOSED, chờ Lead gật bộ câu, trong lúc chờ chỉ thu thử giọng, chưa vào game. GD-175.
- 2026-12-29, Lead xem bộ câu ở dòng trên và chốt: "Trả lại kiểu đùa nhé" (LOCKED). Trả lại VO_ING_01, VO_LIN_04, VO_TIK_C18_2, VO_LIN_15, VO_BRA_04, VO_LIN_09, thêm VO_TIK_C18_6 "Muốn lấy lõi thì đi cửa này. Tikko vẽ rồi, vẽ đẹp nữa." Bỏ VO_ING_12, VO_LIN_19, VO_TIK_C18_4, VO_TIK_C18_5, VO_LIN_24, VO_BRA_07, VO_BRA_08, VO_LIN_27. Cảnh cuối chương: EMB_13, BRA_05, LIN_25, im 2 giây, BRA_06, LIN_26, BRA_04, LIN_09. Các câu còn lại của GD-175 giữ. Vào bản 148. GD-175.
- 2026-12-29, Lead (nhắn ở phiên Art Lead): "Hệ thống camera cần có kịch bản như khi nào thì zoom in khi nào zoom out". Mở GD-184, đề đợt 85. GDM duyệt hướng: lùi ra khi cần nhìn nhiều thứ, lại gần khi chỉ còn một việc quan trọng. Đợt đầu bốn tình huống, vào bản 149. Số PROTOTYPE.
- 2026-12-29, Lead (nhắn ở phiên Art Lead): "Check xem sao ở mobile mục chọn đồ vào trade hours tôi ko bấm chọn dc kiện hàng khác". Nguyên nhân: cảng chạy tạm chỉ bán Bộ vá vỏ (G81), nhưng thẻ hàng khác trông như chọn được và dòng giải thích bị cuộn khuất. Luật G81 giữ. Sửa màn trong bản 148: món bán được đứng đầu, món khóa có ổ khóa và chữ "Sửa xong cảng". GD-183.
- 2026-12-29, Lead (nhắn ở phiên Art Lead): "Cam di chuyển kiểu phim nữa". Thêm cảnh máy tự quay vào GD-184 (hướng LOCKED, số PROTOTYPE), góc camera vẫn khóa, chỉ lia, bám theo, đẩy vào, kéo ra, chạm là bỏ qua. GDM chia: bản 149 làm cảnh hạ Scrapmaw và cảnh lần đầu thấy một nơi. Cảnh vào trận đi cùng boss 3D, cảnh Ingrid và Linh tỉnh dậy đi cùng NPC 3D.
- 2026-12-29, GDM: bỏ dòng camera lại gần khi Scrapmaw lộ lõi khỏi GD-184, theo số đo của gd-combat: lõi hay khép sớm nên khung sẽ vào ra liên tục, và lại gần cắt mất tay, đuôi trên điện thoại. Cảnh hạ Scrapmaw giữ.
- 2026-12-30, GDM bỏ phần thêm 25% node Quặng khỏi bản 149, thay dòng quyết định 2026-12-29. Lý do cũ dựa trên sim có map thưa Quặng hơn game. Cho sim đọc đúng map thật (e5817aef, c30bee9f) thì chưa thêm Quặng, người trung bình mua Oxy đã ra 118 phút, dưới mốc 120, còn thêm vào làm túi đầy sớm hơn. Đặt `OreBonusNear` và `OreBonusMid` về 0, giữ mã. GD-183.
- 2026-12-30, ghi nhận từ sim trên map thật: hai mốc LOCKED chưa đạt. "Cả Oxy và Cargo đều phải kết thúc chuyến" thì bay gần gần như luôn đầy túi trước (bình 480: 97 tới 100%). "Người tham thua 15 tới 40%" thì bay gần 6 tới 8%, nhắm xa 50 tới 51%. GDM chưa chỉnh, chờ Lead chơi bản 148 rồi mới đề xuất. GD-179, GD-183.
- 2026-12-30, GDM: từ bản 150, Scrapmaw 3D (GD-169) vào gói, mặc định tắt, bật bằng nút "Scrapmaw: hình 3D" trong bảng cheat để Lead so 2D và 3D trên điện thoại thật. Bản 2D giữ trong gói. Bật mặc định khi Lead gật clip. Thay lời dặn trước đó là bỏ trum-3d khỏi mọi gói.
- 2026-12-30, GDM hỏi Lead bốn việc: đưa bản 149 lên, clip Scrapmaw 3D, clip Ingrid 3D, hình tàu hỏng Lõi lọc khí. Lead: "Dc hết". GDM hiểu là duyệt cả bốn. Scrapmaw 3D bật mặc định từ bản 150, bản 2D và nút cheat giữ lại (LOCKED, thay "mặc định tắt" ở dòng trên), GD-169. Ingrid 3D đạt, làm Linh cùng cách rồi bật cả hai cùng lúc (LOCKED), GD-182. Dấu hỏng Lõi lọc khí là kính đục (LOCKED), GD-183.
- 2026-12-30 07:20: bản 149 đã lên Artifact (version 1798590034-cb91, gom từ 3a241ec0), theo lời Lead ở dòng trên. Gồm cả phần của bản 148 không đưa lên riêng: bảy món hàng mới, Oxy hao và map tối dần theo quãng cách, câu đùa trả lại kèm giọng, cảnh quay, khung thoại điện thoại mới. 936 test đạt. Chưa thử trên điện thoại thật, chưa ai nghe giọng bằng tai. Chưa đẹp: dải đen cảnh quay trên máy tính có lúc cắt ngang người chơi, sửa ở bản 150.
- 2026-12-30, Lead cho phép trước: "150 đạt test thì đưa lên luôn". Áp cho riêng bản 150, điều kiện là test đạt hết và GDM đối chiếu gói khớp. Bản sau vẫn hỏi trước.
- 2026-12-30, GDM hỏi đăng wiki mới lên trang GitHub Pages công khai sau khi bản 150 lên. Lead: "Đăng wiki sau khi bản 150 lên gửi tôi link wiki". Cho phép đăng một lần, bản wiki theo bản 150, gd-qa ĐẠT rồi mới đăng. Thay trang "Wiki đang được làm lại". Về hình trong wiki (hình tạm từ concept, chân dung Jonas và Mei), Lead: "Cứ đăng hết hình". GD-174.
- 2026-12-30 08:02: bản 150 đã lên Artifact (version 1798592563-790b, cây 42113716 gồm 2c0f0671 + 5bfb3a45), theo lời Lead "150 đạt test thì đưa lên luôn". Scrapmaw 3D bật mặc định, popup Tikko lần mua đầu không bị ô Tally và nút tạm dừng che (GD-186), hình tàu hỏng Lõi lọc khí kính đục, cảnh quay không cắt người, câu dạy ngừng đếm khi Tạm dừng. 971 test đạt. Chưa thử trên điện thoại thật. Để 151: hai viên lõi cùng hiện chốc lát khi hạ Scrapmaw, mỗi tàu một popup trên điện thoại, Ingrid và Linh 3D. Fizzo (3273eb0d) chưa vào gói, chờ Lead duyệt luật và lời.
- 2026-12-30, Lead sau khi bản 150 lên: "Bỏ bản 2D của Scrapmaw đi" (LOCKED). Thay phần "bản 2D và nút cheat giữ lại" của quyết định cùng ngày. Bỏ hình 2D, dáng khớp 2D và nút cheat đổi 2D, 3D, vào bản 151. GDM: máy không chạy được 3D vẫn phải thấy boss, nếu không thì kẹt chương, nên dự phòng bằng ảnh chụp từ model 3D (PROPOSED, tối đa 2 file). Tranh gốc trong `art/` giữ. GD-169.
- 2026-12-30, Lead về popup Tikko bị che: "Thật ra bạn có chể di cam ra hoặc đổi vị trí tàu tikko xuống góc phải dưới là dc mà". GDM chọn cách đổi chỗ tàu: tối đầu và lúc cảng chạy tạm, dock nhận tàu là dock 3 (góc phải dưới màn) thay dock 2, vì dock 2 nằm sau ô Tally và nút tạm dừng. Không kéo camera ra vì chữ và nhân vật trên điện thoại nhỏ đi. Sửa G80, G51, T9b và các dòng nhắc dock 2. Phần né ô HUD ở 2c0f0671 giữ cho lúc đủ ba dock. Vào bản 151. GD-186.
- 2026-12-30 08:20: wiki mới đã đăng ở https://huycv18.github.io/DATN-SP27/ (nhánh `gh-pages` 8e16414f), theo lời Lead "Đăng wiki sau khi bản 150 lên gửi tôi link wiki" và "Cứ đăng hết hình". Sinh từ cây bản 150 (42113716), gd-qa ĐẠT, trang thật khớp 61 file với gói. Ảnh Scrapmaw trên wiki còn là tranh 2D, đổi sang ảnh model 3D ở bản sau. Lời cho phép chỉ cho lần đăng này. GD-174.
- 2026-12-30, Lead: "Thêm chế độ màn hình kiểu mở full màn trong setting đi". Mục "Chế độ màn hình" (Toàn màn hình, Cửa sổ) đã có ở Cài đặt, trang Hình ảnh, từ bản 136, nhưng nơi mở game từ chối thì bị mờ. GDM: kiểm vì sao bị khóa, cho thử lại được, nói rõ lý do theo từng máy, vào bản 151 (PROPOSED). GD-187.
- 2026-12-30, Lead gửi ảnh chơi trên iPhone, thanh trình duyệt và thanh Claude ăn gần một phần ba màn. iPhone chỉ cho video phủ kín màn (WebKit), nên nút Toàn màn hình không làm được. GDM đề xuất bản game mở từ màn hình chính, đặt cạnh wiki trên GitHub Pages (công khai), chờ Lead cho phép mới đăng. Thêm cỡ màn 750x260 vào các cỡ phải kiểm. GD-187.
- 2026-12-30, Lead chơi bằng Chrome trên iPhone: "Nghiên cứu cả cho iphone". Mở GD-188, đề đợt 87, gd-tech tra và kiểm, chưa sửa game, chưa đăng gì. Từ đây iPhone là máy phải kiểm ở mọi bản, gồm cỡ 750x260.
- 2026-12-30, GD-188 nghiên cứu xong. GDM: bản 151 phải sửa các lỗi ở cỡ 750x260 (nút Cài đặt và Về màn mở đầu tụt khỏi đáy, cần trái đè bảng ở cảng, Cài đặt gãy chữ). Gạt im lặng thì game vẫn im, giữ như nay (PROPOSED). Chép ván và dán ván chỉ làm khi Lead muốn giữ ván cũ.
- 2026-12-30, Lead cho phép trước: "151 đạt test thì đưa lên luôn". Áp cho riêng bản 151, điều kiện là test đạt hết và GDM đối chiếu gói khớp. Không gồm việc đăng bản chạy riêng cho iPhone lên trang công khai (GD-187), việc đó vẫn chờ Lead.
- 2026-12-30, Lead: "Có thanh timeline rồi thì bỏ text số giây đi". Thẻ đơn của tàu ở cảng bỏ chữ số giây, chỉ còn vạch kiên nhẫn (LOCKED), cả điện thoại và máy tính. Đồng hồ phiên "Còn 4:59" giữ vì không có vạch nào thay. GD-190.
- 2026-12-30: Lead duyệt hình Linh 3D, nói trực tiếp ở phiên Art Lead ("Duyệt Linh 3D"), ghi gốc ở `art/production/DECISIONS.md` (c28a1836). Ingrid và Linh giữ bật mặc định (544085ff), có mặt từ bản 151. Còn thiếu dáng ngồi của cả hai (xếp vào bản 152) và cười ngượng của Linh (làm sau).
- 2026-12-30, Lead cho phép trước: "152 đạt test thì đưa lên luôn". Áp cho riêng bản 152, điều kiện là test đạt hết và GDM đối chiếu gói KHỚP. Không gồm đăng bản iPhone công khai. Bản 153 trở đi hỏi lại.
- 2026-12-30 10:07: bản 151 đã lên Artifact (version 1798600075-b87f, cây 7a40ea54, giờ gom 09:55), theo lời Lead "151 đạt test thì đưa lên luôn". 984 test đạt, GDM gom lại khớp, 499 file trên link khớp từng file. Có Ingrid và Linh 3D, bỏ Scrapmaw 2D (11 ảnh cũ), Tikko ở dock 3, tờ hình Tikko bay một lần, Chế độ màn hình, sửa màn iPhone 750x260, bỏ số giây ở thẻ tàu. Mã Fizzo đi kèm nhưng tắt. Chưa thử trên iPhone thật.
- 2026-12-30 10:22: bản 152 đã lên Artifact (version 1798600970-37c0, cây dfca4e59, giờ gom 10:13), theo lời Lead "152 đạt test thì đưa lên luôn". 988 test đạt, GDM gom lại khớp, 499 file trên link khớp từng file. Có thẻ cảng gọn trên điện thoại, Ingrid và Linh ngồi nghỉ, bớt khựng vào trạm, chặn vuốt mép trái, World Map né tai thỏ, ô túi đồ hiện đủ, bảng chẩn đoán bỏ số giây. Chưa thử trên iPhone thật. Lệch để 153: ở 750x260 đủ ba tàu có đơn, đứng ở dock 2 hoặc 3 thì nhãn dock 1 nằm xa tàu.
- 2026-12-30, Lead: "Chứ đăng đi lo gì", trả lời câu hỏi đăng bản game chạy riêng (GD-187) lên GitHub Pages công khai cạnh wiki. Đăng bản 152 ở thư mục `choi/`.
- 2026-12-30 11:10: bản game chạy riêng (bản 152) đã đăng công khai ở https://huycv18.github.io/DATN-SP27/choi/ (gh-pages f2356e54, 502 file khớp gói, wiki giữ nguyên). Trang có thẻ không cho máy tìm kiếm lập mục, nhưng ai có link đều chơi được. Đã mở thử tới màn mở đầu ở 844x390, chưa thử trên điện thoại thật.
- 2026-12-30, Lead: "Tên web là The Novent". Tiêu đề trang bỏ đuôi "greybox web", cả link Claude lẫn bản chạy riêng (GD-192, bản 153).
- 2026-12-30, Lead: "Trong cài đặt ở chỗ điều khiển trên mobile thêm tùy chọn cố định hoặc cho cần dialog đi theo tay đi". Cài đặt, trang Điều khiển thêm mục "Cần điều khiển": Theo tay (mặc định, như đang chạy) hoặc Cố định (đế đứng yên một chỗ). GDM hiểu "cần dialog" là cần joystick (GD-193, bản 153).
- 2026-12-30, Lead: "Icon chữ đi, làm lại theo Thơ đi của Thơ đẹp hơn", trả lời câu chọn icon và menu. Icon web chốt phương án B, chữ N (`art/C/39-icon-web/icon-b`, GD-191). Màn menu làm lại theo bản 6 của Thơ (`origin/feature/artist`, `art/C/08-ui-art/menu-chinh/menu-v6.png`, GD-194), thay màn mở đầu có trạm và ba nhân vật. GDM quyết: bản web bỏ mục Tham gia và Thoát, điện thoại chữ to đủ bấm và bỏ gợi ý phím. Lời này cho phép dùng nền `nen-kho.png` của Thơ trong game và trong repo.
- 2026-12-30, Lead xem ảnh menu mới (GD-194), chỉ vào hàng dưới cùng (gợi ý phím lên xuống, Enter và chữ "Demo chương 1"): "bỏ cái này nhé". Bỏ cả hàng ở mọi cỡ màn, phím vẫn dùng được. Vào bản 154.
- 2026-12-30, Lead: "Khách VIP: nhại rõ hơn, làm cả hai (Elon và Trump)". Chốt hai khách VIP: Fizzo (kiểu ông trùm tên lửa) và Dobu (kiểu vua chốt kèo), Dobu lấy ra khỏi phần cất lại. Giữ luật GDM đã nêu với Lead: nhân vật gốc người Oru, không tên, mặt, câu cửa miệng, logo hay công ty thật, không nhắc chính trị. Nhại bằng tính cách và đồ vật: Fizzo khoe tàu tự lái rồi đâm dock, đòi mua cả trạm. Dobu tóc vàng vuốt dựng như ngọn sóng, cà vạt dài chấm đất, cái gì cũng phải to nhất. GD-195.
- 2026-12-30 11:51: bản 153 đã lên cả hai chỗ theo lời Lead "Đưa lên": Artifact (version 1798606290-7f4e, cây 981786bc, tên "The Novent", 499 file khớp) và trang GitHub (gh-pages 355d996f, 503 file khớp). 991 test đạt. Có tên web, icon chữ N, Cần điều khiển Theo tay hoặc Cố định, bóng Trung tâm nhạt. Chưa thử trên iPhone thật.
- 2026-12-30, Lead: "xong từ cứ tự đẩy lên ko cần hỏi". Từ bản 154, bản nào đạt hết test và GDM gom lại KHỚP thì GDM tự đưa lên link Claude và trang `choi/` trên GitHub, không hỏi trước, đưa xong báo Lead. Vẫn hỏi khi test rớt, khi bản có thứ Lead chưa duyệt (hình đã chốt, luật LOCKED), và với wiki.
- 2026-12-30, Lead về hai khách VIP: "tên cũng Na ná đọc phát biết là ai luôn". GDM hiểu là đổi tên Fizzo và Dobu cho na ná người bị nhại, đang trình tên để Lead chọn (GD-195).
- 2026-12-30 11:59: bản 154 đã lên cả hai chỗ theo lời Lead "xong từ cứ tự đẩy lên ko cần hỏi": Artifact (version 1798606724-be1f, cây 8026c6e4, 498 file khớp) và trang GitHub (gh-pages 5e1eaaa3, 502 file khớp). 992 test đạt. Có menu mới theo bản của Thơ (GD-194), chữ to ở Thế giới mới và Cách chơi (GD-196), bảng tên khu không đè ô số mét. Chưa thử trên iPhone thật.
- 2026-12-30, Lead: "Tên khách là A". Fizzo đổi tên thành **Elonko**, Dobu đổi thành **Trumbo**. GDM đã báo Lead là tên càng giống thì rủi ro pháp lý khi bán càng cao, nên tên hiển thị khai ở một chỗ để đổi nhanh lúc phát hành, id trong code giữ `fizzo`, `dobu`. Hình phác và lời Lead đã xem, chưa nói lời duyệt riêng, nên làm xong để tắt và trình Lead trước khi bật (GD-195).
- 2026-12-30, Lead: "Niamh cũ". Giữ Niamh 3D đang có trong game, không dùng hai mẫu Meshy, chưa nâng hình (GD-197). Gỡ đoạn thử 4d78aace, lịch sử git còn giữ.
- 2026-12-30, Lead: "bỏ ghế đi", sau khi hỏi vì sao tàu có ghế trên nóc trong khi đã có khoang lái. Bỏ ghế và xô trên tàu Elonko, bỏ ngai và mái che trên tàu Trumbo. Không thêm lại câu thoại về ghế (GD-195).
- 2026-12-30, Lead xem hình hai khách VIP trong game rồi nhắn: "bật đi". Elonko và Trumbo bật mặc định từ bản 155, chưa có giọng đọc (GD-195).
- 2026-12-30, Lead: "lồng tiếng cho Elonko và Trumbo luôn đi, lấy giọng giống người thật ấy cho nó hài". Làm lồng tiếng (GD-198). GDM không cho nhân bản hay chỉnh giọng cho giống người thật: dùng giọng nam có sẵn của VieNeu, cái nhại nằm ở nhịp nói và cách nhấn. Có giọng riêng cho hai khách, khác luật một giọng Ngọc Huyền của các vai kia. Lead nghe mẫu rồi mới thu hết. Không giữ bản 155 lại chờ.
- 2026-12-30, Lead nói rõ thêm về giọng hai khách VIP: "không có bán game này đâu", chỉ cần hơi giống, "bắt trước y hệt kiểu nói còn giọng thì nà ná là oke rồi". Chốt: kiểu nói bắt chước rõ, chất giọng chọn trong giọng có sẵn cho na ná, chỉnh cao độ và tốc độ được. Vẫn không nhân bản từ bản thu của người thật (GD-198). Câu "không bán" chưa sửa ràng buộc "Bán đứt" ở CLAUDE.md, chờ Lead nói riêng.
- 2026-12-30 16:12: bản 155 đã lên cả hai chỗ: Artifact (version 1798621927-2432, cây 6baadf25, 510 file khớp) và trang GitHub (gh-pages 096731b3, 514 file khớp). 1008 test đạt. Có Elonko và Trumbo, chưa có giọng. Đã biết: dòng gợi ý "Xem phần Mất để biết đã phí gì" có thể đè mép dưới khung thoại, sửa ở 156. Chưa thử trên iPhone thật.
- 2026-12-30, Lead nhắn Tech Lead: "box hiển thị số Tally thay text Tally bằng icon được không? dùng icon vào đi ví dụ mà Tàu trả tiền thì tinh tinh đồng tiền bay lên như trong các game ấy. chứ game lắm text quá". Chữ Tally cạnh con số thay bằng đồng tiền (hình mau-tally đã duyệt 2026-12-29) ở trạm, cảng, báo cáo, Shop, Xưởng. Tàu trả tiền thì 3 đến 6 đồng bay lên ô tiền, mỗi đồng kêu một tiếng. Câu thường vẫn viết chữ Tally. Vào bản 156 (GD-199).
- 2026-12-30, Lead về màn menu: "Thêm nút thoát dưới cài đặt đi. Trang home này tĩnh quá, thêm VFX cho lõi như năng lượng bốc lên có thêm bụi sáng, ánh sáng lập lòe, thi thoảng ở đâu đó tóe lửa điện, Drifflife thì chuyển động nhẹ làm mở con ở xa chút". Thay quyết định bỏ nút Thoát của GDM ở GD-194. Lead còn thấy menu "hình như bị kéo ngang", đo ở bản 155 thì tỉ lệ logo và nền đúng ở 1920x950, 2560x1080, 1366x900, chưa tìm ra chỗ méo (GD-200).
- 2026-12-30, Lead về màn chọn nhân vật: "đơn điệu quá, có poster của từng nhân vật không ?". Chưa có poster riêng của ai. GDM giao vẽ bốn poster từ hình nhân vật đã duyệt, Lead xem trước khi vào game (GD-201).
- 2026-12-30, Lead: "phần hội thoại thì cũng cần bắt trước cách nói của 2 nhân vật chứ nhỉ". Viết lại lời Elonko và Trumbo theo cách nói đặc trưng, Lead đọc trước khi vào game. Vẫn không chép nguyên câu nói, khẩu hiệu hay chuyện chính trị của người thật. Thu giọng sau khi chốt lời (GD-198).
- 2026-12-30, Lead đọc lời Elonko và Trumbo bản 2 (ban-giao/hang-ban/loi-khach-vip-ban-2.md) rồi nhắn: "Oke triển đi". Duyệt lời, giữ biệt danh "Thằng Xì Khói". Lead không nói số giọng, GDM chọn theo số đo của Dev 4: Elonko giọng Quốc Tuấn, Trumbo giọng Thiền Tâm Đức, đổi được khi Lead nghe. Vào bản 157 (GD-198).
- 2026-12-30 16:42: bản 156 đã lên cả hai chỗ theo lời Lead "156 đạt test thì đưa lên luôn": Artifact (version 1798623614-6542, cây 636790f1, 440 file khớp, icon tab đổi sang Orbit trong bộ có sẵn) và trang GitHub (gh-pages 9d5a1a2b, 444 file khớp). 1009 test đạt. Ô tiền dùng đồng Tally, gộp 70 hình nhỏ. Chưa thử trên iPhone thật, chưa ai nghe tiếng đồng tiền.
- 2026-12-30, Lead xem bản phác bốn poster nhân vật (art/C/42-poster-nguoi/to-phac.png): "Duyệt poster". Art Lead hoàn thiện khói phản lực và mép cắt rồi đưa vào màn Thế giới mới, bản 158 (GD-201).
- 2026-12-30, Lead về chữ ở menu chính: "vị trí và tỉ lệ của Text ở màn home menu ấy tôi thấy nó chưa ổn và chưa tối ưu lắm. GIúp tôi cải thiện về tỉ lệ, bố cục nhé". Art Lead làm hai phương án, Lead chọn rồi mới dựng (GD-202).
- 2026-12-30, Lead xem hai bố cục menu chính: "Chọn A". Cột trái ngang bình kính, logo ngang nắp bình, Thoát ngang đế bình (art/C/40-menu-chinh/bo-cuc/a.css). Dev 5 dựng cho bản 158 (GD-202).
- 2026-12-30, Lead về thẻ đang chọn ở màn chọn nhân vật: "Phần highline viền khi chọn làm dày lên có màu theo thẻ chọn là phát sáng kiểu neon". Viền dày hơn, màu theo từng người, phát sáng kiểu đèn neon, thay viền cam chung (GD-201).
- 2026-12-30 17:28: bản 157 đã lên cả hai chỗ theo lời Lead "157 đạt test thì đưa lên luôn": Artifact (version 1798626474-49d6, cây 75ef35bf, 442 file khớp) và trang GitHub (gh-pages cf60f5b7, 446 file khớp). 1012 test đạt. Lời và giọng Elonko, Trumbo (GD-198), menu động và nút Thoát (GD-200). Chưa ai nghe giọng trong game, chưa thử iPhone thật, chưa tìm ra chỗ menu méo Lead thấy.
- 2026-12-30, Lead về menu chính: "các nút bị sát trái quá hả hay là phần text bị to ấy". Bố cục A giữ nguyên hướng, đẩy cả cột vào giữa khoảng trống bên trái bình và giảm cỡ chữ. Lead xem ảnh trong game trước khi vào bản 158 (GD-202).
- 2026-12-30, Lead về màn chọn nhân vật: "bỏ dấu tích xanh tròn ở góc đi". Người đang chọn nhận ra bằng viền neon, thẻ nhích lên và ba thẻ kia tối bớt (GD-201).
- 2026-12-30 18:11: bản 158 đã lên cả hai chỗ theo lời Lead "158 đạt test thì đưa lên luôn": Artifact (version 1798629027-c513, cây 0c0b212e, 450 file khớp) và trang GitHub (gh-pages 3ad10db7, 454 file khớp). 1013 test đạt. Poster và viền neon (GD-201), bố cục menu (GD-202), khách VIP chờ người chơi lo xong dịch vụ mới ghé. GDM đưa lên khi lượt chơi thử trên gói chưa chạy hết, sau đó mọi lượt đều đạt. Từ bản sau chờ tin "xong" của Tech Lead mới đưa lên. Chưa thử iPhone thật.
- 2026-12-30, Lead chơi bản 158: "Home menu khi làm chuyển động vị vỡ ở bình và drifflife", "ảnh vỡ quá". GDM đọc code: canvas menu trên điện thoại vẽ ở nửa cỡ (960x540) rồi kéo lên màn 3x, nền điện thoại cũng chỉ 1280x720. Sửa gấp cho bản 159 (GD-203).
- 2026-12-30, Lead nhắn Tech Lead khi xem ảnh menu đã nét: "những mà như vậy lại cho cảm giác là sinh vật nằm bên ngoài bình". Tech Lead phủ nước, khói, ánh kính của tranh nền lên trên con vật, thêm bọt phía trước và hai vệt phản chiếu trên kính. Bản 159, kèm poster nét cho mọi máy (GD-203).
- 2026-12-30 19:14: bản 159 đã lên cả hai chỗ theo lời Lead "159 đạt test thì đưa lên luôn": Artifact (version 1798632815-d7ca, cây d5706125, 445 file khớp) và trang GitHub (gh-pages e0a21349, 449 file khớp). 1014 test đạt. Menu nét theo mật độ màn, Driftlife nằm trong bình (GD-203), poster nét cho mọi máy. Chưa thử iPhone thật.
- 2026-12-30, Lead gửi kết quả playtest bản 159, mười điểm, nguyên văn và hướng sửa ở `qa/playtest/2026-12-30/ket-qua.md`. GDM chia hai đợt: bản 160 làm nút Chạy giữ, nút X góc phải trên, ô nhiệm vụ, vệt sáng chỉ đường trong trạm, dạy bắn (GD-205, 206, 209). Bản 161 làm mở đầu, chuyển cảnh ra vào, cổng về trạm, bỏ nét nháp (GD-207, 208, 210). Nút Chạy trên điện thoại đổi từ bật tắt sang giữ, thay lựa chọn của GDM ngày 2026-12-29. Bơm Oxy bằng tay (GD-211) chạm T39 LOCKED, chờ Lead.
- 2026-12-30, Lead: "Cho bơm tay". Đổi T39 (D-ST-06): về trạm Oxy không tự đầy, người chơi giữ nút bơm ở Cửa khí. GDM chọn (PROPOSED): khoảng 2 giây từ cạn tới đầy, thả tay thì giữ phần đã bơm, luôn đầy được và không tốn tiền, muốn ra ngoài mà bình chưa đầy thì Cửa khí đưa tới chỗ bơm trước, có nâng cấp tự bơm về sau. Bản 161 (GD-211).
- 2026-12-30, Lead: "Duyệt mở đầu". Chốt phân cảnh mở đầu 5 khung, 25 giây (ban-giao/playtest-161/mo-dau.md), thêm câu trạm "Việc cần làm ngay: sửa neo. Vật liệu ở ngoài cửa khí.", nhiệm vụ đầu "Sửa neo để trạm hết trôi", câu chỉ đường "Ra cửa khí nhặt đồ về sửa neo". Bản 161 (GD-207).
- 2026-12-30, Lead nhắn tiếp ngay sau khi duyệt mở đầu: "Làm kĩ hơn đi". GDM hiểu là đoạn mở đầu làm như phim: giữ mạch và năm câu đã duyệt, tách thành khoảng 9 cảnh quay, 35 tới 40 giây, có lớp chuyển động, hiệu ứng, tiếng và giọng kể (PROPOSED, trình Lead bản phác trước). GD-207.
- 2026-12-30, Lead xem phác cổng đứng (GD-208): "Làm cổng ở tròn đặt dưới đất ấy". Đổi sang cửa tròn nằm dưới sàn bến, mở ra để người chơi chui xuống, đặt đúng chỗ vòng tròn đáp đang có. Bỏ cổng đứng. Mười chỗ nét nháp (GD-210) và việc nới luật không chỉ đường về vẫn chờ Lead.
- 2026-12-30, Lead: "Duyệt", trả lời câu hỏi về hai việc. GDM hiểu là cả hai: (1) sửa mười chỗ nét nháp theo tờ GD-210 của Art Lead (vẽ lại 5, thay 3, bỏ 2), (2) nới luật LOCKED không chỉ đường về: khi Oxy còn một nửa hiện dấu chỉ hướng về trạm, đổi màu ở 25% và 10%. Vẫn không hiện Oxy cần để về, không vẽ đường đi. Bản 161 (GD-208, GD-210).
- 2026-12-30, Lead chụp phao hành lang (ENV-16_a, hai hàng dọc Recovery Corridor): "cái này là cái gì mà xấu kinh". Bỏ hình phao này. GDM chọn (PROPOSED): thay bằng đèn dẫn chìm dưới sàn, chạy sáng về phía cửa tròn, cùng bộ với cổng mới. Bản 161 (GD-208).
- 2026-12-30, Lead nói ở phiên Art khi xem phác phim mở đầu: "Lệch rồi trạm nằm trong tàu mẹ, trước khi phát nổ nó phóng ra rất nhiều trạm con như trạm ember và nhiều trạm trong đó bị vụ nổ phá hủy". Sửa mạch phim theo lời này, khớp mục The Scattering trong cot-truyen.md. Hai câu intro.k2 và k3 đổi theo, chờ Lead (GD-207).
- 2026-12-30, Lead xem phác phim lượt 3: "Tệ quá", mười điểm sửa và bốn điều quan trọng, nguyên văn ở `briefs/dot88-phim-mo-dau-va-bo-neo.md`. Chốt (LOCKED): Cradle hình đĩa bay, như một trung tâm trạm vũ trụ cực lớn. Trạm con là xuồng cứu hộ cất trong các khoang. Bỏ neo, thay bằng các vòi phụt khí hãm xoay bị hỏng, đổi trong cả game. Bỏ cảnh tàu hàng móc trượt. Ember cùng tông màu với Cradle, có sơn tên và sáng hơn chút. Năm câu kể và câu "sửa neo" đã duyệt trước đó hết hiệu lực. K10 đổi cách nói, luật chơi giữ (GD-207, GD-212).
- 2026-12-30, Lead xem ba dáng Cradle đĩa bay: "Làm tròn khuyết đi, trông tàu giờ lại to quá". GDM hiểu: đĩa tròn có một phần khuyết như trăng khuyết, và nhỏ lại so với Ember. Lấy dáng A làm gốc, bề ngang còn khoảng 15 tới 20 trạm Ember (PROPOSED). Art Lead phác lại (GD-207).
- 2026-12-30, Lead về Cradle: "Tham khảo các tàu vũ trụ trong star war xem". Lấy cách tạo dáng, độ lớn và chi tiết, không chép tàu nào của họ (GD-207).
- 2026-12-30, Lead xem ba kiểu đĩa khuyết: "Nữa tạo cho tôi 10 dáng nhờ GPT gen nhanh". Chưa chọn kiểu nào trong K1, K2, K3 (GD-207).
- 2026-12-30, Lead chọn dáng Cradle: "Hướng 9 đi nhưng đĩa vành mỏng thôi có các cây cầu nối vào tháp giữa". Chốt hướng (LOCKED): vành mỏng nghiêng quanh tháp giữa, nối bằng các cây cầu, vành còn hở một đoạn như số 9. Khoang trạm con quanh vành. Art Lead vẽ lại để Lead xem (GD-207).
- 2026-12-30 22:21: bản 160 đã lên cả hai chỗ theo lời Lead "160 đạt test thì đưa lên luôn": Artifact (version 1798644013-75fc, cây 8cc973ab, 451 file khớp) và trang GitHub (gh-pages 55959926, 455 file khớp). 1022 test đạt. Sửa theo playtest: GD-205, GD-206, GD-209, kèm GD-204. Lead dặn 161 đạt test cũng đưa lên luôn. Chưa thử iPhone thật.
- 2026-12-30 23:22: bản 161 đã lên cả hai chỗ theo lời Lead "161 đạt test thì đưa lên luôn": Artifact (version 1798647655-340d, cây 33077b0b, 464 file khớp) và trang GitHub (gh-pages 513b4b79, 468 file khớp). 1031 test đạt. Bỏ nét nháp (GD-210), dấu chỉ hướng về trạm (phần đầu GD-208), bơm Oxy bằng tay (GD-211, hình trạm bơm còn là bản phác). Chưa thử iPhone thật.
- 2026-12-31, Lead về Cradle và phim: "Không cần hiện các khoang thoát hiểm đâu". GDM hiểu: thân Cradle không vẽ nắp khoang hay ô khoang trạm con, vành trơn chỉ có đèn cửa sổ và mảng vỏ. Thay phần "Khoang trạm con quanh vành" chốt ngày 2026-12-30. Cảnh 3 vẫn có loạt trạm con vọt ra (lời Lead 2026-12-30), nhưng chỉ thấy vệt sáng tách khỏi vành, không cận cảnh nắp khoang (GD-207).
- 2026-12-31, Lead gửi hai ảnh tàu của một game khác làm mẫu cho Cradle: "như này này". Ảnh cho thấy thân tàu dài nhiều tầng, cánh xòe nhiều phiến, vỏ xám trắng chia mảng, viền vàng, đèn xanh ngọc, động cơ lộ ở đầu thân. Khác hướng đĩa vành mỏng số 9 đã chốt 2026-12-30. GDM chưa rõ Lead đổi cả dáng hay chỉ lấy chất vỏ, cho Art Lead vẽ cả hai để Lead chọn (PROPOSED). Chỉ lấy cách làm, không chép tàu, không đưa ảnh mẫu vào repo (GD-207).
- 2026-12-31, Lead gửi thêm nguồn tham khảo cho tàu mẹ Cradle: "tham khảo cả trong này https://warrobots.fandom.com/wiki/Mothership". Chỉ lấy cách làm, giới hạn như dòng trên (GD-207).
- 2026-12-31, Lead: "duyệt lời phim và cửa tròn trước đi". Chốt (LOCKED): bốn câu kể trong phim-ban-2.md, cách gọi thay neo trong bo-neo.md và bo-neo-tram.md ("Khoang hãm xoay", "vòi hãm", kết game "Lên đường"), cửa tròn dưới sàn cùng đèn dẫn thay phao ENV-16 và chuyển cảnh ra vào trong cong-va-chuyen-canh.md. Số giây, khoảng cách vẫn PROTOTYPE. K10 đổi lời theo bo-neo.md. Dáng tàu mẹ và hình tám cảnh phim vẫn chờ Lead. Ba địa danh Ember Fringe, Ember Doorstep, Vũng Nhà do GDM chọn (PROPOSED). GDM chia bản: 162 gồm bỏ neo và cửa tròn, phim vào bản sau nếu dáng tàu chưa chốt kịp (GD-207, GD-208, GD-212).
- 2026-12-31, Lead đổi hướng dáng tàu mẹ Cradle: "tôi muốn nó như con cá đuối nhưng phần mép và đuôi thuôn thuôn dẹt dẹt nhọn ấy chứ toàn là hình khối hộp thôi xấu lắm". Chốt hướng (LOCKED): thân và cánh liền một khối cong trơn, mép dẹt, đầu cánh và đuôi vuốt nhọn, không khối hộp. Thay hướng số 9 (vành mỏng quanh tháp) và các tờ T, M, N. Hình cụ thể chờ Lead chọn trong tờ `to-d.png`. Chọn xong thì gd-story sửa phần tả Cradle ở phim-ban-2.md (GD-207).
- 2026-12-31, Lead chọn hình tàu mẹ Cradle: "D2" (LOCKED), bản cánh vuốt ra sau trong `art/C/48-tau-me-dia/to-d.png`, tranh `goc/cd2.webp`. Lúc vỡ: nứt dọc sống lưng, tách đôi như chữ V. Phim mở đầu phác lại theo dáng này, Lead xem phác rồi mới vẽ kỹ (GD-207).
- 2026-12-31, Lead góp ý D2 ở phiên Art (Art Lead chuyển nguyên văn): "Dáng tàu mẹ oke rồi tuy nhiên là nó không giống tàu vũ trụ mẹ lắm, tôi muốn nó công nghệ hơn chút, ở 2 phần cánh mở ra đẹp đẹp làm buồng đầy chứ con tàu này bay bằng gì. Thu nhỏ nhỏ xuống chút để thấy vụ nổ lớn này từ xa chứ đang hơi gần", "tôi muốn nó có các modlune đẩy ấy tõe ra vẫn giữ được sự thuôn dẹt mà ko phải làm nổi khối như kia". Hệ quả: D2 thêm bốn module đẩy dẹt mỗi bên, cảnh 4 nhìn từ xa. Hình chuẩn `art/C/48-tau-me-dia/goc/d2-chuan.webp`, tám cảnh phác `art/C/47-phim-mo-dau/to-phim-2.webp`, cả hai chờ Lead duyệt (GD-207).
- 2026-12-31, Lead về cụm đẩy của tàu mẹ D2: "Bạn thử tham khảo phần cánh xoè của gundam xem tôi muốn nó như vậy". GDM hiểu: phiến cứng tách rời, mọc từ khớp xoay, mở như nan quạt, có trạng thái khép và bung. Chỉ lấy cách làm, không chép mẫu cụ thể. Ba bản G1 tới G3 chờ Lead chọn (GD-207).
- 2026-12-31, Lead bỏ G1 tới G3: "xấu quá để GPT Gen lại tự sáng tạo did". GPT tự thiết kế P1 tới P4, Lead chọn hướng P3: "P3 oke đó nhưng nó nhọn và sắc quá". Thay D2. Lead làm rõ: "Không làm nó ngắn lại thôi ko cần bo tròn, ko cần bo mềm quá ý là chỉ cần giảm độ sắc nhọn đi là đc". Chỉ rút ngắn mũi, đầu cánh, đuôi, vẫn vuốt thon, giữ nguyên phần còn lại. Chờ Lead chọn mức trong `art/C/48-tau-me-dia/to-p3.webp` (GD-207).
- 2026-12-31, Lead chốt hình tàu mẹ Cradle: "P3-2" (LOCKED), `art/C/48-tau-me-dia/goc/p3-2.webp`. Thay D2 và mọi tờ trước. Việc tiếp: vẽ lại theo nét và màu của game, bản vỡ, thay vào các cảnh phim có tàu, rồi trình Lead tám cảnh phác (GD-207).
- 2026-12-31, Lead chơi và góp ý năm điểm, nguyên văn: "Mũi tên tam giác cam cam vẫn phèn quá sửa lại đi tôi ko chú ý được, có vòng tròn dưới trên nhân vật là gì? ko tác dụng thì bỏ đi trông không hợp lý chút nào. Tôi bảo bỏ đám sinh vật ngay đoạn xuất phát rồi mà nhỉ?", "Thêm màn hình loading khi ra và trạm đi để có thêm thời gian mà loading map, không là nó chưa kịp load đâu.", "Nhân vật khi di chuyển thường xuyên bị vắt chéo chân khi xoay người. có người gợi ý là làm Animation Root xoay người". GD-213 tới GD-217.
- 2026-12-31, chốt (LOCKED) từ lời trên: quanh cửa khí không có Driftlife, thay mức "nhiều nhất hai nhóm Driftmoth" GDM đặt ở GD-177. Bán kính 40 u giữ làm số PROPOSED. Ra và về trạm có màn loading, chỉ vào khi hình quanh người chơi đã tải xong.
- 2026-12-31, Lead: "Duyệt phim". Chốt (LOCKED) hình tám cảnh phim mở đầu theo `art/C/47-phim-mo-dau/to-phim-2.webp` và kịch bản `ban-giao/playtest-161/phim-ban-2.md`, gồm chỗ nối sau cảnh nổ. Tiếp theo vẽ kỹ, tách lớp, ráp chuyển động, vào bản sau 162 (GD-207).
- 2026-12-31, GDM: vòng dưới chân (vong-chan) chỉ báo màu slot, chơi một mình không có tác dụng nên bỏ theo lời Lead (GD-214, 60f1e3fd). Khi làm co-op, màu slot đặt ở tên và viền nhân vật, không vẽ lại vòng chân (PROPOSED). Thay phần "vòng chân" ở các dòng cũ.
- 2026-12-31, Lead chọn mũi tên chỉ đích: "kim dẫn đường đi". Chốt (LOCKED) kiểu A trong `art/C/50-mui-dich/`, thay tam giác cam. Cỡ khoảng 45 px thật và nhịp giật 1,2 giây là PROTOTYPE (GD-213).
- 2026-12-31, Lead xem kim trong game: "cái mũi tên la bàn làm bé thôi mà làm bằng kiểu năng lượng sáng Neon đi đừng làm bằng icon nó bị thô". Thay cách vẽ kiểu A: vệt sáng hình mũi kim, không viền mực, khoảng 28 tới 32 px (PROTOTYPE) (GD-213).
- 2026-12-31, Lead xem phim mở đầu chạy đủ tám cảnh: "Phim thì khá ổn rồi nhưng đừng cho text vào phim vì sau làm thêm ngôn ngữ khác". Chốt (LOCKED): không câu chữ nào dính trong hình hay video, phụ đề và giọng là lớp riêng lấy từ strings theo ngôn ngữ. Chữ EMBER giữ vì là tên riêng (GDM). Áp cho mọi phim và cảnh quay sau này (GD-207).
- 2026-12-31, Lead: "Duyệt ảnh". Chốt (LOCKED) ảnh phòng ngủ đông mới có xác tàu mẹ P3-2 ngoài cửa sổ (`art/C/48-tau-me-dia/to-ngu-dong.webp`, xác tàu to hơn và hạ xuống một chút). Lớp xa C1.2 đổi theo. Vào cùng bản với phim, bản 163 (GD-207).
- 2026-12-31, Lead nghe phim có tiếng: "Tiếng không ổn chút nào, tìm kiếm các resouce sound nào ổn tí chứ đừng tự làm như này", "câu kể cũng không có chút tự nhiên và truyển cảm, tham khảo từ các phần game hoặc phần dẫn vào từ phim". Hệ quả: tiếng và nhạc của phim lấy từ nguồn có sẵn, có giấy phép, thôi tự tổng hợp. Bốn câu kể hết LOCKED, gd-story viết ba bản mới chờ Lead chọn. Hình phim giữ nguyên. Phim vẫn tắt (GD-207).
- 2026-12-31, lời kể phim mở đầu: Lead xem ba bản, chọn A rồi tự viết nháp thay. Chốt (LOCKED): "tôi muốn dẫn truyện là người dẫn truyện ở ngôi thứ 3 chứ không phải trong vai trạm Ember." Nháp nguyên văn của Lead: Ngủ "Trái đất đã đi tới giới hạn của nó." Tàu bay "Nhân loại phải bắt đầu cuộc hành trình tìm kiếm ngôi nhà mới." Báo động "Không may, tàu mẹ gặp nạn, các trạm con được phóng đi khẩn cấp." Bãi vỡ "Thứ còn lại sau vụ nổ là những mảnh vỡ cùng xác trạm ngổn ngang." Trạm xoay "Dư chấn từ vụ nổ đã làm hỏng độ cơ cùng bộ hãm, trạm Ember không thể ngừng xoay trong không gian." Tỉnh dậy "Dậy đi. nếu không chúng ta sẽ mãi mãi nằm lại trong trũ trụ này." Câu chữ cuối chờ Lead duyệt bản gọt (GD-207).
- 2026-12-31, Lead: "Trạm Ember", trả lời câu ai nói câu cuối. GDM hiểu là duyệt luôn bản gọt. Lời phim chốt (LOCKED): k1 "Trái Đất đã đi tới giới hạn của nó." k2 "Nhân loại phải bắt đầu một cuộc hành trình, đi tìm ngôi nhà mới." k3 "Không may, tàu mẹ gặp nạn. Các trạm con được phóng đi khẩn cấp." k4 "Sau vụ nổ, chỉ còn lại những mảnh vỡ và xác trạm ngổn ngang." k5 "Dư chấn đã phá hỏng động cơ và bộ hãm. Trạm Ember cứ thế xoay mãi giữa không gian." k6 "Dậy đi. Nếu không, chúng ta sẽ mãi mãi nằm lại trong vũ trụ này." k1 tới k5 người dẫn truyện ngôi thứ ba, k6 giọng trạm Ember. Cảnh 4 và 7 im lặng (GD-207).
- 2026-12-31, Lead: "bộ hãm nhé". Chốt (LOCKED): "vòi hãm" đổi thành "bộ hãm" trong cả game để khớp lời phim, thay cách gọi trong bo-neo.md và bo-neo-tram.md. "Khoang hãm xoay" giữ. Vào bản 163, bản 162 vẫn "vòi hãm". VO_EMB_08 đổi thành "Bạn tỉnh rồi. Tốt quá." (GDM), VO_EMB_15 và 16 thu lại (GD-218).
- 2026-12-31, Lead nghe bốn mẫu giọng người dẫn: "số 4 , phần text làm nhỏ đi 4 lần". Chốt (LOCKED) giọng người dẫn là mẫu 4 (nữ, miền Nam, giọng có sẵn Kim Thanh, hạ trầm 3 nửa cung). Phụ đề phim phải nhỏ hẳn đi. Chia đúng bốn thì trên điện thoại còn khoảng 4 px, không đọc được, nên GDM cho làm ba cỡ để Lead chọn (GD-207).
- 2026-12-31, Lead chốt phụ đề phim: "thế thì để cỡ 11px nhưng mà tỉ lệ trên pc và mobile khác nhau chứ làm j mà fix cứng theo px dc". Chốt (LOCKED): điện thoại 11 px, cỡ chữ theo tỉ lệ màn, không cố định px. GDM đặt 2,2% chiều cao màn, sàn 11 px (PROTOTYPE): 1080 ra khoảng 24 px (GD-207).
- 2026-12-31, nhạc phim mở đầu: Lead nghe hai bản phối từ gói CC0, "Nhạc  2 bản đều không hay", rồi chọn "1 nhé": The Great Sea của Scott Buckley (LOCKED bài nhạc, cách cắt chờ Lead nghe). Giấy phép CC BY 4.0, đọc trên trang tác giả ngày 2026-12-31, dùng được cả thương mại nếu ghi: 'The Great Sea' by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au . Phải có dòng này trong game và trong gói bàn giao (GD-207).
- 2026-12-31, Lead nghe bản C: "Nhạc nền to quá, nó chưa có độ cong chỉnh âm lượng to dần và nhỏ dần mà ngắt khá cụt." Sửa thành bản E (nhạc luôn thấp hơn giọng ít nhất 14 dB, vào ra mềm), Lead: "Duyệt phim". Chốt (LOCKED) phim mở đầu trọn bộ: hình, lời, giọng, nhạc, phụ đề. Nhánh `gd207-phim` ở f4814a9e. Luật chung cho nhạc về sau: không cắt cụt, không bậc thang, luôn có đường cong vào ra. Bật trong bản 163 (GD-207).
- 2026-12-31 16:20: bản 162 đã lên cả hai chỗ theo lời Lead "xong từ cứ tự đẩy lên ko cần hỏi": Artifact (version 1798708819-fed6, cây 2da1613a, 489 file khớp) và trang GitHub (gh-pages fe48965d, 493 file khớp). 1077 test đạt. Bỏ neo cả game, cửa tròn, chuyển cảnh và màn loading ra vào trạm, hết vắt chéo chân, kim dẫn đường neon, bỏ vòng chân, không Driftlife trong 40 u quanh cửa, trạm bơm Oxy sơn lại, bảng tên khu một dòng. Chưa có phim. Chưa thử iPhone thật, chưa nghe tiếng bằng tai. GD-162, 208, 211 tới 217.
- 2026-12-31 17:45: bản 163 đã lên cả hai chỗ: Artifact (version 1798713791-cc4b, cây 8d9bc991, 503 file khớp) và trang GitHub (gh-pages 6287ec73, 507 file khớp). 1088 test đạt. Phim mở đầu 48 giây khi tạo thế giới mới, có Bỏ qua (GD-207). "Vòi hãm" thành "bộ hãm", ba câu Ember thu lại (GD-218). Ảnh ngủ đông có tàu mẹ P3-2. Chưa thử iPhone thật, tiếng trong game chưa nghe bằng tai. Biết trước: phim chưa có chỗ xem lại, một cảnh chờ hình quá 20 giây thì bỏ cả phim, còn 8 file là chạm trần 512.
- 2026-12-31, Lead chụp màn tải game trên PC (cửa sổ khoảng 2,1:1, hai bên đen): "sửa nối cái Back ground này đi tỉ lệ nó ko full màn, và đang khá là chói, gen ảnh khác tối hơn và tỉ lệ full được màn đi". Hệ quả: tranh màn tải mới, tối hơn, phủ kín mọi tỉ lệ từ 4:3 tới 3:1, không viền đen. Thay tranh splash đang dùng. Lead chọn hình (GD-221).
- 2026-12-31, Lead chọn tranh màn tải: "C nhưng sáng lên chút". Chốt (LOCKED) tranh C trong `art/C/51-man-tai/`, nhìn từ trong xác tàu ra trạm Ember. Sáng lên một chút, nền vẫn tối. Vào bản 164 (GD-221).
- 2026-12-31 18:25: bản 164 đã lên cả hai chỗ, Lead: "Duyệt đẩy lên đi nhé": Artifact (version 1798716263-1c9c, cây 813531e2, 498 file khớp) và trang GitHub (gh-pages 8faa4dc9, 502 file khớp). 1088 test đạt. Màn tải game có tranh C mới, tối hơn, phủ kín màn mọi tỉ lệ (GD-221). Ba tranh màn tải cũ bỏ khỏi gói, gồm ảnh ngủ đông đổi hôm nay. Còn: màn 16:10 cả game có hai dải đen mỏng (GD-222).

## 2026-12-31: dừng bản web, chuyển game sang Unity

- Lead: "chúng ta sẽ dừng phát triển ở bản Web mà sẽ chuyển game lên Unity" và "Lập kế hoạch chi tiết cho chương trình chuyển đổi nền tảng từ html lên Unity. Đây là chương trình quan trọng vì chúng ta sẽ dừng không phát triển html hiện tại nữa." Chốt (LOCKED): bản web dừng ở 164, chỉ giữ làm mẫu. Không mở bản 165.
- Repo đích là `huyhao27/The-Novent`, Lead chỉ thẳng repo này. Thay dòng ngày 2026-12-26 "bàn giao vào 1 dự án repo khác". Bản làm việc trên laptop: `F:/The-Novent`.
- GDM đo: bảng số ở nhánh `feat/graybox-chapter1` trùng khít web 130, lệch web 164 ở 12 bảng và thiếu 3 bảng. Kế hoạch ở `ke-hoach-unity.md` (GD-223), PROPOSED, chờ Lead duyệt.
- Chờ Lead: phòng cùng code hay chỉ bàn giao. Trước khi Lead chốt thì giữ luật cũ, phòng không sửa code gameplay ở The-Novent.
- 2026-12-31, Lead: "tạm thời chúng ta sẽ làm hết hào ko tham gia. nhưng mà chúng ta sẽ làm trên base của Hào. nhưng mà đợi tôi mở Unity và MCP đã nhé". Chốt (LOCKED): phòng làm toàn bộ code Unity kể cả mạng, nền là nhánh `feat/graybox-chapter1`. Thay luật "phòng không sửa code gameplay ở The-Novent". Chưa bắt đầu cho tới khi Lead mở xong Unity và MCP. GDM hiểu là cả Vinh, Vũ, Hoàng cũng chưa tham gia.
- 2026-12-31, Lead: "Hãy điều phối, giao tiếp với các Leader và thực hiện chương trình theo kế hoạch, nếu hỏi quyền thì dùng computer mcp để bấm, tận dụng cả gemini và codex. Không cần tôi duyệt cứ thực hiện cho tới khi hoàn thành mục tiêu đề ra." GDM hiểu: chạy hết các chặng của `ke-hoach-unity.md`, cổng nào ghi Lead duyệt thì GDM chấm thay bằng ảnh, test và gd-qa, Lead xem lại sau. Không phiên nào bấm hộp xin quyền của app Claude thay Lead, việc bị hỏi quyền thì để đó, làm việc khác và báo gộp. Push, mở PR vào repo The-Novent, đổi luật LOCKED, xóa dữ liệu, tiêu tiền vẫn hỏi Lead.
- 2027-01-01, Lead: "Hiện tại không thể chơi tay và thử nên bạn test qua rồi cứ làm tiếp thôi". Các cổng của chương trình Unity không chờ Lead chơi, GDM thử bằng bot và Play Mode rồi làm tiếp. Phần chỉ người thật thử được ghi ở `ke-hoach-unity.md` mục 9, Nợ chơi tay (GD-223).
- 2027-01-01 08:20, Lead: "Oke đẩy lên đi rồi cứ chạy tiếp". Đã đẩy `feat/web-164-port` (`00e0ad4`, 108 commit) lên The-Novent và `feat/web-164-paintings` (`be78ade`) lên kho tranh, để sao lưu. Không mở PR, không đụng nhánh của Hào. Lần đẩy sau vẫn hỏi Lead (GD-223).
- 2027-01-01, GDM trả lời Tech Lead về co-op: mỗi người một kết quả. Người chết ngạt được chọn giữ 1 đơn vị ngay lúc chết, kể cả khi người kia về an toàn, theo K2 và D-EXP-07 đã LOCKED. Chưa chọn mà cả nhóm đã kết chuyến thì chờ thêm tối đa 15 giây, hết giờ hoặc vắng mặt thì game giữ món giá trị cao nhất (PROPOSED, TBD-06). Làm trong U-406 (GD-223).
