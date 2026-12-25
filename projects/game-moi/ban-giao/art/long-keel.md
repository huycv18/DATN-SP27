# Lòng The Keel (ART-78)

Cảnh riêng `KEEL`, chỉ có nhóm Sàn, 12 ô, 72 px mỗi u. File: `file-craft/PhotoCraft/canh/KEEL.pcraft`, hình xuất ở `greybox-web/anh/canh/KEEL/`. Ảnh trong game: `art/C/25-long-keel/`.

Hình đã cắt đúng vùng lòng tàu (`catThan` ở `render/ngach.mjs`). Hai miệng lạch là mép tôn rách có bóng mờ, nên không cắt lại bằng đường viền.

## Nối

Hai chỗ, đều ở `render/render.mjs`. Bản nối thử chạy được: `art/C/20-boi-canh/noi_keel.mjs`, hai cặp đoạn cũ và mới.

1. Có cảnh `KEEL` thì không gọi `ngach.san`, vì ô vân `keel:floor` sẽ đè lên cảnh. Nóc `keel:roof` giữ nguyên.
2. `vungSang` thêm phần cho dòng `KEEL`: trong lòng tàu, tính theo khoảng cách ngang từ camera tới trục tàu, 24 u là 0, 14 u là 1. Nhờ vậy ở miệng lạch ánh sáng đổi dần.

## Ánh sáng

| Dòng | Bảng | Chỗ (x; z) | Việc |
|---|---|---|---|
| `KEEL` | SceneLight | 230; 34 | Nền 0,68, bớt tím so với vùng ngoài |
| `keel-giua` | LightSource | 229,4; 36 | Nguồn chính ở chỗ rộng nhất |
| `keel-den-bac` | LightSource | 230,7; 45,7 | Đèn lồng phía lạch bắc |
| `keel-den-nam` | LightSource | 231; 21,4 | Đèn lồng phía lạch nam |

## Va chạm

Không có gì trong cảnh cần va chạm. Dải giữa 6,8 u mỗi bên trục tàu sườn nằm sát sàn. Sườn dày dần rồi cong lên ở ngoài dải đó.
