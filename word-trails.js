"use strict";
(() => {
 const levels=[
  {id:'look',name:'认出日语',size:3,note:'看日语，选出中文意思。'},
  {id:'recall',name:'倒着想一遍',size:6,note:'看中文，从日语里找出答案。'},
  {id:'mix',name:'东京词汇巡回',size:9,note:'中日互换，把在不同地方遇见的词串起来。'}
 ];
 const blank=()=>({passed:{},missed:[]});
 function clean(x,words){const s=blank();for(const l of levels)if(x?.passed?.[l.id]===true)s.passed[l.id]=true;
  if(Array.isArray(x?.missed))s.missed=[...new Set(x.missed.filter(k=>Object.hasOwn(words,k)))];return s}
 function shuffle(a,rng=Math.random){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
 function options(words,key,rev,pool,rng=Math.random){const col=rev?0:3,seen=new Set([words[key][col]]),rows=[key];
  for(const k of [...shuffle(pool,rng),...shuffle(Object.keys(words),rng)]){const v=words[k]?.[col];if(!v||seen.has(v))continue;seen.add(v);rows.push(k);if(rows.length===3)break}
  return shuffle(rows,rng);
 }
 function create({S,words,show,b,el,put,pronounce,voiceLabel,hasVoice,diary,mark}){
  const st=()=>S().trails, seen=()=>Object.keys(S().review);let run=null;
  const msg=(p,t)=>{const a=el('p',t,'fresh');a.setAttribute('role','status');p.append(a)};
  function menu(){run=null;show('词汇本 · 闯关',p=>{
   const n=seen().length;p.append(el('p','你在东京遇见的 '+n+' 个词就是题库。单独练习，不花钱，也不影响剧情。','caption'));
   levels.forEach((l,i)=>{const can=n>=l.size&&(!i||st().passed[levels[i-1].id]);const row=el('div',null,'entry');row.append(el('strong',l.name+(st().passed[l.id]?' · 已过关':'')),el('div',l.note+' '+(!can?'需要 '+l.size+' 个已收录词'+(i?'，并通过上一关。':'。'):''),'caption'));
    const bt=b(can?'开始练习':'尚未解锁',()=>start(l));bt.disabled=!can;row.append(bt);if(can)row.append(b('先翻看这一轮的词',()=>prepare(l)));p.append(row)});
   if(st().missed.length)p.append(b('先练错词 · '+st().missed.length+' 个',()=>start({id:'missed',name:'错词回炉'},st().missed.slice(0,9))));
   p.append(b('返回词汇本',diary));});}
  function pick(l,pool=seen()){const miss=shuffle(st().missed.filter(k=>pool.includes(k)));return [...miss,...shuffle(pool.filter(k=>!miss.includes(k)))].slice(0,l.size)}
  function prepare(l){const set=pick(l);show(l.name+' · 先认词',p=>{
   p.append(el('p','这页可以看释义、听发音。准备好了再开始，答题时这页会收起来。','caption'));
   for(const key of set){const w=words[key],row=el('div',null,'entry');row.append(el('strong',w[0]===w[1]?w[0]:w[0]+'　'+w[1]),el('p',w[3],'caption'),hasVoice(w[0])?b(voiceLabel(w[0]),()=>pronounce(w[0],row)):el('small','暂缺发音示范','caption'));
    const rom=el('p',w[2],'caption');rom.hidden=true;row.append(b('看看罗马音',()=>{rom.hidden=!rom.hidden}),rom);p.append(row);}
   p.append(b('开始这一轮',()=>start(l,set)),b('回闯关目录',menu));});}
  function start(l,keys){const pool=seen(),set=keys||pick(l,pool);if(!set.length){menu();return}
   run={l,set,i:0,correct:0,errors:[],result:null,pool,opts:null,choice:null};question()}
  function answer(key){const r=run;if(!r||r.result!==null)return;const target=r.set[r.i],ok=key===target;r.result=ok;r.choice=key;
   if(ok){r.correct++;st().missed=st().missed.filter(k=>k!==target)}else{r.errors.push(target);if(!st().missed.includes(target))st().missed.push(target)}
   mark(target,ok);put();question()}
  function question(){const r=run;if(!r)return;if(r.i>=r.set.length){finish();return}
   const key=r.set[r.i],w=words[key],rev=r.l.id==='recall'||(r.l.id==='mix'&&r.i%2===1);if(!r.opts)r.opts=options(words,key,rev,r.pool);
   show(r.l.name+' · '+(r.i+1)+'/'+r.set.length,p=>{
    p.append(el('p',rev?'这个意思用日语怎么说？':'这个日语词是什么意思？','caption'),el('p',rev?w[3]:w[0]+(w[1]===w[0]?'':'（'+w[1]+'）'),'word-trail-prompt'));
    if(r.result===null){for(const k of r.opts)p.append(b(words[k][rev?0:3],()=>answer(k)));if(!rev&&hasVoice(w[0]))p.append(b(voiceLabel(w[0]),()=>pronounce(w[0],p)));}
    else {msg(p,(r.result?'答对了。':'你选了「'+words[r.choice][rev?0:3]+'」。先记进错词本。')+' '+w[0]+'（'+w[1]+'）＝ '+w[3]);if(hasVoice(w[0]))p.append(b(voiceLabel(w[0]),()=>pronounce(w[0],p)));p.append(b(r.i===r.set.length-1?'看本轮结果':'下一词',()=>{r.i++;r.opts=null;r.result=null;question()}));}
    p.append(b('返回闯关目录',menu));
   });}
  function finish(){const r=run,ok=r.errors.length===0;if(ok&&r.l.id!=='missed'){st().passed[r.l.id]=true;put()}
    show(ok?'这一轮全对':'这一轮练完了',p=>{p.append(el('strong','答对 '+r.correct+' / '+r.set.length+' 个词'));if(r.errors.length){p.append(el('p','错词已保存。把这些词再答对，就能通过这一关。','caption'));p.append(b('只重练本轮错词',()=>start(r.l,r.errors)));}else if(r.l.id!=='missed'){const ni=levels.indexOf(r.l)+1;p.append(el('p',ni<levels.length?'已记录过关。收录够下一关的词，就能继续。':'三关已经全部通过，随时可以回来复习。','fresh'));}
     p.append(b('返回闯关目录',menu),b('返回词汇本',diary));});}
  return {menu};
 }
 window.WordTrails={blank,clean,create,options,levels};
})();
