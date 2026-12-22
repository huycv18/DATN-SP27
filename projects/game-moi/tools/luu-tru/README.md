# Sim đã lưu trữ (2026-12-23, đợt 14)

Ba sim này tính theo luật đã gỡ. Kết quả hết hiệu lực theo P-GDM-06, không trích làm bằng chứng cân bằng. Giữ lại để tra vì sao số cũ ra như vậy và để dùng lại khung chạy (RNG có seed, bảng kết quả).

| Sim | Luật cũ nó dựa vào | Vì sao không còn đúng |
|---|---|---|
| `sim-chuyen.mjs`, `tham-so/chuyen.json`, `ket-qua/sim-chuyen.md` | Túi đo bằng Khối, phạt tải, Sơ cứu, kéo về cửa khí, node nhặt theo giây | Cargo tính kg, node đập nhiều nhát, đường về là Recovery Corridor hoặc Recall Beacon, co-op chia Oxy |
| `sim-ca-cang.mjs`, `tham-so/ca-cang.json`, `ket-qua/sim-ca-cang.md` | Danh mục bán, thùng, bơm khí, đơn đặt trước, khung ca kiểu Dave | Menu và Fabricator làm từng món, tàu chọn theo menu, 7 hoạt động |
| `sim-combat.mjs`, `tham-so/combat.json`, `ket-qua/sim-combat.md` | Lao từ, súng lưới, mê bằng đạn, xua boss | Plasma Tether bắt bằng tracking, Stasis Gun, boss một cách thắng |

- Không chạy trong `selftest.mjs`. Không bảo đảm chạy được: chúng đọc khối số trong GDD (NODE, ITEM, CGOTHUNG, bảng a theo dải) mà GDD mới không còn.
- `doc-khoi.mjs` là phần đọc khối tách từ `lib.mjs`.
- Selftest bỏ 21 phép đi kèm: 4 của sim chuyến, 10 của sim giờ giao thương, 6 của sim combat, 1 của hàm đọc hệ số dải.
