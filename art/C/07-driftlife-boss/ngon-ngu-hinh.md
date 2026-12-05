# Ngôn ngữ hình của Driftlife và boss

Ngày 2026-11-27. Tài liệu tra cứu cho artist, không phải luật. Ký hiệu nguồn giống `danh-sach-loai.md` (`CB` là `combat-driftlife.md`, `KT` là `ky-thuat.md`, `HS` là `ho-so-nhan-vat.md`, số sau là dòng). `bang-mau` là `art/C/04-bang-mau/cau-truc-bang-mau.md`.

**Kết luận:** Người chơi phải đọc được ba điều trong một liếc: con này có đánh không (hình), nó to cỡ nào (số đo), nó sắp làm gì (trạng thái). Hình theo kiểu hành vi, cỡ theo thước 108 px mỗi u, trạng thái theo màu lớp 1 cộng tư thế. Bốn loài MVP dùng bốn hình gốc khác nhau: tròn có cánh, thoi dẹt, phẩy nhỏ, đường dài.

## 1. Hình theo hành vi

GDD ghi (`CB` 636): mỗi loài là sprite 2D đứng quay mặt về camera, silhouette khác nhau rõ ở cỡ nhỏ khi nhìn nghiêng 45 độ, hiền màu lạnh, săn mồi và lãnh thổ có điểm đỏ hoặc vàng. Kiểu hành vi theo `CB` 187 tới 194, tốc độ theo `CB` 356 tới 362.

Cột Hình, Chuyển động, Điểm báo đòn là gợi ý cho art.

| Kiểu | GDD ghi | Hình | Chuyển động | Điểm báo đòn | Loài |
|---|---|---|---|---|---|
| Hiền | Màu lạnh. Bỏ qua người, bị đánh thì bơi ra xa 6 u. Trôi 1,5 u/s | Tròn, mềm, phần rộng là cánh hoặc màng. Không gai, không góc nhọn hướng ra ngoài. Mắt to hoặc không thấy mắt | Lượn sóng chậm, nhịp đập cánh đều. Phát quang thở chậm | Không có | Driftmoth (MVP), Lumen Jelly, Shepherd Whale |
| Chạy trốn | Không bao giờ đánh. Lướt 7,8 u/s trong 3 s, nghỉ 2 s | Dẹt, thuôn, mép trước nhọn ra sau, đuôi dài như vệt. Nhìn là biết nhanh nhưng không có vũ khí | Hai nhịp rõ: lướt bùng thành vệt, rồi phanh lại xòe rộng | Không có | Skitter Ray (MVP), Prism Wisp |
| Đi bầy | Bỏ qua người tới khi một con bị đánh, rồi cả bầy lao vào. Trôi 2,5, đuổi 4,5 u/s | Một con rất đơn giản, các con giống nhau để bầy đọc thành một khối. Đầu nhọn chỉ hướng lao | Cả bầy đổi hướng gần cùng lúc, lệch nhịp nhỏ giữa các con | Một điểm nhỏ ở đuôi hoặc ngòi (chờ G4) | Sting Krill (MVP), Needlefin, Shardbrood Hatchling |
| Giữ lãnh thổ | Điểm đỏ hoặc vàng. Tuần quanh điểm neo, Cảnh giác 2 s rồi đánh. Trôi 2,0, đuổi 4,5 u/s | Dài hoặc khối chắc, có góc. Có một bộ phận "phô" ra khi Cảnh giác (vây, mào) để đọc là đang cảnh cáo | Tuần đều quanh một điểm, quay mặt về người khi Cảnh giác | Ở cơ quan phát ra đòn (đầu với đòn cắn, dải điện với đòn vùng) | Arc Eel (MVP), Orebiter, Storm Siphon |
| Săn mồi | Điểm đỏ hoặc vàng. Đuổi 18 u | Nhọn, miệng lớn ở phía trước, mắt nhỏ nhìn thẳng | Lao tới, không lượn | Miệng | Gulper (Sau MVP) |
| Phục kích | Bám, trông như vật salvage hoặc đá. Người tới 2 u thì đánh | Khi bám: khối góc cạnh như phế liệu. Khi lộ: mở ra thành sinh vật. Phải có một dấu nhỏ (mắt, khe sáng) cho người tinh ý | Đứng yên, rồi bật mở rất nhanh | Khe mở hoặc hàm | Latchjaw, Mirror Mantis (Sau MVP) |

Lưu ý về loài phục kích: `art/dinh-huong-art.md` 31 coi vụn giống salvage là lỗi vì người chơi bay tới nhặt nhầm. Latchjaw cố ý giống salvage (`CB` 372), nên dấu nhận ra phải có, chỉ là nhỏ.

Bốn loài MVP, bốn hình gốc (gợi ý):

| Loài | Hình gốc | Tô đen vẫn nhận ra nhờ |
|---|---|---|
| Driftmoth | Tròn nhỏ có đôi cánh | Đôi cánh, đi thành đám 4 tới 6 |
| Skitter Ray | Thoi dẹt | Hai mép cánh nhọn, đuôi roi dài |
| Sting Krill | Dấu phẩy nhỏ | Cỡ nhỏ nhất, luôn đi bầy 5 tới 8 |
| Arc Eel | Đường dài uốn chữ S | Duy nhất dài gấp nhiều lần ngang, một con |

## 2. Đọc cỡ S, M, L ở 108 px mỗi u

### Thước đã có trong GDD

| Điều | Giá trị | Nguồn |
|---|---|---|
| Nhân vật cao | 1 u | `KT` 247, `HS` 33 |
| Cỡ hiển thị | 108 px mỗi u ở 1080p, 72 px ở 720p | `HS` 33, `art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` 79 |
| Nguồn vẽ | Gấp 4 lần cỡ hiển thị (viết cho nhân vật) | `HS` 33 |
| Chiều dọc mặt đất | Nén 0,71 lần (cos 45 độ). Sprite đứng không bị nén | `KT` 248, 249, `projects/game-moi/ux/de-xuat-topdown/README.md` 5 |
| Vùng nhìn | 17,8 x 14,1 u mặt đất | `projects/game-moi/ux/de-xuat-topdown/README.md` 5 |
| Pivot và bóng | Pivot ở chân, mỗi sprite đứng có một bóng giả ellipse dẹt dưới chân | `KT` 249 |
| Vùng tròn bán kính r trên sàn | Engine vẽ thành ellipse rộng 2r, cao 1,41r. Artist không vẽ ellipse tay | `KT` 251 |
| Ngắm | Cỡ S và M ngắm theo điểm chuột chiếu xuống đất "vì sprite thấp không che đáng kể". Cỡ L và boss ngắm vào quad của sprite | `KT` 254 |
| Hitbox | Tròn hoặc elip trên mặt phẳng, theo cỡ thân nhìn từ trên, không theo chiều cao hình vẽ. Số do gd-tech ghi, chưa có | `CB` 217 |

GDD chưa có số đo thân của loài nào (chỗ G6 ở `danh-sach-loai.md`).

### Gợi ý cho art: khoảng cỡ

Dựa trên số luật để cỡ có lý do, không chỉ là cảm giác:

| Cỡ | Thân dài | Lý do từ luật |
|---|---|---|
| S | 0,3 tới 1 u | Không to hơn người chơi. Lồng mẫu chứa 3 con S (`CB` 148). Một phát Súng lưới bán kính 1,5 u bắt tối đa 3 con (`CB` 147), nên 3 con phải nằm gọn trong vòng đường kính 3 u |
| M | 1,5 tới 2,5 u | To hơn người chơi rõ, nhưng vòng đòn vùng (Phóng điện vòng bán kính 2,5 u, `CB` 341) vẫn vượt ra ngoài thân |
| L | Từ 4 u (Sau MVP) | Sprite cao, che phần sàn phía bắc, nên `KT` 254 cho ngắm vào quad |
| Boss | Theo phòng | Scrapmaw ở phòng 16 x 12 u (`CB` 434) |

Mỗi bậc cỡ nên lớn hơn bậc dưới từ 1,5 lần trở lên để mắt phân biệt được. Chiều cao hình vẽ của S và M nên giữ thấp (dưới khoảng 1 u) vì `KT` 254 giả định sprite S, M không che sàn.

### Gợi ý cho art: số đo 4 loài MVP và Scrapmaw

| Loài | Cỡ GDD | Đo theo | Đề xuất (u) | px ở 1080p | px nguồn vẽ 4x | Bóng giả rộng (u) |
|---|---|---|---|---|---|---|
| Driftmoth | S | Sải cánh | 0,5 | 54 | 216 | 0,3 |
| Sting Krill | S | Thân dài | 0,4 | 43 | 173 | 0,25 |
| Skitter Ray | S | Sải cánh | 0,9 | 97 | 389 | 0,6 |
| Arc Eel | M | Thân dài | 2,0 | 216 | 864 | 1,6 |
| Scrapmaw pha 1 | Boss | Đường kính khối cuộn quanh lõi | 4 | 432 | 1728 | 4 |
| Scrapmaw pha 2 | Boss | Đầu tới đuôi, không tính Dây nối | 5 | 540 | 2160 | 3,5 |

Lý do từng số:
- Driftmoth 0,5 u: ảnh mẫu Lead duyệt vẽ đàn bướm cỡ khoảng nửa người. Arc Eel 2 u: theo ví dụ ở `task-sf1-vanh-dai-ngoai.md` 81.
- Skitter Ray 0,9 u: to nhất trong cỡ S để khác Driftmoth và Sting Krill, vẫn dưới người chơi. Ảnh mẫu vẽ to hơn nhiều (chỗ G7).
- Arc Eel 2 u: Lao cắn 5 u bằng 2,5 lần thân, Phóng điện vòng đường kính 5 u gấp 2,5 lần thân (`CB` 340, 341).
- Scrapmaw: phòng 16 x 12 u, Neo cách lõi 6 tới 8 u, quét nón tầm 4 u, húc 5 u (`CB` 399, 449). Thân 5 u chiếm khoảng 30% chiều ngang phòng, còn chỗ bay vòng. Sprite boss 4x rất lớn, có thể vẽ nguồn 2x nếu dev đồng ý.

Bóng giả là gợi ý cỡ hitbox để gd-tech tham khảo, gd-tech chốt.

Cách vẽ thước: đặt các loài cạnh Noor cao 108 px trên cùng một tấm (`task-sf1-vanh-dai-ngoai.md` bước 4). Số đo ghi theo hướng ngang (hướng có thân dài nhất).

### Gợi ý cho art: 3 hướng vẽ với sinh vật bay

GDD ghi: 3 hướng vẽ (lên, xuống, ngang), lật gương cho trái phải, di chuyển 8 hướng dùng hướng gần nhất (`CB` 221). Đòn nón và lao thẳng có vệt hướng mờ trên sàn vì thân chỉ có hướng vẽ gần nhất (`CB` 219).

| Hướng | Thấy gì (camera nghiêng 45 độ) |
|---|---|
| Xuống | Đầu và mặt hướng về camera, thấy lưng nghiêng. Hướng quan trọng nhất cho báo trước vì người chơi thường ở phía nam con vật |
| Ngang | Thân nằm ngang hết chiều dài. Hướng đọc silhouette tốt nhất cho Arc Eel |
| Lên | Lưng và đuôi. Ít chi tiết nhất |

Sinh vật trôi trong không gian không có sàn, nhưng engine vẫn đặt bóng giả dưới chân (`KT` 249). Vẽ thân nổi cách điểm chân khoảng 0,2 đến 0,3 u và nhấp nhô nhẹ trong hoạt ảnh Trôi để thấy là đang bay.

## 3. Trạng thái

GDD ghi lấy từ bảng trạng thái (`CB` 233 tới 244), mục 7 (`CB` 620 tới 636) và game feel (`CB` 646 tới 648). Hiệu ứng trên sàn (vòng choáng, vòng ngủ, viền vùng trúng, vệt hướng) là VFX vẽ phẳng trên mặt phẳng chơi (`CB` 636), không vẽ vào sprite con vật. Màu hex theo `bang-mau` 30 tới 35 (đề xuất của artist, GDD chỉ ghi tên màu).

| Trạng thái | GDD ghi | Thân vẽ gì (gợi ý) | Màu |
|---|---|---|---|
| Trôi, phát quang | Hoạt ảnh nghỉ (`CB` 235). Driftlife phát quang để đọc trên nền tối (`00-khung-game.md` 288) | Nhịp thở sáng tối chậm 2 tới 3 s. Phát quang ở lớp riêng (`task-sf1-vanh-dai-ngoai.md` bước 13 dòng 112, lớp `glow`), tắt lớp đó vẫn đọc được hình | Phát quang theo dải: Vành đai ngoài xanh ngọc `#80C5C8` (chờ G5) |
| Cảnh giác | Quay mặt về người, mắt hoặc thân đổi màu, âm gầm nhỏ (`CB` 236) | Phô bộ phận cảnh cáo (mào, vây), thân uốn căng. Mắt sáng hơn màu phát quang của loài | Không dùng vàng hay đỏ, để không lẫn báo trước |
| Báo trước | Thân sáng màu đòn: vàng thường, đỏ đòn lớn. Viền vùng trúng mờ trên sàn với đòn vùng, vệt hướng mờ với đòn nón và lao thẳng. Âm tích cao dần. Tối thiểu 0,7 s tới 1,3 s (`CB` 119, 620) | Tư thế co lại tích lực. Điểm báo đòn sáng trước rồi lan ra cả thân trong suốt pha báo trước, nhấp nháy nhanh dần. Màu đòn thay hẳn màu phát quang, không trộn | Vàng hổ phách `#FFB020`, đỏ `#FF3B30`. Quy tắc vàng hay đỏ chờ G3 |
| Đánh | Hitbox bật (`CB` 334) | Tư thế duỗi hết cỡ, giữ ngắn. Lao thẳng có vệt chuyển động | Giữ màu đòn tới hết pha Đánh |
| Hồi | Đứng yên mở sơ hở (`CB` 334) | Thân chùng, phát quang tắt bớt. Đây là lúc người chơi được khuyên đánh (`CB` 374) nên phải đọc là "đang yếu" | Phát quang về 50% |
| Choáng | Sao quay, thân co, vòng xanh dương quanh con vật, đồng hồ vòng đếm ngược. Choáng là ngắt rõ ràng, con vật đơ hẳn (`CB` 240, 625, 646) | Thân co gập, cánh hoặc vây cụp, trôi chậm xoay nhẹ. Phát quang tắt về khoảng 30% để vòng xanh dương trên sàn là thứ sáng nhất | Vòng xanh dương `#3D7BFF` trên sàn |
| Ngủ (Sau MVP) | Thân rủ, bong bóng Z, vòng tím (`CB` 241, 626) | Thân duỗi mềm, phát quang thở rất chậm | Tím, kiểm với bậc hiếm 4 (G17) |
| Bị lưới quấn (MVP với Arc Eel) | Súng lưới trúng cỡ M trở lên thì quấn 2 s, giảm 70% tốc độ (`CB` 147). Mục 7 chưa có hình (G2) | Thân giãy chậm. Lưới là một lớp phủ dùng chung cho mọi loài M, L, không vẽ lưới vào từng loài | Màu lưới theo màu Súng lưới của phần vật phẩm |
| Bị Lao từ móc (S) | Trúng S thì móc dây, giữ để kéo về phía mình (`CB` 302). Dây căng, con vật giật về phía người chơi (`CB` 646) | Dùng lại khung Choáng hoặc Trôi, nghiêng thân theo hướng dây | Dây theo màu Lao từ (ảnh mẫu: cam) |
| Trong Lồng mẫu (S) | Lồng mở khi bắt con đầu, chứa tối đa 3 con S, người bắt kéo lồng theo (`CB` 148) | Dùng lại khung Trôi thu nhỏ, đặt trong sprite lồng. Lồng là vật phẩm TOL-501 của phần vật phẩm | Giữ màu phát quang để nhận ra loài trong lồng |
| Bị bắt | Hiệu ứng lưới, con vật biến khỏi thế giới (`CB` 243). Súng lưới co lại, mẫu bay vào lồng, hiện số sao (`CB` 627) | Không cần hoạt ảnh thân riêng, là VFX | |
| Bị hạ | Vỡ ra, nguyên liệu trôi ra có viền sáng (`CB` 244, 629) | Không máu, không nội tạng (G13). Vỏ tách 3 tới 5 mảnh lớn, phát quang tan thành hạt rồi tắt trong khoảng 0,5 s, mảnh mờ dần. "Tắt sáng" đọc là chết mà không ghê, hợp bối cảnh coi Driftlife là sinh vật đáng thương | Vật rơi viền trắng ấm `#FFF4D6`, khác hẳn mảnh vỡ của xác con vật |
| Miễn choáng (Arc Eel) | Dùi xung làm nó sáng thêm, biểu tượng miễn (`CB` 630) | Bùng sáng màu phát quang của chính nó, không phải vàng hay đỏ, để không bị đọc thành báo trước | Xanh ngọc sáng gần trắng |

### Điểm đỏ hoặc vàng trên thân

GDD ghi săn mồi và lãnh thổ "có điểm đỏ hoặc vàng" (`CB` 636). Quy ước của bảng màu (`bang-mau` 57): điểm là chấm nhỏ, trầm, đứng yên, để không lẫn với lúc cả thân sáng báo đòn. Gợi ý thêm: đặt điểm đúng ở chỗ báo đòn sẽ bắt đầu sáng. Người chơi học được "chỗ này sẽ sáng lên" trước khi gặp đòn.

### Báo trước đọc được khi mù màu

Bảng màu đã kiểm (`bang-mau` 50): người chơi không phát sáng, báo đòn sáng cả thân và nhấp nháy. Gợi ý thêm: vàng và đỏ khác nhau thêm bằng nhịp, đỏ nhấp nháy nhanh gấp đôi vàng, để người mù màu đỏ lục vẫn phân biệt được. Kiểm bằng Proof Setup trong Photoshop (`task-sf1-vanh-dai-ngoai.md` bước 16).

### Dấu săn bắt (Sau MVP)

GDD ghi: từ chương 3, một phần cá thể ở Vành đai trong và Vùng trung tâm mang vết lưới năng lượng và vết cắt của quân The Wardens, Shardbrood Hatchling mang thẻ, Shardbrood Queen có sẹo cắt mô (`CB` 160). Loài Vành đai ngoài không có. Gợi ý: khi thiết kế loài Vành đai trong và Vùng trung tâm, chừa một mảng trơn trên sườn hoặc cánh để sau này dán thẻ và vết cắt như decal, không vẽ lại loài.

## 4. Tham chiếu sinh vật biển sâu thật

Chỉ lấy cấu trúc (cách cơ thể chia khối, cách phát sáng, tư thế), không chép màu hay hình nguyên con. Nguồn là trang Wikipedia tiếng Anh của từng loài.

| Sinh vật thật | Lấy cấu trúc gì | Dùng cho | Nguồn |
|---|---|---|---|
| Sea butterfly (Thecosomata) | Thân nhỏ tròn, hai "cánh" là chân bơi biến đổi, bơi bằng cách vỗ | Driftmoth: thân và đôi cánh | https://en.wikipedia.org/wiki/Sea_butterfly |
| Sea angel (Clione limacina) | Thân trong mờ, phần lõi trong có màu thấy qua da | Driftmoth: lõi phát quang sau lớp da mờ | https://en.wikipedia.org/wiki/Clione_limacina |
| Comb jelly (Ctenophora) | Các hàng lược chạy dọc thân, ánh sáng chạy thành sóng theo hàng | Phát quang chạy theo nhịp ở loài hiền | https://en.wikipedia.org/wiki/Ctenophora |
| Spotted eagle ray | Thân thoi, lưng có chấm, đuôi roi rất dài | Skitter Ray: silhouette và chấm sáng (khớp ảnh mẫu) | https://en.wikipedia.org/wiki/Spotted_eagle_ray |
| Mobula (devil ray) | Vây đầu cuộn, bơi bùng tốc độ, có loài nhảy khỏi mặt nước | Skitter Ray: tư thế lướt bùng | https://en.wikipedia.org/wiki/Mobula |
| Antarctic krill | Thân đốt nhỏ, có cơ quan phát quang (photophore) dưới thân, sống thành bầy rất dày | Sting Krill: thân, bầy, photophore làm điểm báo đòn | https://en.wikipedia.org/wiki/Antarctic_krill |
| Mantis shrimp | Tư thế co gập tích lực rồi bung rất nhanh | Sting Krill: tư thế Báo trước và Đánh của Lao chích | https://en.wikipedia.org/wiki/Mantis_shrimp |
| Electric eel | Thân dài, cơ quan điện chạy dọc phần lớn thân | Arc Eel: dải điện dọc sườn là điểm báo đòn của Phóng điện vòng | https://en.wikipedia.org/wiki/Electric_eel |
| Oarfish | Thân dải rất dài, vây lưng chạy suốt thân, mào ở đầu | Arc Eel: vây lưng dài dựng lên khi Cảnh giác (chỉ lấy hình, không lấy màu đỏ của vây) | https://en.wikipedia.org/wiki/Oarfish |
| Barbeled dragonfish (Stomiidae) | Hàng photophore dọc thân, hàm lớn nhiều răng | Arc Eel: đầu và hàm, điểm báo đòn của Lao cắn | https://en.wikipedia.org/wiki/Barbeled_dragonfish |
| Vampire squid | Màng nối giữa các xúc tu, có thể lộn màng trùm lên thân để tự vệ | Scrapmaw pha 1: xúc tu quấn che thân, mở ra khi Choáng | https://en.wikipedia.org/wiki/Vampire_squid |
| Decorator crab | Gắn vật lạ từ môi trường lên vỏ để ngụy trang | Scrapmaw: thân gắn phế liệu (lấy từ tên "Scrap") | https://en.wikipedia.org/wiki/Decorator_crab |
| Lamprey | Miệng tròn như giác hút, nhiều vòng răng | Scrapmaw: cái "maw" ở đầu | https://en.wikipedia.org/wiki/Lamprey |

## 5. Kiểm khi vẽ

Lấy từ `art/dinh-huong-art.md` 33 tới 37 và `HS` 34, áp riêng cho Driftlife:

| Kiểm | Đạt khi |
|---|---|
| Tô đen ở 108 px mỗi u, đặt 4 loài MVP cạnh Noor | Gọi đúng tên từng loài trong 1 giây |
| Thu về 1280x720 | Vẫn đọc được một con Sting Krill và một đàn Sting Krill |
| Đen trắng | Driftlife tách khỏi nền bằng độ sáng |
| Mù màu | Arc Eel đang báo trước vẫn khác Driftmoth đang trôi. Vàng khác đỏ |
| Tắt lớp `glow` | Vẫn đọc được hình khối |
| Đặt cạnh Jonas (slot 2) | Không nhầm màu phát quang Driftlife với màu slot (chờ G5) |
