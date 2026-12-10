"use strict";
(() => {
const D=window.TOKYO;
const blank=()=>({found:false,help:'',ending:'',last:'',ball:0,fists:0,seen:[]});
const valid=['coco','breakfast','rain','shop','quiet'];
function clean(x){const o=blank();if(!x||typeof x!=='object')return o;
 o.found=x.found===true;o.help=['lamp','coco'].includes(x.help)?x.help:'';o.ending=['stay','later'].includes(x.ending)?x.ending:'';o.last=valid.includes(x.last)?x.last:'';
 for(const k of ['ball','fists'])if(Number.isInteger(x[k]))o[k]=Math.max(0,Math.min(999,x[k]));
 if(Array.isArray(x.seen))o.seen=[...new Set(x.seen.filter(k=>valid.includes(k)))];
 return o}
const lines={
 lifeAsk:['电次','哎，你灯先别关。你看见一把钥匙没？上头缠着蓝胶带。'],
 lifeWhy:['小云','你刚才趴地上半天，我还以为你在陪可可。怎么不早说？'],
 lifeClue:['电次','我就是不想第一回来你家，净给你找事。……估计刚才坐地上的时候滑出去了。'],
 lifeSearch:['旁白','电次把裤子口袋翻了个底朝天。找找台灯旁边，或者看看可可会往哪儿跑。'],
 lifeFoundLamp:['电次','在这儿！卡在地毯边上。你别动，我把灯给你转回去。你刚才是朝着窗户照的，对吧？'],
 lifeFoundCoco:['电次','她刚才一直盯我鞋看，我还以为嫌我臭。可可，你比我聪明。别跟别人说。'],
 lifeAfter:['电次','找是找到了。可我刚坐下十分钟，你不会现在就赶我走吧？'],
 lifeStay:['电次','那我再坐会儿。你不用找话说，我就坐这儿。……地毯借我一半就行。'],
 lifeLater:['电次','行，下次我来之前先发消息。不是客套，你说几点我就几点到。早到了也在楼下等。'],
 lifeCocoFeed:['电次','我听见你拆袋子了。可可刚才看都没看我，一听见那声，屁股还在地上，脑袋已经转过去了。'],
 lifeCocoBall:['电次','你发现没？她把球推回来，还故意不推到手边。就差一点，非得我自己往前挪。'],
 lifeCocoQuiet:['电次','我想跟她打招呼来着。她脚抖了一下，我还以为醒了，结果就是翻了个面。等她醒了再玩吧。'],
 lifeCocoPlay:['电次','球给我，我这次贴着地毯滚。上回弹到桌腿，可可先看我一眼才去捡，怪丢人的。'],
 lifeCocoWait:['电次','行。刚才她下巴搁这儿了。我手都麻了，也不好意思抽出来。'],
 lifeBreakfast:['电次','那天早饭我其实排练过。袋子递给你，讲两句好听的，然后潇洒走人。结果你记住的估计全是橘子。'],
 lifeBreakfastA:['电次','你真记得我挑大的啊？我还捏了好几个呢。下回我带俩结实袋子，套着用。'],
 lifeBreakfastB:['电次','那敢情好，下次我不用在楼下排练十分钟。你想吃啥直接说，我负责不往地上掉。'],
 lifeRain:['电次','还记得咱俩第一次撑那把伞吗？我以为伞一直在你那边，回去一摸，原来湿的是你那边的袖子。'],
 lifeRainA:['电次','行，下次听你的。谁那边在滴水谁喊，我绝不装听不见。'],
 lifeRainB:['电次','两把也行。走慢点呗，不然我隔着两把伞跟你讲话，喊得整条街都听得见。'],
 lifeShop:['电次','你真在那家店领到工钱了？我看你在收银台，店员说那么快，你还敢再问一遍。换我早假装听懂了。'],
 lifeShopA:['电次','再说一遍……「もう一度お願いします」。学会了。下次我要是没听懂，你先别替我说，让我试试。'],
 lifeQuietStay:['电次','你不是说让我多坐会儿吗？我就没挪地方。怎么，想把地毯的租金收回去啊？'],
 lifeQuietLater:['电次','我记着呢，下次来先发消息。问你件事：早到五分钟，在楼下数到三百算不算守约？'],
 lifeQuiet:['电次','你忙你的，我不找话了。等可可睡着，我再试试能不能悄悄把这条腿伸直。']
};
Object.assign(D.nodes,lines);
D.words.mouichido=['もう一度お願いします','もういちどおねがいします','mō ichido onegai shimasu','请再说一遍'];
const vn=new Set(Object.keys(lines).filter(k=>k!=='lifeSearch'));
function create({S,say,quiet,put,learn,play,find,invite,fx}){
 const state=()=>S().guest;
 const readTopic=k=>{const g=state();if(!g.seen.includes(k))g.seen.push(k);g.last=k;put()};
 function choose(k){const s=S(),g=state();readTopic(k);
  const node={coco:g.ball?'lifeCocoBall':s.flags.fed?'lifeCocoFeed':'lifeCocoQuiet',breakfast:'lifeBreakfast',rain:'lifeRain',shop:'lifeShop',quiet:g.ending==='stay'?'lifeQuietStay':g.ending==='later'?'lifeQuietLater':'lifeQuiet'}[k];say(node)}
 function topics(){const s=S(),g=state();
  return [['coco','说说可可'],...(s.c2.done?[['breakfast','聊聊那袋橘子']]:[]),...(Object.keys(s.c2.worked).length?[['shop','说起在店里打工']]:[]),...(s.flags.shared?[['rain','想起那把伞']]:[]),['quiet','安静坐一会儿']]
   .sort(([a],[b])=>Number(g.seen.includes(a))-Number(g.seen.includes(b))).map(([k,label])=>[label,()=>choose(k)])}
 function enter(){const g=state();if(!g.found){say(g.help?'lifeSearch':'lifeAsk');return}if(!g.ending){say('lifeAfter');return}const next=topics().filter(([label])=>label!=='安静坐一会儿');
  if(g.seen.length){say('lifeQuiet');return}
  if(next.length)next[0][1]();else choose('quiet')}
 function search(method){const g=state();if(g.found||!g.help)return false;g.found=true;put();find(method);say(method==='lamp'?'lifeFoundLamp':'lifeFoundCoco');return true}
 function choiceEnding(k){state().ending=k;put();fx('happy');say(k==='stay'?'lifeStay':'lifeLater')}
 const more=()=>[['聊点别的',()=>say('lifeQuiet')],['回到房间',quiet]];
 const go=(label,n)=>[label,()=>say(n)];
 function actions(n){
  switch(n){
   case 'lifeAsk':return [go('你怎么不早说？','lifeWhy'),['先看看地上',()=>{state().help='lamp';say('lifeSearch')}]];
   case 'lifeWhy':return [go('听他说完','lifeClue')];
   case 'lifeClue':return [['一起找',()=>{state().help='lamp';say('lifeSearch')}]];
   case 'lifeSearch':return [['在台灯旁找找',()=>search('lamp')],['跟着可可找',()=>search('coco')],['等会儿再找',quiet]];
   case 'lifeFoundLamp':case 'lifeFoundCoco':return [go('把钥匙还给他','lifeAfter')];
   case 'lifeAfter':return [['再坐会儿吧',()=>choiceEnding('stay')],['下次来前发消息',()=>choiceEnding('later')]];
   case 'lifeCocoFeed':case 'lifeCocoBall':case 'lifeCocoQuiet':return [go('要不你陪她玩一会','lifeCocoPlay'),go('等她自己过来','lifeCocoWait'),...more()];
   case 'lifeCocoPlay':return [['把球递给他',play],...more()];
   case 'lifeBreakfast':return [go('我记得你挑的都是大的','lifeBreakfastA'),go('我喜欢坐台阶上吃那一段','lifeBreakfastB'),...more()];
   case 'lifeRain':return [go('下次我来撑','lifeRainA'),go('下次带两把','lifeRainB'),...more()];
   case 'lifeShop':return [['教他「请再说一遍」',()=>{learn('mouichido',false);say('lifeShopA')}],...more()];
   case 'lifeStay':case 'lifeLater':case 'lifeQuiet':case 'lifeQuietStay':case 'lifeQuietLater':return [...topics().filter(([label])=>n!=='lifeQuietStay'&&n!=='lifeQuietLater'||label!=='安静坐一会儿'),['回到房间',quiet]];
   default:return more();
  }
 }
 return {enter,actions,topics,search,invite};
}
window.DenjiLife={blank,clean,create,vn};
})();
