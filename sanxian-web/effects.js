export function burst(t,point,kind,combo){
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

export function paintBursts(ctx,events,now,bridge){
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
