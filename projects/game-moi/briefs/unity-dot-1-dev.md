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
