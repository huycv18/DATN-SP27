# day-choi.sh <số bản> <thư mục có choi/> <thư mục nháp> : thay choi/ trên gh-pages, chờ trang đổi rồi so từng file. Không đụng wiki ở gốc nhánh. Chạy ở gốc repo. Đạt khi in "lech []".
N=$1; W=$2; S=$3; U=https://huycv18.github.io/DATN-SP27/choi/; Q=$(cd "$(dirname "$0")" && pwd)
[ -f "$W/choi/index.html" ] || { echo "không thấy $W/choi/index.html"; exit 1; }
git fetch -q; export GIT_INDEX_FILE=$S/idx-choi$N; rm -f "$GIT_INDEX_FILE"
P=$(git rev-parse origin/gh-pages); git read-tree $P; git rm -r -q --cached choi
git -c core.autocrlf=false -c core.safecrlf=false --work-tree="$W" add -A -f choi
R=$(git write-tree); C=$(printf "Bản $N chạy riêng\n\nCo-Authored-By: Claude <noreply@anthropic.com>\n" | git commit-tree $R -p $P); unset GIT_INDEX_FILE
git diff --name-status $P $C | cut -f1 | sort | uniq -c
[ "$(git diff --name-only $P $C | grep -vc '^choi/')" = 0 ] || { echo "có file ngoài choi/, dừng"; exit 1; }
git push origin $C:refs/heads/gh-pages 2>&1 | tail -1
for i in $(seq 20); do curl -s ${U}vo/ban-tin.json | cmp -s - "$W/choi/vo/ban-tin.json" && break; sleep 6; done
python -X utf8 -I "$Q/so-trang.py" "$W/choi" $U
