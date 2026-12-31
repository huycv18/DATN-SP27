# 1. Brief và anchor

Dùng khi bắt đầu thiết kế hay sửa một màn, một HUD; hoặc khi Huy gửi ảnh chụp game khác làm mẫu. Ra kế hoạch thị giác trước khi vẽ wireframe ([4-wireframe.md](4-wireframe.md)) hay dựng mockup ([5-mockup-va-so-anh.md](5-mockup-va-so-anh.md)).

**Kết luận:** mỗi màn bám một anchor, là một màn của game đã phát hành làm đúng việc của màn mình. Một ảnh màn thật chứa hàng trăm quyết định đã được chỉnh cùng nhau: tỉ lệ, mật độ, nhịp chữ, chất liệu, chỗ mắt đậu. Trộn nhiều nguồn, hoặc dịch nguồn ra quy tắc trừu tượng trước, sẽ làm mất mối nối đó và cho ra một màn "hợp lý mà nhạt".

Đường đi: brief 5 dòng, chọn anchor, đọc anchor ra `ANATOMY.md`, dịch Keep / Change / Drop, viết kế hoạch. Làm tay hoàn toàn: skill này **không dùng CLI `ui-ref`** (studio không cài). Một ảnh, một thư mục, một file ANATOMY.

## Bước 1. Brief 5 dòng

| Dòng | Nội dung | Ví dụ |
|---|---|---|
| 1 | Game và fiction trong một câu | Roguelite deckbuilder, thợ máy sửa tàu ngầm hỏng giữa đáy biển |
| 2 | Màn này, và một việc người chơi làm ở đó | Màn chọn nâng cấp sau trận: chọn 1 trong 3 bộ phận |
| 3 | Nền tảng, input, khoảng cách nhìn | PC 16:9, chuột và bàn phím chính, tay cầm đủ; ngồi bàn khoảng 60 cm |
| 4 | Engine hoặc chất liệu của build | Mockup HTML, sau đó Unity UI Toolkit |
| 5 | Những gì Huy đã chốt | Đọc ở `projects/<slug>/so-hien-hanh.md`, không lấy từ tin nhắn |

Thiếu một dòng mà dòng đó đổi kết quả thì hỏi Huy một câu, kèm phương án nghiêng về. Không đổi kết quả thì tự giả định và ghi nhãn **Giả định** ở đầu ANATOMY.

Phân loại màn, vì loại màn quyết định màn được "to" tới đâu:

| Loại | Màn PC điển hình | Mức to | Ưu tiên |
|---|---|---|---|
| **Operate** | HUD trong trận, overlay chiến đấu, crosshair, minimap | Kiềm chế. Game là bức tranh, UI chỉ viền quanh | Đọc nhanh dưới áp lực, giữ giữa màn cho game |
| **Manage** | Inventory, shop, cây kỹ năng, bản đồ, settings, rebind | Vừa | Mật độ, tốc độ dò, so sánh |
| **Experience** | Title, phần thưởng, kết quả, lên cấp, đoạn truyện | Dồn hết vào fantasy | Cảm xúc, khoảnh khắc nhớ được |

Anchor một HUD bằng một menu, hoặc ngược lại, là lỗi đọc sai loại hay gặp nhất.

## Bước 2. Chọn anchor

Một hero cho mỗi màn. Huy đã đưa ảnh thì dùng ảnh đó. Chưa có thì đề xuất 2-3 ứng viên, nói rõ từng cái cho được gì, nghiêng về một, rồi nhờ Huy chụp.

Năm tiêu chí, theo thứ tự:

1. **Cùng việc.** Chọn 1 trong 3 nâng cấp, không đếm giờ, là cùng một việc dù ở roguelite, city builder hay card game. HUD bắn súng góc nhìn trên và HUD chiến thuật theo lượt không cùng việc dù cùng "sci-fi".
2. **Cùng ràng buộc.** Input, khoảng cách nhìn, tỉ lệ khung, lượng thông tin gần nhau. Inventory PC dùng chuột là anchor kém cho inventory tay cầm trên TV.
3. **Game đã phát hành và có người chơi thật.** UI đã qua playtest, patch, người chơi. Concept art và mockup portfolio thì chưa qua gì.
4. **Khác art style của mình.** Tách Keep / Change dễ hơn, ít nguy cơ clone.
5. **Ảnh gốc tốt.** Độ phân giải gốc (PC ưu tiên 1920x1080 hoặc cao hơn), không nén nát, không overlay stream, tốt nhất ở trạng thái không mặc định: tên item dài, túi đầy, máu thấp.

Không nói được trong một câu anchor làm gì giỏi hơn các game cùng loại thì loại nó.

**Support:** tối đa 2 ảnh, mỗi ảnh lấp đúng một chỗ trống có tên, ghi trong ANATOMY dạng "mượn: khung viền độ hiếm". Muốn thêm ảnh thứ ba nghĩa là hero sai, đổi hero.

Mẫu tin đề xuất cho Huy:

```
Màn chọn nâng cấp, nghiêng về anchor 1:
1. <Game A>, màn chọn boon: ba lựa chọn là thứ duy nhất có màu trên nền tối.
2. <Game B>, màn lên cấp: thấy build hiện tại ngay cạnh lựa chọn.
3. <Game C>, màn draft phần thưởng: chỉ số dày mà vẫn đọc nhanh.
Chọn 1 vì lựa chọn của mình ít và nặng. Huy chụp giúp màn đó được không?
```

Ứng viên lấy từ trí nhớ, chưa thấy ảnh, thì ghi rõ "nhớ lại, chưa xem ảnh" (nhãn **Chưa biết**). Không có ảnh nào thì vẫn làm được ANATOMY theo trí nhớ, gắn nhãn **Suy ra**, và báo trước rằng bước so ảnh ở file 5 sẽ yếu.

## Nguồn ảnh và bản quyền

Thứ tự ưu tiên:

| Nguồn | Ghi chú |
|---|---|
| Huy tự chụp từ game chạy được | Đúng trạng thái cần, độ phân giải gốc |
| Tài liệu chính thức | Press kit, ảnh trang store, trailer của nhà phát hành |
| Khung hình từ video gameplay được phép xem | Ưu tiên bitrate cao, ghi mốc thời gian |

- **Game UI Database** (`gameuidatabase.com`): robots.txt đọc tháng 11/2026 chặn agent AI đi lấy thay người dùng (`Claude-User`, `ChatGPT-User` và các agent khác) và crawler huấn luyện AI trên toàn site, gắn nhãn `ai-train=no, use=reference` (nguồn: skill `game-ux-ui-design` của SillyToolValley, MIT, file `references/finding-anchors.md`; trang điều khoản cho người đọc chưa được đọc, có thể chặt hơn). Vì vậy: không fetch, không scrape, không đưa ảnh lấy từ đó cho model. Huy tự duyệt site để chọn game và màn, rồi tự chụp màn đó từ game. Skill chỉ được gợi ý loại màn để Huy tra.
- **Interface In Game** (`interfaceingame.com`): nhỏ hơn, có tuyển chọn. Đọc điều khoản trước mọi lần dùng tự động.
- Site khác: đọc điều khoản, tôn trọng robots, ưu tiên dẫn link hơn tải về.
- Anchor chỉ để học. Luôn ghi nguồn. Không ship hay phát tán asset, logo, font, art nhân vật của game khác. Không dựng màn giống tới mức bị nhầm là bản gốc.

Bộ phân loại của Game UI Database vẫn dùng được làm từ vựng khi mô tả thứ cần tìm: loại màn (HUD, bản đồ, item, shop, cây kỹ năng, kết quả, phần thưởng, hội thoại, tutorial, settings, title), góc camera, kiểu UI (flat, flat có texture, tối giản, skeuomorphic, vẽ tay, pixel), phần tử (list, tile, tab, radial, tooltip, diegetic), chất liệu (giấy, gỗ, vải, halftone, art deco).

**Chỗ lưu:** `projects/<slug>/ux/anchor/<man>/`

```
anchor.png          ảnh hero, tên gốc ghi trong ANATOMY
support-1.png       nếu có, tối đa 2
ANATOMY.md          điền theo templates/anatomy.md
```

## Bước 3. Đọc anchor ra ANATOMY

Làm từ pixel, phóng to, đếm. Điền [templates/anatomy.md](../templates/anatomy.md). Mọi số đo ghi kèm độ phân giải ảnh gốc, và quy về px ở 1080p để so được với màn của mình.

| Mục | Đo gì |
|---|---|
| Khối | Sơ đồ ASCII các vùng, mỗi vùng ghi % rộng và % cao của khung. Vùng trống ở đâu, phần tử lớn nhất nằm đâu |
| Thứ tự đọc | Thấy gì thứ nhất, thứ hai, thứ ba; nhờ cỡ, tương phản sáng tối, khoảng trống, chuyển động hay vị trí |
| Chữ | Cỡ px của chữ lớn nhất, chữ thân, chữ nhỏ nhất. Số cỡ chữ khác nhau (màn đã phát hành thường 4-6). Bậc độ đậm, viết hoa, giãn chữ, số có tabular không |
| Màu | Gán vai cho từng màu. Ước % khung của màu nhấn (thường nhỏ). Màu nào mang nghĩa (độ hiếm, phe, nguy hiểm) và có hình hay icon lặp lại nghĩa đó không |
| Hình và chất liệu | Bo góc px, độ dày nét px, nền phẳng / chuyển / có texture, panel kết thúc ra sao (cạnh cứng, mờ dần, hoa văn), cách dựng icon |
| Trạng thái thấy trong ảnh | Chọn và chưa chọn, disabled, mới, khóa, đủ tiền và thiếu tiền. Giữa các trạng thái đổi bao nhiêu, thuộc tính nào mang thay đổi |
| Bề mặt input | Prompt nút nằm đâu, focus hiện ra sao, mặc định chọn gì |

Rồi viết 3-5 **cơ chế**. Một cơ chế gọi tên một chi tiết nhìn thấy được và vấn đề của người chơi mà nó giải:

- Yếu: "bố cục sạch, dễ đọc".
- Mạnh: "ba lựa chọn là vật duy nhất còn bão hòa màu trên nền đã làm tối và giảm màu, nên quyết định là thứ duy nhất trên màn đòi chú ý".

## Bước 4. Dịch Keep / Change / Drop

| Keep (cấu trúc, cơ chế) | Change (bản sắc) | Drop |
|---|---|---|
| Tỉ lệ và khối | Bảng màu, lấy từ fiction của mình | Hệ thống game mình không có |
| Thứ tự đọc | Typeface | Hoa văn gắn với thế giới của anchor |
| Mật độ và nhịp khoảng cách | Chất liệu, texture, cách xử lý cạnh | Đồ đạc riêng của nền tảng anchor |
| Cách các trạng thái khác nhau | Cách dựng icon và toàn bộ art icon | Thứ không giải thích được vì sao có |
| Chỗ đặt prompt và focus | Mọi nhãn, số, tên | |
| Cấu trúc chuyển động, nếu đã quan sát | Từ vựng hoa văn | |

Phía Change lấy từ chính game: thế giới làm bằng gì, nhân vật trong đó sẽ in, khắc hay chiếu chữ lên đâu, các phe nói bằng từ gì. Game quản lý quán rượu và game kinh dị trạm vũ trụ bỏ hoang có thể chung một anchor mà ra hai màn không giống nhau chút nào.

**Ví dụ rút gọn.** Màn kết quả của game party 4 người ném đồ trên mái trường. Anchor: màn kết quả một game đua xe.
- Keep: hàng xếp hạng chiếm 60% bề rộng, hàng của mình to hơn và lệch ra; một vật ăn mừng phá khung ở góc trên trái; 3 hành động trên một hàng sát mép an toàn dưới, có glyph prompt; thưởng đếm lên bên phải mỗi hàng.
- Change: cờ caro và chrome thành giấy vở, băng dính, nét bút dạ; chữ nghiêng đua xe thành chữ tay tròn, số dùng sans thường; thứ hạng thành cấp câu lạc bộ.
- Drop: thời gian vòng, sơ đồ đường đua.
- Táo bạo dồn vào: ảnh người thắng xé toạc khung ảnh dán băng dính. Mọi thứ còn lại yên.

## Bước 5. Kế hoạch

Cuối ANATOMY là kế hoạch, gồm đủ bốn thứ:

1. **4-6 màu có tên và vai:** nền, bề mặt, chữ chính, chữ phụ, nhấn, một màu nghĩa (nguy hiểm hoặc độ hiếm). Màu nghĩa luôn có hình hoặc icon đi kèm.
2. **Vai chữ:** display, thân, số. Số đọc dưới áp lực (máu, tiền, giờ) dùng tabular.
3. **Layout ASCII ở tỉ lệ của mình** (16:9, 1920x1080), có % vùng.
4. **Một chỗ dồn độ táo bạo.** Chỉ một. Phần còn lại yên.

Rồi hỏi: **kế hoạch này có lắp vào một game tương tự mà không đổi gì không?** Có thì đó là mặc định, chưa phải lựa chọn. Tìm một quyết định chỉ game này mới làm, rồi sửa.

**Luật studio cho kế hoạch:**
- Kế hoạch là đề xuất. Phong cách art và UI do art-ux đề xuất ở `projects/<slug>/de-xuat/ui-<man>.md`, Huy duyệt bằng trang so sánh (anchor, kế hoạch, mockup đặt cạnh nhau). Chưa duyệt thì không lan sang spec, Unity hay strings.
- Tham số nhìn thấy mà Huy giữ quyền (cỡ khung, số ô, giới hạn) chỉ đọc từ `so-hien-hanh.md`. Kế hoạch cần đổi thì ghi vào `de-xuat/`, không tự sửa.
- Mọi khẳng định trong ANATOMY gắn nhãn: **Đã đo** (đếm px trên ảnh, ghi độ phân giải), **Có nguồn** (link), **Suy ra**, **Giả định**, **Chưa biết**.

## Lỗi đọc hay gặp

| Lỗi | Dấu hiệu | Sửa |
|---|---|---|
| Chép bề mặt, mất cơ chế | Panel giống, thứ bậc bị dàn phẳng | Nheo mắt so thứ tự đọc của hai ảnh |
| Làm loãng mật độ | Bản nháp ít phần tử hơn hẳn anchor | Đếm phần tử ở cả hai |
| Khoảng cách kiểu web | Padding, bo góc mang từ app | Đo gutter thật của anchor |
| Giữ bảng màu của anchor | Bảng màu mới chỉ cách anchor vài bậc | Lấy lại màu từ fiction |
| Sai loại màn | HUD bám menu, menu bám HUD | Phân loại lại ở bước 1 |

## Nhiều màn

Mỗi màn một hero, nhưng game cần một ngôn ngữ thị giác. Màn đầu được Huy duyệt xong thì thành nguồn phong cách cho các màn sau: màn sau lấy cấu trúc từ hero của nó, lấy bản sắc từ màn đầu. Ghi màu chung, vai chữ, luật hình một lần ở `projects/<slug>/ux/anchor/STYLE.md`, sửa ngay khi Huy chỉnh.
