// Kéo buồng ngủ đông. ctx.tow là của Dev 2: { attachedId, pods: [{ id, x, z, delivered }] }.
// Dây không co giãn, buồng không va chạm.

const RECEIPT_BEACON = 'B1'; // mô tả 6.3: đưa buồng vào quanh B1 là xong

const podProps = (map) => (map.props || []).filter((o) => o.type === 'TowPod');

// Buồng mới thấy thì lấy vị trí đầu từ props. Buồng đã biết giữ chỗ đang nằm, kể cả khi đổi cảnh.
export function syncPods(ctx) {
  for (const o of podProps(ctx.map)) {
    if (!ctx.tow.pods.some((p) => p.id === o.id)) ctx.tow.pods.push({ id: o.id, x: o.x, z: o.z, delivered: false });
  }
}

export function resetTow(ctx) {
  ctx.tow = Object.assign(ctx.tow || {}, { attachedId: null, pods: [] });
  syncPods(ctx);
}

// Buồng của cảnh đang đứng mà còn kéo được.
export function scenePods(ctx) {
  const here = new Set(podProps(ctx.map).map((o) => o.id));
  return ctx.tow.pods.filter((p) => here.has(p.id) && !p.delivered);
}

// Sau khi người đã di chuyển: xa quá dây thì kéo thẳng buồng về, vào điểm tiếp nhận thì xong.
export function dragPod(ctx, p) {
  const pod = ctx.tow.pods.find((o) => o.id === ctx.tow.attachedId);
  if (!pod) return;
  const me = ctx.player;
  const dx = pod.x - me.x;
  const dz = pod.z - me.z;
  const len = Math.hypot(dx, dz);
  if (len > p.rope) {
    pod.x = me.x + (dx / len) * p.rope;
    pod.z = me.z + (dz / len) * p.rope;
  }
  const home = (ctx.map.beacons || []).find((b) => b.id === RECEIPT_BEACON);
  if (home && Math.hypot(pod.x - home.x, pod.z - home.z) <= p.receipt) {
    pod.delivered = true;
    ctx.events.emit('tow:delivered', {});
    ctx.tow.attachedId = null;
  }
}
