// The world runs from the market at sunrise to the stage at night.
const W=1560,F=458,saveKey='ponorRoad1'
const places=[
 ['Banana Chip Market','8 AM','Feed Monkey','Get three bags of banana chips. Hold → to walk and tap Jump to climb.','Snacks packed! Pick up the backing track for the fanmeet.'],
 ['Karaoke Club','10 AM','Get the music','Climb the steps under the tape. Tap Monkey when the marker turns green.','Bint’s already singing along! Head to the ping pong club.'],
 ['Ping Pong Club','11 AM','Open the shutters','Use Monkey on both switches. Jump over the bouncing balls.','The shutters are open. Time to pick up your stage outfit.'],
 ['Denim & Make-up','NOON','Get dressed','Find the jeans for a double jump. Use it to reach your lipstick.','You’re ready! Ask for directions at the language school.'],
 ['Chinese Class','1 PM','Say hello','Collect 你 then 好 in the gold circles. Say nǐ hǎo!','你好! Take the road through the archery field.'],
 ['Archery Field','2 PM','Lower the bridge','Stand under the moving target. Tap Monkey when the ring turns green.','The bridge is down. The film crew is still shooting.'],
 ['Police Film Set','3 PM','Cross the set','Wait for green before crossing each red camera beam.','That’s a wrap! Take the quiet path past the temple.'],
 ['Temple Garden','4 PM','Help the chick','Stop on the pink lotus for 2 seconds to meditate.','Head to the photo call. The press are waiting!'],
 ['Photo Call','6 PM','Get your pass','Stand still on the pink star for a photo. Your pass gets you backstage.','Pass ready! I can hear Thongs from here.'],
 ['The Fanmeet','8 PM','Power the stage','Send Monkey to both switches. Bint’s waiting in the wings.','There’s Bint! Walk over to sing with her.']
]
const palettes=[['#69cdd5','#fff0be'],['#6b9edd','#ffcee2'],['#72c1d5','#f1ffe1'],['#69c5dd','#ffe8ce'],['#89c9e9','#ffdbbd'],['#60bcbc','#fce8bf'],['#6683b7','#ffbe97'],['#ae6f93','#ffd391'],['#39416f','#f1939b'],['#16244c','#784e86']]
const levels=[
 [[350,375,190],[770,364,190],[1010,279,205]],
 [[345,372,180],[580,285,174],[808,205,230],[1160,355,170]],
 [[305,360,178],[676,369,124],[956,352,170],[1190,247,134]],
 [[360,365,185],[718,300,203],[1030,219,214]],
 [[278,351,210],[585,276,164],[903,341,170],[1164,252,160]],
 [[268,359,188],[495,272,179],[755,334,184],[1110,350,185]],
 [[300,320,155],[610,234,178],[970,320,185],[1266,295,160]],
 [[358,358,152],[588,266,168],[819,316,143],[1116,361,192]],
 [[334,333,150],[596,253,180],[996,310,135],[1172,226,147]],
 [[323,350,185],[594,248,150],[925,313,180],[1228,376,330]]
]
// A marker on a high item means Monkey can reach it from a nearby perch.
const lotusX=208, meditationSeconds=2
const tasks=[
 [[247,417,'chip'],[452,331,'chip'],[870,319,'chip']],
 [[933,107,'tape',1]],
 [[386,236,'switch',1],[1041,218,'switch',1]],
 [[440,323,'jeans'],[1115,170,'lip']],
 [[640,232,'你'],[1225,211,'好']],
 [[825,210,'target',1]],
 [[525,453,'beam'],[1080,453,'beam']],
 [[lotusX,F,'lotus'],[668,224,'chick'],[1215,319,'nest']],
 [[860,458,'photo']],
 [[406,225,'switch',1],[1010,185,'switch',1]]
]
const traps=[[595,1175],[295,1115],[558,863,1320],[622,995],[510,795,1100],[420,635],[850],[302,955],[515,1115],[545,830,1170]]
const heartPos=[[1120,232],[1240,312],[1255,208],[840,253],[358,298],[579,229],[705,184],[889,267],[1265,184],[671,202]]
let x,y,vy,face,jumps,energy,done,hearts,shields,pack,session,trailX,trailY,flight,iframe,photo,stamp,chapter,finished=false
let stopped=-1,note='',until=0,flash=0,step=0,melody=0,beat=0,clean=true,prev=0,running=false
const keys={left:false,right:false},held={},moments=[],sparkles=[]
const base=()=>index*W,local=()=>x-base(),full=()=>done===(1<<tasks[index].length)-1
const ready=i=>Boolean(done&(1<<i)),clock=()=>places[index][1]
function resetInput(){keys.left=keys.right=false;for(const k in held)delete held[k];$('left').classList.remove('on');$('right').classList.remove('on')}
function readSave(){try{return JSON.parse(localStorage.getItem(saveKey))}catch{return null}}
function save(){
 try{localStorage.setItem(saveKey,JSON.stringify({moments,finished,stop:index,player:family.player}))}catch{}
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
 index=i;done=0;stillTime=0;pack=false;photo=0;stamp=0;flight=null;iframe=0;clean=true;flash=0
 stopped=-1
 if(walking||!moments[i]){moments[i]={energy:Math.max(60,energy||100),hearts:hearts||0,shields:shields||0};save()}
 ;({energy=100,hearts=0,shields=0}=moments[i])
 resetReactions();chapter=time;notice(places[i][3],3)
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
 enter(i)
 if(i===0&&!retry){
  energy=20
  notice('Hold → to grab a bag of chips. Monkey will plug in your power bank.',3)
 }
 finished=false;save()
 $('panel').hidden=true;$('pad').hidden=false;putText($('jump'),'Jump');putText($('send'),'Monkey');tone(440)
}
function notice(s,life=2.4){
 note=s;until=time+life;putText($('tip'),s)
}
function hints(){
 if(atLotus()){
  putText($('tip'),stillTime?'Breathe in… and out.':'Release the arrows to meditate.')
  return
 }
 if(time<until)return
 let hint=places[index][3]
 if(full())hint=['{0}  →',places[index][4]]
 else if(index===0&&done)hint='Get all three bags. Tap Jump to reach the stalls.'
 else if(index===3&&ready(0))hint='Jump again in mid-air to reach the lipstick.'
 else if(index===7&&ready(1))hint='Take the chick up to the nest on the right.'
 else if(index===7&&ready(0))hint='Find the lost chick and take it back to the nest by the temple.'
 else if(index===4&&ready(0))hint='Now find 好 (hǎo) in the gold circle.'
 else if(index===8&&photo>0)hint='Hold still…'
 const a=nextTask()
 if(!full()&&a&&a[0]<local()-55)hint=['← Go back for {0}.',names[a[2]]]
 putText($('tip'),hint)
}
const names={lotus:'the pink lotus',chip:'the chips',jeans:'the jeans',lip:'the lipstick',chick:'the chick',nest:'the nest',switch:'the switch',target:'the target',tape:'the tape',beam:'the crossing',photo:'your photo',你:'你',好:'好'}
function nextTask(){return tasks[index].find((o,i)=>!ready(i))}
function pop(ax,ay,c){
 for(let i=0;i<12;i++)sparkles.push({x:ax,y:ay,vx:Math.cos(i*2.4)*95,vy:Math.sin(i*2.4)*84-69,l:.7,c})
}
function complete(i){
 if(ready(i))return
 done|=1<<i
 if(index===7&&i===0){
  stillTime=0;lastActivity=time;replyEnd=time+2.6;bintReply='Ponor, can you hear that chirping?'
  tone(528,.035);notice('Jump over the bell and find the lost chick.',2.8)
  return
 }
 taskReaction(i);tone(658);pop(x,y-60,'#ffedac')
 if(index===0&&done===(1<<i)){
  energy=100
  notice('Monkey plugs it in. Back to 100%! Grab two bags for the road.')
 }else if(full())notice(['{0}  →',places[index][4]],3)
 else notice([['Yum! {0} of 3 bags.',ready(0)+ready(1)+ready(2)],'','One switch left!','Jeans on! Tap Jump twice to go higher.','你 (nǐ) means you. Now get 好.','','One camera down. Watch the next light.','Found you! Let’s get you home.','','One more switch to light the stage.'][index])
}
function hasJeans(){return index>3||index===3&&ready(0)}
function hop(){
 if(mode!=='walk'||jumps>=(hasJeans()?2:1))return
 vy=-534;jumps++;tone(jumps===1?360:520)
}
function targetPos(o){return o[2]==='target'?o[0]+154*Math.sin(time*2.3):o[0]}
function range(o){
 return Math.abs(targetPos(o)-local())<(o[2]==='target'?47:97)&&y-o[1]<168&&y-o[1]>-30
}
function send(){
 if(mode==='duet'){sing();return}
 if(mode!=='walk'||flight)return
 let i=tasks[index].findIndex((o,i)=>o[3]&&!ready(i)&&range(o))
 if(i<0){
  if(tasks[index].some((o,i)=>o[3]&&!ready(i)))notice('Move closer or climb higher. Look for the green ring.')
  else notice('Monkey can fetch items marked with a pink ring.')
  return
 }
 const o=tasks[index][i]
 flight={x:base()+targetPos(o),y:o[1],start:time,sx:trailX,sy:trailY,i}
 tone(520)
}
function hurt(){
 if(iframe>0)return
 iframe=1.4;flash=.22;clean=false;tone(145)
 if(shields){react('cheer','That shield saved our call!');shields--;notice('Shield used! −25 Karma. Battery protected.');return}
 energy-=20;react('panic',energy<=20?'Ponor? You’re breaking up!':'Ouch! Still with me?');notice('Bad Karma! Battery −20%.')
 if(energy<=0){
  moments[index].energy=100;spawn(index,true);notice('Call dropped! Monkey plugs you in. Calling Bint back…')
 }
}
function red(i){return (time+i*1.92)%3.7<2}
function tickRoad(dt){
 if(reconnectUntil){
  if(time<reconnectUntil)return
  reconnectUntil=0;showCall();notice('Bint’s back on the line. Battery at 100%!',1.6)
 }
 const u=Number(keys.right)-Number(keys.left)
 if(u||vy||flight)lastActivity=time
 if(u)face=u
 const oy=y
 x=Math.max(base()+42,x+u*dt*187)
 let edge=full()?W:W-95
 if(index===5&&!full())edge=974
 if(index===7&&!ready(0))edge=lotusX
 if(index===9)edge=1390
 x=Math.min(x,base()+edge)
 if(index===6)tasks[index].forEach(([ax],i)=>{
  if(ready(i))return
  if(local()>=ax-24&&red(i)){
   if(stopped!==i){stopped=i;hurt();if(local()<100)return}
   x=base()+ax-25
   notice('Red light! Wait for green.',.45)
  }else if(local()>=ax)complete(i)
 })
 if(local()>=edge-.01&&index!==9&&full()){
  family.checkpoint(index+1,hearts,shields,0)
  enter(index+1,true)
  // The street continues across the checkpoint without a cut.
  x=base()+42
  y=F;vy=jumps=0;tone(820)
 }else if(!(index===7&&!ready(0))&&local()>=edge-1&&!full()&&u>0&&time>until){
  notice(['← Go back for {0} to continue.',names[nextTask()[2]]])
 }
 if(index===9&&full()&&local()>1360){x=base()+1370;trailX=x-56;y=trailY=376;startDuet();return}
 vy+=1140*dt;y+=vy*dt
 let ground=F
 for(const [px,py,w] of levels[index]){
  if(local()>=px-7&&local()<=px+w+7&&oy<=py+.5&&y>=py&&vy>=0)ground=Math.min(ground,py)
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
 for(const [i,o] of tasks[index].entries()){
  if(ready(i)||o[3]||o[2]==='beam')continue
  const near=Math.abs(local()-o[0])<40&&Math.abs(y-40-o[1])<52
  if(o[2]==='lotus'){
   const resting=atLotus()&&!keys.left&&!keys.right
   if(stillTime&&!resting)until=0
   stillTime=resting?stillTime+dt:0
   if(stillTime+1e-8>=meditationSeconds)complete(i)
  }else if(o[2]==='photo'){
   photo=near&&y===F&&!u?photo+dt:0
   if(photo>=1.15){complete(i);flash=.2}
  }else if(near&&(i===0||index===0||ready(i-1)))complete(i)
 }
 const [hx,hy]=heartPos[index]
 if(!stamp&&Math.hypot(local()-hx,y-44-hy)<49){
  stamp=1;react('cheer','A gold heart! Is that for me?');hearts++;shields++;notice('+75 Good Karma! Your shield is ready.');tone(980);pop(x,y-45,'#ffdb7c')
 }
 if(!pack&&Math.hypot(local()-(index===9?1310:1404),y-43-(index===9?333:414))<45){
  pack=true;react('cheer','I can hear you clearly again!');energy=Math.min(100,energy+25);notice(['Power bank connected · {0}% charge',energy],1.2);tone(710)
 }
 for(const tx of traps[index])if(Math.abs(local()-tx)<30&&y>hazY(tx)-14)hurt()
 hints()
}
function hazY(tx){return 430-([2,5,9].includes(index)?65*Math.abs(Math.sin(time*3+tx)):0)}
function startDuet(){
 hangUp();mode='duet';resetInput();beat=0;melody=0;putText($('jump'),'Sing');putText($('send'),'Sing')
 notice('Tap Sing as each note crosses the pink circle. Hit five to finish.',1000)
}
const tune=[392,440,523,659,587,523,440,494]
function sing(){
 if(Math.abs(beat-1.5)<.235){
  react('cheer');pop(x,240,'#ffcddb');tone(tune[melody]);melody++;beat=0
  notice(['In tune! {0} of 5',melody],1)
  if(melody===5)ending()
 }else{notice(beat<1.5?'A little early. Watch the note.':'Almost! Try the next note.',.55)}
}
function ending(){
 hangUp();family.checkpoint(10,hearts,shields,energy)
 saveFinish()
 mode='end';$('panel').classList.add('ending');chapter=time;finished=true;save()
 putText($('jump'),'Jump');putText($('send'),'Monkey');$('pad').hidden=true
 putText($('label'),['10 STOPS · {0} GOLD HEARTS · {1}%',hearts,energy])
 putText($('title'),'“You can hang up now.”')
 putText($('copy'),'“Why?” Ponor asks. Bint takes her hand. “Because I’m right here.” Thongs go wild.')
 $('again').hidden=true;$('photo').hidden=true;putText($('go'),'Play again');$('go').onclick=()=>family.ask()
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
// The chalk examples stay separate from the two gold-rimmed pickups.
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
  box(27,103,396,117,'#122542f5',18)
  text(tr('Sing with Bint')+'     '+melody+' / 5',225,137,23)
  line(58,176,390,176,'#d6bdef',3);oval(133,176,35,35,'#ff91b3');oval(133,176,28,28,'#853c60')
  text('♪',388-170*beat,187,35,'#fff3bf')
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
function venue(i,dx){
 for(let k=0;k<3;k++){
  let a=dx+k*514+40
  if(a< -440||a>475)continue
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
    g.fillStyle=index===9&&ready(h%2)?(h%2?'#76eaff48':'#ff95ca50'):'#fff5c320';g.beginPath();g.moveTo(u,75);g.lineTo(u-140,460);g.lineTo(u+140,460);g.fill()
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
 if(end===9){
  const edge=Math.max(0,9*W-cam)
  g.save();g.beginPath();g.rect(edge,0,450,540);g.clip()
  thongs(372,F,cam-9*W);g.restore()
 }
 box(0,F,450,82,'#2c4056');box(0,F,450,9,'#ffdda9')
 for(let j=0;j<10;j++){const a=j*72-cam%72;line(a,470,a-34,540,'#53617a',3);box(a,480,33,4,'#ffdb8d',2)}
 for(let i=start;i<=end;i++){
  const dx=i*W-cam
  if(i===5)bridge(dx)
  for(const [px,py,w] of levels[i]){
   const a=px+dx
   if(a>467||a+w< -10)continue
   box(a,py,w,22,'#273550',8);box(a,py,w,9,'#ffe0a4',6)
   if(i===1)lightKeys(a,py,w)
   else for(let j=16;j<w;j+=28)oval(a+j,py+15,2,2,'#c6a5a1')
  }
  for(const tx of traps[i]){
   const a=dx+tx,b=hazY(tx)
   if(a< -40||a>490)continue
   oval(a,F,20,4,'#13203355');oval(a,b,25,25,'#bc2a4a');oval(a,b,21,21,'#fff1dc')
   if(i===2)oval(a,b,15,15,'#f6973a')
   else if(i===7)templeItem('bell',a,b)
   else text(scenes[i][0],a,b+9,23,ink)
  }
  if(i!==index)continue
  if(i===7&&full())nestReunion(dx+1215)
  if(i===8&&full())snapPrint(dx+860)
  for(const [j,o] of tasks[i].entries()){
   if(ready(j))continue
   const [_,b,t,remote]=o,a=targetPos(o)+dx
   if(a>490||a< -50)continue
   if(t==='lotus')lotusMat(a)
   else if(t==='beam'){
    const col=red(j)?'#ff425e':'#72ffc2'
    box(a-6,174,12,284,col+'80');line(a,174,a,F,col,3)
    box(a-19,133,38,41,'#162b46',10);oval(a,153,12,12,col)
   }else if(t==='photo'){
    oval(a,F-3,49,10,'#ffd3dd');text('★',a,F+1,34,'#cc3664')
    box(a-49,238,98,52,'#2b2b4a',10);text('📷',a,271,28)
    box(a-45,282,90*clamp(photo/1.15,0,1),5,'#ff96b8')
   }else{
    const active=remote&&range(o)
    oval(a,b,27,27,remote?(active?'#51ffc5':'#ff76aa'):'#ffe5a9')
    oval(a,b,22,22,'#182f48')
    if(t==='chip'){box(a-13,b-16,26,32,'#e19543',4);text('🍌',a,b+6,17)}
    else if(i===7)templeItem(t,a,b)
    else text(({tape:'📼',switch:'⚡',lip:'💄',jeans:'👖',target:'🎯'})[t]||t,a,b+9,24)

   }
  }
  const [hx,hy]=heartPos[i]
  if(!stamp){oval(dx+hx,hy,21,21,'#65355a');text('♥',dx+hx,hy+9,26,'#ffcf5d')}
  if(!pack&&mode!=='duet'){
   const px=dx+(i===9?1310:1404),py=i===9?333:414
   box(px-15,py-20,30,39,'#133850',6);box(px-7,py-23,14,4,cream)
   box(px-11,py-14,22,28,'#88fabb',3);text('ϟ',px,py+7,21,ink)
  }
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
 const active=tasks[index].some((o,i)=>o[3]&&!ready(i)&&range(o))
 const signal=a[2]==='beam'&&dist<=12
 const hint=flight?'Monkey is on it!':active?'Tap Monkey now':signal?(red(id)?'STOP':'GO'):label
 const colour=signal&&red(id)?'#ffb8c3':active||signal?'#82ffcc':cream
 text(tr(hint)+(!active&&!flight?'   ·   '+dist+' '+tr('m')+'  '+tr(direction):''),144,522,20,colour,274)
}
function topBar(){
 box(0,0,450,70,'#142942f5')
 text((index+1)+'/10  '+tr(places[index][0]),130,27,20,cream,242)
 text(tr(clock()),303,27,18,'#ffcfac',91)
 box(358,7,74,26,cream,5);box(431,15,5,10,cream)
 box(362,11,66*energy/100,18,energy>30?'#82e1b5':'#ff7186',2);text(energy+'%',395,26,17,ink)
 text(full()?tr('Ready  ✓'):tr(index===7&&!ready(0)?'Meditate':places[index][2])+'   '+tasks[index].filter((o,i)=>ready(i)).length+'/'+tasks[index].length,127,55,19,'#ffe5b7',234)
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
 const onStage=index===9&&local()>=1221
 const scale=index===9?1:.82
 if(index===9&&full())girl(base()+1481-cam,376,bint,'#f594a7')
 const walk=keys.left!==keys.right&&!(index===7&&!ready(0)&&local()===lotusX)
 const u=x-cam,v=y-(!onStage&&walk&&vy===0?Math.abs(Math.sin(step))*5:0)
 if(stillTime)seatedPonor(u)
 else if(iframe<.1||Math.floor(time*10)%2){
  g.save();g.translate(u,v);g.scale(face*scale,scale);girl(0,0,ponorFace,'#8fd9ef')
  if(hasJeans()&&index!==9){
   for(const d of [-1,1])line(10*d,-25,11*d+(walk?Math.sin(step)*d*6:0),-6,'#3d659e',13)
  }
  if(index>=3&&index<9&&(index>3||ready(1)))hairBow()
  g.restore()
 }
 monkey(trailX-cam,trailY-29-(walk?Math.abs(Math.sin(step*.84))*8:0),.66,stillTime?'calm':monkeyMood())
 if(index===7&&ready(1)&&!ready(2))templeItem('chick',u-38,v-52,.8)
 for(const p of sparkles)oval(p.x-cam,p.y,3,4,p.c)
 if(flash>0)box(0,0,450,540,index===8&&full()?'#ffffff90':'#ed40552d')
 topBar()
 routeLabel()
 if(!stillTime&&!reconnectUntil&&v>248&&trailY>195&&canSpeak(cam)){
  const reply=time<replyEnd?bintReply:''
  if(!reply&&!(time-chapter<3.1&&local()<390))return
  const msg=reply||[
   'Ponor! Can you hear Thongs?',
   'Sing me the first line?',
   'Was that a ping pong ball?',
   'You’re wearing the jeans, right?',
   'Say nǐ hǎo to Thongs!',
   'You’ve got this, Ponor!',
   'Shh… are they still filming?',
   'Take a breath, Ponor.',
   'Smile! I’m still here.',
   'I can hear you twice now!'
  ][index]
  box(16,83,418,46,'#12384bf5',23)
  g.save();g.beginPath();g.arc(41,106,18,0,Math.PI*2);g.clip()
  if(bint.naturalWidth)g.drawImage(bint,22,18,428,428,23,88,36,36)
  g.restore()
  g.save();g.font='bold 19px system-ui, sans-serif';g.fillStyle='#e1ffef';g.textAlign='left'
  g.fillText(tr(msg),70,113,350);g.restore()
 }
}
const saved=readSave()
let resumeStop=0
if(saved?.moments?.length){
 moments.push(...saved.moments)
 if(saved.finished){
  putText($('title'),'Guess what I forgot?')
  putText($('copy'),'I packed two power banks this time. Bint’s calling and Monkey’s already looking in my bag. Oh no… the banana chips!')
  putText($('go'),'Answer Bint')
  putText($('tip'),'Stay on the line until you join Bint and Thongs at the fanmeet.')
 }else{
  resumeStop=saved.stop??(moments.length-1)
  if(resumeStop>0){
   family.player=typeof saved.player==='string'?saved.player:''
   const stop=places[resumeStop]
   putText($('label'),['PONOR · {0}',stop[1]])
   $('low').hidden=true
   putText($('ring').querySelector('small'),'On call')
   $('ring').setAttribute('aria-label',tr('On a call with Bint'))
   putText($('title'),resumeStop===9?'I can hear you twice!':'“Ponor, still there?”')
   putText($('copy'),resumeStop===9?'I can hear Bint on my phone and over the speakers. Thongs are cheering. Monkey, hit the lights!':'“Yep, I’m here! Can you hear that crunching? That’s Monkey.” I’d better get moving. Thongs are waiting!')
   putText($('go'),'Continue ›')
   $('again').hidden=false
   putText($('again'),'New run')
   $('again').onclick=()=>family.ask()
   putText($('tip'),['Stop {0} of 10 · {1} · {2}',resumeStop+1,stop[0],stop[2]])
  }
 }
}
$('go').onclick=()=>resumeStop?spawn(resumeStop):family.ask()
function action(){if(mode==='duet')sing();else hop()}
$('jump').onpointerdown=e=>{e.preventDefault();action()}
$('send').onpointerdown=e=>{e.preventDefault();send()}
$('jump').onclick=e=>{if(e.detail===0)action()}
$('send').onclick=e=>{if(e.detail===0)send()}
screen.onpointerdown=e=>{e.preventDefault();action()}
for(const k of ['left','right']){
 const b=$(k)
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held[e.pointerId]=k;keys[k]=true;b.classList.add('on')}
 b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{if(held[e.pointerId]===k){keys[k]=false;delete held[e.pointerId];b.classList.remove('on')}}
}
function paused(){return $('keepsake').open||localeUI.open()||$('join').open||$('board').open||$('editor').open||document.hidden||$('guide').open||$('atlas').open}
window.onkeydown=e=>{
 if(paused()||!['walk','duet'].includes(mode))return
 if(['Space','ArrowUp','ArrowLeft','ArrowRight','KeyM'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 if(e.code==='ArrowLeft')keys.left=true
 if(e.code==='ArrowRight')keys.right=true
 if(['Space','ArrowUp'].includes(e.code))action()
 if(e.code==='KeyM')send()
}
window.onkeyup=e=>{if(e.code==='ArrowLeft')keys.left=false;if(e.code==='ArrowRight')keys.right=false}
window.onblur=resetInput;document.onvisibilitychange=resetInput
function currentStop(){
 return mode==='home'?resumeStop:index
}
$('help').onclick=()=>{
 resetInput()
 const i=mode==='end'?0:currentStop()
 const playing=mode==='walk'
 const duet=mode==='duet'
 let task=i===0?'Collect three bags of banana chips. Monkey plugs in your power bank after the first bag.':places[i][3]
 if(playing&&i===7&&ready(0))task=ready(1)?'Take the chick up to the nest on the right.':'Find the lost chick and take it back to the nest by the temple.'
 if(playing&&full())task=places[i][4]
 if(duet)task='Tap Sing when the note enters the pink circle. Hit five notes to finish.'
 putText($('mission'),duet?'Final duet':['Stop {0} · {1}',i+1,places[i][0]])
 putText($('task'),task)
 $('guide').querySelectorAll('details').forEach(d=>d.open=false)
 $('guide').showModal()
 $('guide').scrollTop=0
}
$('map').onclick=()=>{
 resetInput()
 const current=currentStop()
 $('route').replaceChildren()
 places.forEach(([name],i)=>{
  const b=document.createElement('button')
  b.disabled=!!i&&!moments[i]
  const n=document.createElement('span')
  n.textContent=i+1
  b.append(n,document.createTextNode(tr(name)))
  if(i===current){b.className='here';b.setAttribute('aria-current','step')}
  b.onclick=()=>{$('atlas').close();if(!i)return family.ask();family.player='';spawn(i);notice(['Practice · {0}',places[i][3]],3)}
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
 putText($('bag'),mode==='home'?'Stay on the line until you join Bint and Thongs at the fanmeet.':[tr('In your bag'),tr('Power bank'), tr('Phone')+' '+energy+'%',index>0||full()?'banana chips':'',index>1||index===1&&full()?'backing track':'',hasJeans()?'jeans':'',index===9||index===8&&full()?'stage pass':''].filter(Boolean).map(tr).join(' · '))
 putText($('note'),'Progress saves at each stop. Start at the market for a Top 20 run. Other stops are for practice.')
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
   if(mode==='duet'){
    beat+=h;if(beat>=2){beat=0;tone(310,.04)}
    if(time>until)putText($('tip'),'Tap Sing when the note reaches the pink circle.')
   }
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
