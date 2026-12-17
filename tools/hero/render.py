#!/usr/bin/env python3
"""Render the original BG.GAME Santa hero as independent stills and silent H.264 loops.
Locked camera. Move a textured character mesh (not the whole picture), animate a coin
on a synchronized throw/catch trajectory, and composite airborne light in local space.
"""
import argparse, math, subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT=Path(__file__).resolve().parent
SITE=ROOT.parent.parent
ASSETS=ROOT/'art'
DIST=SITE/'dist'
FPS=24
N=96
TAU=2*math.pi
R=Image.Resampling

def clamp(n): return min(1,max(0,n))
def fade(n):
    n=clamp(n)
    return n*n*(3-2*n)
def mix(a,b,t): return a+(b-a)*t

def pose(t):
    swing=(-.035*math.exp(-((t-.13)/.095)**2)+.065*math.exp(-((t-.267)/.105)**2)
           +.030*math.exp(-((t-.59)/.14)**2)-.044*math.exp(-((t-.755)/.085)**2))
    reset=fade(t/.08)*fade((1-t)/.14)
    return swing*reset, math.sin(TAU*t)*.011, math.sin(TAU*t)*.006

def deform(u,v,t,hand):
    hu,hv=hand
    swing,lift,sway=pose(t)
    planted=fade((.99-v)/.31)
    extension=fade((u-(hu-.25))/.255)*math.exp(-((v-hv)/.128)**4)
    torso=math.exp(-((u-.51)/.43)**4)
    tail=fade((.24-u)/.24)*math.exp(-((v-.74)/.20)**2)
    nod=math.exp(-((v-.27)/.18)**2)*.006*math.sin(TAU*t+.4)*math.sin(math.pi*t)
    return sway*planted*torso+.22*swing*extension+nod, -lift*planted*torso-swing*extension+tail*.009*math.sin(TAU*t+.25)*math.sin(math.pi*t)

def mesh(sprite,t,hand):
    w,h=sprite.size
    X=[min(w,round(i*w/25)) for i in range(26)]
    Y=[min(h,round(i*h/25)) for i in range(26)]
    def pt(x,y):
        dx,dy=deform(x/w,y/h,t,hand)
        return (x-dx*w,y-dy*h)
    p={(x,y):pt(x,y) for x in X for y in Y}
    q=[]
    for iy in range(25):
        for ix in range(25):
            l,r=X[ix:ix+2]; u,b=Y[iy:iy+2]
            q.append(((l,u,r,b),sum((p[j] for j in [(l,u),(l,b),(r,b),(r,u)]),())))
    return sprite.transform((w,h),Image.Transform.MESH,q,resample=R.BICUBIC)

def coin_art():
    dim=256; yy,xx=np.mgrid[:dim,:dim]
    X=(xx-127.5)/123;Y=(yy-127.5)/123; rr=(X*X+Y*Y)**.5
    theta=np.arctan2(Y,X)
    glint=np.maximum(0,1-abs(X*.68+Y*.95+.29)*3.2)**2
    v=.48+.17*np.cos(theta+2.2)+.14*np.cos(theta*3+.6)+.22*glint
    v=np.where((rr>.82)&(rr<.90),v*.39,v)
    v=np.where((rr>.92)&(rr<.99),v+.22+.11*np.cos(theta*42),v)
    v=np.clip(v,0,1.16)
    rgb=np.stack([np.clip(268*v+73,0,255),np.clip(212*v+34,0,255),np.clip(117*v+2,0,255),np.clip((1.005-rr)*255*115,0,255)],axis=2).astype('uint8')
    out=Image.fromarray(rgb,'RGBA')
    d=ImageDraw.Draw(out)
    font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',110)
    d.text((128,130),'B',font=font,anchor='mm',fill=(216,144,42,255),stroke_width=2,stroke_fill=(255,228,141,228))
    return out

COIN=coin_art()

def coin_layer(base,x,y,diam,angle,roll):
    # Face narrows to an edge as it rotates; dark brass thickness stays visible.
    fromx=abs(math.cos(angle))
    wx=round(max(diam*.105,diam*fromx)); hh=round(diam)
    face=COIN.resize((wx,hh),R.LANCZOS)
    dark=Image.new('RGBA',(wx,hh),(115,52,25,255))
    dark.putalpha(face.getchannel('A'))
    token=Image.new('RGBA',(wx+7,hh+4))
    depth=round(1+2.3*(1-fromx))
    token.alpha_composite(dark,(depth+2,3))
    token.alpha_composite(face,(2,0))
    token=token.rotate(roll,resample=R.BICUBIC,expand=True)
    base.alpha_composite(token,(round(x-token.width/2),round(y-token.height/2)))

def make_bg(plate,size,mobile):
    # Cross-hero text area remains slightly quieter than the set.
    frame=ImageOps.fit(plate,size,method=R.LANCZOS,centering=(.5,.62 if not mobile else .46)).convert('RGB').filter(ImageFilter.UnsharpMask(radius=1.0,percent=48,threshold=4)).convert('RGBA')
    w,h=size
    y,x=np.mgrid[:h,:w]
    shade=20*np.exp(-((x/w-.50)/.22)**4-((y/h-.30)/.51)**4)
    a=np.zeros((h,w,4),dtype=np.uint8);a[:,:,:3]=[7,18,47];a[:,:,3]=shade.astype(np.uint8)
    return Image.alpha_composite(frame,Image.fromarray(a,'RGBA'))

def ground_shadow(bg,sprite,ox,oy,mobile):
    base=bg.copy()
    sw,sh=sprite.size
    # Soft shadows go behind the character, fixed to the actual snow plane.
    cx=ox+sw*.55
    shadow=Image.new('RGBA',bg.size)
    sd=ImageDraw.Draw(shadow)
    yy=oy+sh*.936
    sd.ellipse((cx-sw*.36,yy-sh*.041,cx+sw*.34,yy+sh*.040),fill=(14,26,69,81 if mobile else 103))
    sd.ellipse((cx-sw*.225,yy-sh*.020,cx+sw*.22,yy+sh*.020),fill=(24,39,82,122))
    base.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(max(2,sh*.018))))
    return base

def paint(bg,sprite,t,hand,ox,oy,height,mobile):
    base=bg.copy()
    sw,sh=sprite.size
    base.alpha_composite(mesh(sprite,t,hand),(ox,oy))
    start=.224; end=.719
    u=clamp((t-start)/(end-start))
    handx,handy=hand
    def arc(q):
        tx=mix(start,end,q)
        dx,dy=deform(handx,handy,tx,hand)
        ride=4*q*(1-q)
        return (ox+(handx+dx)*sw+sh*((.100 if mobile else .125)*math.sin(math.pi*q)+.044*math.sin(TAU*q)),
                oy+(handy+dy)*sh-sh*(.029+(.235 if mobile else .269)*ride))
    if start<=t<=end:
        c=arc(u)
        # Render only the recent coin path with a softly blown core and short tail.
        trail=Image.new('RGBA',bg.size)
        d=ImageDraw.Draw(trail)
        for i in range(19,0,-1):
            a=u-i*.018; b=u-(i-1)*.018
            if a<0: continue
            v=(1-i/20)**1.23
            d.line([arc(a),arc(b)],fill=(255,144+round(91*v),101+round(120*v),round(222*v)),width=max(1,round(sh*(.005+.009*v))))
        bb=trail.getbbox()
        if bb:
            pad=round(sh*.031)
            x0,y0=max(0,bb[0]-pad),max(0,bb[1]-pad)
            x1,y1=min(bg.width,bb[2]+pad),min(bg.height,bb[3]+pad)
            base.alpha_composite(trail.crop((x0,y0,x1,y1)).filter(ImageFilter.GaussianBlur(max(2,sh*.008))),(x0,y0))
        base.alpha_composite(trail)
        for j in range(9):
            t0=.15+.066*j;age=u-t0
            if not 0<age<.32: continue
            x,y=arc(t0)
            direction=math.sin(j*11.8)
            xx=x+direction*age*sh*.24; py=y+age*sh*(.10+.10*math.cos(j*7))
            rr=max(.8,sh*.009*(1-age/.32))
            a=round(220*(1-age/.32))
            dd=ImageDraw.Draw(base); dd.ellipse((xx-rr*.4,py-rr*.4,xx+rr*.4,py+rr*.4),fill=(255,223,145,a))
        coin_layer(base,*c,sh*(.081 if mobile else .084),.33+4*math.pi*u,-16+25*math.sin(TAU*u))
    elif t<start or t>end:
        # In the palm before the throw and after the catch.
        dx,dy=deform(handx,handy,t,hand)
        coin_layer(base,ox+(handx+dx)*sw,oy+(handy+dy-.029)*sh,sh*(.081 if mobile else .084),.33,-16)
    # Quiet in-frame snow: alpha vanishes at wrap and first/last frames match.
    fw,fh=bg.size
    flakes=Image.new('RGBA',bg.size)
    fdraw=ImageDraw.Draw(flakes)
    for i in range(32 if mobile else 56):
        phi=(t+(i*.61803398875)%1)%1
        fx=fw*((i*.754877666)%1)+sh*.030*math.sin(TAU*t+i)+sh*.07*phi
        fy=fh*((i*.472135955)%1)+sh*(.12+.12*((i*.57)%1))*phi
        radius=.55+((i*.381966)%1)*max(1,sh*.004)
        opacity=round((38+int((i*.324718)%1*79))*math.sin(math.pi*phi)**2)
        fdraw.ellipse((fx-radius,fy-radius,fx+radius,fy+radius),fill=(217,234,255,opacity))
    base.alpha_composite(flakes)
    return base.convert('RGB')

def sequence(variant,pic,rig,hand):
    mobile=variant=='mobile'
    size=(1152,1200) if mobile else (3840,1056)
    plate=make_bg(pic,size,mobile)
    height=round(size[1]*(290/700 if mobile else 322/422))
    sprite=rig.resize((round(rig.width*height/rig.height),height),R.LANCZOS)
    alpha=sprite.getchannel('A')
    sprite=sprite.convert('RGB').filter(ImageFilter.UnsharpMask(radius=.9,percent=32,threshold=5));sprite.putalpha(alpha)
    origin=(int(size[0]*.50-sprite.width*.53),int(size[1]*.893-height)) if mobile else (int(size[0]*.083),int(size[1]*.958-height))
    plate=ground_shadow(plate,sprite,*origin,mobile)
    still=DIST/f'hero-{variant}-hd-poster.webp'
    first=paint(plate,sprite,0,hand,*origin,height,mobile)
    first.save(still,'WEBP',quality=94,method=6)
    dst=DIST/f'hero-{variant}-hd-toss.mp4'
    if args.preview:
        contact=Image.new('RGB',(int(size[0]*.55),int(size[1]*.55)*4))
        for i,t in enumerate([0,.23,.46,.74]):
            tile=paint(plate,sprite,t,hand,*origin,height,mobile).resize((contact.width,contact.height//4),R.LANCZOS)
            contact.paste(tile,(0,tile.height*i))
        contact.save(f'/tmp/bg-hero-{variant}-story.jpg',quality=92)
        return
    cmd=['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{size[0]}x{size[1]}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-crf','13' if mobile else '12','-preset','fast','-threads','5' if not mobile else '3','-profile:v','high','-level:v','5.1' if not mobile else '4.2','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-vf','scale=out_color_matrix=bt709','-pix_fmt','yuv420p','-movflags','+faststart',str(dst)]
    proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    with proc.stdin as pipe:
        for frame in range(N):
            image=first if frame==0 else paint(plate,sprite,frame/N,hand,*origin,height,mobile)
            pipe.write(image.tobytes())
    if proc.wait(): raise RuntimeError(f'FFmpeg failed for {variant}')

p=argparse.ArgumentParser()
p.add_argument('--preview',action='store_true')
p.add_argument('--variant',choices=['desktop','mobile','both'],default='both')
p.add_argument('--hand',type=float,nargs=2,required=True,help='Palm anchor as fraction of isolated character canvas')
args=p.parse_args()
rig=Image.open(ASSETS/'santa-dragon.webp').convert('RGBA')
for variant in (['desktop','mobile'] if args.variant=='both' else [args.variant]):
    sequence(variant,Image.open(ASSETS/f'{variant}-plate.webp'),rig,tuple(args.hand))
