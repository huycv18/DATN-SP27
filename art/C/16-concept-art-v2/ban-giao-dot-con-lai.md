# Bàn giao các đợt còn lại của bộ Concept Art v2 (2026-12-24)

> **Art Lead đang làm (laptop G15, nhánh `claude-g15`, từ 2026-12-24).** Đang ở phần 1: sửa hình đã có, bắt đầu từ phòng C6. Muốn nhận phần nào thì hỏi Art Lead trước để khỏi trùng. Việc và thứ tự: `../../projects/the-novent/brief-art-39-concept-v2-phan-1.md`.

**Đợt 1 và 2 artist đã duyệt và có trên `main`. Lead duyệt đợt 1 kèm danh sách sửa, đợt 2 chờ Lead xem. Còn ba đợt chưa ai nhận.** File này đủ để người hoặc phiên khác làm tiếp mà không cần lịch sử chat.

| Đợt | Việc | Vẽ mới | Chờ gì |
|---|---|---|---|
| 3 | Sửa đợt 1 theo Lead (làm trước), trang web tổng hợp | Ít | Mặt thường của Niamh chờ artist đồng ý |
| 4 | Scrapmaw và trạng thái Driftlife, Cảng và buồng ngủ đông, dáng nhân vật, UI và poster | Có | Riêng logo và nền poster chờ artist chọn |
| 5 | Sửa lỗi nhỏ trước khi làm asset | Ít | Vài chỗ chờ Lead chốt GDD |

Chia đợt như trên là đề xuất của phiên điều hành, artist đổi được.

## Đọc trước

1. `ke-hoach.md` cùng thư mục: nguồn nào quyết việc gì, luật chung, danh sách đợt 1 và 2.
2. `../15-style-citizen-sleeper/style-chung.md`: cách vẽ đã chốt.
3. Bốn hình nhân vật trong `../05-nhan-vat/style-citizen-sleeper/`: `viet-ngoai-d5-mau.png`, `niamh-ngoai-d10.png`, `viet-trong-d5-mau.png`, `niamh-trong-d6-mau.png`. Không đổi mặt, dáng, trang phục, màu.
4. `projects/game-moi/ban-giao/art/sua-concept-art-v2-dot-1.md` (gốc repo): danh sách sửa của Lead. File này thắng bản bàn giao khi hai bên khác nhau.
5. `ghi-chu.md` trong thư mục của phần mình: prompt, cách dựng lại, lỗi còn lại.

## Đã xong, dùng làm mốc

| Thư mục | Tờ đã duyệt |
|---|---|
| `nhan-vat/` | `turnaround-viet.png`, `turnaround-niamh.png`, `do-tram-hai-nguoi.png`, `bieu-cam-hai-nguoi.png` |
| `tram/` | `01-dang-vo-v1.png`, `02-buong-ngu-dong-v1.png`, `03-so-do-ember-v1.png`, `04-cat-mai-v2.png` |
| `trang-bi/` | `to-trang-bi-1920x1080.png` |
| `driftlife/` | `to-1-bon-driftlife.png`, `to-2-dang-bao-don.png`, `to-3-scrapmaw.png` |
| `ember-canh/` | `sf2-ember-hong-v1.png`, `sf3-ember-da-sua-v1.png`, `so-sanh-sf2-sf3.png` |
| `vanh-dai/` | `sf1-vanh-dai-ngoai.png`, `to-k20-cac-lop.png`, `to-skitter-ray-truoc-sau.png` |
| `cinder-trong/` | `cinder-ba-khu.png`, `c1-cua-khi.png`, `c3-ngu-dong.png`, `c6-khoang-may.png` |
| `icon-vat-pham/` | `to-k19-icon-1920x1080.png`, `to-k19-quy-tac-1920x1080.png`, `to-k04-vat-ke-chuyen-1920x1080.png` |

## Đợt 3A: sửa đợt 1 theo danh sách của Lead

| Tờ | Sửa gì | Mức |
|---|---|---|
| `tram/04-cat-mai-v2.png` | Tắt đèn ba buồng ngủ đông đóng, chỉ buồng mở còn sáng. Soát cả `ember-canh/` vì vẽ theo tờ này | **Trước khi sản xuất** |
| `tram/04-cat-mai-v2.png` | Xưởng, Khoang neo, Liên lạc hỏng rõ hơn mà vẫn chừa lối đi. Cảng: Van làm mát, Fabricator, Máy nén ba dáng khác hẳn, quầy ba chỗ. Liên lạc thêm quầy Shop | Nên |
| `driftlife/to-3-scrapmaw.png` | Pha 2 đổi thân đỏ về tím xám như pha 1. Thêm tờ bố cục phòng 16 x 12 u, vị trí neo theo danh sách của Lead | Nên |
| `driftlife/to-1-bon-driftlife.png`, `to-2-dang-bao-don.png` | Lúc bình thường: bỏ đèn vàng, càng đỏ của Sting Krill và mắt đỏ của Arc Eel. Skitter Ray có đầu và mắt rõ ở một phía | Nên |
| `nhan-vat/bieu-cam-hai-nguoi.png` | Mặt thường của Niamh: mày hơi nhíu. **Artist đã chốt mày ngang, phải hỏi artist trước khi sửa** | Nên |
| `tram/01-dang-vo-v1.png` | Đèn xác Cinder từ xanh lục sang hổ phách hoặc trắng | Nhỏ |
| `nhan-vat/turnaround-viet.png`, `turnaround-niamh.png` | Ghi "Việt 1,0 u" và "Niamh 0,80 u" lên tờ | Nhỏ |
| `trang-bi/gp_plasma_tether.png` | GDM đề xuất bỏ bình kính trên lưng súng, artist chọn | Nhỏ |

Ưu tiên sửa bằng code. Đổi màu, tắt đèn, thêm chữ không cần lượt sinh ảnh. Sửa Skitter Ray thì sửa luôn bản sáng `vanh-dai/skitter-ray-sang.png`, đây là bản đang dùng.

## Đợt 3B: trang web tổng hợp

Dựng khung trang được ngay, tờ nào ở 3A sửa xong thì thay ảnh.

| Mục | Nội dung |
|---|---|
| Mục tiêu | Một trang xem được cả bộ v2, theo khung của `../../web/index.html` |
| Phần trong trang | Style, Nhân vật, Trạm, Trang bị, Driftlife và Scrapmaw (năm phần của trang cũ), thêm Cảnh, Bên trong Cinder, Icon và vật kể chuyện |
| Ảnh | Đúng các tờ ở bảng trên. Nén bằng `../../web/build.py`: thêm đường dẫn vào danh sách `DUYET`, ảnh ra `web/img/` |
| Ghi vào | `../../web/concept-art-v2.html`, file mới. Giữ nguyên `index.html` và `tong-hop.html` |
| Xong khi | Mở được không cần mạng, không ảnh nào hỏng, đọc được ở 1920x1080 và 1280x720, mỗi ảnh có nhãn "Ảnh AI, concept" |

Đưa trang lên mạng phải hỏi artist trước.

## Đợt 4: vẽ nốt, bốn phần chạy độc lập

### 4A. Cảng và buồng ngủ đông (ghi vào `tram/`)

| Tờ | Phải có | Vì sao vẽ lại |
|---|---|---|
| Phòng Cảng, KH07 | 3 dock xếp chữ U, đối diện Fabricator và khu bảo trì, lối đi chung ở giữa (LOCKED D-TRADE-22) | `../15-style-citizen-sleeper/boi-canh/05-cang-v2-1920.png` xếp 3 cửa neo thẳng hàng |
| Buồng ngủ đông, KH01 | Buồng nằm ngang như `tram/02-buong-ngu-dong-v1.png` và `tram/04-cat-mai-v2.png`, có khu hồi sức | `boi-canh/01-buong-ngu-dong-v4-1920.png` để buồng dựng đứng |

Hình khối vách và ánh sáng lấy theo `ember-canh/sf3-ember-da-sua-v1.png`. Luật ở `projects/game-moi/gdd/he-thong/tram-va-cang.md`. Kích thước phòng GDD chưa chốt (TBD-20, TBD-24), ghi là đề xuất.

### 4B. Scrapmaw và Driftlife (ghi vào `driftlife/`), làm trước trong đợt 4

| Dáng | Phải có |
|---|---|
| Pha 1, neo rạn và neo đứt | Nhìn là biết neo nào còn, neo nào sắp vỡ. Boss không có thanh HP nên đây là cách duy nhất để đọc trận |
| Pha 1, quét xúc tu | Nón 120 độ, tầm 4 u quanh tổ |
| Chuyển pha | Neo thứ ba vỡ, con vật rời tổ |
| Pha 2, vỏ ngực đóng | Lớp vỏ che kín lõi yếu. Đặt cạnh dáng mở ngực đã có thì thấy ngay lúc nào bắn được |
| Pha 2, báo trước lao húc | Thu mình lấy đà 1 giây, màu báo đòn theo `combat-driftlife.md` mục 7 |
| Pha 2, đang lao | Lao thẳng 5 u, ngực vẫn đóng |
| Lõi vỡ | Con vật bị hạ |

Các dáng pha 2 phải cùng một con với `scrapmaw-pha2-v1-1.png`: 4 xúc tu móc, 2 vòng răng, lõi lam băng, nhưng thân tím xám theo 3A. Lõi của phòng là vật khác, không nối dây vào nó (LOCKED D-GDD-07). Luật trận ở `projects/game-moi/gdd/he-thong/combat-driftlife.md`, luật 66 tới 72.

Sau Scrapmaw, Lead cần trạng thái của cả bốn loài Driftlife: cảnh giác, tê liệt, bị bắt, chết, ba mức thương tích.

Nếu còn lượt: tờ tô đen pha 1 đang là một khối, cho xúc tu neo dài và căng hơn.

### 4C. Dáng nhân vật (ghi vào `nhan-vat/`)

| Dáng | Phải có |
|---|---|
| Niamh bước đi | Đồ trong trạm, giữ eo, hông, tóc đuôi ngựa như hình chốt |
| Việt và Niamh cầm trang bị | Nắm thật trong tay, đồ ngoài không gian. Rifle cầm hai tay. Tờ trang bị đang ghép món vào bàn tay mở |
| Biểu cảm đau, sợ và ngạt, mệt, ngạc nhiên | Cả hai người, nối vào `nhan-vat/bieu-cam-hai-nguoi.png`. Lead cần cho MVP |
| Biến thể bộ đồ bậc 0 và 1, trang bị cấp 2 | Làm cuối, theo `ho-so-nhan-vat.md` và `vat-pham.md` |

Dáng bay đã có ở `vanh-dai/bay-v1-1.png`, dùng lại, không vẽ mới.

### 4D. UI và poster (ghi vào `../15-style-citizen-sleeper/ui/` và `poster/`)

Khung UI chưa được artist duyệt. Bốn màn còn dùng hình tạm:

| Màn | Đổi |
|---|---|
| HUD | Việt sang `viet-ngoai-d5-mau.png`. Nền `../15-style-citizen-sleeper/map/01-ember-mooring-1920.png` |
| Menu | Việt và Niamh sang cặp đã chốt. Nền dùng `vanh-dai/sf1-vanh-dai-ngoai.png` hoặc vẽ key art |
| Hồ sơ | Niamh sang `niamh-ngoai-d10.png`. Sửa ký hiệu: Việt ▽, Jonas ○, Mei □, Niamh ◇ (hình cũ để Việt hình tròn, Jonas tam giác) |
| Hộp thoại | Nền sang `../15-style-citizen-sleeper/boi-canh/03-xuong-v2-1920.png`. Ingrid là hình 12-10, **chưa có thiết kế theo style mới**, phải vẽ và xin duyệt |

`ui/dung_ui_cs.py` không chạy ngay từ bản clone: nó còn trỏ tới 8 file không có trong git. Đổi sang các hình ở bảng trên là đủ. Logo lấy từ `poster/logo-moi-goc.png`, thay cho `poster/logo.py`. Mặt Mei và Jonas là nhân vật Sau MVP, để ô trống.

Poster `poster/poster-14d-cs-tim.png` và `-am.png` chỉ có cánh tay của Việt, vẽ theo bản tạm `d1`. Soát ống tay, găng, sọc cam theo `viet-ngoai-d5-mau.png`, lệch mới sửa. Script dựng poster chỉ còn ở kho lưu trữ trên máy artist.

## Đợt 5: lỗi nhỏ, sửa trước khi làm asset

| Chỗ | Lỗi | Khi nào cần |
|---|---|---|
| `ember-canh/` | Hai người còn hơi giống dán lên, dáng đứng nhìn ngang trong khi phòng nhìn từ trên xuống | Khi có dáng ở 4C |
| `cinder-trong/` | Cửa C7 và D2 chưa khác nhau rõ. Lối ra C1, C3 chưa có khung cửa. Dáng bay nhìn ngang | Trước khi dựng map Cinder |
| `vanh-dai/` | Kit chỉ có 4 mảnh nên lặp. Lớp rộng đúng 1920x1080, chưa dư mép cho parallax | Trước khi đưa nền vào Unity |
| `icon-vat-pham/` | Ở 48 px khó đếm 2 và 3 vạch độ hiếm. Bình Oxy và Buồng ngủ đông dễ lẫn khi bỏ màu | Khi ghép lên HUD thật |
| `driftlife/` | Màu lam băng chưa so với màu slot 2 `#1FB5D6`, chưa thử mù màu | Trước khi vẽ sprite |

Danh sách đủ nằm ở mục lỗi trong từng `ghi-chu.md`.

## Chờ người quyết

| Việc | Ai | Đề xuất |
|---|---|---|
| Mặt thường của Niamh: artist chốt mày ngang, Lead và GDD theo mày hơi nhíu | Artist, rồi báo Lead | Mày hơi nhíu, vì khớp bốn hình đã chốt |
| Đợt 2 dùng làm chuẩn được chưa | Lead xem | Duyệt |
| Logo pop art: mẫu 1, 2 hay 3, và cỡ chấm (`../12-nhan-dien/logo/popart/to-popart-cham-nho.png`) | Artist | Chưa có |
| Nền poster tím hay ấm | Artist | Chưa có |
| Tranh Vành đai ngoài nhiều đổ nát hơn luật map mới | Lead xem | Giữ, vì là tranh minh họa, không phải map chơi |
| Cách chia 6 nhóm icon, ký hiệu độ hiếm, dấu manh mối | Lead, GDD chưa có | Theo `icon-vat-pham/ghi-chu.md` |
| Cỡ Việt trong trạm | Đã chốt | Lead 2026-12-24: 108 px ở cả trong trạm và ngoài không gian |
| Vài dòng trong `../../production/BACKLOG.md` còn trỏ cặp nhân vật cũ (ART-36, 37, 38) | Lead | Sửa theo mục "Đã thống nhất với Lead" ở `../../README.md` |

## Cách làm và cổng duyệt

1. Sinh ảnh bằng `../_gen/gen_concept.py` (GPT qua Codex CLI). Mỗi tờ tối đa 4 lượt, cả máy tối đa 2 lượt cùng lúc. Hết quota thì dừng.
2. Chữ, nhãn, số đặt bằng code. Nhãn ghi "Ảnh AI, concept, chưa duyệt" cho tới khi artist duyệt.
3. Mỗi phần chỉ ghi vào thư mục của mình, xong thì cập nhật `ghi-chu.md`.
4. Artist duyệt rồi mới commit. Ghi quyết định vào `../../production/DECISIONS.md`, đánh dấu phần đã xong ngay trong file này.
5. Repo công khai: không đưa vào tranh, ảnh, font của bên khác. Bản thử và log để trên máy.
6. Không sửa GDD ở `projects/game-moi/`, chỗ lệch thì ghi ra.

Đã thử ngày 2026-12-24 trên bản sạch lấy từ git: script ghép tờ của cả tám thư mục chạy được. Riêng tờ dáng vỏ (`tram/to1.py`) chưa thử, vì cần hai ảnh trung gian phải tạo lại bằng `chung.can_mau`. Các bước sinh ảnh bằng GPT không chạy lại.
