# Vẽ cảnh 2D (Dev 5)

Cách đặt từng hình lên cảnh nằm ở `dung-canh.md`. Trang này nói phần còn lại: vẽ theo thứ tự nào, ai che ai, sáng tối ra sao, nạp và thả hình thế nào.

Mọi thứ ở đây chỉ là hình. Đổi số nào ở trang này cũng không được làm đổi mô phỏng (LOCKED D-MAP-01). Px trong trang tính ở màn 1080p.

## Thứ tự vẽ một khung
**Làm gì:** người chơi bay trên một mặt phẳng, bên dưới là vực có nhiều tầng, thông tin cần đọc luôn nằm trên cùng.
| Mục | Nội dung |
|---|---|
| Luật | `do-sau-thi-giac.md` mục 3, 4.1, 4.2 (LOCKED D-MAP-01) |
| Mã web | `render/render.mjs`, hàm `draw`, `drawScene`. Trạm: `tram/ve.mjs`, `drawTram` |
| Số | Không có số riêng |
| Phải làm | Mỗi dòng dưới đây là một Sorting Layer hoặc một lượt vẽ, đặt tên trong một chỗ. Đừng để thứ tự phụ thuộc vào vị trí Z hay thứ tự tạo object |
| Co-op | Mỗi máy tự vẽ. Không gửi gì qua mạng |
| Phép kiểm chép sang được | `nen.test.mjs`: "ghép thật: module đang có chạy cùng core, bật tắt lớp sâu không đổi đường bay", "ảnh không đổi mô phỏng..." |
| Web khác GDD | Không |

**Ngoài trời, vẽ trước tới vẽ sau:**
1. Nền trời: dải màu, tinh vân, sao.
2. Lớp L4, rồi sương của L4.
3. Lớp L3, đàn Driftlife bơi ở L3, sương L3, rồi bóng rơi xuống L3.
4. Lớp L2, đàn bơi ở L2, mảnh trôi tầng giữa, bóng Driftlife lướt nền, sương L2, rồi bóng rơi xuống L2.
5. Lớp phủ đêm, bụi sau, tối mép màn.
6. Vật có va chạm mà tranh đã vẽ sẵn: chỉ lộ phần nằm ngoài mép tranh.
7. Sàn tranh, rồi bóng rơi lên sàn, rồi bóng rơi xuống tàu lớn bên dưới.
8. Bóng đổ của đèn và nắng.
9. Dấu trên sàn: hành lang, dòng bụi ở rìa, ngách, cửa, vết vỡ quặng, nền vùng báo đòn, dải hazard.
10. Vòng dưới chân người. Vạch đứt nối xuống bóng đã bỏ (Lead 2026-12-29).
11. Vật đứng ở L1: vách, xác tàu, quặng, Driftlife, đồ rơi, người. Xếp theo mục Che khuất.
12. Mái của tàu lớn. Mái mờ đi khi người ở trong lòng tàu.
13. Bản đồ sáng, nhân lên mọi thứ đã vẽ.
14. Mặt đèn và màn hình vẽ sẵn, cộng sáng.
15. Tiền cảnh L0 của tranh, bụi trước, mảnh L0 rời.
16. Nét cần đọc: viền vùng báo đòn, vết mòn quặng, vòng bắt, dây Tether, tên con vật, viền hazard, mũi tên báo mảnh trôi, viền người bị che, lời nhắc.
17. Giao diện.

**Trong Cinder** không có bước 1 tới 6. Vỏ tàu ngoài phòng và sàn các phòng vẽ ở chỗ của L2, rồi tiếp từ bước 8.

**Ca biên:** nền vùng báo đòn vẽ ở bước 9, dưới chân vật. Viền của nó vẽ ở bước 16, trên cả L0. Tách hai phần như vậy thì vùng báo không che con vật mà vẫn luôn đọc được.

## Lớp sâu, sương và nền trời
**Làm gì:** nhìn xuống thấy sâu, và càng xa trạm càng tối, nhiều bụi, như lặn xuống.
| Mục | Nội dung |
|---|---|
| Luật | `do-sau-thi-giac.md` mục 3, 5 và 5.1. Số lớp là PROTOTYPE, số theo khoảng cách là PROPOSED |
| Mã web | `render/lop.mjs` (`profilesOf`, `soanDecor`, `manhQuanh`), `render/canh.mjs` (`sau`, `theoVung`, `doanTroi`), `render/khong-gian.mjs` |
| Số | `VisualDepth.csv`, `SpaceMood.csv`, `SpaceZoneTint.csv` |
| Phải làm | Làm tối, bớt màu và làm mờ hình lớp sâu một lần lúc nạp hoặc lúc xuất hình, đừng làm mỗi khung. Sương là một lớp phủ cả màn sau mỗi lớp |
| Co-op | Mỗi máy tự tính theo camera của mình |
| Phép kiểm chép sang được | `nen.test.mjs`: "parallax: ở tâm chunk thì đúng chỗ, camera đi 10 u thì L4 lệch khỏi L1 6 u", "lớp sâu: cùng seed cùng mảnh, không tiêu luồng rng của mô phỏng, mật độ đúng". `khong-gian.test.mjs`: cả ba phép. `tang-giua.test.mjs`: cả bốn phép |
| Web khác GDD | Có, xem bảng dưới. Theo web: các số này được duyệt bằng ảnh trong game ngày 2026-12-25 |

| Lớp | Parallax | Sáng còn, web | Sáng còn, GDD | Bão hòa, web | Bão hòa, GDD | Mờ, web | Mờ, GDD |
|---|---|---|---|---|---|---|---|
| L0 | 1,25 | 35% | 35% | 30% | 30% | 3 px | 3 px |
| L2 | 0,85 | 62% | 60% | 95% | 55% | 0 | 1,5 px |
| L3 | 0,65 | 50% | 40% | 85% | 35% | 0 | 3 px |
| L4 | 0,4 | 38% | 25% | 70% | 20% | 2 px | 6 px |

Bảng tương tự ở `dung-canh.md` mục 7 đang ghi số GDD cũ. Dùng cột web ở đây.

L0 trong bảng là mảnh rời. Hình L0 nằm trong tranh thì giữ nguyên màu Art vẽ.

**Công thức:**
- Vị trí một hình lớp sâu = chỗ của nó + (1 - Parallax) x (camera - neo). Neo là chỗ camera đứng mà hình nằm đúng vị trí.
- Sương sau lớp n: phủ màu nền trời tại chỗ, đục `FogLnPercent`. Sau L3 và sau L2 phủ thêm đen, đục `DepthDarkPercent`. Vì vậy L2 tối một lần, L3 và L4 tối hai lần.
- Mọi cột của `SpaceMood.csv` nội suy thẳng theo khoảng cách từ camera tới trạm, giữa ba mốc 60, 250 và 435 u. Ngoài hai đầu thì giữ số của mốc đầu và mốc cuối.
- Màu nền pha thêm màu vùng: phần = kẹp(0,5 + s / 40, 0, 1) x `TintPercent`, s là khoảng cách tới ranh vùng, dương khi ở trong.
- Tranh của một vùng hiện theo kẹp((s + 8) / 4, 0, 1): đủ khi còn cách ranh 4 u, tắt hẳn ở 8 u.

**Ca biên:**
- Vùng đã có tranh thì tắt mảnh game tự rải, nếu không mảng tối phẳng đè lên tranh.
- Mảnh trôi tầng giữa: lưới 8 u, mỗi ô nhiều nhất một mảnh, xác suất 0,65, 0,85 và 1 ở khu Gần, Giữa, Xa. Trôi tối đa 0,3 u mỗi giây. Giảm chuyển động thì đứng yên.
- Rải mảnh phải dùng luồng số ngẫu nhiên riêng, không được bốc số của mô phỏng.

## Bóng rơi xuống lớp dưới
**Làm gì:** cho người chơi biết mình đang lơ lửng cách thứ bên dưới bao xa.
| Mục | Nội dung |
|---|---|
| Luật | `do-sau-thi-giac.md` 4.3 (PROTOTYPE) |
| Mã web | `render/hinh.mjs` (`shadowParams`, `shadowPoint`, `matNhan`, `receiverUnder`, `blendReceiver`) |
| Số | `VisualDepth.csv`, bảng `ShadowVisualProfile` |
| Phải làm | Một hàm tìm mặt nhận, một sprite bóng mềm phóng theo công thức |
| Co-op | Mỗi máy tự tính |
| Phép kiểm chép sang được | `nen.test.mjs`: "bóng đổi mặt nhận: cũ mờ, mới rõ trong đúng thời gian chuyển". `tang-giua.test.mjs`: "bóng: sàn tranh, rồi mảnh trôi, rồi tàu lớn, khoảng không thì không có bóng" |
| Web khác GDD | GDD 4.3 ghi hai bộ số. Theo dòng "Số đang chạy trên bản web" |

**Công thức,** d là khoảng cách xuống mặt nhận, đơn vị u, quá 5 u thì không có bóng:
- Bề rộng bóng = bề rộng vật x max(0,65, 1 - d / 8).
- Độ đậm = min(1, max(0,35, 0,6 x (1 - d / 6)) x 1,8). Driftlife lấy 45% của số đó, riêng bóng trên sàn tranh lấy 29%.
- Độ mờ = 1,5 px x d.
- Chỗ bóng rơi lệch 0,16 u mỗi u sâu, về hướng (X +1, Z -1).

**Thứ tự tìm mặt nhận:** 1. sàn tranh, coi như sâu 0,25 u. 2. mảnh trôi hoặc mảnh L2. 3. tàu lớn L3, coi như sâu 2,5 u dù vẽ sâu hơn. 4. không có gì thì chỉ còn vòng quanh người và một dấu mờ hướng xuống.

**Ca biên:**
- Bay từ mặt này sang mặt khác thì bóng cũ mờ đi và bóng mới rõ lên trong 0,15 giây.
- Tàu lớn tính đúng độ sâu thật thì bóng rơi cách người cả phần ba màn, không ai hiểu là bóng của mình. Vì vậy mới lấy 2,5 u.
- Ở bến có đèn thì bóng của đèn thay bóng này. Hai loại nhường nhau dần theo phần ánh sáng của bến.
- Ban đêm nền gần đen, bóng đen mất vào nền. Dưới bóng của người có thêm một quầng sáng tím nhạt bán kính 0,8 u.

## Che khuất
**Làm gì:** vật gần camera che vật xa, nhưng người chơi không bao giờ mất dấu nhân vật của mình.
| Mục | Nội dung |
|---|---|
| Luật | `do-sau-thi-giac.md` 4.2 (LOCKED D-MAP-01). L0 che tối đa 15% màn (PROTOTYPE) |
| Mã web | `render/hinh.mjs` (`order`, `sortScene`), `render/render.mjs` (`occluders`, `drawScene`, `admitL0`), `render/phong.mjs` (`lopHien`) |
| Số | Trong mã: hằng `LO`. Trần 15%: tham số `L0MaxScreenCoveragePercent` |
| Phải làm | Xếp theo chân vật, không theo tâm. Tính lại mỗi khung cho vật động, vật tĩnh thì tính trước được |
| Co-op | Mỗi máy tính theo người của máy đó. Riêng cửa đang đóng hay mở là trạng thái của host |
| Phép kiểm chép sang được | `nen.test.mjs`: "thứ tự vẽ: chân ở (-1,-1) che chân ở (0,0)", "thứ tự vẽ: vách dài đúng ở cả hai bên, kể cả khi tâm vách lừa phép x + z". `canh.test.mjs`: "đèn xuyên vách...", "đèn gắn trên vách ẩn cùng vách (ART-68)" |
| Web khác GDD | Thời gian mờ của L0 còn TBD trong GDD. Web cho mảnh L0 che người xuống 55% ngay lập tức |

**Công thức xếp trước sau:** xem `dung-canh.md` mục 3. Hai vật mà khung hình trên màn không chạm nhau thì khỏi so. So xong thì xếp như một đồ thị "ai phải vẽ trước ai". Gặp vòng lặp thì lấy vật xa nhất ra trước.

**Có hai cách, tùy nơi:** ở ngoài trời và Cinder thì khoét lỗ trên vật che. Trong trạm thì không khoét, vẽ lại người mờ 45% đè lên. Trạm làm khác vì đồ đạc đứng sát nhau, khoét lỗ là thủng nhiều món cùng lúc.

**Trong trạm** (`tram/ve.mjs`): xét một điểm ở ngực người. Món nào vẽ sau người mà khung hình trên màn trùm điểm đó thì vẽ lại người với độ đậm 45%, trước lớp tiền cảnh L0. Chỉ làm cho người chơi, không làm cho Ingrid và Linh.

**Vật che người, ngoài trời và Cinder:**
1. Lấy ba điểm trên người ở độ cao 0,1, 0,5 và 1 u.
2. Vật đặc cao trên 0,5 u, vẽ sau người, có khối trên màn trùm một trong ba điểm đó là vật che.
3. Khoét một lỗ mờ hình bầu dục 270 x 189 px (bán kính, tính ở size 5) quanh người, mép tan trong 54 px. Giữa lỗ, vật che còn 25%.
4. Lỗ mở ra trong 0,15 giây và khép lại trong 0,25 giây.
5. Vẽ thêm viền màu của người đè lên trên. Mảnh L0 che người cũng kích hoạt viền này.

**Ca biên:**
- Chỉ vật che mới khoét. Khoét cả nền thì thành lỗ đen.
- L0 không hiện trong 24 u quanh hai trạm, và rõ dần tới 32 u.
- Phòng sau cửa đóng thì ẩn cả phòng, cả đồ đứng trong đó, cả đèn của phòng đó.

## Ánh sáng theo nơi
**Làm gì:** mỗi phòng và mỗi vùng có một không khí riêng, có một nguồn sáng chính rõ ràng.
| Mục | Nội dung |
|---|---|
| Luật | PROPOSED, cột `Status` của hai bảng CSV. Giới hạn 3 lần sáng tối mỗi giây là luật an toàn, không nới |
| Mã web | `render/anh-sang.mjs`: `chon` (trộn các nơi), `phu` (bản đồ sáng), `bong` (bóng đổ), `duoc` (giới hạn nhấp nháy). `render/render.mjs`: `phongSang`, `vungSang` |
| Số | `SceneLight.csv`, `LightSource.csv`, `LightFlicker.csv` |
| Phải làm | Bản đồ sáng một phần tư cỡ màn, nhân lên cảnh. Cách làm trong Unity ở `dung-canh.md` mục 5 và 6 |
| Co-op | Mỗi máy tự tính theo chỗ đứng của người máy đó. Đèn theo Scrapmaw lấy trạng thái từ host |
| Phép kiểm chép sang được | `anh-sang.test.mjs`: "bảng ánh sáng: mỗi nơi một nguồn chính có bóng hoặc một hướng nắng...", "các kiểu đèn...", "an toàn mắt: cả khung không quá ba lần sáng tối mỗi giây ở mọi nơi...", "bóng ngược phía nguồn..." |
| Web khác GDD | Không |

**Nơi nào đang chiếu:**
- Trong Cinder: phòng gần người nhất. Đứng ở khung cửa thì vẫn có một phòng.
- Ngoài trời: phần của bến = s²(3 - 2s), s = kẹp((22 - d) / 16, 0, 1), d là u từ camera tới bến. Phần còn lại là vùng đang bay. Vào lòng tàu The Keel thì vùng nhường dần cho ánh sáng của tàu, từ cách trục tàu 24 u tới 14 u.
- Đổi nơi thì hai bộ số trộn trong 0,9 giây và tổng luôn bằng 1. Từ trạm ra chuyến bay thì vào thẳng, không trộn.

**Thứ tự tính bản đồ sáng:** 1. tô nền tối. 2. tô từng phòng. 3. viền tối chân vách. 4. cộng từng đèn. 5. cộng vũng nắng ở bến. 6. khoét trắng người, Driftlife, vật nhặt và mặt đèn. 7. cộng đèn mũ. 8. nhân lên cảnh. 9. lượt Color Dodge cho đèn mạnh hơn 1.

**Nhấp nháy, bắt buộc giữ:**
- Gộp mọi nguồn trên màn: không quá 3 lần sáng tối đột ngột trong một giây bất kỳ. Lần thứ tư bị bỏ, đèn giữ mức nghỉ.
- Hai nguồn đổi cách nhau dưới 0,05 giây tính là một lần.
- Chớp được xin phép trước đèn chập. Hai chỗ chớp khác nhau cách nhau ít nhất `MinSpacing` giây.
- Giảm chuyển động bật thì đèn đứng yên và không có chớp.

**Ca biên:**
- Đèn trong phòng bị cắt theo khối phòng, kéo cao 2,4 u, nên không lọt qua vách. Đèn ở lối ra thì không cắt.
- Vừa sửa xong một khoang thì đèn bật lần lượt trong khoảng 1,5 giây, mỗi cái nháy một lần rồi đứng.
- Đèn gắn với hình lớp sâu thì trôi theo lớp đó.
- Đèn tạm của hiệu ứng tối đa 8 cái, mạnh nhất lấy trước, không đổ bóng.
- Độ sáng người chơi chỉnh trong Cài đặt nhân lên cảnh, không nhân lên giao diện.

## Đêm
**Làm gì:** nền tối và lạnh, vật cản vẫn đọc được, thứ cần chú ý sáng như ban ngày.
| Mục | Nội dung |
|---|---|
| Luật | `map.md` 2.13 mục 6 (PROPOSED). Độ dễ đọc ban đêm còn mở ở TBD-MAP-02 |
| Mã web | `render/dem.mjs`, `render/dan.mjs` (`phaDem`), `render/than.mjs` (`draw`), `render/render.mjs` (`dim`, `mucToi`) |
| Số | Mức đêm N = 0,55, tham số `Night.Darkness`, chặn trên 0,9. Các số còn lại nằm trong `dem.mjs` |
| Phải làm | Shader sprite có hai tham số: màu phủ và mức phủ. Không cần nhân đôi hình như bản web |
| Co-op | Đêm là trạng thái của phiên, host giữ. Màu thì mỗi máy tự pha |
| Phép kiểm chép sang được | `nen.test.mjs`: ba phép có tên bắt đầu bằng "đêm". `vat-dem.mjs`: vật cản sáng ít nhất 1,6 lần nền ngay sau nó, đo trên ảnh |
| Web khác GDD | Không |

| Thứ | Ban đêm |
|---|---|
| Nền trời, lớp sâu | Phủ `#00122A`, mức (1 - `NightFactor`) x N / 0,55. Bỏ bớt 35% mảnh tự rải, chọn cố định theo mã mảnh |
| Sàn tranh ngoài trời, sàn Cinder | Phủ `#00122A` mức N |
| Vật cản rời và vách ngoài trời: đá, xác nhỏ, quặng | Phủ `#131116` mức min(N, 0,45). Mép trên dày 2,5% chiều cao hình, cộng sáng 70% của chính nó |
| Thân tàu dựng từ tấm | Giữ màu ban ngày, cộng thêm 18% của chính nó. Riêng mái The Keel phủ `#131116` mức min(N, 0,6) |
| Vách và đồ trong phòng Cinder | Không đổi |
| Người, Driftlife, vật nhặt, hazard, báo đòn, đèn | Không tối. Driftlife có thêm quầng sáng bán kính 2,4 lần thân |

**Công thức:** vật cản ở xa trạm vốn đã tối sẵn một phần t theo `SceneryDarkPercent`. Ban đêm mức gộp là 1 - (1 - N)(1 - t), làm tròn 0,05.

**Ca biên:**
- Không phủ một lớp tối lên cả màn. Phủ như vậy thì hazard và báo đòn tối theo.
- Phủ một màu xanh mạnh lên vật cản thì mất hết nét mực và khối, trông thành tấm phẳng. Bản web đã sửa lỗi này ba lần.
- Sửa màu đêm xong phải xem đủ mọi vùng, không chỉ khu đang làm.

## Cỡ hình và viền
**Làm gì:** mọi hình cùng một độ nét, vật chơi được có viền mực.
| Mục | Nội dung |
|---|---|
| Mã web | `render/anh.mjs` (`spriteBox`, `fitScale`), `render/canh.mjs` (`khungHinh`), `render/dan.mjs` (`sprite`, `ringOf`), `render/than.mjs` |
| Số | Bảng hình `bang-anh.json`: `pxPerU`, `anchorUp`, `base`. Thân tàu: mục `formula` của bảng đó |
| Phải làm | Pixels Per Unit theo cột trong `SceneLayout.csv`. Viền làm bằng shader |
| Co-op | Không |
| Phép kiểm chép sang được | `nen.test.mjs`: "ảnh: sprite phóng theo chân đế, neo đúng tâm, texture khối khớp mặt trên và mặt bên", "mảnh chắp: không chồng nhau...", "biến thể theo ô: đúng tỷ lệ weight, cố định theo mã khối, mặt và ô" |
| Web khác GDD | Không |

| Nhóm hình | Px mỗi u |
|---|---|
| Phòng trạm, bến Ember | 108 |
| Phòng Cinder | 108, 19 hình từ 54 |
| Lòng tàu The Keel | 72 |
| Hình dùng chung nhiều chỗ, đặt vào vùng Ember | 21 tới 137, tùy chỗ đặt phóng to hay thu nhỏ |
| Vật rời: đá, đồ nhặt, con vật | 66 tới 216, theo bảng |

**Công thức:**
- Cỡ trên màn = px của hình / pxPerU x px mỗi u của màn. Ở size 5,7 màn có 95 px mỗi u, nên hình 108 px mỗi u hiện ở 88%.
- Vật rời có `base` thì phóng cho chân đế khít vào vùng va chạm: hệ số = min(rộng va chạm / `base.w`, sâu va chạm / `base.d`).
- Viền mực dày 2 px ở size 5, tức khoảng 0,02 u. Thân tàu dùng nét 0,055 u, màu `#121430`.
- Khối hộp: mặt trên 100% sáng, vách trái 82%, vách phải 56%.

**Ca biên:**
- Vật ở L1 mới được viền. Lớp sâu và L0 không viền (LOCKED D-MAP-01).
- Một vật có nhiều hình thì chọn theo mã vật, không bốc ngẫu nhiên, để lần nào vào cũng như nhau.
- Hình đặt ở hai chỗ với hai cỡ: đừng đổi Pixels Per Unit của file, đổi Scale của object.

## Đổi cảnh và nạp hình
**Làm gì:** qua cửa là một nhịp tối ngắn, mở ra thì cảnh đã đủ hình.
| Mục | Nội dung |
|---|---|
| Mã web | `render/phu-nap.mjs`, `render/cho.mjs`, `render/canh.mjs` (`amTruoc`), `render/nong.mjs`, `core/hang-cho.mjs` |
| Số | Trong mã, chép ở bảng dưới |
| Phải làm | Nạp cảnh kế bất đồng bộ từ trước khi tới cửa. Màn tối chỉ mở khi hình trong khung đã sẵn. Tải lên card chia nhiều khung |
| Co-op | Mỗi máy tự nạp. Người vào trước không phải đợi người sau, trừ lúc xuất phát cần cả nhóm Ready |
| Phép kiểm chép sang được | `phu-nap.test.mjs`: cả năm phép. `canh.test.mjs`: "hàng chờ chung: mỗi khung không quá hạn, việc gấp làm trước, việc hỏng không chặn việc sau" |
| Web khác GDD | GDD không quy định |

| Mốc | Số |
|---|---|
| Bắt đầu nạp Cinder khi còn cách cửa | 25 u |
| Nạp hình quanh khung | 550 px ngoài mép màn, khoảng 5,8 u |
| Nạp phòng kế trong Cinder khi còn cách | 10 u |
| Nạp lại hình trạm khi bay về, còn cách cửa khí | 15 u |
| Màn tối đợi tối đa | 3 giây, hình hỏng cũng không kẹt |
| Đợi lâu hơn thì hiện logo và thanh chạy | 0,5 giây |
| Việc nền mỗi khung | 4 ms |

**Thứ tự nên theo khi nạp:** 1. sàn chỗ đang đứng. 2. hình đang trong khung. 3. sàn phòng kế. 4. hình quanh khung. 5. viền và các bản dựng thêm.

**Ca biên:**
- Sàn thiếu thì cả phòng đen, vách thiếu thì ít ai để ý. Vì vậy sàn có hàng riêng và bị thả sau cùng.
- Vào Cinder rồi lướt thẳng sang phòng thứ hai mất chưa tới một giây, nên nạp sàn của cả hai phòng đầu từ ngoài cửa.
- Mấy khung đầu sau khi đổi cảnh, camera còn ở chỗ cũ. Đừng dùng vị trí camera lúc đó để chọn nạp gì và thả gì.
- Trong lúc tối, dựng sẵn cả giao diện nhỏ như bản đồ. Để dành tới khung sáng đầu tiên thì khựng.

## Ngân sách bộ nhớ hình
**Làm gì:** chơi lâu không phình bộ nhớ, máy yếu vẫn vào được mọi cảnh.
| Mục | Nội dung |
|---|---|
| Mã web | `render/nong.mjs` (kho hình), `render/ghep-hinh.mjs` (cắt bỏ chỗ trống), `render/canh.mjs` |
| Số | Đích của bản web: hình dưới 300 MB, bộ nhớ card dưới 1.000 MB |
| Phải làm | Nhóm hình theo cảnh, nạp và thả theo nhóm. Nén texture. Cắt bỏ chỗ trống |
| Co-op | Không |
| Phép kiểm chép sang được | `canh.test.mjs`: "tách hình theo khe trống...", "vách nằm chéo vẫn cắt được..." |
| Web khác GDD | GDD không quy định |

**Quy mô:** hình cảnh có 901 file. Nén 31 MB, giải nén ra 1.828 MB (4 byte mỗi điểm ảnh). Chín file có cạnh dài hơn 2.048 px. Không thể nạp hết một lần nếu không nén texture.

**Một cảnh tốn bao nhiêu,** bản web, có card, chất lượng Cân bằng, đo ngắn từ bến vào thẳng Cinder, chưa nén texture:

| Chỗ | Ngày, chưa cắt chỗ trống | Đang nằm trong khung màn | Phần còn lại là gì |
|---|---|---|---|
| Bến Ember | 310 MB, trong đó hình cảnh và vật 253 | 145 MB hình cảnh | 62 MB vật rời, 46 MB xin trước quanh màn, 57 MB tấm đệm, bản đồ, đèn |
| Station Cinder | 406 MB, trong đó hình cảnh và vật 330 | 136 MB hình cảnh | 188 MB xin trước quanh màn và phòng kế, 75 MB tấm đệm, đèn |

Bay cả tuyến ban đêm bằng thước đầy đủ, khóa mức Cân bằng, đúng bản 130: hình cao nhất 395 MB (khu Xa), Cinder 384 MB, bộ nhớ card 1.109 MB. Trước hai lần giảm của bản 130 là 465 MB và 1.145 MB. Đích đặt ra là 300 MB và 1.000 MB, **chưa đạt**. Ban ngày chưa đo lại.

**Chỗ trống trong hình,** tính theo ô 16 px:

| Nhóm | Cả hình | Phần có nét |
|---|---|---|
| Sàn bến Ember | 140 MB | 73 MB |
| Vách và đồ C2 | 49 MB | 9 MB |
| Đèn bến Ember | 40 MB | 8 MB |
| Vỏ ngoài C2 | 69 MB | 38 MB |

**Cách làm nên dùng ở Unity:**
- Nén BC7: 1 byte mỗi điểm ảnh thay vì 4. Đây là khoản lớn nhất, bản web vẽ bằng canvas 2D nên không dùng được. So lại mép nét mực bằng mắt vì BC7 có mất dữ liệu.
- Sprite Mesh Type để Tight chỉ bớt phần phải tô, **không** bớt bộ nhớ. Muốn bớt bộ nhớ thì phải đóng Sprite Atlas có bật Tight Packing, hoặc cắt hình trước khi import.
- Đóng atlas theo phòng và theo vùng, đừng trộn hai cảnh vào một atlas: giữ một hình là giữ cả atlas.
- Tắt Read/Write và Mip Map cho hình cảnh, vì camera gần như không đổi cỡ.

**Chất lượng hình trong Cài đặt:**

| Mức | Bụi | Đèn, bóng, quầng sáng | Hình cảnh |
|---|---|---|---|
| Nhẹ máy | 0,4 | Tắt | Nửa cỡ mỗi chiều |
| Cân bằng | 1 | Bật | Đủ cỡ |
| Đẹp nhất | 1,6 | Bật | Đủ cỡ |

Tự động: 95% số khung trong 3 giây chậm hơn 20 ms, hai lần xét liền nhau, thì hạ một nấc. Hạ độ nét khung vẽ 100%, 75%, 50% trước, rồi mới tắt đèn. Êm 30 giây thì thử nâng lại một nấc. Lúc đang nạp cảnh và 1,5 giây sau đó không xét. Phép kiểm: `tu-ha.test.mjs`, cả năm phép.

## Chưa rõ

| Chỗ | Hỏi ai |
|---|---|
| Bản đồ sáng tốn bao nhiêu mỗi khung trong Unity | Phải đo, chưa ai đo |
| Thân tàu ban đêm cộng 18% có còn đúng ý khi project để Color Space Linear | Art. Bản web trộn trên giá trị sRGB |
| Thời gian mờ của L0 khi che người | Huy, đang TBD trong GDD |
| Bốn người đứng ở bốn phòng Cinder: mỗi máy ẩn phòng khác nhau, có gây hiểu nhầm khi chỉ chỗ cho nhau không | Phải chơi thử co-op |
