# Đề Dev, Unity đợt 1 (GD-223)

Người giao: Tech Lead (`local_024d0ac2-2efb-493d-acc7-04211011f60a`), 2026-12-31. Web 164 là mẫu, Unity phải ra cùng luật và số.

## Luật chung

1. Đọc `.claude/CLAUDE.md` và `.claude/rules/{architecture,coop,csharp,tests}.md` trong worktree của mình. Tìm bằng grep, đọc đúng đoạn.
2. Chỉ sửa trong worktree của mình dưới `F:/wt/`. **Không mở Unity ở đó, không gọi MCP của Unity, không đụng `F:/The-Novent`.** Không sửa tay `.unity`, `.prefab`, `.asset`, `.meta`. Cần đổi những file đó thì ghi vào báo cáo, Tech Lead làm trong Editor.
3. File `.cs` mới thì để Tech Lead sinh `.meta`.
4. Số và map không sửa tay. Đứng ở repo DATN-SP27: `node projects/game-moi/tools/xuat-unity.mjs --den F:/wt/<việc> <Bảng>`.
5. Tự kiểm: `python -X utf8 projects/game-moi/tools/unity/bien-dich.py F:/wt/<việc>` phải ra 0 hỏng. Lệnh này chỉ biên dịch, không chạy test. Báo rõ là test chưa chạy, Tech Lead chạy trong Editor.
6. Luật mới phải có test EditMode. Test cũ trượt vì số đổi theo web thì sửa số, không nới phép kiểm.
7. Trạng thái chung đổi qua `IRequestChannel`. Không thêm tính năng ngoài web 164. Bỏ phần chỉ dành cho điện thoại và màn chạm.
8. Commit vào nhánh của mình, add theo đường dẫn, không dòng ghi công Claude, không push.
9. Bị hỏi quyền hay chặn quyền thì dừng bước đó và báo GDM (`local_4ac8eb7b-32e2-4a52-916f-323a8e867817`), không tìm đường vòng.
10. Xong hoặc kẹt thì nhắn Tech Lead, tối đa 5 dòng: commit, đã kiểm gì, chỗ nào khác web, việc cần làm trong Editor.

## Dev 2: U-102 và U-103

Worktree `F:/wt/u102`, nhánh `feat/u102-oxy-ham`. Hai commit riêng.

| Việc | Luật ở web 164 | Xong khi |
|---|---|---|
| U-102 Oxy hao theo quãng cách | `greybox-web/src/player/oxy.mjs`, commit `00755502`, GD-179. Bảng `OxygenDistance`, và ở `ThamSoDon`: `DistanceOxyReduction`, `OxygenHudRule`. Dung tích 360 và 480 đã vào sẵn | Test đủ các mốc 80, 240, 480 u, giữa hai mốc, ngoài mốc cuối, có và không có Suit cấp 1, và trong Cinder. HUD có dữ liệu mức một dấu, hai dấu để đọc, phần vẽ để U-205 |
| U-103 Bỏ phanh | `greybox-web/src/player/movement.mjs`, commit `ac6d00e6`, `6d09a559`, `e237bcbf`, GD-172 | Gỡ lệnh phanh khỏi Input, luật bay, âm thanh, hiệu ứng, chữ hướng dẫn. Thả tay hãm 16, choáng và lực ngoài giữ 12. Có test từng ca |

Số 16 nằm trong map: chép `BeltAndCinder` bằng script ở commit U-103. File đó mang theo số của U-105 và U-106 (`SeedStrategy`, `SpawnRules`, cửa tròn): không viết luật cho phần ấy, chỉ báo nếu nó làm gãy mã đang đọc. Phím phanh gỡ thế nào trong file Input Actions thì ghi vào báo cáo nếu phải làm trong Editor.

## Dev 5: U-107

Worktree `F:/wt/u107`, nhánh `feat/u107-bo-neo`.

Bỏ "neo" của trạm: "Khoang neo" thành "Khoang hãm xoay", bộ phận tên là "bộ hãm". Mẫu: commit `9d143c73`, `656ded28`, `e760d6c9` và `adc8ab10`, GD-212 và GD-218.

1. **"Neo" của Scrapmaw là ba neo giữ boss, giữ nguyên.** Phân biệt từng chỗ, không thay hàng loạt.
2. Phạm vi: `Content/Text/*.csv`, chữ nằm trong mã, tên hiện trên bản đồ, nhiệm vụ, mốc C1.2. ID như `KH04`, `EmberMooring` giữ nguyên.
3. `Room` và `Milestone` sửa ở nguồn `projects/game-moi/config/unity-rieng/` (hai file này Dev 5 được sửa và commit vào `main` của DATN-SP27, add đúng hai đường dẫn), rồi xuất sang worktree.
4. Lời thoại lấy đúng theo `strings/strings.tsv`, không tự viết. Câu Unity đang dùng mà web đã bỏ thì liệt kê, để U-203.
5. Báo danh sách hình và cảnh còn vẽ mỏ neo, không sửa hình.
6. Xong khi: grep chữ "neo" chỉ còn neo của Scrapmaw và từ khóa mã, mỗi chỗ còn lại có lý do trong báo cáo. Không đụng câu về phanh, đó là phần của Dev 2.

## Tình trạng, 2026-12-31 tối

U-401 và U-107 đã gộp vào `feat/web-164-port`: EditMode 1350 đạt, 0 trượt. U-102 và U-103 soát xong, còn ở nhánh riêng: gộp vào thì 14 ca của `MapBuilderGoldenTests` trượt, vì số map đã là bản 164 mà luật sinh vật và map mẫu còn là bản 130. U-106 gỡ chỗ này.

## Dev 3: U-106

Worktree `F:/wt/u106`, nhánh `feat/u106-quanh-tram`, cắt từ `feat/u102-oxy-ham`.

1. Mang luật rải của web 164 sang `Gameplay/Map`: `CreatureEmberRadius` 40, `CreatureEmberGroupMax` 0, `CreatureFullDistance`, `EmberCreatureDistance` 44 tới 48, và `OreBonus`. Mẫu: `greybox-web/src/map/ghep-dang.mjs` (quanh dòng 119, 429, 450, 491) và `dang.mjs`, commit `44856918`, `a1542622`, GD-177, GD-215.
2. Ghi lại `Tests/EditMode/Gameplay/Map/Golden/maps.json` **bằng cách chạy mã web 164**, không lấy đầu ra của Unity làm mẫu. Giữ nguyên dạng file và danh sách seed. Script ghi để ở `projects/game-moi/tools/unity/`, commit vào `main` của DATN-SP27 đúng một đường dẫn. `geometry.json`, `rim.json` cũng ghi lại nếu dữ liệu nguồn đổi.
3. Web 164 đổi map theo ngày (`SeedStrategy` là `WorldDay`, U-105). Gói này chỉ lo cùng seed thì ra cùng map, chưa đổi cách chọn seed. `BeltShape` cũng chưa chép: nếu map mẫu cần nó thì báo Tech Lead kèm lý do, đừng tự chép.
4. Test mới: nhiều seed, không Driftlife nào trong 40 u quanh cửa khí.

## Dev 5: U-108

Worktree `F:/wt/u108`, nhánh `feat/u108-hang-moi`, cắt từ `feat/web-164-port`.

1. Bảy món hàng mới và công thức theo GD-183: chép `TradeProduct` bằng script. Với `Ingredient` thì thêm lựa chọn vào `projects/game-moi/tools/xuat-unity.mjs` để chỉ chép các dòng có `Use` là `Trade`, giữ nguyên dòng khác (chúng thuộc U-109, U-110), có test trong `xuat-unity.test.mjs`. `--kiem` vẫn phải báo lệch.
2. Đổi mọi chỗ đang gắn mã hàng cũ (`CGO-102`, `103`, `104`, `109`, `113`, `151` tới `154`): `GameRule`, chữ, hình, bot, test. Hàng nay có công thức hai nguyên liệu, kiểm luật nạp máy, trừ kho và mất nguyên liệu khi không dùng.
3. Mẫu: `greybox-web/src/trade`, tìm commit bằng `git log --grep=GD-183`. Hình món hàng thiếu thì liệt kê mã, không vẽ.
4. Bot chơi hết chương phụ thuộc hàng để bán, nên báo rõ chỗ nào trong bot đã sửa.

## Tình trạng, 2026-12-31 khuya

U-102, U-103, U-106, U-108 đã gộp. Nhánh chung `b294763`: EditMode 1371 đạt, 0 trượt, bot 6/6. Bot hết chương ở ngày 5 tới 7, trước U-108 là 4 tới 5: bot giữ Quặng cho giá sửa phòng cũ nên bỏ trống vài tối. Đo lại sau U-110, chưa sửa số.

## Dev 1: U-301

Worktree `F:/wt/u301`, nhánh `feat/u301-viet-3d`. Mục tiêu: trả lời được model 3D của bản web có dùng được trong Unity không, trước khi xuất ba người còn lại.

1. Đọc `C:/Users/AHy/the-novent-luu-tru/glb-viet-164/DOC-TRUOC-U301.md` rồi `doc-truoc.md` cùng chỗ. Gói đọc GLB (glTFast 6.21.0) đã có sẵn trong dự án, không cài thêm.
2. Trong Unity nhân vật đang vẽ bằng `Gameplay/Visuals/Character/SheetCharacter.cs`, lấy qua `VisualCatalog`. Viết bộ hiển thị 3D thay vào cùng chỗ, code bên ngoài không phải đổi: clip theo trạng thái (đứng, đi, chạy, trôi, bay, Dash, cầm và dùng dụng cụ), dụng cụ gắn ở `toolSocket`, thân trên xoay theo hướng mặt sau khi clip chạy (GD-217).
3. Che khuất với tranh 2D là câu hỏi chính. Đọc cách `Shared/Stage` và shader `Novent/Painting` xếp trước sau, rồi chọn cách để người đứng sau vật thì khuất, đứng trước thì che. Ghi cách chọn và lý do vào báo cáo.
4. Shader: tô bóng hai mức và viền ngoài, theo công thức cuối `doc-truoc.md`. Kính mũ, lò xo, ghim bàn chân để U-302.
5. Mọi việc trong Editor gom vào một menu `Novent/Art/Build Viet 3D (trial)` tự tạo prefab, controller, vật liệu, và một cảnh thử ở `Scenes/Dev/` có vài vật 2D. Tech Lead chép GLB vào `Assets/NoventAssets/Characters/Viet/`, chạy menu, chụp và gửi ảnh lại. **Chưa thay nhân vật trong game thật.**
6. Dừng sớm nếu thấy GLB không dùng được: báo ngay kèm lý do, không cố sửa model.

## Dev 1: U-301 đạt, làm tiếp U-302 phần một

Kết quả U-301 trong Editor: dựng không lỗi, EditMode 1383 đạt. Cỡ, màu, viền, clip đi và bay khớp web. Che khuất đúng cả với tường thử và tranh thật ở Khoang hãm xoay: đứng sau thì bị che và hiện mờ, đứng trước thì vẽ trọn. Ảnh: `C:/Users/AHy/the-novent-luu-tru/anh-unity/u301/`. Nhánh chung ở `7fc0c40`, làm tiếp ở `F:/wt/u301` sau khi `git merge feat/web-164-port`.

1. **Nhẹ bớt phần tự sinh.** `Built/` của riêng Việt nặng 44 MB vì clip bị chép ra dạng chữ. Trỏ thẳng vào clip trong GLB, phần chạy một lần thì giữ ở khung cuối bằng code. Mục tiêu dưới 1 MB một người, để commit được. Tạm thời `Built/` và cảnh thử nằm ngoài git.
2. Đưa Việt 3D vào game thật qua `VisualCatalog` và chỗ tạo nhân vật, chỉ Việt. Ba người còn lại vẫn dùng tấm hình cũ cho tới khi có GLB. Có một công tắc để quay về bản 2D.
3. Người ăn theo sắc và độ sáng của phòng, của trời như nhân vật 2D đang ăn. Lúc này người 3D sáng trắng hơn cảnh.
4. Kính mũ trong thấy mặt, như ảnh `so-voi-game.png`.
5. Cầm dụng cụ khi bay: chân vẫn bay, chỉ thân trên cầm và bắn.
6. Lò xo, ghim bàn chân, ngạt, răng cưa ở viền: để phần hai.

Bổ sung cho mục 3: phòng ngả cam là lỗi chung ở `LightMap`, đã sửa ở nhánh chung `fix/room-light-tint`. Gộp `feat/web-164-port` vào rồi mới chỉnh sáng cho người. Xong thì bỏ hẳn đường vẽ 2D của Việt, không để hai người chồng lên nhau.

## Dev 1: ba người còn lại

U-302 phần một đạt và đã gộp (`35bb025`): Việt 3D chạy ở trạm, chuyến bay, cảng. Ảnh `gan.png`, `u302.png` ở `C:/Users/AHy/the-novent-luu-tru/anh-unity/u301/`. Mục ánh sáng: đồng ý, theo web, người không tối theo phòng.

1. Cho bộ dựng nhận bốn người: Việt, Jonas, Mei, Niamh. GLB ở `C:/Users/AHy/the-novent-luu-tru/glb-<tên>-164/`, đọc file ghi chú trong đó. Một menu dựng đủ bốn, một công tắc về 2D cho cả bốn. Đổi tên menu và lớp cho hết chữ `Viet` ở phần dùng chung.
2. Dụng cụ dùng chung một bộ, không chép bốn lần, nếu GLB dụng cụ giống nhau.
3. Người nào thiếu clip mà người khác có thì báo, không tự chế.
4. Chưa làm phần hai (lò xo, ghim chân, ngạt, răng cưa viền). Hạn mức Claude đã qua 70%, làm gọn, xong thì dừng.

## Dev 3: U-105

Worktree `F:/wt/u105`, nhánh `feat/u105-map-ngay`, cắt từ `feat/web-164-port` ở `8aa1a10` (đã có U-104, U-109, U-114). Mục tiêu: một map dùng cả ngày, đồ đã lấy thì hết tới cuối ngày, vùng đã mở trên bản đồ giữ mãi trong ván.

1. Luật: `projects/game-moi/gdd/he-thong/map.md` từ dòng 297 (GD-176) và mục 6.1, `ky-thuat.md` mục 50 (GD-170), DECISIONS dòng 1139, 1158, 1162. Mẫu là web 164: commit `f7063a0f`, `3fe660b4`, `98564ac0`, code ở `C:/Users/AHy/the-novent-luu-tru/web-164-ma/projects/game-moi/greybox-web/src`. Lệch nhau thì web 164 thắng, ghi vào báo cáo.
2. Seed theo ngày: `SeedStrategy` trong `BeltAndCinder.json` đã là `WorldDay` mà Unity vẫn chọn theo số chuyến (`ExpeditionService`, `FirstTripSeed`). Sáng, chiều, đêm cùng một map. Đàn đêm bốc khác đàn ngày bằng luồng riêng, quặng và mốc giữ nguyên chỗ (`map/ghep-dang.mjs:358`).
3. Đồ đã lấy chỉ tính khi về được trạm. Thua hay bỏ chuyến thì đồ còn nguyên chỗ. Ngủ qua ngày thì làm mới. Danh sách này nằm trong bản lưu.
4. Bản lưu: U-104 vừa nâng `SaveService.CurrentVersion` lên 2. Trường mới mà thiếu thì coi như chưa lấy gì, bản cũ vẫn mở được. Chưa có bản nào phát hành ở số 2 nên không nâng thêm, trừ khi hình dạng cũ không đọc nổi.
5. Co-op: host giữ danh sách đã lấy và seed, khách nhận theo. Đừng thêm `NetworkBehaviour` mới nếu đường yêu cầu và dữ liệu sẵn có đủ dùng, cần thì ghi rõ phần tôi phải gắn trong Editor.
6. `BeltShape` còn lệch: chép bằng `node projects/game-moi/tools/xuat-unity.mjs`, đích là worktree của bạn, rồi ghi lại map mẫu bằng `projects/game-moi/tools/unity/ghi-map-mau.mjs`. Không sửa số bằng tay.
7. Test EditMode: ba buổi cùng map, ngủ thì đổi, lấy rồi về thì hết, lấy rồi thua thì còn, lưu và mở lại giữa ngày, bản lưu cũ, sương giữ qua ngày. Bot `Tests/Autoplay` đang dựa vào map mới mỗi chuyến: sửa cách chọn chỗ đào của bot nếu cần, không sửa số cân bằng.

Không đụng: di chuyển trong trạm và cửa (U-112, Codex đang làm), bốn chỗ giao diện của U-210. Không chạy Unity, không sửa `.meta`, `.prefab`, `.unity`, `.asset`. Tự kiểm bằng `projects/game-moi/tools/unity/bien-dich.py`. Commit vào nhánh của mình, không push, không gộp. Xong báo Tech Lead: luật đã làm, file chính, test cũ nào đã sửa và vì sao, phần cần làm trong Editor, phần chưa kiểm.

## Dev 4: U-112b

Worktree `F:/wt/u112b`, nhánh `feat/u112b-noc-tranh`, cắt từ `feat/web-164-port` ở `e5f7a46`. Mục tiêu: phòng có tranh cũng mở đóng nóc tại chỗ như web 164, không đổi cả màn khi qua cửa.

Đích là ảnh `C:/Users/AHy/the-novent-luu-tru/mau-web-164/man/14_Tram_BuongNguDong_Hong.png`: đứng ở buồng ngủ gần cửa vẫn thấy Trung tâm mở, không có đường nối giữa hai tranh.

1. Hiện trạng: U-112 đã có `StationDoors` (ngưỡng mở đóng, độ hiện từng phòng qua `ShareOf`, bảng tên). Phần tranh vẫn đổi cả tấm trong `Shared/Stage/Paintings/PaintedRoomStage.cs`, có ghi `shortcut:` ở `StationRoomViews.cs`. Bản đầu của U-112 tắt hết tranh khi bật `DoorInPlace`, cả trạm thành khối xám mà test vẫn đạt: đừng lặp lại.
2. Mẫu: `web-164-ma/projects/game-moi/greybox-web/src/tram/ve.mjs` dòng 57 tới 110 và 440 tới 545 (trong `C:/Users/AHy/the-novent-luu-tru/`), độ hiện `cap` tính ở `tram/index.mjs` quanh dòng 212 tới 300. Chỉ lấy phần PC, bỏ phần điện thoại.
3. Luật ghép của web, giữ đúng thứ tự: phòng sau vẽ trước, Trung tâm ở giữa, phòng trước vẽ đè. Phòng bên chỉ góp sàn, vật đứng, đèn, không góp lớp ngoài vách. Trung tâm đang đóng thì lớp ngoài của phòng đang đứng lót dưới cùng, đậm gấp đôi phần đã đóng. Vách nam mờ theo lập phương độ hiện. Phòng vừa sửa xong mờ từ tranh hỏng sang tranh lành.
4. Unity xếp trước sau bằng `sortingOrder` (`DrawOrder`, `PaintedView.SetRank`, `OrderOfStanding`) và độ sâu, không vẽ theo thứ tự như canvas. Nhiều `PaintedView` cùng hiện thì sàn, vật đứng, đèn của chúng không được tranh thứ tự nhau. `MostPieces` và khoảng của `DrawOrder` có đủ cho bốn phòng không thì phải tính, ghi vào báo cáo.
5. Đèn và bóng (`StationLight`, `StationRoomViews.AddCasters`, `Hides`) đang chỉ lấy phòng đang đứng: theo web, phòng đang mở cũng góp đèn và bóng theo độ hiện. Trạm bơm Oxy (`OxygenPumpView`) hiện theo độ hiện của KH02, không theo phòng đang đứng.
6. NPC ở phòng đang mở thì thấy, phòng đóng thì ẩn.
7. Test: phòng có tranh thì tranh phải còn bật khi `DoorInPlace` là 1. Đứng gần cửa thì hai tranh cùng bật. Quay lại giữa chừng thì độ hiện đảo chiều từ chỗ đang có. Test phải trượt trên mã cũ, ghi lại lần trượt đó.
8. Bộ nhớ: tranh nạp trước theo `DoorPreloadDistance`, phòng ở xa thì nhả nếu thư viện tranh cho phép. Viết sẵn một lệnh hay log để tôi đo bộ nhớ tranh khi hai phòng cùng mở.

Không đụng: `ExpeditionService`, map, bản lưu (Dev 3 làm U-105), `HudPanel` và các phần HUD (U-205), nút và màn của U-203, U-208 (Codex). Không chạy Unity, không sửa `.meta`, `.prefab`, `.unity`, `.asset`. Submodule tranh không có trong worktree, đọc dữ liệu ở `F:/The-Novent/Assets/NoventAssets/Paintings/` (chỉ đọc). Tự kiểm bằng `projects/game-moi/tools/unity/bien-dich.py`. Commit vào nhánh của mình, không push, không gộp.

Nghiệm thu do tôi chụp: cùng chỗ đứng với ảnh đích, một ảnh giữa cửa, một ảnh quay lại lúc nóc đang mờ. Báo cáo ghi tọa độ nên đứng cho ba ảnh này.

## Dev 3: U-110

Worktree `F:/wt/u110`, nhánh `feat/u110-gia`, cắt từ `feat/web-164-port` ở `2c1526a`. Mục tiêu: ngày 1 chơi như web 164. Một chuyến là đủ đồ sửa khoang hãm xoay, tối đó bán ngay cho Tikko, các tối sau cảng chạy tạm một dock cho tới khi đủ KH06 và KH07.

1. Luật: `projects/game-moi/gdd/he-thong/tram-va-cang.md` ý B12b, T9b, T40, G1, G49, G51, G51b, G75, mục từ dòng 696 (G80 tới G86), và `chuong-1.md` dòng 46, 145. DECISIONS tìm `GD-166`, `GD-186`. Mẫu là web 164: `web-164-ma/.../greybox-web/src/trade/index.mjs` (`st.hong`, `cangHong`), `game/index.mjs`, `trade/so-tam.mjs`. Lệch nhau thì web 164 thắng, ghi vào báo cáo.
2. Số: chép phần còn lại của `Ingredient` bằng `xuat-unity.mjs`, đích là worktree của bạn. Sau đó `--kiem` chỉ còn lệch `VfxProfile`. Bảng `FirstTripNode` đã có trong Unity, chưa mã nào đọc: gói này đọc nó. Số trong `so-tam.mjs` chưa có ở bảng nào thì báo tôi tên và giá trị để đưa vào bảng gốc, đừng tự sửa CSV.
3. Sửa xong KH04 thì chuyển thẳng sang buổi Tối, bất kể đang Sáng hay Chiều. Phiên hướng dẫn mở ngay tối đó, chưa cần Linh và chưa cần sửa cảng.
4. Phiên bán tạm: chỉ dock 3, chỉ giao hàng, chỉ Bộ vá vỏ, tối đa 3 suất, tàu nối nhau khi dock trống, bán hết thì đóng, trần 180 giây. Tàu đầu mỗi tối là TA01, sau là TA02. Không tính Uy tín, báo cáo bỏ hàng Dịch vụ và Uy tín. U-210 đã làm luật dock 3 cho phiên hướng dẫn (`SessionState`, `Dock.IsClosed`): dùng lại, không viết đường thứ hai. U-114 chọn tàu theo món chỉ áp cho phiên thường.
5. Đơn hướng dẫn hết giờ thì đặt lại đúng đơn đó, tàu không rời. Đi đêm mở theo T40.
6. Lời thoại và bong bóng hình của Tikko thuộc U-203 (Codex): chỉ phát sự kiện hoặc để sẵn chỗ gọi, không viết chữ.
7. Bot `Tests/Autoplay` đang bán theo lối cũ: sửa để tối ngày 1 bán và các tối sau bán tạm. Không sửa số cân bằng. Ghi số ngày xong chương của 6 seed trước và sau.
8. Test EditMode cho từng luật ở ý 3, 4, 5, và ca bản lưu đang ở giữa chương mà cảng chưa sửa.

Không đụng: vẽ trạm (Dev 4 làm U-112b), HUD và prefab UI (tôi đang sửa), lời thoại, thẻ giao diện của U-203 và U-208. Không chạy Unity, không sửa `.meta`, `.prefab`, `.unity`, `.asset`. Tự kiểm bằng `projects/game-moi/tools/unity/bien-dich.py`. Commit vào nhánh của mình, không push, không gộp. Màn nào cần thêm ô hay nút thì ghi vào báo cáo để tôi dựng.

## Dev 4: U-113

Worktree `F:/wt/u113`, nhánh `feat/u113-ban-luu`, cắt từ `feat/web-164-port` ở `109ada3`. Mục tiêu: bản lưu cũ mở được an toàn, hoặc báo rõ vì sao không mở, không mất dữ liệu.

1. Mẫu: `web-164-ma/.../greybox-web/src/game/index.mjs` dòng 12 (`BAN_GAME`), `doiHangCu` và chỗ nạp ván dòng 45 tới 95. Mã Unity: `Core/Save/SaveService.cs` (`CurrentVersion` là 2, `Migrate`), `Gameplay/Map/MapDaySaveData.cs`.
2. Hàng cũ trong kho đổi sang món mới như `doiHangCu` (GD-183, G14b). Đủ bảng đổi, có test cho từng mã, và cho mã lạ không có trong bảng.
3. Bản lưu map trong ngày kèm phiên bản bộ sinh map. Khác phiên bản thì bỏ phần map của ngày đó, giữ mọi thứ khác.
4. File lưu của phiên bản mới hơn game: không ghi đè, không xóa, báo rõ ở danh sách thế giới. File hỏng thì đường `.bak` đang có phải còn chạy. Chữ mới ghi vào `ui.csv`, ngắn, tiếng Việt.
5. Bản lưu số 1 và số 2 đều phải mở được. Lấy một bản lưu số 1 thật làm mẫu test: `F:/The-Novent` không giữ bản nào, dựng từ mã ở commit `35bb025`.

Dev 3 vừa xong U-110 (chưa gộp) có chạm `ExpeditionService` và phiên bán: đừng sửa hai chỗ đó. Không chạy Unity, không sửa `.meta`, `.prefab`, `.unity`, `.asset`. Tự kiểm bằng `projects/game-moi/tools/unity/bien-dich.py`. Commit vào nhánh của mình, không push, không gộp. Xong thì gửi báo cáo bằng tin nhắn sang Tech Lead.

## Dev 3: U-115

Worktree `F:/wt/u115`, nhánh `feat/u115-suong-ban-do`, cắt từ `feat/web-164-port` ở `7b3a8cb`. Mục tiêu: bản đồ chỉ mở chỗ đội đã bay tới, và có dấu quặng, hộp như web.

1. Mẫu: `web-164-ma/.../greybox-web/src/tools/index.mjs` dòng 51 tới 210 (`suongMoi`, `moSuong`, `moO`) và `src/tools/ve.mjs`. Luật: GD-158, GD-170 trong `DECISIONS.md`. Mã Unity: `UI/Map` (`MapMemory`, `MapView`, `MapSigns`, `MinimapPart`), `Gameplay/Map/TripMap.cs`.
2. Ô mở theo `NavigationProfile.RevealRadius` quanh từng người trong đội. Đã mở thì mở mãi trong ván, qua chuyến, qua ngày, qua thua chuyến và mở lại game, sáng như nhau. Thế giới mới bắt đầu phủ kín.
3. Địa hình hiện ở ô đã mở. Container, quặng, Beacon, Driftlife phải tới gần mới có dấu. Dấu mất khi đồ đã lấy, làm đúng cách của web.
4. Vành đai và Cinder có sương riêng, như `suongCanh` của web. Kiểm web có che trong Cinder không, đừng đoán.
5. Co-op dùng chung một lớp sương, host giữ. Khách vào muộn nhận đủ phần đã mở. Gói tin chỉ gửi ô mới, không gửi cả lưới mỗi nhịp.
6. Lưu cùng thế giới, dạng gọn (bit). Phần sương **không** nằm trong `MapDaySaveData`, vì phần đó bỏ theo ngày. Không đổi `SaveService.CurrentVersion`: U-208 và U-206 đang nâng. Bản lưu thiếu phần sương thì mở như chưa khám phá.
7. Vẽ sương không cấp phát mỗi khung, chỉ sửa texture khi có ô mới.
8. Test: mở ô, giữ qua ngày, lưu rồi đọc lại, bản lưu thiếu phần sương, dấu quặng và hộp trước và sau khi tới gần.

U-206 đang chờ gộp cũng sửa `MapView`, `MapMarker`, `WorldMapPanel`: sửa ba file đó ít nhất có thể. Tech Lead báo khi U-206 vào nhánh chung, lúc đó kéo về rồi mới giao. Theo Luật chung ở đầu file.

## Dev 4: U-202

Worktree `F:/wt/u202`, nhánh `feat/u202-chuyen-canh`, cắt từ `feat/web-164-port` ở `7b3a8cb`. Mục tiêu: màn tải tranh C, chuyển cảnh ra vào trạm và cửa tròn ở bến, như web 164. Ba commit riêng.

1. Mẫu: `greybox-web/src/splash.mjs`, `src/player/cua-tron.mjs`, `src/render/cua-tron.mjs`, `src/render/chuyen-canh.mjs`. Thiết kế: `projects/game-moi/ban-giao/art/cong-va-chuyen-canh.md`. Quyết định: GD-208, GD-216, GD-221.
2. Màn tải: tranh phủ kín mọi tỉ lệ từ 4:3 tới 3:1, không viền đen. Ba hình ở `bang-dich.csv` dòng 138 tới 140. Dùng `UI/Menu/LoadingPanel.cs` đang có, không dựng màn thứ hai. Lỗi kết nối vẫn phải hiện và bấm về được.
3. Chuyển cảnh: đi ra và về trạm, đúng nhịp giây của web. Không giữ người chơi lâu hơn lúc nạp cảnh xong cộng phần hoạt cảnh. Tùy chọn giảm chuyển động thì dùng bản ngắn như web. Co-op: mỗi máy tự diễn, không chặn host.
4. Cửa tròn: nằm dưới sàn bến, mở khi người chơi tới gần, chui xuống để về trạm. Điểm tương tác về trạm giữ luật đang có, chỉ đổi chỗ và hình theo web. Đèn dẫn chìm dưới sàn thay phao ENV-16.
5. Hình vẽ bằng mã ở web thì vẽ bằng mã ở Unity, theo cách `Gameplay/TripViews` đang làm. Cần gắn vào prefab hay scene thì ghi trong báo cáo.
6. Test EditMode cho luật (tầm mở cửa, mốc giây, bản giảm chuyển động).

Không sửa `UI/Menu` ngoài `LoadingPanel.cs`, không sửa `UI/Map`: U-206 và U-115 đang giữ. Không sửa `Gameplay/TradeViews`: U-207 đang giữ. Theo Luật chung ở đầu file.

## Dev 3: U-115b

Worktree `F:/wt/u115b`, nhánh `feat/u115b-suong-hinh`, cắt từ `feat/web-164-port` ở `6eb1ab0` (đã có U-115, U-206). Luật sương đạt. Còn phần nhìn của bản đồ lớn và minimap chưa giống web.

Ảnh: Unity `anh-unity/u115/ban-do-lon.png`, web `mau-web-164/man/64_WorldMap_DangBay.png`, `80_WorldMap_TrongCinder.png`, `noi/noi_BenEmber.png` (minimap).

1. Sương phủ kín cả khung bản đồ, không chỉ trong đường bao vành đai: giờ nhìn là thấy hết hình dáng bãi. Ngoài vùng đã mở, web chỉ để nét đứt mờ quanh các vùng.
2. Tên vùng chỉ hiện khi đã tới vùng đó (`tenVung` trong `src/tools/index.mjs`). Lưu cùng phần sương, co-op dùng chung.
3. Mép sương bồng như mây và có lớp mây nhạt như web nếu làm được bằng mã, không thêm hình mới.
4. Chú thích có dòng cho dấu quặng và hộp khi trên bản đồ đang có dấu đó, chữ theo web. Dòng Recovery Corridor đang mất dấu màu.
5. Minimap theo cùng cách che.

Theo Luật chung ở đầu file.

## Dev 4: U-202b

Worktree `F:/wt/u202b`, nhánh `feat/u202b-hinh-cua`, cắt từ `feat/web-164-port` ở `6eb1ab0` (đã có U-202). Luật cửa, chuyển cảnh và màn tải đạt. Đề trước ghi "vẽ bằng mã" là chưa đủ: web dùng hình cho cửa tròn, đèn dẫn và nắp trong trạm.

Ảnh: Unity `anh-unity/u202/cua-mo.png`, `cua-dong.png`, web `mau-web-164/noi/noi_BenEmber.png`, `chuyen_Ra_*.png`, `chuyen_Ve_*.png`.

1. Cửa tròn: thay phần vẽ bằng mã bằng hình `GATE_*`, đúng thứ tự lớp trong `render/cua-tron.mjs` (`veCua`): vá sàn, giếng, cánh (dải khung theo độ mở), vành, bảy đèn chạy vòng, quầng, cột sáng, người chìm.
2. Đèn dẫn: hình `GUIDE_*`, cáp nối, sóng sáng chạy về cửa (`veDenDan`).
3. Chuyển cảnh trong trạm: nắp `HATCH_*`, hơi xì, người chui xuống và trèo lên theo `render/chuyen-canh.mjs`. Giờ mới có màn sáng vàng.
4. Cái đèn nhỏ cũ đang đứng giữa cửa (xem ảnh): web dời nó sang bên trái cửa. Tìm nguồn và đặt theo web.
5. Hình nằm ở `hinh-unity-164/Assets/...`, dòng bảng kê ở `them-vao-AssetManifest.csv`: chép hình và thêm dòng vào `AssetManifest.csv` trong worktree. `.meta` và Visual Catalog do Tech Lead làm. Id hình theo `Gameplay/Visuals/Art/ArtNaming.cs`, khung dải và điểm neo xem `hinh-unity-164/so-lieu`.
6. Bộ đếm rút ngắn chuyển cảnh tính theo thế giới như web, không theo lần chạy game.
7. Oxy không được trôi trong lúc chuyển cảnh nếu web không trôi: giờ mất 1,25 giây trước khi đổi cảnh. Xem web dừng gì lúc đó rồi làm đúng, có test. Co-op: không dừng mô phỏng của host vì một người đang chuyển cảnh.
8. Về bằng Beacon: làm đúng như web, có cảnh hay không thì theo mã web.
9. Tắt vòng đáp cũ vẽ trong tranh BEN-EMBER ở chỗ cửa tròn, nếu miếng vá sàn chưa che hết.

Theo Luật chung ở đầu file.

## Dev 4: U-202c, rồi U-204

Worktree `F:/wt/u202c`, nhánh `feat/u202c-ve-tram`, cắt từ `thu/hinh` ở `9c956c8` (đã có U-202b, U-115b). Hai việc, commit riêng. Xong U-202c thì báo ngay, rồi làm tiếp U-204 trên cùng worktree.

**U-202c, lỗi nhìn thấy trong game khi về trạm** (ảnh `anh-unity/u202/ve-tram-trong.png`, web `mau-web-164/noi/chuyen_Ve_*.png`):

1. Khoảng một giây đầu màn hình trống trơn: `TripStage` dọn cảnh bay ngay khi có `TripEndedEvent`, nên không thấy người chui xuống cửa. Cảnh bay phải còn nguyên tới lúc `Swap`. Hướng gợi ý: diễn phần chìm trước, tới `Swap` mới gửi `EndTripRequest`. Chọn cách ít sửa nhất mà co-op vẫn đúng: host không bị chặn, người khác vẫn bay bình thường.
2. Màn báo cáo mở trước khi người leo ra khỏi nắp, nên che mất phần sau. Mở báo cáo khi chuyển cảnh xong, như web.
3. Kiểm luôn chiều ra: người leo lên từ cửa tròn, không có khung trống.
4. Thua chuyến, bỏ cuộc và về bằng Beacon giữ như đang có. Có test cho thứ tự: chìm, đổi cảnh, báo cáo.

**U-204, ô nhiệm vụ và chỉ đường.** Mẫu web: `src/tram/hud.mjs`, `src/tram/index.mjs` dòng 322 và 418, `src/tram/ve.mjs` dòng 291 và 678, `src/game/muc-tieu.mjs`, `src/tools/chi-dan.mjs`, `src/gear/phao.mjs`, `src/render/ngam.mjs`, `art/C/43-chi-duong/README.md`. Lý do từng việc: `projects/game-moi/qa/playtest/2026-12-30/ket-qua.md` điểm 3, 4, 5, 9.

1. Ô nhiệm vụ: hình việc cần làm, danh sách vật liệu còn thiếu, việc mới thì nảy một lần và kêu, mở ra có cách làm.
2. Vệt sáng trên sàn từ chân người tới đúng đích, vòng qua cửa. Một lúc một đích, chỉ đổi khi xong việc. Thay mũi tên hiện tại.
3. Người trượt dọc mép đồ trong trạm, không đứng khựng.
4. Dạy bắn: phao tập khi cầm súng lần đầu, đường ngắm, dấu đích. Tay cầm có đường ngắm.
5. Nút Bản đồ, và các nút đầu màn nền kem như web. Nút X ở góc phải trên của mọi bảng.
6. Tờ hình của Tikko chỉ bay một lần (GD-189). Bớt câu hướng dẫn theo `chi-dan.mjs` (GD-181).
7. Bỏ phần chỉ dành cho màn chạm. Prefab giao diện sửa qua `Scripts/Editor/UI`, không sửa tay.

Theo Luật chung ở đầu file.

## Dev 3: U-403, rồi U-402

Worktree `F:/wt/u402`, nhánh `feat/u402-cho-ngoi`, cắt từ `thu/hinh` ở `9c956c8`. Hai việc, commit riêng. Đọc trước: `projects/game-moi/unity-co-op.md`, `.claude/rules/coop.md`, `Scripts/Net`, `Gameplay/Player/FlyerRoster.cs`. Xong U-403 thì báo ngay, rồi làm U-402.

**U-403, hai người thấy nhau:**

1. Lúc bay: vị trí, vận tốc, hướng, dụng cụ đang cầm của mỗi người tới mọi máy. Host gọi `AddRemote` để biết vị trí khách: chưa có thì nhặt đồ, cửa, pod, bắt Driftlife, về trạm của khách đều bị bỏ.
2. Trong trạm và ở Cảng: người kia đi, chạy, đứng đúng chỗ, đúng nhân vật đã chọn.
3. Chuyển động của người ở máy khác nội suy, không giật. Chủ nhân vật giữ vị trí của mình, host kiểm tầm khi có yêu cầu.
4. Khác cảnh thì không vẽ nhau. Người rời hay rớt thì bỏ khỏi `FlyerRoster` ở mọi máy.
5. Người vào muộn thấy ngay người đang có.

**U-402, chỗ người chơi:**

1. Mỗi người có chỗ 1 tới 4, gắn theo hồ sơ máy (`IPlayerProfiles`), không theo mã NGO. Màu theo nhân vật, chỗ chỉ để phân biệt.
2. Rớt mạng thì giữ chỗ 15 giây. Vào lại trong 15 giây thì nhận đúng chỗ, đúng đồ theo người. Quá giờ thì trả chỗ.
3. Số thứ tự yêu cầu trong `RequestRelay` chuyển theo chỗ ngồi. Khóa gửi yêu cầu trong lúc nối và lúc rời, để không chạy nhầm dưới danh tính chơi một mình.
4. Phòng đầy, khác phiên bản: giữ câu báo đang có.

Test: PlayMode như `RequestRelayTests` (host và khách trong một tiến trình), cộng EditMode cho luật chỗ ngồi và nội suy. Chơi một mình không được đổi gì, không cấp phát mỗi khung. Việc cần gắn vào prefab thì ghi trong báo cáo. Ghi rõ các bước thử hai máy vào báo cáo.

Theo Luật chung ở đầu file.

## Dev 3: U-403b, rồi U-404

Worktree `F:/wt/u404`, nhánh `feat/u404-cung-chuyen`, cắt từ `4854f0d` (đã có U-403, U-402, U-204). Hai việc, commit riêng, xong U-403b thì báo ngay.

**U-403b, đường để Tech Lead thử hai bản game trên một máy** (GDM yêu cầu). Chỉ có trong Editor và bản dev:

1. Đối số dòng lệnh chạy từ màn mở đầu thật, không chỉ cảnh `Net_Test`: `-novent-join <địa chỉ> [cổng]` vào phòng LAN, `-novent-profile <tên>` dùng hồ sơ riêng để hai bản trên một máy không trùng người, `-novent-saves <thư mục>` để bản lưu không đè nhau.
2. Ghi log mỗi 2 giây: mình là ai, chỗ ngồi, cảnh, vị trí mình và vị trí từng người đang thấy. Đủ để đọc hai file log mà biết hai bên khớp.
3. Một lệnh dựng bản dev Windows (`BuildPipeline`, menu Novent, gọi được bằng mã) ra `F:/novent-build/dev`, không ghi vào repo.

**U-404, cùng một chuyến.** Đọc trước: `unity-co-op.md`, `.claude/rules/coop.md`, `Gameplay/Map`, `Gameplay/Creatures`, `Gameplay/Gear`, `Gameplay/Expedition`.

1. Cùng map: khách dựng map theo seed ngày của host, nhận danh sách đồ đã lấy trong ngày, các chỗ đã thấy, cửa đã mở. Vào muộn nhận đủ.
2. Node: host quyết ai đào, đào tới đâu, vỡ lúc nào. Đồ rơi ra một người nhặt, người kia thấy mất.
3. Driftlife: host chạy hành vi, mọi máy thấy cùng vị trí, trạng thái, máu. Bắt và bắn từ khách đi qua yêu cầu, host kiểm tầm và tra số.
4. Hiểm họa theo giờ của chuyến, khớp giữa hai máy.
5. Kết chuyến: host nhận Oxy còn lại của khách. Hàng mang về vào kho chung một lần. Một người về trước, người kia vẫn bay.
   Rớt rồi vào lại giữa chuyến thì nhận lại Oxy lúc rớt, không được bình đầy. Cùng hồ sơ máy vào lại khi host chưa biết đã rớt thì thay kết nối cũ, không báo phòng đầy.
6. Chơi một mình không đổi gì: bot 6 seed phải ra cùng ngày như trước (7, 8, 7, 7, 8, 7).

Không sửa `CreatureView.cs`: Codex làm U-305 ở đó. Gói lớn thì chia commit theo từng mục. Test PlayMode host và khách trong một tiến trình cho mục 1, 2, 3, 5.

Theo Luật chung ở đầu file.

## Dev 4: U-208b và phần lẻ

Worktree `F:/wt/u208b`, nhánh `feat/u208b-canh-khach`, cắt từ `4854f0d`. Commit riêng từng mục.

1. U-208b: cảnh tàu Elonko, Trumbo lúc nói chuyện ở trạm và cảnh Elonko bay thử 1 hoặc 2 vòng. Mẫu: `src/render/canh-vip.mjs`, `src/tools/tram.mjs` dòng 55 tới 65 và 441, `src/render/cang.mjs` dòng 277. Ảnh `mau-web-164/noi/vip_Gap_*.png`. Đang có: `TradeViews/Views/VipShipView.cs`, `IVipTrade.ElonkoFlightLaps`, đủ hình dọc, ngang, mặt sau trong Visual Catalog. Giảm chuyển động thì theo web.
2. Phần còn của U-204: đường ngắm khi dùng tay cầm, dấu đích (`render/ngam.mjs`), nút X ở bảng không có thanh đầu. Tờ hình của Tikko: web cho bay một lần (GD-189), Unity chưa có, làm như web.
3. Bản đồ: mây đang lặp đều thành hàng như vảy cá, web rải lệch và to nhỏ khác nhau (`UI/Map/MapFogGraphic.cs`). Vùng đã tới có câu tả dưới tên như web ("Home Basin", ảnh 64).
4. Bong bóng hình ở nút mua bình Oxy trong báo cáo khi chưa có Linh (`ui/man/bao-cao.mjs` dòng 40, 58, ô `oxy` của `NPC_Tikko_Bubbles_Sheet`).

Không sửa `CreatureView.cs` (Codex), không sửa `Scripts/Net`, `Gameplay/Map`, `Gameplay/Expedition` (Dev 3).

Lưu ý từ lượt soát trước: tìm đường mỗi lần đẩy vào tường từng quét cả phòng, test lên 170 giây. Việc chạy nhiều lần thì giới hạn vùng tìm. Hình giao diện mới phải có dòng trong `AssetManifest.csv` và hình chép theo.

Theo Luật chung ở đầu file.

## Dev 4: lượt lẻ sau U-208b (chờ Claude dưới 70%)

Worktree và commit gốc Tech Lead báo lúc giao. Commit riêng từng mục.

1. Ô nhiệm vụ: mỗi vật liệu một dòng có hình nhỏ, dấu đủ hay thiếu, số canh phải, như web (ảnh 14 và `noi/vip_Gap_elonko.png`). Giờ là chữ liền một dòng.
2. Nút X ở Thế giới mới dùng chung cỡ và hình với nút X của Sổ tay.
3. Trạm: nút Bản đồ (M) cạnh Kho như web. Ở trạm mở bản đồ vành đai.
4. Màn rộng hơn 16:9: tranh Cảng sau hộp thoại khách đặc biệt bị cắt cụt hai bên, cho mờ dần hoặc phủ kín.
5. Dòng gỡ lỗi "Host Offline, Players, Ping" chỉ hiện trong Editor và bản dev.

Không đụng `UI/Menu/WorldStarter.cs` và cảnh tỉnh dậy: Codex làm U-201 ở đó. Theo Luật chung ở đầu file.

## Dev 3: U-404b (sau 10:50)

Worktree và commit gốc Tech Lead báo lúc giao. Đọc bảng "Thử hai bản game" trong `unity-co-op.md`.

1. Khách về tới hành lang khi chủ phòng còn ở ngoài: không có nút Về trạm, chuyến vẫn chạy. Tìm gốc: nút bị mất, hay cửa tròn đã tính là về mà không báo. Người về trước phải thấy mình đã về: đứng yên, màn báo "Đã về, chờ đồng đội", xem được đồng đội.
2. "Receive queue is full, 128" ở máy khách: đo cỡ và số gói mỗi giây lúc có 525 con vật, chỉ gửi con ở gần người chơi hoặc con có thay đổi, rồi mới tăng hàng đợi nếu còn cần.
3. Test một tiến trình cho mục 1. Kiểm node khách đào xong thì chủ phòng thấy mất.
4. Log `[Pos]` thêm: số node đã lấy, số con đang thấy, ai đã về. Để đọc hai log mà so.

Theo Luật chung ở đầu file.

## Dev 3: U-303 Ingrid và Linh 3D (2027-01-01, 11:30)

- **Worktree**: `F:/wt/u303`, nhánh `feat/u303-ingrid-linh`.
- **Đọc trước**: mục U-301, U-302 ở trên, `tools/nhan-vat-3d/xuat-glb/doc-truoc.md`. Web: `NPC_3D` trong `nhan-vat/dung.mjs`, clip `lamNPC`, `nghiNPC`, `ngoiNPC` trong `khung-chinh.mjs`, lối đi `src/tram/npc.mjs`.
- **Làm**: mở rộng `xuat-glb/lay.mjs` để xuất Ingrid và Linh từ tag `web-164`, để ở `C:/Users/AHy/the-novent-luu-tru/glb-ingrid-164` và `glb-linh-164`. Trong Unity hai người dùng lại đường nhân vật 3D của U-302 thay tấm 2D, đi lại, làm việc, ngồi nghỉ như web.
- **Xong khi**: `kiem.py` đạt cho hai GLB, `bien-dich.py` sạch, có test chọn clip theo việc đang làm. Ghi rõ các bước tôi phải làm trong Editor (nhập GLB, dựng prefab).
- **Giới hạn**: không sửa lối đi, lời thoại, giờ giấc. Không tự mở Unity, không nhập vào `F:/The-Novent`.

## Dev 4: U-304 Scrapmaw 3D (2027-01-01, 11:30)

- **Worktree**: `F:/wt/u304`, nhánh `feat/u304-scrapmaw`, cắt từ U-306 vì gói đó sửa chớp trúng đòn (`BossHitFlash.cs` dùng lại được).
- **Nguồn**: `greybox-web/src/trum-3d` ở tag `web-164`. Xuất GLB theo đường của `tools/nhan-vat-3d/xuat-glb` nếu được, chỉ viết C# cho phần chuyển động tính liên tục.
- **Làm**: hai phase, rời tổ, chết, xác, khớp các trạng thái luật đang có.
- **Xong khi**: `bien-dich.py` sạch, có test khớp trạng thái luật sang động tác. Ghi rõ các bước trong Editor.
- **Giới hạn**: chỉ đổi hình. Luật, vùng trúng đòn, HP, nhịp đòn giữ nguyên từng số. Không tự mở Unity.

## Dev 3: U-405b Truyện và mốc cho khách (2027-01-01, 13:00)

- **Lỗi thấy khi thử hai bản game**: trạng thái truyện của host chưa hề gửi sang khách. Khách bỏ qua cảnh tỉnh dậy, đi một chuyến, về trạm thì cảnh đó phát lại. `PendingSceneId` bên khách kẹt ở `UI-05`.
- **Worktree**: `F:/wt/u405b`, nhánh `feat/u405b-truyen-khach`, đã gồm U-404b, U-402b.
- **Đọc trước**: `StoryService.cs`, `StoryTriggers.cs`, `ISyncedDayCycle`, `ISyncedVipTrade` và chỗ `CrewRelay`, `Net` ghi chúng. `UI/Flow/UiFlow.cs`, `StationQueue.cs`.
- **Làm**: host gửi cho khách các cảnh đang chờ, các mốc đã đạt, trạng thái hết chương. Khách vào giữa chừng nhận đủ. Mốc đổi thì khách thấy thông báo một lần, người vừa vào không bị dồn thông báo cũ. Một người bỏ qua cảnh thì cảnh không mở lại cho chính người đó, người kia đang xem dở vẫn xem hết.
- **Xong khi**: `bien-dich.py` sạch, test hai dịch vụ nói chuyện qua cùng một luồng byte như `CreatureSyncTests`. Test khách bỏ cảnh, nạp lại cảnh trạm, cảnh không phát lại.
- **Giới hạn**: kho, chế, nâng cấp, sửa khoang là U-405 của Codex, không đụng. Không đổi luật truyện, lời thoại. Không tự mở Unity.
