"use strict";
(() => {
const D=window.TOKYO, words={
 tideLeft:['左','ひだり','hidari','左边'],
 tideRight:['右','みぎ','migi','右边']
};
Object.assign(D.words,words);
const land=['~~~~~~~~~','~~~~P~~~~','~~~~.~~~~','~~.....~~','~~A~~~B~~','~~.....~~','~~~~S~~~~'];
const timers=[1,3,7,14], day=86400000;
const dirs={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
const keys=['tideLeft','tideRight'];
const own=(x,k)=>Object.hasOwn(x,k);
const coord=(x,y)=>land[y]?.[x]||'~';
const walkable=(x,y,high)=>coord(x,y)!=='~'&&!(high&&coord(x,y)==='A');
const blank=()=>({partner:'',x:4,y:6,photo:false,complete:false,detail:false,skippedGuide:false,drill:0,check:false,exit:false,study:{}});
function clean(raw){
 const o=blank();if(!raw||typeof raw!=='object')return o;
 if(['shore','walk'].includes(raw.partner))o.partner=raw.partner;
 for(const k of ['photo','complete','detail','skippedGuide','check','exit'])o[k]=raw[k]===true;
 if(o.complete)o.photo=true;
 if(walkable(raw.x,raw.y,o.photo)&&Number.isInteger(raw.x)&&Number.isInteger(raw.y)){o.x=raw.x;o.y=raw.y;}
 if(Number.isInteger(raw.drill))o.drill=Math.min(2,Math.max(0,raw.drill));
 for(const k of keys){
  const v=raw.study?.[k];if(!v||typeof v!=='object')continue;
  const n=(x,max)=>Number.isInteger(x)?Math.max(0,Math.min(max,x)):0;
  o.study[k]={field:v.field===true,station:v.station===true,stage:n(v.stage,4),misses:n(v.misses,999),due:Number.isFinite(v.due)?Math.max(0,v.due):0};
 }
 return o;
}
const tried=(o,key)=>o.study[key]??={field:false,station:false,stage:0,misses:0,due:0};
const opposite=k=>k==='tideLeft'?'tideRight':'tideLeft';
const randomized=()=>Math.random()<.5?keys:keys.slice().reverse();
const statusWord=v=>v?.stage>=4?'复习稳定':v?.field&&v?.station?'两处都独立用过':v?.field||v?.station?'还要换个场景再试':'尚未独立用对';
function assess(o,key,context,{correct,assisted,now=Date.now()}){
 const v=tried(o,key);
 if(!correct){v.misses=Math.min(999,v.misses+1);v.stage=0;v.due=now+day;return;}
 if(assisted){if(!v.due)v.due=now+day;return;}
 if(context==='field'||context==='station'){
  v[context]=true;
  if(!v.due)v.due=now+day;
 }else if(context==='review'&&v.due&&v.due<=now){
  v.stage=Math.min(4,v.stage+1);v.due=now+timers[v.stage-1]*day;
 }
}
function create({S,el,b,show,close,put,audio,review,pronounce,learn,hint,back,toShop,toStation}){
 const state=()=>S().c7.tide;
 const text=(msg,cls='caption')=>el('p',msg,cls);
 function remember(k){if(!S().review[k])learn(k,false);}
 function feedback(k,context,correct,assisted){
  remember(k);assess(state(),k,context,{correct,assisted});if(!correct)review(k,false);put();
 }
 function voice(k,p){return pronounce(words[k][0],p);}
 function intro(){
  show('潮线 · 找回漂走的相片',p=>{
   p.append(text('一阵风把店主的旧照片吹出纸套。它卡在潮池外侧的蓝绳下。路线是游戏里的虚构地形：捡起照片时潮水上涨，回程要改道，不用抢现实时间。','tide-copy'));
   p.append(b('让毕姆留在岸上看路',()=>choose('shore')),b('让毕姆跟我一起找',()=>choose('walk')),b('先不下去，继续剧情',()=>{close();toShop();}));
  });
 }
 function choose(partner){
  state().partner=partner;put();if(state().drill<2)lesson();else board();
 }
 function entry(){
  if(state().complete){show('潮池 · 已找回旧相片',p=>p.append(text('上次找回的照片还在手帐里。重走不会清掉方向词记录。'),b('重走潮池',()=>{Object.assign(state(),{partner:'',x:4,y:6,photo:false,complete:false,detail:false});put();intro();}),b('去照相馆',()=>{close();toShop();})));return;}
  if(!state().partner){intro();return;}
  if(state().drill<2&&!state().skippedGuide){lesson();return;}
  board();
 }
 function lesson(fromJournal=false){
  show('先认两个方向',p=>{
   const row=el('div',null,'tide-duo');p.append(text('人往前站，左手边是「ひだり」，右手边是「みぎ」。先听一下，再跟着走，不计成绩。','tide-copy'),row);
   for(const k of keys){remember(k);const w=words[k],card=el('section',null,'tide-teach');card.append(el('strong',w[0]+' · '+w[1]),text(w[2]+' · '+w[3]),b(audio.voiceLabel(w[0]),()=>voice(k,card)));row.append(card);}
   p.append(b('先跟着提示走两步',()=>route('guided',fromJournal?journal:board)),fromJournal?b('返回方向手帐',journal):b('先去探索，不计方向成绩',()=>{state().skippedGuide=true;put();board();}),b('关闭',close));
  });
 }
 function route(mode,guidedReturn=board){
  const isGuided=mode==='guided',isStation=mode==='station',isReview=mode==='review',isPractice=mode==='practice';
  const eligible=isReview?randomized().filter(k=>state().study[k]?.due&&state().study[k].due<=Date.now()):isGuided?keys.slice(state().drill===1?1:0):randomized();
  if(!eligible.length){journal();return;}
  let count=0,assisted=false,miss=false,locked=false,usedAudio=false;
  function finish(){
   if(mode==='field'){state().check=true;put();board();}
   else if(isStation){state().exit=true;put();show('找到月台出口',p=>p.append(text('你把海边听到的方向用在了新地方。用过提示的路线仍能通过，但不会算成独立走对。'),b('回到返程车厢',()=>{close();toStation();}),b('查看方向复习',journal)));}
   else if(isReview||isPractice)journal();else guidedReturn();
  }
  function draw(){
   const k=eligible[count],w=words[k];
   show(isGuided?'跟着走 · '+(count+1)+' / '+eligible.length:isStation?'车站出口 · '+(count+1)+' / '+eligible.length:(isReview||isPractice)?'回想方向 · '+(count+1)+' / '+eligible.length:'潮池岔道 · '+(count+1)+' / '+eligible.length,p=>{
    const line=text(isGuided?w[1]+' = '+w[3]:'先听方向，再移动小云。','tide-copy');p.append(line);
    if(!audio.hasVoice(w[0])){assisted=true;line.textContent=w[1]+' · '+w[3]+'（仅文字，不计听辨）';}
    const msg=text('','tide-feedback');msg.setAttribute('aria-live','polite');
    const field=el('div',null,'tide-lane '+(isStation?'station-lane':''));field.tabIndex=0;field.setAttribute('aria-label','用左右方向键或者点左右通道');
    const left=b('左道',()=>move('tideLeft'),'tide-door'),center=el('span','小云','tide-lane-player'),right=b('右道',()=>move('tideRight'),'tide-door');
    if(isGuided){(k==='tideLeft'?left:right).classList.add('guided');}
    field.append(left,center,right);
    field.onkeydown=e=>{const choice=e.key==='ArrowLeft'?'tideLeft':e.key==='ArrowRight'?'tideRight':null;if(choice){e.preventDefault();move(choice);}};
    const controls=el('div',null,'tide-tools');
    if(audio.hasVoice(w[0]))controls.append(b('听方向',()=>{usedAudio=true;voice(k,controls)}));
    if(!isGuided)controls.append(b('显示假名提示',()=>{if(locked)return;assisted=true;line.textContent=w[1]+'（'+w[3]+'）';(k==='tideLeft'?left:right).classList.add('guided');}));
    p.append(controls,field,msg);
    const forward=b('继续',()=>{count++;assisted=false;miss=false;locked=false;usedAudio=false;if(count>=eligible.length)finish();else draw();});forward.hidden=true;p.append(forward);
    function move(choice){
     if(locked)return;
     if(!isGuided&&!assisted&&!usedAudio){msg.textContent='先听一下，或者打开假名提示。';return;}
     if(choice!==k){if(!isGuided&&!miss)feedback(k,mode,false,assisted);miss=true;msg.textContent='这边不对。再听一次，想不起来可以开提示。';audio.fx('tap');return;}
     locked=true;if(isGuided){state().drill=Math.min(2,state().drill+1);put();}
     else feedback(k,mode,true,assisted||miss);
     field.classList.add(choice==='tideLeft'?'walk-left':'walk-right');left.disabled=true;right.disabled=true;audio.fx('step');
     msg.textContent=w[1]+' · '+w[3]+(isGuided?'':assisted||miss?'。这步通过了，留待独立复习。':'。这次是你自己听对的。');forward.hidden=false;forward.focus();
    }
    p.append(b(isStation?'先上车，不计学习成绩':(isReview||isPractice)?'下次再复习':'先继续走，不计这次成绩',isStation?()=>{close();toStation()}:(isReview||isPractice)?journal:isGuided?guidedReturn:board));
   });
  }
  draw();
 }
 function board(){
  const t=state();
  if(!t.partner){intro();return;}
  show('潮池 · '+(t.photo?'涨潮回程':'退潮探索'),p=>{
   const wrap=el('div',null,'tide-board');wrap.tabIndex=0;wrap.setAttribute('aria-label','潮池地图，可用方向键移动');
   const caption=text(t.photo?'照片拿到了。西侧短路已经没入水里，看看还有哪里能绕回岸边。':'走到上方蓝绳处取照片。浅色石板能踩，深色水面不能走。','tide-copy');
   const report=text('','tide-feedback');report.setAttribute('aria-live','polite');
   const grid=el('div',null,'tide-grid'),cells=[];wrap.append(grid);
   for(const [y,row] of land.entries())for(const [x,tile] of [...row].entries()){
    const cell=el('div',null,'tide-cell');cell.dataset.tile=tile;cells.push({cell,x,y,tile});grid.append(cell);
    cell.onpointerdown=e=>{if(e.button!==0)return;const dx=x-t.x,dy=y-t.y;if(Math.abs(dx)+Math.abs(dy)===1){e.preventDefault();move(dx,dy);}};
   }
   const actor=el('span','云','tide-token');actor.setAttribute('aria-hidden','true');grid.append(actor);
   const pad=el('div',null,'tide-pad');pad.setAttribute('aria-label','移动小云');
   for(const [name,icon,[x,y]] of [['向上','↑',[0,-1]],['向左','←',[-1,0]],['向下','↓',[0,1]],['向右','→',[1,0]]]){
    const bt=b(icon,e=>{if(e.detail===0)move(x,y);},'tide-step');bt.setAttribute('aria-label',name);bt.dataset.dir=name;
    let timer;
    function cancel(){clearTimeout(timer);}
    function repeat(){if(!pad.isConnected||!pad.closest('dialog')?.open)return;move(x,y);timer=setTimeout(repeat,125);}
    bt.onpointerdown=e=>{if(e.button!==0)return;bt.setPointerCapture(e.pointerId);cancel();move(x,y);timer=setTimeout(repeat,340);};
    for(const ev of ['pointerup','pointercancel','lostpointercapture','pointerleave'])bt.addEventListener(ev,cancel);
    pad.append(bt);
   }
   function paint(){
    wrap.classList.toggle('high',t.photo);
    actor.style.setProperty('--tx',t.x);actor.style.setProperty('--ty',t.y);
    wrap.dataset.position=t.x+','+t.y;
    for(const {cell,x,y,tile} of cells){
     const label=tile==='S'?'岸边':tile==='P'&&!t.photo?'相片':!t.detail&&((t.partner==='shore'&&x===2&&y===3)||(t.partner==='walk'&&x===6&&y===3))?'线索':'';
     cell.textContent=label;
    }
   }
   function move(dx,dy){
    if(!wrap.isConnected||!wrap.closest('dialog')?.open||t.complete)return;
    const x=t.x+dx,y=t.y+dy;
    if(!walkable(x,y,t.photo)){
     report.textContent=coord(x,y)==='A'?'这条短路淹了。从右边绕。':'这里是水，换一块石板走。';return;
    }
    t.x=x;t.y=y;audio.fx('step');report.textContent='';
    if(!t.detail&&t.partner==='shore'&&x===2&&y===3){t.detail=true;report.textContent='毕姆在岸上看到蓝绳末端绕了个圈：他指给你看，照片就在绳结下。';}
    if(!t.detail&&t.partner==='walk'&&x===6&&y===3){t.detail=true;report.textContent='毕姆蹲下摸到右边木桩上的旧刻痕：涨潮时，这条是回岸的小路。';}
    if(x===4&&y===1&&!t.photo){t.photo=true;caption.textContent='照片拿到了！潮水漫上来了。看看哪条路还能通回岸边。';report.textContent='你听见水拍在刚才的石板上。';audio.fx('take');}
    if(x===4&&y===6&&t.photo){t.complete=true;put();landed();return;}
    put();paint();
   }
   p.onkeydown=e=>{if(!wrap.isConnected||!wrap.closest('dialog')?.open)return;const d=dirs[e.key];if(d){e.preventDefault();move(...d);}};
   p.append(caption,wrap,pad,report);
   if(!t.photo&&t.drill<2)p.append(b('看方向教学',()=>lesson()));
   if(!t.check)p.append(b('和毕姆练听方向（可跳过）',()=>route('field')));
   p.append(b('回岸上休息，保留位置',()=>{p.onkeydown=null;close();back();}),b('先跳过潮池，去照相馆',()=>{p.onkeydown=null;close();toShop();}));
   paint();wrap.focus({preventScroll:true});
  });
 }
 function landed(){
  show('回到岸上 · 照片找回来了',p=>{
   p.append(text(state().partner==='shore'?'毕姆把外套摊开帮你吸掉照片上的水。「我在岸上看得清，你踩过去的时候，我可不敢眨眼。」':'毕姆把照片交回你手里，自己去捞漂开的空纸套。「这回没一个人往前冲，对吧？」','tide-copy'));
   p.append(b('带照片去照相馆',()=>{close();toShop()}),b('回岸上',()=>{close();back()}));
  });
 }
 function journal(){
  show('方向词 · 独立练习与隔天复习',p=>{
   const t=state();p.append(text('提示版不算掌握。海边、车站各有一次实际运用；之后按 1／3／7／14 天复习。当天可以随便练，不会刷高进度。','tide-copy'));
   for(const k of keys){
    const v=t.study[k],w=words[k];
    const desc=v?.due?(v.due<=Date.now()?'今天该复习':'下次：'+new Date(v.due).toLocaleDateString('zh-CN')):'还没安排复习';
    p.append(text(w[0]+'（'+w[1]+'） · '+statusWord(v)+' · '+desc));
   }
   if(keys.some(k=>t.study[k]?.due&&t.study[k].due<=Date.now()))p.append(b('复习到期／易混的方向',()=>route('review')));
   p.append(b('现在练听辨，不刷复习进度',()=>route('practice')),b('跟着提示重新练',()=>lesson(true)),b('先合上手帐',close));
  });
 }
 return {entry,journal,station:()=>route('station')};
}
window.TokyoTide={blank,clean,create,walkable,assess};
})();
