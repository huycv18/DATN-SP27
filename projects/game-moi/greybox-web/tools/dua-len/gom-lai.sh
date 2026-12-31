# gom-lai.sh <số bản> <mã cây> <thư mục Tech Lead có gom-N> <thư mục nháp> : gom lại gói từ cây sạch rồi so với gói Tech Lead. Đạt khi in KHOP. Chạy ở gốc repo.
set -e; N=$1; H=$2; T=$3; S=$4; B=$S/b$N; mkdir -p "$B"
git -c core.autocrlf=false archive "$H" projects/game-moi/greybox-web projects/game-moi/tools projects/game-moi/config projects/game-moi/ban-giao art/C/31-hinh-dien-thoai art/C/32-ui-dien-thoai | tar -x -C "$B"
GIO=$(python -X utf8 -I -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf8'))['gio'],end='')" "$T/gom-$N/vo/ban-tin.json")
cd "$B"; python -B -X utf8 art/C/31-hinh-dien-thoai/xuat_nho.py "$B/nho" > nho.txt 2>&1; echo "nho $?"
cd projects/game-moi/greybox-web; ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" artifact/gom.mjs "$B/gom" --gio "$GIO" --nho "$B/nho" > "$B/gom.txt" 2>&1; echo "gom $?"
diff -rq "$B/gom" "$T/gom-$N" && echo KHOP
