"use strict";
(() => {
const D=window.TOKYO;
const rooms={c8Hall:{name:'校园 · 社团告示廊',clock:'15:42'},c8Club:{name:'校园 · 摄影部活动室',clock:'16:10'}};
const W={
 c8Time:['四時に','よじに','yoji ni','四点钟（约定的时间）'],
 c8Place:['部室で','ぶしつで','bushitsu de','在社团活动室（做某事）'],
 c8Meet:['会いましょう。','あいましょう。','aimashō','见面吧。'],
 c8Room:['図書館','としょかん','toshokan','图书馆'],
 c8Class:['教室','きょうしつ','kyōshitsu','教室'],
 c8Clubroom:['部室','ぶしつ','bushitsu','社团活动室']
};
Object.assign(D.words,W);
Object.assign(D.nodes,{
 c8Start:['旁白','你带着千叶海边的回忆走进校园。本来只想在告示板上找个社团，却看见一个女生正把两张互相矛盾的招新海报往下揭。'],
 c8Hall:['凪（なぎ）','印错集合地点的那张已经贴出去了。要是有人照着旧海报去，那不就白跑了吗……你愿意帮我做张更正贴吗？'],
 c8Inside:['凪（なぎ）','你来啦。桌上是我拍坏的第一卷胶卷，连光漏进来的地方都舍不得剪掉。我们摄影部正缺一张「我为什么会走进这扇门」的照片。'],
 c8FinishSkip:['凪（なぎ）','第一次来，不报名也行。下次想来，门还是这扇。告示板那张旧海报我先收着，你想补更正条，随时回来。'],
 c8Finish:['凪（なぎ）','错印那张我没扔，夹在你写好的更正贴背面了。这样别人一翻过来，就知道今天这块告示板不是一开始就贴对的。']
});
D.props.c8Hall=[['c8Board','查看招新告示',25,49],['c8Door','去摄影部',83,83]];
D.props.c8Club=[['c8Proof','看活动室桌上的校样',36,63],['c8Back','回告示廊',16,82]];
const gallery={sea:'海边的窗',hall:'告示廊的光',room:'初次推开的门'};
const prints={sea:'chapter7-print-0',hall:'chapter8-hall',room:'chapter8-club'};
const lessons=[
 {title:'摄影部更正贴',time:'四時',place:'部室',picks:['五時','図書館','四時','部室'],clue:'协调记录：借用单上写 16:00，钥匙是摄影部活动室的。旧海报的「17:00 · 图书馆」作废。',verb:'会いましょう。'},
 {title:'送校样给图书馆的同学',time:'五時',place:'図書館',picks:['部室','五時','四時','図書館'],clue:'图书馆的同学五点下班前会在入口等你，别把校样送回部室。',verb:'会いましょう。'},
 {title:'和社团同学在教室见面',time:'三時',place:'教室',picks:['教室','三時','四時','図書館'],clue:'预约写着 15:00，地点是三楼教室。这里不需要把楼层写进留言。',verb:'会いましょう。'}
];
const slots=['time','first','place','second'];
const atoms=['四時','五時','三時','部室','図書館','教室','に','で'];
const reading={'四時':'よじ · 四点','五時':'ごじ · 五点','三時':'さんじ · 三点','部室':'ぶしつ · 社团活动室','図書館':'としょかん · 图书馆','教室':'きょうしつ · 教室','に':'ni','で':'de'};
const blank=()=>({entered:false,done:false,sent:false,assist:false,attempted:false,independent:false,joined:'',transfer:0,mastered:0,listen:false,hinted:[],missed:[],draft:{}});
function clean(x){
 const c=blank();
 for(const k of ['entered','done','sent','assist','attempted','independent','listen'])c[k]=x?.[k]===true;
 if(Object.hasOwn(gallery,x?.joined))c.joined=x.joined;
 for(const k of ['transfer','mastered'])c[k]=Number.isInteger(x?.[k])?x[k]&3:0;
 for(const k of ['hinted','missed'])if(Array.isArray(x?.[k]))c[k]=[...new Set(x[k].filter(v=>[0,1,2].includes(v)))];
 for(const k of slots)if(atoms.includes(x?.draft?.[k]))c.draft[k]=x.draft[k];
 return c;
}
function check(draft,l){return slots.filter((k,i)=>draft[k]!==[l.time,'に',l.place,'で'][i]);}
function create({S,el,b,show,close,put,say,room,learn,hint,audio,review,pronounce,stage}){
 const s=()=>S().c8;
 const goHall=()=>room('c8Hall',s().sent?'c8Hall':'c8Start','step');
 const goClub=()=>room('c8Club',s().done?(s().sent?'c8Finish':'c8FinishSkip'):'c8Inside','door');
 function visit(){if(!S().c7.done){hint('先在第七章回程手帐结束旅程，再来校园。');return;}s().entered=true;(s().done?goClub:goHall)();}
 const record=k=>{if(!S().review[k])learn(k,false)};
 function guide(back){
  show('先学两块小词',p=>{
   p.append(el('p','这章只练「约几点、在哪儿见」。先记这个用法，に 和 で 以后还有别的用法。','camp-copy'));
   const row=el('div',null,'camp-guide');
   for(const [label,part,jp,read,cn] of [['时间','に','六時に','ろくじに','在六点'],['见面地点','で','駅で','えきで','在车站见']]){
    const cell=el('section');cell.append(el('small',label+' + '+part),el('strong',jp),el('span',read+' · '+cn));row.append(cell);
   }
   p.append(row,el('p','六時に、駅で会いましょう。','camp-ja'),el('p','ろくじに、えきで あいましょう。六点在车站见吧。','camp-copy'));
   for(const k of ['c8Time','c8Place','c8Meet','c8Clubroom'])record(k);
   const voice='午後五時に、公園で会いましょう。';
   p.append(b('听另一句示范：下午五点在公园见（合成）',()=>pronounce(voice,p)),b('回到告示',back));
  });
 }
 function board(){
  say('c8Hall');show('摄影部｜两张不同的海报',p=>{
   const row=el('div',null,'camp-guide');
   for(const [tag,label,txt,cls] of [['旧海报','17:00 · 図書館','印刷时用的旧地点','camp-old'],['凪的协调记录','16:00 · 部室','以这张借用单为准','']]){
    const cell=el('section',null,cls);cell.append(el('small',tag),el('strong',label),el('span',txt));row.append(cell);
   }
   p.append(row,el('p','凪把四张词条和两个助词推过来。「不用把旧海报丢掉，只要让后来的人知道该去哪。」','camp-copy'));
   p.append(b(s().sent?'看看我贴的更正条':'亲手拼一张更正条',()=>build(0)),b('先学怎么说时间和地点',()=>guide(board)),b('让凪先带路，不影响剧情',goClub));
  });
 }
 function build(n,back=n?desk:board){
  const l=lessons[n], isStory=n===0;
  if(isStory&&s().sent){show('已经贴好的更正条',p=>p.append(el('p','四時に、部室で会いましょう。','camp-ja'),el('p','四点在社团活动室见。'),b('去摄影部',goClub),b('回到告示廊',close)));return;}
  let draft=isStory?{...s().draft}:{}, sel='', feedback='', usedHint=isStory?s().assist:false, tried=isStory?s().attempted:false;
  const wordChips=[...l.picks,'で','に'];
  const nameOf={time:'填时间',first:'助词①',place:'填地点',second:'助词②'};
  function save(){if(isStory){s().draft={...draft};put();}}
  function stamp(slot,word){if(!atoms.includes(word))return;draft[slot]=word;sel='';feedback='';save();draw();}
  function draw(){
   show(l.title,p=>{
    const head=el('div',null,'camp-slip');head.append(el('small',isStory?'写真部 · 訂正':'写真部 · 伝言'),el('p',l.clue));p.append(head);
    const msg=el('p',feedback,'camp-feedback');msg.setAttribute('role','status');
    const strip=el('div',null,'camp-strip');strip.setAttribute('aria-label','日语留言拼句');
    for(const k of slots){
     const box=b(draft[k]||nameOf[k],()=>{if(sel){stamp(k,sel);return;}if(draft[k]){delete draft[k];save();draw();}},'camp-slot');
     box.dataset.slot=k;box.setAttribute('aria-label',nameOf[k]+'：'+(draft[k]||'空'));
     box.addEventListener('dragover',e=>e.preventDefault());box.addEventListener('drop',e=>{e.preventDefault();stamp(k,e.dataTransfer.getData('text/plain'));});strip.append(box);
    }
    strip.append(el('strong',l.verb));p.append(strip,el('p','点一张词条，再点空格；也可以拖过去。点已填词可清空。','camp-copy'));
    const chips=el('div',null,'camp-chips');for(const w of wordChips){
     const tile=b(w,()=>{sel=sel===w?'':w;draw();p.querySelector('[data-word="'+w+'"]')?.focus();},'camp-chip');
     tile.dataset.word=w;tile.draggable=true;tile.setAttribute('aria-pressed',String(sel===w));tile.title=reading[w];tile.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',w));chips.append(tile);
    }
    p.append(chips,msg);
    if(sel)p.append(el('p','已拿起「'+sel+'」，现在点目标空格。','camp-copy'));
    const submit=b(isStory?'贴到告示板':'把留言交出去',()=>{
     if(slots.some(k=>!draft[k])){feedback='还有空格，先把留言拼完整。';draw();return;}
     const wrong=check(draft,l);
     if(wrong.length){
      if(!tried&&!usedHint){for(const k of ['c8Time','c8Place']){record(k);if(wrong.includes(k==='c8Time'?'first':'second'))review(k,false);}}
      tried=true;if(!s().missed.includes(n))s().missed.push(n);
      if(isStory)s().attempted=true;
      feedback=wrong.some(k=>k==='time'||k==='place')?'有人照着留言还是会走错。再核对借用单的时间和地点。':'时间地点都找对了。留意两个小助词放的位置，再试一次。';put();draw();return;
     }
     const independent=!usedHint&&!tried;
     for(const k of ['c8Time','c8Place','c8Meet'])record(k);
     if(independent)for(const k of ['c8Time','c8Place'])review(k,true);
     s().missed=s().missed.filter(i=>i!==n);
     if(isStory){s().sent=true;s().independent=independent;}
     else {s().transfer|=1<<(n-1);if(independent)s().mastered|=1<<(n-1);}
     put();audio.fx('happy');
     show(isStory?'更正条贴好了':'留言送到了',q=>{
      q.append(el('p',l.time+'に、'+l.place+'で'+l.verb,'camp-ja'),el('p','时间＋に，见面的地点＋で。'),el('p',independent?'没有用提示，第一次就拼对了。':'这次是跟练或纠错通过；下次换一个地点，试试独立完成。','camp-copy'),b(isStory?'去摄影部，看看有没有人找错门':'回到桌前',isStory?goClub:back));
     });
    });
    p.append(submit,b('看看怎么拼（算跟练）',()=>{
     usedHint=true;if(isStory)s().assist=true;if(!s().hinted.includes(n))s().hinted.push(n);put();
     show('凪的提示',q=>{
      q.append(el('p','时间后用「に」；在哪里见面，地点后用「で」。'),...l.picks.map(k=>el('p',k+'：'+reading[k],'camp-copy')),b('放回词条，继续拼',draw));
     });
    }),b('先放一放',back));
   });
  }
  draw();
 }
 function talk(){
  const club=S().room==='c8Club';
  show('跟凪聊一会儿',p=>{
   p.append(el('p',club?'凪从抽屉找出两枚回形针，一枚歪歪扭扭，一枚还是新的。':'凪把写错的那张海报往自己背后藏了一下，又索性翻出来给你看。'));
   for(const [ask,answer] of club?[
    ['为什么留着拍坏的胶卷？','「第一次是因为拍得太烂才留着。后来发现，连那卷自己都能原谅，才敢拍第二卷。」'],
    ['你想拍什么？','「想拍教室下课以后。人刚走，椅子有一点乱，像是大家还没把今天过完。」']]:[
    ['你是摄影部的？','「才加入一个星期。社长让我做件简单的事：贴一张海报。然后我贴错了两张。」'],
    ['社团报名一定要当天决定吗？','「我们这里可以先见学（けんがく），也就是先参观。来坐一会儿，不等于就报名。」']]){
    p.append(b(ask,()=>show('凪',q=>q.append(el('p',answer),b('再聊一句',talk),b('回到场景',close)))));
   }p.append(b('回到场景',close));
  });
 }
 function hear(){
  const clip='午後五時に、公園で会いましょう。';
  show('录音便签 · 对一对集合记录',p=>{
   p.append(el('p','凪找来一段以前的合成示范。把听见的时间和地点一起抄进记录。'));
   p.append(b('听录音（合成，不显示原句）',()=>pronounce(clip,p)));
   const opts=[['上午十点 · 公园',false],['下午五点 · 部室',false],['下午五点 · 公园',true]];
   for(const [label,ok] of opts)p.append(b(label,()=>{
    const w=el('p',ok?'对上了：下午五点，在公园见。':'再听听，时间和地点都要对上。','camp-feedback');p.querySelector('.camp-feedback')?.remove();p.append(w);
    if(ok&&!s().listen){s().listen=true;put();p.append(el('p',clip,'camp-ja'));}else if(ok&&!p.querySelector('.camp-ja'))p.append(el('p',clip,'camp-ja'));
   }));
   p.append(b('先回桌前',desk));
  });
 }
 function desk(){show('活动室 · 接下来的拍摄',p=>{
   p.append(el('p',s().sent?'门口已经有人照着你的更正条找来了。凪问你愿不愿意顺手帮大家约下一次。':'你跟着凪进来，有人还是去了旧地点。凪先发消息叫他们回来，你也可以稍后补贴更正条。'));
   p.append(b('练习：重新约图书馆',()=>build(1)),b('练习：重新约教室',()=>build(2)),b('练听力：录音里的约定',hear),b('选一张想挂上墙的照片',finishMenu),b('回到活动室',close));
 });}
 function finishMenu(){
  show('给摄影部的第一张照片',p=>{
   p.append(el('p','不是比赛。凪要你选一张自己想留下的画面，也可以不选，今天先参观。'));
   const galleryRow=el('div',null,'camp-gallery');
   for(const [k,v] of Object.entries(gallery)){const card=b(v,()=>finish(k),'camp-photo');card.prepend(print(k));galleryRow.append(card);}p.append(galleryRow);
   p.append(b('今天只参观，先回去',()=>finish('')),b('我再想想',desk));
  });
 }
 function print(k){const img=el('img');img.src='./art/'+prints[k]+'.webp';img.alt=gallery[k];return img;}
 function finish(k){s().joined=k;s().done=true;close();say(s().sent?'c8Finish':'c8FinishSkip');audio.fx('happy');put();}
 function notebook(){
  show('第八章 · 摄影部的活动记录',p=>{
   if(s().joined){const fig=el('figure',null,'camp-print');fig.append(print(s().joined));p.append(fig);}
   p.append(el('p',s().joined?'挂在墙上的是「'+gallery[s().joined]+'」。':'暂时没挂照片，可以回去再选。'));
   p.append(el('p','招新更正：'+(s().independent?'独立拼对':s().sent?'跟练或纠错后完成':'还没贴上')+'。新情境独立完成：'+[1,2].filter(k=>s().mastered&k).length+' / 2。'));
   if(s().missed.length)p.append(el('p','还有 '+s().missed.length+' 个场景等你回来重练。'));
   p.append(b('重新拼一次图书馆留言',()=>build(1,notebook)),b('重新拼一次教室留言',()=>build(2,notebook)),b('先复习两块小词',()=>guide(notebook)),b('关闭记录',close));
  });
 }
 let actor;
 function paint(){
  if(!actor){actor=b('',talk,'camp-actor');const img=el('img');img.src='./art/nagi-field.webp';img.alt='';actor.append(img,el('span','凪'));actor.setAttribute('aria-label','和凪交谈');stage.append(actor);}
  actor.hidden=S().room!=='c8Hall'&&S().room!=='c8Club';
 }
 const after=[['翻开摄影部记录',notebook],['继续参加社团活动',desk],['回告示廊',goHall],['回公寓',()=>room('home',S().flags.end?'end':'start')]];
 const actions=node=>({
 c8Start:[['看看两张冲突的招新海报',board],['去问凪发生了什么',talk]],
 c8Hall:[['拿起词条，拼一张更正条',()=>build(0)],['先学时间和地点怎么说',()=>guide(board)],['去摄影部',goClub]],
 c8Inside:[['去活动室桌前',desk],['问问凪在看什么',talk],['看看告示补贴好了没',goHall]],
 c8Finish:after,c8FinishSkip:after
 })[node]||[];
 const act=id=>({c8Board:board,c8Door:goClub,c8Proof:desk,c8Back:goHall})[id]?.();
 return {visit,actions,act,paint,notebook};
}
window.TokyoChapter8={rooms,blank,clean,create,check,lessons};
})();
