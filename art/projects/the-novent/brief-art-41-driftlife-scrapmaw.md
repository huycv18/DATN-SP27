# ART-41: Driftlife và Scrapmaw đủ trạng thái

Art Lead giao 2026-12-24. GDM duyệt. Mục tiêu chung: `../projects/game-moi/ban-giao/art/muc-tieu-concept-art.md`, nhóm 4 và 5.

Game không có thanh HP cho Driftlife và boss. Người chơi chỉ nhìn hình mà biết con vật đang làm gì, nên mỗi trạng thái phải khác nhau bằng **dáng**, không chỉ bằng màu.

## Đọc trước, chỉ các chỗ này

- `../projects/game-moi/gdd/he-thong/combat-driftlife.md`: bảng trạng thái ở mục 2.8, luật 66 đến 72 và bảng đòn ở mục 2.12, bảng đòn 3.5, mục 7 "Art, UI, audio"
- `C/16-concept-art-v2/driftlife/`: ba tờ hiện có, `ghi-chu.md`, `dung.py`
- `C/16-concept-art-v2/vanh-dai/skitter-ray-sang.png`, `C/16-concept-art-v2/cinder-trong/c6-khoang-may-v2.png`
- `C/15-style-citizen-sleeper/style-chung.md`

## Phần A: bốn loài, mỗi loài một tờ

Sáu ô mỗi tờ, 1920x1080: bình thường, cảnh giác, báo đòn, tê liệt, bị bắt, chết. Dưới mỗi ô có hình cỡ thật 108 px mỗi u trên nền game và hàng tô đen.

| Loài | Cỡ | Ô thứ ba | Phải sửa so với bản cũ |
|---|---|---|---|
| Driftmoth | Sải cánh 0,5 u | Không có đòn. Thay bằng "bị đánh, bay đi" | Không |
| Skitter Ray | Sải cánh 0,9 u | Không có đòn. Thay bằng "lướt chạy" | Màu `#6B9AD4`. Đầu và mắt rõ ở một phía, vì cách bắt là tới từ sau lưng |
| Sting Krill | Thân 0,4 u | Lao chích, vàng | Lúc bình thường bỏ đèn vàng và đầu càng đỏ |
| Arc Eel | Thân 2 u | Lao cắn vàng, phóng điện đỏ | Mắt lúc bình thường không đỏ |

- Vàng và đỏ chỉ hiện khi báo đòn. Chọn màu thay lấy từ bảng màu style, tránh lục acid `#7CFC3A` (của phe phản diện).
- Tê liệt: thân co cứng, vòng sáng quanh thân. Bị bắt: luồng sáng từ tay người chơi bám vào, vòng tiến độ quanh thân. Chết: con vật vỡ, mẫu chết trôi ra có viền nhặt. Không máu.
- Vòng sáng, vòng tiến độ, luồng bắt, viền nhặt đặt bằng code, dùng chung cho cả bốn loài.
- Xong thì cập nhật `to-1-bon-driftlife.png` cho khớp màu mới.

## Phần B: Scrapmaw, hai tờ

- Tờ pha 1 và chuyển pha: neo nguyên, neo rạn, neo đứt với xúc tu văng ra, rời tổ khi đủ ba neo đứt.
- Tờ pha 2: vỏ ngực đóng, lao húc, ngực mở lộ lõi, khựng vì điện của lõi phòng, lõi vỡ.
- Màu thân pha 2 kéo về tím xám như pha 1, cùng một con vật. Lõi trong ngực giữ lam băng, lõi phòng giữ hổ phách.
- Kích thước: pha 1 cao 3 u, pha 2 dài 4 đến 5 u. Việt trong ô so cỡ phải đọc được mặt.
- Bắn vào thân khi chưa hở: thân chớp xám và nảy tia, làm một ô nhỏ bằng code.

## Thứ tự

1. Arc Eel trước, đủ sáu ô, gửi Art Lead soi một lần. Đây là khuôn cho ba loài kia.
2. Ba loài còn lại, rồi hai tờ Scrapmaw. Xong cả nhóm mới báo lần nữa.

## Giao

Ghi vào `C/16-concept-art-v2/driftlife/trang-thai/`: `arc-eel.png`, `skitter-ray.png`, `sting-krill.png`, `driftmoth.png`, `scrapmaw-pha-1.png`, `scrapmaw-pha-2.png`, kèm prompt, ảnh nguồn, script và `ghi-chu.md`. Nhãn "Ảnh AI, concept, chưa duyệt".

## Cách làm và giới hạn

1. Sinh ảnh bằng `C/_gen/gen_concept.py`, tối đa 4 lượt mỗi tờ, mỗi lần một lượt. Luôn truyền `--ref` là hình đã có của chính con vật đó để giữ mặt mũi. Đổi màu, đổi mắt, thêm vòng sáng thì sửa bằng code, không sinh lại. Hết quota thì dừng và báo.
2. Nhìn xiên 45 độ từ trên xuống. Con vật không nằm ngang phẳng như tranh minh họa, phải thấy lưng.
3. Prompt không ghi tên game, tên người, tên họa sĩ. Ref chỉ lấy từ `C/15-style-citizen-sleeper/` và `C/16-concept-art-v2/`.
4. Không sửa GDD, không xóa file, không commit, không push, không cài phần mềm, không mở phiên hay subagent.
5. Tự soi một lần theo 5 câu ở cuối `muc-tieu-concept-art.md`. Gửi hình bằng `SendUserFile`, báo Art Lead dưới 10 dòng.
