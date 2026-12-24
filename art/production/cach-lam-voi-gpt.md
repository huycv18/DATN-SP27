# GPT tham gia sản xuất Art

Lead 2026-12-25: **"Hãy để GPT tham gia vào sản xuất Art"**. Từ giờ GPT là người vẽ chính ở khâu phác cảnh và phác món. Claude lo bố cục, tọa độ, cắt lớp, soi. Trước đây GPT chỉ được gọi khi thiếu hình, tối đa 4 lượt.

## Ai làm khâu nào

| Khâu | Ai | Ra gì |
|---|---|---|
| 1. Bố cục | Claude dựng khối bằng code, đúng camera và tọa độ | Bản khối xám có cụm và đường nối |
| 2. Góp ý bố cục | GPT nhìn bản khối, trả lời bằng chữ | Ba chỗ yếu nhất, một phương án khác. Claude chọn lọc rồi sửa |
| 3. Vẽ cảnh | GPT vẽ lên bản khối đã duyệt, giữ nguyên vị trí và góc | Tranh khung đủ nét, màu, ánh sáng |
| 4. Vẽ cụm máy | GPT vẽ từng cụm riêng trên nền phẳng, nhìn xiên 45 độ, theo đúng cụm trong tranh khung | Mỗi cụm một ảnh to để cắt |
| 5. Cắt lớp | Claude, cách của `do_vat.py`, chuẩn hòm SLV-111 | File PhotoCraft nhiều lớp, bóng và ánh sáng riêng |
| 6. Soi chéo | GPT nhìn hình ghép cạnh hình đã duyệt, nêu chỗ lệch nét, lệch góc, đồ trông vô nghĩa | Claude sửa trước khi gửi Art Lead |

## Cách gọi

- Kiểm nối: `bash .claude/skills/gpt-bridge/scripts/find-codex.sh --check`.
- Vẽ và sửa ảnh: `scripts/codex-img.sh` hoặc `art/C/_gen/gen_concept.py` như các đợt trước. Sửa ảnh thì luôn đính kèm ảnh vòng trước.
- Hỏi góp ý: `scripts/gpt-ask.sh` kèm ảnh.
- Prompt vẽ viết tiếng Anh, câu hỏi góp ý viết tiếng Việt. Lưu prompt cạnh ảnh.
- Mức lượt: 8 lượt vẽ mỗi cảnh, 4 lượt mỗi cụm. Quá thì dừng báo Art Lead. Tối đa hai lượt chạy cùng lúc trên cả máy.

## Mẫu không khí cho bối cảnh

Bốn ảnh ở `art/C/20-boi-canh/anh-map/` (GDM sinh 2026-12-25, prompt ở file `.txt` cùng tên) là mẫu mức chi tiết, cách gom cụm máy, đường nối, ánh sáng. Khi GPT vẽ lên bản khối thì đính kèm ảnh cùng loại nơi. Chỉ lấy không khí, vị trí theo bản khối. Ảnh trong trạm Cinder sai GDD hai chỗ: hai cửa ra ngoài, hai buồng ngủ có bóng người.

## Hàng đợi chung, hai lượt cùng lúc (2026-12-25)

Lead: "Đẩy nhanh việc sản xuất Art Map và UI hơn nữa". Mọi lượt GPT đi qua `art/tools/gpt-hang-doi/chay.sh <loạt.tsv>`, chạy nền. Mỗi dòng: ảnh đích, file prompt, các ảnh mẫu. Script tự giữ tối đa hai lượt cùng lúc giữa mọi phiên (Lead muốn nhẹ máy), bỏ qua ảnh đã có, dừng khi hết tín dụng.

- Soạn đề bài cả loạt trước, chạy một lần, xong cả loạt mới soi. Không ngồi chờ từng ảnh.
- Không gọi `codex-img.sh` trực tiếp nữa.
- Hết tín dụng: hàng đợi để lại file `C:/Users/Public/gpt-hang-doi/het-luot`. Lead nạp xong thì Art Lead xóa file đó.
- Thứ tự: map trước, vũ khí khi còn chỗ trống.

## Phải giữ

1. Chỉ đưa cho GPT hình của mình đã duyệt trong `art/C/16-concept-art-v2/`, bản khối của mình, hình đang dùng trong Demo. Không đưa ảnh tham chiếu bên ngoài, kể cả `file-craft/PhotoCraft/tham-chieu/`, khi Lead chưa nói là tranh của mình.
2. Prompt không ghi tên game, tên người, tên họa sĩ, tên game khác.
3. GPT vẽ lệch bản khối thì sửa ảnh theo khối, không sửa khối theo ảnh.
4. Khuôn mặt, dáng, tỉ lệ nhân vật đã chốt: không cho GPT vẽ lại. Người trong cảnh ghép từ hình đã duyệt.
5. Hình GPT là concept, dùng cho Demo và làm mẫu. Phải khai báo ảnh AI như trước.
