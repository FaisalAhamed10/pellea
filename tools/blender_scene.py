import bpy,math,random,sys
from mathutils import Vector
A=sys.argv[sys.argv.index("--")+1:]
D=A[0]; jobs=A[1].split(","); Q=float(A[2]) if len(A)>2 else 1
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'
    p=bpy.context.preferences.addons['cycles'].preferences
    try:
        p.compute_device_type='OPTIX'; p.get_devices()
        for d in p.devices: d.use=d.type=='OPTIX'
        s.cycles.device='GPU'
    except Exception as e: print("GPU",e)
    s.cycles.samples=int(260*Q) or 16; s.cycles.use_denoising=True
    s.cycles.max_bounces=14; s.cycles.transmission_bounces=12; s.cycles.transparent_max_bounces=16
    s.cycles.sample_clamp_indirect=6
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'
    s.render.image_settings.file_format='PNG'
    w=bpy.data.worlds.new("w"); s.world=w; w.use_nodes=True
    return s
def world(c,st):
    b=bpy.context.scene.world.node_tree.nodes.get("Background")
    b.inputs[0].default_value=(*c,1); b.inputs[1].default_value=st
def hexl(h):
    v=[int(h[i:i+2],16)/255 for i in(1,3,5)]
    return tuple(((x+.055)/1.055)**2.4 if x>.04 else x/12.92 for x in v)
def mat(n,col,rough=.5,trans=0,ior=1.45,metal=0,sss=0,coat=0,bump=0,bscale=40):
    m=bpy.data.materials.new(n); m.use_nodes=True; N=m.node_tree.nodes; L=m.node_tree.links
    b=N["Principled BSDF"]; b.inputs["Base Color"].default_value=(*hexl(col),1)
    b.inputs["Roughness"].default_value=rough; b.inputs["IOR"].default_value=ior; b.inputs["Metallic"].default_value=metal
    b.inputs["Transmission Weight"].default_value=trans; b.inputs["Coat Weight"].default_value=coat
    if sss: b.inputs["Subsurface Weight"].default_value=sss; b.inputs["Subsurface Radius"].default_value=(.05,.035,.02); b.inputs["Subsurface Scale"].default_value=1
    if bump:
        t=N.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value=bscale; t.inputs["Detail"].default_value=8
        u=N.new("ShaderNodeBump"); u.inputs["Strength"].default_value=bump; u.inputs["Distance"].default_value=.02
        c=N.new("ShaderNodeTexCoord"); L.new(c.outputs["Object"],t.inputs["Vector"])
        L.new(t.outputs["Fac"],u.inputs["Height"]); L.new(u.outputs["Normal"],b.inputs["Normal"])
    return m
def stone():
    m=bpy.data.materials.new("trav"); m.use_nodes=True; N=m.node_tree.nodes; L=m.node_tree.links; b=N["Principled BSDF"]
    c=N.new("ShaderNodeTexCoord"); mp=N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value=(1.1,1.1,7)
    L.new(c.outputs["Object"],mp.inputs["Vector"])
    n=N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value=1.6; n.inputs["Detail"].default_value=10; n.inputs["Distortion"].default_value=.5
    L.new(mp.outputs[0],n.inputs["Vector"])
    r=N.new("ShaderNodeValToRGB"); e=r.color_ramp.elements
    e[0].position=.3; e[0].color=(*hexl("#BFA88C"),1); e[1].position=.7; e[1].color=(*hexl("#EADFCE"),1)
    x=e.new(.5); x.color=(*hexl("#DBCCB6"),1)
    L.new(n.outputs["Fac"],r.inputs[0])
    # pits
    mp2=N.new("ShaderNodeMapping"); mp2.inputs["Scale"].default_value=(7,7,34); L.new(c.outputs["Object"],mp2.inputs["Vector"])
    p=N.new("ShaderNodeTexNoise"); p.inputs["Scale"].default_value=2.2; p.inputs["Detail"].default_value=6; L.new(mp2.outputs[0],p.inputs["Vector"])
    pr=N.new("ShaderNodeValToRGB"); pe=pr.color_ramp.elements; pe[0].position=.29; pe[0].color=(0,0,0,1); pe[1].position=.37; pe[1].color=(1,1,1,1)
    L.new(p.outputs["Fac"],pr.inputs[0])
    mx=N.new("ShaderNodeMixRGB"); mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=.28
    L.new(r.outputs[0],mx.inputs[1]); L.new(pr.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],b.inputs["Base Color"])
    bu=N.new("ShaderNodeBump"); bu.inputs["Strength"].default_value=.7; bu.inputs["Distance"].default_value=.03
    L.new(pr.outputs[0],bu.inputs["Height"]); L.new(bu.outputs[0],b.inputs["Normal"]); b.inputs["Roughness"].default_value=.62
    return m
def obj(n,v,f,m,smooth=True):
    me=bpy.data.meshes.new(n); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new(n,me); bpy.context.collection.objects.link(o)
    if m: me.materials.append(m)
    if smooth: me.polygons.foreach_set("use_smooth",[True]*len(me.polygons))
    return o
def rnd(pts,k=8):
    "pts (r,z,rad) -> rounded polyline"
    out=[]
    for i,(x,z,rad) in enumerate(pts):
        p=Vector((x,z))
        if rad<=0 or i in(0,len(pts)-1): out.append(p); continue
        a=Vector(pts[i-1][:2])-p; b=Vector(pts[i+1][:2])-p
        r=min(rad,a.length*.49,b.length*.49); s=p+a.normalized()*r; e=p+b.normalized()*r
        for j in range(k+1):
            t=j/k; out.append(s*(1-t)**2+p*2*t*(1-t)+e*t*t)
    return out
def lathe(n,pts,m,seg=160,loc=(0,0,0),ribs=0,rib=0):
    P=rnd(pts); v=[];f=[]
    for p in P:
        for s in range(seg):
            a=2*math.pi*s/seg; r=max(p.x,1e-5)
            if ribs: r-=rib*(.5+.5*math.cos(ribs*a))
            v.append((r*math.cos(a),r*math.sin(a),p.y))
    for i in range(len(P)-1):
        for s in range(seg):
            t=(s+1)%seg; f.append((i*seg+s,i*seg+t,(i+1)*seg+t,(i+1)*seg+s))
    o=obj(n,v,f,m); o.location=loc; 
    return o
def label(img,r,z0,h,asp,m_rough=.4,off=.0015,shape=None,name="lab"):
    w=h*asp; v=[];uv=[];f=[]; nx=48;ny=40
    for j in range(ny+1):
        for i in range(nx+1):
            u=i/nx; t=j/ny; x=(u-.5)*w; z=z0+h*t
            if shape: v.append(shape(x,z,off))
            else:
                a=x/r; v.append(((r+off)*math.sin(a),-(r+off)*math.cos(a),z))
            uv.append((u,t))
    for j in range(ny):
        for i in range(nx):
            a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    m=bpy.data.materials.new(name); m.use_nodes=True; N=m.node_tree.nodes; L=m.node_tree.links; b=N["Principled BSDF"]
    t=N.new("ShaderNodeTexImage"); t.image=bpy.data.images.load(f"{D}/lab/{img}.png"); L.new(t.outputs[0],b.inputs["Base Color"]); L.new(t.outputs[1],b.inputs["Alpha"]); b.inputs["Roughness"].default_value=m_rough
    o=obj(name,v,f,m); ul=o.data.uv_layers.new()
    for lp in o.data.loops: ul.data[lp.index].uv=uv[lp.vertex_index]
    o.visible_shadow=False
    return o
def group(objs,loc,rot):
    e=bpy.data.objects.new("g",None); bpy.context.collection.objects.link(e)
    for o in objs: o.parent=e
    e.location=loc; e.rotation_euler=(0,0,math.radians(rot)); return e
CAP="#9C8166"
def pump(r,z,m):
    o=[lathe("collar",[(0,z,0),(r*.62,z,0),(r*.62,z+.17,.02),(r*.2,z+.17,.01),(r*.2,z+.17,0)],m),
       lathe("stem",[(.035,z+.15,0),(.035,z+.34,0)],m),
       lathe("head",[(0,z+.30,0),(.115,z+.30,.012),(.115,z+.405,.03),(0,z+.405,0)],m)]
    # nozzle
    cu=bpy.data.curves.new("noz","CURVE"); cu.dimensions='3D'; cu.bevel_depth=.033; cu.bevel_resolution=8; cu.use_fill_caps=True
    s=cu.splines.new("BEZIER"); s.bezier_points.add(1); P=s.bezier_points
    P[0].co=(0,0,z+.365); P[0].handle_left=(.1,0,z+.365); P[0].handle_right=(-.18,0,z+.365)
    P[1].co=(-.36,0,z+.31); P[1].handle_left=(-.29,0,z+.365); P[1].handle_right=(-.38,0,z+.29)
    c=bpy.data.objects.new("noz",cu); bpy.context.collection.objects.link(c); cu.materials.append(m); o.append(c); return o
def cleanser():
    b=mat("bone","#E6DCCB",.38,sss=.25); c=mat("cap",CAP,.42); r=.3
    o=[lathe("b",[(0,0,0),(r,0,.03),(r,1.28,.10),(r*.5,1.36,.03),(r*.5,1.40,0),(0,1.40,0)],b)]+pump(r,1.38,c)
    return o+[label("cleanser",r,.17,.98,760/1500)]
def serum(img,glass,liq,lr):
    r=.185; H=.74; t=.018
    g=mat("glass",glass,.06 if img=="vitc" else .30,trans=1,ior=1.5); l=mat("liq",liq,.05 if img=="vitc" else .3,trans=lr,ior=1.35); c=mat("cap",CAP,.42); rub=mat("rub","#EDE4D6",.5)
    o=[lathe("g",[(0,0,0),(r,0,.03),(r,H,.07),(.085,H+.06,.02),(.085,H+.13,0),(.07,H+.13,0),(.07,H+.05,.02),(r-t,H-.02,.06),(r-t,.05,.03),(0,.05,0)],g),
       lathe("l",[(0,.052,0),(r-t-.002,.052,.03),(r-t-.002,H*.84,.004),(0,H*.84,0)],l),
       lathe("cap",[(.07,H+.07,0),(.118,H+.07,.006),(.118,H+.30,.012),(.06,H+.30,0)],c),
       lathe("bulb",[(.07,H+.29,0),(.066,H+.36,.02),(.06,H+.47,.02),(.062,H+.58,.05),(0,H+.60,0)],rub),
       lathe("pip",[(0,.13,0),(.022,.13,.01),(.022,H+.1,0)],mat("pip","#FFFFFF",.05,trans=1,ior=1.2))]
    return o+[label(img,r,.095,.575,620/1080)]
def vitc(): return serum("vitc","#CFA478","#EBCB9E",.9)
def niac(): return serum("niac","#F3EEE4","#F1EADD",.15)
def jar(img,glass,tr,lid):
    r=.37; g=mat("jar",glass,.3,trans=tr,ior=1.48,sss=.2 if not tr else 0,coat=.3); c=mat("lid",lid,.42)
    return [lathe("j",[(0,0,0),(r,0,.045),(r,.36,.03),(.33,.385,.01),(.33,.40,0),(0,.40,0)],g),
      lathe("lid",[(0,.385,0),(r+.004,.385,.008),(r+.004,.585,.022),(0,.585,0)],c),
      label(img,r,.085,.225,1500/560)]
def barrier(): return jar("barrier","#EFE8DC",0,CAP)
def night(): return jar("night","#4A382B",0,CAP)
def spf():
    b=mat("tube","#E4D3BC",.36,sss=.2); c=mat("cap",CAP,.42); R=.23; z0=.3; z1=1.5
    def half(z):
        t=(z-z0)/(z1-z0); t=max(0,min(1,t)); return R+(.36-R)*t**.8, R*(1-t**1.6)+.012
    seg=160; v=[];f=[]; n=60
    for i in range(n+1):
        z=z0+(z1-z0)*i/n; a,bb=half(z)
        for s in range(seg):
            q=2*math.pi*s/seg; v.append((a*math.cos(q),bb*math.sin(q),z))
    a,bb=half(z1)
    for z in (z1+.002,z1+.11):
        for s in range(seg):
            q=2*math.pi*s/seg; v.append((a*math.cos(q),.013*math.sin(q),z))
    m=n+3
    for i in range(m-1):
        for s in range(seg):
            t=(s+1)%seg; f.append((i*seg+s,i*seg+t,(i+1)*seg+t,(i+1)*seg+s))
    f.append(tuple((m-1)*seg+s for s in range(seg)))
    def shp(x,z,off):
        a,bb=half(z); k=max(0,1-(x/a)**2)**.5; return (x,-(bb*k+off*2),z)
    return [obj("tube",v,f,b), lathe("cap",[(0,0,0),(R+.004,0,.015),(R+.004,.31,.015),(0,.31,0)],c), label("spf",R,.42,.86,760/1400,shape=shp)]
P=dict(cleanser=cleanser,vitc=vitc,niac=niac,barrier=barrier,spf=spf,night=night)
def box(x0,x1,y0,y1,z0,z1,m,bev=.012):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object; o.scale=(x1-x0,y1-y0,z1-z0)
    bpy.ops.object.transform_apply(location=False,scale=True); o.data.materials.append(m)
    b=o.modifiers.new("b","BEVEL"); b.width=bev; b.segments=3; return o
def backdrop(col,y=1.6,bump=.12):
    m=mat("wall",col,.85,bump=bump,bscale=6); prof=[(-14,0)]+[(y-1+math.sin(i/12*math.pi/2),1-math.cos(i/12*math.pi/2)) for i in range(13)]+[(y,14)]
    v=[];f=[]
    for yy,z in prof: v+= [(-20,yy,z),(20,yy,z)]
    for i in range(len(prof)-1): f.append((2*i,2*i+1,2*i+3,2*i+2))
    return obj("bd",v,f,m)
def sun(direction,st,ang,col=(1,.93,.84)):
    l=bpy.data.lights.new("s","SUN"); l.energy=st; l.angle=math.radians(ang); l.color=col
    o=bpy.data.objects.new("s",l); bpy.context.collection.objects.link(o); o.rotation_euler=Vector(direction).to_track_quat('-Z','Y').to_euler(); return o
def area(loc,tgt,size,e,col=(1,1,1)):
    l=bpy.data.lights.new("a","AREA"); l.energy=e; l.size=size; l.color=col; o=bpy.data.objects.new("a",l); bpy.context.collection.objects.link(o)
    o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def leaves(center,d,seed=1,n=5,scale=1,dist=5):
    "branch gobo along the reverse sun direction"
    random.seed(seed); d=Vector(d).normalized(); c=Vector(center)-d*dist; q=d.to_track_quat('-Z','Y'); m=mat("leaf","#334422",.9); v=[];f=[]
    def add(p,a,L,W):
        k=10; base=len(v); dx=Vector((math.cos(a),math.sin(a))); nn=Vector((-dx.y,dx.x))
        for i in range(k+1):
            t=i/k; w=W*math.sin(math.pi*t**.8)*(1-.25*t); pt=p+dx*L*t
            for s in(-1,1): z=pt+nn*w*s; v.append(tuple(c+q@Vector((z.x,z.y,0))))
        for i in range(k): f.append((base+2*i,base+2*i+1,base+2*i+3,base+2*i+2))
    for b in range(n):
        p=Vector((random.uniform(-1.6,1.6),random.uniform(-1.2,1.6)))*scale; a=random.uniform(2.6,3.9)
        for i in range(13):
            p2=p+Vector((math.cos(a),math.sin(a)))*.17*scale; add(p,a,.18*scale,.008*scale)
            for s in(-1,1): add(p2,a+s*random.uniform(.6,1.0),random.uniform(.3,.5)*scale,.05*scale)
            p=p2; a+=random.uniform(-.14,.1)
    o=obj("lv",v,f,m,False); o.visible_camera=False; o.visible_glossy=False; o.visible_transmission=False
def cam(loc,tgt,lens,w,h,f=0,focus=None,shift=(0,0)):
    s=bpy.context.scene; c=bpy.data.cameras.new("c"); c.lens=lens; c.shift_x,c.shift_y=shift; o=bpy.data.objects.new("c",c); bpy.context.collection.objects.link(o)
    o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); s.camera=o
    if f: c.dof.use_dof=True; c.dof.aperture_fstop=f; c.dof.focus_distance=(Vector(focus or tgt)-Vector(loc)).length
    s.render.resolution_x=int(w*(1 if Q>=1 else .5)); s.render.resolution_y=int(h*(1 if Q>=1 else .5))
def go(n): s=bpy.context.scene; s.render.filepath=f"{D}/out/{n}.png"; bpy.ops.render.render(write_still=True); print("DONE",n)
H={"cleanser":1.8,"vitc":1.34,"niac":1.34,"barrier":.585,"spf":1.61,"night":.585}
def pack(n):
    s=reset(); world((1,.96,.91),.55); backdrop("#E4DBCE",2.2,.05)
    group(P[n](),(0,0,0),5 if n!="cleanser" else 8)
    h=H[n]; sun((.75,.75,-.95),2.6,9); area((-2.5,-2.2,2.6),(0,0,.6),2.2,60); area((3,-1,1.5),(0,0,.5),1.5,18,(1,.9,.8))
    dist=5.3 if h>1.5 else (4.3 if h>1 else 3.1)
    cam((0,-dist,h*.5+.45),(0,0,h*.5+.02),70,1200,1500); go("pack-"+n)
SC=dict(cleanser=1,vitc=2,niac=3,barrier=4,spf=5,night=6)
def life(n):
    s=reset(); i=SC[n]; world((1,.95,.89),.35); backdrop({"vitc":"#DCCBB4","night":"#CDB79E"}.get(n,"#E2D7C7"),1.5)
    st=stone(); h=H[n]; d=(.85,.7,-.75)
    box(-.75,.75,-.55,.6,0,.34,st); box(.28,1.5,-.2,.9,0,.95 if h<1 else 1.25,st)
    if i%2: lathe("disc",[(0,.34,0),(.5,.34,.01),(.5,.42,.01),(0,.42,0)],st,loc=(-.2,-.05,0)); z=.42
    else: z=.34
    group(P[n](),(-.2,-.05,z),4 if n!="cleanser" else 8)
    sun(d,5.2,.9); leaves((0,.6,1.2),d,seed=i*7+3,n=3,scale=.9); area((-2,-3,2),(0,0,.8),2,22)
    dist=5.6 if h>1 else 4.3
    cam((-.55,-dist,z+h*.5+.55),(.0,0,z+h*.5+.05),62,1200,1500,f=2.2,focus=(-.2,-.3,z+h*.5)); go("life-"+n)
def hero(mob=False):
    s=reset(); world((1,.95,.88),.38); backdrop("#DFD3C2",1.55); st=stone(); d=(.9,.62,-.62)
    if not mob:
        x=.55
        box(x-.5,x+3.4,-.75,.95,0,.3,st); box(x+.75,x+2.1,-.2,.95,.3,.85,st); box(x+2.1,x+3.4,-.05,.95,.3,.58,st); box(x-.2,x+.75,.3,.95,.3,1.25,st)
        pl=[("cleanser",x+1.12,.2,.85,4),("spf",x+1.78,.22,.85,-5),("niac",x+2.5,.28,.58,-9),("night",x+2.75,-.45,.3,-14),("barrier",x+.98,-.5,.3,2),("vitc",x+.15,-.22,.3,0)]
    else:
        box(-1.1,1.2,-.75,.95,0,.3,st); box(-.15,1.2,-.1,.95,.3,.85,st); 
        pl=[("cleanser",.28,.25,.85,4),("spf",.86,.25,.85,0),("vitc",-.55,-.1,.3,-12),("barrier",.05,-.5,.3,-4),("niac",.72,-.4,.3,6)]
    for n,X,Y,Z,r in pl: group(P[n](),(X,Y,Z),r)
    sun(d,5.0,.8); leaves((1.2 if not mob else 0,1,1.6),d,seed=11,n=6,scale=1.35); area((-1,-4,2.5),(1,0,.8),2.5,35)
    if not mob: cam((1.02,-8.5,1.8),(1.02,0,1.2),50,2560,1440,f=4,focus=(1.5,-.2,1))
    else: cam((.03,-5.6,1.75),(.03,0,1.22),56,1200,1400,f=4,focus=(0,-.2,1))
    go("hero-m" if mob else "hero")
def row():
    s=reset(); world((1,.96,.91),.5); backdrop("#E4DBCE",1.6,.08); st=stone(); box(-3.2,3.2,-.5,.6,0,.22,st)
    for k,(n,X) in enumerate(zip(("cleanser","vitc","niac","barrier","spf","night"),(-2.05,-1.2,-.5,.32,1.2,2.1))): group(P[n](),(X,0,.22),(-X*3)-(12 if n=="cleanser" else 0))
    d=(.8,.75,-.8); sun(d,4,1.2); area((-2,-4,3),(0,0,.8),2.5,40)
    cam((0,-8.6,1.5),(0,0,.95),56,2400,1200); go("row")
def cream(n,col,seed):
    s=reset(); world((1,.97,.93),.45); random.seed(seed)
    N=700; v=[];f=[]; S=2.2
    from mathutils import noise
    for j in range(N):
        for i in range(N):
            x=(i/(N-1)-.5)*S*2; y=(j/(N-1)-.5)*S*2
            # spatula sweeps: curved ridged strokes layered
            z=0
            for k,(cx,cy,R,w,ph) in enumerate(STK[seed%len(STK)]):
                r=math.hypot(x-cx,y-cy); a=math.atan2(y-cy,x-cx); e=(r-R)/w
                if abs(e)<1:
                    pr=(1-e*e)**.35; tooth=.035*noise.noise((e*5+k*9,a*.35,k))+.012*noise.noise((e*17,a*.5,k+3))
                    lip=.10*math.exp(-((abs(e)-.86)/.10)**2)
                    q=.06*k+ (.05+tooth+lip)*pr+.02*math.sin(a*2+ph)
                    t=min(1,(1-abs(e))/.06); z=z*(1-t)+max(z*.55+q*.6,q)*t
            v.append((x,y,z+.02*noise.noise((x*.8,y*.8,seed))))
    for j in range(N-1):
        for i in range(N-1): a=j*N+i; f.append((a,a+1,a+N+1,a+N))
    obj("c",v,f,mat("cr",col,.28,sss=.35,coat=.25))
    sun((.8,.25,-.42),3.6,3); area((-2,2,3),(0,0,0),2,25)
    cam((0,-.5,5.2),(0,0,0),62,1200,1500); go("tex-"+n)
STK=[[(-2.6,-1.2,2.5,.8,0),(2.8,-2.2,3.2,.75,1),(-1.8,2.8,2.6,.7,2)],[(0,-3.2,3.1,.85,0),(.4,-3.4,4.6,.8,1),(-.2,-3.0,1.7,.7,2)],[(3,3,3.2,.8,0),(3.2,2.8,4.8,.85,2),(2.9,3.2,1.7,.75,1)]]
def drops(n,col,tr,seed,bg):
    s=reset(); world((1,.97,.93),.6); random.seed(seed)
    obj("fl",[(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)],[(0,1,2,3)],mat("fl",bg,.5,bump=.04,bscale=30))
    mb=bpy.data.metaballs.new("mb"); mb.resolution=.025; mb.render_resolution=.018; mb.threshold=.35; o=bpy.data.objects.new("mb",mb); bpy.context.collection.objects.link(o)
    def el(x,y,r,sz=.42):
        e=mb.elements.new(type='ELLIPSOID'); e.co=(x,y,0); e.radius=r; e.size_x=1;e.size_y=1;e.size_z=sz
    # one trailing pour + satellites
    a=random.uniform(0,6); x,y=-.9,1.25
    for k in range(46):
        el(x,y,.34+.16*math.sin(k*.21+seed)); x+=.052*math.cos(-.9+.9*math.sin(k*.12+seed)); y-=.058
    for _ in range(26):
        X,Y=random.uniform(-1.35,1.35),random.uniform(-1.75,1.75); el(X,Y,random.choice([.07,.1,.14,.2,.3]))
    mb.materials.append(mat("sr",col,.02,trans=tr,ior=1.38))
    sun((.75,.45,-.55),4.2,1.2); area((-2,2.5,3),(0,0,0),1.2,40)
    cam((0,-1.2,5.2),(0,0,0),60,1200,1500); go("tex-"+n)
for j in jobs:
    k,_,a=j.partition(":")
    if k=="pack": pack(a)
    elif k=="life": life(a)
    elif k=="hero": hero()
    elif k=="herom": hero(True)
    elif k=="row": row()
    elif k=="tex":
        if a=="vitc": drops("vitc","#F3CB8C",1,2,"#E9DFD0")
        if a=="niac": drops("niac","#FFF6E6",1,5,"#DDD0BF")
        if a=="cleanser": drops("cleanser","#FBF4E6",.9,9,"#CDBBA4")
        if a=="barrier": cream("barrier","#F3E6D0",0)
        if a=="spf": cream("spf","#EFD9B8",1)
        if a=="night": cream("night","#DDBE9A",2)
