# Bản đồ chuyển đổi sang Unity (GD-141)

Mỗi hệ thống: làm gì, luật ở đâu, mã web ở đâu, phải làm gì. Thứ tự làm ở `thu-tu-lam.md`, lỗi đã trả giá ở `bay-da-gap.md`.

## Mục lục theo người làm

Bốn cột đúng như bảng chia việc ở `thu-tu-lam.md`.

| Người làm | Đọc các mục |
|---|---|
| Dev A: mạng và nền | [Vòng mô phỏng](#vòng-mô-phỏng)<br>[Sự kiện](#sự-kiện)<br>[Camera](#camera)<br>[Số ngẫu nhiên và seed](#số-ngẫu-nhiên-và-seed)<br>[Vòng một ngày](#vòng-một-ngày)<br>[Lưu](#lưu)<br>[Phiên chơi và co-op](#phiên-chơi-và-co-op) |
| Dev B: người chơi | [Bay và lướt](#bay-và-lướt)<br>[Oxy, bình, cache và đường về](#oxy-bình-cache-và-đường-về)<br>[Dụng cụ, bắn và bắt](#dụng-cụ-bắn-và-bắt)<br>[Khai thác](#khai-thác)<br>[Túi đồ (Cargo)](#túi-đồ-cargo)<br>[Nhân vật 3D](#nhân-vật-3d)<br>[Điều khiển và tay cầm](#điều-khiển-và-tay-cầm)<br>[Đi lại trong trạm](#đi-lại-trong-trạm)<br>[Ba dịch vụ tàu](#ba-dịch-vụ-tàu) |
| Dev C: map và sinh vật | [Chung cho mọi hệ thống](#chung-cho-mọi-hệ-thống)<br>[Bản đồ Vành đai ngoài (Ember)](#bản-đồ-vành-đai-ngoài-ember)<br>[Viền map và dòng cuốn](#viền-map-và-dòng-cuốn)<br>[Chuyến đi, hai cảnh và Station Cinder](#chuyến-đi-hai-cảnh-và-station-cinder)<br>[Hazard](#hazard)<br>[Điểm sinh và Driftlife: rải đàn](#điểm-sinh-và-driftlife-rải-đàn)<br>[Driftlife: hành vi](#driftlife-hành-vi)<br>[Combat: bắn, bắt, tê liệt](#combat-bắn-bắt-tê-liệt)<br>[Scrapmaw](#scrapmaw) |
| Dev D: trạm và UI | [Sửa khoang và mốc truyện](#sửa-khoang-và-mốc-truyện)<br>[Vòng một ngày và lưu](#vòng-một-ngày-và-lưu)<br>[Kho](#kho)<br>[Xưởng: chế và nâng cấp](#xưởng-chế-và-nâng-cấp)<br>[Cửa khí: mang gì ra ngoài](#cửa-khí-mang-gì-ra-ngoài)<br>[Shop](#shop)<br>[Giờ giao thương: mở phiên, menu, kết toán](#giờ-giao-thương-mở-phiên-menu-kết-toán)<br>[Cảng: tàu, đơn, Fabricator, bảo trì](#cảng-tàu-đơn-fabricator-bảo-trì)<br>[Truyện và cảnh thoại](#truyện-và-cảnh-thoại)<br>[Chỉ dẫn người mới](#chỉ-dẫn-người-mới)<br>[UI: mọi màn](#ui-mọi-màn) |
| Chung, làm song song từ chặng 2 | [SFX và âm nền](#sfx-và-âm-nền)<br>[Giọng nói](#giọng-nói)<br>[Nhạc nền](#nhạc-nền)<br>[Thứ tự vẽ một khung](#thứ-tự-vẽ-một-khung)<br>[Lớp sâu, sương và nền trời](#lớp-sâu-sương-và-nền-trời)<br>[Bóng rơi xuống lớp dưới](#bóng-rơi-xuống-lớp-dưới)<br>[Che khuất](#che-khuất)<br>[Ánh sáng theo nơi](#ánh-sáng-theo-nơi)<br>[Đêm](#đêm)<br>[Cỡ hình và viền](#cỡ-hình-và-viền)<br>[Đổi cảnh và nạp hình](#đổi-cảnh-và-nạp-hình)<br>[Ngân sách bộ nhớ hình](#ngân-sách-bộ-nhớ-hình) |

## Nền tảng

### Vòng mô phỏng
**Làm gì:** luật chạy theo bước cố định, hình vẽ theo nhịp màn hình. Máy yếu vẽ ít khung hơn nhưng luật không đổi.
| Mục | Nội dung |
|---|---|
| Luật | `ky-thuat.md` 2.6 luật 39 (vật lý phẳng trên XZ) |
| Mã web | `core/loop.mjs` (`createStepper`), `core/world.mjs` (`createWorld`, `MODULE_ORDER`), `core/noi-suy.mjs` |
| Số | 50 bước mỗi giây, tối đa 5 bước mỗi khung. Nằm trong mã |
| Phải làm | Giữ Fixed Timestep 0,02. Đặt thứ tự các hệ thống tường minh trong một chỗ, không dựa vào thứ tự script |
| Co-op | Host chạy luật của Driftlife, Oxy, đồ rơi. Mỗi máy tự chạy di chuyển của người mình |
| Phép kiểm chép sang được | `nen.test.mjs`: "vòng bước: 1 giây ra 50 bước ở 30, 60, 144 Hz", "vòng bước: treo 2 giây chỉ chạy bù tối đa 5 bước", "createWorld: init đúng thứ tự...", "cùng seed và cùng input ra cùng trạng thái". `nhip-khung.test.mjs`: "nội suy: vẽ ở giữa hai bước..." |
| Web khác GDD | Không |

**Thứ tự trong một bước, khi đang đi chuyến:**
1. Đọc input của bước này. Phím "vừa bấm" chỉ sống đúng một bước.
2. Tham số, rồi dữ liệu trạm và ngày.
3. Map: cửa trượt.
4. Hazard: pha chu kỳ, xét trúng rồi báo trúng. Chưa trừ Oxy.
5. Trang bị: hồi chiêu, đổi ô, bắn, khoan, luồng Tether, đồ rơi trôi.
6. Driftlife và Scrapmaw.
7. Người chơi: di chuyển và va chạm, kéo buồng, nhặt và thao tác, **xét thoát chuyến**, rồi mới cộng dồn đòn trúng và trừ Oxy.
8. Số đo.
9. Camera, sau cùng, để bám đúng vị trí của bước này.

Điểm quan trọng ở bước 7: thoát được trong đúng bước đó thì đòn trúng cùng bước không tính. Oxy về 0 xét sau cùng.

Ở trạm chỉ chạy phần trạm. Ở cảng chỉ chạy phần giao thương. Driftlife và Oxy đứng yên ở hai nơi đó.

**Ca biên:** cửa sổ bị ẩn rồi mở lại thì bỏ phần thời gian dồn, không chạy bù. Tạm dừng thì không đưa thời gian vào vòng bước. Vật nhảy xa hơn 4 u trong một bước là dịch chuyển, không nội suy.

### Sự kiện
**Làm gì:** các hệ thống báo cho nhau mà không gọi thẳng nhau.
| Mục | Nội dung |
|---|---|
| Mã web | `core/events.mjs` |
| Phép kiểm chép sang được | `nen.test.mjs`: "events: đúng thứ tự đăng ký...". |
| Phải làm | Một kênh sự kiện có kiểu rõ ràng, phát từ bản chụp danh sách nghe, một hàm nghe hỏng không chặn hàm sau. Sự kiện chính cần có: bắt đầu và kết chuyến, đổi cảnh, mất Oxy, bắt được Driftlife, vỡ node, mở cửa, hạ Scrapmaw, mở và đóng phiên bán, đổi dữ liệu trạm |
| Co-op | Kênh sự kiện chỉ trong một máy. Việc nào các máy khác phải thấy thì đi qua mạng, rồi mỗi máy tự phát sự kiện của mình |
| Web khác GDD | Không |

**Ca biên:** bản web phát đồng bộ, hàm nghe chạy theo thứ tự đăng ký, và có chỗ phải dựa vào thứ tự đó: camera chỉ nhảy sau khi người chơi đã đổi chỗ. Ở Unity làm bằng hai bước rõ ràng, đừng dựa vào thứ tự đăng ký.

### Camera
**Làm gì:** nhìn chéo từ trên xuống, bám người chơi êm, dừng ở mép cảnh để không lộ chỗ trống.
| Mục | Nội dung |
|---|---|
| Luật | `ky-thuat.md` 2.6 luật 34 tới 42b. Góc (45, 45, 0) và orthographic là LOCKED |
| Mã web | `core/camera.mjs` (`createProjection`, `createFollow`, `truotNgam`, `truotVeTram`, `bienCamera`), `core/gong-suc.mjs` |
| Số | Size (nửa chiều cao khung) 5,7 LOCKED, phòng nhỏ của trạm 5,1, cảng 6,5. Mượt 0,25 giây, vùng chết 1 u. Biên: Ember x tối thiểu -2, Cinder x 3 tới 61 và z 3 tới 21 |
| Phải làm | Camera orthographic với góc cố định, vùng chết, biên theo cảnh, trượt theo hướng ngắm. Input xoay theo yaw của camera ở đúng một chỗ |
| Co-op | Mỗi máy một camera. Người đã thoát hoặc đã chết xem theo camera của đồng đội |
| Phép kiểm chép sang được | `nen.test.mjs`, các phép có tên bắt đầu bằng "camera", "bám camera" và "phím bay theo màn đang nhìn". `gong-suc.test.mjs` cho phần khung hình thu lại lúc kéo Tether |
| Web khác GDD | Không |

**Công thức:**
- Lên theo màn hình là (sin yaw, cos yaw) trên XZ, sang phải là (cos yaw, -sin yaw). Yaw 45 thì phím W ra (0,707, 0,707).
- Ở màn 1080p và size 5,7, 1 u là 95 px khi vuông góc với hướng nhìn. Hình của Art vẽ theo 108 px mỗi u, hai số này khác nhau có chủ ý. 1 u trên mặt đất chiếu theo chiều dọc màn còn nhân sin 45 độ, 1 u chiều cao nhân cos 45 độ.
- Bám: tâm đích chỉ dời khi người chơi ra khỏi vòng 1 u, rồi `SmoothDamp` tới đích với 0,25 giây.
- Cầm súng có tầm trên 10 u và ngắm quá 55% nửa màn thì camera trượt về phía con trỏ, tối đa 4 u, hằng số thời gian 0,45 giây. Tính theo chỗ con trỏ **trên màn hình**, không theo khoảng cách trong thế giới, nếu không camera tự rượt chính nó.

**Thứ tự:** vùng chết, làm mượt, cộng phần trượt, rồi mới kẹp vào biên. Phải giữ riêng vị trí chưa trượt và chưa kẹp cho lần sau.

**Ca biên:** đổi cảnh hay dịch chuyển thì camera nhảy theo ngay, không trượt. Bật Giảm chuyển động thì bỏ phần trượt theo ngắm và rung.

### Số ngẫu nhiên và seed
**Làm gì:** cùng seed thì ra cùng map, cùng đồ, cùng Driftlife trên mọi máy.
| Mục | Nội dung |
|---|---|
| Luật | `ky-thuat.md` 2.9, luật 18b và 45 tới 50 |
| Mã web | `core/rng.mjs`: mulberry32, tách luồng bằng FNV-1a trên chuỗi `seed:tên luồng` |
| Phải làm | Viết một lớp số ngẫu nhiên riêng, chép đúng mulberry32 và cách tách luồng của web. Không dùng `UnityEngine.Random`. `System.Random` không được cam kết giữ nguyên dãy số giữa các bản .NET nên cũng không hợp |
| Co-op | Host gửi seed, mỗi máy tự dựng, rồi so mã hash bố cục |
| Phép kiểm chép sang được | `nen.test.mjs`: "rng: khớp mulberry32...", "rng.fork...". `ghep-doi-chieu.test.mjs`: "5 seed mẫu khớp từng ô, đúng số lần thử, đúng Beacon" |
| Web khác GDD | Web tính seed chuyến từ seed thế giới và **số thứ tự chuyến**. GDD ghi seed thế giới, ngày và pha (PROTOTYPE). Theo GDD: thoát rồi vào lại không dò được map |

**Ca biên:** thêm một lần bốc số ở hệ thống này không được làm đổi kết quả hệ thống khác. Vì vậy mỗi hệ thống một luồng riêng. Ba dịch vụ tàu thêm sau vẫn giữ nguyên tàu và đơn nhờ cách này.

### Vòng một ngày
**Làm gì:** Sáng và Chiều mỗi pha đi một chuyến. Tối chọn bán hàng, đi đêm hoặc bỏ qua. Ngủ là sang ngày mới.
| Mục | Nội dung |
|---|---|
| Luật | `ky-thuat.md` luật 18 tới 18c, `tram-va-cang.md`, `chuong-1.md` |
| Mã web | `game/index.mjs`: `kiemXuatPhat`, `xuatPhat`, `kiemBoQua`, `boQua`, `kiemNgu`, `ngu`, `ketThuc`, `ketPhien` |
| Phải làm | Một model thuần giữ ngày, pha và việc nào được làm, tách khỏi phần mạng và phần UI |
| Co-op | Host giữ pha. Xuất phát, ngủ, mở phiên cần cả nhóm |
| Phép kiểm chép sang được | `tram.test.mjs`, `choi.test.mjs`, `choi-lai.test.mjs` |
| Web khác GDD | Không |

| Đang ở pha | Được làm | Pha sau đó |
|---|---|---|
| Sáng | Xuất phát | Chiều, tính từ lúc kết chuyến |
| Chiều | Xuất phát, hoặc bỏ qua | Tối |
| Tối | Mở phiên bán (cần KH06 và KH07), đi đêm (sau mốc C1.8), bỏ qua, ngủ | Ngủ |
| Ngủ | Ngủ | Sáng ngày sau, hàng Shop về đủ |

**Ca biên:** đang phải chọn một món để giữ sau chuyến thất bại thì mọi việc khác khóa. Thoát game giữa phiên bán: nguyên liệu đã nạp mất, không có Tally, pha Tối tính là đã dùng.

### Lưu
**Làm gì:** tự lưu, không có lưu tay. Tắt máy lúc nào cũng mở lại được, không lợi dụng được để đi lại một chuyến.
| Mục | Nội dung |
|---|---|
| Luật | `ky-thuat.md` 2.3b, luật 18 tới 22 |
| Mã web | `game/index.mjs`: `trangThaiMoi`, `docBanLuu`, `luu`, `choiTiep` |
| Phải làm | Ghi file tạm rồi đổi tên, giữ một bản `.bak`, có số phiên bản. Chia phần: thế giới, người chơi theo slot, kho, mẫu sống từng con, trạm, bản đồ, sổ giao dịch |
| Co-op | File lưu ở máy host |
| Phép kiểm chép sang được | `luu-cu.test.mjs`, `tram.test.mjs` |
| Web khác GDD | Web chỉ giữ một bản lưu và không có `.bak`. Theo GDD |

**Trường của bản web, để đối chiếu:** ngày, pha, đang ở đâu, số chuyến đã đi, Tally, RP, Hạng cảng cao nhất, kho (món gộp được và mẫu sống từng con), khoang đã sửa, mốc truyện, dụng cụ và cấp, cấp bộ đồ (Oxy, túi, động cơ đẩy, giáp), Loadout, số bình mang, hàng đã mua hôm nay ở Shop, cờ, món chờ chọn giữ.

**Ca biên:** bản lưu thiếu trường thêm sau thì nhận giá trị mặc định. Thiếu phiên bản, ngày, pha hay kho là hỏng thật, báo người chơi và **giữ nguyên file**, không ghi đè.

### Phiên chơi và co-op
**Làm gì:** một tới bốn người, bản đầu hai người. Máy tạo thế giới là host.
| Mục | Nội dung |
|---|---|
| Luật | `ky-thuat.md` 2.2, 2.2b, 2.3 |
| Mã web | Không có. Bản web chỉ chơi một mình, nên **mọi thứ co-op chưa được chơi thử** |
| Phải làm | Đường gửi yêu cầu từ máy khách tới host kèm mã giao dịch. Slot 1 tới 4 gắn ID nền tảng. Người chơi qua mạng: máy của người đó nắm vị trí, máy khác nội suy. Xuất phát: mọi người Ready, khóa seed, so mã hash map |
| Co-op | Bảng ai nắm trạng thái nào ở `ky-thuat.md` luật 10 |
| Web khác GDD | Không so được |

## Người chơi và dụng cụ

Số đọc từ mã và bảng đang chạy. Mã web ở `projects/game-moi/greybox-web/`. Bảng chuyến bay ở `ban-giao/greybox-web/greybox-map.json` (dưới đây gọi là `map.json`), bảng chương 1 ở `config/chuong-1/`. Mô phỏng chạy bước cố định 50 bước/giây (dt 0,02 giây). Đơn vị: u (nhân vật cao 1 u), Oxy tính điểm.

### Bay và lướt

**Làm gì:** bay 8 hướng trên mặt phẳng, có quán tính, phanh được, lướt ngắn để né. Thân quay theo hướng bay, chỉ quay về con trỏ khi đang dùng dụng cụ.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/nguoi-choi.md` 2.1, 2.7, 2.7b. Quán tính, phanh, ngắm độc lập LOCKED (D-EXP-01). Tốc độ PROTOTYPE, số còn lại REFERENCE, miễn hại của Dash LOCKED (D-EXP-23) |
| Mã web | `src/player/index.mjs` (`step`, `move`), `player/movement.mjs` (`approach`, `steer`), `player/collision.mjs` (`sweep`), `core/input.mjs` (`moveVector`) |
| Số | `map.json`: `PlayerMovement`, `PlayerExtra`, `DashProfile`, `TempValues`. `ThamSoDon.csv` (tốc độ theo cấp), `RecoilProfile.csv` |
| Phải làm | Bay quán tính, phanh, hãm, đảo chiều, Dash, va vật cản, nới góc, tự gỡ kẹt, giật lùi khi bắn, ngắm và quay mặt theo việc đang làm. Số theo bảng dưới |
| Co-op | `ky-thuat.md` mục 3 (PROPOSED): máy của người đó tính vị trí, vận tốc, hướng ngắm, Dash. Host kiểm tốc độ. Máy khác nội suy. Trúng đòn, đẩy, choáng do host quyết rồi gửi về máy chủ nhân vật |
| Phép kiểm chép sang được | `test/player.test.mjs`: "ca 1" đến "ca 6b", "Dash theo hướng bay", "Dash: Oxy phải lớn hơn chi phí", "ca 5", "nới góc", "nêm", "tự gỡ kẹt", "map thật: 1000 cú Dash". `test/keo-buong.test.mjs`: đang kéo không Dash, trúng đòn lúc qua cổng. Chú ý: các ca tính tay dùng số đóng băng trong bảng `SO` đầu file test (tốc độ 6 u/s, quay mặt 720 độ/giây, cache 1 lần), đổi theo số đang chạy |
| Web khác GDD | Xem bảng dưới |

| Số | Giá trị |
|---|---|
| Tốc độ tối đa (Thruster cấp 0, cấp 1) | 4,8 u/s, 5,2 u/s |
| Gia tốc, hãm khi buông phím, phanh | 18, 12, 36 u/s2 |
| Hệ số gia tốc khi đảo chiều | 1,5 |
| Dash: tốc độ, thời gian, hồi (cấp 0, cấp 1), giá Oxy, miễn hại | 15 u/s, 0,22 giây (11 bước), 1,2 và 1,1 giây (tính từ đầu cú), 4, 0,2 giây (10 bước) |
| Bán kính thân, nới góc, trượt vách, gỡ kẹt sau | 0,4 u, 0,25 u, bật, 2 giây |
| Trần lực ngoài | 12 u/s |
| Tốc độ quay mặt | 1200 độ/giây (PROPOSED) |
| Giữ hướng ngắm sau lần dùng dụng cụ cuối | 0,4 giây (PROPOSED) |

Ở 4,8 u/s thì: đạt tốc độ sau 0,27 giây, buông phím trôi thêm 0,96 u, phanh trôi 0,32 u, Dash đi 3,3 u (buông phím sau đó tổng 4,26 u, phanh tổng 3,62 u).

**Công thức:**
- `approach(v, đích, a, dt)`: v đi thẳng về đích, mỗi bước tối đa a.dt. Quãng đi của bước dùng vận tốc trung bình (đầu + cuối)/2, chạm đích giữa bước thì tính đúng phần còn lại. Nhờ vậy quãng dừng khớp v2/2a.
- Phím: vectơ dài 0 hoặc 1 (chéo đã chuẩn hóa). Không phím: đích 0, hãm 12. Có phím: đích = hướng x tốc độ tối đa, gia tốc 18. Nếu thành phần vận tốc theo hướng phím còn âm thì gia tốc 18 x 1,5 cho tới lúc nó về 0, rồi lại 18.
- Phanh đang giữ: đích 0, hãm 36, bỏ qua phím.
- Vị trí mới = vị trí + (vận tốc tự bay + lực ngoài).dt. Lực ngoài = kẹp(luồng + cú đẩy, 12) + lực rìa map (phần rìa không bị kẹp, thuộc map, xem mục Map, Driftlife, combat, Scrapmaw).
- Luồng (hazard `flow`): đặt ngay khi ở trong, ra khỏi thì tắt dần 12 u/s2. Cú đẩy: giữ đủ `pushTime` rồi tắt dần 12 u/s2.
- Giật lùi khi bắn: vận tốc tự bay trừ hướng bắn x `PushSpeed` (đang giữ phím thì x 0,5). Bỏ qua khi đang Dash hoặc khi trôi lùi sẽ chui vào dải hazard.
- Va chạm: hình tròn, chia bước con không quá nửa bán kính. Chạm vách thì bỏ thành phần vận tốc đâm vào, hai vách thành nêm thì dừng. Lấn góc không quá 0,25 u thì lách qua, giữ tốc độ.

**Thứ tự trong một bước mô phỏng** (cả thế giới: params, game, map, hazard, gear, creature, player. Vì gear chạy trước player nên đạn dùng vị trí người của bước trước). Riêng `player.step`:
1. Trừ đồng hồ hồi Dash, miễn hại, choáng, khựng.
2. Quay mặt. Áp giật lùi. Xét bấm Dash. Tính vận tốc tự bay, lực ngoài, rồi quét va chạm. Hết Dash thì cắt vận tốc về tốc độ tối đa. Gỡ kẹt.
3. Kéo buồng theo dây.
4. Phát hiện Beacon, đổi khu, ra vào Recovery Corridor.
5. Hủy việc đang giữ nếu ra quá tầm.
6. Tương tác (E, F, G). Nếu về trạm ở bước này thì dừng tại đây, bỏ qua sát thương.
7. Xét trúng đòn.
8. Trừ Oxy.
9. Cảnh báo Oxy.
10. Ghi trạng thái ra cho HUD và hình.
11. Oxy bằng 0 thì thất bại.

**Ca biên đã có phép kiểm:** Dash cần Oxy lớn hơn giá (bằng cũng không được). Miễn hại của Dash chặn mất Oxy, cú hất, Choáng, không chặn luồng đẩy. Đang kéo vật thì không Dash. Qua cổng trúng đòn cùng bước thì vẫn mất Oxy nhưng không bị đẩy sang cảnh mới.

| Trạng thái | Do đâu | Mất gì |
|---|---|---|
| Choáng (`stunTime`) | Hazard có ghi Choáng | Không bay, phanh, Dash, dùng dụng cụ, giữ việc. Vẫn trôi và giảm tốc, vẫn ngắm |
| Khựng (`hitStun`) | Đòn sinh vật | Không bay, phanh, Dash, không bắn phát mới. Luồng Tether đang giữ vẫn bám, việc đang giữ không vì khựng mà hủy |
| Đang kéo buồng | Móc dây | Tốc độ x 0,625, Oxy x 1,25, không Dash |

| Web khác GDD | Theo bên nào |
|---|---|
| `nguoi-choi.md` 2.1 luật 6 còn ghi "bay thường 6 u tốn 1 Oxy", 2.7b còn ghi quãng trôi 1,5 u, quãng phanh 0,5 u | Theo web: 4,8 u tốn 1 Oxy, trôi 0,96 u, phanh 0,32 u |
| GDD 2.6: Thruster cấp 1 gia tốc 20. Web chỉ đổi tốc độ và hồi Dash, gia tốc giữ 18 | Theo web, giữ 18 (chốt 2026-12-26). GDD đã sửa |

### Oxy, bình, cache và đường về

**Làm gì:** Oxy là thanh sống duy nhất, tụt đều theo thời gian. Hết là thất bại. Hồi giữa chuyến chỉ có bình mang theo và cache trên map. Về bằng Recovery Corridor hoặc Recall Beacon.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 2.2, 2.3, 2.10. Chỉ có Oxy LOCKED (D-EXP-03), không tự hồi LOCKED (D-EXP-04), cảnh báo không tính đường về LOCKED (D-EXP-05) |
| Mã web | `src/player/index.mjs` (`step`, `takeHits`, `warn`, `finish`), `player/interact.mjs` (`updateInteract`) |
| Số | `map.json`: `OxygenProfile`, `OxygenConsumable`, `OxygenCache`, `OxyWarningProfile`, `ExtractionProfile`. `ThamSoDon.csv` (dung lượng theo cấp, hệ số Suit) |
| Phải làm | Cả hệ thống: thanh Oxy, hao, ba cảnh báo, bình, cache, hai đường về, thất bại. Co-op cần thêm Ngạt và Chia Oxy |
| Co-op | Host giữ Oxy, số lần dùng cache, tổng đã hồi bằng bình, Recall, đã thoát. Máy khách hiện dự đoán (`ky-thuat.md` mục 3, PROPOSED) |
| Phép kiểm chép sang được | `test/player.test.mjs`: "ca Oxy", "ca 7", "ca 8", "ca 9", các phép "Recall", "Corridor", "bình", "Cache" |
| Web khác GDD | Xem bảng dưới |

| Số | Giá trị |
|---|---|
| Dung lượng (cấp 0, cấp 1) | 330, 450 |
| Hao nền | 1 điểm/giây |
| Ngưỡng cảnh báo | 50%, 25% (bíp mỗi 1,5 giây), 10% (bíp mỗi 0,7 giây) |
| Bình Oxy | Giữ G 1,5 giây, hồi 40, mang tối đa 2, tổng hồi bằng bình không quá 25% dung lượng, nặng 1,0 kg mỗi bình |
| Cache | Giữ E 2 giây, hồi 60, mỗi cache một lần, tối đa 4 lần mỗi chuyến, tầm 1,5 u |
| Recall Beacon | Thấy trong 30 u, đứng trong 1,5 u, giữ F 5 giây, ra quá 2,5 u thì hủy, 3 điểm mỗi chuyến |
| Hệ số Suit cấp 1 | Sát thương sinh vật và hazard vào Oxy x 0,9 |

**Công thức mỗi bước:** Oxy = Oxy - hao nền (1) x hệ số môi trường (1) x (đang kéo ? 1,25 : 1) x dt - giá Dash - tổng sát thương. Dưới 0,000001 thì bằng 0. Không âm, không vượt dung lượng. Bình hồi min(40, 25% dung lượng - đã hồi bằng bình, dung lượng - Oxy) và vẫn mất cả bình.

**Cảnh báo Oxy, đúng như bản web đang vẽ và kêu:**

| Còn | Cột Oxy | Chữ và viền | Tiếng |
|---|---|---|---|
| 50% | Khí đổi sang hình có sọc, vẫn màu lam | Một dấu tam giác, không có chữ. Viền sáng lên một lần trong 0,6 giây | Một tiếng bíp và một câu của Trạm Ember, không lặp |
| 25% | Vẫn sọc lam, vỏ cột đổi hình | "Oxy thấp". Bốn góc màn có nét đứt, viền và tam giác nháy theo nhịp 1,5 giây | Bíp lặp mỗi 1,5 giây, một câu của Trạm Ember |
| 10% | Khí đỏ, vỏ đổi hình lần nữa | "Sắp hết Oxy". Viền đỏ không tắt hẳn, nháy theo nhịp 0,7 giây. Số Oxy to hơn | Bíp lặp mỗi 0,7 giây. Câu của Trạm Ember cắt được câu đang nói |

Cột **không** chuyển vàng ở 50%. Bật Giảm chuyển động thì bỏ nháy, chữ vẫn hiện. Ngưỡng ở `OxyWarningProfile`, nhịp bíp ở `GreyboxRules`.

**Ca biên đã có phép kiểm:**
- Cảnh báo phát một lần khi tụt qua ngưỡng, hồi lên trên ngưỡng rồi tụt lại thì phát lại (phần phát lại chưa có phép kiểm).
- Recall giữ xong đúng bước trúng đòn hoặc Oxy về 0: tính là thoát.
- Bấm E ở Corridor đúng bước Oxy về 0: tính là thoát.
- Nút về trạm chỉ bật sau khi đã rời Corridor một lần.
- Đòn hazard hủy mọi việc đang giữ. Đòn sinh vật hủy giữ Recall, bình, cache, trụ nguồn, việc giữ khác chỉ hủy nếu đòn thuộc nhóm ngắt tương tác (`HitReaction.csv`). Hủy bình thì bình chưa mất.
- Một lúc chỉ một việc giữ. Thứ tự ưu tiên: Recall, bình, cổng, móc buồng, trụ nguồn, bắt tay, cache, khai thác (đọc từ mã, chưa có phép kiểm riêng).
- Sau khi qua cổng, móc hay thả buồng phải nhả E mới giữ tiếp. Uống bình xong phải nhả G.

| Web khác GDD | Theo bên nào |
|---|---|
| Web chỉ chơi một người: chưa có Ngạt, Chia Oxy, Ping, Trao đồ | Theo GDD 2.3.2 và 2.5. Số Chia Oxy REFERENCE, chốt cuối TBD-05 |
| GDD 2.2 có vùng môi trường hao x 2,5 và x 4. Web chỉ có vùng thường x 1 | MVP chỉ làm vùng thường. Hai mức kia làm sau MVP, số chưa chạy thử (chốt 2026-12-26) |
| GDD 2.7 có hỗ trợ ngắm, gán lại mọi phím. Web chưa có | Theo GDD |

### Dụng cụ, bắn và bắt

**Làm gì:** bốn ô trang bị, ô 1 luôn là Plasma Tether. Bắn Tether vào con vật, nó đủ yếu thì giữ ngắm để bắt sống. Stasis Gun làm tê liệt, Plasma Rifle bắn chết.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 2.4.2, 2.4.3. `vat-pham.md`, `combat-driftlife.md` (tầm, ngưỡng bắt, sao). Bốn ô LOCKED (D-EXP-40), một hành động vừa đánh vừa bắt LOCKED (D-EXP-16), không thanh năng lượng hay minigame LOCKED (D-EXP-15) |
| Mã web | `src/gear/index.mjs` (`step`, `use`, `fireTether`, `updateBeam`, `capture`), `gear/geometry.mjs`, `gear/c1.mjs`, `gear/so-tam.mjs` |
| Số | `EquipmentLevelStats.csv`, `CaptureProfile.csv`, `StasisProfile.csv`, `RecoilProfile.csv`. Ngưỡng sao 30% và 70% còn nằm trong `gear/so-tam.mjs` |
| Phải làm | Tia ngắm, hồi bắn, đạn, luồng bắt với khoảng cứu vãn, sao, bắt tay lúc tê liệt, giật lùi |
| Co-op | Host giữ ai đang bắt con nào, tiến độ, khoảng cứu vãn, thời gian Stasis, đạn. Máy bắn vẽ tia ngay, gửi hướng ngắm định kỳ (`ky-thuat.md` mục 3) |
| Phép kiểm chép sang được | `test/trang-bi.test.mjs` (Toolbelt, Tether, Stasis, bắt tay, vật cản chắn). `test/gong-suc.test.mjs` là camera phóng khi Tether kéo |
| Web khác GDD | Web chưa có nhặt đạn trên map (GDD: LOCKED D-EXP-21, theo GDD, lượng ở cột `AmmoPickupAmount`). Containment Gun là sau MVP |

| Dụng cụ (cấp 1, cấp 2) | Sát thương | Nhịp (giây) | Tầm (u) | Đạn mỗi chuyến | Khác |
|---|---|---|---|---|---|
| Plasma Tether `TOL-601` | 3, 3 | 0,8 | 7, 8 | vô hạn | Sức bắt 15, 25. Bậc bắt 1, 2. Thời gian bắt x 1, x 0,95 |
| Stasis Gun `TOL-602` | 0 | 1,0, 0,9 | 8, 9 | 6, 8 | Tê liệt 3, 4 giây x hệ số loài |
| Plasma Rifle `TOL-603` | 16, 20 | 1,5 | 11 | 12, 15 | Mỗi lần nhấn một phát. Chỉ trúng con đã vào khung hình |

**Công thức:**
- Trúng: con đầu tiên trên tia từ người theo hướng ngắm, trong tầm, còn sống, không bị vật cản hay cửa đóng chắn. Bán kính trúng là thân (`hitRadius`), khác bán kính va chạm.
- Được giữ luồng khi: loài có hồ sơ bắt, bậc Tether >= `MinCaptureTier`, HP/HP tối đa <= `MaxCaptureHPRatio`, sức bắt >= kháng. Kháng = `CaptureResistance` x (sàn + (1 - sàn) x HP/HP tối đa), sàn = `ResistanceAtZeroHP`.
- Tiến độ += dt / (`CaptureDuration` x hệ số Tether). Đủ 1 thì bắt được.
- Luồng hợp lệ khi: còn giữ chuột, đang cầm Tether, cách <= `CaptureRange`, không bị chắn, không Choáng, và góc lệch <= max(`TrackingAngleTolerance`, asin(bán kính thân / khoảng cách)).
- Lệch thì khoảng cứu vãn (`GracePeriod`) tụt theo giờ, hết thì con vật thoát, HP đã mất giữ nguyên. Giữ đúng liên tục `GraceRecoveryTime` thì khoảng cứu vãn đầy lại. Tiến độ không lùi.
- Sao lúc bắt bằng Tether theo HP còn lại: >= 70% là 3 sao, >= 30% là 2 sao, còn lại 1 sao.
- Bắt tay: con đang tê liệt, loài cho phép, đứng trong `HandCaptureRange`, giữ E đủ `HandCaptureDuration`.

**Thứ tự trong một bước** (`gear.step`, chạy trước creature và player): đổi ô, trừ hồi, dùng dụng cụ đang cầm (Choáng hoặc Khựng thì không), cập nhật luồng, trôi đồ rơi, ghi trạng thái.

**Ca biên:** đổi ô giữa lúc giữ thì luồng tính như lệch ngắm. Phát mới trúng con đang giữ thì giữ nguyên tiến độ, trúng con khác thì con cũ thoát. HP về 0 trước khi bắt xong thì được mẫu chết. Thủ lĩnh và neo chỉ bắn phá, không bắt. Đòn thuộc nhóm ngắt bắt (`HitReaction.csv`) làm mất luồng.

### Khai thác

**Làm gì:** cầm đúng dụng cụ, giữ chuột vào mỏ, mỏ vỡ thì đồ rơi ra. Hòm thì giữ E. Phế liệu rời và đồ rơi thì bấm E.

| Mục | Nội dung |
|---|---|
| Luật | `vat-pham.md`, `nguoi-choi.md` 2.5. Nhặt bằng tay, không tự hút LOCKED (D-EXP-09), hòm cần dụng cụ dùng Toolbelt (LOCKED D-EXP-10) |
| Mã web | `gear/index.mjs` (`mine`, `onNodeDone`), `gear/nguon.mjs` (`toolReason`, `containerReason`), `map/index.mjs` (nghe `node:damage`), `player/interact.mjs` |
| Số | `MiningToolStats.csv`, `ResourceNode.csv`, `LootEntry.csv`, `LootGroup.csv`, `map.json` `NodeInteraction` |
| Phải làm | Độ bền mỏ, nhịp khoan, điều kiện dụng cụ và bậc, hòm, đồ rơi, dòng báo "cần Drill", "đầy kg" |
| Co-op | Host cộng damage của mọi người, quyết vỡ, roll loot một lần |
| Phép kiểm chép sang được | `test/trang-bi.test.mjs`: "Drill: 9 nhịp", "nhả nút giữa chừng", "sai dụng cụ hay thiếu bậc", "hòm giữ E 3 giây", "hòm gia cố". `test/vo-node.test.mjs` là hình mỏ vỡ |
| Web khác GDD | Hòm gia cố chỉ cần có dụng cụ đúng bậc trong Toolbelt, không bắt cầm trên tay (giữ như web, chốt 2026-12-26) |

| Dụng cụ (cấp 1, cấp 2) | Mở được | Sát thương mỗi nhịp | Nhịp | Tầm |
|---|---|---|---|---|
| Drill `TOL-604` | Mineral | 10, 16 | 0,5 giây | 2, 2,5 u |
| Thermal Cutter `TOL-605` | Ice | 10, 16 | 0,5 giây | 2, 2,5 u |
| Salvage Cutter `TOL-606` | FixedWreck | 10, 16 | 0,5 giây | 2, 2,5 u |

Mỏ độ bền 90 (SLV-102, 103) vỡ sau 4,5 giây ở cấp 1, độ bền 120 (SLV-105) sau 6 giây. Bán kính trúng mỏ khi khoan 0,6 u. Hòm giữ E 3 giây. `NodeInteraction.HoldSeconds` của mỏ (4,5 và 6 giây) chỉ dùng ở chế độ Bay thử, chơi thật thì mỏ phải khoan. Đổi sang mỏ khác thì nhịp đếm lại, độ bền đã mất vẫn giữ tới hết chuyến.

### Túi đồ (Cargo)

**Làm gì:** chỉ giới hạn bằng kg. Đầy thì đồ nằm lại, không phạt gì.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 2.4.1. Chỉ giới hạn kg, mang đầy không phạt LOCKED (D-EXP-02), vật thả nằm tới hết chuyến LOCKED (D-EXP-41) |
| Mã web | `gear/cargo.mjs`, `gear/nguon.mjs` (`pickDrop`), `gear/index.mjs` (`cargo:drop`) |
| Số | `ItemDefinition.csv` cột `UnitWeightKg`, `ThamSoDon.csv` `CargoStats`, `FloatRule.csv` |
| Phải làm | Sức chứa theo kg, cộng bằng gam nguyên. Mẫu sống lưu loài, sao, kg riêng từng con |
| Co-op | Host giữ Cargo từng người và đồ dưới đất, nhặt là một giao dịch (hai người cùng bấm chỉ một người được) |
| Phép kiểm chép sang được | `test/trang-bi.test.mjs`: "phế liệu rời bấm E", "bắt lúc đầy kg", "bình Oxy mang theo tính kg", "Blueprint trong hòm" |
| Web khác GDD | Giữ 1 món khi thất bại do module game làm (mục Trạm, cảng, truyện, UI) |

| Số | Giá trị |
|---|---|
| Sức chứa (cấp 0, cấp 1) | 30 kg, 40 kg |
| Lưới hiển thị | 6 x 4 |
| Đồ vừa rơi | Văng 1,2 u/s, chậm dần, đứng sau 1 giây, không xuyên vật cản |

**Công thức và thứ tự:** cộng kg bằng số nguyên gam. kg đang mang = chồng đồ + mẫu vật + số bình x 1,0. Blueprint và dụng cụ nặng 0. Nhặt chồng thì lấy vừa bao nhiêu lấy bấy nhiêu, phần dư nằm yên. Mẫu vật thì được cả con hoặc không. Bắt được con mà túi không đủ thì mẫu sống trôi tại chỗ. Phế liệu rời thừa thì rơi lại kèm "đầy kg".

### Nhân vật 3D

**Làm gì:** người chơi là model 3D (Việt, Niamh), mọi thứ khác là 2D. Mỗi người hai bộ đồ: EVA ngoài không gian, đồ trạm trong trạm và cảng. Dáng đổi theo việc đang làm, cầm đúng món đang chọn và đúng bậc.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 7c (model 3D LOCKED, Huy 2026-12-24), `ho-so-nhan-vat.md` mục 7 (dáng, cỡ), `ky-thuat.md` luật 36c (ghép qua camera phụ, PROPOSED) |
| Mã web | `src/nhan-vat/`: `dung.mjs`, `so-do.mjs`, `khoi.mjs` (dựng model), `dang.mjs` (góc khớp theo trạng thái), `viec.mjs` (đang làm gì), `buoc.mjs` (bước chân), `vu-khi.mjs` (súng và dụng cụ), `index.mjs`. Đọc `NHAN-VAT-3D.md`, mục "Sang Unity" |
| Số | `dung.mjs` `NGUOI` (cỡ), `ThamSoDon.csv` `StationMovement` (đi, chạy), `RecoilProfile.csv` (giật súng) |
| Phải làm | Model, rig, hoạt ảnh cho 2 người x 2 bộ đồ, model 6 dụng cụ x 2 bậc, máy trạng thái chọn dáng. Model đã có: dùng GLB của Việt, Niamh và dụng cụ trong `04_Hinh/NhanVat3D`, có xương và clip. Chưa mở thử trong Unity |
| Co-op | Hình tính ở từng máy từ trạng thái nhận được (vị trí, vận tốc, hướng ngắm, việc đang giữ, món đang cầm, choáng). Không gửi dáng qua mạng |
| Phép kiểm chép sang được | `test/nhan-vat.test.mjs`: cỡ và chân chạm sàn, "vẽ model không đổi mô phỏng", "hai bàn tay khóa đúng chỗ nắm", "chân trụ trượt dưới 0,05 u", "vũ khí bậc 2" |
| Web khác GDD | Không thấy. Model web dựng bằng code từ tranh, Unity cần model và rig thật (bảng "Sang Unity") |

| Số | Giá trị |
|---|---|
| Chiều cao đo trên màn | Việt 1,0 u, Niamh 0,94 u. Model dựng cao hơn: x 1/0,905 và x 0,8/0,684 (camera chúc 45 độ làm người ngắn đi) |
| Vùng va chạm | Tròn bán kính 0,4 u cho mọi người, không theo model |
| Đi trong trạm | Đi 1,4 u/s, giữ hướng 1 giây thì chuyển dần trong 0,5 giây sang chạy 2,3 u/s. Gia tốc 16,7, dừng 25 u/s2 |
| Ở cảng giờ giao thương | 4,75 u/s, bưng thùng x 0,85 |
| Vũ khí | Xoay không quá 720 độ/giây, hai tay bám đúng chỗ nắm, nòng chỉ đúng hướng ngắm. Gốc model súng ở chỗ tay phải |

Dáng cần có (tên trạng thái, không phải tên clip): lơ lửng, cử chỉ riêng khi đứng yên 5 giây (lặp mỗi 8 giây, mỗi người một kiểu), lấy đà, bay, vào cua, hãm, Dash, giữ luồng Tether, giật súng, khoan, cắt, nhặt, mở hòm, kéo buồng, Recall, uống Oxy, trúng đòn, choáng, ngạt. Ở sàn: đứng, đi, chạy, bưng, giao.

**Thứ tự mỗi khung vẽ:** đọc việc đang làm, chọn dáng đích, làm mượt từ dáng cũ, cộng xung (giật, trúng đòn), đặt chân (chỉ khi ở sàn, sau làm mượt để chân không trượt), đặt súng theo hướng ngắm, rồi vẽ.

**Ca biên:** đang bay thì người ngả về hướng bay dù mặt quay hướng khác. Ngạt thì model ngả màu. Tay trái rời súng khi đang nhặt, kéo buồng, ngạt hoặc đang giữ việc khác ngoài khai thác và kích nguồn. Cài đặt "Giảm chuyển động" tắt rung và cử chỉ.

### Điều khiển và tay cầm

**Làm gì:** bàn phím và chuột chơi được trọn game. Tay cầm ở bản web mới đi được trong màn UI.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 2.7, 2.7b, `ux-ui.md`. Bảng phím và tay cầm ở GDD 2.7 |
| Mã web | `src/core/input.mjs` (phím, chuột, giữ hay bấm), `src/ui/tay-cam.mjs` (tay cầm cho UI) |
| Số | Trong mã |
| Phải làm | Bộ action theo bảng GDD 2.7 cho cả chuột phím và tay cầm, gán lại được (trừ Esc, Start). Tay cầm lúc bay và đi trạm phải làm mới, web không có mã để tra |
| Co-op | Input ở máy mình, không gửi phím thô. Gửi kết quả theo bảng quyền ở `ky-thuat.md` mục 3 |
| Phép kiểm chép sang được | `test/nen.test.mjs`: "input: đủ 8 hướng", "phím bay theo màn". `test/ui.test.mjs`: "Giữ hay bấm", "Tay cầm", "Bảng phím ở Cài đặt". `test/player.test.mjs`: "hướng thân" |
| Web khác GDD | Web thiếu: tay cầm khi chơi, gán lại phím, V (Chia Oxy), T (Ping) |

| Phím web | Việc | Kiểu |
|---|---|---|
| W A S D, mũi tên | Bay, đi | giữ |
| Chuột, chuột trái, con lăn, 1 đến 4 | Ngắm, dùng dụng cụ, đổi ô | trỏ, nhấn hoặc giữ, nhấn |
| Shift, Space | Dash, phanh | nhấn, giữ |
| E, F, G | Tương tác, Recall, bình Oxy | E vừa nhấn vừa giữ, F và G giữ |
| R | Từ chối dịch vụ ở cảng | nhấn |

Hướng phím đọc theo màn rồi xoay 45 độ sang mặt phẳng: W = (0,707, 0,707), D = (0,707, -0,707) theo (X, Z). Cài đặt "Giữ hay bấm" (trợ năng): bấm một lần thay cho giữ, bấm lại hoặc xong việc thì nhả, 0,3 giây không có việc gì thì tự nhả. Bấm một lần được ghi lại cho tới bước mô phỏng kế, không mất giữa hai bước. Rời cửa sổ thì nhả hết.

Tay cầm trong màn UI của web (bố cục Xbox): A chọn, B và Start thoát hoặc Tạm dừng, X là R, LB, RB là Q, E, LT, RT phóng bản đồ, D-pad và cần trái đi giữa các nút (ngưỡng 0,6, giữ 0,4 giây thì lặp mỗi 0,12 giây).

## Map, Driftlife, combat, Scrapmaw

Đọc ở HEAD ngày 2026-12-26. Mã web ở `projects/game-moi/greybox-web/`, số ở `config/chuong-1/*.csv` và `ban-giao/greybox-web/*.json`.

### Chung cho mọi hệ thống

- Mô phỏng chạy **50 bước mỗi giây** (`dt` = 0,02 s), mặt phẳng XZ, đơn vị u.
- Thứ tự module trong một bước: tham số, game, **map, hazard, gear (bắn và bắt), creature**, người chơi, giao thương, đo, trạm (`src/core/world.mjs` `MODULE_ORDER`).
- Sự kiện là đồng bộ: phát là bên nghe chạy xong ngay trong lệnh phát.
- Hazard và gear chạy trước người chơi, nên dùng vị trí người ở cuối bước trước.
- Ngẫu nhiên: mulberry32, mỗi nguồn một luồng riêng bằng `fork(khóa)` (FNV-1a trên `"seed:khóa"`), ở `src/core/rng.mjs`. Thêm một lần bốc ở luồng này không làm đổi luồng khác.
- File game thật nạp: `greybox-map.json` cộng `map-dang-a.json` (hình dáng) và `ban-giao/art/map-dang-a-ten.json` (tên). Thiếu `map-dang-a.json` thì ra bản đồ chunk cũ, không còn dùng.

### Bản đồ Vành đai ngoài (Ember)

**Làm gì:** mỗi chuyến một bãi xác tàu mới quanh các mốc đứng yên. Người chơi nhớ được viền, vùng, hẻm, cụm mốc, còn chi tiết bên trong đổi.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/map.md` 2.1, 2.9, 2.14, 3.11. Hình dáng LOCKED, mọi số PROPOSED |
| Mã web | `src/map/dang.mjs` `dungDan`, `src/map/ghep-dang.mjs` `ghepDang`, `src/map/index.mjs` |
| Số | `map-dang-a.json` (viền 489 đỉnh, 902 vật cố định, 4 khoảng đặc, 10 ngách), `greybox-map.json` (32 chunk, marker, trọng số), hằng số trong mã ở bảng cuối mục |
| Phải làm | bộ sinh map, nạp hình dáng cố định, va chạm, fog và map (phần hiển thị ở mục Trạm, cảng, truyện, UI và mục Vẽ cảnh) |
| Co-op | Host chọn seed và pha. Máy khách dựng lại từ seed, hoặc host gửi kết quả. Dựng lại thì phải khớp tuyệt đối: cùng thứ tự bốc số, cùng phép tính (web dùng số double) |
| Phép kiểm chép sang được | `test/dang-a.test.mjs`: cùng seed cùng map, mọi thứ trong viền và ngoài khối, đủ mười ngách và ba khu có Driftlife, Bụng Tàu bay xuyên được, 300 chuyến không trùng mã. `test/san-loi.test.mjs`: đi săn trên đúng dữ liệu đang chạy |
| Web khác GDD | Đàn cố định của cụm mốc (`SpawnEntry` `SE-TW-4`, `LO-3`, `BR-4`, `ST-3`, `ST-4`, `CV-4`, mục 2.4 ý 9) không được sinh trên map có hình dáng, chỉ có đàn ở trạm `SE-EM-2`. Mục này PROPOSED nên đang theo web. MVP theo web, không cần đủ (chốt 2026-12-26). Ban đêm chưa có bảng tài nguyên riêng, dùng bảng ngày (mục 3.9 cũng ghi vậy) |

**Công thức:**
- Seed chuyến: chuyến đầu tiên của lượt chơi luôn là 47 (map đủ chỗ cho hướng dẫn). Từ chuyến 2: `h = saveSeed XOR (tripIndex * 0x9E3779B1)`, `h = (h XOR (h >>> 16)) * 0x85EBCA6B`, `seed = h XOR (h >>> 13)`, tất cả trên 32 bit không dấu.
- Số lấy phần lẻ: `floor(x) + 1 nếu r() < phần lẻ`.
- Chunk mỗi ô: trọng số `ZoneTypeWeights[khu][loại] / số chunk cùng loại còn hợp lệ`.

| Khu | OpenArea | Corridor | CreatureNest | LargeWreck | RewardArea |
|---|---|---|---|---|---|
| Gần | 60 | 15 | 15 | 10 | 0 |
| Giữa | 20 | 30 | 15 | 30 | 5 |
| Xa | 30 | 15 | 18 | 25 | 12 |

**Thứ tự sinh một chuyến** (`ghepDang`, thử tối đa 20 lần, lần k dùng `seed + k * 0x9E3779B9`, hết lượt thì dùng map ví dụ và ghi `usedFallback`):

1. Chọn 7 ngách mở: `NG-4` (Bụng Tàu) luôn mở, thêm 1 ở Gần, 2 ở Giữa, 3 ở Xa.
2. Dựng danh sách chỗ phải trống: tròn bán kính 20 quanh cửa khí (0, 36), khoảng trước lối vào Cinder, miệng ngách (nửa bề rộng + 3), node cố định (bán kính 2), phòng trong ngách, đường chính (rộng 5,5), đường phụ (rộng 4).
3. Đặt vật cố định, vỏ trạm, Rạn vụn, đá bịt miệng 3 ngách đóng.
4. Bốc chunk cho từng ô ghép (67 ô). Hai ô kề không cùng chunk gốc, không cùng `RiskTag` High. Chunk đặt nghiêng 8 đến 24 độ, trái hoặc phải.
5. Đặt từng vật cản của chunk, riêng từng vật: trong viền, ngoài khoảng đặc và lòng Bụng Tàu, không chạm chỗ phải trống, khe với vật khác ít nhất 3 u (chạm hẳn thì được, trừ mốc cố định). Ở khu Gần bỏ trước 80% thiên thạch.
6. Thêm cụm đá lẻ: Gần 1, Giữa 5, Xa 40. Mỗi cụm 4 đến 7 viên bán kính 1 đến 2,6, viên sau dính viên trước, cao bằng 1,1 lần bán kính, cả cụm hợp lệ mới đặt.
7. Loang trên lưới 1 u, thân rộng 3 u, từ (6, 36). Mọi ngách đang mở phải tới được (trong 5 u), không thì thử lại.
8. Node và hazard cố định của cụm mốc, ngách đang mở.
9. Lọc marker của chunk: trong viền, cách khối ít nhất 0,8 u, tới được. Ô dựng tay dùng điểm trống: điểm lẻ là tài nguyên, cứ 6 điểm một điểm Driftlife.
10. 3 Recall Beacon: một ở Giữa cột 6 đến 12, một ở Xa cột 1 đến 10, một ở Xa cột 11 hoặc 12, cách nhau ít nhất `BeaconMinColumnGap` cột. Thiếu chỗ thì thử lại.
11. Hazard: theo `HazardChunkRatio` từng khu, chunk RewardArea chọn trước. Cách Beacon 8 u, xa miệng ngách, mảnh trôi không xuyên vật cản. Sau đó nếu hazard chặn mất lối tới ngách hay Beacon thì bỏ dần hazard không cố định, bỏ từ cái đặt sau cùng.
12. Oxygen Cache: ngách mở giữ cache của nó, rồi bù cho đủ 2 ở Giữa và 2 ở Xa.
13. Tài nguyên: mỗi ô `số = lấy phần lẻ(marker * 0,25 * hệ số khu)`, gom cụm tối đa 3 node trong 4 u, phế liệu rời tối đa 25% marker.
14. Driftlife (mục Driftlife bên dưới).
15. Ngách mở: bớt của khu đó đúng số node thưởng trong ngách, để tổng không đổi.
16. Mốc nhìn ở khu Gần và Giữa.

Hệ số khu (`SpawnProfile`): Gần 0,8, Giữa 0,8, Xa 1,05. Tỷ lệ hazard: 10%, 30%, 40%.

**Ca biên đã có phép kiểm:** cùng seed ra y hệt, khác seed ra khác, ngách đóng bị bịt và không lộ trên bản đồ, không vật trùng mã. Đường dùng map dự phòng khi hết lượt chưa có phép kiểm trên map có hình dáng.

**Số còn trong mã** (`src/map/ghep-dang.mjs`, chưa có trong CSV):

| Tên | Giá trị | Nghĩa |
|---|---|---|
| `KHE` | 3 u | khe nhỏ nhất giữa hai vật |
| `DUONG_CHINH`, `LOI_PHU` | 2,75 và 2 u | nửa bề rộng lối trống |
| `GOC` | 8 đến 24 độ | chunk nằm nghiêng |
| `LAN_THU` | 20 | số lượt ghép |
| `CUM_DA` | 1, 5, 40 | cụm đá lẻ Gần, Giữa, Xa |
| `BOT_DA` | 0,8 | phần thiên thạch bỏ ở khu Gần |
| `MO` | 1, 2, 3 | ngách mở thêm Gần, Giữa, Xa |
| cửa khí | tâm (0, 36), trống bán kính 20 | |

### Viền map và dòng cuốn

**Làm gì:** bay quá viền thì có 4 u bay tự do, rồi bị dòng đẩy ngược vào gần chỗ vừa ra. Phía đông là Rạn vụn, va chạm cứng.

| Mục | Nội dung |
|---|---|
| Luật | `map.md` 2.14 ý 7 đến 10. Cỡ lực Huy đã chốt (PROTOTYPE) |
| Mã web | `src/map/ria.mjs` `lucRia` (người chơi gọi mỗi bước) |
| Số | `greybox-map.json` `MapBounds.OpenRim` |
| Phải làm | tính trong viền theo đa giác, lực cuốn, Recovery Corridor |
| Co-op | mỗi máy tính cho người của mình, host kiểm vị trí |
| Phép kiểm chép sang được | `test/ria.test.mjs`, `test/ria-nguoi-choi.test.mjs` |
| Web khác GDD | không |

Số đang chạy: đẩy 18 u/s, đủ lực sau 0,3 s, đưa vào sâu 8 u, nhả khi đã vào 6 u, hãm 72 u/s², kéo ngang tối đa 0,9, vùng chết ngang 0,2 u, phím bay nhân 0,5 khi đang bị cuốn, biên cứng cách viền cuốn 8 u.

**Thứ tự một bước:**
1. Còn trong dải tự do thì ghi lại chỗ đứng (đó là chỗ sẽ cuốn về).
2. Vừa ra khỏi dải thì bật dòng cuốn.
3. Nhả khi đã vào đủ sâu, hoặc gần như không nhích quá 0,2 s (đích nằm sau một khối), hoặc ở hẻm hẹp đã qua đường giữa.
4. Đang cuốn thì tốc độ tăng dần tới 18, hết cuốn thì giảm theo 72 u/s².

### Chuyến đi, hai cảnh và Station Cinder

**Làm gì:** mỗi chuyến có map ngoài và map Cinder dựng cùng lúc. Vào Cinder qua cửa cố định, chuyến vẫn chạy.

| Mục | Nội dung |
|---|---|
| Luật | `map.md` 2.7, 2.10.1, 6.5 |
| Mã web | `src/map/index.mjs`, `src/map/build.mjs` `buildCinder`, `src/map/loot.mjs` |
| Số | `greybox-map.json` `CinderScene` (64 x 24, 37 vách, 6 khu C1 đến C7, 3 cửa, 3 Beacon, 4 hazard), `CinderEntrance`, `ThamSoDon.csv` `PowerSocket` |
| Phải làm | cảnh Cinder, chuyển cảnh, cửa, hòm, loot, trạng thái giữ giữa các chuyến |
| Co-op | host giữ cửa, hòm, node, loot, cache. Mỗi người tự đổi cảnh (PROPOSED: host mô phỏng mọi cảnh đang có ít nhất một người. Cảnh không còn ai thì đứng yên, giữ nguyên trạng thái tới hết chuyến) |
| Phép kiểm chép sang được | `test/cinder.test.mjs`, phần cổng và cửa trong `test/map.test.mjs`, phần hòm và Blueprint trong `test/driftlife.test.mjs` |
| Web khác GDD | không thấy |

| Cửa, cổng | Mở khi |
|---|---|
| Lối vào Cinder | đã sửa Khoang neo (`KH04`), giữ 1 s ở vùng cổng |
| D1 | có Bộ kích nguồn `TOL-401`, giữ E 1,5 s ở trụ cắm nguồn, cách trụ tối đa 1,6 u. Cánh bắt đầu trượt sau 0,8 s, trượt 0,4 s, qua nửa đường thì hết chặn. Mở mãi |
| D2 | vào Cinder khi đã có mốc C1.8 |
| D3 | hạ Scrapmaw |

Loot quay một lần lúc dựng chuyến, mỗi node một luồng con `loot` / mã node, nên mở trước hay sau cũng ra cùng món. Hòm C3 luôn thêm `BPR-111`, hòm C5 luôn thêm `BPR-112`, đã đem về thì không cho lại.

Ở trạm, web dựng sẵn map chuyến kế, chia nhỏ mỗi khung 4 ms, để lúc ra bến không khựng.

### Hazard

**Làm gì:** ba thứ cản đường theo nhịp: mảnh trôi (H01), cáp chập (H02), ống xì (H03). Luôn có đường né.

| Mục | Nội dung |
|---|---|
| Luật | `map.md` 2.3, 3.5 |
| Mã web | `src/hazard/index.mjs` `step`, `check`, `src/hazard/phase.mjs` |
| Số | `greybox-map.json` `HazardProfile`, `HazardMotion`, `TempValues` |
| Phải làm | ba loại, sự kiện trúng, mũi tên mép màn cho H01 (phần hình) |
| Co-op | pha và vị trí là hàm thuần của số bước, mọi máy tự tính được. Trúng đòn thì máy của người bị trúng báo, host trừ Oxy (PROPOSED: báo kèm mã hazard và số bước. Host tính lại vị trí hazard ở bước đó, lệch quá 1 u thì bỏ) |
| Phép kiểm chép sang được | `test/map.test.mjs`: 10 chu kỳ H02 và H03, lệch pha, H01, số lần trúng |
| Web khác GDD | GDD nói Driftlife cũng trúng mảnh trôi (REFERENCE), web chỉ xét người chơi. MVP theo web (chốt 2026-12-26) |

| | H01 | H02 | H03 |
|---|---|---|---|
| Hình | tròn bán kính 1, trôi 2 u/s từ đầu này tới đầu kia rồi lặp | dải rộng 0,5 giữa hai đầu | dải rộng 3, dài 12 |
| Nghỉ, hoạt động, báo trước (s) | trôi liên tục | 3,5 / 1,5 / 1 | 3 / 3 / 1 |
| Oxy | 8 | 12 | 0 |
| Đẩy | 4 u/s ra xa tâm mảnh | không | 3,2 u/s theo luồng, liên tục khi còn trong |
| Choáng | 0 | 0,5 s | 0 |
| Trúng lại | sau 2 s | 1 lần mỗi lần phóng | đếm một lần lúc bước vào |

**Công thức:** `tổng = bước + offset/dt`, `u = tổng mod (nghỉ + hoạt động)`. `u >= nghỉ` là đang gây hại, `u >= nghỉ - báo trước` là báo trước. `offset` của hazard sinh theo seed là `(thứ tự * 0,37) mod 1` giây. Chạm khi khoảng cách từ người tới hình nhỏ hơn bán kính thân (0,4).

**Thứ tự một bước, cho từng hazard:** tính pha và vị trí, rồi xét chạm, rồi phát `hazard:hit` (mã, loại, `hitKey` theo chu kỳ, Oxy, đẩy, choáng). Người miễn sát thương không bị H01, H02. H03 vẫn đẩy.

### Điểm sinh và Driftlife: rải đàn

| Mục | Nội dung |
|---|---|
| Luật | `map.md` 2.4, 3.9 |
| Mã web | `src/map/ghep-dang.mjs` phần Driftlife, `src/creature/index.mjs` `spawnGroup` |
| Số | `SpawnEntry.csv`, `greybox-map.json` `SpawnRules`, `SpawnProfile`, `CreatureToken` |
| Phép kiểm chép sang được | `test/ne-vat-can.test.mjs` (sinh cách vật cản 1 u, không sinh lại trong chuyến) |

| Loài | Đàn | Gần ngày / đêm | Giữa ngày / đêm | Xa ngày / đêm |
|---|---|---|---|---|
| Driftmoth `DL-G01` | 6 đến 10 | 66 / 32 | 40 / 48 | 23 / 35 |
| Skitter Ray `DL-G02` | 2 đến 3 | 31 / 57 | 29 / 16 | 23 / 40 |
| Sting Krill `DL-G04` | 6 đến 9 | 2 / 9 | 18 / 22 | 29 / 7 |
| Arc Eel `DL-G05` | 1 | 1 / 2 | 13 / 14 | 25 / 18 |

(% số đàn của khu. Ngày là Sáng và Chiều, đêm là chuyến Tối.)

**Thứ tự rải đàn, lần lượt Gần, Giữa, Xa:**
1. Trước đó đặt một đàn Driftmoth cách cửa khí 12 đến 16 u, lệch tối đa 40 độ.
2. Lấy marker Driftlife của khu, cách Beacon và cache 3 u. Marker sát vật cản (dưới 1,7 u) thì dời tối đa 4 u.
3. Số đàn = lấy phần lẻ(số marker * 0,69 * hệ số khu). Hang Sáng mở thì lấy 1 đàn Arc Eel từ phần của khu Xa.
4. Rải dọc đường bay chính trước: cứ 20 u một điểm, xác suất 95%, bỏ nếu đã có đàn trong 12 u, lệch đường 3 đến 6,5 u. Chỉ loài không cần chỗ bám riêng.
5. Thiếu marker thì thêm chỗ thoáng, cách đàn khác 9 u.
6. Phần còn lại: **bốc loài trước, rồi mới tìm marker có tag hợp** (Arc Eel cần `PoweredWreck`). Bốc 4 marker, lấy marker xa các đàn đã đặt nhất.
7. Đánh mã duy nhất cho từng đàn (xem lỗi trùng mã ở `bay-da-gap.md`).

Luật chặn: Sting Krill và Arc Eel cách cửa khí ít nhất 40 u. Khu Gần tối đa 1 đàn Sting Krill mỗi ô.

**Trong đàn:** bán kính rải = lớn hơn trong `1,5` và `khoảng cách đàn * sqrt(số con) * 0,6`. Mỗi con bốc 12 chỗ cách vật cản 1 u, không được thì 12 chỗ không chạm, không được nữa thì đứng ở điểm sinh. Cân nặng đều trong `[MinWeight, MaxWeight]`.

### Driftlife: hành vi

**Làm gì:** bốn loài, mỗi loài một kiểu: Driftmoth chỉ chạy khi bị bắn, Skitter Ray thấy là lướt đi, Sting Krill cả đàn phản công khi một con bị đánh, Arc Eel giữ lãnh thổ.

| Mục | Nội dung |
|---|---|
| Luật | `combat-driftlife.md` 2.2, 2.8, 3.4 đến 3.7 (nhãn từng dòng, phần lớn REFERENCE và PROPOSED) |
| Mã web | `src/creature/index.mjs` `step`, `behavior.mjs` `think`, `attackStep`, `provoke`, `separate`, `duong.mjs`, `geometry.mjs` |
| Số | `CreatureDefinition`, `CreatureStats`, `CreatureMovement`, `AIProfile`, `PopulationProfile`, `CreatureSlow`, `AttackPattern`, `AttackSet`, `HitReaction` (CSV) |
| Phải làm | cả hệ thống. Nên giữ cách ghép hành vi theo bảng, không viết AI riêng từng loài (D-EXP-37 LOCKED) |
| Co-op | host mô phỏng toàn bộ, gửi vị trí, hướng, trạng thái, pha đòn, HP. Máy khách chỉ nội suy và vẽ |
| Phép kiểm chép sang được | `test/driftlife.test.mjs`, `test/ne-vat-can.test.mjs` |
| Web khác GDD | Chọn mục tiêu nhiều người và hệ số 2 người (đàn đông 1,3 lần) chưa làm. Web chơi một người |

Kiểu hành vi suy ra từ bảng: có đòn và `AggroTrigger = OnSight` là giữ lãnh thổ, có đòn khác là phản công đàn, không đòn mà có `Patrol` là nhát, còn lại là hiền.

| Loài | HP | Thấy (tầm, góc) | Bơi / đuổi / chạy (u/s) | Đòn | Bỏ đuổi |
|---|---|---|---|---|---|
| Driftmoth | 10 | 4, 360 độ (chỉ thấy người thì không phản ứng) | 0,9 / - / 2,2 | không | chạy 2 s |
| Skitter Ray | 20 | 6, 200 độ | 1,3 / - / 4,3 | không | chạy 3 s, nghỉ 2 s |
| Sting Krill | 10 | 5, 160 độ | 1,6 / 2,7 / - | lao 4 u ở 10 u/s, 4 Oxy, báo 0,7 s | cách người 12 u |
| Arc Eel | 80 | 7, 140 độ | 1,3 / 2,7 / - | lao 5 u (8 Oxy, báo 0,7 s), phóng điện 2,5 u (15 Oxy, báo 1 s) | cách điểm neo 10 u |

**Trạng thái:** `idle` (trôi), `alert` (đe dọa), `engage` (đuổi, đánh), `flee`, `rest`, `return`, thêm `held` (đang bị bắt), `stasis` (tê liệt rồi tỉnh lại). Mọi trạng thái đều có lối ra theo thời gian hay khoảng cách.

**Công thức tốc độ** (không áp cho cú lao):
`k = (1 - (1 - HitFactor) * khựng_còn / HitRecoverTime) * hệ số yếu máu * hệ số bị kéo`, rồi lấy `max(k, MinFactor)`. Bị kéo: đi từ `CaptureMoveSpeedMultiplier` tới `HeldEndFactor` theo tiến độ bắt.

**Đòn:** Báo trước (còn xoay theo người, hết thì khóa hướng, `StartTelegraph` khóa từ đầu) rồi Đánh rồi Hồi, hồi chiêu tính từ lúc xong. Mỗi đòn trúng tối đa một lần. Trúng xong có khoảng miễn `PostHitInvulnerability`, đòn khác trong khoảng đó chỉ đẩy. Cú lao đâm vật cản thì choáng thêm 0,6 s.

**Thứ tự một bước:**
1. Lọc con cần tính: con đang trôi thong thả cách người quá 40 u thì đứng yên.
2. Trong mỗi đàn, con còn trôi đứng đầu danh sách dẫn đàn.
3. Từng con: trừ các đồng hồ, tính hệ số chậm, rồi chọn một nhánh: tê liệt, đang tỉnh, đang ra đòn, đang bị giữ, hoặc suy nghĩ (`think`).
4. Ép trong phòng nếu con đó do boss gọi.
5. Scrapmaw chạy.
6. Đẩy các con cùng đàn cho khỏi chồng: khe tối thiểu `max(tổng bán kính, SeparationDistance)`, mỗi con lùi nửa.

Phát hiện, mất, chết xảy ra qua sự kiện từ gear (`creature:damage`, `creature:held`, `creature:stasis`, `creature:captured`), áp ngay lúc phát, trước bước của creature.

**Đường đi:** cứ 0,2 s kiểm một lần: bơi thẳng được thì bơi thẳng, không thì đi theo đường tìm trên lưới 1 u (tối đa 1400 ô). Chỉ tìm lại đường khi chưa có đường, khi kẹt, hay khi đích dời quá 1,5 u. Nhích dưới 30% quãng đáng lẽ đi trong 0,5 s là kẹt, đổi phía. Kẹt quá 3 s thì bỏ đuổi. Ở Unity dùng được NavMesh hay lưới riêng, miễn giữ ba số này.

**Số còn trong mã** (`src/creature/so-tam.mjs`, `behavior.mjs`): rải tối thiểu 1,5 u, cách vật cản lúc sinh 1 u, ngủ khi cách người 40 u, trôi 2 u khi bảng không ghi, giữ khoảng 2 u khi chờ hồi chiêu, dò đường mỗi 0,2 s, nhìn trước 1,2 u, chừa mép 0,12 u.

### Combat: bắn, bắt, tê liệt

**Làm gì:** một phát Tether vừa gây sát thương vừa thử bắt. Hết HP là mẫu chết, bắt được lúc sống là mẫu sống 1 đến 3 sao. Stasis Gun làm tê liệt không sát thương. Plasma Rifle bắn tỉa.

| Mục | Nội dung |
|---|---|
| Luật | `combat-driftlife.md` 2.1, 2.3 đến 2.7, 2.9, 2.10. Bắt trước khi chết, sao theo HP, Grace Period LOCKED (D-EXP-15 đến 20) |
| Mã web | `src/gear/index.mjs` `fireTether`, `updateBeam`, `captureReason`, `capture` |
| Số | `EquipmentLevelStats`, `CaptureProfile`, `StasisProfile`, `RecoilProfile` (CSV) |
| Phải làm | cả hệ thống. Khai thác và túi đồ xem mục Người chơi và dụng cụ |
| Co-op | máy người bắn gửi hướng ngắm, bấm, giữ. Host quyết trúng, sát thương, tiến độ, Grace, bắt được. Chớp nòng, tia vẽ ngay ở máy người bắn |
| Phép kiểm chép sang được | `test/trang-bi.test.mjs` |
| Web khác GDD | Hệ số 2 người (Capture Resistance 1,15) chưa làm |

| Trang bị | Sát thương | Nhịp (s) | Tầm (u) | Đạn mỗi chuyến |
|---|---|---|---|---|
| Plasma Tether cấp 1 / 2 | 3 / 3 | 0,8 / 0,8 | 7 / 8 | vô hạn |
| Stasis Gun cấp 1 / 2 (tê 3 / 4 s) | 0 | 1,0 / 0,9 | 8 / 9 | 6 / 8 |
| Plasma Rifle cấp 1 / 2 | 16 / 20 | 1,5 | 11 | 12 / 15 |

| Loài | Cấp Tether | Kháng | HP tối đa để bắt | Giữ (s) | Góc (độ) | Tầm giữ (u) | Grace (s) |
|---|---|---|---|---|---|---|---|
| Driftmoth | 1 | 8 | 100% | 1,2 | 20 | 8 | 1,0 |
| Skitter Ray | 1 | 12 | 75% | 2,5 | 14 | 9 | 0,6 |
| Sting Krill | 1 | 10 | 100% | 1,6 | 18 | 8 | 0,8 |
| Arc Eel | 2 | 24 | 75% | 4,0 | 16 | 9 | 0,8 |

**Công thức:**
- Được bắt khi `cấp Tether >= MinCaptureTier`, `HP/HPmax <= MaxCaptureHPRatio`, và `CapturePower >= kháng * (sàn + (1 - sàn) * HP/HPmax)`, sàn 0,5. `CapturePower` 15 ở cấp 1, 25 ở cấp 2.
- Tiến độ mỗi bước hợp lệ: `+ dt / (CaptureDuration * hệ số súng)`.
- Sao: `HP/HPmax >= 0,7` ba sao, `>= 0,3` hai sao, còn lại một sao.
- Tê liệt: `giây súng * StasisDurationMultiplier`, sau đó tỉnh 0,4 s (Arc Eel 0,6).

**Trúng đạn:** con đầu tiên trên tia ngắm, trong tầm, theo `HitboxRadius`, không bị vật cản hay cửa đóng chắn. Rifle bỏ qua con chưa vào khung hình. Ở co-op, máy người bắn tự loại con chưa vào khung hình trước khi gửi yêu cầu bắn. Host chỉ kiểm tầm và hướng, không cần biết khung hình (PROPOSED).

**Thứ tự một bước (gear):**
1. Trừ hồi chiêu, đổi ô (đổi ô là rời luồng).
2. Nếu không khựng do đòn: bắn. Súng và Tether bắn khi nhấn (một phát), dụng cụ khai thác chạy khi giữ.
3. Phát Tether: trừ HP ngay, chết thì xong. Còn sống thì xét bắt. Bắn trượt hay trúng con khác trong lúc đang giữ thì con đang giữ thoát.
4. Cập nhật giữ: hợp lệ khi không choáng, đang giữ nút, đang cầm Tether, trong tầm giữ, góc lệch không quá `max(góc cho phép, góc nửa thân con vật)`, không bị chắn. Hợp lệ liên tục `GraceRecoveryTime` thì Grace đầy lại. Không hợp lệ thì trừ Grace, hết là thoát.
5. Tiến độ đủ thì bắt. Không đủ chỗ trong Cargo thì mẫu sống trôi tại chỗ.

Đòn sinh vật xử ở bước creature, sau gear. Nên bắt xong cùng bước bị đánh thì vẫn giữ mẫu (GDD 2.9, PROPOSED).

**Bắt tay:** con đang tê liệt, loài có `HandCaptureDuration`, giữ E trong tầm 1,5 u. Arc Eel không bắt tay được.

**Số còn trong mã** (`src/gear/so-tam.mjs`): ngưỡng sao 0,3 và 0,7, dòng lý do hiện 2 s, thẻ phản hồi 2 s, bán kính trúng node khi khoan 0,6 u.

### Scrapmaw

**Làm gì:** boss ở khoang C6 của Cinder. Pha 1 phá ba neo bằng Tether, pha 2 đánh lõi khi nó lộ.

| Mục | Nội dung |
|---|---|
| Luật | `combat-driftlife.md` 2.11 (gồm ý 62b đến 62d), 2.12. Hai pha, ba neo, điều kiện thắng LOCKED (D-C1-09, 10), số PROPOSED |
| Mã web | `src/creature/boss.mjs` |
| Số | `ThamSoDon.csv` (`BossDefinition`, `BossPart`, `BossPhase`), `AttackPattern.csv` `scrapmaw_*` |
| Phải làm | cả trận. Đường đi boss vòng quanh trụ lõi, lõi phòng phóng điện |
| Co-op | host giữ toàn bộ trạng thái trận |
| Phép kiểm chép sang được | các phép "Scrapmaw ..." trong `test/driftlife.test.mjs` |
| Web khác GDD | Hệ số 2 người (HP boss và neo 1,6) có trong CSV (`CombatScalingProfile`) nhưng web chưa áp. Ba ý mới ngày 2026-12-26 (PROPOSED) web chưa làm, Unity làm theo GDD: **62b** pha 2 quay mặt theo hướng bay và khóa hướng lúc báo trước cú lao (web luôn quay về phía người, còn xoay tới hết báo trước). **62c** Sting Krill được gọi chui ra từ tổ 0,5 s, chưa đánh nhưng đã nhận sát thương (web hiện ra cạnh lõi phòng và đe dọa ngay). **62d** xác giữ 0,4 s con nhỏ, 0,5 s Arc Eel, 1,5 s Scrapmaw, đồ rơi ngay, va chạm và đòn tắt từ khung đầu (web không giữ xác, chỉ phát hiệu ứng) |

| Số | Giá trị |
|---|---|
| Neo | 3 cái, 24 HP mỗi neo, chỉ Tether làm hỏng |
| Lõi | 75 HP, bán kính trúng 1,0 |
| Quét | nón 120 độ tầm 4, 8 Oxy, báo 1,3 s, mỗi 4 s |
| Gọi Sting Krill | 2 con mỗi 20 s, tối đa 3 con sống |
| Chuyển pha | 2 s, không ra đòn |
| Lao | 5 u ở 10 u/s, 10 Oxy, báo 1,0 s, mỗi 6 s |
| Bay giữa hai cú lao | 2,4 u/s, dừng áp sát ở 3 u |
| Cửa sổ A (lao trượt) | 2,5 s |
| Phòng phóng điện | tâm lõi phòng, bán kính 4, báo 1,3 s, mỗi 18 s |
| Cửa sổ B (trúng điện) | khựng và lộ lõi 6 s |
| Bỏ trận | phòng không còn ai 10 s thì reset, con gọi ra biến mất |

**Thứ tự một bước:** đếm phòng trống, rồi nếu chưa đánh mà người vào phòng (hoặc bắn trúng) thì vào pha 1. Pha 1: gọi Krill, quét. Chuyển pha: đếm 2 s, thân nhỏ lại (1,8 xuống 1,4), rời tổ, cú lao đầu sau 1 s, lõi phòng sẵn sàng sau 8 s. Pha 2: đang khựng thì đứng, không thì lao hoặc bay vòng quanh trụ lõi tới người, rồi xét lõi phòng phóng.

**Hạ xong:** mở D3, `BOX-C6` thành hòm mở được, rơi loot tại chỗ boss gồm `SMP-191` (luôn đúng một). Chuyến sau nếu chưa đem `SMP-191` về thì đặt lại.

**Số còn trong mã** (`src/creature/so-tam.mjs` `BOSS`, `boss.mjs`): bán kính quấn tổ 1,8, thân rời tổ 1,4, neo lùi vào 0,5, dừng áp sát 3, lõi phòng chờ 8 s.

## Trạm, cảng, truyện, UI

Đường dẫn tính từ `projects/game-moi/`. Mã web nằm trong `greybox-web/`, số nằm trong `config/chuong-1/`.

### Đi lại trong trạm

**Làm gì:** người chơi đi trong Station Ember (một tầng, 8 chỗ làm việc), tới gần chỗ nào thì hiện lời nhắc, bấm E để mở. Bấm chuột vào một phòng thì tự đi tới.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/tram-va-cang.md` A1 (T1 tới T5, LOCKED và PROPOSED), A2 (T6, T7) |
| Mã web | `src/tram/index.mjs` (đi, sàn, lời nhắc, camera), `src/tram/ve.mjs` (vẽ, người trên trạm, bảng tên), `src/tram/du-lieu.mjs` (sàn, vòng tường, máy chắn, sinh từ hình của Art) |
| Số | `ThamSoDon.csv`, nhóm `StationMovement` |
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
| Đổi từ bản 133 (GD-146) | `DoorInPlace` = 1: trạm liền một khối, mở nóc tại chỗ, một cỡ `Camera.Size`, dòng cỡ khung ở trên chỉ còn đúng khi công tắc bằng 0 | Luật mới: `gdd/he-thong/tram-va-cang.md` A1 |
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

### Sửa khoang và mốc truyện

**Làm gì:** người chơi tới khoang hỏng, xem vật liệu, bấm một lần là khoang chạy ngay.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A3 (T8 tới T12), A4 (T13 tới T15), A8 (T32 tới T34). Phần lớn LOCKED |
| Mã web | `src/game/index.mjs`: `kiemSua`, `sua`, `keHoach`, `datMoc`, `nhiemVu`. `src/tools/tram.mjs`: `mucTieuLuc`, `phongMucTieu` |
| Số | `Ingredient.csv` (hàng `RPR-*`). Điều kiện và mốc nằm trong mã: `src/game/so-tam.mjs` (`KHOANG`, `MOC`) |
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

### Vòng một ngày và lưu

**Làm gì:** một ngày có bốn pha Sáng, Chiều, Tối, Ngủ. Mỗi chuyến tốn một pha, ngủ thì sang ngày mới.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A9 (T36 tới T42), `ky-thuat.md` 2.3b |
| Mã web | `src/game/index.mjs`: `trangThaiMoi`, `docBanLuu`, `choiTiep`, `kiemXuatPhat`, `xuatPhat`, `ketThuc`, `kiemBoQua`, `ngu`, `ketPhien` |
| Số | Chuỗi pha nằm trong mã (`PHA_SAU`) |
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

### Kho

**Làm gì:** một kho chung, không giới hạn. Đồ của chuyến chỉ vào kho khi về được.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A5 (T17 tới T20, LOCKED) |
| Mã web | `src/game/index.mjs`: `nhanDo`, `ketThuc`, `giuMot`. `src/ui/man/kho.mjs`: `moHinh` |
| Số | `ItemDefinition.csv` (tên, nhóm, `UnitWeightKg`) |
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

### Xưởng: chế và nâng cấp

**Làm gì:** ở Xưởng, người chơi tinh chế, chế đồ và nâng cấp. Xong ngay, không hàng đợi.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A6 (T21 tới T25, LOCKED). Giá nâng cấp `kinh-te-tien-trinh.md` 3.2, công thức `vat-pham.md` |
| Mã web | `src/game/index.mjs`: `keHoach`, `kiemChe`, `che`, `kiemNangCap`, `nangCap`, `apSo`. `src/tools/tram.mjs`: `moXuong` |
| Số | `Ingredient.csv` (đầu vào), `UpgradeLevel.csv` (cấp và giá Tally), `ThamSoDon.csv` (Oxy, Cargo, tốc độ sau nâng cấp). Hồi Dash và hệ số Suit sau nâng nằm trong mã: `src/game/so-tam.mjs`. Đầu ra của công thức nằm trong mã: `src/data/so-tam.mjs` (`DAU_RA`, `TRANG_BI`) |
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

**Ca biên:** thiếu một thứ thì không trừ gì. Chế số lượng lớn: nút tối đa dừng ở 99. Ô 1 của đai đồ luôn là Plasma Tether.

### Cửa khí: mang gì ra ngoài

**Làm gì:** trước chuyến, chọn đồ cho ô 2 tới 4 và số bình Oxy, rồi bấm xuất phát.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A9 (T37). Đai đồ và bình: `nguoi-choi.md`, `vat-pham.md` |
| Mã web | `src/game/index.mjs`: `datLoadout`, `datBinh`, `binhToiDa`, `xuatPhat`. `src/tools/tram.mjs`: `moCuaKhi` |
| Số | `ThamSoDon.csv` (`OxygenConsumable.CON-101.MaxCarryPerTrip` = 2) |
| Phải làm | Chọn ô, chọn bình, trừ bình khỏi kho khi xuất phát |
| Co-op | Đai đồ: host lưu theo người, chủ được chọn. Xuất phát khi mọi người Ready (T37) |
| Phép kiểm chép sang được | `test/tram.test.mjs`: "ô trang bị và bình Oxy: chỉ chọn thứ đang có, ô 1 cố định, đổi chỗ khi trùng" |
| Web khác GDD | Không thấy khác |

| Luật | Chi tiết |
|---|---|
| Chọn món đang ở ô khác | Hai ô đổi chỗ cho nhau |
| Số bình | Từ 0 tới `min(2, số trong kho)` |
| Xuất phát | Trừ bình khỏi kho ngay. Về được thì bình chưa dùng trả lại |

### Shop

**Làm gì:** mua vật tư bằng Tally ở khoang Liên lạc.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` A7 (T26 tới T31), giá `kinh-te-tien-trinh.md` 3.2 |
| Mã web | `src/game/index.mjs`: `kiemMua`, `mua`. `src/tools/tram.mjs`: `moShop` |
| Số | `ShopEntry.csv` |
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

### Giờ giao thương: mở phiên, menu, kết toán

**Làm gì:** buổi tối người chơi chọn món sẽ bán, nạp nguyên liệu một lần, rồi phục vụ tàu trong 300 giây và đọc báo cáo.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` B1 tới B3, B14 tới B17 |
| Mã web | `src/trade/menu.mjs`: `products`, `planMenu`, `stageOf`, `price`. `src/game/index.mjs`: `kiemMoPhien`, `moPhien`, `ketPhien`. `src/trade/index.mjs`: `start`, `close` |
| Số | `TradeProduct.csv`, `Ingredient.csv` (hàng `Trade`), `ThamSoDon.csv` (`TradeSession`, `Menu`, `RewardProfile`, `Reputation`) |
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

### Cảng: tàu, đơn, Fabricator, bảo trì

**Làm gì:** người chơi nhìn đơn của tàu ở ba dock, lấy hàng máy chế ra quầy đem tới đúng tàu, giữ máy khỏi nóng và khỏi đầy chất thải.

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` B4 tới B9.4, B11 tới B13 |
| Mã web | `src/trade/index.mjs`: `arrivals`, `placeOrder`, `stepShips`, `stepFab`, `stepPlayer`. `src/trade/so-tam.mjs`. Vẽ: `src/render/cang.mjs`, HUD: `src/render/cang-hud.mjs` |
| Số | `ThamSoDon.csv` (`DemandProfile`, `Ship`, `PatienceProfile`, `Fabricator`, `Cooling`, `Waste`, `DockReset`, `StationMovement`), `TradeProduct.csv` (`ProductionDuration`). Số tạm nằm trong mã: `src/trade/so-tam.mjs` |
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

### Ba dịch vụ tàu

**Làm gì:** tàu nhờ nạp năng lượng, vá vỏ hoặc chẩn đoán, trước hoặc sau khi nhận hàng. Người chơi nhận (E) hoặc từ chối (R).

| Mục | Nội dung |
|---|---|
| Luật | `tram-va-cang.md` B9.5 tới B10 |
| Mã web | `src/trade/dich-vu.mjs`: `taoViec`, `thaNap`, `chonModule`, `viTriDiem`. `src/trade/index.mjs`: `newService`, `serviceDone` |
| Số | `ThamSoDon.csv` (`ServiceProfile`, `RewardProfile`, `PatienceProfile.PostServicePatience` = 25 s). Số riêng từng dịch vụ nằm trong mã: `SO_TAM.dichVu` |
| Phải làm | Ba loại việc, trạng thái Mời, Đã nhận, Xong, Từ chối |
| Co-op | Host nắm trạng thái và kết quả. Thanh nạp: máy khách vẽ, lúc thả gửi mức thanh kèm mã giao dịch, host nhận mức đó nếu nằm trong khoảng thanh dâng được từ lúc bắt đầu giữ, cộng 250 ms trễ mạng (PROPOSED) |
| Phép kiểm chép sang được | `test/giao-thuong.test.mjs`: "Nạp năng lượng...", "Vá vỏ...", "Chẩn đoán...", "bảng B10, cả ba loại...", "ra dịch vụ...", "bốn luật dịch vụ của nhóm thiết kế" |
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

### Truyện và cảnh thoại

**Làm gì:** đạt mốc thì xếp một cảnh thoại, người chơi xem khi đã ở trạm. Người được cứu đứng trong trạm, bấm vào thì nói một câu theo tình hình.

| Mục | Nội dung |
|---|---|
| Luật | `cot-truyen.md` 2.1 (luật 6, 8, 14, 16, 18, 19, 21), bảng "Thoại cảnh chương 1" |
| Mã web | `src/data/thoai.mjs` (`CANH`, `NOI`, `BONG_BONG`, `cauNoi`), `src/game/index.mjs` (`datMoc`, `xongCanh`), `src/ui/man/thoai.mjs`, chân dung `src/ui/hinh-vat.mjs` |
| Số | Chữ web đọc từ `src/data/thoai.mjs`, bảng nguồn là `strings/strings.tsv` (mã `VO_*`, `NOI_*`, còn thiếu 5 mã, xem `bay-da-gap.md`). Nét mặt theo câu nằm trong mã (`MAT`) |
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

**Hộp thoại:** chân dung đứng trên cảnh phủ màu nền `nen` 30%, khung chữ ở đáy. Việt và Niamh đứng bên phải, người khác bên trái. Phím: E, Enter, Space hay bấm bất kỳ đâu sang câu, Esc bỏ cả cảnh. Đang mở thì game đứng.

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

### Chỉ dẫn người mới

**Làm gì:** một dòng ở đáy màn nói việc cần làm lúc đó, kèm vòng sáng ở đích. Làm được rồi thì không nhắc nữa. Không khóa điều khiển.

| Mục | Nội dung |
|---|---|
| Luật | `ux-ui.md` 2.10. Bản web làm theo `ban-giao/greybox-web/demo-d4.md` mục 2 tới 4 |
| Mã web | `src/tools/chi-dan.mjs` (`BUOC`, `createChiDan`), `src/ui/chi-dan.mjs`, `src/data/chi-dan.mjs` |
| Số | Trong mã: đọc 8 s, chưa làm sau 20 s thì đích nhấp nháy |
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

### UI: mọi màn

**Làm gì:** mọi màn, HUD và lớp phụ người chơi nhìn thấy, kèm phím và chữ.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/ux-ui.md` 2.1 tới 2.14, `ban-giao/ui-concept/ux-tung-man.md` |
| Mã web | `src/ui/`, `src/tools/tram.mjs` (`moHinhTram`), `src/tools/index.mjs` (`capNhatDung`), `src/tram/hud.mjs`, `src/render/cang-hud.mjs` |
| Số | Màu, cỡ chữ: `src/ui/mau.mjs`. Hình khung: `anh/ui/khai-bao-ui*.json` |
| Phải làm | Dựng các màn ở bảng tổng, đưa mọi chữ vào bảng chữ (web viết thẳng trong mã) |
| Co-op | Mỗi máy tự vẽ, cài đặt theo máy. Từ 2 người không tạm dừng, menu ghi "Thời gian vẫn chạy" (C7, `ux-ui.md` 2.1 luật 3) |
| Phép kiểm chép sang được | `test/ui.test.mjs`: "Kho: gộp mẫu theo loài và sao, sáu nhóm...", "HUD: tối đa ba thông báo một lúc...", "Cargo: gộp theo món...", "Bảng phím ở Cài đặt khớp phím mà game đang đọc" |
| Web khác GDD | Web chỉ 1 người nên mọi màn đều dừng game, trừ Cargo, HUD và World Map lúc bay. Theo GDD khi co-op. Các chỗ lệch khác ở mục "Chưa rõ" cuối phần này |

Nguồn là mã `greybox-web/src` ở commit 810fefe5. Đường dẫn trong bảng tính từ `src/`. Khung thiết kế 1920x1080, phóng theo chiều rộng khung game.

Cách ghi chữ: `btn.*`, `title.*`, `lbl.*` là ID trong `strings/strings.tsv`. Giao diện không nạp `strings.tsv` lúc chạy, mọi chữ đang viết thẳng trong mã. ID ghi ở đây nghĩa là chữ trong mã trùng chuỗi đó. Chữ không có ID, hoặc khác chuỗi, ghi "mã".

#### 1. Bảng tổng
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

#### 2. Từng màn
##### UI-01 Màn mở đầu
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

##### UI-02 Thế giới mới
| Phần | Nội dung |
|---|---|
| Tiêu đề | "Thế giới mới" (`btn.new_world`) |
| Hai thẻ | "Việt ▽", "Niamh ◇". Bấm chuột chỉ chọn, Enter hoặc "Bắt đầu" mới vào |
| Dòng phụ | "Hai người bay và làm việc như nhau." (`lbl.same_stats`) |
| Thanh đáy | "← → Chọn", "Enter Bắt đầu", "Esc Quay lại" |
| Đã có bản lưu | UI-54 "Ghi đè bản lưu cũ?" (mã), nút đỏ "Ghi đè" |

##### UI-55 Cách chơi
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

##### UI-05 Cảnh tỉnh dậy
- Tranh toàn màn (chưa có tranh thì 4 buồng ngủ đông vẽ tạm), 2 câu radio `VO_EMB_01`, `VO_EMB_02` từ `data/thoai.mjs`.
- Nút "Bỏ qua" (`btn.skip`), phím Esc. Bấm chuột chỗ bất kỳ cũng bỏ qua.
- Hết cảnh hiện toast "Chương 1: Tỉnh dậy" (mã).

##### UI-10 HUD trạm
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

##### UI-11 Cửa khí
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

##### UI-12 Kho
- Đầu "Kho" (`title.storage`), nút "Đóng" (Esc).
- Trái là nhóm: "Tất cả", Vật liệu, Linh kiện, Mẫu sống, Mẫu chết, Vật tư. Giữa là lưới ô. Phải là khung trắng chi tiết.
- Chi tiết: "Đang có", "Mỗi đơn vị", "Dùng cho" (tối đa 4) hoặc "Chưa có công thức nào dùng". Bản thiết kế ghi "Bản thiết kế X".
- Rỗng: "Kho chưa có gì. Ra ngoài nhặt về." (mã, khác `state.storage_empty` "Kho trống").

##### UI-13 và UI-16 Xưởng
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

##### UI-15 Shop
- Đầu "Shop" (`title.shop`), "N Tally", "Đóng" (Esc). Danh sách xếp món cần cho truyện lên đầu, dòng phụ "Cần cho động cơ".
- Dòng món: "Đã mua", "Hết hàng hôm nay" (`state.shop_sold`) hoặc "P Tally, còn N".
- Chi tiết: "Giá", "Trong kho đang có", "Còn thiếu X Tally" hoặc "Có A, mua xong còn B Tally".
- Nút "Mua" (`btn.buy`), khóa: "Không đủ Tally" (`err.no_tally`), "Đã mua", "Hết hàng hôm nay". Toast "Đã mua X".
- Rỗng: "Hôm nay không có hàng" (mã, khác `state.shop_empty`).

##### UI-17 Sửa khoang và UI-18 Động cơ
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

##### UI-19 Sổ tay
- Đầu "Sổ tay" (`title.notebook`), "Đóng" (Esc, có focus sẵn). J mở và đóng.
- 3 cột: mục, danh sách, nội dung (khung trắng).
- Mục: "Mục tiêu" (`tab.note.goal`), "Driftlife" (khi đã có mẫu), "Công thức" (khi KH05 đã sửa), "Cách chơi".
- Mốc đã đạt ghi "Đạt vào ngày N".
- "Cách chơi" (mã) có 3 bài: Bay, Trang bị và nhặt đồ, Đường về và Oxy. Ý chính: W A S D hoặc mũi tên để bay, chuột quay hướng, Shift Dash, Space phanh, chuột trái dùng đồ, 1 tới 4 hoặc con lăn đổi ô, E nhặt (giữ E mở hòm, bắt tay, qua cửa), Tab Cargo, M World Map, giữ F gọi Recall Beacon, giữ G dùng bình Oxy, hết Oxy chỉ giữ được một món.

##### UI-38 Buổi tối
Đầu "Tối nay làm gì?" (`title.evening`), "Ngày N, Tối. Tally T", "Quay lại" (Esc). Ba thẻ lớn, thẻ đầu tiên không khóa được chọn sẵn.

| Thẻ | Dòng phụ (mã) | Câu khóa |
|---|---|---|
| "Giờ giao thương" (`btn.trade`) | "Chọn hàng, mở cảng, bán cho tàu ghé lấy Tally". Phiên đầu: "Phiên hướng dẫn: giao một Hàng phế liệu cho Tikko" | "Cần sửa Khoang liên lạc và Cảng", "Cảng mở vào buổi tối" |
| "Đi đêm" (`btn.night`) | "Ra bãi vỡ ban đêm" | "Đi đêm mở sau đơn hướng dẫn", "Chưa tới tối" |
| "Bỏ qua và đi ngủ" (mã, khác `btn.skip_evening`) | "Bỏ tối nay, sang Ngày N" | theo game |

##### UI-44 Đi ngủ
- "Đi ngủ", "Ngày N → N+1", "Đang là pha X", một dòng ghi chú (ví dụ "Tối nay chưa mở phiên bán").
- Nút "Quay lại" (Esc), "Bỏ qua pha" (chỉ khi chưa ngủ được mà bỏ qua được), "Ngủ" (`btn.sleep`).
- "Ngủ" được thì có focus sẵn, không thì hiện lý do (ví dụ "Buổi sáng không bỏ qua được").

##### UI-14 Chuẩn bị bán
Đầu "Chuẩn bị bán" (mã, khác `title.prepare` "Chuẩn bị phiên bán"), "Phiên dài N giây", "Quay lại" (Esc).

| Cột | Nội dung |
|---|---|
| Trái "Làm được" | Món, "Thường", "✕ Chết" hoặc sao, "P Tally", "tối đa N". Rỗng: "Không đủ nguyên liệu cho món nào". Phiên đầu: "Tikko gọi 1 Hàng phế liệu. Kho thiếu phế liệu thì Tikko mang theo" |
| Giữa "Menu a/4 loại" (`lbl.menu_slots`) | Món đã chọn với -/+, "Hết N", "Bỏ" (`btn.remove`), "Ô trống". Đầy: "Menu đầy: bỏ bớt một loại để thêm loại khác" |
| Phải "Sẽ nạp" (khung trắng) | "Nguyên liệu nạp mà không dùng sẽ mất" (`lbl.loss_warning`), danh sách, "thiếu N", "Nạp N suất mới", "Dùng N có sẵn", "Doanh thu tối đa N Tally, chưa tính tip" |
- Nút "Mở bán" (`btn.open_shift`), khóa: "Chưa chọn món nào", "Thiếu nguyên liệu", "Tối đa 4 loại", "Phiên hướng dẫn bán đúng 1 Hàng phế liệu".
- UI-54 "Mở bán?" (khác `title.confirm_shift`). Thân: "Nạp N suất vào máy. Phần không dùng mất" (khác `lbl.confirm_load`) hoặc "Dùng N thành phẩm có sẵn, không nạp nguyên liệu mới".

##### UI-40 HUD cảng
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

##### UI-46 Bảng chẩn đoán
- "Module nào có tín hiệu lạ?" (`lbl.diag.title`), số giây còn, 6 nút module.
- Phím 1 tới 6 hoặc bấm chuột. "Bấm 1 đến 6 hoặc bấm chuột. Esc để thôi" (`lbl.diag.keys`).
- Sai: "Chưa đúng, thử lại" (`lbl.diag.wrong`). Esc đóng bảng, không mở Tạm dừng.

##### UI-43 Báo cáo phiên
Đầu "Báo cáo phiên" (mã, khác `title.report`). Nút "Tiếp tục" (`btn.continue`, Enter hoặc Esc).

| Cột | Nội dung | Ẩn khi |
|---|---|---|
| "Kiếm được" | "N Tally", "Ví: N Tally", "Đơn giao được a/b", "Doanh thu sản phẩm", "Tip", "Dịch vụ" | dòng bằng 0 |
| "Uy tín", "Cảng" | "Hạng N, cao nhất M", "Quyền đã mở không bị thu hồi" (`lbl.res.rank_keep`) | |
| "Mất" | "Tàu bỏ đi" (khác `lbl.res.left`), nguyên liệu mất, "Chậm nhất ở: X", "Thành phẩm về kho" | không mất gì thì ghi "Không phí gì" |

##### UI-30 HUD ngoài không gian
DOM, không bấm chuột được. Mở World Map thì chỉ còn Oxy và cảnh báo. Tối đa 3 thông báo cùng lúc.

| Khối | Hành vi |
|---|---|
| Cột Oxy | 20 đoạn (mỗi đoạn 5%), số N và "/max". Mức 50%: tam giác và cột sọc. 25%: "Oxy thấp" (`hud.oxy.low`), góc vàng đứt nét. 10%: "Sắp hết Oxy" (`hud.oxy.critical`), viền đỏ nhịp, số to |
| Hao Oxy | Một dấu "›" cạnh quãng cách tới trạm (`hud.dist`) khi kéo buồng hoặc hệ số Oxy lớn hơn 1. Không có chữ (GD-179) |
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

##### UI-31 Cargo
- Bảng bên phải, game vẫn chạy. Đầu "Cargo", nút "Đóng" (Tab, Esc).
- "▲ Đầy" hoặc "Còn X kg", thanh kg.
- Thứ tự dòng: mẫu chết, rồi món không cần (nặng trước), rồi món mục tiêu có ghim "Đang cần" và số có/cần.
- Chân: tên, "Mẫu chết." hoặc "Sống N sao.", "Thả xong còn X kg trống", số lượng -/+, nút "Thả" (R).
- Khóa: "Đang ngạt" (`err.choking`), "Chuyến đã kết thúc". Rỗng: "Túi trống" (`state.bag_empty`).

##### UI-33 World Map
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

##### UI-35 Chọn 1 món giữ
- "Chọn 1 món giữ lại" (mã), "Chọn 1 món giữ, còn lại mất".
- Lưới thẻ, khung "Giữ lại", "Các món còn lại sẽ mất" hoặc "Không mất món nào khác", "Vật nhiệm vụ không mất" (`lbl.quest_safe`).
- Chọn sẵn: mẫu sống nhiều sao nhất, rồi theo giá Shop (luật tạm ghi trong mã).
- Chỉ một nút "Giữ món này" (`btn.keep`). Không có Esc.

##### UI-36 Kết quả chuyến
- Tiêu đề (mã): "Đã về trạm", "Hết Oxy, chuyến thất bại" hoặc "Đã bỏ chuyến".
- "Mang về kho: X kg" hoặc "Trong Cargo lúc kết thúc, đã mất". Lưới đồ. Rỗng: "Chuyến trống" (`lbl.empty_trip`) hoặc "Không có gì để mất" (`lbl.nothing_to_lose`).
- "Giữ lại được: X", mốc đạt, câu động viên "Không sao, chuyến sau đi tiếp.". Nút "Tiếp tục" (Enter).

##### UI-50 Tạm dừng
| Nút | Phím | Việc |
|---|---|---|
| "Tiếp tục" (focus sẵn) | Esc | Chơi tiếp |
| "Sổ tay" | J | UI-19 |
| "Cài đặt" | | UI-51 |
| "Về màn mở đầu" | | Đang ở trạm thì về thẳng, đang chuyến hay phiên thì hỏi UI-54 |

Tiêu đề "Tạm dừng" (`title.paused`). UI-54 đang chuyến: "Thoát chuyến?", "Cargo X kg (N món) sẽ mất", "Vẫn mất một pha", nút "Thoát chuyến". Đang phiên: "Bỏ phiên?", "Mất toàn bộ nguyên liệu đã nạp", "Phiên này nhận 0 Tally", nút "Bỏ phiên".

##### UI-51 Cài đặt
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

##### UI-53 Thoại
- Chân dung (Việt, Niamh bên phải, người khác bên trái), tên, câu thoại (`VO_*`, `NOI_*`).
- "Tiếp" hoặc "Xong" (E). Space, Enter, bấm chuột chỗ bất kỳ cũng qua câu. "Bỏ qua" (Esc) bỏ cả cảnh.

##### UI-54 Hộp xác nhận
"Quay lại" là nút chính có focus sẵn (Esc). Nút việc màu đỏ, mặc định "Xác nhận" (`btn.confirm`). Đóng hộp thì focus về nút đã mở nó.

##### Hết chương 1 (chưa có mã)
- "Hết chương 1", "Đầu đẩy sáng lại một phần. Sóng của Station Lantern vang lên trong khoang liên lạc".
- Số liệu: ngày, chuyến ra ngoài (kèm số lần thất bại), phiên giao thương, hạng cảng cao nhất.
- 3 câu chỉ cho bản demo: "Hết bản chơi thử. Cảm ơn bạn đã chơi!", "Bạn bí ở đâu? Thích đoạn nào?", "Kể cho người gửi link này nghe nhé.".
- Nút "Về màn mở đầu", "Chơi tiếp" (chính, focus sẵn).

##### Lớp phụ (đều chưa có mã)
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

#### 3. Quy ước chung
##### Phím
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

##### Tay cầm (`ui/tay-cam.mjs`)
| Nút | Phím giả |
|---|---|
| A, B, X | Enter, Esc, R |
| LB, RB | Q, E |
| LT, RT | -, + |
| D-pad, cần trái (ngưỡng 0,6) | Mũi tên |
| Start | Esc, kể cả khi không có màn |

Ngoài Start, tay cầm chỉ chạy khi có màn đang mở. Bản web chưa đi lại và chưa bay được bằng tay cầm. Lặp sau 0,4 giây, mỗi 0,12 giây (chỉ mũi tên, -, +). Bảng phím tay cầm đầy đủ cho Unity nằm ở `gdd/he-thong/ux-ui.md` 2.9.

##### Focus
- Mở màn: phần tử `data-focus`, không có thì nút chính chưa khóa, không có nữa thì phần tử đầu.
- Lớp trên cùng giữ focus: hộp xác nhận, rồi hộp giữa màn, rồi cả màn.
- Vẽ lại cùng màn thì giữ nguyên focus và vị trí cuộn.
- Nút thanh đáy và tab bấm được bằng chuột và phím tắt, nhưng mũi tên bỏ qua.
- Mỗi màn một nút chính. Nút khóa luôn kèm câu lý do ngay dưới.

##### Cỡ giao diện 90 / 100 / 110 / 125%
| Đổi | Không đổi |
|---|---|
| 6 biến cỡ chữ và nút: tên màn, panel, chữ, chữ phụ, nhỏ nhất, nút. Làm tròn, sàn 20 px | Lề, khoảng cách, vị trí khung, canvas |
| | Cỡ px viết cứng trong `ui/kieu.mjs`, chữ vẽ trên canvas (nhãn cảnh, thẻ cảng) |

Ở 90% chữ phụ và chữ nhỏ nhất vẫn là 20 px vì chạm sàn.

##### Cài đặt khác ảnh hưởng UI
| Cài đặt | Tác dụng |
|---|---|
| Độ sáng | Lọc sáng nền và cảnh, hệ số giá trị / 60 |
| Giảm rung và chuyển động | Bỏ nháy cảnh báo Oxy, bớt chuyển động trôi. Chữ cảnh báo vẫn hiện |
| Giảm nhấp nháy | Đèn chớp chuyển sang sáng đều |
| Gợi ý cho người mới | Bật/tắt thanh chỉ dẫn |

##### Màu và cỡ (`ui/mau.mjs`)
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

#### 4. Chưa rõ
| Điều chưa rõ | Đã thấy | Hỏi ai |
|---|---|---|
| Chuẩn độ phân giải và cỡ chữ | Khung chuẩn 1920 x 1080, cỡ chữ 90, 100, 110, 125%, như bản web. Số px trong `ux-ui.md` ghi theo khung 1280 x 720 thì nhân 1,5 | Đã chốt 2026-12-26 |
| Cài đặt theo tài liệu nào | Theo mã: 4 trang, có Âm thanh và Tốc độ khung hình | Đã chốt 2026-12-26 |
| Chữ nguồn chuẩn cho Unity | Theo chữ đang hiện trong game. `strings.tsv` đã sửa cho khớp. Chỗ nào còn lệch thì tin bản web | Đã chốt 2026-12-26 |
| Cargo dạng lưới hay danh sách | Danh sách, như bản web. Giới hạn duy nhất là kg | Đã chốt 2026-12-26 |
| Đổi phím (UI-52) | Làm theo GDD, vì bản PC cần đổi phím. Web chưa dựng nên chưa có mẫu | Đã chốt 2026-12-26 |
| Màn co-op (UI-04, 34, 37, 39) và UI-21, 22 | Không có trong web. MVP có co-op 2 người | Làm theo `ux-ui.md`, chưa ai chơi thử |
| Tay cầm khi chơi | Web chỉ điều khiển menu | Unity làm theo mục 2.9 |
| Phóng cỡ giao diện ở Unity | Web chỉ phóng chữ và nút theo biến, sót px cứng và canvas | Canvas Scaler theo màn 1920 x 1080, nhân thêm hệ số cỡ chữ trong Cài đặt (PROPOSED) |
| Màn Hết chương cho bản thật | Giữ tiêu đề, dòng đầu và bốn con số như web. Bỏ ba dòng xin góp ý, thay bằng: "Trạm Ember đã rời chỗ. Phía trước là Vành đai trong, nơi Lantern đang chờ." | Chữ PROPOSED, chốt 2026-12-26 |
| Luật chọn sẵn món giữ ở UI-35 | Làm như web: mẫu sống nhiều sao nhất trước, rồi món có giá mua ở Shop cao nhất. Người chơi vẫn đổi được | PROPOSED, chốt 2026-12-26 |
| Tọa độ, kích thước từng khối | Không chép ở đây. Xem `ban-giao/ui-concept/ux-tung-man.md`, chỗ lệch thì đo `ui/kieu.mjs` | Ảnh mọi màn ở `08_ThamKhao` là mốc cuối |

## Âm thanh và nhạc

Số đọc từ mã đang chạy. Mã web ở `projects/game-moi/greybox-web/`. File tiếng và bảng ở `05_AmThanh/` (dựng bằng `tools/am-thanh/xuat-unity.mjs`), README trong đó ghi cách trộn và bảng lớp nhạc. Âm thanh không nằm trong mô phỏng: bộ phát chạy mỗi khung vẽ, chỉ đọc trạng thái, không đổi gì của game.

### SFX và âm nền

**Làm gì:** mỗi việc người chơi làm và mỗi mối nguy có một tiếng, mỗi nơi có một nền. Tiếng báo nguy tách hẳn khỏi tiếng khác.

| Mục | Nội dung |
|---|---|
| Luật | tab AUDIO ASSETS LIST, `briefs/dot41-am-thanh.md`. PROPOSED |
| Mã web | `src/am-thanh/index.mjs` (nghe sự kiện, đọc ctx), `may.mjs` (bộ phát), `bang.mjs` (mức, nhóm, ưu tiên) |
| Số | `05_AmThanh/bang-am.csv`, `README.md` mục 1 |
| Phải làm | AudioMixer 4 nhóm, pool 24 tiếng có ưu tiên, bộ chặn tiếng dồn, hạ khi có người nói, thanh âm lượng trong Cài đặt. Thêm dần âm còn thiếu trong `am-con-thieu.csv` |
| Co-op | tiếng tự tính ở mỗi máy từ trạng thái đã đồng bộ, không gửi lệnh phát tiếng qua mạng. Chỉ tiếng của mình (bước, Oxy, thở, bộ đẩy) và tiếng gần mình. Âm chỉ có trong co-op chưa làm |
| Phép kiểm chép sang được | `test/am-thanh.test.mjs`: "tối đa 24 tiếng", "tiếng dồn" (2 ca), "biến thể", "âm lặp", "âm lượng", "mỗi sự kiện ra đúng tiếng", "nhặt", "bíp Oxy", "phanh", "tàu cập bến", "Driftlife và Scrapmaw", "cảng", "trạm" |
| Web khác GDD | tab AUDIO ASSETS LIST có nhiều âm MVP chưa làm. `SFX_Enemy_Hit`, `SFX_Step` có file mà chưa có trong tab. Theo web cho hai âm này |

**Công thức:** mức cuối = muc x mức thêm theo điều kiện x (thanh nhóm)² x (thanh Tổng)² x 2,37.

**Thứ tự trong một khung (`cap`):** 1. mức âm lượng. 2. nhạc. 3. giọng trong màn thoại. 4. cảng (giọng ngắn). 5. bước chân. 6. Fabricator và tàu. 7. sửa khoang, về trạm. 8. âm lặp (bộ đẩy, Tether, thở, nền, lõi). 9. Driftlife, bíp Oxy, phanh, nhặt (chỉ khi đang bay). 10. tàu cập bến. Tiếng theo sự kiện phát ngay khi sự kiện tới, chỉ khi đang bay (trừ sự kiện của trạm và cảng).

**Ca biên:** đồ mang sẵn lúc ra cửa không tính là nhặt. Bắt được con vật làm nặng Cargo không tính là nhặt. Cả đàn cùng thấy thì mỗi loài cách nhau 0,8 s. Nạp bản lưu khác không kêu sửa khoang. Tạm dừng thì âm lặp của chuyến tắt. Cú bấm đầu lúc âm chưa sẵn sàng (chỉ cần ở web).

### Giọng nói

**Làm gì:** 18 câu trong màn thoại đọc khi chữ hiện, 20 câu ngắn chen vào theo tình huống.

| Mục | Nội dung |
|---|---|
| Luật | `briefs/dot45-giong-vao-game.md`, kịch bản `loi-thoai.md`. Giọng Ngọc Huyền Huy chốt, câu ngắn PROPOSED |
| Mã web | `src/am-thanh/giong.mjs`, `index.mjs` (`cauDangHien`, `capCang`), mã câu trong `src/data/thoai.mjs` |
| Số | `bang-am.csv` (nhóm `giong`) |
| Phải làm | trình đọc một câu một lúc, hàng câu của màn thoại, câu ngắn theo nhóm, thanh Giọng nói |
| Co-op | câu trong màn thoại đọc ở máy đang hiện màn đó. Câu ngắn theo tình huống của chính mình |
| Phép kiểm chép sang được | `test/am-thanh.test.mjs`: "gói giọng", "giọng" (4 ca) |
| Web khác GDD | chưa thấy |

**Ca biên:** bấm qua câu thì im ngay, kể cả đang giải nén. Câu trong cảnh đi trước câu ngắn. Cùng nhóm cách 20 s. Câu "Oxy sắp cạn" cắt được câu ngắn khác. Tikko giục khi tàu Tikko còn một nửa kiên nhẫn, Linh nhắc khi tàu khác còn một phần tư, mỗi tàu một lần. Thanh Giọng nói về 0 thì không đọc và không hạ tiếng khác.

### Nhạc nền

**Làm gì:** nghe nhạc biết đang ở đâu, trạm sống lại tới đâu, nhà ở hướng nào. Có khoảng lặng, không phát đi phát lại một bài.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/am-nhac.md`. Hai bài gốc LOCKED, còn lại PROPOSED |
| Mã web | `src/am-thanh/nhac.mjs` (chọn lớp, khoảng lặng, câu nhấn), `nhac-may.mjs` (tự chơi từ nốt), `nhac-a.mjs` (nốt), `tools/am-thanh/nhac.py` (dựng nhạc) |
| Số | `05_AmThanh/README.md` mục 2, `nhac.mjs` bảng `SO` |
| Phải làm | phát các lớp WAV cùng đồng hồ, máy trạng thái lớp và khoảng lặng, câu nhấn đúng phách. Không cần chuyển phần tự chơi từ nốt |
| Co-op | mỗi máy tự tính theo nhân vật của mình (khu, Oxy, khoảng cách cửa, bị đuổi). Khoang đã sửa lấy từ bản lưu của host |
| Phép kiểm chép sang được | `test/nhac-nen.test.mjs`: cả 7 ca trừ ca cuối (riêng cho web) |
| Web khác GDD | xem bảng dưới |

| Số | Giá trị |
|---|---|
| Mức bài trạm, bài ngoài | 0,6 và 0,35 |
| Lặng sau cửa khí | 5 tới 8 s |
| Nghỉ chủ đề, lặng hẳn, nghỉ trạm | 40 tới 90 s, 20 tới 40 s, 15 tới 30 s |
| Đổi khu mới đổi lớp | sau 3 s |
| Nhạc trở lại khi về gần, lớp Nhà rõ hết | 60 u, 10 u |
| Tầm và thời gian giữ lớp Nguy hiểm | 12 u, 8 s |

**Công thức:** mức lớp Nhà = clamp((60 - d) / 50, 0, 1) mũ 1,5, d là u tới cửa Ember.

**Thứ tự trong một khung:** 1. thanh Nhạc bằng 0 thì dừng và giải phóng. 2. chọn bài (trạm, ngoài, không). 3. đổi bài thì tắt bài cũ, đặt giờ vào bài mới. 4. lọc và âm lượng chung (tạm dừng, thoại, Oxy thấp). 5. câu nhấn. 6. trạm: lớp theo khoang, hết vòng thì nghỉ. 7. ngoài: pha chủ đề, nghỉ, lặng, rồi mức từng lớp.

**Ca biên:** đứng ranh hai khu không nhấp nháy lớp. Đang nguy hiểm không vào đoạn lặng. Hai câu nhấn cùng lúc chỉ phát câu ưu tiên cao. Qua cửa khí có một đoạn không thuộc bài nào, vẫn phải lặng đủ rồi mới vào bài ngoài.

| Web khác GDD (`am-nhac.md`) | Theo bên nào |
|---|---|
| Lớp Đêm (chuông hạ quãng tám) chưa làm | GDD, làm sau |
| Nhạc trở lại khi thấy cửa Cinder chưa làm (mới có đổi khu và về gần nhà) | GDD |
| Ngoài về trạm: GDD nói lớp Nhà nối thẳng thành nhạc trạm, web tắt bài ngoài trong 2 s rồi phát bài trạm từ đầu | GDD nếu làm được gọn, chưa gấp |
| Sửa xong khoang: GDD nói nhạc cụ tự giới thiệu rồi vào dàn, web cho vào dàn cùng lúc câu giới thiệu | GDD |
| Bài Menu, Cinder, Scrapmaw, Cảng chưa có | chờ Huy mở chặng 3 |

## Vẽ cảnh

Cách đặt từng hình lên cảnh nằm ở `dung-canh.md`. Trang này nói phần còn lại: vẽ theo thứ tự nào, ai che ai, sáng tối ra sao, nạp và thả hình thế nào.

Mọi thứ ở đây chỉ là hình. Đổi số nào ở trang này cũng không được làm đổi mô phỏng (LOCKED D-MAP-01). Px trong trang tính ở màn 1080p.

### Thứ tự vẽ một khung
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

### Lớp sâu, sương và nền trời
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

### Bóng rơi xuống lớp dưới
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

### Che khuất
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

### Ánh sáng theo nơi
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

### Đêm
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

### Cỡ hình và viền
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

### Đổi cảnh và nạp hình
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

### Ngân sách bộ nhớ hình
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

### Chưa rõ

| Chỗ | Hỏi ai |
|---|---|
| Bản đồ sáng tốn bao nhiêu mỗi khung trong Unity | Phải đo, chưa ai đo |
| Thân tàu ban đêm cộng 18% có còn đúng ý khi project để Color Space Linear | Art. Bản web trộn trên giá trị sRGB |
| Thời gian mờ của L0 khi che người | Huy, đang TBD trong GDD |
| Bốn người đứng ở bốn phòng Cinder: mỗi máy ẩn phòng khác nhau, có gây hiểu nhầm khi chỉ chỗ cho nhau không | Phải chơi thử co-op |
