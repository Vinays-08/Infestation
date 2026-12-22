const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-gpu']})
 try{
 await Promise.all([[1180,770,3],[375,640,3],[1180,770,6]].map(async ([width,height,mode])=>{
  const page=await browser.newPage({viewport:{width,height}})
  const html=require('fs').readFileSync('Infestation-Demo.html','utf8')
  await page.setContent(html.replace(' function separate(dt){','window.panel=dom;window.clock=()=>t;function separate(dt){'))
  await page.locator('button').click()
  await page.waitForFunction(()=>window.panel)
  await page.evaluate(mode=>{
   const s=panel.querySelector('select');s.selectedIndex=mode;s.onchange()
   panel.querySelector('#size').click();panel.querySelector('#size').click()
   window.speed=v=>{let el=panel.querySelector('#speed');el.value=v;el.dispatchEvent(new Event('change'))}
   window.data=panel.querySelector('canvas').dataset
   window.steps=new Set()
   window.sample=()=>{steps.add(data.stage);requestAnimationFrame(sample)}
   sample();speed('.25')
  },mode)
  const elapsed=await page.evaluate(async()=>{const start=clock();await new Promise(r=>setTimeout(r,500));speed('2');return clock()-start})
  assert(elapsed<.25)
  try{
   await page.waitForFunction(()=>Number(data.captures)>=2,null,{timeout:37000})
   const result=await page.evaluate(()=>[...steps])
   for(const stage of ['watch','chase','wrap','feed'])assert(result.includes(stage))
   console.log('PASS two captures',width,mode,result)
  }catch(e){console.log(await page.evaluate(()=>[innerWidth,{...data},[...steps],clock()]));throw e}
  await page.close()
 }))
 }finally{await browser.close()}
})()
