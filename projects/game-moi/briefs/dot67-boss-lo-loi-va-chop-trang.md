# Đợt 67: Scrapmaw chỉ lộ lõi khi đâm vách, bộ phận trúng đòn chớp trắng (GD-164, GD-165)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Lead:

"Khi Boss tấn công lao đầu vào tường thì nó mới lộ lõi ra chứ sao tự mở lõi ra cho người chơi tấn công ? Tiếp nữa khi User tấn công trúng Boss thì thêm bộ phận bị dính đòn Splash trắng nhé để dễ nhận biết không là chịu đó"

## A. GD-164: đâm vách mới lộ lõi

### Đang sai ở đâu (`src/creature/boss.mjs` bản 143)

1. `after()`: cú lao cuối trượt là mở lõi 4,8 giây. Mã không hỏi có chạm vách hay không. Hết 1 giây lao mà còn giữa phòng cũng mở.
2. `coreStep()`: lõi phòng tự phóng điện mỗi khi Scrapmaw ở gần trụ, trúng nó thì lộ lõi 6 giây. Người chơi không làm gì cũng được thưởng.
3. Chạm vách không có va đập: không tiếng, không bụi, thân dừng khi mép vùng va chạm (1,4 u) tới vách, có thể còn hở so với hình.

### Luật mới (Lead chốt phần 1, GDM đặt phần còn lại, PROPOSED)

1. **Lõi chỉ lộ khi Scrapmaw lao đầu vào vách phòng.** Không còn đường nào khác. Bỏ cửa sổ B: điện của lõi phòng vẫn đánh người chơi, không làm Scrapmaw lộ lõi.
2. **Đâm vách lúc nào cũng lộ lõi, không đâm thì không lộ.** Người chơi chỉ cần học một câu. Vậy các cú trước cú cuối phải hãm bằng càng và dừng trước vách, không được chạm.
3. **Cú cuối lao hết đà tới vách**, không dừng giữa phòng. Lấy đà phải khác hẳn các cú trước: gầm, thu người sâu hơn, lâu hơn một chút nếu cần.
4. Cú cuối trúng người chơi thì hãm lại, không đâm vách, không lộ. **Đâm trúng trụ lõi phòng cũng tính là đâm, cũng lộ** (GDM, PROPOSED): người chơi đứng trước trụ rồi né. Luật 68e vẫn giữ: nấp sau trụ thì nó không lao. Bỏ vòng nét đứt cam quanh trụ, vì không còn dụ nó vào vùng phóng điện.
5. **Cú đâm phải thấy và nghe được:** đầu húc sát vách không hở, thân dồn lại, vỏ nứt bung ra vì va đập, mảnh vỡ, bụi, tiếng nặng, choáng váng suốt lúc lộ. Hết giờ thì lắc đầu, sập vỏ, rồi ra đòn khép. Không rung màn.
6. Gợi ý cho người chơi: dòng nhiệm vụ "Bắn lõi khi vỏ mở" đổi thành "Dụ nó đâm vào tường rồi bắn lõi". Dòng của gd-ux nếu cần gọn hơn.
7. Giữ độ khó như bảng sim hiện có. Mất cửa sổ B thì bù bằng thời gian lộ lõi, không bù bằng cách nới điều kiện mở.

### Ai làm

| Phiên | Việc |
|---|---|
| gd-combat | Sửa luật 68e, 69, bộ đòn, ví dụ ở `combat-driftlife.md` 2.12, config liên quan và `sim/scrapmaw.mjs`. Chốt số: khoảng hãm trước vách, thời gian lộ, lấy đà cú cuối. In sim ba hồ sơ cũ và mới |
| Dev 3 (Tech Lead giao) | Sửa mã theo luật mới khi gd-combat xong. Có test |
| Dev 1, sau GD-162 | Hình và hiệu ứng cú đâm bằng tấm khớp đang có |

### Xong khi

- Mô phỏng ít nhất 1000 lượt pha 2: số lần lộ lõi mà thân không chạm vách bằng 0, số lần chạm vách mà không lộ bằng 0.
- Người chơi ở mọi chỗ trong phòng 16 x 12: có cách dụ được cú đâm vách, không có chỗ đứng nào khiến trận kẹt.
- Sim người trung bình, Tether, 292 Oxy: thắng lần đầu trong khoảng 60 tới 80% (đang là 71%).

## B. GD-165: bộ phận trúng đòn chớp trắng

Đang có: thân boss chỉ sáng nhẹ 25% quanh điểm trúng trong 0,1 giây, chung cả tấm. Trên điện thoại gần như không thấy.

1. **Đúng bộ phận bị trúng chớp trắng cả mảng**: đầu, vỏ, thân, từng càng, đuôi, từng xúc tu, lõi. Các bộ phận khác giữ màu.
2. Trắng gần đặc (khoảng 85%) trong 0,06 giây rồi tắt trong 0,1 giây. Kèm chùm tia trắng tóe ở điểm trúng.
3. **Trắng nghĩa là có mất máu.** Bắn vào chỗ không ăn (thân ở pha 1, vỏ đang khép ở pha 2, xúc tu bằng súng khác Tether) thì không chớp trắng: tia xám nảy ra, tiếng keng. Lead cần nhìn là biết đánh đúng hay sai, nên hai kiểu này phải khác hẳn nhau.
4. Bắn liên tục thì chớp không dồn thành trắng thường trực. Không quá ba chớp mỗi giây trên cùng một bộ phận.
5. "Giảm chuyển động" bật: chớp nhạt còn một nửa, vẫn thấy.
6. Làm trên bản 2D ngay. Dev 5 ghi sẵn cho bản 3D: chớp theo từng nhóm khối, cùng số.

Dev 1 làm sau GD-162, vì cùng chạm `render/khop.mjs`. Xong khi ảnh chụp từng bộ phận ở cỡ điện thoại 962 x 325 nhìn ra ngay, và phép kiểm bắn chỗ không ăn không chớp trắng.

## Lên bản

GD-162 ra bản 144 trước như đã hẹn. Đợt này vào bản 145. Không có phần 3D trong gói.
