"use strict";
(() => {
const D=window.TOKYO;
const rooms={
 c6Gate:{tag:'夕暮れ · 入口',name:'夏祭り · 鸟居入口',clock:'18:40',art:'gate'},
 c6Lane:{tag:'屋台 · 屋台街',name:'夏祭り · 屋台街',clock:'18:46',art:'stalls'},
 c6Fish:{tag:'金魚すくい · 金鱼摊',name:'夏祭り · 金鱼摊',clock:'18:52',art:'fish'},
 c6Shrine:{tag:'絵馬 · 许愿处',name:'夏祭り · 神社庭院',clock:'18:56',art:'shrine'},
 c6River:{tag:'花火 · 河堤',name:'夏祭り · 河堤',clock:'19:00',art:'river'}
};
const words={
 ramune:['ラムネ','ラムネ','ramune','弹珠汽水'],
 c6Ra:['ラ','ら','ra','片假名「ラ」；对应平假名「ら」'],
 c6Mu:['ム','む','mu','片假名「ム」；对应平假名「む」'],
 c6Ne:['ネ','ね','ne','片假名「ネ」；对应平假名「ね」'],
 c6Yatai:['屋台','やたい','yatai','屋台，露天小摊'],
 c6Kingyo:['金魚','きんぎょ','kingyo','金鱼'],
 c6Ema:['絵馬','えま','ema','写愿望的木牌'],
 c6Hitotsu:['一つ','ひとつ','hitotsu','一个，一份'],
 c6Futatsu:['二つ','ふたつ','futatsu','两个，两份'],
 c6Mittsu:['三つ','みっつ','mittsu','三个，三份'],
 c6Hanabi:['花火','はなび','hanabi','烟花'],
 c6Shichiji:['七時','しちじ','shichiji','七点钟'],
 c6Order:['ラムネを二つください。','ラムネをふたつください。','ramune o futatsu kudasai','请给我两瓶弹珠汽水。'],
 c6Ask:['金魚すくいはどこですか？','きんぎょすくいはどこですか？','kingyo sukui wa doko desu ka','捞金鱼的摊位在哪里？'],
 c6Invite:['一緒に花火を見ませんか？','いっしょにはなびをみませんか？','issho ni hanabi o mimasen ka','要不要一起看烟花？']
};
Object.assign(D.words,words);
Object.assign(D.nodes,{
 c6Entrance:['旁白','鸟居底下一盏灯还没亮。人群一挤，小云一回头，毕姆已经不见了。手机震了一下：他发来一张糊掉的照片，只拍到半盏红灯笼和一片晃动的水光。'],
 c6GateBack:['旁白','你绕回了入口。电线上的蝉还没停，售票桌已经在收零钱。灯下有一张手绘会场图。'],
 c6Street:['旁白','瓶子在冰里叮当作响，另一边传来套圈落地的声音。屋台街很窄，最可靠的路标是店家自己挂的牌子。'],
 c6Pool:['旁白','水面映着红灯笼。最小的金鱼躲在蓝盆边上，每次有影子靠近，它都掉头钻走。'],
 c6PoolMet:['旁白','毕姆蹲在水盆旁，用眼神追着一条鱼。他倒没再乱跑，只是每次有人靠近，都忍不住问一句「你看见小云了吗？」'],
 c6Find:['毕姆','小云！你看，那条在盆边不动的，装得跟真的一样。它刚才一甩尾巴，把我纸网都溅湿了。……等等，你是来找我的？'],
 c6MeetPhoto:['毕姆','你居然看懂我拍的那个！我还以为只拍到了拇指。下次我多拍一点，起码把另一半灯笼拍进去。'],
 c6MeetAsk:['毕姆','你问摊主了啊？他刚才问我是不是迷路，我还怪得意的，说我在帮鱼看摊子。难怪他笑。'],
 c6MeetWander:['毕姆','你自己逛过来的？我以为你已经去河边了。那我们说好，下次真走散，别跟着人群瞎跑，就回第一盏灯下面。'],
 c6Quiet:['旁白','隔着一段石阶，摊位的吆喝突然听不清了。木牌碰在一起，声音很轻。毕姆路过这里时，也放慢了脚步。'],
 c6RiverEarly:['旁白','河面还黑着，堤上只摆了几块野餐垫。广播说烟花七点开始。你可以先挑位置，也可以回去找毕姆。'],
 c6RiverReady:['旁白','你们在河堤上听到了最后一次试音。靠栏杆的位置热闹，坡上的草地松软，从两个位置看过去，烟花会落在不同的天际线上。'],
 c6FinalFish:['毕姆','那条小的后来自己游出来了。你看，一点都没急。……小云，我下回要是又急着往前跑，你就喊我一下。'],
 c6FinalRiver:['毕姆','我刚刚差点跟旁边三个人一起数错拍子。可是第一下炸开的时候，你也吓了一跳吧？我听见了。'],
 c6After:['旁白','最后一朵烟花散掉后，河那边安静了几秒。然后大家一起鼓掌。你看了眼手机，刚才那张只拍到半盏灯笼的照片还在，舍不得删。']
});
D.props.c6Gate=[['c6Map','会场图',29,38],['c6Phone','毕姆的消息',69,32],['c6Lane','逛屋台街',79,72],['c6Shrine','去神社庭院',23,75]];
D.props.c6Lane=[['c6Drink','弹珠汽水摊',22,47],['c6Rings','套圈摊',80,52],['c6Ask','问摊主',49,60],['c6Map','会场图',16,80],['c6Fish','去金鱼摊',83,83]];
D.props.c6Fish=[['c6Look','认认灯笼',76,34],['c6Scoop','捞金鱼',25,59],['c6Lane','回屋台街',16,85],['c6River','走去河堤',84,85]];
D.props.c6Shrine=[['c6Wish','写绘马',32,55],['c6Map','会场图',78,42],['c6Gate','回入口',16,84],['c6River','往河堤走',83,84]];
D.props.c6River=[['c6Time','烟花时刻牌',23,36],['c6Show','等第一朵烟花',74,48],['c6Camera','打开相机',71,70],['c6Map','会场图',19,82],['c6Wish','回神社看看',80,87]];
const vn=new Set(['c6Find','c6MeetPhoto','c6MeetAsk','c6MeetWander','c6FinalFish','c6FinalRiver']);
const blank=()=>({entered:false,met:false,clue:false,asked:false,shopHelp:false,first:'',watch:'',view:'',wish:'',wishTaken:false,done:false,river:false,fishSession:0,fishBest:0,ringBest:0,ringGift:false,ramune:0,order:'',book:[],quizRuns:0,quizBest:null,rewarded:false,visits:[]});
function clean(o){
 const n=blank();if(!o||typeof o!=='object')return n;
 for(const k of ['entered','met','clue','asked','shopHelp','wishTaken','done','river','ringGift','rewarded'])n[k]=o[k]===true;
 for(const [k,choices] of Object.entries({first:['photo','ask','wander'],watch:['fish','river'],view:['grass','rail'],wish:['nihongo','friend','day'],order:['paid','sample']}))if(choices.includes(o[k]))n[k]=o[k];
 for(const [k,max] of Object.entries({fishSession:9999,fishBest:3,ringBest:3,ramune:2,quizRuns:9999,quizBest:4}))if(Number.isSafeInteger(o[k]))n[k]=Math.max(0,Math.min(max,o[k]));
 if(Array.isArray(o.book))n.book=[...new Set(o.book.filter(x=>Object.hasOwn(words,x)))];
 if(Array.isArray(o.visits))n.visits=[...new Set(o.visits.filter(x=>Object.hasOwn(rooms,x)))];
 if(n.done){n.met=true;n.river=true;n.watch=n.watch||'river';n.view=n.view||'rail';}
 if(n.met)n.entered=true;
 return n;
}
const quiz=[
 [{id:'ramune',audio:'ラムネ',prompt:'听老板在说什么。你听到了哪一种？',options:['弹珠汽水','金鱼','烟花'],ok:0,why:'「ラムネ」分三拍：ラ・ム・ネ，指弹珠汽水。'},
 {id:'c6Ne',prompt:'瓶子标签「ラム＿」掉了最后一个字。它是哪个？',options:['ラ','ネ','ム'],ok:1,why:'最后一拍是 ne（ね），片假名是ネ。'},
 {id:'c6Futatsu',prompt:'朋友说「ラムネを二つください。」店员该拿几瓶？',options:['三瓶','一瓶','两瓶'],ok:2,why:'二つ（ふたつ）是两份。一般物品可以先用「一つ／二つ／三つ」来数。'},
 {id:'c6Shichiji',prompt:'时刻牌写着「午後七時」。第一朵什么时候放？',options:['上午七点','晚上七点','晚上八点'],ok:1,why:'午後是中午之后，七時（しちじ）是七点。'}],
 [{id:'c6Hanabi',audio:'花火',prompt:'听毕姆说了什么。选出你听到的词。',options:['金鱼','弹珠汽水','烟花'],ok:2,why:'「花火（はなび）」是烟花，不是「花（はな）」。'},
 {id:'c6Mu',prompt:'朋友只记得「ラ＿ネ」，中间一拍 mu 写成哪个？',options:['ム','ネ','ラ'],ok:0,why:'mu 的平假名是「む」，片假名是「ム」。'},
 {id:'c6Mittsu',prompt:'你替三个人点饮料，应该用哪个数量词？',options:['二つ','三つ','一つ'],ok:1,why:'「三つ（みっつ）」是三份，发音中小「っ」占一拍。'},
 {id:'c6Invite',prompt:'「一緒に花火を見ませんか？」是在做什么？',options:['问摊位在哪里','告诉你烟花几点开始','邀请你一起看烟花'],ok:2,why:'一緒に = 一起。动词「～ませんか」可以礼貌地发出邀请。'}]
];
window.TokyoFestivalData={rooms,words,vn,blank,clean,quiz};
})();
