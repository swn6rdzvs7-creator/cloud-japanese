"use strict";
window.TokyoAudio=class{
 constructor(cfg){this.cfg=cfg;this.context=null;this.tick=0;}
 start(){try{if(!this.context){const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;this.context=new C();const c=this.context;this.mix={};for(const k of ['rain','music','fx']){this.mix[k]=c.createGain();this.mix[k].connect(c.destination)}const buffer=c.createBuffer(1,c.sampleRate*4,c.sampleRate),d=buffer.getChannelData(0);let last=0;for(let i=0;i<d.length;i++){last=(last-.05*last)+(Math.random()-.5)*.17;d[i]=last*.55+(Math.random()-.5)*.19}const rain=c.createBufferSource();rain.buffer=buffer;rain.loop=true;rain.connect(this.mix.rain);rain.start();this.timer=setInterval(()=>{if(!this.cfg.on||document.hidden)return;const tones=[220,277.18,329.63,415.3,293.66,329.63,369.99,277.18];this.note(tones[this.tick++%8],2.1,'music',.07,'triangle');if(this.tick%4===1)this.note(tones[(this.tick-1)%8]/2,2.6,'music',.06,'sine')},1050);}this.context.resume().catch(()=>{});this.levels();return true}catch{return false}}
 levels(){if(!this.context||!this.mix)return;for(const k of ['rain','music','fx'])this.mix[k].gain.setTargetAtTime(this.cfg.on?this.cfg[k]*(k==='rain'?this.cfg.outside?.26:.14:.7):0,this.context.currentTime,.09)}
 note(freq,d,len,volume=.16,type='sine',delay=0){try{if(!this.context||!this.cfg.on)return;const c=this.context,t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.frequency.value=freq;o.type=type;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(this.mix[len]);o.start(t);o.stop(t+d+.02)}catch{}}
 fx(name){const spec={tap:[[620,.11]],take:[[480,.12],[761,.13,.065]],firework:[[73,.50],[57,.42,.14],[445,.10,.29]],phone:[[523,.28],[784,.38,.12]],door:[[85,.25],[124,.13,.13]],step:[[112,.12],[90,.14,.19]],bell:[[659,.45],[988,.51,.14]],chew:[[170,.095],[155,.09,.12],[195,.12,.26]],rustle:[[1120,.13],[850,.12,.06],[1320,.09,.12]],happy:[[392,.28],[523,.24,.1],[659,.38,.19]]};for(const [f,d,w] of spec[name]||spec.tap)this.note(f,d,'fx',name==='firework'?.075:name==='step'?.09:.12,name==='door'||name==='rustle'?'triangle':'sine',w||0)}
 voiceLabel(word){return Object.hasOwn(window.TokyoSynth||{},word)?'听合成发音':'听真人发音'}
 hasVoice(word){return Object.hasOwn(window.TokyoVoice||{},word)}

 speak(word,onFail){try{
   const seq=this.clipSeq=(this.clipSeq||0)+1;if(this.clip)this.clip.pause();
   const path=window.TokyoVoice?.[word];if(!path||!this.hasVoice(word))return false;
   if(!this.clip){this.clip=document.createElement('audio');this.clip.id='japanese-audio';this.clip.hidden=true;this.clip.preload='none';document.body.append(this.clip)}
   const clip=this.clip;clip.src=path;clip.volume=this.cfg.voice;clip.play().catch(()=>{if(this.clipSeq===seq)onFail?.()});return true;
 }catch{return false}}
};
