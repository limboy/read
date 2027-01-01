#!/bin/sh
# Replaces /Applications/Read.app with the build, and opens it again if it was open.
set -eu
cd "$(dirname "$0")"

built=build/darwin-arm64/Read.app
installed=/Applications/Read.app
next=/Applications/.Read.app.new

running() { pgrep -f "$installed/Contents/MacOS/" >/dev/null; }

codesign --verify --deep --strict "$built"
rm -rf "$next"
ditto "$built" "$next"

was_open=
if running; then
  was_open=1
  osascript -e 'tell application id "me.limboy.read" to quit' # which saves where it was
  tries=0
  while running; do
    tries=$((tries + 1))
    if [ "$tries" -gt 50 ]; then
      rm -rf "$next"
      echo "Read did not quit. Quit it and try again." >&2
      exit 1
    fi
    sleep 0.1
  done
fi

rm -rf "$installed"
mv "$next" "$installed"
echo "Installed $installed"
if [ -n "$was_open" ]; then
  open "$installed"
fi
