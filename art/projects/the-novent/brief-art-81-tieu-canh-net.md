# Brief ART-81 - Vẽ lại sáu tiểu cảnh cho nét

Người giao: phiên quản lý phòng Artist, 2026-12-25. Người làm: phiên `ca2-trang-bi`.
Lời người dùng: "m gen lại đống này cho t cho nét và giữ đúng kiểu style này", kèm tấm sáu tiểu cảnh.

## Mục tiêu
Cùng thiết kế, cùng style, chỉ nét hơn. Đây là việc làm nét, không phải thiết kế lại. Đặt cạnh mẫu phải nhận ra là cùng một hình.

## Mẫu
`C/16-concept-art-v2/boi-canh-roi/mau/`: `tam-goc.png` là cả tấm, sáu file đánh số là từng cụm (đã phóng gấp đôi, mờ là do phóng). Gửi GPT hai ảnh mỗi lượt: ảnh 1 là cụm cần vẽ, giữ đúng thiết kế, ảnh 2 là cả tấm, chỉ để giữ style.

| File ra | Phải giữ |
|---|---|
| `1-cong-vom-hanh-tinh.png` | Vòm đá cong có mũi nhọn vươn sang phải, hành tinh xanh trong nền sao, cây lá hồng bên trái, đống đá, bệ kem |
| `2-dai-dieu-khien.png` | Hai vòng tròn lơ lửng, năm màn hình lam trong suốt, bàn điều khiển giữa, bệ tròn |
| `3-xuong-canh-tay-may.png` | Cánh tay máy cam ba khớp có kẹp, mặt trời cam nhạt phía sau, bảng treo dụng cụ, thùng |
| `4-kho-can-cau.png` | Cần cẩu có móc kẹp, vòng tròn và hành tinh lam bên trái, thùng cam và thùng trắng xám, sàn lửng có lan can |
| `5-be-da-phat-sang.png` | Bệ đá tròn, tia sáng lục thẳng đứng, bốn phiến đá lớn nghiêng, sáu viên đá bay, cây lá tím hai bên |
| `6-thac-bac-them.png` | Hai trụ tinh thể cao, vòng tròn trên thác, năm bậc thềm, hai tảng đá trước, cây lá hồng |

## Style, giữ y như mẫu
- Pastel tím xanh và lam xám, điểm cam và hồng đất. Viền tím sẫm mảnh, đậm nhạt theo tay. Bóng mềm vừa, mảng màu nước nhẹ, vết nứt và gờ đá vẽ bằng nét. Dãy tháp mờ nhạt phía sau.
- Riêng việc này theo style của mẫu, KHÔNG đổi sang hình phẳng bóng cứng của style guide.
- Nét nghĩa là: viền liền và sắc, chi tiết nhỏ rõ hình (bu lông, khớp, dụng cụ treo, ký hiệu trên màn hình), không nhòe, không vân nhiễu. Không thêm chi tiết mới để trông cho nhiều.

## Cách làm
- Mỗi cụm một ảnh riêng, choán khung, cỡ lớn nhất GPT ra được, chừa lề khoảng 5% mỗi cạnh, không cụt phần nào. Nền trắng ngà phẳng một màu, không chữ.
- Mỗi cụm một lượt sinh. Tối đa hai lượt bù cho cả sáu.
- Tách nền bằng cách đã làm ở `psd/tach_canh.py`, viền sạch trên nền tối. Tháp mờ, màn hình, tia sáng và vòng lơ lửng giữ độ trong, không để quầng trắng.
- Phóng gấp đôi bằng code được thì thêm bản `@2x`, chỉ khi nét vẫn sắc. Không được thì thôi.

## Ra
`C/16-concept-art-v2/boi-canh-roi/`: sáu PNG nền ngà, sáu PNG nền trong suốt đuôi `-trong.png`, `so-mau.png` xếp mẫu bên trái và bản mới bên phải từng cụm cùng cỡ, `gen/`, `ghi-chu.md`. Không ghi đè PSD cũ, không commit, không đưa đường dẫn máy vào prompt.
Tự soi một lần trên `so-mau.png`, phóng 100% một chỗ mỗi cụm. Báo dưới 6 dòng khi xong cả sáu, nói rõ cụm nào lệch mẫu.

# Phần 2 - Tách mỗi tiểu cảnh thành PSD nhiều lớp

Lời người dùng, 2026-12-25: "nếu đượcc thì phân tách từng cụm 1 trong tiểu cảnh là 1 bộ hoặc nó là nền sau cùng hoặc n là nền trước rồi chia ra từng layer line, màu giúp t".
Làm sau khi sáu hình phần 1 đã báo xong. Dùng hình nét của phần 1 làm nguồn.

## Cây lớp, từ trên xuống
| Nhóm lớn | Có gì |
|---|---|
| **Hiệu ứng** | Phần phát sáng: tia, màn hình, vòng sáng |
| **1 Nền trước** | Vật gần người xem nhất: thùng trước, đá trước, cây lá, mặt bệ |
| **2 Giữa** | Vật chính của cảnh |
| **3 Nền sau cùng** | Dãy tháp mờ, hành tinh, mặt trời, trời |
| Hình gốc | Ảnh phẳng, khóa, tắt |

Trong mỗi nhóm lớn, **mỗi vật là một nhóm riêng**. Trong nhóm mỗi vật, từ trên xuống: `Nét`, `Sáng` (Screen), `Bóng` (Multiply), rồi `Màu` là nhóm con, mỗi mảng màu chính một lớp phẳng một màu (ví dụ cánh tay: `Màu cam`, `Màu xám khớp`). Tên lớp tiếng Việt, rõ nghĩa.

| Cảnh | Nền trước | Giữa | Nền sau cùng |
|---|---|---|---|
| 1 Cổng vòm | Cây lá, đống đá trái, đá phải, bệ | Vòm đá, mũi nhọn | Hành tinh, trời sao trong vòm, tháp mờ |
| 2 Đài điều khiển | Bàn điều khiển, bệ tròn, tủ trái, tủ phải, lan can | Trụ, hai vòng tròn, từng màn hình | Tháp mờ |
| 3 Cánh tay máy | Thùng trước, bệ, thùng phải | Cánh tay (đế, đốt dưới, đốt trên, kẹp), bệ máy, bảng dụng cụ, bàn, các cột | Mặt trời, tháp mờ |
| 4 Kho cần cẩu | Từng thùng, cây lá, bệ | Cần cẩu (cột, dầm, móc), sàn lửng, thùng trên sàn, cột phải | Vòng tròn, hành tinh, tháp mờ |
| 5 Bệ đá | Bệ, cây lá, đá thấp | Bốn phiến đá, từng viên đá bay, tia sáng | Tháp mờ |
| 6 Thác | Hai tảng đá trước, cây lá, bậc thềm | Hai trụ tinh thể, vòng tròn, thác | Tháp mờ |

## Yêu cầu
- Dùng `tools/file-ve/file_ve.py` (ghi PSD có nhóm, tách Nét, Màu phẳng, Bóng, Sáng) vừa về từ main. Không sửa công cụ đó, cần thêm gì thì viết trong script riêng.
- Máy này không có `photocraft-cli`: ghi bằng hàm `psd()`, bỏ `.pcraft`. Đo hình gộp bằng `psd-tools` đã cài.
- **Bật hết lớp phải ra đúng hình gốc.** Đo và ghi số.
- **Chỗ khuất vẽ bù:** ẩn hoặc dời một vật thì phía sau vẫn có hình. Vẽ bù bằng code trước. Vật lớn che nhiều (hành tinh, tháp mờ, bệ) thì được sinh thêm một hình nền sau cho mỗi cảnh, tối đa một lượt.
- Nét liền, không răng cưa, không viền trắng. Hai vật chạm nhau thì mỗi vật giữ viền của mình.
- Style này có bóng màu nước, nên màu phẳng chỉ lấy mảng chính. Đừng chia vụn thành hàng chục mảng.

## Thứ tự
1. Làm **cảnh 3 cánh tay máy** trước làm mẫu, ảnh soi gồm: hình gộp, các vật tách rời, chỉ lớp nét, chỉ lớp màu, bản dời cánh tay sang bên. Báo rồi chờ phiên quản lý soi.
2. Đạt thì làm năm cảnh còn lại.

Ra `C/16-concept-art-v2/boi-canh-roi/psd/<tên cảnh>.psd` cùng cỡ hình nguồn, script và ảnh soi `soi-<tên>.png`. PSD không vào git. Không commit.

# Phần 2 bản nhanh, thắng phần 2 ở trên (người dùng chọn 2026-12-25: "cho t bản nhanh đi")

- Giữ: nhóm lớn Hiệu ứng, Nền trước, Giữa, Nền sau cùng. Mỗi vật một nhóm riêng theo bảng cảnh ở trên.
- Mỗi vật chỉ **hai lớp**: `Nét` và `Màu`. Màu gồm cả bóng và sáng, đã lấp màu ở chỗ nét đi qua để tắt Nét thì Màu không còn vệt viền.
- Bỏ: lớp Bóng, lớp Sáng, tách từng mảng màu, vẽ bù chỗ khuất, sinh thêm nền sau.
- Vẫn phải đạt: bật hết lớp ra đúng hình gốc, không viền trắng, vật sáng màu không bị thủng.
- Không cần chờ soi mẫu. Làm một mạch cả sáu cảnh, cảnh 3 trước. Cùng mặt nạ đó xuất lại sáu bản `-trong.png`.
- Ảnh soi: một tờ `soi-lop.png` cho cả sáu, mỗi cảnh bốn ô: hình gộp, các vật tách rời, chỉ Nét, chỉ Màu, trên nền tối.

# Phần 3 - Sửa theo bản người dùng đang chỉnh, 2026-12-25

Lời người dùng: "t đang bỏ bớt 1 số chi tiết nhưng có phần bị mất chi tiết và có những phần t cần sửa chi tiết. m chỉnh lại cho t nhé".
**Bản họ sửa, chép lúc 01:30:** `boi-canh-roi/psd/ban-nguoi-dung-sua.psd` và `.png` (khung 4500 x 2880, cùng tọa độ `sau-canh.psd`). Họ xóa lớp và quét cọ màu nền lên trên (các lớp `Layer 1` tới `Layer 5`).

**Luật:** cái họ đã bỏ thì bỏ hẳn, không đưa về. Cái họ giữ thì phải nguyên vẹn, mép sạch, đủ nét.

| Cảnh | Giữ | Bỏ hẳn | Chỗ hỏng phải dựng lại |
|---|---|---|---|
| 1 | Đống đá trái, hai cây, đá phải, vạt sàn trái | Vòm, mũi nhọn, vành phải, trời, hành tinh, tháp, phần sàn giữa | Đỉnh đống đá chỗ vòm bị cắt cụt, vẽ thành đỉnh đá tự nhiên. Mép trái bị cắt thẳng. Chấm trắng trong đá (sao sót lại). Đầu nhọn của vạt sàn |
| 2 | Bốn màn hình | Mọi thứ khác | Viền dưới màn trái trên bị rách, nét thừa quanh viền, hai màn dưới có vệt chia màu do cột phía sau: màu phải đều. Đốm cam |
| 3 | Cánh tay máy, bệ máy, bảng dụng cụ, bàn, thùng cam nhỏ dưới bàn | Mặt trời, tháp, các cột, thùng ba phía, sàn | Đáy bệ máy và bàn bị lượn sóng: vẽ đáy thẳng đủ chân. Góc trái bệ máy bị khuyết. Bỏ mẩu thùng cam cụt ở góc trái dưới, vẽ bù thân bệ. Mép phải bảng và bàn |
| 4 | Mọi thùng, cây, sàn | Cần cẩu, vòng cung, hành tinh, sàn lửng, lan can, cột phải, tháp | Thùng trắng sau bị khuyết góc phải. Bốn thùng phải bị khuyết đỉnh và cạnh. Mép phải của sàn. Vệt xanh sót bên trái, đốm lơ lửng |
| 5 | Các phiến đá, đá bay, bệ tròn, ánh lục trên mặt bệ | Tháp, vòng sáng trên không, tia sáng, cây, lớp đá lát dưới cùng | Chân các phiến đá chỗ giáp bệ. Đáy bệ bị cắt lượn sóng. Đáy viên đá bay trên cùng bị khuyết. Mẩu cây tím sót. Bỏ khúc tia cụt, chỉ để quầng sáng ở tâm |
| 6 | Trụ, vòng tròn, thác, bậc thềm, đá, hai cây, nền | Dãy tháp mờ | Mép ngoài hai trụ, chân thác bên trái, ngọn cây phải, cây trái |

**Cách làm:**
1. Vật còn nguyên ở `psd/<cảnh>.psd` thì lấy lại đúng điểm ảnh gốc, không sinh ảnh. Kiểm từng vật họ giữ có đủ như gốc chưa.
2. Chỉ chỗ từng bị vật khác che hoặc bị cụt mới vẽ bù: sinh từ hình đang có, rồi **chỉ dán vùng vẽ bù** qua mặt nạ mềm, phần còn lại giữ điểm ảnh gốc. Mỗi cảnh một lượt sinh, tối đa một lượt bù.
3. Tách lại nét và màu cho vùng vẽ bù, như phần 2.

**KHÔNG đụng** `sau-canh.psd` hay bất kỳ file nào đang mở trong Photoshop, người dùng đang vẽ trên đó. Không ghi đè sáu PSD cũ.

**Ra:** `psd/sau-canh-sua.psd` (một file, sáu nhóm cảnh, cùng khung và tọa độ, mỗi vật một nhóm Nét và Màu, nền trong suốt, có lớp nền ngà để tắt mở), sáu PNG `<cảnh>-gon.png` nền trong suốt, và `soi-gon.png`: mỗi cảnh ba ô gồm bản người dùng sửa, bản mới trên nền ngà, bản mới trên nền tối. Soi mép ở 200%.
Không commit. Không tự mở file trong Photoshop.

# Phần 4 - Đưa nhân vật vào sáu cảnh, làm ngay sau phần 3, 2026-12-25

Lời người dùng: "chỉnh trang lại cho t các nét thừa thiếu bị mất và các phần bị cut. rồi m đưa nhân vật ở bản bên cạnh vào từng tiểu cảnh đó cho t nhé". Bản bên cạnh là `C/16-concept-art-v2/psd/the-novent-nhan-vat.psd` (họ đã lưu, chỉ đọc).

Ghép cặp do người dùng chốt, cùng thước 1 u = 420 px cho cả sáu cảnh:

| Cảnh | Người | Cao | Đứng ở |
|---|---|---|---|
| 1 Đá | Niamh | 0,94 u = 395 px | Vạt sàn trái, trước đống đá (người dùng chọn cặp) |
| 2 Màn hình | Linh | 1,05 u = 441 px | Giữa, dưới bốn màn hình, tay chìa về màn bên phải, không che màn nào quá một phần ba |
| 3 Tay máy | Ingrid | 0,95 u = 399 px | Trước bàn thợ, bên phải bệ máy, không che thùng cam |
| 4 Kho | Việt | 1,0 u = 420 px | Sàn trống trước các thùng phải |
| 5 Bệ đá | Daskel | 2,0 u = 840 px | Giữa bệ, áo choàng phủ mặt bệ, quầng lục ở chân |
| 6 Thác | Maro lộ mặt | 1,8 u = 756 px | Giữa bậc thềm, trước thác |

- Chiều cao đo từ đỉnh đầu tới gót, không tính thùng của Việt, cờ lê của Ingrid. Chân phải đứng trên mặt sàn, đúng mặt phẳng. Cảnh 2 không còn sàn thì để bóng đổ phẳng nhỏ dưới chân.
- Giữ nguyên các lớp của nhân vật (bỏ nền xám hoặc trắng), đặt thành một nhóm tên người nằm giữa `2 Giữa` và `1 Nền trước`. Thu nhỏ một lần từ gốc, lọc nét tốt. Thêm lớp `Bóng đổ` riêng, phẳng, mép sắc, màu tím than theo cảnh.
- Mặt đang được vẽ lại ở ART-82, nên giữ nhóm đầu tách rời nếu file gốc có, để thay sau.
- Ra: `psd/sau-canh-nhan-vat.psd` (sáu cảnh như phần 3, thêm nhân vật), sáu PNG `<cảnh>-nhan-vat.png`, tờ `sau-canh-nhan-vat.png` xếp 3 x 2 trên nền ngà.

# Phần 5 - Tỉ lệ người với bối cảnh, 2026-12-25

Lời người dùng: "giờ m chỉnh lại tỉ lệ phù hợp giúp t so với bối cảnh và chiều cao các nhân vật là ok".
**Người giữ nguyên:** 1 u = 420 px cho cả sáu cảnh, đúng chiều cao ở Phần 4. **Chỉ co bối cảnh** quanh điểm đặt chân, cả cảnh một hệ số, thu một lần từ gốc.

| Cảnh | Hệ số bối cảnh | Mốc phải đạt | Chỗ đứng |
|---|---|---|---|
| 1 Niamh | 0,72 | Đống đá trái cao khoảng 1,5 u | Trên vạt sàn trái, tách khỏi đá để thấy trọn mái tóc |
| 2 Linh | 0,80 | Màn lớn rộng khoảng 0,65 u | Đỉnh đầu cách mép dưới màn hình ít nhất 0,1 u, tay chìa về màn phải |
| 3 Ingrid | 0,90 | Mặt bàn cao khoảng 0,5 u, ngang thắt lưng | Dời sang phải, cạnh bàn, che bàn tối đa một phần năm, thấy đủ bảng dụng cụ và thùng cam |
| 4 Việt | 0,78 | Thùng trắng lớn khoảng 0,63 u, ngang ngực. Cả chồng cao hơn đầu một chút | Sàn trống bên phải, thấy trọn thùng dưới chân |
| 5 Daskel | 1,00 | Bệ rộng khoảng 2,7 u | Giữ |
| 6 Maro | 1,00 | Bậc thềm cao khoảng 0,1 u | Giữ, cả hai chân trên cùng một bậc |

- Hệ số là số khởi điểm, được chỉnh trong 10% để đạt mốc. Bóng đổ co theo người, không theo cảnh.
- Chân đứng đúng mặt sàn, không lơ lửng, không lọt mép sàn.
- Tờ `sau-canh-mat-moi.png`: sáu cảnh đặt cùng một thước, không phóng riêng từng cảnh.

# Phần 5b - Theo bố cục người dùng tự kéo lúc 01:47, thắng bảng ở Phần 5

Người dùng đã tự phóng to và dời người trong `sau-canh-nhan-vat.psd`. Bản chép: `psd/ban-nguoi-dung-0147.psd` và `.png`. Ý họ: **người to, nổi hẳn lên, cảnh là nền phụ**. Bố cục của họ là đích, mình chỉnh cho chiều cao thống nhất, chân chạm đất, mặt mới.

Dùng **1 u = 560 px** cho cả sáu cảnh: Niamh 526, Linh 588, Ingrid 532, Việt 560, Daskel 1120, Maro 1008 px.

| Cảnh | Hệ số bối cảnh so với `-gon.png` | Chỗ đứng theo bản họ kéo | Phải sửa |
|---|---|---|---|
| 1 Niamh | 0,60 | Giữa hai đống đá, mái tóc thoáng, cao gần bằng đỉnh đá | Họ để chân ngoài mép sàn: kéo vạt sàn dài sang phải cho đủ chỗ đứng |
| 2 Linh | 0,95, bốn màn xếp khít như bản họ | Đứng TRƯỚC màn hình, đầu ngang giữa màn lớn, tay chìa sang màn phải | Màn phía sau vẫn đọc được là màn hình |
| 3 Ingrid | 1,00 | Trước chỗ giáp bệ máy và bàn, thấy trọn cờ lê | Bóng đổ của họ bị lệch sang phải, đưa về dưới chân |
| 4 Việt | 0,65 | Giữa sàn, trước các thùng, cao hơn chồng thùng | Bóng đổ về dưới chân |
| 5 Daskel | 1,15 | Giữ | Không |
| 6 Maro | 1,15 | Giữ | Không |

- Hệ số được chỉnh trong 10%. Cảnh phóng 1,15 phải còn nét.
- Đầu dùng bộ `dau-moi-*`. Người nằm trên mọi lớp cảnh, trừ cây hay đá thấp ở mép trước.
- Ra: `psd/sau-canh-ti-le.psd`, `<cảnh>-ti-le.png`, `sau-canh-ti-le.png` (sáu cảnh cùng một thước). Không ghi đè file nào có sẵn. Chỉnh từng người khác biểu cảm hay trang phục: không.

# Phần 5c - Khớp tỉ lệ người dùng kéo, 2026-12-25 (thắng thước u chung ở 5b)

Lời người dùng: "t áng áng tỉ lệ thì t kéo ra tầm t muốn, h m áng cho t theo gần đúng với cái tỉ lệ t đang kéo đó".
Đo trong `psd/ban-nguoi-dung-0147.psd`, khung bao cao người chia rộng cảnh: Niamh 899/1170, Linh 792/678, Ingrid 547/752, Việt 940/1271, Daskel 880/1155, Maro 715/1203.
- Giữ bố cục, bóng, sàn, mặt mới của bộ `ti-le`. Chỉnh cỡ người trong từng cảnh cho tỉ số trên lệch dưới 5%, đo cùng cách.
- Sáu cảnh đặt đúng cỡ và vị trí như khung 6548 x 4928 của họ, không dùng thước u chung giữa các cảnh.
- Vá khe trắng giữa chân đá và sàn cảnh 1.
- Ra `psd/sau-canh-theo-keo.psd`, `sau-canh-theo-keo.png`, sáu PNG `<cảnh>-theo-keo.png`. Không ghi đè file cũ.

# Phần 6 - Sửa nền cảnh 1 của Niamh, 2026-12-25

Lời người dùng, chỉ vào `sau-canh-ti-le.png`: "nền của niamh hình như đang k khớp lắm chỉnh lại dc k".
Lỗi quản lý soi thấy: mất gần hết sàn, hai đống đá rời nhau, chân đá trái và phải lơ lửng, sàn chỉ còn dải tím mỏng kéo giãn, bóng đổ tràn khỏi sàn. Bộ `theo-keo` cùng lỗi, thêm mảng vá phẳng có góc gãy.

- Bỏ dải sàn kéo giãn và lớp `Vá sàn`. Lấy lại mặt sàn đá trọn vẹn của hình gốc `1-cong-vom-hanh-tinh.png` (nhóm sàn trong `psd/1-cong-vom-hanh-tinh.psd`): mặt đá sáng ấm có vết nứt, vành trước có bề dày, nền tím nhạt nối hai đống đá.
- Cả hai đống đá, bụi cây và Niamh đứng trọn trên một sàn liền. Đường chân đá phải và trái theo đúng phối cảnh sàn như hình gốc. Hai đống đá được dời lại gần cho cân, không đổi hình đá.
- Chân Niamh nằm giữa mặt đá sáng, không chạm mép. Bóng đổ dẹt, tím nhạt, nằm trọn trong sàn, tâm dưới hai giày.
- Mép sau của sàn kết thúc bằng nét gọn, không để vệt sương hay mảnh cổng vòm, hành tinh, tháp. Người dùng đã bỏ các thứ đó, không đưa lại.
- Cỡ Niamh giữ như từng bộ. Người, mặt, tóc giữ nguyên điểm ảnh.
- Ưu tiên code từ hình gốc. Chỗ sàn từng bị vật che mà trống thì được một lượt sinh để vẽ bù.
- Ra, tên mới, không ghi đè: `1-cong-vom-hanh-tinh-ti-le-v2.png`, `1-cong-vom-hanh-tinh-theo-keo-v2.png`, `sau-canh-ti-le-v2.png` (xếp như tờ hiện tại: bốn cảnh hàng trên, hai cảnh hàng dưới, cùng thước), `sau-canh-theo-keo-v2.png`, hai PSD `-v2`.
- Làm luôn trong lượt này: cảnh 4 dùng lại `nguoi/chinh/than-mat-moi-viet.png` bản mới, đã sạch vệt trắng quanh búi tóc.
