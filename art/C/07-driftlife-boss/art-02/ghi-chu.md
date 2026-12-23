# ART-02 Scrapmaw theo GDD 22/12 - phác mảng xám

Người làm: phiên `art-scrapmaw`, 2026-12-23. Trạng thái: phác, chờ Art Leader và `art-critic` chấm. Chưa lên màu, chờ ART-15.

**Kết luận:** đề xuất **cách A, hai cánh**. Ở đúng cỡ game, ảnh xám 1280x720, A tách "đóng" với "sắp khép" rõ gần gấp đôi B, và chỉ có 2 mảnh phải làm animation thay vì 5.

## 1. File

| File | Là gì |
|---|---|
| `lop-vo-nguc.png` | 4 trạng thái cùng góc nhìn, 2 cách mở vỏ |
| `neo.png` | Neo nguyên, rạn, đứt. Hàng dưới: một hình dùng cho vách trái, vách phải (lật), sàn (xoay -60 độ), đúng cỡ trong `hai-pha.png` |
| `hai-pha.png` | Pha 1 và pha 2, 1920x1080, Việt 108 px, có trụ lõi năng lượng của phòng |
| `kiem-co-game.png` | Ảnh kiểm thêm: 8 trạng thái vỏ ở đúng cỡ game khi chạy 1280x720, ảnh xám |
| `nguon/` | Nguồn vẽ bằng canvas: `ve.js` (bộ phận), `canh.js` (cảnh), mỗi ảnh một file HTML, `do.html` in số đo. Xuất bằng `tools/xuat-anh.ps1` |

## 2. Thiết kế

| Chỗ | Quyết định | Lý do |
|---|---|---|
| Lõi trong thân | Hạch đa diện, nhọn hai đầu, treo bằng gân trong hốc tối | Khác hẳn lõi phòng: trụ thẳng, xếp tầng, song dọc, đai ngang |
| Dáng khi lộ lõi | Dựng nửa thân trước, miệng ngửa lên, ngực quay về camera | Camera nhìn từ trên. Giữ dáng lao thì ngực nằm dưới bụng, không thấy lõi |
| Pha 1 | Ngực ép vào trụ, không thấy vỏ | Không có điểm yếu giả. Chỗ sáng nhất là 3 neo |
| Neo | Vành đèn sáng quanh gốc xúc tu. Rạn thì mất nửa số đèn và mẻ vành, đứt thì tắt hết | Đọc được bằng số đèn, không cần màu |
| Pha 2 | Không dây. Trên vách còn 3 ổ neo rỗng, trên thân còn 3 gốc xúc tu cụt | Thấy đây là cùng một con đã bứt khỏi tổ |
| Giữ từ `scrapmaw-v4-1.png` | Miệng tròn nhiều vòng răng, thân đốt cuộn quanh trụ, giáp phế liệu, gai lưng, xúc tu móc, 3 neo | |

Hai cách mở vỏ:

| | A - hai cánh | B - năm mảnh xòe |
|---|---|---|
| Hình | Hai cánh bật ngang, mép răng cưa | Năm mảnh bung như hoa |
| Sắp khép | Khe dọc hẹp | Khe hình sao, nhỏ hơn |
| Mảnh chuyển động | 2 | 5 |
| Nhìn từ sau lưng [GIẢ ĐỊNH, chưa vẽ] | Hai cánh ló ra hai bên thân | Phần lớn mảnh khuất sau thân |

## 3. Số đo

Độ sáng tương đối (0 đến 1) trên `hai-pha.png`. Tỉ lệ tính kiểu WCAG, lấy từ `nguon/do.html`, đo trước khi thêm 3 gốc xúc tu cụt. Các vùng đo không nằm trên chỗ thêm.

| So sánh | Tỉ lệ |
|---|---|
| Neo nguyên với sàn | 9,74 |
| Neo nguyên với neo đứt | 9,20 |
| Neo với miệng, pha 1 | 2,33 |
| Neo với trụ lõi phòng, pha 1 | 3,31 |
| Lõi trong thân với trụ lõi phòng, pha 2 | 3,71 |
| Lõi trong thân với miệng, pha 2 | 2,98 |

Tỉ lệ pixel đổi rõ (lệch trên 25/255) giữa hai trạng thái, vùng ngực, cỡ game ở 1280x720:

| Cặp | A | B |
|---|---|---|
| Đóng - bật ra | 47,3% | 32,3% |
| Đóng - sắp khép | 19,2% | 10,4% |
| Đóng - lõi vỡ | 43,0% | 34,5% |
| Bật ra - sắp khép | 43,9% | 30,3% |
| Bật ra - lõi vỡ | 27,0% | 26,9% |
| Sắp khép - lõi vỡ | 40,3% | 33,1% |

Cỡ theo hình học của bản vẽ, làm tròn:

| Vật | Cỡ ở 1080p |
|---|---|
| Scrapmaw pha 1 | Cao khoảng 333 px, 3,1 lần Việt |
| Scrapmaw pha 2 | Thân dài khoảng 490 px, 4,5 lần Việt. Tính cả xúc tu và gai khoảng 640 px |
| Lõi trong thân | Khoảng 48 x 79 px. Ở 720p khoảng 32 x 53 px |

## 4. Thử đọc ảnh

Đưa ảnh xám 1280x720 đã che chữ "PHA" cho 2 agent AI không biết gì về game, mỗi agent một lượt. **Đây là AI, không phải người chơi thật**, nên chỉ là tín hiệu sớm.

- Cả hai chỉ đúng 3 neo ở pha 1, đúng lõi trong ngực ở pha 2, nói trụ thuộc về phòng và không giống lõi, nói pha 2 không còn nối với phòng.
- Chỗ phân vân thứ hai của cả hai đều là cái miệng.
- Đã sửa theo góp ý: tách neo sàn khỏi thân ở pha 2, giữ nguyên vị trí tương đối của trụ và neo giữa hai pha, làm rõ gốc xúc tu ở pha 1, bỏ hai vòng cáp gây rối, thêm 3 gốc cụt ở pha 2. Riêng 3 gốc cụt và bóng đổ chỉnh sau lượt thử cuối, chưa thử lại.

## 5. Các vòng sửa

| Vòng | Sửa |
|---|---|
| 1 | Răng quá đều như cánh quạt, cánh vỏ chìm nền, vòng cuộn hở đầu, trụ lõi sai khối, pha 1 che gần hết trụ |
| 2 | Lõi bị xám ngang giáp ở ảnh xám nên nâng sáng, đuôi pha 1 cụt, tấm vách ở `neo.png` ngược chiều |
| 3 | Bố cục pha 2, cỡ pha 1 từ 3,5 về 3,1 lần Việt, gốc xúc tu |

## 6. Còn yếu

- Pha 2 nhìn chính diện nên cổ bị miệng và cánh vỏ che, chỗ nối đầu với thân chưa rõ.
- Vành neo và miệng đều là hình tròn có răng cưa sáng. Độ sáng tách được, hình thì còn gần nhau.
- Vòng răng ở cỡ game còn hơi rối. Lên màu nên bớt vòng trong.
- Mới có một góc nhìn. Chưa vẽ dáng lao và dáng lộ lõi khi quay lưng về camera.

## 7. Lệch tài liệu, cần người có quyền sửa

| # | Chỗ | Lệch |
|---|---|---|
| 1 | `luat-style-sinh-vat.md` bảng 4 | Lõi phòng vàng hổ phách, đốm và gân đỏ cam trên thân. Brief cấm vàng, đỏ làm màu nhận diện vì dành cho báo đòn. Bản phác để xám hết |
| 2 | `scrapmaw/ghi-chu.md`, tờ kết cũ | Hạch rơi ra vẽ là cầu vàng trong lồng. Nếu hạch chính là lõi thì vật rơi (SMP-191) nên theo hình đa diện mới |
| 3 | GDD mục 2.12, luật 69 | Chưa nói con vật quay hướng nào khi mở lõi. Hình này cần nó luôn dựng ngực về phía camera, hoặc phải có hình cho hướng quay lưng |

Màu nhấn lam `#9CBDFF` chỉ là màu tạm. Chưa đo khoảng cách với màu slot 2 `#1FB5D6` và chưa thử mù màu.
