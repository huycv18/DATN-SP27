const KHOA='novent.dev';let bat=false;let noiLuu=null;export const laDev=()=>bat;export function napDev(search,storage){noiLuu=storage??null;const v=new URLSearchParams(search??'').get('dev');bat=v==='1';if(v===null)try{bat=noiLuu?.getItem(KHOA)==='1';}catch{}
return bat;}
export function doiDev(){bat=!bat;try{noiLuu?.setItem(KHOA,bat?'1':'0');}catch{}
return bat;}