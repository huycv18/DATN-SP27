#!/bin/bash
# Dựng ENV-01 từ các file JSON của hinh.ps1: dung.sh <thư mục ra>. Ra .pcraft (lớp vector) và .psd
P=/c/Users/AHy/AppData/Local/Programs/ArtCraft/PhotoCraft/photocraft-cli.exe; O=$1; A=()
lop(){ local j=$(cat $2.json); A+=(--cmd shape.create --params "{\"kind\":\"path\",\"name\":\"$1\",\"fill\":${j:9:9},${j#*,}"); }
nhom(){ A+=(--cmd layer.select --params "{\"layers\":[$2]}" --cmd layer.groupLayers --params "{\"name\":\"$1\"}"); }
lop mau nen; lop mau tv; lop sang tvs; lop nho s1; lop vua s2; lop lon s3; lop mau vanh
nhom vanh-tau-xa 9; nhom sao 6,7,8; nhom tinh-van 4,5; nhom mau-nen 3
$P run --new '{"width":3176,"height":1968,"background":"transparent","name":"ENV-01"}' "${A[@]}" --cmd layer.select --params '{"layer":2}' --cmd layer.delete --out $O/ENV-01_b.pcraft > $O/dung.log 2>&1 || tail -5 $O/dung.log
$P convert $O/ENV-01_b.pcraft $O/ENV-01_b.psd
