# Phim mở đầu (GD-207)

**Lead duyệt phác 2 (2026-12-31: "Duyệt phim"). Đã tách lớp và dựng chuyển động đủ tám cảnh, 43 giây.** Bản phác: `to-phim-2.webp`, tám cảnh theo `projects/game-moi/ban-giao/playtest-161/phim-ban-2.md`, tranh ở `goc/b2-1.webp` tới `b2-8.webp`, `to_phim_2.py` ghép tờ. Tàu mẹ theo `C/48-tau-me-dia/goc/p3-2-game.webp` (Lead chốt P3-2). Cảnh 4 nhìn từ xa theo lời Lead 2026-12-31: "Thu nhỏ nhỏ xuống chút để thấy vụ nổ lớn này từ xa chứ đang hơi gần". Mới là khung tĩnh, chưa tách lớp, chưa thử chuyển động.

## Bàn giao Dev: đủ tám cảnh

| File | Là gì |
|---|---|
| `phim.mjs` | Bộ phát canvas, không phụ thuộc gì. `ve(g, rộng, cao, cảnh, t, anh, yen)`, `CANH[cảnh]` cho số giây và tên hình cần tải. Tự phủ kín mọi cỡ màn, không hở mép |
| `xuat/` | Hình các lớp. Hình `c4-lua`, `c4-vong`, `c6-phut`, `-khac`, `-tia`, `-khoi` nền đen, vẽ cộng sáng (`lighter`) |
| `xem.html` | Xem thử qua máy chủ: `xem.html` (cả phim), `?canh=4` (một cảnh), `&t=2.5` đứng ở một giây, `&yen` giảm chuyển động |
| `tach_4_6.py`, `tach_6_canh.py` | Dựng lại `xuat/` từ `goc/` |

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
| Giữa: ba vòi nhỏ | Phụt lần lượt, khạc ba nhịp rồi tắt ở 1,85, 2,75 và 3,7 | 0,25 | 4,7 |
| Trước: vòi lớn | Phụt từ lòng loa, khạc từ 3,8, nứt và tóe lửa ở 4,6 rồi im, tắt sau cùng | 0,35 | 5,85 |
| Máy quay | Rung theo mỗi lần phụt, nghiêng nhẹ, lùi ra lúc cuối | 0 | 6 |
| Màn | Sáng lên lúc vào, đèn yếu dần rồi tối hẳn | 0 | 0,25, cuối 5,6 tới 6 |

**Sáu cảnh còn lại**

| Cảnh | Giây | Chuyển động chính | Máy quay | Màn lúc vào và ra |
|---|---|---|---|---|
| 1 Ngủ | 5,5 | Tay áp kính 0,35, buông 3,1 tới 4,3. Kén xa tắt đèn lần lượt từ 0,9. Băng và sương lan từ mép vào | Nhích vào chậm | Đen sáng lên, sương trắng kín khung |
| 2 Rời Trái Đất | 5 | Mép cánh lướt qua ống kính tới 1,9. Hàng lửa sáng từ gốc ra đầu cánh 1 tới 2,8 | Tàu thu nhỏ dần, lúc cuối không chạm mép khung | Từ trắng, nháy đỏ ở 4,45 |
| 3 Phóng trạm con | 5,5 | 110 vệt sáng tách khỏi mép cánh, bốn đợt từ 0,3. Ember từ 1,1. Đèn đỏ nhịp 0,84 giây | Bám Ember | Đỏ, chớp trắng ở 5,1 |
| 5 Ember xoay | 5,5 | Trạm xoay 74 độ một giây, đá va ở 2,3 thì xoay nhanh hơn. Mười mảnh trôi, hai mảnh sát ống kính | Rung lúc va, phóng vào sườn trạm từ 4,7 | Từ đen, về đen |
| 7 Trôi rất lâu | 4 | Ember xoay chậm, bụi trôi | Lùi xa suốt cảnh | Từ đen, tối dần từ 2,5 tới đen |
| 8 Tỉnh dậy | 4,5 | Người đứng dậy 0,7 tới 2,6. Hơi lạnh bò sàn, đèn đỏ quét, sao quay ngoài cửa sổ | Từ kén lùi ra tới 3 | Từ đen, về đen |

Mốc cho âm thanh, tính trong từng cảnh: cảnh 3 các đợt phóng 0,3, 1,4, 2,5, 3,6. Cảnh 4 nổ ở 1,1, cắt tiếng ngay sau đó. Cảnh 5 va ở 2,3. Cảnh 6 phụt ở 0,35, tạch ở 4,6.

- **Cỡ:** cả tám cảnh khoảng 2 MB. Tải theo từng cảnh bằng `CANH[n].anh`, cảnh sau tải trong lúc chiếu cảnh trước.
- **Tốc độ:** Edge giả lập 750 x 260 mật độ 3, CPU chậm 4 lần: 124 tới 143 hình một giây, 95% số hình dưới 10,1 ms. Đo trên card đồ họa máy tính, chưa thử iPhone thật.
- **Độ nét:** nền và thân trạm phóng khoảng 1,5 lần trên iPhone ngang mật độ 3, hơi mềm. Tàu, vòi lớn, kén, người đủ nét.
- **Chữ:** Lead 2026-12-31: "đừng cho text vào phim vì sau làm thêm ngôn ngữ khác". Trong hình và mã chỉ có tên trạm EMBER. Phụ đề do game vẽ đè theo ngôn ngữ, dùng vùng 20% dưới cùng, đủ hai dòng. `xem.html?vung` tô vùng đó.

**BỎ bản phác lượt 3** (Lead 2026-12-30: "Tệ quá"). Làm lại theo `projects/game-moi/briefs/dot88-phim-mo-dau-va-bo-neo.md`, chốt dáng tàu mẹ ở `C/48-tau-me-dia/` trước.

Kịch bản: `projects/game-moi/ban-giao/playtest-161/mo-dau.md`, mục "Bản phim". Bảng phác: `to-bang.png`. Thử chuyển động cảnh tàu mẹ vỡ: `canh5-thu.webp`. Đang ở bản phác lượt 3, chờ Lead duyệt mới vẽ kỹ và tách lớp.

## Đổi khi vẽ kỹ (GDM 2026-12-30)

- **Cảnh cuối, ngón tay cử động:** bỏ đôi mắt trong bóng và đèn đỏ quanh viền, vì trông như phim kinh dị. Chỉ còn bàn tay co lại và sương tan dần. Sau đó cắt sang nhìn từ mắt người chơi: hai mi mắt tối mở ra trên nền buồng ngủ, nối thẳng vào cảnh tỉnh dậy đang có. Dùng chung cho cả bốn người.
- Mỗi cảnh ít nhất ba lớp, tổng dưới 3 MB, tải riêng. Phần chính nằm trong vùng 750 x 260. Không vẽ chữ vào tranh, trừ bảng EMBER.
