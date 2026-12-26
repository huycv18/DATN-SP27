# Nền tảng (Tech Lead)

## Vòng mô phỏng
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

## Sự kiện
**Làm gì:** các hệ thống báo cho nhau mà không gọi thẳng nhau.
| Mục | Nội dung |
|---|---|
| Mã web | `core/events.mjs` |
| Phép kiểm chép sang được | `nen.test.mjs`: "events: đúng thứ tự đăng ký...". |
| Phải làm | Một kênh sự kiện có kiểu rõ ràng, phát từ bản chụp danh sách nghe, một hàm nghe hỏng không chặn hàm sau. Sự kiện chính cần có: bắt đầu và kết chuyến, đổi cảnh, mất Oxy, bắt được Driftlife, vỡ node, mở cửa, hạ Scrapmaw, mở và đóng phiên bán, đổi dữ liệu trạm |
| Co-op | Kênh sự kiện chỉ trong một máy. Việc nào các máy khác phải thấy thì đi qua mạng, rồi mỗi máy tự phát sự kiện của mình |
| Web khác GDD | Không |

**Ca biên:** bản web phát đồng bộ, hàm nghe chạy theo thứ tự đăng ký, và có chỗ phải dựa vào thứ tự đó: camera chỉ nhảy sau khi người chơi đã đổi chỗ. Ở Unity làm bằng hai bước rõ ràng, đừng dựa vào thứ tự đăng ký.

## Camera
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

## Số ngẫu nhiên và seed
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

## Vòng một ngày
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

## Lưu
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

## Phiên chơi và co-op
**Làm gì:** một tới bốn người, bản đầu hai người. Máy tạo thế giới là host.
| Mục | Nội dung |
|---|---|
| Luật | `ky-thuat.md` 2.2, 2.2b, 2.3 |
| Mã web | Không có. Bản web chỉ chơi một mình, nên **mọi thứ co-op chưa được chơi thử** |
| Phải làm | Đường gửi yêu cầu từ máy khách tới host kèm mã giao dịch. Slot 1 tới 4 gắn ID nền tảng. Người chơi qua mạng: máy của người đó nắm vị trí, máy khác nội suy. Xuất phát: mọi người Ready, khóa seed, so mã hash map |
| Co-op | Bảng ai nắm trạng thái nào ở `ky-thuat.md` luật 10 |
| Web khác GDD | Không so được |
