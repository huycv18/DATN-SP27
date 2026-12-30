const DAI=4;const chiaDai=new WeakMap();function canhCungDai(vien,z){let o=chiaDai.get(vien);if(!o){o=new Map();for(let i=0,j=vien.length - 1;i<vien.length;j=i++){const[a,b]=[vien[i][1],vien[j][1]];for(let k=Math.floor(Math.min(a,b)/ DAI);k<=Math.floor(Math.max(a,b)/ DAI);k++){if(!o.has(k))o.set(k,[]);o.get(k).push(vien[i],vien[j]);}
}
chiaDai.set(vien,o);}
return o.get(Math.floor(z / DAI))??[];}
export function trongVien(vien,x,z){let trong=false;if(vien.length>40){const ds=canhCungDai(vien,z);for(let i=0;i<ds.length;i +=2){const[ax,az]=ds[i];const[bx,bz]=ds[i + 1];if((az>z)!==(bz>z)&&x<((bx - ax)*(z - az))/(bz - az)+ ax)trong=!trong;}
return trong;}
for(let i=0,j=vien.length - 1;i<vien.length;j=i++){const[ax,az]=vien[i];const[bx,bz]=vien[j];if((az>z)!==(bz>z)&&x<((bx - ax)*(z - az))/(bz - az)+ ax)trong=!trong;}
return trong;}
export function ganVien(vien,x,z){let best=Infinity;let qx=x;let qz=z;let canh=0;let tCanh=0;for(let i=0,j=vien.length - 1;i<vien.length;j=i++){const[ax,az]=vien[j];const dx=vien[i][0]- ax;const dz=vien[i][1]- az;const len=dx*dx + dz*dz;const t=len?Math.max(0,Math.min(1,((x - ax)*dx +(z - az)*dz)/ len)):0;const px=ax + t*dx;const pz=az + t*dz;const d=(px - x)**2 +(pz - z)**2;if(d<best){best=d;qx=px;qz=pz;canh=j;tCanh=t;}
}
return{x:qx,z:qz,d:Math.sqrt(best),canh,t:tCanh};}
export const khungVien=(vien)=>{const xs=vien.map((p)=>p[0]);const zs=vien.map((p)=>p[1]);return{minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs)};};export function khuTai(map,x,z){if(map?.areas)return map.areas.find((a)=>a.rings.some((r)=>trongVien(r,x,z)))??null;return(map?.zones??[]).find((o)=>x>=o.minX&&x<o.maxX&&z>=(o.minZ??-Infinity)&&z<(o.maxZ??Infinity))??null;}
export function luoiCachVien(vien,{minX,minZ,nx,nz,o},chiTrongNgoai=false){const d=new Float32Array(nx*nz).fill(Infinity);for(let j=0;j<nz;j++){const z=minZ +(j + 0.5)*o;const cat=[];for(let i=0,k=vien.length - 1;i<vien.length;k=i++){const[ax,az]=vien[i];const[bx,bz]=vien[k];if((az>z)!==(bz>z))cat.push(((bx - ax)*(z - az))/(bz - az)+ ax);}
cat.sort((a,b)=>a - b);for(let c=0;c + 1<cat.length;c +=2){for(let i=Math.max(0,Math.ceil((cat[c]- minX)/ o - 0.5));i<nx&&minX +(i + 0.5)*o<=cat[c + 1];i++)d[j*nx + i]=0;}
}
if(chiTrongNgoai)return d;const nho=(q,i,j,a,b)=>{if(i + a<0||i + a>=nx||j + b<0||j + b>=nz)return;const v=d[q + b*nx + a]+(a&&b?Math.SQRT2:1)*o;if(v<d[q])d[q]=v;};for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const q=j*nx + i;if(d[q]){nho(q,i,j,-1,0);nho(q,i,j,0,-1);nho(q,i,j,-1,-1);nho(q,i,j,1,-1);}}
for(let j=nz - 1;j>=0;j--)for(let i=nx - 1;i>=0;i--){const q=j*nx + i;if(d[q]){nho(q,i,j,1,0);nho(q,i,j,0,1);nho(q,i,j,1,1);nho(q,i,j,-1,1);}}
return d;}
export function luoiNgoaiVien(vien,luoi,xa=0){const d=luoiCachVien(vien,luoi,xa===0);const ra=new Uint8Array(d.length);for(let q=0;q<d.length;q++)if(d[q]>xa)ra[q]=1;return ra;}