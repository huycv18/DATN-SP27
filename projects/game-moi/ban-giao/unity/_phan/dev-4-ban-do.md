# Bản đồ chuyển đổi: trạm, chế đồ, cảng, truyện, chỉ dẫn, UI (Dev 4)

Đường dẫn tính từ `projects/game-moi/`. Mã web nằm trong `greybox-web/`, số nằm trong `config/chuong-1/`.

## Đi lại trong trạm

**Làm gì:** người chơi đi trong Station Ember (một tầng, 8 chỗ làm việc), tới gần chỗ nào thì hiện lời nhắc, bấm E để mở. Bấm chuột vào một phòng thì tự đi tới.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/tram-va-cang.md` A1 (T1 tới T5, LOCKED và PROPOSED), A2 (T6, T7) |
| Mã web | `src/tram/index.mjs` (đi, sàn, lời nhắc, camera), `src/tram/ve.mjs` (vẽ, người trên trạm, bảng tên), `src/tram/du-lieu.mjs` (sàn, vòng tường, máy chắn, sinh từ hình của Art) |
| Số | `ThamSoDon.csv`, nhóm `StationMovement` |
| Unity đang có | chưa rõ |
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
| Unity đang có | module vòng ngày (theo brief), phần khớp luật dưới đây thì chưa rõ |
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
| Unity đang có | module kho và đai đồ (theo brief), phần khớp luật dưới đây thì chưa rõ |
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
| Unity đang có | module đai đồ (theo brief), phần còn lại chưa rõ |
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
| Unity đang có | chưa rõ |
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
| Co-op | Host nắm trạng thái và kết quả. Thanh nạp: máy khách vẽ, host quyết trúng hay trượt (chưa rõ cách bù trễ, hỏi Tech Lead) |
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
| Số | Chữ: `strings/strings.tsv` (mã `VO_*`, `NOI_*`). Nét mặt theo câu nằm trong mã (`MAT`) |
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
| Unity đang có | chưa rõ |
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
