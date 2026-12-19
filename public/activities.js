// Each activity uses the same simulation clock as the street, including pauses.
const phraseParts=['你好','我','来了']
const singerOrder=[0,1,0,1,1,0,0,1,0,1]
const singerNames=['Ponor','Bint']
const singerColours=['#a1e8db','#ffc1d4']
const cards=Array.from(document.querySelectorAll('#pad .word'))
function activityHint(){
 switch(challenge.kind){
  case 'rally':return 'Move the paddle with ← or →. It returns the ball for you.'
  case 'phrase':return 'Tap the words in order to say “Hi, I’m here!”'
  case 'archery':return 'Hold to draw the bow. Release when the dot turns green.'
  case 'duet':return 'Tap the singer’s name as the note reaches the circle.'
  default:return 'Tap Sing when the note enters the pink circle.'
 }
}
function activityTitle(){
 return {rally:'Return',phrase:'Say hello',archery:'Archery Field',karaoke:'Sing',duet:'Sing with Bint'}[challenge.kind]
}
function updatePad(){
 const kind=challenge?.kind||'walk'
 $('pad').dataset.kind=kind
 const words=kind==='phrase',rally=kind==='rally'
 for(const id of ['left','right'])$(id).hidden=!rally&&kind!=='walk'
 $('jump').hidden=words||rally
 $('send').hidden=kind!=='walk'&&kind!=='duet'
 putText($('jump'),kind==='archery'?'Hold to aim':kind==='duet'?'Ponor':kind==='karaoke'?'Sing':'Jump')
 putText($('send'),kind==='duet'?'Bint':'Monkey')
 cards.forEach((el,i)=>{
  el.hidden=!words
  if(words){
   el.textContent=phraseParts[challenge.order[i]]
   el.disabled=challenge.order[i]<challenge.hits
  }
 })
}
function beginActivity(kind,id){
 const c=challenge={kind,id,hits:0,elapsed:0,rebound:0,lock:0,
   goal:{duet:10,karaoke:4,rally:id,phrase:3,archery:1}[kind]}
 if(kind==='rally')Object.assign(c,{paddle:225,side:id===2?1:-1})
 if(kind==='phrase'){
  const orders=[[2,0,1],[1,2,0],[1,0,2],[2,1,0]]
  c.order=orders[Math.floor(Math.random()*orders.length)]
 }
 if(kind==='archery')Object.assign(c,{target:[225,345,281][id],power:0,hold:null,shot:null})
 resetInput();updatePad();notice(activityHint(),1.6)
}
function finishActivity(){
 const c=challenge
 challenge=null;resetInput();updatePad()
 if(c.kind==='duet'){ending();return}
 complete(c.id);hints()
}
function wordChoice(i){
 const c=challenge
 if(c?.kind!=='phrase'||paused()||c.rebound||time<c.lock)return
 const answer=c.order[i]
 if(answer<c.hits)return
 if(answer!==c.hits){
  c.lock=time+.75
  notice(['Try {0} next.',phraseParts[c.hits]],1.2);tone(220);return
 }
 tone([392,494,587][c.hits]);c.hits++;updatePad()
 if(c.hits===3){c.rebound=1;react('cheer');notice('你好，我来了！',1)}
 else notice(activityHint(),1)
}
cards.forEach((el,i)=>el.onclick=()=>wordChoice(i))
function rallyTime(c){return [0,1.8,1.48,1.26][c.id]}
function rallyAim(c){return 225+c.side*(95+c.id*8)}
function tickRally(c,dt){
 const axis=Number(keys.right)-Number(keys.left)
 c.paddle=clamp(c.paddle+axis*dt*308,96,354)
 if(c.rebound){
  c.rebound=Math.max(0,c.rebound-dt)
  if(!c.rebound){
   if(c.hits===c.goal){finishActivity();return}
   c.side=-c.side;c.elapsed=0
  }
  return
 }
 c.elapsed+=dt
 if(c.elapsed<rallyTime(c))return
 if(Math.abs(c.paddle-rallyAim(c))<=54){
  c.hits++;c.rebound=.42;react('cheer');tone(440+70*c.hits)
 }else{
  c.elapsed=0;tone(220);notice('Follow the dotted line with your paddle.',1.6)
 }
}
function drawRally(c){
 box(25,107,400,230,'#122742fa',21)
 text(tr('Ping Pong Club'),170,141,22,cream,245)
 text(c.hits+' / '+c.goal,360,141,21,'#a1e8db',85)
 box(57,156,336,162,'#a1e8db',10);box(61,160,328,154,'#1c666f',7)
 line(225,160,225,313,'#81c1ba',2)
 line(60,223,390,223,'#ccede9',4)
 for(let u=62;u<391;u+=9)line(u,225,u,234,'#91c1bb',2)
 const goal=rallyAim(c),t=c.rebound?c.rebound/.42:Math.min(1,c.elapsed/rallyTime(c))
 for(let k=0;k<=12;k++)oval(225+(goal-225)*k/12,170+10*k,2,2,'#fdedb398')
 const ball=225+(goal-225)*t,h=170+120*t
 oval(ball,h,12,4,'#0d344455')
 const by=h-15*Math.abs(Math.sin(2*Math.PI*t))
 oval(ball,by,11,11,'#ffac49');oval(ball-3,by-3,3,3,'#fff6d4')
 box(c.paddle-50,299,100,12,Math.abs(c.paddle-goal)<=54?'#99ffce':'#ff96bd',6)
}
function drawPhrase(c){
 box(23,124,404,195,'#122742fa',22)
 text(tr('Say hello'),225,164,24,cream,330)
 text('Nǐ hǎo, wǒ lái le!',225,200,23,'#a1e8db')
 for(let j=0;j<3;j++){
  const u=104+j*121,ok=j<c.hits
  box(u-53,222,106,71,ok?'#a1e8db':'#304b67',12)
  text(ok?phraseParts[j]:String(j+1),u,267,ok?31:23,ok?'#112743':'#c1d6dc')
 }
}
function drawBow(source){
 const c=challenge
 if(c?.kind!=='archery'||c.shot||c.rebound||c.hold!==null||paused())return
 c.hold=source;c.elapsed=c.power=0
}
function releaseBow(source,cancel=false){
 const c=challenge
 if(c?.kind!=='archery'||c.hold!==source)return
 c.hold=null
 if(cancel||paused()){c.power=0;return}
 c.shot={end:137+248*c.power,t:0};tone(318,.025)
}
function onTarget(c){return Math.abs((c.shot?.end??137+248*c.power)-c.target)<=29-3*c.id}
function tickBow(c,dt){
 if(c.rebound){
  c.rebound-=dt
  if(c.rebound<=0)finishActivity()
 }else if(c.shot){
  c.shot.t=Math.min(1,c.shot.t+dt/.5)
  if(c.shot.t===1){
   if(onTarget(c)){tone(698);react('cheer');c.rebound=.56}
   else{
    notice(c.shot.end<c.target?'A little more power!':'A little less power!',1.6)
    c.shot=null;c.power=0;tone(220)
   }
  }
 }else if(c.hold!==null){
  c.elapsed+=dt
  c.power=1-Math.abs(1-(c.elapsed/(1.45-.12*c.id))%2)
 }
}
function drawRange(c){
 box(25,110,400,219,'#122742fa',21)
 text(tr('Archery Field'),162,145,22,cream,240)
 text((c.id+1)+' / 3',360,145,21,'#a1e8db',96)
 const u=c.target,ok=onTarget(c),t=c.shot?.t||0,end=c.shot?.end??137+248*c.power
 const col=ok?'#9fffd9':'#ffacc6'
 for(const d of [-1,1])line(u,255,u+19*d,287,'#dc925b',5)
 for(let j=0;j<4;j++)oval(u,251,32-j*8,32-j*8,['#fff0d8','#4388c4','#e95d75','#ffdb63'][j])
 const pull=c.shot?0:c.power*21
 g.strokeStyle='#ffce81';g.lineWidth=6;g.beginPath();g.arc(49,251,49,-1.1,1.1);g.stroke()
 for(const d of [-1,1])line(71,251+d*43,66-pull,251,cream,2)
 for(let i=1;i<13;i++){
  const v=i/13
  oval(96+(end-96)*v,251-250*v*(1-v),2,2,col)
 }
 oval(end,251,8,8,'#122742');oval(end,251,6,6,col)
 if(ok)text('✓',u,206,26,col)
 g.save();g.translate(96+(end-96)*t,251-250*t*(1-t))
 if(c.shot)g.rotate(Math.atan2(250*(2*t-1),end-96))
 line(-37-pull,0,-4,0,'#fff2db',3)
 for(const d of [-1,1])line(-10,d*5,0,0,'#ffb44f',3)
 g.restore()
 box(63,299,324,10,'#48607a',5)
 const q=(u-137)/248,r=(29-3*c.id)/248
 box(63+324*(q-r),299,648*r,10,'#91efca',5)
 oval(63+324*c.power,304,7,10,cream)
}
