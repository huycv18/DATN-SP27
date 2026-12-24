# Brief ART-84 - Sáu bối cảnh theo góc nhìn game

Người giao: phiên quản lý phòng Artist, 2026-12-25. Người làm: phiên `ca2-tram`.
Lời người dùng, kèm hai hình: "dựa theo cái này gen cho t thêm 3 bối cảnh không bao gồm UXUI với không gian ở trong trạm. có các khoang nhé. và 3 bối cảnh khi ra ngoài khai thác. hình thứ 2 là style art".

## Hai hình mẫu (`C/16-concept-art-v2/boi-canh-moi/ref/`)
| File | Lấy gì | Không lấy |
|---|---|---|
| `goc-nhin-game.webp` | Góc nhìn isometric 45 độ, tỉ lệ người với đồ vật, độ dày đồ đạc, sàn có vạch sơn và nắp sàn, vách thấp để thấy lòng phòng | Mọi giao diện: thanh Oxy, bản đồ, khung chữ, ô dụng cụ, số, phím. Bỏ cả vòng sáng, mũi tên chỉ đường, vệt sáng chéo, nhân vật |
| `style.webp` | Nét tím than mảnh, mảng màu nước phẳng hai ba bậc, đá và kim loại xanh tím nhạt, cam đất ấm, xanh lam sáng ở màn hình, lá hồng tím, nứt và sứt cạnh | Nền trắng, dáng bệ tròn cắt rời |

Hai hình mẫu khác nhau ở độ tối: **style theo hình hai**, nên sáng và thoáng hơn hình một, viền mảnh hơn, không phát sáng neon.

## Sáu cảnh
| Mã | Nơi | Trong khung có |
|---|---|---|
| **T1** | Buồng ngủ đông và khu hồi sức (KH01) | Hàng buồng ngủ đông, một buồng mở đèn kem, buồng tắt nắp kim loại, hai giường hồi sức, bình khí, ống. Qua vách cắt thấy một phần Kho với kệ và thùng |
| **T2** | Xưởng (KH05) | Cánh tay máy cam, bàn chế, bảng treo dụng cụ, máy tinh chế, thùng phế liệu. Qua cửa thấy một góc Khoang neo với trục neo lớn |
| **T3** | Cảng (KH07) | Quầy giao thương, máy Fabricator, băng chuyền thùng hàng, ba dock hình chữ U hướng ra khoảng không, một dock có kẹp đang mở. Qua cửa thấy màn hình của Khoang liên lạc |
| **N1** | Bãi Xẻ, Wrecker's Reach | Thân tàu gãy nằm nghiêng quanh một vỏ tàu lớn, sàn boong lộ ra, tấm vỏ bong, hòm kỹ thuật văng, chỗ cắt được có mép kim loại sáng |
| **N2** | Vực Trống, cụm Vương Miện Đá | Mũi tàu cắm giữa chùm đá lớn như vương miện, mạch quặng lộ trong khe đá, đá trôi nhiều cỡ, khoảng không rộng thấy lớp sâu phía dưới |
| **N3** | Móc Nam, cụm Kho Lạnh | Hai thân tàu lạnh song song, khe hẹp ở giữa, cáp đứt có tia điện nhỏ, băng bám mép, thùng lạnh vỡ. Tối và lạnh nhất trong ba cảnh |

- Trong trạm: mỗi cảnh một khoang chính chiếm hai phần ba khung, khoang bên cạnh nhìn thấy qua vách cắt hoặc cửa mở. Mặt bằng và đồ đạc theo `C/16-concept-art-v2/tram/05-cat-mai-da-sua.png` và `06-cang.png`.
- Ngoài trạm: không có mặt đất, mảng lớn trôi nổi, ba lớp gần, giữa, xa. Có chỗ trống ở giữa để bay qua. Vị trí tài nguyên đọc ra được bằng hình, không đánh dấu.
- Sáu cảnh cùng góc nhìn, cùng cỡ vật (người cao khoảng 108 px ở 1920 x 1080, nhưng KHÔNG vẽ người và quái).
- Không chữ, không số, không biển có chữ.

## Cách làm
Mỗi cảnh một lượt sinh ngang, đưa kèm hai hình mẫu, tối đa ba lượt bù cho cả sáu. T1 trước, soi đúng nét rồi dùng T1 làm mốc cho các cảnh sau. Cắt về 16:9, xuất 1920 x 1080. Tự soi một lần: còn giao diện, chữ, người thì làm lại.
**Xong cảnh nào nhắn quản lý cảnh đó**, thứ tự T1, T2, T3, N1, N2, N3.

Ra `C/16-concept-art-v2/boi-canh-moi/`: `t1-ngu-dong.png`, `t2-xuong.png`, `t3-cang.png`, `n1-bai-xe.png`, `n2-vuong-mien-da.png`, `n3-kho-lanh.png`, `gen/`, `ghi-chu.md`. Không commit, không chạy lệnh Photoshop, không sửa file cũ.
