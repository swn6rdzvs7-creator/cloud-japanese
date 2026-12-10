"use strict";
(() => {
 const has=(o,k)=>Object.hasOwn(o||{},k);
 const chapters=[
  [0,'五十音教室',s=>true,[
   ['intro','和电次、可可开始五十音课','点序章开场的继续按钮。',s=>s.pro.opened],
   ['row','翻开任意一行五十音','在五十音课桌选一行，例如 あ・い・う・え・お。',s=>s.pro.visited],
   ['end','离开五十音教室','在课桌选择结束序章。日语练习不阻挡第一章。',s=>s.pro.done]
  ],[
   ['quiz','做完一轮假名练习','课桌 → 做题模式；不用满分。',s=>Object.values(s.pro.quiz||{}).some(x=>x.n>0)],
   ['write','留下一次假名手写记录','进入手写，写完后点记录。',s=>Object.values(s.pro.written||{}).some(Boolean)]
  ]],
  [1,'东京的第一场雨',s=>true,[
   ['umbrella','拿透明伞出门','公寓玄关拿伞，再去雨巷。',s=>s.flags.street],
   ['share','把吃的分享给电次','便利店结账后，在屋檐下找电次。',s=>s.flags.shared],
   ['end','回公寓说「我回来了」','回到公寓，选和可可打招呼。',s=>s.flags.end]
  ],[
   ['note','找到纸箱里的便签','点公寓里尚未拆开的纸箱。',s=>s.flags.note],
   ['feed','给可可吃零食','从冰箱拿零食，再喂给可可。',s=>s.flags.fed],
   ['play','和可可玩一次球','布球在纸箱里；拿出来，在公寓把球丢给可可。',s=>s.flags.played]
  ]],
  [2,'便利店的偶遇',s=>s.flags.end,[
   ['oranges','帮忙收好滚落的橘子','进便利店后，把门边的橘子放回筐。',s=>s.c2.cleared],
   ['pay','完成一次便利店结账','从货架放商品进篮子，再去收银台。',s=>s.c2.paid],
   ['end','出店结束早餐剧情','结账后走出便利店，继续街上的对话。',s=>s.c2.done]
  ],[
   ['jobs','做完三种词汇兼职','便利店兼职板，三种各做一次；不必同一天。',s=>Object.keys(s.c2.worked).length>=3],
   ['ticket','收下店员送的车票','做完两种兼职后，回兼职板领取小礼物。',s=>s.c2.ticket]
  ]],
  [3,'沿着站牌去看海',s=>s.c2.done,[
   ['train','看对站牌并上车','车站看发车牌，选好站台，等乘客先下车。',s=>['train','bay','done'].includes(s.c3.phase)],
   ['arrive','在千叶港下车','看车厢屏幕的「次は」，到站后开门下车。',s=>['bay','done'].includes(s.c3.phase)],
   ['end','收尾海边行程','在千叶港继续海边剧情。',s=>s.c3.phase==='done']
  ],[
   ['lesson','读一次站台小课','车站或日语手帐 → 站台小课，再点「学过了，自己试一块站牌」。',s=>s.c3.lesson],
   ['post','收集蓝色明信片','到千叶港后找明信片。',s=>s.c3.post],
   ['quiz','完成一轮回程小测','海边后记或手帐 → 回程小测，不要求满分。',s=>s.c3.runs>0]
  ]],
  [4,'咖啡厅的第一份兼职',s=>s.c3.phase==='done',[
   ['start','到蓝门咖啡见澪','打开第四章，和澪聊第一班。',s=>s.c4.entered],
   ['serve','完成第一班的两张订单','在柜台看订单、选杯子和饮品，做完两单。',s=>s.c4.served>=2],
   ['end','第一班下班','两单交完后继续和澪说话。',s=>s.c4.done]
  ],[
   ['menu','翻阅手写菜单上的词','在店里翻菜单，点开任意一个词。',s=>s.c4.book.length>0],
   ['shift','完成一次练习值班','首班结束后，去柜台开启两单练习。',s=>s.c4.runs>0]
  ]],
  [5,'樱花树下的约定',s=>s.c4.done,[
   ['meet','约明日香并在公园见面','看约见消息，选时间，去公园赴约。',s=>s.c5.arrived],
   ['photo','留一张赏樱照片','赴约后打开相机，拍风景或带上明日香。',s=>s.c5.photo],
   ['end','告诉明日香你的喜好并收尾','拍完照说你喜欢什么，再结束赏樱。',s=>s.c5.done]
  ],[
   ['board','看一条公园告示词汇','从公园告示或日语手帐打开小课，点一个词。',s=>s.c5.boardSeen],
   ['quiz','做完一组赏樱复习','赏樱后记或日语手帐 → 赏樱复习。',s=>s.c5.quizRuns>0]
  ]],
  [6,'夏日祭典',s=>s.c5.done,[
   ['beam','在夏日祭找到毕姆','可看红灯笼的照片、问摊主，或直接逛到金鱼摊。',s=>s.c6.met],
   ['sky','在河堤看完烟花','找到毕姆后去河堤，选位置看烟花。',s=>s.c6.river],
   ['end','结束夏祭夜','烟花过后继续毕姆的收尾对白。',s=>s.c6.done]
  ],[
   ['drink','在屋台点或试喝弹珠汽水','屋台街 → 练点单；付钱和免费试喝都算。',s=>!!s.c6.order],
   ['fish','玩完一次捞金鱼','金鱼摊 → 捞金鱼；不用捞满。',s=>s.c6.fishSession>0],
   ['ring','拿到蓝浪挂饰','屋台街玩套圈，一轮套中两次即可。',s=>s.c6.ringGift],
   ['wish','带走一张绘马照片','神社写好心愿，再拍下绘马。',s=>s.c6.wishTaken],
   ['photo','拍一张河堤烟花','看完烟花再开相机，风景或合照均可。',s=>has(s.photos,'festFireworks')||has(s.photos,'festBeam')],
   ['quiz','完成一组夏祭复习','烟花结束后，从夏祭后记开始复习。',s=>s.c6.quizRuns>0]
  ]],
  [7,'海边的秘密',s=>s.c6.done,[
   ['return','坐上回程列车','从海边照相馆选去坐回程列车。',s=>s.room==='c7Train'||s.c7.done],
   ['end','结束海边旅程','在列车上给今天留句话，或选先不写。',s=>s.c7.done]
  ],[
   ['tide','找回潮池旧照片并回到岸上','步道 → 下潮池；涨潮后走另一条路回来。',s=>s.c7.tide.complete],
   ['secret','问毕姆照片背后的故事','照相馆翻照片，再问毕姆发现了什么。',s=>s.c7.clue],
   ['photo','在海边拍一张照片','海岸步道打开相机。',s=>has(s.photos,'seaDiary')||has(s.photos,'seaDiaryBeam')],
   ['caption','在回程手帐留下一句日语','回程列车 → 给今天留句话；可以不附照片。',s=>!!s.c7.caption],
   ['directions','在车站做一次方向练习','车厢 → 听方向找出口；提示后走对也算。',s=>s.c7.tide.exit],
   ['quiz','完成一轮海边复习','回程列车或日语手帐 → 海边复习。',s=>s.c7.runs>0]
  ]],
  [8,'校园生活',s=>s.c7.done,[
   ['room','进摄影部活动室','从社团告示廊进活动室；不会拼也可以请凪带路。',s=>s.room==='c8Club'||s.c8.done],
   ['end','为第一次社团参观收尾','在桌上选一张照片，或选今天只参观。',s=>s.c8.done]
  ],[
   ['notice','贴好摄影部更正条','告示廊 → 查看招新告示，核对借用单后拼句。',s=>s.c8.sent],
   ['library','拼出图书馆的约见留言','活动室桌上 → 重新约图书馆。',s=>!!(s.c8.transfer&1)],
   ['classroom','拼出教室的约见留言','活动室桌上 → 重新约教室。',s=>!!(s.c8.transfer&2)],
   ['listen','听懂录音里约见的时间地点','活动室桌上 → 录音里的约定。',s=>s.c8.listen],
   ['print','为社团记录选一张照片','活动室桌上 → 选一张想挂上墙的照片。',s=>!!s.c8.joined]
  ]]
 ];
 const label=n=>['序','一','二','三','四','五','六','七','八'][n]==='序'?'序章':'第'+['序','一','二','三','四','五','六','七','八'][n]+'章';
 function chapterOf(room){
  if(room==='prologue')return 0;
  if(/^ch2/.test(room))return 2;
  const n=/^c([3-8])/.exec(room)?.[1];return n?Number(n):1;
 }
 function clean(raw){
  const out={done:{},seen:{}};
  for(const [n,,,main,extra] of chapters){
   for(const [k] of [...main,...extra])if(raw?.done?.[n+':'+k]===true)out.done[n+':'+k]=true;
   for(const k of ['main','all'])if(raw?.seen?.[n+':'+k]===true)out.seen[n+':'+k]=true;
  }return out;
 }
 function state(s,n){
  const c=chapters[n];const available=!!c[2](s);
  const map=t=>t.map(([k,name,where,check])=>({key:n+':'+k,name,where,done:s.quests.done[n+':'+k]===true||!!check(s)}));
  const main=map(c[3]),extra=map(c[4]),all=[...main,...extra];
  const total=all.length,count=all.filter(x=>x.done).length;
  return {n,label:label(n),title:c[1],available,main,extra,total,count,story:main.at(-1).done,all:count===total,next:all.find(x=>!x.done)};
 }
 function sync(s,initialize=false){
  const events=[];
  for(const [n] of chapters){
   const v=state(s,n);if(!v.available)continue;
   for(const t of [...v.main,...v.extra])if(t.done)s.quests.done[t.key]=true;
   let notice='';
   for(const [kind,done] of [['main',v.story],['all',v.all]])if(done&&!s.quests.seen[n+':'+kind]){
    s.quests.seen[n+':'+kind]=true;notice=kind;
   }
   if(notice&&!initialize)events.push({n,kind:notice,count:v.count,total:v.total});
  }return events;
 }
 function create({S,el,b,show,close,enter}){
  let notices=[],pending=false,timer=null,node=null;
  const button=document.getElementById('tasks');
  function paint(){const v=state(S(),chapterOf(S().room));button.textContent='任务 '+v.count+'/'+v.total;button.setAttribute('aria-label',v.label+'任务 '+v.count+'/'+v.total);}
  function announce(events){
   if(!events.length)return;
   for(const event of events){
    const i=notices.findIndex(x=>x.n===event.n);
    if(i<0)notices.push(event);else if(event.kind==='all')notices[i]=event;
   }
   if(pending)return;pending=true;requestAnimationFrame(()=>{
    pending=false;
    if(node){const i=notices.findIndex(x=>x.n===Number(node.dataset.chapter)&&x.kind==='all');if(i>=0){node.remove();node=null;clearTimeout(timer);notices.unshift(...notices.splice(i,1));}}
    display();
   });
  }
  function display(){
   if(node||!notices.length)return;
   const x=notices.shift(),finished=x.kind==='all';
   node=el('aside',null,'quest-toast'+(finished?' quest-complete':''));
   node.dataset.chapter=x.n;node.setAttribute('role','status');
   node.append(el('strong',label(x.n)+(finished?'通关！':'主线完成')),
    el('span',finished?'本章任务全部完成 · '+x.total+'/'+x.total:'本章 '+x.count+'/'+x.total+' 项完成，选做任务可以回来补。'),
    b('看任务',()=>{dismiss();open(x.n);},'quest-toast-open'),b('知道了',dismiss,'quest-toast-close'));
   const host=document.querySelector('dialog[open]')||document.body;host.append(node);
   timer=setTimeout(dismiss,8500);
  }
  function dismiss(){clearTimeout(timer);node?.remove();node=null;if(notices.length)requestAnimationFrame(display);}
  for(const d of document.querySelectorAll('dialog'))d.addEventListener('close',()=>{if(node&&d.contains(node))document.body.append(node);});
  function progress(v){return v.all?'已通关 · '+v.total+'/'+v.total:v.story?'主线完成 · '+v.count+'/'+v.total:v.available?v.count+'/'+v.total+' 项完成':'尚未解锁';}
  function menu(){show('章节与任务',p=>{
   const here=chapterOf(S().room);p.append(el('p','先走主线解锁下一章。选做任务可回头补，全勾完才会显示「已通关」。','quest-intro'));
   for(const [n] of chapters){
    const v=state(S(),n),r=el('div',null,'quest-chapter');
    const title=b(v.label+' · '+v.title,()=>open(n),'quest-link');title.append(el('small',progress(v)+(n===here?' · 当前':'')));
    const go=b('进入',()=>enter(n),'quest-enter');go.disabled=!v.available;r.append(title,go);p.append(r);
   }
  });}
  function open(n=chapterOf(S().room)){
   const v=state(S(),n);show(v.label+' · '+v.title,p=>{
    p.append(el('p',progress(v),'quest-progress'+(v.all?' quest-complete':'')));
    if(!v.available)p.append(el('p','先完成上一章主线即可解锁，不要求上一章选做任务全做完。','quest-intro'));
    else if(v.next)p.append(el('p','下一项：'+v.next.name+'。'+v.next.where,'quest-next'));
    else p.append(el('p','这一章的任务全勾完了，可以自由回访。','quest-next'));
    for(const [title,tasks] of [['主线',v.main],['选做 · 计入全通关',v.extra]]){
     const list=el('ul',null,'quest-list');p.append(el('h3',title),list);
     for(const item of tasks){const li=el('li',null,item.done?'quest-done':'');li.append(el('span',item.done?'✓':'○','quest-mark'));const copy=el('div');copy.append(el('strong',item.name),el('small',item.done?'已完成':item.where));li.append(copy);list.append(li);}
    }
    if(v.available&&n!==chapterOf(S().room))p.append(b('进入这一章',()=>enter(n)));
    p.append(b('看全部章节',menu),b('回游戏',close));
   });
  }
  button.onclick=()=>open();return {paint,announce,menu,open};
 }
 window.TokyoTasks={clean,state,sync,create,chapterOf,label};
})();
