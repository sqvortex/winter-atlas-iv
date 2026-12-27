(async()=>{
 const p=document.querySelector('progress'),msg=document.getElementById('msg')
 const token=location.hash.slice(1)
 if(!/^[a-zA-Z0-9_-]{43}$/.test(token)){msg.textContent='Открой письмо по полному QR-коду.';p.hidden=true;p.style.display='none';return}
 try{
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt'])
 const r=await fetch('./data.bin',{referrerPolicy:'no-referrer'})
 if(!r.ok)throw Error()
 const reader=r.body.getReader(),chunks=[]
 let total=0;p.max=Number(r.headers.get('content-length'))||12307998
 while(true){const {done,value}=await reader.read();if(done)break;chunks.push(value);p.value=total+=value.length}
 const bytes=new Uint8Array(await new Blob(chunks).arrayBuffer())
 const data=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.subarray(0,12)},key,bytes.subarray(12)))
 const td=new TextDecoder(),end=data.indexOf(10)
 let offset=end+1,page
 const files=Object.create(null)
 for(const [name,type,size] of JSON.parse(td.decode(data.subarray(0,end)))){
  const content=data.subarray(offset,offset+size);offset+=size
  if(name==='page')page=td.decode(content)
  else files[name]=URL.createObjectURL(new Blob([content],{type}))
 }
 for(const [name,blob] of Object.entries(files))page=page.replaceAll(name,blob)
 document.open();window.__files=files;document.write(page);document.close()
 }catch{msg.textContent='Письмо не открылось. Проверь связь и QR-код.';p.style.display='none';document.querySelector('button').hidden=false}
})()
