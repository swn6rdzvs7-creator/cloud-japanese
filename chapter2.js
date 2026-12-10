"use strict";
/* Story/data and shop rules for chapter 2; no chapter-1 save fields are replaced. */
(() => {
const D=window.TOKYO;
const words={
 mikan:['みかん','みかん','mikan','橘子'],fukuro:['袋','ふくろ','fukuro','袋子'],sumimasen:['すみません','すみません','sumimasen','不好意思；打扰一下'],
 ikura:['いくら','いくら','ikura','多少钱'],en:['円','えん','en','日元'],otsuri:['おつり','おつり','otsuri','找零'],
 hyaku:['百','ひゃく','hyaku','一百'],pan:['パン','ぱん','pan','面包'],pudding:['プリン','ぷりん','purin','布丁'],
 tea:['お茶','おちゃ','ocha','茶'],kippu:['切符','きっぷ','kippu','车票'],ippai:['いっぱい','いっぱい','ippai','很多；满了']
}; Object.assign(D.words,words);
Object.assign(D.nodes,{
 twoStart:['旁白','第二天，雨停了。电次说这次要体面一点，请你吃早饭。你走到便利店门口，听见里面有人小声喊了一句「啊完了」。'],
 twoLane:['旁白','一夜的雨还挂在绣球花上。街口便利店开着，玻璃后面是暖暖的灯。'],
 twoAccident:['电次','小云！别动！你左脚边有一个……啊，右脚边也有一个。'],
 twoAlarm:['店员','不好意思，门口先让一下。后面有客人推婴儿车进来了，别让橘子滚到车轮底下。'],
 twoChoice:['电次','我就想给你挑大的，那个纸袋底直接开了。老板好像生气了。你说我们怎么办？'],
 twoApology:['小云','すみません！袋子破了。我们先把橘子捡起来，可以给我们一个篮子吗？'],
 twoTeam:['小云','你挡一下门边的，我来捡这边的。别慌，有人走过来我就先让路。'],
 twoGather:['旁白','橘子滚得哪儿都是。把地上的三个橘子拖回篮子，或者先点橘子，再点篮子。'],
 twoFixedA:['店员','你的「すみません」我听懂了。别担心，袋子本来就破了一道口。橘子没事。'],
 twoFixedB:['电次','你负责捡，我负责挡，配合挺好吧？就是那颗差点追到店外，我现在腿都还是软的。'],
 twoWindowOffer:['店员','谢谢你俩收拾得这么快。刚贴好的招工小牌看见了吗？有空可以来做词汇兼职，也可以先挑你们的早餐。'],
 twoBrowse:['旁白','收银台的铃很小。你手边有购物篮，货架上每样东西都标着价格。'],
 twoPaid:['店员','ありがとうございます。买好了！零钱、收据和商品都给你。'],
 twoStreetEnd:['电次','你知道不，我刚才最怕的不是挨骂。我是请你吃第一顿正经早饭，就怕又搞砸了。'],
 twoShare:['小云','早饭是吃的，不是用来交作业的。咱们去台阶上吃？'],
 twoAgain:['电次','嗯。下次我还是会挑最大的橘子。但是！先看袋子底，这次我真学会了。'],
 twoEnd:['旁白','店员把最后一袋橘子码好。阳光落在你们分开的早饭上。东京的第二天，没有想象中那么难开口。'],
 twoBonus:['店员','你已经过了两项词汇任务？太好了。这张旧票是客人落下后不要的，送你练「切符」。哪天想坐电车，看看站牌再上。'],
 twoSign:['旁白','路边的小站牌写着「駅」。你已经会问东西多少钱。下次，我们去真的站台学怎么问路。'],
 twoPhone:['电次','我今天真的没有把橘子掉满整个东京。也就一家店。别笑啊。']
});
D.props.ch2Lane=[['twoDoor','便利店',23,45],['twoBoard','看看站牌',67,35],['twoHome','回公寓',85,77]];
D.props.ch2Store=[];
const items={
 onigiri:{name:'盐饭团',code:'おにぎり',price:160,level:0,word:'onigiri',note:'能当早餐，也能留在背包。'},
 gyunyu:{name:'鲜牛奶',code:'牛乳',price:120,level:0,word:'gyunyu',note:'公寓冰箱里见过的那个词。'},
 mikan:{name:'蜜橘',code:'みかん',price:90,level:0,word:'mikan',note:'这次让店员给个结实袋子。'},
 pan:{name:'红豆面包',code:'あんパン',price:190,level:1,word:'pan',note:'完成一项词汇兼职开放。'},
 pudding:{name:'焦糖布丁',code:'プリン',price:230,level:2,word:'pudding',note:'完成两项词汇兼职开放。'},
 tea:{name:'焙茶',code:'ほうじ茶',price:180,level:3,word:'tea',note:'完成三项词汇兼职开放。'}
};
const levels=[
 {id:'shelf',title:'货架补货',reward:120,qs:[
 ['店员指着纸盒写的「牛乳」。你往冷柜里补什么？','gyunyu',['牛奶','饭团','纸袋']],
 ['店员说「みかん」。你要补的是哪个？','mikan',['面包','橘子','牛奶']],
 ['有人要「おにぎり」。去哪个货架？','onigiri',['饮料柜','日用品','饭团柜']]
 ]},
 {id:'counter',title:'收银台帮手',reward:180,qs:[
 ['客人指着饭团问「いくら？」。你该回答什么？','ikura',['商品价格','营业时间','厕所方向']],
 ['结账机上写「120 円」。这里的「円」是？','en',['件','分钟','日元']],
 ['收了 500 円、商品 350 円。该给的「おつり」是？','otsuri',['150 円','350 円','500 円']]
 ]},
 {id:'rush',title:'早高峰接待',reward:240,qs:[
 ['客人指着商品说「これをください」。他想做什么？','kudasai',['问哪里是车站','要这个商品','来退货']],
 ['客人说「袋をください」。你伸手拿什么？','fukuro',['零钱','小票','购物袋']],
 ['你想先引起店员注意，不好意思开口。先说哪句？','sumimasen',['すみません','おかえり','いらっしゃいませ']]
 ]}
];
const answers=[[0,1,2],[0,2,0],[1,2,0]];
const blank=()=>({begun:false,route:'',found:[],cleared:false,paid:false,done:false,ticket:false,cart:{},owns:{},worked:{},lastPay:0});
function clean(data){let b=blank();if(!data||typeof data!=='object')return b;for(const k of ['begun','cleared','paid','done','ticket'])b[k]=data[k]===true;
 if(['apology','team'].includes(data.route))b.route=data.route;
 if(Array.isArray(data.found))b.found=[...new Set(data.found.filter(n=>[0,1,2].includes(n)))];
 for(const k of Object.keys(items))for(const ty of ['cart','owns']){const n=data[ty]?.[k];if(Number.isInteger(n)&&n>0)b[ty][k]=Math.min(ty==='cart'?5:200,n)}
 for(const l of levels){const t=data.worked?.[l.id];if(typeof t==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(t))b.worked[l.id]=t}
 if(Number.isInteger(data.lastPay)&&data.lastPay>=0&&data.lastPay<20000)b.lastPay=data.lastPay;
 return b}
const vn=new Set(['twoAccident','twoAlarm','twoChoice','twoApology','twoTeam','twoFixedA','twoFixedB','twoWindowOffer','twoStreetEnd','twoShare','twoAgain','twoBonus','twoPhone']);
const portraits=new Set(['twoAccident','twoAlarm','twoChoice','twoApology','twoTeam','twoFixedB','twoStreetEnd','twoShare','twoAgain','twoPhone']);
const next={twoAccident:'twoAlarm',twoAlarm:'twoChoice',twoFixedA:'twoWindowOffer',twoFixedB:'twoWindowOffer',twoStreetEnd:'twoShare',twoShare:'twoAgain',twoAgain:'twoEnd'};
const entries=o=>Object.entries(o);
const total=c=>entries(c.cart).reduce((n,[k,q])=>n+items[k].price*q,0);
const tier=c=>Object.keys(c.worked).length;
const vnLabel='便利店的偶遇 / CHAPTER 02';
window.TokyoChapter2={blank,clean,vn,portraits,next,tier,total,items,levels,answers,vnLabel,
 create(api){
  const {S,$,stage,el,b,show,close,put,say,room,learn,hint,audio,paint,chapter3,chapter4,chapter5,chapter6,chapter7,chapter8,prologue}=api;
  const c=()=>S().c2;let selected=-1,purse=0,order=null,drop=null,progress=null,fromPhone='';
  const today=()=>{const d=new Date(),pad=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());};
  const money=n=>Number(n).toLocaleString('ja-JP')+' 円';
  function start(){c().begun=true;room('ch2Lane',c().done?'twoLane':'twoStart');}
  function entrance(){if(c().cleared){room('ch2Store','twoBrowse','bell');return}if(c().route){room('ch2Store',c().found.length===3?(c().route==='apology'?'twoFixedA':'twoFixedB'):'twoGather','bell');return}room('ch2Store','twoAccident','bell');}
  function route(which){c().route=which;learn(which==='apology'?'sumimasen':'fukuro',false);say(which==='apology'?'twoApology':'twoTeam')}
  function continueGather(){say('twoGather');audio.fx('take')}
  function finishGather(){c().cleared=true;learn('mikan',false);say(c().route==='apology'?'twoFixedA':'twoFixedB');audio.fx('happy')}
  function loot(index){if(c().found.includes(index)||S().room!=='ch2Store'||S().node!=='twoGather')return;c().found.push(index);selected=-1;put();audio.fx('take');
   if(c().found.length===3)finishGather();else{render();hint(c().found.length+' / 3 个橘子放回篮子了')}
  }
  function shelf(){show('便利店 · 货架',p=>{p.append(el('p','钱包 '+money(S().coins)+' · 已完成 '+tier(c())+'/3 项词汇兼职'));for(const [id,it] of entries(items)){const row=el('div',null,'entry'),can=tier(c())>=it.level;row.append(el('strong',it.name+'　'+it.code),el('div',money(it.price)+'　'+it.note,'caption'));
    row.append(b(can?'放进购物篮'+(c().cart[id]?'（已放 '+c().cart[id]+'）':''):'看怎么解锁',()=>{if(!can){jobs();return}c().cart[id]=Math.min(5,(c().cart[id]||0)+1);learn(it.word,false);audio.fx('take');put();shelf()}));p.append(row)}
    p.append(b('看购物篮 · '+money(total(c())),basket));});}
  function basket(){show('购物篮',p=>{p.append(el('p','合计 '+money(total(c()))+' · 钱包 '+money(S().coins)));if(!total(c()))p.append(el('p','这里还空着，回货架挑一件就行。'));for(const [id,count] of entries(c().cart))p.append(b(items[id].name+' × '+count+'　取出一件',()=>{if(count>1)c().cart[id]--;else delete c().cart[id];put();basket()}));
    p.append(b('回货架',shelf));if(total(c()))p.append(b('去收银台',()=>{purse=0;register()}));});}
  function register(){const price=total(c());if(!price){basket();return}
   show('收银台 · お会計',p=>{p.append(el('p','店员：「'+price+' 円です。」也就是合计 '+money(price)+'。'),el('strong','托盘里 '+money(purse),'cash-total'),el('p',purse>=price?'预计找零 '+money(purse-price):'还差 '+money(price-purse),'caption'));
   const tray=el('div',null,'ch2-coins');for(const d of [10,50,100,500,1000])tray.append(b(d+' 円',()=>{if(purse+d>S().coins){hint('钱包里没有这么多');return}purse+=d;audio.fx('take');register()},'ch2-coin'));p.append(tray);
   p.append(b('拿回托盘里的钱',()=>{purse=0;register()}),b('按标价付刚好的金额',()=>checkout(price)),b('把托盘推给店员',()=>checkout(purse)),b('回购物篮',basket));});}
  function checkout(cash){const price=total(c());if(cash<price){hint('别急，金额还差 '+money(price-cash)+'。还没扣钱。');return}
   if(price>S().coins||cash>S().coins){hint('钱包不够，可以少买一件，或去做词汇兼职。');return}
   for(const [id,q] of entries(c().cart)){c().owns[id]=(c().owns[id]||0)+q;if(id==='gyunyu')S().flags.milk=true;learn(items[id].word,false)}
   S().coins-=price;c().cart={};c().lastPay=cash-price;c().paid=true;learn('en',false);learn('otsuri',false);learn('ikura',false);put();close();audio.fx('bell');say('twoPaid');hint('找零 '+money(c().lastPay)+' · 钱包 '+money(S().coins));}
  function jobs(){show('便利店 · 词汇兼职',p=>{p.append(el('p','把词用在店里，再试一次回想。每关每天第一次过关有工钱，答错照样可以重试。','caption'));
   for(const [i,l] of levels.entries()){const paid=c().worked[l.id]===today(),locked=i>0&&!c().worked[levels[i-1].id];p.append(b(l.title+'　'+(paid?'今天已领薪，仍可练习':locked?'先过上一关':'过关 +'+money(l.reward)),()=>{if(locked){hint('先从上一项兼职开始');return}progress={i,q:0,feedback:null,tries:0};question()}));}
   if(tier(c())>=2&&!c().ticket)p.append(b('店员有东西要送你',bonus));p.append(b('回便利店',()=>{close();say('twoBrowse')}));});}
  const jobHints=[
   ['看纸盒上的日语标签。','想想它会放在便利店哪一类货架上。','客人要的是一种吃的。'],
   ['想想结账时客人指着东西是在确认什么。','它接在数字后面，表示一种单位。','用收到的钱减去商品的价格。'],
   ['留意客人指着商品的动作。','想想结账后要怎么把东西带走。','要开口请人帮忙时，先说一句礼貌用语。']
  ];
  function question(){const st=progress;if(!st)return;const l=levels[st.i],row=l.qs[st.q];if(!row){score();return}const [prompt,key,opts]=row,word=D.words[key],pickWord=st.i===2&&st.q===2;
   show(l.title+'　'+(st.q+1)+'/3',p=>{p.append(el('p',prompt));
    const correct=answers[st.i][st.q];
    if(st.feedback==='yes'){p.append(el('p','答对了。'+word[0]+'（'+word[1]+'） · '+word[3],'fresh'),b(st.q===2?'收工':'下一单',()=>{st.q++;st.feedback=null;st.tries=0;st.reveal=false;question()}));return;}
    if(st.feedback==='no')p.append(el('p',st.reveal?'讲解：'+opts[correct]+'。'+word[0]+'（'+word[1]+'） · '+word[3]:'差一点。'+jobHints[st.i][st.q]+' 可以再试，不扣钱。','fresh'));
    opts.forEach((x,j)=>p.append(b(x,()=>{if(j===correct){learn(key,false);st.feedback='yes';audio.fx('take')}else {st.tries++;st.feedback='no';audio.fx('tap')}question()})));
    if(!pickWord&&audio.hasVoice(word[0]))p.append(b(audio.voiceLabel(word[0]),()=>{const fail=()=>{if(p.isConnected&&!p.querySelector('.voice-note'))p.append(el('p','发音没播出来，可以再点一次。','caption voice-note'))};if(!audio.speak(word[0],fail))fail()}));
    if(st.feedback==='no'&&!st.reveal)p.append(b('实在想不起来 · 看讲解',()=>{st.reveal=true;question()}));
    p.append(b('暂时不做',jobs));});}
  function score(){const st=progress,l=levels[st.i],paid=c().worked[l.id]===today();if(!paid){c().worked[l.id]=today();S().coins+=l.reward;put();audio.fx('happy')}
   show('兼职完成 · '+l.title,p=>{p.append(el('strong',paid?'今天已经领过这关工钱。':'工钱到账 +'+money(l.reward)),el('p','钱包 '+money(S().coins)));if(!paid)p.append(el('p',tier(c())===1?'货架开放了红豆面包。':tier(c())===2?'货架开放了焦糖布丁，店员还有个小礼物。':'货架开放了焙茶。','fresh'));p.append(b('看看新货架',shelf),b('回兼职板',jobs));if(tier(c())>=2&&!c().ticket)p.append(b('收下店员的小礼物',bonus));});}
  function bonus(){c().ticket=true;learn('kippu',false);close();say('twoBonus')}
  function exitStore(){if(!c().cleared){hint('先把门口让出来：地上的橘子还没捡完。');return}room('ch2Lane',c().paid&&!c().done?'twoStreetEnd':'twoLane')}
  function end(){c().done=true;say('twoEnd');audio.fx('happy')}
  function phone(){fromPhone=S().node;say('twoPhone')}
  function chapterList(){show('章节',p=>{p.append(b('序章 · 和电次、可可一起学五十音',prologue),b('第一章 · 东京的第一场雨',()=>room('home',S().flags.end?'end':'start')));
   p.append(b(S().flags.end?'第二章 · 便利店的偶遇'+(c().done?'（已通关）':''):'第二章 · 先完成第一章',()=>{if(S().flags.end)start();else hint('和电次分完早餐，回公寓说「我回来了」就能解锁。')}));p.append(b(c().done?'第三章 · 沿着站牌去看海'+(S().c3.phase==='done'?'（已通关）':''):'第三章 · 先完成第二章',chapter3));p.append(b(S().c3.phase==='done'?'第四章 · 咖啡厅的第一份兼职'+(S().c4.done?'（已通关）':''):'第四章 · 先完成第三章',chapter4));p.append(b(S().c4.done?'第五章 · 樱花树下的约定'+(S().c5.done?'（已通关）':''):'第五章 · 先完成第四章',chapter5));p.append(b(S().c5.done?'第六章 · 夏日祭典'+(S().c6.done?'（已通关）':''):'第六章 · 先完成第五章',chapter6));p.append(b(S().c6.done?'第七章 · 海边的秘密'+(S().c7.done?'（已通关）':''):'第七章 · 先完成第六章',chapter7));p.append(b(S().c7.done?'第八章 · 校园生活'+(S().c8.done?'（已通关）':''):'第八章 · 先完成第七章',chapter8));});}
  const map={twoDoor:entrance,twoBoard:()=>{learn('kippu',false);say('twoSign')},twoHome:()=>room('home',S().flags.end?'end':'start'),twoShelf:shelf,twoCounter:()=>{purse=0;register()},twoJobs:jobs,twoExit:exitStore,twoBasket:basket};
  function actions(node){const n=next[node];if(n)return [['继续',()=>{if(n==='twoEnd')end();else say(n)}]];
   return ({
    twoStart:[['进便利店看看',entrance]],twoLane:[['进便利店',entrance],['回公寓',map.twoHome]],
    twoChoice:[['先跟店员说「すみません」',()=>route('apology')],['跟电次分头拦橘子',()=>route('team')]],
    twoApology:[['把橘子捡回篮子',continueGather]],twoTeam:[['把橘子捡回篮子',continueGather]],
    twoWindowOffer:[['逛货架',()=>say('twoBrowse')],['看词汇兼职',jobs]],
    twoBrowse:[['逛货架',shelf],['词汇兼职',jobs]],twoPaid:[['出门和电次吃早餐',exitStore],['还想买一点',shelf]],
    twoBonus:[['回货架',()=>say('twoBrowse')]],twoPhone:[['收起手机',()=>say(fromPhone&&fromPhone!=='twoPhone'?fromPhone:(S().room==='ch2Store'?(c().cleared?'twoBrowse':c().route?'twoGather':'twoChoice'):'twoLane'))]],
    twoEnd:[['第三章 · 沿着站牌去看海',chapter3],['回便利店逛逛',entrance],['回公寓看看可可',map.twoHome]],twoSign:[['回便利店',entrance]]
   })[node]||[];}
  function orange(index,x,y){const o=el('button',null,'c2-orange');o.setAttribute('aria-label','橘子 '+(index+1));o.style.left=x+'%';o.style.top=y+'%';o.dataset.i=index;o.setAttribute('aria-pressed',String(selected===index));o.onclick=()=>{if(!drop){selected=index;render();hint('再点篮子，就能放进去。')}};
   o.onpointerdown=e=>{if(e.button!==0||drop)return;drop={i:index,p:e.pointerId,sx:e.clientX,sy:e.clientY,moved:false};o.setPointerCapture(e.pointerId)};
   o.onpointermove=e=>{if(drop?.p!==e.pointerId)return;const tx=e.clientX-drop.sx,ty=e.clientY-drop.sy;if(Math.hypot(tx,ty)>6)drop.moved=true;if(drop.moved){o.style.transform='translate(-50%,-50%) translate('+tx+'px,'+ty+'px)';o.classList.add('held');}};
   const finish=(e,will)=>{if(drop?.p!==e.pointerId)return;const was=drop;drop=null;o.style.transform='';o.classList.remove('held');if(!will||!was.moved)return;const bin=$('c2-crate')?.getBoundingClientRect();if(bin&&e.clientX>=bin.left-28&&e.clientX<=bin.right+28&&e.clientY>=bin.top-27&&e.clientY<=bin.bottom+27)loot(index);else hint('拖到篮子上松手。也可以点橘子再点篮子。');};
   o.onpointerup=e=>finish(e,true);o.onpointercancel=e=>finish(e,false);return o;}
  function render(){const wrap=$('chapter-two-layer');wrap.replaceChildren();wrap.hidden=S().room!=='ch2Store';if(wrap.hidden)return;
   if(S().node==='twoGather'){const bin=b('篮子　'+c().found.length+'/3',()=>{if(selected>=0)loot(selected);else hint('先选一个橘子，或者直接拖过来。')},'c2-crate');bin.id='c2-crate';wrap.append(bin);for(const [i,[x,y]] of [[27,74],[65,67],[82,81]].entries())if(!c().found.includes(i))wrap.append(orange(i,x,y));return;}
   if(c().cleared&&!vn.has(S().node)){for(const [k,label,x,y] of [['twoShelf','货架',23,45],['twoCounter','收银台',73,53],['twoJobs','词汇兼职板',44,29],['twoBasket','购物篮',23,79],['twoExit','出门',84,79]]){const bt=b(label,map[k],'spot');bt.style.setProperty('--x',x+'%');bt.style.setProperty('--y',y+'%');wrap.append(bt)}}}
  return {start,render,actions,chapterList,phone,act:id=>map[id]?.(),firstPayment:()=>c().paid}
 }
};
})();
