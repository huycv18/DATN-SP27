#!/usr/bin/env bash
# Dựng, xuất, chụp mọi phòng Cinder. Đang giữ khóa. bash dua_cinder.sh C3 C5 ... Thiếu RAM: DAI=256 bash dua_cinder.sh C6. Không chụp: CHUP=0
S=C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68; CLI="$HOME/AppData/Local/Programs/ArtCraft/PhotoCraft/photocraft-cli.exe"; mkdir -p $S/ph $S/hem
# đổi sang pcraft sau khi Python thoát, để hai bên không cùng chiếm bộ nhớ. Phòng nào hỏng thì dừng, không xuất hình cũ
for m in "$@"; do
  rm -f $S/$m.psd; python -B -X utf8 tach_cinder.py dung $m $S/$m.psd $S/ph $DAI 2>&1 | grep "lệch\|Error" | cut -c1-130
  [ -f $S/$m.psd ] && "$CLI" convert $S/$m.psd $S/$m.pcraft && cp $S/$m.pcraft ../../../file-craft/PhotoCraft/canh/ || { echo "HỎNG: $m"; exit 1; }; rm -f $S/$m.psd
done
[ -n "$NGOAI" ] && [ -f gpt/cinder-ngoai/cua-01.png ] && python -B -X utf8 cinder_ngoai.py xuat
cd ../../../projects/game-moi; node tools/canh/xuat.mjs "$@" | grep "món\|MB\|HỎNG\|ĐẠT"; [ "$CHUP" = 0 ] && exit; Q="node ../../art/C/20-boi-canh/quet_map.mjs $S/hem"
$Q cinder A:35,6 B:30,8 H:22,21; $Q cinder mo C:35,6 D:29,16 E:50,8 F:60,18 G:37,8 I:33,20; $Q 90 K:100,54 L:108,62 M:92,60 | cut -c1-40
