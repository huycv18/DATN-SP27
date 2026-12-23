# Đợt 21 game-moi: concept HUD Expedition làm lại từ đầu (GD-104)

Nguồn yêu cầu: `ban-giao/ui-clean-slate/The-Novent-UI-Clean-Slate-Brief.md` (Lead gửi 2026-12-23). Đây là bước 1 trong quy trình review của tài liệu đó: một concept HUD, Lead duyệt rồi mới mở sang màn khác.

## Đọc
- Tài liệu trên, toàn bộ. Là nguồn cao nhất của đợt này.
- `gdd/he-thong/ux-ui.md`: mục 2.1, 2.6, 2.6b, 2.6c và chữ ở 2.13. Chỉ lấy chức năng, trạng thái, nội dung chữ.
- `ban-giao/ux-v2/The-Novent-UX-V2.md`: phần chữ về Expedition.

## Không được dùng
- Mọi ảnh: `ban-giao/ux-v2/images/`, `ux/`, thư mục `art/`, ảnh chụp game khác, link Figma.
- Bảng màu, vị trí và cỡ ở `ux-ui.md` 2.14, giao diện đang chạy trong `greybox-web/src/ui/`. Không mở để tham khảo.
- Hình minh họa hay cảnh vẽ chi tiết. Nền chỉ là mảng tối trung tính có vài khối trơn để thử độ đọc, ghi rõ "không phải Art".

## Làm
Một concept, hướng "Thiết bị vận hành không gian" (mục 3 của tài liệu). Ghi ở `ban-giao/ui-clean-slate/hud-expedition/`:
1. `index.html`: một file tự chạy, không tải thư viện ngoài. HUD dựng ở 1920 x 1080, tự thu theo cửa sổ. Có thanh chuyển trạng thái nằm ngoài khung game.
2. `ghi-chu.md` dưới 60 dòng: thứ tự ưu tiên thông tin, hệ màu, chữ, hình khối, vì sao, danh sách component dùng lại, điều chưa chắc.

**Thông tin trên HUD:** Oxy của mình, Cargo theo kg, mục tiêu, minimap, 4 ô Toolbelt (ô 1 Plasma Tether cố định), prompt tương tác, vòng giữ, đồng đội.
**Không có:** HP, stamina, độ bền, chỉ đường GPS, mũi tên mép màn chỉ Ember hay Beacon, bảng phase boss, số ô Cargo.

**Trạng thái phải xem được**
1. Bình thường, chơi một mình
2. Có prompt và đang giữ E
3. Đang bắt Driftlife: đang giữ, lệch, sắp thoát, bắt được, mẫu chết
4. Oxy thấp ba mức, có hazard báo trước cùng lúc
5. Cargo gần đầy và đầy
6. Co-op 2 người: bình thường, đồng đội ngạt, đang chia Oxy
7. Nhân vật bị tiền cảnh che: viền người chơi và tín hiệu thiết yếu vẫn thấy

**Giữ luật chức năng:** người chơi luôn có cả màu và hình slot (○ cam `#F26B1D`, ◇ hồng tím `#D6309B`). Oxy của mình có một màu riêng không dùng cho thứ khác. Trạng thái luôn có chữ, hình hoặc icon ngoài màu. Vùng giữa trống. Mọi số là minh họa.
Màu, phông, hình khối còn lại đề xuất mới, có lý do từ chức năng.

## Kiểm
- Mở thật ở 1920 x 1080 và 1280 x 720, chụp từng trạng thái, không chữ tràn, không đè nhau, console không lỗi.
- Tương phản: chữ từ 4,5:1, icon và viền có nghĩa từ 3:1, đo bằng script trên cả nền tối và nền sáng nhất có thể gặp.
- Thử thang xám: mọi trạng thái vẫn phân biệt được.
- Không commit, không sửa GDD, Sheet, Figma, code greybox.
