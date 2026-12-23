# Đợt 17 game-moi: danh sách object nền và map cho Art Lead (GD-093)

Lead, 2026-12-23: "tôi cần dựng Background bối cảnh và Map vì thế cần xác định Gray box có thể đẹp kha khá. có đủ được object khác trước mắt chưa cần sinh vật sống. Hãy lên list Object và bàn giao cho Art Lead sản xuất".
Vai làm: gd-world. Người nhận: Art Lead. Quy cách nạp hình vào bản web: Tech Lead.

## Mục tiêu
Art Lead đọc một file là giao vẽ được ngay: vẽ món gì, cỡ bao nhiêu, mấy hình, món nào trước. Đủ các món đợt 1 thì greybox web hết khối xám, nhìn ra bãi vỡ của tàu mẹ.

## Phạm vi
- Có: nền trời, L0, L2, L3, L4, vật cản L1, vỏ trạm Ember nhìn từ ngoài, Ember Mooring, Recovery Corridor, Rạn vụn, vỏ và lối vào Cinder, node khai thác, container và vật nhặt đặt trên map, Recall Beacon, Oxygen Cache, 3 hazard. Nội thất Station Cinder (mốc 2) tách riêng thành đợt sau.
- Không: Driftlife, Scrapmaw, sinh vật cảnh, NPC, người chơi, icon, UI, minimap, VFX trúng đòn, nội thất Ember, mọi thứ Sau MVP.

## Đọc trước
- `ban-giao/greybox-web/mo-ta-greybox-web.md` mục 2.2 đến 2.4, 3, 5, 6, 9 và `greybox-map.json`
- `gdd/he-thong/map.md` mục 2.1, 2.3, 2.5, 2.10.1, 6.4, 6.5, 7. `gdd/he-thong/do-sau-thi-giac.md` mục 3, 4, 5, 7
- `gdd/sheet/Assets.tsv` (dòng 46 đến 71, 99), `gdd/sheet/Salvage.tsv`
- `../../art/production/BACKLOG.md`, `../../art/projects/the-novent/style-guide.md` (chỉ đọc)

## Ghi vào (chỉ một file)
`ban-giao/art/object-nen-va-map.md`

## File phải có
1. Tóm tắt nửa trang: tổng số món, tổng số hình phải vẽ, đợt 1 gồm gì, nhìn ra kết quả gì.
2. Quy cách chung: camera, tỉ lệ px mỗi u, hướng sáng, điểm neo, lớp và trần độ sáng, sprite không kèm bóng và viền. Lấy từ tài liệu có sẵn, ghi nguồn. Chỗ chưa có luật ghi TBD.
3. Bảng object, mỗi dòng một món: mã `ENV-##`, tên, lớp, cỡ thật (u: rộng x sâu x cao), cỡ hình gần đúng (px ở 1080p), số hình, trạng thái cần vẽ, số lần xuất hiện trên map dự phòng, va chạm, một câu tả hình, dòng Assets tương ứng, mã ART đang giữ nếu có, đợt.
4. Chia đợt: 1 là ít hình nhất mà map nhìn trọn, 2 là các món còn lại của Vành đai ngoài, 3 là Station Cinder. Trong mỗi đợt xếp theo thứ tự vẽ.
5. Bảng dùng lại: hình nào lật, phóng, đổi tint để thành món khác. Nhóm chỉ có một artist, nên bớt được hình nào thì bớt.
6. Chưa chốt và câu hỏi.

## Điểm phải giải
- Vật cản trong JSON là hộp và trụ với nhiều cỡ, nhiều `RotationDeg`. Sprite 2D không xoay tự do được. Đếm bằng script trên JSON: có bao nhiêu tổ hợp cỡ và góc, gom thành bao nhiêu hình, hình nào phủ vật nào, sai lệch lớn nhất giữa mép hình và collider. Kèm bảng gán từng vật cản về mã ENV. Nếu phải nắn cỡ hay góc trong JSON thì chỉ đề xuất, không sửa.
- L0, L2, L3, L4 không có tọa độ trong JSON, tính số lần xuất hiện từ độ phủ.
- Vật lớn (vỏ Ember, Rạn vụn, vỏ Cinder, vành tàu mẹ) phải ghép từ mảnh lặp, không vẽ một tranh.

## Tiêu chí hoàn thành
- Mọi loại khối ở mục 3 của mô tả greybox có đúng một món ENV, trừ những thứ ngoài phạm vi. Mọi vật cản trong map dự phòng gán được về một món.
- Số đếm do script in ra, script để ở scratchpad, dán lệnh và kết quả vào báo cáo.
- Không trùng việc: món nào ART đang giữ (ART-03, ART-10, ART-13...) ghi rõ là mở rộng hay giữ nguyên.

## Giới hạn
- Không đổi luật, số, JSON, GDD, config, TSV. Không sửa gì trong `art/` và `greybox-web/`. Không đụng Google Sheet. Không commit, không push. Lệch hay thiếu thì ghi vào báo cáo.
- Không bịa thời gian vẽ.
- Tiếng Việt có dấu, kết luận trước, câu ngắn, không emoji, không gạch dài, không dấu chấm phẩy trong lời văn.
- Máy không có node: `ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" <script>` trong Git Bash, sau `cd "$(git rev-parse --show-toplevel)/projects/game-moi"`, dùng đường dẫn tương đối.

## Báo cáo
`## Báo cáo cho GDM`, dưới 40 dòng: tổng số món và hình theo đợt, kết quả script, chỗ tự thiết kế, chỗ mâu thuẫn, điều cần quyết.
