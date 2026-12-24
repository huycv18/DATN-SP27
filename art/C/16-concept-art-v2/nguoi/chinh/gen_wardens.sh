# Mỗi dáng một lượt, lần lượt. Chạy lại thì bỏ qua lượt đã có ảnh.
set -e
for n in daskel:v1 maro-cai-trang:v2 maro-lo-mat:v1; do
  v=${n#*:}; n=${n%:*}
  test -f gen/$n-$v-1.png || python -I ../../../_gen/gen_concept.py --edit --prompt-file gen/prompt-$n.txt --out-dir gen --name $n-$v --ref khung/$n.png --ref ../../nhan-vat/chinh/gen/viet-vac-v6.png --ref khung/cu-$n.png
  test -f gen/$n-$v-1.png
done
