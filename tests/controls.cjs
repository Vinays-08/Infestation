// Chrome service-worker API adapter. Only the tab and extension APIs are mocked.
const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-gpu']})
 try{
 const p=await browser.newPage({viewport:{width:1280,height:760},deviceScaleFactor:1.5})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await p.setContent('<style>body{background:#15161a;color:white;font:28px Arial}</style><div style="margin:120px 70px">Only div text for testing the extension.</div>')
 await p.evaluate(()=>{
 const orig=Element.prototype.attachShadow
 Element.prototype.attachShadow=function(o){return window.root=orig.call(this,o)}
 })
 const tab={id:3,url:'https://example.org',windowId:1}
 let click
 const chrome={action:{onClicked:{addListener:f=>click=f},setBadgeText:async o=>{if(o.text)errors.push(o.text)},setTitle:async()=>{}},
 tabs:{query:async()=>[tab],captureVisibleTab:async()=> 'data:image/png;base64,'+(await p.screenshot()).toString('base64')},
 scripting:{executeScript:async o=>{
 if(o.files){await p.addScriptTag({path:'Infestation/'+o.files[0]});return []}
 return [{documentId:'1',result:await p.evaluate(o.func,o.args?.[0])}]
 }}}
 vm.runInNewContext(fs.readFileSync('Infestation/worker.js','utf8'),{chrome})
 await click(tab)
 const frames=()=>p.evaluate(()=>+root.querySelector('canvas').dataset.frames)
 const action=id=>p.evaluate(k=>root.querySelector(k).click(),id)
 await p.waitForTimeout(280)
 assert(await frames()>0)
 assert(await p.evaluate(()=>+root.querySelector('canvas').dataset.letters>10))
 for(let i=0;i<14;i++){
  await p.evaluate(i=>{const s=root.querySelector('select');s.selectedIndex=[3,5,6,0,1,2,4][i%7];s.dispatchEvent(new Event('change'))},i)
  await action('#lite');await action('#reset')
  await action('#pause');const frozen=await frames()
  await p.waitForTimeout(60);assert.equal(await frames(),frozen)
  await action('#pause');await action('#size');await action('#add')
  await p.waitForTimeout(350);assert(await frames()>frozen+1)
 }
 await p.keyboard.press('h');await p.keyboard.press('h')
 await click(tab);assert(await p.evaluate(()=>!window.colonyStop))
 assert.deepEqual(errors,[])
 console.log('PASS toolbar adapter, div text, repeated scene changes, resets, pause/resume, size and spawn')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
