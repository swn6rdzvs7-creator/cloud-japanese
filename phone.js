"use strict";
(() => {
const LIMIT=90;
const incoming={
 pro:{ja:'このメモ、机に置いとくな。',zh:'这张便签我放桌上了。',media:'kana',time:'18:40'},
 rain:{ja:'雨だ。コンビニの前にいる。',zh:'下雨了。我在便利店门口。',time:'19:10',note:'雨（あめ / ame）：雨',voice:'雨'},
 back:{ja:'ココ、床で滑ってたな。',zh:'可可刚才在地板上打滑了啊。',time:'20:05'},
 visit:{ja:'ココ、ボールで遊ぶかな。',zh:'可可今天想不想玩球啊？',time:'20:07'},
 store:{ja:'みかん、もう落とさない。たぶん。',zh:'橘子肯定不会再掉了。大概吧。',time:'08:18'},
 rail:{ja:'「行き」って書いてあるとこ、見てみ。',zh:'看看写着「行き」的地方。',time:'10:04',note:'行き（ゆき / yuki）：开往……'},
 train:{ja:'次はどこだ？ 画面見てみ。',zh:'下一站是哪儿？看看车厢里的屏幕。',time:'10:23',note:'次（つぎ / tsugi）：下一个',voice:'次'},
 bay:{ja:'風、強すぎ。地図、飛ぶかと思った。',zh:'风也太大了，我还以为地图要飞了。',time:'10:34'}
};
const insta={"pro": {"ja": "ノートの写真、撮った。ココも写ってるかも。", "zh": "我拍了笔记。说不定可可也入镜了。", "time": "18:42", "media": "kana"}, "rain": {"ja": "雨の写真、案外いいじゃん。", "zh": "雨拍出来居然挺好看的。", "time": "19:14", "media": "rain"}, "back": {"ja": "ココの耳、走るとぴょんってなる。見た？", "zh": "可可跑起来耳朵会蹦一下，你看到没？", "time": "20:09"}, "visit": {"ja": "ココの写真、今度見せてくれよ。", "zh": "下次给我看看可可的照片呗。", "time": "20:13"}, "store": {"ja": "レジ横のみかん、並ぶときれいだな。", "zh": "收银台旁边的橘子摆整齐还挺好看。", "time": "08:21"}, "rail": {"ja": "電車の窓に、空が映ってた。", "zh": "电车窗上刚才映着天空。", "time": "10:09"}, "train": {"ja": "さっきの窓、海と空が同じ色だったぞ。", "zh": "刚才从车窗看，海和天是一个颜色。", "time": "10:27"}, "bay": {"ja": "さっきの海、写真にした。風の音は入んねえけど。", "zh": "我把刚才的海拍下来啦。就是拍不进风声。", "time": "10:38", "media": "bay"}};
const instaSuggestions={"pro": [["写真、見せて。", "照片给我看看。", "igshow"], ["ココ、かわいい。", "可可好可爱。", "igcoco"], ["ノート、ありがとう。", "谢谢你的笔记。", "iglove"], ["保存していい？", "我可以保存吗？", "igsave"]], "rain": [["いい写真！", "这张拍得真好！", "iglove"], ["青いね。", "蓝蓝的呢。", "igblue"], ["どこで撮ったの？", "在哪拍的？", "igrain"], ["保存していい？", "我可以保存吗？", "igsave"]], "back": [["見たよ。", "我看见啦。", "igcoco"], ["見てない。", "我没看见。", "igshow"], ["動画も撮りたい。", "也想拍段视频。", "igvideo"], ["また見せて。", "下次再给我看。", "igshow"]], "visit": [["今度送るね。", "下次发你。", "igshow"], ["ココ、いま寝てる。", "可可现在在睡觉。", "ignap"], ["どんな写真がいい？", "想看什么样的照片？", "igcoco"], ["一緒に撮ろう。", "一起拍吧。", "igpic"]], "store": [["色、きれいだね。", "颜色挺好看的。", "iglove"], ["写真、撮った？", "你拍照了吗？", "igshow"], ["食べたくなるね。", "看了就想吃呢。", "igfood"], ["一個だけ買おうかな。", "要不买一个吧。", "igfood"]], "rail": [["空、見たい。", "我想看天空。", "igshow"], ["青かった？", "是蓝色的吗？", "igblue"], ["反射、きれいだね。", "倒影很好看。", "iglove"], ["次は私も撮る。", "下次我也拍。", "igpic"]], "train": [["海、見えたよ。", "我看见海了。", "igblue"], ["写真みたいだったね。", "刚才像照片一样呢。", "iglove"], ["もう一回見たい。", "还想再看一次。", "igshow"], ["次は窓側がいい。", "下次想坐靠窗。", "igwindow"]], "bay": [["すごくきれい。", "真漂亮。", "iglove"], ["これ、好き。", "我喜欢这张。", "igsave"], ["また写真撮ろう。", "下次再一起拍照吧。", "igpic"], ["風、強かったね。", "那会儿风真大。", "story"]]};
const mioHello={ja:'澪です。今日は助かったよ。次は午前のシフト、どう？',zh:'我是澪。今天多亏你了。下次排上午班，怎么样？',time:'10:38',note:'午前（ごぜん / gozen）：上午'};
const mioOptions={mio:[['午前なら大丈夫です。','上午没问题。','mioMorning'],['また今度、お願いします。','这次先不了，下次麻烦您。','mioLater'],['何時からですか？','从几点开始？','mioTime'],['今日はありがとうございました。','谢谢您今天的照顾。','mioThanks']]};
const asukaHello={ja:'明日香よ。場所、決まった？ 午前でも夕方でもいいわ。',zh:'我是明日香。地点定了吗？上午或傍晚都行。',time:'09:23'};
const asukaAfter={ja:'この前の写真、まだ持ってる？ 私は消してないわよ。',zh:'上次那张照片你还留着吗？反正我没删。',time:'19:24'};
const asukaOptions={
 asuka:[['午前十時に、公園で会いませんか？','上午十点在公园见，怎么样？','asukaMorning'],['午後五時に、公園で会いませんか？','下午五点在公园见，怎么样？','asukaEvening'],['公園の地図、見つかりましたか？','公园地图找到了吗？','asukaMap'],['あとで連絡します。','我等会儿联系你。','asukaLater']],
 asukaAfter:[['写真、気に入った？','你喜欢这张照片吗？','asukaPhoto'],['また写真を撮りませんか？','下次要不要再一起拍照？','asukaAgain'],['今日はありがとう。','今天谢谢你。','asukaThanks'],['またね。','回头见。','asukaLater']]
};
const asukaPlans=[
 ['午前十時ね。公園の入口で待ってる。遅れないでよ。','上午十点对吧。我在公园入口等你，别迟到啊。'],
 ['午後五時ね。いいわ。風が強かったら、橋じゃなくて木のそばね。','下午五点，行。风要是太大，就去树旁边，不在桥上。']
];
const beamHello={ja:'どこにいるの？ オレは赤いちょうちんの下！',zh:'你在哪儿？我在红灯笼底下！',media:'festClue',time:'18:41',note:'短句：赤いちょうちんの下だよ！在红灯笼底下！点开照片看看。',voice:'赤いちょうちんの下だよ！'};
const beamAfter={ja:'最後の花火、きれいだったな！',zh:'最后那朵烟花真好看啊！',time:'19:14'};
const seaBeam={ja:'今日の海、写真に撮った？',zh:'今天的海，你拍下来了吗？',time:'17:21'};
const beamOptions={
 seaBeam:[['写真を撮りました。','拍了照片。','seaTook'],['海を見ました。','看了海。','seaSaw'],['また海へ行こう。','下次再去海边吧。','seaAgain'],['写真、送ろうか？','要把照片发给你吗？','seaSend']],
 beam:[['どこにいるの？','你在哪里？','beamWhere'],['そこにいてね。','在那儿等我哦。','beamWait'],['写真を見たよ。','我看到照片了。','beamPhoto'],['あとで連絡するね。','我等会儿联系你。','beamLater']],
 beamAfter:[['また一緒に行こうよ。','下次再一起去呀。','beamAgain'],['金魚、かわいかったね。','金鱼真可爱。','beamFish'],['写真、送ろうか？','要发照片给你吗？','beamSend'],['今日はありがとう。','今天谢谢你。','beamThanks']]
};
insta.festIg={ja:'オレは留守番。ココ、もう寝てるぞ。',zh:'我看家呢。可可已经睡着啦。',time:'18:44'};
instaSuggestions.festIg=instaSuggestions.back;
incoming.festIg={ja:'屋台の話、今度聞かせて。',zh:'下次给我讲讲屋台的事。',time:'18:46'};
const scenes={seaBeam:'第七章 · 海边的回程',beam:'第六章 · 灯笼下走散以后',beamAfter:'第六章 · 最后一朵烟花',festIg:'第六章 · 公寓的晚安',asuka:'第五章 · 约明日香见面',asukaAfter:'第五章 · 赏樱之后',mio:'第四章 · 蓝门咖啡店',pro:'序章 · 五十音教室',rain:'第一章 · 雨夜',back:'第一章 · 回到家',visit:'公寓 · 下次来玩',store:'第二章 · 便利店',rail:'第三章 · 站台',train:'第三章 · 车上',bay:'第三章 · 海边'};
const suggestions={
 pro:[['ありがとう。','谢谢。','thanks'],['あとで見る。','我等会儿看。','later'],["これ、なんて読むの？","这个怎么读？","readkana"],["ココも見る？","可可也看吗？","dog"]],
 rain:[['わかった。傘、持ってく。','知道了，我带伞。','umbrella'],['雨にぬれないとこで待ってて。','你先在淋不到雨的地方等着。','wait'],["まだ雨、降ってる？","还在下雨吗？","raining"],["先に中に入ってて。","你先进去等我。","inside"]],
 back:[['また遊ぼう。','下次再一起玩吧。','again'],['ココ、もう寝たよ。','可可已经睡啦。','sleep'],["ココ、元気すぎる。","可可也太有精神了。","coco"],["今日はありがとう。","今天谢啦。","today"]],
 visit:[['遊びに来る？','要不要过来玩？','invite'],['また今度ね。','下次吧。','later'],["いま、どこ？","你现在在哪？","where"],["ココ、さっきまで寝てたよ。","可可刚刚还在睡。","sleepy"]],
 store:[['だいじょうぶ？','没事吧？','ok'],['いっしょに拾おう。','一起捡吧。','pickup'],["みかん、好きなの？","你喜欢橘子吗？","favorite"],["店員さんに言おう。","我们跟店员说一声吧。","clerk"]],
 rail:[['何番線？','几号站台？','platform'],['もう一度、お願いします。','请再说一遍。','repeat'],["蘇我行き、だよね？","是开往苏我的，对吧？","soga"],["駅員さんに聞いてみる。","我去问问站员。","staff"]],
 train:[['次は千葉みなと？','下一站是千叶港吗？','next'],['着いたら降りよう。','到了就下车吧。','leave'],["もう着いた？","已经到了吗？","arrived"],["窓の外、見て。","看窗外。","window"]],
 bay:[['海、きれいだね。','海真漂亮。','sea'],['今度も来よう。','下次也来吧。','again'],["写真、撮る？","要拍照吗？","photo"],["帰り道も任せて。","回去的路也交给我。","home"]]
};
suggestions.festIg=suggestions.back;
const replies={
 seaTook:['オレも見たい！ どんな写真？','我也想看！是什么样的照片？'],
 seaSaw:['うん。電車からも見えたね。','嗯。在电车上也能看到呢。'],
 seaAgain:['うん！ 今度も、ちゃんと待つ！','好！下一次我也会好好等你！'],
 seaSend:['ほしい！ さっきの海、もう一回見たい。','想要！刚才那片海，我还想再看一次。'],
 beamWhere:['赤いちょうちんの下だよ！ 水がある。魚も！','我在红灯笼底下！有水，还有鱼！'],
 beamWait:['うん。今度は動かない！','嗯！这回不乱跑了！'],
 beamPhoto:['写ってた？ 魚は速すぎて無理だった！','拍进去了吗？鱼太快了，实在拍不到！'],
 beamLater:['わかった。ここで待ってる！','知道啦，我就在这儿等！'],
 beamAgain:['うん。次は迷わない！','好！下次不会走散！'],
 beamFish:['ちっちゃいのが一番速かった！','最小那条游得最快！'],
 beamSend:['ほしい！ 一枚残しとく。','想要！我想留一张。'],
 beamThanks:['こっちこそ、ありがとう！','我才要说谢谢！'],
 asukaMorning:asukaPlans[0],asukaEvening:asukaPlans[1],
 asukaMap:['今度はちゃんと畳んだから。風に飛ばされないわよ。','这次我折好了，风吹不走。'],
 asukaLater:['分かった。じゃ、またね。','知道了。回头见。'],
 asukaPhoto:['嫌いだったら消してるわよ。','要是不喜欢我早删了。'],
 asukaAgain:['いいわ。次は私がいい場所を見つける。','行啊。下次换我找好地方。'],
 asukaThanks:['こっちこそ。……一回しか言わないからね。','我才要谢你。……我可只说一遍啊。'],
 asukaShare:['この光、いいじゃない。もう一枚、私にも送って。','这光不错嘛。再给我发一张吧。'],
 mioMorning:['じゃ、午前の欄に名前を書いとくね。来られる日に連絡して。','那我先把你记在上午那栏。你哪天能来再告诉我。'],
 mioLater:['了解。急がなくていいよ。都合のいい日に。','知道了。不着急，等你有空再说。'],
 mioTime:['朝の練習は九時から。無理なら次でいいよ。','早上的练习九点开始。来不了就下次。'],
 mioThanks:['こちらこそ。最初の二杯、ちゃんと届いたね。','我才该谢你。前两杯都好好送到了呢。'],
 cafeCup:['お、雰囲気いいな。今度その店、教えてくれ。','哦，挺有感觉的。下次告诉我是哪家。'],
 iglove:["だよな。俺もちょっと気に入ってる。", "是吧，我也有点喜欢。"],
 igshow:["うまく撮れたやつ、あとで見せる。", "等会儿给你看拍得不糊的。"],
 igcoco:["あの耳、反則だよな。", "那耳朵也太犯规了。"],
 igsave:["いいぞ。俺も残しとく。", "可以啊。我也留一份。"],
 igblue:["うん。目ぇ離したら色変わってた。", "嗯。就一眨眼，颜色都变了。"],
 igrain:["コンビニの屋根んとこ。雨、ぎり当たんなかった。", "便利店屋檐那儿。刚好淋不到。"],
 igvideo:["今度ココが走ったら、撮ろうぜ。", "下次可可一跑咱俩就拍。"],
 ignap:["じゃ、カメラはあとでな。", "那待会儿再拍，别吵醒它。"],
 igpic:["いいな。ブレても消すなよ。", "行啊，拍糊了也别删。"],
 igfood:["見てたら腹減ってきた。", "我看着都饿了。"],
 igwindow:["窓側、次はお前に譲るよ。", "下次靠窗让给你。"],

 readkana:["まず「あ」な。雨の「あ」。", "先从「あ」来，就是「雨（あめ）」的开头。"],
 dog:["ココは紙の角から読むぞ。歯で。", "可可会从纸角读起。用牙。"],
 raining:["降ってる。さっきより強い。", "还在下，比刚才还大。"],
 inside:["じゃ、入口にいる。傘、忘れんなよ。", "那我就在入口。别忘了伞。"],
 coco:["あのちっこい足、速すぎんだよ。", "它那几条小短腿，跑得也太快了。"],
 today:["こっちのセリフだ。じゃ、またな。", "这话该我说。回头见。"],
 where:["まだ外。行くなら先に連絡する。", "还在外头。要过去我先跟你说。"],
 sleepy:["起きたらボールな。寝てる間はそっとしとこ。", "醒了再玩球，睡着就别吵它。"],
 favorite:["食うのは好き。拾うのはもういい。", "吃倒是喜欢，捡就不想再捡了。"],
 clerk:["うん。俺も謝る。", "嗯。我也去道歉。"],
 soga:["うん。駅名のあとに「行き」がつくんだよな。", "对，站名后面带个「行き」。"],
 staff:["じゃあ俺、案内板のとこで待ってる。", "那我在发车牌那儿等你。"],
 arrived:["画面と、ドアのランプ見て。", "看看显示屏，再看车门的灯。"],
 window:["おっ、海見えるじゃん。", "哦，能看见海啊。"],
 photo:["撮ろうぜ。髪、すげーことになってるけど。", "拍呗。虽然我头发已经乱成一团了。"],
 home:["頼もしいな。じゃ、俺は地図係。", "靠谱。那我负责拿地图。"],

 thanks:['うん。ココにかじられる前に見てな。','嗯。趁还没被可可啃掉，记得看。'],
 later:['わかった。じゃ、また今度な。','知道了。那就下次呗。'],
 umbrella:['おう。走んなよ、地面滑るから。','好。别跑，地上滑。'],
 wait:['コンビニの屋根、でかいから平気。','便利店屋檐大得很，我没事。'],
 again:['いいな。今度は俺が先に誘う。','行啊。下次换我先约你。'],
 sleep:['じゃ、起こすなよ。おやすみ。','那别吵醒它啊。晚安。'],
 invite:['行く！ ココのボール、まだある？','去！可可的小球还在吗？'],
 ok:['俺は平気。みかんがちょっと心配。','我没事。我比较担心橘子。'],
 pickup:['じゃ、俺は棚の下な。','行，那我去看货架底下。'],
 platform:['番号は発車案内に書いてあるぞ。','站台号写在发车牌上呢。'],
 repeat:['「行き」の前が、行き先だって。','「行き」前边写的是去哪里。'],
 next:['画面、いっしょに見ようぜ。','一起看看显示屏呗。'],
 leave:['おう。ドアが開いてからな。','好。等门开了再走。'],
 sea:['な。風さえなけりゃ、もうちょい見てたい。','是吧。要是风没这么大，我还想多看会儿。'],
 card:['お、ちゃんと写ってる。','哦，拍得挺清楚的。'],
 story:['あのとき風、すごかったよな。','那会儿风真大啊。']
};
const field=window.TokyoScenePhoto;
const media={...field.catalog,
 festClue:{title:'毕姆拍糊了的红灯笼',art:'chapter6-clue.webp',sub:'照片没拍到人。灯笼底下像是一盆水。',kind:'照片'},
 festEma:{title:'我挂在神社的绘马',art:'chapter6-ema.webp',sub:'临走前，凑到木牌跟前拍了一张。',kind:'照片'},
 kana:{title:'桌上的五十音便签',art:'prologue.webp',sub:'あ・い・う・え・お',kind:'便签'},
 rain:{title:'便利店屋檐外的雨',art:'street.webp',sub:'雨（あめ）',kind:'照片'},
 bay:{title:'海风差点吹跑地图',art:'chapter3-bay.webp',sub:'千葉みなと（ちばみなと）',kind:'Story'},
 postcard:{title:'蓝色明信片',art:'album-postcard.webp',sub:'千葉ポートタワー',kind:'照片'},
 ticket:{title:'店员给我的旧车票',art:'album-ticket.webp',sub:'切符（きっぷ）· 店员从抽屉找出来递给我的。',kind:'照片'},
 notebook:{title:'桌边那张五十音纸条',art:'album-note.webp',sub:'あ ・ い ・ う ・ え ・ お · 摊在桌上时随手拍的。',kind:'照片'},
 tram:{title:'雨里经过的那趟电车',art:'street.webp',sub:'雨（あめ）· 站在雨巷里抬手拍了一张。',kind:'照片'},
 cafeDay:{title:'咖啡店的第一班',art:'chapter4-cafe.webp',sub:'蓝门咖啡店 · 雨刚停，收工前在门边拍了一张。',kind:'照片'},
 seashot:{title:'千叶港的海风',art:'chapter3-bay.webp',sub:'千葉みなと · 电次按下快门的那一张。',kind:'照片'}
};
const own=(o,k)=>Object.hasOwn(o,k), txt=(v,n=180)=>typeof v==='string'?v.trim().slice(0,n):'';
const thread=theme=>({theme,translation:true,seeded:[],messages:[],pending:null,draft:'',reply:null,suggest:null,attach:null,invited:false,serial:0});
const blank=()=>({ig:thread('ig'),kkt:thread('kkt'),mio:thread('mio'),asuka:thread('asuka'),beam:thread('beam'),album:[],invited:false});
const albumKeys=['notebook','tram','ticket','postcard','seashot','cafeDay','festClue','festEma',...Object.keys(field.catalog)];
function cleanThread(src,theme){
 const d=thread(theme);if(!src||typeof src!=='object')return d;
 d.translation=src.translation!==false;
 d.seeded=Array.isArray(src.seeded)?[...new Set(src.seeded.filter(x=>theme==='beam'?x==='beam'||x==='beamAfter'||x==='seaBeam':theme==='asuka'?x==='asuka'||x==='asukaAfter':theme==='mio'?x==='mio':own(incoming,x)))]:[];
 d.messages=Array.isArray(src.messages)?src.messages.slice(-LIMIT).filter(x=>x&&['me','npc'].includes(x.who)&&own(scenes,x.scene)&&Number.isSafeInteger(x.id)&&x.id>0&&x.id<1e9).map(x=>({
  id:x.id,who:x.who,scene:x.scene,ja:txt(x.ja),zh:txt(x.zh),time:/^\d\d:\d\d$/.test(x.time)?x.time:(incoming[x.scene]?.time||(x.scene==='asuka'?asukaHello.time:x.scene==='asukaAfter'?asukaAfter.time:x.scene==='beam'?beamHello.time:x.scene==='beamAfter'?beamAfter.time:mioHello.time)),
  media:own(media,x.media)?x.media:null,quote:txt(x.quote,110),note:txt(x.note),voice:['雨','次','赤いちょうちんの下だよ！'].includes(x.voice)?x.voice:null,
  seen:x.seen===true,read:x.read===true,heart:x.heart===true
 })):[];
 d.serial=Math.max(0,...d.messages.map(m=>m.id),Number.isSafeInteger(src.serial)&&src.serial>=0&&src.serial<1e9-1?src.serial:0);
 const t=src.pending;
 if(t&&d.messages.some(m=>m.id===t.id&&m.who==='me')&&own(scenes,t.scene)&&Number.isFinite(t.readAt)&&Number.isFinite(t.replyAt))d.pending={id:t.id,scene:t.scene,key:own(replies,t.key)?t.key:null,readAt:t.readAt,replyAt:t.replyAt};
 d.draft=txt(src.draft);d.reply=d.messages.some(m=>m.id===src.reply)?src.reply:src.reply==='story'?'story':null;
 const options=theme==='beam'?beamOptions:theme==='asuka'?asukaOptions:theme==='mio'?mioOptions:theme==='ig'?instaSuggestions:suggestions;
 d.suggest=own(options,src.suggest?.scene)&&Number.isInteger(src.suggest.i)&&options[src.suggest.scene][src.suggest.i]?{scene:src.suggest.scene,i:src.suggest.i}:null;
 d.attach=albumKeys.includes(src.attach)?src.attach:null;
 return d;
}
function clean(src){
 const p=blank();if(!src||typeof src!=='object')return p;
 if(src.ig||src.kkt){p.ig=cleanThread(src.ig,'ig');p.kkt=cleanThread(src.kkt,'kkt');p.mio=cleanThread(src.mio,'mio');p.asuka=cleanThread(src.asuka,'asuka');p.beam=cleanThread(src.beam,'beam');}
 else {const old=src.theme==='kkt'?'kkt':'ig';p[old]=cleanThread(src,old);p[old].suggest=null;if(old==='ig')p.ig.seeded=[];}
 p.album=Array.isArray(src.album)?[...new Set(src.album.filter(k=>albumKeys.includes(k)))]:[];
 p.invited=src.invited===true;return p;
}
function create({S,put,fx,el,b,voice,hasVoice,refresh,study,invite,visit,railGuide,umbrella,cafe,bloom,beamClue}){
 const dlg=document.getElementById('game-phone'),root=document.getElementById('phone-app'),badge=document.getElementById('unread');
 let view='home',app='ig',pop=null,chatLog,draftInput,tickTimer,screenKey='',composing=false,redraw=false;
 const state=()=>S().phone[app];
 const choices=()=>app==='beam'?beamOptions:app==='asuka'?asukaOptions:app==='mio'?mioOptions:app==='ig'?instaSuggestions:suggestions;
 const name=kind=>kind==='beam'?'毕姆':kind==='asuka'?'惣流·明日香':kind==='mio'?'澪':'电次';
 const captures=()=>S().phone.album;
 const allowPhoto=k=>captures().includes(k);
 function capture(){
  const s=S(), album=s.phone.album,moments={
   notebook:s.pro?.opened,tram:s.flags.photo,ticket:s.c2.ticket,postcard:s.c3.post,seashot:s.c3.choice==='photo',cafeDay:s.c4?.done,festClue:s.c6?.clue,festEma:s.c6?.wishTaken,...(Object.fromEntries(Object.keys(s.photos||{}).map(k=>[k,true])))
  };
  let added=false;
  for(const key of albumKeys)if(moments[key]&&!album.includes(key)){album.push(key);added=true;}
  return added;
 }
 function context(kind=app){const s=S();if(kind==='beam')return (s.room==='c7Train'||s.c7?.done&&!s.room.startsWith('c6'))?'seaBeam':s.c6?.done?'beamAfter':'beam';if(kind==='mio')return 'mio';if(kind==='asuka')return s.c5?.done?'asukaAfter':'asuka';
  if(s.room.startsWith('c6'))return 'festIg';
  if(s.room==='prologue')return 'pro';
  if(s.room==='c3Bay')return 'bay';
  if(s.room==='c3Train')return 'train';
  if(s.room.startsWith('c3'))return 'rail';
  if(s.room.startsWith('ch2'))return 'store';
  if(s.room==='home'&&s.c2.done&&!s.flags.together)return 'visit';
  return s.flags.end?'back':'rain';
 }
 const time=(base,n)=>{const [h,m]=base.split(':').map(Number),v=(h*60+m+n)%1440;return String(v/60|0).padStart(2,'0')+':'+String(v%60).padStart(2,'0')};
 const script=(d,scene)=>d.theme==='beam'?(scene==='seaBeam'?seaBeam:scene==='beamAfter'?beamAfter:beamHello):d.theme==='asuka'?(scene==='asukaAfter'?asukaAfter:asukaHello):d.theme==='mio'?mioHello:d.theme==='ig'?insta[scene]:incoming[scene];
 function push(d,scene,who,p){
  const scripted=script(d,scene);
  const old=d.messages.filter(x=>x.scene===scene).at(-1);
  const m={id:++d.serial,who,scene,seen:who==='npc'&&dlg.open&&view==='chat'&&app===d.theme,read:false,...p,
   time:old?time(old.time,who==='npc'?2:1):scripted.time};
  d.messages.push(m);d.messages=d.messages.slice(-LIMIT);return m;
 }
 function seed(d,scene){
  if(d.seeded.includes(scene))return false;d.seeded.push(scene);
  push(d,scene,'npc',script(d,scene));return true;
 }
 const unread=d=>d.messages.filter(m=>m.who==='npc'&&!m.seen).length;
 function updateBadge(){
  const count=unread(S().phone.ig)+unread(S().phone.kkt)+(S().c4?.done?unread(S().phone.mio):0)+(S().c5?.met?unread(S().phone.asuka):0)+(S().c6?.entered?unread(S().phone.beam):0);
  badge.hidden=!count;badge.textContent=count>9?'9+':String(count);
  badge.setAttribute('aria-label',count+' 条未读消息');
 }
 function tick(draw=true){
  const p=S().phone,scene=context('ig'),meetingBefore=S().c5?.meeting;
  const newIg=seed(p.ig,scene),newKkt=seed(p.kkt,scene),newPhoto=capture(),newMio=S().c4?.done&&seed(p.mio,'mio'),newAsuka=S().c5?.met&&seed(p.asuka,context('asuka')),newBeam=S().c6?.entered&&seed(p.beam,context('beam'));
  let changed=newIg||newKkt||newPhoto||newMio||newAsuka||newBeam,sound=false;
  for(const d of [p.ig,p.kkt,p.mio,p.asuka,p.beam]){
   if(!d.pending)continue;
   const t=d.pending,m=d.messages.find(x=>x.id===t.id);
   if(Date.now()>=t.readAt&&m&&!m.read){m.read=true;changed=true;}
   if(Date.now()>=t.replyAt){
    if(t.key&&replies[t.key]){const [ja,zh]=replies[t.key];push(d,t.scene,'npc',{ja,zh});sound=true;if(t.key==='invite')p.invited=true;if(t.key==='mioMorning')S().c4.shiftInterest='morning';if(t.key==='mioLater')S().c4.shiftInterest='later';if(!S().c5.photo&&!S().c5.spotted){if(t.key==='asukaMorning')S().c5.meeting='morning';if(t.key==='asukaEvening')S().c5.meeting='evening';}}
    d.pending=null;changed=true;
   }
  }
  if(changed){put();if(draw&&dlg.open){if(composing)redraw=true;else paint(false);}}if(sound)fx('phone');updateBadge();
  // A delayed reply changes the park action list even if the phone is closed.
  if(meetingBefore!==S().c5?.meeting)refresh();
 }
 function settleRead(){
  const items=state().messages.filter(m=>m.who==='npc'&&!m.seen);
  if(items.length){items.forEach(m=>m.seen=true);put();}updateBadge();
 }
 const ctl=(text,fn,cls='ph-ctl')=>b(text,fn,cls);
 function setView(v){view=v;pop=null;screenKey='';paint(true);}
 function open(){tick(false);view='home';pop=null;screenKey='';if(!dlg.open)dlg.showModal();paint(true);}
 function close(){if(dlg.open)dlg.close();}
 function avatar(id=app){const img=el('img',null,'ph-avatar');img.src=id==='beam'?'./art/beam-avatar.webp':id==='asuka'?'./art/asuka-avatar.webp':id==='mio'?'./art/mio-avatar.webp':'./art/denji.webp';img.alt='';return img;}
 function title(){return app==='ig'?'Instagram':'KakaoTalk';}
 function mediaView(key){if(key==='festClue'){beamClue?.();capture();put();}pop={kind:'media',key};paint(false);}
 function quoteLabel(v){if(v==='story')return 'Story · '+media.bay.title;const q=state().messages.find(x=>x.id===v);return q?(q.ja||q.zh||(q.media&&media[q.media].title)||'消息'):'消息';}
 function pick(item,i){const d=state();d.draft=item[0];d.suggest={scene:context(),i};pop=null;put();paint(false);}
 function submit(){
  tick(false);const d=state(),scene=context();
  if(composing||d.pending||(!d.draft.trim()&&!d.attach))return;
  const candidate=d.suggest?.scene===scene?choices()[scene]?.[d.suggest.i]:null;
  const chosen=candidate&&candidate[0]===d.draft.trim()?candidate:null;
  let key=chosen?.[2]||(d.reply==='story'?'story':d.attach?(app==='asuka'&&['blossom','blossomAsuka'].includes(d.attach)?'asukaShare':d.attach==='cafeDay'&&app==='ig'?'cafeCup':app==='beam'?(scene==='seaBeam'?'seaSend':'beamSend'):app==='mio'||app==='asuka'?null:'card'):null);
  if(!key)key=choices()[scene]?.find(x=>x[0].replace(/[。？]/g,'')===d.draft.trim().replace(/[。？！?!]/g,''))?.[2]||null;
  if((key==='asukaMorning'||key==='asukaEvening')&&S().c5.spotted)key='asukaAgain';
  const m=push(d,scene,'me',{ja:d.draft.trim(),zh:chosen?.[1]||'',quote:d.reply?quoteLabel(d.reply):'',media:d.attach});
  const slow=['store','visit','rain','mio','asuka','beam'].includes(scene);
  d.pending={id:m.id,scene,key,readAt:Date.now()+(slow?9500:4500),replyAt:Date.now()+(slow?17000:9800)};
  d.draft='';d.attach=null;d.suggest=null;d.reply=null;pop=null;
  if(scene==='rain'&&app==='kkt'){S().flags.text=true;refresh();}
  put();if(scene==='asuka')refresh();fx('tap');paint(true);
 }
 function snapshot(pic,key){
  if(key==='festEma'){
   const card=el('span',null,'fest-ema-snapshot');const text={nihongo:'日本語が上手になりますように。',friend:'希望下次我们还能一起来',day:'希望记住今天的夏天'}[S().c6.wish];
   if(text)card.append(pic,el('span',text));else card.append(pic);return card;
  }
  if(!field.catalog[key]||!S().photos[key])return pic;
  return field.preview(el,key,S().photos[key]).where;
 }
 function message(m){
  const wrap=el('li',null,'ph-message '+m.who);
  const box=el('div',null,'ph-bubble');
  if(m.quote)box.append(el('div',m.quote,'ph-quote'));
  if(m.ja){const ja=el('div',m.ja,'ph-ja');if(m.who==='npc'||m.zh)ja.lang='ja';box.append(ja);}
  if(m.zh&&state().translation)box.append(el('div',m.zh,'ph-zh'));
  if(m.media&&media[m.media]){
   const md=media[m.media],btn=ctl('',()=>mediaView(m.media),'ph-media');const img=el('img');img.src='./art/'+md.art;img.alt='';btn.append(snapshot(img,m.media),el('span',md.kind+' · '+md.title));box.append(btn);
  }
  if(m.note&&state().translation){const note=el('div',m.note,'ph-note');if(m.voice&&hasVoice(m.voice))note.append(ctl('听单词',()=>voice(m.voice,note),'ph-inline'));box.append(note);}
  if(m.heart)box.append(el('span','♥','ph-heart'));
  const meta=el('div',null,'ph-meta');meta.append(el('span',m.time+(m.who==='me'?(m.read?' · 已读':app!=='ig'?' · 未读':' · 已发送'):' ')));
  if(m.who==='npc')meta.append(ctl('操作',()=>{pop={kind:'options',id:m.id};paint(false)},'ph-text'));
  wrap.append(box,meta);return wrap;
 }
 function paint(forceBottom){
  if(!dlg.open)return;
  const d=state(),scene=context(),k=view+'|'+app;const prevKey=screenKey;screenKey=k;
  const oldScroll=chatLog?.scrollTop||0, near=chatLog ? chatLog.scrollHeight-chatLog.scrollTop-chatLog.clientHeight<52:true, focus=document.activeElement===draftInput, caret=draftInput?.selectionStart;
  root.replaceChildren();chatLog=null;draftInput=null;
  dlg.dataset.theme=app==='ig'?'ig':'kkt';dlg.dataset.screen=view;
  const status=el('div',null,'ph-status');status.append(el('span',document.getElementById('time').textContent),el('span','東京物語 · 游戏手机'));root.append(status);
  const header=el('header',null,'ph-head');
  if(view==='chat'){
   header.append(ctl('返回',()=>setView('inbox')),avatar());
   const desc=el('div',null,'ph-person');const h=el('h2',title()+'｜'+name(app));h.id='ph-title';desc.append(h,el('small',app==='ig'?'@denji.tokyo · 游戏内':app==='asuka'?'そうりゅう・アスカ · 游戏内':app==='mio'?'みお · 蓝门咖啡店':app==='beam'?'ビーム · 游戏内':'でんじ · 游戏内'));header.append(desc);
  }else{
   if(view!=='home')header.append(ctl('主屏幕',()=>setView('home')));
   const h=el('h2',({home:'小云的手机',inbox:title(),album:'相册'})[view]);h.id='ph-title';header.append(h);
  }
  const x=ctl('收起',close);x.setAttribute('aria-label','收起手机');header.append(x);root.append(header);
  if(view==='home'){
   const desk=el('section',null,'ph-desktop');
   const hero=el('div',null,'ph-clock');hero.append(el('span',document.getElementById('location').textContent),el('strong',document.getElementById('time').textContent));desk.append(hero);
   const grid=el('div',null,'ph-launcher');
   const icons={
    ig:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="5" y="5" width="22" height="22" rx="6"/><circle cx="16" cy="16" r="5"/><circle cx="23" cy="9.6" r="1.35" fill="currentColor" stroke="none"/></svg>',
    kkt:'<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 5C9 5 4 9.4 4 14.7c0 3.3 2.1 6 5.2 7.8l-1.2 4.3c-.1.5.4.8.8.5l5.5-3.2 1.7.1c7 0 12-4.2 12-9.5S23 5 16 5Z"/><path d="M10 13h12M10 17h9" stroke="#ffdd4f" stroke-width="1.7" stroke-linecap="round"/></svg>',
    album:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="5" width="24" height="22" rx="4"/><circle cx="20.5" cy="12" r="2"/><path d="m5 22 7-7 5 5 2-2 8 7" stroke-linejoin="round"/></svg>'
   };
   for(const [id,label,n] of [['ig','Instagram',unread(S().phone.ig)],['kkt','KakaoTalk',unread(S().phone.kkt)+(S().c4?.done?unread(S().phone.mio):0)+(S().c5?.met?unread(S().phone.asuka):0)+(S().c6?.entered?unread(S().phone.beam):0)],['album','相册',0]]){
    const launch=ctl('',()=>{if(id==='album'){setView('album');return;}app=id;setView('inbox');},'ph-app-icon');launch.setAttribute('aria-label',label);
    const icon=el('span',null,'ph-app-art '+id);icon.setAttribute('aria-hidden','true');icon.innerHTML=icons[id];
    if(n)icon.append(el('i',String(Math.min(9,n))+(n>9?'+':''),'ph-app-badge'));
    launch.append(icon,el('span',label));grid.append(launch);
   }
   desk.append(grid,el('p','拍下的东京 · '+captures().length+' 张照片','ph-desk-copy'));root.append(desk);
  }else if(view==='album'){
   const body=el('section',null,'ph-album');
   const keys=[...captures()].reverse();body.append(el('h3','最近项目'),el('p',keys.length+' 张 · 随着故事拍下的照片','ph-copy'));
   if(!keys.length)body.append(el('p','还没有照片。等你拿到第一件值得留念的小东西，它就会出现在这里。','ph-album-empty'));
   const grid=el('div',null,'ph-photo-grid');
   for(const key of keys){const md=media[key];const item=ctl('',()=>mediaView(key),'ph-photo');item.setAttribute('aria-label','查看：'+md.title);const img=el('img');img.src='./art/'+md.art;img.alt='';img.loading='lazy';item.append(snapshot(img,key),el('span',md.title));grid.append(item);}
   body.append(grid);root.append(body);
  }else if(view==='inbox'){
   const inbox=el('div',null,'ph-inbox');
   inbox.append(el('h3',app==='ig'?'私信':'聊天'));
   const contacts=app==='ig'?['ig']:[...(S().c6?.entered?['beam']:[]),...(S().c5?.met?['asuka']:[]),...(S().c4?.done?['mio']:[]),'kkt'];
   for(const kind of contacts){
    const t=S().phone[kind],last=t.messages.at(-1),n=unread(t);
    const row=ctl('',()=>{app=kind;setView('chat');},'ph-contact');row.append(avatar(kind));
    const desc=el('div',null,'ph-person');desc.append(el('strong',name(kind)),el('small',last?.zh||last?.ja||'打开聊天'));row.append(desc);
    const side=el('div',null,'ph-side');if(last)side.append(el('time',last.time));if(n)side.append(el('span',String(n),'ph-count'));row.append(side);inbox.append(row);
   }
   if(app==='ig'&&d.seeded.includes('bay'))inbox.append(ctl('看电次的 Story · 千叶港',()=>mediaView('bay'),'ph-link'));
   inbox.append(el('p',app==='ig'?'照片、Story 和私信。仅限游戏内。':'在游戏里约见、报平安、发路线。不会连接真实账号。','ph-copy'));root.append(inbox);
  }else{
   settleRead();
   const bar=el('div',null,'ph-toolbar');const trans=ctl(d.translation?'隐藏翻译':'显示翻译',()=>{d.translation=!d.translation;put();paint(false)});
   trans.setAttribute('aria-pressed',String(d.translation));bar.append(trans);
   if(app==='asuka'&&S().c5.meeting)bar.append(ctl(!S().c5.photo?'按约定去公园':'回樱花公园',()=>{close();bloom()}));if(app==='mio')bar.append(ctl('去蓝门咖啡店',()=>{close();cafe()}));
   if(['pro','rain'].includes(scene))bar.append(ctl('五十音便签',()=>{close();study(scene)}));
   if(app==='kkt'&&['rail','train'].includes(scene))bar.append(ctl('乘车提示',()=>{close();railGuide(scene)}));
   if(app==='kkt'&&scene==='rain'&&S().flags.text&&S().room==='home')bar.append(ctl('看看玄关',()=>{close();umbrella()}));
   if(app==='kkt'&&scene==='visit'&&S().phone.invited)bar.append(ctl('开门接电次',()=>{close();S().phone.invited=false;put();invite()}));
   if(scene==='back'&&S().room==='home'&&S().flags.together)bar.append(ctl('在屋里找他',()=>{close();visit()}));
   root.append(bar);
   chatLog=el('div',null,'ph-log');chatLog.setAttribute('aria-label','聊天记录');
   const list=el('ol');let prev='';
   for(const m of d.messages){if(m.scene!==prev){list.append(el('li',scenes[m.scene],'ph-date'));prev=m.scene;}list.append(message(m));}
   chatLog.append(list);root.append(chatLog);
   const bottom=el('div',null,'ph-bottom');
   const reply=el('div',null,'ph-compose-detail');if(d.reply)reply.append(el('span','回复：'+quoteLabel(d.reply)),ctl('移除引用',()=>{d.reply=null;put();paint(false)},'ph-text'));
   if(d.attach)reply.append(el('span','附件：'+media[d.attach].title),ctl('移除图片',()=>{d.attach=null;put();paint(false)},'ph-text'));
   if(reply.childNodes.length)bottom.append(reply);
   if(d.pending){let pending=el('p','这条消息正在等对方查看或回应。','ph-pending');pending.setAttribute('role','status');bottom.append(pending);}
   const tools=el('div',null,'ph-tools');tools.append(ctl('可选回复 · ABCD',()=>{pop={kind:'suggest'};paint(false)}));if(captures().length)tools.append(ctl('相册照片',()=>{pop={kind:'attach'};paint(false)}));
   bottom.append(tools);
   const form=el('form',null,'ph-form');draftInput=el('textarea');draftInput.rows=1;draftInput.maxLength=180;draftInput.placeholder='用中文或日语回消息';draftInput.setAttribute('aria-label','消息输入框');draftInput.value=d.draft;
   const send=el('button','发送','ph-send');send.type='submit';send.disabled=!!d.pending||(!d.draft.trim()&&!d.attach);
   draftInput.addEventListener('compositionstart',()=>{composing=true});
   draftInput.addEventListener('compositionend',()=>{composing=false;if(redraw){redraw=false;queueMicrotask(()=>paint(false));}});
   draftInput.addEventListener('input',()=>{d.draft=draftInput.value;d.suggest=null;send.disabled=!!d.pending||(!d.draft.trim()&&!d.attach);put()});
   form.onsubmit=e=>{e.preventDefault();submit();};form.append(draftInput,send);bottom.append(form);root.append(bottom);
   if(forceBottom||prevKey!==k||near)chatLog.scrollTop=chatLog.scrollHeight;else chatLog.scrollTop=oldScroll;
   if(focus&&!pop){draftInput.focus({preventScroll:true});if(Number.isInteger(caret))draftInput.setSelectionRange(caret,caret);}
  }
  if(pop){
   const sheet=el('section',null,'ph-sheet');sheet.setAttribute('aria-label','聊天操作');
   const head=el('div',null,'ph-sheet-head');head.append(el('strong',({media:media[pop.key]?.kind,suggest:'选一句放进输入框',options:'消息操作',attach:'选择游戏内照片'})[pop.kind]),ctl(view==='album'?'返回相册':view==='inbox'?'返回消息':'返回聊天',()=>{pop=null;paint(false)}));sheet.append(head);
   if(pop.kind==='options'){
    const m=d.messages.find(m=>m.id===pop.id);
    if(m){sheet.append(ctl('引用回复',()=>{d.reply=m.id;pop=null;put();paint(false)}),ctl(m.heart?'取消爱心':'加个爱心',()=>{m.heart=!m.heart;pop=null;put();paint(false)}));}
   }else if(pop.kind==='suggest'){
    for(const [i,item] of (choices()[scene]||[]).entries()){const option=ctl('',()=>pick(item,i),'ph-suggestion');const jp=el('strong','ABCD'[i]+'　'+item[0]);jp.lang='ja';option.append(jp,el('small',item[1]));sheet.append(option);}
   }else if(pop.kind==='attach'){
    for(const key of captures().slice().reverse())sheet.append(ctl('附上 · '+media[key].title,()=>{if(!allowPhoto(key))return;d.attach=key;pop=null;put();paint(false)}));
   }else {
    const md=media[pop.key];const pic=el('img',null,'ph-preview');pic.src='./art/'+md.art;pic.alt=md.title;sheet.append(snapshot(pic,pop.key),el('p',md.title),el('small',md.sub));
    if(app==='ig'&&pop.key==='bay'&&view!=='album')sheet.append(ctl('回复这条 Story',()=>{d.reply='story';setView('chat');put()}));
    if(pop.key==='ticket')sheet.append(ctl('听「切符（きっぷ）」',()=>voice('切符',sheet)));
    if(pop.key==='kana'||pop.key==='notebook')sheet.append(ctl('打开五十音学习册',()=>{close();study(scene)}));
   }
   root.append(sheet);
  }
 }
 dlg.addEventListener('close',()=>{view='home';pop=null;chatLog=null;draftInput=null;screenKey='';composing=false;redraw=false;});
 dlg.addEventListener('click',e=>{if(e.target===dlg)close();});
 if(!tickTimer)tickTimer=setInterval(()=>tick(true),800);
 function openMio(){if(!S().c4?.done)return;open();app='mio';setView('chat');}
 function openAsuka(){if(!S().c5?.met)return;open();app='asuka';setView('chat');}
 function openBeam(){if(!S().c6?.entered)return;open();app='beam';setView('chat');}
 return {open,openMio,openAsuka,openBeam,sync:()=>tick(true)};
}
window.TokyoPhone={blank,clean,create};
})();
