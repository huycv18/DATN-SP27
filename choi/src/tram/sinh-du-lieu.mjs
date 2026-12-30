import{existsSync,readFileSync,writeFileSync}from 'node:fs';import{inflateSync}from 'node:zlib';const TRANH=new URL('../../anh/ui/tranh/',import.meta.url);const json=(ten)=>JSON.parse(readFileSync(new URL(ten,TRANH),'utf8'));const O=2;const CAO_VACH=76;const khoang=json('khoang.json').khoang;const{manh,co,goc=[co[0]/ 2,co[1]/ 2]}=json('tram-che.json');const vachSau=manh.filter((m)=>m.khoang!=='HUB'&&/-(dong|tay)-bac$/.test(m.ma)).map((m)=>m.chan);const sauVach=(x,y)=>vachSau.some(([[ax,ay],[bx,by]])=>{if(x<ax||x>bx)return false;const day=ay +((by - ay)*(x - ax))/(bx - ax);return y<day&&y>day - CAO_VACH;});function docXam(ten){const b=readFileSync(new URL(ten,TRANH));const[w,h]=[b.readUInt32BE(16),b.readUInt32BE(20)];if(b[24]!==8||b[25]!==0||b[28]!==0)throw new Error(`${ten}: cần PNG xám 8 bit, không xen dòng`);const khuc=[];for(let i=8;i<b.length;){const n=b.readUInt32BE(i);if(b.toString('latin1',i + 4,i + 8)==='IDAT')khuc.push(b.subarray(i + 8,i + 8 + n));i +=n + 12;}
const tho=inflateSync(Buffer.concat(khuc));const px=new Uint8Array(w*h);for(let y=0;y<h;y++){const loc=tho[y*(w + 1)];for(let x=0;x<w;x++){const a=x?px[y*w + x - 1]:0;const t=y?px[(y - 1)*w + x]:0;const c=x&&y?px[(y - 1)*w + x - 1]:0;const[pa,pb,pc]=[Math.abs(t - c),Math.abs(a - c),Math.abs(a + t - 2*c)];px[y*w + x]=tho[y*(w + 1)+ 1 + x]+[0,a,t,(a + t)>>1,pa<=pb&&pa<=pc?a:pb<=pc?t:c][loc];}
}
return{w,h,px};}
function taoLuoi(ten){const{w,h,px}=docXam(ten);const[nx,ny]=[Math.ceil(w / O),Math.ceil(h / O)];const o=new Uint8Array(nx*ny).fill(1);for(let i=0;i<px.length;i++)if(px[i]<128)o[Math.floor(Math.floor(i / w)/ O)*nx + Math.floor((i%w)/ O)]=0;for(let i=0;i<o.length;i++)if(o[i]&&sauVach(((i%nx)+ 0.5)*O,(Math.floor(i / nx)+ 0.5)*O))o[i]=0;const mang=new Int32Array(nx*ny);const co=[0];for(let i=0;i<o.length;i++){if(!o[i]||mang[i])continue;const ma=co.length;const cho=[i];mang[i]=ma;for(let k=0;k<cho.length;k++)for(const j of[cho[k]- 1,cho[k]+ 1,cho[k]- nx,cho[k]+ nx])if(o[j]&&!mang[j]){mang[j]=ma;cho.push(j);}
co.push(cho.length);}
const lon=co.indexOf(Math.max(...co));console.log(ten,'các mảng liền (ô):',co.slice(1).join(', '));return{nx,ny,o:mang.map((m)=>Number(m===lon))};}
function nen({nx,ny,o}){const ra=[];for(let y=0;y<ny;y++){const dong=[];for(let x=0;x<=nx;x++)if(!!(x<nx&&o[y*nx + x])!==!!(x>0&&o[y*nx + x - 1]))dong.push(x);if(dong.length)ra.push([y,...dong]);}
return ra;}
const vatCua=(kh)=>{const f=new URL(`../../anh/canh/${kh}-da-sua.json`,import.meta.url);if(!existsSync(f))return[];return Object.entries(JSON.parse(readFileSync(f,'utf8')).images)
.filter(([k,e])=>e.foot&&!/Vách|Trụ|[Cc]ửa|Vòm|Ghế|Khăn/.test(k)).map(([,e])=>[...e.foot[0],...e.foot[2]]);};const vat=Object.fromEntries(['HUB',...Object.keys(khoang)].map((kh)=>[kh,vatCua(kh)]).filter(([,d])=>d.length));const[hong,daSua]=['tram-san-hong.png','tram-san-da-sua.png'].map(taoLuoi);writeFileSync(new URL('./du-lieu.mjs',import.meta.url),`// Sinh bằng sinh-du-lieu.mjs từ anh/ui/tranh/, đừng sửa tay.
export const O = ${O}; // px tranh mỗi ô
export const [NX, NY] = [${hong.nx}, ${hong.ny}];
export const CO = [${co}]; // cỡ tranh, px
export const GOC = [${goc}]; // điểm trên tranh là gốc tọa độ của trạm, lấy ở "goc" trong tram-che.json, không khai thì giữa tranh
// Mỗi dòng: [y, x đầu, x cuối, ...] tính bằng ô.
export const SAN_HONG = ${JSON.stringify(nen(hong))};
export const SAN_DA_SUA = ${JSON.stringify(nen(daSua))};
// Máy và bàn trong từng phòng bản đã sửa: [x0, z0, x1, z1], u của trạm.
export const VAT = ${JSON.stringify(vat)};
// Vòng tường từng khoang, px tranh.
export const VONG = {
${Object.entries(khoang).map(([k,v])=>`  ${k}: ${JSON.stringify(v.vong)},`).join('\n')}
};
// Huy hiệu hỏng của từng khoang.
export const HUY_HIEU = ${JSON.stringify(Object.fromEntries(Object.entries(khoang).map(([k,v])=>[k,v.huy_hieu])))};
`);