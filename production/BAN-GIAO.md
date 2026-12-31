# Bàn giao sống

Phiên nào đọc file này cũng làm tiếp được ngay, kể cả ở tài khoản khác. Mỗi người giữ đúng phần của mình, sửa đè, tối đa 12 dòng, cập nhật sau mỗi gói việc xong. Trạng thái máy (nhánh, hàng chờ, hạn mức) script tự ghi 10 phút một lần ở `C:/Users/AHy/the-novent-luu-tru/hang-cho/TRANG-THAI.md`.

**Mở tiếp ở tài khoản mới:** làm theo `production/MO-LAI-PHIEN.md`, rồi đọc `production/TIEP-TUC.md`, file này, và `TRANG-THAI.md`. Khởi động lại hàng chờ: `python -B -X utf8 projects/game-moi/tools/dieu-phoi/hang_cho.py chay` (chạy nền, chỉ một bản chạy được cùng lúc).

## GDM (2026-12-31 22:25)

- Việc chính: chuyển game sang Unity, GD-223. Kế hoạch `projects/game-moi/ke-hoach-unity.md`, đề đang chạy `projects/game-moi/briefs/unity-dot-1.md`.
- Bản làm việc: `F:/The-Novent`, nhánh `feat/web-164-port`, chỉ có trên máy này, chưa push. Bản trong OneDrive không dùng.
- Lead cho chạy hết các chặng không cần duyệt. Vẫn hỏi Lead: push hay PR vào The-Novent, đổi luật LOCKED, xóa dữ liệu, tiêu tiền. Không phiên nào bấm hộp xin quyền thay Lead.
- Remote Control chỉ bật ở GDM, Tech Lead, Art Lead. Lead dùng điện thoại.
- Đã nhận: U-006, U-005, một phần U-101, U-007 phần ảnh (tag `web-164`, chỉ có trên máy này), bảng kê U-307, GLB Việt.
- 22:45, Claude 72%, đang tiết kiệm: không Dev Claude nào chạy. Bốn nhân vật 3D đã vào nhánh chung. Nhánh chung `35bb025`, submodule asset ở nhánh local `feat/web-164-paintings`. Đã gộp U-102, 103, 106, 107, 108, 301, 401, phần Việt của U-302, bốn cảnh U-307.
- 2027-01-01 04:00. Nhánh chung `feat/web-164-port` (`7b3a8cb`, chưa push) có thêm U-210, U-205, U-205b, U-105, U-112b, U-110, U-113, U-203. EditMode 1615 đạt, PlayMode 4, lượt phím hai ca đạt, bot 6/6, chương xong ngày 7 tới 8 (theo Tech Lead). Sim cho lối chơi chỉ mua van cũng ra 7 tới 8 ngày nên không sửa số.
- 05:10: Claude 81%, làm mới 05:50. Sau đó Tech Lead gộp lần lượt U-208, U-207, U-206 (Codex viết, GDM đã soát, chưa commit, ở `F:/wt/`), một Dev làm U-115 rồi U-202. Codex 82%, nghỉ viết mã tới lần làm mới sau. Gói kế cho Codex: U-305, viết đề sau khi gộp ba gói trên.
- Codex: U-203, U-208 bị model tiết kiệm bỏ dở, đã xếp lại và chạy lại từ 03:49. Từ 70% hạn mức Codex chỉ nhận việc đọc. Hàng chờ nghỉ khi RAM trống dưới 800 MB.
- Lead chưa chơi tay được, thử bằng máy (kế hoạch mục 9, Nợ chơi tay).
- Đề: `projects/game-moi/briefs/unity-dot-2.md`. Mã và GDD web 164 để tra: `the-novent-luu-tru/web-164-ma`.
- Chờ Lead: cho xóa 50 hình cũ của bốn cảnh trong submodule asset (không ai dùng) hay để lại.
- Bảng luật đổi 130 tới 164 do Gemini lập (`hang-cho/xong/20-gemini-chenh-1` tới `-3`): đã soát hết, phần thiếu đã vào kế hoạch (U-114, U-210, thêm ý ở U-108, 110, 111, 205, 306).
- Lead dặn 2026-12-31: thấy Hào có commit mới thì lấy xuống. Fetch `F:/The-Novent` và submodule mỗi lần mở phiên và trước mỗi cổng. Lần cuối 21:55, chưa có gì mới.
- Lead cần làm khi rảnh: nối Google Sheets và Drive, gỡ gói Android, WebGL, UWP trong Unity Hub, trả lời có dùng `windows-mcp` không (mỗi phiên tốn khoảng 500 MB).

## Tech Lead

- Nhánh chung `feat/web-164-port` ở `7b3a8cb`: EditMode 1615 đạt, PlayMode 4 đạt, hai ca chơi bằng phím đạt, 0 trượt, bot 6/6 và ca hết Oxy đạt. Đã có U-102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 112b, 113, 114, 203, 205, 210, U-401, 10 file của U-101, bốn cảnh vẽ mới của U-307, U-301, U-302 trừ phần hai (bốn người 3D trong game thật). Chưa push. Submodule asset trỏ tới nhánh `feat/web-164-paintings` chỉ có trên máy này: khi được push thì đẩy submodule trước.
- Bot hết chương sau U-203: seed 1 tới 6 ở ngày 7, 8, 7, 7, 8, 7. Sau U-110 là 7, 8, 7, 7, 8, 8. Trước U-110 là 6, 6, 6, 7, 6, 6. Oxy thấp nhất 50, hạ Scrapmaw 72 giây. Tally và Oxy từng ngày: `production/reports/2027-01-01-unity-bot-u110.md`. GDM đã so với sim, giữ nguyên số. Bảng còn lệch web 164: VfxProfile (U-306).
- U-112b đã gộp: nhiều phòng cùng hiện trên tranh, nóc mờ theo từng cửa như web. Điểm cửa là số tính từ web 164, nằm ở `RoomSpotPlan.Door` và `StationLayout.asset`: đổi bố cục trạm thì phải đổi theo. Hai phòng cùng mở tốn 24,8 MB tranh. Tranh phòng xa chưa nhả, để U-502 làm cùng lúc đo tốc độ khung. Đứng sâu trong phòng thì Trung tâm đóng và lộ vài mảnh nối ở mép tranh, web 164 cũng vậy. Ảnh: `anh-unity/u112b/`.
- Phiên bán của bot dài thêm 1 giây vì tàu lành đậu lại, một seed mất 3 dịch vụ và 46 Tally. Số mẫu trong `ScriptedSessionTests` đã ghi lại.
- U-301 đạt: Việt 3D che khuất đúng với tranh 2D. Ảnh ở `C:/Users/AHy/the-novent-luu-tru/anh-unity/u301/`. Dựng lại mẫu: menu Novent > Art > Build 3D Characters (trial), kết quả nằm trong submodule asset. Công tắc về 2D: Novent > Art > 3D Characters In Game.
- U-302 còn phần hai: lò xo đồ treo, ghim bàn chân, ngạt, răng cưa ở viền. Màn chọn nhân vật mới có Việt và Niamh, thêm Jonas và Mei ở U-206.
- Đang chạy: không Dev Claude nào. Dev 3 và Dev 4 nghỉ tới 05:50 (hạn mức làm mới), rồi một người nhận U-115. Codex không commit: Tech Lead soát, sinh .meta, test rồi commit. Chờ soát: U-208, rồi U-207 của Codex. Sau đó là U-206. Codex 82%, nghỉ viết mã tới lần làm mới sau.
- Gộp U-208 (Elonko, Trumbo, `F:/wt/u208`, nền `f449258`, chưa commit) sau 05:50. GDM đã đối chiếu luật với web, chưa ai chạy EditMode. Khi gộp:
  - Cùng sửa với U-203: `StoryService.cs`, `Dialogue.csv`, `content.csv`, `storage.csv`, `PortStage.cs`. Cùng sửa với U-113: `SaveService.cs`, bản lưu lên từ 2 thành 3, nên chạy lại test bản lưu cũ và bản mới hơn.
  - `HasBlockingVipScenes` dựa vào cảnh đơn đầu đang chờ khi chưa có Linh, mà U-203 thôi xếp cảnh đó: kiểm lại ca này.
  - `WorkshopService` trừ vật liệu muộn hơn: thử chế một món thường và một trang bị.
  - Trong Editor: gắn `VipShipSlots` ở Cảng, `VipTradeNet` lên prefab World State, nhập 13 hình theo `bang-dich.csv`. 43 giọng ở `projects/game-moi/am-thanh/goc/giong` chưa có dòng trong bảng đó.
- Gộp U-207 (màn Cảng, `F:/wt/u207`, nền `f449258`, chưa commit) sau U-208. Chưa ai chạy EditMode hay nhìn trong Play Mode. Gộp khô với `7b3a8cb` đụng `ui.csv`, `DockView.cs`. Khi gộp:
  - Sửa `UI/Theme/ThemedText.cs`: chỉ đổi "Tally" thành đồng xu khi đứng cạnh số hoặc sau "đủ" (web `ui/hinh-vat.mjs` dòng 126), mẫu `(?<=(?:\d|đủ) )Tally\b|\bTally(?= \d)`. Thêm ca "Kiếm Tally để mua Van tiết lưu" vào test `FormatTally`.
  - Chép `TALLY.webp` theo `bang-dich.csv`, tạo TMP Sprite Asset có mục TALLY, gán vào `UiTheme`.
  - Chạy Novent > UI > Rebuild Prefabs, trước đó xem nó có ghi đè chỗ chỉnh tay không. Có thì chỉ dựng lại HUD Cảng.
  - Chụp cạnh ảnh web 71, 72, 73: thẻ cạnh dock, chữ trên sàn, ống đo, cỡ chữ 125%.
  - Rồi làm bong bóng Tikko, hình trong Sổ tay, nối `TempPort`.
- Gộp U-206 (menu động, bốn nhân vật, `F:/wt/u206`, nền `7b3a8cb`, chưa commit) sau U-207. Chưa ai chạy EditMode hay nhìn trong Play Mode. Mỗi gói U-208, U-207, U-206 một lượt test riêng. Khi gộp:
  - U-206 và U-208 cùng nâng bản lưu từ 2 lên 3: gộp thành một lần nâng, phiên bản 3, một bước đổi cho cả hai.
  - Gói tin vào phòng co-op thêm trường nhân vật: chạy lại PlayMode mạng. Khách vào muộn làm host gửi lại danh sách cho mọi khách, xem khách đang chơi có bị dựng lại phiên không.
  - Jonas, Mei: U-302 phần một báo đủ bốn người, Codex báo thiếu prefab trong Visual Catalog. Kiểm, thiếu thì nối luôn.
  - Trong Editor: nhập 9 hình theo `AssetManifest.csv`, chạy Rebuild Visual Catalog, chụp cạnh ảnh web 02, 11, 03, 04, đo tốc độ khung ở menu.
- Bản lưu (U-113): đổi cách bộ sinh map rải đồ thì tăng `MapDaySaveData.CurrentGenerator`, không thì danh sách đã lấy trong ngày chỉ sai chỗ. File lưu của bản game mới hơn không bị ghi đè.
- Nợ của U-104: host chưa nhận Oxy còn lại của khách khi về, chưa tự kiểm khách có đứng ở chỗ bơm không, cả hai để U-404. Hình trạm bơm và vạch mức trên nút giữ đã có, chưa có bọt nước và bóng dưới chân bơm. Ảnh Play Mode: `C:/Users/AHy/the-novent-luu-tru/anh-unity/u104-u109/`.
- `Novent > UI > Rebuild Prefabs` đảo mã nội bộ mọi prefab nên diff thô không đọc được. Lần 2027-01-01 đã so theo từng thuộc tính: không đè chỗ gán tay nào. Prefab nào không đổi nội dung thì `git checkout` trả lại.
- U-205: HUD dựng bằng `UiHudBuilder`, `UiPortHudBuilder`, ảnh so với web ở `anh-unity/u205/`. Chưa làm: vệt sáng dẫn đường trong trạm, hình dấu Jonas và Mei trên bản đồ (hình đã nhập, nối ở U-206), chữ "còn mấy chuyến" (web không hiện), vạch ngắm cho tay cầm (Unity chưa có cần ngắm). Vòng tầm và tia ngắm bỏ đúng như web khi dùng chuột.
- Unity để 1 worker nhập hình, 0 dự phòng (đặt 2027-01-01 để đỡ RAM, trước là 3 và 2). Cài đặt riêng của máy.
- Lượt chơi bằng phím: `chay-test.sh phim`, khoảng 6 phút (đi bộ trong trạm chạy nhanh gấp 3, bay và bán giữ tốc độ thật). Ca `FirstDay`: từ menu, bay, sửa Khoang hãm xoay, bán cho Tikko, ngủ. Ca `LaterDays`: về menu giữa ngày rồi mở lại, hết Oxy rồi ra lại. Ảnh ở `F:/The-Novent/Logs/KeyPlay`. Nó cất bản lưu của máy sang `saves-before-key-play` rồi trả lại: thấy thư mục đó còn sót thì đừng xóa, chạy lại test là nó tự trả.
- U-105 còn nợ: sương bản đồ (U-115), dấu quặng và hộp trên bản đồ, khách co-op chưa nhận seed và danh sách đã lấy của host.
- Nối vào Unity ở gói gần nhất chạm Trade: bảng `TempPort` hàng `c1` trong `ThamSoDon.csv` (SessionDuration 180, DockNumber 3 đếm từ 1, RepairedShipStay 1, hai số bong bóng). Unity đang để cứng ở `TradeSettings.TemporaryDuration`, `SessionState.TemporaryDock`, `OrderDesk.RepairedStaySeconds`. Codex đang làm U-207 (màn Cảng, nhãn "Cần cứu Linh") ở `F:/wt/u207`: nối sau khi gộp gói đó. Lúc soát thì bấm thử nút mua bình Oxy ở báo cáo. Còn của U-203, làm cùng lúc đó: bong bóng hình của Tikko (G51b, hai số bong bóng), hình vẽ trong Sổ tay. Thẻ Dock 3 còn khung trống lúc tàu rời đi, U-207 sửa.
- Tiếp theo: Dev 3 nhận U-115 sau 05:50, rồi U-202, U-204. U-307 còn: hình khác nhập theo gói, 50 hình cũ của bốn cảnh không ai dùng nhưng chưa xóa (chờ Lead), cửa tròn ở bến là U-202, trụ kính nam ở bến mất khi chép `BeltShape`.
- Đề Dev: `projects/game-moi/briefs/unity-dot-1-dev.md`. Mỗi gói một worktree `F:/wt/<việc>`, chỉ Tech Lead ra lệnh cho Editor.
- Soát một nhánh: đọc diff, so mã web 164, `git merge` ở `F:/The-Novent`, rồi `bash projects/game-moi/tools/unity/chay-test.sh edit`, đổi luật thì thêm `bot`, đổi mạng thì thêm `play`. Trượt thì lùi việc gộp, không để nhánh chung đỏ.
- Dev kiểm biên dịch không cần Unity: `tools/unity/bien-dich.py F:/wt/<việc>`. Số và map: `tools/xuat-unity.mjs`, `--kiem` để xem còn lệch gì.
- Bẫy: `chay-test.sh` dừng khi Unity chưa dịch xong mã mới, đừng bỏ chốt đó: chạy trên mã cũ thì test đạt giả. Chạy PlayMode làm đổi `EditorSettings.asset`, `chay-test.sh play` tự trả lại. Khoảng 1.470 file `.meta` và `Mobile_RPAsset.asset` do Unity tự sửa, không commit, không hoàn tác. Hai file font `Montserrat-* SDF.asset` cũng vậy, Play Mode làm đổi.
- Nợ kỹ thuật và bảng nào đi với gói nào: `production/reports/2026-12-31-unity-u005-no-ky-thuat.md`. Co-op: `projects/game-moi/unity-co-op.md`.
- Chưa kiểm: chơi tay, hai bản game riêng (nhất là bơm Oxy đồng thời và khách mua dụng cụ), Relay, phiên bán mới trong Play Mode. U-113 phải lo đổi hàng cũ trong bản lưu sang món mới (web: doiHangCu, G14b). Bản lưu số 1 mở được ở số 2, bình coi là đầy.

## Art Lead

- Xong đợt 1 và U-307 phần Art. Đang chờ việc mới từ GDM.
- U-307: 227 hình xếp sẵn ở `C:/Users/AHy/the-novent-luu-tru/hinh-unity-164/`, đọc `README.md`. Chưa nhập vào Unity, Tech Lead nhập theo gói. Script cắt cảnh đã sửa ở nhánh `feat/u307-hinh` (`F:/wt/u307`), chờ Tech Lead gộp.
- Bảng kê: `projects/game-moi/ban-giao/unity/hinh-130-164.md` và `.csv`. Script: `tools/ke-hinh-unity.py`, `tools/xep-hinh-unity.py`.
- U-007: 142 ảnh web 164 ở `C:/Users/AHy/the-novent-luu-tru/mau-web-164/`. Chưa có clip, quay khi có gói cần so.
- U-301, U-302: GLB cả bốn người, mỗi người hai bộ đồ, ở `C:/Users/AHy/the-novent-luu-tru/glb-<viet, niamh, jonas, mei>-164/`, đọc file `DOC-TRUOC-*`. Dụng cụ chỉ có ở thư mục Việt. Ba người sau chưa mở trong Unity.
- Vẽ bằng GPT: `art/tools/xem/ve-gpt.sh`. Cách làm, bẫy, file không được commit: `docs/ban-giao-tai-khoan/art-lead.md`.
- Chờ Lead: mặt Maro, có cho vẽ lại ENV-26, 27, 29, 31 không.
- Tám phiên Art và phiên GPT dưới Art Lead đều đang chờ, chưa giao việc.
