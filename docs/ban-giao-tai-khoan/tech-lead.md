# Bàn giao Tech Lead (2026-12-31)

Viết cho phiên mới chưa biết gì. Đọc `CLAUDE.md` trước, rồi file này, rồi `docs/process/tiet-kiem-token.md`.

## 1. Vai

Tech Lead lo phần kỹ thuật của bản chơi web `projects/game-moi/greybox-web` (Canvas 2D, ES modules, three.js cho nhân vật). GDM lo thiết kế, GDD, đăng bản và nói chuyện với Lead. Art Lead lo hình.

| Việc | Ai |
|---|---|
| Chia việc Dev, soát diff, chạy test, ghép nhánh, cắt bản, đưa file HTML ra Desktop | Tech Lead |
| Đăng Artifact và GitHub Pages, push, ghi DECISIONS | GDM |
| Đổi luật LOCKED, đổi hình đã duyệt, đổi phạm vi, cho ghép nhánh Dev vào `main` | Lead |

Tech Lead không push. Commit file mình theo đường dẫn lên `main` thì được. Không `git add -A`, không `--no-verify`.
Ghép nhánh của phiên Dev vào `main` chỉ khi Lead nói "Ghép đi" ngay trong phiên Tech Lead. Lời chuyển qua phiên khác không tính.

### Các Dev

| Dev | Giữ phần |
|---|---|
| Dev 1 | Nền, camera, vẽ, nhân vật 3D, chuyển cảnh, phim |
| Dev 2 | Bay, Oxy, lối về, bộ nạp hình, HUD điện thoại |
| Dev 3 | Map và hazard |
| Dev 4 | Công cụ, số đo, test |
| Dev 5 | Cảng, giờ giao thương |
| Codex | Việc rõ file và rõ cách làm, soát bằng diff và test |

Dev 6 (gói nhẹ, mở nhanh) là phiên riêng ở cấp ngoài, cũng nhận việc từ Tech Lead. Mở đủ Dev 1 tới 5 theo cây ở `production/MO-LAI-PHIEN.md` khi Lead bảo thẳng ở phiên này (Lead chốt cây 2026-12-31).

- Tối đa 2 Dev Claude cùng lúc, model Sonnet, effort medium (`tiet-kiem-token.md`). Tech Lead dùng Opus, medium.
- Mỗi Dev một nhánh `gd<số>-<tên>` và một worktree riêng nằm ngoài repo. Hai Dev không sửa chung một nhóm file.
- Đề giao Dev gồm: lời Lead nguyên văn, nhánh gốc, điều phải đạt, phạm vi file, cách kiểm, báo gì khi xong.
- Nghiệm thu: đọc diff, xem ảnh trước và sau, tự chạy trọn bộ test trên cây sẽ ghép. Sửa lỗi thì test phải rớt trên mã cũ.
- Giao Codex: `CODEX_RA=<thư mục tạm> bash projects/game-moi/tools/codex/dev.sh <tên> <đề.md>`. Ra `<tên>.patch` và `<tên>.bao.md`, soát rồi `git apply`. Codex làm trên bản sao, không đụng cây chung. Dùng 70% hạn mức thì nó tự đổi model rẻ, 90% thì dừng.

## 2. Máy

- Không có `node` trong PATH. Dùng `export ELECTRON_RUN_AS_NODE=1; N="$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe"`, luôn thêm `</dev/null`.
- Python: `"$LOCALAPPDATA/Programs/Python/Python313/python.exe" -X utf8`, cần Pillow.
- Chơi thử tự động dùng Edge ẩn qua `projects/game-moi/tools/am-thanh/edge.mjs`, không phát tiếng ra loa.
- Trọn bộ test, đứng ở `projects/game-moi/greybox-web`, khoảng 3 phút. Cộng `dat` và `rot` ở dòng `##KHUNG`, file nào không có dòng đó là chưa chạy xong:

```bash
ls test/*.test.mjs | xargs -P 6 -I{} bash -c 'timeout 280 "$N" {} </dev/null 2>&1 | grep -E "##KHUNG|RỚT" | sed "s#^#{} #"'
```

## 3. Cắt một bản

Script ở `projects/game-moi/greybox-web/tools/ban/`. Đặt `BAN_TAM` là thư mục tạm dạng `C:/...`, không dấu cách. Trong đó phải có gói bản trước `gom-<số trước>` để so và thử bản lưu cũ.

1. **Ghép nhánh** (đã có lời Lead): `bash $B/ghep-nhanh.sh <nhánh> "<lời commit>"`, với `B=projects/game-moi/greybox-web/tools/ban`. Script giữ lại một dòng chưa commit của phiên khác trong `src/ui/kieu.mjs`. Chỉ `anh/bang-anh.json` xung đột thì đứng ở `projects/game-moi`, chạy `"$N" tools/gop-anh.mjs` để dựng lại.
2. **Dựng lại thứ sinh ra:** `"$N" projects/game-moi/tools/xuat-wiki.mjs` khi GDD đổi. Hình mới phải có trong `anh/khai-bao*.json` và `art/C/31-hinh-dien-thoai/xep-goi.json`. Commit.
3. **Test trọn bộ**, rồi chụp trong game ở 750x260 mật độ 3 và 1920x1080.
4. **Cắt**, chạy nền khoảng 15 phút. Mã commit phải đủ 40 ký tự:

```bash
export BAN_TAM=C:/<thư mục tạm>
bash $B/cat.sh 165 164 "<lời báo 1>|<lời báo 2>" <mã commit đủ> > $BAN_TAM/cat165-ra.txt 2>&1
```

Đã chạy thử trọn quy trình bằng đúng bộ script này ngày 2026-12-31 trên `main` ở `b3d4f170` (chưa có các nhánh trên): 1038 test đạt, selftest 36 đạt, mọi lượt chơi thử đạt, 465 file.

Script tự làm: chép cây sạch từ commit, chạy test và selftest, gom gói, quét lộ thông tin, dựng `web165/DATN-SP27/choi` và `thu-165.html`, chơi thử hơn mười lượt trên gói. Xong khi dòng cuối bắt đầu bằng `{"diaChi"` và cả file không có `RỚT`, `HẾT GIỜ`, `DỪNG`.

5. **Đo tốc độ khung** so với bản trước: `"$N" $B/khung161.mjs projects/game-moi/tools/am-thanh/edge.mjs $BAN_TAM/gom-164 $BAN_TAM/gom-165`.
6. **Ghi lời báo:** chép `$BAN_TAM/bt-165.json` đè `greybox-web/artifact/ban-tin.json`, commit "Bản 165: lời báo bản mới".
7. **Báo GDM "xong hết"** gồm: mã commit gốc gói, mã cây (dòng `cây` trong file ra), giờ gom, số test, số file (trần 512), danh sách thêm, sửa, xóa so với bản trước, đường dẫn gói `choi/`.
8. GDM đăng và báo đã lên thì chép `thu-165.html` đè file HTML trong thư mục `The Novent Demo` trên Desktop, `cmp` để chắc trùng.

| Script | Kiểm gì |
|---|---|
| `bay-hinh`, `can` | Bay, hình tải đủ, hai cần chạm |
| `luu149`, `kiem-cheat` | Bản lưu của bản trước mở được, bảng cheat |
| `loc-khi2`, `kiem750` | Cảng và Air Filter, bố cục hai cỡ màn |
| `vip-goi`, `tien-goi` | Khách VIP, tiền bay về ví |
| `moi160`, `bom161` | Người chơi mới, Oxy cạn rồi về trạm bơm |
| `k157`, `rieng`, `am-html` | Menu và giọng, gói `choi/`, tiếng trong bản một file |
| `moi163` | Xem trọn phim rồi đi tới trạm, Bỏ qua, mạng chậm, bản lưu cũ |
| `tai164` | Màn tải ở năm cỡ, đổi cỡ lúc đang tải, lúc chưa có hình. Chạy tay khi sửa `#tai` |
| `dv161`, `ghep-anh.py` | Chụp dấu chỉ về theo từng hướng, ghép nhiều ảnh thành một tờ |

Lượt nào gọi thẳng `xuatPhat` thì bỏ qua cảnh ra cửa. Hai lượt `moi160` và `bom161` bấm nút thật, đã bắt được lỗi kẹt ở Cửa khí của bản 162, đừng bỏ.

## 4. Đang dở

**Bản 164 đã lên hai link ngày 2026-12-31** (GD-221: màn tải phủ kín màn, tranh mới). Gốc gói `8c6428c2`, trên `main` là `d0b0343d` cộng `d9190519`. File HTML ở Desktop đã thay bằng bản 164. Bản 163 trước đó có phim mở đầu, gốc gói `906fbaff`.

**Nhánh:** mọi nhánh Dev đã vào `main`. Còn `gd207-mo-dau` (`8f70b54a`, khung phim cũ, bỏ được) và `luu/main-cu-2026-12-24` (bản lưu cũ, giữ). Không Dev nào còn việc chạy, mọi worktree sạch.

**Không có câu hỏi nào đang chờ Lead** ngoài việc thử trên iPhone thật và nghe tiếng trong game.

**Việc cho bản 165, chưa giao ai:**

| Việc | Ghi chú |
|---|---|
| GD-220, gộp bớt file trong gói | 164 có 499 file, trần 512. Chỉ cần làm khi thêm nhiều hình |
| GD-222, màn 16:10 còn hai dải đen mỏng ở cả game | Khung game thấp nhất là 16:9 (`src/ui/khung.mjs`), nới ra phải soát lại bố cục mọi màn |
| GD-219, chỗ xem lại phim mở đầu | Phim chỉ chiếu khi tạo thế giới mới |
| Nút Bỏ qua chưa ăn trong 0,4 giây đầu cảnh 1 | Màn chờ còn đang mờ dần |
| Hình `canh/mon` thấy từ bến chưa vào gói bến | Mạng 3G về trạm sớm còn chờ khoảng 22 giây |
| Nhãn "Về trạm", "Nhặt" trên canvas trùng nút lớn ở điện thoại | Nhỏ |

**File ngoài repo** (gói 162 tới 164 để so, nhạc gốc, mẫu giọng, video duyệt): thư mục `the-novent-luu-tru/tech-lead` trong thư mục người dùng trên máy, danh sách ở `DANH-SACH.md` trong đó. Cắt bản 165 thì chép `goi/gom-164` vào `BAN_TAM` trước.

## 5. Bẫy đã gặp

- Gõ tay đường dẫn có dấu tiếng Việt sinh ra thư mục song sinh khác Unicode. Dùng `git rev-parse --show-toplevel` hoặc đường tương đối.
- `src/ui/kieu.mjs` luôn có một dòng `.bang-hai-cot` chưa commit của phiên khác. Đừng commit kèm, đừng xóa. Một số file `art/` cũng vậy.
- `tools/gop-anh.mjs` phải chạy khi đứng ở `projects/game-moi`.
- Mã nguồn không chạy được bằng máy chủ file thường, phải gom gói bằng `artifact/gom.mjs` rồi mới chụp.
- Gom gói thử mà không kèm `--nho` thì ảnh điện thoại mất khung HUD. Đó không phải lỗi.
- Mã vẽ mới đặt ở `src/render/`. Đặt ở `src/ui/` mà viết thẳng mã màu là rớt test. Màu của vật trong cảnh thì đánh dấu `// vật cảnh` cuối dòng.
- Chỉ chạy test liên quan rồi commit dễ sót: kim neon làm rớt ba file test khác. Đổi `src/` thì chạy trọn bộ trước khi báo xong.
- GDD đổi mà chưa chạy lại `xuat-wiki.mjs` thì selftest rớt.
- Đổi cách rải map thì tăng `BAN_GAME`. Không đổi khóa lưu `novent.choi`.
- Hai Edge ẩn chạy song song thì số đo tốc độ khung sai. Đo tốc độ thì chạy một mình.
- Không quá 6 tiến trình test cùng lúc, và chỉ một phiên chạy trọn bộ mỗi lần, máy ít RAM.
- Hình ảnh chỉ đưa vào repo khi do nhóm làm, vì repo công khai.
- Bộ nạp hình trên điện thoại lấy từ gói `anh/nho`. Hình mới thiếu trong `xep-goi.json` thì bản điện thoại hỏng mà bản máy tính vẫn chạy.
- Màn đang mở làm `ctx.debug.paused` bật. Cảnh nào chạy bằng mô phỏng thì phải chạy tiếp khi cờ này bật, nếu không sẽ đứng hình.
- Hình trong gói điện thoại nhỏ hơn hình gốc. Cắt khung từ dải hình thì lấy `img.width`, không gõ cứng cỡ gốc.
- Test đọc file ngoài `projects/game-moi` thì thêm đường dẫn đó vào lệnh `git archive` ở `cong-toi.sh` và `goi-nhanh.sh`.
- `index.html` cũng bị cổng soi màu viết thẳng: màu mới khai ở dòng `:root`. Đổi file này thì chạy trọn bộ test trước khi cắt.
