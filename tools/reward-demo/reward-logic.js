'use strict';
const rewardLogic = (() => {
 const DAY = 86400000;
 const campaign=Object.freeze({
   start:Date.UTC(2026,11,17),days:30,wagerCutoff:Date.UTC(2027,0,28,23,59),
   multiplier:10,spinDays:7,demoDailyMin:300,
   tiers:Object.freeze([[300,8],[1000,20],[3000,80],[10000,300],[30000,1000],[100000,3600]].map(Object.freeze))
 });
 const midnight=t=>Math.floor(t/DAY)*DAY;
 const end=campaign.start+campaign.days*DAY;
 const cutoff=midnight(campaign.wagerCutoff)+DAY;
 const empty=()=>({last:campaign.start,total:0,flow:0,daily:{},claims:[]});
 const amountOK=n=>Number.isSafeInteger(n)&&n>0&&n<=10000000;
 const active=t=>t>=campaign.start&&t<end;
 const validSample=(s,t)=>Number.isFinite(t)&&t>=s.last&&t>=campaign.start&&t<cutoff;
 const row=(s,t)=>s.daily[midnight(t)]??{};
 function deposit(s,t,amount){
   if(!validSample(s,t)||!active(t)||!amountOK(amount))return false;
   const key=midnight(t), r=s.daily[key]??={max:0,claimedAt:null};
   r.max=Math.max(r.max,amount);s.total+=amount;s.last=t;return true;
 }
 function wager(s,t,amount){
   if(!validSample(s,t)||!s.total||!amountOK(amount))return false;
   s.flow+=amount;s.last=t;return true;
 }
 function gift(s,t){
   const r=row(s,t);
   return !active(t)?'closed':r.claimedAt!=null?'claimed':r.max>=campaign.demoDailyMin?'ready':'locked';
 }
 const spinsAvailable=(s,t)=>Object.values(s.daily).filter(r=>r.claimedAt!=null&&r.claimedAt<=t&&t<r.claimedAt+campaign.spinDays*DAY).length;
 function claimGift(s,t){
   if(!validSample(s,t)||gift(s,t)!=='ready')return false;
   s.daily[midnight(t)].claimedAt=t;s.last=t;return true;
 }
 function tier(s,t,i){
   const spec=campaign.tiers[i];
   if(!spec)return 'locked';
   if(s.claims.includes(i))return 'claimed';
   if(t>=cutoff)return 'closed';
   if(s.total<spec[0])return 'locked';
   return s.flow>=spec[0]*campaign.multiplier?'ready':'flow';
 }
 function claimTier(s,t,i){
   if(!validSample(s,t)||tier(s,t,i)!=='ready')return false;
   s.claims.push(i);s.last=t;return true;
 }
 return Object.freeze({campaign,DAY,end,cutoff,midnight,empty,active,deposit,wager,gift,spinsAvailable,claimGift,tier,claimTier});
})();
