const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const M=require('../model.js'),P=require('../procurement.js');
function fixture(){
 const ids=new Map(),blobs=[];
 class Element{
  constructor(id=''){this.id=id;this._html='';this._text='';this.value='';this.valueAsNumber=NaN;this.events={};this.hidden=false;this.disabled=false;this.dataset={};}
  set innerHTML(html){this._html=html;this._text=html.replace(/<[^>]+>/g,' ');for(const token of html.matchAll(/<input\s[^>]+>/g)){const attrs=Object.fromEntries(Array.from(token[0].matchAll(/([\w-]+)="([^"]*)"/g),v=>[v[1],v[2]]));if(attrs.id){const e=new Element(attrs.id);e.value=attrs.value??'';e.valueAsNumber=e.value===''?NaN:Number(e.value);ids.set(e.id,e);}}}
  get innerHTML(){return this._html;}
  set textContent(t){this._text=t;}
  get textContent(){return this._text;}
  addEventListener(event,fn){this.events[event]=fn;}
  input(v){this.value=String(v);this.valueAsNumber=v===''?NaN:Number(v);this.events.input?.({target:this});}
  change(v){this.value=String(v);this.events.change?.({target:this});}
  click(){if(!this.disabled)this.events.click?.({target:this});}
  remove(){}
 }
 const get=id=>{if(!ids.has(id))ids.set(id,new Element(id));return ids.get(id);};
 const document={getElementById:get,createElement:()=>new Element(),body:{appendChild(){}}};
 const window={LoopProcurement:P};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','procurement-ui.js'),'utf8'),{window,document,Intl,Math,Number,Array,Object,String,Blob,URL:{createObjectURL:b=>{blobs.push(b);return 'blob:demo';},revokeObjectURL(){}},setTimeout:f=>f()});
 const ui=window.LoopProcurementUI,s=M.copy(M.DEFAULTS);ui.update(s,M.evaluate(s));
 return {get,blobs,ui,s};
}
test('procurement UI renders spend, qualification, recommendation and allocation',()=>{const f=fixture();assert.match(f.get('proc-metrics').innerHTML,/574,378 DKK/);assert.match(f.get('proc-metrics').innerHTML,/5,367.6/);assert.match(f.get('proc-recommend').innerHTML,/A 100%/);assert.match(f.get('proc-recommend').innerHTML,/lowest-TCO eligible strategy/i);assert.match(f.get('proc-recommend').innerHTML,/does not pass the baseline financial screen/);assert.match(f.get('proc-strategies').innerHTML,/B: Capacity/);assert.match(f.get('proc-allocation').innerHTML,/Supplier A/);assert.ok(f.ui.isValid());});
test('input edits change scorecard and shared financial inputs refresh dependent demand',()=>{const f=fixture();f.get('proc-concept').change('manual');assert.match(f.get('proc-spend-caption').textContent,/Staffed shared return/);f.s.adoption=50;f.ui.update(f.s,M.evaluate(f.s));assert.match(f.get('proc-metrics').innerHTML,/12,960/);f.get('proc-gates-quality').input(100);assert.match(f.get('proc-recommend').innerHTML,/No qualified sourcing strategy/);});
test('invalid inputs hide stale results and disable exports until corrected',()=>{const f=fixture();f.get('proc-weights-cost').input(20);assert.equal(f.get('proc-results').hidden,true);assert.equal(f.get('proc-analysis').hidden,true);assert.equal(f.get('proc-csv').disabled,true);assert.match(f.get('proc-error').textContent,/100%/);assert.equal(f.ui.isValid(),false);f.get('proc-weights-cost').input(35);assert.equal(f.get('proc-error').hidden,true);assert.equal(f.get('proc-results').hidden,false);f.ui.update(f.s,null);assert.match(f.get('proc-error').textContent,/financial model/);assert.equal(f.get('proc-brief').disabled,true);});
test('procurement snapshot roundtrip, reset, invalid data rejection and safe raw text handling',()=>{const f=fixture();f.get('proc-share').input(80);f.get('proc-s-1-price').input(6);let v=f.ui.snapshot();assert.equal(v.primaryShare,80);assert.equal(v.suppliers[1].price,6);f.ui.reset();assert.equal(f.get('proc-share').value,70);f.ui.restore(f.ui.validateSnapshot(v));assert.equal(f.get('proc-share').value,80);assert.equal(f.get('proc-s-1-price').value,'6');v.suppliers[0].name='<img src=x>';const clean=f.ui.validateSnapshot(v);assert.equal(clean.suppliers[0].name,P.DEFAULTS.suppliers[0].name);v.weights.cost=10;assert.throws(()=>f.ui.validateSnapshot(v));});
test('exports retain provenance, current scenarios, capacity and recommended allocation',async()=>{const f=fixture();f.get('proc-csv').click();const csv=await f.blobs[0].text();assert.match(csv,/Synthetic supplier grouping/);assert.match(csv,/B: Capacity/);assert.match(csv,/Recommended allocation/);assert.match(csv,/Illustrative not realised savings/);f.get('proc-brief').click();const md=await f.blobs[1].text();assert.match(md,/No actual spend, supplier quotes/);assert.match(md,/Gross order = acceptable demand/);assert.match(md,/does not pass the baseline financial screen/);assert.match(md,/No changes were applied to the financial model/);});

test('market evidence sensitivity reconciles zero price, listing and current assumptions',()=>{const f=fixture();assert.match(f.get('proc-market-sensitivity').innerHTML,/634,556 DKK/);assert.match(f.get('proc-market-sensitivity').innerHTML,/754,449 DKK/);assert.match(f.get('proc-market-sensitivity').innerHTML,/763,378 DKK/);assert.match(f.get('proc-market-decision').innerHTML,/339,356 DKK/);f.s.automated.cupCost=0;f.ui.update(f.s,M.evaluate(f.s));assert.match(f.get('proc-market-decision').innerHTML,/339,356 DKK/);});
