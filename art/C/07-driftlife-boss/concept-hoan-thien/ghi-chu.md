# Concept hoàn thiện: Driftmoth, Skitter Ray, Sting Krill

Ngày 2026-12-01. Gen bằng GPT (Codex image_gen) theo `art/art-style-chung.md`, hình gốc lấy từ `../phac-thao-style/` và `../brief-tung-loai.md`. Đây là ảnh concept để chốt hướng, artist vẽ lại bản chính.

| Loài | Bản chọn | Bản bỏ | Lý do bỏ |
|---|---|---|---|
| Driftmoth | `driftmoth-v1.png` | | Bản đầu đạt, dùng làm mốc style cho 2 con kia |
| Skitter Ray | `skitter-ray-v3.png` | v1, v2 | Thiếu nét mực đậm, lệch style với Driftmoth |
| Sting Krill | `sting-krill-v2.png` | v1 | Bám bản phác quá sát nên khối thành low-poly |

| Thư mục, file | Nội dung |
|---|---|
| `prompts/` | Prompt từng lượt. Bản gửi GPT đầy đủ nằm ở `<tên>.prompt.txt` cạnh ảnh |
| `ref/` | `style.png` là ảnh ref 3 style, `hinh-*.png` cắt từ bản phác |
| `*.log` | Log Codex của từng lượt |

Gen lại: `bash <gpt-bridge>/scripts/codex-img.sh -o <đích.png> -i ref/style.png -i ref/hinh-<loài>.png -i driftmoth-v1.png prompts/<loài>-v2.txt`

## Bản chi tiết (2026-12-01)

Lượt 2 lấy bản chọn ở trên làm ảnh gốc, giữ nguyên thiết kế, dáng và màu, chỉ thêm chi tiết. Prompt chung ở `prompts/chi-tiet-chung.txt`, phần riêng ở `prompts/chi-tiet-<loài>.txt`.

| Loài | File | Chi tiết thêm |
|---|---|---|
| Driftmoth | `driftmoth-chi-tiet.png` | Cánh trong mờ có mạng gân phát quang, lông tơ ở thân và gốc cánh, lõi bụng có vân xoáy, đốm trên đầu |
| Skitter Ray | `skitter-ray-chi-tiet.png` | Vân loang tối trên lưng, gân vây ở mép cánh, khe mang, đuôi có đốt, đốm phát quang có lõi sáng |
| Sting Krill | `sting-krill-chi-tiet.png` | Giáp có vết rỗ và xước, mắt kép, lông tơ ở chân và râu, đèn bụng như thấu kính |

Các ô tư thế bên phải gần như giữ nguyên như bản trước, GPT chưa vẽ chi tiết thêm cho các ô này.

## Bản 2D phẳng, bớt chi tiết (2026-12-01, bản dùng tiếp)

Artist chọn hướng này sau khi xem bản chi tiết. Lấy bản chọn đầu (`driftmoth-v1`, `skitter-ray-v3`, `sting-krill-v2`) làm gốc, đổi sang kiểu 2D phẳng: nét mực đậm, tô phẳng 3 tông, bóng cắt cứng, không chuyển màu mềm, không vân. Prompt ở `prompts/2d-full.txt`.

| Loài | File |
|---|---|
| Driftmoth | Thử kết hợp v4 với style bướm phát sáng artist gửi (`ref/buom-phat-sang.png`), gen trên Canva vì Codex hết credit: ảnh gốc 1680x944 nằm trong Canva của artist (media `MAHcewuC0no`), trong repo chỉ có bản thu nhỏ `driftmoth-canva-v1-thu-nho.png` vì Canva đang hết hạn mức nên chưa xuất được bản lớn. Prompt chi tiết soạn sẵn cho GPT ở `prompts/driftmoth-2d-v5.txt`. Bản trước `driftmoth-2d-v4.png`: bản v3 thêm chi tiết nhẹ, vẫn 2D phẳng (gân có lõi sáng, đốm sáng đầu cánh, đốt thân, cụm lông ở gốc cánh, lõi bụng có vòng trong, hạt bụi sáng). Bản gốc của nó là `driftmoth-2d-v3.png` (sửa tỉ lệ: thân giọt nước nhỏ, cánh là đặc điểm nhận diện chính, gân cánh phân nhánh và lõi bụng phát quang). Bỏ `driftmoth-2d.png` vì thân quá to, bỏ `driftmoth-2d-v2.png` vì thân quá nhỏ và mất lõi bụng |
| Skitter Ray | `skitter-ray-2d.png` |
| Sting Krill | `sting-krill-2d-v18-gon.png`: bản v18 bỏ ô POSES và PALETTE, chỉ còn hình chính và ô SILHOUETTE, dùng trong artifact concept art-HH (mục Driftlife và quái). `sting-krill-2d-v18-net-mong.png`: artist chọn dùng tạm v18, nét viền làm mỏng còn khoảng một nửa bằng script `lam-mong-net.py` (Codex hết credit nên không gen lại được). Chạy lại: `python -P lam-mong-net.py <vào.png> <ra.png> 0.5`, số cuối là phần lõi nét giữ lại. Bản v20: râu mọc hai bên cánh mũi, mỗi bên 1 dài 1 ngắn, cả 4 cùng chĩa thẳng ra trước gần song song. Bỏ v18, v19 vì cặp bên phải xòe sang hai bên. Bản v18: râu mọc từ hai bên cánh mũi, mỗi bên 1 dài 1 ngắn, thẳng và mảnh, xòe sang hai bên như ria. Bản trước `sting-krill-2d-v17.png`: 4 râu mảnh (mỗi bên 1 dài 1 ngắn) đều thẳng chĩa ra trước từ mũi. Bỏ `sting-krill-2d-v16.png` vì cặp râu một bên chĩa ngược ra sau như ria mèo. Bản trước `sting-krill-2d-v15.png`: râu thẳng mọc từ mũi chĩa ra trước như hai mũi giáo, hơi tẽ hình chữ V, đi trên càng. Bản trước `sting-krill-2d-v14.png`: bản v12 với râu chĩa ra trước theo đường cao phía trên càng, chỗ hai lưỡi móc gặp nhau để trống. Bỏ `sting-krill-2d-v13.png` vì râu rủ xuống che càng. Gốc `sting-krill-2d-v12.png`: artist chọn hướng giáp lưỡi liềm (v11b), làm càng to hơn khoảng 20%, hai lưỡi móc cong vào nhau, hai chấm đỏ gặp nhau ở giữa trước mặt. Trước đó, khớp càng to nhất có 2 hướng: `sting-krill-2d-v11a.png` kiểu lưỡi hái (cẳng thon cong, rãnh trong có răng lược, lưỡi móc dài khép vào như dao gấp) hoặc `sting-krill-2d-v11b.png` kiểu giáp lưỡi liềm (cẳng giáp góc cạnh có gai, móc dày như vuốt chim săn, bản lề tròn hơi giống máy). Gốc là `sting-krill-2d-v10.png`: thân cong nhẹ như dấu phẩy, dày sau đầu rồi thuôn và cúi xuống đuôi. Gốc là `sting-krill-2d-v9.png`: càng 3 khớp theo thứ tự khớp vừa nối thân, khớp nhỏ, khớp to nhất mang lưỡi móc. Trước đó: càng theo ảnh artist gửi (`ref/cang-tom-tit.png`), chờ artist chọn: `sting-krill-2d-v8.png` cẳng càng to bản như lá, lưỡi móc gập vào rãnh, giơ trước đầu. `sting-krill-2d-v7.png` càng dài mảnh nhiều khớp, lưỡi móc gập kiểu dao gấp, chạm sàn nên dễ đọc thành chân. Bản trước `sting-krill-2d-v6.png`: mắt mở to màu đỏ thẫm có đồng tử dọc. Gốc là `sting-krill-2d-v5.png`: càng dựng lại bằng mảng giáp góc cạnh, lưỡi liềm răng cưa, cho cảm giác cứng và sắc (v4 càng tròn phình, trông béo). Bản trước nữa `sting-krill-2d-v4.png` càng to nặng kiểu búa của tôm tít, có đường phát quang ở khớp và 2 tới 3 gai lớn, râu gọn thành một cặp cong chữ S đầu sáng, dọn vùng dưới mào. Bản trước `sting-krill-2d-v3.png` cách điệu nửa thân trên theo ảnh tôm tít artist gửi (mào đầu, móng liềm, cánh buồm râu, mắt vạch sáng) cho ra dáng sinh vật ngoài hành tinh. Bản trước `sting-krill-2d-v2.png` đổi dáng sang tôm tít (thân nằm ngang, đuôi quạt, mắt cuống, móng gai gập trước đầu). Bỏ `sting-krill-2d.png` vì đuôi cong lên lưng nên đọc thành bọ cạp |

Chỗ lệch cần artist sửa khi vẽ chính:

| Chỗ | Ghi chú |
|---|---|
| Góc nhìn | Ảnh hero nghiêng nhiều hơn camera (45, 45, 0), gần góc minh họa. Sprite trong game phải vẽ lại đúng góc |
| Cỡ | Ảnh concept không đúng tỉ lệ cạnh Noor. Tỉ lệ xem ở `../phac-thao-style/01-dan-hang-ti-le.png` |
| Sting Krill báo trước | Ảnh tô cả thân vàng. Đúng brief là ngòi sáng trước rồi lan ra thân trong 0,7 s, màu vàng hay đỏ chờ G3, G4 |
| Driftmoth cánh | Cánh bầu như bướm, chưa ra dáng thùy bơi của sea butterfly. Giữ được vì đọc là loài hiền rõ |
| Mức chi tiết | Bản chi tiết dày hơn mức sprite cho phép (`art-style-chung.md` mục 2: chi tiết nhỏ nhất 4 px, tối đa 1 họa tiết). Vết rỗ, lông tơ, vân loang chỉ để tham chiếu concept, thu về 54 tới 97 px sẽ mất |
| Mắt đỏ Sting Krill | Đỏ là màu báo đòn lớp 1 (`#FF3B30`). Mắt dùng đỏ thẫm tối hơn và luôn sáng, còn báo đòn là cả thân bừng sáng. Cần thử trong cảnh xem người chơi có nhầm mắt đỏ với báo đòn không. Cũng lệch đề xuất mắt xanh ngọc ở `../ngon-ngu-hinh.md`, artist chốt 2026-12-01 |
| Chữ trên ảnh | Tiêu đề, nhãn tư thế do GPT viết, không phải UI game |
