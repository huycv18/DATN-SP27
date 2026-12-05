# Ngôn ngữ hình của hiệu ứng

Ngày 2026-11-27. Bản nghiên cứu của art, chưa phải luật. Mỗi mục tách hai phần: **GDD đã ghi** (có nguồn, không tự đổi) và **Gợi ý** (art đặt, chốt khi thử trên prototype). Số thứ tự sự kiện (#) theo `danh-sach-vfx.md`.

**Kết luận:** Người chơi phải đọc được hiệu ứng trước khi thấy nó đẹp. Màu nói nghĩa, hình nói loại việc, độ dài nói còn bao lâu, độ lớn nói việc đó quan trọng cỡ nào. Bốn trục này cố định toàn game, chỉ màu nền và màu phát quang đổi theo vùng.

## 1. Năm quy tắc gốc

| # | Quy tắc | Nguồn |
|---|---|---|
| Q1 | Màu lớp 1 (đỏ, vàng hổ phách, xanh dương, trắng ấm, 4 màu slot) chỉ dùng đúng nghĩa của nó. Hiệu ứng trang trí không được mang các màu này | `art/C/04-bang-mau/cau-truc-bang-mau.md` lớp 1 |
| Q2 | Mọi đòn và mọi hazard gây hại đều có báo trước bằng hình và tiếng, dài ít nhất bằng mức tối thiểu của GDD | combat-driftlife.md:119, map.md:106 |
| Q3 | Vùng báo trước và vùng trúng vẽ phẳng trên sàn, vẽ trước mọi sprite đứng, không bị vật cao che | combat-driftlife.md:219, ky-thuat.md:250 tới 253 |
| Q4 | Rung màn chỉ ở trúng đòn từ 15 Oxy và khi boss chuyển pha, tắt được trong cài đặt. Không hazard nào giật hình hay rung liên tục | combat-driftlife.md:648, map.md:648, ux-ui.md:540 |
| Q5 | Mỗi lớp phản hồi (hitstop, rung, chớp, hạt, âm) là một tham số bật tắt riêng để thử trên prototype, juice không được che thông tin | combat-driftlife.md:650, nguoi-choi.md:389 |

## 2. Màu mang nghĩa

### 2.1 Bảng màu của hiệu ứng

Hex lấy từ `cau-truc-bang-mau.md`. Cột Nguồn hex ghi rõ "Đã chốt" (có trong GDD) hay "Đề xuất" (artist đặt, GDD chỉ ghi tên màu).

| Màu | Hex | Nguồn hex | Nghĩa trong VFX | Dùng cho sự kiện | Cấm dùng cho |
|---|---|---|---|---|---|
| Đỏ | `#FF3B30` | Đề xuất | Nguy hiểm lớn sắp tới hoặc đang mất | Báo trước đòn lớn (#1, #2), vòng lõi BS-1 (#18), vệt đỏ thanh Oxy (#9), viền màn Oxy 10% (#86) | Tia lửa trang trí, đèn môi trường tiền cảnh |
| Vàng hổ phách | `#FFB020` | Đề xuất | Cảnh báo: đòn thường, hazard sắp kích | Báo trước đòn thường (#1, #3), mũi tên mép (#4, #43), hazard H01, H02 (#40, #41) | Vật nhặt được, tia lửa khoan |
| Xanh dương | `#3D7BFF` | Đề xuất | Cơ hội: con vật đang bất lực | Choáng (#12), thanh Choáng HUD-18 (#89) | Người chơi bị choáng do Cáp chập (G6), nền, đèn môi trường |
| Trắng ấm | `#FFF4D6` | Đề xuất | Lấy được, tương tác được | Viền vật trôi chờ nhặt (#15, #36), sao chất lượng (#14), cột sáng Recall Beacon (#48) | Mảnh vụn trang trí, bụi môi trường |
| Trắng thuần | (engine) | Gợi ý | Khoảnh khắc va chạm | Chớp trắng trúng đòn (#9), chớp hạ (#15), chớp Recall xong (#51) | Không giữ quá 2 khung trên sprite |
| 4 màu slot | `#F26B1D`, `#1FB5D6`, `#D8E21F`, `#D6309B` | Đã chốt, `ho-so-nhan-vat.md` luật 6 | Của người chơi nào | Gợi ý: nhấn nhẹ ở dây Lao từ, dây Chia Oxy, hạt bộ đẩy của đúng người đó | Mọi hiệu ứng môi trường, Driftlife, thương nhân |
| Phát quang vùng | `#80C5C8` ở Vành đai ngoài | Đề xuất, lấy mẫu ảnh Lead duyệt | Sinh vật sống, không khí | Driftlife phát quang (#7), mảnh sinh học khi hạ (#15) | Báo trước đòn. Lưu ý: lệch hue 8 độ với slot 2 Jonas, bảng màu đã ghi phải xử lý |
| Cam đèn trạm | Chưa có hex | Chọn ở style frame | Trạm sống lại | Khoang sửa xong (#70), động cơ (#72), đèn trạm (#67) | Ngoài không gian trừ ánh Ember xa |

Tím (`#C77DFF`) đang là bậc hiếm 4. Vòng Ngủ cũng tím (combat-driftlife.md:626, Sau MVP). Hai thứ ở hai chỗ khác nhau (trên con vật, trong kho) nên chấp nhận, như cặp choáng và bậc hiếm 3 bảng màu đã chấp nhận.

### 2.2 Đỏ hay vàng cho từng đòn MVP

GDD chưa định nghĩa "đòn lớn" (G3 ở `danh-sach-vfx.md`). Bảng dưới dùng đề xuất G3: đỏ cho đòn vùng và đòn từ 15 Oxy. Số lấy từ `combat-driftlife.md` bảng 3.4b (dòng 336 tới 350) và 3.7 (dòng 399), hazard từ `map.md` dòng 381, 382.

| Đòn | Hình dạng, tầm | Oxy | Báo trước (s) | Đánh (s) | Hình báo trước trên sàn | Màu theo đề xuất G3 |
|---|---|---|---|---|---|---|
| Sting Krill, Lao chích | Lao thẳng 4 u, 10 u/s | 4 | 0,7 | 0,4 | Vệt hướng dài 4 u | Vàng |
| Arc Eel, Lao cắn | Lao thẳng 5 u, 12 u/s | 8 | 0,7 | 0,4 | Vệt hướng dài 5 u | Vàng |
| Arc Eel, Phóng điện vòng | Tròn bán kính 2,5 u | 15 | 1,0 | 0,3 | Đĩa bán kính 2,5 u | Đỏ |
| Scrapmaw pha 1, quét xúc tu | Nón 120 độ, tầm 4 u | 8 | 0,8 | | Vệt nón 120 độ | Vàng |
| Scrapmaw pha 2, lao húc | Lao thẳng 5 u, 10 u/s | 10 | 1,0 | | Vệt hướng dài 5 u | Vàng |
| Lõi BS-1, phóng điện | Tròn bán kính 4 u | 8 | 1,3 | | Đĩa bán kính 4 u, GDD ghi vòng đỏ | Đỏ |
| H01 Mảnh trôi | Khối bán kính 1 u, trôi 2 u/s | 8 | 1,5 | | Vệt bụi phía trước | Vàng (G11) |
| H02 Cáp chập | Tia dài 4 tới 8 u, rộng 0,5 u | 12 | 1,0 | 1,5 | Tia lửa nhỏ giữa hai đầu cáp | Vàng (G11) |

Đòn lao và đòn nón: thân con vật không chỉ đúng hướng vì sprite chỉ có 3 hướng vẽ, nên vệt hướng trên sàn là tín hiệu chính (combat-driftlife.md:219). Đỏ hay vàng phải đọc được cả khi mù màu: gợi ý đòn đỏ thêm viền răng cưa hoặc vạch chéo ở mép đĩa, đòn vàng viền trơn.

## 3. Hình dạng theo loại

Mỗi hình chỉ mang một loại nghĩa. Người chơi học một lần, đọc được ở mọi sinh vật và hazard.

| Hình | Nghĩa | Ví dụ trong GDD | Gợi ý cách vẽ |
|---|---|---|---|
| Đĩa và vệt trên sàn | Chỗ này sắp bị đánh | #2, #3, #18, H04 vạch theo làn (#56) | Phẳng trên mặt phẳng chơi, mép đậm, lòng mờ 25 tới 35% |
| Vòng quanh thân | Trạng thái của con vật đó | Choáng (#12), Ngủ (#20) | Phẳng trên sàn quanh chân (combat-driftlife.md:636) |
| Vòng tiến độ | Còn bao lâu, đang làm gì | HUD-14 (#90), đồng hồ vòng choáng (#12), Ngạt (#29) | Vòng đầy dần theo chiều kim đồng hồ, bắt đầu ở 12 giờ |
| Vòng vỡ | Bị ngắt, hủy | Giữ beacon bị hủy (#50) | Vòng tách thành 6 tới 8 cung bay ra rồi tắt trong 0,2 s |
| Tia nhọn, gãy khúc | Điện, nguy hiểm | Arc Eel (#8), Cáp chập (#41), lõi BS-1 (#18) | Gãy góc nhọn, sáng lõi trắng viền màu |
| Tia lửa thẳng | Kim loại bị chạm, cắt, va | Lao từ trúng (#11), khoan (#35), Neo đứt (#17) | Vệt ngắn bay thẳng, không rơi |
| Mảnh cứng góc cạnh | Vật vô tri vỡ | Khai thác xong (#36), Rạn vụn (#46) | Góc cạnh, màu vật liệu, không phát sáng |
| Mảnh mềm, giọt | Sinh vật vỡ | Hạ Driftlife (#15) | Bo tròn, mang màu phát quang của loài, tắt dần |
| Hơi, khói | Khí thoát ra | Bộ đẩy (#24), Ống xì (#42), hơi lạnh buồng (#66), bơm khí (#78) | Nở đều rồi tan, không bốc lên |
| Hạt li ti | Môi trường, quán tính | Bụi băng khi hãm (#25), bụi dải (#45), vệt bụi H01 (#40) | Chấm 1 tới 3 px, không phát sáng |
| Dây | Nối, kéo | Lao từ (#11), Kéo vật (#28), Chia Oxy (#30), Bị kéo về (#32) | Dây cáp kim loại cho vật lý, dây sáng cho Oxy |
| Cột sáng đứng | Lối về, mốc tìm từ xa | Recall Beacon (#48) | Thẳng đứng trên màn, đỉnh mờ dần |
| Quầng mềm | Được bảo vệ, được thưởng | Được cứu (#31), vật manh mối (#39) | Tròn, không mép, nhịp chậm |

Không gian chân không (gợi ý từ vật lý, xem mục 8): không có không khí và trọng lực nên tia lửa bay thẳng tới khi tắt, khói không cuộn lên mà nở đều quanh điểm xả rồi loãng đi. Đây là điểm khác biệt nhìn thấy được so với game bối cảnh mặt đất, rẻ vì chỉ là tham số particle (gravity 0, drag thấp).

## 4. Độ dài và nhịp

### 4.1 Báo trước luôn dài hơn thời gian người chơi cần

| Ngưỡng GDD | Giá trị | Nguồn |
|---|---|---|
| Phản xạ dùng trong sim | 0,27 s | combat-driftlife.md:663 (S6) |
| Bay ra khỏi đòn hẹp | 0,67 s | combat-driftlife.md:119 |
| Bay ra khỏi vùng bán kính 2,5 u | 0,92 s | combat-driftlife.md:119 |
| Lướt ra | 0,46 s | combat-driftlife.md:119 |
| Báo trước tối thiểu, đòn hẹp dưới 15 Oxy | 0,7 s | combat-driftlife.md:119 |
| Báo trước tối thiểu, đòn hẹp từ 15 Oxy | 0,8 s | combat-driftlife.md:119 |
| Báo trước tối thiểu, đòn vùng bán kính 2 tới 3 u | 1,0 s | combat-driftlife.md:119 |
| Báo trước tối thiểu, đòn vùng bán kính trên 3 tới 4 u | 1,3 s | combat-driftlife.md:119 |
| Báo trước tối thiểu mọi hazard gây hại | 1 s | map.md:392 |
| Chỉ báo mép màn hiện từ đầu pha Báo trước, tính đủ mức tối thiểu từ lúc chỉ báo hiện | | combat-driftlife.md:119 |

Gợi ý cho VFX:

| Quy tắc | Vì sao |
|---|---|
| Hiệu ứng báo trước bật ở khung đầu tiên của pha Báo trước, đạt độ rõ tối đa trong 0,1 s, không mờ dần từ 0 | Mọi khung chậm hiện là trừ vào thời gian né |
| Báo trước kéo dài đúng hết pha, tắt ở khung đầu pha Đánh, thay ngay bằng hiệu ứng Đánh | Người chơi học nhịp: tín hiệu tắt là đòn tới |
| Đòn vùng có thêm một vòng co từ mép đĩa vào tâm, chạm tâm đúng lúc Đánh | Đọc được thời gian còn lại mà không cần số |
| Báo trước sáng dần đều, nhịp đập (nếu có) không quá 3 lần mỗi giây | Quy tắc chớp mục 7 |
| Pha Hồi: thân con vật tối hơn lúc thường | GDD dạy "đánh trong lúc hồi sau phóng điện" (combat-driftlife.md:374) |

### 4.2 Thời gian phản hồi

| Khoảnh khắc | Thời gian tới phản hồi đầu tiên | Nguồn |
|---|---|---|
| Trúng đòn | 1 khung | ux-ui.md:518 |
| Hitstop đòn nhẹ (Lao từ trúng) | 2 tới 3 khung (30 tới 50 ms), Lao từ dùng 3 | combat-driftlife.md:647, :624 |
| Hitstop đòn nặng, đứt Neo, cắt Dây nối | 4 tới 6 khung (60 tới 100 ms), Dây nối dùng 4 | combat-driftlife.md:647, :632 |
| Choáng | 0,1 s | ux-ui.md:517 |
| Kết nhanh | 0,15 s ước | ux-ui.md:516 |
| Bắt sống, lưới trúng | 0,3 s ước | ux-ui.md:515 |
| Nhặt | 0,1 s, không kéo quá 1 s | vat-pham.md:615, :614 |
| Khai thác xong | 0,2 s | vat-pham.md:615 |
| Lướt | 2 khung | nguoi-choi.md:399 |
| Đẩy, hãm | 1 khung | nguoi-choi.md:399 |
| Giao thùng tới khi số Tally hiện | Dưới 150 ms | tram-va-cang.md:528 |

Khung tính ở 60 khung mỗi giây (combat 7b quy đổi 3 khung bằng 50 ms). Hitstop chỉ là hình trên máy người bắn và người trúng, không dừng mô phỏng chung (combat-driftlife.md:575).

## 5. Độ lớn theo mức quan trọng

Gợi ý chia 4 bậc. Bậc trên được quyền lấn bậc dưới khi cùng lúc trên màn.

| Bậc | Loại | Sự kiện | Được dùng | Không được |
|---|---|---|---|---|
| A. Sống còn | Mất Oxy, sắp bị đánh | Báo trước đòn và hazard (#1 tới #4, #18, #40 tới #43), trúng đòn (#9), Oxy 10% (#86), Ngạt (#29), chuyển pha boss (#16) | Màu lớp 1 đậm nhất, bloom mạnh, viền màn, rung (đúng Q4) | Kéo dài sau khi nguy hiểm đã hết |
| B. Cơ hội, thưởng | Đáng làm ngay | Choáng (#12), bắt được (#14), hạ (#15), Recall xong (#51), được cứu (#31) | Kích thước vừa, một chớp ngắn, hạt sáng | Rung màn, viền màn |
| C. Phản hồi thao tác | Xác nhận tay mình làm | Bay, hãm, lướt (#24 tới #27), khoan (#35), nhặt (#34), dây (#28, #30) | Nhỏ, nằm sát nhân vật hoặc dụng cụ | Che vùng báo trước, che sprite con vật |
| D. Không khí | Sống, đẹp | Phát quang Driftlife (#7), bụi dải (#45), đèn mốc (#47), đèn buồng (#53) | Nhịp chậm, alpha thấp, hậu cảnh | Màu lớp 1, chớp, mọi thứ trông như vật nhặt được |

Trần gợi ý để dev cài: tổng hạt bậc C và D quanh một người chơi không quá 60 hạt, vùng bán kính 2 u quanh nhân vật thì hạt bậc D giảm còn 30% alpha. Số này đo lại ở prototype.

## 6. Không che nhân vật và tín hiệu gameplay

| Quy tắc | Nguồn |
|---|---|
| Thứ tự vẽ: sàn, bóng, vùng báo trước, hazard vẽ trước mọi sprite đứng | ky-thuat.md:250 (luật 37) |
| Vùng báo trước và hazard không bị vật cao che. Vật cao che người chơi thì cắt ellipse dither quanh người | ky-thuat.md:253 (luật 40) |
| Viền vùng trúng và vệt hướng luôn vẽ trên vật che | combat-driftlife.md:222 |
| Mỗi sprite đứng có bóng giả để thấy điểm chân | ky-thuat.md:249 (luật 36) |
| Juice không che thông tin, bật tắt được từng lớp | nguoi-choi.md:389 |

Gợi ý thêm:

| Quy tắc | Vì sao |
|---|---|
| Hiệu ứng vẽ đè lên sprite (hạt, tia) dùng blend Additive và không quá 40% diện tích sprite con vật | Silhouette phải đọc được ở 72 px mỗi u (khung game mục 13) |
| Bloom chỉ ăn vùng emissive và hiệu ứng, không ăn nền | Đúng đề xuất ánh sáng engine (`anh-sang-2d-kieu-3d.md` mục 2) |
| Viền màn (Oxy 10%, Ngạt, chuyển pha boss) chỉ ở 12% mép ngoài, không vào khu giữa | Khu giữa là nơi người chơi né đòn |
| Không hiệu ứng nào đặt hạt sáng lên vùng sàn đang báo trước | Hạt đè làm mép đĩa khó đọc |
| Hiệu ứng của đồng đội trên máy mình giảm còn khoảng 60% độ lớn, giữ nguyên màu | 4 người cùng màn dễ rối. Báo trước đòn và trúng đòn không giảm |

## 7. Không giật hình liên tục

| Quy tắc | Nguồn |
|---|---|
| Không để hazard giật hình hay rung màn hình liên tục | map.md:648 |
| Còi sự cố không lặp liên tục | tram-va-cang.md:519 |
| Nhấp nháy thanh kiên nhẫn tối đa 3 lần mỗi giây | ux-ui.md:532 |
| Chớp diện rộng không quá 3 lần trong một giây bất kỳ | WCAG 2.3.1 (mục 8) |
| Chuỗi chớp quá 5 giây, hoặc hơn 3 chớp mỗi giây phủ từ 25% màn, cần tránh hoặc có tùy chọn tắt | Game Accessibility Guidelines (mục 8) |

Gợi ý áp:

| Hiệu ứng | Nhịp gợi ý |
|---|---|
| Nhấp nháy miễn sát thương 0,8 s (#10) | Sprite nhỏ, dưới ngưỡng diện tích nên nhanh được: khoảng 8 lần mỗi giây, alpha giữa 100% và 40%, không tắt hẳn để vẫn thấy nhân vật |
| Thân sáng báo trước (#1) | Sáng dần đều, không nháy. Nếu cần nhịp thì tối đa 3 nhịp trong 1 s |
| Viền màn Oxy 10% (#86) | Đỏ tĩnh, đập nhẹ theo nhịp thở khoảng 1 lần mỗi giây, không chớp tắt |
| Đèn nháy mốc cố định (#47), Rạn vụn (#46) | Không quá 1 lần mỗi giây, mỗi xác một nhịp riêng |
| Chớp trắng Recall xong (#51), chuyển pha (#16) | Một lần duy nhất |

## 8. Tham chiếu

Chỉ lấy cấu trúc. Không chép asset, không viết "làm giống game X".

| Nguồn | Lấy cấu trúc gì | Dùng ở |
|---|---|---|
| Dave the Diver, khoảnh khắc lao trúng cá to rồi giữ dây (đã ghi trong GDD) | Dây căng, con vật giật về phía người | combat-driftlife.md:646, #11 |
| Masahiro Sakurai, video về hit stop trên kênh "Masahiro Sakurai on Creating Games" (2022), tin tóm tắt: [GoNintendo](https://www.gonintendo.com/contents/13581-sakurai-s-latest-game-dev-video-features-8-hit-stop-techniques) | Dừng hình ngắn ở khung va chạm để đòn có trọng lượng, dài ngắn theo độ nặng của đòn | Hitstop #11, #15, #17, #19 |
| Jan Willem Nijman (Vlambeer), talk "The Art of Screenshake", 2013, tóm tắt: [Game Developer](https://www.gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games) | Cộng dồn nhiều phản hồi nhỏ, mỗi cái bật tắt riêng. The Novent chỉ lấy cách chia lớp, không lấy mức rung dày của game bắn súng (GDD cấm cảm giác bắn súng không gian, combat-driftlife.md:649) | Q5 |
| [WCAG 2.3.1 Three Flashes or Below Threshold](https://www.w3.org/WAI/WCAG21/Understanding/three-flashes-or-below-threshold) | Không chớp quá 3 lần mỗi giây, trừ khi đủ nhỏ hoặc đủ tối | Mục 7 |
| [Game Accessibility Guidelines: avoid flickering images and repetitive patterns](https://gameaccessibilityguidelines.com/avoid-flickering-images-and-repetitive-patterns/) | Ngưỡng 25% màn, chuỗi quá 5 giây, tùy chọn tắt | Mục 7 |
| Sinh vật phát quang thật: tảo giáp (dinoflagellate) lóe sáng khi bị chạm, tăng sáng trong khoảng 10 ms rồi tắt dần trong vài trăm ms. [Frontiers in Marine Science 2023](https://www.frontiersin.org/articles/10.3389/fmars.2023.1299602/full), [nghiên cứu vi lưu UC](https://escholarship.org/uc/item/49m3z9fd) | Driftlife trúng đòn hoặc bị chạm thì lóe sáng nhanh rồi tắt chậm, lúc thường phát quang dịu | #7, #11, #15 |
| Lửa trong vi trọng lực của NASA: không có đối lưu nên ngọn lửa tròn, không bốc lên. [NASA SVS](https://svs.gsfc.nasa.gov/31394) | Khói, hơi trong game nở đều quanh điểm xả, không cuộn lên | #24, #42, #66, #78 |
| Death's Door, Hades 2 (đã phân tích trong `art/de-xuat-toi-uu-art.md`) | Độ đẹp đến từ ánh sáng, VFX và chuyển động do engine làm, asset vẽ ít chi tiết | Toàn bộ `bo-texture-dung-chung.md` |

Tia lửa bay thẳng trong chân không là suy luận từ cùng hiện tượng (không trọng lực, không lực cản), chưa có nguồn đo riêng.
