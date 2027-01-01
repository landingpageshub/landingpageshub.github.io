/* Makes a gentle, personal presentation from one client's plan. Everything happens on this device. */
window.Deck = (() => {
  const G='0F5132',MID='23793F',PALE='E3F4E1',INK='12301F',SOFT='456350',SUN='FFC93C',W=13.333,H=7.5,F='Calibri';
  // t: kind title, a: what it means, h: hope, d: what helps, p: photo
  const M={
    'High BP':{t:'Your BP needs some care',a:'Blood is moving with extra force, like a water pipe with the tap opened too much.',h:'Good habits and your doctor\'s treatment work together to bring it down.',d:['Less salt in food','Daily walk and good sleep','Checking BP at home'],p:'bp',s:'Keep the voice calm. Show how a tap is slowly closed a little. Ask: "What do you already know about your BP?"'},
    'High sugar / diabetes':{t:'Your sugar needs some care',a:'Insulin is like a key that opens the door for sugar. The lock has become a little rusty, so sugar waits outside in the blood.',h:'Food, walking and sleep can oil this lock, along with your doctor\'s treatment.',d:['Salad and protein before rice or roti','10 minute walk after meals','Regular sugar check'],p:'sugar',s:'Act out a key and a lock with your hands. Say: "Nothing is your fault. We will oil the lock together."'},
    'Pre-diabetes':{t:'Your body is giving an early signal',a:'Sugar is a little above normal. Your body is working harder to keep it in place.',h:'This is a very good time to act. Small steps now can help a lot.',d:['Smaller rice and roti portion','Protein in each meal','10 minute walk after meals'],p:'sugar',s:'Say: "I am happy we found this early."'},
    'PCOS / PCOD':{t:'Your hormones need support',a:'Insulin and female hormones are like friends holding hands. When one is disturbed, the other also gets disturbed.',h:'Steady food, movement and rest support both of them.',d:['Protein first in each meal','Strength exercise, slowly','Sleep on time'],p:'calm',s:'Ask gently how she feels about it. Listen first.'},
    'Thyroid':{t:'Your thyroid needs support',a:'The thyroid is a small gland in the neck. It sets the speed of the body.',h:'With your doctor\'s treatment and regular habits, you can feel much better day by day.',d:['Tablet exactly as the doctor told','Regular meals with protein','Good sleep'],p:'water',s:'Ask how and when the tablet is taken. Do not change it.'},
    'Weight gain / belly fat':{t:'Your body is saving extra energy',a:'The body has stored some extra energy. Sleep, stress and hormones also play a part. It is not about willpower.',h:'We will go slowly, without hunger and without blame.',d:['Half plate vegetables','Protein in each meal','Building muscle slowly'],p:'greens',s:'Avoid the words fat and obese. Talk about energy and strength.'},
    'High cholesterol':{t:'Your heart will love some care',a:'There is some extra cholesterol in the blood, like a pipe that needs cleaning.',h:'Fibre, movement and your doctor\'s advice help to keep the path clear.',d:['More dal, beans and vegetables','Less fried food','Daily walk'],p:'curry',s:'Ask how often fried food is eaten in a week.'},
    'Fatty liver':{t:'Your liver is asking for rest',a:'The liver is like a store room that has become a little full.',h:'The liver is good at healing when we give it rest and good food.',d:['Less sugar and sweet drinks','No alcohol','More vegetables and walking'],p:'greens',s:'Say that the liver can respond well to good habits.'},
    'Gas, acidity or constipation':{t:'Your digestion needs calm',a:'The gut is like a garden. It grows well with water, fibre and peace.',h:'Small food habits can bring comfort.',d:['Eat slowly and sit down','Cooked vegetables and enough water','Early and light dinner'],p:'dal',s:'Ask about meal timing and hurry while eating.'},
    'Joint pain':{t:'Your joints need support',a:'Strong muscles are like good friends of the joints. They share the load.',h:'Gentle movement and good food can make daily work easier.',d:['Gentle exercises','Protein and colourful food','Less sitting for long hours'],p:'walk',s:'Ask which movement is painful. Keep exercises gentle.'},
    'Poor sleep':{t:'Your body is asking for rest',a:'Sleep is the repair time of the body, like charging a phone at night.',h:'Better sleep supports BP, sugar, weight and mood together.',d:['Same sleep time daily','No phone before bed','Light dinner'],p:'sleep',s:'Ask what happens in the last one hour before sleep.'},
    'Hair fall / skin':{t:'Your hair and skin need nutrition',a:'Hair and skin are made from protein, iron and vitamins.',h:'When the body gets enough, it shares with hair and skin too.',d:['Protein in each meal','Greens with lemon','Blood test, if the doctor advises'],p:'greens',s:'Explain that hair takes time. Do not promise days.'},
    'Low energy':{t:'Your body needs better fuel',a:'Energy comes from food, sleep and vitamins, like oil in a lamp.',h:'Step by step, your day can feel lighter.',d:['Breakfast with protein','No skipped meals','Good sleep'],p:'sunrise',s:'Ask at what time energy is lowest.'},
    'Irregular periods':{t:'Your cycle needs support',a:'Periods follow soft signals between the brain and the body. Stress, food and sleep can disturb them.',h:'Regular habits and your doctor\'s guidance can support these signals.',d:['Steady meals','Calm time daily','Doctor visit for tests'],p:'calm',s:'Keep privacy. Ask permission before you discuss it.'},
    'Low BP':{t:'Your BP is on the lower side',a:'Blood is moving a little slowly, so you may feel dizzy when you stand up.',h:'Simple care and your doctor\'s advice can help.',d:['Stand up slowly','Regular meals and water','Check BP and tell the doctor'],p:'bp',s:'Do not suggest less salt.'}};
  const FOCUS={bp:[.3,.5],sugar:[.68,.4],walk:[.78,.4],calm:[.49,.4],doctor:[.13,.5],sleep:[.42,.5],phone:[.55,.5],water:[.62,.4],sunrise:[.45,.6],tea:[.45,.5],dosa:[.5,.7],idli:[.5,.5]};
  const cache={};
  async function photo(name,w,h){ // crop on this device, return a data address
    const key=name+w+h;if(cache[key])return cache[key];
    const im=new Image();await new Promise((a,b)=>{im.onload=a;im.onerror=()=>b(Error('photo '+name));im.src='photos/'+name+'.jpg'});
    const [fx,fy]=FOCUS[name]||[.5,.5],r=w/h,ir=im.width/im.height,sw=ir>r?im.height*r:im.width,sh=ir>r?im.height:im.width/r;
    const c=document.createElement('canvas'),k=Math.min(1,1100/Math.max(sw,sh));c.width=Math.round(sw*k);c.height=Math.round(sh*k);
    c.getContext('2d').drawImage(im,Math.max(0,Math.min(im.width-sw,im.width*fx-sw/2)),Math.max(0,Math.min(im.height-sh,im.height*fy-sh/2)),sw,sh,0,0,c.width,c.height);
    return cache[key]=c.toDataURL('image/jpeg',.84)}
  const A=x=>Array.isArray(x)?x.map(String):x?[String(x)]:[];
  const size=(t,big,w,h)=>{let s=big;const n=Array.isArray(t)?t:[t];for(;s>12;s-=1){const per=w*72/(s*.5),lines=n.reduce((a,x)=>a+Math.ceil(x.length/per),0);if(lines*s*1.25/72+(n.length-1)*.12<=h)break}return s};
  function mealPhoto(text,o,used){
    const t=text.toLowerCase(),al=(o.allergy||'').toLowerCase(),milk=o.diet==='Vegan'||/milk|curd|dairy|lactose|paneer/.test(al),ch=/chana|chickpea|besan|gram/.test(al);
    const c=[];const first=t.search(/idli/),d=t.search(/dosa|chilla|cheela/);
    if(first>=0)c.push('idli');if(d>=0)c.push('dosa');if(!ch&&/roasted chana/.test(t))c.push('chana');if(!ch&&/chana|rajma|chickpea/.test(t))c.push('curry');
    if(!milk&&/roti|palya|sabzi/.test(t)&&/dal|sambar|curd|paneer/.test(t))c.push('thali');if(/dal|sambar|khichdi|saaru|soup/.test(t))c.push('dal');
    c.push('greens','veg');const p=c.find(x=>!used.includes(x))||c[0];used.push(p);return p}

  async function make(c,f,link){
    const P=new PptxGenJS();P.layout='LAYOUT_WIDE';P.title='Health plan';P.author='Dr. Preethi';P.company='';
    const o=c.intake,p=c.plan.p,n=c.name.trim().split(/\s+/)[0],kid=o.safety.includes('kid'),heart=o.safety.includes('heart'),pr=Brain.problems(o).filter(x=>M[x]),top=pr.slice(0,3);
    const title=(s,t,x=.7,w=6.1,y=.65)=>s.addText(t,{x,y,w,h:1.25,fontFace:F,fontSize:size(t,36,w,1.2),bold:true,color:G,valign:'top',margin:0});
    const side=async(s,name)=>s.addImage({data:await photo(name,5.5,7.5),x:W-5.5,y:0,w:5.5,h:H,altText:name+' photo'});
    const list=(s,a,x,y,w,h,big=22)=>{a=A(a);const z=size(a,big,w-.35,h);s.addText(a.map((t,i)=>({text:t,options:{bullet:{indent:18},breakLine:i<a.length-1,paraSpaceAfter:9}})),{x,y,w,h,fontFace:F,fontSize:z,color:INK,valign:'top',margin:0})};
    const say=(s,t)=>s.addNotes(t);
    let s;
    // 1 cover
    s=P.addSlide();s.addImage({data:await photo('veg',W,H),x:0,y:0,w:W,h:H,altText:'Fresh vegetables'});
    s.addShape(P.ShapeType.rect,{x:0,y:0,w:6.9,h:H,fill:{color:G}});
    s.addText('A healthier you, '+n,{x:.7,y:1.9,w:5.7,h:2.1,fontFace:F,fontSize:size('A healthier you, '+n,50,5.7,2),bold:true,color:'FFFFFF',valign:'bottom',margin:0});
    s.addText('Your personal health plan',{x:.7,y:4.2,w:5.7,h:.6,fontFace:F,fontSize:24,color:'CFEED4',margin:0});
    s.addText('With Dr. Preethi  |  '+new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}),{x:.7,y:6.4,w:5.7,h:.5,fontFace:F,fontSize:16,color:'FFFFFF',margin:0});
    say(s,`Welcome ${n} with a smile. Ask how the day is going before you start.`);
    // doctor first, only when a reading needs care today
    if(f.u.length){s=P.addSlide();await side(s,'doctor');title(s,'First, let us meet your doctor today');
      s.addText('One of your readings needs a doctor\'s eye today. This is a caring step, and it comes before our plan.',{x:.7,y:2,w:6.2,h:1.3,fontFace:F,fontSize:20,color:SOFT,valign:'top',margin:0});list(s,f.u,.7,3.4,6.3,3.5,19);say(s,'Stay calm and clear. Make sure the client knows where to go today and who can go along.')}
    // 2 goal
    s=P.addSlide();await side(s,'sunrise');title(s,'You have already taken the first step');
    const goal=(o.goal||'').trim();
    s.addText(goal?'What you want':'What we want for you',{x:.7,y:2.15,w:6.1,h:.45,fontFace:F,fontSize:18,color:SOFT,margin:0});
    s.addText(goal||'To feel light, active and confident again',{x:.7,y:2.65,w:6.1,h:1.9,fontFace:F,fontSize:size(goal||'To feel light, active and confident again',30,6.1,1.8),bold:true,color:INK,valign:'top',margin:0});
    s.addText('No blame. No strict diet. One small change at a time, and we will do it together.',{x:.7,y:5,w:6.1,h:1.2,fontFace:F,fontSize:21,color:SOFT,valign:'top',margin:0});
    say(s,`Ask ${n}: "What will you enjoy doing when you feel better?" Listen fully.`);
    // 3 each problem, kindly
    for(const k of top){const m=M[k];s=P.addSlide();await side(s,m.p);title(s,m.t);
      const num=/High BP|Low BP/.test(k)&&o.sys_&&o.dia?`Your BP reading: ${o.sys_}/${o.dia}`:/sugar|Pre-d/.test(k)?[o.fbs&&`Fasting sugar: ${o.fbs}`,o.hba&&`HbA1c: ${o.hba}%`].filter(Boolean).join('   |   '):'';
      let y=1.95;if(num){s.addText(num,{x:.7,y,w:6.1,h:.5,fontFace:F,fontSize:18,bold:true,color:MID,margin:0});y+=.6}
      s.addText(m.a,{x:.7,y,w:6.2,h:1.5,fontFace:F,fontSize:21,color:INK,valign:'top',margin:0});y+=1.6;
      s.addText('What helps',{x:.7,y,w:6,h:.45,fontFace:F,fontSize:20,bold:true,color:G,margin:0});
      const d=m.d.map(t=>kid&&/protein|dal|water/i.test(t)?'Food amounts as your kidney doctor told':heart&&/walk|exercise|muscle/i.test(t)?'Movement as your heart doctor allows':t);list(s,[...new Set(d)],.7,y+.5,6.1,1.6,20);
      s.addText(m.h,{x:.7,y:6.25,w:6.2,h:.8,fontFace:F,fontSize:18,italic:true,color:SOFT,valign:'top',margin:0});say(s,m.s)}
    // 4 one set of habits
    if(pr.length>1){s=P.addSlide();s.background={color:PALE};title(s,'Good news: the same habits help all of them',.7,11.9,.65);
      const H4=[['Food','Right food on the plate'],['Movement',heart?'As your heart doctor allows':'A little walk every day'],['Sleep','Same time every night'],['Calm','5 quiet minutes']],im=['thali','walk','sleep','calm'];
      for(let i=0;i<4;i++){const x=.7+i*3.02;s.addImage({data:await photo(i===0&&(o.diet==='Vegan'||/milk|curd|dairy/i.test(o.allergy||''))?'greens':im[i],2.85,3),x,y:2.1,w:2.85,h:3,altText:H4[i][0]});
        s.addText([{text:H4[i][0],options:{bold:true,fontSize:24,color:G,breakLine:true}},{text:H4[i][1],options:{fontSize:17,color:INK}}],{x,y:5.25,w:2.85,h:1.3,fontFace:F,valign:'top',margin:0})}
      say(s,'Point to each photo. Ask: "Which one feels easiest to start with?"')}
    // 5 plate
    s=P.addSlide();title(s,'Your plate, made simple',.7,11.9);
    const parts=kid?[['Vegetables','As your kidney doctor allows',50,'4C9F50'],['Dal and protein','Amount from your kidney doctor',25,'F2A33A'],['Rice or roti','A small portion',25,'C9A36A']]:[['Half: vegetables and salad','Eat this first',50,'4C9F50'],[o.diet==='Vegan'?'Quarter: dal, chana, tofu':'Quarter: protein like dal or chana','Eat this second',25,'F2A33A'],['Quarter: rice, roti or ragi','Eat this last',25,'C9A36A']];
    s.addShape(P.ShapeType.ellipse,{x:.75,y:1.75,w:5.2,h:5.2,fill:{color:'DDE6DE'}});
    s.addChart(P.ChartType.pie,[{name:'Plate',labels:parts.map(x=>x[0]),values:parts.map(x=>x[2])}],{x:.95,y:1.95,w:4.8,h:4.8,chartColors:parts.map(x=>x[3]),showLegend:false,showPercent:false,showValue:false,showLabel:false,showTitle:false,dataBorder:{pt:3,color:'FFFFFF'},layout:{x:.02,y:.02,w:.96,h:.96},altText:'Plate: half vegetables, quarter protein, quarter grain'});
    parts.forEach((q,i)=>{const y=2.1+i*1.6;s.addShape(P.ShapeType.ellipse,{x:6.7,y:y+.08,w:.5,h:.5,fill:{color:q[3]}});s.addText([{text:q[0],options:{bold:true,fontSize:26,color:INK,breakLine:true}},{text:q[1],options:{fontSize:19,color:SOFT}}],{x:7.45,y,w:5.3,h:1.3,fontFace:F,valign:'top',margin:0})});
    say(s,'Draw a plate with your finger. Ask what was on the plate yesterday at lunch. No blame.');
    // 6 day of food
    const used=[],ms=(p.meals||[]).slice(0,4),NM={breakfast:'Breakfast',lunch:'Lunch',snack:'Evening snack',dinner:'Dinner'};
    s=P.addSlide();title(s,'One tasty day for you',.7,11.9);
    for(let i=0;i<ms.length;i++){const x=.7+i*3.02,m=ms[i];s.addImage({data:await photo(mealPhoto(m.eat,o,used),2.85,2.3),x,y:1.65,w:2.85,h:2.3,altText:NM[m.slot]+' example photo'});
      s.addText([{text:NM[m.slot]||'',options:{bold:true,fontSize:22,color:G,breakLine:true}},{text:m.time||' ',options:{fontSize:15,color:SOFT}}],{x,y:4.08,w:2.85,h:.75,fontFace:F,valign:'top',margin:0});
      s.addText(m.eat,{x,y:4.9,w:2.8,h:1.75,fontFace:F,fontSize:size(m.eat,18,2.8,1.7),color:INK,valign:'top',margin:0})}
    s.addText((kid?'Please ask your kidney doctor about the amount of dal, curd, fruit and water.  ':'')+'Photos are examples. More choices are in your PDF.',{x:.7,y:6.85,w:11.9,h:.35,fontFace:F,fontSize:13,color:SOFT,margin:0});
    say(s,'Ask which meal looks easy and which looks difficult. Change the difficult one together.');
    // 7 swaps
    const sw=A(p.stop).map(x=>x.split(/: change to /i)),pairs=sw.filter(x=>x[1]).slice(0,5),rest=sw.filter(x=>!x[1]).map(x=>x[0]);
    s=P.addSlide();await side(s,'tea');title(s,'Small changes, not big sacrifices');
    if(pairs.length)s.addTable([[{text:'Now',options:{bold:true,color:SOFT}},{text:'Let us try',options:{bold:true,color:G}}],...pairs.map(x=>[{text:x[0]},{text:x[1][0].toUpperCase()+x[1].slice(1),options:{bold:true}}])],{x:.7,y:2,w:6.5,colW:[2.6,3.9],fontFace:F,fontSize:pairs.length>4?17:19,color:INK,border:[{type:'none'},{type:'none'},{pt:1,color:'BFDCC1'},{type:'none'}],margin:[.08,.08,.08,0],valign:'middle'});
    else list(s,rest.slice(0,5),.7,2.1,6.3,4.2,22);
    s.addText('One change this week is enough.',{x:.7,y:6.6,w:6.3,h:.45,fontFace:F,fontSize:18,italic:true,color:SOFT,margin:0});
    say(s,'Let the client choose only one change. Say: "If you slip one day, it is okay. We start again at the next meal."');
    // 8 to 10 habits
    for(const [t,a,im,note] of[['A little movement, every day',p.move,'walk','Ask: "When in the day can 10 minutes fit easily?"'],['Good sleep is good medicine',p.sleep,'sleep','Ask what time the phone is kept away at night.'],['Five quiet minutes for you',p.calm,'calm','Do 5 slow breaths together now.']]){s=P.addSlide();await side(s,im);title(s,t==='Good sleep is good medicine'?'Good sleep helps everything':t);list(s,a,.7,2.15,6.3,4.3,24);say(s,note)}
    // 11 four weeks
    s=P.addSlide();s.background={color:PALE};title(s,'Four weeks, step by step',.7,11.9);
    (p.weeks||[]).slice(0,4).forEach((w,i)=>{const x=.7+i*3.02,a=A(w.do);s.addShape(P.ShapeType.rect,{x,y:1.8,w:2.85,h:4.9,fill:{color:'FFFFFF'}});s.addShape(P.ShapeType.rect,{x,y:1.8,w:2.85,h:.75,fill:{color:[MID,'2F7D47','1F6A3B',G][i]}});
      s.addText(w.title||'Week '+(i+1),{x:x+.2,y:1.8,w:2.5,h:.75,fontFace:F,fontSize:22,bold:true,color:'FFFFFF',margin:0,valign:'middle'});list(s,a,x+.2,2.8,2.5,3.7,18)});
    say(s,'Talk only about Week 1 in detail today.');
    // 12 doctor
    s=P.addSlide();await side(s,'doctor');title(s,'Your doctor is part of our team');
    s.addText('Keep taking your medicines. Call your doctor if:',{x:.7,y:1.95,w:6.3,h:.5,fontFace:F,fontSize:20,color:SOFT,margin:0});
    list(s,[...A(p.doctor),'For chest pain, trouble breathing, weakness on one side or trouble speaking, call 112 immediately.'],.7,2.6,6.4,4.3,20);
    say(s,'Say: "These signs are only for safety. Knowing them keeps us relaxed." Do not change any medicine.');
    // 13 link
    if(link){s=P.addSlide();await side(s,'phone');title(s,'Just click a photo of your food');list(s,['Open your link','Take a photo of your meal','Tick what was on your plate','Tell me how you feel at night'],.7,2.1,6.2,2.8,24);
      s.addText([{text:'Open my daily food page',options:{hyperlink:{url:link},bold:true,color:'0054A6',fontSize:22}}],{x:.7,y:5.1,w:6.2,h:.6,fontFace:F,margin:0});
      s.addText('Ate junk food? It is okay. Share it, and we will fix it together.',{x:.7,y:6,w:6.2,h:.9,fontFace:F,fontSize:19,italic:true,color:SOFT,valign:'top',margin:0});say(s,'Open the link on the client\'s phone now and add one photo together.')}
    // 14 close
    s=P.addSlide();s.background={color:G};s.addImage({data:await photo('sunrise',W,5),x:0,y:2.5,w:W,h:5,altText:'Woman sitting peacefully at sunset'});
    s.addText(`${n}, you are not alone in this`,{x:.7,y:.5,w:11.9,h:1,fontFace:F,fontSize:size(`${n}, you are not alone in this`,44,11.9,.9),bold:true,color:'FFFFFF',margin:0});
    s.addText('One small step today is enough.     Our next call: ____________________',{x:.7,y:1.65,w:11.9,h:.6,fontFace:F,fontSize:22,color:'FFFFFF',margin:0});
    s.addText('This plan is for healthy habits and supports your doctor\'s treatment. It does not replace it.  |  Photos: Pexels',{x:.7,y:6.95,w:11.9,h:.35,fontFace:F,fontSize:13,color:'FFFFFF',margin:0});
    say(s,'Ask: "Which one step will you start today?" Fix the next call date and write it here.');
    return P.write({outputType:'blob'})}
  return{make};
})();
