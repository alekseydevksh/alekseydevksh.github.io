#!/bin/sh
# Prints the classic page to public/Aliaksei-Dzeuksh-CV.pdf. Needs Google Chrome and Python 3 on this computer.
set -e
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT=3299
pnpm build
python3 -m http.server "$PORT" --bind 127.0.0.1 --directory out >/dev/null 2>&1 &
SERVER=$!
PROFILE=$(mktemp -d)
trap 'kill $SERVER; rm -rf "$PROFILE"' EXIT
sleep 1
"$CHROME" --headless --disable-gpu --no-first-run --user-data-dir="$PROFILE" --no-pdf-header-footer \
  --virtual-time-budget=5000 --print-to-pdf="public/Aliaksei-Dzeuksh-CV.pdf" "http://127.0.0.1:$PORT/classic.html"
