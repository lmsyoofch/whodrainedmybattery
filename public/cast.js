const $=id=>document.getElementById(id)
const screen=document.querySelector('canvas')
let g=screen.getContext('2d')
g.scale(2,2)
const ponor=new Image(),bint=new Image()
ponor.src='puinoon.jpg'
bint.src='default-face.png'
const scenes=[
 ['🛒','🍌','#8bd8ce','#ffedb6'],
 ['🔊','♫','#686399','#ffa0ae'],
 ['🏓','●','#4baabb','#acf1c7'],
 ['💄','👖','#e788a8','#ffdec1'],
 ['📚','好','#d66f62','#ffe2a4'],
 ['🎯','🏅','#579b86','#e5edbb'],
 ['🚨','🎬','#355078','#e69998'],
 ['🔔','🪷','#db9159','#fff0bf'],
 ['📷','✦','#906a95','#ffc9c3'],
 ['🎈','♡','#593953','#f39ca3']
]
let index=0,mode='home',time=0,distance=0,jumpTime=0,sound=true,audio
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
const ink='#392836',cream='#fff4d8'
function tone(hz,volume=.06){
 if(!sound)return
 const Context=window.AudioContext||window.webkitAudioContext
 if(!Context)return
 if($('track')){
  if(audio?.state!=='running')return
 }else{
  audio??=new Context()
  if(audio.state==='suspended')audio.resume().catch(()=>{})
 }
 const osc=audio.createOscillator(),gain=audio.createGain()
 osc.frequency.value=hz
 gain.gain.setValueAtTime(volume,audio.currentTime)
 gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.24)
 osc.connect(gain).connect(audio.destination)
 osc.start();osc.stop(audio.currentTime+.25)
}
function oval(x,y,w,h,c){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()
}
function line(x,y,u,v,c,w){
 g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
}
function box(x,y,w,h,c,r=0){
 g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
}
function text(s,x,y,n,c=cream,maxWidth=450){
 g.fillStyle=c;g.font='bold '+n+'px system-ui, sans-serif';g.textAlign='center';g.fillText(s,x,y,maxWidth)
}
function girl(x,y,img,colour,partner=0){
 g.save();g.translate(x,y)
 oval(0,0,35,6,'#26173350')
 for(const d of [-1,1]){
  line(10*d,-12,11*d,-4,ink,7)
  if(partner===d){
   line(11*d,-42,29*d,-29,'#ebae91',8)
   line(29*d,-29,45*d,-36,'#ebae91',8)
   oval(45*d,-36,5,5,'#f8c6aa')
  }else line(11*d,-42,31*d,-30,'#ebae91',8)
 }
 g.fillStyle=colour;g.beginPath();g.moveTo(-16,-50);g.lineTo(16,-50);g.quadraticCurveTo(10,-35,28,-10);g.quadraticCurveTo(0,-2,-28,-10);g.quadraticCurveTo(-10,-36,-16,-50);g.fill()
 line(-12,-30,14,-45,'#fff1cd',5)
 oval(0,-78,34,34,cream)
 g.beginPath();g.arc(0,-78,32,0,Math.PI*2);g.clip()
 if(img.naturalWidth){
 const [a,b,w]=img===ponor?[225,6,1720]:img===bint?[22,18,428]:[0,0,img.naturalWidth]
 g.drawImage(img,a,b,w,w,-32,-110,64,64)
 }
 g.restore()
}
function monkey(x,y,zoom=1,mood=''){
 const t=quietMotion?0:time
 const chew=mood==='snack',worry=mood==='panic',sleep=mood==='sleep',yay=mood==='cheer'
 if(yay)y-=zoom*10*Math.abs(Math.sin(t*9))
 if(worry)x+=zoom*2*Math.sin(t*19)
 if(sleep)y+=zoom*(2+Math.sin(t*3)*2)
 g.save();g.translate(x,y);g.scale(zoom,zoom)
 g.strokeStyle='#653728';g.lineWidth=7;g.beginPath();g.moveTo(-5,25);g.bezierCurveTo(-62,55,-53,-10,-34,8);g.bezierCurveTo(-29,16,-38,21,-41,15);g.stroke()
 for(const d of [-1,1]){
 const stride=mode==='walk'&&keys.left!==keys.right&&!flight?Math.sin(step)*d:0
 const foot=39-8*Math.max(0,stride)
 line(8*d,25,16*d+stride*8,foot,'#63352a',9)
 oval(17*d+stride*8,foot,6,5,'#e69c67')
 oval(24*d,0,11,12,'#67392b');oval(24*d,0,7,8,'#e79570')
 }
 oval(0,20,19,21,'#754129');oval(0,25,12,13,'#f6bc7b')
 oval(0,-4,27,26,'#603326')
 for(const d of [-1,1])oval(9*d,-4,13,14,'#ffc584')
 oval(0,7,19,13,'#ffce91')
 for(const d of [-1,1]){
 if(sleep||yay||mood==='calm'){
  g.beginPath();g.arc(10*d,-4,4,yay?Math.PI:0,yay?Math.PI*2:Math.PI);g.strokeStyle=ink;g.lineWidth=2.6;g.stroke()
 }else{
  oval(10*d,-4,3.5,worry?6:5,ink);oval(10*d-1,-6,1.3,1.4,'white')
  if(worry)line(6*d,-14,14*d,-11,ink,2.5)
 }
 oval(15*d,5,4,2.6,'#ed856a')
 }
 oval(0,3,3,2,ink)
 if(worry||sleep||chew)oval(0,10,chew?5:3,worry?5:2+Math.sin(t*12),ink)
 else{g.beginPath();g.arc(0,6,6,.2,Math.PI-.2);g.strokeStyle=ink;g.lineWidth=2;g.stroke()}
 if(sleep)text('z Z',28,-22+Math.sin(t*3)*3,16,'#fff9dc')
 if(worry){
  text('!',29,-21,22,'#922744')
  oval(-24,-12+4*Math.sin(t*7),3,5,'#95faff')
 }
 if(chew){
  const bite=(1+Math.sin(t*8))*.5
  box(-36,19,21,22,'#884033',4);box(-34,21,17,17,'#ffbd51',3)
  line(-32,24,-19,24,'#fff2c2',2)
  const px=-25+bite*21,py=20-bite*9
  line(-13,25,px,py,'#754129',8);oval(px,py,5,5,'#f7b377')
  oval(px+2,py-2,4,4,'#fff094')
  for(let i=0;i<3;i++)oval(7+i*4,11+(t*24+i*6)%12,1.6,1.6,'#fff2a8')
 }else if(yay||worry){
  line(-13,24,-33,5,'#67392b',9);oval(-33,5,6,6,'#eda578')
  if(yay)text('✦',-30,-21,19,'#fff6aa')
 }
 const hand=yay?6:28
 line(12,24,35,hand,'#67392b',9)
 if(mode!=='home'){
  g.save();g.translate(36,hand);g.rotate(-.15)
  box(-13,-17,26,33,ink,5);box(-10,-14,20,27,worry?'#ffa3b3':'#94f2cb',3)
  text('ϟ',0,6,18,ink);g.restore()
 }
 g.restore()
}
function scenery(){
 g.save()
 g.globalAlpha=.48
 for(let i=0;i<6;i++){
  const x=i*130-distance*.22%130
  if(index===0 || index===9){
   line(x,115,x+65,137,'#fcf2b8',2)
   line(x+65,137,x+130,115,'#fcf2b8',2)
   for(let k=0;k<5;k++)oval(x+k*26,120+18*Math.sin(k*.63),5,7,k%2?'#ffe294':'#fff7db')
  }else if(index===1){
   for(let j=0;j<7;j++){
    const h=38+85*Math.abs(Math.sin(time*4+j+i))
    box(x+j*18,399-h,13,h,j%2?'#86e8dd':'#ffb8d1',5)
   }
   text('♫',x,166+24*Math.sin(time+i),32)
  }else if(index===2){
   box(x,340,130,60,'#096774')
   line(x,339,x+130,339,cream,5)
   line(x,337,x,291,cream,4)
   oval(x+65,312-68*Math.abs(Math.sin(time*2+i)),8,8,cream)
  }else if(index===3 || index===8){
   box(x-39,203,94,180,'#4f354f',15)
   box(x-32,211,80,161,'#f3bfcd',12)
   for(let k=0;k<7;k++)oval(x-34,220+k*23,4,4,cream)
   line(x-18,286,x+31,237,cream,6)
  }else if(index===4){
   box(x-50,206,112,108,'#195448',7)
   text(['你','好','谢','谢','再','见'][i],x+5,278,44)
  }else if(index===5){
   line(x,358,x,260,'#714e3a',7)
   for(let j=4;j>0;j--)oval(x,260,j*12,j*12,['', '#ffcc69','#bf5262',cream,'#386f89'][j])
  }else if(index===6){
   const roof=158+(i%3)*48
   box(x-44,roof,99,400-roof,'#1a344e')
   for(let k=0;k<16;k++)box(x-32+k%4*21,roof+15+Math.floor(k/4)*25,11,14,k%3?'#688ba2':'#ffc69f')
  }else{
   for(let k=0;k<4;k++)box(x-50+k*10,350-k*30,100-k*20,34,'#b66841',10)
   line(x,258,x,194,'#b66841',10)
   oval(x,190,6,9,'#fff6be')
  }
 }
 g.restore()
}
function sky(){
 const [,symbol,top,bottom]=scenes[index]
 const gradient=g.createLinearGradient(0,0,0,490)
 gradient.addColorStop(0,top);gradient.addColorStop(1,bottom)
 box(0,0,450,540,gradient)
 if([1,6,8,9].includes(index)){
 for(let i=0;i<44;i++)oval((i*83+450-distance*.08%450)%450,60+i*53%320,1.8,1.8,'#fff7cbaf')
 for(let i=0;i<4;i++){
 const x=i*140+15
 g.fillStyle='#ffffff19';g.beginPath();g.moveTo(x,0);g.lineTo(x-110,490);g.lineTo(x+90,490);g.fill()
 }
 }else{
 oval(352,117,47,47,'#fff5ccab')
 for(let i=0;i<6;i++){
 const x=i*112-distance*.13%112
 oval(x,394+i%2*28,122,108,'#30747740')
 }
 }
 scenery()
 for(let i=0;i<8;i++){
 const x=i*90-distance*.28%90
 if(index===9){
 for(let k=0;k<5;k++){
 const a=x+k*18,b=447+8*Math.sin(time*4+i+k)
 oval(a,b,9,10,'#49334d');oval(a,b+23,14,21,'#49334d')
 line(a,b+19,a+11,b-9,'#49334d',5);line(a+11,b-9,a+13,b-19,'#ffd1da',4)
 }
 }else{
 box(x-38,390,78,100,'#173c5344',9)
 if(index===7||index===4||index===0){
 for(let j=0;j<6;j++)box(x-39+j*14,375,14,22,j%2?'#ffe1b4':'#bd5865',5)
 }
 text(symbol,x,439,32,'#ffedca')
 }
 }
 box(0,475,450,65,'#204449');box(0,475,450,4,'#ffdc97')
 for(let i=0;i<9;i++){const x=i*75-distance*.65%75;line(x,482,x-30,540,'#386066',2)}
}

const stillHome=matchMedia("(prefers-reduced-motion: reduce)").matches
function swing(scale){ for(const side of [0,450]){
  g.save();g.translate(side,0);g.scale(side?-1:1,1)
  for(let i=0;i<7;i++){
   g.save();g.rotate(.12+i*.24)
   oval(19,0,90-i*5,14,i%2?'#207c67':'#125950')
   g.restore()
  }
  g.restore()
 }
 const swing=stillHome?0:.4*Math.sin(time*1.65)
 g.save()
 g.translate(233-29*scale,0);g.scale(scale,scale);g.translate(0,-8)
 g.rotate(-swing)
 line(0,0,0,119,'#713d28',8)
 line(-1,0,-1,119,'#edc286',4)
 g.translate(0,119)
 g.rotate(swing*.65)
 line(30,100,-6,61,'#67392b',12)
 line(-6,61,0,0,'#67392b',12)
 oval(0,0,12,12,'#67392b')
 oval(0,0,9,9,'#ffca85')
 monkey(44,66,1.65)
 // The cable hangs from the power bank Monkey carries.
 g.save();g.translate(90,110);g.rotate(.16+.25*Math.sin(stillHome?0:2.2*time))
 g.strokeStyle='#412d48';g.lineWidth=4;g.beginPath();g.moveTo(21,1)
 g.bezierCurveTo(48,22,42,-24,58,-8);g.stroke()
 box(53,-12,10,11,ink,2);box(56,-15,5,5,cream,1)
 box(-25,-15,50,31,ink,7);box(-21,-11,42,22,'#96f4d5',4)
 for(let k=0;k<3;k++)oval(-14+k*4,-6,1.3,1.3,ink)
 text('ϟ',4,8,22,ink);g.restore()
 g.restore()
 text('🍌',66,181,36);text('✦',111,159,23);text('✦',375,67,26)
  }
