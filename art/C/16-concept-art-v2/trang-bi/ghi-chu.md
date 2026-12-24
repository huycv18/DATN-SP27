# K16 Trang bị, Concept Art v2 (2026-12-24)

**Ảnh AI (GPT qua Codex), concept, người dùng duyệt 2026-12-24 (kèm sửa màu Rifle, đã sửa). Phải khai báo nếu dùng trong game.**

## Bản đang trình

| File | Là gì |
|---|---|
| `to-trang-bi-1920x1080.png` | 7 món: tên, công dụng, Việt cầm đúng cỡ, ô so cùng tỉ lệ |
| `to-kiem-1920x1080.png` | Tô đen, món, icon 96 px và 48 px trên navy |
| `gp_plasma_tether`, `gp_stasis_gun`, `gp_plasma_rifle`, `gp_mining_drill`, `gp_thermal_cutter`, `gp_salvage_cutter`, `gp_bo_kich_nguon` (`.png`) | Một bậc, 1024x1024 nền trong, cạnh dài 940 px |

7 món gồm 6 trang bị D-C1-15 và Bộ kích nguồn (TOL-401, GDD còn giữ, MVP).

## Cách làm và prompt

4 lượt sinh ảnh: Tether (mẫu) - Stasis và Rifle - Thermal và Salvage - Bộ kích nguồn. Prompt ở `goc/p-*.txt`, sinh bằng `viet_prompt.py`. Mining Drill là hình Khai thác bậc 1 của `15-style-citizen-sleeper/vu-khi/`, ba dụng cụ khai thác chung thân.
Dựng lại: `python -I viet_prompt.py`, sinh Tether bằng `gen_concept.py` với `--ref` là `../../15-style-citizen-sleeper/vu-khi/goc/khai-thac-b1-v2-1.png --transparent`, rồi `bash gen.sh`, `python -I xu_ly.py`, `python -I ghep.py`. `soi.py` để soi nhanh.
Việt là góc 3/4 của đồ ngoài mới (ART-64, `../nhan-vat/chinh/gen/viet-ngoai-xoay3-1.png`, hàm `dung` ở `17-demo-web/nguoi_eva.py`), không vẽ lại: món được ghép và lật ngang bằng code, găng phải đè lên tay cầm.

## Tự đề xuất, GDD chưa có hoặc còn PROPOSED

- Cỡ theo chiều cao Việt: Tether 0,40 - Stasis 0,35 - Rifle 0,72 - ba dụng cụ 0,45 - Bộ kích nguồn 0,35.
- Đạn 6 và 24 là PROPOSED (vat-pham E3).
- Tether có vòng phát ở đầu và nắp khoang pin xanh trên lưng. Bình kính đựng mẫu đã bỏ 2026-12-24 (ART-42) vì game không còn lồng và bình, sửa bằng code trong `xu_ly.py` (`bo_binh`), GDM duyệt 2026-12-24. GDD chỉ nói bắn luồng, không dây, không mũi lao.
- Màu: Tether xanh coban, Stasis tím, Rifle nâu da #9C6B4E, Drill lục, Thermal xanh mòng két, Salvage vàng ô liu, Bộ kích nguồn đỏ (giữ theo thiết kế cũ).
- Rifle đổi từ đỏ rượu sang nâu da bằng code (`doi_do_sang_nau` trong `xu_ly.py`, prompt gốc vẫn ghi đỏ): không trùng 6 màu kia, không phải màu báo đòn hay màu của Việt, Niamh, hợp đồ tự chế bọc da.

## Lỗi còn lại

- Việt cầm món bằng bàn tay mở ghép code (người dùng giữ bản ghép cho concept). **Làm asset thật thì phải vẽ lại dáng nắm**, Rifle cầm hai tay.
- Món cầm tay bị lật ngang nên nguồn sáng ngược với Việt.
- Đỏ của Bộ kích nguồn gần màu báo đòn (giữ theo quyết định của người dùng).
- Phần nâu của Rifle so với navy khoảng 2,9 : 1, thấp hơn thân kem. Ở 48 px nhận ra nhờ thân kem, mảng nâu rất nhỏ, khó thấy.
- Rifle rất mảnh: ở 48 px chỉ còn là một gạch.
- Tô đen 48 px: Drill, Thermal, Salvage chung thân nên chỉ khác đầu.
- Chưa có chi tiết bậc 2, chưa ghép lên màn chơi, chưa xem ở 1280x720.

## GDM chốt 2026-12-24

Hai chốt này cho bộ icon ở `../icon-vat-pham/`, ghi lại để hai thư mục khớp nhau.

- Hàng Driftlife (CGO-151 đến 154) làm từ mẫu chết giữ cùng một hình, chỉ đổi viền và dấu.
- Mười thùng hàng giống bóng nhau được chấp nhận, vì UI luôn kèm tên món.
