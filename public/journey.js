// Character cues follow the simulation clock so they pause with the game.
let lastActivity=0,moodEnd=0,mood='',replyEnd=0,bintReply='',lastTask=0
const taskTimes=[]
function resetReactions(){
 taskTimes.length=0
 lastActivity=time;moodEnd=replyEnd=lastTask=0;mood=bintReply=''
}
function react(next){
 lastActivity=time;mood=next;moodEnd=time+(next==='snack'?1.65:1.2)
}
// Bint is already on the line. One greeting per arrival, never on a battery retry.
const stageGreetings=[
 [
  "Save me a bag, Ponor!",
  "Is that Monkey crunching?",
  "Just one bag for Monkey, OK?"
 ],
 [
  "Sing me the first line?",
  "I’ll take the high notes!",
  "Our song’s on the list!"
 ],
 [
  "Was that a ping pong ball?",
  "Bet you can beat Monkey!",
  "Can I have the next game?"
 ],
 [
  "I voted for the jeans!",
  "Wear that bow I love?",
  "Save that lipstick for me!"
 ],
 [
  "How do I say hello?",
  "Teach me a little Chinese?",
  "Try your greeting on me!"
 ],
 [
  "A bullseye for me?",
  "Steady hands, Ponor!",
  "I’m holding my breath!"
 ],
 [
  "Are you filming a chase?",
  "Lieutenant Peem, is that you?",
  "Did they just yell ‘Action’?"
 ],
 [
  "Can you hear that chirping?",
  "I’ll breathe with you, Ponor.",
  "It’s so peaceful there."
 ],
 [
  "Send me that photo!",
  "Do our heart pose!",
  "Get Monkey in the shot!"
 ],
 [
  "I’m just behind the curtain!",
  "Thongs are calling your name!",
  "Your mic is right next to mine!"
 ]
]
const greetingKey='ponor:callRotation'
const rotations=Array(10).fill(0)
try{
 const saved=JSON.parse(localStorage.getItem(greetingKey))
 if(Array.isArray(saved))saved.slice(0,10).forEach((n,i)=>{if(Number.isSafeInteger(n)&&n>=0)rotations[i]=n%stageGreetings[i].length})
}catch{}
function greetOnArrival(){
 if(reconnectUntil)return
 const lines=stageGreetings[index]
 bintReply=lines[rotations[index]]
 rotations[index]=(rotations[index]+1)%lines.length
 try{localStorage.setItem(greetingKey,JSON.stringify(rotations))}catch{}
 replyEnd=time+4.25
}
function taskReaction(i){
 taskTimes[i]=lastTask=time
 react(index===0?'snack':'cheer')
}
function monkeyMood(){
 if(flight)return ''
 if(time<moodEnd)return mood
 if(energy<=20&&(index!==0||done||time-lastActivity<3))return 'panic'
 return time-lastActivity>4.5?'sleep':''
}
function canSpeak(cam){
 // The call ends at y=125, above the first crossing light and the temple.
 return !tasks[index].some((o,j)=>{
  const pos=targetPos(o)+base()-cam
  return !ready(j)&&pos>-25&&pos<475&&o[1]<160
 })
}
function hairBow(){
 g.save();g.translate(24,-98);g.rotate(.45)
 for(const d of [-1,1])oval(d*5,0,5,7,'#c43c5e')
 oval(0,0,3.5,3.5,'#ffc5c9');g.restore()
}
function lightKeys(a,b,w){
 const beat=quietMotion?0:Math.floor((track.paused?time:track.currentTime)*2)
 const n=Math.floor(w/19)
 for(let j=0;j<n;j++){
  const c=['#9ef4df','#ffc2e1','#f8d776','#b7c3ff'][(j+beat)%4]
  box(a+3+j*(w-6)/n,b+11,(w-6)/n-2,7,c,2)
 }
}
function lanterns(a){
 for(const d of [32,351]){
  const u=a+d
  line(u,183,u,141,'#704357',3)
  g.save();g.translate(u,145);g.rotate(quietMotion?0:.13*Math.sin(time*2+d))
  line(0,0,0,32,'#bb5545',3);oval(0,10,13,15,'#bd4950')
  oval(0,10,8,15,'#ee7856')
  for(const b of [-4,24])box(-7,b,14,4,'#ffda87',1)
  g.restore()
 }
}
function bridge(dx){
 const angle=index>5||(index===5&&full())?0:1
 const lift=index===5&&full()&&!quietMotion?clamp(1-(time-lastTask)*2.6,0,1):angle
 box(dx+984,F,118,76,'#487d98')
 g.save();g.translate(dx+984,F+4);g.rotate(-1.43*lift)
 for(let i=0;i<10;i++)box(12*i,-6,11,15,'#c48956',2)
 line(0,8,118,8,'#75404b',4);oval(0,3,6,6,'#ffde9b');g.restore()
}
function nestReunion(a){
 const t=quietMotion?0:time
 for(const d of [-1,1]){
  const v=301+Math.sin(t*4+d)*2,u=a+d*10
  oval(u,v,d===1?13:9,d===1?14:10,d===1?'#fff3c2':'#ffd453')
  oval(u-d*3,v-2,1.8,1.8,ink);oval(u-d*6,v+2,4,2,'#f4983f')
 }
 for(let j=0;j<3;j++)box(a-26+j*4,308+4*j,52-j*8,6,j%2?'#864736':'#ad6343',3)
 text('♥',a,278+3*Math.sin(t*3),19,'#be245a')
}
function garden(a,k){
 const t=quietMotion?0:time
 for(const d of [45,348]){
  line(a+d,415,a+d,275,'#74445b',13)
  for(let j=0;j<7;j++){
   oval(a+d+Math.cos(j*5)*32,265+Math.sin(j*5)*33,36,29,['#d8768a','#e89497','#f6a9a3'][j%3])
  }
 }
 for(let j=0;j<12;j++){
  const v=(j*97+33*t)%194
  g.save();g.translate(a+10+(j*109+v*.65)%365,224+v)
  g.rotate(v*.06);oval(0,0,5,2.8,'#ffcfbc');g.restore()
 }
}
function snapPrint(a){
 const shift=quietMotion?1:Math.min(1,(time-lastTask)*3)
 g.save();g.translate(a,248+(1-shift)*33);g.rotate(.12*shift)
 box(-43,-48,86,109,'#fff3d9',4)
 box(-38,-43,76,76,'#744f76')
 g.save();g.beginPath();g.rect(-38,-43,76,76);g.clip()
 girl(0,77,ponorFace,'#8fd9ef');g.restore()
 text('★  PNB  ★',0,52,14,'#773952');g.restore()
}
function standCamera(u,v,t,movie){
 for(const d of [-1,0,1])line(u,v,u+d*29,421,'#28324b',6)
 g.save();g.translate(u,v);g.rotate(Math.sin(t*2+u)*.09)
 box(-27,-28,54,34,'#18283e',6);box(-17,-23,17,7,'#82ccd3',2)
 if(movie){
  for(const d of [-1,1]){
   oval(d*15,-39,15,15,'#233752');oval(d*15,-39,11,11,'#54657b')
   for(let j=0;j<3;j++)oval(d*15+6*Math.cos(t+j*2.094),-39+6*Math.sin(t+j*2.094),3,3,'#233752')
  }
  box(27,-20,9,18,'#22253e');box(36,-24,6,26,'#22253e')
 }else{
  oval(5,-10,15,15,'#b3bcce');oval(5,-10,12,12,'#263452');oval(1,-14,4,4,'#6396ae')
  box(-14,-40,28,14,'#1c2a47',3);box(-11,-38,22,9,'#fff2ce',2)
  if(!quietMotion&&((t+u)%3.6<.2)){
   oval(0,-33,28,28,'#fff2d766');text('✦',0,-20,38,'#ffffeb')
  }
 }
 g.restore()
}
// Leave the waterfront open between the two main scenes and their exits.
function marketWalk(k,t){
 if(k===1){
  // A single clump of banana leaves behind the first raised walkway.
  for(const d of [-1,1]){
   const x=d<0?126:169,y=d<0?247:292
   line(143,415,x,y,'#527a52',10)
   for(const side of [-1,1]){
    for(let j=0;j<2;j++){
     g.save();g.translate(x,y);g.scale(side,1);g.rotate(.08*Math.sin(t+j)+j*.79-.26)
     g.fillStyle=j?'#288271':'#449b77'
     g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(35,-51,89,-8)
     g.quadraticCurveTo(42,22,0,0);g.fill()
     line(0,0,63,-10,'#75b681',2);g.restore()
    }
   }
  }
  box(104,378,84,48,'#b96e4f',10);box(98,371,96,13,'#e1996d',5)
 }else{
  // A distant, unoccupied river boat, below the heart and high ledge.
  g.save();g.translate(220,355+2*Math.sin(t*1.7))
  for(const x of [-42,42])line(x,-29,x,1,'#684f49',4)
  box(-51,-34,102,9,'#cf8561',4)
  g.fillStyle='#325a67';g.beginPath();g.moveTo(-96,-5);g.lineTo(86,-5)
  g.quadraticCurveTo(82,12,57,13);g.lineTo(-65,13);g.closePath();g.fill()
  line(-96,-5,86,-5,'#f1c485',4);line(-68,19,47,19,'#b2ded9',2)
  g.restore()
 }
}
function clubWalk(k,t){
 if(k===1){
  // Courtside rest area between the two working shutters.
  g.save();g.translate(-128,0)
  for(const x of [112,221])line(x,375,x,426,'#2a5060',7)
  for(const y of [374,386,401])box(92,y,149,9,'#c58d69',3)
  box(202,380,13,21,'#466986',4);box(205,376,7,5,'#e2b784',1)
  g.restore()
 }else{
  const lift=index===2&&ready(4)?(quietMotion?1:clamp((t-taskTimes[4])*2.5,0,1)):0
  box(20,232,183,191,'#286669',8)
  box(29,243,165,180,'#345667',3)
  g.save();g.beginPath();g.rect(29,243,165,180);g.clip()
  for(let j=0;j<10;j++)box(29,243+j*18-178*lift,165,17,'#6eaea3',2)
  g.restore()
  box(10,227,203,16,'#99d1b4',5)
 }
}
// Static market illustrations are rendered once, including the small gold-ring pickup.
let chipArt
function bananaChipArt(){
 if(chipArt)return chipArt
 function sprite(w,h,paint){
  const canvas=document.createElement('canvas')
  canvas.width=2*w;canvas.height=2*h
  const pen=canvas.getContext('2d')
  pen.scale(2,2)
  pen.lineCap='round'
  paint(pen)
  return canvas
 }
 function ellipse(c,x,y,w,h,fill,angle=0){
  c.beginPath();c.ellipse(x,y,w,h,angle,0,2*Math.PI);c.fillStyle=fill;c.fill()
 }
 function slice(c,x,y,r,tilt){
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(r,r*.86)
  ellipse(c,0,.08,1.05,1.04,'#a95121')
  ellipse(c,0,0,1,1,'#f5a92c')
  ellipse(c,0,-.04,.89,.87,'#ffdc72')
  ellipse(c,0,0,.54,.54,'#ffc351')
  for(let n=0;n<5;n++){
   c.rotate(Math.PI*.4)
   ellipse(c,.26,0,.14,.066,'#a75321',.23)
  }
  c.restore()
 }
 const bag=sprite(44,56,c=>{
  c.fillStyle='#fff3d9';c.beginPath();c.roundRect(0,0,44,56,4);c.fill()
  c.fillStyle='#f2a339';c.fillRect(2,5,40,46)
  for(let j=0;j<3;j++){
   slice(c,11+j*11,16+Math.cos(j*3)*3,9,j)
   slice(c,12+j*10,41+Math.sin(j*3)*3,9,-j)
  }
  for(const [colour,width] of [['#8e401a',13],['#ffeb55',9]]){
   c.strokeStyle=colour;c.lineWidth=width;c.beginPath()
   c.moveTo(9,30);c.quadraticCurveTo(28,40,33,17);c.stroke()
  }
  ellipse(c,32,14,5,2.8,'#337766',.4)
  c.fillStyle='#ffffff99';c.fillRect(3,6,2,44)
  c.fillStyle='#ccbaa3'
  for(const y of [2,53])c.fillRect(2,y,40,1)
 })
 const basket=sprite(146,66,c=>{
  ellipse(c,73,47,62,18,'#9b4d24')
  ellipse(c,73,45,60,17,'#dd863b')
  for(let i=-4;i<=4;i++){
   c.strokeStyle='#ac5a24';c.lineWidth=2
   c.beginPath();c.moveTo(73+13*i,43);c.lineTo(73+10*i,61-i*i*.26);c.stroke()
  }
  ellipse(c,73,38,72,18,'#ffb756')
  ellipse(c,73,38,67,14,'#934823')
  // Only the packets contain chips. Whole fruit goes on the counter.
  for(const u of [40,99]){
   for(let i=0;i<3;i++){
    const x=u+i*4
    for(const [colour,w] of [['#98531c',12],['#ffcb30',9],['#ffe979',3]]){
     c.lineWidth=w;c.strokeStyle=colour;c.beginPath()
     c.moveTo(x-20+i*3,25+i*6)
     c.quadraticCurveTo(x+4,41+i*5,x+13,10+i)
     c.stroke()
    }
    ellipse(c,x-20+i*3,25+i*6,2.3,3,'#6e4132')
   }
   c.fillStyle='#627c32';c.fillRect(u+11,3,11,8)
  }
  c.strokeStyle='#f4a041';c.lineWidth=5;c.beginPath()
  c.ellipse(73,38,68,15,0,0,Math.PI);c.stroke()
  c.strokeStyle='#ffe390';c.lineWidth=2;c.stroke()
 })
 return chipArt={bag,basket}
}
function drawVenue(i,a,b,k){
 const t=quietMotion?0:time
 g.save();g.translate(a,0)
 if(i===0&&k!==0){
  marketWalk(k,t)
 }else if(i===0){
  // Market canopy, hanging fruit and a vendor with a fresh batch of chips.
  box(0,b,383,428-b,'#a95445',9);box(11,b+11,361,389-b,'#703f41',3)
  for(let j=0;j<13;j++)box(j*29.4,b-10,29.6,32,j%2?'#fa8870':'#ffe2a1',7)
  for(const u of [56,258,326]){
   line(u,b+23,u,b+28,'#cb9371',2)
   g.save();g.translate(u,b+28);g.rotate(Math.sin(t*2+u)*.14)
   for(let d=0;d<3;d++){
    g.beginPath();g.arc(-11+d*6,1+d*3,14,.1,1.92);g.strokeStyle='#f9bf46';g.lineWidth=6;g.stroke()
   }
   g.restore()
  }
  const u=146
  box(u-20,342,40,46,'#ec9b65',14);oval(u,330,22,23,'#392838');oval(u,334,17,16,'#e7a278')
  oval(u,317,26,6,'#ffdf94');oval(u,313,17,9,'#ffd280')
  for(const d of [-1,1])oval(u+d*6,332,2,3,ink)
  line(u+15,351,u+35,332+5*Math.sin(t*4),'#eda981',8)
  // Keep the display above Ponor and the playable gold ring.
  box(0,365,383,64,'#b86342',5)
  for(let j=0;j<6;j++){
   box(3+63*j,370,62,47,'#df8753',4)
   box(8+63*j,384,52,5,'#ba6040',3)
  }
  box(0,363,383,10,'#ffc47b',4)
  const {bag,basket}=bananaChipArt()
  for(const left of [17,67])g.drawImage(bag,left,309,44,56)
  g.drawImage(basket,209,301,146,66)
 }else if(i===1){
  box(0,192,383,235,'#533962',16);box(6,198,371,222,'#322e58',12)
  const phase=quietMotion?0:(track.paused?t:track.currentTime)*Math.PI*4
  for(let j=0;j<16;j++){
   const h=33+23*Math.sin(phase+j*.7)+20*Math.sin(phase*.5+j*.34)**2
   box(69+j*15,387-h,11,h,j%3?'#ab6baf':'#619aa9',3)
  }
  for(const u of [34,349]){
   box(u-25,243,50,156,'#182843',8)
   for(const v of [276,332,378]){
    oval(u,v,20,20,'#92578c');oval(u,v,15+Math.cos(phase)*2,15+Math.cos(phase)*2,'#353352')
    oval(u,v,7,7,'#d082ab')
   }
  }
  for(let j=0;j<5;j++)text(j%2?'♪':'♫',97+j*48,266+Math.sin(t*3+j)*15,31,'#e4a2c9')
 }else if(i===2&&k!==0){
  clubWalk(k,t)
 }else if(i===2){
  box(0,191,383,230,'#23636f',12);box(9,200,365,212,'#398687',7)
  const lift=index===2&&ready(0)?(quietMotion?1:clamp((time-taskTimes[0])*2.5,0,1)):0
  for(let j=0;j<6;j++)box(16,205+j*12*(1-lift),351,11*(1-lift)+1,'#a4d6bb85',2)
  const rally=(Math.sin(t*3)+1)/2
  for(const d of [-1,1]){
   const u=191+d*130,v=333+4*Math.cos(t*6)
   box(u-15,v-12,30,90,d===1?'#eb926f':'#7994c2',12)
   oval(u,v-24,15,16,'#293455');oval(u-d*4,v-20,12,12,'#ebb491')
   line(u,v,u-d*31,v-6,'#e9ad8c',8)
   line(u-d*30,v-6,u-d*40,v-14,'#623a40',6);oval(u-d*40,v-19,8,13,'#bd4c64')
   line(191+d*75,365,191+d*75,422,'#223550',7)
  }
  box(93,358,196,12,'#194368');line(93,358,289,358,'#a8e0ff',4)
  box(187,331,8,26,'#183955');line(186,331,196,331,'#fffade',3)
  oval(102+rally*178,311-40*Math.sin(rally*Math.PI),5,5,'#fff2b1')
 }else if(i===3){
  box(0,194,383,235,'#994e70',9)
  for(let j=0;j<3;j++){
   const u=67+j*124
   box(u-55,204,110,207,'#693955',7)
   if(j===1){
    box(u-41,229,82,108,'#f0ac93',36);box(u-35,235,70,95,'#b0c8d6',34)
    line(u-17,281,u+8,254,'#d0e2e6',6);line(u-7,293,u+15,270,'#d0e2e6',4)
    for(const d of [-1,1])for(let h=0;h<5;h++)oval(u+45*d,240+h*24,4,4,'#ffe5ab')
    box(u-44,353,88,45,'#c07277',5);box(u-13,340,9,15,ink);box(u-12,331,7,10,'#ff666b',2)
    box(u+10,336,16,18,'#eda7c5',5)
   }else{
    line(u-42,232,u+42,232,'#eeb8a2',4)
    line(u,232,u,254,'#dec2bb',3)
    for(const d of [-1,1]){
     line(u,251,u+d*31,264,'#dec2bb',4)
     line(u+d*12,274,u+d*18,354,j?'#5c87b7':'#91b7d3',22)
    }
    box(u-24,265,48,30,j?'#5c87b7':'#91b7d3',4);line(u-21,272,u+21,272,'#345c89',5)
    oval(u,272,2,2,cream)
   }
  }
 }else if(i===5){
  box(0,303,383,119,'#497963',10)
  for(let j=0;j<6;j++){
   const u=18+j*68
   line(u,407,u,241,'#356653',4)
   box(u,239,29+Math.sin(t*4+j)*6,18,j%2?'#ffe89f':'#e37d67',2)
  }
  for(const u of [86,200,312]){
   for(const d of [-1,1])line(u,318,u+d*22,410,'#804c38',7)
   for(let j=0;j<4;j++)oval(u,316,37-j*9,37-j*9,['#f3e5c4','#569abc','#e06762','#ffd476'][j])
   if(index===5&&full())text('✦',u,295+Math.cos(t*4)*6,25,cream)
  }
 }else if(i===6){
  box(0,258,383,156,'#344d72',6)
  box(15,270,353,131,'#253758',3)
  standCamera(63,339,t,true)
  const u=202
  box(u-43,295,86,55,'#18243f',5)
  text('★',u,333,27,'#efd399')
  g.save();g.translate(u-43,295);g.rotate(-Math.max(0,Math.sin(t*3))*.48)
  for(let j=0;j<8;j++)box(j*10.75,-15,11,15,j%2?'#ece3cd':'#16273e')
  g.restore()
  box(285,342,48,75,'#456989',17);oval(309,325,23,24,'#192940');oval(305,330,18,16,'#d59279')
  box(274,313,47,8,'#284768',4);oval(298,329,9,5,ink)
  g.save();g.translate(288,342);g.rotate(Math.sin(t*3)*.1)
  line(0,4,-29,4,'#e9c9a0',14);line(-30,-10,-30,18,'#cd6667',8);g.restore()
 }else if(i===8){
  box(0,181,383,233,'#783f69',6)
  for(let j=0;j<4;j++)for(let l=0;l<5;l++){
   text((j+l)%2?'✦':'PNB',42+j*98,220+l*42,16,'#eda2bb')
  }
  for(const u of [61,305])standCamera(u,321,t,false)
  for(let j=0;j<4;j++){
   const u=10+j*120
   line(u,382,u,426,'#efbe82',6);oval(u,381,7,7,'#ffe2a5')
   if(j<3){g.beginPath();g.moveTo(u,385);g.quadraticCurveTo(u+60,422,u+120,385);g.strokeStyle='#a63056';g.lineWidth=7;g.stroke()}
  }
 }
 g.restore()
}
