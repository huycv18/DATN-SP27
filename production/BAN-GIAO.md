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
- 2027-01-01 04:00. Nhánh chung `feat/web-164-port` (`6eaaefe`, GitHub có tới `00e0ad4`, đẩy lần sau phải hỏi Lead) có thêm U-210, U-205, U-205b, U-105, U-112b, U-110, U-113, U-203, U-208, U-207, U-206, U-115, U-202, U-204, U-402, U-403, U-208b, U-403b, U-305, U-404. EditMode 1792 đạt, PlayMode 6, lượt phím hai ca đạt, bot 6/6, chương xong ngày 7 tới 8 (theo Tech Lead). Sim cho lối chơi chỉ mua van cũng ra 7 tới 8 ngày nên không sửa số.
- 11:20: Claude 5 giờ 16%, tuần 64%. U-201, U-211, U-306, U-404b kèm U-402b đều đã commit ở nhánh riêng, Tech Lead đang gộp từ U-201. U-402b chưa tính xong: `packages-lock.json` còn ghi Transport 2.7.4, phải mở Unity cho lên 2.7.5 rồi thử tắt ngang máy khách. Tiếp: Dev 3 làm U-303, Dev 4 làm U-304 (cắt từ U-306). Codex 76%, chờ làm mới khoảng 13:50 rồi tự chạy U-405 ở `F:/wt/u405`: trước lúc đó cập nhật nhánh này theo nhánh chung. Hai đề viết sẵn ở `hang-cho/nhap/`: `99zg` U-308 (sau khi gộp U-201), `99zh` U-309 (sau U-211 và U-404b): tạo worktree từ nhánh chung rồi chuyển file sang `cho/`. Bóng theo dáng thật (GD-173) sau công tắc F1, mặc định tắt, có ảnh trước và sau thì gửi Lead chọn.
- Codex: U-203, U-208 bị model tiết kiệm bỏ dở, đã xếp lại và chạy lại từ 03:49. Từ 70% hạn mức Codex chỉ nhận việc đọc. Hàng chờ nghỉ khi RAM trống dưới 800 MB. Mọi đề phải có dòng cấm sửa `Content/Tables` của Unity: bảng chỉ sửa ở `config` rồi chạy `xuat-unity.mjs`, cần dòng mới thì ghi vào báo cáo.
- Lead chưa chơi tay được, thử bằng máy (kế hoạch mục 9, Nợ chơi tay).
- Đề: `projects/game-moi/briefs/unity-dot-2.md`. Mã và GDD web 164 để tra: `the-novent-luu-tru/web-164-ma`.
- Chờ Lead: cho xóa 50 hình cũ của bốn cảnh trong submodule asset (không ai dùng) hay để lại.
- Bảng luật đổi 130 tới 164 do Gemini lập (`hang-cho/xong/20-gemini-chenh-1` tới `-3`): đã soát hết, phần thiếu đã vào kế hoạch (U-114, U-210, thêm ý ở U-108, 110, 111, 205, 306).
- Lead dặn 2026-12-31: thấy Hào có commit mới thì lấy xuống. Fetch `F:/The-Novent` và submodule mỗi lần mở phiên và trước mỗi cổng. Lần cuối 21:55, chưa có gì mới.
- Lead cần làm khi rảnh: nối Google Sheets và Drive, gỡ gói Android, WebGL, UWP trong Unity Hub, trả lời có dùng `windows-mcp` không (mỗi phiên tốn khoảng 500 MB).

## Tech Lead

- Nhánh chung `feat/web-164-port` ở `6eaaefe`: EditMode 1792 đạt, PlayMode 6 đạt, hai ca chơi bằng phím đạt, 0 trượt, bot 6/6 và ca hết Oxy đạt. Đã có U-102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 112b, 113, 114, 115, 202, 203, 204, 205, 206, 207, 208, 210, U-305, U-401, U-402, U-403, U-404, 10 file của U-101, bốn cảnh vẽ mới của U-307, U-301, U-302 trừ phần hai (bốn người 3D trong game thật). Chưa push. Submodule asset trỏ tới nhánh `feat/web-164-paintings` chỉ có trên máy này: khi được push thì đẩy submodule trước.
- Bot hết chương sau U-208 (và U-203): seed 1 tới 6 ở ngày 7, 8, 7, 7, 8, 7. Sau U-110 là 7, 8, 7, 7, 8, 8. Trước U-110 là 6, 6, 6, 7, 6, 6. Oxy thấp nhất 50, hạ Scrapmaw 72 giây. Tally và Oxy từng ngày: `production/reports/2027-01-01-unity-bot-u110.md`. GDM đã so với sim, giữ nguyên số. Bảng còn lệch web 164: VfxProfile (U-306).
- U-112b đã gộp: nhiều phòng cùng hiện trên tranh, nóc mờ theo từng cửa như web. Điểm cửa là số tính từ web 164, nằm ở `RoomSpotPlan.Door` và `StationLayout.asset`: đổi bố cục trạm thì phải đổi theo. Hai phòng cùng mở tốn 24,8 MB tranh. Tranh phòng xa chưa nhả, để U-502 làm cùng lúc đo tốc độ khung. Đứng sâu trong phòng thì Trung tâm đóng và lộ vài mảnh nối ở mép tranh, web 164 cũng vậy. Ảnh: `anh-unity/u112b/`.
- Phiên bán của bot dài thêm 1 giây vì tàu lành đậu lại, một seed mất 3 dịch vụ và 46 Tally. Số mẫu trong `ScriptedSessionTests` đã ghi lại.
- U-301 đạt: Việt 3D che khuất đúng với tranh 2D. Ảnh ở `C:/Users/AHy/the-novent-luu-tru/anh-unity/u301/`. Dựng lại mẫu: menu Novent > Art > Build 3D Characters (trial), kết quả nằm trong submodule asset. Công tắc về 2D: Novent > Art > 3D Characters In Game.
- U-302 còn phần hai: lò xo đồ treo, ghim bàn chân, ngạt, răng cưa ở viền. Màn chọn nhân vật mới có Việt và Niamh, thêm Jonas và Mei ở U-206.
- Đang chạy: không Dev Claude nào, Claude 83% lúc 09:53, làm mới 10:50. Codex làm U-306 ở `F:/wt/u306`, không commit: Tech Lead soát, sinh .meta, test rồi commit.
- Đã gộp U-208, U-207, U-206. Còn nợ của ba gói:
  - U-208: 43 giọng để U-308 (`projects/game-moi/am-thanh/goc/giong`).
  - U-207: nút mua bình Oxy ở báo cáo chưa bấm thử. Chưa so bảng dịch vụ tàu với ảnh web 73.
  - U-206: menu có thêm "Thế giới đã lưu", "Tham gia" và màn Thế giới mới có hàng chọn Một mình, online, LAN, vì web không có co-op (GDM quyết). Chưa thử hai máy.
- Sau mỗi lần gộp gói có chạm bảng: chạy `xuat-unity.mjs --kiem`. Codex từng thêm dòng thẳng vào Unity ở U-203, U-208, xuất lại là mất. Giờ chỉ còn `VfxProfile` lệch (U-306). Dòng chỉ Unity cần thì để ở `config/unity-rieng/them/`.
- Đọc bản lưu: `JsonUtility` trả chuỗi null thành chuỗi rỗng. So bằng `string.IsNullOrEmpty`, đừng so `!= null` (U-208 từng làm người chơi không ngủ được).
- Chụp ảnh từng màn trước khi báo đạt: tranh màn tải từng bị lớp nền che mà test vẫn đạt. Xem thời gian EditMode: bình thường khoảng 60 giây, chậm hẳn là có mã nặng mới.
- Thêm file mới vào `Content` thì `ContentLibrary.asset` phải có nó, không thì bản dựng thiếu. Dựng bản dev là nó tự thêm: nhớ commit. Dựng xong Unity còn đổi `ProjectSettings` và `Assets/Settings`, trả về như cũ.
- Graphic tự viết cho giao diện phải có `[RequireComponent(typeof(CanvasRenderer))]`, thiếu là không vẽ mà không báo lỗi. Font Montserrat không có ▽ ◇ □ ▸: vẽ bằng `MenuSign`.
- Bản lưu (U-113): đổi cách bộ sinh map rải đồ thì tăng `MapDaySaveData.CurrentGenerator`, không thì danh sách đã lấy trong ngày chỉ sai chỗ. File lưu của bản game mới hơn không bị ghi đè.
- Nợ của U-104: host chưa nhận Oxy còn lại của khách khi về, chưa tự kiểm khách có đứng ở chỗ bơm không, cả hai để U-404. Hình trạm bơm và vạch mức trên nút giữ đã có, chưa có bọt nước và bóng dưới chân bơm. Ảnh Play Mode: `C:/Users/AHy/the-novent-luu-tru/anh-unity/u104-u109/`.
- `Novent > UI > Rebuild Prefabs` đảo mã nội bộ mọi prefab nên diff thô không đọc được. Lần 2027-01-01 đã so theo từng thuộc tính: không đè chỗ gán tay nào. Prefab nào không đổi nội dung thì `git checkout` trả lại.
- U-205: HUD dựng bằng `UiHudBuilder`, `UiPortHudBuilder`, ảnh so với web ở `anh-unity/u205/`. Chưa làm: vệt sáng dẫn đường trong trạm, hình dấu Jonas và Mei trên bản đồ (hình đã nhập, nối ở U-206), chữ "còn mấy chuyến" (web không hiện), vạch ngắm cho tay cầm (Unity chưa có cần ngắm). Vòng tầm và tia ngắm bỏ đúng như web khi dùng chuột.
- Unity để 1 worker nhập hình, 0 dự phòng (đặt 2027-01-01 để đỡ RAM, trước là 3 và 2). Cài đặt riêng của máy.
- Lượt chơi bằng phím: `chay-test.sh phim`, khoảng 6 phút (đi bộ trong trạm chạy nhanh gấp 3, bay và bán giữ tốc độ thật). Ca `FirstDay`: từ menu, bay, sửa Khoang hãm xoay, bán cho Tikko, ngủ. Ca `LaterDays`: về menu giữa ngày rồi mở lại, hết Oxy rồi ra lại. Ảnh ở `F:/The-Novent/Logs/KeyPlay`. Nó cất bản lưu của máy sang `saves-before-key-play` rồi trả lại: thấy thư mục đó còn sót thì đừng xóa, chạy lại test là nó tự trả.
- U-105 còn nợ: sương bản đồ (U-115), dấu quặng và hộp trên bản đồ, khách co-op chưa nhận seed và danh sách đã lấy của host.
- Thứ tự GDM chốt: Dev 3 làm U-404b rồi U-402b, Tech Lead gộp U-201, U-211, U-306, Dev 4 làm lượt lẻ chỉ khi Claude dưới 70%.
- Tiếp theo, sau 10:50: Dev 3 làm U-404b (khách không về trạm được khi chủ phòng còn ở ngoài, hàng đợi gói tin đầy, xem `unity-co-op.md`), Dev 4 làm lượt lẻ sau U-208b (đề đã có). Rồi gộp U-201, U-402b (host LAN điếc sau khi khách bị tắt ngang, xem `unity-co-op.md`), U-405, U-406. Phần lẻ: tranh Cảng sau hộp thoại khách đặc biệt cụt hai bên ở màn rộng (U-209), ô nhiệm vụ thiếu hình từng vật liệu. U-307 còn: hình khác nhập theo gói, 50 hình cũ của bốn cảnh không ai dùng nhưng chưa xóa (chờ Lead), cửa tròn ở bến là U-202, trụ kính nam ở bến mất khi chép `BeltShape`.
- Ảnh còn nợ GDM, chụp gộp một lượt ở lần gộp kế: hai người đứng gần nhau trong trạm và lúc bay (hai bản game, chọn hai nhân vật khác nhau), mây bản đồ, câu tả vùng, tờ hình Tikko bay, nút X ở Cài đặt và Tạm dừng, bong bóng mời mua bình Oxy ở báo cáo, cảnh Elonko bay thử, Driftlife lúc trúng đòn và bị kéo, phao tập bắn.
- Chờ gộp, đúng thứ tự này, mỗi gói một lượt test:
  1. Dev 3 `a8ed78e` ở `feat/u404-cung-chuyen`: vào lại giữa chuyến giữ Oxy, thay kết nối cũ. Chưa nằm trong nhánh chung. Chạy bot: Dev 3 ra seed 2 ở ngày 7 khi chạy bằng Mono ngoài Editor, trong Editor sau U-404 vẫn là ngày 8.
  2. U-201 phim mở đầu (`F:/wt/u201`, nền `1b36756`, chưa commit). Chép 48 PNG theo dòng U-201 trong `bang-dich.csv`, Rebuild Visual Catalog. Tiếng lấy ở `projects/game-moi/am-thanh/goc/phim` và `goc/giong` (`intro.k1` tới `k6`, bỏ thư mục `bo`), đích ở `hang-cho/xong/99zc-codex-u201-phim/tra-loi.md`, Rebuild Sound Catalog. Repo này public: không chép thêm file tiếng vào đây. Chụp tám cảnh và một ảnh phụ đề 125% vào `anh-unity/choi-phim/u201`. Thử: bỏ qua, xem lại ở Cách chơi, chơi tiếp không phát, khách vào phòng không bị phim chặn. Lượt phím phải qua được phim.
  3. U-211 ngắm bằng cần phải (`F:/wt/u211`, nền `859889a`, chưa commit). Sau U-201 vì cùng sửa `NoventInput.inputactions`. `AimView.cs` dòng 131, 132 viết cứng chữ: "Hết đạn" dùng khóa `gear.no-ammo`, "Xa quá" thêm khóa mới. Phao tập giờ tính trúng ở phần dụng cụ: xem vỡ đúng một lần. Chụp phao và bốn kiểu đường ngắm: trúng, trượt, chặn vì tường, xa quá. Nợ chơi tay: bấm cần phải vẫn là Ping, dễ ping nhầm khi ngắm.
  4. U-306 (`F:/wt/u306`, nền đã gồm U-305, chưa commit). `VfxProfile`: chạy `xuat-unity.mjs`, sau đó `--kiem` phải hết lệch. Sửa phòng đổi từ hai vòng sóng sang vệt sáng từ cửa vào (GD-210): nhìn lại. Chụp bóng theo dáng thật tắt và bật ở cùng một góc (công tắc trong F1, mặc định tắt), GDM cần hai ảnh cho Lead chọn. Khách chưa nhận sự kiện Scrapmaw trúng đòn: để U-407.
- Codex sẽ làm U-405 (kho, chế, nâng cấp, sửa khoang hai người) ở `F:/wt/u405`: Dev không nhận.
- GDM quyết cho U-406: người chết ngạt được chọn giữ một món ngay lúc chết, kể cả khi người kia về an toàn (K2, D-EXP-07 LOCKED). Nhóm đã kết chuyến mà chưa chọn thì chờ tối đa 15 giây (PROPOSED), hết giờ hoặc vắng mặt thì giữ món giá trị cao nhất.
- Sau mỗi gói chạy `xuat-unity.mjs --kiem`.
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
