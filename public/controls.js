// One local portrait used for all of Ponor's appearances on this adventure.
let ponorFace=ponor
;(()=>{
 const dialog=$('editor'),preview=$('portrait'),pen=preview.getContext('2d')
 let source=ponor,zoom=1,dx=0,dy=0,drag=null,request=0
 const half=preview.width/2
 function paint(){
  pen.clearRect(0,0,512,512)
  if(!source.naturalWidth)return
  if(source===ponor){pen.drawImage(ponor,225,6,1720,1720,0,0,512,512);return}
  const scale=zoom*512/Math.min(source.naturalWidth,source.naturalHeight)
  const w=source.naturalWidth*scale,h=source.naturalHeight*scale
  dx=clamp(dx,half-w/2,w/2-half)
  dy=clamp(dy,half-h/2,h/2-half)
  pen.drawImage(source,half-w/2+dx,half-h/2+dy,w,h)
 }
 function edit(image){
  source=image;zoom=1;dx=dy=0;drag=null;$('zoom').value='1'
  $('cropTools').hidden=image===ponor
  putText($('faceHint'),image===ponor?'Your photo stays on this page until you reload.':'Drag to centre your face. Use the slider to zoom.')
  $('applyFace').disabled=false;paint()
 }
 ponor.addEventListener('load',()=>{if(source===ponor)paint()})
 $('meme').onclick=()=>{resetInput();edit(ponorFace);dialog.showModal()}
 $('cancelFace').onclick=()=>dialog.close()
 dialog.onclose=()=>{request++;source=ponorFace;drag=null;$('file').value='';pen.clearRect(0,0,512,512)}
 $('chooseFace').onclick=()=>{$('file').value='';$('file').click()}
 $('file').onchange=async e=>{
  const file=e.target.files[0]
  if(!file)return
  const ticket=++request,image=new Image(),url=URL.createObjectURL(file)
  putText($('faceHint'),'Opening photo…');$('applyFace').disabled=true
  try{
   image.src=url;await image.decode()
   if(ticket===request)edit(image)
  }catch{
   if(ticket===request){
    putText($('faceHint'),'This photo could not open. Try a JPEG or PNG.')
    $('applyFace').disabled=false
   }
  }finally{URL.revokeObjectURL(url)}
 }
 $('zoom').oninput=e=>{
  const z=Number(e.target.value)
  dx*=z/zoom;dy*=z/zoom;zoom=z;paint()
 }
 preview.onpointerdown=e=>{
  if(!e.isPrimary||source===ponor)return
  preview.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY}
 }
 preview.onpointermove=e=>{
  if(!drag||!e.isPrimary)return
  const factor=512/preview.getBoundingClientRect().width
  dx+=(e.clientX-drag.x)*factor;dy+=(e.clientY-drag.y)*factor
  drag={x:e.clientX,y:e.clientY};paint()
 }
 preview.onlostpointercapture=preview.onpointercancel=preview.onpointerup=()=>{drag=null}
 function apply(img){
  ponorFace=img
  $('photo').style.background=img===ponor?'':'url('+img.src+') center / cover no-repeat'
  dialog.close()
 }
 $('original').onclick=()=>apply(ponor)
 $('applyFace').onclick=async()=>{
  if(source===ponor){apply(ponor);return}
  const snap=new Image(),ticket=++request
  snap.src=preview.toDataURL('image/png')
  await snap.decode()
  if(ticket===request)apply(snap)
 }
})()

// Start media directly inside a user gesture. The button reflects the player.
const track=$('track'),soundButton=$('audio')
let hasStarted=false,attempt=0,waiting=false
function audioLabel(){
 const on=!track.paused&&!waiting&&sound
 putText(soundButton,!sound?'Sound off':waiting?'Starting…':on?'♫ Sound on':'♫ Play sound')
 soundButton.setAttribute('aria-pressed',String(on))
}
function playMusic(){
 if(!sound||document.hidden)return
 const Context=window.AudioContext||window.webkitAudioContext
 try{
  if(navigator.audioSession)navigator.audioSession.type='playback'
 }catch{}
 try{
  if(Context){
   if(!audio||audio.state==='closed')audio=new Context()
   if(audio.state!=='running')audio.resume().catch(()=>{})
  }
 }catch{}
 if(!track.paused||waiting)return
 hasStarted=true;waiting=true;audioLabel();$('status').hidden=true
 const id=++attempt
 function failed(){
  if(id!==attempt||document.hidden||!sound)return
  waiting=false;track.pause();audioLabel()
  putText($('status'),'Music paused. Tap Play sound to try again.')
  $('status').hidden=false
 }
 try{track.play()?.catch(failed)}catch{failed()}
 setTimeout(()=>{if(waiting&&id===attempt)failed()},6000)
}
track.onplaying=()=>{waiting=false;$('status').hidden=true;audioLabel()}
track.onpause=()=>{if(track.paused){waiting=false;audioLabel()}}
soundButton.onclick=()=>{
 if(sound&&(!track.paused||waiting)){
  sound=false;attempt++;waiting=false;track.pause();$('status').hidden=true
 }else{
  sound=true
  if(track.error)track.load()
  playMusic()
 }
 audioLabel()
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){attempt++;waiting=false;track.pause()}
 else if(hasStarted&&sound)playMusic()
})
function resumeFX(){
 if(sound&&hasStarted&&audio&&audio.state!=='running'&&audio.state!=='closed')audio.resume().catch(()=>{})
}
document.addEventListener('pointerup',resumeFX)
document.addEventListener('keydown',resumeFX)
audioLabel()
