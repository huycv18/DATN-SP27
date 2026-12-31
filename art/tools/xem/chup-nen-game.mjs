// Từ gốc repo: node art/tools/xem/chup-nen-game.mjs <thư mục ra có sẵn>  Chụp game thật ở 750x260 mật độ 3 tại nhiều chỗ, ghi.json cho chỗ đứng của người (tọa độ khung, nhân 0,722 ra px ảnh)
import { writeFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url';
const { GIUA, TRANG, moTrang } = await import(pathToFileURL(process.cwd() + '/projects/game-moi/tools/chup-man/trang.mjs')); const RA = process.argv[2];
const { e, h, doi, goc, dong } = await moTrang({ hanGio: 280 }); const ghi = {};
try {
  await e.lenh('Emulation.setDeviceMetricsOverride', { width: 750, height: 260, deviceScaleFactor: 3, mobile: true, screenOrientation: { type: 'landscapePrimary', angle: 90 } }); await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await e.toi(`${goc}?choi=1`); await doi("window.greybox&&!document.getElementById('tai')&&greybox.ctx.tram", 'mở'); await h.js(TRANG); await doi('greybox.ctx.render.nhanVat||greybox.ctx.render.nguoi2d', 'người', 20); await h.js(`T.bay(${JSON.stringify(GIUA)})`); await h.cho(2);
  const S0 = await h.js('[greybox.ctx.map.spawn.x,greybox.ctx.map.spawn.z]'); const nut = await h.js("greybox.ctx.map.nodes.filter((n)=>!n.done).map((n)=>[n.kind,n.contentId,n.x,n.z])");
  const loai = {}; for (const n of nut) (loai[n[1]] ??= []).push(n); console.log(JSON.stringify(Object.entries(loai).map(([k, v]) => [k, v.length])));
  const cho = [['cua', S0[0], S0[1]], ['benA', S0[0] + 4, S0[1] - 4], ['benB', S0[0] - 5, S0[1] - 2], ['benC', S0[0] + 2, S0[1] + 5]]; for (const [k, v] of Object.entries(loai).slice(0, 7)) cho.push([k, v[0][2] + 1.2, v[0][3] + 1.2]);
  for (const [ten, x, z] of cho) { await h.js(`T.toi(${x},${z})`); await h.cho(2.2); await h.duHinh().catch(() => 0); ghi[ten] = await h.js(`(()=>{const c=greybox.ctx,p=c.camera.toScreen(c.player.x,c.player.z,0.3),q=c.camera.toScreen(c.player.x,c.player.z,0),r=c.render.canvas.getBoundingClientRect();return {a:[p.x,p.y],chan:[q.x,q.y],rong:r.width,cao:r.height,cw:c.render.canvas.width,ch:c.render.canvas.height,k:c.camera.scale()}})()`); writeFileSync(`${RA}/${ten}.png`, await e.chup()); console.log(ten, JSON.stringify(ghi[ten])); }
} catch (l) { console.log(l.message.slice(0, 300)); } finally { writeFileSync(`${RA}/ghi.json`, JSON.stringify(ghi)); await dong(); }
process.exit(0);
