# ghep-nhanh.sh <nhánh> "<lời>": ghép nhánh Dev vào main, giữ dòng .bang-hai-cot chưa commit của phiên khác trong kieu.mjs
D=$(cd "$(dirname "$0")" && pwd -W); S=${BAN_TAM:?đặt BAN_TAM là thư mục tạm, đường dẫn C:/... không dấu cách}; cd "$(git rev-parse --show-toplevel)"; K=projects/game-moi/greybox-web/src/ui/kieu.mjs
[ "$(git branch --show-current)" = main ] || { echo "không ở main"; exit 1; }
git merge-tree --write-tree main $1 > $S/mt.txt 2>&1 || { echo "XUNG ĐỘT"; cat $S/mt.txt | head -20; exit 1; }
git diff -- $K > $S/kieu-la.patch; cp $K $S/kieu-la.mjs; git checkout -q -- $K
git merge --no-ff -q -m "$2

Co-Authored-By: Claude <noreply@anthropic.com>" $1 2>&1 | grep -v "LF will"; git apply --ignore-whitespace $S/kieu-la.patch 2>&1 | grep -v warning
git log --oneline -1 | cat; git status --short projects/game-moi/greybox-web
