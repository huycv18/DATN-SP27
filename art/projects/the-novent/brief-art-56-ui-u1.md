# ART-56: giao diện game theo Concept Art, chặng U1

Art Lead giao 2026-12-24. Lead: "Dựa trên Concept Art, hãy triển khai thiết kế UX và UI game". GDM duyệt hướng, gd-ux giữ bố cục. Làm trên `main`.

## Đọc trước

- `../projects/game-moi/briefs/dot25-ux-ui-theo-concept-art.md`: đề bài đầy đủ
- `../projects/game-moi/gdd/he-thong/ux-ui.md` mục 2.13 (chữ), 2.14 (bố cục). Luật ở đây thắng khi mâu thuẫn
- `C/15-style-citizen-sleeper/ui/`: `ghi-chu.md`, `muc.py`, `dung_ui_cs.py`. Bộ khung cũ, chất liệu lấy từ đây
- `../projects/game-moi/ban-giao/figcraft/hud-01` đến `hud-08`: bố cục "khí cụ cứu hộ" Lead đã duyệt
- `../projects/game-moi/ban-giao/ui-concept/ux-tung-man.md`: gd-ux đang viết, có thì theo

## Ý chính

Giao diện là đồ nghề của đội cứu hộ, cùng vật liệu với bộ đồ của Việt và Niamh. Khung trắng ngà cho thứ đọc kỹ, khung navy cho HUD và danh sách. Nét và chi tiết dồn ở viền, đường may, góc. Lòng khung phẳng, yên.

**Ba thứ phải bỏ khỏi bộ cũ:** Ingrid bản cũ, ký hiệu ba tam giác, mọi nền không thuộc `16-concept-art-v2/`.

## Bước 1: bộ thành phần, vẽ bằng code

Khung chính, khung phụ, nút chính và phụ (thường, trỏ, bấm, khóa), tab, ô vật phẩm (trống, có đồ, đang chọn, khóa), thanh Oxy ba mức, thanh Cargo, ô dụng cụ, nhãn phím, dấu focus, hộp thoại, dấu khóa, dấu cần sửa.

- **Co giãn được (9-slice):** góc giữ nguyên, cạnh và lòng lát lặp. Kéo từ cỡ nhỏ nhất tới 1600 x 900 không méo nét rung, không lộ mạch lặp, hạt giấy không phóng to. Đây là chỗ khó nhất, thử trước tiên.
- Mỗi món một WebP kèm số `slice` trong `khai-bao-ui.json`. Tổng dưới 2 MB.
- Dấu focus thấy rõ trên cả khung trắng lẫn khung navy, không chỉ dựa vào màu.
- Màu slot: Việt ▽ `#F26B1D`, Niamh ◇ `#D6309B`. Nút cam cùng họ với Việt nên khung slot phải luôn có ký hiệu đi kèm.

## Bước 2: hai màn đầu, gửi Art Lead ngay

1. **HUD ngoài trời,** ba mức Oxy, đặt lên ảnh chụp thật của Demo.
2. **Hộp thoại Ingrid,** chân dung từ `greybox-web/anh/tam-concept/chan-dung/`, đặt lên ảnh chụp trong Cinder.

Ảnh chụp: `C:/Users/AHy/AppData/Local/Temp/claude/s/591798031492/scratchpad/anh-gdm/d11/` và `d3/`. Bước này dựng bằng code cho nhanh. **Chờ Art Lead và GDM xem rồi mới làm bước 3.**

## Bước 3: sau khi hướng được duyệt

Cargo, trạm Ember (tranh mặt cắt, trỏ khoang nào khoang đó sáng), World Map (dựng trên tranh map, có sương che). Dựng cả năm màn và bộ thành phần trong FigCraft, file mới ở `../file-craft/FigCraft/`, không ghi đè `ui-the-novent.figcraft`.

## Phải đạt

- Chữ nhỏ nhất 20 px ở 1080p, tương phản từ 4,5. Vẫn đọc được ở 1280x720.
- Không trạng thái nào chỉ dựa vào màu. HUD không che quá 15% màn, giữa màn trống.
- Ba giây biết: đang ở đâu, việc chính là gì, bấm gì.
- Chữ lấy đúng từ `ux-ui.md` 2.13, phông Be Vietnam Pro (GDM chốt, OFL, file ở `../projects/game-moi/tools/prototype/wireframe/assets/`), không dùng Montserrat. Không tự viết lời thoại.
- Logo giữ nguyên bản Lead đã chốt.

## Giao

`C/18-ui/`: script, `to-thanh-phan.png`, `man-hud-*.png`, `man-hop-thoai.png`, `ghi-chu.md`. Hình cho web ở `../projects/game-moi/greybox-web/anh/ui/`. Không sửa `greybox-web/src/`. Không sinh ảnh, không chép khung của game khác. Không commit.
