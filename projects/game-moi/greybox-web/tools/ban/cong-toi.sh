# cong-toi.sh: bản sao HEAD cộng đúng các file trong $S/file-toi.txt, chạy mọi bộ kiểm và selftest đủ giờ
D=$(cd "$(dirname "$0")" && pwd -W); S=${BAN_TAM:?đặt BAN_TAM là thư mục tạm, đường dẫn C:/... không dấu cách}; N="$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe"; export ELECTRON_RUN_AS_NODE=1
cd "$(git rev-parse --show-toplevel)"; rm -rf $S/cong; mkdir -p $S/cong $S/kqc; rm -f $S/kqc/*; git -c core.autocrlf=false archive ${GOC:-HEAD} projects/game-moi .claude/skills/gdd-sheet-sync art/C/31-hinh-dien-thoai | tar x -C $S/cong
while read -r f; do mkdir -p "$S/cong/$(dirname "$f")"; if [ -f "$S/ghi-de/$f" ]; then cp "$S/ghi-de/$f" "$S/cong/$f"; else cp "$f" "$S/cong/$f"; fi; done < $S/file-toi.txt; for x in $(cat $S/xoa.txt 2>/dev/null); do rm -f "$S/cong/$x"; done; [ -f $S/ba-moi.json ] && cp $S/ba-moi.json $S/cong/projects/game-moi/greybox-web/anh/bang-anh.json
cd $S/cong/projects/game-moi; git -C "$OLDPWD" show ${GOC:-HEAD}:projects/game-moi/greybox-web/anh/bang-anh.json > $S/bang-goc.json; "$N" tools/gop-anh.mjs </dev/null | tail -1; "$LOCALAPPDATA/Programs/Python/Python313/python.exe" -X utf8 "$D"/mat-khoa.py $S/bang-goc.json greybox-web/anh/bang-anh.json || { echo "không chạy xong: bảng hình"; exit 1; }
B=projects/game-moi/greybox-web/anh/bang-anh.json; rm -f $S/ghi-de/$B; sed -i "\#^$B\$#d" $S/file-toi.txt
if ! cmp -s <(tr -d '\r' < $S/bang-goc.json) <(tr -d '\r' < greybox-web/anh/bang-anh.json); then echo "bảng hình trong commit đã cũ, commit kèm bản dựng lại"; mkdir -p $S/ghi-de/$(dirname $B); cp greybox-web/anh/bang-anh.json $S/ghi-de/$B; echo $B >> $S/file-toi.txt; fi
"$N" tools/selftest.mjs </dev/null > $S/self-cong.txt 2>&1 & P=$!
ls greybox-web/test/*.test.mjs | xargs -n1 basename | sed 's/.test.mjs//' | xargs -P 5 -I{} sh -c '"$0" greybox-web/test/{}.test.mjs </dev/null > "$1/{}.txt" 2>&1' "$N" "$S/kqc"
wait $P; M=$?; echo "selftest mã $M: $(tail -1 $S/self-cong.txt | cut -c1-200)"
grep -h "##KHUNG" $S/kqc/*.txt | grep -o '"dat":[0-9]*\|"rot":[0-9]*' | awk -F: '{a[$1]+=$2} END{for(k in a) print k,a[k]}'; grep -h -A2 "RỚT" $S/kqc/* | head -30 | cut -c1-260; for f in $S/kqc/*; do grep -q "##KHUNG" $f || echo "không chạy xong: $f"; done
