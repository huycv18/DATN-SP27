# Phần D bước 1: bốn con quái, bản 2 - 2026-12-24

**Ảnh AI (GPT), concept. Người dùng duyệt tờ bản 2 ngày 2026-12-24 ("duyệt tờ quái, làm tiếp các trạng thái còn lại"). Phải khai báo nếu dùng trong game.** Bước 1 không sinh ảnh mới, không đè hình đã duyệt.

Người dùng chốt: "bản lúc bình thường là bản 2 còn khi tấn công sẽ là bản 1 nhưng là thêm tư thế của quái đang vào thế tấn công".

Sau đó người dùng đổi màu đòn: "lao ra nên là đỏ. và phóng điện màu tím hoặc xanh tím." **Khác GDD mục 7 (vàng đòn hẹp, đỏ đòn vùng) là chủ ý của người dùng. GDD chưa sửa.**

## Còn dùng

| File | Là gì |
|---|---|
| `dang-bon-loai-v2.png` | Tờ trình 1920x1080: lúc thường, lúc tấn công, hồi, tô đen, cỡ thật trên trời tối và xác tàu |
| `v2/*-thuong.png` | 4 dáng lúc thường, nền trong suốt |
| `v2/arc-eel-{bao-lao-can,lao-can,bao-phong-dien,hoi}.png`, `v2/sting-krill-{bao-lao-chich,lao-chich,hoi}.png` | Dáng tấn công và hồi, nền trong suốt |
| `v2/arc-eel-bao-phong-dien-vung.png`, `v2/arc-eel-phong-dien.png` | Dáng cuộn vòng kèm vòng vùng đòn và tia. Vòng vẽ thu nhỏ, trong game bán kính 2,5 u |
| `thu_mau.py` | Thử hai sắc phóng điện, in số đo |
| `dang_v2.py` | Dựng lại: `python -X utf8 dang_v2.py` (đứng ở thư mục này) |

## Đã bỏ (giữ để tra, không dùng làm mẫu, không dùng cho bước 2)

`dang-bon-loai.png`, `driftmoth.png`, `sting-krill.png`, `skitter-ray.png`, `arc-eel.png` (ngoài thư mục `v2/`), `driftmoth-v1-1.png`, `driftmoth-v2-1.png`, `sting-krill-v1-1.png`, `skitter-ray-v1-1.png`, `prompt-*.txt`, `ref/`, `cu.py`, `ref.py`, `dang.py`. Đây là bản 1, lấy nhầm gốc từ `../trang-thai/`.

## Nguồn

| Dáng | Ảnh cỡ gốc | Màu |
|---|---|---|
| Driftmoth thường | `C/15-style-citizen-sleeper/quai/driftmoth.png` | Như tờ 1 |
| Skitter Ray thường | `../../vanh-dai/skitter-ray-sang.png`, bỏ 2 chấm gốc đuôi | `#6B9AD4` như tờ 1 |
| Sting Krill thường | `quai/sting-krill.png` | Như tờ 1: thân sáng, không đèn vàng, không càng đỏ |
| Arc Eel thường | `../arc-eel-bac.png` | Như tờ 1: vạch bạc, mắt lam băng |
| Arc Eel tấn công, hồi | `../eel-bao-don-v1-1.png` | Dáng tờ 2, đổi màu đòn. Hồi về màu thường |
| Sting Krill tấn công, hồi | `../krill-bao-don-v1-1.png` | Dáng tờ 2, càng và râu đỏ, đèn nhỏ giữ vàng. Hồi tắt đèn |

## Màu đòn

| Đòn | Màu | Dùng cho |
|---|---|---|
| Lao cắn, lao chích | `#F75A46`, đỏ lấy từ vòng ở tờ 2 | Đầu, mào, vạch của Arc Eel. Càng và râu của Sting Krill |
| Phóng điện | `#B066FF` | Thân Arc Eel, vòng vùng đòn, tia (lõi trắng). Mắt vẫn đỏ |

Thử hai sắc phóng điện ở cỡ thật. Nền lấy trung vị: trời tối `#0F1431`, ống tím `#5C37AA`. Tương phản WCAG, khoảng cách màu Lab (càng lớn càng khó lẫn).

| Số đo | `#8070FF` | `#B066FF` (chọn) |
|---|---|---|
| Vòng và tia: trời, ống tím | 4,9 và 2,2 | 5,3 và 2,4 |
| Thân: trời, ống tím | 3,8 và 1,7 | 4,2 và 1,9 |
| Cách vòng tê liệt `#B7A8E0` | 53 | 58 |
| Cách luồng bắt `#5C92FF` | 29 | 43 |
| Cách ống tím | 26 | 30 |

## Sửa bằng code

- Đổi màu đòn trên ảnh gốc (`doi_mau`). Vòng vùng đòn và tia vẽ bằng code (`phong_dien`).
- **Mắt đỏ viền sáng cho 3 dáng tấn công của Arc Eel.** Tờ 2 vẽ mắt trắng vàng, câu chốt là mắt đỏ. Viền sáng để mắt không chìm trên đầu đỏ.
- Tách nền giữ mép mềm của ảnh gốc. Riêng `arc-eel-thuong` gọt thêm tua sáng quanh mào.
- Arc Eel tấn công co theo dáng lao cắn duỗi thẳng bằng 2 u (GDD). Vì vậy đầu to hơn dáng thường.
- Sting Krill tấn công co theo dáng lao chích bằng cạnh dài của dáng thường.
- Hàng cỡ thật: chỉ Sting Krill có viền sáng 1 px như tờ 1.

## Còn lỗi

- Sting Krill ở cỡ thật phân biệt yếu nhất: cả con chỉ 30 đến 56 px, nhận ra lúc sắp đánh nhờ mảng càng đỏ và đèn vàng, mắt thường dễ sót khi cả bầy đang bay. Chưa thử động.
- Dáng gập chữ C nhỏ hơn dáng thường rõ rệt (30x42 px).
- Skitter Ray còn thấy vết vá tròn mờ ở gốc đuôi khi phóng to cỡ gốc (chỗ bỏ 2 chấm). Cỡ thật không thấy.
- Driftmoth và Sting Krill lúc thường vẫn là bản cũ: ở cỡ thật không thấy mắt và râu. Câu chốt chọn bản này nên không sửa.
- Phóng điện trên ống tím vẫn yếu (thân 1,9, vòng 2,4). Nhận ra nhờ lõi trắng của tia và dáng cuộn vòng.
- Thân Sting Krill tím hồng sẵn, gần màu phóng điện. Hai loài khác hẳn dáng và cỡ, chưa thử khi đứng chung.
- Tia là đường gấp khúc đều, mới để định màu và vị trí. Hiệu ứng thật làm ở khâu motion.
- Chưa đo tương phản cho các dáng còn lại của bản 2.
- Các dáng cảnh giác, bỏ chạy, tê liệt, bị bắt, chết ở `../trang-thai/` còn theo dáng khác, để bước 2.

# Phần D bước 2: các trạng thái còn lại - 2026-12-24

**Ảnh AI (GPT), concept, chưa duyệt. Phải khai báo nếu dùng trong game.**

## Giao

| File | Là gì |
|---|---|
| `trang-thai-arc-eel.png`, `trang-thai-sting-krill.png`, `trang-thai-skitter-ray.png`, `trang-thai-driftmoth.png` | 1920x1080: đủ trạng thái, tô đen, cỡ thật trên trời tối và xác tàu |
| `muc-thuong-tich.png` | Ba mức thương tích trên dáng đã duyệt |
| `v2/<loài>-<trạng thái>.png` | Dáng mới, nền trong suốt |
| `v2/*-loi-trang.png`, `v2/sting-krill-bao-lao-chich-dau-huong.png` | Phóng điện thêm lõi trắng mép tối, Krill báo đòn thêm viền sáng và dấu hướng lao. Bản đã duyệt giữ nguyên |
| `trang_thai.py`, `thuong_tich.py` | Dựng lại: `python -X utf8 trang_thai.py` rồi `python -X utf8 thuong_tich.py` |

## Lượt sinh và nguồn

Mỗi loài 1 lượt, không lượt nào bỏ. Gốc là ảnh trong `v2/`, không dùng dáng ở `../trang-thai/`.

| Ảnh sinh | Gốc | Lời sinh |
|---|---|---|
| `tt-arc-eel-v1-1.png` | `v2/arc-eel-thuong`, `v2/arc-eel-hoi` | `prompt-tt-arc-eel.txt` |
| `tt-driftmoth-v1-1.png` | `v2/driftmoth-thuong` | `prompt-tt-driftmoth.txt` |
| `tt-skitter-ray-v1-1.png` | `v2/skitter-ray-thuong` | `prompt-tt-skitter-ray.txt` |
| `tt-sting-krill-v1-1.png` | `v2/sting-krill-thuong`, `v2/sting-krill-hoi` | `prompt-tt-sting-krill.txt` |

Làm bằng code, không sinh: mẫu chết (cắt dáng đã duyệt, làm xám, kèm icon SMP-111 đến 114 đã duyệt), vòng tê liệt, vòng tiến độ, luồng bắt, vùng phóng điện, viền và dấu hướng của Krill, vết nứt. Màu dáng sinh được kéo về đúng trung vị màu thân của dáng đã duyệt.

## Tê liệt và phóng điện

Đặt cạnh nhau ở cỡ thật trên tờ Arc Eel: không lẫn. Tê liệt là một vòng mảnh không nền, thân giữ màu thường. Phóng điện là vùng đặc có tia, thân tím.

## Còn lỗi

- Sting Krill ở cỡ thật (30 đến 56 px) vẫn khó đọc trên ống tím ở mọi trạng thái trừ lúc báo đòn. Hiệu ứng viền và dấu hướng chỉ giúp lúc báo.
- Dấu hướng lao của Krill to gần bằng thân. Cố ý để thấy được, cần xem khi cả bầy 8 con cùng báo.
- Skitter Ray và Driftmoth ở dáng sinh mới co theo mắt và thân, cỡ giữa các dáng ước bằng mắt, sai vài px.
- Vết nứt trên Krill và Driftmoth vẫn dày khi phóng to. Ở cỡ thật đọc được là thân xỉn nhiều hơn là từng vết.
- Hàng tô đen của Arc Eel bỏ vòng và tia, chỉ còn thân.
- Vùng phóng điện vẽ thu nhỏ, trong game bán kính 2,5 u.
- Chưa thử động, chưa đo tương phản cho các dáng mới.

# Phần D bước 2, bản 2: chết giữ nguyên thân, Arc Eel đổi dáng ra đòn - 2026-12-24

**Ảnh AI (GPT), concept, chưa duyệt. Phải khai báo nếu dùng trong game.** Thắng mục bước 2 ở trên khi khác nhau.

## Giao

| File | Là gì |
|---|---|
| `trang-thai-{driftmoth,skitter-ray,sting-krill,arc-eel}-v2.png` | Bốn tờ trạng thái |
| `muc-thuong-tich-v2.png` | Ba mức: thân rũ, màu xỉn, vết nứt mảnh, nhịp 100%, 80%, 55% (đề xuất, chưa thử) |
| `v2/*-b2.png` | Dáng mới, nền trong suốt. 34 ảnh có sẵn trong `v2/` không đổi (đã so md5) |
| `khung_b2.py`, `trang_thai_v2.py`, `thuong_tich_v2.py` | Khung dáng phẳng, ghép tờ trạng thái, ghép tờ thương tích |

## Lượt sinh

| Loài | Lượt | Dùng | Vì sao sửa |
|---|---|---|---|
| Driftmoth | 2 | `b2-driftmoth-v2-1` | Lượt 1 râu mất đầu mũi tên |
| Skitter Ray | 2 | `v1` cho tê liệt và bị bắt, `v2` cho chết | Lượt 1 dáng chết cong như tê liệt, do khung dựng sai |
| Sting Krill | 2 | `b2-sting-krill-v2-1` | Lượt 1 càng mất khe kẹp, cửa sổ thành hình tròn, do khung dựng sai |
| Arc Eel | 1 | `b2-arc-eel-v1-1` (chết, thân duỗi phóng điện, đuôi cuộn) | |

Làm bằng code: tê liệt Arc Eel (sóng của dáng hồi cũ, biên độ 1,6 lần), lò xo điện và tia, đường mép vùng trúng đòn, khay mẫu, thân rũ, màu xỉn, vết nứt. Hồi của Arc Eel dùng thẳng `v2/arc-eel-thuong.png`. Ray tê liệt tô bỏ chùm mỏ neo vẽ thừa.

## Icon mẫu chết SMP-111 đến 114 so với dáng chết mới

| Icon | Trong hộp | So dáng mới |
|---|---|---|
| SMP-111 Driftmoth | Cánh xòe như thường | **Trái**: dáng mới gấp đôi cánh |
| SMP-112 Skitter Ray | Cuộn tròn, đuôi quấn | **Trái**: dáng mới trải phẳng, cánh rũ |
| SMP-113 Sting Krill | Duỗi thẳng, cánh dựng | Lệch nhẹ: dáng mới cong, càng và chân ôm bụng, cánh rũ |
| SMP-114 Arc Eel | Cuộn, mắt nhắm | Lệch nhẹ: dáng mới duỗi sóng chùng |

Chưa vẽ lại icon.

## Còn lỗi

- Arc Eel báo trước lao cắn: đầu sinh lại theo đầu đã duyệt, cùng nét nhưng không phải đúng từng pixel.
- Arc Eel tê liệt và chết cùng là dáng sóng. Phân biệt bằng biên độ (tê liệt cao gắt, chết thấp chùng), màu và vòng.
- Đường mép vùng trúng đòn vẽ răng cưa nhỏ để không lẫn với vòng tê liệt, và vẫn vẽ thu nhỏ (trong game bán kính 2,5 u).
- Arc Eel phóng điện duỗi thẳng nên trong ô đầu nhỏ hơn các trạng thái khác.
- Hồi giống hệt bình thường, người chơi khó biết lúc nên đánh. Cần tín hiệu ở khâu hiệu ứng nếu muốn.
- Sting Krill cỡ thật vẫn khó đọc trên ống tím. Dáng chết nhạt nên càng chìm.
- Chưa thử động, chưa đo tương phản cho các dáng mới.

## Tờ mức thương tích sửa lần 2 - 2026-12-24

Chỉ bằng code trong `thuong_tich_v2.py`, không sinh ảnh.

- Arc Eel: mào ép về chân mào (còn 55% rồi 24%), đầu gục 20 rồi 40 độ quanh cổ, độ cong thân còn 84% rồi 66% (uốn theo đường giữa thân, giữ nguyên bề dày). Vây là lớp cứng, không uốn. Trong tờ có thêm bản tô đen cạnh mỗi mức.
- Vết nứt: mảnh đi khoảng một nửa, thuôn hai đầu, chạy song song mép thân, gặp chỗ quẹo gắt thì dừng.
- Còn lỗi: ở mức Nặng, mào ép mỏng nên đường khâu và dấu chữ thập trên mào mất nét. Phóng to thấy mép thân Arc Eel đã uốn hơi gợn ở vài chỗ. Cỡ thật vết nứt gần như không thấy, mức thương tích đọc nhờ dáng và màu. Đây là biến dạng ảnh để chốt ý, asset cuối nên rig xương.

## Bản 3: Skitter Ray và Driftmoth chết - 2026-12-24

Ảnh AI, concept, chưa duyệt. Tờ: `trang-thai-{skitter-ray,driftmoth}-v3.png`, dáng ở `v2/*-b3.png`. Bản 2 giữ nguyên. Nhãn tờ Sting Krill và Arc Eel đổi thành duyệt 2026-12-24.

- Khung Ray uốn từ `v2/skitter-ray-thuong.png` (`khung_b3.py`). Sinh: Ray 2 lượt (`v1` tê liệt và chết, `v2` bị bắt), Driftmoth 1 lượt. Gốc đuôi ô bị bắt nối bằng code (`noi_duoi.py`), phóng to còn thấy một mấu nhỏ ở chỗ nối.
- Icon SMP-111, 112 vẫn là dáng cũ. Mức thương tích bản 3 chưa làm.

## Ray viền sáng và mức thương tích bản 3 - 2026-12-24

Toàn bộ bằng code, không sinh ảnh.

- Driftmoth v3 đã duyệt. Hộp mẫu vẽ lại theo dáng cánh chập (`v2/ic_smp111_mau_chet.png`), thư mục icon không đổi.
- Ray v3 (chưa duyệt): viền sáng 1 px và vạch trắng rõ hơn ở các dáng còn sống. Tương phản mép trên trời tối 3,8 lên 14,6, cả thân 6,3 lên 6,5 (`so-ray-truoc-sau.png`). Đuôi ô Bị bắt nối lại, phóng 3 lần còn một gợn nhỏ.
- `muc-thuong-tich-v3.png` (chưa duyệt, `thuong_tich_v3.py`): rách cánh, gãy càng và vỡ mai, vết dao. Đã soi tô đen. Vết cắt của Arc Eel đọc trên tô đen kém hơn ba con kia. Ở cỡ thật vết của Krill rất nhỏ.
- Còn lỗi: mép rách vẽ răng cưa đều, hơi giống cắt giấy. SMP-112 vẫn là dáng cũ.

## Mức thương tích bản 3, vết thương bằng ảnh sinh - 2026-12-24

Ảnh AI, concept, chưa duyệt. Thay đoạn mô tả vết thương bằng code ở mục trên.

- Khung: hai dáng rũ Rạn, Nặng từ `khung_tt.py`. Ảnh: `tt-{moth,ray,eel}-v1-1.png` (1 lượt mỗi con), `tt-krill-v2-1.png` (2 lượt, lượt 1 vỡ nhầm ở cánh và có nét như tia chớp). `thuong_tich_v3.py` cắt, làm xỉn và ghép, thêm hàng tô đen.
- Còn lỗi: ở cỡ thật lỗ thủng của Ray, Driftmoth và mảng mai vỡ của Krill rất nhỏ. Càng gãy lủng lẳng mức Rạn của Krill đọc hơi giống càng duỗi xuống.

## Đổi màu đòn theo bên main - 2026-12-24

`trang-thai-{sting-krill,arc-eel}-v3.png`, bản v2 giữ nguyên. Chỉ tô lại bằng code (`mau_don_v3.py`). Vàng `#E5A62E`, đỏ `#E0483C` (`luat-style-sinh-vat.md`).

- Sting Krill lao chích sang vàng. Arc Eel phóng điện sang đỏ.
- Cần xem: Arc Eel Lao cắn (thẳng 5 u, đòn hẹp) đã đổi sang vàng. Hai tờ v3 duyệt 2026-12-24.
- Driftmoth, Skitter Ray không có ô nào dùng màu đòn.
- `luat-style-sinh-vat.md` dòng 54, 75 còn ghi Sting Krill chuyển đỏ khi tấn công.
