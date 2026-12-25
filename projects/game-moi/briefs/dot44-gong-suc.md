# Đợt 44: camera gồng sức khi kéo Tether (GD-131, 2026-12-26)

Lead: "khi bắn trúng và kéo thì cho phóng cam dần để tạo hiệu ứng gồng sức nhé". Chỉ là hình, không đổi thời gian bắt, tầm, Oxy hay tỉ lệ. Người làm: Dev 5, vào bản 116. Số dưới là PROTOTYPE, chỉnh theo cảm giác.

| Lúc | Camera |
|---|---|
| Tia trúng con vật | Nhích vào 2% trong 0,08 giây, như bị giật dây |
| Đang kéo | Phóng dần theo tiến độ bắt: đầu chậm, càng gần xong càng nhanh, hết mức là gần hơn 14%. Tâm nhìn dời dần tới 35% quãng từ người chơi tới con vật |
| 30% cuối | Rung nhẹ tăng dần, tối đa 2 px |
| Con vật giằng ra (đang tuột) | Dừng phóng, lắc theo hướng con vật kéo |
| Bắt được | Đẩy vào thêm 3% trong 0,06 giây rồi bung về mức thường trong 0,35 giây |
| Tuột mất, hay thả nút | Về mức thường trong 0,3 giây |

Ràng buộc:
- Chuột ngắm phải khớp với camera đang phóng, không lệch điểm ngắm.
- Con vật, người chơi và vòng tiến độ luôn trong khung. Có con khác đang lao vào ở mép màn thì phóng tối đa 7%.
- Tắt rung màn trong Cài đặt thì bỏ rung và lắc, phóng còn một nửa.
- Người chơi dùng tư thế gồng có sẵn của nhân vật nếu có. Không làm hoạt ảnh mới trong đợt này.
- Không làm khung hình nào chậm hơn 1 ms so với lúc không kéo.
- Co-op: chỉ màn của người đang kéo phóng.

Xong khi: có phép kiểm cho đường phóng (bắt đầu 0, hết mức 14%, về đúng 0 sau khi thả) và một chuỗi 5 ảnh từ lúc trúng tới lúc bắt được.
