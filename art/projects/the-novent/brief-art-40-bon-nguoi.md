# ART-40: Ingrid, Linh, Daskel, Maro

Art Lead giao 2026-12-24. GDM duyệt thay Lead cho bộ Concept Art v2. Mục tiêu chung: `../projects/game-moi/ban-giao/art/muc-tieu-concept-art.md`, nhóm 2 và 3.

Bốn người phải nhìn như cùng một họa sĩ vẽ với Việt và Niamh đã chốt.

## Đọc trước, chỉ các chỗ này

- `../projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md` mục 2b.2 (RS-1, RS-2 và bảng tính cách) và 2b.4 (WD-P1, WD-P2). Dòng TR-2 ở 2b.3 để biết người Sennari: da trắng ngọc, tay dài
- `C/15-style-citizen-sleeper/style-chung.md`, khối prompt style chép nguyên
- Bốn hình chuẩn ở `C/05-nhan-vat/style-citizen-sleeper/`: `viet-trong-d5-mau.png`, `niamh-trong-d6-mau.png`, `viet-ngoai-d5-mau.png`, `niamh-ngoai-d10.png`, và `ghi-chu.md` mục "Đặc điểm style"
- Khuôn tờ: `C/16-concept-art-v2/nhan-vat/turnaround-viet.png`, `bieu-cam-hai-nguoi.png`, script `ghep_xoay.py`, `hang_xoay.py`
- Hình cũ chỉ để tra ý: `web/img/turnaround-ingrid-v7-1.webp`, `web/img/turnaround-linh-v6-1.webp`. Khác GDD thì theo GDD, không lấy cách vẽ

## Bốn người, năm dáng

| Người | Cao | Phải nhận ra khi tô đen | Màu nhấn |
|---|---|---|---|
| Ingrid (RS-1) | 0,95 u | Thấp, rộng vai, búi tóc cao, kính bảo hộ trên trán, đai công cụ lớn, tạp dề thợ, tay áo xắn | `#6A8DB8` |
| Linh (RS-2) | 1,05 u | Gầy cao, tai nghe vành lớn, áo khoác dài chạm gối, máy bảng, tóc bob | `#8A7FC9` |
| Daskel (WD-P1) | 2,0 u | Rất gầy, tay dài quá gối, vòng sáng sau gáy, mặt nạ nhẵn không thấy mắt, vai giáp nhọn đối xứng | Trắng xương `#EDEBE0`, lục acid `#7CFC3A` |
| Maro cải trang | 1,7 u, khom | Áo choàng nghi lễ rút gọn, khăn che đầu, sạch bất thường, đường lục mờ 10% ở gáy | `#A3A8A0` |
| Maro lộ mặt | 2,0 u | Cao gầy cùng kiểu Daskel nhưng ít chi tiết hơn, giáp chế độ, bỏ khăn, huy hiệu | Như Daskel |

- Ingrid và Linh mặc đồ Seed Station xám nhạt, mòn, có miếng vá số hiệu buồng. Miếng vá để trống, số đặt bằng code.
- Hai người phải khác nhau rõ bằng dáng, vì màu nhấn gần nhau khi mù màu.
- Lục acid chỉ dùng cho phe Daskel. Huy hiệu trên ngực: hình đơn giản, đối xứng, GDD chưa tả nên tự chọn một hình, dùng chung cho Daskel và Maro, ghi vào `ghi-chu.md`.
- Số buồng (GDM 2026-12-24): Ingrid "03-A", Linh "05-A". Góc 3/4 của Linh, Daskel, Maro xoay khoảng 45 độ.
- Mắt, da người Sennari GDD chỉ ghi da trắng ngọc. Chọn phương án đơn giản nhất và ghi lại.
- "Nhọn" ở vai giáp vẫn theo luật style: rõ góc nhưng đầu hơi tròn.
- Nét mặt người: mắt, mày, mũi cùng cách vẽ với Việt và Niamh. Không ai được giống Niamh.

## Thứ tự, dừng ở đâu

1. **Ingrid turnaround trước, xong thì dừng gửi Art Lead soi.** Đây là hình mẫu cho cả nhóm.
2. Được gật thì làm liền Linh, Daskel, Maro cải trang, Maro lộ mặt.
3. Tờ so cỡ: năm dáng cạnh Việt và Niamh, đúng tỉ lệ u, kèm hàng tô đen. Ghép bằng code.
4. GDM duyệt mặt và dáng rồi mới làm biểu cảm: Ingrid 5, Linh 5, Daskel 4, Maro 4, theo cột biểu cảm trong GDD. Daskel đeo mặt nạ nên biểu cảm đi bằng dáng đầu, tay, vết nứt trên mặt nạ.
5. Dáng nằm trong buồng ngủ đông dùng chung cho Ingrid và Linh, nhìn từ trên xiên 45 độ.

## Giao, ghi vào `C/16-concept-art-v2/nguoi/`

`turnaround-ingrid.png`, `turnaround-linh.png`, `turnaround-daskel.png`, `turnaround-maro.png` (hai hàng: cải trang, lộ mặt), `so-co.png`, sau đó các tờ biểu cảm. Mỗi tờ 1920x1080, 4 góc như tờ của Việt, ghi chiều cao u, nhãn "Ảnh AI, concept, chưa duyệt". Kèm prompt, ảnh nguồn, script ghép và `ghi-chu.md`.

## Cách làm và giới hạn

1. Sinh ảnh bằng `C/_gen/gen_concept.py`, tối đa 4 lượt mỗi tờ, mỗi lần một lượt, chạy nền. Luôn truyền `--ref`. Đặt trước: `export CODEX_EXE="$(cygpath -w "$(bash "$(git rev-parse --show-toplevel)/.claude/skills/gpt-bridge/scripts/find-codex.sh")")"`. Hết quota thì dừng và báo.
2. Ref chỉ lấy từ `C/05-nhan-vat/style-citizen-sleeper/`, `C/16-concept-art-v2/` và ảnh đã sinh ở việc này. Prompt không ghi tên game, tên người, tên họa sĩ.
3. Chữ, số, đường kẻ đặt bằng code. Máy có Python 3.13, Pillow, numpy, scipy. Không có OpenCV, không cài thêm. Script nào cần `cv2` thì viết đoạn thay ngắn.
4. Chỉ ghi trong `C/16-concept-art-v2/nguoi/`. Không sửa GDD, không xóa file, không commit, không push, không mở phiên hay subagent.
5. Tự soi một lần theo 5 câu ở cuối `muc-tieu-concept-art.md`. Gửi hình bằng `SendUserFile`, báo Art Lead dưới 10 dòng.
