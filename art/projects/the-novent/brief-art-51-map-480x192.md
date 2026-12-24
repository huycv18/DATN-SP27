# ART-51: bốn tờ map ngoài theo cỡ 480 x 192 u

Art Lead giao 2026-12-24, GDM yêu cầu, GDM duyệt. Việc cuối của bộ Concept Art, ưu tiên hơn mọi việc khác. Làm trên `main`.

## Số đã chốt

- Bố cục: map dự phòng LayoutVersion 13, mã `1b194e0c`, commit `46989d8`.
- Ranh theo x: Gần 0 đến 80, Giữa 80 đến 280, Xa 280 đến 480. y từ -48 đến 144. Rạn vụn ở x 480 đến 488.
- Ember Mooring, cửa khí (0, 36) và lối vào Cinder (100, 56) đứng nguyên chỗ cũ.
- Đọc thêm: `../projects/game-moi/ban-giao/art/muc-tieu-concept-art.md` dòng 27, `../projects/game-moi/gdd/he-thong/map.md` mục 6.6 (năm cụm mốc).

**Nguồn dữ liệu:** Tech Lead đang sửa dở `greybox-web/src/render/` và `greybox-map.json`. Lấy cả hai từ commit `46989d8` bằng `git show`, chép ra scratchpad, dùng bản đó. Kiểm đúng mã `1b194e0c` trước khi vẽ. Không sửa file của Tech Lead.

## Các bước

1. **Khung:** sửa khoảng x, y, tâm và px mỗi u của khung 01 đến 04 trong `C/16-concept-art-v2/khung-map/khung.html`, xuất lại ảnh và bảng trong `khung-map/README.md`. Khung 05, 06 giữ nguyên.
2. **Tranh:** đổi các số gõ cứng trong `map-ngoai/bai.py`, `ghep.py`, `do.py`: 240, 96, 80, 160, `DAI = 248`, hai rìa y 0 và 96, chiều dài hàng phao và Rạn vụn. Gom vào một chỗ, vì cỡ map có thể còn đổi.
3. **Tờ tổng thể `tong-the-chuong-1.png` trước.** Đạt thì báo Art Lead ngay để gửi GDM xem, rồi làm tiếp ba khu, không chờ trả lời.
4. **Ba khu:** `khu-gan.png`, `khu-giua.png`, `khu-xa.png`.
5. **Trang HTML:** sửa mục `map` trong `C/16-concept-art-v2/dung_html.py`, câu "Bốn tờ đầu vẽ ở cỡ map 240 x 96 u..." và chú thích "Cỡ map cũ.", chạy lại `concept-art.html`. Chỉ đụng mục `map`.

**Tỉ lệ:** ba khu 10 px mỗi u, khu Gần có thể 14. Tổng thể GDM gợi ý 7, nhưng map cao (488 + 192) x 0,5 = 340 u trên ảnh, 7 px mỗi u thành 2380 px, tràn khung 2160. Dùng khoảng 5,5 đến 6 và chừa chỗ cho Ember và tiêu đề.

## Yêu cầu hình

- Nét, màu, hạt giấy theo bốn tờ đã duyệt. Vẽ bằng code, không sinh ảnh.
- Nhìn là phân biệt được ba khu: Gần thoáng, Giữa nhiều thân tàu, Xa nhiều đá.
- Năm cụm mốc nhận ra được và có ghi tên. Gần: Tháp đôi. Giữa: Thân tàu dài, Bãi tàu vỡ. Xa: Vương miện đá, Kho lạnh.
- Giảm đổ nát và chi tiết, giữ nền trống. Bỏ nhãn mã SLV trên từng vật, thay bằng một chú giải nhỏ.
- Giữ ô "Cỡ thật trong game" ở ba tờ khu.
- Rìa bắc, rìa nam và phía ngoài thưa, có khe, không thành bốn bức tường của một căn phòng.
- Ở tờ tổng thể vật nhỏ chỉ còn vài px thì bỏ, chỉ giữ mốc, hazard và điểm phải nhận ra.
- Nhãn "chưa duyệt". GDM đổi sau khi duyệt.

## Xong khi

- Điểm chân lệch bảng tối đa 1 px. Thân tàu không lọt ra ngoài chân va chạm. Mảnh rìa không lấn vùng chơi. Góc hụt tối đa 0,4 u. Hạt nóc và nét như bản trước.
- Tự soi ở 1920x1080 và 1280x720.
- `ghi-chu.md` có bảng số đo.

Không đụng `nhan-vat/`, `nguoi/`, `driftlife/`. Không commit, Art Lead commit.

## Đổi hướng 2026-12-24

Dừng vẽ theo bố cục LayoutVersion 13. Hình dáng map mới do gd-world thiết kế, GDM duyệt rồi gửi một file JSON tọa độ. Trước đó chỉ sửa code: viền gấp khúc bất kỳ, thân tàu xoay góc bất kỳ.

**Góc xoay:** trường `RotationDeg`, đơn vị độ, dương quay từ +x sang +y trong bảng tọa độ (từ +X sang +Z trong dữ liệu). Va chạm mẫu: `greybox-web/src/player/collision.mjs`. Góc hụt tối đa 0,4 u tính theo cạnh của hộp đã xoay. Unity quay dương quanh trục Y theo chiều ngược lại, lúc xuất mới đổi dấu, tranh không đổi.

## Hình dáng đã chọn: phương án A, ba vũng nối bằng hẻm

Lead chọn ngày 2026-12-24. Tọa độ: `../projects/game-moi/ban-giao/art/map-dang-a.json`, gd-world ghi rồi nhắn thẳng phiên map. **Có file là vẽ luôn.** Hình nháp để hình dung, không lấy số: `C:/Users/AHy/AppData/Local/Temp/claude/s/847257745639/scratchpad/map-A.png`. Ngách 4, 5 và lối vào Cinder còn chỉnh.

Các bước, tiêu chí và luật nét ở đầu brief giữ nguyên. Đổi và thêm:

- **Tên trên tờ tổng thể:** tám vùng (Vũng Neo, Vịnh Cinder, Bãi Xẻ, Lạch Dài, Vực Trống, Ngón Bắc, Mũi Đông, Móc Nam), các chỗ cố định, cụm mốc lớn. Hẻm và ngách chỉ có dấu nhỏ, giải nghĩa trong chú giải. Không để chữ dày, chữ không đè lên cụm mốc.
- **Viền:** mảnh vỡ dày ở sát mép, thưa dần ra khoảng không. Không vẽ đường viền, không thành tường kín. Khoảng đen giữa các vũng cũng vậy, phải nhìn ra là không bay vào được mà không cần đọc chữ.
- **Miệng ngách:** nhìn ra là có lối vào, bằng đèn hổ phách của xác tàu hoặc mảnh vỏ khác màu. Không dùng xanh ngọc, vì màu đó dành cho buồng ngủ đông còn người, Beacon và Oxygen Cache.
- **Cảm giác rộng:** vùng trống lớn để thật trống, nhất là Vực Trống.
- **Ba vũng khác nhau khi che chữ đi vẫn nhận ra:** Gần thoáng, Giữa nhiều thân tàu nằm chéo, Xa nhiều đá.
- **Kiểm dữ liệu trước khi vẽ:** mọi ngách và vùng nối liền với Vũng Neo, vật nằm trong viền, ranh ba khu không cắt vụn một vùng. Hình nháp có ngách 5 rời khỏi map và hẻm phía nam ngách 4 cụt. JSON còn lỗi loại này thì báo gd-world và Art Lead, không tự sửa tọa độ.

## Tọa độ đã có, 2026-12-24

- File: `../projects/game-moi/ban-giao/art/map-dang-a.json`. Quy ước nằm trong mục `quy_uoc` của file. Hình đối chiếu: `anh-map/map-dang-a-kiem-tren.png`, `map-dang-a-kiem-xien.png` cùng thư mục, chỉ để so chỗ và cỡ.
- Map giờ cao hơn: y từ -123 đến 218. Trên ảnh rộng 483 u, cao 371 u, nên **tờ tổng thể tối đa khoảng 5,2 px mỗi u.** Ba khu chọn px mỗi u lớn nhất vừa khung.
- `vien.lo` là bốn khoảng đặc giữa map. `ranh_khu` là đường gấp khúc. Recovery Corridor còn y 0 đến 72.
- **`bo_dac` (367 món, nhiều viên nhỏ) gộp thành mảng lớn,** không lấn vào trong viền. Lead muốn giảm chi tiết, nên bờ phải lùi về sau, tối và ít tương phản hơn thân tàu trong vùng chơi.
- **`SONG-TAU-001`, 136 x 44 u,** là vật lớn nhất map, phải nhận ra ngay. Mặt nóc giữ yên, chỉ có đường ghép tấm lớn và vài cửa sập, không rải chi tiết. Lòng ngách 4 vẽ như cắt mái: nhìn thấy sàn và vách trong, có đèn viền ở hai miệng.
- **Miệng ngách** theo `ngach[].dau_hieu`, ưu tiên hơn luật đèn ở mục trên. Riêng ngách 1 ghi "phao đèn vàng" thì dùng hổ phách, vì vàng chỉ dành cho báo đòn. Hốc Cánh Gãy sơn cam cũ, nhạt màu, không lẫn với cam của Việt.
- `duong_bay` không vẽ thành đường. Nó phải tự lộ ra nhờ khoảng trống giữa các vật.
- Tờ tổng thể không vẽ `tai_nguyen`. Beacon và Oxygen Cache vẽ to gấp đôi như bản thử, có ghi chú.

## Góp ý của GDM sau tờ tổng thể đầu, áp cho cả bốn tờ

Bố cục đạt, giữ nguyên. Giữ màu nền theo khu, đèn miệng ngách, chú giải, tên vùng. Mục này thay mọi câu về bờ ở trên.

- **Rìa có hai kiểu, theo `map.md` mục 2.14:** bờ đặc và viền mở. Bờ đặc chỉ vẽ ở chỗ JSON có `bo_dac`, `bo_lon`, khoảng 42% chiều dài viền ngoài. Phần còn lại là viền mở: nhìn thẳng ra trời sao, chỉ vài mảnh nhỏ thưa dần. Lead từng hỏi: nếu bị bao quanh thì không khác gì ở trong một không gian kín.
- **Mảnh bờ rời nhau, thấy khe hở,** gom thành cụm, không ghép khít như gạch lát. Khu Gần và Giữa là tấm vỏ tàu, khu Xa là đá.
- **Miệng ngách và hẻm:** hai bên dày hơn, cho cảm giác chui vào.
- **Sống Tàu:** bỏ ô vuông đều. Đường ghép chỉ kẻ ngang trục dài như các thân tàu khác, thêm vài chỗ thủng nhỏ, hai đầu gãy.
- **Khoảng đặc giữa map (`vien.lo`):** lấp bằng xác vỏ chồng lên nhau. Không để lòng đen rỗng như cái hố bay vào được.

## Tên trên map: tiếng Anh, chú thích nhỏ tiếng Việt bên dưới

Lead yêu cầu 2026-12-24, áp cho cả bốn tờ.

- Đọc thẳng `ten_en` và `mo_ta` trong `../projects/game-moi/ban-giao/art/map-dang-a-ten.json`, nối với `map-dang-a.json` bằng trường `ten`. Mục có `ten` trống là trạm, hành lang, Beacon, Cache, hazard. Không gõ tay.
- Tên tiếng Anh cỡ như hiện tại. Chú thích tiếng Việt ngay dưới, chữ thường, khoảng một nửa cỡ tên, màu nhạt hơn, vẫn đọc được ở 1920x1080 (không dưới 12 px). Bảng hẻm, ngách, chú giải cũng vậy.
- Tiêu đề tờ và dòng giới thiệu giữ tiếng Việt.
- Chữ không đè lên Sống Tàu, cụm mốc, miệng ngách. Chật quá thì cụm mốc chỉ ghi tên, chú thích dồn vào bảng bên cạnh.

**Tọa độ khóa ở commit `e4af3bf`** (2026-12-24). File trong thư mục khác bản này thì lấy bản commit và báo Art Lead.

**Chú thích đổi lần nữa, Lead 2026-12-24:** mỗi dòng tả địa điểm đó là gì, trông ra sao, không nói công dụng hay đường đi. GDM đang viết lại `mo_ta` trong `map-dang-a-ten.json`, dài 8 đến 16 chữ. Cách đặt: trên tranh chỉ tám vùng có mô tả dưới tên, cho xuống hai dòng. Hẻm, ngách, cụm mốc trên tranh chỉ có tên hoặc dấu, mô tả nằm trong bảng bên cạnh.

**Kiểu chú thích, Lead 2026-12-24:** "viết nhỏ lại, để thành 2 dòng, nhìn cho gọn, trắng thêm chút cho dễ đọc". Cỡ khoảng 85% bản đầu, không dưới 11 px ở 1920x1080. Hai dòng dài gần bằng nhau, căn giữa dưới tên, trong bảng thì căn trái. Màu `#E6E4F2`, có viền tối.
