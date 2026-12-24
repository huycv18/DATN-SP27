# ART-53: hình tạm từ concept cho Demo web

Art Lead giao 2026-12-24. Lead chốt "Dùng tạm concept": hình concept đã duyệt được tách nền, gắn vào Demo web. **Chỉ cho Demo web,** chưa phải asset cuối. Luật vẽ PhotoCraft, VectorCraft cho asset thật giữ nguyên. Làm trên `main`.

Đọc trước: `../projects/game-moi/ban-giao/greybox-web/demo-web.md`, `../projects/game-moi/ban-giao/art/quy-cach-nap-hinh.md`, `../projects/game-moi/greybox-web/KIEN-TRUC.md` mục "Gắn ảnh thử".

## Chia nhóm

| Nhóm | Đợt | Gồm | Nguồn, trong `C/16-concept-art-v2/` |
|---|---|---|---|
| A | D1 | Vỏ trạm Ember nhìn từ ngoài, cửa khí, sàn bến, cọc neo. Vỏ Station Cinder, cửa sáng, đèn nháy hai trạng thái | `map-ngoai/kit/ember-*`, `cinder-*`, `tram/01-ember-v2.png` |
| B | D2 | 46 icon, bảy dụng cụ, năm điểm khai thác (nguyên, nứt 1, nứt 2, vỡ), hai hòm Seed SLV-111, SLV-112 | `icon-vat-pham/`, `trang-bi/` |
| C | D2 | Bốn Driftlife: trôi, cảnh giác, bỏ chạy, báo đòn, tê liệt, chết | `driftlife/trang-thai/`, chỉ đọc |
| D | D3 | Bảy khu Cinder, Scrapmaw hai pha, khoang Ember hỏng và đã sửa, cảng, chân dung bốn người | Chưa làm, chờ Tech Lead chốt cách ghép phòng |

## Luật

1. **Không sinh ảnh mới.** Thiếu trạng thái, góc hay lớp nào thì ghi vào danh sách thiếu và báo, không tự vẽ thêm.
2. Lấy từ file nền trong hoặc file `gen/` gốc khi có, đừng cắt từ tờ trình đã có chữ và nền. Cần tách nền thì dùng skill `/tach-nen-icon`.
3. **Chỉ đọc** `driftlife/`, `nguoi/`, `nhan-vat/`. Kể cả script và ghi chú trong đó. Script tách của mình đặt ở `C/17-demo-web/`. Nhánh khác có bản mới thì chạy lại script là ra hình mới.
4. Repo công khai: không đưa tranh gốc của artist hay ảnh tham chiếu bên ngoài vào.
5. Mép sạch, không viền sáng, không lẹm. Soi trên nền tối của game và trên nền sáng, ở cỡ thật.
6. Không chữ, không bóng đổ, không quầng sáng trong ảnh. Đèn sáng tắt thì tách thành lớp hoặc trạng thái.
7. Mỗi trạng thái một hình tĩnh, cùng tâm và cùng tỉ lệ, đổi trạng thái không bị giật chỗ.

## Quy cách tạm, Tech Lead có thể đổi

- WebP nền trong. Vật trên map dưới 2 u: 216 px mỗi u. Vật to: 108. Icon 128 x 128.
- Tên theo mã GDD: `RES-101.webp`, `SLV-102_n1.webp`, `DL-G01_alert.webp`, `ENV-18_a.webp`.
- Đặt ở `../projects/game-moi/greybox-web/anh/tam-concept/<nhóm>/`.
- Mỗi nhóm một file `khai-bao-<nhóm>.json` có `file`, `pxPerU`, `anchorUp`, `base`, `state`, `nguon`. Tech Lead gộp vào `bang-anh.json`.
- Mỗi hình một dòng trong `greybox-web/anh/DANH-SACH.md`: mã, file, nguồn, "tạm, từ concept AI". Chỉ sửa mục của nhóm mình.
- Dung lượng: nhóm A dưới 1 MB, B dưới 1,5 MB, C dưới 1,5 MB. Cả Demo 12 MB.

## Giao

Hình, file khai báo, script, và một tờ `C/17-demo-web/to-kiem-<nhóm>.png` 1920x1080: mọi hình ở cỡ thật trên nền game, cạnh Việt 1 u. Kèm danh sách thiếu và bảng dung lượng. Không sửa code trong `greybox-web/src/`. Không commit.

**Camera xa hơn, bản thử 2026-12-24:** Lead muốn camera xa hơn một chút. Bản web thử khung 6,5, 1 u còn khoảng 83 px ở 1080p, trước là 108. Cỡ file xuất không đổi. Tờ kiểm thêm một hàng ở 83 px mỗi u và soi độ đọc được ở cỡ đó. Tờ concept giữ nguyên tới khi Lead chốt số.

**Quy cách đã chốt** (Tech Lead, 2026-12-24): đầu file `../projects/game-moi/greybox-web/anh/DANH-SACH.md`. Thay mọi chỗ ghi "tạm" ở trên. Cỡ xuất là 108 px mỗi u cho mọi hình.
