# GD-083: hàng 55 tới 69 (vật phẩm, công thức)

Người chấm: gd-items | Ngày: 2026-12-23 | Nhánh claude-g15, chưa commit.

Kết quả: 9 THIẾT KẾ ĐẠT, 1 CHỜ BUILD, 5 THIẾU (56, 64, 66, 67, 68).

Đường dẫn tính từ `projects/game-moi/`. `VP` là `gdd/he-thong/vat-pham.md`. Số đo ở mục "Cách đo".

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 55 | Cổng kiểm vật phẩm | THIẾT KẾ ĐẠT | `sim/vat-pham.mjs` thoát 0, in "Số vật phẩm: 146. Công thức: 84. Lỗi kiểm: 0". Chạy `--ghi` trên bản sao: bảng trong VP trùng, chỉ lệch giờ sinh ở `VP:537` | Không |
| 56 | Nguồn nhận và nguồn tiêu | THIẾU | Script chỉ kiểm có nguồn và tiêu, không kiểm nhãn MVP. Đo thêm 37 vật phẩm MVP trong khối ITEM: 36 đạt, STY-102 chỉ tiêu ở sửa KH08 là Sau MVP (`VP:145`, điểm tự quyết 29 ở `VP:697`) | GDM chọn. Đề xuất: tiêu chí trừ vật nhiệm vụ mang sang chương sau (sửa TSV), không đổi nhãn STY-102 |
| 57 | Công thức dùng vật phẩm có thật | THIẾT KẾ ĐẠT | Script 0 lỗi "đầu vào không có trong ITEM LIST". Tab Recipe: 143 dòng nguyên liệu nêu tên cụ thể đều có trong tab ITEM LIST, 0 sai. Nguyên liệu 84 công thức khớp script (16 dòng chỉ khác cách ghi mã loài) | Không |
| 58 | Tài nguyên riêng mỗi dải | THIẾT KẾ ĐẠT | Khối ITEM (`VP:388` tới `VP:403`): Vành đai ngoài 6, Vành đai trong 4, Vùng trung tâm 5, Cradle 1. Script kiểm mỗi dải từ 2 | Không |
| 59 | Biên lợi công thức | THIẾT KẾ ĐẠT | Khối RECIPE `VP:316` trở đi, công thức MVP: COM 1,30 đến 1,45, kiện thô 1,00, kiện tinh 1,10 và 1,15, tiêu hao 1,00. Lồng (RCP-126) lấy đúng GTĐ mẫu sống, không có hệ số | Câu "trừ Lồng cỡ M (0,24)" trong TSV đã lỗi thời: RCP-128 nay không có hệ số và là Sau MVP. Đề xuất GDM bỏ câu đó |
| 60 | Mẫu sống trên hạ | THIẾT KẾ ĐẠT | Khối SPECIES `VP:213` tới `VP:227`: tỉ lệ ròng cỡ S và M từ 1,50 đến 1,80. Sinh thiết cỡ L 0,45, đứng ngoài | Không |
| 61 | Không ghi giá Tally | THIẾT KẾ ĐẠT | Tìm "Tally" trong VP: chỉ có câu trỏ sang kinh tế (nâng cấp, giá thùng, Shop), không có con số giá. Tab Recipe chỉ ghi "Giá Tally ở tab Upgrade" | Không |
| 62 | Đủ số lượng nhãn MVP | THIẾT KẾ ĐẠT | 6 RES, 5 COM, 9 CGO, 6 UPG, 2 CON, 5 dụng cụ cộng chìa TOL-401, loài 111, 112, 113 bắt sống và 114 chỉ hạ. Script kiểm đúng 1 kiện chế (CGO-113) | Không |
| 63 | Không còn dấu chờ | THIẾT KẾ ĐẠT | Đã sửa 4 chỗ cũ trong VP (bảng dưới). Tìm "[CHỜ", "chờ gd", "TBD", "TODO": còn `VP:631` (câu tiêu chí) | Không |
| 64 | Sim vật phẩm | THIẾU | Có: lồng ròng 1,50 đến 1,60 cho 111 tới 113 (`VP:235` tới `VP:237`), bảng GTĐ mỗi giây từng điểm (`gdd/he-thong/kinh-te-tien-trinh.md` khối tay-khoan). Không sim nào in: thời gian làm đầy túi, thu nhập một ngày của chuỗi thô so với chuỗi tinh, mức trội chiến lược nhặt | gd-tech thêm 3 số này vào `sim-chuyen.mjs` hoặc sim kinh tế |
| 65 | Giá trị đồ mỗi chuyến | THIẾT KẾ ĐẠT | `tools/ket-qua/sim-chuyen.md` (2026-12-20) mục 1, chương 1, một người: tệ 84,8, trung bình 102,1 (dòng 24), tốt 104,2, tham 94,6 GTĐ | Không |
| 66 | Thời gian làm đầy túi | THIẾU | Sim không in chỉ số này. Đo tạm: chuyến về vì đầy túi thì túi đầy ở 93% thời lượng chuyến (trung bình), 93 đến 94% ở cả 4 kịch bản, ngoài khoảng 60 đến 70% | Xem phản biện 1. `sim/economy/tham-so.json:197` đang giả định 0,65 |
| 67 | Chuyến dùng đủ khoan, nạy, hạ | THIẾU | Sim không in. Đo tạm, chương 1 một người, chuyến không bị kéo về: trung bình khoan 100%, nạy 97%, hạ 60%, đủ cả ba 58% (tệ 25%, tham 61%, tốt 83%), mục tiêu trên 90% | Phần hạ phụ thuộc xác suất giao chiến `[GIẢ ĐỊNH]` trong `tools/tham-so/chuyen.json`. Xem phản biện 2 |
| 68 | Kiện tinh trên kiện thô | THIẾU | Chương 1 (MVP) chỉ có 1 kiện tinh CGO-113, CGO-111 và 112 là Sau MVP. "Sau chương 1" nằm ngoài MVP, không sim nào đo tỉ lệ này | Đề xuất GDM chuyển hàng này sang Sau MVP |
| 69 | Hiểu vì sao đồ đáng nhặt | CHỜ BUILD | Luật đủ: `VP` mục 1 và 2.2, chỉ số trải nghiệm ở mục 8 | Dev cần một chuyến chơi được có túi Khối, thả đồ, độ hiếm nhìn thấy, về trạm thấy chỗ dùng |

## Đã sửa trong GDD (không đổi luật, số, TSV)

| Dòng | Sửa |
|---|---|
| `VP:3` | Bỏ "chờ gd-qa chấm lại" (`qa/GD-033-vat-pham.md` đã ĐẠT) |
| `VP:18` | Bỏ "Chưa có sim cân bằng (đợt 2)", trỏ sang sim chuyến và kinh tế |
| `VP:582` | Câu cũ "không thể thả cho người khác (đề xuất, chờ gd-character)" trái luật Trao đồ. Thành: chỉ dùng cho người mang, đưa đồng đội bằng Trao đồ (`nguoi-choi.md` mục 2.5) |
| `VP:652` | "gd-combat xác nhận" thành đã khớp `combat-driftlife.md` |

Sau khi sửa: `vat-pham.mjs` 0 lỗi, `validate-gdd.mjs` 0 lỗi.

## Phản biện

1. Hàng 66: trong mô hình sim, túi đầy là quay về ngay, nên thời điểm đầy gần bằng cả chuyến trừ đường về. Muốn đạt 60 đến 70% thì người chơi phải còn việc để làm sau khi túi đầy (bỏ đồ rẻ lấy đồ đắt, đánh, vớt), sim chưa mô hình phần đó. Đề xuất: chưa đổi số, đổi tiêu chí thành tỉ lệ chuyến về vì đầy túi (hiện 83%, kịch bản trung bình) và để GDM chốt khoảng, hoặc chuyển sang chấm khi playtest.
2. Hàng 67: "hạ" là lựa chọn của người chơi. Ép trên 90% chuyến có hạ đi ngược hướng cho chọn bắt hay hạ (bắt sống không tính là hạ trong số đo này). Đề xuất: đổi thành "khoan, nạy, và hạ hoặc bắt".

## Cách đo

- Máy không có Node trong PATH: `ELECTRON_RUN_AS_NODE=1 Code.exe projects/game-moi/sim/vat-pham.mjs`.
- Hàng 56 và 62: đọc khối ITEM, RECIPE, UPG, NODE, REPAIR của VP, mỗi vật phẩm nhãn MVP tìm công thức, điểm khai thác, việc sửa khoang nhãn MVP. Nguồn và tiêu ghi bằng chữ (rơi từ loài, boss, bắt sống, Shop, bán ở cảng) đọc tay.
- Hàng 66 và 67: số đo tạm, không ghi đè `tools/ket-qua/`. Chép `tools/` và `gdd/` sang thư mục tạm, thêm vào bản sao `sim-chuyen.mjs` hai biến (tập điểm đã khai thác, thời điểm `lyDo` là "Túi đầy" trước khi bay về), chạy chương 1, một người, seed 1, 2000 chuyến mỗi kịch bản. Khoan là SLV-102, 103, 105. Nạy là SLV-104. Hạ là `soHa` lớn hơn 0. Chỉ map tổng.

| Kịch bản | Về vì đầy túi | Thời điểm đầy trên thời lượng chuyến | Khoan | Nạy | Hạ | Đủ cả ba |
|---|---|---|---|---|---|---|
| tệ | 79% | 94% | 100% | 98% | 26% | 25% |
| trung bình | 83% | 93% | 100% | 97% | 60% | 58% |
| tốt | 53% | 93% | 100% | 99% | 84% | 83% |
| tham | 90% | 94% | 100% | 97% | 63% | 61% |

## Item MVP làm ví dụ cho hướng dẫn dev (gd-tech)

Hàng 1 tab ITEM LIST (nhặt tay, không cần dụng cụ nên thử được sớm nhất):

| STT | Item name | Type | Nguồn nhận | Nguồn tiêu | Note | Phiên bản |
|---|---|---|---|---|---|---|
| 1 | Mảnh vỏ Cradle | Phế liệu | Mảnh vỡ trôi, Hòm kỹ thuật vỡ, Tấm vỏ lớn, Hòm kỹ thuật Seed (nhánh) | Ép tấm thép, Đóng kiện phế liệu, Chế Bộ kích nguồn, Sửa khoang | Hull Shard. Thường, Khối 1, Vành đai ngoài, MVP | MVP |

Cột không có trên tab mà asset cần (`VP:388`): id RES-101, khối 1, GTĐ 1,0, độ hiếm Thường, dải Vành đai ngoài.
