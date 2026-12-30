# Tàu mẹ Cradle dáng đĩa bay và trạm Ember (GD-207, GD-212)

Lead 2026-12-30: "tàu mẹ tôi muốn nó kiểu như đĩa bay nó giống một trung tâm trạm vũ trụ cực lớn hơn là hình dáng của một con tàu". Nguyên văn đủ ở `projects/game-moi/briefs/dot88-phim-mo-dau-va-bo-neo.md`. Xem ba dáng A, B, C, Lead nói: "Làm tròn khuyết đi, trông tàu giờ lại to quá" (GDM chuyển), nên bỏ cỡ 44 Ember và vẽ bốn kiểu đĩa khuyết K1 tới K4. Sau đó Lead chọn hướng số 9 trong tờ mười dáng (LOCKED hướng). **PHÁC, chờ Lead chọn một trong V1 tới V10, hoặc 9A, 9B.** Phim mở đầu chỉ phác lại sau khi chọn.

| File | Là gì |
|---|---|
| `9a-tron-bay.png`, `9a-tron-phong.png` | **Mới nhất, chờ Lead xem.** Lead 2026-12-31: "Không cần hiện các khoang thoát hiểm đâu" (GDM chuyển). 9A vành trơn và mỏng hơn, không cửa, không ô khoang: lúc bay thường và lúc phóng trạm con, chỉ thấy vệt sáng tách khỏi vành. Tranh ở `goc/9a-tron.png`, `to_9a_tron.py` dựng hai ảnh |
| `to-v.png` | Lead: "Gen tiếp theo hướng đó ra 10 dáng tàu me". V1 tới V10, đều là vành mỏng quanh tháp giữa có cầu nối. `to_v.py` ghép tờ, tranh ở `goc/v*.webp` |
| `to-9.png` | Bản đầu theo hướng Lead chọn: "Hướng 9 đi nhưng đĩa vành mỏng thôi có các cây cầu nối vào tháp giữa". 9A nghiêng 15 độ, sáu cầu (đề xuất), 9B nghiêng 27 độ, năm cầu, và phác lúc đang gãy. `khung_thap.py` dựng khối 3D đúng tỉ lệ cho GPT tô, `to_9.py` ghép tờ |
| `to-muoi.png` | Mười dáng tròn khác nhau để Lead chọn, có bóng đặc: năm dáng khuyết (1, 2, 4, 5, 10) và năm dáng trạm tròn khác (9, 11 tới 14). Số 3, 6, 7, 8 đã bỏ vì trùng kiểu vành C hoặc không ra khuyết, tranh vẫn ở `goc/`. `to_muoi.py` ghép tờ |
| `to-khuyet.png` | K4 vành khuyết (đề xuất, vẽ sau khi Lead bảo tham khảo cách làm tàu trong Star Wars), K1 trăng khuyết, K2 khuyết sâu, K3 vành chữ C, rộng khoảng 18 Ember, có bóng đặc. `khung_khuyet.py` dựng khung đúng tỉ lệ cho GPT tô, `to_khuyet.py` ghép tờ |
| `to-cradle.png` | Lượt đầu, đã bỏ vì to quá: A xếp tầng, B bánh xe, C lòng chảo, có Ember đúng tỉ lệ |
| `to-ember.png` | Trạm con khác, Ember, Ember khi có đèn rọi |
| `to-ra-hinh.png` | Tám nhóm hình trong game cần đổi vì bỏ neo và đổi dáng Cradle, kèm đề xuất |
| `goc/` | Tranh GPT vẽ. `to_trinh.py`, `ra_hinh.py` ghép tờ |

Tỉ lệ đang dùng: Ember rộng 0,8 cửa khoang, Cradle rộng khoảng 18 lần Ember. Đây là số đo trên tranh, chưa đối chiếu với cỡ trong GDD.
