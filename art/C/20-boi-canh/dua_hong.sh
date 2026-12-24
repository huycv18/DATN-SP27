#!/usr/bin/env bash
# Dựng bản hỏng một phòng, tách lớp, xuất, chụp thật trong trạm. Đang giữ khóa xuất. bash dua_hong.sh HUB HUB:-3.3,0
S=C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68; m=$1; shift
timeout 60 python -B -X utf8 hong_phong.py $m && timeout 60 python -B -X utf8 tach_phong.py dung $m-hong $S/ph/$m-hong.pcraft $S/ph | cut -c1-140 && cp $S/ph/$m-hong.pcraft ../../../file-craft/PhotoCraft/canh/ && cd ../../../projects/game-moi && timeout 40 node tools/canh/xuat.mjs $m-hong | grep "món\|ĐẠT\|KHÔNG" | grep -v "Chưa dùng" && timeout 95 node ../../art/C/20-boi-canh/chup_tram.mjs $S/tram "$@" | tail -c 120
python -c "
from PIL import Image
import sys
i=Image.open('$S/tram/$m.png').convert('RGB'); i.resize((1600,900),Image.LANCZOS).save('$S/x.jpg',quality=88)"
