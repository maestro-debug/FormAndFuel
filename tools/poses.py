"""Stick-figure poses for the gym library. Each function takes t (0 = start, 1 = end of the effort)."""
from math import sin, cos, radians, sqrt

def at(p, deg, n):  # deg is clockwise from straight up
    return (p[0] + n * sin(radians(deg)), p[1] - n * cos(radians(deg)))
def mix(a, b, t): return a + (b - a) * t
def pt(a, b, t): return (mix(a[0], b[0], t), mix(a[1], b[1], t))
def joint(a, b, l1, l2, side):  # elbow or knee between two ends
    dx, dy = b[0]-a[0], b[1]-a[1]
    d = max(1, min(sqrt(dx*dx+dy*dy), l1+l2-.01))
    x = (l1*l1-l2*l2+d*d)/(2*d); h = sqrt(max(0, l1*l1-x*x))
    ux, uy = dx/sqrt(dx*dx+dy*dy), dy/sqrt(dx*dx+dy*dy)
    return (a[0]+ux*x-uy*h*side, a[1]+uy*x+ux*h*side)

class F:
    def __init__(s): s.lines=[]; s.head=None; s.weights=[]
    def line(s, c, *p): s.lines.append((c, p))
    def plate(s, p, r=9): s.weights.append((p[0], p[1], r))

def seated(f, hip=(160,160), lean=0, foot=(215,215)):
    sh = at(hip, lean, 55); f.head = at(sh, lean, 23)
    f.line('limb', hip, joint(hip, foot, 48, 50, -1), foot); f.line('limb', hip, sh)
    f.line('floor', (130,168), (185,168)); f.line('floor', (158,168), (158,219))
    return hip, sh

def standing(f, x=170, lean=0):
    a=(x,214); k=(x+2,166); h=(x,118); s=at(h,lean,54); f.head=at(s,lean,23)
    f.line('limb', h, k, a, (x+18,217)); f.line('limb', h, s)
    return h, s

def arm(f, s, e, w, weight=True):
    f.line('limb', s, e, w); f.line('spot', s, e)
    if weight: f.plate(w)

def bench(f, hip, sh):
    f.line('floor', (hip[0]+12, hip[1]+10), (sh[0]+25, sh[1]+10))
    f.line('floor', (hip[0], hip[1]+10), (hip[0], 219)); f.line('floor', (sh[0], sh[1]+10), (sh[0], 219))

def press_lying(f, t, angle):
    hip=(180,170); sh=at(hip, angle, 56); f.head=at(sh, angle, 22)
    f.line('limb', hip, (222,165), (232,215)); f.line('limb', hip, sh); bench(f, hip, sh)
    w=pt((sh[0]+8, sh[1]-14), (sh[0]+2, sh[1]-60), t)
    arm(f, sh, joint(sh, w, 32, 31, 1), w)

def bench_press(f,t): press_lying(f,t,-90)
def incline_press(f,t): press_lying(f,t,-58)

def pulldown(f,t):
    h,s=seated(f, lean=-10)
    w=pt((s[0]+8, s[1]-62), (s[0]+24, s[1]+4), t)
    f.line('floor', (w[0],12), w); arm(f, s, joint(s,w,33,32,1), w)

def pull_up(f,t):
    bar=(180,30); y=mix(94,58,t); s=(170,y); h=(168,y+54)
    f.line('floor',(120,30),(240,30)); f.head=(164,y-20)
    f.line('limb', h, (176,h[1]+40), (150,h[1]+68)); f.line('limb', h, s)
    arm(f, s, joint(s,bar,34,33,1), bar, False)

def deadlift(f,t):  # t=0 bar on floor
    a=(160,214); k=pt((183,170),(162,166),t); h=pt((132,160),(160,118),t)
    s=pt((188,130),(162,64),t); w=pt((180,197),(168,128),t)
    f.head=(s[0]+pt((18,-13),(0,-23),t)[0], s[1]+pt((18,-13),(0,-23),t)[1])
    f.line('limb', h, k, a, (180,217)); f.line('limb', h, s); f.line('spot', h, s)
    f.line('limb', s, w); f.plate(w, 19)

def hammer_curl(f,t):
    h,s=standing(f); e=at(s,174,32); arm(f, s, e, at(e, mix(176,32,t), 30))

def preacher_curl(f,t):
    h,s=seated(f, lean=12); e=at(s,128,34)
    f.line('floor',(s[0]+8,s[1]+14),(e[0]+6,e[1]+10)); f.line('floor',(e[0],e[1]+10),(e[0],219))
    arm(f, s, e, at(e, mix(122,-8,t), 31))

def pushdown(f,t):
    h,s=standing(f, 160, 8); e=at(s,168,31); w=at(e, mix(42,172,t), 30)
    f.line('floor',(225,14),(225,219)); f.line('floor',(225,14),w)
    arm(f, s, e, w, False); f.plate(w,5)

def overhead_ext(f,t):
    h,s=standing(f, 185, 6); e=at(s,22,32); w=at(e, mix(-130,18,t), 30)
    f.line('floor',(70,219),(70,150)); f.line('floor',(70,150),w)
    arm(f, s, e, w, False); f.plate(w,5)

def dip(f,t):  # t=0 bottom
    hand=(170,126); s=pt((188,104),(172,64),t); h=(s[0]-14,s[1]+53)
    f.head=(s[0]+5,s[1]-23)
    f.line('floor',(130,126),(215,126)); f.line('floor',(205,126),(205,219))
    f.line('limb', h, (h[0]+4,h[1]+38), (h[0]-30,h[1]+52)); f.line('limb', h, s)
    arm(f, s, joint(s,hand,33,32,1), hand, False)

def reverse_lunge(f,t):
    front=(190,214); h=pt((188,116),(160,160),t); back=pt((180,214),(92,206),t)
    s=at(h,6,54); f.head=at(s,6,23)
    f.line('far', h, joint(h,back,49,51,-1) if t>.02 else (184,165), back)
    k=joint(h,front,49,50,-1); f.line('limb', h, k, front, (208,217)); f.line('spot', h, k)
    f.line('limb', h, s); f.line('limb', s, at(s,176,31), at(s,176,60))

def leg_press(f,t):  # t=1 legs nearly straight
    h=(125,180); s=at(h,-55,55); f.head=at(s,-45,23)
    foot=pt((168,152),(205,116),t); k=joint(h,foot,48,48,-1)
    f.line('floor',(72,152),(130,194),(150,194)); f.line('floor',(110,194),(110,219))
    f.line('floor',(foot[0]-12,foot[1]-20),(foot[0]+20,foot[1]+17))
    f.line('limb', h, k, foot); f.line('spot', h, k); f.line('limb', h, s)
    f.line('limb', s, pt(s,h,.5), (h[0]+4,h[1]+6))

def leg_curl(f,t):
    h=(150,158); s=at(h,-10,55); f.head=at(s,-8,23); k=(198,160); a=at(k, mix(92,200,t), 48)
    f.line('floor',(130,168),(188,168)); f.line('floor',(155,168),(155,219))
    f.line('limb', h, s); f.line('limb', s, (162,135), (178,160))
    f.line('limb', h, k, a); f.line('spot', h, k); f.plate(a,7)

def shoulder_press(f,t):
    h,s=standing(f); w=pt((s[0]+14,s[1]-6),(s[0]+6,s[1]-52),t)
    arm(f, s, joint(s,w,32,31,1), w)

def front(f, y=118):  # facing the viewer
    s=(180,y-52); h=(180,y); f.head=(180,s[1]-24)
    f.line('limb', (158,215), h, (202,215)); f.line('limb', h, s)
    return (162,s[1]+4), (198,s[1]+4)

def arms_front(f, l, r, a_up, a_fore, weight=True):
    for sh, sign in ((l,-1),(r,1)):
        e=at(sh, sign*a_up, 34); w=at(e, sign*a_fore, 32)
        f.line('limb', sh, e, w); f.line('spot', sh, e)
        if weight: f.plate(w,8)
    f.line('limb', l, r)

def lateral_raise(f,t):
    l,r=front(f); arms_front(f,l,r, mix(172,92,t), mix(174,88,t))

def chest_fly(f,t):
    l,r=front(f)
    f.line('floor',(62,30),(62,219)); f.line('floor',(298,30),(298,219))
    for sh,sign,x in ((l,-1,62),(r,1,298)):
        w=pt((sh[0]+sign*60,sh[1]-2),(180+sign*5,sh[1]+42),t); e=joint(sh,w,34,32,-sign)
        f.line('floor',(x,44),w); f.line('limb',sh,e,w); f.line('spot',sh,e); f.plate(w,5)
    f.line('limb', l, r)

def rear_delt(f,t):  # chest on the bench, seen from the head end
    s=(180,112); f.head=(180,88)
    f.line('floor',(180,128),(180,219)); f.line('floor',(155,219),(205,219))
    f.line('limb',(152,215),(164,155),(180,140),(196,155),(208,215))
    arms_front(f,(162,112),(198,112), mix(172,96,t), mix(178,104,t))

GYM = {
 'bench-press':bench_press, 'incline-press':incline_press, 'chest-fly':chest_fly, 'lat-pulldown':pulldown,
 'pull-up':pull_up, 'deadlift':deadlift, 'hammer-curl':hammer_curl, 'preacher-curl':preacher_curl,
 'triceps-pushdown':pushdown, 'overhead-extension':overhead_ext, 'dip':dip, 'reverse-lunge':reverse_lunge,
 'leg-press':leg_press, 'leg-curl':leg_curl, 'shoulder-press':shoulder_press,
 'lateral-raise':lateral_raise, 'rear-delt-fly':rear_delt,
}

def frames(fn, n=13):
    out=[]
    for i in range(n):
        f=F(); fn(f, (1-cos(3.14159265*i/(n-1)))/2)
        r=lambda p:[round(p[0],1), round(p[1],1)]
        out.append({'l':[['floor',[r((35,219)),r((325,219))]]]+[[c,[r(p) for p in ps]] for c,ps in f.lines],
                    'h':r(f.head), 'w':[[round(v,1) for v in w] for w in f.weights]})
    return out
