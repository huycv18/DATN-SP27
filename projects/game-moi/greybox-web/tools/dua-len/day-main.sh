# day-main.sh <commit> <thư mục nháp> [thu] : kiểm commit trên bản sao sạch, đạt cả ba cổng thì đẩy lên main. Có "thu" thì chỉ kiểm, không đẩy. Chạy ở gốc repo.
R=$(pwd); S=$2; H=$(git rev-parse "$1") || exit 1; T="$S/sach-${H:0:7}"; mkdir -p "$T"
git archive $H projects/game-moi .claude docs production art/C/17-demo-web art/C/18-ui art/C/31-hinh-dien-thoai art/C/45-cong-tram/xuat art/production | tar -x -C "$T"
cd "$T/projects/game-moi" || exit 1; export ELECTRON_RUN_AS_NODE=1; X="$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe"
"$X" tools/validate-gdd.mjs >"$T/v.txt" 2>&1 & "$X" tools/selftest.mjs >"$T/t.txt" 2>&1 & (cd greybox-web && "$X" --test --test-concurrency=4 --test-reporter=tap test/*.test.mjs >"$T/w.txt" 2>&1) & wait
head -1 "$T/v.txt"; tail -1 "$T/t.txt"; grep -E "^# (pass|fail)|^not ok" "$T/w.txt"
if grep -q "Lỗi: 0" "$T/v.txt" && grep -q "phép kiểm ĐẠT" "$T/t.txt" && grep -q "^# fail 0" "$T/w.txt"; then echo "CỔNG ĐẠT"; cd "$R"; [ "$3" = thu ] || { git fetch -q origin; git push origin $H:refs/heads/main 2>&1 | tail -1; }; cd "$S"; rm -rf "$T"; else echo "CỔNG RỚT, không đẩy"; grep -v "^ĐẠT" "$T/t.txt" | head -8 | cut -c1-300; exit 1; fi
