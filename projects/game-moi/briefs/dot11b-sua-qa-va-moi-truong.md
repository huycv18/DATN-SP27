game-moi - Đợt 11b: sửa lỗi QA đợt 11 và đưa môi trường đa dạng, nén thị giác lớp sâu vào GDD

## Mục tiêu

Hai việc gộp một lượt cho mỗi vai:
1. Sửa lỗi gd-qa trả lại ở `production/reports/2026-12-20-qa-dot11.md` (L1 tới L11) thuộc file của vai.
2. Lead 2026-12-20 thêm hướng (`DECISIONS.md` mục 2026-12-20, đoạn "Lead xem ảnh v5"): môi trường đa dạng (thiên thạch to nhỏ ở mọi lớp, sinh vật cảnh ở lớp 0 và lớp 2 tới 4) và lớp dưới không được nổi quá. Nguồn chuẩn: `demo-gameplay/de-xuat-he-thong-lop-sau.md` mục 2c, 2d.

Quyết định GDM đã ghi ở `log-gdm-tu-quyet.md` dòng 122 tới 125: vòng tầm bay r 0,4 u. Dấu nguồn đòn giữ, MVP, nhãn (G). Hướng hàng cảng chưa chốt, chờ Lead.

## Phân việc

| Vai | Lỗi QA | Việc mới |
|---|---|---|
| gd-tech `ky-thuat.md` | L3 (luật 43 ghi "chưa chốt hướng hàng cảng, hai phương án" như dòng log 124, giữ phép tính cả hai), L11 (ghi rõ lề dọc là tổng hai phía) | Mục 2.8: thêm bảng trần nén thị giác theo lớp (nhòe, bão hòa, tương phản, đèn, nét, tốc độ trôi, nhấp nháy) và cách làm Unity (shader hoặc post theo lớp: blur, saturation, contrast). Cổng đo ảnh: `demo-gameplay/do-do-noi-lop.py`, trần 20% và 22%, gd-tech ghi việc chuyển cổng sang build. Sinh vật cảnh: sprite Driftlife tô bóng, không collider, không AI, chỉ trôi theo đường |
| gd-world `map.md`, `Zone.tsv` | L10 (dung sai không đưa lớp 2 dưới 25%) | Thiên thạch lớp 1: vật cản 1 tới 4 u và mỏ khoáng (khớp điểm neo thiên thạch khoáng sẵn có, không đổi luật sinh mảnh, không đổi khe hở 3 u). Lớp 2 tới 4: tỉ lệ xác tàu, thiên thạch, khoảng trống sinh vật cảnh theo dải. Kit thiên thạch (cỡ, số mảnh, tái dùng). Mật độ sinh vật cảnh theo lớp |
| gd-combat `combat-driftlife.md` | (L4 đã quyết: đổi nhãn [GIẢ ĐỊNH] của dấu nguồn đòn thành (G) log 123) | Sinh vật cảnh: không đánh được, không bắt được, không chặn đạn, không có báo trước, không dùng màu xanh ngọc Driftlife, ghi cách người chơi phân biệt với Driftlife lớp 1 |
| gd-ux `ux-ui.md`, `WIREFRAME.tsv` | L1 (bỏ "hình thoi xoay", vùng nhìn là hình chữ nhật xoay 45 độ), L2 (luật 5 giờ giao thương còn số camera cũ), L3 (câu "chọn đường chéo" thành "chưa chốt, hai phương án", câu hỏi 11 giữ mở), L5 (bỏ dấu chấm phẩy dòng 222) | Không thêm UI cho sinh vật cảnh. Ghi luật: UI thế giới không bao giờ trỏ vào sinh vật cảnh hay thiên thạch lớp sâu |
| gd-character `nguoi-choi.md`, `Player.tsv` | L1 (bỏ "hình thoi xoay" dòng 381, 509), L6 (357 px thành 356 px), L7 (vòng 0,4 u ghi đã chốt (G) log 122), L8 (sửa câu "không vòng dưới chân" dòng 76, 566 cho khỏi lẫn với vòng tầm bay) | Không |
| gd-quan `tram-va-cang.md` | L3 (câu hướng hàng thành "chưa chốt, hai phương án"), L9 (câu "vẽ sau người chơi" dòng 313 đọc đúng theo luật 37) | Ngoài cảng: lớp trang trí có thể có thiên thạch và sinh vật cảnh, cùng trần nén thị giác |

## Tiêu chí hoàn thành

- Mỗi lỗi QA của vai có dòng sửa, kiểm lại bằng grep chỗ QA chỉ.
- Không đổi số có nguồn. Số mới ghi phép tính hoặc ghi ước.
- `node projects/game-moi/tools/validate-gdd.mjs` 0 lỗi.
- Dòng lịch sử cuối file: 2026-12-20, "Đợt 11b sửa QA và môi trường đa dạng".
- Trả `## Báo cáo cho GDM` ngắn.

## Giới hạn

Không sửa file vai khác. Không dán Sheet. Văn phong Lead: không emoji, không gạch dài, không dấu chấm phẩy.
