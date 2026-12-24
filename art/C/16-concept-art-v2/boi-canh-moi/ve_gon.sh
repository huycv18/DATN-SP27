# Vẽ bản ít chi tiết của năm map, từng hình một, chạy lại thì làm nốt phần thiếu
cd "$(dirname "$0")/gen"
for k in n2 n3 n1 t1 t3; do
  for l in 1 2 3; do [ -f $k-gon-1.png ] && break; python -X utf8 -I ../../../_gen/gen_concept.py --edit --prompt-file gon.txt --out-dir . --name $k-gon --ref $k-khop-1.png --ref ref-chot-xuong.png --ref ref-chot-lien-lac.png > log-$k-gon.txt 2>&1; done
  [ -f $k-gon-1.png ] && echo "XONG $k" || echo "HONG $k"
done
