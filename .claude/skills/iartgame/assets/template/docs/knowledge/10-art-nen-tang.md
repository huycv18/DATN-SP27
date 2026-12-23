# Art nền tảng cho game puzzle/casual màn dọc (Unity 6, viewport kiểm 380 px)

Phạm vi: Concept Artist, 2D Artist, 3D Artist. Ngày nghiên cứu: 2026-11-06.
Quy ước: dòng có URL là dữ kiện đã đọc từ nguồn. `[NHẬN ĐỊNH]` là suy luận hoặc ngưỡng đề xuất của người viết, chưa có nguồn xác nhận, phải kiểm bằng script hoặc mắt trên máy thật trước khi thành luật cứng. `[NGUỒN YẾU]` là nguồn forum, blog, trang tổng hợp.

## 0. Bảng ngưỡng nhanh (tra khi review asset)

| Hạng mục | Ngưỡng | Loại |
|---|---|---|
| Tương phản hình quan trọng với nền kề (UI, icon, quân) | tỷ số >= 3:1 | Có nguồn (WCAG 1.4.11) |
| Tương phản quân với nền bàn | >= 3:1 là sàn; mục tiêu >= 4.5:1 | Sàn có nguồn, mục tiêu [NHẬN ĐỊNH] |
| Chênh L* (OKLCH hoặc CIELAB) giữa 2 quân cùng bàn khác nhóm, khi chỉ dựa vào value | >= 0.12 (OKLCH L) | [NHẬN ĐỊNH] |
| Nhóm màu phải phân biệt được dưới mô phỏng deuteranopia, protanopia | 100% quân đọc được nhờ hình hoặc value | Có nguồn (nguyên tắc), con số 100% là [NHẬN ĐỊNH] |
| Dân số mù màu đỏ-lục (nam) | khoảng 8% (deutan 5%, protan 2.5%) | Có nguồn |
| Texture: kích thước | lũy thừa của 2, bắt đầu 1024 (albedo), 512 (map phụ) | Có nguồn (Unity), cỡ cụ thể là ví dụ của Unity |
| Nén texture mobile | ASTC (Android GLES 3.1/Vulkan, iOS A8+) | Có nguồn |
| Số tam giác nhân vật mobile | tới khoảng 1k (cũ, forum); casual 3D hiện đại: xem mục 6 | [NGUỒN YẾU] |
| LOD | giảm khoảng 50% tam giác mỗi cấp | Có nguồn (Unity) |
| Mipmap | tắt cho sprite/UI, bật cho model 3D | Có nguồn (Unity) |

## 1. Đọc được (readability): hình bóng, shape language, value

Luật làm việc:
- Chốt quân ở dạng silhouette đen đặc trước khi tô màu. Nếu 2 quân khác nhóm có cùng silhouette, đổi hình trước khi đổi màu. [NHẬN ĐỊNH, đồng thuận trong ngành]
- Dùng tương phản độ sáng (luminance), không dùng chênh hue, để tách quân khỏi nền. Tỷ số = (L1 + 0.05) / (L2 + 0.05), L tính từ sRGB tuyến tính với hệ số 0.2126 R, 0.7152 G, 0.0722 B. https://www.w3.org/WAI/WCAG20/Techniques/general/G145
- Phần đồ họa cần để hiểu nội dung phải đạt >= 3:1 với màu kề cạnh. Chỉ phần cần thiết mới bị tính, chi tiết trang trí không bắt buộc. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- Tỷ số tương phản chỉ đo độ sáng; hai màu khác hue nhưng sáng bằng nhau vẫn trượt. Luôn đo bằng số, không tin mắt. https://www.w3.org/WAI/WCAG20/Techniques/general/G145
- Chụp màn hình thật ở 380 px rộng, chuyển ảnh xám, bật Gaussian blur nhẹ (squint test). Quân phải còn nhận ra nhóm của nó. Quân tan thành mảng thì sửa silhouette và value. https://bugnet.io/blog/readable-game-art-why-clarity-beats-detail [NGUỒN YẾU]
- Mỗi nhóm quân một hình bóng riêng (tròn, vuông bo, tam giác bo, ngôi sao...) cộng một màu riêng. Hình là kênh chính, màu là kênh phụ. Xem mục 2.
- Shape language: tròn gợi thân thiện, vuông gợi ổn định, nhọn gợi động/nguy hiểm. Casual puzzle chọn tròn và vuông bo là chủ đạo, dùng nhọn làm điểm nhấn (booster, bom). https://claudskills.com/skills/art-style-creator/SKILL.md [NGUỒN YẾU, nguyên tắc phổ thông]
- Royal Match: chủ ý dùng hình tròn, dòng chảy, không góc cạnh, nằm giữa thực tế và cách điệu. https://dreamgames.com/games/royal-match
- Quân to và đặc trưng hơn đối thủ là một lợi thế đọc được được ghi nhận ở Royal Match. https://medium.com/ironsource-levelup/design-deep-dive-02-royal-match-948f7af96f04 (qua tóm tắt tìm kiếm, trang gốc chặn 403, chưa đọc nguyên văn)
- Giữ cùng mức chi tiết giữa các quân trong một bàn. Quân nào nhiều chi tiết hơn sẽ kéo mắt, kể cả khi không quan trọng. [NHẬN ĐỊNH]
- Nền bàn thấp tương phản và thấp chroma hơn quân. Họa tiết nền không được có cạnh sắc cùng tần số với viền quân. [NHẬN ĐỊNH]

Script đo gợi ý (QA art chạy trước khi giao): `[NHẬN ĐỊNH]`
- Với mỗi cặp (quân, nền) lấy màu trung bình vùng thân quân và màu nền kề, tính tỷ số WCAG, fail nếu < 3.
- Với mỗi cặp nhóm quân cùng bàn, tính chênh L (OKLCH) của màu thân, cảnh báo nếu < 0.12 VÀ silhouette trùng.
- Xuất ảnh xám và ảnh mô phỏng 3 loại CVD cho mọi sprite sheet, người review xem một lưới.

## 2. Màu, value structure, mù màu

Luật làm việc:
- Không để màu là kênh duy nhất truyền thông tin (nhóm quân, trạng thái, khóa, đúng/sai). Thêm hình, icon, chữ, vị trí hoặc họa tiết. https://developer.apple.com/help/app-store-connect/manage-app-accessibility/differentiate-without-color-alone-evaluation-criteria
- Dùng màu như kênh dự phòng cho hình/ký hiệu, tốt nhất mặc định cho mọi người chơi, không giấu trong setting. https://gameaccessibilityguidelines.com/ensure-no-essential-information-is-conveyed-by-a-colour-alone/
- Test bằng giả lập mù màu trước, rồi mới nhờ người mù màu thật. Phản hồi của họ không chứng minh thiết kế ổn. Thiết kế cho mức nặng nhất (100%) thì mức nhẹ tự ổn. https://gameaccessibilityguidelines.com/ensure-no-essential-information-is-conveyed-by-a-colour-alone/
- Tránh filter đổi màu toàn bộ như cách chữa chính; khó làm tốt và đổi cả phần không cần đổi. https://gameaccessibilityguidelines.com/ensure-no-essential-information-is-conveyed-by-a-colour-alone/
- Cặp màu 2 nhóm: cam và xanh dương là mặc định thân thiện CVD, thêm chênh độ sáng cho chắc. https://gameaccessibilityguidelines.com/ensure-no-essential-information-is-conveyed-by-a-colour-alone/
- Một số màu tối hơn với người mù màu, nên kiểm lại tương phản nền-trước, không chỉ cặp màu với nhau. https://gameaccessibilityguidelines.com/ensure-no-essential-information-is-conveyed-by-a-colour-alone/
- Kiểm ảnh xám bằng Grayscale filter trên máy: chơi hết task chính ở chế độ xám; không hoàn thành được thì thiết kế sai. Lưu ý đây không mô phỏng CVD chính xác. https://developer.apple.com/help/app-store-connect/manage-app-accessibility/differentiate-without-color-alone-evaluation-criteria
- Tỷ lệ: deutan khoảng 5%, protan khoảng 2.5% nam; tritan dưới 0.3%. Ưu tiên test deutan và protan. https://www.colororacle.org/usage.html . Số protan 1% ở một số trang khác mâu thuẫn, dùng số Color Oracle. [NGUỒN YẾU cho số 1%]
- Xây palette trong OKLCH: giữ L và C cố định, xoay hue để các nhóm có cùng trọng lượng thị giác; HSL sai vì vàng và xanh dương cùng L=50% nhưng L OKLCH là 0.96 so với 0.45. https://evilmartians.com/chronicles/exploring-the-oklch-ecosystem-and-its-tools (qua tóm tắt tìm kiếm, bài gốc chưa đọc nguyên văn)
- Giữ chroma UI trong khoảng 0.1 đến 0.25; trên 0.3 có thể vượt gamut sRGB. https://gwenui.vercel.app/docs/theming/oklch-colors [NGUỒN YẾU]
- Palette một game: 1 nền chủ (thấp chroma), 5-8 màu nhóm quân (cách nhau về hue VÀ ít nhất 2 mức L), 1 màu nhấn UI/CTA, 1 màu cảnh báo. [NHẬN ĐỊNH]
- Mỗi màu nhóm có đúng 3 ton: sáng (highlight), thân, tối (shade). Chênh L giữa thân và shade >= 0.15 để quân có khối ở 380 px. [NHẬN ĐỊNH]
- Quy đổi: xuất bảng màu ra hex kèm L, C, H và tỷ số với nền chủ vào style guide, một file duy nhất làm chuẩn. [NHẬN ĐỊNH]

Công cụ mô phỏng: Color Oracle (lọc cả màn hình, desktop). https://www.colororacle.org/usage.html . Mô hình nền tảng: Machado, Oliveira, Fernandes 2009, nhiều công cụ dùng lại. https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html . Chạy mô phỏng ngay trong Unity: taqu/UnityColorblind (shader). https://github.com/taqu/UnityColorblind

## 3. Xu hướng art casual/puzzle 2024-2026

Giới hạn nguồn: không tìm được bài phân tích art chất lượng cao cho Royal Match, Block Blast, Screw/Jam/Sort. Phần dưới chủ yếu là quan sát ít nguồn và [NHẬN ĐỊNH]. Người dùng nên tự phân tích 10 game top bằng ảnh chụp (mục "Quy trình" bên dưới), không chép art.

Luật làm việc:
- Tìm điểm chung của game top trước khi chọn style: bảng màu sáng, bão hòa vừa, quân to, khối bo tròn, highlight lên phía trên-trái, viền bóng đổ ngắn. Ghi thành bảng tham chiếu, không sao chép tài sản của ai. [NHẬN ĐỊNH]
- Block puzzle thường dùng khối bóng, bo cạnh, nhựa hoặc kẹo, hình như voxel vát cạnh trên nền 2D phẳng; độ bóng làm hiệu ứng ăn điểm "đã tay". https://gamesradar.com/puzzle-guzzle-review/2 và các trang liệt kê [NGUỒN YẾU, quan sát đơn lẻ]
- Cũng có game thành công theo kiểu tối giản, ưu tiên gameplay hơn đồ họa; bóng bẩy không phải bắt buộc của thể loại. [NGUỒN YẾU] https://playgama.com/blog/top-games/top-10-block-puzzle-games-january-2026/
- Royal Match mô tả phong cách "hiện đại pha retro", hình tròn, thực tế nhẹ. https://dreamgames.com/games/royal-match . Rút ra: một phong cách ổn định áp dụng cho mọi asset (quân, booster, môi trường). [Nguyên tắc có nguồn; cách áp dụng là NHẬN ĐỊNH]
- Với 3D casual (Screw, Jam, Sort, Hole): hầu hết dùng vật liệu cartoon ít texture, màu phẳng, rim light nhẹ, bóng mềm giả. Kiểm bằng cách chụp 10 game, xem tay. [NHẬN ĐỊNH]
- Quy tắc chọn độ bóng: 1 vệt specular lớn mềm cho mỗi quân, tối đa 1 ánh sáng phụ rim. Quá nhiều highlight làm mất silhouette ở 380 px. [NHẬN ĐỊNH]
- Quy tắc viền: chọn một trong ba (không viền / viền tối cùng hue đậm hơn / viền trắng sticker) cho cả game. Không trộn. Độ dày viền tính theo % chiều cao quân, ví dụ 3-5%, để co dãn đúng ở 380 px. [NHẬN ĐỊNH]
- Chất liệu: mỗi material một vai (nhựa bóng, gỗ mờ, kim loại, kẹo). Tối đa 3 nhóm vật liệu trong một game để tránh loạn. [NHẬN ĐỊNH]

## 4. Quy trình concept cho studio nhỏ

Luật làm việc:
- Thứ tự: moodboard (20-40 ảnh, có chú thích lý do giữ từng ảnh) -> 3 hướng style thử trên cùng 3 asset (1 quân, 1 booster, 1 khung UI) -> chọn một -> style guide -> asset sản xuất. [NHẬN ĐỊNH, cấu trúc tương tự các mẫu art bible]
- Mỗi hướng style thử bằng cùng một bộ asset kiểm để so sánh công bằng và chạy thử ở 380 px trước khi họp chọn. [NHẬN ĐỊNH]
- Style guide gồm: trụ cột hình (shape language), triết lý màu và palette hex kèm vai trò, ánh sáng, vật liệu, luật viền và đổ bóng, tỉ lệ, UI palette, backup cho mù màu. https://tessl.io/registry/skills/github/Donchitos/Claude-Code-Game-Studios/art-bible [NGUỒN YẾU, mẫu cộng đồng]
- Studio nhỏ nên giới hạn palette và số hình cơ bản để giảm quyết định sáng tạo. https://kiwitrek.github.io/ArtBible [NGUỒN YẾU]
- Tách style guide thành thư mục: index, style, palettes (hex), nhân vật/quân, môi trường, UI. https://clawhub.ai/toilanguyen2910/game-dev-art-bible [NGUỒN YẾU]
- Không tìm được style guide công khai của studio lớn. Mẫu công khai có: Indiana template https://sites.google.com/view/indiana-game-design-template/art-and-sound và MIT GDG https://gdg.mit.edu/style-guide (nhỏ, cho pixel art).

Đồng bộ khi sinh asset bằng AI:
- Chia yêu cầu thành nội dung (prompt) và diện mạo (ảnh tham chiếu). Giữ ảnh tham chiếu làm "style" lưu lại, tách riêng cho quân, prop, môi trường. https://www.sloyd.ai/en/blog/how-to-style-consistent
- Dùng cùng một khung prompt cố định cho cả bộ asset; chỉ đổi phần chủ thể. Xem cả bộ trong một cảnh để kiểm có cùng thế giới. https://www.sloyd.ai/en/blog/how-to-style-consistent
- Midjourney: `--sref` nhận URL hoặc mã style; mã lưu được để tái dùng; `--sw` mặc định 100, tối đa 1000 (nâng lên khi cần bám sát). Không trộn mã ngẫu nhiên với URL. https://docs.midjourney.com/docs/style-reference
- Ghi lại prompt, seed, ảnh tham chiếu, phiên bản model cho từng asset. AI không tái tạo chính xác, mất là mất. https://skillselion.com/skills/omer-metin/skills-for-antigravity/ai-game-art-generation [NGUỒN YẾU]
- Muốn khóa chặt hơn: fine-tune (LoRA, style training) trên bộ ảnh đã duyệt. https://layer.ai/glossary/style-training [NGUỒN YẾU]
- Cổng duyệt: asset AI chỉ vào repo sau khi qua (a) script đo của mục 1, (b) lưới so với 5 asset chuẩn trong style guide, (c) Art lead ký. [NHẬN ĐỊNH]
- Không dùng AI sinh trực tiếp sprite cuối cho quân gameplay; dùng AI để sinh concept, sau đó vẽ/dựng lại để silhouette và value đúng luật. [NHẬN ĐỊNH]

## 5. Nguyên tắc texture, import và render trong Unity 6

Luật làm việc:
- Kích thước texture là lũy thừa của 2; hạ Max Size tới mức nhỏ nhất còn đẹp. Unity nêu ví dụ 1024 cho diffuse, 512 cho roughness/metallic. https://unity.com/how-to/mobile-game-optimization-tips-part-1
- Nén ASTC cho Android (GPU hỗ trợ GLES 3.1 hoặc Vulkan) và iOS (A8 trở lên). ASTC chỉnh được từ khối 4x4 (8 bit/pixel) tới 12x12 (0.89 bit/pixel). https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/textures/textures-getting-started/texture-compression-formats/texture-choose-format-by-platform
- Tắt Read/Write Enabled trừ khi sinh texture lúc chạy (bật thì gấp đôi bộ nhớ). https://unity.com/how-to/mobile-game-optimization-tips-part-1
- Tắt mipmap cho sprite và UI, bật cho model 3D. https://unity.com/how-to/mobile-game-optimization-tips-part-1
- Gom sprite vào Sprite Atlas để giảm draw call. https://unity.com/how-to/mobile-game-optimization-tips-part-1
- Gói 3 map xám vào các kênh của một texture. https://unity.com/how-to/mobile-game-optimization-tips-part-1
- Dùng shader đơn giản nhất (Unlit) cho art cách điệu; Unlit rẻ nhất, hợp phong cách cartoon. https://unity.com/how-to/mobile-game-optimization-tips-part-2
- Tắt cast shadow nếu được; giả bóng bằng quad có texture mờ dưới vật thể. https://unity.com/how-to/mobile-game-optimization-tips-part-2
- Ưu tiên vật liệu opaque; vật liệu trong suốt đắt hơn, nhất là chồng nhiều lớp (overdraw). Kiểm overdraw bằng Scene view hoặc RenderDoc. https://unity.com/how-to/mobile-game-optimization-tips-part-2
- Giảm số và kích thước particle để giảm overdraw (VFX phối hợp với 2D Artist). https://unity.com/how-to/mobile-game-optimization-tips-part-2
- Bật SRP Batcher trong URP asset. Dùng chung material, dùng Material Variant thay vì tạo material mới cho mỗi màu. https://docs.unity3d.com/Manual/optimizing-draw-calls-choose-method.html
- Dynamic batching không còn được khuyên. https://docs.unity3d.com/Manual/optimizing-draw-calls-choose-method.html
- Tránh MaterialPropertyBlock trong URP. https://docs.unity3d.com/Manual/optimizing-draw-calls-choose-method.html (qua tóm tắt tìm kiếm)

## 6. 3D casual mobile: tam giác, toon, render ra sprite, Blender

Giới hạn nguồn: không có nguồn chính thức cho số tam giác. Unity nói chỉ rằng càng nhiều object trên màn hình thì mỗi object càng ít tam giác và chi tiết nhỏ bị mất trên màn hình nhỏ. https://learn.unity.com/tutorial/triangle-and-polygon-usage-8140 . Số cụ thể dưới đây là đề xuất, kiểm bằng Profiler trên máy thật tầm thấp.

| Loại asset | Ngân sách đề xuất (tam giác) | Texture | Loại |
|---|---|---|---|
| Quân gameplay (nhiều trên màn) | 150 đến 500 | màu phẳng hoặc atlas 256 | [NHẬN ĐỊNH] |
| Booster, vật phẩm hero | 1,000 đến 3,000 | 512 | [NHẬN ĐỊNH] |
| Nhân vật mascot | 3,000 đến 8,000 | 512 đến 1024 | [NHẬN ĐỊNH] |
| Mobile cũ: nhân vật tối đa khoảng 1k, prop khoảng 250 | tham khảo | | [NGUỒN YẾU] https://polycount.com/discussion/comment/1435721/ |
| Tổng tam giác nhìn thấy mỗi khung | đặt ngân sách theo máy thấp, đo Profiler | | [NHẬN ĐỊNH] |

Luật làm việc:
- Dành tam giác cho silhouette; chi tiết nhỏ để vào normal map hoặc vẽ màu. https://unity.com/how-to/mobile-game-optimization-tips-part-1
- LOD giảm khoảng 50% mỗi cấp, nhưng quân gameplay cố định cỡ trên màn hình thì có thể bỏ LOD. https://unity.com/how-to/mobile-game-optimization-tips-part-1 (LOD) và [NHẬN ĐỊNH] (bỏ LOD)
- Toon/flat shading: dùng Unlit hoặc shader tự viết 2-3 band; gói URP Toon Shader chính thức của Unity có sẵn. https://github.com/Unity-Technologies/com.unity.toonshader [giấy phép "other", kiểm trước khi dùng]
- Quân chồng nhau ở nhiều lớp: tránh viền dựa hậu kỳ (post-process outline) trên mobile tầm thấp; dùng mesh vỏ đảo mặt (inverted hull) hoặc viền vẽ sẵn. [NHẬN ĐỊNH]
- Render 3D ra sprite 2D khi cảnh tĩnh hoặc khi cần quân giống nhau tuyệt đối: Blender camera orthographic, bật Film > Transparent, xuất PNG RGBA, khung camera chứa kích thước lớn nhất của model. https://gamefromscratch.com/creating-a-game-sprite-rendering/ và https://filmora.wondershare.it/video-editor-review/blender-transparent-background.html [NGUỒN YẾU]
- Nếu dùng Freestyle: Film > Transparent phải bật, không thì nền đen; Freestyle không sinh nét tại chỗ giao nhau. https://developer.blender.org/T51397 [NGUỒN YẾU]
- Tự động hóa render hàng loạt bằng script Blender (xem repo bên dưới), cố định camera pitch, pixels-per-unit, auto-crop. https://github.com/dbarton-uk/blender-sprite-render [repo nhỏ, 2 sao, dùng làm mẫu]
- Khi xuất, kiểm viền alpha: premultiplied hay straight; trùng cấu hình import Unity để không có viền trắng. [NHẬN ĐỊNH]
- Đặt mỗi quân cùng một rig ánh sáng cố định (1 key, 1 fill, 1 rim) trong file .blend mẫu; không cho từng người tự chỉnh. [NHẬN ĐỊNH]
- Quy ước đặt tên và đơn vị: 1 đơn vị Blender = 1 đơn vị Unity, pivot đặt ở đáy hoặc tâm tùy loại quân, ghi trong style guide. [NHẬN ĐỊNH]

## 7. Kiểm thu (gate) cuối mỗi đợt art

Luật làm việc: [NHẬN ĐỊNH, tổng hợp từ các mục trên]
- Cổng 1, script: tỷ số quân-nền >= 3:1, cảnh báo cặp nhóm L < 0.12 mà silhouette trùng, tam giác <= ngân sách, texture lũy thừa 2, atlas không vượt 2048.
- Cổng 2, ảnh: lưới 3 mô phỏng CVD (deutan, protan, tritan) và ảnh xám cho từng màn mẫu. Mọi nhóm quân còn tách được.
- Cổng 3, máy thật: chơi thật ở 380 px rộng và một máy tầm thấp, đo FPS và overdraw.
- Cổng 4, mắt: Art lead và một người ngoài team xem 5 giây rồi gọi tên từng nhóm quân; sai là fail.

## 8. Công cụ và repo

| Tên | Link | Dùng cho việc gì | Vai |
|---|---|---|---|
| Color Oracle | https://www.colororacle.org/ | Mô phỏng deutan, protan, tritan lên toàn màn hình khi vẽ | Concept, 2D, 3D |
| UnityColorblind | https://github.com/taqu/UnityColorblind | Shader mô phỏng mù màu trong Unity (5 sao, kiểm phiên bản Unity 6) | 2D, 3D, Dev |
| DaltonLens | https://github.com/DaltonLens/DaltonLens | Bộ lọc thời gian thực cho người mù màu, tham khảo thuật toán | Concept, 2D |
| daltonlens-python | https://github.com/DaltonLens/DaltonLens-Python | Script mô phỏng CVD để chạy hàng loạt trên sprite sheet (MIT) | 2D, QA |
| WCAG G145 | https://www.w3.org/WAI/WCAG20/Techniques/general/G145 | Công thức tương phản để viết script đo | 2D, Concept |
| Harmony (Evil Martians) | https://www.npmjs.com/package/@evilmartians/harmony | Mẫu palette OKLCH có tương phản đều | Concept, 2D |
| Unity Toon Shader | https://github.com/Unity-Technologies/com.unity.toonshader | Toon shading cho URP | 3D |
| blender-sprite-render | https://github.com/dbarton-uk/blender-sprite-render | Render hàng loạt model ra sprite 4 hướng | 3D |
| Blender-Spritesheet-Renderer | https://github.com/chrishayesmu/Blender-Spritesheet-Renderer | Add-on render sprite sheet (MIT) | 3D |
| awesome-unity | https://github.com/RyanNielson/awesome-unity | Danh mục asset và tài nguyên Unity (7k sao) | 3D, Dev |
| Calinou/awesome-gamedev | https://github.com/Calinou/awesome-gamedev | Danh mục công cụ game miễn phí (3k sao) | Cả phòng |
| Game Accessibility Guidelines | https://gameaccessibilityguidelines.com/ | Checklist truy cập, có ví dụ puzzle (Two Dots, Puzzle Retreat) | Cả phòng |
| Lospec Palette List | https://lospec.com/palette-list | Kho palette (thiên về pixel art, dùng tham khảo hue) | Concept |
| RenderDoc / Scene view overdraw | https://unity.com/how-to/mobile-game-optimization-tips-part-2 | Kiểm overdraw | 3D, VFX |

Ghi chú: `gh search repos "awesome game art"` trả về rỗng; không có awesome list chuyên game art đáng tin. awesome-pixel-art (https://github.com/Siilwyn/awesome-pixel-art) chỉ hợp nếu làm pixel art.

## 9. Nguồn học

| Tên | Link | Học gì |
|---|---|---|
| Game Accessibility Guidelines, mục màu | https://gameaccessibilityguidelines.com/ensure-no-essential-information-is-conveyed-by-a-colour-alone/ | Luật không dùng màu một mình, test mô phỏng, ví dụ game |
| Apple: Differentiate Without Color Alone | https://developer.apple.com/help/app-store-connect/manage-app-accessibility/differentiate-without-color-alone-evaluation-criteria | Tiêu chí và cách test xám |
| WCAG 1.4.11 Non-text Contrast | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | Ngưỡng 3:1 cho đồ họa |
| Machado et al. 2009 (IEEE TVCG) | https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html | Cơ sở mô hình mô phỏng CVD |
| Unity: Mobile optimization tips 1 | https://unity.com/how-to/mobile-game-optimization-tips-part-1 | Texture, LOD, atlas, batching |
| Unity: Mobile optimization tips 2 | https://unity.com/how-to/mobile-game-optimization-tips-part-2 | URP, shader, shadow, overdraw |
| Unity: Triangle and Polygon Usage | https://learn.unity.com/tutorial/triangle-and-polygon-usage-8140 | Cách nghĩ về ngân sách tam giác |
| Unity 6: ASTC và định dạng theo nền tảng | https://docs.unity.com/en-us/engine/6000.0/manual/materials-and-shaders/textures/textures-getting-started/texture-compression-formats/texture-choose-format-by-platform | Chọn nén texture |
| Midjourney Style Reference | https://docs.midjourney.com/docs/style-reference | `--sref`, `--sw`, mã style |
| Evil Martians: hệ sinh thái OKLCH | https://evilmartians.com/chronicles/exploring-the-oklch-ecosystem-and-its-tools | Palette theo độ sáng cảm nhận |
| GDC Vault: Effective Art Development in Social/Mobile | https://gdcvault.com/play/1015804/Effective-Art-Development-in-Social | Art ảnh hưởng retention (chưa xem nội dung, chỉ mô tả) |
| GDC Vault: Art Direction Summit (Finding Your Game's Art Style) | https://www.gdcvault.com/play/1028955/Art-Direction-Summit-Finding-Your | Tìm style khi ngân sách thấp (chưa xem nội dung) |
| GDC Vault: Creating Captivating and Simple Visuals | https://gdcvault.com/play/1025979/Creating-Captivating-and-Simple-Visuals | Hình ảnh đơn giản mà hấp dẫn (chưa xem nội dung) |
| bugnet.io: How to write an art style guide | https://bugnet.io/blog/how-to-write-an-art-style-guide | Mục lục style guide: palette, tỉ lệ, viền, vật liệu |

## 10. Chỗ nguồn yếu hoặc chưa kiểm (đọc trước khi dùng)

- Không có phân tích art chất lượng cho Royal Match/Block Blast/Screw Jam; mục 3 chủ yếu là [NHẬN ĐỊNH]. Cần phiên khảo sát bằng ảnh chụp 10 game top.
- Ngân sách tam giác (mục 6) không có nguồn chính thức; bảng là đề xuất, kiểm Profiler.
- Các ngưỡng 4.5:1 cho quân, chênh L 0.12 và 0.15, độ dày viền 3-5% là [NHẬN ĐỊNH]; cần chạy script đo trên game thật để hiệu chỉnh.
- Bài ironSource về Royal Match trả 403, chỉ có tóm tắt gián tiếp. Bài Evil Martians chỉ đọc qua tóm tắt.
- GDC Vault: chỉ mô tả, chưa xem nội dung talk. Chưa tìm được style guide công khai của studio casual lớn.
- Chưa kiểm trên Unity 6 thật: UnityColorblind, Unity Toon Shader giấy phép "other", blender-sprite-render (2 sao).
