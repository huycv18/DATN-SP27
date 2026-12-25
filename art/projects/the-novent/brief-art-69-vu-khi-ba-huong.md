# ART-69: vũ khí và dụng cụ làm lại, tờ ba hướng

Art Lead viết 2026-12-25. Lead: **"Vũ khí chưa đạt và sẽ phải làm lại".** Đề bài gốc: `projects/game-moi/briefs/dot31-vu-khi-lam-lai.md`, đọc hết trước. File này chỉ ghi phần Art thêm. Phiên làm: `art-trang-bi`, bắt đầu khi Art Lead nhắn.

Bảy hình TOL đang dùng và file nhiều lớp của chúng bị rút duyệt. Không xóa. Art Lead trước đó cũng chỉ soi cách tách lớp, không soi thiết kế.

## Chỉ làm bước 1: một tờ ba hướng

`art/C/20-vu-khi/ba-huong-v1.png`, 1920 x 1080, cùng nền, cùng tỉ lệ. Ba hàng A, B, C. Mỗi hàng: Plasma Tether, Plasma Rifle, Salvage Cutter, và một ô Việt đồ ngoài mới cầm Tether ở đúng cỡ trong game (95 px mỗi u). Dưới mỗi món một hình tô đen thu về 40 px.

| Hướng | Ý |
|---|---|
| A. Đồ nghề giàn khoan | Thân xám ấm, thép tán đinh, dây quấn, pin rời. Chất của K16 |
| B. Đồ chuẩn Seed Station | Vỏ trắng ngà là chính, cam chỉ ở viền và số hiệu, đúc liền |
| C. Chế từ xác Cradle | Khung lộ, mảnh vỏ tàu còn chữ, lõi plasma lộ sáng ở giữa |

- Xem trước ba nguồn trong đề bài: K16 (chỉ lấy chất), tờ bóng dáng ART-01 (tỉ lệ), `ngon-ngu-thiet-ke.md`.
- **Mỗi món phải tự nói ra việc của nó.** Tether phóng luồng plasma và giữ con vật, GDD ghi rõ không phải dây hay mũi lao vật lý: thấy cuộn cảm, ngàm phóng, chỗ luồng đi ra. Không vẽ cuộn cáp. Rifle dài và mạnh nhất, thấy nguồn plasma. Salvage Cutter là hàm cắt thép, thấy chỗ tạo lực (pít tông, bánh răng).
- **Ba món trong một hướng phải ra một bộ, nhưng mỗi món một dáng riêng.** Cấm dùng chung một thân rồi đổi đầu. Che phần đầu đi vẫn phân biệt được.
- Có dấu dùng lâu: chỗ tay cầm mòn, xước ở mép, dây quấn lại. Không lấm lem quá mức.
- Nét, độ dày viền, cách tô bóng theo hai nhân vật mới, đặt cạnh không lạc.
- Điểm cầm và hướng nòng giữ như hình đang dùng.
- Không cảm giác súng quân sự, không mảng lớn cam, hồng, xanh, vàng của màu slot, không vàng và đỏ báo đòn.
- GPT vẽ chính, tối đa 6 lượt mỗi hướng, cách làm ở `art/production/cach-lam-voi-gpt.md` (Lead 2026-12-25). Prompt không ghi tên game, tên người, tên họa sĩ. Không đưa ảnh tham chiếu bên ngoài vào máy sinh ảnh.

## Tự kiểm

1. Đưa hình tô đen 40 px, không nhãn: gọi đúng tên từng món.
2. Bỏ màu, ba món trong một hướng vẫn khác dáng.
3. Đặt cạnh Việt: cỡ đúng tờ ART-01, tay nắm vừa.

Gửi Art Lead tờ ba hướng và một câu cho mỗi hướng: mạnh ở đâu, yếu ở đâu. Chưa tách lớp, chưa vẽ bốn món còn lại.

## Lead chốt hướng B (2026-12-25): tờ đủ bảy món bậc 1

Lead chọn "Hướng B", đồ chuẩn Seed Station. Bước này vẽ đủ bảy món bậc 1 trên một tờ, Lead duyệt thiết kế rồi mới vẽ bậc 2 và tách lớp. Lần trước tách lớp trước khi soi thiết kế nên phải làm lại.

Bảy món: Plasma Tether (TOL-601), Stasis Gun (602), Plasma Rifle (603), Mining Drill (604), Thermal Cutter (605), Salvage Cutter (606), Bộ kích nguồn (401). Việc của từng món và chỗ hỏng cũ ở `dot31-vu-khi-lam-lai.md`.

Sửa ở ba món đã có:

| Chỗ | Đang thấy | Sửa |
|---|---|---|
| Tay cầm | Cả ba dùng chung khung chữ D vuông | Mỗi món một kiểu tay cầm hợp cách dùng, che đầu dụng cụ vẫn phân biệt được |
| Chất đồ chơi | Vỏ trắng trơn, cam sạch | Thêm kim loại xám tím ở khớp và khung chịu lực, chỗ tay cầm mòn, xước mép, ốc thật. Vỏ ngà còn khoảng 60% diện tích |
| Tether trên tay Việt | Vỏ ngà lẫn vào đồ ngoài cùng màu | Khung quanh tay cầm và viền thân tối hơn, để ở 95 px mỗi u vẫn tách khỏi người |
| Số hiệu | 601, 603, 606 to như nhãn tạm | Nhỏ hơn, là số in trên vỏ, không phải mã TOL |

Giữ: nòng plasma của Rifle, tay đòn pít tông của Salvage Cutter, hai cuộn cảm của Tether.

- Bốn món mới dựng bản khối theo tỉ lệ tờ ART-01 rồi GPT vẽ. Tối đa 3 lượt mỗi món, cảnh bối cảnh được gọi GPT trước. Lượt bị bộ lọc chặn thì không gửi lại, dựng tay.
- Tờ gửi: `art/C/20-vu-khi/huong-B-bay-mon-v1.png`, 1920 x 1080. Bảy món cùng tỉ lệ, hình tô đen 40 px, một hàng Việt cầm từng món ở cỡ trong game trên nền tàu xám và nền trời tối. Bộ kích nguồn không phải đồ cầm bắn thì đặt cạnh người.
- Tự kiểm như bước 1, thêm: che đầu dụng cụ, bảy thân vẫn khác nhau.
- Chưa vẽ bậc 2, chưa tách lớp, chưa thay hình trong Demo.

## Đổi hướng: style bộ trong Demo, dáng mới theo công dụng (Lead 2026-12-25)

Mục này thay mục "Lead chốt hướng B" ở trên. Lời Lead:

- "tôi muốn style như trước nhưng chỉnh sửa về hình dáng để nhìn vào biết được công dụng của vũ khí đó"
- "là style này này nhưng thử làm với hình dáng khác xem tham khảo Dave the Diver ấy", kèm ảnh bảy món đang dùng trong Demo.

**Style giữ nguyên bộ trong Demo:** vỏ trắng ngà bo tròn, khớp xám xanh, mỗi món một màu ở tay cầm và quai (Tether xanh dương, Stasis tím, Rifle nâu, Drill lục, Thermal xanh mòng két, Salvage vàng ô liu, Bộ kích nguồn đỏ), nét viền mảnh tối, bóng mềm, đèn nhỏ cùng màu tay cầm. Lead chọn màu này nên bỏ luật "một họ màu" và "không dùng màu slot cho mảng lớn" ở đề bài gốc.

**Dáng làm mới.** Từ Dave the Diver chỉ lấy cách nghĩ, tự vẽ dáng của mình:

1. Mỗi món một ý duy nhất, đọc ra trong một cái nhìn.
2. Đầu làm việc phóng to quá cỡ thật, chiếm khoảng nửa chiều dài món đồ. Thân ngắn, mập.
3. Mượn dáng đồ ai cũng biết, rồi ghép công nghệ vũ trụ vào.
4. Không hai món nào chung thân, chung tay cầm hay chung kiểu quai.

Không đưa hình game khác vào máy sinh ảnh, không ghi tên game trong prompt, không chép dáng món nào. Hình mẫu style đưa cho GPT là bảy món của nhóm mình.

| Món | Dáng 1 | Dáng 2, mượn từ |
|---|---|---|
| Plasma Tether | Hai ngàm mở, plasma ở giữa | Tay gắp ba ngón |
| Stasis Gun | Loa phát rộng có vành đồng tâm | Đèn pha, chụp rộng |
| Plasma Rifle | Nòng dài, ống plasma lộ | Súng cao áp có bình plasma lớn sau lưng |
| Mining Drill | Mũi xoắn to, cầm hai tay | Búa khoan đá, cầm dọc |
| Thermal Cutter | Lưỡi dẹt nung đỏ có chắn nhiệt | Bàn là nung, mặt nóng rộng |
| Salvage Cutter | Hai hàm cắt, pít tông lộ | Kìm cộng lực, hai cán dài |
| Bộ kích nguồn | Hộp pin, hai dây kẹp | Bình ắc quy có quai xách, kẹp treo hai bên |

- Tờ gửi: `art/C/20-vu-khi/dang-moi-v1.png`, 1920 x 1080, nền kem, đã vẽ nét và màu, không phải khối. Bảy cột, mỗi cột dáng 1 ở trên, dáng 2 ở dưới, cùng tỉ lệ, có tên món. Hình ở cỡ trong game nằm cạnh mỗi dáng.
- GPT vẽ mỗi lượt một bộ bảy món, tối đa 3 lượt mỗi bộ. Dáng nào thấy yếu thì thay bằng ý khác, ghi một câu lý do.
- Kiểm: hình tô đen 40 px, hỏi "món này để làm gì". Sai món nào sửa món đó.
- Lead chọn dáng từng món xong mới vẽ bậc 2 và tách lớp.

## Vòng dáng thứ hai: đồ hai tay (Lead 2026-12-25)

Mục này thay bảng dáng ở mục trên. Style, màu, cách kiểm giữ nguyên. Dáng từng món và lý do: `art/C/20-vu-khi/nghien-cuu-dang.md`, theo đúng bảng cuối file đó.

- Tờ gửi: `art/C/20-vu-khi/hai-tay-v1.png`, 1920 x 1080. Bảy món cùng tỉ lệ, Salvage, Tether, Thermal mỗi món hai dáng, tổng mười dáng. Drill và Bộ kích nguồn lấy hình đã có.
- Mỗi dáng có hình màu, bóng đen 40 px, Việt cầm hai tay ở cỡ trong game. Không cho GPT vẽ lại Việt: đặt món chắn trước thân, tay trước vẽ sửa từ hình đã duyệt. Chưa sửa đẹp được thì đánh dấu chỗ nắm trên hình món và ghi rõ.
- Plasma Rifle theo ý Lead là giống súng bắn tỉa, nên luật "không cảm giác súng quân sự" chỉ còn nghĩa: vẫn bo tròn, sáng, không màu rằn ri, không chép mẫu súng thật.
- Lượt bị bộ lọc chặn thì không gửi lại, dựng tay từ khối và mẫu style.
- Lượt GPT nhường bối cảnh.

GDM thêm (2026-12-25, GD-114):

- **Stasis Gun bắn kim, không phải tia.** Kim cắm vào con vật rồi tỏa quầng tím làm nó khựng lại. Vẽ kim rời thành một hình riêng để làm hiệu ứng.
- **Lưỡi cưa của Salvage Cutter là lớp riêng** để quay được, phần lưỡi bị tấm chắn che vẫn phải vẽ đủ.
- **Mỗi hình ghi rõ hai điểm cầm**, tay trước và tay sau, theo phần trăm rộng và cao của hình. Bộ kích nguồn xách một tay, một điểm.

## Lead chốt bảy dáng (2026-12-25)

Lead xem `art/C/20-vu-khi/hai-tay-v1.png` và chọn "Lấy cả ba dáng A".

| Món | Dáng chốt |
|---|---|
| Plasma Rifle | Kiểu súng bắn tỉa |
| Stasis Gun | Kiểu súng gây mê, bắn kim rời. Thu bình khí nhỏ lại để thấy nòng |
| Mining Drill | Dáng 1 cũ |
| Bộ kích nguồn | Dáng 1 cũ, xách một tay |
| Salvage Cutter | A, cưa đĩa. Đĩa là lớp riêng để quay |
| Plasma Tether | A, súng phóng vác hông |
| Thermal Cutter | A, lưỡi nung cán dài |

Bước tiếp: bậc 2 của từng món, file nhiều lớp, icon và hình cầm tay từ cùng file, thay hình trong Demo. Điểm cầm hai tay lấy theo số `to_hai_tay.py` in ra. Chưa giao phiên nào, chờ hạn mức.

**GDM 2026-12-25:** chỉ vẽ hình vũ khí rời. Dáng tay cầm hoãn tới khi Lead chốt dùng bộ nhân vật của artist hay bộ trong game. Vẫn ghi hai điểm cầm. Thứ tự: sau ART-71.
