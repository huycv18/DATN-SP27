# Ngôn ngữ thiết kế dụng cụ và trang bị

Ngày 2026-11-27. Bản đề xuất cho artist, không phải luật. Phần "GDD ghi" có nguồn, phần còn lại là gợi ý, artist tự quyết, Lead duyệt. Đường dẫn tính từ `projects/game-moi/gdd/` (`HT` là `he-thong/`, `SH` là `sheet/`).

**Kết luận:** Dụng cụ của The Novent là **đồ cứu hộ công nghiệp ngoài khơi, chắp vá có tay nghề**: thân xám trung tính, khối to, mỗi món nhận ra bằng **đầu dụng cụ** (móc, hai chấu, miệng loe, mũi khoan) chứ không bằng màu. Màu tín hiệu chỉ xuất hiện lúc dùng và lấy đúng nghĩa của bảng màu lớp 1. Bậc nâng cấp là **lớp mảnh chồng lên hình bậc 1**, mảnh lấy hình từ vật liệu trong công thức, không vẽ lại cả món và không đổi màu thân.

## 1. GDD đã ghi gì về dụng cụ

| Điều | GDD ghi | Nguồn |
|---|---|---|
| Người chơi là ai | Người sống sót, không phải phi công chiến đấu. Tránh cảm giác bắn súng không gian, không đạn tràn màn hình, không nổ lớn liên tục | `HT/combat-driftlife.md`:649 |
| Ai làm ra dụng cụ | Dụng cụ khai thác và Lao từ có từ đầu. Dùi xung, Súng lưới, Lồng mẫu, Bộ kích nguồn do Kỹ sư Ingrid chế ở Xưởng ở chương 1 | `SH/ITEM LIST.tsv`:148 tới 156, `HT/map.md`:210 |
| Ingrid là ai | Kỹ sư gốc Na Uy, từng làm giàn khoan biển. Đai công cụ lớn, kính bảo hộ, găng da, vết dầu | `HT/ho-so-nhan-vat.md`:81, `art/boi-canh-cho-art.md`:118 |
| Vì sao có Súng lưới | Ingrid không chịu được việc phá hỏng thứ còn nguyên, chế Súng lưới để mang sinh vật về mà không làm nát | `HT/cot-truyen.md`:319 |
| Dụng cụ làm từ gì | Từ vật liệu chế của Xưởng: Tấm thép nén, Dây dẫn bện, Thỏi sắt, Mạch phục hồi, Khối nước tinh khiết. Bộ kích nguồn làm thẳng từ phế liệu thô (Mảnh vỏ Cradle, Dây cáp đứt, Bo mạch cháy) | `SH/Recipe.tsv`:300 tới 348 |
| Độ bền | Không có độ bền, không hỏng | `HT/vat-pham.md`:69 |
| Phong cách chung | 2.5D top-down 45 độ, mọi asset 2D. Nhân vật đọc được ở 72 px mỗi u (720p), tức 108 px ở 1080p | `00-khung-game.md`:285, :289, `art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` bước 4 |
| Cách vẽ đề xuất của artist | Khối to, 2 tới 3 tông, viền ngoài dày, không gạch bóng, hạn chế vụn | `art/dinh-huong-art.md` mục 2 |
| Tham chiếu cảm giác | Lao móc trúng thì dây căng và con vật giật về phía người chơi, như khoảnh khắc lao trúng cá to rồi giữ dây trong Dave the Diver | `HT/combat-driftlife.md`:646 |

GDD không mô tả hình dạng của dụng cụ nào (`danh-sach.md` mục 6, dòng 1). Mọi thứ dưới đây là gợi ý.

## 2. Phong cách công nghệ (gợi ý)

Hai họ dụng cụ, dựa trên nguồn gốc GDD đã ghi:

| Họ | Món | Cảm giác | Dấu hình |
|---|---|---|---|
| Đồ tiêu chuẩn Seed Station | Dụng cụ khai thác, Lao từ (có từ đầu) | Đồ phát theo trạm của tàu mẹ Cradle: gọn, đúc liền, có số hiệu, sơn đã mòn | Vỏ liền khối bo tròn góc lớn, một dải số hiệu, vết trầy ở chỗ cầm |
| Đồ Ingrid chế | Dùi xung, Súng lưới, Lồng mẫu, Bộ kích nguồn (chương 1), Súng gây mê, Máy quét xung, Phao kéo, Kim sinh thiết (Sau MVP) | Đồ thợ giàn khoan làm từ phế liệu: chắc, thật thà, thấy mối ghép | Tấm thép tán đinh, dây bện quấn tay cầm, bảng mạch để hở có một đèn, kẹp ống. Đọc được vật liệu công thức trên thân |

Nguyên tắc:

| # | Nguyên tắc | Lý do |
|---|---|---|
| 1 | Công cụ trước, vũ khí sau. Hình gốc là đồ nghề (khoan, súng bắn lao câu, dùi chích gia súc, súng bắn lưới bắt thú), không phải súng quân sự | GDD cấm cảm giác bắn súng không gian (`HT/combat-driftlife.md`:649). Chủ đề "nuôi chứ không chỉ săn" (`art/boi-canh-cho-art.md` mục 1) |
| 2 | Chắp vá có tay nghề, không phải rác. Mối ghép thẳng hàng, đinh tán đều | Tách với đồ "chắp vá từ rác" của Oru (`art/boi-canh-cho-art.md`:89) và đồ của The Kindling Sau MVP |
| 3 | Thấy được vật liệu công thức trên thân: tấm phẳng tán đinh là Tấm thép nén, cuộn dây bện là Dây dẫn bện, khối đặc là Thỏi sắt, bảng mạch hở có đèn là Mạch phục hồi, ống trong là Khối nước tinh khiết | Người chơi nhận ra đồ mình chế từ thứ mình nhặt (pillar P2: mọi thứ nhặt đều có chỗ dùng nhìn thấy được, `HT/vat-pham.md`:24). Cũng là cách vẽ bậc ở mục 5 |
| 4 | Ít chi tiết, khối to. Mỗi món tối đa 3 mảng lớn và 1 điểm nhấn | Cỡ trên màn chỉ khoảng 40 tới 60 px (mục 4) |
| 5 | Không ai khác dùng dụng cụ kiểu The Wardens: không vỏ trơn bóng, không đường sáng chạy dọc | The Wardens là giáp sạch, cặp màu riêng (`00-khung-game.md`:288) |

## 3. Màu (gợi ý, theo bảng màu lớp 1)

Dụng cụ có mặt ở mọi vùng, nên dùng một bộ màu cố định như lớp 1, để LUT của từng vùng (lớp 3) nhuộm lên. Không dùng 4 màu slot (`#F26B1D`, `#1FB5D6`, `#D8E21F`, `#D6309B`) và 2 màu The Wardens (`#EDEBE0`, `#7CFC3A`) ở bất kỳ phần nào của dụng cụ. Nguồn màu: `art/C/04-bang-mau/cau-truc-bang-mau.md`:13 tới 34.

| Phần | Màu | Vì sao |
|---|---|---|
| Thân | 2 tới 3 tông xám kim loại trung tính, hơi ấm, bão hòa thấp. Tông sáng nhất sáng hơn mảng xám than của bộ đồ | Tách khỏi bộ đồ cam xám than của Noor và lam xám của Jonas bằng độ sáng, không bằng màu. Không chiếm nghĩa màu nào của lớp 1 |
| Tay cầm, dây quấn | Nâu sẫm hoặc đen than | Chỗ tay nắm, đọc như vật dụng |
| Đèn trạng thái (1 chấm nhỏ mỗi món) | Trắng ấm `#FFF4D6` khi sẵn sàng, tắt khi hồi chiêu hoặc nạp lại | Trắng ấm là "tương tác được". Tắt và sáng là kênh độ sáng, không thêm màu. Chi tiết số giây để HUD-05 lo (`HT/ux-ui.md`:221) |
| Dùi xung: tia ở chấu và nón xung | Xanh dương `#3D7BFF` | Xanh dương là "con vật đang choáng". Màu gây ra choáng trùng màu vòng choáng, người chơi nối nguyên nhân với kết quả |
| Dây Lao từ, lưới của Súng lưới, tia khoan | Trắng ấm `#FFF4D6` cho phần sáng, xám kim loại cho phần thân dây | Dây và lưới kéo vật về phía người chơi, đúng nghĩa "thu về được". Dây chuyển động và ngắn hạn, khác viền vật nhặt được vốn mảnh và đứng yên |
| Mẫu sống trong Lồng mẫu | Màu phát quang của chính loài (Vành đai ngoài đề xuất `#80C5C8`) | Khung lồng giữ xám, ánh sáng đến từ con vật bên trong |
| Đỏ `#FF3B30` và vàng hổ phách `#FFB020` | Không dùng cho dụng cụ và đòn của người chơi | Hai màu này là cảnh báo đòn kẻ địch. Đòn người chơi mang màu này sẽ làm người chơi giật mình vì đòn của chính mình |
| Màu bậc hiếm (xám, lục, lam, tím) | Không dùng để đánh dấu bậc dụng cụ | Bậc dụng cụ và bậc hiếm là hai trục khác. Dụng cụ không có bậc hiếm (`art/vat-pham-cho-art.md` mục 4.2) |

Hệ quả với ảnh mẫu Lead đã duyệt: dây Lao từ cam hổ phách và viền vật bị kéo hổ phách trong `projects/game-moi/art/gameplay-dai-gan-thu-hoi.png` lệch hai luật trên. Đề xuất đổi sang trắng ấm. Cần Lead chốt (`danh-sach.md` mục 6, dòng 11).

## 4. Silhouette ở cỡ nhỏ

### 4.1 Cỡ trên màn

Nhân vật cao 1 u bằng 108 px ở 1080p, 72 px ở 720p (`art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` bước 4). Cỡ dưới đây là đề xuất, đo theo ảnh mẫu (dụng cụ trên tay Noor dài khoảng nửa thân), chốt trên thước đo `art/C/03-quy-chuan-ky-thuat/thuoc-do-v0.png`.

| Món | Dài đề xuất | px ở 1080p | px ở 720p | Khối chủ (nhận ra bằng gì) |
|---|---|---|---|---|
| Lao từ | 0,55 u | 59 | 40 | Dài và thẳng nhất, tỉ lệ khoảng 4 dài 1 cao. Đầu là mũi lao có ngạnh và đĩa từ tròn |
| Dụng cụ khai thác | 0,45 u | 49 | 32 | Thân dày như hộp, đầu nhọn xoắn (mũi khoan), dưới đầu có móc nạy cong |
| Súng lưới | 0,4 u | 43 | 29 | Đầu loe như miệng phễu, rộng hơn thân. Một hộp tròn dẹt ở hông (Lưới cuộn) |
| Dùi xung | 0,35 u | 38 | 25 | Ngắn nhất. Đầu chẻ thành hai chấu song song, hở ở giữa |
| Súng gây mê (Sau MVP) | 0,5 u | 54 | 36 | Nòng mảnh dài hơn Súng lưới, ống thuốc trong suốt nằm dọc trên lưng |
| Máy quét xung (Sau MVP) | 0,3 u | 32 | 22 | Đĩa tròn nhìn từ cạnh thành hình chữ D, cán ngắn |

Sáu khối chủ không trùng nhau: dài thẳng, dày nhọn, loe, chẻ đôi, mảnh có ống, đĩa. Đây là kênh chính để phân biệt. Màu và đèn chỉ là kênh phụ.

### 4.2 Theo 3 hướng vẽ

Nhân vật chỉ có 3 hướng vẽ (lên, xuống, ngang, ngang lật gương), còn ngắm thì tự do 360 độ (`HT/nguoi-choi.md`:192, :393). Gợi ý cách làm, phụ thuộc gd-character chốt dụng cụ là sprite rời (`danh-sach.md` mục 6, dòng 2):

| Hình | Khi nào dùng | Vẽ gì |
|---|---|---|
| Ngang | Ngắm lệch trục ngang không quá 45 độ. Lật gương cho trái | Mặt cạnh đầy đủ, hình chính để nhận ra món. Icon túi và HUD lấy từ hình này |
| Chĩa xuống | Ngắm về phía dưới màn | Rút ngắn, thấy mặt đầu dụng cụ (miệng loe, hai chấu, mũi khoan, đĩa từ). Đầu phải đọc được khi thân gần như biến mất |
| Chĩa lên | Ngắm về phía trên màn, lưng nhân vật quay về camera | Đầu dụng cụ ló qua vai, thân bị lưng che. Chỉ cần vẽ phần ló ra |

Dụng cụ gắn vào xương tay tại một điểm cầm, xoay mượt theo góc ngắm trong khoảng của hình đang dùng, đổi hình khi qua ranh 45 độ. Vì vậy **mọi dấu nhận diện đặt ở đầu dụng cụ**: đó là phần còn thấy ở cả 3 hình.

### 4.3 Cách kiểm

| Kiểm | Đạt khi |
|---|---|
| Tô đen 4 món MVP ở 40 px chiều dài, xếp cạnh nhau | Người không biết game gọi đúng tên từng món trong 1 giây |
| Đặt lên tay Noor ở 720p trên nền Vành đai ngoài | Dụng cụ tách khỏi bộ đồ và nền bằng độ sáng khi chuyển ảnh đen trắng |
| Chỉ xem hình chĩa xuống | Vẫn phân biệt được 4 món bằng đầu |
| Giả lập mù màu | Xanh dương của Dùi xung vẫn khác trắng ấm của dây và lưới (khác cả độ sáng) |

## 5. Bậc nâng cấp: tái dùng tối đa (gợi ý)

GDD chỉ có 5 bậc nâng cấp dụng cụ, MVP 2 (`danh-sach.md` mục 2). Hiệu ứng toàn là số (sát thương, tầm, tốc độ khoan, vùng lưới), không có cơ chế hình mới, trừ Lao từ bậc 3 kéo được con cỡ M.

| Cách | Làm | Có dùng không |
|---|---|---|
| Thêm mảnh | Hình bậc 1 giữ nguyên, bậc sau là một lớp mảnh chồng lên ở cùng điểm gắn. Mỗi lớp 3 hình (3 hướng) | Có, cách chính |
| Vạch bậc | 1, 2, 3 vạch khắc trên thân gần tay cầm. Cùng kiểu vạch với icon (`art/vat-pham-cho-art.md` mục 3.15) | Có, rẻ, đọc được cả trên icon |
| Phát sáng | Bậc cao hơn thì đèn trạng thái to hơn một cỡ, không đổi màu | Có, nhẹ |
| Đổi màu thân | Đổi hue cả món theo bậc | Không. Màu thân cố định để giữ nghĩa lớp 1, và đổi hue đã là kênh của bậc hiếm và biến thể vùng |
| Vẽ lại cả món | Mỗi bậc một hình mới | Không. Tốn gấp 3 mà hiệu ứng chỉ là số |

Mảnh của mỗi bậc lấy hình từ vật liệu công thức nâng cấp (`HT/vat-pham.md`:293 tới 301):

| Bậc | Vật liệu chính | Mảnh đề xuất | Món |
|---|---|---|---|
| 2 | Thỏi sắt, Tấm thép nén, Dây dẫn bện, Mạch phục hồi | Ốp thép tán đinh quanh thân, cuộn dây bện quấn ở đầu, một bảng mạch nhỏ có đèn | Dụng cụ khai thác (MVP), Lao từ (MVP), Súng lưới (Sau MVP) |
| 3 | Thỏi cobalt, Mạch cảm biến | Mảng kim loại cobalt màu xám lam trầm, một mắt cảm biến tròn | Dụng cụ khai thác, Lao từ (Sau MVP) |

Cobalt để xám lam trầm, bão hòa thấp, để không trùng xanh dương choáng `#3D7BFF` và lam ngọc slot 2 `#1FB5D6`. Kiểm bằng `art/C/04-bang-mau/kiem-mau.py` khi chọn hex.

Tái dùng giữa các món:

| Phần dùng chung | Món dùng | Tiết kiệm |
|---|---|---|
| Báng và tay cầm súng của họ Ingrid (1 bộ x 3 hướng) | Súng lưới, Súng gây mê (Sau MVP) | Súng gây mê chỉ vẽ đầu và ống thuốc |
| Hộp đạn tròn dẹt gắn hông | Lưới cuộn trên Súng lưới, có thể dùng lại khung cho Ống gây mê | Một khung, đổi ruột |
| Khối cắm của chìa | Bộ kích nguồn, Máy cắt thân tàu (Sau MVP) | Cùng họ chìa như `art/vat-pham-cho-art.md` mục 6 đã gợi ý |
| Đèn trạng thái, vạch bậc | Mọi món cầm tay | Một sprite đèn, một bộ vạch |

## 6. VFX: ai làm gì (gợi ý)

Theo `art/de-xuat-toi-uu-art.md` nguyên tắc 5: hitstop, rung màn, particle do dev làm bằng engine, artist vẽ bộ texture dùng chung.

| Hiệu ứng | Artist vẽ | Engine làm |
|---|---|---|
| Dây Lao từ | 1 texture dây lặp được (không kéo giãn méo), mũi lao rời | Kéo dài dây theo khoảng cách, tối đa 10 u (1080 px) ở bậc 3. Hitstop 3 khung khi trúng |
| Lưới Súng lưới | 3 hình lưới: bay (cuộn), bung (tròn phẳng trên mặt phẳng chơi), co lại quanh con vật | Phóng to theo bán kính 1,5 u (bậc 1) hoặc 2,2 u (bậc 2) |
| Nón Dùi xung | 1 hình nón 60 độ phẳng trên mặt phẳng chơi, 2 khung tia ở chấu | Bán kính 2,5 u, nháy 0,1 s |
| Tia khoan và mảnh vụn | Bộ tia lửa và mảnh vụn dùng chung (`SH/Assets.tsv`:36) | Particle theo điểm khai thác |
| Tia lửa khi Lao từ trúng | Dùng bộ tia lửa chung | Particle |

Hình phẳng trên mặt phẳng chơi theo đúng quy ước vùng trúng của kẻ địch (`HT/combat-driftlife.md` mục 2.9), để người chơi đọc vùng lưới và nón Dùi xung như đọc vùng đòn.
