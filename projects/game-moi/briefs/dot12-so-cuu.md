game-moi - Đợt 12: Sơ cứu thay Chia Oxy làm cách cứu người Ngạt (Lead chốt 2026-12-20)

## Mục tiêu

Luật Sơ cứu đã được sửa thẳng trên Sheet, Lead chốt kéo về repo làm luật chính (`DECISIONS.md` mục "2026-12-20 - Sơ cứu thay Chia Oxy"). 8 TSV đã được GDM gộp từ Sheet. Mỗi vai lan luật sang file của mình cho hết luật cũ (giữ V Chia Oxy để cứu, đồng hồ Ngạt dừng, đủ 30 Oxy thì thoát Ngạt).

Nguồn chuẩn là nguyên văn trên Sheet, đã nằm trong repo ở:
- `gdd/sheet/Player.tsv`: Controls Scheme (phím F, V), Kĩ năng đặc biệt (Sơ cứu, Chia Oxy), Attribute (miễn sát thương sau Sơ cứu), Skills (Được cứu, co-op)
- `gdd/sheet/MVP Criteria Checklist.tsv` hàng Sơ cứu (tiêu chí kiểm), `Tutorials.tsv` hàng 34 Sơ cứu bạn, `Event Tracking.tsv` sự kiện player_first_aid_start, player_first_aid_end, `WIREFRAME.tsv` HUD bay và Ngạt, `CORE LOOP.tsv`, `Assets.tsv`, `AUDIO ASSETS LIST.tsv`

## Phân việc

| Vai | File | Việc |
|---|---|---|
| gd-character | `gdd/he-thong/nguoi-choi.md`, `ho-so-nhan-vat.md` | Viết luật Sơ cứu vào mục Ngạt và Được cứu (luật 4 quanh dòng 105, bảng trạng thái dòng 122, bảng tham số dòng 309 "Oxy tối thiểu để thoát ngạt 30"), phím F (Sơ cứu thắng Kích Recall, dưới 60 Oxy rơi về Kích Recall), V chỉ cho đồng đội còn tỉnh. Bảng tham số: thời gian giữ 3 giây, ngưỡng người cứu 60 Oxy, tầm 1,5 u, tỉ lệ chia nửa. Clip "Chia Oxy và Sơ cứu dùng chung clip" ở mục 7 nếu có danh sách clip |
| gd-ux | `gdd/he-thong/ux-ui.md` | UI-34 Ngạt ("chờ đồng đội sơ cứu"), khung mẫu dòng "cần 30 để thoát ngạt", HUD bay thêm sơ cứu, tutorial T34 theo Tutorials.tsv hàng 34 (Sơ cứu bạn, từ 60 Oxy, chữ gợi ý {first_aid}), bảng phím F, lời nhắc thao tác Sơ cứu, mục strings |
| gd-tech | `gdd/he-thong/ky-thuat.md`, `tools/sim-chuyen.mjs` và tham số `tools/tham-so/chuyen.json` | Bảng sự kiện thêm player_first_aid_start, player_first_aid_end như Event Tracking.tsv, player_oxy_share đổi mô tả. Sim: được cứu thì Oxy người Ngạt bằng nửa Oxy người cứu (thay `oxyThoatNgat` 30), ghi giả định Oxy người cứu. Chạy lại sim chuyến, báo số đổi so với trước (thời lượng, tỉ lệ bị kéo về). Đồng bộ ky-thuat luật đồng bộ mạng nếu có dòng về Chia Oxy cứu người (host nhận Sơ cứu) |

GDM đã sửa: `00-khung-game.md` C6, `so-hien-hanh.md` dòng Ngạt.

## Tiêu chí hoàn thành

- `grep -n "30 Oxy\|đồng hồ Ngạt dừng\|Chia Oxy để cứu\|cần 30 để thoát"` trong file của vai chỉ còn ở dòng lịch sử.
- Mọi số Sơ cứu khớp nguyên văn Player.tsv: F, 3 giây, 1,5 u, từ 60 Oxy, nửa Oxy, hủy khi thả phím, rời tầm, trúng đòn, Lướt.
- Không đổi số khác có nguồn. Không đổi luật đợt 11.
- `node projects/game-moi/tools/validate-gdd.mjs` 0 lỗi, `selftest.mjs` đạt (gd-tech chạy cả sim).
- Dòng lịch sử cuối file: 2026-12-20, "Đợt 12 Sơ cứu (Lead chốt)".
- Trả `## Báo cáo cho GDM` ngắn.

## Giới hạn

Không sửa TSV (GDM đã gộp từ Sheet). Không sửa file vai khác. Văn phong Lead: không emoji, không gạch dài, không dấu chấm phẩy.
