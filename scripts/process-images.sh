#!/usr/bin/env bash
# Approved stills from assets-src/ → WebP in public/assets/ (lg 2560 / sm 1280 wide).
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
src="$root/assets-src"
out="$root/public/assets"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# img <source> <dest path without extension> [4:3] [thumb]
img() {
  local file=$1 dest=$2 input=$1 lg=(-resize 2560 0)
  mkdir -p "$out/$(dirname "$dest")"
  if [[ ${3:-} == 4:3 ]]; then
    input="$tmp/crop.png"
    lg=()  # the 4:3 crop is 2048 wide: keep native, never upscale
    ffmpeg -loglevel error -y -i "$file" -vf "crop=ih*4/3:ih" "$input"
  fi
  cwebp -quiet -q 80 ${lg[@]+"${lg[@]}"} "$input" -o "$out/$dest.webp"
  cwebp -quiet -q 78 -resize 1280 0 "$input" -o "$out/$dest-sm.webp"
  if [[ ${4:-} == thumb ]]; then
    cwebp -quiet -q 75 -resize 480 0 "$input" -o "$out/$dest-thumb.webp"
  fi
}

# Scenes built from stills
for i in 1 2 3 4 5; do img "$src/scenes/construction/stage-$i.jpg" "scenes/construction/stage-$i"; done
img "$src/tower/master-hero.jpg" "scenes/construction/stage-6"
img "$src/tower/master-hero.jpg" "scenes/day-night/day"
for s in dusk blue-hour night; do img "$src/scenes/day-night/$s.jpg" "scenes/day-night/$s"; done

# Explorer
img "$src/explorer/tower/tower-evening.jpg" "explorer/tower/tower-evening"
for t in 1br 2br 3br penthouse; do img "$src/explorer/units/$t.jpg" "explorer/units/$t/cutaway"; done
for t in 1br 2br 3br; do cp "$src/explorer/plans/$t.svg" "$out/explorer/units/$t/plan.svg"; done
cp "$src/explorer/plans/penthouse-l1.svg" "$src/explorer/plans/penthouse-l2.svg" "$out/explorer/units/penthouse/"
for r in living kitchen master-bedroom; do img "$src/explorer/rooms/2br/$r.jpg" "explorer/rooms/2br/$r" "" thumb; done
for r in great-room kitchen master-suite terrace; do
  img "$src/explorer/rooms/penthouse/$r.jpg" "explorer/rooms/penthouse/$r" "" thumb
  img "$src/explorer/rooms/penthouse/$r-morning.jpg" "explorer/rooms/penthouse/$r-morning"
done
for v in low mid high; do img "$src/explorer/views/$v.jpg" "explorer/views/$v"; done

# Amenities: overview full frame, zone photos cropped to 4:3
img "$src/explorer/amenities/overview.jpg" "explorer/amenities/overview"
for z in resort-pool lounge restaurant spa-gym lobby; do img "$src/explorer/amenities/$z.jpg" "explorer/amenities/$z" 4:3 thumb; done

du -sh "$out/scenes/construction" "$out/scenes/day-night" "$out/explorer"
