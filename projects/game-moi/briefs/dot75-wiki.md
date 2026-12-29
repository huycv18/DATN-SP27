# Đợt 75: làm mới wiki (GD-174)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Lead hỏi: "À cái wiki của game thì sao rồi".

## Tình trạng

- Wiki dừng ở 2026-11-27, từ đó GDD đã đổi khoảng 190 commit. Ba nơi cùng cũ: `wiki/index.html`, Artifact riêng tư, web công khai GitHub Pages.
- `tools/xuat-wiki.mjs` đang hỏng: dừng ở "TOL-401 thiếu tên hoặc trường", vì các bảng trong GDD đã đổi cột. Nên không ai cập nhật được dù muốn.

## Việc

1. Sửa công cụ đọc bảng hiện tại. Ưu tiên lấy số từ `config/chuong-1/*.csv`, là số game đang chạy, thay vì đọc bảng chữ trong GDD.
2. Nội dung bản này: **những gì chơi được ở chương 1**, viết cho người chơi tra cứu.

| Mục | Có gì |
|---|---|
| Nhân vật | Bốn người chơi, Ingrid, Linh, Tikko, Bram |
| Driftlife | Bốn loài: gặp ở đâu, hành vi, cách bắt sống, bán được gì |
| Scrapmaw | Hai phase, các đòn và cách né, húc tường mới lộ lõi |
| Trang bị và nâng cấp | Sáu món và các cấp, giá, mở khi nào |
| Vật phẩm, công thức, giá bán | Nguồn nhận, dùng làm gì |
| Trạm và giờ giao thương | Phòng nào mở gì, ba dock, bảy hoạt động |
| Cách chơi | Điều khiển máy tính, điện thoại, tay cầm. Không còn phanh |

3. **Không lộ cốt truyện** từ chương 2: bỏ Daskel, Sevra, chuyện Solace là mồi, các boss sau. Bản công khai cũ đang lộ những thứ này.
4. Hình: dùng tranh đang có trong game (nhân vật, Driftlife, Scrapmaw phase 2 mới, icon vật phẩm, ảnh chụp màn). Không đưa tranh gốc của artist, ảnh tham chiếu bên khác.
5. Giao diện: đọc tốt trên điện thoại, cùng màu với giao diện mới trong game. Giữ tìm kiếm có dấu và không dấu.
6. `--kiem` vào bộ cổng, để lần sau GDD đổi mà wiki hỏng thì biết ngay.

Không ghi số nội bộ, nhãn LOCKED hay PROPOSED, tên phiên, tên người trong nhóm.

## Xong khi

- `xuat-wiki.mjs --kiem` đạt, số trên wiki khớp config, gd-qa đối chiếu 20 mục ngẫu nhiên.
- Ảnh trang chính và ba trang mục ở cỡ điện thoại và máy tính, gửi GDM.
- **Không đăng ở đâu.** Artifact và GitHub Pages chỉ cập nhật khi Lead nói.

Người làm: gd-tech. Không mở Edge khi Dev đang dùng, dùng bộ dựng tĩnh để soát trước.
