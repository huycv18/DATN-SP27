# 4. Wireframe có chú thích

Dùng khi một màn đã có spec ([3-spec-man-va-hud.md](3-spec-man-va-hud.md)) hoặc kế hoạch anchor ([1-brief-va-anchor.md](1-brief-va-anchor.md)) và cần một bản cấu trúc để Dev, QA, Huy cùng chỉ vào một số. Cần bấm thử luồng giữa nhiều màn thì xem mục "Wireframe HTML xám" ở cuối.

**Kết luận:** mỗi màn một file SVG chép từ kit, mỗi phần tử được khoanh, đánh số, kéo leader ra lề tới một nhãn ngắn. Mô tả đầy đủ nằm ở bảng chú thích đi kèm, không nhồi vào hình. Kiểm bằng `validate_wireframe.py` tới PASS, rồi mở ra soi mắt một lần.

Wireframe là cấu trúc. Nó không phải art, không quyết màu hay chất liệu. Lớp nhìn thấy đi ở [5-mockup-va-so-anh.md](5-mockup-va-so-anh.md).

## Chỗ lưu

| File | Đường dẫn |
|---|---|
| Wireframe | `projects/<slug>/ux/wireframe/<man>.svg` |
| Bảng chú thích | `projects/<slug>/ux/wireframe/<man>.md`, theo [templates/chu-thich-wireframe.md](../templates/chu-thich-wireframe.md) |
| Màn nhiều trạng thái | Thêm file theo trạng thái: `hud.svg`, `hud-boss.svg` |

Trong file `.md`, nhúng SVG dạng file: `![HUD](hud.svg)`. Không dán thẳng thẻ `<svg>` vào markdown: GitHub lọc bỏ SVG inline nên class CSS không chạy và hình không hiện.

## Hợp đồng tọa độ của kit

Số đọc từ `templates/wireframe-kit.svg` và `scripts/validate_wireframe.py` (**Đã đo**, 23/11/2026):

| Phần | Giá trị |
|---|---|
| viewBox | `0 0 1760 820` |
| Khung màn 16:9 | `x=200 y=50 w=1280 h=720`, tức 1920x1080 nhân 2/3 |
| Lề trái | x 0-190. Nhãn đặt ở `translate(10, y)`, chữ bắt đầu ở x=44 |
| Lề phải | x 1490-1760. Nhãn đặt ở `translate(1490, y)`, chữ bắt đầu ở x=1524, còn 236 px |
| Validator coi là lề | Nhãn có x < 200 là trái, x > 1480 là phải; nằm giữa là lỗi |
| Nền | `rect` 1760x820 màu `#0b0f1a`, phải là phần tử vẽ đầu tiên |

Đổi tọa độ màn thật (1920x1080) sang SVG: `x_svg = 200 + x × 2/3`, `y_svg = 50 + y × 2/3`. Ví dụ nút ở (1680, 60) trên màn thật nằm ở (1320, 90) trong SVG.

**Độ dài nhãn.** Validator ước bề rộng chữ ở 18 px: ký tự Latin 0.55 em (khoảng 9.9 px), ký tự CJK và Hangul 1 em (18 px). Bản gốc tính nhầm chữ tiếng Việt dựng sẵn ("ế", "ệ", "ỹ", dải U+1E00-1EFF) rộng như CJK; bản của studio đã sửa để tính như Latin. Thử thật ở lề phải sau khi sửa (Đã đo, 23/11/2026):

| Nhãn | Số ký tự | Kết quả |
|---|---|---|
| Thanh máu boss | 14 | PASS |
| Ô kỹ năng và tối thượng | 23 | PASS |
| Thanh kinh nghiệm toàn màn | 26 | FAIL, tràn lề phải |

Giữ nhãn lề phải tối đa khoảng 22 ký tự, lề trái khoảng 14 ký tự. Validator **không** kiểm nhãn lề trái tràn vào khung, phải soi mắt. Nhãn dài thì rút gọn, chuyển chi tiết sang bảng chú thích.

**Ultrawide và Steam Deck.** Kit chỉ có khung 16:9 và validator cố định mép phải khung ở x=1480. Vẽ wireframe ở 16:9; hành vi ở 21:9, 32:9 và 16:10 ghi trong bảng chú thích theo luật neo ở [6-so-nen-tang-pc.md](6-so-nen-tang-pc.md). Cần hình riêng cho ultrawide thì vẽ khung mới và soi mắt, vì validator sẽ báo sai lề.

## Năm mảnh dùng lại

Mỗi phần tử là một nhóm `<g id="cN">`, chép từ kit:

1. **Vùng:** `rect class="region"` cho panel, thanh, khu, cụm; `circle class="regionC"` cho một điểm (một icon, một nút, một chấm).
2. **Badge số** đặt trên vùng: `<g transform="translate(X,Y)"><circle r="15" class="badge"/><text class="badgeT">N</text></g>`.
3. **Leader** đúng 4 điểm: ngang ra khỏi vùng, dọc trong kênh lề, ngang tới nhãn. `points="MEP_X,Y KENH_X,Y KENH_X,NHAN_Y LE_X,NHAN_Y"`.
4. **Nhãn lề:** badge, tên ngắn (`callTb`), một dòng meta vị trí và điều kiện (`callT`), ví dụ "trên trái, luôn hiện".
5. **Zone** (tùy chọn, vẽ trước): khối mờ `class="zone"` để wireframe đọc như màn thật trước khi chú thích đè lên.

Kit đã đổi nhãn mẫu sang tiếng Việt (HUD trong trận: đồng hồ, thanh máu boss, ô kỹ năng). Khi chép kit cho một màn: thay nhãn mẫu bằng phần tử thật, viết lại tiêu đề (ví dụ `HUD trong trận, 16:9, 1920x1080`), xóa comment hướng dẫn tiếng Anh nếu không cần.

## Luật callout

| Luật | Giá trị | Validator kiểm |
|---|---|---|
| Số callout mỗi khung | Tối đa 10, nên 8-10. Nhiều hơn thì tách sơ đồ | Có |
| Đánh số | 1..N liên tục, theo thứ tự đọc: trên xuống, rồi trái sang | Có (liên tục) |
| Mỗi số xuất hiện | Đúng 2 lần: trên vùng và ở nhãn | Có |
| Leader | Đúng 4 điểm, ngang -> dọc -> ngang | Có |
| Leader cắt nhau | Không được | Có |
| Cân lề | Mỗi lề tối đa 6 nhãn, lệch trái phải tối đa 2 | Có |
| Nhãn tràn khỏi canvas | Không được | Có, chỉ lề phải |
| Khoảng cách dọc giữa hai nhãn | Ít nhất 44 px | Không, soi mắt |
| Cỡ chữ | Ít nhất 16 px; badge r 13-15 | Không |
| Nhãn đặt ở lề gần phần tử nhất | | Không |

**Bẫy hay gặp:**
- **Leader băng qua giữa màn chơi.** Phần tử ở giữa (thanh boss, combo quanh nhân vật) không ra lề được nếu không vắt ngang vùng trống. Tách sang sơ đồ thứ hai, ví dụ `hud-boss.svg`.
- **Chung một kênh dọc.** Mọi leader trái đi qua x=150 thì đoạn ngang của cái này đè lên trục dọc của cái kia. Lệch kênh 150 / 158 / 166, hoặc xếp sao cho hàng nhãn không rơi vào khoảng y của trục bên cạnh.
- **Quét x=60 bên trái.** Đoạn ngang cuối của nhãn trái chạy từ kênh tới x khoảng 60, quét cả dải đó ở cao độ nhãn. Kênh dọc của callout khác nằm trong dải và trùm cao độ đó sẽ cắt. Sửa: đưa nhãn lên trên hoặc xuống dưới cao độ thoát của cái kia, hoặc dời kênh. Lề phải tương tự, về phía x=1530.
- **Dồn hết một lề.** Lỗi bản nháp đầu hay gặp nhất. Đẩy callout ít quan trọng sang lề kia, chấp nhận leader dài hơn một chút.

**Hình phải khớp lời.** Spec nói "đồng hồ ở giữa trên, thanh boss chiếm chỗ đó khi đánh boss" thì hai phần tử phải nằm cùng một dải x ở giữa trên. Hình vẽ đồng hồ ở góc mà lời vẫn hứa "chiếm chỗ" là tự mâu thuẫn. Sửa một bên, hoặc ghi rõ đây là lệch có chủ ý, theo quy ước nào, bù lại bằng gì.

**Mã bất biến.** Số badge là số chạy. Bảng chú thích mang mã bất biến: chữ in hoa theo vùng, số, biến thể chữ thường (`A1`, `D7`, `K4b`). Mã không đổi qua các bản vẽ lại; phần tử bỏ đi thì mã nghỉ hẳn; phần tử mới thêm ở cuối. Nhờ vậy Dev và QA lần được một phần tử qua nhiều phiên bản.

## Kiểm

Chạy từ thư mục skill:

```
python -X utf8 -I scripts/validate_wireframe.py projects/<slug>/ux/wireframe/hud.svg [file khác ...]
```

Script chỉ cần thư viện chuẩn, kiểm hết mọi file rồi mới thoát; mã thoát 0 khi tất cả PASS, 1 khi có FAIL, 2 khi không truyền file. Kết quả mẫu (**Đã đo**, 23/11/2026):

```
# kit nguyên bản
PASS templates/wireframe-kit.svg  (3 callouts, 1L/2R)

# kit sửa leader số 2 cho vắt xuống y=700
FAIL x.svg  (3 callouts, 1L/2R)
   - two leader segments cross near (1300.0, 100.0)
```

Sửa hết FAIL. Sau đó soi mắt một lần: mở file SVG trong Browser pane (`navigate` tới `file:///D:/.../hud.svg`, không cần dev server), xem leader có cắt nhau, nhãn có bị cắt hay đè, khoảng cách nhãn đủ 44 px chưa, hình có khớp lời chưa. Validator không đọc được bảng chú thích, nên đối chiếu tay mỗi số badge với một dòng trong bảng.

Báo kết quả: dòng PASS hoặc FAIL của script, và một câu về những gì soi mắt chưa xem.

## Bảng chú thích

Bảng là nơi chứa spec thật của hình. Cột tối thiểu: số badge, mã, phần tử, vị trí, hiện khi, hành vi, trạng thái, ghi chú. Khuôn đầy đủ kèm bảng trạng thái và bảng input: [templates/chu-thich-wireframe.md](../templates/chu-thich-wireframe.md).

- **Hành vi** viết kiểm được: "khi máu dưới 25% thì viền nháy, trong 120 ms", không viết "báo nguy rõ ràng".
- Số trong bảng hoặc trích `so-hien-hanh.md`, hoặc gắn `[CHỜ CHỐT]` và trỏ tới `de-xuat/`. Số tự nghĩ ra không được trông như số đã chốt.
- Tên field, event của game chỉ ghi khi chép được từ GDD. Thứ GDD chưa có thì ghi ở cột ghi chú là "UI đề xuất, GDD chưa có", không bịa tên handler.
- Thêm một sơ đồ ASCII nhỏ ở đầu file `.md` nếu muốn người đọc lướt nhanh. Nó không thay SVG.

## Wireframe HTML xám

Dùng khi cần bấm thử: luồng nhiều màn nối nhau, đường focus bằng tay cầm và bàn phím, modal chồng modal, rebind. SVG không bấm được, HTML xám thì được.

- Một file `projects/<slug>/ux/wireframe/<luong>.html`, không thư viện ngoài.
- Khung cố định 1920x1080, co theo cửa sổ bằng `transform: scale()` để giữ đúng tỉ lệ.
- Chỉ 3-4 sắc xám. Một màu duy nhất dành cho focus, để thấy ngay focus đang ở đâu.
- Nội dung thật, như mockup: tên item thật, số ở độ rộng lớn nhất.
- Mỗi phần tử có badge số trùng với bảng chú thích của màn đó.
- Bấm được bằng chuột, phím mũi tên, Enter, Esc; tay cầm qua Gamepad API nếu luồng cần. Luật focus theo [6-so-nen-tang-pc.md](6-so-nen-tang-pc.md).
- Mở trực tiếp bằng `file:///`. Cần server thì dùng cổng riêng, tránh 5173, 8080, 8765; dừng theo PID và kiểm cổng trống trước khi báo đã dừng.

HTML xám không thay SVG có chú thích: Dev vẫn cần hình có số và bảng. Luồng đã bấm thử ổn thì vẽ SVG cho từng màn.
