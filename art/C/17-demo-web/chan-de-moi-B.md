# Chân đế mới của ba hòm (ART-58, nhóm B)

Đơn vị u. Số cũ trước, số mới sau. Dài theo trục x, rộng theo trục z, đo trên hình. Cao lấy từ `ti-le-do-vat.md`, số cũ suy theo cùng hệ số. Vị trí đọc từ `greybox-map.json`, tâm không đổi.

| Mã | Phòng | Tâm x | Tâm z | Ngang trên màn | Dài x | Rộng z | Cao |
|---|---|---|---|---|---|---|---|
| SLV-104 Hòm kỹ thuật vỡ | Vành đai ngoài | rải theo chunk | rải theo chunk | 1 -> 0,8 | 0,62 -> 0,5 | 0,62 -> 0,5 | 0,69 -> 0,55 |
| SLV-111 Hòm kỹ thuật Seed | C2, BOX-C2 | 37 | 9,5 | 1,08 -> 0,75 | 1,04 -> 0,72 | 0,49 -> 0,34 | 0,72 -> 0,5 |
| SLV-111 Hòm kỹ thuật Seed | C3, BOX-C3 | 22 | 21,5 | 1,08 -> 0,75 | 1,04 -> 0,72 | 0,49 -> 0,34 | 0,72 -> 0,5 |
| SLV-111 Hòm kỹ thuật Seed | C5, BOX-C5 | 38 | 14,5 | 1,08 -> 0,75 | 1,04 -> 0,72 | 0,49 -> 0,34 | 0,72 -> 0,5 |
| SLV-112 Kho Seed gia cố | C6, BOX-C6 | 54,9 | 3,9 | 1,7 -> 1,1 | 1,36 -> 0,88 | 1,04 -> 0,67 | 1,16 -> 0,75 |
| SLV-111 Hòm kỹ thuật Seed | C7, BOX-C7 | 62 | 21 | 1,08 -> 0,75 | 1,04 -> 0,72 | 0,49 -> 0,34 | 0,72 -> 0,5 |

- Cả ba hòm không chắn đường: Node và Container đều có `Collides: false`. Sửa chân đế chỉ cần khi vẽ khối hoặc đặt hòm sát vách.
- `base` trong `khai-bao-B.json` giữ 0,8 x 0,8. Bản web phóng hình bằng Size của Node (0,8 cho mọi loại) chia `base`, nên đổi `base` theo chân đế mới thì hòm lại to ra: SLV-104 thành 1,28 u, SLV-111 thành 0,83 u, SLV-112 thành 1 u.
