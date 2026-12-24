# Driftlife và Scrapmaw đủ trạng thái (ART-41) - 2026-12-24

**Ảnh AI (GPT), concept, GDM duyệt 2026-12-24. Phải khai báo nếu dùng trong game.**

| Tờ (1920x1080) | Gồm | Lượt sinh | Ảnh dùng |
|---|---|---|---|
| `arc-eel.png` | Sáu ô: bình thường, cảnh giác, báo đòn (vàng và đỏ), tê liệt, bị bắt, chết | 1/4 | `gen/arc-eel-a-1.png` |
| `skitter-ray.png` | Sáu ô, ô ba là lướt chạy | 2/4 | `gen/skitter-ray-b-1.png` |
| `sting-krill.png` | Sáu ô, ô ba là báo lao chích (vàng) | 1/4 | `gen/sting-krill-a-1.png` |
| `driftmoth.png` | Sáu ô, ô ba là bị đánh, bay đi | 1/4 | `gen/driftmoth-a-1.png` |
| `scrapmaw-pha-1.png` | Neo nguyên, quét xúc tu, neo rạn, neo đứt, rời tổ. Ô so cỡ, ô bắn vào thân, tô đen | 3/4 | Neo nguyên và neo đứt `gen/scrapmaw-pha-1-b-1.png`, neo rạn `gen/scrapmaw-pha-1-a-1.png`, quét và rời tổ `gen/scrapmaw-quet-roi-to-a-1.png` |
| `scrapmaw-pha-2.png` | Vỏ đóng, lao húc, ngực mở, khựng vì điện, lõi vỡ. Ô so cỡ, ô bắn lúc vỏ đóng, tô đen | 1/4 | `gen/scrapmaw-pha-2-a-1.png` |
| `muc-thuong-tich.png` | Bốn loài x ba mức, đổi ở 70% và 30% HP, có cỡ thật | 0 | Vẽ bằng code trên dáng bình thường của bốn loài |

Bốn tờ loài có thêm hàng cỡ thật 108 px mỗi u trên nền game và hàng tô đen. Hàng tô đen của ba loài nhỏ phóng to, ghi rõ mấy lần.

Skitter Ray lượt 1 bỏ vì AI vẽ hai mắt lồi kiểu hoạt hình, thân hẹp. Scrapmaw pha 1 lượt 1 có lõi phòng còn dính da con vật ở ô rời tổ nên vẽ lại, chỉ giữ ô neo rạn vì nứt rõ hơn.

## Chạy lại

Cần Pillow, numpy, scipy. Đứng ở thư mục này.

| Lệnh | Ra |
|---|---|
| `python -X utf8 khung_arc_eel.py`, `khung_ba_loai.py`, `khung_scrapmaw.py`, `ref_scrapmaw.py` | Khung dáng và ref trong `khung/` |
| `bash gen.sh sting-krill a ref-khay-mau-chet` | Sinh một tờ loài (Skitter Ray thêm `v2`, Driftmoth dùng `ref-khay-hong`) |
| `python -X utf8 dung.py [tên hàm]` | Bốn tờ loài |
| `python -X utf8 dung_scrapmaw.py [pha_1 pha_2]` | Hai tờ Scrapmaw |
| `python -X utf8 muc_thuong_tich.py` | Tờ ba mức thương tích |
| `python -X utf8 kiem_bong.py` | Đo sáu dáng tô đen có lẫn nhau không, trên 0,75 là báo lỗi |

Khung pha 1 cắt từ `cinder-trong/gen/c6-v2-a-1.png` (C6 đã duyệt) nên góc nhìn và mặt con vật khớp tờ C6.

Làm bằng code: tách nền ở cỡ gốc (giữ nét mực của ảnh gốc, không đi lại viền), bỏ bóng đổ, loang màu báo đòn, thu khay mẫu chết, vòng tê liệt (tím, màu Stasis Gun), vòng tiến độ và luồng bắt (xanh coban, màu Plasma Tether), vệt hướng, viền nhặt, chớp xám và tia nảy, tia điện hổ phách, che một gốc xúc tu thừa ở ô lao húc, chép thêm một gốc ở ô rời tổ (ảnh gen chỉ có hai), càng đỏ và vùng quét. Thân Sting Krill và Driftmoth kéo về màu tờ 1 bằng `ve_to_1` trong `dung.py`, hàng cỡ thật của Sting Krill dùng viền sáng dày như tờ 1. Bốn loài dùng chung các hàm trong `dung.py`.

## Kiểm tô đen

Tỉ lệ chồng của hai dáng sau khi dời cho khớp nhất, 1 là trùng hết. Cặp gần nhau nhất của mỗi loài:

| Loài | Cặp | Chồng |
|---|---|---|
| Arc Eel | Phóng điện, tê liệt | 0,56 |
| Sting Krill | Bình thường, báo đòn | 0,54 |
| Skitter Ray | Bình thường, bị bắt | 0,63 |
| Driftmoth | Cảnh giác, bị đánh | 0,67 |

## Đổi ở `to-1-bon-driftlife.png`

Skitter Ray sang `#6B9AD4` và bỏ hai chấm trắng ở gốc đuôi, Sting Krill bỏ đèn vàng và đầu càng đỏ, Arc Eel mắt lam băng (`../arc-eel-bac.png` ghi lại theo mắt mới). GDM duyệt lại màu ngày 2026-12-24. Tờ 2 và 3 giữ nguyên bản cũ, đã thay bằng bộ này.

## Mức thương tích

Một dấu nứt chung, lõi chàm và mép sáng, đóng lên thân ở cỡ tính theo px trong game nên loài nhỏ vẫn đọc được. Rạn: 2 đến 3 dấu, màu giữ nguyên. Nứt vỡ: 4 đến 9 dấu, thân xỉn đi. Vị trí dấu do máy chọn, số dấu và cỡ dấu ở bảng `DAU` trong `muc_thuong_tich.py`. Ngưỡng 30% và 70% là REFERENCE trong GDD.

## GDM đã chốt 2026-12-24

GDD: `combat-driftlife.md`, commit `667daff`.

| Việc | Chốt |
|---|---|
| Đòn quét xúc tu | Vung bằng một càng giấu dưới thân, vì ba xúc tu đang căng ở neo |
| Màu báo đòn | Theo loại đòn. Đòn hẹp (lao cắn, lao chích, lao húc) báo vàng. Đòn vùng và đòn nón tầm trên 3 u (phóng điện, quét xúc tu) báo đỏ |
| Vòng tê liệt | Tím nhạt |
| Luồng bắt và vòng tiến độ | Xanh coban |
| Cỡ Scrapmaw (PROPOSED) | Pha 1 cao 3 u, cả vòng quấn rộng 5 u. Pha 2 dài 6 u |

## Còn lỗi, chỗ tự quyết

- Sting Krill và Driftmoth ở cỡ thật chỉ rộng 40 đến 55 px: đọc được màu, dáng chính và vòng sáng, không đọc được mắt, râu.
- Miệng Scrapmaw ở pha 1 (theo tờ C6) rộng khoảng 2 u, ở pha 2 dài 6 u thì khoảng 1,2 u. Lúc chuyển pha miệng vẫn nhỏ đi, ít hơn trước.
- Ở mức nứt vỡ, vết nứt che một phần mắt Skitter Ray và Sting Krill. Hình phóng to của hai loài nhỏ trông nứt nặng hơn cỡ thật.
- Neo rạn tô đen gần giống neo nguyên. Khác nhau nhờ vết nứt, giác hút tắt và mảnh văng, nên trong game cần thêm tiếng.
- GDD ghi pha 1 cao 3 u. Trên màn hình cả vòng quấn rộng 5 u, đúng như tờ C6 đã duyệt. Ô so cỡ pha 1 vẽ 70 px mỗi u cho lọt khung.
- Vòng đỏ của đòn phóng điện vẽ thu nhỏ, trong game bán kính 2,5 u.
- Mẫu chết vẽ là khay giống icon SMP-111 đã có. GDD chỉ ghi "mẫu chết trôi ra có viền nhặt".
- GDD không ghi số gốc xúc tu đứt phải thấy ở mọi góc. Ô lao húc và lõi vỡ thấy ba gốc, ô ngực mở thấy hai, ô vỏ đóng và khựng bị khuất.
- Nền cỡ thật: `C/15-style-citizen-sleeper/map/07-xac-lon-1920.png`, có viền sáng 1 px quanh con vật.
