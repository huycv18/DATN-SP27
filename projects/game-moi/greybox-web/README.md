# Greybox web The Novent

Bản thử trên trình duyệt, dùng rồi bỏ. Hợp đồng code ở `KIEN-TRUC.md` và `CHOI-MOT-MINH.md`. Số đường bay ở `../ban-giao/greybox-web/greybox-map.json`, số chế độ Chơi ở `../config/chuong-1/`.

## Mở

1. Chạy mục `greybox` trong `.claude/launch.json` ở gốc repo (máy chủ tĩnh, cổng 8797, chỉ nghe máy này).
2. Vào http://127.0.0.1:8797/greybox-web/ bằng Chrome hoặc Edge, để cửa sổ 16:9.

Thêm `?xem=map` để nhìn toàn map và ranh chunk.

## Bản trên Artifact (GD-102)

Lead, 2026-12-23: "luôn cập nhật Artifact luôn nhé". Có bản mới đạt đủ test thì cập nhật ngay, không chờ gom đủ việc. Tech Lead chạy `artifact/cho-ban-dat.mjs` để giữ lại bản đạt gần nhất, bay thử bản gói rồi đưa lên.

Link cố định cho Lead: https://claude.ai/artifact/R1K7Vm1PAUds5wuW1VPutu (riêng tư, slug `c2667d60-8f48-45ae-8f49-822e0c127182`). Tech Lead cập nhật, luôn dùng lại slug này.

1. Sửa `artifact/ban-tin.json`: vừa thêm gì, phần nào chưa xong.
2. Chép `greybox-web`, `tools`, `config`, `ban-giao/greybox-web` sang một thư mục tạm, chạy `test/chay.mjs` ở đó. Rớt thì không đăng.
3. Ở bản chép, chạy `artifact/gom.mjs <thư mục ra>`. Script chỉ lấy file trang cần, đổi đường dẫn, và in ra danh sách file phải đăng, phải xóa.
4. Mở thử thư mục ra bằng một máy chủ tĩnh, rồi đăng bằng `publish_files` với slug trên, `base_version` lấy từ `get_artifact`, kèm `label`.
5. Đăng xong thì chép `da-dang-moi.json` (cạnh thư mục ra) thành `artifact/da-dang.json`.

Mỗi lần đăng, trang đang mở bị tải lại: chuyến bay dở mất, bản lưu ở trạm còn. `artifact/vo.mjs` chỉ có ở bản Artifact, thay các phần bị khung chặn (tải file, `alert`, `?xem=`, `?map=`).

## Hai chế độ

| Chế độ | Vào bằng | Có gì |
|---|---|---|
| Chơi | "Thế giới mới" hoặc "Chơi tiếp" ở màn mở đầu, hoặc `?choi=1` | Trạm, kho, ngày và pha, trang bị, mốc truyện chương 1, lưu trong trình duyệt |
| Bay thử | "Bay thử", hoặc địa chỉ có `?map=` hay `?xem=map` | Bản đo đường bay: không kho, không lưu. Các mục từ "Chọn map" trở xuống là của chế độ này |

## Chế độ Chơi

| Thứ | Cách chạy |
|---|---|
| Một ngày | Sáng, chiều, tối, đêm. Mỗi chuyến tốn một pha. Sáng không bỏ qua được. Ngủ được ở pha tối hoặc đêm. Đi đêm mở từ mốc C1.8, có bảng sinh riêng (GD-098), ghi "số thử" trên màn |
| Trạm | Lưới phòng 3 x 3, phòng của mục tiêu được chọn sẵn. Cửa khí (ô 2 đến 4, bình Oxy, Sẵn sàng là đi), Buồng ngủ đông, Kho, Khoang neo, Xưởng, Liên lạc và Shop, Cảng, Động cơ |
| Giao diện | Màn ở `src/ui/man/`, mô hình và thao tác ở `src/tools/tram.mjs` (`moHinhTram`, `hanhDong`). Xem từng màn với dữ liệu giả ở `xem-ui.html`, cổng kiểm là `window.kiemUi()` trên trang đó. Cargo, Buổi tối, Chuẩn bị bán và Báo cáo phiên cũng vậy, thao tác của chúng nằm cạnh màn (`thaoTac`) |
| Xưởng | Chế từng món hoặc chế N, "Craft Missing" chế luôn phần còn thiếu. Nâng cấp cần cả Tally lẫn vật liệu |
| Shop | Mở khi sửa Khoang liên lạc. Vật tư có giới hạn mỗi ngày. Van tiết lưu mở sau đơn hướng dẫn, mua một lần |
| Cảng | Cần sửa Khoang liên lạc và Cảng, mở ở pha tối, mỗi tối một phiên. Bấm Cảng ra màn Buổi tối, "Chuẩn bị bán", chọn menu rồi "Mở bán": nguyên liệu bị trừ ngay, không dùng hết là mất. Phiên đầu là đơn hướng dẫn của Tikko |
| Trong phiên | E để lấy, đặt, cất, giao, nhận việc. Giữ E để nén chất thải, làm mát, mở khóa neo, làm dịch vụ. R từ chối dịch vụ. Hết phiên có báo cáo |
| Hạng cảng | Tính từ RP, hiện ở trạm và báo cáo. Chưa đổi số tàu mỗi phiên |
| Hết chương | Lắp Động cơ giai đoạn 1 (van, lõi Scrapmaw, vật liệu tinh chế) thì ra màn hết chương. Chơi tiếp được, không có chương 2 |
| Về được | Đồ, mẫu sống, Blueprint vào kho. Buồng ngủ kéo tới Corridor thì người trong đó tỉnh |
| Hết Oxy | Chọn đúng một đơn vị để giữ, phần còn lại mất, buồng về chỗ cũ |
| Bỏ chuyến giữa chừng | Mất đồ trong Cargo, pha vẫn tính. Đóng trang giữa chuyến cũng vậy |
| Bỏ phiên bán giữa chừng | Mất nguyên liệu đã nạp, không có Tally, sang đêm. Đóng trang giữa phiên cũng vậy |
| Cảnh và thoại | Tạo thế giới mới thì có cảnh tỉnh dậy (UI-05), bấm một lần là bỏ qua (lối tắt `?choi=1` không hiện). Thoại truyện (UI-53) phát khi về trạm ở C1.4, C1.8, C1.9 và lần đầu mang về mẫu sống ba sao, game đứng. Câu chữ ở `src/data/thoai.mjs`, chép từ `cot-truyen.md` |
| Cài đặt | UI-51, mở từ menu chính và menu tạm dừng: cỡ giao diện 100% hoặc 125% (phóng chữ và nút), giảm chuyển động (bỏ rung, nháy). Lưu ở khóa `novent.caidat`, tách khỏi bản lưu thế giới |
| Lưu | Tự lưu sau mỗi thao tác ở trạm, lúc xuất phát và lúc kết thúc chuyến. Khóa `novent.choi` trong localStorage. Bản lưu hỏng hoặc khác phiên bản thì màn mở đầu báo lý do, không ghi đè nếu chưa hỏi |

| Phím | Việc ở chế độ Chơi |
|---|---|
| Chuột trái | Dùng trang bị ở ô đang chọn |
| 1 đến 4, con lăn | Đổi ô trang bị |
| E | Nhặt, mở hòm (giữ), bắt bằng tay (giữ), qua cửa (giữ) |
| Tab | Trong chuyến: Cargo, thời gian vẫn chạy (R thả món đang chọn). Ở trạm: Kho |
| J | Sổ tay (ở trạm, hoặc từ menu tạm dừng) |
| M | World Map, cả ở trạm |
| C | Bảng camera (con lăn thành phóng khi bảng đang mở, bấm C để đóng) |
| Esc | Lùi một lớp: màn con, World Map, F8, Cargo. Không có gì đang mở thì tạm dừng |
| Mũi tên, Tab, Enter | Đi và bấm nút trên các màn |

R và phím 1, 2, 3 mở cửa chỉ có ở Bay thử. Công cụ F1 đến F8 vẫn dùng được, đổi số trong F8 có thể làm lệch số theo cấp đồ cho tới chuyến sau.

Đầu bảng F8 có thanh kéo "Khoảng bay tự do ngoài viền (u)" (0 đến 20), dùng được ở cả hai chế độ. Kéo là map đổi ngay, viền trên bản đồ đổi theo, số không giữ qua lần tải lại trang.

## Chọn map

| Địa chỉ | Trong F8 | Ra map |
|---|---|---|
| (không) hoặc `?map=fallback` | Map dự phòng | Map dự phòng, dùng cho buổi thử |
| `?map=cinder` | Station Cinder | Bắt đầu ngay trong Cinder, map ngoài là map dự phòng |
| `?map=seed:7` | Ghép theo seed, nhập số ở ô "Seed ghép map" | Map ghép theo seed 7 |

Nạp map là bắt đầu chuyến mới, chuyến đang dở ghi là `quit`. R làm lại đúng map đang chọn, cửa Cinder đóng lại.

`?seed=` là việc khác: seed của `ctx.rng` (trang trí, ngẫu nhiên trong mô phỏng), **không** đổi bố cục map. Ghép cả hai được: `?map=seed:7&seed=3`.

Station Cinder cũng vào được từ map ngoài: giữ E ở cửa Cinder phía trên map. Ra bằng giữ E ở cửa phía tây.

## Phím

Phím ở Bay thử:

| Phím | Việc |
|---|---|
| W A S D hoặc mũi tên | Bay |
| Chuột | Hướng nhìn |
| Shift | Dash |
| Space (giữ) | Phanh |
| E | Nhặt, khai thác (giữ), về trạm khi đang ở Corridor |
| F (giữ) | Recall Beacon |
| G (giữ) | Dùng bình Oxy |
| M | World Map (thời gian không dừng) |
| B | Đánh dấu "bắt đầu về" (tính lần bấm đầu) |
| R | Làm chuyến mới trên cùng map, đầy Oxy. Chuyến đang dở ghi là `quit` |
| 1, 2, 3 | Trong Cinder: mở cửa D1, D2, D3 (phím 3 giả lập hạ boss). Đang chờ chọn lớp sau F3 thì không mở |
| H | Che màn để hỏi hướng trạm, game đứng lại. Bấm H lần nữa để bay tiếp |
| Esc | Đóng màn che, World Map hoặc bảng công cụ |

## Công cụ (mặc định tắt hết)

| Phím | Công cụ |
|---|---|
| F1 | Ranh chunk và tên |
| F2 | Marker kèm mã, vòng MinSpacing |
| F3 rồi 0, 2, 3, 4 | Bật tắt lớp L0, L2, L3, L4 |
| F4 | Đổi rìa map: mở hay cũ (GD-095), ngay khi đang bay. HUD ghi đang ở rìa nào. Tốc độ bay gần tốc độ dòng cuốn (từ 11 u/s) thì HUD báo có thể vượt rìa. Corridor và tường tàng hình giờ là ô bật tắt trong F8 |
| F5 | Bán kính Beacon và bán kính phát hiện của Driftlife |
| F6 | Thước: bấm hai điểm, ra u và giây ở tốc độ tối đa |
| F7 | Hazard: theo map, bật tất cả, tắt |
| F8 | Bảng công cụ: người thử, tải số đo, map, mọi số, trả về mặc định, xuất số đã đổi |

Đổi số trong F8 có hiệu lực ngay và được ghi vào `paramChanges` của file số đo. Tải lại trang là mọi số về mặc định.

| Chữ cạnh số trong F8 | Nghĩa |
|---|---|
| `LOCKED` | Luật đã khóa trong GDD, không sửa được |
| `luật đã chốt, chỉ xem` | Cờ trong `GreyboxRules` mà code không đọc, không bật tắt được |
| `chỉ xem` | Sửa ở đây không có tác dụng: `GreyboxShape.*.Collides` |
| `chỉnh ở PlayerExtra.BodyRadius` | Bán kính người chỉ chỉnh ở một chỗ |
| `map đọc từ JSON, chỉ xem` | Số con mỗi nhóm Driftlife trên map ghép theo seed. Muốn đổi thì sửa `greybox-map.json` |

## HUD và bản đồ

| Thứ | Hiện gì |
|---|---|
| Thanh Oxy | Nháy và đổi chữ ở 50%, 25%, 10% thay cho tiếng bíp |
| Bấm Dash khi Oxy không đủ | Chữ "Không đủ Oxy để Dash" và khung đỏ quanh thanh Oxy trong 1 giây |
| Nhắc ở cổng và buồng | "Giữ E Vào Station Cinder", "Giữ E Ra ngoài", "Giữ E Móc dây kéo buồng", "E Thả buồng" |
| Đang kéo buồng | Một dòng ghi bay chậm, tốn Oxy, không Dash. Trong Cinder có thêm số buồng đã đưa về B1 |
| Beacon chưa bật, cửa đóng | Chữ báo khi đứng sát |
| Minimap, World Map | Cùng hướng màn chơi. Cỡ, tỷ lệ, độ đục, màu lấy từ `MapDisplay`, `MapDisplayElement`. Chỉ vẽ vật cản từ 3 u ở chỗ đã mở sương. Không có node, Driftlife, hazard, Cache, đường đi. Vẽ cảnh đang đứng, sương mỗi cảnh riêng. Trong Cinder vẽ đủ vách và cửa đang đóng |

Số bình Oxy đầu chuyến chọn trong F8 (0 đến 2, mặc định 0), áp từ chuyến mới.

## Số đo

Mỗi chuyến đã rời Corridor tạo một file `chuyen-<mã>-<số>-v<layoutVersion>-<hash>.json`.

1. F8, nhập mã người thử (T01, T02...). Không ghi tên thật.
2. Chọn cách chơi (`careful` hoặc `greedy`) trước khi bay.
3. Hết chuyến, F8, bấm "Tải chuyến gần nhất" hoặc bấm từng chuyến trong danh sách.
4. File nằm ở thư mục Downloads của trình duyệt. Trang không gửi file đi đâu: chép tay cho gd-qa.

Mỗi lần che hay mở màn bằng H (hoặc Esc) có một mục trong `headingChecks`: `{ tick, t, covered, x, z, scene, homeDirectionDeg }`, thêm `camera` khi góc nhìn khác mặc định. `homeDirectionDeg` là hướng đúng về trạm trên màn: 0 là thẳng lên, 90 sang phải, theo chiều kim đồng hồ (giờ đồng hồ nhân 30). Trong Cinder là hướng về cửa ra. Người quan sát chỉ cần ghi câu trả lời của người thử.

File có `startBottles` (số bình lúc bắt đầu chuyến). Luồng H03 chỉ đẩy nên không ghi vào `hazardHits`.

| Khi có Cinder hoặc map ghép | File ghi gì |
|---|---|
| Rìa mở | `rimMode` (`open`, `wall`, `mixed` khi đổi giữa chừng), `zoneSeconds.Rim` là giây ngoài vùng gốc (không tính vào Gần, Giữa, Xa, Corridor hay quãng trống), `rimMaxDistanceU`, `rimExits` là số lần bị dòng rìa cuốn. `inputs.rim` là rìa lúc bắt đầu, F4 ghi vào `commands` |
| Đổi cảnh | `sceneChanges: [{ t, to }]`, `distanceU` không cộng quãng nhảy |
| Map | `seed` là seed ghép map (null là map dự phòng), `inputs.map` là `{ layout, seed }` (thêm `phase` khi map được rải theo pha) để phát lại |
| Trong Cinder | Không tính vào `zoneSeconds`, `longestEmptySec` và đếm lạc (chỉ đo ở map ngoài) |
| Bấm B trong Cinder, hoặc kết thúc trong Cinder | `returnShortestU` là null |

Danh sách chuyến nằm trong bộ nhớ trang, **tải hết trước khi đóng hoặc tải lại**. Mã, cách chơi và số thứ tự chuyến được nhớ trong trình duyệt. Đổi người thử thì đổi mã và bấm "Đếm lại từ 1".

## Buổi thử (mô tả mục 11)

| Việc | Cách làm |
|---|---|
| Số người, số chuyến | Ít nhất 5 người, mỗi người 5 chuyến trên map dự phòng |
| Chuyến 1 | Làm quen |
| Chuyến 2, 3 | `careful` |
| Chuyến 4, 5 | `greedy` |
| Trong lúc bay | Tắt hết công cụ, không nhắc "chunk" hay "phòng" |
| TH-LOST-1 | Bấm H, hỏi trạm ở hướng nào, ghi câu trả lời, bấm H để bay tiếp. So với `headingChecks` trong file, đạt khi sai không quá 45 độ |

Dựng máy xong nên thử một chuyến, tải file và mở ra xem trước khi mời người vào.

## Cho gd-world

F2, F4, F5, F6, F7 để soát khoảng cách và vị trí. F8 để thử số, "Xuất số đã đổi" ra `so-da-doi-v<layoutVersion>.json`. Muốn giữ số mới thì sửa ở `greybox-map.json`, không sửa trong code.

## Cho gd-qa: chạy test

Chạy từ thư mục `greybox-web` bằng Node, hoặc Node đi kèm VS Code (PowerShell):

```powershell
$env:ELECTRON_RUN_AS_NODE='1'; & "$env:LOCALAPPDATA\Programs\Microsoft VS Code\Code.exe" test/chay.mjs | Out-Host
```

| Tham số | Việc |
|---|---|
| (không) | Cả bộ, mỗi file một tiến trình, hạn 30 giây một file và 60 giây cả bộ |
| `--loc ghep` | Chỉ file có tên chứa chuỗi này |
| `--tu-thu` | Bộ chạy tự kiểm ca đậu, rớt, treo |

`test/cinder.test.mjs` cho bot đi một chuyến: ra khỏi trạm, vào Cinder, mở cửa, kéo buồng, ra, về Corridor, rồi phát lại.

`test/tram.test.mjs` kiểm kho, sửa, Xưởng, pha trong ngày, lưu, Shop, phiên bán, động cơ và màn trạm. `test/choi.test.mjs` cho máy chơi từ thế giới mới tới hết chương 1 bằng phím, chuột và thao tác ở trạm, không đường tắt, rồi chơi lại nửa sau để so kết quả. `test/choi-lai.test.mjs` chơi nửa đầu hai lượt để so. Lượt chơi nằm ở `test/choi-chuong.mjs`. Bot dùng chung ở `test/bot.mjs`.

`test/ghep.test.mjs` chạy ba kịch bản A, B, C trên `test/du-lieu/greybox-map.json`, là bản đóng băng. Đổi map bàn giao thì bản này không tự đổi theo.

Phát lại một chuyến từ file số đo: `phatLai(data, tep)` trong `src/metrics/phat-lai.mjs`, với `data` đúng `layoutHash` ghi trong file.
