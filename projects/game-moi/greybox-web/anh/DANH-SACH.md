# Ảnh thử

## Quy cách Demo web, Tech Lead chốt 2026-12-24

- **Cỡ:** 108 px mỗi u cho mọi hình, WebP nền trong. File 216 đã xuất vẫn dùng được, code đọc `pxPerU`. Camera mặc định 6,5, tức 83 px mỗi u ở 1080p.
- **Khai báo:** mỗi nhóm một file `khai-bao-<nhóm>.json` theo các trường của `bang-anh.json`. Tech Lead gộp, Art không sửa `bang-anh.json`.
- **Thân tàu:** loại `block` với `top` và `side`, code tự xoay theo góc hộp. Chi tiết dán nóc giao rời `VL-dan_*`, code rải theo mã khối. `cong-thuc-than.json`: màu nét, bề dày nét theo u, độ sáng vách trái và phải. Vát mép và đường gãy đầu thân để sau.
- **Khóa trong `use`:** `keel` (The Keel), `keel:floor` (lòng), `keel:roof` (nóc che lòng, code làm mờ), `cluster` (cụm mốc), `bank` (bờ đặc), `rim` (đá viền), `plug` (vật bịt ngách đóng), `pocket:NG-1` đến `pocket:NG-10` (dấu hiệu ngách, không cần trạng thái). Không khai thì dùng `Wreck` hoặc `Asteroid`.
- **Trạng thái:** điểm khai thác `n1`, `n2`, `done`. Driftlife `drift`, `alert`, `flee`, `attack`, `stasis`, `dead`. Cache `used`, Beacon `on`.
- **Phòng trong trạm (D3):** ảnh nền cả phòng kèm lớp che phía trước, đúng góc camera 45 độ. Khai `at` là một điểm [x, z] trên map, `anchor` là px của điểm đó trong ảnh tính từ góc trên trái. Lớp che khai thêm `foot`: các đỉnh chân đế [x, z].
- **Dung lượng:** cả Demo dưới 12 MB, script của Tech Lead đếm.

Danh sách ảnh cần vẽ, mã ENV, cỡ và điểm neo: [quy-cach-nap-hinh.md](../../ban-giao/art/quy-cach-nap-hinh.md). Thư mục này không giữ danh sách riêng.

Có file PNG rồi thì thả vào đây, khai vào `bang-anh.json` (mẫu ở mục "Gắn ảnh thử" của [KIEN-TRUC.md](../KIEN-TRUC.md)), tải lại trang, bấm F9 để so. Chỉ khai ảnh đã có file.

## Nhóm C: bốn Driftlife (tạm, từ concept AI)

ART-53, 2026-12-24. File ở `tam-concept/C/`, khai báo ở `tam-concept/C/khai-bao-C.json`. Nguồn ở `art/C/16-concept-art-v2/driftlife/trang-thai/gen/`. Chạy lại: `python -X utf8 art/C/17-demo-web/tach_driftlife.py`.

| Mã | Trạng thái | File | Nguồn | Ghi chú |
|---|---|---|---|---|
| DL-G01 Driftmoth | `drift`, trôi, hình mặc định | `DL-G01_drift.webp` | `driftmoth-a-1.png` | tạm, từ concept AI |
| DL-G01 Driftmoth | `alert`, cảnh giác | `DL-G01_alert.webp` | `driftmoth-a-1.png` | tạm, từ concept AI |
| DL-G01 Driftmoth | `flee`, bỏ chạy | `DL-G01_flee.webp` | `driftmoth-a-1.png` | tạm, từ concept AI |
| DL-G01 Driftmoth | `stasis`, tê liệt | `DL-G01_stasis.webp` | `driftmoth-a-1.png` | tạm, từ concept AI |
| DL-G01 Driftmoth | `dead`, chết | `DL-G01_dead.webp` | `driftmoth-a-1.png` | tạm, từ concept AI |
| DL-G02 Skitter Ray | `drift`, trôi, hình mặc định | `DL-G02_drift.webp` | `skitter-ray-b-1.png` | tạm, từ concept AI |
| DL-G02 Skitter Ray | `alert`, cảnh giác | `DL-G02_alert.webp` | `skitter-ray-b-1.png` | tạm, từ concept AI |
| DL-G02 Skitter Ray | `flee`, bỏ chạy | `DL-G02_flee.webp` | `skitter-ray-b-1.png` | tạm, từ concept AI |
| DL-G02 Skitter Ray | `stasis`, tê liệt | `DL-G02_stasis.webp` | `skitter-ray-b-1.png` | tạm, từ concept AI |
| DL-G02 Skitter Ray | `dead`, chết | `DL-G02_dead.webp` | `skitter-ray-b-1.png` | tạm, từ concept AI |
| DL-G04 Sting Krill | `drift`, trôi, hình mặc định | `DL-G04_drift.webp` | `sting-krill-a-1.png` | tạm, từ concept AI |
| DL-G04 Sting Krill | `alert`, cảnh giác | `DL-G04_alert.webp` | `sting-krill-a-1.png` | tạm, từ concept AI |
| DL-G04 Sting Krill | `attack`, báo đòn lao, vàng | `DL-G04_attack.webp` | `sting-krill-a-1.png` | tạm, từ concept AI |
| DL-G04 Sting Krill | `stasis`, tê liệt | `DL-G04_stasis.webp` | `sting-krill-a-1.png` | tạm, từ concept AI |
| DL-G04 Sting Krill | `dead`, chết | `DL-G04_dead.webp` | `sting-krill-a-1.png` | tạm, từ concept AI |
| DL-G05 Arc Eel | `drift`, trôi, hình mặc định | `DL-G05_drift.webp` | `arc-eel-a-1.png` | tạm, từ concept AI |
| DL-G05 Arc Eel | `alert`, cảnh giác | `DL-G05_alert.webp` | `arc-eel-a-1.png` | tạm, từ concept AI |
| DL-G05 Arc Eel | `attack`, báo đòn lao, vàng | `DL-G05_attack.webp` | `arc-eel-a-1.png` | tạm, từ concept AI |
| DL-G05 Arc Eel | `attack2`, báo phóng điện quanh thân, đỏ | `DL-G05_attack2.webp` | `arc-eel-a-1.png` | tạm, từ concept AI |
| DL-G05 Arc Eel | `stasis`, tê liệt | `DL-G05_stasis.webp` | `arc-eel-a-1.png` | tạm, từ concept AI |
| DL-G05 Arc Eel | `dead`, chết | `DL-G05_dead.webp` | `arc-eel-a-1.png` | tạm, từ concept AI |

Không có hình:

| Mã | Trạng thái | Xử lý |
|---|---|---|
| DL-G04, DL-G05 | `flee` | Khai tạm hình `alert`. Theo `AIProfile.csv` hai loài này không bỏ chạy, nên có thể không cần vẽ |
| DL-G01, DL-G02 | `attack` | Hai loài này không có đòn, không khai |

Đọc hình ở camera xa, 83 px mỗi u (soi bằng mắt trên `art/C/17-demo-web/to-kiem-C.png`, tương phản đo giữa màu thân và màu nền, chưa thử trong game):

| Loài | Cỡ trên màn, `drift` và `stasis` | Nhận ra loài | Phân biệt trạng thái | Tương phản trên nền chàm, vỏ tím |
|---|---|---|---|---|
| DL-G01 Driftmoth | 39 x 23 px, 25 x 25 px | Được | **Yếu.** `drift`, `flee`, `stasis` cùng màu, chỉ khác dáng cánh. Tê liệt phải nhờ vòng do code vẽ | 12,4 và 3,0 |
| DL-G04 Sting Krill | 32 x 25 px, 31 x 17 px | Được trên nền chàm. **Yếu trên vỏ tím** vì cùng họ màu | Được. `attack` vàng, `stasis` cuộn tròn, `drift` thân thẳng | 6,9 và 1,7 |
| DL-G02, DL-G05 | Trên 60 px | Được | Được | Không đo |

Mảnh `dead` của hai loài nhỏ khó thấy trên vỏ tím. Không vẽ lại ở đây, hình gốc do nhánh `feature/artist` giữ.

## Nhóm B: icon, dụng cụ, điểm khai thác (tạm, từ concept AI)

ART-53, 2026-12-24. 86 hình, 693 KB. File ở `tam-concept/B/`, khai báo ở `tam-concept/B/khai-bao-B.json`. Nguồn ở `art/C/16-concept-art-v2/`. Chạy lại: `python -I -X utf8 art/C/17-demo-web/nhom_b.py`.

- Hình trên map và dụng cụ cầm tay: 216 px mỗi u, tâm ngang ảnh là điểm neo. Bốn trạng thái của một điểm khai thác chung khung và chung điểm neo.
- Icon: 128 x 128. Tên trần `SLV-`, `TOL-` là hình trong màn chơi, icon của chúng có đuôi `_icon`.
- Dụng cụ cầm tay: điểm neo là chỗ nắm, nòng quay sang trái, quay phải thì lật ngang.

| Mã | Loại | File | Nguồn | Ghi chú |
|---|---|---|---|---|
| BNG-101 | icon | `BNG-101.webp` | `icon-vat-pham/ic_bng101_buong_ngu.png` | tạm, từ concept AI |
| BPR-111 | icon | `BPR-111.webp` | `icon-vat-pham/ic_bpr111_blueprint.png` | tạm, từ concept AI |
| BPR-112 | icon | `BPR-112.webp` | `icon-vat-pham/ic_bpr112_blueprint_rifle.png` | tạm, từ concept AI |
| CGO-101 | icon | `CGO-101.webp` | `icon-vat-pham/ic_cgo101_hang_phe_lieu.png` | tạm, từ concept AI |
| CGO-102 | icon | `CGO-102.webp` | `icon-vat-pham/ic_cgo102_hang_cap.png` | tạm, từ concept AI |
| CGO-103 | icon | `CGO-103.webp` | `icon-vat-pham/ic_cgo103_hang_quang.png` | tạm, từ concept AI |
| CGO-104 | icon | `CGO-104.webp` | `icon-vat-pham/ic_cgo104_hang_bang.png` | tạm, từ concept AI |
| CGO-109 | icon | `CGO-109.webp` | `icon-vat-pham/ic_cgo109_hang_do_trai_dat.png` | tạm, từ concept AI |
| CGO-113 | icon | `CGO-113.webp` | `icon-vat-pham/ic_cgo113_hang_nuoc.png` | tạm, từ concept AI |
| CGO-151 | icon | `CGO-151.webp` | `icon-vat-pham/ic_cgo151_hang_driftmoth.png` | tạm, từ concept AI |
| CGO-152 | icon | `CGO-152.webp` | `icon-vat-pham/ic_cgo152_hang_skitter_ray.png` | tạm, từ concept AI |
| CGO-153 | icon | `CGO-153.webp` | `icon-vat-pham/ic_cgo153_hang_sting_krill.png` | tạm, từ concept AI |
| CGO-154 | icon | `CGO-154.webp` | `icon-vat-pham/ic_cgo154_hang_arc_eel.png` | tạm, từ concept AI |
| COM-101 | icon | `COM-101.webp` | `icon-vat-pham/ic_com101_tam_thep.png` | tạm, từ concept AI |
| COM-102 | icon | `COM-102.webp` | `icon-vat-pham/ic_com102_day_dan.png` | tạm, từ concept AI |
| COM-103 | icon | `COM-103.webp` | `icon-vat-pham/ic_com103_thoi_sat.png` | tạm, từ concept AI |
| COM-104 | icon | `COM-104.webp` | `icon-vat-pham/ic_com104_mach_phuc_hoi.png` | tạm, từ concept AI |
| COM-105 | icon | `COM-105.webp` | `icon-vat-pham/ic_com105_nuoc.png` | tạm, từ concept AI |
| CON-101 | icon | `CON-101.webp` | `icon-vat-pham/ic_con101_binh_oxy.png` | tạm, từ concept AI |
| ENG-101 | icon | `ENG-101.webp` | `icon-vat-pham/ic_eng101_van_tiet_luu.png` | tạm, từ concept AI |
| LIV-111 | icon | `LIV-111.webp` | `icon-vat-pham/ic_liv111_mau_song.png` | tạm, từ concept AI |
| LIV-112 | icon | `LIV-112.webp` | `icon-vat-pham/ic_liv112_mau_song_ray.png` | tạm, từ concept AI |
| LIV-113 | icon | `LIV-113.webp` | `icon-vat-pham/ic_liv113_mau_song_krill.png` | tạm, từ concept AI |
| LIV-114 | icon | `LIV-114.webp` | `icon-vat-pham/ic_liv114_mau_song_eel.png` | tạm, từ concept AI |
| RES-101 | icon | `RES-101.webp` | `icon-vat-pham/ic_res101_manh_vo.png` | tạm, từ concept AI |
| RES-102 | icon | `RES-102.webp` | `icon-vat-pham/ic_res102_day_cap.png` | tạm, từ concept AI |
| RES-103 | icon | `RES-103.webp` | `icon-vat-pham/ic_res103_quang_sat.png` | tạm, từ concept AI |
| RES-104 | icon | `RES-104.webp` | `icon-vat-pham/ic_res104_bo_mach.png` | tạm, từ concept AI |
| RES-105 | icon | `RES-105.webp` | `icon-vat-pham/ic_res105_bang_duc.png` | tạm, từ concept AI |
| RES-106 | icon | `RES-106.webp` | `icon-vat-pham/ic_res106_do_trai_dat.png` | tạm, từ concept AI |
| SLV-101 | icon | `SLV-101_icon.webp` | `icon-vat-pham/ic_slv101_manh_vo_troi.png` | tạm, từ concept AI |
| SLV-102 | icon | `SLV-102_icon.webp` | `icon-vat-pham/ic_slv102_mach_quang.png` | tạm, từ concept AI |
| SLV-103 | icon | `SLV-103_icon.webp` | `icon-vat-pham/ic_slv103_tang_bang.png` | tạm, từ concept AI |
| SLV-104 | icon | `SLV-104_icon.webp` | `icon-vat-pham/ic_slv104_hom_vo.png` | tạm, từ concept AI |
| SLV-105 | icon | `SLV-105_icon.webp` | `icon-vat-pham/ic_slv105_tam_vo.png` | tạm, từ concept AI |
| SLV-111 | icon | `SLV-111_icon.webp` | `icon-vat-pham/ic_slv111_hom_seed.png` | tạm, từ concept AI |
| SLV-112 | icon | `SLV-112_icon.webp` | `icon-vat-pham/ic_slv112_kho_gia_co.png` | tạm, từ concept AI |
| SMP-111 | icon | `SMP-111.webp` | `icon-vat-pham/ic_smp111_mau_chet.png` | tạm, từ concept AI |
| SMP-112 | icon | `SMP-112.webp` | `icon-vat-pham/ic_smp112_mau_chet_ray.png` | tạm, từ concept AI |
| SMP-113 | icon | `SMP-113.webp` | `icon-vat-pham/ic_smp113_mau_chet_krill.png` | tạm, từ concept AI |
| SMP-114 | icon | `SMP-114.webp` | `icon-vat-pham/ic_smp114_mau_chet_eel.png` | tạm, từ concept AI |
| SMP-191 | icon | `SMP-191.webp` | `icon-vat-pham/ic_smp191_hach.png` | tạm, từ concept AI |
| STY-101 | icon | `STY-101.webp` | `icon-vat-pham/gp_sty101_nhat_ky.png` | tạm, từ concept AI |
| STY-102 | icon | `STY-102.webp` | `icon-vat-pham/gp_sty102_loi_dan_duong.png` | tạm, từ concept AI |
| STY-111 | icon | `STY-111.webp` | `icon-vat-pham/gp_sty111_ban_tin.png` | tạm, từ concept AI |
| STY-601 | icon | `STY-601.webp` | `icon-vat-pham/gp_sty601_the_ten.png` | tạm, từ concept AI |
| SLV-101 | trên map, nguyên | `SLV-101.webp` | `icon-vat-pham/ic_slv101_manh_vo_troi.png` | tạm, từ concept AI |
| SLV-102 | trên map, nguyên | `SLV-102.webp` | `icon-vat-pham/ic_slv102_mach_quang.png` | tạm, từ concept AI |
| SLV-102 | trên map, nứt 1 | `SLV-102_n1.webp` | `icon-vat-pham/ic_slv102_mach_quang_nut1.png` | tạm, từ concept AI |
| SLV-102 | trên map, nứt 2 | `SLV-102_n2.webp` | `icon-vat-pham/ic_slv102_mach_quang_nut2.png` | tạm, từ concept AI |
| SLV-102 | trên map, vỡ | `SLV-102_vo.webp` | `icon-vat-pham/ghep_mon.py` | tạm, từ concept AI |
| SLV-103 | trên map, nguyên | `SLV-103.webp` | `icon-vat-pham/ic_slv103_tang_bang.png` | tạm, từ concept AI |
| SLV-103 | trên map, nứt 1 | `SLV-103_n1.webp` | `icon-vat-pham/ic_slv103_tang_bang_nut1.png` | tạm, từ concept AI |
| SLV-103 | trên map, nứt 2 | `SLV-103_n2.webp` | `icon-vat-pham/ic_slv103_tang_bang_nut2.png` | tạm, từ concept AI |
| SLV-103 | trên map, vỡ | `SLV-103_vo.webp` | `icon-vat-pham/ghep_mon.py` | tạm, từ concept AI |
| SLV-104 | trên map, nguyên | `SLV-104.webp` | `icon-vat-pham/ic_slv104_hom_vo.png` | tạm, từ concept AI |
| SLV-105 | trên map, nguyên | `SLV-105.webp` | `icon-vat-pham/ic_slv105_tam_vo.png` | tạm, từ concept AI |
| SLV-105 | trên map, nứt 1 | `SLV-105_n1.webp` | `icon-vat-pham/ic_slv105_tam_vo_nut1.png` | tạm, từ concept AI |
| SLV-105 | trên map, nứt 2 | `SLV-105_n2.webp` | `icon-vat-pham/ic_slv105_tam_vo_nut2.png` | tạm, từ concept AI |
| SLV-105 | trên map, vỡ | `SLV-105_vo.webp` | `icon-vat-pham/ghep_mon.py` | tạm, từ concept AI |
| SLV-111 | trên map, nguyên | `SLV-111.webp` | `icon-vat-pham/ic_slv111_hom_seed.png` | tạm, từ concept AI |
| SLV-112 | trên map, nguyên | `SLV-112.webp` | `icon-vat-pham/ic_slv112_kho_gia_co.png` | tạm, từ concept AI |
| TOL-601 | dụng cụ cầm tay | `TOL-601.webp` | `trang-bi/gp_plasma_tether.png` | tạm, từ concept AI |
| TOL-601 | icon | `TOL-601_icon.webp` | `trang-bi/gp_plasma_tether.png` | tạm, từ concept AI |
| TOL-602 | dụng cụ cầm tay | `TOL-602.webp` | `trang-bi/gp_stasis_gun.png` | tạm, từ concept AI |
| TOL-602 | icon | `TOL-602_icon.webp` | `trang-bi/gp_stasis_gun.png` | tạm, từ concept AI |
| TOL-603 | dụng cụ cầm tay | `TOL-603.webp` | `trang-bi/gp_plasma_rifle.png` | tạm, từ concept AI |
| TOL-603 | icon | `TOL-603_icon.webp` | `trang-bi/gp_plasma_rifle.png` | tạm, từ concept AI |
| TOL-604 | dụng cụ cầm tay | `TOL-604.webp` | `trang-bi/gp_mining_drill.png` | tạm, từ concept AI |
| TOL-604 | icon | `TOL-604_icon.webp` | `trang-bi/gp_mining_drill.png` | tạm, từ concept AI |
| TOL-605 | dụng cụ cầm tay | `TOL-605.webp` | `trang-bi/gp_thermal_cutter.png` | tạm, từ concept AI |
| TOL-605 | icon | `TOL-605_icon.webp` | `trang-bi/gp_thermal_cutter.png` | tạm, từ concept AI |
| TOL-606 | dụng cụ cầm tay | `TOL-606.webp` | `trang-bi/gp_salvage_cutter.png` | tạm, từ concept AI |
| TOL-606 | icon | `TOL-606_icon.webp` | `trang-bi/gp_salvage_cutter.png` | tạm, từ concept AI |
| TOL-401 | dụng cụ cầm tay | `TOL-401.webp` | `trang-bi/gp_bo_kich_nguon.png` | tạm, từ concept AI |
| TOL-401 | icon | `TOL-401_icon.webp` | `trang-bi/gp_bo_kich_nguon.png` | tạm, từ concept AI |
| UPG-OXY-1 | icon nâng cấp | `UPG-OXY-1.webp` | `trang-bi-mac/manh` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |
| UPG-BAG-1 | icon nâng cấp | `UPG-BAG-1.webp` | `trang-bi-mac/manh` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |
| UPG-THR-1 | icon nâng cấp | `UPG-THR-1.webp` | `trang-bi-mac/manh` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |
| UPG-ENV-1 | icon nâng cấp | `UPG-ENV-1.webp` | `trang-bi-mac/manh` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |
| UPG-TET-2 | icon nâng cấp | `UPG-TET-2.webp` | `trang-bi/gp_plasma_tether.png` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |
| UPG-DRL-2 | icon nâng cấp | `UPG-DRL-2.webp` | `trang-bi/gp_mining_drill.png` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |
| UPG-THC-2 | icon nâng cấp | `UPG-THC-2.webp` | `trang-bi/gp_thermal_cutter.png` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |
| UPG-SVC-2 | icon nâng cấp | `UPG-SVC-2.webp` | `trang-bi/gp_salvage_cutter.png` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |
| UPG-STA-2 | icon nâng cấp | `UPG-STA-2.webp` | `trang-bi/gp_stasis_gun.png` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |
| UPG-RIF-2 | icon nâng cấp | `UPG-RIF-2.webp` | `trang-bi/gp_plasma_rifle.png` | tạm, từ concept AI, dấu nâng cấp vẽ bằng code |

Không có hình:

| Mã | Thiếu | Xử lý |
|---|---|---|
| SLV-101 | Nứt 1, nứt 2, vỡ | Bấm là nhặt, không đánh node. Lấy xong thì ẩn hình |
| SLV-104, SLV-111, SLV-112 | Trạng thái đã mở | Giữ phím để mở. Mở xong đang ẩn hình, muốn để lại hòm rỗng thì phải vẽ thêm |
| TOL-401, TOL-601 đến 606 | Góc nhìn từ sau và từ trước | Chỉ có một góc nghiêng, quay sang trái |

Code cần thêm để dùng đủ: trạng thái `n1`, `n2` theo độ bền còn lại (hình vỡ đã khai `done`, code nhận sẵn), chỗ nạp icon trong màn UI, chỗ gắn dụng cụ vào tay.

## Nhóm D: phòng trong Station Cinder (tạm, từ concept AI)

ART-53, 2026-12-24. File `tam-concept/D/PH-<phòng>_*.webp`, khai báo `tam-concept/D/khai-bao-D.json`. Nguồn: `art/C/16-concept-art-v2/cinder-trong/gen/`. Chạy lại: `python -X utf8 art/C/17-demo-web/tach_phong.py [C1 C2 ...]`. Tờ kiểm từng phòng: `art/C/17-demo-web/to-kiem-D-<phòng>.png`.

Tranh vẽ cùng phép chiếu và cùng gốc tọa độ với `CinderScene`, nên không phải dời hay kéo. `pxPerU` là cỡ thật của tranh.

| Trường | Nghĩa |
|---|---|
| `type: "room"` | Hình phòng. Hình không có `foot` là nền, vẽ dưới mọi vật. Hình có `foot` là lớp che, xếp thứ tự cùng người bằng `sortScene` |
| `at`, `anchor`, `foot`, `h` | Một điểm trên map, px của điểm đó trong ảnh, chân đế hộp lồi, chiều cao u |
| `room` | Phòng chủ của hình |
| `shared` | Vách chung với phòng này. Nền không chứa vách chung |
| `show: "own"` | Vách cao. Hiện khi người ở `room`, hoặc khi phòng `shared` chưa được vẽ |
| `show: "unless-shared"` | Vách thấp của phòng phía sau. Luôn hiện, trừ khi người ở phòng `shared` |
| `door`, `state: "closed"` | Cánh cửa đang đóng. Cửa mở thì bỏ hình này, lòng cửa trong suốt nên thấy phòng sau |

| Phòng | `pxPerU` | Hình | Ghi chú |
|---|---|---|---|
| C1 | 66,2 | 10 | Có thêm `canh-cua-troi`, cánh cửa bung trôi ngoài vỏ |
| C2 | 52,3 | 17 | Cửa D1, D2 lúc đóng là hình riêng |
| C3 | 52,3 | 9 | Hai buồng, quầng sáng và hòm cũ đã gỡ bằng code. Bệ nhật ký là lớp riêng |
| C5 | 52,3 | 11 | Ba tảng sập C4, trụ nguồn đang sáng, D1 lúc mở |
| C7 | 47,9 | 13 | Hai ghế, bàn lái, bệ M3, ổ V1 là lớp riêng. Đèn tường vẽ sẵn: một sáng, một tắt |
| C6 | 52,3 | 11 | **Phòng trống dựng bằng code**, không sinh ảnh: sàn và mảng vách bị Scrapmaw, neo, cáp, hòm che lấy từ tranh C5 và C2 cùng tọa độ (`phong_c6.py`). Cửa D3 lúc đóng là hình riêng |

Beacon, hòm, buồng ngủ, manh mối, tia cáp chập là vật của game, không nằm trong hình.

`to-kiem-D-tram.png` là cả trạm ghép từ đúng các hình này theo luật trên, lúc người ở C2 và lúc ở C6.

Code cần xử lý khi gắn:

| Việc | Vì sao |
|---|---|
| Phòng chưa mở cửa thì không vẽ (C5 chờ D1, C6 chờ D2, C7 chờ D3) | Camera nhìn từ trên xuống, vẽ ra là thấy Scrapmaw và Linh trước lúc tới |
| Vẽ mọi `nen` từ xa tới gần, rồi mới tới lớp có `foot` | Nền phòng gần chồng lên mép nền phòng xa |
| Đặt tranh ở mặt phẳng chơi, tắt sàn xám và khối vách của phòng đã có hình | Sàn trong tranh ở h = 0, sàn xám của code ở h = -2 |
| Vách chung theo `shared`, `show` | C1 vẽ vách x = 8 cao 2,4 u, C2 vẽ cùng vách đó thấp 0,55 u. Để vách cao thì che mất dải sát vách của C2 |
| Va chạm cho tủ đồ C1 (X 1,3 đến 5,3, Z 11,1 đến 11,95), trụ nguồn C2 (X 33,6 đến 34,6, Z 11,4 đến 12), bàn máy C6 (X 41,3 đến 45,3, Z 10,8 đến 12, đọc trên tranh), và mọi lớp đồ đạc ở C3, C7 (lấy `foot` trong khai báo) | Dữ liệu chưa có, người bay xuyên qua được |

### Buồng ngủ đông trên map (tạm, từ concept AI)

ART-53, 2026-12-24. ENV-51, BNG-101. 3 hình, 127 KB, 216 px mỗi u. File `tam-concept/D/POD-*.webp`, khai báo `tam-concept/D/khai-bao-D-buong.json`. Nguồn: `art/C/16-concept-art-v2/cinder-trong/gen/c3-buong-v2-a-1.png`, `nguoi/nam-buong-ingrid-linh.png`. Chạy lại: `python -X utf8 art/C/17-demo-web/tach_buong.py`. Tờ kiểm: `art/C/17-demo-web/to-kiem-D-buong.png`.

| Khóa trong `use` | Hình | Dùng cho |
|---|---|---|
| `POD-INGRID` | `POD-INGRID.webp` | Buồng còn chạy, Ingrid sau kính, đèn xanh ngọc |
| `POD-LINH` | `POD-LINH.webp` | Buồng còn chạy, Linh sau kính, đèn xanh ngọc |
| `DeadPod` | `POD-tat.webp` | Hai buồng đã tắt, POD-M1 và POD-M2, không đèn |

- Khóa trùng mã và loại vật mà code đang tìm, `type` là `sprite`, nên gắn được ngay, không cần sửa code vẽ.
- Hình không có bóng đổ, đứng được cả trên sàn lẫn nền trời lúc bị kéo. Mỗi buồng một hướng, kéo đi hướng nào cũng giữ hướng đó.
- Buồng vẽ dài 2 u theo ENV-51. Khối tạm trong code dài 1,6 u, `base` khai theo khối đó để hình giữ đúng 2 u.
- Chưa có hình riêng cho buồng đã đưa về (`done`), code dùng hình thường.

### Scrapmaw hai pha, ba neo, lõi phòng (tạm, từ concept AI)

ART-53, 2026-12-24. 17 hình, 411 KB. File `tam-concept/D/BS-1_*.webp`, khai báo `tam-concept/D/khai-bao-D-scrapmaw.json`. Nguồn: `art/C/16-concept-art-v2/driftlife/trang-thai/gen/scrapmaw-*`, chỉ đọc. Chạy lại: `python -X utf8 art/C/17-demo-web/tach_scrapmaw.py`. Tờ kiểm: `to-kiem-D-C6-boss.png`, `to-kiem-D-C6-boss-quet.png`, `to-kiem-D-scrapmaw-2.png` cùng thư mục.

| Khóa | `state` | Hình | `pxPerU` |
|---|---|---|---|
| `BS-1` | `p1` | Quấn quanh lõi. Gốc xúc tu nam đã đứt nằm sẵn, neo nam còn thì che kín | 70,5 |
| `BS-1` | `p1_attack` | Quét, càng đỏ | 70,5 |
| `BS-1` | `transition` | Rời tổ | 70,5 |
| `BS-1` | `p2`, `p2_attack`, `p2_open`, `p2_stagger` | Ngực đóng, lao húc, ngực mở, khựng vì điện | 99 |
| `BS-1` | `p2_attack`, `facing: "trai-duoi"` | Lao húc lật ngang, quay xuống trái. Hai hướng quay lên dùng tạm hướng gần nhất | 99 |
| `BS-1` | `dead` | Lõi vỡ | 99 |
| `BS-1:NEO-N`, `BS-1:NEO-S`, `BS-1:NEO-E` | không, `broken` | Tấm neo kèm xúc tu tới thân, tấm neo vỡ. Mỗi neo một hình riêng vì ba tường khác góc | 70,5 |
| `BS-1:NEO-S` | `cracked` | Neo rạn | 45,8 |
| `CORE` | không | Lõi phòng đứng riêng | 70,5 |

Neo vỡ thì đổi hình neo đó, thân giữ nguyên. Vì vậy đủ mọi thứ tự phá neo mà không cần thêm hình thân.

Code cần làm:

| Việc | Vì sao |
|---|---|
| Đưa trạng thái trận vào `state` của thân | Thân hiện chỉ trả `alert`, `attack`, `drift` ở cả hai pha. Ghép từ `ctx.boss`: pha, có `attack`, `exposed`, `staggered` |
| Giữ neo vỡ để vẽ hình `broken` | Neo hết HP thì rời danh sách, code đang vẽ đĩa xám thay chỗ |
| Giữ thân khi chết | Thân rời danh sách ngay nên hình `dead` không bao giờ hiện |
| Ẩn `CORE` và dây xích gạch đứt ở pha 1 | Hình thân pha 1 đã có lõi, hình neo đã có xúc tu |

Không có hình hoặc còn lệch:

| Việc | Ghi chú |
|---|---|
| Lao húc màu vàng | Bản đã duyệt không loang vàng thân, chỉ có vệt hướng do code vẽ |
| Hướng của mọi dáng pha 2 | Mỗi dáng một hướng, riêng lao húc có hai hướng quay xuống. Lao hướng lên thì chưa có hình |
| Neo bắc, neo đông rạn | Chỉ có neo nam |
| Gốc xúc tu bắc và đông lúc đứt | Khuất sau thân, chỉ mất xúc tu |
| Chuyển từ `p1` sang `transition` | Tranh C6 vẽ lõi thấp hơn tâm phòng khoảng 1,3 u, nên lõi nhích lên khi chuyển pha |
| Từ `transition` sang `p2` | Con vật nhỏ đi rõ: rời tổ rộng 8,6 u, pha 2 dài 6 u. Lệch có sẵn trong bản đã duyệt |

### Khoang Station Ember và Cảng (tạm, từ concept AI)

ART-53, 2026-12-24. 14 hình, 1 MB. File `tam-concept/D/KH*.webp`, khai báo `tam-concept/D/khai-bao-D-ember.json`. Nguồn: `art/C/16-concept-art-v2/tram/gen/` và tờ 04, 05, 06. Chạy lại: `python -X utf8 art/C/17-demo-web/tach_ember.py`. Tờ kiểm: `art/C/17-demo-web/to-kiem-D-ember.png`.

Ember trên web là các màn bảng nên mỗi khoang là một tranh nền trong, không lớp che, không tọa độ map. `type: "picture"` và khóa `KH01` đến `KH13` là tên đề xuất. Hai trạng thái của một khoang cùng cỡ, cùng chỗ, đổi qua lại không giật, trừ Cảng.

Cỡ khung ở 1920x1080, Tech Lead chốt 2026-12-24: màn trạm mỗi khoang khoảng 380 x 150, màn sửa khoang (UI-17) tối đa khoảng 900 x 560. Code tự thu vừa khung, giữ tỉ lệ, phóng tối đa 1,5 lần. Trong khai báo, `state: "broken"` là lúc hỏng, `state: "repaired"` là lúc đã sửa, không có `state` là khoang chỉ có một hình.

| Khoang | Hình | `pxPerU` | Ghi chú |
|---|---|---|---|
| KH01 Ngủ đông, hồi sức | `broken`, `repaired` | 42 | `repaired` có hai buồng mở của Ingrid và Linh. `broken` là lúc đầu game, chỗ hai buồng đó để trống, cái giường trong tranh gốc đã xóa bằng code |
| KH02 Cửa khí | Một hình | 42 | Vách đã vá kín. Khoang chạy từ đầu game |
| KH03 Kho | Một hình | 42 | |
| KH04 Khoang neo | `broken`, `repaired` | 64 | |
| KH05 Xưởng | `broken`, `repaired` | 132 | Nét nhất |
| KH06 Liên lạc, Shop | `broken`, `repaired` | 64 | Vách tây, tây nam và góc bắc bị khoang bên cạnh che trong tranh gốc, dựng lại bằng vách của KH04 |
| KH07 Cảng | `broken`, `repaired` | 64, 94 | Hai tranh khác cỡ và khác hình: lúc hỏng dock 2 và 3 còn vẽ vòm |
| KH13 Động cơ chính (`ENG1` trong code) | `broken`, `repaired` | 42 | `repaired` là xong giai đoạn 1, sáng 1 trong 5 phần |

Chỗ khoang bên cạnh đè lên ở KH02, KH03, KH05, KH06, KH07 lúc hỏng đã dựng nốt bằng code, không sinh ảnh: vách mượn của KH04 (Cảng soi gương vách của chính nó), sàn lát tiếp theo màu và đường ô có sẵn. Khoang nào cũng đủ vách, chỉ hở ở cửa.

Khoang ở 42 px mỗi u (KH01, KH02, KH03, KH13) chỉ rộng 260 đến 440 px, phóng quá 1,5 lần sẽ mờ rõ. Muốn nét hơn thì phải vẽ lại.

Chưa có hình: KH01 lúc mới có Ingrid mà chưa có Linh, Fabricator ba màu và kẹp dock ba trạng thái dưới dạng hình rời (đang nằm trong tờ 06).

## Nhóm E: màn Cảng (vẽ bằng code, chưa duyệt)

ART-55, 2026-12-24. File ở `tam-concept/E/`, khai báo ở `tam-concept/E/khai-bao-E.json`. Chạy lại: `python -B -X utf8 art/C/17-demo-web/cang_roi.py`. Tờ kiểm: `art/C/17-demo-web/to-kiem-E.png`, xếp theo `BO_CUC` của `src/trade/so-tam.mjs`.

Đổi hướng phòng thì chạy lại với `--xoay ĐỘ`: 0 là cạnh ngang và dọc theo màn (đang dùng), 45 là chéo theo trục map. Sàn và vách là vật liệu phẳng, không cần chạy lại.

| Mã | Món | Trạng thái | Cỡ, ngang x sâu (u) | Ghi chú |
|---|---|---|---|---|
| PORT-FAB | Máy chế Fabricator, trắng ngà | thường, `hot` | 1,2 x 1,2 | `hot` là quá nhiệt, thân đỏ. Khói do code vẽ |
| PORT-COUNTER | Ô quầy, xanh ngọc | - | 0,8 x 0,8 | Mặt đặt hàng cao 0,5 u, vành tròn sáng là chỗ trống |
| PORT-STASH | Ô cất, nâu | - | 1 x 0,8 | |
| PORT-COOL | Bình làm mát, xanh lam | - | tròn, bán kính 0,45 | |
| PORT-WASTE | Khay chất thải, màu than viền sọc cam | thường, `full` | 0,9 x 0,9 | |
| PORT-TA01 | Tàu Loose Bolt của Tikko | thường là ngang, `doc` | 2,4 x 1,2 | **Tạm, chưa có concept** |
| PORT-TA02 | Tàu vội | thường là ngang, `doc` | 2,4 x 1,2 | **Tạm, chưa có concept** |
| PORT-DOCK | Càng neo mở | `len`, `phai`, `phai_truoc`, `xuong` | rộng 3,5, vươn ra 1,85 | Neo ở giữa cửa, đúng mép sàn |
| PORT-FLOOR | Vật liệu sàn, `floor` | - | ô lát 4 x 4 | |
| PORT-WALL | Vật liệu vách, `block` | - | lát 4 u ngang, vách cao tối đa 2 u | |
| tikko_tau | Thay mặt Tikko ở khung thoại, 512 x 512 | khóa `tikko:binh_thuong` | - | **Tạm**, dùng tới khi có chân dung |

Cách đặt:

- `base` ghi theo ngang x sâu của màn, không theo trục x, z của map. Hình không có viền ngoài, tờ kiểm có thêm viền 2 px.
- Vách dày 0,35 u, nằm ngoài mép sàn. Vách sau cao 1,4 u, ba vách kia cao 0,4 u. Vách dọc khai cạnh dài là `w` rồi xoay 90 độ, để đường nối trên nóc đúng chiều.
- Chừa cửa 3,4 u ở mỗi dock, tâm ở (2,6, 5), (7,5, 0), (2,6, -5) theo u, v. Không chừa thì vách sau che gần hết tàu ở dock 1.
- Vẽ dock trước tàu. Riêng dock phải có hai lớp: `phai` vẽ trước tàu, `phai_truoc` vẽ sau tàu, cùng một điểm neo.
