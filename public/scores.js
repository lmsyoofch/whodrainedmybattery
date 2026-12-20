// The downloadable Vercel build uses its own same-origin function.
// The standalone preview keeps a separate, clearly labelled device board.
const family=(()=>{
 const shared=document.documentElement.dataset.board==='shared'&&location.protocol!=='file:'
 const prefix='ponor-20-v1:'
 const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(prefix+k))??d}catch{return d}}
 const write=(k,v)=>{try{localStorage.setItem(prefix+k,JSON.stringify(v));return true}catch{return false}}
 const state={player:'',ask,checkpoint,practice}
 let recent=read('name',''), device=read('device',[]), pending=shared?read('pending',[]):[]
 let sessionOnly=false, rejected=null
 let busy=false, offline=false, scope='', rows=[], result=null
 const points=r=>r.level*1000+r.hearts*50+r.shields*25+r.battery
 // Every start has its own identity. All its checkpoints reuse that ID.
 let runId=null
 function newRunId(){
  return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')
 }
 function ask(){
  resetInput()
  $('nickname').value=recent
  $('joinHint').textContent=tr(shared?'Choose any nickname. Each game gets its own public entry, even if you reuse a name.':'Choose any nickname. Each game gets its own entry on this device.')
  $('join').showModal()
  if(recent)$('nickname').select()
 }
 function practice(){
  runId=null
  state.player=''
  result=null
  rejected=null
  $('endScore').hidden=true
 }
 function start(name){
  if(!$('join').open)return
  practice()
  state.player=name
  if(name){
   recent=name;write('name',name)
   runId=newRunId()
  }
  $('join').close()
  spawn(0)
  if(name)checkpoint(0,0,0,0)
 }
 $('nickname').oninput=()=>$('nickname').setCustomValidity('')
 $('registration').onsubmit=e=>{
  e.preventDefault()
  const input=$('nickname'),name=input.value.trim().normalize('NFC')
  if(!name||[...name].length>16||!/[^\u200b-\u200f\ufeff\s]/u.test(name)||/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/u.test(name)){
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
  draw()
  $('board').showModal()
  $('results').scrollTop=0
  refresh()
 }
 $('refresh').onclick=refresh
 function draw(){
  const tbody=$('rows')
  tbody.replaceChildren()
  rows.slice(0,20).forEach(({player,score,runId:id},i)=>{
   const row=tbody.insertRow()
   if(runId&&id===runId)row.className='mine'
   for(const value of [i+1,player,Math.max(1,Math.floor(score/1000)),score.toLocaleString('en-GB')]){
    const cell=row.insertCell()
    cell.textContent=value
    cell.title=String(value)
   }
  })
  $('scope').textContent=tr(scope)
  const name=state.player
  const waiting=runId&&pending.some(r=>r.runId===runId)
  const score=result?points(result):0
  const rank=runId?rows.findIndex(r=>r.runId===runId&&r.score===score):-1
  const refused=rejected&&rejected===result
  // Keep the table as the only record. Show a note when a run is missing.
  $('runInfo').hidden=mode==='home'||rank>=0
  $('runName').textContent=name?tr('Playing as')+' '+name:tr('Practice only')
  let note
  if(!name)note=tr('To rank, start at the market with a nickname.')
  else{
   const status=refused?(result.level===10?'Score not accepted.':'Score not accepted. Finish the next level to try again.'):
     waiting?(busy?'Saving…':'Score pending. Tap Refresh to retry.'):'Outside Top 20'
   note=score.toLocaleString('en-GB')+' '+tr('Karma')+' · '+tr(status)
  }
  $('runNote').textContent=note
  $('empty').hidden=rows.length>0||busy||offline||mode!=='home'
  $('feedback').textContent=busy?tr('Updating…'):offline&&!waiting?tr('Shared scores unavailable. Tap Refresh to retry.'):
   pending.length&&!waiting?tr('Score pending. Tap Refresh to retry.'):rank>=0?tr(sessionOnly?'Saved for this session only.':'Score saved'):''
  $('refresh').disabled=busy
  if(!result||result.level!==10)return
  let status=!name?'Unranked':refused?'Score not accepted.':waiting?(busy?'Saving…':'Pending'):rank>=0?'#'+(rank+1)+' · '+tr(shared?'Ponor’s Arcade':'Device'):'Outside Top 20'
  $('endScore').replaceChildren(points(result).toLocaleString('en-GB')+' '+tr('Karma'),document.createElement('br'),tr(status))
  $('endScore').hidden=false
 }
 function checkpoint(level,hearts,shields,battery){
  const player=state.player
  result={player,runId,level,hearts,shields,battery}
  if(!player){draw();return}
  if(!shared){
   const old=device.find(r=>r.runId===runId)
   if(!old||old.score<points(result)){
    device=device.filter(r=>r.runId!==runId)
    device.push({player,runId,score:points(result)})
    device.sort((a,b)=>b.score-a.score)
    device=device.slice(0,20)
    sessionOnly=!write('device',device)
   }
  }else{
   const old=pending.find(r=>r.runId===runId)
   if(!old||points(old)<points(result)){
    pending=pending.filter(r=>r.runId!==runId)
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
   // Post the active game first. An invalid legacy checkpoint must
   // never prevent scores for the next nickname from being submitted.
   let loaded=false
   do{
    const item=(runId&&pending.find(r=>r.runId===runId))||pending[0]
    const res=await fetch('/api/leaderboard',{
     method:item?'POST':'GET',cache:'no-store',signal:AbortSignal.timeout(9000),
     ...(item?{headers:{'Content-Type':'application/json'},body:JSON.stringify(item),keepalive:true}:{})
    })
    const json=await res.json()
    if(item&&res.status===400&&json.error==='Invalid checkpoint'){
     if(item===result)rejected=item
    }else{
     if(!res.ok||!Array.isArray(json.rows))throw Error(json.error||'offline')
     // An older API groups by nickname. Keep the item for the new API.
     if(item?.runId&&json.perGame!==true)throw Error('upgrade')
     rows=json.rows
     loaded=true
    }
    if(item){pending=pending.filter(r=>r!==item);write('pending',pending)}
   }while(pending.length||!loaded)
  }catch(e){
   offline=true;scope=e.message==='upgrade'?'Update the leaderboard API.':e.message==='setup'?'Connect Upstash in Vercel to share scores.':'Cannot reach the shared board.'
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
