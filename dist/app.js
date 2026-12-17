'use strict';
const $=id=>document.getElementById(id);
const MS_DAY=86400000;
const campaign=Object.freeze({
 start:Date.UTC(2026,11,18),days:30,wagerCutoff:Date.UTC(2027,0,28,23,59),multiplier:10,spinDays:7,dailyTicketLimit:4,
 tiers:Object.freeze([[300,10],[1000,30],[3000,100],[10000,360],[30000,1000],[100000,3588]].map(Object.freeze))
});
const LAST_DAY=campaign.start+(campaign.days-1)*MS_DAY;
const total=campaign.tiers.reduce((sum,tier)=>sum+tier[1],0);
const u=n=>'US$'+n.toLocaleString('zh-CN'),prize=u,need=i=>campaign.tiers[i][0]*campaign.multiplier;
const {t,date:utcDate}=holidayLanguage;
const write=(key,value)=>document.querySelectorAll('[data-'+key+']').forEach(e=>e.textContent=value);
const sampleDays=()=>Math.floor((Date.now()-campaign.start)/MS_DAY)+1;
let noticeTimer;
function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>e.hidden=true,3200)}
write('total-number',u(total));
write('event-ticket-cap',campaign.days*campaign.dailyTicketLimit);
write('total-prize',prize(total));
function writeDates(){
 write('event-dates',t('{0} – {1}（UTC）',utcDate(campaign.start,true),utcDate(LAST_DAY,true)));
 write('event-short',t('{0} — {1}',utcDate(campaign.start),utcDate(LAST_DAY)));
 write('event-full',t('{0} 00:00 至 {1} 23:59（UTC），共 {2} 天。',utcDate(campaign.start,true),utcDate(LAST_DAY,true),campaign.days));
 write('wager-deadline',t('{0} 23:59（UTC）',utcDate(campaign.wagerCutoff,true)));
}
writeDates();
write('spin-valid',campaign.spinDays);
write('first-mark',u(campaign.tiers[0][0]));write('first-flow',u(need(0)));write('first-prize',prize(campaign.tiers[0][1]));
write('multiplier',campaign.multiplier);
const days=Array.from({length:campaign.days},(_,i)=>{
 const ts=campaign.start+i*MS_DAY,d=new Date(ts),e=document.createElement('span');e.className='date';
 e.textContent=(i===0||d.getUTCDate()===1)?(d.getUTCMonth()+1)+'.'+d.getUTCDate():String(d.getUTCDate());
 e.setAttribute('aria-label',utcDate(ts));$('dates').append(e);return e;
});
const tierLabels=campaign.tiers.map(([mark,r],i)=>{
 const e=document.createElement('div');e.className='tier';
 e.innerHTML='<div class="ice"><i class="ice-surface" aria-hidden="true"></i><span class="ice-state" data-icon="locked" aria-hidden="true"></span><b>'+prize(r)+'</b></div><div class="tier-label"><span></span> <strong>'+u(mark)+'</strong></div>';
 $('tiers').append(e);
 const row=$('ruleTiers').insertRow();[String(i+1),u(mark),prize(r),u(need(i))].forEach(v=>row.insertCell().textContent=v);
 return e.querySelector('.tier-label > span');
});
function render(){
  const n=sampleDays();
  write('day-summary',n<1?t('尚未开始 / 共 {0} 天',campaign.days):n>campaign.days?t('活动已结束'):t('第 {0} 天 / 共 {1} 天',n,campaign.days));
  write('days-remaining',n>campaign.days?'':t('· 还剩 {0} 天',campaign.days-Math.max(0,n)));
  const calendarDay=$('calendarToggle').querySelector('[data-day-summary]');
  if(holidayLanguage.current==='en'&&n>=1&&n<=campaign.days){
   const pieces=t('第 {0} 天 / 共 {1} 天','{CURRENT_DAY}',campaign.days).split('{CURRENT_DAY}');
   if(pieces.length===2){
    const emphasis=document.createElement('strong');emphasis.className='calendar-day-number';emphasis.textContent=String(n);
    calendarDay.replaceChildren(pieces[0],emphasis,pieces[1]);
   }
  }

  days.forEach((e,j)=>{
   e.setAttribute('aria-label',utcDate(campaign.start+j*MS_DAY));
   const today=j+1===n;e.classList.toggle('now',today);
   if(today)e.setAttribute('aria-current','date');else e.removeAttribute('aria-current');
  });
  tierLabels.forEach(label=>label.textContent=t('充值'));
}
document.querySelectorAll('[data-rules]').forEach(e=>e.addEventListener('click',()=>$('rulebook').showModal()));
document.querySelectorAll('[data-close]').forEach(e=>e.addEventListener('click',()=>$(e.dataset.close).close()));
$('ruleMore').addEventListener('click',()=>$('rulebook').close());
$('calendarToggle').addEventListener('click',()=>{const open=$('calendar').hidden;$('calendar').hidden=!open;$('calendarToggle').setAttribute('aria-expanded',String(open))});
let lastClockDay=sampleDays();
render();
setInterval(()=>{
 const day=sampleDays();
 if(lastClockDay!==day){lastClockDay=day;render()}
},1000);
// Audible autoplay, with a browser-activation fallback and a persistent off switch.
const seasonalTrack=new Audio('holiday-bgm-100s.mp3');
const soundControl=$('sound');
const soundPreferenceKey='bg-noel-music-off';
seasonalTrack.loop=true;
seasonalTrack.preload='none';
seasonalTrack.volume=.38;
let soundOff=false,waitingForSoundGesture=false,playingSound=false,soundAttempt=0;
try{soundOff=localStorage.getItem(soundPreferenceKey)==='1'}catch{}
function rememberSound(){
 try{localStorage.setItem(soundPreferenceKey,soundOff?'1':'0')}catch{}
}
function syncSoundControl(){
 soundControl.setAttribute('aria-pressed',String(playingSound));
 soundControl.setAttribute('aria-label',t(playingSound?'关闭圣诞音乐':'开启圣诞音乐'));
}
seasonalTrack.addEventListener('playing',()=>{
 if(soundOff){seasonalTrack.pause();return;}
 playingSound=true;waitingForSoundGesture=false;syncSoundControl()
});
for(const event of ['pause','ended','error']){
 seasonalTrack.addEventListener(event,()=>{playingSound=false;syncSoundControl()});
}
function startMusic(manual=false){
 if(soundOff)return;
 const attempt=++soundAttempt;
 seasonalTrack.play().catch(error=>{
  if(attempt!==soundAttempt||soundOff)return;
  waitingForSoundGesture=error.name==='NotAllowedError';
  if(manual&&error.name!=='AbortError')toast(t('音乐暂未开启，可以再试一次。'));
 });
}
function enableMusicOnGesture(event){
 if(!waitingForSoundGesture||soundOff||!event.isTrusted||soundControl.contains(event.target))return;
 if(event.type==='keydown'&&(event.repeat||['Escape','Tab','Shift','Control','Alt','Meta'].includes(event.key)))return;
 waitingForSoundGesture=false;startMusic();
}
document.addEventListener('click',enableMusicOnGesture,true);
document.addEventListener('keydown',enableMusicOnGesture,true);
soundControl.addEventListener('click',()=>{
 if(playingSound||!seasonalTrack.paused){
  soundOff=true;waitingForSoundGesture=false;++soundAttempt;seasonalTrack.pause();
  playingSound=false;syncSoundControl()
 }else{
  soundOff=false;waitingForSoundGesture=false;startMusic(true)
 }
 rememberSound()
});
syncSoundControl();
if(!soundOff)startMusic();
// Full garland in its own aspect ratio; both breakpoints crop the same design from the centre.
function makeGarland(){
 const draw=(tag,attrs,parent)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);parent.append(el);return el};
 const svg=draw('svg',{viewBox:'0 0 2026 67',width:2026,height:67,'aria-hidden':'true',focusable:'false'},$('lights'));
 const def=draw('defs',{},svg);
 const palette=['#FFD23F','#24EE89','#4DB8FF','#C08BFF','#FF5A5F'];
 palette.forEach((color,i)=>{const g=draw('radialGradient',{id:'bulbFill'+i,cx:'.36',cy:'.31',r:'.82'},def);
   draw('stop',{offset:'0%', 'stop-color':color},g);draw('stop',{offset:'62%','stop-color':color},g);
   draw('stop',{offset:'100%','stop-color':'#15253a','stop-opacity':'.8'},g);
 });
 const U=2025/15;
 function sag(i) {return i%2===0?37.1:30.4}
 function wireY(x){const n=Math.min(14,Math.floor(x/U)),u=(x-n*U)/U;return 1.3+4*sag(n)*u*(1-u)}
 let curve='M.5 1.3';for(let j=0;j<15;j++) curve+='q'+(U/2)+' '+(sag(j)*2)+' '+U+' 0 ';
 draw('path',{d:curve,fill:'none',stroke:'#0a2210','stroke-width':'1.68'},svg);
 const group=[draw('g',{class:'garland-blink garland-a'},svg),draw('g',{class:'garland-blink garland-b'},svg)];
 const wobble=[0,-.8,1.4,2.6,.4,-1.2,1.8];
 for(let i=0;i<45;i++){
   const x=24+i*45.15+wobble[i%wobble.length], y=wireY(x)+11.5;
   const j=i%5, c=palette[j], angle=[-11,14,-15,12,18][i%5];
   const wrap=draw('g',{transform:'translate('+x.toFixed(2)+' '+y.toFixed(2)+')'},group[i%2]);
   draw('circle',{r:'16.7',fill:c,opacity:'.137'},wrap);
   draw('circle',{r:'10.2',fill:c,opacity:'.20'},wrap);
   const light=draw('g',{transform:'rotate('+angle+')'},wrap);
   draw('rect',{x:'-3',y:'-12.6',width:'6',height:'5.7',rx:'1.45',fill:'#39403f'},light);
   draw('path',{d:'M-3.4-8.1Q-4.8-4.9-5.45-.8C-6.4 3.2-4.3 6.8-.2 7.1C3.7 7.1 5.9 4.7 5.5.6Q5-3.9 3.4-8.1Z',fill:'url(#bulbFill'+j+')'},light);
   draw('ellipse',{cx:'-2.1',cy:'-3.05',rx:'1.2',ry:'2.45',fill:'#fff',opacity:'.51',transform:'rotate(11 -2 -3)'},light);
 }
}
makeGarland();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('#tiers .tier').forEach((e,i)=>e.style.setProperty('--shimmer',(-i*.67)+'s'));
let snowfallId=0,snowPhase=0,snowCanvas;
function snow(){
 if(!snowCanvas){snowCanvas=document.createElement('canvas');snowCanvas.className='snow-overlay';snowCanvas.setAttribute('aria-hidden','true');document.body.append(snowCanvas)}
 const c=snowCanvas,context=c.getContext('2d');if(!context)return;
 function stamp(kind){
  const tile=document.createElement('canvas');tile.width=64;tile.height=64;const p=tile.getContext('2d');
  if(kind===0||kind===2){const g=p.createRadialGradient(32,32,0,32,32,30);
   if(kind===0){g.addColorStop(0,'rgba(231,247,255,.98)');g.addColorStop(.25,'rgba(230,247,255,.74)');g.addColorStop(.73,'rgba(184,220,255,.17)');}
   else{g.addColorStop(0,'rgba(243,252,255,.90)');g.addColorStop(.25,'rgba(213,238,255,.68)');g.addColorStop(.60,'rgba(166,204,246,.20)');}
   g.addColorStop(1,'rgba(167,213,255,0)');p.fillStyle=g;p.fillRect(0,0,64,64);
  }else{
   p.translate(32,32);p.scale(1.32,1.32);p.strokeStyle='rgba(204,234,255,.68)';p.lineWidth=2.1;p.lineCap='round';
   for(let i=0;i<6;i++){p.rotate(Math.PI/3);p.beginPath();p.moveTo(0,0);p.lineTo(0,-17);p.moveTo(0,-8);p.lineTo(-4,-13);p.moveTo(0,-8);p.lineTo(4,-13);p.stroke();}
   p.rotate(Math.PI/18);p.strokeStyle='rgba(243,252,255,.85)';p.lineWidth=.85;p.beginPath();p.moveTo(0,1);p.lineTo(0,-16);p.stroke();
   p.fillStyle='rgba(255,255,255,.87)';p.beginPath();p.arc(0,0,2,0,2*Math.PI);p.fill();
  }
  return tile;
 }
 const tiles=[stamp(0),stamp(1),stamp(2)];
 const groups=[{n:223,min:4.1,max:8.3,seconds:18,variation:24,drift:12,opacity:.85,stamp:0},{n:67,min:8.4,max:15.2,seconds:10,variation:16,drift:22,opacity:.98,stamp:1},{n:21,min:14,max:27,seconds:6,variation:10,drift:27,opacity:.80,stamp:2}];
 const batches=groups.map(g=>Array.from({length:g.n},()=>({x:Math.random(),p:Math.random(),size:g.min+Math.random()*(g.max-g.min),seconds:g.seconds+Math.random()*g.variation,osc:3+Math.random()*5,drift:g.drift*(.6+Math.random()),opacity:g.opacity*(.28+Math.random()*.72),rotation:Math.random()*Math.PI,turn:(Math.random()-.5)*.6,tile:tiles[g.stamp],kind:g.stamp})));
 let W=0,H=0,ratio=1;
 function size(){W=innerWidth;H=innerHeight;ratio=Math.min(2,devicePixelRatio||1);c.width=Math.round(W*ratio);c.height=Math.round(H*ratio);context.setTransform(ratio,0,0,ratio,0,0);}
 size();addEventListener('resize',size,{passive:true});
 function tick(ms){snowfallId=0;if(reduced.matches||document.hidden){context.clearRect(0,0,W,H);return;}if(!snowPhase)snowPhase=ms;const t=(ms-snowPhase)/1000;
  context.clearRect(0,0,W,H);
  const counts=W<760?[118,39,12]:groups.map(g=>g.n);
  batches.forEach((batch,j)=>{for(let i=0;i<counts[j];i++){const f=batch[i],y=((f.p+t/f.seconds)%1)*(H+54)-27,x=f.x*W+Math.sin(t*2/f.osc+f.p*8)*f.drift,z=f.size;
   const protectedCenter=y<340&&x>W*.29&&x<W*.77;context.globalAlpha=f.opacity*(protectedCenter ? .54 : 1);
   if(f.kind===1){context.save();context.translate(x,y);context.rotate(f.rotation+t*f.turn);context.drawImage(f.tile,-z/2,-z/2,z,z);context.restore();}
   else context.drawImage(f.tile,x-z/2,y-z/2,z,z);
  }});context.globalAlpha=1;snowfallId=requestAnimationFrame(tick);
 }
 function resume(){if(!snowfallId&&!reduced.matches&&!document.hidden)snowfallId=requestAnimationFrame(tick)}
 reduced.addEventListener('change',resume);document.addEventListener('visibilitychange',resume);resume()
}
snow();
const panel=$('calendar'), calendarBtn=$('calendarToggle');
let calendarMotion;
calendarBtn.addEventListener('click',()=>{
  const open=calendarBtn.getAttribute('aria-expanded')==='true';
  if(calendarMotion)calendarMotion.cancel();
  if(reduced.matches||!panel.animate)return;
  panel.hidden=false;
  const actual=panel.scrollHeight;
  calendarMotion=panel.animate(open?[{height:'0px',opacity:0},{height:actual+'px',opacity:1}]:[{height:actual+'px',opacity:1},{height:'0px',opacity:0}],{duration:300,easing:'ease',fill:'none'});
  panel.style.overflow='hidden';
  calendarMotion.onfinish=()=>{panel.hidden=!open;panel.style.overflow='';calendarMotion=null;if(open)document.querySelector('.today').scrollIntoView({behavior:'smooth',block:'start'})};
});
for(const detail of document.querySelectorAll('.faq details')){
 const trigger=detail.querySelector('summary'), p=detail.querySelector('p');let motion=null;
 trigger.addEventListener('click',e=>{
  if(reduced.matches||!p.animate)return;e.preventDefault();const closing=detail.open;
  if(motion){motion.cancel();motion=null;}if(!closing)detail.open=true;
  const h=p.scrollHeight;
  motion=p.animate(closing?[{height:h+'px',opacity:1},{height:'0px',opacity:0}]:[{height:'0px',opacity:0},{height:h+'px',opacity:1}],{duration:300,easing:'ease',fill:'none'});
  p.style.overflow='hidden';motion.onfinish=()=>{if(closing)detail.open=false;p.style.overflow='';motion=null};
 });
}


const langToggle=$('langToggle'), languageMenu=$('language');
const languageButtons=[...languageMenu.querySelectorAll('[data-lang]')];
function syncLanguagePicker(){
 const lang=holidayLanguage.current;
 langToggle.setAttribute('aria-label',t('语言：{0}',holidayLanguage.supported[lang]));
 languageMenu.setAttribute('aria-label',t('选择语言'));
 languageButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===lang)));
}
function showLanguagePicker(show,focus=false){
 languageMenu.hidden=!show;langToggle.setAttribute('aria-expanded',String(show));
 if(show)(languageMenu.querySelector('[aria-pressed=true]')??languageButtons[0]).focus();
 else if(focus)langToggle.focus();
}
langToggle.addEventListener('click',()=>showLanguagePicker(languageMenu.hidden));
languageButtons.forEach(button=>button.addEventListener('click',()=>{
 holidayLanguage.set(button.dataset.lang);
 syncLanguagePicker();writeDates();render();
 syncSoundControl();
 $('toast').hidden=true;
 showLanguagePicker(false,true);
}));
document.addEventListener('click',e=>{if(!languageMenu.hidden&&!languageMenu.contains(e.target)&&!langToggle.contains(e.target))showLanguagePicker(false)});
document.addEventListener('focusin',e=>{if(!languageMenu.hidden&&!languageMenu.contains(e.target)&&e.target!==langToggle)showLanguagePicker(false)});
document.addEventListener('keydown',e=>{
 if(languageMenu.hidden)return;
 if(e.key==='Escape'){e.preventDefault();showLanguagePicker(false,true)}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const i=languageButtons.indexOf(document.activeElement);languageButtons[(i+(e.key==='ArrowDown'?1:-1)+languageButtons.length)%languageButtons.length].focus()}
});
syncLanguagePicker();
syncSoundControl();

const phoneMode=matchMedia('(max-width:760px)');
if(phoneMode.matches) Array.from(document.querySelectorAll('.faq details')).slice(1).forEach(el=>el.open=false);
if('IntersectionObserver' in window){
 const dock=$('mobileAction');
 const observer=new IntersectionObserver(([entry])=>{const show=!entry.isIntersecting&&entry.boundingClientRect.bottom<0;dock.classList.toggle('shown',show);dock.inert=!show},{threshold:0});
 observer.observe(document.querySelector('.hero'));
}

// Original fixed-camera character animation. Only load the matching muted variant.
const stage=document.querySelector('.banner-background');
const heroVideo=document.createElement('video');
heroVideo.muted=true;heroVideo.defaultMuted=true;heroVideo.loop=true;heroVideo.playsInline=true;
heroVideo.preload='metadata';heroVideo.setAttribute('aria-hidden','true');stage.append(heroVideo);
function syncHero(){
 if(reduced.matches){heroVideo.pause();stage.classList.remove('video-ready');return}
 const src=phoneMode.matches?'hero-mobile-hd-toss.mp4':'hero-desktop-hd-toss.mp4';
 if(heroVideo.getAttribute('src')!==src){stage.classList.remove('video-ready');heroVideo.setAttribute('src',src);}
 if(!document.hidden)heroVideo.play().catch(()=>stage.classList.remove('video-ready'));
}
heroVideo.addEventListener('playing',()=>{if(!reduced.matches)stage.classList.add('video-ready')});
heroVideo.addEventListener('error',()=>stage.classList.remove('video-ready'));
reduced.addEventListener('change',syncHero);phoneMode.addEventListener('change',syncHero);
document.addEventListener('visibilitychange',()=>{if(document.hidden)heroVideo.pause();else syncHero()});
syncHero();
const mark=document.querySelector('.site-head .logo');
const glints=document.createElement('span');glints.className='crest-glints';glints.setAttribute('aria-hidden','true');
for(const [x,y,offset] of [[13,15,-.8],[27,4,-2.3],[39,26,-1.6],[50,14,-4.2],[70,46,-3.1],[29,77,-5.1]]){const s=document.createElement('i');s.style.left=x+'%';s.style.top=y+'%';s.style.animationDelay=offset+'s';glints.append(s)}mark.append(glints);

