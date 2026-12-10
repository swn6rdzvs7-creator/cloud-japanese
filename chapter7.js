"use strict";
(() => {
const D=window.TOKYO,T=window.TokyoTide;
const rooms={c7Shore:{name:'千叶海岸 · 雨后的步道',clock:'16:22'},c7Shop:{name:'千叶海岸 · 海边照相馆',clock:'16:42'},c7Train:{name:'回程 · 海边列车',clock:'17:18'}};
const words={
 c7Sea:['海','うみ','umi','海'],
 c7Take:['写真を撮ります。','しゃしんをとります。','shashin o torimasu','拍照（还没拍，或平时拍）'],
 c7Took:['写真を撮りました。','しゃしんをとりました。','shashin o torimashita','拍了照片'],
 c7See:['海を見ます。','うみをみます。','umi o mimasu','看海（还没看，或平时看）'],
 c7Saw:['海を見ました。','うみをみました。','umi o mimashita','看了海'],
 c7Went:['海へ行きました。','うみへいきました。','umi e ikimashita','去了海边']
};
Object.assign(D.words,words);
Object.assign(D.nodes,{
 c7Start:['旁白','夏日祭那晚，毕姆把烟花拍成了一道白线。今天他把一张旧照片翻到背面：「看，这个角落还有好多年以前的日期。拍照片的人后来回来过吗？」'],
 c7Shore:['旁白','雨停了，护栏上还挂着一排水珠。旧相片里的矮窗就在不远处，窗下是一家照相馆。毕姆习惯性往前蹿了两步，这次却回头等你。'],
 c7Shop:['旁白','门铃响了一声。店主正把窗边的照片一张张收起来。她把两张没有署名的照片放到光下：同一扇窗，第一张空着，第二张有人在里面朝街上挥手。'],
 c7Secret:['毕姆','店主说，第一张是她自己拍的，第二张她请朋友帮忙。原来她一直住在这里，只是那时候不敢站进照片。……那我今天肯站过来，也该记一笔吧？'],
 c7Ride:['旁白','列车沿着海走。毕姆把店主给的明信片捏在指尖，没再把相机举起来。他问：「如果今天只能留下一句话，你会写哪句？」'],
 c7End:['旁白','列车驶过照相馆时，玻璃上已经看不见海了。毕姆却还记得它的颜色。你把这一路留在了手帐里。']
});
D.props.c7Shore=[['c7Tide','下到潮池探索',24,68],['c7Rail','靠栏杆看海',24,46],['c7Camera','打开相机',74,66],['c7Shop','走进照相馆',77,85]];
D.props.c7Shop=[['c7Glass','翻看柜台上的照片',26,58],['c7Shore','回海边步道',17,84],['c7Train','去坐回程列车',82,84]];
D.props.c7Train=[['c7Exit','试着听方向找出口',74,45],['c7Caption','给今天写一句话',74,65],['c7Window','透过车窗看海',23,43],['c7Shore','回顾海边场景',20,82]];
const vn=new Set(['c7Secret']);
const blank=()=>({entered:false,looked:false,clue:false,done:false,caption:'',framed:'',runs:0,best:0,tide:T.blank()});
function clean(x){
 const c=blank();c.tide=T.clean(x?.tide);
 for(const k of ['entered','looked','clue','done'])c[k]=x?.[k]===true;
 if(['c7Took','c7Saw','c7Went'].includes(x?.caption))c.caption=x.caption;
 if(['seaDiary','seaDiaryBeam'].includes(x?.framed))c.framed=x.framed;
 for(const [k,max] of [['runs',9999],['best',3]])if(Number.isInteger(x?.[k]))c[k]=Math.min(max,Math.max(0,x[k]));
 return c;
}
const decks=[
 [['c7Saw','已经看完海了。你会怎么说？',['c7See','c7Saw','c7Take'],'見ました，表示已经看过。'],
 ['c7Took','照片已经拍好并存进相册。哪句话能当照片的说明？',['c7Went','c7Take','c7Took'],'撮りました，表示已经拍好了。'],
 ['c7Went','朋友写「海へ行きました。」他做了什么？',['打算去看海','去了海边','拍了照片'],'行きました 是“去了”；这里的「へ」读 e。']],
 [['c7Took','听一句日语，再选意思。',['拍了照片','看了海','现在要去拍照'],'撮りました 是“拍了”。',true],
 ['c7Take','还没有按下快门。用哪一句说明你接下来要拍照？',['c7Took','c7See','c7Take'],'拍照还没发生，用撮ります。'],
 ['c7Saw','朋友已经看过海了，但没有拍照。哪句话符合？',['c7Took','c7Saw','c7See'],'見ました 是“看了”。']]
];
function create({chapter8,S,el,b,show,close,put,say,room,learn,hint,audio,review,pronounce,take,photo,phone}){
 const s=()=>S().c7, f=()=>S().photos;
 const record=k=>{if(!S().review[k])learn(k,false)};
 const go=dest=>room(dest,({c7Shore:s().looked?'c7Shore':'c7Start',c7Shop:'c7Shop',c7Train:s().done?'c7End':'c7Ride'})[dest],'step');
 const tide=T.create({S,el,b,show,close,put,audio,review,pronounce,learn,hint,back:()=>go('c7Shore'),toShop:()=>go('c7Shop'),toStation:()=>go('c7Train')});
 const home=()=>room('home',S().flags.end?'end':'start','door');
 function visit(){if(!S().c6.done){hint('先看完第六章最后一朵烟花，再来海边。');return;}s().entered=true;go(s().done&&s().tide.complete?'c7Train':'c7Shore');}
 function word(p,k){const w=words[k],section=el('section',null,'sea-word');section.append(el('strong',w[0]),el('small',w[1]+' · '+w[2]),el('p',w[3]));if(audio.hasVoice(w[0]))section.append(b(audio.voiceLabel(w[0]),()=>pronounce(w[0],section)));p.append(section);record(k);}
 function lesson(kind='see'){
  const taking=kind==='take';
  if(!taking)s().looked=true;
  say(S().room==='c7Shore'?'c7Shore':S().node);
  show(taking?'快门前后，怎么说？':'海边小课 · 已经发生的事',p=>{
   p.append(el('p','先看句尾。「～ます」可以说接下来或平时做的事；已经做过，就换成「～ました」。','sea-note'));
   if(!taking)word(p,'c7Sea');
   const row=el('div',null,'sea-pair');p.append(row);
   word(row,taking?'c7Take':'c7See');word(row,taking?'c7Took':'c7Saw');
   p.append(el('p','句里的「を」读 o，用来标记你拍的、看的东西。','caption'));
   p.append(taking?b('现在拿相机试试',camera):b('拿相机去试试另一组',()=>lesson('take')),b('回到场景',close));
  });
 }
 function camera(){
  s().looked=true;record('c7Take');say('c7Shore');
  take('seaside',{onTake:id=>{s().framed=id;record('c7Took');put();show('照片存好了',p=>{word(p,'c7Took');p.append(b('再看看海边',close),b('去照相馆看看',()=>go('c7Shop')));});}});
 }
 function inspect(){
  show('窗下的两个日期',p=>{
   p.append(el('p',s().tide.complete?'店主把你和毕姆找回的照片晾平，拿来另一张：「是同一个地方。你们看，哪里变了？」':'店主用一张蓝车票压住两张照片。先读日期下面那行字，再决定翻哪张。','sea-note'));
   const row=el('div',null,'sea-pair');
   for(const [year,k,detail] of [['十年前','c7Saw','你翻过来，还是同一扇窗。那时候窗前没有人。'],['今年','c7Took','你翻过来，看见店主站进了自己从前只肯隔着玻璃拍的风景。']]){
    const card=el('div',null,'sea-print');card.append(el('small',year),el('strong',words[k][0]),b('翻看'+year+'的相片',()=>{
     show('照片背面的故事',q=>{
      const print=el('img',null,'sea-window');print.src='./art/chapter7-print-'+(k==='c7Saw'?0:1)+'.webp';print.alt=k==='c7Saw'?'海边照相馆的旧窗，没有人':'照相馆主人在窗内挥手';
      q.append(print);word(q,k);q.append(el('p',detail),b('看看另一张',inspect),b('问毕姆发现了什么',()=>{s().clue=true;close();say('c7Secret');}));
     });
    }));row.append(card);
   }
   p.append(row,b('先放回去',close));
  });
 }
 function caption(){
  show('回程手帐 · 给今天留句话',p=>{
   const slots=['seaDiary','seaDiaryBeam'].filter(id=>f()[id]);
   p.append(el('p',slots.length?'选今天实际拍的一张，再挑一句配文。也可以只写文字。':'没拍照也没关系，可以只写一句。','sea-note'));
   let selected=slots.includes(s().framed)?s().framed:'';
   const picks=[];
   function add(id){
    const card=b(id?window.TokyoScenePhoto.catalog[id].title:'只写文字，不附照片',()=>{selected=id;update();});
    if(id){const img=photo(el,id,f()[id]).where;img.querySelector('img.sp-back').alt='';card.prepend(img);}
    picks.push([id,card]);p.append(card);
   }
   function update(){for(const [id,card] of picks)card.setAttribute('aria-pressed',String(id===selected));}
   slots.forEach(add);add('');update();
   for(const k of slots.length?['c7Took','c7Saw','c7Went']:['c7Saw','c7Went']){
    const w=words[k];p.append(b(w[0]+'　'+w[3],()=>finish(k,selected)));
   }
   p.append(b('先不写，直接结束',()=>finish('','')));
  });
 }
 function finish(k,id){
  s().caption=k;s().framed=id;s().done=true;if(k)record(k);close();say('c7End');audio.fx('happy');
 }
 function recap(){
  show('海边回程 · 手帐页',p=>{
   const wrap=el('div',null,'sea-recap');p.append(wrap);
   const {caption:k,framed:id,clue}=s();
   if(id&&f()[id])wrap.append(photo(el,id,f()[id]).where);
   if(k)word(wrap,k);else wrap.append(el('p','你没选配文。以后再回海边，也可以补写。'));
   if(s().tide.complete)wrap.append(el('p','潮池手记：你带回了那张湿掉的照片。'+(s().tide.partner==='shore'?'毕姆在岸上帮你找蓝绳。':'毕姆和你一起找到了旧木桩。')));
   if(clue)wrap.append(el('p','照片背后的秘密：这两张都是店主的照片。刚搬来时，她站在窗外拍海；今年她请朋友帮忙，终于也站进了照片里。'));
   p.append(b('改改配文',caption),b('回到场景',close));
  });
 }
 function quiz(){
  const deck=decks[s().runs%decks.length];let at=0,score=0;
  function draw(){
   if(at===deck.length){s().runs++;s().best=Math.max(s().best,score);put();show('回顾完成',p=>p.append(el('p',score+' / 3 · 答错的句子已排进手帐复习。'),b('换题再练一组',quiz),b('回到旅程',close)));return;}
   const [target,prompt,opts,why,listening]=deck[at],w=words[target],canHear=listening&&audio.hasVoice(w[0]);
   let answered=false;
   show('海边复习 · '+(at+1)+' / '+deck.length,p=>{
    p.append(el('p',listening&&!canHear?'读「'+w[0]+'」，选对应的中文。':prompt));
    if(canHear)p.append(b('听录音（不显示原句）',()=>pronounce(w[0],p)),b('切换为阅读题',()=>{const q=p.querySelector('p');q.textContent='读「'+w[0]+'」，选对应的中文。';}));
    for(const option of opts)p.append(b(words[option]?.[0]||option,()=>{
     if(answered)return;answered=true;
     const answer=listening?'拍了照片':target==='c7Went'?'去了海边':target;const pass=option===answer;if(pass)score++;
     record(target);review(target,pass);
     show(pass?'对啦':'这句下次再练',q=>{word(q,target);q.append(el('p',why),b(at===2?'查看结果':'下一题',()=>{at++;draw();}));});
    }));
    p.append(b('先回旅程',close));
   });
  }
  draw();
 }
 function talk(){
  const from=S().room;
  show('和毕姆聊聊',p=>{
   const lines=from==='c7Train'?['你在看什么？','我在想，如果只记得照片里发生的事，那没拍到的，就该我们自己记了。','把海边那句日语说给他听','那我记住今天是你先说的。']:
    from==='c7Shop'?['你为什么想找这张照片？','夏祭拍糊那张你没嫌弃。今天我想找一张也没人舍得丢的。','告诉他糊掉的那张也有意思','那我下次还拍。等等，下次我会先对上焦！']:
    ['你今天怎么会等我？','因为我答应了嘛。其实刚才快走到栏杆了，等你的时候倒先看见一只小螃蟹。','请他留在镜头里','我就站着不动！海风吹过来也不动。'];
   p.append(b(lines[0],()=>{p.replaceChildren(el('p',lines[1]),b(lines[2],()=>p.replaceChildren(el('p',lines[3]),b('回到场景',close))));}));
   if(from==='c7Shore')p.append(b('拍一张海边照片',camera));if(from==='c7Train')p.append(b('打开 KakaoTalk',()=>{close();phone();}));p.append(b('先不聊',close));
  });
 }
 const actions=node=>({
  c7Start:[['下到潮池找照片',tide.entry],['去栏杆边看海',()=>lesson()],['去照相馆',()=>go('c7Shop')]],
  c7Shore:[['下到潮池找照片',tide.entry],['看海 · 学「見ました」',()=>lesson()],['先学拍照怎么说',()=>lesson('take')],['打开相机',camera],['去照相馆',()=>go('c7Shop')]],
  c7Shop:[['看看两张旧照片',inspect],['找毕姆聊聊',talk],['回海边拍照',()=>go('c7Shore')],['不看照片，直接坐回程车',()=>go('c7Train')]],
  c7Secret:[['把两张照片放回窗下',()=>go('c7Train')],['再逛一会儿',()=>say('c7Shop')]],
  c7Ride:[['在车站听方向找出口',tide.station],['给今天留句话',caption],['复习今天的日语',quiz],['回海边补拍',()=>go('c7Shore')]],
  c7End:[['第八章 · 去校园看招新',chapter8],['在车站听方向找出口',tide.station],['打开刚写的手帐',recap],['做一组海边复习',quiz],['发张照片给毕姆',phone],['继续逛海边',()=>go('c7Shore')],['回公寓',home]]
 })[node]||[];
 function act(id){({c7Tide:tide.entry,c7Exit:tide.station,c7Rail:()=>lesson(),c7Window:()=>lesson(),c7Camera:camera,c7Shop:()=>go('c7Shop'),c7Shore:()=>go('c7Shore'),c7Glass:inspect,c7Train:()=>go('c7Train'),c7Caption:caption})[id]?.();}
 return {visit,actions,act,talk,lesson,quiz,recap,tideJournal:tide.journal};
}
window.TokyoChapter7={rooms,vn,blank,clean,create};
})();
