# chạy lệnh, dừng chính nó nếu RAM trống dưới 2 GB
"$@" & P=$!; m=99999999
while kill -0 $P 2>/dev/null; do f=$(awk '/MemFree/{print $2}' /proc/meminfo); [ $f -lt $m ] && m=$f; [ $f -lt 2097152 ] && { kill -9 $P; echo "DUNG vi RAM $f kB"; }; sleep .7; done
wait $P; echo "ma thoat $?, RAM thap nhat $((m/1024)) MB"
