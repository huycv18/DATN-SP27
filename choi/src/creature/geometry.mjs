import{contactWith}from '../player/collision.mjs';import{ganVien,trongVien}from '../map/vien.mjs';const blockers=(map)=>[map.solids??[],(map.doors??[]).filter((d)=>!d.open)];function segmentHits(s,ax,az,bx,bz){if(s.shape==='circle'){const dx=bx - ax;const dz=bz - az;const t=Math.max(0,Math.min(1,((s.x - ax)*dx +(s.z - az)*dz)/(dx*dx + dz*dz||1)));return Math.hypot(ax + dx*t - s.x,az + dz*t - s.z)<s.r;}
const rad=((s.rotDeg||0)*Math.PI)/ 180;const c=Math.cos(rad);const sn=Math.sin(rad);const local=(x,z)=>[(x - s.x)*c +(z - s.z)*sn,-(x - s.x)*sn +(z - s.z)*c];const a=local(ax,az);const b=local(bx,bz);const half=[s.w / 2,s.d / 2];let enter=0;let leave=1;for(let i=0;i<2;i++){const d=b[i]- a[i];if(Math.abs(d)<1e-9){if(Math.abs(a[i])>=half[i])return false;continue;}
const t1=(-half[i]- a[i])/ d;const t2=(half[i]- a[i])/ d;enter=Math.max(enter,Math.min(t1,t2));leave=Math.min(leave,Math.max(t1,t2));if(enter>leave)return false;}
return true;}
export function lineOfSight(map,ax,az,bx,bz){const reach=Math.hypot(bx - ax,bz - az);for(const list of blockers(map)){for(const s of list){if(s.kind==='Invisible')continue;const size=s.shape==='circle'?s.r:(s.w + s.d)/ 2;if(Math.abs((ax + bx)/ 2 - s.x)>reach / 2 + size||Math.abs((az + bz)/ 2 - s.z)>reach / 2 + size)continue;if(segmentHits(s,ax,az,bx,bz))return false;}
}
return true;}
const O=8;const LE=3;const chiaO=new WeakMap();function vatQuanh(solids,x,z,r){if(r>LE||solids.length<40)return solids;let o=chiaO.get(solids);if(o?.n!==solids.length){o={n:solids.length,ds:new Map()};for(const s of solids){const k=LE +(s.shape==='circle'?s.r:(s.w + s.d)/ 2);for(let i=Math.floor((s.x - k)/ O);i<=Math.floor((s.x + k)/ O);i++)for(let j=Math.floor((s.z - k)/ O);j<=Math.floor((s.z + k)/ O);j++){const khoa=i*4096 + j;if(!o.ds.has(khoa))o.ds.set(khoa,[]);o.ds.get(khoa).push(s);}
}
chiaO.set(solids,o);}
return o.ds.get(Math.floor(x / O)*4096 + Math.floor(z / O))??[];}
function deepest(map,x,z,r){let best=null;const[vat,cua]=blockers(map);for(const list of[vatQuanh(vat,x,z,r),cua]){for(const s of list){const reach=r +(s.shape==='circle'?s.r:(s.w + s.d)/ 2);if(Math.abs(x - s.x)>reach||Math.abs(z - s.z)>reach)continue;const c=contactWith(s,x,z,r);if(c&&(!best||c.pen>best.pen))best=c;}
}
return best;}
const areas=new WeakMap();function area(map){if(!map.chunks?.length)return map.bounds;if(!areas.has(map)){areas.set(map,{minX:Math.min(...map.chunks.map((c)=>c.x)),maxX:Math.max(...map.chunks.map((c)=>c.x + c.w)),minZ:Math.min(...map.chunks.map((c)=>c.z)),maxZ:Math.max(...map.chunks.map((c)=>c.z + c.d)),});}
return areas.get(map);}
const banCuaKhi=(map)=>map.rim?.vien?map.banKinhCuaKhi??0:0;const cachCuaKhi=(map,x,z)=>Math.hypot(x - map.spawn.x,z - map.spawn.z);export const trongCuaKhi=(map,x,z,r=0)=>banCuaKhi(map)>0&&cachCuaKhi(map,x,z)<banCuaKhi(map)+ r;function dayRaCuaKhi(map,p,ban,tu){if(cachCuaKhi(map,p.x,p.z)>=ban)return p;const{x,z}=map.spawn;const goc=p.x===x&&p.z===z?tu:p;const g=Math.atan2(goc.z - z,goc.x - x);return{x:x + ban*Math.cos(g),z:z + ban*Math.sin(g)};}
export const dichNgoaiCua=(map,p,r,tu)=>banCuaKhi(map)>0?dayRaCuaKhi(map,p,banCuaKhi(map)+ r,tu):p;const clampToMap=(map,p,r,ban,tu)=>{if(map.rim?.vien){if(!trongVien(map.rim.vien,p.x,p.z)){const q=ganVien(map.rim.vien,p.x,p.z);const k=(q.d + r)/(q.d||1);p.x +=(q.x - p.x)*k;p.z +=(q.z - p.z)*k;}
if(ban)Object.assign(p,dayRaCuaKhi(map,p,ban,tu));return;}
const b=area(map);if(!b)return;p.x=Math.max(b.minX + r,Math.min(b.maxX - r,p.x));p.z=Math.max(b.minZ + r,Math.min(b.maxZ - r,p.z));};export function slide(map,x,z,dx,dz,r,quaCua=false){const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/(r*0.5||0.1)));const p={x,z};const cua=quaCua?0:banCuaKhi(map);for(let i=0;i<steps;i++){const from={...p};const ban=cua&&Math.min(cua + r,cachCuaKhi(map,from.x,from.z));p.x +=dx / steps;p.z +=dz / steps;clampToMap(map,p,r,ban,from);let c=deepest(map,p.x,p.z,r);for(let k=0;c&&k<4;k++){p.x +=c.nx*(c.pen + 1e-4);p.z +=c.nz*(c.pen + 1e-4);c=deepest(map,p.x,p.z,r);}
if((c&&c.pen>1e-3)||(ban&&cachCuaKhi(map,p.x,p.z)<ban - 1e-6))return from;}
return p;}
export const isFree=(map,x,z,r)=>!deepest(map,x,z,r);export function oDuoc(map,x,z,r,quaCua=false){if(map.rim?.vien){if(!trongVien(map.rim.vien,x,z))return false;}else{const b=area(map);if(b&&(x<b.minX + r||x>b.maxX - r||z<b.minZ + r||z>b.maxZ - r))return false;}
return(quaCua||!trongCuaKhi(map,x,z,r))&&isFree(map,x,z,r);}