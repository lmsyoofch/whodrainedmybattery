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
 // Local run history is separate from the best-score list and retry queue.
 let currentRun=null, showingHistory=false, temporary=false
 const loadRuns=()=>{
  const list=read('runs',[])
  return Array.isArray(list)?list.filter(r=>r&&typeof r.player==='string'&&Number.isFinite(r.started)&&Number.isInteger(r.level)&&Number.isInteger(r.score)).slice(0,20):[]
 }
 let runs=loadRuns()
 function recordRun(){
  if(!currentRun)return
  if(!temporary)runs=loadRuns()
  runs=[currentRun,...runs.filter(r=>r.id!==currentRun.id)]
    .sort((a,b)=>b.started-a.started).slice(0,20)
  temporary=!write('runs',runs)
 }
 function renderHistory(){
  const list=$('recentList')
  list.replaceChildren()
  if(!temporary)runs=loadRuns()
  const date=new Intl.DateTimeFormat(document.documentElement.lang,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',second:'2-digit'})
  for(const run of runs){
   const li=document.createElement('li')
   const player=document.createElement('b'),amount=document.createElement('span')
   const when=document.createElement('time'),level=document.createElement('small')
   player.textContent=run.player
   amount.textContent=run.score.toLocaleString('en-GB')+' '+tr('Karma')
   when.textContent=date.format(run.started)
   level.textContent=run.level?tr(['Cleared {0}/10',run.level]):tr('Level 1 started')
   li.append(player,amount,when,level)
   list.append(li)
  }
  $('recentHint').textContent=tr(!runs.length?'Start a game with a nickname to see it here.':temporary?'Recent games are only available in this session.':'Scores update when you clear a level.')
 }
 $('historyToggle').onclick=()=>{
  showingHistory=!showingHistory
  draw()
  $(showingHistory?'recentList':'results').scrollTop=0
 }
 function ask(){
  resetInput()
  $('nickname').value=recent
  $('joinHint').textContent=tr(shared?'Your nickname will be public. Reach Level 2 to post your first score.':'Choose a nickname. Reach Level 2 to save your first score on this device.')
  $('join').showModal()
 }
 function practice(){
  currentRun=null
  state.player=''
  result=null
  rejected=null
  $('endScore').hidden=true
 }
 function start(name){
  practice()
  state.player=name
  if(name){
   recent=name;write('name',name)
   const started=Date.now()
   currentRun={id:started+'-'+Math.random().toString(36).slice(2),started,player:name,level:0,score:0}
   recordRun()
  }
  $('join').close()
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
  showingHistory=false
  draw()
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
   if(player===state.player)row.className='mine'
   for(const value of [i+1,player,Math.floor(score/1000),score.toLocaleString('en-GB')]){
    const cell=row.insertCell()
    cell.textContent=value
    cell.title=String(value)
   }
  })
  $('board').classList.toggle('history',showingHistory)
  $('historyToggle').setAttribute('aria-expanded',String(showingHistory))
  $('historyToggle').textContent=tr(showingHistory?'Back to Top 20':'Recent games')
  $('scope').textContent=tr(showingHistory?'Last 20 games on this device':scope)
  if(showingHistory)renderHistory()
  const name=state.player
  const waiting=name&&pending.some(r=>r.player===name)
  const best=name&&rows.find(r=>r.player===name)
  const score=result?points(result):0
  const rank=result&&name?rows.findIndex(r=>r.player===name&&r.score===score):-1
  const refused=rejected&&rejected===result
  // The run is visible immediately, separately from confirmed leaderboard rows.
  $('runInfo').hidden=mode==='home'
  $('runName').textContent=name?tr('Playing as')+' '+name:tr('Practice only')
  let note
  if(!name)note=tr('To rank, start at the market with a nickname.')
  else if(!result)note=tr('Collect all five bags and walk right into Karaoke Club to post your first score.')
  else{
   const status=refused?(result.level===10?'Score not accepted.':'Score not accepted. Finish the next level to try again.'):
     waiting?(busy?'Saving…':'Score pending. Tap Refresh to retry.'):
     rank>=0?(sessionOnly?'Saved for this session only.':'Score saved'):
     best&&best.score>score?'Your higher score stays on the board.':'Outside Top 20'
   note=score.toLocaleString('en-GB')+' '+tr('Karma')+' · '+tr(status)
  }
  $('runNote').textContent=note
  $('empty').hidden=rows.length>0||busy||offline||mode!=='home'
  $('feedback').textContent=busy?tr('Updating…'):offline&&!waiting?tr('Shared scores unavailable. Tap Refresh to retry.'):
   pending.length&&!waiting?tr('Score pending. Tap Refresh to retry.'):''
  $('refresh').disabled=busy
  if(!result||result.level!==10)return
  let status=!name?'Unranked':refused?'Score not accepted.':waiting?(busy?'Saving…':'Pending'):rank>=0?'#'+(rank+1)+' · '+tr(shared?'Ponor’s Arcade':'Device'):best?'Best kept':'Outside Top 20'
  $('endScore').replaceChildren(points(result).toLocaleString('en-GB')+' '+tr('Karma'),document.createElement('br'),tr(status))
  $('endScore').hidden=false
 }
 function checkpoint(level,hearts,shields,battery){
  const player=state.player
  result={player,level,hearts,shields,battery}
  if(!player){draw();return}
  if(currentRun){
   currentRun.level=level
   currentRun.score=points(result)
   recordRun()
  }
  if(!shared){
   const old=device.find(r=>r.player===player)
   if(!old||old.score<points(result)){
    device=device.filter(r=>r.player!==player)
    device.push({player,score:points(result)})
    device.sort((a,b)=>b.score-a.score)
    device=device.slice(0,20)
    sessionOnly=!write('device',device)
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
   // Post the current nickname first. An invalid legacy checkpoint must
   // never prevent scores for the next nickname from being submitted.
   let loaded=false
   do{
    const item=pending.find(r=>r.player===state.player)||pending[0]
    const res=await fetch('/api/leaderboard',{
     method:item?'POST':'GET',cache:'no-store',signal:AbortSignal.timeout(9000),
     ...(item?{headers:{'Content-Type':'application/json'},body:JSON.stringify(item),keepalive:true}:{})
    })
    const json=await res.json()
    if(item&&res.status===400&&json.error==='Invalid checkpoint'){
     if(item===result)rejected=item
    }else{
     if(!res.ok||!Array.isArray(json.rows))throw Error(json.error||'offline')
     rows=json.rows
     loaded=true
    }
    if(item){pending=pending.filter(r=>r!==item);write('pending',pending)}
   }while(pending.length||!loaded)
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
