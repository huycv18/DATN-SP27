# goi-nhanh.sh <số>: cổng vừa chạy đủ trên $S/cong. HEAD y hệt cây đó thì gói thẳng, khác một file nào (phiên khác vừa commit) thì về đường cũ có chạy lại test
D=$(cd "$(dirname "$0")" && pwd -W); S=${BAN_TAM:?đặt BAN_TAM là thư mục tạm, đường dẫn C:/... không dấu cách}; N="$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe"; export ELECTRON_RUN_AS_NODE=1 # có commit chen vào thì gói đúng cây đã kiểm
set -o pipefail; rm -rf $S/nho
cd "$(git rev-parse --show-toplevel)"; rm -rf $S/sach; mkdir -p $S/sach; git -c core.autocrlf=false archive ${GOC:-HEAD} projects/game-moi .claude/skills/gdd-sheet-sync art/C/31-hinh-dien-thoai art/C/45-cong-tram/xuat | tar x -C $S/sach
(cd $S/sach/projects/game-moi && "$N" tools/gop-anh.mjs </dev/null | tail -1)
K=$(diff -rq --strip-trailing-cr $S/sach/projects/game-moi $S/cong/projects/game-moi | head -5)
if [ -n "$K" ]; then echo "có commit chen vào lúc kiểm, gói đúng cây đã kiểm, phần này để bản sau: $K"; rm -rf $S/sach; cp -r $S/cong $S/sach; fi
"$LOCALAPPDATA/Programs/Python/Python313/python.exe" -B -X utf8 $S/sach/art/C/31-hinh-dien-thoai/xuat_nho.py $S/nho </dev/null | tail -1 || exit 1
rm -rf $S/gom-$1; (cd $S/sach/projects/game-moi && "$N" greybox-web/artifact/gom.mjs $S/gom-$1 --nho $S/nho </dev/null) > $S/gom-$1.txt || exit 1
find $S/gom-$1 -type f | wc -l; grep -rlE "@ikame|huycv|huyhao" $S/gom-$1 && exit 1; echo "ĐẠT gói thẳng từ cây đã kiểm"
