# GDD hệ thống: Cốt truyện

Project: game-moi (The Novent). Chủ sở hữu: gd-story. Trạng thái: viết lại 2026-12-23 theo gói bàn giao 22/12. Nguồn: `config/DecisionRegister.csv`, `gdd/00-khung-game.md`, `nguon/goi-2212/`. Chương 1 nối các hệ thống ở [chuong-1.md](chuong-1.md).

- Mọi tên riêng tiếng Anh là [TẠM]. Từ dùng theo từ điển khung mục 10.
- Nhãn `MVP` và `Sau MVP` theo khung mục 12: chương 1 là MVP, chương 2 tới 5 là Sau MVP.
- Nhãn trạng thái (LOCKED, PROTOTYPE, REFERENCE, PROPOSED, TBD) theo khung. Luật, số, mốc không ghi nhãn trạng thái là REFERENCE: nội dung truyện giữ từ bản cũ, chưa kiểm trên build.

## Tóm tắt

Hệ thống cốt truyện giữ bối cảnh, năm chương, nhân vật truyện, tên riêng và luật về cách truyện chen vào vòng ngày. Hệ thống cho người chơi lý do để đi xa hơn (ai đã đánh Cradle, đường nào tới Solace, rồi ai dựng lời nói dối đó và làm sao rời được bãi vỡ) và cho các hệ thống khác một trật tự mở nội dung. Tầng: tính năng và trình bày. Ưu tiên: chương đầu cho MVP, các chương sau cho bản đầy đủ. Phụ thuộc chính: [map](map.md) (nơi đặt manh mối và người vớt), [trạm và cảng](tram-va-cang.md) (quest mở tính năng, thương nhân), [combat](combat-driftlife.md) (The Wardens, boss), [UX](ux-ui.md) (hộp thoại, Sổ tay).

## Hiện hành

- Phản diện là Daskel, tên độc tài của hành tinh Sennar. Hắn đảo chính lật đổ Steward Ilvane, người chủ trương chung sống hòa bình sau The Meeting War. Chế độ và quân đội của hắn là The Wardens. Cái nhìn loài người tham lam, xấu tính là cái nhìn phiến diện của riêng hắn, sinh từ hận thù vì cha hắn chết trong cuộc chiến đó (khung B3, B5).
- Solace là thông tin mồi (khung B4). Lodestar Survey, hồ sơ tả một hành tinh sống được tên Solace và đường tới đó, do chế độ của Daskel dựng và phát qua The Lattice. Thương nhân trung lập chuyển nó đi mà không biết. Hồ sơ dẫn Cradle vào điểm phục kích: The Scattering.
- Sevra Ilvane, con gái Ilvane và người thừa kế hợp pháp, giả làm thương nhân Ilsume. Tổ Ember cứu cô ở mốc đóng chương 3. Cô cùng mạng lưới The Kindling chuẩn bị lật đổ Daskel.
- Chương 1 tới 3 người chơi sống sót và tìm đường tới Solace. Chương 4 lộ ra Solace là mồi và Sevra kể chuyện đảo chính. Chương 5 là hộ tống Sevra, nối tình báo qua giờ giao thương, đánh Warden Rig khi cách mạng nổ ra, rồi rời neo.
- Kết: cách mạng thành công, Sevra lên nắm quyền và trao tọa độ một hành tinh có sự sống thật. Ember rời neo lên đường. Hành trình tới đó để cho phần sau.
- Truyện có 5 chương, 40 mốc, đi một đường, không rẽ nhánh, một kết.
- Chương 1: cứu Ingrid, rồi Linh, rồi giao đơn hướng dẫn, rồi mới tới Scrapmaw. Scrapmaw giữ khoang máy và lõi mà động cơ Ember cần, chỉ có một cách kết là hạ (LOCKED D-C1-01, 05, 10).
- Qua chương 1 cần giờ giao thương hướng dẫn, van tiết lưu, loot Scrapmaw và vật liệu động cơ giai đoạn 1. Không có ngưỡng số ngày, số giờ giao thương hay Hạng cảng (LOCKED D-ECO-01, 02).
- Người được cứu tỉnh ngay trong ngày (LOCKED D-ST-05).
- Vật manh mối chỉ đặt ở khe M của map nhánh, vật nhiệm vụ ở khe V. Vật nhiệm vụ không bao giờ mất vĩnh viễn, nộp không tiêu vật. Mọi cảnh bỏ qua được. Không có trạng thái thua của truyện.
- Mốc xong ngay khi điều kiện đúng, không chờ cảnh. Chương đóng và vùng mới mở theo mốc đóng chương.
- Cảnh truyện chỉ diễn ra ở điểm nghỉ của vòng ngày. Ngoài không gian chỉ có lời radio một dòng, không chặn điều khiển.
- Năm người vớt: Ingrid Halvorsen (Kỹ sư), Linh Tran (Thông dịch viên), Rafael Ortega (Hoa tiêu), Amara Okafor (Nhà sinh học), Yusuf Demir (Trưởng cảng). Sửa khoang của người đó thì mở chức năng (K12).
- Mọi luật đúng với 1 đến 4 người. Tiến trình truyện là của chung thế giới.


## Danh mục sơ bộ (để vai khác đọc, bản đủ ở các mục dưới)

### Tên riêng thế giới

| Tên [TẠM] | Là gì |
|---|---|
| United Accord | Liên minh các quốc gia đóng đoàn di cư |
| Cradle | Tàu mẹ |
| Seed Station | Loại trạm con, mỗi trạm 4 buồng ngủ đông |
| Station Ember | Trạm của người chơi |
| Solace | Hành tinh đích trong hồ sơ. Là thông tin mồi, không có thật. Hành tinh có sự sống thật do Sevra trao tọa độ ở kết, chưa đặt tên |
| The Scattering | Vụ phục kích làm nổ Cradle |
| The Wake | Bãi vỡ của Cradle, map tổng |
| The Veyl | Tên chung các chủng tộc ngoài hành tinh |
| The Wardens | Chế độ và quân đội của Daskel trên hành tinh Sennar. Không phải một chủng tộc |
| Sennar | Hành tinh quê của chủng tộc Sennari. Người chơi không tới |
| The Meeting War | Cuộc chiến nổ ra khi các hành tinh phát hiện ra nhau. Đã kết thúc từ lâu trước khi Cradle lên đường |
| The Kindling | Mạng lưới cách mạng của Sevra Ilvane: quân cách mạng và người nằm vùng |
| The Hearth | Căn cứ của The Kindling ở bãi vỡ, khoang ẩn trong Veyl Waypost |
| Driftlife | Sinh vật bản địa của vùng chân không |
| The Lattice | Mạng tin của thương nhân The Veyl trung lập |
| Lodestar Survey | Hồ sơ mồi: tả hành tinh Solace và đường tới đó |
| Tally | Đồng tiền duy nhất |

### Trạm con có tên

| Tên [TẠM] | Tình trạng | Mã map nhánh (gd-world) | Chương | Truyện đặt gì ở đó |
|---|---|---|---|---|
| Station Ember | Nhà của người chơi | Không | 1 | |
| Station Cinder | Xác | N1 | 1 | Buồng của Ingrid và Linh còn chạy, hai buồng khác đã tắt |
| Station Wick | Xác | N2 | 2 | Buồng của Rafa, vết phá từ ngoài vào |
| Station Lantern | Còn người sống | N3 | 2 | Odile, Bram, Amara đang thức ở đây |
| Station Flint | Xác, bị lính The Wardens chiếm làm trạm săn bắt | N6 | 3 | Không có người để vớt, manh mối cú lật Driftlife |
| The Raft | Cụm trạm con ghép của The Remainers | N5 | 3 | Elias, Wren |

### Chủng tộc The Veyl

| Chủng tộc [TẠM] | Một dòng | Thương nhân có tên | Loại tàu (gd-quan) |
|---|---|---|---|
| Oru | Dân gom phế liệu, tàu nhỏ, đi lẻ, tò mò | Tikko | TA01. TA02 là dân Oru vãng lai, không có tên riêng |
| Sennari | Dân của hành tinh Sennar: thương hội lớn, trọng nghi thức. Chủng tộc của Daskel và Sevra | Ilsume (tên giả của Sevra Ilvane) | TA04. TA09 là người đưa hàng gấp của một thương hội Sennari, không có tên riêng. TA11 là tàu của The Kindling. TA08 là tàu của Maro |
| Aelith | Nhà sưu tầm sinh vật sống | Vaeth | TA05 |
| Brakk | Dân chở hàng nặng, ít lời, không nói thẳng giá | Dromm | TA06 |
| Kesh | Dân buôn tin, giữ The Lattice | Nhem | TA10 |

- Tàu của con người: TA03 xuồng tiếp tế của Lantern (Bram Kowalski), TA07 tàu của The Remainers (người của Elias Vance).
- The Wardens không phải chủng tộc: đó là chế độ và quân đội của Daskel, lính là người Sennari. Daskel (WD-P1) và Maro (WD-P2, tàu TA08) thuộc The Wardens.

### Nhân vật

| Tên [TẠM] | Mã (gd-character) | Vai | Xuất hiện |
|---|---|---|---|
| Nguyễn Việt, Jonas Weber, Mei Tanaka, Niamh Doyle | PC-1 đến PC-4 | Bốn hồ sơ mặc định của tổ Ember: kíp vận hành trạm, không có vai trò riêng (nhân vật người chơi, đổi tên được). Bản MVP cho chọn cả bốn | Chương 1 |
| Ingrid Halvorsen | RS-1 | Người vớt: Kỹ sư, xưởng | Chương 1, Station Cinder |
| Linh Tran | RS-2 | Người vớt: Thông dịch viên, khoang liên lạc và cảng | Chương 1, Station Cinder |
| Rafael Ortega (Rafa) | RS-3 | Người vớt: Hoa tiêu, khoang dẫn đường và bến Skiff | Chương 2, Station Wick |
| Amara Okafor | RS-4 | Người vớt: Nhà sinh học, phòng nghiên cứu và khoang sinh quyển | Chương 2, Station Lantern |
| Yusuf Demir | RS-5 | Người vớt: Trưởng cảng, thêm bến và tiện ích cảng | Chương 3, Veyl Waypost |
| Odile Laurent | NP-1 | Trưởng trạm Lantern | Chương 2 |
| Bram Kowalski | NP-2 | Trưởng xuồng tiếp tế của Lantern | Chương 1 (chỉ giọng), chương 2 |
| Elias Vance | NP-3 | Thủ lĩnh The Remainers | Chương 3 |
| Wren | NP-4 | Đứa trẻ sinh ra trên The Raft sau The Scattering | Chương 3, kết |
| Tikko, Ilsume, Dromm, Vaeth, Nhem | TR-1 đến TR-5 | Thương nhân The Veyl | Chương 1 tới 5 |
| Sevra Ilvane | NP-5 | Người thừa kế hợp pháp của Sennar, con gái Steward Ilvane. Giả làm thương nhân Ilsume tới mốc C3.8 | Chương 2 (dưới tên Ilsume), chương 3 tới 5 |
| Daskel | WD-P1 | Tên độc tài của Sennar, đứng đầu The Wardens, boss BS-5 | Chương 3 và 4 (lời phát), chương 5 |
| Maro | WD-P2 | Gián điệp của Daskel, giả làm thương nhân để săn Sevra, chỉ huy toán bắt cóc | Chương 3 |

### Năm chương (tóm tắt, mốc và manh mối đủ ở mục 2.5)

| Chương | Tên tạm | Map nhánh có truyện | Người vớt | Mốc đóng chương |
|---|---|---|---|---|
| 1 | Tỉnh dậy | N1 Station Cinder | Ingrid, Linh | Bắt được sóng của Lantern, mở Vành đai trong |
| 2 | Không cô độc | N3 Station Lantern, N2 Station Wick | Amara, Rafa | Thấy vết phá từ ngoài vào, mở Vùng trung tâm |
| 3 | Kẻ canh giữ | N4 Veyl Waypost, N5 The Raft, N6 Station Flint | Yusuf | Cứu Sevra khỏi toán bắt cóc của The Wardens, Sevra lộ danh tính |
| 4 | Tâm vụ nổ | N7 Cradle Interior | Không | Hộp ghi hành trình: Solace là mồi do Daskel dựng. Gói tin mật đầu tiên tới The Kindling. Mục tiêu đổi thành giúp Sevra lật đổ Daskel để rời được bãi vỡ |
| 5 | Rời neo | N8 Warden Rig | Không | Daskel thua ở Warden Rig, Sevra lên nắm quyền và trao tọa độ hành tinh thật. Ember rời neo |

## 1. Mục đích với người chơi

- Người chơi cảm thấy: mình đang lần ra vì sao mình ở đây. Mỗi map nhánh mới trả lời một câu và mở một câu.
- Người chơi quyết định: đi tìm manh mối kế tiếp ngay, hay làm thêm vài ngày cho trạm khỏe rồi mới đi. Truyện không ép nhịp.
- Phục vụ CP1 Exploration & Discovery (vũ trụ kể chuyện qua thứ người chơi vớt được) và CP5 Variety & Delight. Truyện cho CP3 có mặt người: mỗi khoang sửa xong có một người đứng trong đó. Một mình vẫn trọn, có bạn thì vui hơn (khung mục 6).
- 30 giây đầu: màn hình tối, tiếng báo động yếu, một buồng ngủ đông mở. Người chơi bước ra, thấy những buồng bên cạnh (đã tắt, hoặc đang mở nếu chơi nhiều người), thấy qua cửa sổ bãi vỡ đang xoay chậm vì trạm trôi. Một dòng radio tự động của trạm báo việc đầu tiên: ra cửa khí.

## 2. Luật kể chuyện

### 2.1 Luật

Số luật là khóa tham chiếu của các file khác, nên luật thêm sau nằm ở cuối, từ luật 19.

1. `MVP` Truyện chia 5 chương. Mỗi chương là một chuỗi mốc có thứ tự. Mốc sau chỉ mở khi mốc trước đã xong. Chương đóng khi mốc đóng chương đã xong, và chỉ mốc đóng chương mới mở vùng và map nhánh của chương sau. Chương 1 đóng theo K25 (LOCKED D-ECO-01, 02). Chương 2 tới 5 giữ cách gắn mốc đóng chương với giai đoạn động cơ (REFERENCE).
2. `MVP` Mỗi mốc có một danh sách điều kiện và đúng một nơi diễn ra. Mọi điều kiện trong danh sách phải cùng đúng thì mốc xong, không có điều kiện dạng "hoặc". Mỗi mốc xong đúng một lần trong một thế giới.
3. `MVP` Vật manh mối chỉ đặt ở map nhánh, tại khe M cố định theo bảng ở mục 2.5 (K7, LOCKED D-C1-05). Không vật manh mối nào đặt ở map tổng. Vật manh mối hiện ra từ lúc mốc ghi ở cột "Hiện từ mốc" mở, và nằm yên tại chỗ cho tới khi có người nhặt.
4. `MVP` Nhặt vật manh mối là ghi ngay vào Sổ tay của cả nhóm. Vật manh mối không tính vào Cargo và không mất khi chuyến thất bại.
5. `MVP` Vật nhiệm vụ là thứ phải đưa về trạm, đặt ở khe V của map nhánh. Vật nhiệm vụ nhỏ (mảnh lõi dẫn đường của Cinder và Wick, mẫu Driftlife mang thẻ, hộp ghi hành trình, bản đồ sao thật) nằm trong Cargo. Chuyến thất bại thì người mang chọn nó làm món giữ lại được (K2). Không chọn thì ở chuyến sau nó nằm lại đúng khe V của nó. Buồng ngủ đông có người được kéo bằng Tether ngoài Cargo: rơi dọc đường hoặc người kéo thất bại thì ở chuyến sau buồng nằm lại vị trí gốc. Không vật nhiệm vụ nào mất vĩnh viễn. Người trong buồng không chết vì người chơi thất bại.
6. `MVP` Cảnh truyện chỉ diễn ra ở điểm nghỉ: đầu ngày sau khi ngủ dậy, lúc vừa về tới trạm sau một chuyến, sau khi Giờ giao thương kết thúc, trước khi vào buồng ngủ, và trong khu có khí của map nhánh. Không cảnh nào diễn ra trong map tổng. Không cảnh nào dừng đồng hồ Giờ giao thương. Vòng ngày theo khung mục 4 (LOCKED R02-DAY).
7. `MVP` Hộp thoại chỉ có trong trạm và trong khu có khí của map nhánh (Lantern, Veyl Waypost, The Raft), ngoài Giờ giao thương. Trong Giờ giao thương và trong khu chân không, truyện chỉ nói bằng bong bóng trên đầu nhân vật hoặc radio, không chặn điều khiển.
8. `MVP` Cảnh ngắn dài tối đa 3 câu. Cảnh dài (cảnh của mốc dài và cảnh mở chương 4, 5) dài tối đa 8 câu. Mọi cảnh bỏ qua được bằng một lần bấm ở bất kỳ câu nào. Bỏ qua thì Sổ tay vẫn ghi tóm tắt một câu.
9. `MVP` Ngoài không gian không có hộp thoại. Lời nói ngoài không gian đi qua radio: một dòng chữ ở mép màn hình, tự tắt, không dừng điều khiển.
10. `MVP` Sổ tay ở trong trạm ghi mọi mốc đã xong, mọi vật manh mối đã nhặt, và đúng một dòng mục tiêu hiện tại kèm tên nơi phải tới. Khi mốc đang mở cần một thứ chưa có (dụng cụ, khoang, van, tàu), dòng mục tiêu ghi thứ đó.
11. `MVP` Quest mở tính năng của người vớt là sửa khoang của người đó (K12, xem [tram-va-cang.md](tram-va-cang.md)). Cốt truyện chỉ thêm cảnh và lời cho quest, không thêm điều kiện. Quest không có giới hạn thời gian và không thất bại. Riêng Linh Tran có hai khoang: khoang liên lạc KH06 và cảng KH07.
12. `MVP` Truyện không khóa vòng ngày. Khi một mốc chưa xong, người chơi vẫn đi Expedition, sửa, chế, nâng cấp như mọi ngày. Mốc chỉ khóa nội dung mới: vùng, lối vào map nhánh, cửa khu, tính năng, loại tàu, món ở Shop, Night Expedition.
13. `MVP` Lối vào mỗi map nhánh mở theo một mốc ghi ở bảng "Lối vào map nhánh" (mục 2.5). Vùng chưa mở bị chặn theo [map.md](map.md). Vùng đã mở thì vào được dù trang bị yếu (K6).
14. `MVP` Lời theo trạng thái không phải cảnh và không vào hàng chờ cảnh. Nhân vật trong trạm nói một dòng khi người chơi tới gần hoặc bấm nói chuyện: chào đầu ngày, sau chuyến có hàng, sau chuyến thất bại, sau Giờ giao thương, gợi ý mục tiêu. Mỗi trạng thái có 4 biến thể, không nói lại biến thể vừa nói.
15. `MVP` Tikko có lời theo trạng thái ở cảng (cập bến, chờ, nhận được hàng, rời bến mà chưa có hàng), nói bằng bong bóng. Lời nói về sở thích chỉ là lời, không đổi đơn hàng (LOCKED D-TRADE-13).
16. `MVP` Truyện đi một đường. Không có lựa chọn hội thoại, không có nhánh, không có nhiều kết.
17. `MVP` Lời truyện không chứa số và không dạy thao tác. Hướng dẫn thao tác do [ux-ui.md](ux-ui.md) viết.
18. `MVP` Mỗi câu thoại là một chuỗi có mã riêng. Mã không hiện ra cho người chơi.
19. `MVP` Mốc xong ngay khi điều kiện đúng, không phụ thuộc cảnh. Cảnh chỉ là phần trình bày của mốc. Mỗi người chơi có hàng chờ cảnh riêng và xem mỗi cảnh nhiều nhất một lần.
20. `MVP` Nộp nghĩa là mang vật nhiệm vụ về tới trạm và đặt vào khoang nhận. Nộp không tiêu vật: vật vào kho và ở lại đó. Vật chỉ bị tiêu khi một danh sách sửa khoang hoặc một công thức của [vat-pham.md](vat-pham.md) dùng nó làm nguyên liệu, và các chỗ dùng đó được xếp sau mốc cần vật (bảng "Vật nhiệm vụ và chỗ tiêu" ở mục 6).
21. `MVP` Mốc có điều kiện đúng ở giữa Giờ giao thương (C1.8, C2.3, C3.3, C3.4, C4.7, C5.2): trong phiên chỉ phát lời bong bóng. Cảnh của mốc phát khi phiên đã kết thúc. Khi Giờ giao thương đang chạy, không cảnh nào chặn màn của bất kỳ ai trong nhóm.
22. `MVP` Người được cứu tỉnh ngay trong ngày buồng về tới trạm và giao quest luôn (K12, LOCKED D-ST-05). Người đang thức (Amara, Yusuf) giao quest ngay khi tới trạm.
23. `MVP` Không mốc nào đòi số ngày, số phiên bán, Hạng cảng hay nâng cấp trang bị (LOCKED D-ECO-01, 02, D-C1-19). Điều kiện "ngày kế tiếp" chỉ còn ở hai mốc cần thời gian trong truyện: C3.7 và C4.6. Nghĩa là sau ít nhất một lần ngủ kể từ mốc trước (K23).
24. `Sau MVP` Bốn thương nhân có tên còn lại cũng có lời theo trạng thái ở cảng như luật 15.
25. `Sau MVP` Mỗi thương nhân có tên có một chuỗi chuyện riêng 3 đoạn. Đoạn thứ k mở khi đủ cả hai điều kiện: số lần giao xong đơn cho tàu của thương nhân đó đạt ngưỡng ở mục 3, và mốc ghi ở cột "Mở sau mốc" của bảng đề cương (mục 2.6) đã xong. Chưa đủ thì thương nhân chỉ nói lời theo trạng thái. Mỗi đoạn là tối đa 3 lời bong bóng lúc tàu cập bến, không phải cảnh, không vào hàng chờ cảnh.
26. `Sau MVP` Sau cảnh kết game về menu chính (K24). Bản lưu nằm ở ngày cuối: động cơ chính giữ trạng thái đã xong giai đoạn 5, C5.7 và C5.8 đã xong và không phát lại, Ember không rời neo lần nữa. Người chơi vào chơi tiếp được, không có nội dung mới. Hai cảnh cuối xem lại được từ Sổ tay.

Ví dụ bằng lời người chơi (luật 19 và 21): "Mình giao xong đơn cho Tikko giữa phiên, Tikko chỉ nói một câu trên đầu tàu. Hết phiên nó mới kể chuyện con vật giữ cái lõi."

Xong truyện khi: mốc C5.8 xong. Truyện không có trạng thái thua.
Cam kết với người chơi: không bỏ lỡ mốc, không mất vật truyện, luôn bỏ qua được cảnh, luôn biết việc kế tiếp.

### 2.2 Trạng thái và chuyển tiếp

Mốc truyện (trạng thái của thế giới, host giữ):

| Trạng thái | Vào khi | Ra khi | Hành vi | Người chơi thấy gì |
|---|---|---|---|---|
| Khóa | Tạo thế giới | Mốc trước xong | Không kiểm điều kiện | Không thấy gì |
| Mở | Mốc trước xong | Mọi điều kiện của mốc cùng đúng | Kiểm điều kiện mỗi khi một điều kiện đổi | Một dòng mục tiêu trong Sổ tay |
| Xong | Mọi điều kiện cùng đúng | Không ra | Mở mốc sau và nội dung gắn với mốc. Thêm cảnh của mốc vào hàng chờ của từng người đang có mặt trong thế giới | Sổ tay thêm một dòng tóm tắt |

Cảnh của mốc (trạng thái riêng của từng người chơi):

| Trạng thái | Vào khi | Ra khi | Hành vi | Người chơi thấy gì |
|---|---|---|---|---|
| Chưa có | Tạo nhân vật | Mốc xong khi người đó đang có mặt trong thế giới | Không có gì | Không thấy gì |
| Chờ phát | Mốc xong | Người đó tới điểm nghỉ và cảnh đứng đầu hàng chờ của họ | Nằm trong hàng chờ của riêng người đó | Dấu báo ở nhân vật hoặc khoang có cảnh |
| Đã xem | Cảnh phát hết hoặc người đó bỏ qua | Không ra | Không phát lại, xem lại từ Sổ tay | Không còn dấu báo |

Người vào sau khi mốc đã xong không nhận cảnh của mốc đó vào hàng chờ, chỉ đọc được tóm tắt trong Sổ tay.

Vật manh mối:

| Trạng thái | Vào khi | Ra khi | Hành vi | Người chơi thấy gì |
|---|---|---|---|---|
| Ẩn | Tạo thế giới | Mốc ở cột "Hiện từ mốc" mở | Không hiện trong map nhánh | Không thấy gì |
| Tại chỗ | Mốc đó mở | Có người nhặt | Nằm cố định ở khe M, có dấu nhận diện | Vật phát sáng nhẹ kèm dấu manh mối |
| Đã nhặt | Có người nhặt | Không ra | Ghi Sổ tay cho cả nhóm | Thông báo một dòng và mục mới trong Sổ tay |

Người vớt nằm trong buồng (Ingrid, Linh, Rafa):

| Trạng thái | Vào khi | Ra khi | Hành vi | Người chơi thấy gì |
|---|---|---|---|---|
| Chưa tìm | Tạo thế giới | Người chơi bắt đầu kéo buồng | Buồng còn chạy trong map nhánh | Đèn buồng còn sáng |
| Đang đưa về | Người chơi bắt đầu kéo buồng | Buồng về tới Ember, hoặc rơi | Buồng kéo theo luật 5. Rơi thì người khác kéo tiếp, hết chuyến chưa ai đưa về thì quay lại Chưa tìm | Buồng được kéo theo người chơi |
| Đã thức | Buồng về tới Ember, cùng ngày | Quest sửa khoang của người đó xong | Người đứng trong trạm, giao quest | Cảnh đánh thức ở điểm nghỉ lúc vừa về trạm, nhân vật mới trong trạm |
| Đã mở tính năng | Quest xong | Không ra | Đứng ở khoang của mình, có lời theo trạng thái | Khoang sáng đèn, tính năng dùng được |

Amara Okafor và Yusuf Demir đang thức, không nằm trong buồng. Hai người này đi thẳng từ một mốc truyện vào trạng thái Đã thức, xem bảng người vớt của hai chương đó ở mục 2.5.

### 2.3 Thứ tự xử lý

Khi một điều kiện đổi (về tới trạm, nhặt vật, sửa xong khoang, giao xong đơn, tàu cập bến, ngủ dậy):
1. Ghi đồ trong Cargo vào kho nếu cả nhóm vừa kết thúc chuyến (xem [nguoi-choi.md](nguoi-choi.md) và [tram-va-cang.md](tram-va-cang.md)).
2. Kiểm vật nhiệm vụ vừa về tới trạm và ghi nộp.
3. Kiểm điều kiện của mốc đang Mở. Đủ thì mốc Xong, mở mốc sau, kiểm tiếp mốc sau cho tới khi gặp mốc chưa đủ.
4. Với mỗi mốc vừa Xong: thêm cảnh của mốc vào cuối hàng chờ của từng người đang có mặt, theo thứ tự mốc.
5. Cập nhật dòng mục tiêu trong Sổ tay.

Khi một người chơi tới một điểm nghỉ:
1. Hàng chờ của người đó xếp theo thứ tự: cảnh mốc (mốc xong trước phát trước), rồi cảnh đánh thức người vớt.
2. Phát đúng một cảnh đứng đầu hàng. Cảnh còn lại chờ điểm nghỉ sau của người đó.


### 2.4 Bối cảnh (bản đủ của khung B1 tới B11)

| Thời điểm | Việc xảy ra | Nguồn |
|---|---|---|
| The Meeting War | Các hành tinh phát hiện ra nhau và đánh nhau. Loài người là một bên. Cha của Daskel, một sĩ quan Sennari, chết trong một trận với hạm đội loài người | B3, B5, Tự quyết 34 |
| Sau chiến tranh | Steward Ilvane cầm quyền ở Sennar, chủ trương chung sống hòa bình với mọi chủng tộc. Các chủng tộc, loài người gọi chung là The Veyl, giao thương với nhau và với loài người, dùng chung Tally | B2, B3 |
| Trái Đất cạn kiệt | Loài người vắt kiệt Trái Đất, Hệ Mặt Trời sụp đổ. Họ tìm một hành tinh để di cư, và mọi thương nhân The Veyl đều biết điều đó | B1 |
| Đảo chính ở Sennar | Daskel lật đổ Ilvane. Để giữ ghế và gom dân Sennar về một mối sau đảo chính, hắn hướng mọi bất ổn sang một kẻ thù bên ngoài: loài người. Ilvane chết trong giam cầm. Con gái ông là Sevra, khi đó còn nhỏ, được người của cha giấu vào một thương hội | B3, B8, Tự quyết 35 |
| Một hồ sơ xuất hiện | Chế độ của Daskel dựng Lodestar Survey: hồ sơ khảo sát một hành tinh sống được tên Solace, kèm đường tới đó. Chúng đưa nó lên The Lattice qua một nguồn ẩn danh. Thương nhân Kesh chuyển tiếp như mọi bản tin khác. Phái bộ của loài người nhận về và dịch | B4 |
| Lập đoàn di cư | Các quốc gia lập United Accord, đóng tàu mẹ Cradle. Người lên tàu được chọn lọc, ngủ đông. Đích là Solace. Hồ sơ không kiểm chứng được từ Trái Đất, và loài người không còn lựa chọn nào khác | B1 |
| The Scattering | Đường trong hồ sơ dẫn Cradle vào điểm phục kích trong Glass Nebula. Quân The Wardens đánh từ ngoài vào. Cradle nổ, phi hành đoàn đang thức chết. Cradle kịp phóng các Seed Station, phần lớn vỡ theo tàu mẹ | B3, B7 |
| Sau đó | Daskel tuyên bố bãi vỡ là khu bảo hộ và đặt quân đồn trú ở Warden Rig. Quân lên Cradle, cài lại hệ an ninh, xóa dữ liệu dẫn đường. Chế độ dung túng cướp bóc: lính tháo xác tàu, bắt người, săn Driftlife đem bán. Thương nhân The Veyl trung lập vẫn lui tới rìa bãi vỡ gom hàng, không ai dám cãi lời tuyên bố | B5, B6 |
| Sennar dưới Daskel | Hành tinh từng to đẹp và hòa bình thành hiếu chiến: ép lính, dung túng cướp bóc và tệ nạn, khơi mào chiến tranh với láng giềng. Người của Ilvane lui vào bóng tối, lập mạng lưới The Kindling: quân cách mạng và người nằm vùng | B5, B8 |
| Sevra | Lớn lên trong thương hội dưới tên Ilsume. Cô đi các tuyến buôn The Veyl để nối người của The Kindling, và tới bãi vỡ vì đây là nơi lời nói dối lớn nhất của Daskel còn để lại bằng chứng | B8 |
| Các trạm con | Trạm nào còn chạy thì tự đánh thức người theo chu kỳ. Lantern thức sớm và để đèn sáng. Một số trạm ghép lại thành The Raft và bỏ nhiệm vụ. Ember hỏng nặng nên chu kỳ đánh thức chạy muộn hơn nhiều năm | B7 |
| Lúc game bắt đầu | Ember đang trôi, người chơi tỉnh dậy. Chơi N người thì N người tỉnh, buồng còn lại hỏng do hậu vụ nổ, là không may | B7 |
| Điều game này không trả lời | Hành tinh có sự sống thật mà Sevra trao tọa độ ra sao, đường tới đó thế nào: để cho phần sau | B11 |

- Cái nhìn của Daskel (B5): hắn nói loài người là loài ăn hết thế giới của mình rồi đi tìm thế giới khác. Một nửa câu đó đúng: Trái Đất cạn kiệt là thật (B1). Nửa còn lại là hận thù của một người mất cha, được đem làm chính sách. Trong game không người Sennari nào ngoài chế độ nói câu đó. Hắn dùng hận thù đó để giữ quyền.
- Trái với hình ảnh tự dựng (B6): chế độ gọi bãi vỡ là khu bảo hộ và gọi mình là kẻ giữ nó, trong khi lính của nó gắn thẻ, cắt mô, lùa đàn đem bán. Chế độ dung túng cướp bóc và gọi đó là canh giữ.
- Driftlife (B6): sinh vật bản địa của vùng chân không mà bãi vỡ trôi vào. Chúng kéo tới bãi vỡ vì mảnh vỡ là chỗ bám và chỗ kiếm ăn mới. Người chơi săn và bắt chúng từ chương 1 mà không biết gì về The Wardens. Cú lật nằm ở chương 3.
- Vì sao thương nhân The Veyl không chở giúp và không báo tin hộ: lời tuyên bố khu bảo hộ cấm chở tàn dư của loài người ra khỏi bãi vỡ, và ai cũng sợ quân The Wardens. Thương nhân bán hàng được vì buôn bán ở rìa không bị cấm.
- Vì sao Daskel chưa giết hết người sống sót: hắn cần kẻ thù còn đó. Tàn dư loài người trong khu bảo hộ là cớ để giữ quân, giữ luật thời chiến và giữ ghế. Maro đếm người để báo cáo đó luôn có số.
- Vì sao không ai chỉ được đường tới Solace: mọi thứ thương nhân biết về Solace đều đến từ cùng một hồ sơ trên The Lattice. Người chơi tin phải vào Cradle mới có đường đi thật, và đó là lý do của chương 4.
- Vì sao Sevra kịp lớn: người Sennari sống dài hơn người. Truyện không nêu con số.
- Chủ đề (B10): không luật nào phạt khai thác. Chủ đề nói qua ba chỗ: lời Amara Okafor, cú lật Driftlife, và việc nuôi thay vì săn. Gốc tai nạn là hận thù và định kiến của Daskel (log GDM dòng 91). Lời hứa "dựng khác đi" vẫn đứng được vì Trái Đất cạn kiệt là thật.

### 2.5 Năm chương

- Mã mốc: `C<chương>.<thứ tự>`. Mã vật truyện: `MM<chương>.<thứ tự>`.
- Cột "Điều kiện" là danh sách, các điều kiện nối bằng chữ "và" phải cùng đúng (luật 2).
- Khe M là khe manh mối, khe V là khe vật nhiệm vụ, theo quy ước của `map.md` mục 2.10.
- Boss, loài, khu trong map nhánh, khoang, loại tàu, vật phẩm là của vai khác. Ở đây chỉ ghi vai truyện và dùng đúng mã của họ.

Lối vào map nhánh (luật 13):

| Map nhánh | Lối vào mở khi | Nhãn |
|---|---|---|
| N1 Station Cinder | C1.2 xong | `MVP` |
| N3 Station Lantern | C1.9 xong | `Sau MVP` |
| N2 Station Wick | C2.5 xong | `Sau MVP` |
| N4 Veyl Waypost | C2.8 xong | `Sau MVP` |
| N5 The Raft | C3.4 xong | `Sau MVP` |
| N6 Station Flint | C3.5 xong | `Sau MVP` |
| N7 Cradle Interior | C3.8 xong | `Sau MVP` |
| N8 Warden Rig | C4.7 xong, chỉ vào bằng Skiff | `Sau MVP` |

#### Chương 1 - Tỉnh dậy `MVP`

Mục tiêu người chơi: hãm trôi và neo Ember, bán chuyến hàng đầu tiên ngay tối ngày 1, vớt hai người đầu tiên, dựng lại cả cảng, hạ Scrapmaw để lấy lõi cho động cơ, nghe được tiếng người khác. Thứ tự hệ thống và điều kiện không được kẹt ở [chuong-1.md](chuong-1.md).

- Cảnh mở: cảnh của C1.1, theo số người (mục 2.7). Trạm tối, xoay chậm, một dòng radio tự động của trạm.

```mermaid
flowchart TD
  A["C1.1 Tỉnh dậy"] --> B["C1.2 Neo trạm, mở khu Ingrid"]
  B --> T["C1.8 Tối ngày 1: đơn đầu cho Tikko, chưa ai dịch"]
  T --> C["C1.3 Tới Station Cinder"]
  C --> D["C1.4 Ingrid về, tỉnh cùng ngày"]
  D --> E["C1.5 Xưởng chạy, chế Bộ kích nguồn"]
  E --> F["C1.6 Linh về, tỉnh cùng ngày"]
  F --> H["C1.10 Linh đọc hình vẽ (không bắt buộc)"]
  F --> G["C1.7 Liên lạc và cảng chạy đủ"]
  H --> J["C1.9 Lắp động cơ giai đoạn 1: van, lõi Scrapmaw, vật liệu"]
  G --> J
```

| Mốc | Tên | Điều kiện | Nơi | Mở gì |
|---|---|---|---|---|
| C1.1 | Tỉnh dậy | Bắt đầu thế giới | Ember, buồng ngủ đông KH01 | Cửa khí, Vành đai ngoài. Trang bị đầu: Plasma Tether và Mining Drill (LOCKED D-C1-16) |
| C1.2 | Hãm trôi và neo | Khoang neo KH04 Hoạt động | Ember | Trạm ngừng xoay, tàu ghé được. Lối vào N1, khu Ingrid (LOCKED D-C1-05). Sửa neo tốn cả buổi chiều, xong là tối: Tikko cập một cửa neo và Giờ giao thương hướng dẫn mở (chưa cần Linh, chưa cần sửa Cảng) |
| C1.8 | Đơn đầu tiên | Giao thành công đơn hướng dẫn cho Tikko | Ember, cảng chạy tạm một dock | Tally đầu tiên, hình vẽ của Tikko, tối nào cũng bán tạm được một dock. Night Expedition khi có thêm C1.5 (LOCKED D-C1-07). Van vào danh mục Shop, mua được khi có Shop (LOCKED D-C1-03) |
| C1.3 | Một trạm khác | Tới lối vào N1 | N1 | Vật truyện của N1 hiện ra |
| C1.4 | Người đầu tiên | Buồng của Ingrid về tới Ember | Ember | Ingrid tỉnh ngay trong ngày và giao quest sửa Xưởng KH05 (LOCKED D-ST-05) |
| C1.5 | Xưởng sáng đèn | Xưởng KH05 Hoạt động | Ember, xưởng | Chế được Bộ kích nguồn TOL-401 (LOCKED D-C1-16). Thermal Cutter và Salvage Cutter mua sau phiên bán đầu (Lead 2026-12-28). Bộ kích nguồn mở khu Linh |
| C1.6 | Người thứ hai | Buồng của Linh về tới Ember | Ember | Linh tỉnh ngay trong ngày và giao quest sửa KH06 và KH07 (LOCKED D-ST-05) |
| C1.10 | Hình vẽ của Tikko | C1.6 xong và C1.8 xong, không kể thứ tự | Ember | Cảnh Linh đọc hình vẽ. Mốc này chỉ ghi lại cảnh, không là điều kiện của thứ gì: cửa D2 và khu Scrapmaw mở khi có C1.6 và C1.8 (LOCKED D-C1-01, 02, 05, P-GDM-03) |
| C1.7 | Lời gọi đầu tiên | Khoang liên lạc KH06 Hoạt động và cảng KH07 Hoạt động | Ember, khoang liên lạc | Liên lạc, đủ ba dock, Shop, các hoạt động Giờ giao thương mở lại theo thứ tự dạy (luật ở [tram-va-cang.md](tram-va-cang.md)) |
| C1.9 | Sóng của Lantern (đóng chương) | Giai đoạn 1 của động cơ chính đã lắp (cần van tiết lưu ENG-101, loot Scrapmaw SMP-191 và vật liệu) | Ember, khoang liên lạc | Vành đai trong, lối vào N3, chương 2 (K25, LOCKED D-C1-03) |

| Mã | Là gì | ID vật | Nơi | Hiện từ mốc | Nói điều gì |
|---|---|---|---|---|---|
| MM1.1 | Nhật ký trạm của Cinder | STY-101 | N1, khe M4 | C1.3 | Người trực của Cinder ghi một ánh chớp ở phía ngoài mạn tàu ngay trước tiếng nổ. Nghi vấn đầu tiên: thứ đó đến từ bên ngoài |
| MM1.2 | Bản tin lưu trong máy liên lạc của Cinder | STY-111 | N1, khe M3 | C1.3 | Tên hồ sơ Lodestar Survey xuất hiện lần đầu, kèm dấu của The Lattice. Linh nhận ra tên này và im lặng |
| MM1.3 | Thẻ tên hai buồng đã tắt (không bắt buộc) | STY-601 | N1, khe M1 và khe M2 | C1.3 | Tên hai người không qua khỏi. Mang về thì thẻ treo ở khoang buồng ngủ đông của Ember. Ingrid và Linh mỗi người có một lời riêng |
| V1.1 | Mảnh lõi dẫn đường của Cinder (vật nhiệm vụ) | STY-102 | N1, khe V1 | C1.3 | Chưa có chỗ dùng ở chương 1. Sang chương 2 nó là một vật liệu sửa khoang dẫn đường KH08 |

- Vị trí khe M1 tới M4 và V1 trong Cinder do [map.md](map.md) giữ. Yêu cầu của truyện: MM1.1 (khe M4) nằm trong khu Ingrid để nhặt được ngay ở lần vào đầu tiên, và đường tới buồng của Linh không đi qua khoang của Scrapmaw.

Nhân vật xuất hiện: tổ Ember, Ingrid Halvorsen, Linh Tran, Tikko, Bram Kowalski (chỉ giọng qua sóng).

Kiểu chơi mới và cách truyện đưa vào:
- Khai thác: khoang neo cần vật liệu, đó là lý do của chuyến ra ngoài đầu tiên (C1.2). Một chuyến là đủ đồ sửa.
- Bắt sống: Ingrid không chịu được việc phá hỏng thứ còn nguyên. Lần đầu một mẫu sống ba sao về trạm, cô khen cách bắt bằng Plasma Tether mà không làm nát con vật (lời theo trạng thái, VO_ING_04). Cách bắt và sao chất lượng do [combat-driftlife.md](combat-driftlife.md) giữ.
- Giờ giao thương: Ember đứng yên thì đèn trạm lọt vào mắt một dân gom phế liệu Oru. Tikko cập bến ngay tối ngày 1, không ai gọi (C1.8). Tikko gom hộ một nhà sưu tầm chưa lộ mặt, chỉ nhắc bằng lời (VO_TIK_04, từ sau C1.6). Người đó là Vaeth, tới chương 2 mới tự đến.
- Scrapmaw: giao đơn đầu xong, Tikko để lại một hình vẽ. Không ai hiểu cho tới khi Linh tỉnh (C1.10).

##### Tối ngày 1: Tikko ghé, chưa ai dịch `MVP`

Sửa neo xong, cảnh chạy liền một mạch, không chữ: bãi vỡ ngoài cửa sổ chậm dần rồi đứng yên, trời tối, đèn dock bật sáng (một dock, hai dock còn tối), một con tàu nhỏ ở ngoài xa đổi hướng về phía đèn trạm, trờ tới và gọi bằng tiếng líu ríu kèm bong bóng hình. Trạm ghi âm lại tiếng Tikko. Không bắt bay thêm chuyến, không bắt ngủ. Chỉ áp cho ngày sửa neo.

Trước C1.6, Tikko không nói tiếng người: không phát câu có giọng (VO_TIK_C18_0, VO_TIK_04 đến VO_TIK_10), không hiện câu chữ, chỉ có bong bóng hình. Tiếng líu ríu không lời thì được. Tàu TA02 (dân Oru vãng lai) ở các tối bán tạm theo cùng luật. Người chơi một mình, không ai giải thích hộ.

| Lúc | Bong bóng hình | Người chơi hiểu |
|---|---|---|
| Tàu cập cửa neo | Con tàu nhỏ, mũi tên tới ô cửa sáng đèn, mặt cười | Thấy đèn nên ghé |
| Gọi món | Bộ vá vỏ, dấu hỏi (từ bản 148) | Muốn mua bộ vá cho vỏ tàu |
| Chờ lâu | Đồng hồ cát, mặt sốt ruột | Đang đợi |
| Nhận hàng | Bộ vá vỏ, đồng Tally, mặt cười (từ bản 148) | Trả tiền, hài lòng |
| Hết phiên, màn báo cáo | Bình Oxy, đồng Tally | Tikko bán 1 bình Oxy mỗi tối, Tally tiêu được ngay |
| Rời bến | Tờ sơ đồ đưa lại: con to ôm một quả cầu sáng sau một cánh cửa, có chữ Oru, ký hiệu cửa và mấy cái neo quanh con vật | Một lời nhắn chưa đọc được. Hình nằm trong Sổ tay |

##### Linh đọc hình vẽ (C1.10) `MVP`

Phát ngay sau câu tỉnh dậy của Linh, trước câu giao việc, khi đơn đầu đã giao. Linh thấy sơ đồ thì quên điều đang nói. Cô đọc được chữ Oru vì từng ở phái bộ, trạm phát lại bản ghi tối đầu, cô dịch (VO_TIK_C18_2, C18_6, giọng Tikko). Tikko chỉ biết chỗ có lõi và con giữ nó. Ingrid là người nói động cơ Ember cần lõi đó.

Nhánh Linh đã về mà chưa bán đơn nào (thường là bản lưu cũ): không có tàu líu ríu, không bong bóng hình, không tờ hình vẽ, không cảnh C1.10. Phiên đầu dùng cảnh cũ vì đã có người dịch: bong bóng VO_TIK_C18_0 lúc giao xong đơn, sau phiên là VO_TIK_C18_1, C18_2, C18_6 rồi VO_ING_14. C1.10 ghi xong không phát gì, cửa D2 mở theo C1.6 và C1.8.

Người vớt của chương:

| Người | Đưa về thế nào | Quest mở | Cảnh truyện kèm quest | Mở (K12) |
|---|---|---|---|---|
| Ingrid Halvorsen | Kéo buồng từ khu Ingrid của Cinder | Sửa Xưởng KH05 | Cô tự tay kiểm từng món vật liệu người chơi giao, chê một món, nhận hết | Xưởng: tinh chế, chế và nâng cấp trang bị |
| Linh Tran | Mở khu Linh bằng Bộ kích nguồn, kéo buồng về | Sửa khoang liên lạc KH06 và cảng KH07 | Cô đọc hình vẽ của Tikko (C1.10), rồi phát lời gọi đầu tiên của Ember bằng ba thứ tiếng của The Veyl | Khoang liên lạc và cảng: gọi tàu, Giờ giao thương, Shop |

- Vai truyện của boss BS-1 Scrapmaw: nó làm tổ quanh lõi năng lượng ở khoang máy C6 của Cinder, giữ cả khoang máy lẫn lõi mà động cơ Ember cần (loot truyện SMP-191). Muốn lắp giai đoạn 1 thì phải hạ nó, đó là cách kết duy nhất (LOCKED D-C1-10). Cơ chế trận (phá điểm neo rồi đánh lõi) ở [combat-driftlife.md](combat-driftlife.md).
- Vật truyện của boss: SMP-191 xuất hiện lại ở khu boss nếu bị mất trong chuyến (K33).

Cảnh đóng (cảnh của C1.9, pha Tối hoặc điểm nghỉ kế tiếp): khoang liên lạc bắt được một giọng người lặp đi lặp lại một lời gọi cũ. Cả trạm đứng nghe. Linh trả lời. Bram Kowalski đọc vị trí của Station Lantern, và Linh giải từ sóng đó ra một khe đi qua Rạn vụn đang chặn Vành đai trong ([map.md](map.md)).


##### Thoại cảnh chương 1 `MVP`

- LOCKED, Lead duyệt 2026-12-29 (GD-175). Chuỗi tiếng Việt nằm ở `strings/strings.tsv`, bản tiếng Anh ở bảng này. Kịch bản thu ở `ban-giao/long-tieng/kich-ban-thu-gd175.md`. Cùng ngày Lead chốt "Trả lại kiểu đùa nhé" (DECISIONS ede3bc7a): sáu câu đùa cũ quay lại, thêm VO_TIK_C18_6, bỏ tám câu. Kịch bản thu gd175 chưa cập nhật theo lần chốt này.
- Cột Thứ tự là thứ tự hiện trong chương. Radio tối đa 60 ký tự, hộp thoại tối đa 80.

| Thứ tự | Cảnh | Mã | Người nói | Câu | Tiếng Anh | Kênh |
|---|---|---|---|---|---|---|
| 1 | UI-05, cảnh tỉnh dậy | VO_EMB_08 | Trạm Ember | Buồng ngủ đông đã mở. Chào mừng trở lại. | Cryopod open. Welcome back. | Radio |
| 2 | UI-05, cảnh tỉnh dậy | VO_EMB_09 | Trạm Ember | Đang kết nối với tàu mẹ Cradle. | Connecting to the Cradle. | Radio |
| 3 | UI-05, sau đó im một nhịp | VO_EMB_10 | Trạm Ember | Không có tín hiệu. | No signal. | Radio |
| 4 | UI-05, cảnh tỉnh dậy | VO_EMB_11 | Trạm Ember | Neo đã hỏng. Trạm đang trôi. | Anchor failed. Station adrift. | Radio |
| 4b | UI-05, cảnh tỉnh dậy | VO_EMB_14 | Trạm Ember | Việc cần làm ngay: sửa neo. Vật liệu ở ngoài cửa khí. | First job: repair the anchor. Materials are outside the airlock. | Radio |
| 5 | C1.4, Ingrid tỉnh | VO_ING_01 | Ingrid | Thôi, cảm ơn để sau đi, đưa tôi cái cờ lê cái đã. | Don't thank me. Hand me the wrench. | Hộp thoại |
| 6 | C1.4, giao quest Xưởng | VO_ING_13 | Ingrid | Vỏ thủng. Dây đứt. Máy nằm im cả. Được, vẫn cứu được. | Hull holed. Cables cut. Every machine dead. Right, it can be saved. | Hộp thoại |
| 7 | C1.4, nộp vật liệu KH05 | VO_ING_07 | Ingrid | Trời ạ, bo mạch gì mà cháy quá nửa rồi. Thôi thôi, đưa hết đây. | This board's more than half burnt. Fine. Give me all of it. | Hộp thoại |
| 8 | C1.6, Linh tỉnh | VO_LIN_04 | Linh | Ôi cảm ơn đã kéo tôi về nha! Mà tôi mới dậy là nói nhiều lắm đó, xin lỗi trước. | Thanks for hauling me in. I talk a lot when I wake. Sorry in advance. | Hộp thoại |
| 9 | C1.10, Linh đọc hình vẽ | VO_LIN_20 | Linh | Khoan, đang nói gì vậy ta? Chữ Oru này tôi học hồi ở phái bộ. | Wait, what was I saying? This is Oru script. I learned it at the mission. | Hộp thoại |
| 10 | C1.10, Linh đọc hình vẽ | VO_LIN_21 | Linh | Để tôi coi hết đã. Đọc sót một nét là sai cả đường đi. | Let me read all of it. Miss one stroke and the whole route is wrong. | Hộp thoại |
| 11 | C1.10, trạm phát bản ghi | VO_EMB_12 | Trạm Ember | Đang phát lại bản ghi tối đầu. | Replaying the first evening. | Radio |
| 12 | C1.10, lời Tikko được dịch | VO_TIK_C18_2 | Tikko | Này, trong xác Cinder ấy, có con to lắm, nó ôm khư khư cái lõi, tàu Oru né hết. | Listen, inside the Cinder wreck there is a big one hugging a core. Oru ships stay away. | Hộp thoại |
| 13 | C1.10, lời Tikko được dịch | VO_TIK_C18_6 | Tikko | Muốn lấy lõi thì đi cửa này. Tikko vẽ rồi, vẽ đẹp nữa. | Want the core? Go by this door. Tikko drew it, drew it nicely too. | Hộp thoại |
| 14 | C1.10, Linh gọi tên con vật | VO_LIN_22 | Linh | Chữ này là tên con đó. Tôi tạm dịch là Scrapmaw. | This word is its name. Call it Scrapmaw for now. | Hộp thoại |
| 15 | C1.10, Ingrid nối | VO_ING_14 | Ingrid | Lõi ở khoang máy hả? Đúng thứ động cơ mình đang thiếu. | A core in the engine room? That's exactly what our drive is missing. | Hộp thoại |
| 16 | C1.6, giao quest KH06 và KH07 | VO_LIN_23 | Linh | Sửa bộ đàm với cảng đi. Ngoài kia có khách mà mình gọi không được. | Fix the port radio. There are guests out there and we can't call them. | Hộp thoại |
| 17 | C1.7, lời gọi đầu tiên | VO_LIN_06 | Linh | A lô, trạm Ember đây, chúng tôi còn sống, cảng đang mở. | This is Station Ember. We are alive. Our dock is open. | Radio |
| 18 | C1.7, lời gọi đầu tiên | VO_LIN_15 | Linh | Trạm mở đủ ba cửa rồi nha, ai nghe được thì ghé chơi! | All three berths are open. If you hear us, drop by! | Radio |
| 19 | C1.9, lõi cấp nguồn | VO_EMB_13 | Trạm Ember | Lõi đã cấp nguồn. Máy thu tầm xa đang chạy. | Core power on. Long-range receiver running. | Radio |
| 20 | C1.9, cảnh đóng | VO_BRA_05 | Bram | Lantern gọi đây. Có ai nghe hông? Làm ơn... trả lời giùm cái. | Lantern calling. Anyone hearing this? Please... answer. | Hộp thoại |
| 21 | C1.9, cảnh đóng | VO_LIN_25 | Linh | Có! Ember đây! Tụi tôi nghe được! | Yes! Ember here! We hear you! | Hộp thoại |
| 22 | C1.9, sau khoảng im | VO_BRA_06 | Bram | Nói lại lần nữa được hông? | Can you say that again? | Hộp thoại |
| 23 | C1.9, Linh nói nhỏ hơn | VO_LIN_26 | Linh | Ember đây. Tụi tôi nghe ông. | Ember here. We hear you. | Hộp thoại |
| 24 | C1.9, cảnh đóng | VO_BRA_04 | Bram | Ối trời, có người thiệt! Lantern ở Vành đai trong, ghi toạ độ lẹ, ui cái lưng. | Well, I'll be! Lantern's in the Inner Belt. Coordinates coming. My back hurts. | Hộp thoại |
| 25 | C1.9, cảnh đóng | VO_LIN_09 | Linh | Ý ông ấy là mừng lắm đó. Ủa khoan, trong sóng có một khe qua Rạn vụn nè! | He means he's thrilled. There's a gap through the Shoals in this signal. | Hộp thoại |

Sổ tay, câu dưới hình vẽ của Tikko (hiện từ C1.6, `notebook.ve_tikko`): "Linh dịch: trong xác Cinder có con vật quấn quanh lõi sáng. Tàu Oru gọi nó là Con Ôm Sáng."

Câu phải thu (chưa có giọng thì hiện chữ): VO_EMB_08 đến VO_EMB_13, VO_ING_13, VO_LIN_15, VO_LIN_20 đến VO_LIN_23, VO_TIK_C18_6, VO_ING_14, VO_BRA_05, VO_BRA_06, VO_LIN_25, VO_LIN_26. Câu trả lại đã có giọng cũ, trừ VO_LIN_15.

Mã cũ không còn phát: VO_EMB_01, VO_EMB_02, VO_ING_06, VO_ING_12, VO_LIN_05, VO_LIN_07, VO_LIN_08, VO_LIN_16 đến VO_LIN_19, VO_LIN_24, VO_LIN_27, VO_TIK_C18_3, VO_TIK_C18_4, VO_TIK_C18_5, VO_BRA_01, VO_BRA_07, VO_BRA_08 (file giọng nếu có thì giữ).

##### Bản lưu cũ `MVP`

Mã mốc cũ giữ nguyên nghĩa. C1.10 thêm vào nhưng không bắt buộc, điều kiện mở cửa suy từ phòng và mốc đã có.

| Bản lưu đang ở | Xử lý |
|---|---|
| Đã bán đơn (có C1.8) | Giữ nguyên. Đã có cả C1.6 thì ghi C1.10 xong, không phát cảnh |
| Đã sửa neo, chưa bán, Linh chưa về | Tối kế tiếp Tikko ghé, theo mạch mới |
| Linh đã về, chưa bán | Tối kế tiếp mở phiên hướng dẫn, dùng cảnh cũ (nhánh ở mục Linh đọc hình vẽ) |
| Chưa sửa neo | Theo mạch mới |

#### Chương 2 - Không cô độc `Sau MVP`

Mục tiêu người chơi: phá vây cho Lantern, đưa về Nhà sinh học và Hoa tiêu, học nuôi và bắt sống loài Driftlife khó hơn, tìm hiểu vì sao các trạm con vỡ.

Mở chương: không có cảnh. Lần đầu vào Vành đai trong có một dòng radio: Bram nhận ra đèn của Ember.

| Mốc | Tên | Điều kiện | Nơi | Mở gì |
|---|---|---|---|---|
| C2.1 | Đèn của Lantern | Tới lối vào N3 | N3, Lantern Outer Ring | Trận BS-2 Tempest Gulper đang vây bến cập. Vật truyện của N3 hiện ra |
| C2.2 | Phá vây | BS-2 đã hạ | N3, Lantern Core | Cửa cập mở. Gặp Odile Laurent, Bram, Amara. Odile ra điều kiện cho Amara đi. Tàu TA03 của Bram ghé từ phiên Giờ giao thương kế tiếp |
| C2.3 | Chuyến xuồng đặc biệt | Giao xong đơn cho tàu Lamplighter (TA03) | Ember, bến | Bram chở Amara sang Ember. Quest sửa phòng nghiên cứu KH10 và khoang sinh quyển KH11 |
| C2.4 | Mẫu sống cho Amara | KH10 và KH11 Hoạt động và một mẫu sống của loài khó bắt hơn về tới kho của trạm (loài: TBD) | Ember, phòng nghiên cứu | Nuôi Driftlife (K16). Tàu TA05 của Vaeth |
| C2.5 | Nhịp buồng trong vành đai | C2.4 đã xong (xong liền, không chờ ngày) | Ember, khoang liên lạc | Lối vào N2 |
| C2.6 | Người chỉ đường | Buồng của Rafa qua cửa khí của Ember | Ember | Rafa tỉnh ngay trong ngày và giao quest sửa khoang dẫn đường KH08 |
| C2.7 | Không nổ từ trong ra | Đã nhặt MM2.1 và đã nhặt MM2.2 | Ember, xưởng | Cảnh Ingrid xem mảng vỏ. Tàu TA04 của Ilsume |
| C2.8 | Bản đồ có một lỗ đen (đóng chương) | Khoang dẫn đường KH08 Hoạt động, đã nộp mảnh lõi dẫn đường của Wick STY-103 và giai đoạn 2 của động cơ chính đã lắp (K25) | Ember, khoang dẫn đường | Bến Skiff KH09, Vùng trung tâm, lối vào N4, chương 3 |

| Mã | Là gì | ID vật | Nơi | Hiện từ mốc | Nói điều gì |
|---|---|---|---|---|---|
| MM2.1 | Mảng vỏ thân của Station Wick | STY-211 | N2, khe M1 ở khoang ngủ đông | C2.5 | Vỏ lõm vào trong. Vết phá đi từ ngoài vào |
| MM2.2 | Nhật ký trạm của Wick | STY-101 | N2, khe M2 ở khoang ngủ đông | C2.5 | Sau vụ nổ có kẻ cắt rời khoang hàng của Wick. Đường cắt sạch, không phải dụng cụ của loài người |
| MM2.3 | Sổ trực của Lantern | STY-212 | N3, khe M1 ở Lantern Core | C2.1 | Danh sách xuồng Lantern cử vào Vùng trung tâm không về, kèm ghi chú về những con tàu lạ không trả lời |
| MM2.4 | Bản Lodestar Survey Odile treo trên tường | STY-213 | N3, khe M2 ở Lantern Core | C2.1 | Lantern vẫn tin hồ sơ này và định đi tiếp tới Solace khi sửa xong động cơ |
| MM2.5 | Thẻ tên các buồng đã tắt của Wick (không bắt buộc) | STY-601 | N2, khe M3 | C2.5 | Tên những người không qua khỏi ở Wick |
| V2.1 | Mảnh lõi dẫn đường của Wick (vật nhiệm vụ) | STY-103 | N2, khe V1 ở khoang lái | C2.5 | Nộp ở khoang dẫn đường, là điều kiện của C2.8 |

- Mảnh lõi dẫn đường của Cinder STY-102 bị tiêu khi sửa KH08 (danh sách sửa của `vat-pham.md`). Vì vậy C2.8 không đòi nộp nó lần nữa: sửa xong KH08 nghĩa là mảnh của Cinder đã được ghép.

Nhân vật xuất hiện: Odile Laurent, Bram Kowalski, Amara Okafor, Rafael Ortega, Vaeth, Ilsume.

Kiểu chơi mới và cách truyện đưa vào:
- Bắt sống loài khó hơn: Amara cần một mẫu sống nguyên vẹn. Người chơi đi bằng Plasma Tether đã nâng cấp và trang bị chuyên dụng, chi tiết do [combat-driftlife.md](combat-driftlife.md) và [vat-pham.md](vat-pham.md) giữ (TBD).
- Nuôi: khoang sinh quyển sửa xong thì nhận mẫu sống. Vaeth, nhà sưu tầm Aelith mà Tikko từng gom hộ ở chương 1, tự tìm tới, cho việc bắt sống một người mua. Nuôi Driftlife là Sau MVP (K16).
- Gieo trước cho cú lật Driftlife: ở Vành đai trong một phần cá thể đã mang dấu lạ (xem [combat-driftlife.md](combat-driftlife.md)). Amara để ý và ghi lại, chưa ai hiểu nó là gì.


Người vớt của chương:

| Người | Đưa về thế nào | Quest mở (luật của gd-quan) | Cảnh truyện kèm quest | Mở (K12) |
|---|---|---|---|---|
| Amara Okafor | Cô đang thức ở Lantern, làm thầy thuốc bất đắc dĩ. Odile chỉ cho đi khi Lantern nhận được hàng tiếp tế (giao xong đơn cho Lamplighter). Bram chở cô sang ở mốc C2.3 | Sửa phòng nghiên cứu KH10 và khoang sinh quyển KH11 | Cô mang theo đúng một cuốn sổ, thứ duy nhất còn lại của kho giống Trái Đất | Nghiên cứu và nuôi Driftlife |
| Rafael Ortega | Vào Wick: bật điện khoang ngủ đông bằng Bộ kích nguồn, kéo buồng về | Sửa khoang dẫn đường KH08 | Anh không chịu chạm vào bản đồ cho tới khi sửa xong khoang | Khoang dẫn đường: đọc lõi dẫn đường, mở Vùng trung tâm, Skiff |

Vai truyện của boss BS-2 Tempest Gulper: con đầu đàn vây Lantern, cắt đường tiếp tế. Đây là lý do nhiều năm Lantern không ra khỏi trạm được và xuồng của Bram không tới được Ember sớm hơn. Lần đầu tới Lantern là một trận cứu trạm.

Cảnh đóng (cảnh của C2.8): Rafa ghép lõi của Ember, Cinder và Wick. Mọi vệt mảnh vỡ chỉ về một điểm nằm trong Glass Nebula, và phần đường tới Solace trong cả ba lõi đều bị cháy đúng một chỗ. Rafa nói anh không tin vào trùng hợp, rồi tự gạt đi. Chỉ Cradle còn giữ bản đủ. Qua sóng, Odile nói người của bà vào đó chưa ai về, và nhắc tới những người đã bỏ đi: The Remainers.

#### Chương 3 - Kẻ canh giữ `Sau MVP`

Mục tiêu người chơi: vào Vùng trung tâm, tới Veyl Waypost và The Raft, đón Trưởng cảng, biết ai đã đánh Cradle, cứu một thương nhân khỏi tay The Wardens.

Mở chương: không có cảnh. Lần đầu vào Vùng trung tâm có một sự kiện hình không lời: liên lạc nhiễu, trong mây khí bóng một cỗ máy rất lớn đi ngang rồi mất.

| Mốc | Tên | Điều kiện | Nơi | Mở gì |
|---|---|---|---|---|
| C3.1 | Bến của The Veyl | Tới lối vào N4 | N4, Waypost Concourse | Nhem, Dromm, Yusuf Demir. Tàu TA06 và TA10 ghé từ phiên Giờ giao thương kế tiếp. Vật truyện của N4 hiện ra |
| C3.2 | Trưởng cảng về bến | Đã xong một giờ giao thương có tàu TA06 của Dromm cập bến và sau giờ giao thương đó tới N4 bằng Skiff | Ember, bến | Yusuf về Ember cùng chuyến Skiff. Quest sửa bến thuộc KH12 |
| C3.3 | Tàu lạ | Bến thuộc KH12 Hoạt động và tàu TA08 của Maro cập bến lần thứ nhất | Ember, bến | Maro vào truyện |
| C3.4 | Sự cố đầu tiên | Sự cố đầu tiên xảy ra, ở phiên Giờ giao thương kế tiếp sau C3.3 | Ember | Sự cố trong phiên bán (REFERENCE, [tram-va-cang.md](tram-va-cang.md)). Lối vào N5 |
| C3.5 | Những người ở lại | Tới lối vào N5 | N5 | Elias Vance, Wren. Tàu TA07 của The Remainers. Lối vào N6 |
| C3.6 | Trạm bị cướp | Đã nộp mẫu Driftlife mang thẻ STY-301 ở phòng nghiên cứu | Ember, phòng nghiên cứu | Cảnh Amara nhận mẫu |
| C3.7 | Dấu săn trộm | Ngày kế tiếp sau C3.6 (Amara cần một đêm phân tích mẫu) | Ember, phòng nghiên cứu | Cú lật Driftlife. Cuộc bắt cóc ở N4 sẵn sàng xảy ra |
| C3.8 | Người thừa kế (đóng chương) | Kén thoát hiểm của Ilsume BNG-102 về tới Ember, qua cửa khí hoặc bằng Recall Beacon. Cuộc bắt cóc chỉ xảy ra khi giai đoạn 3 của động cơ chính đã lắp (K25) | N4, Waypost Outer Ring, rồi Ember | Sevra lộ danh tính, kể Daskel đã ra lệnh đánh Cradle và hồ sơ Solace là mồi dẫn tàu vào ổ phục kích. Lối vào N7, chương 4. Tàu TA11 của The Kindling ghé từ phiên Giờ giao thương kế tiếp |

| Mã | Là gì | ID vật | Nơi | Hiện từ mốc | Nói điều gì |
|---|---|---|---|---|---|
| MM3.1 | Bản ghi chuyển tin của The Lattice và sổ hải trình của bến | STY-311 | N4, khe M1 ở quầy của Nhem | C3.1 | Lodestar Survey lên mạng tin từ một nguồn ẩn danh, Nhem là người chuyển tiếp nó cho phái bộ loài người. Sổ hải trình bao nhiêu năm không ghi một chuyến nào tới Solace hay ai từ đó về |
| MM3.2 | Lời tuyên bố khu bảo hộ | STY-312 | N4, khe M2 ở Waypost Concourse | C3.1 | Bản mang dấu First Warden dán ở mọi bến: bãi vỡ là khu bảo hộ, đàn Driftlife được giữ, không ai được chở tàn dư của loài người ra khỏi đó. Lý do thương nhân chỉ dám buôn bán |
| MM3.3 | Xác một máy thu hoạch | STY-313 | N5, khe M1 ở kho của Elias | C3.5 | Ký hiệu trên máy trùng với ký hiệu trên lời tuyên bố ở Veyl Waypost |
| MM3.4 | Nhật ký trạm của Flint | STY-101 | N6, khe M1 | C3.5 | Flint sống sót sau vụ nổ, bốn người đã thức. Rồi lính mang giáp tới, lấy hết kho và bắt người đi. Dòng cuối: họ nói đây là khu bảo hộ, rồi họ tháo cả cửa khí |
| MM3.5 | Manh mối lõi dẫn đường của Flint (không bắt buộc) | STY-104 | N6, khe M2 | C3.5 | Lõi của Flint cũng cháy đúng chỗ ghi đường tới Solace. Nhặt rồi thì Rafa có thêm một lời |
| V3.1 | Mẫu Driftlife mang thẻ (vật nhiệm vụ). Loài: Shardbrood Hatchling DL-X05 theo gd-combat | STY-301 | N6, khe V1 ở khoang nghiên cứu, mở sau khi hạ BS-3 | C3.5 | Con vật mang thẻ kiểm hàng của lính The Wardens. Con mẹ của nó có sẹo cắt mô đều nhau: bị lấy mô đem bán nhiều lần. Nộp ở phòng nghiên cứu, là điều kiện của C3.6 |

- Khe của N4 (M1, M2), N5 (M1), N6 (M1, M2, V1) khớp `map.md`.

- Thiết bị lạ dưới bến Ember (C3.4) và lời Elias kể ở C3.5 là mốc truyện, không phải vật manh mối để nhặt.

Nhân vật xuất hiện: Yusuf Demir, Nhem, Dromm, Maro, Elias Vance, Wren, Ilsume (lộ là Sevra Ilvane ở mốc đóng chương), Daskel (chỉ qua lời Maro và lời phát).

Kiểu chơi mới và cách truyện đưa vào:
- Sự cố trong giờ giao thương: thiết bị Maro để lại làm trạm trục trặc. Thiết bị đó cũng nghe lén lịch tàu ở cảng, nhờ vậy The Wardens biết đường đi của Ilsume. Sau khi Ingrid gỡ nó, trạm vẫn mang di chứng, nên sự cố còn lại tới hết game.
- Kẻ địch có vũ khí: đơn vị The Wardens có ở Vùng trung tâm từ đầu chương (theo gd-combat). Người chơi đọc được tên The Wardens ngay ở Veyl Waypost (MM3.2), nhưng tới C3.8 mới biết chính chúng đã đánh Cradle, khi toán bắt cóc của Maro lộ mặt.
- Kéo kén thoát hiểm ở mốc đóng chương: dùng lại cách kéo buồng ngủ đông bằng Tether của chương 1. Không thêm luật.

Người vớt của chương:

| Người | Đưa về thế nào | Quest mở (luật của gd-quan) | Cảnh truyện kèm quest | Mở (K12) |
|---|---|---|---|---|
| Yusuf Demir | Ông đang thức, điều bến thuê ở Veyl Waypost từ khi trạm của ông vỡ. Ông nhờ Dromm ghé xem cảng Ember có đáng về không. Sau một giờ giao thương có Dromm cập bến, người chơi dùng Skiff đón ông ở mốc C3.2. Giờ giao thương ở pha Tối nên chuyến Skiff đón ông rơi vào một chuyến sau đó | Sửa bến thuộc KH12 | Ông đi một vòng cảng, chê hết, rồi pha trà | Thêm bến, tiện ích cảng |

Hai lần cập bến của Maro (tàu TA08) và cuộc bắt cóc:

| Lần | Vào lịch khi | Maro làm gì | Người trong trạm phản ứng |
|---|---|---|---|
| Thứ nhất (C3.3) | Bến thuộc KH12 Hoạt động | Đặt một đơn như mọi tàu, khen không ngớt. Hỏi thăm trạm có bao nhiêu người thức | Yusuf vui vì có khách sộp. Linh thấy cách chào hơi lệch nghi thức Sennari. Giờ giao thương sau có sự cố đầu tiên (C3.4) |
| Thứ hai | Từ phiên Giờ giao thương kế tiếp sau C3.4 | Hỏi những thương hội Sennari nào hay ghé Ember. Hỏi mua bản sao dữ liệu của nhật ký trạm. Rời bến sớm | Ingrid đã gỡ thiết bị lạ, chưa biết của ai. Linh trả lời qua loa về Ilsume |
| Cuộc bắt cóc (C3.8) | Sau C3.7, khi giai đoạn 3 đã lắp | Không cập bến Ember nữa. Toán của Maro áp mạn tàu TA04 ở Waypost Outer Ring của N4 | Mốc đóng chương |

- Đơn của Maro giao hay không giao đều không đổi truyện (luật 16). Truyện đếm lần cập bến.
- Bản sao dữ liệu chỉ sao được từ vật loại dữ liệu (nhật ký trạm, hộp ghi hành trình) theo `vat-pham.md`. Ở chương 3 chỉ có nhật ký trạm.
- Nơi bắt cóc là đề xuất của gd-story, gd-world chốt. Toán bắt cóc là đơn vị của gd-combat.

- Vai truyện của boss BS-3 Warden Reaper: máy thu hoạch của lính The Wardens đang chạy trong khoang hàng của Flint, giữa những lồng nhốt Driftlife chờ đem bán. Phá lồng thì Driftlife quay sang đánh máy (cơ chế của gd-combat). Trận này và mẫu ở khe V1 nói cùng một điều.

Cuộc bắt cóc và cảnh đóng của chương:
- Ngoài không gian, chỉ lời radio (luật 8): tới Waypost Outer Ring, người chơi thấy tàu TA04 bị áp mạn, một kén thoát hiểm bị lính The Wardens kéo đi. Maro lộ mặt trên sóng, đòi tổ Ember đứng ngoài. Maro không đánh, hắn rút lên tàu TA08 khi toán bị hạ.
- Việc phải làm: hạ hoặc xua toán bắt cóc (nhánh xua là REFERENCE, xem mục 10), kéo kén về Recall Beacon hoặc về cửa khí như kéo buồng ngủ đông.
- Khi kén về tới Ember, cảnh dài: người trong kén là Ilsume. Cô gỡ mạng che của thương hội, xưng tên thật là Sevra Ilvane, con gái Steward Ilvane, người thừa kế hợp pháp của Sennar.
- Biết tổ Ember là loài người và đang đi tìm lời giải cho vụ nổ, cô nói hai điều: kẻ đánh Cradle là First Warden Daskel, và Lodestar Survey là của hắn. Cô xin Ember giúp: mạng lưới The Kindling đã sẵn sàng lật đổ hắn.
- Rafa không tin một người lạ về điều thứ hai. Odile, qua sóng, đòi bằng chứng. Yusuf nhìn chén trà còn nguyên trên bàn, chén ông đã mời Maro.

#### Chương 4 - Tâm vụ nổ `Sau MVP`

Mục tiêu người chơi: vào bên trong Cradle lấy bằng chứng của chính loài người, xem đường tới Solace có thật không. Thứ tìm được là sự thật: Solace là mồi do Daskel dựng. Mục tiêu đổi thành giúp Sevra lật đổ Daskel, vì đó là đường duy nhất để rời được bãi vỡ.

- Cảnh mở (cảnh dài, không phải mốc): phát ở điểm nghỉ kế tiếp sau cảnh đóng của C3.8.
- Sevra ở ẩn trên Ember. Cô xin một điều trước mắt: cho tàu đưa tin của The Kindling cập bến, để người của cô biết cô còn sống.
- Rafa nhập vị trí Cradle cho Skiff: lời của cô sẽ được kiểm bằng hộp ghi hành trình. Qua sóng, Odile báo Lantern sắp sửa xong động cơ và sẽ đi tiếp tới Solace theo Lodestar Survey, trừ khi Ember mang về lý do để không đi.

| Mốc | Tên | Điều kiện | Nơi | Mở gì |
|---|---|---|---|---|
| C4.1 | Vào Cradle | Tới lối vào N7 | N7, Broken Hold | Map nhánh lớn trong nội thất tàu (kiểu chơi mới). Vật truyện của N7 hiện ra |
| C4.2 | Những dãy buồng | Tới Cryo Deck | N7 | Sự kiện hình không lời: hàng dãy buồng đã tắt |
| C4.3 | Kẻ đã vào trước | BS-4 Cradle Custodian xong và đã nhặt MM4.3 | N7, Engine Core | Đường sang Bridge Archive |
| C4.4 | Tên người dịch | Đã nhặt MM4.4 | N7, Bridge Archive | Lời thú nhận của Linh |
| C4.5 | Hộp ghi hành trình | Đã nộp hộp ghi hành trình STY-401 ở khoang dẫn đường | Ember, khoang dẫn đường | Cảnh Rafa và Linh nhận hộp |
| C4.6 | Không có gì ở đó | Ngày kế tiếp sau C4.5 (hộp ghi cần một đêm để giải mã) | Ember, khoang dẫn đường | Hộp ghi hành trình chứng minh Solace là mồi. Sevra kể chuyện đảo chính và động cơ của Daskel. Dòng mục tiêu trong Sổ tay đổi |
| C4.7 | Đường dây thứ nhất (đóng chương) | Số đơn đã giao xong cho tàu TA11 đạt ngưỡng chương 4 ở mục 3 và giai đoạn 4 của động cơ chính đã lắp (K25) | Ember, bến | The Kindling biết Sevra còn sống và nhận được bằng chứng của Cradle. Maro báo cho Daskel, Daskel tới Warden Rig và cho quân khép các tuyến bay quanh Ember. Lối vào N8, chương 5 |

- Vì mốc đi theo thứ tự, C4.7 chỉ xét sau khi C4.6 xong. Đơn đã giao cho TA11 từ trước đó vẫn được đếm.

| Mã | Là gì | ID vật | Nơi | Hiện từ mốc | Nói điều gì |
|---|---|---|---|---|---|
| MM4.1 | Vết vũ khí trên vỏ Cradle | STY-411 | N7, khe M1 ở Broken Hold | C4.1 | Cùng ký hiệu với thẻ trên Driftlife và máy thu hoạch |
| MM4.2 | Hiến chương định cư của United Accord | STY-412 | N7, khe M2 ở Cryo Deck | C4.1 | Bản phát cho người thức dậy: hạn mức khai thác, kho giống của Trái Đất, điều khoản không lặp lại những gì đã làm với Trái Đất. Loài người trong lời Daskel không có trong văn bản này |
| MM4.3 | Lõi dẫn đường của Cradle đã bị xóa, kèm nhật ký truy cập | STY-105 | N7, khe M3 ở Engine Core | C4.1 | Sau vụ nổ đã có kẻ lên tàu, cài lại hệ an ninh và xóa dữ liệu dẫn đường. Chúng không muốn ai đọc được Cradle đã thấy gì |
| MM4.4 | Bản gốc Lodestar Survey | STY-414 | N7, khe M4 ở Bridge Archive | C4.1 | Dấu của The Lattice, dấu nhận của phái bộ, và tên Linh Tran trong danh sách người dịch |
| V4.1 | Hộp ghi hành trình (vật nhiệm vụ) | STY-401 | N7, khe V1 ở Bridge Archive | C4.1 | Nộp ở khoang dẫn đường, là điều kiện của C4.5. Nội dung ở cảnh đóng |

Nhân vật xuất hiện: Sevra Ilvane, Rafael Ortega, Linh Tran, Nhem, Odile Laurent, người đưa tin của The Kindling (tàu TA11), Daskel (lời phát trên The Lattice).

Kiểu chơi mới và cách truyện đưa vào: map nhánh lớn trong nội thất tàu. Người chơi tin Cradle là nơi duy nhất còn giữ đường tới Solace, nên phải vào tận kho lưu trữ, đi trọn trong nhiều chuyến.
- Nối tình báo không phải kiểu chơi mới: Linh giấu gói tin mật STY-701 vào hàng giao cho tàu TA11 của The Kindling, giao xong đơn là tin tới nơi. Đơn của TA11 theo luật Giờ giao thương chung ([tram-va-cang.md](tram-va-cang.md)). Cách ghép gói tin vào sản phẩm: TBD (mục 10).

Người vớt của chương: không có (khung mục 7). Sevra ở ẩn trên Ember nhưng không phải người vớt: cô không mở tính năng nào. Hai chuyện riêng khép lại: Linh (người dịch hồ sơ) và Nhem (người chuyển hồ sơ).

Vai truyện của boss BS-4 Cradle Custodian: hệ an ninh của chính Cradle, bị The Wardens cài lại để giữ kho lưu trữ. Loài người bị chính con tàu của mình chặn đường.

Cảnh của C4.6 (cảnh dài):
- Rafa và Linh mở hộp ghi. Trước vụ nổ ít lâu, đài quan sát của Cradle đã đủ gần để tự nhìn về phía Solace. Lời cuối của người trực: phổ không khớp hồ sơ, ở đó không có gì cả. Rồi tới ánh chớp. Solace là mồi, đúng như Sevra nói.
- Sevra kể phần còn lại: The Meeting War, cha cô và chủ trương chung sống, người cha của Daskel chết trận, cuộc đảo chính, và việc Daskel cần một kẻ thù để giữ ghế. Cô bật một lời phát của hắn để tổ Ember nghe hắn nói gì về loài người.
- Qua sóng, Odile im rất lâu, rồi gỡ bản Lodestar Survey khỏi tường. Mục tiêu trong Sổ tay đổi: giúp Sevra, rời bãi vỡ.

Cảnh đóng (cảnh của C4.7, cảnh ngắn, phát sau giờ giao thương):
- Người đưa tin của The Kindling nhận gói tin, chào Sevra bằng nghi thức cũ của nhà Ilvane. Tin về tới Sennar.
- Cùng lúc Maro báo về: người thừa kế đang ở chỗ loài người. Daskel rời Sennar, tự tới Warden Rig.

#### Chương 5 - Rời neo `Sau MVP`

Mục tiêu người chơi: đưa Sevra về căn cứ của The Kindling, giữ đường dây tin thông suốt, đánh Warden Rig khi cách mạng nổ ra, lấy bản đồ sao thật, sửa xong động cơ chính và rời neo.

- Cảnh mở (cảnh dài, không phải mốc): phát ở điểm nghỉ kế tiếp sau cảnh đóng của C4.7.
- Warden Rig hiện rõ ở rìa Vùng trung tâm: Daskel đã tới và phong tỏa bãi vỡ. Giờ giao thương vắng hẳn, chỉ còn Tikko, Dromm và tàu đưa tin.
- Sevra nói cô phải về The Hearth: người nằm vùng chỉ nổi dậy khi nghe lệnh từ chính cô.
- Rafa nói thẳng: mọi bản đồ loài người đang có đều chép từ hồ sơ giả, không tấm nào tin được. Kẻ dựng hồ sơ thì phải có bản đồ thật.

| Mốc | Tên | Điều kiện | Nơi | Mở gì |
|---|---|---|---|---|
| C5.1 | Đưa người thừa kế về | Kén của Sevra BNG-102 chạm cửa The Hearth | N4, từ cửa vào tới The Hearth | Hộ tống, dùng luật kéo sẵn có: Skiff chở nhóm và kén từ Ember tới cửa N4, người chơi kéo kén bằng Tether qua vòng phong tỏa. Cửa The Hearth mở khi kén tới. Sevra nắm lại mạng lưới |
| C5.2 | Lời nói dối đi đường nào | Tổng số đơn đã giao xong cho tàu TA11 đạt ngưỡng chương 5 ở mục 3 | Ember, bến | Nhem mở The Lattice cho The Kindling: bằng chứng của Cradle tới Sennar. Ngày nổi dậy được định. Trong giờ giao thương chỉ có lời bong bóng, cảnh ngắn phát sau giờ giao thương |
| C5.3 | Vào Warden Rig | Tới N8 bằng Skiff | N8, Rig Landing | Sennar nổi dậy. Tổ Ember giữ chân Daskel ở Rig. Vật truyện của N8 hiện ra |
| C5.4 | Mở lồng | Đã thả Driftlife ở Holding Pens | N8, Holding Pens | Driftlife quay sang đánh lính The Wardens. Đường vào Command Deck |
| C5.5 | First Warden | BS-5 Daskel xong | N8, Command Deck | Trận đối đầu cuối (kiểu chơi mới). Daskel bị khuất phục, bị bắt và giao cho The Kindling. Data Core mở |
| C5.6 | Tọa độ thật | Đã nộp bản đồ sao thật STY-501 ở khoang dẫn đường | Ember, khoang dẫn đường | Sevra, vừa được tôn làm Steward of Sennar, trao tọa độ một hành tinh có sự sống thật. Công thức RCP-207: chế ENG-105 (tức thời) từ STY-501 và STY-401 đang nằm trong kho |
| C5.7 | Rời neo | Động cơ chính KH13 xong giai đoạn 5 và mọi người chơi đang có mặt xác nhận rời neo ở khoang dẫn đường | Ember | Cảnh rời neo |
| C5.8 | Ngoài bãi vỡ (kết) | C5.7 xong | Ember, ngoài Glass Nebula | Cảnh kết (mục 2.8), rồi về menu chính (luật 26) |

- Hai cảnh cuối của C5.7 và C5.8 phát liền nhau cho mọi người đang có mặt, không chờ điểm nghỉ. Đây là ngoại lệ duy nhất của quy tắc một cảnh mỗi điểm nghỉ.
- Xác nhận rời neo trong co-op theo cách xác nhận ngủ của K23: ai không trả lời trong thời hạn thì tính là đồng ý.
- Vì mốc đi theo thứ tự, C5.3 chỉ xét sau khi C5.2 xong. Đơn đã giao cho TA11 từ chương 4 vẫn được đếm vào ngưỡng chương 5.

| Mã | Là gì | ID vật | Nơi | Hiện từ mốc | Nói điều gì |
|---|---|---|---|---|---|
| MM5.1 | Lệnh phục kích Cradle mang dấu Daskel | STY-502 | N8, khe M1 ở Data Core | C5.3 | Lệnh dựng Lodestar Survey và lệnh đánh Cradle, cùng một dấu First Warden. Bằng chứng The Kindling cần để dân Sennar thấy kẻ thù họ được dạy phải ghét là do ai dựng lên |
| V5.1 | Bản đồ sao thật (vật nhiệm vụ) | STY-501 | N8, khe V1 ở Data Core | C5.3 | Vùng trời thật quanh bãi vỡ và các tuyến của Sennar. Không có nó thì tọa độ nào cũng không dùng được. Nộp ở khoang dẫn đường, là điều kiện của C5.6 |

Chương 5 có một vật manh mối và một vật nhiệm vụ. Bằng chứng còn lại là hình ảnh người chơi tự thấy: Holding Pens, các ống chứa trong Command Deck, và ở Rig Landing một đống thẻ tên buồng ngủ đông của các trạm đã bị cướp (chi tiết hình cho art, không phải khe).

Nhân vật xuất hiện: mọi người vớt, Sevra Ilvane, Tikko, Dromm, Nhem, Odile, Bram, Elias, Wren, Daskel.

Kiểu chơi mới và cách truyện đưa vào:
- Hộ tống: Sevra phải tới The Hearth thì người nằm vùng mới nhận lệnh. Cô đi trong kén, Skiff chở tới cửa N4, tổ Ember kéo kén qua vòng phong tỏa. Không thêm luật.
- Trận đối đầu cuối: bản đồ thật nằm sau lưng Daskel, không có đường nào khác để lấy. Giữ chân hắn ở Rig cũng là phần việc The Kindling cần ở tổ Ember.

Người vớt của chương: không có.

Vì sao Daskel có mặt ở bãi vỡ: Maro báo người thừa kế đang ở chỗ loài người. Với Daskel đó là hai mối hận ở cùng một chỗ, nên hắn tự tới. Sennar vắng hắn đúng lúc The Kindling cần.

Vai truyện của boss BS-5 Daskel: hắn đứng giữa những ống chứa Driftlife đang nuôi khiên cho hắn, giữa kho hàng cướp được của quân đồn trú. Người chơi tắt khiên bằng cách thả Driftlife ra (cơ chế của gd-combat). Hắn nói về cha, về trật tự, về loài người, và không lên giọng. Daskel thua trận, bị bắt và giao cho The Kindling. Truyện không kể bản án.

Cảnh đóng: mục 2.8.

### 2.6 Nhân vật truyện

Hồ sơ ngoại hình và yêu cầu art do gd-character giữ ở `ho-so-nhan-vat.md`. Ở đây là phần truyện.

#### Tổ Ember (nhân vật người chơi) `MVP`

- Bốn hồ sơ mặc định: Nguyễn Việt, Jonas Weber, Mei Tanaka, Niamh Doyle. Cả bốn là kíp vận hành trạm, không ai là chuyên gia. Chuyên gia là những người vớt. Bản MVP cho chọn cả bốn.
- Người chơi chọn một hồ sơ và đổi tên được. Hồ sơ không ai chọn mà rơi vào buồng hỏng thì là người đã chết, tên trên buồng giữ tên mặc định.
- Nhân vật người chơi không có lời thoại riêng. Nhân vật khác gọi họ bằng tên người chơi đặt, hoặc gọi chung là "Ember".

**Tính cách bốn hồ sơ mặc định** (GD-079) `MVP`

Tính cách của PC chỉ hiện qua kênh không phải lời thoại: idle trong trạm, biểu cảm, mô tả preset, cách người vớt nhắc. Không có câu nói nào của PC. Nghề cũ thuộc kíp vận hành của Cradle, chỉ là nền, không ai thành chuyên gia: mở tính năng trạm vẫn là việc của người vớt. Bốn người chung một khuôn: nền là người thường làm việc ở hậu trường con tàu, hài đến từ tính cách chứ không từ câu đùa.

| Mã | Tên, quốc gia | Giới tính, tuổi | Da và tóc | Nghề cũ trên Cradle (chỉ là nền) | Vai trong nhóm | 3 nét tính cách | Thói quen nhìn thấy (idle đứng tại chỗ) | Nét mặt | Nhãn |
|---|---|---|---|---|---|---|---|---|---|
| PC-1 | Nguyễn Việt, Việt Nam | Nam, khoảng 29 | Da sáng ấm, tóc nâu đen dài búi gọn sau gáy | Nhân viên trực ca ở khu ngủ đông | Người truyền lửa | Nhiệt huyết, lạc quan lì, làm trước nghĩ sau | Đấm nhẹ nắm tay vào lòng bàn tay, vươn vai rồi ngẩng nhìn ra xa | Mắt sáng và thẳng, cười nửa miệng, cằm hơi ngẩng | MVP |
| PC-2 | Jonas Weber, Đức | Nam, khoảng 34 | Da sáng, tóc nâu rối, râu lún phún | Nhân viên bảo trì băng tải và cửa khoang ở kho Cradle | Chỗ dựa | Điềm tĩnh, trung thành, chậm một nhịp | Khoanh tay đứng yên lâu, thỉnh thoảng đẩy gọng kính dù kính không trượt | Mắt hiền sau kính, hơi gù khi nghe, gật chậm | MVP |
| PC-3 | Mei Tanaka, Nhật Bản | Nữ, khoảng 26 | Da sáng, tóc bob xoăn nâu đậm | Nhân viên dịch vụ khu ở tập thể của đoàn | Cây hài | Tò mò, bốc đồng, nghĩ ra trò lạ | Vỗ balo hai cái, nhún tại chỗ rồi xoay tròn nhìn quanh | Mắt to tròn, má phồng khi tập trung, cười toe rồi nghĩ ra trò khác | MVP |
| PC-4 | Niamh Doyle, Ireland | Nữ, khoảng 36 | Da sáng, tóc nâu lạnh rất dài. Trong trạm thả qua gối, ngoài trạm gọn trong mũ | Nhân viên bốc xếp ở bến hàng Cradle | Bộ não | Cẩn thận, hay lo, lên kế hoạch trước | Liếc đồng hồ Oxy, gãi gáy khi thấy mình bị nhìn, rồi xoay vai | Mày hơi nhíu, mắt liếc như đang tính, nhìn xuống khi bị khen | MVP |

Ghi chú để bốn người khác nhau và không trùng người vớt:

- Bốn người ngang nhau về luật (Lead chốt 2026-11-25): cùng chỉ số, cùng kỹ năng, không vai trò riêng. Bảng trên chỉ là nền để art dựng asset, không đồ vật hay thói quen nào gợi một vai gameplay. Nghề cũ chỉ là nền, không cấp lợi thế nào.
- Vai trong nhóm theo khung 4 vai tâm lý (Lead duyệt 2026-11-26, `de-xuat-4-pc-vai-tam-ly.md`): Người truyền lửa, Chỗ dựa, Cây hài, Bộ não. Vai chỉ hiện qua hình khối, dáng, idle, biểu cảm và mô tả preset, không phải vai gameplay. PC không có lời thoại nên nhóm không diễn với nhau theo kịch bản. Vai phát huy ở màn chọn preset và khi 2 đến 4 người đứng cạnh nhau trong co-op.
- Trục khác nhau: Việt hăng (đấm tay, ngẩng nhìn xa), Jonas vững (khoanh tay đứng yên), Mei nảy (nhún, xoay tròn), Niamh lo (liếc đồng hồ Oxy, gãi gáy). Mỗi người một nhịp idle riêng nên hai người cùng đứng trong trạm vẫn tách nhau, kể cả khi tô đen.
- Không trùng người vớt: không ai thẳng và khô như Ingrid, không ai lịch sự bối rối như Linh, không ai mê tín như Rafa, không ai nói chuyện với vật như Amara, không ai ồn như Yusuf. Hồ sơ PC im lặng, người vớt là người nói.
- Hài nhẹ: Jonas đẩy kính khi kính không trượt, Mei vỗ balo giữa cảnh hỏng, Niamh liếc đồng hồ Oxy khi bình còn đầy, Việt đấm tay hăng hái giữa lúc căng. Không câu đùa nào, không dùng ở mốc mất mát.
- Biểu cảm 8 loại (`ho-so-nhan-vat.md` 2b.1) là bộ chung. Mỗi hồ sơ có biểu cảm "bình thường" đặt khác nhau như cột Nét mặt ở trên, và cùng một sự kiện thì thời gian giữ biểu cảm khác nhau. Các hoạt cảnh idle ở bảng là clip đứng tại chỗ, tắt được trong tùy chọn, không chạy khi đang điều khiển.
- Mô tả ngắn trên màn chọn preset (không phải lời của PC, ghi ngôi thứ ba, tối đa 80 ký tự, ví dụ trình gd-ux): Việt "Nhiệt huyết, lạc quan. Làm trước, nghĩ sau." Jonas "Điềm tĩnh, trung thành. Chậm một nhịp." Mei "Tò mò, bốc đồng. Luôn có trò mới." Niamh "Cẩn thận, hay lo. Luôn có kế hoạch B." Màn chọn luôn kèm một dòng cố định: "Bốn hồ sơ giống nhau về chỉ số và kỹ năng."
- Người vớt nhắc tới họ qua nét nhìn thấy, không qua lời của PC. Ví dụ hướng: Ingrid nhận xét người hay đấm tay giữa lúc căng là người không chịu căng theo, Linh nhận xét người hay liếc đồng hồ Oxy là người lo hộ cả trạm, Yusuf mời trà người đang xoay tròn nhìn quanh. Chỉ nhắc nét của hồ sơ đang có người chơi dùng, gọi theo tên người chơi đặt (luật 14). Hồ sơ buồng hỏng không được người vớt nhắc tên.
- Buồng của người đã mất đóng nắp thành hòm: nắp kim loại kín che mặt kính, biển tên gắn trên nắp. Một asset hòm dùng chung cho mọi buồng tắt, tên trên biển là chữ của game, không vẽ vào ảnh. Bấm vào hòm hiện tên và dòng ở mục "Dòng trên buồng đã tắt" (cuối file), không thêm cảnh. Người chơi đọc ra ai đã mất qua biển tên.
- Người vào sau (luật 11 mục 2, bắt buộc đặt tên mới) ở MVP dùng ngoại hình gốc của preset còn trống, biến thể B là Sau MVP. Họ dùng chung thói quen và idle của preset đó, vì thói quen gắn với hình preset chứ không gắn với người chơi. Người chơi nhập vai tự do: tính cách chỉ là nền nhìn thấy, không ép hành vi hay kỹ năng.

#### Năm người vớt

| Tên | Nghề, quốc gia gốc | Tính cách | Giọng | Mâu thuẫn riêng | Nhãn |
|---|---|---|---|---|---|
| Ingrid Halvorsen | Kỹ sư, Na Uy. Cả đời làm giàn khoan biển | Thẳng, khô, làm trước nói sau, không chịu được đồ hỏng | Câu ngắn, mệnh lệnh, đùa không đổi nét mặt | Tự hào về nghề khai thác. Khi sự thật lộ dần, cô phải nhìn lại chính nghề của mình | `MVP` |
| Linh Tran | Thông dịch viên, Việt Nam. Từng ở phái bộ thương mại với The Veyl | Nhanh miệng, khéo, hay chữa lời người khác, giữ thể diện cho cả hai bên | Lịch sự, chen lời giải thích, thỉnh thoảng dịch quá trung thực | Cô nằm trong nhóm dịch Lodestar Survey. Cô nhận ra tên hồ sơ từ chương 1 và giấu tới chương 4 | `MVP` |
| Rafael Ortega (Rafa) | Hoa tiêu, Chile. Lớn lên cạnh các đài thiên văn sa mạc | Mơ mộng, mê tín với sao, sợ phải chịu trách nhiệm cho đường đi của người khác | Ẩn dụ đi biển và bầu trời, nói vòng rồi mới vào ý | Bản đồ từng giết cả tàu. Tới chương 5 anh phải tin một tọa độ do người khác trao | `Sau MVP` |
| Amara Okafor | Nhà sinh học, Nigeria. Quê ở vùng châu thổ bị dầu tàn phá | Tỉ mỉ, ấm, nói chuyện với mẫu vật, nghiêm hẳn khi nói về tuyệt chủng | Chậm, rõ, dùng từ chính xác, không nói quá | Cô lên tàu để giữ kho giống của Trái Đất, kho đó đã mất. Cô phải chọn nhìn Driftlife là tài nguyên hay là sinh vật | `Sau MVP` |
| Yusuf Demir | Trưởng cảng, Thổ Nhĩ Kỳ. Điều hành cảng ở một eo biển lớn | Ồn ào, hiếu khách, coi mặc cả là niềm vui, quản người bằng trà và tiếng quát | Nói to, xưng hô thân mật, hay ví von chuyện bến bãi | Ông tin buôn bán với ai cũng được miễn công bằng. Chính ông đã mời Maro trà | `Sau MVP` |

- Quest mở tính năng của từng người: xem bảng người vớt trong chương 1, 2, 3. Cả năm khớp K12 và [tram-va-cang.md](tram-va-cang.md).
- Hài nhẹ (B9) đặt ở: Ingrid đùa mặt lạnh, Linh dịch quá trung thực, Rafa mê tín, Amara nói chuyện với mẫu, Yusuf và những chén trà.

#### Thương nhân The Veyl

| Tên | Chủng tộc, tàu | Tính cách | Hài đến từ đâu | Vai truyện | Ghé cảng từ | Nhãn |
|---|---|---|---|---|---|---|
| Tikko | Oru, TA01 | Tò mò, mau miệng, tự xưng bằng tên | Mê đồ Trái Đất và hiểu sai công dụng của chúng (chỉ là lời, không đổi đơn hàng) | Khách đầu tiên. Sang chương 5, khi phần lớn tàu đã bỏ bãi vỡ, Tikko vẫn ghé đều | Chương 1 | `MVP` |
| Ilsume | Sennari, TA04 | Trịnh trọng, chậm rãi, coi nghi thức là hàng hóa quý nhất | Lễ nghi dài dòng trong khi tàu của chính bà sắp rời bến | Tên giả của Sevra Ilvane. Nghi thức là thứ duy nhất cha cô để lại, nên cô giữ nó kỹ hơn mọi thương nhân thật. Sau mốc C3.8 không còn Ilsume, tàu TA04 không ghé nữa | Chương 2 | `Sau MVP` |
| Vaeth | Aelith, TA05 | Say mê, lơ đãng, chỉ nhìn sinh vật không nhìn người | Khen con vật trong hàng, quên trả lời người bán | Cho việc bắt sống và nuôi một người mua. Sau cú lật, Vaeth là thương nhân đầu tiên tin Amara | Chương 2 | `Sau MVP` |
| Dromm | Brakk, TA06 | Ít lời, chắc chắn, đánh giá bằng mắt | Đáp bằng im lặng, người chơi phải tự đoán ý | Người xem hộ Yusuf cảng Ember. Sang chương 5, khi Daskel phong tỏa bãi vỡ, Dromm vẫn chở hàng tới | Chương 3 | `Sau MVP` |
| Nhem | Kesh, TA10 | Điềm đạm, tự hào về nghề buôn tin, tin rằng tin tức không có lỗi | Không hài. Nhem là nhân vật mang nỗi áy náy | Người đã chuyển Lodestar Survey mà không biết nguồn. Người đưa sự thật ngược lại đúng con đường đó | Chương 3 | `Sau MVP` |

Hành vi ở cảng của từng loại tàu do gd-quan giữ.

- Đề cương chuyện riêng của thương nhân (luật 25) `Sau MVP`. Mỗi đoạn là tối đa 3 lời bong bóng lúc tàu cập bến. Lời cụ thể viết khi dựng chương có thương nhân đó.

| Thương nhân | Đoạn một | Đoạn hai | Đoạn ba | Mở sau mốc (đoạn một, hai, ba) |
|---|---|---|---|---|
| Tikko | Khoe một món đồ Trái Đất vừa gom được và đoán sai công dụng của nó | Kể vì sao dân Oru đi lẻ: con tàu là nhà, không có nơi nào để về | Nói vì sao vẫn ghé khi tàu khác đã bỏ: dân Oru không bỏ một ngọn đèn còn sáng | C1.7, C1.9, C4.7 |
| Ilsume | Dạy một nghi thức chào và chê cách Ember chào | Hé lộ thương hội của bà có lệnh tránh xa bãi vỡ, và bà vẫn tới | Hỏi nếu có người bị The Wardens tìm thì Ember có giấu không | C2.7, C3.1, C3.4 |
| Vaeth | Hỏi tên từng con Driftlife đã mua, như hỏi thăm người quen | Kể bộ sưu tập là để giữ lại những loài sắp mất | Sau cú lật: đưa Amara ghi chép của mình về những đàn mang thẻ | C2.4, C2.8, C3.7 |
| Dromm | Không nói gì, để lại một món phụ tùng không tính tiền | Một câu duy nhất, về Yusuf | Nói lý do vẫn tới giữa vòng phong tỏa: còn thiếu Yusuf một chén trà | C3.1, C3.2, C5.1 |
| Nhem | Giảng vì sao tin là hàng và hàng thì không có lỗi | Hỏi Linh về bản dịch năm xưa | Xin Ember một bản sao hộp ghi hành trình để phát lên The Lattice | C3.1, C4.4, C4.7 |

- Đoạn ba của Tikko và Nhem chờ mốc đóng chương 4, của Dromm chờ đầu chương 5, của Vaeth chờ cú lật. Người chơi giao nhiều hàng từ sớm cũng không nghe được lời của chương sau. Ngưỡng số lần ở mục 3.
- Chuyện riêng của Ilsume khép lại ở mốc C3.8, khi cô không còn là Ilsume. Đoạn nào chưa kịp phát thì bỏ, không chặn gì.
- Người chơi tới mốc mở mà chưa đủ số lần giao thì đoạn đó phát ở lần cập bến đầu tiên sau khi đủ.

#### Người của Lantern, The Remainers, Sennar

| Tên | Thuộc | Vai | Tính cách và giọng | Điều nhân vật này muốn | Nhãn |
|---|---|---|---|---|---|
| Odile Laurent | Station Lantern | Trưởng trạm | Cứng, kỷ luật, nói bằng mệnh lệnh và nghĩa vụ | Hoàn thành nhiệm vụ của United Accord đúng như được giao. Với bà nhiệm vụ đó là tới Solace, nơi bà tin là có thật cho tới mốc đóng chương 4. Sau đó bà là người mất đích, cho tới khi có một tọa độ bà tự kiểm được | `Sau MVP` |
| Bram Kowalski | Station Lantern | Trưởng xuồng tiếp tế, tàu TA03 | Hay than, tốt bụng, lần nào cũng xin thêm một thứ ngoài danh sách | Có một trạm bạn để ghé | `MVP` (chỉ giọng), `Sau MVP` |
| Elias Vance | The Remainers | Thủ lĩnh, cựu sĩ quan an ninh của Cradle | Khắc nghiệt, nói ít, nỗi sợ giấu sau kỷ luật | Giữ những người còn lại sống, bằng cách không đi đâu cả | `Sau MVP` |
| Wren | The Remainers | Đứa trẻ sinh ra trên The Raft sau The Scattering | Hỏi thẳng, chưa từng thấy một hành tinh | Biết bên ngoài có gì | `Sau MVP` |
| Sevra Ilvane | Sennar, The Kindling | Người thừa kế hợp pháp, con gái Steward Ilvane. Giả làm thương nhân Ilsume tới mốc C3.8 | Dưới tên Ilsume: trịnh trọng, chậm rãi. Khi là chính mình: vẫn giữ nghi thức nhưng nói thẳng, nhận lỗi thay cho dân mình mà không xin tha | Trả Sennar về chủ trương của cha, và trả cho loài người món nợ Daskel gây ra dưới tên Sennar | `Sau MVP` |
| Maro | The Wardens | Gián điệp của Daskel săn Sevra. Giả làm thương nhân của một thương hội Sennari không có thật, tàu TA08. Chỉ huy toán bắt cóc | Vồn vã, hào phóng, hỏi quá nhiều. Khi lộ mặt thì phẳng lặng | Tìm ra người thừa kế, và giữ cho báo cáo về tàn dư loài người luôn có số | `Sau MVP` |
| Daskel | The Wardens | Tên độc tài của Sennar, tự phong First Warden, boss BS-5. Con trai một sĩ quan chết trong The Meeting War | Phẳng, từ tốn, nói về trật tự, hy sinh và người cha. Không bao giờ lên giọng | Giữ ghế bằng một kẻ thù chung, và tin mình đang trả nợ cho cha | `Sau MVP` |

- Ba lập trường của con người trước sự thật: Odile muốn đi tiếp tới đích đã được giao. Elias không muốn đi đâu nữa. Tổ Ember chọn tin một người lạ. Chương 4 lấy mất đích của Odile. Chương 5 cho thấy ở lại như Elias là chờ lính tới cướp, và đích mới chỉ có được nhờ đã cứu người.
- Steward Ilvane không xuất hiện. Ông có mặt qua lời Sevra và qua nghi thức cô giữ.
- Gieo trước về Ilsume: Linh nhận xét nghi thức của bà cổ hơn mọi thương hội (chương 2), bà vẫn tới dù thương hội cấm (chuyện riêng đoạn hai), Maro hỏi về các thương hội Sennari ghé Ember (lần cập bến thứ hai).

### 2.6b Phân cảnh mở đầu `MVP`

- LOCKED, Lead duyệt 2026-12-30 (GD-207). Năm khung chiếu trước cảnh tỉnh dậy, khoảng 25 giây, chạm để qua, có nút Bỏ qua, chỉ chiếu khi bản lưu mới. Hình, tiếng và luật xem ở `ban-giao/playtest-161/mo-dau.md`.
- Lead sửa mạch 2026-12-30: trạm nằm trong lòng Cradle, phóng ra trước khi nổ (khớp khung B7). intro.k2 và intro.k3 ở bảng dưới sai mạch, câu thay trong mo-dau.md chờ Lead duyệt.

| Khung | Key | Câu | Tiếng Anh | Giây |
|---|---|---|---|---|
| 1 | intro.k1 | Trái Đất đã cạn. Cả đoàn ngủ, bay tới nhà mới. | Earth is spent. Everyone sleeps, bound for a new home. | 5 |
| 2 | intro.k2 | Bạn ngủ ở Ember, trạm nhỏ gắn trên tàu mẹ. | You sleep aboard Ember, a small station on the mothership. | 5 |
| 3 | intro.k3 | Rồi tàu mẹ vỡ. Ember văng ra, không ai hay. | Then the mothership broke. Ember was flung out, unnoticed. | 4 |
| 4 | intro.k4 | Neo đứt. Trạm trôi mãi, không tàu nào cập được. | The anchor snapped. Adrift, no ship can dock. | 5 |
| 5 | intro.k5 | Muốn neo lại thì ra ngoài nhặt đồ về sửa. | To anchor again, go outside and bring back parts. | 6 |

### 2.7 Cảnh tỉnh dậy, người vào sau, người rời phiên `MVP`

Cảnh tỉnh dậy theo số người tỉnh dậy ban đầu host chọn (C2):

| Số người | Cảnh | Lời |
|---|---|---|
| 1 | Một buồng mở. Ba buồng còn lại tắt đèn. Người chơi bước ra một mình | Chỉ có dòng radio tự động của trạm. Không ai nói gì khác |
| 2 hoặc 3 | Các buồng mở lệch nhau vài nhịp. Những buồng còn lại tắt đèn. Những người tỉnh dậy nhìn nhau rồi nhìn buồng tắt | Như trên |
| 4 | Cả bốn buồng mở. Không có buồng tắt | Như trên |

- Cảnh dài như nhau với mọi số người. Không nhân vật nào nói thay người chơi.
- Buồng tắt đóng nắp thành hòm có biển tên (hòm dùng chung, mục Tính cách bốn hồ sơ mặc định). Bấm vào hòm: hiện tên người trong buồng và một dòng (bảng "Dòng trên buồng đã tắt của Ember" ở mục 13). Không bắt buộc, không phải vật manh mối.
- Chơi bốn người thì Ember không có buồng tắt. Người chơi gặp buồng tắt lần đầu ở Station Cinder (MM1.3), nên không thiếu nhịp mất mát.

Người chơi vào sau (C2):

- Người vào sau là một người sống sót vớt về. Ở điểm nghỉ kế tiếp, Skiff hoặc xuồng của Bram đưa về một buồng ngủ đông vô danh, buồng mở, người mới bước ra.
- Trước khi có bến Skiff, buồng được dòng mảnh vỡ đưa tới sát cửa khí và người trong trạm kéo vào.
- Thời điểm người vào sau được đưa vào khi host đang giữa chuyến theo C2 (TBD-06).
- Cảnh dài tối đa 3 câu, phát một lần cho mỗi người mới, bỏ qua được. Người mới thừa hưởng toàn bộ tiến trình truyện của thế giới và đọc lại được mọi thứ trong Sổ tay. Cảnh của các mốc đã xong trước khi họ vào không vào hàng chờ của họ.
- Người vào sau không lấp buồng tắt. Buồng tắt vẫn tắt, người chết vẫn chết. Chỗ ngủ của người vào sau theo luật của gd-quan và gd-character.

Người rời phiên (C2):

- Nhân vật của người rời ở lại trạm, đứng ở khoang buồng ngủ đông, có một lời chào chung. Không có cảnh chia tay.
- Người đó quay lại thì điều khiển lại đúng nhân vật ấy, không phát lại cảnh vào. Hàng chờ cảnh của họ giữ nguyên, cộng thêm cảnh của các mốc xong trong lúc họ vắng thì không có: họ đọc tóm tắt trong Sổ tay.
- Mất kết nối giữ chỗ, quá hạn hoặc chủ động rời thì tính là chuyến thất bại của người đó (C10, LOCKED P-GDM-07). Vật truyện xử lý theo biên 13 ở mục 4.

### 2.8 Kết game `Sau MVP`

- Lead chốt (B9): cách mạng thành công, Sevra lên nắm quyền, lập lại hòa bình, giúp loài người tìm người sống sót và trao tọa độ một hành tinh có sự sống thật. Ember rời neo lên đường.
- Kết mở ở chỗ hành trình tới đó để cho phần sau (log GDM dòng 92).
- Lời hứa "tới nơi thì dựng khác đi" nằm ở cảnh kết (log GDM dòng 91).

Cảnh rời neo (C5.7): động cơ chính chạy. Mỗi người vớt đứng ở khoang của mình. Bộ neo nhả. Lantern rời theo. Một phần The Raft rời theo, Elias đứng lại ở cửa khí nhìn Wren lên xuồng. Vòng phong tỏa đã tan: tàu của thương nhân The Veyl quay lại, đứng thành hàng nhìn Ember đi. Tàu của The Kindling tỏa vào bãi vỡ, dò những buồng ngủ đông còn chạy.

Cảnh ngoài bãi vỡ (C5.8), dài không quá số câu của một cảnh dài:
1. Ember ra khỏi Glass Nebula. Lần đầu trong game màn hình có một bầu trời sao sạch, không mảnh vỡ.
2. Rafa mở bản đồ thật. Trên đó có một điểm Sevra đã đánh dấu. Điểm đó không tên Solace.
3. Wren hỏi nơi đó tên gì. Chưa ai đặt.
4. Linh đọc lời Sevra gửi kèm: ai còn ngủ trong bãi vỡ sẽ được đánh thức và chỉ đường theo sau.
5. Odile nói lần này bà đã tự kiểm số liệu, hai lần.
6. Amara đặt hiến chương MM4.2 lên bàn: tới nơi, ta dựng khác đi.
7. Yusuf chữa không khí theo cách của ông: đường còn dài, trà thì ông lo.
8. Màn hình cuối: tên trên những buồng đã tắt của Ember, Cinder, Wick, Flint, rồi mới tới tên người làm game.

Người chơi thắng ở kết: ra khỏi bãi vỡ còn sống, mang theo mọi người đã vớt, hạ được Daskel, góp phần trả Sennar về hòa bình, và có một đích thật.

Vì sao tin tọa độ này sau khi đã bị một hồ sơ lừa: tọa độ nằm trên bản đồ sao thật do chính tổ Ember lấy từ tay Daskel (V5.1), và Odile, Rafa tự kiểm được trên đó. Lodestar Survey thì không ai kiểm được gì.

Điều người chơi mang theo khi rời neo:

| Thứ | Từ đâu | Hiện trong cảnh kết thế nào |
|---|---|---|
| Những người vớt được | Chương 1 tới 3 | Đứng ở khoang của mình khi rời neo |
| Khoang sinh quyển và đàn Driftlife đã nuôi (Sau MVP) | K16 | Có nuôi thì khoang có đàn, không nuôi thì khoang trống vẫn đi. Không phạt (B10) |
| Thẻ tên các buồng đã tắt | MM1.3 | Màn hình cuối |
| Bản đồ sao thật | V5.1 | Rafa mở ra ở câu 2 |
| Một tọa độ | Sevra, mốc C5.6 | Điểm trên bản đồ ở câu 2. Hành trình tới đó dành cho phần sau (B11) |

Sau cảnh kết game về menu chính. Bản lưu và việc chơi tiếp theo luật 26.

### 2.9 Gieo nghi ngờ về Solace trước chương 4 `Sau MVP`

- Mục đích: khi sự thật lộ ra ở chương 4, người chơi thấy mình đã được báo trước.
- Nguyên tắc: trước mốc đóng chương 3 chỉ gieo nghi ngờ về hồ sơ và về nguồn của nó, không nhân vật nào nói thẳng Solace không có thật. Ở mốc đóng chương 3 Sevra nói thẳng, nhưng đó là lời một người lạ, không ai kiểm được. Chương 4 là đi lấy bằng chứng của chính loài người.

| Chương | Chỗ gieo | Ai, ở đâu | Người chơi nghe thấy gì |
|---|---|---|---|
| 1 | MM1.2 | Linh, Station Cinder | Linh im lặng khi thấy tên Lodestar Survey. Có điều gì đó cô không nói |
| 2 | MM2.4 | Odile, Station Lantern | Odile tin hồ sơ tuyệt đối. Niềm tin quá chắc là thứ đầu tiên khiến người chơi gợn |
| 2 | Cảnh đóng C2.8 | Rafa, Ember | Ba lõi dẫn đường cháy đúng phần đường tới Solace. Rafa không tin vào trùng hợp |
| 3 | MM3.1 | Nhem và sổ hải trình, Veyl Waypost | Một hồ sơ tốt thế mà không ai nhận là của mình, và chưa tàu nào từng tới Solace. Nỗi áy náy của Nhem bắt đầu từ đây |
| 3 | MM3.5 | Lõi dẫn đường của Flint | Thêm một lõi cháy đúng chỗ đó |
| 3 | Lời Elias ở C3.5 | The Raft | Người xem sao của The Remainers từng kiểm số liệu trong hồ sơ: mọi con số đều quá tròn, quá đẹp. Elias gọi việc đi tiếp là mồi |
| 3 | Cảnh đóng C3.8 | Sevra, Ember | Sevra nói Lodestar Survey là của Daskel. Rafa không tin, Odile đòi bằng chứng. Người chơi vào Cradle để biết ai đúng |

Khi mốc C4.6 xong, mọi chỗ gieo trên được gọi lại trong Sổ tay dưới một mục chung.

## 3. Tham số

Mọi số là REFERENCE (khởi điểm, chưa đo) trừ khi ghi khác. Sim và playtest sẽ chỉnh.

| Tên | Khởi điểm | Khoảng an toàn | Tăng thì | Giảm thì | Nhóm tác động | Nhãn |
|---|---|---|---|---|---|---|
| Số câu tối đa của cảnh ngắn | 3 | 2 đến 4 | Truyện rõ hơn, chặn vòng ngày lâu hơn | Nhanh hơn, dễ cụt ý | Nhịp vòng ngày | REFERENCE |
| Số câu tối đa của cảnh dài | 8 | 6 đến 10 | Mốc chương nặng ký hơn | Mốc chương nhạt | Nhịp chương | REFERENCE |
| Ký tự tối đa một câu hộp thoại | 80 | 60 đến 90 | Viết thoải mái hơn, dễ tràn khi dịch | Phải cắt ý | Hộp thoại, dịch | REFERENCE (khóa story.box của ux-ui) |
| Ký tự tối đa một dòng radio | 60 | 40 đến 70 | Đọc không kịp khi đang bay | Thiếu ý | HUD | REFERENCE (story.radio) |
| Ký tự tối đa một lời bong bóng | 60 | 40 đến 70 | Che màn khi đang làm Giờ giao thương | Thiếu ý | Giờ giao thương, map nhánh | REFERENCE (story.bubble) |
| Tốc độ đọc giả định | 17 ký tự mỗi giây | 15 đến 17 | Cảnh tính ra ngắn hơn | Cảnh tính ra dài hơn | Thời lượng cảnh | REFERENCE |
| Số cảnh phát ở một điểm nghỉ, tính theo từng người | 1 | 1 đến 2 | Truyện dồn, chặn lâu | Truyện giãn | Nhịp vòng ngày | REFERENCE |
| Số biến thể của mỗi trạng thái lời nhân vật | 4 | 3 đến 6 | Ít lặp, tốn công viết | Lặp nhanh | Lời trong trạm | REFERENCE |
| Số lần cập bến của Maro trước cuộc bắt cóc | 2 | 1 đến 3 | Nghi ngờ kéo dài, dễ đoán ra | Cuộc bắt cóc tới khi chưa kịp nghi | Chương 3 | REFERENCE |
| Số đơn giao xong cho TA11 để C4.7 xong | TBD (bản cũ: 1) | TBD | Chương 4 thêm thời gian ở cảng | Không giảm được | Chương 4 | TBD |
| Tổng số đơn giao xong cho TA11 để C5.2 xong | TBD (bản cũ: 2) | TBD | Chương 5 dài thêm | Nối tình báo chỉ còn là một lần giao | Chương 5 | TBD |
| Số đoạn chuyện riêng của mỗi thương nhân | 3 | 2 đến 4 | Thương nhân sâu hơn, tốn công viết | Thương nhân mỏng | Giờ giao thương | REFERENCE |
| Số lần giao xong đơn cho tàu để mở đoạn thứ nhất | 3 | 2 đến 4 | Chuyện riêng tới muộn | Tới khi chưa quen thương nhân | Giờ giao thương | REFERENCE |
| Số lần giao xong đơn cho tàu để mở đoạn thứ hai | 6 | 5 đến 8 | Như trên | Như trên | Giờ giao thương | REFERENCE |
| Số lần giao xong đơn cho tàu để mở đoạn thứ ba | 10 | 8 đến 14 | Như trên | Như trên | Giờ giao thương | REFERENCE |
| Số vật truyện tối thiểu mỗi chương | 2 | 2 đến 6 | Map nhánh dày truyện | Chương thiếu chứng cứ | Map nhánh | REFERENCE |

Số suy ra từ tham số:

| Đại lượng | Công thức | Kết quả |
|---|---|---|
| Số mốc cả game | 9 + 8 + 8 + 7 + 8 | 40 |
| Số cảnh cả game | 40 cảnh của mốc + 2 cảnh mở chương 4 và 5 + 3 cảnh đánh thức (Ingrid, Linh, Rafa) | 45 |
| Số câu thoại tối đa của các cảnh | 33 mốc ngắn x 3 câu + 7 mốc dài x 8 câu + 2 cảnh mở chương x 8 câu + 3 cảnh đánh thức x 3 câu | 180 câu |
| Thời gian đọc cảnh tối đa | 180 câu x 80 ký tự / 17 ký tự mỗi giây | 847 giây, khoảng 14,1 phút |
| Tỉ lệ so với cả game 12 giờ (mục tiêu D-ECO-04) | 14,1 phút / 720 phút | 2,0% |

- Bảy mốc dài là C1.1, C1.9, C2.8, C3.8, C4.6, C5.7, C5.8.
- Lời theo trạng thái và chuyện riêng của thương nhân không phải cảnh (luật 14, 25), không nằm trong 180 câu. Amara và Yusuf tới bằng mốc nên không có cảnh đánh thức riêng.
- Ba ngưỡng số lần giao đơn chỉ là một nửa điều kiện của chuyện riêng thương nhân. Nửa kia là mốc truyện ở cột "Mở sau mốc" của bảng đề cương, mục 2.6 (luật 25).

## 4. Trường hợp biên

| # | Tình huống | Xử lý | Nhãn |
|---|---|---|---|
| 1 | Người chơi tới cửa khu Linh trước khi có Bộ kích nguồn | Cửa không mở. Một dòng radio gợi ý về Xưởng. Không có cảnh | `MVP` |
| 2 | Đang kéo buồng ngủ đông thì hết Oxy và chuyến thất bại | Buồng nằm lại vị trí gốc ở chuyến sau (luật 5). Người trong buồng vẫn sống. Vật nhiệm vụ nhỏ trong Cargo: chọn giữ lại thì về trạm, không chọn thì về khe V của nó ở chuyến sau | `MVP` |
| 3 | Người chơi bỏ qua mọi cảnh | Mốc đã xong từ trước khi cảnh phát (luật 19). Sổ tay vẫn đủ tóm tắt và dòng mục tiêu | `MVP` |
| 4 | Người chơi không mở Giờ giao thương | Mốc cần Giờ giao thương (C1.8, C2.3, C3.2, C3.3, C3.4, C4.7, C5.2) đứng ở trạng thái Mở. Sổ tay ghi rõ việc cần làm. Night Expedition chỉ có sau C1.8 và C1.5 nên chương 1 không đi vòng được | `MVP` |
| 5 | Đơn hướng dẫn đầu tiên hỏng (hết giờ, chưa giao) | Đơn được đặt lại ở phiên sau cho tới khi giao được (cách cấp nguyên liệu: [chuong-1.md](chuong-1.md) và [tram-va-cang.md](tram-va-cang.md), LOCKED P-GDM-13). C1.8 đứng ở trạng thái Mở | `MVP` |
| 6 | Người chơi ở trong vùng mới mở nhưng mốc mở lối vào map nhánh chưa xong | Lối vào đóng (luật 13). Vùng chưa mở bị chặn theo [map.md](map.md) | `MVP` |
| 7 | Nhiều mốc xong liền nhau trong một lần kiểm | Cả chuỗi xong ngay (mục 2.3). Cảnh của chúng xếp hàng theo thứ tự mốc, mỗi điểm nghỉ phát một cảnh | `MVP` |
| 8 | Van tiết lưu mua trước khi hạ Scrapmaw, hoặc hạ Scrapmaw trước khi mua van | Cả hai thứ tự đều được. Hai nhánh chạy song song sau khi có C1.6 và C1.8. Vật liệu chưa đủ thì dòng mục tiêu ghi thứ còn thiếu | `MVP` |
| 9 | Nhặt vật manh mối theo thứ tự khác bảng | Được. Mốc chỉ xét đủ, không xét thứ tự nhặt | `MVP` |
| 10 | Thẻ tên MM1.3 không được nhặt | Không chặn gì. Màn hình cuối vẫn hiện tên | `MVP` |
| 11 | Chơi bốn người, Ember không có buồng tắt | Dùng biến thể cảnh tỉnh dậy cho bốn người. Lời mọi nhân vật không nhắc tới buồng tắt của Ember | `MVP` |
| 12 | Người chơi mới vào khi thế giới đã ở chương 4 | Phát cảnh vào tối đa 3 câu. Cảnh của các mốc đã xong không vào hàng chờ của người đó (mục 2.2). Sổ tay có đủ | `MVP` |
| 13 | Người mang vật nhiệm vụ rời phiên hoặc mất kết nối giữa chuyến | Tính là thất bại của người đó (K2, C10). Vật nhiệm vụ nhỏ không được giữ thì về khe V ở chuyến sau. Buồng đang kéo rơi tại chỗ, người khác kéo tiếp được, hết chuyến chưa ai đưa về thì buồng về vị trí gốc | `MVP` |
| 14 | Người chơi đặt tên trùng tên một nhân vật | Hiện bình thường, không đổi | `MVP` |
| 15 | Đã hạ Scrapmaw nhưng chuyến thất bại, loot truyện mất | SMP-191 xuất hiện lại ở khu boss, boss không hồi sinh (K33, LOCKED D-EXP-32) | `MVP` |
| 16 | Bỏ trận Scrapmaw trước khi hạ | Boss reset toàn bộ, mốc không đổi (LOCKED D-EXP-31) | `MVP` |
| 17 | Sửa xong KH06 mà chưa sửa KH07 | C1.7 chưa xong. Dòng mục tiêu Sổ tay ghi: sửa cảng | `MVP` |
| 18 | Mảnh lõi dẫn đường của Cinder nhặt từ chương 1, chưa có chỗ dùng | Nằm trong kho tới khi sửa khoang dẫn đường KH08. Không bán được, không mất | `MVP` |
| 19 | Host thoát khi một mốc vừa xong giữa ngày | Thế giới về điểm lưu gần nhất (C10, K23). Mốc xong sau lần lưu đó quay lại trạng thái Mở, vật manh mối nhặt sau lần lưu đó quay lại Tại chỗ | `MVP` |
| 20 | Mọi người chơi đều ở ngoài khi một mốc ở trạm xong | Mốc xong ngay. Cảnh chờ từng người ở điểm nghỉ kế tiếp của họ | `MVP` |
| 21 | Không giao đơn cho Maro lần nào | Maro vẫn rời bến và vẫn quay lại. Truyện đếm lần cập bến, không đếm lần giao | `Sau MVP` |
| 22 | Không nuôi Driftlife sau C2.4 | Không sao. Mẫu sống đầu tiên là đủ cho mốc. Cảnh rời neo có khoang sinh quyển trống | `Sau MVP` |
| 23 | Đang kéo kén của Sevra thì người kéo thất bại | Đồng đội kéo tiếp. Cả nhóm về trạm thì kén nằm lại, chuyến sau kéo tiếp. Kén không bị nhắm, không nhận sát thương. Sevra không chết | `Sau MVP` |
| 24 | Không giao xong đơn nào cho TA11 | Mốc C4.7 và C5.2 đứng ở trạng thái Mở. TA11 vẫn quay lại. Sổ tay ghi rõ việc cần làm | `Sau MVP` |
| 25 | Giao xong nhiều đơn cho TA11 ngay trong chương 4 | Số đếm cộng dồn. C5.2 xong ngay sau C5.1 nếu đã đủ ngưỡng | `Sau MVP` |
| 26 | Toán bắt cóc đã rút nhưng người chơi bỏ kén lại | Kén ở nguyên chỗ, toán bắt cóc không quay lại lấy. Mốc đóng chương 3 chờ tới khi kén về tới Ember | `Sau MVP` |
| 27 | Đã xem cảnh kết rồi vào lại bản lưu | Theo luật 26: C5.7 và C5.8 không phát lại, không rời neo lần nữa. Hai cảnh cuối xem lại từ Sổ tay | `Sau MVP` |

## 5. Ràng buộc của luật

- Không thể bỏ lỡ mốc: điều kiện của mốc chỉ dựa vào map nhánh, trạm và cảng, là ba nơi không sinh lại.
- Không thể mất vật manh mối hay vật nhiệm vụ: luật 4, 5 và 20.
- Không có khóa cứng do tiêu vật: xem bảng "Vật nhiệm vụ và chỗ tiêu" ở mục 6.
- Trần chặn vòng ngày: mỗi điểm nghỉ phát nhiều nhất một cảnh cho mỗi người. Cảnh ngắn dài nhất 3 x 80 / 17 = 14 giây đọc. Cảnh dài dài nhất 8 x 80 / 17 = 38 giây đọc.
- Không sàn số ngày hay số phiên cho bất kỳ chương nào. Thời lượng chương đầu 90 đến 120 phút một người và cả game 12 đến 15 giờ là mục tiêu đo bằng playtest, không phải điều kiện trong game (LOCKED D-ECO-02, 04).
- Điều không có: thua vì truyện, người vớt chết, lựa chọn hội thoại, kết thứ hai, tới được Solace.

## 6. Yêu cầu cho engineer và tool

| Thứ | Yêu cầu | Nhãn |
|---|---|---|
| Dữ liệu mốc | Bảng: mã mốc, chương, mốc đứng trước, danh sách điều kiện (mỗi điều kiện gồm loại và tham số, tất cả phải cùng đúng), nơi, mã cảnh, danh sách thứ được mở | `MVP` |
| Dữ liệu cảnh | Bảng: mã cảnh, mốc sở hữu hoặc điều kiện riêng (hai cảnh mở chương 4 và 5), loại (ngắn, dài), kênh, danh sách mã câu | `MVP` |
| Dữ liệu vật truyện | Bảng: mã truyện, ID vật của [vat-pham.md](vat-pham.md), loại (manh mối, nhiệm vụ), map nhánh, khe, mốc làm nó hiện, mã mục Sổ tay, khoang nhận nếu là vật nhiệm vụ | `MVP` |
| Loại điều kiện cần có | Bắt đầu thế giới. Tới một lối vào hoặc một khu. Một khoang Hoạt động. Một buồng ngủ đông về tới trạm. Giao thành công đơn hướng dẫn. Boss đã hạ. Boss xong (hạ hoặc xua, chỉ chương sau, REFERENCE). Đã nhặt một vật manh mối. Đã nộp một vật nhiệm vụ. Một vật hoặc sinh vật về tới kho. Giao xong đơn cho một tàu. Một tàu cập bến lần thứ n. Một phiên Giờ giao thương có một tàu đã xong. Sự cố đầu tiên xảy ra. Ngày kế tiếp sau một mốc (chỉ C3.7, C4.6). Giai đoạn động cơ xong. Mọi người có mặt xác nhận. Lần đầu vào một vùng (chỉ dùng cho radio và sự kiện hình mở chương 2, 3) | `MVP` |
| Cửa và mở khóa theo mốc | Cửa khu Linh (chìa TOL-401), cửa D2 của khu Scrapmaw (C1.6 và C1.8), mở bán van ở Shop (C1.8), Night Expedition (C1.8 và C1.5) đều đọc trạng thái mốc | `MVP` |
| Lưu | Trạng thái mọi mốc, mọi vật truyện, số lần cập bến của từng tàu có tên, số đơn đã giao cho từng thương nhân có tên, và với mỗi người chơi: hàng chờ cảnh và danh sách cảnh đã xem. Lưu theo thế giới của host | `MVP` |
| Chuỗi văn bản | Mỗi câu một mã, tách khỏi code, dùng bảng dịch của Unity Localization. Chừa khung gấp đôi độ dài bản gốc | `MVP` |
| Đồng bộ co-op | Trạng thái mốc và vật truyện là trạng thái chung, host quyết và đồng bộ. Hàng chờ cảnh và cảnh đã xem là của từng người. Cảnh phát riêng từng máy | `MVP` |
| Sự kiện theo dõi | Mốc xong (mã, ngày trong game, số người). Cảnh được xem hoặc bị bỏ qua (mã, câu thứ mấy, người nào). Vật manh mối được nhặt. Vật nhiệm vụ rơi về khe. Người vớt mở tính năng | `MVP` |
| Validator | Mỗi vật truyện có đủ ID, map nhánh và khe có trong [map.md](map.md), mốc làm nó hiện. Mỗi mốc có ít nhất một điều kiện thuộc danh sách trên. Không mốc nào thiếu mốc đứng trước trừ C1.1. Chuỗi mốc và cửa không tạo vòng phụ thuộc. Không câu thoại nào vượt giới hạn ký tự của kênh, chứa chữ số, hay chứa từ chỉ số người chơi | `MVP` |

Vật nhiệm vụ và chỗ tiêu (luật 20). Cột cuối là lý do không có khóa cứng:

| Vật | Nộp ở đâu, cho mốc nào | Bị tiêu ở đâu (theo vat-pham) | Vì sao không khóa cứng | Nhãn |
|---|---|---|---|---|
| STY-102 mảnh lõi của Cinder | Không có mốc nào đòi nộp | Danh sách sửa KH08 | Truyện không đòi nó sau khi KH08 đã sửa. C2.8 chỉ đòi KH08 Hoạt động và STY-103 | `MVP` nhặt, `Sau MVP` dùng |
| STY-103 mảnh lõi của Wick | Khoang dẫn đường, C2.8 | Không | Nộp không tiêu | `Sau MVP` |
| STY-301 mẫu Driftlife mang thẻ | Phòng nghiên cứu, C3.6 | Không | Nộp không tiêu | `Sau MVP` |
| STY-401 hộp ghi hành trình | Khoang dẫn đường, C4.5 | Công thức RCP-207 | RCP-207 chỉ mở sau C5.6 và cần cả STY-501. Lúc đó C4.5 và C4.7 đã xong | `Sau MVP` |
| STY-501 bản đồ sao thật | Khoang dẫn đường, C5.6 | Công thức RCP-207 | RCP-207 chỉ mở khi C5.6 đã xong, tức sau khi đã nộp | `Sau MVP` |
| Buồng ngủ đông có người | Về trạm, C1.4, C1.6, C2.6 | Không | Người vớt ra khỏi buồng, buồng không phải vật liệu | `MVP` |
| Kén thoát hiểm BNG-102 | Về tới Ember ở C3.8, chạm cửa The Hearth ở C5.1 | Không | Sevra ra khỏi kén ở C3.8 và vào lại cho chuyến C5.1. Kén không phải vật liệu | `Sau MVP` |
| STY-701 gói tin mật | Không nộp. Gửi kèm hàng giao cho tàu TA11 | TBD (mục 10) | Khoang liên lạc nhận gói mới từ The Kindling, tiêu rồi vẫn có lại | `Sau MVP` |

Nơi phải đổi cùng lúc khi đổi truyện: [chuong-1.md](chuong-1.md), [map.md](map.md) (map nhánh, khe M và V, cửa), [tram-va-cang.md](tram-va-cang.md) (quest mở tính năng, loại tàu, phiên hướng dẫn), [combat-driftlife.md](combat-driftlife.md) (boss, The Wardens), [vat-pham.md](vat-pham.md) (vật kể chuyện, công thức), [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md) (van, qua chương), [ky-thuat.md](ky-thuat.md) (schema mốc và cảnh), [ho-so-nhan-vat.md](ho-so-nhan-vat.md), tab GAME STORY.


## 7. Yêu cầu cho art, UI, tutorial, audio

| Sự kiện | Hình | Âm | Text | Ưu tiên |
|---|---|---|---|---|
| Tỉnh dậy (C1.1) | Buồng mở, hơi lạnh, buồng bên cạnh tắt đèn, bãi vỡ xoay ngoài cửa sổ | Báo động yếu, tiếng buồng xả khí | Dòng radio tự động của trạm | `MVP` |
| Neo trạm (C1.2) | Bãi vỡ ngoài cửa sổ ngừng xoay, đèn trạm sáng thêm | Tiếng bộ neo bắt vào khối xác | Không | `MVP` |
| Buồng ngủ đông còn chạy trong map nhánh | Đèn buồng nhịp chậm, khác hẳn buồng tắt | Nhịp bíp đều | Không | `MVP` |
| Buồng về tới trạm (C1.4, C1.6, C2.6) | Buồng đặt cạnh buồng ngủ đông của trạm, đèn đổi màu | Tiếng khóa buồng | Cảnh 3 câu | `MVP` |
| Đánh thức người vớt | Cùng ngày, điểm nghỉ lúc vừa về trạm: buồng mở trong trạm, nhân vật bước ra | Như C1.1, ấm hơn | Cảnh 3 câu | `MVP` |
| Mẫu sống ba sao đầu tiên về trạm | Ingrid nhìn con vật còn nguyên | Không | Lời theo trạng thái | `MVP` |
| Đơn đầu giao xong (C1.8) | Tàu Loose Bolt đưa lại một tờ hình vẽ | Âm báo đơn xong | Bong bóng hình, không chữ | `MVP` |
| Hạ Scrapmaw | Lõi lộ ra giữa khoang máy, xúc tu rời vách | Nhạc boss tắt, lõi ngân đều | Không | `MVP` |
| Vật manh mối | Phát sáng nhẹ, có một dấu riêng dùng chung cả game | Một tiếng chuông ngắn khi nhặt | Thông báo một dòng, mục Sổ tay | `MVP` |
| Khoang mở tính năng | Khoang sáng đèn, có người đứng trong | Tiếng máy khởi động theo khoang | Tên tính năng | `MVP` |
| Tàu đầu tiên (C1.8) | Tàu Oru nhỏ, chắp vá, cập bến lệch | Động cơ lọc xọc | Trong Giờ giao thương: bong bóng hình của Tikko | `MVP` |
| Sóng của Lantern (C1.9) | Đèn khoang liên lạc nhấp theo giọng nói | Giọng người lẫn nhiễu | Cảnh 4 câu | `MVP` |
| Cú lật Driftlife (C3.7) | Ảnh phóng to cái thẻ và vết cắt mô | Im lặng, bỏ nhạc nền | Cảnh 3 câu | `Sau MVP` |
| Cuộc bắt cóc (C3.8), ở N4 | Tàu TA04 bị áp mạn, một kén thoát hiểm bị kéo đi giữa các tàu đang đậu | Nhạc bến tắt, chỉ còn sóng radio | Lời radio của Maro, một dòng mỗi lần | `Sau MVP` |
| Sevra lộ danh tính (C3.8), khi kén về tới Ember | Cô gỡ mạng che của thương hội. Cùng một nhân vật, hai trạng thái hình | Không nhạc | Cảnh 8 câu | `Sau MVP` |
| Vào Vành đai trong lần đầu | Một trạm để đèn sáng ở xa | Không | Một dòng radio của Bram | `Sau MVP` |
| Vào Vùng trung tâm lần đầu | Liên lạc nhiễu, bóng một cỗ máy rất lớn đi ngang trong mây khí | Tiếng rè | Không lời | `Sau MVP` |
| Những dãy buồng (C4.2) | Cryo Deck của Cradle, dãy buồng tắt kéo dài hết màn hình | Chỉ tiếng thở của người chơi | Không lời | `Sau MVP` |
| Không có gì ở đó (C4.6) | Màn hình khoang dẫn đường: chỗ lẽ ra có Solace là một khoảng trống. Sevra kể chuyện đảo chính bằng lời, không có cảnh hồi tưởng | Tiếng hộp ghi rè rồi tắt | Cảnh 8 câu, dòng mục tiêu trong Sổ tay đổi | `Sau MVP` |
| Hộ tống (C5.1) | Kén của Sevra có đèn tín hiệu riêng, khác buồng ngủ đông | Tiếng thở của cô qua sóng | Lời radio một dòng | `Sau MVP` |
| Tọa độ thật (C5.6) | Màn hình khoang dẫn đường: một điểm sáng lên trên bản đồ thật | Nhạc chủ đề vào khẽ | Cảnh 3 câu | `Sau MVP` |
| Rời neo (C5.7) | Bộ neo nhả, hàng tàu The Veyl đứng nhìn | Động cơ chính | Cảnh 8 câu | `Sau MVP` |
| Ngoài bãi vỡ (C5.8) | Bầu trời sao sạch, lần đầu trong game không có mảnh vỡ | Nhạc chủ đề đủ bài | Cảnh 8 câu, màn hình tên | `Sau MVP` |

- Yêu cầu cho gd-ux: hộp thoại 2 dòng có tên và chân dung người nói, dòng radio ở mép màn hình, lời bong bóng trên đầu nhân vật, Sổ tay có ba phần (mục tiêu, mốc đã xong, vật manh mối), dấu báo có cảnh chờ ở nhân vật.
- Màn và bước hướng dẫn theo [ux-ui.md](ux-ui.md): hộp thoại truyện, Sổ tay, cách bỏ qua cảnh, cách mở Sổ tay, dấu của vật manh mối.
- Yêu cầu art cho phản diện: không thêm chủng tộc. Lính The Wardens là người Sennari mặc giáp của chế độ. Sevra dùng chung dáng với Ilsume, thêm trạng thái gỡ mạng che. Steward Ilvane không cần hình.

## 7b. Cảm giác

- Tham chiếu: cách Dave the Diver chen cảnh ngắn vào giữa vòng ngày mà không dừng vòng. Cách Hardspace: Shipbreaker kể bằng radio và đồ nhặt trong xác tàu. Cách Spiritfarer gắn một tính năng của con tàu với một con người.
- Phản tham chiếu: không cắt cảnh dài không bỏ qua được. Không hộp thoại chân dung nối nhau quá 8 câu. Không nhân vật giảng giải lịch sử thế giới.
- Phản hồi: nhặt vật manh mối có tiếng và thông báo trong vòng một nhịp. Cảnh hiện ngay khi vào điểm nghỉ, không chờ. Bỏ qua là hết ngay, không chuyển cảnh mờ dần dài.
- Nhịp cảm xúc: mốc mất mát (C1.1, C3.6, C4.2, C4.6) không có hài và không có nhạc cảng. Hài chỉ ở trong trạm và ở giờ giao thương.
- Kết là thắng lợi của tổ Ember trước, của Sevra sau: cảnh rời neo cho thấy thứ người chơi tự làm (thoát, mang được người, hạ được Daskel), rồi mới tới món quà của cô.

## 8. Cách đo thành công và tiêu chí nghiệm thu

| # | Tiêu chí | Cách kiểm |
|---|---|---|
| 1 | Mỗi chương có ít nhất 3 mốc và ít nhất 2 vật truyện (vật manh mối hoặc vật nhiệm vụ) có nơi đặt là khe của map nhánh | Script đếm bảng mục 2.5 |
| 2 | Mỗi người vớt có quest mở đúng tính năng K12 và tỉnh cùng ngày được cứu | Đối chiếu bảng người vớt với K12. Khi có build |
| 3 | Không còn tên phản diện cũ của story bản 3, không còn chi tiết United Accord trả tiền để có đường đi | Script tìm chuỗi |
| 4 | Không câu thoại mẫu nào vượt giới hạn của kênh (80 hoặc 60 ký tự), chứa chữ số, hay chứa từ chỉ số người chơi | Script đếm |
| 5 | Chơi hết chương 1 và bỏ qua mọi cảnh: Sổ tay có 9 dòng tóm tắt và luôn có một dòng mục tiêu | Khi có build |
| 6 | Chuyến thất bại khi đang kéo buồng của Ingrid: chuyến sau buồng ở vị trí gốc, Ingrid vẫn vớt được | Khi có build |
| 7 | Hai người chơi: người thứ nhất nhặt MM1.1, Sổ tay của người thứ hai có MM1.1 ở lần mở kế tiếp | Khi có build |
| 8 | Đổi số người tỉnh dậy từ 1 tới 4: không câu thoại nào sai với số người | Đọc soát bảng chuỗi |
| 9 | Che tên người nói: người đọc ngoài phòng đoán đúng ít nhất 2 trên 3 câu mẫu của mỗi người vớt | gd-qa |
| 10 | Sau C1.6 và C1.8, người chơi nói được hai việc còn lại (hạ Scrapmaw, mua van) mà không mở Sổ tay, ít nhất 7 trên 10 người | Khi có build, chỉ tiêu ước |
| 11 | Mỗi vật truyện có đủ ID trong [vat-pham.md](vat-pham.md), khe trong [map.md](map.md) và mốc làm nó hiện | Validator của gd-tech |
| 12 | Chạy chuỗi mốc từng chương theo bảng "Vật nhiệm vụ và chỗ tiêu": không có trạng thái nào mà mốc đang mở cần một vật đã bị tiêu | Test của gd-tech |
| 13 | Hai người chơi: mốc xong từ người nào cũng chỉ ghi một lần, mỗi người thấy mỗi cảnh nhiều nhất một lần | Khi có build |
| 14 | Đủ điều kiện sớm nhất thì chương 1 đóng được, không bị chặn vì ngày, số phiên hay Hạng cảng | Test của gd-tech và playtest |
| 15 | Không còn ý phản diện của bản cũ: Daskel tham của, cả chủng tộc là kẻ xấu | Script tìm chuỗi, gd-qa đọc soát |


## 9. Lệch khỏi tham chiếu (Dave the Diver)

| Điểm | Dave làm thế nào | Game này làm gì | Vì sao lệch |
|---|---|---|---|
| Số chương | 7 chương tính cả prologue [C3], mỗi chương thêm một kiểu chơi (`10-narrative.md` [S6], bài đánh giá) | 5 chương | Log GDM dòng 7: 5 vừa với 3 dải và 2 map nhánh lớn |
| Nhân vật mở tính năng | Mỗi NPC mở một tính năng qua quest hoặc chương: Duff, Cobra, Otto [D8][D10] | Giữ cấu trúc: 5 người vớt, quest là sửa khoang của người đó | Nối người vớt với sửa trạm (P2), theo `tram-va-cang.md` |
| Phản diện | John Watson ở Chapter 2 tin Dave đánh bắt quá mức [D11][D17]. Mối đe dọa các chương sau: không tìm thấy nguồn | Daskel và chế độ The Wardens xuyên suốt, lộ dần từ chương 2 tới 5. Có một đồng minh trong chính chủng tộc của hắn | Lead chốt tai nạn là âm mưu có chủ đích, và phản diện là một tên độc tài, không phải cả một chủng tộc |
| Chủ đề môi trường | Mức nhẹ, nói qua nhân vật, farm là đường bền vững [D8][D14][D18] | Cùng mức với luật chơi (không phạt), nặng hơn ở truyện qua cú lật Driftlife và lời hứa cuối. Phản diện không xoay quanh nó | Lead sửa 2026-11-20: gốc tai nạn là hận thù của Daskel, cái nhìn loài người tham lam là phiến diện |
| Giọng | Hài là chính (`10-narrative.md` nguyên lý 8) | Nền nghiêm, hài nhẹ từ tính cách | Lead chốt (B9) |
| Cảnh truyện | Cảnh cắt hài, có minigame riêng | Cảnh tối đa 8 câu, bỏ qua được, không minigame truyện | Co-op không tạm dừng toàn cục (C7), và sức nhóm |
| Kết | Sau chương 7 có một chương cuối tên Epilogue: Friends, kể kết cục của những nhân vật Dave gặp trên đường [C4, chỉ qua tóm tắt tìm kiếm, nội dung chi tiết chưa đọc được] | Cách mạng thành công, nhận tọa độ thật, rời neo. Hành trình để ngỏ cho hậu bản | Lead sửa 2026-11-20 (B9) |
| Số người chơi | Một người | 1 đến 4 người, truyện là tiến trình chung | Lead chốt |
| Điểm yếu của Dave được tránh | Bị chê kéo dài quest cho truyện dài ra (`10-narrative.md` [S5]) | Quest là một việc sửa khoang, truyện không khóa vòng ngày | Luật 11 và 12 |

Chưa có bằng chứng game này không tệ hơn ở phần truyện, chỉ đo được khi có build và playtest.

## 10. Câu hỏi mở

| # | Câu hỏi | Đề xuất | Ai quyết |
|---|---|---|---|
| 1 | Bốn boss chương sau: D-C1-10 chỉ chốt một cách thắng cho Scrapmaw. Có giữ nhánh xua cho BS-2 không | Giữ REFERENCE tới khi thiết kế chương 2. Nghiêng về chỉ hạ cho đồng nhất với Scrapmaw (K33). Điều kiện C2.2 đang viết là "đã hạ". Nếu giữ nhánh xua thì phải sửa: C2.2, lời Amara riêng khi thấy BS-2 bị xua, toán bắt cóc ở C3.8 "hạ hoặc xua" (đơn vị, không phải boss), biên 26, mẫu boss đã gỡ. BS-3, BS-4 đã chỉ hạ, BS-5 bị khuất phục và bắt giữ (cốt truyện cần Daskel sống) | Lead |
| 2 | Không còn cách gọi hàng riêng theo tàu thì gói tin mật tới The Kindling bằng gì (C4.7, C5.2) | Đếm số đơn đã giao cho TA11, gói tin STY-701 giấu trong hàng, không thêm luật Giờ giao thương. Món hàng tin mật và công thức đóng gói cũ đã gỡ (đợt 14) | GDM, gd-quan, gd-items |
| 3 | Mốc C3.7 và C4.6 còn đòi ngày kế tiếp (lý do truyện: phân tích mẫu, giải mã hộp ghi) | Giữ. Muốn bỏ thì cho xong liền, mất nhịp chờ kết quả | GDM |
| 4 | Loài nào là mẫu sống cho Amara ở C2.4 và trang bị bắt nó | Theo thiết kế chương 2 (TBD) | gd-combat |
| 5 | Sevra, Sennar, The Meeting War, The Hearth chưa tra trùng | Tra khi chốt bộ tên | gd-story |


## 11. Co-op 1 đến 4 người

| Luật | 1 người | 2 hoặc 3 người | 4 người |
|---|---|---|---|
| Tiến trình truyện | Của thế giới | Của thế giới, chung cho mọi người kể cả người đang không online (C3) | Như 2 hoặc 3 |
| Ai làm xong mốc | Người chơi | Mốc xong ngay khi điều kiện đúng, do bất kỳ ai làm, tính cho cả thế giới. Host quyết và đồng bộ (luật 19) | Như 2 hoặc 3 |
| Hàng chờ cảnh | Một hàng | Mỗi người một hàng riêng. Mốc xong thì cảnh vào hàng của mọi người đang có mặt. Mỗi người xem mỗi cảnh nhiều nhất một lần | Như 2 hoặc 3 |
| Cảnh trong trạm | Hộp thoại, tạm dừng được (C7) | Phát riêng trên màn hình từng người ở điểm nghỉ của người đó, mỗi điểm nghỉ một cảnh. Mỗi người tự bỏ qua, không ai chờ ai. Người đang ở ngoài thấy dấu báo và xem khi về | Như 2 hoặc 3 |
| Hai cảnh cuối (C5.7, C5.8) | Phát liền nhau | Phát cùng lúc cho mọi người đang có mặt sau khi mọi người xác nhận rời neo | Như 2 hoặc 3 |
| Cảnh trong khu chân không của map nhánh và trong giờ giao thương | Lời bong bóng và radio, không chặn điều khiển | Như 1 người | Như 1 người |
| Vật manh mối | Nhặt là ghi Sổ tay | Ai nhặt cũng ghi cho cả nhóm | Như 2 hoặc 3 |
| Vật nhiệm vụ | Tự mang về | Ai mang cũng được, chuyền tay được | Như 2 hoặc 3 |
| Cảnh tỉnh dậy | Ba buồng tắt | Một hoặc hai buồng tắt | Không buồng tắt |
| Cách nhân vật xưng hô | Gọi tên người chơi hoặc "Ember" | Nói với cả nhóm thì gọi "Ember". Nói với người đang đứng trước mặt thì gọi tên người đó | Như 2 hoặc 3 |

- Không mốc, quest hay cảnh nào cần đúng N người. Không nội dung truyện nào chỉ co-op mới có (khung mục 6).
- Câu thoại không chứa từ chỉ số người chơi như "một mình", "cả hai", "cả bốn", "các bạn". Ngoại lệ duy nhất là ba biến thể cảnh tỉnh dậy, và chúng không có lời.
- Trong trạm ngoài giờ giao thương và trong khu có khí không có nguy hiểm, nên hộp thoại không tạm dừng thời gian khi co-op vẫn an toàn.
- Khi Giờ giao thương đang chạy, hộp thoại không hiện với bất kỳ ai trong nhóm (luật 21, khớp [ux-ui.md](ux-ui.md)). Mỗi mốc xảy ra trong giờ giao thương có hai bản lời: bản bong bóng ngắn cho trong giờ giao thương và bản cảnh cho sau giờ giao thương.
- Người đã về trạm và đang chờ đồng đội (C9) xem được cảnh đang chờ của mình trong lúc chờ.
- Người vào sau và người rời phiên: mục 2.7.

## 12. Bảng tên riêng và tên game

- Mọi tên là [TẠM].
- Tra trùng làm bằng tìm web ngày 2026-11-20, không phải tra cơ sở dữ liệu nhãn hiệu. Kết quả "không thấy" nghĩa là tìm web không ra, chưa phải bảo đảm pháp lý.
- Tên các khu hiện như địa danh trong map nhánh (Lantern Outer Ring, Broken Hold, Holding Pens và các khu khác) do gd-world đặt ở bảng A01 đến A05 của `map.md`, gd-story đã duyệt (log GDM dòng 74). File này dùng đúng các tên đó, chưa tra trùng.

### Tên game: The Novent

Tên chính thức do Lead chốt ngày 2026-11-20. Đọc gần đúng NÔ-ven(t). Ghép từ Nova và Venture, nghĩa là chuyến đi tới một khởi đầu mới.

Các phương án đã xét trước khi chốt:

| Đề xuất | Nghĩa với game | Kết quả tra |
|---|---|---|
| Cradlefall | Ngày Cradle rơi, gốc của mọi chuyện | Không thấy game trùng tên. Có một game tên Cradle (2015), khác thể loại |
| Wakebound | Bị buộc vào The Wake, và đang tỉnh dậy | Không thấy game trùng tên |
| Breathline | Sợi dây Oxy buộc người chơi vào trạm (CP2) | Không thấy game trùng tên. Có vài ứng dụng tập thở tên gần giống |

Mười một ứng viên đã xét và lý do:

| Ứng viên | Kết quả |
|---|---|
| Cradlefall | Giữ, đã tra |
| Wakebound | Giữ, đã tra |
| Breathline | Giữ, đã tra |
| Emberwake | Loại. Đã có game cùng tên trên Steam (2024) và trên itch.io |
| Wake of the Cradle | Loại vì dài. Tra không thấy trùng |
| Station Ember | Loại. Tên trạm, không nói được game là gì. Chưa tra |
| Last Ember | Loại. Chữ Ember đi kèm Last rất hay gặp. Chưa tra |
| Seedfall | Dự phòng. Chưa tra |
| The Long Wake | Dự phòng. Chưa tra |
| Driftkeepers | Loại. Nghe như phe phản diện. Chưa tra |
| After the Cradle | Loại vì dài. Chưa tra |

Tiêu chí rút: một từ, đọc được ngay, nói đúng một ý lõi của game, tra web không thấy game trùng. Không đề xuất tên có chữ Solace vì Solace là mồi.

### Sáu tên quan trọng nhất

| Tên | Kết quả tra | Rủi ro | Đề xuất |
|---|---|---|---|
| The Veyl | Không thấy game nào có chủng tộc tên này | Thấp | Giữ |
| The Wardens | Từ thông dụng. Có game Wardens Rising và một loại kẻ địch tên Warden trong Aliens: Fireteam Elite | Thấp | Giữ |
| Driftlife | Không thấy game hay nhãn hiệu trùng. Có nhiều nhãn bắt đầu bằng Drift | Thấp | Giữ |
| The Scattering | Tên mới của vụ phục kích, GDM chốt ở log dòng 75 vì tên cũ trùng một sự kiện và bộ tiểu thuyết lớn của Dungeons & Dragons. Tra web tên mới: không thấy game, tiểu thuyết hay thương hiệu cùng tên. Có một game năm 2020 tên gần giống, khác vài chữ cái (link ở danh sách nguồn) | Thấp | Giữ |
| Solace | Trùng tên một hành tinh trong Apex Legends | Vừa | Giữ (đã chốt), phương án dự phòng Respite [TẠM] |
| Tally | Không thấy game nào dùng làm tên tiền. Theo hiểu biết của người viết có một phần mềm kế toán cùng tên, chưa tra | Thấp | Giữ |

### Tên của phản diện và Sennar

| Tên | Kết quả tra | Rủi ro | Đề xuất |
|---|---|---|---|
| Sevra | Không thấy nhân vật game hay tiểu thuyết cùng tên. Có một nhân vật game có biệt danh gần giống | Thấp | Giữ |
| Ilvane, The Kindling | Tìm web không thấy trùng trong game | Thấp | Giữ |
| Sennar, The Meeting War, The Hearth | Chưa tra | Chưa rõ | Tra khi GDM chốt bộ tên |

Nguồn tra:
- [Emberwake trên itch.io](https://potentialnova.itch.io/emberwake)
- [Emberwake trên Steam](https://store.steampowered.com/app/3986340)
- [Cradle, game năm 2015](https://store.steampowered.com/app/361550/Cradle/)
- [Sự kiện trùng tên cũ của Dungeons & Dragons](https://gizmodo.com/fantasy-authors-erin-m-evans-and-troy-denning-talk-the-1218767242)
- [Game năm 2020 có tên gần giống tên mới của vụ phục kích](https://store.steampowered.com/app/596000/The_Shattering)
- [Sundered](https://store.steampowered.com/app/535480/Sundered)
- [Solace trong Apex Legends](https://titanfall.fandom.com/wiki/Solace)
- [Wardens Rising](https://store.epicgames.com/p/wardens-rising-b42f9b)
- [Warden trong Aliens: Fireteam Elite](https://www.gamewatcher.com/aliens-fireteam-elite-2/enemies/warden)
- [Nhân vật có biệt danh gần giống tên Sevra, loạt Killzone](https://giantbomb.com/wiki/Characters/Tomas_Sevchenko/Images)

### Toàn bộ tên riêng

| Nhóm | Tên |
|---|---|
| Game | The Novent |
| Thế giới | United Accord, Cradle, Seed Station, Solace, The Scattering, The Wake, The Lattice, Lodestar Survey, Tally, The Meeting War, Sennar (hành tinh, ngoài map) |
| Trạm con | Station Ember, Station Lantern, Station Cinder, Station Wick, Station Flint, The Raft |
| Nơi khác (tên vùng do gd-world giữ) | Ember Anchorage, Shepherd Belt, Glass Nebula, Veyl Waypost, Warden Rig, The Hearth, The Great Hollow, The Keel |
| Chủng tộc | The Veyl (tên chung), Oru, Sennari, Brakk, Aelith, Kesh |
| Sinh vật | Driftlife. Tên loài và boss đã chốt ở combat-driftlife.md |
| Tổ Ember | Nguyễn Việt, Jonas Weber, Mei Tanaka, Niamh Doyle |
| Người vớt | Ingrid Halvorsen, Linh Tran, Rafael Ortega, Amara Okafor, Yusuf Demir |
| Người khác | Odile Laurent, Bram Kowalski, Elias Vance, Wren |
| Thương nhân | Tikko, Ilsume (tên giả của Sevra Ilvane), Vaeth, Dromm, Nhem |
| Người Sennar | Daskel và Maro (The Wardens), Sevra Ilvane, Ilvane |
| Phe | The Remainers, The Wardens, The Kindling |
| Vật dụng (khung đã có) | Recall Beacon, Skiff |
| Trang bị | Plasma Tether, Stasis Gun, Plasma Rifle, Mining Drill, Thermal Cutter, Salvage Cutter |

Quy tắc tên trạm con: dùng tên gợi lửa hoặc ánh sáng (Ember, Lantern, Cinder, Wick, Flint).

### Quy tắc tên nhân vật

- Người Trái Đất lấy tên và họ theo xuất thân, theo cách nhân vật tự giới thiệu. Trong hội thoại dùng tên gọi quen như Ingrid, Linh hoặc Rafa. Dùng họ tên đầy đủ trên hồ sơ, thẻ buồng và khi cần nhận diện.
- Mỗi nhóm người The Veyl có mẫu âm riêng. Với mỗi tên mới, ghi mẫu âm, cách đọc, nét hình tượng cần gợi và cảnh mà tên xuất hiện lần đầu. So tên với các nhân vật cùng cảnh hoặc cùng màn hình, ưu tiên phân biệt âm đầu và vần.
- Tên cá nhân của người Sennari trong dàn hiện tại có hai âm tiết, nhấn đầu. Âm cuối có thể mở như Sevra và Maro hoặc khép như Daskel và Ilsume. Dùng họ để biểu thị gia tộc và danh xưng để biểu thị quyền lực. Ở cảnh C3.8, giới thiệu Sevra Ilvane và First Warden Daskel. Giữ tên Ilsume trong lời thoại và nhãn người nói trước cảnh này.
- Các nhóm thương nhân khác: Oru ưu tiên nhịp bật và âm tiết kết bằng nguyên âm. Brakk ưu tiên tên ngắn, âm cuối khép. Aelith ưu tiên vần có thể ngân và ghi rõ cách đọc các cụm nguyên âm. Kesh ưu tiên tên gọn với âm mũi hoặc âm cuối khép. Mẫu này dùng cho tên cá nhân, tách khỏi cách gọi các chủng tộc của con người.

Chữ hoa trong cột cách đọc chỉ phần nhấn. Cột này dùng nội bộ khi đọc thoại, làm localization và kiểm tên trên UI.

| Nhân vật / danh xưng | Cách đọc gần đúng | Hình tượng cần gợi |
|---|---|---|
| Daskel | DAS-kel | Nhịp đầu dứt khoát, âm cuối khép. Danh xưng First Warden đặt trọng tâm vào quyền lực và trật tự của chế độ. |
| Sevra Ilvane | SEV-ra IL-vayn | Tên riêng gọn. Họ Ilvane nối cô với người cai trị cũ và quyền kế vị. |
| Ilsume | IL-soom | Âm có thể kéo nhẹ, theo nhịp nói từ tốn của thương nhân giữ lễ. |
| Steward Ilvane | IL-vayn | Họ gia tộc là dấu nhận diện khi kể về người cai trị cũ. |
| Maro | MAH-roh | Hai âm tiết mở, nghe dễ gần khi hắn đóng vai khách buôn. |
| Tikko | TIK-ko | Nhịp bật ở giữa, khớp thói quen tự xưng tên. |
| Dromm | DROM | Cụm đầu dr, kết bằng m. Tên ngắn, âm cuối khép, dành cho người chở hàng nặng ít lời. |
| Vaeth | VAYTH | Vần ay có thể ngân. Đọc đuôi th như trong từ *thin* khi nói tiếng Anh, có thể đọc gần VÊT khi trao đổi tiếng Việt. |
| Nhem | NYEM | Đầu nh như tiếng Việt. Viết NY trong ghi chú tiếng Anh để gợi đúng âm. |

## 13. Voice sheet

### Giọng chung

- Nền nghiêm: sinh tồn, mất mát, việc phải làm. Câu ngắn, nói việc trước, cảm xúc nằm ở điều không nói.
- Hài nhẹ đến từ tính cách và từ chỗ lệch văn hóa giữa các loài, không từ câu đùa. Hài không có mặt ở mốc mất mát.
- Nhân vật nói với nhau như người cùng làm việc, không giảng giải thế giới.
- Daskel và người của The Wardens nói bằng từ của trật tự và bổn phận: giữ, canh, bảo hộ. Không bao giờ lên giọng. Người Sennari ngoài chế độ nói bằng nghi thức.

### Điều cấm

- Chữ số, tên phím, tên nút, tên biến, thuật ngữ luật chơi trong lời nhân vật.
- Từ chỉ số người chơi (mục 11).
- Emoji, gạch dài, dấu chấm phẩy.
- Câu dài quá giới hạn của kênh: 80 ký tự cho hộp thoại, 60 cho bong bóng và radio. Cảnh dài quá số câu ở mục 3.
- Nhân vật tự kể tiểu sử của mình thành đoạn.
- Lời trách người chơi vì đã săn Driftlife (B10).
- Tiếng lóng thời nay và nhắc tới thương hiệu thật.
- Trước mốc đóng chương 3, không nhân vật nào nói thẳng rằng Solace không có thật. Nghi ngờ về hồ sơ và nguồn của nó thì được gieo theo bảng mục 2.9.
- Lời nào nói cả chủng tộc Sennari là xấu. Kẻ xấu là Daskel và chế độ của hắn (B5).
- Lời kể Daskel như một kẻ tham của. Động cơ của hắn là hận thù và giữ quyền (B5).

### Từng nhân vật

| Nhân vật | Ba từ khóa | Hay dùng | Không bao giờ |
|---|---|---|---|
| Ingrid Halvorsen | Khô, gọn, thực tế | Câu mệnh lệnh, tên dụng cụ | Nói về cảm xúc của mình bằng lời thẳng |
| Linh Tran | Khéo, nhanh, giữ thể diện | "Ý ông ấy là", lời chữa, lời cảnh báo lịch sự | Nói thẳng điều cô đang giấu |
| Rafael Ortega | Mơ mộng, vòng vo, ấm | Sao, biển, đèn, đường về | Hứa chắc một con đường là an toàn |
| Amara Okafor | Chậm, chính xác, dịu | Tên bộ phận sinh vật, "nhẹ tay" | Gọi sinh vật là "hàng" |
| Yusuf Demir | To, thân mật, hiếu khách | Trà, bến, khách, quát việc | Nói nhỏ |
| Tikko | Tò mò, líu lo, tự xưng tên | "Tikko" thay cho "tôi", câu hỏi | Mặc cả gắt |
| Nhem | Điềm đạm, cân nhắc, nặng lòng | "Tin là hàng", câu ngắn có hai vế | Đùa |
| Maro | Vồn vã, hào phóng, soi mói | Lời khen, câu hỏi về con người | Nói về bản thân |
| Daskel | Phẳng, từ tốn, chắc nịch | Trật tự, hy sinh, người cha, "tàn dư" | Lên giọng, xin lỗi |
| Sevra Ilvane | Trịnh trọng, thẳng, mang nợ | Nghi thức, "nhà tôi", lời nhận lỗi thay cho Sennar | Xin tha, nói xấu cả dân mình |
| Odile Laurent | Cứng, nghĩa vụ, mệt | Nhiệm vụ, bằng chứng, lệnh | Nói "tôi sợ" |
| Bram Kowalski | Than, tốt bụng, lắm lời | Lưng đau, xuồng rò, "hỏi cho bạn tôi thôi" | Từ chối giúp |
| Elias Vance | Khắc nghiệt, ít lời, sợ | Đếm, giữ, ở lại | Nói về hy vọng |

### Câu mẫu

- Mỗi câu một mã. Đây là câu mẫu để giữ giọng, chưa phải bảng chuỗi của game.
- Cột Kênh quyết giới hạn ký tự theo `ux-ui.md` bảng strings: hộp thoại 80, bong bóng và radio 60.

| Mã | Nhân vật | Câu | Ngữ cảnh | Kênh |
|---|---|---|---|---|
| VO_ING_01 | Ingrid | Thôi, cảm ơn để sau đi, đưa tôi cái cờ lê cái đã. | Vừa được đánh thức | Hộp thoại |
| VO_ING_02 | Ingrid | Thứ gì hỏng được thì sửa được. Trừ người. | Nhìn buồng tắt | Hộp thoại |
| VO_ING_03 | Ingrid | Tôi khoan đáy biển cả đời. Giờ mới biết sợ một cái lỗ. | Xem mảng vỏ của Wick | Hộp thoại |
| VO_LIN_01 | Linh | Ông ấy vừa khen tàu của ta. Hoặc chê. Từ đó có hai nghĩa. | Giờ giao thương, dịch cho Tikko | Bong bóng |
| VO_LIN_02 | Linh | Nói chậm thôi. Lịch sự với họ rẻ hơn sửa tàu. | Trước khi Ilsume cập bến | Bong bóng |
| VO_LIN_03 | Linh | Tôi dịch đúng từng chữ. Không ai dịch cho tôi ý đồ. | Lời thú nhận ở chương 4 | Hộp thoại |
| VO_RAF_01 | Rafa | Sao không nói dối. Chỉ bản đồ mới nói dối. | Vừa được đánh thức | Hộp thoại |
| VO_RAF_02 | Rafa | Tôi vẽ đường, Ember đi. Chia việc thế cho tôi dễ ngủ. | Mở Vùng trung tâm | Hộp thoại |
| VO_RAF_03 | Rafa | Ngoài kia tối lắm. Nhưng tối thì mới thấy đèn nhà. | Chào đầu ngày | Hộp thoại |
| VO_AMA_01 | Amara | Nhẹ tay thôi. Nó sợ ta hơn ta sợ nó. | Nhận mẫu sống đầu tiên | Hộp thoại |
| VO_AMA_02 | Amara | Tôi mang cả một kho giống lên tàu. Giờ còn cuốn sổ này. | Chuyện riêng | Hộp thoại |
| VO_AMA_03 | Amara | Đây không phải dấu canh giữ. Đây là dấu săn trộm. | Cú lật, C3.7 | Hộp thoại |
| VO_YUS_01 | Yusuf | Tàu cập bến là khách. Khách thì phải có trà. | Vừa về Ember | Hộp thoại |
| VO_YUS_02 | Yusuf | Bốc nhanh lên! Tàu không đợi, tôi thì đợi còn ít hơn. | Trong giờ giao thương | Bong bóng |
| VO_YUS_03 | Yusuf | Tôi đã mời nó trà. Trà ngon của tôi. | Sau C3.8 | Hộp thoại |
| VO_TIK_01 | Tikko | Cái có răng này! Loài người dùng chải đầu hay đánh nhau? | Thấy một cái lược | Bong bóng |
| VO_TIK_02 | Tikko | Trạm sáng đèn giữa bãi vỡ. Tikko thích. Tikko ghé. | Chưa dùng ở chương 1, tối đầu không lời | Bong bóng |
| VO_TIK_03 | Tikko | Hôm nay Tikko vẫn ghé. Vì Ember vẫn còn đây. | Chương 5 | Bong bóng |
| VO_TIK_04 | Tikko | Tikko quen một người chỉ mê thứ còn thở. | Ghé cảng ở chương 1 | Bong bóng |
| VO_TIK_C18_0 | Tikko | Tikko biết chỗ có lõi to lắm nha, xong phiên Tikko kể cho! | Lúc giao xong đơn đầu, C1.8 | Bong bóng |
| VO_TIK_C18_1 | Tikko | Hàng ngon ghê! Mà Tikko không thích mắc nợ đâu, Tikko trả thêm một chuyện nha? | Cảnh C1.8 | Hộp thoại |
| VO_TIK_C18_2 | Tikko | Này, trong xác Cinder ấy, có con to lắm, nó ôm khư khư cái lõi, tàu Oru né hết. | Cảnh C1.10 | Hộp thoại |
| VO_TIK_C18_6 | Tikko | Muốn lấy lõi thì đi cửa này. Tikko vẽ rồi, vẽ đẹp nữa. | Cảnh C1.10 | Hộp thoại |
| VO_ING_04 | Ingrid | Ồ, còn nguyên cơ à, bắt khéo đấy. Đừng có nướng nó thành vụn nhé. | Mẫu sống ba sao đầu tiên về trạm | Hộp thoại |
| VO_ING_05 | Ingrid | Cửa khóa nguồn. Về xưởng, tôi làm cho cái kích. | Cửa khu Linh khi chưa có Bộ kích nguồn | Radio |
| VO_NHE_01 | Nhem | Tin là hàng. Hàng của tôi chưa giết ai. Tôi đã tưởng vậy. | Xem MM3.1 | Hộp thoại |
| VO_NHE_02 | Nhem | Tôi chuyển nó đi như mọi bản tin khác. Không mở, không hỏi. | Chuyện riêng đoạn hai | Bong bóng |
| VO_NHE_03 | Nhem | Lời nói dối đi bằng mạng của tôi. Sự thật cũng đi đường đó. | C5.2 | Hộp thoại |
| VO_MAR_01 | Maro | Thương hội chúng tôi rất quan tâm tới trạm này. Từng người. | Cập bến lần thứ nhất | Bong bóng |
| VO_MAR_02 | Maro | Dạo này có thương hội Sennari nào ghé đây không? | Cập bến lần thứ hai | Bong bóng |
| VO_MAR_03 | Maro | Giao bà ta ra. Chuyện này không phải của loài người. | Cuộc bắt cóc, C3.8 | Radio |
| VO_SER_01 | Daskel | Chúng ăn hết một thế giới. Giờ chúng tìm thế giới của ta. | Lời phát, Sevra bật ở C4.6 | Hộp thoại |
| VO_SER_02 | Daskel | Cha ta chết dưới tay loài các người. Ta nhớ. | C5.5 | Bong bóng |
| VO_SER_03 | Daskel | Sennar cần một kẻ thù. Ta cho họ các người. | C5.5 | Bong bóng |
| VO_SEV_01 | Sevra | Nghi thức trước, hàng sau. Trạm này chào còn vụng. | Dưới tên Ilsume, lúc cập bến | Bong bóng |
| VO_SEV_02 | Sevra | Ilsume là tên tôi mượn. Tên thật của tôi đáng giá một cái đầu. | Lộ danh tính, C3.8 | Hộp thoại |
| VO_SEV_03 | Sevra | Solace là lời nói dối của hắn. Tọa độ này là lời hứa của tôi. | C5.6 | Hộp thoại |
| VO_ODI_01 | Odile | Chúng ta có nhiệm vụ. Nhiệm vụ không chết theo tàu mẹ. | C2.2 | Hộp thoại |
| VO_ODI_02 | Odile | Tôi để đèn sáng suốt ngần ấy năm. Đừng bắt tôi tắt nó. | Cảnh mở chương 4 | Hộp thoại |
| VO_ODI_03 | Odile | Lần này không có lệnh nào để theo cả. | C5.8 | Hộp thoại |
| VO_BRA_05 | Bram | Lantern gọi đây. Có ai nghe hông? Làm ơn... trả lời giùm cái. | C1.9 | Hộp thoại |
| VO_BRA_04 | Bram | Ối trời, có người thiệt! Lantern ở Vành đai trong, ghi toạ độ lẹ, ui cái lưng. | C1.9 | Hộp thoại |
| VO_BRA_02 | Bram | Xuồng lại rò. Lưng lại đau. Hàng thì vẫn thiếu như mọi khi. | Cập bến | Bong bóng |
| VO_BRA_03 | Bram | Này Ember, dư cuộn băng dính không? Hỏi cho bạn tôi thôi. | Rời bến | Bong bóng |
| VO_ELI_01 | Elias | Đi tiếp là chết. Tôi đếm đủ người chết rồi. | C3.5 | Hộp thoại |
| VO_ELI_02 | Elias | Ember gọi đó là hy vọng. Tôi gọi đó là mồi. | C3.5 | Hộp thoại |
| VO_ELI_03 | Elias | Giữ con bé xa cửa khí. Nó chưa thấy gì ngoài kia cả. | Nói về Wren | Hộp thoại |

- Câu VO_ELI_02 được viết có chủ ý: Elias gọi đúng tên sự thật một chương trước khi có ai biết, theo nghĩa bóng. Nó là một chỗ gieo nghi ngờ của mục 2.9.

### Dòng Sổ tay chương 1 `MVP`

- Mỗi mốc có một dòng mục tiêu (hiện khi mốc Mở) và một dòng tóm tắt (ghi khi mốc Xong). Mỗi vật manh mối có một dòng.
- Giới hạn 60 ký tự mỗi dòng, theo khóa notebook.line của gd-ux cho màn UI-19.
- Dòng của chương 2 tới 5 viết khi dựng chương đó.

| Mã | Dòng | Loại |
|---|---|---|
| SO_C1_1_TT | Tỉnh dậy trên Ember. Trạm đang trôi giữa bãi vỡ. | Tóm tắt |
| SO_C1_2_MT | Ra ngoài gom vật liệu, sửa khoang neo. | Mục tiêu |
| SO_C1_2_TT | Ember đã neo vào một mảng xác tàu lớn. | Tóm tắt |
| SO_C1_3_MT | Tới xác trạm gần điểm neo: Station Cinder. | Mục tiêu |
| SO_C1_3_TT | Tìm thấy Station Cinder, một trạm con đã vỡ. | Tóm tắt |
| SO_C1_4_MT | Kéo buồng còn sáng đèn ở Cinder về Ember. | Mục tiêu |
| SO_C1_4_TT | Một buồng ngủ đông đã về trạm. Người bên trong còn sống. | Tóm tắt |
| SO_C1_5_MT | Sửa xưởng cho Ingrid. | Mục tiêu |
| SO_C1_5_TT | Xưởng chạy lại. Ingrid chế được dụng cụ. | Tóm tắt |
| SO_C1_6_MT | Chế Bộ kích nguồn, mở cửa khóa ở Cinder, kéo buồng về. | Mục tiêu |
| SO_C1_6_TT | Buồng thứ hai đã về Ember. | Tóm tắt |
| SO_C1_7_MT | Sửa khoang liên lạc và cảng cho Linh. | Mục tiêu |
| SO_C1_7_TT | Linh phát lời gọi đầu tiên ra bãi vỡ. | Tóm tắt |
| SO_C1_8_MT | Mở giờ giao thương, giao đơn đầu cho tàu đầu tiên. | Mục tiêu |
| SO_C1_8_TT | Tikko lấy hàng, trả Tally và để lại một hình vẽ khó hiểu. | Tóm tắt |
| SO_C1_10_TT | Linh đọc hình vẽ: con giữ lõi ở Cinder là Scrapmaw. | Tóm tắt |
| SO_C1_9_MT | Hạ Scrapmaw lấy lõi, mua van, lắp động cơ. | Mục tiêu |
| SO_C1_9_TT | Động cơ chạy. Sóng Lantern báo còn người sống. | Tóm tắt |
| SO_MM1_1 | Nhật ký Cinder: một ánh chớp ngoài mạn tàu trước tiếng nổ. | Vật manh mối |
| SO_MM1_2 | Máy liên lạc Cinder còn lưu tên hồ sơ Lodestar Survey. | Vật manh mối |
| SO_MM1_3 | Thẻ tên của người nằm trong buồng đã tắt. | Vật manh mối |

- Khi C1.9 còn thiếu van, lõi hoặc vật liệu: vẫn dùng dòng mục tiêu SO_C1_9_MT, thứ đã có được gạch đi trên màn Sổ tay (cách hiển thị do gd-ux).
- Khi mốc Lời gọi đầu tiên còn thiếu một trong hai khoang: vẫn dùng dòng mục tiêu của mốc đó, khoang đã sửa xong được gạch đi trên màn Sổ tay (cách hiển thị do gd-ux).

### Thẻ tên chương `MVP` cho chương 1

- Hiện vài giây ở pha Chuẩn bị của ngày đầu tiên mỗi chương. Khóa hud.chapter của gd-ux, tối đa 40 ký tự.
- Thẻ của chương đầu hiện sau cảnh tỉnh dậy. Tên chương là tiếng Việt như bảng chương của khung.

| Mã | Dòng |
|---|---|
| hud.chapter.1 | Chương 1: Tỉnh dậy |
| hud.chapter.2 | Chương 2: Không cô độc |
| hud.chapter.3 | Chương 3: Kẻ canh giữ |
| hud.chapter.4 | Chương 4: Tâm vụ nổ |
| hud.chapter.5 | Chương 5: Rời neo |

### Dòng trên buồng đã tắt của Ember `MVP`

Hiện khi người chơi bấm vào hòm của một buồng tắt (mục 2.7). Hồ sơ nào có người chơi dùng thì không có dòng này.

| Mã | Hồ sơ | Dòng |
|---|---|---|
| SO_BUONG_PC1 | Nguyễn Việt | Nguyễn Việt. Buồng tắt khi trạm còn trôi. |
| SO_BUONG_PC2 | Jonas Weber | Jonas Weber. Không tỉnh lại. |
| SO_BUONG_PC3 | Mei Tanaka | Mei Tanaka. Buồng mất khí giữa giấc ngủ. |
| SO_BUONG_PC4 | Niamh Doyle | Niamh Doyle. Đèn buồng tắt trước khi trạm gọi dậy. |

## 14. Khối GAME STORY (dán vào một ô Sheet)

Khi tỉnh khỏi giấc ngủ đông, Nguyễn Việt phát hiện trạm Ember đang trôi giữa xác Cradle, con tàu mẹ từng đưa đoàn di cư rời Trái Đất để đến Solace. Cùng những người sống sót, Việt thu hồi vật liệu để sửa trạm và tìm cách tiếp tục hành trình. Khi lần theo tọa độ cũ, họ phát hiện The Wardens đang phong tỏa bãi vỡ. Trong một chuyến đi, cả nhóm cứu được Sevra Ilvane, người thừa kế của Sennar đang sống dưới vỏ bọc thương nhân. Cô tiết lộ rằng Daskel, kẻ đã lật đổ cha cô, dùng một hồ sơ khảo sát giả để dụ Cradle vào ổ phục kích. Mang mối hận từ cuộc chiến cũ, hắn biến đoàn di cư thành kẻ thù chung để củng cố quyền lực ở Sennar. Tổ Ember quay lại Cradle và tìm được bản ghi xác nhận con tàu đã phát hiện tọa độ giả ngay trước khi bị tấn công. Họ chuyển bằng chứng cho Sevra, rồi giữ chân Daskel tại Warden Rig để lực lượng của cô có thời gian giành quyền kiểm soát ở Sennar. Daskel bị bắt, vòng phong tỏa được dỡ bỏ và những con tàu cứu hộ bắt đầu tìm kiếm các buồng ngủ đông còn tín hiệu. Sevra trao cho Ember tọa độ của một hành tinh có sự sống. Sau khi tự kiểm tra tọa độ trên bản đồ sao thu được ở Warden Rig, cả kíp nhả neo, đưa trạm rời bãi vỡ để tiếp tục hành trình tìm một nơi định cư.



## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-11-20 | Bản đủ đầu tiên, chuyển từ `story/game-story-v3.md` sang khung B1 tới B11. Phản diện là The Wardens, bỏ tên phản diện cũ và nguồn gốc cũ của đường đi | GD-022, log GDM dòng 2 tới 8 | gd-story |
| 2026-11-20 | Viết lại chương 4, chương 5 và kết theo Solace là thông tin mồi và kết mở. Khớp boss, khe manh mối, quest sửa khoang, loại tàu với file của các vai khác | Khung đổi B4, B9, B11, K10 sau khi Lead chốt kết mở. File các vai khác có sau bản đầu | gd-story |
| 2026-11-20 | Thêm mục 2.9 gieo nghi ngờ về Solace ở chương 1 tới 3, hai vật manh mối MM3.6 và MM3.7. Khớp ID vật kể chuyện STY và luật V4 của gd-items (bản cuối: vật nhiệm vụ chiếm túi, mất thì về vị trí gốc), loài mang thẻ DL-X05 của gd-combat, lý do mở Vành đai trong của gd-world | Tin cập nhật của GDM và tin trả lời của gd-items, gd-combat, gd-world, gd-quan | gd-story |
| 2026-11-20 | Đợt 1b: quest của Kỹ sư mở thêm Súng lưới cho loài nhỏ ở chương 1, chương 2 đổi thành nuôi và bắt sống loài lớn. Ghi kết quả GDM xử 8 phản biện. Gỡ dấu chờ gd-character | Khung sửa lần 2, log GDM dòng 43 đến 49 | gd-story |
| 2026-11-20 | Gỡ dấu chờ gd-ux (bước T02, T29, T30, màn UI-19 và UI-53). Giữ tên cũ của vụ phục kích, đưa phương án đổi tên xuống mục 10. Ghi rõ Odile tin Solace tới chương 4. Bốn hồ sơ người chơi không có vai trò riêng | Tin của gd-ux, lỗi validator của gd-tech, mục lệch của gd-character | gd-story |
| 2026-11-20 | Thêm cột Kênh cho 36 câu mẫu, cắt VO_MAR_01 và VO_BRA_03 xuống dưới 60 ký tự. Script soát kiểm giới hạn theo kênh | gd-ux chốt story.box 80, story.radio 60, story.bubble 60 | gd-story |
| 2026-11-20 | Đính chính sàn ngày chương 5 từ 4 xuống 3 (tổng 25). Ghi kết quả sim của gd-economy và bảng bốn chỗ hạ sàn được, chưa áp | Tin của gd-economy, tự soát lại bảng sàn | gd-story |
| 2026-11-20 | Luật 21 khớp luật 25 và 26 của `ux-ui.md`: cảnh sau giờ giao thương phát ở màn Kết thúc giờ giao thương hoặc Cuối ngày, khi giờ giao thương đang chạy không cảnh nào chặn màn của ai. Thêm năm thẻ tên chương | Tin của gd-ux | gd-story |
| 2026-11-20 | Vòng QA 1 (GD-031, 16 nặng, 14 nhẹ). Luật 19 tới 26 mới: mốc xong không phụ thuộc cảnh, nộp không tiêu vật, mốc trong giờ giao thương, người vớt tỉnh ngày kế tiếp, nghĩa của ngày kế tiếp, chuyện riêng thương nhân, sau kết. Điều kiện mốc thành danh sách. C1.7 cần cả KH06 và KH07. C2.4 đổi sang cỡ M. C2.8 không đòi nộp lại STY-102. Bảng lối vào map nhánh, cột ID vật và cột "Hiện từ mốc" cho mọi vật truyện, khe M và V theo `map.md`. Gộp hai vật ở chương 3. Mã V cho vật nhiệm vụ. Bảng sàn ngày từng chương. Bảng vật nhiệm vụ và chỗ tiêu. Dòng Sổ tay chương 1, dòng buồng tắt, đề cương chuyện riêng thương nhân. Theo khung lần 4: K22, K23, K24, C10 | `qa/GD-031-cot-truyen.md` | gd-story |
| 2026-11-20 | Đợt 4, theo khung sửa lần 5 và log GDM dòng 61 đến 80. Đổi tên vụ phục kích thành The Scattering. K25: bốn mốc đóng chương thêm điều kiện giai đoạn động cơ đã lắp. C5.1 đổi điều kiện thành tàu của Dromm cập bến. Các câu hỏi mở đã có quyết định thì ghi số dòng log. Tra web tên The Scattering: không thấy trùng | Brief đợt 4 của GDM (áp các điểm chốt sau QA vòng 2) | gd-story |
| 2026-11-20 | Vòng QA 2. Chuyện riêng thương nhân thêm điều kiện mốc cho từng đoạn (luật 25, bảng đề cương). Sàn ngày tính cả bước chế qua đêm: 7, 5, 8, 3, 3, tổng 26, giờ tính theo độ dài ngày của khung. Thêm ba cảnh đánh thức vào số cảnh (45 cảnh, 180 câu). C2.4 đổi tên thành Mẫu sống cho Amara, đi đường Phao kéo. Bỏ các ghi chú đã cũ về khe và ID, viết lại bảng lệch | `qa/GD-031-cot-truyen.md` vòng 2 | gd-story |
| 2026-11-20 | Soát, lần chạy cuối sau vòng QA 2. Script riêng của file, 0 lỗi: 36 câu mẫu của 12 nhân vật, câu dài nhất 59 ký tự, 24 dòng Sổ tay dài nhất 58 ký tự, 0 chữ số, 0 từ chỉ số người chơi. Mốc 9, 8, 8, 7, 8. Vật truyện 4, 6, 6, 5, 2, mỗi vật có khe, ID và mốc hiện. Sàn ngày 7, 5, 8, 3, 3. 0 dấu chấm phẩy, 0 gạch dài, 0 emoji, 0 tên phản diện cũ, 0 dấu chờ. Script của phòng `soat.mjs`: 0 lỗi, 2 cảnh báo (thiếu file từ vựng của game, một dòng có tên file không dấu). `validate-gdd.mjs`: gd-story 0 lỗi riêng, 2 lỗi chung với gd-world (khe M1 và M2 của N7 chưa có tên trên map) | Tiêu chí nghiệm thu 1, 3, 4 | gd-story |
| 2026-11-20 | Đợt 4, đổi tên khu trong map nhánh sang tiếng Anh theo bảng A01 đến A05 của `map.md`: bốn khu trong Cradle, Lantern Outer Ring, Lantern Core, Waypost Concourse, Holding Pens, Command Deck, Data Core, Rig Landing. Vật MM3.2 ghi theo bảng hòm của `map.md`: khe M2 ở Waypost Concourse. Hai dòng lệch với gd-world chuyển sang hết lệch. Soát lại: script riêng và `soat.mjs` không lỗi, `validate-gdd.mjs` không còn lỗi nào ở cả mười file | Tin của gd-world, log GDM dòng 74 | gd-story |
| 2026-11-20 | Đợt 6, sửa phản diện theo lời Lead. Phản diện là Daskel, tên độc tài của Sennar, The Wardens là chế độ và quân của hắn. Thêm Steward Ilvane, Sevra Ilvane (giả làm Ilsume), The Meeting War, The Kindling, The Hearth. Viết lại bối cảnh, ba chương cuối, kết, mục gieo, hồ sơ nhân vật, voice sheet (thêm ba câu của Sevra, đổi năm câu), khối GAME STORY. Mốc đóng chương 3 là cứu Sevra, mốc đóng chương 4 là đơn tin mật đầu tiên. Bỏ gốc lỗi của loài người và móc cũ cho phần sau. Sàn ngày giữ | Lời Lead cuối `story/lead-y-tuong-2026-11-20.md`, khung sửa lần 6, log GDM dòng 84 đến 92, brief `briefs/dot6-sua-phan-dien.md` | gd-story |
| 2026-11-20 | Đợt 6, khớp với các vai sau khi họ chốt. Tàu của The Kindling là TA11. Kén thoát hiểm BNG-102, kiện tin mật CGO-421, gói tin mật STY-701, công thức RCP-422. Mốc đóng chương 3 xong khi kén về tới Ember bằng cửa khí hoặc Recall Beacon. Mốc C5.1 xong khi kén chạm cửa The Hearth. Trận BS-5 kết bằng bắt giữ Daskel. Đổi tên hai mốc (Dấu săn trộm, First Warden), bỏ tên The Kept Herds. Bảng lệch đợt 6 chuyển sang xong | Tin của gd-world, gd-combat, gd-items, gd-quan, GDM, phiếu `qa/GD-033-*.md` | gd-story |
| 2026-11-20 | Mục 5, tiêu chí 14 và bảng lệch số 2: bỏ bộ số sim cũ (6, 5, 8, 3, 4), ghi sim dùng sàn hiện hành 7, 5, 8, 3, 3. Không đổi luật hay số | Sửa cho khớp số đã chốt, theo báo cáo GD-035 | gd-story |
| 2026-11-20 | Khớp truyện minh họa (Google Doc The Novent): C3.8 Sevra nói ra âm mưu Solace, C4.6 bằng chứng là hộp ghi hành trình, C4.7 thêm phong tỏa quanh Ember | Lead đợt 8 | GDM |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID. Bảng mốc ở đầu file bỏ cột Trước, giá trị cũ: C3.7 là cú lật Driftlife bản trước, C3.8 là tàu TA08 cập bến lần thứ ba, C4.6 là nguồn ẩn danh (Nhem ở N4), C4.7 là ngày kế tiếp sau C4.5, C5.1 là tàu TA06 cập bến, C5.2 là ngày kế tiếp sau C5.1, C5.6 là nộp bản đồ sao thật. Mục 5 bỏ câu kể lịch sử sàn ngày (bản đầu 6, 5, 8, 3, 4, chương 1 sửa thành 7 ở vòng QA 2) | Báo cáo humanizer GDD của GDM | GDM |
| 2026-11-23 | Theo rà chéo Sheet nhóm C (qa/2026-11-23-ra-cheo-C.md): Station Cinder ghi rõ buồng Ingrid và Linh còn chạy, hai buồng khác đã tắt. Không đổi luật | Báo cáo humanizer GDD của GDM | GDM |
| 2026-11-23 | Mục 9: dòng Kết ghi điều nguồn C4 nói (Epilogue: Friends sau chương 7, chỉ qua tóm tắt tìm kiếm), dòng Số chương ghi 7 chương tính cả prologue (C3). Không đổi luật | Lead giao sửa 8 chỗ lệch mục 9 (production/reports/2026-11-23-teardown-dot12.md) | gd-research |
| 2026-11-25 | Thêm bảng tính cách PC-1 đến PC-4 (nghề cũ, quốc gia, 3 nét, thói quen, gợi ý dáng và mặt, vật để lại khi buồng hỏng) ở mục Tổ Ember. Không đổi luật lời thoại, tên, slot, màu | GD-079, Lead yêu cầu bổ sung tính cách PC | gd-story |
| 2026-11-25 | Lượt 2 GD-079: đổi đội hình PC theo Lead. PC-1 nam Việt Nam Lê Quốc Bảo (Lead sửa cùng ngày: nam chính, PC-4 thành nữ) thay hồ sơ PC-1 cũ, PC-4 nữ Niamh Doyle (Ireland) thay hồ sơ PC-4 cũ, Jonas và Mei giữ tên. Bảng thêm giới tính, tuổi, da và tóc, nét mặt, nhãn. Bỏ đồ vật và thói quen gợi vai (hộp y tế, đếm khẩu phần, hướng dẫn, đếm khóa). Đổi tên ở truyện kể, dòng buồng tắt, khối GAME STORY | Lead chốt 2026-11-25: bốn người ngang luật, nhân vật chính là người Việt | gd-story |
| 2026-11-25 | Lead đặt tên PC-1 là Nguyễn Việt (gọi ngắn Việt), thay Lê Quốc Bảo | GD-079 | GDM |
| 2026-11-26 | Bảng tính cách PC theo khung 4 vai tâm lý: thêm cột Vai trong nhóm (Việt Người truyền lửa, Jonas Chỗ dựa, Mei Cây hài, Niamh Bộ não), đổi 3 nét, idle, nét mặt, mô tả preset, ví dụ người vớt nhắc. Không đổi luật, tên, slot, màu | Lead duyệt `de-xuat-4-pc-vai-tam-ly.md` | GDM |
| 2026-11-26 | Bỏ 4 vật để lại khi buồng hỏng (sổ, kính, thú bông, găng) và cột của nó. Buồng người đã mất đóng nắp thành một hòm dùng chung có biển tên, giữ 4 dòng SO_BUONG. Lead: "khi chết thì cho đóng hòm hết", chốt "Đổi sang hòm" | GD-078 | GDM |
| 2026-12-23 | Đợt 14: theo gói bàn giao 22/12. Viết lại điều kiện và việc mở của C1.1 đến C1.9 (cứu Ingrid, Linh tỉnh cùng ngày, đơn hướng dẫn, manh mối và khu Scrapmaw, van, Night Expedition, đóng chương theo động cơ giai đoạn 1). Scrapmaw giữ lõi động cơ, chỉ hạ, bỏ nhánh xua ở boss này. Gỡ sàn ngày, ngưỡng số giờ giao thương, đơn đặt trước, người vớt tỉnh ngày kế tiếp, tên dụng cụ cũ. Thêm cảnh manh mối Tikko. Bỏ mục Điểm tự quyết, Phản biện khung, Lệch với vai khác. Mã: D-C1-01 đến 07, 10, 19, D-ST-05, D-ECO-01, 02, D-TRADE-13, R02-DAY, P-GDM-01, 03, K7, K12, K25 |
| 2026-12-23 | GD-092: MVP chỉ có hai hồ sơ Việt và Niamh, Jonas và Mei chuyển Sau MVP. Tóc Niamh: sprite buộc gọn trong mũ, chân dung để tóc rất dài | Lead chốt 2026-12-23, mục cuối `DECISIONS.md` | gd-story |
| 2026-12-28 | GD-144: bản MVP cho chọn cả bốn hồ sơ, bỏ dòng cố định hai hồ sơ, tóc Mei theo hình mới | Lead 2026-12-28, DECISIONS | gd-character |

### Lệch đã xong (chuyển từ mục Lệch với vai khác, 2026-11-23)

| # | Với | Lệch | Đề xuất | Tình trạng |
|---|---|---|---|---|
| 1 | gd-quan | Đợt 6: Maro còn hai lần cập bến. Tàu của The Kindling là mã mới TA11 (TA09 giữ vai tàu đơn gấp), vào lịch từ ngày kế tiếp sau C3.8. Tàu TA04 và TA08 không ghé sau C3.8 | Hai file đã khớp, luật 35 của `tram-va-cang.md` ghi cùng danh sách mốc trong giờ giao thương | Xong |
| 4 | Khung | Khung mục 7 chương 2 còn viết "bắt sống loài lớn". Cỡ L không bắt sống được | Viết "cỡ M" như mốc C2.4 | Xong, khung đã sửa (log GDM dòng 76) |
| 5 | Khung | K24 ghi bản lưu "ngay trước khi rời neo". Luật 26 của file này đặt bản lưu sau khi C5.7 và C5.8 đã xong, không rời neo lần nữa | Sửa K24 thành "ở ngày cuối, sau cảnh kết", hoặc GDM chọn cách đọc khác thì file này sửa theo | Xong, K24 đã sửa (log GDM dòng 77) |
| 6 | gd-character | `ho-so-nhan-vat.md` luật 8 không cho viết Odile "tới Solace". File này giữ, có chủ ý | Giữ: đó là niềm tin của Odile tới mốc C4.7. Mục 10 câu 9 | Xong, giữ (log GDM dòng 73) |
| 10 | gd-world | Đợt 6: nơi cứu Sevra là Waypost Outer Ring, The Hearth là khu thứ ba của N4. Mốc C3.8 xong khi kén về tới Ember bằng cửa khí hoặc Recall Beacon. Mốc C5.1 xong khi kén chạm cửa The Hearth | Hai file đã khớp | Xong |
| 11 | gd-combat | Đợt 6: toán bắt cóc, kén là vật kéo không bị nhắm, Maro không đánh, trận BS-5 kết bằng bắt giữ Daskel | Hai file đã khớp | Xong |
| 12 | gd-items | Đợt 6: BNG-102, CGO-421, STY-701, RCP-422. STY-502, STY-412, STY-301 đã đổi tên và mô tả | Hai file đã khớp | Xong |

### Điểm tự quyết hết hiệu lực từ đợt 6 (chuyển từ mục Điểm tự quyết, 2026-11-23)

| # | Điểm | Chọn | Vì sao | Đã bỏ | Đảo |
|---|---|---|---|---|---|
| 3 | Gốc của tai nạn nằm ở đâu | Hết hiệu lực từ đợt 6. Lead sửa: gốc là hận thù của Daskel, cái nhìn loài người tham lam là phiến diện. Xem dòng 41 | Lead sửa phản diện 2026-11-20 | Bản trước: lỗi của United Accord | Rẻ |
| 11 | Maro lộ mặt thế nào | Hết hiệu lực từ đợt 6. Xem dòng 44 | Lead sửa phản diện 2026-11-20 | Bản trước: cập bến ba lần rồi tự lộ mặt | Rẻ |
| 31 | Điều kiện của C5.1 | Hết hiệu lực từ đợt 6: mốc này nay là hộ tống Sevra tới The Hearth. Xem dòng 38 | Lead sửa phản diện 2026-11-20 | Bản trước: tàu của Dromm cập bến | Rẻ |
| 2026-12-23 | GD-105: thêm thoại cảnh chương 1 cho UI-05, C1.4, C1.6, C1.7, C1.9 (11 câu mới PROPOSED, mã VO_EMB, VO_ING_06, 07, VO_LIN_04 đến 09, VO_BRA_04) | Dev ghép vào greybox web | gd-story |
| 2026-12-24 | Tóc Niamh trong trạm thả qua gối, thay đuôi ngựa | Lead lấy bản hình mới của nhánh Art, DECISIONS 2026-12-24 | GDM |
| 2026-12-29 | GD-166: bán chuyến đầu ngay tối ngày 1. C1.8 xảy ra ngay sau C1.2, Tikko không ai dịch. Thêm mốc C1.10 (Linh đọc hình vẽ, mở khu Scrapmaw). Câu mới VO_LIN_15 đến 18 (PROPOSED, chưa thu). Thêm luật bản lưu cũ | Lead 2026-12-29, briefs/dot68-onboarding-ban-som.md | gd-story |
| 2026-12-29 | GD-166 theo bảng GDM chốt: sửa neo xong là tối, cảnh nối tới Tikko gọi. Thêm nhánh Linh đã về mà chưa bán. C1.10 không là điều kiện bắt buộc. Night Expedition cần C1.8 và C1.5 | briefs/dot68-onboarding-ban-som.md, commit cfbeaa8a | gd-story |
| 2026-12-29 | GD-175: viết lại thoại chương 1, câu đổi lời mang mã mới. Sơ đồ có chữ Oru, Trạm ghi âm lời Tikko, Ingrid nói chuyện lõi | Lead duyệt bảng ban-giao/thoai/thoai-chuong-1-moi.md | gd-story |
| 2026-12-30 | GD-207: thêm phân cảnh mở đầu 5 khung và câu VO_EMB_14 | Người chơi thử không hiểu mình là ai và vì sao phải ra ngoài. Lead duyệt |
