"use strict";
(() => {
const D=window.TOKYO;
const words={
  ocha:['お茶','おちゃ','ocha','茶'],kohii:['コーヒー','こーひー','kōhī','咖啡'],
  hotto:['ホット','ほっと','hotto','热饮；热的'],cafeaisu:['アイス','あいす','aisu','冰饮；冰的'],
  tennai:['店内','てんない','tennai','店内；堂食'],mochikaeri:['持ち帰り','もちかえり','mochikaeri','外带'],
  onegai:['お願いします','おねがいします','onegai shimasu','麻烦您；请']
};
Object.assign(D.words,words);
Object.assign(D.nodes,{
  c4Start:['旁白','隔了几天，你在回公寓的路上遇到一场急雨。蓝门咖啡店还亮着灯，门口的招工板被风掀倒了。你扶住板子，里面的人隔着玻璃冲你招手。'],
  c4Meet:['澪','谢谢。今天搭班的人堵在路上了，我在吧台和门之间跑了四趟。你要是来问兼职，时机可真准。先别答应，进来听听我们怎么点单。'],
  c4Ready:['澪','菜单上那个「お茶」，你是不是见过？先听一下。咖啡写成「コーヒー」，后面两个横杠都要拖长。忙起来不用整句都懂，把喝什么、冷热、在哪喝这三件事听明白就行。'],
  c4Rush:['旁白','雨突然砸大了。两位客人几乎同时进门：一位去窗边揉了揉冻红的手，另一位站着看车次，赶着走。打印机同时吐出两张小票。'],
  c4Prep:['澪','两张单别叠在一起。杯子放好，选冷热，再倒饮料；最后送对地方。不懂就先问，我在旁边。'],
  c4After:['澪','外带的那位刚好赶上车，窗边那位把伞留在门边，说明天还来。她谢的是你，你刚才听见了吗？'],
  c4Pay:['澪','给，这是你第一班的工钱。下次有空就在 KakaoTalk 找我，我叫澪。你不用等认识的人带路了，这里你自己就能来。'],
  c4End:['旁白','澪给你留了一角桌面写下今天认出的词。雨停时，玻璃上留下两条歪歪扭扭的水线。你拍了张店里的照片，记下这份兼职从哪儿开始。']
});
const roomKey='c4Cafe',name='高円寺 · 蓝门咖啡店',vn=new Set(['c4Meet','c4Ready','c4After','c4Pay']);
D.props[roomKey]=[['cafeMenu','看手写菜单',78,24],['cafeCounter','去吧台接单',66,65],['cafeLeave','回公寓',88,81]];
const normal=[
 {guest:'窗边客人',number:'01',drink:'kohii',temp:'hotto',place:'tennai',line:'ホットコーヒーをお願いします。店内で。',reading:'ほっと こーひー を おねがいします。てんない で。',zh:'请给我热咖啡，在店里喝。'},
 {guest:'赶电车的客人',number:'02',drink:'ocha',temp:'cafeaisu',place:'mochikaeri',line:'冷たいお茶をお願いします。持ち帰りで。',reading:'つめたい おちゃ を おねがいします。もちかえり で。',zh:'请给我冰茶，外带。',aside:'冷たい（つめたい）也是「冰凉的」。'}
];
const practice=[
 {guest:'早班上班族',number:'11',drink:'kohii',temp:'cafeaisu',place:'mochikaeri',line:'アイスコーヒーをお願いします。持ち帰りで。',reading:'あいす こーひー を おねがいします。もちかえり で。',zh:'请给我冰咖啡，外带。'},
 {guest:'附近的住客',number:'12',drink:'ocha',temp:'hotto',place:'tennai',line:'温かいお茶をお願いします。店内で。',reading:'あたたかい おちゃ を おねがいします。てんない で。',zh:'请给我热茶，在店里喝。',aside:'温かい（あたたかい）指温热。'},
 {guest:'在店里看书的人',number:'21',drink:'kohii',temp:'cafeaisu',place:'tennai',line:'アイスコーヒーをお願いします。店内で。',reading:'あいす こーひー を おねがいします。てんない で。',zh:'请给我冰咖啡，在店里喝。'},
 {guest:'隔壁的花店店员',number:'22',drink:'ocha',temp:'hotto',place:'mochikaeri',line:'温かいお茶をお願いします。持ち帰りで。',reading:'あたたかい おちゃ を おねがいします。もちかえり で。',zh:'请给我热茶，外带。',aside:'温かい（あたたかい）指温热。'}
];
const day=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
const deck=key=>key==='work-a'?practice.slice(0,2):key==='work-b'?practice.slice(2):normal;
const blankBuild=()=>({cup:'',temp:'',drink:'',hint:false,listen:false,miss:0,served:false,wrong:[]});
const blank=()=>({entered:false,done:false,book:[],served:0,counter:blankBuild(),work:null,paidDay:'',runs:0,shiftInterest:''});
function cleanBuild(d){const b=blankBuild();if(!d||typeof d!=='object')return b;
 for(const [k,options] of Object.entries({cup:['mug','take'],temp:['hotto','cafeaisu'],drink:['ocha','kohii']}))if(options.includes(d[k]))b[k]=d[k];
 for(const k of ['hint','listen','served'])b[k]=d[k]===true;
 b.wrong=Array.isArray(d.wrong)?[...new Set(d.wrong.filter(k=>['cup','temp','drink','delivery'].includes(k)))]:[];
 if(Number.isSafeInteger(d.miss))b.miss=Math.max(0,Math.min(99,d.miss));return b;
}
function clean(o){const s=blank();if(!o||typeof o!=='object')return s;
 for(const k of ['entered','done'])s[k]=o[k]===true;
 if(Array.isArray(o.book))s.book=[...new Set(o.book.filter(k=>Object.hasOwn(words,k)))];
 if(Number.isSafeInteger(o.served))s.served=Math.max(0,Math.min(2,o.served));
 if(Number.isSafeInteger(o.runs))s.runs=Math.max(0,Math.min(9999,o.runs));
 if(/^\d{4}-\d{2}-\d{2}$/.test(o.paidDay))s.paidDay=o.paidDay;
 if(['morning','later'].includes(o.shiftInterest))s.shiftInterest=o.shiftInterest;
 s.counter=cleanBuild(o.counter);
 if(['work-a','work-b'].includes(o.work?.deck)&&[0,1,2].includes(o.work?.order))s.work={deck:o.work.deck,order:o.work.order,day:/^\d{4}-\d{2}-\d{2}$/.test(o.work.day)?o.work.day:day(),counter:cleanBuild(o.work.counter)};
 return s;
}
const art={
 mug:'<path d="M10 16H36V32A9 9 0 0 1 27 41H19A9 9 0 0 1 10 32ZM36 19H40A5 5 0 0 1 40 29H36"/><path d="M7 43H43"/>',
 take:'<path d="M12 17H36L33 42H15Z"/><path d="M9 17H39L36 11H13ZM13 25H35M14 32H34"/>',
 hotto:'<path d="M21 8c10 8-8 9 1 17M30 6c10 8-8 9 1 17M10 30h28M12 38h24"/>',
 cafeaisu:'<path d="M11 12l12-4 13 5 2 21-13 7-13-6zM11 12l13 6 12-5M24 18l1 23"/>',
 kohii:'<ellipse cx="24" cy="25" rx="13" ry="18" transform="rotate(38 24 25)"/><path d="M34 11c-3 12-17 15-20 28"/>',
 ocha:'<path d="M10 39c4-20 16-28 30-28-1 16-9 27-26 26M12 37c7-7 13-12 22-19"/>'
};
function create({chapter5,S,el,b,show,close,put,say,room,learn,hint,audio,review,pronounce,phone}){
 const s=()=>S().c4,ready=()=>S().c3.phase==='done';
 let warning='',showSample=false;
 const title=(p,heading)=>p.append(el('strong',heading,'cf-label'));
 const speak=(w,p)=>{if(audio.hasVoice(w))p.append(b('听'+('「'+w+'」')+(audio.voiceLabel(w)==='听合成发音'?'（合成）':''),()=>pronounce(w,p),'cf-quiet'))};
 function visit(){
  if(!ready()){hint('先走完第三章，在海边收好明信片。');return;}
  warning='';showSample=false;
  if(s().done){room(roomKey,'c4End','bell');return;}
  const node=!s().entered?'c4Start':s().served>=2?'c4After':'c4Prep';
  room(roomKey,node,'bell');
 }
 function meet(){s().entered=true;put();say('c4Meet');}
 function home(){room('home',S().flags.end?'end':'start')}
 function viewWord(key,p){const w=words[key];if(!s().book.includes(key)){s().book.push(key);learn(key,false);}
  p.append(el('strong',w[0]),el('p',w[1]+' · '+w[2]+' · '+w[3],'cf-reading'));speak(w[0],p);
  if(key==='ocha')p.append(el('p','就是五十音序章「あ・い・う・え・お」里的例词。开头还是那个「お」。','cf-note'));
  if(key==='kohii')p.append(el('p','「ー」把前面的音拉长。两个长音分别在「コ」和「ヒ」之后。','cf-note'));
  if(key==='hotto')p.append(el('p','小「ッ」不是单独读成「つ」。在「ト」前短暂停一下。','cf-note'));
  if(key==='mochikaeri')p.append(el('p','店员问「お持ち帰りですか？」是礼貌地问「要带走吗？」。','cf-note'));
 }
 function menu(){
  show('蓝门咖啡 · 手写菜单',p=>{
   const page=el('div',null,'cf-menu');page.append(el('p','BLUE DOOR COFFEE｜本日のメニュー','cf-overline'));title(page,'先认出喝什么，再读冷热和堂食。');
   const area=el('div',null,'cf-translate');
   for(const [label,keys] of [['饮品',['ocha','kohii']],['冷热',['hotto','cafeaisu']],['在哪里喝',['tennai','mochikaeri']],['一句礼貌点单',['onegai']]]){
    const section=el('section',null,'cf-menu-row');section.append(el('h3',label));for(const k of keys)section.append(b(words[k][0],()=>{area.replaceChildren();viewWord(k,area);},'cf-word'));page.append(section);
   }
   area.setAttribute('aria-live','polite');page.append(area);
   const sample=el('section',null,'cf-example');sample.append(el('p','客人：「ホットコーヒーをお願いします。店内で。」','cf-ticket-line'),el('p','请给我热咖啡，在店里喝。','cf-reading'),el('p','饮品 + をお願いします 可以用来礼貌地点单。「を」在这里念 o。「店内で」说的是在哪里喝。','cf-note'));
   if(showSample){speak('ホットコーヒーをお願いします。店内で。',sample);page.append(sample);}
   page.append(b(showSample?'收起点单示范':'看澪示范一单',()=>{showSample=!showSample;menu()},'cf-quiet'));
   const ref=el('a','日本国际交流基金《IRODORI》点单原声','cf-source');ref.href='https://www.irodori.jpf.go.jp/en/starter/audio/lesson06.html';ref.target='_blank';ref.rel='noopener';page.append(ref);
   p.append(page,b('合上菜单',close));
  });
 }
 function shift(){
  if(!s().entered&&!s().done){meet();return;}
  if(s().done){workMenu();return;}
  if(s().served>=2){close();say('c4After');return;}
  openCounter(false);
 }
 function workMenu(){
  show('蓝门咖啡 · 今日值班',p=>{
   p.append(el('p',s().paidDay===day()?'今天的练习班工资已经领过。还可以练习，不再重复领钱。':'新的一班，两张不同点单。做完正常班，今天可领 180 円。', 'cf-note'));
   if(s().shiftInterest==='morning')p.append(el('p','澪把你想排上午班的时间写到班表上了。','cf-reading'));
   if(s().shiftInterest==='later')p.append(el('p','澪在班表留了空位，等你有空再约。','cf-reading'));
   p.append(b(s().work?'接着做没做完的单':'开始两单练习',()=>{
    if(!s().work)s().work={deck:s().runs%2?'work-b':'work-a',day:day(),order:0,counter:blankBuild()};put();openCounter(true);
   }),b('翻看手写菜单',menu),b('先收起来',close));
  });
 }
 function finish(){
  if(s().served<2)return;
  if(!s().done){s().done=true;S().coins=Math.min(99999,S().coins+280);put();audio.fx('happy');hint('第一班工资 +280 円 · 已收进钱包');}
  say('c4End');
 }
 function settleWork(w){
  if(w.order<2)return;
  const reward=w.day===day()&&s().paidDay!==day();
  if(reward){s().paidDay=day();S().coins=Math.min(99999,S().coins+180);}
  s().runs++;s().work=null;put();audio.fx('happy');
  show('小班已结束',p=>{p.append(el('p',reward?'今天的工钱 +180 円。':'这轮记为练习，没有重复发工资。','fresh'),el('p','现在钱包里有 '+S().coins+' 円。'),b('回值班板',workMenu),b('关上订单板',close));});
 }
 function openCounter(isWork){
  const w=isWork?s().work:null;if(isWork&&!w){workMenu();return;}
  if(isWork&&w.order>=2){settleWork(w);return;}
  if(!isWork&&s().served>=2){close();say('c4After');return;}
  const i=w?w.order:s().served,order=(w?deck(w.deck):normal)[i],prep=w?w.counter:s().counter;
  show((w?'复习班':'第一班')+'　'+(i+1)+'/2',p=>{
   const board=el('div',null,'cf-board');const ticket=el('section',null,'cf-ticket');
   ticket.append(el('div','NO. '+order.number+'　'+order.guest,'cf-overline'));
   const line=prep.listen?(order.aside&&order.temp==='hotto'?'温かい［　］をお願いします。':'［　］をお願いします。')+(order.place==='tennai'?'店内で。':'持ち帰りで。'):order.line;
   const jp=el('strong',line,'cf-ticket-line');jp.lang='ja';ticket.append(jp);
   if(prep.listen)ticket.append(el('p','录音只念饮品词，不念整张订单。其余线索看小票。','cf-reading'));
   if(prep.hint){ticket.append(el('p',order.reading,'cf-reading'),el('p',order.zh+(order.aside?' '+order.aside:''),'cf-reading'));}
   const help=el('div',null,'cf-ticket-actions');
   if(prep.listen){const label=b('听客人说的饮品',()=>pronounce(words[order.drink][0],help),'cf-quiet');help.append(label);}
   if(!prep.listen&&audio.hasVoice(order.line))help.append(b('听整张点单'+(audio.voiceLabel(order.line)==='听合成发音'?'（合成）':''),()=>pronounce(order.line,help),'cf-quiet'));
   if(!prep.served&&!prep.hint&&prep.listen)help.append(b('切回读单模式',()=>{prep.listen=false;put();openCounter(isWork)},'cf-quiet'));
   if(!prep.served&&!prep.hint&&!prep.listen&&audio.hasVoice(words[order.drink][0]))help.append(b('试试听饮品',()=>{prep.listen=true;put();openCounter(isWork)},'cf-quiet'));
   if(!prep.hint&&!prep.served)help.append(b('看中文提示',()=>{prep.hint=true;put();openCounter(isWork)},'cf-quiet'));
   ticket.append(help);board.append(ticket);
   if(prep.served){
    board.append(el('p',i===0&&!w?'窗边客人握住杯耳，朝你点了点头。':'客人接稳了杯子：「ありがとうございます。」','cf-feedback'),
     el('p',order.line+'　'+order.zh,'cf-reading'),
     b(i===0?'下一张订单':isWork?'结算练习班':'交班，找澪',()=>{
      warning='';if(w){w.order++;w.counter=blankBuild();put();openCounter(true);}else{s().served++;s().counter=blankBuild();put();openCounter(false);}
     },'cf-commit'));p.append(board);return;
   }
   const station=el('section',null,'cf-station');const slot=el('div',null,'cf-slot');
   slot.append(el('span','制作垫 · '+(prep.cup?(prep.cup==='mug'?'陶瓷杯':'带盖纸杯'):'还没放杯子')+(prep.temp?(prep.temp==='hotto'?' · 热水':' · 冰块'):'')+(prep.drink?(prep.drink==='ocha'?' · 已倒茶':' · 已倒咖啡'):'')));
   if(prep.cup){slot.dataset.fill=prep.drink;slot.dataset.temp=prep.temp;const cup=cupImage(prep.cup);if(prep.drink)cup.append(el('i',null,'cf-liquid'));slot.prepend(cup);}
   function choose(k,v){
    if(k!=='cup'&&!prep.cup){warning='先放一个杯子，才能往里加。';openCounter(isWork);return;}
    if(k==='drink'&&!prep.temp){warning='先决定加冰还是用热水。';openCounter(isWork);return;}
    if(k==='cup'&&prep.cup!==v){prep.temp='';prep.drink='';}
    if(k==='temp'&&prep.temp!==v)prep.drink='';
    prep[k]=v;warning='';put();audio.fx(k==='drink'?'take':'tap');openCounter(isWork);
   }
   station.append(slot);
   for(const [name,k,options] of [['杯子','cup',[['mug','陶瓷杯'],['take','带盖纸杯']]],['冷热','temp',[['hotto','热水'],['cafeaisu','冰块']]],['饮品','drink',[['kohii','咖啡'],['ocha','茶']]]]){
    const row=el('div',null,'cf-supply');row.append(el('span',name,'cf-overline'));
    for(const [key,label] of options){const tool=b('',()=>choose(k,key),'cf-tool');tool.setAttribute('aria-label',label);tool.setAttribute('aria-pressed',String(prep[k]===key));tool.append(cupImage(key),el('span',label));row.append(tool);drag(tool,()=>slot,()=>choose(k,key));}
    station.append(row);
   }
   board.append(station);
   const err=el('p',warning||'可点选物品，也可以把它们拖到制作垫。','cf-feedback');err.setAttribute('role','status');board.append(err);
   const foot=el('div',null,'cf-ticket-actions');
   if(prep.cup)foot.append(b('清空这杯重做',()=>{prep.cup=prep.temp=prep.drink='';warning='';put();openCounter(isWork)},'cf-quiet'));
   foot.append(b('暂时离开柜台',()=>{warning='';close()},'cf-quiet'));
   board.append(foot);
   if(prep.drink){
    const deliver=el('div',null,'cf-deliver');const carry=b('成品杯',()=>{warning='选择窗边桌或取餐口，也可以拖动这杯。';err.textContent=warning;},'cf-carry');carry.prepend(cupImage(prep.cup));
    const a=b('送到窗边桌',()=>send('tennai'),'cf-commit'),z=b('送到取餐口',()=>send('mochikaeri'),'cf-commit');
    deliver.append(carry,a,z);board.append(deliver);drag(carry,()=>[a,z],target=>send(target===a?'tennai':'mochikaeri'));
   }
   function send(place){
    if(prep.served||!prep.drink)return;
    const wrong=prep.cup!==(order.place==='tennai'?'mug':'take')?'cup':prep.temp!==order.temp?'temp':prep.drink!==order.drink?'drink':place!==order.place?'delivery':'';
    if(wrong){
     prep.miss=Math.min(99,prep.miss+1);if(!prep.wrong.includes(wrong))prep.wrong.push(wrong);
     const wordsToCheck={cup:order.place,temp:order.temp,drink:order.drink,delivery:order.place}, key=wordsToCheck[wrong];
     learn(key,false);review(key,false);warning=({cup:'澪挡了一下杯垫：先确认客人是店里喝还是带走，再换杯子。',temp:'澪摸了摸杯壁：看看这是冷的还是热的。',drink:'澪扶住托盘：再看看客人点的饮品名。',delivery:'澪指向小票最后一行：这杯要送到哪里？'})[wrong];
    }else{
     prep.served=true;warning='';for(const [key,axis] of [[order.drink,'drink'],[order.temp,'temp'],[order.place,'cup']]){learn(key,false);if(!prep.hint&&!prep.wrong.includes(axis)&&!(axis==='cup'&&prep.wrong.includes('delivery')))review(key,true);}
     audio.fx('happy');
    }
    put();openCounter(isWork);
   }
   p.append(board);
  });
 }
 function cupImage(k){const x=el('span',null,'cf-illustration');x.setAttribute('aria-hidden','true');x.innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+art[k]+'</svg>';return x;}
 function drag(source,targets,drop){
  let move=null,suppress=false;
  source.addEventListener('click',e=>{if(suppress){e.stopImmediatePropagation();e.preventDefault();suppress=false;}},true);
  source.addEventListener('pointerdown',e=>{if(e.button!==0)return;suppress=false;move={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};source.setPointerCapture(e.pointerId)});
  source.addEventListener('pointermove',e=>{if(move?.id!==e.pointerId)return;const x=e.clientX-move.x,y=e.clientY-move.y;if(Math.hypot(x,y)>7)move.moved=true;if(move.moved){source.classList.add('cf-drag');source.style.translate=x+'px '+y+'px';}});
  const finish=(e,cancel)=>{if(move?.id!==e.pointerId)return;const d=move;move=null;source.classList.remove('cf-drag');source.style.translate='';if(cancel||!d.moved)return;suppress=true;const t=[targets()].flat().filter(Boolean).find(x=>{const r=x.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;});if(t)drop(t);};
  source.addEventListener('pointerup',e=>finish(e,false));source.addEventListener('pointercancel',e=>finish(e,true));
 }
 function actions(node){
  return ({
   c4Start:[['扶起招工板，进店',meet],['先回公寓',home]],
   c4Meet:[['听澪介绍菜单',()=>say('c4Ready')]],
   c4Ready:[['看手写菜单',menu],['去吧台试一单',()=>say('c4Rush')]],
   c4Rush:[['帮澪接住两张订单',()=>say('c4Prep')]],
   c4Prep:[['开始制作',()=>openCounter(false)],['回看手写菜单',menu],['休息一下，回公寓',home]],
   c4After:[['跟澪交班',()=>say('c4Pay')]],
   c4Pay:[['收下工资，交换联系方式',finish]],
   c4End:[['第五章 · 樱花树下的约定',chapter5],['打开 KakaoTalk 找澪',phone],['再做一班练习',workMenu],['复习手写菜单',menu],['回公寓看看可可',home]]
  })[node]||[];
 }
 return {visit,actions,menu,act:id=>({cafeMenu:menu,cafeCounter:shift,cafeLeave:home})[id]?.()};
}
window.TokyoChapter4={blank,clean,create,roomKey,name,vn};
})();
