# Đợt 48: màn splash và loading (GD-134, ART-80, 2026-12-26)

Lead: "Thêm màn slpash Art cùng Loading để cho game loading đã chứ vào cái đồ hoạ chưa load xong trông chán lắm."

Hiện nay (`main.mjs`): mở trang là chữ "Đang tải..." trên nền đen, rồi vào Home khi mới có bảng hình và một bộ hình nhân vật. Tranh trạm và cảnh nạp tiếp phía sau, nên người chơi thấy hình hiện dần.

## Người chơi thấy gì

1. Mở trang: tranh splash hiện ngay, không qua màn đen. Bản mờ rất nhỏ nhúng thẳng trong `index.html`, bản nét thay vào khi tải xong.
2. Logo The Novent, thanh loading có phần trăm, một dòng mẹo đổi mỗi 4 giây.
3. Tải đủ thì thanh đầy, mờ dần 0,4 giây sang Home. Home hiện ra là đủ hình, không món nào hiện sau.
4. Trong game, lần nào phải chờ hình quá 0,5 giây (ra bến, vào Cinder, về trạm) thì hiện logo nhỏ và thanh chạy thay cho màn đen trơn. Chờ ngắn hơn thì giữ màn tối như bây giờ.

## Phần Dev (GD-134)

- Thanh đo tải thật: file mã, bảng hình, hình Home, hình trong trạm, nhân vật (3D hoặc 2D dự phòng), phông chữ, âm thanh giao diện. Không giả phần trăm, không chạy lùi.
- **Chỉ chờ đủ cho Home và trạm.** Cảnh bến và Cinder nạp tiếp phía sau, không bắt chờ cả gói 67 MB. Bấm ra bến mà chưa đủ thì màn ở mục 4 lo.
- Splash hiện ít nhất 1,5 giây để không chớp. Không bắt bấm phím mới vào.
- Một file lỗi thì thử lại một lần rồi dùng hình dự phòng, không treo. Quá 20 giây không tiến thêm thì hiện "Mạng đang chậm" và nút "Vào luôn".
- Bật Giảm chuyển động thì tranh đứng yên, thanh vẫn chạy. Vào game rồi thì thả hình splash khỏi bộ nhớ.
- Không áp cho `?do-toc-do` và màn trình chiếu.
- Chạy được trên cả Artifact và Demo một file.
- Chưa có tranh của Art thì ghép tạm `nen-home.webp` và logo, không đặt nhân vật. Tranh mới về chỉ thay file, không sửa mã.

Mẹo, lấy từ bảng phím đã duyệt ở Home:

| Mã | Lời |
|---|---|
| UI_TIP_01 | Shift để lướt nhanh, Space để phanh |
| UI_TIP_02 | Oxy sắp cạn thì giữ G để dùng bình |
| UI_TIP_03 | Giữ F ở Recall Beacon để về trạm |
| UI_TIP_04 | Bấm Tab xem túi đồ, M xem bản đồ |

Lời ghi vào `strings/strings.tsv` như các chữ khác. Phím trong mẹo phải khớp phím thật trong mã, lệch thì theo mã và báo GDM.

Xong khi:
- Quay lại từ lúc mở trang tới Home bằng mạng bóp 20 Mbps và mạng thường: không khung nào đen trơn hay thiếu hình.
- Có phép kiểm: thanh không chạy lùi, một file lỗi vẫn vào được Home, quá hạn thì hiện nút.
- Tranh splash hiện trong vòng 1 giây ở 20 Mbps. Ghi thời gian tới Home trước và sau khi thêm, chậm hơn quá 1,5 giây thì báo GDM.

## Phần Art (ART-80)

- Một tranh ngang 1920x1080, cùng cách vẽ với `nen-home.webp` (nét chì, tím tối, trắng ngà, cam). Là khoảnh khắc riêng, không chép lại Home.
- **Không có nhân vật nào trong tranh** (Lead 2026-12-26: "game 4 nhân vật nên hãy chọn màn khác ko có nhân vật, dùng GPT mà gen ảnh"). Kể game bằng cảnh, trạm, xác tàu và sinh vật.
- Gen bằng GPT (`/gpt-bridge`), đính kèm `nen-home.webp` và hình trạm đã duyệt làm mẫu. Ba cảnh để chọn:

| Phác | Cảnh |
|---|---|
| C | Từ trong lòng xác tàu mẹ nhìn ra, trạm nhỏ sáng ở cuối vòm sườn, một sinh vật khổng lồ lướt ngang giữa vòm |
| D | Trong buồng ngủ đông của Station Ember: bốn buồng xếp hàng, đèn ấm vừa bật, cửa sổ lớn phía sau nhìn ra bãi vỡ. Bốn buồng là bốn người chơi |
| E | Nhìn từ trên xuống: trạm bé xíu sáng đèn, mảnh vỡ trôi, ngay bên dưới là bóng một sinh vật to gấp nhiều lần trạm |

- Logo dùng nguyên file của Lead, để lớp riêng, không cho GPT vẽ chữ.
- Chừa phần ba dưới giữa màn yên và tối cho thanh loading và dòng mẹo. Chừa chỗ cho logo.
- Tách ba lớp (xa, giữa, gần) để Dev cho trôi nhẹ.
- File gốc PhotoCraft có lớp. Bản xuất webp tổng dưới 500 KB, kèm bản mờ dưới 6 KB để nhúng.
- Gửi GDM ba phác trước, chọn một rồi mới làm kỹ. Không dùng tranh gốc của artist trong file đưa vào repo.

## Màn chuyển lúc ngủ và đổi buổi (GD-134, thêm 2026-12-26)

Lead: "Bởi vì khi ngủ mà ko có màn loading nên mình cx ko biết là đã ngủ hay chưa đấy".

Hiện nay: `ngu` và `boQua` trong `src/game/index.mjs` đổi trạng thái ngay, `tram.mjs` dòng 502, 503 chỉ đóng hộp. Người chơi không thấy gì xảy ra. Chỗ này không có gì phải tải nên không dùng thanh phần trăm giả, dùng màn chuyển ngày.

**Ngủ**, tổng khoảng 3 giây:

| Lúc (giây) | Thấy gì | Nghe gì |
|---|---|---|
| 0 tới 0,6 | Trạm tối dần | Nắp buồng ngủ đông đóng, dùng tiếng cửa đang có |
| 0,6 tới 2,2 | Nền tối, giữa màn "Ngày 3" lật sang "Ngày 4", dưới là "Đã lưu" | Tiếng trạm nhỏ lại |
| 2,2 tới 3 | Sáng dần, nhãn "Sáng" ở thanh trên nháy một lần | Nắp buồng mở |

**Bỏ qua pha**: dải ngang giữa màn 1 giây, "Chiều → Tối", không tối cả màn.

- "Đã lưu" chỉ hiện khi đã ghi bản lưu xong thật. Lưu hỏng thì hiện "Chưa lưu được" kèm lý do, giữ tới khi người chơi bấm tiếp.
- Đổi ngày và lưu chạy đúng một lần, lúc màn đã tối. Trong lúc chuyển thì khóa nút, bấm Ngủ hai lần không nhảy hai ngày.
- Bấm phím hay chuột sau giây thứ 1 thì bỏ qua phần còn lại.
- Có cảnh truyện đầu ngày thì chạy sau khi màn chuyển xong.
- Giảm chuyển động: không lật số, hiện thẳng "Ngày 4".
- Lời "Đã lưu", "Chưa lưu được" ghi vào `strings/strings.tsv`.

Xong khi: có phép kiểm bấm Ngủ hai lần liền chỉ sang một ngày, lưu hỏng thì không hiện "Đã lưu". Gửi GDM một ảnh giữa lúc chuyển ngày.

## Ba tranh, mỗi lần mở một tranh (GD-134, ART-80, 2026-12-26)

Lead: "cho hết vào đổi random cho đỡ chán dc mà". Dùng cả ba cảnh C, D, E, thay cho việc chọn một.

- Mỗi lần mở game lấy ngẫu nhiên một tranh, không trùng tranh lần trước (nhớ trong trình duyệt). Lần đầu tiên luôn là C.
- Chỉ tải tranh được chọn, hai tranh kia không tải, để mở game không chậm đi. Bản mờ của cả ba nhúng sẵn, mỗi bản dưới 6 KB.
- Một lần mở chỉ hiện một tranh, không đổi giữa chừng.
- Danh sách tranh nằm ở một chỗ, thêm tranh thứ tư chỉ thêm một dòng.
- Trình duyệt không cho nhớ thì vẫn lấy ngẫu nhiên, không báo lỗi.
- Mỗi tranh dưới 500 KB, ba lớp, cùng cỡ, cùng chỗ đặt logo và thanh loading.

Phép kiểm: mở 20 lần liền không lần nào trùng tranh ngay trước đó, và chỉ có một tranh được tải.

## Số đo của bản đầu (Tech Lead, 2026-12-26)

Từ lúc mở trang tới khi Home hiện hẳn, mạng giả lập 20 Mbps, bộ nhớ đệm trống:

| Ca | Bản 120 | Có splash |
|---|---|---|
| Có card | 4,1 giây | 5,4 giây |
| Không card | 4,0 giây | 5,3 giây |

Tranh mờ có ngay khung đầu, tranh nét sau 0,35 giây. Chờ thêm file âm thanh 3 MB thì có card mất 7,2 giây, nên âm thanh tải sau Home (GDM chấp nhận). Chỉ chờ đủ phòng ngủ, các phòng khác tải sau.

## Còn lại (Tech Lead, dừng 2026-12-26 sau bản 121)

Đã xong ở 121: splash ba tranh, thanh loading, chuyển ngày, dải đổi buổi, logo chờ trong game, phép thử ngắt mạng. Mã: `index.html`, `src/splash.mjs`, `src/render/cho.mjs`, `src/ui/lop.mjs` (`quaNgay`, `dai`), `artifact/gom.mjs`.

1. Chưa ai nghe thử tiếng nắp buồng lúc ngủ (`game:sleep` trong `src/am-thanh/index.mjs`, đang dùng `SFX_Airlock_Cycle` và `SFX_Airlock_Breath` ở mức 0,7).
2. File âm 3 MB tải sau Home, nên bấm rất nhanh thì vài tiếng bấm đầu có thể chưa kêu.
3. Tới Home chậm hơn bản 120 khoảng 1,3 giây ở 20 Mbps. GD-135 kéo xuống.
4. Phủ tối trong game chờ tối đa 3 giây (`CHO` trong `phu-nap.mjs`), mạng chậm hơn nữa thì vẫn vào cảnh khi hình chưa đủ.
5. Lỗi mở trang còn hiện nguyên văn tiếng Anh ở góc trái dưới, ví dụ "Lỗi khi mở: Failed to fetch".
