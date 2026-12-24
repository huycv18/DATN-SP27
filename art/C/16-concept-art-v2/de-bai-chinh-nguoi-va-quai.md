# Đề bài: chỉnh 6 nhân vật và 4 con quái (2026-12-24)

Huy, qua người dùng: tập trung làm 2 nhân vật chính, 2 NPC, 2 phản diện, 4 con quái. Hình đang có đã duyệt ở mức concept, chỉnh trên nền đó, không vẽ lại từ đầu.

| Phần | Phiên | Thư mục được ghi | Đợt |
|---|---|---|---|
| A. Việt, Niamh | viet-niamh-cs | `nhan-vat/chinh/`. Huy đã chuyển `nhan-vat/` cho nhánh này (commit `47b5a61`) | 2, mở 2026-12-24 |
| B. Ingrid, Linh | ca2-tram | `nguoi/chinh/` | 1 |
| C. Daskel, Maro | ca2-trang-bi | `nguoi/chinh/` | 2 |
| D. Driftmoth, Skitter Ray, Sting Krill, Arc Eel | ca2-driftlife | `driftlife/chinh/` | 1 |

Scrapmaw không nằm trong đợt này.

## Ba bước, dừng sau mỗi bước chờ người dùng duyệt

1. Dáng chính và hình tô đen.
2. Biểu cảm với người, trạng thái và mức thương tích với quái.
3. Thử ở cỡ thật trong game, rồi tờ so cỡ chung cho cả 10.

**Đợt này chỉ làm bước 1.**

## Quy tắc tạo hình, áp cho cả sáu người

Bản đầy đủ: `../05-nhan-vat/style-citizen-sleeper/ghi-chu.md`, mục "Tạo hình cơ thể". Lời người dùng: "đầu nhỏ, ngực và mông to, eo lại rất nhỏ, chân tay thon thuôn". **Tỉ lệ người thường là sai.**

| Luật | Việt | Niamh | Ingrid | Linh |
|---|---|---|---|---|
| Đầu so với chiều cao | 1/13 | 1/9 | Khoảng 1/12, chưa tính búi tóc | 1/11 tới 1/12,5, đo đỉnh tóc tới cằm. Khối đầu tính cả tai nghe hẹp hơn hẳn vai |
| Khối lớn | Vai và bắp tay, tam giác ngược | Ngực và hông | To béo, lùn: khối tròn liền từ vai xuống hông, rộng nhất ở bụng, bụng hơi phệ | Mảnh, cao 0,85 u, chỉ nhỉnh hơn Niamh một chút. Khối lớn nằm ở khăn vai và vạt áo xòe |
| Eo | Nhỏ, ở 45% chiều cao | Khoảng 1/3 hông | Không thắt eo, đai nằm dưới bụng | Rất nhỏ, đặt cao để chân dài |
| Chân | Chữ V xuống cổ chân nhỏ | Thuôn một mạch | Đùi đầy, thuôn đều xuống cổ chân nhỏ. Chân ngắn | Thuôn một mạch, không kéo dài quá |
| Bàn chân | Nhỏ | Nhỏ | Nhỏ, không dùng bốt to bè | Nhỏ, không dùng bốt to bè |

Cột Ingrid theo người dùng 2026-12-24: "to béo lùn (bụng hơi phệ ra xíu) và chân thon xuống như tạo hình". Bản 3 bị trả lại: "người vẫn cao quá, cho lùn thôi và độ tuổi u50. phần cơ thể rút ngắn lại". Bản 4 cao 0,70 u tính tới đỉnh búi tóc (GDD ghi 0,95 u), lùn nhất nhóm, giữ bề ngang, chân khoảng 1/3 chiều cao, mặt gần 50 tuổi. Dáng "tự tin bá đạo hơn với cây cờ lê to": cờ lê dài gần bằng người, hai dáng A vác vai, B cắm đất. Cột Linh là đề xuất của điều hành, chờ duyệt hình. Viền là vài đường cong dài, chỗ gặp nhau gập góc rõ. Nếp vải chỉ ở khớp. Tả tỉ lệ bằng chữ thì máy vẽ kéo về người thường, nên **phải dựng khung dáng phẳng trước** (cách làm trong `dang_moi.py`) rồi mới sinh ảnh.

## Phần A, bước 1: dáng Việt và Niamh

Người dùng 2026-12-24: "2 NPC đã có dáng khá đẹp nhưng NVC thì chưa có, dáng của nó đang trông cứng và đơ quá".

**Vì sao đơ:** hai người cùng một kiểu chống tay lên hông, trục thân thẳng đứng, vai và đai gần như song song, hai chân chia đều sức nặng, không tay nào làm gì. Ingrid và Linh sống hơn vì có đồ trong tay và cử chỉ nói ra tính cách.

**Giữ nguyên:** mặt, tóc, trang phục, màu, tỉ lệ cơ thể, chiều cao 1,00 u và 0,80 u. Chỉ đổi dáng. Bốn hình gốc ở `05-nhan-vat/style-citizen-sleeper/` đã chốt, không ghi đè.

| Luật dáng | Cách làm |
|---|---|
| Có một đường cong chính | Đầu, sống lưng, chân trụ nằm trên một đường chữ C hoặc S, không thẳng đứng |
| Vai và hông nghiêng ngược nhau | Lệch thấy rõ khi tô đen |
| Dồn sức nặng | Một chân trụ, chân kia buông, gác hoặc đang bước |
| Tay có việc | Mỗi tay một việc khác nhau, bàn tay tách khỏi thân để đọc được khi tô đen |
| Đồ và tóc động theo | Áo khoác, tay áo buộc hông, dây đèn, đuôi tóc lệch theo hướng người |

Bộ dáng đầu (đấm tay, giơ đèn, gác thùng, lật hộp, gãi gáy, ngoái lại) bị bỏ 2026-12-24: "các dáng dựa theo tính cách chưa hợp lý lắm, thử thêm pose khác xem. ở việt thì nổi bật với sự tự tin còn niamh thì sự duyên dáng kín đáo".

| | Việt: tự tin, thoải mái, không gồng | Niamh: duyên dáng kín đáo, cử chỉ nhỏ và khép |
|---|---|---|
| 1 | Ngả nhẹ ra sau, một tay kéo ve áo, tay kia đút túi, cằm hếch, cười nửa miệng | Vén tóc sau tai, mắt nhìn xuống, tay kia giữ hờ khuỷu, chân bắt chéo |
| 2 | Ngón cái chỉ vào ngực kiểu "để đó cho tôi", vai xoay chéo | Xoay lưng ba phần tư, ngoái nhìn qua vai, tay đặt nhẹ trên hộp ở đai |
| 3 | Sải bước thẳng tới, áo khoác mở bay về sau | Hai tay đan sau lưng, đầu nghiêng, một mũi chân chạm đất, khẽ cười |
| 4 | Ngồi ghé lên thùng hàng, một chân duỗi dài, tay xoay đèn | Bước chậm, một tay chạm cổ áo, tay kia buông mềm, mắt liếc sang bên |

**Niamh, người dùng chọn dáng riêng 2026-12-24** (gửi ảnh mẫu dáng): cúi người từ hông, tay trong chống đùi, tay ngoài vén tóc, **tóc thả không buộc**, đầu nhỏ hơn một chút (khoảng 1/10), thêm nét dịu dàng. **Mặt quay ra nhìn người xem** ("mặt niamh quay ra nhìn t"), tay gần người xem vén tóc, tay phía xa chống đùi. Bốn dáng Niamh ở bảng trên không dùng. Ảnh mẫu là của người khác, chỉ học dáng, không đưa vào repo.

**Việt, người dùng tả dáng riêng 2026-12-24:** "1 tay trái ôm thùng đồ to trên vai 1 chân đối diện chống lên 1 thùng đồ xem. tay còn lại tự chỉ vào người kiểu tự tin t làm được tất ấy". Bốn dáng Việt ở bảng trên không dùng. Thùng không che mặt và ký hiệu tam giác, vai rộng đúng hình đã chốt.

**Chốt tư thế Việt và Niamh 2026-12-24** (người dùng: "Chốt, sửa ngón tay Việt"). Hình còn sửa, chưa duyệt:

- Việt: "Chỉnh lại logic quần áo, cơ thể của việt nhé. đang sai khớp và sai cấu trúc". Tay phải chỉ chìa ngón cái.
- Niamh: "cho đầu tự nhiên hơn đi giờ trông không đúng giải phẫu cơ thể", "cho đứng lên xíu nữa thui", "tóc thẳng dài qua đầu gối không để xoăn nữa".

- Niamh, vòng sau: "dáng mới niamh tốt nhưng sửa chân đằng sau không thể dài hơn chân trước. và tóc đang bị thuôn dần về đuôi thì sửa lại cho nó thẳng đều tới cuối đuôi tóc". Đuôi tóc cắt ngang bằng, áp cho mọi tờ của Niamh.

- Niamh duyên ở đường cong, cổ tay và cách nghiêng đầu, không tạo dáng gợi cảm.
- Không dùng dáng khoanh tay đứng yên: đó là dáng của Jonas (`cot-truyen.md` dòng 572).
- Vòng này chỉ phác: `nhan-vat/chinh/phac-dang-viet.png` và `phac-dang-niamh.png`, mỗi tờ bốn dáng có mặt và đồ thật. Người dùng chọn rồi mới vẽ hoàn chỉnh `dang-viet.png`, `dang-niamh.png`.
- Tờ bốn góc của hai người vẫn dùng dáng đứng thẳng, đó là hình để dựng, không phải dáng chính.

## Phần B, bước 1: Ingrid và Linh, bản 2

Bản 1 (`nguoi/chinh/dang-*.png`) bị người dùng trả lại 2026-12-24: hai người sai quy tắc tạo hình so với nhân vật chính, Linh "giống y tá bác sĩ hơn" thông dịch viên. Hai tờ bốn góc hoãn tới khi chốt dáng mới.

**Ingrid:** giữ mặt, tóc, tạp dề, đai, ý tưởng vác cờ lê. Dựng lại thân theo quy tắc trên.

**Linh:** bỏ áo khoác dài màu xám trắng và máy bảng kẹp tay, vì hai thứ đó đọc ra bác sĩ. Giữ mặt, tóc bob, tai nghe tím lớn, số buồng 05-A, dáng nghiêng đầu và ngửa tay. Phải thấy ngay cô làm nghề nghe và nói: tai nghe có cần micro trước miệng, máy dịch có loa nhỏ và màn sóng âm. Không để AI vẽ chữ. Vẽ ba hướng trang phục cho người dùng chọn:

| Hướng | Trang phục |
|---|---|
| 1 | Áo dài tay cổ cao, xẻ tà từ eo, gợi cắt may áo dài Việt Nam, quần ống thuôn. Màu tím chàm là chính. Máy dịch đeo chéo ngang hông |
| 2 | Áo khoác ngắn ngang eo, cổ đứng, tay xắn. Loa dịch gắn ở vai, dây tai nghe nối xuống máy ở đai |
| 3 | Bộ đồ gọn kiểu sứ giả: áo gi-lê dài ôm eo, khăn quàng vai có dải thẻ màu, mỗi màu một thứ tiếng |

**Người dùng chọn hướng 3 (2026-12-24).** Bản 3 sửa cổ ngắn lại, tối đa ba thẻ màu, máy dịch rõ loa và màn sóng âm. Chiều cao 0,85 u (người dùng: "linh chỉ cao hơn niamh 1 chút thôi nhé"), GDD đang ghi 1,05 u.

GDD đang ghi Linh mặc áo khoác dài xám nhạt, cầm máy bảng. Đây là hướng của artist, chọn xong thì trình Huy sửa GDD.

- Giao `nguoi/chinh/dang-ingrid-v2.png` và `nguoi/chinh/dang-linh-v2.png` (ba hướng cạnh nhau). Cả hai đặt cạnh Việt và Niamh, có hàng tô đen, hàng cỡ thật và **bảng đo tỉ lệ** đầu, eo, hông, cổ chân so với Việt và Niamh.
- Tối đa 4 lượt sinh mỗi tờ. Không người nào được giống Niamh.

**Người dùng duyệt Ingrid bản 4, dáng A (2026-12-24: "ingrid A ok đó").** Gốc: `nguoi/chinh/dang-ingrid-v4.png`, 0,70 u.

## Phần B, bước 2: Ingrid

| Giao trong `nguoi/chinh/` | Nội dung |
|---|---|
| `turnaround-ingrid-v4.png` | Trước, 3/4, nghiêng, sau. Thân, mặt, đồ đúng dáng A, đứng thẳng, hai tay buông mở nhẹ, không cầm cờ lê. Cờ lê khổng lồ vẽ rời bên cạnh, đúng tỉ lệ, để ghép vào tay khi làm chuyển động. Có hàng tô đen |
| `bieu-cam-ingrid-v4.png` | Năm mặt theo GDD: bình thường, bực, tập trung, vui khi sửa được, mệt. Cùng gương mặt gần 50 tuổi. Mặt ít biểu cảm, đùa chỉ ở mắt |

Cờ lê nhỏ ở hông phải, búa ở hông trái, cuộn đồ sau lưng, số 03-A ở ngực trái: đúng ở cả bốn góc. Tờ bốn góc bản cũ (`turnaround-ingrid.png`) bỏ.

### Ingrid thêm đồ nghề

Người dùng 2026-12-24: "thêm nhiều đồ nghề, túi đồ nghề cho ingrid: 2 cái túi hộp ở vai với 1 cái túi nhỏ ở phía bên phải sát cạnh túi đang đựng búa".

| Thêm | Chỗ đặt | Đồ bên trong |
|---|---|---|
| Hai túi hộp | Mỗi vai một cái, đai quấn quanh bắp tay trên, mặt ngoài vai | Đóng nắp cả hai, giống hệt nhau, không ló đồ (người dùng 2026-12-24: "túi hộp ở vai đều đóng vào như nhau") |
| Một túi nhỏ | Trên đai, sát túi búa, phía ngoài. Nhìn thẳng là bên phải hình, tức hông trái của cô | Kìm hoặc cuộn băng dính ló ra |

- Cùng da sẫm và chỉ may với hai túi đang có. Túi nhỏ bằng khoảng nửa túi búa.
- Túi vai không che số 03-A, không vướng cờ lê khổng lồ vác trên vai phải ở dáng A.
- Đúng bên ở cả bốn góc. Các túi và đồ cũ giữ nguyên chỗ.

**Ingrid chốt ở bản 6 ngày 2026-12-24** (người dùng: "chỉ sửa thêm 1 cái nữa là chốt", chỗ đó đã sửa đúng). Hình chuẩn: `nguoi/chinh/dang-ingrid-v6.png`, `turnaround-ingrid-v6.png`, `bieu-cam-ingrid-v6.png`.

**Người dùng chốt Linh bản 4, mức 2 (2026-12-24: "ừa linh ở mức 2").** Gốc: `nguoi/chinh/dang-linh-v4.png`, hình mức 2, đầu 1/12,5, cao 0,85 u.

**Linh chốt ở bản 5 ngày 2026-12-24** (người dùng: "ingrid chốt a mới còn linh chốt 5"). Hình chuẩn: `nguoi/chinh/dang-linh-v5.png`, `turnaround-linh-v4.png`, `bieu-cam-linh-v4.png`. Phần B còn bước 3: thử cỡ thật và tờ so cỡ chung.

## Phần B, bước 2: Linh

| Giao trong `nguoi/chinh/` | Nội dung |
|---|---|
| `turnaround-linh-v4.png` | Trước, 3/4 (xoay hẳn khoảng 45 độ), nghiêng, sau. Đứng thẳng, hai tay buông mở nhẹ. Cỡ đầu đúng mức 2 ở cả bốn góc. Có hàng tô đen |
| `bieu-cam-linh-v4.png` | Năm mặt theo GDD: bình thường, lịch sự, bối rối trước thương nhân, lo, cười ngượng. Có tai nghe, cần micro và khăn |

- Đúng bên theo hình đã chốt, nhìn thẳng: máy dịch ở bên trái hình, đuôi khăn và số 05-A ở bên phải hình.
- Góc sau phải thấy khăn quấn và quai tai nghe.
- **Khăn đổi 2026-12-24** ("thay thẻ tên của linh trên khăn thành các họa tiết của khăn ấy"): bỏ hai thẻ màu, thay bằng dải họa tiết dệt trong vải ở đuôi khăn, giữ màu vàng trầm và xanh ngọc, mô típ sóng âm. Thêm đường họa tiết mảnh theo mép khăn ở vai. Không dùng tam giác, tròn, vuông, thoi (ký hiệu bốn người chơi). Số buồng 05-A giữ.
- Làm mịn viền tai nghe đang răng cưa.
- `bieu-cam-linh.png` ở thư mục cha đã duyệt: lấy mặt và cách diễn, thay trang phục mới. Không ghi đè.

## Phần D, bước 1: bốn con quái, bản 2

Bản 1 (`driftlife/chinh/dang-bon-loai.png`) bị bỏ. Người dùng chốt 2026-12-24: "bản lúc bình thường là bản 2 còn khi tấn công sẽ là bản 1 nhưng là thêm tư thế của quái đang vào thế tấn công".

| Lúc | Dáng và màu lấy ở đâu |
|---|---|
| Bình thường, cả bốn loài | `driftlife/to-1-bon-driftlife.png` bản hiện tại: Skitter Ray `#6B9AD4`, Sting Krill không đèn vàng, không càng đỏ, Arc Eel mắt lam băng |
| Tấn công, Arc Eel và Sting Krill | `driftlife/to-2-dang-bao-don.png`: mắt đỏ, đèn vàng, càng đầu đỏ, kèm tư thế co lò xo, lao cắn, cuộn vòng phóng điện, gập chữ C, lao chích |
| Hồi sau đòn | Tư thế ở `to-2`, màu về bản bình thường, đèn tắt |
| Driftmoth, Skitter Ray | GDD không cho hai loài này đòn nào, nên không có dáng tấn công. Lúc bỏ chạy vẫn dùng màu bình thường |

Nghĩa trong game: mắt đỏ và đèn vàng chỉ bật khi con vật sắp đánh. Màu đòn người dùng đổi 2026-12-24 ("lao ra nên là đỏ. và phóng điện màu tím hoặc xanh tím"):

| Đòn | Màu mới | GDD đang ghi |
|---|---|---|
| Arc Eel lao cắn, Sting Krill lao chích | Đỏ | Vàng |
| Arc Eel phóng điện | Xanh tím sáng, tia lõi trắng | Đỏ |

Đây là hướng của artist, trình Huy sửa `combat-driftlife.md`. Màu phóng điện phải khác vòng tê liệt (tím nhạt), luồng bắt (xanh coban) và ống nền tím.

- Giao `driftlife/chinh/dang-bon-loai-v2.png`: hàng bình thường của bốn loài, hàng tấn công của Arc Eel và Sting Krill, tô đen, cỡ thật 108 px mỗi u trên trời tối và trên xác tàu.
- Ưu tiên ghép và đổi màu bằng code từ hình đã duyệt. Không cần sinh ảnh mới thì không sinh.
- Kèm ảnh tách nền từng dáng, dùng cho bước 2.

**Người dùng duyệt `driftlife/chinh/dang-bon-loai-v2.png` ngày 2026-12-24.** Màu chốt: lao đỏ `#F75A46`, phóng điện tím `#B066FF`.

## Phần D, bước 2: các trạng thái còn lại

Gốc dáng và màu là ảnh tách nền trong `driftlife/chinh/v2/`. Nội dung từng trạng thái lấy ở `combat-driftlife.md` và bốn tờ `driftlife/trang-thai/`, nhưng **không lấy dáng của bốn tờ đó**.

| Loài | Trạng thái cần vẽ | Đã có, đưa vào tờ |
|---|---|---|
| Driftmoth | Cảnh giác, bị đánh bay đi, tê liệt, bị bắt, chết | Bình thường |
| Skitter Ray | Cảnh giác, lướt chạy, tê liệt, bị bắt, chết | Bình thường |
| Sting Krill | Cảnh giác, tê liệt, bị bắt, chết | Bình thường, báo và lao chích, hồi |
| Arc Eel | Cảnh giác, tê liệt, bị bắt, chết | Bình thường, báo và lao cắn, báo và phóng điện, hồi |

- Giao `driftlife/chinh/trang-thai-<loai>.png` cho từng loài và `driftlife/chinh/muc-thuong-tich.png`. Mỗi tờ có tô đen và cỡ thật trên trời tối, trên xác tàu.
- Cảnh giác chỉ đổi tư thế, chưa bật màu đòn. Màu đòn chỉ có khi sắp đánh.
- Vết nứt không che mắt.
- Sửa kèm: vòng và tia phóng điện thêm lõi trắng, mép tối để không chìm trên ống tím. Sting Krill lúc báo đòn thêm dấu hướng lao và viền sáng để thấy được ở 50 px.
- Vòng tê liệt tím nhạt nay gần màu phóng điện. Phân biệt bằng nét: tê liệt là vòng mảnh cạn dần, phóng điện là vùng đặc có tia. Đặt hai thứ cạnh nhau ở cỡ thật, còn lẫn thì báo điều hành.

## Phần D, bước 2, bản 2: chết không vỡ vụn, yếu dần thì chậm dần

Người dùng 2026-12-24: "tất cả chết không phải bị vỡ vụn ra. con nào khi càng yếu [...] sẽ di chuyển chậm và chuyển động chậm hơn". Mục này thắng bước 2 ở trên khi khác nhau.

| Loài | Tê liệt | Bị bắt | Chết, thân còn nguyên |
|---|---|---|---|
| Driftmoth | Giữ | Giữ | Hai cánh gấp đôi lại, nằm bẹp trên mặt xác tàu |
| Skitter Ray | Co cong người về phía dưới | Cuộn tròn | Gần giống dáng bình thường nhưng đã chết: cánh rũ, đuôi thõng, mắt tắt |
| Sting Krill | Giữ | Giữ | Thân hơi cong, càng và chân ôm nhẹ vào bụng, râu rũ, yếu ớt, không còn sức sống |
| Arc Eel | Thân hình sóng | Giữ | Không vỡ. Người dùng chưa tả dáng, điều hành đề xuất: thân buông lỏng, mào cụp, mắt tắt |

- Chết: không mảnh rời, không mép răng cưa. Màu nhạt và xỉn đi, vẫn nhận ra loài. Tô đen phải khác tê liệt: chết thì mềm và rũ, tê liệt thì gồng cứng.
- Ngoài không gian không có mặt đất. Dáng chết vẽ nằm trên mặt xác tàu, ở chỗ trống thì trôi với đúng dáng đó.
- Mức thương tích: càng yếu thân càng rũ, màu càng xỉn, nhịp chuyển động càng chậm. Vết nứt chỉ còn vài vết mảnh, không phủ kín thân, để không gợi là sắp vỡ.
- Nhịp chuyển động đề xuất, chưa thử: lành 100%, rạn 80%, nặng 55%. Đây là nhịp animation. Tốc độ bơi thật (u/s) là số cân bằng của GDD, chờ Huy quyết.

### Arc Eel, các lúc ra đòn

Người dùng 2026-12-24: "khi tê liệt thì dáng hình sóng. phóng điện tròn quấn quanh người theo từng vòng như lò xo rồi trên từng vòng có thêm các tia điện lan ra ngoài. khi báo trước lao cắn phần đuôi cuộn tròn ra sau phần đầu để nguyên. hồi là về trạng thái bình thường".

| Lúc | Dáng |
|---|---|
| Tê liệt | Thân hình sóng, gồng cứng. Dùng lại được dáng sóng của `v2/arc-eel-hoi.png` vì lúc hồi không còn dùng dáng này |
| Báo trước phóng điện | Vòng điện bắt đầu hiện quanh thân, ít vòng, tia ngắn |
| Phóng điện | Các vòng điện quấn quanh thân nối nhau như lò xo, vòng trước đè lên thân, vòng sau khuất sau thân. Từ mỗi vòng có tia điện lan ra ngoài |
| Báo trước lao cắn | Đuôi cuộn tròn về phía sau, đầu giữ nguyên dáng đang có |
| Lao cắn | Giữ |
| Hồi | Đúng dáng và màu lúc bình thường |

- Màu đòn giữ: lao đỏ `#F75A46`, phóng điện tím `#B066FF`, lõi tia trắng, mép tối.
- Vẫn giữ đường mép mảnh cho vùng trúng đòn 2,5 u, để người chơi biết đứng đâu là an toàn. Bỏ nền đặc nếu nó che mất vòng lò xo.
- Hồi giống hệt bình thường thì người chơi khó biết lúc nào nên đánh (`combat-driftlife.md` dòng 524: "đánh lúc nó hồi"). Dáng theo người dùng, tín hiệu thêm nếu cần thì làm ở khâu hiệu ứng.

## Luật chung

- Style: `../15-style-citizen-sleeper/style-chung.md` và bốn hình chuẩn ở `../05-nhan-vat/style-citizen-sleeper/`. Cách làm: mục "Cách làm" ở `ke-hoach.md`.
- Chiều cao, màu, tính cách theo GDD, trừ các chỗ người dùng đã đổi ở trên. Màu đòn chỉ hiện khi quái sắp đánh. Thấy cần đổi các thứ này thì ghi ra và hỏi điều hành, không tự đổi.
- **Không ghi đè hình đã duyệt.** Bản mới nằm trong thư mục `chinh/`, duyệt xong mới thay.
- Sửa từng nấc nhỏ từ bản đang có. Tối đa 4 lượt sinh mỗi tờ, mỗi phiên một lượt một lúc. Hết quota thì dừng và báo.
- Nhãn trên tờ: "Ảnh AI, concept, chưa duyệt". Chữ và số đặt bằng code.
- Mở từng tờ ở cỡ gốc để soi trước khi báo. Ghi `chinh/ghi-chu.md`: ảnh nguồn, số lượt, lỗi còn lại.
- Không commit, push, sửa GDD, xóa file người khác, mở thêm phiên hay subagent.

## Phần D, sửa sau khi xem 5 tờ (2026-12-24, chưa giao)

- **Driftmoth chết** (người dùng: "lúc drift chết thì cánh gấp đôi vào nhau"): hai cánh chập vào nhau, mặt trong áp mặt trong như bướm khép cánh, thân nằm nghiêng trên mặt xác tàu. Không gập riêng từng cánh. Sửa cả tờ trạng thái và ảnh tách nền.
- **Sting Krill chìm trên ống tím, không đổi màu thân.** Viền sáng 1 px đang có chưa đủ. **Người dùng để sau, nhắc lại khi làm bối cảnh.** Đề xuất: viền sáng 2 px kèm bóng đổ phẳng in xuống ống. Không dùng quầng sáng, trái luật style sinh vật số 2 và 5. So ở cỡ thật trên ống tím, đá hồng và trời tối.

## Sửa đợt sau 13:20 ngày 2026-12-24 (người dùng vừa xem, chưa giao)

**Chốt:** Sting Krill và Arc Eel, tờ `trang-thai-*-v2.png` ("sting ok chốt", "Arc ok chốt"). Đổi nhãn hai tờ sang "duyệt 2026-12-24".

**Việt vác thùng** ("phần chân đang sai cấu trúc tỉ và túi quần sai vị trí"):
- Đùi đang quá to và dài so với ống chân, gối chân trụ nằm quá thấp. Đùi và ống chân dài gần bằng nhau, gối ở giữa hông và cổ chân. Đùi thon lại, thuôn đều xuống cổ chân nhỏ như dáng cũ đã chốt.
- Chân gác thùng: đùi và ống chân cùng độ dài với chân trụ, có tính rút ngắn do phối cảnh. Gối gập đúng khớp.
- Túi quần đang nằm trên mặt đùi gác, sát bẹn. Đưa về mặt ngoài đùi phải, dưới hông, như dáng cũ, xoay theo hướng đùi.
- Thân trên, mặt, tay, hai thùng giữ nguyên. Dựng khung xương chân trước, kiểm độ dài đùi và ống chân bằng số rồi mới vẽ.

**Skitter Ray, tờ trạng thái** ("bị mất hình thái gốc và bị biến dạng nhiều quá"): Tê liệt đang giống con rùa có chân, Bị bắt thành quả bóng, Chết giống tấm da bốn chân. Vẽ lại ba ô này từ hình `v2/skitter-ray-thuong.png`:
- Dáng nào cũng phải còn: thân dẹt hình thoi, hai cánh nhọn, đuôi mảnh dài có mũi nhọn, hai sừng cong, dải trắng gãy khúc.
- Tê liệt: hai mũi cánh cụp cong xuống dưới, thân vẫn dẹt, đuôi cong theo.
- Bị bắt: hai cánh cuốn ôm vào thân, đuôi quấn một vòng bên ngoài. Vẫn thấy mũi cánh, đầu và đuôi, không thành hình cầu.
- Chết: gần như dáng bình thường, cánh rũ, đuôi buông, mắt tắt, màu xỉn.
- Tô đen cả ba phải nhận ra là cá đuối khi đặt cạnh hình gốc.

**Mức thương tích, bản 3** (nguyên văn: "drift và ray thì làm theo kiểu bị rách cánh ấy thay vì vỡ vụn. còn sting thì là gãy càng với nặng là cả càng cả mai trên cơ thể. arc thì là vết thương như bị dao cắt vào"):

| Con | Rạn | Nặng |
|---|---|---|
| Driftmoth | Mép cánh rách một, hai đường | Cánh rách sâu, thủng lỗ, mép tua |
| Skitter Ray | Mép cánh rách một, hai đường | Hai cánh rách sâu, mất một mảng mép |
| Sting Krill | Gãy một càng | Gãy càng và nứt vỡ mai trên thân |
| Arc Eel | Một, hai vết chém mảnh dứt khoát | Nhiều vết chém dài, sâu, chéo thân |

Bỏ vết nứt kiểu kính vỡ. Vết thương không máu me. Giữ dáng rũ dần, màu xỉn dần. Vết rách và càng gãy phải thấy được trên tô đen và ở cỡ thật.

**Driftmoth chết:** hai cánh chập vào nhau (mục trên).

**Niamh, trả cấu trúc tạo hình cũ vào pose cúi vén tóc** (người dùng: "đưa lại cấu trúc tạo hình của niamh về lại pose này nhé"). Pose, mặt, hai tay, tóc thẳng dài giữ nguyên. Khối cơ thể lấy theo dáng cũ đã chốt (cột "Dáng cũ" trên `nhan-vat/chinh/dang-niamh.png`):
- Eo thắt nhỏ, hông và đùi là khối lớn phóng đại, chuyển mềm, hai bên đều.
- Từ đùi thuôn rõ xuống gối, ống chân, cổ chân nhỏ. Bản hiện tại ống chân đang thẳng như ống, đùi và hông bị thu nhỏ.
- Giày nhỏ lại theo cổ chân. Tay thon như cũ.
- Đầu khoảng 1/10, vẽ thẳng ở cỡ đó, không thu bằng code vì từng làm giãn cổ. Cổ và vai nối tự nhiên.
- Chân sau không dài hơn chân trước.
- Làm chung một lượt với đuôi tóc: rộng đều, cắt ngang gọn, có nét viền, không răng cưa, không sợi rời.

**Vòng sau, 2026-12-24:** Việt bỏ hẳn túi quần ("cái túi ở quần việt bỏ đi"), áp cho mọi tờ của Việt. Niamh tăng khối ngực, hông và mông thêm một nấc khoảng 10 đến 15%, vẫn kín đáo: áo cổ cao đóng kín, không hở da, không đổi góc nhìn để phô ra. Tóc bỏ vân như gỗ, đầu hướng tới 1/10.

**Người dùng trả lời 2026-12-24:** "ok niamh cho đầu nhỏ lại nữa là dc. việt chốt, drift chốt ray chiều sửa".
- **Việt chốt:** `nhan-vat/chinh/dang-viet.png`, hình lớn `gen/viet-vac-v6.png`. **Driftmoth chốt:** `driftlife/chinh/trang-thai-driftmoth-v3.png`. Đổi nhãn sang "duyệt 2026-12-24". Hình nhỏ trong hộp mẫu Driftmoth vẽ lại theo dáng cánh chập.
- **Niamh chốt** (người dùng: "dáng mới niamh đầu nhỏ ok rồi. chốt nhé"): `nhan-vat/chinh/dang-niamh.png`, hình lớn `gen/niamh-v7-1.png`. Không thu đầu thêm. Đổi nhãn sang "duyệt 2026-12-24". Bốn góc và biểu cảm lấy tỉ lệ từ hình này.
- **Skitter Ray** sửa buổi chiều. Chỗ đã thấy: mấu nối ở đuôi ô Bị bắt.

**Chiều cao mới 2026-12-24, thay mọi số cũ ở trên:** Việt 1,00 u, Linh 0,97 u, Niamh 0,94 u (cao hơn vai Việt, thấp hơn đỉnh đầu Việt), Ingrid 0,70 u. Mei (Sau MVP) thấp hơn Niamh. Số đặt ở `nhan-vat/chinh/ghep_nhom.py`.

## Phần C, bước 1: Daskel và Maro, dáng chính (soạn 2026-12-24, giao sau khi xong quái)

Hồ sơ: `ho-so-nhan-vat.md` mục 2b.4. Hình cũ `nguoi/turnaround-daskel.png`, `turnaround-maro-*.png` đứng thẳng, hai người gần cùng một bóng đen. Giữ màu và đồ, làm lại khối và dáng theo quy tắc tạo hình cả dàn (đầu rất nhỏ, một khối lớn phóng đại, thuôn xuống cổ chân nhỏ).

| | Daskel | Maro cải trang | Maro lộ mặt |
|---|---|---|---|
| Khối lớn | Vai giáp nhọn vút lên và áo choàng xòe, tam giác ngược | Áo choàng và mũ trùm phình tròn, lưng khom | Thân dài mảnh như lưỡi dao, vai hẹp hơn Daskel |
| Dáng đề xuất | Đứng cao, hơi ngả đầu nhìn xuống, một tay dài chìa ra như ban ơn, tay kia sau lưng | Khom người, hai tay xoa vào nhau chào mời, cổ vươn tới trước, cười quá tươi | Đứng thẳng người, một tay kéo mũ trùm cũ rơi xuống, đầu nghiêng soi mói |
| Cảm giác | Lạnh, sạch, tự cho mình là cứu rỗi | Vồn vã tới mức đáng ngờ | Phẳng lặng, nguy hiểm |
| Phải giữ | Vòng sáng sau gáy, mặt nạ nhẵn không thấy mắt, tay dài quá gối, trắng xương `#EDEBE0`, lục acid `#7CFC3A` | Áo xám sạch `#A3A8A0`, mũ trùm xếp nếp, vạch lục rất mờ ở gáy | Da trắng ngọc, tóc xám đá chải ngược, mũi phẳng, vạch lục sáng |
| Cao | 2,0 u | 1,7 u | 2,0 u |

- Huy hiệu: ba vạch đứng, vạch giữa dài hơn. Không hình thoi.
- Ba bóng đen phải khác hẳn nhau và khác bốn người đã chốt. Đứng cạnh Việt trên tờ so.
- Sau MVP theo GDD, vẽ vì Huy giao nhóm 10 nhân vật.
