"use strict";
(() => {
const W=440,H=215,clamp=(a,l,h)=>Math.min(h,Math.max(l,a));
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function mini({el,b,show,close,audio}){
 function root(p,label){
  const base=el('div',null,'fest-board'),can=el('canvas');can.width=W;can.height=H;
  base.setAttribute('aria-label',label);base.append(can);p.append(base);return{base,can,g:can.getContext('2d')};
 }
 function ticker(canvas,draw){const start=performance.now();function step(t){if(!canvas.isConnected)return;draw((t-start)/1000);requestAnimationFrame(step)}requestAnimationFrame(step)}
 function fish(report){
  show('金魚すくい · 捞金鱼',p=>{
   p.append(el('p','把纸网按进水里，等鱼游到网中央就松手。泡太久，纸会湿破。可以免费练三张网，不用真的把鱼带走。','fest-copy'));
   const {can,g}=root(p,'捞金鱼水盆：可在水面上按住、拖动、松手');can.style.touchAction='none';
   const read=el('p','还没下网','fest-meter');read.setAttribute('aria-live','polite');
   const bar=el('div',null,'fest-controls');p.append(read,bar);
   const fishies=Array.from({length:5},(_,i)=>({i,y:49+i*27,v:[.52,.72,.46,.59,.65][i],h:[29,16,39,25,17][i],color:['#e79942','#ff734e','#ffb287','#ffe0b5','#ec742e'][i]}));
   let score=0,tries=3,pos=null,now=0,held=null,over=false,prev=-1,safeTarget=null,caught=new Set();
   const loc=(f,t)=>({x:W*.5+Math.sin(f.i*1.13+t*f.v)*(139+f.i*10),y:f.y+Math.cos(f.i*1.8+t*.96)*f.h*.48,dir:Math.sign(Math.cos(f.i*1.13+t*f.v))||1});
   const text=extra=>{read.textContent='捞到 '+score+' 条 · 剩 '+tries+' 张纸网'+(extra?'｜'+extra:'')};
   function done(){over=true;text(score?'鱼都轻轻放回水里了。':'水面又安静下来。');report(score);bar.replaceChildren(b('再练一轮',()=>fish(report)),b('收网，回祭典',close));}
   function release(target){
    if(over||held===null)return;
    const soak=now-held;held=null;tries--;
    const hit=soak<=2.45&&soak>=.18&&fishies.find(f=>!caught.has(f.i)&&Math.hypot(loc(f,now).x-target.x,loc(f,now).y-target.y)<32);
    if(hit){caught.add(hit.i);score++;audio.fx('take');text('捞到啦！');}
    else{audio.fx('rustle');text(soak>2.45?'泡太久，纸网破了。':'鱼溜走啦，可以慢点再试。');}
    if(tries===0)done();else action.textContent='用按钮放网';
   }
   function xy(e){const r=can.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
   can.addEventListener('pointerdown',e=>{if(over||held!==null||e.button!==0)return;can.setPointerCapture(e.pointerId);held=now;pos=xy(e);text('按住时可以挪网，等鱼游近。');});
   can.addEventListener('pointermove',e=>{if(held!==null&&safeTarget===null&&can.hasPointerCapture(e.pointerId))pos=xy(e)});
   can.addEventListener('pointerup',e=>{if(held!==null&&safeTarget===null)release(xy(e));});
   can.addEventListener('pointercancel',()=>{if(safeTarget===null){held=null;pos=null;text('网收回了。')}});
   const action=b('用按钮放网',()=>{
    if(over)return;
    if(held===null){const choice=fishies.find(f=>!caught.has(f.i));safeTarget=choice.i;held=now;pos=loc(choice,now);action.textContent='捞起来';text('稳住纸网，半拍后再捞。');}
    else if(safeTarget!==null){const f=fishies[safeTarget];const actual=loc(f,now);if(now-held<.22){text('再等半拍，鱼就游进来了。');return;}safeTarget=null;release(actual);}
   });bar.append(action,b('回祭典',close));text('鱼游进网中央时，松手。');
   function drawFish(f,t){const {x,y,dir}=loc(f,t);g.save();g.translate(x,y);g.scale(dir,1);g.rotate(Math.sin(t*2.4+f.i)*.12);g.fillStyle=f.color;
    g.beginPath();g.ellipse(1,0,13,6.2,.1,0,Math.PI*2);g.fill();
    g.globalAlpha=.82;g.beginPath();g.moveTo(-8,0);g.quadraticCurveTo(-18,10,-24,5+Math.sin(t*11+f.i)*3);g.lineTo(-17,0);g.lineTo(-24,-8);g.quadraticCurveTo(-13,-9,-8,0);g.fill();
    g.globalAlpha=.9;g.fillStyle='#ffe4a4';g.beginPath();g.ellipse(1,-2,8,1.6,0,0,Math.PI*2);g.fill();g.fillStyle='#26323b';g.beginPath();g.arc(9,-1.5,1.5,0,7);g.fill();g.restore();}
   ticker(can,t=>{
    now=t;if(safeTarget!==null)pos=loc(fishies[safeTarget],t);
    const wet=held===null?0:now-held;
    if(held!==null&&wet>2.55){safeTarget=null;release(pos||{x:-100,y:-100});}
    if(held!==null&&Math.floor(wet*4)!==prev){prev=Math.floor(wet*4);can.style.setProperty('--wet',clamp(wet/2.5,0,1));}
    const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#16424f');bg.addColorStop(1,'#10303c');g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<14;i++){g.strokeStyle=i%4===0?'#f9df8855':'#b4e9e137';g.beginPath();const y=12+i*15;g.moveTo(8,y);g.bezierCurveTo(105,y+14*Math.sin(t+i),290,y-19*Math.cos(i+t*.8),W-8,y);g.stroke()}
    fishies.filter(f=>!caught.has(f.i)).forEach(f=>drawFish(f,t));
    if(held!==null&&pos){g.strokeStyle=wet<1.9?'#fee8b6':'#f09273';g.lineWidth=3;g.fillStyle='#fdf6d744';g.beginPath();g.ellipse(pos.x,pos.y,29,22,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(pos.x+22,pos.y+14);g.lineTo(pos.x+64,pos.y+49);g.stroke();g.lineWidth=1;}
   });
  });
 }
 function rings(report){
  show('輪投げ · 套圈',p=>{
   p.append(el('p','瞄准会来回晃。点一下锁住横向位置，再看力度条变到金色区域时出手。三次里套中两次，就能领限定纪念品。','fest-copy'));
   const {can,g}=root(p,'套圈瞄准画面');const status=el('p','第 1 / 3 圈 · 等瞄准线对准其中一根木桩。','fest-meter');status.setAttribute('aria-live','polite');
   const controls=el('div',null,'fest-controls'), guide=el('p','瞄准线发亮时可以锁住。','fest-guide');p.append(status,guide,controls);const pins=[115,220,325];let now=0,aim=220,saved=0,lockedAt=0,power=0,mode=0,toss=0,hit=0,flight=0,land=0;
   function settle(){
    const d=Math.min(...pins.map(x=>Math.abs(x-saved))),ok=d<28&&power>=.40&&power<=.75;
    land=now;mode=2;toss++;if(ok){hit++;audio.fx('bell');}else audio.fx('take');
    status.textContent=(ok?'套中了！':'差一点。')+' 已中 '+hit+' 圈 · 已扔 '+toss+' / 3。';
    if(toss===3){report(hit);controls.replaceChildren(b('再玩一轮',()=>rings(report)),b('回祭典',close));}
    else item.textContent='准备下一圈';
   }
   const item=b('锁住方向',()=>{if(!mode){saved=aim;lockedAt=now;power=0;mode=1;item.textContent='扔出去';status.textContent='等力度条进金色区，再扔。';}
    else if(mode===1){mode=3;flight=now;item.disabled=true;item.textContent='套圈飞出去了';}
    else if(mode===2){mode=0;item.textContent='锁住方向';status.textContent='第 '+(toss+1)+' / 3 圈 · 再瞄准一根木桩。';}});
   const assist=b('调慢瞄准速度',()=>{slow=!slow;assist.textContent=slow?'恢复正常速度':'调慢瞄准速度';});
   let slow=reduced(),last=0,clock=0;controls.append(item,assist,b('回祭典',close));
   ticker(can,t=>{
    now=t;clock+=Math.max(0,t-last)*(slow?.47:1);last=t;
    if(mode===0)aim=220+Math.sin(clock*1.6)*138;
    if(mode===1)power=(1-Math.cos((t-lockedAt)*(slow?2:3.5)))/2;
    if(mode===3&&t-flight>.45){settle();item.disabled=false;}
    const nearPin=Math.min(...pins.map(x=>Math.abs(x-aim)))<26, goodPower=power>=.40&&power<=.75;
    const ready=mode===0?nearPin:mode===1?goodPower:false;
    item.classList.toggle('fest-ready',ready);
    const cue=mode===0?(nearPin?'已经对准一根木桩。':'等瞄准线靠近木桩。'):mode===1?(goodPower?'力度刚好，可以出手。':'等力度进金色区。'):'';
    if(guide.textContent!==cue)guide.textContent=cue;
    const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#292942');bg.addColorStop(1,'#654d43');g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.fillStyle='#88624c';g.fillRect(25,102,W-50,51);g.fillStyle='#674a3c';g.fillRect(26,149,W-52,9);
    pins.forEach((x,i)=>{g.fillStyle='#141a2e67';g.beginPath();g.ellipse(x+3,142,29,6,0,0,7);g.fill();
       g.fillStyle='#b9744a';g.fillRect(x-7,67,14,69);g.fillStyle='#e1a778';g.fillRect(x-6,68,4,64);g.fillStyle=['#ffd38c','#f29f81','#a8d7de'][i];
       g.beginPath();g.ellipse(x,68,7,3.2,0,0,7);g.fill();});
    const x=mode===0?aim:saved;g.strokeStyle='#fad783';g.lineWidth=2;g.setLineDash([3,6]);g.beginPath();g.moveTo(x,31);g.lineTo(x,153);g.stroke();g.setLineDash([]);
    g.fillStyle='#171923';g.fillRect(55,178,330,10);g.fillStyle='#be9252';g.fillRect(55+330*.40,178,330*.35,10);
    g.fillStyle='#ffe2a4';if(mode!==0)g.fillRect(55+330*power-3,174,6,19);
    const d=mode===3?clamp((t-flight)/.45,0,1):mode===2&&t-land<1?1:0;
    g.strokeStyle='#ffe7ae';g.lineWidth=4;g.beginPath();g.ellipse(x,166-d*51-(d<1?Math.sin(d*Math.PI)*90:0),19-d*5,9-d*2,0,0,7);g.stroke();
   });
  });
 }
 return {fish,rings};
}
function bursts(can,audio){
 const g=can.getContext('2d');let token=0;
 function stop(){token++;can.hidden=true;g.clearRect(0,0,can.width,can.height)}
 function play(place,done){
  const id=++token;can.hidden=false;const w=can.width=Math.min(1200,Math.max(350,can.clientWidth)),h=can.height=Math.min(780,Math.max(280,can.clientHeight));
  const calm=reduced(),points=[{x:.31,y:.25,t:.6,c:'255,205,126'},{x:.68,y:.33,t:1.7,c:'240,147,179'},{x:.54,y:.17,t:2.8,c:'178,222,254'},{x:.24,y:.34,t:4.15,c:'250,161,124'},{x:.72,y:.22,t:4.6,c:'255,209,141'}];
  const start=performance.now();let sounded=-1;
  function frame(t){if(id!==token)return;const e=(t-start)/1000;g.clearRect(0,0,w,h);g.globalCompositeOperation='screen';
   for(const [idx,o] of points.entries()){
    const a=e-o.t;if(a<-.35||a>2.1)continue;const x=(o.x+(place==='grass'?.045:-.025))*w,y=o.y*h;
    if(a<0){if(!calm){g.fillStyle='#ffe3a8';g.fillRect(x,y-a*h*1.05,2,5);}continue;}
    if(idx>sounded){audio.fx('firework');sounded=idx;}
    const R=Math.min(w,h)*.22*(calm?.94:Math.pow(a/2.1,.68)),count=52;
    for(let i=0;i<count;i++){const angle=i/count*Math.PI*2+(idx*.8),r=R*(.62+(i%4)*.126),px=x+Math.cos(angle)*r,py=y+Math.sin(angle)*r+a*a*(calm?1:10);
      g.strokeStyle='rgba('+o.c+','+(Math.max(0,1-a/2.18)*(i%3===0?1:.72))+')';g.lineWidth=i%4===0?1.8:1;g.beginPath();g.moveTo(px,py);g.lineTo(px-Math.cos(angle)*(calm?4:10),py-Math.sin(angle)*7);g.stroke();}
   }
   g.globalCompositeOperation='source-over';if(e<6.85)requestAnimationFrame(frame);else{stop();done?.();}
  }
  requestAnimationFrame(frame);
 }
 return {play,stop};
}
window.TokyoFestivalGames={mini,bursts};
})();
