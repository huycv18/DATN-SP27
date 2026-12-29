# Kịch bản camera: khi nào lại gần, lùi ra, và quay kiểu phim (PROPOSED)

Lead 2026-12-29: "Hệ thống camera cần có kịch bản như khi nào thì zoom in khi nào zoom out". Art Lead soạn, chờ GDM và Lead duyệt. Mọi số là PROTOTYPE, chưa thử trong game.

Số là cỡ khung (`Camera.Size`), càng nhỏ càng gần. Chuỗi "5,7 / 3,6" là máy tính / điện thoại.

## Nguyên tắc

1. **Lùi ra khi cần nhìn nhiều thứ:** nguy hiểm, nơi mới, đông tàu.
2. **Lại gần khi chỉ còn một việc quan trọng:** nói chuyện, làm việc tay, khoảnh khắc thắng.
3. **Còn con vật đang tấn công trong 8 u thì không lại gần**, trừ lúc đang kéo Tether như hiện nay.
4. **Không bao giờ đổi khung vì hướng ngắm hay hướng bay.** Bản 140 làm vậy và Lead bị chóng mặt.

## Đang có trong game

| Lúc | Cỡ khung |
|---|---|
| Bay, Cinder | 5,7 / 3,6 |
| Cầm Stasis Gun hoặc Plasma Rifle | 5,7 / 4,2 |
| Trong trạm | 5,7 / 4,2 |
| Giờ bán | 6,5 / 5,4 |
| Trận Scrapmaw phase 1 | 6 / 4,6 |
| Trận Scrapmaw phase 2 | 6 / 5,4 |
| Kéo Tether | lại gần dần, tối đa 14% |

Ngoài các lúc này camera đứng yên một cỡ, nên cảnh yên, cảnh nguy hiểm và cảnh thắng trông như nhau.

## Đề xuất thêm

Cột "từ" là khung ngay trước đó. Giây tính theo trần tốc độ ở mục Luật chung. Mọi dòng đã kiểm bằng phép tính.

| Ưu tiên | Lúc | Đổi | Máy tính: từ, tới | Giây vào / ra | Điện thoại: từ, tới | Giây vào / ra |
|---|---|---|---|---|---|---|
| 1 | Hạ Scrapmaw | Lại gần, giữ 1,5 giây từ lúc tới nơi | 6 tới 4,8 | 1,2 / 1,2 | 5,4 tới 4,6 | 1,2 / 1,5 |
| 1 | Scrapmaw rời tổ sang phase 2 | Lùi ra | 6 tới 6,4 | 2,0 / theo trận | 4,6 tới 5,4 | 2,0 / theo trận |
| 2 | Nói chuyện với Ingrid, Linh, khách đặc biệt | Lại gần, hai người vào giữa | 5,7 tới 4,8 | 0,9 / 0,9 | 4,2 tới 3,6 | 0,9 / 0,9 |
| 2 | Lần đầu thấy một khu, Station Cinder, xác tàu lớn | Lùi ra, giữ 2 giây, mỗi nơi một lần | 5,7 tới 7,0 | 1,4 / 1,4 | 3,6 tới 4,8 | 1,8 / 1,8 |
| 3 | Driftlife nguy hiểm báo động trong 8 u | Lùi ra, giữ tới 2 giây sau khi yên | 5,7 tới 6,3 | 0,8 / 1,2 | 3,6 tới 4,2 | 0,9 / 1,2 |
| 4 | Khoan, cắt, mở hòm giữ quá 0,6 giây | Lại gần nhẹ | 5,7 tới 5,2 | 0,6 / 0,6 | 3,6 tới 3,3 | 0,6 / 0,6 |
| 5 | Về gần trạm, trong 8 u | Lùi ra để thấy cả trạm | 5,7 tới 6,3 | 1,0 / 1,0 | 3,6 tới 4,2 | 1,0 / 1,0 |

Khung trước đó khác cột "từ" (ví dụ đang cầm súng) thì tính lại giây theo trần, không giữ nguyên số giây.

### Hạ Scrapmaw: số đo của gd-combat

- Sau khi nó chết, trong phòng không còn gì gây sát thương. 10 trận mã thật, 12 giây sau khi hạ, không lượt trúng nào.
- Điện thoại dừng ở 4,6, đừng vào gần hơn 4,4: ở 4,4 thân gần trọn trong khung 99%, ở 3,8 chỉ còn 83%.
- Giữ phần camera lệch về thân tới hết cảnh. Mã hiện bỏ lệch ngay khi nó chết, làm thân gần trọn còn 78 tới 82%.
- Thay đoạn tự thu khung lúc hết trận đang có, đừng chồng lên. Khung đi một chiều: 5,4, tới 4,6, giữ, rồi 3,6.
- Lần sau không chạy P3 thì dòng này không khóa điều khiển. Oxy vẫn hao, người mới thắng chỉ còn chừng 24 tới 35.

### Đã bỏ: lại gần khi lộ lõi

gd-combat đo 43 lần lộ lõi rồi bác, bản đầu của tôi sai ở chỗ này. Lúc lộ không có đòn nào, nhưng vỏ hay khép sớm: chỉ dùng Tether thì 25 tới 30% số lần dưới 1,5 giây, Plasma Rifle cấp 2 là 82%. Khung sẽ vào rồi ra liên tục, lại còn gần đúng lúc đòn khép bắt đầu báo.

Bắt được con vật, vớt được người: dùng tiếp nhịp bung của Tether đang có.

**Cố ý không đổi khung:** boss lộ lõi, hết Oxy hay ngạt (người chơi cần thấy đường về), Dash, đổi hướng, mở bảng, giao từng món ở cảng.

## Luật chung

- Mỗi lúc chỉ một tình huống được giữ khung. Số ưu tiên nhỏ thắng. Cùng số thì cái tới sau thắng.
- Vào một khung thì giữ ít nhất 1,5 giây, để không phập phồng khi con vật ra vào ranh 8 u. Riêng bị trúng đòn lúc đang lại gần thì bung ra ngay.
- Đổi cỡ theo đường cong êm hai đầu. **Trần tính ở chỗ nhanh nhất, không phải trung bình:** 1,5 cỡ mỗi giây trên máy tính, 1 trên điện thoại. Đường cong êm nhanh gấp 1,5 trung bình, nên thời gian ít nhất là 1,5 nhân số cỡ phải đổi, chia cho trần.
- Riêng nhịp bung khi trúng đòn được tới 3 trên máy tính, 2 trên điện thoại, vì đổi rất ít.
- Trần áp cho cả chỗ đang có. Hai chỗ điện thoại đang vượt, Dev 1 đo và sửa luôn: vào và ra trận Scrapmaw (`dauTruong` theo nhịp 0,5 giây), đổi sang súng xa (3,6 tới 4,2 trong 0,8 giây, cần 0,9).
- Người chơi luôn ở giữa như hiện nay. Chỉ nói chuyện và cảnh boss mới được dời tâm. Trên điện thoại giữ giới hạn trôi 90 px mỗi giây.
- Bật Giảm chuyển động: bỏ hết bảng đề xuất, giữ bảng đang có.
- Tốc độ, tầm bắn, tầm nhìn của Driftlife không đổi theo khung.

## Camera di chuyển kiểu phim

Lead 2026-12-29: "Cam di chuyển kiểu phim nữa". Phần trên là đổi khung lúc đang chơi. Phần này là những cảnh ngắn máy tự quay, người chơi buông tay xem.

Góc camera của game đã khóa (45, 45, 0), nên không xoay và không ngẩng cúi. Cảm giác phim lấy từ năm cách:

| Cách | Trông thế nào |
|---|---|
| Lia | Trượt từ chỗ này sang chỗ kia. Các lớp nền trôi lệch nhau nên có chiều sâu |
| Bám theo | Đi cùng một vật đang chuyển động |
| Đẩy vào, kéo ra | Đổi cỡ khung thật chậm, thường làm cùng lúc với lia |
| Giữ yên | Dừng hẳn 0,5 tới 1 giây ở điểm quan trọng |
| Chậm thời gian | Còn 40% tốc độ trong 0,6 giây, chỉ dùng khi hạ boss |

### Các cảnh

| Mã | Cảnh | Máy quay làm gì | Dài (giây) | Lặp |
|---|---|---|---|---|
| P1 | Vào trận Scrapmaw | Từ người chơi, lia dọc một xúc tu lên tới miệng. Giữ yên lúc nó xòe răng gầm. Kéo ra khung trận | 4 | Lần đầu. Đánh lại thì bản 1 giây, chỉ kéo ra |
| P2 | Scrapmaw rời tổ | Bám theo thân nó bứt khỏi trụ, dừng khi nó đáp xuống | 2,5 | Mỗi trận |
| P3 | Hạ Scrapmaw | Chậm thời gian, đẩy vào thân đang đổ, tới cỡ của dòng Hạ Scrapmaw ở bảng trên. Giữ yên. Lia sang lõi rơi ra rồi về người chơi | 4 | Mỗi lần hạ |
| P4 | Lần đầu thấy một nơi | Lia tới mốc lớn của nơi đó và kéo ra. Giữ yên. Lia về | 3,5 tới 5 | Mỗi nơi một lần |
| P5 | Ingrid hoặc Linh tỉnh dậy | Đẩy chậm vào buồng ngủ. Nắp mở, người ngồi dậy. Giữ yên rồi vào lời thoại | 4 | Một lần mỗi người |
| P6 | Sửa xong một khoang | Kéo ra, đèn bật lần lượt, lia qua máy vừa sửa | 3 | Một lần mỗi khoang |
| P7 | Lần đầu bước ra ngoài không gian | Từ cửa khí kéo ra tới khi thấy trạm và bãi vỡ, rồi trả tay lái | 3 | Một lần |
| P8 | Fizzo tới | Bám theo con tàu cháy lết vào bến, khói kéo sau | 4 | Lần đầu |
| P9 | Hết chương, trạm rời neo | Neo nhổ, kéo ra thật chậm tới khi trạm nhỏ dần giữa bãi vỡ | 8 | Một lần |

Cảnh sửa neo xong đang có là màn vẽ riêng, giữ nguyên.

### Luật của cảnh phim

- **Bấm hay chạm bất kỳ là bỏ qua,** chỉ tính cú bấm mới bắt đầu sau khi cảnh chạy, phím hay ngón tay đang giữ sẵn thì không tính. Bỏ qua thì về khung thường trong 0,3 giây.
- P3 không nhận bỏ qua trong 1 giây đầu, vì người chơi còn đang bấm bắn lúc boss gục.
- P4 hoãn khi còn con vật đuổi trong 8 u hoặc Oxy đang ở mức cảnh báo. Hết nguy hiểm mà còn đứng gần nơi đó thì mới chạy.
- Trong cảnh, mô phỏng dừng: không mất Oxy, không bị đánh. P2 và P3 thì chỉ Scrapmaw được chạy.
- Ẩn HUD. Máy tính thêm hai dải đen trên dưới, mỗi dải 9% chiều cao. Điện thoại màn đã dẹt nên không thêm dải đen.
- Mỗi cảnh chỉ một hướng lia đi và một hướng lia về. Không rung, trừ một nhịp lúc gầm.
- Tốc độ lia nhanh nhất là 0,35 bề ngang màn mỗi giây. Đổi khung trong cảnh vẫn theo trần ở mục Luật chung.
- Không ghép hai cảnh sát nhau: cách nhau ít nhất 60 giây, trừ chuỗi P2 tới P3 trong trận.
- Bật Giảm chuyển động: không lia, cắt thẳng tới điểm giữ yên, mờ dần rồi về.
- Co-op: cả hai người cùng xem hay chỉ người kích hoạt, chờ gd-tech.

P1, P3, P4 và P5 thay cho dòng cùng tên trong bảng đổi khung ở lần đầu. Những lần sau dùng bảng đó.

## Đã soát hình cho P3 và P4

Tính từ bảng hình và tranh nền, chưa xem trong game.

| Điều cần biết | Kết quả |
|---|---|
| P3 đẩy tới 4,8 trên máy tính có vỡ nét không | Không. Xác Scrapmaw, tấm khớp phase 2 và mảnh neo có 108 px mỗi u, màn cần 113, tức phóng 1,04 lần |
| P3 tới 4,6 trên điện thoại | Không. Xa hơn khung bay thường 3,6 nên nét hơn lúc đang chơi |
| Cinder có hở nền khi lùi ra không | Không. 300 chỗ đứng, mỗi chỗ thử khung 7,0 máy tính và 5,4 điện thoại, đều kín hình |
| Bến Ember khi lùi ra 7,0 | Có thể lộ mép cắt bên trái khi người đứng ở z trên 43 (ở khung 5,7 là trên 46). P4 đừng chạy khi còn cách cửa khí dưới 15 u |

Ba chỗ hình có thể hỏng khi lia, Dev 1 để ý lúc dựng:

1. **Hình nạp trễ.** Hình được xin theo chỗ camera đang đứng. Lia tới mốc xa thì phải xin hình ở điểm đến trước ít nhất 1 giây, nạp chưa đủ thì hoãn cảnh.
2. **Vách và nóc trong Cinder** ẩn theo chỗ người đứng, không theo camera. Lia sang phòng khác thì vách phòng đó hiện lại và che cảnh. Ẩn theo điểm camera nhìn trong lúc chạy cảnh.
3. **Scrapmaw phase 1 bản 2D** chỉ có 70 px mỗi u, đẩy tới 4,8 sẽ mờ rõ (phóng 1,6 lần). P1 chờ bản 3D là đúng.

## Làm trước

Theo đề GD-184: bản 149 làm nói chuyện, hạ Scrapmaw, P3 và P4. P1, P2 đi cùng boss 3D. P5 đi cùng NPC 3D. P6 tới P9 chờ Lead xem đợt đầu. Hai dòng Driftlife báo động và khoan cắt xảy ra liên tục nên dễ gây chóng mặt, làm đợt hai sau khi Lead chơi đợt đầu. Dòng về gần trạm để cuối.

## Đạt khi

- Xem clip không tiếng, người lạ nói được lúc nào nguy hiểm, lúc nào yên, lúc nào thắng.
- Phép đo lắc GD-160 vẫn dưới 45 px ở 962 x 325.
- Chơi 10 phút trên điện thoại, Lead không chóng mặt.
- Cảnh phim nào cũng bỏ qua được bằng một lần chạm, và xem lần đầu không ai hỏi "mình đang ở đâu" khi trả tay lái.
- Không lần nào bị trúng đòn từ con vật nằm ngoài khung vì camera đang lại gần.
