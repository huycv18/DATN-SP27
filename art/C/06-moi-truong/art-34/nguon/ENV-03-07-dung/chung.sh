# Hàm dựng lệnh VectorCraft (dòng lệnh, không cửa sổ). Mỗi hình: moi TEN W H, swatch, bp, lop, ve, xong
V=${VECTORCRAFT:-/c/Users/AHy/AppData/Local/Programs/ArtCraft/VectorCraft/vectorcraft-cli.exe}
cmd(){ printf '%s{"command":"%s","params":%s}' "$([ $N -gt 0 ] && echo ,)" "$1" "$2" >>$J; N=$((N+1)); }
moi(){ T=$1; N=0; J=$T.json; printf '[' >$J; cmd file.new "{\"name\":\"$1\",\"width\":$2,\"height\":$3,\"units\":\"Pixels\",\"backgroundContents\":\"transparent\"}"; }
mau(){ cmd swatch.new "{\"name\":\"$1\",\"color\":\"$2\",\"global\":true}"; }
bp(){ cmd layer.new "{\"name\":\"$1\",\"top\":true}"; BP=$((N-1)); }
lop(){ cmd layer.newSublayer "{\"parent\":\"\$$BP.id\",\"name\":\"$1\"}"; LP=$((N-1)); }
# ve TEN D NEN NET RONG
ve(){ cmd path.create "{\"onLayer\":\"\$$LP.id\",\"d\":\"$2\"}"; local p=$((N-1)); cmd object.setProps "{\"ids\":[\"\$$p.id\"],\"name\":\"$1\"}"
 [ "$3" = - ] && cmd paint.setFill "{\"ids\":[\"\$$p.id\"],\"none\":true}" || cmd paint.setFill "{\"ids\":[\"\$$p.id\"],\"swatch\":\"$3\"}"
 if [ "${4:--}" = - ]; then cmd paint.setStroke "{\"ids\":[\"\$$p.id\"],\"none\":true}"; else cmd paint.setStroke "{\"ids\":[\"\$$p.id\"],\"swatch\":\"$4\"}"; cmd stroke.set "{\"ids\":[\"\$$p.id\"],\"weight\":$5,\"cap\":\"round\",\"join\":\"round\"}"; fi; }
xong(){ printf ']' >>$J; $V run --commands $J --export $T.vectorcraft --export $T.png --scale 1 --background transparent >$T.log 2>&1 || { tail -c 600 $T.log; return 1; }; rm -f $J; }
