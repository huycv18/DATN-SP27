// GD-197: thử mẫu 3D Lead tự làm (Meshy), chỉ khi mở trang với ?niamh3d=1. Đọc đúng phần GLB hai file này dùng:
// một skin, thuộc tính liền nhau, khóa rotation và translation, một ảnh. _INK là độ đậm nét viền từng đỉnh.
import { VIEN, NGAT } from './mau.mjs';

const KIEU = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const SO = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };

export function docGlb(buf) {
  const v = new DataView(buf);
  if (v.getUint32(0, true) !== 0x46546c67) throw new Error('không phải GLB');
  const n = v.getUint32(12, true);
  const j = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, n)));
  const goc = 28 + n;
  const khuc = (i) => { const b = j.bufferViews[i]; if (b.byteStride) throw new Error('GLB xen kẽ, chưa đọc'); return buf.slice(goc + (b.byteOffset ?? 0), goc + (b.byteOffset ?? 0) + b.byteLength); };
  const so = (i) => { const a = j.accessors[i]; return new KIEU[a.componentType](khuc(a.bufferView), a.byteOffset ?? 0, a.count * SO[a.type]); };
  return { j, so, khuc };
}

const DINH = `
#include <common>
#include <skinning_pars_vertex>
attribute float muc;
uniform float net;
varying vec2 vUv; varying vec3 vN;
void main() {
  vUv = uv;
  vec3 objectNormal = normal;
#include <skinbase_vertex>
#include <skinnormal_vertex>
  vN = normalize(normalMatrix * objectNormal);
  vec3 transformed = position + normal * net * muc;
#include <skinning_vertex>
  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}`;
// Cùng một bậc sáng tối với nhân vật đang có (khoi.mjs).
const MANH = `
uniform sampler2D hinh; uniform vec3 ngat; uniform float mucNgat; uniform float sang; uniform float duc;
varying vec2 vUv; varying vec3 vN;
void main() {
  vec3 c = texture2D(hinh, vUv).rgb;
  float d = dot(normalize(vN), normalize(vec3(-0.55, 0.3, 0.78)));
  c *= mix(mix(vec3(0.74, 0.71, 0.84), vec3(1.0), smoothstep(-0.08, 0.0, d)), vec3(1.0), sang);
  gl_FragColor = vec4(mix(c, ngat, mucNgat), duc);
}`;
const NET_MANH = 'uniform vec3 mau; void main() { gl_FragColor = vec4(mau, 1.0); }';
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Dựng một mẫu: { goc, dat(ten, dt, tocDo), datNet(u), datNgat, H, dongTac } */
export async function dungMeshy(T, buf, cao) {
  const { j, so, khuc } = docGlb(buf);
  const anh = await createImageBitmap(new Blob([khuc(j.images[0].bufferView)], { type: j.images[0].mimeType }));
  const hinh = new T.Texture(anh);
  Object.assign(hinh, { flipY: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 4, needsUpdate: true });
  const chung = { net: { value: 0 }, mucNgat: { value: 0 } };
  const chat = (vs, fs, them, khac = {}) => new T.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: them, ...khac });
  const vien = chat(DINH, NET_MANH, { net: chung.net, mau: { value: new T.Vector3(...rgb(VIEN)) } }, { side: T.BackSide });
  const than = (sang, duc) => chat(DINH, MANH, { hinh: { value: hinh }, ngat: { value: new T.Vector3(...rgb(NGAT)) }, mucNgat: chung.mucNgat, net: { value: 0 }, sang: { value: sang }, duc: { value: duc } },
    { side: T.DoubleSide, transparent: duc < 1, depthWrite: duc >= 1 });

  const nut = j.nodes.map((n) => {
    const o = j.skins[0].joints.includes(j.nodes.indexOf(n)) ? new T.Bone() : new T.Group();
    o.name = (n.name ?? '').replace(/\./g, '_'); // dấu chấm làm PropertyBinding hiểu sai tên
    if (n.translation) o.position.fromArray(n.translation);
    if (n.rotation) o.quaternion.fromArray(n.rotation);
    if (n.scale) o.scale.fromArray(n.scale);
    return o;
  });
  j.nodes.forEach((n, i) => (n.children ?? []).forEach((c) => nut[i].add(nut[c])));
  const trong = new T.Group();
  for (const i of j.scenes[0].nodes) trong.add(nut[i]);
  trong.updateMatrixWorld(true);
  const nguoc = so(j.skins[0].inverseBindMatrices);
  const khung = new T.Skeleton(j.skins[0].joints.map((i) => nut[i]), j.skins[0].joints.map((_, i) => new T.Matrix4().fromArray(nguoc, i * 16)));
  let [day, dinh, tamGiac] = [Infinity, -Infinity, 0];
  for (const p of j.meshes[0].primitives) {
    const g = new T.BufferGeometry();
    for (const [ten, moi, n] of [['POSITION', 'position', 3], ['NORMAL', 'normal', 3], ['TEXCOORD_0', 'uv', 2], ['JOINTS_0', 'skinIndex', 4], ['WEIGHTS_0', 'skinWeight', 4], ['_INK', 'muc', 1]]) g.setAttribute(moi, new T.BufferAttribute(so(p.attributes[ten]), n));
    g.setIndex(new T.BufferAttribute(so(p.indices), 1));
    day = Math.min(day, j.accessors[p.attributes.POSITION].min[1]);
    dinh = Math.max(dinh, j.accessors[p.attributes.POSITION].max[1]);
    tamGiac += g.index.count / 3;
    const m = j.materials[p.material];
    const kinh = m.alphaMode === 'BLEND';
    for (const c of [than(m.emissiveFactor ? 1 : 0, kinh ? m.pbrMetallicRoughness.baseColorFactor[3] : 1), ...(kinh ? [] : [vien])]) {
      const l = new T.SkinnedMesh(g, c);
      l.frustumCulled = false;
      trong.add(l);
      l.bind(khung, new T.Matrix4());
    }
  }
  const tiLe = cao / (dinh - day);
  trong.scale.setScalar(tiLe);
  const goc = new T.Group();
  goc.add(trong);

  const dongTac = Object.fromEntries(j.animations.map((a) => [a.name, new T.AnimationClip(a.name, -1, a.channels.map((c) => {
    const s = a.samplers[c.sampler];
    const [Loai, thuoc] = c.target.path === 'rotation' ? [T.QuaternionKeyframeTrack, 'quaternion'] : [T.VectorKeyframeTrack, c.target.path === 'scale' ? 'scale' : 'position'];
    return new Loai(`${nut[c.target.node].uuid}.${thuoc}`, so(s.input), so(s.output));
  }))]));
  const mixer = new T.AnimationMixer(trong);
  const viec = Object.fromEntries(Object.entries(dongTac).map(([ten, c]) => [ten, mixer.clipAction(c)]));
  let dang = null;
  return {
    goc, tamGiac, tiLe, ten: Object.keys(dongTac),
    dat(ten, dt, nhip = 1) {
      const moi = viec[ten] ?? viec.Idle;
      if (moi !== dang) { moi.reset().setEffectiveWeight(1).play(); if (dang) dang.crossFadeTo(moi, 0.2, false); dang = moi; }
      moi.timeScale = nhip;
      mixer.update(dt);
    },
    datNet(u) { chung.net.value = u / tiLe; },
    datNgat(v) { chung.mucNgat.value = v; },
  };
}

/** Hai mẫu của Niamh: trong trạm đứng, đi, chạy theo tốc độ thật, ngoài vũ trụ lơ lửng. Quay mặt theo hướng đi hoặc hướng ngắm. */
export async function taoNiamhMeshy(T, cao) {
  const tai = async (ten) => { const r = await fetch(`anh/thu-3d/${ten}.glb`); if (!r.ok) throw new Error(`thiếu anh/thu-3d/${ten}.glb`); return dungMeshy(T, await r.arrayBuffer(), cao); };
  const mau = { tram: await tai('niamh-tram'), ngoai: await tai('niamh-ngoai') };
  let goc = null;
  return {
    mau,
    dat(bo, pl, dt) {
      const m = mau[bo];
      const v = Math.hypot(pl.vx, pl.vz);
      const [x, z] = bo === 'tram' ? (v > 0.1 ? [pl.vx, pl.vz] : [pl.nhinX || pl.faceX, pl.nhinZ || pl.faceZ || 0]) : [pl.faceX, pl.faceZ];
      const dich = Math.atan2(x, -z); // trục Z của game ngược three.js
      goc = goc === null ? dich : goc + Math.atan2(Math.sin(dich - goc), Math.cos(dich - goc)) * Math.min(1, dt * 12);
      m.goc.rotation.y = goc;
      // Nhịp chân theo tốc độ: Walk hợp chừng 1,2 u/s, Run chừng 3 u/s (đo bằng mắt, chỉnh khi Art soi).
      if (bo === 'ngoai') m.dat('Float', dt);
      else if (v <= 0.1) m.dat('Idle', dt);
      else if (v < 2) m.dat('Walk', dt, v / 1.2);
      else m.dat('Run', dt, v / 3);
      return m;
    },
  };
}
