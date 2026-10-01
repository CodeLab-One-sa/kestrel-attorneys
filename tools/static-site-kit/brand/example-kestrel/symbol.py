# Kestrel symbol: left halves in axis-relative units, mirrored for perfect symmetry.
BODY_L=[(0,72.25),(-29.5,34),(-33.75,53.75),(-136.5,14),(-378.5,14),(-181.25,101.75),(-56.5,83),(-42,101.5),(-42,71.25),(-12.25,187.75),(-19.25,291.75),(0,304)]
HEAD_L=[(0,0),(-15.5,4.25),(-26.25,15),(0,60)]
FEATHER_IN_L=[(-24.75,179.75),(-63,263),(-34.25,276),(-19.5,193.25)]
FEATHER_OUT_L=[(-31.9,161.5),(-105.9,239.6),(-77.4,254.2),(-29.1,170.4)]
def full(half):
    # half runs from axis top point to axis bottom point along the left side
    right=[(-x,y) for x,y in reversed(half[1:-1])]
    return half+right
def mirror(poly): return [(-x,y) for x,y in reversed(poly)]
def shapes():
    return [full(BODY_L),full(HEAD_L),FEATHER_IN_L,mirror(FEATHER_IN_L),FEATHER_OUT_L,mirror(FEATHER_OUT_L)]
def path_d(dx=0,dy=0,s=1.0):
    out=[]
    for p in shapes():
        pts=[f"{(x*s+dx):.2f} {(y*s+dy):.2f}".replace('.00','') for x,y in p]
        out.append("M"+" L".join(pts)+"Z")
    return "".join(out)
W,H=757,304  # symbol extents: x -378.5..378.5, y 0..304
