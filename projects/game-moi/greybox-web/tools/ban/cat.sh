# cat.sh <số> <số trước> "<lời báo>" <commit gốc> [commit thêm...]: cắt, đóng gói, dựng choi/ và HTML, chơi thử trọn trên gói
export ELECTRON_RUN_AS_NODE=1; D=$(cd "$(dirname "$0")" && pwd -W); S=${BAN_TAM:?đặt BAN_TAM là thư mục tạm, đường dẫn C:/... không dấu cách}; N="$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe"; V=$1 T=$2 TIN=$3 H=$4; shift 4
cd "$(git rev-parse --show-toplevel)"; rm -rf $S/gom-$V $S/web$V $S/anh-$V; echo "cắt $H $*"
env -u BO bash "$D"/va.sh $V $H "$TIN" "$@" </dev/null 2>&1 | grep -v CRLF | tee $S/cat$V.txt; [ -f $S/gom-$V/index.html ] || { echo "DỪNG"; exit 1; }
echo "cây $(git rev-parse "$(grep -o 'gốc gói [0-9a-f]*' $S/cat$V.txt | cut -d' ' -f3)^{tree}")"; cp $S/bt-va.json $S/bt-$V.json
W=$S/cong/projects/game-moi; E=$W/tools/am-thanh/edge.mjs; K=$S/anh-$V; mkdir -p $K; L='RỚT\|ĐẠT HẾT\|HẾT GIỜ\|KẾT QUẢ\|Error\|ĐẠT tờ'
echo "== khác $T"; diff -rq $S/gom-$T $S/gom-$V | sed "s#$S/##g;s#^Files [^ ]* and #đổi #;s# differ##"
for t in $(cd $W/greybox-web/anh/nhan-vat && ls *-3d.webp); do [ -f $S/gom-$V/anh/nhan-vat/$t ] || echo "RỚT thiếu $t"; done
"$N" $W/greybox-web/artifact/goi-rieng.mjs $S/gom-$V $S/web$V/DATN-SP27/choi </dev/null; (cd $W && "$N" greybox-web/artifact/mot-file.mjs $S/gom-$V $S/thu-$V.html </dev/null)
"$LOCALAPPDATA/Programs/Python/Python313/python.exe" -X utf8 "$D"/kiem-nho.py $S/gom-$V $W/greybox-web/anh
timeout 300 bash "$D"/cho-edge.sh </dev/null
c() { local h=$1; shift; echo "== $h"; timeout 290 "$N" "$@" </dev/null 2>&1 | grep "$L" | cut -c1-300; }
c "bay" "$D"/bay-hinh.mjs $S/gom-$V $K $E
c "cần" "$D"/can.mjs $S/gom-$V $K $E
c "trùm 3d" $W/tools/chup-man/tran-that.mjs $S/gom-$V $K/that-3d $E 3d
c "trùm ảnh" $W/tools/chup-man/tran-that.mjs $S/gom-$V $K/that-anh $E anh
# hai Edge một lúc cho các lượt không tính giờ (máy còn hơn 5 GB), trận trùm ở trên vẫn chạy một mình
hai() { (eval "$1") > $K/hai-1.txt 2>&1 & (eval "$2") > $K/hai-2.txt 2>&1 & wait; cat $K/hai-1.txt $K/hai-2.txt; }
hai 'c "lưu" "$D"/luu149.mjs $S/gom-$V $S/gom-$T $K/luu $E' 'c "cheat" "$D"/kiem-cheat.mjs $S/gom-$V $K/cheat $E novent.choi'
hai 'c "cảng" "$D"/loc-khi2.mjs $S/gom-$V $K/cang $E' 'c "750 1920" "$D"/kiem750.mjs $S/gom-$V $K/rong $E'
hai 'c "vip 750" "$D"/vip-goi.mjs $S/gom-$V $S/gom-$T $K/vip $E 750' 'c "vip 1920" "$D"/vip-goi.mjs $S/gom-$V $S/gom-$T $K/vip $E 1920'
hai 'c "người mới 750" "$D"/moi160.mjs $S/gom-$V $K/moi $E 750' 'c "người mới 1920" "$D"/moi160.mjs $S/gom-$V $K/moi $E 1920'
hai 'c "phim 750" "$D"/moi163.mjs $S/gom-$V $K/phim $E 750 xem' 'c "phim 1920" "$D"/moi163.mjs $S/gom-$V $K/phim $E 1920 xem'
hai 'c "bỏ qua 750" "$D"/moi163.mjs $S/gom-$V $K/boqua $E 750 boqua' 'c "bỏ qua 1920" "$D"/moi163.mjs $S/gom-$V $K/boqua $E 1920 boqua'
hai 'c "bơm 750" "$D"/bom161.mjs $S/gom-$V $K/bom $E 750' 'c "bơm 1920" "$D"/bom161.mjs $S/gom-$V $K/bom $E 1920'
hai 'c "tiền 750" "$D"/tien-goi.mjs $S/gom-$V $K/tien $E 750' 'c "tiền 1920" "$D"/tien-goi.mjs $S/gom-$V $K/tien $E 1920'
hai 'c "menu 750" "$D"/k157.mjs $S/gom-$V $K/k $E 750 menu' 'c "menu 1920" "$D"/k157.mjs $S/gom-$V $K/k $E 1920 menu'
hai 'c "giọng 750" "$D"/k157.mjs $S/gom-$V $K/k $E 750 giong' 'c "giọng 1920" "$D"/k157.mjs $S/gom-$V $K/k $E 1920 giong'
hai 'c "choi" "$D"/rieng.mjs $S/web$V $K/choi $E' '(cd $W && "$N" "$D"/am-html.mjs "file:///$S/thu-$V.html" </dev/null | tail -1)'
