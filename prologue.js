"use strict";
(() => {
const D=window.TOKYO,K=window.KanaSchool;
Object.assign(D.nodes,{
 proStart:['旁白','搬家刚安顿下来的那天傍晚，电次把两叠假名卡摊在地毯上。可可叼走了橡皮，却把第一张卡留给了你。'],
 proTeach:['电次','你看，一张写「か」，一张写「カ」。长得不一样，读的都是 ka。咱先学平假名那叠，今晚别急着把两套全背了。'],
 proDesk:['旁白','可可把下巴搁到桌边。打开学习册慢慢来，或者把答案盖起来，试试你已经认出了几个。'],
 proEnd:['电次','行啦，先把卡夹进本子。下次在街上碰到这些字，记得停一眼。可可，橡皮还我行不？']
});
D.props.prologue=[['studyBook','五十音学习册',30,48],['studyCards','覆面卡片 · 做题',70,53],['studyCoco','可可的卡片',38,86],['studyWrite','写字本',52,67]];
const vn=new Set(['proTeach','proEnd']);
const key=(m,t)=>m+'-'+t;
const testModes=['read','listen','mix'];
const blank=()=>({opened:false,visited:false,done:false,last:{m:'h',row:0},quiz:{},miss:[],written:{}});
const unique=new Set(K.chars.flatMap(c=>[c.h,c.k]));
function clean(x){const s=blank();if(!x||typeof x!=='object')return s;
 for(const k of ['opened','visited','done'])s[k]=x[k]===true;
 if(['h','k'].includes(x.last?.m)&&Number.isInteger(x.last.row)&&K.rows[x.last.row])s.last={m:x.last.m,row:x.last.row};
 for(const m of ['h','k'])for(const t of testModes){const z=x.quiz?.[key(m,t)];if(z&&Number.isInteger(z.n)&&Number.isInteger(z.best)&&z.n>0)s.quiz[key(m,t)]={n:Math.min(999,z.n),best:Math.max(0,Math.min(100,z.best))}}
 for(const c of unique)if(Number.isInteger(x.written?.[c])&&x.written[c]>0)s.written[c]=Math.min(999,x.written[c]);
 if(Array.isArray(x.miss))s.miss=[...new Set(x.miss.filter(x=>unique.has(x)))];return s}
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function create({S,el,b,show,close,put,say,room,audio,kana,writing,pronounce,coco}){
 const s=()=>S().pro, name={h:'平假名',k:'片假名'}, types={read:'看字选读音',listen:'听音认假名',mix:'看字与听音混合'};
 const portion=(mode,row)=>row==='seen'?K.chars.filter(c=>S().kana.marks[c[mode]]):K.chars.filter(c=>c.row===row);
 const role=(p,t)=>{const x=el('p',t,'fresh');x.setAttribute('role','status');p.append(x)};
 function enter(){room('prologue',s().opened?'proDesk':'proStart');}
 function intro(){s().opened=true;put();say('proTeach')}
 function chapter1(){room('home',S().flags.end?'end':'start')}
 function leave(){s().done=true;put();say('proEnd')}
 function marks(m,row){return portion(m,row).filter(c=>S().kana.marks[c[m]]===2).length}
 function books(mode=s().last.m){show('序章 · 学习册',p=>{
  p.append(el('p','假名是记声音的。平假名和平常看到的片假名写法不同，但「か／カ」都念 ka。建议按平假名顺序学，先「あ行」，再「か行」。','kana-explain'));
  p.append(b('看平假名学习册',()=>books('h')),b('看片假名学习册',()=>books('k')));
  const list=el('section',null,'pro-rows');
  K.rows.forEach((r,i)=>{
   const chars=portion(mode,i),glyphs=chars.map(c=>c[mode]).join('・');
   const bt=b(glyphs+'　'+marks(mode,i)+'/'+chars.length,()=>{s().visited=true;s().last={m:mode,row:i};put();kana.openRow(mode,i,()=>books(mode));},'pro-row');list.append(bt);
  });
  p.append(el('h3',name[mode]+' · 从左到右跟读'),list,b('打开做题模式',()=>quizMenu(mode)),b('打开手机写字本',()=>writing.menu(mode)),b('合上学习册',close));});}
 function quizMenu(m=s().last.m){show('序章 · 做题模式',p=>{
  p.append(el('p','这是可独立重练的测验，不扣好感和进度。先选一套假名，再选要考的一行或综合复习。','caption'));
  const modes=el('div',null,'kana-tabs');
  for(const j of ['h','k']){const bt=b(name[j],()=>quizMenu(j),'kana-tab');bt.setAttribute('aria-pressed',String(m===j));modes.append(bt)}
  p.append(modes);const lbl=el('label','范围','pro-select');const sel=el('select');sel.id='pro-range';lbl.htmlFor=sel.id;
  for(const [v,t] of [['seen','综合：学过的假名'],...K.rows.map((r,i)=>[i,(m==='h'?r[1][0]:r[2][0])+(i===10?'（单独一项）':'行')])]){const op=el('option',t);op.value=String(v);sel.append(op)}
  sel.value=portion(m,'seen').length>=3?'seen':'0';lbl.append(sel);p.append(lbl);
  for(const t of testModes){const stats=s().quiz[key(m,t)];p.append(b(types[t]+(stats?'　最佳 '+stats.best+'%':''),()=>{const v=sel.value==='seen'?'seen':Number(sel.value),pool=portion(m,v);if(!pool.length){role(p,'还没有学习记录，先学一行，或者把范围选成「あ行」。');return}start(m,t,pool)}))}
  const misses=K.chars.filter(c=>s().miss.includes(c[m]));if(misses.length)p.append(b('只重练错题 · '+misses.length+' 个',()=>start(m,'mix',misses,true)));
  p.append(b('打开错题本',missesBook),b('先回学习册',()=>books(m)),b('回到房间',close));});}
 function missesBook(){show('序章 · 错题本',p=>{
   const all=K.chars.flatMap(c=>['h','k'].filter(m=>s().miss.includes(c[m])).map(m=>[m,c]));
   p.append(el('p',all.length?'这些字在做题时选错过。先看读法和另一套写法，准备好再考。':'还没有错题。答错的假名会自动留在这里，重练答对后才移除。','caption'));
   for(const [m,c] of all){const row=el('div',null,'entry');row.append(el('strong',c[m]+' · '+c.r+' · '+name[m]),el('p','另一套写作「'+c[m==='h'?'k':'h']+'」，读音一样。','caption'),b('播放真人录音',()=>pronounce(c[m],row)),b('手写这行',()=>writing.open(m,c.row,c)));p.append(row);}
   for(const m of ['h','k']){const pool=all.filter(([l])=>l===m).map(([,c])=>c);if(pool.length)p.append(b('重做'+name[m]+'错题',()=>start(m,'mix',pool,true)))}
   p.append(b('回做题模式',()=>quizMenu()),b('关闭错题本',close));});}
 function start(m,t,pool,retry=false){let deck=shuffle(pool).slice(0,10),score=0;let pos=0;const errors=[];
  function run(){if(pos>=deck.length){let stats=s().quiz[key(m,t)]||{best:0,n:0};if(!retry){stats.n++;stats.best=Math.max(stats.best,Math.round(score/deck.length*100));s().quiz[key(m,t)]=stats;put()}
    show('序章小测 · '+score+'/'+deck.length,p=>{
     role(p,errors.length?'电次：错的那几张留在桌上，等会儿只翻它们。':'电次：哎，这回可可没有偷偷把答案翻出来。你自己认出来的。');
     if(errors.length)p.append(b('只重练本轮错题',()=>start(m,t,errors,true)));
     p.append(b('换一种题型',()=>quizMenu(m)),b('回学习册',()=>books(m)),b('收起来',close));});return}
   const c=deck[pos],sym=c[m],ears=t==='listen'||t==='mix'&&pos%2===1;
   const matches=q=>ears?q[m]:q.r;
   let opts=[c],seen=new Set([matches(c)]);
   for(const q of [...shuffle(pool),...shuffle(K.chars)])if(!seen.has(matches(q))){opts.push(q);seen.add(matches(q));if(opts.length===3)break}
   opts=shuffle(opts);
   function draw(answer){show(name[m]+' · '+(pos+1)+'/'+deck.length,p=>{
    p.append(el('p',ears?'先听，再选这个声音对应的字。':'先认形状，再选读音。','caption'));
    if(ears)p.append(b('播放真人录音',()=>pronounce(sym,p)));
    else {const glyph=el('strong',sym,'kana-large');glyph.lang='ja';p.append(glyph)}
    if(answer==null){const row=el('div',null,'kana-choices');for(const o of opts)row.append(b(matches(o),()=>{
      const ok=matches(o)===matches(c);if(ok){score++;s().miss=s().miss.filter(k=>k!==sym);S().kana.marks[sym]=2;audio.fx('take')}
      else {S().kana.marks[sym]??=1;if(!s().miss.includes(sym))s().miss.push(sym);errors.push(c);audio.fx('tap')}
      put();draw({ok,label:matches(o)});
    },'kana-pick'));p.append(row);}
    else{role(p,(answer.ok?'答对了。':'刚才选了「'+answer.label+'」。')+'「'+sym+'」读 '+c.r+'。对照另一套写法是「'+c[m==='h'?'k':'h']+'」，声音一样。');
     if(!ears)p.append(b('听真人发音',()=>pronounce(sym,p)));
     p.append(b(pos===deck.length-1?'看本轮结果':'下一题',()=>{pos++;run()}))}
    p.append(b('退出做题',()=>quizMenu(m)));});}draw(null);
  }run();}
 function exercise(){coco();show('可可叼来的第一张卡',p=>{
  p.append(el('p','可可用鼻尖把写着「雨」的卡片推到你手边。电次在下面补了读法：「あめ」。开头就是「a」的那个字。'));
  p.append(b('听听「雨」',()=>pronounce('雨',p)));
  for(const k of ['い','あ','え'])p.append(b(k,()=>{const old=p.querySelector('[role=status]');if(old)old.remove();
   role(p,k==='あ'?'对，「あめ」的第一个字是「あ」。以后在公寓窗边还能遇见它。':'再看看「あめ」最左边的形状，不是最右边。');if(k==='あ'){S().kana.marks['あ']??=1;put()}
  },'kana-pick'));p.append(b('把卡还给可可',close));});}
 const props={studyBook:()=>books(),studyCards:()=>quizMenu(),studyCoco:exercise,studyWrite:()=>writing.menu()};
 function actions(n){return ({
  proStart:[['和电次、可可一起学',intro],['先去第一章',chapter1]],
  proTeach:[['打开五十音学习册',()=>{say('proDesk');books('h')}],['先把五个音留到待会儿',()=>say('proDesk')]],
  proDesk:[['继续学五十音',()=>books()],['做题模式',()=>quizMenu()],['手机手写',()=>writing.menu()],['错题本',missesBook],['今天就学到这里',leave]],
  proEnd:[['开始第一章',chapter1],['还想再练一会儿',()=>say('proDesk')]]
 })[n]||[]}
 return {enter,actions,act:k=>props[k]?.(),quizMenu,books,exercise,missesBook};
}
window.TokyoPrologue={vn,blank,clean,create};
})();
