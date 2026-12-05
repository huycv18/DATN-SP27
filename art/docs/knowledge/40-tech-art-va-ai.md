# 40 - Tech Art và quy trình AI art

Phạm vi: Unity 6, Android + iOS, viewport dọc 380 px, casual/puzzle. Sinh ảnh bằng GPT image qua Codex CLI. Ngày soạn: 2026-11-06.
Quy ước: số có nguồn ghi URL ngay sau. `[NHẬN ĐỊNH]` là suy luận của người soạn, chưa có nguồn chính thức, phải đo lại trên máy thật trước khi thành luật cứng.

## 1. Sprite import trong Unity

- Đặt Texture Type = Sprite (2D and UI). Chọn Mesh Type theo bảng 1. Sprite nhỏ hơn 32x32 px luôn là Full Rect, không cần chỉnh. https://docs.unity.com/en-us/engine/current/manual/materials-and-shaders/textures/textures-reference/texture-type-sprite
- Bật Alpha Is Transparency cho mọi sprite và icon có alpha: Unity dilate màu vùng trong suốt để tránh viền khi filter. Cùng nguồn trên.
- Tight mesh giảm overdraw nhưng không áp dụng cho UI Image trừ khi bật "Use Sprite Mesh". Sprite lớn sinh nhiều vertex. https://gamedev.net/tutorials/programming/graphics/oops-are-your-unity-sprites-too-tight-r5501
- Mipmap: tắt cho sprite/UI hiển thị 1:1 hoặc gần 1:1 (viewport 380 px dọc cố định). Chỉ bật khi sprite bị thu nhỏ mạnh theo zoom, kèm Preserve Coverage nếu dùng alpha cutoff. Cùng nguồn Unity ở trên. [NHẬN ĐỊNH về chuyện tắt cho UI]
- Crunch: chỉ để giảm dung lượng tải, tốn CPU khi build/giải nén và hỏng gradient mịn. Không bật cho UI/gradient. [NHẬN ĐỊNH]
- ASTC là định dạng khuyến nghị cho iOS A8 trở lên; Android GPU hỗ trợ GLES 3.1 hoặc Vulkan đều hỗ trợ ASTC. Mặc định mobile của Unity là ASTC 6x6, lựa chọn thay thế 4x4 và 8x8. https://docs.unity3d.com/2023.2/Documentation/Manual/texture-compression-formats.html
- Android có tùy chọn Split Alpha Channel trong Sprite Atlas khi dùng định dạng fallback (shader lấy mẫu 2 texture). https://docs.unity.cn/cn/current/Manual/class-TextureImporterOverride.html
- Sprite Atlas: Padding mặc định 4 px; Allow Rotation tắt cho UI Canvas; Read/Write tắt (nhân đôi bộ nhớ); Max Texture Size nhỏ hơn 0.25 cho variant atlas sẽ nén 2 lần. https://docs.unity.com/en-us/engine/current/manual/unity2d/sprite/atlas/sprite-atlas-reference
- Sprite Atlas v2 là hệ atlas chính thức của Unity từ 2022.1 (Unity 6 dùng v2). https://discussions.unity.com/t/sprite-atlas-v2-in-unity-2022-1-beta/863451/1

Bảng 1. Import setting đề xuất theo loại asset (cột ASTC là đề xuất khởi điểm, đo lại bằng mắt)

| Loại asset | Mesh Type | Mipmap | Nén Android/iOS | Max size | Atlas | Ghi chú |
|---|---|---|---|---|---|---|
| Icon UI, nút, khung | Full Rect | Tắt | ASTC 6x6 (4x4 nếu viền sắc/chữ) | 1024 | Atlas UI | Alpha Is Transparency bật |
| Nền màn (background) | Full Rect | Tắt | ASTC 8x8, không alpha | 2048 | Không atlas | Cỡ cắt vừa viewport x DPR |
| Ô/quân puzzle (gameplay sprite) | Tight nếu hình tròn/lõm lớn, còn lại Full Rect | Tắt | ASTC 6x6 | 1024 | Atlas gameplay | Cùng PPU mọi quân |
| Hiệu ứng, particle sprite | Full Rect | Tắt | ASTC 6x6 | 512 | Atlas VFX | Chú ý overdraw |
| Gradient mịn, banner | Full Rect | Tắt | ASTC 4x4 hoặc không nén | 2048 | Không atlas | Tránh crunch, tránh 8x8 |
| Pixel art (nếu có) | Full Rect | Tắt | Không nén hoặc ASTC 4x4, Point filter | 512 | Atlas riêng | PPU là bội số cỡ ô |

[NHẬN ĐỊNH] cột ASTC và Max size là khởi điểm; không có tài liệu Unity ép số riêng cho sprite. Pixels Per Unit: Unity mặc định 100 (không nêu trong trang trên); dự án chọn 1 PPU duy nhất cho toàn game và ghi vào DECISIONS, đừng trộn.

Bảng 2. ASTC bits per pixel (128 bit / diện tích block). Nguồn Unity có số 8x8 = 2, 6x6 = 3.56, 4x4 = 8, 12x12 = 0.89: https://docs.unity3d.com/2023.2/Documentation/Manual/texture-compression-formats.html

| Block | bpp | 1024x1024 | 2048x2048 |
|---|---|---|---|
| 4x4 | 8.00 | 1.00 MB | 4.00 MB |
| 6x6 | 3.56 | 0.44 MB | 1.78 MB |
| 8x8 | 2.00 | 0.25 MB | 1.00 MB |
| RGBA32 không nén | 32 | 4.00 MB | 16.00 MB |

(Cột MB tính từ bpp, không phải số trích từ nguồn.)

- Kích thước texture: ASTC không bắt buộc lũy thừa 2, nhưng cạnh nên chia hết cho block (4, 6 hoặc 8) để khỏi lãng phí padding block. ETC2 fallback cần bội 4. Atlas giữ lũy thừa 2 (1024, 2048) cho an toàn, tối đa 2048 cho thiết bị thấp, 4096 chỉ khi cần và đã test máy yếu. [NHẬN ĐỊNH]
- Luật cứng cho cổng kiểm: mọi texture rời có cạnh bội 4; texture có alpha và dùng nén thì cạnh bội 4; asset gốc PNG, nén do Unity làm ở import (không commit ASTC/KTX).

## 2. Ngân sách

- Google Play yêu cầu AAB; tổng compressed download tối đa 4 GB; ứng dụng lớn hơn 200 MB dùng Play Feature Delivery hoặc Play Asset Delivery. https://developer.android.com/guide/app-bundle
- Casual/puzzle không nên tiến sát các ngưỡng này; mục tiêu nội bộ [NHẬN ĐỊNH]: AAB base module dưới 100 MB, tổng texture dưới 40% dung lượng, chia mục tiêu cho phòng Art: tổng PNG nguồn đã nén (sau pngquant/oxipng) theo từng bộ.
- Unity không đưa ngưỡng draw call cụ thể cho mobile; nguồn bên thứ ba nêu dưới 100 mỗi frame, tốt hơn dưới 50. https://oceanviewgames.co.uk/blog/posts/unity-mobile-optimization-checklist (nguồn yếu, blog) [NHẬN ĐỊNH]: màn puzzle 2D đặt trần 60 batch, đo bằng Frame Debugger.
- Overdraw: nguyên nhân phổ biến là UI, particle, sprite trong suốt chồng nhau; kiểm bằng Overdraw draw mode ở Scene view hoặc RenderDoc. https://unity.com/how-to/mobile-game-optimization-tips-part-2
- Dynamic batching chỉ cho mesh nhỏ (dưới 300 vertex). Cùng nguồn Unity trên. Dùng SRP Batcher, atlas để gộp batch.
- Frame budget: 16.66 ms ở 60 fps, 33.33 ms ở 30 fps. Cùng nguồn.
- Quy tắc Art: sprite/ảnh không nằm trong atlas thì phải có lý do (nền, banner). Mỗi atlas chỉ chứa asset cùng màn hoặc cùng lúc xuất hiện để tránh nạp atlas thừa. [NHẬN ĐỊNH]

## 3. Đặt tên, cấu trúc, pivot, padding, alpha

- Tên: `loai_ten_trangthai_kichco` chữ thường, gạch dưới, không dấu, không khoảng trắng. Ví dụ `ui_btn_play_normal`, `gp_tile_red_idle`, `bg_forest_01`, `vfx_spark_01`. Tiền tố cố định: ui, gp, bg, vfx, ic, fx. [NHẬN ĐỊNH, quy ước phòng]
- Thư mục: `Art/Source/` (PNG gốc, bản AI thô), `Art/Cleaned/` (đã tách nền), `Art/Unity/` (bản import), `Art/Atlas/`. Phiên bản AI thô không vào Unity.
- Pivot: Center cho tile/quân; Bottom Center cho nhân vật; Custom chỉ khi neo UI. Ghi pivot trong bảng asset, không để mặc định ngẫu nhiên. [NHẬN ĐỊNH]
- Padding trong atlas: tối thiểu 4 px (mặc định Unity); dùng 2 px bleed trong ảnh nguồn thêm vào. Extrude Edges 1 nếu bị khe giữa tile ghép sát (Unity không nêu khoảng số). [NHẬN ĐỊNH]
- Viền trắng/halo: pixel trong suốt hoàn toàn thường mang màu trắng (PNG xuất từ Photoshop) rồi lan vào cạnh khi filter hoặc mipmap. https://discussions.unity.com/t/messy-alpha-problem-white-around-edges/1060
- Cách sửa: (1) bleed/dilate màu cạnh ra vùng alpha 0 trong script trước khi import; TexturePacker "Reduce border artifacts" làm đúng việc này. https://www.codeandweb.com/texturepacker/knowledgebase/reduce-border-artifacts (2) hoặc premultiply alpha, kèm blend mode đúng; không trộn hai cách. https://community.khronos.org/t/point-sprites-visual-glitches/107578
- Quy tắc: chọn MỘT chế độ cho cả dự án: straight alpha + bleed + Alpha Is Transparency (khuyến nghị mặc định), không premultiply trừ khi shader/VFX yêu cầu. [NHẬN ĐỊNH]

## 4. Đặc tả cổng kiểm asset (script Python của phòng)

Thư viện: Pillow (đọc/ghi, `Image.getchannel`), numpy (mảng), scipy.ndimage (dilate/EDT), scikit-image (`rgb2lab`, `deltaE_ciede2000`, `skimage.measure`), scikit-learn (KMeans), daltonlens (mô phỏng mù màu), colorspacious (tùy chọn). Mỗi kiểm trả PASS/WARN/FAIL kèm số đo, ghi JSON cho báo cáo.

| Tên kiểm | Ngưỡng | Thư viện |
|---|---|---|
| format_mode | PNG, mode RGBA (hoặc RGB cho nền); không palette mode, không 16-bit | Pillow |
| size_multiple4 | w và h chia hết cho 4; atlas lũy thừa 2 | Pillow |
| size_max | Cạnh dài không quá giá trị theo bảng 1 (FAIL nếu vượt 2048 cho texture rời) | Pillow |
| alpha_exists | Asset cần trong suốt phải có kênh alpha thực: min alpha = 0 và có điểm alpha 0 chạm 4 cạnh ảnh (FAIL nếu ảnh "nền caro giả": nền có texture nhưng alpha toàn 255) | numpy |
| alpha_fake_checker | Phát hiện caro vẽ vào RGB: tỉ lệ pixel alpha 255 có màu xám/trắng xen kẽ theo ô trên 3% diện tích cạnh ảnh = FAIL [NHẬN ĐỊNH ngưỡng] | numpy |
| alpha_soft_edge | Tỉ lệ pixel alpha 1..254 trên chu vi: WARN trên 4 px bề rộng viền mềm; icon sắc cạnh nên dưới 2 px [NHẬN ĐỊNH] | scipy.ndimage |
| alpha_residue | Pixel alpha dưới 8 nhưng không bằng 0 nằm lẻ loi (noise tách nền): FAIL nếu trên 0.1% diện tích | numpy |
| halo_white | Trong vành 2 px bên trong cạnh alpha: nếu độ sáng trung bình L cao hơn lõi gần nhất trên 15 (CIELAB) hoặc có trên 5% pixel R,G,B đều trên 240 ở alpha dưới 255: FAIL viền trắng [NHẬN ĐỊNH ngưỡng] | numpy, skimage |
| bleed_present | Pixel alpha = 0 phải có màu gần màu pixel hữu hình gần nhất (delta E dưới 5); nếu trắng/đen thuần: WARN, tự sửa bằng dilate | scipy.ndimage.distance_transform_edt |
| padding_margin | Nội dung cách mép ảnh tối thiểu 2 px (bbox của alpha lớn hơn 0) | numpy |
| pivot_centered | Với asset loại tile: tâm bbox alpha lệch tâm ảnh không quá 2 px | numpy |
| palette_sync | K-means (k = 6..8) trên pixel alpha lớn hơn 200, so với palette chuẩn của game: delta E 2000 trung bình dưới 12, tối đa dưới 25 [NHẬN ĐỊNH ngưỡng, hiệu chỉnh bằng bộ asset đã duyệt] | scikit-learn, skimage |
| contrast_wcag | Chữ/icon thông tin so nền: tỉ lệ từ 4.5:1 (chữ thường), 3:1 (chữ lớn từ 18 pt hoặc 14 pt đậm; thành phần UI) https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | numpy |
| cvd_distinct | Với các màu quân/phe cần phân biệt: mô phỏng Protan, Deutan, Tritan severity 1.0 rồi tính delta E 2000 từng cặp; FAIL nếu cặp dưới 10 [NHẬN ĐỊNH ngưỡng]; cần thêm hình/kí hiệu khi FAIL | daltonlens |
| tiny_legibility | Thu về kích thước hiển thị thực (ví dụ 48 px ở viewport 380) và kiểm lại contrast, SSIM so bản gốc thu nhỏ trên 0.8 [NHẬN ĐỊNH] | Pillow, skimage |
| blur_sharp | Phương sai Laplacian dưới ngưỡng so bộ chuẩn = WARN (nghi ảnh upscale mờ) | numpy/scipy |
| garbage_text | Không có chữ trong asset không phải chữ: chạy OCR (pytesseract hoặc easyocr) trên ảnh, có ký tự trên 2 = WARN cho người xem | pytesseract |
| dup_check | Hash cảm nhận (imagehash) để bắt asset gần trùng trong cùng bộ | imagehash |
| naming | Khớp regex tên ở mục 3; thư mục đúng cấp | re |
| file_size | PNG sau oxipng/pngquant không quá ngân sách bộ (ví dụ 200 KB cho icon 512) [NHẬN ĐỊNH] | os |

Công thức tương phản WCAG: tỉ lệ = (L1 + 0.05) / (L2 + 0.05), L là độ chói tương đối từ sRGB tuyến tính.

## 5. Atlas và tối ưu PNG

- pngquant: lượng tử hóa 8-bit có alpha, giảm mạnh dung lượng PNG, có CLI Windows; chỉ dùng cho asset phẳng/icon, không dùng cho gradient mịn (banding). https://pngquant.org
- oxipng: tối ưu lossless, CLI đa nền, viết bằng Rust. https://github.com/oxipng/oxipng
- Quy trình đề xuất: sinh ảnh, tách nền, bleed/dilate, kiểm cổng, oxipng lossless (hoặc pngquant cho icon), rồi Unity import và nén ASTC. PNG nguồn chỉ là lưu trữ; Unity làm nén cuối.
- Atlas: ưu tiên Sprite Atlas v2 của Unity cho dự án Unity (không cần công cụ ngoài). TexturePacker (có CLI, trả phí) và free-tex-packer-core (node, miễn phí) khi cần atlas ngoài Unity; lưu ý Unity có thể ghi đè dilate. https://www.codeandweb.com/texturepacker và https://github.com/odrick/free-tex-packer-core
- ASTC offline để kiểm chất lượng: astc-encoder (Arm) và KTX-Software (Khronos) có CLI, dùng để so PSNR/SSIM giữa block 4x4, 6x6, 8x8 trước khi chốt. https://github.com/ARM-software/astc-encoder

## 6. Giữ đồng bộ style khi sinh nhiều asset bằng AI

- Có một "style bible" duy nhất: 1 ảnh tham chiếu đã duyệt + 1 prompt gốc cố định + palette hex. Mọi lượt sinh đính kèm ảnh tham chiếu và dán nguyên prompt gốc, chỉ đổi dòng chủ thể. [NHẬN ĐỊNH, thực hành phổ biến]
- Image API chấp nhận nhiều ảnh đầu vào ở endpoint edit (ví dụ ghép 4 ảnh tham chiếu). Kích thước khuyến nghị 1024x1024, 1536x1024, 1024x1536. https://developers.openai.com/api/docs/guides/image-generation
- Tùy chọn `background` nhận transparent, opaque, auto. Cùng nguồn trên. Với Codex CLI phải kiểm bằng cổng alpha_exists vì ảnh có thể ra nền caro giả. [NHẬN ĐỊNH]
- Sinh theo bộ: 1 tấm lưới (ví dụ 3x3 hoặc 4x4 ô, nền phẳng một màu tương phản) cho cả bộ để style khớp, rồi cắt bằng script theo ô. Khoảng đệm giữa ô đủ rộng (từ 8 px) để cắt không dính. [NHẬN ĐỊNH]
- Sửa chi tiết bằng edit/inpainting kèm mask; mask chỉ định hướng, model có thể không theo đúng hình mask. Cùng nguồn OpenAI. Vì vậy sau mỗi lần sửa phải chạy lại cổng kiểm và so phần ngoài mask bằng diff pixel.
- Lỗi đặc trưng và cách bắt:

| Lỗi | Cách bắt |
|---|---|
| Cạnh mềm, viền loang | alpha_soft_edge, blur_sharp |
| Alpha giả (caro vẽ vào ảnh) | alpha_fake_checker, alpha_exists |
| Viền trắng/halo sau tách nền | halo_white |
| Chữ rác trong ảnh | garbage_text (OCR), soi mắt |
| Phối cảnh/góc nhìn lệch giữa các asset | Soi mắt cạnh nhau ở contact sheet cùng kích thước hiển thị |
| Lệch palette giữa lượt sinh | palette_sync |
| Chi tiết quá nhỏ khi thu về 380 px | tiny_legibility |
| Asset gần trùng, drift nhân vật | dup_check, so sánh với ảnh tham chiếu |

- Luôn lập contact sheet toàn bộ asset ở kích thước thực khi chơi trước khi duyệt; máy chấm đạt chưa đủ, phải soi mắt và xem trên thiết bị thật. (Luật chung của Nguyễn Anh Thơ.)

## 7. Tách nền, upscale, vector hóa

- rembg (dùng nhiều mô hình, có CLI/Python): nhanh, đủ cho icon phẳng. https://github.com/danielgatis/rembg
- BiRefNet: segmentation độ phân giải cao, có biến thể matting; điểm số trên TE-P3M-500-NP do chính model card đưa ra, chưa có benchmark độc lập so với rembg. https://huggingface.co/ZhengPeng7/BiRefNet-matting (nguồn yếu về so sánh) [NHẬN ĐỊNH]: dùng BiRefNet khi viền có tóc/lông/trong suốt, rembg khi icon cứng; luôn chạy halo_white sau.
- Kỹ thuật gần như bắt buộc cho game: sinh trên nền phẳng một màu tương phản (ví dụ #FF00FF) rồi key màu + despill, rồi dilate; thường sạch hơn matting cho icon. [NHẬN ĐỊNH]
- Real-ESRGAN: upscale; dùng cho nền/minh họa, không dùng cho icon sắc cạnh (làm mềm/biến dạng chi tiết). https://github.com/xinntao/Real-ESRGAN [NHẬN ĐỊNH về giới hạn]
- Vector hóa: vtracer cho hình phẳng ít màu; chỉ khi cần scale vô hạn (Unity không cần SVG trừ package Vector Graphics). https://github.com/visioncortex/vtracer
- Công cụ ComfyUI: ComfyUI-RMBG gộp nhiều model tách nền trong node. https://github.com/1038lab/ComfyUI-RMBG

## 8. Pháp lý và chính sách store (tóm tắt, không phải tư vấn pháp lý)

- US Copyright Office (báo cáo Part 2, 29/01/2025): prompt đơn thuần không đủ để thành tác giả; tác phẩm AI thuần túy không được bảo hộ; phần do người sáng tạo (chỉnh sửa, sắp xếp) có thể được bảo hộ, xét từng trường hợp. https://ipwatchdog.com/2025/01/29/part-two-copyright-office-ai-report-says-creative-prompting-doesnt-constitute-authorship/ [NHẬN ĐỊNH]: asset AI thô khó bảo vệ bản quyền; ghi rõ phần người làm (vẽ lại, ghép, chỉnh) trong log từng asset.
- Steam: biểu mẫu AI disclosure chia pre-generated (nội dung tạo bằng AI khi phát triển) và live-generated (tạo khi chạy game, cần nêu guardrail). Từ tháng 01/2026 phạm vi thu hẹp về nội dung người chơi nhìn thấy, không tính công cụ hỗ trợ nội bộ. https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/ và https://gamingonlinux.com/2026/01/valve-tweak-steam-ai-disclosure-form-for-developers-to-clarify-its-for-content-consumed-by-players . Nguồn thứ cấp, xem lại Steamworks trước khi nộp. Art game mobile: asset AI đã vào build thuộc loại pre-generated nếu phát hành Steam.
- Google Play: chính sách AI-Generated Content áp cho app tạo nội dung bằng AI (chatbot, ảnh/video từ prompt); bắt buộc cơ chế báo cáo nội dung gây hại trong app. https://support.google.com/googleplay/android-developer/answer/13985936 Game dùng ảnh AI làm asset tĩnh (sinh trước, không sinh khi chạy) nằm ngoài phạm vi trực tiếp [NHẬN ĐỊNH, đọc theo văn bản chính sách]. Marketing vẫn phải đúng với chức năng (App Promotion).
- Apple: 1.2 yêu cầu app tạo nội dung AI có lọc, báo cáo, chặn người dùng; 5.1.2(i) yêu cầu công khai và xin phép khi chia sẻ dữ liệu cá nhân cho bên thứ ba kể cả AI; 5.2.1 cấm dùng tài liệu bên thứ ba được bảo hộ; 4.1 cấm sao chép. https://developer.apple.com/app-store/review/guidelines/ (trang đọc tới 100000 ký tự, phần cuối chưa đọc).
- Quy tắc nội bộ [NHẬN ĐỊNH]: không dùng prompt tên nghệ sĩ/IP/nhãn hiệu; lưu prompt, ảnh tham chiếu, ngày, công cụ cho từng asset; không đưa ảnh tham chiếu có bản quyền của người khác vào Codex.

## 9. Repo tổng hợp

- Tìm bằng `gh search repos` các từ khóa "awesome ai game art", "comfyui game asset sprite workflow": kết quả trong phiên này không trả repo awesome-list đáng tin; danh sách ở bảng dưới là các công cụ đã xác nhận bằng `gh repo view`. Việc còn lại: Technical Artist tự tuyển thêm awesome-list và workflow ComfyUI cho sprite sheet và lưu vào mục này khi có đánh giá thực.
- ComfyUI là nền chạy workflow cục bộ (SDXL/Flux + ControlNet + IP-Adapter cho style lock); nguồn học xem bảng cuối.

## Công cụ và repo

Sao GitHub lấy bằng `gh repo view` ngày 2026-11-06. Dấu "?" nghĩa là gh không trả license.

| Tên | Link | Sao | License | Dùng cho |
|---|---|---|---|---|
| Pillow | https://github.com/python-pillow/Pillow | 13969 | ? | Đọc/ghi ảnh, kiểm mode, kích thước |
| rembg | https://github.com/danielgatis/rembg | 25356 | ? | Tách nền CLI/Python |
| BiRefNet | https://github.com/ZhengPeng7/BiRefNet | 4376 | ? | Tách nền/matting độ phân giải cao |
| ComfyUI-RMBG | https://github.com/1038lab/ComfyUI-RMBG | 2219 | ? | Node tách nền trong ComfyUI |
| Real-ESRGAN | https://github.com/xinntao/Real-ESRGAN | 37387 | ? | Upscale |
| IOPaint | https://github.com/Sanster/IOPaint | 23285 | ? | Inpainting xóa vật thể cục bộ |
| ComfyUI | https://github.com/Comfy-Org/ComfyUI | 145345 | ? | Workflow sinh ảnh cục bộ |
| vtracer | https://github.com/visioncortex/vtracer | 7471 | ? | Raster sang vector |
| DaltonLens-Python | https://github.com/DaltonLens/DaltonLens-Python | 44 | ? | Mô phỏng mù màu (Vienot, Brettel, Machado), `pip install daltonlens` |
| pngquant | https://github.com/kornelski/pngquant | 5773 | ? | Nén PNG lossy có alpha |
| oxipng | https://github.com/oxipng/oxipng | 4315 | ? | Nén PNG lossless |
| free-tex-packer-core | https://github.com/odrick/free-tex-packer-core | 151 | ? | Đóng atlas (node) |
| TexturePacker | https://www.codeandweb.com/texturepacker | n/a | Thương mại | Đóng atlas CLI, bleed |
| astc-encoder | https://github.com/ARM-software/astc-encoder | 1314 | ? | Thử nén ASTC offline |
| KTX-Software | https://github.com/KhronosGroup/KTX-Software | 1397 | ? | Công cụ KTX2/Basis |
| colorspacious | https://pypi.org/project/colorspacious/ | n/a | MIT [NHẬN ĐỊNH] | Chuyển không gian màu, CVD, delta E |
| scikit-image | https://scikit-image.org | n/a | BSD | rgb2lab, deltaE_ciede2000, SSIM |
| imagehash | https://pypi.org/project/ImageHash/ | n/a | BSD [NHẬN ĐỊNH] | Phát hiện ảnh gần trùng |

## Nguồn học

| Nguồn | URL | Dùng cho | Độ tin cậy |
|---|---|---|---|
| Unity Manual, Sprite import | https://docs.unity.com/en-us/engine/current/manual/materials-and-shaders/textures/textures-reference/texture-type-sprite | Mesh type, Alpha Is Transparency | Cao |
| Unity Manual, Sprite Atlas | https://docs.unity.com/en-us/engine/current/manual/unity2d/sprite/atlas/sprite-atlas-reference | Padding, rotation, max size | Cao |
| Unity Manual, texture formats | https://docs.unity3d.com/2023.2/Documentation/Manual/texture-compression-formats.html | ASTC bpp, mặc định | Cao (bản 2023.2, chưa đối chiếu Unity 6) |
| Unity, mobile optimization part 2 | https://unity.com/how-to/mobile-game-optimization-tips-part-2 | Batching, overdraw, frame budget | Trung bình (không có số draw call) |
| Android App Bundle | https://developer.android.com/guide/app-bundle | Giới hạn 4 GB, 200 MB | Cao |
| WCAG 2.2 Contrast | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | Ngưỡng tương phản | Cao |
| OpenAI image generation | https://developers.openai.com/api/docs/guides/image-generation | Background, edit, mask | Cao (đọc 100000/126162 ký tự đầu) |
| US Copyright Office Part 2 | https://www.copyright.gov/ai/ | Bản quyền AI | Cao; bản PDF không đọc được, dùng tóm tắt ipwatchdog |
| PC Gamer, Steam AI form | https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/ | Steam disclosure 01/2026 | Trung bình (thứ cấp) |
| Google Play AI policy | https://support.google.com/googleplay/android-developer/answer/13985936 | Chính sách AI | Cao |
| Apple Review Guidelines | https://developer.apple.com/app-store/review/guidelines/ | 1.2, 5.1.2, 5.2.1 | Cao (chưa đọc hết) |
| TexturePacker KB, border artifacts | https://www.codeandweb.com/texturepacker/knowledgebase/reduce-border-artifacts | Bleed | Trung bình (vendor) |
| gamedev.net, sprites too tight | https://gamedev.net/tutorials/programming/graphics/oops-are-your-unity-sprites-too-tight-r5501 | Tight mesh | Trung bình |
| Unity forum, white edges | https://discussions.unity.com/t/messy-alpha-problem-white-around-edges/1060 | Viền trắng | Trung bình |
| BiRefNet-matting model card | https://huggingface.co/ZhengPeng7/BiRefNet-matting | Chất lượng matting | Trung bình (tự báo cáo) |

## Chỗ nguồn yếu, cần xác minh tiếp

- Số draw call, trần dung lượng AAB casual, ngưỡng cổng kiểm (halo, soft edge, delta E, SSIM): chưa có nguồn chính thức, toàn bộ là `[NHẬN ĐỊNH]`, phải hiệu chỉnh bằng bộ asset đã duyệt.
- Trang Unity về ASTC/ETC2/crunch/PPU bản Unity 6 chưa đọc được trực tiếp; dùng bản 2023.2. Mặc định PPU = 100 và quy tắc "ASTC không bắt buộc lũy thừa 2" lấy từ kiến thức nền, chưa có trích dẫn.
- Awesome-list AI game art và workflow ComfyUI cho sprite: chưa tìm được repo đủ tin cậy; license các repo trong bảng chưa lấy được.
- Steam: chỉ có nguồn thứ cấp; Apple: chưa đọc 14k ký tự cuối; chưa tra FTC/EU AI Act.
