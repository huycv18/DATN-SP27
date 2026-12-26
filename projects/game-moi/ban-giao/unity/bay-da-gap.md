# Lỗi đã gặp ở bản web và cách tránh ở Unity (GD-141)

- Nền tảng
- Người chơi và dụng cụ
- Map, Driftlife, combat, Scrapmaw
- Trạm, cảng, truyện, UI
- Âm thanh và nhạc
- Vẽ cảnh

## Nền tảng

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn |
|---|---|---|---|
| Tiếng rít kéo dài suốt chuyến, 15% số chuyến bị | Hai đàn Driftlife trùng mã. Hệ thống âm thanh so máu khung trước với khung này theo mã, nên tưởng con vật mất máu liên tục | Mã thực thể do một chỗ cấp và kiểm trùng lúc sinh. Âm thanh nghe sự kiện, không so trạng thái từng khung | `1a8bfa27`, `29f63c92` |
| Bộ kiểm đạt hết mà game vẫn lỗi | Phép kiểm chơi trên dữ liệu rút gọn, thiếu một bảng mà game thật có nạp | Có ít nhất một phép kiểm chơi trọn chương trên đúng dữ liệu của bản build | `9b45e9ef` |
| Ingrid và Linh tàng hình trong bản đóng gói, dù mọi phép kiểm đạt | Bước đóng gói dựng lại bảng hình và làm rơi hai dòng thêm tay | Danh sách tài nguyên sinh ra từ một nguồn, không sửa tay. Chụp ảnh từ đúng bản build trước khi giao | `dcf07ee7` |
| Vật cản ban đêm thành tấm xanh phẳng ở hai khu, khu còn lại trông ổn | Chỉ xem một khu rồi giao | Thay đổi về hình phải xem đủ mọi khu, cả ngày và đêm | `3f8bb822`, `6fa82b47` |
| Số đo bộ nhớ đẹp hơn thật (286 MB thay vì 465) | Game tự hạ chất lượng khi máy bận, đúng lúc đang đo | Khóa mức chất lượng khi đo. Ghi mức đó cạnh con số | `c60297a5` |
| Màn chờ đứng ở 73% | Cảnh ẩn sau màn chờ chiếm hết chỗ giải nén, trong khi màn chờ đợi hình của chính nó | Việc nạp có thứ tự ưu tiên. Cảnh chưa hiện thì chưa nạp | `c79aa5a0` |
| Bấm vào chơi nhanh thì thấy hình khối thay cho người | Thư viện và hình nạp sau, chưa có gì thay thế | Tài nguyên của cảnh kế phải sẵn trước khi mở cảnh | `4129aa2e` |
| Màn hình tần số cao chạy nửa nhịp dù máy còn dư sức | Bộ tự chỉnh hạ mức chỉ vì một cú khựng lúc nạp cảnh | Tự chỉnh chất lượng phải bỏ qua lúc nạp, và chờ vài lần xét liền nhau | `core/nhip-khung.mjs` |
| Vật đi giật trên màn 144 Hz | Luật 50 bước mỗi giây, vẽ không nội suy | Nội suy mọi vật di chuyển, không chỉ người chơi | `core/noi-suy.mjs` |
| Nhạc vào làm khựng 200 ms và tốn 60 MB | Tiếng vang dựng bằng mẫu dài ngay lúc đang chơi | Dựng trước lúc chuyển cảnh, hoặc dùng hiệu ứng sẵn của Audio Mixer | `2985bc55` |

## Người chơi và dụng cụ

### Bay và Oxy

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Dash hoặc vật bay nhanh chui qua vách mỏng | Dời cả đoạn một lần rồi mới xét va chạm | Quét theo bước con không quá nửa bán kính, hoặc SphereCast. Giữ phép kiểm 1000 cú Dash ngẫu nhiên | `player/collision.mjs`, `test/player.test.mjs` |
| Kẹt ở góc lõm hẹp, bị đẩy qua lại | Hai tiếp xúc đẩy ngược nhau | Còn lún thì lùi về điểm trống xa nhất trên đoạn vừa đi. Thêm gỡ kẹt sau 2 giây | `player/collision.mjs` |
| Quãng phanh và quãng trôi lệch khi đổi tần số bước | Tích phân bằng vận tốc cuối bước | Dùng vận tốc trung bình của bước, chạy trong bước cố định | `player/movement.mjs` |
| Đảo chiều lúc nhanh lúc chậm | Gia tốc đảo chiều áp cả bước dù vận tốc đã đổi dấu giữa bước | Tách bước tại lúc thành phần theo phím về 0 | `player/movement.mjs` (`steer`) |
| Vừa về trạm vẫn bị dòng rìa cuốn, hoặc dịch chuyển xong bị đẩy tiếp | Lực rìa còn giữ từ chỗ cũ | Xóa mọi vận tốc ngoài khi đổi cảnh, hết chuyến, dịch chuyển | `player/index.mjs` (`stopMotion`, `xoaRia`) |
| Số phím giữ bị ăn hai lần (qua cổng xong móc luôn buồng) | E vẫn đang giữ khi việc mới xuất hiện dưới chân | Sau việc đổi chỗ phải nhả phím mới nhận tiếp | `player/interact.mjs` (`eLock`) |

### Dụng cụ, khai thác, túi đồ

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Đứng sát con vật thì luồng bắt báo lệch dù ngắm đúng thân | Ngưỡng góc cố định, ở gần thân chiếm góc rộng hơn ngưỡng | Ngưỡng = max(góc hồ sơ, asin(bán kính thân / khoảng cách)) | `gear/index.mjs` (`updateBeam`) |
| Rifle tầm 11 u hạ con ngoài màn, người chơi không thấy gì | Tầm dài hơn nửa khung hình theo chiều dọc | Chỉ xét con có điểm chân trong khung của người bắn. Co-op: xét theo camera của người bắn | `gear/index.mjs` (`firstHit`), `combat-driftlife.md` 37c |
| Túi báo còn chỗ lệch 0,001 kg | Cộng số thực nhiều lần | Cộng bằng gam nguyên | `gear/cargo.mjs` |
| Dòng "cần dụng cụ" treo mãi trên HUD | Ghi chữ thẳng, không hẹn giờ tắt | Mọi dòng lý do đi qua một hàm có hạn 2 giây | `gear/index.mjs` (`note`) |
| Đồ rơi mỗi lần phát lại văng một nơi | Lấy hướng ngẫu nhiên | Hướng tính từ số thứ tự đồ rơi. Co-op cũng nhờ vậy khỏi gửi hướng | `gear/cargo.mjs` (`addDrop`) |
| Đang giữ luồng thì người giật lùi liên tục | Mỗi nhịp 0,8 giây tính là một phát | Chỉ giật ở phát mở luồng | `gear/index.mjs` (`fireTether`) |
| Đổi cảnh xong thẻ phản hồi và luồng còn trỏ vị trí cũ | Trạng thái gear không xóa khi đổi cảnh | Đổi cảnh, hết chuyến thì bỏ luồng, mỏ đang khoan, thẻ phản hồi | `gear/index.mjs` (`scene:changed`) |
| Con đã bắt hay đã chết hiện lại giữa chuyến | Điểm sinh tự đầy lại | Trống tới hết chuyến (D-EXP-50) | df02e5a8, 5b7cdae3 |

### Nhân vật 3D và điều khiển

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Vừa rời Home thì khựng | Dựng hết model súng trong một khung | Dựng mỗi khung một món, hoặc nạp sẵn lúc màn chờ. Làm nóng shader trước khi ra ngoài | 47319e33 |
| Lần đầu ra ngoài khựng khoảng 0,2 tới 0,4 giây | Shader biên dịch và ngữ cảnh đồ họa mở lúc đang chơi | Shader warmup, mở camera phụ từ lúc splash | `nhan-vat/index.mjs` (`dungSan`), GD-130 |
| Đổi người rồi vào chơi ngay thấy khối trụ thay người | Hình chưa tải xong | Tải người được chọn trước mọi thứ, chưa có thì mượn hình đã có, không bao giờ vẽ khối | 4129aa2e, GD-129 |
| Nâng cấp bậc 2 mà tay vẫn cầm hình bậc 1 | Model trên tay không theo bậc, đường dự phòng cũng vậy | Bậc là một phần khóa chọn model, kiểm cả icon, model, đường dự phòng | 1b73c0d5, 280640e1 |
| Chân trượt khi đi, dừng thì chân nhảy | Hoạt ảnh chạy theo giờ, không theo quãng đường | Pha bước theo quãng đi, ghim chân trụ (Foot IK), đo trượt dưới 0,05 u | GD-119, `nhan-vat/buoc.mjs` |
| Mặt model quay ngược hướng nhìn | Trục Z của map web ngược với three.js | Unity trục trái tay: chép công thức hướng phải thử lại cả bốn hướng, không chép dấu | `nhan-vat/dang.mjs` (`gocMat`) |
| Người trông thấp và lùn | Camera chúc 45 độ | Dựng cao hơn theo hệ số, đo lại trên màn | `nhan-vat/dung.mjs` |
| Lead chê model "sơ sài và xấu" | Khối trơn hai màu | Phủ nét vẽ của Art lên model, giữ viền mực | `NHAN-VAT-3D.md` "Ghi chú người dựng" |
| Rê chuột làm người xoay theo, nhìn chóng mặt | Thân quay theo con trỏ mọi lúc | Chỉ quay về con trỏ khi dùng dụng cụ, giữ 0,4 giây (Lead 2026-12-24) | `player/index.mjs` (`AIM_HOLD`) |

## Map, Driftlife, combat, Scrapmaw

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn |
|---|---|---|---|
| Tiếng trúng đòn kêu mãi, đạn trúng nhầm con (15% số chuyến) | Điểm rải dọc đường bay sát ranh hai khu được chia lại theo từng khu, hai đàn ra cùng mã `D<đường>-<số>:C` | Mã đàn và mã con sinh từ một bộ đếm duy nhất. Sau khi sinh map, assert không mã nào trùng, chạy trên vài trăm seed | commit 1a8bfa27 (GD-127) |
| Bộ test đạt hết mà lỗi trên vẫn lọt | Test chơi trên bản đồ đóng băng không có hình dáng, game thật nạp thêm `map-dang-a.json` | Test tự động phải nạp đúng asset bản build đang dùng | commit 9b45e9ef |
| Sinh vật húc mãi vào đá | Đuổi theo đường thẳng | Đi vòng vật cản, có phát hiện kẹt (0,5 s đổi phía, 3 s bỏ đuổi) | commit 36377097 (GD-125) |
| Đứng sau trụ lõi thì Scrapmaw đứng im 9 giây, bắn không mất gì | Boss ép thẳng vào trụ | Boss đuổi vòng tiếp tuyến quanh trụ, có phép kiểm đứng đúng chỗ đó | commit 6600341d (GD-118) |
| Mô phỏng nặng: nửa thời gian CPU cho va chạm sinh vật | 165 con dò hết 1286 vật rắn mỗi bước | Chia ô không gian cho truy vấn va chạm, con ở xa và đang trôi thì không tính | commit 83b90da4 |
| Khựng khi ra bến và khi qua cửa Cinder | Sinh map và dựng hình dồn một khung | Sinh map chuyến kế từ lúc ở trạm, chia nhiều khung (job hoặc coroutine) | commit f603a3b3 (GD-130) |
| Arc Eel chiếm 24% đàn khu Giữa thay vì 13% | Chọn marker trước rồi mới bốc loài, marker có điện chỉ nhận một loài | Bốc loài theo tỷ lệ trước, rồi mới tìm marker hợp | `map.md` 2.4 ý 6 (số 8% trong GDD là tỷ lệ cũ) |
| Dòng cuốn ép người vào vách mãi | Đích cuốn nằm sau một khối, hoặc hẻm hẹp nên không bao giờ đủ sâu để nhả | Nhả khi không nhích quá 0,2 s, và khi đã qua đường giữa hẻm | `src/map/ria.mjs`, `test/ria.test.mjs` |
| Đứng giữa đường mảnh trôi bị trúng liên tiếp | Mảnh 2 u/s chưa qua hết người vừa bị hất sau 1 s | Cho trúng lại sau ít nhất 2 s | `map.md` 3.5 |
| Bay ngược ống xì thì đứng yên | Lực đẩy 4,8 u/s bằng tốc độ tối đa | Đẩy 3,2 u/s, giữ lực đẩy nhỏ hơn tốc độ bay bậc 0 | `map.md` 3.5 |
| Đổi bộ sinh map thì chuyến hướng dẫn thiếu đồ | Chuyến đầu dùng seed cố định 47, chọn tay | Sinh khác web thì seed 47 không còn nghĩa. Chọn lại seed đầu, có phép kiểm "chơi được chuyến đầu" | `src/game/index.mjs` `SEED_DAU` |

## Trạm, cảng, truyện, UI

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Người vừa ra khỏi buồng không hiện khi cảnh thoại của họ đang mở | Mờ dần tính theo đồng hồ game, mà thoại làm game đứng | Hiệu ứng trình diễn trong lúc tạm dừng dùng thời gian thật (`unscaledTime`) | b0d59d5c |
| Vùng chặn quanh Ingrid bịt lối hẹp tới giường, quanh Linh cắt rời cả một mảng sàn | Đặt vùng chặn theo ảnh, không dò lại đường đi | Sau mỗi lần thêm vật chặn, chạy phép "từ cửa tới mọi điểm E vẫn đi được" | 70052ec4 |
| Chân dung bị cắt thành đường thẳng giữa màn | Hình chạm mép canvas, đáy chân dung lộ trên khung chữ | Đáy chân dung luôn nằm dưới mép trên khung chữ | 70052ec4 |
| Đi chéo dọc vách thì khựng, kẹt | Sàn chia ô nên mép chéo là bậc thang | Dùng collider có mép thẳng, trượt theo pháp tuyến. Thử cả lúc đi chậm | 9db03543, `test/tram-di.test.mjs` |
| Bấm Ngủ hai lần liền thì nhảy hai ngày. Ghi lưu lỗi vẫn báo "Đã lưu" | Nút còn bấm được trong lúc chuyển cảnh, thông báo không đọc kết quả ghi | Khóa thao tác tới khi chuyển xong. Chỉ báo đã lưu khi ghi thành công | c79aa5a0 (GD-134) |
| Đang đi bấm Space hay Enter thì màn vừa đóng mở lại | Nút trên HUD còn giữ focus | Bấm nút HUD xong thì bỏ focus | 63ded252, `src/tram/hud.mjs` |
| Phím E giữ từ màn menu thành thao tác đầu tiên trong cảng | Vào cảnh mới khi phím còn đang giữ | Đợi nhả phím rồi mới nhận lần bấm đầu | `src/trade/index.mjs` (`useLatch`) |
| Giữ E để nén, làm mát không chạy | Khung đầu báo "bấm", khung sau mới báo "giữ", lần bấm khóa mất lần giữ | Việc giữ không phản ứng với sự kiện bấm | `src/trade/index.mjs` (`phaiGiu`), test "bấm E rồi giữ..." |
| Nạp map chuyến mới làm chuyến cũ còn dở bị tính là kết thúc hai lần | Sự kiện kết thúc chuyến phát ra trong lúc dọn map | Đánh dấu "đang xuất phát", bỏ qua sự kiện kết thúc trong lúc đó | `test/tram.test.mjs`: "chuyến cũ bị đóng lúc nạp map không tính vào chuyến mới" |
| Bình Oxy chưa dùng mất khi về | Bình nằm ở người, không nằm trong Cargo nên kết toán bỏ sót | Kết toán cộng cả đồ đang trên người | `src/game/index.mjs` (`ketThuc`) |
| Chữ 125% làm dòng báo đè lên khung ở Kho, Shop, Xưởng, Sổ tay, Báo cáo | Bề rộng cố định | Thử mọi màn ở 125% | bf1bfd8e |
| Thẻ đơn ở Dock 2 nằm dưới ô Tally | Thẻ trong cảnh và ô HUD đặt riêng, không biết nhau | Phép kiểm thẻ không đè HUD khi cả ba dock có đơn | c27e55ac, `test/cang.test.mjs` |
| Khựng khi ra bến và qua cửa | Dựng map lúc bấm | Dựng map chuyến kế từ lúc ở trạm, chia việc nặng theo khung | f603a3b3 |
| Canvas bản đồ giữ khoảng 14 MB sau khi đóng | Không giải phóng khi đóng | Trả texture bản đồ khi đóng và khi bay chế độ thường | 51292f92, d0d828e6 (GD-135) |

### Đang còn sai trong web ở HEAD, Unity đừng chép

| Chỗ | Sai gì | Nên làm |
|---|---|---|
| `strings/strings.tsv` | Thiếu `VO_ING_04`, `VO_TIK_C18_0` tới `VO_TIK_C18_3`. Câu đang nằm trong `src/data/thoai.mjs` và `cot-truyen.md` | Thêm vào bảng chữ trước khi chuyển Localization |
| `src/tools/tram.mjs`, `phongMucTieu` | Giá van viết cứng 2000, không đọc `ShopEntry.csv` | Đọc giá từ bảng |
| Nâng cấp ở Xưởng | Tự tinh chế phần thiếu, không cho xem trước (T23) | Hiện chuỗi chế rồi mới xác nhận |

## Âm thanh và nhạc

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Tiếng rít không dứt, khoảng 28 tiếng mỗi giây | Hai đàn Driftlife trùng mã, bộ phát so khung theo mã nên khung nào cũng thấy đổi trạng thái | Mã con vật duy nhất, tiếng gắn với sự kiện, bộ chặn quá 8 lần/giây và chồng tối đa 4 | `1a8bfa27`, `29f63c92`, `briefs/dot51-phoi-hop-125.md` |
| Lỗi trên lọt qua mọi phép kiểm | Test chạy trên map đóng băng không có hình dạng thật | Có phép kiểm chạy đúng dữ liệu game đang dùng | `briefs/dot51-phoi-hop-125.md` |
| Cú bấm đầu ở Home không có tiếng | Âm chỉ mở được sau lần bấm đầu, lúc đó gói tiếng còn đang giải nén | Nạp sẵn tiếng giao diện cùng màn Home, không chung gói lớn | `4c3553af`, `86edd571` |
| Người để thanh về 0 vẫn nghe vài tiếng lúc mở | Phát bù trước khi áp mức đã lưu | Áp mức trong Cài đặt trước khi phát tiếng đầu tiên | `index.mjs` `moRa` |
| Mở bài ngoài không gian thì khựng khoảng 0,2 s và tốn thêm 75 MB | Vang bằng đáp ứng xung dài 6 s | Đo bộ nhớ và thời gian khung trước khi dùng Convolution dài. Unity dùng WAV đã có vang sẵn | `2985bc55` |
| Bước ra cửa khí mà nhạc ngoài vào ngay, không có khoảng lặng | Giữa hai nơi có một đoạn không thuộc bài nào, mã quên bài trước đó | Nhớ bài có thật gần nhất, không nhớ "không bài" | `7c4333e1`, `test/nhac-nen.test.mjs` |
| Ngoài không gian nghe ầm, mất cảm giác vắng | Nền và tiếng thép chồng lên bộ đẩy, cửa khí quá to. Bỏ hẳn tiếng thép thì Huy lại thấy thiếu | Giữ nền tiếng thép ở mức đã chốt, nhạc đặt dưới nó, chỉnh mức từng âm chứ không bỏ âm | `19737e25`, `b4e83ae1` |
| Lặp đúng một bản tiếng khoan, nhặt nghe như máy | Một file, một cao độ | 3 bản, không lặp bản vừa nghe, lệch cao độ 4% | `briefs/dot41-am-thanh.md` |

## Vẽ cảnh

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn |
|---|---|---|---|
| Khựng 86 tới 116 ms lúc từ Cinder ra ngoài | Lớp lo màn tối không được báo đang ở Cinder, nên lúc ra lại nó tưởng chưa đổi cảnh, bỏ màn tối và vẽ cả cảnh trong một khung | Đổi cảnh đi qua đúng một chỗ, mọi hệ thống nghe cùng một sự kiện. Đo riêng chiều vào và chiều ra | `0f8b3e79` |
| Dựng trước trong lúc tối mà khung sáng đầu vẫn khựng | Card và trình duyệt chỉ thật sự làm khi hình được vẽ lần đầu | Vẽ thử một lần dưới màn tối, làm nóng shader trước. Đo bằng Profiler ở khung sáng đầu, không đo lúc nạp | `0f8b3e79` |
| Lướt vào phòng thì nền đen tới một giây khi máy quá tải | Hình sàn chỉ được ưu tiên lúc giải nén, bước đưa lên card vẫn xếp hàng chung | Ưu tiên phải đi suốt từ đọc file tới lên card. Thử với CPU bị bóp 4 lần | `95d8145c` |
| Hình viền của đá lớn làm khựng 44 ms | Viền dựng bằng cách vẽ chồng 8 lần cả tấm, đúng lúc vật vào màn | Viền bằng shader, hoặc làm sẵn lúc xuất hình | `0f8b3e79`, `1ef27be8` |
| Đọc màu trung bình của một texture mất 36 tới 70 ms | Đọc ngược từ card phải chờ card làm xong hết việc đang có | Không đọc ngược từ card lúc chơi. Tính sẵn lúc import | `0f8b3e79` |
| Card vẽ chậm hẳn sau một thay đổi nhỏ | Một hàm ghép lại cả hình đã cắt mảnh, và bị gọi ở mọi khung | Hàm lấy hình không được làm việc nặng ngầm. Đếm số lần tạo và ghi texture mỗi khung, bình thường phải bằng 0 | `0f8b3e79` |
| Bộ nhớ phình trong Cinder, 188 trên 330 MB là hình chưa hiện | Xin trước đều mọi phía và mọi phòng kế, kể cả sau lưng | Xin trước theo hướng bay và theo cửa nối, có trần cho phần xin trước | Đo ngày 2026-12-26, xem Bước dở |
| Hình bến giữ 140 MB mà chỉ 73 MB có nét | Vách nằm chéo nên không cắt được theo hàng hay cột trống | Sprite Atlas có Tight Packing, hoặc cắt hình trước khi import | `90b75a87` |
| Cắt một hình thành mảnh thì lộ vệt ở mép ghép | Mép mảnh rơi lưng chừng một điểm ảnh, hai mảnh cùng vẽ mờ điểm đó | Trong Unity để Sprite Atlas lo, có padding ít nhất 2 px. Tự cắt thì mỗi mảnh thừa 2 px quanh mép | `90b75a87` |
| Ban đêm ở bến thêm 116 MB | Giữ cả hình gốc lẫn bản đã pha màu đêm | Pha màu bằng shader, đừng tạo bản thứ hai | `c4c9cdd8` |
| Sàn rung nhẹ so với đá khi bay | Lớp này làm tròn vị trí về điểm ảnh, lớp kia thì không | Mọi lớp ở L1 dùng chung một phép làm tròn, hoặc không lớp nào làm tròn | `0f8b3e79` |
| Đèn sáng xuyên vách phòng trước | Lớp đèn cộng sáng vẽ sau cùng, không biết có vách đứng trước | Xóa đèn ở chỗ bị món của phòng khác che | ART-68, `render/canh.mjs` (`chanDen`) |
| Đèn vẫn sáng khi cái vách mang nó đã ẩn | Đèn và vách là hai hình rời | Cho đèn làm con của món mang nó | `2a91e699` |
| Kết luận sai vì số đo | Trang bị ẩn nên game tự dừng. Phiên khác cùng chạy. Game tự hạ chất lượng | Mỗi số đo ghi kèm: mức chất lượng, cỡ màn, có gì khác đang chạy, đo trên bản build nào | `c60297a5` |
| Bộ đếm báo thiếu hình oan | Đếm cả hình xin trước còn nằm ngoài màn | Chỉ đếm hình chạm khung nhìn. Cố ý làm mất một hình để chắc bộ đếm bắt được | Đo ngày 2026-12-26 |

### Bước dở: xin trước theo hướng bay

Bản 130 không có bước này. Mã đã trả về như cũ.

**Định làm gì:** thu khoảng xin trước từ 550 px đều mọi phía xuống hẹp hơn, và nới thêm về phía đang bay theo tốc độ. Sàn trong Cinder có khoảng riêng rộng hơn. Vào Cinder thì thả ngay lớp sâu của bãi ngoài. Thả tờ ghép dùng chung 11 MB khi không cần.

**Đã đo được,** có card, chất lượng Cân bằng, bay ngắn từ bến vào thẳng Cinder rồi qua sáu phòng, một lượt mỗi bản, tính MB canvas cao nhất:

| Bản | Bến, ngày | Bến, đêm | Cinder, ngày | Cinder, đêm |
|---|---|---|---|---|
| Trước khi sửa | 310 | 430 | 406 | 408 |
| Bản 130: thả gốc ban đêm, cắt sát nét | 256 | Chưa đo | 319 | Chưa đo |
| Thêm bước dở, chừa 180 px | 244 | 260 | 269 | 269 |
| Thêm bước dở, chừa 380 px | 248 | Chưa đo | 282 | Chưa đo |

- Bóp CPU 4 lần, bản chừa 180 px: 0 khung thiếu sàn, hai lượt có card và hai lượt không card.
- Bộ nhớ card chưa đo cho bản nào trong bảng.

**Vì sao chưa xong:** bay ngẫu nhiên qua các phòng thì có lượt một nhóm vách và đèn hiện trễ khoảng 4 giây (117 trên 2.646 khung với 180 px, 155 trên 2.612 với 380 px), có lượt lại không thiếu khung nào. Nới khoảng chừa không hết, và năm hình đợi rồi cùng xong một lúc, nên nghi là cả hàng nạp bị nghẽn. Chưa tìm ra nguyên nhân thì hết giờ của bản 130. Bản không có bước dở chạy một lượt 2.904 khung không thiếu hình nào, nhưng một lượt thì chưa đủ để chắc nó không bị.

**Bài học cho Unity:** ý xin trước theo hướng bay là đúng, giảm thêm khoảng 40 MB. Nhưng mỗi yêu cầu nạp cần có giờ bắt đầu và giờ xong trong nhật ký, và cảnh báo khi quá một giây. Không có thì lỗi kẹt kiểu này chỉ thấy bằng mắt, và lúc có lúc không.
