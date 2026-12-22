const launch=document.querySelector('button')
launch.onclick=async()=>{
 launch.blur()
 const markup=new XMLSerializer().serializeToString(document.querySelector('main'))
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+innerWidth+'" height="'+innerHeight+'"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="display:flow-root;background:#f4f1e6;color:#192f26;font:16px Arial,sans-serif"><style>'+document.querySelector('style').textContent+'</style>'+markup+'</div></foreignObject></svg>'
 await colonyStart('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg))
}
