#!/bin/sh
# Makes PNG copies with Microsoft Edge: sh png.sh name width-of-logo-viewBox
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; H=$(cygpath -m "$PWD"); T=$(mktemp -d)
one() { printf '<style>*{margin:0}img{display:block;width:%spx;height:%spx}</style><img src="file:///%s/%s.svg">' "$2" "$3" "$H" "$1" > "$T/$1.html"
timeout -k 2 15 "$E" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$(cygpath -w "$T/$1")" --default-background-color=00000000 --window-size=$2,$3 --screenshot="$H/$1.png" "file:///$(cygpath -m "$T/$1.html")" >/dev/null 2>&1; }
# one at a time, and only the files that are missing: Edge can hang when several copies start together
for v in logo logo-on-dark logo-one-color mark favicon; do [ -s "$1-$v.png" ] && continue; case $v in logo*) one $1-$v $(($2*4)) 400;; *) one $1-$v 512 512;; esac; done; ls *.png
