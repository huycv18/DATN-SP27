# ART-69 bước 1: tờ ba hướng vũ khí

art-concept, 2026-12-25. Ảnh AI (GPT qua Codex), concept, chưa duyệt. Tờ gửi: `ba-huong-v1.png`.

| File | Là gì |
|---|---|
| `khoi.py` | Bóng dáng và bản khối xám chín món, trục dài lệch tối đa 4,5% so với tờ ART-01, có tự kiểm |
| `to_ba_huong.py` | Cắt món, quy tỉ lệ, ghép Việt (hình đã duyệt), dựng tờ. Chạy: `python -B -X utf8 to_ba_huong.py A-v2-1 B-v3-1 C-v3-1 ba-huong-v1.png` |
| `gen/` | Ảnh GPT, prompt từng lượt, bản khối, hình tô đen không nhãn |

| Hướng | Lượt đã dùng | Bản chọn | Ghi chú |
|---|---|---|---|
| A | 3 trên 6 | v2 | v3 (bình plasma treo dưới cần) bị bộ lọc an toàn của OpenAI chặn, không có ảnh, không thử lại |
| B | 3 trên 6 | v3 | |
| C | 3 trên 6 | v3 | |

## GPT soi hình tô đen 40 px, không nhãn, đảo thứ tự

GPT được cho biết có ba loại (giữ con vật, plasma bắn xa, hàm cắt). Mỗi lần một mạch hỏi mới. Đây không phải người thật.

| Lần | Đúng loại | Sai |
|---|---|---|
| 1, bản v1 | 6 trên 9 | Rifle A, Tether B, Cutter B |
| 2, bản v2 | 5 trên 9 | Tether B, C thành hàm cắt, Cutter B, C thành đồ giữ |
| 3, bản chọn | 9 trên 9 | Không. Tether A và B độ chắc thấp, Tether C và Rifle C vừa, năm món còn lại cao |

## GPT còn chê ở tờ cuối

- Rifle A đậm chất quân sự nhất (tì vai, bình trên lưng giống ống ngắm), Rifle C còn dáng súng trường.
- Tether và Rifle B dễ thành súng đồ chơi vì vỏ trắng cam.
- Rifle C, Tether C: lõi plasma sáng kiểu hiệu ứng, lệch cách tô của nhân vật.
- Cutter C: bánh răng che mất chỗ hai hàm truyền lực.

Lead chọn hướng B, 2026-12-25. Bước tiếp ở cuối `brief-art-69-vu-khi-ba-huong.md`.
