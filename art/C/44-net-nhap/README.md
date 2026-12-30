# Nét còn giống bản nháp (GD-210)

Tờ trình Lead: `to-net-nhap.png`, mười chỗ, mỗi chỗ có ảnh trong game, dùng để làm gì và đề xuất. Chưa đổi gì trong game.

- Vòng dưới chân và vùng báo đòn: Lead từng bảo giữ (GD-157, 2026-12-29), nên ở đây chỉ đề xuất vẽ lại, không bỏ.
- Ảnh "Vẽ thử" ở mục 1, 2, 3 chạy trong game thật: `thu-net-moi.mjs` thay vài dòng lúc gửi file cho trình duyệt, code trên đĩa không đổi. Dev đọc để lấy cách vẽ.
- Chưa chụp được, cùng họ: vòng choáng nét đứt quanh người (`render.mjs`, đề xuất tia điện nhỏ quanh thân), vòng quanh mảnh lao (`hazard.mjs`, đề xuất bỏ vì mảnh đã có vệt bụi), vòng đích của lời chỉ dẫn (`chi-dan.mjs`, thay bằng `43-chi-duong/chi-dich`).
- Không đụng: vòng đáp và vạch trên sàn bến, vì đó là tranh vẽ có nét mực.

## Vẽ kỹ (Lead duyệt cả mười mục và dấu chỉ hướng, 2026-12-30)

### Nhóm 1, `xuat/`, tờ soi `to-nhom-1.png`

| File | Cỡ | Cách đặt |
|---|---|---|
| `vong-chan-viet`, `-niamh`, `-jonas`, `-mei` | 312 x 221 | Mục 1. Đã ép theo mặt sàn, 216 px bằng 1 u: vẽ rộng 156 px ở 108 px một u, tâm hình ở chân. Thay `ring()` ở `render.mjs`. Không xoay |
| `ngam-cam` | 368 x 368 | Mục 3. Vẽ theo mặt sàn, đặt như `chi-dich` (công thức ở `43-chi-duong/README.md`, hướng (1, 0)). Thay vòng cam ở `cang.mjs` và hai vòng dẫn đường ngoài trạm. Phóng 1 tới 1,04 theo nhịp cũ |
| `ngam-ket` | 368 x 368 | Như trên, cho dock kẹt khóa neo, có sẵn dấu chéo |
| `dau-ve-cam`, `-vang`, `-do` | 216 x 216 | Dấu chỉ về (HUD-23), hình cửa tròn. Nét gấp 3: vẽ 57 x 57 px thì miếng vải đúng 44 px |
| `dau-ve-moc-cam`, `-vang`, `-do` | 216 x 216 | Cùng dấu, khi chỉ về Beacon |
| `dau-ve-mui-cam`, `-vang`, `-do` | 360 x 360 | Mũi, chỉ sang phải. Vẽ trước, dưới miếng vải, cùng tâm, rộng 94 px. Chỉ xoay mũi, miếng vải đứng yên |

Mục 5 (vòng quanh thân con đang ra đòn): bỏ dòng `ring()` trong `song.mjs`, không có hình.
