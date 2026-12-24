# ART-39: sửa Concept Art v2, phần 1

Art Lead giao 2026-12-24. Lead: "Giao Lead Art tiếp tục làm nốt Concept Art đi", "phần Concept Art dag làm với GDD cũ vì thế cũng ta cần sửa lại cho đúng với GDD mới" (nói ở phiên GDM).

Mỗi lúc một phiên vẽ. **Từ 2026-12-24 GDM duyệt thay Lead, làm xong một chặng thì gửi Art Lead soi.** Bảng dưới gộp vào các nhóm của `muc-tieu-concept-art.md`: chặng 3 vào nhóm map, chặng 4 vào Driftlife và vật phẩm, chặng 5 vào nhóm Việt và Niamh.

| Chặng | Việc | Mục trong danh sách sửa |
|---|---|---|
| 1 | Phòng boss C6 và tờ bố cục phòng Scrapmaw | dot-2 mục 1, 2. dot-1 mục 2 |
| 2 | Đổi hai lối ở C1, ghép lại `cinder-ba-khu` | dot-2 mục 3, mục 4 dòng 3 và 4 |
| 3 | Buồng tắt nắp kim loại có biển tên trống, không đèn: `tram/04-cat-mai-v2`, `ember-canh/`. Cùng lượt sửa Xưởng, Khoang neo, Liên lạc, Cảng ở tờ cắt mái | dot-2 mục 4. dot-1 mục 1, 7, 8 |
| 4 | Sửa bằng code: Scrapmaw pha 2 về tím xám, bốn Driftlife, icon, Tether bỏ bình kính, đèn Cinder, chữ trên turnaround | dot-1 mục 3, 4, 5 và phần lỗi nhỏ. dot-2 mục 6 đến 9 |
| 5 | Mặt Niamh mày hơi nhíu, lưu bản riêng, giữ bản mày ngang | dot-1 mục 6 |

dot-2 mục 5 (người nhìn xiên 45 độ) chờ dáng ở đợt 4C. Tới lúc đó các tờ phòng để không người, hoặc chỉ đặt bóng đen 1 u để so cỡ.

**Lead chốt thêm 2026-12-24 ("Theo đề xuất", nói ở phiên GDM):**

- Việt cao 108 px ở cả trong trạm, bỏ 140 px. Áp khi vẽ lại `ember-canh/` (chặng 3), C1 và C3 (chặng 2): người nhỏ lại thì phòng và đồ vật vẽ theo đúng tỉ lệ u. Tờ C6 nhìn cả phòng 16 x 12 u nên ở khoảng 60 px mỗi u, không đổi.
- Skitter Ray dùng `#6B9AD4` theo `vanh-dai/skitter-ray-sang.png`, đổi ở mọi tờ còn màu cũ `#4250B9` (chặng 4).
- Thẻ tên STY-601 thuộc MVP, giữ trên `to-k04`.

## Chặng 1: C6

### Đọc trước, chỉ các chỗ này

- `C/16-concept-art-v2/cinder-trong/ghi-chu.md`, `khung_cinder.py`, `ghep_cinder.py`, `prompt/p-c6.txt`
- `C/15-style-citizen-sleeper/style-chung.md`, khối prompt style
- `../projects/game-moi/gdd/he-thong/map.md` dòng 299, 342, 788 đến 792. `combat-driftlife.md` luật 66 đến 69 và bảng đòn ngay dưới
- Xem ba hình: `cinder-trong/c6-khoang-may.png`, `driftlife/to-3-scrapmaw.png`, `driftlife/scrapmaw-pha1-v1-1.png`

### Mặt bằng, lấy từ GDD, không đổi

Gốc tọa độ đặt ở góc tây nam của phòng. X đi về đông, Y đi về bắc, đơn vị u.

| Thứ | Vị trí | Ghi chú |
|---|---|---|
| Phòng | 16 x 12 | X từ 0 đến 16, Y từ 0 đến 12 |
| Lõi năng lượng, tổ Scrapmaw | (8, 6) | Đúng tâm phòng |
| Neo bắc, nam, đông | (8, 12), (8, 0), (16, 6) | Cách lõi 6, 6 và 8 u. Tường tây không có neo |
| Hai cáp chập | (4, 10), (12, 2) | |
| Cửa D2 từ hành lang | tường tây, Y từ 3 đến 9 | Rộng 6 u, đang mở |
| Cửa sang C7 | tường đông | Đang đóng kín, mở khi hạ boss |
| Kho SLV-112 | GDD chưa đặt chỗ | Để sát tường, ngoài vòng 4 u và không chắn đường từ D2 |

Chiếu lên hình theo camera game (nghiêng 45, xoay 45): `ngang = (X - Y) x 0,707`, `lên = (X + Y) x 0,5`, cao vật thể nhân 0,707. Suy ra bắc là cạnh trên trái, đông là cạnh trên phải, tây là cạnh dưới trái, nam là cạnh dưới phải. Phòng nhìn rộng 19,8 u, cao 14 u chưa kể tường, nên vừa khung 1920x1080 ở khoảng 60 px mỗi u.

### Hai chỗ dễ sai

1. **Neo nam.** Tường nam ở gần camera nên mặt trong bị khuất. Cho neo bám trùm lên mép trên của tường thấp, để người chơi vẫn thấy vành neo lam băng mà bắn.
2. **Neo đông và cửa C7 chung một tường.** Neo giữ ở giữa tường theo GDD. Cửa C7 lệch về phía bắc của tường đó, neo không đè lên cửa. GDD chưa ghi vị trí cửa, ghi ra để báo GDM.

### Phải thấy trên hình

- Con quái giữ nguyên thiết kế: thân tím xám quấn trụ lõi hổ phách, miệng tròn, mảnh giáp kim loại, neo và vành neo lam băng. Cao khoảng 3 u, phần thân cuộn gọn trong bán kính 2,5 u.
- Ba xúc tu dài, căng, to ở gốc và nhỏ dần, đi từ thân tới tận tường. Quanh thân trống sàn để người chơi đứng ngoài vòng 4 u.
- D2 là lối rộng, mở, có khung trượt. C7 là cửa vách nặng, đóng kín, dáng khác hẳn D2. Tắt màu vẫn phân biệt được.
- Phòng ít chi tiết, sàn ở giữa yên. Lead đã dặn giảm đổ nát và giảm độ nổi của vật thể cấu trúc.

### Giao gì, ghi vào `C/16-concept-art-v2/cinder-trong/`

| File | Là gì |
|---|---|
| `c6-khoang-may-v2.png` | Phòng hoàn thiện 1920x1080, nhãn chữ như tờ cũ. Có vòng 4 u vẽ mảnh bằng code và một bóng đen 1 u để so cỡ |
| `c6-bo-cuc-tran.png` | Tờ bố cục trận 1920x1080 dựng bằng code: mặt bằng có số đo, vòng quét 4 u, ba neo, tầm Tether 7 u, hai cáp chập, hai cửa, các chỗ đứng bắn tới từng neo. Không cần sinh ảnh |
| `khung/c6-v2.png`, prompt, ảnh nguồn | Để dựng lại |

Giữ nguyên `c6-khoang-may.png` cũ. Thêm một mục ngắn vào `ghi-chu.md`.

### Cách làm

1. Dựng khung khối đúng tọa độ trước, gồm cả thân quái và ba xúc tu. Đo lại khoảng cách trên khung rồi mới sinh ảnh.
2. Sinh ảnh bằng `C/_gen/gen_concept.py`, tối đa 4 lượt, mỗi lần một lượt, chạy nền. Máy này không để `codex` trong PATH, đặt trước: `export CODEX_EXE="$(cygpath -w "$(bash "$(git rev-parse --show-toplevel)/.claude/skills/gpt-bridge/scripts/find-codex.sh")")"`. Hết quota hoặc lỗi lệnh thì dừng, báo nguyên văn.
3. Ảnh ra lệch vị trí neo quá 0,5 u so với khung thì coi là hỏng.
4. Chữ, số, vòng tầm đặt bằng code. Nhãn: "Ảnh AI, concept, chưa duyệt".
5. Máy có Python 3.13 và Pillow, chưa có numpy và scipy. Chặng này viết bằng Pillow. Không cài thêm gì.

### Giới hạn

- Chỉ ghi trong `C/16-concept-art-v2/cinder-trong/`. Không sửa GDD, không đụng `greybox-web/`, `tools/nhan-vat-3d/`. Không xóa file, không commit, không push, không mở phiên hay subagent.
- Chỉ dùng ảnh có sẵn trong `C/16-concept-art-v2/` và `C/15-style-citizen-sleeper/` làm ref. Prompt không ghi tên game, tên người, tên họa sĩ.
- Tự soi một lần. Gửi hai tờ trình bằng `SendUserFile`, rồi báo Art Lead dưới 10 dòng: đường dẫn, số lượt đã sinh, chỗ còn sai, chỗ GDD thiếu.

## Chặng 1b: sửa C6 sau khi Lead duyệt

Lead 2026-12-24: "Duyệt, sửa hai lỗi". Chỉ sửa đúng hai chỗ, mọi thứ khác giữ nguyên.

1. Đế trụ lõi đang lòi ra trước vòng thân. Lõi phải đứng ở tâm phòng (8, 6), vòng thân phía trước che chân trụ. Thử vá bằng Pillow trước, không sạch thì một lượt `--edit` rồi chỉ lấy đúng vùng đó.
2. Hai đầu cáp chập thêm tia lửa hổ phách, vẽ bằng code như tờ C6 cũ.

Ghi đè `c6-khoang-may-v2.png`, đổi nhãn thành "Ảnh AI, concept, duyệt 2026-12-24" ở cả hai tờ C6.

## Chặng 2: C1 và tờ ba khu

Cùng cách làm, cách chiếu và giới hạn như chặng 1. Kế thừa script của C6 v2, không viết lại từ đầu.

**C1, gốc tọa độ ở góc tây nam của phòng:**

| Thứ | Vị trí | Ghi chú |
|---|---|---|
| Phòng | 8 x 12 | X từ 0 đến 8, Y từ 0 đến 12. Hẹp bằng nửa C6, phòng chữ nhật cùng kiểu tường với C6 bản 2 |
| Cửa khí hỏng ra ngoài | tường tây, tức mép dưới trái | Cánh bung, khung gãy, bên ngoài là không gian. Tường gần camera nên khung cửa phải nhô cao hơn mép tường thấp để còn đọc ra |
| Lối sang hành lang C2 | tường đông, tức mép trên phải | Lối đi nguyên vẹn, có khung cửa rõ |
| Recall Beacon B1 | (4, 4) | Dùng PNG ở `icon-vat-pham/` như tờ cũ |
| Tủ đồ | sát tường bắc | Giữ từ tờ cũ |

Vị trí Y của hai cửa GDD chưa ghi, đặt quanh Y = 6 và ghi ra. Ít mảnh vỡ hơn tờ cũ: một cánh cửa trôi và một, hai mảnh nhỏ. Không vẽ người, chỉ một bóng đen 1 u.

**Giao, ghi vào `cinder-trong/`:**

| File | Là gì |
|---|---|
| `c1-cua-khi-v2.png` | Phòng C1 1920x1080, tối đa 4 lượt sinh |
| `cinder-ba-khu-v2.png` | Ghép bằng code từ C1 v2, C3 cũ, C6 v2. Ba phòng cùng một tỉ lệ u, nên C1 hẹp bằng nửa. Câu "Ba khu mở lần lượt theo truyện" đổi thành "Ba trong bảy phòng" |

C3 giữ hình cũ, hướng cửa và vách sập đang đúng. C3 còn người cỡ cũ và dáng bát giác, ghi vào mục lỗi còn lại.

## Chặng 2b: vẽ lại C3

Lead 2026-12-24: "Duyệt, vẽ lại C3". C1 bản 2 và tờ ba khu bản 2 đã duyệt. C3 vẽ lại cho cùng kiểu với C1 và C6. Cách làm và giới hạn như chặng 1, kế thừa script đã có.

Trước hết sửa nhỏ C1 bằng code: kéo màu mép tường bớt vàng cho khớp C6. Đổi nhãn C1 thành "Ảnh AI, concept, duyệt 2026-12-24".

**C3, gốc tọa độ ở góc tây nam của phòng** (tính từ `map.md` dòng 785, trừ đi góc phòng (8, 12)):

| Thứ | Vị trí | Ghi chú |
|---|---|---|
| Phòng | 16 x 12 | Chữ nhật, cùng tường với C6 |
| Buồng Ingrid, còn chạy | (8, 3) | Nằm ngang, dài 2 u, rộng 0,9, cao 0,8 (`object-nen-va-map.md` ENV-51). Thiết kế "Còn chạy" ở `tram/02-buong-ngu-dong-v1.png`, người trong kính chỉ là bóng mờ sau sương |
| Buồng đã tắt, khe M1 | (12, 3) | Cùng cỡ. Thiết kế "Hòm" ở tờ trên: tấm che kín, không đèn, có thẻ tên STY-601 mang tên người, nhặt được |
| Nhật ký trạm, khe M4 | (4, 8) | Bệ máy có sổ STY-101, lấy PNG như tờ cũ |
| Lối xuống hành lang C2 | tường nam, X từ 2 đến 5 | Mép dưới phải. Có khung cửa rõ, cùng kiểu khung ở C1 |
| Vách sập C4 | tường đông, mép trên phải | Khối rắn chặn kín, không đi qua được, có một khe nứt lọt ánh đèn xanh ngọc từ buồng của Linh |
| Hòm SLV-111 | GDD chưa đặt chỗ | Sát tường bắc, không chắn đường. Ghi ra để báo GDM |

Phòng rộng và ít đồ là đúng ý. Nơi sáng nhất là buồng của Ingrid, rồi tới khe nứt ở C4. Vách sập gọn một khối, không rải mảnh ra sàn. Không vẽ người, chỉ một bóng đen 1 u đứng cạnh buồng để so cỡ.

**Giao, ghi vào `cinder-trong/`:** `c3-ngu-dong-v2.png` (tối đa 4 lượt sinh), rồi ghép lại `cinder-ba-khu-v2.png` với C3 mới, bỏ câu "hình cũ, đồ vật còn to quá tỉ lệ".
