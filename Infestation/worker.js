const busy=new Set()
chrome.action.onClicked.addListener(async tab=>{
 const tabId=tab.id,target={tabId}
 if(busy.has(tabId))return
 busy.add(tabId)
 try{
  await chrome.action.setBadgeText({tabId,text:''})
  if(!/^https?:|^file:/.test(tab.url||''))throw Error('Open a regular website first.')
  const [probe]=await chrome.scripting.executeScript({target,func:()=>{
   if(globalThis.colonyStop){globalThis.colonyStop();return 'off'}
   if(document.hidden||!document.body)return 'wait'
   return "ready"
  }})
  if(probe.result==='off')return
  if(probe.result==='wait')throw Error('Wait for the page to load.')
  const doc={tabId,documentIds:[probe.documentId]}
  await chrome.scripting.executeScript({target:doc,files:['colony.js']})
  const active=async()=> (await chrome.tabs.query({active:true,windowId:tab.windowId}))[0]?.id===tabId
  if(!await active())return
  const pixels=await chrome.tabs.captureVisibleTab(tab.windowId,{format:'png'})
  if(!await active())return
  const [result]=await chrome.scripting.executeScript({target:doc,func:data=>globalThis.colonyStart(data),args:[pixels]})
  if(!result?.result)throw Error('No playable page. Try another tab.')
  await chrome.action.setTitle({tabId,title:'Infestation · Release or restore'})
 }catch(e){
  await chrome.action.setBadgeText({tabId,text:'!'}).catch(()=>{})
  await chrome.action.setTitle({tabId,title:'Infestation · '+e.message}).catch(()=>{})
 }finally{busy.delete(tabId)}
})
