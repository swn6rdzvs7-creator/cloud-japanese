"use strict";
(() => {
const K=window.KanaSchool,paths=window.KanaStrokes,svgNS='http://www.w3.org/2000/svg';
function create({S,el,b,show,close,put,pronounce}){
 const all=(m,i)=>K.chars.filter(c=>c.row===i);
 function open(m=S().pro.last.m,i=S().pro.last.row,selected){const set=all(m,i);write(m,i,selected||set[0]);}
 function write(m,i,c){const symbol=c[m],st=paths[symbol],strokes=[];let active=null,guide=true,ctx,anim=0;
  show('手机手写 · '+(m==='h'?'平假名':'片假名'),p=>{
   p.append(el('p','先看笔顺，再用手指沿底稿描。想练记忆就关掉底稿，写完再打开对照。','caption'));
   const labels=el('div',null,'kana-choices');
   for(const k of all(m,i)){const bt=b(k[m],()=>write(m,i,k),'kana-pick');bt.lang='ja';bt.setAttribute('aria-pressed',String(k===c));labels.append(bt)}
   p.append(labels);const info=el('p',symbol+' · '+c.r+' · '+st.length+' 笔','caption');p.append(info,b('听真人发音',()=>pronounce(symbol,p)));
   const pad=el('div',null,'write-pad'),can=el('canvas');can.width=520;can.height=520;can.setAttribute('aria-label','手写区，使用手指或鼠标书写 '+symbol);
   const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 109 109');svg.setAttribute('aria-hidden','true');svg.classList.add('write-guide');
   for(const d of st){const path=document.createElementNS(svgNS,'path');path.setAttribute('d',d);path.setAttribute('pathLength','1');svg.append(path);}
   pad.append(svg,can);p.append(pad);ctx=can.getContext('2d');
   const status=el('p',(S().pro.written[symbol]||0)?'已经写过 '+S().pro.written[symbol]+' 次。':'练习记录只数写过几次，不给笔迹打分。','caption');status.setAttribute('role','status');p.append(status);
   const tools=el('div',null,'write-tools');
   const toggle=b('隐藏底稿 · 默写',()=>{guide=!guide;svg.toggleAttribute('hidden',!guide);can.setAttribute('aria-label',guide?'手写区，使用手指或鼠标书写 '+symbol:'手写区，写出读作 '+c.r+' 的假名');pad.classList.toggle('blank-guide',!guide);toggle.textContent=guide?'隐藏底稿 · 默写':'显示底稿 · 对照';info.textContent=guide?symbol+' · '+c.r+' · '+st.length+' 笔':'默写 · '+c.r;labels.hidden=!guide;},'kana-voice');
   const see=b('演示笔顺',()=>{if(!guide)toggle.click();const version=++anim;
    [...svg.children].forEach((path,j)=>{for(const a of path.getAnimations())a.cancel();if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
     path.animate([{stroke:'#17334e',strokeDasharray:'1',strokeDashoffset:1,opacity:.95},{stroke:'#17334e',strokeDasharray:'1',strokeDashoffset:0,opacity:.95}],{duration:560,delay:j*570,fill:'forwards'});
    }else{path.animate([{opacity:.4},{opacity:.95}],{duration:250,delay:j*260,fill:'forwards'})}});status.textContent='演示按第 1 笔到第 '+st.length+' 笔播放。';setTimeout(()=>{if(status.isConnected&&anim===version)status.textContent='可以沿底稿描，或隐藏底稿试试。'},Math.min(6200,st.length*590));},'kana-voice');
   const undo=b('撤销一笔',()=>{if(!active){strokes.pop();repaint();save.disabled=!strokes.some(x=>x.length>=4)}},'kana-voice');
   const clear=b('清空',()=>{if(!active){strokes.length=0;repaint();save.disabled=true}},'kana-voice');
   const save=b('记下这次练习',()=>{if(!strokes.some(x=>x.length>=4)||save.disabled)return;const w=S().pro.written;w[symbol]=Math.min(999,(w[symbol]||0)+1);put();save.disabled=true;status.textContent='练习已记下：'+symbol+' 写过 '+w[symbol]+' 次。打开底稿看看位置和大小。'});
   save.disabled=true;tools.append(see,toggle,undo,clear);p.append(tools,save,b('回手写目录',menu),b('合上写字本',close));
   function repaint(){if(!ctx)return;ctx.clearRect(0,0,520,520);ctx.lineWidth=12;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#203b56';ctx.fillStyle='#203b56';
    for(const path of strokes){const [x,y]=path[0];ctx.beginPath();if(path.length<2){ctx.arc(x*520,y*520,5,0,Math.PI*2);ctx.fill();continue}ctx.moveTo(x*520,y*520);for(const [u,v] of path.slice(1))ctx.lineTo(u*520,v*520);ctx.stroke();}}
   const point=e=>{const r=can.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]};
   can.addEventListener('pointerdown',e=>{if(active||e.button!==0||strokes.length>=50)return;const ink=[point(e)];strokes.push(ink);active={id:e.pointerId,ink};can.setPointerCapture(e.pointerId);repaint()});
   can.addEventListener('pointermove',e=>{if(active?.id!==e.pointerId||active.ink.length>=1800)return;const next=point(e),last=active.ink.at(-1);if(Math.hypot(next[0]-last[0],next[1]-last[1])>.002)active.ink.push(next);repaint()});
   const end=e=>{if(active?.id===e.pointerId){if(e.type==='pointercancel')strokes.pop();active=null;save.disabled=!strokes.some(x=>x.length>=4);repaint()}};
   can.addEventListener('pointerup',end);can.addEventListener('pointercancel',end);can.addEventListener('lostpointercapture',end);
  });}
 function menu(m=S().pro.last.m){if(m!=='h'&&m!=='k')m=S().pro.last.m;show('序章 · 写字本',p=>{
  p.append(b('平假名手写',()=>menu('h')),b('片假名手写',()=>menu('k')));
  for(let i=0;i<K.rows.length;i++){const cs=all(m,i),n=cs.filter(c=>S().pro.written[c[m]]).length;p.append(b(cs.map(c=>c[m]).join('・')+'　练过 '+n+'/'+cs.length,()=>open(m,i)))}
  const credit=el('a','笔顺资料来源','caption');credit.href='./kana-strokes-credit.txt';credit.target='_blank';credit.rel='noopener';p.append(credit,b('回到房间',close));});}
 return {open,menu};
}
window.KanaWriting={create};
})();
