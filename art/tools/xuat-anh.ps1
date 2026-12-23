param([string]$Html,[string]$Png,[int]$W=1920,[int]$H=1080)
# Xuất trang HTML/SVG/canvas thành PNG nền trong suốt bằng Edge headless
$e="${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$Html=(Resolve-Path -LiteralPath $Html).Path
$Png=[IO.Path]::GetFullPath((Join-Path (Get-Location) $Png))
$u=Join-Path $env:TEMP ("edge-art-"+[guid]::NewGuid().ToString('N'))
$url=([Uri]$Html).AbsoluteUri
$a=@('--headless=new','--disable-gpu','--no-first-run','--allow-file-access-from-files','--hide-scrollbars','--force-device-scale-factor=1','--default-background-color=00000000',"--user-data-dir=`"$u`"","--window-size=$W,$H",'--virtual-time-budget=8000',"--screenshot=`"$Png`"","`"$url`"")
$p=Start-Process $e -ArgumentList $a -PassThru -WindowStyle Hidden
$t=Get-Date; while(-not(Test-Path -LiteralPath $Png) -and ((Get-Date)-$t).TotalSeconds -lt 40){Start-Sleep -Milliseconds 300}
$p.WaitForExit(15000)|Out-Null
if(Test-Path -LiteralPath $Png){"OK $Png $((Get-Item -LiteralPath $Png).Length) byte"}else{"LOI: khong ra anh";exit 1}
