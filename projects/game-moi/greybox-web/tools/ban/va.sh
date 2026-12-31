# va.sh <số> <gốc> "<dòng bản tin>" <commit>...: gói bản vá = gốc + đúng các commit nêu tên, không đụng main và không tạo nhánh. In mã commit rời để ghi lại
D=$(cd "$(dirname "$0")" && pwd -W); S=${BAN_TAM:?đặt BAN_TAM là thư mục tạm, đường dẫn C:/... không dấu cách}; cd "$(git rev-parse --show-toplevel)"; N=$1; G0=$2; TIN=$3; shift 3
export GIT_INDEX_FILE=$S/chi-muc-va; rm -f $GIT_INDEX_FILE; git read-tree $G0 || exit 1
for c in "$@"; do git diff --binary $c^ $c -- ${P:-.} | git apply --cached -3 - || { echo "DỪNG: $c không áp được lên $G0"; exit 1; }; done
for b in $BO; do git rm -r -f -q --cached "$b" || { echo "DỪNG: không bỏ được $b"; exit 1; }; done # BO="thư mục": bỏ khỏi gói
for l in $LAY; do git update-index --add --cacheinfo 100644,$(git rev-parse ${l#*@}:${l%@*}),${l%@*}; done # LAY="đường@commit": lấy nguyên file ở commit đó
B=projects/game-moi/greybox-web/artifact/ban-tin.json; git show :$B > $S/bt-va.json
IFS="|" read -ra TT <<< "$TIN"; for ((i=${#TT[@]}-1;i>=0;i--)); do "$LOCALAPPDATA/Programs/Python/Python313/python.exe" -X utf8 "$D"/bt-va.py $S/bt-va.json "${TT[i]}" </dev/null || exit 1; done
git update-index --cacheinfo 100644,$(git hash-object -w $S/bt-va.json),$B
T=$(git write-tree); unset GIT_INDEX_FILE; export GOC=$(git commit-tree $T -p $G0 -m "Bản $N: gói vá từ $G0 cộng $*"); echo "gốc gói $GOC"; git diff --stat $G0 $GOC | cat
: > $S/file-toi.txt; rm -rf $S/ghi-de; rm -f $S/xoa.txt
bash "$D"/cong-toi.sh > $S/cong.log 2>&1; cut -c1-220 $S/cong.log; grep -q "selftest mã 0" $S/cong.log && grep -q '"rot" 0' $S/cong.log && ! grep -q "không chạy xong" $S/cong.log || { echo "DỪNG: cổng rớt"; exit 1; }
[ -s $S/file-toi.txt ] && { echo "DỪNG: bảng hình cũ"; exit 1; }
bash "$D"/goi-nhanh.sh $N 2>&1 | cut -c1-240; grep '^Đăng\|^Xóa' $S/gom-$N.txt > $S/dang-$N.txt; grep -q '^Đăng' $S/dang-$N.txt || { echo 'DỪNG: đóng gói lỗi, xem dòng Error ở trên'; exit 1; }; head -c 40 $S/gom-$N.txt

bash "$D"/quet.sh $S/gom-$N | grep RỚT && { echo "DỪNG: gói có thứ không được có"; exit 1; } || echo "gói sạch"
