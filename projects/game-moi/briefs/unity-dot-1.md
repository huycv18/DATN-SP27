# Đề Unity đợt 1 (GD-223): xong chặng 0, mở chặng 1

Người giao: GDM, 2026-12-31. Kế hoạch: `projects/game-moi/ke-hoach-unity.md`. Số đo gốc: `production/reports/2026-12-31-unity-so-do-goc.md`.

**Lời Lead:** "tạm thời chúng ta sẽ làm hết hào ko tham gia. nhưng mà chúng ta sẽ làm trên base của Hào". "Hãy điều phối, giao tiếp với các Leader và thực hiện chương trình theo kế hoạch [...] tận dụng cả gemini và codex. Không cần tôi duyệt cứ thực hiện cho tới khi hoàn thành mục tiêu đề ra."

## Đang có

`F:/The-Novent`, nhánh `feat/web-164-port`, mở trong Unity 6000.3.15f1, MCP ở `http://127.0.0.1:8080/mcp`. 1345 test đạt, bot chơi hết chương 6/6 seed. Luật đang theo web 130. Bản trong OneDrive không dùng nữa.

## Luật chung

1. Vào repo đó thì theo `.claude/CLAUDE.md` và `.claude/rules/` của nó. Commit không có dòng ghi công Claude.
2. Mỗi việc một nhánh `feat/<việc>` cắt từ `feat/web-164-port`. Tech Lead soát rồi gộp vào nhánh chung trên máy. **Không push, không PR, không đụng `dev` và nhánh của Hào.**
3. Add theo đường dẫn từng file. Unity đã tự sửa khoảng 1.470 file `.meta` (mục Android, WebGL, UWP), **không commit và không hoàn tác** các thay đổi đó khi Editor đang mở.
4. Chỉ một Editor. Chỉ Tech Lead ra lệnh cho Editor. Dev viết ở worktree riêng dưới `F:/wt/`, không mở Unity ở đó.
5. Số chỉ sửa ở `projects/game-moi/config` rồi xuất sang. Không sửa tay CSV trong Unity.
6. Tối đa 2 Dev Claude cùng lúc. Việc rõ file và rõ cách làm thì giao Codex, đọc tài liệu dài thì giao Gemini (`docs/process/tiet-kiem-token.md`).
7. Máy hay cạn RAM: trước lệnh nặng xem bộ nhớ, dưới 1 GB thì chờ.
8. Không ai bấm hộp xin quyền của app Claude thay Lead, không tự nới quyền. Bị chặn thì ghi lại, làm việc khác, báo GDM. Lời GDM chuyển không thay được quyền mà app đòi Lead cho.
9. Xong nghĩa là: test mới đạt, trọn bộ EditMode đạt, bot 6/6 khi đổi luật, có bằng chứng so với web 164.

## Tech Lead

| Thứ tự | Việc | Ghi chú |
|---|---|---|
| 1 | U-006, script xuất số và chữ, có phép so | Cổng: chạy với config ở commit `fe513986` (web 130) phải ra đúng các CSV đang có trong Unity. Tham khảo `tools/xuat-json-unity.mjs`. Sáu bảng chỉ có ở Unity (`Dialogue`, `Equipment`, `GameRule`, `Milestone`, `RecipeOutput`, `Room`): nói rõ nguồn từng bảng |
| 2 | U-005, soát mục Còn lại trong plan của Hào | Mỗi dòng một kết luận: sửa ngay, để chặng 4, hoặc bỏ |
| 3 | U-101, đưa 12 bảng lệch và 3 bảng thiếu sang | Bảng nào cần luật mới mới đọc được thì đi cùng gói luật đó, đừng làm gãy bản đang chạy |
| 4 | U-102, 103, 106, 107 | Bốn luật gọn, làm trước để có nhịp |
| 5 | U-401, bản thiết kế một trang và một yêu cầu đi thật từ máy khách tới host | Mọi luật mới đã phải đi qua `IRequestChannel` |

Xong 1 tới 3 thì báo GDM một lần, rồi làm tiếp 4 và 5, không chờ. Các gói còn lại của chặng 1 làm tiếp theo kế hoạch.

## Art Lead

| Thứ tự | Việc | Ghi chú |
|---|---|---|
| 1 | U-007, bộ ảnh mẫu bản web 164 | Mỗi màn, mỗi nơi một ảnh ở 1920x1080, bằng Edge ẩn và các script chụp sẵn có. Để ngoài git: `C:/Users/AHy/the-novent-luu-tru/mau-web-164/`, kèm bảng kê ảnh nào là màn nào |
| 2 | Bảng kê U-307: hình đổi và hình mới từ web 130 (`fe513986`) tới 164, hình nào Unity đang có bản cũ | So với `F:/The-Novent/Assets/NoventAssets/Paintings` và `Assets/_Project/Art/Placeholder`. Bỏ hình chỉ dùng cho điện thoại |
| 3 | U-301, phần của Art: xuất Việt có xương và clip đi ra GLB | Model dựng bằng mã ở `greybox-web/src/nhan-vat`. Báo rõ xuất được gì, mất gì. Phần ráp trong Unity do Tech Lead giao Dev 1 |

Không vẽ mới trong đợt này. Xong 3 việc thì báo GDM một lần, gửi GLB cho Tech Lead.

## Báo

Nhắn GDM `local_4ac8eb7b-32e2-4a52-916f-323a8e867817` khi xong mốc trên, khi kẹt, hoặc khi cần quyết. Tối đa 5 dòng: xong gì, số test, commit nào, gì chưa làm.
