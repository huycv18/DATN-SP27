# in ra JSON lines cho vectorcraft-cli run. mode: chu | logo ; pa: 1|2 ; ri: 0|1
function P(str,  a,n,i,d,b){ n=split(str,a," "); d=""; for(i=1;i<=n;i++){split(a[i],b,","); d=d (i==1?"M":"L") sprintf("%.2f %.2f ",OX+b[1]*SC,OY+b[2]*SC)} return d "Z " }
function C(x1,y1,x2,y2,x3,y3){ return sprintf("C%.2f %.2f %.2f %.2f %.2f %.2f ",OX+x1*SC,OY+y1*SC,OX+x2*SC,OY+y2*SC,OX+x3*SC,OY+y3*SC)}
function M(c,x,y){ return sprintf("%s%.2f %.2f ",c,OX+x*SC,OY+y*SC)}
function out(d,name){ printf "{\"command\":\"path.create\",\"params\":{\"closed\":true,\"d\":\"%s\"}}\n",d; if(name!="") printf "{\"command\":\"object.setProps\",\"params\":{\"name\":\"%s\"}}\n",name }
function tT(x){ OX+=x*SC; out(P("0,0 290,0 290,76 189,76 189,300 129,300 101,272 101,76 28,76 0,48"),"T"); OX-=x*SC }
function tH(x){ OX+=x*SC; out(P("0,0 88,0 88,112 196,112 196,0 284,0 284,300 224,300 196,272 196,188 88,188 88,300 28,300 0,272"),"H"); OX-=x*SC }
function tE(x){ OX+=x*SC; out(P("0,0 250,0 250,76 88,76 88,112 234,112 234,188 88,188 88,224 250,224 250,300 28,300 0,272"),"E"); OX-=x*SC }
function the(){ tT(0); tH(318); tE(630) }
function novent(  d,k,R,r){
  out(P("0,0 100,0 300,200 300,300 282,300 88,106 88,300 28,300 0,272"),"N1")
  R=84;r=34;k=.4477
  d=M("M",250,R) C(250,R*k,250+R*k,0,250+R,0) M("L",556,0) M("L",556,300-R) C(556,300-R*k,556-R*k,300,556-R,300) M("L",282,300) M("L",250,268) "Z "
  d=d M("M",338,76+r) M("L",338,224-r) C(338,224-r*k,338+r*k,224,338+r,224) M("L",468-r,224) C(468-r*k,224,468,224-r*k,468,224-r) M("L",468,76+r) C(468,76+r*k,468-r*k,76,468-r,76) M("L",338+r,76) C(338+r*k,76,338,76+r*k,338,76+r) "Z "
  out(d,"O")
  out(P("540,0 560,0 584,76 540,76"),"noi O-V")
  out(P("552,0 648,0 738,214 828,0 924,0 798,300 694.24,300 666.24,272"),"V")
  out(P("880,0 930,0 930,76 880,76"),"noi V-E")
  tE(920)
  OX+=1198*SC; out(P("0,0 100,0 212,112 212,0 300,0 300,300 240,300 212,272 212,230 88,106 88,300 28,300 0,272"),"N2"); OX-=1198*SC
  tT(1526)
}
function blob(x,y,r,  n,i,a,q,d,el,ro){ n=(r>3.4?8:5)+int(rand()*4); el=.55+rand()*.45; ro=rand()*6.28; d=""
  for(i=0;i<n;i++){a=6.2832*i/n; q=r*(.5+rand()*.75); px=q*cos(a); py=q*sin(a)*el; d=d (i==0?"M":"L") sprintf("%.1f %.1f ",x+px*cos(ro)-py*sin(ro),y+px*sin(ro)+py*cos(ro))} return d "Z " }
function rust(x0,y0,w,h,cnt,k,  i,x,v,nz,p,r,d){ d=""; i=0
  while(i<cnt){ x=rand(); v=rand(); nz=.5+.25*sin(x*w/61+v*5)+.25*sin(x*w/23-v*9+2); p=(.025+.975*v^2.8)*(.35+1.0*nz); if(rand()>p) continue
    r=1.5+2.2*rand(); if(rand()<.075) r=3.5+rand()*(1.5+6*v); d=d blob(x0+x*w,y0+v*(h+3*k),r*k); i++ }
  return d }
function scratch(x,y,l,a,t,  dx,dy){ dx=cos(a);dy=sin(a); return sprintf("M%.1f %.1f L%.1f %.1f L%.1f %.1f L%.1f %.1f Z ",x,y,x+dx*l*.5-dy*t,y+dy*l*.5+dx*t,x+dx*l,y+dy*l,x+dx*l*.45+dy*t*.6,y+dy*l*.45-dx*t*.6) }
BEGIN{ srand(1127); W=(pa==1)?2896:1856; H=(pa==1)?340:540
  printf "{\"command\":\"file.new\",\"params\":{\"name\":\"logo-%s\",\"width\":%d,\"height\":%d,\"units\":\"Pixels\",\"colorMode\":\"rgb\",\"artboards\":1}}\n",pa,W,H
  s2=468/880; hT=300*s2
  if(pa==1){ SC=1;OX=20;OY=20; the(); OX=20+1040; novent() } else { SC=s2;OX=20;OY=20; the(); SC=1;OX=20;OY=20+hT+40; novent() }
  if(mode=="chu") exit
  print "{\"command\":\"select.all\",\"params\":{}}"; print "{\"command\":\"object.pathfinder.unite\",\"params\":{\"precision\":0.01}}"
  if(ri){ if(pa==1){ d=rust(20,20,2856,300,6200,1); y=20 } else { d=rust(20,20,468,hT,950,.62) rust(20,20+hT+40,1816,300,4000,1); y=60+hT }
    n=(pa==1)?16:10; for(i=0;i<n;i++) d=d scratch(20+rand()*(W-140),y+30+rand()*230,40+rand()*60,-.6+rand()*.35,1.3)
    out(d,"ri"); print "{\"command\":\"select.all\",\"params\":{}}"; print "{\"command\":\"object.pathfinder.minusFront\",\"params\":{\"precision\":0.02}}"; print "{\"command\":\"select.all\",\"params\":{}}"
    print "{\"command\":\"paint.setFill\",\"params\":{\"gradient\":{\"kind\":\"linear\",\"start\":[0,"(20)"],\"end\":[0,"(H-20)"],\"stops\":[{\"offset\":0,\"color\":\"#FDBA2C\"},{\"offset\":0.45,\"color\":\"#FBA526\"},{\"offset\":1,\"color\":\"#F0781C\"}]}}}"
  } else print "{\"command\":\"paint.setFill\",\"params\":{\"color\":\"#FBA526\"}}"
  print "{\"command\":\"paint.setStroke\",\"params\":{\"none\":true}}"
  print "{\"command\":\"object.setProps\",\"params\":{\"name\":\"THE NOVENT\"}}"
}
