# K16 v6, ghi chú (2026-12-02)

**Người dùng duyệt 2026-12-02** ("Duyệt và commit"): bản dùng là `to1-v4-1.png` và `to2-v4-1.png`, prompt `prompt-to1-v4.txt`, `prompt-to2-v4.txt`. Các vòng v5 đến v8 bên dưới không được chọn, ảnh giữ trên máy, không commit.

Ảnh: `to1-v1-1.png` (4 món cầm tay, Việt cầm Dụng cụ khai thác để so cỡ), `to2-v1-1.png` (Lồng mẫu kèm bản mở nắp, Bộ kích nguồn, Lưới cuộn). Prompt: `prompt-to1-v1.txt`, `prompt-to2-v1.txt`. Số lần gen ra ảnh: 2. Mọi lần lỗi trước đó (hết RAM, 401) không ra ảnh. File `p-*.txt` và `prompt-to1-v1b.txt` là bản nháp trùng, giữ để tra.
Ảnh AI, phải khai báo nếu dùng trong game. Chỉ là hướng concept, chưa là asset.

## Đề xuất art (GDD không ghi, chưa chốt)

| Món | Điểm màu nhận diện | Cỡ tương đối |
|---|---|---|
| Dụng cụ khai thác | Dải kaki quanh thân | Khoảng 1,5 cẳng tay |
| Lao từ | Dải xanh navy trên nòng | Dài nhất, nòng dài, cuộn cáp dưới nòng |
| Dùi xung | Xanh da trời nhạt chỉ ở đầu 2 chấu | Khoảng 1,5 cẳng tay |
| Súng lưới | Lưới trắng ấm trên hộp Lưới cuộn | Ngắn, dày hơn Lao từ |
| Lồng mẫu | Ruột xanh ngọc khi có mẫu | Cỡ ba lô, 3 ngăn, dây kéo có móc |
| Bộ kích nguồn | Điểm sáng cyan nhỏ | Cỡ lòng bàn tay |
| Lưới cuộn | Lưới trắng ấm | Hộp trụ, vẽ kèm 2 hộp nhỏ để gợi bó |

Tránh: vàng hổ phách (báo đòn), đỏ, xanh dương choáng `#3D7BFF`, hồng tím Niamh, trắng xương và lục acid (Wardens). Xanh ngọc chỉ dùng cho ruột Lồng mẫu (họ màu sinh học Driftlife).

## Lỗi còn lại và chỗ khác GDD

| Mục | Ghi chú |
|---|---|
| Việt | Khoảng 7 đầu (GDD 5,5, đã ghi ở mục 8c kế hoạch). Ăng-ten mũ thẳng, chưa hình chữ L. Không có đồ chi tiết slot. Dụng cụ cầm tay chỉ là một dáng đứng, chưa có dáng bắn |
| Cỡ trên tờ 1 | Mỗi món vẽ riêng cỡ lớn trong ô, không cùng tỉ lệ. Cỡ thật so với Việt chỉ đọc được ở món khoan. Cần một tờ so cỡ nếu duyệt |
| Dụng cụ khai thác | Giống máy khoan pin gia dụng, hơi hiện đại hơn đồ phế liệu ghép |
| Lao từ | Có dây căng và móc ở trạng thái nạp. Chưa có hình dây căng lúc móc trúng (Assets.tsv:18) |
| Dùi xung | Chưa có trạng thái nóng sau 12 lần dùng |
| Súng lưới | Chưa có hình lưới co lại lúc bắt (Assets.tsv:23) |
| Bộ kích nguồn | Đầu cắm hai chấu giống ổ điện dân dụng. Chưa có prop cửa khóa nguồn D1 |
| Lưới cuộn | Sợi lưới dày như dây thừng, nên mảnh hơn nếu duyệt |
| Lồng mẫu | Ruột có blob xanh ngọc trơn, chưa vẽ Driftlife (chờ K09) |
| Tab Assets | Chưa có dòng riêng cho hình dụng cụ cầm tay và VFX lúc bắn, đánh. Báo GDM |

# Vòng v2 và v3 (2026-12-02), thay cho bản v1 ở trên

Góp ý người dùng: máy khoan to hơn cầm 2 tay, mỗi món một màu riêng, Việt đúng bộ v6 với mũ phi hành gia, Bộ kích nguồn theo kiểu bộ kích ắc quy. Dụng cụ sạch, có nhãn tên tiếng Việt.

Ảnh dùng: `to1-v3-1.png` và `to2-v3-1.png` (bản đã sửa nhẹ). Bản gốc v2: `to1-v2-1.png`, `to2-v2-1.png`. Số lần gen ra ảnh vòng này: 4 (2 gen mới, 2 sửa `--edit` bỏ cam, vàng, đỏ lệch). Ref v2: v6 và `v6-k08/turnaround-viet-v1-1.png` (chỉ bộ đồ ngoài). Ảnh v1 (`to1-v1-1.png`, `to2-v1-1.png`) bỏ.

| Món | Màu nhận diện v2 |
|---|---|
| Dụng cụ khai thác | Xanh lá cây tươi, tay cầm phụ phía trước, cầm 2 tay |
| Lao từ | Xanh navy, vạch trắng, nam châm bạc đầu navy |
| Dùi xung | Tím violet, đầu chấu sáng tím |
| Súng lưới | Nâu chocolate, lưới trắng kem |
| Lồng mẫu | Xanh lục thẫm (teal sâu), ruột phát sáng ngọc |
| Bộ kích nguồn | Đỏ (vạch, quai, kẹp đỏ), kẹp đen, đồng hồ mức pin và 4 đèn |
| Lưới cuộn | Olive-kaki ở nắp và đáy, lưới kem mảnh |

Đã tránh: 4 màu slot (cam, lam ngọc, vàng chanh, hồng tím), trắng xương, lục acid.

Lỗi còn lại:
- Xanh lá của Dụng cụ khai thác và xanh lục thẫm của Lồng mẫu cùng họ xanh, khác độ sáng và độ ngả. Nếu duyệt cần tách hơn, đổi Lồng mẫu sang màu khác. Olive Lưới cuộn cũng ngả xanh.
- Đỏ của Bộ kích nguồn trùng nghĩa "nguy hiểm". Người dùng chọn kẹp đỏ đen theo ắc quy ô tô, cần Lead duyệt.
- Đồng hồ Bộ kích nguồn còn icon pin viền vàng nhạt, đèn xanh lục sáng.
- Nhãn chữ do AI vẽ, đọc đúng nhưng phải dán chữ lại trong asset thật.
- Mũ Việt: ăng-ten thẳng gắn tai nghe, chưa có chữ L rõ. Việt khoảng 7 đầu (GDD 5,5).
- Vẫn chưa có: trạng thái Lao từ trúng, Súng lưới co lại, Dùi xung nóng, cửa khóa nguồn D1, Driftlife trong Lồng mẫu.

# Vòng v4 (2026-12-02): chỉ sửa Súng lưới

Ảnh dùng: `to1-v4-1.png` (sửa `--edit` từ `to1-v3-1.png`, 1 lượt gen). Tờ 2 vẫn là `to2-v3-1.png`. Prompt: `prompt-to1-v4.txt`.
Góp ý người dùng: Súng lưới màu vàng thay nâu, đầu nòng có lưới để nhìn ra súng bắn lưới. Chỉ lấy ý "lưới lộ ra ở đầu nòng", không chép hình súng của game tham chiếu.

| Thay | Kết quả |
|---|---|
| Màu | Nâu đổi sang vàng nghệ (đề xuất #F2B90F), tách khỏi vàng chanh slot Mei #D8E21F |
| Đầu nòng | Lưới kem căng ngang miệng loa, phồng nhẹ ra ngoài, vài quả nặng tròn nhỏ ở mép lưới. Hộp Lưới cuộn ở thân giữ nguyên, nắp hộp cũng đổi vàng |

3 món kia và Việt giữ nguyên (kiểm bằng mắt).

Lỗi và lưu ý mới:
- Vàng nghệ ngả vàng hổ phách, gần màu "cảnh báo đòn thường" `#FFB020` trong bảng màu. Cần Lead hoặc người dùng duyệt, nếu trùng nghĩa thì đổi sang vàng nhạt hơn hoặc màu khác.
- Lưới Lưới cuộn (tờ 2) và nắp olive chưa khớp với nắp vàng mới của hộp Lưới cuộn trên Súng lưới. Hộp trong tờ 2 vẫn olive. Cần chốt một màu cho cả họ lưới.

# Vòng v5 và to2-v4 (2026-12-02)

Ảnh dùng: `to1-v5-1.png` (sửa từ `to1-v4-1.png`) và `to2-v4-1.png` (sửa từ `to2-v3-1.png`). Mỗi tờ 1 lượt gen, tổng 2 lượt. Prompt: `prompt-to1-v5.txt`, `prompt-to2-v4.txt`.
Góp ý người dùng: Dùi xung thành dùi cui điện đập, Súng lưới theo ref (phễu vàng chứa lưới), Lưới cuộn đồng nhất kích thước và độ dày viền. Ref Súng lưới chỉ có trong chat, không đưa vào repo, chỉ lấy cấu trúc.

| Mục | Kết quả |
|---|---|
| Dùi xung | Hình đổi thành dùi cui điện cầm một tay: thân trụ dài như cây côn, tay cầm bọc cao su kèm dây đeo cổ tay, nửa trên có 4 vòng điện tím, đầu phát sáng tím và vài tia điện nhỏ. Tên và màu tím giữ nguyên |
| Súng lưới | Báng dài tối màu, thân xám, nòng ngắn vàng nối đầu phóng hình phễu loe vàng nghệ chiếm khoảng nửa chiều dài súng, miệng phễu có viền tối và mấu kẹp, lưới kem nằm trong phễu. Bỏ hộp lưới ở hông và quả nặng |
| Lưới cuộn | 3 cuộn cùng tỉ lệ, thu nhỏ đều (lớn, vừa, nhỏ), cùng đường nền, màu olive cùng lưới mảnh, nét viền cùng độ dày với Lồng mẫu và Bộ kích nguồn (kiểm bằng mắt) |
| Giữ nguyên | Khoan, Lao từ, Việt, Lồng mẫu, Bộ kích nguồn |

Lỗi và lưu ý:
- Dùi xung nay mảnh và dài hơn nhiều so với 3 món kia, mỗi ô vẽ tự do nên chưa cùng tỉ lệ. Cỡ thật cần chốt ở tờ so cỡ.
- Súng lưới nay giống súng trường, GDD không còn hộp Lưới cuộn gắn bên thân. Lưới cuộn nạp vào đâu chưa thấy. Cần chốt (nạp vào phễu qua nắp trên thân?).
- Vàng nghệ vẫn ngả hổ phách (xem vòng v4).
- Dùi xung đổi thành dạng đập (vụt), GDD ghi "làm choáng cận chiến, hình nón 60 độ trước mặt, tầm 2,5 u" cần gd-combat khớp lại hoạt ảnh và vùng đánh.

# Vòng v6 và v7 (2026-12-02)

Ảnh dùng: `to1-v7-1.png` (sửa từ `to1-v6-1.png`, sửa từ `to1-v5-1.png`). Tờ 2 vẫn là `to2-v4-1.png`. Số lượt gen vòng này: 2 trên trần 3 (v6 sửa cả hai món, v7 chỉnh lại phễu Súng lưới). Prompt: `prompt-to1-v6.txt`, `prompt-to1-v7.txt`.
Góp ý người dùng: Dùi xung bỏ hình trụ, thành 2 thanh thước kẻ có dòng điện giữa; Súng lưới phễu nhỏ lại, 4 thanh cố định giữ lưới ở ngoài.

| Mục | Kết quả |
|---|---|
| Dùi xung | Tay cầm khối hộp bọc cao su, dây đeo cổ tay. Hai thanh dẹt song song tiết diện chữ nhật, khe hở ở giữa, dòng điện tím chạy trong khe. Toàn khối vuông cạnh, không phần hình trụ. Màu tím giữ |
| Súng lưới | Báng, thân, tay cầm giữ như v5. Phễu vàng nghệ nhỏ lại còn khoảng 1/4 chiều dài súng (đề nghị 1/3), miệng có viền tối và mấu kẹp. 4 thanh cố định choãi ra (trên, dưới, trái, phải), quả nặng tròn ở mỗi đầu thanh, lưới kem căng bên ngoài giữa 4 đầu thanh |
| Giữ nguyên | Khoan, Lao từ, Việt (kiểm bằng mắt) |

Lỗi và lưu ý:
- Lưới ở phần đầu Súng lưới khi nhìn nghiêng thành hình thoi, 4 thanh đọc ra như gọng lưới. Chưa rõ lưới có bay ra khi bắn hay luôn mở sẵn, cần chốt với gd-combat và art-motion (Assets.tsv:23, hình co lại lúc bắt).
- Súng lưới nay dài, đầu to, ngang với độ dài Lao từ ở trên tờ. Cỡ thật cần chốt ở tờ so cỡ.
- Dùi xung chưa có trạng thái nóng. Hình đập (vụt) vẫn cần gd-combat khớp hoạt ảnh và vùng đánh như đã ghi ở vòng v5.
- Chưa giải quyết: Lưới cuộn nạp vào đâu (không còn hộp ở thân).

# Vòng v8 (2026-12-02): quay về nền v3, **bản đang dùng của tờ 1**

Người dùng bỏ các hướng v4 đến v7 (dùi cui, súng lưới phễu và gọng, lưới ở đầu nòng), quay về `to1-v3-1.png` (Dùi xung càng kẹp, Súng lưới loa kèm ống lưới ở thân) và yêu cầu đổi Súng lưới sang vàng thay nâu. Các mục v4 đến v7 ở trên chỉ để tra, **không còn hiệu lực**, kể cả lưu ý về chỗ nạp Lưới cuộn, vùng đánh dùi cui và lưới ở đầu nòng.

Ảnh dùng: `to1-v8-1.png` (sửa `--edit` từ `to1-v3-1.png`, 1 lượt gen). Tờ 2 dùng `to2-v3-1.png` (bản v4 chỉnh Lưới cuộn không được nhắc lại, xem vòng to2-v4 nếu cần). Prompt: `prompt-to1-v8.txt`.

| Mục | Kết quả |
|---|---|
| Súng lưới | Nắp thân, loa và nắp hộp lưới đổi nâu sang vàng nghệ (đề xuất #F2B90F). Dáng, loa, ống lưới kem ở thân giữ nguyên, không thêm lưới ở đầu nòng |
| Giữ nguyên | Khoan, Lao từ, Dùi xung càng kẹp, Việt (kiểm bằng mắt) |

Lưu ý:
- Vàng nghệ ngả hổ phách, gần màu cảnh báo đòn thường `#FFB020`. Cần duyệt.
- Hộp Lưới cuộn trên Súng lưới nay nắp vàng, Lưới cuộn ở tờ 2 vẫn olive. Cần chốt một màu cho cả họ lưới.
- Tờ 2: `to2-v4-1.png` đã đồng nhất 3 cuộn Lưới cuộn theo góp ý. Nếu người dùng không bỏ yêu cầu đó thì dùng `to2-v4-1.png`, không dùng `to2-v3-1.png`. Cần xác nhận.

# CHỐT bản dùng (2026-12-02), thay mọi mục "bản đang dùng" ở trên

Người dùng chọn "v4 đi". **Tờ 1 dùng `to1-v4-1.png`. Tờ 2 dùng `to2-v4-1.png`.** Không gen thêm.

- `to1-v4-1.png`: Dùi xung càng kẹp (tím), Súng lưới vàng nghệ với loa có lưới căng ngang miệng và quả nặng ở mép, ống lưới ở thân (nắp vàng). Khoan xanh lá cầm 2 tay, Lao từ navy, Việt mặc đồ ngoài v6 với mũ phi hành gia.
- `to2-v4-1.png`: Lồng mẫu, Bộ kích nguồn, 3 cuộn Lưới cuộn cùng tỉ lệ.
- Hủy: `to1-v8-1.png` đã gen xong, giữ file nhưng không dùng. Các bản v5, v6, v7 của tờ 1 cũng không dùng (giữ để tra).
- Lưu ý còn mở: vàng nghệ ngả hổ phách (gần `#FFB020`), Lưới cuộn tờ 2 olive trong khi nắp hộp lưới trên Súng lưới vàng, Việt khoảng 7 đầu và ăng-ten mũ chưa chữ L rõ, nhãn chữ do AI vẽ. Các mục chưa có hình vẫn như ghi ở vòng v2 và v3.
