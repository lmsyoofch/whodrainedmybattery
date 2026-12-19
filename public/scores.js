// The downloadable Vercel build uses its own same-origin function.
// The standalone preview keeps a separate, clearly labelled device board.
const family=(()=>{
 const shared=document.documentElement.dataset.board==='shared'&&location.protocol!=='file:'
 const prefix='ponor-20-v1:'
 const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(prefix+k))??d}catch{return d}}
 const write=(k,v)=>{try{localStorage.setItem(prefix+k,JSON.stringify(v));return true}catch{return false}}
 const state={player:'',ask,checkpoint}
 let recent=read('name',''), device=read('device',[]), pending=shared?read('pending',[]):[]
 let busy=false, offline=false, scope='', rows=[], result=null
 const points=r=>r.level*1000+r.hearts*50+r.shields*25+r.battery
 function ask(){
  resetInput()
  $('nickname').value=recent
  $('joinHint').textContent=tr(shared?'Use a unique nickname. Anyone with game access can see it on the Top 20.':'Enter a nickname for the Top 20 on this device.')
  $('join').showModal()
 }
 function start(name){
  state.player=name
  if(name){recent=name;write('name',name)}
  $('join').close()
  result=null
  $('endScore').hidden=true
  spawn(0)
 }
 $('nickname').oninput=()=>$('nickname').setCustomValidity('')
 $('registration').onsubmit=e=>{
  e.preventDefault()
  const input=$('nickname'),name=input.value.trim().normalize('NFC')
  if(!name||name.length>16||/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/u.test(name)){
   input.setCustomValidity(tr('Enter a nickname of up to 16 characters.'))
   input.reportValidity();return
  }
  start(name)
 }
 $('guest').onclick=()=>start('')
 $('cancelName').onclick=()=>$('join').close()
 $('closeBoard').onclick=()=>$('board').close()
 $('scores').onclick=()=>{
  resetInput()
  $('board').showModal()
  $('results').scrollTop=0
  refresh()
 }
 $('refresh').onclick=refresh
 function draw(){
  const tbody=$('rows')
  tbody.replaceChildren()
  rows.slice(0,20).forEach(({player,score},i)=>{
   const row=tbody.insertRow()
   if(player===(state.player||recent))row.className='mine'
   for(const value of [i+1,player,Math.floor(score/1000),score.toLocaleString('en-GB')]){
    const cell=row.insertCell()
    cell.textContent=value
    cell.title=String(value)
   }
  })
  $('scope').textContent=tr(scope)
  $('empty').hidden=rows.length>0||busy||offline
  $('feedback').textContent=busy?tr('Updating…'):offline?tr(pending.length?'Score pending. Tap Refresh to retry.':'Shared scores unavailable. Tap Refresh to retry.'):result?.player?result.player+' · '+points(result).toLocaleString('en-GB')+' '+tr('Karma'):''
  $('refresh').disabled=busy
  if(!result||result.level!==10)return
  const rank=rows.findIndex(r=>r.player===result.player&&r.score===points(result))
  let status=!result.player?'Unranked':busy?'Saving…':offline?'Pending':rank>=0?'#'+(rank+1)+' · '+tr(shared?'Ponor’s Arcade':'Device'):rows.some(r=>r.player===result.player)?'Best kept':'Outside Top 20'
  $('endScore').replaceChildren(points(result).toLocaleString('en-GB')+' '+tr('Karma'),document.createElement('br'),tr(status))
  $('endScore').hidden=false
 }
 function checkpoint(level,hearts,shields,battery){
  const player=state.player
  result={player,level,hearts,shields,battery}
  if(!player){draw();return}
  if(!shared){
   const old=device.find(r=>r.player===player)
   if(!old||old.score<points(result)){
    device=device.filter(r=>r.player!==player)
    device.push({player,score:points(result)})
    device.sort((a,b)=>b.score-a.score)
    device=device.slice(0,20)
    write('device',device)
   }
  }else{
   const old=pending.find(r=>r.player===player)
   if(!old||points(old)<points(result)){
    pending=pending.filter(r=>r.player!==player)
    pending.push(result)
    write('pending',pending)
   }
  }
  refresh()
 }
 async function refresh(){
  if(!shared){scope='This device only';rows=device;draw();return}
  if(busy)return
  busy=true;offline=false;scope='Shared leaderboard';draw()
  try{
   do{
    const item=pending[0]
    const res=await fetch('/api/leaderboard',{
     method:item?'POST':'GET',cache:'no-store',signal:AbortSignal.timeout(9000),
     ...(item?{headers:{'Content-Type':'application/json'},body:JSON.stringify(item),keepalive:true}:{})
    })
    const json=await res.json()
    if(!res.ok||!Array.isArray(json.rows))throw Error(json.error||'offline')
    rows=json.rows
    if(item){pending=pending.filter(r=>r!==item);write('pending',pending)}
   }while(pending.length)
  }catch(e){
   offline=true;scope=e.message==='setup'?'Connect Upstash in Vercel to share scores.':'Cannot reach the shared board.'
  }finally{busy=false;draw()}
 }
 if(shared){
  const retry=()=>{if(pending.length)refresh()}
  window.addEventListener('online',retry)
  retry()
 }
 window.addEventListener('ponorlanguage',draw)
 return Object.assign(state,{points})
})()
