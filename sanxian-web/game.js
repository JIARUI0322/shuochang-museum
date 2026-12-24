import {burst,paintBursts} from './effects.js'
import {carousel} from './carousel.js'
let picker
function choose(){change('pick');picker.enter(song)}
import {FilesetResolver,HandLandmarker} from './package/vision_bundle.mjs'
const $=s=>document.querySelector(s), g=$('canvas').getContext('2d'), video=document.createElement('video')
video.muted=true;video.playsInline=true
const gold='#ffcd79', ivory='#ffeaca', green='#b9f6c8', neck=[[380,219],[460,258],[540,297]], bridge=[686,368], names=['书帽','刮大风','翻身记','花柳记']
let ac,det,frames,stage,tracks,stream,source,ts=0,mode='menu',song=0,angle=0,anchor=null,held='',since=0,last=-1,hands=[],side=0,stamp=0,struck=-10,score=0,combo=0,best=0,n=0,feedback='',flash=0,particles=[],fret=0
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
async function image(src){let i=new Image();i.src=src+'.webp';await i.decode();return i}
async function sound(src){return ac.decodeAudioData(await (await fetch(src+'.wav')).arrayBuffer())}
async function track(i){return Promise.all([sound('music'+i),sound('notes'+i),fetch(i+'.json').then(r=>r.json())])}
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
 det=await HandLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'./hand_landmarker.task'},runningMode:'VIDEO',numHands:2})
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

