# Cổng về trạm và chuyển cảnh ra vào (GD-208, PROPOSED)

Art Lead soạn 2026-12-30. Lượt 2: Lead bỏ cổng đứng, "Làm cổng ở tròn đặt dưới đất ấy". Ảnh phác: `art/C/45-cong-tram/to-tron.png`, đoạn cửa mở: `tron-thu.webp`. Dấu chỉ hướng Lead đã duyệt. Cửa tròn và đèn dẫn Lead duyệt 2026-12-31. Mọi số là PROTOTYPE, chưa thử trong game.

## Cửa tròn

- **Chỗ đặt:** nằm phẳng trên sàn bến, thay vòng đáp xanh, tâm khoảng (1,62; 34,56), vành ngoài bán kính 2,2 u, lòng giếng 1,75 u. Không thêm vật cản. Trụ đèn ở mép dưới đè lên cửa nên bỏ, trụ trong giữ nguyên.
- **Xa hơn 7 u:** mười cánh khép kín như màn trập. Vành đèn vàng sáng chạy vòng, một vòng 1,7 giây. Cột sáng mờ dựng từ mặt cửa, cao 6 tới 7 u.
- **Trong 7 u:** cánh xoay và xòe ra trong 0,6 giây, lòng giếng sáng vàng, hơi xì ở mép. Ra khỏi 9 u thì khép lại.
- **Về trạm:** bay vào trong 1,2 u quanh tâm và ở đó quá 0,4 giây thì chìm xuống. Bay ngang qua không bị hút. Vừa ra khỏi trạm thì cửa chưa nhận lại cho tới khi người đi xa quá 3 u. Ngưỡng nhận là đi chậm hơn 3 u/s (DoorEnterMaxSpeed, PROTOTYPE, GDM duyệt 2026-12-31). Nút "Về trạm" không bị ngưỡng này chặn.
- **Lớp vẽ, từ dưới lên:** lòng giếng, thành giếng, người đang chìm (cắt theo mép gần của miệng giếng), cánh cửa, vành kim loại, vành đèn, cột sáng cộng sáng, người đứng hoặc bay ngang. Người chỉ xuống lớp dưới khi đang chìm hoặc đang trồi.

## Đèn dẫn, thay phao trắng ENV-16

- **Trên sàn bến:** nắp kim loại thấp chìm trong sàn, kính vàng cùng họ vành đèn cửa, có bóng tiếp đất.
- **Ngoài sàn, giữa không gian:** hai sợi cáp căng dọc hai mép hành lang, đèn kẹp trên cáp. Sợi cáp là ranh vùng bấm Về trạm.
- Cách nhau 3 u thay vì 6 u, để ở 750 x 260 lúc nào cũng thấy ít nhất hai đèn. Mỗi đèn một hình sáng, một hình tắt, thêm quầng.
- Sóng sáng chạy về phía cửa, 9 u mỗi giây, các đợt cách nhau 6 u. Giảm chuyển động thì sáng đều.
- Phao ở ngách cũng dùng đèn kẹp cáp.

## Thấy đường về từ xa

1. **Dấu chỉ hướng** cạnh người, hiện từ lúc Oxy còn một nửa hoặc túi đầy: cam, vàng ở 25%, đỏ ở 10%. Lead duyệt và cho nới luật không chỉ đường về. Hình bên trong đổi sang cửa tròn. Còn 6 u thì tan.
2. **Hai hàng đèn** như trên.
3. **Cửa:** vành đèn, cột sáng và quầng vàng trên sàn.
4. **Máy quay giữ nguyên cỡ khung**, vì cửa nằm phẳng. Ở điện thoại, đang về và còn trong 8 u thì khung dời về phía cửa trong 0,6 giây cho miệng giếng lọt giữa hàng ô trên và hàng ô dụng cụ, người vẫn trong vùng trống. Cùng lúc đó ô nhiệm vụ gập còn icon, nút "Về trạm" còn icon nhà, thẻ tên khu chờ tới khi ra khỏi. Ra khỏi 9 u thì trả lại. Máy tính không cần (GDM 2026-12-31).

## Chuyển cảnh ra ngoài, 2,6 giây

| Giây | Trên màn | Máy quay | Tiếng |
|---|---|---|---|
| 0,0 tới 0,5 | Trong Cửa khí. Cửa trong khép sau lưng người, đèn trần từ trắng sang cam | Đứng yên | Cửa trượt, khóa chốt |
| 0,5 tới 1,1 | Hơi trắng xì từ sàn, người nhấc chân bay lên khỏi khung | Ngước theo người | Xì hơi, tiếng nhỏ dần |
| 1,1 tới 1,4 | Ánh vàng phủ kín màn, che chỗ đổi cảnh | Đứng yên | Gần như im |
| 1,4 tới 2,6 | Trên bến. Cửa đã mở, người trồi lên từ lòng giếng, jetpack bật, cánh khép lại dưới chân | Khung bay thường | Jetpack, nhạc ngoài trời vào |

Điều khiển trả lại ở giây 2,1, lúc chân đã cao hơn mặt cửa. Oxy bắt đầu tính từ lúc đó.

## Chuyển cảnh về trạm, 2,4 giây

| Giây | Trên màn | Máy quay | Tiếng |
|---|---|---|---|
| 0,0 tới 0,9 | Người chìm dần giữa cửa, cánh khép lại trên đầu | Khung bay thường | Jetpack tắt, cánh cửa xoay |
| 0,9 tới 1,2 | Ánh vàng phủ kín màn, che chỗ đổi cảnh | Đứng yên | Khóa chốt |
| 1,2 tới 1,9 | Trong Cửa khí. Người hạ từ trên xuống, chân chạm sàn, hơi trắng phun | Đứng yên | Xì hơi, tiếng trạm trở lại |
| 1,9 tới 2,4 | Đèn từ cam sang trắng. Bình cạn, nút bơm hiện ngay | Khung trong trạm | Một tiếng "tách" |

## Chỗ bơm Oxy (GD-211)

Ảnh phác: `art/C/45-cong-tram/to-bom.png`, thử chuyển động: `bom-thu.webp`.

**Hình tạm để ráp (2026-12-30, Lead chưa duyệt phác):** `art/C/45-cong-tram/xuat/bom-tram.webp` cột rỗng, cần đang gạt lên, và `bom-kinh.webp` vệt sáng cùng vạch chia, phủ trước nước. Số đặt ở `bom.json`. Người đứng ở (3,6; 3,2) theo Dev 2, vì (3,0; 2,9) là vách. Bản cuối đưa ống lên mặt trên hoặc cạnh trái, vì vách thấp phía trước che mất cuộn ống.

- **Chỗ đặt:** góc phải dưới của Cửa khí, thay hai bình khí, hộp máy và cuộn dây đang có, nối vào ống trên vách. Trạm bơm to hơn đồ cũ, gd-world và Dev kiểm lại lối đi và vật cản.
- **Cột kính cao gần bằng người**, năm vạch chia. Mức trong cột là Oxy trong bình của người chơi, dâng từ cạn tới đầy trong 2 giây. Màu xanh Oxy, giống thanh Oxy lúc bay.
- **Giữ nút:** ống nối từ trạm vào bộ đồ, rung nhẹ, cần bơm gạt xuống, bọt khí nổi lên. Thả tay thì mức đứng yên, bấm lại đi tiếp từ đó.
- **Đầy:** đèn nhỏ đổi sang xanh, một tiếng "tách", ống tự rút về móc trong 0,3 giây.
- **Điện thoại:** ở khung trong trạm hiện nay cột kính chỉ cao khoảng 40 px màn. Đang bơm thì máy quay lại gần khoảng 1,6 lần, ô nhiệm vụ gập lại, và nút "Giữ để bơm" có thanh dâng cùng cột kính.
- **Lớp cần khi vẽ kỹ:** trạm bơm với cột rỗng, nước trong cột vẽ bằng code, mặt kính phía trước, cần bơm hai tư thế, ống trên móc và ống đang nối.

## Hình đã giao (2026-12-31)

Nằm ở `art/C/45-cong-tram/xuat/`, xem nhanh ở `to-ky.png`. Số đặt trong ba tệp json, `anchor` hiểu như `anh/canh/*.json`. Chưa ráp vào game.

| Tệp số | Hình | Cách dùng |
|---|---|---|
| `tron.json` | `va`, `gieng`, `canh`, `vanh` | Vẽ trên sàn bến theo đúng thứ tự này, neo ở (1,62; 34,56). `canh` là dải 12 khung từ khép tới mở hết, thay cho vẽ cánh bằng code. Khung 11 trống, bỏ qua cũng được |
| | `den-1` tới `den-7`, `quang` | Cộng sáng. Bảy quãng đèn nối vòng, bật lệch nhau để sáng chạy vòng, bật hết là sáng đều |
| | `bo` | Chín lớp của BEN-EMBER phải tắt: vòng đáp, đèn vòng đáp, trụ cửa khí nam |
| | `thay` | Tám lớp sáng của BEN-EMBER phải đổi sang hình mới cùng cỡ, cùng neo. Không đổi thì vạch sáng của sàn và ánh đèn cẩu đè lên cửa |
| `den.json` | `chim-sang`, `chim-tat` | Đèn chìm trên sàn, neo ở giữa. Bóng tiếp đất và quầng vẽ bằng code |
| | `kep-sang`, `kep-tat` | Đèn kẹp cáp, đã xoay theo cáp chạy dọc trục z. Vẽ cáp trước, đèn đè lên |
| `khi.json` | `sau`, `truoc` | Nắp trần trong Cửa khí, chỉ hiện lúc ra vào. Người bay lọt giữa hai lớp. Cánh dùng lại `tron-canh`, thu còn một nửa, vẽ giữa hai lớp, tâm ở `tran` |
| | `den`, `cam` | Cộng sáng. `cam` phủ dưới người, đèn trắng của phòng hạ còn khoảng 65% |
| | `hoi-1` tới `hoi-3` | Hơi trắng xì từ sàn, neo ở chân tia. Sáu tia quanh vạch tròn, bán kính 0,57 u, mỗi 0,1 giây đổi hình, nở từ 0,4 tới 1 lần cỡ rồi tan |

## Luật chung

- Chạm hay bấm bất kỳ là bỏ qua, nhảy tới lúc trả điều khiển. Từ lần thứ tư trong một ván thì rút còn khoảng 1 giây: chỉ giữ khung sáng và cánh cửa.
- Bật giảm chuyển động: máy quay đứng yên, ánh sáng phủ rồi tan trong 0,6 giây, không rung.
- Đang ngất thì không chạy cảnh về, giữ cảnh thua hiện nay.

## Dùng lại và phải vẽ thêm

| | Có sẵn | Vẽ thêm |
|---|---|---|
| Trên bến | `anh/canh/BEN-EMBER` | Mảnh sàn đã bỏ vòng xanh và trụ đèn, lòng giếng, vành kim loại, vành đèn. Cánh cửa vẽ bằng code |
| Đèn dẫn | Không | Đèn chìm và đèn kẹp cáp, mỗi loại sáng và tắt. Cáp vẽ bằng code |
| Cửa khí bên trong | `anh/canh/KH02-da-sua` | Nắp tròn trên trần, lớp đèn cam, trạm bơm |
| Người | Mẫu 3D, dáng bay và dáng đứng | Không |
| Hơi trắng, ánh phủ | Hiệu ứng khói đang có | Không |
