# Tàu mẹ Cradle dáng đĩa bay và trạm Ember (GD-207, GD-212)

Lead 2026-12-30: "tàu mẹ tôi muốn nó kiểu như đĩa bay nó giống một trung tâm trạm vũ trụ cực lớn hơn là hình dáng của một con tàu". Nguyên văn đủ ở `projects/game-moi/briefs/dot88-phim-mo-dau-va-bo-neo.md`. Xem ba dáng A, B, C, Lead nói: "Làm tròn khuyết đi, trông tàu giờ lại to quá" (GDM chuyển), nên bỏ cỡ 44 Ember và vẽ bốn kiểu đĩa khuyết K1 tới K4. Sau đó Lead chọn hướng số 9 trong tờ mười dáng (LOCKED hướng). Xem tờ T, Lead nói: "Làm đi chứ tàu bạn làm xấu quá" (GDM chuyển, 2026-12-31), nên vẽ lại từ đầu thành loạt N. Xem tờ N, Lead đổi hẳn hướng: "tôi muốn nó như con cá đuối nhưng phần mép và đuôi thuôn thuôn dẹt dẹt nhọn ấy chứ toàn là hình khối hộp thôi xấu lắm" (GDM chuyển, 2026-12-31). Hướng này thay vành quanh tháp và mọi tờ T, M, N. **Lead chọn D2 (LOCKED, 2026-12-31)**, rồi góp ý trực tiếp: "Dáng tàu mẹ oke rồi tuy nhiên là nó không giống tàu vũ trụ mẹ lắm, tôi muốn nó công nghệ hơn chút, ở 2 phần cánh mở ra đẹp đẹp làm buồng đầy chứ con tàu này bay bằng gì" và "tôi muốn nó có các modlune đẩy ấy tõe ra vẫn giữ được sự thuôn dẹt mà ko phải làm nổi khối như kia". Bản sửa ở `goc/d2-chuan.webp`, chờ Lead duyệt. Phim mở đầu chỉ phác lại sau khi chọn.

| File | Là gì |
|---|---|
| `goc/d2-chuan.webp` | **Hình chuẩn tàu mẹ.** D2 thêm bốn module đẩy mỗi bên gốc đuôi, xòe như nan quạt, mỗi cái là lưỡi mỏng dẹt cháy cam ở mép sau. Vỏ có mảng giáp, rãnh máy, hàng cửa sổ li ti |
| `goc/d2-roi.webp`, `goc/d2-vo.webp` | Tàu nguyên và tàu nứt đôi trên nền xanh phẳng `#9DB39A`, tách bằng `lay` trong `to_trinh.py` |
| `so-skitter.png` | Tàu đặt cạnh Skitter Ray ở cỡ trong phim và lớp xa: không lẫn, vì tàu có tám module xòe, màu tím và đèn cam |
| `to-d.png` | Lead chọn D2. Tàu dáng cá đuối, thân và cánh liền một khối, mép mỏng, đuôi kim: D1 cánh xòe rộng, D2 cánh vuốt sau, D3 đuôi rất dài, D4 lưng có rãnh sáng lộ lõi (Art đề xuất). `khoi_duoi.py` dựng khối cong đối xứng đúng phối cảnh cho GPT vẽ lên, `to_d.py` ghép tờ, tranh ở `goc/cd1.webp` tới `cd4.webp` (tên `d1` tới `d14` đã dùng cho tờ mười dáng). Đã loại các bản có khe giống mắt, giống mang cá, giống diều giấy. Game có con Skitter Ray cũng dáng cá đuối: tàu khác ở vỏ tím sẫm, đèn cam, mũi trơn không sừng, đuôi không mũi giáo. Bóng D1, D3 gần nó nhất, D4 xa nhất |
| `to-n.png` | Lead đổi hướng, bỏ. Vẽ lại theo cách khác: thử 24 bóng đặc trước, chỉ giữ bóng có một nét cong hay một mũi nêm rõ. Mẫu ánh sáng là tranh splash con thú trong xác tàu (`C/26-splash/goc-c-v3.png`), thôi dùng mẫu màu cắt từ tranh vành vì nó phẳng và rải kín chi tiết. Hai phần ba vỏ chìm trong tối, một nguồn cam ấm, chi tiết dồn vào một hai chỗ, góc nhìn thấp. N1 hai cánh tay ôm cột lò (Art đề xuất), N2 pháo đài, N3 vỏ xếp lớp, N4 cánh cung, N5 vành hở quanh tháp (gần hướng số 9 Lead từng chọn), N6 vỏ giáp đứng. Không đinh ốc, không miếng vá to vì làm tàu nhỏ lại. Tranh liền nền tối, vào phim phải tách lớp. Tranh ở `goc/n*.webp`, `to_n.py` ghép tờ |
| `to-m.png` | Cùng chất vẽ với tờ T. Lead chọn dáng nào ở đây thì vẽ lại theo cách N. Lead 2026-12-31: "Tham khảo wweb tôi gửi rồi gen ấy" (GDM chuyển). Sáu dáng tự vẽ: M1 hai mảng giáp ôm lõi sáng (Art đề xuất), M2 cánh cung ngang, M3 tàu săn lệch bên, M4 vỏ giáp xếp lớp đứng thẳng, M5 hai càng gập, M6 pháo đài bậc thang. Đèn đều cam ấm. Bóng đặc cỡ nhỏ nằm góc phải mỗi ô, sáu dáng không trùng nhau và không trùng T1 tới T4, riêng M6 còn trơn khi thu nhỏ. Trang web Lead gửi và trang namu.wiki đều chặn, chưa xem được ảnh nào, nên chỉ dựa vào mô tả chữ của GDM. Tranh ở `goc/m1.webp` tới `m6.webp`, `to_m.py` ghép tờ |
| `to-t.png` | Không đạt, Lead chê xấu. Lead gửi GDM hai ảnh mẫu tàu mẹ, nói "như này này" (2026-12-31). T1 thân rộng cánh phiến, T2 tàu dài sáu khúc, T3 lưỡi liềm, T4 là 9A khoác vỏ mới. Chỉ lấy cách làm: vỏ chia mảng có vết vá, viền cam ở mép, máy lộ trong khe, đèn xanh ngọc, chòm tháp trên lưng. Ảnh mẫu là tàu của game khác, không để trong repo, không đưa vào máy vẽ. Tranh ở `goc/t1.png` tới `t4.png`, `to_t.py` ghép tờ |
| `9a-tron-bay.png`, `9a-tron-phong.png` | Lead 2026-12-31: "Không cần hiện các khoang thoát hiểm đâu" (GDM chuyển). 9A vành trơn và mỏng hơn, không cửa, không ô khoang: lúc bay thường và lúc phóng trạm con, chỉ thấy vệt sáng tách khỏi vành. Tranh ở `goc/9a-tron.png`, `to_9a_tron.py` dựng hai ảnh |
| `to-v.png` | Lead: "Gen tiếp theo hướng đó ra 10 dáng tàu me". V1 tới V10, đều là vành mỏng quanh tháp giữa có cầu nối. `to_v.py` ghép tờ, tranh ở `goc/v*.webp` |
| `to-9.png` | Bản đầu theo hướng Lead chọn: "Hướng 9 đi nhưng đĩa vành mỏng thôi có các cây cầu nối vào tháp giữa". 9A nghiêng 15 độ, sáu cầu (đề xuất), 9B nghiêng 27 độ, năm cầu, và phác lúc đang gãy. `khung_thap.py` dựng khối 3D đúng tỉ lệ cho GPT tô, `to_9.py` ghép tờ |
| `to-muoi.png` | Mười dáng tròn khác nhau để Lead chọn, có bóng đặc: năm dáng khuyết (1, 2, 4, 5, 10) và năm dáng trạm tròn khác (9, 11 tới 14). Số 3, 6, 7, 8 đã bỏ vì trùng kiểu vành C hoặc không ra khuyết, tranh vẫn ở `goc/`. `to_muoi.py` ghép tờ |
| `to-khuyet.png` | K4 vành khuyết (đề xuất, vẽ sau khi Lead bảo tham khảo cách làm tàu trong Star Wars), K1 trăng khuyết, K2 khuyết sâu, K3 vành chữ C, rộng khoảng 18 Ember, có bóng đặc. `khung_khuyet.py` dựng khung đúng tỉ lệ cho GPT tô, `to_khuyet.py` ghép tờ |
| `to-cradle.png` | Lượt đầu, đã bỏ vì to quá: A xếp tầng, B bánh xe, C lòng chảo, có Ember đúng tỉ lệ |
| `to-ember.png` | Trạm con khác, Ember, Ember khi có đèn rọi |
| `to-ra-hinh.png` | Tám nhóm hình trong game cần đổi vì bỏ neo và đổi dáng Cradle, kèm đề xuất |
| `goc/` | Tranh GPT vẽ. `to_trinh.py`, `ra_hinh.py` ghép tờ |

Tỉ lệ đang dùng: Ember rộng 0,8 cửa khoang, Cradle rộng khoảng 18 lần Ember. Đây là số đo trên tranh, chưa đối chiếu với cỡ trong GDD.

## Hình cũ phải đổi theo D2, làm sau khi Lead duyệt phác phim

| Hình | Đang vẽ | Đổi thành |
|---|---|---|
| `C/49-bo-neo/xuat/neo-xa.webp`, lớp xa cảnh C1.2 | Xác tàu dài | Hai nửa cánh D2 mờ xa |
| `greybox-web/anh/splash/ngu-dong-xa.webp`, ảnh mở màn | Xác tàu dài mũi nhọn ngoài cửa sổ | Hai nửa cánh D2 |
| Mảnh `vg6-mui-tau` | Mũi tàu cũ | Mũi nhọn dẹt của D2 |
| `greybox-web/anh/ui/tranh/map-khong-chu.webp` | Cạnh dầm thẳng dài ở góc trên phải | Nét cong của mép cánh, chỗ đặt giữ nguyên |
