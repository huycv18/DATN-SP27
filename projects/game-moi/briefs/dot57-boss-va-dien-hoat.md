# Đợt 57: trận Scrapmaw và diễn hoạt sinh vật (GD-147 tới GD-149)

Người giao: GDM, 2026-12-28. Slug: game-moi. Nhánh: main.

Lời Lead 2026-12-28, sau khi tự chơi bản 130: "Đánh Boss đầu tiên tôi gặp lỗi, kiểu ko gây được sát thương lên Boss ấy chỉ đánh gãy được 1 cái súc tu thôi, Boss khá tĩnh không có diễn hoạt Animaton gì. Tầm đánh cx rất gần và tù hầu như không có tính đe doạ. Nếu có làm animation cho boss thì làm thêm có cả Drifflife nữa nhé vì chúng di chuyển nó đơ lắm như 1 tấm ảnh bay bay thôi."

## GD-147: không phá được neo thứ hai (lỗi chặn hết chương, vào bản 131)

Việc: tái hiện trước, sửa sau. Bot trong `test/bot.mjs` thắng được trận này nên bot không chứng minh gì. Phải tự bay và ngắm như người, bằng chuột và bằng tay cầm.

GDM đọc `src/creature/boss.mjs` và `src/gear/index.mjs`, các hướng nghi (chưa xác nhận cái nào):

0. Lead trả lời 2026-12-28: lúc đó dùng Plasma Tether, nên hướng 1 không phải nguyên nhân chính.
1. Neo chỉ nhận sát thương từ Plasma Tether (`damage`, nhánh `source === TETHER`). Bắn bằng Plasma Rifle thì không mất máu, và câu nhắc "vỏ cứng, không tác dụng" chỉ hiện khi trúng thân, không hiện khi trúng neo. Người chơi không có cách nào biết.
2. Luồng Tether hoặc phần tự ngắm trúng thân trước, vì thân ở giữa phòng có bán kính lớn. NEO-E nằm sau tổ nhìn từ cửa.
3. Neo sát vách bắc và nam bị vách, sương tối hay tranh che, hoặc chỗ vẽ xúc tu không trùng chỗ trúng đạn.
4. Ra khỏi phòng 10 giây thì ba neo mọc lại, không báo.
5. Bản lưu cũ hoặc đổi cảnh giữa trận làm hỏng trạng thái.

Đạt khi: mỗi neo phá được từ ít nhất hai hướng đứng, trúng neo luôn thấy rạn và nghe tiếng, bắn sai chỗ hay sai súng thì nói rõ vì sao và phải làm gì, đếm được còn mấy neo. Thêm test cho nguyên nhân thật. Quay một clip phá đủ ba neo rồi hạ boss bằng tay.

## GD-148: boss phải đe dọa (gd-combat thiết kế, Dev làm, bản 132)

Số đang chạy: pha 1 chỉ có một cú quét tầm 4 u, đứng ngoài 4 u bắn neo thì không gì chạm tới. Pha 2 lao thẳng 5 u, 6 giây một lần. Đứng xa là an toàn cả trận.

Giữ nguyên (LOCKED): ba neo rồi tới lõi, một cách thắng, không thanh HP, thắng được một mình chỉ với Plasma Tether cấp 1, không choáng được bằng Stasis, thua không mất gì ngoài đồ của chuyến. Phòng 16 x 12 u giữ nguyên.

Đích:

- Pha 1 không có chỗ đứng yên nào an toàn quá 4 giây. Ít nhất một đòn với tới mọi điểm trong phòng, đọc được và né được.
- Mỗi neo vỡ thì trận đổi: nhanh hơn, dữ hơn, hoặc thêm đòn. Xúc tu đứt vung loạn được dùng làm nguy hiểm.
- Pha 2 ép người chơi phải đổi chỗ liên tục, có ít nhất hai kiểu đòn nối nhau, cú lao đủ dài để băng qua phòng.
- Đòn nào cũng báo trước đủ luật 10, theo màu đã chốt: hẹp vàng, vùng đỏ.
- Dùng nhiều nhất ba đòn mới. Đòn nào không dựng được bằng hình cắt lớp hiện có thì bỏ.
- Độ khó đích: người trung bình thắng ở lần thử thứ hai hoặc thứ ba, trận 1,5 đến 2,5 phút, trận thua thường do hết Oxy sau nhiều cú trúng chứ không phải một cú chết ngay (PROPOSED).

gd-combat ghi vào `gdd/he-thong/combat-driftlife.md` 2.12, bảng số trong `config/chuong-1/` (AttackPattern, AttackSet, ThamSoDon), sim ba hồ sơ (mới, trung bình, giỏi). Mỗi đòn kèm danh sách động tác hình cần có cho Art.

## GD-149: diễn hoạt cho Scrapmaw và bốn Driftlife (Art cắt lớp, Dev dựng, bản 132)

Đang chạy: mỗi trạng thái là một tấm hình, mã chỉ nhấp nhô, co giãn và uốn nhẹ cả tấm.

Cách làm GDM chọn (PROPOSED): **cắt hình đã duyệt thành bộ phận có khớp, mã cho từng bộ phận động** (kiểu rối giấy). Không vẽ từng khung, không đổi thiết kế, vẫn là 2D. Bộ phận nào bị che thì Art vẽ bù phần sau lưng.

| Con | Bộ phận tối thiểu | Động tác phải có |
|---|---|---|
| Scrapmaw pha 1 | Đầu, hàm, vỏ ngực, lõi, thân quấn, càng quét, ba xúc tu mỗi cái từ ba đốt | Thở, đầu nhìn theo người chơi, xúc tu căng và rung, giật khi neo trúng, đứt và vung, từng đòn: lấy đà, đánh, thu |
| Scrapmaw pha 2 | Đầu, hàm, vỏ mở được, lõi, thân nhiều đốt, đuôi, càng | Bơi uốn thân, đổi hướng nghiêng người, lấy đà lao, lao, đâm vách choáng, mở vỏ, chết |
| Driftmoth | Hai cánh, thân, râu | Đập cánh thật, lượn, giật mình chạy, trúng đòn |
| Skitter Ray | Hai vây, thân, đuôi nhiều đốt | Vây gợn sóng, đuôi lượn trễ theo sau, nghiêng khi rẽ |
| Sting Krill | Thân nhiều đốt, đuôi chích, chân | Búng người khi bơi, giương đuôi báo đòn, chích |
| Arc Eel | Thân từ tám đốt, đầu, hàm | Uốn sóng dọc thân, cuộn lại lấy đà, phóng |

- Con nào cũng có: nghỉ, bơi, hoảng, báo đòn, đánh, trúng đòn, bị giữ bởi luồng Tether, tê liệt, chết. Đổi động tác phải nối mượt, đổi hướng có trễ ở đuôi.
- Nhịp từng con lệch nhau để cả đàn không vỗ cùng lúc.
- File bộ phận kèm bảng khớp (tên, điểm xoay, thứ tự vẽ, bộ phận cha) dạng JSON để sau này đem sang Unity dùng lại.
- Thứ tự: Driftmoth trước làm mẫu quy trình, vì gặp nhiều nhất. Clip Driftmoth gửi GDM và Lead gật rồi làm Scrapmaw, sau đó ba con còn lại.
- Vẽ được 30 con một lúc mà không tụt khung hình. Hình thêm vào phải giữ bộ nhớ không cao hơn bản 130 (395 MB đêm): thay các tấm trạng thái cũ bằng bộ phận, không để cả hai.
- Vùng trúng đạn và va chạm không đổi theo hình.

## Ai làm

| Việc | Ai | Bản |
|---|---|---|
| GD-147 | Tech Lead giao Dev giữ Cinder | 131, chặn phát hành |
| GD-148 | gd-combat, rồi Dev | 132 |
| GD-149 | Art Lead cắt lớp, Dev 1 dựng bộ khớp chung | 132 |

Luật máy theo `dot55-ban-131.md`.
