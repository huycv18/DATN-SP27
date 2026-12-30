# Phân cảnh mở đầu (GD-207)

LOCKED, gd-story soạn, Lead duyệt 2026-12-30 ("Duyệt mở đầu"), gồm cả ba câu đề xuất ở cuối. Chèn trước cảnh tỉnh dậy (UI-05).

> Lead sửa mạch 2026-12-30 (nói ở phiên Art): trạm nằm trong lòng tàu mẹ, được phóng ra trước khi nổ, nhiều trạm bị vụ nổ phá hủy. Câu intro.k2 và intro.k3 dưới đây sai mạch, câu thay ở cuối file, chờ Lead.

Mạch một câu: đang ngủ trên đường tới nhà mới, tàu mẹ vỡ, trạm của mình đứt neo trôi, phải ra ngoài nhặt đồ sửa neo.

## Năm khung

| Khung | Hình (tắt tiếng vẫn hiểu) | Câu | Thời lượng | Tiếng |
|---|---|---|---|---|
| 1 | Trái Đất nâu xám, nứt nẻ, nhỏ dần phía sau. Tàu mẹ Cradle rất dài đang bay đi, hàng dãy cửa sổ là buồng ngủ. Phía trước xa có một chấm hành tinh xanh, nối bằng vệt đường bay | Trái Đất đã cạn. Cả đoàn ngủ, bay tới nhà mới. | 5 giây | Nhạc nhẹ, ấm. Tiếng động cơ trầm |
| 2 | Cắt vào lòng Cradle: sảnh phóng có hàng chục trạm nhỏ trong giá, gần nhất là trạm bảng chữ EMBER. Phóng gần một buồng ngủ mờ sương, bên trong là bóng người nhắm mắt, ngực đeo phù hiệu Ember | Bạn ngủ ở Ember, trạm nhỏ gắn trên tàu mẹ. | 5 giây | Tiếng tim chậm, máy buồng ngủ rì rì |
| 3 | Cradle phóng hàng chục trạm con ra, rồi gãy đôi. Sóng nổ làm vỡ nhiều trạm, Ember bị hất văng. Bóng người trong buồng vẫn ngủ | Rồi tàu mẹ vỡ. Ember văng ra, không ai hay. | 4 giây | Nhạc tắt ngang, một tiếng nổ ù, rồi im |
| 4 | Ember xoay chậm giữa bãi mảnh, xa dần. Cận cảnh dây neo đứt, đầu dây tóe điện. Một tàu buôn nhỏ tới nơi, không bám được, đành bay đi. Đèn đỏ nháy trên trạm | Neo đứt. Trạm trôi mãi, không tàu nào cập được. | 5 giây | Báo động yếu, kim loại kêu kẽo kẹt |
| 5 | Ba hình nhỏ nối bằng mũi tên, đọc từ trái sang: người mặc bộ đồ mũ kín bay ra cửa khí, tay dùng Tether kéo tấm kim loại trôi, dây neo liền lại và đèn chuyển xanh | Muốn neo lại thì ra ngoài nhặt đồ về sửa. | 6 giây | Cửa khí xì hơi, một tiếng "cạch" khi neo bám, nhạc trở lại |

Tổng 25 giây. Sau khung 5 chuyển thẳng sang buồng ngủ mở (cảnh tỉnh dậy).

## Luật xem

| Việc | Luật |
|---|---|
| Qua khung | Chạm, click hoặc nút A. Không chạm thì tự qua khi hết thời lượng |
| Bỏ qua | Nút "Bỏ qua" góc phải trên, hiện từ khung 1, vùng chạm từ 48 px. Bỏ qua là vào thẳng cảnh tỉnh dậy |
| Khi nào chiếu | Lần đầu của một bản lưu mới. Chơi tiếp thì không chiếu lại |
| Co-op | Người tạo phòng chiếu cho cả phòng là việc của Dev, truyện không cần gì thêm |

## Bốn dáng nhân vật

Khung 2 và 3 người nằm sau kính mờ, chỉ thấy bóng đầu và vai. Khung 5 đội mũ kín (tóc Niamh gọn trong mũ). Một hình dùng chung cho cả bốn, không cần vẽ bốn bản. Chơi nhiều người không đổi hình.

## Xem xong trả lời được

| Câu hỏi | Khung |
|---|---|
| Tôi là ai | 2: người của trạm Ember, đi trong đoàn di cư |
| Đang ở đâu | 3, 4: trên trạm Ember giữa bãi vỡ của tàu mẹ |
| Chuyện gì đã xảy ra | 1, 3 |
| Việc đầu tiên, vì sao phải ra ngoài | 4, 5: sửa neo, đồ sửa nằm ngoài bãi vỡ |

Không lộ: chuyện Linh, ai phá Cradle, hồ sơ Solace. Khung 1 không ghi tên hành tinh. Khung 3 chỉ có chớp sáng, không vẽ tàu nào bắn.

## Đề xuất riêng cho Lead: câu LOCKED và câu nhiệm vụ

Bốn câu trạm nói lúc tỉnh dậy (VO_EMB_08 đến 11) giữ nguyên. Đề xuất **thêm** một câu sau VO_EMB_11:

| Mã | Người nói | Câu | Ghi chú |
|---|---|---|---|
| VO_EMB_14 (mã đề xuất) | Trạm Ember | Việc cần làm ngay: sửa neo. Vật liệu ở ngoài cửa khí. | Cần thu thêm một câu giọng |

Câu nhiệm vụ đầu tiên (`greybox-web/src/game/muc-tieu.mjs`):

| Chỗ | Đang có | Đề xuất | Vì sao |
|---|---|---|---|
| Sổ tay, ô nhiệm vụ | Sửa Khoang neo cho tàu ghé | Sửa neo để trạm hết trôi | "Khoang neo" và "tàu ghé" chưa nói vấn đề. "Trôi" khớp khung 4 và lời trạm |
| Câu chỉ đường | Ra Cửa khí kiếm đồ sửa Khoang neo | Ra cửa khí nhặt đồ về sửa neo | Ngắn hơn, cùng chữ với khung 5 |

## Bản phim (PROPOSED, GD-207 thêm)

Lead dặn sau khi duyệt: "Làm kĩ hơn đi", rồi sửa mạch: trạm nằm trong lòng tàu mẹ và được phóng ra trước khi nổ. Giữ nguyên mạch và năm câu đã duyệt, thay năm khung bằng mười cảnh quay, 43 giây (dài hơn vì cảnh 5 có thêm đợt phóng trạm). Mọi thứ trong mục này là PROPOSED, chờ Lead. Bảng năm khung ở trên là bản đã duyệt, dùng tới khi mục này được duyệt.

Làm bằng tranh tách lớp: mỗi lớp là một hình tĩnh, chuyển động chỉ gồm trượt, xoay, phóng, mờ dần và hạt. Không cảnh nào cần diễn hoạt từng khung.

Mô-típ nối đầu với cuối: bàn tay đeo găng áp lên kính buồng ngủ ở cảnh 2, đúng bàn tay đó cử động ở cảnh 10.

| # | Khuôn hình | Lớp trước | Lớp giữa | Lớp sau | Máy quay | Hiệu ứng | Tiếng | Giây | Nối sang cảnh sau | Câu |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Toàn rộng ngoài không gian | Đuôi tàu Cradle trượt chậm vào khung, hàng cửa sổ sáng | Thân Cradle dài, chạy xa dần | Trái Đất nâu nứt, nhỏ dần. Xa phía trước một chấm xanh và vệt đường bay mờ | Lùi chậm từ Trái Đất, xoay theo tàu | Ánh lửa động cơ lập lòe, bụi nâu bay ngược | Nhạc ấm một nhạc cụ, động cơ trầm | 4,0 | Phóng vào một cửa sổ sáng | intro.k1 |
| 2 | Cận bàn tay trên kính buồng ngủ | Bàn tay đeo găng áp lên kính, từ từ buông | Kính mờ sương, bóng vai người bên trong | Hành lang buồng ngủ sâu hút, đèn tắt dần từng dãy từ xa lại gần | Đứng yên, nhích vào rất chậm | Sương lạnh lan từ mép kính, in lại dấu tay | Cạch từng dãy đèn, hơi lạnh xì, tim chậm | 3,5 | Đèn dãy cuối tắt, tối một nhịp | intro.k1 còn trên màn |
| 3 | Rộng, sảnh phóng trong lòng tàu mẹ | Giá đỡ và cáng kẹp | Hàng chục trạm con tròn nằm trong giá, Ember ở gần nhất, bảng chữ EMBER, bốn ô cửa sáng mờ | Sảnh phóng dài hun hút, cửa phóng đóng ở cuối | Trượt dọc dãy trạm rồi dừng ở Ember | Đèn hiệu xanh chớp đều, hơi lạnh bò trên sàn | Máy sảnh rì rầm, một tiếng bíp hiền | 4,0 | Phóng vào một ô cửa | intro.k2 |
| 4 | Cận đầu và ngực sau kính | Vệt sương trên kính | Bóng người nhắm mắt, phù hiệu Ember trên ngực, đèn xanh nhỏ nhấp theo nhịp tim | Ô cửa tròn, qua đó thấy sảnh phóng và giá trạm bên cạnh | Nghiêng nhẹ quanh mặt kính | Hơi thở làm mờ kính rồi tan | Tim, thở, nhạc ấm còn nhỏ | 3,0 | Ngoài cửa sổ lóe trắng, tràn cả khung | intro.k2 còn trên màn |
| 5 | Toàn rộng, hai nhịp: phóng rồi nổ | Trạm con lao sát ống kính, mảnh vỏ lớn văng qua | Cửa sảnh mở, hàng chục trạm con phóng ra, Ember ra gần cuối. Sau đó Cradle gãy đôi | Sao, rồi chớp trắng chuyển cam | Bám theo đợt phóng ra ngoài, tới lúc nổ thì rung mạnh, xoay theo Ember bị hất | Vệt đẩy của từng trạm, sóng nổ lan thành vòng, nhiều trạm vỡ tung | Loạt tiếng phóng dồn dập, rồi nổ ù, kim loại xé, cắt hẳn | 9,0 | Cắt thẳng vào im lặng | intro.k3 |
| 6 | Cận cửa sổ nhìn từ trong buồng. Khoảng lặng, không chữ | Bàn tay trượt xuống đáy kính | Khung cửa sổ tròn xoay chậm | Bóng tàu mẹ vỡ xa dần, vài xác trạm con trôi qua, rồi mất trong bụi | Đứng yên | Kính rạn một đường nhỏ, sương đóng dày thêm | Im. Chỉ một tiếng tim, thưa dần | 4,0 | Vết rạn kéo thành đường dây neo | Không |
| 7 | Cận mấu neo, mở ra thành trung cảnh | Bó dây neo, sợi cuối căng rồi bật | Móc neo Ember tự bắn, cắm vào một mảng vỏ tàu lớn | Ember và bãi mảnh nhòe | Bám theo móc bay ra, dừng ở mảng vỏ, bám đầu dây bật ngược | Móc cắm tóe lửa, dây căng, đứt, cuộn lại chậm | Phựt của móc, kẽo kẹt căng dần, "tưng", rít điện | 4,5 | Theo đầu dây mà lùi ra xa | intro.k4 |
| 8 | Toàn rộng | Mảnh vỡ trôi ngang che khung từng lúc | Ember xoay chậm, đèn đỏ nháy. Một tàu buôn nhỏ tiến lại, vươn móc, trượt qua, quay đi | Bãi vỡ mênh mông, xác Cradle là một bóng tối, vài xác trạm con cùng kiểu Ember | Lùi dần, Ember nhỏ lại | Đèn tàu buôn quét rồi tắt | Báo động yếu, động cơ tàu buôn xa dần | 4,0 | Đèn đỏ Ember nháy, cắt theo nhịp nháy | intro.k4 còn trên màn |
| 9 | Rộng từ cửa khí nhìn ra | Khung cửa khí, bộ đồ mũ kín và Tether treo trên giá | Cửa ngoài mở dần | Tấm kim loại, cuộn dây trôi lấp lánh giữa bãi vỡ | Đẩy tới, đi qua cửa ra ngoài | Hơi xì thành sương trắng, mảnh sáng lóe từng cái | Xì hơi, chuông cửa một tiếng, nhạc nhen lại | 3,5 | Lùi giật qua ô cửa về buồng ngủ | intro.k5 |
| 10 | Cận bàn tay rồi cận mắt | Bàn tay đeo găng đúng như cảnh 2, ngón tay co lại | Sương trên kính tan từ giữa ra | Đèn đỏ của trạm chớp qua lớp kính | Trượt từ tay lên mắt | Sương tan, nắp buồng hé, hơi lạnh tràn | Tim nhanh dần, "cạch" khóa buồng | 3,5 | Mắt mở, khung sáng dần thành cảnh tỉnh dậy, VO_EMB_08 bắt đầu | intro.k5 còn trên màn |

Tổng 43 giây. Không cảnh nào vẽ tàu bắn, không ghi tên hành tinh. Người chỉ hiện qua găng tay, bóng sau kính mờ và mắt trong kính sương, nên một bộ hình dùng cho cả bốn dáng. Mắt ở cảnh 10 vẽ nhắm và mở, không rõ màu.

### Giọng trạm Ember kể

Giọng trạm Ember như mọi câu trạm, nhưng đây là đọc lại nhật ký: chậm hơn, nhỏ hơn radio, không lọc rè nặng. `/` nghỉ ngắn, `//` nghỉ dài. Mỗi câu bắt đầu sau khi vào cảnh khoảng nửa giây.

| Key | Cảnh | Câu đọc theo nhịp | Cách đọc | Giây |
|---|---|---|---|---|
| intro.k1 | 1 sang 2 | Trái Đất đã cạn. // Cả đoàn ngủ, / bay tới nhà mới. | Đều, hơi ấm. "Nhà mới" nhẹ xuống | 4,5 |
| intro.k2 | 3 sang 4 | Bạn ngủ ở Ember, // một trạm con trong lòng tàu mẹ. | Như nói riêng với người đang ngủ | 4,5 |
| intro.k3 | 5 | Tàu mẹ phóng trạm đi, // rồi vỡ. / Ember văng ra xa. | Đọc nửa đầu lúc đang phóng. Nghỉ cho tiếng nổ, rồi mới đọc "rồi vỡ". "Văng ra xa" gần như thì thầm | 5,0 |
| không | 6 | Không đọc | Giữ im đủ 4,5 giây, không chen nhạc | 0 |
| intro.k4 | 7 sang 8 | Neo đứt. // Trạm trôi mãi, / không tàu nào cập được. | Chờ tiếng "tưng" xong mới đọc. Phẳng, rõ | 4,5 |
| intro.k5 | 9 sang 10 | Muốn neo lại // thì ra ngoài nhặt đồ về sửa. | Trở lại giọng làm việc, chắc hơn. Xong trước khi mắt mở | 4,0 |

Chạm một lần thì nhảy sang câu kế (cảnh đầu của câu đó), nút Bỏ qua giữ như bản đã duyệt. Năm câu này nếu có giọng thì phải thêm vào kịch bản thu sau khi Lead duyệt mục này.

### Câu thay chờ Lead duyệt

| Key | Câu đang LOCKED | Câu đề xuất | Vì sao |
|---|---|---|---|
| intro.k2 | Bạn ngủ ở Ember, trạm nhỏ gắn trên tàu mẹ. | Bạn ngủ ở Ember, một trạm con trong lòng tàu mẹ. | Trạm không gắn ngoài thân tàu |
| intro.k3 | Rồi tàu mẹ vỡ. Ember văng ra, không ai hay. | Tàu mẹ phóng trạm đi rồi vỡ. Ember văng ra xa. | Có đợt phóng trước vụ nổ |

intro.k1, k4, k5 giữ. Cột đọc ở bảng giọng đã ghi theo câu đề xuất.

### Dây neo buộc vào đâu (PROPOSED)

Neo của Ember là móc hãm của trạm con: ra khỏi tàu mẹ, trạm tự bắn móc vào một mảnh lớn để dừng lại. Vụ nổ hất Ember đi, móc cắm được vào một mảng vỏ tàu rồi dây đứt. Vì vậy trạm cứ trôi, và việc đầu tiên vẫn là sửa Khoang neo. Không đổi luật nào.
