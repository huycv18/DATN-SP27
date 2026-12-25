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

Bẫy khi đo:

- Edge ẩn tự bóp nhịp còn 30 rồi 1 khung mỗi giây, hoặc coi trang là bị che. Bật `Emulation.setFocusEmulationEnabled` và thêm `--disable-gpu-vsync --disable-frame-rate-limit`.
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

### B2, B3: bộ vẽ WebGL (Dev 1, dừng 2026-12-26)

Đã có phần thử trộn đèn một lượt shader (`greybox-web/src/render/gl/`, `test/gl.test.mjs`), chưa nối vào game. Test và cú pháp đạt. **Chưa đo, trang đo chưa chạy lần nào** trên trình duyệt.

Mở trang đo (máy phải trống): chạy `phuc-vu.mjs`, mở Edge với `--disable-gpu-vsync --disable-frame-rate-limit` và `Emulation.setFocusEmulationEnabled`, vào `http://127.0.0.1:8797/greybox-web/src/render/gl/thu.html`. Trang tự thêm `?do-toc-do=1`, nạp hình 20 giây rồi đo ở độ nét 1 và 0,5. Số cuối ở `window.ketQua`, lỗi ở `window.ketQua.loi`.

| Số trên trang | Ngưỡng |
|---|---|
| Khung trống | Gần 16,7 hay 6 ms là còn khóa nhịp màn, bỏ cả lượt đo |
| Lệch không quá 3/255 | Dưới 99% điểm ảnh: đổi phóng bản đồ sang bicubic rồi đo lại, vẫn dưới thì bỏ |
| Cả khung, `bo-tron`, `tat-den`, `bo-ve` | Đây là trần: nhanh tối đa bao nhiêu nếu bỏ hẳn phép trộn, lớp đèn, mọi `drawImage` lên khung chính. Phần nào trần dưới 1,5 lần thì không đưa phần đó lên shader |
| Trộn `gl-chep-canh` so với `2d` | Trần đạt mà GL không nhanh hơn thì bỏ |
| Kết luận cả đợt | Làm tiếp khi nhanh hơn từ 1,5 lần (CPU cộng card) hoặc RAM bớt từ 30%, không thì bỏ và ghi số |

Trang chưa đo RAM. Đường canvas 2D giữ nguyên làm chính trong mọi trường hợp.

### Phần A (Dev 5, dừng 2026-12-26)

A1 tới A3 ở `f603a3b3`, camera gồng sức ở `d930524a`, cả hai trong bản 116. `07e04e8b` nạp trước hình lớp sâu và vỏ tàu quanh Cinder, dành cho 117, 600 phép đạt trên bản sạch.

Khung dài nhất khi có card, nhịp khoảng 72 khung mỗi giây. Đo trên `d930524a` cộng `07e04e8b`, chưa có phần sửa `setSize` của Tech Lead ở `bcb6e169`. Số tạm: máy chưa yên, trang có một lần bị ẩn.

| Lúc | ms | Mốc 50 ms |
|---|---|---|
| Ra bến Ember | 113 | Chưa đạt |
| Bay từ bến tới cửa Cinder | 60 | Chưa đạt |
| Vào Cinder, qua các phòng | 17 | Đạt |
| Ra lại ngoài | 29 | Đạt |

Việc còn lại, theo thứ tự:
1. Không có card: lấy hồ sơ cú khựng 0,3 giây lúc ra bến và 0,2 giây lúc vào Cinder.
2. Đo lại bảng trên lúc máy yên, cả hai ca, trên bản đã có sửa `setSize`.
3. Lát dài nhất khi ghép map là 5 tới 8 ms lúc máy rảnh, có lúc 19 ms, chưa đạt hạn 4 ms.
4. Vào Cinder và sang C2 còn hình chưa kịp nạp, lâu nhất 0,2 giây, mắt chưa thấy nháy.
5. A4: rác bộ nhớ, chưa bắt đầu.
6. GD-131: chưa so thời gian khung có và không có phóng camera, ràng buộc là không chậm hơn 1 ms.
7. Cắt chỗ trống của hình: C2 bớt 49%, bến Ember 18%. Code cất ở thư mục ghi chú chung, `dev5-cat-hinh`, dùng khi bộ vẽ WebGL không đạt.

Công cụ đo ở thư mục ghi chú chung, `dev5-do`. Đo ở nhịp thật (`NHIP=12`): thả hết nhịp thì việc của card dồn lại, sinh cú khựng giả tới 0,3 giây.
