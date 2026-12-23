# Tri thức phòng Art

Kho này gốc viết cho game mobile. Với The Novent, luật ở `CLAUDE.md` mục 0 thắng. Chỉ lấy nguyên tắc, không lấy cỡ, ngân sách hay định dạng nén dành riêng cho mobile.

Nghiên cứu web và GitHub ngày 2026-11-06. Chủ file: Art Leader. Mỗi file có link nguồn ngay sau luật; dòng `[NHẬN ĐỊNH]` và `[NGUỒN YẾU]` là đề xuất, chưa phải luật cứng, chỉnh lại khi có số đo từ asset đã duyệt.

## 1. Vai đọc gì

Đọc đúng mục, không đọc cả file.

| Vai | Bắt buộc | Khi cần |
|---|---|---|
| art-concept | 10 mục 0-4, 7 | 40 mục 6 (đồng bộ AI), 30 mục 1 (key art cho icon) |
| art-2d | 10 mục 0-2, 7 | 40 mục 3, 6, 7 |
| art-3d | 10 mục 0, 5, 6 | 40 mục 1, 2 |
| art-ui | 20 mục 0-5 | 10 mục 2 (màu, mù màu) |
| art-motion | 20 mục 6-8 | 20 mục 4 (uGUI và tween) |
| art-marketing | 30 toàn bộ | 40 mục 8 (pháp lý asset AI) |
| art-tech | 40 toàn bộ | 10 mục 5, 20 mục 4, 8 |
| art-critic | 10 mục 0, 7; 20 mục 2 | mục của vai đang chấm |

| File | Nội dung |
|---|---|
| `10-art-nen-tang.md` | Đọc quân, màu OKLCH, mù màu, xu hướng casual, quy trình concept, texture Unity, 3D mobile, gate cuối đợt |
| `20-ui-va-motion.md` | Quy đổi pt/px, HUD, vùng chạm, safe area, chữ, tương phản, font, uGUI, juice, bảng timing, VFX mobile |
| `30-art-marketing.md` | Icon store và A/B, cỡ screenshot hiện hành, ad creative, chính sách, quy trình creative, fatigue |
| `35-thiet-ke-logo.md` | 7 nguyên tắc logo (Airey), brief và quy trình nhận diện, phân loại logo theo hình (Müller, Evamy), checklist logo The Novent. Vai đọc: art-marketing, art-concept, phiên logo |
| `40-tech-art-va-ai.md` | Import sprite, ASTC, ngân sách, alpha bleeding, đặc tả cổng kiểm 19 mục, atlas, đồng bộ style AI, tách nền, pháp lý |

## 2. Mâu thuẫn đã xử lý

| Chỗ | Nghiên cứu nói | Phòng áp dụng |
|---|---|---|
| Vùng chạm | Material 48 dp (khoảng 51 px ở 380), Apple 44 pt | Sàn 44 px ở 380 theo luật Nguyễn Anh Thơ; khuyến nghị 48 khi bố cục còn chỗ. Đổi sàn là quyền Nguyễn Anh Thơ |
| Cỡ texture | 10: lũy thừa 2; 40: ASTC chỉ cần cạnh bội 4 | Sprite rời: cạnh bội 4. Atlas và texture 3D: lũy thừa 2, tối đa 2048 |
| Tương phản quân và nền | Sàn WCAG 3:1; mục tiêu 4.5:1 là nhận định | Dưới 3:1 là lỗi chặn; 3:1 đến 4.5:1 thì art-critic ghi cảnh báo |

## 3. Việc rút ra từ nghiên cứu

| Việc | Vai | Nguồn |
|---|---|---|
| Viết cổng kiểm asset Python theo đặc tả 19 mục, hiệu chỉnh ngưỡng bằng bộ asset đầu tiên được duyệt | art-tech | 40 mục 4 |
| Mở OFL.txt từng font đề xuất trước khi dùng thương mại | art-ui | 20 mục 3 |
| Kiểm license PrimeTween trước khi chọn; mặc định LitMotion (MIT) hoặc DOTween | art-motion, art-tech | 20 mục 9 |
| Ghép bảng timing thành preset dùng chung, đo trên máy thật | art-motion | 20 mục 7 |
| Chụp tham chiếu UI thật của game cùng thể loại vào `docs/tham-chieu/` | art-ui | 20 mục 5 |
| Luật ad: mọi cơ chế hiện trong ad phải có trong build | art-marketing | 30 mục 3 |

## 4. Chỗ còn yếu

- Chưa có nguồn chính thức cho ngân sách tam giác 3D casual, ngân sách draw call và dung lượng AAB: đo bằng Profiler ở sản phẩm đầu.
- Layout HUD của game top và xu hướng art Royal Match, Block Blast, Screw Jam: chủ yếu là nhận định, cần ảnh tham chiếu thật.
- Bảng timing ms và ngân sách particle: nhận định, chưa đo.
- Trang Apple HIG không đọc được trực tiếp. Riêng cỡ screenshot App Store đã kiểm lại trên trang Apple ngày 2026-11-06: bắt buộc là "iPhone with Dynamic Island (medium)" 1179x2556 hoặc 1206x2622.
- License repo trong bảng 40 chưa kiểm; art-tech kiểm trước khi đưa vào `tools/`.
