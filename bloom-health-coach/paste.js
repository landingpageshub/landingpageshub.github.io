/* Reads a client's WhatsApp answers and returns form values. Everything happens on this device. */
window.Paste = (() => {
  // same order and numbers as the WhatsApp questions
  const ORDER=['name','phone','age','sex','height','weight','waist','problems','other','sys_','dia','fbs','pps','hba','labs','safety','meds','allergy','history','diet','region','today','water','sleep','stress','energy','move','work','goal','hard'];
  // words a client may write before the answer
  const LABEL={name:'(?:full |my |client )?name|ಹೆಸರು|नाम',phone:'(?:whats ?app|phone|mobile|contact)(?: (?:number|no))?|ಮೊಬೈಲ್|ಫೋನ್|फ़ोन|फोन|मोबाइल',age:'age|ವಯಸ್ಸು|उम्र|आयु',sex:'gender|sex|ಲಿಂಗ|लिंग',height:'height|ಎತ್ತರ|लंबाई|कद',weight:'(?:current )?weight|ತೂಕ|वज़न|वजन',waist:'waist(?: size)?|ಸೊಂಟ|कमर',
    problems:'(?:health )?problems?|health issues?|ಸಮಸ್ಯೆ|समस्या',other:'any other problem|other problems?',sys_:'bp upper(?: number)?|upper bp|systolic',dia:'bp lower(?: number)?|lower bp|diastolic',fbs:'fasting(?: blood)?(?: sugar)?|fbs|empty stomach sugar',pps:'(?:sugar )?after food(?: sugar)?|ppbs|post ?prandial|pp sugar',hba:'hb ?a1c|a1c',labs:'other report values?|reports?|tsh',
    safety:'safety(?: check)?|is any of this true',meds:'medicines? and supplements?|medicines?|tablets?|medications?|supplements?|ಔಷಧಿ|ಮಾತ್ರೆ|दवा(?:ई|इयाँ)?',allergy:'food allergy(?: or foods that do not suit)?|allerg(?:y|ies)|ಅಲರ್ಜಿ|एलर्जी',history:'past illness(?:, surgery or injury)?|surgery|past history',diet:'food type|diet',region:'food style(?: at home)?',today:'what do you eat in a normal day|normal day(?: food)?|daily food|food routine',
    water:'water(?: per day)?|ನೀರು|पानी',sleep:'sleep(?: time)?|ನಿದ್ರೆ|नींद',stress:'stress(?: level)?|ಒತ್ತಡ|तनाव',energy:'energy(?: level)?',move:'exercise(?: and activity)?|activity',work:'work and family routine|work|job|occupation',goal:'goals?',hard:'what is difficult for you|difficult(?:y|ies)?|challenges?'};
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),norm=s=>s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
  const NONE=/^(?:no|none|nil|nothing|na|n\/a|not? (?:checked|done|known|applicable|idea|problems?|issues?|allerg(?:y|ies)|medicines?|tablets?)|don'?t know|dont know|not yet|-+|\.+|ಇಲ್ಲ|ಗೊತ್ತಿಲ್ಲ|नहीं|पता नहीं|कुछ नहीं)[\s.!]*$/iu;
  const NEG=/(?:^|[\s,.;])(?:no|not|never|without|don'?t have|do not have|nil)\s+(?:(?:any|a|have|having|for|taking|history|of|problem|such)\s+){0,3}$/i,AFTER=/^[^,.;\n]{0,12}?\s*(?:[-:=]\s*)?(?:no|nil|normal|illa|nahi|nahin|ಇಲ್ಲ|नहीं)(?=$|[\s,.;])/iu;
  const hit=(re,t)=>{const g=new RegExp(re.source,'giu');let m;while((m=g.exec(t))){if(!m[0])return false;if(!NEG.test(t.slice(0,m.index))&&!AFTER.test(t.slice(m.index+m[0].length)))return true}return false};
  const PROB=[['Low BP',/low b\.?p|low blood pressure|hypotension/],['High BP',/(?<!low )\bb\.?p\b|(?<!low )blood pressure|hypertension|ಬಿಪಿ|ರಕ್ತದೊತ್ತಡ|बीपी|रक्तचाप/],['Pre-diabetes',/pre ?-?diabet\w*|border ?line sugar/],['High sugar / diabetes',/(?<!pre)(?<!pre[ -])diabet\w*|(?<!line )(?<!low )\bsugar\b|ಶುಗರ್|ಸಕ್ಕರೆ ಕಾಯಿಲೆ|ಮಧುಮೇಹ|शुगर|मधुमेह/],['PCOS / PCOD',/pco[sd]|ಪಿಸಿಓ/],['Thyroid',/thyro?id|ಥೈರಾಯ್ಡ್|थायराइड|थायरॉइड/],['Weight gain / belly fat',/weight gain|over ?weight|obes\w*|belly fat|gaining weight|fat loss|weight loss|ತೂಕ ಹೆಚ್ಚ|मोटापा/],['High cholesterol',/cholest\w*|triglycer\w*|ಕೊಲೆಸ್ಟ್ರಾಲ್|कोलेस्ट्रॉल/],['Fatty liver',/fatty liver/],['Gas, acidity or constipation',/\bgas\b|gastri\w*|acidity|constipat\w*|bloat\w*|ಗ್ಯಾಸ್|ಅಸಿಡಿಟಿ|ಮಲಬದ್ಧತೆ|गैस|एसिडिटी|कब्ज/],['Joint pain',/joint pain|knee pain|arthrit\w*|ಮಂಡಿ ನೋವು|ಕೀಲು ನೋವು|घुटने|जोड़ों/],['Poor sleep',/poor sleep|insomnia|sleepless\w*|(?:less|no|disturbed) sleep|ನಿದ್ರೆ ಬರ|नींद नहीं/],['Hair fall / skin',/hair ?(?:fall|loss)|skin|acne|pimple\w*|ಕೂದಲು|बाल झड़/],['Low energy',/low energy|tired\w*|fatigue|weakness|ಸುಸ್ತು|थकान|कमज़ोरी|कमजोरी/],['Irregular periods',/irregular (?:periods?|cycles?|mens\w*)|periods? (?:problem|not regular|irregular)|ಮುಟ್ಟಿನ|अनियमित/]];
  const SAFE=[['preg',/(?<!past )pregnan(?:t|cy)|ಗರ್ಭಿಣಿ|गर्भवती/],['bf',/breast ?-?feeding|lactating/],['kid',/kidney|creatinine|dialysis|\bckd\b|ಕಿಡ್ನಿ|ಮೂತ್ರಪಿಂಡ|किडनी|गुर्दे/],['heart',/heart (?:problem|attack|disease|patient|issue|failure|block)|stent|angioplasty|bypass|ಹೃದಯ|हृदय|दिल की/],['dm',/insulin(?! resist)|metformin|glycomet|glimepiride|gliclazide|sitagliptin|vildagliptin|dapagliflozin|empagliflozin|(?:sugar|diabet\w*)[^,.;\n]{0,12}(?:tablets?|medicines?)|(?:tablets?|medicines?) for (?:sugar|diabet\w*)|ಶುಗರ್ ಮಾತ್ರೆ|शुगर की (?:दवा|गोली)/],['bpm',/telma\w*|telmi\w*|amlo\w*|losartan|olmesartan|metoprolol|atenolol|ramipril|cilnidipine|(?:bp|blood pressure)[^,.;\n]{0,12}(?:tablets?|medicines?)|(?:tablets?|medicines?) for (?:bp|blood pressure)|ಬಿಪಿ ಮಾತ್ರೆ|बीपी की (?:दवा|गोली)/],['thin',/blood thinner|warfarin|acitrom|clopid\w*|ecosprin|aspirin|rivaroxaban|apixaban|dabigatran/],['ed',/eating disorder|anorexi\w*|bulimi\w*/],['pain',/chest pain|breathless\w*|(?:trouble|difficulty) (?:in )?breathing|faint\w*|vision change|ಎದೆ ನೋವು|ಉಸಿರಾಟ|सीने में दर्द|साँस|सांस/]];
  const ALG=[[/ಹಾಲು|ಮೊಸರು|ಪನೀರ್|दूध|दही|पनीर|\bhaalu\b|\bdoodh\b/iu,'milk'],[/ಕಡಲೆಕಾಯಿ|ಶೇಂಗಾ|मूंगफली|मूँगफली/u,'peanuts'],[/ಮೊಟ್ಟೆ|अंडा|अंडे/u,'egg'],[/ಗೋಧಿ|गेहूं|गेहूँ/u,'wheat'],[/ಬಾದಾಮಿ|ಗೋಡಂಬಿ|ಬೀಜಗಳು|बादाम|काजू|अखरोट/u,'nuts'],[/ಸೋಯಾ|सोया/u,'soy'],[/ಬದನೆ|बैंगन/u,'brinjal'],[/ಮೀನು|मछली/u,'fish'],[/ಎಳ್ಳು|तिल/u,'sesame'],[/ಕಡಲೆ(?!ಕಾಯಿ)|चना|बेसन/u,'chana']];

  function items(text,q,probList,safeList){
    const lists=[probList.join(', '),safeList.join(', ')];
    let t=text.normalize('NFC').replace(/[\u200b-\u200f\u202a-\u202e\u2060\ufe0f\u20e3*_~]/g,'').replace(/[\u0966-\u096f\u0ce6-\u0cef]/g,c=>String((c.charCodeAt(0)-6)%16)).replace(/[\u2018\u2019\u2032]/g,"'").replace(/[\u201c\u201d\u2033]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u00a0/g,' ').replace(/\r/g,'')
      .replace(/^\[[^\]\n]{5,40}\]\s*[^:\n]{1,40}:\s*/gm,'').replace(/^\d{1,2}\/\d{1,2}\/\d{2,4},? \d{1,2}:\d\d(?: ?[ap]m)? - [^:\n]{1,40}:\s*/gim,'');
    for(const l of lists)t=t.replace(new RegExp('^[ \\t]*'+esc(l)+'[ \\t]*$','gim'),'');
    const got={},loose=[];let cur=0,pass=0;
    const put=(n,s)=>{s=s.trim();if(!s)return;const k=ORDER[n-1];if(got[k]&&got[k].p===pass)got[k].s+='\n'+s;else got[k]={s,p:pass}};
    const clean=(n,s)=>{ // remove the question if the client copied it
      const [lab,hint]=q[n-1]||['',''];let r=s.trim();
      if(lab&&r.toLowerCase().startsWith(lab.toLowerCase()))r=r.slice(lab.length).trim();else{const m=r.match(new RegExp('^(?:'+LABEL[ORDER[n-1]]+')\\s*(?:[:=\\-]|is\\b)\\s*','iu'));if(m)r=r.slice(m[0].length)}
      if(hint&&r.toLowerCase().startsWith('('+hint.toLowerCase()+')'))r=r.slice(hint.length+2);
      return r.replace(/^[\s:=\-?.]+(?=\S)/,'').trim()};
    for(let line of t.split('\n')){
      if(!line.trim()||/^please (?:answer|reply)/i.test(line.trim()))continue;
      let m=line.match(/^\s*(?:q\.?\s*|ans\.?\s*)?(\d{1,2})\s*([.):\-=]+)(\s*)(.*)$/i),n=m&&+m[1],ok=false;
      if(m)m=[m[0],m[1],m[2],m[4],m[3]];
      if(m&&n>=1&&n<=30){
        const tight=/^\d/.test(m[3])&&!m[4],filled=Object.keys(got).length; // tight: like 9.30
        const time=/^\d{2}\s*(?:am|pm|-|to)?\b/i.test(m[3])&&tight;
        if(n===1&&cur>4&&!tight&&filled<5){pass++;ok=true}else ok=n===cur+1||!tight&&!time&&(n>cur||!got[ORDER[n-1]]&&/[.)]/.test(m[2]))}
      if(!ok){m=line.match(/^\s*(\d{1,2})\s+(?!am\b|pm\b|to\b|or\b|o'clock)(.*)$/i);if(m&&+m[1]===cur+1&&+m[1]<=30&&!/^(?:idl|dos|rot|chap|egg|glass|cup|bowl|hour|hr|year|month|day|time|min|kg|cm|week|spoon|plate|biscuit|almond)/i.test(m[2])){n=+m[1];m=[0,0,0,m[2]];ok=true}}
      if(!ok){if(cur)put(cur,line);else loose.push(line.trim());continue}
      cur=n;let rest=m[3];
      for(;;){ // "1. Lakshmi 2. 99999 3. 46" in one line
        const w=new RegExp('(?:^|[\\s,;])'+(cur+1)+'\\s*[.)]\\s+(?=\\S)'),x=cur<30&&rest.match(w);
        if(!x)break;put(cur,clean(cur,rest.slice(0,x.index)));cur++;rest=rest.slice(x.index+x[0].length)}
      put(cur,clean(cur,rest));
    }
    // answers written like "Name: Lakshmi" without numbers
    const un=Object.keys(got).length<3?t.split(/\n/).map(x=>x.trim()).filter(Boolean):loose;let last=null;
    if(!Object.keys(got).length&&un.length===30&&!un.some(l=>/^name\s*[:=-]/i.test(l))){un.forEach((l,i)=>{cur=i+1;put(i+1,l)});return{got,t}}
    for(const l of un){let f=null,best=0;
      for(const k of ORDER){const m=l.match(new RegExp('^(?:'+LABEL[k]+')(?:\\s*\\([^)]*\\))?\\s*(?:[:=\\-]+|\\bis\\b|(?=\\d))\\s*','iu'));if(m&&m[0].length>best){best=m[0].length;f=[k,l.slice(m[0].length)]}}
      if(f){last=f[0];if(f[1].trim()&&!got[f[0]])got[f[0]]={s:f[1].trim(),p:0}}else if(last&&!got[last])got[last]={s:l,p:0};else if(last==='today'&&got.today)got.today.s+='\n'+l}
    return{got,t}
  }

  function parse(text,q,probList,safeList){
    const {got,t}=items(text,q,probList,safeList),v={},note=[],miss=[];
    const raw=k=>got[k]?got[k].s.trim():'',real=k=>{const s=raw(k);return s&&!NONE.test(s)?s:''};
    const num=(k,lo,hi,label,src)=>{const s=src??real(k);if(!s)return;const m=s.replace(/(\d),(\d{3})/g,'$1$2').match(/\d+(?:\.\d+)?/);if(!m){note.push(label+': could not read "'+s.slice(0,40)+'"');return}const n=+m[0];if(n<lo||n>hi){note.push(label+': "'+s.slice(0,40)+'" does not look right, so it is left empty');return}v[k]=String(n)};
    // name
    let nm=real('name').split('\n')[0].replace(/^(?:my name is|i am|i'm|this is)\s+/i,'').replace(/[.,;]+$/,'').trim();if(nm&&!/\d/.test(nm))v.name=nm.slice(0,80);
    // phone
    const ph=(real('phone')||t).match(/(?:\+?91[\s-]?|\b0)?([6-9]\d{4}[\s-]?\d{5}|[6-9]\d{2}[\s-]\d{3}[\s-]\d{4})(?!\d)/);if(ph)v.phone=ph[1].replace(/\D/g,'');else if(real('phone')){const d=real('phone').replace(/[^\d+]/g,'');if(d.replace('+','').length>=10&&d.length<=16)v.phone=d;else note.push('WhatsApp number: please check "'+real('phone').slice(0,30)+'"')}
    // age
    if(real('age'))num('age',1,110,'Age');else{const m=t.match(/\b(\d{2})\s*(?:years?|yrs?)\b(?:\s*old)?/i);if(m&&/age|years? old|yrs? old/i.test(t)){v.age=m[1];note.push('Age: taken from "'+m[0]+'"')}}
    // gender
    const sx=real('sex')||(Object.keys(got).length<6?t:'');if(/\b(?:female|woman|lady|girl|f)\b|ಮಹಿಳೆ|ಹೆಣ್ಣು|ಸ್ತ್ರೀ|महिला|स्त्री/iu.test(sx))v.sex='Female';else if(/\b(?:male|man|gents?|boy|m)\b|ಪುರುಷ|ಗಂಡು|पुरुष/iu.test(sx))v.sex='Male';else if(real('sex'))v.sex='Other';
    // height
    const ht=real('height')||(t.match(/\b[4-6]\s*(?:'|feet|foot|ft)\s*\d{0,2}|\b1[3-9]\d\s*cms?\b/i)||[''])[0];
    if(ht){let c=null,m;if((m=ht.match(/(\d)\s*(?:'|feet|foot|ft)[\s.,]*(?:and\s*)?(\d{1,2}(?:\.\d)?)?/i)))c=(+m[1]*12+ +(m[2]||0))*2.54;
      else if((m=ht.match(/\b(1\.\d{1,2})\s*(?:m\b|met)/i)))c=+m[1]*100;else if((m=ht.match(/\b(1\d\d|2[0-2]\d)(?:\.\d+)?\b/)))c=+m[0];
      else if((m=ht.match(/^\D*([4-6])(?:[.,\s]\s*(\d{1,2}))?\D*$/))&&+(m[2]||0)<12){c=(+m[1]*12+ +(m[2]||0))*2.54;note.push(`Height: "${ht}" is taken as ${m[1]} feet ${+(m[2]||0)} inches`)}
      if(c&&c>=80&&c<=230)v.height=String(Math.round(c*10)/10).replace(/\.0$/,'');else note.push('Height: please check "'+ht.slice(0,30)+'"')}
    // weight, waist
    if(real('weight'))num('weight',20,300,'Weight');else{const m=t.match(/\b(\d{2,3}(?:\.\d+)?)\s*kgs?\b/i);if(m&&Object.keys(got).length<6){v.weight=m[1];note.push('Weight: taken from "'+m[0]+'"')}}
    if(v.weight&&/\blbs?\b|pounds?/i.test(raw('weight'))){v.weight=String(Math.round(v.weight*.4536*10)/10);note.push('Weight: pounds changed to kg')}
    if(real('waist')){num('waist',20,250,'Waist');if(v.waist&&!/cm/i.test(raw('waist'))&&(/inch|"|\bin\b/i.test(raw('waist'))||+v.waist<55)){note.push(`Waist: ${v.waist} is taken as inches and changed to cm`);v.waist=String(Math.round(v.waist*2.54))}}
    // BP: together (148/94) or separate
    const bt=[real('sys_'),real('dia'),real('labs'),real('problems'),real('other')].join('\n')+(Object.keys(got).length<6?'\n'+t:''),bm=bt.match(/\b(\d{2,3})\s*(?:\/|by|over|\\)\s*(\d{2,3})\b(?!\s*\/)/i);
    if(bm&&+bm[1]>=60&&+bm[1]<=300&&+bm[2]>=30&&+bm[2]<=200&&+bm[1]>+bm[2]){v.sys_=bm[1];v.dia=bm[2]}else{num('sys_',50,300,'BP upper number');num('dia',30,200,'BP lower number');if(v.sys_&&v.dia&&+v.dia>=+v.sys_){note.push('BP: the two numbers look wrong. Please check');delete v.sys_;delete v.dia}}
    // sugar
    const free=[real('problems'),real('other'),real('labs')].join('\n')+(Object.keys(got).length<6?'\n'+t:'');
    const sug=(k,lo,hi,lab,re)=>{const own=real(k);if(own){const s=own.replace(/hb ?a1c/ig,'');num(k,lo,hi,lab,s)}else{const m=free.match(re);if(m&&+m[1]>=lo&&+m[1]<=hi){v[k]=m[1];note.push(`${lab}: taken from "${m[0].trim()}"`)}}};
    sug('fbs',20,900,'Fasting sugar',/(?:fasting|fbs|empty stomach)[^\d\n]{0,18}(\d{2,3})\b/i);sug('pps',20,900,'Sugar after food',/(?:after (?:food|meal|lunch|breakfast)|ppbs|\bpp\b|post ?prandial)[^\d\n]{0,18}(\d{2,3})\b/i);sug('hba',3,20,'HbA1c',/(?:hb ?a1c|a1c)[^\d\n]{0,12}(\d{1,2}(?:\.\d+)?)/i);
    // text answers
    for(const k of['labs','meds','history','region','today','water','sleep','move','work','goal','hard','other','allergy']){const s=raw(k);if(s&&!(NONE.test(s)&&['labs','region','today','goal'].includes(k)))v[k]=NONE.test(s)?(k==='move'?'No exercise':k==='other'||k==='allergy'?'':'None'):s.replace(/\s*\n\s*/g,'. ').replace(/\.\. /g,'. ')}
    if(v.allergy){for(const [re,w] of ALG)if(re.test(v.allergy)&&!v.allergy.toLowerCase().includes(w))v.allergy+=' ('+w+')';if(/[^\u0000-\u024f]/.test(v.allergy.replace(/[\u2000-\u206f]/g,'')))note.unshift(/\([a-z]+\)/.test(v.allergy)?'Food allergy: read as '+v.allergy.match(/\(([a-z]+)\)/g).join(' ')+'. Please check, and add any other food in English':'Food allergy: it is not in English. Please write the food name in English, so the unsafe food is removed')}
    for(const k of['stress','energy']){const s=real(k);if(!s)continue;const m=s.match(/\b([1-5])\b/),w=/very high|too much|extreme/i.test(s)?5:/high|more/i.test(s)?4:/medium|moderate|normal|average|ok/i.test(s)?3:/very low|no energy/i.test(s)?1:/low|less/i.test(s)?2:0;if(m)v[k]=m[1];else if(w){v[k]=String(w);note.push(`${k==='stress'?'Stress':'Energy'}: "${s.slice(0,25)}" is taken as ${w}`)}else note.push((k==='stress'?'Stress':'Energy')+': please choose 1 to 5')}
    const d=real('diet');if(d){v.diet=/jain/i.test(d)?'Jain / no onion garlic':/s[aā]t+h?vik|no onion|without onion/i.test(d)?'Satvik vegetarian / no onion garlic':/vegan/i.test(d)?'Vegan':/non ?-?veg|chicken|mutton|fish|meat|ಮಾಂಸ|मांस/iu.test(d)&&!/(?:no|not|don'?t eat|never)\s+(?:non|meat|chicken)/i.test(d)?'Non-vegetarian':/egg|ಮೊಟ್ಟೆ|अंडा/iu.test(d)&&!/(?:no|not|without|don'?t eat)\s+eggs?/i.test(d)?'Eggetarian':/veg|ಸಸ್ಯ|शाका/iu.test(d)?'Vegetarian':'';if(!v.diet){delete v.diet;note.push('Food type: please choose, the answer was "'+d.slice(0,30)+'"')}}
    // tick boxes
    const pt=[real('problems'),real('other')].join('\n')||(Object.keys(got).length<6?t:'');let problems=PROB.filter(p=>hit(p[1],pt)).map(p=>p[0]);
    const at=[real('safety'),real('meds'),real('history'),real('problems'),real('other')].join('\n'),nowt=[real('safety'),real('problems'),real('other')].join('\n')+(Object.keys(got).length<6?'\n'+t:'');
    const safety=SAFE.filter(s=>hit(s[1],s[0]==='pain'||s[0]==='preg'||s[0]==='bf'?nowt:at+(Object.keys(got).length<6?'\n'+t:''))).map(s=>s[0]);
    if(real('problems')&&!problems.length&&!v.other)v.other=real('problems').replace(/\n/g,', ').slice(0,300);
    if(problems.includes('High BP')&&!v.sys_)note.push('BP: no reading found. Please ask for it');
    if(problems.some(x=>/sugar/.test(x))&&!v.fbs&&!v.hba&&!v.pps)note.push('Sugar: no reading found. Please ask for it');
    if(/^(?:yes|yeah|haan|haudu|ಹೌದು|हाँ|हां)[\s.!]*$/iu.test(real('safety')))note.unshift('Safety check: the client only said "yes". Please ask which one');
    if(!got.safety)note.unshift('Safety check: no answer found. Please ask about pregnancy, kidney, heart, sugar or BP tablets');
    if(!got.allergy)note.push('Food allergy: no answer found. Please ask');
    for(const [k,l] of[['name','Name'],['phone','WhatsApp number'],['age','Age'],['height','Height'],['weight','Weight']])if(!v[k]&&!note.some(x=>x.startsWith(l)))miss.push(l);
    const kn=(t.match(/[\u0c80-\u0cff]/g)||[]).length,hi=(t.match(/[\u0900-\u097f]/g)||[]).length;if(kn>20&&kn>hi)v.lang='kn';else if(hi>20)v.lang='hi';
    return{v,problems,safety,asked:{problems:!!got.problems||problems.length>0,safety:!!got.safety||safety.length>0},note:[...new Set(note)],miss,count:Object.values(v).filter(Boolean).length+(problems.length?1:0)+(safety.length||NONE.test(raw('safety'))?1:0)}
  }
  return{parse};
})();
