Add-Type -ReferencedAssemblies System.Drawing -Path "$PSScriptRoot/do.cs"
Add-Type -TypeDefinition @'
using System;using System.Collections.Generic;
public static class K{
 static double[] N={21,30,89}, Br={45,14,6};
 public static byte[] Run(byte[] o,int ow,int x0,int y0,int w,int h,out int cx,out int cy,out int cw,out int ch,out string log){
  var c=new double[w*h][]; var bg=new bool[w*h];
  for(int y=0;y<h;y++)for(int x=0;x<w;x++){int j=((y+y0)*ow+x+x0)*4;var p=new double[]{o[j+2],o[j+1],o[j]};c[y*w+x]=p;double tt=p[2]-Math.Max(p[0],p[1]);bg[y*w+x]=(tt>=36&&p[0]<=48)||(tt>=18&&p[0]<60&&p[1]>=20);}
  // dom cham nho nam lot trong chu: khong phai lo, coi la dac
  var seen=new bool[w*h];int holes=0,specks=0;
  for(int s=0;s<w*h;s++){if(!bg[s]||seen[s])continue;var q=new List<int>{s};seen[s]=true;for(int i=0;i<q.Count;i++){int x=q[i]%w,y=q[i]/w;int[] dx={1,-1,0,0},dy={0,0,1,-1};for(int k=0;k<4;k++){int a=x+dx[k],b=y+dy[k];if(a<0||b<0||a>=w||b>=h)continue;int n=b*w+a;if(bg[n]&&!seen[n]){seen[n]=true;q.Add(n);}}}
   if(q.Count<2){specks++;foreach(int n in q)bg[n]=false;}else holes++;}
  var add=new List<int>();for(int y=1;y<h-1;y++)for(int x=1;x<w-1;x++){int i=y*w+x;if(bg[i])continue;var p=c[i];if(p[0]<62&&p[2]>=28&&p[0]<=p[2]+15&&(bg[i-1]||bg[i+1]||bg[i-w]||bg[i+w]))add.Add(i);}foreach(int i in add)bg[i]=true;
  var r=new byte[w*h*4];
  for(int y=0;y<h;y++)for(int x=0;x<w;x++){int i=y*w+x;if(bg[i])continue;double[] p=c[i];int d=9;
   for(int b=-2;b<=2;b++)for(int a=-2;a<=2;a++){int X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;if(bg[Y*w+X])d=Math.Min(d,Math.Max(Math.Abs(a),Math.Abs(b)));}
   double A=1;double[] F=p;
   if(d<=2){ double t=Math.Max(0,Math.Min(1,(y+y0-400)/130.0)); double[] Am={248-6*t,179-29*t,43+5*t};
    // p-N = u*(Am-N) + v*(Br-N), u,v>=0
    double aa=0,bb=0,ab=0,ap=0,bp=0;for(int k=0;k<3;k++){double U=Am[k]-N[k],V=Br[k]-N[k],P=p[k]-N[k];aa+=U*U;bb+=V*V;ab+=U*V;ap+=U*P;bp+=V*P;}
    double de=aa*bb-ab*ab,u=(ap*bb-bp*ab)/de,v=(bp*aa-ap*ab)/de; if(u<0){u=0;v=Math.Max(0,bp/bb);} if(v<0){v=0;u=Math.Max(0,ap/aa);}
    double s0=u+v>0?u/(u+v):1; bool nau=p[2]<45&&p[0]<110&&p[0]>p[2]+25; if(nau){int m=0;for(int b=-1;b<=1;b++)for(int a=-1;a<=1;a++){int X=x+a,Y=y+b;if((a==0&&b==0)||X<0||Y<0||X>=w||Y>=h||bg[Y*w+X])continue;if(c[Y*w+X][0]<120&&c[Y*w+X][2]<50)m++;}nau=m>=3;}
    if(d==1&&!nau){double ss=0;int n2=0;for(int b=-2;b<=2;b++)for(int a=-2;a<=2;a++){int X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h||bg[Y*w+X])continue;bool nb=false;for(int q=-1;q<=1;q++)for(int e=-1;e<=1;e++){int X2=X+e,Y2=Y+q;if(X2>=0&&Y2>=0&&X2<w&&Y2<h&&bg[Y2*w+X2])nb=true;}if(nb)continue;ss+=Math.Max(0,Math.Min(1,(c[Y*w+X][0]-45)/(Am[0]-45)));n2++;}
     double s2=n2>0?ss/n2:1; s0=Math.Max(s0,s2); double nn=0,dd=0;for(int k=0;k<3;k++){double g=s0*Am[k]+(1-s0)*Br[k]-N[k];nn+=g*(p[k]-N[k]);dd+=g*g;} double A1=Math.Max(0,nn/dd); u=A1*s0;v=A1*(1-s0);}
    double sum=u+v; if(sum<0.07)continue; A=Math.Min(1,sum); if(d==2||A>0.94)A=1; double s=u/sum; F=new double[3];
    for(int k=0;k<3;k++){double f=s*Am[k]+(1-s)*Br[k];double e=(p[k]-(1-A)*N[k])/A;double lim=k==2?8:14;F[k]=Math.Max(0,Math.Min(255,Math.Max(f-lim,Math.Min(f+lim,e))));}
   }
   r[i*4+3]=(byte)Math.Round(A*255);for(int k=0;k<3;k++)r[i*4+2-k]=(byte)Math.Round(F[k]);}
  int l=w,rr=0,t0=h,bo=0;for(int y=0;y<h;y++)for(int x=0;x<w;x++)if(r[(y*w+x)*4+3]>40){l=Math.Min(l,x);rr=Math.Max(rr,x);t0=Math.Min(t0,y);bo=Math.Max(bo,y);}
  cw=(rr-l+1+8+3)/4*4;ch=(bo-t0+1+8+3)/4*4;cx=l-4;cy=t0-4;var z=new byte[cw*ch*4];
  for(int y=0;y<ch;y++)Array.Copy(r,((y+cy)*w+cx)*4,z,y*cw*4,cw*4);
  cx+=x0;cy+=y0;log="vung nen "+holes+", dom nho giu dac "+specks+", khung chu "+(l+x0)+","+(t0+y0)+" - "+(rr+x0)+","+(bo+y0);return z;}}
'@
$ow=0;$oh=0;$o=[Px]::Load("$PSScriptRoot/goc.png",[ref]$ow,[ref]$oh);$cx=0;$cy=0;$cw=0;$ch=0;$log=''
$z=[K]::Run($o,$ow,172,380,1324,172,[ref]$cx,[ref]$cy,[ref]$cw,[ref]$ch,[ref]$log); [Px]::Save("$PSScriptRoot/u.png",$z,$cw,$ch); "$log | cat $cx $cy $cw $ch"
"$cx $cy" | Out-File -Encoding ascii "$PSScriptRoot/goc-toa-do.txt"
