"use strict";
(() => {
const D=window.TOKYO,key='c5Park',name='高円寺 · 樱花公园';
const words={
 sakura:['桜','さくら','sakura','樱花'],hanami:['花見','はなみ','hanami','赏花，春天常指赏樱'],
 koen:['公園','こうえん','kōen','公园'],hare:['晴れ','はれ','hare','晴天'],
 kaze:['風が強い','かぜがつよい','kaze ga tsuyoi','风很大'],kirei:['きれい','きれい','kirei','漂亮；干净'],
 shizuka:['静か','しずか','shizuka','安静'],suki:['好き','すき','suki','喜欢'],
 gozen:['午前','ごぜん','gozen','上午'],gogo:['午後','ごご','gogo','下午'],
 shashin:['写真','しゃしん','shashin','照片'],
 photoask:['写真を撮りませんか','しゃしんをとりませんか','shashin o torimasen ka','要不要一起拍照？']
};
Object.assign(D.words,words);
Object.assign(D.nodes,{
 c5Start:['旁白','周末的公园刚下过一阵小雨，石板缝里还有水。你在樱树下看见一个红发女孩，踮着脚去够被风卷走的地图。地图没够到，她先瞪了那阵风一眼。'],
 c5ScoutBench:['旁白','你走到树下长椅。靠背上落了几片樱花，隔着一排灌木，桥上的脚步声都轻了。你可以留在这里看看，也可以沿水边走去小桥。'],
 c5ScoutBridge:['旁白','你走上小桥，风从水面吹过来。桥栏外是一整片倒映在池边的樱花，从这里回看，长椅就在树荫底下。'],
 c5Meet:['惣流·明日香','喂，帮我拦一下那边！……谢了。别会错意，我不是找不到路，是这张地图画得太难看。'],
 c5Intro:['惣流·明日香','我叫惣流·明日香·兰格雷。你是小云？我刚刚听见你在念「さくら」。发音怎么样先不说，想看樱花倒挺有眼光。等你找到合适的地方，给我发消息。'],
 c5Plan:['旁白','她把号码存进你手机，踩着一小块没积水的石砖走远了。你决定先看看园内牌子，再用自己的话约她。'],
 c5Morning:['惣流·明日香','十点整。不错嘛，我还准备好说你迟到了。走，找个地方坐坐。桥上人多，我才不要排队拍同一张照片。'],
 c5Evening:['惣流·明日香','五点的光确实比较好看。你挑的？……行，算你厉害。风这么大，先把纸袋压好，别让它跟地图一样跑了。'],
 c5TogetherBench:['旁白','你们走到树下。明日香从你身边绕过去，用袖口拂掉椅背上的水珠，腾出一个干的地方。她没有急着坐，先抬头看了看树。'],
 c5TogetherBridge:['旁白','明日香和你一起走上小桥。她先站在风比较小的那一边，朝水面抬了抬下巴，示意你看那条亮起来的反光。'],
 c5Bench:['惣流·明日香','这个长椅可以。静かですね。你听，桥那边一会儿一声快门，这儿只剩树叶响。'],
 c5Bridge:['惣流·明日香','桥上风大，照片容易糊。不过水面那条光不错。你想拍就拍，我帮你按住相机带。'],
 c5Camera:['旁白','明日香把相机递回来：「拍水面也行。你要是想把我拍进去，我就往树下站一点。先说好，你自己取景。」'],
 c5Photo:['惣流·明日香','嗯，这张别删。不是说拍得多完美，是下次再来，可能就不是同一棵树、同一个样子了。'],
 c5Likes:['惣流·明日香','你喜欢的是樱花，还是这种安静的地方？……不用猜我喜欢哪个。我问的是你。'],
 c5Sakura:['惣流·明日香','「桜が好きです」。嗯，下次我知道往哪儿带你了。到时候我先选位置，你可别嫌我挑。'],
 c5Quiet:['惣流·明日香','「静かな場所が好きです」。好。下次我也找个安静的地方。先说好，安静可不代表不许我讲话。'],
 c5End:['旁白','相册里留着刚才的照片。明日香在地图角上写了「またね」。没写哪天，也没说去哪。只是下次，她打算先来找你。']
});
D.props[key]=[['blossomBoard','公园告示与天气',24,31],['blossomBench','去树下长椅',41,71],['blossomBridge','去小桥',79,58],['blossomHome','回公寓',88,84]];
const vn=new Set(['c5Meet','c5Intro','c5Morning','c5Evening','c5Bench','c5Bridge','c5Photo','c5Likes','c5Sakura','c5Quiet']);
const blank=()=>({entered:false,met:false,arrived:false,meeting:'',spotted:'',scout:'',photo:false,x:50,y:50,pref:'',done:false,boardSeen:false,book:[],quizBest:null,quizRuns:0});
function clean(o){
 const b=blank();if(!o||typeof o!=='object')return b;
 for(const k of ['entered','met','arrived','photo','done','boardSeen'])b[k]=o[k]===true;
 if(b.photo||b.done||o.spotted)b.arrived=true;
 if(['morning','evening'].includes(o.meeting))b.meeting=o.meeting;
 if(['bench','bridge'].includes(o.spotted))b.spotted=o.spotted;if(['bench','bridge'].includes(o.scout))b.scout=o.scout;
 if(['sakura','quiet'].includes(o.pref))b.pref=o.pref;
 for(const k of ['x','y'])if(Number.isFinite(o[k]))b[k]=Math.max(0,Math.min(100,Math.round(o[k])));
 if(Array.isArray(o.book))b.book=[...new Set(o.book.filter(k=>Object.hasOwn(words,k)))];
 if(Number.isInteger(o.quizBest))b.quizBest=Math.max(0,Math.min(3,o.quizBest));
 if(Number.isInteger(o.quizRuns))b.quizRuns=Math.max(0,Math.min(9999,o.quizRuns));
 return b;
}
const rounds=[
 [
  {ja:'午後三時に、公園で会いませんか？',prompt:'有人发来这条消息。几点见面？',opts:['下午三点','上午三点','下午五点'],correct:0,key:'gogo',why:'「午後」是下午，「三時」是三点。「に」标记具体时间。'},
  {ja:'風が強いです。',prompt:'没见过的公园牌子提醒了什么？',opts:['今天会下雨','风很大','这里很安静'],correct:1,key:'kaze',why:'「風（かぜ）」是风，「強い（つよい）」是强。'},
  {ja:'静か ___ 公園',prompt:'想说「安静的公园」，空格怎么填？',opts:['の','直接连，不用词','な'],correct:2,key:'shizuka',why:'「静か」修饰名词时加「な」：静かな公園。作句尾则说「静かです」。'}
 ],
 [
  {ja:'午前九時に、公園で会いませんか？',prompt:'对方约的是几点？',opts:['下午九点','上午九点','上午十点'],correct:1,key:'gozen',why:'「午前」是上午，「九時（くじ）」是九点。'},
  {ja:'晴れです。',prompt:'看天气这栏，今天是什么天气？',opts:['下雨','风大','晴天'],correct:2,key:'hare',why:'「晴れ（はれ）」是晴天。'},
  {ja:'きれい ___ 桜',prompt:'想说「漂亮的樱花」，空格怎么填？',opts:['な','の','什么也不用填'],correct:0,key:'kirei',why:'「きれい」虽然以「い」结尾，但修饰名词用「な」：きれいな桜。'}
 ]
];
function create({chapter6,take,S,el,b,show,close,put,say,room,learn,hint,audio,review,pronounce,phone}){
 const s=()=>S().c5;
 const note=(k)=>{if(!s().book.includes(k)){s().book.push(k);learn(k,false);put();}};
 function resumeNode(){const p=s();if(p.scout)return p.scout==='bench'?'c5ScoutBench':'c5ScoutBridge';return p.done?'c5End':p.pref?p.pref==='sakura'?'c5Sakura':'c5Quiet':p.photo?'c5Photo':p.spotted?p.spotted==='bench'?'c5TogetherBench':'c5TogetherBridge':!p.met?(p.entered?'c5Intro':'c5Start'):'c5Plan';}
 function visit(){
  if(!S().c4.done){hint('先去蓝门咖啡店，做完第一班再来。');return;}
  room(key,resumeNode(),'step');
 }
 function home(){room('home',S().flags.end?'end':'start');}
 function meet(){s().scout='';s().entered=true;put();say('c5Meet');}
 function contact(){s().met=true;put();say('c5Plan');}
 function appointment(){
  if(!s().meeting)return false;s().scout='';
  if(s().spotted||s().done){visit();return true;}
  s().arrived=true;put();
  room(key,s().meeting==='evening'?'c5Evening':'c5Morning','step');return true;
 }
 function openInvite(){if(!s().met){meet();return;}phone();}
 function lesson(word){
  show('樱花公园 · 告示与天气',p=>{
   const card=el('section',null,'sb-card');card.append(el('div','高円寺公園　｜　本日の案内','sb-kicker'),el('strong','枝を折らないでください。','sb-large'),el('p','赏樱时别折树枝，也别摘下树上的花。','sb-copy'));
   const refs=el('a','日本观光局 · 赏樱礼仪','sb-link');refs.href='https://www.japan.travel/en/sg/story/time-japans-favourite-spring-activity-hanami-manners-and-what-br/';refs.target='_blank';refs.rel='noopener';card.append(refs);if(s().meeting)card.append(el('p',s().meeting==='evening'?'午後五時 · 風が強いです。':'午前十時 · 晴れです。','sb-weather'));
   const choices=el('div',null,'sb-choices');
   for(const k of ['sakura','hanami','koen','hare','kaze','shizuka','kirei','suki','gozen','gogo','shashin','photoask'])choices.append(b(words[k][0],()=>lesson(k),'sb-chip'));card.append(choices);
   if(word&&Object.hasOwn(words,word)){s().boardSeen=true;note(word);put();const w=words[word];const brief=el('div',null,'sb-lesson');brief.append(el('strong',w[0],'sb-large'),el('p',w[1]+' · '+w[2]+' · '+w[3],'sb-copy'));
    const examples={sakura:'桜がきれいです。樱花很好看。',shizuka:'静かな公園：安静的公园。「静か」接名词要加「な」。',kirei:'きれいな桜：漂亮的樱花。它看起来以「い」结尾，但修饰名词还是用「な」。',suki:'桜が好きです。喜欢樱花。「が」前面放喜欢的东西。',gozen:'午前十時に：在上午十点。具体时间后用「に」。',gogo:'午後五時に：在下午五点。想约在公园，就说「公園で」。',photoask:'「～ませんか」可以用来发出邀请，不是在说「不拍」。'};
    if(examples[word])brief.append(el('p',examples[word],'sb-copy'));
    if(word==='hanami')brief.append(b('先听熟悉的「花（はな）」',()=>pronounce('花',brief),'sb-chip'));
    function listen(jp,label='听「'+jp+'」'){if(audio.hasVoice(jp))brief.append(b(label+(audio.voiceLabel(jp)==='听合成发音'?'（合成）':''),()=>pronounce(jp,brief),'sb-chip'));}
    listen(w[0]);
    const exampleAudio={sakura:'桜がきれいです。',kirei:'きれいな桜',shizuka:'静かな公園',suki:'桜が好きです。',gozen:'午前十時に、公園で会いましょう。',gogo:'午後五時に、公園で会いましょう。'};
    if(Object.hasOwn(exampleAudio,word)){const jp=exampleAudio[word];if(word==='gozen'||word==='gogo')brief.append(el('p',jp+'　'+(word==='gozen'?'上午十点在公园见吧。':'下午五点在公园见吧。'),'sb-copy'));listen(jp,'听例句');}
    card.append(brief);
   }
   p.append(card,b('合上告示',close));
  });
 }
 function spot(which){
  close();
  if(!s().met||!s().arrived||s().photo){
   s().scout=which;put();audio.fx('step');say(which==='bench'?'c5ScoutBench':'c5ScoutBridge');return;
  }
  s().arrived=true;s().scout='';note(which==='bench'?'shizuka':'kaze');s().spotted=which;put();audio.fx('step');say(which==='bench'?'c5TogetherBench':'c5TogetherBridge');
 }
 function camera(){
  const c=s();if(!c.arrived&&!c.photo)return;
  const where=c.scout||c.spotted;
  take('park',{x:where==='bench'?27:where==='bridge'?74:50,y:50,sunset:c.meeting==='evening',onTake:(id,shot)=>{
   if(!c.photo){c.photo=true;c.x=shot.x;c.y=shot.y;note('photoask');note('shashin');put();say('c5Photo');}
   else hint('这张也存进相册了。');
  }});
 }
 function preference(pref){if(!s().photo)return;s().pref=pref;note('suki');if(pref==='quiet')note('shizuka');else note('sakura');put();say(pref==='quiet'?'c5Quiet':'c5Sakura');}
 function finish(){if(!s().pref)return;s().scout='';s().done=true;put();audio.fx('happy');say('c5End');}
 function quiz(){
  const deck=rounds[s().quizRuns%2];let i=0,score=0;
  function draw(){
   if(i>=deck.length){s().quizRuns++;s().quizBest=Math.max(s().quizBest||0,score);put();
    show('赏樱后记 · '+score+'/3',p=>{p.append(el('p','最好成绩 '+s().quizBest+'/3。答错的词已经记进手帐。','sb-copy'),b('换一组再练',quiz),b('回看公园告示',()=>lesson()),b('先收起来',close));});return;}
   const row=deck[i];
   show('换个场景试一试 · '+(i+1)+'/3',p=>{
    p.append(el('strong',row.ja,'sb-large'),el('p',row.prompt,'sb-copy'));
    const order=[0,1,2].map((_,j)=>(j+i+s().quizRuns)%3);
    for(const j of order)p.append(b(row.opts[j],()=>{
     const pass=j===row.correct;if(pass)score++;learn(row.key,false);review(row.key,pass);
     show('第 '+(i+1)+' 题 · '+(pass?'答对了':'记下来再试'),q=>q.append(el('p',row.why,'sb-copy'),b(i===2?'查看结果':'下一题',()=>{i++;draw();})));
    }));
   });
  }
  draw();
 }
 function actions(node){
  const scoutActions=which=>[
   which==='bench'?['沿水边去小桥',()=>spot('bridge')]:['走到树下长椅',()=>spot('bench')],
   !s().met?['回入口，看看是谁在找地图',()=>{s().scout='';say(s().entered?'c5Intro':'c5Start')}]:
     s().done?['回到赏樱后记',()=>{s().scout='';say('c5End')}]:
     s().photo?['回去把照片给明日香',()=>{s().scout='';say(resumeNode())}]:
     ['打开 KakaoTalk 约明日香',openInvite],
   ['看看路边告示',()=>lesson()],['回公寓',home]
  ];
  return ({
   c5ScoutBench:scoutActions('bench'),c5ScoutBridge:scoutActions('bridge'),
   c5Start:[['帮她拦住地图',meet],['先读公园告示',()=>lesson()]],
   c5Meet:[['把地图递给她',()=>say('c5Intro')]],c5Intro:[['记下联系方式',contact]],
   c5Plan:[...(s().meeting?[['按约定去见明日香',appointment]]:[[(S().phone.asuka?.pending?.key==='asukaMorning'||S().phone.asuka?.pending?.key==='asukaEvening')?'查看明日香是否回信':'用 KakaoTalk 约明日香',openInvite]]),['先看告示和日语提示',()=>lesson()],['先回公寓',home]],
   c5Morning:[['往安静的长椅走',()=>spot('bench')],['去小桥看看',()=>spot('bridge')]],
   c5Evening:[['去长椅旁挡风',()=>spot('bench')],['去小桥看看光',()=>spot('bridge')]],
   c5TogetherBench:[['问她觉得这里怎么样',()=>say('c5Bench')],['拿起相机',()=>say('c5Camera')],['沿水边去小桥',()=>spot('bridge')]],
   c5TogetherBridge:[['问她在看什么',()=>say('c5Bridge')],['拿起相机',()=>say('c5Camera')],['走到树下长椅',()=>spot('bench')]],
   c5Bench:[['问她要不要拍照',()=>say('c5Camera')]],c5Bridge:[['把相机扶稳',()=>say('c5Camera')]],
   c5Camera:[['打开取景框',camera]],c5Photo:[['把照片给她看看',()=>say('c5Likes')]],
   c5Likes:[['桜が好きです。｜我喜欢樱花',()=>preference('sakura')],['静かな場所が好きです。｜我喜欢安静的地方',()=>preference('quiet')]],
   c5Sakura:[['和她约定下次再见',finish]],c5Quiet:[['和她约定下次再见',finish]],
   c5End:[['第六章 · 去夏日祭',chapter6],['在公园拍张照',camera],['做三题赏樱复习',quiz],['打开 KakaoTalk 找明日香',openInvite],['再看看公园告示',()=>lesson()],['回公寓',home]]
  })[node]||[];
 }
 return {visit,appointment,meet,camera,actions,lesson,quiz,act:id=>({blossomBoard:()=>lesson(),blossomBench:()=>spot('bench'),blossomBridge:()=>spot('bridge'),blossomHome:home})[id]?.()};
}
window.TokyoChapter5={key,name,vn,blank,clean,create};
})();
