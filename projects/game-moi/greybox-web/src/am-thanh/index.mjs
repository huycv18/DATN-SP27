// Nối âm thanh vào game: nghe sự kiện sẵn có, đọc ctx mỗi khung vẽ. Không đổi mô phỏng, không nằm trong MODULE_ORDER.
// main.mjs: const amThanh = createAmThanh(ctx, { mucAm }); rồi gọi amThanh.cap() mỗi khung.
import { createMay } from './may.mjs';
import { TETHER, STASIS, RIFLE } from '../gear/so-tam.mjs';
import { DT } from '../core/loop.mjs';

const KHOAN = 'TOL-604'; // Thermal Cutter và Salvage Cutter có tiếng riêng ở đợt 2
const BAN = { [TETHER]: 'SFX_Tether_Fire', [STASIS]: 'SFX_Stasis_Fire', [RIFLE]: 'SFX_Rifle_Fire' };
const TAU = { TA01: 0, TA02: 1 }; // còi riêng của từng tàu, đúng thứ tự file
const NUT = { bam: [0, 1, 2], re: 3, dongY: 4, quayLai: 5 };
const NANG = 15; // Oxy mất một đòn từ mức này là đòn nặng (combat-driftlife.md 7b)
const DUNG = 0.3; // u/s, chậm hơn thì coi như đứng yên
const CAO_BAT = 0.35; // đầy vòng bắt thì cao độ tăng 35%

export function createAmThanh(ctx, {
  cuaSo = globalThis.window, mucAm = () => ({}),
  taoAC = () => new AudioContext({ latencyHint: 'interactive' }),
  layGoi = () => fetch('am-thanh/bo-am.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  ngau = Math.random,
} = {}) {
  let ac = null;
  let may = null; // có sau lần bấm đầu tiên và khi đã giải nén xong
  let mucCu = '';
  let xongMo = null;
  const doc = cuaSo?.document;

  const goi = Promise.resolve().then(layGoi).catch((err) => { console.warn(`Không có âm thanh: ${err.message}`); return null; });
  async function moRa() {
    ac = taoAC();
    const g = await goi;
    if (!g) return;
    const m = createMay(ac, { ngau });
    await m.nap(g);
    may = m;
  }
  const CU_CHI = ['pointerdown', 'keydown'];
  const mo = () => {
    if (ac) { if (ac.state === 'suspended' && !doc?.hidden) ac.resume(); return; }
    xongMo = moRa().catch((err) => console.warn(`Không mở được âm thanh: ${err.message}`));
  };
  for (const ten of CU_CHI) cuaSo?.addEventListener(ten, mo, true);
  doc?.addEventListener('visibilitychange', () => { if (ac) ac[doc.hidden ? 'suspend' : 'resume'](); });

  // Nút của giao diện. Bấm bằng chuột, phím hay tay cầm đều ra sự kiện click.
  const nutCua = (e) => { const b = e.target?.closest?.('button'); return b && !b.disabled ? b : null; };
  doc?.addEventListener('click', (e) => {
    const b = nutCua(e);
    if (b) may?.phat('SFX_UI_Click', { ban: b.dataset.lui ? NUT.quayLai : b.classList.contains('chinh') ? NUT.dongY : NUT.bam });
  }, true);
  let nutRe = null;
  doc?.addEventListener('pointerover', (e) => {
    const b = nutCua(e);
    if (b && b !== nutRe) may?.phat('SFX_UI_Click', { ban: NUT.re, muc: 0.4 });
    nutRe = b;
  }, true);

  const noiO = () => ctx.game?.where ?? 'trip';
  const dangBay = () => noiO() === 'trip' && ctx.trip?.state === 'flying';
  const nghe = (ten, fn) => ctx.events.on(ten, (d) => { if (may && dangBay()) fn(d ?? {}); });
  const trung = ({ oxyLoss }) => { if (oxyLoss > 0 && !ctx.player.invulnerable) may.phat('SFX_Player_Hit', { muc: oxyLoss >= NANG ? 1 : 0.7 }); };
  let vuaBat = false; // bắt được cũng làm nặng Cargo, không tính là nhặt
  nghe('player:dash', () => may.phat('SFX_Dash'));
  nghe('creature:hit', trung);
  nghe('hazard:hit', trung);
  nghe('gear:shot', ({ id }) => { if (BAN[id]) may.phat(BAN[id]); });
  nghe('node:damage', () => { if (ctx.gear?.slots?.[ctx.gear.active] === KHOAN) may.phat('SFX_Mine_Drill'); });
  nghe('node:done', ({ nodeId }) => { if (ctx.game && ctx.map.nodes.find((n) => n.id === nodeId)?.kind === 'Node') may.phat('SFX_Mine_Break'); });
  nghe('creature:captured', ({ id }) => {
    vuaBat = true;
    const sao = ctx.gear?.feedback?.find((f) => f.kind === 'captured' && f.id === id)?.star || 1;
    may.phat('SFX_Capture_Success', { ban: sao - 1 });
  });
  nghe('oxygen:warning', ({ level }) => { if (level === Math.round(nguong().thap * 100)) may.phat('SFX_Oxy_Beep'); });

  const so = (truong, bang = 'OxyWarningProfile') => ctx.params?.[`${bang}.${truong}`] ?? 0;
  const nguong = () => ({ thap: so('LowThreshold'), gap: so('CriticalThreshold'), nguy: so('EmergencyThreshold') });
  let bipLuc = -9; // giây mô phỏng của tiếng bíp gần nhất
  let cu = { kg: Infinity, phanh: false, toc: 0 };
  nghe('trip:start', () => { cu.kg = Infinity; }); // đồ mang sẵn lúc ra cửa không phải đồ vừa nhặt
  let tauDaKeu = { trade: null, id: new Set() };

  function cap() {
    if (!may) return;
    const m = mucAm();
    const khoa = JSON.stringify(m);
    if (khoa !== mucCu) { mucCu = khoa; may.datMuc(m); }

    const bay = dangBay() && !ctx.debug?.paused;
    const pl = ctx.player;
    const toc = bay ? Math.hypot(pl.vx - (pl.forceX ?? 0), pl.vz - (pl.forceZ ?? 0)) : 0; // chỉ phần tự bay, bị luồng cuốn thì bộ đẩy không kêu
    const max = ctx.params?.['PlayerMovement.MaxMoveSpeed'] ?? 5;
    may.lap('SFX_Thrust_Loop', toc > DUNG ? 0.25 + 0.75 * Math.min(1, toc / max) : 0, { cao: 0.92 + 0.12 * Math.min(1.5, toc / max) });

    const tia = ctx.gear?.beam;
    const giu = bay && tia && tia.state !== 'idle';
    may.lap('SFX_Tether_Hold_Loop', giu ? (tia.state === 'slipping' ? 0.45 : 1) : 0, { cao: 1 + CAO_BAT * (giu ? tia.progress : 0), tau: 0.05 });

    const n = nguong();
    const con = bay ? pl.oxygen / pl.oxygenMax : 1;
    may.lap('AMB_Helmet_Breath', bay ? 1 : 0, { ban: con <= n.nguy ? 3 : con <= n.gap ? 2 : con <= n.thap ? 1 : 0, tau: 0.4 });
    may.lap('AMB_Void_Outer', bay && ctx.map?.scene === 'wake' ? 1 : 0, { tau: 0.8 });
    may.lap('AMB_Station_Hum', ctx.game && noiO() !== 'trip' ? 1 : 0, { tau: 0.6 });

    if (bay) {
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

    if (ctx.trade !== tauDaKeu.trade) tauDaKeu = { trade: ctx.trade, id: new Set() };
    for (const { ship } of ctx.trade?.docks ?? []) {
      if (ship?.state !== 'docking' || tauDaKeu.id.has(ship.id)) continue;
      tauDaKeu.id.add(ship.id);
      may.phat('SFX_Ship_Dock', { ban: TAU[ship.type] ?? TAU.TA02 });
    }
  }

  return {
    cap,
    /** Phát một câu lồng tiếng (GD-128). dem: ArrayBuffer của file giọng. Chưa mở âm thì bỏ qua, chữ vẫn hiện. */
    async noi(dem) { return may ? may.noi(await ac.decodeAudioData(dem)) : null; },
    may: () => may,
    sanSang: () => xongMo,
  };
}
