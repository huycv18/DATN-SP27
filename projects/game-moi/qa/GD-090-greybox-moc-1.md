# GD-090: nghiệm thu greybox web mốc 1

QA: gd-qa, 2026-12-23, 06:41 đến 06:50. Bản chấm: http://127.0.0.1:8797/greybox-web/, `LayoutHash` bf62a66f, `LayoutVersion` 2. Dev đang sửa song song mốc 2 và 3.

## Kết luận

**Mốc 1: ĐẠT.** Đủ để Lead và người thử bay. Không có lỗi chặn. Kết luận này không gồm độ mượt và cảm giác tay (xem mục Chưa kiểm).

## Cách chơi thử

Pane trình duyệt chạy ẩn (khoảng 2 khung hình mỗi giây), nên tôi dừng vòng thời gian thật (`ctx.debug.paused`) và tự đẩy từng bước 1/50 giây của chính bản đang chạy, điều khiển bằng sự kiện phím và một bộ lái tự động tìm đường. Một số phép đặt người chơi bằng dịch chuyển thử (`player:teleport`). Vật lý, luật, hazard, file số đo và phần vẽ là của bản chạy. Người chưa bay bằng tay.

## Các chuyến trọn

| Chuyến | Đường | Thời lượng từ lúc rời Corridor (s) | Oxy còn | Kết quả |
|---|---|---|---|---|
| Ra cửa khí, lấy 6 node, tới cuối khu Xa, bấm B, về Corridor | Corridor | 76,4 | 241,6 | Thoát, 10,13 kg |
| Tới Beacon G-M04, thả F ở giây thứ 4, giữ lại đủ 5 giây | Recall | 45,5 | 260,4 | Thoát |
| Bay tới khu Xa rồi đứng yên | Hết Oxy | 306 | 0 | Thất bại, nhấn E và bay đều không còn tác dụng |
| Gom node gần nhất (bộ lái đứng lại ở G-X03) rồi về | Corridor | 203,5 | 114,5 | Thoát, 21,71 kg |

## Mục 10, mốc 1

| Việc | Kết quả | Bằng chứng |
|---|---|---|
| 1. Map dự phòng | ĐẠT | `?xem=map`: đủ 12 chunk đúng bảng 6.1, Cinder ở trên, trạm dưới trái |
| 2. Bay, Phanh, Dash | ĐẠT | Đạt 6 u/s sau 0,34 s. Thả phím trôi 1,50 u (0,5 s), Phanh 0,50 u. Đủ 4 Oxy hoặc ít hơn không Dash, 4,05 thì Dash |
| 3. Va chạm | ĐẠT | 8 điểm x 60 s phím ngẫu nhiên, 513 lần Dash, hazard tắt: độ lún lớn nhất 0, không lần nào ra ngoài map |
| 4. Oxy, thất bại, làm lại | ĐẠT | Đứng yên 10 s mất 10. Hết Oxy sau 329,96 s. Cảnh báo ở 165, 247,5, 297 s. R làm chuyến mới |
| 5. Corridor, Beacon | ĐẠT | Đầu chuyến không có nút về, ra rồi quay lại mới có. Thả F ở 4 s thì hủy, giữ lại đủ 5 s mới xong. Ra quá 2,5 u thì hủy (đo 2,57) |
| 6. Ba hazard | ĐẠT | Bảng dưới |
| 7. Node, Driftlife, Cache | ĐẠT | 24 node, 7 nhóm, 1 Cache. Cache hồi 60, ghi vào `cachesUsed` |
| 8. Năm lớp và bóng | ĐẠT | Cùng chuỗi phím, lớp L0, L2, L3, L4 bật và tắt: dừng cùng tọa độ (39,5999 ; 24,4537), cùng Oxy. Số bóng d = 2 và 4,5 kiểm bằng `nen.test.mjs` (34 đạt), không đo bằng mắt |
| 9. Công cụ, bản đồ, số đo | ĐẠT | World Map 10 s mất 10 Oxy. Bay +X thì mũi tên Minimap chỉ lên phải. Sương mở theo đường đã bay. F1, F2, F3, F7, F8, H chạy |

Bộ test: lúc 06:44 `cinder.test.mjs` rớt 2 phép (file đang được ghi), chạy lại 06:45 đạt cả 177 phép.

## H01, H02, H03

| Phép đo | H01 | H02 | H03 |
|---|---|---|---|
| Báo trước thấy được | Vệt bụi trước mảnh, mũi tên ở mép màn | Dải vàng nhấp nháy, tia lửa trắng nhỏ, 1 s | Cụm hơi trắng ở miệng luồng, 1 s |
| Nhịp đo | Trôi liên tục 2 u/s | Nghỉ 2,5, báo 1, phóng 1,5 (chu kỳ 5,000 qua 25 chu kỳ) | Nghỉ 2, báo 1, thổi 3 (chu kỳ 6,000 qua 21 chu kỳ) |
| Né được | Lệch 1,5 u: 0 lần trúng | Chờ hết nhịp phóng rồi bay qua: 0 lần trúng | Ở ngoài dải thì không bị đẩy |
| Trừ Oxy | Đứng yên, lệch 0 đến 1,35 u: đúng 1 lần, 8 | Đứng trong tia: 12 mỗi lần phóng | 0 |
| Hất, đẩy | Văng 0,67 u | Choáng | Đứng yên trôi 4 u/s, bay ngược còn 2 u/s lùi, bay xuôi tới 10 u/s |

## Đối chiếu số

| Số | Mô tả | Bản chạy |
|---|---|---|
| Tốc độ tối đa | 6 u/s | 6 |
| Oxy, hao nền | 330, 1 mỗi giây | 330, 1 |
| Dash | 15 u/s, 0,22 s, khoảng 3,3 u, 4 Oxy, hồi 1,2 s | 15, 0,22, 3,30 u (cả đà trôi 4,8 u), 4, 1,2 |
| Bình Oxy | 1,5 s, hồi 40 | 100 lên 138,5 sau 1,5 s (trừ hao nền) |
| Recall | Giữ 5 s, Oxy vẫn hao | 5 s, mất 4,98 |
| Bảng số trong bộ nhớ | Mục 4 và 5 | Khớp |

## File số đo và mục 11

Đủ mọi trường ở 7.2, thêm `params` và `inputs`. Tên file mẫu `chuyen-QA1-01-v2-bf62a66f.json`, khoảng 22 KB.

| Câu hỏi mục 11 | Lấy từ file | Thiếu gì |
|---|---|---|
| Chỉ hướng trạm (TH-LOST-1) | Không có | Bấm H không được ghi, câu trả lời cũng không. Người quan sát phải ghi tay mã người thử, số chuyến, góc sai |
| Quãng về chia quãng ngắn nhất | `returnDistanceU`, `returnShortestU` | Null nếu người thử quên bấm B. Phải nhắc bấm B |
| Lạc, va, kẹt, đi ngang hazard | `lostEpisodes`, `collisions`, `stuckCount`, `hazardPasses` | Đủ |
| Thời lượng, quãng trống, khu Xa | `durationSec`, `longestEmptySec`, `zoneSeconds.Far` | Đủ |
| Thất bại theo cách chơi | `endReason`, `playStyle` | Đủ. Bỏ chuyến `quit` khi tính |
| Có thấy chunk không | Không có | Hỏi miệng |

Danh sách chuyến mất khi tải lại trang. Chưa thử nút tải file (không tải file về máy), chỉ kiểm nội dung trong bộ nhớ.

## Ba điều khó chịu nhất khi bay

Nhận xét của máy, không tính vào điểm đạt.

1. Không có tiếng nào. Cảnh báo Oxy, báo trước hazard và Dash thiếu Oxy chỉ bằng hình. README đã khai với Oxy, mô tả 4.1 và 4.2 vẫn ghi có tiếng.
2. Dash xuyên H02 vẫn dính nếu bấm sớm. Xuất phát x 49 (cách vùng hại khoảng 1,85 u) thì trúng, từ x 49,6 trở vào thì qua. Bất tử 0,2 s chỉ phủ 3 u đầu cú Dash. Người chơi dễ nghĩ Dash bị hỏng.
3. Mũi tên H01 có thể tới muộn khi bay ngược chiều mảnh. Suy từ code `drawEdgeArrow`: chỉ tính chuyển động của mảnh, không tính camera đang lao tới (tổng 8 u/s). Đứng yên thì mũi tên hiện đúng, ca bay đối đầu tôi chưa đo.

## Ghi chú, không chặn

- 25 ảnh trong `anh/bang-anh.json` trả 404 (thư mục `anh/` chưa có ảnh). Hiện khối thay thế, không hỏng gì.
- README ghi H "đang chờ Dev 1", thực tế H đã dừng game.
- Trên `?xem=map` các vách dài chạy đúng ranh chunk, thành lưới dễ nhận. Nên chú ý ở câu "Có thấy chunk không".
- Rủi ro cho mục 11, chưa phải kết luận: bộ lái gom 15 node, 21,7 kg, về trạm sau 3,4 phút còn 114 Oxy. Mốc 4 đến 6 phút và thất bại 15% đến 40% khi chơi tham có thể không đạt. Người thật bay chậm hơn bộ lái, chờ số đo.

## Chưa kiểm

- Độ mượt, khung hình, cảm giác tay, ngắm bằng chuột.
- Phím thật từ bàn phím, trình duyệt ngoài (Chrome, Edge) ở cửa sổ 16:9.
- Nút tải file và "Xuất số đã đổi".
- Mốc 2 (Cinder, kéo buồng) và mốc 3 (seed): ngoài phạm vi.
