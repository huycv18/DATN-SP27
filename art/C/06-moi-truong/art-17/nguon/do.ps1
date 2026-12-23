Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;using System.Drawing;using System.Drawing.Imaging;using System.Runtime.InteropServices;
public class M{public byte[] b;public int W,H;public M(string p){using(var i=new Bitmap(p)){W=i.Width;H=i.Height;var d=i.LockBits(new Rectangle(0,0,W,H),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);b=new byte[W*H*4];Marshal.Copy(d.Scan0,b,0,b.Length);i.UnlockBits(d);}}
public int A(int x,int y){return b[(y*W+x)*4+3];}
static double f(double v){v/=255;return v<=.04045?v/12.92:Math.Pow((v+.055)/1.055,2.4);}
public double Y(int x,int y){int i=(y*W+x)*4;return .2126*f(b[i+2])+.7152*f(b[i+1])+.0722*f(b[i]);}
double D(int a,int c){a*=4;c*=4;return (Math.Abs(b[a]-b[c])+Math.Abs(b[a+1]-b[c+1])+Math.Abs(b[a+2]-b[c+2]))/3.0;}
public string Rock(int an){int x0=9999,x1=0,y0=9999,y1=0,miss=0,n=0;double cx=W/2.0,cy=H-an,mx=0;for(int y=0;y<H;y++)for(int x=0;x<W;x++){if(A(x,y)>8){x0=Math.Min(x0,x);x1=Math.Max(x1,x);y0=Math.Min(y0,y);y1=Math.Max(y1,y);mx=Math.Max(mx,Math.Abs(x-cx));}
 double u=(x-cx)/432,v=(y-cy)/305.5;if(u*u+v*v<1){n++;if(A(x,y)<250)miss++;}}return string.Format("{0}x{1} hinh x {2}-{3} y {4}-{5}, chan de trong {6}/{7} px, nho ngang {8} px, nho duoi {9:0} px",W,H,x0,x1,y0,y1,miss,n,mx-432,y1-(cy+305.5));}
// chênh màu tại mép nối so với cặp cột, hàng kề nhau nhiều nhất bên trong
public string Seam(bool v){double e=0,m=0;for(int y=0;y<H;y++)e+=D(y*W,y*W+W-1);e/=H;for(int x=1;x<W;x++){double s=0;for(int y=0;y<H;y++)s+=D(y*W+x,y*W+x-1);m=Math.Max(m,s/H);}
 string r=string.Format("{0}x{1} ngang: mep {2:0.0}, lon nhat ben trong {3:0.0}",W,H,e,m);if(v){e=0;m=0;for(int x=0;x<W;x++)e+=D(x,(H-1)*W+x);e/=W;for(int y=1;y<H;y++){double s=0;for(int x=0;x<W;x++)s+=D(y*W+x,(y-1)*W+x);m=Math.Max(m,s/W);}r+=string.Format("; doc: mep {0:0.0}, lon nhat ben trong {1:0.0}",e,m);}
 int t=0;for(int i=3;i<b.Length;i+=4)if(b[i]<255)t++;return r+", px trong suot "+t;}
public static double Kep(M a,M c,bool v){double s=0;int n=v?a.W:a.H;for(int i=0;i<n;i++){int p=v?(a.H-1)*a.W+i:i*a.W+a.W-1,q=v?i:i*a.W;double e=0;for(int k=0;k<3;k++)e+=Math.Abs(a.b[p*4+k]-c.b[q*4+k]);s+=e/3;}return s/n;}
public static int Trung(M a,M c,int d,bool v){int n=0;for(int y=0;y<a.H;y++)for(int x=0;x<a.W;x++){if(!(x<d||x>=a.W-d||(v&&(y<d||y>=a.H-d))))continue;int i=(y*a.W+x)*4;if(Math.Abs(a.b[i]-c.b[i])+Math.Abs(a.b[i+1]-c.b[i+1])+Math.Abs(a.b[i+2]-c.b[i+2])>6)n++;}return n;}
public string Hop(double ng){int x0=9999,x1=0,y0=9999,y1=0;for(int y=0;y<(H>800?H:380);y++)for(int x=0;x<W;x++)if(Y(x,y)<ng){x0=Math.Min(x0,x);x1=Math.Max(x1,x);y0=Math.Min(y0,y);y1=Math.Max(y1,y);}return string.Format("x {0}-{1}, y {2}-{3}",x0,x1,y0,y1);}
public double Avg(double k,int y1){double s=0;for(int y=0;y<y1;y++)for(int x=0;x<W;x++){int i=(y*W+x)*4;s+=.2126*f(b[i+2]*k)+.7152*f(b[i+1]*k)+.0722*f(b[i]*k);}return s/(W*y1);}
public double RockAvg(int x0,int y0,int x1,int y1){double s=0;int n=0;for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++)if(A(x,y)>250){s+=Y(x,y);n++;}return s/n;}
public static double C(string h){return .2126*f(Convert.ToInt32(h.Substring(0,2),16))+.7152*f(Convert.ToInt32(h.Substring(2,2),16))+.0722*f(Convert.ToInt32(h.Substring(4,2),16));}
}
'@
$p=$PSScriptRoot;$r=[M]::new("$p\ENV-07_a.png");$r.Rock(332);$bg=[M]::C('121236');$ng=[M]::C('E8EEF5')
$T=@{};$S=@{};foreach($v in 'a','b','c'){$T[$v]=[M]::new("$p\ENV-03_top_$v.png");$S[$v]=[M]::new("$p\ENV-03_side_$v.png")}
foreach($v in 'a','b','c'){"top_$v "+$T[$v].Seam($true);"side_$v "+$S[$v].Seam($false)}
'-- chenh o moi noi giua hai o canh nhau (ngang tren | doc tren | ngang ben)'
foreach($a in 'a','b','c'){($(foreach($b in 'a','b','c'){"{0}{1}: {2:0.0}|{3:0.0}|{4:0.0}" -f $a,$b,[M]::Kep($T[$a],$T[$b],$false),[M]::Kep($T[$a],$T[$b],$true),[M]::Kep($S[$a],$S[$b],$false)}) -join '   ')}
'-- so px khac a trong dai sat mep 4 px va 40 px';foreach($b in 'b','c'){"$b tren {0}, {1}; ben {2}, {3}" -f [M]::Trung($T['a'],$T[$b],4,$true),[M]::Trung($T['a'],$T[$b],40,$true),[M]::Trung($S['a'],$S[$b],4,$false),[M]::Trung($S['a'],$S[$b],40,$false)}
'-- tuong phan nguoi/tam lanh, phan tam lanh, phan toi'
foreach($v in 'a','b','c'){$n=0;$tong=0.0;$h=0;for($y=0;$y -lt 864;$y+=6){for($x=0;$x -lt 864;$x+=6){$l=$T[$v].Y($x,$y);if($l -gt 0.17){$n++;$tong+=$l}elseif($l -lt 0.075){$h++}}}
 "top_$v {0:0.00}:1, {1:0}%, {2:0.0}%, ca mat {3:0.0}:1, vat/nen {4:0.0}:1; ben 1,2u trai {5:0.0} {6:0.0}, phai {7:0.0} {8:0.0}; hop toi tren {9}" -f (($ng+.05)/($tong/$n+.05)),(100*$n/20736),(100*$h/20736),(($ng+.05)/($T[$v].Avg(1,864)+.05)),(($T[$v].Avg(1,864)+.05)/($bg+.05)),(($ng+.05)/($S[$v].Avg(.82,259)+.05)),(($S[$v].Avg(.82,259)+.05)/($bg+.05)),(($ng+.05)/($S[$v].Avg(.56,259)+.05)),(($S[$v].Avg(.56,259)+.05)/($bg+.05)),$T[$v].Hop(0.04)}
$i=[Drawing.Image]::FromFile("$p\ghep.png");$o=New-Object Drawing.Bitmap 1280,720;$g=[Drawing.Graphics]::FromImage($o);$g.InterpolationMode='HighQualityBicubic';$g.PixelOffsetMode='HighQuality';$g.DrawImage($i,0,0,1280,720);$o.Save("$p\ghep-720.png");$i.Dispose()
