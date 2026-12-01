# Vũ khí, dụng cụ, thiết bị: danh sách cho art

Ngày 2026-11-27. Tài liệu tra cứu để vẽ, không phải luật, không thay GDD.

**Kết luận:** GDD có **13 món** thuộc phần này (9 dụng cụ cộng 4 vật tiêu hao dùng cùng dụng cụ). **MVP 7 món**, trong đó chỉ **4 món cầm trên tay** (Dụng cụ khai thác, Lao từ, Dùi xung, Súng lưới) với **6 bậc có hình**. Hai món MVP khác không cầm tay: Lồng mẫu kéo theo người, Bộ kích nguồn là chìa không mang theo. Lưới cuộn chỉ hiện như hộp đạn trên Súng lưới. GDD không có món nào gọi là "vũ khí": người chơi là người sống sót dùng dụng cụ cứu hộ (`combat-driftlife.md`:649).

## Cách đọc

| Ký hiệu | Nghĩa |
|---|---|
| GDD ghi | Chép hoặc tóm đúng điều GDD đã viết, có nguồn `file:dòng` |
| Gợi ý art | Đề xuất của người soạn, GDD chưa ghi. Artist tự quyết, Lead duyệt |
| Đường dẫn | Tính từ `projects/game-moi/gdd/`. `HT` là `he-thong/`, `SH` là `sheet/` |
| Số đếm | Lấy từ `node art/C/11-vu-khi-trang-bi/dem-mon.mjs` chạy ở gốc repo |
| Tên EN | Tên tạm trong `HT/vat-pham.md`, chỉ để đặt tên file |

## 1. Danh sách (GDD ghi)

| Tên GDD (ID, tên EN) | Nhóm (Type) | Chức năng | Bậc | Mở ở | Nhãn | Nguồn |
|---|---|---|---|---|---|---|
| Dụng cụ khai thác (TOL-102, Mining Tool) | Dụng cụ (Khai thác) | Khoan khoáng và băng (độ cứng 1 đến 3), nạy hòm (cấp khóa 1 đến 3). Bậc thấp hơn độ cứng thì chậm gấp 4. Đã gộp dụng cụ nạy cũ (TOL-101) vào món này | 1, 2, 3 | Chương 1, có từ đầu (ô 1 bộ khởi điểm) | MVP | `SH/ITEM LIST.tsv`:148, `HT/nguoi-choi.md`:151, `HT/vat-pham.md`:691 |
| Lao từ (TOL-211, Mag Harpoon) | Dụng cụ (Hạ) | 10 sát thương, nhịp 0,8 s, tầm 8 u. Trúng con cỡ S hoặc vật thì móc dây, giữ để kéo về phía mình. Trúng đồng đội thì kéo đồng đội, không trừ Oxy | 1, 2, 3 | Chương 1, có từ đầu (ô 2 bộ khởi điểm) | MVP | `SH/ITEM LIST.tsv`:149, `HT/combat-driftlife.md`:302, :117 |
| Dùi xung (TOL-201, Pulse Prod) | Dụng cụ (Choáng) | 0 sát thương, 20 điểm Choáng, nón 60 độ trước mặt, tầm 2,5 u. Nhịp 0,5 s, nóng sau 12 lần liên tiếp thì nghỉ 4 s | 1 | Chương 1, quest Kỹ sư | MVP | `SH/ITEM LIST.tsv`:150, `HT/combat-driftlife.md`:305 |
| Súng lưới (TOL-202, Net Gun) | Dụng cụ (Bắt sống) | Bắt tối đa 3 con cỡ S trong vùng nổ bán kính 1,5 u, tầm 7 u, nạp lại 3 s, tốn 1 Lưới cuộn mỗi phát. Trúng con cỡ M trở lên thì quấn 2 s, không bắt | 1, 2 | Chương 1, quest Kỹ sư | MVP | `SH/ITEM LIST.tsv`:151, `HT/combat-driftlife.md`:306, :147 |
| Lồng mẫu (TOL-501, Specimen Cage) | Dụng cụ (Chứa) | Mở ra khi bắt con đầu tiên, chứa tối đa 3 con cỡ S, người bắt kéo theo (vật kéo lớp Nhẹ, không làm chậm). Mỗi người 1 lồng. Không chiếm ô dụng cụ | 1 | Chương 1, quest Kỹ sư | MVP | `SH/ITEM LIST.tsv`:156, `HT/combat-driftlife.md`:148, `HT/nguoi-choi.md`:151 |
| Bộ kích nguồn (TOL-401, Power Primer) | Dụng cụ (Chìa) | Mở cửa D1 khóa nguồn ở Station Cinder. Dùng lại ở chương 2 để bật điện khoang ngủ đông Station Wick. Không cần mang theo, không chiếm ô, nhóm đã có thì ai chạm cửa cũng mở | 1 | Chương 1, công thức đầu tiên của Xưởng sau khi vớt Kỹ sư | MVP | `SH/ITEM LIST.tsv`:154, `HT/vat-pham.md`:70, `HT/map.md`:210, :227 |
| Lưới cuộn (CON-102, Net Cartridge) | Vật tiêu hao | Đạn của Súng lưới, 1 mỗi phát. Nằm trong túi, 1 Khối. Mỗi mẻ chế ra 10 | 1 | Chương 1 | MVP | `SH/ITEM LIST.tsv`:77, `SH/Recipe.tsv`:76 |
| Súng gây mê (TOL-203, Tranq Gun) | Dụng cụ (Bắt sống) | 60 điểm Mê, tác dụng sau 1,5 s, nhịp 3,0 s, tầm 10 u, tốn 1 Ống gây mê mỗi phát | 1 | Chương 2, bản thiết kế từ nghiên cứu Sting Krill | Sau MVP | `SH/ITEM LIST.tsv`:152, :121, `HT/combat-driftlife.md`:308 |
| Máy quét xung (TOL-301, Pulse Scanner) | Dụng cụ (Tiện ích) | Hiện điểm khai thác trong bán kính. Note ghi bậc 2 hiện hạng, bậc 3 hiện Driftlife | 1 (Note nhắc 2, 3) | Chương 2, bản thiết kế ở Shop và hòm Seed Station thứ hai | Sau MVP | `SH/ITEM LIST.tsv`:153, `SH/Shop.tsv`:40, `HT/kinh-te-tien-trinh.md`:806 |
| Máy cắt thân tàu (TOL-402, Hull Cutter) | Dụng cụ (Chìa) | Mở vách vào Cradle Interior. Không cần mang theo | 1 | Bản thiết kế từ chương 3 (sau boss Warden Reaper hoặc Shop), dùng ở chương 4 | Sau MVP | `SH/ITEM LIST.tsv`:155, :123, `SH/Shop.tsv`:41, `HT/kinh-te-tien-trinh.md`:808 |
| Ống gây mê (CON-103, Sedative Ampoule) | Vật tiêu hao | Đạn của Súng gây mê. Chiết ở Phòng nghiên cứu từ Đặc sản Driftmoth | 1 | Chương 2 | Sau MVP | `SH/ITEM LIST.tsv`:78, `SH/Recipe.tsv`:82 |
| Phao kéo (CON-106, Tow Buoy) | Vật tiêu hao | Gắn lên con cỡ M đang Bất lực (Tương tác giữ 1 s), 3 s sau phao đưa con vật về kho trạm | 1 | Chương 2, chế ở Xưởng | Sau MVP | `SH/ITEM LIST.tsv`:81, `HT/combat-driftlife.md`:309, :142 |
| Kim sinh thiết (CON-107, Biopsy Needle) | Vật tiêu hao | Lấy mẫu sinh thiết loài cỡ L (Tương tác giữ 2 s), con vật không bị hạ | 1 | Chương 2, Nhà sinh học | Sau MVP | `SH/ITEM LIST.tsv`:82, `HT/combat-driftlife.md`:310, :144 |

Luật chung áp cho mọi món (GDD ghi):

| Luật | Nguồn |
|---|---|
| Dụng cụ là mở khóa cho cả nhóm, không có dạng vật trong kho. Mọi người chơi dùng cùng một dụng cụ, không có bản riêng theo slot | `HT/vat-pham.md`:68 |
| Không có độ bền, không hỏng, không cần sửa | `HT/vat-pham.md`:69 |
| Chỉ dùng ngoài không gian và trong map nhánh. Trong trạm không cầm dụng cụ combat | `HT/combat-driftlife.md`:118 |
| Đai dụng cụ 3, 4, 5 ô. Ngoài không gian chỉ đổi ô đang cầm, đổi bộ dụng cụ ở trạm (xưởng hoặc tủ dụng cụ) | `HT/nguoi-choi.md`:150 |
| Dụng cụ không tốn Oxy. Chi phí là hồi chiêu và vật tiêu hao | `HT/nguoi-choi.md`:152 |

## 2. Bậc nâng cấp (GDD ghi)

Dụng cụ đánh số từ bậc 1, nên nâng cấp đầu tiên là bậc 2 (`SH/Upgrade.tsv`:5). Chỉ 3 món có bậc. Dùi xung, Súng gây mê, Lồng mẫu, các chìa và vật tiêu hao không có bậc.

| Món | Bậc | Đổi gì | Vật liệu chế (gợi ý đọc hình từ đây) | Mở ở | Nhãn | Nguồn |
|---|---|---|---|---|---|---|
| Dụng cụ khai thác | 2 (UPG-MIN-2) | Khai thác nhanh gấp 1,4 | 2 Thỏi sắt, 2 Tấm thép nén, 1 Dây dẫn bện | Chương 1, Kỹ sư | MVP | `SH/Upgrade.tsv`:28, `HT/vat-pham.md`:293 |
| Dụng cụ khai thác | 3 (UPG-MIN-3) | Khai thác nhanh gấp 1,9 | 2 Thỏi cobalt, 2 Thỏi sắt | Chương 2 | Sau MVP | `SH/Upgrade.tsv`:29, `HT/vat-pham.md`:300 |
| Lao từ | 2 (UPG-HAR-2) | 14 sát thương, nhịp 0,75 s, tầm 9 u | 2 Thỏi sắt, 1 Mạch phục hồi, 1 Dây dẫn bện | Chương 1, Kỹ sư | MVP | `SH/Upgrade.tsv`:31, `HT/combat-driftlife.md`:303 |
| Lao từ | 3 (UPG-HAR-3) | 20 sát thương, nhịp 0,7 s, tầm 10 u, móc dây kéo được cả cỡ M đang Bất lực | 1 Mạch cảm biến, 1 Thỏi cobalt | Chương 2 | Sau MVP | `SH/Upgrade.tsv`:32, `HT/combat-driftlife.md`:304 |
| Súng lưới | 2 (UPG-NET-2) | Vùng bán kính 2,2 u, nạp lại 2,5 s, tầm 8 u, vẫn tối đa 3 con | 1 Thỏi sắt, 2 Dây dẫn bện, 1 Mạch phục hồi | Chương 2, Bản thiết kế Súng lưới bậc 2 | Sau MVP | `SH/Upgrade.tsv`:34, `HT/combat-driftlife.md`:307 |

Mã vật liệu: Tấm thép nén COM-101, Dây dẫn bện COM-102, Thỏi sắt COM-103, Mạch phục hồi COM-104, Thỏi cobalt COM-202, Mạch cảm biến COM-203 (`art/vat-pham-cho-art.md`:303 tới 310).

## 3. Cần vẽ những gì

Cột "GDD đã yêu cầu" chỉ chép thứ GDD hoặc tab Assets đã ghi. Cột "Gợi ý art" là đề xuất. Cách vẽ trên tay theo 3 hướng giải thích ở `ngon-ngu-thiet-ke.md` mục 4.

| Món | Trên tay (3 hướng) | Khi dùng: GDD đã yêu cầu | Khi dùng: gợi ý art | Prop trong cảnh | VFX đi kèm (dòng Assets) |
|---|---|---|---|---|---|
| Dụng cụ khai thác | Có. 3 hình bậc 1, cộng lớp mảnh bậc 2 (MVP) và bậc 3 | Thanh tiến độ, tia khoan, mảnh vụn bay, cổng mềm (khoan ì ạch, khóa nửa mở). Clip Khai thác 0,8 s loop | Mũi khoan quay 3 khung. Đầu nạy dùng khi điểm là hòm | Không | `SH/Assets.tsv`:36 (tia khoan, mảnh vụn) |
| Lao từ | Có. 3 hình bậc 1, cộng lớp bậc 2 (MVP) và bậc 3 | Trúng: hitstop 3 khung, tia lửa, dây căng. Clip Dùng dụng cụ hạ 0,4 s | Trạng thái nòng có mũi và nòng rỗng (mũi đang bay). Dây là sprite kéo giãn nằm trên mặt phẳng chơi, như Dây nối của boss | Mũi lao cắm trên vật hoặc con vật trong lúc giữ kéo | `SH/Assets.tsv`:18 (lao móc trúng) |
| Dùi xung | Có. 3 hình, 1 bậc | Nóng sau 12 lần thì nghỉ 4 s (HUD hiện độ nóng). Arc Eel miễn choáng sáng thêm khi trúng | Chấu phóng tia xanh dương. Khi nóng: chấu tắt, xì hơi trắng | Không | `SH/Assets.tsv`:21 (miễn choáng). Không có dòng VFX cho cú đâm và nón 60 độ (mục 5, dòng 6) |
| Súng lưới | Có. 3 hình bậc 1, cộng lớp bậc 2 (Sau MVP) | Bắt được: "súng lưới co lại", mẫu bay vào lồng, hiện số sao. Clip Dùng dụng cụ bắt 0,5 s | Hộp Lưới cuộn gắn bên thân, trống khi hết đạn. Lưới bay, bung tròn 1,5 u, co lại quanh con S. Quấn con M 2 s | Không | `SH/Assets.tsv`:23 (bắt được). Không có dòng cho lưới bay, bung, quấn (mục 5, dòng 6) |
| Lồng mẫu | Không cầm | Mở khi bắt con đầu tiên, chứa 1 đến 3 con, hiện số sao. Người bắt kéo theo (clip Kéo vật) | 4 trạng thái: gập (chưa có con), mở 1, 2, 3 con. Dây nối lồng với người kéo | Có, vật kéo theo người | Dùng chung VFX bắt được (`SH/Assets.tsv`:23) |
| Bộ kích nguồn | Không cầm (không cần mang theo) | Không có mô tả hình | Một khối cắm hiện trên cửa D1 khi mở, đèn chạy lên rồi cửa trượt. Dùng lại cho khoang ngủ đông Wick | Có thể là prop gắn cửa D1 (mục 5, dòng 9) | Không có dòng |
| Lưới cuộn | Không, chỉ là hộp đạn trên Súng lưới | Không | Hộp tròn dẹt gắn hông Súng lưới. Icon do phiên vật phẩm vẽ | Không | Không |
| Súng gây mê (Sau MVP) | Có. 3 hình, 1 bậc | Ngủ: vòng tím, bong bóng Z | Ống thuốc trong suốt lắp trên thân, thấy mức thuốc | Không | `SH/Assets.tsv`:80 (ngủ) |
| Máy quét xung (Sau MVP) | Có. 3 hình (bậc 2, 3 chưa có dòng Upgrade, mục 5 dòng 3) | Hiện điểm khai thác trong bán kính | Đĩa ăng-ten phát vòng sóng phẳng trên mặt phẳng chơi | Không | Không có dòng |
| Máy cắt thân tàu (Sau MVP) | Không cầm (không cần mang theo) | Mở vách vào Cradle Interior | Vết cắt cháy trên vách, prop gắn vách như Bộ kích nguồn | Có thể là prop gắn vách | Không có dòng |
| Ống gây mê (Sau MVP) | Không, ống thuốc lắp trên Súng gây mê | Không | Cùng hình ống trên thân súng | Không | Không |
| Phao kéo (Sau MVP) | Thoáng trên tay lúc gắn | Phao bật đèn, kéo con vật bay về hướng trạm, có vệt | Phao gắn trên con vật, đèn nháy 3 s rồi bay | Có, gắn trên Driftlife cỡ M | `SH/Assets.tsv`:80 (Phao kéo bay về) |
| Kim sinh thiết (Sau MVP) | Thoáng trên tay lúc lấy mẫu | Không có mô tả hình | Ống kim cầm ngang, ống mẫu sáng khi lấy xong | Không | Không có dòng |

Dòng Assets khác nhắc dụng cụ: `SH/Assets.tsv`:7 (17 clip người chơi, gồm Khai thác, Dùng dụng cụ hạ, Dùng dụng cụ bắt) và :91 (hoạt ảnh học bản thiết kế, dụng cụ mới hiện, Sau MVP).

## 4. Số đếm (từ script)

| Cách hiện trên màn (gợi ý art, suy từ GDD) | MVP | Sau MVP | Tổng |
|---|---|---|---|
| Cầm trên tay | 4 | 2 | 6 |
| Kéo theo người (Lồng mẫu) | 1 | 0 | 1 |
| Chìa, không mang theo | 1 | 1 | 2 |
| Đạn hiện trên dụng cụ | 1 | 1 | 2 |
| Dùng bằng Tương tác chạm | 0 | 2 | 2 |
| **Tổng** | **7** | **6** | **13** |

| Đại lượng | MVP | Cả game |
|---|---|---|
| Bậc có hình của 6 món cầm tay | 6 | 11 |
| Hình trên tay, 3 hướng mỗi bậc (gợi ý cách tính, xem `ngon-ngu-thiet-ke.md` mục 4) | 18 | 33 |
| Bậc nâng cấp có dòng Upgrade | 2 | 5 |
| Dòng Assets.tsv nhắc dụng cụ | 5 | 7 |

Nếu bậc vẽ bằng lớp mảnh chồng lên hình bậc 1 (`ngon-ngu-thiet-ke.md` mục 5), MVP thật sự chỉ vẽ **12 hình gốc** (4 món x 3 hướng) cộng **6 lớp mảnh** (2 bậc x 3 hướng).

## 5. Ranh giới với phiên khác

| Thứ | Thuộc | Chỗ nối với phần này |
|---|---|---|
| Đai dụng cụ trên người (3, 4, 5 ô thấy được), bộ đồ và 5 trục nâng cấp | Phiên character design, `art/C/05-nhan-vat/` | Ô đai có vẽ dụng cụ bên trong không (mục 6, dòng 8). Điểm gắn dụng cụ trên xương tay |
| Clip người chơi (Khai thác, Dùng dụng cụ hạ, Dùng dụng cụ bắt, Kéo vật) | Phiên character design | Phiên đó đề xuất gộp hai clip dùng dụng cụ thành một tư thế, khác nhau ở đạo cụ trên xương tay (`art/C/05-nhan-vat/dem-hoat-anh.mjs`:74). Phần này giả định cùng cách |
| Icon dụng cụ và vật tiêu hao trong túi, ô HUD, Shop | Phiên vật phẩm, `art/vat-pham-cho-art.md` mục 3.15 | Icon nên lấy lại hình ngang của dụng cụ ở phần này. Gợi ý hình khối hai bên đã khớp (Lao từ nòng dài đầu móc, Dùi xung hai chấu, Súng lưới nòng rộng có hộp Lưới cuộn) |
| Bình Oxy nhỏ, Keo vá, Cầu chì dự phòng | Phiên vật phẩm | Không phải dụng cụ. Bình Oxy nhỏ có prop trên tay lúc dùng (`HT/nguoi-choi.md`:387) nhưng thuộc phiên vật phẩm |
| Lưới năng lượng của Warden Snarer, Hàng rào cắt, vũ khí The Wardens và boss | Phiên Driftlife và boss | Lưới của người chơi phải khác lưới đỏ của Warden Snarer (`HT/combat-driftlife.md`:633) |
| Recall Beacon, cửa khí, Skiff | Phiên bối cảnh | Không phải trang bị mang theo |

## 6. Chỗ GDD còn trống hoặc mâu thuẫn

| # | Vấn đề | File và dòng | Ảnh hưởng với art | Ai quyết |
|---|---|---|---|---|
| 1 | GDD không ghi cỡ dụng cụ theo u, cũng không ghi hình dạng của bất kỳ dụng cụ nào. Chỉ có tên, chỉ số và VFX | `HT/combat-driftlife.md`:302 tới 310, `SH/ITEM LIST.tsv`:148 tới 156 | Artist tự đặt cỡ trên thước đo của style frame (`art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` bước 4) | Artist đề xuất, Lead duyệt |
| 2 | Dụng cụ vẽ liền trong clip hay là sprite rời gắn xương tay chưa chốt | `SH/Assets.tsv`:7, `art/vat-pham-cho-art.md` mục 7 dòng 17 | Quyết định số hình: sprite rời thì 18 hình MVP, vẽ liền thì nhân với số khung của 3 clip | gd-character |
| 3 | Máy quét xung: Note ghi "Bậc 2 hiện hạng, bậc 3 hiện Driftlife" nhưng Upgrade.tsv và bảng UPG không có dòng nào cho máy quét (luật T3 chỉ kể UPG-MIN, UPG-HAR, UPG-NET) | `SH/ITEM LIST.tsv`:153, `HT/vat-pham.md`:72, `SH/Upgrade.tsv` | Không biết có phải vẽ bậc cho máy quét không. Sau MVP | gd-items |
| 4 | Dùi xung không có clip riêng. Danh sách 17 clip chỉ có Dùng dụng cụ hạ và Dùng dụng cụ bắt, Dùi xung là dụng cụ Choáng cận chiến | `HT/ho-so-nhan-vat.md`:205, :215, `SH/ITEM LIST.tsv`:150 | Cú đâm cận 2,5 u khác tư thế chĩa bắn xa | gd-character |
| 5 | Ngoài không gian không có clip nào cho thao tác giữ Tương tác: bắt tay con S (1,5 s), Kết nhanh (0,6 s), gắn Phao kéo (1 s), Kim sinh thiết (2 s), mở lối map nhánh (1 s). Giữ Lao từ để kéo cũng chưa rõ dùng clip nào | `HT/combat-driftlife.md`:140 tới 144, `HT/nguoi-choi.md`:202, `HT/ho-so-nhan-vat.md`:197 tới 215 | Phao kéo, Kim sinh thiết cần tư thế cầm. MVP có bắt tay và Kết nhanh | gd-character, gd-combat |
| 6 | Tab Assets không có dòng VFX cho lúc bắn hoặc đánh: Lao từ bay, cú đâm và nón 60 độ của Dùi xung, Dùi xung nóng, lưới bay và bung 1,5 u, lưới quấn con M 2 s. Chỉ có VFX lúc trúng và lúc bắt được | `SH/Assets.tsv`:18, :21, :23, `HT/combat-driftlife.md`:147, :305, :624 tới 627 | VFX MVP thiếu dòng, khó xếp lịch | GDM (giữ tab Assets) với gd-combat |
| 7 | "Súng lưới co lại" có thể đọc là khẩu súng co lại hoặc tấm lưới co lại quanh con vật | `HT/combat-driftlife.md`:627, `SH/Assets.tsv`:23 | Phần này hiểu là tấm lưới co lại | gd-combat |
| 8 | Đai dụng cụ "3, 4, 5 ô thấy được" nhưng không nói trong ô có hình dụng cụ đang mang hay không | `HT/ho-so-nhan-vat.md`:239, :54 | Có thì mỗi dụng cụ thêm 1 hình nhỏ trên đai, nhân 3 hướng | gd-character, artist |
| 9 | Chìa không cần mang theo, nhưng GDD không nói lúc mở cửa D1 người chơi thấy gì (nhân vật cầm chìa, chìa hiện trên cửa, hay cửa tự mở) | `HT/vat-pham.md`:70, `HT/map.md`:210, :621 | Bộ kích nguồn có thể không cần hình trên tay, chỉ cần prop trên cửa | gd-world, artist |
| 10 | Lồng mẫu "mở ra khi bắt con đầu tiên", trước đó lồng ở đâu không rõ. ITEM LIST ghi "chọn mang theo ở trạm" trong khi `nguoi-choi.md` ghi Lồng mẫu không chiếm ô | `HT/combat-driftlife.md`:148, `SH/ITEM LIST.tsv`:156, `HT/nguoi-choi.md`:151 | Có vẽ lồng gập trên lưng hay lồng chỉ hiện khi bắt | gd-combat |
| 11 | Ảnh mẫu 1 Lead duyệt vẽ dây Lao từ và viền vật bị kéo màu cam hổ phách. Bảng màu lớp 1 để cam cho slot 1 và vàng hổ phách cho cảnh báo đòn kẻ địch | `projects/game-moi/art/gameplay-dai-gan-thu-hoi.png`, `art/C/04-bang-mau/cau-truc-bang-mau.md`:14, :17, :30 | Dây và vật bị kéo phải đổi màu so với ảnh mẫu (đề xuất ở `ngon-ngu-thiet-ke.md` mục 3) | Artist đề xuất, Lead chốt |
| 12 | Ảnh mẫu Lead duyệt có HUD ô 1 nam châm, ô 2 mũi khoan, ô 3 đèn báo. GDD đặt ô 1 Dụng cụ khai thác, ô 2 Lao từ, ô 3 trống cho Dùi xung hoặc Súng lưới. Đèn báo không khớp món nào | Hai ảnh trong `projects/game-moi/art/`, `HT/nguoi-choi.md`:151 | Không lấy icon ô 3 trong ảnh mẫu làm món thật | gd-ux, artist |
| 13 | Máy cắt thân tàu chế từ Tấm giáp Warden, nhưng trắng xương và lục acid chỉ dành cho The Wardens | `SH/Recipe.tsv`:335, `projects/game-moi/gdd/00-khung-game.md`:288 | Nguồn gốc Warden phải thể hiện bằng hình mảnh giáp, không bằng màu. Sau MVP | Artist |
| 14 | Hai món tên gần nhau: Lồng mẫu (TOL-501, kéo theo) và Lồng sinh vật sống (CGO-121, kiện giao ở cảng) | `SH/ITEM LIST.tsv`:156, `art/vat-pham-cho-art.md` mục 7 dòng 13 | Phải khác silhouette. Đã ghi ở phiên vật phẩm, nhắc lại vì Lồng mẫu nằm ở phần này | Artist |

## 7. Cách đếm

```
node art/C/11-vu-khi-trang-bi/dem-mon.mjs
```

Script đọc `ITEM LIST.tsv` (mọi dòng Type bắt đầu bằng "Dụng cụ", cộng 4 vật tiêu hao là chi phí dùng dụng cụ theo luật T2 ở `HT/vat-pham.md`:69), ghép bậc từ `Upgrade.tsv`, lọc `Assets.tsv`, in các bảng ở mục 4, rồi soát 3 file md trong thư mục: tên món ở tiêu đề phải có trong ITEM LIST, không có gạch dài, chấm phẩy, emoji. Kết quả lúc viết: 13 món, MVP 7, 0 lỗi soát.
