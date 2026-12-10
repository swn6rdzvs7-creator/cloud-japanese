"use strict";
(() => {
const $=id=>document.getElementById(id), stage=$('stage'), dialog=$('dialog'), panel=$('dlg-body'), D=window.TOKYO, C2=window.TokyoChapter2, LIFE=window.DenjiLife, WT=window.WordTrails, KANA=window.KanaSchool, C3=window.TokyoChapter3, PRO=window.TokyoPrologue, WRITE=window.KanaWriting, PHONE=window.TokyoPhone, C4=window.TokyoChapter4, C5=window.TokyoChapter5, C6=window.TokyoChapter6, C7=window.TokyoChapter7, C8=window.TokyoChapter8, SP=window.TokyoScenePhoto, SF=window.TokyoSceneFriends;
const TASK=window.TokyoTasks;let tasks;
const KEY='tokyoDaysCocoCh1-v1', DAY=864e5;
const blank=()=>({room:'prologue',node:'proStart',coins:900,closet:'针织衫',cocoPos:null,lamp:true,closed:false,flags:{together:false},c2:C2.blank(),c3:C3.blank(),c4:C4.blank(),c5:C5.blank(),c6:C6.blank(),c7:C7.blank(),c8:C8.blank(),quests:TASK.clean(),pro:PRO.blank(),guest:LIFE.blank(),trails:WT.blank(),kana:KANA.blank(),review:{},phone:PHONE.blank(),photos:{},sceneTalk:{},cart:{},audio:{on:false,rain:.65,music:.35,fx:.65,voice:.86}});
function clean(data){const b=blank();if(!data||typeof data!=='object')return b;
 if(Object.hasOwn(D.props,data.room))b.room=data.room;if(Object.hasOwn(D.nodes,data.node))b.node=data.node;
 if(Number.isFinite(data.coins))b.coins=Math.max(0,Math.min(99999,Math.trunc(data.coins)));if(['针织衫','雨衣','风衣'].includes(data.closet))b.closet=data.closet;
 for(const k of ['lamp','closed'])if(typeof data[k]==='boolean')b[k]=data[k];
 for(const k of ['text','milk','snack','fed','toy','played','note','kasa','denji','buy','shared','end','street','mat','photo','together','rest','ch2Budget'])if(typeof data.flags?.[k]==='boolean')b.flags[k]=data.flags[k];
 if(Array.isArray(data.cocoPos)&&data.cocoPos.length===2&&data.cocoPos.every(Number.isFinite)) b.cocoPos=[Math.max(9,Math.min(91,data.cocoPos[0])),Math.max(66,Math.min(85,data.cocoPos[1]))];
 b.phone=PHONE.clean(data.phone);b.photos=SP.clean(data.photos);b.sceneTalk=SF.clean(data.sceneTalk);b.c2=C2.clean(data.c2);b.c3=C3.clean(data.c3);b.c4=C4.clean(data.c4);b.c5=C5.clean(data.c5);b.c6=C6.clean(data.c6);b.c7=C7.clean(data.c7);b.c8=C8.clean(data.c8);b.quests=TASK.clean(data.quests);if(Object.hasOwn(C8.rooms,b.room))b.c8.entered=true;if(Object.hasOwn(C7.rooms,b.room))b.c7.entered=true;
 if(Object.hasOwn(C6.rooms,b.room)){b.c6.entered=true;if(['c6Find','c6MeetPhoto','c6MeetAsk','c6MeetWander','c6FinalFish','c6FinalRiver','c6After'].includes(b.node))b.c6.met=true;}
 if(b.c5.photo&&!b.photos.blossom&&!b.photos.blossomAsuka)b.photos.blossom={x:b.c5.x,y:b.c5.y,sunset:b.c5.meeting==='evening'};
 if(b.room===C5.key&&['c5Morning','c5Evening','c5Bench','c5Bridge','c5Camera'].includes(b.node))b.c5.arrived=true;
 C3.restoreScene(b);b.pro=PRO.clean(data.pro);b.guest=LIFE.clean(data.guest);b.trails=WT.clean(data.trails,D.words);b.kana=KANA.clean(data.kana);
 if(typeof data.flags?.together!=='boolean'&&data.flags?.shared&&(b.room==='home'||b.node==='end'))b.flags.together=true;
 for(const k of Object.keys(D.words)){const x=data.review?.[k];if(x&&Number.isFinite(x.due))b.review[k]={seen:Math.max(1,Math.min(99,Number(x.seen)||1)),rank:Math.max(0,Math.min(4,Number(x.rank)||0)),due:x.due,miss:Number(x.miss)||0};}
 for(const k of ['onigiri','gyunyu'])if([1,2].includes(data.cart?.[k]))b.cart[k]=data.cart[k];
 for(const k of ['rain','music','fx','voice']) if(Number.isFinite(data.audio?.[k]))b.audio[k]=Math.min(1,Math.max(0,data.audio[k]));
 return b;
}
let s;try{s=clean(JSON.parse(localStorage.getItem(KEY)||'null'))}catch{s=blank()}
function boostWallet(){if(!s.flags.ch2Budget){s.coins=Math.min(99999,s.coins+1500);s.flags.ch2Budget=true;return true}return false}
let grant=boostWallet();
const audio=new TokyoAudio(s.audio), motion=new CocoMotion(stage,$('dog'),$('pet').querySelector('img'));let hintTimer;let drag=null,mood=s.flags.rest?'asleep':s.flags.fed?'wait':'asleep',moodTimer=null,roomTimer=null,guestTimer=null,placement=null,dogX=39,dogY=78,lastTouch=0;
const prices={onigiri:155,gyunyu:125}, names={onigiri:'饭团',gyunyu:'牛奶'};
function put(quietTasks=false){const notices=TASK.sync(s,quietTasks===true);tasks?.paint();tasks?.announce(notices);try{localStorage.setItem(KEY,JSON.stringify({version:1,...s}))}catch{hint('这个浏览器无法保留存档，可在设置里导出。')}}
function hint(t){$('tip').hidden=false;$('tip').textContent=t;clearTimeout(hintTimer);hintTimer=setTimeout(()=>$('tip').hidden=true,2600)}
function el(tag,text,cls){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e}
function b(text,fn,cls='option'){const button=el('button',text,cls);button.addEventListener('click',fn);return button}
function show(name,build){$('dlg-title').textContent=name;panel.replaceChildren();build(panel);if(!dialog.open)dialog.showModal()}
function close(){if(dialog.open)dialog.close()}
$('close').onclick=close;
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
function say(k){if(!D.nodes[k])return;s.node=k;if(isC3()||isC4()||isC5()||isC6()||isC7()||isC8()||isPro())renderRoom();else renderText();put()}
function learn(k,feedback=true){const w=D.words[k];if(!w)return;const r=s.review[k]||{seen:0,due:Date.now()+DAY,rank:0,miss:0};r.seen++;s.review[k]=r;put();if(feedback){if(s.audio.on)audio.speak(w[0]);hint(w[0]+' · '+w[1]+' · '+w[3])}}
const vnNodes=new Set(['chat1','chat2','chatAfter','ready','encounter','encounter2','encounter3','encounter4','spare','hungry','share','give','offer','denjiHome','denjiHome2','denjiHome3',...LIFE.vn]);
const isPro=()=>s.room==='prologue';
const isC8=()=>Object.hasOwn(C8.rooms,s.room);
const isC7=()=>Object.hasOwn(C7.rooms,s.room);
const isC6=()=>Object.hasOwn(C6.rooms,s.room);
const isC5=()=>s.room===C5.key;
const isC4=()=>s.room===C4.roomKey;
const isC3=()=>Object.hasOwn(C3.rooms,s.room);
const isC2=()=>s.room==='ch2Lane'||s.room==='ch2Store';
const nextLine={encounter:'encounter2',encounter2:'encounter3',encounter3:'encounter4',offer:'denjiHome',denjiHome:'denjiHome2',denjiHome2:'denjiHome3'};
function quiet(){say(s.room==='home'?(s.flags.end?'end':s.flags.together?'home':'start'):'street')}
const actions={
 start:()=>[['先认识五十音',kana.openStory],['看看电次发了什么',phone]],
 curtain:()=>[['听「窓（まど）」',()=>pronounce('窓',$('narrative'))],['看窗外的雨 · あめ',()=>kana.learnNote(0)]],
 umbrella:()=>[['读一下伞上的标签',()=>kana.learnNote(1)],['撑伞出门',()=>act('door')]],
 guestMenu:()=>[['跟他说话',life.enter],['让他陪可可玩球',guestPlay],['和他碰拳',fist],['和电次拍张照',()=>scenePhoto.take('home')],...(s.guest.help&&!s.guest.found?[['继续找钥匙',()=>say('lifeSearch')]]:[])],
 guestBall:()=>[['跟他说话',life.enter],['再滚一次',guestPlay],['回到房间',quiet]],
 fistAgain:()=>actions.fist(),
 fist:()=>[['聊两句',life.enter],['陪可可玩球',guestPlay],['回到房间',quiet]],
 chat1:()=>[['打开手机',phone],['先回房间',quiet]],
 chat2:()=>[['打开手机',phone],['先回房间',quiet]],
 chatAfter:()=>[['收起手机',quiet]],
 encounter4:()=>[[s.flags.milk?'把牛奶给他':'问他想吃什么',giveMilk],['买点吃的',()=>act('shop')],['先去街上看看',quiet]],
 denjiHome3:()=>[[s.flags.end?'回到房间':'跟可可说「我回来了」',s.flags.end?quiet:end],['先陪可可玩',guest]],
 fridge:()=>[['拿牛奶',milk],['拿可可的零食',takeSnack]],
 ready:()=>[['收起手机',quiet],[s.flags.kasa?'撑伞出门':'看看玄关',()=>act(s.flags.kasa?'door':'umbrella')]],
 baghome:()=>[['拿起透明伞',()=>act('umbrella')]],
 street:()=>[['去屋檐下找人',()=>act('denji')],['进便利店',()=>act('shop')]],

 hungry:()=>s.flags.buy?[['把饭团拿给电次',()=>act('denji')],['回雨巷',quiet]]:[['去便利店',()=>act('shop')]],
 spare:()=>[['去便利店',()=>act('shop')],['回公寓',()=>act('home')]],
 shop:()=>[['把饭团放进篮子',()=>act('rice')]],
 cart:()=>[['查看购物篮',cart],['去结账',()=>act('counter')]],
 paid:()=>[['出门找电次',()=>act('street')]],
 share:()=>[['一起往回走',together],['各自回家',()=>act('home')]],give:()=>[['一起往回走',together],['先回公寓',()=>act('home')]],
 home:()=>[['跟可可说「我回来了」',end],['摸摸可可',pet],...(s.flags.together?[['去看看电次',guest]]:[])],
 end:()=>[['第二章 · 便利店的偶遇',ch2.start],...(s.flags.together?[['去看看电次',guest]]:s.c2.done?[['发消息叫电次来坐坐',phone]]:[]),['在这里多待一会儿',()=>hint('你可以继续探索。可可不会因你离开而挨饿。')],['翻开日语手帐',diary],['让可可睡觉',sleep]],
 sleep:()=>[['翻开日语手帐',diary],['再看看窗外',()=>act('curtain')]]
};
function inviteGuest(){if(s.room!=='home'||!s.c2.done)return;s.flags.together=true;audio.fx('phone');say('guestMenu')}
function findGuestKey(method){
 if(method==='lamp'){if(!s.lamp){s.lamp=true;audio.fx('tap')}sparkle(30,80);renderRoom()}
 else {callCoco(61,76);sparkle(64,78)}
 guestPose('reach',750);audio.fx('take');
}
const life=LIFE.create({S:()=>s,say,quiet,put,learn,play:guestPlay,find:findGuestKey,fx:n=>audio.fx(n)});
function renderText(){
 const pMode=isPro(),ch2Mode=isC2(),ch3Mode=isC3(),ch4Mode=isC4(),ch5Mode=isC5(),ch6Mode=isC6(),ch7Mode=isC7(),ch8Mode=isC8(),vn=ch7Mode&&C7.vn.has(s.node)||ch6Mode&&C6.vn.has(s.node)||ch5Mode&&C5.vn.has(s.node)||ch4Mode&&C4.vn.has(s.node)||pMode&&PRO.vn.has(s.node)||vnNodes.has(s.node)||ch2Mode&&C2.vn.has(s.node)||ch3Mode&&C3.vn.has(s.node),phoneScene=['chat1','chat2','chatAfter','ready'].includes(s.node),n=$('narrative');
 stage.classList.toggle('vn',vn);stage.classList.toggle('remote-vn',phoneScene);n.classList.toggle('vn-box',vn);
 if(vn&&n.parentNode!==stage)stage.append(n);
 if(!vn&&n.parentNode===stage)stage.after(n);
 $('beam').hidden=!(ch6Mode&&C6.vn.has(s.node)||ch7Mode&&C7.vn.has(s.node));
 $('asuka').hidden=!ch5Mode||!C5.vn.has(s.node);
 $('mio').hidden=!ch4Mode||!C4.vn.has(s.node);
 $('denji').hidden=ch8Mode||ch7Mode||ch6Mode||ch5Mode||ch4Mode||!vn||(ch2Mode&&!C2.portraits.has(s.node));
 $('denji-home').hidden=vn||(!pMode&&(s.room!=='home'||!s.flags.together));
 $('denji').classList.toggle('warm',['share','give','spare','denjiHome3'].includes(s.node));

 const [who,text]=D.nodes[s.node],next=ch2Mode||ch3Mode?null:nextLine[s.node];
 $('speaker').textContent=who;$('line').textContent=text;$('line').onclick=next?()=>{audio.fx('tap');say(next)}:null;
 $('actions').replaceChildren(...(next?[['继续',()=>{audio.fx('tap');say(next)}]]:pMode?prologue.actions(s.node):ch8Mode?ch8.actions(s.node):ch7Mode?ch7.actions(s.node):ch6Mode?ch6.actions(s.node):ch5Mode?ch5.actions(s.node):ch4Mode?ch4.actions(s.node):ch3Mode?ch3.actions(s.node):ch2Mode?ch2.actions(s.node):s.node.startsWith('life')?life.actions(s.node):actions[s.node]?.()||[]).map(([nm,fn])=>b(nm,fn,'line-btn'+(ch3Mode&&['在千叶港下车','下车，换乘回千叶港','去候车线 · 等下完再上'].includes(nm)?' rail-primary':''))));
 $('episode').textContent=pMode?'序章 / 五十音教室':ch8Mode?(s.c8.done?'摄影部后记 / CHAPTER 08':'校园生活 / CHAPTER 08'):ch7Mode?(s.c7.done?'海边后记 / CHAPTER 07':'海边的秘密 / CHAPTER 07'):ch6Mode?(s.c6.done?'夏祭余兴 / CHAPTER 06':'夏日祭典 / CHAPTER 06'):ch5Mode?(s.c5.done?'第五章完 / CHAPTER 05':'樱花树下的约定 / CHAPTER 05'):ch4Mode?(s.c4.done?'第四章完 / CHAPTER 04':'咖啡厅的第一份兼职 / CHAPTER 04'):ch3Mode?(s.c3.phase==='done'?'第三章完 / CHAPTER 03':'沿着站牌去看海 / CHAPTER 03'):ch2Mode?(s.c2.done?'第二章完 / CHAPTER 02':C2.vnLabel):vn?(phoneScene?'手机来信 / MESSAGE':s.node.startsWith('life')?'公寓日常 / AT HOME':'雨夜对话 / STORY'):s.flags.end?'第一章完 / おかえり':'第一章 / FIRST RAIN';
 phoneApp.sync();ch2.render();sceneFriends.paint(vn);ch6.paint(vn);ch8.paint();
}
function position(x,y){dogX=x;dogY=y;$('dog').style.left=x+'%';$('dog').style.top=y+'%'}
function dogMood(m){mood=m;motion.pose(m);$('signal').textContent=m==='alert'?'!':m==='wait'?'…':''}
function afterMood(m,ms,fn){clearTimeout(moodTimer);dogMood(m);moodTimer=setTimeout(fn,ms)}
function renderRoom(){stage.dataset.room=s.room;stage.dataset.parkSpot=isC5()?(s.c5.scout||s.c5.spotted||'entry'):'entry';stage.dataset.bloom=isC5()&&s.c5.meeting==='evening'?'sunset':'day';stage.classList.toggle('closed',s.room==='home'&&s.closed);stage.classList.toggle('lamp-off',s.room==='home'&&!s.lamp);$('location').textContent=isC8()?C8.rooms[s.room].name:isC7()?C7.rooms[s.room].name:isC6()?C6.rooms[s.room].name:isC5()?C5.name:isC4()?C4.name:{prologue:'电次和可可 · 五十音教室',home:'高円寺 · 公寓',street:'高円寺 · 雨巷',shop:'街角 · 便利店',ch2Lane:'高円寺 · 居民街',ch2Store:'街角 · 便利店'}[s.room]||C3.rooms[s.room]?.[0];$('time').textContent=isPro()?'18:40':isC8()?C8.rooms[s.room].clock:isC7()?C7.rooms[s.room].clock:isC6()?(s.c6.river&&s.room==='c6River'?'19:12':C6.rooms[s.room].clock):isC5()?(s.c5.meeting==='evening'?'17:00':s.c5.meeting?'10:00':'09:20'):isC4()?(s.c4.done?'10:35':'10:12'):isC3()?C3.rooms[s.room][1]:isC2()?(s.room==='ch2Lane'?'08:10':'08:18'):s.flags.end?'20:05':s.room==='home'?'19:10':s.room==='street'?'19:22':'19:28';
 $('dog').hidden=s.room!=='home'&&!isPro();$('walk').hidden=s.room!=='street';audio.cfg.outside=s.room==='street';audio.levels();
 stage.dataset.curtain=s.closed?'closed':'open';
 const windowGrab=$('window-grab');windowGrab.setAttribute('aria-label',s.closed?'拉开窗帘':'拉上窗帘');windowGrab.setAttribute('aria-pressed',String(s.closed));
 let p=D.props[s.room].slice();if(isC7()&&C7.vn.has(s.node))p=[];if(isC4()&&C4.vn.has(s.node)||isC5()&&C5.vn.has(s.node))p=[];if(isPro()&&s.node!=='proDesk')p=[];if(isC3()&&C3.vn.has(s.node))p=[];if(s.room==='c3Train')p=p.filter(x=>s.c3.ride==='approach'||x[0]!=='railPA').map(x=>x[0]==='railExit'?[x[0],({approach:'到站开门',arrived:'在千叶港下车',missed:'下车换乘'})[s.c3.ride],x[2],x[3]]:x);if(s.room==='home'){if(s.flags.kasa)p=p.filter(x=>x[0]!=='umbrella');if(s.flags.snack)p.push(['snack','零食',83,90]);if(s.flags.toy)p.push(['toy','布球',13,86]);p.push(['sleep','小毯子',19,69]);}
 $('props').replaceChildren(...p.map(([id,n,x,y])=>makeProp(id,n,x,y)));renderText();}
function room(to,node,effect='door'){if(s.room!==to){motion.cancel();clearTimeout(moodTimer);clearTimeout(roomTimer);const art=$('scenery');art.classList.remove('enter');requestAnimationFrame(()=>art.classList.add('enter'));roomTimer=setTimeout(()=>art.classList.remove('enter'),520)}const returning=s.room!==to&&to==='home';s.room=to;s.node=node;close();if(returning){restoreDog();dogMood(s.flags.rest?'asleep':s.flags.fed?'wait':'asleep')}if(to==='prologue'){position(29,81);dogMood('wait')}renderRoom();audio.fx(effect);put()}
function makeProp(id,name,x,y){const bt=el('button',null,'spot');bt.dataset.prop=id;bt.style.setProperty('--x',x+'%');bt.style.setProperty('--y',y+'%');bt.append(el('span',id==='curtain'?(s.closed?'拉开窗帘':'拉上窗帘'):name));if(id==='curtain')bt.setAttribute('aria-pressed',String(s.closed));if(id==='snack'){const img=new Image();img.src='./art/treat.svg';img.alt='';img.className='treatbag';img.draggable=false;bt.prepend(img)}
 if(id==='curtain')bindCurtain(bt);else if(['snack','toy'].includes(id))bindDrag(bt,id);else bt.onclick=()=>act(id);return bt}
function milk(){if(s.flags.milk){hint('牛奶已经在背包里了');return}s.flags.milk=true;audio.fx('take');learn('gyunyu');say('milk')}
function takeSnack(){if(s.flags.snack){hint('零食袋就在地毯右边');return}s.flags.snack=true;audio.fx('take');learn('oyatsu');renderRoom();say('treat');callCoco(53,75)}
function wake(fn){if(mood!=='asleep'&&mood!=='settle'){fn();return}afterMood('wake',460,fn)}
function callCoco(x=53,y=75){if(s.room!=='home')return;motion.cancel();s.flags.rest=false;put();
 wake(()=>{audio.fx('rustle');afterMood('alert',190,()=>{position(x,y);audio.fx('step');afterMood('run',720,()=>dogMood('wait'))})})}
function pet(){if(isPro()){prologue.exercise();return}if(s.room!=='home'||drag)return;if(s.node==='lifeSearch'&&life.search('coco'))return;motion.cancel();s.flags.rest=false;say('pet');wake(()=>{audio.fx('tap');afterMood('pet',760,()=>dogMood('wait'))})}
function sparkle(x,y){for(let i=0;i<8;i++){const bit=el('i');bit.style.left=x+'%';bit.style.top=y+'%';const a=i*Math.PI/4;bit.style.setProperty('--dx',Math.cos(a)*36+'px');bit.style.setProperty('--dy',Math.sin(a)*31+'px');$('fx').append(bit);setTimeout(()=>bit.remove(),680)}}
function feed(){if(!s.flags.snack||s.room!=='home')return;motion.cancel();clearTimeout(moodTimer);s.flags.rest=false;audio.fx('chew');sparkle(dogX+5,dogY+3);
 afterMood('chew',900,()=>afterMood('lick',670,()=>{audio.fx('happy');afterMood('happy',630,()=>dogMood('wait'))}));s.flags.snack=false;s.flags.fed=true;learn('taberu',false);say('fed');renderRoom();hint('食べる・たべる・taberu：吃')}
function guestPose(m,ms){clearTimeout(guestTimer);const el=$('denji-home');el.dataset.pose=m;$('denji-small').src='./art/denji-'+(m==='reach'?'reach':'sit')+'.webp';if(ms)guestTimer=setTimeout(()=>guestPose('sit'),ms)}
function guest(){if(isPro()){if(s.node==='proDesk')prologue.books();return}if(s.room==='home'&&s.flags.together){audio.fx('tap');say('guestMenu')}}
function guestPlay(){if(!s.flags.together||s.room!=='home')return;const r=stage.getBoundingClientRect();const d=$('denji-home').getBoundingClientRect();const origin=[((d.left+d.width*.35-r.left)/r.width)*100,((d.bottom-r.top)/r.height)*100];playToy(48,74,true,origin)}
function fist(){s.guest.fists++;guestPose('reach',720);audio.fx('happy');say(s.guest.fists===1?'fist':'fistAgain')}
function playToy(x,y,withGuest=false,origin=[19,79]){if((!s.flags.toy&&!withGuest)||s.room!=='home')return;motion.cancel();clearTimeout(moodTimer);s.flags.rest=false;s.flags.played=true;if(withGuest)s.guest.ball++;say(withGuest?'guestBall':'toy');audio.fx('take');if(withGuest)guestPose('reach',1700);
 wake(()=>{dogMood('bow');motion.toss(x,y,()=>{audio.fx('step');position(Math.min(x+1,86),y);afterMood('run',690,()=>{dogMood('bow');audio.fx('tap');motion.returnBall(origin);afterMood('happy',850,()=>{if(s.cocoPos)restoreDog();dogMood('wait')})})},origin)});}
function restoreDog(){position(...(s.cocoPos||(s.flags.rest?[29,80]:[39,78])))}
function sleep(){if(s.room!=='home')return;motion.cancel();clearTimeout(moodTimer);s.flags.rest=true;say('sleep');restoreDog();afterMood('wake',550,()=>afterMood('settle',560,()=>dogMood('asleep')))}
function coordinates(e,r=stage.getBoundingClientRect()){return [(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height]}
const dragRatio=(w,h)=>Math.max(.8,Math.min(2.3,w/h));
function bindDrag(bt,id){
 bt.addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=stage.getBoundingClientRect();drag={id,p:e.pointerId,x:e.clientX,y:e.clientY,r,moved:false};bt.setPointerCapture(e.pointerId); if(id==='snack'){audio.fx('rustle');if(mood==='asleep')callCoco(53,75);}});
 bt.addEventListener('pointermove',e=>{if(drag?.p!==e.pointerId)return;const [x,y]=coordinates(e,drag.r);if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6)drag.moved=true;if(!drag.moved)return;
 if(id==='snack'||id==='toy'){$('treat').hidden=false;$('treat').style.left=x+'%';$('treat').style.top=y+'%';$('treat').firstElementChild.hidden=id==='toy';$('treat').classList.toggle('toy-cursor',id==='toy')}
 });
 const done=(e,cancel)=>{const d=drag;if(d?.p!==e.pointerId)return;drag=null;$('treat').hidden=true;if(cancel)return;const [x,y]=coordinates(e,d.r);lastTouch=performance.now();
 if(id==='toy')playToy(d.moved?Math.min(76,Math.max(25,x)):51,d.moved?Math.min(83,Math.max(65,y)):75);
 if(id==='snack'){const dog=$('pet').getBoundingClientRect();const ok=e.clientX>=dog.left-25&&e.clientX<=dog.right+25&&e.clientY>=dog.top-24&&e.clientY<=dog.bottom+24;const target=Math.hypot((x-53)*dragRatio(d.r.width,d.r.height),y-75)<15;if(d.moved&&(ok||((mood==='alert'||mood==='run')&&target)))feed();else if(d.moved)hint('再靠近一点，拖到可可身上松手。');else hint('抓住袋子拖给可可，也可以从背包里喂。')}
 };bt.addEventListener('pointerup',e=>done(e,false));bt.addEventListener('pointercancel',e=>done(e,true));bt.onclick=e=>{if(e.detail===0&&performance.now()-lastTouch>230){if(id==='snack')feed();else if(id==='toy')playToy(53,76);else act(id)}};
}
function bindCurtain(button){
 const fabric=$('curtain');let gesture=null,ignoreClickUntil=0;
 button.addEventListener('pointerdown',e=>{
  if(s.room!=='home'||!e.isPrimary||e.button!==0)return;
  const win=fabric.getBoundingClientRect();
  ignoreClickUntil=0;
  gesture={p:e.pointerId,x:e.clientX,y:e.clientY,side:e.clientX>win.left+win.width/2?-1:1,
    width:win.width,wasClosed:s.closed,swipe:false};
 });
 button.addEventListener('pointermove',e=>{
  const d=gesture;if(!d||d.p!==e.pointerId)return;
  const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.swipe&&Math.abs(dx)>=10&&Math.abs(dx)>Math.abs(dy)){d.swipe=true;button.setPointerCapture(e.pointerId)}
  if(d.swipe)fabric.style.setProperty('--fabric',Math.max(0,Math.min(1,(d.wasClosed?1:0)+2*d.side*dx/Math.max(d.width,1))));
 });
 button.addEventListener('pointerup',e=>{
  const d=gesture;if(!d||d.p!==e.pointerId)return;
  gesture=null;fabric.style.removeProperty('--fabric');
  if(!d.swipe)return; // A normal tap comes through the button's native click, including on iOS.
  ignoreClickUntil=performance.now()+500;
  const dx=e.clientX-d.x;
  if(Math.abs(dx)>=14&&s.room==='home'){
   const closed=d.side*dx>0;if(closed!==s.closed)changeCurtain(closed);
  }
 });
 const cancel=()=>{gesture=null;fabric.style.removeProperty('--fabric')};
 button.addEventListener('pointercancel',cancel);
 button.addEventListener('pointerleave',()=>{if(gesture&&!gesture.swipe)cancel()});
 button.addEventListener('click',e=>{
  if(s.room==='home'&&(e.detail===0||performance.now()>=ignoreClickUntil))changeCurtain(!s.closed);
 });
}
function changeCurtain(closed){
 s.closed=closed;audio.fx('rustle');learn('mado');
 if(vnNodes.has(s.node)){renderRoom();hint(closed?'窗帘拉上了 · 窓（まど）':'窗帘拉开了 · 窓（まど）');return}
 s.node='curtain';renderRoom();put();
}
bindCurtain($('window-grab'));
$('denji-home').addEventListener('click',guest);
const petButton=$('pet');let ignorePetClick=0;
petButton.addEventListener('click',()=>{if(performance.now()<ignorePetClick)return;pet()});
petButton.addEventListener('pointerdown',e=>{
 if(e.button!==0||placement||drag||s.room!=='home')return;
 const r=stage.getBoundingClientRect(),dog=$('dog').getBoundingClientRect();
 placement={p:e.pointerId,r,x:e.clientX,y:e.clientY,fromX:dogX,fromY:dogY,pad:Math.max(10,dog.width/r.width*50+1),moved:false,held:false};
 const token=placement;token.timer=setTimeout(()=>{if(placement!==token||token.moved)return;token.held=true;pet();hint('可可把头靠在你手上。')},490);
 petButton.setPointerCapture(e.pointerId);
});
petButton.addEventListener('pointermove',e=>{
 const d=placement;if(d?.p!==e.pointerId)return;
 if(!d.moved&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;
 if(!d.moved){d.moved=true;motion.cancel();clearTimeout(d.timer);clearTimeout(moodTimer);
 const r=stage.getBoundingClientRect(),rd=$('dog').getBoundingClientRect();d.fromX=((rd.left+rd.width/2-r.left)/r.width)*100;d.fromY=((rd.top+rd.height*.52-r.top)/r.height)*100;$('dog').classList.add('carried');dogMood(s.flags.rest?'asleep':'alert');}
 const x=Math.min(100-d.pad,Math.max(d.pad,d.fromX+(e.clientX-d.x)*100/d.r.width));
 const y=Math.min(85,Math.max(66,d.fromY+(e.clientY-d.y)*100/d.r.height));
 position(x,y);$('paw-spot').hidden=false;$('paw-spot').style.left=x+'%';$('paw-spot').style.top=Math.min(95,y+8)+'%';
});
function placeDone(e,cancel){const d=placement;if(d?.p!==e.pointerId)return;placement=null;clearTimeout(d.timer);$('dog').classList.remove('carried');$('paw-spot').hidden=true;if(d.held||d.moved)ignorePetClick=performance.now()+450;if(!d.moved)return;
 if(!cancel){s.cocoPos=[dogX,dogY];put();audio.fx('take');hint('可可在这里坐好了');}else restoreDog();dogMood(s.flags.rest?'asleep':'wait');}
petButton.addEventListener('pointerup',e=>placeDone(e,false));
petButton.addEventListener('pointercancel',e=>placeDone(e,true));
stage.addEventListener('pointerup',e=>{if(s.room!=='street'||e.target.closest('button'))return;const [x,y]=coordinates(e);if(y<42)return;$('walk').style.left=x+'%';$('walk').style.top=Math.min(90,y)+'%';audio.fx('step')});
function giveMilk(){if(s.flags.milk&&!s.flags.mat){s.flags.mat=true;s.flags.milk=false;learn('gyunyu',false);say('spare')}else say('hungry')}
function act(id){if(isC8()){ch8.act(id);return}if(isC7()){ch7.act(id);return}if(isC6()){ch6.act(id);return}if(isC5()){ch5.act(id);return}if(isC4()){ch4.act(id);return}if(isPro()){prologue.act(id);return}if(isC3()&&id.startsWith('rail')){ch3.act(id);return}if(isC2()&&id.startsWith('two')){ch2.act(id);return}switch(id){
 case 'curtain':changeCurtain(!s.closed);break;
 case 'lamp':if(s.node==='lifeSearch'&&life.search('lamp'))break;s.lamp=!s.lamp;audio.fx('tap');learn('denki');renderRoom();say(s.lamp?'light':'dark');break;
 case 'fridge':audio.fx('door');say('fridge');break;
 case 'box':audio.fx('take');if(!s.flags.note){s.flags.note=true;s.flags.toy=true;renderRoom();hint('找到了可可的小布球，还有一张便签。')}say('note');break;
 case 'closet':show('衣柜',p=>{p.append(el('p','今天穿：'+s.closet));for(const n of ['针织衫','雨衣','风衣'])p.append(b(n,()=>{s.closet=n;stage.dataset.outfit=n;put();close();audio.fx('rustle');hint('换上了'+n)}))});break;
 case 'umbrella':s.flags.kasa=true;audio.fx('take');learn('kasa');renderRoom();say('umbrella');break;
 case 'door':if(!s.flags.kasa){say('baghome');return}s.flags.street=true;learn('ame',false);room('street','street');break;
 case 'denji':s.flags.denji=true;if(s.flags.buy&&!s.flags.shared){show('屋檐下 · 电次',p=>{p.append(el('p','他瞄了一眼你的购物袋，假装自己实在是没在等。'));p.append(b('「咱俩分着吃。」',()=>share(false)),b('「这个先给你。」',()=>share(true)))});}else if(s.flags.shared){hint('电次伸手把伞往你这边推了推');say('share')}else{say('encounter');}break;
 case 'look':s.flags.photo=true;learn('ame');say('inspect');break;
 case 'shop':learn('irasshai',false);room('shop','shop','bell');break;
 case 'rice':add('onigiri');break;
 case 'milkShelf':add('gyunyu');break;
 case 'counter':cart(true);break;
 case 'street':room('street','street');if(s.flags.buy&&!s.flags.shared)act('denji');break;
 case 'home':room('home',s.flags.end?'end':s.flags.shared||s.flags.mat?'home':'start');break;
 case 'denjiHome':guest();break;
 case 'sleep':sleep();break;
 }}
function together(){s.flags.together=true;room('home','offer');}
function share(gift){s.flags.denji=true;s.flags.shared=true;learn('arigato',false);close();audio.fx('take');say(gift?'give':'share')}
function end(){if(s.flags.end){quiet();return}s.flags.end=true;learn('okaeri',false);say('end');audio.fx('happy');dogMood('happy')}
function add(k){if((s.cart[k]||0)>=2){hint('篮子里最多放两件，可以先结账。');return}s.cart[k]=(s.cart[k]||0)+1;audio.fx('take');learn(k);say('cart')}
function cart(checkout=false){const all=Object.entries(s.cart);if(checkout)say('clerk');show(checkout?'收银台':'购物篮',p=>{if(!all.length){p.append(el('p','篮子还是空的。去冷柜看看吧。'));return}const total=all.reduce((n,[k,q])=>n+q*prices[k],0);for(const [k,q] of all)p.append(b(names[k]+' × '+q+'　｜　'+q*prices[k]+' 円　　−',()=>{if(q<=1)delete s.cart[k];else s.cart[k]--;put();cart(checkout)}));p.append(el('p','合计 '+total+' 円　·　钱包 '+s.coins+' 円'));
 if(!checkout){p.append(b('把购物篮拿到柜台',()=>cart(true)));return}p.append(b('这些请给我 · これをください',()=>{if(s.coins<total){hint('零钱不够，可以从篮子里拿出一件');return}s.coins-=total;if(s.cart.gyunyu)s.flags.milk=true;if(s.cart.onigiri)s.flags.buy=true;s.cart={};learn('kudasai',false);close();audio.fx('bell');say('paid')}))})}
function phone(){audio.fx('tap');phoneApp.open()}

function bag(){show('背包',p=>{p.append(el('p','零钱 '+s.coins+' 円 · 穿着'+s.closet));const rows=[['kasa','透明伞'],['milk','牛奶'],['snack','鸡肉零食'],['toy','可可的小布球'],['note','旧便签'],['photo','雨巷的电车']].filter(([k])=>s.flags[k]);if(!rows.length&&!s.c2.ticket&&!s.c3.post&&!Object.keys(s.c2.owns).length)p.append(el('p','还没有物品。试着看看纸箱和玄关。'));for(const [k,n] of rows)p.append(b(n+(k==='snack'||k==='toy'?'　｜　使用':''),()=>{close();if(k==='snack'&&s.room==='home')feed();else if(k==='toy'&&s.room==='home')playToy(53,76);else if(k==='note')say('note');else hint(n)}));for(const [id,num] of Object.entries(s.c2.owns)){const it=C2.items[id];p.append(b(it.name+' × '+num+'　｜　查看',()=>{close();hint(it.name+' · '+it.code+' · '+it.price+' 円')}))}if(s.c2.ticket)p.append(b('切符 · 翻开便利店的旧车票',()=>ch3.clue(true)));if(s.c3.post)p.append(b('收藏 · 蓝色明信片',ch3.postcard));if(Object.keys(s.cart).length)p.append(b('购物篮',()=>cart()));ch6.bag(p)})}
function pronounce(w,p){
 if(!audio.hasVoice(w)){if(!p.querySelector('.voice-note'))p.append(el('p','这个词暂时没有可用的发音示范。','caption voice-note'));return}
 const showError=()=>{if(p.isConnected&&!p.querySelector('.voice-note'))p.append(el('p','音频没播出来，可以再点一次。下面的假名和罗马音还在。','caption voice-note'))};
 const note=p.querySelector('.voice-note');if(note)note.remove();
 if(!audio.speak(w,showError))showError();
}
const kana=KANA.create({S:()=>s,el,b,show,close,put,voice:pronounce,voiceLabel:w=>audio.voiceLabel(w),hasVoice:w=>audio.hasVoice(w),learn,quiet,fx:n=>audio.fx(n)});
function reviewResult(key,pass){const r=s.review[key];if(!r)return;
 if(pass){r.rank=Math.min(4,r.rank+1);r.due=Date.now()+[1,3,7,14][r.rank-1]*DAY}
 else{r.rank=0;r.miss++;r.due=Date.now()+5*60000}
 put();
}
const trails=WT.create({S:()=>s,words:D.words,show,b,el,put,pronounce,voiceLabel:w=>audio.voiceLabel(w),hasVoice:w=>audio.hasVoice(w),diary,mark:reviewResult});
function diary(){show('日语手帐 · 词汇本',p=>{
 const pairs=Object.entries(s.review);const due=pairs.filter(([,r])=>r.due<=Date.now());
 p.append(el('p',pairs.length?'收录 '+pairs.length+' 个表达 · '+due.length+' 个到期复习':'空白的第一页。先去看看窗帘、伞，或者手机。'));
 p.append(b('五十音 · 从第一行开始',()=>kana.overview('h')),b('词汇闯关',trails.menu),b('序章 · 假名错题本',prologue.missesBook));if(s.c3.phase!=='new')p.append(b('第三章 · 三步引导',()=>ch3.guided(0)),b('第三章 · 站台小课',ch3.lesson),b('第三章 · 回程小测',ch3.exam));if(s.c5.entered)p.append(b('第五章 · 公园告示与天气',()=>ch5.lesson()));if(s.c5.done)p.append(b('第五章 · 赏樱复习',ch5.quiz));if(s.c4.entered)p.append(b('第四章 · 咖啡店手写菜单',ch4.menu));if(s.c7.entered)p.append(b('方向词 · 掌握与隔天复习',ch7.tideJournal),b('第七章 · 海边复习',ch7.quiz));if(s.c8.entered)p.append(b('第八章 · 校园活动记录',ch8.notebook));if(s.c7.done)p.append(b('第七章 · 我的海边回程手帐',ch7.recap));if(due.length)p.append(b('先复习到期词',()=>recall(due[0][0])));
 for(const [key,r] of pairs){const w=D.words[key],div=el('div',null,'entry');div.append(el('strong',w[0]+(w[0]===w[1]?'':'　'+w[1])));
  const showMeaning=b('翻看释义',()=>{info.hidden=!info.hidden;showMeaning.textContent=info.hidden?'翻看释义':'收起释义';showMeaning.setAttribute('aria-expanded',String(!info.hidden))});
  const info=el('div',w[2]+' · '+w[3],'caption');info.hidden=true;showMeaning.setAttribute('aria-expanded','false');div.append(showMeaning,info,audio.hasVoice(w[0])?b(audio.voiceLabel(w[0]),()=>pronounce(w[0],div)):el('p','暂缺发音示范','caption'));
  if(r.due<=Date.now())div.append(b('到期了：回想这个词',()=>recall(key)));else div.append(el('small','下次复习：'+new Date(r.due).toLocaleDateString('zh-CN')));p.append(div);}
 });}
function recall(key){const w=D.words[key];show('先回想，再翻面',p=>{p.append(el('p',w[0]+'　'+w[1]),b('想好了，翻到背面',()=>{p.replaceChildren(el('p',w[3]+' · '+w[2]));for(const pass of [true,false])p.append(b(pass?'想起来了':'没想起来',()=>{reviewResult(key,pass);diary()}));}));});}
function soundSwitch(){s.audio.on=!s.audio.on;if(s.audio.on){if(audio.start())audio.fx('phone');else hint('声音不可用，不影响玩游戏。')}else audio.levels();$('sound').textContent=s.audio.on?'声音开':'声音关';$('sound').setAttribute('aria-label',s.audio.on?'关闭声音':'开启声音')}
function settings(){show('声音与存档',p=>{p.append(el('p','首次点击「声音开」后才会播放。背景乐、雨声、音效和发音可以分别调。','caption'));for(const [k,label] of [['rain','环境雨声'],['music','背景音乐'],['fx','交互音效'],['voice','日语发音']]){const row=el('label',null,'vol'),inp=document.createElement('input'),val=el('span',Math.round(s.audio[k]*100)+'%');inp.type='range';inp.min='0';inp.max='100';inp.value=Math.round(s.audio[k]*100);inp.oninput=()=>{s.audio[k]=+inp.value/100;val.textContent=inp.value+'%';audio.levels();put()};row.append(el('span',label),inp,val);p.append(row);}
 p.append(b('导出存档',()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({version:1,...s},null,2)],{type:'application/json'}));const a=el('a');a.href=u;a.download='tokyo-days-cloud-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)}));
 const fi=el('input');fi.type='file';fi.accept='.json,application/json';fi.hidden=true;fi.onchange=async()=>{try{const f=fi.files?.[0];if(!f||f.size>360000)throw Error();const data=JSON.parse(await f.text());if(data.version!==1||!Object.hasOwn(D.props,data.room)||!Object.hasOwn(D.nodes,data.node))throw Error();show('确认替换此设备的存档',q=>{q.append(el('p','将导入 '+({home:'公寓',street:'雨巷',shop:'便利店',ch2Lane:'居民街',ch2Store:'第二章便利店',c4Cafe:'第四章咖啡店',c5Park:'第五章樱花公园'}[data.room]||C8.rooms[data.room]?.name||C7.rooms[data.room]?.name||C6.rooms[data.room]?.name||C3.rooms[data.room]?.[0])+' 的进度。原存档会被替换。'),b('确认导入',()=>{const oldAudio=s.audio;s=clean(data);boostWallet();Object.assign(oldAudio,s.audio);s.audio=oldAudio;audio.levels();$('sound').textContent='声音关';restoreDog();dogMood(s.flags.rest?'asleep':s.flags.fed?'wait':'asleep');put(true);close();renderRoom();hint('已导入')}),b('取消',settings))})}catch{hint('这不是此版本可导入的存档。')}};
 const credit=el('a','日语语音来源','caption');credit.href='./voice/CREDITS.txt';credit.target='_blank';credit.rel='noopener';p.append(credit);
 p.append(fi,b('导入存档',()=>fi.click()),b('从新的存档开始…',()=>show('重新开始？',q=>{q.append(el('p','这会覆盖本浏览器里的游戏进度。可先导出旧档。'),b('确认重新开局',()=>{const pref=s.audio;s=blank();boostWallet();s.audio=pref;position(29,81);dogMood('wait');put();close();renderRoom()}),b('取消',settings))})));});}
const handwriting=WRITE.create({S:()=>s,el,b,show,close,put,pronounce});
const prologue=PRO.create({S:()=>s,el,b,show,close,put,say,room,audio,kana,writing:handwriting,pronounce,coco:()=>{afterMood('happy',780,()=>dogMood('wait'));audio.fx('take')}});
const scenePhoto=SP.create({S:()=>s,el,b,show,close,put,audio,hint});
const ch8=C8.create({S:()=>s,el,b,show,close,put,say,room,learn,hint,audio,review:reviewResult,pronounce,stage});
const ch7=C7.create({chapter8:ch8.visit,S:()=>s,el,b,show,close,put,say,room,learn,hint,audio,review:reviewResult,pronounce,take:scenePhoto.take,photo:SP.preview,phone:()=>phoneApp.openBeam()});
const ch6=C6.create({chapter7:ch7.visit,S:()=>s,el,b,show,close,put,say,room,learn,hint,audio,review:reviewResult,pronounce,take:scenePhoto.take,phone:()=>phoneApp.openBeam(),stage});
const ch5=C5.create({chapter6:ch6.visit,take:scenePhoto.take,S:()=>s,el,b,show,close,put,say,room,learn,hint,audio,review:reviewResult,pronounce,phone:()=>phoneApp.openAsuka()});
const ch4=C4.create({chapter5:ch5.visit,S:()=>s,el,b,show,close,put,say,room,learn,hint,audio,review:reviewResult,pronounce,phone:()=>phoneApp.openMio()});
const ch3=C3.create({chapter4:ch4.visit,S:()=>s,el,b,show,close,put,say,room,learn,audio,hint,review:reviewResult});
const ch2=C2.create({chapter8:ch8.visit,chapter7:ch7.visit,chapter6:ch6.visit,chapter5:ch5.visit,chapter4:ch4.visit,prologue:prologue.enter,chapter3:ch3.onboard,S:()=>s,$,stage,el,b,show,close,put,say,room,learn,hint,audio,paint:renderRoom});
const phoneApp=PHONE.create({S:()=>s,put,el,b,fx:n=>audio.fx(n),voice:pronounce,hasVoice:w=>audio.hasVoice(w),refresh:renderText,
 study:scene=>scene==='pro'?prologue.books():kana.openStory(),invite:inviteGuest,visit:guest,
 cafe:ch4.visit,bloom:ch5.appointment,beamClue:ch6.afterPhone,railGuide:scene=>ch3.guided(scene==='train'?2:0),umbrella:()=>act('umbrella')});
const sceneFriends=SF.create({S:()=>s,el,b,show,close,put,stage,photo:scenePhoto.take,parkMeet:ch5.meet,parkCamera:ch5.camera,festivalTalk:ch6.talk,seasideTalk:ch7.talk,stageDenji:()=>act('denji')});
tasks=TASK.create({S:()=>s,el,b,show,close,enter:n=>[prologue.enter,()=>room('home',s.flags.end?'end':'start'),ch2.start,ch3.onboard,ch4.visit,ch5.visit,ch6.visit,ch7.visit,ch8.visit][n]?.()});TASK.sync(s,true);tasks.paint();
$('chapters').onclick=tasks.menu;$('phone').onclick=phone;$('bag').onclick=bag;$('diary').onclick=diary;$('kana').onclick=()=>kana.overview('h');$('settings').onclick=settings;$('sound').onclick=soundSwitch;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(!document.body.classList.contains('immersive')&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else document.body.classList.toggle('immersive')}catch{document.body.classList.toggle('immersive')}$('full').textContent=(document.fullscreenElement||document.body.classList.contains('immersive'))?'退出全屏':'全屏'};
document.addEventListener('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'退出全屏':'全屏'});
const can=$('rain'),g=can.getContext('2d');let cw,ch,drop=[];function size(){cw=stage.clientWidth;ch=stage.clientHeight;const factor=Math.max(cw/1536,ch/1024);
 const ox=(cw-1536*factor)*.5,oy=(ch-1024*factor)*.65;const fabric=$('curtain');
 for(const item of [fabric,$('window-grab')]){
 item.style.left=(ox+359*factor)+'px';item.style.top=(oy+46*factor)+'px';
 item.style.width=(761*factor)+'px';item.style.height=(473*factor)+'px';
 }const dpi=Math.min(2,devicePixelRatio||1);can.width=cw*dpi;can.height=ch*dpi;g.setTransform(dpi,0,0,dpi,0,0);drop=Array.from({length:Math.max(24,Math.min(94,Math.round(cw/10)))},()=>[Math.random()*cw,Math.random()*ch,9+Math.random()*16,5+Math.random()*5]);}size();new ResizeObserver(size).observe(stage);let stamp=0;
function rain(t){requestAnimationFrame(rain);if(document.hidden||t-stamp<32)return;stamp=t;g.clearRect(0,0,cw,ch);g.lineWidth=.75;g.strokeStyle='#bad7ee70';g.beginPath();for(const d of drop){g.moveTo(d[0],d[1]);g.lineTo(d[0]-d[2]*.24,d[1]+d[2]);d[0]-=.9;d[1]+=d[3];if(d[1]>ch+20||d[0]<-20){d[0]=Math.random()*cw+8;d[1]=-24}}g.stroke()}if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(rain);else can.hidden=true;
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
if(isPro()){position(29,81);dogMood('wait')}else{restoreDog();dogMood(mood)}renderRoom();if(grant){put();hint('启程补贴 +1,500 円，已经到账。')}
})();
