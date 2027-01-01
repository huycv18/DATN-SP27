# Kế hoạch chuyển The Novent từ bản web sang Unity (GD-223)

Ngày 2026-12-31, người giữ: GDM. Trạng thái: nền và người làm đã chốt (mục 6), bắt đầu khi Lead mở xong Unity và MCP.

Lead: "chúng ta sẽ dừng phát triển ở bản Web mà sẽ chuyển game lên Unity", "Đây là chương trình quan trọng vì chúng ta sẽ dừng không phát triển html hiện tại nữa".

## 1. Đích đến

Bản Unity thay hẳn bản web khi đủ bốn điều:

1. Chơi từ menu tới hết chương 1 trên PC, luật và số như bản web 164.
2. Hai người chơi co-op trọn chương 1 trên hai máy.
3. Hình, tiếng, phim mở đầu ngang bản web 164 hoặc hơn.
4. Người chưa chơi tự đi hết ngày đầu, không cần ai chỉ.

Bản web dừng ở 164, giữ link để làm mẫu so. Không sửa gì thêm, trừ lỗi làm link không mở được.

## 2. Điểm xuất phát, đã đo

Nền chọn: nhánh `feat/graybox-chapter1` của Hào trong `huyhao27/The-Novent` (commit `e723968`, 2026-12-27). Chưa gộp vào `dev`, thử gộp thì không xung đột. Fetch lại 2026-12-31 21:55: Hào chưa có commit mới ở cả hai repo.

| Đo | Kết quả |
|---|---|
| Bảng số Unity so với web 130 | Trùng khít ở mọi bảng hai bên cùng có |
| Bảng số Unity so với web 164 | Lệch 12 bảng, thiếu 3 bảng (`FirstTripNode`, `OxygenDistance`, `PlayerBehavior`) |
| Bảng chỉ có ở Unity | 6: `Dialogue`, `Equipment`, `GameRule`, `Milestone`, `RecipeOutput`, `Room` |
| Mã web đổi từ 130 tới 164 | 173 file, thêm khoảng 15.900 dòng. Nặng nhất: giao diện, vẽ, Scrapmaw 3D, nhân vật 3D |
| GDD hệ thống đổi từ 130 tới 164 | 14 file |
| Kiểm thử Unity | Hào ghi 1345 đạt, bot chơi hết chương 6/6 seed. **Phòng chưa chạy lại** |
| Mạng | Chỉ đồng bộ ngày và buổi. Máy khách gửi yêu cầu thì đang bị bỏ (`PendingRequestForwarder`, việc 1B-03) |

Vì vậy đây là việc **đưa phần chênh 130 tới 164 sang, cộng co-op**, không phải làm lại từ đầu.

## 3. Luật của chương trình

1. **Bản web là mẫu, không dịch mã.** Mang sang luật, số, công thức, thứ tự xử lý và phép kiểm.
2. **Số chỉ có một nguồn:** `projects/game-moi/config`. Script xuất sang `Assets/_Project/Content`, không sửa tay hai nơi.
3. **Mỗi gói việc một nhánh `feat/<việc>`, cắt từ nhánh chung `feat/web-164-port`** (nhánh này cắt từ `feat/graybox-chapter1`). Tech Lead soát rồi gộp vào nhánh chung. Theo luật code của repo The-Novent. Không commit vào `dev` và nhánh của Hào. Push hay mở PR vào `dev` thì chờ Lead bảo.
4. **Đổi trạng thái chung phải đi qua `IRequestChannel` ngay từ đầu**, kể cả khi mới chơi một mình. Viết tắt chỗ này là phải viết lại khi làm co-op.
5. **Xong nghĩa là:** test mới đạt, trọn bộ EditMode đạt, có ảnh hoặc clip trong game đặt cạnh bản web 164, và gd-qa chấm ĐẠT.
6. **Không thêm tính năng mới** cho tới hết chặng 5. Ý mới ghi vào backlog.
7. **Một Editor trên laptop này.** Tech Lead giữ Editor, các Dev khác viết luật C# thuần và test chạy ngoài Editor.

## 4. Các chặng

Cỡ: S là một việc gọn, M là vài file trong một module, L là chạm nhiều module. Chưa ghi ngày vì chưa có số đo tốc độ làm Unity của nhóm. Đo ở chặng 0 và 1 rồi mới đặt mốc.

**Lead chưa chơi tay được (Lead 2027-01-01).** Chỗ nào ở các cổng ghi Lead chơi hay Lead duyệt thì GDM cho thử bằng máy rồi làm tiếp, không dừng chờ:

- Bot chơi hết chương 6 seed và ca hết Oxy.
- Chạy game trong Play Mode, giả lập phím như người chơi, đi hết các việc của gói, chụp ảnh đặt cạnh ảnh 164.
- Co-op: hai bản game trên cùng một máy, có ca rút mạng.
- Cảm giác bay, độ khó boss và người mới có hiểu không thì máy không đo được. Ghi vào mục "Nợ chơi tay" ở cuối file, không ghi là đã đạt.

### Chặng 0. Dựng nền chung

| Mã | Việc | Cỡ | Xong khi |
|---|---|---|---|
| U-001 | Mở `F:\The-Novent` ở nhánh của Hào, nền tảng Windows | S | Console 0 lỗi. **Xong 2026-12-31** |
| U-002 | Chạy trọn EditMode và bot 6 seed trên máy này | S | Có số đạt, trượt thật, ghi vào báo cáo. **Xong 2026-12-31**, `production/reports/2026-12-31-unity-so-do-goc.md` |
| U-003 | Lead và GDM chơi trọn chương 1 bản Unity | S | Danh sách lỗi và chỗ khác cảm giác |
| U-004 | Tạo nhánh chung `feat/web-164-port` từ nhánh của Hào, kéo đủ submodule asset | S | Mở lên có tranh và tiếng, không thiếu file. **Xong 2026-12-31**, chưa xem tay trong Play Mode |
| U-005 | Dọn nợ kỹ thuật Hào ghi ở `plans/2026-12-25-graybox-chapter1.md`, mục Còn lại | M | Từng dòng có kết luận: sửa ngay, để chặng 4, hoặc bỏ. **Xong 2026-12-31**, không gì phải sửa ngay, `production/reports/2026-12-31-unity-u005-no-ky-thuat.md` |
| U-006 | Script xuất số và chữ từ `config`, `strings` sang Unity, kèm phép so tự động | M | Chạy lại ở số web 130 thì ra đúng file Hào đang có. Sáu bảng chỉ có ở Unity có nguồn rõ. **Xong 2026-12-31**, `tools/xuat-unity.mjs`, 42 file 0 lệch |
| U-007 | Đóng băng bản web: gắn tag bản 164, chụp bộ ảnh và clip mẫu mọi màn | S | Có thư mục mẫu để so ở mọi chặng sau. **Xong phần ảnh 2026-12-31**: 142 ảnh ở `the-novent-luu-tru/mau-web-164`, tag `web-164`. Clip chuyển động quay khi tới gói cần so (U-201, U-302, U-304) |

**Cổng 0:** nhánh chung chơi được hết chương 1 trên máy của Lead.

### Chặng 1. Luật và số ngang bản 164

| Mã | Việc | Nguồn | Module Unity | Cỡ |
|---|---|---|---|---|
| U-101 | Đưa 12 bảng lệch và 2 bảng thiếu sang (`PlayerBehavior` chỉ sim đọc, không mang). **Đã sang phần chép ngay được**, còn 9 file đi cùng gói luật | `config/chuong-1` | Content | M |
| U-102 | **Đã gộp 2026-12-31.** Oxy 360 và 480, hao nhanh hơn khi đi xa | GD-179 | Player | M |
| U-103 | **Đã gộp 2026-12-31.** Bỏ phanh, thả tay là tự hãm | GD-172 | Player, Input | M |
| U-104 | **Đã gộp 2027-01-01**, có hình trạm bơm và mức trên nút giữ. Bơm Oxy bằng tay ở Cửa khí | GD-211 | Station, Player | M |
| U-105 | **Đã gộp 2027-01-01**, sương tách sang U-115. Map theo ngày: một map cả ngày, đồ đã lấy thì hết, vùng đã mở giữ qua ngày | GD-158, 170, 176 | Expedition, Map | L |
| U-106 | **Đã gộp 2026-12-31.** Quanh trạm 40 u không có Driftlife | GD-177, 215 | Map, Creatures | S |
| U-107 | Bỏ neo: "Khoang neo" thành "Khoang hãm xoay", "bộ hãm". **Đã gộp 2026-12-31**, hình còn vẽ mỏ neo đi cùng U-307 | GD-212, 218 | Station, Story, chữ | M |
| U-108 | **Đã gộp 2026-12-31**, kèm G8 và G44b. Bảy món hàng mới và công thức, màn chuẩn bị hiện đủ nguyên liệu từng món (G11b) | GD-183 | Trade, Workshop | M |
| U-109 | **Đã gộp 2027-01-01.** Nâng cấp tốn Tally cộng vật liệu, nâng dụng cụ | GD-142 | Workshop, Equipment | M |
| U-110 | **Đã gộp 2027-01-01**, bong bóng hình của Tikko (G51b) đi với U-203. Chuyến đầu đủ đồ sửa, tối ngày 1 bán cho Tikko, cảng chạy tạm nhận tàu ở dock 3 (G51, G80) | GD-166, 186 | Expedition, Trade, Story | M |
| U-111 | **Luật đã gộp 2026-12-31**, bot hạ trong 72 giây (cũ 39 tới 50), chưa ai xem trong Play Mode, phần camera chưa làm. Luật Scrapmaw mới: đổi nhịp theo neo, lao vào vách mới lộ lõi, phase 2 to hơn, camera trận lùi khung 5,7 ra 6 và lệch tối đa 4 u về phía boss | GD-147, 148, 164, 167 | Creatures | L |
| U-112 | **Đi, chạy, bảng tên cửa đã gộp 2027-01-01.** Tách đi bộ và chạy trong trạm, cửa mở tại chỗ | GD-146, 161 | Player, StationViews | M |
| U-112b | **Đã gộp 2027-01-01.** Cửa mở tại chỗ ở phòng có tranh: ghép tranh nhiều phòng, cắt theo nóc, hết đường nối lộ ra khi đứng ở buồng ngủ. Mẫu: web `tram/ve.mjs` dòng 445 tới 545 | GD-146 | StationViews | M |
| U-114 | **Đã gộp 2027-01-01.** Đón tàu theo món: chọn tàu hợp món (G20b), giao đúng thì tàu lành rồi mới rời (G34b) | GD-183 | Trade, TradeViews | M |
| U-115 | **Đã gộp 2027-01-01**, còn lẻ: mây lặp đều thành hàng, thiếu câu tả vùng. Sương trên bản đồ: chỉ mở chỗ đã bay tới, ô đã mở giữ mãi trong ván, sáng như nhau, co-op dùng chung. Kèm dấu quặng và hộp trên bản đồ. Unity đang vẽ cả map. Mẫu: web `tools/index.mjs`, tìm `suong`, `moO` | GD-170 | Map, UI/Map, Core/Save | M |
| U-113 | **Đã gộp 2027-01-01**, chưa thử trên một bản lưu số 1 thật. Tăng phiên bản bản lưu, bản cũ thì báo rõ. Bản lưu map trong ngày kèm phiên bản bộ sinh map (web: `BAN_GAME`) | Đổi dữ liệu ở U-105, U-109 | Core/Save | S |

Không mang G14b (đổi hàng cũ trong bản lưu web): bản Unity chưa có người chơi ngoài phòng nên không có bản lưu cũ cần giữ. Bốn nhánh chuyển bản lưu cũ ở `cot-truyen.md` mục 2.5 cũng vậy.

"Neo" của Scrapmaw là ba neo giữ boss, **giữ nguyên**. U-107 chỉ đổi neo của trạm.

**Đo lại sau U-110:** sau U-108 bot hết chương ở ngày 5 tới 7, trước là 4 tới 5, vì bot còn giữ Quặng theo giá sửa phòng cũ. Còn lệch sau U-110 thì mới xét số. Lúc 22:22 còn 7 file lệch bản 164: AttackPattern, AttackSet, ThamSoDon (U-111), Ingredient, UpgradeLevel (U-109, U-110), VfxProfile (U-306), BeltShape.

**Cổng 1:** không bảng nào lệch bản 164. Bot chơi hết chương 6/6 seed. Bot không đo được cảm giác, nên Lead bay thử, đánh boss thử rồi mới qua.

### Chặng 2. Mở đầu, hướng dẫn, giao diện

| Mã | Việc | Nguồn | Cỡ |
|---|---|---|---|
| U-201 | **Đã gộp 2027-01-01**, còn chụp lại cảnh 5 và 6 sau khi thay 26 hình mép sạch. Phim mở đầu tám cảnh, phụ đề tách lớp, bỏ qua, xem lại | GD-207, 219 | L |
| U-202 | **Đã gộp 2027-01-01.** Màn tải tranh C, chuyển cảnh ra vào trạm, cửa tròn | GD-208, 216, 221 | M |
| U-203 | **Đã gộp 2027-01-01**, bong bóng hình Tikko, hình vẽ trong Sổ tay và bảng TempPort đi cùng U-207. Toàn bộ lời thoại và chữ mới | GD-175, 218 | M |
| U-204 | **Đã gộp 2027-01-01**, đường ngắm và dấu đích tách sang U-211, chưa nhìn phao tập bắn, tờ hình Tikko bay, nút X ở Cài đặt và Tạm dừng. Ô nhiệm vụ có danh sách vật liệu, vệt sáng chỉ đường, dạy bắn, bớt câu hướng dẫn, nút Bản đồ và các nút đầu màn nền kem như web | GD-181, 205, 206, 209 | L |
| U-205 | **Đã gộp 2027-01-01**, còn góc vàng ở 25% phải nét đứt và nháy, vạch ngắm cho tay cầm. HUD buổi trong ngày, quãng cách tới trạm, dấu về trạm, kim neon, hình cảnh báo Oxy ở 50%, 25%, 10% (HUD-21) | GD-178, 179, 210, 213 | M |
| U-205b | **Đã gộp 2027-01-01.** Sửa năm chỗ HUD lệch web: bốn góc nét đứt nháy ở 25%, nền cho chữ "Oxy thấp", ô dụng cụ chưa chọn, bỏ vòng cam chỗ tương tác, thẻ tên phòng đúng font | GD-210 | S |
| U-206 | **Đã gộp 2027-01-01.** Menu chính động, poster bốn nhân vật, thẻ chọn neon, chọn được cả bốn người (Unity mới có Việt và Niamh), nối dấu Jonas và Mei trên bản đồ. Giữ hàng chọn Một mình, online, LAN trên màn Thế giới mới vì co-op là cách chơi chính | GD-194, 200, 201, 202 | M |
| U-207 | **Đã gộp 2027-01-01**, bảng dịch vụ tàu chưa so ảnh 73. Màn Cảng giờ giao thương giống web 164: thẻ đơn cạnh dock, bảng menu và Fabricator, ống đo, chữ trên sàn đọc được. Ô tiền dùng đồng Tally, hàng dễ phân biệt | GD-180, 199 | M |
| U-208 | **Đã gộp 2027-01-01**, giọng để U-308. Hai khách Elonko và Trumbo | GD-195, 198 | M |
| U-208b | **Đã gộp 2027-01-01**, chưa nhìn cảnh bay thử, Trumbo mới thử mở và bỏ qua. Cảnh tàu khách lúc nói chuyện ở trạm, cảnh Elonko bay thử theo số vòng | GD-195, 198 | S |
| U-209 | Kín màn ở 16:9, 16:10 và 21:9 | GD-152, 222 | M |
| U-210 | **Đã gộp 2027-01-01**, cỡ chữ 125% mới xem ở Xưởng và Cửa khí. Bốn chỗ đổi cách hiện: Cargo dạng danh sách cuộn, cỡ chữ 90 tới 125%, đơn tàu và thẻ dịch vụ chỉ có vạch không ghi giây (HCH-06, 18), dock chỉ ghi chữ khi chưa dùng được (HCH-17) | `ux-ui.md` | S |
| U-211 | **Đã gộp 2027-01-01**, chưa cầm tay cầm thật. Ngắm bằng cần phải của tay cầm, đường ngắm và dấu đích như web | GD-209 | S |

**Cổng 2:** Lead chơi ngày đầu trên bản Unity và duyệt.

### Chặng 3. Hình 3D, hoạt ảnh, tiếng

| Mã | Việc | Nguồn | Cỡ |
|---|---|---|---|
| U-301 | **Mẫu thử:** một nhân vật 3D có xương trong Unity, che khuất đúng với hình 2D. **Đạt 2026-12-31**, xuất GLB từ mã web dùng được, không phải dựng lại model | GD-150 | M |
| U-302 | **Phần một xong 2026-12-31: cả bốn người, hai bộ đồ. Phần hai còn lò xo đồ treo, ghim bàn chân, dáng ngạt, răng cưa ở viền.** Bốn nhân vật chính và động tác bay, đi, chạy, cầm dụng cụ | GD-144, 150, 168, 217 | L |
| U-303 | **Đã gộp 2027-01-01**, đủ vòng test. Ingrid và Linh 3D, đi lại và làm việc | GD-182 | M |
| U-304 | Phase 1 đã gộp 2027-01-01, phase 2, rời tổ và chết có mã ở `8d070af`, chưa test. Scrapmaw 3D hai phase, rời tổ, chết | GD-163, 167, 169 | L |
| U-305 | **Đã gộp 2027-01-01**, chưa nhìn lúc trúng đòn và bị kéo trong chuyến thật. Driftlife chuyển động mượt | GD-149, 162 | M |
| U-306 | **Đã gộp 2027-01-01**, bóng theo dáng để sau công tắc, chờ Lead chọn. Bóng theo dáng thật, chớp trúng đòn, hiệu ứng, nền và mép màn tối dần theo quãng cách trạm | GD-143, 165, 173, 179 | M |
| U-307 | Tranh mới và tranh đổi từ 130 tới 164: đưa sang 207, thay 20, gỡ 38. **Phần Art xong 2026-12-31**, hình xếp sẵn ở `the-novent-luu-tru/hinh-unity-164`, Tech Lead nhập theo từng gói | `ban-giao/unity/hinh-130-164.csv` | M |
| U-308 | Codex xong, GDM đã soát 2027-01-01, gộp sau U-405. Còn nợ tiếng đồng xu ở báo cáo cảng. Tiếng, giọng, nhạc mới. Đếm 2027-01-01: Unity thiếu 60 trên 158 tiếng và 62 trên 98 câu giọng của `am-thanh/goc`, nhạc đủ. Âm nào web 164 không dùng thì bỏ | GD-145, 153, 198, 207 | M |
| U-309 | Kịch bản camera, chỉ lấy phần PC | GD-184 | S |

U-301 làm **ngay trong chặng 1**. Model 3D của bản web phần lớn dựng bằng mã, nên phải biết sớm xuất sang Unity được tới đâu.

**Cổng 3:** đặt ảnh Unity cạnh ảnh mẫu 164 ở từng nơi, Lead duyệt.

### Chặng 4. Co-op hai người

Phần nền (U-401 tới U-403) chạy **song song từ chặng 1**, không đợi tới cuối.

| Mã | Việc | Cỡ |
|---|---|---|
| U-401 | Máy khách gửi được yêu cầu tới host, có mã giao dịch chống làm hai lần. **Đã gộp 2026-12-31**, chưa thử hai bản game riêng và Relay. Thiết kế và lỗi đã soát `unity-co-op.md` | L |
| U-402 | **Đã gộp 2027-01-01**, hai bản game qua LAN trên một máy: vào lại đúng chỗ, trừ khi khách bị tắt ngang (U-402b). Chỗ người chơi 1 tới 4, giữ 15 giây khi rớt mạng | M |
| U-402b | **Đã gộp 2027-01-01**, đủ vòng test ở `e2be484`. Khách bị tắt ngang thì host LAN vẫn nhận người vào lại và người mới. Làm sau U-404. Chi tiết: `unity-co-op.md` | S |
| U-403 | **Đã gộp 2027-01-01**, hai bản game qua LAN trên một máy thấy nhau. Chưa thử Relay. Hai người thấy nhau bay và đi trong trạm | M |
| U-404 | **Đã gộp 2027-01-01**, còn lỗi ở U-404b. Cùng map, node, Driftlife, đồ rơi. Host nhận Oxy còn lại của khách khi về trạm và tự kiểm khách đứng đúng chỗ bơm (dư từ U-104). Khách nhận seed map ngày và danh sách đồ đã lấy (dư từ U-105) | L |
| U-404b | **Đã gộp 2027-01-01**, đủ vòng test ở `e2be484`. Chủ phòng còn ở ngoài thì khách ở hành lang phải có nút Về trạm. Hàng đợi gói tin đầy ở máy khách. Thử bắt Driftlife, đồ rơi, kết chuyến, Cinder bằng hai bản game | M |
| U-405b | Truyện và mốc gửi từ host sang khách: hiện khách xem lại cảnh tỉnh dậy sau mỗi chuyến. Dev 3. Làm trước U-408 | M |
| U-405 | Codex xong, GDM đã soát 2027-01-01, chờ gộp và thử hai bản game. Kho, chế, nâng cấp, sửa khoang, dụng cụ theo từng người | L |
| U-406 | Người chết ngạt tự chọn giữ 1 đơn vị dù người kia về an toàn (K2). Ngạt, chia Oxy, cùng kéo buồng ngủ đông | M |
| U-407 | Cảng hai người, Scrapmaw hai người | L |
| U-408 | Thoại, phim, tạm dừng khi có hai người. Phần gửi truyện và mốc sang khách đã tách ra U-405b | S |

**Cổng 4:** hai máy chơi từ đầu tới hết chương 1, không dùng lệnh gỡ lỗi. Rút mạng giữa chừng vào lại vẫn còn đồ.

### Chặng 5. Nghiệm thu

| Mã | Việc | Xong khi |
|---|---|---|
| U-501 | Bản build Windows chạy trên máy không cài Unity | Chơi hết chương, log không lỗi |
| U-502 | Tốc độ khung, nhả tranh phòng ở xa khỏi bộ nhớ | Đạt mức Lead chốt ở máy yếu nhất của nhóm |
| U-503 | Chấm theo tab MVP Criteria Checklist | gd-qa ĐẠT từng dòng |
| U-504 | Playtest người mới, một người và hai người | Tự đi hết ngày đầu |
| U-505 | Soát nguồn và giấy phép của nhạc, giọng, font, hình | Có danh sách ghi công đủ |

## 5. Không mang sang

- Điều khiển chạm, bố cục điện thoại, gói hình nhỏ cho điện thoại.
- Cách vẽ, bộ nhớ hình, tự hạ chất lượng của trình duyệt.
- GD-220 (gộp file trong gói web): hủy.

Các mã web còn lại từ GD-142 tới GD-222, đã soát:

| Mã | Đi đâu |
|---|---|
| 151, 154, 156, 160, 185, 188, 190, 193, 196, 203, 204 | Chỉ cho điện thoại hoặc trình duyệt, bỏ |
| 187, 191, 192 | Toàn màn hình, icon, tên game: đặt trong Project Settings lúc làm U-501 |
| 155 | Tranh Cảng và bến nối dài: vào U-307 |
| 157, 214 | Bỏ vạch đứt và vòng chân: kiểm ở U-306 |
| 159, 171 | Bảng cheat: thêm vào DevTools có sẵn ở Unity khi cần |
| 189 | Tờ Tikko chỉ bay một lần: kiểm ở U-204 |
| 174 | Wiki, không phải code game |
| 197 | Đã gỡ, không làm |

## 6. Ai làm gì

Lead chốt 2026-12-31: "tạm thời chúng ta sẽ làm hết hào ko tham gia. nhưng mà chúng ta sẽ làm trên base của Hào". Phòng mình làm toàn bộ, kể cả mạng và co-op. GDM hiểu là Vinh, Vũ, Hoàng cũng chưa tham gia.

| Người | Phần |
|---|---|
| Tech Lead | U-001, U-002, U-004 tới U-006, U-401. Chia việc Dev, giữ Editor, soát và gộp nhánh |
| Dev 1 | U-301 tới U-304 cùng Art Lead, U-309 |
| Dev 2 | U-102, 103, 104, 112, 205, rồi U-403, U-406 |
| Dev 3 | U-105, 106, 111, 305, rồi U-404 |
| Dev 4 | U-101, 113, phép so với bản web, U-402, U-501, U-502 |
| Dev 5 | U-107 tới U-110, U-114, U-207, U-208, rồi U-405, U-407 |
| Dev 6 | U-201, 202, 203, 204, 206, 209, 210, 306, 308, U-408 |
| Art Lead | U-007 phần ảnh mẫu, U-307, xuất model 3D |
| gd-ux, gd-story | Luật và chữ cho U-203, U-204, soát sau khi ráp |
| gd-qa | Chấm từng cổng, U-503, U-504 |
| GDM | U-003 cùng Lead, U-505, nghiệm thu, báo Lead |

Tối đa 2 Dev Claude chạy cùng lúc theo chế độ tiết kiệm token. Việc đi trước: U-006, U-101, U-301, U-401.

## 7. Rủi ro

| Rủi ro | Cách giảm |
|---|---|
| Mốc MVP trong kế hoạch của nhóm dev là 2026-12-31, co-op chưa xong | Lead đặt lại mốc sau chặng 0 |
| Nhóm dev vẫn đẩy code vào `dev` trong lúc phòng làm, về sau khó gộp | Tech Lead xem `dev` mỗi cổng, có đổi thì gộp vào nhánh chung ngay. Lead báo nhóm dev biết phòng đang giữ phần này |
| Phòng chưa từng làm mạng, không còn người của nhóm dev đỡ phần này | U-401 làm sớm và nhỏ: một yêu cầu đi từ máy khách tới host. Kẹt quá hai lần thì báo Lead |
| Model 3D xuất từ mã web không dùng được trong Unity | U-301 thử sớm. Đường lùi: dựng lại model đó |
| Laptop 16 GB RAM, 27 phiên cùng Unity dễ hết bộ nhớ | Một Editor. Trước khi chạy Unity thì đóng các phiên không dùng |
| Sửa số hai nơi rồi lệch nhau | U-006 làm trước mọi gói luật |
| Co-op để cuối mới lộ lỗi | Nền mạng chạy song song từ chặng 1, luật 4 ở mục 3 |

## 8. Chờ Lead chốt

1. Mốc MVP mới, sau khi có số đo ở chặng 0.

Đã chốt 2026-12-31: phòng làm hết phần code, trên nền nhánh của Hào.

## 9. Nợ chơi tay

Người thật phải thử trước khi coi Unity thay được bản web. Máy đã thử không có nghĩa là các dòng này đạt.

| Việc | Từ gói |
|---|---|
| Cảm giác bay khi thả tay tự hãm, nhịp thiếu Oxy | U-102, U-103 |
| Trận Scrapmaw khó hay dễ, đọc được đòn không | U-111 |
| Đi, chạy bằng Shift và tay cầm thật, qua cửa | U-112, U-112b |
| Giữ nút bơm Oxy có thấy phiền không | U-104 |
| Phiên bán theo món, thẻ chỉ có vạch có đủ rõ không | U-114, U-210 |
| Người mới tự đi hết ngày đầu | U-504 |
| Hai máy thật qua mạng | U-401 trở đi |
