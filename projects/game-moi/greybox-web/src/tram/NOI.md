# Nối phần đi lại trong trạm vào game

Dev 5 viết 2026-12-25 cho Tech Lead gộp. Số dòng tính lúc viết, tìm theo đoạn code cho chắc.

| File | Dòng | Sửa gì |
|---|---|---|
| `src/core/world.mjs` | 13 | Thêm `'tram'` vào cuối `MODULE_ORDER`. `phuc-vu.mjs` và `main.mjs` tự theo |
| `src/core/world.mjs` | 19 | `station: (name) => name === 'tram'` |
| `src/core/world.mjs` | 17 | `trip: (name) => name !== 'trade' && name !== 'tram'` |
| `test/nen.test.mjs` | 1038, 1042 | Danh sách module và danh sách chạy khi đi chuyến, thêm hoặc loại `'tram'` |
| `anh/bang-anh.json`, `pictures` | cạnh 4614 | `"tram:che-hong": "ui/tranh/tram-che-hong.webp"`, `"tram:che-da-sua": "ui/tranh/tram-che-da-sua.webp"` |
| `anh/bang-anh.json`, `images` và `use` | | Gộp `anh/tam-concept/E/khai-bao-NPC.json` |
| `src/render/render.mjs` | 955, trước nhánh cảng | Nhánh vẽ trạm ở dưới |
| `src/tools/index.mjs` | 205, 209 | Đang đi thì không dừng game, không dựng màn |
| `src/tools/index.mjs` | 422, cạnh `capNhatCang` | Gọi HUD mỗi khung |
| `src/tools/index.mjs` | cạnh các `ctx.events.on` | Nghe hai sự kiện |

`src/render/render.mjs`:

```js
if (ctx.game?.where === 'station' && ctx.tram && coTranh()) {
  drawTram(g, ctx, view, { mo: ctx.render.tramMo, dat });   // dat: cùng hàm đang truyền cho drawPort
  drawOverlays(view);
  return;
}
```

`src/tools/index.mjs`. `coTranh` lấy từ `src/tram/ve.mjs`, `capNhatTram` từ `src/tram/hud.mjs`:

```js
const dangDi = () => trang.man?.loai === 'tram' && !!ctx.tram && coTranh();
// capNhatDung: thêm && !dangDi() vào vế trang.man !== null
// veLop: if (m && !dangDi()) lop.mo(...); else if (trang.banDoMo) ...; else lop.dong();
// viec.ve: sau khi có trang.man thì ctx.render.tramMo = trang.man?.loai === 'tram' ? trang.man.mo : null;
// trong lớp phủ: if (dangDi()) { capNhatTram(ctx, trang.man.mo, lamChung); return; }
ctx.events.on('tram:mo', ({ id }) => lamChung.moPhong(id));
ctx.events.on('tram:noi', ({ id }) => { /* chưa có thoại, xem dưới */ });
```

Giữ `trang.man.loai === 'tram'` lúc đi bộ thì phím J, Tab, M, Esc và `chi-dan.mjs` chạy như cũ, không phải sửa.
Hai chỗ dễ sai:

- `ctx.tram` chỉ có sau bước đầu ở trạm. Lần đầu vào trạm mà `paused` đang bật thì bước đó không chạy. Nhớ bỏ dừng khi `where === 'station'`, đủ tranh, màn là `'tram'` mà `ctx.tram` chưa có.
- `coTranh()` lần gọi đầu mới bắt đầu tải bốn tranh. Tải xong phải gọi lại `viec.ve()`, không thì màn bấm chọn cũ còn nằm trên.

## Hàm

| Hàm | File | Làm gì |
|---|---|---|
| `init`, `step` | `index.mjs` | Module như `trade`. Ghi `ctx.tram`: `x, z, faceX, faceZ, vx, vz, cam, phong, tro, prompt, duong, dich` |
| `toiPhong(ctx, id)` | `index.mjs` | Tự đi tới phòng. Bot dùng hàm này. Bấm chuột đã xử trong `step` qua `input.fire` |
| `coTranh()` | `ve.mjs` | Thiếu tranh thì dùng màn bấm chọn cũ |
| `drawTram(g, ctx, view, { mo, dat })` | `ve.mjs` | Vẽ cả cảnh, có nội suy theo `view.time` |
| `capNhatTram(ctx, mo, lam)` | `hud.mjs` | Đầu trang và thẻ mục tiêu. Khung nào không gọi thì tự ẩn |

`mo` là mô hình của `moTram`. Sự kiện `tram:mo { id }` phát khi bấm E, hoặc khi bước qua hành lang vào cảng đã sửa. `id` là mã phòng của `moPhong`.
Chỗ đứng khi vào trạm: sau `trip:end` ở Cửa khí, sau `trade:start` ở hành lang cảng, còn lại ở Buồng ngủ đông.
Cỡ khung đọc `Camera.Size` trong `ctx.params`, không có thì 5,7. Không theo cỡ người chơi chỉnh, giống cảng.

Art đổi mặt nạ, `khoang.json` hay `tram-che.json` thì chạy lại `src/tram/sinh-du-lieu.mjs`.

## Chưa chốt

- Nói chuyện với Ingrid, Linh: mới phát `tram:noi`. Chưa có câu thoại lặp lại nào trong `thoai.mjs`, cần gd-story.
- Chỗ đứng của Ingrid (600, 318) và Linh (1207, 738) do Dev 5 chọn, GDD chỉ ghi tên phòng.
- Trong tranh, lòng cảng chỉ nối với hành lang bằng một dải cao 2 px nên không đi vào được. Ngoài giờ bán, qua vạch chỉ hiện lý do của `kiemMoPhien`. Brief muốn "vẫn vào được, máy tắt" thì phải mở màn cảng không có phiên.
- Ở cỡ 5,7 tranh to hơn màn, nên dải nút và thẻ mục tiêu có lúc che phòng ở mép trên. U1.3 viết "không che phòng nào" cho cỡ 6,5.
- `src/tram/index.mjs` lấy tốc độ ở `StationMovement.MoveSpeed`, đúng số cảng đang dùng.
