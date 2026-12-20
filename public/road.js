// The world runs from the market at sunrise to the stage at night.
const W=5520,F=458,saveKey='ponorRoad1'
const places=[
 ['Banana Chip Market','8 AM','Feed Monkey','Collect five bags. Jump onto the moving stalls and over carts.','Snacks packed! Pick up the backing track for the fanmeet.'],
 ['Karaoke Club','10 AM','Get the music','Collect three notes and the tape. Sing four beats at the mic.','Bint’s already singing along! Head to the ping pong club.'],
 ['Ping Pong Club','11 AM','Open the shutters','Open the shutters and play three rallies.','The shutters are open. Time to pick up your stage outfit.'],
 ['Denim & Make-up','NOON','Get dressed','Find jeans, a bow, a bag and lipstick. Jump over moving racks.','You’re ready! Ask for directions at the language school.'],
 ['Chinese Class','1 PM','Say hello','Collect the characters and build a sentence.','你好，我来了！'],
 ['Archery Field','2 PM','Lower the bridge','Shoot three targets to lower the bridge.','The bridge is down. The film crew is still shooting.'],
 ['Police Film Set','3 PM','Cross the set','Cross on green. The 35s chase starts after the second light.','That’s a wrap! Take the quiet path past the temple.'],
 ['Temple Garden','4 PM','Help the chick','Stop on the pink lotus for 2 seconds to meditate.','Head to the photo call. The press are waiting!'],
 ['Photo Call','6 PM','Strike a pose','Follow four pose cues on the stars. Jump over the flashes.','Photos done! Head backstage.'],
 ['The Fanmeet','8 PM','Power the stage','Light three switches and find the stage pass. Bint is waiting!','There’s Bint! Walk over to sing with her.']
]
const palettes=[['#69cdd5','#fff0be'],['#6b9edd','#ffcee2'],['#72c1d5','#f1ffe1'],['#69c5dd','#ffe8ce'],['#89c9e9','#ffdbbd'],['#60bcbc','#fce8bf'],['#6683b7','#ffbe97'],['#ae6f93','#ffd391'],['#39416f','#f1939b'],['#16244c','#784e86']]
// Coordinates are local to each street. Items are taken in story order.
// Gold rings belong to Ponor. Pink rings turn green within Monkey’s reach.
const lotusX=208,meditationSeconds=2
const tasks=[
 [[247,417,'chip'],[1170,322,'chip'],[2330,224,'chip'],[3550,300,'chip'],[4850,227,'chip']],
 [[610,318,'♪'],[1750,226,'♪'],[2980,314,'♪'],[4220,170,'tape',1],[5080,F,'karaoke']],
 [[580,238,'switch',1],[1470,F,'rally'],[2550,F,'rally'],[3750,F,'rally'],[4860,188,'switch',1]],
 [[490,320,'jeans'],[1900,208,'bow'],[3150,181,'bag'],[4770,184,'lip']],
 [[620,320,'你'],[1660,418,'好'],[2720,222,'我'],[3750,320,'来'],[4800,418,'了'],[5320,F,'phrase']],
 [[810,F,'archery'],[2650,F,'archery'],[4610,F,'archery']],
 [[550,F,'beam'],[1710,F,'beam'],[3020,F,'beam'],[4380,F,'beam'],[5130,F,'slate']],
 [[lotusX,F,'lotus'],[970,370,'stone'],[1200,320,'stone'],[1430,360,'stone'],[2650,207,'chick'],[4060,326,'stone'],[4840,314,'nest']],
 [[670,F,'pose'],[1950,F,'pose'],[3330,F,'pose'],[4680,F,'pose']],
 [[565,230,'switch',1],[2050,175,'switch',1],[3310,310,'pass'],[4450,165,'switch',1]]
]
// Platform [centre, height, width, horizontal travel]. Moving ledges carry riders.
const levels=[
 [[1170,365,190,42],[1550,358,150],[2130,360,198],[2330,268,178,32],[2920,349,180],[3360,365,130],[3550,342,171,50],[4060,362,146],[4270,263,146],[4660,360,192],[4850,271,180,44]],
 [[610,360,162],[1080,364,175],[1550,357,198],[1750,268,164,35],[2350,368,165],[2550,271,163],[2980,358,177,50],[3520,358,163],[4000,355,195],[4220,267,178,36],[4610,355,124]],
 [[580,354,200],[870,271,121],[2040,357,172,39],[2220,259,143],[3100,356,143],[3290,262,169,36],[4140,357,130],[4650,353,165],[4860,262,174,44]],
 [[490,363,180],[1010,350,147],[1200,266,125],[1700,350,138],[1900,251,143,36],[2590,358,158],[2940,350,171],[3150,225,165,60],[3860,340,170,30],[4130,254,170],[4560,350,170],[4770,227,174,45]],
 [[620,362,164],[1060,356,126],[1660,304,164],[2110,348,160],[2510,352,178],[2720,263,172],[3200,354,190,54],[3750,362,145],[4210,353,154],[4800,308,144]],
 [[810,357,238],[1300,348,152],[1530,259,169,47],[2430,350,155],[2650,266,210,44],[3470,350,165],[3670,249,151,40],[4410,353,145],[4610,257,213,61]],
 [[1050,355,150],[1370,334,127,39],[2080,355,165],[2440,317,160,37],[2700,350,168],[3490,350,146],[3870,292,177,50],[4790,358,123]],
 [[970,370,130],[1200,320,133],[1430,360,137],[2010,349,162],[2440,357,156],[2650,250,175],[3370,358,168],[3580,258,160],[3850,375,132],[4060,326,157,27],[4280,361,151],[4840,358,188]],
 [[1150,351,170,37],[1590,288,185],[2440,353,162],[2640,246,155,45],[3830,359,166],[4040,275,183],[5120,360,133]],
 [[565,353,198],[1160,357,175,42],[1820,362,145],[2050,260,197,50],[2600,353,162],[2810,253,170,40],[3310,353,169],[3890,357,175],[4230,350,150],[4450,251,178,53],[4870,356,157],[5180,376,680]]
]
const traps=[
 [726,1820,2660,3190,3850,4480,5140],
 [885,1310,2100,2770,3260,3750,4530],
 [950,1190,1840,2260,2840,3140,3460,4100,4430,5150],
 [835,1410,2230,2720,3510,4090,5080],
 [940,1340,2020,2320,3010,3440,4050,4480,5130],
 [440,1140,1740,2120,3050,3400,3860,4200,5050],
 [902,1340,2060,2490,2780,3360,3700,4010,4700],
 [676,1800,2200,3020,3470,4580,5150],
 [350,1080,1450,2280,2790,3010,3670,4080,4350,5090],
 [875,1340,1620,2350,2680,3050,3600,4010,4740]
]
const heartPos=[[4270,219],[2550,225],[3290,217],[1200,224],[3200,310],[3670,207],[3870,250],[3580,214],[2640,204],[2810,211]]
const chargers=[[1500,3990],[1150,3650],[1030,3980],[1130,3840],[2890],[3270],[3580],[3200],[3910],[5280]]
const stageStart=W-680
const contacts=new Set()
// The boutique's moving walkways only carry Ponor while her feet are on them.
const runways=[[620,1250,51],[2030,2720,-40],[3360,3990,61],[4930,5380,-42]]
const poseIcons=['←','→','↑','♥']
const chaseSeconds=35
let challenge=null,drainClock=0,deadline=0,poseHold=0
let retakeReason='',lastChaseSecond=0
const currentID=()=>tasks[index].findIndex((o,i)=>!ready(i))
const isStone=o=>o?.[2]==='stone'
const platformX=([cx,,w,range=0],t=time)=>cx+range*Math.sin(t*1.57+cx)
function targetPos(o){
 if(o[2]==='archery')return o[0]
 const ledge=levels[index].find(p=>p[0]===o[0])
 return ledge?platformX(ledge):o[0]
}
function hazard(i,tx){
 const t=time*(1.35+i*.08)+tx
 const dx=[37,20,19,38,14,32,30,0,31,26][i]*Math.sin(t)
 const rise=[0,30,51,0,22,60,0,15,49,64][i]*Math.abs(Math.sin(t*1.7))
 return [tx+dx,(i===3?422:430)-rise]
}
const chargeY=i=>i===9?332:416
let x,y,vy,face,jumps,energy,done,hearts,shields,pack,session,trailX,trailY,flight,iframe,stamp,chapter
let stopped=-1,note='',until=0,flash=0,step=0,clean=true,prev=0,running=false
const keys={left:false,right:false},held={},moments=[],sparkles=[]
const base=()=>index*W,local=()=>x-base(),full=()=>done===(1<<tasks[index].length)-1
const ready=i=>Boolean(done&(1<<i)),clock=()=>places[index][1]
function resetInput(){if(challenge?.kind==='archery'&&challenge.hold!==null){challenge.hold=null;challenge.power=0}keys.left=keys.right=false;for(const k in held)delete held[k];$('left').classList.remove('on');$('right').classList.remove('on')}
function readSave(){try{return JSON.parse(localStorage.getItem(saveKey))}catch{return null}}
function save(){
 try{localStorage.setItem(saveKey,JSON.stringify({moments}))}catch{}
}
let reconnectUntil=0
function showCall(reconnecting=false){
 $('brand').hidden=true
 $('line').hidden=false
 putText($('lineText'),reconnecting?'Reconnecting…':'Bint · On call')
 $('line').classList[reconnecting?'add':'remove']('reconnect')
}
function hangUp(){
 $('brand').hidden=false
 $('line').hidden=true
}
function enter(i,walking=false){
 index=i;done=0;stillTime=0;pack=0;challenge=null;poseHold=deadline=drainClock=0;updatePad();stamp=0;flight=null;iframe=0;clean=true;flash=0
 stopped=-1;contacts.clear()
 if(walking||!moments[i]){moments[i]={energy:Math.max(60,energy||100),hearts:hearts||0,shields:shields||0};save()}
 ;({energy=100,hearts=0,shields=0}=moments[i])
 resetReactions();greetOnArrival();chapter=time;notice(objective(),2)
}
function spawn(i,retry=false){
 playMusic()
 $('panel').classList.remove('ending')
 $('souvenir').hidden=true;$('tip').hidden=false
 resetInput();mode='walk';sparkles.length=0;face=1;x=i*W+83;y=F;vy=jumps=0;trailX=x-43;trailY=y
 document.querySelector('main').classList.add('playing')
 $('ring').hidden=true
 reconnectUntil=retry?time+1.5:0
 showCall(retry)
 // Every new market run starts with no hearts or shields, even after practice.
 if(i===0&&!retry)moments[0]={energy:100,hearts:0,shields:0}
 enter(i)
 if(i===0&&!retry){
  energy=20
  notice('Hold → to grab a bag of chips. Monkey will plug in your power bank.',3)
 }
 $('panel').hidden=true;$('pad').hidden=false;putText($('jump'),'Jump');putText($('send'),'Monkey');tone(440)
}
function notice(s,life=2.4){
 note=s;until=time+life;putText($('tip'),s)
}
function objective(){
 const o=nextTask(),j=currentID()
 if(challenge)return activityHint()
 if(!o&&index===9&&local()>stageStart-300&&y>376)return 'Jump onto the stage to meet Bint.'
 if(!o)return ['{0}  →',places[index][4]]
 if(index===0&&!done)return 'Hold → to grab a bag of chips. Monkey will plug in your power bank.'
 if(index===0&&[2,4].includes(j)&&local()>o[0]-420)return 'Jump from the lower stall to the higher one.'
 if(index===1&&j===3)return 'Climb under the tape. Tap Monkey when the ring turns green.'
 if(o[2]==='rally')return 'Step up to the table and return the ball.'
 if(o[2]==='switch'||o[2]==='target')return 'Jump closer. Tap Monkey when the ring turns green.'
 if(index===3&&j===1)return 'Jeans on! Jump up to grab the bow.'
 if(index===3)return 'The arrows move you. Jump over the pink belts.'
 if(o[2]==='phrase')return 'Go to the board to build your greeting.'
 if(o[2]==='archery')return 'Walk to the bow stand to take a shot.'
 if(index===4)return ['Find {0} in order.  你好，我来了！',o[2]]
 if(deadline)return j===4?'Run to the clapperboard!':'Cross on green and run to the clapperboard.'
 if(index===7&&isStone(o))return 'Land on each glowing stone.'
 if(index===7&&j===4)return 'Jump over the bell and find the lost chick.'
 if(index===7&&j===6)return 'Take the chick up to the nest on the right.'
 if(index===8)return ['Face left on the star and let go.','Face right on the star and let go.','Jump on the star for an action shot.','Stand on the star and tap Monkey.'][j]
 if(index===9&&j===2)return 'Grab your stage pass on the ledge.'
 return places[index][3]
}
function hints(){
 if(atLotus()){
  putText($('tip'),stillTime?'Breathe in… and out.':'Release the arrows to meditate.')
  return
 }
 if(time<until)return
 const a=nextTask()
 if(!challenge&&a&&!['target','beam'].includes(a[2])&&targetPos(a)<local()-48)putText($('tip'),['← Go back for {0}.',names[a[2]]])
 else putText($('tip'),objective())
}
const names={phrase:'the classroom',archery:'the bow stand',lotus:'the pink lotus',chip:'the chips',jeans:'the jeans',lip:'the lipstick',chick:'the chick',nest:'the nest',switch:'the switch',target:'the target',tape:'the tape',beam:'the crossing',pose:'the star',你:'你',好:'好',我:'我',来:'来',了:'了','♪':'♪',karaoke:'the mic',rally:'the table',bow:'the bow',bag:'the bag',slate:'the clapperboard',stone:'the stone',pass:'the pass'}
function nextTask(){return tasks[index].find((o,i)=>!ready(i))}
function pop(ax,ay,c){
 for(let i=0;i<12;i++)sparkles.push({x:ax,y:ay,vx:Math.cos(i*2.4)*95,vy:Math.sin(i*2.4)*84-69,l:.7,c})
}
function complete(i){
 if(i!==currentID()||i<0)return
 done|=1<<i;until=0;poseHold=0
 if(index===7&&i===0){
  stillTime=0;lastActivity=time
  tone(528,.035);notice(objective(),2.5);return
 }
 taskReaction(i);tone(658);pop(x,y-60,'#ffedac')

 if(index===0&&i===0){
  energy=100;drainClock=0
  notice('Fully charged! Pick up four more bags.',2.4)
 }
 if(index===6&&i===1)startChase()
 if(full()){deadline=0;notice(objective(),3)}
}
function hasJeans(){return index>3||index===3&&ready(0)}
function hop(){
 if(challenge){playCue(0);return}
 if(reconnectUntil||mode!=='walk'||jumps>=2)return
 // Preserve the remaining rise on quick double taps. A late tap arrests the fall.
 vy=jumps===1&&vy<0 ? -Math.hypot(534,vy) : -534
 jumps++;tone(jumps===1?360:520)
}
function range(o){
 return Math.abs(targetPos(o)-local())<(o[2]==='target'?45:85)&&y-o[1]<168&&y-o[1]>-30
}
function send(){
 if(challenge){playCue(1);return}
 if(mode!=='walk'||flight||reconnectUntil)return
 const i=currentID(),o=nextTask()
 if(index===8&&i===3&&Math.abs(o[0]-local())<56&&y===F){
  complete(i);return
 }
 if(!o?.[3]||!range(o)){notice(o?.[3]?'Move closer or climb higher. Look for the green ring.':objective(),1.35);return}
 flight={x:base()+targetPos(o),y:o[1],start:time,sx:trailX,sy:trailY,i}
 tone(520)
}
function startChase(){
 deadline=time+chaseSeconds
 lastChaseSecond=chaseSeconds
 notice(['Checkpoint! Reach the clapperboard in {0} seconds.',chaseSeconds],3)
}
function pauseForRetake(reason){
 if(retakeReason)return
 retakeReason=reason
 resetInput()
 const flat=reason==='battery'
 putText($('retakeTitle'),flat?'Battery empty':'Time’s up!')
 putText($('retakeText'),flat?'The call dropped at 0%. Monkey will recharge your phone so you can restart Level 7 with 100%.':['You cleared the first two lights. Try again from the second light with {0} seconds on the clock.',chaseSeconds])
 putText($('retakeRun'),flat?'Restart Level 7':'Retry chase')
 $('retake').showModal()
 tone(flat?160:245,.04)
}
function retryFilmSet(){
 if(!retakeReason)return
 const flat=retakeReason==='battery'
 retakeReason=''
 $('retake').close()
 resetInput()
 if(flat){reconnectNow();return}
 // Restore the two cleared lights only. Never duplicate hearts or power banks.
 done=3;stopped=-1;face=1;contacts.clear();sparkles.length=0
 x=base()+tasks[6][1][0]+10;y=trailY=F;trailX=x-45;vy=jumps=0
 flash=iframe=0
 startChase()
}
$('retakeRun').onclick=retryFilmSet
$('retake').oncancel=e=>{e.preventDefault();retryFilmSet()}
function reconnect(){
 if(index===6){pauseForRetake('battery');return}
 reconnectNow()
}
function reconnectNow(){
 moments[index].energy=100;spawn(index,true);notice('Call dropped! Monkey plugs you in. Calling Bint back…',1.5)
}
function hurt(){
 if(iframe>0)return
 iframe=1.4;flash=.22;clean=false;tone(145)
 if(shields){react('cheer');shields--;notice('Shield used! −25 Karma. Battery protected.',1.3);return}
 energy=Math.max(0,energy-20);react('panic');notice('Bad Karma! Battery −20%.',1.2)
 if(energy===0)reconnect()
}
function red(i){return (time+i*1.92)%3.5<1.7}
function beamX(i){return tasks[6][i][0]+38*Math.sin(time*2+i)}
function handleObjective(u,dt){
 const j=currentID(),o=nextTask()
 if(!o||o[3])return
 const [ax,ay,t]=o,d=Math.abs(local()-targetPos(o))
 if(t==='beam'){
  // The light swings across a fixed crossing. Wait at its near edge for green.
  if(local()>=ax-25&&red(j)){
   x=base()+ax-25
   if(stopped!==j){stopped=j;hurt();if(!reconnectUntil&&!retakeReason)notice('Red light! Wait for green.',.8)}
  }else if(local()>=ax)complete(j)
 }else if(t==='lotus'){
  const resting=atLotus()&&!keys.left&&!keys.right
  stillTime=resting?stillTime+dt:0
  if(stillTime>=meditationSeconds)complete(j)
 }else if(t==='stone'){
  if(d<62&&Math.abs(y-ay)<1&&vy===0)complete(j)
 }else if(['rally','karaoke','phrase','archery'].includes(t)){
  if(d<50&&(t==='archery'||y===F))beginActivity(t,j)
 }else if(t==='pose'){
  if(d<56&&j===2&&y<=F-80&&vy<0){complete(j);return}
  const facing=j===0?face<0:face>0
  poseHold=j<2&&d<56&&y===F&&!u&&facing?poseHold+dt:0
  if(poseHold>=.8)complete(j)
 }else if(d<40&&Math.abs(y-42-ay)<47)complete(j)
}
function tickRoad(dt){
 if(retakeReason)return
 if(reconnectUntil){
  if(time<reconnectUntil)return
  reconnectUntil=0;showCall();until=0
 }
 if(index!==0||done){
  drainClock+=dt
  if(drainClock>=2){
   drainClock-=2
   if(--energy<=0){reconnect();return}
  }
 }
 if(challenge){tickCue(dt);return}
 if(deadline){
  if(time>=deadline){pauseForRetake('timeout');return}
  const left=Math.ceil(deadline-time)
  if(left!==lastChaseSecond){
   lastChaseSecond=left
   if(left===5)notice('5 seconds left!',1.35)
   if(left===5||left<=3)tone(720,.03)
  }
 }
 const u=Number(keys.right)-Number(keys.left)
 if(u||vy||flight)lastActivity=time
 if(u)face=u
 const oy=y
 // Track a moving ledge before applying walk input.
 if(!vy)for(const p of levels[index]){
  if(p[3]&&oy===p[1]&&Math.abs(local()-platformX(p,time-dt))<=p[2]/2+6){
   x+=platformX(p)-platformX(p,time-dt);break
  }
 }
 const a=nextTask()
 let edge=index===9?W-95:W
 if(a)edge=Math.min(edge,a[0]+(a[2]==='lotus'||a[2]==='slate'?0:a[2]==='stone'?48:['phrase','rally','karaoke'].includes(a[2])?32:80))
 if(index===9&&local()>=stageStart-8&&y>376)edge=stageStart-8
 const belt=index===3&&oy===F&&vy===0?runways.find(([lo,hi])=>local()>=lo&&local()<hi):null
 x=base()+clamp(local()+(u*164+(belt?.[2]||0))*dt,42,edge)
 if(local()>=edge-.001&&index!==9&&full()){
  family.checkpoint(index+1,hearts,shields,0)
  enter(index+1,true)
  x=base()+42;y=F;vy=jumps=0;trailX=x-45;trailY=F;tone(820);return
 }
 if(index===9&&full()&&local()>W-195&&y===376){
  x=base()+W-192;trailX=x-56;y=trailY=376;startDuet();return
 }
 vy+=1140*dt;y+=vy*dt
 if(y<188){y=188;vy=0}
 let ground=F
 for(const p of levels[index]){
  const [,py,w]=p
  if(Math.abs(local()-platformX(p))<=w/2+6&&oy<=py+.5&&y>=py&&vy>=0)ground=Math.min(ground,py)
 }
 if(y>=ground){y=ground;vy=0;jumps=0}
 else if(vy>0&&!jumps)jumps=1
 if(u&&!(index===7&&!ready(0)&&local()===lotusX))step+=dt*13
 if(flight){
  const t=clamp((time-flight.start)/.48,0,1)
  trailX=flight.sx+(flight.x-flight.sx)*t;trailY=flight.sy+(flight.y+22-flight.sy)*t-65*Math.sin(t*Math.PI)
  if(t>=1){complete(flight.i);flight=null}
 }else{
  trailX+=(x-47*face-trailX)*Math.min(1,8*dt)
  trailY+=(y-trailY)*Math.min(1,9*dt)
 }
 iframe=Math.max(0,iframe-dt);flash=Math.max(0,flash-dt)
 handleObjective(u,dt)
 if(reconnectUntil||challenge||retakeReason)return
 const [hx,hy]=heartPos[index]
 if(!stamp&&Math.hypot(local()-hx,y-44-hy)<49){
  stamp=1;react('cheer');hearts++;shields++;notice('+75 Good Karma! Your shield is ready.',1.4);tone(980);pop(x,y-45,'#ffdb7c')
 }
 chargers[index].forEach((px,j)=>{
  if(!(pack&(1<<j))&&Math.hypot(local()-px,y-43-chargeY(index))<45){
   pack|=1<<j;react('cheer');tone(710)
   if(energy<100){
    energy=Math.min(100,energy+25);drainClock=0
    notice(['Power bank connected · {0}% charge',energy],1.15)
   }
  }
 })
 for(const tx of traps[index]){
  if(Math.abs(tx-local())>110){contacts.delete(tx);continue}
  const [a,b]=hazard(index,tx)
  if(Math.abs(local()-a)<(index===3?31:26)&&y>b-(index===3?25:12)&&y-80<b+16){
   if(!contacts.has(tx)){contacts.add(tx);hurt()}
   break
  }
 }
 if(!reconnectUntil)hints()
}
const tune=[392,440,523,659,587,523,440,494,587,784]
function startDuet(){
 hangUp();mode='duet';beginActivity('duet',0)
}
function cueTime(){
 const c=challenge
 return c.kind==='duet'?[1.75,1.6,1.45,1.4,1.55,1.35,1.25,1.45,1.28,1.25][c.hits]:1.6-.10*c.hits
}
function playCue(side){
 const c=challenge
 if(!c||!['duet','karaoke'].includes(c.kind)||c.rebound||time<c.lock)return
 const diff=c.elapsed-cueTime()
 if(Math.abs(diff)>.235){
  c.lock=time+.26
  notice(diff<0?'A little early. Watch the circle.':'Almost! Try the next one.',.68);return
 }
 if(c.kind==='duet'&&side!==singerOrder[c.hits]){
  c.elapsed=0;notice(['Your turn, {0}!',singerNames[singerOrder[c.hits]]],1);return
 }
 tone(tune[c.hits]);react('cheer');c.hits++;c.rebound=.24
 notice(['{0} / {1}  ✓',c.hits,c.goal],.48)
}
function tickCue(dt){
 const c=challenge
 if(time>=until)putText($('tip'),activityHint())
 if(c.kind==='rally')return tickRally(c,dt)
 if(c.kind==='archery')return tickBow(c,dt)
 if(c.rebound){
  c.rebound=Math.max(0,c.rebound-dt)
  if(!c.rebound){
   c.elapsed=0
   if(c.hits===c.goal)finishActivity()
  }
 }else if(c.kind!=='phrase'){
  c.elapsed+=dt
  if(c.elapsed>cueTime()+.44){c.elapsed=0;tone(310,.025);notice('Almost! Try the next one.',.8)}
 }
}
function ending(){
 hangUp();family.checkpoint(10,hearts,shields,energy)
 saveFinish()
 mode='end';$('panel').classList.add('ending');chapter=time
 putText($('jump'),'Jump');putText($('send'),'Monkey');$('pad').hidden=true
 putText($('label'),['10 STOPS · {0} GOLD HEARTS · {1}%',hearts,energy])
 putText($('title'),'“You can hang up now.”')
 putText($('copy'),'“Why?” Ponor asks. Bint takes her hand. “Because I’m right here.” Thongs go wild.')
 $('photo').hidden=true;putText($('go'),'Play again');$('go').onclick=()=>family.ask()
 $('tip').hidden=true;$('souvenir').hidden=false
}
function city(cam,i){
 const sky=g.createLinearGradient(0,0,0,F)
 const mix=clamp((cam+450-i*W)/430,0,1)
 function colour(a,b){return 'rgb('+[1,3,5].map(k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-mix)+parseInt(b.slice(k,k+2),16)*mix)).join(',')+')'}
 for(let j=0;j<2;j++)sky.addColorStop(j,colour(palettes[Math.max(0,i-1)][j],palettes[i][j]))
 box(0,0,450,540,sky)
 const night=i>7
 oval(350,126,52,52,'#fff7df33');oval(350,126,34,34,night?'#ffefdd':'#ffebb6')
 if(night)for(let k=0;k<15;k++)oval(((k*117-cam*.06)%490+490)%490,86+67*(1+Math.sin(k*83)),1.6,1.6,'#fff9d2a8')
 for(let k=0;k<5;k++){
  const a=k*172-(cam*.12+time*7)%172,b=116+43*Math.sin(k*7)
  for(let j=0;j<3;j++)oval(a+j*24,b-8*(j%2),27,12+j,'#ffffff40')
 }
 for(let k=0;k<12;k++){
  const a=k*51-cam*.23%51,b=205+37*Math.sin((k+Math.floor(cam*.23/51))*4)
  box(a,b,47,175,night?'#302e56':'#50778d55',4)
  for(let j=0;j<12;j++)box(a+7+j%3*13,b+11+18*Math.floor(j/3),7,9,j%2?'#ffffcf70':'#33557c35')
 }
 box(0,315,450,143,night?'#35406d':'#419baf')
 for(let k=0;k<39;k++){
  const a=(k*113+50000-cam*.43)%510-53,b=324+k*31%119
  line(a,b,a+13+9*Math.sin(k+time),b,'#ffebbd80',2)
 }
 for(let k=0;k<6;k++){
  const a=k*106-cam*.66%106
  line(a,432,a,377,'#294a60',5)
  line(a,382,a+106,382,'#294a60',5);line(a,406,a+106,406,'#294a60',3)
 }
}
// The chalk examples stay behind the route.
function classroom(a,k){
 const cx=a+[162,277,171][k],cy=[273,264,307][k]
 const [word,pinyin]=[['你好','nǐ hǎo'],['谢谢','xiè xie'],['再见','zài jiàn']][k]
 box(a,183,383,245,'#17504c',8)
 box(a+6,189,371,227,'#b57450',6)
 box(a+10,193,363,216,'#ffd39d',4)
 box(a+15,198,353,206,'#184647',3)
 box(a+21,203,341,196,'#205655',2)
 // Keep the last lesson between the upper platform and Ponor’s head.
 g.save()
 if(k===2){g.translate(cx,cy);g.scale(.82,.82);g.translate(-cx,-cy)}
 for(let j=0;j<2;j++){
  const px=cx+(j-.5)*80
  box(px-37,cy-37,74,74,'#a6e4cc55',3)
  box(px-35.5,cy-35.5,71,71,'#1d5051',2)
  g.save();g.setLineDash([4,4])
  line(px-34,cy,px+34,cy,'#b9ffdb55',1)
  line(px,cy-34,px,cy+34,'#b9ffdb55',1)
  g.restore()
  g.save();g.fillStyle=k===0&&index===4&&ready(j)?'#ffd478':'#fff9db';g.textAlign='center';g.textBaseline='middle'
  g.font='600 54px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif'
  g.fillText(word[j],px,cy+2);g.restore()
 }
 g.restore()
 text(pinyin,cx,cy+(k===2?52:63),21,'#abf4dc')
 line(a+5,408,a+377,408,'#e7a66c',7)
 box(a+30,400,26,5,'#ffe8a3',2);box(a+62,400,17,5,'#ffbbcb',2)
 box(a+312,392,38,13,'#b26b51',3);box(a+312,399,38,6,'#623f41',1)
}
// Silhouettes are backlit in rows. Each fan has a fixed pose and a separate wave cycle.
const quietMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
function thongs(top,bottom,scroll=0){
 const t=quietMotion?0:time
 g.save();g.beginPath();g.rect(0,top,450,bottom-top);g.clip()
 const sky=g.createLinearGradient(0,top,0,bottom)
 sky.addColorStop(0,'#bc7499');sky.addColorStop(.5,'#72598b');sky.addColorStop(1,'#241e48')
 box(0,top,450,bottom-top,sky)
 const scale=Math.min(1.15,(bottom-top)/102)
 for(const [row,colour,stepSize,dy,size] of [[0,'#693d6a',20,39,.68],[1,'#392b55',29,55,.91],[2,'#101932',41,79,1.2]]){
  const space=stepSize*scale,offset=scroll*(.52+row*.1)+row*19
  for(let j=Math.floor(offset/space)-1;j*space-offset<475;j++){
   const seed=19*j+row*7+13,phase=seed*1.741
   const wave=Math.sin(t*3-j*.35-row*.5),bob=.5*Math.sin(phase+t*2.8)+wave
   const x=j*space-offset+Math.cos(phase)*2
   const y=top+(dy+5*Math.cos(seed)+bob*2)*scale
   g.save();g.translate(x,y);g.scale(size*scale,size*scale)
   const side=Math.cos(phase)>0?1:-1
   function arm(d,stick){
    const elbow=d*(16+wave*2),hand=d*(21+wave*7),lift=-13+4*bob
    line(d*8,15,elbow,7,colour,5.8)
    line(elbow,7,hand,lift,colour,5)
    if(stick){
     const lean=wave*.37+d*.18
     const col=(Math.floor(j/4)+row)%2?'#ff8db9':'#79eaff'
     const bright=quietMotion ? .85:.56+.44*Math.cos(t*3-j*.35-row*.5)
     g.save();g.translate(hand,lift);g.rotate(lean)
     line(0,4,0,-8,'#202440',3.4)
     g.globalAlpha=.12+.2*bright
     line(0,-7,0,-21,col,10)
     g.globalAlpha=.4+.6*bright
     line(0,-7,0,-21,col,4.7)
     g.globalAlpha=bright*.85
     line(0,-8,0,-20,'#fff9ff',1.6)
     g.restore()
    }else{
     line(hand-1,lift,hand-2,lift-5,colour,1.7)
     line(hand+1,lift,hand+2,lift-5,colour,1.7)
    }
    oval(hand,lift,3.4,4,colour)
   }
   if(Math.abs(seed)%5!==1)arm(side,Math.abs(seed)%4!==1)
   if(Math.abs(seed)%5===2)arm(-side,false)
   line(0,5,0,15,colour,8)
   oval(0,0,8.3,9.6,colour)
   if(j%4===0)oval(-5,-8,4.8,5,colour)
   else if(j%3===0)oval(-side*6,5,4.8,11,colour)
   g.fillStyle=colour;g.beginPath();g.moveTo(-17,48);g.lineTo(-14,20)
   g.quadraticCurveTo(-13,12,0,11);g.quadraticCurveTo(13,12,14,20);g.lineTo(17,48);g.fill()
   g.restore()
  }
 }
 g.restore()
}
function concert(finale){
 const floor=finale?193:362
 const backdrop=g.createLinearGradient(0,0,0,floor)
 backdrop.addColorStop(0,'#131f43');backdrop.addColorStop(.55,'#473862');backdrop.addColorStop(1,'#ca7199')
 box(0,0,450,540,'#101932');box(0,0,450,floor,backdrop)
 const t=quietMotion?0:time,rail=finale?17:82
 for(let j=0;j<15;j++){
  const a=j*32-9,b=floor-35-38*Math.cos(j*27)**2
  box(a,b,29,floor-b,'#33245680',2)
  for(let n=0;n<6;n++)box(a+5+n%3*8,b+7+Math.floor(n/3)*11,4,6,(j+n)%3?'#ffddbb66':'#adf4ff55')
 }
 for(const u of [34,140,310,416]){
  const lean=(225-u)*.4+Math.sin(t+u)*18
  g.fillStyle=u<225?'#8dfffc29':'#ffbbda38'
  g.beginPath();g.moveTo(u-9,rail);g.lineTo(u+9,rail);g.lineTo(u+lean+87,floor);g.lineTo(u+lean-87,floor);g.fill()
  box(u-12,rail-15,24,16,'#101c37',4);oval(u,rail,11,3,'#fff1be')
 }
 for(let j=0;j<12;j++){
  const x=14+(j*137)%430,y=rail+16+(j*59)%(floor-rail-31)
  text('✦',x,y,9+(j%3)*3,j%2?'#a4f7ea':'#ffe6bd')
 }
 box(0,floor-9,450,20,'#493452')
 line(0,floor,450,floor,'#ffe4b4',5)
 for(let u=10;u<450;u+=19)oval(u,floor+7,2,2,'#ffbaab')
 if(finale){
  girl(180,floor,ponorFace,'#8fd9ef',1);girl(270,floor,bint,'#f594a7',-1)
  monkey(364,floor-34,.78,time-chapter<1.5?'cheer':'')
  text('♥',225,65,32,'#ffaccd')
 }else{
  girl(180,floor,ponorFace,'#8fd9ef');girl(270,floor,bint,'#f594a7')
  monkey(89,floor-32,.74,time<moodEnd?'cheer':'')
  drawCue()
  box(0,490,450,50,'#1c3046');text(tr('♫    Ponor’s surprise duet    ♫'),225,522,20)
  topBar()
 }
 thongs(floor+11,finale?310:490)
}
// The temple entrance is a single landmark. Only the mat is interactive.
let stillTime=0
const atLotus=()=>index===7&&!ready(0)&&Math.abs(local()-lotusX)<=36&&y===F
// A stationary Thai-style Buddha in the earth-touching posture. Cache the
// gilding and robe detail once so scrolling only needs a single draw call.
let shrineArt
function buddhaStatue(cx){
 if(!shrineArt)shrineArt=drawShrine()
 g.drawImage(shrineArt,cx-124,130,248,306)
}
function drawShrine(){
 const sprite=document.createElement('canvas')
 sprite.width=992;sprite.height=1224
 const ctx=sprite.getContext('2d')
 ctx.scale(4,4);ctx.translate(124,0)
 ctx.lineCap='round';ctx.lineJoin='round'
 const bronze='#84401a',shadow='#a85818',saffron='#cd791b',honey='#f5ac30',gold='#ffda69',gleam='#fff1aa'
 function form(d,fill,stroke=bronze,w=.85){
  const path=new Path2D(d)
  if(fill){ctx.fillStyle=fill;ctx.fill(path)}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke(path)}
 }
 function stroke(d,c,w){form(d,null,c,w)}
 function glaze(x,y,x2,y2,...tones){
  const gr=ctx.createLinearGradient(x,y,x2,y2)
  tones.forEach((v,i)=>gr.addColorStop(i/(tones.length-1),v))
  return gr
 }
 const gilt=(x,r)=>glaze(x,0,r,0,shadow,honey,gleam,gold,honey,saffron,shadow)
 function ellipse(x,y,rx,ry,c){
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI)
  ctx.fillStyle=c;ctx.fill()
 }
 function band(y,r,h,c){
  ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(-r,y,2*r,h,Math.min(3,h/2));ctx.fill()
 }
 // A soft nimbus, kept away from the call bubble.
 const glow=ctx.createRadialGradient(0,68,16,0,68,71)
 glow.addColorStop(0,'#fff5b9ed');glow.addColorStop(.75,'#ffe9a965');glow.addColorStop(1,'#ffe09200')
 ellipse(0,68,71,71,glow)
 ctx.strokeStyle='#fff3c3';ctx.lineWidth=1.4
 ctx.beginPath();ctx.arc(0,68,53,0,Math.PI*2);ctx.stroke()
 // The plinth has red lacquer recesses and two layers of lotus petals.
 band(289,114,12,'#713341')
 band(282,110,9,gilt(-110,110));band(281,111,2,gleam)
 band(264,98,17,'#883434')
 band(262,103,6,gilt(-103,103))
 band(253,96,11,'#ae5823');band(250,100,6,gilt(-100,100))
 for(let i=-7;i<=7;i++){
  ctx.save();ctx.translate(i*13,250);ctx.scale(1,-.59)
  form('M0 0 Q-12 -5 0 -20 Q12 -5 0 0Z',gilt(-6,6))
  ctx.restore()
 }
 band(228,97,22,'#8d4620')
 for(let i=-6;i<=6;i++){
  ctx.save();ctx.translate(i*14.5,249);ctx.rotate(i*.049)
  form('M0 0 C-11 -2 -9 -10 0 -22 C9 -10 11 -2 0 0Z',gilt(-8,8))
  stroke('M0 -3 Q-5 -8 0 -16',saffron,1.2)
  ctx.restore()
 }
 band(218,94,6,bronze);band(221,101,8,gilt(-101,101));band(221,100,1.6,gleam)
 band(246,101,5,gilt(-101,101))
 // Folded legs, with the upper foot resting on the opposite thigh.
 form('M-37 166 C-56 175 -95 169 -96 195 C-98 220 -57 223 -16 222 L50 222 Q93 222 96 201 C102 174 64 180 36 165Z',glaze(0,170,0,222,shadow,gold,honey,saffron,bronze))
 form('M83 182 Q58 171 38 171 L-19 187 Q-45 194 -75 184 Q-63 208 -9 208 Q37 211 83 182Z',gilt(-74,80))
 form('M-81 182 C-52 166 -24 201 28 197 C42 196 48 180 67 183 Q60 194 41 207 Q-6 233 -68 210',glaze(0,182,0,219,gold,honey,saffron,shadow),shadow)
 form('M-24 214 C20 219 48 194 76 182 C97 178 105 203 80 213 C54 224 -3 224 -24 214Z',glaze(0,185,0,221,gleam,honey,saffron,shadow))
 form('M-12 192 Q7 192 17 184 L31 183 Q42 179 50 182 Q46 188 29 190 L12 199 Q-7 202 -12 192Z',glaze(0,180,0,201,saffron,gleam,honey,shadow))
 stroke('M-35 207 Q-9 216 14 205 M37 215 Q69 217 86 201',gold,1.3)
 // Sloping shoulders and diagonal folds of the robe.
 form('M-10 76 Q-8 90 -21 94 L-41 102 L-35 135 Q-27 155 -33 171 Q0 187 34 171 L36 108 L18 94 Q8 89 11 76Z',gilt(-42,38))
 form('M-27 98 Q-8 92 -11 80 L12 79 Q7 95 26 97 Q3 100 -1 107 Q-16 99 -27 98Z',glaze(0,83,0,106,shadow,honey,gold),null)
 stroke('M-7 87 Q0 91 8 87 M-9 91 Q0 95 10 91',saffron,1.1)
 form('M12 87 Q19 94 33 96 Q49 98 50 116 L46 154 L37 177 Q-1 188 -36 172 L-32 148 Q4 126 12 87Z',glaze(-29,119,43,157,shadow,saffron,honey,'#e39922',saffron,shadow))
 form('M14 89 L25 95 Q16 132 -31 155 L-32 148 Q1 126 14 89Z',glaze(-15,128,25,98,honey,gleam,honey))
 stroke('M26 102 Q20 132 -29 159 M29 121 Q17 145 -28 165 M23 144 Q4 160 -20 170',shadow,1.35)
 stroke('M25 111 Q14 139 -28 157 M23 136 Q12 151 -27 164',gold,1.2)
 form('M23 95 Q30 107 23 140 L21 158 L27 164 L32 159 L37 164 Q33 138 39 105Z',gilt(21,39))
 // Left hand rests palm up in the lap.
 form('M36 101 Q55 99 53 146 Q56 161 40 172 L6 180 L2 169 Q31 156 34 146 Q32 127 36 101Z',gilt(29,55))
 form('M49 149 C46 159 20 163 8 166 Q-3 164 -9 169 L-23 169 Q-14 183 11 178 L39 174 Q55 170 53 149',glaze(0,152,2,180,saffron,gold,honey,shadow),shadow)
 stroke('M-15 173 Q-4 175 6 172 M-6 169 L3 167',shadow,1.2)
 // The right hand follows the knee down, fingers pointing to the earth.
 form('M-27 97 Q-49 97 -49 119 L-49 151 C-51 162 -63 177 -64 186 Q-68 195 -65 209 Q-63 216 -60 216 Q-55 222 -50 216 Q-46 216 -46 202 L-44 192 Q-48 192 -50 199 Q-51 181 -34 159 Q-28 149 -29 136 Q-34 119 -27 109',glaze(-61,132,-31,140,shadow,honey,gleam,gold,honey,saffron))
 stroke('M-61 197 Q-62 208 -59 215 M-56 198 L-55 217 M-51 200 L-51 214',shadow,1.1)
 stroke('M-43 111 Q-46 128 -44 148 Q-47 161 -55 174',gleam,2)
 // Thai flame finial, curled hair and long earlobes.
 form('M0 39 C-12 29 -1 22 -3 14 Q-2 17 0 21 Q3 13 0 6 C13 23 1 24 6 29 Q6 36 0 39Z',gilt(-6,6))
 ellipse(0,40,10,8,bronze)
 form('M-18 62 Q-22 37 0 37 Q22 37 18 63Z',glaze(-19,0,19,0,'#6e351f','#ad6520','#d4922a','#914414','#642d19'))
 for(let j=0;j<6;j++){
  const n=[1,2,3,4,4,4][j]
  for(let i=-n;i<=n;i++){
   const a=3.9*i,b=34+j*3.85+Math.abs(i)*1.05
   ellipse(a,b,2.25,2.4,'#955015');ellipse(a-.55,b-.85,1.28,1.21,'#e3a340')
  }
 }
 for(const d of [-1,1]){
  ctx.save();ctx.scale(d,1)
  form('M14 61 Q24 51 21 64 Q19 68 18 81 Q17 87 14 85 L14 74Z',gilt(14,22))
  stroke('M19 61 Q16 67 17 76',shadow,1)
  ctx.restore()
 }
 form('M-16 58 Q-8 50 0 53 Q9 50 16 58 Q16 73 9 80 Q0 89 -9 80 Q-16 73 -16 58Z',glaze(-16,0,16,0,'#c78120','#ffdc78','#ffdf7b','#f9c154','#cd801b'))
 for(const d of [-1,1]){
  ctx.save();ctx.scale(d,1)
  stroke('M1 62 Q6 59 13 62',bronze,1.35)
  stroke('M3 66 Q8 67.8 12 65','#642f20',1.5)
  stroke('M5 69 L9 68',gleam,.95)
  ctx.restore()
 }
 form('M1 62 L3 72 L0 73 L-3 72Z','#e59b2d',null)
 stroke('M0 64 L-1 71',gleam,1.3)
 stroke('M-4.5 75 Q0 77.6 4.5 75','#974721',1.25)
 stroke('M-2 78 L2 78',gleam,1)
 return sprite
}
function templeItem(item,u,v,scale=1){
 g.save();g.translate(u,v);g.scale(scale,scale)
 if(item==='bell'){
  oval(0,10,4,4,'#974f3b')
  oval(0,-12,4,4,'#bb682c')
  g.fillStyle='#e49a32';g.fill(new Path2D('M-14 8 Q-10 3 -10 -3 C-10 -15 10 -15 10 -3 Q10 3 14 8Z'))
  box(-14,6,28,4,'#aa522e',2);line(-4,-6,-6,2,'#ffe187',3)
 }else if(item==='chick'){
  for(const d of [-1,1])line(4*d,8,6*d,14,'#ef9152',3)
  oval(-2,4,12,9,'#ffd055');oval(3,-5,10,10,'#ffe274')
  oval(-9,4,6,4,'#f4a444');oval(6,-7,2,2,ink);oval(13,-3,4,2.5,'#f88846')
 }else{
  oval(0,2,17,9,'#9f603c')
  for(const d of [-1,1])oval(d*6,-3,5,7,'#ffebc4')
  for(let j=0;j<3;j++)box(-17+j*3,1+j*4,34-j*6,4,j%2?'#b47541':'#edb168',2)
 }
 g.restore()
}
function lotusMat(a){
 oval(a,F,54,12,'#7e4761')
 oval(a,F-2,52,11,'#ffc2d1');oval(a,F-2,47,8,'#a74765')
 if(!stillTime){
  g.save();g.translate(a,F-12)
  for(const d of [-2,2,-1,1,0]){
   g.save();g.rotate(.59*d)
   g.fillStyle=d===0?'#fff0c3':Math.abs(d)===1?'#ffabc4':'#eb6d99'
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-14,-9,0,-26)
   g.quadraticCurveTo(14,-9,0,0);g.fill();g.restore()
  }
  g.restore()
 }
}
function seatedPonor(u){
 g.save();g.translate(u,F-4);g.scale(.82,.82)
 oval(0,2,34,5,'#49284766')
 const breath=quietMotion?0:1.6*Math.cos(stillTime*Math.PI)
 // Keep the same cropped face and bow the player chose.
 g.save();g.translate(0,23+breath)
 g.beginPath();g.rect(-38,-120,76,91);g.clip();girl(0,0,ponorFace,'#8fd9ef');hairBow()
 g.restore()
 for(const d of [-1,1]){
  line(d*9,-9,d*26,-7,'#436da7',14)
  line(d*26,-7,-d*9,-1,'#507dbb',11)
  line(d*25,-7,d*6,-12,'#efb697',6)
 }
 oval(0,-12,9,3,'#ffcfac')
 g.restore()
}
// Landmarks are separated by smaller scenes along the river.
function street(a,i,k){
 g.save();g.translate(a,0)
 const tint=scenes[i][2],light=scenes[i][3],t=quietMotion?0:time
 if(k===1||k===6){
  if(i===7)garden(0,k)
  else{
   const high=i>7?160:193
   for(let j=0;j<8;j++){
    const x=12+j*55,b=high+46*Math.sin(j*Math.PI/7)
    if(j<7)line(x,b,x+55,high+46*Math.sin((j+1)*Math.PI/7),'#30455388',2)
    line(x,b,x,b+14,'#3c526888',2);oval(x,b+16,5,7,j%2?'#ffdfa6':'#ffe0e7')
   }
   for(let d of [12,397])line(d,high,d,427,'#355473',6)
   for(let j=0;j<4;j++)box(135,359+j*12,137,10,j===3?'#804948':'#c67850',4)
   for(let d of [145,262])line(d,402,d,426,'#47455c',6)
  }
 }else if(k===3||k===7){
  marketWalk(2,t)
  if(k===3){
   line(80,420,80,228,'#30526a',8)
   oval(80,227,37,37,'#30526a');oval(80,227,31,31,'#fff1d4')
   for(let j=0;j<12;j++)oval(80+26*Math.sin(j*.524),227-26*Math.cos(j*.524),1.7,1.7,ink)
   const hour=[8,10,11,12,13,14,15,16,18,20][i]
   line(80,227,80+16*Math.sin(hour*.524),227-16*Math.cos(hour*.524),ink,4)
   line(80,227,80,205,ink,3)
  }
 }else if(k===4||k===9){
  for(const x of [58,260,319]){
   line(x,426,x,292,'#744856',12)
   for(let v=0;v<5;v++)oval(x+35*Math.sin(v*4),292+34*Math.cos(v*4),35,38,i===7?'#f29da9':v%2?'#317c79':'#458e81')
   box(x-28,389,56,38,'#cc7958',6);box(x-31,384,62,9,'#f7b784',4)
  }
 }else if(k===8){
  // A passing commuter train, with illuminated windows after sunset.
  const night=i>=8
  line(-30,353,435,353,'#41586b',7)
  g.save();g.beginPath();g.rect(-29,241,463,108);g.clip()
  g.translate(quietMotion?0:170*Math.sin(.45*t),0)
  for(let n=-1;n<4;n++){
   const x=n*176
   box(x,269,173,76,night?'#384965':'#f7e3ca',13)
   box(x,320,173,9,tint,3)
   for(let j=0;j<4;j++)box(x+10+j*41,282,30,27,night?'#ffdeb3':'#57778b',5)
  }
  g.restore()
  for(const x of [0,370])box(x,357,18,68,'#455969',3)
 }else{
  for(let j=0;j<3;j++){
   const x=25+j*129
   const h=256+24*Math.sin(k+j*4)
   box(x,h,102,426-h,'#30415a',7)
   box(x+6,h+6,90,420-h,j===1?light:tint,6)
   const icon=[['🍌','☀','🍌'],['♪','♫','♪'],['★','🏓','★'],['✦','🎀','✦'],['你','好','！'],['★','⚑','★'],['★','🎬','★'],['✦','🪷','✦'],['✦','📷','✦'],['♥','PNB','♥']][i][j]
   text(icon,x+51,h+55,32,'#243651',80)
   for(let n=0;n<3;n++)box(x+17,h+71+n*11,65-n*12,5,'#14274055',2)
  }
 }
 g.restore()
}
function obstacle(i,a,b){
 oval(a,F,24,4,'#13203344')
 const r='#C43C55',p='#FFCCD1',d='#172E48'
 if(i===0){
  for(const x of [-14,14]){oval(a+x,b+18,8,8,d);oval(a+x,b+18,3,3,p)}
  box(a-23,b-10,46,23,r,5);box(a-17,b-22,31,14,'#fcba64',3)
  line(a+23,b+3,a+30,b-17,d,4);line(a+30,b-17,a+39,b-17,d,4)
  text('!',a,b+7,17)
 }else if(i===3){
  for(const x of [-25,25]){line(a+x,b-32,a+x,b+26,d,4);oval(a+x,b+27,6,6,d)}
  line(a-28,b-31,a+28,b-31,r,6)
  for(const x of [-11,10]){
   line(a+x,b-30,a+x,b-20,d,3);box(a+x-11,b-19,22,37,x<0?r:'#ed6f7b',6)
   line(a+x-6,b-16,a+x,b-11,p,3);line(a+x+6,b-16,a+x,b-11,p,3)
  }
 }else{
  oval(a,b,25,25,r);oval(a,b,21,21,'#fff1dc')
  if(i===2){oval(a,b,16,16,'#f49437');oval(a-6,b-6,5,4,'#ffdda2')}
  else if(i===7)templeItem('bell',a,b)
  else if(i===8){
   box(a-14,b-7,28,18,d,4);oval(a,b+2,7,7,'#90dcd9');oval(a,b+2,4,4,d)
   text('✦',a+9,b-5,20,'#f08532')
  }else text(i===5?'🚧':scenes[i][0],a,b+9,23,ink)
 }
}
function drawTask(o,j,dx){
 const [_,b,t,remote]=o,a=targetPos(o)+dx
 if(a>520||a< -70)return
 const current=currentID()===j
 if(!current)return
 if(t==='lotus')lotusMat(a)
 else if(t==='beam'){
  const col=red(j)?'#ff5473':'#72ffc2',foot=beamX(j)+dx
  g.fillStyle=col+'59';g.beginPath();g.moveTo(a,166);g.lineTo(foot-43,F);g.lineTo(foot+43,F);g.fill()
  box(a-21,131,42,41,'#162b46',10);oval(a,151,15,15,col)
  text(red(j)?'×':'✓',a,158,21,ink);line(a,175,a,F,col,2)
  box(a-27,F-7,54,8,col,4)
 }else if(t==='pose'){
  oval(a,F-3,56,10,'#ffd3dd');text('★',a,F+1,31,'#cc3664')
  box(a-49,210,98,52,'#202d4a',10);text('📷  '+poseIcons[j],a,244,26)
  box(a-45,254,90*clamp(poseHold/.8,0,1),5,'#ff96b8')
 }else if(['rally','karaoke','phrase','archery'].includes(t)){
  box(a-46,F-7,92,9,'#9befde',3)
  box(a-45,260,90,68,'#182f48',15);text(({rally:'🏓',karaoke:'🎤',phrase:'字',archery:'🏹'})[t],a,304,38)
  text('▼',a,346,17,'#fff3c6')
 }else if(t==='stone'){
  oval(a,b-4,48,7,'#a3f8db');text('▼',a,b-24,27,'#fff6ca')
 }else{
  const active=remote&&range(o)
  oval(a,b,28,28,remote?(active?'#51ffc5':'#ff76aa'):'#ffe5a9')
  oval(a,b,23,23,'#182f48')
  if(t==='chip')g.drawImage(bananaChipArt().bag,a-13,b-16,26,32)
  else if(index===7)templeItem(t,a,b)
  else text(({tape:'📼',switch:'⚡',lip:'💄',jeans:'👖',target:'🎯',bow:'🎀',bag:'👜',slate:'🎬',pass:'🎟️'})[t]||t,a,b+9,25)
  if(index===4){
   const other=b>400?255:416
   oval(a,other,27,27,'#c6dfe0');oval(a,other,23,23,'#365369')
   text('好见你我来'[j],a,other+9,25,'#c6dfe0')
  }
 }
}
function drawCue(){
 const c=challenge
 if(c.kind==='rally')return drawRally(c)
 if(c.kind==='archery'){g.save();g.translate(0,-22);drawRange(c);g.restore();return}
 if(c.kind==='phrase')return drawPhrase(c)
 const duet=c.kind==='duet',ok=c.rebound>0
 const turn=singerOrder[Math.max(0,c.hits-Number(ok))]
 const delta=ok?0:c.elapsed-cueTime()
 const hit=ok||Math.abs(delta)<=.235
 const ring=duet?singerColours[turn]:'#ff98ba'
 const y=duet?178:230
 box(25,y-90,400,137,'#11243ffa',21)
 const title=duet?singerNames[turn]:'Karaoke Club'
 text(tr(title),175,y-51,25,duet?ring:cream,258)
 text(c.hits+' / '+c.goal,359,y-51,21,'#b5f2dd',95)
 line(59,y,391,y,'#d4bbdc',3);oval(126,y,36,36,ring)
 oval(126,y,30,30,hit?'#237367':'#3b3856')
 text(ok?'✓':'♪',ok?126:126-delta*148,y+10,35,hit?'#fff':'#fff4c3')
}
function venue(i,dx){
 for(let slot=0;slot<11;slot++){
  let a=dx+slot*500+40
  const k=slot===0?0:slot===5?1:slot===9?2:-1
  if(a< -440||a>475)continue
  if(i===9&&slot<9){
   if(slot%2===0){
    // Flight cases and a lighting truss in the loading bay.
    for(const xx of [a+62,a+300]){
     for(const side of [0,25])line(xx+side,189,xx+side,426,'#617893',4)
     for(let j=0;j<8;j++)line(xx+25*(j%2),189+j*29,xx+25*(1-j%2),218+j*29,'#7c93b2',2)
    }
    line(a+62,189,a+325,189,'#8da5be',6)
    for(const xx of [a+155,a+246]){
     box(xx-17,190,34,29,'#1b2239',6);oval(xx,217,13,5,'#fee3aa')
     box(xx-43,348,90,73,'#18293e',5);box(xx-40,352,84,65,'#536789',4)
     box(xx-36,356,76,56,'#2c3659',3);text('✦',xx,393,23,'#bce2ef')
    }
   }else street(a,i,slot)
   continue
  }
  if(i!==9&&(k<0||(k>0&&![0,2,4,7,8].includes(i)))){
   street(a,i,slot);continue
  }
  const b=246+42*Math.sin(i+k*5)
  if(i===4){
   classroom(a,k);lanterns(a)
  }else if(i===7){
   garden(a,k)
   if(k===0)buddhaStatue(dx+lotusX)
   else{
    for(let h=0;h<5;h++)box(a+104+h*21,406-h*35,235-h*42,38,'#b96249',4)
    line(a+220,270,a+220,154,'#985738',7);oval(a+220,150,7,11,'#ffe79c')
    for(let h=0;h<3;h++){line(a+96+h*29,330-h*36,a+340-h*29,330-h*36,'#ffd980',7)}
   }
  }else if(i===9){
   for(let h=0;h<3;h++){
    let u=a+170*h+(quietMotion?0:13*Math.sin(time*1.5+h+k))
    g.fillStyle=index===9&&ready([0,1,3][h])?(h%2?'#76eaff48':'#ff95ca50'):'#fff5c320';g.beginPath();g.moveTo(u,75);g.lineTo(u-140,460);g.lineTo(u+140,460);g.fill()
    box(u-12,70,24,16,'#392944',4);oval(u,86,12,4,'#fff5bf')
   }
  }else drawVenue(i,a,b,k)
  if(i!==9){
   const post=a+423
   line(post,425,post,173,'#243d54',7);box(post-12,148,24,32,'#29445c',7);box(post-8,152,16,21,'#ffedae',5)
   oval(post,162,30,30,'#ffffcc25')
   for(let h=0;h<5;h++)oval(post-48+h*20,420-9*Math.sin(h),28,24,h%2?'#2e7671':'#255761')
  }
 }
}
function tileRoad(cam){
 const c=Math.floor((cam+225)/W)
 city(cam,c)
 const start=Math.floor(cam/W),end=Math.min(9,Math.floor((cam+450)/W))
 for(let i=start;i<=end;i++)venue(i,i*W-cam)
 if(end===9&&cam+450>=9*W+stageStart){
  const edge=Math.max(0,9*W+stageStart-cam)
  g.save();g.beginPath();g.rect(edge,0,450,540);g.clip()
  thongs(372,F,cam-9*W);g.restore()
 }
 box(0,F,450,82,'#2c4056');box(0,F,450,9,'#ffdda9')
 for(let j=0;j<10;j++){const a=j*72-cam%72;line(a,470,a-34,540,'#53617a',3);box(a,480,33,4,'#ffdb8d',2)}
 for(let i=start;i<=end;i++){
  const dx=i*W-cam
  if(i===3)for(const [lo,hi,speed] of runways){
   const w=hi-lo,xx=dx+lo
   if(xx>450||xx+w<0)continue
   box(xx,F,w,30,'#142942',7);box(xx+3,F+3,w-6,24,speed>0?'#24756d':'#884368',5)
   const d=Math.sign(speed)
   for(let h=20+((quietMotion?0:time*speed)%52+52)%52;h<w-10;h+=52){
    for(const k of [-1,1])line(xx+h-6*d,F+15+k*6,xx+h+3*d,F+15,cream,3)
   }
  }
  if(i===5)bridge(dx+3910)
  if(i===7)for(const [from,w] of [[839,720],[3730,664]]){
   box(dx+from,F,w,32,'#327c92')
   for(let k=0;k<10;k++)line(dx+from+12+k*61,F+14+5*Math.sin(k),dx+from+38+k*61,F+14+5*Math.sin(k),'#98e5da',3)
  }
  for(const p of levels[i]){
   const [,py,w,travel]=p,a=platformX(p)+dx-w/2
   if(a>467||a+w< -10)continue
   const stone=i===7&&[970,1200,1430,3850,4060,4280].includes(p[0])
   box(a,py,w,22,stone?'#405665':'#273550',8)
   box(a,py,w,9,stone?'#9fbabc':travel?'#a8f1de':'#ffe0a4',6)
   if(i===1)lightKeys(a,py,w)
   else if(i===0&&travel){
    for(let j=0;j<10;j++)box(a+j*w/10,py+6,w/10,17,j%2?'#ff9577':'#ffefc4',6)
   }else if(travel)text('‹   ›',a+w/2,py+19,15,'#a8f1de')
   else for(let j=16;j<w;j+=28)oval(a+j,py+15,2,2,'#c6a5a1')
  }
  for(const tx of traps[i]){
   const [a,b]=hazard(i,tx)
   if(a+dx> -56&&a+dx<506)obstacle(i,dx+a,b)
  }
  if(i!==index)continue
  if(i===7&&full())nestReunion(dx+4840)
  if(i===8)for(let j=0;j<4;j++)if(ready(j)&&Math.abs(tasks[i][j][0]+dx-225)<300)snapPrint(dx+tasks[i][j][0])
  if(!challenge&&!full())drawTask(nextTask(),currentID(),dx)
  const [hx,hy]=heartPos[i]
  if(!stamp){oval(dx+hx,hy,21,21,'#65355a');text('♥',dx+hx,hy+9,26,'#ffcf5d')}
  chargers[i].forEach((u,j)=>{
   if(pack&(1<<j))return
   const px=u+dx,py=chargeY(i)
   box(px-15,py-20,30,39,'#133850',6);box(px-7,py-23,14,4,cream)
   box(px-11,py-14,22,28,'#88fabb',3);text('ϟ',px,py+7,21,ink)
  })
  if(i<9){
   const a=dx+W-64
   line(a,F,a,330,'#684354',6);box(a-38,300,76,42,full()?'#146757':'#843957',8);text(full()?'→':'🔒',a,328,21)
  }
 }
}
function routeLabel(){
 const id=tasks[index].findIndex((o,i)=>!ready(i)),a=tasks[index][id]
 box(0,490,450,50,'#1c3046')
 const score=index*1000+hearts*50+shields*25
 box(288,497,156,36,'#314a61',13)
 text(score.toLocaleString('en-GB')+' '+tr('Karma'),366,522,19,'#aff7e7',144)
 if(challenge){text(tr(activityTitle()),144,522,21,cream,265);return}
 if(atLotus()){
  if(!stillTime)text(tr('Release the arrows'),144,522,19,cream,269)
  else{
   text(tr('Meditating…'),144,515,18,'#a6f5db',267)
   box(46,524,196,6,'#486177',3)
   box(46,524,196*stillTime/meditationSeconds,6,'#a6f5db',3)
  }
  return
 }
 if(!a){
  text(tr(index===9?'Bint is waiting':places[index+1][0])+'   →',144,522,20,cream,274)
  return
 }
 const offset=targetPos(a)-local()
 const dist=Math.ceil(Math.abs(offset)/20)
 const label=tr(names[a[2]]).replace(/^./,m=>m.toUpperCase())
 const direction=dist===0?'':offset<0?'left':'right'
 const active=a[3]&&range(a)
 const signal=a[2]==='beam'&&dist<=12
 const hint=flight?'Monkey is on it!':active?'Tap Monkey now':signal?(red(id)?'STOP':'GO'):label
 const colour=signal&&red(id)?'#ffb8c3':active||signal?'#82ffcc':cream
 text((hint===label?label:tr(hint))+(!active&&!flight?'   ·   '+dist+' '+tr('m')+'  '+tr(direction):''),144,522,20,colour,274)
}
function topBar(){
 box(0,0,450,70,'#142942f5')
 text((index+1)+'/10  '+tr(places[index][0]),130,27,20,cream,242)
 if(deadline){
  const left=Math.max(0,deadline-time)
  const colour=left<=5?'#ff97ae':left<=10?'#ffdb91':'#a1e8db'
  box(257,4,91,31,colour,10)
  text(Math.ceil(left)+'s',302,28,24,'#10263e',80)
  box(9,61,227,3,'#46607a',1.5)
  if(left>0)box(9,61,227*left/chaseSeconds,3,colour,1.5)
 }else text(tr(clock()),303,27,18,'#ffcfac',91)
 box(358,7,74,26,cream,5);box(431,15,5,10,cream)
 box(362,11,66*energy/100,18,energy>30?'#82e1b5':'#ff7186',2);text(energy+'%',395,26,17,ink)
 text(full()?tr('Ready  ✓'):tr(deadline?'Chase':index===7&&!ready(0)?'Meditate':places[index][2])+'   '+tasks[index].filter((o,i)=>ready(i)).length+'/'+tasks[index].length,127,55,19,'#ffe5b7',234)
 text((index>1||index===1&&full()?'📼  ':'')+'♥ '+hearts+'   '+tr('Shield')+' '+shields,343,55,18,'#ffcbdd',186)
 box(0,66,450,4,'#59758b');box(0,66,450*x/(W*10),4,'#ffb8ce')
}
// Reserve room for longer dialogue and larger type without stretching Monkey.
let swingScale=.91
function fitSwing(){
 if(mode==='home' && screen.clientWidth)
   swingScale=clamp(($('panel').offsetTop-10)*450/screen.clientWidth/253,.48,.91)
}
if(typeof ResizeObserver!=='undefined'){
 const observer=new ResizeObserver(fitSwing)
 observer.observe($('panel'))
 observer.observe(screen)
}
function renderRoad(){
 if(mode==='home'){sky();g.save();g.translate(225-228*swingScale,0);g.scale(swingScale,swingScale);swing();g.restore();return}
 if(mode==='end'||mode==='duet'){concert(mode==='end');return}
 const cam=clamp(x-147,0,W*10-450)
 tileRoad(cam)
 const onStage=index===9&&local()>=stageStart
 const scale=index===9?1:.82
 if(index===9&&full())girl(base()+W-85-cam,376,bint,'#f594a7')
 const walk=keys.left!==keys.right&&!(index===7&&!ready(0)&&local()===lotusX)
 const aiming=challenge?.kind==='archery'
 const u=x-cam,v=aiming?F:y-(!onStage&&walk&&vy===0?Math.abs(Math.sin(step))*5:0)
 if(stillTime)seatedPonor(u)
 else if(iframe<.1||Math.floor(time*10)%2){
  g.save();g.translate(u,v);g.scale(face*scale,scale);girl(0,0,ponorFace,'#8fd9ef')
  if(hasJeans()&&index!==9){
   for(const d of [-1,1])line(10*d,-25,11*d+(walk?Math.sin(step)*d*6:0),-6,'#3d659e',13)
  }
  if(index>=3&&index<9&&(index>3||ready(1)))hairBow()
  g.restore()
 }
 monkey(aiming?u-50:trailX-cam,(aiming?F:trailY)-29-(walk?Math.abs(Math.sin(step*.84))*8:0),.66,stillTime?'calm':monkeyMood())
 if(index===3&&ready(2)){line(u-16,v-37,u-26,v-23,'#ffd888',3);box(u-38,v-25,23,17,'#f681a6',4);oval(u-26,v-19,2,2,cream)}
 if(index===7&&ready(4)&&!full())templeItem('chick',u-38,v-52,.8)
 for(const p of sparkles)oval(p.x-cam,p.y,3,4,p.c)
 if(flash>0&&!quietMotion)box(0,0,450,540,'#ed40552d')
 topBar()
 routeLabel()
 if(challenge){drawCue();return}
 if(time<replyEnd&&(v<=240||trailY<=195||!canSpeak(cam)))replyEnd=0
 if(time<replyEnd&&!reconnectUntil){
  box(16,79,418,46,'#12384bf5',23)
  g.save();g.beginPath();g.arc(41,102,18,0,Math.PI*2);g.clip()
  if(bint.naturalWidth)g.drawImage(bint,22,18,428,428,23,84,36,36)
  g.restore()
  g.save();g.font='bold 19px system-ui, sans-serif';g.fillStyle='#e1ffef';g.textAlign='left'
  g.fillText(tr(bintReply),70,109,350);g.restore()
 }
}
// Older saves also contain a stop and player. Only recover unlocked practice
// checkpoints. A new page always opens with Bint calling at the market.
const unlocked=readSave()?.moments
if(Array.isArray(unlocked))moments.push(...unlocked.slice(0,places.length))
$('go').onclick=()=>family.ask()
function action(){hop()}
function bindAction(el,fn){
 el.onpointerdown=e=>{
  e.preventDefault()
  if(challenge?.kind==='archery'){
   el.setPointerCapture(e.pointerId);drawBow(e.pointerId)
  }else fn(e)
 }
 el.onpointerup=e=>releaseBow(e.pointerId)
 el.onpointercancel=el.onlostpointercapture=e=>releaseBow(e.pointerId,true)
 el.onclick=e=>{if(e.detail===0&&challenge?.kind!=='archery')fn(e)}
}
bindAction($('jump'),action)
bindAction($('send'),send)
bindAction(screen,e=>{
 if(challenge?.kind==='duet'){
  const rect=screen.getBoundingClientRect()
  playCue(Number(e.clientX>rect.left+rect.width/2))
 }else action()
})
for(const k of ['left','right']){
 const b=$(k)
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held[e.pointerId]=k;keys[k]=true;b.classList.add('on')}
 b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{if(held[e.pointerId]===k){keys[k]=false;delete held[e.pointerId];b.classList.remove('on')}}
}
function paused(){return !!retakeReason||$('keepsake').open||localeUI.open()||$('join').open||$('board').open||$('editor').open||document.hidden||$('guide').open||$('atlas').open}
window.onkeydown=e=>{
 if(paused()||!['walk','duet'].includes(mode))return
 if(['Space','ArrowUp','ArrowLeft','ArrowRight','KeyM'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 if(challenge?.kind==='phrase'&&/^Digit[123]$/.test(e.code)){wordChoice(Number(e.code.slice(-1))-1);return}
 if(challenge?.kind==='archery'&&['Space','KeyM','ArrowUp'].includes(e.code)){drawBow(e.code);return}
 if(e.code==='ArrowLeft')keys.left=true
 if(e.code==='ArrowRight')keys.right=true
 if(['Space','ArrowUp'].includes(e.code))action()
 if(e.code==='KeyM')send()
}
window.onkeyup=e=>{releaseBow(e.code);if(e.code==='ArrowLeft')keys.left=false;if(e.code==='ArrowRight')keys.right=false}
window.onblur=resetInput;document.onvisibilitychange=resetInput
$('help').onclick=()=>{
 resetInput()
 const i=mode==='end'?0:index
 const playing=mode==='walk'
 const duet=mode==='duet'
 let task=playing||duet?objective():places[i][3]
 putText($('mission'),duet?'Final duet':['Stop {0} · {1}',i+1,places[i][0]])
 putText($('task'),challenge?activityHint():task)
 $('guide').querySelectorAll('details').forEach(d=>d.open=false)
 $('guide').showModal()
 $('guide').scrollTop=0
}
$('map').onclick=()=>{
 resetInput()
 const current=index
 $('route').replaceChildren()
 places.forEach(([name],i)=>{
  const b=document.createElement('button')
  b.disabled=!!i&&!moments[i]
  const n=document.createElement('span')
  n.textContent=i+1
  b.append(n,document.createTextNode(tr(name)))
  if(i===current){b.className='here';b.setAttribute('aria-current','step')}
  b.onclick=()=>{
   if(i && family.player && mode!=='end'){
    if(i===index){$('atlas').close();return}
    if(!window.confirm(tr('Switch to practice? This ends your ranked run. Your previous scores will stay on the board.')))return
   }
   $('atlas').close()
   if(!i)return family.ask()
   family.practice();spawn(i);notice(['Practice · {0}',places[i][3]],3)
  }
  $('route').append(b)
 })
 putText($('pin'),mode==='home'?'Your journey':['{0} · {1}',places[index][0],clock()])
 $('trail').replaceChildren()
 for(let i=0;i<10;i++){
  const dot=document.createElement('span')
  dot.textContent=i===9?'♥':i+1
  if(moments[i])dot.className='past'
  if(current===i)dot.className='now'
  $('trail').append(dot)
 }
 putText($('bag'),mode==='home'?'Stay on the line until you join Bint and Thongs at the fanmeet.':[tr('In your bag'),tr('Power bank'), tr('Phone')+' '+energy+'%',index>0||full()?'banana chips':'',index>1||index===1&&full()?'backing track':'',hasJeans()?'jeans':'',index===9&&ready(2)?'Stage pass':''].filter(Boolean).map(tr).join(' · '))
 putText($('note'),'Refreshing the page restarts at Level 1. Enter a nickname at the market to rank. Unlocked stops stay available for practice.')
 $('atlas').showModal();$('atlas').scrollTop=0
}
for(const d of ['guide','atlas'])$(d).querySelector('button').onclick=()=>$(d).close()

let music=0
function frame(now){
 let dt=Math.min(.05,(now-prev)/1000);prev=now
 if(!paused()){
  while(dt>.000001){
   const h=Math.min(1/120,dt);dt-=h;time+=h
   if(mode==='walk')tickRoad(h)
   else if(mode==='duet')tickCue(h)
   if(retakeReason)break
   if(mode==='end'&&time-chapter>.35)$('panel').hidden=false
   for(let k=sparkles.length-1;k>=0;k--){
    const p=sparkles[k];p.x+=p.vx*h;p.y+=p.vy*h;p.vy+=213*h;p.l-=h;if(p.l<=0)sparkles.splice(k,1)
   }
  }

  if(mode==='end'&&time>music&&time-chapter<3){music=time+.29;tone(tune[Math.floor((time-chapter)/.29)%8],.04)}
  renderRoad()
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
