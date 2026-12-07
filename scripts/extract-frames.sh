#!/usr/bin/env bash
# Usage: extract-frames.sh <video> <scene-id> <first-frame> <last-frame> <step>
# Writes public/assets/scenes/<scene-id>/{lg,sm}/0001.webp …
set -euo pipefail

video=$1 scene=$2 first=$3 last=$4 step=$5
root=$(cd "$(dirname "$0")/.." && pwd)
out="$root/public/assets/scenes/$scene"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

ffmpeg -loglevel error -i "$video" \
  -vf "select='between(n\,$first\,$last)*not(mod(n-$first\,$step))'" \
  -fps_mode vfr "$tmp/%04d.png"

rm -rf "$out"
mkdir -p "$out/lg" "$out/sm"
for f in "$tmp"/*.png; do
  name=$(basename "$f" .png)
  cwebp -quiet -q 75 "$f" -o "$out/lg/$name.webp"
  cwebp -quiet -q 72 -resize 854 480 "$f" -o "$out/sm/$name.webp"
done

echo "$scene: $(ls "$out/lg" | wc -l | tr -d ' ') frames, lg $(du -sh "$out/lg" | cut -f1), sm $(du -sh "$out/sm" | cut -f1)"
