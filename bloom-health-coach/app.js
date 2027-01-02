{
const PROJECT='uwcglsiifjkfmhzefuci',LINK='https://rw09xo.flexi-funnels.com/daily-food-check-in#';
const $=i=>document.getElementById(i);
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const n in a){if(n==='on')e.onclick=a[n];else if(n==='c')e.className=a[n];else if(n==='html')e.innerHTML=a[n];else if(a[n]!=null&&a[n]!==false)e.setAttribute(n,a[n])}e.append(...k.flat().filter(x=>x!=null&&x!==false));return e};
const A=x=>Array.isArray(x)?x.map(String):x?[String(x)]:[],ul=x=>el('ul',{},A(x).map(t=>el('li',{},t)));
const PROB=['High BP','High sugar / diabetes','Pre-diabetes','PCOS / PCOD','Thyroid','Weight gain / belly fat','High cholesterol','Fatty liver','Gas, acidity or constipation','Joint pain','Poor sleep','Hair fall / skin','Low energy','Irregular periods','Low BP'];
const SAFE=[['preg','Pregnant'],['bf','Breastfeeding'],['kid','Kidney problem'],['heart','Heart problem'],['dm','Takes insulin or sugar tablets'],['bpm','Takes BP tablets'],['thin','Blood thinner'],['ed','Past eating disorder'],['pain','Chest pain, breathlessness, fainting or vision change now']];
const chips=(box,list,pre)=>$(box).append(...list.map((x,i)=>{const [v,t]=Array.isArray(x)?x:[x,x];return el('label',{},el('input',{type:'checkbox',id:pre+i,value:v}),el('span',{},t))}));
chips('problems',PROB,'p');chips('safety',SAFE,'s');
const FIELDS=['name','phone','age','sex','height','weight','waist','lang','other','sys_','dia','fbs','pps','hba','labs','meds','allergy','history','diet','region','today','water','sleep','stress','energy','move','work','goal','hard'];
let DATA=null,editing=null,view=null;
/* form */
const ticked=b=>[...$(b).querySelectorAll('input:checked')].map(x=>x.value);
const read=()=>{const o={};FIELDS.forEach(k=>o[k]=$(k).value.trim());o.problems=ticked('problems');o.safety=ticked('safety');return o};
const fill=o=>{FIELDS.forEach(k=>{if(k!=='lang'||o[k])$(k).value=o[k]??($(k).tagName==='SELECT'?$(k).options[0].value:'')});['problems','safety'].forEach(b=>$(b).querySelectorAll('input').forEach(x=>x.checked=(o[b]||[]).includes(x.value)));check()};
const bmi=o=>{const h=+o.height/100,w=+o.weight;return h&&w?w/h/h:null};
/* fixed safety rules: these never depend on the AI */
function flags(o){
  const u=[],d=[],has=k=>o.safety.includes(k),s=+o.sys_,i=+o.dia,f=+o.fbs,p=+o.pps,h=+o.hba,b=bmi(o),g=+o.age;
  if(has('pain'))u.push('Chest pain, breathlessness, fainting or vision change now: call 112 or go to hospital immediately.');
  if(s>=180||i>=120)u.push('BP is 180/120 or above: rest 5 minutes and check again. If it is still high, see a doctor today. With chest pain, weakness, breathlessness or trouble speaking, call 112.');
  if(has('preg')&&(s>=140||i>=90))u.push('High BP in pregnancy: contact the pregnancy doctor today. If 160/110 or above, or with headache, vision change or swelling, go to hospital now.');
  if((f&&f<70)||(p&&p<70))u.push('Sugar is below 70: treat low sugar now, recheck in 15 minutes and inform the doctor.');
  if(f>=300||p>=300)u.push('Sugar is 300 or above: contact the doctor today. With vomiting, drowsiness or fast breathing, call 112.');
  if(!u.length&&(s>=140||i>=90))d.push('BP is 140/90 or above. The client needs a doctor review along with lifestyle changes.');
  if(s&&s<90)d.push('BP is low. Do not cut salt. Ask the doctor first.');
  if(f>=126||p>=200||h>=6.5)d.push('Sugar is in the diabetes range. A doctor must confirm and guide treatment.');
  else if(f>=100||h>=5.7)d.push('Sugar is above normal. Suggest a doctor visit and a repeat test.');
  if(has('dm'))d.push('Takes sugar medicine: eating fewer carbs can drop sugar too low. The doctor must know about the food change. No fasting and no skipped meals.');
  if(has('bpm'))d.push('Takes BP medicine: BP may fall as habits improve. Track BP and let the doctor adjust tablets.');
  if(has('kid'))d.push('Kidney problem: protein, potassium and water limits must come from the kidney doctor. Protein reminders are switched off.');
  if(has('heart'))d.push('Heart problem: doctor clearance is needed before exercise.');
  if(has('thin'))d.push('Blood thinner: keep green leafy vegetables steady, and ask the doctor before any change or supplement.');
  if(has('preg')||has('bf'))d.push('Pregnant or breastfeeding: no weight loss plan and no fasting. Work with her doctor.');
  if(has('ed'))d.push('Past eating disorder: no weight targets and no photo tracking of food. Refer to a doctor or mental health professional.');
  if(g&&g<18)d.push('Below 18 years: a paediatrician and the parents must be involved.');
  if(b&&b<18.5)d.push('Underweight: no weight loss. Find the reason with a doctor.');
  return{u,d}
}
const need=o=>{const n=o.safety.includes('kid')?['veg']:['veg','protein'],t=o.problems.join();if((/High BP/.test(t)||+o.sys_>=130||+o.dia>=80)&&!(+o.sys_&&+o.sys_<90))n.push('lowsalt');if(/sugar|diabetes|PCOS/.test(t)||+o.fbs>=100||+o.hba>=5.7)n.push('nosugar');return n};
function flagBox(f){return[f.u.length?el('div',{c:'msg bad'},el('h3',{style:'margin-bottom:6px;color:var(--red)'},'Doctor first'),ul(f.u)):null,f.d.length?el('div',{c:'msg'},el('h3',{style:'margin-bottom:6px'},'Keep in mind'),ul(f.d)):null].filter(Boolean)}
function check(){const f=flags(read());$('flags').replaceChildren(...flagBox(f));$('seenwrap').hidden=!f.u.length;if(!f.u.length)$('seen').checked=false}
$('form').addEventListener('input',()=>{check();save()});
const save=()=>{try{sessionStorage.setItem('draft',JSON.stringify({o:read(),e:editing}))}catch(e){}};
$('clear').onclick=()=>{$('form').reset();$('pres').hidden=true;document.querySelectorAll('.got').forEach(e=>e.classList.remove('got'));editing=null;$('ftitle').textContent='New client session';$('only').hidden=true;check();save()};
const QS=[...document.querySelectorAll('#form label[for],#form legend')].filter(l=>l.getAttribute('for')!=='lang').map(l=>{const sm=(l.querySelector('small')?.textContent||'').trim();return[l.firstChild.textContent.trim(),/Tap all|added for you/.test(sm)?'':sm,l.tagName==='LEGEND'?(l.nextElementSibling.id==='problems'?PROB:SAFE.map(x=>x[1])):null]});
$('copyq').onclick=()=>{const q=['Please answer these questions so that I can prepare your plan. Reply with the same numbers, like: 1. Lakshmi',''];QS.forEach((x,i)=>{q.push(`${i+1}. ${x[0]}${x[1]?' ('+x[1]+')':''}`);if(x[2])q.push('   '+x[2].join(', '))});copy(q.join('\n'),$('copyq'))};
$('pfill').onclick=()=>{
  const t=$('ptext').value,show=(bad,...k)=>{$('pres').hidden=false;$('pres').className='msg'+(bad?' bad':'');$('pres').replaceChildren(...k)};
  if(!t.trim()){show(true,'Please paste the client\'s answers in the box first.');return}
  const x=Paste.parse(t,QS,PROB,SAFE.map(y=>y[1]));
  if(x.count<2){show(true,'I could not find answers in this message. Please copy the client\'s full reply, with the numbers, and paste again.');return}
  const old=$('name').value.trim();if(!editing&&old&&x.v.name&&old.toLowerCase()!==x.v.name.toLowerCase()){$('form').querySelectorAll('input:not([type=checkbox]),select,textarea').forEach(e=>{if(e.id!=='ptext')e.tagName==='SELECT'?e.selectedIndex=0:e.value=''});$('form').querySelectorAll('input[type=checkbox]').forEach(e=>e.checked=false)}
  document.querySelectorAll('.got').forEach(e=>e.classList.remove('got'));
  for(const k in x.v)if($(k)){$(k).value=x.v[k];if(x.v[k])$(k).classList.add('got')}
  for(const b of['problems','safety'])if(x.asked[b])$(b).querySelectorAll('input').forEach(e=>e.checked=x[b].includes(e.value));
  $('consent').checked=false;$('seen').checked=false;check();save();$('ptext').value='';
  show(false,el('b',{},`Filled ${x.count} answers. The filled boxes are green. Please check them once before you make the plan.`),x.miss.length||x.note.length?el('div',{style:'margin-top:8px'},el('b',{},'Please look at these'),ul([...(x.miss.length?['Not found: '+x.miss.join(', ')]:[]),...x.note])):'');
  $('pres').scrollIntoView({block:'nearest'});
};
async function copy(t,b){const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){const a=el('textarea',{rows:8});a.value=t;ask('Copy this text',a,null);a.select()}setTimeout(()=>b.textContent=o,1800)}

/* database through the Supabase connector */
const sysmsg=(t,bad)=>{$('sys').hidden=!t;$('sys').className='msg'+(bad?' bad':'');$('sys').textContent=t||''};
const BASE='https://uwcglsiifjkfmhzefuci.supabase.co/',KEY='sb_publishable_UQ8ob8xuKHptetSoXYlEgg_XQISgHpz'; // public key: gives no access without login
let ses=null;try{ses=JSON.parse(sessionStorage.getItem('bloom_s'))}catch(e){}
const keepS=x=>{ses=x&&{a:x.access_token,r:x.refresh_token,t:Date.now()+(x.expires_in-60)*1000};try{ses?sessionStorage.setItem('bloom_s',JSON.stringify(ses)):sessionStorage.removeItem('bloom_s')}catch(e){}};
const post=async(u,b,auth)=>{const r=await fetch(BASE+u,{method:'POST',headers:{apikey:KEY,'content-type':'application/json',...(auth?{authorization:'Bearer '+ses.a}:{})},body:JSON.stringify(b)});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}if(!r.ok)throw{code:r.status,why:j&&(j.why||j.error_code)};return j};
let ref=null;
async function fresh(){if(!ses)throw{code:401};if(Date.now()>ses.t){ref=ref||post('auth/v1/token?grant_type=refresh_token',{refresh_token:ses.r}).finally(()=>ref=null);keepS(await ref)}}
async function coach(a,p={}){
  try{await fresh();
    const by=new TextEncoder().encode(JSON.stringify(p));let s='';for(let i=0;i<by.length;i+=8192)s+=String.fromCharCode(...by.subarray(i,i+8192));
    return await post('rest/v1/rpc/coach_web',{a,b64:btoa(s)},true);
  }catch(e){if([400,401,403].includes(e.code)){bye();throw{code:'login'}}throw e}
}
const why=e=>e&&e.code==='login'?'Please log in again.':'Client storage did not answer. Check your internet and press Refresh. After a quiet week it may be sleeping: open Supabase and press Restore on "Bloom Health Clients".';
function draft(){let d=null;try{d=JSON.parse(sessionStorage.getItem('draft'))}catch(e){}if(d&&d.o){fill(d.o);editing=d.e||null;if(editing){$('only').hidden=false;$('ftitle').textContent='Update '+d.o.name}}}
function bye(all){keepS(null);DATA=null;view=null;if(all){try{sessionStorage.removeItem('draft')}catch(e){}editing=null;$('form').reset();$('pres').hidden=true;$('flags').replaceChildren();prog('')}$('dlg').close();['clist','flist','tlist','plan'].forEach(i=>$(i).replaceChildren());[...TABS,'plan'].forEach(k=>$(k).hidden=true);$('nav').hidden=$('top').hidden=true;$('login').hidden=false}
async function enter(){$('login').hidden=true;$('nav').hidden=$('top').hidden=false;$('le').hidden=true;tab(TABS.includes(location.hash.slice(1))?location.hash.slice(1):'analyse');draft();await load()}
let first1=false;
$('sw').onclick=()=>{first1=!first1;$('cw').hidden=!first1;$('co').required=first1;$('lh').textContent=first1?'Create your password':'Log in';$('pl').textContent=first1?'New password (10 letters or more)':'Password';$('pw').autocomplete=first1?'new-password':'current-password';$('lb').textContent=first1?'Create and log in':'Log in';$('sw').textContent=first1?'I already have a password':'First time? Create password';$('le').hidden=true};
$('lf').onsubmit=async ev=>{ev.preventDefault();$('lb').disabled=true;$('le').hidden=true;const email=$('em').value.trim(),password=$('pw').value;
  try{if(first1){if(password.length<10)throw{why:'password'};await post('functions/v1/setup-login',{email,password,code:$('co').value});$('sw').click()}
    keepS(await post('auth/v1/token?grant_type=password',{email,password}));$('pw').value='';$('co').value='';await enter();
  }catch(e){$('le').hidden=false;$('le').textContent=e.why==='password'?'Please use 10 or more letters or numbers in the password.':e.why==='code'?'The email or setup code is not right, or the code was already used.':e.code===400?'Email or password is not right.':e.code===429?'Too many tries. Please wait a few minutes.':'It did not work. Please check your internet and try again.'}
  $('lb').disabled=false};
$('out').onclick=async()=>{try{await fresh();await post('auth/v1/logout?scope=local',{},true)}catch(e){}bye(true)};
async function load(){try{DATA=await coach('list');sysmsg('');render()}catch(e){console.error(e&&e.code,e&&e.message);sysmsg(why(e),true)}}
document.querySelectorAll('[data-ref]').forEach(b=>b.onclick=async()=>{b.disabled=true;await load();b.disabled=false});

const prog=(t,bad)=>{$('prog').hidden=!t;$('prog').className='msg'+(bad?' bad':'');$('prog').textContent=t||''};
const SLOT={breakfast:'Breakfast',lunch:'Lunch',snack:'Evening snack',dinner:'Dinner'};
let busy=false;
$('form').onsubmit=async ev=>{
  ev.preventDefault();if(busy)return;const o=read(),f=flags(o),no=Brain.stop(o);
  if(f.u.length&&!$('seen').checked){$('flags').scrollIntoView({block:'center'});prog('This client needs a doctor first. Tick the box after you have told them.',true);return}
  if(no){prog(no,true);return}
  if(/[^\u0000-\u024f\u2000-\u206f]/.test(o.allergy.replace(/[^\p{L}]/gu,''))&&!/[a-z]{3}/i.test(o.allergy)){prog('Please write the food allergy in English, so that the unsafe food is removed.',true);$('allergy').focus();return}
  if(!$('consent').checked){prog('Please ask the client for permission and tick the box above.',true);return}
  const m=Brain.make(o,f);if(m.error){prog(m.error,true);return}
  busy=true;$('go').disabled=true;prog('Making and saving the plan.');
  const n=need(o),rec={name:o.name,phone:tel(o.phone),lang:o.lang,intake:o,plan:{a:m.a,p:m.p,made:new Date().toISOString()},tracker:{meals:m.meals,need:n,bp:n.includes('lowsalt')||+o.sys_>0||o.safety.includes('bpm'),sugar:n.includes('nosugar')||o.safety.includes('dm')}};
  if(editing)rec.id=editing;
  try{const c=await coach('save',rec);prog('');$('clear').click();await load();if(DATA)open_(c.id)}catch(e){prog('The plan is not saved. Your answers are still here. '+why(e),true)}
  busy=false;$('go').disabled=false;
};
$('only').onclick=async()=>{const o=read();if(!o.name||!editing)return;$('only').disabled=true;if(await act('save',{id:editing,name:o.name,phone:tel(o.phone),lang:o.lang,intake:o})){$('clear').click();tab('clients')}$('only').disabled=false};
const tel=p=>{let d=p.replace(/\D/g,'').replace(/^0+/,'');return d.length===10?'91'+d:d};
const shown=p=>p?'+'+p:'No number';
const wa=(c,t)=>`https://wa.me/${c.phone||''}?text=${encodeURIComponent(t)}`;
const url=c=>LINK+c.token,first=c=>c.name.split(' ')[0],noTrack=c=>(c.intake.safety||[]).includes('ed');
const INV={en:c=>`Hello ${first(c)}, this is Dr. Preethi. 🙏\nThis is your daily food link. Just click a photo of your meal. That's all! 🌿\n${url(c)}\nPlease do not share this link with others.`,
 kn:c=>`ನಮಸ್ಕಾರ ${first(c)}, ನಾನು ಡಾ. ಪ್ರೀತಿ. 🙏\nಇದು ನಿಮ್ಮ ದಿನದ ಊಟದ ಲಿಂಕ್. ಊಟದ ಫೋಟೋ ತೆಗೆಯಿರಿ. ಅಷ್ಟೇ! 🌿\n${url(c)}\nಈ ಲಿಂಕ್ ಅನ್ನು ಬೇರೆಯವರಿಗೆ ಕಳುಹಿಸಬೇಡಿ.`,
 hi:c=>`नमस्ते ${first(c)}, मैं डॉ. प्रीति। 🙏\nयह आपका रोज़ का खाने का लिंक है। बस अपने खाने की फोटो लीजिए। इतना ही! 🌿\n${url(c)}\nयह लिंक किसी और को मत भेजिए।`};
const REM={en:c=>`Hello ${first(c)}, you didn't share what you did today. 😊 No need to be afraid to share. Ate junk food? It's okay! Share it, and we will fix it together. 🌿\n${url(c)}`,
 kn:c=>`ನಮಸ್ಕಾರ ${first(c)}, ಇವತ್ತು ಏನು ತಿಂದಿರಿ ಎಂದು ನೀವು ಹಂಚಿಕೊಳ್ಳಲಿಲ್ಲ. 😊 ಹೆದರಬೇಡಿ. ಜಂಕ್ ಫುಡ್ ತಿಂದಿರಾ? ಪರವಾಗಿಲ್ಲ! ಹಂಚಿಕೊಳ್ಳಿ, ಒಟ್ಟಿಗೆ ಸರಿ ಮಾಡೋಣ. 🌿\n${url(c)}`,
 hi:c=>`नमस्ते ${first(c)}, आज आपने क्या खाया, यह शेयर नहीं किया। 😊 डरने की बात नहीं है। जंक फूड खाया? कोई बात नहीं! शेयर कीजिए, साथ मिलकर ठीक करेंगे। 🌿\n${url(c)}`};

/* plan view */
const td=(l,...x)=>el('td',{'data-l':l},...x),sec=(h,...k)=>el('div',{c:'sec'},el('h3',{},h),...k);
function open_(id){view=DATA.clients.find(c=>c.id===id);showPlan(view)}
function showPlan(c){
  const a=c.plan.a,p=c.plan.p,o=c.intake,b=bmi(o),f=flags(o);
  if(!p){sysmsg('This client has no plan yet. Press Edit and make the plan.',true);return}
  const nums=[['BMI',b&&b.toFixed(1)],['BP',o.sys_&&o.dia&&o.sys_+'/'+o.dia],['Fasting sugar',o.fbs],['After food',o.pps],['HbA1c',o.hba&&o.hba+'%'],['Waist',o.waist&&o.waist+' cm']].filter(x=>x[1]);
  const pdf=el('button',{c:'btn',on:()=>makePdf(c,pdf)},'Download client PDF');
  $('plan').replaceChildren(
   el('div',{c:'row'},el('button',{c:'btn b',on:()=>tab('clients')},'Back to my clients'),pdf,pptBtn(c,'btn b')),
   el('div',{c:'hero'},el('h2',{},c.name+(c.no?' (Client '+c.no+')':'')),el('p',{style:'margin-top:8px'},a.summary||''),el('div',{c:'big3'},nums.map(n=>el('div',{},el('b',{},String(n[1])),n[0])))),
   ...flagBox(f),
   sec('What is happening in the body',el('div',{c:'grid'},(a.body||[]).map(x=>el('div',{},el('h3',{style:'margin-bottom:6px'},x.problem),el('p',{},x.inside),x.link?el('p',{},x.link):null)))),
   sec('Root causes (GONI3)',el('ul',{},(a.roots||[]).map(r=>el('li',{},el('b',{},r.cause+': '),r.why)))),
   sec('Each problem separately',el('div',{c:'grid'},(a.separate||[]).map(x=>el('div',{},el('h3',{style:'margin-bottom:6px'},x.problem),el('p',{},x.focus),el('b',{},'Eat'),ul(x.eat),el('b',{},'Avoid'),ul(x.avoid))))),
   sec((a.separate||[]).length>1?'Both together: what to follow':'Main rules',el('table',{c:'stack'},el('tbody',{},(a.combine||[]).map(x=>el('tr',{},el('td',{style:'font-weight:600;width:34%'},x.point),td('Do',x.do)))))),
   sec('Meals for the client',el('p',{},el('b',{},'Morning: '),p.morning||''),el('table',{c:'stack'},el('thead',{},el('tr',{},['Meal','Eat','Or choose','Why'].map(h=>el('th',{},h)))),el('tbody',{},p.meals.map(m=>el('tr',{},el('td',{},el('b',{},SLOT[m.slot]),el('br'),m.time||''),td('Eat',m.eat),td('Or',A(m.options).join(' / ')),td('Why',m.why||'')))))),
   el('div',{c:'grid',style:'margin-top:20px'},[['Eat more',p.eat_more],['Stop or reduce',p.stop],['How to eat',p.how],['Move',p.move],['Sleep',p.sleep],['Calm the mind',p.calm]].map(x=>el('div',{},el('h3',{style:'margin-bottom:6px'},x[0]),ul(x[1])))),
   sec('Step by step for 4 weeks',el('div',{c:'grid'},(p.weeks||[]).map(w=>el('div',{},el('h3',{style:'margin-bottom:6px'},w.title),ul(w.do))))),
   sec('For your one-to-one session',el('ol',{},A(a.session).map(x=>el('li',{},x))),A(a.ask).length?el('div',{},el('b',{},'Still to ask'),ul(a.ask)):null),
   sec('Doctor visit and tests',ul(a.doctor)),
   sec('Send to client',el('p',{},'Please read the plan once before you send it. First download the PDF and attach it in WhatsApp.'),pdfRow(c)),
   c.token?(noTrack(c)?el('div',{c:'msg'},'Daily food photo link is not offered for this client, because food tracking can harm a person with a past eating disorder.'):sec('Daily link for '+first(c),el('p',{},el('a',{c:'link',href:url(c),target:'_blank',rel:'noopener'},url(c))),linkRow(c))):el('div',{c:'msg bad'},'This plan is not saved yet, so the daily link is not ready.')
  );
  tab('plan');scrollTo(0,0);
}
const pdfRow=c=>{const b=el('button',{c:'btn',on:()=>makePdf(c,b)},'Download client PDF');return el('div',{c:'row'},b,pptBtn(c,'btn b'))};
const pptBtn=(c,k)=>{const b=el('button',{c:k,on:()=>makePpt(c,b)},'Download PPT to present');return b};
let lib=null;const getLib=()=>lib||(lib=new Promise((a,b)=>{const s=el('script',{src:'pptxgen.bundle.js'});s.onload=a;s.onerror=()=>{lib=null;b(Error('lib'))};document.head.append(s)}));
const OFFER={on:true,price:'15000',value:'₹25,000 to ₹30,000',link:''};
async function askOffer(c){
  let d={...OFFER};try{Object.assign(d,JSON.parse(localStorage.getItem('bloom_offer'))||{})}catch(e){}
  const on=el('input',{type:'checkbox',id:'ofon',style:'width:22px;height:22px;flex:none'}),pr=el('input',{id:'ofp',inputmode:'numeric',maxlength:'9'}),va=el('input',{id:'ofv',maxlength:'40'}),li=el('input',{id:'ofl',type:'url',placeholder:'https://'}),er=el('p',{role:'alert',style:'color:var(--red)'}),
    box=el('div',{},el('label',{},'Price for 3 months (₹)',pr),el('label',{},'Total value to show',va),el('label',{},'Payment link, if you have one',li));
  on.checked=d.on;pr.value=d.price;va.value=d.value;li.value=d.link;box.hidden=!d.on;on.onchange=()=>box.hidden=!on.checked;
  const body=el('div',{},el('label',{style:'display:flex;gap:10px;align-items:center'},on,'Add my program offer at the end'),box,er);
  for(;;){if(!await ask('PPT for '+c.name,body,true,'Make PPT'))return null;
    const v={on:on.checked,price:pr.value.replace(/[^0-9]/g,''),value:va.value.trim(),link:li.value.trim()};
    if(v.on&&!+v.price){er.textContent='Please type the price.';await new Promise(r=>setTimeout(r,60));continue}
    if(v.on&&v.link&&!/^https:\/\/\S+$/.test(v.link)){er.textContent='The payment link must start with https://';await new Promise(r=>setTimeout(r,60));continue}
    try{localStorage.setItem('bloom_offer',JSON.stringify({...v,on:true}))}catch(e){}
    return v.on?{...v,price:+v.price}:{price:0}}}
async function makePpt(c,btn){
  const of=await askOffer(c);if(!of)return;
  const keep=btn.textContent;btn.disabled=true;btn.textContent='Making PPT';
  try{await getLib();const blob=await Deck.make(c,flags(c.intake),c.token&&!noTrack(c)?url(c):'',of);
    const nm=c.name.replace(/[^A-Za-z0-9 ]/g,'').trim()||'Client '+(c.no||''),l=el('a',{href:URL.createObjectURL(blob),download:`Health Presentation ${nm}.pptx`});l.click();setTimeout(()=>URL.revokeObjectURL(l.href),60000);btn.textContent='PPT saved'}
  catch(e){console.error(e);btn.textContent='PPT did not save. Try again'}
  btn.disabled=false;setTimeout(()=>btn.textContent=keep,3000)}
const linkRow=c=>{const b=el('button',{c:'btn b',on:()=>copy(url(c),b)},'Copy link');return el('div',{c:'row'},el('a',{c:'btn',href:wa(c,INV[c.lang](c)),target:'_blank',rel:'noopener'},'Send link on WhatsApp'),b)};

/* PDF: simple English */
async function makePdf(c,btn){
  const keep=btn.textContent;btn.disabled=true;btn.textContent='Making PDF';
  try{
    const d=new jspdf.jsPDF({unit:'pt',format:'a4'}),W=595,H=842,M=46,p=c.plan.p,G=[15,81,50];let y=0;
    const cl=s=>String(s??'').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u2265/g,'at least ').replace(/\u2264/g,'up to ').replace(/\u20b9/g,'Rs ').replace(/[^\x20-\x7e\xa0-\xff]/g,'');
    const room=h=>{if(y+h>H-56){d.addPage();y=54}};
    const text=(s,{x=M,w=W-2*M,z=12,b=0,col=[18,48,31],g=6}={})=>{d.setFont('helvetica',b?'bold':'normal');d.setFontSize(z);d.setTextColor(...col);for(const l of d.splitTextToSize(cl(s),w)){room(z*1.4);d.text(l,x,y+z);y+=z*1.4}y+=g};
    const head=s=>{room(70);y+=12;d.setFillColor(...G);d.roundedRect(M,y,W-2*M,27,6,6,'F');d.setFont('helvetica','bold');d.setFontSize(14);d.setTextColor(255,255,255);d.text(cl(s),M+12,y+18.5);y+=38};
    const list=a=>{A(a).forEach(s=>{room(18);d.setFillColor(35,121,63);d.circle(M+5,y+8,2.4,'F');text(s,{x:M+16,w:W-2*M-16,g:3})});y+=4};
    d.setFillColor(...G);d.rect(0,0,W,112,'F');d.setTextColor(255,255,255);d.setFont('helvetica','bold');d.setFontSize(25);d.text('Your Health Plan',M,52);d.setFont('helvetica','normal');d.setFontSize(13);
    const nm=cl(c.name).trim();d.text([nm?'For '+nm:'',new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}),'By Dr. Preethi'].filter(Boolean).join('   |   '),M,78);y=126;
    text(p.hello,{z:13});head('What is happening in your body');text(p.what);
    head('What to eat every day');if(p.morning){text('Morning',{b:1,g:0,z:13});text(p.morning,{g:8})}
    p.meals.forEach(m=>{room(64);text(SLOT[m.slot]+(m.time?'  -  '+m.time:''),{b:1,z:13,g:0,col:[35,121,63]});text(m.eat,{g:2});if(A(m.options).length)text('Or: '+A(m.options).join(' / '),{z:11,g:2});if(m.why)text('Why: '+m.why,{z:11,g:9})});
    head('Eat more of these');list(p.eat_more);head('Stop or reduce these');list(p.stop);head('How to eat');list(p.how);head('Move your body');list(p.move);head('Sleep well');list(p.sleep);head('Keep your mind calm');list(p.calm);
    head('Your 4 weeks, step by step');(p.weeks||[]).forEach(w=>{room(50);text(w.title,{b:1,z:13,g:1,col:[35,121,63]});list(w.do)});
    head('Call your doctor if');list([...A(p.doctor),'You have chest pain, trouble breathing, weakness on one side or trouble speaking. Call 112 immediately.']);
    if(c.token&&!noTrack(c)){head('Share your food photo every day');room(44);d.setFont('helvetica','bold');d.setFontSize(13);d.setTextColor(0,84,166);d.textWithLink('Tap here to open your daily food page',M,y+13,{url:url(c)});y+=22;text('Just click a photo of your meal. Kannada, Hindi and English are available. This link is only for you.')}
    y+=6;text('Do not stop or change any medicine without asking your doctor. This plan is for healthy habits and supports your doctor\'s treatment. It does not replace it.',{b:1,z:11});
    const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);d.setFont('helvetica','normal');d.setFontSize(9);d.setTextColor(90,110,98);d.text(`Dr. Preethi  |  Page ${i} of ${n}`,M,H-26)}
    const blob=d.output('blob');const l=el('a',{href:URL.createObjectURL(blob),download:`Health Plan ${nm.replace(/[^A-Za-z0-9 ]/g,'').trim()||'Client '+(c.no||'')}.pdf`});l.click();setTimeout(()=>URL.revokeObjectURL(l.href),30000);btn.textContent='PDF saved';
  }catch(e){btn.textContent=e&&e.code==='declined'?keep:'PDF did not save. Try again'}
  btn.disabled=false;setTimeout(()=>btn.textContent=keep,2500);
}

/* dialogs */
let dres=null;
function ask(h,body,ok,lab='Okay'){$('dh').textContent=h;$('db').replaceChildren(body);$('dok').textContent=lab;$('dno').hidden=!ok;$('dlg').showModal();return new Promise(r=>dres=r)}
$('dok').onclick=()=>{$('dlg').close();dres&&dres(true);dres=null};$('dno').onclick=()=>$('dlg').close();$('dlg').onclose=()=>{dres&&dres(false);dres=null};
const act=async(a,p)=>{try{await coach(a,p);await load();return true}catch(e){sysmsg(why(e),true);scrollTo(0,0);return false}};

/* lists */
const empty=t=>el('div',{c:'hero'},el('p',{},t),el('button',{c:'btn',on:()=>tab('analyse')},'Add a client'));
const dayName=(d,t)=>{const x=new Date(d+'T00:00'),n=Math.round((new Date(t+'T00:00')-x)/864e5);return n===0?'Today':n===1?'Yesterday':x.toLocaleDateString('en-IN',{day:'numeric',month:'short',weekday:'short'})};
const MISS={veg:'vegetables',protein:'protein',lowsalt:'low salt',nosugar:'no sugar'},FEEL=['','Very low','Low','Okay','Good','Great'];
const sharedToday=c=>c.meals.some(m=>m.day===DATA.today)||c.days.some(d=>d.day===DATA.today&&!d.by_coach);
const probs=c=>[...(c.intake.problems||[]),c.intake.other].filter(Boolean).join(', ');
function render(){
  const q=$('find').value.toLowerCase(),L=DATA.clients,f=L.filter(c=>(c.name+c.phone).toLowerCase().includes(q));
  $('clist').replaceChildren(...(L.length?(f.length?f.map(c=>el('div',{c:'cl'},el('div',{c:'no',title:'Client '+c.no},String(c.no)),el('div',{},el('h3',{},c.name),el('p',{},shown(c.phone)+(c.intake.age?' | '+c.intake.age+' years':'')),el('p',{},probs(c))),
    el('div',{c:'row'},c.plan&&c.plan.p?el('button',{c:'btn',on:()=>open_(c.id)},'Open plan'):null,el('button',{c:'btn b',on:()=>edit(c)},'Edit'),el('button',{c:'btn r',on:()=>remove(c)},'Delete')))):[el('p',{},'No client found with this name or number.')]):[empty('No clients yet. Do your first session in Analyse, and the client will be saved here.')]));
  const track=L.filter(c=>c.plan&&c.plan.p&&!noTrack(c)||c.meals.length),done=track.filter(sharedToday).length;
  $('fsum').textContent=track.length?`${done} of ${track.length} shared today.`:'';
  $('flist').replaceChildren(...(track.length?track.map(follow):[empty('When a client opens the daily link and adds a photo, it will show here.')]));
  $('tlist').replaceChildren(...(L.length?L.map(trans):[empty('Progress will show here after you add a client.')]));
}
$('find').oninput=()=>DATA&&render();
function edit(c){fill(c.intake);$('phone').value=c.phone?shown(c.phone):'';$('lang').value=c.lang;editing=c.id;$('only').hidden=false;$('ftitle').textContent='Update '+c.name;$('consent').checked=false;tab('analyse');scrollTo(0,0)}
async function remove(c){if(await ask('Delete '+c.name+'?',el('p',{},'The plan, photos and all daily entries will be deleted forever. This cannot be undone.'),true,'Delete forever'))act('remove',{id:c.id})}
function follow(c){
  const on=sharedToday(c),days=[...new Set([...c.meals.map(m=>m.day),...c.days.filter(d=>!d.by_coach).map(d=>d.day)])].sort().reverse(),slots=Object.keys(SLOT);
  if(!days.includes(DATA.today))days.unshift(DATA.today);
  const row=d=>{const x=c.days.find(z=>z.day===d&&!z.by_coach),ms=c.meals.filter(m=>m.day===d),pics=el('div',{c:'pics',hidden:''}),has=ms.some(m=>m.pic),miss=[...new Set(ms.flatMap(m=>m.missed))],r=el('div',{c:'day'},el('b',{},dayName(d,DATA.today)));
    const b=has&&el('button',{c:'mini','aria-expanded':'false',on:async()=>{if(!pics.hidden){pics.hidden=true;b.textContent='See photos';return}b.textContent='Loading';try{if(!pics.children.length){const ph=await coach('photos',{id:c.id,day:d});pics.append(...slots.filter(s=>/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(ph[s]||'')).map(s=>el('figure',{},el('img',{src:ph[s],alt:SLOT[s]+' photo'}),el('figcaption',{},SLOT[s]))))}pics.hidden=false;b.textContent='Hide photos'}catch(e){b.textContent='See photos';sysmsg(why(e),true)}}},'See photos');
    r.append(el('div',{},el('div',{c:'dots'},slots.map(s=>{const m=ms.find(z=>z.slot===s);return el('span',{c:'dot'+(m?(m.missed.length||m.tags.includes('junk')?' m':' y'):'')},SLOT[s]+(m?(m.tags.includes('junk')?': junk food':m.missed.length?': missed '+m.missed.map(k=>MISS[k]).join(', '):': good'):''))})),b||null));
    if(x)r.append(el('p',{c:'say'},el('b',{},'Felt '+(FEEL[x.feeling]||'')+(x.experience?': ':'')),x.experience||'',x.sys?` BP ${x.sys}/${x.dia||'?'}.`:'',x.sugar?` Sugar ${x.sugar}.`:''));
    r.append(pics);return r};
  const more=el('div',{hidden:''}),btn=days.length>3&&el('button',{c:'mini',on:()=>{if(!more.children.length)more.append(...days.slice(3).map(row));more.hidden=!more.hidden;btn.textContent=more.hidden?`Show ${days.length-3} more days`:'Show less'}},`Show ${days.length-3} more days`);
  return el('div',{c:'fc'},el('div',{c:'head'},el('div',{},el('h3',{},c.name),el('p',{style:'margin:2px 0 10px;color:var(--soft)'},on?'Shared today':'Not shared today')),on?null:el('a',{c:'btn',href:wa(c,REM[c.lang](c)),target:'_blank',rel:'noopener'},'Send reminder on WhatsApp')),...days.slice(0,3).map(row),more,btn||null);
}
function line(pts,lab){ // pts [[day,value]]
  const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg'),W=320,H=92,v=pts.map(p=>p[1]),lo=Math.min(...v),hi=Math.max(...v),t0=+new Date(pts[0][0]),t1=+new Date(pts.at(-1)[0]),X=p=>10+(W-20)*((+new Date(p[0])-t0)/((t1-t0)||1)),Y=p=>H-16-(H-32)*((p[1]-lo)/((hi-lo)||1));
  const mk=(t,a)=>{const e=document.createElementNS(ns,t);for(const k in a)e.setAttribute(k,a[k]);s.append(e)};
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.setAttribute('role','img');s.setAttribute('aria-label',`${lab} from ${v[0]} to ${v.at(-1)}`);s.style.cssText='width:100%;max-width:420px;display:block';
  mk('polyline',{points:pts.map(p=>X(p)+','+Y(p)).join(' '),fill:'none',stroke:'#23793f','stroke-width':3,'stroke-linejoin':'round'});pts.forEach(p=>mk('circle',{cx:X(p),cy:Y(p),r:4,fill:'#0f5132'}));return s}
function trans(c){
  const o=c.intake,st=c.created_at.slice(0,10),ser=(k,b)=>[...(b?[[st,+b]]:[]),...c.days.filter(d=>d[k]!=null).map(d=>[d.day,+d[k]])];
  const G=noTrack(c)?[]:[['Weight',ser('weight',o.weight),' kg'],['BP upper',ser('sys',o.sys_),''],['BP lower',ser('dia',o.dia),''],['Fasting sugar',[...(o.fbs?[[st,+o.fbs]]:[]),...c.days.filter(d=>d.sugar!=null&&d.sugar_type==='fasting').map(d=>[d.day,+d.sugar])],' mg/dL']].filter(g=>g[1].length);
  const fe=c.days.filter(d=>d.feeling),q=c.days.filter(d=>d.experience).slice(-5).reverse();
  return el('div',{c:'fc'},el('div',{c:'head'},el('div',{},el('h3',{},c.name),el('p',{style:'margin:2px 0;color:var(--soft)'},'Started '+new Date(c.created_at).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}))),noTrack(c)?null:el('button',{c:'btn b',on:()=>reading(c)},"Add today's reading")),
   el('div',{c:'grid'},G.map(g=>el('div',{},el('b',{},g[0]),el('div',{style:'font-size:23px;font-weight:700'},g[1].length>1?`${g[1][0][1]} to ${g[1].at(-1)[1]}${g[2]}`:g[1][0][1]+g[2]),g[1].length>1?line(g[1],g[0]):el('p',{style:'color:var(--soft)'},'Starting value. Next reading will show the change.'))),fe.length>1?el('div',{},el('b',{},'Daily feeling (1 to 5)'),el('div',{style:'font-size:23px;font-weight:700'},'Now: '+FEEL[fe.at(-1).feeling]),line(fe.map(d=>[d.day,d.feeling]),'Feeling')):null),
   q.length?el('div',{},el('b',{},'In their own words'),el('ul',{},q.map(d=>el('li',{},d.experience+' ('+dayName(d.day,DATA.today)+')')))):el('p',{style:'color:var(--soft)'},'Their experiences will show here from the daily link.'));
}
async function reading(c){
  const F=[['weight','Weight (kg)',20,300],['sys','BP upper number',50,300],['dia','BP lower number',30,200],['sugar','Fasting sugar (mg/dL)',20,900]],b=el('div',{},F.map(f=>el('label',{for:'n_'+f[0]},f[1],el('input',{type:'number',id:'n_'+f[0],step:'any'}))));
  if(!await ask("Today's reading: "+c.name,b,true,'Save'))return;
  const p={id:c.id};for(const f of F){const v=+b.querySelector('#n_'+f[0]).value;if(!v)continue;if(v<f[2]||v>f[3]){sysmsg(f[1]+' looks wrong. Please check and add again.',true);scrollTo(0,0);return}p[f[0]]=f[0]==='weight'?v:Math.round(v)}
  if(Object.keys(p).length<2)return;if(p.sugar)p.sugar_type='fasting';
  const fl=flags({...c.intake,sys_:p.sys||'',dia:p.dia||'',fbs:p.sugar||'',pps:'',hba:'',safety:(c.intake.safety||[]).filter(s=>s==='preg')}).u;
  if(await act('reading',p)&&fl.length)ask('Doctor first',ul(fl),null);
}

/* tabs */
const TABS=['analyse','clients','following','transformation'];
function tab(t){[...TABS,'plan'].forEach(k=>$(k).hidden=k!==t);document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===(t==='plan'?'clients':t)));if(TABS.includes(t))try{history.replaceState(null,'','#'+t)}catch(e){}}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab(b.dataset.tab);if(b.dataset.tab!=='analyse')load()});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(ses&&TABS.includes(h))tab(h)});
ses?enter():bye();
setInterval(()=>{if(!document.hidden&&DATA&&!$('dlg').open&&($('analyse').hidden&&$('plan').hidden)&&!document.querySelector('.pics:not([hidden])')&&document.activeElement!==$('find'))load()},180000);
}
