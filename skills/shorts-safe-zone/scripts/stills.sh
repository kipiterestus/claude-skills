#!/bin/bash
# Contact sheet of chosen frames with the Shorts UI zones tinted red, for a visual check.
# usage: bash scripts/stills.sh <Comp> <prefix> frame1 frame2 ...
comp=$1; pre=$2; shift 2
npx remotion bundle --out-dir=out/bundle >/dev/null 2>&1
mkdir -p out/stills; rm -f out/stills/$pre*.jpg
for f in "$@"; do npx remotion still out/bundle $comp out/stills/$pre$f.jpg --frame=$f --scale=0.3 --image-format=jpeg 2>&1 | grep -iE "error" | head -3; done
.sound-env/Scripts/python - "$pre" "$@" <<'PY'
import sys
from PIL import Image, ImageDraw
pre=sys.argv[1]; fs=sys.argv[2:]
S=0.3; X0,X1,Y0,Y1=60,900,280,1440  # keep in sync with src/safe.ts
ims=[]
for f in fs:
    im=Image.open(f'out/stills/{pre}{f}.jpg').convert('RGBA'); w,h=im.size
    ov=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(ov)
    for box in [(0,0,w,Y0*S),(0,Y1*S,w,h),(0,Y0*S,X0*S,Y1*S),(X1*S,Y0*S,w,Y1*S)]: d.rectangle(box,fill=(255,0,60,60))
    d.rectangle((X0*S,Y0*S,X1*S,Y1*S),outline=(255,0,60,200),width=2)
    ims.append(Image.alpha_composite(im,ov).convert('RGB'))
w,h=ims[0].size; cols=min(8,len(ims)); rows=(len(ims)+cols-1)//cols
sh=Image.new('RGB',(w*cols,h*rows)); d=ImageDraw.Draw(sh)
for i,(im,f) in enumerate(zip(ims,fs)):
    sh.paste(im,((i%cols)*w,(i//cols)*h)); d.text(((i%cols)*w+5,(i//cols)*h+5),f,fill='yellow')
sh.save(f'out/sheet_{pre}.jpg',quality=85)
PY
