const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/soapkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent.trim();
function setVal(el,v){el.value=v;el.dispatchEvent(new w.Event('input',{bubbles:true}))}
setTimeout(()=>{click($('#intro'));},80);
setTimeout(()=>{
 try{
  const SK=w.SoapKit;
  ok(!!SK,'API exposed');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip hides');
  ok(txt('#introTitle')==='SoapKit','intro title');
  ok($('.heroImg').getAttribute('src')==='soapkit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='soapkit-flatlay.webp','flatlay image');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(d.body.textContent),'no emoji/dingbats');
  ok(SK.OILS.length===6&&$$('#oilRows .oilRow').length===6,'6 oils rendered');
  ok(SK.PRESETS.length===5&&$$('#presetRow .chip').length===5,'5 presets');
  ok(SK.SCENTS.length===6&&$$('#scentGrid .scent').length===6,'6 scents');
  ok(SK.SAFETY.length===8&&$$('#safetyList .check').length===8,'8 safety checks');
  ok(SK.GUIDES.length===6&&$$('#guideGrid .guide').length===6,'6 guides');
  ok($$('#propGrid .prop').length===5,'5 property scores');
  // hand-checked default: 800g, 30/40/15/10/5/0, SAP .183/.135/.128/.134/.128
  // raw lye = 43.92+43.2+15.36+10.72+5.12 = 118.32; 5% superfat -> 112.404
  const r=SK.calc({oilTotal:800,blend:{coconut:30,olive:40,shea:15,sunflower:10,castor:5,neem:0},superfat:5,conc:33,frag:3,barWeight:100,prices:{oil:450,frag:3000,lye:120}});
  ok(Math.abs(r.rawLye-118.32)<0.01,'raw lye 118.32 got '+r.rawLye);
  ok(Math.abs(r.lye-112.404)<0.01,'lye 112.4 got '+r.lye);
  ok(Math.abs(r.water-228.2)<0.2,'water 228.2 got '+r.water);
  ok(r.frag===24,'fragrance 24g');
  ok(Math.abs(r.batch-1164.6)<0.3,'batch 1164.6 got '+r.batch);
  ok(r.bars===11,'11 bars');
  ok(Math.abs(r.cost-445.5)<0.6,'cost ~445.5 got '+r.cost);
  ok(Math.round(r.costBar)===40,'cost/bar 40 (445.49/11=40.50 rounds to 40)');
  ok(r.props.hard===38&&r.props.clean===20&&r.props.cond===60&&r.props.bubbly===25&&r.props.creamy===23,'props 38/20/60/25/23 got '+JSON.stringify(r.props));
  ok(r.warnings.length===0,'no warnings on default');
  // castile: 90 olive 10 castor, 800g: raw = 720*.135+80*.128=97.2+10.24=107.44
  const c=SK.calc({oilTotal:800,blend:{coconut:0,olive:90,shea:0,sunflower:0,castor:10,neem:0},superfat:5,conc:33,frag:0,barWeight:100,prices:{oil:450,frag:3000,lye:120}});
  ok(Math.abs(c.rawLye-107.44)<0.01,'castile raw lye 107.44');
  ok(c.warnings.some(x=>/olive/i.test(x)),'castile long-cure warning');
  // normalisation: blend summing to 50 scales to same lye as 100
  const n=SK.calc({oilTotal:800,blend:{coconut:15,olive:20,shea:7.5,sunflower:5,castor:2.5,neem:0},superfat:5,conc:33,frag:3,barWeight:100,prices:{oil:450,frag:3000,lye:120}});
  ok(Math.abs(n.lye-r.lye)<0.001&&n.totalPct===50,'blend normalisation');
  // warnings fire
  const bad=SK.calc({oilTotal:800,blend:{coconut:60,olive:20,shea:0,sunflower:0,castor:20,neem:0},superfat:0,conc:40,frag:6,barWeight:100,prices:{oil:450,frag:3000,lye:120}});
  ok(bad.warnings.length>=4,'harsh blend warns x'+bad.warnings.length);
  // default render
  ok(txt('#lyeG')==='112.4 g','lye shown 112.4 g');
  ok(txt('#waterG')==='228 g','water shown 228 g');
  ok(txt('#barsCount')==='11','bars shown 11');
  ok(txt('#statRack')==='2 batches','rack stat 2');
  ok($$('#cureGrid .batch').length===2,'2 sample batches');
  ok(d.body.textContent.includes('24 days to go'),'marigold 24 days left');
  ok(d.body.textContent.includes('Ready to use'),'castile ready');
  // preset click: Neem Herbal
  click($$('[data-preset="neem"]')[0]);
  ok(txt('#heroRecipe')==='Neem Herbal','preset loads');
  // neem blend raw: 240*.183+240*.135+80*.128+80*.134+40*.128+120*.139 = 43.92+32.4+10.24+10.72+5.12+16.68=119.08; *0.95=113.126
  ok(txt('#lyeG')==='113.1 g','neem lye 113.1 got '+txt('#lyeG'));
  click($$('[data-preset="gentle"]')[0]);
  ok(txt('#lyeG')==='112.4 g','back to gentle');
  // slider: oils to 400 halves lye
  setVal($('#oilTotal'),'400');
  ok(txt('#lyeG')==='56.2 g','400g oils lye 56.2 got '+txt('#lyeG'));
  setVal($('#oilTotal'),'800');
  // oil slider breaks 100 -> warning shows
  setVal($('[data-oil="coconut"]'),'50');
  ok($('#blendWarn').classList.contains('show'),'blend warning shows at 120%');
  setVal($('[data-oil="coconut"]'),'30');
  ok(!$('#blendWarn').classList.contains('show'),'blend warning clears');
  // scent click sets load
  click($$('[data-scent="3"]')[0]); // rose 2.5%
  ok(txt('#fragOut')==='2.5%','rose load 2.5%');
  ok(txt('#fragG')==='20 g','rose 20g at 800 oils');
  click($$('[data-scent="0"]')[0]);
  ok(txt('#fragG')==='24 g','marigold back to 24g');
  // add batch + XSS guard
  $('#batchName').value='<script>alert(1)</'+'script>';
  click($('#addBatch'));
  ok($$('#cureGrid .batch').length===3,'add batch -> 3');
  ok(!d.body.innerHTML.includes('<script>alert'),'batch name escaped');
  ok(txt('#statRack')==='3 batches','rack stat 3');
  // remove samples keeps user batch
  click($('#removeSamples'));
  ok($$('#cureGrid .batch').length===1,'remove samples keeps user batch');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('soapkit_v1'));
  ok(saved.batches.length===1&&saved.batches[0].sample===false,'persisted to localStorage');
  // safety tick
  const cb=$$('[data-safety]')[0];cb.checked=true;cb.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(txt('#safetyPlain').includes('1 of 8'),'safety counts 1 of 8');
  // price change flows to cost
  setVal($('#priceOil'),'900');
  ok(txt('#costLine').includes('oils ₹720'),'oil cost doubles');
  setVal($('#priceOil'),'450');
  // erase two-tap
  click($('#eraseAll'));
  ok($$('#cureGrid .batch').length===1,'first erase tap only arms');
  click($('#eraseAll'));
  ok($$('#cureGrid .batch').length===2,'second erase tap resets to samples');
  ok(txt('#lyeG')==='112.4 g','erase restores default recipe');
  ok(errors.length===0,'zero uncaught JS errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.stack)}
 console.log('PASS '+pass+' FAIL '+fail);
 if(fails.length)console.log(fails.map(f=>' - '+f).join('\n'));
 process.exit(fail?1:0);
},400);
