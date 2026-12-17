from PIL import Image,ImageDraw,ImageFont
def F(p,s,w):
    f=ImageFont.truetype(f"fonts/{p}.ttf",s)
    ax=f.get_variation_axes()
    f.set_variation_by_axes([w] if p[0]=="c" else [min(32,max(14,s)),w]); return f
INK=(37,37,33,255); BONE=(245,241,234,255)
def tall(n,ink,num,unit,act,name,size,W,H,ns,k=1.0):
    im=Image.new("RGBA",(W,H),ink[:3]+(0,));d=ImageDraw.Draw(im)
    d.text((0,0),"Pellea",font=F("cg",int(120*k),600),fill=ink)
    f=F("cgl",ns,500); y=H*0.60
    d.text((-ns*0.03,y),num,font=f,fill=ink,anchor="ls"); 
    x=d.textlength(num,font=f)
    if unit: d.text((x+8,y),unit,font=F("cg",int(ns*0.36),500),fill=ink,anchor="ls")
    d.text((0,y+26*k),act,font=F("inter",int(46*k),450),fill=ink)
    yy=H-190*k
    for l in name: d.text((0,yy),l,font=F("inter",int(46*k),600),fill=ink); yy+=58*k
    d.text((0,yy+8*k),size,font=F("inter",int(38*k),400),fill=ink)
    im.save(f"lab/{n}.png")
def wide(n,ink,num,unit,act,name,size):
    W,H=1500,560
    im=Image.new("RGBA",(W,H),ink[:3]+(0,));d=ImageDraw.Draw(im)
    f=F("cgl",440,500); d.text((-10,430),num,font=f,fill=ink,anchor="ls"); x=d.textlength(num,font=f)
    d.text((x+5,430),unit,font=F("cg",180,500),fill=ink,anchor="ls")
    d.text((0,470),act,font=F("inter",52,450),fill=ink)
    X=880
    d.text((X,60),"Pellea",font=F("cg",170,600),fill=ink)
    yy=300
    for l in name: d.text((X,yy),l,font=F("inter",56,600),fill=ink); yy+=70
    d.text((X,470),size,font=F("inter",46,400),fill=ink)
    im.save(f"lab/{n}.png")
tall("cleanser",INK,"5","%","glycerin",["Gentle Hydrating","Cleanser"],"200 ml   6.7 fl oz",760,1500,640,1.15)
tall("vitc",BONE,"15","%","vitamin C",["Vitamin C","Brightening Serum"],"30 ml   1.0 fl oz",620,1080,440)
tall("niac",INK,"10","%","niacinamide",["Niacinamide","Repair Serum"],"30 ml   1.0 fl oz",620,1080,440)
tall("spf",INK,"50","","SPF, broad spectrum",["Daily Sunscreen","SPF 50"],"50 ml   1.7 fl oz",760,1400,560,1.15)
wide("barrier",INK,"3","%","ceramide complex",["Barrier Repair","Moisturizer"],"50 ml   1.7 fl oz")
wide("night",BONE,"0.3","%","encapsulated retinol",["Overnight","Renewal Cream"],"50 ml   1.7 fl oz")
