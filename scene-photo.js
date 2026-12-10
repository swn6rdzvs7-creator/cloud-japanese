"use strict";
(() => {
const scenes={
 seaside:{art:"chapter7-shore.webp",actor:"beam",title:"雨后的海岸",wide:"雨停后的海边",with:"毕姆和雨后的海边",ids:["seaDiary","seaDiaryBeam"]},
 festivalRiver:{art:'chapter6-fireworks.webp',actor:'beam',title:'夏祭的河堤',wide:'河堤上最后一朵烟花',with:'毕姆和河堤烟花',ids:['festFireworks','festBeam']},
 park:{art:'chapter5-park.webp',actor:'asuka',title:'樱花公园',wide:'樱花公园的风景',with:'明日香和樱花',ids:['blossom','blossomAsuka']},
 home:{art:'home.webp',actor:'denji',title:'雨天公寓',wide:'雨天公寓的灯',with:'电次在公寓里',ids:['snapHome','snapHomeDenji']},
 rain:{art:'street.webp',actor:'denji',title:'雨夜街角',wide:'雨夜的街角',with:'电次和雨夜街角',ids:['snapRain','snapRainDenji']},
 lane:{art:'chapter2-lane.webp',actor:'denji',title:'便利店外',wide:'便利店外的早晨',with:'电次在便利店外',ids:['snapLane','snapLaneDenji']},
 store:{art:'chapter2-shop.webp',actor:'denji',title:'街角便利店',wide:'便利店的货架',with:'电次和便利店',ids:['snapStore','snapStoreDenji']},
 rail:{art:'chapter3-station.webp',actor:'denji',title:'海浜幕張站',wide:'海浜幕張的站台',with:'站台边的电次',ids:['snapRail','snapRailDenji']},
 train:{art:'chapter3-train.webp',actor:'denji',title:'京葉線车厢',wide:'京葉線的车窗',with:'电次和车窗',ids:['snapTrain','snapTrainDenji']},
 bay:{art:'chapter3-bay.webp',actor:'denji',title:'千叶港',wide:'千叶港湾的光',with:'电次和千叶港',ids:['snapBay','snapBayDenji']},
 cafe:{art:'chapter4-cafe.webp',actor:'mio',title:'蓝门咖啡店',wide:'蓝门咖啡的吧台',with:'澪和蓝门咖啡',ids:['snapCafe','snapCafeMio']}
};
const actorNames={asuka:'明日香',denji:'电次',mio:'澪',beam:'毕姆'};
const catalog=Object.fromEntries(Object.entries(scenes).flatMap(([scene,o])=>o.ids.map((id,i)=>[id,{id,scene,art:o.art,actor:i?o.actor:null,title:i?o.with:o.wide,sub:i?'我请'+actorNames[o.actor]+'站进镜头，按下快门的时候，她／他刚好看向这边。':'我从'+o.title+'选的那个角度。',kind:'照片'}])));
for(const o of Object.values(catalog))if(o.actor)o.sub='我请'+actorNames[o.actor]+'站进镜头，刚好留住那天的光。';
const clamp=v=>Math.max(0,Math.min(100,Math.round(v)));
function clean(data){
 const safe={};
 for(const id of Object.keys(catalog)){
  const x=data?.[id];if(!x||!Number.isFinite(x.x)||!Number.isFinite(x.y))continue;
  safe[id]={x:clamp(x.x),y:clamp(x.y),sunset:x.sunset===true};
 }
 return safe;
}
function preview(el,id,shot,view){
 const photo=catalog[id];if(!photo)return null;
 const where=view||el('span',null,'sb-crop sb-shared-shot');
 const image=el('img',null,'sp-back');image.src='./art/'+photo.art;image.alt=view?'':photo.title;image.draggable=false;
 if(shot?.sunset)where.classList.add('sunset');else where.classList.remove('sunset');
 const set=(x,y)=>{image.style.setProperty('--sb-x',x+'%');image.style.setProperty('--sb-y',y+'%');};
 set(shot?.x??50,shot?.y??50);
 if(!view)where.classList.add('sb-shared-shot');
 where.append(image);
 if(photo.actor){
  const a=el('img',null,'sp-subject '+photo.actor);a.alt='';a.src=photo.scene==='train'?'./art/denji-sit.webp':'./art/'+photo.actor+'-field.webp';a.draggable=false;where.append(a);
 }
 return {where,set};
}
function create({S,el,b,show,close,put,audio,hint}){
 function take(scene,{x=50,y=50,sunset=false,onTake,allowPerson=true}={}){
  const d=scenes[scene];if(!d)return;
  let mode='wide',down=null;
  function draw(){
   const both=mode==='person',id=d.ids[both?1:0],minY=both&&scene==='cafe'?83:0;if(y<minY)y=minY;
   show('取景 · '+d.title,p=>{
    const chooser=el('div',null,'sb-choices sp-chooser');
    const choose=(target,name)=>{const item=b(name,()=>{mode=target;draw()},'sb-chip');item.setAttribute('aria-pressed',String(mode===target));return item;};
    chooser.append(choose('wide','只拍风景'));if(allowPerson)chooser.append(choose('person','拍'+actorNames[d.actor]+'和风景'));
    p.append(chooser);
    const frame=el('div',null,'sb-viewfinder sp-frame');frame.tabIndex=0;frame.setAttribute('aria-label','拖动或用方向键调整取景框');
    const view=preview(el,id,{x,y,sunset},frame);frame.append(el('i',null,'sb-focus'));
    function set(nx,ny){x=clamp(nx);y=clamp(Math.max(minY,ny));view.set(x,y);}
    frame.onpointerdown=e=>{if(e.button!==0)return;down={id:e.pointerId,sx:e.clientX,sy:e.clientY,x,y};frame.setPointerCapture(e.pointerId)};
    frame.onpointermove=e=>{if(e.pointerId===down?.id)set(down.x+(down.sx-e.clientX)*.65,down.y+(down.sy-e.clientY)*.62)};
    frame.onpointerup=frame.onpointercancel=()=>{down=null};
    frame.onkeydown=e=>{const n={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(n){e.preventDefault();set(x+n[0],y+n[1]);}};
    const detail=el('p',both?({beam:'毕姆把脚踩稳了，侧过头让你拍：「我没挡住海吧？」',asuka:'明日香把风吹乱的头发别到耳后：「就一张啊。……拍好了先给我看。」',mio:'澪把擦杯布叠起来，对着你点了下头。',denji:'电次站过来，把手塞回兜里：「我这样站着行吧？」'})[d.actor]:'拖动取景框，或者用下面的按钮对准景物。','sb-copy');
    p.append(frame,detail);
    const row=el('div',null,'sb-choices');
    for(const [label,xx,yy] of (scene==='park'?[['偏向樱花',18,21],['对着长椅',46,69],['偏向水面',88,60]]:[['向左取景',16,45],['居中取景',50,50],['向右取景',84,62]]))row.append(b(label,()=>set(xx,yy),'sb-chip'));
    p.append(row);
    if(S().photos[id])p.append(el('p','这一种已经拍过，原来的构图保留在相册里。可以切换另一种。','sb-copy'));
    else p.append(b('按下快门，存进相册',()=>{
     if(S().photos[id])return;S().photos[id]={x,y,sunset};put();audio.fx('take');close();if(onTake)onTake(id,{x,y,sunset});else hint('照片已经收进手机相册。');
    }));
    p.append(b('先不拍',close));
   });
  }
  draw();
 }
 return {take};
}
window.TokyoScenePhoto={catalog,clean,preview,create};
})();
