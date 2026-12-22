// Crowds are allowed to overlap. Verify bounded collision work, no disappearing
// insects and actual letter delivery under load.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-gpu']})
 try{
 for(const [width,height] of [[1180,770],[375,640]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1.5})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  const html=fs.readFileSync('Infestation-Demo.html','utf8')
  await page.setContent(html.replace(' function separate(dt){',`
  window.panel=dom
  window.crowdTest=()=>{
   for(const b of bugs){b.x=W*.46;b.y=H*.5;b.speed=1}
   const size=bugs.length,start=performance.now()
   let placed
   for(let i=0;i<10;i++)placed=separate(.016)
   const overlap=placed.some((a,i)=>placed.slice(0,i).some(b=>distance(a,b)<a.radius+b.radius))
   return {size,shown:placed.length,overlap,waiting:placed.filter(b=>b.waiting).length,ms:performance.now()-start}
  }
  function separate(dt){`))
  await page.locator('button').click()
  await page.waitForFunction(()=>window.panel)
  await page.evaluate(()=>{
   const s=panel.querySelector('select');s.selectedIndex=6;s.onchange()
  })
  await page.waitForFunction(()=>panel.querySelector('canvas').dataset.active==='28'&&panel.querySelector('canvas').dataset.quality==='lite')
  const stats=await page.evaluate(()=>{
   for(let i=28;i<70;i++)panel.querySelector('#add').click()
   return crowdTest()
  })
  assert.equal(stats.size,70);assert.equal(stats.shown,70);assert.equal(stats.waiting,0);assert.equal(stats.overlap,true)
  assert(stats.ms<250,'Ten crowded spacing passes should be bounded')
  await page.mouse.click(width*.46,height*.5)
  const frames=()=>page.evaluate(()=>Number(panel.querySelector('canvas').dataset.frames))
  const before=await frames()
  await page.waitForFunction(n=>Number(panel.querySelector('canvas').dataset.frames)>=n,before+60,{timeout:15000})
  // Test that the ants still deliver letters when deliberately crowded together.
  await page.evaluate(()=>{
   const s=panel.querySelector('select');s.selectedIndex=1;s.onchange()
   const speed=panel.querySelector('#speed');speed.value='2';speed.dispatchEvent(new Event('change'))
   crowdTest()
  })
  await page.waitForFunction(()=>Number(panel.querySelector('canvas').dataset.deliveries)>=6,null,{timeout:28000})
  assert.deepEqual(errors,[])
  console.log('PASS crowd',width,stats,'and >=6 ant deliveries')
  await page.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
