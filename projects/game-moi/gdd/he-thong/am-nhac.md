# GDD hệ thống: Nhạc nền

Project: game-moi | Vai giữ: GDM | Trạng thái: hiện hành từ 2026-12-26 | Nguồn: Lead chọn bản A của hai bài nghe thử (GD-138) và yêu cầu nhạc có chiều sâu hơn

## Tóm tắt

Nhạc trong game không phải là một bài phát đi phát lại. Cả game xoay quanh một chủ đề bốn nốt, nhạc dày lên hay lặng đi theo chỗ đứng, mức nguy hiểm, Oxy và tiến trình sửa trạm. Người chơi nghe nhạc là biết mình đang ở đâu, trạm đã sống lại tới mức nào, và nhà ở hướng nào.

## Hiện hành

| Mục | Trạng thái |
|---|---|
| Hai bài gốc: `BGM_Station_Day` bản A, `BGM_Wake_Near` bản A | LOCKED, Lead chọn 2026-12-26 |
| Chủ đề bốn nốt, lớp nhạc, khoảng lặng, câu nhấn | PROPOSED, chờ Lead nghe trong game |
| Mọi con số trong file này | PROPOSED |

## 1. Mục đích và cảm giác

- Trạm là chỗ ấm và có chút hóm. Ngoài không gian rộng, vắng và hơi bất an. Bước qua cửa khí phải nghe ra sự khác nhau đó.
- Phục vụ CP1 (tò mò, choáng ngợp) và cảm giác vớt vát, dựng lại từng mảnh.
- Nhạc không được che âm nền. Tiếng thép oằn mình, va xa là thứ Lead muốn giữ (2026-12-26), nên ngoài không gian nhạc phải chừa chỗ cho nó.
- Chuyến bay 4 đến 6 phút mà bài gốc dài 72 giây, nên nếu chỉ lặp thì mỗi chuyến nghe lại bốn, năm lần. Đây là lý do cần lớp và khoảng lặng.

## 2. Năm cách tạo chiều sâu

### 2.1 Một chủ đề cho cả game

Chủ đề là Rê, La, Mi, Đô (bài ngoài không gian bản A đã dùng). Mỗi nơi mặc cho nó một bộ áo khác:

| Nơi | Chủ đề xuất hiện thế nào |
|---|---|
| Menu chính | Phím điện chơi một mình, rất thưa |
| Trong trạm | Giấu trong câu mõ gỗ, ấm, đung đưa |
| Ngoài không gian | Chuông thủy tinh, cách nhau xa, nhiều vang |
| Station Cinder | Cùng nhạc cụ của trạm nhưng lệch tông nhẹ và thiếu nốt. Cinder là trạm cùng loại đã chết |
| Scrapmaw | Đảo ngược và ép vào quãng trầm |
| Bắt được sóng Lantern (cuối chương) | Lần đầu nghe trọn chủ đề, đủ nhạc cụ |

Mọi bài nằm trong họ Fa trưởng hoặc Rê thứ, nên chuyển bài không bị chỏi.

### 2.2 Lớp nhạc theo tình huống

Các lớp cùng độ dài chạy song song, chỉ mở hay đóng âm lượng. Dùng cho thứ thay đổi liên tục.

**Ngoài không gian**

| Lớp | Có khi | Vào, ra | Nghe thấy |
|---|---|---|---|
| Nền | Luôn có, trừ lúc lặng | 4 giây | Nền dây rộng |
| Chủ đề | Theo mục 2.3 | 2 giây | Chuông thủy tinh |
| Khu Giữa | Ở khu Giữa và Xa | 6 giây | Nhịp rải và nhịp trầm |
| Khu Xa | Ở khu Xa | 8 giây | Tim đập chậm, thủy tinh rít, nốt chỏi |
| **Nhà** | Cách cửa khí Ember dưới 60 u, càng gần càng rõ | Theo khoảng cách | Phím điện của trạm chơi chủ đề, như nghe vọng từ trong ra |
| Nguy hiểm | Có Driftlife đang đuổi hoặc ra đòn trong 12 u | Vào 1 giây, ra 6 giây | Trống trầm dồn, dây căng |
| Đêm | Pha Tối | Đổi lúc xuất phát | Chuông hạ một quãng tám, thưa bằng nửa. Chưa làm, chưa có file |

Lớp Nhà là phần quan trọng nhất: hết Oxy, lạc đường, mà nghe thấy phím điện ấm dần lên là biết sắp về tới. Không thay mũi tên hay bản đồ, chỉ thêm cảm giác.

**Trong trạm: nhạc lớn lên theo việc sửa**

Lúc tỉnh dậy trạm chỉ có vài nốt phím điện. Mỗi khoang sửa xong thêm một nhạc cụ của bản A, tới cuối chương mới đủ dàn.

| Đã sửa | Thêm |
|---|---|
| Chưa sửa gì | Phím điện, bỏ bớt nửa số nốt |
| Khoang neo | Trầm |
| Xưởng | Mõ gỗ chơi giai điệu |
| Khoang liên lạc | Sáo |
| Cảng | Chổi quét, có nhịp đung đưa |
| Động cơ | Đủ dàn, phím điện chơi đầy |

Đứng trong Xưởng thì mõ gỗ to hơn một chút, đứng trong Khoang liên lạc thì sáo to hơn một chút: nhạc cụ của Ingrid và của Linh.

### 2.3 Khoảng lặng

- Chủ đề chơi hết một vòng thì nghỉ 40 đến 90 giây, chỉ còn nền.
- Cứ hai vòng thì nền cũng lui hẳn 20 đến 40 giây, để tiếng thép và tiếng thở một mình.
- Nhạc trở lại khi có chuyện đáng kể: sang khu mới, thấy cửa Cinder, quay đầu về nhà. Không trở lại đều đặn như đồng hồ.
- Đang nguy hiểm thì không vào khoảng lặng.
- Trong trạm nghỉ ngắn hơn, 15 đến 30 giây giữa hai vòng.

### 2.4 Oxy thấp thì nhạc rút đi

| Oxy | Nhạc |
|---|---|
| Trên 50% | Bình thường |
| 25 đến 50% | Chủ đề ngừng |
| 10 đến 25% | Cả nhạc đục lại, như nghe qua nước |
| Dưới 10% | Nhạc gần như tắt, còn tiếng thở, tiếng bíp và lớp Nhà nếu đang ở gần |

Không dùng nhạc dồn dập để báo hết Oxy. Im đi đáng sợ hơn, và không che tiếng cảnh báo.

### 2.5 Câu nhấn

Câu ngắn 1 đến 3 giây chồng lên nhạc đang chơi, dùng năm nốt Rê, Fa, Sol, La, Đô để hợp với mọi hợp âm. Riêng câu bắt mẫu ba sao chơi chủ đề nên có thêm nốt Mi. Rơi vào phách gần nhất, trễ tối đa 0,4 giây. Mỗi loại ít nhất ba bản để không nhàm.

| Lúc | Câu nhấn |
|---|---|
| Bắt được mẫu ba sao | Bốn nốt chủ đề đi lên |
| Nhặt bản vẽ | Hai nốt mở, bỏ lửng |
| Sửa xong khoang | Nhạc cụ mới của khoang đó tự giới thiệu, rồi vào dàn |
| Về tới trạm an toàn | Không có câu nhấn, `SFX_Return_Station` là tiếng chính (2026-12-26) |
| Chuyến thất bại | Không có câu nhấn, `SFX_Expedition_Fail` là tiếng chính (2026-12-26) |
| Sang ngày mới | Ba nốt phím điện, sáng |

Bắt mẫu một, hai sao và nhặt đồ thường không có câu nhấn, để khỏi loạn.

## 3. Chuyển giữa các bài

| Từ, tới | Cách chuyển |
|---|---|
| Trạm ra ngoài | Cửa khí đóng thì nhạc trạm đục dần rồi tắt trong 1,5 giây. Ra ngoài lặng 5 đến 8 giây rồi nền mới vào |
| Ngoài về trạm | Lớp Nhà đang chơi nối thẳng thành nhạc trạm |
| Vào Cinder | Nền ngoài tắt trong 2 giây, 4 giây sau tiếng phím điện lệch tông vọng tới |
| Vào phòng Scrapmaw | Lặng hẳn. Nhạc boss vào khi Scrapmaw động đậy |
| Mở bán | Cùng chủ đề, nhanh hơn, vào từ đầu ô nhịp kế |
| Cảnh truyện | Nhạc nhỏ còn một nửa. Cảnh tỉnh dậy C1.1 không có nhạc |

## 4. Danh sách bài của MVP

| Bài | Nhịp | Lớp | Ghi chú |
|---|---|---|---|
| `BGM_Main_Menu` | Tự do | 1 | Chỉ phím điện |
| `BGM_Station_Day` | 84 | 5 nhạc cụ tách rời | Bản A |
| `BGM_Wake_Near` | Một phách một giây | Nền, chủ đề, Giữa, Xa, Nhà, Nguy hiểm, Đêm | Bản A |
| `BGM_Cinder` | 60 | Nền, phím lệch tông, tiếng máy | Bài mới, GDM thêm |
| `BGM_Boss_Scrapmaw` | 120 | Mỗi neo vỡ thêm một lớp, lõi lộ thì đổi đoạn | Hạ xong thì tắt, chỉ còn lõi ngân (`cot-truyen.md`) |
| `BGM_Port_Shift` | 108 | Dày theo số tàu đang đậu | Không có nhạc báo hết giờ |

## 5. Trường hợp biên

| Trường hợp | Xử lý |
|---|---|
| Đứng đúng ranh hai khu, qua lại liên tục | Lớp chỉ đổi khi đã ở khu mới quá 3 giây |
| Nguy hiểm bật tắt liên tục | Đã vào thì giữ ít nhất 8 giây |
| Hai câu nhấn cùng lúc | Chỉ phát câu quan trọng hơn: sửa khoang, bản vẽ, ba sao, còn lại |
| Có người nói | Nhạc và tiếng khác hạ 6 dB như hiện nay |
| Tạm dừng | Nhạc nhỏ còn một phần ba và đục lại, không ngắt |
| Âm lượng Nhạc bằng 0 | Không giải nén bài nào, đỡ bộ nhớ |
| Nạp lại bản lưu giữa chương | Dàn nhạc trạm đúng theo khoang đã sửa |

## 6. Ràng buộc kỹ thuật

- Một phút nhạc stereo 48 kHz khi mở ra tốn khoảng 23 MB bộ nhớ máy. Bài ngoài không gian bảy lớp 72 giây sẽ tốn khoảng 190 MB, quá nhiều.
- Vì nhạc của ta dựng từ mã, có sẵn danh sách nốt, nên hướng chính là **để game tự chơi từ nốt**: lưu mỗi nhạc cụ vài nốt mẫu ngắn, cộng một bản nhạc dạng dữ liệu. Nhẹ hơn, đổi lớp thoải mái, và mỗi lần chơi khác nhau một chút.
- Điều kiện: nghe phải giống bản A Lead đã chọn. Không giống thì quay về cách phát sẵn từng lớp, dùng mono và rút ngắn lớp phụ.
- Lịch nốt đặt trước ít nhất 0,5 giây theo đồng hồ âm thanh, để hình khựng thì nhạc không vấp.
- Trần: thêm không quá 40 MB bộ nhớ máy, 0,3 ms mỗi khung, 2 MB tải về.
- Bản nhạc dạng dữ liệu dùng chung cho Unity sau này. Chưa kịp thì xuất từng lớp ra file cho nhóm Unity.

## 7. Nghiệm thu

| Phép kiểm | Đạt khi |
|---|---|
| Bịt mắt, chỉ nghe | Phân biệt được đang ở trạm, ngoài không gian, Cinder |
| Chơi ba chuyến liền | Không thấy bài lặp lại y hệt. Hỏi Lead |
| Bay về Ember | Nhận ra lớp Nhà mà không cần ai nói |
| Trước và sau khi sửa Xưởng | Nghe ra trạm có thêm nhạc cụ |
| Tiếng cảnh báo Oxy, báo đòn | Luôn nghe rõ hơn nhạc |

## 8. Tham khảo

- Lớp chồng cho thứ thay đổi liên tục, đổi đoạn cho thứ đổi hẳn, câu nhấn cho sự kiện: Winifred Phillips, GDC 2021, gamedeveloper.com.
- Im lặng là một phần của nhạc, nhạc vào như tín hiệu cho người chơi: Andrew Prahlow nói về Outer Wilds, primagames.com.
- Không có hệ thống nhạc động thì phải tự quyết khi nào nhạc nghỉ: Ben Prunty nói về Subnautica: Below Zero, spinmagazine.com.

Chỉ lấy cách tổ chức, không lấy giai điệu hay âm thanh của game nào.

## Lịch sử thay đổi

| Ngày | Thay đổi | Nguồn |
|---|---|---|
| 2026-12-26 | Bản đầu | Lead: "Nhạc bản A oke nhé, nhưng mà nghiên cứu về hệ thống nhạc nền nha, tôi muốn game có chiều sâu hơn về nhạc nữa" |
