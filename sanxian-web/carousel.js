export function carousel(g,tracks,names,ac,select,model){
 const canvas=g.canvas
 const covers=tracks.map(([audio],i)=>{
  const c=document.createElement('canvas'),p=c.getContext('2d')
  c.width=1200;c.height=800
  const sky=p.createLinearGradient(0,0,0,800)
  sky.addColorStop(0,['#531509','#102533','#41121f','#12372e'][i]);sky.addColorStop(.62,['#f4863e','#81a097','#e3a138','#c68880'][i]);sky.addColorStop(1,'#21110c')
  p.fillStyle=sky;p.fillRect(0,0,1200,800)
  let seed=71+i
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  p.fillStyle=i?'#ffb565':'#ffe49a';p.beginPath();p.arc(874,302,[155,108,138,92][i],0,7);p.fill()
  for(let j=0;j<7;j++){
   p.strokeStyle='#ffe4ae65';p.lineWidth=1.5;p.beginPath();p.arc(874,302,165+j*12,0,7);p.stroke()
  }
  for(let j=0;j<8;j++){
   p.beginPath();p.moveTo(0,800)
   for(let x=0;x<=1200;x+=3){
    const y=399+j*48+50*Math.sin(x/174+j*1.8)+24*Math.cos(x/79+j)+7*Math.sin(x/21+j)+rand()*6
    p.lineTo(x,y)
   }
   p.lineTo(1200,800);p.closePath();p.fillStyle=['#40100d75','#051b2a86','#650f1786','#193a3486'][i];p.fill()
   p.strokeStyle='#ffca8277';p.stroke()
  }
  for(let j=0;j<([8,33,15,24][i]);j++){
   p.beginPath();p.moveTo(-50,510+j*4)
   p.bezierCurveTo(630,820+j*4,720,100+j*6,1300,175+j*6)
   p.strokeStyle='#ffe8bb65';p.stroke()
  }
  for(let j=0;j<42000;j++){p.fillStyle=rand()>.5?'#ffeac028':'#1e090927';p.fillRect(rand()*1200,rand()*800,2,2)}
  function type(s,x,y,size){p.fillStyle='#ffedc9';p.font=size+'px KaiTi,STKaiti,SimSun,serif';p.fillText(s,x,y)}
  type('陕 北 说 书    /    0'+(i+1),74,102,34)
  type(names[i],60,307,152)
  const data=audio.getChannelData(0)
  for(let x=0;x<264;x++){
   let rms=0
   for(let j=0;j<256;j++)rms+=data[Math.floor(data.length*(x+j/256)/264)]**2
   const h=Math.min(51,2+Math.sqrt(rms)*12)
   p.fillStyle='#ffd68d';p.fillRect(73+x*4,660-h,2,2*h)
  }
  type('三 弦 伴 奏',74,758,30);type('01 : 00',1000,758,30)
  const gray=document.createElement('canvas');gray.width=600;gray.height=400
  let q=gray.getContext('2d');q.filter='grayscale(.92) brightness(.65)';q.drawImage(c,0,0,600,400)
  return [gray,c]
 })
 let target=0,pos=0,v=0,dir=1,born=0,prev=0,hover='',since=0,locked='',drag,swipe=[],enabled=false,preview
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 function wrap(j){return (j%tracks.length+tracks.length)%tracks.length}
 function index(){return wrap(target)}
 function silence(){preview?.stop();preview=null}
 function enter(i){target=pos=i;v=0;born=performance.now()/1000;prev=born;enabled=true;locked=hover='';swipe=[];drag=null}
 function step(d,t){
  if(t-born<.48)return
  silence();target+=d;dir=d;born=t;swipe=[];hover=''
 }
 function action(id,t){
  if(id==='left'||id==='right')step(id==='right'?1:-1,t)
  if(id==='listen'){
   if(preview){silence();return}
   const s=ac.createBufferSource(),gain=ac.createGain(),now=ac.currentTime
   s.buffer=tracks[index()][0];s.connect(gain).connect(ac.destination)
   gain.gain.setValueAtTime(0,now).linearRampToValueAtTime(.62,now+.12).setValueAtTime(.62,now+7.5).linearRampToValueAtTime(0,now+8)
   s.start(now,3,8);preview=s;s.onended=()=>{if(preview===s)preview=null}
  }
  if(id==='go'||id==='model'){silence();enabled=false;drag=null;(id==='go'?select:model)(index())}
 }
 function zone([x,y]){
  if(y>116&&y<326)return x<254?'left':x>706?'right':''
  if(y>411&&y<469)return x>283&&x<449?'listen':x>469&&x<677?'go':''
  return x>763&&x<935&&y>15&&y<73?'model':''
 }
 function coords(e){const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*960/b.width,(e.clientY-b.top)*540/b.height]}
 canvas.style.touchAction='none'
 canvas.onpointerdown=e=>{if(enabled){drag=coords(e);canvas.setPointerCapture(e.pointerId)}}
 canvas.onpointerup=e=>{
  if(!enabled||!drag)return
  const p=coords(e),dx=p[0]-drag[0],t=performance.now()/1000
  if(Math.abs(dx)>46)step(-Math.sign(dx),t)
  else if(zone(p)===zone(drag))action(zone(p),t)
  drag=null
 }
 canvas.onpointercancel=()=>drag=null
 canvas.onwheel=e=>{if(enabled){e.preventDefault();let d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(d)>5)step(Math.sign(d),performance.now()/1000)}}
 function render(pts,t){
  const dt=Math.max(0,Math.min(.08,t-prev));prev=t
  if(pts.length===1&&pts[0][1]>95&&pts[0][1]<335){
   swipe=swipe.filter(a=>t-a[1]<.34);swipe.push([pts[0][0],t])
   const dx=pts[0][0]-swipe[0][0]
   if(Math.abs(dx)>132)step(-Math.sign(dx),t)
  }else swipe=[]
  const id=pts.map(zone).find(Boolean)||''
  if(id!==locked)locked=''
  if(id!==hover){hover=id;since=t}
  const f=locked?0:Math.min(1,(t-since)/.9)
  if(id&&f>=1){locked=id;action(id,t);if(!enabled)return}
  for(let j=0;j<10;j++){v+=(324*(target-pos)-36*v)*dt/10;pos+=v*dt/10}
  if(reduced)pos=target
  g.save();g.textAlign='center'
  function label(s,x,y,size,color='#ffe4b2'){g.fillStyle=color;g.font=size+'px SimSun,serif';g.fillText(s,x,y)}
  label('陕 北 说 书    /    三 弦 入 韵',143,47,15)
  label('选 择 曲 目',480,57,29)
  function control(key,s,x,y,w){
   const hot=hover===key
   g.fillStyle=hot?'#7a3a15':'#241509dd';g.strokeStyle=hot?'#ffda84':'#966333'
   g.beginPath();g.roundRect(x-w/2,y-23,w,46,6);g.fill();g.stroke()
   label(s,x,y+6,17)
   if(hot){g.fillStyle='#ffcb76';g.fillRect(x-w/2,y+20,w*f,3)}
  }
  control('model','观赏三弦',848,43,142)
  let x=480
  const width=j=>282+138*Math.max(0,1-Math.abs(j-pos))
  let left=Math.floor(pos),a=pos-left
  x-=a*((width(left)+width(left+1))/2+16)
  x-=width(left)/2+width(left-1)+16
  for(let j=left-1;j<=left+2;j++){
   const w=width(j),h=w/1.5,idx=wrap(j),active=j===target
   g.save();g.translate(x,218-h/2);g.beginPath();g.roundRect(0,0,w,h,16);g.clip()
   g.drawImage(covers[idx][0],0,0,w,h)
   if(active){
    const front=reduced?1.3:Math.min(1.3,(t-born)*1.64)
    g.save();if(dir<0){g.translate(w,0);g.scale(-1,1)}
    g.beginPath();g.rect(0,0,w*front,h);g.clip()
    if(dir<0){g.translate(w,0);g.scale(-1,1)}
    g.drawImage(covers[idx][1],0,0,w,h);g.restore()
    if(front<1.3){
     const grad=g.createLinearGradient(dir>0?0:w,0,dir>0?w:0,0)
     ;['#ffb14700','#ff705478','#fff4bbaa','#76d6fb70','#a888ff00'].forEach((c,k)=>grad.addColorStop(Math.max(0,Math.min(1,front-.24+k*.06)),c))
     g.fillStyle=grad;g.fillRect(0,0,w,h)
    }
   }
   g.strokeStyle=active?'#ffd596':'#aa8355';g.lineWidth=2;g.beginPath();g.roundRect(0,0,w,h,16);g.stroke();g.restore()
   x+=w+16
  }
  control('left','〈',79,218,51);control('right','〉',881,218,51)
  label('0'+(index()+1)+'  /  0'+tracks.length+'      '+names[index()]+'    ·    '+tracks[index()][2].length+' 拍',480,390,17)
  control('listen',preview?'停止试听':'▷  试听 8 秒',366,440,162)
  control('go','试弦开书   →',573,440,206)
  label('单手在封面前左右挥动换曲，食指停留一秒确认',480,507,16,'#d8b987')
  g.restore()
 }
 return {enter,render}
}
