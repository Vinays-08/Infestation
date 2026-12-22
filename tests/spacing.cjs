const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-gpu']})
 try{
 for(const [width,height] of [[1180,770],[375,640]]){
  const page=await browser.newPage({viewport:{width,height}})
  const html=require('fs').readFileSync('Infestation-Demo.html','utf8')
  await page.setContent(html.replace('  return placed',`
  if(placed.length===70){
   window.framesChecked++
   for(let i=0;i<70;i++)for(let j=0;j<i;j++){
    const a=placed[i],b=placed[j]
    if(distance(a,b)<a.radius+b.radius&&!(a.perch&&b.k===3))window.overlaps++
   }
  }else if(bugs.length===70)window.skipped++
  return placed`).replace(' function separate(){',' window.framesChecked=window.overlaps=window.skipped=0;window.panel=dom;function separate(){'))
  await page.locator('button').click()
  await page.waitForFunction(()=>window.panel)
  await page.evaluate(()=>{
   const s=panel.querySelector('select');s.selectedIndex=6;s.onchange()
   for(let i=0;i<16;i++)panel.querySelector('#add').click()
  })
  await page.mouse.click(width/2,height/2)
  for(let i=1;i<=4;i++){
   await page.waitForFunction(n=>framesChecked>=n,20*i)
   await page.evaluate(()=>panel.querySelector('#size').click())
  }
  const stats=await page.evaluate(()=>[framesChecked,overlaps,skipped])
  console.log(width,stats);assert.deepEqual(stats.slice(1),[0,0])
  await page.close()
 }
 }finally{await browser.close()}
})()
