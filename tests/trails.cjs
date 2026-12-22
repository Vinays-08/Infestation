// Regression: transparent/semitransparent captured tabs must never accumulate old frames.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-gpu']})
 try{
 for(const alpha of [0,.45,1]){
  const tab=await browser.newPage({viewport:{width:927,height:531},deviceScaleFactor:1.5})
  await tab.setContent('<style>body{background:#111;color:white;font:20px Arial;margin:28px}</style>'+Array.from({length:9},(_,i)=>'<p>Readable letters for a colony of ants '+i+' to carry back to the nest.</p>').join(''))
  const script=fs.readFileSync('Infestation/colony.js','utf8').replace('  fitSwarm()\n  silk()',`
  // Compare the freshly composited frame to an independent clean snapshot.
  if(window.checked<25){
   const ref=document.createElement('canvas')
   ref.width=canvas.width;ref.height=canvas.height
   const ctx=ref.getContext('2d')
   ctx.setTransform(c.getTransform())
   ctx.drawImage(page,0,0,W,H)
   const a=c.getImageData(0,0,canvas.width,canvas.height).data,b=ctx.getImageData(0,0,canvas.width,canvas.height).data
   for(let i=0;i<a.length;i++)if(Math.abs(a[i]-b[i])>1){window.dirty++;break}
   window.checked++
  }
  fitSwarm()
  silk()`).replace(' const abort=new AbortController()',`
  window.panel=dom;window.checked=0;window.dirty=0
  const abort=new AbortController()`)
  await tab.addScriptTag({content:script})
  await tab.evaluate(async alpha=>{
   const image=document.createElement('canvas')
   image.width=innerWidth*devicePixelRatio;image.height=innerHeight*devicePixelRatio
   const ctx=image.getContext('2d')
   ctx.fillStyle='rgba(25,25,25,'+alpha+')';ctx.fillRect(0,0,image.width,image.height)
   await colonyStart(image.toDataURL())
   const select=panel.querySelector('select');select.selectedIndex=1;select.onchange()
  },alpha)
  await tab.waitForFunction(()=>checked>=25,null,{timeout:15000})
  const dirty=await tab.evaluate(()=>window.dirty)
  console.log('Snapshot alpha',alpha,'dirty frames',dirty)
  assert.equal(dirty,0)
  await tab.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
