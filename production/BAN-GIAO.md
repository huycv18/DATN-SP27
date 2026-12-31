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
- 23:10, Claude 83%. Codex đã viết xong, GDM đã đọc và biên dịch 0 hỏng, chưa chạy test, chưa commit: U-111 (`F:/wt/u111`, Tech Lead đang soát), sửa U-401 (`F:/wt/u401s`, phải chạy cả PlayMode), U-114 (`F:/wt/u114`, xem lại thời gian phiên bán vì tàu đậu thêm 1 giây). Báo cáo ở `hang-cho/xong/`.
- Codex đang làm U-109, rồi U-104, mỗi gói một worktree `F:/wt/<mã>`. Codex không commit. Tech Lead soát, sinh .meta, chạy test, commit, gộp.
- 00:51 (Claude làm mới): Tech Lead mở lại Dev 3 làm U-105, rồi U-110, U-112.
- Đề: `projects/game-moi/briefs/unity-dot-2.md`. Mã và GDD web 164 để tra: `the-novent-luu-tru/web-164-ma`.
- Chờ Lead: cho xóa 50 hình cũ của bốn cảnh trong submodule asset (không ai dùng) hay để lại.
- Bảng luật đổi 130 tới 164 do Gemini lập (`hang-cho/xong/20-gemini-chenh-1` tới `-3`): đã soát hết, phần thiếu đã vào kế hoạch (U-114, U-210, thêm ý ở U-108, 110, 111, 205, 306).
- Lead dặn 2026-12-31: thấy Hào có commit mới thì lấy xuống. Fetch `F:/The-Novent` và submodule mỗi lần mở phiên và trước mỗi cổng. Lần cuối 21:55, chưa có gì mới.
- Lead cần làm khi rảnh: nối Google Sheets và Drive, gỡ gói Android, WebGL, UWP trong Unity Hub, trả lời có dùng `windows-mcp` không (mỗi phiên tốn khoảng 500 MB).

## Tech Lead

- Nhánh chung `feat/web-164-port` ở `a1599cc`: EditMode 1413 đạt, 0 trượt, bot 6/6. Đã có U-102, 103, 106, 107, 108, 111, U-401, 10 file của U-101, bốn cảnh vẽ mới của U-307, U-301, U-302 trừ phần hai (bốn người 3D trong game thật). Chưa push. Submodule asset trỏ tới nhánh `feat/web-164-paintings` chỉ có trên máy này: khi được push thì đẩy submodule trước.
- Bot hết chương ở ngày 5 tới 7, bản trước U-108 là 4 tới 5, vì bot giữ Quặng cho giá sửa phòng cũ. Hạ Scrapmaw 72 giây, bản cũ 39 tới 50. Đo lại sau U-110, chưa sửa số.
- U-301 đạt: Việt 3D che khuất đúng với tranh 2D. Ảnh ở `C:/Users/AHy/the-novent-luu-tru/anh-unity/u301/`. Dựng lại mẫu: menu Novent > Art > Build 3D Characters (trial), kết quả nằm trong submodule asset. Công tắc về 2D: Novent > Art > 3D Characters In Game.
- U-302 còn phần hai: lò xo đồ treo, ghim bàn chân, ngạt, răng cưa ở viền. Màn chọn nhân vật mới có Việt và Niamh, thêm Jonas và Mei ở U-206.
- Đang chạy: không Dev Claude nào. `feat/u401-sua` (`5cdf181`, ba lỗi Codex sửa) đã soát, đang thử ở nhánh `feat/u401s-gop`: đạt EditMode và 4 test PlayMode thì gộp. Codex đang làm U-114, rồi U-109, U-104. Codex không commit: Tech Lead soát, sinh .meta, test rồi commit.
- Tiếp theo: U-105 cho Dev 3 (cỡ L, mở sau 00:50 ngày 2027-01-01, lúc khung 5 giờ làm mới. 22:44 đã dùng 72%), rồi U-110, U-112. U-307 còn: hình khác nhập theo gói, 50 hình cũ của bốn cảnh không ai dùng nhưng chưa xóa (chờ Lead), cửa tròn ở bến là U-202, trụ kính nam ở bến mất khi chép `BeltShape`.
- Đề Dev: `projects/game-moi/briefs/unity-dot-1-dev.md`. Mỗi gói một worktree `F:/wt/<việc>`, chỉ Tech Lead ra lệnh cho Editor.
- Soát một nhánh: đọc diff, so mã web 164, `git merge` ở `F:/The-Novent`, rồi `bash projects/game-moi/tools/unity/chay-test.sh edit`, đổi luật thì thêm `bot`, đổi mạng thì thêm `play`. Trượt thì lùi việc gộp, không để nhánh chung đỏ.
- Dev kiểm biên dịch không cần Unity: `tools/unity/bien-dich.py F:/wt/<việc>`. Số và map: `tools/xuat-unity.mjs`, `--kiem` để xem còn lệch gì.
- Bẫy: `chay-test.sh` dừng khi Unity chưa dịch xong mã mới, đừng bỏ chốt đó: chạy trên mã cũ thì test đạt giả. Chạy PlayMode làm đổi `EditorSettings.asset`, `chay-test.sh play` tự trả lại. Khoảng 1.470 file `.meta` và `Mobile_RPAsset.asset` do Unity tự sửa, không commit, không hoàn tác. Hai file font `Montserrat-* SDF.asset` cũng vậy, Play Mode làm đổi.
- Nợ kỹ thuật và bảng nào đi với gói nào: `production/reports/2026-12-31-unity-u005-no-ky-thuat.md`. Co-op: `projects/game-moi/unity-co-op.md`.
- Chưa kiểm: chơi tay, hai bản game riêng, Relay. U-113 phải lo đổi hàng cũ trong bản lưu sang món mới (web: doiHangCu, G14b), U-108 chưa làm.

## Art Lead

- Xong đợt 1 và U-307 phần Art. Đang chờ việc mới từ GDM.
- U-307: 227 hình xếp sẵn ở `C:/Users/AHy/the-novent-luu-tru/hinh-unity-164/`, đọc `README.md`. Chưa nhập vào Unity, Tech Lead nhập theo gói. Script cắt cảnh đã sửa ở nhánh `feat/u307-hinh` (`F:/wt/u307`), chờ Tech Lead gộp.
- Bảng kê: `projects/game-moi/ban-giao/unity/hinh-130-164.md` và `.csv`. Script: `tools/ke-hinh-unity.py`, `tools/xep-hinh-unity.py`.
- U-007: 142 ảnh web 164 ở `C:/Users/AHy/the-novent-luu-tru/mau-web-164/`. Chưa có clip, quay khi có gói cần so.
- U-301, U-302: GLB cả bốn người, mỗi người hai bộ đồ, ở `C:/Users/AHy/the-novent-luu-tru/glb-<viet, niamh, jonas, mei>-164/`, đọc file `DOC-TRUOC-*`. Dụng cụ chỉ có ở thư mục Việt. Ba người sau chưa mở trong Unity.
- Vẽ bằng GPT: `art/tools/xem/ve-gpt.sh`. Cách làm, bẫy, file không được commit: `docs/ban-giao-tai-khoan/art-lead.md`.
- Chờ Lead: mặt Maro, có cho vẽ lại ENV-26, 27, 29, 31 không.
- Tám phiên Art và phiên GPT dưới Art Lead đều đang chờ, chưa giao việc.
