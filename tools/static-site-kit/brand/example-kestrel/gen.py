from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from symbol import path_d
import os
GOLD="#B59257"; INK="#17120C"; CREAM="#F2ECE2"; CREAM_TEXT="#F5EBDB"
SERIF="fonts/Castoro-400.ttf"; SANS="fonts/RedHatDisplay-400.ttf"
def text_d(fontfile,text,cap,x0,x1,baseline):
    f=TTFont(fontfile); gs=f.getGlyphSet(); cmap=f.getBestCmap(); capH=f['OS/2'].sCapHeight; s=cap/capH
    glyf=f['glyf'] if 'glyf' in f else None
    names=[cmap[ord(c)] for c in text]
    adv=[f['hmtx'][n][0]*s for n in names]
    def ink(n):
        g=glyf[n]; return (g.xMin*s,g.xMax*s) if hasattr(g,'xMin') else (0,f['hmtx'][n][0]*s)
    first_l=ink(names[0])[0]; last=ink(names[-1])
    natural=sum(adv[:-1])+last[1]-first_l
    gaps=len(text)-1; tr=((x1-x0)-natural)/gaps
    x=x0-first_l; out=[]
    for n,a in zip(names,adv):
        pen=SVGPathPen(gs); gs[n].draw(TransformPen(pen,(s,0,0,-s,x,baseline)))
        cmds=pen.getCommands()
        if cmds: out.append(cmds)
        x+=a+tr
    return "".join(out)
SW,SH=757,304
def symbol_at(cx,top,width):
    sc=width/SW; return path_d(dx=cx,dy=top,s=sc), sc
def svg(vb,body,bg=None,title="Kestrel Attorneys Inc."):
    x,y,w,h=vb
    r=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" role="img" aria-label="{title}"><title>{title}</title>{r}{body}</svg>'
def stacked(ink,sub,gold=GOLD,bg=None):
    sym,_=symbol_at(625.5,357,753)
    k=text_d(SERIF,"KESTREL",103,166,1090,826)
    a=text_d(SANS,"ATTORNEYS INC.",26,326,933,903)
    body=f'<path fill="{gold}" d="{sym}"/><path fill="{ink}" d="{k}"/><path fill="{sub}" d="{a}"/>'
    return svg((118,309,1020,642),body,bg)
def horizontal(ink,sub,gold=GOLD,bg=None):
    w=571; h=SH*w/SW; sym,_=symbol_at(152+w/2,439-h/2,w)
    k=text_d(SERIF,"KESTREL",101,755,1620,450)
    a=text_d(SANS,"ATTORNEYS INC.",26,886,1499,531)
    body=f'<path fill="{gold}" d="{sym}"/><path fill="{ink}" d="{k}"/><path fill="{sub}" d="{a}"/>'
    return svg((104,299,1564,280),body,bg)
def symbol_only(color,bg=None,pad=0.06):
    p=SW*pad; sym,_=symbol_at(0,0,SW)
    return svg((-SW/2-p,-p,SW+2*p,SH+2*p),f'<path fill="{color}" d="{sym}"/>',bg,"Kestrel Attorneys Inc. symbol")
def favicon():
    # square, gold symbol on ink, symbol fills 86% of width
    S=100; w=96; h=SH*w/SW; sym,_=symbol_at(50,50-h/2+2,w)
    return svg((0,0,S,S),f'<path fill="{GOLD}" d="{sym}"/>',INK,"Kestrel Attorneys Inc.")
os.makedirs('out',exist_ok=True)
files={
 'kestrel-logo-stacked.svg':stacked(INK,INK),
 'kestrel-logo-stacked-reversed.svg':stacked(CREAM_TEXT,CREAM_TEXT),
 'kestrel-logo-horizontal.svg':horizontal(INK,INK),
 'kestrel-logo-horizontal-reversed.svg':horizontal(CREAM_TEXT,CREAM_TEXT),
 'kestrel-symbol-gold.svg':symbol_only(GOLD),
 'kestrel-symbol-ink.svg':symbol_only(INK),
 'kestrel-symbol-cream.svg':symbol_only(CREAM_TEXT),
 'favicon.svg':favicon(),
}
for n,c in files.items(): open('out/'+n,'w').write(c)
print({n:len(c) for n,c in files.items()})
