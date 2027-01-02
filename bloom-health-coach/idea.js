/* Reads a payment page idea written in simple words. No AI: it picks the price, months, client, value and what is included. */
window.Idea=(()=>{
const ALL=['12 weekly coaching sessions','WhatsApp support','Personal meal plan','Personal exercise plan','Daily routine plan','Meditation','Vision board and goal','Habit tracker','Weekly accountability'];
const KEY=[/session|coaching call|weekly (?:call|meeting)|meeting/i,/whats ?app|chat support/i,/meal|diet|food plan/i,/exercise|workout|yoga/i,/routine/i,/meditat|dhyan|pranayam/i,/vision|goal/i,/habit|tracker/i,/accountab/i];
const TOPIC=[[/pcos|pcod/i,'PCOS Care Program'],[/thyroid/i,'Thyroid Care Program'],[/(?:\bbp\b|blood pressure|hypertension).*(?:sugar|diabet)|(?:sugar|diabet).*(?:\bbp\b|blood pressure|hypertension)/i,'BP and Sugar Care Program'],[/sugar|diabet/i,'Sugar Care Program'],[/\bbp\b|blood pressure|hypertension/i,'BP Care Program'],[/weight|fat loss|obes/i,'Healthy Weight Program'],[/gut|digest|acidity|gas\b/i,'Gut Care Program'],[/hormon|period/i,'Hormone Care Program'],[/sleep|stress/i,'Sleep and Calm Program']];
function read(t,clients){
  t=String(t).replace(/[\u00a0\s]+/g,' ');const note=[],num=[];let m;
  const re=/(₹|\brs\.?|\binr)?\s*(\d+(?:,\d+)*(?:\.\d+)?)\s*(lakhs?|lacs?|k\b|thousand|\/-)?\s*(?:rupees|rs\b)?\s*(-?\s*(?:months?|weeks?|days?|sessions?|calls?|meetings?|minutes?|mins?|years?|kgs?|times)\b)?/gi;
  while((m=re.exec(t))){if(!m[0].trim()){re.lastIndex++;continue}let v=parseFloat(m[2].replace(/,/g,''));const u=(m[3]||'').toLowerCase();if(/^la/.test(u))v*=1e5;else if(/^k|thou/.test(u))v*=1e3;
    num.push({v:Math.round(v),unit:(m[4]||'').toLowerCase(),sure:!!(m[1]||m[3]),pre:t.slice(Math.max(0,m.index-28),m.index),post:t.slice(re.lastIndex,re.lastIndex+18),i:m.index})}
  const money=num.filter(n=>!n.unit&&(n.sure||n.v>=500));
  const isVal=n=>/(?:value|worth|actual)[^.]{0,20}$/i.test(n.pre)||/^\s*(?:is |as )?(?:the )?(?:value|worth)/i.test(n.post);
  const monthly=n=>/^\s*(?:per|a|every|each|\/)\s*month/i.test(n.post);
  const vals=money.filter(isVal),pr=money.filter(n=>!isVal(n)),dur=num.find(n=>/month/.test(n.unit))||num.find(n=>/week|day/.test(n.unit)&&n.v>=(/week/.test(n.unit)?4:28)),months=!dur?3:/week/.test(dur.unit)?Math.round(dur.v/4.3):/day/.test(dur.unit)?Math.round(dur.v/30):dur.v;
  let p=pr.find(n=>/(?:price|charge|charging|pay|fee|cost|for|only|at)[^.]{0,14}$/i.test(n.pre))||pr[0],price=p?p.v:'';
  if(p&&monthly(p)){price=p.v*months;note.push(`You wrote a monthly price, so I made the total for ${months} months: ₹${price.toLocaleString('en-IN')}.`)}
  if(pr.filter(n=>n!==p).length)note.push('I found more than one amount. Please check the price.');
  if(!price)note.push('I did not find a clear price. Please type the full amount, like 15000.');
  if(!dur)note.push('You did not write the months, so I kept 3.');
  const c=(clients||[]).filter(c=>{const f=c.name.trim().split(/\s+/)[0];return f.length>2&&new RegExp('(^|[^\\p{L}])'+f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^\\p{L}])','iu').test(t)});
  if(c.length>1)note.push('More than one client has this name. Please choose the client.');
  const s=num.find(n=>/session|call|meeting/.test(n.unit)),hit=KEY.map(k=>k.test(t)),any=hit.some(Boolean);
  let items=ALL.filter((x,i)=>any?hit[i]:true);items=items.map(x=>x!==ALL[0]||(s?s.v===12&&months===3:months===3)?x:s?`${s.v} coaching sessions`:'Weekly coaching sessions');
  if(!any)note.push('You did not write what is included, so I added your 9 usual things.');
  return{title:((TOPIC.find(x=>x[0].test(t))||[0,'Personal Health Program'])[1]),months:Math.min(24,Math.max(1,months)),price,value:vals.length?vals.map(n=>'₹'+n.v.toLocaleString('en-IN')).slice(0,2).join(' to '):'',items,client:c.length===1?c[0].id:'',note}}
// biggest number in the value text, to compare with the price
const top=v=>Math.max(0,...(String(v).match(/\d[\d,]*(?:\.\d+)?\s*(?:lakhs?|lacs?|k\b)?/gi)||[]).map(x=>parseFloat(x.replace(/,/g,''))*(/la/i.test(x)?1e5:/k/i.test(x)?1e3:1)));
return{read,top,ALL}})();
