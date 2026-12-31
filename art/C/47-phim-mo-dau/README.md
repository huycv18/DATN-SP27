# Phim mở đầu (GD-207)

**Lead duyệt phác 2 (2026-12-31: "Duyệt phim"). Đang vẽ kỹ và tách lớp, xong cảnh 4 và 6.** Bản phác: `to-phim-2.webp`, tám cảnh theo `projects/game-moi/ban-giao/playtest-161/phim-ban-2.md`, tranh ở `goc/b2-1.webp` tới `b2-8.webp`, `to_phim_2.py` ghép tờ. Tàu mẹ theo `C/48-tau-me-dia/goc/p3-2-game.webp` (Lead chốt P3-2). Cảnh 4 nhìn từ xa theo lời Lead 2026-12-31: "Thu nhỏ nhỏ xuống chút để thấy vụ nổ lớn này từ xa chứ đang hơi gần". Mới là khung tĩnh, chưa tách lớp, chưa thử chuyển động.

## Bàn giao Dev: cảnh 4 và 6

| File | Là gì |
|---|---|
| `phim.mjs` | Bộ phát canvas, không phụ thuộc gì. `ve(g, rộng, cao, cảnh, t, anh, yen)`, `CANH[cảnh]` cho số giây và tên hình cần tải. Tự phủ kín mọi cỡ màn, không hở mép |
| `xuat/` | Hình các lớp. Hình `c4-lua`, `c4-vong`, `c6-phut`, `-khac`, `-tia`, `-khoi` nền đen, vẽ cộng sáng (`lighter`) |
| `xem.html` | Xem thử qua máy chủ: `xem.html?canh=4`, `&t=2.5` đứng ở một giây, `&yen` giảm chuyển động |
| `thu-4.webp`, `thu-6.webp` | Đoạn xem nhanh 12 hình một giây |
| `tach_4_6.py` | Dựng lại `xuat/` từ `goc/` |

**Cảnh 4, 7 giây**

| Lớp | Chuyển động | Từ | Tới |
|---|---|---|---|
| Sau: nền trời | Đứng yên | 0 | 7 |
| Sau: vệt trạm con | 61 vệt bay ra, sóng quét tới thì lóe rồi tắt. Năm vệt bên phải chạy thoát | 0 | 7 |
| Sau: hai vòng sóng | Nở từ tâm, vòng nhỏ chậm hơn 0,35 giây | 1,1 | 4,5 |
| Giữa: tàu nguyên | Rung, sống lưng sáng dần, hai vụ nổ nhỏ ở 0,35 và 0,72 | 0 | 1,2 |
| Giữa: lửa nổ lớn | Bung trong 1,3 giây rồi nở chậm, tàn dần sang cam | 1,1 | 7 |
| Giữa: chín mảnh xác | Trôi xa nhau, mảnh nhỏ xoay nhanh hơn | 1,2 | 7 |
| Trước: mảnh vỏ góc trái | Trôi chậm | 0 | 7 |
| Máy quay | Lùi giật 1,1 tới 1,65, đứng im, phóng theo vệt chạy thoát 6 tới 7 | 1,1 | 7 |
| Màn | Chớp trắng lúc vào và lúc nổ, tối dần ở cuối | 0 và 1,1 | 0,3 và 1,7, cuối 6,55 tới 7 |

**Cảnh 6, 6 giây**

| Lớp | Chuyển động | Từ | Tới |
|---|---|---|---|
| Sau: trời sao | Xoay quanh một tâm, chậm lại chút nhưng không dừng | 0 | 6 |
| Sau: ba mảnh vỡ | Lướt theo cung sao, nhanh gấp đôi | 0 | 6 |
| Giữa: ba vòi nhỏ | Phụt lần lượt, khạc rồi tắt ở 2,0, 3,0 và 3,8 | 0,25 | 4,7 |
| Trước: vòi lớn | Phụt mạnh nhất, yếu đi từ 3,9, nứt và tóe lửa ở 4,3 rồi im | 0,35 | 5,55 |
| Máy quay | Rung theo mỗi lần phụt, nghiêng nhẹ, lùi ra lúc cuối | 0 | 6 |
| Màn | Sáng lên lúc vào, đèn yếu dần rồi tối hẳn | 0 | 0,25, cuối 5,6 tới 6 |

Mốc cho âm thanh: cảnh 4 nổ ở 1,1 (cắt tiếng ngay sau đó), cảnh 6 phụt ở 0,35, tạch ở 4,3.

- **Cỡ:** cả hai cảnh dưới 0,8 MB. Tám cảnh ước khoảng 2 tới 2,5 MB.
- **Độ nét:** trên iPhone ngang mật độ 3, tàu và vòi lớn đủ nét. Thân trạm và lửa phóng khoảng 1,5 lần nên hơi mềm.
- **Chưa kiểm:** tốc độ khung trên iPhone thật. Nặng thì giảm số vệt ở cảnh 4 trước.

**BỎ bản phác lượt 3** (Lead 2026-12-30: "Tệ quá"). Làm lại theo `projects/game-moi/briefs/dot88-phim-mo-dau-va-bo-neo.md`, chốt dáng tàu mẹ ở `C/48-tau-me-dia/` trước.

Kịch bản: `projects/game-moi/ban-giao/playtest-161/mo-dau.md`, mục "Bản phim". Bảng phác: `to-bang.png`. Thử chuyển động cảnh tàu mẹ vỡ: `canh5-thu.webp`. Đang ở bản phác lượt 3, chờ Lead duyệt mới vẽ kỹ và tách lớp.

## Đổi khi vẽ kỹ (GDM 2026-12-30)

- **Cảnh cuối, ngón tay cử động:** bỏ đôi mắt trong bóng và đèn đỏ quanh viền, vì trông như phim kinh dị. Chỉ còn bàn tay co lại và sương tan dần. Sau đó cắt sang nhìn từ mắt người chơi: hai mi mắt tối mở ra trên nền buồng ngủ, nối thẳng vào cảnh tỉnh dậy đang có. Dùng chung cho cả bốn người.
- Mỗi cảnh ít nhất ba lớp, tổng dưới 3 MB, tải riêng. Phần chính nằm trong vùng 750 x 260. Không vẽ chữ vào tranh, trừ bảng EMBER.
