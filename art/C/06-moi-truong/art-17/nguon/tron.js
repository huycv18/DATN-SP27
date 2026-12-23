const L=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=s});
const RD=(i,j,s)=>{let h=Math.imul(i*374761393+j*668265263+s*1274126177|0,1);h=Math.imul(h^h>>>13,1274126177);h^=h>>>16;return(h>>>0)/4294967296};
const chon=(i,j,s)=>{if(window.TOAN)return window.TOAN;const u=RD(i,j,s);return u<.6?'a':u<.85?'b':'c'};
async function bo(){const T={},S={};for(const v of['a','b','c']){T[v]=await L('ENV-03_top_'+v+'.png');S[v]=await L('ENV-03_side_'+v+'.png')}return{T,S}}
// ghép n x m ô vào một canvas theo pixel nguyên rồi mới chiếu, nên không hở khe giữa hai ô
function tam2(I,n,m,s,sang=1,ep=""){const w=864,h=I.a.height,c=document.createElement('canvas');c.width=w*n;c.height=h*m;const g=c.getContext('2d');for(let j=0;j<m;j++)for(let i=0;i<n;i++)g.drawImage(I[window.TOAN||ep[i]||chon(i,j,s)],i*w,j*h);
 if(sang<1){g.globalCompositeOperation='multiply';const x=Math.round(255*sang);g.fillStyle=`rgb(${x},${x},${x})`;g.fillRect(0,0,c.width,c.height)}return c}
