#!/bin/bash
# 把各遊戲「已上線的版本」收進總站：./build.sh（全部）或 ./build.sh phone（單款）
# 遊戲原始碼還是在各自的資料夾改，這裡的子資料夾是產物，不要直接改
set -euo pipefail
cd "$(dirname "$0")"
SITE=https://17kuku.aiqkangber.com
want=${1:-all}
pull() { # 總站路徑 原資料夾 版本
  local to=$1 from=$2 ref=$3
  [ "$want" = all ] || [ "$want" = "$to" ] || return 0
  local tmp; tmp=$(mktemp -d)
  git -C "../$from" archive "$ref" | tar -x -C "$tmp"
  rm -f "$tmp"/{serve.py,PLAN.md,README.md,.gitignore,.nojekyll,CNAME}
  [ "$to" != phone ] || rm -rf "$tmp/tools" # 紅花的製作腳本和原始素材，網頁用不到
  # 站內網址換成總站的
  find "$tmp" -type f \( -name '*.html' -o -name 'game.js' \) -print0 | xargs -0 perl -pi -e "
    s{https://akangdesigner\.github\.io/shopping-sim}{$SITE/shopping}g;
    s{akangdesigner\.github\.io/shopping-sim}{17kuku.aiqkangber.com/shopping}g;
    s{https://akangdesigner\.github\.io/hesen-mail}{$SITE/mail1}g;
    s{https://akangdesigner\.github\.io/qinghe-mail}{$SITE/mail2}g;
    s{https://akangdesigner\.github\.io/picked-phone}{$SITE/phone}g;"
  perl -0pi -e 's{</head>}{<script src="/stats.js" defer></script>\n</head>}' "$tmp/index.html"
  rsync -a --delete "$tmp"/ "$to"/
  rm -rf "$tmp"
  echo "$to ← $from $(git -C "../$from" log -1 --format='%h %ad' --date=short "$ref")"
}
pull shopping   shopping-sim              HEAD
pull mail1      hesen-mail                origin/HEAD
pull mail2      qinghe-mail               origin/HEAD
pull nightshade nightshade-mercenaries-web origin/HEAD
pull phone      picked-phone              origin/master
