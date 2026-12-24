# Đợt 27: đi lại trong Station Ember

GDM viết 2026-12-24. Lead chơi Demo và hỏi: "Sao ko cho bay trong trạm mà đi chọn chức năng nhanh như vậy".

Lead đúng. GDD vốn ghi người chơi đi lại trong trạm và làm việc tại đúng phòng (D-ST-08, D-C1-18, `nguoi-choi.md` 2.8, `tram-va-cang.md` T2, T6). Màn bấm chọn khoang là cách làm tắt của greybox web, GDM duyệt lúc đó để kịp thử phần chơi ngoài không gian. Đợt này trả lại đúng luật. Mọi số là PROPOSED.

## Người chơi thấy gì

- Về trạm là đứng trong trạm, đi bằng W A S D như ở cảng. Cả trạm nằm gọn một màn, camera đứng yên.
- Tới gần đồ dùng của phòng nào thì hiện phím E và tên việc. Bấm E mở đúng màn đang có (Kho, Xưởng, Shop, sửa khoang, Cửa khí, ngủ).
- Bấm chuột vào một phòng thì người tự đi tới đó. Người vội vẫn nhanh, mà vẫn là đi.
- Từ xa chỉ được **xem**: Sổ tay, Kho, công thức, bản đồ (D-ST-08). Muốn làm thì phải tới phòng.
- Cứu Ingrid, Linh xong thì họ đứng ở Xưởng và khoang liên lạc, tới gần nói chuyện được.

**Đi bộ, không bay.** Trong trạm có trọng lực, giống cảng. Ngoài trời thì trôi, về nhà thì chân chạm sàn, hai cảm giác khác nhau làm rõ trạm là chỗ an toàn. Lead muốn bay trong trạm thì chỉ đổi cách di chuyển, phần còn lại dùng nguyên.

## Bối cảnh

Dùng luôn tranh `anh/ui/tranh/tram-hong.webp` và `tram-da-sua.webp` (1920 x 1080). Tranh đã đúng góc nhìn, có cửa nối phòng.

| Việc | Số khởi điểm | Vì sao |
|---|---|---|
| Cỡ người trong trạm | Việt 83 px, camera 6,5 như màn cảng và ngoài map | Art Lead đo: cửa, tủ và phòng đúng cỡ ở mức này. Buồng ngủ đông vẽ to gấp rưỡi, không lấy làm mốc |
| Tốc độ đi | 5,5 u/s, như cảng | Đi hết trạm khoảng 2 đến 3 giây |
| Từng khoang | Lấy phần hỏng hoặc đã sửa của tranh theo trạng thái khoang | Đang có vùng ở `khoang.json` |
| Cảng | Đi qua hành lang thì chuyển sang màn cảng xoay chéo đang có. Ngoài giờ bán thì cảng vẫn vào được, máy tắt | Tranh trạm vẽ cảng nhìn thẳng, khác góc với màn cảng |
| Cửa khí | Đứng ở cửa, bấm E mở màn chuẩn bị. Sẵn sàng thì ra ngoài | Như hiện nay |

## Chia việc

**Art Lead, làm ngay:**
1. Mặt nạ sàn đi được cho cả trạm: PNG 1920 x 1080, trắng là đi được. Trừ vách, đồ đạc, buồng ngủ, chừa nửa thân người ở mép. Mọi phòng phải thông với trung tâm. Cửa trong tranh rộng 0,9 đến 1,0 u, nên trong trạm bán kính thân người là 0,3 u thay 0,4 u.
2. Lớp che phía trước: phần vách thấp và đồ đạc nằm gần camera hơn người, tách nền trong suốt, một bản hỏng và một bản đã sửa.
3. Ingrid và Linh đứng, hai dáng mỗi người (thở, nói), cao 0,95 và 1,05 u theo 83 px mỗi u. Nguồn: `nguoi/chinh/turnaround-*-v6.png`.
4. Bước sau, khi bản đi được đã chạy: thu các buồng ngủ đông trong tranh còn khoảng 2/3 để dài 1,4 u. Món khác lệch quá 15% thì liệt kê.
5. Để sau: vẽ lại phần cảng trong tranh theo góc chéo.

**Tech Lead, sau bản giật lùi:** dựng cảnh trạm đi được, thay màn bấm chọn. Dùng lại di chuyển, va chạm, lời nhắc E của cảng. Chuột bấm phòng thì tìm đường tự đi. Chỉ dẫn chuyến đầu bước 2 và 3 (`demo-d4.md`) đã viết sẵn cho cách đi này. Màn bấm chọn giữ lại cho test và khi hình hỏng.

**gd-ux, khi có bản chơi được:** soát lời nhắc, điểm sáng, chữ trên tên phòng.

## Phải đạt

1. Từ lúc về trạm, tới được bất kỳ phòng nào trong 3 giây, không kẹt vào đồ đạc.
2. Người đứng sau vách thấp hoặc máy thì bị che đúng, đứng trước thì không.
3. Việt cao 83 px. Sau khi thu buồng ngủ đông: buồng dài 1,4 u, tức gấp 1,4 lần chiều cao Việt tính theo u.
4. Bot đi trọn chương bằng cách đi trong trạm, không dùng màn bấm chọn.
5. Người chơi ở phòng Kho thì không sửa được khoang khác từ xa.
