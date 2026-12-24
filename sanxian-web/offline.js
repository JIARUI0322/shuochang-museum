// 双击即用版：把 MediaPipe 的 wasm/task 分片读入并合成 blob URL（绕过 file:// 的 fetch 限制）
(function(){
 var CHUNKS={wasmSimd:1,wasmNoSimd:1,task:1};
 function loadChunk(name){return new Promise(function(res,rej){var s=document.createElement('script');s.src='../guadafeng-web/package/filedata/'+name;s.onload=res;s.onerror=function(){rej(new Error('chunk '+name))};document.head.appendChild(s)})}
 async function build(prefix,count,type){
  var parts=[];
  for(var i=0;i<count;i++){var name=prefix+'-p'+(i<10?'0'+i:i)+'.js';await loadChunk(name);var b64=window.__MPB64&&window.__MPB64.shift();if(!b64)throw new Error('missing '+name);var bin=atob(b64);var buf=new Uint8Array(bin.length);for(var j=0;j<bin.length;j++)buf[j]=bin.charCodeAt(j);parts.push(buf.buffer)}
  return URL.createObjectURL(new Blob(parts,{type:type}));
 }
 window.readyMP=(async function(){try{window.MP_BLOBS={wasmSimd:await build('wasm-simd',CHUNKS.wasmSimd,'application/wasm'),wasmNoSimd:await build('wasm-nosimd',CHUNKS.wasmNoSimd,'application/wasm'),task:await build('task',CHUNKS.task,'application/octet-stream')}}catch(e){console.warn('MP_BLOBS failed',e)}})();
})();

;(()=>{"use strict";
const {FilesetResolver,HandLandmarker}=window.MP;
function burst(t,point,kind,combo){
 const miss=kind==='错过',perfect=kind==='正拍'
 const level=miss?0:Math.min(49,Math.max(1,combo))
 const growth=Math.sqrt(level)-1
 const radius=miss?90:122+25*growth
 const count=miss?26:Math.floor(58+level+11*growth)
 const motes=Array.from({length:count},(_,i)=>{
  const a=2*Math.PI*(i+Math.random())/count
  const r=(i%7===0?1:.3+.7*Math.random())*radius
  return {a,r,s:Math.random()*1.7+.75,life:.43+Math.random()*.32,
   ink:(miss?['#ff7751','#ec542c','#ffad75']:['#ffb335','#fff0a1','#ff8031','#ffe6ab'])[i%(miss?3:4)]}
 })
 return {t,point,miss,perfect,level,radius,motes}
}

function paintBursts(ctx,events,now,bridge){
 ctx.save()
 ctx.translate(...bridge)
 ctx.lineCap='round'
 for(const {t,point,miss,perfect,level,radius,motes} of events){
  const age=now-t
  if(age<0||age>=.8)continue
  const u=Math.min(1,age/.55),ease=1-(1-u)**3
  ctx.globalCompositeOperation=miss?'source-over':'lighter'
  ctx.strokeStyle=miss?'#ff805a':'#ffc151'
  ctx.lineWidth=1.6
  ctx.globalAlpha=.78*(1-u)
  const r=miss?42-22*ease:22+(radius*.68)*ease
  ctx.beginPath()
  if(miss){
   for(let i=0;i<8;i++){
    const a=i*Math.PI/4+u*.28
    ctx.moveTo(r*Math.cos(a),r*Math.sin(a)+u*19)
    ctx.arc(0,u*19,r,a,a+.46)
   }
  }else ctx.arc(0,0,r,0,Math.PI*2)
  ctx.stroke()
  if(!miss){
   // Three light trails travel from the bridge to the actual stopped note.
   const dx=point[0]-bridge[0],dy=point[1]-bridge[1]
   for(let j=-1;j<=1;j++){
    const head=Math.min(1,age/(.29+.035*j))
    const tail=Math.max(0,head-.34)
    ctx.globalAlpha=(1-u)*.94
    ctx.strokeStyle=j?'#ff9b2e':'#fff4bc'
    ctx.beginPath()
    for(let i=0;i<=20;i++){
     const f=tail+(head-tail)*i/20
     ctx.lineTo(f*dx,f*dy+j*(4+Math.sin(f*Math.PI)*13))
    }
    ctx.stroke()
   }
   if(perfect||level>=3){
    ctx.globalAlpha=Math.max(0,1-age/.39)*.54
    const light=ctx.createRadialGradient(0,0,0,0,0,68)
    light.addColorStop(0,'#ffdd75');light.addColorStop(1,'#ff971000')
    ctx.fillStyle=light;ctx.fillRect(-68,-68,136,136)
   }
  }
  for(const [i,p] of motes.entries()){
   const f=age/p.life
   if(f>=1)continue
   const travel=1-(1-f)**3, a=p.a+f*.21
   const x=Math.cos(a)*(miss?32+travel*p.r*.43:travel*p.r)
   const y=miss?Math.sin(a)*32+f*f*p.r*1.5:Math.sin(a)*travel*p.r*.85+f*f*27
   const s=p.s*(1-f*.62)
   ctx.globalAlpha=(1-f)**1.25
   ctx.fillStyle=ctx.strokeStyle=p.ink
   if(i%5===0){
    ctx.lineWidth=s*.75
    ctx.beginPath();ctx.moveTo(x,y)
    ctx.lineTo(x-(miss?0:Math.cos(a)*s*5),y-(miss?5:Math.sin(a)*5)*s);ctx.stroke()
   }else if(!miss&&i%7===1){
    ctx.fillRect(x-3*s,y-.45*s,6*s,.9*s);ctx.fillRect(x-.45*s,y-3*s,.9*s,6*s)
   }else ctx.fillRect(x-s/2,y-s/2,s*1.4,s*1.4)
  }
 }
 ctx.restore()
}

function carousel(g,tracks,names,ac,select,model){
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



let picker
function choose(){change('pick');picker.enter(song)}

const $=s=>document.querySelector(s), g=$('canvas').getContext('2d'), video=document.createElement('video')
video.muted=true;video.playsInline=true
const gold='#ffcd79', ivory='#ffeaca', green='#b9f6c8', neck=[[380,219],[460,258],[540,297]], bridge=[686,368], names=['书帽','刮大风','翻身记','花柳记']
let ac,det,frames,stage,tracks,stream,source,ts=0,mode='menu',song=0,angle=0,anchor=null,held='',since=0,last=-1,hands=[],side=0,stamp=0,struck=-10,score=0,combo=0,best=0,n=0,feedback='',flash=0,particles=[],fret=0
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
async function image(src){let i=new Image();i.src=src+'.webp';await i.decode();return i}
async function sound(src){return ac.decodeAudioData(Uint8Array.from(atob(window.wavs[src]),c=>c.charCodeAt(0)).buffer)}
async function track(i){return Promise.all([sound('music'+i),sound('notes'+i),[[[1.53, 0, 0.0, 0.54], [2.72, 0, 0.54, 0.54], [4.13, 1, 1.08, 0.54], [5.26, 2, 1.62, 0.54], [7.77, 0, 2.16, 0.54], [8.92, 0, 2.7, 0.54], [9.96, 0, 3.24, 0.54], [11.86, 0, 3.78, 0.54], [13.48, 0, 4.32, 0.54], [14.42, 0, 4.86, 0.54], [15.38, 2, 5.4, 0.54], [16.47, 0, 5.94, 0.54], [17.6, 1, 6.48, 0.54], [18.73, 1, 7.02, 0.54], [20.4, 1, 7.56, 0.54], [21.38, 2, 8.1, 0.54], [22.57, 0, 8.64, 0.54], [23.71, 0, 9.18, 0.54], [24.69, 1, 9.72, 0.54], [25.71, 0, 10.26, 0.54], [27.11, 1, 10.8, 0.54], [28.21, 2, 11.34, 0.54], [29.33, 1, 11.88, 0.54], [30.26, 0, 12.42, 0.54], [31.22, 2, 12.96, 0.54], [32.34, 2, 13.5, 0.54], [33.26, 2, 14.04, 0.54], [34.22, 1, 14.58, 0.54], [35.34, 1, 15.12, 0.54], [36.9, 1, 15.66, 0.54], [38.59, 2, 16.2, 0.54], [39.49, 2, 16.74, 0.54], [41.15, 1, 17.28, 0.54], [42.93, 2, 17.82, 0.54], [44.31, 0, 18.36, 0.54], [45.35, 2, 18.9, 0.54], [47.8, 2, 19.44, 0.54], [50.57, 2, 19.98, 0.54], [52.3, 2, 20.52, 0.54], [53.2, 0, 21.06, 0.54], [54.13, 1, 21.6, 0.54], [55.28, 2, 22.14, 0.54], [56.46, 1, 22.68, 0.54], [57.42, 1, 23.22, 0.54], [58.36, 1, 23.76, 0.54], [59.29, 1, 24.3, 0.54]], [[1.18, 2, 0.0, 0.54], [2.36, 0, 0.54, 0.54], [3.77, 0, 1.08, 0.54], [5.23, 2, 1.62, 0.54], [6.2, 1, 2.16, 0.54], [7.23, 0, 2.7, 0.54], [8.26, 0, 3.24, 0.54], [9.33, 1, 3.78, 0.54], [10.91, 1, 4.32, 0.54], [11.92, 1, 4.86, 0.54], [12.99, 2, 5.4, 0.54], [13.94, 2, 5.94, 0.54], [15.09, 0, 6.48, 0.54], [16.23, 2, 7.02, 0.54], [17.29, 2, 7.56, 0.54], [18.94, 0, 8.1, 0.54], [20.68, 1, 8.64, 0.54], [21.69, 2, 9.18, 0.54], [23.14, 0, 9.72, 0.54], [24.15, 2, 10.26, 0.54], [25.11, 1, 10.8, 0.54], [26.33, 0, 11.34, 0.54], [27.3, 0, 11.88, 0.54], [28.3, 0, 12.42, 0.54], [30.08, 2, 12.96, 0.54], [31.84, 1, 13.5, 0.54], [32.94, 1, 14.04, 0.54], [33.93, 1, 14.58, 0.54], [34.97, 2, 15.12, 0.54], [35.96, 2, 15.66, 0.54], [37.0, 0, 16.2, 0.54], [38.02, 0, 16.74, 0.54], [39.31, 1, 17.28, 0.54], [40.76, 1, 17.82, 0.54], [42.03, 1, 18.36, 0.54], [43.04, 1, 18.9, 0.54], [44.05, 1, 19.44, 0.54], [45.54, 2, 19.98, 0.54], [47.09, 2, 20.52, 0.54], [48.63, 1, 21.06, 0.54], [49.64, 2, 21.6, 0.54], [50.65, 2, 22.14, 0.54], [51.7, 0, 22.68, 0.54], [53.24, 1, 23.22, 0.54], [54.28, 0, 23.76, 0.54], [55.31, 2, 24.3, 0.54], [56.34, 0, 24.84, 0.54], [57.95, 0, 25.38, 0.54], [59.12, 1, 25.92, 0.54]], [[1.1374149659863946, 2, 0.0, 0.54], [2.1750566893424037, 1, 0.54, 0.54], [3.1727891156462587, 2, 1.08, 0.54], [4.230385487528345, 1, 1.62, 0.54], [5.248072562358277, 0, 2.16, 0.54], [6.315646258503401, 0, 2.7, 0.54], [7.373242630385487, 2, 3.24, 0.54], [9.059410430839002, 2, 3.78, 0.54], [10.30657596371882, 2, 4.32, 0.54], [11.34421768707483, 2, 4.86, 0.54], [12.421768707482993, 1, 5.4, 0.54], [14.097959183673469, 2, 5.94, 0.54], [15.365079365079366, 2, 6.48, 0.54], [16.63219954648526, 0, 7.02, 0.54], [18.318367346938775, 0, 7.56, 0.54], [19.964625850340138, 0, 8.1, 0.54], [21.221768707482994, 0, 8.64, 0.54], [23.765986394557824, 1, 9.18, 0.54], [24.863492063492064, 0, 9.72, 0.54], [26.380045351473925, 1, 10.26, 0.54], [28.146031746031746, 2, 10.8, 0.54], [29.482993197278912, 0, 11.34, 0.54], [30.410884353741498, 2, 11.88, 0.54], [31.308843537414965, 1, 12.42, 0.54], [32.20680272108844, 1, 12.96, 0.54], [33.10476190476191, 2, 13.5, 0.54], [34.02267573696145, 1, 14.04, 0.54], [35.359637188208616, 0, 14.58, 0.54], [36.25759637188209, 1, 15.12, 0.54], [37.15555555555556, 0, 15.66, 0.54], [38.05351473922902, 2, 16.2, 0.54], [39.759637188208615, 1, 16.74, 0.54], [41.11655328798186, 0, 17.28, 0.54], [42.034467120181404, 2, 17.82, 0.54], [43.78049886621315, 1, 18.36, 0.54], [46.43446712018141, 1, 18.9, 0.54], [47.332426303854874, 1, 19.44, 0.54], [49.38775510204081, 0, 19.98, 0.54], [50.445351473922905, 0, 20.52, 0.54], [52.6702947845805, 1, 21.06, 0.54], [53.56825396825397, 1, 21.6, 0.54], [54.89523809523809, 0, 22.14, 0.54], [55.79319727891156, 2, 22.68, 0.54], [56.72108843537415, 2, 23.22, 0.54], [58.48707482993197, 1, 23.76, 0.54], [59.38503401360544, 0, 24.3, 0.54]], [[1.19, 2, 0.0, 0.54], [2.93, 2, 0.54, 0.54], [3.88, 1, 1.08, 0.54], [4.78, 1, 1.62, 0.54], [6.58, 1, 2.16, 0.54], [7.48, 1, 2.7, 0.54], [8.43, 1, 3.24, 0.54], [10.55, 1, 3.78, 0.54], [11.69, 2, 4.32, 0.54], [12.71, 2, 4.86, 0.54], [13.76, 0, 5.4, 0.54], [14.96, 2, 5.94, 0.54], [17.0, 1, 6.48, 0.54], [18.07, 2, 7.02, 0.54], [19.43, 1, 7.56, 0.54], [21.1, 0, 8.1, 0.54], [22.35, 2, 8.64, 0.54], [23.32, 1, 9.18, 0.54], [24.83, 0, 9.72, 0.54], [25.87, 2, 10.26, 0.54], [26.89, 0, 10.8, 0.54], [28.48, 2, 11.34, 0.54], [29.66, 2, 11.88, 0.54], [32.02, 1, 12.42, 0.54], [33.75, 0, 12.96, 0.54], [34.79, 1, 13.5, 0.54], [36.28, 2, 14.04, 0.54], [37.24, 1, 14.58, 0.54], [38.35, 2, 15.12, 0.54], [39.29, 0, 15.66, 0.54], [40.77, 0, 16.2, 0.54], [41.9, 2, 16.74, 0.54], [42.85, 1, 17.28, 0.54], [43.95, 2, 17.82, 0.54], [44.86, 0, 18.36, 0.54], [45.9, 2, 18.9, 0.54], [47.35, 2, 19.44, 0.54], [48.28, 1, 19.98, 0.54], [49.64, 0, 20.52, 0.54], [50.72, 0, 21.06, 0.54], [51.86, 0, 21.6, 0.54], [52.83, 0, 22.14, 0.54], [53.99, 0, 22.68, 0.54], [54.99, 0, 23.22, 0.54], [56.18, 0, 23.76, 0.54], [57.96, 0, 24.3, 0.54], [59.52, 1, 24.84, 0.54]]][i]])}
function stop(){stream?.getTracks().forEach(t=>t.stop());source?.stop();ac?.close()}
addEventListener('pagehide',stop)
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
$('#start').onclick=async()=>{
 let b=$('#start');b.disabled=true;b.textContent='正在准备…'
 try{
 if(!isSecureContext||!navigator.mediaDevices)throw Error('请使用 HTTPS 或本机启动器')
 ac=new AudioContext();await ac.resume()
 stream=await navigator.mediaDevices.getUserMedia({video:{width:960,height:540},audio:false})
 video.srcObject=stream;await video.play()
 const files=await FilesetResolver.forVisionTasks('./package/wasm')
 await window.readyMP;files.wasmBinaryPath=files.wasmLoaderPath.includes("nosimd")?MP_BLOBS.wasmNoSimd:MP_BLOBS.wasmSimd; det=await HandLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:MP_BLOBS.task},runningMode:'VIDEO',numHands:2})
 frames=await Promise.all(Array.from({length:72},(_,i)=>image(i)))
 stage=await image('stage');tracks=await Promise.all(names.map((_,i)=>track(i)))
 picker=carousel(g,tracks,names,ac,i=>{song=i;change('lesson')},i=>{song=i;change('menu')})
 choose()
 $('#intro').hidden=true;requestAnimationFrame(draw)
 }catch(e){stop();b.disabled=false;b.textContent='重新开启';$('#status').textContent='请检查摄像头权限及设备占用 · '+e.message}
}
function text(s,x,y,size=18,c=ivory){g.fillStyle=c;g.textAlign='center';g.font=size+'px SimSun, serif';g.fillText(s,x,y)}
function circle([x,y],r,c=gold,end=1,fill=false){g.beginPath();g.arc(x,y,r,-Math.PI/2,Math.PI*(2*end-.5));g.strokeStyle=g.fillStyle=c;fill?g.fill():g.stroke()}
function play(buf,vol,offset=0,duration=buf.duration){
 let s=ac.createBufferSource(),gain=ac.createGain();gain.gain.value=vol;s.buffer=buf;s.connect(gain).connect(ac.destination);s.start(0,offset,duration);return s
}
function change(m){mode=m;held='';side=0;anchor=null;particles=[];flash=0;struck=-10}
function crossed(p,t){
 if(!p||Math.abs(p[0]-686)>55||Math.abs(p[1]-368)>77){side=0;return false}
 let d=p[1]-368-.48*(p[0]-686)
 if(Math.abs(d)<6)return false
 let hit=side<0&&d>0&&t-stamp<.65
 side=d;stamp=t;return hit
}
function draw(ms){
 const t=ms/1000
 if(video.currentTime!==last){
 last=video.currentTime
 hands=det.detectForVideo(video,ms).landmarks.map(h=>h.map(p=>[(1-p.x)*960,p.y*540])).sort((a,b)=>a[8][0]-b[8][0])
 }
 const pts=hands.map(h=>h[8]),[music,tones,notes]=tracks[song]
 g.clearRect(0,0,960,540);g.lineWidth=1.5
 let over=''
 function button(label,x,y,w,act){
 let on=pts.some(([a,b])=>Math.abs(a-x)<w/2&&Math.abs(b-y)<25)
 g.fillStyle=on?'#814017':'#231207df';g.fillRect(x-w/2,y-25,w,50);g.strokeStyle='#b17e43';g.strokeRect(x-w/2,y-25,w,50);text(label,x,y+6)
 if(on){over=label;if(held!==label)since=t
 let f=Math.min(1,(t-since)/.95);g.fillStyle=gold;g.fillRect(x-w/2,y+22,w*f,3)
 if(f>=1){since=t;act()}}
 }
 if(mode==='pick'){picker.render(pts,t)}else if(mode==='menu'||mode==='end'){
 let h=hands.find(h=>distance(h[4],h[8])<(anchor ? .52 : .32)*distance(h[5],h[17]))
 if(h){anchor??=[h[8][0],angle];angle=anchor[1]+(h[8][0]-anchor[0])*.115}
 else{anchor=null;angle=((angle+36)%72+72)%72-36;angle*=.84}
 g.drawImage(frames[(Math.round(angle)%72+72)%72],502,0)
 text('陕 北 说 书　 /　手 势 乐 场',243,105,17,gold)
 text(mode==='menu'?'三 弦 入 韵':'一 曲 终 了',243,188,46)
 text(mode==='menu'?'左手按弦，右手拨弦':('命中 '+score+' / '+notes.length+'　最高连击 '+best),243,239)
 text('捏合拇指与食指左右移动，松开复位',705,427,16)
 button('返回选曲 · '+names[song],243,319,220,choose)
 button('试弦开书',243,402,220,()=>change('lesson'))
 text('食指光点停留一秒即可选择',243,475,16,gold)
 }else{
 g.save();g.scale(-1,1);g.globalAlpha=.36;g.drawImage(video,-960,0,960,540);g.restore()
 g.drawImage(stage,150,82)
 let lesson=mode==='lesson',elapsed=ac.currentTime-ts
 while(!lesson&&n<notes.length&&elapsed>notes[n][0]+.30){
 if(elapsed-notes[n][0]<.55){
  feedback='错过';flash=t+.42
  particles.push(burst(t,neck[notes[n][1]],feedback,0))
 }
 n++;combo=0
 }
 let note=notes[n],k=lesson?1:note?.[1]??1,q=neck[k],ok=pts.length===2&&distance(pts[0],q)<45
 let gap=lesson?0:(note?.[0]??999)-elapsed
 if(crossed(pts[1],t)&&ok&&Math.abs(gap)<=.3){
 let a=lesson?notes.find(a=>a[1]===1):note
 play(tones,1,a[2],a[3]);struck=t;fret=k

 if(lesson){change('play');score=combo=best=n=0;ts=ac.currentTime+.8;source=ac.createBufferSource();source.buffer=music;let gain=ac.createGain();gain.gain.value=.63;source.connect(gain).connect(ac.destination);source.start(ts)}
 else{score++;n++;best=Math.max(best,++combo);feedback=Math.abs(gap)<.12?'正拍':'合拍';flash=t+.5;particles.push(burst(t,q,feedback,combo))}
 }
 for(let i=-1;i<=1;i++){
 g.beginPath();let dt=t-struck
 for(let x=268;x<=717;x+=2){let u=Math.max(0,(x-neck[fret][0])/(717-neck[fret][0]))
 g.lineTo(x,165+(x-268)*218/449+i*4+Math.sin(Math.PI*u)*Math.exp(-4.6*dt)*Math.sin(dt*(48+i*6)+.6)*9)}
 g.strokeStyle='#ffe2a9';g.stroke()}
 particles=particles.filter(p=>t-p.t<.8)
 paintBursts(g,particles,t,bridge)
 neck.forEach(p=>circle(p,8));circle(q,36,ok?green:gold);circle(bridge,36)
 if(gap<1.2)circle(bridge,36+Math.max(0,gap)*55,Math.abs(gap)<.3?green:gold)
 text(ok?'已按住':'左手食指按弦',q[0],q[1]-58,18,ok?green:gold)
 text('右手下拨 ↓',686,463)
 text(lesson?'试弦 · 双手入镜，左手按住亮圈，右手食指从上往下划过琴鼓中心':'《'+names[song]+'》　命中 '+score+' / '+notes.length+'　连击 '+combo,434,55,20)
 text(lesson?'成功拨响后自动开演 · 外圈收拢到金圈时下拨':'左手跟随亮圈，右手在双圈重合时下拨',480,513,16,gold)
 if(t<flash){
  const miss=feedback==='错过'
  text(feedback,802,290+(flash-t)*28,miss?20:25,miss?'#ff946e':gold)
  if(!miss&&combo>=2)text(combo+' 连击',802,332,16,ivory)
 }
 button('返回',877,47,108,()=>{source?.stop();choose()})
 if(mode==='play'&&!lesson&&elapsed>=music.duration)change('end')
 }
 held=over
 for(let p of pts){circle(p,11);circle(p,5,ivory,1,true)}
 requestAnimationFrame(draw)
}


})();