# 20 - UI và Motion/VFX cho game puzzle casual màn dọc (Unity 6)

Đối tượng: UI Artist, Animator & VFX Artist. Viewport kiểm 380 px (rộng). Ngày nghiên cứu: 2026-11-06.
Quy ước: số có URL là đã đọc nguồn; `[NHẬN ĐỊNH]` là suy luận hoặc quy ước đề xuất, chưa có nguồn chuẩn; `[NGUỒN YẾU]` là số lấy từ blog hoặc tổng hợp thứ cấp, phải đo lại trên máy thật.

## 0. Quy đổi đơn vị (dùng cho mọi số bên dưới)

- Canvas Scaler tham chiếu 1080x1920, Match = 1 (khớp chiều rộng) cho màn dọc. [NHẬN ĐỊNH] Chiều rộng cố định, chiều cao co giãn theo tai thỏ và tỉ lệ 19.5:9 đến 16:9.
- 1080 px ref / 360 pt = 3 px ref cho mỗi pt (hoặc dp). Ở viewport kiểm 380 px: 1 pt ~ 1.05 px. [NHẬN ĐỊNH]
- Canvas Scaler "Scale With Screen Size" có Reference Resolution và Screen Match Mode (Match Width or Height / Expand / Shrink). https://docs.unity3d.com/Packages/com.unity.ugui@2.0/manual/script-CanvasScaler.html
- Mọi số dưới đây ghi cả pt và px ref 1080 để UI Artist export trực tiếp.

## 1. Cấu trúc HUD và màn

Nguồn thứ cấp về layout Royal Match và Candy Crush rất thưa; phần này chủ yếu là [NHẬN ĐỊNH] dựa trên quy ước thể loại. Cần Nguyễn Anh Thơ hoặc artist chụp ảnh tham chiếu thật ở Game UI Database, Interface In Game, Lazyweb (mục 5).

- Chia màn dọc 3 vùng: Top bar (trạng thái, nút phụ), Giữa (bàn chơi, ưu tiên diện tích lớn nhất), Bottom (booster, nút hành động). [NHẬN ĐỊNH]
- Đặt nút hành động thường xuyên (booster, undo, shuffle) ở nửa dưới màn. Nghiên cứu Hoober cho thấy khoảng 49% người dùng cầm một tay; con số 75% thao tác bằng ngón cái bị gán nguồn không nhất quán, và Hoober đã nói bản đồ thumb zone cũ là sai. Dùng như hướng, không dùng như số cứng. [NGUỒN YẾU] https://addyosmani.com/blog/touch-friendly-design/ ; https://gizmodo.com/were-designing-apps-wrong-for-huge-smartphones-1651751412
- Nút phá hoại hoặc đắt tiền (Pause, Quit, mua bằng tiền thật) đặt xa vùng ngón cái hoặc có popup xác nhận. [NHẬN ĐỊNH]
- Mỗi màn chỉ 1 CTA chính (Play, Next, Continue): lớn nhất, màu bão hòa nhất, nằm ở nửa dưới. Nút phụ (Home, Retry, Share) nhỏ hơn 1 bậc và tương phản thấp hơn. [NHẬN ĐỊNH]
- Win: thứ tự đọc là danh hiệu/sao, phần thưởng, nút Next. Lose: lý do thua, đề nghị cứu (continue), nút Retry. Lose không dùng đỏ lấp toàn màn; giữ giọng nhẹ. [NHẬN ĐỊNH]
- Booster đếm số lượng bằng badge góc trên phải icon; trạng thái 0 hiển thị dấu "+" dẫn tới Shop. [NHẬN ĐỊNH]
- Bàn chơi không bị HUD che: chừa top bar và bottom bar ngoài khung bàn, không chồng lên quân. [NHẬN ĐỊNH]

## 2. Số đo: vùng chạm, safe area, chữ, tương phản

### 2.1 Vùng chạm

| Chuẩn | Giá trị | Nguồn |
|---|---|---|
| Apple HIG | 44 x 44 pt (60 x 60 cho visionOS) | Trang HIG không tải được; số lấy từ tri thức mô hình, cần kiểm lại. [NGUỒN YẾU] https://developer.apple.com/design/human-interface-guidelines/accessibility |
| Material / Android | 48 x 48 dp, cách nhau tối thiểu 8 dp | https://support.google.com/accessibility/android/answer/7101858 |
| WCAG 2.2 AA | 24 x 24 CSS px (AAA 44 x 44) | https://ezud.com/touch-target-sizes-mobile-accessibility/ [NGUỒN YẾU] |

- Vùng chạm tối thiểu 48 pt = 144 px ref (~51 px ở viewport 380). Icon nhìn thấy được nhỏ hơn, mở rộng bằng padding trong suốt (Image với Raycast Target, không vẽ). Material xác nhận icon 24 dp + padding = 48 dp. https://support.google.com/accessibility/android/answer/7101858
- Khoảng cách giữa 2 nút kề nhau >= 8 pt = 24 px ref. Con số 8 dp là khuyến nghị, không phải ngưỡng đã được chứng minh. https://lists.w3.org/Archives/Public/public-low-vision-a11y-tf/2019Jan/0034.html
- Nút CTA chính cao >= 64 pt (192 px ref), rộng >= 50% chiều rộng màn. [NHẬN ĐỊNH]
- Nút trên cạnh dưới màn: chừa >= 34 pt phía dưới (home indicator iPhone, xem 2.2).

### 2.2 Safe area

- Dùng `Screen.safeArea` của Unity; không đặt UI tương tác ngoài rect này. Gốc tọa độ bottom-left. https://docs.unity.com/en-us/engine/6000.3/script-reference/unityengine/screen/safearea
- Dựng 1 SafeAreaRoot dưới Canvas, chứa top bar, HUD, nút; chỉ nền full-bleed để ngoài. Đừng animate anchor trên cùng RectTransform với SafeArea. https://docs.unity3d.com/Packages/com.unity.ugui@2.6/manual/script-SafeArea.html
- Android: status bar và navigation bar không nằm trong `Screen.safeArea` trừ khi bật overlap. https://docs.unity.com/en-us/engine/6000.3/script-reference/unityengine/screen/safearea
- iPhone 12/13: 390x844 pt, inset trên 47, dưới 34. iPhone 17 Pro: 402x874 pt, inset trên 62, dưới 34. Thiết kế chừa >= 62 pt trên và 34 pt dưới. https://useyourloaf.com/blog/iphone-13-screen-sizes/
- Nền (background) phủ tràn ra ngoài safe area; kiểm trên 16:9, 19.5:9, 20:9. [NHẬN ĐỊNH]

### 2.3 Cỡ chữ và cấp chữ

- Cỡ chữ tối thiểu Apple mặc định: 11 pt (Caption 2); body 17 pt. [NGUỒN YẾU] https://developer.apple.com/design/human-interface-guidelines/accessibility
- Quy ước cho game: chữ phụ >= 12 pt (36 px ref), chữ thông tin thường >= 14 pt (42 px ref), số/nhãn trên nút >= 18 pt (54 px ref), tiêu đề popup >= 24 pt (72 px ref). [NHẬN ĐỊNH]
- Giới hạn 4 cấp chữ cho toàn game: Title, Heading, Body, Caption (+ riêng 1 cấp Number cho số lớn). Mỗi cấp 1 style TMP, không lẻ. [NHẬN ĐỊNH]
- Ở viewport 380 px, chữ Caption không nhỏ hơn 12 px thực. Kiểm bằng ảnh chụp thật, không chỉ Game view. [NHẬN ĐỊNH]

### 2.4 Tương phản

- WCAG 2.x: chữ thường >= 4.5:1, chữ lớn (>= 18 pt hoặc 14 pt đậm) >= 3:1; ngưỡng cứng, 4.499 là trượt. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Thành phần không phải chữ (icon, viền nút, thanh tiến độ) >= 3:1 theo 1.4.11. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html [NGUỒN YẾU, trang chỉ ngụ ý]
- Chữ trắng có outline tối trên nền màu bất kỳ vẫn phải đạt 3:1 giữa chữ và outline (đo lõi chữ so với viền). [NHẬN ĐỊNH]
- Không dùng màu làm kênh phân biệt duy nhất (thêm icon hoặc hình dạng): quân puzzle, trạng thái nút. [NHẬN ĐỊNH]

## 3. Font, outline, nút bóng

- Font miễn phí bản quyền thương mại: Google Fonts phát hành theo SIL OFL 1.1 hoặc Apache 2.0, được dùng thương mại; chỉ cấm bán lại file gốc và dùng tên Reserved Font Name khi sửa. https://morethandigital.info/en/10-best-font-websites-awesome-free-fonts-commercial-personal-use/ [NGUỒN YẾU]
- Ứng viên cho casual: Lilita One, Fredoka, Baloo 2, Luckiest Guy, Nunito (body). Tôi chưa xác nhận từng giấy phép từ trang Google Fonts (trang tải không ra nội dung); mở OFL.txt của từng font và lưu vào repo trước khi dùng. [NGUỒN YẾU] https://fonts.google.com/specimen/Lilita+One
- Chọn 1 font display (tiêu đề, số, nút) + 1 font body dễ đọc. Tối đa 2 họ font. [NHẬN ĐỊNH]
- Font phải có đủ glyph tiếng Việt (dấu) nếu có localization vi; kiểm "ặ ể ữ ơ" trước khi chốt. [NHẬN ĐỊNH]
- TextMeshPro SDF: Atlas Resolution tối đa 2048x2048 cho mobile; sampling point size khoảng 50-70; padding khoảng 1:10 so với sampling size (60 sampling : 6 padding). https://learn.unity.com/tutorial/textmesh-pro-font-asset-creation?uv=2019.3
- Padding lớn hơn cho outline dày và glow; nếu giá trị material gần tối đa thì tỉ lệ sampling/padding quá nhỏ. https://docs.unity3d.com/Packages/com.unity.textmeshpro@3.2/manual/FontAssetsCreator.html
- Mobile: dùng static font asset, atlas nhỏ, tránh cập nhật text mỗi frame. [NGUỒN YẾU] https://skills.cat/skills/creator-hian/claude-code-plugins/unity-textmeshpro
- Outline và đổ bóng chữ: làm bằng material preset TMP (Outline + Underlay) dùng chung, không tạo material mới cho mỗi nhãn. [NHẬN ĐỊNH] Mỗi material khác nhau là 1 batch khác nhau.
- Outline chữ casual: dày ~8-12% cỡ chữ, màu tối cùng tông (không đen thuần), Underlay lệch xuống 1 nấc, softness thấp. [NHẬN ĐỊNH]
- Nút "bóng" casual (glossy): 4 lớp - viền ngoài tối, thân gradient, highlight trắng mờ nửa trên (rounded rect nhỏ hơn thân), "đáy dày" 3D tối hơn dưới cùng. [NHẬN ĐỊNH]
- Mỗi nút CTA có 4 trạng thái: Normal, Pressed (dịch xuống bằng độ dày đáy, scale 0.96-0.97), Disabled (xám bão hòa thấp, không tắt hẳn), Highlighted. [NHẬN ĐỊNH]
- Bảng màu CTA: dùng 1 màu nóng (xanh lá hoặc cam) cho CTA, và không dùng cùng màu đó cho nút khác trong cùng màn. [NHẬN ĐỊNH]

## 4. Asset UI trong Unity

### 4.1 9-slice

- Sprite chia 9 phần: 4 góc giữ nguyên, cạnh co theo 1 trục, giữa co 2 trục. Image Type = Sliced; Tiled lặp thay vì kéo. https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/9-slice/9-slicing
- Đặt border trong Sprite Editor (L, B, R, T tính px). Sprite 9-slice chỉ hỗ trợ Box Collider 2D hoặc Polygon Collider 2D. https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/9-slice/9-slicing
- Vẽ nền nút, panel, popup ở kích thước nhỏ nhất có thể (ví dụ 128-256 px) với bo góc đủ lớn; giữ vùng giữa là màu phẳng hoặc gradient dọc để co không méo. [NHẬN ĐỊNH]
- Highlight bóng và texture không đặt vào vùng co; tách thành lớp riêng Image khác. [NHẬN ĐỊNH]
- Mesh Type Full Rect cho sprite sliced/tiled; Pixels Per Unit ảnh hưởng độ lớn vùng border. [NGUỒN YẾU, trang Unity không nêu] https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/9-slice/9-slicing

### 4.2 Atlas

- Dùng Sprite Atlas, gom theo màn hoặc luồng (HUD, Popup, Shop) để giảm draw call; tránh trộn sprite ít dùng vào atlas luôn mở. [NHẬN ĐỊNH] https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/atlas.md
- Kích thước atlas UI mobile <= 2048x2048; quá lớn tốn RAM và không tương thích máy yếu. [NHẬN ĐỊNH]
- Chữ TMP không nằm trong Sprite Atlas: xen kẽ Image/Text/Image làm vỡ batch; sắp thứ tự hierarchy để nhóm cùng atlas liền nhau. [NHẬN ĐỊNH]

### 4.3 UGUI hay UI Toolkit

- Unity 6.x docs: runtime khuyến nghị uGUI, UI Toolkit là phương án thay thế; uGUI mạnh ở UI trong thế giới 3D, VFX với shader và material tùy biến, tích hợp Animation Clips và Timeline. https://docs.unity.com/en-us/engine/6000.0/manual/uitoolkits/ui-system-compare.md
- UI Toolkit hơn ở: data binding, transition animation, SVG, textureless, quản lý style chung, dynamic atlas. Không có tích hợp Animation Clips và Timeline. https://docs.unity.com/en-us/engine/6000.0/manual/uitoolkits/ui-system-compare.md
- Quyết định cho game puzzle có nhiều VFX và animation: dùng uGUI. [NHẬN ĐỊNH] Hỏi Dev nếu team muốn UI Toolkit để tái dùng cho tool nội bộ.
- Canvas: tách Canvas tĩnh (nền, khung) và Canvas động (số thay đổi, animation) để không rebuild cả lưới. [NHẬN ĐỊNH]
- Tắt Raycast Target trên mọi Image/Text không tương tác. [NHẬN ĐỊNH]

## 5. Thư viện tham khảo UI

- Game UI Database: tìm theo thể loại và thành phần; trang chặn truy cập tự động (403) nên chưa đọc được nội dung. https://gameuidatabase.com [NGUỒN YẾU]
- Interface In Game: duyệt theo thể loại, theme, thành phần (menu, inventory, map...), có phỏng vấn UI designer. https://interfaceingame.com
- Lazyweb: thư viện ảnh app/game gồm Royal Match. https://lazyweb.com/company/royal-match [NGUỒN YẾU]
- Cách dùng: mỗi hạng mục màn (win, lose, shop, booster, map) chụp >= 5 game cùng thể loại, ghi vị trí CTA, số nút, số cấp chữ vào bảng tham chiếu. [NHẬN ĐỊNH]

## 6. Game feel / juice

### 6.1 Nguyên tắc

- "Juice It or Lose It" (Jonasson và Purho, GDC Europe 2012): lấy 1 game Breakout nhàm, thêm màu, tween/easing, flash màn hình để làm vui hơn. https://gdcvault.com/play/1016487/Juice-It-or-Lose
- "The Art of Screenshake" (Jan Willem Nijman, Vlambeer): thêm từng lớp phản hồi vào 1 game bắn; mỗi lớp cải thiện cảm giác. Hit stop khoảng 10-20 ms khi chạm theo cách làm của Vlambeer, nhưng số này đến từ phỏng vấn, không từ slide. [NGUỒN YẾU] https://infovore.org/?p=5275
- Hit stop dài và quá thường xuyên gây khó chịu (ý kiến cộng đồng). https://gamejuice.pages.dev/articles/screen-shake-guide [NGUỒN YẾU]
- Nguyên tắc cốt lõi: anticipation (lùi trước khi tới), squash and stretch, overshoot (vượt rồi hồi), follow-through, hit stop, shake, flash, âm thanh khớp hình. [NHẬN ĐỊNH] Tên gọi là kiến thức chung về animation, không có nguồn trực tiếp trong đợt này.
- Juice tỉ lệ thuận với tầm quan trọng của sự kiện: tap nhỏ = nhỏ, combo lớn = lớn. Không dùng 1 hiệu ứng cho mọi sự kiện. [NHẬN ĐỊNH]
- Phản hồi đầu tiên (chạm) phải xuất hiện trong cùng frame, không chờ logic. [NHẬN ĐỊNH]

### 6.2 Checklist juice cho puzzle

| Sự kiện | Lớp phản hồi tối thiểu | Lớp nâng cao |
|---|---|---|
| Chạm / chọn quân | scale 1.0 -> 1.1, flash trắng nhẹ, âm tap | squash nhẹ khi nhả, viền sáng |
| Quân di chuyển / hoán đổi | easing OutQuad hoặc OutBack, đổi chỗ không đứng im | stretch theo hướng đi, bụi/vệt nhẹ |
| Ghép đúng | pop scale 1.0 -> 1.2 -> 0, particle nhỏ, âm tăng cao độ | hit stop 2-3 frame, shake 2 px |
| Ghép sai / không hợp lệ | rung ngang 3 chu kỳ, âm trầm | quân đỏ nhạt 100 ms |
| Nổ / clear nhiều quân | burst particle, flash viền, shake 4-8 px 150 ms | slow-mo 80 ms, chromatic nhẹ |
| Combo | số combo scale đẩy lên mỗi bậc, cao độ âm tăng theo bậc | mỗi bậc tăng 1 lớp VFX |
| Win | popup bật lên, sao nảy lần lượt, confetti | camera zoom nhẹ vào bàn cờ |
| Lose | quân mờ dần, popup trượt xuống | rung nhẹ rồi tĩnh |

Toàn bộ bảng là [NHẬN ĐỊNH] (tham số đề xuất, không có nguồn).

## 7. Timing và easing

### 7.1 Bảng timing đề xuất

Số lấy từ tổng hợp thứ cấp và quy ước, đo lại trên máy thật và với người chơi. Chặn trên chung cho UI chuẩn khoảng 300 ms. [NGUỒN YẾU] https://instagit.com/emilkowalski/skills/what-are-recommended-duration-budgets-for-ui-animations/

| Sự kiện | ms | Easing |
|---|---|---|
| Phản hồi nhấn nút (press) | 60-100 | OutQuad |
| Nhả nút, hồi scale | 100-160 | OutBack nhẹ (overshoot 1.2) |
| Tổng phản hồi nhấn nút | < 150 | OutQuad |
| Hover/chọn quân | 80-120 | OutQuad |
| Dropdown, tooltip | 150-250 | OutQuad / OutCubic |
| Popup mở | 200-300 | OutBack (overshoot 1.2-1.7) |
| Popup đóng | 150-200 | InQuad (nhanh hơn mở) |
| Chuyển màn (slide) | 250-350 | InOutCubic |
| Fade nền popup | 150-200 | Linear hoặc OutQuad |
| Quân di chuyển / hoán đổi | 120-200 | OutQuad |
| Quân nổ (pop) | 150-250 | OutBack rồi InQuad |
| Số điểm tăng | 400-800 | OutCubic |
| Sao win nảy lần lượt | 250 mỗi sao, lệch 150-200 | OutBack / OutBounce |
| Hit stop | 33-50 (2-3 frame ở 60 fps) | không dùng |
| Screen shake | 100-200 | giảm tuyến tính theo thời gian |

Nguồn bảng: khoảng 100-160 ms cho nhấn nút, 200-500 ms cho modal có trần 300 ms trong UI chuẩn; game cho phép dài hơn (200-400 ms cho chuyển lớn). https://instagit.com/emilkowalski/skills/what-are-recommended-duration-budgets-for-ui-animations/ ; https://gamineai.com/blog/game-ui-animation-creating-smooth-engaging-interface-transitions [NGUỒN YẾU]

### 7.2 Quy tắc easing

- Vào màn (xuất hiện): dùng Out (nhanh rồi chậm). Ra khỏi màn: dùng In (chậm rồi nhanh). Dịch chuyển trong màn: InOut. [NHẬN ĐỊNH]
- Back chọn overshoot mặc định 1.70158; đưa xuống 1.0-1.3 cho UI nhỏ để không quá lố. https://dotween.demigiant.com/documentation.php
- Elastic và Bounce chỉ dùng cho khoảnh khắc thưởng (sao, coin), không dùng cho UI nền. [NHẬN ĐỊNH]
- Danh sách 30 easing chuẩn (Sine, Quad, Cubic, Quart, Quint, Expo, Circ, Back, Elastic, Bounce, mỗi loại In/Out/InOut): https://easings.net
- Mọi animation UI dùng unscaled time để vẫn chạy khi hit stop hoặc pause (timeScale = 0). DOTween: `SetUpdate(UpdateType, true)`. https://dotween.demigiant.com/documentation.php
- Chỉ animate Transform (scale, position, rotation) và CanvasGroup alpha; tránh animate layout group hoặc đổi kích thước RectTransform trong Layout vì rebuild Canvas. [NHẬN ĐỊNH]

### 7.3 Thư viện tween trong Unity

| Thư viện | Ghi chú | Nguồn |
|---|---|---|
| DOTween | Ease mặc định Tweener là OutQuad, Sequence mặc định Linear; sức chứa mặc định 200 Tweener và 50 Sequence; `SetLink` để diệt tween theo GameObject; `SetRecyclable` để pool | https://dotween.demigiant.com/documentation.php |
| LitMotion | MIT, Unity 2021.3+, Burst, zero-allocation; hỗ trợ Punch, Shake, LSequence; tác giả tuyên bố nhanh hơn thư viện khác 2-20 lần | https://github.com/AnnulusGames/LitMotion |
| PrimeTween | Allocation-free, one-line, license "Other" (kiểm điều khoản trước khi dùng) | https://github.com/KyryloKuzyk/PrimeTween |

- Với DOTween, nâng `SetTweensCapacity` đúng số tween đồng thời tối đa (popup + lưới + VFX) để không resize lúc chạy. https://dotween.demigiant.com/documentation.php
- `DOPunchScale(punch, duration, vibrato, elasticity)`: elasticity 0-1 điều khiển độ vượt khi nảy về. https://dotween.demigiant.com/documentation.php
- So sánh hiệu năng tween: https://github.com/annulusgames/TweenPerformance (MIT).

## 8. VFX mobile

- Chi phí chính của particle trên mobile là overdraw và fill rate của lớp trong suốt chồng nhau, không phải số hạt thuần; hạt nhỏ thì rẻ hơn. https://discussions.unity.com/t/thoughts-on-overdraw/611282 [NGUỒN YẾU, diễn đàn]
- Alpha test (clip/discard) trên iOS chậm hơn alpha blend; thà chấp nhận vài lớp blend. https://discussions.unity.com/t/particle-render-issue-ios-unity-3-5-5f3/503157 [NGUỒN YẾU]
- Ngân sách đề xuất: 50-200 hạt mỗi effect, tổng <= 2000 hạt toàn màn; chưa có nguồn chính thức, dùng làm điểm khởi đầu rồi đo bằng Profiler. https://bugnet.io/blog/debugging-particle-system-performance-issues [NGUỒN YẾU]
- Ngân sách riêng cho game puzzle ở viewport 380 px (đề xuất): tối đa 6 effect đồng thời, mỗi effect <= 60 hạt, overdraw trung bình <= 2.5 lớp, mỗi effect <= 1 material. [NHẬN ĐỊNH]
- Mỗi particle system có material riêng tốn tối thiểu 1 draw call; dùng chung 1 material và 1 Sprite Atlas cho toàn bộ VFX. https://bugnet.io/blog/debugging-particle-system-performance-issues [NGUỒN YẾU]
- Flipbook (Texture Sheet Animation) thay cho particle khi overdraw là nút cổ chai; một nghệ sĩ chọn flipbook cho nổ vì lý do này. https://polycount.com/discussion/comment/1940432 [NGUỒN YẾU]
- Flipbook: lưới 4x4 hoặc 8x8, tổng ảnh <= 512x512 (từng frame <= 128x128) cho effect nhỏ; 1024x1024 cho effect toàn màn. [NHẬN ĐỊNH]
- Texture VFX: ASTC 6x6 hoặc 8x8 trên mobile; kênh alpha/grayscale + tint bằng màu hạt để dùng lại 1 texture nhiều màu. [NHẬN ĐỊNH]
- Additive blend dùng cho ánh sáng, sparkle, glow; Alpha blend cho khói, bụi. Additive chồng nhiều lớp dễ cháy trắng và tốn fill rate: chặn số lớp. [NHẬN ĐỊNH]
- Kiểm: Scene view chế độ Overdraw và Profiler (ParticleSystem.Update) trên máy thật tầm thấp. https://discussions.unity.com/t/thoughts-on-overdraw/611282 [NGUỒN YẾU]
- Hiệu ứng trên UI: particle trong Canvas cần component hỗ trợ (ví dụ unity-ui-particles, MIT) hoặc render qua camera riêng/Canvas Screen Space - Camera. https://github.com/ken48/unity-ui-particles
- Reduced motion: Android biểu diễn qua animator duration scale = 0; Apple đặt "Reduce Motion" nghĩa là bỏ chuyển động gây chóng mặt, không bỏ mọi animation (giữ fade, bỏ scale/transform lớn). https://dev.to/eevajonnapanula/android-animations-and-reduced-motion-2em2 [NGUỒN YẾU]
- Thực hiện: thêm cờ Reduce Motion trong Settings; khi bật: tắt screen shake, slow-mo, zoom camera; thay pop scale bằng fade 120 ms; giảm particle còn 30%. Giữ phản hồi nhấn nút và đổi trạng thái. [NHẬN ĐỊNH]
- Shake mặc định có thể tắt trong Settings, và biên độ <= 8 px ở viewport 380. [NHẬN ĐỊNH]

## 9. Công cụ và repo

| Tên | Link | Dùng cho | Vai |
|---|---|---|---|
| DOTween | https://dotween.demigiant.com | Tween, Sequence, punch, shake UI | UI Artist, Animator/VFX |
| LitMotion | https://github.com/AnnulusGames/LitMotion | Tween zero-alloc, 2357 sao, MIT | Animator/VFX |
| PrimeTween | https://github.com/KyryloKuzyk/PrimeTween | Tween allocation-free, license Other | Animator/VFX |
| TweenPerformance | https://github.com/annulusgames/TweenPerformance | So sánh hiệu năng tween | Animator/VFX, Dev |
| UniTask | https://github.com/Cysharp/UniTask | async/await cho chuỗi animation | Dev |
| Feel (More Mountains) | https://feel.moremountains.com | Hệ juice trả phí: shake, flash, scale, haptic | Animator/VFX |
| MMFeedbacks (bản cũ) | https://github.com/reunono/MMFeedbacksPublic | Bản cũ, license "other", không cập nhật | Tham khảo |
| unity-ui-particles | https://github.com/ken48/unity-ui-particles | Particle trong Canvas UI (MIT) | Animator/VFX |
| unity-safe-area-layout | https://github.com/gilzoide/unity-safe-area-layout | Layout group theo Safe Area (Unlicense) | UI Artist, Dev |
| UnitySafeAreaSnap | https://github.com/dhfmzk/UnitySafeAreaSnap | Safe area cho tai thỏ iOS (MIT) | UI Artist, Dev |
| Unity-SafeAreaCanvas | https://github.com/nkjzm/Unity-SafeAreaCanvas | Safe area + preview trong Editor (MIT) | UI Artist |
| Chop Chop (open-project-1) | https://github.com/UnityTechnologies/open-project-1 | Dự án mẫu Unity, tham khảo cấu trúc UI | Tham khảo |
| easings.net | https://easings.net | Đường cong easing chuẩn | Cả hai |
| Game UI Database | https://gameuidatabase.com | Tham chiếu UI game | UI Artist |
| Interface In Game | https://interfaceingame.com | Tham chiếu UI game | UI Artist |
| Lazyweb (Royal Match) | https://lazyweb.com/company/royal-match | Ảnh app tham chiếu | UI Artist |

## 10. Nguồn học

| Nguồn | Link | Học gì |
|---|---|---|
| Juice It or Lose It (GDC Europe 2012) | https://gdcvault.com/play/1016487/Juice-It-or-Lose | Tạo juice từng lớp cho 1 game đơn giản |
| The Art of Screenshake (Vlambeer) | https://kenney.nl/learn/must-see-videos-for-indie-developers | Tìm video và ghi chú; cân nhắc bản YouTube chính thức |
| Making Game "Feel" (infovore) | https://infovore.org/?p=5275 | Ghi chú về hit stop của Vlambeer |
| Unity: Comparison of UI systems | https://docs.unity.com/en-us/engine/6000.0/manual/uitoolkits/ui-system-compare.md | Chọn uGUI hay UI Toolkit |
| Unity: Canvas Scaler | https://docs.unity3d.com/Packages/com.unity.ugui@2.0/manual/script-CanvasScaler.html | Độ phân giải tham chiếu, match mode |
| Unity: Safe Area (uGUI) | https://docs.unity3d.com/Packages/com.unity.ugui@2.6/manual/script-SafeArea.html | SafeAreaRoot |
| Unity: 9-slicing | https://docs.unity.com/en-us/engine/6000.0/manual/unity2d/sprite/9-slice/9-slicing | Border, Sliced, Tiled |
| Unity Learn: TMP font asset creation | https://learn.unity.com/tutorial/textmesh-pro-font-asset-creation?uv=2019.3 | Atlas, sampling, padding |
| Android: touch target size | https://support.google.com/accessibility/android/answer/7101858 | 48 dp, 8 dp |
| WCAG 2.2: Contrast (Minimum) | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | 4.5:1, 3:1 |
| Addy Osmani: touch-friendly design | https://addyosmani.com/blog/touch-friendly-design/ | Phê bình thumb zone |
| DOTween documentation | https://dotween.demigiant.com/documentation.php | API tween, Ease mặc định |

## 11. Việc cần kiểm lại

- Apple HIG (44 pt, 11 pt), Material 3 (duration token, easing curve), Game UI Database: không đọc được trực tiếp; mở thẳng trang và xác nhận.
- Bảng timing mục 7.1 và ngân sách VFX mục 8: gần như hoàn toàn [NHẬN ĐỊNH]/[NGUỒN YẾU]; cần đo trên máy thật với viewport 380 px và chốt sau playtest.
- Layout HUD thật của Royal Match / Candy Crush: chưa có nguồn đáng tin; cần ảnh chụp thật.
- Giấy phép từng font (Lilita One, Fredoka, Baloo 2, Luckiest Guy, Nunito): kiểm OFL.txt.
