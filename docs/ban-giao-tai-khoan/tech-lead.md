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

Không có Dev 6. Phiên mới tạo Dev theo nhu cầu, không cần dựng đủ năm.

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
bash $B/cat.sh 162 161 "<lời báo 1>|<lời báo 2>" <mã commit đủ> > $BAN_TAM/cat162-ra.txt 2>&1
```

Đã chạy thử trọn quy trình bằng đúng bộ script này ngày 2026-12-31 trên `main` ở `b3d4f170` (chưa có các nhánh trên): 1038 test đạt, selftest 36 đạt, mọi lượt chơi thử đạt, 465 file.

Script tự làm: chép cây sạch từ commit, chạy test và selftest, gom gói, quét lộ thông tin, dựng `web162/DATN-SP27/choi` và `thu-162.html`, chơi thử hơn mười lượt trên gói. Xong khi dòng cuối bắt đầu bằng `{"diaChi"` và cả file không có `RỚT`, `HẾT GIỜ`, `DỪNG`.

5. **Đo tốc độ khung** so với bản trước: `"$N" $B/khung161.mjs projects/game-moi/tools/am-thanh/edge.mjs $BAN_TAM/gom-161 $BAN_TAM/gom-162`.
6. **Ghi lời báo:** chép `$BAN_TAM/bt-162.json` đè `greybox-web/artifact/ban-tin.json`, commit "Bản 162: lời báo bản mới".
7. **Báo GDM "xong hết"** gồm: mã commit gốc gói, mã cây (dòng `cây` trong file ra), giờ gom, số test, số file (trần 512), danh sách thêm, sửa, xóa so với bản trước, đường dẫn gói `choi/`.
8. GDM đăng và báo đã lên thì chép `thu-162.html` đè file HTML trong thư mục `The Novent Demo` trên Desktop, `cmp` để chắc trùng.

| Script | Kiểm gì |
|---|---|
| `bay-hinh`, `can` | Bay, hình tải đủ, hai cần chạm |
| `luu149`, `kiem-cheat` | Bản lưu của bản trước mở được, bảng cheat |
| `loc-khi2`, `kiem750` | Cảng và Air Filter, bố cục hai cỡ màn |
| `vip-goi`, `tien-goi` | Khách VIP, tiền bay về ví |
| `moi160`, `bom161` | Người chơi mới, Oxy cạn rồi về trạm bơm |
| `k157`, `rieng`, `am-html` | Menu và giọng, gói `choi/`, tiếng trong bản một file |
| `dv161`, `ghep-anh.py` | Chụp dấu chỉ về theo từng hướng, ghép nhiều ảnh thành một tờ |

Các lượt chơi viết cho bản 161. Bản 162 có cửa tròn, chuyển cảnh và màn loading, nên lượt nào chờ theo giây sau khi ra hoặc về trạm có thể phải sửa thời gian chờ.

## 4. Đang dở

Bản 161 đang ở hai link. Bản 162 chưa cắt, chờ Lead cho ghép. Câu đang hỏi Lead, nguyên văn:

> Bạn có đồng ý cho tôi ghép ba nhánh `gd216-nap-truoc`, `gd217-xoay-nguoi` và `gd212-hinh` vào `main` trên máy này, không push, để ra bản 162 không? Nhắn "Ghép đi" hoặc "Khoan đã".

**Các nhánh dưới đây đã đẩy lên GitHub ngày 2026-12-31 để lưu, chưa ghép.** Tên worktree xem bằng `git worktree list`.

| Nhánh | Commit | Làm gì | Còn thiếu |
|---|---|---|---|
| `gd208-chuyen-canh` | `d55e5f2b` | Cửa tròn trên sàn, đèn dẫn, cảnh ra vào (GD-208). Gồm `gd208-cua-tron` | Không ghép riêng: có hai lỗi đứng hình, sửa ở `gd216-loading` |
| `gd216-loading` | `03969cfa` | Màn loading ra và về trạm, gồm cả nhánh trên. 1055 test đạt | Chưa thử máy thật |
| `gd216-nap-truoc` | `91f35aa1` | Gồm `gd216-loading`, thêm tải gói bến trước: mạng 3G đi ra ngay còn chờ 35 giây (trước 165). 1058 test đạt. Đây là nhánh ghép cho 162 | Giọng, tiếng và người 3D tải sau hình bến khi mạng chậm. Hình `canh/mon` thấy từ bến chưa vào gói bến. Chưa thử máy thật |
| `gd217-xoay-nguoi` | `01646dd3` | Hết vắt chéo chân trong trạm, tách từ `gd208-chuyen-canh`. 1059 test đạt | Chưa ai xem chạy liền |
| `gd212-hinh` | `11da1133` | Bỏ neo: chữ và hình (GD-212), gồm `gd212-chu`. 1033 test đạt | Không |
| `gd212-giong` | `846d641b` | Chỉ một sửa ở công cụ đọc `doc_vieneu.py`, không có file tiếng. Không vào 162, đi cùng phim qua `gd207-giong` | Không |
| `gd207-mo-dau` | `8f70b54a` | Khung chiếu phim cũ, hình tạm | Bỏ khi `gd207-phim` xong |
| `gd207-phim` | `3c6eabe3` | Phim mở đầu tám cảnh cho bản 163, tắt sau một cờ. Đủ sáu câu giọng, phụ đề theo chiều cao màn, hai bản nhạc A và B. 1061 test đạt. Bật thử: `?phim=1` rồi tạo thế giới mới. Đổi bản nhạc ở `BAN` trong `src/data/phim-mo-dau.mjs` | Lead chọn A hay B. Còi, ù tai, giai điệu còn là tiếng tự tạo, link thay ở `am-thanh/goc/cc0/NGUON.md`. Hình `neo-xa.webp` chép sau khi ghép `gd212-hinh`. Chưa thử tay cầm |
| `gd207-giong` | `7c74ef5d` | Sáu câu lời phim (đã có trong `gd207-phim`) và ba câu Ember mới cho GD-218 | Trường `giay` trong `src/data/thoai.mjs`: VO_EMB_08 2,0, VO_EMB_15 1,2, VO_EMB_16 4,0. Chưa ai nghe |
| `gd218-bo-ham` | `656ded28` | Đổi "vòi hãm" thành "bộ hãm" trong tài liệu, strings, thoại. Bản 163 | Gộp cùng `gd207-giong`. Bỏ phần intro.k cũ, lấy sáu câu ở `gd207-phim` |

Các nhánh `gd...` khác đã vào `main` hết.

**Đã ở `main`, chờ vào 162:** GD-162 (HUD điện thoại, bảng tên khu một dòng), GD-213 (kim chỉ hướng neon), GD-214 (bỏ vòng chân), GD-215 (không còn Driftlife trong 40 u quanh cửa).

**Sau khi Lead cho ghép:** ghép theo thứ tự `gd212-hinh`, `gd216-nap-truoc`, `gd217-xoay-nguoi`. Dựng lại bảng hình, hình `BEN-EMBER-rong` (`python -B -X utf8 art/C/20-boi-canh/keo_ben.py`), bộ hình nhẹ và wiki. GDM cần ảnh 750x260 mật độ 3: cửa đóng, đang mở, người chìm, KH04 trước và sau khi sửa. Chữ, hình, giọng bỏ neo phải cùng một bản. Phim không vào 162.

**Bản 163:** phim mở đầu. Yêu cầu của Lead: không có chữ trong hình, phụ đề và giọng chọn theo khóa và ngôn ngữ, câu dài thì giữ cảnh thêm. GDM trình Lead bản chạy thử trước khi bật. Kèm hai hình tàu mẹ mới: `art/C/48-tau-me-dia/ngu-dong-xa.webp` đè `anh/splash/`, `art/C/49-bo-neo/xuat/neo-xa.webp` đè `anh/ui/tranh/`.

**Chờ Lead:** thử trên iPhone thật, nghe hai câu `am-thanh/goc/giong/VO_EMB_15.wav` và `VO_EMB_16.wav`.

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
