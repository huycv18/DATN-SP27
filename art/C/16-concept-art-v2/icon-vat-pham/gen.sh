# Lần lượt từng lượt, dừng khi một lượt không trả ảnh. Chạy lại thì bỏ qua lượt đã có ảnh.
set -e
T=../../15-style-citizen-sleeper/vu-khi/goc/khai-thac-b1-v2-1.png
chay() { n=$1; shift; test -f goc/$n-v1-1.png || python -I ../../_gen/gen_concept.py --prompt-file goc/p-$n.txt --out-dir goc --name $n-v1 --transparent "$@"; test -f goc/$n-v1-1.png; }
chay icon-a --ref $T
chay icon-b --ref $T --ref ref/driftmoth.png --ref ../driftlife/scrapmaw-pha2-v1-1.png
chay truyen --ref $T
chay beacon --ref $T
