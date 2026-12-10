"use strict";
(() => {
const profiles={
 beam:{name:'毕姆',portrait:'beam.webp'},
 asuka:{name:'惣流·明日香',portrait:'asuka.webp'},
 denji:{name:'电次',portrait:'denji.webp'},
 mio:{name:'澪',portrait:'mio.webp'}
};
// Contact points are measured on the artwork (0–1), before responsive cover cropping.
const ground=(x,y,ay=.6,ax=.5,zoom=1,ox=.5)=>({x,y,width:1440,height:960,ax,ay,zoom,ox});
const other={
 street:{ground:ground(.38,.82,.63),photo:'rain',who:'denji',topics:[
  ['说说这场雨','这雨砸在透明伞上还挺热闹。你站过来点，别让肩膀白淋。','说伞有一半给他','好啊，那你拿稳一点。我上次拿伞，把水全倒自己鞋上了。'],
  ['问他在等什么','我说是在等雨停，你信不信？……也在等你啦。','提议在屋檐下多站一会儿','成。反正屋檐不收钱。']
 ]},
 ch2Lane:{ground:ground(.54,.86,.64),photo:'lane',who:'denji',topics:[
  ['早餐想吃什么','给我挑？那我一定挑最大那个。……不好意思，你是说一起吃啊。','提议一人挑一个','那你先挑。我要是跟你挑一样的，也不算学你。'],
  ['问他店里的橘子','谁知道底下有个洞啊。那一地橘子滚得比我还快。','说下次一起托住袋底','好，下次你喊一二三，我保证不先松手。']
 ]},
 ch2Store:{ground:ground(.50,.87,.62),photo:'store',who:'denji',topics:[
  ['说说购物篮','拿篮子拿篮子。我刚才自信地用胳膊夹，差点连人带包装倒进冷柜。','把空篮子递过去','我来拎。你慢慢看后面的日语，没人催你。'],
  ['问他刚才那一单','我记住「袋」了。下回我付钱，你就在旁边看我有没有说错。','说答错也没关系','行啊，不过你要是笑得最大声，我也要笑回来。']
 ]},
 c3Station:{ground:ground(.543,.88,.56),photo:'rail',who:'denji',topics:[
  ['一起确认哪边是终点','我以前看到地名对得上就想上车。你刚刚说了什么来着？哦，要先看「行き」。','让他帮忙看站牌另一边','那你读方向，我找号码。咱俩这回应该能凑成一个靠谱的。'],
  ['等车时聊两句','比起来得及却坐反，我宁可在这儿多站一会儿。你饿不饿？','说先看车什么时候来','行。等到了海边，吃东西就不怕错过车了。']
 ]},
 c3Train:{ground:ground(.48,.923,1),pose:'seat',photo:'train',who:'denji',topics:[
  ['看看他在看什么','我在看窗户里反出来的站名，结果越看越不对。还是抬头看屏幕吧。','叫他一起留意「次は」','收到。你看字，我听广播。'],
  ['说海快到了','真的？我先把包拿起来。……别看我，我又没说现在要下。','让他到站再站起来','行行行，我坐着。看到门开我再动。']
 ]},
 c3Bay:{ground:ground(.48,.90,.60),photo:'bay',who:'denji',topics:[
  ['一起看海','路上我还以为只有海看着蓝，原来风吹起来颜色都不一样。','说喜欢这一刻','那就再站一会儿。回程的车又不是只有一班。'],
  ['问那张冬天的明信片','冬天会亮灯吗？那到时候轮到你带路，我少发表一点意见。','问能不能一点意见都没有','那不行。饿了我得说。']
 ]},
 c4Cafe:{ground:ground(.51,.935,1),photo:'cafe',who:'mio',topics:[
  ['问她忙起来在想什么','我先记杯子，再记喝什么。杯子错了，递到客人手里才发现就麻烦多了。','说今天差点送错','谁没送错过呢。你停下来核对那一下，比做得快重要。'],
  ['聊聊她的咖啡店','门漆是我自己挑的。阴天蓝得发灰，太阳一照才好看。你要拍的话，下班再拍也行。','说雨天也喜欢这个颜色','那你来的日子还挺巧。晴天的人反倒看不到这个颜色。']
 ]}
};
const asukaTopics=[
 ['聊聊风把地图吹跑那次','你还记着啊？我本来都快追上了，谁知道它又翻了个面。','说下次帮她按住地图','那你拿左边，我拿右边。先说好，不是因为我一个人拿不住。'],
 ['问她喜欢公园哪里','人少的地方。我不想为了拍一张照片，在桥上挤来挤去。','提议在树边多坐一会儿','好吧。反正我还没看够，也不是在迁就你。'],
 ['聊聊刚才的照片','你拍之前还有点犹豫，按下去倒挺果断的。别因为觉得下一张更好，就马上把这张删了。','说自己想把它留下来','那说好了。下次我们都拿出来，看是谁记错了那天的颜色。']
];
const parkGround={entry:ground(.40,.86,.52),bench:ground(.455,.79,.54,.30,1.10,.29),bridge:ground(.715,.85,.53,.84,1.13,.82)};
function clean(raw){
 const out={};
 for(const [k,n] of Object.entries(raw||{}))if(/^(asuka|mio|denji)-(street|ch2Lane|ch2Store|c3Station|c3Train|c3Bay|c4Cafe|park)-[0-2]$/.test(k)&&Number.isInteger(n))out[k]=Math.max(0,Math.min(9,n));
 return out;
}
function create({S,el,b,show,close,put,stage,photo,parkMeet,parkCamera,festivalTalk,seasideTalk,stageDenji}){
 const layer=document.getElementById('scene-friends'),scenery=document.getElementById('scenery');let current=null,button=null;
 function slot(){
  const s=S();
  if(s.room==='c5Park'){
   const c=s.c5,where=c.scout||c.spotted||'entry';
   if(!c.met&&s.node==='c5Start')return {who:'asuka',ground:parkGround.entry,scene:'park',first:true};
   if(!c.arrived&&!c.spotted&&!c.done)return null;
   return {who:'asuka',ground:parkGround[where]||parkGround.entry,photo:'park',scene:'park',topics:c.photo?asukaTopics:asukaTopics.slice(0,2)};
  }
  const sea={c7Shore:ground(.51,.91,.64),c7Shop:ground(.51,.95,.78),c7Train:ground(.51,.89,.58)};
  if(sea[s.room])return {who:'beam',ground:sea[s.room],scene:s.room};
  if(s.room.startsWith('c6')){
   const anchors={c6Lane:ground(.43,.90,.62),c6Fish:ground(.52,.93,.64),c6Shrine:ground(.52,.90,.58),c6River:ground(.40,.91,.58)};
   return s.c6.met&&anchors[s.room]?{who:'beam',ground:anchors[s.room],scene:s.room}:null;
  }
  const o=other[s.room];if(!o)return null;
  return {...o,scene:s.room,first:s.room==='street'&&!s.flags.denji};
 }
 // Project authored floor contact from the cover image, not a fixed screen coordinate.
 function place(n){
  const g=n?.ground;
  if(!g){scenery.style.removeProperty('background-position');return;}
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!w||!h)return;
  const ay=w/h>=1.5?1:g.ay;
  scenery.style.backgroundPosition=(g.ax*100)+'% '+(ay*100)+'%';
  if(!button)return;
  const scale=Math.max(w/g.width,h/g.height),ox=w*g.ox,oy=h*.55;
  const x=ox+((w-g.width*scale)*g.ax+g.x*g.width*scale-ox)*g.zoom;
  const y=oy+((h-g.height*scale)*ay+g.y*g.height*scale-oy)*g.zoom;
  button.style.setProperty('--friend-x',x+'px');
  button.style.setProperty('--friend-y',y+'px');
 }
 new ResizeObserver(()=>place(current)).observe(stage);
 function paint(fullVN){
  const n=slot();current=n;
  if(!n||fullVN){layer.hidden=true;button=null;layer.replaceChildren();place(n);return;}
  layer.hidden=false;
  if(!button||button.dataset.person!==n.who||button.dataset.pose!==(n.pose||'stand')){
   button=b('',()=>{if(current)open(current)},'sf-person');button.dataset.person=n.who;button.dataset.pose=n.pose||'stand';
   const sprite=el('img');sprite.alt='';sprite.src=n.pose==='seat'?'./art/denji-sit.webp':'./art/'+n.who+'-field.webp';sprite.draggable=false;
   button.append(el('i',null,'sf-shadow'),sprite,el('span',profiles[n.who].name,'sf-name'));
   layer.replaceChildren(button);
  }
  button.setAttribute('aria-label','和'+profiles[n.who].name+'互动');
  place(n);
 }
 function retained(n){return n.scene==='park'?S().room==='c5Park':S().room===n.scene;}
 function open(n){
  if(!retained(n))return;
  if(n.who==='beam'){(n.scene.startsWith('c7')?seasideTalk:festivalTalk)();return;}
  if(n.first){if(n.who==='asuka')parkMeet();else stageDenji();return;}
  const who=profiles[n.who];
  show('和'+who.name+'聊聊',p=>{
   const wrap=el('div',null,'sf-chat');
   const meta=el('div',null,'sf-heading');const a=el('img');a.alt='';a.src='./art/'+who.portrait;meta.append(a,el('strong',who.name));wrap.append(meta);
   const body=el('div',null,'sf-topics');
   function list(){
    body.replaceChildren(el('p','想聊什么？','caption'));
    n.topics.forEach(([title,line,reply,answer],i)=>{
     const id=n.who+'-'+n.scene+'-'+i,seen=S().sceneTalk[id]||0;
     body.append(b(title+(seen?' · 聊过':''),()=>{
      body.replaceChildren(el('p',seen>1?'你刚开口，对方就猜到你又想问这件事了。':'','caption'),el('p',line,'sf-line'));
      body.append(b(reply,()=>{
       S().sceneTalk[id]=Math.min(9,seen+1);put();
       body.replaceChildren(el('p',reply+'。','sf-player'),el('p',answer,'sf-line'),b('聊点别的',list),b('结束闲聊，回到场景',close));
      }),b('聊点别的',list),b('结束闲聊，回到场景',close));
     }));
    });
    if(n.photo)body.append(b('拿相机拍照',()=>{close();if(n.photo==='park')parkCamera();else photo(n.photo);}));
    body.append(b('先不聊',close));
   }
   list();wrap.append(body);p.append(wrap);
  });
 }
 return {paint};
}
window.TokyoSceneFriends={clean,create};
})();
