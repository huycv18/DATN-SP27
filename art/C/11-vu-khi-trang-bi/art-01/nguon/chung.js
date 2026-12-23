const rad=d=>d*Math.PI/180;
function anh(mon,deg,cao,den){const b=caoThan(rad(deg)),s=cao/(b[3]-b[1]),W=Math.ceil(cao*2.6),H=Math.ceil(cao*2),v=document.createElement('canvas');v.width=W;v.height=H;const g=v.getContext('2d');
 vietIso(rad(deg),mon).draw(g,Math.round(W*.40-(b[0]+b[2])/2*s),Math.round(H/2-(b[1]+b[3])/2*s),s,den?'#0d0d0d':null);return v;}
// in ảnh thật ở cỡ px gốc rồi phóng không làm mượt
function dan(g,v,cx,cy,z=1){g.imageSmoothingEnabled=false;g.drawImage(v,Math.round(cx-v.width*z*.40),Math.round(cy-v.height*z/2),v.width*z,v.height*z);}
