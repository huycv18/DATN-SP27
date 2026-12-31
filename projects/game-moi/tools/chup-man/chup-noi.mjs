// U-007: phần chup.mjs chưa có: phim mở đầu, cảnh ra vào trạm, từng nơi ngoài không gian, bốn nhân vật, từng loài, khách VIP. 1920 x 1080.
//   node projects/game-moi/tools/chup-man/chup-noi.mjs <thư mục ra> [nhóm ...]     chạy từ gốc bản sạch của bản cần chụp (git archive)
// Kê ảnh nào là gì vào noi.csv trong thư mục ra. Không sửa game.
import { appendFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { GB, GIUA, HONG, MOC, TRANG, moTrang } from './trang.mjs';

const [ra, ...chon] = process.argv.slice(2);
if (!ra) { console.log('dùng: chup-noi.mjs <thư mục ra> [nhóm ...]'); process.exit(1); }
const RA = resolve(ra); mkdirSync(RA, { recursive: true });
const KE = join(RA, 'noi.csv');
if (!existsSync(KE)) writeFileSync(KE, '\uFEFFImage,Group,What\n');
const { e, h, doi, duHinh, goc, dong } = await moTrang();
const loi = [];
let nhom = '';
// Màn đen hay màn chờ còn phủ thì nén rất nhỏ: chờ tới khi có cảnh thật, quá 40 giây là lỗi. Cảnh máy quay lia cũng chờ hết.
const luu = async (ten, la, nho = 0) => {
  if (nho) await doi('!greybox.ctx.phim?.dang()', 'hết cảnh máy quay', 20);
  let b = await e.chup();
  for (let i = 0; i < 40 && b.length < nho; i++) { await h.cho(1); b = await e.chup(); }
  if (b.length < nho) throw new Error('màn còn đen');
  writeFileSync(join(RA, `${nhom}_${ten}.png`), b); appendFileSync(KE, `${nhom}_${ten}.png,${nhom},"${la}"\n`); console.log('chụp', nhom, ten);
};
const thu = async (ten, viec) => { try { await viec(); } catch (l) { loi.push(`${nhom} ${ten}: ${l.message.split('\n')[0]}`); console.log('LỖI', loi.at(-1)); } };
const mo = async (url, caiDat = {}) => {
  await e.toi(`${goc}anh/bang-anh.json`);
  await e.chay(`localStorage.clear();localStorage.setItem('novent.caidat',${JSON.stringify(JSON.stringify({ chatLuong: 'dep', chatTay: true, giamChuyenDong: false, ...caiDat }))})`);
  await e.toi(goc + url);
  await doi(`window.greybox&&!document.getElementById('tai')&&(${url ? "greybox.ctx.game?.where==='station'&&greybox.ctx.tram" : "document.querySelector('.ui-mo-dau')"})`, 'mở game');
  await e.chay(TRANG);
  await doi('greybox.ctx.render.nhanVat||greybox.ctx.render.nguoi2d', 'hình nhân vật', 20);
};
const NHOM = {
  async phim() {
    await mo('');
    await h.js("greybox.ctx.events.on('phim:nhip',(o)=>{window.__p=o});1");
    await h.nut('Bắt đầu'); await h.nut('Bắt đầu');
    const GIUA_CANH = [3, 3, 3, 3.5, 3, 3.5, 2.5, 3]; // giây trong cảnh, đủ để phụ đề hiện
    for (let n = 1; n <= 8; n++) await thu(`Canh${n}`, async () => { await doi(`window.__p?.n===${n}&&__p.t>=${GIUA_CANH[n - 1]}`, `cảnh ${n}`, 60); await luu(`Canh${n}`, `Phim mở đầu, cảnh ${n} trên 8, khoảng giây ${GIUA_CANH[n - 1]} của cảnh`); });
  },
  async chuyen() {
    // Giữ đồng hồ của cảnh rồi đẩy tới đúng giây cần chụp, máy chậm hay nhanh đều ra một hình.
    const GIU = "(()=>{const c=greybox.ctx.chuyenCanh;c.tat=false;window.__b??=c.buoc;window.__s=0;c.buoc=()=>{};window.toiGiay=(s)=>{while(__s<s-1e-6){__b(0.02);__s+=0.02}return c.dang()};return 1})()";
    await mo('?choi=1');
    await h.js(`T.g(${JSON.stringify(GIUA)})`); await h.cho(0.4); await h.js("T.dung('cuakhi')"); await duHinh(); await h.js(GIU);
    await h.js("T.mo('cuakhi')"); await h.cho(1); await h.nut('Sẵn sàng');
    await doi("greybox.ctx.chuyenCanh.dang()==='ra'", 'cảnh ra', 10);
    for (const s of [0.4, 0.9, 1.7, 2.1]) await thu(`Ra_${s}`, async () => { await h.js(`toiGiay(${s})`); await h.cho(0.3); if (s > 1.3) await duHinh(); await luu(`Ra_${s}s`, `Ra khỏi trạm, giây ${s} trên 2,6`); });
    await h.js('toiGiay(4)'); await h.cho(1);
    await h.js("T.toi(greybox.ctx.params['ExtractionProfile.DoorX']+7,greybox.ctx.params['ExtractionProfile.DoorZ'])"); await h.cho(2); // cửa chỉ nhận lại khi người đã đi xa
    await h.js("T.toi(greybox.ctx.params['ExtractionProfile.DoorX'],greybox.ctx.params['ExtractionProfile.DoorZ'])"); await h.js('(()=>{const c=greybox.ctx.chuyenCanh;__s=0;return 1})()'); await h.cho(1); await h.phim('KeyE');
    await doi("greybox.ctx.chuyenCanh.dang()==='ve'", 'cảnh về', 15);
    for (const s of [0.4, 0.8, 1.5, 2.0]) await thu(`Ve_${s}`, async () => { await h.js(`toiGiay(${s})`); await h.cho(0.3); await duHinh(); await h.cho(1.5); await luu(`Ve_${s}s`, `Về trạm, giây ${s} trên 2,4`); });
  },
  async neo() {
    await mo('?choi=1');
    await h.js(`T.g(${JSON.stringify({ ...HONG, rooms: { KH04: true }, milestones: MOC(2) })})`); await h.js("greybox.ctx.game.flags.canh=['C1.2'];greybox.ctx.events.emit('game:changed',{})");
    for (const s of [2.5, 3, 3.5]) { await h.cho(s); await luu(`Canh_${s}`, 'Cảnh C1.2 sau khi sửa Khoang hãm xoay'); }
  },
  async bom() {
    await mo('?choi=1');
    await h.js(`T.g(${JSON.stringify(GIUA)})`); await h.cho(1); await h.js("T.dung('cuakhi')"); await h.js('greybox.ctx.game.oxy=greybox.ctx.game.oxy==null?120:greybox.ctx.game.oxy*0.4;greybox.ctx.game.oxy');
    await h.js('(()=>{const p=greybox.ctx.player;p.x=4.6;p.z=4.1;T.buoc(2);return 1})()'); await h.cho(2); await duHinh(); await luu('TramBom', 'Trạm bơm Oxy ở Cửa khí, bình còn 40%');
  },
  async noi() {
    await mo('?choi=1'); await h.js(`T.bay(${JSON.stringify(GIUA)})`); await h.cho(1); await duHinh(); await luu('BenEmber', 'Bến Station Ember, chỗ vừa ra');
    const VUNG = await h.js("(async()=>{const m=await (await fetch('anh/ui/tranh/map-vung.json')).json();return m.vung.map((v,i)=>{const p=v.vong_u.flat();return {ma:'VG'+(i+1),ten:v.ten,x:p.reduce((t,q)=>t+q[0],0)/p.length,z:p.reduce((t,q)=>t+q[1],0)/p.length}})})()");
    const CHO = await h.js("greybox.ctx.map.places.map((p)=>{const q=p.path[p.path.length>>1];return {ma:p.id,ten:p.ten??p.name??p.id,x:q[0],z:q[1]}})");
    for (const v of [...VUNG, ...CHO]) await thu(v.ma, async () => {
      await h.js('greybox.ctx.player.oxygen=greybox.ctx.player.oxygenMax');
      await h.js(`(async()=>{const { blocked } = await import('${GB}/gear/geometry.mjs');const m=greybox.ctx.map;
        for(const xa of [0,2,4,7,11,16,22,30])for(let i=0;i<16;i++){const a=i*Math.PI/8,x=${v.x}+Math.cos(a)*xa,z=${v.z}+Math.sin(a)*xa;if([0,1,2,3].every((k)=>!blocked(m,x,z,Math.cos(k*Math.PI/2),Math.sin(k*Math.PI/2),0.9)))return T.toi(x,z)}throw new Error('không có chỗ đứng')})()`);
      await h.cho(1.5); await duHinh(); await h.js('greybox.ctx.player.oxygen=greybox.ctx.player.oxygenMax'); await h.cho(0.3);
      await luu(v.ma, `${v.ten}, quanh (${Math.round(v.x)}; ${Math.round(v.z)})`, 5e5);
    });
    for (const id of ['DL-G01', 'DL-G02', 'DL-G04', 'DL-G05']) await thu(id, async () => {
      await h.js('greybox.ctx.player.oxygen=greybox.ctx.player.oxygenMax');
      if (!await h.js(`(async()=>{const c=greybox.ctx.creatures.find((o)=>o.speciesId==='${id}');if(!c)return 0;await T.canh(c,3.2);return 1})()`)) throw new Error('map này không có loài đó');
      await h.cho(0.3); await duHinh(); await h.js(`(async()=>{const c=greybox.ctx.creatures.find((o)=>o.speciesId==='${id}');if(c)await T.canh(c,3.2);return 1})()`); await h.cho(0.4); await luu(id, `Driftlife ${id} trong cảnh`);
    });
  },
  async nguoi() {
    for (const id of ['viet', 'niamh', 'jonas', 'mei']) await thu(id, async () => {
      await mo('?choi=1', { nhanVat: id });
      await h.js(`T.g(${JSON.stringify(GIUA)})`); await h.cho(0.5); await h.js('T.dung(null)'); await h.cho(1); await duHinh(); await luu(`${id}_tram`, `${id}, đồ trạm, ở Trung tâm`);
      await h.js(`T.bay(${JSON.stringify(GIUA)})`); await h.cho(2); await duHinh(); await luu(`${id}_ngoai`, `${id}, đồ ngoài không gian, ở bến`, 5e5);
    });
    await mo(''); await h.nut('Bắt đầu');
    for (const ten of ['Jonas', 'Mei']) await thu(ten, async () => { await h.nut(ten); await h.cho(0.6); await luu(`Poster_${ten}`, `Màn Thế giới mới, đang chọn ${ten}`); });
  },
  async vip() {
    const phien = (co) => h.js(`(async()=>{await T.g(${JSON.stringify({ ...GIUA, day: 9, phase: 'evening' })});const c=greybox.ctx,g=c.game;Object.assign(g.flags,${JSON.stringify(co)});g.storage.items['CGO-101']=9;const G=await import('${GB}/game/index.mjs');const r=G.moPhien(c,[{key:'CGO-101',qty:4}]);if(!r.ok)throw new Error(r.lyDo);return 1})()`);
    const xong = (ghePhien, soGhe = 0) => ({ buoc: 'xong', toi: 1, gapNgay: 1, soGhe, ghePhien });
    const XONG = { elonko: { fizzo: xong(-9), dobu: xong(-8) }, trumbo: { fizzo: xong(-8), dobu: xong(-9) } }; // ai ghé lâu hơn thì tới lượt
    for (const [ten, co] of Object.entries(XONG)) await thu(ten, async () => {
      await mo('?choi=1'); await phien(co); await h.cho(1);
      await h.js("(()=>{const t=greybox.ctx.trade;t.time=Math.max(t.time,t.duration*0.6);const p=t.layout.stash;Object.assign(t.player,{x:p.x+1,z:p.z+1,vx:0,vz:0});return 1})()");
      await doi('greybox.ctx.trade?.gheVip', 'khách ghé', 60); const ai = await h.js('greybox.ctx.trade.gheVip.ten'); await h.cho(1); await luu(`Ghe_${ten}`, `Khách VIP ghé cảng: ${ai}`);
    });
    for (const [ten, co] of [['elonko', { fizzo: { buoc: 'gap', canh: 'fizzo-gap' } }], ['trumbo', { fizzo: xong(-9), dobu: { buoc: 'gap', canh: 'dobu-gap' } }]]) await thu(ten, async () => {
      await mo('?choi=1'); await h.js(`T.g(${JSON.stringify({ ...GIUA, day: 9, phase: 'evening', flags: { ...GIUA.flags, ...co } })})`);
      await doi("document.querySelector('.ui-thoai')", 'thoại', 15); await h.cho(1); await duHinh(); await luu(`Gap_${ten}`, `Cảnh lần đầu gặp ${ten}`);
    });
  },
};
try {
  for (const [ten, viec] of Object.entries(NHOM)) if (!chon.length || chon.includes(ten)) { nhom = ten; await thu('cả nhóm', viec); }
} finally { await dong(); }
console.log(`${loi.length} lỗi`, loi);
process.exit(loi.length ? 1 : 0);
