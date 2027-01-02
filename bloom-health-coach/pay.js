/* Public payment page. Shows one offer. Money goes straight to the coach's own UPI ID or payment company link: nothing is collected here. */
(async()=>{
const KEY='sb_publishable_UQ8ob8xuKHptetSoXYlEgg_XQISgHpz',$=i=>document.getElementById(i),T=(location.hash.match(/^#([a-f0-9]{32})$/)||[])[1];
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const n in a)n==='on'?e.onclick=a[n]:a[n]!=null&&e.setAttribute(n,a[n]);e.append(...k.flat().filter(x=>x!=null&&x!==false));return e};
addEventListener('hashchange',()=>location.reload());
const end=(h,p,retry)=>{$('t').textContent=h;$('b').replaceChildren(el('p',{},p),retry?el('button',{class:'btn w',on:()=>location.reload()},'Try again'):'')};
if(!T)return end('This link is not complete','Please open the full link that Dr. Preethi sent you.');
let d;try{const r=await fetch('https://uwcglsiifjkfmhzefuci.supabase.co/rest/v1/rpc/pay_open',{method:'POST',headers:{apikey:KEY,'content-type':'application/json'},body:JSON.stringify({t:T})});if(!r.ok)throw 0;d=await r.json()}catch(e){return end('The page did not open','Please check your internet and try again.',true)}
if(!d.ok)return end('This page is closed','Please message Dr. Preethi for a new link.');
const inr='₹'+d.price.toLocaleString('en-IN'),mon=d.months===1?'1 month':d.months+' months',pay=/^https:\/\/\S+$/.test(d.link)?d.link:'';
$('t').textContent=d.title;if(d.for_name)$('who').textContent='Dr. Preethi, Health Coach, for '+d.for_name;document.title=d.title;
const upi=d.upi&&!pay?`upi://pay?pa=${encodeURIComponent(d.upi)}&pn=${encodeURIComponent(d.payee||'Dr. Preethi')}&am=${d.price}.00&cu=INR&tn=${encodeURIComponent(d.title.slice(0,40))}`:'';
const out=[];
if(d.items.length)out.push(el('h2',{},'What you will get'),el('ul',{},d.items.map(x=>el('li',{},x))));
out.push(el('div',{class:'price'},d.value?el('p',{},'Total value: '+d.value):null,el('p',{},`You pay for ${mon}`,el('b',{},inr))));
if(pay)out.push(el('a',{class:'btn',href:pay,rel:'noopener noreferrer'},'Pay '+inr),el('p',{},el('small',{},'You will go to '+new URL(pay).hostname+' to pay. Please check that the amount is '+inr+'.')));
else if(upi){
  const c=el('button',{class:'btn w',on:async()=>{try{await navigator.clipboard.writeText(d.upi);c.textContent='UPI ID copied'}catch(e){getSelection().selectAllChildren($('uid'));c.textContent='Selected. Now press copy'}setTimeout(()=>c.textContent='Copy UPI ID',2500)}},'Copy UPI ID');
  const q=qrcode(0,'M');q.addData(upi);q.make();
  out.push(el('a',{class:'btn',href:upi},`Pay ${inr} with UPI`),el('div',{class:'box'},el('p',{},'If the button does not open, copy this UPI ID. Paste it in Google Pay, PhonePe or Paytm, and type '+inr+'.'),el('p',{},el('b',{id:'uid'},d.upi)),c,
    d.payee?el('p',{},'Before you pay, check that the name in your UPI app is ',el('b',{},d.payee),'.'):null,el('p',{style:'text-align:center;margin-top:14px'},'Or scan from another phone'),el('img',{id:'qr',alt:'UPI QR code',src:q.createDataURL(6,12)})));
}else out.push(el('p',{},'Please message Dr. Preethi to know how to pay.'));
if(d.wa)out.push(el('h2',{},'After you pay'),el('a',{class:'btn g',rel:'noopener noreferrer',href:`https://wa.me/${d.wa}?text=${encodeURIComponent(`Hello Dr. Preethi, I have paid ${inr} for ${d.title}. I am sending the payment screenshot here.`)}`},'Send screenshot on WhatsApp'));
out.push(el('p',{},el('small',{},'Every body is different, so results also differ. This program supports your doctor\'s treatment. Please do not stop or change any medicine without asking your doctor.')));
$('b').replaceChildren(...out);
})();
