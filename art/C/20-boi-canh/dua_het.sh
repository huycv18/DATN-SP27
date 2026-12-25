#!/usr/bin/env bash
# Dựng lại cả trạm Ember, C1 và vỏ ngoài Cinder, giữ khóa, xuất, chụp. Chưa commit.
S=C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68; N=$S/noc; date +%T
python -B -X utf8 tach_c1.py dung $S/C1.pcraft 2>&1 | tail -2 | cut -c1-160
for m in HUB KH01 KH02 KH03 KH04 KH05 KH06 KH07 KH13; do python -B -X utf8 tach_phong.py dung $m $N/$m-da-sua.pcraft $S/ph 2>&1 | grep "lệch\|Error" | cut -c1-110; done
for m in HUB KH04 KH05 KH06 KH07 KH13; do python -B -X utf8 hong_phong.py $m 2>&1 | grep Error; python -B -X utf8 tach_phong.py dung $m-hong $N/$m-hong.pcraft $S/ph 2>&1 | grep "lệch\|Error" | cut -c1-110; done
cp $N/KH01-da-sua.pcraft $N/KH01-hong.pcraft; rm -f $N/BEN-EMBER.pcraft
K=C:/Users/Public/gpt-hang-doi/khoa-xuat; mkdir $K || { echo "HỎNG: khóa đang có người giữ"; exit 1; }; echo "art-bai-vo dot cuoi" > $K/ai.txt
C=../../../file-craft/PhotoCraft/canh; cp $N/*.pcraft $C/; cp $S/C1.pcraft $C/; python -B -X utf8 cinder_ngoai.py xuat | tail -2
cd ../../../projects/game-moi; node tools/canh/xuat.mjs C1 $(ls $S/noc | sed 's/.pcraft//') | grep "MB\|HỎNG\|ĐẠT\|LỖI"; X=../../art/C/20-boi-canh
node $X/quet_map.mjs $S/hem cinder A:4,6 B:7,7; node $X/quet_map.mjs $S/hem 90 K:100,54 | cut -c1-30; node $X/chup_tram.mjs $S/tram Z1:-3.3,0.2 Z2:-1.6,4 | tail -c 30; node $X/chup_tram.mjs $S/tram sua Z3:-6,9.4 Z4:5.5,-5 | tail -c 30; python -X utf8 $X/do_ho.py $S/tram/Z*.png; date +%T
