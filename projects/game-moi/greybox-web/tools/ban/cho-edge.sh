# chờ tới khi không còn Edge ẩn nào, tối đa 10 phút.
# giu-edge.txt cạnh file này: có người đang giữ Edge cho một loạt lượt chạy, người khác chờ. Người giữ gọi: cho-edge.sh giu. Chốt quá 60 phút thì bỏ qua.
D="$(cd "$(dirname "$0")" && pwd)"
for i in $(seq 1 60); do
  if [ "$1" != giu ] && [ -n "$(find "$D/giu-edge.txt" -mmin -60 2>/dev/null)" ]; then sleep 10; continue; fi
  n=$(powershell -NoProfile -Command "@(Get-CimInstance Win32_Process -Filter \"Name='msedge.exe'\" | ? { \$_.CommandLine -match '--headless' -and \$_.CommandLine -notmatch '--type=' }).Count" | tr -d '\r'); [ "$n" = 0 ] && exit 0; sleep 10; done
[ -f "$D/giu-edge.txt" ] && echo "Edge đang giữ cho: $(cat "$D/giu-edge.txt")" || echo "Edge vẫn bận"; exit 1
