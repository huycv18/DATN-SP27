# Bàn giao phiên Art Lead (2026-12-31)

Viết cho phiên mới chưa biết gì. Đọc xong file này rồi đọc `art/CLAUDE.md`, `art/README.md`, `art/production/BACKLOG.md` (ART-109 tới ART-112 là việc mới nhất).

## 1. Vai và cách làm

Art Lead ra đề, gọi GPT vẽ, soi, cắt hình bằng code, viết cách đặt cho Dev. Không sửa code gameplay (`projects/game-moi/greybox-web/src`), không sửa GDD. Việc đến từ GDM, hình xong giao Tech Lead. Làm trên nhánh `main`, commit theo đường dẫn cụ thể, không push, GDM đẩy.

**Gọi GPT vẽ** (chạy từ gốc repo, Git Bash):

```
bash art/tools/xem/ve-gpt.sh C:/Users/Public/gpt-boss/dia ten1 ten2
```

- Mỗi hình có `ten1.txt` (đề tiếng Anh) và `ten1.ref` (tên ảnh tham chiếu trong cùng thư mục, bỏ đuôi, để trống cũng được). Ra `ten1.png` sau 1 tới 2 phút. Tối đa hai lệnh song song.
- Thư mục đề nằm ngoài OneDrive và không dấu, vì Codex không đọc được đường dẫn có dấu.
- Hạn mức chung với chữ của Codex. Hết lượt thì `.log` ghi "hit your usage limit" kèm giờ mở lại.
- Đề hiệu quả nhất: "Edit IMAGE 1. Keep everything exactly as it is. Change only: 1... 2...". Hình ra khớp chỗ, dùng tách lớp được.
- Hình cần cắt: nền phẳng `#9DB39A`, tách bằng `lay` trong `art/C/47-phim-mo-dau/lop.py`. Hàm này dò màu nền ở 16 hàng trên cùng, hình không có nền ở mép trên thì dùng `lay2` trong `tach_6_canh.py`. Lửa, khí, tia lửa: vẽ trên nền đen rồi cộng sáng, khỏi tách.
- Không ghi tên phim, game, họa sĩ, robot, tàu có thật. Không gửi ảnh mẫu của Lead, tranh gốc của Thơ, ảnh người thật.

**Tự soi:** thu ảnh về khoảng 750 px mỗi ô, ghép nhiều hình vào một tờ, xem một lần. Đặt cạnh bản cũ hoặc hình chuẩn. Thu còn cỡ thật xem có đọc được không. Hình có người, tàu, sinh vật thì xem cả bóng đen.

**Tờ trình:** mỗi việc một tờ `to-*.webp` có số hiệu to (A, B hoặc P1, P2), trước và sau đặt cạnh nhau. Script ghép nằm cùng thư mục (`to_p.py`, `to_phim_2.py` là mẫu gọn). Báo GDM tên file, GDM gửi Lead, Art không gửi trùng.

**Xem trong game, đo điện thoại** (Edge ẩn, từ gốc repo):

| Việc | Lệnh |
|---|---|
| Chụp game thật 750x260 mật độ 3 làm nền ghép | `node art/tools/xem/chup-nen-game.mjs <thư mục>` |
| Chụp khung phim ở vài giây | `node art/tools/xem/phim.mjs chup 4 <thư mục> 844 390 1 1,2.5` |
| Đo tốc độ khung, CPU chậm 4 lần | `node art/tools/xem/phim.mjs do 4 - 750 260 3` |
| Ghi cả phim thành mp4 | `node art/tools/xem/phim.mjs ghi tat <file> 1080 498 1` |

Khung game cao 1080 đơn vị. Ở 750x260 một đơn vị bằng 0,24 px, ảnh mật độ 3 thì nhân 0,722.

## 2. Gu của Lead

| Lần | Nguyên văn | Bài học |
|---|---|---|
| Tàu mẹ T | "Làm đi chứ tàu bạn làm xấu quá" | Khối phẳng, chi tiết rải đều, không có mảng tối là xấu. Cần một nguồn sáng, mảng tối lớn, chi tiết dồn một hai chỗ |
| Tàu mẹ N | "tôi muốn nó như con cá đuối nhưng phần mép và đuôi thuôn thuôn dẹt dẹt nhọn ấy chứ toàn là hình khối hộp thôi xấu lắm" | Thích dáng cong liền khối, dẹt, thuôn. Ghét khối hộp |
| D2 | "tôi muốn nó công nghệ hơn chút, ở 2 phần cánh mở ra đẹp đẹp làm buồng đầy chứ con tàu này bay bằng gì" | Vật phải nhìn ra công dụng, có chỗ phát lực |
| G | "xấu quá để GPT Gen lại tự sáng tạo did" | Đừng dựng khung bằng code ép GPT. Đề ngắn, nêu ý, để GPT tự thiết kế. Đây là bước đột phá, ra P3 ngay |
| P3 | "chỉ cần giảm độ sắc nhọn đi là đc" | Lead nói gì làm đúng chừng đó. Bo tròn là làm quá tay, bị trả lại |
| Tàu mẹ, vụ nổ | "Thu nhỏ nhỏ xuống chút để thấy vụ nổ lớn này từ xa chứ đang hơi gần" | Cảnh lớn cần nhìn từ xa mới thấy lớn |
| Phim lượt 3 | "Tệ quá", kèm mười điểm | Phim phải kể đúng thứ tự, dễ hiểu, thấy được mức tàn phá. Xem lại brief dot88 |
| Phim | "đừng cho text vào phim vì sau làm thêm ngôn ngữ khác" | Không có chữ trong hình, trừ tên riêng. Chừa 20% phía dưới cho phụ đề |
| Mũi tên | "Mũi tên tam giác cam cam vẫn phèn quá sửa lại đi tôi ko chú ý được" | Phẳng, nhỏ, trùng màu nền thì vô hình. Kiểm cỡ thật trên điện thoại trước |
| Kim la bàn | "làm bé thôi mà làm bằng kiểu năng lượng sáng Neon đi đừng làm bằng icon nó bị thô" | Dấu chỉ trong cảnh nên là ánh sáng, không phải biểu tượng viền mực |
| Menu | "vị trí và tỉ lệ của Text ở màn home menu ấy tôi thấy nó chưa ổn", "ảnh vỡ quá" | Nét gấp đôi cho máy thật, chữ thoáng, không sát mép |
| Thẻ chọn | "Phần highline viền khi chọn làm dày lên có màu theo thẻ chọn là phát sáng kiểu neon" | Trạng thái chọn phải sáng rõ |
| Poster | "đơn điệu quá, có poster của từng nhân vật không ?" | Mỗi nhân vật có tranh riêng. Người ghép từ hình đã duyệt, chỉ nền là GPT |
| Map | "Giảm đổ nát và giảm mức độ chi tiết, độ nổi bật của các vật thể cấu trúc trong game" | Nền trầm, ít chi tiết, để người và đồ nhặt nổi lên |
| Cửa, vật lạ | "Làm cổng ở tròn đặt dưới đất ấy", "cái này là cái gì mà xấu kinh" | Vật trong cảnh phải nhìn ra là gì ngay |
| Nhân vật | "Giữ chuẩn về tỉ lệ cơ thể, dáng người và khuôn mặt" | Không cho GPT vẽ lại mặt và dáng đã chốt |

Chung: Lead hay xem trên điện thoại, chọn nhanh, chê ngắn. Tranh có ánh sáng mạnh, nền tối tím chàm và cam ấm thì được khen. Xanh ngọc chỉ dành cho Driftlife.

## 3. Bản đồ `art/C`

| Thư mục | Tình trạng |
|---|---|
| `47-phim-mo-dau` | Đang dùng. `phim.mjs`, `xuat/`, bảng chuyển động ở README |
| `48-tau-me-dia` | Đang dùng: `goc/p3-2*.webp`, `ngu-dong-xa.webp`. Các tờ to-cradle, khuyet, muoi, 9, v, t, m, n, d, g đã bỏ, giữ để tra |
| `49-bo-neo`, `50-mui-dich` | Đang dùng. Ở `50`, chỉ `kim.mjs` là bản cuối, `xuat/kim-*.webp` đã thay |
| `45-cong-tram`, `43-chi-duong`, `44-net-nhap`, `46-phao-tap` | Đang dùng, đã vào game hoặc nhánh |
| `38` tới `42` | Đang dùng: hàng bán, icon web, menu, khách VIP, poster |
| `30` tới `37` | Đang dùng: sinh vật, điện thoại, Scrapmaw 3D, mở đầu, HUD, kiện hàng, Ingrid 3D. `34-mo-dau` còn script `canh_neo.py` được `49` gọi |
| `15-style-citizen-sleeper`, `16-concept-art-v2` | Chuẩn style và nhân vật. Thư mục `chinh` trong 16 chỉ đọc |
| `17` tới `29` | Nguồn của hình đang có trong game, đợt 12-24 tới 12-30. Bản cuối nằm ở `greybox-web/anh` |
| `01` tới `14`, `khung`, `_gen` | Cũ, hết hiệu lực về style, chỉ để tra |

File cảnh PhotoCraft (`file-craft/PhotoCraft/canh/*.pcraft`, 1,7 GB) nằm ngoài git, chỉ có trên máy này. Bản trước khi sửa có đuôi `.truoc-gd212`, `.truoc-gd210`. Xuất cảnh: `cd projects/game-moi && node tools/canh/xuat.mjs <cảnh> --ra <thư mục>`.

## 4. Việc dở và việc chờ

| Việc | Tình trạng | Ở đâu |
|---|---|---|
| Phim mở đầu (GD-207) | Lead duyệt. Đủ tám cảnh, chờ Dev ráp vào bản 163, chưa có tiếng, chưa thử iPhone thật | `art/C/47-phim-mo-dau/` |
| Ảnh ngủ đông | Lead duyệt. Chờ Tech Lead chép đè `anh/splash/ngu-dong-xa.webp` ở bản 163 | `art/C/48-tau-me-dia/ngu-dong-xa.webp` |
| Lớp xa C1.2 | Như trên, chép đè `anh/ui/tranh/neo-xa.webp` | `art/C/49-bo-neo/xuat/neo-xa.webp` |
| Kim neon (GD-213) | Giao Tech Lead, chưa soi trong game. Chưa thử lúc hiện cùng dấu về trạm | `art/C/50-mui-dich/kim.mjs` |
| Tranh màn tải (GD-221) | Lead chọn C. Đã giao Tech Lead ráp, chưa soi trong game | `art/C/51-man-tai/xuat/` |
| Trạm bơm Oxy | Lead chê sáng và lệch phòng 12-31, đã sơn lại (`to-bom-2.webp`), Lead duyệt 12-31, đã ráp ở a5f9c49c, soi đạt. Còn phải vẽ: cần gạt xuống, ống trên móc và ống nối vào người. Giữ cỡ và neo trong `bom.json` | `art/C/45-cong-tram/xuat/bom-tram.webp`, `cat_bom.py` |
| ENV-26, 27, 29, 31 | Beacon, hòm Oxy, đầu cáp chập, miệng ống xì. Chờ Lead cho vẽ lại, chưa bắt đầu | Quy cách: `projects/game-moi/ban-giao/art/object-nen-va-map.md` |
| Maro | Chờ trả lời: duyệt mặt mới hay giữ mặt cũ | `art/production/BACKLOG.md` |
| Linh 3D | Cười còn ngượng, không gấp | như trên |
| D2 (patch `xuat_nho.py`), ART-84 | Chờ Tech Lead và Dev 6, không tự commit | Patch: `C:/Users/AHy/the-novent-luu-tru/art/ghi-chu-tech-lead/art-d2/` |

Chốt lúc 2026-12-31, trước khi đổi tài khoản: phần Art không còn việc nào đang làm dở, việc trong bảng đều chờ ráp hoặc chờ Lead.

Kho ngoài git: `C:/Users/AHy/the-novent-luu-tru/art/`. Không chép vào repo vì có ảnh tham chiếu và tranh gốc.

| Thư mục | Là gì |
|---|---|
| `gpt-boss` | Đề GPT, ảnh tham chiếu, ảnh ra của mọi lượt vẽ. Bản chép của `C:/Users/Public/gpt-boss`, mất bản kia thì lấy lại từ đây |
| `ghi-chu-tech-lead` | Hình, tờ trình, patch D2 và phim thử đã gửi Tech Lead |
| `script-nhap` | Script chụp, soi, ghép dùng một lần. `chup-bom.mjs` chụp trạm bơm trong game với hình thay thử |

## 5. File chưa commit (có từ 12-25, 12-26, không phải của đợt này)

| Nhóm | Là gì | Đề nghị |
|---|---|---|
| `20-boi-canh`: khoảng 440 mục `??`, thêm 10 file M | Ảnh GPT thô, khung dựng và ảnh soi của đợt vẽ phòng và bến. Cả thư mục 2,2 GB. Hình cuối đã vào `greybox-web/anh` | Giữ trên máy, đừng commit vì quá nặng. `dat-vung.json`, `dat-vung-358.json` sửa dở, không rõ bản nào đúng, đừng đè |
| `28-manh-troi`: `cat_troi.py` chỉ đổi mã việc 81 thành 82, `to-16.png`, các `mau-*`, `gpt-3`, `loat*` | Bản trung gian của 16 mảnh trôi | Không cần commit |
| `26-splash`, `27-hinh-den/so`, `29-nguoi-tram` | Tranh gốc GPT các lượt, ảnh so | Giữ trên máy |
| `19-file-ve/nhan-vat/PC-01-*`, `xuat/` | Việt dựng trong PhotoCraft, 12-25. Không chắc có lấy nét từ file của Thơ | Không commit khi chưa hỏi |
| `21-anh-sang/tho/BEN.png` | Tranh của artist Thơ | Không commit |

## 6. Bẫy đã gặp

- Repo có thư mục trùng tên dạng Unicode khác. Ghi file bằng shell và đường dẫn tương đối, đừng gõ tay đường dẫn có dấu.
- Không chạy `find /` trong Git Bash, từng ngốn 5 GB RAM.
- Python cần `-X utf8`, thêm `-B`. Không có cv2, không có ffmpeg. Ghi mp4 bằng Edge.
- `git add -A` sẽ kéo vào hơn 2 GB file thô. Luôn add theo đường dẫn. Không `restore`, `reset`, `checkout -- .`.
- Hình cho bản sau thì đừng chép vào `anh/` trên main, vì bản đang cắt sẽ dính theo. Để ở `art/`, nhắn Tech Lead chép.
- Hình vẽ theo đơn vị khung thì trên điện thoại còn một phần tư. Luôn nhân tỉ lệ như dấu về trạm (`pxMay()`).
- GPT chuyển nét hay kéo dài các đầu nhọn. Đo lại so với bản gốc, kéo về bằng `48-tau-me-dia/thu_mui.py`.
- Miếng vá có đinh ốc, cửa sổ to làm tàu khổng lồ trông bé. Cửa sổ phải li ti.
- Hai khe sáng cạnh nhau thành mắt, khe cong thành mang cá, khối tròn trong khe hạnh nhân thành con mắt.
- Trong vũ trụ lửa tỏa tròn. GPT hay vẽ nấm bốc lên và lửa đẩy lệch hướng đuôi.
- `canh_vong.py` tự soi: nền tối dưới ngưỡng thì dừng. Đừng hạ ngưỡng, phủ thêm sương.
- Bóng tàu mẹ gần giống Skitter Ray khi ở xa. Đừng để cùng cỡ, cùng tối.
- Cảnh BEN-EMBER bị nhân 0,9 lúc xuất, hình dán vào file cảnh phải chia 0,9.
- Trang fandom và namu.wiki chặn máy đọc. Đừng thử lại, nhờ Lead chụp màn hình.
