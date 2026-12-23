# Art Marketing: icon, store assets, ad creative (game casual/puzzle, sống bằng UA)

Phạm vi: luật làm việc cho Marketing Artist. Kiểm lần cuối 2026-11-06. Ký hiệu: `[NHẬN ĐỊNH]` là suy luận của người viết; `[VENDOR]` là số do vendor tự công bố, chưa kiểm độc lập. Cỡ ảnh và chính sách store lấy từ trang chính thức; có thể đổi, kiểm lại trước khi nộp.

## 1. Icon store

### 1.1 Luật thiết kế
- Một chủ thể duy nhất (nhân vật hoặc vật thể lõi), tương phản mạnh với nền. Không đặt nhiều chi tiết nhỏ. Nguồn: https://smashing-patternlib.netlify.app/2015/08/ab-testing-taught-app-store-optimization (bài cũ, chỉ dùng làm hướng) [NHẬN ĐỊNH: khớp với case Towerlands bên dưới].
- Đặt phần quan trọng gần tâm, kiểm icon ở 48 px và 96 px trước khi chốt. Nguồn Google: https://support.google.com/googleplay/android-developer/answer/13393723
- Thử icon phẳng, sáng, ít màu hơn mặt bằng thể loại. Case Towerlands (ASO Desk, vendor, soft launch Android): icon flat tương phản cao thắng; bản sáng hơn, màu đơn sắc hơn thắng ở US; icon cũ từng thắng ngược lại hai "winner" trước đó trong B/A check. Nguồn: https://asodesk.com/blog/from-angry-guy-yelling-to-game-graphics-a-b-testing-of-the-towerlands-app-icon/
- Mặt người la hét / biểu cảm kiểu đối thủ không phải lúc nào cũng thắng: Towerlands thử "yelling guy" và kết luận không hiệu quả ổn định. Cùng nguồn trên.
- Đổi màu/độ sáng nhỏ cũng đổi CVR đáng kể; đổi concept (nhân vật khác) có thể làm tụt. Test từng quốc gia riêng. Cùng nguồn trên.
- Không bao giờ để chữ/huy hiệu xếp hạng, giá, "Free", "#1", danh mục Google Play trong icon; không dùng symbol sai chức năng (chấm thông báo giả). Nguồn: https://support.google.com/googleplay/android-developer/answer/9866151 và https://support.google.com/googleplay/android-developer/answer/9898842
- Không nhái icon/brand game khác đến mức dễ nhầm (Google Impersonation; Apple 4.1(c)). Nguồn: https://developer.apple.com/app-store/review/guidelines/
- Icon trên iOS phải đạt age rating 4+ kể cả khi app rating cao hơn (Apple 2.3.8). Cùng nguồn Apple.

### 1.2 Số liệu A/B test (có thể dùng làm kỳ vọng, không phải benchmark)
| Case | Thay đổi | Kết quả | Loại số | Nguồn |
|---|---|---|---|---|
| Kongregate, Global Assault | Icon mới | +92% install (Google Play listing experiment) | vendor/Google blog, không phải puzzle | https://www.plushcap.com/content/google-cloud/blog/google-cloud-learn-top-tips-from-kongregate-to-achieve-success-with-store-listing-experiments |
| Ciliz, Spin the Bottle | Icon qua SplitMetrics | CVR 20.46% -> 24.42% (+19.4%) | vendor | https://www.casestudies.com/company/splitmetrics/case-study/ciliz-improved-the-conversion-rate-by-19-with-icon-optimization-via-splitmetrics |
| Sephora (không phải game) | Google Play experiment | ước tính tới +44.2% | vendor, ước tính của Google | https://www.casestudies.com/company/gummicube/case-study/sephora-customer-case-study |
| Rovio, Angry Birds 2 (~2018) | Screenshot dọc thắng ngang | +13% CVR | vendor | https://splitmetrics.com/blog/angry-birds-2-as-a-case-study-for-aso-and-ab-testing/ |

- [NHẬN ĐỊNH] Không tìm thấy case icon puzzle có số, công khai, 2024-2026. Kỳ vọng thực tế cho một vòng icon: +10-20% CVR trên vài vòng đầu rồi giảm dần; đừng hứa +90%.
- Đừng tin các con số "icon tốt tăng 10-25%" không dẫn nguồn trên blog ASO.

### 1.3 Quy trình test icon
- Test một asset mỗi lần (Google khuyến nghị). Nguồn: https://support.google.com/googleplay/android-developer/answer/12053285
- Chạy đủ ít nhất 7 ngày, không nhìn kết quả giữa chừng (peeking gây false positive). Nguồn: https://www.apptweak.com/en/aso-blog/store-listing-experiments-a-guide-to-play-store-a-b-testing (mốc 7 ngày: slide SplitMetrics, vendor).
- Mọi biến thể phải khác nhau rõ rệt về concept; hai icon gần giống nhau thì thắng là ngẫu nhiên. Nguồn: https://www.ppchero.com/?p=20200
- Winner phải qua B/A check (đặt lại icon cũ đối chọi). Nguồn Towerlands ở trên.
- Test ở thị trường soft launch trước khi đưa sang thị trường chính. Cùng nguồn Towerlands.
- Kết quả chỉ đo trên traffic organic vào listing; traffic UA không vào pool [VENDOR: AppTweak]. Vì vậy icon thắng ở store không đảm bảo thắng ở ad. Nguồn AppTweak ở trên. [NHẬN ĐỊNH: icon cũng xuất hiện trong endcard, nên test CTR/IPM endcard riêng].

### 1.4 Giới hạn kỹ thuật test store
| Hạng mục | Google Play | Apple PPO |
|---|---|---|
| Asset test được | icon, feature graphic, screenshot (default); thêm mô tả (localized) | icon, screenshot, app preview |
| Số biến thể | tối đa 2 biến thể + bản hiện tại | tối đa 3 treatment |
| Thời lượng | tự dừng sau 6 tháng | 90 ngày hoặc dừng tay, dừng rồi không chạy lại |
| Đồng thời | 1 default graphics hoặc tối đa 5 localized | theo app |
| Điều kiện icon | không | icon thay thế phải nằm sẵn trong binary bản đang lên store (1024x1024); áp winner cần bản mới |
Nguồn: https://support.google.com/googleplay/android-developer/answer/12053285 ; https://developer.apple.com/help/app-store-connect/create-product-page-optimization-tests/configure-test-treatments/ ; https://developer.apple.com/help/app-store-connect/create-product-page-optimization-tests/run-a-test/
- Chuẩn bị sẵn 2-3 icon thay thế trong binary ngay từ bản build đầu, kẻo phải chờ release mới mới test iOS được. [NHẬN ĐỊNH]

## 2. Screenshot, feature graphic, video preview

### 2.1 Bảng cỡ xuất
| Asset | Cỡ / spec | Ghi chú | Nguồn |
|---|---|---|---|
| Google Play icon | 512x512, PNG 32-bit alpha, tối đa 1024 KB | | https://support.google.com/googleplay/android-developer/answer/9866151 |
| Google Play feature graphic | 1024x500, JPEG hoặc PNG 24-bit (không alpha) | không "Best/#1/Free/Sale", không logo store, không hình thiết bị; chừa vùng an toàn; alt text tối đa 140 ký tự | cùng nguồn |
| Google Play screenshot | 2-8 ảnh mỗi loại thiết bị; cạnh 320-3840 px; cạnh dài không quá 2x cạnh ngắn | game: khuyến nghị tối thiểu 3 ảnh 9:16 (1080x1920) hoặc 16:9 (1920x1080) cho gameplay; tagline không quá 20% ảnh; cấm CTA kiểu "Download now" | cùng nguồn |
| Google Play promo video | 1 link YouTube, public hoặc unlisted, tắt quảng cáo, không giới hạn tuổi | gameplay thật trong 10 giây đầu; tối thiểu 80% cảnh là trải nghiệm thật; chỉ 30 giây đầu autoplay | cùng nguồn |
| iOS icon | 1024x1024 | không alpha | https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications (trang này không ghi icon; giá trị 1024 lấy từ trang PPO ở 1.4) |
| iOS screenshot iPhone (bắt buộc) | 1179x2556 hoặc 1206x2622 (Dynamic Island, medium) | 1-10 ảnh, JPEG/PNG, không alpha | https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications |
| iOS screenshot iPhone (tùy chọn, large) | 1260x2736, 1290x2796, 1320x2868 | bắt buộc nếu không có Dynamic Island medium; 1284x2778/1242x2688 là phương án Face ID large | cùng nguồn |
| iOS screenshot iPad | 2064x2752 hoặc 2048x2732 (13") | bắt buộc nếu app chạy iPad | cùng nguồn |
| iOS app preview | 15-30 giây, tối đa 3 video mỗi cỡ và ngôn ngữ, 886x1920 dọc, H.264 .mov/.m4v/.mp4, tối đa 500 MB, 30 fps | poster frame mặc định ở giây 5 | https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications |
- Lưu ý: nhiều blog ghi "6.9 inch bắt buộc"; trang Apple hiện hành ghi bắt buộc là Dynamic Island medium (1179x2556 / 1206x2622), large là tùy chọn. Dùng bảng Apple.
- Xuất 1 bộ gốc 1320x2868 rồi kiểm lại với 1206x2622 trước khi nộp; thiếu cỡ thì Apple scale từ cỡ lớn hơn.

### 2.2 Luật nội dung
- Screenshot phải cho thấy app đang dùng, không chỉ title art hay splash (Apple 2.3.3). App preview chỉ được dùng quay màn hình app thật, được thêm voiceover/overlay (Apple 2.3.4). Nguồn: https://developer.apple.com/app-store/review/guidelines/
- Không đưa tuyên bố không kiểm chứng được hoặc giá vào creative asset (Apple 2.3.14). Cùng nguồn.
- Ảnh 1-3 quyết định: trên iOS chỉ 3 ảnh đầu hiện trong kết quả tìm kiếm không cuộn (landscape chỉ 1 ảnh). Nguồn: https://www.apptweak.com/en/aso-blog/how-to-optimize-your-app-screenshots . Tỷ lệ "70-80% trọng số ở 3 ảnh đầu" là số vendor không có dữ liệu gốc, đừng trích.
- Thứ tự thông điệp gợi ý: (1) gameplay lõi + hành động rõ + một câu lợi ích; (2) khoảnh khắc thắng/combo thỏa mãn; (3) tính năng khác biệt; (4) tiến trình/level/theme; (5) social proof chỉ khi được phép. [NHẬN ĐỊNH, chưa có dữ liệu A/B công khai cho thứ tự này; test bằng experiment].
- Mỗi ảnh một thông điệp, câu tối đa ~5 từ, chữ đọc được ở thumbnail. [NHẬN ĐỊNH]
- Dọc hay ngang: không có dataset 2025 chốt. Case Rovio (cũ) dọc thắng +13% với người chơi casual. Puzzle UI dọc: mặc định dọc, rồi test ngang. Nguồn Rovio ở 1.2.
- Google: không testimonial, không "Best", không CTA tải; tagline dưới 20% diện tích. Nguồn Google ở 2.1.
- Có app preview/promo video thì quay gameplay thật trong 10 giây đầu; Google khuyên có caption và localize. Nguồn Google ở 2.1.
- Localize chữ trong screenshot theo từng ngôn ngữ thị trường chính. Nguồn: https://support.google.com/googleplay/android-developer/answer/13393723

## 3. Ad creative cho puzzle/hybrid-casual

### 3.1 Dạng hay dùng và rủi ro
| Dạng | Cách làm | Rủi ro | Nguồn |
|---|---|---|---|
| Fail ad (thua có chủ đích, lỡ tay) | mở bằng cảnh sắp thua/thua ngu, người xem muốn "tôi làm tốt hơn" | thấp nếu gameplay thật | https://mobidictum.com/?p=199460 (AdQuantum nói text hook, fail gameplay, UGC reaction vẫn chạy) |
| "Noob vs pro" | hai nhân vật/hai cách giải, kết quả đối lập | thấp | [NHẬN ĐỊNH: biến thể của fail ad; chưa có số công khai] |
| Hook flip genre / hypercasual giả | mở như chess, hypercasual rồi lộ ra puzzle | trung bình: phải lộ game thật rõ ràng | https://appodeal.com/blog/the-ads-everyone-will-be-watching-in-2026/ |
| IQ test / "chỉ 1% giải được" | đặt câu đố trong 3 giây, người xem nhẩm đáp án | thấp nếu đúng game | https://nextbiggames.com/2025/11/15/ad-intelligence-report-13-creative-trends-in-traffic-queue-based-puzzle-ads/ (13 trend từ dữ liệu AppMagic 90 ngày, không có số hiệu quả) |
| Hook nguy hiểm/khẩn cấp, zoom-out | thảm họa, nhân vật bị đe dọa; zoom-out lộ gameplay | thấp | cùng nguồn trên |
| Playable ad | mini game 5-15 giây + endcard | thấp; cần dung lượng nhỏ | xem 3.3 |
| Fake gameplay (không có trong game) | cảnh không tồn tại trong game | cao: xem 3.4 | |

### 3.2 Hook và độ dài
- Mở bằng căng thẳng, tò mò hoặc bất ngờ thị giác trong 3 giây đầu; thiếu thì completion và CTR thấp hơn (SocialPeta x Reforged Labs, vendor). Nguồn: https://socialpeta.com/en/blog/top-mobile-game-ad-creatives-and-advertising-trends-in-december-2025
- Hook xuống sức theo thời gian: lập kế hoạch đổi hook/concept định kỳ. Cùng nguồn.
- Trên AppLovin, đa số video top dài hơn 30 giây vì rewarded/interstitial có 5 đến 60 giây không bỏ qua được; vẫn phải chốt hook trong 3-5 giây. Nguồn: https://applovin.com/en/resources/high-performing-video [NHẬN ĐỊNH: puzzle hybrid-casual thường dùng bản 15-30 giây trên Meta/TikTok và bản dài hơn cho AppLovin/Unity; test cả hai].
- Phần lớn game thủ xem tắt tiếng: thêm caption; AppLovin ghi ví dụ caption tăng 64% D0 ROAS (một app sleep, vendor). Cùng nguồn.
- Một CTA duy nhất ở cuối. Cùng nguồn.
- Sound design và hook cảm xúc nằm trong 8 trend puzzle 2025 của Sensor Tower x Meta (báo cáo 50+ trang, trang web chỉ nêu 2 trong 8). Nguồn: https://sensortower.com/blog/puzzle-games-creative-trends

### 3.3 Playable và endcard
- Liftoff Creative Index 2025 (vendor): impression-to-install của playable gấp 8 lần định dạng không playable với top spender, 16 lần với advertiser khác. Nguồn: https://www.gamespress.com/Liftoffs-2025-Mobile-Ad-Creative-Index-Reveals-UGC-Is-a-Key-Differenti
- Liftoff: creative "metaplay" (cảnh khác core, theo audience publisher) cho +93% IPM (vendor). Cùng nguồn. [NHẬN ĐỊNH: đây là chỗ hẹp giữa hợp lệ và gây hiểu lầm; xem 3.4].
- AppAgent qua Segwise (vendor): 92.5% playable mới 2025 có video nhúng, 82.5% mở bằng video dẫn trước phần tương tác. Nguồn: https://segwise.ai/blog/understanding-playable-ads-guide
- AppLovin playable: một file HTML, tối đa 5 MB. Nguồn: https://segwise.ai/blog/playable-ad-specs-by-network-2026.md (kiểm lại spec chính thức của từng mạng trước khi nộp).
- Endcard: icon rõ, nút CTA lớn, một dòng giá trị; dùng lại chủ thể của icon store để nhất quán. [NHẬN ĐỊNH, chưa tìm thấy nguồn có số cho endcard puzzle].

### 3.4 Chính sách và quảng cáo gây hiểu lầm
- Fake ad hiệu quả vì platform thưởng hiệu quả; Mobile Dev Memo dự đoán platform sẽ phải xử lý và có phản ứng dữ dội từ cộng đồng. Nguồn: https://mdm.co/why-do-mobile-gaming-companies-use-fake-ads
- Meta: Unacceptable Business Practices nêu rõ "sản phẩm có chức năng không tồn tại" là vi phạm. Nguồn: https://transparency.meta.com/policies/ad-standards/fraud-scams/unacceptable-business-practices/ (trang cũ, kiểm hạn mức hiện hành).
- Apple/Google: metadata, screenshot, video phải phản ánh trải nghiệm thật. Nguồn: https://developer.apple.com/app-store/review/guidelines/ ; https://support.google.com/googleplay/android-developer/answer/9898842
- ASA (Anh) từng phán quảng cáo game gây hiểu lầm khi gameplay trong ad không có trong game. Nguồn: https://www.mishcon.com/news/asa-rules-mobile-game-ad-was-misleading-gameplay-depicted-did-not-reflect-the-core-game-playing-experience
- Số "fake ad D1 14% vs 32%" từ blog thứ cấp, chưa kiểm gốc; chỉ dùng làm giả thuyết. Nguồn: https://www.admapix.com/blog/ad-intelligence/fake-mobile-game-ads
- Luật nội bộ [NHẬN ĐỊNH]: mọi cơ chế/hành động hiện trong ad phải có thật trong build; có thể rút gọn, phóng đại độ khó, dựng tình huống fail, nhưng không bịa tính năng, mini game không tồn tại, hay phần thưởng không có.

## 4. Quy trình sản xuất creative nhanh (studio nhỏ)

### 4.1 Ma trận Concept x Hook x Biến thể
- Concept = ý tưởng kể chuyện (fail, IQ test, noob vs pro, ASMR satisfying, genre flip). Hook = 3 giây đầu. Variant = đổi một yếu tố (màu, chữ, nhạc, endcard, độ dài).
- Khi validate concept: 3-5 biến thể mỗi concept; khi tối ưu: đổi 1-2 yếu tố mỗi lần. Nguồn: https://segwise.ai/blog/creative-testing-mobile-game-user-acquisition-guide (vendor).
- Mỗi test A/B chỉ đổi một biến; giữ nguyên audience, geo, placement, thời gian; 2-4 biến thể/test. Nguồn: https://unity.com/resources/ad-creative-testing-guide
- Chia ngân sách đều giữa biến thể để thuật toán không chọn thay bạn. Cùng nguồn Unity. Ví dụ Unity: CPI $2, ngưỡng 50 install thì ~$100 mỗi biến thể.
- Ngưỡng mẫu 100-500 install/biến thể là số vendor (Segwise); ngưỡng của Unity là tự tính từ CPI. Chọn ngưỡng trước khi chạy.
- Chia ngân sách 70/20/10: chạy đã chứng minh / thử có triển vọng / thử táo bạo (Segwise, vendor). [NHẬN ĐỊNH: hợp với studio nhỏ].
- Chỉ số đọc theo thứ tự: IPM, hook rate, completion, CTR, CPI, rồi CPA/D7 ROAS/retention. Nguồn Unity ở trên.
- Pipeline tuần [NHẬN ĐỊNH]: T2 chốt 3 concept mới; T3-T4 làm 3 hook x 2 biến thể; T5 đưa vào test; T2 tuần sau đọc kết quả, giữ concept thắng, thay hook.

### 4.2 Đặt tên file creative
[NHẬN ĐỊNH] Không có chuẩn công khai; đề xuất dùng để đọc kết quả được trên dashboard mạng quảng cáo:
`Game_YYMMDD_C{concept}_H{hook}_V{variant}_{format}_{len}s_{ratio}_{lang}.mp4`
Ví dụ: `Sortland_261106_Cfail_Hnoob_V2_vid_15s_9x16_en.mp4`
- Mã concept và hook dùng slug ngắn, ghi nghĩa trong bảng tra (sheet), không nhét câu dài vào tên.
- Một file = một biến đổi so với bản mẹ; ghi bản mẹ trong sheet.
- Gắn tag trong sheet: genre, cảm xúc, loại CTA, format (khuyến nghị Segwise). Nguồn: https://segwise.ai/blog/creative-testing-mobile-game-user-acquisition-guide
- Nguồn tham khảo cho ngày tạo + mã + loại trong tên: https://mobilemarketingreads.com/?p=29418

### 4.3 Vòng đời và fatigue
| Tín hiệu | Ngưỡng | Nguồn |
|---|---|---|
| IPM của creative top giảm khi spend giữ nguyên | trigger refresh | https://unity.com/resources/ad-creative-testing-guide |
| CTR giảm 20%+ so với trung bình 3 ngày | fatigue | https://segwise.ai/blog/creative-testing-mobile-game-user-acquisition-guide (vendor) |
| Giảm 20%+ so với đỉnh IPM kéo dài 5-7 ngày | fatigue | https://blog.playio.co/creative-fatigue-mobile-game-ads-solutions (vendor) |
| Campaign spend cao thường mệt sau 5-10 ngày; hypercasual nhanh hơn midcore | | Segwise, Playio (vendor) |
| Frequency trên 3-5 lần/user/ngày | | Segwise (vendor) |
- Spend cao: thêm concept mới mỗi tuần hoặc hai tuần, lấp khoảng trống bằng biến thể của creative thắng. Nguồn Unity ở trên.
- Pause creative có install/CTR/CVR thấp liên tục, dồn ngân sách vào creative tốt. Nguồn Segwise ở trên.
- Tách kết quả theo quốc gia và OS; thắng ở thị trường này chưa chắc thắng thị trường khác. Cùng nguồn.

### 4.4 AI sinh ảnh trong creative
- Meta tự gắn nhãn "AI info" cho ad dùng công cụ AI của Meta hoặc có metadata C2PA từ công cụ bên thứ ba; người thật photoreal do AI sinh có thể hiện nhãn cạnh "Sponsored" (nguồn thứ cấp). Nguồn: https://www.contentgrip.com/meta-ai-ad-labels/ ; https://socialmediatoday.com/news/meta-adds-updated-disclosure-tags-for-ai-generated-ads/824658 . Chưa xác nhận được trang Meta chính thức về video và rủi ro reject.
- Dùng AI cho: nền, nhân vật phụ, concept, biến thể màu/cảnh; không dùng AI để vẽ gameplay hay UI không có trong game (xem 3.4). [NHẬN ĐỊNH]
- Giữ prompt, seed, tool, ngày trong sheet để tra nguồn và bản quyền; Apple 2.3.9 yêu cầu có quyền với mọi vật liệu trong icon, screenshot, preview. Nguồn: https://developer.apple.com/app-store/review/guidelines/

## 5. Quy tắc làm việc rút gọn của Marketing Artist
- Mọi asset store và ad bám vào cùng một "chủ thể nhận diện" (nhân vật hoặc vật thể icon), đổi một thứ mỗi lần test. [NHẬN ĐỊNH]
- Mỗi tuần: 1 vòng nghiên cứu đối thủ (30 phút Meta Ad Library, thêm AppMagic/Sensor Tower nếu có), 1 vòng đọc kết quả, 1 vòng sản xuất. [NHẬN ĐỊNH]
- Trước khi nộp store: kiểm cỡ (bảng 2.1), kiểm chữ cấm (Best, #1, Free, Sale, Download now), kiểm ảnh có đúng gameplay build hiện tại. Nguồn: Google và Apple ở trên.
- Lưu bản psd/figma gốc theo cấu trúc ma trận để đổi một layer ra biến thể. [NHẬN ĐỊNH]

## Công cụ
| Tên | Link | Dùng cho | Chi phí |
|---|---|---|---|
| Meta Ad Library | https://www.facebook.com/ads/library | xem ad đang chạy của đối thủ, thời gian chạy; không có spend/install/targeting | miễn phí |
| TikTok Creative Center / Ad Library | https://ads.tiktok.com/business/creativecenter | hook và trend creative top | miễn phí |
| Google Ads Transparency Center | https://adstransparency.google.com | quảng cáo của advertiser trên Google | miễn phí |
| Google Play Console Store listing experiments | https://support.google.com/googleplay/android-developer/answer/12053285 | A/B icon, feature graphic, screenshot | miễn phí |
| App Store Connect Product Page Optimization | https://developer.apple.com/app-store/product-page-optimization/ | A/B icon, screenshot, preview trên iOS | miễn phí |
| AppMagic | https://appmagic.rocks | creative, doanh thu, tải, ad intelligence; giá tùy gói, có trial 7 ngày (nguồn thứ cấp) | trả phí |
| Sensor Tower (Ad Intelligence) | https://sensortower.com | lịch sử campaign, creative gallery; bản free giới hạn | trả phí |
| Segwise free Meta tracker | https://segwise.ai | theo dõi tối đa 5 đối thủ trên Meta (vendor nêu) | free tier |
| Google Play Asset Library | https://support.google.com/googleplay/android-developer/answer/16386748 | quản lý graphic listing và experiment | miễn phí |

## Nguồn học
| Nguồn | Link | Loại | Độ tin cậy |
|---|---|---|---|
| Apple screenshot specs | https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications | chính thức | cao |
| Apple app preview specs | https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications | chính thức | cao |
| Apple review guidelines (2.3, 4.1) | https://developer.apple.com/app-store/review/guidelines/ | chính thức | cao (đọc 100k ký tự đầu) |
| Google Play graphic assets | https://support.google.com/googleplay/android-developer/answer/9866151 | chính thức | cao |
| Google Play store listing experiments | https://support.google.com/googleplay/android-developer/answer/12053285 | chính thức | cao |
| Unity creative testing guide | https://unity.com/resources/ad-creative-testing-guide | mạng QC | trung bình-cao, không có số ngưỡng |
| AppLovin high-performing video | https://applovin.com/en/resources/high-performing-video | mạng QC | trung bình, thiên về DTC |
| Liftoff Mobile Ad Creative Index 2025 | https://www.gamespress.com/Liftoffs-2025-Mobile-Ad-Creative-Index-Reveals-UGC-Is-a-Key-Differenti | vendor | trung bình |
| Sensor Tower x Meta puzzle creative 2025 | https://sensortower.com/blog/puzzle-games-creative-trends | vendor, bản đầy đủ trả phí | yếu (chỉ có tóm tắt) |
| SocialPeta tháng 12/2025 | https://socialpeta.com/en/blog/top-mobile-game-ad-creatives-and-advertising-trends-in-december-2025 | vendor | trung bình |
| Mobile Dev Memo, fake ads | https://mdm.co/why-do-mobile-gaming-companies-use-fake-ads | chuyên gia | trung bình, không số |
| ASO Desk Towerlands icon | https://asodesk.com/blog/from-angry-guy-yelling-to-game-graphics-a-b-testing-of-the-towerlands-app-icon/ | vendor case | trung bình, không % |
| SplitMetrics Angry Birds 2 | https://splitmetrics.com/blog/angry-birds-2-as-a-case-study-for-aso-and-ab-testing/ | vendor case, cũ | thấp-trung bình |
| Segwise creative testing | https://segwise.ai/blog/creative-testing-mobile-game-user-acquisition-guide | vendor blog | thấp-trung bình |
| Udonis ad intelligence | https://www.blog.udonis.co/mobile-marketing/mobile-games/ad-intelligence-platforms | agency | trung bình |
