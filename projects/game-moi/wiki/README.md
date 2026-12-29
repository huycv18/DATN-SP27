# Wiki The Novent

Trang tra cứu cho người chơi, chỉ gồm những gì chơi được ở chương 1. Mở qua server tĩnh ở gốc repo (cấu hình `wiki` trong `.claude/launch.json`, cổng 8796), vào `/projects/game-moi/wiki/index.html`.

| File | Vai trò |
|---|---|
| `khuon.html` | Giao diện, sửa tay ở đây. Màu theo UI trong game, font Montserrat (Google Fonts) |
| `index.html` | File sinh ra, không sửa tay |
| `anh/` | Hình đứng yên của Scrapmaw, ghép từ atlas trong game bằng `tools/ghep-anh-wiki.py`. Ảnh khác lấy thẳng từ `greybox-web/anh` |
| `../tools/xuat-wiki.mjs` | Đọc số và chữ, sinh trang |

| Thứ trên wiki | Nguồn |
|---|---|
| Giá, chỉ số, công thức, rơi đồ, đòn đánh | `config/chuong-1/*.csv` (số game đang chạy) |
| Số hazard | `ban-giao/greybox-web/greybox-map.json` (config/chuong-1 chưa có bảng này) |
| Phím, tay cầm, cảm ứng | `greybox-web/src/data/chi-dan.mjs` |
| Tên dụng cụ | `greybox-web/src/data/so-tam.mjs` |
| Mô tả, hành vi, cách né, việc của từng khoang | Viết tay trong `xuat-wiki.mjs` |

Đổi config xong thì chạy lại. Đổi luật chơi (hành vi, cách né, hoạt động) thì sửa phần chữ trong `xuat-wiki.mjs`, cổng máy không phát hiện được.

```
node projects/game-moi/tools/xuat-wiki.mjs
node projects/game-moi/tools/xuat-wiki.mjs --kiem
```

`--kiem` (có trong `tools/selftest.mjs`) thoát 1 khi `index.html` cũ hơn nguồn, thiếu ảnh, thiếu dòng config hay có chữ truyện chương 2, nhãn nội bộ.

## Bản đăng web (Artifact claude.ai)

Link: https://claude.ai/artifact/DpJKfUbVkGY29EGuA6dXme (đăng 2026-11-26). Mặc định riêng tư, chia sẻ ở menu Share trên trang.

Đăng lại sau khi sửa wiki: chạy `node projects/game-moi/tools/xuat-wiki.mjs --artifact <thư mục>`, rồi nhờ Claude đăng lại đúng link trên với file `index.html` và các ảnh trong `anh/`. Link trong trang dùng dạng `#loai--MA` vì khung chỉ giữ hash chữ, số, gạch nối.

## Web công khai (GitHub Pages)

**Lead bảo gỡ 2026-12-29** ("Gỡ trang wiki cũ trên GitHub Pages xuống đi"), đã thay bằng trang trống (e51ca32d trên `gh-pages`, Lead: "Đẩy trang trống"). GitHub không cho tắt hẳn Pages qua API (422). Muốn đăng lại phải được Lead bảo, dựng bản mới rồi mới bật Pages.

Link: https://huycv18.github.io/DATN-SP27/ (bật 2026-11-26, Lead: "Cho đẩy và bật"). Ai có link cũng xem được, không cần đăng nhập. Trang chạy từ nhánh `gh-pages`, nhánh này chỉ chứa bản dựng, không có lịch sử chung với `main`.

Cập nhật sau khi sửa wiki: chạy `node projects/game-moi/tools/xuat-wiki.mjs --pages <thư mục>`, commit thư mục đó vào nhánh `gh-pages` rồi đẩy lên (cần Lead cho push). Trang không tự cập nhật theo repo.

