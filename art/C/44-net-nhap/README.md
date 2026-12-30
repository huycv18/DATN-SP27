# Nét còn giống bản nháp (GD-210)

Tờ trình Lead: `to-net-nhap.png`, mười chỗ, mỗi chỗ có ảnh trong game, dùng để làm gì và đề xuất. Chưa đổi gì trong game.

- Vòng dưới chân và vùng báo đòn: Lead từng bảo giữ (GD-157, 2026-12-29), nên ở đây chỉ đề xuất vẽ lại, không bỏ.
- Ảnh "Vẽ thử" ở mục 1, 2, 3 chạy trong game thật: `thu-net-moi.mjs` thay vài dòng lúc gửi file cho trình duyệt, code trên đĩa không đổi. Dev đọc để lấy cách vẽ.
- Chưa chụp được, cùng họ: vòng choáng nét đứt quanh người (`render.mjs`, đề xuất tia điện nhỏ quanh thân), vòng quanh mảnh lao (`hazard.mjs`, đề xuất bỏ vì mảnh đã có vệt bụi), vòng đích của lời chỉ dẫn (`chi-dan.mjs`, thay bằng `43-chi-duong/chi-dich`).
- Không đụng: vòng đáp và vạch trên sàn bến, vì đó là tranh vẽ có nét mực.

## Vẽ kỹ (Lead duyệt cả mười mục và dấu chỉ hướng, 2026-12-30)

### Nhóm 1, `xuat/`, tờ soi `to-nhom-1.png`

| File | Cỡ | Cách đặt |
|---|---|---|
| `vong-chan-viet`, `-niamh`, `-jonas`, `-mei` | 312 x 221 | Mục 1. Đã ép theo mặt sàn, 216 px bằng 1 u: vẽ rộng 156 px ở 108 px một u, tâm hình ở chân. Thay `ring()` ở `render.mjs`. Không xoay |
| `ngam-cam` | 368 x 368 | Mục 3. Vẽ theo mặt sàn, đặt như `chi-dich` (công thức ở `43-chi-duong/README.md`, hướng (1, 0)). Thay vòng cam ở `cang.mjs` và hai vòng dẫn đường ngoài trạm. Phóng 1 tới 1,04 theo nhịp cũ |
| `ngam-ket` | 368 x 368 | Như trên, cho dock kẹt khóa neo, có sẵn dấu chéo |
| `dau-ve-cam`, `-vang`, `-do` | 216 x 216 | Dấu chỉ về (HUD-23), hình cửa tròn. Nét gấp 3: vẽ 57 x 57 px thì miếng vải đúng 44 px |
| `dau-ve-moc-cam`, `-vang`, `-do` | 216 x 216 | Cùng dấu, khi chỉ về Beacon |
| `dau-ve-mui-cam`, `-vang`, `-do` | 360 x 360 | Mũi, chỉ sang phải. Vẽ trước, dưới miếng vải, cùng tâm, rộng 94 px. Chỉ xoay mũi, miếng vải đứng yên |

Mục 5 (vòng quanh thân con đang ra đòn): bỏ dòng `ring()` trong `song.mjs`, không có hình.

### Nhóm 2, tờ soi `to-nhom-2.png`, thử trong game `to-nhom-2-game.png`

**Mục 2, vùng báo đòn: vẽ bằng code, không có hình.** Đa giác giữ nguyên, mọi thứ cắt trong đa giác nên vùng trúng không đổi. Cách vẽ đủ ở `thu-net-moi.mjs`, biến `don`.

- Nền: 0,08 tới 0,13 lúc báo, 0,2 lúc đang gây đòn (trước là 0,18 tới 0,32, và 0,33 tới 0,5).
- Mép trong: ba nét chồng rộng 70, 40, 18 px, độ đậm 0,05, 0,08, 0,17, nhân 1,7 lúc đang gây đòn. Cảm giác sáng dồn ra mép.
- Sọc chéo rộng 8 px, cách 40 px, độ đậm 0,1, chạy 25 px mỗi giây. Giảm chuyển động thì đứng yên.
- Viền: mỗi cạnh là một nét cọ dày ở giữa, mảnh ở hai đầu: mực 5 px, màu đòn 3 px, lõi sáng 0,9 px. Không nét đứt.
- Bỏ mũi chữ V trong vùng của đòn hẹp. Hai màu vàng và đỏ giữ như cũ.

**Mục 7, khi bắt:** thay `track`, `arc`, `ngam` trong `RING` ở `bat.mjs`. r là bán kính vòng đang dùng.

| File | Cỡ | Cách đặt |
|---|---|---|
| `bat-vong-nen` | 312 x 312 | Rãnh có răng khía, vẽ rộng r x 2,6, tâm ở con vật |
| `bat-vong-thuong`, `-lech`, `-thoat` | 312 x 312 | Phần đã đầy: cùng chỗ, cắt hình quạt từ đỉnh theo tiến độ. Trắng khi giữ, vàng khi lệch, đỏ khi sắp thoát |
| `bat-ngam-thuong`, `-lech`, `-thoat` | 144 x 144 | Một ngàm góc trên trái, vẽ 72 x 72, tâm góc ở (30; 30). Xoay 90 độ bốn lần |

- Giữ: ngàm cách vòng 34 px, khép dần còn 20 px khi tiến độ đầy. Lệch: nới ra 40 px, rung như cũ. Sắp thoát: vòng co 80% và nháy như cũ, ngàm quay ngược 180 độ.
- Thoát: hiệu ứng vỡ tám mảnh giữ như cũ, đổi nét mảnh bằng tám mẩu cắt từ `bat-vong-thuong`.

**Mục 6, bóng người khi bị che:** thay `playerOutline` ở `render.mjs`, không có hình. Vẽ lại đúng người của khung đó lên canvas phụ, đổ màu người kiểu source-in ở độ đậm 0,5, thêm viền 2 px cùng màu bằng cách vẽ lệch bốn hướng, rồi đắp lên trên vật che. Mỗi người một màu.
**Vòng choáng nét đứt** (`render.mjs`, `stunTime`): bỏ, thay bằng ba tia điện nhỏ chạy quanh thân, dùng `veTia` đang có ở `hazard.mjs`.

### Nhóm 3, tờ soi `to-san-cang.png`, `to-nhom-3.png`

| File | Thay cho | Cách đặt |
|---|---|---|
| `cang-san` | `canh/KH07-giao-thuong/fede79b0edd6.webp` (Sàn Cảng) | Cùng cỡ 1608 x 1140, cùng neo. Ba bệ và ba rãnh nằm đúng chỗ cũ |
| `cang-sang` | `canh/KH07-giao-thuong/85efb856f8de.webp` (Đèn và màn trong phòng) | Cùng cỡ, cùng neo. Phải đổi cùng lúc với sàn, đổi một mình thì vòng cũ sáng lệch lên bệ mới. Cả hai đã nằm trong file cảnh `KH07-giao-thuong.pcraft` từ 2026-12-30, nên `xuat.mjs` không trả lại sàn cũ |
| `may-dong-ho` | Vòng nền tiến độ ở máy (`cang-hud.mjs`, khu máy) | 220 x 225, vẽ 88 x 90 px ở 1080p, tâm vòng ở (44; 44). Hình món vẫn đặt giữa mặt |
| `may-day-tot`, `may-day-xau` | Cung xanh, cung đỏ | Cùng chỗ, cắt hình quạt từ đỉnh theo tiến độ |
| `doc-vo`, `doc-nhiet`, `doc-chat-thai` | File cùng tên ở `anh/ui/` | Cùng cỡ, cùng mép cắt, chép đè là xong. `doc-qua`, `doc-nguong` giữ |
| `khai-thac-1`, `-2`, `-3` | Vạch vàng tiến độ đào | 400 x 400, vẽ 160 x 160 px, giữa mỏm đá, cắt trong hình đá. Đổi nấc ở 5%, 40%, 75%, chuyển mềm 0,2 giây, nhịp sáng 0,75 tới 1. Bỏ vạch vàng |

**Mục 10, số mét được nhắc:** bỏ ô viền cam, dùng nét cọ sẵn có `menu/menu-gach-cam.webp` gạch dưới số, rộng bằng số cộng 24 px, quét từ trái sang trong 0,25 giây.

## Đề xuất thêm, chưa trình Lead

- **Vòng sóng khi sửa xong khoang** (`render/vfx.mjs`, hàm `Wave`, dùng cho `room_wave`, `room_wave_echo`, `machine_ring`): chín cung đứt viền mực, chỉ phát một lần. Cùng kiểu nét nháp. Hướng thay: mảng sáng nét cọ quét ra, như sóng nổ trong phim mở đầu (hàm `quet_co` ở `47-phim-mo-dau/canh5.py`). Sửa hàm này là đổi mọi hiệu ứng dùng Shape Wave, nên phải soi từng cái.

## Thêm hai món cho bản 161 (GDM giao 2026-12-30), tờ soi `to-161.png`

### Sửa xong khoang (`room:repaired`)

Code vẽ ở `sang-phong.mjs`, chép vào `src/render/`, không có hình. Đã chạy thử trong game ở KH04, KH05, KH06, KH07, ENG1. Sửa lượt 2 sau khi soi bản ráp của Dev 1: màu vàng ấm không có kênh 255 (trước đó chỗ tối cháy thành đỏ), vũng sáng không quá 4,2 u, vùng cắt thu vào 5% để không tràn ra ngoài vách.

1. `phongVuaSua` ở `hieu-ung-canh.mjs`: bỏ ba lượt phát `room:repaired`, `room:wall` và hai dòng `machine_ring`, `machine_steam` của `machine:on` (vòng đứt, thanh xanh ở vách, cụm hơi trắng che mặt người). Chỉ giữ tia lửa ở máy, riêng KH07 bỏ cả tia lửa vì điểm `e` của nó là lối vào, không phải máy. Thay bằng ghi `{ dinh, cua, luc }`: `dinh` lấy từ `nocPhong(kh, kh)`, `cua` từ `cuaPhong(dinh, nocPhong('HUB', 'HUB').dinh)`.
2. `tram/ve.mjs`: gọi `veSangPhong(g, cam, s, giây từ lúc sửa, giamChuyenDong())` ngay sau `anhSang.phu` và `giuNguoi`, trước `sauCanh`.
3. `anh-sang.mjs`, hàm `chon`, dòng `bat`: thay `(i / s.den.length) * 1.2` bằng `lucToi(dinh, cua, d.x, d.z)`. Đèn gần cửa bật trước, đúng lúc vũng sáng đi tới. Đèn cuối bật xong ở 1,15 giây.
4. Giảm chuyển động: cả phòng sáng dần rồi dịu lại, không vệt chạy, không hạt bụi.

### Đồ nhặt và phao tập

`xuat/ngam-nho-cam.webp`, 256 x 256, 216 px bằng 1 u. Cùng cách đặt với `ngam-cam`, chỉ đổi mã hình trong lời gọi `veDich` ở `src/tools/index.mjs` khi đích là đồ nhặt (tut.t04) hoặc phao (tut.ban). Chỉ món đang được chỉ có ngàm, món bên cạnh không có, nên nhiều món gần nhau vẫn gọn. Chỗ đứng trên sàn vẫn dùng `ngam-cam`.
