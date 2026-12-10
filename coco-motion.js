"use strict";
window.CocoMotion = class {
 constructor(stage,dog,img){this.stage=stage;this.dog=dog;this.img=img;this.timer=0;this.ball=null;this.rolling=null;this.token=0;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 for(const k of ['sleep','yawn','eat','lick','bow','run']){let i=new Image();i.src='./art/coco-'+k+'.webp'}}
 cancel(){clearTimeout(this.timer);this.token++;if(this.rolling)this.rolling.cancel();this.rolling=null;this.ball?.remove();this.ball=null}
 pose(m){const poses={asleep:'sleep',settle:'bow',wake:'yawn',alert:null,run:'run',wait:null,chew:'eat',lick:'lick',happy:'lick',pet:'lick',bow:'bow'};
 const k=poses[m];this.img.src=k?'./art/coco-'+k+'.webp':'./art/coco.webp';this.dog.dataset.mood=m}
 schedule(ms,fn){clearTimeout(this.timer);this.timer=setTimeout(fn,this.reduced?Math.min(55,ms):ms)}
 toss(x,y,onBounce,origin=[19,79]){this.ball?.remove();if(this.rolling)this.rolling.cancel();const ball=document.createElement('span');ball.className='coco-ball';this.ball=ball;const r=this.stage.getBoundingClientRect();const x0=r.width*origin[0]/100,y0=r.height*origin[1]/100,xf=r.width*x/100,yf=r.height*y/100;
 this.stage.append(ball);ball.style.left=xf+'px';ball.style.top=yf+'px';const dx=x0-xf,dy=y0-yf;const amp=Math.min(85,Math.max(34,r.height*.13));
 if(!this.reduced){this.rolling=ball.animate([{transform:'translate('+dx+'px,'+dy+'px) rotate(0deg)'},{offset:.44,transform:'translate('+dx*.54+'px,'+(dy*.54-amp)+'px) rotate(130deg)'},{offset:.77,transform:'translate('+dx*.23+'px,'+dy*.22+'px) rotate(230deg)'},{offset:.87,transform:'translate('+dx*.11+'px,-13px) rotate(279deg)'},{transform:'translate(0,0) rotate(340deg)'}],{duration:660,easing:'linear'});}
 this.schedule(675,onBounce);
 }
 returnBall(origin=[21,80]){const b=this.ball;if(!b)return;const r=this.stage.getBoundingClientRect(),x=parseFloat(b.style.left),y=parseFloat(b.style.top),x1=r.width*origin[0]/100,y1=r.height*origin[1]/100;if(!this.reduced)this.rolling=b.animate([{transform:'translate(0,0) rotate(0deg)'},{transform:'translate('+(x1-x)+'px,'+(y1-y)+'px) rotate(-620deg)'}],{duration:740,easing:'ease-out',fill:'forwards'});this.schedule(790,()=>{b.remove();if(this.ball===b)this.ball=null})}
};
