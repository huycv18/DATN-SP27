# Bàn giao tranh splash cho Dev (ART-80)

Mọi số đo theo khung 1920x1080. Cột phần trăm tính theo **chiều rộng khung**, dùng được luôn làm đơn vị `cqw`.

## File

Ở `projects/game-moi/greybox-web/anh/splash/`. Trần: ba lớp 500 KB, bản mờ 6 KB.

| Tranh | Tên | xa | giua | gan | Ba lớp | mo |
|---|---|---|---|---|---|---|
| C, xác tàu mẹ | `xac-tau` | 276.250 | 32.226 | 122.136 | 430.612 byte | 1.228 |
| D, buồng ngủ đông | `ngu-dong` | 134.706 | 126.136 | 211.596 | 472.438 byte | 1.200 |
| E, nhìn từ trên | `nhin-tren` | 105.898 | 33.104 | 109.632 | 248.634 byte | 774 |

File gốc nhiều lớp: `file-craft/PhotoCraft/splash/<tên>.pcraft`, không vào repo. Dựng lại: `python -X utf8 -P art/C/26-splash/xuat.py c` (hoặc `d`, `e`).

## Đặt ba lớp

Ba lớp xa, giữa, gần cỡ 2000x1160, dư 40 px mỗi mép. Bản mờ 96x54 đúng phần 1920x1080.

| Lớp | left | top | width | height |
|---|---|---|---|---|
| xa, giua, gan | -2,0833% rộng khung | -3,7037% cao khung | 104,1667% rộng khung | 107,4074% cao khung |
| mo | 0 | 0 | 100% | 100% |

Để `width: 100%; height: 100%; object-fit: cover` như hiện nay thì cả ảnh thu còn 96%: chiều ngang mất phần dư, và hình co lại 4% lúc bản nét thay bản mờ. Bộ `home` là 1920x1080 nên không áp bảng này.

## Độ trôi tối đa

Tính từ vị trí đứng yên, mỗi phía.

| Tranh | xa | giua | gan |
|---|---|---|---|
| C | 40 px | 0, đứng yên | 15 px. Từ 20 px đuôi hoặc cánh chạm trạm |
| D | 40 px | 0, đứng yên | ngang 40 px, dọc 15 px. Dọc nhiều hơn thì chân buồng rời mặt sàn |
| E | ngang 40 px, dọc 12 px. Dọc nhiều hơn thì cánh chạm chân logo | 40 px | 40 px |

Ở E, sương tím và quầng cam loang rộng nằm trong lớp xa, phủ kín 2000x1160 và trôi cùng con vật, nên không có mép riêng. Lớp giữa chỉ có trạm và quầng sát trạm.

Số của lớp gần ở C đo khi lớp giữa đứng yên. Cho cả hai cùng trôi thì độ lệch giữa hai lớp không quá 15 px.

## Logo

| | px | % rộng khung |
|---|---|---|
| Trái | 560 | 29,17 |
| Trên | 56 | 2,92 (5,19% cao khung) |
| Rộng | 800 | 41,67 |

Thấp hơn chỗ này thì ở tranh C logo đè lên viền vòm sườn.

## Thanh loading (GDM chọn theo ảnh mẫu)

Không có tấm nền phía sau. Thanh, phần trăm và mẹo nằm thẳng trên tranh.

| Phần | Thông số | px | % rộng khung |
|---|---|---|---|
| Khung thanh | trái, trên | 660, 930 | 34,38, 48,44 (trên = 86,11% cao khung) |
| | rộng, cao | 600, 14 | 31,25, 0,73 |
| | bo góc | 7 | 0,36 |
| | viền | 2, `#7C8AC4` | 0,10 |
| | nền | `rgba(18,18,54,.78)` | |
| Phần đầy | cách mép ngoài khung | 3 | 0,16 |
| | cao, bo góc | 8, 4 | 0,42, 0,21 |
| | màu | `#F26B1D` | |
| Phần trăm | chỗ đặt | bên phải thanh, cách 22, giữa dòng ngang tâm thanh (937) | 1,15 |
| | chữ | Montserrat 500, 26, `#F3EFE6` | 1,35 |
| Mẹo | chỗ đặt | giữa màn (960), tâm dòng ở 988, dưới tâm thanh 51 | 2,66 |
| | chữ | Montserrat 500, 26, `#F3EFE6` | 1,35 |

Phần trăm đặt ngoài thanh nên thanh vẫn ở đúng giữa màn. Tương phản thấp nhất của chữ trên tranh: C 16,5 lần, D 15,1 lần, E 14,7 lần.

Xem mẫu: `mau-c-loading.png`, `mau-d-loading.png`, `mau-e-loading.png`.
