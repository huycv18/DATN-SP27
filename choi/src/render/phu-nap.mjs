export const CHO=3000;export function createPhuNap(){let map=null;let luc=null;let buoc=0;return(m,nay,thieu,soan=[])=>{if(m!==map){map=m;luc=nay;buoc=0;}
if(luc===null)return false;if(!buoc&&nay - luc<CHO&&thieu())return true;if(buoc<soan.length){if(soan[buoc]()!==false||nay - luc>=CHO)buoc++;return true;}
luc=null;return false;};}