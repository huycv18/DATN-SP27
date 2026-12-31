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
