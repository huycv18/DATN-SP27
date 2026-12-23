# Art style chung của The Novent

> Bản cũ, hết hiệu lực về style từ 2026-12-24. Bản đang dùng xem `README.md` cùng thư mục.

Ngày 2026-11-27. Đây là hướng concept của artist. Artist làm theo hướng này trước rồi tự trình Lead sau. Những chỗ khác với luật Lead đã chốt nằm ở mục 7. File này thay phần công thức ở `dinh-huong-art.md` mục 1 và phần đề xuất ở `C/01-moodboard/so-sanh-3-style.md` mục 4. Khi lệch thì theo file này.

**Kết luận:** Toàn game theo một style lấy từ 3 nguồn. Cách vẽ và cách dùng màu theo Hades 2 nhưng bớt chi tiết. Ánh sáng và góc nhìn theo Death's Door, làm trên asset 2D. Màu vũ trụ theo ref AI của Lead: nền tím chàm, nhân vật chính màu cam.

Ảnh ref artist đã chọn: `C/01-moodboard/ref-3-style.webp` (3 ảnh Hades 2, 2 ảnh Death's Door, 2 ảnh ref AI của Lead). Game tham chiếu chỉ dùng để học cách làm. Không chép asset, không vẽ lại nhân vật hay cảnh của game khác.

## 1. Công thức

| Nguồn | Lấy gì | Không lấy |
|---|---|---|
| Hades 2 | Nét mực đậm, hình khối góc cạnh dứt khoát, mảng bóng lớn có hình rõ, viền sáng màu ở mép | Mật độ chi tiết, hoa văn dày, lớp texture cọ phủ khắp mặt |
| Hades 2 | Cách dùng màu: nền tối, mỗi vùng một họ màu chủ, màu rực chỉ cho thứ có nghĩa, mỗi thứ gameplay một màu cố định | Bảng màu cụ thể của từng vùng trong Hades 2 |
| Death's Door | Ánh sáng gánh phần đẹp: một nguồn sáng chính, vũng sáng dẫn đường, sương, vệt sáng, bloom. Góc nhìn cao nhìn chéo xuống, camera xoay chéo (mục 9) | Model 3D, cách dựng cảnh 3D, màu xanh lá của rừng |
| Ref AI của Lead | Màu cụ thể: nền tím chàm vũ trụ, nhân vật chính cam, đèn trạm cam ấm, Driftlife xanh ngọc, vỏ tàu đỏ và kem có rỉ, băng trắng xanh | Chi tiết vô lý của ảnh AI, góc nhìn ngang của key art, mật độ gạch bóng |

Tóm gọn: Hades 2 quyết định **cách vẽ và cách phối màu**, Death's Door quyết định **ánh sáng và góc nhìn**, ref của Lead quyết định **màu cụ thể**.

### Đọc từ ảnh ref

| Ảnh | Thấy gì | Lấy về The Novent |
|---|---|---|
| Hades 2, 2 cảnh chơi | Nền rất tối (đỏ mận, xanh đêm), chi tiết môi trường dày nhưng tối và trầm. Chỗ sáng chỉ là vài điểm: lửa cam, cổng xanh, vòng tròn trên sàn. Nhân vật nhỏ nhưng nổi nhờ viền sáng và VFX | Nền trầm, chỗ sáng chỉ cho thứ có nghĩa. Môi trường trầm hơn nhân vật và vật tương tác |
| Hades 2, chân dung | Nét mực đen dày, tô phẳng, mảng bóng đen lớn. Màu nhấn bão hòa cao (đỏ, lục, lam) đặt cạnh nhau trên nền tối | Nét và mảng bóng cho nhân vật, bớt hoa văn trên trang phục |
| Death's Door, 2 cảnh chơi | Camera cao nhìn chéo xuống, cảnh xoay chéo. Hình khối đơn giản, ít chi tiết. Đốm sáng lớn in trên sàn, bóng mềm. Phát sáng xanh lục rất rực có bloom. Mắt kẻ địch sáng | Góc nhìn, vũng sáng in trên sàn (thay đốm nắng bằng đèn trạm và Driftlife), bloom cho VFX và Driftlife, mắt sáng cho kẻ địch |
| Ref AI của Lead | Nền tím chàm, vệt sáng chéo từ góc trên trái. Xác tàu đỏ cam rỉ, băng trắng xanh, san hô xanh ngọc phát sáng. Cửa khoang cam rực. Phi hành gia bộ đồ cam sọc tối | Bảng màu Vành đai ngoài, hướng sáng chính từ trên trái, cửa và đèn trạm cam là điểm ấm duy nhất trên nền lạnh |

## 2. Hình khối và nét: Hades 2 bớt chi tiết

Mức chi tiết đích nằm giữa Hades 2 và Death's Door. Ít hơn Hades 2 rõ rệt nhưng không phẳng như Death's Door. Lý do bắt buộc phải bớt: Noor chỉ cao 108 px ở 1080p (1 u), thấp hơn nhân vật Hades 2 trên màn hình. Chi tiết dày thu về cỡ này sẽ thành nhiễu.

| Đặc điểm của Hades 2 | Giữ hay bớt | Áp vào The Novent |
|---|---|---|
| Nét mực đậm bao silhouette | Giữ | Nét ngoài dày, tiền cảnh dày hơn hậu cảnh |
| Nét dày mỏng theo phía sáng tối | Giữ | Nét dày hơn ở phía bóng, mỏng ở phía sáng |
| Hình góc cạnh, ít đường cong mềm | Giữ | Vỏ tàu, bộ đồ, công cụ góc cạnh. Driftlife hiền thì tròn hơn theo `C/07-driftlife-boss/ngon-ngu-hinh.md` |
| Mảng bóng lớn có hình rõ | Giữ | Bóng khối vẽ thành mảng dứt khoát, không chuyển màu mềm |
| Viền sáng màu ở mép | Giữ | Mép phía nguồn sáng có viền sáng mang màu đèn của vùng |
| Tỷ lệ cường điệu | Giữ, nhẹ | Mũ, bình Oxy, bộ đẩy to hơn thật để đọc được ở cỡ nhỏ |
| Hoa văn, chạm khắc dày | Bớt mạnh | Tối đa 1 họa tiết nhận diện mỗi asset |
| Texture cọ phủ mọi mặt | Bớt mạnh | Chỉ trên mặt phẳng lớn, 1 lớp nhẹ. Xem mục 7 dòng "Vector" |
| Nhiều nét trong | Bớt | Nét trong chỉ ở chỗ gãy khối lớn, không gạch bóng |
| Nhiều tông chuyển | Bớt | 3 tông mỗi vật liệu cộng viền sáng |

### Số đề xuất (chốt sau khi vẽ thử)

| Thông số | Giá trị ở 1080p | Ghi chú |
|---|---|---|
| Nét ngoài nhân vật, Driftlife, vật tương tác | 2 px | Mỏng hơn bản 2026-11-27, xem mục 10 |
| Nét ngoài môi trường tiền cảnh | 2 px | |
| Nét ngoài hậu cảnh xa | 0 tới 1 px | Càng xa càng mất nét |
| Nét trong | 1 px | Chỉ ở chỗ gãy khối |
| Số tông mỗi vật liệu | 3 tông cộng 1 viền sáng | Sáng, giữa, tối |
| Chi tiết nhỏ nhất | 4 px | Bằng khoảng 1/27 chiều cao Noor. Nhỏ hơn thì bỏ |
| Họa tiết nhận diện | Tối đa 1 mỗi asset | |

Màu nét: lấy màu vùng ngay bên trong nét rồi tối còn 38%, xem mục 10. Không dùng đen trung tính. Cách này giữ được cảm giác nét mực của Hades 2 và vẫn khớp câu "nét viền theo màu tối của vùng" trong GDD.

## 3. Cách dùng màu: học từ Hades 2

| Nguyên tắc | Áp vào The Novent |
|---|---|
| Nền tối, độ bão hòa vừa phải | 80 tới 90% màn hình là màu trầm của vùng |
| Màu rực chỉ cho thứ có nghĩa | 5 tới 10% màn hình: Driftlife, vật nhặt được, đèn trạm, báo trước đòn, tín hiệu UI. Không dùng neon để trang trí |
| Mỗi vùng một họ màu chủ và một màu tương phản cho ánh sáng | Vành đai ngoài: nền xanh vũ trụ, ánh sáng cam của Ember và xanh ngọc của Driftlife. Các vùng khác theo `C/04-bang-mau/cau-truc-bang-mau.md` lớp 2 |
| Mỗi thứ gameplay một màu cố định trên toàn game, như cách Hades 2 gán màu riêng cho từng thế lực | 4 màu slot người chơi, màu báo đòn, màu choáng, viền vật nhặt được, màu bậc hiếm. Đã có ở bảng màu lớp 1 |
| Bóng ngả sắc, không xám | Bóng ngả về màu nền của vùng (xanh chàm). Phía sáng ngả về màu đèn (cam ấm trong trạm, xanh ngọc gần Driftlife) |
| Sáng nhất là hiệu ứng | Độ sáng cao nhất trên màn hình dành cho VFX đòn đánh, báo trước đòn và vật nhặt. Nhân vật sáng thứ hai, nền tối nhất |
| Tách bằng độ sáng trước, màu sau | Chuyển ảnh sang đen trắng vẫn phải thấy nhân vật và vật tương tác |

## 4. Ánh sáng: kiểu Death's Door làm trên asset 2D

Death's Door đẹp nhờ ánh sáng, không nhờ chi tiết. The Novent làm được điều đó vì Unity dựng cảnh 3D, sprite 2D vẫn nhận đèn thật. Cách làm chi tiết ở `C/03-quy-chuan-ky-thuat/anh-sang-2d-kieu-3d.md`.

| Cái đẹp của Death's Door | Làm trong The Novent | Ai làm |
|---|---|---|
| Một nguồn sáng chính rõ hướng, mảng sáng tối lớn | Directional light cố định hướng, cùng hướng sáng artist vẽ trong base color | Dev, artist giữ hướng |
| Vũng sáng dẫn mắt người chơi | Vũng sáng dưới đèn trạm, quanh Driftlife, quanh vật nhặt và cửa neo | Dev đặt đèn, artist vẽ emissive map |
| Sương nhiều lớp, xa thì nhạt | Fog theo khoảng cách, sprite mây khí bán trong suốt | Dev và artist |
| Vệt sáng xuyên khe | Sprite hình nón cộng sáng ở khe vỏ tàu, cửa sổ trạm | Artist vẽ sprite, dev đặt |
| Bloom trên vật phát sáng | Post-processing Bloom chỉ ăn vào vùng emissive | Dev |
| Môi trường ít màu, ánh sáng mang màu | Vỏ tàu độ bão hòa thấp, màu đến từ đèn và phát quang | Artist |
| Hậu cảnh mờ tạo chiều sâu | DOF nhẹ, ngoài không gian dùng rất nhẹ để không làm mờ vật cản | Dev |

Mỗi asset có 3 lớp: base color, normal map (sinh bán tự động rồi sửa), emissive map (chỉ asset có đèn).

## 5. Màu cụ thể: ref AI của Lead

| Vai trò | Màu | Hex | Nguồn |
|---|---|---|---|
| Nền không gian | Tím chàm vũ trụ, như ref AI của Lead | `#1E1C3D`, đã chạy `kiem-mau.py` | Ref Lead, đề xuất |
| Băng | Trắng xanh | Chọn khi vẽ | Ref Lead |
| Nhân vật chính Noor | Cam | `#F26B1D` | Đã chốt, màu slot 1 |
| Đèn trạm Ember | Cam ấm | Chọn khi vẽ | Ref Lead |
| Driftlife phát quang | Xanh ngọc | `#80C5C8` | Lấy mẫu từ ảnh Lead duyệt |
| Vỏ tàu | Đỏ, kem, be có rỉ, độ bão hòa thấp | Chọn khi vẽ | Ref Lead |

Cặp tím chàm và cam gần như bổ túc, nên Noor cam sẽ nổi nhất trên nền. Đây là cặp màu chủ đạo của cả game.

Hai chỗ cần để ý:

| Chỗ | Vấn đề | Cách xử lý |
|---|---|---|
| Jonas lam ngọc `#1FB5D6` và Driftlife xanh ngọc | Lệch hue chỉ 8 độ, cùng bay ngoài không gian | Bộ đồ Jonas để lam xám là chính, lam ngọc chỉ nhấn ở mũ và đèn (đã ghi trong bảng màu) |
| Noor cam trong trạm Ember sáng đèn cam | Cam chìm vào cam | Nền trạm giữ trầm, cam chỉ là ánh đèn. Noor tách bằng độ sáng và nét |

## 6. Cách kiểm

| Kiểm | Đạt khi |
|---|---|
| Thu về cỡ trong game (Noor cao 108 px) | Noor, Driftlife, vật nhặt nhận ra trong 1 giây. Không có chi tiết thành nhiễu |
| Chuyển đen trắng | Nhân vật và vật tương tác tách khỏi nền bằng độ sáng |
| Tắt lớp phát sáng | Vẫn đọc được hình khối |
| Đếm diện tích màu rực | Không quá 10% màn hình |
| Đặt cạnh ref AI của Lead | Cùng họ màu |
| Đặt cạnh ảnh Hades 2 ở cùng cỡ | Nét và khối cùng tinh thần, chi tiết ít hơn rõ |

## 7. Chỗ khác với luật đã chốt, artist sẽ trình Lead

| Chỗ | Đã chốt | Style này muốn | Đề xuất |
|---|---|---|---|
| Vector | `ho-so-nhan-vat.md` ghi "2D vector, bóng đổ phẳng 2 mức, nét viền theo màu tối của vùng", nhãn Chốt khung | Hades 2 có lớp texture cọ | Bóng 2 mức và nét màu tối của vùng thì khớp. Lớp texture cọ nhẹ trên mặt lớn là phần lệch, cần Lead cho phép hoặc bỏ |
| Góc nhìn | Top-down 45 độ, không xoay (Lead 2026-11-23) | Isometric, giống 2 ảnh mẫu, Hades 2 và Death's Door | Concept vẽ isometric theo mục 9. Đổi camera kéo theo GDD (`ky-thuat.md` luật 35, bố cục trạm UI-10, cảng UI-40), phần đó cần Lead và dev sửa sau khi Lead đồng ý |
| Công vẽ | `so-sanh-3-style.md` chấm Hades 2 ở mức rất khó với 1 artist | Nét và khối Hades 2 | Đã bớt chi tiết ở mục 2. Vẫn phải đo bằng giờ thật khi vẽ thử bước 5 tới 9 của `C/02-style-frame/task-sf1-vanh-dai-ngoai.md` |
| Bóng vẽ sẵn và đèn engine | Ánh sáng engine cần base color ít bóng | Hades 2 vẽ sẵn mảng bóng đậm | Nhân vật và vật tương tác giữ mảng bóng khối kiểu Hades 2. Môi trường vẽ phẳng hơn, để đèn engine làm phần còn lại. Thử cả hai trên cảnh nhỏ trước khi chốt |

## 8. Bước tiếp

Vẽ thử 3 thứ theo style này trước khi vẽ cả style frame: Noor quay xuống, một mảnh xác tàu, một Arc Eel. Đây là bước 5, 6 và 9 của `C/02-style-frame/task-sf1-vanh-dai-ngoai.md`. Ghi lại số giờ vẽ mỗi thứ để biết mức chi tiết này có kịp không.

## 9. Góc nhìn isometric kiểu Death's Door

Hướng của artist từ 2026-11-27. Góc nhìn lấy theo Death's Door: camera cao nhìn chéo xuống, cảnh xoay chéo. Death's Door dùng camera phối cảnh, The Novent dùng orthographic vì asset là sprite 2D. Số dưới đây là đề xuất để vẽ concept, dev chốt lại khi dựng camera.

| Thông số | Isometric (concept artist) | Top-down 45 độ (Lead chốt 2026-11-23) |
|---|---|---|
| Camera Unity | Rotation (45, 45, 0), orthographic. Thử nghiêng 45 tới 55 độ cho giống Death's Door | Rotation (45, 0, 0), orthographic |
| Ô sàn trên màn hình | Hình thoi, rộng khoảng 1,41 lần cao | Hình chữ nhật |
| Vòng tròn nằm ngang (vành mũ, đai, vùng trúng trên sàn) | Ellipse tỉ lệ 0,71 | Ellipse tỉ lệ 0,71 |
| Vật thấy những mặt nào | Mặt trên và 2 mặt bên | Mặt trên và mặt trước |
| Mảnh tường trong kit | 2 hướng, hướng thứ hai lật gương được | 1 hướng |
| Bố cục trạm và cảng | Giữ mặt bằng phòng của UI-10, UI-40, dựng lại trên lưới thoi | Theo UI-10, UI-40 |

Ellipse bằng sin của góc nghiêng: nghiêng 45 độ ra 0,71, nên số nén mặt đất 0,71 trong các brief cũ vẫn dùng được. Chỉ khác là camera xoay 45 độ quanh trục đứng, nên sàn thành lưới thoi và vật thấy 2 mặt bên.

### Số hướng vẽ nhân vật và sinh vật (artist chọn)

| Cách | Hướng vẽ | Lật gương ra | Bộ hình người chơi (25 clip theo GDD) |
|---|---|---|---|
| Hiện tại, top-down | 3: xuống, ngang, lên | 4 hướng | 75 |
| A | 2: chéo xuống, chéo lên | 4 hướng chéo | 50 |
| B | 4: xuống, chéo xuống, chéo lên, lên | 6 hướng | 100 |
| C | 5: xuống, chéo xuống, ngang, chéo lên, lên | 8 hướng | 125 |

Cách A rẻ nhất và hợp isometric, vì hành lang trạm và trục lưới đều chạy chéo trên màn hình nên phần lớn lúc đi là đi chéo. Đi thẳng lên hoặc xuống màn hình thì dùng hướng chéo gần nhất. Cách C mượt nhất nhưng tốn gấp 2,5 lần cách A.

### File còn viết theo top-down, sửa sau khi chọn số hướng

| File | Chỗ phải sửa |
|---|---|
| `C/05-nhan-vat/brief-ve-nhan-vat-chinh.md`, `danh-sach-nhan-vat.md`, `dem-hoat-anh.mjs` | Dòng camera, turnaround 3 hướng, số bộ hình |
| `C/07-driftlife-boss/ngon-ngu-hinh.md`, `brief-tung-loai.md`, `danh-sach-loai.md`, `dem-loai.mjs` | Quy ước 3 hướng |
| `C/11-vu-khi-trang-bi/ngon-ngu-thiet-ke.md`, `brief-tung-mon.md`, `danh-sach.md`, `dem-mon.mjs` | Dòng phong cách chung, hình trên tay 3 hướng |
| `C/10-vfx/ngon-ngu-hinh-vfx.md` | Vệt hướng dựa trên 3 hướng vẽ, đĩa vùng trúng trên sàn |
| `C/02-style-frame/task-sf1-vanh-dai-ngoai.md` bước 5 | Noor "3 hướng" |
| `C/03-quy-chuan-ky-thuat/anh-sang-2d-kieu-3d.md` mục 4, `C/01-moodboard/so-sanh-3-style.md` mục 5, `de-xuat-toi-uu-art.md` dòng 31, `boi-canh-cho-art.md` B7 | Câu so sánh và câu "cần Lead chốt" |

## 10. Bóng đổ, cây và nét (chỉnh theo ảnh tham chiếu, 2026-11-30)

Ảnh tham chiếu: bản ghép thử hai nhân vật trên cảnh tím (`C/06-moi-truong/ghep-thu-2-nhan-vat/`). Bóng đổ học từ ảnh tham chiếu có bóng đỏ sẫm rõ hình, cây hai bên to và cao hơn, nét mỏng và cùng họ màu với mép trong.

**Kết luận:** Bóng đổ là một hình rõ, đỏ sẫm, đổ chéo xuống phải. Nét mỏng, lấy màu vùng tiếp xúc rồi tối đi. Cây hai bên to và cao hơn. Bóng, nét và cây lớn đã áp vào `compose.py`. Cây được phóng bằng `grow_canopy`, box cây nhập tay theo bố cục nền.

### Bóng đổ

| Thông số | Giá trị | Ghi chú |
|---|---|---|
| Màu bóng | Đỏ sẫm `#60183A` (96, 24, 58) | Ngả đỏ như ảnh tham chiếu, vẫn thuộc họ tím của vùng. Ghi đè dòng "bóng ngả về xanh chàm" ở mục 3 cho bóng đổ của nhân vật |
| Hình bóng | Đổ chéo xuống phải, theo hướng sáng trên trái | Hướng cố định, `KX`, `KY` trong script |
| Mép bóng | Làm mờ 0,6 px, rõ hơn bản 1 px cũ | Mép rõ là cái làm bóng đọc được như hình |
| Độ đậm | Tới 90% ở lõi bóng | Bản cũ 80% |
| Tiếp xúc đất | Bóng nhỏ dưới chân giữ nguyên | Để nhân vật đứng trên đất, không lơ lửng |

### Nét

| Thông số | Giá trị | Ghi chú |
|---|---|---|
| Độ dày nét ngoài nhân vật, Driftlife, vật tương tác | 2 px ở 1080p | Bản cũ 3 px. Đổi trong `outline(a, rgb, w=2)` |
| Màu nét | 38% màu vùng ngay bên trong nét | Đỏ ra đỏ tối, tím ra tím tối, cam ra nâu cam tối |
| Nét trên nền tím | Gần màu nền, chỉ tách bằng độ sáng | Không đen |
| Nét trên áo cam của Noor | Nâu cam tối | Không đen |

### Cây hai bên

| Việc | Chi tiết | Ghi chú |
|---|---|---|
| Cây lớn (tán to, 7 cây ở 4 góc và mép) | Tán rộng gấp 1,25 lần, cao gấp 1,35 lần, neo ở mép đáy tán | Đã áp trong `grow_canopy`. Chốt số khi duyệt |
| Cây nhỏ và cây xa | Giữ nguyên | |
| Cây xa giữa cảnh | Nhỏ hơn cây mép, để có chiều sâu | |
| Cách làm | Script xóa tán cũ bằng màu nền gần nhất, dán tán mới to hơn. Box cây nhập tay theo bố cục nền (`TREE_BOXES`). Vùng tinh thể và sao (`EXCL_BOXES`) giữ nguyên | Đổi nền thì đổi box |
| Còn lỗi | Mép cắt thẳng ở vài chỗ sát mép box (quanh x 1130 và x 200) | Nới box để tán nằm trọn trong box |
| Kiểm | Tán ngoài không bị cắt quá 1/3. Nhân vật vẫn là vật nổi nhất trên màn hình | |

### Kiểm

| Kiểm | Đạt khi |
|---|---|
| Đặt cạnh ảnh tham chiếu | Bóng đỏ sẫm rõ hình, không mờ tím |
| Phóng to nét | Không thấy nét đen. Nét đổi màu theo mép trong |
| Nhìn ở cỡ trong game | Nhân vật vẫn đọc được. Nét mỏng không mất |
