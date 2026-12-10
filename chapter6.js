"use strict";
(() => {
const data=window.TokyoFestivalData, G=window.TokyoFestivalGames, {rooms,words,vn,blank,clean}=data;
const names={'c6Gate':'入口灯笼','c6Lane':'屋台街','c6Fish':'金鱼摊','c6Shrine':'神社庭院','c6River':'河堤'};
const voiceLines={askAnswer:'まっすぐ行って、右です。',notice:'午後七時から花火が始まります。',wish:'日本語が上手になりますように。'};
const scenes=['c6Gate','c6Lane','c6Fish','c6Shrine','c6River'];
const wishes={nihongo:'希望我能把日语学好',friend:'希望下次我们还能一起来',day:'希望记住今天的夏天'};
function create({S,el,b,show,close,put,say,room,learn,hint,audio,review,pronounce,take,phone,stage,chapter7}){
 const s=()=>S().c6;
 const mini=G.mini({el,b,show,close,audio});
 const burst=G.bursts(stage.querySelector('#festival-sky'),audio);
 let running=false,lastRoom='';
 function paint(isVn){
  const current=S().room;
  if(current!==lastRoom){if(running)burst.stop();running=false;lastRoom=current;}
  stage.classList.toggle('festival-fireworks',running);
  if(isVn&&running){burst.stop();running=false;stage.classList.remove('festival-fireworks');}
 }
 const home=()=>room('home',S().flags.end?'end':'start');
 function note(k){if(!s().book.includes(k)){s().book.push(k);learn(k,false);}}
 const sayable=(text,p,label='听日语发音')=>b(label,()=>pronounce(text,p));
 const jpg=(name,alt)=>{const i=el('img',null,'fest-photo');i.src='./art/chapter6-'+name+'.webp';i.alt=alt;return i};
 function go(to){
  if(!s().entered||!Object.hasOwn(rooms,to))return;
  if(running){burst.stop();running=false;stage.classList.remove('festival-fireworks');}
  const f=s();const current=S().room;
  const visited=f.visits.includes(to);if(!visited)f.visits.push(to);
  const node=({c6Gate:visited?'c6GateBack':'c6Entrance',c6Lane:'c6Street',c6Fish:f.met?'c6PoolMet':'c6Pool',c6Shrine:'c6Quiet',c6River:f.done?'c6After':f.met?'c6RiverReady':'c6RiverEarly'})[to];
  const usePhoto=f.clue&&!f.asked, useAsk=f.asked&&!f.clue;
  if(to==='c6Fish'&&!f.met){
   f.met=true;f.first=usePhoto?'photo':useAsk?'ask':f.asked&&f.clue?(f.first||'ask'):'wander';
   note('c6Kingyo');room(to,'c6Find','step');return;
  }
  if(to==='c6River')note('c6Hanabi');
  room(to,node,current===to?'tap':'step');
 }
 function visit(){
  if(!S().c5.done){hint('先和明日香完成赏樱的约定，就能收到夏祭邀请。');return;}
  if(!s().entered){s().entered=true;s().visits.push('c6Gate');room('c6Gate','c6Entrance','step');return;}
  if(s().done){go('c6River');return;}
  go('c6Gate');
 }
 function afterPhone(){if(!s().entered)return;if(!s().met){s().clue=true;if(!s().first)s().first='photo';put();hint('记住红灯笼下的水光，可以去屋台街找。');}}
 function map(){
  show('夏祭会场图',p=>{
   p.append(el('p',s().met?'你和毕姆可以在摊位、神社和河边之间自由来回。':'红灯笼沿屋台街排到河边。先看看手机上的照片，或去屋台问路。','fest-copy'));
   const tray=el('ol',null,'fest-map');p.append(tray);
   for(const [i,key] of scenes.entries()){
    const li=el('li');tray.append(li);
    const here=key===S().room;const item=b((i+1)+'　'+names[key]+(here?'（现在在这里）':s().visits.includes(key)?'（去过）':''),()=>go(key));
    if(here)item.setAttribute('aria-current','location');li.append(item);
    const tips={c6Gate:'会场图和集合点',c6Lane:'问路、买汽水、玩套圈',c6Fish:'沿着屋台街往里走',c6Shrine:'写愿望、拍下绘马',c6River:'读时刻牌、找看烟花的位置'};
    li.append(el('small',tips[key],'caption'));
   }
  });
 }
 function ask(){
  note('c6Ask');note('c6Yatai');
  show('屋台的老板 · 问路',p=>{
   const key='金魚すくいはどこですか？';
   p.append(el('p','店家刚给客人找完零钱。你把手机收起来，试着用一句日语问路。','fest-copy'));
   p.append(el('strong',key,'fest-ja'),el('p','きんぎょすくい は どこですか？｜捞金鱼的摊位在哪里？这里的 は 读 wa。','caption'),sayable(key,p),b('用这句话问摊主',()=>{
    if(!s().met){s().asked=true;if(!s().first)s().first='ask';}s().shopHelp=true;put();
    show('摊主指了指右边',q=>{
     q.append(el('strong',voiceLines.askAnswer,'fest-ja'),el('p','直走，然后往右。摊主还把红灯笼指给你看：「水盆就在那下面。」','fest-copy'),sayable(voiceLines.askAnswer,q),b('照他说的去金鱼摊',()=>go('c6Fish')),b('先看看汽水',drink));
    });
   }));
  });
 }
 function look(){
  show('那半盏红灯笼',p=>{
   p.append(jpg('clue','近处的红灯笼和水盆，没有拍到人。'),el('p','原来照片上那片反光是盆里的水。越靠近，你越能听见纸网擦过盆沿的声音。','fest-copy'),b('再看看毕姆的消息',()=>{close();phone()}),b('回金鱼摊',close));
  });
 }
 function lesson(back=drink){
  for(const id of ['ramune','c6Ra','c6Mu','c6Ne','c6Hitotsu','c6Futatsu','c6Mittsu','c6Order'])note(id);
  show('汽水瓶上的片假名',p=>{
   p.append(el('p','老板把标签转过来。「ラムネ」念三拍：ra · mu · ne。片假名和平假名可以发同一个音，只是写法不一样。','fest-copy'));
   const kana=el('div',null,'fest-kana');p.append(kana);
   for(const k of ['c6Ra','c6Mu','c6Ne']){const [ja,hi,rom]=words[k];const tile=sayable(ja,p,ja+'　'+hi+'　'+rom);tile.className='fest-syllable';kana.append(tile);}
   p.append(sayable('ラムネ',p,'连起来听「ラムネ」'),el('h3','点单先学三种数量'));
   const quantities=el('div',null,'fest-kana');p.append(quantities);
   for(const k of ['c6Hitotsu','c6Futatsu','c6Mittsu']){const [ja,hi]=words[k];const item=sayable(ja,p,ja+' · '+hi);item.className='fest-syllable';quantities.append(item);}
   p.append(el('p','用「饮料名＋を＋数量＋ください」点单。例：ラムネを二つください。助词「を」在这里读 o。','fest-copy'),sayable(words.c6Order[0],p,'听完整点单句'),b('回摊位自己点单',back));
  });
 }
 function buy(n,paid){
  if(s().order){drink();return;}
  const total=180*n;
  if(paid){if(S().coins<total){hint('零钱不够，老板愿意给你们两小杯试喝。');drink();return;}S().coins-=total;}
  s().ramune=n;s().order=paid?'paid':'sample';note('ramune');note('c6Futatsu');note('c6Order');
  audio.fx('bell');put();drink();
 }
 function drink(){
  const f=s();
  show('ラムネ · 冰柜上的玻璃瓶',p=>{
   if(f.order){
    p.append(el('p',f.order==='sample'?'老板倒了两小杯试喝，冰碰在杯沿上。':'两瓶弹珠汽水拿到手了。毕姆把瓶口转来转去，纳闷为什么不像拧瓶盖那么简单。','fest-copy'));
    p.append(sayable('二つですね。',p,'听老板确认「两份」'));
    if(f.met&&f.order==='paid')p.append(b('教毕姆把弹珠按下去',()=>show('咔哒一声',q=>{audio.fx('take');q.append(el('p','你把开瓶用的塑料塞放在瓶口，掌心往下一压。弹珠咔哒一声掉进瓶颈。毕姆学得很快，就是第二瓶按太用力，泡沫扑了一手。','fest-copy'),b('递给他一张纸巾',close));})));
    p.append(b('回看点单小课',()=>lesson(drink)),b('离开屋台',close));return;
   }
   p.append(el('p','一瓶 180 円。毕姆刚才说想尝尝，你准备一人拿一瓶。现在有 '+S().coins+' 円。','fest-copy'),b('先学怎么读、怎么数',()=>lesson(drink)));
   p.append(b('试着用日语点两瓶',()=>show('柜台点单',q=>{
    q.append(el('p','请给我两瓶弹珠汽水。哪句话可以用？','fest-copy'));
    const opts=[['ラムネを三つください。',3],['ラムネを一つください。',1],['ラムネを二つください。',2]];
    for(const [line,n] of opts)q.append(b(line,()=>{
     if(n!==2){note('c6Futatsu');review('c6Futatsu',false);show('店员等你改一下数量',r=>{r.append(el('p','刚才说的是 '+(n===1?'一份':'三份')+'。这里要用「二つ（ふたつ）」。这一回没扣钱。','fest-copy'),b('再回柜台试一次',drink),b('再听数量读音',()=>lesson(drink)));});return;}
     note('c6Futatsu');show('二つですね。',r=>{r.append(el('p','店员听懂了：两瓶，一共 360 円。','fest-copy'),sayable('二つですね。',r),b('付 360 円，取两瓶',()=>buy(2,true)),b('先不买',drink));});
    }));
   })));
   if(S().coins<360)p.append(b('跟老板要两小杯试喝（免费）',()=>buy(2,false)));
   p.append(b('下次再来',close));
  });
 }
 function rings(){
  note('c6Yatai');
  mini.rings(n=>{const f=s();f.ringBest=Math.max(f.ringBest,n);if(n>=2&&!f.ringGift){f.ringGift=true;audio.fx('happy');hint('拿到了祭典限定 · 蓝浪挂饰，放进背包啦。');}put();});
 }
 function scoop(){
  if(!s().met){go('c6Fish');return;}
  note('c6Kingyo');
  mini.fish(n=>{
   s().fishSession=Math.min(9999,s().fishSession+1);s().fishBest=Math.max(s().fishBest,n);
   if(S().room==='c6Fish'&&s().watch==='fish'&&!s().river)hint('毕姆把最后一条鱼放回水里。现在可以去河堤了。');
   put();
  });
 }
 function wish(){
  if(S().room!=='c6Shrine'){go('c6Shrine');return;}
  note('c6Ema');
  show('绘马 · 写下夏天的愿望',p=>{
   p.append(el('p','绘马是可以写愿望、挂在神社的木牌。你摸到边角的一小道木纹。要写什么，由你来选。','fest-copy'));
   if(s().wish){
    const content=el('blockquote',wishes[s().wish],'fest-wish');p.append(content);
    if(s().wish==='nihongo')p.append(el('p',voiceLines.wish,'fest-ja'),sayable(voiceLines.wish,p,'听这句日语愿望'));
    p.append(b(s().wishTaken?'再拍一张，更新相册':'拍下自己的绘马',()=>{s().wishTaken=true;put();say('c6Quiet');close();audio.fx('take');hint('绘马近照存进手机相册了。');}));
   }else{
    for(const [key,text] of Object.entries(wishes))p.append(b(text,()=>{s().wish=key;put();wish()}));
   }
   p.append(b('回到庭院',close));
  });
 }
 function notice(){
  for(const id of ['c6Shichiji','c6Hanabi'])note(id);
  show('花火案内 · 烟花时刻',p=>{
   const board=el('div',null,'fest-notice');board.append(el('strong','花火大会','fest-ja'),el('p','開始　午後七時','fest-ja'),el('small','东京物语 · 虚构祭典公告'));p.append(board);
   p.append(el('p','午後（ごご）是下午。七時读「しちじ」。这块牌子写的是晚上七点开始。','fest-copy'),sayable('七時',p,'听「七時」'),sayable(voiceLines.notice,p,'听一遍广播'),b('回到河堤',close));
  });
 }
 function choose(what){
  if(!s().met)return;
  if(!s().watch){s().watch=what;note('c6Invite');}
  if(what==='fish'){if(S().room!=='c6Fish')go('c6Fish');else say('c6PoolMet');scoop();}else go('c6River');
  put();
 }
 function openShow(){
  if(!s().met){show('河堤快要放烟花了',p=>{p.append(el('p','毕姆还没找到。离开这里也来得及，先按约定回红灯笼下面。','fest-copy'),b('去屋台街找他',()=>go('c6Lane')),b('先读时刻牌',notice));});return;}
  if(running){endShow();return;}
  note('c6Invite');
  show('选个位置看烟花',p=>{
   p.append(el('p','「一緒に花火を見ませんか？」是邀请人一起看烟花。你一说完，毕姆就把手上空瓶收起来了。','fest-copy'),sayable(words.c6Invite[0],p,'听这句邀请'),b('去栏杆旁 · 听见大家一起倒数',()=>fire('rail')),b('坐在草坡上 · 安静一点',()=>fire('grass')),b('先不放，回祭典',close));
  });
 }
 function fire(view){
  const f=s();if(!f.met||S().room!=='c6River')return;
  f.view=view;if(!f.watch)f.watch='river';put();close();running=true;say(f.done?'c6After':'c6RiverReady');
  burst.play(view,endShow);
 }
 function endShow(){
  if(!running||S().room!=='c6River')return;
  running=false;burst.stop();
  const f=s();f.river=true;put();
  say(f.done?'c6After':f.watch==='fish'?'c6FinalFish':'c6FinalRiver');
 }
 function finish(){
  if(!s().river)return;
  s().done=true;put();audio.fx('happy');say('c6After');
 }
 function camera(){
  if(S().room!=='c6River'){hint('去河堤用相机拍烟花。');return;}
  if(!s().river){hint('先看一次烟花，就能拍下那片天空。');return;}
  take('festivalRiver',{x:s().view==='grass'?35:55,y:46,allowPerson:s().met,onTake:()=>hint('照片已存进游戏手机相册。')});
 }
 function talk(){
  const area=S().room,f=s();
  if(!f.met||!['c6Lane','c6Fish','c6Shrine','c6River'].includes(area))return;
  const lines={
   c6Lane:f.order?'冰瓶子拿手里好凉。啊？不能摇？……你早说半秒就好了。':'我要是选的话就选蓝色的。它怎么没有蓝色味儿？',
   c6Fish:f.fishSession?'那条小鱼又回原地了。看来是它家门口，我刚蹲那儿半天怪不礼貌的。':'你等着，我这回保证不把整个纸网泡在水底下。',
   c6Shrine:f.wish?'我本来想看看你写了啥。想想算了，你想告诉我再说。':'在这儿说话轻点是吧？……我已经用最小声了。听见了吗？',
   c6River:f.river?'最后那朵蓝的，你看见没？我张着嘴看，一口气忘了吸。':'第一声响的时候，你喊我一下。我怕我光盯着别人倒数。'
  };
  show('和毕姆聊两句',p=>{
   p.append(el('p',lines[area],'fest-copy'));
   if(area==='c6Fish')p.append(b('跟他再捞一轮',scoop));
   if(area==='c6Lane')p.append(b('去喝汽水',drink),b('一起玩套圈',rings));
   if(area==='c6Shrine')p.append(b('走近绘马架',wish));
   if(area==='c6River')p.append(b(s().river?'拍一张留念':'问他坐哪里',s().river?camera:openShow));
   p.append(b('把这句记在心里，继续逛',close));
  });
 }
 function quiz(retry=null){
  let deck=retry||data.quiz[s().quizRuns%data.quiz.length],at=0,score=0,wrong=[];
  function draw(){
   if(at>=deck.length){
    const f=s();if(!retry){f.quizRuns=Math.min(9999,f.quizRuns+1);f.quizBest=Math.max(f.quizBest||0,score);}
    const reward=!retry&&score===4&&!f.rewarded;
    if(reward){f.rewarded=true;S().coins=Math.min(99999,S().coins+180);}put();
    show('祭典复习 · '+score+'/'+deck.length,p=>{
     p.append(el('p',(wrong.length?'答错的词已加入日语手帐，现在也能直接重练。':'这一组全对！')+(reward?' 第一次拿到满分，获得 180 円学习奖励。':''),'fest-copy'));
     if(wrong.length)p.append(b('只重做刚才错的题',()=>quiz(wrong)));
     p.append(b('换一组再练',()=>quiz()),b('回祭典',close));
    });return;
   }
   const row=deck[at];let heard=!row.audio;
   show('夏祭小测 · '+(at+1)+' / '+deck.length,p=>{
    p.append(el('p',row.prompt,'fest-copy'));
    const answers=el('div',null,'fest-quizopts');
    if(row.audio)p.append(b('播放日语，只听不看',()=>{pronounce(row.audio,p);heard=true;for(const o of answers.children)o.disabled=false;}));
    p.append(answers);
    for(const j of [0,1,2].map((_,i)=>(i+at+s().quizRuns)%3)){const bt=b(row.options[j],()=>{
      if(!heard)return;const pass=j===row.ok;if(pass)score++;else wrong.push(row);
      note(row.id);review(row.id,pass);
      show(pass?'答对啦':'先记进错题',q=>{q.append(el('p',row.why,'fest-copy'));if(row.audio)q.append(sayable(row.audio,q));q.append(b(at+1===deck.length?'看结果':'下一题',()=>{at++;draw();}));});
    });bt.disabled=!heard;answers.append(bt);}
    p.append(b('退出小测，不耽误祭典',close));
   });
  }
  draw();
 }
 const walk=k=>()=>go(k);
 const mapItem=['看会场图',map], phoneItem=['看 KakaoTalk 里的照片',phone];
 function actions(node){
  const f=s();
  if(running)return [['看烟花（可跳过动画）',endShow]];
  return ({
   c6Entrance:[phoneItem,['去屋台街找人',walk('c6Lane')],mapItem],
   c6GateBack:[['逛屋台街',walk('c6Lane')],['去神社庭院',walk('c6Shrine')],mapItem,['回公寓',home]],
   c6Street:[...(!f.met?[['问摊主往哪里走',ask],phoneItem]:[['跟毕姆聊聊',talk]]),['在屋台练点单',drink],['去套圈',rings],['去金鱼摊',walk('c6Fish')]],
   c6Pool:[['看看红灯笼底下',look],['走到金鱼盆旁',()=>go('c6Fish')],mapItem],
   c6Find:[['告诉他你怎么找到这儿的',()=>say(({photo:'c6MeetPhoto',ask:'c6MeetAsk',wander:'c6MeetWander'})[f.first]||'c6MeetWander')]],
   c6MeetPhoto:[['一起去捞金鱼',()=>choose('fish')],['邀请他去河堤',()=>choose('river')],['先自在逛逛',()=>say('c6PoolMet')]],
   c6MeetAsk:[['一起去捞金鱼',()=>choose('fish')],['邀请他去河堤',()=>choose('river')],['先自在逛逛',()=>say('c6PoolMet')]],
   c6MeetWander:[['一起去捞金鱼',()=>choose('fish')],['邀请他去河堤',()=>choose('river')],['先自在逛逛',()=>say('c6PoolMet')]],
   c6PoolMet:[['再试试捞金鱼',scoop],['问毕姆在看什么',talk],['一起去河堤',()=>choose('river')],mapItem],
   c6Quiet:[['写块绘马',wish],['回屋台街',walk('c6Lane')],['去河堤',walk('c6River')],mapItem],
   c6RiverEarly:[['看几点放烟花',notice],['回屋台找毕姆',walk('c6Lane')],mapItem],
   c6RiverReady:[['挑个位置看烟花',openShow],['读烟花时刻牌',notice],['先继续逛祭典',map]],
   c6FinalFish:[['等掌声停下来',finish]],
   c6FinalRiver:[['等掌声停下来',finish]],
   c6After:[['只拍烟花，或拍毕姆和烟花',camera],['做一组祭典复习',()=>quiz()],['烟花散场后继续逛',map],['第七章 · 海边的秘密',chapter7],['把夏天带回公寓',home]]
  })[node]||[mapItem];
 }
 function act(id){
  if(running){hint('烟花正在放，等最后一朵，或点下面跳过。');return;}
  ({c6Map:map,c6Phone:phone,c6Lane:walk('c6Lane'),c6Shrine:walk('c6Shrine'),c6Gate:walk('c6Gate'),c6Rings:rings,c6Drink:drink,c6Ask:ask,c6Fish:walk('c6Fish'),c6Scoop:scoop,c6River:walk('c6River'),c6Wish:wish,c6Look:look,c6Time:notice,c6Show:openShow,c6Camera:camera})[id]?.();
 }
 function bag(p){
  const f=s();
  if(f.order)p.append(el('p',f.order==='paid'?'夏祭小物 · 两瓶弹珠汽水':'祭典回忆 · 两小杯试喝汽水','caption'));
  if(f.wishTaken)p.append(el('p','夏祭收藏 · '+wishes[f.wish||'day']+'（绘马近照在手机相册）','caption'));
  if(f.ringGift)p.append(b('夏祭限定 · 蓝浪挂饰',()=>show('蓝浪挂饰',q=>q.append(el('p','套圈老板从架子底下拿出的蓝布小挂饰。边沿绣着一道歪歪扭扭的白色浪花。','fest-copy'),b('放回背包',close)))));
 }
 return {visit,go,actions,act,paint,talk,bag,afterPhone,wish};
}
window.TokyoChapter6={rooms,vn,blank,clean,create};
})();
