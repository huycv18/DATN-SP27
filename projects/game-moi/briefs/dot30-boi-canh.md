# Đợt 30: bối cảnh cho map và các phòng (GD-113, ưu tiên cao nhất)

GDM viết 2026-12-25. Lead: "Map chưa có bối cảnh và chưa có các chi tiết bối cảnh. Các phòng cũng trống và chả có bối cảnh gì hết. Ví dụ lấy bối cảnh về một khu rừng thì nó sẽ có cây cối, cỏ, nền đấy, đá, suối, .... nhưng hiện tại của mình chưa có gì cho những cái đó cả. Đây là phần Ưu tiên làm cao nhất".

## Mục tiêu

Dừng ở bất kỳ đâu, tắt HUD, nhìn một khung hình là biết đang ở chỗ nào và ở đó từng có chuyện gì. Không còn chỗ nào chỉ có nền xanh trống hoặc sàn trơn.

## Vì sao đang trống (GDM bay thử 2026-12-25)

| Chỗ | Đang thấy | Nguyên nhân |
|---|---|---|
| Ngoài cửa khí Ember | Một tấm sàn phẳng to, không thấy trạm đâu | Vỏ trạm nằm ngoài khung, sàn không có đồ |
| Khu Gần | Nền xanh, vài mảnh SLV-101 | Luật cũ chỉ cho lớp L2 phủ 4%, L3 6%, tương phản tối đa 22% |
| Lớp sâu L2, L3 | Có vẽ nhưng gần trùng màu nền, nhìn không ra | Như trên |
| Station Cinder | Sàn trơn. C1 chỉ có dãy tủ và Beacon, C2 dài 32 u gần như không có gì | GDD chỉ ghi vật có chức năng, không ghi đồ bối cảnh |
| Station Ember | Trung tâm là sàn lát trống. Phòng có một, hai món | Như trên |

Thiếu cả một loại nội dung: **đồ bối cảnh**, thứ không có chức năng nhưng làm ra nơi chốn. Trước giờ danh sách hình chỉ gồm vật cản, vật nhặt và vật có chức năng.

## Bộ bối cảnh, đối chiếu với ví dụ khu rừng

| Khu rừng | Bãi vỡ của Cradle, ngoài không gian | Trong trạm |
|---|---|---|
| Nền đất | Mặt vỏ tàu khổng lồ trôi ngay bên dưới, thấy ô cửa sổ, khe ghép, số hiệu, vết cháy. Khu Xa là nền đá và băng | Sàn có tấm vá, lưới thoát, vết kéo lê, vạch dẫn, chỗ mòn trước cửa |
| Cây cối | Cột ăng ten, sườn tàu cong, giàn pin gãy, cần cẩu, ống to dựng nghiêng | Cột, ống dọc vách, giá kệ, tủ máy, dây cáp treo |
| Cỏ, bụi cây | Vụn vỏ, bu lông, băng vụn, cáp đứt lơ lửng, mảng rêu chân không bám trên vỏ tàu | Hộp, bình, dụng cụ, giấy tờ, dây điện, băng dán, chậu cây |
| Đá | Cụm thiên thạch, băng, khối vỏ ép | Đống đổ, tấm trần rơi, thùng chồng |
| Suối | Dòng bụi băng sáng mờ rò ra từ xác tàu, chảy thành dải uốn qua vùng | Vũng nước làm mát đóng băng, hơi rò từ ống |
| Dấu vết người | Khoang dân cư xẻ đôi còn giường và bàn, container ghi tên, ghế trôi, biển chỉ đường | Áo treo, cốc, ảnh, giường gấp, bảng phân ca, vali của người ngủ đông |
| Ánh sáng | Ô cửa sổ còn sáng, đèn cứu hộ chớp chậm, quặng phát sáng | Đèn bàn, màn hình chờ, đèn khẩn, vệt sáng qua cửa sổ |

Rêu chân không là ý mới của GDM (PROPOSED): thứ bám trên vỏ tàu, là lý do Driftlife kéo tới kiếm ăn. Hợp với câu "mảnh vỡ là chỗ bám và chỗ kiếm ăn mới" ở `cot-truyen.md` 2.4. Chỉ là hình, không nhặt được. gd-story soát lại.

## Mỗi nơi một câu chuyện

Tên và chú thích lấy ở `map.md` 3.11. gd-world viết đủ tám vùng, bốn hẻm, mười ngách. Bốn nơi GDM định sẵn để làm chuẩn:

| Nơi | Nhìn vào phải thấy |
|---|---|
| Mooring Basin | Nhà. Cả trạm Ember sáng đèn hiện ngay cạnh cửa khí. Sàn bến có thùng, cuộn dây, xe đẩy, vạch neo, đèn. Bên dưới là mạn Cradle với hàng cửa sổ tối |
| Wrecker's Reach | Khu ở của Cradle bị xẻ đôi: thấy tầng, giường, bàn ăn trong lát cắt |
| The Great Hollow | Vẫn trống ở giữa, đúng ý đồ. Bên dưới là vết rách lớn và dòng bụi băng, rìa có đá |
| South Hook | Tối, lạnh, cáp như rễ cây, băng đóng thành cột |

| Phòng Cinder | Chuyện đã xảy ra |
|---|---|
| C1 Cửa khí hỏng | Mọi người chạy ra vội: mũ, găng, túi rơi, một bộ đồ ngoài còn treo |
| C2 Hành lang trục | Rào chắn dựng tạm bằng giường và thùng dạt hai bên, trần sập một đoạn, đèn khẩn |
| C3, C5 Ngủ đông | Hàng buồng, vali có tên, băng đóng quanh buồng tắt |
| C6 Khoang máy | Ống, máy và vết cào dọc vách. Giữa phòng để trống cho trận boss |
| C7 Khoang lái | Màn hình vỡ, bản đồ sao, cốc còn trên bàn |

Phòng trong Station Ember: trạng thái hỏng và đã sửa phải khác nhau bằng đồ. Sửa xong thì phòng có người ở hơn, ấm hơn, có đồ của người chơi đang có mặt, sau đó của Ingrid và Linh. Đồ riêng là món rời, bật theo số người chơi. Trung tâm là phòng khách chung: bàn, ghế, chậu cây, dây treo, thùng.

## Nhìn vào phòng là biết phòng để làm gì

Lead 2026-12-25: "Bố cảnh là khi đi vào căn phòng là biết được chức năng căn phòng đó là gì". Đây là tiêu chí số một của mọi phòng, đứng trên phần kể chuyện.

Mỗi phòng có **một vật chính** to nhất, đặt ở chỗ thấy ngay từ cửa, sáng nhất phòng. Quanh nó là **đồ nghề đi kèm** của đúng việc đó. Đồ không liên quan tới việc của phòng thì bỏ.

| Phòng Ember | Vật chính | Đồ đi kèm |
|---|---|---|
| Trung tâm | Bàn chung lớn, bản đồ bãi vỡ trải trên mặt | Ghế, đèn treo, bảng phân ca, vạch sàn màu dẫn tới từng phòng |
| KH01 Ngủ đông và hồi sức | Hàng buồng ngủ đông mở nắp | Giường, giá truyền, màn hình nhịp tim, chăn, tủ thuốc |
| KH02 Cửa khí | Cửa khí tròn có đèn báo | Giá treo hai bộ đồ ngoài, mũ, bình Oxy đang nạp, sọc cảnh báo trên sàn |
| KH03 Kho | Giá kệ cao đầy thùng | Xe đẩy, nhãn dán, cân, thùng chồng ở góc |
| KH04 Khoang neo | Tời lớn quấn cáp | Móc neo, cần gạt, dầu mỡ, ô kính nhìn ra dây neo |
| KH05 Xưởng | Bàn chế tạo có cánh tay máy | Tường treo dụng cụ, ê tô, máy hàn, mạt sắt, bản vẽ |
| KH06 Khoang liên lạc | Bàn điều khiển nhiều màn hình, sóng tín hiệu | Tai nghe, ghế xoay, cáp ăng ten, kệ hàng của Shop |
| KH07 Cảng | Quầy bán và Fabricator, ba cửa dock | Băng thùng, đèn hiệu dock, bảng giá, khay hàng |
| KH13 Động cơ chính | Động cơ đẩy lớn | Ống to, van, đồng hồ áp, vết cháy |

Phòng Cinder đã hỏng nhưng vẫn phải đọc ra việc cũ: C1 là cửa khí (cửa tròn, giá đồ ngoài), C3 và C5 là phòng ngủ đông (hàng buồng), C6 là khoang máy (lõi, ống, tua bin), C7 là khoang lái (bàn lái, ghế, cửa kính rộng). C2 là hành lang: biển chỉ hướng tới các phòng.

Lúc còn hỏng, vật chính vẫn đứng đó nhưng tối và gãy. Sửa xong thì nó sáng lên.

Vùng ngoài không gian cũng theo cách này: nhìn là biết chỗ này để làm gì, bãi quặng, bãi hòm, chỗ săn hay lối về.

## Càng xa trạm càng tối, càng dày bụi, cảnh càng khác

Lead 2026-12-25: "Bổ sung các chi tiết cho bối cảnh không gian vũ trụ, tôi đề xuất là nó có thêm bụi không gian hay gì đó. Và các Vùng map cũng cần có sự thay đổi khác nhau để biết được là tôi đang đi xa hơn. Trong Dave the Diver Khi lặn xuống sâu thì nước nó càn xanh đậm và càng tối, bối cảnh bên dưới lại khác với bối cảnh tươi sáng bên trên cùng".

Người chơi phải biết mình đang ở xa hay gần nhà mà không cần mở bản đồ. Khoảng cách tới cửa khí Ember đóng vai độ sâu của nước. Hình minh họa của GDM, chỉ để lấy ý về màu và bụi: `art/C/17-demo-web/minh-hoa-ba-khu.png`.

| | Gần nhà | Khu Giữa | Khu Xa |
|---|---|---|---|
| Màu nền, từ trên xuống dưới màn | `#3A4A9C` tới `#27336F` | `#232A63` tới `#171B47` | `#0B1030` tới `#05071B` |
| Tinh vân | Tím sáng, mảng lớn | Tím sẫm, mỏng | Xanh lục lam rất tối |
| Sao | Nhiều, sáng | Khoảng một phần ba | Gần như không còn |
| Bụi | Hạt lấp lánh, thưa | Xám lam, dày hơn, kéo vệt ngắn | Dày thành màn, trôi thành lớp trước và sau người |
| Nguồn sáng | Đèn trạm ấm, hai hàng phao | Đèn cứu hộ hổ phách, ô cửa xác tàu | Đèn mũ của mình, quặng và sinh vật phát sáng |
| Cảnh | Nhà, bến, mảnh vỏ còn sạch | Xác tàu lớn, khu ở bị xẻ, cáp | Đá khổng lồ, băng, hang, rêu chân không |
| Mép màn | Sáng đều | Hơi tối | Tối rõ, như ở trong hang |

1. **Đổi liên tục theo khoảng cách**, không đổi đột ngột ở ranh khu. Bay về thì sáng dần lên lại, để lúc về có cảm giác về nhà.
2. **Tám vùng còn có sắc riêng** trên nền đó, để hai vùng cùng khoảng cách vẫn khác nhau. gd-world đề xuất mỗi vùng một câu và một màu phụ.
3. **Bụi không gian là lớp hình riêng, ba tầng:** sau vật, ngang người, trước người. Trôi chậm, dạt ra khi người bay qua, tạo cảm giác tốc độ. Vẽ thành ô ảnh lặp được trong PhotoCraft, không rải hàng nghìn hạt bằng code.
4. **Không đổi độ khó.** Tối chỉ ở nền và cảnh. Người, vật nhặt, sinh vật, hazard, báo đòn, giao diện giữ độ sáng như cũ ở mọi khu. Tầm nhìn không ngắn lại.
5. **Bụi không được giống vệt bụi báo trước Mảnh trôi (H01)** và dòng bụi ở viền map. Bụi nền là hạt và màn mỏng, không gom thành vệt đậm có đầu có đuôi.
6. **Ban đêm** chồng lên bảng này nhưng có sàn: khu Xa ban đêm không tối hơn ban ngày quá 15%, vì đã gần đen.
7. Mọi màu, mật độ và mốc khoảng cách để trong một bảng `config/chuong-1/SpaceMood.csv`, GD chỉnh không cần code. Số trên đây là PROPOSED.
8. Các dải sau chương 1 đi tiếp chuỗi này bằng một họ màu mới hẳn (Sau MVP).

## Lớp công nghệ, bắt buộc ở mọi nơi có người từng ở

Lead 2026-12-25: "Bối cảnh không gian đang thiếu đi nhiều yếu tố công nghệ vũ trụ quá nó toàn là các căn phòng trống mà thiếu đi máy móc, màn hình, đèn leb,...".

Bộ món ở `boi-canh-tung-noi.md` nghiêng về đồ sinh hoạt và đống đổ. Khung bến Ember bản đầu có bàn gỗ, xe gỗ, thùng phuy, đèn bàn, nên giống công trường. Đây là trạm của tàu di cư liên hành tinh: **nhìn đâu cũng phải thấy máy đang chạy hoặc máy đã chết.**

**Mức tối thiểu, đếm được:**

| Trong mỗi phòng | Số |
|---|---|
| Màn hình | 3 trở lên, một cái lớn thấy ngay từ cửa |
| Cụm máy đứng hoặc gắn vách | 2 trở lên |
| Dải đèn LED | Chạy dọc chân vách hoặc mép trần, ít nhất nửa chu vi phòng |
| Đèn báo nhỏ | 12 trở lên, gom trên mặt máy |
| Cáp, ống nối các máy với nhau | Có, thấy được đường đi |
| Vách trơn | Không đoạn nào dài quá 2 u, thay mức 4 u cũ |

**Món thêm vào bảng dùng chung:**

| Mã | Tên | Nhìn thấy gì |
|---|---|---|
| DEC-100 | Dải LED | Thanh sáng mảnh ghép nối được, bản sáng, bản nhấp nháy, bản đứt đoạn |
| DEC-101 | Bảng điều khiển vách | Nút, cần gạt, đồng hồ số, hai màn nhỏ |
| DEC-102 | Cụm ba màn hình | Khung tay đỡ, ba màn lệch cỡ: biểu đồ, sơ đồ trạm, dòng chữ chạy |
| DEC-103 | Bảng holo | Hình chiếu nổi trên đế, thấy xuyên |
| DEC-104 | Tủ máy chủ | Nhiều ngăn, đèn nhỏ nháy lệch nhịp, quạt quay |
| DEC-105 | Máy tuần hoàn khí | Lồng quạt, bình lọc, ống to nối lên trần |
| DEC-106 | Hộp điện hở | Cầu dao, bó cáp màu, tia lửa nhỏ ở bản hỏng |
| DEC-107 | Tay máy trên ray trần | Ray chạy ngang phòng, tay gập, đầu kẹp |
| DEC-108 | Drone bảo trì | Đậu trên đế sạc, một mắt sáng. Bản rơi, bản đang bay |
| DEC-109 | Cửa trượt tự động | Bảng khóa LED bên cạnh, đèn xanh hoặc đỏ sẫm theo mở hay khóa |
| DEC-110 | Bình áp suất | Vỏ composite, màn số, van. Thay thùng phuy |
| DEC-111 | Cảm biến, camera | Mắt nhỏ ở góc trần, có chấm sáng |
| DEC-112 | Xe tự hành chở hàng | Bệ thấp có đèn viền, thay xe đẩy gỗ |
| DEC-113 | Cột tín hiệu LED | Ngoài trời, vòng sáng chạy từ dưới lên |
| DEC-114 | Vòng đèn dẫn đáp | LED chìm trong sàn bến, sáng đuổi theo hướng vào |
| DEC-115 | Radar quay | Chảo nhỏ quay chậm trên trụ, ngoài trạm |
| DEC-116 | Biển holo | Mũi tên và ký hiệu chiếu nổi, thay biển gỗ |

**Phòng nào có máy gì:**

| Phòng | Máy và màn hình nói lên chức năng |
|---|---|
| Trung tâm | **Bàn holo**: bản đồ bãi vỡ chiếu nổi trên mặt bàn DEC-092, thay bản đồ giấy. Màn sơ đồ trạm báo phòng nào hỏng, phòng nào chạy |
| KH01 Ngủ đông | Màn nhịp tim từng buồng, máy làm lạnh, ống dẫn dịch |
| KH02 Cửa khí | Màn áp suất, vòng LED quanh cửa đổi màu, trụ nạp Oxy có vạch sáng |
| KH03 Kho | Tay máy trên ray lấy thùng, màn tồn kho, đèn LED theo từng ngăn kệ |
| KH04 Khoang neo | Tời điện có màn lực kéo, tủ điện, đèn cảnh báo xoay |
| KH05 Xưởng | Tay máy, máy in vật liệu, màn bản vẽ 3D, lò tinh chế phát sáng |
| KH06 Liên lạc | Cả một vách màn hình, sóng tín hiệu chạy, tủ máy chủ |
| KH07 Cảng | Fabricator, màn đơn hàng, LED dẫn ra từng dock |
| KH13 Động cơ | Lõi phát sáng, vòng từ, màn nhiệt độ |
| Phòng Cinder | Cùng loại máy nhưng đã chết: màn vỡ hoặc nhiễu, LED đứt đoạn, một hai đèn còn chớp. **Hỏng không có nghĩa là trống** |

**Ngoài không gian cũng vậy:** vỏ tàu có tấm pin, ăng ten, cảm biến, ống dẫn, cửa bảo trì có đèn, vài vệt LED còn sống. Xác tàu xẻ đôi lộ khoang máy, tủ máy chủ, cáp quang.

**Vật liệu:** hợp kim, composite, nhựa kỹ thuật, kính. **Không dùng gỗ**, trừ đồ kỷ niệm Trái Đất. Không thùng phuy, không đèn bàn kiểu gia đình.

**Chuyển động nhẹ:** màn hình 2 đến 3 khung hình, LED nháy, quạt và radar quay, holo rung nhẹ. Mỗi khung hình tối đa sáu chỗ động, không chớp nhanh hơn 1 lần mỗi giây.

**Màu ánh sáng (PROPOSED):** màn hình và LED chính lam nhạt `#8FB4FF` hoặc trắng lạnh, máy chạy tốt chấm lục trầm, cảnh báo hổ phách. Xanh ngọc giữ riêng cho Oxy và Recall Beacon. Đỏ sáng và vàng sáng giữ riêng cho báo đòn. Màn hình bối cảnh tối hơn màn bấm được một bậc, không có viền tương tác.

## Mỗi khung hình là một cảnh kín, không có góc trống

Lead 2026-12-25, khoanh góc nền trống ngoài mép bến: "khi mình di chuyển nhân vật trong màn game, ví dụ là trong trạm đúng ko thì ko thể có những khoảng trống như này ở góc được, nó nên là một scene game ấy". Luật này đứng trên mọi luật bố cục khác.

**Đạt khi:** người chơi đứng ở bất kỳ chỗ nào đi tới được, cả 1920 x 1080 đều có hình vẽ. Không góc nào là một màu phẳng.

1. **Phòng không nổi giữa khoảng đen.** Ngoài vách phòng là phần còn lại của trạm: bề dày vách bị cắt, khoang kỹ thuật chạy ống và cáp, nóc và vách phòng bên cạnh, giàn đỡ, vỏ ngoài, tấm pin. Tối hơn trong phòng hai bậc để mắt vẫn vào phòng.
2. **Ra tới vỏ ngoài** thì bên dưới là mạn tàu Cradle, xác tàu, tinh vân, bụi. Không có mảng xanh trơn nào rộng quá 3 u.
3. **Camera dừng ở biên cảnh.** Mỗi nơi có khung biên. Người đi sát mép thì camera đứng lại, người lệch khỏi giữa màn, tối đa một phần tư bề ngang.
4. **Khổ cảnh** bằng vùng đi được cộng phần camera nhìn tới. Một màn hình là 20,2 u ngang, 11,4 u dọc trên màn. Phòng nhỏ hơn một màn thì vẽ đủ một màn trở lên.
5. **Tiền cảnh:** vài ống, giàn, mép vỏ tối chạy ở mép dưới và hai góc, để cảnh có chiều sâu. Không che người.
6. Ngoài không gian, chỗ bay tự do được thoáng nhưng vẫn phải có nền lớn, lớp sâu và bụi.

**Cách làm:** không trình khối xám cho Lead nữa. Khối chỉ dùng nội bộ để giữ tọa độ. Hình trình Lead là cảnh đã vẽ kín khung, hoặc bản chơi được. Bốn ảnh ở `art/C/20-boi-canh/anh-map/` đúng độ kín cần có.

## Dựng theo cụm máy nối nhau, không rải đồ lẻ

Lead 2026-12-25, sau khi xem khung bến Ember bản đầu: "Các đồ vẫn ít, lặt nhặt và thiếu tính liên kết với nhau quá".

**Đơn vị dựng là cụm, không phải món.** Một cụm là một tổ máy rộng 3 đến 6 u, các bộ phận gắn chung khung hoặc chung bệ, cùng làm một việc. Món lẻ chỉ được đặt khi nó thuộc về một cụm.

1. **Mỗi nơi kể một dây chuyền công việc.** Nhìn là thấy việc bắt đầu ở đâu, chạy qua đâu, kết thúc ở đâu. Các cụm xếp theo đúng thứ tự đó.
2. **Hai cụm cạnh nhau phải nối bằng ít nhất hai thứ thật:** băng chuyền, ray, ống, máng cáp, sàn nâng, dải LED chạy liền từ cụm này sang cụm kia.
3. **Lấp mép, chừa giữa.** Cụm máy chiếm ít nhất 60% chu vi, dính liền vào vách, lan can hoặc vỏ tàu. Khoảng giữa để trống cho người đi và đánh nhau, nhưng sàn có ray, vạch, LED nối các cụm.
4. **Ba bậc chiều cao:** cụm chính cao 2,5 đến 3,5 u, cụm phụ 1 đến 1,8 u, chi tiết dưới 0,6 u. Các bậc chồng lên nhau, che nhau một phần, không đứng rời từng cái.
5. **Không món nào đứng một mình** cách cụm gần nhất quá 1 u, trừ đèn dẫn đường và vật nhặt được.
6. **Lặp để ra hệ thống:** cùng kiểu khung, cùng kiểu đèn, cùng ống nối trong cả nơi đó, để đọc ra một trạm do một nhà máy làm.

**Dây chuyền ba nơi mẫu:**

| Nơi | Dây chuyền | Cụm |
|---|---|---|
| Bến Ember | Hàng về, dỡ, quét, đưa vào trạm | Vòng đáp có LED. Cần cẩu lớn gắn liền bệ và tủ điều khiển. Băng chuyền chạy dọc mép. Cổng quét hàng có màn hình. Thang nâng đưa thùng xuống trạm Ember. Cụm nạp Oxy và drone sát cửa khí |
| C1 và đầu C2 | Mặc đồ, kiểm áp, ra ngoài | Dãy tủ đồ liền vách có đèn. Cụm máy áp suất nối ống vào vòng cửa. Trạm kiểm đồ ngoài có màn hình. Ống và máng cáp chạy suốt trần sang C2. Tất cả đã chết, vài đèn còn chớp |
| Trung tâm và Xưởng | Trung tâm: mọi phòng báo về bàn holo. Xưởng: vật liệu vào, tinh chế, chế, ra đồ | Bàn holo có cáp sàn tỏa ra từng cửa phòng, vách màn hình trạng thái. Xưởng: phễu vật liệu, lò tinh chế, băng ngắn, bàn chế tạo có tay máy trên ray, kệ thành phẩm, xếp thành chữ L liền nhau |

**Bố cục duyệt nội bộ trên khối xám**, GDM xem, không gửi Lead. Duyệt xong mới vẽ nét.

## Độ chi tiết phải đạt

Lead 2026-12-25, kèm ảnh sáu cụm cảnh: "độ chi tiết của map gần tương đối như này". Ảnh ở `file-craft/PhotoCraft/tham-chieu/lead-do-chi-tiet-map.webp`, chỉ trên laptop này, không đưa lên GitHub vì là ảnh tham chiếu.

Đọc từ ảnh ra thành mức đo được, cho một cụm rộng khoảng 5 u:

| Tầng | Số lượng | Ví dụ trong ảnh |
|---|---|---|
| Vật chính | 1, cao gấp hai đến ba lần người | Cánh tay máy, vòm, cẩu, bàn điều khiển |
| Vật vừa | 3 đến 5, cao thấp khác nhau | Tủ máy, cột, thùng chồng, bàn nghề |
| Chi tiết nhỏ | 8 đến 12, gom sát vật vừa | Dụng cụ treo, lan can, cáp, thùng con, bụi cây |
| Bề mặt | Mảng lớn để yên, nứt và sờn dồn ở mép và góc | Viền thùng, chân cột |
| Sàn | Hai chất trở lên, có hoa văn hoặc vạch, mép vỡ | Sàn lát lẫn đất, vòng tròn khắc |
| Phía sau | Hai lớp bóng mờ nhạt dần | Tháp xa |
| Màu | Một màu chủ trầm, một màu nhấn, một chỗ phát sáng | Vàng ở cánh tay máy, lam ở màn hình, lục ở tinh thể |

**Lấy:** mức chi tiết, cách gom cụm, cao thấp xen kẽ, lớp bóng mờ phía sau.
**Không lấy:** góc nhìn ngang (của mình là 45 độ từ trên), nhà cao tầng và hành tinh phía sau (của mình là bóng tháp ăng ten, sườn tàu Cradle), nét và cách tô (style đã chốt giữ nguyên). Không chép lại cụm nào trong ảnh.

Gợi ý chỗ dùng: cánh tay máy cho Xưởng, cẩu và thùng cho Kho và Cảng, bàn màn hình cho Khoang liên lạc và Khoang lái, tinh thể phát sáng cho Stone Eye, vòm vỡ nhìn ra ngoài cho cửa khí và khu ở bị xẻ.

## Luật để cảnh giàu mà vẫn chơi được

1. **Ba tầng trong mỗi khung hình:** một hình lớn làm nền, vài vật vừa tạo dáng, nhiều chi tiết nhỏ. Dồn thành cụm có chỗ nghỉ mắt, không rải đều.
2. **Không va chạm, trừ vật đứng sát vách.** Vật có va chạm phải sát vách hoặc sát xác tàu, không lấn đường bay, đường kéo buồng, đường Mảnh trôi. C6 không thêm vật có va chạm. Ngoại lệ duy nhất: bàn bản đồ giữa Trung tâm của Ember, chừa lối 2,5 u quanh bàn (GDM duyệt 2026-12-25, đi vòng chậm thêm khoảng 0,1 giây). Nhờ vậy sim và luật map không đổi.
3. **Không nhầm với đồ nhặt được.** Đồ bối cảnh trầm hơn vật nhặt một bậc sáng, không viền sáng, không dùng màu báo tương tác. Không vẽ hòm nhìn giống SLV-104, 111, 112.
4. **Người nổi trước, vật nhặt nổi sau, bối cảnh sau cùng.** Thử bằng khung thu về 480 px, chuyển xám.
5. **Nới số cũ:** độ phủ L2, L3 và trần tương phản ở `do-sau-thi-giac.md` 4.4 và 5 đều là PROTOTYPE hoặc PROPOSED, là thứ làm map trống. gd-world đặt số mới, Tech Lead chỉnh trên bản chạy.
6. **Lời Lead 2026-12-23** "Giảm đổ nát và giảm mức độ chi tiết, độ nổi bật của các vật thể cấu trúc" vẫn giữ cho **vật cản**: khối vẫn gọn, ít vỡ. Phần giàu lên là lớp bối cảnh quanh nó.
7. Style, góc 45 độ, nét và bảng màu giữ như đã chốt.

## Dựng trong PhotoCraft, không dựng bằng code

Lead 2026-12-25: "Đưa Map vào PhotoCraft rồi dựng ấy cho nhanh đỡ phải mỗi lần lại sửa code như vậy".

**Mỗi nơi là một file cảnh.** Mở file, kéo thả, vẽ thêm, lưu lại. Một lệnh đọc file cảnh ra hình và vị trí, game tự nạp. Sau khi có lệnh này, thêm hay dời đồ không cần sửa code.

| Loại nơi | File |
|---|---|
| Chỗ cố định: bến Ember, hẻm, ngách, cụm mốc, The Keel, từng phòng Cinder, từng phòng Ember | Mỗi nơi một file |
| Lòng các vùng, chỗ đổi theo seed | Mỗi mẫu chunk 40 x 24 u một file. Seed chỉ chọn ghép mẫu nào, như luật cũ |
| Toàn map | Một file nhỏ để xem tổng thể, chỉ xem, không xuất |

Để ở `file-craft/PhotoCraft/canh/<mã>.pcraft`, không lên GitHub. Tỉ lệ 108 px mỗi u, để một chunk vừa bộ nhớ máy 16 GB. Hình và bảng vị trí xuất ra thì commit như hình Demo hiện nay.

**Nhóm lớp trong file cảnh, từ trên xuống:**

| Nhóm | Game làm gì |
|---|---|
| `Hướng dẫn (không xuất)`, khóa | Khung va chạm, đường bay, điểm sinh, người mẫu cao 1 u để so cỡ. Máy sinh từ dữ liệu map |
| `L0 Tiền cảnh` | Che trước người, mờ đi theo luật 4.2 |
| `Ánh sáng` | Cộng sáng. Tên có `(chớp)` thì nháy |
| `L1 Đồ` | Mỗi lớp hoặc nhóm con là một món. Che trước hay sau người tính theo chân món |
| `Sàn` | Luôn dưới chân người |
| `L2 Gần`, `L3 Giữa`, `L4 Xa` | Lớp sâu, trôi theo parallax và sương đã có |

Hai món cùng hình thì dùng chung một ảnh. Lớp tắt thì không xuất.

**Giới hạn nói trước:** kéo đồ bối cảnh thì tự do. Khung va chạm, điểm sinh và lối đi vẫn nằm ở dữ liệu map, vì đổi chúng là đổi đường bay và độ khó, phải chạy lại bot. Trong file chúng hiện ra nhưng khóa.

## Ai làm gì

| Việc | Ai | Ra gì |
|---|---|---|
| A. Kịch bản bối cảnh từng nơi | gd-world, gd-story soát chuyện | `ban-giao/art/boi-canh-tung-noi.md`: mỗi nơi có hình lớn, vật vừa, chi tiết nhỏ, dòng chảy, ánh sáng, câu chuyện. Bảng món dùng chung `DEC-###`, cỡ theo u, lớp, có va chạm không, xuất hiện ở đâu |
| B. Hình và dựng cảnh | Art Lead | Bộ món theo bảng trên, mỗi món một nhóm lớp sửa được. Dựng file cảnh trong PhotoCraft từ các món đó |
| C. Đường ống | Tech Lead | C1: sinh file cảnh khởi đầu từ map đang có, đủ nhóm lớp ở trên. C2: lệnh đọc `.pcraft` ra ảnh và bảng vị trí. Bên Art đã có code đọc `.pcraft` ở `art/C/19-file-ve/`. C3: máy chủ Demo thấy file cảnh vừa lưu thì tự xuất và nạp lại trang. C4: game vẽ cảnh theo bảng. Không chạm mô phỏng |

## Thứ tự

| Đợt | Làm gì |
|---|---|
| 30.0 Thử đường ống | Một phòng C1 đi hết vòng: sinh file, kéo một cái tủ trong PhotoCraft, lưu, thấy trong Demo. Chưa cần hình mới |
| 30.0b Màu và bụi theo khoảng cách | Làm ngay bằng hình đang có, song song với 30.0. Lead bay thử được sớm nhất |
| 30.1 Mẫu | Ba nơi làm trọn: **Mooring Basin quanh cửa khí**, **C1 cùng nửa đầu C2**, **Trung tâm và Xưởng của Ember**. Lead xem ngay trên Demo |
| 30.2 | Các vùng khu Gần và Giữa, Cinder còn lại, các phòng Ember còn lại |
| 30.3 | Khu Xa, mười ngách, chi tiết động: đèn chớp, hơi rò, bụi trôi, rêu rung |

Art vẽ món cho 30.1 và gd-world viết kịch bản ngay, dùng bảng ở trên, không chờ 30.0 và không chờ nhau. Đợt 29 (file vẽ nhiều lớp) tạm dừng sau khi xong món đang làm dở, để dồn người cho đợt này.

## Đạt khi

1. Chụp 30 khung ở chỗ ngẫu nhiên trên map: khung nào cũng có ít nhất một hình lớn, ba vật vừa, tám chi tiết nhỏ. Lòng The Great Hollow được miễn vật vừa.
2. Che tên vùng, người chưa làm map nhìn ảnh ghép đúng ít nhất 6 trên 8 vùng.
3. Che tên phòng, người chưa làm map nhìn ảnh 3 giây nói đúng việc của ít nhất 8 trên 9 phòng Ember, và 5 trên 6 phòng Cinder không tính C4. Không vách nào dài quá 4 u mà trơn.
4. Bài thử 480 px chuyển xám ở luật 4 đạt trên mọi khung mẫu.
5. Thêm, dời, xóa một món bối cảnh chỉ bằng PhotoCraft, không sửa dòng code nào. Lưu xong dưới 10 giây thấy trong Demo.
6. Chụp năm khung ở 0, 25, 50, 75, 100% quãng xa nhất, tắt giao diện, xáo trộn: người chưa chơi xếp đúng thứ tự gần tới xa.
7. Seed 267 và bot 10 thế giới chạy như cũ. Khung hình không tụt quá 10% so với bản trước, đo cùng máy.
