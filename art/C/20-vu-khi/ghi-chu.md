# ART-69 bước 1: tờ ba hướng vũ khí

art-concept, 2026-12-25. Ảnh AI (GPT qua Codex), concept, chưa duyệt. Tờ gửi: `ba-huong-v1.png`.

| File | Là gì |
|---|---|
| `khoi.py` | Bóng dáng và bản khối xám chín món, trục dài lệch tối đa 4,5% so với tờ ART-01, có tự kiểm |
| `to_ba_huong.py` | Cắt món, quy tỉ lệ, ghép Việt (hình đã duyệt), dựng tờ. Chạy: `python -B -X utf8 to_ba_huong.py A-v2-1 B-v3-1 C-v3-1 ba-huong-v1.png` |
| `gen/` | Ảnh GPT, prompt từng lượt, bản khối, hình tô đen không nhãn |

| Hướng | Lượt đã dùng | Bản chọn | Ghi chú |
|---|---|---|---|
| A | 3 trên 6 | v2 | v3 (bình plasma treo dưới cần) bị bộ lọc an toàn của OpenAI chặn, không có ảnh, không thử lại |
| B | 3 trên 6 | v3 | |
| C | 3 trên 6 | v3 | |

## GPT soi hình tô đen 40 px, không nhãn, đảo thứ tự

GPT được cho biết có ba loại (giữ con vật, plasma bắn xa, hàm cắt). Mỗi lần một mạch hỏi mới. Đây không phải người thật.

| Lần | Đúng loại | Sai |
|---|---|---|
| 1, bản v1 | 6 trên 9 | Rifle A, Tether B, Cutter B |
| 2, bản v2 | 5 trên 9 | Tether B, C thành hàm cắt, Cutter B, C thành đồ giữ |
| 3, bản chọn | 9 trên 9 | Không. Tether A và B độ chắc thấp, Tether C và Rifle C vừa, năm món còn lại cao |

## GPT còn chê ở tờ cuối

- Rifle A đậm chất quân sự nhất (tì vai, bình trên lưng giống ống ngắm), Rifle C còn dáng súng trường.
- Tether và Rifle B dễ thành súng đồ chơi vì vỏ trắng cam.
- Rifle C, Tether C: lõi plasma sáng kiểu hiệu ứng, lệch cách tô của nhân vật.
- Cutter C: bánh răng che mất chỗ hai hàm truyền lực.

Lead chọn hướng B, 2026-12-25. Bước tiếp ở cuối `brief-art-69-vu-khi-ba-huong.md`.

## Bản khối bảy món theo công dụng (2026-12-25)

Tờ: `khoi-cong-dung-v1.png`, dựng bằng `khoi_b.py` và `to_khoi.py`. Lead muốn nhìn hình dáng là biết công dụng. `gen/b7-1-v1-1.png`, `gen/b7-2-v1-1.png` là hai ảnh GPT chạy trước khi dừng gọi, vẽ trên khối cũ (`gen/khoi-b7-1.png`, `gen/khoi-b7-2.png`).

Đọc mù bằng subagent không biết dự án, hỏi "dùng để làm gì", không cho biết trước loại. Không phải người thật.

| Lượt | Xem gì | Gọi đúng việc | Sai |
|---|---|---|---|
| 1 | Tô đen 40 px, kèm phóng to | Drill, Cutter, Tether, Thermal | Bộ kích nguồn thành ba lô, Stasis thành vòi hút, Rifle thành cưa xích hoặc que phóng điện |
| 1 | Khối xám có màu plasma và chỗ nóng | Cả 7. Stasis và Rifle chắc thấp | Không |
| 2, đã sửa khối, người đọc dùng model nhỏ hơn | Tô đen 40 px, kèm phóng to | Rifle, Tether (chắc thấp) | Bộ kích nguồn vẫn thành ba lô, Stasis thành đầu phun, Cutter thành kìm siết, Thermal thành mỏ hàn, Drill thành cưa |

Sau lượt 2 đã làm lại Bộ kích nguồn (hộp thấp rộng, dây thòng một bên), chưa đọc mù lại.

## Dáng mới, style bộ trong Demo (2026-12-25)

Tờ: `dang-moi-1-v1.png`, `dang-moi-2-v1.png`, dựng bằng `python -B -X utf8 to_dang.py d1-v1-1 d2-v1-1 d3-v1-1 v1`. Khối màu: `khoi_d.py`. Mẫu style đưa GPT: `gen/mau-style.png`, ghép từ bảy món gốc của mình. Tổng ba lượt GPT: mỗi bộ một lượt, thêm một lượt vẽ chung năm dáng thay.

| Dáng thay | Vì sao | Thành |
|---|---|---|
| Rifle 1 | Nòng to đọc thành súng chống tăng | Nòng mảnh, vòng ngắm to |
| Rifle 2, súng cao áp | Đọc thành súng xịt | Nỏ plasma |
| Stasis 2, đèn pha | Đọc thành máy đục | Đồng hồ cát |
| Tether 2, tay cầm vòng tròn | Đọc thành cuộn dây cáp | Gậy gắp cán thẳng |
| Bộ kích nguồn 2, bình ắc quy | Đọc thành hộp đồ nghề | Cục pin nằm, dây kẹp một bên |

Đọc mù bản cuối: 14 bóng đen 40 px, một subagent không biết dự án, hỏi "để làm gì". Không phải người thật.

| Kết quả | Dáng |
|---|---|
| Đúng việc, 10 dáng | Rifle 2, Cutter 1 và 2, Stasis 2, Bộ kích nguồn 1 và 2, Drill 1 và 2, Tether 2, Thermal 1 (chắc thấp) |
| Chưa ra việc, 4 dáng | Tether 1 (máy cắt ống), Stasis 1 (loa hoặc máy hút), Rifle 1 (mỏ hàn cần dài), Thermal 2 (bàn là, không ra ý cắt băng) |
| Giống vũ khí | Rifle 2 rõ là nỏ, Rifle 1 mức nhẹ |

`gen/khoi-d-1.png`, `gen/khoi-d-2.png` là khối của lượt 1, năm dáng thay nằm ở `gen/khoi-d-3.png`.

## Đồ hai tay (2026-12-25)

Khối: `khoi_e.py`, tờ xem nội bộ `khoi-hai-tay.png`. Lớp Việt cầm hai tay: `tay.py`, tách từ hai dáng đã duyệt. Dựng tờ: `python -B -X utf8 to_hai_tay.py e1-v1-1 e2-v1-1 hai-tay-v1.png`, in luôn hai điểm cầm theo phần trăm. Vẽ: `bash gen/ve-e.sh 1 v1` và `bash gen/ve-e.sh 2 v1`, prompt `gen/p-e1.txt`, `gen/p-e2.txt`.

Một lượt `e1-v1` đã gọi rồi tự dừng sau khoảng một phút khi có tin nhường C1, C2: không có ảnh.

| Đọc mù khối (subagent, không phải người thật) | Đúng ý | Còn sai |
|---|---|---|
| Lần 1 | Cưa đĩa, cưa xích, sào gắp, Rifle (súng bắn tỉa), Tether A | Stasis, hai Thermal |
| Lần 2 | Như trên, Rifle chắc vừa | Stasis (súng bắn đinh), Thermal A (xẻng), Thermal B (cây lau). Rifle và Stasis dễ nhầm ở 40 px |

Sau lần 2 đã sửa, chưa đọc mù lại: ống ngắm Rifle cao hơn, bình khí Stasis thành khối tròn lớn, lưỡi Thermal A cong nhọn, đầu Thermal B hình mũi giáo.

Lưỡi cưa của Salvage Cutter: khối đã có đĩa và xích đủ hình dưới tấm chắn, tách thành lớp riêng sau khi Lead chọn dáng.

## Bậc 1 vào Demo (2026-12-25)

Lead chốt "Lấy cả ba dáng A". Chạy theo thứ tự: `cat_bay.py` (cắt bảy món ra `bay-mon/`, sửa Stasis, dựng đĩa cưa 16 răng), `../19-file-ve/vat-pham/vu_khi_b1.py` (file nhiều lớp và hình xuất), `dua_vk_vao_game.py` (chép vào Demo, giữ khóa xuất rồi mới chạy).

| Việc | Cách làm |
|---|---|
| Bình khí Stasis | Thu còn 0,67, nòng kéo dài bằng chính đoạn nòng sạch, vòng miệng nòng vẽ thêm. Không gọi GPT |
| Đĩa cưa | Lấy cung dưới thấy được, xoay ghép đủ vòng, ruột đĩa vẽ lại vì bị cánh tay che |
| Kim | Hình kim rời trên tờ e2, dùng luôn cho kim cắm ở nòng |
| Số cho Dev | `projects/game-moi/ban-giao/art/vu-khi-bac-1.md` |
| Blueprint | Lớp Hình vẽ của BPR-111, BPR-112 rút nét từ dáng mới |

Icon làm lại 2026-12-25: bốn món dài xoay chéo, Rifle và Stasis bỏ báng, chạy `vu_khi_b1.py --icon`. Việc còn lại:

- Dáng tay cầm hoãn tới khi Lead chốt bộ nhân vật. Hai điểm cầm đã ghi ở `vu-khi-bac-1.md`.
- Chưa xem bảy món trong Kho và Xưởng, chưa bắn thử từng món. Tia bắn và đĩa cưa quay là việc của Tech Lead.

## Icon bậc 2 (ART-75)

Sáu món (TOL-401 không có bậc 2), chỉ icon. Chạy trong `bac-2/`: `icon_b2.py mau`, rồi `loat.tsv` qua hàng đợi GPT, rồi `icon_b2.py cat` và `icon_b2.py so`. Dùng hai lượt GPT. Tờ so: `bac-2/so-bac-1-2.png`. Art Lead duyệt 2026-12-25, vào Demo bằng `dua_vk_vao_game.py`.

Lỗi ở bậc 1, đã sửa: lúc cắt nền xám, thép sáng của Rifle bị coi là nền nên mất hai mảng ở loa ống ngắm và mép trên nòng. `va_rifle` trong `cat_bay.py` lấy lại từ tranh GPT. Sáu món còn lại đã so với tranh gốc, không mất mảng nào.
