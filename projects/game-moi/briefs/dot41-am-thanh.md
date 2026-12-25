game-moi

# Đợt 41: SFX và lồng tiếng (2026-12-25)

Lead: "Triển khai SFX nào tôi muốn game có lồng tiếng". Thay ý "chưa cần âm thanh" trước đây. Nhạc nền chưa mở, chỉ SFX, âm nền (Ambience) và giọng.

## Hướng âm chung

- Không gian bị bịt kín trong mũ: tiếng ngoài trời đục, thiếu dải cao, nghe qua thân người và bộ đồ. Trong trạm thì ấm, gần, đủ dải.
- Cơ khí cũ, chắc, có trọng lượng. Đồ của người chơi ngắn, gọn. Driftlife mềm, hữu cơ. Điện và plasma là tiếng xẹt mảnh.
- Tiếng báo nguy tách hẳn: chỉ bíp Oxy và đòn sắp ra được dùng cao độ sáng. Không tiếng nào chói hay giật mình.
- Âm lặp nhiều lần (khoan, nhặt, bấm nút) có 3 biến thể, đổi cao độ ngẫu nhiên trong 4%.
- Tự tạo hoàn toàn bằng script, không lấy mẫu của ai, để sạch bản quyền. Không tải file ngoài.

## GD-127: SFX

Nguồn tên và sự kiện: `gdd/sheet/AUDIO ASSETS LIST.tsv`, chỉ hàng MVP, loại SFX, UI, Ambience.

| Đợt | Nội dung | Điều kiện |
|---|---|---|
| 1 | 18 âm mẫu: SFX_Thrust_Loop, SFX_Brake, SFX_Dash, SFX_Oxy_Beep, SFX_Player_Hit, SFX_Mine_Drill, SFX_Mine_Break, SFX_Pickup, SFX_Tether_Fire, SFX_Tether_Hold_Loop, SFX_Capture_Success, SFX_Stasis_Fire, SFX_Rifle_Fire, SFX_Ship_Dock, SFX_UI_Click, AMB_Station_Hum, AMB_Helmet_Breath, AMB_Void_Outer | Làm ngay |
| 2 | Phần còn lại của MVP, trừ âm chỉ có trong co-op | Lead nghe đợt 1 và gật |

Ra:
1. `tools/am-thanh/tao.py` (numpy, scipy), mỗi âm một hàm, chạy lại ra đúng file cũ (hạt giống cố định).
2. `am-thanh/goc/<Tên>.wav`, 48 kHz, 16 bit, mono, âm nền thì stereo. Đây là bản giao cho Unity.
3. Bản web nén nhẹ ở `greybox-web/am-thanh/`, cả bộ MVP dưới 4 MB.
4. Trang nghe thử một file HTML ở `ban-chay/nghe-thu-sfx.html`, mở không cần mạng: mỗi âm một nút, ghi tên tiếng Việt, lúc nào phát, và hai nút Được, Sửa lại. Có nút chép danh sách góp ý.
5. `greybox-web/src/am-thanh/`: bộ phát nghe các sự kiện sẵn có, bốn mức âm lượng theo `strings.tsv` (chung, nhạc, hiệu ứng, cảnh báo) cộng Giọng nói, tối đa 24 tiếng cùng lúc, giọng nói thì hạ tiếng khác 6 dB. Chỉ mở sau lần bấm đầu tiên của người chơi. Có test.

Kiểm bằng máy: không vỡ (đỉnh dưới -1 dBFS), độ to đều theo nhóm (lệch dưới 2 dB), âm lặp nối không lộ mối, không khoảng lặng đầu file quá 10 ms. Máy không nghe được hay dở, phần đó Lead nghe.

## GD-128: lồng tiếng

- Chương 1 có 17 câu, 5 giọng: Trạm Ember, Ingrid, Linh, Tikko, Bram. Mã câu là tên file: `VO_ING_01.wav`.
- Tổ Ember (Việt, Niamh...) vẫn không có lời thoại, theo luật đang có. Chỉ thêm tiếng thở, gắng sức, đau, không thành lời.
- gd-story soạn `ban-giao/long-tieng/kich-ban-thu.md`: từng câu, giọng, tuổi, cảm xúc, chỗ nhấn, tình huống, độ dài đích. Kèm tối đa 25 câu ngắn trong lúc chơi (Trạm Ember báo Oxy, Tikko nhận hàng, Ingrid giục...), nhãn PROPOSED, chờ Lead đọc.
- Câu chưa có file giọng thì hiện chữ như bây giờ. Chữ luôn hiện kể cả khi có giọng.
- Giọng qua sóng (Trạm Ember, Bram, lời gọi của Linh) lọc kiểu bộ đàm khi xử lý, người thu đọc bình thường.
- Nguồn giọng (nhóm tự thu, hay AI) chờ Lead quyết.
