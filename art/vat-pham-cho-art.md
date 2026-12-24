# Vật phẩm The Novent cho artist (icon và prop)

Ngày 2026-11-27. Tài liệu tham khảo, không phải luật. Phần "GDD ghi" chép từ file nguồn và có số dòng để mở lại. Phần "Gợi ý art" là ý của phiên nghiên cứu, artist đổi được, và luôn nằm trong bảng hoặc đoạn có tiêu đề "Gợi ý art".

Nguồn chính: `projects/game-moi/gdd/sheet/ITEM LIST.tsv` (cột Dòng trong mọi bảng là số dòng của file này), `Salvage.tsv`, `Recipe.tsv`, `Assets.tsv`, `projects/game-moi/gdd/he-thong/vat-pham.md`. ID và tên EN tạm lấy từ `vat-pham.md` (khối ITEM dòng 388 đến 533, khối TOOL dòng 274 đến 282) vì ITEM LIST không có cột ID. Ghép theo tên được 155 trên 155 dòng, bậc hiếm, Khối và phiên bản giữa hai nơi không lệch dòng nào.

## 1. Kết luận

The Novent có **155 vật phẩm** trong ITEM LIST, chia **24 loại (cột Type)**, gom thành **15 nhóm hình khối**: 6 nhóm art README đã có quy tắc (phế liệu, khoáng, băng, linh kiện, mẫu, kiện) gồm 90 món, và **9 nhóm chưa có quy tắc nào** (vật liệu chế, vật tiêu hao, thức ăn nuôi, linh kiện lõi, bản thiết kế, vật manh mối, vật nhiệm vụ, vật kéo, dụng cụ) gồm 65 món. **MVP có 43 món**, Sau MVP 112 món. Trong 43 món MVP, 25 nằm trong 6 nhóm đã có quy tắc và **18 nằm ngoài** (dụng cụ 6, vật liệu chế 5, vật tiêu hao 2, vật manh mối 2, linh kiện lõi 1, vật nhiệm vụ 1, vật kéo 1).

Con số "43 icon cho 6 nhóm" ở Assets.tsv:29 khớp tổng 43 nhưng chia nhóm thì thiếu: nếu chỉ làm theo 6 nhóm thì 18 icon MVP không có quy tắc. Cần thêm quy tắc cho 9 nhóm trước khi vẽ hàng loạt (mục 7, dòng 1).

Ngoài 155 món còn các thứ cần vẽ nhưng không nằm trong ITEM LIST: 14 điểm khai thác (7 MVP, Salvage.tsv), 21 nâng cấp (6 MVP, vat-pham.md:287-311), thùng ở giờ giao thương.

Tên gọi hiện hành đã dùng trong file này: Vành đai ngoài, Vành đai trong, Vùng trung tâm (DECISIONS.md:398), Giờ Giao Thương (DECISIONS.md:374), The Novent (DECISIONS.md:183). Tên EN trong bảng là tạm theo `vat-pham.md`.

## 2. Bảng đếm theo nhóm

Đếm bằng script đọc cột Type và cột Phiên bản của ITEM LIST.tsv (mã script ở phụ lục).

### 2.1 Theo loại GDD (cột Type), kèm việc hiện ngoài không gian

| Loại GDD (cột Type) | MVP | Sau MVP | Tổng | Nhóm art trong README | Hiện ngoài không gian hay chỉ icon (GDD ghi) |
|---|---|---|---|---|---|
| Phế liệu | 3 | 2 | 5 | Phế liệu (góc cạnh) | Có. Nhặt từ điểm khai thác, vật Driftlife rơi, vật người chơi thả. Nổi trong chân không (vat-pham.md:161-162) |
| Khoáng | 1 | 2 | 3 | Khoáng (tinh thể) | Có, như phế liệu |
| Linh kiện | 1 | 4 | 5 | Linh kiện (bo mạch) | Có, như phế liệu |
| Băng | 1 | 2 | 3 | Băng (khối trong) | Có, như phế liệu |
| Mẫu | 7 | 14 | 21 | Mẫu (thể sinh học) | Có. Hạ Driftlife thì nguyên liệu trôi ra có viền sáng (combat-driftlife.md:629) |
| Mẫu sống | 3 | 8 | 11 | Mẫu (thể sinh học) | Có. Nằm trong Lồng mẫu người chơi kéo theo (combat-driftlife.md:148) |
| Sản phẩm nuôi | 0 | 9 | 9 | Mẫu (thể sinh học) | Chỉ icon trong kho. Prop là con Driftlife trong ô nuôi ở trạm (Sau MVP) |
| Mẫu sinh thiết | 0 | 4 | 4 | Mẫu (thể sinh học) | GDD không ghi hình ngoài không gian. Vào túi như mẫu thường (vat-pham.md:36) |
| Vật liệu chế | 5 | 8 | 13 | Chưa có quy tắc | Chỉ icon (kho, xưởng, công thức) |
| Vật tiêu hao | 2 | 5 | 7 | Chưa có quy tắc | Icon, cộng prop cầm tay lúc dùng (nâng bình lên cổ, nguoi-choi.md:387) |
| Thức ăn nuôi | 0 | 3 | 3 | Chưa có quy tắc | Chỉ icon |
| Kiện | 9 | 20 | 29 | Kiện (hộp, nhãn phẩm cấp) | Có, nhưng chỉ ở trạm và cảng: thùng ở ô quầy, mang tay, trượt vào tàu (tram-va-cang.md:507-513) |
| Linh kiện lõi | 1 | 4 | 5 | Chưa có quy tắc | Chỉ icon. GDD không ghi hiện ở khoang sửa |
| Bản thiết kế | 0 | 5 | 5 | Chưa có quy tắc | Icon, cộng hoạt ảnh bản vẽ mở ra khi học (Sau MVP, Assets.tsv:91) |
| Vật manh mối | 2 | 13 | 15 | Chưa có quy tắc | Có. Nhặt trong map nhánh, phát sáng nhẹ, dấu riêng dùng chung (Assets.tsv:64). Không chiếm túi |
| Vật nhiệm vụ | 1 | 5 | 6 | Chưa có quy tắc | Có. Nhặt trong map nhánh, chiếm 1 Khối, phát sáng nhẹ |
| Vật kéo | 1 | 1 | 2 | Chưa có quy tắc | Có. Prop lớn kéo bằng dây |
| Dụng cụ (Khai thác) | 1 | 0 | 1 | Chưa có quy tắc | Prop cầm tay trên người chơi, cộng icon. Không có dạng vật nhặt (vat-pham.md:41) |
| Dụng cụ (Hạ) | 1 | 0 | 1 | Chưa có quy tắc | Prop cầm tay trên người chơi, cộng icon. Không có dạng vật nhặt (vat-pham.md:41) |
| Dụng cụ (Choáng) | 1 | 0 | 1 | Chưa có quy tắc | Prop cầm tay trên người chơi, cộng icon. Không có dạng vật nhặt (vat-pham.md:41) |
| Dụng cụ (Bắt sống) | 1 | 1 | 2 | Chưa có quy tắc | Prop cầm tay trên người chơi, cộng icon. Không có dạng vật nhặt (vat-pham.md:41) |
| Dụng cụ (Tiện ích) | 0 | 1 | 1 | Chưa có quy tắc | Prop cầm tay trên người chơi, cộng icon. Không có dạng vật nhặt (vat-pham.md:41) |
| Dụng cụ (Chìa) | 1 | 1 | 2 | Chưa có quy tắc | Prop cầm tay trên người chơi, cộng icon. Không có dạng vật nhặt (vat-pham.md:41) |
| Dụng cụ (Chứa) | 1 | 0 | 1 | Chưa có quy tắc | Prop cầm tay trên người chơi, cộng icon. Không có dạng vật nhặt (vat-pham.md:41) |
| **Cộng** | **43** | **112** | **155** | | |

### 2.2 Gom theo nhóm hình khối

| Nhóm hình khối | Gồm loại GDD | MVP | Sau MVP | Tổng |
|---|---|---|---|---|
| Phế liệu (README có quy tắc) | Phế liệu | 3 | 2 | 5 |
| Khoáng (README có quy tắc) | Khoáng | 1 | 2 | 3 |
| Băng (README có quy tắc) | Băng | 1 | 2 | 3 |
| Linh kiện (README có quy tắc) | Linh kiện | 1 | 4 | 5 |
| Mẫu (README có quy tắc) | Mẫu, Mẫu sống, Mẫu sinh thiết, Sản phẩm nuôi | 10 | 35 | 45 |
| Kiện (README có quy tắc) | Kiện | 9 | 20 | 29 |
| Vật liệu chế (README chưa có quy tắc) | Vật liệu chế | 5 | 8 | 13 |
| Vật tiêu hao (README chưa có quy tắc) | Vật tiêu hao | 2 | 5 | 7 |
| Thức ăn nuôi (README chưa có quy tắc) | Thức ăn nuôi | 0 | 3 | 3 |
| Linh kiện lõi (README chưa có quy tắc) | Linh kiện lõi | 1 | 4 | 5 |
| Bản thiết kế (README chưa có quy tắc) | Bản thiết kế | 0 | 5 | 5 |
| Vật manh mối (README chưa có quy tắc) | Vật manh mối | 2 | 13 | 15 |
| Vật nhiệm vụ (README chưa có quy tắc) | Vật nhiệm vụ | 1 | 5 | 6 |
| Vật kéo (README chưa có quy tắc) | Vật kéo | 1 | 1 | 2 |
| Dụng cụ (README chưa có quy tắc) | Dụng cụ (Khai thác, Hạ, Choáng, Bắt sống, Tiện ích, Chìa, Chứa) | 6 | 3 | 9 |
| **Cộng 6 nhóm có quy tắc** | | **25** | **65** | **90** |
| **Cộng 9 nhóm chưa có quy tắc** | | **18** | **47** | **65** |
| **Tổng** | | **43** | **112** | **155** |

Theo dải (cột Note của ITEM LIST): MVP có 37 món Vành đai ngoài và 6 dụng cụ không ghi dải. Sau MVP có 22 món Vành đai ngoài, 35 Vành đai trong, 42 Vùng trung tâm, 11 Cradle và 2 dụng cụ không ghi dải.

## 3. Từng nhóm

Mỗi nhóm có hai phần. Bảng đầu là GDD ghi, chép từ ITEM LIST.tsv, cột Dùng bị rút gọn nếu quá dài (đủ ở dòng ghi bên phải). Phần sau là gợi ý art. Món MVP xếp trước. "Khối" là chỗ chiếm trong túi, dùng làm gợi ý cỡ vẽ: Khối 2 vẽ to hơn Khối 1.

### 3.1 Phế liệu (góc cạnh), 5 món, MVP 3

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Mảnh vỏ Cradle (RES-101, Hull Shard) | Thường | 1 | Mảnh vỡ trôi, Hòm kỹ thuật vỡ, Tấm vỏ lớn, Hòm kỹ thuật Seed (nhánh) | Ép tấm thép, Đóng kiện phế liệu, Chế Bộ kích nguồn, Sửa khoang | MVP | 2 |
| Dây cáp đứt (RES-102, Frayed Cable) | Thường | 1 | Mảnh vỡ trôi, Hòm kỹ thuật vỡ, Hòm kỹ thuật Seed (nhánh) | Bện dây dẫn, Phục hồi mạch, Đóng kiện cáp, Chế Bộ kích nguồn, nâng cấp Túi đồ bậc 1, Sửa khoang | MVP | 3 |
| Đồ Trái Đất vụn (RES-106, Earth Trinkets) | Ít gặp | 1 | Hòm kỹ thuật vỡ, Hòm kỹ thuật Seed (nhánh), Kho hàng Seed (nhánh) | Đóng kiện đồ Trái Đất | MVP | 7 |
| Hợp kim nóng chảy (RES-201, Fused Alloy) | Ít gặp | 1 | Hòm Cradle, Tấm hợp kim trôi | Ép tấm hợp kim chịu nhiệt, Sửa khoang | Sau MVP | 8 |
| Hợp kim Warden (RES-301, Warden Alloy) | Hiếm | 1 | Hòm Warden, Đơn vị The Wardens hạ được | Ép tấm giáp Warden, Sửa khoang | Sau MVP | 12 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Mảnh vỏ Cradle (RES-101) | Mảnh vỏ tàu 3 đến 4 cạnh lởm chởm, một mặt còn sơn, một mặt gãy | Kem và đỏ rỉ (màu vỏ tàu Vành đai ngoài), mép gãy sáng hơn | Mẫu gốc của nhóm phế liệu. Vẽ đầu tiên |
| Dây cáp đứt (RES-102) | Đoạn cáp cong chữ S, hai đầu tua lòi dây | Vỏ cáp tối, lõi dây nâu đồng. Không dùng vàng hổ phách của báo đòn | Silhouette dài mảnh để khác hẳn Mảnh vỏ |
| Đồ Trái Đất vụn (RES-106) | Nhúm 3 vật nhỏ quen thuộc gom lại, các cạnh bo tròn | Tươi hơn phế liệu quanh nó, vài mảng màu đồ vật dùng hằng ngày | Silhouette tròn mềm, phá ngôn ngữ góc cạnh của nhóm. Tàu của người mê đồ Trái Đất hỏi món này |

Sau MVP: Hợp kim nóng chảy là Mảnh vỏ Cradle đổi sang màu nung (nâu đỏ, tránh cam Ember vì là màu slot 1). Hợp kim Warden là Mảnh vỏ đổi sang xanh tím nhấn lục acid theo màu The Wardens (cau-truc-bang-mau.md:29).

### 3.2 Khoáng (tinh thể), 3 món, MVP 1

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Quặng sắt thiên thạch (RES-103, Meteoric Iron Ore) | Thường | 2 | Mạch quặng sắt, Kho hàng Seed (nhánh) | Luyện thỏi sắt, Đóng kiện quặng, Sửa khoang | MVP | 4 |
| Quặng cobalt (RES-202, Cobalt Ore) | Ít gặp | 2 | Mạch quặng cobalt | Luyện thỏi cobalt, Sửa khoang | Sau MVP | 9 |
| Kính nebula (RES-302, Nebula Glass) | Hiếm | 2 | Mạch kính nebula | Mài phiến kính, Sửa khoang | Sau MVP | 13 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Quặng sắt thiên thạch (RES-103) | Khối đá thô 3 mặt phẳng lớn, một cạnh nhô tinh thể nhỏ | Xám tím tối, vân sắt ánh kim, một vệt sáng lạnh | Khối 2 nên vẽ to hơn phế liệu 1 Khối |

Sau MVP: Quặng cobalt cùng hình, đổi sang xanh cobalt sẫm và thêm tinh thể (giữ xanh sẫm, tránh chạm xanh dương choáng `#3D7BFF`). Kính nebula là hình mới, tinh thể trong nhiều sắc, vì Vùng trung tâm là vùng rực nhất game (cau-truc-bang-mau.md:71).

### 3.3 Băng (khối trong), 3 món, MVP 1

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Băng nước đục (RES-105, Murky Ice) | Thường | 2 | Khối băng trôi | Lọc băng, Đóng kiện băng, Sửa khoang | MVP | 6 |
| Băng tinh (RES-203, Clear Ice) | Ít gặp | 2 | Khối băng tinh | Pha dung dịch lạnh, Sửa khoang | Sau MVP | 10 |
| Băng plasma (RES-303, Plasma Ice) | Hiếm | 2 | Túi khí plasma đông | Ép cuộn plasma | Sau MVP | 14 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Băng nước đục (RES-105) | Khối băng nhiều mặt, nửa đục nửa sáng | Xanh nhạt đục (màu băng Vành đai ngoài), 2 tông cộng 1 mảng highlight | Khối 2. Đục để sau này Băng tinh trong hơn |

Sau MVP: Băng tinh cùng khối, trong hơn, cạnh sắc hơn. Băng plasma cùng khối, có lõi khí plasma sáng. Ba món này là một họ, vẽ một khối rồi đổi độ trong và lõi.

### 3.4 Linh kiện (bo mạch), 5 món, MVP 1

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Bo mạch cháy (RES-104, Scorched Circuit) | Ít gặp | 1 | Hòm kỹ thuật vỡ, Hòm kỹ thuật Seed (nhánh), Kho hàng Seed (nhánh), Hòm Cradle | Phục hồi mạch, Chế Bộ kích nguồn, Sửa khoang | MVP | 5 |
| Lõi cảm biến (RES-204, Sensor Core) | Hiếm | 1 | Hòm Cradle | Chế mạch cảm biến, Sửa khoang | Sau MVP | 11 |
| Lõi năng lượng nguội (RES-304, Cold Core) | Hiếm | 1 | Hòm Warden | Nạp lõi nguội, Sửa khoang | Sau MVP | 15 |
| Linh kiện Warden (RES-305, Warden Part) | Hiếm | 1 | Mọi đơn vị The Wardens và boss Warden Reaper | Đóng kiện linh kiện Warden, Lắp động cơ chính giai đoạn 4 và 5 | Sau MVP | 16 |
| Linh kiện Cradle (RES-401, Cradle Part) | Đặc biệt | 1 | Boss Cradle Custodian và map nhánh Cradle Interior | Đóng kiện linh kiện Cradle, nâng cấp Bình Oxy bậc 4, nâng cấp Túi đồ bậc 4, nâng cấp Vỏ bộ đồ cấp 3, Lắp động cơ chính giai đoạn 4 và 5 | Sau MVP | 17 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Bo mạch cháy (RES-104) | Tấm mạch chữ nhật vát góc, vài chân linh kiện, vết cháy đen loang một góc | Nâu đồng và xám than. Không dùng mạch in xanh lá vì trùng màu viền Ít gặp | Mẫu gốc của nhóm linh kiện |

Sau MVP: Lõi cảm biến là Bo mạch cháy có thêm mắt cảm biến, nguyên vẹn hơn. Lõi năng lượng nguội là lõi tròn, màu lạnh. Linh kiện Warden dùng tím đêm và xanh tím, nhấn lục acid. Linh kiện Cradle (Đặc biệt) là hình mới.

### 3.5 Mẫu (thể sinh học), 45 món, MVP 10

Art README gộp bốn loại GDD vào nhóm "mẫu": Mẫu đã hạ (21), Mẫu sống (11), Mẫu sinh thiết (4), Sản phẩm nuôi (9). Mẫu đã hạ gồm 3 Mô sinh học theo dải, 14 Đặc sản theo loài và 4 vật rơi từ boss.

#### 3.5a Mẫu đã hạ (nguyên liệu rơi khi hạ, đặc sản, vật rơi boss), 21 món, MVP 7

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Mô sinh học Vành đai ngoài (SMP-101, Near Biomass) | Thường | 1 | Mọi loài Vành đai ngoài khi hạ | Quấn Lưới cuộn, Pha thức ăn nuôi Vành đai ngoài, Đóng kiện mô sinh học | MVP | 18 |
| Đặc sản Driftmoth (SMP-111, DL-G01 Specialty) | Ít gặp | 1 | Driftmoth khi hạ (xác suất 0,3) | Chiết Ống gây mê, Đóng kiện đặc sản Vành đai ngoài | MVP | 21 |
| Đặc sản Skitter Ray (SMP-112, DL-G02 Specialty) | Ít gặp | 1 | Skitter Ray khi hạ (xác suất 0,4) | Đóng kiện đặc sản Vành đai ngoài | MVP | 22 |
| Đặc sản Sting Krill (SMP-113, DL-G04 Specialty) | Ít gặp | 1 | Sting Krill khi hạ (xác suất 0,2 mỗi con) | Trộn Keo vá, Đóng kiện đặc sản Vành đai ngoài | MVP | 23 |
| Đặc sản Arc Eel (SMP-114, DL-G05 Specialty) | Ít gặp | 1 | Arc Eel khi hạ (xác suất 0,6) | Lắp Cầu chì dự phòng, Đóng kiện đặc sản Vành đai ngoài | MVP | 24 |
| Hạch thủ lĩnh Vành đai ngoài (SMP-191, Scrapmaw Core) | Đặc biệt | 2 | Boss Scrapmaw bị hạ, cộng 5 Mô sinh học Vành đai ngoài | Sửa khoang theo chương | MVP | 35 |
| Mẫu boss Vành đai ngoài (SMP-192, Scrapmaw Sample) | Đặc biệt | 2 | Boss Scrapmaw bị xua đi, cộng 2 Mô sinh học Vành đai ngoài | Sửa khoang theo chương, thay được Hạch thủ lĩnh Vành đai ngoài | MVP | 36 |
| Mô sinh học Vành đai trong (SMP-201, Mid Biomass) | Ít gặp | 1 | Mọi loài Vành đai trong khi hạ | Pha thức ăn nuôi Vành đai trong | Sau MVP | 19 |
| Mô sinh học Vùng trung tâm (SMP-301, Far Biomass) | Hiếm | 1 | Mọi loài Vùng trung tâm khi hạ | Pha thức ăn nuôi Vùng trung tâm | Sau MVP | 20 |
| Đặc sản Latchjaw (SMP-115, DL-G03 Specialty) | Ít gặp | 1 | Latchjaw khi hạ (xác suất 0,6) | Đóng kiện đặc sản Vành đai ngoài | Sau MVP | 25 |
| Đặc sản Lumen Jelly (SMP-212, DL-M02 Specialty) | Hiếm | 1 | Lumen Jelly khi hạ (xác suất 0,4) | Đóng kiện đặc sản Vành đai trong | Sau MVP | 26 |
| Đặc sản Orebiter (SMP-213, DL-M03 Specialty) | Hiếm | 1 | Orebiter khi hạ (xác suất 0,6) | Đóng kiện đặc sản Vành đai trong | Sau MVP | 27 |
| Đặc sản Needlefin (SMP-214, DL-M04 Specialty) | Hiếm | 1 | Needlefin khi hạ (xác suất 0,15 mỗi con) | Đóng kiện đặc sản Vành đai trong | Sau MVP | 28 |
| Đặc sản Gulper (SMP-215, DL-M05 Specialty) | Hiếm | 1 | Gulper khi hạ (xác suất 1) | Đóng kiện đặc sản Vành đai trong | Sau MVP | 29 |
| Đặc sản Prism Wisp (SMP-311, DL-X01 Specialty) | Hiếm | 1 | Prism Wisp khi hạ (xác suất 0,5) | Đóng kiện đặc sản Vùng trung tâm | Sau MVP | 30 |
| Đặc sản Mirror Mantis (SMP-312, DL-X02 Specialty) | Hiếm | 1 | Mirror Mantis khi hạ (xác suất 0,6) | Đóng kiện đặc sản Vùng trung tâm | Sau MVP | 31 |
| Đặc sản Storm Siphon (SMP-313, DL-X03 Specialty) | Hiếm | 1 | Storm Siphon khi hạ (xác suất 1) | Đóng kiện đặc sản Vùng trung tâm | Sau MVP | 32 |
| Đặc sản Shardbrood Queen (SMP-314, DL-X04 Specialty) | Hiếm | 1 | Shardbrood Queen khi hạ (xác suất 1) | Đóng kiện đặc sản Vùng trung tâm | Sau MVP | 33 |
| Đặc sản Shardbrood Hatchling (SMP-315, DL-X05 Specialty) | Hiếm | 1 | Shardbrood Hatchling khi hạ (xác suất 0,2 mỗi con) | Đóng kiện đặc sản Vùng trung tâm | Sau MVP | 34 |
| Đặc sản Tempest Gulper (SMP-291, Tempest Gulper Core) | Đặc biệt | 2 | Boss Tempest Gulper bị hạ, cộng phế liệu nó đã nuốt | Sửa khoang theo chương | Sau MVP | 37 |
| Mẫu boss Vành đai trong (SMP-292, Tempest Gulper Sample) | Đặc biệt | 2 | Boss Tempest Gulper bị xua đi | Sửa khoang theo chương, thay được Đặc sản Tempest Gulper | Sau MVP | 38 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Mô sinh học Vành đai ngoài (SMP-101) | Túi mô mềm, bo tròn, bóng ướt | Xanh ngọc nhạt xám, họ màu sinh học Driftlife. Không phát sáng mạnh | Làm 1 hình, đổi màu cho Vành đai trong và Vùng trung tâm |
| Đặc sản Driftmoth (SMP-111) | GDD chưa ghi hình đặc sản. Gợi ý: túi phấn hoặc mảnh cánh nhỏ | Xanh ngọc, nhạt hơn mô thường | Chỉ có gợi ý "sinh phấn sinh học" ở dòng nuôi (combat-driftlife.md:370) |
| Đặc sản Skitter Ray (SMP-112) | Mảnh màng mỏng trong (GDD: "Mẫu màng", combat-driftlife.md:371) | Xanh ngọc trong, viền sáng mảnh | Không có |
| Đặc sản Sting Krill (SMP-113) | Gai hoặc vỏ giáp nhỏ (GDD nhắc vỏ giáp ở cột nuôi, combat-driftlife.md:373) | Xanh ngọc đậm, chấm trầm nhỏ đứng yên nếu cần gợi săn mồi | Điểm đỏ hoặc vàng chỉ là chấm nhỏ trầm (cau-truc-bang-mau.md:57) |
| Đặc sản Arc Eel (SMP-114) | Cục tuyến điện (GDD: "Tuyến điện cho linh kiện", combat-driftlife.md:374) có vệt điện ngắn | Xanh ngọc sáng và trắng lạnh | Tránh xanh dương (nghĩa choáng) và vàng (nghĩa cảnh báo) cho vệt điện |
| Hạch thủ lĩnh Vành đai ngoài (SMP-191) | Lõi năng lượng bọc cơ khí, tinh thể ở giữa (Assets.tsv:15: boss có lõi năng lượng) | Ngọc sáng ở lõi, vỏ cơ khí tối, viền Đặc biệt | Khối 2, vẽ lớn nhất nhóm mẫu MVP. Gợi ý vẽ lõi nứt hoặc tối bớt để nói "đã hạ" |
| Mẫu boss Vành đai ngoài (SMP-192) | Cùng khung và cỡ với Hạch, nhưng tình trạng "xua đi": lõi còn nguyên, có ống lấy mẫu | Cùng bảng màu Hạch, khác điểm nhấn | Hai món thay nhau được ở việc sửa (vat-pham.md:63), nên nhìn cạnh nhau phải đọc ra là cặp |

Sau MVP: Mô sinh học Vành đai trong và Vùng trung tâm là SMP-101 đổi màu theo dải. Mười đặc sản còn lại mỗi loài một hình riêng. GDD gợi ý hình ở combat-driftlife.md:372-384 (cột "Lý do hạ"): Latchjaw vỏ khoáng sinh học, Lumen Jelly gel phát quang, Orebiter khoáng tinh, Needlefin gai và vỏ giáp, Gulper túi tiêu hóa chứa phế liệu, Prism Wisp tinh thể lăng kính, Mirror Mantis vỏ gương, Storm Siphon lõi khí, Shardbrood Queen túi trứng, Shardbrood Hatchling vỏ giáp nhỏ. Đặc sản Tempest Gulper và Mẫu boss Vành đai trong làm thành cặp như cặp boss Vành đai ngoài.

#### 3.5b Mẫu sống, 11 món, MVP 3

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Mẫu sống Driftmoth (LIV-111, DL-G01 Live Specimen) | Ít gặp | kéo | Bắt sống Driftmoth bằng Súng lưới (từ chương 1) | Đưa sinh vật sống cỡ S Vành đai ngoài vào lồng giao, Phân tích Driftmoth, Nuôi (chương 2), bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | MVP | 39 |
| Mẫu sống Skitter Ray (LIV-112, DL-G02 Live Specimen) | Ít gặp | kéo | Bắt sống Skitter Ray bằng Súng lưới (từ chương 1) | Đưa sinh vật sống cỡ S Vành đai ngoài vào lồng giao, Nuôi (chương 2), bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | MVP | 41 |
| Mẫu sống Sting Krill (LIV-113, DL-G04 Live Specimen) | Ít gặp | kéo | Bắt sống Sting Krill bằng Súng lưới (từ chương 1) | Đưa sinh vật sống cỡ S Vành đai ngoài vào lồng giao, Phân tích Sting Krill, Nuôi (chương 2), bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | MVP | 43 |
| Mẫu sống Arc Eel (LIV-114, DL-G05 Live Specimen) | Ít gặp | kéo | Bắt sống Arc Eel bằng Súng gây mê rồi Phao kéo (chương 2, miễn choáng) | Đưa sinh vật sống cỡ M Vành đai ngoài vào lồng giao, Nuôi (chương 2), bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | Sau MVP | 45 |
| Mẫu sống Latchjaw (LIV-115, DL-G03 Live Specimen) | Ít gặp | kéo | Bắt sống Latchjaw bằng choáng hoặc mê rồi Phao kéo (chương 2) | Đưa sinh vật sống cỡ M Vành đai ngoài vào lồng giao, bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | Sau MVP | 47 |
| Mẫu sống Lumen Jelly (LIV-212, DL-M02 Live Specimen) | Hiếm | kéo | Bắt sống Lumen Jelly bằng choáng hoặc mê rồi Phao kéo (chương 2) | Đưa sinh vật sống Vành đai trong vào lồng giao, Nuôi (chương 2), bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | Sau MVP | 49 |
| Mẫu sống Orebiter (LIV-213, DL-M03 Live Specimen) | Hiếm | kéo | Bắt sống Orebiter bằng choáng hoặc mê rồi Phao kéo (chương 2) | Đưa sinh vật sống Vành đai trong vào lồng giao, Nuôi (chương 2), bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | Sau MVP | 51 |
| Mẫu sống Needlefin (LIV-214, DL-M04 Live Specimen) | Hiếm | kéo | Bắt sống Needlefin bằng Súng lưới (từ chương 1) | Đưa sinh vật sống Vành đai trong vào lồng giao, Nuôi (chương 2), bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | Sau MVP | 53 |
| Mẫu sống Prism Wisp (LIV-311, DL-X01 Live Specimen) | Hiếm | kéo | Bắt sống Prism Wisp bằng Súng lưới (từ chương 1) | Đưa sinh vật sống Vùng trung tâm vào lồng giao, Nuôi (chương 2), bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | Sau MVP | 56 |
| Mẫu sống Mirror Mantis (LIV-312, DL-X02 Live Specimen) | Hiếm | kéo | Bắt sống Mirror Mantis bằng choáng hoặc mê rồi Phao kéo (chương 2) | Đưa sinh vật sống Vùng trung tâm vào lồng giao, bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | Sau MVP | 58 |
| Mẫu sống Shardbrood Hatchling (LIV-315, DL-X05 Live Specimen) | Hiếm | kéo | Bắt sống Shardbrood Hatchling bằng Súng lưới (từ chương 1) | Đưa sinh vật sống Vùng trung tâm vào lồng giao, Nuôi (chương 2), bán ở giờ giao thương (lồng sinh vật sống), nghiên cứu (chương 2) | Sau MVP | 61 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Mẫu sống Driftmoth (LIV-111) | Driftmoth thu nhỏ trong khung bong bóng hoặc lồng nhỏ, hiện số sao | Xanh ngọc phát quang (#80C5C8), hiền màu lạnh | Cắt từ sprite Driftmoth (Assets.tsv:11) để khỏi vẽ lại |
| Mẫu sống Skitter Ray (LIV-112) | Skitter Ray thu nhỏ, dáng lướt | Như trên, chỉ khác silhouette | Hàng sống giá cao, đọc được là đồ quý |
| Mẫu sống Sting Krill (LIV-113) | Sting Krill thu nhỏ, 1 đến 2 con | Như trên | Loài đi bầy, icon có thể để 2 con |

GDD ghi chất lượng 1 đến 3 sao (vat-pham.md:62). Icon cần chỗ hiện sao, tách khỏi bậc hiếm (mục 4).

#### 3.5c Mẫu sinh thiết, 4 món, MVP 0

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Mẫu sinh thiết Shepherd Whale (BPS-211, DL-M01 Biopsy) | Hiếm | 1 | Kim sinh thiết trên Shepherd Whale (loài L, chương 2) | Đóng kiện đặc sản Vành đai trong, Nghiên cứu (Hồ sơ loài) | Sau MVP | 48 |
| Mẫu sinh thiết Gulper (BPS-215, DL-M05 Biopsy) | Hiếm | 1 | Kim sinh thiết trên Gulper (loài L, chương 2) | Đóng kiện đặc sản Vành đai trong, Nghiên cứu (Hồ sơ loài) | Sau MVP | 55 |
| Mẫu sinh thiết Storm Siphon (BPS-313, DL-X03 Biopsy) | Hiếm | 1 | Kim sinh thiết trên Storm Siphon (loài L, chương 2) | Đóng kiện đặc sản Vùng trung tâm, Nghiên cứu (Hồ sơ loài) | Sau MVP | 59 |
| Mẫu sinh thiết Shardbrood Queen (BPS-314, DL-X04 Biopsy) | Hiếm | 1 | Kim sinh thiết trên Shardbrood Queen (loài L, chương 2) | Đóng kiện đặc sản Vùng trung tâm, Nghiên cứu (Hồ sơ loài) | Sau MVP | 60 |

**Gợi ý art.** Cả 4 món Sau MVP, luôn 3 sao. Vẽ 1 hình ống mẫu (hợp với Kim sinh thiết), đổi màu theo loài.

#### 3.5d Sản phẩm nuôi, 9 món, MVP 0

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Sản phẩm nuôi Driftmoth (BIO-111, DL-G01 Farm Yield) | Thường | 1 | Khoang sinh quyển Driftmoth (1 đơn vị mỗi con trưởng thành mỗi ngày khi được cho ăn) | Đóng kiện sản phẩm nuôi Vành đai ngoài | Sau MVP | 40 |
| Sản phẩm nuôi Skitter Ray (BIO-112, DL-G02 Farm Yield) | Thường | 1 | Khoang sinh quyển Skitter Ray (1 đơn vị mỗi con trưởng thành mỗi ngày khi được cho ăn) | Đóng kiện sản phẩm nuôi Vành đai ngoài | Sau MVP | 42 |
| Sản phẩm nuôi Sting Krill (BIO-113, DL-G04 Farm Yield) | Thường | 1 | Khoang sinh quyển Sting Krill (1 đơn vị mỗi con trưởng thành mỗi ngày khi được cho ăn) | Đóng kiện sản phẩm nuôi Vành đai ngoài | Sau MVP | 44 |
| Sản phẩm nuôi Arc Eel (BIO-114, DL-G05 Farm Yield) | Thường | 1 | Khoang sinh quyển Arc Eel (1 đơn vị mỗi con trưởng thành mỗi ngày khi được cho ăn) | Đóng kiện sản phẩm nuôi Vành đai ngoài | Sau MVP | 46 |
| Sản phẩm nuôi Lumen Jelly (BIO-212, DL-M02 Farm Yield) | Ít gặp | 1 | Khoang sinh quyển Lumen Jelly (1 đơn vị mỗi con trưởng thành mỗi ngày khi được cho ăn) | Đóng kiện sản phẩm nuôi Vành đai trong | Sau MVP | 50 |
| Sản phẩm nuôi Orebiter (BIO-213, DL-M03 Farm Yield) | Ít gặp | 1 | Khoang sinh quyển Orebiter (1 đơn vị mỗi con trưởng thành mỗi ngày khi được cho ăn) | Đóng kiện sản phẩm nuôi Vành đai trong | Sau MVP | 52 |
| Sản phẩm nuôi Needlefin (BIO-214, DL-M04 Farm Yield) | Ít gặp | 1 | Khoang sinh quyển Needlefin (1 đơn vị mỗi con trưởng thành mỗi ngày khi được cho ăn) | Đóng kiện sản phẩm nuôi Vành đai trong | Sau MVP | 54 |
| Sản phẩm nuôi Prism Wisp (BIO-311, DL-X01 Farm Yield) | Ít gặp | 1 | Khoang sinh quyển Prism Wisp (1 đơn vị mỗi con trưởng thành mỗi ngày khi được cho ăn) | Đóng kiện sản phẩm nuôi Vùng trung tâm | Sau MVP | 57 |
| Sản phẩm nuôi Shardbrood Hatchling (BIO-315, DL-X05 Farm Yield) | Ít gặp | 1 | Khoang sinh quyển Shardbrood Hatchling (1 đơn vị mỗi con trưởng thành mỗi ngày khi được cho ăn) | Đóng kiện sản phẩm nuôi Vùng trung tâm | Sau MVP | 62 |

**Gợi ý art.** Cả 9 món Sau MVP. Mỗi món là sản phẩm của một loài ở khoang sinh quyển. GDD gợi ý ở combat-driftlife.md:370-384 (cột "Lý do bắt sống"): Driftmoth phấn sinh học, Skitter Ray màng, Sting Krill vỏ giáp, Arc Eel tế bào điện, Lumen Jelly gel phát quang, Orebiter khoáng tinh, Needlefin gai, Prism Wisp không ghi, Shardbrood Hatchling vỏ giáp nhỏ. Đều bậc Thường hoặc Ít gặp, nên vẽ gọn, ít chi tiết.

### 3.6 Kiện (hộp, nhãn phẩm cấp), 29 món, MVP 9

Trong giờ giao thương đơn vị bán là thùng, 1 kiện bằng 2,5 thùng. Có 5 món không chia thùng, mỗi cái là một đơn vị: 3 Lồng sinh vật sống, Bản sao dữ liệu, Kiện tin mật (vat-pham.md:90). 24 kiện còn lại chia thùng.

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Kiện phế liệu (CGO-101, Scrap Crate) | Thường | kho | Đóng kiện phế liệu | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | MVP | 86 |
| Kiện cáp (CGO-102, Cable Crate) | Thường | kho | Đóng kiện cáp | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | MVP | 87 |
| Kiện quặng (CGO-103, Ore Crate) | Thường | kho | Đóng kiện quặng | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | MVP | 88 |
| Kiện băng (CGO-104, Ice Crate) | Thường | kho | Đóng kiện băng | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | MVP | 89 |
| Kiện mô sinh học (CGO-105, Biomass Crate) | Thường | kho | Đóng kiện mô sinh học | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | MVP | 90 |
| Kiện đồ Trái Đất (CGO-109, Earth Trinket Crate) | Ít gặp | kho | Đóng kiện đồ Trái Đất | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng. Tàu của người mê đồ Trái Đất hỏi | MVP | 91 |
| Kiện nước tinh khiết (CGO-113, Purified Water Crate) | Ít gặp | kho | Đóng kiện nước tinh khiết | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | MVP | 94 |
| Kiện đặc sản Vành đai ngoài (CGO-106, Near Specialty Crate) | Ít gặp | kho | Đóng kiện đặc sản Vành đai ngoài | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | MVP | 95 |
| Lồng sinh vật sống Vành đai ngoài (CGO-121, Near Live Cage) | Hiếm | kho | Đưa sinh vật sống cỡ S Vành đai ngoài vào lồng giao, Đưa sinh vật sống cỡ M Vành đai ngoài vào lồng giao | Bán theo thùng ở giờ giao thương. Một lồng là một đơn vị bán, không chia thùng. Mang nguyên lồng, nhớ loài để khớp đơn | MVP | 97 |
| Kiện cơ khí (CGO-111, Mechanical Crate) | Ít gặp | kho | Đóng kiện cơ khí | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 92 |
| Kiện điện tử (CGO-112, Electronics Crate) | Ít gặp | kho | Đóng kiện điện tử | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 93 |
| Kiện sản phẩm nuôi Vành đai ngoài (CGO-107, Near Farm Crate) | Ít gặp | kho | Đóng kiện sản phẩm nuôi Vành đai ngoài | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 96 |
| Kiện vật tư (CGO-141, Supply Crate) | Ít gặp | kho | Đóng kiện vật tư | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng (đồ chế) | Sau MVP | 98 |
| Bản sao dữ liệu (CGO-131, Data Copy) | Hiếm | kho | Sao bản dữ liệu | Bán nguyên cái ở giờ giao thương. Một cái là một đơn vị bán, không chia thùng. Sao từ vật kể chuyện loại dữ liệu, vật gốc ở lại | Sau MVP | 99 |
| Kiện hợp kim (CGO-211, Alloy Crate) | Ít gặp | kho | Đóng kiện hợp kim | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 100 |
| Kiện cảm biến (CGO-212, Sensor Crate) | Hiếm | kho | Đóng kiện cảm biến | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 101 |
| Kiện dung dịch lạnh (CGO-213, Coolant Crate) | Ít gặp | kho | Đóng kiện dung dịch lạnh | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 102 |
| Kiện đặc sản Vành đai trong (CGO-206, Mid Specialty Crate) | Hiếm | kho | Đóng kiện đặc sản Vành đai trong | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 103 |
| Kiện sản phẩm nuôi Vành đai trong (CGO-207, Mid Farm Crate) | Ít gặp | kho | Đóng kiện sản phẩm nuôi Vành đai trong | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 104 |
| Lồng sinh vật sống Vành đai trong (CGO-221, Mid Live Cage) | Hiếm | kho | Đưa sinh vật sống Vành đai trong vào lồng giao | Bán theo thùng ở giờ giao thương. Một lồng là một đơn vị bán, không chia thùng | Sau MVP | 105 |
| Kiện giáp (CGO-311, Armor Crate) | Hiếm | kho | Đóng kiện giáp | Đóng kiện tin mật, Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 106 |
| Kiện plasma (CGO-312, Plasma Crate) | Hiếm | kho | Đóng kiện plasma | Đóng kiện tin mật, Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 107 |
| Kiện lõi nguội (CGO-313, Cold Core Crate) | Hiếm | kho | Đóng kiện lõi nguội | Đóng kiện tin mật, Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 108 |
| Kiện đặc sản Vùng trung tâm (CGO-306, Far Specialty Crate) | Hiếm | kho | Đóng kiện đặc sản Vùng trung tâm | Đóng kiện tin mật, Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 109 |
| Kiện sản phẩm nuôi Vùng trung tâm (CGO-307, Far Farm Crate) | Hiếm | kho | Đóng kiện sản phẩm nuôi Vùng trung tâm | Đóng kiện tin mật, Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 110 |
| Lồng sinh vật sống Vùng trung tâm (CGO-321, Far Live Cage) | Hiếm | kho | Đưa sinh vật sống Vùng trung tâm vào lồng giao | Bán theo thùng ở giờ giao thương. Một lồng là một đơn vị bán, không chia thùng | Sau MVP | 111 |
| Kiện linh kiện Cradle (CGO-411, Cradle Parts Crate) | Hiếm | kho | Đóng kiện linh kiện Cradle | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 112 |
| Kiện tin mật (CGO-421, Dispatch Crate) | Hiếm | kho | Đóng kiện tin mật | Bán nguyên cái ở giờ giao thương. Một cái là một đơn vị bán, không chia thùng. Giao cho tàu của mạng lưới, giá trị bằng kiện vỏ bọc | Sau MVP | 113 |
| Kiện linh kiện Warden (CGO-511, Warden Parts Crate) | Hiếm | kho | Đóng kiện linh kiện Warden | Bán theo thùng ở giờ giao thương. 1 kiện = 2,5 thùng | Sau MVP | 114 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Kiện phế liệu (CGO-101) | Thùng gốc: hộp chữ nhật, nẹp góc, nhãn phẳng ở mặt trước | Màu thùng theo dải (Vành đai ngoài: kem và rỉ), glyph loại hàng đặt trên nhãn | Mẫu gốc cho 24 kiện chia thùng. Kiện thô để nhám, kiện tinh có nẹp kim loại gọn |
| Kiện cáp (CGO-102) | Thùng gốc, glyph cuộn cáp | Như trên | Không có |
| Kiện quặng (CGO-103) | Thùng gốc, glyph đá | Như trên | Không có |
| Kiện băng (CGO-104) | Thùng gốc, glyph khối băng | Như trên | Không có |
| Kiện mô sinh học (CGO-105) | Thùng gốc, glyph túi mô | Như trên | Không có |
| Kiện đồ Trái Đất (CGO-109) | Thùng gốc, glyph nhúm đồ vật | Như trên | Tikko gọi đồ Trái Đất nhiều gấp đôi hàng chợ (DECISIONS.md:291), nên glyph phải đọc nhanh |
| Kiện nước tinh khiết (CGO-113) | Thùng gốc, glyph khối nước | Như trên | Kiện duy nhất ở chương 1 phải chế trước (tram-va-cang.md:70) |
| Kiện đặc sản Vành đai ngoài (CGO-106) | Thùng gốc, glyph hạt ngọc hoặc mảnh đặc sản | Như trên | Nhận 1 trong 4 đặc sản MVP, nên glyph chung, không riêng loài |
| Lồng sinh vật sống Vành đai ngoài (CGO-121) | Lồng trong suốt có Driftlife nhỏ bên trong, nhãn loài, hiện sao | Khung lồng xám, ruột xanh ngọc | Không chia thùng (vat-pham.md:90) nên khung khác thùng thường. Tách rõ với Lồng mẫu TOL-501 |

Sau MVP: 1 hộp gốc dùng cho cả 24 kiện chia thùng, đổi glyph theo loại hàng và màu theo dải. Lồng sinh vật sống Vành đai trong và Vùng trung tâm cùng khung với Vành đai ngoài, đổi màu nhấn theo dải. Bản sao dữ liệu và Kiện tin mật cần khung riêng vì không chia thùng.

### 3.7 Vật liệu chế, 13 món, MVP 5

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Tấm thép nén (COM-101, Pressed Plate) | Thường | 1 | Ép tấm thép | Nạp Bình Oxy nhỏ, Trộn Keo vá, Đóng kiện cơ khí, Chế Máy quét xung, Chế Dùi xung, Chế Lồng mẫu, nâng cấp Bình Oxy bậc 1, nâng cấp Túi đồ bậc 1, nâng cấp Bộ đẩy bậc 1, ... | MVP | 63 |
| Dây dẫn bện (COM-102, Braided Conductor) | Thường | 1 | Bện dây dẫn | Quấn Lưới cuộn, Chế Phao kéo, Đóng kiện điện tử, Chế Súng lưới, Chế Máy quét xung, Chế Lồng mẫu, nâng cấp Túi đồ bậc 1, nâng cấp Dụng cụ khai thác bậc 2, ... | MVP | 64 |
| Thỏi sắt (COM-103, Iron Ingot) | Thường | 1 | Luyện thỏi sắt | Chế Phao kéo, Chế Súng lưới, Chế Súng gây mê, Chế Dùi xung, Chế Lồng mẫu, nâng cấp Bộ đẩy bậc 1, nâng cấp Dụng cụ khai thác bậc 2, nâng cấp Lao từ bậc 2, ... | MVP | 65 |
| Mạch phục hồi (COM-104, Restored Circuit) | Ít gặp | 1 | Phục hồi mạch | Chế mạch cảm biến, Lắp Cầu chì dự phòng, Chế Kim sinh thiết, Sao bản dữ liệu, Chế Súng lưới, Chế Súng gây mê, Chế Máy quét xung, Chế Dùi xung, Chế Máy cắt thân tàu, ... | MVP | 66 |
| Khối nước tinh khiết (COM-105, Purified Ice Block) | Thường | 1 | Lọc băng | Nạp Bình Oxy nhỏ, Chiết Ống gây mê, Chế Phao kéo, Chế Kim sinh thiết, Đóng kiện nước tinh khiết, Phân tích Driftmoth, Phân tích Sting Krill, Chế Súng gây mê, Chế Lồng mẫu, ... | MVP | 67 |
| Tấm hợp kim chịu nhiệt (COM-201, Heat Alloy Plate) | Ít gặp | 1 | Ép tấm hợp kim chịu nhiệt | Đóng kiện hợp kim, nâng cấp Bình Oxy bậc 2, nâng cấp Túi đồ bậc 2, nâng cấp Vỏ bộ đồ cấp 1 | Sau MVP | 68 |
| Thỏi cobalt (COM-202, Cobalt Ingot) | Ít gặp | 1 | Luyện thỏi cobalt | Nâng cấp Bộ đẩy bậc 2, nâng cấp Dụng cụ khai thác bậc 3, nâng cấp Lao từ bậc 3, nâng cấp Đai dụng cụ bậc 2 | Sau MVP | 69 |
| Mạch cảm biến (COM-203, Sensor Circuit) | Hiếm | 1 | Chế mạch cảm biến | Đóng kiện cảm biến, Ghép Lõi dẫn hướng rời bãi vỡ, nâng cấp Bộ đẩy bậc 2, nâng cấp Lao từ bậc 3, nâng cấp Vỏ bộ đồ cấp 2 | Sau MVP | 70 |
| Dung dịch lạnh (COM-204, Coolant) | Ít gặp | 1 | Pha dung dịch lạnh | Nạp lõi nguội, Đóng kiện dung dịch lạnh, nâng cấp Bình Oxy bậc 2, nâng cấp Vỏ bộ đồ cấp 1 | Sau MVP | 71 |
| Tấm giáp Warden (COM-301, Warden Armor Plate) | Hiếm | 1 | Ép tấm giáp Warden | Đóng kiện giáp, Chế Máy cắt thân tàu, nâng cấp Bình Oxy bậc 3, nâng cấp Túi đồ bậc 3, nâng cấp Vỏ bộ đồ cấp 2, nâng cấp Túi đồ bậc 4, nâng cấp Vỏ bộ đồ cấp 3 | Sau MVP | 72 |
| Phiến kính (COM-302, Glass Slab) | Hiếm | 1 | Mài phiến kính | Nâng cấp Bình Oxy bậc 3, nâng cấp Bộ đẩy bậc 3, nâng cấp Bình Oxy bậc 4, nâng cấp Vỏ bộ đồ cấp 3 | Sau MVP | 73 |
| Cuộn plasma (COM-303, Plasma Coil) | Hiếm | 1 | Ép cuộn plasma | Đóng kiện plasma, Chế Máy cắt thân tàu, nâng cấp Túi đồ bậc 3, nâng cấp Bình Oxy bậc 4, nâng cấp Túi đồ bậc 4 | Sau MVP | 74 |
| Lõi nguội nạp (COM-304, Charged Cold Core) | Hiếm | 1 | Nạp lõi nguội | Đóng kiện lõi nguội, nâng cấp Bộ đẩy bậc 3, nâng cấp Vỏ bộ đồ cấp 2, nâng cấp Bình Oxy bậc 4, nâng cấp Túi đồ bậc 4, nâng cấp Vỏ bộ đồ cấp 3 | Sau MVP | 75 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Tấm thép nén (COM-101) | Tấm chữ nhật dày xếp lớp | Xám thép lạnh, mép sáng | Mẫu gốc cho các tấm (hợp kim chịu nhiệt, giáp Warden) |
| Dây dẫn bện (COM-102) | Cuộn dây bện 3 sợi | Nâu đồng | Là Dây cáp đứt sau khi được bện: gọn hơn, sạch hơn |
| Thỏi sắt (COM-103) | Hai thỏi hình thang xếp chồng | Xám đen, mép sáng | Làm 1 hình, Thỏi cobalt chỉ đổi màu |
| Mạch phục hồi (COM-104) | Bo mạch nguyên vẹn, cùng hình Bo mạch cháy nhưng sạch, có đường mạch | Đồng và xám, 1 điểm sáng nhỏ | Mạch cảm biến sau này thêm mắt cảm biến |
| Khối nước tinh khiết (COM-105) | Khối băng vuông trong, 1 highlight | Xanh nhạt trong | Đối lập Băng nước đục: lọc xong thì trong |

Sau MVP, cặp đổi từ món MVP: Tấm hợp kim chịu nhiệt và Tấm giáp Warden từ Tấm thép nén (thêm chi tiết). Thỏi cobalt từ Thỏi sắt (đổi màu). Mạch cảm biến từ Mạch phục hồi (thêm mắt cảm biến). Dung dịch lạnh từ Khối nước tinh khiết (đổi màu và hình bình). Phiến kính, Cuộn plasma, Lõi nguội nạp là hình mới.

### 3.8 Vật tiêu hao, 7 món, MVP 2

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Bình Oxy nhỏ (CON-101, Spare Canister) | Ít gặp | 2 | Nạp Bình Oxy nhỏ | Đóng kiện vật tư, Dùng trong chuyến. Dùng trong chuyến: hồi 40 điểm Oxy (khoảng 12% bình bậc 0) cho chính người dùng, dùng 1,5 giây, chiếm túi, ... | MVP | 76 |
| Lưới cuộn (CON-102, Net Cartridge) | Thường | 1 | Quấn Lưới cuộn | Đóng kiện vật tư, Dùng với Súng lưới | MVP | 77 |
| Ống gây mê (CON-103, Sedative Ampoule) | Thường | 1 | Chiết Ống gây mê | Dùng với Súng gây mê | Sau MVP | 78 |
| Keo vá (CON-104, Sealant Patch) | Thường | 1 | Trộn Keo vá | Xử lý sự cố rò khí, 1 mỗi lần | Sau MVP | 79 |
| Cầu chì dự phòng (CON-105, Spare Fuse) | Ít gặp | 1 | Lắp Cầu chì dự phòng | Xử lý sự cố chập điện, 1 mỗi lần | Sau MVP | 80 |
| Phao kéo (CON-106, Tow Buoy) | Ít gặp | 1 | Chế Phao kéo | Gửi Driftlife cỡ M bất lực về kho | Sau MVP | 81 |
| Kim sinh thiết (CON-107, Biopsy Needle) | Ít gặp | 1 | Chế Kim sinh thiết | Lấy mẫu sinh thiết loài cỡ L | Sau MVP | 82 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Bình Oxy nhỏ (CON-101) | Bình trụ nhỏ có van và vạch Oxy | Thân xám, vạch Oxy cùng màu vạch Oxy trên HUD | Khối 2. Cùng ngôn ngữ bình Oxy ở icon trạng thái Oxy (Assets.tsv:59) |
| Lưới cuộn (CON-102) | Hộp trụ có lưới cuộn quanh, đọc như băng đạn | Xám nhạt, lưới trắng ấm | Mỗi mẻ ra 10 cái (Recipe.tsv:76), icon có số lượng |

Sau MVP: Ống gây mê, Keo vá, Cầu chì dự phòng, Phao kéo, Kim sinh thiết. Phao kéo có hiệu ứng riêng (bật đèn, kéo con vật bay về hướng trạm, có vệt, combat-driftlife.md:628). Kim sinh thiết dùng chung họ hình với Ống gây mê (đều là vật tiêm).

### 3.9 Thức ăn nuôi, 3 món, MVP 0

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Thức ăn nuôi Vành đai ngoài (FED-101, Near Feed) | Thường | 1 | Pha thức ăn nuôi Vành đai ngoài | Khoang sinh quyển, 1 mỗi con mỗi ngày | Sau MVP | 83 |
| Thức ăn nuôi Vành đai trong (FED-201, Mid Feed) | Thường | 1 | Pha thức ăn nuôi Vành đai trong | Khoang sinh quyển, 1 mỗi con mỗi ngày | Sau MVP | 84 |
| Thức ăn nuôi Vùng trung tâm (FED-301, Far Feed) | Thường | 1 | Pha thức ăn nuôi Vùng trung tâm | Khoang sinh quyển, 1 mỗi con mỗi ngày | Sau MVP | 85 |

**Gợi ý art.** Ba món Sau MVP, GTĐ thấp nhất game (0,8 đến 4,5), bậc Thường. Vẽ một hình viên hoặc gói thức ăn, đổi màu theo dải như Mô sinh học.

### 3.10 Linh kiện lõi, 5 món, MVP 1

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Van tiết lưu (ENG-101, Throttle Valve) | Hiếm | kho | Shop, mở ở Hạng cảng 3 | Lắp động cơ chính, giai đoạn 1 | MVP | 115 |
| Buồng đốt tái chế (ENG-102, Recycled Combustor) | Hiếm | kho | Shop | Lắp động cơ chính, giai đoạn 2 | Sau MVP | 116 |
| Cuộn ổn định từ (ENG-103, Magnetic Stabilizer) | Hiếm | kho | Shop | Lắp động cơ chính, giai đoạn 3 | Sau MVP | 117 |
| Bơm nhiên liệu Veyl (ENG-104, Veyl Fuel Pump) | Hiếm | kho | Shop | Lắp động cơ chính, giai đoạn 4 | Sau MVP | 118 |
| Lõi dẫn hướng rời bãi vỡ (ENG-105, Exit Guide Core) | Đặc biệt | kho | Ghép Lõi dẫn hướng rời bãi vỡ từ vật kể chuyện. Không mua được vì đường rời bãi vỡ không ai bán | Lắp động cơ chính, giai đoạn 5 | Sau MVP | 119 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Van tiết lưu (ENG-101) | Van tiết lưu: thân ống có vô lăng và cổ ống | Kim loại tối, 1 điểm nhấn nhỏ, viền Hiếm | Cơ khí hơn các linh kiện mạch |

Sau MVP: Buồng đốt tái chế, Cuộn ổn định từ, Bơm nhiên liệu Veyl, Lõi dẫn hướng rời bãi vỡ. Năm món là chuỗi lắp động cơ chính theo giai đoạn 1 đến 5, nên cùng họ cơ khí, giai đoạn sau tinh vi hơn. Lõi dẫn hướng rời bãi vỡ (Đặc biệt) là món cuối của game.

### 3.11 Bản thiết kế, 5 món, MVP 0

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Bản thiết kế Súng lưới bậc 2 (BPR-101, Net Gun Mk2 Blueprint) | Ít gặp | 0 | Phân tích Driftmoth (nghiên cứu mẫu sống Driftmoth) | Học để mở nâng cấp Súng lưới bậc 2 (vùng lưới rộng hơn, chỉ số ở tab Enemy) | Sau MVP | 120 |
| Bản thiết kế Súng gây mê (BPR-102, Tranq Gun Blueprint) | Ít gặp | 0 | Phân tích Sting Krill (nghiên cứu mẫu sống Sting Krill) | Học để mở Chế Súng gây mê | Sau MVP | 121 |
| Bản thiết kế Máy quét xung (BPR-103, Pulse Scanner Blueprint) | Ít gặp | 0 | Shop và hòm nhánh Seed Station thứ hai | Học để mở Chế Máy quét xung | Sau MVP | 122 |
| Bản thiết kế Máy cắt thân tàu (BPR-105, Hull Cutter Blueprint) | Hiếm | 0 | Hòm cố định trong khoang nghiên cứu Station Flint, mở sau boss Warden Reaper (chương 3), và Shop | Học để mở Chế Máy cắt thân tàu | Sau MVP | 123 |
| Bản thiết kế tiện ích cảng (BPR-106, Port Utility Blueprint) | Hiếm | 0 | Shop | Sửa khoang Bến 2, bến 3 và tiện ích cảng | Sau MVP | 124 |

**Gợi ý art.** Cả 5 món Sau MVP. Một khung bản vẽ chung, bên trong là hình dụng cụ thu nhỏ (Súng lưới, Súng gây mê, Máy quét xung, Máy cắt thân tàu). Bản thiết kế tiện ích cảng dùng hình bến. Vẽ sau khi xong các dụng cụ.

### 3.12 Vật nhiệm vụ, 6 món, MVP 1

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Mảnh lõi dẫn đường Cinder (STY-102, Cinder Nav Core Fragment) | Đặc biệt | 1 | Xác Seed Station Cinder | Vật liệu sửa khoang dẫn đường (chương 2), bị tiêu ở việc sửa đó, ghép đường đi | MVP | 126 |
| Mảnh lõi dẫn đường Wick (STY-103, Wick Nav Core Fragment) | Đặc biệt | 1 | Xác Seed Station Wick | Nộp ở khoang dẫn đường (Hoa tiêu), không tiêu vật, vào kho, ghép đường đi | Sau MVP | 127 |
| Mẫu mang dấu săn bắt Wardens (STY-301, Hunt-marked Sample) | Đặc biệt | 1 | Station Flint (chương 3) | Nộp ở phòng nghiên cứu (Nhà sinh học), không tiêu vật, vào kho, mở cú lật Driftlife | Sau MVP | 140 |
| Hộp ghi hành trình Cradle (STY-401, Cradle Flight Recorder) | Đặc biệt | 1 | Cradle Interior (chương 4) | Ghép Lõi dẫn hướng rời bãi vỡ, Nộp ở khoang dẫn đường. Ghép Lõi dẫn hướng rời bãi vỡ (bị tiêu ở đó, ... | Sau MVP | 141 |
| Bản đồ sao thật (STY-501, True Star Chart) | Đặc biệt | 1 | Data Core ở Warden Rig, mở sau boss Daskel (chương 5). Không rơi từ Daskel. Tọa độ hành tinh thật do Sevra trao là cảnh truyện, không có ID vật phẩm | Ghép Lõi dẫn hướng rời bãi vỡ (bị tiêu ở đó, sau cảnh Sevra trao tọa độ thật). Nộp ở khoang dẫn đường, không tiêu vật, vào kho | Sau MVP | 142 |
| Gói tin mật (STY-701, Sealed Dispatch) | Đặc biệt | 1 | Nhận ở khoang liên lạc từ mạng lưới, tối đa 1 gói mỗi ngày kể từ khi mốc nối tình báo mở (chương 4 đến 5). Không mua bán | Đóng kiện tin mật (bị tiêu khi đóng kiện). Mất khi rời phiên thì về lại khoang liên lạc | Sau MVP | 143 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Mảnh lõi dẫn đường Cinder (STY-102) | Mảnh vỡ của lõi dẫn đường, có vết mạch | Phát sáng nhẹ, viền Đặc biệt | Chiếm 1 Khối, bị tiêu ở việc sửa khoang dẫn đường. Phải nhận ra khác phế liệu thường |

Sau MVP: Mảnh lõi dẫn đường Wick cùng họ với Cinder. Mẫu mang dấu săn bắt Wardens, Hộp ghi hành trình Cradle, Bản đồ sao thật, Gói tin mật là hình riêng. Cả 6 món bậc Đặc biệt nên viền bậc không giúp phân biệt, hình phải tự đọc được.

### 3.13 Vật manh mối, 15 món, MVP 2

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Nhật ký trạm (STY-101, Station Log) | Đặc biệt | 0 | Mỗi xác Seed Station một bản | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi. Loại dữ liệu, sao được thành Bản sao dữ liệu | MVP | 125 |
| Bản tin trong máy liên lạc Cinder (STY-111, Cinder Comm Message) | Đặc biệt | 0 | Máy liên lạc xác Seed Station Cinder | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | MVP | 130 |
| Manh mối lõi dẫn đường Flint (STY-104, Flint Nav Core Clue) | Đặc biệt | 0 | Xác Seed Station Flint | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 128 |
| Manh mối lõi dẫn đường Cradle (STY-105, Cradle Nav Core Clue) | Đặc biệt | 0 | Cradle Interior | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 129 |
| Mảng vỏ thân Wick (STY-211, Wick Hull Panel) | Đặc biệt | 0 | Xác Seed Station Wick | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 131 |
| Sổ trực Lantern (STY-212, Lantern Watch Log) | Đặc biệt | 0 | Station Lantern | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 132 |
| Bản Lodestar Survey treo tường ở Lantern (STY-213, Lantern Lodestar Survey Copy) | Đặc biệt | 0 | Station Lantern | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 133 |
| Bản ghi chuyển tin The Lattice và sổ hải trình (STY-311, Lattice Relay Record) | Đặc biệt | 0 | Veyl Waypost | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 134 |
| Lời tuyên bố khu bảo hộ (STY-312, Protected Zone Declaration) | Đặc biệt | 0 | Veyl Waypost, khu Waypost Concourse | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 135 |
| Xác máy thu hoạch (STY-313, Harvester Wreck) | Đặc biệt | 0 | The Raft, kho của Elias | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 136 |
| Vết vũ khí trên vỏ Cradle (STY-411, Weapon Scars on Cradle Hull) | Đặc biệt | 0 | Bên trong và vỏ Cradle | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 137 |
| Hiến chương định cư United Accord (STY-412, United Accord Settlement Charter) | Đặc biệt | 0 | Bên trong Cradle | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 138 |
| Bản gốc Lodestar Survey (STY-414, Original Lodestar Survey) | Đặc biệt | 0 | Bên trong Cradle | Tự ghi vào Sổ tay, mở cảnh truyện, không chiếm túi | Sau MVP | 139 |
| Lệnh phục kích Cradle mang dấu Daskel (STY-502, Daskel-Marked Ambush Order) | Đặc biệt | 0 | Data Core ở Warden Rig, cùng chỗ Bản đồ sao thật, mở sau boss Daskel (chương 5). Không rơi từ Daskel | Tự ghi vào Sổ tay, mở cảnh truyện. Không sao thành Bản sao dữ liệu (Sao bản dữ liệu chỉ sao Nhật ký trạm và Hộp ghi hành trình Cradle) | Sau MVP | 144 |
| Thẻ tên buồng ngủ đông (STY-601, Cryo Pod Nameplate) | Đặc biệt | 0 | Xác Seed Station, mỗi buồng đã tắt một thẻ | Tự ghi vào Sổ tay, hiện trên tường khoang buồng ngủ đông (đổi hình trạm), không có công dụng chơi | Sau MVP | 145 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Nhật ký trạm (STY-101) | Thẻ dữ liệu hoặc cuốn nhật ký màn hình nhỏ | Dấu manh mối dùng chung, phát sáng nhẹ (Assets.tsv:64) | Loại dữ liệu, sao được thành Bản sao dữ liệu sau này |
| Bản tin trong máy liên lạc Cinder (STY-111) | Cùng khung manh mối, glyph sóng hoặc loa | Như trên | Không có |

Sau MVP: 13 món còn lại dùng chung khung manh mối (Assets.tsv:64: "phát sáng nhẹ, dấu riêng dùng chung cả game"), chỉ đổi glyph. Cả 15 món bậc Đặc biệt. Vì không chiếm túi và tự ghi vào Sổ tay, icon có thể chỉ cần ở Sổ tay (mục 7, dòng 16).

### 3.14 Vật kéo, 2 món, MVP 1

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Buồng ngủ đông (có người) (BNG-101, Cryo Pod) | Đặc biệt | kéo | Map nhánh xác Seed Station, người vớt | Đưa về trạm, mở người vớt và tính năng | MVP | 147 |
| Kén thoát hiểm của Ilsume (BNG-102, Ilsume Escape Pod) | Đặc biệt | kéo | Map nhánh Veyl Waypost, khu Waypost Outer Ring, cứu Sevra ở cuối chương 3 | Kéo tới The Hearth ở Veyl Waypost. Đưa về trạm qua cửa khí, sau đó kéo tới The Hearth ở Veyl Waypost. Không mở người vớt hay tính năng. Kén rơi thì nằm lại chỗ thả, ... | Sau MVP | 146 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Buồng ngủ đông (có người) (BNG-101) | Buồng ngủ đông hình trụ nằm, kính, có điểm nhịp tim | Thân xám xanh lạnh, nhịp tim phát sáng (Assets.tsv:46) | Prop lớn kéo bằng dây. Cần icon nhỏ cho màn chọn món giữ lại và bản đồ |

Sau MVP: Kén thoát hiểm của Ilsume là kén hình giọt, cùng cách vẽ dây kéo và nhịp phát sáng với Buồng ngủ đông, nhưng màu và dáng theo loài của Ilsume (Sennari, Assets.tsv:70).

### 3.15 Dụng cụ, 9 món, MVP 6

Dụng cụ không có dạng vật nhặt, không vào kho, mở khóa cho cả nhóm (vat-pham.md:41). ITEM LIST không ghi bậc hiếm cho dụng cụ.

| Tên GDD (ID, tên EN tạm) | Bậc | Khối | Nguồn nhận | Dùng để làm gì | Bản | Dòng |
|---|---|---|---|---|---|---|
| Dụng cụ khai thác (TOL-102, Mining Tool) | không ghi | - | Khởi đầu | Không tiêu, chọn mang theo ở trạm. Khoan khoáng và băng (độ cứng 1 đến 3), nạy hòm (cấp khóa 1 đến 3). Bậc thấp hơn độ cứng hoặc cấp khóa thì chậm gấp 4 | MVP | 148 |
| Lao từ (TOL-211, Mag Harpoon) | không ghi | - | Khởi đầu | Không tiêu, chọn mang theo ở trạm. Đòn tầm xa dùng cooldown. Chỉ số theo bậc ở tab Enemy | MVP | 149 |
| Dùi xung (TOL-201, Pulse Prod) | không ghi | - | Quest Kỹ sư, Chế Dùi xung | Không tiêu, chọn mang theo ở trạm. Làm choáng cận chiến, dùng cooldown. Chỉ số ở tab Enemy | MVP | 150 |
| Súng lưới (TOL-202, Net Gun) | không ghi | - | Quest Kỹ sư (chương 1), Chế Súng lưới | Không tiêu, chọn mang theo ở trạm. Bắt sống cỡ S vào Lồng mẫu, tốn Lưới cuộn. Chỉ số ở tab Enemy | MVP | 151 |
| Bộ kích nguồn (TOL-401, Power Primer) | không ghi | - | Chế ở Xưởng, là công thức đầu tiên sau khi vớt Kỹ sư, chỉ dùng tài nguyên thô | Không tiêu, không cần mang theo. Mở cửa khóa nguồn trong Station Cinder (lần vớt thứ hai). Cổng cứng, không có chế độ chậm. Không cần mang theo | MVP | 154 |
| Lồng mẫu (TOL-501, Specimen Cage) | không ghi | - | Quest Kỹ sư (chương 1), Chế Lồng mẫu | Không tiêu, chọn mang theo ở trạm. Kéo theo, chứa tối đa 3 mẫu sống cỡ S, mỗi người 1 lồng | MVP | 156 |
| Súng gây mê (TOL-203, Tranq Gun) | không ghi | - | Bản thiết kế Súng gây mê, Chế Súng gây mê | Không tiêu, chọn mang theo ở trạm. Gây mê, tốn Ống gây mê. Chỉ số ở tab Enemy | Sau MVP | 152 |
| Máy quét xung (TOL-301, Pulse Scanner) | không ghi | - | Bản thiết kế Máy quét xung, Chế Máy quét xung | Không tiêu, chọn mang theo ở trạm. Hiện điểm khai thác trong bán kính. Bậc 2 hiện hạng, bậc 3 hiện Driftlife. Bán kính ghi ở tab Zone và WIREFRAME | Sau MVP | 153 |
| Máy cắt thân tàu (TOL-402, Hull Cutter) | không ghi | - | Bản thiết kế Máy cắt thân tàu, Chế Máy cắt thân tàu | Không tiêu, không cần mang theo. Mở vách vào Cradle Interior (chương 4). Cổng cứng, không cần mang theo | Sau MVP | 155 |

**Gợi ý art**

| Món | Hình khối | Màu | Lưu ý |
|---|---|---|---|
| Dụng cụ khai thác (TOL-102) | Khoan cầm tay đầu nhọn | Xám thép, đầu khoan có điểm sáng | Tia khoan là VFX riêng (Assets.tsv:36) |
| Lao từ (TOL-211) | Súng bắn móc, ống nòng dài, đầu móc từ | Xám thép cộng 1 dải màu nhận diện | Cần hình dây căng và móc trúng (Assets.tsv:18) |
| Dùi xung (TOL-201) | Dùi hai chấu cận chiến | Xám, chấu có điểm xung | Cần trạng thái nóng sau 12 lần dùng (combat-driftlife.md:305) |
| Súng lưới (TOL-202) | Súng nòng rộng, hộp Lưới cuộn gắn bên | Xám, nòng sáng nhẹ | Cần hình co lại lúc bắt (Assets.tsv:23) |
| Bộ kích nguồn (TOL-401) | Bộ kích nguồn: thiết bị dạng chốt cắm nhỏ | Xám cộng 1 điểm sáng nhỏ | Không vào ô dụng cụ, không cần mang theo. Cần thêm hình cửa khóa nguồn D1 làm prop |
| Lồng mẫu (TOL-501) | Lồng kéo theo, mở được, 3 ngăn | Khung xám, ruột xanh ngọc khi có mẫu | Khác Lồng sinh vật sống CGO-121 về silhouette: lồng kéo có dây, không phải hộp giao |

Sau MVP: Súng gây mê cùng họ với Súng lưới (đổi nòng và màu). Máy quét xung là hình mới. Máy cắt thân tàu cùng họ với Bộ kích nguồn (cùng là chìa mở lối). Dụng cụ có bậc 1 đến 3 (vat-pham.md:72), nên khung dụng cụ có thể dùng số vạch bậc thay cho bậc hiếm.

## 4. Bậc hiếm

### 4.1 GDD ghi

| Nội dung | Ghi gì | Ở đâu |
|---|---|---|
| Số bậc và tên | 4 bậc: Thường, Ít gặp, Hiếm, Đặc biệt | vat-pham.md:55 (luật S5) |
| Mật độ giá trị | Tăng theo bậc để món hiếm đáng chỗ trong túi | vat-pham.md:55, 188 |
| Hiển thị trên map | Biểu tượng theo nhóm, màu theo độ hiếm | vat-pham.md:161 |
| Hiển thị trong game | Màu viền và hình dạng biểu tượng khác nhau, không chỉ dựa vào màu (cho người mù màu). Nhạc nhặt tăng cao độ theo bậc. Chú giải trong kho | vat-pham.md:605 |
| Yêu cầu art | Ký hiệu 4 bậc hiếm: mỗi bậc khác màu, viền và hình | Assets.tsv:35 |
| Màu đề xuất | Xám `#A7B0BA`, lục `#45C46A`, lam `#4FA3FF`, tím `#C77DFF`. Mỗi bậc thêm một kiểu viền và hình riêng. Mới là đề xuất, chưa chốt | cau-truc-bang-mau.md:34 |
| Viền vật nhặt được | Trắng ấm `#FFF4D6`. Đề xuất, chưa chốt | cau-truc-bang-mau.md:33 |
| Màu không dùng cho bậc hiếm | Vàng hổ phách (báo đòn thường) bị cấm dùng cho bậc hiếm. Đỏ là nguy hiểm, xanh dương là choáng | cau-truc-bang-mau.md:11-15 |

Số món theo bậc (đếm bằng script):

| Bậc | MVP | Sau MVP | Mật độ GTĐ mỗi Khối (vat-pham.md:188) | Loại vật phẩm gặp ở bậc này |
|---|---|---|---|---|
| Thường | 15 | 9 | 1,0 đến 1,5 | Phế liệu, Khoáng, Băng, Mẫu, Sản phẩm nuôi, Vật liệu chế, Vật tiêu hao, Thức ăn nuôi, Kiện |
| Ít gặp | 14 | 28 | 2,5 đến 5,0 | Linh kiện, Phế liệu, Khoáng, Băng, Mẫu, Mẫu sống, Sản phẩm nuôi, Vật liệu chế, Vật tiêu hao, Kiện, Bản thiết kế |
| Hiếm | 2 | 49 | 7 đến 20 | Linh kiện, Phế liệu, Khoáng, Băng, Mẫu, Mẫu sinh thiết, Mẫu sống, Vật liệu chế, Kiện, Linh kiện lõi, Bản thiết kế |
| Đặc biệt | 6 | 23 | từ 12 | Linh kiện, Mẫu, Linh kiện lõi, Vật manh mối, Vật nhiệm vụ, Vật kéo |
| Không ghi bậc | 6 | 3 | - | Dụng cụ (9 món, ITEM LIST dòng 148 đến 156) |

Món MVP theo bậc, để biết cần mẫu gì ngay:

| Bậc | Món MVP |
|---|---|
| Thường | Mảnh vỏ Cradle, Dây cáp đứt, Quặng sắt thiên thạch, Băng nước đục, Mô sinh học Vành đai ngoài, Tấm thép nén, Dây dẫn bện, Thỏi sắt, Khối nước tinh khiết, Lưới cuộn, Kiện phế liệu, Kiện cáp, Kiện quặng, Kiện băng, Kiện mô sinh học |
| Ít gặp | Bo mạch cháy, Đồ Trái Đất vụn, Đặc sản Driftmoth, Đặc sản Skitter Ray, Đặc sản Sting Krill, Đặc sản Arc Eel, Mẫu sống Driftmoth, Mẫu sống Skitter Ray, Mẫu sống Sting Krill, Mạch phục hồi, Bình Oxy nhỏ, Kiện đồ Trái Đất, Kiện nước tinh khiết, Kiện đặc sản Vành đai ngoài |
| Hiếm | Lồng sinh vật sống Vành đai ngoài, Van tiết lưu |
| Đặc biệt | Hạch thủ lĩnh Vành đai ngoài, Mẫu boss Vành đai ngoài, Nhật ký trạm, Mảnh lõi dẫn đường Cinder, Bản tin trong máy liên lạc Cinder, Buồng ngủ đông (có người) |

Ghi chú: bậc Hiếm ở MVP chỉ có 2 món (Lồng sinh vật sống Vành đai ngoài và Van tiết lưu), nên khung Hiếm xuất hiện ít ở MVP nhưng chiếm 49 món Sau MVP. Bậc Đặc biệt toàn là vật truyện, boss, vật kéo, Linh kiện Cradle và Lõi dẫn hướng (không có tài nguyên thường nào ở bậc này). Cả 21 vật manh mối và vật nhiệm vụ cùng bậc Đặc biệt.

### 4.2 Gợi ý art

Phân biệt bằng ba kênh cùng lúc để không phụ thuộc màu:

| Bậc | Màu viền | Kiểu viền | Dấu bậc (số vạch ngắn ở góc dưới) |
|---|---|---|---|
| Thường | Xám `#A7B0BA` | Một nét mảnh | 1 vạch |
| Ít gặp | Lục `#45C46A` | Một nét dày hơn | 2 vạch |
| Hiếm | Lam `#4FA3FF` | Hai nét song song | 3 vạch |
| Đặc biệt | Tím `#C77DFF` | Hai nét và bốn góc nhô ra như mũi nhọn | 4 vạch |

Lưu ý khi vẽ:

- Không dùng tròn, tam giác, vuông, thoi làm dấu bậc, vì 4 hình này đã là hình slot đồng đội (Assets.tsv:57). Vạch đếm và kiểu viền không đụng slot.
- Chất lượng 1 đến 3 sao của mẫu và kiện sinh học (vat-pham.md:62) là trục khác với bậc hiếm. Để sao ở chỗ khác với dấu bậc (ví dụ góc trên), vẽ trắng ấm, không dùng vàng hổ phách.
- Hiếm `#4FA3FF` gần Slot 2 lam ngọc `#1FB5D6` (lệch hue 21 độ, độ sáng gần bằng nhau, số do phiên này tính bằng script) và sát màu choáng `#3D7BFF` (lệch 9 độ). Nếu icon bậc Hiếm đặt cạnh nhân vật Jonas hoặc vòng choáng thì cần thử lại. Vì dấu bậc có thêm vạch và kiểu viền, rủi ro chấp nhận được.
- Ít gặp `#45C46A` cách lục acid `#7CFC3A` của The Wardens 38 độ hue. Các món Warden Sau MVP (Hợp kim, Linh kiện, Kiện Warden) dùng tím đêm và xanh tím làm chủ đạo, lục acid chỉ nhấn nhỏ, để không lẫn viền Ít gặp.
- Bo mạch cháy (Ít gặp) không nên dùng mạch in xanh lá, vì trùng màu viền Ít gặp. Dùng đồng và xám.
- Ngoài không gian, vật nhặt được có viền trắng ấm cố định (cau-truc-bang-mau.md:33), còn GDD nói màu theo độ hiếm (vat-pham.md:161). Gợi ý để cả hai cùng đúng: viền trắng ấm giữ nguyên, thêm một chấm hoặc vòng sáng nhỏ mang màu bậc. Cần chốt (mục 7, dòng 3).
- Dụng cụ không có bậc hiếm. Dùng số vạch bậc dụng cụ (1 đến 3) hoặc không dùng khung.

## 5. Vật phẩm cần cả prop trong cảnh lẫn icon

Bảng chia cột GDD ghi và cột gợi ý art. Cột trạng thái chỉ liệt kê trạng thái GDD nhắc, trạng thái thêm nằm riêng ở cột gợi ý.

| Vật | Prop trong cảnh (GDD ghi) | Trạng thái cần vẽ (GDD ghi) | Gợi ý art thêm |
|---|---|---|---|
| Điểm khai thác (14, MVP 7): Mảnh vỡ trôi, Mạch quặng sắt, Khối băng trôi, Hòm kỹ thuật vỡ, Tấm vỏ lớn, Hòm kỹ thuật Seed, Kho hàng Seed | Có. Các điểm này là prop, ngoài ITEM LIST (Salvage.tsv) | Nguyên vẹn (biểu tượng theo nhóm, vat-pham.md:161). Đang khai thác: thanh tiến độ, tia khoan, mảnh vụn bay, rung nhẹ (:599, :614). Cổng mềm: tiến độ chậm, biểu tượng khóa nửa mở (:600). Xong: hiệu ứng 0,2 giây (:615), điểm biến mất trong chuyến (:52) | Trạng thái "đã có người giữ" (:56: người sau không thấy tương tác). Mảnh vỡ trôi và Khối băng trôi có tên "trôi" nên gợi ý lắc nhẹ. Tấm vỏ lớn quay bảng 3 lần nên vẽ lớn |
| Vật nhặt được (thả xuống hoặc Driftlife rơi), mọi RES, SMP | Có. Vật nổi nhẹ trong chân không (vat-pham.md:162) | Nổi, tồn tại 30 giây (:162), bay vào người khi nhặt, số đếm cộng lên HUD (:598), nguyên liệu trôi ra có viền sáng khi hạ (combat-driftlife.md:629) | Dùng lại chính icon thu nhỏ làm sprite nhặt. Thêm trạng thái mờ dần ở giây cuối (GDD không ghi hiệu ứng hết hạn) |
| Lồng mẫu (TOL-501) và mẫu sống (LIV) | Có. Lồng kéo theo, mở ra khi bắt con đầu tiên, tối đa 3 con cỡ S (combat-driftlife.md:148) | Đóng (chưa có mẫu), mở khi bắt, chứa 1 đến 3 con, hiện số sao khi bắt (:627), lớp kéo Nhẹ không làm chậm (nguoi-choi.md:70) | Cắt sprite Driftlife (Assets.tsv:11-13) làm hình trong lồng |
| Buồng ngủ đông (BNG-101), Kén thoát hiểm (BNG-102, Sau MVP) | Có. Vật kéo lớp Nặng, hệ số 0,50, không Lướt được (nguoi-choi.md:72) | Dây kéo, buồng phát sáng nhịp tim (Assets.tsv:46). Rơi thì nằm lại chỗ thả (vat-pham.md:37) | Hai trạng thái: ở xác Seed Station (chưa kéo) và đang kéo |
| Vật nhiệm vụ và manh mối (21 món) | Có, nhặt trong map nhánh (vat-pham.md:34-35) | Phát sáng nhẹ, dấu riêng dùng chung (Assets.tsv:64). Manh mối tự ghi Sổ tay, không chiếm túi | Hai trạng thái: chưa nhặt (phát sáng) và đã nhặt (biến mất khỏi cảnh) |
| Thùng ở giờ giao thương, Lồng sinh vật sống | Có, chỉ trạm và cảng (tram-va-cang.md:507-513) | Xếp ra quầy theo màu loại hàng trong 1 giây, đang cầm (1 thùng mỗi lần), trượt vào khoang tàu khi giao đúng, bật nhẹ về tay khi sai cửa neo, nhãn "đặt trước", viền và số theo cửa neo 1 đến 3 (Assets.tsv:34, ux-ui.md:73) | Thùng chung 1 cỡ (Assets.tsv:34), nên glyph loại hàng phải đọc nhanh ở cỡ nhỏ |
| Dụng cụ cầm tay (6 món MVP) | Có, nằm trên người chơi (Assets.tsv:7: clip "Khai thác", "Dùng dụng cụ hạ", "Dùng dụng cụ bắt") | Dụng cụ khai thác: tia khoan. Lao từ: hitstop 3 khung, tia lửa, dây căng (combat-driftlife.md:624). Dùi xung: nón 60 độ, nóng sau 12 lần dùng (:305). Súng lưới: co lại khi bắt, vùng nổ bán kính 1,5 u (:147, :627). Bộ kích nguồn: mở cửa D1 khóa nguồn. Lồng mẫu: xem hàng trên | GDD chưa nói dụng cụ vẽ liền trong clip hay là sprite rời (mục 7, dòng 17) |
| Bình Oxy nhỏ (CON-101) | Có lúc dùng | Nâng bình lên cổ, thanh Oxy dâng, hiện "Còn hồi n" (nguoi-choi.md:387, Assets.tsv:28) | Prop bình trên tay cùng hình icon |
| Hạch thủ lĩnh và Mẫu boss Vành đai ngoài (SMP-191, 192) | Có, rơi từ Scrapmaw (vat-pham.md:63) | Nguyên liệu trôi ra có viền sáng | Rơi khi hạ khác rơi khi xua đi: mẫu boss là vật thay được cho hạch |
| Xưởng chế và Thông dịch viên đóng thùng | Có, ở trạm (Assets.tsv:37) | Máy ép, lò, hàng đợi, hộp gấp lại hàng loạt | Dùng lại icon COM làm chip hàng đợi |
| Phao kéo, Kim sinh thiết (Sau MVP) | Có | Phao bật đèn, kéo con vật bay về hướng trạm, có vệt (combat-driftlife.md:628) | Làm sau, khi vẽ Driftlife cỡ M |

## 6. Đề xuất thứ tự vẽ

### 6.1 Việc làm trước icon

1. Bốn khung bậc hiếm (mục 4.2) và viền nhặt được trắng ấm. Mọi icon sau này đặt vào khung này.
2. Dấu sao 1 đến 3 và dấu manh mối dùng chung.
3. Khung thùng 1 cỡ cho giờ giao thương (Assets.tsv:34) kèm viền theo cửa neo.

### 6.2 12 icon mẫu theo README

README yêu cầu 2 icon mẫu mỗi nhóm trong 6 nhóm (`art/C/09-icon/README.md`:8). 12 món gợi ý dưới đây phủ đủ 4 bậc hiếm, có cả món góc cạnh lẫn bo tròn. Ba món đầu của các nhóm phế liệu, khoáng, linh kiện (Mảnh vỏ Cradle, Quặng sắt thiên thạch, Bo mạch cháy) cũng là 3 nhóm mà task style frame Vành đai ngoài đang cần cho "3 món đồ nhặt" (`art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` dòng 98), nên vẽ một lần dùng hai nơi.

| Nhóm | Icon thứ nhất | Icon thứ hai | Lý do |
|---|---|---|---|
| Phế liệu | Mảnh vỏ Cradle (Thường) | Đồ Trái Đất vụn (Ít gặp) | Thử silhouette góc cạnh và bo tròn |
| Khoáng | Quặng sắt thiên thạch (Thường) | Quặng cobalt (Ít gặp, Sau MVP) | Nhóm chỉ có 1 món MVP, món thứ hai để thử đổi bậc |
| Băng | Băng nước đục (Thường) | Băng tinh (Ít gặp, Sau MVP) | Thử độ trong |
| Linh kiện | Bo mạch cháy (Ít gặp) | Lõi cảm biến (Hiếm, Sau MVP) | Có bậc Hiếm cho nhóm này |
| Mẫu | Mô sinh học Vành đai ngoài (Thường) | Hạch thủ lĩnh Vành đai ngoài (Đặc biệt) | Bậc thấp nhất và cao nhất của nhóm MVP |
| Kiện | Kiện phế liệu (Thường) | Lồng sinh vật sống Vành đai ngoài (Hiếm) | Hộp gốc và khung không chia thùng |

Trong 12 món này có 9 món MVP và 3 món Sau MVP (Quặng cobalt, Băng tinh, Lõi cảm biến).

### 6.3 Hoàn thành 43 icon MVP

Thứ tự theo Priority tab Assets (Highest cho phế liệu, khoáng, mẫu, High cho băng, linh kiện, kiện). Còn lại 34 món sau khi trừ 9 món MVP ở 6.2:

| Bước | Vẽ gì | Số món | Cách làm nhanh |
|---|---|---|---|
| 1 | Phế liệu và linh kiện còn lại (Dây cáp đứt) | 1 | Theo mẫu 6.2 |
| 2 | Mẫu MVP: 4 đặc sản, Mẫu boss, 3 mẫu sống | 8 | Mẫu sống cắt từ sprite Driftlife |
| 3 | Vật liệu chế (5) và vật tiêu hao (2) | 7 | Theo họ ở mục 3.7 và 3.8 |
| 4 | Kiện còn lại | 7 | Một hộp gốc, đổi glyph |
| 5 | Linh kiện lõi, manh mối, vật nhiệm vụ, vật kéo | 5 | Manh mối dùng chung khung |
| 6 | Dụng cụ | 6 | Mỗi món một silhouette riêng |

Tổng bước 1 đến 6 là 34 món, cộng 9 món ở 6.2 là 43 món MVP.

### 6.4 Sau MVP: món nào đổi từ món khác

| Món gốc | Món đổi từ nó | Cách |
|---|---|---|
| Mô sinh học Vành đai ngoài | Mô sinh học Vành đai trong, Vùng trung tâm | Đổi màu theo dải |
| Thức ăn nuôi Vành đai ngoài | Thức ăn nuôi Vành đai trong, Vùng trung tâm | Đổi màu theo dải |
| Mảnh vỏ Cradle | Hợp kim nóng chảy, Hợp kim Warden | Đổi màu và bề mặt |
| Quặng sắt thiên thạch | Quặng cobalt | Đổi màu, thêm tinh thể |
| Băng nước đục | Băng tinh, Băng plasma | Đổi độ trong, thêm lõi sáng |
| Bo mạch cháy | Lõi cảm biến | Thêm mắt cảm biến |
| Tấm thép nén | Tấm hợp kim chịu nhiệt, Tấm giáp Warden | Thêm chi tiết |
| Thỏi sắt | Thỏi cobalt | Đổi màu |
| Mạch phục hồi | Mạch cảm biến | Thêm mắt cảm biến |
| Khối nước tinh khiết | Dung dịch lạnh | Đổi màu và hình |
| Kiện phế liệu (hộp gốc) | 23 kiện chia thùng còn lại | Đổi glyph và màu dải |
| Lồng sinh vật sống Vành đai ngoài | 2 lồng Vành đai trong và Vùng trung tâm | Đổi màu nhấn |
| Súng lưới | Súng gây mê | Đổi nòng và màu |
| Bộ kích nguồn | Máy cắt thân tàu | Cùng họ chìa |
| Mẫu sinh thiết (hình ống) | 3 mẫu sinh thiết còn lại | Đổi màu theo loài |
| Khung manh mối | 13 manh mối Sau MVP | Đổi glyph |

Mỗi món một hình riêng, không đổi màu được: 10 đặc sản loài Sau MVP, Linh kiện Warden, Linh kiện Cradle, 4 Linh kiện lõi Sau MVP, 5 vật nhiệm vụ Sau MVP, Kính nebula, Phiến kính, Cuộn plasma, Lõi nguội nạp, Máy quét xung.

## 7. Chỗ GDD còn trống hoặc mâu thuẫn

| # | Vấn đề | File và dòng | Ảnh hưởng với art | Ai quyết |
|---|---|---|---|---|
| 1 | README, Assets và vat-pham chỉ nói 6 nhóm hình khối. ITEM LIST có 15 nhóm, 65 món (18 món MVP) chưa có quy tắc | `art/C/09-icon/README.md`:3, :7. vat-pham.md:609. Assets.tsv:29 ("MVP cần 43 icon cho 6 nhóm") | Phải thêm quy tắc cho 9 nhóm trước khi vẽ hàng loạt | Artist đề xuất, GDM chốt |
| 2 | Hai trục chất lượng: bậc hiếm (4) và sao (1 đến 3). GDD ghi sao cho mẫu sống, mẫu hạ, mẫu sinh thiết, phẩm cấp kiện sinh học và lồng. Không ghi icon hiện sao ra sao | vat-pham.md:62. README.md:7 ("nhãn phẩm cấp"). Assets.tsv:34 | Phải chọn chỗ và hình cho dấu sao, tách khỏi dấu bậc | GDM với gd-ux |
| 3 | GDD nói màu theo độ hiếm trên map, art nói vật nhặt được viền trắng ấm cố định, bậc hiếm chỉ ở icon và kho | vat-pham.md:161. cau-truc-bang-mau.md:16, :33, :52 | Chưa biết vật nhặt ngoài không gian có mang màu bậc không | Lead hoặc GDM |
| 4 | Yêu cầu "hình dạng khác nhau" cho 4 bậc, nhưng 4 hình cơ bản (tròn, tam giác, vuông, thoi) đã dành cho slot đồng đội | vat-pham.md:605. Assets.tsv:57 | Dấu bậc phải dùng kênh khác (đề xuất vạch đếm và kiểu viền, mục 4.2) | Artist |
| 5 | Dụng cụ (9 món) không có bậc hiếm trong ITEM LIST, mật độ GTĐ chỉ định nghĩa cho tài nguyên thô và mẫu, nhưng vat-pham.md yêu cầu icon cho mọi ID | ITEM LIST.tsv:148-156. vat-pham.md:188, :609 | Khung nào cho dụng cụ | GDM |
| 6 | 21 nâng cấp (6 MVP) không có dòng ITEM LIST nhưng UI nâng cấp cần icon theo 5 trục (Bình Oxy, Túi đồ, Bộ đẩy, Vỏ bộ đồ, Đai dụng cụ) cộng dụng cụ. Assets.tsv không có dòng icon nâng cấp (dòng 6 và 72 là mảnh bộ đồ trên nhân vật) | vat-pham.md:41, :287-311. Assets.tsv:6, :72 | Số icon thật vượt 155 | GDM thêm dòng Assets |
| 7 | ITEM LIST không có cột ID. ID chỉ có ở khối sinh tự động trong vat-pham.md, khối đó sinh từ `sim/vat-pham.mjs`, không từ tab | ITEM LIST.tsv:1. vat-pham.md:9, :274-282, :388-533 | Artist đặt tên file theo ID phải ghép qua tên VI | GDM thêm cột ID |
| 8 | vat-pham.md ghi COM nhặt được trong hòm Seed, nhưng bảng rơi của hòm Seed chỉ có RES | vat-pham.md:39 so với :258, :259. Salvage.tsv:46-49, :56-58 | Vật liệu chế chỉ cần icon, không cần sprite nhặt (file này đã giả định như vậy) | gd-items |
| 9 | Phiên bản "MVP một phần" cho Hòm kỹ thuật Seed và Kho hàng Seed, trong khi các tab khác chỉ MVP hoặc Sau MVP | Salvage.tsv:41-59 | Cả hai là prop MVP ở Station Cinder (3 hòm, 1 kho hàng) | gd-items |
| 10 | ITEM LIST ghi dải "Cradle" cho 11 món, nhưng vat-pham.md coi Cradle là tài nguyên nằm trong Vùng trung tâm, và bảng màu theo vùng không có Cradle | ITEM LIST.tsv:17, :112, :119, :129, :137-139, :141, :142, :144, :155. vat-pham.md:51. cau-truc-bang-mau.md:63-71 | Màu nền và LUT cho icon Cradle chưa có | GDM với gd-world |
| 11 | Tên nhóm hàng cảng lệch tên kiện: tram-va-cang.md ghi "Kiện khoáng", "Kiện mẫu Driftlife", ITEM LIST ghi "Kiện quặng", "Kiện mô sinh học". Wireframe dùng "Thùng quặng" | tram-va-cang.md:69, :72. ITEM LIST.tsv:88, :90. ux-ui.md:333 | Glyph và nhãn thùng phải theo một tên. File này theo ITEM LIST | gd-quan |
| 12 | Kiện (kho) và thùng (giờ giao thương) có cùng hình hay khác không? 1 kiện bằng 2,5 thùng, nhưng GDD không ghi kiện trong kho hiện ra sao | vat-pham.md:90. Assets.tsv:34. ux-ui.md:262 | Cần 1 hay 2 bộ hình hộp | gd-ux |
| 13 | Hai món tên gần nhau: Lồng mẫu (TOL-501, dụng cụ kéo theo) và Lồng sinh vật sống (CGO-121, kiện giao). Công thức còn gọi "lồng giao" | ITEM LIST.tsv:97, :156. Recipe.tsv:183 | Dễ vẽ nhầm, phải khác silhouette | Artist |
| 14 | Yêu cầu "icon vector" nhưng định hướng art là nét ngoài dày, mỗi vật 2 đến 3 tông, tránh vụn. Chưa ghi cỡ hiển thị của icon | vat-pham.md:609. Assets.tsv:29-34. dinh-huong-art.md:20-29 | Chưa chốt vector sạch hay vẽ tay, và cỡ pixel | Artist với Lead |
| 15 | GDD không mô tả hình của đặc sản. Chỉ có gợi ý rải rác ở cột "Lý do hạ" và "Lý do bắt sống". Driftmoth không có gợi ý nào | combat-driftlife.md:370-384 | Artist tự chọn hình cho 14 đặc sản | gd-combat |
| 16 | Vật manh mối và vật nhiệm vụ (21 món, đều Đặc biệt): GDD chỉ ghi "dấu riêng dùng chung". Không rõ Sổ tay hiện icon riêng từng món hay chỉ dấu chung | Assets.tsv:64. vat-pham.md:34-35 | Số icon cần vẽ cho nhóm này là 2 đến 21 tùy quyết định | gd-ux |
| 17 | Dụng cụ cầm tay: Assets.tsv có clip "Khai thác", "Dùng dụng cụ hạ", "Dùng dụng cụ bắt" nhưng không nói dụng cụ vẽ liền trong clip hay là sprite rời gắn vào rig | Assets.tsv:7 | Số bộ hình dụng cụ tăng hay không | gd-character |

## Phụ lục: cách đếm

Chạy từ gốc repo, in số món theo loại và phiên bản, và tổng:

```js
import fs from 'fs'
const rows = fs.readFileSync('projects/game-moi/gdd/sheet/ITEM LIST.tsv', 'utf8').split('\n').slice(1).filter(Boolean).map(l => l.split('\t'))
const c = {}
for (const r of rows) {
  c[r[2]] ??= [0, 0]
  c[r[2]][r[6].trim() === 'MVP' ? 0 : 1]++
}
console.log(c, rows.length)
```

Kết quả lúc viết: 155 dòng, 24 loại, MVP 43, Sau MVP 112. ITEM LIST không có ô nhiều dòng nên tách theo dòng là đủ. Các số 90 và 65 ở mục 2.2 là tổng các loại thuộc 6 nhóm có quy tắc và 9 nhóm chưa có, tính bằng cùng script đó.
