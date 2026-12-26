# Đợt 43: game mượt (GD-130, 2026-12-26)

Lead: "cải thiện chất lượng Khung hình, giảm giật lag cho game, sử dụng các công nghệ và kỹ thuật để làm game mượt mà tối ưu mạnh về hiệu năng. Update artifact". Nối tiếp GD-129 (`dot42-toi-uu.md`), đứng trước mọi việc thêm nội dung. Luật chơi, style và cách hình trông ra không đổi.

## Đã biết

- **Ca của Lead là ca không có card.** Đo 2026-12-26 00:17: app Claude chạy với `--use-gl=disabled` sau ba lần sập tiến trình card, trang nào mở trong app cũng không có WebGL. Vì vậy ca không card đứng ngang hàng ca có card, và làm trước bộ vẽ WebGL.
- Phần JS vẽ mỗi khung đã nhẹ (mức 95% dưới 8 ms trên máy Lead). Cái còn làm người chơi thấy giật là khựng lúc đổi nơi (ra bến Ember 0,77 giây) và nhịp khung.
- `main.mjs` bỏ bớt khung trên màn tần số cao: 165 Hz chỉ còn 82. Máy khỏe vẫn bị giữ ở 82, nên nhìn kém mượt hơn khả năng.
- Mọi lớp cảnh, đèn, bóng, sương đều trộn bằng canvas 2D cỡ màn. `anh-sang.mjs` một mình có 27 chỗ đổi cách trộn.
- Hình giữ trên card ở dạng không nén. Hình nén kiểu card (BC7) nhỏ hơn 4 lần, nhưng chỉ WebGL dùng được.

## Đích, đo trên đúng file đóng gói

| Đo | Đích |
|---|---|
| Khung dài nhất lúc đổi nơi (Cửa khí ra bến, vào Cinder, qua sáu phòng, về trạm) | dưới 50 ms |
| Khung trễ hơn 1,5 lần nhịp màn, 10 phút chơi, có card | dưới 0,5% |
| Màn 165 Hz, card của Lead | vẽ đủ nhịp màn ở trạm và ngoài trời, nơi nào không kịp thì về nửa nhịp, không nhảy qua lại |
| Tab sau 10 phút | dưới 900 MB, phút thứ 10 không hơn phút thứ 3 quá 5% |
| Tổng hình game giữ lúc bay, ngày và đêm (GDM đổi thước đo 2026-12-26) | dưới 300 MB. Mốc chặn: tổng card của tiến trình không quá 1.000 MB |
| Không có card, 1080p | từ 45 hình mỗi giây |

## Phần A, Dev 5: hết khựng

1. Ghép map và rải lớp nền chạy trong Web Worker, hoặc chia nhỏ tối đa 4 ms mỗi khung. Bắt đầu từ lúc người chơi mở Cửa khí. Map và vị trí mảnh nền y hệt cũ trên 25 seed.
2. Mọi việc nặng lúc đổi nơi (dựng canvas phụ, viền, bản pha màu đêm, chép hình lên card) đi qua một hàng chờ chung có hạn 4 ms mỗi khung.
3. Hình nơi kế nạp trước khi qua cửa. Đo bằng cách bay thật qua cửa.
4. Rác bộ nhớ: tìm các chỗ tạo mảng và đối tượng mới mỗi khung, dùng lại vùng nhớ. Không để lượt dọn rác nào quá 8 ms.

## Phần B, Tech Lead: nhịp khung và bộ vẽ WebGL

1. Nhịp khung: vẽ đủ nhịp màn khi mức 95% thời gian vẽ dưới 60% một nhịp, không thì về nửa nhịp, đổi chậm. Cài đặt có dòng "Tốc độ khung hình": Tự động, 60, Theo màn hình. Camera và người nội suy đều ở mọi nhịp.
2. Bộ vẽ WebGL cho phần trộn: đưa nền, lớp đèn, bóng, sương, màu đêm vào shader, hình cảnh gộp lô theo tấm ghép. Viết ở thư mục mới `render/gl/`, bản canvas 2D giữ nguyên làm dự phòng khi không có WebGL.
3. Làm bến Ember trước, một cảnh thôi. So hình cạnh bản canvas (lệch tối đa 3 trên 255 ở 99% điểm ảnh) và so thời gian cả CPU lẫn card. Nhanh hơn từ 1,5 lần hoặc RAM bớt từ 30% thì làm tiếp các nơi còn lại, không thì bỏ và ghi số vì sao.
4. Khi 3 đạt: thử hình nén BC7 qua KTX2 cho bộ C2 và BEN-EMBER. Soi nét viền và dải màu bằng mắt trước khi áp cho cả bộ.
5. Hình lúc zoom xa không lấp lánh, lúc cuộn chậm không rung theo từng điểm ảnh.

## Cách làm

- Hai người không sửa chung file. `main.mjs` và `anh-sang.mjs` của Tech Lead, `anh.mjs`, `dan.mjs`, `lop.mjs`, `map/` của Dev 5. Cần sửa file của nhau thì nhắn.
- Lúc một người đo thì người kia và mọi phiên khác không chạy việc nặng.
- Đăng từng phần: A1 tới A3 cùng B1 xong là đóng bản 116 và cập nhật Artifact ngay, không chờ WebGL.

## Còn lại

### Tech Lead, dừng 2026-12-26 sau bản 116

Đã xong ở 116 (bcb6e169): B1 nhịp khung và mục "Tốc độ khung hình", nội suy sinh vật, buồng kéo, người ở Cảng và cỡ camera (`core/noi-suy.mjs`), tấm đệm cuộn cho ca không card (`render/cuon.mjs`), tự hạ độ nét (`core/tu-ha.mjs`), mở trang nhanh hơn.

Việc còn lại, theo thứ tự nên làm:

1. Khựng lúc đổi nơi khi không có card: khung dài nhất 294 ms ở Ember, 219 ms ở Cinder. Đích dưới 50 ms. Tấm đệm cuộn phải vẽ lại cả tấm ở khung đầu và mỗi khi camera đổi cỡ, chưa đo riêng phần này.
2. Bộ nhớ card, đích dưới 600 MB. Số của 116 ở bảng dưới.
3. Màn Xưởng, danh sách nâng cấp bên trái (`src/ui/man/xuong.mjs:39`) còn hiện hình dụng cụ cũ. Dùng hình mới cùng cách với `hinhHaiBac`. Ảnh lỗi: `art/C/20-vu-khi/bac-2/trong-game-xuong-toan.png` (Art Lead).
4. Màn Cài đặt: đã tự chọn Chất lượng hình thì không có cách quay về mức tự động, vì phím R cũng tính là tự chọn (`chatTay` trong `data/cai-dat.mjs`).
5. B3 phần lớp sáng tĩnh trong `anh-sang.mjs`: chưa làm. Có card thì phần này đã nhẹ, đo trước rồi mới quyết.
6. Chưa thử trên laptop dùng card tích hợp. Chưa đo thời gian mở Artifact thật: 4,0 giây là mạng giả lập 20 Mbit trên máy này.
7. Vũ khí 3D bậc 2 trên tay, vách C6 của Art.
8. Tải lại trang thẳng vào C5 khi không có card: tối 1.149 tới 1.494 ms ở bản 120, 1.050 tới 1.112 ms ở bản 119, mốc 1.000 ms. Có card 180 tới 362 ms. Chỉ gặp khi mở bằng `?map=cinder`, chơi thật thì tải lại giữa chuyến là về trạm (`choiTiep`). GDM chấp nhận cho 120.

Thước bộ nhớ chung: `tools/do-bo-nho.mjs ngay|dem`, đường bay GDM chốt 2026-12-26, chừng 5 phút một lượt, chạy hai lượt cùng lúc được. Đích: hình game giữ dưới 300 MB, card không quá 1.000 MB. Bản 119:

| MB | Ngày | Đêm |
|---|---|---|
| Hình game giữ, cao nhất lúc bay | 241 | 249 |
| Card, cao nhất lúc bay | 725 | 773 |
| Hình game giữ, về trạm một phút | 107 | 107 |

Bay nhanh gấp mười (hệ số 0,1) thì lên tới 510 MB, vì hình cũ chưa tới giờ thả. Đó không phải cách người chơi bay.

Bẫy khi đo:

- Edge ẩn tự bóp nhịp còn 30 rồi 1 khung mỗi giây, hoặc coi trang là bị che. Bật `Emulation.setFocusEmulationEnabled` và thêm `--disable-gpu-vsync --disable-frame-rate-limit`.
- Nhịp khung thật chỉ đo được bằng cửa sổ Edge hiện, thêm `--guest --disable-sync` để hộp đồng bộ tài khoản không che trang. Máy Lead: 144 hình mỗi giây. Số nhịp đo ở Edge ẩn không dùng để kết luận.
- App Claude mất card thì mọi trang trong app không có WebGL. Xem dòng lệnh của tiến trình gpu-process: `--use-gl=disabled --gpu-recent-crash-count=3`.
- Đổi model, bộ đồ hay dáng đi thì chụp lại hình 2D dự phòng: `tools/nhan-vat-3d/chup-2d.mjs`, rồi chạy `tools/nhan-vat-3d/kiem-du-phong.mjs`.

Bộ nhớ của 116 trên file đóng gói, có card, MB (`PrivatePageCount`). Đo ở hơn 300 khung mỗi giây nên rác dồn nhanh hơn chơi thật:

| Lúc | Tab | Tiến trình card |
|---|---|---|
| Trong trạm | 480 tới 600 | 530 tới 830 |
| Bay Ember | 570 tới 1.040 | 1.470 tới 1.620 |
| Về trạm sau Ember, chưa dọn rác | 650 tới 1.400 | 1.390 tới 1.540 |
| Về trạm sau Ember, ép dọn rác | 296 | 1.275 |
| Sau thêm một vòng Cinder, chưa dọn rác | 1.854 | 1.209 |
| Bản 114 sau Ember, cách đo cũ | 774 | 2.150 |

- Tab không rò rỉ sau Ember: dọn rác xong còn 296 MB. Chưa ép dọn sau Cinder nên chưa khẳng định cho Cinder.
- Việc nên làm: giảm rác mỗi khung và mỗi lần giải nén hình để tab không phình tới 1,8 GB trước khi trình duyệt dọn. Bộ nhớ card còn gấp hơn hai lần đích 600 MB, về trạm không thả bớt.

### B2, B3: bộ vẽ WebGL - BỎ (đo 2026-12-26, HEAD 617f0a0e)

Một lượt trang đo ở bến Ember, Edge ẩn, 1080p, RTX 5060 Ti. Cây làm việc lúc đó có sửa chưa commit của phiên khác ở `render.mjs`, `nong.mjs`. Phần thử (`src/render/gl/`, `test/gl.test.mjs`) đã xóa, lấy lại từ 15e21e54.

Trần: khung nhanh tối đa bao nhiêu lần nếu bỏ hẳn một phần. Ngưỡng làm tiếp 1,5.

| Bỏ hẳn | Độ nét 1 | Độ nét 0,5 |
|---|---|---|
| Cả khung đủ (ms) | 1,78 | 2,09 |
| Phép trộn (`bo-tron`) | 0,95 lần | 1,01 lần |
| Lớp đèn (`tat-den`) | 1,02 lần | 1,34 lần |
| Mọi `drawImage` lên khung chính (`bo-ve`) | 0,86 lần | 1,14 lần |

- Không phần nào đạt 1,5 lần: khung tốn chủ yếu ở CPU ngoài `drawImage` (1,67 trên 1,78 ms). Dừng ở đây.
- Riêng phép trộn: 2D 0,14 và 0,23 ms, GL 0,14 và 0,15 ms. Lệch không quá 3/255 ở 99,99% điểm ảnh, ảnh giống nhưng không đáng.
- Bộ nhớ: chưa đo. Phần thử chỉ thay phép trộn, không bỏ canvas nào và thêm texture, nên không thể bớt 30% (suy luận).
- "Khung trống" đo ra 17,4 ms vì không có gì vẽ. Các mục có vẽ chạy 0,14 tới 2 ms nên rAF không bị khóa nhịp màn, lượt đo dùng được.

### Phần A (Dev 5, dừng 2026-12-26)

A1 tới A3 ở `f603a3b3`, camera gồng sức ở `d930524a`, cả hai trong bản 116. `07e04e8b` nạp trước hình lớp sâu và vỏ tàu quanh Cinder, dành cho 117, 600 phép đạt trên bản sạch.

Khung dài nhất trên đúng gói 120 (`2a91e699`), ms, đích 50. Đo 13:20 tới 13:35 ngày 2026-12-26: Edge ẩn, trang không bị ẩn lần nào, nhịp đặt 12 ms, hai lượt, mỗi lượt mở game mới rồi bay hai chuyến. Không phiên nào mở Edge hay chạy test lúc đo.

| Lúc | Có card, chuyến 1 | Có card, chuyến 2 | Không card, chuyến 1 | Không card, chuyến 2 |
|---|---|---|---|---|
| Ra bến Ember | 64, 69 | 38, 31 | 133, 123 | 65, 51 |
| Bến tới cửa Cinder | 43, 40 | 42, 43 | 84, 83 | 72, 61 |
| Vào Cinder | 27, 20 | 21, 22 | 25, 22 | 24, 26 |
| Qua sáu phòng | 40, 31 | 36, 37 | 44, 42 | 35, 36 |
| Ra lại ngoài | 86, 116 | 33, 35 | 95, 98 | 90, 92 |
| Về trạm | 24, 22 | 49, 50 | 22, 23 | 26, 26 |

Mỗi ô ghi hai lượt. Dòng Ra bến tính cả lúc màn còn tối.

Cập nhật sau `fb1d8fbd` (dành cho 120): đã xong phần cắt hình thành mảnh, thả hình khi đổi nơi, xếp thứ tự giải nén. Đi sáu phòng Cinder 20 lượt mỗi ca, 54.474 khung, thiếu sàn 0 (đếm ngay trước khi gộp với phần của Tech Lead, bản gộp chạy lại 10 lượt cũng 0). Chơi năm chuyến liền không thấy tab rò rỉ.

Việc còn lại, theo thứ tự:
Đã sửa ở `0f8b3e79` (bản cập nhật của 122). Nguyên nhân, ghi bằng tracing trên gói 120:
- Ra lại ngoài, có card: trong Cinder không gọi phuNap nên lúc ra lại nó tưởng chưa đổi map, bỏ màn tối và vẽ cả cảnh trong một khung.
- Ra lại ngoài và tới cửa Cinder, không card: hình vật rời lớn (ENV-18_v2, ENV-18_v4) bị giải nén lúc vẽ, viền của nó vẽ chồng 8 lần cả tấm, hơn 40 ms một hình.
- Ra bến: đọc màu nóc ngược từ card 36 tới 70 ms (giờ tính một lần lúc còn trong trạm, vẫn là đọc từ card), tranh nền bản đồ nhỏ 2928x1820 giải nén 21 ms, tấm đệm cuộn bắt đầu lại từ dải đầu vì camera trôi trong màn tối.

Số cuối, áng chừng (Lead 2026-12-26: không cần đo kỹ thêm). Có card đo trên mã gần cuối. Không card đo trên mã cuối lúc phiên khác đang chạy Edge:

| Lúc | Có card, chuyến 1 | Có card, chuyến 2 | Không card, chuyến 1 | Không card, chuyến 2 |
|---|---|---|---|---|
| Ra bến Ember | 43 | 33 | 65 | 37 |
| Bến tới cửa Cinder | 31 | 42 | 77 | 63 |
| Ra lại ngoài | 47 | 31 | 38 | 42 |

Tech Lead đo ra bến trên gói mới bằng `do-ra-ben.mjs`: có card 28 tới 35 ms, không card 33 ms lúc sáng màn, trước là 67 tới 83. Số 65 ở bảng tính cả màn tối.

Đợt 51 (dành cho 125):
- `95d8145c`: bóp CPU 4 lần vẫn 0 khung thiếu sàn ở cả hai ca, trước là 10 tới 62 khung. Hình sàn có hàng riêng lúc giải nén và lúc chép, sàn mọi phòng Cinder giữ suốt lúc ở trong đó.
- `1ef27be8`: tới cửa Cinder khi không card, thời gian CPU của khung nặng nhất 47 và 55 ms, trước là 70 và 92 (so xen kẽ hai lượt). Giải nén chuyển sang Worker, tấm đệm lớp sâu dựng dần ở phía sau, đá lớn giữ sẵn bản đúng cỡ màn (lệch nửa điểm ảnh).
- Từ Cinder ra ngoài, một lượt áng chừng: có card 34 và 38 ms. Không card lần đầu 50 tới 58, lần sau 34 tới 47, bằng bản trước.

1. Không card còn quanh mốc 50 ở ra lại ngoài lần đầu và ra bến chuyến đầu.
2. Bộ nhớ hình lên 280 MB ngày, 287 đêm (đo tới hết khu Xa), trước là 241 và 249 ở bản 119. Nguồn lớn nhất là viền của hình lớn, 60 tới 68 MB: viền nặng bằng chính hình đó. Hướng: giữ viền ở dạng chỉ có mép.
3. Bẫy khi đo: máy bận thì giờ đồng hồ phồng gấp rưỡi. So bằng `tdur` (giờ CPU của luồng chính) trong tracing, chạy xen kẽ bản cũ và mới.
4. Lát dài nhất khi ghép map là 5 tới 8 ms lúc máy rảnh, có lúc 19 ms, chưa đạt hạn 4 ms.
5. GD-131: chưa so thời gian khung có và không có phóng camera, ràng buộc là không chậm hơn 1 ms.

Bẫy: đừng xin giải nén trước hình vật rời trong lúc bay. Có card thì số khung vẽ được tụt từ khoảng 6.600 còn 750 trong cùng một lượt đo. Chỉ xin lúc màn còn tối.

Công cụ đo ở thư mục ghi chú chung, `dev5-do`. Đo ở nhịp thật (`NHIP=12`): thả hết nhịp thì việc của card dồn lại, sinh cú khựng giả tới 0,3 giây.
