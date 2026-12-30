# Cổng về trạm và chuyển cảnh ra vào (GD-208, PROPOSED)

Art Lead soạn 2026-12-30, chờ Lead duyệt phác. Ảnh phác: `art/C/45-cong-tram/to-cong.png`. Mọi số là PROTOTYPE, chưa thử trong game.

## Cổng

- **Chỗ đặt:** đứng ngang vạch sáng trên sàn bến, tâm khoảng (0, 36,9), mặt quay về phía hành lang phao để đón người bay về. Vạch sàn dẫn thẳng vào giữa cửa. Rộng khoảng 4,5 u, cao khoảng 4,5 u. Trụ đèn trong đứng ngay sau cổng thì bỏ, trụ ngoài đang chắn giữa lối vào thì dời sang bên. Hai chân cổng là vật cản mới, gd-world và Dev kiểm lại chỗ xuất phát.
- **Đóng:** hai cánh khép, vành đèn cam sáng đều. Dùng khi người ở xa hơn 7 u.
- **Mở:** người vào trong 7 u thì hai cánh trượt vào khung trong 0,5 giây, ánh vàng đổ ra sàn. Ra khỏi 9 u thì khép lại.
- **Về trạm:** bay vào giữa cổng là về, không phải bấm. Đang đứng yên trong cổng quá 0,4 giây mới tính, để bay ngang qua không bị hút vào. Vừa ra khỏi trạm thì cổng chưa nhận lại cho tới khi người đi xa quá 3 u.
- **Người và cổng:** nửa khung trước vẽ đè lên người, nửa khung sau nằm dưới, nên cần tách hai lớp khi vẽ kỹ.

## Thấy đường về từ xa

Chụp thử bản hiện tại ở 750 x 260: đứng cách cổng 3 m mà chỗ cổng đã nằm sát mép trên và sau ô nhiệm vụ. Một mình cổng to không đủ, phải có bốn thứ:

1. **Dấu ở mép màn:** miếng vải navy viền cam có hình cổng, mũi chỉ hướng gắn liền vào miếng. Hiện từ lúc Oxy còn một nửa, hoặc túi đầy. Đổi sang vàng ở 25%, đỏ ở 10%. Lại gần còn 6 u thì tan vào cổng thật.
2. **Hàng phao đang có** dọc hành lang nháy nối nhau, chạy về phía cổng, cùng lúc với dấu mép màn. Không cần hình mới.
3. **Máy quay:** đang về và còn trong 8 u thì khung lùi từ 3,6 tới 5,2 trên điện thoại, tâm khung lệch về phía cổng, tối đa 4 u, và ô nhiệm vụ gập còn icon. Máy tính giữ 5,7, chỉ lệch tâm. Khớp dòng "Về gần trạm" trong `kich-ban-camera.md` nhưng lùi xa hơn.
4. **Cổng:** quầng sáng và vệt vàng đổ dài trên sàn, thấy trước khi thấy khung.

`metrics/duong.mjs` đang khóa luật không hiện quãng đường về và không chỉ đường. Dấu ở mép màn chỉ hướng, không ghi số mét hay Oxy cần để về. GDM xác nhận luật này nới tới đâu trước khi Dev làm.

## Chuyển cảnh ra ngoài, 2,6 giây

| Giây | Trên màn | Máy quay | Tiếng |
|---|---|---|---|
| 0,0 tới 0,5 | Trong Cửa khí. Cửa trong khép sau lưng người, đèn trần chuyển từ trắng sang cam | Đứng yên, lại gần nhẹ | Cửa trượt, khóa chốt |
| 0,5 tới 1,1 | Hơi trắng xì từ hai bên sàn, người nhấc chân khỏi sàn, tóc và dây trôi lên | Đứng yên | Xì hơi, rồi tiếng nhỏ dần |
| 1,1 tới 1,5 | Hai cánh cửa ngoài mở, ánh tím ngoài trời tràn vào. Khung sáng này che chỗ đổi cảnh | Đẩy tới cửa | Gần như im |
| 1,5 tới 2,6 | Ngoài bến. Cổng đang mở, người bay ra khỏi ánh vàng, jetpack bật. Cổng khép sau lưng | Lùi ra từ 4,2 tới cỡ khung bay thường | Jetpack, nhạc ngoài trời vào |

Điều khiển trả lại ở giây 2,0, lúc người đã ra khỏi cổng. Oxy bắt đầu tính từ lúc trả điều khiển.

## Chuyển cảnh về trạm, 2,4 giây

| Giây | Trên màn | Máy quay | Tiếng |
|---|---|---|---|
| 0,0 tới 0,7 | Người tự bay vào giữa cổng, ánh vàng phủ dần cả màn. Khung sáng này che chỗ đổi cảnh | Lại gần từ khung bay tới 4,2 | Jetpack tắt |
| 0,7 tới 1,3 | Trong Cửa khí. Cửa ngoài khép, hơi trắng phun từ trần xuống, chân chạm sàn | Đứng yên | Khóa chốt, xì hơi |
| 1,3 tới 1,9 | Đèn từ cam sang trắng, người chùng gối rồi đứng thẳng | Đứng yên | Tiếng trạm trở lại |
| 1,9 tới 2,4 | Cửa trong mở, trả điều khiển | Về khung trong trạm | Cửa trượt |

GD-211 đã được Lead cho làm: về tới nơi thì bình cạn, nút bơm hiện ngay ở giây 1,9.

## Chỗ bơm Oxy (GD-211)

Ảnh phác: `art/C/45-cong-tram/to-bom.png`, thử chuyển động: `bom-thu.webp`.

- **Chỗ đặt:** góc phải dưới của Cửa khí, thay hai bình khí, hộp máy và cuộn dây đang có, nối vào ống trên vách. Trạm bơm to hơn đồ cũ, gd-world và Dev kiểm lại lối đi và vật cản.
- **Cột kính cao gần bằng người**, năm vạch chia. Mức trong cột là Oxy trong bình của người chơi, dâng từ cạn tới đầy trong 2 giây. Màu xanh Oxy, giống thanh Oxy lúc bay.
- **Giữ nút:** ống nối từ trạm vào bộ đồ, rung nhẹ, cần bơm gạt xuống, bọt khí nổi lên. Thả tay thì mức đứng yên, bấm lại đi tiếp từ đó.
- **Đầy:** đèn nhỏ đổi sang xanh, một tiếng "tách", ống tự rút về móc trong 0,3 giây.
- **Điện thoại:** ở khung trong trạm hiện nay cột kính chỉ cao khoảng 40 px màn. Đang bơm thì máy quay lại gần khoảng 1,6 lần, ô nhiệm vụ gập lại, và nút "Giữ để bơm" có thanh dâng cùng cột kính.
- **Lớp cần khi vẽ kỹ:** trạm bơm với cột rỗng, nước trong cột vẽ bằng code, mặt kính phía trước, cần bơm hai tư thế, ống trên móc và ống đang nối.

## Luật chung

- Chạm hay bấm bất kỳ là bỏ qua, nhảy tới lúc trả điều khiển. Từ lần thứ tư trong một ván thì rút còn khoảng 1 giây: chỉ giữ khung sáng và cánh cửa.
- Bật giảm chuyển động: máy quay đứng yên, ánh sáng phủ rồi tan trong 0,6 giây, không rung.
- Đang ngất thì không chạy cảnh về, giữ cảnh thua hiện nay.

## Dùng lại và phải vẽ thêm

| | Có sẵn | Vẽ thêm |
|---|---|---|
| Cửa khí bên trong | `anh/canh/KH02-da-sua` | Hai cánh cửa trong, hai cánh cửa ngoài, lớp đèn cam |
| Ngoài bến | `anh/canh/BEN-EMBER`, hai trụ đèn | Khung cổng trước và sau, hai cánh, lòng cổng sáng, vệt sáng sàn |
| Người | Mẫu 3D, dáng bay và dáng đứng | Không |
| Hơi trắng, ánh phủ | Hiệu ứng khói đang có | Không |
| Dấu mép màn | Miếng vải của bộ giao diện | Hình cổng nhỏ, ba màu |
