# Bản đồ chuyển đổi: trạm, chế đồ, cảng, truyện, chỉ dẫn, UI (Dev 4)

Đường dẫn tính từ `projects/game-moi/`. Mã web nằm trong `greybox-web/`, số nằm trong `config/chuong-1/`.

## Đi lại trong trạm

**Làm gì:** người chơi đi trong Station Ember (một tầng, 8 chỗ làm việc), tới gần chỗ nào thì hiện lời nhắc, bấm E để mở. Bấm chuột vào một phòng thì tự đi tới.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/tram-va-cang.md` A1 (T1 tới T5, LOCKED và PROPOSED), A2 (T6, T7) |
| Mã web | `src/tram/index.mjs` (đi, sàn, lời nhắc, camera), `src/tram/ve.mjs` (vẽ, người trên trạm, bảng tên), `src/tram/du-lieu.mjs` (sàn, vòng tường, máy chắn, sinh từ hình của Art) |
| Số | `ThamSoDon.csv`, nhóm `StationMovement` |
| Unity đang có | Có cảnh `Station.unity`, chưa có phòng và va chạm theo thiết kế hiện nay |
| Phải làm | Bố cục 8 phòng đúng vị trí tương đối, sàn đi được theo trạng thái từng phòng, điểm E, lời nhắc, tự đi theo chuột, camera theo phòng |
| Co-op | Vị trí và vận tốc: máy của người đó, host kiểm tốc độ (`ky-thuat.md` mục 10). Đi xuyên qua nhau, không va chạm (T5). Sàn tính từ khoang đã sửa và mốc truyện nên mỗi máy tự dựng được từ bản lưu của host |
| Phép kiểm chép sang được | `test/tram-di.test.mjs`: "đi giữa mọi cặp phòng: không kẹt, không quá 8,5 giây", "từ chỗ về trạm tự đi tới cả tám phòng dưới 8,5 giây", "GD-136: không đi xuyên Ingrid và Linh, vẫn đi được từ cửa tới mọi chỗ tương tác" |
| Web khác GDD | Web chỉ 1 người. T5 (đi xuyên nhau) chưa có gì để kiểm |

Chỗ tương tác:

| Mã trong web | Phòng | Lời nhắc khi phòng chạy | Lời nhắc khi phòng hỏng | E mở |
|---|---|---|---|---|
| `ngu` | KH01 Buồng ngủ đông | Ngủ | không có (luôn chạy) | Màn Đi ngủ |
| `cuakhi` | KH02 Cửa khí | Chuẩn bị ra ngoài | không có (luôn chạy) | Màn Cửa khí |
| `kho` | KH03 Kho | Mở Kho | không có (luôn chạy) | Màn Kho |
| `KH04` | Khoang neo | không có | Sửa Khoang neo | Màn sửa khoang |
| `KH05` | Xưởng | Chế đồ | Sửa Xưởng | Xưởng, hoặc màn sửa |
| `KH06` | Liên lạc và Shop | Mua hàng | Sửa Liên lạc | Shop, hoặc màn sửa |
| `KH07` | Cảng | Vào cảng | Sửa Cảng | Màn Buổi tối. Chưa mở được thì chỉ báo lý do |
| `ENG1` | KH13 Động cơ | không có | Sửa Động cơ | Màn lắp động cơ |
| `NPC-INGRID`, `NPC-LINH` | theo người | Nói chuyện | | Một câu thoại mỗi lần bấm |

**Công thức:**

| Đại lượng | Công thức | Số (bảng `StationMovement`) |
|---|---|---|
| Tốc độ muốn đi (u/s) | `v = WalkSpeed + (MoveSpeed - WalkSpeed) × s(k)`, `k = kẹp((t_giữ - JogDelaySeconds) / JogBlendSeconds, 0, 1)`, `s(k) = k²(3 - 2k)` | 1,4 lên 2,3 u/s, sau 1 s, trong 0,5 s |
| Đặt lại `t_giữ` về 0 | hướng mới lệch hướng cũ từ 90 độ trở lên, hoặc nhả phím | |
| Đà | mỗi bước đổi vận tốc tối đa `a × dt`, `a = Acceleration` khi có phím, `Deceleration` khi nhả | 16,7 và 25 u/s² |
| Hãm khi tự đi | `v ≤ √(2 × Deceleration × quãng_còn) + 0,2` (u/s) | |
| Xoay thân | tối đa `TurnSpeed × dt` độ | 540 độ/s |
| Cỡ khung camera | phòng nhỏ: `RoomCameraSize`. Trung tâm và Cảng: `Camera.Size`. Đổi theo `s(k)` trong `RoomCameraSeconds` | 5,1 và 5,7, trong 0,9 s. Giảm chuyển động thì đổi ngay |
| Bán kính lời nhắc | khoảng cách trên sàn tới điểm E ≤ 83/55 ≈ 1,5 u | số nằm trong mã |

**Thứ tự trong một bước mô phỏng:**

1. Chưa có người trong trạm, ván khác, hay vừa về trạm: đặt người. Ván mới hoặc nạp bản lưu: dậy ở Buồng ngủ đông. Vừa hết chuyến: ở Cửa khí. Vừa mở phiên bán: ở cửa Cảng.
2. Khoang đã sửa hoặc chỗ đứng của NPC đổi thì dựng lại sàn. Người đang đứng đúng ô vừa bị chặn thì dời tới ô trống gần nhất.
3. Chuột trên phòng nào thì bảng tên phòng đó sáng. Bấm chuột thì tìm đường tới điểm E của phòng.
4. Có phím di chuyển: bỏ đường đang đi, đi theo phím. Không có phím mà còn đường: đi theo đường. Còn lại: hãm.
5. Chạm mép sàn thì trượt dọc mép. Đâm thẳng vào vách thì đứng yên, không rung.
6. Xoay thân, xác định phòng đang đứng, chọn lời nhắc gần nhất. NPC chỉ nhắc khi cùng phòng.
7. Bấm E thì mở màn của lời nhắc.
8. Camera trượt theo, không ra ngoài mép tranh (chừa 100 px phía trên cho HUD).

**Ca biên:**

| Ca | Cách xử |
|---|---|
| Máy hay NPC cắt ra góc sàn không lối ra | Bỏ mọi ô không nối với Cửa khí |
| Camera ngoài map đã xoay góc khác 45 | Hướng phím trong trạm vẫn đúng như màn hình |
| Đang mở màn hay tạm dừng trước bước đầu tiên | Phía sau vẫn phải là cảnh trạm |
| Thân người cạnh máy, NPC | Chừa 0,15 u quanh máy, vùng tròn 0,45 u quanh NPC |

Unity không cần chép cách làm sàn ô 2 px. Dùng collider hoặc NavMesh, giữ đúng bốn ca trên và mốc 8,5 giây giữa hai phòng bất kỳ.

Chỗ đứng của người được cứu: chưa cứu thì không hiện. Cứu xong (Ingrid mốc C1.4, Linh mốc C1.6) thì đứng cạnh buồng của mình ở KH01. Sửa xong khoang phụ trách (KH05, KH06) thì về khoang. Người đứng nghỉ, thỉnh thoảng làm một động tác, hai lần cách nhau 6 tới 14 giây.

Chưa rõ: Trung tâm sáng đèn từ lúc Xưởng chạy lại là mã tự đặt, chưa có mốc trong GDD (hỏi GDM).

## Sửa khoang và mốc truyện

**Làm gì:** người chơi tới khoang hỏng, xem vật liệu, bấm một lần là khoang chạy ngay.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A3 (T8 tới T12), A4 (T13 tới T15), A8 (T32 tới T34). Phần lớn LOCKED |
| Mã web | `src/game/index.mjs`: `kiemSua`, `sua`, `keHoach`, `datMoc`, `nhiemVu`. `src/tools/tram.mjs`: `mucTieuLuc`, `phongMucTieu` |
| Số | `Ingredient.csv` (hàng `RPR-*`). Điều kiện và mốc nằm trong mã: `src/game/so-tam.mjs` (`KHOANG`, `MOC`) |
| Unity đang có | chưa có (theo `briefs/dot54-ban-giao-unity.md`) |
| Phải làm | Dữ liệu khoang (công thức, mốc phải đạt, chức năng mở), giao dịch sửa, mốc truyện, dòng mục tiêu |
| Co-op | Host quyết, là một giao dịch (`ky-thuat.md` mục 10 và 11): kiểm kho, trừ một lần, đổi trạng thái khoang. Máy khách gửi yêu cầu |
| Phép kiểm chép sang được | `test/tram.test.mjs`: "sửa Khoang neo: thiếu thì không trừ gì, đủ thì trừ đúng một lần và đạt C1.2", "khoang sau chỉ sửa được khi truyện tới, Cảng và Liên lạc xong là C1.7", "lắp động cơ: ... C1.9 và màn hết chương một lần" |
| Web khác GDD | Không thấy khác |

| Khoang | Vật liệu (ID x số) | Cần trước | Thiếu mốc thì báo | Sửa xong |
|---|---|---|---|---|
| KH04 Khoang neo | RES-101 x14, RES-102 x6, RES-104 x1 | không | | Mốc C1.2, mở lối vào Station Cinder |
| KH05 Xưởng | RES-101 x14, RES-103 x7, RES-102 x4, RES-104 x2 | C1.4 | Cần cứu Ingrid | Mốc C1.5, mở tinh chế, chế, nâng cấp |
| KH06 Liên lạc và Shop | RES-103 x8, RES-102 x4, RES-104 x3 | C1.6 | Cần cứu Linh | Mở Shop |
| KH07 Cảng | RES-101 x16, RES-103 x6, RES-102 x6, RES-104 x2 | C1.6 | Cần cứu Linh | Mở Giờ giao thương |
| ENG1 Động cơ giai đoạn 1 | ENG-101 x1, SMP-191 x1, COM-101 x8, COM-103 x8 | C1.8 | Cần xong đơn hướng dẫn | Mốc C1.9, màn hết chương |

Mốc C1.7 đạt khi cả KH06 và KH07 đã sửa.

**Thứ tự kiểm khi bấm sửa** (lý do đầu tiên gặp là lý do hiện ra):

1. Chưa vào ván: từ chối.
2. Khoang đã chạy: "Đang hoạt động".
3. Còn món chờ chọn giữ sau chuyến thất bại: "Chọn một món để giữ trước". Đang ở ngoài trạm: "Đang ở ngoài trạm".
4. Chưa đạt mốc cần trước: câu ở bảng trên.
5. Kho thiếu: "Thiếu vật liệu" (màn hiện "Không đủ vật liệu"). Sửa khoang không tự tinh chế phần thiếu.
6. Đủ: trừ toàn bộ một lần, đổi trạng thái, ghi mốc, lưu.

**Ca biên:** thiếu một món thì không trừ món nào. Bản lưu cũ thiếu trường `rooms` nào thì trường đó là chưa sửa. Khoang đã sửa không bao giờ hỏng lại.

## Vòng một ngày và lưu

**Làm gì:** một ngày có bốn pha Sáng, Chiều, Tối, Ngủ. Mỗi chuyến tốn một pha, ngủ thì sang ngày mới.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A9 (T36 tới T42), `ky-thuat.md` 2.3b |
| Mã web | `src/game/index.mjs`: `trangThaiMoi`, `docBanLuu`, `choiTiep`, `kiemXuatPhat`, `xuatPhat`, `ketThuc`, `kiemBoQua`, `ngu`, `ketPhien` |
| Số | Chuỗi pha nằm trong mã (`PHA_SAU`) |
| Unity đang có | Có `Gameplay/DayCycle/` và `Core/Save`. Khung lưu dùng tiếp, mô hình ngày phải viết lại, `lech-voi-unity.md` mục 4 và 5 |
| Phải làm | Đối chiếu từng dòng bảng chuyển pha, thêm điều kiện Ready cho co-op |
| Co-op | Host nắm pha, ai Ready, pha đã dùng. Sang ngày khi mọi người online Ready ở buồng ngủ (T36), xuất phát khi mọi người Ready ở cửa khí (T37), bỏ qua pha cần cả nhóm đồng ý (T42, PROPOSED) |
| Phép kiểm chép sang được | `test/tram.test.mjs`: "pha trong ngày: sáng không bỏ qua, ngủ sang ngày mới, đêm chờ C1.8", "bỏ chuyến mất đồ vẫn mất pha, tắt trang giữa chuyến cũng vậy", "ngủ: bấm hai lần liền chỉ sang một ngày, lưu hỏng thì không báo Đã lưu" |
| Web khác GDD | Web lưu sau mọi thao tác thành công. GDD (K23) chỉ lưu sau chuyến, sau phiên bán, lúc ngủ, cộng ghi "pha đã dùng" lúc xuất phát. Theo GDD |

| Việc | Được khi | Sau đó |
|---|---|---|
| Xuất phát ban ngày | Sáng hoặc Chiều | Hết chuyến: pha kế |
| Đi đêm | Tối và đã đạt C1.8 ("Đi đêm mở sau đơn hướng dẫn") | Hết chuyến: pha Ngủ |
| Mở phiên bán | Tối, KH06 và KH07 đã sửa | Hết phiên: pha Ngủ |
| Bỏ qua pha | Chiều hoặc Tối | Pha kế |
| Ngủ | Tối hoặc Ngủ ("Chưa tới tối") | Ngày +1, pha Sáng, Shop đầy lại |
| Xuất phát ở pha Ngủ | không ("Đến giờ ngủ") | |

**Thứ tự khi ngủ:** ngày +1, pha về Sáng, xóa số đã mua trong ngày của Shop, xóa kết quả chuyến và dòng thông báo, lưu.

**Ca biên:** đóng game giữa chuyến thì mở lại là thất bại: mất đồ, pha vẫn mất. Đóng giữa phiên bán: nguyên liệu đã nạp mất, không có Tally, sang pha Ngủ, báo "Đã bỏ giữa phiên: nguyên liệu đã nạp bị mất, không có Tally". Bản lưu hỏng: báo lý do, không ghi đè.

## Kho

**Làm gì:** một kho chung, không giới hạn. Đồ của chuyến chỉ vào kho khi về được.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A5 (T17 tới T20, LOCKED) |
| Mã web | `src/game/index.mjs`: `nhanDo`, `ketThuc`, `giuMot`. `src/ui/man/kho.mjs`: `moHinh` |
| Số | `ItemDefinition.csv` (tên, nhóm, `UnitWeightKg`) |
| Unity đang có | Có kho chung trong `InventoryService.cs`, lưu cùng thế giới, máy khách nhận đồng bộ. Đếm bằng Khối và chưa có mẫu sống từng con, `lech-voi-unity.md` mục 6 |
| Phải làm | Hai phần dữ liệu: đồ xếp chồng `itemId -> số lượng`, và danh sách mẫu vật (loài, sống hay chết, sao, kg, mã riêng). Bản vẽ và trang bị nằm ngoài kho |
| Co-op | Host quyết (D-ST-01, D-EXP-64). Ai cũng xem và dùng, không biểu quyết |
| Phép kiểm chép sang được | `test/tram.test.mjs`: "về thành công: đồ, mẫu, Blueprint vào kho và giữ qua lần tải lại", "hết Oxy: giữ đúng một đơn vị, phần còn lại mất" |
| Web khác GDD | T18 (LOCKED D-ST-02) đòi tìm kiếm và lọc. Web chỉ có lọc theo nhóm, chưa có tìm. Theo GDD |

| Nguồn vào | Đi đâu |
|---|---|
| Đồ trong Cargo, mẫu vật khi về được | Kho và danh sách mẫu |
| Mã `BPR-*` | Danh sách bản vẽ, không trùng |
| Mã `TOL-*` | Trang bị (chỉ nhận nếu chưa có) |
| Bình Oxy mang đi mà chưa dùng | Trả về kho |
| Chuyến thất bại | Người chơi giữ đúng 1 đơn vị, phần còn lại mất. Vật nhiệm vụ không nằm trong danh sách chọn |

Màn Kho: nhóm Vật liệu, Linh kiện, Mẫu sống, Mẫu chết, Vật tư (chỉ hiện nhóm có đồ). Mẫu gộp theo loài và sao. Xếp theo tên tiếng Việt, cùng tên thì sao cao đứng trước. Ô chi tiết ghi "Đang có", "Mỗi đơn vị" (kg) và "Dùng cho" (tối đa 4 dòng). Kho rỗng ghi "Kho chưa có gì. Ra ngoài nhặt về."

## Xưởng: chế và nâng cấp

**Làm gì:** ở Xưởng, người chơi tinh chế, chế đồ và nâng cấp. Xong ngay, không hàng đợi.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A6 (T21 tới T25, LOCKED). Giá nâng cấp `kinh-te-tien-trinh.md` 3.2, công thức `vat-pham.md` |
| Mã web | `src/game/index.mjs`: `keHoach`, `kiemChe`, `che`, `kiemNangCap`, `nangCap`, `apSo`. `src/tools/tram.mjs`: `moXuong` |
| Số | `Ingredient.csv` (đầu vào), `UpgradeLevel.csv` (cấp và giá Tally), `ThamSoDon.csv` (chỉ số sau nâng cấp). Đầu ra của công thức nằm trong mã: `src/data/so-tam.mjs` (`DAU_RA`, `TRANG_BI`) |
| Unity đang có | chưa có (theo brief) |
| Phải làm | Dữ liệu công thức có cả đầu ra, giao dịch chế, chế bù phần thiếu, nâng cấp |
| Co-op | Host quyết, giao dịch. Vũ khí và dụng cụ của người chế. Nâng cấp Suit, Oxy, Thruster, Cargo chung cả nhóm (T24) |
| Phép kiểm chép sang được | `test/tram.test.mjs`: "Xưởng: chưa sửa thì chưa chế, tinh chế nhiều, Craft Missing làm cả chuỗi một lần", "nâng cấp: hiện giá Tally...", "dụng cụ vừa chế tự vào ô trống của Toolbelt...", "bản vẽ hiện theo tên trang bị, không hiện mã BPR" |
| Web khác GDD | (1) Nâng cấp ở web tự tinh chế phần thiếu khi bấm, không hỏi. T23 đòi xem trước cả chuỗi rồi xác nhận: theo GDD. (2) A2 cho xem công thức từ xa và ghim món: web chỉ xem trong Sổ tay (phím J) sau khi sửa Xưởng, không ghim (PROPOSED T7) |

Loại công thức làm ở Xưởng (cột `Use`): `Refine`, `Craft`, `Quest`, `Tool`. Loại `Trade` thuộc Fabricator ở cảng.

| Công thức | Ra | Công thức | Ra |
|---|---|---|---|
| RCP-101 tới RCP-105 | COM-101 tới COM-105 | RCP-211 | TOL-605 Thermal Cutter |
| RCP-131 | CON-101 Bình Oxy nhỏ | RCP-212 | TOL-606 Salvage Cutter |
| RCP-205 | TOL-401 Bộ kích nguồn (chìa, không chiếm ô) | RCP-213 | TOL-602 Stasis Gun, cần BPR-111 |
| | | RCP-214 | TOL-603 Plasma Rifle, cần BPR-112 |

**Công thức:** số cần = `qty công thức × n`. Lấy từ kho trước, phần thiếu `m` thì: nếu chế bù được (món đó là đầu ra của một công thức `Refine` hay `Craft`), chạy lại cách tính cho đầu vào của công thức đó nhân `m`. Không thì ghi vào danh sách thiếu. Tính xong hết mà danh sách thiếu rỗng mới trừ.

**Thứ tự khi bấm chế:**

1. Đang ở trạm và không còn món chờ chọn giữ.
2. Công thức thuộc Xưởng ("Không chế được công thức này ở Xưởng").
3. Xưởng đã sửa ("Cần sửa Xưởng"). `n` nguyên, từ 1.
4. Trang bị: chưa có ("Đã có"), có bản vẽ ("Cần bản thiết kế"), `n = 1`.
5. Đủ vật liệu ("Thiếu vật liệu").
6. Trừ kho, cộng đầu ra. Trang bị mới tự vào ô trống đầu tiên trong ô 2 tới 4 nếu có.

**Thứ tự kiểm khi nâng cấp:** ở trạm, chưa tới cấp đó ("Đã nâng"), đang đúng cấp trước ("Chưa có trang bị này"), Xưởng đã sửa, đủ Tally ("Cần N Tally"), đủ vật liệu. Đủ thì trừ cả Tally và vật liệu cùng lúc.

| Nâng cấp | Có tác dụng lúc | Giá trị trong web |
|---|---|---|
| Oxy | xuất phát | 330 lên 450 |
| Cargo | xuất phát | 30 lên 40 kg |
| Thruster | xuất phát | 4,8 lên 5,2 u/s, hồi Dash 1,2 xuống 1,1 s |
| Suit | xuất phát | trừ Oxy vì đòn và hazard × 0,9 |
| Trang bị cấp 2 | trong chuyến | `EquipmentLevelStats.csv`, do phần chiến đấu và khai thác giữ |

Lưu ý: cột `Effect` của `UPG-THR-1` trong `UpgradeLevel.csv` còn ghi "6 lên 6.5 u/s", và web hiện đúng câu đó cho người chơi. Số chạy thật là 4,8 lên 5,2. Unity lấy số trong `ThamSoDon.csv`, không lấy chữ `Effect`.

**Ca biên:** thiếu một thứ thì không trừ gì. Chế số lượng lớn: nút tối đa dừng ở 99. Ô 1 của đai đồ luôn là Plasma Tether.

## Cửa khí: mang gì ra ngoài

**Làm gì:** trước chuyến, chọn đồ cho ô 2 tới 4 và số bình Oxy, rồi bấm xuất phát.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A9 (T37). Đai đồ và bình: `nguoi-choi.md`, `vat-pham.md` |
| Mã web | `src/game/index.mjs`: `datLoadout`, `datBinh`, `binhToiDa`, `xuatPhat`. `src/tools/tram.mjs`: `moCuaKhi` |
| Số | `ThamSoDon.csv` (`OxygenConsumable.CON-101.MaxCarryPerTrip` = 2) |
| Unity đang có | Có gắn và tháo dụng cụ vào thắt lưng. Chưa lưu theo người, chưa có ô bắt buộc, chưa có bình Oxy mang theo, `lech-voi-unity.md` mục 6 và 18 |
| Phải làm | Chọn ô, chọn bình, trừ bình khỏi kho khi xuất phát |
| Co-op | Đai đồ: host lưu theo người, chủ được chọn. Xuất phát khi mọi người Ready (T37) |
| Phép kiểm chép sang được | `test/tram.test.mjs`: "ô trang bị và bình Oxy: chỉ chọn thứ đang có, ô 1 cố định, đổi chỗ khi trùng" |
| Web khác GDD | Không thấy khác |

| Luật | Chi tiết |
|---|---|
| Chọn món đang ở ô khác | Hai ô đổi chỗ cho nhau |
| Số bình | Từ 0 tới `min(2, số trong kho)` |
| Xuất phát | Trừ bình khỏi kho ngay. Về được thì bình chưa dùng trả lại |

## Shop

**Làm gì:** mua vật tư bằng Tally ở khoang Liên lạc.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A7 (T26 tới T31), giá `kinh-te-tien-trinh.md` 3.2 |
| Mã web | `src/game/index.mjs`: `kiemMua`, `mua`. `src/tools/tram.mjs`: `moShop` |
| Số | `ShopEntry.csv` |
| Unity đang có | Chưa có. Chưa có cả ví Tally, mới có lệnh gỡ lỗi `AddTally` |
| Phải làm | Danh sách hàng, giá, giới hạn mỗi ngày và trọn đời |
| Co-op | Host quyết. Stock và ví chung (D-ST-07) |
| Phép kiểm chép sang được | `test/tram.test.mjs`: "Shop: trừ Tally, giới hạn mỗi ngày, van mở sau đơn hướng dẫn và chỉ mua một lần" |
| Web khác GDD | Không thấy khác |

| Mã | Món | Giá (Tally) | Giới hạn | Mở khi |
|---|---|---|---|---|
| SHP-01 | ENG-101 Van tiết lưu | 2000 | mua 1 lần | C1.8 |
| SHP-02, 03 | RES-101, RES-102 | 15 | 8 mỗi ngày | KH06 đã sửa |
| SHP-04, 05 | RES-103, RES-105 | 40 | 4 mỗi ngày | KH06 đã sửa |
| SHP-06 | RES-104 | 60 | 2 mỗi ngày | KH06 đã sửa |
| SHP-07 | CON-101 | 80 | 2 mỗi ngày | KH06 đã sửa |

**Thứ tự kiểm khi mua:** ở trạm, KH06 đã sửa ("Cần sửa Khoang liên lạc"), món tiến trình đã mở ("Mở sau đơn hướng dẫn"), chưa hết lượt trọn đời ("Đã mua"), còn hàng hôm nay ("Hết hàng hôm nay"), đủ Tally. Đủ thì trừ Tally, tăng số đã mua, cộng đồ.

Danh sách xếp món bắt buộc qua chương lên đầu. Hàng đầy lại khi ngủ. Không mua lại đồ của người chơi.

## Giờ giao thương: mở phiên, menu, kết toán

**Làm gì:** buổi tối người chơi chọn món sẽ bán, nạp nguyên liệu một lần, rồi phục vụ tàu trong 300 giây và đọc báo cáo.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` B1 tới B3, B14 tới B17 |
| Mã web | `src/trade/menu.mjs`: `products`, `planMenu`, `stageOf`, `price`. `src/game/index.mjs`: `kiemMoPhien`, `moPhien`, `ketPhien`. `src/trade/index.mjs`: `start`, `close` |
| Số | `TradeProduct.csv`, `Ingredient.csv` (hàng `Trade`), `ThamSoDon.csv` (`TradeSession`, `Menu`, `RewardProfile`, `Reputation`) |
| Unity đang có | chưa có (theo `briefs/dot54-ban-giao-unity.md`) |
| Phải làm | Menu, giao dịch nạp nguyên liệu, kết toán, báo cáo, RP và Hạng cảng |
| Co-op | Host nắm menu, đơn, máy, dock, đồng hồ. Ví và kho chung. Số khách nhân 1,36 khi 2 người (`TradeCoopProfile`) |
| Phép kiểm chép sang được | `test/giao-thuong.test.mjs`: "menu: dùng hàng tồn trước...", "phiên thường chạy đủ, nguyên liệu và Tally trước sau khớp", "bỏ mặc cả phiên...", "cùng seed và cùng phím ra cùng kết quả". `test/tram.test.mjs`: "phiên hướng dẫn qua màn..." |
| Web khác GDD | (1) G68 (LOCKED D-TRADE-32): Current Rank đổi số tàu và tần suất dịch vụ. Web luôn dùng số của hạng 1. Theo GDD, số của hạng 2 trở lên chưa có. (2) B15: báo cáo web thiếu mục "Đã bán", số dịch vụ xong theo loại và lời thương nhân. Theo GDD (PROPOSED nhưng Dev nên chừa chỗ). (3) Web không nhân số khách co-op |

**Công thức:**

| Đại lượng | Công thức |
|---|---|
| Suất tối đa một món | hàng thành phẩm đang có + `min` theo từng nguyên liệu của `floor(có / cần)`. Món Driftlife: số mẫu đúng loài và đúng phẩm cấp (chết, 1, 2, 3 sao) |
| Giá | hàng thường `PriceBase`. Hàng Driftlife `PriceDead` hoặc `PriceStar1..3` |
| Tip | `round(giá × MaxTipRatio × kiên_nhẫn_còn / kiên_nhẫn_đầy)`, `MaxTipRatio` = 0,25 |
| Tally cuối phiên | tiền hàng + tip + 20 × số dịch vụ xong |
| RP | `max(0, RP cũ + thay đổi)`: đơn xong +2, giao nhanh (còn từ nửa kiên nhẫn) +1, dịch vụ xong +1, đơn hỏng -4, dịch vụ đã nhận mà hỏng -2, từ chối 0 |
| Hạng cảng | 1 tới 5 theo RP 0, 70, 150, 300, 500. Hạng cao nhất từng đạt giữ mãi |

**Thứ tự khi mở phiên:**

1. Ở trạm, KH06 và KH07 đã sửa, pha Tối ("Cảng mở vào buổi tối").
2. Menu có ít nhất một món, tối đa 4 loại.
3. Mỗi dòng: lấy thành phẩm tồn trước, phần thiếu mới trừ nguyên liệu. Nguyên liệu dùng chung cộng dồn.
4. Thiếu một thứ thì không trừ gì ("Thiếu nguyên liệu").
5. Trừ kho một lần, chuyển sang cảng, bắt đầu phiên.

**Phiên hướng dẫn** (chưa đạt C1.8): đúng 1 suất CGO-101, một tàu TA01 đến ở giây 2, chỉ có giao hàng. Thiếu phế liệu vẫn mở được. Hết kiên nhẫn thì đặt lại đơn, không trừ RP. Giao xong tàu đậu thêm 1 giây rồi phiên đóng.

**Đóng phiên**, đúng thứ tự:

1. Đóng khi hết 300 s, hoặc không còn tàu ở dock và (không còn tàu sẽ tới hay đã qua giây 270, hoặc đã hết suất).
2. Đơn chưa giao tính là hỏng.
3. Thành phẩm trên quầy, trên tay, trong ô cất và job đang chế về kho. Nguyên liệu nạp mà chưa dùng mất 100%.
4. Cộng Tally, RP, tính hạng, đạt C1.8 nếu có giao. Sang pha Ngủ, lưu.

Báo cáo web ghi một nguyên nhân máy dừng lâu nhất (quá nhiệt, khay đầy, quầy đầy) khi từ 1 giây trở lên.

## Cảng: tàu, đơn, Fabricator, bảo trì

**Làm gì:** người chơi nhìn đơn của tàu ở ba dock, lấy hàng máy chế ra quầy đem tới đúng tàu, giữ máy khỏi nóng và khỏi đầy chất thải.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` B4 tới B9.4, B11 tới B13 |
| Mã web | `src/trade/index.mjs`: `arrivals`, `placeOrder`, `stepShips`, `stepFab`, `stepPlayer`. `src/trade/so-tam.mjs`. Vẽ: `src/render/cang.mjs`, HUD: `src/render/cang-hud.mjs` |
| Số | `ThamSoDon.csv` (`DemandProfile`, `Ship`, `PatienceProfile`, `Fabricator`, `Cooling`, `Waste`, `DockReset`, `StationMovement`), `TradeProduct.csv` (`ProductionDuration`). Số tạm nằm trong mã: `src/trade/so-tam.mjs` |
| Unity đang có | chưa có (theo brief) |
| Phải làm | Toàn bộ mô phỏng cảng, bố cục 13 × 8 u, ba dock chữ U |
| Co-op | Host mô phỏng và giữ đồng hồ. Máy khách gửi yêu cầu cầm, đặt, giao, làm dịch vụ. Vị trí người: máy của người đó |
| Phép kiểm chép sang được | `test/giao-thuong.test.mjs`: "hướng dẫn: Tikko đặt một phế liệu...", "giao sai thì tàu không nhận...", "máy nóng lên, đầy khay thì đứng...", "đồ ở cảng chặn người...". `test/cang.test.mjs`: các phép "mô hình cảnh" |
| Web khác GDD | B18: mỗi loại tàu có nhịp kiên nhẫn riêng (REFERENCE). Web dùng một số chung, và cứ 4 tàu có 1 tàu TA01, còn lại TA02 (tạm) |

**Số chính của một phiên:**

| Thứ | Giá trị |
|---|---|
| Số tàu | `max(18, round(25 × (1 ± 0,15)))` |
| Giờ tới | chia 225 s thành số khung bằng số tàu, mỗi khung một tàu ở chỗ ngẫu nhiên. Tàu đầu nằm trong 30% đầu khung |
| Hàng chờ ngoài | tối đa 3 tàu, chờ quá 30 s thì đi. Đến lúc hàng đầy cũng đi |
| Vào dock, rời dock | 3 s, 2 s |
| Kiên nhẫn đơn | 45 s ± 15% |
| Ngừng nhận đơn mới | giây 270 |
| Món của đơn | chọn đều giữa các họ còn suất, rồi đều giữa phẩm cấp của họ đó. Còn suất = menu - đã bán - đã nhận đơn |
| Người | 4,75 u/s, cầm hàng × 0,85, bán kính 0,4 u, tầm với 1,1 u |

Ngẫu nhiên: hạt giống `hash(saveSeed, "trade:{ngày}")`. Dịch vụ dùng luồng số riêng tách từ hạt giống đó, để thêm dịch vụ không làm đổi tàu và đơn.

**Fabricator:**

1. Duyệt đơn theo thứ tự đặt. Đơn đã có hàng trên quầy, trên tay hay đang chế thì bỏ qua. Có trong ô cất và quầy còn chỗ thì đưa ra quầy.
2. Máy rảnh thì chế đơn đầu tiên còn thiếu mà menu còn nguyên liệu. Giữ sẵn một ô quầy (quầy có 3 ô). Quầy đầy hoặc khay chất thải đầy thì đứng.
3. Tiến độ tăng `dt / ProductionDuration`, nhân 0,75 khi nhiệt từ 60.
4. Xong thì hàng ra ô đã giữ, khay thêm 10.
5. Nhiệt: máy chạy +3/s, máy nghỉ -1/s, trong khoảng 0 tới 100. Tới 100 thì tắt, về 70 mới chạy lại.

**Việc tại chỗ:**

| Chỗ | Cách làm | Kết quả |
|---|---|---|
| Ô quầy | bấm E | lấy hàng, hoặc đặt hàng đang cầm vào ô trống |
| Ô cất | bấm E khi đang cầm | cất hàng |
| Dock | bấm E khi cầm đúng món | giao. Cầm sai thì không mất hàng, không phạt |
| Làm mát | giữ E | -15 nhiệt mỗi giây |
| Nén chất thải | giữ E 2,5 s | -100 |
| Khóa neo kẹt | giữ E 1,5 s | dock nhận tàu lại. 25% kẹt khi tàu rời |

Thả tay giữa chừng thì việc giữ làm lại từ đầu. Sau một lần bấm phải nhả E mới làm việc kế.

**Mở dần:** phiên hướng dẫn chỉ giao hàng. Phiên thường đầu thêm nhiệt và chất thải. Khi đã nén và đã làm mát ít nhất một lần, từ phiên kế thêm khóa neo kẹt và ba dịch vụ.

**Thứ tự trong một bước:** cộng thời gian, hết giờ thì đóng ngay. Rồi người, rồi tàu (hàng chờ, dock, kiên nhẫn), rồi Fabricator, rồi xét đóng sớm.

## Ba dịch vụ tàu

**Làm gì:** tàu nhờ nạp năng lượng, vá vỏ hoặc chẩn đoán, trước hoặc sau khi nhận hàng. Người chơi nhận (E) hoặc từ chối (R).

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` B9.5 tới B10 |
| Mã web | `src/trade/dich-vu.mjs`: `taoViec`, `thaNap`, `chonModule`, `viTriDiem`. `src/trade/index.mjs`: `newService`, `serviceDone` |
| Số | `ThamSoDon.csv` (`ServiceProfile`, `RewardProfile`, `PatienceProfile.PostServicePatience` = 25 s). Số riêng từng dịch vụ nằm trong mã: `SO_TAM.dichVu` |
| Unity đang có | chưa có |
| Phải làm | Ba loại việc, trạng thái Mời, Đã nhận, Xong, Từ chối |
| Co-op | Host nắm trạng thái và kết quả. Thanh nạp: máy khách vẽ, lúc thả gửi mức thanh kèm mã giao dịch, host nhận mức đó nếu nằm trong khoảng thanh dâng được từ lúc bắt đầu giữ, cộng 250 ms trễ mạng (PROPOSED, Tech Lead) |
| Phép kiểm chép sang được | `test/giao-thuong.test.mjs`: "Nạp năng lượng...", "Vá vỏ...", "Chẩn đoán...", "bảng B10, cả ba loại...", "ra dịch vụ...", "bốn luật dịch vụ của GDM" |
| Web khác GDD | Không thấy khác về luật B9.5 tới B10 ở các ca đã có phép kiểm |

| Dịch vụ | Cách làm | Số (trong mã) |
|---|---|---|
| Nạp năng lượng | giữ E cho thanh dâng, thả trong vùng sáng | thanh 0,4 mỗi giây, vùng rộng 0,18, tâm ngẫu nhiên 0,6 tới 0,85. Thả trượt: thanh về 0, vùng đổi chỗ, chờ 0,5 s. Bước ra: về 0, không tính trượt |
| Vá vỏ | giữ E ở từng điểm hở | 2 tới 4 điểm trong 4 chỗ dọc mép dock (lệch -1,5, -0,5, 0,5, 1,5 u, ngoài mép sàn 0,15 u), mỗi điểm 1,2 s. Điểm đã vá giữ nguyên |
| Chẩn đoán | bấm E mở bảng 6 module, chọn module lỗi bằng phím 1 tới 6 hoặc chuột | chọn sai chờ 0,5 s. Bước ra thì bảng đóng, việc còn |

| Luật chung | Chi tiết |
|---|---|
| Tỉ lệ nhờ | trước giao 15%, sau giao 25%, tối đa một lần mỗi phía |
| Loại | ba lần mời đầu của bản lưu lần lượt là nạp, vá, chẩn đoán. Sau đó đều nhau |
| Trước giao | dùng chung đồng hồ đơn |
| Sau giao | đồng hồ riêng 25 s. Đã nhận mà hết giờ: -2 RP |
| Nhận trước giao mà chưa xong lúc giao | thành dịch vụ sau giao |
| Từ chối | không mất tiền, không mất RP. Từ chối sau giao thì tàu đi |
| Xong | 20 Tally, +1 RP, trả ngay vào tiền phiên |

## Truyện và cảnh thoại

**Làm gì:** đạt mốc thì xếp một cảnh thoại, người chơi xem khi đã ở trạm. Người được cứu đứng trong trạm, bấm vào thì nói một câu theo tình hình.

| Mục | Nội dung |
|---|---|
| Luật | `cot-truyen.md` 2.1 (luật 6, 8, 14, 16, 18, 19, 21), bảng "Thoại cảnh chương 1" |
| Mã web | `src/data/thoai.mjs` (`CANH`, `NOI`, `BONG_BONG`, `cauNoi`), `src/game/index.mjs` (`datMoc`, `xongCanh`), `src/ui/man/thoai.mjs`, chân dung `src/ui/hinh-vat.mjs` |
| Số | Chữ web đọc từ `src/data/thoai.mjs`, bảng nguồn là `strings/strings.tsv` (mã `VO_*`, `NOI_*`, còn thiếu 5 mã, xem `dev-4-bay.md`). Nét mặt theo câu nằm trong mã (`MAT`) |
| Unity đang có | chưa có (theo `briefs/dot54-ban-giao-unity.md`) |
| Phải làm | Hàng chờ cảnh trong bản lưu, hộp thoại, lời theo trạng thái, giọng đọc theo mã câu |
| Co-op | Host nắm mốc. Mỗi người chơi có hàng chờ cảnh riêng và xem mỗi cảnh nhiều nhất một lần (luật 19) |
| Phép kiểm chép sang được | `test/tram.test.mjs`: "UI-53 hiện ở mốc truyện khi đã về trạm...", "cảnh thoại của gd-story: xếp đúng lúc, đúng thứ tự mã", "câu thoại đúng nguyên văn cot-truyen.md và không quá 80 ký tự", "GD-136: câu nói trên trạm theo trạng thái..." |
| Web khác GDD | Web giữ một hàng chờ chung trong bản lưu (chỉ 1 người). Unity làm theo luật 19 |

| Cảnh | Lúc xếp | Số câu |
|---|---|---|
| `UI-05` tỉnh dậy | tạo thế giới mới, hiện ngay. Sau đó hiện tên chương | 2 (radio) |
| `C1.4` | cứu Ingrid | 2 |
| `sua-KH05` | sửa Xưởng | 1 |
| `C1.6` | cứu Linh | 2 |
| `C1.7` | KH06 và KH07 cùng chạy | 2 |
| `khen-mau` | mang mẫu sống 3 sao đầu tiên về, khi Ingrid đã ở trạm | 1 |
| `C1.8` | giao xong đơn hướng dẫn. Trong phiên chỉ có một bong bóng Tikko, cảnh phát sau phiên | 3 |
| `C1.9` | lắp động cơ. Phát trước màn hết chương | 4 |

**Thứ tự hiện:** cảnh chỉ mở khi đang ở trạm, không có màn chuyển đang chạy, và hàng chờ có cảnh. Mỗi lần một cảnh, đọc hết thì lấy ra khỏi hàng, còn thì mở cảnh kế.

**Hộp thoại:** chân dung đứng trên cảnh được làm tối (đen 30%), khung chữ ở đáy. Việt và Niamh đứng bên phải, người khác bên trái. Phím: E, Enter, Space hay bấm bất kỳ đâu sang câu, Esc bỏ cả cảnh. Đang mở thì game đứng.

**Lời theo trạng thái (Nói chuyện):** mỗi người có danh sách câu theo thứ tự ưu tiên, lấy câu đầu tiên đúng điều kiện và khác câu vừa nói. Một lần bấm một câu.

| Người | Câu (ưu tiên từ trên) | Khi |
|---|---|---|
| Ingrid | NOI_ING_04 | đã hạ Scrapmaw, chưa có van |
| | NOI_ING_03 | xong đơn hướng dẫn, chưa hạ Scrapmaw |
| | NOI_ING_02 | Xưởng đã sửa |
| | NOI_ING_01 | Xưởng chưa sửa |
| Linh | NOI_LIN_04 | đã hạ Scrapmaw |
| | NOI_LIN_03 | Cảng đã sửa, pha Tối |
| | NOI_LIN_02 | Cảng đã sửa, không phải Tối |
| | NOI_LIN_01 | Liên lạc hay Cảng chưa sửa |

**Ca biên:** tải lại giữa chừng thì cảnh chưa đọc vẫn còn. Đang chuyển ngày thì cảnh chờ chuyển xong. Cảnh đã bỏ qua không hiện lại. Cảnh tỉnh dậy không nằm trong bản lưu, tải lại là không xem lại.

## Chỉ dẫn người mới

**Làm gì:** một dòng ở đáy màn nói việc cần làm lúc đó, kèm vòng sáng ở đích. Làm được rồi thì không nhắc nữa. Không khóa điều khiển.

| Mục | Nội dung |
|---|---|
| Luật | `ux-ui.md` 2.10. Bản web làm theo `ban-giao/greybox-web/demo-d4.md` mục 2 tới 4 |
| Mã web | `src/tools/chi-dan.mjs` (`BUOC`, `createChiDan`), `src/ui/chi-dan.mjs`, `src/data/chi-dan.mjs` |
| Số | Trong mã: đọc 8 s, chưa làm sau 20 s thì đích nhấp nháy |
| Unity đang có | Chưa có |
| Phải làm | Bảng bước (điều kiện hiện, điều kiện đã học, đích), một thanh chữ, vòng sáng, công tắc trong Cài đặt |
| Co-op | Mỗi máy tự giữ tiến độ hướng dẫn của mình (`ky-thuat.md` luật 19) |
| Phép kiểm chép sang được | `test/chi-dan.test.mjs`: "chữ: mã tut.* khớp strings.tsv, không câu nào quá 40 ký tự...", "chuyến đầu: vòng một, dừng trong vòng hai...", "cảnh báo chiếm thanh, câu cũ quay lại sau" |
| Web khác GDD | Web lưu bước đã học vào bản lưu thế giới (`flags.daHoc`). GDD để ở máy từng người: theo GDD |

**Cách chọn:** mỗi khung duyệt bảng theo thứ tự ưu tiên (từ trên xuống). Bước đã học thì bỏ. Bước đã làm được (và bước phải xong trước đã xong) thì đánh dấu học. Lấy bước đầu tiên đủ điều kiện hiện.

| Nhóm | Bước (theo thứ tự ưu tiên) |
|---|---|
| Cảnh báo (chiếm thanh) | `demo.oxy25` (Oxy ≤ 25%, nhắc lại mỗi chuyến), `tut.t14` (quái báo đòn trong 7 u) |
| Bắt con vật | `tut.t39`, `tut.t19`, sau đó `tut.t13` |
| Chuyến đầu | `tut.t04` (bay tới vòng sáng 12 u), `tut.t05` (dừng trong vòng 19 u), `tut.t02` |
| Khai thác, nhặt, túi | `tut.t08` hoặc `demo.drill`, `tut.t38`, `tut.t07`, `tut.t11` |
| Oxy và đường về | `demo.oxy50`, `demo.return`, `tut.t31`, `demo.rim`, `demo.nook`, `tut.t15`, `tut.t06` |
| Ở trạm | `tut.t12`, `tut.t32`, `tut.t03` |
| Cảng | `tut.t21`, `tut.t22`, `tut.t26` |

Câu chữ từng mã lấy nguyên văn từ `strings.tsv` (tối đa 40 ký tự). Ô `{move}`, `{interact}`... đổi thành ô phím lúc vẽ.

Chuyến đầu của mọi lượt chơi mới dùng một map chọn sẵn (hạt giống 47) để đủ chỗ học từng thao tác. Số này chỉ đúng với bộ ghép map của web, Unity phải chọn hạt giống của mình.

## UI: mọi màn

**Làm gì:** mọi màn, HUD và lớp phụ người chơi nhìn thấy, kèm phím và chữ.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/ux-ui.md` 2.1 tới 2.14, `ban-giao/ui-concept/ux-tung-man.md` |
| Mã web | `src/ui/`, `src/tools/tram.mjs` (`moHinhTram`), `src/tools/index.mjs` (`capNhatDung`), `src/tram/hud.mjs`, `src/render/cang-hud.mjs` |
| Số | Màu, cỡ chữ: `src/ui/mau.mjs`. Hình khung: `anh/ui/khai-bao-ui*.json` |
| Unity đang có | Có `UI/PanelService.cs`, `Panel.cs`: mở chồng màn, lùi bằng Esc. Chưa có màn nào của game, chỉ có bảng gỡ lỗi |
| Phải làm | Dựng các màn ở bảng tổng, đưa mọi chữ vào bảng chữ (web viết thẳng trong mã) |
| Co-op | Mỗi máy tự vẽ, cài đặt theo máy. Từ 2 người không tạm dừng, menu ghi "Thời gian vẫn chạy" (C7, `ux-ui.md` 2.1 luật 3) |
| Phép kiểm chép sang được | `test/ui.test.mjs`: "Kho: gộp mẫu theo loài và sao, sáu nhóm...", "HUD: tối đa ba thông báo một lúc...", "Cargo: gộp theo món...", "Bảng phím ở Cài đặt khớp phím mà game đang đọc" |
| Web khác GDD | Web chỉ 1 người nên mọi màn đều dừng game, trừ Cargo, HUD và World Map lúc bay. Theo GDD khi co-op. Các chỗ lệch khác ở mục "Chưa rõ" cuối phần này |

Nguồn là mã `greybox-web/src` ở commit 810fefe5. Đường dẫn trong bảng tính từ `src/`. Khung thiết kế 1920x1080, phóng theo chiều rộng khung game.

Cách ghi chữ: `btn.*`, `title.*`, `lbl.*` là ID trong `strings/strings.tsv`. Giao diện không nạp `strings.tsv` lúc chạy, mọi chữ đang viết thẳng trong mã. ID ghi ở đây nghĩa là chữ trong mã trùng chuỗi đó. Chữ không có ID, hoặc khác chuỗi, ghi "mã".

### 1. Bảng tổng
| # | Mã UI | Tên | File | Điều kiện hiện | Mở / đóng | Đứng game |
|---|---|---|---|---|---|---|
| 1 | UI-01 | Màn mở đầu | ui/man/mo-dau.mjs | Chưa có ván, sau splash | tự mở / chọn thẻ | có |
| 2 | UI-02 | Thế giới mới | ui/man/mo-dau.mjs | Bấm "Thế giới mới" hay "Bắt đầu" | nút / Esc | có |
| 3 | UI-55 | Cách chơi | ui/man/mo-dau.mjs | Bấm "Cách chơi" ở UI-01 | nút / Esc | có |
| 4 | UI-05 | Cảnh tỉnh dậy | ui/man/tinh-day.mjs | Đầu thế giới mới | tự mở / Esc hoặc bấm chuột | có |
| 5 | UI-10 | HUD trạm | tram/hud.mjs, tram/ve.mjs | Ở trạm, không có màn nào đè | mặc định ở trạm | không |
| 6 | UI-11 | Cửa khí | ui/man/cua-khi.mjs | E ở phòng Cửa khí | E / Esc | có |
| 7 | UI-12 | Kho | ui/man/kho.mjs | Ở trạm | E ở phòng Kho, Tab / Esc | có |
| 8 | UI-13 | Xưởng, tab Chế | ui/man/xuong.mjs | Khoang KH05 đã sửa | E / Esc | có |
| 9 | UI-16 | Xưởng, tab Nâng cấp | ui/man/xuong.mjs | Như trên | tab / Esc | có |
| 10 | UI-15 | Shop | ui/man/shop.mjs | Khoang KH06 đã sửa | E / Esc | có |
| 11 | UI-17 | Sửa khoang | ui/man/khoang.mjs | E ở khoang hỏng | E / Esc | có |
| 12 | UI-18 | Động cơ | ui/man/khoang.mjs | E ở phòng động cơ ENG1 | E / Esc | có |
| 13 | UI-19 | Sổ tay | ui/man/so-tay.mjs | Ở trạm hoặc từ Tạm dừng | J / J, Esc | có |
| 14 | UI-38 | Buổi tối | ui/man/buoi-toi.mjs | E ở Cảng đã sửa và mở phiên được | E / Esc | có |
| 15 | UI-44 | Đi ngủ | ui/man/ngu.mjs | E ở Buồng ngủ đông | E / Esc | có |
| 16 | UI-14 | Chuẩn bị bán | ui/man/chuan-bi-ban.mjs | Chọn "Giờ giao thương" ở UI-38 | nút / Esc | có |
| 17 | UI-40 | HUD cảng | ui/man/cang.mjs | Đang phiên bán, không có màn đè | tự mở / hết phiên | không |
| 18 | UI-46 | Bảng chẩn đoán | ui/man/cang.mjs | Làm dịch vụ Chẩn đoán | E / Esc | không |
| 19 | UI-43 | Báo cáo phiên | ui/man/bao-cao.mjs | Phiên bán vừa hết | tự mở / Enter, Esc | có |
| 20 | UI-30 | HUD ngoài không gian | ui/hud.mjs | Đang chuyến | tự mở | không |
| 21 | UI-31 | Cargo | ui/man/cargo.mjs | Đang chuyến | Tab / Tab, Esc | không |
| 22 | UI-33 | World Map | ui/man/ban-do.mjs, tools/ve.mjs | Trạm hoặc đang chuyến, không ở cảng | M / M, Esc | ở trạm có, đang chuyến không |
| 23 | UI-35 | Chọn 1 món giữ | ui/man/ket-chuyen.mjs | Chuyến thất bại, có đồ (`g.pendingKeep`) | tự mở / chỉ bằng nút | có |
| 24 | UI-36 | Kết quả chuyến | ui/man/ket-chuyen.mjs | Chuyến vừa kết thúc | tự mở / Enter | có |
| 25 | UI-50 | Tạm dừng | ui/man/tam-dung.mjs | Esc khi đang chơi | Esc, Start / Esc | có |
| 26 | UI-51 | Cài đặt | ui/man/cai-dat.mjs | Từ UI-01 hoặc UI-50 | nút / Esc | có |
| 27 | UI-53 | Thoại | ui/man/thoai.mjs | Cảnh truyện đang chờ, hoặc nói với NPC | tự mở, E / Esc | có |
| 28 | UI-54 | Hộp xác nhận | ui/bo.mjs (`xacNhan`) | Trước việc không hoàn tác | nút gọi / Esc | theo màn nền |
| 29 | chưa có mã | Hết chương 1 | ui/man/het-chuong.mjs | Đạt mốc C1.9, chưa xem | tự mở / nút | có |

Thứ tự ưu tiên khi nhiều điều kiện cùng đúng (`tools/tram.mjs`, `moHinhTram`), đúng trước thì thắng:

Cài đặt, màn mở đầu (chưa có ván), tỉnh dậy, Sổ tay, Tạm dừng, chọn món giữ, đang chuyến (Cargo hoặc không màn), đang phiên bán (HUD cảng), báo cáo phiên, kết quả chuyến, cảnh truyện, hết chương, câu NPC, chuẩn bị bán, World Map, màn của phòng, HUD trạm.

Đứng game tính ở `tools/index.mjs` (`capNhatDung`): mọi màn làm dừng, trừ Cargo và HUD trạm. Đang chuyến World Map không được tính là "màn" nên không dừng. Đang chơi mà cửa sổ mất focus hay đổi tab trình duyệt thì tự Tạm dừng.

### 2. Từng màn
#### UI-01 Màn mở đầu
Nền là tranh Home, logo ảnh `the-novent-logo.png`, cột thẻ.

| Thẻ hay nút | Phím | Việc | Khóa hay rỗng |
|---|---|---|---|
| "Chơi tiếp" (`btn.continue_world`) | Enter | Vào bản lưu. Dòng phụ "Ngày N, buổi X. Chương 1" (`lbl.save_summary`) | Chuyến dở: cảnh báo "Chuyến dở sẽ mất đồ và mất pha X" (`lbl.trip_open`) |
| "Không đọc được bản lưu" (`err.save_read`) | - | Thẻ thay cho "Chơi tiếp" | Không bấm được. "Tạo thế giới mới sẽ ghi đè bản này" (`lbl.save_overwrite`) |
| "Bắt đầu" (`btn.start`) | Enter | Sang UI-02 khi chưa có bản lưu | Dòng phụ `lbl.intro` |
| "Thế giới mới" (`btn.new_world`) | - | Sang UI-02 | Chỉ hiện khi đã có bản lưu hoặc bản hỏng |
| "Cách chơi" (`btn.howto`) | - | Sang UI-55 | |
| "Bay thử" (mã) | - | Bay không lưu | Chỉ chế độ người thử |
| "Cài đặt" (`btn.settings`) | - | Sang UI-51 | |
- Thanh đáy: "↑ ↓ Chọn", "Enter Vào" (`hint.select`, `hint.enter`), góc "Demo chương 1" (`lbl.demo_tag`). Mũi tên không quay vòng ở màn này.
- Trình duyệt tắt tăng tốc phần cứng thì có thêm dòng cảnh báo (mã): "Trình duyệt đang tắt tăng tốc phần cứng nên game chạy chậm".
- Không có nút Thoát, không có Tham gia.

#### UI-02 Thế giới mới
| Phần | Nội dung |
|---|---|
| Tiêu đề | "Thế giới mới" (`btn.new_world`) |
| Hai thẻ | "Việt ▽", "Niamh ◇". Bấm chuột chỉ chọn, Enter hoặc "Bắt đầu" mới vào |
| Dòng phụ | "Hai người bay và làm việc như nhau." (`lbl.same_stats`) |
| Thanh đáy | "← → Chọn", "Enter Bắt đầu", "Esc Quay lại" |
| Đã có bản lưu | UI-54 "Ghi đè bản lưu cũ?" (mã), nút đỏ "Ghi đè" |

#### UI-55 Cách chơi
Khung trắng ngà, 8 dòng (mã). Dòng cuối "Cần bàn phím và chuột." (`lbl.need_kbm`). Esc quay lại.

| Phím | Việc (mã) |
|---|---|
| W A S D | Bay |
| Chuột trái | Dùng đồ đang cầm |
| E | Nhặt, mở, về ở hành lang |
| Shift, Space | Lướt nhanh, phanh |
| F | Giữ: về ở Recall Beacon |
| G | Giữ: dùng bình Oxy |
| Tab, M | Túi đồ, bản đồ |
| Esc | Tạm dừng |

#### UI-05 Cảnh tỉnh dậy
- Tranh toàn màn (chưa có tranh thì 4 buồng ngủ đông vẽ tạm), 2 câu radio `VO_EMB_01`, `VO_EMB_02` từ `data/thoai.mjs`.
- Nút "Bỏ qua" (`btn.skip`), phím Esc. Bấm chuột chỗ bất kỳ cũng bỏ qua.
- Hết cảnh hiện toast "Chương 1: Tỉnh dậy" (mã).

#### UI-10 HUD trạm
Trạm là cảnh đi lại trên canvas. WASD hoặc bấm chuột trái vào phòng để đi, E để dùng.

| Khối | Nội dung |
|---|---|
| Đầu màn | "Station Ember", "Ngày N, pha X" (Sáng, Chiều, Tối, Ngủ), số Tally |
| Nút | "Sổ tay" (J), "Kho" (Tab), "Bản đồ" (M), "Menu" (Esc). Bấm xong nút bỏ focus |
| Mục tiêu | Một câu (mã), kèm tối đa 3 vật liệu còn thiếu và thông báo mốc |
| Lỗi lưu | Dòng "▲ ..." |
| Trong cảnh | Bảng tên phòng, huy hiệu "✕" hỏng, "✓" sửa được, "■" khóa, mũi tên "▼" ở phòng mục tiêu |

Lời nhắc E trên đầu nhân vật (mã): "Ngủ", "Chế đồ", "Chuẩn bị ra ngoài", "Mở Kho", "Mua hàng", "Vào cảng", "Sửa Xưởng", "Sửa Liên lạc", "Sửa Khoang neo", "Sửa Động cơ", "Sửa Cảng", "Nói chuyện".

Phòng (mã): "Buồng ngủ đông", "Kho", "Trung tâm kết nối", "Cửa khí", "Động cơ chính" và các khoang KH04 tới KH07. Khoang đã chạy mà chưa có màn riêng chỉ hiện toast "Lối vào Station Cinder đã mở" (KH04) hoặc "Đã lắp xong".

Câu mục tiêu chính (mã, `mucTieuLuc`):
- "Về buồng ngủ đông để qua ngày", "Đủ đồ rồi. Đi sửa X", "Tối: bán hàng, đi đêm hoặc đi ngủ"
- "Ra cảng, giao đơn đầu cho Tikko", "Ngủ một giấc ngắn chờ cảng mở", "Ra Cửa khí kiếm đồ sửa Khoang neo"
- "Vào Cinder, kéo buồng Ingrid về", "Ra ngoài kiếm đồ sửa Xưởng", "Vào Cinder, kéo buồng Linh về"
- "Chế Bộ kích nguồn ở Xưởng", "Ra ngoài kiếm đồ chế Bộ kích nguồn", "Ra ngoài kiếm đồ sửa X"
- "Mua Van tiết lưu ở Shop", "Kiếm Tally để mua Van tiết lưu", "Kiếm vật liệu lắp Động cơ"
- "Hạ Scrapmaw, lấy lõi cho Động cơ", "Hết chương 1"

#### UI-11 Cửa khí
| Khối | Nội dung |
|---|---|
| Đầu | "Cửa khí" (`title.airlock`), "Chuẩn bị chuyến ngoài bãi vỡ" hoặc "Chuyến đêm" (mã) |
| Trái "Trang bị" | Thẻ món, "✓ Đang đeo" hoặc "Chưa đeo". Rỗng: "Chưa có món nào ngoài Plasma Tether" |
| Giữa | Nhân vật và 4 ô. Ô 1 ghi "cố định" (Plasma Tether), ô không có đồ ghi "Trống" |
| Phải "Bộ đồ" | Oxy, Cargo kg, Tốc độ u/s, "Bình Oxy, kho còn N" với nút - và + |

| Nút | Phím | Việc | Khóa |
|---|---|---|---|
| "Bản đồ" | M | Mở UI-33 đè lên | |
| "Quay lại" (`btn.back`) | Esc | Về trạm | |
| "Sẵn sàng" (`btn.ready`) hoặc "Đi đêm" (`btn.night`) | Enter | Vào chuyến | Hiện lý do dưới nút |
| Ô 2 tới 4 | 1 tới 4 | Chọn ô để gắn đồ | "Ô 1 luôn là Plasma Tether" |

#### UI-12 Kho
- Đầu "Kho" (`title.storage`), nút "Đóng" (Esc).
- Trái là nhóm: "Tất cả", Vật liệu, Linh kiện, Mẫu sống, Mẫu chết, Vật tư. Giữa là lưới ô. Phải là khung trắng chi tiết.
- Chi tiết: "Đang có", "Mỗi đơn vị", "Dùng cho" (tối đa 4) hoặc "Chưa có công thức nào dùng". Bản thiết kế ghi "Bản thiết kế X".
- Rỗng: "Kho chưa có gì. Ra ngoài nhặt về." (mã, khác `state.storage_empty` "Kho trống").

#### UI-13 và UI-16 Xưởng
Đầu "Xưởng" (`title.workshop`), "Đóng" (Esc). Hai tab "Chế" và "Nâng cấp" (`btn.craft`, `title.upgrade`).

| Phần | Tab Chế | Tab Nâng cấp |
|---|---|---|
| Danh sách | "Đã có", "Đủ", "Đủ nếu tinh chế", "Thiếu", ổ khóa khi cần bản thiết kế | "Bình Oxy bộ đồ", "Cargo", "Thruster", "Vỏ bộ đồ". Trạng thái "Tối đa", "Đủ", "Thiếu", "Chưa có" |
| Chi tiết | "Trong kho đang có N", vật liệu có/cần | Hình "Bậc 1 → Bậc 2", tác dụng, "Giá", "Đang có" |
| Cột phải | "Số lượng" - giá trị + (tối đa 99), nút "Chế phần thiếu" (`btn.craft_missing`) | |
| Nút chính | "Chế" | "Nâng cấp" (`btn.upgrade`) |
- Rỗng: "Chưa có công thức mở". Nút -/+ chạm biên ghi "Ít nhất", "Tối đa".
- Lý do khóa: "Cần sửa Xưởng", "Số lượng phải từ 1", "Đã có", "Cần bản thiết kế", "Trang bị chỉ chế một cái", "Không đủ vật liệu" (`err.no_material`), "Đã nâng", "Chưa có trang bị này", "Cần N Tally".
- "Chế phần thiếu" mở UI-54 "Chế phần thiếu rồi chế X?" kèm "Tinh chế trước: ..." và "Nguyên liệu bị trừ: ...".
- Toast: "X đã chế xong" (`toast.craft_done`), "Đã nâng X".

#### UI-15 Shop
- Đầu "Shop" (`title.shop`), "N Tally", "Đóng" (Esc). Danh sách xếp món cần cho truyện lên đầu, dòng phụ "Cần cho động cơ".
- Dòng món: "Đã mua", "Hết hàng hôm nay" (`state.shop_sold`) hoặc "P Tally, còn N".
- Chi tiết: "Giá", "Trong kho đang có", "Còn thiếu X Tally" hoặc "Có A, mua xong còn B Tally".
- Nút "Mua" (`btn.buy`), khóa: "Không đủ Tally" (`err.no_tally`), "Đã mua", "Hết hàng hôm nay". Toast "Đã mua X".
- Rỗng: "Hôm nay không có hàng" (mã, khác `state.shop_empty`).

#### UI-17 Sửa khoang và UI-18 Động cơ
| Màn | Nội dung | Nút |
|---|---|---|
| UI-17 | Tên khoang, hình, "Mở: X", vật liệu có/cần | "Quay lại" (Esc), "Sửa" (`btn.repair`) |
| UI-18 | 3 cột: "Van tiết lưu" ("Mua ở Shop"), "Lõi của Scrapmaw" ("Hạ Scrapmaw"), "Vật liệu" ("Nhặt ngoài bãi vỡ") | "Quay lại", "Lắp giai đoạn" |

| Khoang | Tên (mã) | Cần trước | Câu khóa | Mở |
|---|---|---|---|---|
| KH04 | Khoang neo | không | | Lối vào Station Cinder |
| KH05 | Xưởng | C1.4 | Cần cứu Ingrid | Tinh chế, chế, nâng cấp |
| KH06 | Khoang liên lạc và Shop | C1.6 | Cần cứu Linh | Shop |
| KH07 | Cảng | C1.6 | Cần cứu Linh | Giờ giao thương |
| ENG1 | Động cơ giai đoạn 1 | C1.8 | Cần xong đơn hướng dẫn | Đóng chương 1 |

Thiếu đồ: "Không đủ vật liệu".

#### UI-19 Sổ tay
- Đầu "Sổ tay" (`title.notebook`), "Đóng" (Esc, có focus sẵn). J mở và đóng.
- 3 cột: mục, danh sách, nội dung (khung trắng).
- Mục: "Mục tiêu" (`tab.note.goal`), "Driftlife" (khi đã có mẫu), "Công thức" (khi KH05 đã sửa), "Cách chơi".
- Mốc đã đạt ghi "Đạt vào ngày N".
- "Cách chơi" (mã) có 3 bài: Bay, Trang bị và nhặt đồ, Đường về và Oxy. Ý chính: W A S D hoặc mũi tên để bay, chuột quay hướng, Shift Dash, Space phanh, chuột trái dùng đồ, 1 tới 4 hoặc con lăn đổi ô, E nhặt (giữ E mở hòm, bắt tay, qua cửa), Tab Cargo, M World Map, giữ F gọi Recall Beacon, giữ G dùng bình Oxy, hết Oxy chỉ giữ được một món.

#### UI-38 Buổi tối
Đầu "Tối nay làm gì?" (`title.evening`), "Ngày N, Tối. Tally T", "Quay lại" (Esc). Ba thẻ lớn, thẻ đầu tiên không khóa được chọn sẵn.

| Thẻ | Dòng phụ (mã) | Câu khóa |
|---|---|---|
| "Giờ giao thương" (`btn.trade`) | "Chọn hàng, mở cảng, bán cho tàu ghé lấy Tally". Phiên đầu: "Phiên hướng dẫn: giao một Hàng phế liệu cho Tikko" | "Cần sửa Khoang liên lạc và Cảng", "Cảng mở vào buổi tối" |
| "Đi đêm" (`btn.night`) | "Ra bãi vỡ ban đêm" | "Đi đêm mở sau đơn hướng dẫn", "Chưa tới tối" |
| "Bỏ qua và đi ngủ" (mã, khác `btn.skip_evening`) | "Bỏ tối nay, sang Ngày N" | theo game |

#### UI-44 Đi ngủ
- "Đi ngủ", "Ngày N → N+1", "Đang là pha X", một dòng ghi chú (ví dụ "Tối nay chưa mở phiên bán").
- Nút "Quay lại" (Esc), "Bỏ qua pha" (chỉ khi chưa ngủ được mà bỏ qua được), "Ngủ" (`btn.sleep`).
- "Ngủ" được thì có focus sẵn, không thì hiện lý do (ví dụ "Buổi sáng không bỏ qua được").

#### UI-14 Chuẩn bị bán
Đầu "Chuẩn bị bán" (mã, khác `title.prepare` "Chuẩn bị phiên bán"), "Phiên dài N giây", "Quay lại" (Esc).

| Cột | Nội dung |
|---|---|
| Trái "Làm được" | Món, "Thường", "✕ Chết" hoặc sao, "P Tally", "tối đa N". Rỗng: "Không đủ nguyên liệu cho món nào". Phiên đầu: "Tikko gọi 1 Hàng phế liệu. Kho thiếu phế liệu thì Tikko mang theo" |
| Giữa "Menu a/4 loại" (`lbl.menu_slots`) | Món đã chọn với -/+, "Hết N", "Bỏ" (`btn.remove`), "Ô trống". Đầy: "Menu đầy: bỏ bớt một loại để thêm loại khác" |
| Phải "Sẽ nạp" (khung trắng) | "Nguyên liệu nạp mà không dùng sẽ mất" (`lbl.loss_warning`), danh sách, "thiếu N", "Nạp N suất mới", "Dùng N có sẵn", "Doanh thu tối đa N Tally, chưa tính tip" |
- Nút "Mở bán" (`btn.open_shift`), khóa: "Chưa chọn món nào", "Thiếu nguyên liệu", "Tối đa 4 loại", "Phiên hướng dẫn bán đúng 1 Hàng phế liệu".
- UI-54 "Mở bán?" (khác `title.confirm_shift`). Thân: "Nạp N suất vào máy. Phần không dùng mất" (khác `lbl.confirm_load`) hoặc "Dùng N thành phẩm có sẵn, không nạp nguyên liệu mới".

#### UI-40 HUD cảng
| Vị trí | Nội dung |
|---|---|
| Trên giữa | "Còn m:ss" (đỏ khi từ 10 giây), "Ngừng nhận tàu" |
| Phải | "Tally N", "+N Tally" hiện 1,5 giây, "Tàu chờ ngoài: N" |
| Trái | Menu phiên, tối đa 5 dòng rồi "Và N món nữa". Mỗi dòng "a/b" hoặc "Hết" |
| Một dòng gợi ý | Phiên đầu theo bước, lần đầu gặp dịch vụ có câu cách làm (`hint.svc.*`), còn lại là việc gấp |

Câu gợi ý (mã): "Tikko sắp tới. Chờ tàu cập dock", "Chờ tàu đầu tiên" (`state.first_ship`), "Tàu đang cập. Đơn sẽ hiện cạnh tàu", "Fabricator tự chế theo đơn. Chờ hàng ra quầy", "Hàng đã ra quầy. Tới quầy, bấm E để lấy", "Mang hàng tới dock N rồi bấm E để giao", "Xong đơn đầu tiên", "Máy quá nhiệt: tới chỗ Làm mát, giữ E", "Khay chất thải đầy: tới khay, giữ E để nén", "Quầy đầy: lấy bớt hàng đi giao hoặc cất vào ô cất", "Có tàu chờ: tới dock N, giữ E để mở khóa neo".

Phím ở cảng: WASD đi, E làm việc, R từ chối dịch vụ, Esc tạm dừng. Phiên chạy thời gian thực.

Thẻ trong cảnh (`render/cang-hud.mjs`, canvas):

| Thẻ | Nội dung (mã) |
|---|---|
| Dock | "Dock n: trống / đang cập / đang rời / có tàu / khóa neo kẹt" |
| Đơn | Tên tàu ("Loose Bolt", "Tàu vội", "Tàu lạ"), món, sao hoặc "✕ Chết", số giây, thanh kiên nhẫn đổi mức ở 50% và 25% |
| Dịch vụ | "Nạp năng lượng", "Vá vỏ", "Chẩn đoán" (`lbl.svc.*`), "+N Tally", "[E] Nhận [R] Từ chối", "Giữ E để vá", "Giữ E thả ở vùng sáng", "E Mở bảng" |
| Fabricator | "Đang chế", "Chờ đơn", "Máy nóng", "Quá nhiệt", "Khay đầy", "Quầy đầy", thanh "Nhiệt", "Chất thải", hàng "Chờ chế" (tối đa 4 rồi +N) |
| Giữ E | "Làm mát máy", "Nén chất thải", "Mở khóa neo", "Thả ra là làm lại" |
| Nhắc E | "Lấy X", "Đặt lên quầy", "Cất vào ô cất", "Giao hàng", "Sai loại, tàu cần X" |

#### UI-46 Bảng chẩn đoán
- "Module nào có tín hiệu lạ?" (`lbl.diag.title`), số giây còn, 6 nút module.
- Phím 1 tới 6 hoặc bấm chuột. "Bấm 1 đến 6 hoặc bấm chuột. Esc để thôi" (`lbl.diag.keys`).
- Sai: "Chưa đúng, thử lại" (`lbl.diag.wrong`). Esc đóng bảng, không mở Tạm dừng.

#### UI-43 Báo cáo phiên
Đầu "Báo cáo phiên" (mã, khác `title.report`). Nút "Tiếp tục" (`btn.continue`, Enter hoặc Esc).

| Cột | Nội dung | Ẩn khi |
|---|---|---|
| "Kiếm được" | "N Tally", "Ví: N Tally", "Đơn giao được a/b", "Doanh thu sản phẩm", "Tip", "Dịch vụ" | dòng bằng 0 |
| "Uy tín", "Cảng" | "Hạng N, cao nhất M", "Quyền đã mở không bị thu hồi" (`lbl.res.rank_keep`) | |
| "Mất" | "Tàu bỏ đi" (khác `lbl.res.left`), nguyên liệu mất, "Chậm nhất ở: X", "Thành phẩm về kho" | không mất gì thì ghi "Không phí gì" |

#### UI-30 HUD ngoài không gian
DOM, không bấm chuột được. Mở World Map thì chỉ còn Oxy và cảnh báo. Tối đa 3 thông báo cùng lúc.

| Khối | Hành vi |
|---|---|
| Cột Oxy | 20 đoạn (mỗi đoạn 5%), số N và "/max". Mức 50%: tam giác và cột sọc. 25%: "Oxy thấp" (`hud.oxy.low`), góc vàng đứt nét. 10%: "Sắp hết Oxy" (`hud.oxy.critical`), viền đỏ nhịp, số to |
| Hao Oxy | "›› Hao nhanh" (`hud.oxy.fast`) khi kéo buồng hoặc hệ số Oxy lớn hơn 1 |
| Dash hỏng | "✕ Không đủ Oxy để Dash", 1 giây |
| Bình | "Bình xN (giữ G)", "Còn hồi được N Oxy" hoặc "Đã hồi tối đa chuyến này" (`hud.oxy.refill*`) |
| Cargo | kg/max. Thanh hiện 3 giây sau khi kg đổi, từ 90% "▲ Gần đầy", đầy "▲ Đầy" |
| Nhặt | Tối đa 3 dòng "+N tên (kg kg)", 3 giây |
| Ô đồ | 4 ô, mờ sau 4 giây không dùng. Tên hiện 2 giây khi đổi ô. Có số đạn |
| Mục tiêu | "Mục tiêu: X" kèm ngày 6 giây, rồi thu về cờ |
| Khu | "Vành đai ngoài, khu Gần / Giữa / Xa", 2 giây |
| Khác | Minimap góc trên phải (300x212, lề 96 và 54, còn nửa cỡ khi đánh Scrapmaw), chữ rìa map, dòng kéo buồng, trạng thái bắt |

Lời nhắc cạnh vật (`render/nhac.mjs`, chữ từ `tools/logic.mjs`): tấm "[Giữ] [phím] việc", vòng giữ kèm "Thả phím để hủy" (`prompt.release`). Chữ: "Giữ E Bắt bằng tay", "E Nhặt", "E Về trạm", "Giữ F Gọi Recall Beacon", "Giữ E Lấy Oxy", "Giữ E Qua cửa", "Giữ E Vào Station Cinder", "Giữ E Ra ngoài", "Giữ E Kích nguồn", "Giữ E Móc dây kéo buồng", "E Thả buồng", "Giữ E Khai thác", "Đầy kg". Không bấm được thì ghi lý do: "Beacon chưa bật", "Cửa đóng", "Cửa khóa nguồn, kích ở trụ bên cạnh".

Phản hồi lúc bắt (HUD-20, `render/bat.mjs`): vòng quanh con vật và thẻ "Đang bắt", "Giữ lại!", "Sắp thoát" (khi Grace còn dưới 40%), "Tê liệt", "Thoát", "Mẫu chết: tên", "Không tê liệt được", "Chỉ gây sát thương". Bắt được thì thẻ tên, sao, kg trong 2 giây.

#### UI-31 Cargo
- Bảng bên phải, game vẫn chạy. Đầu "Cargo", nút "Đóng" (Tab, Esc).
- "▲ Đầy" hoặc "Còn X kg", thanh kg.
- Thứ tự dòng: mẫu chết, rồi món không cần (nặng trước), rồi món mục tiêu có ghim "Đang cần" và số có/cần.
- Chân: tên, "Mẫu chết." hoặc "Sống N sao.", "Thả xong còn X kg trống", số lượng -/+, nút "Thả" (R).
- Khóa: "Đang ngạt" (`err.choking`), "Chuyến đã kết thúc". Rỗng: "Túi trống" (`state.bag_empty`).

#### UI-33 World Map
- "Bản đồ" (`title.map`), "M Đóng. Thời gian vẫn chạy" (vế sau chỉ khi thời gian chạy), bảng "Chú giải", khung bản đồ vẽ canvas. Không có nút, không có focus.
- Chú giải (chỉ mục đang có): Bạn, Recovery Corridor, Recall Beacon, Lối vào Cinder, Station Ember, Ngách mở, Ngách đóng, Hẻm, Mốc lớn. Mỗi mục có ký hiệu riêng (`tools/tram.mjs`, `CHU_GIAI`).

| Thao tác | Việc |
|---|---|
| Lăn chuột | Phóng quanh con trỏ, mỗi nấc x1,25 |
| + / - | Phóng 1,25 hoặc 0,8 |
| 0 | Trọn bản đồ |
| Giữ chuột trái kéo | Dời |
| Mũi tên | Đi lần lượt qua địa danh đã biết, thứ tự tây sang đông |
| Rê chuột trong 44 px | Hiện mô tả địa danh |

Mức phóng được nhớ tới khi tải lại trang. Bản đồ đang mở ở trạm thì đóng lúc rời trạm.

#### UI-35 Chọn 1 món giữ
- "Chọn 1 món giữ lại" (mã), "Chọn 1 món giữ, còn lại mất".
- Lưới thẻ, khung "Giữ lại", "Các món còn lại sẽ mất" hoặc "Không mất món nào khác", "Vật nhiệm vụ không mất" (`lbl.quest_safe`).
- Chọn sẵn: mẫu sống nhiều sao nhất, rồi theo giá Shop (luật tạm ghi trong mã).
- Chỉ một nút "Giữ món này" (`btn.keep`). Không có Esc.

#### UI-36 Kết quả chuyến
- Tiêu đề (mã): "Đã về trạm", "Hết Oxy, chuyến thất bại" hoặc "Đã bỏ chuyến".
- "Mang về kho: X kg" hoặc "Trong Cargo lúc kết thúc, đã mất". Lưới đồ. Rỗng: "Chuyến trống" (`lbl.empty_trip`) hoặc "Không có gì để mất" (`lbl.nothing_to_lose`).
- "Giữ lại được: X", mốc đạt, câu động viên "Không sao, chuyến sau đi tiếp.". Nút "Tiếp tục" (Enter).

#### UI-50 Tạm dừng
| Nút | Phím | Việc |
|---|---|---|
| "Tiếp tục" (focus sẵn) | Esc | Chơi tiếp |
| "Sổ tay" | J | UI-19 |
| "Cài đặt" | | UI-51 |
| "Về màn mở đầu" | | Đang ở trạm thì về thẳng, đang chuyến hay phiên thì hỏi UI-54 |

Tiêu đề "Tạm dừng" (`title.paused`). UI-54 đang chuyến: "Thoát chuyến?", "Cargo X kg (N món) sẽ mất", "Vẫn mất một pha", nút "Thoát chuyến". Đang phiên: "Bỏ phiên?", "Mất toàn bộ nguyên liệu đã nạp", "Phiên này nhận 0 Tally", nút "Bỏ phiên".

#### UI-51 Cài đặt
4 trang: Hình ảnh, Âm thanh, Điều khiển, Hỗ trợ (`set.group_*`). Q/E hoặc bấm tab đổi trang, ↑↓ chọn dòng, ←→ chỉnh, R trả dòng đang chọn về mặc định, Esc quay lại. Mỗi dòng có một câu giải thích (`set.desc.*`).

| Trang | Dòng | Giá trị | Mặc định |
|---|---|---|---|
| Hình ảnh | Toàn màn hình | Tắt, Bật (ẩn nếu trình duyệt không cho) | Tắt, không lưu |
| Hình ảnh | Độ sáng | 40 tới 100%, bước 10 | 60 |
| Hình ảnh | Chất lượng hình | Tự động, Nhẹ máy, Cân bằng, Đẹp nhất | Tự động |
| Hình ảnh | Tốc độ khung hình (mã) | Tự động, 60, Theo màn hình | Tự động |
| Hình ảnh | Cỡ chữ và nút (`set.ui_scale`) | 90, 100, 110, 125% | 100 |
| Âm thanh | Âm lượng tổng, Hiệu ứng, Cảnh báo, Giọng nói | 0 tới 100, bước 10 | 80, 80, 90, 100 |
| Điều khiển | Khi khoan, bắt, mở (`set.hold_toggle`) | Giữ phím, Bấm phím | Giữ phím |
| Điều khiển | Bảng phím 2 cột | chỉ đọc, thêm "1 đến 4" đổi đồ, "R" từ chối ở cảng | |
| Hỗ trợ | Gợi ý cho người mới | Bật, Tắt | Bật |
| Hỗ trợ | Giảm rung và chuyển động | Bật, Tắt | theo hệ điều hành |
| Hỗ trợ | Giảm nhấp nháy | Bật, Tắt | Tắt |
- Lưu ở `localStorage` khóa `novent.caidat`, tách khỏi bản lưu thế giới.
- Nền: từ UI-01 là tranh Home, từ Tạm dừng là cảnh game.
- Không có thanh "Nhạc" dù game có nhạc và dữ liệu cài đặt có `amNhac` = 70.

#### UI-53 Thoại
- Chân dung (Việt, Niamh bên phải, người khác bên trái), tên, câu thoại (`VO_*`, `NOI_*`).
- "Tiếp" hoặc "Xong" (E). Space, Enter, bấm chuột chỗ bất kỳ cũng qua câu. "Bỏ qua" (Esc) bỏ cả cảnh.

#### UI-54 Hộp xác nhận
"Quay lại" là nút chính có focus sẵn (Esc). Nút việc màu đỏ, mặc định "Xác nhận" (`btn.confirm`). Đóng hộp thì focus về nút đã mở nó.

#### Hết chương 1 (chưa có mã)
- "Hết chương 1", "Đầu đẩy sáng lại một phần. Sóng của Station Lantern vang lên trong khoang liên lạc".
- Số liệu: ngày, chuyến ra ngoài (kèm số lần thất bại), phiên giao thương, hạng cảng cao nhất.
- 3 câu chỉ cho bản demo: "Hết bản chơi thử. Cảm ơn bạn đã chơi!", "Bạn bí ở đâu? Thích đoạn nào?", "Kể cho người gửi link này nghe nhé.".
- Nút "Về màn mở đầu", "Chơi tiếp" (chính, focus sẵn).

#### Lớp phụ (đều chưa có mã)
| Lớp | File | Hành vi |
|---|---|---|
| Splash | index.html, splash.mjs | 3 tranh, logo, thanh tải và %, mẹo `UI_TIP_01..04` đổi mỗi 4 giây, "Vào luôn" (`UI_SPLASH_VAO`), "Mạng đang chậm" kèm "Tải lại" sau 20 giây đứng. Tối thiểu 1,5 giây, mờ 0,4 giây, chặn phím |
| Chuyển ngày | ui/lop.mjs `quaNgay` | Tối 0,6 giây, "Ngày N" lật sang "Ngày N+1", "Đã lưu" hoặc "Chưa lưu được" + "Bấm phím bất kỳ để chơi tiếp" (`UI_SLEEP_*`). Giữ 1,6 giây, lỗi lưu thì chờ phím |
| Dải chuyển pha | ui/lop.mjs `dai` | 1 giây, ví dụ "Chiều → Tối", ẩn thoại trong lúc đó |
| Màn che chờ | ui/lop.mjs `che` | Ví dụ "Đang mở cửa khí", mờ 0,2 giây, chặn thao tác |
| Toast | ui/bo.mjs `baoDong` | Chỉ giữ cái mới nhất, 3 giây, chuyển màn thì xóa |
| Thanh chỉ dẫn | ui/chi-dan.mjs, data/chi-dan.mjs, tools/chi-dan.mjs | Một gợi ý một lúc (`tut.*`, `demo.*`), chữ đọc ít nhất 8 giây, nhấp nháy sau 20 giây, có vòng và mũi tên chỉ đích, không dừng game, tắt bằng "Gợi ý cho người mới" |
| Nhãn trong cảnh | render/nhan.mjs, render/song.mjs | Tên vật khi đứng gần, "Recall Beacon" kèm "Giữ F về trạm" |
| Công cụ người thử | tools/bang.mjs, render/goc-nhin.mjs | F8 bảng số, H bài thử mù, C góc camera, đếm khung hình. Không thuộc bản cho người chơi |

### 3. Quy ước chung
#### Phím
| Phím | Việc |
|---|---|
| Mũi tên | Xuống/phải tới mục sau, lên/trái về mục trước, quay vòng. Ở dòng cài đặt ←→ đổi giá trị |
| Tab, Shift+Tab | Nhảy vùng (đầu, panel, chân). Một vùng thì đi từng nút. Riêng trong Cargo, Tab đóng bảng |
| Enter | Bấm nút đang focus |
| Space | Không bấm nút đang focus (tránh bấm nhầm lúc phanh). Trong thoại thì qua câu |
| Esc | Lùi một lớp: màn che, World Map, F8, Cargo, Chuẩn bị bán, màn phòng, rồi bật/tắt Tạm dừng |
| Chữ cái trên nút | Bấm nút đó (E, R, Q), không lặp khi giữ |
| J / M / Tab | Sổ tay / World Map / Kho ở trạm, Cargo ngoài không gian |
| Con lăn, 1 tới 4 | Đổi ô đồ khi chơi |

#### Tay cầm (`ui/tay-cam.mjs`)
| Nút | Phím giả |
|---|---|
| A, B, X | Enter, Esc, R |
| LB, RB | Q, E |
| LT, RT | -, + |
| D-pad, cần trái (ngưỡng 0,6) | Mũi tên |
| Start | Esc, kể cả khi không có màn |

Ngoài Start, tay cầm chỉ chạy khi có màn đang mở. Bản web chưa đi lại và chưa bay được bằng tay cầm. Lặp sau 0,4 giây, mỗi 0,12 giây (chỉ mũi tên, -, +). Bảng phím tay cầm đầy đủ cho Unity nằm ở `gdd/he-thong/ux-ui.md` 2.9.

#### Focus
- Mở màn: phần tử `data-focus`, không có thì nút chính chưa khóa, không có nữa thì phần tử đầu.
- Lớp trên cùng giữ focus: hộp xác nhận, rồi hộp giữa màn, rồi cả màn.
- Vẽ lại cùng màn thì giữ nguyên focus và vị trí cuộn.
- Nút thanh đáy và tab bấm được bằng chuột và phím tắt, nhưng mũi tên bỏ qua.
- Mỗi màn một nút chính. Nút khóa luôn kèm câu lý do ngay dưới.

#### Cỡ giao diện 90 / 100 / 110 / 125%
| Đổi | Không đổi |
|---|---|
| 6 biến cỡ chữ và nút: tên màn, panel, chữ, chữ phụ, nhỏ nhất, nút. Làm tròn, sàn 20 px | Lề, khoảng cách, vị trí khung, canvas |
| | Cỡ px viết cứng trong `ui/kieu.mjs`, chữ vẽ trên canvas (nhãn cảnh, thẻ cảng) |

Ở 90% chữ phụ và chữ nhỏ nhất vẫn là 20 px vì chạm sàn.

#### Cài đặt khác ảnh hưởng UI
| Cài đặt | Tác dụng |
|---|---|
| Độ sáng | Lọc sáng nền và cảnh, hệ số giá trị / 60 |
| Giảm rung và chuyển động | Bỏ nháy cảnh báo Oxy, bớt chuyển động trôi. Chữ cảnh báo vẫn hiện |
| Giảm nhấp nháy | Đèn chớp chuyển sang sáng đều |
| Gợi ý cho người mới | Bật/tắt thanh chỉ dẫn |

#### Màu và cỡ (`ui/mau.mjs`)
| Nhóm | Token và mã |
|---|---|
| Nền | nen #121236, panel #1B2050, o #252F63, nenTram #21204A |
| Khung trắng | trang #F3EFE6, muc #1D2045, mucPhu #565A80, thieuTrang #B3261E, datTrang #176B58 |
| Viền | vien #4E5A8A, vienNut #7C8AC4 |
| Chữ | chu #EAF1FF, chuPhu #AAB6DC, khoa #7F89AD |
| Nhấn | amber #F26B1D, oxy #62DDEB, canhBao #FFF08A, nguy #FF6B6B, dat #6FDDA0, hiem #B083F0 (tạm) |

| Cỡ (px) | Giá trị |
|---|---|
| Chữ | tên màn 42, panel 30, chữ 22, phụ 20, nhỏ nhất 20 |
| Bố cục | lề ngang 58, lề dọc 32, giữa panel 32, trong panel 24, khe 16, bo 12, viền 2, nút cao 56 |
| Phông | Montserrat (dự phòng Segoe UI), độ đậm 500, 600, 700 |

Khung, nút, ô là hình 9-slice của Art (`anh/ui/khai-bao-ui*.json`). Màu và phông chỉ khai ở `mau.mjs`, `kieu.mjs`, `bo.mjs`.

### 4. Chưa rõ
| Điều chưa rõ | Đã thấy | Hỏi ai |
|---|---|---|
| Chuẩn độ phân giải và cỡ chữ | `ux-ui.md` phần "Hiện hành" ghi khung 1280x720, chữ 100/150/200%. Mục 2.14 và mã dùng 1920x1080, 90/100/110/125% | GDM |
| Cài đặt theo tài liệu nào | `ux-tung-man.md` ghi 3 trang, không có Âm thanh cho web. Mã có 4 trang, thêm Tốc độ khung hình | GDM |
| Thanh "Nhạc" | Có `set.vol_music` và giá trị lưu, không có thanh kéo | GDM |
| Chữ nguồn chuẩn cho Unity | Mã và `strings.tsv` lệch ở `title.report`, `title.prepare`, `title.confirm_shift`, `title.sleep`, `title.failed`, `lbl.confirm_load`, `lbl.res.left`, `btn.skip_evening`, `set.desc.quality` | GDM |
| Cargo dạng lưới hay danh sách | GDD ghi lưới 6x4 (PROPOSED), mã là danh sách | GDM |
| Đổi phím (UI-52) | GDD có, web chưa dựng. Bảng phím web chỉ đọc | GDM |
| Màn co-op (UI-04, 34, 37, 39) và UI-21, 22 | Không có trong web. MVP có co-op 2 người | GDM, Tech Lead |
| Tay cầm khi chơi | Web chỉ điều khiển menu. Unity làm theo 2.9 hay không | Tech Lead |
| Phóng cỡ giao diện ở Unity | Web chỉ phóng chữ và nút theo biến, sót px cứng và canvas | Tech Lead |
| Màn Hết chương cho bản thật | Chữ hiện tại là chữ xin góp ý của bản demo | GDM |
| Luật chọn sẵn món giữ ở UI-35 | Mã ghi là luật tạm | GDM |
| Tọa độ, kích thước từng khối | Không chép ở đây. Xem `ban-giao/ui-concept/ux-tung-man.md`, chỗ lệch thì đo `ui/kieu.mjs` | Tech Lead |
