#!/usr/bin/env node
// Hiệu ứng bản web vẽ bằng mã, Art không có hình (GD-141): ra ban-giao/unity/hieu-ung-ve-bang-ma.csv, mỗi hiệu ứng một dòng.
//   node projects/game-moi/tools/xuat-hieu-ung.mjs [file ra]
// Phần lớn chạy bằng config/chuong-1/VfxProfile.csv: mỗi dòng bảng đó là một lớp, ở đây gom các lớp của cùng một sự kiện. Số lấy thẳng từ CSV.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { docCsv } from '../greybox-web/src/data/chuong-1.mjs';

const GAME = resolve(fileURLToPath(new URL('../', import.meta.url)));
const SRC = join(GAME, 'greybox-web/src');

/** Khi nào phát, đọc từ chỗ gọi trong mã. Sự kiện nào của VfxProfile thiếu ở đây thì script dừng. */
const KHI = {
  'gear:shot': 'mỗi phát bắn. Miss là không trúng, Flesh, Metal, Rock là trúng con vật, kim loại, đá',
  'gear:empty': 'vừa hết đạn', 'gear:immune': 'bắn vào mục tiêu không chịu tác dụng',
  'beam:hold': 'Plasma Tether đang giữ con vật. Firm là đang giữ chắc, Slip là đang tuột', 'beam:captured': 'bắt được bằng Plasma Tether', 'beam:escaped': 'con vật thoát khỏi dây',
  'hand:captured': 'bắt con vật bằng tay', 'creature:struck': 'phát bắn trúng con vật: hình dừng một nhịp',
  'mine:start': 'bắt đầu khoan hay cắt một node', 'mine:hold': 'đang khoan hay cắt', 'mine:hit': 'mỗi nhịp dụng cụ gây hư hại cho node',
  'stasis:hold': 'con vật đang tê liệt', 'stasis:end': 'hết tê liệt',
  'door:open': 'dùng Bộ kích nguồn mở cửa có trụ', 'socket:hold': 'đang giữ phím cắm Bộ kích nguồn',
  'player:jet': 'đang bay có giữ phím hướng. Dài gấp 2 khi đang tăng tốc, 2,8 khi Dash. Tắt dần trong 0,2 giây sau khi thả phím', 'player:thrust': 'đang giữ phanh và còn nhanh hơn 0,8 u/s', 'player:dash': 'bắt đầu Dash',
  'dash:ghost': 'lúc bắt đầu Dash và 0,09 giây sau, hình là chính người chơi nhuộm một màu', 'player:hit': 'trúng đòn có mất Oxy và không đang miễn hại. Heavy khi mất từ 15 Oxy', 'player:leak': '1,2 giây sau khi trúng đòn',
  'oxy:fog': 'mỗi hơi thở khi Oxy từ 25% trở xuống, 1,8 giây một hơi, nhanh dần tới 0,9 giây khi còn 10%. Quay lưng thì không vẽ', 'oxy:breath': 'cùng nhịp với oxy:fog', 'oxy:vent': 'cùng nhịp với oxy:fog, hai bên vai, quay lưng vẫn vẽ',
  'oxy:gain': 'vừa được cộng Oxy', 'oxy:hold': 'đang giữ phím dùng bình Oxy hay Oxygen Cache',
  'item:pickup': 'nhặt được món, bay vòng vào ba lô', 'item:drop': 'thả món khỏi túi',
  'node:glint': 'node chưa khai thác trong khoảng 11 u quanh người, mỗi node 2,5 tới 4 giây một lần',
  'beacon:ping': 'Recall Beacon đang bật ở gần, 2,4 giây một lần', 'beacon:found': 'vừa tìm thấy Recall Beacon', 'recall:hold': 'đang giữ phím ở Recall Beacon', 'recall:cancel': 'bỏ dở lúc đang giữ ở Recall Beacon',
  'airlock:vent': 'vừa qua cửa khí, từ hai trụ cửa', 'machine:on': 'vừa sửa xong một khoang', 'room:repaired': 'vừa sửa xong một khoang, sóng sáng lan trên sàn', 'room:wall': 'sóng sáng chạm từng mép vách, lan 5 u mỗi giây từ máy ra',
  'ship:retro': 'tàu đang vào dock, 0,12 giây một lần', 'ship:docked': 'tàu vừa cập dock', 'ship:leave': 'tàu vừa rời dock', 'light:spark': 'đèn hỏng chập',
  'creature:telegraph': 'Driftlife hay Scrapmaw đang báo đòn, hạt tụ về thân', 'creature:mark': 'đang báo đòn, vạch trên sàn đầy dần tới lúc ra đòn', 'creature:strike': 'vừa ra đòn', 'creature:discharge': 'vừa ra đòn hình tròn, 6 tia tỏa quanh thân', 'creature:active': 'đang trong lúc gây đòn', 'creature:slash': 'đang quét đòn hình nón', 'creature:recover': 'đòn vừa xong',
  'creature:wound': 'HP vừa xuống dưới 70% hoặc 30%', 'creature:bleed': 'HP dưới 30%', 'creature:died': 'con vật chết', 'creature:bump': 'con vật lao trúng vật cản',
  'boss:deflect': 'bắn vào Scrapmaw lúc còn giáp', 'boss:hurt': 'neo hay lõi Scrapmaw mất máu', 'boss:crack': 'neo Scrapmaw nứt', 'boss:break': 'một neo vỡ', 'boss:regrow': 'neo mọc lại', 'boss:recoil': 'Scrapmaw khựng vì phóng điện', 'boss:phase': 'Scrapmaw đổi pha', 'boss:roar': 'Scrapmaw đang chuyển pha', 'boss:open': 'lõi vừa lộ', 'boss:exposed': 'lõi đang lộ', 'boss:beat': 'lõi đang lộ, đập nhanh dần trước khi khép', 'boss:close': 'lõi vừa khép', 'boss:death': 'Scrapmaw chết',
};
const DANG = {
  Spark: 'tia lửa đầu dày đuôi nhọn', Shard: 'vụn năm cạnh xoay', Glint: 'sao bốn cánh bừng rồi tắt', Crystal: 'mảnh tinh thể xoay', Puff: 'cụm khí hay bụi ba thùy', Ring: 'vòng dội đứt đoạn', Ghost: 'bóng mờ của người', Drop: 'giọt tròn đuôi nhọn', Rim: 'viền sáng quanh ba lô', Fog: 'mảng mờ trên kính', Blast: 'chớp phụt ba lưỡi', Wave: 'vòng lan trên sàn', Plate: 'mảnh vỏ sắt lật', Piece: 'khúc xúc tu cắt từ hình Scrapmaw', Claw: 'ba ngón ngàm lóe',
  Bullet: 'vệt đạn', Helix: 'hai sợi xoắn', Dart: 'kim có vệt', Beam: 'vạch nối có đốt sáng', Cut: 'vết cắt nguội dần', CutArc: 'vết cắt cong', Hex: 'vòng lục giác', Jet: 'luồng khí đẩy', Mark: 'vạch trên sàn', Bolt: 'tia điện', Fork: 'tia điện có nhánh', Arc: 'hồ quang giữa hai kẹp', Pulse: 'sóng sáng chạy dọc', Item: 'hình món bay vào ba lô', Orb: 'khối sáng bị hút về nòng', Lash: 'dây phóng ra rồi thu về',
  Shake: 'rung màn hình', Hold: 'hình dừng một nhịp',
};

// Hiệu ứng vẽ thẳng, VfxProfile không có. Số chép từ mã ở cột FileMa.
const NGOAI = [
  ['Tia điện giữa hai cọc (H02)', '', 'đang bật: hai sợi có nhánh. Báo trước: một sợi mảnh chập chờn', 'tia điện gãy khúc, đổi dáng 14 lần mỗi giây', '1 tới 2 sợi, mỗi u dài 2,2 khúc', 'suốt pha', 'thân #FFE65A, lõi trắng, quầng #FFD63C 35%', 'dày 0,075 u, quầng 0,17 u, lệch tới mép vùng trúng', '', 'render/hazard.mjs', 'Quầng trên sàn rộng đúng bằng vùng trúng'],
  ['Luồng khí xì (H03)', '', 'đang thổi. Báo trước: 5 vòng khí nhỏ ở miệng ống', 'vệt khí thuôn chạy theo hướng thổi, nền khí ba lớp nhạt dần', '0,7 vệt mỗi u vuông của luồng', 'suốt pha', '#CDEBFF, đậm 30% và 55%', 'vệt dài 0,7 và 1,8 u, rộng 0,05 và 0,075 u', '7', 'render/hazard.mjs', 'Mép vùng bị đẩy luôn có nét mảnh để đọc được'],
  ['Vệt báo mảnh trôi (H01)', '', '1,5 giây trước khi mảnh tới', 'vòng tròn trên sàn dọc đường mảnh sẽ đi', 'mỗi 0,25 giây đường đi một vòng', '1,5', 'cam #FF8C28, 11% tới 32%', 'bằng 0,3 tới 0,75 bán kính mảnh', 'theo mảnh', 'render/hazard.mjs', 'Kèm mũi tên ở mép màn khi mảnh ở ngoài khung'],
  ['Vùng báo đòn trên sàn', '', 'Driftlife hay Scrapmaw báo đòn và ra đòn', 'mảng màu và viền đúng hình vùng trúng', '1', 'suốt pha', 'đỏ #FF3B30 cho đòn tròn và nón xa hơn 3 u, còn lại cam #FFB020. Báo trước 18 tới 32%, ra đòn 33 tới 50%', 'viền 3 px đứt lúc báo, 5 px liền lúc ra đòn', '', 'render/song.mjs', 'Vạch đầy dần nằm ở creature:mark'],
  ['Node vỡ', '', 'khai thác xong một node', 'hình node cắt thành mảnh ghép khít rồi bung ra', '6 tới 9 mảnh, 8 tới 12 vụn', '4', 'màu của chính hình node, mép gãy tím than', 'bằng hình node, còn 0,7 lúc tan', 'bung 0,6 tới 1,4 u trong 0,3 giây, rồi trôi 0,1 tới 0,2', 'render/vo-node.mjs', 'Số ở ThamSoDon.csv, bảng NodeBreakVisual'],
  ['Bụi không gian', '', 'luôn có khi ở ngoài trạm', 'chấm tròn trôi rất chậm, dạt ra khi người bay qua trong 1,8 u', 'một hạt mỗi ô 3,5 x 3,5 u', 'luôn có', 'màu bụi theo SpaceMood.csv, 14 tới 42%', '1,2 tới 2,4 px', 'lắc quanh chỗ 1,5 u', 'render/troi.mjs', 'Bật Giảm chuyển động thì đứng yên'],
  ['Vòi đẩy giữ thăng bằng', '', 'đứng yên ngoài không gian, 2 tới 4 giây một lần', 'bốn cụm khí nhỏ dần nhạt', '4', '0,4', 'màu khí, từ 50% xuống 0', 'bán kính 0,025 tới 0,145 u', 'ra xa 0,2 tới 0,7 u', 'render/troi.mjs', 'Không xì khi đang Dash hay giữ phím'],
  ['Dòng bụi ở rìa map', '', 'gần viền map mở. Đang bị cuốn thì chạy theo hướng cuốn và dày hơn', 'vệt mảnh chảy về phía map', '6 vệt mỗi 100 u vuông, từ viền ra 10 u', 'luôn có', 'màu bụi, đậm nhất 40%', 'dài 0,6 tới 1,5, rộng 0,15, đang bị cuốn thì rộng gấp 1,8', '6 tới 12, đang bị cuốn thì bằng tốc độ cuốn', 'render/bui.mjs', 'Không viền, để không nhầm với vật rắn. Số ở MapBounds.OpenRim.FlowStreak trong GreyboxMap.json'],
  ['Sao, tinh vân và ba lớp bụi nền', '', 'luôn có khi ở ngoài trạm, đổi theo khoảng cách tới Ember', 'ô 1024 px vẽ sẵn rồi lát kín', '190 sao, 30 dải tinh vân, 260 hạt và 7 vệt bụi mỗi ô', 'luôn có', 'theo SpaceMood.csv và SpaceZoneTint.csv', 'ô 1024 x 1024 px', 'sao trôi 2,5 px mỗi giây', 'render/khong-gian.mjs', 'Chỗ này thay bằng hình của Art được'],
  ['Rung màn khi bắn', '', 'mỗi phát bắn, theo món đang cầm', 'rung cả khung', '', 'ShakeTime ở RecoilProfile.csv', '', 'ShakePx ở RecoilProfile.csv, px', '', 'render/dung-cu.mjs', 'Lấy số lớn hơn giữa rung này và lớp Shake của VfxProfile. Tắt khi bật Giảm chuyển động'],
];

const so = (v) => String(v).replace('.', ',');
const khoang = (ds) => { const s = ds.filter((v) => v !== null && v !== '').map(Number); if (!s.length) return ''; const [a, b] = [Math.min(...s), Math.max(...s)]; return a === b ? so(a) : `${so(a)} tới ${so(b)}`; };
const rieng = (ds) => [...new Set(ds.filter(Boolean))];

export function gomHieuUng() {
  const dong = docCsv(readFileSync(join(GAME, 'config/chuong-1/VfxProfile.csv'), 'utf8').replace(/^\uFEFF/, ''));
  const ma = readdirSync(join(SRC, 'render')).filter((f) => f.endsWith('.mjs')).map((f) => [f, readFileSync(join(SRC, 'render', f), 'utf8')]);
  const nhom = new Map();
  for (const d of dong) { const k = [d.Event, d.SourceID ?? '', d.Result ?? ''].join('|'); nhom.set(k, [...(nhom.get(k) ?? []), d]); }
  const ra = [];
  for (const ds of nhom.values()) {
    const { Event: ev, SourceID: mon, Result: kq } = ds[0];
    if (!KHI[ev]) throw new Error(`${ev}: chưa ghi khi nào phát`);
    const la = ds.find((d) => !DANG[d.Shape]);
    if (la) throw new Error(`dáng ${la.Shape} chưa có mô tả`);
    const ten = (t) => t.includes(`'${ev}'`) || t.includes(`\`${ev.split(':')[0]}:\${`);
    const o = ma.filter(([f, t]) => /^(hieu-ung|dung-cu)/.test(f) && ten(t)).map(([f]) => `render/${f}`);
    if (!o.length) throw new Error(`${ev}: không thấy chỗ phát trong mã`);
    const keo = ma.some(([, t]) => new RegExp(`giu\\([^)]*?'${ev}'`).test(t));
    ra.push({ HieuUng: ev, Mon: mon ?? '', KetQua: kq ?? '', KhiNaoPhat: KHI[ev], Kieu: keo ? 'kéo dài' : 'một lần', Dang: rieng(ds.map((d) => `${d.Shape}: ${DANG[d.Shape]}`)).join('. '), SoHat: ds.map((d) => `${d.Shape} ${so(d.Count)}`).join(', ') + (keo ? ' (mỗi giây)' : ''), GiaySong: khoang(ds.map((d) => d.LifeSeconds)), Mau: rieng(ds.flatMap((d) => String(d.ColorRamp ?? '').split('|'))).join(' '), CoU: khoang(ds.flatMap((d) => [d.Size, d.SizeEnd])), TocDo: khoang(ds.map((d) => d.Speed)), FileMa: [...o, 'render/vfx.mjs'].join(' '), VfxProfile: ds.map((d) => d.VfxProfileID).join(' '), GhiChu: rieng(ds.map((d) => d.Note)).join('. ') });
  }
  const du = Object.keys(KHI).filter((e) => !dong.some((d) => d.Event === e));
  if (du.length) throw new Error(`KHI còn sự kiện không có trong VfxProfile: ${du.join(', ')}`);
  for (const [HieuUng, Mon, KhiNaoPhat, Dang, SoHat, GiaySong, Mau, CoU, TocDo, FileMa, GhiChu] of NGOAI) ra.push({ HieuUng, Mon, KetQua: '', KhiNaoPhat, Kieu: '', Dang, SoHat, GiaySong, Mau, CoU, TocDo, FileMa, VfxProfile: 'không có', GhiChu });
  return ra;
}

const o = (v) => (/[",\n]/.test(v) ? `"${String(v).replaceAll('"', '""')}"` : String(v));
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ds = gomHieuUng();
  const f = resolve(process.argv[2] ?? join(GAME, 'ban-giao/unity/hieu-ung-ve-bang-ma.csv'));
  const cot = Object.keys(ds[0]);
  writeFileSync(f, `\uFEFF${[cot, ...ds.map((d) => cot.map((c) => d[c]))].map((h) => h.map(o).join(',')).join('\r\n')}\r\n`);
  console.log(`${ds.length} hiệu ứng, ${ds.filter((d) => d.VfxProfile === 'không có').length} không có trong VfxProfile.csv -> ${f}`);
}
