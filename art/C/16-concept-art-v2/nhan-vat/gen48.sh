#!/bin/bash
# ART-48, ART-49: chạy từng lượt một. bash gen48.sh bieu-cam-viet-b bay-viet-a ...
cd "$(dirname "$0")"; R="$(git rev-parse --show-toplevel)"
export CODEX_EXE="$(cygpath -w "$(bash "$R/.claude/skills/gpt-bridge/scripts/find-codex.sh")")"
G=../../_gen/gen_concept.py; C=../../05-nhan-vat/style-citizen-sleeper
for n in "$@"; do
  ai=$(echo "$n" | grep -o 'viet\|niamh'); [ "$ai" = viet ] && t=viet-trong-d5-mau d=viet-ngoai-d5-mau || { t=niamh-trong-d6-mau; d=niamh-ngoai-d10; }
  case $n in
    bieu-cam-*) python -I $G --edit --prompt-file prompt/p-bieu-cam-$ai-2.txt --out-dir gen --name "$n" --ref khung-bieu-cam-$ai.png --ref $C/$t.png ;;
    bay-*) python -I $G --transparent --prompt-file prompt/p-bay-$ai.txt --out-dir gen --name "$n" --ref $C/$d.png --ref ref/xoay-$ai-ngoai.png ;;
    cam-*) python -I $G --edit --transparent --prompt-file prompt/p-cam-$ai.txt --out-dir gen --name "$n" --ref khung-cam-$ai.png --ref ref/mon-$ai.png --ref ref/xoay-$ai-ngoai.png ;;
    op-*) python -I $G --transparent --prompt-file prompt/p-op-$ai.txt --out-dir gen --name "$n" --ref gen/bay-$ai-a-1.png --ref ref/xoay-$ai-ngoai.png ;;
  esac
done
