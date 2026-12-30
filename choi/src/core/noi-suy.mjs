const XA=4;export function createNoiSuy(ds){let cu=new Map();return{nho(){cu=new Map();for(const v of ds())cu.set(v,[v.x,v.z]);},ve(k,ham){const that=[];for(const v of ds()){const c=cu.get(v);if(!c||Math.hypot(v.x - c[0],v.z - c[1])>XA)continue;that.push([v,v.x,v.z]);v.x=c[0]+(v.x - c[0])*k;v.z=c[1]+(v.z - c[1])*k;}
try{return ham();}finally{for(const[v,x,z]of that){v.x=x;v.z=z;}}
},};}