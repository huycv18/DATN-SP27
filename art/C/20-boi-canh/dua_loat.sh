#!/usr/bin/env bash
# Sau khi các file phòng đã dựng xong ở $S/noc: dựng bến Ember, giữ khóa, chép, xuất hết, chụp. Chưa commit.
S=C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68; for i in $(seq 90); do [ -f $S/noc/KH01-hong.pcraft ] && break; sleep 10; done
[ -f $S/noc/KH01-hong.pcraft ] || { echo "HỎNG: phòng chưa dựng xong"; exit 1; }
python -B -X utf8 tach_ben.py dung $S/pc $S/noc/BEN-EMBER.pcraft || exit 1
K=C:/Users/Public/gpt-hang-doi/khoa-xuat; mkdir $K || { echo "HỎNG: khóa đang có người giữ"; exit 1; }; echo "art-bai-vo noc phong, ben" > $K/ai.txt
cp $S/noc/*.pcraft ../../../file-craft/PhotoCraft/canh/; cd ../../../projects/game-moi; for f in $S/noc/*.pcraft; do node tools/canh/xuat.mjs $(basename $f .pcraft) | grep "món,\|HỎNG"; done
C=../../art/C/20-boi-canh; node $C/chup_tram.mjs $S/tram Nhub:-3.3,0.2 Nhub2:-1,-1.8 N05:-1,9.6 N04:-5.6,-4.6 N06:-0.4,-4.4 | tail -c 60; node $C/chup_tram.mjs $S/tram sua S01:-6,9.4 S02:4.4,3.8 S03:4.4,0.4 S05:-1,9.6 S13:-11,0.4 | tail -c 60
node $C/quet_map.mjs $S/hem 60 B1:-3,20 B2:-3,55 B3:16,40 B4:4,36 B5:4,20 | cut -c1-80; python -X utf8 $C/do_ho.py $S/tram/N*.png $S/tram/S0*.png $S/tram/S13.png
