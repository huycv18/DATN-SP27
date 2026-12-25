# Vũ khí mới: việc cho Tech Lead (GD-116)

Dáng Lead đã chốt 25/12 (`art/C/20-vu-khi/hai-tay-v1.png`). Mọi số dưới đây là PROPOSED. Luật ở `gdd/he-thong/combat-driftlife.md` 2.7 (37b đến 37d), dáng ở `vat-pham.md` E7, camera ở `ky-thuat.md` luật 35. Demo đọc thẳng CSV nên số ở mục 1 có hiệu lực ngay, nên làm mục 2 cùng lượt.

## 1. Số đã đổi trong `config/chuong-1/`

| Plasma Rifle | Trước, cấp 1 và 2 | Mới, cấp 1 và 2 |
|---|---|---|
| Sát thương mỗi phát | 8 và 10 | 16 và 20 |
| Nhịp (giây) | 0,4 và 0,4 | 1,5 và 1,5 |
| Tầm (u) | 11 và 12 | 11 và 11 |
| Đạn đầu chuyến | 24 và 30 | 12 và 15 |
| Đạn mỗi hộp nhặt | 8 | 4 |
| Lực giật (u/s), quãng lùi (u) | 1,55 và 0,10 | 3,0 và 0,38 |

## 2. Code phải đổi (Demo trước, Unity theo cùng luật)

| # | Việc | Chỗ trong `greybox-web/src` |
|---|---|---|
| 1 | Rifle mỗi lần nhấn một phát, giữ nút không bắn tiếp | `gear/index.mjs`, hàm `use`: bỏ nhánh `fireHeld` của `RIFLE` |
| 2 | Camera trượt = tầm + 0,7 u - khoảng từ người tới mép màn theo hướng ngắm, không âm, tối đa 4 u. Lên hoặc xuống 3,64 u, ngang 1,57 u | `core/camera.mjs`, `truotNgam` |
| 3 | Độ trượt tính theo vị trí con trỏ trên màn, không theo khoảng cách người tới con trỏ. Đã thử: chỉ đổi `TRUOT` 2 thành 3,64 thì camera nhảy thẳng từ 0 sang 3,64 u khi con trỏ cách tâm 300 px, và phải kéo về 240 px mới nhả | Như trên |
| 4 | Rifle bỏ qua con vật có điểm chân ngoài khung hình của người bắn. Co-op: máy người bắn xét rồi gửi kèm phát bắn. Cần cho lúc bay nhanh (bay lên hết tốc, ngắm lên thì chỉ thấy trước 9,26 u) và lúc bật Giảm chuyển động (camera không trượt) | `gear/index.mjs`, `firstHit` |
| 5 | Dáng cầm hai tay khi bắn, khoan, cắt, kéo Tether. Bộ kích nguồn một tay. Không đổi tốc độ bay, Dash | `nhan-vat/dang.mjs`, `render/dung-cu.mjs` |
| 6 | Stasis Gun: kim bay, kim cắm trên thân tới khi tỉnh, tia điện. Hình kim rời đã có (`TOL-602_kim`, ART-69). Cách tính trúng giữ nguyên | `render/dung-cu.mjs` |
| 7 | Salvage Cutter: đĩa cưa quay, tia lửa thành quạt, vết cắt dài dần. Hình đĩa và thân rời đã có (`TOL-606_dia`, `TOL-606_than`, ART-69). Luật mở hòm giữ nguyên | `render/dung-cu.mjs` |
| 8 | Dữ liệu mẫu ghi 24 đạn | `ui/hud.mjs` dòng 330 |

## 3. Test

- Đang rớt vì số mới, `test/trang-bi.test.mjs`, 3 test: số đạn đầu chuyến (dòng 94, 24 thành 12), "Plasma Rifle: giữ là bắn mỗi 0,4 giây", "giật lùi: mỗi súng một quãng" (0,10 thành 0,38 u).
- Sẽ rớt khi làm việc 2 và 3: `test/nen.test.mjs`, "camera: cầm Rifle ngắm ra mép thì trượt chậm tối đa 2 u".
