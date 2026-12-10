"use strict";
/* A first reading lesson: preview → practice → find the letter in the story. */
(() => {
const rows=[
 ['あ','あいうえお','アイウエオ','a i u e o','雨','あめ','ame','雨','窗外正下着雨。这个词开头就是第一行的「あ」。'],
 ['か','かきくけこ','カキクケコ','ka ki ku ke ko','傘','かさ','kasa','伞','电次还在便利店的屋檐下等。玄关有伞，先认认标签开头的「か」。'],
 ['さ','さしすせそ','サシスセソ','sa shi su se so','すみません','すみません','sumimasen','不好意思；打扰一下','在便利店要请店员帮忙，可以先说这一句。「す」是第一拍。'],
 ['た','たちつてと','タチツテト','ta chi tsu te to','食べる','たべる','taberu','吃','可可听见零食袋响了。这个词的开头是「た」，后面的「べ」是以后会学的浊音。'],
 ['な','なにぬねの','ナニヌネノ','na ni nu ne no','何','なに','nani','什么','在便利店听不清对方问什么时，先认识这个词里的「な・に」。'],
 ['は','はひふへほ','ハヒフヘホ','ha hi fu he ho','袋','ふくろ','fukuro','袋子','下次把橘子带走前，别忘了先看看袋底。袋子的「ふ」就是这一行。'],
 ['ま','まみむめも','マミムメモ','ma mi mu me mo','みかん','みかん','mikan','橘子','橘子滚到了便利店门口。认出包装开头的「み」，就认得这袋是什么了。'],
 ['や','や　ゆ　よ','ヤ　ユ　ヨ','ya _ yu _ yo','おやつ','おやつ','oyatsu','零食','可可的零食袋上有这个词。中间的字是「や」。'],
 ['ら','らりるれろ','ラリルレロ','ra ri ru re ro','袋','ふくろ','fukuro','袋子','这个词的最后一个字是「ろ」。这次注意的是词尾，不是开头。'],
 ['わ','わ　　　を','ワ　　　ヲ','wa _ _ _ o','わかった','わかった','wakatta','知道了','手机回电次「わかった」。开头是「わ」；小小的「っ」会在后面的发音课遇到。'],
 ['ん','ん','ン','n','みかん','みかん','mikan','橘子','橘子这个词最后不是元音，是单独一拍的「ん」。它没有对应的 a／i／u／e／o 行。']
];
const chars=rows.flatMap((r,i)=>[...r[1]].map((h,j)=>({h,k:[...r[2]][j],r:r[3].split(' ')[j],row:i})).filter(c=>c.r&&c.r!=='_'));
const by=h=>chars.find(x=>x.h===h);
const blank=()=>({marks:{},last:{h:0,k:0},scene:false,intro:false});
function clean(raw){const s=blank();if(!raw||typeof raw!=='object')return s;
 for(const c of chars)for(const k of [c.h,c.k])if([1,2].includes(raw.marks?.[k]))s.marks[k]=raw.marks[k];
 for(const mode of ['h','k'])if(Number.isInteger(raw.last?.[mode])&&rows[raw.last[mode]])s.last[mode]=raw.last[mode];
 s.scene=raw.scene===true;s.intro=raw.intro===true;return s}
const sets=(i)=>chars.filter(c=>c.row===i);
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function create({S,el,b,show,close,put,voice,voiceLabel,hasVoice,learn,quiet,fx}){
 const state=()=>S().kana;
 const lang={h:'平假名',k:'片假名'};let mode='h';let run=null;let comeback=null;let lessonBack=null;
 const note=(p,t)=>{const v=el('p',t,'kana-result');v.setAttribute('role','status');p.append(v);return v};
 const jp=(tag,t,cls)=>{const n=el(tag,t,cls);n.lang='ja';return n};
 const examples=window.KanaExamples;
 function exampleCard(box,symbol){
  const data=examples[symbol];if(!data)return;
  const [word,reading,meaning,detail]=data;
  const hd=el('p',(symbol==='を'||symbol==='ヲ'?'在句子里看':'在单词里看')+'「'+symbol+'」','kana-example-caption');
  const jpword=jp('p',word,'kana-example-word');
  const kana=jp('p',null,word===reading?'kana-example-reading kana-same':'kana-example-reading');
  for(const part of reading.split(new RegExp('('+symbol+')','u'))){
   if(!part)continue;kana.append(part===symbol?el('mark',part):document.createTextNode(part));
  }
  if(word===reading)jpword.hidden=true;
  box.replaceChildren(hd,jpword,kana,el('p',meaning,'kana-meaning'));
  if(detail)box.append(el('p',detail,'caption'));
  if(hasVoice(word))box.append(inline(voiceLabel(word)==='听真人发音'?'听真人读整个词':'听整个词',word,box));
 }
 const inline=(label,t,p)=>hasVoice(t)?b(voiceLabel(t)==='听合成发音'?'听合成发音':label,()=>voice(t,p),'kana-voice'):el('p','暂缺发音示范','caption');
 function overview(which=mode){if(!Object.hasOwn(lang,which))which='h';mode=which;run=null;comeback=null;
  show('五十音 · '+lang[mode],p=>{
   const learned=chars.filter(c=>state().marks[c[mode]]===2).length;
   const text=el('p',mode==='h'?'第一次学日语？从「あ・い・う・え・お」开始。先看写法、听声音，想好了再试。假名发音来自真人录音。':'片假名常用来写外来词。声音和同一位置的平假名一样，变的是写法。','caption');
   const tabs=el('div',null,'kana-tabs');for(const k of ['h','k']){const bt=b(lang[k],()=>overview(k),'kana-tab');bt.setAttribute('aria-pressed',String(k===mode));tabs.append(bt)}
   p.append(tabs,el('p','平假名和片假名写法不同，声音可以一样。「か」是平假名，「カ」是片假名，都读 ka。平假名常写日语词和语法，如「あめ」（雨）；片假名常写外来词，如「アイス」（冰淇淋）。它们不是大小写，也不是两种语言。','kana-explain'),text,el('p','认对过 '+learned+' / 46 个基础假名','kana-meter'));
   p.append(b(state().last[mode]||learned?'接着学':'从第一行开始',()=>teach(state().last[mode])));
   const table=el('div',null,'kana-chart');const hdr=el('div',null,'kana-row kana-head');hdr.append(el('span',''),...['a','i','u','e','o'].map(v=>el('span',v)));table.append(hdr);
   rows.forEach((r,i)=>{const row=el('div',null,'kana-row');const letter=mode==='h'?r[1]:r[2];row.append(b(letter[0]+' 行',()=>teach(i),'kana-row-head'));const list=sets(i);
    if(i===10){const c=list[0],bt=b(c[mode]+' · n',()=>teach(i,c.h),'kana-cell kana-final');bt.lang='ja';bt.dataset.mark=state().marks[c[mode]]||0;row.append(bt);table.append(row);return}
    for(let j=0;j<5;j++){const g=[...letter][j],c=list.find(x=>x[mode]===g);
     if(!c){row.append(el('span','—','kana-empty'));continue}
     const bt=b(g,()=>teach(i,c.h),'kana-cell');bt.lang='ja';bt.dataset.mark=state().marks[g]||0;bt.setAttribute('aria-label',g+'，'+c.r);row.append(bt)}
    table.append(row);
   });p.append(table,el('p','这是基础表。浊音、小っ、拗音和长音另学，不用今天记完。','caption'),b('回到故事',close));});
 }
 function openRow(which,i,back){mode=which;comeback='prologue';lessonBack=back;teach(i)}
 function openStory(){lessonBack=null;state().intro=true;put();mode='h';comeback='intro';teach(0)}
 function teach(i,target){const r=rows[i],set=sets(i);if(!set.length)return;state().last[mode]=i;put();
  let focus=set.find(x=>x.h===target)||set[0];
  show((comeback==='intro'?'电次的雨夜便签':'五十音 · '+lang[mode])+' / '+set[0][mode]+' 行',p=>{
   p.append(el('p',comeback==='intro'?'「小云，先看我圈的五个。今天不用背整张，认得雨的开头就行。」':mode==='h'?'点一个字，先认形状，再听声音。':'音没变，换一套写法。可以拿下面的平假名对照。','caption'));
   const pick=el('div',null,'kana-choices'),card=el('div',null,'kana-learn'),example=el('section',null,'kana-example');
   for(const c of set){const bt=b(c[mode],()=>draw(c),'kana-pick');bt.lang='ja';bt.dataset.kana=c.h;pick.append(bt)}
   function draw(c){focus=c;const symbol=c[mode];state().marks[symbol]??=1;put();
    for(const n of pick.children)n.setAttribute('aria-pressed',String(n.dataset.kana===c.h));
    const detail=el('p',mode==='h'?c.r:(c.r+' · 对应平假名 '+c.h),'kana-reading');
    card.replaceChildren(jp('strong',symbol,'kana-large'),detail,inline('听真人发音',symbol,card));
    exampleCard(example,symbol);
    if(c.h==='を')card.append(el('small','现代日语作助词时通常读 o。','caption'));
   }
   p.append(pick,card,example);draw(focus);
   if(mode==='h')p.append(b('看看故事里遇到的词',()=>sceneWord(i,false,()=>teach(i,focus.h))));
   p.append(b('会一点了，试着认',()=>start(i)),b('查看完整五十音图',()=>overview(mode)));
   if(comeback==='intro')p.append(b('先回手机消息',close));if(comeback==='prologue'&&lessonBack)p.append(b('回序章学习册',lessonBack));
  });
 }
 function start(i){const deck=sets(i),pending=deck.filter(c=>state().marks[c[mode]]!==2);run={i,deck:mix(pending.length?pending:deck),pos:0,errors:[],feedback:null};drill()}
 function drill(){const r=run;if(!r)return;const c=r.deck[r.pos];
  if(!c){finish(r);return}let pool=sets(r.i);
  if(new Set(pool.map(q=>q.r)).size<3)pool=[...pool,...sets(r.i===0?1:0)];
  if(!r.options){const other=[];const used=new Set([c.r]);for(const q of mix(pool)){if(!used.has(q.r)){other.push(q.r);used.add(q.r)}if(other.length===2)break}r.options=mix([c.r,...other]);}
  show('认假名 · '+(r.pos+1)+' / '+r.deck.length,p=>{
   p.append(el('p','这个假名怎么读？','caption'),jp('strong',c[mode],'kana-large'));
   if(!r.feedback){const row=el('div',null,'kana-choices');for(const x of r.options)row.append(b(x,()=>{
    const ok=x===c.r;r.feedback={ok,x};if(ok)state().marks[c[mode]]=2;else {state().marks[c[mode]]=1;r.errors.push(c)}put();fx(ok?'take':'tap');drill();
   },'kana-pick'));p.append(row);}
   else {note(p,(r.feedback.ok?'认对了。':'刚才选的是 '+r.feedback.x+'。先听听正确的。')+' '+c[mode]+' 读 '+c.r+'。');
    p.append(inline('听真人发音',c[mode],p),b(r.pos===r.deck.length-1?'收起这一轮':'下一个',()=>{r.pos++;r.feedback=null;r.options=null;drill()}));}
   p.append(b('回去看这一行',()=>teach(r.i,c.h)));});
 }
 function finish(r){show(r.errors.length?'这一轮先到这儿':'这一行都认对过了',p=>{
  p.append(el('p','这轮认对 '+(r.deck.length-r.errors.length)+' / '+r.deck.length+' 个。','caption'));
  if(r.errors.length)p.append(b('只练刚才没认出的',()=>{run={i:r.i,deck:r.errors,pos:0,errors:[],feedback:null};drill()}));
  else if(r.i+1<rows.length)p.append(b('看看下一行',()=>teach(r.i+1)));
  if(mode==='h')p.append(b(r.i===0?'去窗边认「あめ」':'在生活里找这个词',()=>sceneWord(r.i,false,comeback==='intro'?close:()=>teach(r.i))));
  p.append(b(comeback==='prologue'?'回序章学习册':'回到故事',comeback==='prologue'&&lessonBack?lessonBack:close),b('查看五十音图',()=>overview(mode)));
 });}
 function sceneWord(i,quest=false,onBack=close){const r=rows[i];show(quest?'窗边 · 读电次的便签':'故事里遇见的词',p=>{
  p.append(el('p',quest?'你给电次发了一张窗外的照片。他回：「我刚才说的就是这个。你看看照片下面我写的字。」':r[8],'caption'));
  const char=jp('div',r[4]===r[5]?r[5]:r[4]+'　'+r[5],'kana-scene-word');
  p.append(char,el('p',r[7],'kana-meaning'),inline('听整个词',r[5],p));
  const roma=el('p',r[6],'caption');roma.hidden=true;p.append(b('看看罗马音',()=>{roma.hidden=!roma.hidden}),roma);
  if(quest){const result=el('div');p.append(el('p','「あめ」开头是哪一个？不认识也可以先看看上一课。'));
    const choices=el('div',null,'kana-choices');p.append(choices,result);
    for(const ch of ['い','あ','お']){const bt=b(ch,()=>{
     result.replaceChildren();if(ch==='あ'){
      const first=!state().scene;state().scene=true;put();if(first)learn('ame',false);fx('happy');choices.remove();
      note(result,'电次：认出来了！「あめ」就是外面这场雨。下次你再发这两个字，就不用给我拍照片了。');
     }else note(result,'看看「あめ」最左边的那个字，再试一次。');
    },'kana-pick');bt.lang='ja';choices.append(bt)}
  }
  p.append(b(quest?'看第一行':'回到这一行',quest?()=>{mode='h';comeback='intro';teach(0)}:onBack),b(quest?'回到公寓':'关闭便签',close));});
 }
 function learnNote(i){if(i===0)sceneWord(0,!state().scene);else sceneWord(i,false,()=>{mode='h';comeback=null;teach(i)})}
 return {overview,openStory,learnNote,openRow};
}
window.KanaSchool={blank,clean,chars,rows,create};
})();
