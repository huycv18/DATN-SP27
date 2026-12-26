// node so-dang-chay.mjs [chuỗi lọc]: in tham số thật của game ở bước đầu một chuyến. Chép số vào tài liệu bàn giao thì lấy từ đây hoặc từ config/chuong-1, không từ chú thích trong mã.
const w = new URL('../../../greybox-web/', import.meta.url);
const lay = (f) => import(new URL(f, w).href);
const { docJson } = await lay('test/khung.mjs');
const { createWorld } = await lay('src/core/world.mjs');
const G = await lay('src/game/index.mjs');
const data = docJson('../ban-giao/greybox-web/greybox-map.json');
data.MapShape = docJson('../ban-giao/greybox-web/map-dang-a.json');
const { ctx, step } = await createWorld(data, { seed: 1 });
G.choiMoi(ctx, { seed: 1 });
G.xuatPhat(ctx);
step({});
const loc = (process.argv[2] ?? '').toLowerCase();
for (const [k, v] of Object.entries(ctx.params)) if (k.toLowerCase().includes(loc)) console.log(k, v);
process.exit(0);
