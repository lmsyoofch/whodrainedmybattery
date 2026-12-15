// The score snapshot is independent of leaderboard retries or best-score updates.
let finishCard
function saveFinish(){
 finishCard={player:family.player,level:10,hearts,shields,battery:energy}
}
function drawCard(result){
 const sheet=document.createElement('canvas')
 sheet.width=1080;sheet.height=1350
 const live=g
 try{
  g=sheet.getContext('2d')
  g.scale(2.4,2.4)
  const navy='#112443',mint='#a3f1e0',pink='#ffc1d5',white='#fff0da'
  const gradient=g.createLinearGradient(0,0,0,300)
  gradient.addColorStop(0,'#10213e');gradient.addColorStop(.5,'#41376b');gradient.addColorStop(1,'#e18baa')
  box(0,0,450,563,navy);box(0,0,450,305,gradient)
  for(let j=0;j<19;j++){
   const u=j*25-7,v=212+43*Math.sin(j*21)
   box(u,v,22,298-v,'#311f4770',3)
   for(let n=0;n<9;n++)box(u+3+n%3*6,v+7+Math.floor(n/3)*8,3,4,n%2?'#ffdfa95e':'#645787')
  }
  for(const d of [1,-1]){
   g.save();g.translate(d===1?0:450,0);g.scale(d,1)
   g.fillStyle=d===1?'#7be7f02e':'#f7a1d12e';g.beginPath()
   g.moveTo(8,66);g.lineTo(22,62);g.lineTo(235,294);g.lineTo(18,294);g.fill()
   g.translate(11,50);g.rotate(-.43);box(-15,-8,30,22,navy,5);oval(0,14,13,4,white);g.restore()
  }
  for(let j=0;j<26;j++){
   const u=(j*117+26)%438,v=68+(j*51)%162
   if((u>68&&u<372&&v<117)||u>179&&u<268)continue
   text('✦',u,v,8+(j%3)*4,j%2?mint:white)
  }
  function title(s,v,size,width,col){
   g.save();g.font=(document.documentElement.lang==='en-GB'?'italic bold '+size+'px Georgia,serif':'bold '+size+'px system-ui,sans-serif')
   g.textAlign='center';g.fillStyle=col;g.fillText(tr(s),225,v,width);g.restore()
  }
  text('P O N O R ’ S   A R C A D E',225,32,13,mint)
  title('“You can hang up now.”',68,28,366,white)
  title('“Because I’m right here.”',99,27,369,pink)
  text('♥',225,154,32,pink)
  line(0,290,450,290,white,6)
  box(0,293,450,12,'#502c57')
  for(let n=0;n<23;n++)oval(5+20*n,298,2,2,n%2?mint:pink)
  g.save();g.translate(225,290);g.scale(1.56,1.56)
  girl(-45,0,ponorFace,'#8fd9ef',1);girl(45,0,bint,'#f594a7',-1);g.restore()
  monkey(387,251,.88,'portrait')
  thongs(305,389)
  box(0,389,450,174,navy)
  for(let i=0;i<31;i++)box(9+i*14,391,7,1.3,'#627c9b')
  for(const u of [0,450])oval(u,392,10,10,mint)
  text(result.player||tr('Guest'),225,424,20,white,382)
  const stats=[
   [family.points(result).toLocaleString('en-GB'),'Karma',mint],
   [String(result.hearts),'Gold hearts','#ffe096'],
   [result.battery+'%','Battery',pink]
  ]
  stats.forEach(([value,label,c],i)=>{
   const u=89+136*i
   if(i)line(u-68,441,u-68,493,'#42607a',1)
   text(value,u,468,30,c,123)
   text(tr(label),u,492,16,white,124)
  })
  line(24,511,426,511,'#44617a',1)
  text('PONOR  ×  BINT     •     @hcfoo',225,541,15,mint,396)
 }finally{g=live}
 return sheet
}
;(()=>{
 const dialog=$('keepsake'),pic=$('print'),download=$('savePic'),share=$('sharePic'),hint=$('printHint')
 let url='',file=null,request=0
 function clean(){
  request++;file=null
  pic.removeAttribute('src');download.removeAttribute('href')
  if(url)URL.revokeObjectURL(url)
  url=''
 }
 $('closePic').onclick=()=>dialog.close()
 dialog.onclose=clean
 $('souvenir').onclick=async()=>{
  if(mode!=='end'||!finishCard)return
  resetInput();clean()
  const id=request
  pic.hidden=share.hidden=download.hidden=true
  putText(hint,'Preparing your photo…');dialog.showModal()
  try{
   await Promise.all([ponorFace,bint].map(img=>img.decode()))
   if(request!==id)return
   const page=drawCard(finishCard)
   const blob=await new Promise(resolve=>page.toBlob(resolve,'image/png'))
   if(request!==id)return
   if(!blob)throw Error()
   url=URL.createObjectURL(blob)
   pic.src=url;download.href=url;pic.hidden=download.hidden=false
   putText(hint,'On a phone, press and hold the photo to save it.')
   if(navigator.canShare&&navigator.share&&window.File){
    file=new File([blob],download.download,{type:'image/png'})
    try{share.hidden=!navigator.canShare({files:[file]})}catch{share.hidden=true}
   }
  }catch{if(request===id)putText(hint,'Couldn’t create your photo. Close and try again.')}
 }
 share.onclick=async()=>{
  if(!file)return
  try{await navigator.share({files:[file]})}
  catch(err){if(err.name!=='AbortError')putText(hint,'Save your photo first, then share it from your phone.')}
 }
})()
