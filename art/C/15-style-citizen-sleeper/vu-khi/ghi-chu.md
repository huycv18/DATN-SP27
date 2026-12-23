# 4 dụng cụ theo cách vẽ nhân vật Citizen Sleeper, 3 bậc (2026-12-23)

**Ảnh AI (GPT), bản concept, chưa duyệt. Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau. Luật vẽ: `../style-chung.md`. Nội dung giữ theo mốc đợt 12-10.

## Bản đang trình

| File | Là gì |
|---|---|
| `so-sanh-1920x1080.png` | Ảnh mốc cạnh bản mới, hàng icon 96 px, hàng tô đen, hàng cầm tay |
| `gp_khai_thac_b1.png` tới `_b3` | Khai thác, xanh lục |
| `gp_lao_tu_b1.png` tới `_b3` | Lao từ, xanh lam |
| `gp_dui_xung_b1.png` tới `_b3` | Dùi xung, tím |
| `gp_sung_luoi_b1.png` tới `_b3` | Súng lưới, vàng cam |

PNG 1024x1024 nền trong, cạnh dài của món 940 px nên 3 bậc không giữ tỉ lệ to nhỏ với nhau. Cổng `tools/asset_gate.py`: 0 FAIL, 1 WARN thuộc bảng màu chung trong `gate.json`, không thuộc 12 hình này.

## Bậc cao hơn thêm gì

| Món | Bậc 2 | Bậc 3 |
|---|---|---|
| Khai thác | Hai bình trên lưng có ống, đai xanh | Vành chắn quanh mũi khoan, hai tay vịn bên, nắp giáp xanh |
| Lao từ | Trống cáp to hơn, hộp motor dưới bụng | Ba vấu nam châm, trống cáp phụ ở đuôi, nắp giáp |
| Dùi xung | Đĩa chắn tay, thân tụ điện khối | Hai ống tụ hai bên có cáp vòng, càng to hơn, nắp giáp |
| Súng lưới | Hai hộp lưới bên hông, thêm một vành | Phễu to hơn có cục chì, cuộn dây bện trên lưng, nắp giáp |

Ký hiệu vòng tròn bậc 3 theo ảnh mốc: Dùi xung do AI vẽ, ba món còn lại đóng bằng code.

## Giả định

Súng lưới theo màu vàng cam của bảng trình bày, vì đó là bản artist tự sửa. Bậc 2, 3 đổi từ tím sang vàng cam theo. Vàng cam này gần cam của Việt và hổ phách báo đòn `#FFB020` (đã ghi ở `production/DECISIONS.md` ngày 2026-12-02).

## Chỗ còn lỗi hoặc cần soát khi vẽ lại

- Súng lưới bậc 3 có 6 cục chì, mô tả dụng cụ ghi 4.
- Khai thác bậc 3 có 5 chỗ cầm, hơi nhiều.
- Dùi xung trên ô nền navy `#24304F` bị chìm: càng và tay cầm tương phản khoảng 1,2 tới 1,7 : 1. Trên nền kem từ 6,5 : 1.
- Súng lưới bậc 2 và 3 tô đen ở 96 px khá giống nhau.
- Khai thác chưa có móc nạy như `C/11-vu-khi-trang-bi/mo-ta-chi-tiet.md` ghi (ảnh mốc cũng không có).
- Ký hiệu vòng tròn của Dùi xung to hơn ba món kia.
- Hàng cầm tay dùng `viet-ngoai-d1-1.png` (dáng tạm), chỉ để xem cỡ.
- Chưa ghép lên ảnh màn chơi 1920x1080 và chưa xem ở 1280x720, vì bối cảnh hướng này đang vẽ.

## Cách dựng lại

Chạy trong thư mục này bằng `python -I`: `cat_ref.py`, `viet_prompt.py`, `gen_b1.sh` và `gen_b23.sh` (bash), `sua_mau.py`, `xu_ly.py`, `ghep_to.py`.

| Ảnh gốc trong `goc/` | Ghi chú |
|---|---|
| `khai-thac-b1-v1-1` | Loại: bóng đổ của ảnh mốc bị vẽ thành tấm đế. Sau đó xóa bóng khỏi ref |
| `khai-thac-b1-v2-1` | Hình mẫu nét và màu cho cả bộ |
| `dui-xung-b1-v2-1` | v1 tô tím cán và khối nối bằng code (`sua_mau.py`) |
| `*-b23-v1-1` | Mỗi ảnh hai bậc, `xu_ly.py` tách đôi |

Prompt đã dùng là `goc/prompt-<tên>.txt`. Lượt Dùi xung bậc 2, 3 đầu tiên bị hệ thống ảnh từ chối (`violence`), đã tả lại món theo hình khối, bỏ từ ngữ vũ khí.
