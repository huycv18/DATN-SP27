# Greybox web: kiến trúc và chia việc cho 4 Dev

Người giữ: Tech Lead. Ngày: 2026-12-23. Nhãn: PROPOSED, Dev được phản biện trước khi viết code.
Luật và số lấy từ GDD, file này chỉ nói cách dựng. Nội dung, màu khối, phím, công cụ, file số đo: `ban-giao/greybox-web/mo-ta-greybox-web.md`. Số và tọa độ: `ban-giao/greybox-web/greybox-map.json`. Hai file đó do gd-world giữ, Dev chỉ đọc.

## Mục tiêu

Bản bay thử trên trình duyệt để trả lời: map có dễ lạc không, lối đi và khoảng cách có vừa không, chuyến có nhịp không. Đồ thử, không chuyển code sang Unity. Thứ mang sang Unity là file JSON.

| Mốc | Dựng gì | Xong khi |
|---|---|---|
| 1 | Vành đai ngoài theo map dự phòng 12 x 8 chunk | Bay hết một chuyến, xuất được số đo |
| 2 | Station Cinder | Đi hết C1 đến C7, mở D1, D2 bằng nút giả lập |
| 3 | Ghép map theo seed từ 16 chunk | Cùng seed ra cùng map, map đạt luật kiểm |

Mốc 1 đến 3 không làm: art, âm thanh, combat, AI, kinh tế, cảng, co-op, lưu game. Từ 2026-12-23 Lead mở thêm phần chơi một mình, hợp đồng ở [CHOI-MOT-MINH.md](CHOI-MOT-MINH.md).

## Chọn kỹ thuật

| Việc | Chọn | Vì sao |
|---|---|---|
| Vẽ | Canvas 2D | Camera orthographic cố định góc, khối phẳng. Đủ dùng và không phải tải thư viện |
| Code | ES module `.mjs`, không bước build | Máy không cài node hay npm |
| Mô phỏng | Bước cố định 1/50 giây, tách khỏi vẽ | Cùng input ra cùng kết quả, test được không cần trình duyệt |
| Ngẫu nhiên | Một RNG có seed trong `ctx.rng`. Cấm `Math.random` trong mô phỏng | Mốc 3 cần cùng seed ra cùng map |
| Chạy script | `ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" <script>` trong Git Bash | Cách phòng đang dùng |

## Tọa độ và chiếu

- Mặt phẳng chơi là XZ, đơn vị u. GDD viết (x, y) mặt bằng thì y là Z. Gốc map: x = 0 ở cửa khí, z = 0 ở rìa nam. Gốc chunk ở góc x, z nhỏ nhất.
- Màn 1920 x 1080, size 5, tâm nhìn C, vật cao h: `sx = 960 + ((x - Cx) - (z - Cz)) * 76.4`, `sy = 540 - ((x - Cx) + (z - Cz)) * 54 - h * 76.4`.
- Phím theo màn hình rồi xoay sang XZ: W (0.707, 0.707), S (-0.707, -0.707), D (0.707, -0.707), A (-0.707, 0.707).
- Thứ tự vẽ trong một lớp: x + z nhỏ hơn vẽ sau.
- Parallax: `màn = chiếu((P - A) - f * (C - A))`, P là vị trí vật, A là tâm chunk chứa vật, f là hệ số của lớp. L1 có f = 1. Nhân thẳng C với f thì vật nền ở xa gốc map bị lệch chỗ.
- Màn ra XZ, chỉ đúng với h = 0: `dX = (dx/76.4 - dy/54)/2`, `dZ = (-dy/54 - dx/76.4)/2`.
- Góc: độ, 0 là +X, 90 là +Z, dương là quay từ +X sang +Z.
- Không dùng `ctx.filter` trong vòng vẽ. Dev 1 đo được trung vị 33 ms mỗi khung. Nhòe, sương, bão hòa tính sẵn vào sprite.

## Hợp đồng giữa các module (bản 3, khớp mô tả GD-088)

- Mỗi phần có `src/<phần>/index.mjs`, xuất `init(ctx)` và `step(ctx, dt)`. `init` được async. Mô phỏng và số đo không đụng DOM, không tự `fetch`, không dùng `Math.random` hay `Date.now`.
- Dev 1 cấp `createWorld(data, { seed })` trả về `{ ctx, step(input) }`. Trình duyệt và bộ test dùng chung hàm này.
- Thứ tự `init`: params, map, hazard, player, metrics. Phần vẽ và công cụ khởi động sau.
- Chỉ chủ của một nhánh được ghi vào nhánh đó. Muốn đổi nhánh của người khác thì phát sự kiện.

| Nhánh `ctx` | Chủ | Nội dung |
|---|---|---|
| `tick, seed, rng` | Dev 1 | Số bước, seed, `rng.fork(key)`. Mỗi phần dùng luồng riêng |
| `input` | Dev 1 | `moveX, moveZ, aimX, aimZ, aimActive`. Vừa bấm, giữ tới khi một bước đọc: `dash, interact`. Đang giữ: `brake, interactHeld, recallHeld, useOxygenHeld`. Phím theo mô tả mục 4. Phím công cụ và World Map do Dev 4 tự nghe, không vào mô phỏng |
| `camera` | Dev 1 | `x, z, size, toScreen(x, z, h), toWorld(sx, sy)` |
| `render` | Dev 1 | Số đo vẽ, `addOverlay(fn)` cho Dev 4 vẽ đè |
| `player` | Dev 2 | `x, z, vx, vz, faceX, faceZ, forceX, forceZ, radius, oxygen, oxygenMax, mode, dashing, dashCooldown, invulnerable, stunTime, bottles, hold { type, progress, targetId }, prompt` |
| `trip` | Dev 2 | `state` (`ready, flying, extracted, failed, quit`), `steps, time, exitKind` (`corridor, beacon, oxygen, quit`)`, beaconsFound, cachesUsed, nodesDone, cargoKg` |
| `map` | Dev 3 | `id, layoutVersion, layoutHash, seed, spawn, bounds, corridor, zones[], chunks[], solids[], markers[], nodes[], creatures[], beacons[], caches[], landmarks[], doors[]`. Tọa độ map, không phải tọa độ chunk |
| `hazards` | Dev 3 | `id, type, phase, shape, x, z, startX, startZ, endX, endZ, vx, vz, radius, width, pushMode` (`hit, flow`)`, pushX, pushZ, oxyLoss, stunTime, hitKey` |
| `metrics, debug, params` | Dev 4 | Số đo, công tắc, số thử. Tên khóa là `Bảng.Trường` như trong `greybox-map.json`. Giá trị `null` thì lấy ở `TempValues` |
| `events` | Dev 1 | `emit(name, data), on(name, fn)` |

Vật rắn: `{ id, shape: "circle", x, z, r, h, kind }` hoặc `{ id, shape: "box", x, z, w, d, rotDeg, h, kind }`, tâm là x, z.

| Sự kiện | Ai phát | Dữ liệu |
|---|---|---|
| `map:request`, `map:loaded` | Dev 4, Dev 3 | `{ layout, seed }`, `{ id, hash }` |
| `door:open` | Dev 4, Dev 2 (kích nguồn ở trụ) | `{ id, by }`. `by: 'socket'` là vừa kích ở trụ, game ghi vào bản lưu |
| `trip:start`, `trip:end`, `trip:reset` | Dev 2, Dev 2, Dev 4 | `{}`, `{ state, exitKind }`, `{}` |
| `player:teleport` | Dev 4 | `{ x, z }` |
| `player:dash`, `player:collide` | Dev 2 | `{}`, `{ solidId }`, chỉ phát lúc bắt đầu chạm |
| `hazard:hit` | Dev 3 | `{ id, type, hitKey, oxyLoss, pushX, pushZ, pushTime, stunTime }`. Dev 2 áp vào người chơi |
| `oxygen:warning`, `oxygen:restore` | Dev 2 | `{ level }`, `{ id, amount, source }` |
| `recall:start, recall:cancel, recall:done`, `beacon:found` | Dev 2 | `{ beaconId, reason }`. Dev 3 ghi `known` khi nghe `beacon:found` |
| `node:done` | Dev 2 | `{ nodeId }` |
| `zone:enter`, `corridor:enter`, `corridor:exit` | Dev 2 | `{ id }` |
| `map:open`, `map:close`, `tester:mark`, `params:changed` | Dev 4 | `{}`, `{}`, `{ kind }`, `{ key, from, to }` |

Thứ tự mỗi bước:

1. Input.
2. Cập nhật pha và vị trí hazard.
3. Vận tốc, di chuyển, va chạm. Ra quá tầm hủy thì hủy thao tác đang giữ.
4. Cộng tiến độ giữ. Đủ thời gian thì xong ngay ở bước này. Xác nhận trong Corridor cũng xử ở đây.
5. Đã thoát ở bước 4 thì kết thúc chuyến, bỏ qua bước 6 và 7.
6. Xét trúng hazard. Trúng thì hủy thao tác chưa giữ đủ.
7. Trừ Oxy: hao nền, Dash, hazard. Oxy bằng 0 là thất bại.
8. Số đo.

Luật GDM chốt ngày 2026-12-23 (`log-gdm-tu-quyet.md` từ số 128, nhãn PROPOSED, số để trong `params`):

| Luật | Cách làm |
|---|---|
| Giữ đủ và trúng đòn cùng bước | Tính là xong, đòn xử sau |
| Xác nhận trong Corridor đúng lúc Oxy về 0 | Đã thoát. Từ lúc xác nhận không hao Oxy, không nhận sát thương |
| Dash | Oxy phải lớn hơn chi phí, còn đúng 4 thì không Dash. Hồi 1.2 giây tính từ đầu cú Dash |
| H01 trúng | Một cú hất: cộng 4 u/s ra xa tâm mảnh trôi, rồi giảm tốc 12 u/s2. Không đẩy tiếp khi còn chạm |
| H03 đẩy | Luồng liên tục khi còn đứng trong đó, mặc định 4 u/s theo `Start` tới `End`: bay ngược còn 2, bay xuôi 10. Giữ mức 6 để so sánh |
| Miễn sát thương của Dash | Chặn mất Oxy, cú hất H01 và Choáng H02. Không chặn luồng H03 |
| Bình Oxy | Đầu chuyến 0 bình, chỉnh được 0 đến 2. Giữ G 1.5 giây, hủy khi trúng đòn, thả phím hoặc Dash. Hồi 40, tổng hồi cả chuyến không quá 25% dung lượng. Oxy đầy thì không dùng được |
| Nút về trạm | Chỉ hiện sau khi đã rời Corridor một lần, vì điểm xuất phát nằm sát Corridor. Chỉ dùng cho greybox, không mang sang Unity (P-GDM-11, log 138) |
| Minimap, World Map | Cùng hướng với màn hình. Vẽ vật cản lớn, Corridor, lối vào Cinder, vị trí mình, Beacon đã phát hiện. Mở ra không dừng game |
| Bóng | Cỡ, độ đậm, độ nhòe theo `do-sau-thi-giac.md` 4.3 |
| H03 và thao tác giữ | Không tính là trúng đòn, không hủy Recall. Bị đẩy quá 2.5 u thì hủy theo khoảng cách |
| Choáng | Chặn bay, Phanh, Dash, dùng trang bị, nhặt đồ, mọi thao tác giữ. Vẫn trôi theo đà với giảm tốc 12 u/s2 như khi buông phím, vẫn xoay ngắm, ping, hao Oxy |
| Cảnh báo Oxy | 50%: một tiếng khi vừa chạm ngưỡng. 25%: lặp mỗi 1.5 giây. 10%: lặp mỗi 0.7 giây. Greybox không có âm thanh nên thay bằng nháy trên HUD |

## Điểm đã chốt cho Dev

| Việc | Cách làm |
|---|---|
| Khai thác giả lập | Có làm. Dev 3 cấp `nodes[]` từ `SpawnSample` và `NodeInteraction`, Dev 2 xử lý giữ E. Bộ đếm kg làm cuối cùng: đầy 30 kg thì không lấy thêm, không có kinh tế |
| Trang trí L0, L2 đến L4 | Dev 1 tự sinh theo seed từ `LayerCoverage` và `LandmarkDecor`. Không va chạm |
| Driftlife | Dev 3 cấp `creatures[]`, Dev 1 vẽ khối đứng yên. Không đuổi, không đánh |
| Bám camera khi chơi đơn | SmoothDamp 0.25 giây, vùng chết 1 u, giống co-op |
| Bóng | Lệch 0.16 x d theo (+X, -Z) như `ky-thuat.md` 2.6, để trong `params` |
| Hazard | Pha là hàm của số bước và `PhaseOffset`, không dùng ngẫu nhiên. H01 hết đường thì hiện lại ở đầu |
| Gốc máy chủ tĩnh | `projects/game-moi/`, để đọc được cả `ban-giao/`. Cổng 8797 |
| Đường kiểm thử ghép | Map và số đóng băng trong `test/du-lieu/`, không vỡ khi GD-088 đổi số |

## Chia việc và quyền sửa file

Đường dẫn tính từ `projects/game-moi/greybox-web/`. Không ai sửa file của người khác. Cần đổi thì nhắn chủ file, đổi hợp đồng thì nhắn Tech Lead.

| Dev | Phần | File được sửa | Đọc trong GDD |
|---|---|---|---|
| Dev 1 | Nền: vòng lặp, input, camera, vẽ L1 và hazard, 5 lớp sâu và bóng, máy chủ tĩnh | `index.html`, `src/main.mjs`, `src/core/`, `src/render/`, `phuc-vu.mjs`, `test/nen.test.mjs`, mục `greybox` trong `.claude/launch.json` | `ky-thuat.md` 2.6, 2.8. `do-sau-thi-giac.md`. `nguoi-choi.md` 2.7, 2.7b |
| Dev 2 | Bay, Dash, Phanh, va chạm, Oxy, Corridor, Recall, khai thác giả lập, kết thúc chuyến | `src/player/`, `test/player.test.mjs` | `nguoi-choi.md` 2.1 đến 2.3, 2.10, 3, 6. `map.md` 2.5, 3.7 |
| Dev 3 | Nạp JSON, dựng map, hazard. Cinder ở mốc 2 | `src/map/`, `src/hazard/`, `data/`, `test/map.test.mjs` | `map.md` 2.1, 2.3, 2.4, 2.9, 2.10.1, 3, 6.3 đến 6.5 |
| Dev 4 | HUD, minimap, công cụ trên màn, chỉnh số, số đo và xuất JSON, bộ chạy test, kiểm thử ghép | `src/tools/`, `src/metrics/`, `src/params/`, `test/chay.mjs`, `test/khung.mjs`, `test/du-lieu/`, `test/ghep.test.mjs`, `test/so-do.test.mjs`, `README.md` | `map.md` 8, 2.12. `nguoi-choi.md` 2.2 (cảnh báo Oxy). `ux-ui.md` 2.6 |

Mọi Dev dùng thẳng `greybox-map.json`, không chép tọa độ hay số vào code. Test cần dữ liệu cố định thì dùng bản đóng băng trong `test/du-lieu/`.

## Nguồn và giá trị tạm (GDM xác nhận 2026-12-23)

- Nguồn: `gdd/` và `config/` trong thư mục làm việc. Commit `a1c5a4f` còn luật cũ "đòn trúng đúng khung Recall hoàn tất thì hủy Recall", không theo dòng đó. Tra thêm `config/chuong-1/ResourceNode.csv`, `ThamSoDon.csv`, `SpawnEntry.csv`, `config/DecisionRegister.csv`, `config/FieldRegistry.csv`. Khi GD-088 xong, đọc `mo-ta-greybox-web.md` và `greybox-map.json` trước.
- Không lấy số từ `tools/prototype/bay.html` và `demo-gameplay/`, có thể đã cũ.
- Không đọc `book/`, wiki, codex. Các bản đó viết trước gói 22/12, còn luật đã bỏ.
- Trạm Ember chỉ là khối vỏ ngoài, cửa khí tại (0, 36), không dựng bên trong.
- Không đổi luật LOCKED: chỉ L1 có gameplay, bay trên mặt XZ, người chơi không nhận ra ranh chunk, hazard luôn có lối né.

Dev không tự quyết các mục sau, chỉ dùng giá trị tạm trong JSON và để chỉnh được khi chạy:

| Mục | Mã |
|---|---|
| Bề rộng Recovery Corridor, cách xác nhận về trạm, số cột map | TBD-07 |
| Mật độ, bảng ban đêm | TBD-08, TBD-C1-02 |
| Sát thương và nhịp hazard | TBD-09 |
| Gia tốc, hãm, trượt tường, Dash | TBD-03 |
| Số Oxygen Cache và lượng hồi | TBD-05 |
| Parallax, bóng, tương phản | TBD-MAP-01 |

## Luật chung

- Thứ tự nguồn khi lệch nhau: lời Lead, `config/DecisionRegister.csv`, `gdd/he-thong/`, rồi tới file này.
- Số có nhãn PROTOTYPE hoặc PROPOSED: được dùng, để trong `params`. TBD: dùng giá trị tạm do GD-088 ghi, không tự đặt luật.
- Không sửa GDD, `config/`, `ban-giao/`, Google Sheet, backlog. Thấy GDD sai hay thiếu thì báo Tech Lead.
- 4 phiên dùng chung một thư mục trên nhánh `claude-g15`. Không commit, không push, không đổi nhánh, không stash. Tech Lead commit.
- Dùng đường dẫn tương đối trong Git Bash sau `cd "$(git rev-parse --show-toplevel)/projects/game-moi"`, vì thư mục "Tài liệu" có hai bản khác bảng mã.
- Không tải thư viện hay công cụ.

## Hai giai đoạn

| Giai đoạn | Làm gì | Bắt đầu khi |
|---|---|---|
| A. Chuẩn bị | Đọc GDD phần mình, soát hợp đồng, lập danh sách việc, nêu chỗ thiếu. Không viết code | Ngay |
| B. Dựng mốc 1 | Viết code theo thứ tự ở mục dưới | Từ 2026-12-23, Lead giao Tech Lead làm |
| C. Mốc 2 và 3 | Cinder và map ghép theo seed | Từ 2026-12-23, Lead mở |
| D. Chơi một mình | Camera chỉnh góc, rồi trang bị, Driftlife, trạm, Giờ giao thương, Scrapmaw. Xem [CHOI-MOT-MINH.md](CHOI-MOT-MINH.md) | Từ 2026-12-23, Lead mở |

## Mốc 1: thứ tự làm và nghiệm thu

1. Dev 1 làm trước `src/core/` (events, rng, vòng bước, `createWorld`) rồi mới tới phần vẽ. `createWorld` nhận danh sách module qua tham số, để test chạy được khi phần khác chưa có.
2. Dev 2, 3, 4 không chờ Dev 1. Viết module của mình và test với `ctx` giả đúng hợp đồng.
3. Mỗi Dev báo xong khi test riêng đạt. Tech Lead ghép, mở trên trình duyệt, giao sửa.
4. Chỉ Dev 1 và Tech Lead chạy máy chủ ở cổng 8797.

Đạt mốc 1 khi đủ 9 việc ở mô tả mục 10, cộng ba điều sau:

- Cùng đoạn phím ghi sẵn, chạy hai lần ra cùng kết quả, bật hay tắt lớp sâu cũng vậy.
- Quãng và thời gian bay thẳng khớp bảng quãng ở mô tả mục 6.1, sai tối đa 5%.
- Cả bộ test chạy dưới 60 giây.

File số đo dùng đúng tên trường ở mô tả mục 7, thêm `params` và `inputs` để phát lại được chuyến. Người thử dùng mã, không ghi tên thật. File tải về máy, không gửi đi đâu.

## Gắn ảnh thử (Lead yêu cầu 2026-12-23)

Lead: "Cứ dựng trên web đi, sau tôi sẽ gen ảnh và thử nhìn". Dev 1 giữ, làm sau khi mốc 1 bay thử xong. Quy cách file, cỡ, điểm neo, ánh sáng: `../ban-giao/art/quy-cach-nap-hinh.md` (GD-094). Mục này chỉ nói cách code.

- Ảnh ở `greybox-web/anh/`, khai trong `anh/bang-anh.json`. Không có file bảng, thiếu ảnh hoặc ảnh hỏng thì vẽ khối như cũ, chỉ ghi một dòng console.
- Phím F9 đổi giữa khối, ảnh, và ảnh kèm viền collider để soi lệch.
- Ảnh chỉ thay hình. Va chạm, tầm, vị trí luôn theo JSON. Có ảnh hay không thì kết quả mô phỏng giống hệt.
- Nạp hết ảnh trước khi vẽ. Nhòe, sương, giảm sáng, bão hòa của lớp sâu nướng một lần theo `LayerVisualProfile`, như `bakeVariant` đang làm. Đổi số trong F8 thì nướng lại.

```json
{
  "images": {
    "ENV-07_a": { "type": "sprite", "file": "ENV-07_a.png", "pxPerU": 216, "anchorUp": 310, "base": { "r": 2 } },
    "ENV-03_a": { "type": "block", "top": "ENV-03_top_a.png", "side": "ENV-03_side_a.png", "pxPerU": 216 },
    "ENV-17_a": { "type": "floor", "file": "ENV-17_floor_a.png", "pxPerU": 216 },
    "ENV-04_left_a": { "type": "trim", "edge": "left", "file": "ENV-04_left_a.png", "pxPerU": 216, "anchorUp": 180, "base": { "len": 2 } }
  },
  "use": { "Asteroid": ["ENV-07_a"], "Wreck": ["ENV-03_a"], "corridor": ["ENV-17_a"], "Wreck:trim": ["ENV-04_left_a"] },
  "trimSpacing": 3
}
```

| Trường | Nghĩa |
|---|---|
| `use` | Khóa vật sang danh sách hình. Tìm theo thứ tự: mã riêng (`G-X01:V9`), loại, rồi mới tới khối. Loại: `Wreck`, `Asteroid`, `Hull`, `Shatterline`, `H01`, `H02`, `H03`, mã nội dung (`SLV-102`, `DL-G01`), `player`, `beacon`, `cache`, `cinder`, `corridor`, `L0`, `L2`, `L3`, `L4`, `sky` |
| Nhiều hình một khóa | Chọn bằng hàm băm mã vật. Không gọi `ctx.rng`, để không làm lệch mô phỏng |
| `anchorUp` | px từ mép dưới ảnh lên tâm chân đế. Theo bề ngang, tâm luôn ở giữa ảnh |
| `base` | Chân đế của hình theo u. Tỉ lệ phóng là `r` của vật chia `base.r`. Hộp thì lấy tỉ lệ nhỏ hơn trong hai cạnh |
| `state` | Không bắt buộc: `used`, `done`, `on`. Không có hình cho trạng thái đó thì dùng hình thường |

Khóa và trạng thái code đang nhận thêm (Dev 1, 2026-12-23): `Door`, `CinderWall`, `CinderProp` là khối, `LM-AIRLOCK` là sàn bến. `state`: Cache dùng `used`, node đã lấy dùng `done`, Beacon đã biết dùng `on`. `sky`: 1 px file là 1 px màn, bỏ qua `pxPerU`. H02, H03: texture nằm dưới, hình trạng thái vẫn vẽ đè.

**Chỉ dẫn người mới (2026-12-24, `demo-d4.md`).** Chữ ở `src/data/chi-dan.mjs`, bước và điều kiện ở `src/tools/chi-dan.mjs` (hàm thuần, đọc ctx), thanh chữ và vòng sáng ở `src/ui/chi-dan.mjs`. Bước đã học lưu ở `ctx.game.flags.daHoc`. Tắt ở Cài đặt, mục Gợi ý cho người mới. Chuyến đầu của mọi lượt chơi mới dùng `SEED_DAU` (`src/game/index.mjs`), đổi bộ ghép map thì chạy `tools/do-seed-dau.mjs` để dò lại.

**Hình Demo web (2026-12-24).** Art khai ở `anh/khai-bao-D1.json` và `anh/tam-concept/<nhóm>/khai-bao-<nhóm>.json`. `tools/gop-anh.mjs` gộp thành `anh/bang-anh.json`, đừng sửa tay file này. Khóa thêm cho map có hình dáng:

| Khóa | Dùng cho |
|---|---|
| `keel`, `cluster`, `bank`, `rim`, `plug` | Nhóm vật của gd-world: The Keel, cụm mốc, bờ đặc, đá viền, vật bịt ngách. Tìm sau mã riêng, trước `Wreck` và `Asteroid` |
| `keel:floor`, `keel:roof` | Sàn lòng tàu và nóc che, loại `floor`. Nóc mờ đi khi người ở trong |
| `roof:decal` | Chi tiết dán trên nóc thân tàu, loại `floor`, rải theo băm mã khối |
| `corridor:buoy`, `pocket:NG-1` tới `NG-10` | Phao hai mép hành lang, dấu hiệu cạnh miệng ngách đang mở |
| `H02:end`, `H03:0` tới `H03:315` | Hai đầu cáp, miệng ống theo hướng thổi, bước 45 độ |
| `Shatterline:cluster` | Cụm 12 u, xếp nối đuôi dọc dải |
| `L2:outer_belt_near`, `_mid`, `_far` | Bộ nền của từng khu, L3 và L0 dùng chung. Hình có `asIs` không qua bộ lọc màu của lớp |
| Điểm khai thác, `state` `n1`, `n2` | Còn dưới 67% và dưới 34% độ bền |
| `room:C1` tới `room:C7`, loại `room` | Ảnh nền và lớp che của phòng Cinder. `at` là điểm trên map, `anchor` là px của điểm đó, `foot` và `h` để xếp trước sau, `shared` và `show` chọn bản vách chung, `door` là cánh cửa lúc đóng. Luật ở `src/render/phong.mjs` |
| `BS-1`, `BS-1:NEO-N`, `-S`, `-E`, `CINDER:CORE` | Scrapmaw theo pha, neo còn, rạn, vỡ, lõi phòng. Có hình `BS-1` thì bỏ nứt, cáp, vỏ lõi vẽ bằng khối |
| `PORT-*` | Màn cảng: máy, quầy, ô cất, làm mát, khay, tàu (`doc` là nằm dọc), khung dock (`len`, `phai`, `phai_truoc`, `xuong`), sàn, vách |
| `pictures` (ngoài `images`) | Tranh khoang `KH05:broken`, chân dung `ingrid:vui`, tranh `tram:hong`, `tram:da-sua`, `map:nen`, cho các màn giao diện |
| `khoang` (ngoài `images`) | Vùng bấm của từng khoang trên tranh trạm, px của khung 1920 x 1080 |
| `icons` (ngoài `images`) | Icon theo mã món, nạp ở `src/ui/hinh-vat.mjs`. Màn tra theo tên hiển thị, đồ rơi và thẻ đơn ở cảng tra theo mã |
| `hold:TOL-601` tới `hold:TOL-606` | Dụng cụ trên tay, hình gốc quay sang trái. Tia, tia lửa, mảnh văng ở `src/render/dung-cu.mjs` |
| Driftlife, `state` `attack`, `attack2` | Chỉ hiện lúc báo trước. `attack2` là đòn vùng (Arc Eel phóng điện), chưa có hình thì dùng `alert` |

`formula` trong bảng lấy từ `anh/cong-thuc-than.json`. Có `formula.hull` thì hộp loại `Wreck`, `cluster`, `bank`, `keel` vẽ thành thân tàu vỡ (`src/render/than.mjs`): gờ vát, viền mực, đường ghép tấm, đầu gãy. Vật va chạm vẫn là hộp cũ. Các vật trang trí ở trên không va chạm, thiếu hình thì không vẽ gì.

Driftlife lúc chơi (Dev 1, 2026-12-23), chỉ nhận `sprite`:

| Khóa | Dùng cho |
|---|---|
| Mã con (`cr.id`), rồi loài `DL-G01`, `DL-G02`, `DL-G04`, `DL-G05` | Từng con |
| Mã con, rồi `BS-1` | Thân Scrapmaw |
| Mã con, rồi `BS-1:anchor` | Neo của Scrapmaw, không lấy hình thân |

| Điểm | Cách vẽ |
|---|---|
| `state` | Theo trạng thái con vật: `drift`, `alert`, `flee`, `attack`, `stasis`, `dead`, `p1`, `p2`, `transition`. Không có hình cho trạng thái đó thì dùng hình thường. Chưa có hoạt ảnh |
| Cỡ và điểm neo | `base.r` chia theo bán kính con vật. Tâm chân đế đặt ở độ cao bay 0,25 u như khối, riêng neo đặt ở mặt tầng chơi |
| Hướng nhìn | Không lật ngang. Dấu chỉ hướng vẫn vẽ đè |
| Đè lên hình | Vòng đỏ lúc ra đòn, tên, thanh HP, dấu trạng thái. Hào quang ban đêm ở dưới như với khối |

Hình của L2, L3, L4 được lật ngang theo hàm băm mã mảnh, L0 thì không. Sàn bến (`LM-AIRLOCK`) không lấy hình chung của L2.

Một khóa có thể trỏ cả `sprite` lẫn `block`. Vật tròn chỉ lấy hình `sprite`, vật hộp ưu tiên `block`. Cần vậy vì G-M05 có ba khối `Asteroid` hình hộp.

Cách vẽ kiểu `block`: camera orthographic nên mỗi mặt hộp hiện thành hình bình hành, khớp đúng một phép affine. Dùng `createPattern` với `setTransform` cho mặt trên và hai mặt bên thấy được, lặp theo u. Mặt bên neo ở mép trên, cắt phía dưới. Nhân sáng 1, 0,82 (trái), 0,56 (phải). Vật tròn khai kiểu `block` thì bỏ qua, vẽ khối cũ. Khoét lỗ khi che người và thứ tự vẽ giữ nguyên.

Mỗi khối lệch điểm bắt đầu của texture, để 104 khối không lặp giống nhau (Art Lead yêu cầu, GDM duyệt 2026-12-23). Mặt trên lệch theo cả hai chiều, mỗi mặt bên chỉ lệch theo chiều ngang. Lệch theo nấc 0,5 u, lấy từ hàm băm mã khối, không gọi `ctx.rng`. Cùng một khối luôn ra cùng một kiểu, qua mọi lần tải trang.

Cách vẽ kiểu `trim` (GDM đưa vào đợt 1): `edge` là `left` (mặt -X), `right` (mặt -Z) hoặc `corner` (góc -X -Z). Điểm neo nằm trên mép trên của khối, giữa đoạn dài `base.len`, với `corner` là đúng đỉnh góc. Mỗi khối tối đa một mảnh (2026-12-23, theo `object-nen-va-map.md` mục 4.4), mép, vị trí và kiểu lấy từ hàm băm mã vật. Không thò quá đầu mép. Khai danh sách rỗng cho một khối (`"AN-EMBER:V1:trim": []`) thì khối đó không gắn mảnh nào, hai khối của Ember đang khai như vậy. Mép ngắn hơn `base.len` thì bỏ. Khối có `rotDeg` khác 0 thì bỏ. Vẽ ngay sau khối của nó, trong cùng lượt sắp thứ tự và cùng lỗ khoét khi che người. Thiếu mảnh thì khối vẫn vẽ bình thường.

Nghiệm thu: ca thiếu bảng, thiếu file, ảnh hỏng, vật xoay lệch lưới, F9 đủ ba kiểu, dấu vết mô phỏng giống nhau khi có và không có ảnh, thời gian vẽ trước và sau.

## Mốc 2 và mốc 3 (Lead mở 2026-12-23)

Lead: "Oke dựng greybox cho các đủ các map luôn nhé". Phạm vi: Station Cinder (mô tả 6.3) và map ghép theo seed từ đủ 18 chunk (mô tả 8, 8.1). Dữ liệu đã được gd-qa chấm ĐẠT ở `LayoutHash bf62a66f`. Nghiệm thu theo mô tả mục 10, phần Mốc 2 và Mốc 3.

### Chọn map

`map:request` nhận `{ layout, seed }`:

| `layout` | Ra map | `map.seed` |
|---|---|---|
| `fallback` | Map dự phòng | null |
| `seed` | Ghép theo `seed`, rải nội dung theo 8.1 | Số seed. Quá 40 lần thử thì dùng map dự phòng, `map.usedFallback = true` |
| `cinder` | Vào thẳng Station Cinder để thử, map ngoài là map dự phòng | null |

`map:loaded` vẫn nghĩa là bắt đầu chuyến mới. R làm lại đúng map đang chọn, từ cảnh bắt đầu của map đó: cửa đóng lại, buồng về chỗ cũ.

### Đổi cảnh giữa chuyến

Vào ra Cinder **không** phát `map:loaded`, vì chuyến vẫn đang chạy.

1. Dev 2 xử giữ E ở `map.portals[]`. Đủ giây thì phát `scene:request { to }`.
2. Dev 3 đổi `ctx.map` sang cảnh kia rồi phát `scene:changed { from, to, x, z, facingDeg }` ngay trong lệnh đó.
3. Dev 2 đặt người vào `x, z`, vận tốc và lực ngoài bằng 0, hủy thao tác giữ. Giữ nguyên Oxy, kg, bình, chuyến. Hazard dựng lại danh sách theo cảnh mới, số bước vẫn chạy tiếp. Camera nhảy theo. Số đo không cộng quãng nhảy.

Dev 3 giữ cả hai cảnh trong bộ nhớ. Ra ngoài thì node đã lấy, Cache đã dùng, Beacon đã thấy vẫn như cũ.

| Nhánh thêm | Chủ | Nội dung |
|---|---|---|
| `map.scene` | Dev 3 | `wake` hoặc `cinder` |
| `map.portals[]` | Dev 3 | `{ id, to, minX, maxX, minZ, maxZ, holdSeconds }`, xét theo tâm người |
| `map.doors[]` | Dev 3 | `{ id, shape, x, z, w, d, rotDeg, h, open, testKey, socket }`. `socket: { x, z }` là trụ cắm nguồn, chỉ D1 có. `mo`: số giây từ lúc kích nguồn, chưa kích thì không có. Cửa đóng là vật rắn. Nghe `door:open` |
| `map.beacons[].active` | Dev 3 | Map ngoài luôn true. Trong Cinder theo `ActiveWhen`. Chưa bật thì không phát hiện được, không Recall được |
| `map.props[]` | Dev 3 | `{ id, type, zoneId, x, z, collides }`. Vật có va chạm thì có thêm một vật rắn trong `solids[]`, `kind` là `CinderProp`. Vách là `CinderWall` |
| `ctx.tow` | Dev 2 | `{ attachedId, pods: [{ id, x, z, delivered }] }`, lấy vị trí đầu từ `props` loại `TowPod` |
| `player.hold.type`, `player.prompt.type` | Dev 2 | Thêm `portal`, `tow`, `release`, `socket` |

| Điểm | Cách làm |
|---|---|
| Trong Cinder | `corridor` là null. `zones[]` là C1 đến C7, phải xét cả x và z. Không có sao, L0, L3, L4. Sàn là mặt phẳng ở L2, nhận bóng |
| Thứ tự phím E | Đang kéo thì E luôn là thả. Còn lại: Corridor, cổng, buồng, Cache, node |
| Buồng | Không va chạm (`Collides` là false trong dữ liệu). Dây không co giãn: xa quá 3 u thì buồng bị kéo thẳng về phía người cho còn đúng 3 u |
| Đòn trúng đúng bước qua cổng | Vẫn trừ Oxy và Choáng, bỏ lực đẩy (Tech Lead chốt 2026-12-23) |
| Trúng đòn khi đang kéo | Không tuột dây. Chỉ dừng khi bấm E lần nữa hoặc Ngạt (`nguoi-choi.md` 2.5, GDM xác nhận 2026-12-23) |
| Minimap, World Map | Vẽ cảnh đang đứng. Sương mỗi cảnh riêng, sang cảnh khác rồi về vẫn còn |

### Ghép theo seed

- `src/map/ghep.mjs`, hàm thuần, không đọc file, không đụng `ctx`: `ghepBoCuc(data, seed)` trả `{ cells, attempts, beaconMarkerIds }` hoặc null, `raiNoiDung(data, boCuc, seed)` trả `{ hazardIds, caches, samples }`. Kết quả cùng dạng với `fallbackLayout`, đưa vào `buildMap` đang có.
- Không import từ `tools/`. Test thì được: so từng ô với `ghep()` trong `../tools/kiem-greybox.mjs` trên 1000 seed.
- RNG là mulberry32 của mô tả mục 8, không dùng `ctx.rng`, để Unity ra cùng map với cùng seed.
- Khoảng cách 8 u từ hazard tới Beacon đo tới mép vùng gây hại hoặc đẩy, không đo tới tâm.

### Chia việc

| Dev | Làm gì | File |
|---|---|---|
| Dev 3 | `ghep.mjs`, cảnh Cinder, cửa, Beacon bật tắt, cổng, đổi cảnh, hazard theo cảnh | `src/map/`, `src/hazard/`, `test/map.test.mjs`, `test/ghep-seed.test.mjs` |
| Dev 2 | Giữ E ở cổng, đặt người khi đổi cảnh, cửa đóng chặn đường, kéo buồng, dải theo x và z | `src/player/`, `test/player.test.mjs`, `test/keo-buong.test.mjs` |
| Dev 4 | Ô chọn map và ô nhập seed, phím 1 2 3 mở cửa (tắt khi F3 đang chờ chọn lớp), HUD cổng và buồng, bản đồ và sương theo cảnh, số đo thêm `sceneChanges: [{ t, to }]`, địa chỉ `?map=cinder` và `?map=seed:7`, làm mới bản đóng băng trong `test/du-lieu/`, test ghép đi hết một chuyến có vào Cinder | File đang giữ, thêm `test/cinder.test.mjs` |
| Dev 1 | Vẽ Cinder: sàn, vách, cửa, vật đặt sẵn, buồng và dây. Camera nhảy khi `scene:changed`. Làm sau phần còn lại của mốc 1 và phần gắn ảnh | File đang giữ |

Dev 2, 3, 4 làm ngay, song song, viết test với `ctx` giả đúng bảng trên. Mốc 1 vẫn phải đạt đủ test sau mỗi lần sửa. Cần đổi hợp đồng thì nhắn Tech Lead, không tự đổi.

### Cổng kiểm rải nội dung (Tech Lead)

Khi `ghep.mjs` xong, thêm vào `tools/kiem-greybox.mjs`: chạy 1000 seed, mọi map đủ 3 chunk bật hazard, chunk Thưởng luôn có hazard, không hazard nào cách mép Beacon dưới 8 u, p50 node và nhóm Driftlife lệch mô tả 8.1 không quá 1. Phải bắt được lỗi L16 trong `qa/GD-088-greybox-web.md`.

## Rìa map mở (GD-095, Lead duyệt thử 2026-12-23)

**Luật bản 4 (Lead, 2026-12-23):** "map thì nên rộng hơn vùng chơi chút khi người đi tới viền thì bị cuốn vào chứ ko đi ra được". Tới viền là bị cuốn hẳn vào trong map. Không còn vùng bay tự do.

Lead: "Duyệt, thử ngay". Luật và số: `../briefs/dot18-ria-map-mo.md` và JSON của gd-world. Mục này chỉ nói cách code. Làm ngay sau camera chỉnh góc, trước đợt A của [CHOI-MOT-MINH.md](CHOI-MOT-MINH.md).

| Thứ | Chủ | Cách làm |
|---|---|---|
| `src/map/ria.mjs` | Dev 3 | `lucRia(ctx, dt)` trả `{ x, z }` theo u/s cho bước này, tính cả lúc giảm dần sau khi tắt. Dev 2 gọi đúng một lần mỗi bước, trước khi dời người. `xoaRia(ctx)` xóa trạng thái cuốn và đặt lại b. Chỉ file này biết tên trường của JSON |
| `ctx.rimFlow` | Dev 3 | Trạng thái cuốn: `{ active, x, z, speed }`, `x, z` là hướng dài 1. Người khác chỉ đọc. Phải tất định, không dùng `ctx.rng` hay giờ thật |
| `map.rim` | Dev 3 | `{ mode, bounds }`. `mode`: `open` hoặc `wall`. JSON có dữ liệu rìa thì mặc định `open`, không có thì `wall`, nên bản đóng băng trong test chạy như cũ |
| `map.bounds` | Dev 3 | Biên cứng theo `mode`. `open`: `BaseArea` nới thêm `HardLimitDistance` về bắc, nam, tây, phía đông là mép ngoài của Rạn vụn. Chỉ để chặn lỗi, bay thật không chạm tới. Vật chắn vô hình của rìa cũ bỏ hết. Cinder luôn là `wall` |
| Đẩy người | Dev 2 | Lực rìa là phần riêng, cộng với luồng H03 và cú đẩy rồi mới qua trần 12 u/s. Không gộp vào `state.flow`, vì luồng đó tắt dần theo `Deceleration` 12, còn rìa tự giảm theo 72. Không trừ Oxy, không tính trúng đòn, Dash không chặn. Gọi `xoaRia` khi về trạm, dịch chuyển, đổi cảnh, chuyến mới, về rìa cũ |
| Đổi khi đang bay | Dev 4 | Phím F4. Lớp hiện Corridor và tường tàng hình bỏ phím F4, chỉ còn ô bật tắt trong bảng F8. Phát `rim:set { mode }`, ghi vào `commands` để phát lại đúng. HUD ghi rõ đang ở rìa nào. Số đo thêm `rimMode` và số giây ở ngoài rìa |
| Đổi về `wall` lúc đang ở ngoài | Dev 2 | Đặt người vào điểm trống gần nhất trong map, vận tốc bằng 0 |
| Minimap, World Map | Dev 4 | Theo mô tả của gd-world |
| Hình | Dev 1 | Vệt mảnh vụn chảy về map quanh viền theo `FlowStreak`, lúc `ctx.rimFlow.active` thì chảy theo hướng của nó và dày theo `speed`. Mảnh nền thưa dần theo `DebrisCoverage`. Rải L0, L2, L3, L4 ra ngoài rìa đủ để camera mặc định không thấy mép |
| Mảnh L2 nhỏ và rời | Dev 1 | `object-nen-va-map.md` mục 4.6. Áp cho cả bản khối. Độ phủ giữ nguyên |

### Map có hình dáng (map.md 2.14, 2026-12-24)

- `tools/dung-map-dang-a.mjs` đọc hình của gd-world (`ban-giao/art/map-dang-a.json`, `sim/dang-a.json`) rồi sinh `ban-giao/greybox-web/map-dang-a.json`. Nó khoét Bụng Tàu, chèn khối cho bờ đặc kín, đặt đá chắn giữa hai nhánh gần nhau, rồi đo. Nguồn đổi thì chạy lại, không sửa tay file sinh ra.
- Web nạp file đó vào `ctx.data.MapShape`. Có `MapShape` thì `src/map/dang.mjs` dựng map, không có thì vẫn là map chữ nhật (bản đóng băng trong test).
- `map.rim.vien` là đường gấp khúc của vùng gốc. Khi có nó, `base` và `edge` chỉ còn là khung bao. Cần biết trong hay ngoài, cách viền bao xa thì gọi `veGoc`, `veVien`, `sauTrongGoc` ở `ria.mjs`, đừng so với `base` hay `edge`.
- Bay thử mặc định và map dự phòng là map ví dụ. `map:request { layout: 'seed', seed }` ghép bằng `src/map/ghep-dang.mjs`, luật ở `mo-ta-greybox-web.md` mục 8.4, cổng là `tools/kiem-map-dang-a.mjs`.
- Khu tại một điểm: `khuTai(map, x, z)` ở `vien.mjs`, dùng chung cho cả ba loại map.
- Phím F4 không đổi rìa được trên map này, vì không có bản rìa tường.

### Khoảng bay tự do ngoài viền

Lead, 2026-12-23: "Cho map rộng ra thêm". Ngoài `BaseArea` có một dải bay bình thường, hết dải mới bị cuốn. Kiểu cuốn giữ nguyên.

- Viền cuốn E = `BaseArea` nới thêm `CalmWidth` ở bắc, nam, tây. Phía đông không nới, vẫn là Rạn vụn. Mọi bước tính dưới đây xét theo E thay cho `BaseArea`: ghi b, bật cuốn, kẹp T, độ sâu.
- Biên cứng = E nới thêm `HardLimitDistance`.
- `CalmWidth` đọc từ `ctx.params['OpenRim.CalmWidth']`, mặc định lấy trong JSON. Bảng F8 có thanh kéo 0 đến 20 u, đổi là có tác dụng ngay, không phải nạp lại map. Đang đứng ngoài E mới thì bị cuốn vào như thường.
- Dev 3 xuất `map.rim.edge` là E hiện tại và cập nhật khi số đổi. Dev 1 vẽ vệt chảy từ `edge`, Dev 4 vẽ viền minimap theo `edge`. Mảnh nền vẫn tính khoảng cách từ `BaseArea`.
- Recovery Corridor, nơi rải đồ và sinh vật không đổi: dải tự do là chỗ trống để bay.

Số của gd-world, nằm ở `MapBounds.OpenRim` (JSON `LayoutVersion` 4). Không viết cứng số nào trong code:

| Trường | Giá trị |
|---|---|
| `Enabled` | true. Là `mode` lúc mở trang, F4 đổi trong lúc chạy, không ghi ngược vào dữ liệu |
| `BaseArea` | [-6, 0] tới [240, 96] |
| `CalmWidth` | 8 u, khoảng bay tự do ngoài viền |
| `PushSpeed`, `RampTime` | 12 u/s, lên đủ lực trong 0,5 giây |
| `TargetDepth`, `ReleaseDepth` | Nhắm vào sâu 3 u, tới 2 u thì tắt |
| `ReleaseDeceleration` | 72 u/s mỗi giây |
| `SideRatio`, `SideDeadZone` | 0,9 và 0,2 u, kéo ngang về đúng khe vừa ra |
| `InputFactor` | 0,5. Lúc `ctx.rimFlow.active`, Dev 2 nhân `moveX`, `moveZ` với `map.rim.inputFactor`. Dash giữ nguyên. Thiếu thì ở 7,5 và 8 u/s có lượt kẹt ở khe hẹp |
| `HardLimitDistance` | 8 u, biên cứng chỉ để chặn lỗi |
| `Shatterline`, `DecorMargin` | [240, -48] tới [248, 144], mảnh nền phủ 48 u. Đủ cho cả lúc kéo `CalmWidth` lên 20 (20 + 8 + tầm nhìn khoảng 11 u) |

Mỗi bước, p là tâm người, b là chỗ vừa bước ra:

1. p trong `BaseArea` thì ghi b = p, kể cả khi đang bị cuốn.
2. p ra ngoài `BaseArea` mà chưa bị cuốn: bật cuốn, t = 0, v0 = tốc độ dòng còn dư. b giữ nguyên.
3. Đang cuốn: T = b kẹp vào `BaseArea` thu nhỏ `TargetDepth` ở tây, nam, bắc (đông không thu). n = (T - b) chuẩn hóa. e = p - b, L là phần của e vuông góc với n. k = SideRatio x min(1, |L| / SideDeadZone), |L| = 0 thì k = 0. Hướng = n x sqrt(1 - k²) - (L / |L|) x k. Tốc độ = max(v0, PushSpeed x min(1, t / RampTime)).
4. Độ sâu = min(x - xMin, z - zMin, zMax - z). Tới `ReleaseDepth` thì tắt, tốc độ giảm `ReleaseDeceleration` mỗi giây tới 0, giữ hướng cuối.

- Không hủy thao tác giữ, không tính trúng đòn, không trừ Oxy.
- Bảng F8 đẩy tốc độ bay lên gần `PushSpeed` thì có thể thắng dòng cuốn: HUD phải báo, biên cứng vẫn chặn.

Trong lúc chuyển, JSON giữ song song trường cũ (`FlowFullDistance`, `MaxPushSpeed`, `PushDirection`, `PushCurve`, `FlowStreak.SpeedMultiplier`). Code đọc hết trường mới rồi thì báo gd-world xóa. Không đọc trường cũ nữa.

Cổng K12 tính ca xấu nhất (giữ phím ra ngoài, Dash ngay khi hồi xong, mọi thời điểm chạm viền): xa nhất phải dưới `HardLimitDistance`, bị đưa vào trong tối đa 2 giây.

## Hình nền và viền (Art Lead yêu cầu, GDM chuyển 2026-12-23)

Dev 1 làm sau rìa mở, cùng lúc gắn ba hình thử.

| Việc | Cách làm |
|---|---|
| Khối đã có hình | Bỏ các đường viền đen ở cạnh bên trong. Khối chưa có hình giữ như cũ |
| Viền ngoài 2 px của L1 | Giữ, bật tắt được để Lead so. F9 thành bốn kiểu: khối, ảnh có viền, ảnh không viền, ảnh kèm viền va chạm. Mặc định ảnh có viền, theo `VisualDepth.csv` |
| Khối L2, L3, L4 chưa có hình | Đổi từ xám nâu sang họ chàm trong `art/projects/the-novent/style-guide.md` mục 3: xác và đá `#364272`, `#4E5A8A`, nền `#121236`, `#121E42`. Trần độ sáng, sương và bão hòa từng lớp giữ nguyên theo `LayerVisualProfile` |
| Phải còn đúng | Khối L1 tách rõ khỏi nền ở cả ba khu, bóng người vẫn đọc được trên L2 |

### Biến thể texture theo ô (Art Lead yêu cầu 2026-12-23)

Lead xem ba hình thử: "Được, xác tàu vỡ hơn". Dev 1 làm cùng mục trên, sau rìa mở.

```json
"ENV-03_a": { "type": "block", "top": "ENV-03_top_a.png", "side": "ENV-03_side_a.png", "pxPerU": 216,
  "cells": [ { "top": "ENV-03_top_b.png", "side": "ENV-03_side_b.png", "weight": 25 },
             { "top": "ENV-03_top_c.png", "side": "ENV-03_side_c.png", "weight": 15 } ] }
```

- `weight` là phần trăm số ô, phần còn lại là hình gốc a. Không có `cells` thì vẽ như cũ. Một biến thể có thể thiếu `top` hoặc `side`, mặt thiếu thì dùng a.
- Ô là một lần lặp của texture (4 u) sau khi đã lệch theo mã khối. Chọn bằng hash của mã khối, mặt và số thứ tự ô, nên lần nào cũng ra như nhau. Mặt gắn theo khối, không theo màn, để xoay camera không đổi hình.
- Tô cả mặt bằng a trước, rồi tô đè riêng các ô b, c đã cắt theo mặt, phủ tối một lần sau cùng. Làm vậy thì không hở khe giữa các ô.
- Đo thời gian vẽ trước và sau.

## Khựng lúc vào chuyến (đo 2026-12-24)

Bấm "Sẵn sàng" xong máy tính khoảng 1 giây rồi mới vào bãi vỡ, lần đầu sau khi mở trang khoảng 1,4 giây. Lúc đó khung `che` của `ui/lop.mjs` hiện "Đang mở cửa khí", mô phỏng dừng và bấm lặp không có tác dụng.

| Phần | ms |
|---|---|
| Dựng map theo seed (`xuatPhat`) | 350 tới 400 |
| Khung đầu: rải lớp sâu (`mapCache` trong `render.mjs`) | 275 tới 460 |
| Khung đầu: hình vật rắn (`sceneItems`) | 135 tới 180 |
| Khung đầu: nướng ảnh lớp sâu (`visiblePieces`) | 70 tới 250 |

Khung che chỉ giấu thời gian chờ, chưa rút ngắn. Ra khỏi Cinder còn 36 ms (trước 440) vì `render.mjs` nhớ đồ vẽ theo từng map.
