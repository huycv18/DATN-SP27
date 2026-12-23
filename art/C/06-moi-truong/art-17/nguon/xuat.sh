# 1 vẽ sáu hình xác tàu. 2 hạ màu về lam thép bằng PhotoCraft, lưu cả .pcraft có lớp chỉnh màu. 3 ảnh ghép. Mỗi nhóm chạy song song
C=${PHOTOCRAFT:-/c/Users/AHy/AppData/Local/Programs/ArtCraft/PhotoCraft/photocraft-cli.exe}
x(){ rm -f $1.png; powershell -NoProfile -ExecutionPolicy Bypass -File xuat-anh.ps1 -Html $1.html -Png $1.png -W $2 -H $3 | cut -c1-3; }
mau(){ mv $1.png goc/$1.png; rm -f photocraft/$1.*; $C run goc/$1.png --cmd layer.newAdjustmentLayer.hueSaturation --params '{"hue":0,"saturation":-12,"lightness":-3,"name":"ha-mau-lam-thep"}' --out photocraft/$1.pcraft && $C convert photocraft/$1.pcraft $1.png && $C convert photocraft/$1.pcraft photocraft/$1.psd; }
mkdir -p goc photocraft
x ENV-07_a 928 972 & for v in a b c; do x ENV-03_top_$v 864 864 & x ENV-03_side_$v 864 540 & done; wait
for v in a b c; do mau ENV-03_top_$v & mau ENV-03_side_$v & done >/dev/null 2>&1; wait
[ "$1" = goc ] || { for g in lap lap-b ghep ghep-b ghep-xam ghep-giua; do x $g 1920 1080 & done; wait; }
