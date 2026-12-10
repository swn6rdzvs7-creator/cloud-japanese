"use strict";
(() => {
const D=window.TOKYO;
const words={eki:['駅','えき','eki','车站'],bansen:['番線','ばんせん','bansen','铁路站台的编号'],nanbansen:['何番線','なんばんせん','nanbansen','几号站台'],yuki:['～行き','～ゆき','~yuki','开往……'],tsugi:['次','つぎ','tsugi','下一个；下一站'],oriru:['降りる','おりる','oriru','下车'],densha:['電車','でんしゃ','densha','电车']};Object.assign(D.words,words);
Object.assign(D.nodes,{
 c3Start:['旁白','周末，电次说带你去看海。到了海浜幕張，他指着一块站牌说「我认识那个海字！」然后差点又上了刚下来的车。'],
 c3Talk:['电次','我看到「海浜」两个字，还以为到海边了。差点坐反。先别急着上，我们一起把路线看清楚。'],
 c3Station:['旁白','我们要在千叶港站下车，但车头写的是终点，跟下车站不是一回事。先打开电子发车牌，找开往蘇我的那一行。'],
 c3Wrong:['电次','这边往回走了。幸好门还没关。咱先退到站牌前，别光认出一两个汉字就往上冲。'],
 c3Platform:['电次','二号站台，是这儿。看，地上有排队的位置。我站边上，先给下车的人让条路。'],
 c3Ride:['电次','咱们不坐到终点。屏幕上跳出「千葉みなと」，就是该准备下车了。'],
 c3Arrived:['电次','到千叶港站了！门开了，小云，这边下。'],
 c3Missed:['电次','哎，坐到终点蘇我了。没事，下车换往东京方向的车，坐一站就回千叶港。'],
 c3Stay:['电次','还在车上。点「到站开门」，等到千叶港站就能下车。'],
 c3Bay:['旁白','你们在千叶港站（千葉みなと）下车，走到海边。风把折起来的地图吹翻了个面。塔的玻璃映着一整片蓝。'],
 c3Photo:['电次','拍照可以，别给我摆姿势啊。……哎你等等，我把地图拿高点，别让风刮走。'],
 c3Post:['电次','这明信片背面写了「冬の夜」。冬天的晚上。那时再来一次呗，换你带路。'],
 c3End:['旁白','回程你已经知道，先看终点，再看站台；下哪一站，读「次」后面的名字。现在换块没见过的站牌试试。']
});
const rooms={c3Station:['海浜幕張 · 站台','11:28'],c3Train:['京葉線 · 车厢','11:32'],c3Bay:['千葉みなと · 海边','11:55']};Object.assign(D.props,{
 c3Station:[['railBoard','发车牌',49,27],['railClue','看路线',20,53],['railAsk','问站员',77,49],['railPA','站台广播',51,69],['railBoarding','站台候车线',76,81]],
 c3Train:[['railDisplay','下一站显示屏',53,31],['railWindow','车窗',28,53],['railPA','车内广播',70,54],['railExit','到站开门',69,78]],
 c3Bay:[['railCard','蓝色明信片',24,70],['railReview','回程站牌',73,73]]
});
const blank=()=>({phase:'new',lesson:false,clue:false,method:'',wrong:0,post:false,choice:'',best:0,runs:0,first:null,selected:false,queued:false,ride:'approach'});
const valid=['new','station','train','bay','done'];
function clean(o){const s=blank();if(!o||typeof o!=='object')return s;
 if(valid.includes(o.phase))s.phase=o.phase;for(const k of ['lesson','clue','post','selected','queued'])s[k]=o[k]===true;
 if(['approach','arrived','missed'].includes(o.ride))s.ride=o.ride;if(['ask','pa','board'].includes(o.method))s.method=o.method;if(['photo','post'].includes(o.choice))s.choice=o.choice;
 for(const k of ['wrong','runs'])if(Number.isInteger(o[k]))s[k]=Math.min(999,Math.max(0,o[k]));
 for(const k of ['best','first'])if(Number.isInteger(o[k]))s[k]=Math.min(3,Math.max(0,o[k]));return s}
// A single script is used for the visible Japanese, reading and audio key.
const voiceLines=Object.freeze({
 tokyo:{ja:'東京行きです。',reading:'とうきょうゆきです。',zh:'这班车开往东京。'},
 track:{ja:'番線',reading:'ばんせん',zh:'站台编号'},
 ask:{ja:'すみません。蘇我行きは何番線ですか？',reading:'すみません。そがゆき わ なんばんせんですか？',zh:'不好意思，请问开往苏我的是几号站台？'},
 next:{ja:'次は千葉みなとです。',reading:'つぎ わ ちばみなとです。',zh:'下一站是千叶港。'}
});
const records=[
 [
  ['看回程发车牌','1番線　東京行き　／　蘇我行き　2番線','你要往东京方向走，上哪边？',['1番線','2番線','看不出来，因为没有票价'],0,'「東京行き」是开往东京。看那一行前面，写着「1番線」。'],
  ['找词问路','你站在发车牌前，没看清站台。','哪句是在问「几号站台」？',['いくらですか','何番線ですか','次はどこですか'],1,'「何」是几／什么，「番線」是站台编号。「いくら」问的是价格。'],
  ['读车厢里的屏幕','次は 新浦安（しんうらやす）です。','你要去新浦安，这句话告诉你什么？',['新浦安是下一站','新浦安是这趟车的终点','刚刚已经离开新浦安'],0,'「次は」引出下一站，句子没有说新浦安是终点。']
 ],[
  ['看新站的发车牌','3番線　東京行き　／　4番線　蘇我行き','如果目的地是蘇我，去哪边等？',['4番線','3番線','两边都往蘇我'],0,'这次去蘇我的是 4 番線。站台号会变，读法不变。'],
  ['找词问路','你不确定眼前这班列车是不是往东京开的。','站牌上哪个写的是「开往东京」？',['次は東京','東京行き','東京駅の出口'],1,'地名后面的「行き」表示开往那里；「次は」说的是下一站。'],
  ['读车厢里的屏幕','次は 新木場（しんきば）です。','你要去新木場，应当怎么做？',['到了新木場就下车','一直坐到终点','回站台买新票'],0,'「次は 新木場です」说下一站就是新木場，等到站再下车。']
 ]
];
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const rideNode=ride=>ride==='arrived'?'c3Arrived':ride==='missed'?'c3Missed':'c3Ride';
const vn=new Set(['c3Start','c3Talk','c3Wrong','c3Stay','c3Photo','c3Post']);
function create({chapter4,S,el,b,show,close,put,say,room,learn,audio,hint,review}){
 const s=()=>S().c3; const home=()=>room('home',S().flags.end?'end':'start');
 const msg=(p,t)=>p.append(el('p',t,'fresh'));
 const title=(p,x)=>{const v=el('p',x,'rail-jp');v.lang='ja';p.append(v)};
 function onboard(){
  if(!S().c2.done){hint('和电次吃完第二章的早餐，就能去车站。');return}
  if(s().phase==='new'){s().phase='station';room('c3Station','c3Start');return}
  if(s().phase==='station')room('c3Station',s().selected?'c3Platform':'c3Station');
  if(s().phase==='train')room('c3Train',rideNode(s().ride));
  if(['bay','done'].includes(s().phase))room('c3Bay',s().phase==='done'?'c3End':'c3Bay');
 }
 function play(p,line,kind='日语'){if(!audio.hasVoice(line))return false;const label=audio.voiceLabel(line)==='听合成发音'?'播放'+kind+'（合成）':'播放'+kind;
  p.append(b(label,()=>{const err=()=>{if(p.isConnected&&!p.querySelector('.voice-note'))p.append(el('p','音频没播出来，可以再试一次或展开文字。','voice-note caption'))};if(!audio.speak(line,err))err()}));return true}
 function voiceText(p,clip){title(p,clip.ja);p.append(el('p','读音：'+clip.reading,'caption'),el('p',clip.zh))}
 function clue(ticket=S().c2.ticket){if(s().phase!=='new'&&!s().clue){s().clue=true;learn('kippu',false);put()}
  show(ticket?'旧车票 · 翻到背面':'站台导览 · 去海边',p=>{
   p.append(el('p',ticket?'「切符（きっぷ）」是车票。这张旧票不能用来进站。背面有便利店店员手写的小抄。':'没带旧车票没关系，墙上的观光导览写的是同一条路。','caption'));
   const diagram=el('ol',null,'rail-route');for(const [txt,ctx] of [['海浜幕張（かいひんまくはり）','我们现在的位置'],['千葉みなと（ちばみなと）','在这里下车'],['蘇我（そが）','列车前往的方向']]){const li=el('li',null);li.append(el('strong',txt),el('small',ctx));diagram.append(li)}p.append(diagram);
   msg(p,'只记一件事：坐开往苏我（蘇我）的车，在中途的千叶港站（千葉みなと）下。');
   p.append(b('学习：行き、番線、次は',lesson),b('收起来',close));});
 }
 function guided(step=S().room==='c3Train'?2:0){
  const canPlay=S().room==='c3Station'||S().room==='c3Train';
  const name=['第 1 步 · 只认方向','第 2 步 · 再找站台','第 3 步 · 到站下车'][step];
  show(name,p=>{
   const info=[
    ['电次：我们要到千叶港，不需要坐到终点。先找开往苏我方向的车。','蘇我行き','そが ゆき · 开往苏我','地名先写，「行き」写在后面。先认出这四个字，站台号下一步再看。'],
    ['找到「蘇我行き」以后，向右看它同一行最后的数字。','蘇我行き　2番線','そがゆき · にばんせん','「番線」前面的数字就是站台号。现在去发车牌点这一行。'],
    ['电次：我们上对车了。现在不看终点，改看下一站。',voiceLines.next.ja,'つぎ わ ちばみなとです · 下一站是千叶港','「次は」说的是下一站。看到自己要去的站名，就在这一站下车。']
   ][step];
   p.append(el('p',info[0]),el('p',info[2],'caption'));title(p,info[1]);msg(p,info[3]);
   if(step===2)play(p,voiceLines.next.ja,'整句');
   if(step===0)p.append(b('下一步：看几号站台',()=>guided(1)));
   if(step===1)p.append(b(canPlay&&S().room==='c3Station'?'去发车牌点这一行':'下一步：学在哪儿下车',canPlay&&S().room==='c3Station'?board:()=>guided(2)));
   if(step===2)p.append(b(canPlay&&S().room==='c3Train'?'去显示屏确认下车':'去做回程小测',canPlay&&S().room==='c3Train'?display:exam));
   if(step>0)p.append(b('看上一步',()=>guided(step-1)));
   p.append(b('先把说明收起来',close));});}
 function lesson(){show('站台小课 · 三个读牌线索',p=>{
  p.append(el('p','先一起看懂这块示范牌。你不用先记住地名，也能学会读法。','caption'));
  const rows=[
   ['第一眼：去哪里',voiceLines.tokyo,'把「行き（ゆき）」接在地名后，就是开往那里。「です」让这句话听起来更礼貌。'],
   ['第二眼：去哪个站台',voiceLines.track,'「2番線」读「にばんせん」，是 2 号站台，不是第二站。「何番線（なんばんせん）」就是问几号站台。'],
   ['上车后：哪一站下',voiceLines.next,'「次」读「つぎ」。「次は」是“接下来／下一站”，这里的助词写「は」、读「わ」（wa）。']
  ];
  for(const [label,clip,meaning] of rows){
   const row=el('div',null,'entry rail-card');row.append(el('strong',label));voiceText(row,clip);row.append(el('p',meaning));play(row,clip.ja,clip===voiceLines.track?'单词':'整句');p.append(row);
  }
  p.append(b('学过了，自己试一块站牌',()=>{if(!s().lesson){s().lesson=true;for(const k of ['eki','yuki','bansen','nanbansen','tsugi'])learn(k,false);put()}if(S().room==='c3Station')board();else exam()}),b('稍后再看',close));});
 }
 function board(){
  if(S().room!=='c3Station'){onboard();if(S().room!=='c3Station')return}
  show('海浜幕張 · 发车牌',p=>{
   p.append(el('p','去千叶港（千葉みなと）：点牌面上「蘇我行き」（开往苏我）的那班车。','rail-goal'));
   const sign=el('figure',null,'rail-sign');
   const bezel=el('div',null,'rail-sign-metal'),display=el('div',null,'rail-led');
   const columns=el('div',null,'rail-cols');
   for(const [ja,en] of [['時刻','Time'],['種別','Type'],['行先','Destination'],['番線','Track']]){
    const c=el('span',ja);c.append(el('small',en));columns.append(c)}
   display.append(columns);
   const feedback=el('p','点一下牌上的一整行。','rail-feedback');feedback.setAttribute('role','status');
   for(const [id,time,dest,reading] of [[1,'11:30','東京','とうきょう'],[2,'11:32','蘇我','そが']]){
    const row=b('',()=>boardTrain(id,feedback),'rail-led-row');
    row.lang='ja';row.setAttribute('aria-label',time+' 各駅停車 '+dest+'行き '+id+'番線');
    row.append(el('span',time),el('span','各停'),el('span',dest+'行き'),el('strong',String(id)));
    if(s().selected&&id===2)row.classList.add('selected');
    display.append(row);
   }
   bezel.append(el('div','京葉線　 KEIYŌ LINE','rail-case-label'),display);
   sign.append(bezel,el('figcaption','京叶线场景复刻 · 时刻、站台号为游戏设定','caption'));
   p.append(sign,feedback);
   const terms=el('details',null,'rail-terms');terms.append(el('summary','看不懂牌上的字？'),el('p','蘇我行き（そがゆき）＝开往苏我。看到「行き」，再看同一行最后的数字，那是「番線」，也就是站台号。各停是「各駅停車」的简称，表示站站停。'));p.append(terms);
   p.append(b('看看去哪一站下车',()=>clue()),b('问站员',ask));
  });
 }
 function boardTrain(id,feedback){
  if(s().phase!=='station')return;
  if(id!==2){s().wrong++;put();feedback.textContent='这趟开往东京，方向反了。再找「蘇我行き」，不用重来。';return}
  if(!s().method)s().method='board';s().selected=true;learn('bansen',false);close();say('c3Platform');platform();
 }
 function platform(){
  if(!s().selected){board();return}
  show('2 番線 · 站台候车线',p=>{
   const track=el('div',null,'rail-platform-sign');track.append(el('strong','2'),el('span','番線　蘇我方面'));
   p.append(track,el('p','站到门边的候车标记上，给下车的人留出中间。'));
   const queue=b('乗車口（じょうしゃぐち） · 到候车线排队',()=>{s().queued=true;put();audio.fx('step');platform()},'rail-platform-mark');p.append(queue);
   if(s().queued){queue.disabled=true;queue.textContent='乗車口 · 已在门边排队';msg(p,'电次往旁边挪了挪。下车的乘客走出来了，现在轮到我们上。');p.append(b('乘客下完了 · 上车',enterTrain,'rail-primary'))}
   p.append(b('回去看发车牌',board));
  });
 }
 function enterTrain(){
  if(s().phase!=='station'||!s().queued)return;
  s().phase='train';s().ride='approach';learn('densha',false);learn('yuki',false);room('c3Train','c3Ride','bell');
 }
 function ask(){s().method='ask';learn('nanbansen',false);put();show('站员窗口 · 问几号站台',p=>{
  voiceText(p,voiceLines.ask);if(!play(p,voiceLines.ask.ja,'整句'))p.append(el('p','整句先看文字。下方可以听开头「すみません」。','caption'));play(p,'すみません','「すみません」');
  p.append(el('p','这里的「は」写 ha、念 wa。把「蘇我（そが）」换成别的地方，同一句也能用。'));
  p.append(b('按这句话问站员',()=>{show('站员的回答',q=>{
   title(q,'蘇我行きは2番線です。');q.append(el('p','读音：そがゆき わ にばんせんです。','caption'));msg(q,'开往蘇我的是 2 号站台。实际乘车时仍要看当天现场标牌。');play(q,'蘇我行きは2番線です。','回答');q.append(b('去发车牌找 2番線',board))});
  }),b('自己看牌',board));});}
 function announcement(){const train=S().room==='c3Train',clip=train?voiceLines.next:voiceLines.tokyo;if(!train&&s().phase==='station'){s().method='pa';put()}
  show(train?'车内广播':'站台广播',p=>{
   const can=play(p,clip.ja,'广播');if(!can)p.append(el('p','本句先做阅读练习。合适的发音未备好。','caption'));
   const transcript=el('section',null,'entry');voiceText(transcript,clip);transcript.hidden=can;p.append(transcript);
   if(can){
    p.append(el('p',train?'听完选一下：报的是方向，还是即将到站？':'听完选一下：广播里说这班车开往哪里？','caption'));
    const choices=el('div'),status=el('p',null,'fresh');status.setAttribute('role','status');
    for(const [label,ok] of train?[['开往哪个终点',false],['下一站快到了',true]]:[['开往蘇我',false],['开往东京',true],['在报车票多少钱',false]])choices.append(b(label,()=>{
     if(ok){status.textContent=train?'对。「次は」读作「つぎ わ」，是在报下一站。':'对。刚才是东京方向，不是我们要等的蘇我方向。地名后面的「ゆき」就是说往哪里开。';learn(train?'tsugi':'yuki',false);choices.replaceChildren()}
     else status.textContent='再听一次。留意句子里有没有你刚学的关键词，也可以展开文字。';
    }));p.append(choices,status,b('看看广播日语和中文',()=>{transcript.hidden=!transcript.hidden}));
   }
   p.append(b(train?'对照车厢显示屏':'对照发车牌',train?display:board));});}
 function display(){
  if(s().phase!=='train'){onboard();return}
  const ride=s().ride;
  show('门上方的车厢显示屏',p=>{
   const monitor=el('div',null,'rail-monitor');monitor.append(el('span','京葉線　蘇我行き','rail-monitor-line'));
   const jp=ride==='approach'?'次は　千葉みなと':ride==='arrived'?'ただいま　千葉みなと':'終点　蘇我';
   const nd=el('strong',jp);nd.lang='ja';monitor.append(nd,el('span',ride==='missed'?'Soga · Terminal':'Chibaminato','rail-monitor-en'));p.append(monitor);
   p.append(el('p',ride==='approach'?'「次は」＝下一站。下一站就是你要去的千叶港。先等停车开门。':ride==='arrived'?'列车已停，门打开了。':'到终点了，反方向坐一站就能回去。','rail-goal'));
   if(ride==='approach')p.append(b('到站开门',advance,'rail-primary'),b('听车内广播',announcement));
   if(ride==='arrived')p.append(b('在千叶港下车',leave,'rail-primary'),b('继续坐到终点',missStop));
   if(ride==='missed')p.append(b('下车，换乘回千叶港',recover,'rail-primary'));
  });
 }
 function advance(){if(s().phase!=='train'||s().ride!=='approach')return;s().ride='arrived';learn('tsugi',false);say('c3Arrived');audio.fx('door');close()}
 function missStop(){if(s().phase!=='train'||s().ride!=='arrived')return;s().wrong++;s().ride='missed';close();say('c3Missed')}
 function recover(){if(s().phase!=='train'||s().ride!=='missed')return;s().ride='arrived';close();say('c3Arrived');audio.fx('door')}
 function leave(){if(s().phase!=='train'||s().ride!=='arrived')return;s().phase='bay';learn('oriru',false);room('c3Bay','c3Bay','door')}
 function doorAction(){if(s().ride==='approach')advance();else if(s().ride==='arrived')leave();else recover()}
 function postcard(){if(!s().post){s().post=true;put()}show('收藏 · 海边的明信片',p=>{
   const pic=el('img',null,'rail-postcard');pic.src='./art/chapter3-bay.webp';pic.alt='蓝色海湾和千叶港塔';p.append(pic);
   title(p,'千葉ポートタワー');p.append(el('p','ちば ポートタワー · 千叶港塔','caption'),el('p','这里的「ポートタワー」是片假名，来自英语 port tower；「千葉」写成汉字。同一个地名里可以混用不同文字。'));
   p.append(b('收进背包',close));});}
 function choose(choice){s().choice=choice;s().post=true;put();say(choice==='photo'?'c3Photo':'c3Post')}
 function end(){s().phase='done';put();say('c3End');audio.fx('happy')}
 function exam(){let deck=records[s().runs%2],i=0,n=0;
  function next(){if(i===deck.length){if(s().first===null)s().first=n;s().best=Math.max(n,s().best);s().runs++;put();show('回程小测 · '+n+' / '+deck.length,p=>{
   msg(p,n===3?'这次不用电次报站，你自己读懂了。':'这轮先记下易混的地方。是「开往」还是「下一站」？复习后可以换一套牌再试。');
   p.append(el('p','首次 '+s().first+'/3 · 最佳 '+s().best+'/3　｜　已练 '+s().runs+' 轮','caption'),b('换一套再试',exam),b('复习三条线索',lesson),b('关闭小测',close));});return}
   const [head,display,question,opts,right,note]=deck[i],order=shuffle(opts.map((o,j)=>[o,j]));
   function draw(chosen){show('回程小测 · '+(i+1)+'/3',p=>{
    p.append(el('p',head,'caption'));title(p,display);p.append(el('p',question));
    if(chosen==null){for(const [o,j] of order)p.append(b(o,()=>{if(j===right)n++;const k=[s().runs%2?'yuki':'bansen',s().runs%2?'yuki':'nanbansen','tsugi'][i];learn(k,false);review(k,j===right);draw(j)}))}
    else{msg(p,(chosen===right?'答对了。':'你选了「'+opts[chosen]+'」。正确的是「'+opts[right]+'」。')+note);p.append(b(i===deck.length-1?'查看小测结果':'下一题',()=>{i++;next()}));}
    p.append(b('稍后再练',close));});}draw(null);
  }next();}
 function phone(){show('手机 · 电次',p=>{
  p.append(el('p',s().phase==='train'?'电次：看屏幕上「次は」后面那几个字。说的是我们马上到哪儿。':s().phase==='station'?'电次：我不看见「海」字就上车了。先看清楚行き，这次你做向导。':'电次：下次你带路。我就负责别让风把地图刮海里。'));
  p.append(b('收起手机',close));});}
 const props={railBoard:board,railClue:()=>clue(),railAsk:ask,railPA:announcement,railBoarding:platform,railDisplay:display,railExit:doorAction,railWindow:()=>hint('海光从车窗下面闪过去。电次敲了敲屏幕：「别光看景，下一站快到了。」'),railCard:postcard,railReview:exam};
 function actions(node){return ({
  c3Start:[['提醒他先看清站牌',()=>say('c3Talk')],['自己先去找路线',()=>say('c3Station')]],
  c3Talk:[['一起找开往蘇我的车',()=>say('c3Station')]],
  c3Station:[['一步步跟着走',()=>guided()],[S().c2.ticket?'翻开旧车票':'看看车站海报',()=>clue()],['站台小课',lesson],['看发车牌',board]],
  c3Wrong:[['回发车牌对照',()=>{say('c3Station');board()}],['问站员',ask]],
  c3Platform:[['去候车线 · 等下完再上',platform],['再看发车牌',board]],
  c3Ride:[['看车厢显示屏',display],['到站开门',advance],['听车内广播',announcement]],
  c3Stay:[['到站开门',advance],['再看显示屏',display]],
  c3Arrived:[['在千叶港下车',leave],['继续坐到终点',missStop]],
  c3Missed:[['下车，换乘回千叶港',recover],['看车厢显示屏',display]],
  c3Bay:[['叫电次帮你拍一张',()=>choose('photo')],['看看明信片上写了什么',()=>choose('post')]],
  c3Photo:[['把照片和明信片收好',end]],c3Post:[['把这个地方记下来',end]],
  c3End:[['第四章 · 咖啡厅的第一份兼职',chapter4],['回看三步引导',()=>guided(0)],['做回程小测',exam],['看看蓝色明信片',postcard],['回家找可可',home]]
 })[node]||[];}
 return {onboard,actions,phone,act:k=>props[k]?.(),clue,lesson,guided,exam,postcard};
}
function restoreScene(save){
 if(!Object.hasOwn(rooms,save.room))return;
 const {c3}=save;
 if(c3.phase==='train'||(c3.phase==='new'&&save.room==='c3Train')){
  c3.phase='train';save.room='c3Train';save.node=rideNode(c3.ride);
 }else if(c3.phase==='bay'||c3.phase==='done'||(c3.phase==='new'&&save.room==='c3Bay')){
  if(c3.phase==='new')c3.phase='bay';save.room='c3Bay';
  if(!['c3Bay','c3Post','c3Photo','c3End'].includes(save.node)||c3.phase==='done')save.node=c3.phase==='done'?'c3End':'c3Bay';
 }else{
  c3.phase='station';save.room='c3Station';
  if(!['c3Start','c3Talk','c3Station','c3Wrong','c3Platform'].includes(save.node))save.node=c3.selected?'c3Platform':'c3Station';
 }
}
window.TokyoChapter3={blank,clean,rooms,vn,create,restoreScene};
})();
