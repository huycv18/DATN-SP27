// Nối âm thanh vào game: nghe sự kiện sẵn có, đọc ctx mỗi khung vẽ. Không đổi mô phỏng, không nằm trong MODULE_ORDER.
// main.mjs: const amThanh = createAmThanh(ctx, { mucAm }); rồi gọi amThanh.cap() mỗi khung.
import { createMay } from './may.mjs';
import { createTiengPhim } from './phim.mjs';
import { BAN as BAN_PHIM, CO_GIONG, GOI_GIONG, NGON_NGU } from '../data/phim-mo-dau.mjs';
import { createGiong } from './giong.mjs';
import { createNhac, SO as SO_NHAC } from './nhac.mjs';
import { khuTai } from '../map/vien.mjs';
import { stripDistance } from '../hazard/phase.mjs';
import { scenePods } from '../player/tow.mjs';
import { CANH } from '../data/thoai.mjs';
import { SO_TAM as CANG } from '../trade/so-tam.mjs';
import { TETHER, STASIS, RIFLE } from '../gear/so-tam.mjs';
import { DT } from '../core/loop.mjs';
import { so as soBang } from '../trade/menu.mjs';

const KHOAN = 'TOL-604'; // khoan đập chạy vòng riêng (GD-153), hai dụng cụ kia mỗi nhịp một tiếng
const CAT = { 'TOL-605': 'SFX_Mine_Thermal', 'TOL-606': 'SFX_Mine_Salvage' };
const LOAI = { 'DL-G01': 0, 'DL-G02': 1, 'DL-G04': 2, 'DL-G05': 3, 'BS-1': 4 }; // đúng thứ tự file Alert và Hit
const DON = { krill_charge: 0, eel_bite: 1, eel_electric: 2, scrapmaw_sweep_near: 3, scrapmaw_stab: 3, scrapmaw_whip: 3, scrapmaw_tail: 3, scrapmaw_charge_long: 4, scrapmaw_charge_repeat: 4, scrapmaw_charge_wall: 4 };
const DE_Y = new Set(['alert', 'flee', 'attack']);
const CACH_GAM = 0.8; // PROPOSED: cả đàn cùng thấy thì một loài kêu thưa ra
const BAN = { [TETHER]: 'SFX_Tether_Fire', [STASIS]: 'SFX_Stasis_Fire', [RIFLE]: 'SFX_Rifle_Fire' };
const TAU = { TA01: 0, TA02: 1 }; // còi riêng của từng tàu, đúng thứ tự file
const NUT = { bam: [0, 1, 2], re: 3, dongY: 4, quayLai: 5 };
const NANG = 15; // Oxy mất một đòn từ mức này là đòn nặng (combat-driftlife.md 7b)
/** Hazard đang báo trước mà người đứng trong tầm. Mảnh trôi trôi liên tục, không có pha 'warning', nên tính theo giây còn lại tới chỗ người. */
function sapTrung(h, p) {
  if (h.shape !== 'circle') return h.phase === 'warning' && stripDistance(h, p.x, p.z) <= h.width / 2 + 2;
  const v = Math.hypot(h.vx, h.vz);
  const [dx, dz] = [p.x - h.x, p.z - h.z];
  const giay = v ? (dx * h.vx + dz * h.vz) / (v * v) : -1;
  return giay > 0 && giay <= h.telegraph && Math.abs(dx * h.vz - dz * h.vx) / v <= h.radius + 2;
}
const BAO_HAZARD = { MovingDebris: 'SFX_Hazard_Warn_Debris', ElectricCable: 'SFX_Hazard_Warn_Cable', Vent: 'SFX_Hazard_Warn_Pipe' };
const DUNG = 0.3; // u/s, chậm hơn thì coi như đứng yên
const CAO_BAT = 0.35; // đầy vòng bắt thì cao độ tăng 35%
const SAP_DI = 0.25; // PROPOSED: kiên nhẫn còn từng này thì Linh nhắc
const TIKKO_LAU = 0.5; // PROPOSED: còn một nửa thì Tikko giục
const BUOC_CHAY = 1.3; // chạy thì bước to hơn đi
const CACH_QUA_DAI = 20; // PROPOSED: giây giữa hai tiếng qua ranh dải, đi qua đi lại không kêu liên tục
const CACH_TUI_DAY = 5; // PROPOSED: dòng "đầy kg" hiện lại thì chừng này sau mới kêu lại
// Màn và bảng có tiếng mở, đóng. Hộp thoại, cảnh, màn chuyển ngày không tính.
const BANG_MO = new Set(['cargo', 'bando', 'kho', 'xuong', 'shop', 'caidat', 'sotay', 'tamdung', 'khoang', 'cuakhi', 'menu']);
const CLICK = 'SFX_UI_Click';
const CUA_CACH = 1.5; // giây, đi qua lại ở cửa trong khoảng này thì không kêu lại
const LOAT = { cua: 0.3, lech: 0.08, toiDa: 3 }; // tiếng của một lần giao: xếp lệch 80 ms, tối đa ba
const NEN_PHONG = { // khóa là PHONG ở tram/index.mjs
  ngu: 'AMB_Room_Sleep', cuakhi: 'AMB_Room_Airlock', kho: 'AMB_Room_Storage', KH04: 'AMB_Room_Anchor',
  KH05: 'AMB_Room_Workshop', KH06: 'AMB_Room_Comms', KH07: 'AMB_Room_Port', ENG1: 'AMB_Room_Engine',
};

export function createAmThanh(ctx, {
  cuaSo = globalThis.window, mucAm = () => ({}),
  taoAC = () => new AudioContext({ latencyHint: 'interactive' }),
  layGoi = () => fetch('am-thanh/bo-am.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  layGoiHome = () => fetch('am-thanh/bo-home.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  layGoiNgoai = () => fetch('am-thanh/bo-ngoai.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  layGiong = () => fetch('am-thanh/bo-giong.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  layAmPhim = () => fetch(`am-thanh/phim-am-${BAN_PHIM}.json`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  layGiongPhim = () => fetch(GOI_GIONG[NGON_NGU]).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  ngau = Math.random,
  taoNhac = (m) => createNhac({ ac: m.ac, dich: m.duongNhac, ngau }),
  truoc = Promise.resolve(), // xong thì mới tải, để file âm 3 MB không giành đường với hình Home
  truocHome = truoc, // gói nhỏ cho Home (tiếng bấm) được đi sớm hơn
  dongHo = () => performance.now(),
} = {}) {
  let ac = null;
  let may = null; // có sau lần bấm đầu tiên và khi gói đầu tiên đã giải nén xong
  let bamCho = null; // cú bấm tới lúc máy chưa có: { ban, luc }
  let mucCu = '';
  let coNgoai = false; // gói ngoài không gian đã gọi tải chưa
  let nhac = null;
  let xongMo = null;
  const doc = cuaSo?.document;

  const tai = (sau, lay) => sau.then(lay).catch((err) => { console.warn(`Không có âm thanh: ${err.message}`); return null; });
  const cacGoi = [tai(truocHome, layGoiHome), tai(truoc, layGoi)];
  async function moRa() {
    ac = taoAC();
    const m = createMay(ac, { ngau });
    await Promise.all(cacGoi.map(async (goi) => {
      const g = await goi; // gói nào về trước thì nạp trước, gói kia hỏng không kéo theo
      if (!g) return;
      await m.nap(g);
      if (may) return;
      may = m;
      may.datMuc(mucAm()); // trước khi phát bù, kẻo người tắt tiếng vẫn nghe
      if (bamCho && dongHo() - bamCho.luc <= 300) may.phat('SFX_UI_Click', { ban: bamCho.ban });
      bamCho = null;
    }));
  }
  const CU_CHI = ['pointerdown', 'pointerup', 'keydown']; // ngón tay: trình duyệt chỉ cho mở tiếng ở pointerup
  const tiep = () => ac.resume()?.catch(() => {}); // đang có cuộc gọi thì iPhone từ chối, cú chạm sau gọi lại
  const mo = () => {
    if (ac) { if (ac.state !== 'running' && !doc?.hidden) tiep(); return; } // sau cuộc gọi Safari để 'interrupted' chứ không phải 'suspended'
    xongMo = moRa().catch((err) => console.warn(`Không mở được âm thanh: ${err.message}`));
  };
  for (const ten of CU_CHI) cuaSo?.addEventListener(ten, mo, true);
  doc?.addEventListener('visibilitychange', () => { if (ac) { if (doc.hidden) ac.suspend(); else tiep(); } });

  // Nút của giao diện. Bấm bằng chuột, phím hay tay cầm đều ra sự kiện click.
  const nutCua = (e) => { const b = e.target?.closest?.('button'); return b && !b.disabled ? b : null; };
  doc?.addEventListener('click', (e) => {
    const b = nutCua(e);
    if (!b) return;
    const ban = b.dataset.lui ? NUT.quayLai : b.classList.contains('chinh') ? NUT.dongY : NUT.bam;
    if (may) may.phat('SFX_UI_Click', { ban });
    else bamCho = { ban, luc: dongHo() }; // Enter cho click ngay sau keydown, lúc đó máy còn đang giải nén
  }, true);
  let nutRe = null;
  doc?.addEventListener('pointerover', (e) => {
    const b = nutCua(e);
    if (b && b !== nutRe) may?.phat('SFX_UI_Click', { ban: NUT.re, muc: 0.4 });
    nutRe = b;
  }, true);

  // Nút đang khóa vì thiếu Tally không phát sự kiện click, nên nghe lúc nhấn xuống.
  doc?.addEventListener('pointerdown', (e) => {
    if (/Tally/.test(e.target?.closest?.('.ui-nut-bao')?.textContent ?? '')) may?.phat('UI_Not_Enough_Tally');
  }, true);

  const giong = createGiong({
    may: () => may, gio: () => ac.currentTime, layGoi: layGiong, ngau, cam: () => mucAm().giong === 0,
    giai: async (b64) => ac.decodeAudioData(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer),
  });

  // Phim mở đầu (GD-207): câu kể ở gói riêng, chỉ tải khi chiếu. ma null là im.
  const giongPhim = createGiong({
    may: () => may, gio: () => ac.currentTime, layGoi: layGiongPhim, ngau, cam: () => mucAm().giong === 0,
    giai: async (b64) => ac.decodeAudioData(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer),
  });
  let boPhim = null; let goiPhim = null; let luotPhim = 0; // tiếng xin trước khi gói về thì phát khi về, đã cắt thì thôi
  const ngatPhim = () => { luotPhim += 1; boPhim?.keu(null); };
  ctx.events.on('phim:tieng', ({ ma }) => {
    if (!ma) return ngatPhim();
    if (!may) return;
    boPhim ??= createTiengPhim(may);
    const luot = luotPhim;
    goiPhim ??= tai(Promise.resolve(), layAmPhim).then((g) => g && may.nap(g));
    goiPhim.then(() => { if (luot === luotPhim) boPhim.keu(ma); });
  });
  ctx.events.on('phim:giong', ({ ma }) => { if (may) giongPhim.nap().then(() => giongPhim.canh(ma ? [ma] : [])); });
  ctx.events.on('phim:het', () => { ngatPhim(); if (may && CO_GIONG) giongPhim.nap().then(() => giongPhim.canh([])); });
  const noiO = () => ctx.game?.where ?? 'trip';
  const dangBay = () => noiO() === 'trip' && ctx.trip?.state === 'flying';
  const nghe = (ten, fn) => ctx.events.on(ten, (d) => { if (may && dangBay()) fn(d ?? {}); });
  const trung = ({ oxyLoss }) => { if (oxyLoss > 0 && !ctx.player.invulnerable) may.phat('SFX_Player_Hit', { muc: oxyLoss >= NANG ? 1 : 0.7 }); };
  let vuaBat = false; // bắt được cũng làm nặng Cargo, không tính là nhặt
  nghe('player:dash', () => may.phat('SFX_Dash'));
  nghe('creature:hit', trung);
  nghe('hazard:hit', trung);
  nghe('gear:shot', ({ id }) => { if (BAN[id]) may.phat(BAN[id]); });
  let khoanO = null; let khoanNhip = false; // node đang khoan, và đã tới nhịp hư hại đầu chưa
  nghe('node:damage', () => { const ma = ctx.gear?.slots?.[ctx.gear.active]; if (ma === KHOAN) khoanNhip = true; else if (CAT[ma]) may.phat(CAT[ma]); });
  nghe('gear:shot', ({ id, hitId }) => { // bắn chỗ không ăn: vỏ đang khép, xúc tu bằng súng khác Tether (GD-165)
    if ((hitId === 'BS-1' && !ctx.boss?.exposed) || (hitId?.startsWith?.('BS-1:') && id !== 'TOL-601')) may.phat('SFX_Boss_Armor_Clank');
  });
  nghe('canh:tieng', ({ id }) => may.phat(id)); // cảnh ra vào (GD-208)
  nghe('canh:ngat', () => ['SFX_Pod_Lock', 'SFX_Airlock_Breath', 'SFX_Return_Station'].forEach((id) => may.ngat(id)));
  nghe('door:open', ({ by }) => { if (by === 'socket') may.phat('SFX_Door_Unlock'); });
  nghe('boss:down', () => may.phat('SFX_Core_Break'));
  nghe('boss:vach', () => may.phat('SFX_Door_Thumping', { muc: 1 })); // đâm vách: mượn tiếng nện cửa (GD-164)
  nghe('creature:died', ({ speciesId }) => { if (speciesId in LOAI && speciesId !== 'BS-1') may.phat('SFX_Enemy_Defeated'); }); // thủ lĩnh có SFX_Core_Break
  nghe('creature:stasis', () => may.phat('SFX_Stun'));
  nghe('gear:tether-miss', () => may.phat('SFX_Tether_Weak_Hit'));
  nghe('gear:tether-break', () => may.phat('SFX_Tether_Break'));
  nghe('tow:delivered', () => may.phat('SFX_Pod_Lock'));
  let tuiLuc = -99;
  const daKeu = new Set(); // tiếng đã kêu trong lần giữ chuột này: giữ thì một lần, bấm lại mới kêu tiếp
  // shortcut: gear:note chỉ phát khi dòng báo đổi, nên bấm lại trong lúc dòng cũ còn hiện (2 giây) thì im, cần thì cho gear phát theo lần bấm
  const motLan = (ten) => { if (ctx.input?.fire && !daKeu.has(ten)) { daKeu.add(ten); may.phat(ten); } };
  nghe('gear:note', ({ text }) => {
    if (text === 'hết đạn') motLan('SFX_Ammo_Empty');
    else if (/^cần |^không bắt được|xúc tu chỉ đứt/.test(text)) motLan('SFX_Tool_Wrong');
    else if (text === 'không tê liệt được') may.phat('SFX_Stun_Immune');
    if (text !== 'đầy kg' || ctx.tick * DT - tuiLuc < CACH_TUI_DAY) return;
    tuiLuc = ctx.tick * DT;
    may.phat('SFX_Bag_Full');
  });
  let dai = { id: null, luc: -99 }; // dải đã báo gần nhất
  nghe('zone:enter', ({ id }) => {
    if (ctx.map?.scene !== 'wake' || id === dai.id) return;
    const gio = ctx.tick * DT;
    if (dai.id === null) { dai.id = id; return; } // dải lúc vừa ra cửa thì không báo
    if (gio - dai.luc < CACH_QUA_DAI) return;
    dai = { id, luc: gio };
    may.phat('SFX_Zone_Cross');
  });
  let daKetChuyen = false; // về trạm sau chuyến đã có tiếng riêng, không kêu thêm tiếng cửa khí
  ctx.events.on('trip:end', ({ state } = {}) => {
    daKetChuyen = true;
    may?.phat(state === 'failed' ? 'SFX_Expedition_Fail' : 'SFX_Return_Station');
  });
  ctx.events.on('game:che', ({ nangCap } = {}) => { // một lần cho cả mẻ: che() chỉ phát một sự kiện
    if (nangCap) return may?.phat('SFX_Upgrade_Done', { thay: CLICK });
    may?.phat('SFX_Craft_Done', { thay: CLICK });
    may?.phat('SFX_Craft_Machine');
  });
  ctx.events.on('tram:viecMoi', () => may?.phat('SFX_UI_Click', { ban: NUT.dongY, muc: 0.6 })); // ô nhiệm vụ đổi việc (GD-205)
  ctx.events.on('game:mua', () => may?.phat('UI_Purchase_Done', { thay: CLICK }));
  ctx.events.on('ui:thoai', () => may?.phat('UI_Dialog_Advance', { thay: CLICK }));
  ctx.events.on('ui:goiy', () => may?.phat('UI_Tutorial_Pop'));
  let truotTu = null; // giờ tia Tether bắt đầu trượt liền
  let boDong = false; // bảng đóng vì đã làm một việc có tiếng riêng (ra cửa, đi ngủ, mở bán)
  ctx.events.on('ui:man', ({ tu, den } = {}) => {
    if (BANG_MO.has(den)) may?.phat('UI_Panel_Open', { thay: CLICK });
    else if (BANG_MO.has(tu) && (den === null || den === 'tram') && !boDong) may?.phat('UI_Panel_Close', { thay: CLICK });
    boDong = false;
  });
  for (const ten of ['game:launch', 'game:sleep', 'trade:start']) ctx.events.on(ten, () => { boDong = true; });
  let loatDau = -99; let loatSo = 0;
  const giao = (ten, them = {}) => {
    if (!may) return;
    if (may.ac.currentTime - loatDau > LOAT.cua) { loatDau = may.ac.currentTime; loatSo = 0; }
    if (loatSo < LOAT.toiDa && may.phat(ten, { ...them, tre: LOAT.lech * loatSo })) loatSo += 1;
  };
  let chuoi = 0; // số tàu liền nhau được giao nhanh
  const vui = new Set(); // bến có tàu đã giao đủ khi còn từ 2/3 kiên nhẫn
  ctx.events.on('trade:served', ({ dock, left }) => { if (left >= 2 / 3) vui.add(dock); else chuoi = 0; });
  ctx.events.on('trade:leave', ({ dock }) => {
    if (!vui.delete(dock)) return;
    chuoi += 1;
    giao('SFX_Ship_Served', { cao: 1 + 0.06 * Math.min(chuoi - 1, 5) });
  });
  ctx.events.on('trade:start', () => { chuoi = 0; vui.clear(); });
  ctx.events.on('trade:service', () => giao('SFX_Service_Complete', { thay: CLICK }));
  ctx.events.on('ui:dongTien', ({ i }) => may?.phat('SFX_Tally_Coin', { cao: 1 + 0.06 * i })); // từng đồng chạm ô tiền, mỗi đồng cao hơn một chút thêm xu
  // GD-145, cảng
  for (const [su, ten, them] of [['trade:take', 'SFX_Product_Take'], ['trade:wrong', 'SFX_Delivery_Wrong', { thay: CLICK }],
    ['trade:stuck', 'SFX_Dock_Stuck'], ['trade:reset', 'SFX_Dock_Reset'], ['trade:request', 'SFX_Service_Request'],
    ['trade:slip', 'SFX_Recharge_Slip'], ['trade:diag-wrong', 'SFX_Diagnostic_Wrong', { thay: CLICK }], ['trade:end', 'SFX_Session_End']]) {
    ctx.events.on(su, () => may?.phat(ten, them));
  }
  let hangTruoc = null;
  ctx.events.on('trade:start', () => { hangTruoc = ctx.game?.hangCaoNhat ?? null; });
  ctx.events.on('ui:man', ({ den } = {}) => {
    if (den !== 'baocao') return;
    may?.phat('SFX_Trade_Summary', { thay: CLICK });
    if (hangTruoc !== null && ctx.game?.hangCaoNhat > hangTruoc) may?.phat('SFX_Port_Rank_Up', { tre: 1.5 }); // sau tiếng chuông tổng kết
    hangTruoc = null;
  });
  ctx.events.on('game:launch', () => { if (!ctx.chuyenCanh?.dang()) may?.phat('SFX_Airlock_Cycle'); }); // có cảnh thì tiếng đi theo mốc của cảnh
  let dangNgu = false; // nắp buồng ngủ đông đang đóng: tiếng trạm nhỏ lại
  ctx.events.on('game:sleep', ({ mo }) => { dangNgu = !mo; may?.phat(mo ? 'SFX_Airlock_Breath' : 'SFX_Day_End', { muc: mo ? 0.7 : 1 }); });
  ctx.events.on('trade:start', () => may?.phat('SFX_Session_Start'));
  nghe('node:done', ({ nodeId }) => { if (ctx.game && ctx.map.nodes.find((n) => n.id === nodeId)?.kind === 'Node') may.phat('SFX_Mine_Break'); });
  nghe('node:done', ({ nodeId }) => { if (ctx.game && ctx.map.nodes.find((n) => n.id === nodeId)?.kind === 'Container') may.phat('SFX_Container_Open'); });
  for (const [su, ten] of [['oxygen:restore', 'SFX_Oxy_Refill'], ['cargo:drop', 'SFX_Item_Drop'], ['beacon:found', 'SFX_Beacon_Found'], ['player:dash-fail', 'SFX_Dash_No_Oxy']]) nghe(su, () => may.phat(ten));
  ctx.events.on('recall:cancel', () => may?.phat('SFX_Recall_Cancel'));
  ctx.events.on('recall:done', () => may?.phat('SFX_Recall_Complete'));
  ctx.events.on('ui:man', ({ den } = {}) => {
    if (den === 'tinh-day') may?.phat('SFX_Wake_Alarm');
    if (den === 'het-chuong') may?.phat('SFX_Lantern_Signal', { tre: 1 });
  });

  // GD-145, ngoài không gian và Cinder: đọc trạng thái mỗi khung.
  const hazardLuc = new Map(); let hazardCuoi = -9; let dapLuc = null; let truoc145 = {};
  function capNgoaiXa(bay) {
    const p = ctx.player;
    const map = ctx.map;
    const cinder = bay && map?.scene === 'cinder';
    const wake = bay && map?.scene === 'wake';
    const c6 = cinder ? map.zones?.find((z) => z.id === 'C6') : null;
    const cachC6 = (x, z) => Math.hypot(Math.max(c6.minX - x, 0, x - c6.maxX), Math.max(c6.minZ - z, 0, z - c6.maxZ));
    may.lap('AMB_Void_Night', wake && ctx.game?.flags?.night ? 1 : 0, { tau: 0.8 });
    may.lap('AMB_Cinder_Interior', cinder ? 1 : 0, { tau: 1 });
    may.lap('AMB_Core_Hum', c6 && cachC6(p.x, p.z) === 0 ? 1 : 0, { tau: 1 });

    const hl = map?.rim?.vien && map.corridor; // map có hình dáng: hành lang chỉ dài một đoạn
    const trongHl = wake && p.x <= (ctx.data?.MapBounds?.RecoveryCorridor?.Max?.[0] ?? -Infinity) && (!hl || (p.z >= hl.minZ && p.z <= hl.maxZ));
    may.lap('AMB_Corridor_Radio', trongHl ? 1 : 0, { tau: 1 });
    if (trongHl && truoc145.hl === false) may.phat('SFX_Corridor_Enter');

    // Tiếng đập sau cửa khoang máy: cách nhau không đều 6 tới 14 giây, to dần khi lại gần, vào trận thì tắt.
    const d2 = cinder && (ctx.boss?.state ?? 'idle') === 'idle' && !ctx.game?.flags?.bossDown ? map.doors?.find((d) => d.id === 'D2') : null; // cửa vào khoang máy
    const cua = d2 ? Math.hypot(d2.x - p.x, d2.z - p.z) : Infinity;
    if (cua > 14) dapLuc = null;
    else {
      const gio = ctx.tick * DT;
      dapLuc ??= gio + 1;
      if (gio >= dapLuc) { may.phat('SFX_Door_Thumping', { muc: Math.max(0.25, 1 - cua / 16) }); dapLuc = gio + 6 + ngau() * 8; }
    }

    may.lap('SFX_Cryo_Pod_Pull', bay && ctx.tow?.attachedId ? 1 : 0, { tau: 0.2 });
    const buong = bay && ctx.tow ? Math.min(Infinity, ...scenePods(ctx).filter((o) => o.id !== ctx.tow.attachedId).map((o) => Math.hypot(o.x - p.x, o.z - p.z))) : Infinity;
    may.lap('SFX_Pod_Pulse', buong <= 8 ? 1 - buong / 10 : 0, { tau: 0.3 });

    const giu = bay && p.hold?.type === 'recall' ? p.hold.progress : null;
    may.lap('SFX_Recall_Charge', giu === null ? 0 : 1, { cao: 1 + 0.5 * (giu ?? 0), tau: 0.05 }); // nhanh và cao dần theo vòng giữ

    const truyen = bay ? (ctx.cargo?.stacks ?? []).reduce((n, s) => n + (s.itemId.startsWith('STY-') ? s.qty : 0), 0) : null;
    if (truyen > truoc145.truyen && truoc145.truyen !== null) may.phat('SFX_Story_Clue');
    truoc145 = { hl: bay ? trongHl : undefined, truyen };

    // Báo hazard: chỉ khi người trong tầm sắp bị trúng, mỗi nguồn cách 4 giây, cả màn một tiếng một lúc (GDM: không thành dàn đồng ca).
    for (const h of bay ? ctx.hazards ?? [] : []) {
      if (!(h.kind in BAO_HAZARD) || !sapTrung(h, p)) continue;
      const gio = ac.currentTime;
      if (gio - hazardCuoi < 1.2 || gio - (hazardLuc.get(h.id) ?? -9) < 4) continue;
      hazardLuc.set(h.id, gio);
      hazardCuoi = gio;
      may.phat(BAO_HAZARD[h.kind], { phia: phiaCua(h) });
    }
  }
  nghe('creature:captured', ({ id }) => {
    vuaBat = true;
    const sao = ctx.gear?.feedback?.find((f) => f.kind === 'captured' && f.id === id)?.star || 1;
    may.phat('SFX_Capture_Success', { ban: sao - 1 });
  });
  nghe('oxygen:warning', ({ level }) => {
    const thap = level === Math.round(nguong().thap * 100);
    if (thap) may.phat('SFX_Oxy_Beep');
    giong.ngan(thap ? 'oxyThap' : 'oxyCan');
  });

  const so = (truong, bang = 'OxyWarningProfile') => ctx.params?.[`${bang}.${truong}`] ?? 0;
  const nguong = () => ({ thap: so('LowThreshold'), gap: so('CriticalThreshold'), nguy: so('EmergencyThreshold') });
  let bipLuc = -9; // giây mô phỏng của tiếng bíp gần nhất
  let cu = { kg: Infinity, phanh: false, toc: 0 };
  let sinhVat = new WeakMap(); // con vật -> { st, don, hp } khung trước. Theo con, không theo mã: hai đàn trùng mã từng làm tiếng rít
  const biDanh = new Set(); // mã vừa trúng đòn, chỉ những con này mới được kêu trúng đòn
  nghe('creature:damage', ({ id }) => biDanh.add(id));
  let trum = {}; // trạng thái trận Scrapmaw của khung trước
  const gamLuc = new Map(); // loài -> giờ kêu gần nhất
  nghe('trip:start', () => { cu.kg = Infinity; sinhVat = new WeakMap(); trum = {}; dai = { id: null, luc: -99 }; tuiLuc = -99; }); // đồ mang sẵn lúc ra cửa không phải đồ vừa nhặt
  let tauDaKeu = { trade: null, id: new Set() };

  // Chữ đang hiện quyết định câu trong cảnh: màn thoại gắn data-giong, bong bóng Tikko ở cảng theo đúng điều kiện của cang-hud.
  function cauDangHien() {
    const man = doc?.querySelector?.('[data-giong]');
    if (man) return man.dataset.giong.split(' ');
    const t = ctx.trade;
    const bong = noiO() === 'port' && t?.stage === 'tutorial' && t.stats.delivered && ctx.game?.milestones?.['C1.6']
      && t.docks.some((d) => d.ship?.type === CANG.tutorialShip && ['done', 'undocking'].includes(d.ship.state));
    return bong ? ['VO_TIK_C18_0'] : [];
  }

  let cang = { trade: null };
  function capCang() {
    const t = ctx.trade;
    if (noiO() !== 'port' || t?.state !== 'open') return;
    if (t !== cang.trade) cang = { trade: t, job: null, nong: false, tau: new Map(), daGiuc: new Set() };
    // Người chưa cứu thì không có giọng: Ingrid ở máy, Linh dịch cho tàu (G51b).
    const { 'C1.4': ingrid, 'C1.6': linh } = ctx.game?.milestones ?? {};
    if (ingrid && cang.job && t.fab.job !== cang.job) giong.ngan('monXong');
    cang.job = t.fab.job;
    if (t.gheVip && t.gheVip !== cang.ghe && giong.ghe(t.gheVip.ma)) cang.ghe = t.gheVip;
    if (t.overheated && !cang.nong) giong.ngan('quaNong');
    cang.nong = t.overheated;
    for (const { ship } of t.docks) {
      if (!ship || !linh) continue;
      const truoc = cang.tau.get(ship.id);
      cang.tau.set(ship.id, ship.state);
      const tikko = ship.type === CANG.tutorialShip;
      if (ship.state === 'docking' && !truoc) giong.ngan('tauToi');
      if (tikko && truoc === 'waiting' && ship.state === 'done') giong.ngan('tikkoDung');
      if (ship.state !== 'waiting' || cang.daGiuc.has(ship.id)) continue;
      const don = t.orders.find((o) => o.id === ship.orderId);
      // Đang bận thì khung sau thử lại, mỗi tàu chỉ bị nhắc một lần.
      if (don && don.patience / don.patienceMax <= (tikko ? TIKKO_LAU : SAP_DI) && giong.ngan(tikko ? 'tikkoCho' : 'sapDi')) cang.daGiuc.add(ship.id);
    }
  }

  // Bước chân: nhịp là của nhan-vat/buoc.mjs, ở đây chỉ nghe số lần chạm sàn mà render/nguoi.mjs ghi lại.
  let chamCu = null;
  function capBuoc() {
    const b = ctx.render?.buocChan;
    if (!b) return;
    if (chamCu !== null && b.so !== chamCu && ctx.game && noiO() !== 'trip' && !ctx.debug?.paused) may.phat('SFX_Step', { muc: b.chay ? BUOC_CHAY : 1 });
    chamCu = b.so;
  }

  // Driftlife không phát sự kiện thấy người, báo đòn hay mất máu (creature:damage chỉ là lời xin), nên đọc ctx.creatures và ctx.boss mỗi khung.
  // Hướng của con vật so với người trên màn, trái hay phải. Chừa 0,2 để loa bên kia vẫn nghe thấy.
  const phiaCua = (c) => {
    if (!ctx.camera?.toScreen || !ctx.player) return 0;
    const [a, b] = [ctx.camera.toScreen(ctx.player.x, ctx.player.z), ctx.camera.toScreen(c.x, c.z)];
    return (0.8 * (b.x - a.x)) / (Math.hypot(b.x - a.x, b.y - a.y) || 1);
  };
  function capSinhVat() {
    for (const c of ctx.creatures ?? []) {
      const loai = LOAI[c.speciesId];
      if (loai === undefined) continue;
      const truoc = sinhVat.get(c);
      const don = c.attack?.phase === 'telegraph';
      if (c.speciesId !== 'BS-1' && DE_Y.has(c.state) && (truoc?.st ?? 'drift') === 'drift' && ac.currentTime - (gamLuc.get(loai) ?? -9) >= CACH_GAM) {
        gamLuc.set(loai, ac.currentTime);
        may.phat('SFX_Enemy_Alert', { ban: loai });
      }
      if (don && !truoc?.don && c.attack.name in DON) may.phat('SFX_Enemy_Telegraph', { ban: DON[c.attack.name], phia: phiaCua(c) });
      if (truoc && c.hp < truoc.hp && c.hp > 0 && biDanh.has(c.id)) { // đòn kết liễu đã có tiếng hạ
        if (c.part === 'anchor') may.phat('SFX_Anchor_Crack'); else may.phat('SFX_Enemy_Hit', { ban: loai });
      }
      sinhVat.set(c, { st: c.state, don, hp: c.hp });
    }
    const b = ctx.boss;
    if (!b) return;
    const vo = b.anchors?.filter((a) => a.broken).length ?? 0;
    const phong = b.core?.attack?.phase === 'telegraph';
    if (trum.state === 'idle' && b.state === 'p1') may.phat('SFX_Enemy_Alert', { ban: LOAI['BS-1'] });
    if (vo > (trum.vo ?? vo)) may.phat('SFX_Anchor_Break');
    if (b.state === 'transition' && trum.state && trum.state !== 'transition') may.phat('SFX_Boss_Phase');
    if (phong && !trum.phong) may.phat('SFX_Core_Discharge');
    trum = { state: b.state, vo, phong };
  }

  // Fabricator, giao hàng, tàu bỏ đi. Cũng đọc ctx.trade, mô phỏng cảng chỉ phát trade:start và trade:end.
  let ben = { trade: null };
  function capBen() {
    const t = ctx.trade;
    const mo = noiO() === 'port' && t?.state === 'open' && !ctx.debug?.paused;
    const chay = mo && !!t.fab?.job && !t.overheated;
    may.lap('SFX_Fabricator_Loop', chay ? 1 : 0);
    may.lap('SFX_Cooling_Vent', mo && t.hold?.type === 'cool' ? 1 : 0, { tau: 0.06 });
    may.lap('SFX_Heat_Warning', mo && !t.overheated && t.heat > 0 && t.heat >= soBang(ctx, 'Cooling', 'HeatWarningThreshold') ? 1 : 0);
    const giu = mo ? t.hold : null;
    const dv = giu?.type === 'service' ? t.docks[giu.i]?.ship?.service : null;
    may.lap('SFX_Waste_Press', giu?.type === 'dispose' ? 1 : 0, { tau: 0.06 });
    may.lap('SFX_Recharge_Loop', dv?.kind === 'recharge' ? 1 : 0, { tau: 0.06, cao: 0.8 + 0.5 * (dv?.muc ?? 0) });
    may.lap('SFX_Hull_Weld', dv?.kind === 'hull' ? 1 : 0, { tau: 0.06 });
    // Ba dock cùng gấp vẫn chỉ một vòng, nhịp theo tàu gấp nhất.
    let gap = 1;
    for (const o of (mo && t.orders) || []) {
      const s = t.docks[o.dock]?.ship;
      if (s?.state === 'waiting' && s.orderId === o.id) gap = Math.min(gap, o.patience / o.patienceMax);
    }
    may.lap('SFX_Dock_Timer', gap <= SAP_DI ? 1 : 0, { cao: 1 + 0.5 * Math.max(0, 1 - gap / SAP_DI) });
    if (!mo) return;
    const day = !!t.fab?.blocked?.includes('khay chất thải đầy');
    const xong = t.stats?.done ?? 0;
    const tau = new Map((t.docks ?? []).filter((d) => d.ship).map((d) => [d.ship.id, d.ship.state]));
    if (t === ben.trade) {
      if (ben.job && t.fab.job !== ben.job) may.phat('SFX_Product_Ready');
      if ((t.overheated && !ben.nong) || (day && !ben.day)) may.phat('SFX_Machine_Stop');
      if (xong > ben.xong) giao('SFX_Delivery_Accepted');
      if ((t.stats?.tips ?? 0) > ben.tip) giao('SFX_Tip_Chime');
      if (t.queue?.some((s) => !ben.doi.has(s.id))) may.phat('SFX_Ship_Waiting'); // tàu mới phải đậu chờ ngoài
      if ([...tau].some(([id, s]) => s === 'undocking' && ben.tau.get(id) === 'waiting')) may.phat('SFX_Ship_Left');
    }
    ben = { trade: t, job: t.fab?.job, nong: !!t.overheated, day, xong, tau, tip: t.stats?.tips ?? 0, doi: new Set((t.queue ?? []).map((s) => s.id)) };
  }

  // Sửa khoang, lắp động cơ (ENG1) không có sự kiện: khoang đổi từ chưa sang đã sửa trong cùng một bản lưu.
  // Về trạm sau chuyến cũng đọc ở đây, từ game.where.
  let truocGame = { game: null };
  function capGame() {
    const g = ctx.game;
    if (g && g === truocGame.game && Object.keys(g.rooms ?? {}).some((k) => g.rooms[k] && !truocGame.rooms[k])) {
      may.phat('SFX_Repair_Confirm');
      may.phat('SFX_Room_Online');
    }
    if (g?.where === 'station' && truocGame.where === 'trip') {
      if (!daKetChuyen) may.phat('SFX_Airlock_Breath');
      daKetChuyen = false;
    }
    truocGame = { game: g, where: g?.where, rooms: { ...g?.rooms } };
  }

  // Câu nhấn của nhạc (am-nhac.md 2.5): đọc từ bản lưu và Cargo, không cần sự kiện mới.
  let moc = { g: null };
  let sao3 = false;
  nghe('creature:captured', ({ id }) => { if (ctx.gear?.feedback?.some((f) => f.kind === 'captured' && f.id === id && f.star >= 3)) sao3 = true; });
  function cauNhan(ngoai) {
    const g = ctx.game;
    const banVe = new Set(ngoai ? (ctx.cargo?.stacks ?? []).filter((s) => s.qty > 0 && s.itemId.startsWith('BPR-')).map((s) => s.itemId) : []);
    const ra = [];
    if (g && g === moc.g) {
      for (const k of Object.keys(g.rooms ?? {})) if (g.rooms[k] && !moc.khoang[k]) ra.push(`sua:${k}`);
      if (g.day > moc.ngay) ra.push('ngayMoi');
      if ([...banVe].some((id) => !moc.banVe.has(id))) ra.push('banVe');
      if (sao3) ra.push('sao3');
    }
    sao3 = false;
    moc = { g, khoang: { ...g?.rooms }, ngay: g?.day, banVe };
    return ra;
  }

  // Bài và lớp theo chỗ đứng (am-nhac.md 3, 4). Chưa vào bản lưu nào là menu chính. Cảnh tỉnh dậy để lặng.
  function capNhac(m) {
    const bat = m.nhac !== 0 && m.tong !== 0;
    const p = ctx.player;
    const boss = ctx.boss && ['p1', 'transition', 'p2'].includes(ctx.boss.state);
    let bai = null;
    let lop;
    const cau = cauDangHien();
    if (!ctx.game) bai = 'menu';
    else if (cau.includes(CANH['UI-05'][0].ma) || ctx.phimMoDau) bai = null;
    else if (noiO() === 'port') {
      bai = 'cang';
      const tau = (ctx.trade?.docks ?? []).filter((d) => d.ship?.state === 'docking' || d.ship?.state === 'waiting').length;
      lop = { tau1: +(tau >= 1), tau2: +(tau >= 2), tau3: +(tau >= 3) };
    } else if (noiO() !== 'trip') bai = 'tram';
    else if (dangBay() && ctx.map?.scene === 'wake' && !boss) bai = 'ngoai';
    else if (dangBay() && ctx.map?.scene === 'cinder') {
      const c6 = ctx.map.zones?.find((z) => z.id === 'C6');
      if (boss) { // lặng tới khi Scrapmaw động đậy, mỗi neo vỡ thêm một lớp, lõi lộ thì đổi đoạn
        bai = 'boss';
        const vo = (ctx.boss.anchors ?? []).filter((a) => a.broken).length;
        const lo = ctx.boss.exposed > 0;
        lop = { neo1: +(vo >= 1), neo2: +(vo >= 2 && !lo), neo3: +(vo >= 3 && !lo), loi: +lo };
      } else if (!(c6 && p.x >= c6.minX && p.x <= c6.maxX && p.z >= c6.minZ && p.z <= c6.maxZ)) bai = 'cinder'; // trong phòng lõi: lặng trước trận, lõi ngân sau trận
    }
    const ngoai = bai === 'ngoai';
    const cua = ctx.map?.spawn;
    const g = ctx.game;
    nhac.cap({
      bat, bai,
      khu: ngoai ? khuTai(ctx.map, p.x, p.z)?.id ?? null : null,
      nguy: ngoai && (ctx.creatures ?? []).some((c) => (c.state === 'alert' || c.state === 'attack') && Math.hypot(c.x - p.x, c.z - p.z) < SO_NHAC.NGUY),
      cuaXa: ngoai && cua ? Math.hypot(p.x - cua.x, p.z - cua.z) : null,
      con: noiO() === 'trip' && p.oxygenMax ? p.oxygen / p.oxygenMax : 1,
      lop,
      khoang: g?.rooms, phong: noiO() === 'station' ? ctx.tram?.phong : null,
      cau: cauNhan(ngoai),
      dung: !!ctx.debug?.paused,
      noi: cau.length > 0,
    });
  }

  // GD-145: cửa và tiếng nền phòng, hộp xác nhận, bản thiết kế mới. Soi trạng thái mỗi khung, game không phải phát thêm sự kiện.
  let cuaTron; // GD-208: cánh cửa tròn đang muốn mở hay khép, ở chuyến đang bay
  let phongCu; let cuaLuc = -99; let hopCu = false; let banVe = { g: null, so: 0 };
  function capTram() {
    const noi = noiO();
    const phong = ctx.game && !ctx.phimMoDau && noi === 'station' ? ctx.tram?.phong ?? null : undefined;
    const gio = ctx.tick * DT;
    if (phong !== undefined && phongCu !== undefined && phong !== phongCu && Math.abs(gio - cuaLuc) >= CUA_CACH) {
      may.phat(phong ? 'SFX_Room_Door_Open' : 'SFX_Room_Door_Close', { muc: 0.5 });
      cuaLuc = gio;
    }
    phongCu = phong;
    const moCua = noi === 'trip' ? ctx.cua?.mo : undefined;
    if (cuaTron !== undefined && moCua !== undefined && moCua !== cuaTron) may.phat(moCua ? 'SFX_Room_Door_Open' : 'SFX_Room_Door_Close');
    cuaTron = moCua;
    const o = noi === 'port' ? 'KH07' : phong;
    for (const [p, ten] of Object.entries(NEN_PHONG)) {
      const muc = ctx.game && !ctx.phimMoDau && p === o ? (dangNgu ? 0.3 : 1) : 0;
      may.lap(ten, muc, { tau: 0.6 });
      may.lap(ten, muc, { tau: 0.6, khoa: `${ten}.2`, cao: 0.83 }); // hai lớp lệch chu kỳ cho khỏi nghe ra vòng 6 giây
    }
    const hop = !!globalThis.document?.querySelector?.('[data-xac-nhan]');
    if (hop && !hopCu) may.phat('UI_Confirm_Box_Open', { thay: CLICK });
    hopCu = hop;
    const so = ctx.game?.blueprints?.length ?? 0;
    if (ctx.game && ctx.game === banVe.g && so > banVe.so) may.phat('SFX_Blueprint_Unlock');
    banVe = { g: ctx.game, so };
  }

  // Thả thanh âm lượng thì phát mẫu của đúng đường vừa chỉnh. Nhạc đang kêu sẵn, giọng nói không có mẫu.
  let mucTruoc = null; let thu = null;
  function capThuAm(m) {
    const doi = mucTruoc && (m.canhBao !== mucTruoc.canhBao ? 'SFX_Oxy_Beep' : (m.tong !== mucTruoc.tong || m.hieuUng !== mucTruoc.hieuUng) && 'UI_Volume_Test');
    mucTruoc = { ...m };
    if (doi) thu = { ten: doi, luc: may.ac.currentTime };
    if (thu && may.ac.currentTime - thu.luc >= 0.25) { may.phat(thu.ten); thu = null; }
  }

  function cap() {
    if (!may) return;
    const m = mucAm();
    const khoa = JSON.stringify(m);
    if (khoa !== mucCu) { mucCu = khoa; may.datMuc(m); }
    nhac ??= taoNhac(may);
    capNhac(m);

    if (ctx.game) giong.nap(); // vào game rồi mới tải giọng, không làm chậm lúc mở trang
    // Gói ngoài không gian và Cinder tải khi đứng ở Cửa khí, hoặc đã ở ngoài (tiếp tục chuyến đang dở).
    if (!coNgoai && (ctx.phimMoDau || dangBay() || ctx.game?.where === 'trip' || ctx.tram?.phong === 'cuakhi')) {
      coNgoai = true;
      tai(truoc, layGoiNgoai).then((g) => g && may.nap(g));
    }
    if (ctx.phimMoDau) ctx.phimMoDau.noi = giongPhim.dangDoc();
    giong.canh(cauDangHien()); // trước capCang: câu trong cảnh được ưu tiên
    capCang();
    capBuoc();
    capBen();
    capGame();
    capTram();
    capThuAm(m);

    const bay = dangBay() && !ctx.debug?.paused;
    const pl = ctx.player;
    if (!ctx.input?.fire) daKeu.clear();
    capNgoaiXa(bay);
    // Mồi lúc mũi chạm node, vào vòng từ nhịp hư hại đầu để cú "kịch" trùng tia đá, thôi khoan thì một cú yếu.
    const khoan = bay && ctx.gear?.slots?.[ctx.gear.active] === KHOAN ? ctx.gear.mining?.nodeId ?? null : null;
    if (khoan !== khoanO) {
      khoanNhip = false;
      if (khoan) may.phat('SFX_Mine_Drill_Start'); else if (bay) may.phat('SFX_Mine_Drill_Stop');
      khoanO = khoan;
    }
    may.lap('SFX_Mine_Drill', khoanNhip ? 1 : 0, { tau: 0.02 });
    const toc = bay ? Math.hypot(pl.vx - (pl.forceX ?? 0), pl.vz - (pl.forceZ ?? 0)) : 0; // chỉ phần tự bay, bị luồng cuốn thì bộ đẩy không kêu
    const max = ctx.params?.['PlayerMovement.MaxMoveSpeed'] ?? 5;
    may.lap('SFX_Thrust_Loop', toc > DUNG ? 0.25 + 0.75 * Math.min(1, toc / max) : 0, { cao: 0.92 + 0.12 * Math.min(1.5, toc / max) });

    const tia = ctx.gear?.beam;
    const giu = bay && tia && tia.state !== 'idle';
    // Sắp thoát thì đổi hẳn sang tiếng trượt. Phải trượt liền 0,15 s: tia chập chờn ở mép ngắm không làm hai tiếng lặp đổi nhau liên tục.
    if (!(giu && tia.state === 'slipping')) truotTu = null; else truotTu ??= ctx.tick * DT;
    const truot = truotTu !== null && ctx.tick * DT - truotTu >= 0.15;
    may.lap('SFX_Tether_Hold_Loop', giu && !truot ? 1 : 0, { cao: 1 + CAO_BAT * (giu ? tia.progress : 0), tau: 0.05 });
    may.lap('SFX_Tether_Slip', truot ? 1 : 0, { tau: 0.05 });

    const n = nguong();
    const con = bay ? pl.oxygen / pl.oxygenMax : 1;
    may.lap('AMB_Helmet_Breath', bay ? 1 : 0, { ban: con <= n.nguy ? 3 : con <= n.gap ? 2 : con <= n.thap ? 1 : 0, tau: 0.4 });
    may.lap('AMB_Void_Outer', bay && ctx.map?.scene === 'wake' ? 1 : 0, { tau: 0.8 });
    may.lap('AMB_Station_Hum', ctx.game && noiO() !== 'trip' ? (dangNgu ? 0.3 : 1) : 0, { tau: 0.6 });
    may.lap('SFX_Core_Expose_Loop', bay && ctx.boss?.exposed ? 1 : 0);

    if (bay) {
      capSinhVat();
      const nhip = con <= n.nguy ? so('OxyEmergencyBeepSeconds', 'GreyboxRules') : con <= n.gap ? so('OxyCriticalBeepSeconds', 'GreyboxRules') : 0;
      const gio = ctx.tick * DT;
      if (nhip && gio - bipLuc >= nhip - 1e-9) { bipLuc = gio; may.phat('SFX_Oxy_Beep'); }
      const phanh = pl.mode === 'braking';
      if (phanh && !cu.phanh && cu.toc > 1) may.phat('SFX_Brake', { muc: Math.min(1, 0.5 + cu.toc / max / 2) });
      const kg = ctx.trip.cargoKg ?? 0;
      if (kg > cu.kg + 1e-6 && !vuaBat) may.phat('SFX_Pickup');
      cu = { kg, phanh, toc };
    }
    vuaBat = false;
    biDanh.clear();

    if (ctx.trade !== tauDaKeu.trade) tauDaKeu = { trade: ctx.trade, id: new Set() };
    for (const { ship } of ctx.trade?.docks ?? []) {
      if (ship?.state !== 'docking' || tauDaKeu.id.has(ship.id)) continue;
      tauDaKeu.id.add(ship.id);
      may.phat('SFX_Ship_Dock', { ban: TAU[ship.type] ?? TAU.TA02 });
      if (ship.type === CANG.tutorialShip && ctx.trade.stage === 'tutorial') may.phat('SFX_Oru_Engine'); // tàu Oru đầu tiên tới cảng
    }
  }

  return {
    cap,
    may: () => may,
    sanSang: () => xongMo,
  };
}
