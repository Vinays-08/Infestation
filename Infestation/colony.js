globalThis.colonyStart=async data=>{
 if(document.hidden||globalThis.colonyStop)return false
 const img=new Image();img.src=data;await img.decode();data=null
 if(document.hidden||globalThis.colonyStop)return false
 const W=innerWidth,H=innerHeight,X=img.width/W,Y=img.height/H,D=Math.min(2,devicePixelRatio,Math.sqrt(2700000/(W*H))),R=Math.random,T=Math.PI*2
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)
 const targets=[],seen=new Set()
 for(let i=0;i<35;i++)for(let j=0;j<32;j++){
  const e=document.elementFromPoint((i+.5)*W/35,(j+.5)*H/32)?.closest('button,a,h1,h2,h3,h4,svg,img,canvas,video,p,span,li,article,strong,td,label,[role=button]')
  if(!e||seen.has(e)||e.closest('[contenteditable=true]'))continue
  seen.add(e)
  const r=e.getBoundingClientRect(),x=Math.max(1,r.left),y=Math.max(1,r.top),w=Math.min(W-1,r.right)-x,h=Math.min(H-1,r.bottom)-y
  if(w<12||h<9||w*h>W*H*.7)continue
  let color='#ede9df'
  for(let a=e.parentElement;a;a=a.parentElement){
   const bg=getComputedStyle(a).backgroundColor
   if(bg.startsWith('rgb(')){color=bg;break}
  }
  targets.push({x,y,w,h,color})
 }
 if(!targets.length)targets.push({x:0,y:0,w:W,h:H,color:'#e7dfcf'})
 const host=document.createElement('div')
 host.style.cssText='all:initial!important;display:block!important;position:fixed!important;inset:0!important;isolation:isolate!important;z-index:2147483647!important'
 const dom=host.attachShadow({mode:'closed'})
 dom.innerHTML=`<style>
 *{box-sizing:border-box;color:#f9f7ed;font:600 13px system-ui;user-select:none;direction:ltr}
 canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
 nav{display:flex;align-items:center;justify-content:center;gap:5px;position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:max-content;max-width:97vw;flex-wrap:wrap;border-radius:19px;padding:8px;background:#131c18f7;box-shadow:0 6px 26px #10161255;border:1px solid #ffffff30}
 button,select{border:none;border-radius:11px;background:#ffffff10;padding:10px;cursor:pointer}option{background:#16251e}
 b{padding:0 9px;color:#d6fe81;letter-spacing:-.3px}button:hover,select:hover,button.on{color:#132019;background:#d6fe81}
 output{font:12px monospace;color:#e3c29d;padding:0 6px}
 [hidden]{display:none} @media(max-width:720px){b,output{display:none}button,select{padding:7px;font-size:11px}}
 </style><canvas></canvas><nav><b>Infestation</b><select aria-label="Species"><option>Roach</option><option>Ant trail</option><option>Beetles</option><option>Spiders</option><option>Caterpillars</option><option>Ecosystem</option><option>Invasion</option></select><button id="lite" title="Auto quality adapts to crowd size. Click to choose Full or Lite.">Auto</button><button id="add">+ 1</button><button id="size">1×</button><select id="speed" aria-label="Animation speed" title="Animation speed"><option value=".25">Speed ¼×</option><option value=".5">Speed ½×</option><option value="1" selected>Speed 1×</option><option value="1.5">Speed 1.5×</option><option value="2">Speed 2×</option></select><button id="hunt">Hunt</button><button id="sound">Sound off</button><button id="pause">Pause</button><button id="reset">Reset</button><output></output><button id="close">Exit · Esc</button></nav>`
 const $=s=>dom.querySelector(s),canvas=$('canvas')
 canvas.width=W*D;canvas.height=H*D
 let c=canvas.getContext('2d');c.scale(D,D)
 const page=document.createElement('canvas');page.width=img.width;page.height=img.height
 const paper=page.getContext('2d');paper.scale(X,Y)
 let pen=c
 function oval(x,y,w,h,col,a=0){
  pen.beginPath();pen.ellipse(x,y,w,h,a,0,T);pen.fillStyle=col;pen.fill()
 }
 function line(col,w,...pts){
  pen.lineWidth=w;pen.strokeStyle=col;pen.lineCap='round';pen.beginPath()
  for(const p of pts)pen.lineTo(...p)
  pen.stroke()
 }
 function shell(x,y,w,h,hi,mid,lo){
  const g=pen.createRadialGradient(x-w*.36,y-h*.4,0,x,y,Math.max(w,h)*1.05)
  g.addColorStop(0,hi);g.addColorStop(.38,mid);g.addColorStop(1,lo);oval(x,y,w,h,g)
  oval(x-w*.38,y-h*.45,w*.21,h*.08,'#fff9d943',-.55)
 }
 // Generate cuticle detail once per species. Local origin is the thorax, facing up.
 function body(k){
  const a=document.createElement('canvas');a.width=320;a.height=520
  pen=a.getContext('2d');pen.translate(160,260);pen.scale(4,4)
  const black='#130e0c',dark='#29160c',nut='#884422'
  if(k===0){
   for(let s of [-1,1])line(dark,2,[s*8,34],[s*12,49],[s*14,52])
   oval(0,5,22,44,black)
   for(let i=0;i<8;i++){
    const y=i*6-3,w=21-i*i*.15
    oval(0,y,w,8,'#341608');oval(0,y-2,w,7,'#a85d28')
   }
   shell(0,-36,13,12,'#ac6735',dark,black)
   for(let s of [-1,1]){
    shell(s*10,-40,3.7,5,'#c0a184','#301907',black)
    pen.save();pen.scale(s,1)
    const wing=new Path2D('M-2 -21 Q18 -26 20 -7 Q24 30 8 49 Q4 54 -3 52 Q-7 15 -2 -21Z')
    const g=pen.createLinearGradient(-3,0,22,0)
    ;['#321709','#713415','#995022','#773616','#3a1508'].forEach((v,i)=>g.addColorStop(i/4,v))
    pen.fillStyle=g;pen.fill(wing);pen.strokeStyle='#230d05';pen.lineWidth=.8;pen.stroke(wing);pen.clip(wing)
    for(let i=0;i<20;i++){
     const x=i*1.1-2
     pen.beginPath();pen.moveTo(x,-22);pen.bezierCurveTo(x+6,0,x+2,24,x-6,55);pen.lineWidth=.42;pen.strokeStyle=i%2?'#ffcf814d':'#28090088';pen.stroke()
    }
    for(let i=0;i<220;i++)oval(R()*21,R()*74-22,.23,R()+.2,'#29100040')
    for(let i=0;i<38;i++)line('#ecc3912a',.26,[2,i*1.8-19],[20,i*1.8-9+R()*6])
    oval(14,2,1.6,15,'#ffdfab39',.05);oval(9,-4,4,20,'#ffecbf18',-.05)
    pen.restore()
   }
   shell(0,-26,20,15,'#e5ac62','#ac592b','#391807')
   shell(0,-26,15.5,12,'#935137','#562313','#200d09')
   for(const s of [-1,1])oval(6*s,-26,6,9,'#1d0c09a8',s*.25)
   oval(-9,-34,5,1.6,'#ffecbe77',-.51)
  }else if(k===1){
   shell(0,22,16,24,'#916247','#341c13',black)
   for(let i=0;i<3;i++)line('#bf926c66',1,[-13,15+i*8],[0,18+i*8],[13,15+i*8])
   shell(0,-4,9,14,'#c47b4a','#69351a',black)
   shell(0,-28,15,14,'#905331','#36190d',black)
  }else if(k===2){
   shell(0,-27,18,14,'#736e5b','#18191c',black)
   for(const s of [-1,1])oval(13*s,-31,4,5,'#f3e0ad')
   shell(0,4,33,35,'#ffac62','#db3612','#640800')
   line(black,1.8,[0,-30],[0,39])
   for(let s of [-1,1])for(let [x,y,r] of [[12,-14,6],[23,3,5],[12,21,6]])oval(s*x,y,r,r,black)
   oval(-14,-15,10,5,'#fff9df6b',-.6)
  }else if(k===3){
   shell(0,16,21,25,'#947558','#4a3527','#191414')
   for(let i=0;i<6;i++)line('#c39f71',2,[-9,i*5],[0,5+i*5],[9,i*5])
   shell(0,-16,16,14,'#a2805d','#42281c',black)
   for(let i=-2;i<=2;i++)oval(i*5,-25,2,2,'#060507')
   for(let i=0;i<480;i++){
    const a=i*2.4,r=R()
    line('#dac4a53b',.48,[r*20*Math.sin(a),16+r*23*Math.cos(a)],[r*23*Math.sin(a),18+r*25*Math.cos(a)])
   }
  }else if(k===5){
   shell(0,10,17,27,'#829687','#283836',black)
   shell(0,-14,18,16,'#a9b1a0','#243531',black)
   for(let s of [-1,1])shell(s*9,-30,9,9,'#dda07a','#7e2b1e',black)
  }
  pen=c;return a
 }
 const assets=Array.from({length:6},(_,k)=>body(k))
 const shades=assets.map((src,k)=>{
  const a=document.createElement('canvas');a.width=144;a.height=184
  const z=a.getContext('2d')
  z.filter='blur('+(k===5?10:4)+'px) brightness(0)'
  if(k===4){z.fillStyle='#111';z.beginPath();z.ellipse(72,92,16,50,0,0,T);z.fill()}
  else z.drawImage(src,32,27,80,130)
  return a
 })
 const sizes=[.69,.22,.39,.54,.52,.32],sets=[[0],[1],[2],[3],[4],[0,1,2,3,4,5],[0,1,2,3,4,5]],counts=[1,24,4,1,4,16,28]
 let bugs=[],crumbs=[],t=0,zoom=1,paused=false,hunt=false,sound=false,audio=null,frame,prev=0,bites=0,caught=0
 const mouse={x:-999,y:-999},nest={x:W-3,y:H*.8}
 // Use grapheme boundaries so accents and joined characters travel together.
 const letters=[],nodes=new Set(),segment=new Intl.Segmenter(undefined,{granularity:'grapheme'})
 // Include visible text that is not wrapped in a semantic tag.
 const plain=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 for(let n=0;n<3000&&seen.size<350;n++){
  const text=plain.nextNode()
  if(!text)break
  const el=text.parentElement
  if(!text.data.trim()||!el||seen.has(el)||el.closest('script,style,textarea,select,svg,[contenteditable]'))continue
  const r=el.getBoundingClientRect()
  if(r.bottom>0&&r.top<H&&r.right>0&&r.left<W)seen.add(el)
 }
 let budget=6500
 for(const el of seen){
  if(budget<=0)break
  if(letters.length>=1200)break
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  let node,limit=150
  while((node=walker.nextNode())&&limit-->0&&letters.length<1200){
   if(nodes.has(node)||!node.nodeValue.trim())continue
   nodes.add(node)
   const parent=node.parentElement
   if(parent.closest('svg,script,style,textarea,select,input,[contenteditable]'))continue
   const st=getComputedStyle(parent),size=parseFloat(st.fontSize)
   if(size<9||st.visibility!=='visible'||st.opacity==='0')continue
   let bg='#fff'
   for(let a=parent;a;a=a.parentElement){
    const col=getComputedStyle(a).backgroundColor
    if(col.startsWith('rgb(')){bg=col;break}
   }
   const range=document.createRange()
   for(const part of segment.segment(node.data.slice(0,450))){
    if(--budget<0||letters.length>=1200)break
    if(!/[\p{L}\p{N}]/u.test(part.segment))continue
    range.setStart(node,part.index);range.setEnd(node,part.index+part.segment.length)
    const box=range.getBoundingClientRect()
    const x=box.left+box.width/2,y=box.top+box.height/2
    if(x<3||x>W-3||y<3||y>H-4||box.width<1||box.height>H*.45||!parent.contains(document.elementFromPoint(x,y)))continue
    const ch=st.textTransform==='uppercase'?part.segment.toUpperCase():st.textTransform==='lowercase'?part.segment.toLowerCase():part.segment
    letters.push({x,y,w:box.width,h:box.height,ch,size,font:st.fontStyle+' '+st.fontWeight+' '+size+'px '+st.fontFamily,ink:st.color,bg})
   }
  }
 }
 let hanging=[],taken=0,lastSound=-10,lure=null,serial=0,deliveries=0
 let web,captures=0,landings=0,nibbles=0
 function makeWeb(){
  const r=Math.min(W*.27,H*.30),x=W-r*1.23,y=r*1.06
  const xy=(u,v)=>({x:x+u*r,y:y+v*r})
  const corners=[xy(-1.21,-.66),xy(-.26,-.94),xy(.72,-.84),xy(1.08,-.15),xy(.93,.73),xy(.15,1.23),xy(-.86,1.04),xy(-1.14,.41)]
  const pins=[{x:x-1.63*r,y:0},{x:x-.41*r,y:0},{x:W,y:0},{x:W,y:y-.25*r},{x:W,y:y+.99*r},{x:W,y:y+1.54*r},{x:Math.max(0,x-1.6*r),y:H},{x:Math.max(0,x-2*r),y:0}]
  const arms=[],segments=[],coil=[]
  const mix=(a,b,f)=>({x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f})
  function add(a,b,width,sag){segments.push({a,b,width,sag,alpha:.48+R()*.49})}
  corners.forEach((a,i)=>{
   const b=corners[(i+1)%8]
   add(pins[i],a,.94,4);add(a,b,.86,0)
   const n=3+Math.floor(R()*3)
   for(let j=0;j<n;j++)arms.push(mix(a,b,(j+(j?R()*.47:0))/n))
  })
  const hub={x,y}
  arms.forEach(a=>add(hub,a,.58,0))
  const base=segments.length
  const count=arms.length*17
  for(let i=0;i<count;i++){
   const f=i/count,a=arms[i%arms.length]
   const len=distance(hub,a)
   const scale=.92-.85*f+Math.sin(i*.083)*.014+R()*.026
   const p=mix(hub,a,scale*(.24+.76*r*.96/len))
   if(i&&R()>.018)add(coil[i-1],p,.43+.17*R(),(1.5+R()*5)*(1-f))
   coil.push(p)
  }
  return {x,y,r,segments,base,coil,start:t,shock:-50,hit:hub}
 }
 function silk(){
  if(!web)return
  const {x,y,r,segments,base,coil}=web
  const age=Math.max(0,t-web.start),progress=clamp((age-1.6)/5,0,1)
  const n=Math.floor(base*Math.min(1,age/1.6)+(segments.length-base)*progress)
  web.tip=coil[Math.min(coil.length-1,Math.floor(progress*coil.length))]
  const wave=t-web.shock
  function drift(p){
   const d=distance(p,web.hit)
   const strength=Math.max(0,1-distance(p,web)/(r*1.38))
   return strength*(.96*Math.sin(t*1.5+p.x*.018)+Math.exp(-2.7*wave)*7*Math.sin(wave*24-d*.066))
  }
  function thread(a,b,sag,width,alpha){
   const ay=a.y+drift(a),by=b.y+drift(b)
   c.beginPath();c.moveTo(a.x,ay);c.quadraticCurveTo((a.x+b.x)/2,(ay+by)/2+sag,b.x,by)
   c.globalAlpha=alpha;c.lineWidth=width+.45;c.strokeStyle='#25344254';c.stroke()
   c.lineWidth=width;c.strokeStyle='#d4e4efbd';c.stroke()
  }
  c.save()
  for(let i=0;i<n;i++){
   
   const s=segments[i]
   thread(s.a,s.b,s.sag,s.width,s.alpha)
   if(i%19===0){c.globalAlpha=.58;oval(s.b.x,s.b.y+drift(s.b),.8,.7,'#f6fffe')}
  }
  for(const w of hanging){
   const elapsed=t-w.born,angle=Math.sin(t*1.63+w.phase)*.06+(w.impact?Math.sin((t-w.impact)*19)*.12*Math.exp(-3*(t-w.impact)):0)+Math.sin(elapsed*6)*.19*Math.exp(-elapsed*1.3)
   const L=w.len*Math.min(1,elapsed*2)
   const p={x:w.anchor.x+Math.sin(angle)*L,y:w.anchor.y+Math.cos(angle)*L}
   w.point=p
   thread(w.anchor,p,2,.7,.93);c.globalAlpha=1
   glyph(w.g,p.x,p.y,angle,clamp(w.g.size,16,23))
  }
  c.restore()
 }
 function spider(b,dt){
  const age=Math.max(0,t-web.start)
  if(age<6.6){
   const p=age<1.6?web.segments[clamp(Math.floor(age*10),0,web.base-1)].b:web.tip
   travel(b,p,dt,Math.min(1050,web.r*11),1);return
  }
  // A moving fly is never prey. It has to settle on a particular thread.
  const visitor=bugs.find(f=>f.k===5&&!f.gone)
  const fly=visitor?.perch&&t-visitor.landed>.52?visitor:null
  if(fly&&!b.job){
   const q=fly.perch.point
   b.action='chase'
   if(!fly.wrap&&!travel(b,q,dt,315,(32*b.s+40*fly.s)*zoom))return
   if(!fly.wrap){web.shock=t;web.hit={...q}}
   fly.wrap=(fly.wrap||0)+dt
   b.speed=0
   b.action=fly.wrap<.86?'wrap':'feed'
   b.phase+=dt*8
   const mouth=local(b,0,-32-40*fly.s/b.s)
   fly.rot=b.rot+Math.PI
   const u=clamp((fly.wrap-.86)/1.32,0,1)
   fly.x=q.x+(mouth.x-q.x)*u;fly.y=q.y+(mouth.y-q.y)*u
   fly.s=fly.originalSize*(1-.94*u)
   b.rot+=Math.sin(t*30)*dt*.45
   if(fly.wrap>2.18){fly.gone=true;captures++;b.action='wait';b.next=t+.24}
   return
  }
  // Keep the spider out of the approach path until the fly lands.
  if(!b.job&&visitor&&(visitor.approach||visitor.perch||hanging.some(w=>!w.visited))){
   b.action='watch'
   travel(b,{x:web.x,y:web.y-web.r*.26},dt,180,4)
   return
  }
  if(!b.job&&serial<Math.min(9,Math.floor(web.r/16))&&t>b.next){
   const slot=[0,-2,2,-4,4,-1,1,-3,3][serial]
   const anchor=web.coil.slice(0,105).filter(p=>p.y>web.y+web.r*.27&&hanging.every(w=>Math.abs(w.anchor.x-p.x)>Math.min(27,web.r*.14))).sort((a,b)=>Math.abs(a.x-web.x-slot*web.r*.19)-Math.abs(b.x-web.x-slot*web.r*.19))[0]
   b.next=t+.35
   if(anchor){
    let g=null,best=Infinity
    for(const l of letters){
     if(l.used||l.owner||l.y>H-62)continue
     const d=distance(l,lure&&t<lure.end?lure:anchor)
     const cost=Math.abs(d-140)+R()*35
     if(cost<best){best=cost;g=l}
    }
    if(g){
     b.hook=anchor;b.job=g;g.owner=b;b.action='fetch'
    }
   }
  }
  if(b.job){
   const g=b.job
   line('#89939a88',.85,[b.hook.x,b.hook.y],[b.x,b.y])
   if(b.action==='fetch'){
    if(!travel(b,g,dt,335,28*b.s*zoom))return
    g.used=true;paper.fillStyle=g.bg;paper.fillRect(g.x-g.w/2,g.y-g.h/2,g.w,g.h)
    b.action='lift';b.since=t
   }
   if(b.action==='lift'){
    const u=clamp((t-b.since)/.35,0,1),p=local(b,0,-36)
    b.letter={x:g.x+(p.x-g.x)*u,y:g.y+(p.y-g.y)*u,h:g.size+(23-g.size)*u,a:.22*Math.sin(u*12)}
    if(u<1)return
    b.action='return'
   }
   const arrived=travel(b,b.hook,dt,274,5)
   const m=local(b,0,-34)
   b.letter={x:m.x,y:m.y,a:.22*Math.sin(t*6),h:23}
   if(arrived){
    hanging.push({anchor:b.hook,g,born:t,phase:R()*T,len:Math.max(14,Math.min(H-b.hook.y-90,web.r*(.24+.21*(serial%3))+R()*16))})
    g.owner=null;b.job=b.letter=null;b.action='wait';b.next=t+.1;serial++
   }
   return
  }
  if(distance(b,web)>4)travel(b,web,dt,105,2)
  else{b.speed=0;b.rot+=dt*.033*Math.sin(t*2)}
 }
 function beetle(b,dt){
  if(t<b.stop)return
  if(!b.job&&t>=b.next){
   let best=Infinity
   for(const g of letters){
    if(g.used||g.owner||g.nibbled||g.y>H-58)continue
    const d=distance(g,b)
    if(b.lastBite&&distance(b.lastBite,g)<Math.min(W*.18,113))continue
    const cost=d/(1+Math.min(50,g.size)/45)+R()*70
    if(cost<best){best=cost;b.job=g}
   }
   if(b.job){b.job.owner=b;b.action='nibble'}
   else b.next=t+.7
  }
  if(!b.job){
   if(distance(b,b.goal)<18||t>b.deadline)pick(b)
   travel(b,b.goal,dt,74,4);return
  }
  const g=b.job
  if(!travel(b,g,dt,105,35*b.s*zoom))return
  // Limit the notch to one outer section of the glyph.
  const sign=b.x<g.x?-1:1,x=g.x+sign*g.w*.26,y=g.y+g.size*.055
  paper.save();paper.beginPath()
  paper.rect(g.x-g.w*.49,g.y-g.h*.46,g.w*.98,g.h*.92);paper.clip()
  paper.fillStyle=g.bg
  for(let i=-1;i<=1;i++){
   paper.beginPath();paper.ellipse(x+i*g.w*.05,y+i*g.size*.069,g.w*.23,g.size*.095,0,0,T);paper.fill()
  }
  paper.restore()
  for(let i=0;i<4;i++)crumbs.push({x,y,vx:R()*60-30,vy:-R()*38,life:.36,r:.6+R()})
  g.nibbled=true;g.owner=null;b.lastBite=g;b.job=null;b.stop=t+.24;nibbles++;noise()
 }
 function nature(b,dt){
  if(b.k===3){spider(b,dt);return true}
  if(b.k===5){
   if(b.perch){
    if(!b.wrap){
     const shake=Math.exp(-2*(t-b.landed))
     b.x=b.perch.point.x+Math.sin(t*48)*shake*2;b.y=b.perch.point.y-2;b.speed=0
     b.rot+=dt*shake*5*Math.cos(t*27)
    }
    return true
   }
   const hunter=web&&bugs.find(z=>z.k===3&&!z.gone)
   b.approach=null
   if(hunter&&!hunter.job&&t>=hunter.next&&bugs.find(f=>f.k===5&&!f.gone)===b){
    const w=hanging.find(w=>w.point&&t-w.born>.85&&!w.visited)||(hanging.length&&hanging.every(w=>w.visited)&&hanging[captures%hanging.length])
    if(w?.point){
     // Choose a thread while the spider is available.
     b.approach=w
     const d=distance(b,w.point)
     if(travel(b,w.point,dt,Math.min(270,65+d*2),3)||distance(b,w.point)<4){
      b.approach=null
      b.perch=w;b.landed=t;b.originalSize=b.s;b.trapped=true;w.visited=true;w.impact=t
      web.shock=t;web.hit={...w.point};landings++
     }
     return true
    }
   }
   if(b.land>t&&distance(b,mouse)>80){b.speed=0;return true}
   if(R()<dt*.28&&distance(b,mouse)>80)b.land=t+.7+R()*1.7
   return false
  }
  if(b.k===2){beetle(b,dt);return true}
  if(b.k===4){
   if(distance(b,b.goal)<26||t>b.deadline)pick(b)
   const pulse=.5+.5*Math.sin(t*5+b.s*8)
   travel(b,b.goal,dt,9+28*pulse,2)
   if(t>b.next){
    const p=local(b,0,-43)
    bite(b,p);b.next=t+.34
   }
   return true
  }
  return false
 }
 function noise(){
  if(!sound||!audio||t-lastSound<1.7)return
  lastSound=t
  const rate=audio.sampleRate,n=Math.floor(rate*.11),a=audio.createBuffer(1,n,rate),v=a.getChannelData(0)
  let z=0
  for(let i=0;i<n;i++){
   z=z*.91+(R()-.5)*.09
   const q=i/n
   v[i]=z*.09*Math.sin(Math.PI*q)**2*(.65+.35*Math.cos(q*29))
  }
  const src=audio.createBufferSource();src.buffer=a;src.connect(audio.destination);src.start()
 }
 function glyph(g,x,y,a,height,remaining=1){
  c.save();c.translate(x,y);c.rotate(a)
  const s=height/g.size;c.scale(s,s)
  c.font=g.font;c.textBaseline='middle';c.textAlign='center'
  const w=Math.max(g.w,c.measureText(g.ch).width)+6
  if(remaining<1){
   c.beginPath();c.moveTo(-w,-g.size)
   c.lineTo(w,-g.size)
   for(let i=0;i<=12;i++)c.lineTo(w*(1-i/6),g.size*(remaining*1.25-.61+.07*Math.sin(i*14)))
   c.clip()
  }
  if(!lite){c.shadowColor='#25150766';c.shadowOffsetY=3;c.shadowBlur=3}
  c.fillStyle=g.ink;c.strokeStyle=g.bg;c.lineWidth=1.8/s;c.strokeText(g.ch,0,0);c.fillText(g.ch,0,0)
  c.restore()
 }
 function seek(b){
  let best=Infinity,result
  for(const g of letters){
   if(g.used||g.owner||g.lock>t)continue
   const origin=lure&&t<lure.end?lure:b
   const cost=(distance(origin,g)+18)*(1+R()*.22)/(1+Math.min(2,g.size/42))
   if(cost<best){best=cost;result=g}
  }
  if(result){
   if(b.k===1)for(const g of letters)if(distance(result,g)<34)g.lock=t+1.1
   b.job=result;result.owner=b;b.action='seek';b.carry=false}
 }
 function travel(b,p,dt,speed,reach){
  const a=Math.atan2(p.y-b.y,p.x-b.x)+Math.PI/2-b.rot
  const turn=Math.atan2(Math.sin(a),Math.cos(a))
  b.rot+=clamp(turn,-dt*12,dt*12)
  const d=distance(p,b)-reach
  const amount=Math.min(Math.max(0,d),dt*speed*(.87+.13*Math.sin(t*8+b.x*.02))*Math.max(0,Math.cos(turn)))
  b.x+=Math.sin(b.rot)*amount;b.y-=Math.cos(b.rot)*amount
  b.phase+=Math.min(1,amount/(b.s*zoom*5));b.speed=amount/dt
  return d<2&&Math.abs(turn)<.24
 }
 function work(b,dt){
  const k=b.k
  if(nature(b,dt))return true
  if(k!==0&&k!==1)return false
  if(k===1&&!b.job&&!letters.some(g=>!g.used&&!g.owner)){if(distance(b,b.goal)<10)pick(b);travel(b,b.goal,dt,87,2);return true}
  if(!letters.length)return false
  if(!b.job&&!(b.retry>t)){seek(b);b.retry=t+.4}
  const g=b.job
  if(!g){
   if(k!==1)return false
   if(distance(b,b.goal)<10||t>b.deadline)pick(b)
   travel(b,b.goal,dt,87,2);return true
  }
  const reach=(k===3?31:k===2?38:45)*b.s*zoom
  if(b.action==='seek'){
   if(!(t<b.lure)&&distance(b,mouse)<(k===1?42:85)){
    const p={x:clamp(2*b.x-mouse.x,8,W-8),y:clamp(2*b.y-mouse.y,8,H-8)}
    travel(b,p,dt,365,0);return true
   }
   if(!travel(b,g,dt,[158,106,95,215,46][k],reach))return true
   b.action='pull';b.since=t
   paper.fillStyle=g.bg;paper.fillRect(g.x-g.w*.5,g.y-g.h*.5,g.w,g.h)
   g.used=true
  }
  if(b.action==='pull'){
   b.phase+=dt*9;b.speed=0
   const u=clamp((t-b.since)/.51,0,1),j=Math.sin(u*24)
   const p=local(b,0,-reach/(b.s*zoom)-7)
   b.letter={x:g.x+(p.x-g.x)*u+j*2,y:g.y+(p.y-g.y)*u-u*5,a:j*.16+u*.32,h:g.size+(clamp(g.size,21,37)-g.size)*u}
   if(u<1)return true
   noise();taken++;bites++;b.since=t
   for(let i=0;i<6;i++)crumbs.push({x:g.x,y:g.y,vx:R()*85-40,vy:-R()*55,life:.44,r:R()*1.5+.4})
   b.action=k===1?'haul':'chew'
  }
  if(b.action==='haul'){
   const arrived=travel(b,b.nest||nest,dt,168,6)
   const p=local(b,0,-60)
   b.letter={x:p.x,y:p.y-9,a:.36*Math.sin(t*6+b.s)+.15*Math.cos(b.phase),h:clamp(g.size,19,31)}
   if(!arrived)return true
   deliveries++
  }else{
   const u=Math.min(1,(t-b.since)/1.04),p=local(b,0,-reach/(b.s*zoom)-11+u*16)
   b.letter={x:p.x,y:p.y,a:Math.sin(u*29)*.14,h:clamp(g.size,23,48)*(1-u*.43),left:1-Math.floor(u*6)/6}
   if(u<1)return true
   b.s=Math.min(sizes[k]*1.4,b.s+.009)
  }
  b.job=b.letter=null;g.owner=null
  return true
 }
 function pick(b){
  let chosen
  for(let i=0;i<8;i++){
   const r=targets[Math.floor(R()*targets.length)]
   const p={x:r.x+r.w*(.04+.92*R()),y:r.y+r.h*(.04+.92*R()),color:r.color}
   const d=distance(p,b)
   if(!chosen||d<chosen.d&&d>80)chosen={...p,d}
  }
  b.goal=chosen;b.mouthful=0;b.deadline=t+7;b.rest=0
 }
 function spawn(k,i=bugs.length){
  if(bugs.length>=70)return
  if(k===3&&bugs.some(b=>b.k===3))k=5
  if(k===3&&!web)web=makeWeb()
  const colony=$('select').selectedIndex===1
  const x=colony?W*(.07+.86*R()):i===0?12:W*R(),y=colony?H*(.46+.4*R()):i===0?H*.42:H*R()
  const b={x,y,k,rot:i===0?1.57:R()*T,phase:R()*6,s:sizes[k]*(.9+.2*R()),feet:[],next:0,stop:0,trail:[],flee:0}
  if(k===1)b.nest={x:Math.max(3,W-3-R()*Math.min(26,W*.08)),y:clamp(nest.y+(R()-.5)*Math.min(180,H*.24),3,H-3)}
  if(k===3){b.x=web.x;b.y=web.y}
  bugs.push(b);pick(b)
  if(colony)b.goal={...bugs[0].goal,x:bugs[0].goal.x+R()*26,y:bugs[0].goal.y+R()*22}
 }
 function reset(){
  for(const g of letters){g.used=false;g.owner=null;g.lock=0;g.nibbled=false}
  failures=0;nextFly=0;$('#reset').textContent='Reset';web=null;captures=landings=nibbles=0;hanging=[];lure=null;serial=taken=deliveries=0
  paper.clearRect(0,0,W,H);paper.drawImage(img,0,0,W,H);bugs=[];crumbs=[];bites=caught=0
  const m=$('select').selectedIndex,list=sets[m]
  for(let i=0;i<counts[m];i++)spawn(list[i%list.length],i)
  if(m===3){spawn(5);spawn(5)}
  paused=false;$('#pause').textContent='Pause'
 }
 function bite(b,p){
  const r=clamp(b.s*zoom*13,3,20)
  paper.save();paper.translate(p.x,p.y);paper.beginPath()
  for(let i=0;i<24;i++){const a=T*i/24,l=r*(.75+R()*.38);paper.lineTo(Math.cos(a)*l,Math.sin(a)*l)}
  paper.closePath();paper.fillStyle=b.goal.color;paper.fill();paper.strokeStyle='#40240052';paper.lineWidth=1;paper.stroke();paper.restore()
  for(let i=0;i<5;i++)crumbs.push({...p,vx:R()*130-65,vy:R()*95-70,life:.55+R(),r:R()*r*.32+.55})
  bites++;noise();b.s=Math.min(sizes[b.k]*1.42,b.s+.006)
 }
 function local(b,x,y){
  const a=b.rot,s=b.s*zoom
  return {x:b.x+s*(x*Math.cos(a)-y*Math.sin(a)),y:b.y+s*(y*Math.cos(a)+x*Math.sin(a))}
 }
 function move(b,dt){
  const k=b.k
  const fear=!(b.lure>t)&&distance(b,mouse)<(k===1?37:98)
  if(fear)b.flee=t+.34
  const flee=b.flee>t
  if(!flee&&t>b.deadline){b.carry=false;pick(b)}
  const g=b.carry?nest:b.goal,d=distance(g,b),reach=(k===3?31:k===2?38:44)*b.s*zoom
  let a=flee?Math.atan2(b.y-mouse.y,b.x-mouse.x):Math.atan2(g.y-b.y,g.x-b.x)
  let speed=[138,74,68,99,28,224][k]*(.85+.17*Math.sin(t*7+b.x*.013))
  if(flee){speed*=k===0?3:1.8;b.stop=0}
  else if(b.stop>t)speed=0
  else if(b.carry&&d<14){b.carry=false;pick(b);if(b.food&&R()<.8)b.goal={...b.food,x:b.food.x+R()*15-7}}
  else if(d<reach+5&&k!==5&&Math.cos(a+T/4-b.rot)>.82){
   speed=0
   if(t>b.next){
    b.next=t+.12+R()*.1
    {
     const p=local(b,0,-reach/(b.s*zoom));p.x=clamp(p.x,0,W);p.y=clamp(p.y,0,H);bite(b,p)
     b.goal.x=clamp(p.x+Math.cos(a)*7+R()*7-3,0,W);b.goal.y=clamp(p.y+Math.sin(a)*7+R()*7-3,0,H)
     if(++b.mouthful>8+R()*7)pick(b)
    }
   }
  }else if(d<16&&k===5)pick(b)
  else if(R()<dt*.48)b.stop=t+R()*.35
  if(k===5)a+=.55*Math.sin(t*10)
  if(flee&&(b.x<9||b.x>W-9||b.y<10||b.y>H-10))a+=1.4
  const delta=a+T/4-b.rot
  b.rot+=clamp(Math.atan2(Math.sin(delta),Math.cos(delta)),-dt*10,dt*10)
  if(!flee&&d<reach+5&&k!==5)speed=0
  const step=speed*dt
  b.phase+=Math.min(.96,step/(b.s*zoom*5.6));b.speed=speed
  b.x=clamp(b.x+Math.sin(b.rot)*step,2,W-2);b.y=clamp(b.y-Math.cos(b.rot)*step,2,H-2)
 }
 // Footprint includes moving legs and wing tips in sprite coordinates.
 const extent=[100,96,90,108,57,96]
 let requested=1,rate=1
 function fitSwarm(){
  const area=bugs.reduce((sum,b)=>sum+Math.PI*(extent[b.k]*b.s)**2,0)
  zoom=Math.min(requested,Math.sqrt(.36*W*H/(area||1)))
  const label=Number(zoom.toFixed(2))+'×'
  if($('#size').textContent!==label)$('#size').textContent=label
 }
 // Gentle spacing for wandering insects only. All insects remain visible,
 // and work, carrying, landing, and feeding can continue through a crowded spot.
 function separate(dt){
  const placed=bugs.filter(b=>!b.gone)
  for(const b of placed){
   b.radius=extent[b.k]*b.s*zoom+.6
   b.waiting=false
   if(b.job||b.letter||b.k===3||b.k===5||!b.speed)continue
   let sx=0,sy=0
   for(const a of placed){
    if(a===b||a.k===5)continue
    const r=(extent[a.k]*a.s*zoom+b.radius)*.48
    const dx=b.x-a.x,dy=b.y-a.y
    if(Math.abs(dx)>=r||Math.abs(dy)>=r)continue
    const d=Math.hypot(dx,dy)
    if(d>=r)continue
    const angle=d>0?Math.atan2(dy,dx):b.phase
    const strength=(1-d/r)*20
    sx+=Math.cos(angle)*strength;sy+=Math.sin(angle)*strength
   }
   const m=Math.hypot(sx,sy),factor=m?Math.min(1,24/m)*dt:0
   b.x=clamp(b.x+sx*factor,2,W-2);b.y=clamp(b.y+sy*factor,2,H-2)
  }
  return placed
 }
 function draw(b){
  const {k,rot,phase}=b,s=b.s*zoom
  c.save();c.translate(b.x,b.y);c.scale(s,s)
  c.save();c.translate(k===5&&!b.trapped&&!(b.land>t)?30:4,k===5&&!b.trapped&&!(b.land>t)?44:6);c.rotate(rot)
  if(!lite){c.globalAlpha=k===5?.23:.49;c.drawImage(shades[k],-72,-92)}else oval(0,0,19,36,'#180b032b')
  c.restore();c.rotate(rot)
  if(k===4){
   for(let j=10;j>=0;j--){
    const x=Math.sin(phase*.4+j*.45)*4,y=j*8-39+Math.sin(phase*.38+j*.65)*2
    for(let side of [-1,1])line('#493617',2,[x,y],[x+side*17,y+4])
    shell(x,y,14,11,'#dbef86','#85a52a','#3a4c13')
    for(let side of [-1,1])oval(x+side*10,y,1.8,1.9,'#142009')
   }
   shell(0,-42,10,9,'#cb994f','#62321a','#241308');c.restore();return
  }
  const legs=k===3?4:3
  for(let side of [-1,1])for(let j=0;j<legs;j++){
   const id=2*j+(side+1)/2,off=(j%2?1:-1)*side
   const cycle=phase+(off<0?Math.PI:0)
   const origin=[side*10,j*13-21],length=k===3?65:k===2?39:48
   const y=k===3?[-52,-17,23,62][j]:[-43,6,57][j]
   const want=local(b,side*(length-(j===0?6:0)),y+Math.cos(cycle)*8)
   let foot=b.feet[id]
   const lift=Math.max(0,Math.sin(cycle))
   if(!foot||distance(foot,want)>s*25)foot={...want}
   if(lift>0&&b.speed){
    const u=local(b,side*(length-(j===0?6:0)+lift*4),y+12*Math.cos(cycle))
    foot.x=u.x;foot.y=u.y
   }
   b.feet[id]=foot
   const dx=(foot.x-b.x)/s,dy=(foot.y-b.y)/s
   const toe=[dx*Math.cos(rot)+dy*Math.sin(rot),dy*Math.cos(rot)-dx*Math.sin(rot)]
   const limit=(extent[k]-6)/Math.hypot(...toe)
   if(limit<1){toe[0]*=limit;toe[1]*=limit}
   const knee=[side*(length*.61+3*lift),origin[1]+(j===0?1:j===1?5:12)+3*Math.cos(cycle)]
   const point=[toe[0]*.87+side*2,toe[1]*.88]
   line('#180c0540',3,...[origin,knee,point,toe].map(([x,y])=>[x+3,y+4]))
   line('#1a100b',k===3?5:3.8,origin,knee)
   line(k===0?'#45200b':'#20140e',k===3?3.9:2.4,knee,point)
   line('#241509',1.5,point,toe,[toe[0]+side*3,toe[1]+2])
   line('#b6804e',.95,[origin[0],origin[1]-1],[knee[0],knee[1]-1],point)
   if(!lite&&(k===0||k===3))for(let n=1;n<=6;n++){
    const u=n/7,x=knee[0]+(point[0]-knee[0])*u,y=knee[1]+(point[1]-knee[1])*u
    line('#2f180b',.65,[x,y],[x+side*(n%2?4:-3),y+(j===0?-4:4)])
   }
  }
  if(k<3)for(let side of [-1,1]){
   const wiggle=Math.sin(5*t+side*2+b.x*.002)*11
   if(k===0){
    let prev=[side*6,-41]
    for(let i=1;i<=27;i+=lite?2:1){
     const u=i/27,p=[side*(6+(64+wiggle)*u+6*Math.sin(u*4)), -41-84*u+31*u*u+wiggle*u]
     const limit=98/Math.hypot(...p)
     if(limit<1){p[0]*=limit;p[1]*=limit}
     line('#27150c' ,1.6-u*1.1,prev,p);prev=p
    }
   }else line('#1a1009',2,[side*7,-35],[side*22,-49],[side*(16+wiggle),k===1?-67:-54])
   line('#371a08',2,[side*6,-39],[side*(3+Math.sin(t*32)),-49])
  }
  c.drawImage(assets[k],-40,-65,80,130)
  if(k===5)for(let side of [-1,1]){
   c.save();c.translate(side*6,-13);c.rotate(-side*(.36+(b.trapped||b.land>t?0:Math.sin(t*62)*.36)))
   oval(0,34,14,39,'#b0c5ce9c')
   for(let i=-1;i<=1;i++)line('#1a292a88',1,[0,0],[i*9,34],[i*7,63])
   c.restore()
  }
  if(b.wrap)for(let j=0;j<Math.min(24,b.wrap*21);j++)line('#e7edf4cf',1.7,[-27,Math.sin(j)*35],[27,Math.cos(j*3)*39])

  c.restore()
 }
 // The light renderer reuses articulated poses for crowded scenes.
 // Keep live rendering for a spider and a fly that is landing or being wrapped.
 const poseCache=new Map(),poseCount=12,poseSize=224
 function drawCached(b){
  if(!lite||b.k===3||b.perch||b.wrap||(b.k===5&&(b.approach||b.land>t))){draw(b);return}
  const index=Math.floor(((b.phase%T+T)%T)/T*poseCount),key=b.k*poseCount+index
  let sprite=poseCache.get(key)
  if(!sprite){
   sprite=document.createElement('canvas');sprite.width=sprite.height=poseSize
   const live=c,livePen=pen,liveZoom=zoom
   try{
    c=sprite.getContext('2d');pen=c;zoom=1
    draw({k:b.k,x:poseSize/2,y:poseSize/2,rot:0,phase:index*T/poseCount,s:1,speed:1,feet:[]})
   }finally{c=live;pen=livePen;zoom=liveZoom}
   poseCache.set(key,sprite)
  }
  const s=b.s*zoom
  c.save();c.translate(b.x,b.y);c.rotate(b.rot)
  c.drawImage(sprite,-poseSize*s/2,-poseSize*s/2,poseSize*s,poseSize*s);c.restore()
 }
 let lite=false,quality='auto',avgFrame=16.7,slowUntil=0
 function adaptQuality(ms){
  if(prev!==null&&ms>prev){
   const delta=Math.min(100,ms-prev)
   avgFrame=.92*avgFrame+.08*delta
   if(avgFrame>33)slowUntil=ms+3000
  }
  const next=quality==='lite'||quality==='auto'&&(bugs.length>=16||ms<slowUntil)
  const ratio=next?Math.min(1,D):D
  if(lite!==next||canvas.width!==Math.floor(W*ratio)||canvas.height!==Math.floor(H*ratio)){
   lite=next;canvas.width=Math.max(1,Math.floor(W*ratio));canvas.height=Math.max(1,Math.floor(H*ratio))
  }
  const label=quality==='auto'?(lite?'Auto · Lite':'Auto · Full'):quality==='lite'?'Lite':'Full'
  if($('#lite').textContent!==label)$('#lite').textContent=label
  $('#lite').classList.toggle('on',lite)
 }
 let failures=0,frames=0,nextFly=0
 function safeFrame(ms){
  if(paused||abort.signal.aborted)return
  if(!host.isConnected){stop();return}
  try{
   render(ms);failures=0;canvas.dataset.frames=++frames
  }catch(err){
   console.error('Infestation animation',err)
   c.reset();c.scale(canvas.width/W,canvas.height/H)
   if(++failures<=2){prev=null;frame=requestAnimationFrame(safeFrame)}
   else{paused=true;$('nav').hidden=false;$('#pause').textContent='Resume';$('#reset').textContent='Restart scene'}
  }
 }
 function render(ms){
  // A frame timestamp can precede the event that requested it.
  adaptQuality(ms)
  const dt=prev===null?0:clamp((ms-prev)/1000,0,.06)*rate
  prev=prev===null?ms:Math.max(prev,ms);t+=dt
  // Tab snapshots can contain alpha pixels. Clear in device space before
  // compositing so moving bodies, shadows and carried letters never leave trails.
  c.setTransform(1,0,0,1,0,0)
  c.clearRect(0,0,canvas.width,canvas.height)
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0)
  c.drawImage(page,0,0,W,H)
  if(web&&!hunt&&bugs.some(b=>b.k===3)&&!bugs.some(b=>b.k===5)){
   if(!nextFly)nextFly=t+2
   if(t>=nextFly&&bugs.length<70){spawn(5);const f=bugs.at(-1);f.x=2;f.y=H*.45;nextFly=0}
  }
  fitSwarm()
  silk()
  for(const p of crumbs){
   p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*182
   oval(p.x,p.y,p.r,p.r*.67,'#794622',p.life*8)
  }
  crumbs=crumbs.filter(p=>p.life>0).slice(-380)
  for(const b of bugs)if(!b.gone){
   if(!work(b,Math.max(.001,dt)))move(b,dt)
  }
  for(const b of separate(dt)){
   drawCached(b)
   const a=b.letter
   if(a)glyph(b.job,a.x,a.y,a.a,a.h,a.left)
  }
  const stage=bugs.find(b=>b.k===3)?.action||''
  canvas.dataset.stage=stage
  canvas.dataset.quality=lite?'lite':'full'
  canvas.dataset.deliveries=deliveries
  canvas.dataset.active=bugs.filter(b=>!b.gone).length
  canvas.dataset.captures=captures
  canvas.dataset.illegal=bugs.some(b=>b.k!==0&&b.action==='chew')
  canvas.dataset.nibbles=nibbles
  canvas.dataset.landings=landings
  canvas.dataset.fetching=bugs.some(b=>b.k===3&&b.letter)?1:0
  canvas.dataset.letters=letters.length
  canvas.dataset.threads=hanging.length
  canvas.dataset.hauling=bugs.filter(b=>b.action==='haul').length
  canvas.dataset.chewing=bugs.filter(b=>b.action==='chew').length
  bugs=bugs.filter(b=>!b.gone)
  $('output').textContent=hunt?caught+' caught':hanging.length?({watch:'Watching',chase:'Chasing',wrap:'Wrapping',feed:'Feeding'}[stage]||hanging.length+' silk')+' · '+captures+' eaten':nibbles?nibbles+' bites':taken?taken+' letters':bugs.length+' active'
  frame=requestAnimationFrame(safeFrame)
 }
 const abort=new AbortController()
 function on(el,event,fn){el.addEventListener(event,fn,{capture:true,passive:false,signal:abort.signal})}
 function stop(){
  abort.abort();cancelAnimationFrame(frame);audio?.close();host.remove()
  poseCache.clear();img.removeAttribute('src');page.width=canvas.width=1;delete globalThis.colonyStop
 }
 function run(){cancelAnimationFrame(frame);prev=null;frame=requestAnimationFrame(safeFrame)}
 $('#lite').onclick=()=>{
  quality=quality==='auto'?'full':quality==='full'?'lite':'auto'
  adaptQuality(performance.now())
  if(paused){paused=false;$('#pause').textContent='Pause';run()}
 }
 $('#speed').onchange=e=>{rate=Number(e.target.value)}
 $('#close').onclick=stop
 $('#pause').onclick=()=>{paused=!paused;$('#pause').textContent=paused?'Resume':'Pause';if(paused)cancelAnimationFrame(frame);else run()}
 $('#reset').onclick=$('select').onchange=()=>{reset();run()}
 $('#hunt').onclick=()=>{hunt=!hunt;$('#hunt').classList.toggle('on',hunt);canvas.style.cursor=hunt?'crosshair':'default'}
 $('#add').onclick=()=>{const a=sets[$('select').selectedIndex];spawn(a[Math.floor(R()*a.length)])}
 $('#size').onclick=()=>{requested=requested===1?1.6:requested===1.6?2.4:requested===2.4?.65:1;fitSwarm()}
 $('#sound').onclick=()=>{audio??=new AudioContext();audio.resume();sound=!sound;$('#sound').textContent=sound?'Soft rustle':'Sound off'}
 on(canvas,'pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY})
 on(canvas,'pointerleave',()=>mouse.x=-999)
 on(canvas,'pointerdown',e=>{
  if(paused)return
  const p={x:e.clientX,y:e.clientY}
  if(hunt){
   const b=bugs.filter(b=>distance(b,p)<Math.max(18,b.s*zoom*50)).sort((a,b)=>distance(a,p)-distance(b,p))[0]
   if(b){if(b.job)b.job.owner=null;b.gone=true;caught++}
  }else {lure={...p,end:t+4}
   for(const b of bugs){
   if(b.job&&b.action==='seek'){b.job.owner=null;b.job=null;b.retry=0}
   b.lure=t+4;b.flee=0;b.goal={...p,color:'#ebe5d8'};b.deadline=t+12;b.carry=false;b.stop=0}}
 })
 on(host,'wheel',e=>e.preventDefault())
 on(window,'keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.key==='Tab')return
  if(e.repeat&&(e.code==='KeyP'||e.code==='KeyH')){e.preventDefault();return}
  e.stopImmediatePropagation()
  if(e.key==='Escape'){stop();return}
  if(e.code==='KeyH')$('nav').hidden=!$('nav').hidden
  else if(e.code==='KeyP')$('#pause').click()
  else if(dom.activeElement)return
  e.preventDefault()
 })
 for(const n of ['pagehide','popstate','hashchange'])on(window,n,stop)
 on(window,'resize',()=>{if(W!==innerWidth||H!==innerHeight)stop()})
 on(document,'visibilitychange',()=>{if(document.hidden)stop()})
 document.documentElement.append(host);globalThis.colonyStop=stop;try{reset();run();return true}catch(e){stop();throw e}
}

void 0
