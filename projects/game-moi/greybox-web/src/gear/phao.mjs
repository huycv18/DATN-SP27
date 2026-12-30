// GD-209 (ban-giao/playtest-160/day-ban.md): phao tập bắn cho người mới. Chỉ nằm ở ctx.gear.phao, không vào ctx.creatures
// nên không lọt vào mục tiêu, bản đồ, boss, bot hay bản lưu. Bản lưu chỉ giữ cờ tut.ban.
import { vongSang } from '../tools/chi-dan.mjs';

const XA_CUA = 16; // u từ cửa khí, theo hướng hai vòng sáng

export function chanPhao(ctx) {
  const { game: g, map } = ctx;
  if (!map?.spawn || map.scene === 'cinder' || g.flags?.daHoc?.['tut.ban'] || g.milestones?.['C1.8']) return null;
  const [v] = vongSang(map); // vòng đầu cách cửa 12 u
  if (!v) return null;
  const k = XA_CUA / 12;
  return { id: 'phao', phao: true, hp: 1, radius: 0.6, x: map.spawn.x + (v.x - map.spawn.x) * k, z: map.spawn.z + (v.z - map.spawn.z) * k };
}

export const mucTieu = (ctx) => (ctx.gear?.phao ? [...(ctx.creatures ?? []), ctx.gear.phao] : ctx.creatures ?? []);

/** Bắn trúng gì cũng là đã biết bắn. */
export function hocBan(ctx, hit) {
  ((ctx.game.flags ??= {}).daHoc ??= {})['tut.ban'] = 1;
  if (!ctx.gear.phao) return;
  if (hit.phao) ctx.gear.phaoVo = { x: hit.x, z: hit.z, tick: ctx.gear.tick }; // render vẽ mảnh văng
  ctx.gear.phao = null;
}
