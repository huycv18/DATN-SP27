const im=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';return x};
const Ls=y=>y>.008856?116*Math.cbrt(y)-16:903.3*y;
function phac(i){const x=cv(1920,1080);x.drawImage(i,0,0);const I=x.getImageData(0,0,1920,1080),d=I.data,T=[14,22,32,46,64,84],G=[18,44,78,118,168,214,250];for(let k=0;k<d.length;k+=4){const l=Ls(Y(d[k],d[k+1],d[k+2]));let q=0;while(q<6&&l>T[q])q++;d[k]=d[k+1]=d[k+2]=G[q]}x.putImageData(I,0,0);return x.canvas}
