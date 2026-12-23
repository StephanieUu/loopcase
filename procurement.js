/* LoopCase V3: synthetic procurement scenario; no real supplier or purchase records. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.LoopProcurement=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x));
const DEFAULTS={
 concept:'automated',primaryShare:70,
 gates:{quality:97,onTime:90,maxLead:35,maxRisk:3},
 weights:{cost:35,quality:25,onTime:20,lead:10,risk:10},
 suppliers:[
 {id:'A',name:'Supplier A · simulated incumbent',price:8,freight:.5,pass:98,onTime:93,lead:20,risk:3,capacity:8000,qualification:0},
 {id:'B',name:'Supplier B · simulated challenger',price:7.3,freight:.7,pass:97,onTime:90,lead:30,risk:3,capacity:5000,qualification:3500},
 {id:'C',name:'Supplier C · simulated alternate',price:8.8,freight:.4,pass:99.5,onTime:98,lead:12,risk:1,capacity:10000,qualification:6000}
 ]
};
function number(v,label,min=0,max=1e12){if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw new Error(label+': enter a number from '+min+' to '+max+'.');return v;}
function validate(p){if(!p||!['manual','automated'].includes(p.concept))throw Error('Choose a staffed or automated scenario.');number(p.primaryShare,'Primary allocation',50,90);if(!Number.isInteger(p.primaryShare))throw Error('Primary allocation must be a whole percentage.');const g=p.gates,w=p.weights;
 number(g.quality,'Minimum pass rate',0,100);number(g.onTime,'Minimum on-time delivery',0,100);number(g.maxLead,'Maximum lead time',1,365);number(g.maxRisk,'Maximum supply risk',1,5);
 for(const k of ['cost','quality','onTime','lead','risk'])number(w[k],k+' weight',0,100);
 const weightTotal=Object.values(w).reduce((a,b)=>a+b,0);if(Math.abs(weightTotal-100)>1e-8)throw Error('Evaluation weights must sum to 100%.');
 if(!Array.isArray(p.suppliers)||p.suppliers.length!==3)throw Error('Three simulated suppliers are required.');
 p.suppliers.forEach((s,i)=>{for(const [k,min,max] of [['price',0,1e6],['freight',0,1e6],['pass',.1,100],['onTime',0,100],['lead',1,365],['risk',1,5],['capacity',0,1e9],['qualification',0,1e9]])number(s[k],'Supplier '+(i+1)+' '+k,min,max);if(s.id!==DEFAULTS.suppliers[i].id)throw Error('Unexpected supplier identifier.');});
 return p;
}
// Sums selected concept's addressable supplier-facing line items only; not full system TCO.
function spend(state,result,concept){const s=state[concept],o=result[concept],h=result.years;
 const categories=[
 {category:'Residual single-use cups',supplier:'Packaging vendor X',annual:o.residual*state.singleUnit,upfront:0},
 {category:'Replacement reusable cups',supplier:'Simulated incumbent A',annual:o.replaceCost,upfront:0},
 {category:'Washing services',supplier:'Wash service Y',annual:o.wash,upfront:0},
 {category:'Collection services',supplier:'Collection service Z',annual:o.collect,upfront:0},
 {category:'Collection equipment',supplier:'Equipment partner W',annual:0,upfront:s.equipment},
 {category:'Integration / readiness',supplier:'Integration partner V',annual:0,upfront:s.integration},
 {category:'Initial cup pool',supplier:'Simulated incumbent A',annual:0,upfront:s.pool}];
 const rows=categories.map(x=>({...x,total:x.annual*h+x.upfront}));const total=rows.reduce((a,x)=>a+x.total,0),annual=rows.reduce((a,x)=>a+x.annual,0),upfront=rows.reduce((a,x)=>a+x.upfront,0);
 const map=new Map();for(const r of rows)map.set(r.supplier,(map.get(r.supplier)||0)+r.total);
 const suppliers=[...map].map(([name,value])=>({name,value,share:total?100*value/total:0})).sort((a,b)=>b.value-a.value);
 return {rows,annual,upfront,total,suppliers,topShare:total?suppliers[0].share:null,hhi:total?suppliers.reduce((a,x)=>a+x.share*x.share,0):null};
}
// Pricing uses expected acceptable units, with gross purchases adjusted for a simulated pass rate.
function order(s,accepted,years){const gross=accepted/(s.pass/100);const annual=gross*(s.price+s.freight);
 return {accepted,gross,annual,tco:annual*years+(accepted>0?s.qualification:0),capacityOK:gross<=s.capacity+1e-9};}
function gateReasons(s,g){const reasons=[];if(s.pass<g.quality)reasons.push('Quality');if(s.onTime<g.onTime)reasons.push('On-time delivery');if(s.lead>g.maxLead)reasons.push('Lead time');if(s.risk>g.maxRisk)reasons.push('Supply risk');return reasons;}
function evaluate(state,result,p){validate(p);const o=result[p.concept],q=o.replacements,h=result.years,sp=spend(state,result,p.concept);
 const alternatives=p.suppliers.map(s=>({...s,order:order(s,q,h),reasons:gateReasons(s,p.gates)}));
 if(q<=0)return {spend:sp,demand:q,years:h,alternatives,strategies:[],recommended:null,incumbent:null,currentReplacementSpend:o.replaceCost*h};
 // Relative cost/lead scores compare the same full-volume indicative scope, even when capacity is insufficient.
 const costs=alternatives.map(s=>s.order.tco),leads=alternatives.map(s=>s.lead);
 const inverse=(v,vs)=>Math.max(...vs)===Math.min(...vs)?100:100*(Math.max(...vs)-v)/(Math.max(...vs)-Math.min(...vs));
 for(const s of alternatives){
  s.criteria={cost:inverse(s.order.tco,costs),quality:s.pass,onTime:s.onTime,lead:inverse(s.lead,leads),risk:100*(5-s.risk)/4};
  s.score=Object.entries(p.weights).reduce((a,[k,w])=>a+s.criteria[k]*w/100,0);
  s.singleEligible=s.reasons.length===0&&s.order.capacityOK;
 }
 const strategies=[];
 function strategy(alloc){const parts=alloc.map(([s,share])=>({supplier:s,share,order:order(s,q*share,h)}));
 const reasons=parts.flatMap(x=>[...x.supplier.reasons.map(reason=>x.supplier.id+': '+reason),...(!x.order.capacityOK?[x.supplier.id+': Capacity']:[])]);
 const tco=parts.reduce((a,x)=>a+x.order.tco,0);
 const quality=parts.reduce((a,x)=>a+x.share*x.supplier.pass,0),onTime=parts.reduce((a,x)=>a+x.share*x.supplier.onTime,0);
 const maxLead=Math.max(...parts.map(x=>x.supplier.lead)),maxRisk=Math.max(...parts.map(x=>x.supplier.risk));
 return {name:parts.map(x=>x.supplier.id+' '+Math.round(x.share*100)+'%').join(' / '),parts,tco,quality,onTime,maxLead,maxRisk,reasons,eligible:reasons.length===0,concentration:Math.max(...parts.map(x=>x.share))*100};}
 for(const s of alternatives)strategies.push(strategy([[s,1]]));
 const share=p.primaryShare/100;
 for(const a of alternatives)for(const b of alternatives)if(a.id!==b.id&&(share!==.5||a.id<b.id))strategies.push(strategy([[a,share],[b,1-share]]));
 // Strategy score uses the strategy's own cost and worst lead/risk, with the same explicit weighted criteria.
 const allCosts=strategies.map(s=>s.tco),allLeads=strategies.map(s=>s.maxLead);
 for(const s of strategies){const values={cost:inverse(s.tco,allCosts),quality:s.quality,onTime:s.onTime,lead:inverse(s.maxLead,allLeads),risk:100*(5-s.maxRisk)/4};s.criteria=values;s.score=Object.entries(p.weights).reduce((a,[k,w])=>a+values[k]*w/100,0);}
 const incumbent=strategies[0];
 strategies.sort((a,b)=>Number(b.eligible)-Number(a.eligible)||b.score-a.score||a.tco-b.tco||a.name.localeCompare(b.name));
 const recommended=strategies.find(s=>s.eligible)||null;
 const cheapestEligible=strategies.filter(s=>s.eligible).sort((a,b)=>a.tco-b.tco||b.score-a.score||a.name.localeCompare(b.name))[0]||null;
 return {spend:sp,demand:q,years:h,alternatives,strategies,recommended,cheapestEligible,incumbent,currentReplacementSpend:o.replaceCost*h};
}
return {DEFAULTS,copy,validate,spend,order,evaluate};
});
