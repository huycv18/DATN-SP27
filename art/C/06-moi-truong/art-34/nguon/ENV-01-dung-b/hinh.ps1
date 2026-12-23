# Sinh đường vector ENV-01 (JSON path của PhotoCraft). Chạy: hinh.ps1
$ErrorActionPreference='Stop';$inv=[Globalization.CultureInfo]::InvariantCulture
function N($v){[string]::Format($inv,'{0:0.#}',$v)}
function Cong($d){ # M x y, C x1 y1 x2 y2 x y, L x y, Z -> knots
 $t=$d -split '[\s,]+'|?{$_};$k=@();$i=0
 while($i -lt $t.Count){switch -CaseSensitive ($t[$i]){
  {$_ -in 'M','L'}{$a="[$($t[$i+1]),$($t[$i+2])]";$k+=@{a=$a;i=$a;o=$a};$i+=3}
  'C'{$k[-1].o="[$($t[$i+1]),$($t[$i+2])]";$a="[$($t[$i+5]),$($t[$i+6])]";$k+=@{a=$a;i="[$($t[$i+3]),$($t[$i+4])]";o=$a};$i+=7}
  'Z'{$i++}}}
 '{"closed":true,"op":"combine","knots":['+(($k|%{'{"anchor":'+$_.a+',"in":'+$_.i+',"out":'+$_.o+',"smooth":false}'}) -join ',')+']}'}
function Ghi($ten,$mau,$sub){[IO.File]::WriteAllText("$PSScriptRoot\$ten.json",'{"color":"'+$mau+'","path":{"subpaths":['+($sub -join ',')+'],"fillRule":"nonzero"}}')}
function DaGiac($p){'{"closed":true,"op":"combine","knots":['+(($p|%{"[$(N $_[0]),$(N $_[1])]"}) -join ',')+']}'}
$Mau=@{nen='#131938';tv='#1B1E45';tvs='#232450';vanh='#0F1433';s1='#3F4A7E';s2='#66719F';s3='#A3ADD0'}
Ghi 'nen' $Mau.nen @((DaGiac @(@(-8,-8),@(3184,-8),@(3184,1976),@(-8,1976))))
# tinh vân: một mảng chính mép quét chéo có hai khấc to nhỏ lệch nhau, một mảng phụ sáng hơn ở góc trên phải
Ghi 'tv' $Mau.tv @((Cong 'M 1640 -20 C 1650 230 1800 440 2060 560 L 1900 650 C 2110 670 2260 740 2370 860 C 2470 970 2610 1040 2780 1060 L 2740 1110 C 2900 1105 3060 1135 3200 1200 L 3200 -20 Z'))
Ghi 'tvs' $Mau.tvs @((Cong 'M 2620 -20 C 2610 130 2680 270 2830 360 L 2770 420 C 2930 410 3080 440 3200 520 L 3200 -20 Z'))
# vành tàu mẹ: cung elip nghiêng, một bóng khối, gãy hai đầu và một khe
$cx=1980;$cy=-330;$ng=-13*[Math]::PI/180
function E($rx,$ry,$g){$r=$g*[Math]::PI/180;$x=$rx*[Math]::Cos($r);$y=$ry*[Math]::Sin($r);,@(($cx+$x*[Math]::Cos($ng)-$y*[Math]::Sin($ng)),($cy+$x*[Math]::Sin($ng)+$y*[Math]::Cos($ng)))}
function Dai($g0,$g1,$r0,$r1,$l0,$l1){$p=@();$n=[Math]::Max(2,[int](($g1-$g0)/2));for($i=0;$i -le $n;$i++){$p+=,(E (1330*$r1) (860*$r1) ($g0+($g1-$g0)*$i/$n))};for($i=$n;$i -ge 0;$i--){$p+=,(E (1330*$r0) (860*$r0) ($g0+$l0+($g1+$l1-$g0-$l0)*$i/$n))};DaGiac $p}
$v=@((Dai 48 101 .86 1 3 -2),(Dai 106 148 .86 1 -2 -5))
foreach($q in @(52,13,1.05),@(79,8,1.03),@(110,17,1.045),@(136,7,1.06)){$v+=Dai $q[0] ($q[0]+$q[1]) .95 $q[2] 0 0}
foreach($g in 65,125){$v+=Dai $g ($g+3.4) .2 .9 0 0;$v+=Dai ($g-3.5) ($g+7) .8 .9 1.2 -1.2}
Ghi 'vanh' $Mau.vanh $v
# sao: ba cỡ, dày dần về trên phải, chừa góc dưới trái
$R=New-Object Random 34;$ds=New-Object Collections.ArrayList
function Rai($so,$cach,$bac){$ra=@();$t=0;while($ra.Count -lt $so -and $t++ -lt 20000){$x=30+$R.NextDouble()*3116;$y=30+$R.NextDouble()*1908;$d=.5*$x/3176+.5*(1-$y/1968)
 if($R.NextDouble() -gt [Math]::Pow($d,$bac)*1.1+.05){continue};$ok=$true;foreach($q in $ds){if([Math]::Pow($q[0]-$x,2)+[Math]::Pow($q[1]-$y,2) -lt $cach*$cach){$ok=$false;break}};if($ok){[void]$ds.Add(@($x,$y));$ra+=,@($x,$y)}};,$ra}
function Thoi($p,$r){DaGiac @(@($p[0],($p[1]-$r)),@(($p[0]+$r),$p[1]),@($p[0],($p[1]+$r)),@(($p[0]-$r),$p[1]))}
function Canh4($p,$r){$q=@();for($i=0;$i -lt 8;$i++){$a=$i*[Math]::PI/4;$s=$(if($i%2){$r*.2}else{$r});$q+=,@(($p[0]+$s*[Math]::Sin($a)),($p[1]-$s*[Math]::Cos($a)))};DaGiac $q}
$l=Rai 7 420 2;$m=Rai 24 190 1.3;$n=Rai 80 95 1
Ghi 's3' $Mau.s3 ($l|%{Canh4 $_ 13});Ghi 's2' $Mau.s2 ($m|%{Thoi $_ 4.5});Ghi 's1' $Mau.s1 ($n|%{Thoi $_ 3})
"sao: $($l.Count) $($m.Count) $($n.Count)"
