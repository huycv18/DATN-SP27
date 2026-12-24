# Vành đai ngoài: cảnh SF1, nền map K20, thử Skitter Ray - 2026-12-24

**Ảnh AI (GPT), concept, người dùng duyệt 2026-12-24. Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau.

K20 và thử Skitter Ray ghép bằng code từ ảnh đã có (0 lượt). SF1 làm lại sau khi bản ghép mảnh rời bị trả: đủ 4 lượt sinh trên 4 (dáng bay 1, nền 3). Dựng lại từ `art/`: `python -X utf8 C/16-concept-art-v2/vanh-dai/dung.py`.

## Bản trình

| File (1920x1080) | Gồm |
|---|---|
| `sf1-vanh-dai-ngoai.png` | Tranh minh họa: Việt (cao khoảng 320 px) và Niamh bay về trạm Ember dáng C, bóng tàu mẹ phía sau, 5 Driftmoth, 1 Arc Eel. Ghi "Không theo tỉ lệ game" |
| `to-k20-cac-lop.png` | 6 lớp và bộ 4 mảnh vỡ. Đã bỏ số độ phủ trên tờ, game dùng số khác |
| `ghep-thu-1920x1080.png` | Ghép thử đủ lớp, không nhân vật |
| `ghep-thu-gameplay.png` | Ghép thử cho K20 (Việt 108 px), bản SF1 đầu. Ghi "Không theo tỉ lệ game": vật trong cảnh không theo cỡ GDD |
| `to-skitter-ray-truoc-sau.png` | Skitter Ray trước và sau |

File rời: `lop/` (6 PNG, lớp trên nền trời trong suốt), `kit/` (4 mảnh đủ màu: ống hầm, vách cửa, tấm vỏ, thiên thạch), `skitter-ray-sang.png`.

## Nguồn

| Hình | Lấy từ |
|---|---|
| Nền SF1 | `canh-v1-1.png` (GPT, `prompt-canh-v1.txt`), người dùng chọn 2026-12-24. Hai bản ít đổ nát hơn (v2, v3) bị loại vì tàu mẹ và xác tàu khó nhận ra, chỉ còn trên máy |
| Việt, Niamh đang bay | `bay-v1-1.png` (GPT, `prompt-bay-v1.txt`, sửa từ hình hai người đã chốt, ref turnaround đồ ngoài). Đốm trắng thừa cạnh lửa của Niamh xóa bằng code |
| Driftmoth, Arc Eel | `C/15-.../quai/driftmoth.png`, `driftlife/arc-eel-bac.png`, ghép và chỉnh màu bằng code |
| Mảnh vỡ, khoang, thân tàu mẹ của K20 | `C/15-style-citizen-sleeper/map/02-bai-vo-1920.png` |
| Thiên thạch K20 | `.../map/08-thien-thach-bang-1920.png` |
| Ảnh thử gameplay | Vỏ `tram/01-ember-v1-1.png`, góc nghiêng `nhan-vat/ref/turnaround-*-chua-voi.png`, vòi từ `trang-bi-mac/lap.py`, lửa từ `nhan-vat/voi.py` |
| Vòi đẩy bậc 0 và lửa ở SF1 | `nhan-vat/voi.py` (ART-50, 2026-12-24). Lửa vẽ sẵn trong `bay-v1-1.png` phụt từ sau đèn, xóa bằng code rồi thay bằng lửa ở miệng vòi |

Hai tờ `sf1-vanh-dai-ngoai.png` và `ghep-thu-gameplay.png` dùng Arc Eel mắt trắng xanh từ 2026-12-24 (Art Lead đồng ý), vì màu đỏ chỉ dành cho báo đòn. So với bản trước, chỉ vùng Arc Eel đổi. ART-50 cùng ngày: chỉ vùng vòi và lửa đổi, nhãn giữ nguyên. Cỡ lửa theo `LUA` trong `nhan-vat/voi.py`.

## Lớp

Theo luật map mới (2026-12-24): ít đổ nát, ít chi tiết. Bỏ khung gãy, khúc giàn, thanh dầm và dây cáp L0. L2 và L3 còn 5 mảnh, chừa trống lớn quanh người. L1 bỏ viền sáng.

| Lớp | Sáng trung vị (0 đến 255) | Phủ | Nét |
|---|---|---|---|
| L1 | 107 | 4% | đủ |
| L2 | 66 | 14% | đã xóa nét mảnh |
| L3 | 52 | 8% | không |

Cột Phủ là số đo của tờ mẫu này, game dùng số khác và còn chỉnh.

Sương, nhòe, bão hòa theo `do-sau-thi-giac.md` mục 3 (PROTOTYPE). **Đề xuất khác GDD:** trần sáng L2 45% (GDD 60%) để tối hơn L1 rõ, mật độ L2 và L3 thấp hơn mục 5 (25% và 20%), L1 không viền 2 px. Lớp trong `lop/` đã nướng sẵn sương và nhòe. Vào Unity nên dùng mảnh trong `kit/` và để shader làm.

## Skitter Ray

| Bản | Trên trời navy lẫn mép đá (tờ trình) | Trên đá L2 (xấu nhất) |
|---|---|---|
| Đợt 1 `#4250B9` | 2,8 : 1 | 1,7 : 1 |
| Nâng sáng `#6B9AD4` | 6,3 : 1 | 3,9 : 1 |
| Nâng sáng, viền 2 px | 6,8 : 1 | 4,1 : 1 |

Số đổi so với bản trước vì nền ghép thử đã đổi.

Đề xuất: nâng sáng, không viền. Viền chỉ thêm 0,2 đến 0,5 và dễ lẫn với viền vật nhặt của L1. Đổi lại màu chàm sẫm của loài thành lam vừa. Chưa đè bản đợt 1.

## Còn lỗi

SF1:
- Nhiều đổ nát hơn luật map mới của Lead. Giữ vì đây là tranh minh họa, cần Lead xem.
- Driftlife là hình ghép, nét mịn và phẳng hơn nét vẽ của nền. Arc Eel thấy rõ nhất.
- Đùi Việt ở dáng bay dày hơn turnaround một chút.
- Nền sinh ở 1672x941 rồi phóng lên 1920x1080, nét hơi mềm.
- Vỏ Ember sáng đèn cửa nhưng chưa hắt sáng ra quanh. Chưa tách lớp, chỉ là tranh phẳng.

K20 và ảnh thử:
- Ít mảnh nên lặp: vách cửa, thiên thạch, ống hầm xuất hiện ở hai lớp.
- Lớp chỉ rộng đúng 1920x1080, chưa dư mép để chạy parallax.
- Chưa vẽ bóng của vật L1 đổ xuống L2 (mục 4.3). Chưa đo trần tương phản 22% của L2 đến L4 (mục 4.4).
- Mảnh cắt từ map phóng 1920 nên nét hơi mềm. Hai map nguồn chưa được duyệt riêng.
- Ảnh thử gameplay: hai người là dáng đứng xoay nghiêng, chỉ để thử cỡ.

## Khác tài liệu cũ

`ke-hoach-concept-art.md` ghi SF1 chỉ có Việt. Bản này theo yêu cầu mới, có cả Niamh. SF1 là tranh minh họa nên không theo cỡ 108 px và không vẽ vòng màu slot (theo người giao việc).
